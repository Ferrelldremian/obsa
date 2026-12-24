-- Cats vs Dogs: every weapon, game mode and pet. Change numbers here to change the game.
local D = {}
local K, W, G, Y, R, B, P, O = "20242e", "ffffff", "8d99a8", "ffd23f", "ff4b4b", "4b8dff", "ff8ac4", "ff9130"
local function N(n, f) local o = {} for i = 0, n - 1 do for _, q in ipairs(f(i)) do table.insert(o, q) end end return o end
local function join(...) local o = {} for _, l in ipairs({ ... }) do for _, q in ipairs(l) do table.insert(o, q) end end return o end

---------------------------------------------------------------- weapons
-- kind: melee swings, gun shoots something that flies, ray hits at once, lob explodes
-- t: 1 common, 2 rare, 3 epic. Both chests always give the same rarity, so nobody is just luckier
-- rate: seconds between hits. knock: how far it pushes. clip: shots before reloading. m: the model, held at 0,0,0 and pointing to -z
D.WEAPONS = {
	{ id = "paws", n = "Paws", kind = "melee", t = 0, dmg = 10, rate = 0.42, range = 8, knock = 14, d = "Always with you", m = {} },
	{ id = "claws", n = "Claw Gloves", kind = "melee", t = 1, dmg = 14, rate = 0.26, range = 8.5, knock = 8, d = "Very fast scratches", m = join({ { "b", 0, 0, 0, 0.9, 0.7, 0.9, P } }, N(3, function(i) return { { "k", (i - 1) * 0.3, 0.1, -0.95, 0.2, 1.2, 0.2, "e8edf3", -1.571, 0, 0, "m" } } end)) },
	{ id = "bone", n = "Bone Club", kind = "melee", t = 1, dmg = 25, rate = 0.55, range = 9.5, knock = 36, d = "A solid whack", m = { { "c", 0, 0, -1.4, 0.45, 3.2, 0.45, "fff6e4", 1.571 }, { "s", 0.26, 0, -3, 0.75, 0.75, 0.75, "fff6e4" }, { "s", -0.26, 0, -3, 0.75, 0.75, 0.75, "fff6e4" }, { "s", 0.2, 0, 0.2, 0.55, 0.55, 0.55, "fff6e4" }, { "s", -0.2, 0, 0.2, 0.55, 0.55, 0.55, "fff6e4" } } },
	{ id = "stick", n = "Fetch Stick", kind = "melee", t = 1, dmg = 19, rate = 0.48, range = 14, knock = 22, d = "The longest reach", m = { { "c", 0, 0, -1.9, 0.32, 6, 0.32, "8a5a3c", 1.571, 0, 0, "w" }, { "k", 0, 0, -5.2, 0.6, 1, 0.6, "c98b52", -1.571 }, { "s", 0.3, 0.3, -3.4, 0.7, 0.2, 0.9, "5fae3a", 0, 0.5 } } },
	{ id = "fish", n = "Swordfish", kind = "melee", t = 2, dmg = 27, rate = 0.42, range = 11, knock = 26, d = "Sharp end first", m = { { "s", 0, 0, -1.1, 0.9, 1.1, 2.6, "5b8bd9" }, { "s", 0, -0.2, -1.1, 0.8, 0.8, 2.3, "dfe9f5" }, { "k", 0, 0, -3.5, 0.3, 2.6, 0.3, "b9c6d6", -1.571 }, { "k", 0, 0.7, -0.9, 0.16, 0.8, 0.9, "3f6bb5" }, { "k", 0, 0, 0.6, 0.2, 0.9, 1.2, "3f6bb5", 1.571 }, { "s", 0.36, 0.15, -1.9, 0.2, 0.24, 0.24, K }, { "s", -0.36, 0.15, -1.9, 0.2, 0.24, 0.24, K } } },
	{ id = "bonk", n = "Big Bonk", kind = "melee", t = 3, dmg = 52, rate = 0.95, range = 11, knock = 78, d = "Slow. Sends them flying", m = { { "c", 0, 0, -1.4, 0.4, 4, 0.4, "8a5a3c", 1.571, 0, 0, "w" }, { "c", 0, 0, -3.6, 1.7, 2.8, 1.7, R, 0, 0, 1.571 }, { "c", 1.45, 0, -3.6, 1.9, 0.35, 1.9, Y, 0, 0, 1.571 }, { "c", -1.45, 0, -3.6, 1.9, 0.35, 1.9, Y, 0, 0, 1.571 } } },
	{ id = "sling", n = "Slingshot", kind = "gun", t = 1, dmg = 21, rate = 0.42, speed = 150, grav = 40, clip = 12, knock = 12, size = 0.7, c = G, d = "Simple and steady", m = { { "c", 0, -0.3, 0, 0.35, 1.4, 0.35, "8a5a3c" }, { "c", 0.35, 0.7, 0, 0.3, 1.1, 0.3, "8a5a3c", 0, 0, -0.5 }, { "c", -0.35, 0.7, 0, 0.3, 1.1, 0.3, "8a5a3c", 0, 0, 0.5 }, { "b", 0, 1.05, 0.25, 1.2, 0.12, 0.12, R } } },
	{ id = "water", n = "Water Blaster", kind = "gun", t = 1, dmg = 5, rate = 0.08, speed = 95, grav = 60, clip = 55, knock = 9, size = 0.6, spread = 2, c = "7fd8ff", d = "Pushes them away", m = { { "b", 0, 0, -0.5, 0.7, 0.8, 2.2, "2ec4e6" }, { "c", 0, 0.65, 0, 0.8, 1.2, 0.8, "ff8a3c", 1.571 }, { "c", 0, 0.05, -1.9, 0.35, 0.8, 0.35, Y, 1.571 }, { "b", 0, -0.55, 0.1, 0.4, 0.8, 0.5, "1a7f9c" } } },
	{ id = "bubble", n = "Bubble Gun", kind = "gun", t = 1, dmg = 11, rate = 0.24, speed = 62, grav = -4, clip = 18, knock = 6, lift = 34, size = 1.8, c = "c9f0ff", glass = true, d = "Bubbles lift them up", m = { { "b", 0, 0, -0.4, 0.7, 0.7, 1.5, "b98aff" }, { "t", 0, 0.1, -1.5, 1.3, 1.3, 0.8, P }, { "s", 0, 0.7, 0, 0.9, 0.9, 0.9, "8fe8ff", 0, 0, 0, "l" }, { "b", 0, -0.55, 0.1, 0.4, 0.7, 0.5, "7d5cff" } } },
	{ id = "yarn", n = "Yarn Blaster", kind = "gun", t = 2, dmg = 15, rate = 0.19, speed = 165, grav = 14, clip = 22, knock = 9, size = 0.9, c = "ff6f9f", d = "Quick yarn balls", m = { { "b", 0, 0, -0.5, 0.75, 0.75, 2.2, "6f7f94" }, { "s", 0, 0.75, 0.1, 1.2, 1.2, 1.2, "ff6f9f" }, { "t", 0, 0.75, 0.1, 1.35, 1.35, 0.6, "ff9bbd", 0.5, 0.6 }, { "c", 0, 0, -1.9, 0.5, 0.9, 0.5, K, 1.571 }, { "b", 0, -0.6, 0.2, 0.4, 0.8, 0.5, K } } },
	{ id = "kibble", n = "Kibble Cannon", kind = "gun", t = 2, dmg = 8, pellets = 7, rate = 0.8, speed = 170, grav = 10, life = 0.32, clip = 6, knock = 11, size = 0.55, spread = 7, c = "b5713a", d = "Deadly up close", m = { { "c", 0, 0.1, -0.9, 0.95, 2.6, 0.95, "d9534a", 1.571 }, { "c", 0, 0.1, -2.2, 1.25, 0.4, 1.25, Y, 1.571 }, { "b", 0, -0.35, 0.5, 0.5, 0.7, 1.4, "8a5a3c", 0.3, 0, 0, "w" } } },
	{ id = "bow", n = "Feather Bow", kind = "gun", t = 2, dmg = 38, rate = 0.8, speed = 215, grav = 26, clip = 8, knock = 22, size = 0.5, long = 3, c = "fff6e4", d = "One good shot", m = { { "c", 0, 0.9, -0.3, 0.3, 1.9, 0.3, "a8703f", -0.35 }, { "c", 0, -0.9, -0.3, 0.3, 1.9, 0.3, "a8703f", 0.35 }, { "c", 0, 0, 0.12, 0.07, 3.4, 0.07, W }, { "s", 0, 1.9, 0, 0.2, 0.9, 0.5, B }, { "s", 0, -1.9, 0, 0.2, 0.9, 0.5, R } } },
	{ id = "disc", n = "Frisbee", kind = "gun", t = 2, dmg = 27, rate = 0.62, speed = 105, grav = 0, back = true, clip = 8, knock = 24, size = 2, flat = true, c = "ff5f4a", d = "Comes back for a second hit", m = { { "c", 0, 0, -0.9, 2.2, 0.25, 2.2, "ff5f4a" }, { "c", 0, 0.08, -0.9, 1.2, 0.25, 1.2, Y } } },
	{ id = "ice", n = "Ice Cream Blaster", kind = "gun", t = 2, dmg = 13, rate = 0.27, speed = 120, grav = 24, clip = 16, knock = 5, slow = 1.6, size = 1.1, c = "b8f0ff", d = "Slows them down", m = { { "k", 0, 0, -0.3, 1.1, 2.2, 1.1, "e0a458", 1.571 }, { "s", 0, 0, -1.6, 1.3, 1.3, 1.3, P }, { "s", 0, 0.7, -1.4, 1, 1, 1, "8dffd9" }, { "s", 0, 1.3, -1.4, 0.35, 0.35, 0.35, R } } },
	{ id = "zap", n = "Static Sweater", kind = "ray", t = 2, dmg = 23, rate = 0.45, range = 34, clip = 12, knock = 8, c = "8dff7a", wide = 2.6, d = "Zaps. Hard to miss, short range", m = { { "b", 0, 0, -0.4, 1.1, 1, 1.3, "7d5cff", 0, 0, 0, "f" }, { "c", 0.3, 0.1, -1.4, 0.16, 1, 0.16, G, 1.571 }, { "c", -0.3, 0.1, -1.4, 0.16, 1, 0.16, G, 1.571 }, { "s", 0.3, 0.1, -2, 0.4, 0.4, 0.4, "8dff7a", 0, 0, 0, "n" }, { "s", -0.3, 0.1, -2, 0.4, 0.4, 0.4, "8dff7a", 0, 0, 0, "n" } } },
	{ id = "squeak", n = "Squeaky Bombs", kind = "lob", t = 2, dmg = 42, splash = 11, rate = 0.85, speed = 78, grav = 90, fuse = 1.3, bounce = 0.5, clip = 4, knock = 48, size = 1.5, c = Y, d = "Bounce, then boom", m = { { "s", 0, 0, -0.6, 1.4, 1.4, 1.4, Y }, { "s", 0, 0.75, -0.6, 0.5, 0.4, 0.5, R }, { "s", 0.3, 0.2, -1.2, 0.25, 0.3, 0.2, K }, { "s", -0.3, 0.2, -1.2, 0.25, 0.3, 0.2, K } } },
	{ id = "mud", n = "Mud Mortar", kind = "lob", t = 2, dmg = 31, splash = 13, rate = 0.95, speed = 95, grav = 95, slow = 1.4, clip = 5, knock = 26, size = 1.4, c = "6b4428", d = "Big messy splash", m = { { "c", 0, 0.1, -0.7, 1.2, 2.2, 1.2, "5f7a3a", 1.571 }, { "c", 0, 0.1, -1.9, 1.5, 0.4, 1.5, "42562a", 1.571 }, { "b", 0, -0.6, 0.1, 0.4, 0.8, 0.5, K } } },
	{ id = "tennis", n = "Ball Machine", kind = "gun", t = 3, dmg = 10, rate = 0.09, speed = 170, grav = 18, clip = 45, knock = 6, size = 0.8, spread = 2.4, c = "d6f03a", d = "So many tennis balls", m = { { "b", 0, 0, -0.4, 1.1, 1.1, 1.8, "2f8f63" }, { "c", 0, 1, 0, 1.2, 0.9, 1.2, "dfe9f5", 0, 0, 0, "l" }, { "s", 0.2, 1, 0.1, 0.5, 0.5, 0.5, "d6f03a" }, { "s", -0.2, 1.05, -0.1, 0.5, 0.5, 0.5, "d6f03a" }, { "c", 0, 0, -1.7, 0.7, 1, 0.7, K, 1.571 }, { "b", 0, -0.8, 0.2, 0.4, 0.7, 0.5, K } } },
	{ id = "laser", n = "Laser Pointer", kind = "ray", t = 3, dmg = 46, rate = 1.05, range = 260, clip = 5, knock = 16, c = "ff3b5c", wide = 1.5, zoom = 34, d = "Chase THIS. Aim and zoom", m = { { "c", 0, 0, -0.8, 0.5, 3, 0.5, K, 1.571 }, { "c", 0, 0, -2.35, 0.6, 0.3, 0.6, G, 1.571 }, { "s", 0, 0, -2.5, 0.35, 0.35, 0.35, "ff3b5c", 0, 0, 0, "n" }, { "c", 0, 0.55, -0.5, 0.4, 1.3, 0.4, "4a5464", 1.571 }, { "b", 0, 0.28, -0.1, 0.2, 0.3, 0.3, R } } },
	{ id = "rocket", n = "Fireworks", kind = "lob", t = 3, dmg = 50, splash = 11, rate = 1, speed = 118, grav = 0, clip = 4, knock = 62, size = 1.1, long = 2, c = R, d = "Boom with colours", m = { { "c", 0, 0.2, -0.6, 1.1, 3.4, 1.1, "4b3778", 1.571 }, { "c", 0, 0.2, -2.3, 1.4, 0.4, 1.4, P, 1.571 }, { "k", 0, 0.2, -2.7, 0.7, 0.9, 0.7, R, -1.571 }, { "c", 0, 0.2, 1.1, 1.3, 0.4, 1.3, Y, 1.571 }, { "b", 0, -0.6, 0, 0.4, 0.8, 0.5, K } } },
}
D.WEAPON = {}
for i, w in ipairs(D.WEAPONS) do D.WEAPON[w.id] = w w.i = i end
D.WEAPON.lava = { id = "lava", n = "the lava", kind = "hazard", t = 0, dmg = 16, knock = 0, lift = 62, c = "ff6a2a", m = {} } -- the floor on Lava Island
D.RARE = { [0] = { "BASIC", "8d99a8" }, { "COMMON", "6fd08a" }, { "RARE", "4bb3ff" }, { "EPIC", "ff8a3c" } }
-- KOs with a weapon paint it: { KOs, name, colour }
D.PAINT = { { 0, "Normal" }, { 10, "Silver", "cfe0f5" }, { 30, "Gold", "ffcf3f" }, { 80, "Galaxy", "b06bff" } }
function D.paintOf(kos) local n = 1 for i, p in ipairs(D.PAINT) do if (kos or 0) >= p[1] then n = i end end return n end

---------------------------------------------------------------- game modes
-- win: "ko" first to `to` round wins, "steps" climb the ladder, "hill" seconds in the middle, "treats" collect them, "fall" first to `to`, only falling counts
local function kinds(...) local ok = {} for _, k in ipairs({ ... }) do ok[k] = true end return function(w) return w.t > 0 and ok[w.kind] end end
local function only(...) local ok = {} for _, k in ipairs({ ... }) do ok[k] = true end return function(w) return ok[w.id] == true end end
D.MODES = {
	{ id = "classic", n = "Classic Duel", d = "Any weapon can come out. First to 3 wins.", win = "ko", to = 3, hp = 100, c = "ff8a3c", icon = "bone", pool = function(w) return w.t > 0 end },
	{ id = "claws", n = "Claws Out", d = "Close range only. No shooting!", win = "ko", to = 3, hp = 110, c = "ff5f8f", icon = "claws", pool = kinds("melee") },
	{ id = "sniper", n = "Long Shot", d = "Bows, slingshots and lasers. Aim well.", win = "ko", to = 3, hp = 100, c = "4bb3ff", icon = "laser", pool = only("bow", "laser", "sling") },
	{ id = "boom", n = "Boom Boom", d = "Everything explodes.", win = "ko", to = 3, hp = 130, c = "e0483f", icon = "rocket", pool = kinds("lob") },
	{ id = "onehit", n = "One Hit", d = "One hit and you're out. First to 5.", win = "ko", to = 5, hp = 1, c = "b06bff", icon = "bow", pool = only("bow", "sling", "laser", "disc", "bone", "stick") },
	{ id = "ladder", n = "Weapon Ladder", d = "Every KO gives the next weapon. Finish all 7.", win = "steps", to = 7, hp = 90, c = "2ec4a0", icon = "tennis", ladder = { "tennis", "rocket", "yarn", "kibble", "bow", "bone", "paws" }, noChest = true },
	{ id = "sumo", n = "Sumo", d = "No walls. Knock them off the edge!", win = "fall", to = 3, hp = 100, c = "ffb52e", icon = "bonk", pool = only("bonk", "bone", "bubble", "water", "disc", "squeak"), open = true, push = 1.55 },
	{ id = "hill", n = "King of the Yard", d = "Stand in the ring for 25 seconds.", win = "hill", to = 25, hp = 100, c = "45c97b", icon = "yarn", pool = function(w) return w.t > 0 end, back = 3 },
	{ id = "treats", n = "Treat Rush", d = "Grab 12 treats first. KOs steal 2.", win = "treats", to = 12, hp = 80, c = "d99a4e", icon = "ice", pool = function(w) return w.t > 0 end, back = 3 },
	{ id = "moon", n = "Moon Paws", d = "Low gravity. Huge jumps.", win = "ko", to = 3, hp = 100, c = "5a6bd9", icon = "bubble", pool = function(w) return w.t > 0 and w.id ~= "bubble" end, gravity = 62 },
	{ id = "chaos", n = "Chaos", d = "The rules change every 8 seconds.", win = "ko", to = 3, hp = 120, c = "ff4fd8", icon = "zap", pool = function(w) return w.t > 0 end, chaos = true },
	{ id = "loadout", n = "My Loadout", d = "Bring 3 weapons from your inventory.", win = "ko", to = 3, hp = 110, c = "6f7f94", icon = "fish", loadout = true, noChest = true },
}
D.MODE = {}
for i, m in ipairs(D.MODES) do D.MODE[m.id] = m m.i = i end
D.CHAOS = { { "speed", "SUPER SPEED" }, { "moon", "MOON GRAVITY" }, { "swap", "WEAPON SWAP" }, { "double", "DOUBLE DAMAGE" }, { "gift", "EPIC GIFTS" }, { "slip", "BIG KNOCKBACK" } }
-- what can come out of a chest in a mode, by rarity. If a mode has none of a rarity, the nearest one is used
function D.pool(mode, tier)
	for _, t in ipairs({ tier, tier - 1, tier + 1, tier - 2, tier + 2 }) do
		local o = {}
		for _, w in ipairs(D.WEAPONS) do if w.t == t and mode.pool(w) then table.insert(o, w.id) end end
		if #o > 0 then return o end
	end
	return { "bone" }
end
D.TIERS = { 1, 1, 1, 2, 2, 2, 2, 3, 3 } -- how often each rarity comes up

---------------------------------------------------------------- pets. Earned with coins from playing, never sold. Looks only
D.PETS = {
	{ id = "mochi", side = 1, n = "Mochi", d = "Ginger, always hungry", c = "f2913d", b = "ffe3bd", a = "c9661c", eye = "5fae3a", price = 0 },
	{ id = "shadow", side = 1, n = "Shadow", d = "You never hear her", c = "34313f", b = "5a566a", a = "1f1d28", eye = "ffd23f", price = 150 },
	{ id = "duchess", side = 1, n = "Duchess", d = "Too fancy for mud", c = "fbf6ef", b = "ffffff", a = "e7d8c9", eye = "4aa8ff", price = 300 },
	{ id = "patches", side = 1, n = "Patches", d = "Nine lives, three colours", c = "fff4e4", b = "ffffff", a = "3a3440", eye = "46b98a", price = 600 },
	{ id = "bubblegum", side = 1, n = "Bubblegum", d = "Not a natural colour", c = "ff8ac4", b = "ffe0f0", a = "c94f92", eye = "7d5cff", price = 1200 },
	{ id = "biscuit", side = 2, n = "Biscuit", d = "Short legs, big heart", c = "e59a4b", b = "fff6e6", a = "c47a30", eye = "4a2f1c", up = true, price = 0 },
	{ id = "dot", side = 2, n = "Dot", d = "Counts her spots", c = "fbfbfb", b = "ffffff", a = "26242c", eye = "4a2f1c", price = 150 },
	{ id = "tank", side = 2, n = "Tank", d = "Slow to anger. Sort of", c = "b98a63", b = "f4e2cb", a = "8d6442", eye = "3a2618", price = 300 },
	{ id = "frost", side = 2, n = "Frost", d = "Howls at the fridge", c = "6f7f94", b = "f7fbff", a = "46536a", eye = "58c8ff", up = true, price = 600 },
	{ id = "minty", side = 2, n = "Minty", d = "Smells very fresh", c = "7fe0c0", b = "eafff8", a = "3fae90", eye = "2b5f8f", price = 1200 },
}
D.PET = {}
for i, p in ipairs(D.PETS) do D.PET[p.id] = p p.i = i end
-- what a player wears on top of their own avatar: ears on the head, a tail on the back
function D.ears(p)
	if p.side == 1 then return { { "k", 0.42, 0.82, 0, 0.62, 0.78, 0.34, p.c, 0, 0, -0.22 }, { "k", -0.42, 0.82, 0, 0.62, 0.78, 0.34, p.c, 0, 0, 0.22 }, { "k", 0.42, 0.78, -0.1, 0.36, 0.52, 0.22, "ff9db0", 0, 0, -0.22 }, { "k", -0.42, 0.78, -0.1, 0.36, 0.52, 0.22, "ff9db0", 0, 0, 0.22 } } end
	if p.up then return { { "k", 0.44, 0.86, 0, 0.6, 0.96, 0.32, p.a, 0, 0, -0.24 }, { "k", -0.44, 0.86, 0, 0.6, 0.96, 0.32, p.a, 0, 0, 0.24 }, { "k", 0.44, 0.82, -0.1, 0.34, 0.64, 0.2, "ff9db0", 0, 0, -0.24 }, { "k", -0.44, 0.82, -0.1, 0.34, 0.64, 0.2, "ff9db0", 0, 0, 0.24 } } end
	return { { "s", 0.72, 0.12, 0, 0.36, 1, 0.6, p.a, 0, 0, 0.16 }, { "s", -0.72, 0.12, 0, 0.36, 1, 0.6, p.a, 0, 0, -0.16 } }
end
function D.tail(p)
	if p.side == 1 then return N(5, function(i) return { { "s", math.sin(i * 0.6) * 0.16, i * 0.36, 0.2 + math.sin(i * 0.6) * 0.5, 0.36, 0.56, 0.36, i == 4 and p.b or p.c } } end) end
	return N(4, function(i) return { { "s", 0, i * 0.3, 0.2 + i * 0.14, 0.44, 0.5, 0.44, i == 3 and p.b or p.c } } end)
end
-- a whole pet, for the computer player, the lobby and pictures. Feet at 0, looks to -z, 5 tall
function D.body(p)
	local cat = p.side == 1
	return join({ { "s", 0, 1.9, 0, 2.1, 2.6, 1.9, p.c }, { "s", 0, 1.8, -0.4, 1.5, 2, 1.5, p.b }, { "c", 0, 2.95, 0, 1.45, 0.28, 1.4, cat and "ff5f8f" or "3f8cff" }, { "s", 0, 2.75, -0.78, 0.42, 0.42, 0.42, Y } },
		N(2, function(i) local s = i * 2 - 1 return { { "s", s * 0.6, 0.5, -0.1, 0.8, 1, 1.05, p.c }, { "s", s * 0.6, 0.28, -0.4, 0.82, 0.55, 1.1, p.b }, { "s", s * 1.05, 2.1, -0.3, 0.6, 1.4, 0.65, p.c, 0.5, 0, s * 0.3 } } end))
end
function D.head(p)
	local cat = p.side == 1
	local l = { { "s", 0, 0, 0, 2.5, 2.2, 2.2, p.c }, { "s", 0, -0.35, -0.95, cat and 1 or 1.15, 0.75, cat and 0.6 or 1.15, p.b }, { "s", 0, cat and -0.16 or -0.1, cat and -1.24 or -1.5, cat and 0.28 or 0.5, 0.26, 0.24, cat and "ff9db0" or K } }
	for _, s in ipairs({ -1, 1 }) do table.insert(l, { "s", s * 0.55, 0.22, -0.92, 0.62, 0.72, 0.3, W }) table.insert(l, { "s", s * 0.55, 0.22, -1.03, 0.44, 0.54, 0.22, p.eye }) table.insert(l, { "s", s * 0.55, 0.22, -1.1, cat and 0.18 or 0.28, 0.4, 0.16, K }) table.insert(l, { "s", s * 0.55 + 0.1, 0.36, -1.18, 0.13, 0.13, 0.08, W }) end
	for _, q in ipairs(D.ears(p)) do local e = table.clone(q) e[2] *= 1.6 e[3] = e[3] * 1.45 e[5] *= 1.6 e[6] *= 1.6 e[7] *= 1.6 table.insert(l, e) end
	return l
end

---------------------------------------------------------------- ranks, daily quests and the daily gift
-- { points, name, colour }. Winning gives points and losing takes a few, but you never drop out of a rank you reached
D.RANKS = { { 0, "Bronze", "c98a5a" }, { 100, "Silver", "b9c6d6" }, { 260, "Gold", "ffcf3f" }, { 500, "Platinum", "5fe0c8" }, { 850, "Diamond", "6fb8ff" }, { 1300, "Champion", "ff6bd0" } }
function D.rankOf(rp) local n = 1 for i, r in ipairs(D.RANKS) do if (rp or 0) >= r[1] then n = i end end return n end
function D.points(rp, won, bot) return math.max(D.RANKS[D.rankOf(rp)][1], rp + (won and (bot and 12 or 30) or bot and -4 or -12)) end
-- { what counts, how many, words, coins }. Three a day, the same three for everybody
D.QUESTS = { { "win", 3, "Win 3 matches", 60 }, { "play", 5, "Finish 5 matches", 50 }, { "ko", 10, "Get 10 KOs", 50 }, { "chest", 12, "Open 12 chests", 40 }, { "melee", 5, "5 KOs up close", 50 }, { "dmg", 1200, "Deal 1200 damage", 50 }, { "epic", 3, "3 KOs with epic weapons", 60 }, { "modes", 3, "Play 3 different modes", 60 }, { "friend", 1, "Finish a match against a real player", 70 } }
function D.today(day) local o, n = {}, #D.QUESTS for i = 0, 2 do table.insert(o, D.QUESTS[(day * 2 + i * 3) % n + 1]) end return o end
function D.gift(days) return 25 * math.clamp(days, 1, 7) end

---------------------------------------------------------------- saving and rewards
function D.fresh() return { rp = 0, day = 0, days = 0, q = { 0, 0, 0 }, qm = {}, coins = 0, wins = 0, games = 0, streak = 0, best = 0, kos = {}, mw = {}, pets = { mochi = true, biscuit = true }, cat = "mochi", dog = "biscuit", load = { "yarn", "bone", "squeak" }, seen = 0 } end
local function num(v, max) v = tonumber(v) return v and v == v and math.clamp(math.floor(v), 0, max or 1e9) or 0 end
function D.load(j) -- anything saved is checked, so a broken save can never break the game
	local s = D.fresh()
	if type(j) ~= "table" then return s end
	for _, k in ipairs({ "coins", "wins", "games", "streak", "best", "seen", "rp", "day", "days" }) do s[k] = num(j[k]) end
	if type(j.q) == "table" then for i = 1, 3 do s.q[i] = num(j.q[i]) end end
	if type(j.qm) == "table" then for id, v in pairs(j.qm) do if D.MODE[id] and v == true then s.qm[id] = true end end end
	if type(j.kos) == "table" then for id, n in pairs(j.kos) do if D.WEAPON[id] then s.kos[id] = num(n) end end end
	if type(j.mw) == "table" then for id, n in pairs(j.mw) do if D.MODE[id] then s.mw[id] = num(n) end end end
	if type(j.pets) == "table" then for id, v in pairs(j.pets) do if D.PET[id] and v == true then s.pets[id] = true end end end
	if D.PET[j.cat] and s.pets[j.cat] and D.PET[j.cat].side == 1 then s.cat = j.cat end
	if D.PET[j.dog] and s.pets[j.dog] and D.PET[j.dog].side == 2 then s.dog = j.dog end
	if D.goodLoad(j.load) then s.load = { j.load[1], j.load[2], j.load[3] } end
	return s
end
function D.goodLoad(l)
	if type(l) ~= "table" or #l ~= 3 then return false end
	local seen, epic = {}, 0
	for _, id in ipairs(l) do local w = type(id) == "string" and D.WEAPON[id] if not w or w.t == 0 or seen[id] then return false end seen[id] = true if w.t == 3 then epic += 1 end end
	return epic <= 1 -- one epic at most, so loadouts stay fair
end
return D
