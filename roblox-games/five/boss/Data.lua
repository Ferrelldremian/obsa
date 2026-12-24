-- Boss for a Day: heroes, evil plans and numbers
local D = { R = 66, LAIRS = 10, GAP = 420 }
local W, K, G, Y = "ffffff", "20242e", "8d99a8", "ffd23f"
D.LAIR = {
	{ n = "The Old Dungeon", floor = "5f586e", ring = "4a4458", wall = "6d6580", glow = "ff8a3c", light = "ffb070" }, { n = "The Ice Cave", floor = "a8cdea", ring = "7fb0d8", wall = "bfe4ff", glow = "4bd0ff", light = "bfe4ff" },
	{ n = "The Volcano", floor = "4a3230", ring = "6b3a2a", wall = "5c3540", glow = "ff4a1f", light = "ff9060" }, { n = "The Haunted Castle", floor = "3a4a44", ring = "2c3a36", wall = "4a5c54", glow = "8dff7a", light = "a8ffb0" },
	{ n = "The Throne of Night", floor = "2e2450", ring = "3d2f80", wall = "4a3b94", glow = "ff6bf2", light = "c8a8ff" },
}
-- id, name, health, damage, seconds between hits, reach, speed, coins, from which wave, how common
D.HERO = {
	{ id = "farmer", n = "Farmer", hp = 16, dmg = 3, rate = 1.2, reach = 7, run = 12, pay = 2, from = 1, many = 5, c = "b5713a", skin = "f0b48a" },
	{ id = "knight", n = "Knight", hp = 42, dmg = 6, rate = 1.3, reach = 7.5, run = 12, pay = 4, from = 2, many = 5, c = "9aa3b2", skin = "f0b48a" },
	{ id = "archer", n = "Archer", hp = 22, dmg = 5, rate = 2.2, reach = 46, run = 12, pay = 4, from = 3, many = 4, c = "4f8f4a", skin = "d99a6a", shot = "c98b52" },
	{ id = "thief", n = "Thief", hp = 24, dmg = 4, rate = 0.7, reach = 6.5, run = 21, pay = 5, from = 4, many = 3, c = "3a3a4e", skin = "f0c8a0" },
	{ id = "healer", n = "Healer", hp = 30, dmg = 0, rate = 2.4, reach = 34, run = 11, pay = 7, from = 6, many = 2, c = "fff0f8", skin = "f0b48a", heal = 14 },
	{ id = "wizard", n = "Wizard", hp = 34, dmg = 12, rate = 3.4, reach = 52, run = 10, pay = 8, from = 7, many = 3, c = "6a4bd9", skin = "f0c8a0", shot = "c98bff", slow = true },
	{ id = "bomber", n = "Bomber", hp = 28, dmg = 26, rate = 1, reach = 6, run = 17, pay = 8, from = 9, many = 2, c = "d8402c", skin = "d99a6a", boom = true },
	{ id = "champion", n = "Champion", hp = 190, dmg = 11, rate = 1.7, reach = 9, run = 13, pay = 45, from = 5, many = 0, c = "ffc21f", skin = "f0b48a", big = 1.7 },
}
D.BY = {}
for _, h in ipairs(D.HERO) do D.BY[h.id] = h end
D.NAMES = { "Sir Loin", "Brave Dave", "Lady Bug", "Tim the Tall", "Gwen", "Bold Barry", "Penny", "Sir Vive", "Rufus", "Mildred", "Lance A. Lot", "Big Al", "Fearless Fran", "Nigel", "Sir Render", "Dot", "Ivan", "Hilda" }
D.CHAMPS = { "Gary the Great", "Queen Clang", "The Golden Knight", "Sir Winsalot", "Captain Chin", "The Unbeatable Bob" }
-- what a hero looks like, 1 = one stud, feet at -3
function D.look(h)
	local c, s = h.c, h.skin
	local l = { { "b", 0, 0, 0, 2, 2.1, 1.1, c }, { "s", 0, 2, 0, 1.9, 1.9, 1.9, s }, { "s", 0.4, 2.15, -0.86, 0.3, 0.42, 0.2, K }, { "s", -0.4, 2.15, -0.86, 0.3, 0.42, 0.2, K }, { "c", 0.5, -2, 0, 0.8, 2, 0.8, "4a3a4e" }, { "c", -0.5, -2, 0, 0.8, 2, 0.8, "4a3a4e" }, { "c", 1.35, 0.1, -0.5, 0.65, 1.9, 0.65, c, 1.1 }, { "c", -1.35, 0.1, -0.5, 0.65, 1.9, 0.65, c, 1.1 }, { "s", 1.35, -0.25, -1.4, 0.7, 0.7, 0.7, s }, { "s", -1.35, -0.25, -1.4, 0.7, 0.7, 0.7, s } }
	local function add(...) for _, q in ipairs({ ... }) do table.insert(l, q) end end
	local i = h.id
	if i == "farmer" then add({ "c", 0, 2.85, 0, 3, 0.2, 3, Y }, { "c", 0, 3.2, 0, 1.6, 0.7, 1.6, Y }, { "c", 1.35, 0.3, -1.6, 0.2, 5, 0.2, "8a5a3c" }, { "b", 1.35, 2.9, -1.6, 1.2, 0.15, 0.15, G }, { "b", 1.35, 3.4, -1.6, 0.14, 1, 0.14, G }, { "b", 1.85, 3.4, -1.6, 0.14, 1, 0.14, G }, { "b", 0.85, 3.4, -1.6, 0.14, 1, 0.14, G })
	elseif i == "knight" then add({ "c", 0, 2.4, 0, 2.2, 1.7, 2.2, G, 0, 0, 0, "m" }, { "b", 0, 2.2, -1.05, 1.5, 0.28, 0.2, K }, { "k", 0, 3.7, 0, 0.5, 1.1, 0.9, "e0483f" }, { "b", 1.35, 1.2, -1.7, 0.24, 3.6, 0.5, W, 0, 0, 0, "m" }, { "b", -1.5, 0, -1.8, 1.9, 2.4, 0.3, "4b6fd6" }, { "b", -1.5, 0, -1.98, 0.4, 2, 0.1, Y })
	elseif i == "archer" then add({ "k", 0, 3.3, 0, 2.1, 1.7, 2.1, "3f7f3a" }, { "t", -1.4, 0.2, -1.7, 3.4, 4, 0.3, "8a5a3c", 0, 1.571 }, { "c", 0.6, 0.6, 0.9, 0.8, 2.2, 0.8, "8a5a3c", 0.2, 0, 0.4 })
	elseif i == "thief" then add({ "s", 0, 2.2, 0.15, 2.2, 2.3, 2.1, "2a2a3a" }, { "b", 0, 1.75, -0.7, 1.8, 0.7, 0.7, "2a2a3a" }, { "b", 1.35, 0.3, -2, 0.16, 0.4, 1.6, W, 0, 0, 0, "m" }, { "b", -1.35, 0.3, -2, 0.16, 0.4, 1.6, W, 0, 0, 0, "m" })
	elseif i == "healer" then add({ "c", 0, -1.4, 0, 2.4, 2.8, 2, "ffe0ec" }, { "b", 0, 0.3, -0.62, 0.35, 1.1, 0.1, "ff4b5f" }, { "b", 0, 0.3, -0.62, 1.1, 0.35, 0.1, "ff4b5f" }, { "c", 1.35, 0.8, -1.6, 0.25, 5, 0.25, W }, { "s", 1.35, 3.5, -1.6, 1, 1, 1, "8dff7a", 0, 0, 0, "n" }, { "s", 0, 2.7, 0.2, 2.1, 1.3, 2, "ffd98a" })
	elseif i == "wizard" then add({ "c", 0, 2.9, 0, 3, 0.25, 3, "4a32a8" }, { "k", 0, 4.4, 0, 2, 3, 2, "4a32a8" }, { "s", 0, 1.3, -0.8, 1.3, 1.8, 0.7, W }, { "c", 1.35, 0.8, -1.6, 0.28, 5.4, 0.28, "6b4428" }, { "s", 1.35, 3.8, -1.6, 1.1, 1.1, 1.1, "c98bff", 0, 0, 0, "n" })
	elseif i == "bomber" then add({ "b", 0, 2.75, 0, 2.1, 0.6, 2.1, "8a5a3c" }, { "s", 0, 1.1, -2, 2.4, 2.4, 2.4, K }, { "c", 0, 2.5, -2, 0.2, 0.8, 0.2, "c98b52" }, { "s", 0, 3, -2, 0.5, 0.5, 0.5, "ff8f1f", 0, 0, 0, "n" })
	else add({ "c", 0, 2.5, 0, 2.3, 1.6, 2.3, Y, 0, 0, 0, "m" }, { "k", 0.9, 3.7, 0, 0.6, 1.3, 0.6, W, 0, 0, -0.4 }, { "k", -0.9, 3.7, 0, 0.6, 1.3, 0.6, W, 0, 0, 0.4 }, { "b", 0, 0.2, 0.8, 2.6, 3.6, 0.2, "c9201f" }, { "b", 1.35, 2, -1.8, 0.4, 5.6, 1, W, 0, 0, 0, "m" }, { "b", 1.35, -0.6, -1.8, 0.5, 0.4, 2, Y }) end
	return l
end
-- evil plans: pick one after every wave. up() is done on the server
D.PLAN = {
	{ id = "smash", n = "Heavier fists", d = "SMASH does 30% more", icon = "👊" }, { id = "wide", n = "Bigger boom", d = "SMASH reaches further", icon = "💥" }, { id = "fire", n = "Hotter breath", d = "FIRE does 40% more", icon = "🔥" },
	{ id = "quick", n = "Bad temper", d = "Everything is ready 12% sooner", icon = "⚡" }, { id = "blood", n = "Hero soup", d = "Heal 3 for every hero you beat", icon = "🍲" }, { id = "hide", n = "Thick skin", d = "Take 12% less damage", icon = "🛡️" },
	{ id = "heal", n = "Tea break", d = "Heal half your health now", icon = "🍵" }, { id = "spikes", n = "Spike trap", d = "Two more spike traps in your lair", icon = "📌" }, { id = "tower", n = "Skull tower", d = "Shoots fire at heroes", icon = "💀" },
	{ id = "pet", n = "Pet skeleton", d = "Fights beside you", icon = "🦴" }, { id = "greed", n = "Pick pockets", d = "Heroes drop 25% more coins", icon = "💰" }, { id = "thorns", n = "Spiky back", d = "Heroes who hit you get hurt", icon = "🦔" },
}
D.CFG = {
	store = "Boss_v1", music = { 1840660434, 1841105528 }, title = "BOSS FOR A DAY", how = "YOU are the boss! Step on the red circle and beat the heroes", gift = 60, star = 45000, starName = "Become a bigger boss", board = "Best wave", show = { "Best wave", "Heroes", "Stars" },
	upgrades = {
		{ id = "hp", n = "More health", d = "30 more health", icon = "❤️", max = 25, cost = 40, grow = 1.42 }, { id = "power", n = "More power", d = "All attacks do 10% more", icon = "👊", max = 25, cost = 45, grow = 1.45 },
		{ id = "speed", n = "Bigger steps", d = "Walk faster", icon = "🦶", max = 10, cost = 60, grow = 1.6 }, { id = "heal", n = "Boss snacks", d = "Heal more between waves", icon = "🍗", max = 10, cost = 80, grow = 1.6 },
		{ id = "start", n = "Evil planner", d = "Start with one more evil plan", icon = "📜", max = 3, cost = 600, grow = 4 }, { id = "greed", n = "Greedy", d = "15% more coins", icon = "💰", max = 20, cost = 90, grow = 1.5 },
	},
	looks = {
		{ n = "Red devil", c = "d8302c", c2 = "ffd23f", price = 0, d = "Horns and a temper" }, { n = "Swamp king", c = "4f8f3a", c2 = "c8e07a", price = 300, d = "Smells awful" }, { n = "Ice lord", c = "4bb3ff", c2 = "ffffff", price = 800, d = "Cold hearted" }, { n = "Shadow", c = "3a2a5e", c2 = "ff6bf2", price = 2000, d = "Seen only at night" },
		{ n = "Lava titan", c = "ff5a1f", c2 = "3a1f1a", price = 5000, d = "Too hot to hug" }, { n = "Bone emperor", c = "f3ead8", c2 = "8a5cf0", price = 12000, d = "All bones, no jokes" }, { n = "Candy tyrant", c = "ff8ac4", c2 = "8dffd9", price = 25000, d = "Sweet, but evil" }, { n = "Golden overlord", c = "ffc21f", c2 = "ffffff", price = 60000, d = "The final boss" },
	},
	quests = { { "hero", 40, "Beat 40 heroes", 130 }, { "wave", 6, "Survive 6 waves", 140 }, { "champ", 1, "Beat a champion", 180 }, { "fire", 15, "Beat 15 heroes with FIRE", 170 }, { "hero", 100, "Beat 100 heroes", 300 }, { "ten", 1, "Reach wave 10", 260 }, { "plan", 8, "Pick 8 evil plans", 150 } },
}
return D
