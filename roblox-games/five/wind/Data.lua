-- Headwind: the desert, the missions, the guns, the raiders and the numbers
local D = { HALF = 300, BASE = Vector3.new(0, 0, 215), ROOF = Vector3.new(3000, 300, 0), ROOFR = 92, LOBBY = 22, REACH = 9 }
local V = Vector3.new
---------------------------------------------------------------- the ground: the same sum on the server and on every screen
D.SITES = { -- x, z, flat radius, what stands there
	{ 0, 215, 52, "base" }, { 0, 0, 46, "rig" }, { -150, 110, 26, "ruin" }, { 160, 90, 26, "ruin" }, { -190, -40, 26, "ruin" }, { 195, -60, 26, "ruin" }, { -110, -150, 26, "ruin" }, { 90, -165, 26, "ruin" }, { 0, -215, 30, "wreck" }, { 75, 95, 20, "ruin" }, { -70, 60, 20, "ruin" },
}
local function raw(x, z)
	local h = 13 * math.noise(x / 120, z / 120, 3.7) + 6 * math.noise(x / 48, z / 48, 9.1)
	h += 2.2 * math.sin(x * 0.055 + 2.4 * math.noise(x / 80, z / 80, 1.3) * 3 + z * 0.02) -- long dunes across the wind
	local r = math.max(0, math.sqrt(x * x + z * z) - 262)
	return h + math.min(74, r * r * 0.03 + r * 0.55)
end
for _, s in ipairs(D.SITES) do s.y = math.clamp(raw(s[1], s[2]), -5, 7) end
function D.h(x, z)
	local h = raw(x, z)
	for _, s in ipairs(D.SITES) do
		local d = math.sqrt((x - s[1]) ^ 2 + (z - s[2]) ^ 2)
		if d < s[3] + 26 then local k = math.clamp((d - s[3]) / 26, 0, 1) k = k * k * (3 - 2 * k) h = s.y + (h - s.y) * k end
	end
	return h
end
function D.ground(x, z) if x > 1500 then return D.ROOF.Y end return D.h(x, z) end
function D.at(i, dx, dz) local s = D.SITES[i] return V(s[1] + (dx or 0), s.y, s[2] + (dz or 0)) end
---------------------------------------------------------------- guns
-- dmg per bullet, shots a second, range, bullets at once, how wide they spread, heat per shot (1 = too hot)
D.GUNS = {
	{ n = "Pulse Rifle", d = "Steady and true", dmg = 11, rate = 6.5, range = 190, many = 1, wide = 0.012, heat = 0.045, c = "4be0ff", price = 0, len = 3.4, snd = 1.5 },
	{ n = "Scatter Gun", d = "Eight bolts at once. Get close", dmg = 9, rate = 1.5, range = 60, many = 8, wide = 0.075, heat = 0.17, c = "ffb02e", price = 900, len = 2.8, snd = 0.8 },
	{ n = "Arc SMG", d = "Very fast, jumps to a second raider", dmg = 6, rate = 12, range = 100, many = 1, wide = 0.03, heat = 0.032, c = "c77dff", price = 2500, len = 2.4, snd = 2, arc = true },
	{ n = "Coil Rail", d = "One shot, straight through the armour", dmg = 85, rate = 0.9, range = 320, many = 1, wide = 0.001, heat = 0.3, c = "ff4f7a", price = 6000, len = 4.6, snd = 0.55 },
	{ n = "Rocket Rack", d = "Boom. Best against machines", dmg = 60, rate = 0.8, range = 220, many = 1, wide = 0.004, heat = 0.36, c = "ff6a2e", price = 15000, len = 4, snd = 0.45, boom = 15 },
}
---------------------------------------------------------------- people you fight
-- health, damage, seconds between shots, range, speed, coins, size of the target
D.FOE = {
	raider = { n = "Raider", hp = 42, dmg = 8, rate = 1.7, reach = 85, run = 13, pay = 5, r = 3, c = "b8763f", c2 = "ff7a2e", bolt = "ffb02e", speed = 95 },
	gunner = { n = "Gunner", hp = 78, dmg = 6, rate = 0.6, reach = 75, run = 9, pay = 9, r = 3.4, c = "6b4a3a", c2 = "ffd23f", bolt = "ffd23f", speed = 90, big = 1.2 },
	brute = { n = "Brute", hp = 210, dmg = 24, rate = 1.6, reach = 8, run = 17, pay = 16, r = 4.2, c = "7a2f2a", c2 = "ff3b4f", big = 1.55, melee = true },
	sniper = { n = "Marksman", hp = 34, dmg = 26, rate = 4.4, reach = 210, run = 9, pay = 12, r = 3, c = "4a4238", c2 = "ff4f7a", bolt = "ff4f7a", speed = 240, aim = 1.1 },
	drone = { n = "Drone", hp = 30, dmg = 6, rate = 1.3, reach = 70, run = 24, pay = 7, r = 2.8, c = "3a4252", c2 = "c77dff", bolt = "c77dff", speed = 85, fly = 13 },
}
-- the big ones. weak: places to shoot (x, y, z from the middle, size, share of the health)
D.BOSS = {
	walker = { n = "THE COLOSSUS", hp = 2600, r = 26, weak = { { -15, 16, -17, 5, 0.15 }, { 15, 16, -17, 5, 0.15 }, { -15, 16, 17, 5, 0.15 }, { 15, 16, 17, 5, 0.15 }, { 0, 34, -25, 6, 0.4 } }, say = "Shoot the glowing knees, then the core at the front!" },
	ship = { n = "THE VULTURE", hp = 3300, r = 20, weak = { { -17, 1, 4, 5.5, 0.27 }, { 17, 1, 4, 5.5, 0.27 }, { 0, -2, -15, 5.5, 0.46 } }, say = "Shoot both engines, then the cockpit!" },
	king = { n = "THE SALT KING", hp = 3000, r = 5, weak = { { 0, 5, 0, 5.5, 1 } }, say = "Keep moving. Jump when he slams!" },
}
function D.weak(k, cf, i) local w = D.BOSS[k].weak[i] return (cf * CFrame.new(w[1], w[2], w[3])).Position, w[4] end
function D.open(k, hp, i) -- the last weak place opens when the others are broken
	local n = #D.BOSS[k].weak
	if (hp[i] or 0) <= 0 then return false end
	if i == n and n > 1 then for j = 1, n - 1 do if (hp[j] or 0) > 0 then return false end end end
	return true
end
---------------------------------------------------------------- missions
D.MISSIONS = {
	{ id = "salvage", n = "SALVAGE RUN", d = "Open 5 crates, then call the lift", icon = "📦", time = 420, sky = "gold", pay = 90 },
	{ id = "walker", n = "STOP THE COLOSSUS", d = "A walking fortress is coming for the camp", icon = "🦾", time = 270, sky = "dust", pay = 150 },
	{ id = "rig", n = "HOLD THE RIG", d = "Six waves want your water", icon = "🛡️", time = 420, sky = "dusk", pay = 120 },
	{ id = "ship", n = "SHOOT DOWN THE VULTURE", d = "A gunship over the neon city", icon = "🚁", time = 270, sky = "night", pay = 150, roof = true },
	{ id = "king", n = "THE SALT KING", d = "The raider king fights you himself", icon = "👑", time = 270, sky = "storm", pay = 160, roof = true },
}
-- clock, how thick the air is, haze, air colour, sky glow, brightness, light outside, wind
D.SKY = {
	gold = { 16.7, 0.27, 1.8, "e8b98a", "c9753f", 2.7, "a08878", 16 }, dust = { 15.2, 0.32, 2.4, "dba36e", "b0683a", 2.3, "a88a70", 34 }, dusk = { 17.6, 0.28, 2, "d98a78", "7a4a8a", 2.2, "8a7890", 18 },
	night = { 0, 0.26, 1.4, "3a3f78", "2a1f5a", 3.4, "aab0ff", 20 }, storm = { 17.7, 0.33, 2.4, "a86a80", "6a2f5a", 2.6, "c8a0b8", 46 }, camp = { 16.4, 0.26, 1.5, "ecc49a", "c97a4a", 2.7, "a89484", 12 },
}
D.CFG = {
	store = "Wind_v1", music = { 1836405813, 1840082532 }, title = "HEADWIND", how = "The desert belongs to the raiders. Pick a mission, ride the crawler and take it back.", gift = 80, star = 40000, starName = "LEGEND OF THE WIND: start again with a star", board = "Kills", show = { "Kills", "Wins" },
	upgrades = {
		{ id = "dmg", n = "Hotter coils", d = "All guns do 8% more", icon = "🔥", max = 20, cost = 80, grow = 1.42 }, { id = "hp", n = "Thicker armour", d = "15 more health", icon = "🛡️", max = 15, cost = 70, grow = 1.42 },
		{ id = "cool", n = "Cooling fins", d = "Guns get hot 6% slower", icon = "❄️", max = 10, cost = 100, grow = 1.5 }, { id = "boots", n = "Dune boots", d = "Run faster", icon = "🥾", max = 8, cost = 90, grow = 1.55 },
		{ id = "tech", n = "Better tech", d = "Dome and EMP are ready sooner", icon = "🔋", max = 8, cost = 150, grow = 1.6 }, { id = "pay", n = "Scrap dealer", d = "12% more coins", icon = "💰", max = 20, cost = 90, grow = 1.45 },
	},
	looks = {
		{ n = "Vanguard", c = "3f4a5c", c2 = "4be0ff", price = 0, d = "Steel plates and a blue cape" }, { n = "Dust Fox", c = "c9853f", c2 = "ffe08a", price = 300, d = "Made for the dunes" }, { n = "Neon Ronin", c = "2a2140", c2 = "ff4fd0", price = 1200, d = "Glows in the dark" },
		{ n = "Oasis", c = "2f7a68", c2 = "8dffc0", price = 3500, d = "The colour of water" }, { n = "Red Storm", c = "8a2430", c2 = "ff9a5a", price = 9000, d = "They see you coming" }, { n = "Salt Queen", c = "e8e4dc", c2 = "ffd23f", price = 25000, d = "White armour, golden cape" },
	},
	quests = { { "kill", 25, "Beat 25 raiders", 150 }, { "win", 2, "Win 2 missions", 220 }, { "crate", 5, "Open 5 crates", 160 }, { "weak", 4, "Break 4 weak spots", 200 }, { "ride", 60, "Ride the crawler for 60 seconds", 130 }, { "play", 3, "Finish 3 missions", 140 }, { "drone", 8, "Shoot 8 drones", 150 } },
}
---------------------------------------------------------------- what everything looks like. 1 = one stud
local K, S = "1c1a22", "d8b08a"
function D.foe(k) -- body and one leg, feet at 0
	local f = D.FOE[k]
	if k == "drone" then
		return { { "s", 0, 0, 0, 3, 1.6, 3, f.c, 0, 0, 0, "m" }, { "s", 0, -0.1, -1.3, 1.1, 1.1, 0.8, f.c2, 0, 0, 0, "n" }, { "b", 0, 0.3, 0, 6.4, 0.3, 0.5, K }, { "c", 3.2, 0.5, 0, 2.6, 0.2, 2.6, f.c2, 0, 0, 0, "x" }, { "c", -3.2, 0.5, 0, 2.6, 0.2, 2.6, f.c2, 0, 0, 0, "x" }, { "c", 0.5, -1, -1, 0.3, 1.8, 0.3, K, 1.571 } }, nil
	end
	local l = { { "b", 0, 3.3, 0, 2.1, 2.3, 1.2, f.c, 0, 0, 0, "f" }, { "b", 0, 2.1, 0.1, 2.5, 1.5, 1.5, f.c, 0, 0, 0, "f" }, { "b", 0, 3.5, -0.68, 1.4, 1.1, 0.25, "5a5560", 0, 0, 0, "m" }, { "b", 0, 5.25, 0, 1.3, 1.4, 1.3, S }, { "b", 0, 5.55, 0.12, 1.6, 1.3, 1.5, f.c, 0, 0, 0, "f" }, { "b", 0, 5.3, -0.7, 1.35, 0.42, 0.2, f.c2, 0, 0, 0, "n" }, { "b", 0, 4.75, -0.62, 1.4, 0.6, 0.35, K },
		{ "b", 0, 4.45, 0, 1.9, 0.6, 1.7, f.c2, 0, 0, 0, "f" }, { "b", 1.35, 3.6, -0.6, 0.6, 0.65, 1.9, f.c, 0.2, 0, 0, "f" }, { "b", -1.1, 3.3, -1, 0.6, 0.65, 1.9, f.c, 0, -0.5, 0, "f" }, { "b", 0.75, 3.4, 0.95, 0.5, 2, 0.6, "5a4a3a", 0, 0, 0.2 } }
	local function add(...) for _, q in ipairs({ ... }) do table.insert(l, q) end end
	if k == "raider" then add({ "b", 1, 3.5, -2, 0.32, 0.5, 2.8, K, 0, 0, 0, "m" }, { "b", 1, 3.8, -1.8, 0.14, 0.14, 1.8, f.c2, 0, 0, 0, "n" }, { "b", -1.35, 4.35, 0, 1, 0.35, 1.3, "8a5a3a", 0, 0, 0.3, "m" })
	elseif k == "gunner" then add({ "c", 0.9, 3.3, -2.2, 1, 3, 1, K, 1.571, 0, 0, "m" }, { "c", 0.9, 3.3, -3.8, 0.7, 0.4, 0.7, f.c2, 1.571, 0, 0, "n" }, { "b", 0, 3.6, 1.2, 2, 2.2, 1.1, "4a4550", 0, 0, 0, "m" }, { "b", 1.4, 4.5, 0, 1.1, 0.5, 1.5, "8d99a8", 0, 0, -0.3, "m" }, { "b", -1.4, 4.5, 0, 1.1, 0.5, 1.5, "8d99a8", 0, 0, 0.3, "m" })
	elseif k == "brute" then add({ "b", 1.35, 4, -2.4, 0.4, 0.4, 3.6, "5a4a3a" }, { "b", 1.35, 4.2, -4, 0.5, 2.2, 1.4, "8d99a8", 0, 0, 0, "m" }, { "b", 1.35, 5.4, -4, 0.55, 0.3, 1.5, f.c2, 0, 0, 0, "n" }, { "b", -1.5, 3.2, -1.7, 2.2, 3.4, 0.35, "5a5560", 0, 0.2, 0, "m" }, { "b", -1.5, 3.2, -1.95, 0.35, 2.6, 0.1, f.c2, 0, 0.2, 0, "n" }, { "k", 0.55, 6.6, 0, 0.5, 1.1, 0.5, "d8d0c0" }, { "k", -0.55, 6.6, 0, 0.5, 1.1, 0.5, "d8d0c0" })
	else add({ "b", 0.9, 3.75, -2.7, 0.28, 0.4, 4.8, K, 0, 0, 0, "m" }, { "c", 0.9, 4.2, -1.8, 0.4, 1.1, 0.4, f.c2, 1.571, 0, 0, "n" }, { "b", 0, 2.6, 0.75, 2.6, 4, 0.18, "5a5040", 0.12, 0, 0, "f" }) end
	return l, { { "b", 0, -1, 0, 0.85, 2, 0.95, "4a3f3a", 0, 0, 0, "f" }, { "b", 0, -1.75, -0.12, 0.95, 0.5, 1.3, K } }
end
-- the Colossus: body, one hip, one shin. Knees are 15 out, 16 up, 17 along
D.WALKER = {
	{ "b", 0, 36, 0, 30, 13, 46, "6b5648", 0, 0, 0, "m" }, { "b", 0, 43.5, 2, 22, 5, 34, "55463c", 0, 0, 0, "m" }, { "b", 0, 29, 0, 20, 3, 38, "3a3230", 0, 0, 0, "m" }, { "b", 0, 34, -24, 17, 12, 4, "3a3230", 0, 0, 0, "m" }, { "b", 0, 41.5, -23.6, 19, 1, 1, "ff5a2e", 0, 0, 0, "n" }, { "b", 9, 47, -8, 5, 5, 8, "4a4038", 0, 0, 0, "m" }, { "b", -9, 47, -8, 5, 5, 8, "4a4038", 0, 0, 0, "m" },
	{ "c", 9, 47.5, -17, 2, 13, 2, "2a2624", 1.571, 0, 0, "m" }, { "c", -9, 47.5, -17, 2, 13, 2, "2a2624", 1.571, 0, 0, "m" }, { "c", 7, 51, 12, 3, 12, 3, "2a2624", 0, 0, 0, "m" }, { "c", 0, 53, 14, 3, 16, 3, "2a2624", 0, 0, 0, "m" }, { "c", -7, 50, 12, 3, 10, 3, "2a2624", 0, 0, 0, "m" }, { "b", 15.3, 36, 0, 0.5, 7, 30, "a8402a", 0, 0, 0, "f" }, { "b", -15.3, 36, 0, 0.5, 7, 30, "a8402a", 0, 0, 0, "f" }, { "b", 15.7, 40.5, 0, 0.4, 0.6, 40, "ffb02e", 0, 0, 0, "n" }, { "b", -15.7, 40.5, 0, 0.4, 0.6, 40, "ffb02e", 0, 0, 0, "n" },
	{ "b", 0, 36, 24, 12, 8, 3, "3a3230", 0, 0, 0, "m" }, { "b", 0, 36, 25.6, 8, 1.2, 0.4, "ff5a2e", 0, 0, 0, "n" },
}
D.THIGH = { { "b", 0, 7, 0, 6, 16, 7, "55463c", 0, 0, 0, "m" }, { "b", 0, 14, 0, 8, 6, 9, "3a3230", 0, 0, 0, "m" } }
D.SHIN = { { "b", 0, -7, 0, 5, 14, 6, "6b5648", 0, 0, 0, "m" }, { "b", 0, -15, 0, 9, 2.4, 12, "3a3230", 0, 0, 0, "m" }, { "b", 0, -6, -3.2, 2, 8, 0.4, "ffb02e", 0, 0, 0, "n" } }
D.SHIP = {
	{ "b", 0, 0, 0, 9, 7, 30, "3a3f4e", 0, 0, 0, "m" }, { "s", 0, -1.5, -15, 8.4, 6.4, 13, "20242e", 0, 0, 0, "m" }, { "b", 0, 2.5, 3, 40, 1.4, 11, "4a5060", 0, 0, 0, "m" }, { "c", -17, 1, 4, 8, 13, 8, "2a2e38", 1.571, 0, 0, "m" }, { "c", 17, 1, 4, 8, 13, 8, "2a2e38", 1.571, 0, 0, "m" }, { "c", -17, 1, 10.8, 6, 0.6, 6, "ff7a2e", 1.571, 0, 0, "n" }, { "c", 17, 1, 10.8, 6, 0.6, 6, "ff7a2e", 1.571, 0, 0, "n" },
	{ "b", 0, 6, 15, 1, 10, 7, "a8402a", 0.3, 0, 0, "m" }, { "b", 0, 1, 18, 16, 1, 5, "4a5060", 0, 0, 0, "m" }, { "c", 5, -4.5, -8, 1.3, 9, 1.3, "14161c", 1.571, 0, 0, "m" }, { "c", -5, -4.5, -8, 1.3, 9, 1.3, "14161c", 1.571, 0, 0, "m" }, { "b", 4.7, 0.5, -2, 0.3, 0.8, 20, "ff4f7a", 0, 0, 0, "n" }, { "b", -4.7, 0.5, -2, 0.3, 0.8, 20, "ff4f7a", 0, 0, 0, "n" },
}
D.KING = {
	{ "b", 0, 6, 0, 4.2, 4.6, 2.6, "e4dccc", 0, 0, 0, "m" }, { "b", 0, 3.4, 0, 3.6, 1.4, 2.6, "3a2a3a", 0, 0, 0, "f" }, { "b", 0, 9.3, 0, 2, 2.2, 2.2, "2a2030", 0, 0, 0, "m" }, { "b", 0, 9.4, -1.15, 1.7, 0.4, 0.2, "ff3b6a", 0, 0, 0, "n" }, { "k", 0.8, 11.1, 0, 0.6, 1.8, 0.6, "ffd23f", 0, 0, 0, "m" }, { "k", 0, 11.4, 0, 0.7, 2.4, 0.7, "ffd23f", 0, 0, 0, "m" }, { "k", -0.8, 11.1, 0, 0.6, 1.8, 0.6, "ffd23f", 0, 0, 0, "m" }, { "s", 0, 6.4, -1.3, 1.5, 1.5, 0.7, "ff3b6a", 0, 0, 0, "n" },
	{ "s", 2.9, 8, 0, 2.8, 2.2, 3, "ffd23f", 0, 0, 0, "m" }, { "s", -2.9, 8, 0, 2.8, 2.2, 3, "ffd23f", 0, 0, 0, "m" }, { "b", 2.9, 5.8, -1, 1.2, 1.4, 3.8, "e4dccc", 0.2, 0, 0, "m" }, { "b", -2.9, 5.6, -0.4, 1.2, 3.6, 1.4, "e4dccc", 0.2, 0, 0, "m" }, { "b", 2.9, 6, -7, 0.35, 1.3, 9, "ff3b6a", 0, 0, 0, "n" }, { "b", 2.9, 6, -2.9, 1, 1.9, 0.8, "ffd23f", 0, 0, 0, "m" },
}
D.KLEG = { { "b", 0, -1.5, 0, 1.6, 3, 1.8, "3a2a3a", 0, 0, 0, "f" }, { "b", 0, -2.4, -0.3, 1.8, 1.4, 2.4, "e4dccc", 0, 0, 0, "m" } }
-- the crawler's hull. y 0 is the deck
D.HULL = {
	{ "b", 0, -2.2, 0, 22, 3.4, 34, "4a5060", 0, 0, 0, "m" }, { "b", 0, -4.4, 0, 14, 1.8, 24, "2e323c", 0, 0, 0, "m" }, { "b", 11.4, 1, 1, 0.8, 3, 30, "6b5648", 0, 0, 0, "m" }, { "b", -11.4, 1, 1, 0.8, 3, 30, "6b5648", 0, 0, 0, "m" }, { "b", 0, 1, -16.6, 22, 3, 0.8, "6b5648", 0, 0, 0, "m" }, { "b", 11.9, 1.4, 1, 0.3, 0.5, 26, "4be0ff", 0, 0, 0, "n" }, { "b", -11.9, 1.4, 1, 0.3, 0.5, 26, "4be0ff", 0, 0, 0, "n" }, { "b", 0, -1.6, -17.4, 18, 0.6, 0.4, "4be0ff", 0, 0, 0, "n" },
	{ "b", 0, 0.9, -13, 7, 2, 2, "2e323c", 0, 0, 0, "m" }, { "b", 0, 2.2, -13.2, 5, 0.6, 1.2, "4be0ff", 0.5, 0, 0, "n" }, { "c", 9, 2.6, 13, 1.6, 5, 1.6, "2e323c", 0, 0, 0, "m" }, { "c", -9, 2.2, 13, 1.6, 4.4, 1.6, "2e323c", 0, 0, 0, "m" }, { "b", 5, 1.2, 9, 4, 2.4, 4, "a8703a", 0, 0.3, 0, "w" }, { "b", -4, 1, 11, 5, 2, 3, "7a3f2f", 0, -0.1, 0, "f" }, { "c", 10.4, 7, 15, 0.4, 13, 0.4, "8d99a8", 0, 0, 0, "m" },
	{ "b", 0, -3.7, 25, 9, 0.6, 18.4, "6b5648", 0.42, 0, 0, "m" },
}
return D
