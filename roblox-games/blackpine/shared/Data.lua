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
	{ n = "Second Street", w = 30, straight = true, p = { { -262, 562, 24 }, { -262, 700, 24 }, { 262, 700, 24 }, { 262, 562, 24 } } },
}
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
function D.near(x, z, only) -- the closest point of any road: distance, road, which point
	local best, ro, ix = 1e9, nil, 1
	for i, r in ipairs(D.ROADS) do if not only or only == i then for k, p in ipairs(D.line(r)) do local d = (p.X - x) ^ 2 + (p.Z - z) ^ 2 if d < best then best, ro, ix = d, r, k end end end end
	return math.sqrt(best), ro, ix
end
---------------------------------------------------------------- places: x, z, height, flat radius, name on the map, sign on the map
D.PLACES = {
	town = { 0, 640, 24, 330 }, gas = { 672, 494, 28, 62, "Pump and Go", "⛽" }, quarry = { 150, -215, 62, 84, "Quarry", "⛏️" }, cabin = { -170, 250, 28, 44, "The Cabin", "🏠" },
	prison = { 812, 842, 30, 140, "County Prison", "🔒" }, mill = { -1016, -436, 94, 82, "Sawmill", "🪵" }, park = { 536, 128, 40, 76, "Trailer Park", "🏕️" },
	tower = { 14, -1000, 240, 62, "Radio Tower", "📡" }, look = { -20, -800, 204, 34, "Lookout", "🔭" }, farm = { -646, 652, 26, 66, "Kessler Farm", "🌾" },
	diner = { -214, 512, 24, 0, "Marlow's Diner", "☕" }, guns = { -146, 512, 24, 0, "Dale's Outfitters", "🔫" }, bank = { -74, 506, 24, 0, "First County Bank", "🏦" }, police = { 84, 506, 24, 0, "Sheriff", "🚓" }, clinic = { 156, 512, 24, 0, "Clinic", "➕" }, garage = { 220, 512, 24, 0, "Tess's Garage", "🔧" },
	cars = { -166, 622, 24, 0, "Ridge Motors", "🚗" }, store = { -84, 612, 24, 0, "General Store", "🛒" },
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
}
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
}
D.KIND = { "thug", "gunner", "heavy", "spotter", "cop", "swat", "tank", "boss", "ray" }
---------------------------------------------------------------- ranks: respect needed, name
D.RANKS = { { 0, "Nobody" }, { 120, "Runner" }, { 350, "Wheelman" }, { 750, "Shooter" }, { 1400, "Enforcer" }, { 2400, "Lieutenant" }, { 4000, "Underboss" }, { 6500, "Kingpin" } }
function D.rank(r) local k = 1 for i, q in ipairs(D.RANKS) do if r >= q[1] then k = i end end return k, D.RANKS[k][2], D.RANKS[k][1], D.RANKS[k + 1] and D.RANKS[k + 1][1] end
D.TUNE = { { id = "engine", n = "Engine", d = "Faster, and quicker off the line", cost = 1200, grow = 1.9, max = 5 }, { id = "tyres", n = "Tyres", d = "More grip in the bends", cost = 900, grow = 1.8, max = 5 }, { id = "plate", n = "Armour plate", d = "Every car you drive takes more hits", cost = 1100, grow = 1.8, max = 5 }, { id = "vest", n = "Body armour", d = "You take more hits", cost = 800, grow = 1.7, max = 6 }, { id = "bag", n = "Bigger bag", d = "Every robbery pays more", cost = 1500, grow = 2, max = 5 } }
function D.cost(t, l) return math.floor(t.cost * t.grow ^ l / 50 + 0.5) * 50 end
---------------------------------------------------------------- the story. Steps are done in order; after a loss you go on from the last step with cp
-- go: get there · car: get in that car · camp: beat everybody · take: hold the button at n spots · lose: shake off the police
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
}
---------------------------------------------------------------- what anybody can do at any time
D.TILLS = { { id = "gas", n = "Pump and Go till", pay = 320, wait = 150 }, { id = "store", n = "General Store till", pay = 260, wait = 150 }, { id = "guns", n = "Outfitters till", pay = 420, wait = 240 }, { id = "mill", n = "Sawmill safe", pay = 520, wait = 240 } }
D.BANK = { drill = 30, open = 60, pile = 420, wait = 420 }
D.CALLS = { { "park", "Shots fired at the trailer park" }, { "farm", "Armed men at the Kessler farm" }, { "quarry", "Break-in at the quarry" }, { "mill", "Trouble at the sawmill" }, { "look", "Armed men at the lookout" }, { "gas", "Hold-up at the Pump and Go" } }
D.CODES = { DREX = 1000, BLACKPINE = 1500 }
D.HOW = "Do jobs for Marlow, buy better cars and guns, and take over the county. Money is only safe in a stash 🏠"
return D
