-- Vaultbreakers: shared data (classes, dungeons, enemies, loot) used by server and client
local Items = {}

Items.VERSION = "v2.0"

Items.Classes = {
	Fighter = { hp = 160, dm = 16, rg = 11, cd = 0.55, sp = 16, melee = true, weapon = "Sword",
		info = "Sword. Tough melee, hits everything in front.",
		ability = { name = "Second Wind", cd = 30, info = "Heal 30% of your health." } },
	Rogue = { hp = 110, dm = 12, rg = 9, cd = 0.32, sp = 20, melee = true, weapon = "Dagger",
		info = "Daggers. Fast hits and fast legs.",
		ability = { name = "Smoke Step", cd = 25, info = "Vanish and run faster for 6 seconds." } },
	Ranger = { hp = 120, dm = 14, rg = 120, cd = 0.8, sp = 17, melee = false, weapon = "Bow",
		info = "Bow. Long range shots.",
		ability = { name = "Volley", cd = 12, info = "Fire 5 arrows in a spread." } },
	Wizard = { hp = 95, dm = 18, rg = 95, cd = 1.0, sp = 16, melee = false, weapon = "Staff",
		info = "Staff. Strong magic blasts.",
		ability = { name = "Fireball", cd = 10, info = "Explodes for big damage in an area." } },
}
Items.ClassOrder = { "Fighter", "Rogue", "Ranger", "Wizard" }
Items.WeaponName = { Fighter = "Sword", Rogue = "Dagger", Ranger = "Bow", Wizard = "Staff" }
Items.RarityName = { "Worn", "Sturdy", "Fine", "Masterwork", "Mythic" }
Items.RarityColor = {
	Color3.fromRGB(187, 187, 187),
	Color3.fromRGB(111, 209, 111),
	Color3.fromRGB(80, 160, 255),
	Color3.fromRGB(190, 110, 255),
	Color3.fromRGB(255, 190, 50),
}
Items.Treasures = {
	{ "Silver Coins", 12 }, { "Old Goblet", 30 }, { "Jeweled Ring", 70 },
	{ "Ancient Relic", 150 }, { "Ruby", 300 }, { "Crown Fragment", 700 },
}
Items.BAG_MAX = 12
Items.STASH_MAX = 80
Items.RAID_SECONDS = 780 -- 13 minutes per vault
Items.POTION_PRICE = 40
Items.CRATE_PRICE = 200
Items.PARTY_MAX = 3

-- Three dungeons. Each runs its own 13-minute cycle, offset so one is always fresh.
Items.Dungeons = {
	{
		id = "crypt", name = "Forgotten Crypt", fee = 0, lootBonus = 0, offset = 0,
		info = "Skeletons and zombies. Boss: the Lich King. Free entry.",
		origin = Vector3.new(700, 0, -700),
		wall = Color3.fromRGB(70, 62, 84), wallMat = "Cobblestone",
		floor = Color3.fromRGB(34, 31, 40), floorMat = "Slate",
		light = Color3.fromRGB(255, 160, 90),
		ambient = Color3.fromRGB(40, 36, 52), fog = Color3.fromRGB(6, 5, 10), fogEnd = 120,
		enemies = { "Skeleton", "Skeleton", "Skeleton Archer", "Zombie" },
		boss = "Lich King", portal = Color3.fromRGB(95, 211, 255),
	},
	{
		id = "caves", name = "Goblin Caves", fee = 0, lootBonus = 8, offset = 260,
		info = "Goblins, archers and giant spiders. Boss: the Cave Troll. Better loot.",
		origin = Vector3.new(700, 0, -300),
		wall = Color3.fromRGB(78, 64, 50), wallMat = "Rock",
		floor = Color3.fromRGB(52, 42, 32), floorMat = "Ground",
		light = Color3.fromRGB(140, 255, 160),
		ambient = Color3.fromRGB(34, 44, 34), fog = Color3.fromRGB(5, 9, 6), fogEnd = 110,
		enemies = { "Goblin", "Goblin", "Goblin Archer", "Spider" },
		boss = "Cave Troll", portal = Color3.fromRGB(95, 255, 170),
	},
	{
		id = "inferno", name = "Inferno (High Roller)", fee = 150, lootBonus = 18, offset = 520,
		info = "Demons, imps and wraiths. Lava burns. Boss: the Ash Lord. 150 gold entry, best loot.",
		origin = Vector3.new(700, 0, 100),
		wall = Color3.fromRGB(56, 30, 30), wallMat = "Basalt",
		floor = Color3.fromRGB(40, 22, 20), floorMat = "CrackedLava",
		light = Color3.fromRGB(255, 90, 50),
		ambient = Color3.fromRGB(60, 28, 24), fog = Color3.fromRGB(18, 4, 2), fogEnd = 120,
		enemies = { "Imp", "Demon", "Wraith", "Demon" },
		boss = "Ash Lord", portal = Color3.fromRGB(255, 120, 255),
	},
}
Items.DungeonById = {}
for i, d in ipairs(Items.Dungeons) do
	d.index = i
	Items.DungeonById[d.id] = d
end

-- Enemy types. ranged = shoots from a distance. scale = size.
Items.Enemies = {
	["Skeleton"] = { hp = 70, dm = 11, sp = 10, scale = 1, color = Color3.fromRGB(214, 209, 189), eye = Color3.fromRGB(255, 60, 40), weapon = "sword" },
	["Skeleton Archer"] = { hp = 50, dm = 9, sp = 9, scale = 1, color = Color3.fromRGB(190, 186, 168), eye = Color3.fromRGB(255, 60, 40), ranged = 70, weapon = "bow" },
	["Zombie"] = { hp = 130, dm = 15, sp = 6.5, scale = 1.1, color = Color3.fromRGB(96, 128, 82), eye = Color3.fromRGB(255, 230, 80) },
	["Goblin"] = { hp = 55, dm = 9, sp = 15, scale = 0.75, color = Color3.fromRGB(92, 150, 60), eye = Color3.fromRGB(255, 220, 0), weapon = "dagger" },
	["Goblin Archer"] = { hp = 45, dm = 8, sp = 13, scale = 0.75, color = Color3.fromRGB(80, 130, 52), eye = Color3.fromRGB(255, 220, 0), ranged = 65, weapon = "bow" },
	["Spider"] = { hp = 40, dm = 7, sp = 19, scale = 0.8, color = Color3.fromRGB(40, 34, 34), eye = Color3.fromRGB(255, 40, 40), spider = true },
	["Imp"] = { hp = 60, dm = 11, sp = 14, scale = 0.7, color = Color3.fromRGB(200, 60, 30), eye = Color3.fromRGB(255, 240, 80), ranged = 60, fire = true },
	["Demon"] = { hp = 170, dm = 19, sp = 11, scale = 1.25, color = Color3.fromRGB(130, 24, 24), eye = Color3.fromRGB(255, 200, 0), weapon = "axe" },
	["Wraith"] = { hp = 90, dm = 15, sp = 14, scale = 1.05, color = Color3.fromRGB(150, 170, 210), eye = Color3.fromRGB(120, 220, 255), ghost = true },
	-- bosses
	["Lich King"] = { hp = 1400, dm = 30, sp = 9, scale = 2, color = Color3.fromRGB(154, 75, 224), eye = Color3.fromRGB(255, 60, 255), boss = true, ranged = 80, weapon = "staff" },
	["Cave Troll"] = { hp = 2000, dm = 38, sp = 8, scale = 2.4, color = Color3.fromRGB(110, 120, 96), eye = Color3.fromRGB(255, 120, 0), boss = true, weapon = "club" },
	["Ash Lord"] = { hp = 2200, dm = 34, sp = 9, scale = 2.2, color = Color3.fromRGB(60, 30, 26), eye = Color3.fromRGB(255, 120, 0), boss = true, ranged = 80, fire = true, weapon = "axe" },
}

local rng = Random.new()

-- rarity roll: 1..5, a higher bonus means better odds
function Items.rollRarity(bonus)
	local x = rng:NextNumber() * 100 - (bonus or 0)
	if x < 3 then return 5 elseif x < 10 then return 4 elseif x < 28 then return 3 elseif x < 58 then return 2 end
	return 1
end

function Items.make(kind, r, cls)
	local i = { k = kind, r = r, p = 0, c = "" }
	if kind == "w" then
		i.c = cls or Items.ClassOrder[rng:NextInteger(1, 4)]
		i.p = math.floor((4 + r * 6) * (0.9 + rng:NextNumber() * 0.3))
		i.n = Items.RarityName[r] .. " " .. Items.WeaponName[i.c]
		i.v = math.floor(i.p * 5 * (1 + 0.3 * r))
	elseif kind == "a" then
		i.p = 3 + r * 5 + rng:NextInteger(0, 3)
		i.n = Items.RarityName[r] .. " Armor"
		i.v = math.floor(i.p * 7 * (1 + 0.3 * r))
	elseif kind == "t" then
		i.p = r * 10 + rng:NextInteger(0, 5)
		i.n = Items.RarityName[r] .. " Amulet"
		i.v = math.floor(i.p * 6 * (1 + 0.3 * r))
	else
		local j = math.min(6, rng:NextInteger(0, 2) + r)
		i.k = "l"
		i.n = Items.Treasures[j][1]
		i.v = math.floor(Items.Treasures[j][2] * (0.5 + 0.5 * r))
	end
	return i
end

-- gearChance: chance the drop is gear instead of treasure
function Items.roll(bonus, gearChance)
	local r = Items.rollRarity(bonus)
	if rng:NextNumber() < gearChance then
		local kinds = { "w", "a", "t" }
		return Items.make(kinds[rng:NextInteger(1, 3)], r)
	end
	return Items.make("l", r)
end

function Items.describe(i)
	if i.k == "w" then return i.c .. " weapon, damage +" .. i.p end
	if i.k == "a" then return "defense +" .. i.p end
	if i.k == "t" then return "health +" .. i.p end
	return "treasure"
end

function Items.gearScore(i)
	if not i or i.k == "l" then
		return 0
	end
	return i.r * 10 + i.p
end

-- names for NPC adventurers
Items.BotNames = {
	"Grimwald", "Sable_Fox", "IronMara", "Kestrel99", "DuskRunner", "Brannock", "VexTheBold", "Mossbeard",
	"Lyra_Ash", "Thornic", "Corvin", "EmberLynx", "Odrik", "Skarn", "Wren_Blade", "Halvard", "NightOwl_7",
	"Bramble", "Rook", "Seraphine", "Torvald", "Quill", "Ashgrave", "Morrigan", "Fenwick",
}

return Items
