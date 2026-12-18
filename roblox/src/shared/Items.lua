-- Vaultbreakers: shared data (classes, dungeons, enemies, loot) used by server and client
local Items = {}

Items.VERSION = "v4.0"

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

-- weapon types: dm = damage multiplier, cd = attack delay multiplier, rg = range multiplier
Items.WeaponTypes = {
	Sword = { cls = "Fighter", dm = 1, cd = 1, rg = 1, model = "sword", info = "balanced" },
	Axe = { cls = "Fighter", dm = 1.35, cd = 1.35, rg = 1, model = "axe", info = "slow, heavy hits" },
	Mace = { cls = "Fighter", dm = 1.15, cd = 1.12, rg = 0.9, model = "mace", info = "crushing" },
	Dagger = { cls = "Rogue", dm = 1, cd = 1, rg = 1, model = "dagger", info = "quick" },
	Rapier = { cls = "Rogue", dm = 0.9, cd = 0.85, rg = 1.45, model = "rapier", info = "long reach, very fast" },
	Bow = { cls = "Ranger", dm = 1, cd = 1, rg = 1, model = "bow", info = "balanced" },
	Crossbow = { cls = "Ranger", dm = 1.65, cd = 1.7, rg = 1.1, model = "crossbow", info = "slow, huge damage" },
	Staff = { cls = "Wizard", dm = 1, cd = 1, rg = 1, model = "staff", info = "balanced" },
	Wand = { cls = "Wizard", dm = 0.62, cd = 0.5, rg = 0.85, model = "wand", info = "rapid fire" },
}
Items.ClassWeapons = {
	Fighter = { "Sword", "Axe", "Mace" }, Rogue = { "Dagger", "Rapier" },
	Ranger = { "Bow", "Crossbow" }, Wizard = { "Staff", "Wand" },
}
function Items.weaponType(item, cls)
	local wt = item and item.wt and Items.WeaponTypes[item.wt]
	return wt or Items.WeaponTypes[Items.WeaponName[(item and item.c ~= "" and item.c) or cls or "Fighter"]]
end

Items.Slots = { "w", "h", "a", "b", "t" }
Items.SlotName = { w = "Weapon", h = "Helmet", a = "Armor", b = "Boots", t = "Amulet" }

-- player levels
Items.MAX_LEVEL = 50
function Items.xpFor(level)
	return 100 + (level - 1) * 60
end
function Items.levelBonus(level)
	level = level or 1
	return { hp = (level - 1) * 3, dm = math.floor((level - 1) / 2) }
end

-- Story mode: "The Descent", endless floors that get harder. No PvP, no timer.
Items.Story = {
	themes = { "crypt", "crypt", "crypt", "caves", "caves", "caves", "inferno", "inferno", "inferno" },
	lore = {
		"Floor 1. The old kings sealed their vault beneath the city. Tonight, the seal is broken.",
		"Floor 2. Bones stir in the dark. Something below is calling them.",
		"Floor 3. A crowned shadow waits ahead. The Lich King guards the stairs.",
		"Floor 4. The crypt gives way to raw stone. Goblins have dug their way in.",
		"Floor 5. Webs thicker than rope. Keep your torch close.",
		"Floor 6. The Cave Troll smells you. The way down is behind it.",
		"Floor 7. Heat rises from below. The walls are glowing red.",
		"Floor 8. Demons patrol the halls of the Ash Lord. Don't touch the lava.",
		"Floor 9. The Ash Lord's throne. Beyond it, the true vault...",
		"Deeper still. Every floor is harder, and every floor pays more. How far can you go?",
	},
}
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
Items.PARTY_MAX = 4

-- Three dungeons. Each runs its own 13-minute cycle, offset so one is always fresh.
Items.Dungeons = {
	{
		id = "crypt", name = "Forgotten Crypt", fee = 0, lootBonus = 0, offset = 0, minLevel = 1,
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
		id = "caves", name = "Goblin Caves", fee = 0, lootBonus = 8, offset = 260, minLevel = 4,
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
		id = "inferno", name = "Inferno (High Roller)", fee = 150, lootBonus = 18, offset = 520, minLevel = 8,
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

function Items.make(kind, r, cls, wt)
	local i = { k = kind, r = r, p = 0, c = "" }
	if kind == "w" then
		i.c = cls or Items.ClassOrder[rng:NextInteger(1, 4)]
		local list = Items.ClassWeapons[i.c]
		i.wt = wt or list[rng:NextInteger(1, #list)]
		i.p = math.floor((4 + r * 6) * (0.9 + rng:NextNumber() * 0.3))
		i.n = Items.RarityName[r] .. " " .. i.wt
		i.v = math.floor(i.p * 5 * (1 + 0.3 * r))
	elseif kind == "h" then
		i.p = 2 + r * 3 + rng:NextInteger(0, 2)
		i.n = Items.RarityName[r] .. " " .. ({ "Hood", "Cap", "Helm", "Great Helm", "Crown" })[r]
		i.v = math.floor(i.p * 7 * (1 + 0.3 * r))
	elseif kind == "b" then
		i.p = r
		i.n = Items.RarityName[r] .. " Boots"
		i.v = math.floor(25 * r * (1 + 0.3 * r))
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
		local kinds = { "w", "w", "h", "a", "b", "t" }
		return Items.make(kinds[rng:NextInteger(1, #kinds)], r)
	end
	return Items.make("l", r)
end

function Items.describe(i)
	if i.k == "w" then
		local wt = Items.weaponType(i)
		return i.c .. " · damage +" .. i.p .. " · " .. wt.info
	end
	if i.k == "h" then return "defense +" .. i.p .. ", health +" .. i.p * 2 end
	if i.k == "b" then return "speed +" .. i.p end
	if i.k == "a" then return "defense +" .. i.p .. ", health +" .. i.p * 3 end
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
