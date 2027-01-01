-- Blackpine: everything that is a number, a place or a line of text. Used by the server and by every screen
local V = Vector3.new
local D = { HALF = 1280, WATER = 21 }
---------------------------------------------------------------- roads: x, z, height. North is -z
D.ROADS = {
	{ n = "County Road 9", w = 40, loop = true, p = { { 0, 560, 24 }, { 260, 560, 24 }, { 520, 500, 26 }, { 760, 380, 30 }, { 900, 160, 36 }, { 880, -80, 48 }, { 700, -240, 70 }, { 760, -430, 100 }, { 620, -600, 134 }, { 400, -560, 160 }, { 260, -700, 188 }, { 40, -760, 204 }, { -180, -680, 194 }, { -260, -520, 170 }, { -440, -600, 146 }, { -640, -520, 118 }, { -620, -300, 88 }, { -800, -160, 62 }, { -900, 80, 44 }, { -840, 320, 32 }, { -600, 480, 26 }, { -280, 560, 24 } } },
	{ n = "Quarry Road", w = 30, p = { { 0, 560, 24 }, { 20, 400, 26 }, { -60, 240, 34 }, { 40, 80, 46 }, { 120, -80, 58 }, { 150, -150, 62 } } },
	{ n = "Lake Road", w = 26, p = { { -280, 560, 24 }, { -262, 430, 26 }, { -200, 330, 28 }, { -172, 296, 28 } } },
	{ n = "Prison Road", w = 30, p = { { 520, 500, 26 }, { 610, 610, 28 }, { 730, 670, 30 }, { 800, 710, 30 } } },
	{ n = "Mill Road", w = 26, p = { { -620, -300, 88 }, { -760, -400, 91 }, { -880, -390, 94 }, { -960, -410, 94 } } },
	{ n = "Trailer Road", w = 26, p = { { 900, 160, 36 }, { 760, 190, 38 }, { 650, 150, 40 }, { 590, 135, 40 } } },
	{ n = "Tower Road", w = 26, p = { { 40, -760, 204 }, { 80, -850, 220 }, { 30, -910, 234 }, { 20, -950, 240 } } },
	{ n = "Farm Road", w = 26, p = { { -600, 480, 26 }, { -625, 540, 26 }, { -640, 596, 26 } } },
	{ n = "Strip Road", w = 26, p = { { 430, 528, 25 }, { 418, 470, 28 }, { 404, 420, 31 }, { 400, 392, 32 } } },
	{ n = "Casino Drive", w = 26, p = { { -627, -288, 86 }, { -578, -262, 89 }, { -534, -226, 93 }, { -512, -204, 95 } } },
	{ n = "Station Road", w = 22, straight = true, p = { { 36, 702, 24 }, { 36, 816, 24 } } },
	{ n = "Second Street", w = 30, straight = true, p = { { -262, 562, 24 }, { -262, 700, 24 }, { 262, 700, 24 }, { 262, 562, 24 } } },
}
-- the railway: comes out of a tunnel in the west and goes into one in the east
D.RAIL = { n = "Railway", w = 20, p = { { -720, 915, 36 }, { -640, 880, 32 }, { -520, 860, 28 }, { -330, 850, 24 }, { 0, 850, 24 }, { 330, 850, 24 }, { 480, 878, 27 }, { 590, 945, 32 }, { 650, 1000, 35 } } }
D.HALT = 0.567 -- where on the line the engine stops at a red signal
local function spline(a, b, c, d, t) local q, r = t * t, t * t * t return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * q + (3 * b - a - 3 * c + d) * r) end
function D.line(road) -- the middle of a road as points 8 studs apart
	if road.pts then return road.pts end
	local p, raw, n = road.p, {}, #road.p
	local function at(i) if road.loop then return p[(i - 1) % n + 1] end return p[math.clamp(i, 1, n)] end
	for i = 1, road.loop and n or n - 1 do
		local a, b, c, d = at(i - 1), at(i), at(i + 1), at(i + 2)
		for s = 0, 39 do
			local t = s / 40
			if road.straight then table.insert(raw, V(b[1] + (c[1] - b[1]) * t, b[3], b[2] + (c[2] - b[2]) * t)) else table.insert(raw, V(spline(a[1], b[1], c[1], d[1], t), spline(a[3], b[3], c[3], d[3], t), spline(a[2], b[2], c[2], d[2], t))) end
		end
	end
	local last = at(road.loop and 1 or n)
	table.insert(raw, V(last[1], last[3], last[2]))
	local out, need = { raw[1] }, 8
	for i = 2, #raw do
		local a, b = raw[i - 1], raw[i]
		local l = (b - a).Magnitude
		local done = 0
		while l - done >= need do done += need table.insert(out, a:Lerp(b, done / l)) need = 8 end
		need -= l - done
	end
	if road.loop then if (out[#out] - out[1]).Magnitude < 5 then table.remove(out) end else table.insert(out, raw[#raw]) end
	road.pts = out
	return out
end
function D.along(s) -- a place on the railway, s studs from the start: point, direction
	local l = D.line(D.RAIL) local i = math.clamp(s / 8 + 1, 1, #l - 0.01) local k = math.floor(i)
	local a, b = l[k], l[k + 1]
	return a:Lerp(b, i - k), (b - a).Unit
end
function D.near(x, z, only) -- the closest point of any road: distance, road, which point
	local best, ro, ix = 1e9, nil, 1
	for i, r in ipairs(D.ROADS) do if not only or only == i then for k, p in ipairs(D.line(r)) do local d = (p.X - x) ^ 2 + (p.Z - z) ^ 2 if d < best then best, ro, ix = d, r, k end end end end
	return math.sqrt(best), ro, ix
end
---------------------------------------------------------------- where people drive: closed lines in the right-hand lane, with a speed for every bend
D.CROSS = { { -262, 562 }, { 0, 560 }, { 262, 562 } } -- junctions with traffic lights on the main street
function D.signal(j, t) -- main street, side road: g, y or r
	local c = (t + j * 6) % 22
	return c < 10 and "g" or c < 12 and "y" or "r", c >= 13 and c < 19 and "g" or c >= 19 and c < 21 and "y" or "r"
end
local DAY = { { 0, 15 }, { 0.16, 17.2 }, { 0.5, 19.3 }, { 0.58, 21 }, { 0.74, 28.5 }, { 0.84, 31 }, { 1, 39 } } -- a day lasts 20 minutes, and a third of it is evening
function D.hour(t)
	local fixed = workspace:GetAttribute("Hour") if fixed then return fixed end
	local x = t / 1200 % 1
	for i = 2, #DAY do local a, b = DAY[i - 1], DAY[i] if x <= b[1] then return (a[2] + (b[2] - a[2]) * (x - a[1]) / (b[1] - a[1])) % 24 end end
	return 15
end
function D.routes()
	if D.ROUTES then return D.ROUTES end
	local L = D.line(D.ROADS[1])
	local by = {} for i, q in ipairs(D.ROADS) do by[q.n] = q end
	local function turned(l) local o = {} for i = #l, 1, -1 do table.insert(o, l[i]) end return o end
	local function detour(l, names) -- the big road, turning off into some side roads and coming back
		local at = {}
		for _, n in ipairs(names) do local s = D.line(by[n]) local best, bi = 1e9, 1 for i, p in ipairs(l) do local d = (p - s[1]).Magnitude if d < best then best, bi = d, i end end at[bi] = s end
		local o = {}
		for i, p in ipairs(l) do table.insert(o, p) if at[i] then local s = at[i] for k = 4, #s - 2 do table.insert(o, s[k]) end for k = #s - 2, 4, -1 do table.insert(o, s[k]) end end end
		return o
	end
	local main = {} for _, p in ipairs(L) do if math.abs(p.X) < 250 and p.Z > 540 then table.insert(main, p) end end table.sort(main, function(a, b) return a.X < b.X end)
	local second = D.line(by["Second Street"])
	local block = table.clone(main) for i = #second - 1, 2, -1 do table.insert(block, second[i]) end
	local function make(c, off)
		local n, o = #c, {}
		for i, p in ipairs(c) do local k = c[i % n + 1] - c[(i - 2) % n + 1] k = V(k.X, 0, k.Z) if k.Magnitude < 1 then k = p - c[(i - 2) % n + 1] k = V(k.X, 0, k.Z) end k = k.Magnitude > 0.1 and k.Unit or V(1, 0, 0) o[i] = p + V(-k.Z, 0, k.X) * off end
		for _ = 1, 2 do local q = {} for i, p in ipairs(o) do local e = o[i % #o + 1] table.insert(q, p:Lerp(e, 0.25)) table.insert(q, p:Lerp(e, 0.75)) end o = q end
		local out, last = { o[1] }, o[1]
		for i = 2, #o do while (o[i] - last).Magnitude >= 8 do last = last + (o[i] - last).Unit * 8 table.insert(out, last) end end
		local lim, stop, m = {}, {}, #out
		for i, p in ipairs(out) do
			local a, b = p - out[(i - 3) % m + 1], out[(i + 1) % m + 1] - p
			lim[i] = math.clamp(66 - math.acos(math.clamp(a.Unit:Dot(b.Unit), -1, 1)) * 62, 12, 66)
			for j, q in ipairs(D.CROSS) do local d = math.sqrt((p.X - q[1]) ^ 2 + (p.Z - q[2]) ^ 2) local e = out[(i - 2) % m + 1] local f = math.sqrt((e.X - q[1]) ^ 2 + (e.Z - q[2]) ^ 2) if d < 30 and f >= 30 then local k = p - e stop[i] = { j, math.abs(k.X) > math.abs(k.Z) and 1 or 2 } end end
		end
		return { p = out, lim = lim, stop = stop }
	end
	D.ROUTES = { make(L, 8), make(turned(L), 8), make(detour(L, { "Strip Road", "Trailer Road", "Tower Road" }), 7.5), make(detour(turned(L), { "Casino Drive", "Farm Road", "Prison Road" }), 7.5), make(block, 7.5), make(turned(block), 7.5), make(detour(block, { "Quarry Road", "Station Road" }), 6.8) }
	return D.ROUTES
end
---------------------------------------------------------------- places: x, z, height, flat radius, name on the map, sign on the map
D.PLACES = {
	town = { 0, 640, 24, 330 }, gas = { 672, 494, 28, 62, "Pump and Go", "⛽" }, quarry = { 150, -215, 62, 84, "Quarry", "⛏️" }, cabin = { -170, 250, 28, 44, "The Cabin", "🏠" },
	prison = { 812, 842, 30, 140, "County Prison", "🔒" }, mill = { -1016, -436, 94, 82, "Sawmill", "🪵" }, park = { 536, 128, 40, 76, "Trailer Park", "🏕️" },
	tower = { 14, -1000, 240, 62, "Radio Tower", "📡" }, look = { -20, -800, 204, 34, "Lookout", "🔭" }, farm = { -646, 652, 26, 66, "Kessler Farm", "🌾" },
	diner = { -214, 512, 24, 0, "Marlow's Diner", "☕" }, guns = { -146, 512, 24, 0, "Dale's Outfitters", "🔫" }, bank = { -74, 506, 24, 0, "First County Bank", "🏦" }, police = { 84, 506, 24, 0, "Sheriff", "🚓" }, clinic = { 156, 512, 24, 0, "Clinic", "➕" }, garage = { 220, 512, 24, 0, "Tess's Garage", "🔧" },
	cars = { -166, 622, 24, 0, "Ridge Motors", "🚗" }, store = { -84, 612, 24, 0, "General Store", "🛒" },
	jewel = { -34, 616, 24, 0, "Goldie's Jewels", "💎" }, air = { 400, 300, 32, 112, "Dusty Strip", "🛩️" }, casino = { -470, -180, 96, 94, "Lucky Pine Casino", "🎰" }, power = { -304, 690, 24, 0, "Substation", "⚡" }, station = { 0, 826, 24, 0, "Old Station", "🚂" },
}
function D.at(k, dx, dz) local p = D.PLACES[k] return V(p[1] + (dx or 0), p[3], p[2] + (dz or 0)) end
D.LAKE = { -400, 200, 160 }
---------------------------------------------------------------- guns. dmg against 100 health, wide = how far shots stray, zoom = view when aiming
D.GUNS = {
	{ id = "pistol", n = "Pike 9", d = "Small, quick, better than nothing", price = 0, dmg = 21, rate = 5, mag = 14, reload = 1.2, range = 260, wide = 0.010, many = 1, kick = 0.012, zoom = 52, snd = 1.5, len = 1.3 },
	{ id = "smg", n = "Rattler SMG", d = "Sprays. Good from a car window", price = 1800, dmg = 14, rate = 13, mag = 32, reload = 1.7, range = 220, wide = 0.020, many = 1, auto = true, kick = 0.008, zoom = 52, snd = 1.8, len = 2 },
	{ id = "shotgun", n = "Boomstick 12", d = "Up close, nothing hits harder", price = 3200, dmg = 13, rate = 1.3, mag = 6, reload = 2.4, range = 90, wide = 0.055, many = 9, kick = 0.05, zoom = 56, snd = 0.7, len = 3.2 },
	{ id = "rifle", n = "Ranger AR", d = "Straight and steady at any distance", price = 7500, dmg = 25, rate = 8.5, mag = 30, reload = 2, range = 420, wide = 0.007, many = 1, auto = true, kick = 0.013, zoom = 38, snd = 1.15, len = 3.1 },
	{ id = "sniper", n = "Longhorn .338", d = "One shot from a hill far away", price = 14000, dmg = 130, rate = 0.85, mag = 5, reload = 2.8, range = 1000, wide = 0.0006, hip = 0.05, many = 1, kick = 0.05, zoom = 13, scope = true, snd = 0.55, len = 4.4 },
	{ id = "revolver", n = "Judge .44", d = "Six big shots. Make them count", price = 4200, dmg = 58, rate = 2.1, mag = 6, reload = 2.1, range = 320, wide = 0.006, many = 1, kick = 0.04, zoom = 46, snd = 0.9, len = 1.8 },
	{ id = "wasp", n = "Wasp Auto", d = "A tiny pistol that doesn't know when to stop", price = 950, dmg = 10, rate = 17, mag = 24, reload = 1.4, range = 170, wide = 0.028, many = 1, auto = true, kick = 0.007, zoom = 54, snd = 2, len = 1.3 },
	{ id = "dmr", n = "Marshal DMR", d = "One careful shot after another", price = 11000, dmg = 52, rate = 3.2, mag = 12, reload = 2.2, range = 650, wide = 0.0025, hip = 0.02, many = 1, kick = 0.028, zoom = 22, snd = 0.8, len = 3.7 },
	{ id = "sweeper", n = "Street Sweeper", d = "A shotgun with a drum. Rude", price = 12500, dmg = 9, rate = 3.4, mag = 12, reload = 3, range = 80, wide = 0.06, many = 8, auto = true, kick = 0.03, zoom = 56, snd = 0.8, len = 2.7 },
	{ id = "lmg", n = "Grinder LMG", d = "A hundred bullets before you have to think", price = 22000, dmg = 23, rate = 11, mag = 100, reload = 4.2, range = 380, wide = 0.017, many = 1, auto = true, kick = 0.011, zoom = 46, snd = 1, len = 3.8 },
	{ id = "thumper", n = "Thumper", d = "Lobs grenades. Opens doors, too", price = 26000, dmg = 95, rate = 1.2, mag = 4, reload = 3, range = 320, wide = 0.004, many = 1, kick = 0.05, zoom = 52, snd = 0.5, len = 2.4, boom = 17, fly = 150 },
	{ id = "rocket", n = "Hellbox", d = "For helicopters, trucks and bad moods", price = 48000, dmg = 240, rate = 0.6, mag = 1, reload = 3.2, range = 800, wide = 0.001, many = 1, kick = 0.09, zoom = 34, snd = 0.4, len = 4.2, boom = 26, fly = 210 },
	{ id = "bat", n = "Slugger", d = "Quiet. Nobody calls the police about a bat", price = 150, dmg = 40, rate = 1.9, mag = 1, reload = 1, range = 10, wide = 0.001, many = 1, kick = 0.02, zoom = 60, snd = 1, len = 3.2, melee = true },
	{ id = "gold", n = "The Pinecone", d = "Find all 20 golden pinecones and it is yours", price = 0, prize = true, dmg = 85, rate = 2.6, mag = 7, reload = 1.6, range = 420, wide = 0.004, many = 1, kick = 0.04, zoom = 40, snd = 0.8, len = 2 },
}
D.SHELF = { 13, 7, 1, 2, 3, 6, 4, 8, 9, 5, 10, 11, 12, 14 } -- the order in the shop and in your hand
D.THROW = {
	{ id = "nade", n = "Grenade", d = "Two seconds, then a big bang. Opens doors and cash machines", price = 150, icon = "💣", boom = 19, dmg = 125, fuse = 1.9 },
	{ id = "fire", n = "Firebottle", d = "Burns for eight seconds. Keeps people out of a doorway", price = 120, icon = "🔥", secs = 8, r = 12 },
	{ id = "smoke", n = "Smoke can", d = "The police can't see through it. Throw it and walk away", price = 90, icon = "💨", secs = 16, r = 17 },
}
D.CARRY = 12 -- most of each kind
---------------------------------------------------------------- people who shoot back
D.FOES = {
	thug = { hp = 60, run = 13, dmg = 7, rate = 1.1, reach = 95, good = 40, pay = 35, c = "3f4a3a", c2 = "2c3340", skin = "c99a78", hat = "5a2f2a" },
	gunner = { hp = 75, run = 14, dmg = 4, rate = 0.42, reach = 85, good = 34, pay = 55, c = "4a3328", c2 = "2b2b33", skin = "a87858", hat = "22252c" },
	heavy = { hp = 240, run = 9, dmg = 15, rate = 1.3, reach = 60, good = 22, pay = 120, big = 1.2, c = "2a2a30", c2 = "24242a", skin = "d0a585", vest = "5b5a45" },
	spotter = { hp = 55, run = 4, dmg = 30, rate = 3.6, reach = 240, good = 170, aim = 1.3, pay = 90, c = "4b5239", c2 = "33392a", skin = "b98a68", hat = "3a4030" },
	cop = { hp = 80, run = 16, dmg = 5, rate = 0.95, reach = 85, good = 30, pay = 0, cop = true, c = "c2ac84", c2 = "4a3b2a", skin = "c99a78", hat = "6b5638", vest = "3a2f22" },
	swat = { hp = 140, run = 15, dmg = 5, rate = 0.4, reach = 95, good = 34, pay = 0, cop = true, c = "23262d", c2 = "1b1d22", skin = "a87858", hat = "17191d", vest = "33373f" },
	tank = { hp = 260, run = 0, still = true, pay = 80, thing = true },
	boss = { hp = 1000, run = 13, dmg = 7, rate = 0.42, reach = 130, good = 36, pay = 1500, big = 1.15, c = "d8c79a", c2 = "3a2f22", skin = "d0a585", hat = "f0e6cc", vest = "7a1f1f", name = "SHERIFF HARDEN" },
	ray = { hp = 700, run = 13, dmg = 16, rate = 0.9, reach = 70, good = 20, pay = 600, big = 1.12, c = "7a2a22", c2 = "26262c", skin = "c99a78", hat = "1c1c20", vest = "3a2a22", name = "RAY KESSLER" },
	guard = { hp = 95, run = 14, dmg = 7, rate = 0.8, reach = 95, good = 34, pay = 60, c = "2f3a52", c2 = "23262e", skin = "c99a78", hat = "1c2230", vest = "22252c" },
	biker = { hp = 85, run = 17, dmg = 12, rate = 1.15, reach = 45, good = 14, pay = 65, c = "1b1b1e", c2 = "2f3a4c", skin = "d0a585", hat = "a82a1c", vest = "4a2f1e" },
	marlow = { hp = 650, run = 12, dmg = 18, rate = 0.95, reach = 90, good = 28, pay = 900, big = 1.1, c = "e4dccb", c2 = "3a3f4a", skin = "d8b090", vest = "8f2f2a", name = "MARLOW" },
	voss = { hp = 1500, run = 14, dmg = 8, rate = 0.34, reach = 140, good = 38, pay = 4000, big = 1.2, c = "1d2026", c2 = "15171b", skin = "c99a78", hat = "15171b", vest = "4a5058", name = "CAPTAIN VOSS" },
	mark = { hp = 260, run = 15, dmg = 9, rate = 0.6, reach = 100, good = 32, pay = 300, big = 1.05, c = "c9c2b0", c2 = "4a3b2a", skin = "a87858", hat = "8f1f1c", vest = "2a2a30", name = "THE TARGET" },
}
D.KIND = { "thug", "gunner", "heavy", "spotter", "cop", "swat", "tank", "boss", "ray", "guard", "biker", "marlow", "voss", "mark" }
---------------------------------------------------------------- ranks: respect needed, name
D.RANKS = { { 0, "Nobody" }, { 120, "Runner" }, { 350, "Wheelman" }, { 750, "Shooter" }, { 1400, "Enforcer" }, { 2400, "Lieutenant" }, { 4000, "Underboss" }, { 6500, "Kingpin" }, { 9500, "Legend" }, { 14000, "The County Itself" } }
function D.rank(r) local k = 1 for i, q in ipairs(D.RANKS) do if r >= q[1] then k = i end end return k, D.RANKS[k][2], D.RANKS[k][1], D.RANKS[k + 1] and D.RANKS[k + 1][1] end
D.TUNE = { { id = "engine", n = "Engine", d = "Faster, and quicker off the line", cost = 1200, grow = 1.9, max = 5 }, { id = "tyres", n = "Tyres", d = "More grip in the bends", cost = 900, grow = 1.8, max = 5 }, { id = "plate", n = "Armour plate", d = "Every car you drive takes more hits", cost = 1100, grow = 1.8, max = 5 }, { id = "vest", n = "Body armour", d = "You take more hits", cost = 800, grow = 1.7, max = 6 }, { id = "bag", n = "Bigger bag", d = "Every robbery pays more", cost = 1500, grow = 2, max = 5 } }
function D.cost(t, l) return math.floor(t.cost * t.grow ^ l / 50 + 0.5) * 50 end
---------------------------------------------------------------- the story. Steps are done in order; after a loss you go on from the last step with cp
-- go: get there · car: get in that car · camp: beat everybody · take: hold the button at n spots · lose: shake off the police
-- heist: take that much from a real robbery · waves: hold a place against several groups · race with path: fly through the gates
-- race: through the gates in time · hunt: stop the car that runs · hold: last this long · blow: blow these up · jail: get out of prison
D.STORY = {
	{ n = "Fresh Start", who = "Marlow", pay = 200, rep = 60, call = "So you're the new face in Blackpine. There's an old Dart at the bus stop, keys inside. Bring it to my diner and we'll talk.", steps = {
		{ k = "car", car = "dart", at = { 56, 571 }, turn = -1.57, text = "Get in the old car" },
		{ k = "go", at = { 420, 528 }, r = 40, car = true, text = "Try the car: drive east out of town", say = "Marlow: Give it some gas. The brake is just pulling back." },
		{ k = "go", at = { -214, 545 }, r = 26, car = true, text = "Drive to Marlow's Diner", say = "Marlow: Now turn round and come and see me. Don't scratch it." } }, done = "Marlow: You can drive. Can you do anything else?" },
	{ n = "Small Change", who = "Marlow", pay = 350, rep = 80, call = "The Pump and Go owes me three months. Nobody gets hurt: walk in, open the till, walk out. Then lose the law.", steps = {
		{ k = "go", at = "gas", r = 60, text = "Go to the Pump and Go" },
		{ k = "take", cp = true, at = "gas", spots = { { 0, -31 } }, inside = "till", secs = 4, text = "Empty the till in the shop", icon = "💵", say = "Marlow: Till's behind the counter." },
		{ k = "lose", stars = 1, text = "Lose the sheriff's cars", say = "Marlow: There go the sirens. Get out of their sight and stay out of it." } }, done = "Marlow: Clean. Put your money in a stash before you do anything stupid." },
	{ n = "The Kessler Boys", who = "Marlow", pay = 600, rep = 100, call = "Ray Kessler's people have my ledger at the trailer park. Five of them, maybe six. Bring a full magazine.", steps = {
		{ k = "go", at = "park", r = 105, text = "Go to the trailer park" },
		{ k = "camp", cp = true, at = "park", foes = { thug = 5, gunner = 1 }, text = "Clear out Kessler's men" },
		{ k = "take", at = "park", spots = { { -14, 10 } }, secs = 1.5, text = "Take the ledger", icon = "📒" },
		{ k = "go", at = { -214, 545 }, r = 30, text = "Bring it to the diner", say = "Marlow: You've got it? Then you're not a nobody any more." } }, done = "Marlow: Ray will want to know your name. Good." },
	{ n = "Night Shift", who = "Tess", pay = 900, rep = 120, call = "I'm Tess. I fix cars, and sometimes I collect them. Kessler hides a white Kaido in his barn. I want it here in one piece.", steps = {
		{ k = "go", at = "farm", r = 105, text = "Go to the Kessler farm" },
		{ k = "camp", cp = true, at = "farm", foes = { thug = 4, gunner = 2 }, text = "Deal with the guards" },
		{ k = "car", cp = true, car = "kaido", at = { -646, 664 }, turn = 0, color = "e8e8ea", text = "Take the white Kaido from the barn" },
		{ k = "go", at = { 220, 540 }, r = 24, car = true, ambush = 3, text = "Bring it to Tess's garage", say = "Tess: They're right behind you! Don't let them wreck it!" } }, done = "Tess: Not a scratch. Well. Hardly any. Come by when you want something faster." },
	{ n = "Ridge Run", who = "Tess", pay = 1200, rep = 140, call = "The mountain road decides who drives for me. Gas station to the lookout. Beat my time and you're in.", steps = {
		{ k = "go", at = { 700, 418 }, r = 34, car = "any", text = "Take a car to the start by the gas station" },
		{ k = "race", cp = true, from = 0.142, to = 0.545, gates = 11, time = 50, text = "Reach the lookout in time", say = "Tess: Go go go! Slide it, don't stop it!" } }, done = "Tess: Fine. You drive for me now." },
	{ n = "Long Shot", who = "Marlow", pay = 1600, rep = 170, lend = 5, call = "Kessler is moving a case through the quarry. The hill by the road has a fine view. Dale left you something long on loan.", steps = {
		{ k = "go", at = { 40, 40 }, r = 36, text = "Go up Quarry Road, above the quarry" },
		{ k = "camp", cp = true, at = "quarry", foes = { spotter = 3, thug = 4, gunner = 2 }, text = "Take out the guards from far away", say = "Marlow: Hold AIM to look through the scope. The spotters first." },
		{ k = "take", at = "quarry", spots = { { 0, 0 } }, secs = 2, text = "Grab the case", icon = "💼" },
		{ k = "lose", stars = 2, text = "Lose the police", say = "Marlow: Funny how fast the sheriff got there. Very funny." } }, done = "Marlow: Somebody is feeding Harden. I'll find out who." },
	{ n = "Armoured", who = "Tess", pay = 2400, rep = 200, call = "A cash truck does the county loop. It stops when the engine dies. You see where this is going.", steps = {
		{ k = "hunt", cp = true, car = "vault", hp = 700, speed = 58, text = "Find the cash truck and stop it", say = "Tess: Shoot it, ram it, I don't care. Just stop it." },
		{ k = "take", at = "hunted", spots = { { 0, 0 } }, secs = 3, text = "Take the bags", icon = "💰" },
		{ k = "lose", stars = 3, text = "Lose the police" } }, done = "Tess: I could kiss that truck." },
	{ n = "Small Town Bank", who = "Marlow", pay = 4000, rep = 260, lend = 2, call = "First County Bank. One drill, one door, one very long minute. I've waited nine years for this one. Dale lends you something quick.", steps = {
		{ k = "go", at = "bank", r = 40, text = "Go to the First County Bank" },
		{ k = "take", cp = true, at = "bank", spots = { { 0, -16 } }, inside = "vault", secs = 3, text = "Put the drill on the vault", icon = "🔩" },
		{ k = "hold", at = "bank", r = 60, secs = 45, cops = { cop = 3 }, stars = 2, text = "Hold the bank until the drill is through" },
		{ k = "take", at = "bank", spots = { { -6, -30 }, { 0, -33 }, { 6, -30 } }, inside = "cash", secs = 1.2, text = "Fill the bags", icon = "💰" },
		{ k = "lose", stars = 4, text = "Get out of town and lose them" } }, done = "Marlow: Nine years. Come to the diner. We should celebrate." },
	{ n = "Sold Out", who = "Marlow", pay = 0, rep = 150, call = "Come to the diner. Alone. Drinks are on me.", steps = {
		{ k = "go", at = { -214, 545 }, r = 26, text = "Meet Marlow at the diner" },
		{ k = "caught", cp = true, text = "...", say = "Sheriff Harden: Evening. Your friend Marlow and I go way back. Hands where I can see them." },
		{ k = "jail", text = "Get out of the county prison", say = "Tess, on a hidden phone: I'm outside. There's a cutter in the workshop. The fence behind the yard is old." } }, done = "Tess: Marlow sold you. So now we take everything he and Harden have." },
	{ n = "Burn It Down", who = "Tess", pay = 3500, rep = 280, call = "Harden's money goes through the sawmill. Four fuel tanks. I like how fuel tanks sound.", steps = {
		{ k = "go", at = "mill", r = 115, text = "Go to the sawmill" },
		{ k = "blow", cp = true, at = "mill", n = 4, foes = { gunner = 3, thug = 2, heavy = 1 }, text = "Blow up the fuel tanks", say = "Tess: Shoot the red ones. From far away, please." },
		{ k = "lose", stars = 3, text = "Lose the police" } }, done = "Tess: I saw the smoke from here. Beautiful." },
	{ n = "Ray", who = "Tess", pay = 5000, rep = 320, call = "Ray Kessler wants to talk, which means he wants to shoot. He's at his farm with everybody he has left.", steps = {
		{ k = "go", at = "farm", r = 110, text = "Go to the Kessler farm" },
		{ k = "camp", cp = true, at = "farm", foes = { ray = 1, gunner = 3, heavy = 1, spotter = 1 }, text = "Beat Ray Kessler and his men", say = "Ray: You took my car, my case and my ledger. Now I take you." } }, done = "Ray: Harden... goes to the radio tower... when he's scared. Go and scare him." },
	{ n = "Blackpine", who = "Tess", pay = 12000, rep = 600, call = "Harden is running for the radio tower to call in the state police. If he makes that call, we're done. If he doesn't, this county is yours.", steps = {
		{ k = "hunt", cp = true, car = "cruiser", hp = 900, speed = 92, from = 0.02, text = "Stop Sheriff Harden's car", say = "Harden, on the radio: You should have stayed on that bus!" },
		{ k = "go", cp = true, at = "tower", r = 85, text = "He got away on foot. Go to the radio tower" },
		{ k = "camp", cp = true, at = "tower", foes = { boss = 1, swat = 2, cop = 2 }, text = "Beat Sheriff Harden", say = "Harden: I AM this county!" } }, done = "Tess: So. Kingpin of Blackpine. What are we stealing tomorrow?" },
	---------------- part two: the people behind the sheriff
	{ n = "Lights Out", who = "Tess", pay = 6000, rep = 300, call = "Goldie's sells diamonds to people who sleep well. The alarm hangs on the town's power, and the power hangs on one old substation.", steps = {
		{ k = "go", at = "power", r = 40, text = "Go to the substation west of town" },
		{ k = "take", cp = true, at = "power", inside = "power", spots = { { 0, 0 } }, secs = 2, crack = 2, act = "dark", text = "Cut the power", icon = "⚡", say = "Tess: Stop the needle in the green. Twice. Then run." },
		{ k = "heist", id = "jewel", need = 5, text = "Smash the cases at Goldie's Jewels", icon = "💎", say = "Tess: Town's dark! You've got about a minute before it comes back." },
		{ k = "lose", stars = 2, text = "Lose the police" } }, done = "Tess: These are real. Which means somebody important is missing them." },
	{ n = "Birdie", who = "Birdie", pay = 5000, rep = 300, call = "Name's Birdie. I fly. Some smugglers parked their boots on my airstrip and their hands on my helicopter. Get her back and I'll owe you.", steps = {
		{ k = "go", at = "air", r = 130, text = "Go to the Dusty Strip" },
		{ k = "camp", cp = true, at = "air", foes = { thug = 4, gunner = 2, spotter = 1 }, text = "Clear the smugglers off the airstrip" },
		{ k = "car", cp = true, car = "heli", at = { 448, 262 }, turn = 1.57, text = "Get in the helicopter", say = "Birdie: Up is up, down is down. Lean on the stick and she goes. Easy." },
		{ k = "race", path = { { 330, 330, 60 }, { 180, 250, 70 }, { 0, 120, 80 }, { -180, 60, 80 }, { -330, 140, 60 }, { -400, 320, 45 }, { -300, 480, 50 }, { -120, 470, 50 }, { 120, 420, 60 }, { 300, 330, 50 } }, car = "heli", text = "Fly through the rings", say = "Birdie: Follow the rings. Don't fly into my trees." } }, done = "Birdie: Not bad for a car thief. She's for sale if you ever get rich." },
	{ n = "Two Wheels", who = "Tess", pay = 6500, rep = 320, lend = 7, call = "A courier on a Hornet carries letters nobody is meant to read. There's a second Hornet behind my garage. You can guess the rest.", steps = {
		{ k = "car", car = "hornet", at = { 252, 548 }, turn = -1.57, text = "Get on the motorbike" },
		{ k = "hunt", cp = true, car = "hornet", hp = 280, speed = 106, text = "Catch the courier and stop him", say = "Tess: He's quick. You're quicker. Shoot low." },
		{ k = "take", at = "hunted", spots = { { 0, 0 } }, secs = 1.5, text = "Take the letters", icon = "✉️" },
		{ k = "lose", stars = 3, text = "Lose the police" } }, done = "Tess: They're from Vivian Crane. She owns the casino. She paid Harden. And look who carries her bags now: Marlow." },
	{ n = "Iron Horse", who = "Birdie", pay = 9000, rep = 380, call = "The pay train goes through behind Second Street. It only stops for a red signal. The signal is one lever. You like levers?", steps = {
		{ k = "go", at = "station", r = 60, text = "Go to the Old Station behind town" },
		{ k = "heist", cp = true, id = "train", need = 5, text = "Stop the train and empty the wagons", icon = "🚂", say = "Birdie: Pull the lever before she comes through. Then blow the wagon doors." },
		{ k = "lose", stars = 4, text = "Lose the police" } }, done = "Birdie: Three wagons, four guards and not one brain between them. What a world." },
	{ n = "Old Friend", who = "Tess", pay = 7000, rep = 400, call = "Marlow is hiding at the cabin on the lake. He sold you for a sheriff's handshake. I'll let you decide what to say to him.", steps = {
		{ k = "go", at = "cabin", r = 100, text = "Go to the cabin on the lake" },
		{ k = "camp", cp = true, at = "cabin", foes = { marlow = 1, guard = 4, spotter = 1 }, text = "Beat Marlow and Crane's guards", say = "Marlow: Kid! It was only business. You'd have done the same!" },
		{ k = "take", at = "cabin", spots = { { 6, 24 } }, secs = 1.5, text = "Take Marlow's old ledger", icon = "📒", say = "Marlow: All right... all right. Crane bought the new man. Voss. State police. He's worse than Harden." } }, done = "Tess: That ledger has every name in it. Now they'll come for us." },
	{ n = "Siege", who = "Tess", pay = 8000, rep = 420, call = "They're coming here. All of them. To MY garage. Bring bullets. Bring everything.", steps = {
		{ k = "go", at = { 220, 540 }, r = 34, text = "Get to Tess's garage" },
		{ k = "waves", cp = true, at = { 220, 556 }, r = 90, waves = { { biker = 4 }, { biker = 3, gunner = 3 }, { guard = 4, heavy = 1, biker = 2 } }, text = "Defend Tess's garage", say = "Tess: Here they come! Mind the paint!" } }, done = "Tess: They broke two windows. TWO. This is personal now." },
	{ n = "Eye in the Sky", who = "Birdie", pay = 9000, rep = 440, lend = 12, call = "Voss has a helicopter over the county road, counting your cars. Dale left you a tube. It's not for posters.", steps = {
		{ k = "hunt", cp = true, car = "eagle", hp = 520, speed = 52, high = 46, text = "Shoot down Voss's helicopter", say = "Birdie: Aim a little in front of her. Rockets are slow." },
		{ k = "lose", stars = 4, text = "Lose the police", say = "Voss, on every radio: Find them. I don't care how." } }, done = "Birdie: I hate to see a bird go down. That one I'll get over." },
	{ n = "Valet Parking", who = "Tess", pay = 9000, rep = 460, call = "Vivian Crane parks a gold Vanta in front of her casino. The vault codes are in the glove box. Keep the codes. I keep the car.", steps = {
		{ k = "go", at = "casino", r = 95, text = "Go to the Lucky Pine Casino" },
		{ k = "camp", cp = true, at = "casino", foes = { guard = 5, spotter = 1 }, text = "Deal with the guards outside" },
		{ k = "car", cp = true, car = "vanta", at = { -498, -214 }, turn = 2.6, color = "c98a12", text = "Take Crane's Vanta" },
		{ k = "go", at = { 220, 540 }, r = 24, car = true, ambush = 4, text = "Bring it to Tess's garage", say = "Tess: Four cars behind you. Show them how it drives." } }, done = "Tess: Seat heating. Vault codes. Mints. This is the best car I've ever stolen." },
	{ n = "The House Always Loses", who = "Tess", pay = 20000, rep = 600, lend = 9, call = "Everything Crane and Voss have is in one room behind five lasers. Cut the power first if you're clever. Go loud if you're not.", steps = {
		{ k = "go", at = "casino", r = 95, text = "Go to the Lucky Pine Casino" },
		{ k = "heist", cp = true, id = "casino", need = 6, text = "Empty the casino vault", icon = "🎰", say = "Tess: Staff door on the right. Then the lasers. Then the vault. Then us, rich." },
		{ k = "lose", stars = 5, text = "Get away with it" } }, done = "Tess: I'm sitting on it. I'm literally sitting on money. Crane's gone to the airstrip!" },
	{ n = "Wheels Up", who = "Tess", pay = 40000, rep = 1200, lend = 10, call = "Voss is driving to the Dusty Strip in an armoured truck. There's a plane waiting. If he gets on it he comes back with an army. So he doesn't get on it.", steps = {
		{ k = "hunt", cp = true, car = "bastion", hp = 1700, speed = 84, from = 0.6, text = "Stop Voss's armoured car", say = "Voss: You're a car thief. I'm the law. Do the maths." },
		{ k = "go", cp = true, at = "air", r = 130, text = "He ran for the airstrip. Go after him" },
		{ k = "camp", cp = true, at = "air", foes = { voss = 1, swat = 3, guard = 2 }, text = "Beat Captain Voss", say = "Voss: No more sheriffs. No more deals. Just you and me." } }, done = "Tess: No sheriff, no Crane, no Voss. Just a county, a road and us. So... what's next, boss?" },
}
---------------------------------------------------------------- what anybody can do at any time
D.TILLS = { { id = "gas", n = "Pump and Go till", pay = 320, wait = 150 }, { id = "store", n = "General Store till", pay = 260, wait = 150 }, { id = "guns", n = "Outfitters till", pay = 420, wait = 240 }, { id = "mill", n = "Sawmill safe", pay = 520, wait = 240 } }
D.BANK = { drill = 30, open = 60, pile = 420, wait = 420 }
-- the big robberies. Each has its own rules; the server keeps them in Heists.lua
D.HEISTS = {
	{ id = "house", n = "Empty houses", icon = "🏠", d = "Search the homes in town. At night nobody sees you. By day the neighbours call." },
	{ id = "atm", n = "Cash machines", icon = "🏧", d = "Four of them. Crack the lock quietly, or use a grenade." },
	{ id = "jewel", n = "Goldie's Jewels", icon = "💎", d = "Smash the cases and get out before the shutter falls." },
	{ id = "plane", n = "Smugglers' plane", icon = "🛩️", d = "It lands at the Dusty Strip for a minute and a half. Guards, but no police." },
	{ id = "bank", n = "First County Bank", icon = "🏦", d = "Drill the vault, fill the bags. Four stars." },
	{ id = "train", n = "The pay train", icon = "🚂", d = "Pull the signal at the Old Station, open the wagons, empty them before it leaves." },
	{ id = "casino", n = "Lucky Pine Casino", icon = "🎰", d = "Staff door, five lasers, the vault. The biggest one in the county." },
}
D.POWER = "Cut the power at the substation ⚡ first: for 75 seconds no alarm in the county works and the lasers are off"
-- jobs without end: each time you finish one, the next pays more
D.ODD = {
	{ id = "contract", n = "Contract", icon = "🎯", d = "Somebody wants somebody gone. Find the target and his friends." },
	{ id = "rush", n = "Hot Delivery", icon = "📦", d = "Take the car, be there in time, keep it in one piece." },
	{ id = "getaway", n = "Getaway Driver", icon = "🚨", d = "The robbery is done. You only have to lose the police." },
	{ id = "wreck", n = "Demolition", icon = "💥", d = "Blow up everything red, wherever it is." },
}
D.TARGETS = { "Slim Jimmy", "Two-Tone Tony", "Big Marge", "Eddie Teeth", "The Accountant", "Wild Bill Hanley", "Cousin Dwayne", "Lonnie the Lip", "Mister Pockets", "Old Vernon" }
D.PINES = { { 60, 632 }, { -10, 664 }, { -196, 250 }, { 26, -30 }, { 150, -260 }, { -20, -836 }, { 52, -1010 }, { -668, 690 }, { 700, 540 }, { 566, 168 }, { -1050, -470 }, { 470, 372 }, { -430, -146 }, { -330, 716 }, { -58, 838 }, { 300, 40 }, { -560, 300 }, { 560, -420 }, { -480, -400 }, { 940, 640 } }
D.CALLS = { { "air", "Smugglers at the Dusty Strip" }, { "casino", "Shots at the Lucky Pine Casino" }, { "cabin", "Break-in at the lake cabin" },  { "park", "Shots fired at the trailer park" }, { "farm", "Armed men at the Kessler farm" }, { "quarry", "Break-in at the quarry" }, { "mill", "Trouble at the sawmill" }, { "look", "Armed men at the lookout" }, { "gas", "Hold-up at the Pump and Go" } }
D.CODES = { DREX = 1000, BLACKPINE = 1500, LUCKYPINE = 2000 }
D.HOW = "Do jobs, rob everything that has a lock, and take over the county. Money is only safe in a stash 🏠"
return D
