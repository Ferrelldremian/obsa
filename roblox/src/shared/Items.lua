-- Vaultbreakers: shared item and class data (used by server and client)
local Items = {}

Items.Classes = {
	Fighter = { hp = 160, dm = 16, rg = 11, cd = 0.55, sp = 16, melee = true, info = "Sword. Tough melee, hits everything in front." },
	Rogue = { hp = 110, dm = 12, rg = 9, cd = 0.32, sp = 20, melee = true, info = "Dagger. Fast hits and fast legs." },
	Ranger = { hp = 120, dm = 14, rg = 120, cd = 0.8, sp = 17, melee = false, info = "Bow. Long range shots." },
	Wizard = { hp = 95, dm = 18, rg = 95, cd = 1.0, sp = 16, melee = false, info = "Staff. Strong magic blasts." },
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

return Items
