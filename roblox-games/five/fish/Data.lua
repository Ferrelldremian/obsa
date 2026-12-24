-- Sky Fishing: the islands, forty flying fish, how rare they are and the numbers
local D = { R = 36, CLOUD = -11, WINDOW = 1.5, WHALE = 45 }
local V = Vector3.new
D.ISLES = {
	{ n = "Cotton Harbour", at = V(0, 0, 0), cost = 0, d = "Soft clouds and friendly fish", top = "7fd06a", side = "b98a5a", tree = "ff9ac4", glow = "ffffff", cloud = "ffffff" },
	{ n = "Thunder Rock", at = V(230, 26, -60), cost = 1500, d = "The fish here give you tingles", top = "6f8f9a", side = "55606e", tree = "4b8dff", glow = "ffe45c", cloud = "9aa6c0" },
	{ n = "Candy Reef", at = V(90, 50, -290), cost = 9000, d = "Please don't lick the bait", top = "ffb3dc", side = "a05a3c", tree = "7ff0d0", glow = "ff5fa8", cloud = "ffd0ec" },
	{ n = "Moon Garden", at = V(-190, 78, -230), cost = 45000, d = "It is always night in this corner", top = "c8ccdc", side = "8a90a8", tree = "a07fff", glow = "bff0ff", cloud = "b8b0f0" },
	{ n = "Volcano of Stars", at = V(-240, 110, 60), cost = 200000, d = "Hot water. Hotter fish", top = "5a3a48", side = "3a2430", tree = "ff7a2f", glow = "ff5a1f", cloud = "ffb08a" },
}
D.RARE = { { n = "Common", c = "ffffff", w = 100 }, { n = "Uncommon", c = "8dff7a", w = 36 }, { n = "Rare", c = "4bb3ff", w = 11 }, { n = "Epic", c = "c07fff", w = 3 }, { n = "LEGENDARY", c = "ffd23f", w = 0.6 } }
D.WILD = { { n = "", x = 1 }, { n = "Golden ", x = 5, c = "ffc92f", p = 0.03 }, { n = "Frozen ", x = 3, c = "9fe8ff", p = 0.05 }, { n = "Rainbow ", x = 15, p = 0.006 } } -- special colours
local SLOT = { 1, 1, 1, 2, 2, 3, 4, 5 }
local KG = { 1, 1.6, 2.4, 4, 7, 14, 45, 260 }
local names = { -- name, shape, two colours
	{ { "Sock Eel", "eel", "e8605f", "ffffff" }, { "Puff Sardine", "fish", "bfe0ff", "ffffff" }, { "Cotton Cod", "puffer", "ffffff", "ffd0e0" }, { "Paper Plane Fish", "ray", "f4f4f8", "4bb3ff" }, { "Umbrella Ray", "jelly", "ff4b6f", "ffe45c" }, { "Lost Balloon", "puffer", "ff3f4f", "ffffff" }, { "Kite Shark", "shark", "ff9a2f", "4bd0ff" }, { "Cloud Whale", "whale", "dff0ff", "ffffff" } },
	{ { "Spark Minnow", "fish", "ffe45c", "4b5a7a" }, { "Thunder Trout", "fish", "5f7fd0", "ffe45c" }, { "Raindrop Squid", "jelly", "4bb3ff", "d0f0ff" }, { "Battery Bass", "fish", "3a3f58", "8dff7a" }, { "Foggy Flounder", "ray", "9aa6b8", "d8e0ec" }, { "Storm Eel", "eel", "4b3fa0", "ffe45c" }, { "Lightning Shark", "shark", "ffd23f", "3a3f58" }, { "Thunder Whale", "whale", "4a5a8a", "ffe45c" } },
	{ { "Gummy Guppy", "fish", "ff5f8f", "ffd0e0" }, { "Lolly Fish", "puffer", "ff8ac4", "ffffff" }, { "Doughnut Ray", "ray", "c98a5a", "ff9ad0" }, { "Jelly Jellyfish", "jelly", "8dff9a", "ff5fa8" }, { "Choco Carp", "fish", "6f452c", "fff0d8" }, { "Marshmallow Puffer", "puffer", "fff4f8", "ffb0d0" }, { "Candy Cane Shark", "shark", "ffffff", "ff3f4f" }, { "Birthday Whale", "whale", "ffb0dc", "ffe45c" } },
	{ { "Moon Minnow", "fish", "d8dcf0", "8a90b8" }, { "Cheese Fish", "fish", "ffd24b", "ff9a2f" }, { "Night Light", "jelly", "bff0ff", "7d5cff" }, { "Astro Cod", "puffer", "f4f4f8", "ff7a2f" }, { "UFO Ray", "ray", "8a94a8", "4bffb0" }, { "Rocket Tuna", "shark", "e8ecf4", "ff4b4b" }, { "Dream Eel", "eel", "a07fff", "ffd0f0" }, { "Moon Whale", "whale", "b8b0f0", "ffffff" } },
	{ { "Ember Fish", "fish", "ff6a2f", "ffd23f" }, { "Lava Eel", "eel", "ff4b1f", "2b1a1e" }, { "Meteor Puffer", "puffer", "5a3a48", "ff7a2f" }, { "Phoenix Ray", "ray", "ff9a2f", "ff3f5f" }, { "Comet Squid", "jelly", "4bd0ff", "ffffff" }, { "Star Shark", "shark", "2b2a5a", "ffe45c" }, { "Dragon Eel", "eel", "3fbf6a", "ffd23f" }, { "Galaxy Whale", "whale", "3a2a7a", "ff8ae0" } },
}
D.FISH = {}
for z, l in ipairs(names) do for i, q in ipairs(l) do table.insert(D.FISH, { n = q[1], z = z, shape = q[2], c = q[3], c2 = q[4], r = SLOT[i], kg = KG[i] * (1 + (z - 1) * 0.35), price = ({ 4, 5, 7, 13, 18, 48, 190, 1100 })[i] * 4.2 ^ (z - 1) }) end end
function D.worth(id, kg, w) local q = D.FISH[id] return math.max(1, math.floor(q.price * (kg / q.kg) ^ 0.8 * D.WILD[w].x)) end
function D.art(id, w) -- every fish looks towards -Z and is about four studs long
	local q = D.FISH[id]
	local c, c2 = q.c, q.c2
	local W = D.WILD[w or 1]
	if W.c then c = W.c end
	local g = (W.c or q.r >= 5) and "n" or nil
	local function eyes(l, x, y, z, s) for k = -1, 1, 2 do table.insert(l, { "s", k * x, y, z, s, s, s, "ffffff" }) table.insert(l, { "s", k * (x + s * 0.28), y, z - s * 0.12, s * 0.55, s * 0.55, s * 0.55, "14101c" }) end return l end
	local l
	if q.shape == "eel" then l = {} for i = 0, 5 do table.insert(l, { "s", math.sin(i * 1.1) * 0.5, 0, -1.6 + i * 0.8, 0.9 - i * 0.08, 0.9 - i * 0.08, 1.2, i % 2 == 0 and c or c2 }) end eyes(l, 0.34, 0.2, -1.9, 0.32)
	elseif q.shape == "ray" then l = eyes({ { "s", 0, 0, 0, 1.6, 0.7, 2.6, c }, { "k", 1.4, 0, 0.2, 2.2, 2, 0.3, c, 1.57, 0, -0.6 }, { "k", -1.4, 0, 0.2, 2.2, 2, 0.3, c, 1.57, 0, 0.6 }, { "s", 0, 0.3, 0.2, 0.9, 0.3, 1.4, c2, 0, 0, 0, g }, { "c", 0, 0, 2.2, 0.2, 2.2, 0.2, c2, 1.57 } }, 0.4, 0.3, -1, 0.34)
	elseif q.shape == "jelly" then l = { { "s", 0, 0.4, 0, 2.4, 1.9, 2.4, c }, { "s", 0, 0, 0, 2.7, 0.6, 2.7, c2, 0, 0, 0, g } } for i = 0, 4 do local a = i * 1.257 table.insert(l, { "c", math.cos(a) * 0.7, -1.2, math.sin(a) * 0.7, 0.3, 1.9, 0.3, i % 2 == 0 and c or c2, 0.15 * math.sin(a), 0, 0.15 * math.cos(a) }) end eyes(l, 0.5, 0.5, -1.05, 0.42)
	elseif q.shape == "puffer" then l = { { "s", 0, 0, 0, 2.5, 2.4, 2.5, c }, { "s", 0, -0.45, -0.15, 2.1, 1.7, 2.2, c2 }, { "k", 0, 0, 1.6, 1.4, 1, 0.3, c, 1.57 } } for i = 0, 5 do local a = i * 1.047 table.insert(l, { "k", math.cos(a) * 1.25, math.sin(a) * 1.2, 0.2, 0.3, 0.6, 0.3, c2, 0, 0, a - 1.57, g }) end eyes(l, 0.6, 0.35, -1, 0.5)
	elseif q.shape == "shark" then l = eyes({ { "s", 0, 0, 0, 1.6, 1.5, 4.2, c }, { "s", 0, -0.35, -0.2, 1.3, 1, 3.6, c2 }, { "k", 0, 1.1, 0.1, 0.3, 1.2, 1.3, c, 0.3, 0, 0, g }, { "b", 0, 0.5, 2.3, 0.25, 1.9, 0.7, c, 0.5 }, { "b", 1.1, -0.3, -0.2, 1.5, 0.2, 0.7, c, 0, -0.5, -0.3 }, { "b", -1.1, -0.3, -0.2, 1.5, 0.2, 0.7, c, 0, 0.5, 0.3 }, { "b", 0, -0.35, -1.75, 0.8, 0.2, 0.3, "ffffff" } }, 0.6, 0.3, -1.4, 0.34)
	elseif q.shape == "whale" then l = eyes({ { "s", 0, 0, 0, 3, 2.7, 4.6, c }, { "s", 0, -0.6, -0.4, 2.6, 1.9, 3.8, c2 }, { "s", 0, 0.2, 2.6, 1, 0.9, 1.8, c }, { "s", 0.9, 0.5, 3.4, 1.8, 0.3, 0.9, c, 0, 0.5, 0.2 }, { "s", -0.9, 0.5, 3.4, 1.8, 0.3, 0.9, c, 0, -0.5, -0.2 }, { "s", 1.7, -0.6, -0.2, 1.6, 0.3, 0.9, c, 0, -0.4, -0.4 }, { "s", -1.7, -0.6, -0.2, 1.6, 0.3, 0.9, c, 0, 0.4, 0.4 }, { "c", 0, 1.8, -0.6, 0.25, 1, 0.25, "bff0ff", 0, 0, 0, "n" }, { "s", 0, 2.5, -0.6, 1.1, 0.5, 1.1, "bff0ff", 0, 0, 0, "n" }, { "s", 0.9, 0.9, 0.6, 0.35, 0.35, 0.35, c2, 0, 0, 0, "n" }, { "s", -0.8, 1, 1, 0.3, 0.3, 0.3, c2, 0, 0, 0, "n" } }, 1.25, 0.2, -1.5, 0.45)
	else l = eyes({ { "s", 0, 0, 0, 1.2, 1.9, 3, c }, { "s", 0, -0.35, -0.2, 1, 1.1, 2.5, c2 }, { "b", 0, 0.35, 1.8, 0.2, 1.2, 0.9, c2, 0.7 }, { "b", 0, -0.35, 1.8, 0.2, 1.2, 0.9, c2, -0.7 }, { "k", 0, 1.1, 0.1, 0.2, 0.7, 1.2, c2, 0, 0, 0, g }, { "s", 0.7, -0.2, 0, 0.9, 0.15, 0.6, c2, 0, -0.5, -0.4 }, { "s", -0.7, -0.2, 0, 0.9, 0.15, 0.6, c2, 0, 0.5, 0.4 } }, 0.5, 0.3, -0.95, 0.4) end
	if w == 4 then local R = { "ff4b5f", "ff9a2f", "ffe45c", "5fe06a", "4bb3ff", "a05cff" } for i, s in ipairs(l) do if s[8] ~= "14101c" and s[8] ~= "ffffff" then s = table.clone(s) s[8], s[12] = R[i % 6 + 1], "n" l[i] = s end end end
	return l
end
D.CFG = {
	store = "SkyFish_v1", music = { 1842801794, 1842285773 }, title = "SKY FISHING", how = "Stand at the edge, press CAST, and tap when it bites! Sell your fish at the shop.", gift = 60, star = 60000, starName = "LEGENDARY ANGLER: start again with an old stick", board = "Heaviest", show = { "Fish", "Heaviest", "Stars" },
	upgrades = {
		{ id = "luck", n = "Lucky hook", d = "Rarer fish bite more often", icon = "🍀", max = 20, cost = 70, grow = 1.5 }, { id = "reel", n = "Strong reel", d = "A bigger green bar when you fight", icon = "🎣", max = 12, cost = 60, grow = 1.55 },
		{ id = "bait", n = "Tasty bait", d = "Fish bite faster", icon = "🍤", max = 12, cost = 60, grow = 1.55 }, { id = "bag", n = "Bigger bucket", d = "Carry 3 more fish", icon = "🧺", max = 12, cost = 50, grow = 1.6 },
		{ id = "magic", n = "Magic line", d = "More golden, frozen and rainbow fish", icon = "✨", max = 12, cost = 150, grow = 1.6 }, { id = "price", n = "Good friend of the shop", d = "Fish sell for 10% more", icon = "💰", max = 25, cost = 80, grow = 1.45 },
	},
	looks = {
		{ n = "Old stick", c = "9a6a3c", c2 = "ffffff", price = 0, d = "It has a leaf on it" }, { n = "Red rocket rod", c = "f0323f", c2 = "ffe45c", price = 300, d = "Whoosh" }, { n = "Bubblegum rod", c = "ff8ac4", c2 = "ffffff", price = 900, d = "A bit sticky" }, { n = "Ice rod", c = "8fe8ff", c2 = "ffffff", price = 2500, d = "Brrr" },
		{ n = "Lightning rod", c = "ffe45c", c2 = "4b5a9a", price = 7000, d = "Don't use it in a storm", glow = true }, { n = "Star rod", c = "a07fff", c2 = "ffe45c", price = 20000, d = "It hums at night", glow = true }, { n = "Golden rod", c = "ffc21f", c2 = "fff4b0", price = 60000, d = "The king wants it back", glow = true },
	},
	quests = { { "catch", 12, "Catch 12 fish", 120 }, { "rare", 3, "Catch 3 rare fish or better", 180 }, { "sell", 300, "Sell fish for 300 coins", 130 }, { "perfect", 4, "Win 4 perfect fights", 170 }, { "wild", 1, "Catch a golden, frozen or rainbow fish", 200 }, { "new", 3, "Discover 3 new kinds of fish", 220 }, { "whale", 1, "Catch a fish while the Sky Whale is here", 160 } },
}
return D
