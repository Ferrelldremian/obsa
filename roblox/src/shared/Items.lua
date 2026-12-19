-- Vaultbreakers: shared data (classes, dungeons, enemies, loot) used by server and client
local Items = {}

Items.VERSION = "v10.3"

-- the places in the hall. Walking up to one opens only its own pages; Tab opens the journal.
Items.Stations = {
	Play = { title = "Adventure Table", tabs = { "play" } },
	Merchant = { title = "Mara's Stall", tabs = { "shop" } },
	Blacksmith = { title = "Bram's Forge", tabs = { "forge" } },
	Stash = { title = "Armoury", tabs = { "gear" } },
	Mirror = { title = "The Mirror", tabs = { "cls", "ward" } },
	Quests = { title = "Quest Board", tabs = { "quests" } },
	Party = { title = "Tavern", tabs = { "party" } },
	Guide = { title = "Library", tabs = { "guide" } },
}
Items.MenuTabs = { "guide", "settings" }

Items.Classes = {
	Fighter = { hp = 160, dm = 16, rg = 11, cd = 0.55, sp = 16, melee = true, info = "Sturdy melee warrior. Hits everything in front." },
	Rogue = { hp = 110, dm = 12, rg = 9, cd = 0.32, sp = 20, melee = true, info = "Fast and sneaky. Huge burst damage." },
	Ranger = { hp = 120, dm = 14, rg = 120, cd = 0.8, sp = 17, melee = false, info = "Long range archer. Traps and volleys." },
	Wizard = { hp = 95, dm = 18, rg = 95, cd = 1.0, sp = 16, melee = false, info = "Glass cannon. Fire, frost and blinks." },
	Cleric = { hp = 140, dm = 13, rg = 10, cd = 0.7, sp = 16, melee = true, info = "Holy fighter who heals and shields the party." },
	Barbarian = { hp = 185, dm = 18, rg = 11, cd = 0.8, sp = 17, melee = true, info = "Huge health and damage. Rage and leap." },
	Warlock = { hp = 100, dm = 16, rg = 90, cd = 0.9, sp = 16, melee = false, info = "Dark magic. Drains life and curses enemies." },
}
Items.ClassOrder = { "Fighter", "Rogue", "Ranger", "Wizard", "Cleric", "Barbarian", "Warlock" }
Items.WeaponName = { Fighter = "Sword", Rogue = "Dagger", Ranger = "Bow", Wizard = "Staff", Cleric = "Holy Mace", Barbarian = "Greataxe", Warlock = "Hex Staff" }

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
	["Holy Mace"] = { cls = "Cleric", dm = 1, cd = 1, rg = 1, model = "mace", info = "balanced" },
	Warhammer = { cls = "Cleric", dm = 1.4, cd = 1.4, rg = 1.05, model = "mace", scale = 1.35, info = "slow, crushing blows" },
	Greataxe = { cls = "Barbarian", dm = 1, cd = 1, rg = 1, model = "axe", scale = 1.3, info = "balanced" },
	["Twin Axes"] = { cls = "Barbarian", dm = 0.75, cd = 0.62, rg = 0.95, model = "axe", scale = 0.85, info = "very fast flurry" },
	["Hex Staff"] = { cls = "Warlock", dm = 1, cd = 1, rg = 1, model = "staff", info = "balanced" },
	Grimoire = { cls = "Warlock", dm = 0.8, cd = 0.7, rg = 0.95, model = "book", info = "quick dark bolts" },
}
Items.ClassWeapons = {
	Fighter = { "Sword", "Axe", "Mace" }, Rogue = { "Dagger", "Rapier" },
	Ranger = { "Bow", "Crossbow" }, Wizard = { "Staff", "Wand" },
	Cleric = { "Holy Mace", "Warhammer" }, Barbarian = { "Greataxe", "Twin Axes" }, Warlock = { "Hex Staff", "Grimoire" },
}
function Items.weaponType(item, cls)
	local wt = item and item.wt and Items.WeaponTypes[item.wt]
	return wt or Items.WeaponTypes[Items.WeaponName[(item and item.c ~= "" and item.c) or cls or "Fighter"]]
end

Items.Slots = { "w", "h", "a", "b", "t", "r" }
Items.SlotName = { w = "Weapon", h = "Helmet", a = "Armor", b = "Boots", t = "Amulet", r = "Ring" }

-- armor types for helmets and body armor
Items.ArmorTypes = {
	Cloth = { def = 0.6, cdr = 4, info = "light: -4% ability cooldowns per piece" },
	Leather = { def = 1.0, crit = 2, info = "+2% crit per piece" },
	Plate = { def = 1.6, sp = -1, info = "heavy: lots of defense, -1 speed per piece", classes = { Fighter = true, Cleric = true, Barbarian = true } },
}
Items.ArmorOrder = { "Cloth", "Leather", "Plate" }
Items.HelmName = { Cloth = "Hood", Leather = "Cap", Plate = "Helm" }
Items.BodyName = { Cloth = "Robe", Leather = "Jerkin", Plate = "Plate Armor" }

function Items.canEquip(it, cls)
	if not it or it.k == "l" then
		return false
	end
	if it.k == "w" then
		return it.c == cls
	end
	local at = it.at and Items.ArmorTypes[it.at]
	if at and at.classes and not at.classes[cls] then
		return false
	end
	return true
end

-- bonus stats ("affixes"). Fine gear rolls 1, Masterwork 2, Mythic 3.
Items.Affixes = {
	crit = { name = "crit chance", per = 1.5, unit = "%" },
	cdr = { name = "cooldown reduction", per = 2, unit = "%" },
	sp = { name = "speed", per = 0.6, unit = "" },
	hp = { name = "health", per = 8, unit = "" },
	dmgp = { name = "damage", per = 2.5, unit = "%" },
	ls = { name = "lifesteal", per = 1, unit = "%" },
	def = { name = "defense", per = 2, unit = "" },
}
Items.AffixOrder = { "crit", "cdr", "sp", "hp", "dmgp", "ls", "def" }

-- crafting materials. Kept in your materials pouch (not the backpack). Lost if you die in a raid.
Items.Mats = {
	iron = { name = "Iron Ore", color = Color3.fromRGB(170, 170, 180) },
	hide = { name = "Hide", color = Color3.fromRGB(150, 100, 60) },
	bone = { name = "Bone Dust", color = Color3.fromRGB(230, 225, 200) },
	silk = { name = "Spider Silk", color = Color3.fromRGB(220, 220, 240) },
	ember = { name = "Ember Core", color = Color3.fromRGB(255, 110, 40) },
	essence = { name = "Shadow Essence", color = Color3.fromRGB(140, 80, 220) },
	crystal = { name = "Arcane Crystal", color = Color3.fromRGB(80, 200, 255) },
	ancient = { name = "Ancient Core", color = Color3.fromRGB(255, 200, 60) },
}
Items.MatOrder = { "iron", "hide", "bone", "silk", "ember", "essence", "crystal", "ancient" }
-- what monsters drop: { material, chance }
Items.MobMats = {
	["Skeleton"] = { "bone", 0.5 }, ["Skeleton Archer"] = { "bone", 0.5 }, ["Zombie"] = { "hide", 0.5 },
	["Goblin"] = { "iron", 0.55 }, ["Goblin Archer"] = { "iron", 0.5 }, ["Spider"] = { "silk", 0.6 },
	["Imp"] = { "ember", 0.5 }, ["Demon"] = { "ember", 0.6 }, ["Wraith"] = { "essence", 0.35 },
}

-- raid level brackets: you only meet players and monsters around your level
Items.Brackets = {
	{ name = "Novice", min = 1, max = 9, hp = 1, dm = 1, loot = 0, rare = 0 },
	{ name = "Veteran", min = 10, max = 24, hp = 1.9, dm = 1.5, loot = 8, rare = 0.08 },
	{ name = "Champion", min = 25, max = 50, hp = 3.2, dm = 2.2, loot = 16, rare = 0.18 },
}
function Items.bracketFor(level)
	for i, b in ipairs(Items.Brackets) do
		if (level or 1) <= b.max then
			return i
		end
	end
	return #Items.Brackets
end

-- abilities: unlocked by level, 3 loadout slots (F, G, V). Slot 2 opens at level 5, slot 3 at level 15.
Items.SLOT_LEVELS = { 1, 5, 15 }
Items.Abilities = {
	-- Fighter
	second_wind = { cls = "Fighter", lvl = 1, name = "Second Wind", cd = 30, kind = "heal_self", pct = 0.3, info = "Heal 30% of your health." },
	shield_wall = { cls = "Fighter", lvl = 5, name = "Shield Wall", cd = 24, kind = "buff", def = 0.6, dur = 5, info = "Take 60% less damage for 5s." },
	charge = { cls = "Fighter", lvl = 10, name = "Charge", cd = 14, kind = "dash", dist = 26, mult = 1.4, radius = 8, info = "Rush forward and slam enemies where you land." },
	whirlwind = { cls = "Fighter", lvl = 15, name = "Whirlwind", cd = 12, kind = "aoe_self", radius = 11, mult = 1.6, info = "Spin and hit everything around you." },
	war_cry = { cls = "Fighter", lvl = 22, name = "War Cry", cd = 35, kind = "buff", team = true, dmg = 0.3, dur = 8, info = "You and nearby allies deal 30% more damage for 8s." },
	-- Rogue
	smoke_step = { cls = "Rogue", lvl = 1, name = "Smoke Step", cd = 25, kind = "invis", dur = 6, sp = 8, info = "Vanish and run faster for 6s." },
	backstab = { cls = "Rogue", lvl = 5, name = "Backstab", cd = 10, kind = "nexthit", mult = 3, info = "Your next hit deals 3x damage." },
	shadow_dash = { cls = "Rogue", lvl = 10, name = "Shadow Dash", cd = 8, kind = "dash", dist = 24, info = "Dash forward in a blink." },
	poison_blades = { cls = "Rogue", lvl = 15, name = "Poison Blades", cd = 25, kind = "buff", dmg = 0.4, ls = 0.1, dur = 8, info = "+40% damage and 10% lifesteal for 8s." },
	fan_of_knives = { cls = "Rogue", lvl = 22, name = "Fan of Knives", cd = 14, kind = "aoe_self", radius = 13, mult = 1.3, slow = 0.4, info = "Hit and slow everything around you." },
	-- Ranger
	volley = { cls = "Ranger", lvl = 1, name = "Volley", cd = 12, kind = "multishot", n = 5, spread = 6, mult = 0.8, info = "Fire 5 arrows in a spread." },
	disengage = { cls = "Ranger", lvl = 5, name = "Disengage", cd = 12, kind = "dash", dist = 22, back = true, info = "Leap backwards out of danger." },
	snare_trap = { cls = "Ranger", lvl = 10, name = "Snare Trap", cd = 16, kind = "aoe_aim", radius = 10, mult = 0.6, slow = 0.6, info = "Snare an area: damage and slow enemies a lot." },
	hunters_focus = { cls = "Ranger", lvl = 15, name = "Hunter's Focus", cd = 26, kind = "buff", as = 0.5, dur = 6, info = "Shoot 50% faster for 6s." },
	rain_of_arrows = { cls = "Ranger", lvl = 22, name = "Rain of Arrows", cd = 22, kind = "aoe_aim", radius = 15, mult = 2.2, delay = 0.8, info = "Arrows rain down on a big area." },
	-- Wizard
	fireball = { cls = "Wizard", lvl = 1, name = "Fireball", cd = 10, kind = "aoe_aim", radius = 13, mult = 2.2, info = "Explodes for big damage in an area." },
	frost_nova = { cls = "Wizard", lvl = 5, name = "Frost Nova", cd = 16, kind = "aoe_self", radius = 13, mult = 0.8, slow = 0.65, info = "Freeze everything around you." },
	blink = { cls = "Wizard", lvl = 10, name = "Blink", cd = 9, kind = "dash", dist = 30, info = "Teleport forward." },
	arcane_shield = { cls = "Wizard", lvl = 15, name = "Arcane Shield", cd = 28, kind = "shield", pct = 0.45, dur = 6, info = "A shield absorbs damage equal to 45% of your health." },
	meteor = { cls = "Wizard", lvl = 22, name = "Meteor", cd = 26, kind = "aoe_aim", radius = 16, mult = 3.2, delay = 1.2, info = "Call down a meteor for huge damage." },
	-- Cleric
	holy_light = { cls = "Cleric", lvl = 1, name = "Holy Light", cd = 16, kind = "heal_team", pct = 0.25, radius = 35, info = "Heal yourself and nearby allies 25%." },
	smite = { cls = "Cleric", lvl = 5, name = "Smite", cd = 9, kind = "aoe_aim", radius = 8, mult = 1.9, info = "Holy blast where you aim." },
	blessing = { cls = "Cleric", lvl = 10, name = "Blessing", cd = 30, kind = "buff", team = true, def = 0.35, dur = 8, info = "You and allies take 35% less damage for 8s." },
	divine_shield = { cls = "Cleric", lvl = 15, name = "Divine Shield", cd = 30, kind = "shield", team = true, pct = 0.35, dur = 6, info = "Shield yourself and allies for 35% of health." },
	sanctify = { cls = "Cleric", lvl = 22, name = "Sanctify", cd = 40, kind = "heal_team", pct = 0.6, radius = 40, info = "Big heal for the whole party nearby." },
	-- Barbarian
	rage = { cls = "Barbarian", lvl = 1, name = "Rage", cd = 24, kind = "buff", dmg = 0.4, sp = 4, dur = 8, info = "+40% damage and faster movement for 8s." },
	leap = { cls = "Barbarian", lvl = 5, name = "Leap", cd = 13, kind = "dash", dist = 28, mult = 1.3, radius = 10, info = "Jump forward and crash down on enemies." },
	ground_slam = { cls = "Barbarian", lvl = 10, name = "Ground Slam", cd = 14, kind = "aoe_self", radius = 12, mult = 1.6, slow = 0.5, info = "Smash the ground: damage and slow around you." },
	bloodlust = { cls = "Barbarian", lvl = 15, name = "Bloodlust", cd = 28, kind = "buff", ls = 0.25, dur = 8, info = "Heal for 25% of the damage you deal for 8s." },
	unstoppable = { cls = "Barbarian", lvl = 22, name = "Unstoppable", cd = 35, kind = "shield", pct = 0.5, dur = 6, sp = 6, info = "Huge shield and extra speed for 6s." },
	-- Warlock
	drain_life = { cls = "Warlock", lvl = 1, name = "Drain Life", cd = 10, kind = "aoe_aim", radius = 7, mult = 1.5, drain = 0.6, info = "Damage enemies and heal for 60% of it." },
	curse = { cls = "Warlock", lvl = 5, name = "Curse", cd = 14, kind = "aoe_aim", radius = 12, mult = 0.7, slow = 0.5, info = "Curse an area: damage and slow." },
	shadow_step = { cls = "Warlock", lvl = 10, name = "Shadow Step", cd = 10, kind = "dash", dist = 26, info = "Step through the shadows." },
	dark_pact = { cls = "Warlock", lvl = 15, name = "Dark Pact", cd = 25, kind = "buff", dmg = 0.6, dur = 8, cost = 0.15, info = "Lose 15% health, deal 60% more damage for 8s." },
	doom = { cls = "Warlock", lvl = 22, name = "Doom", cd = 28, kind = "aoe_aim", radius = 14, mult = 3, delay = 1.5, info = "A dark blast falls after a moment for massive damage." },
}
-- Hunters: players who invade someone else's campaign run to hunt them down.
-- Monsters ignore them; the players they hunt can fight back and kill them.
Items.Hunters = {
	Gunslinger = { hp = 150, dm = 22, rg = 110, cd = 0.6, sp = 18, melee = false, model = "gun",
		info = "Deadly revolver from range. Sees through walls.", abilities = { "fan_hammer", "deadeye", "smoke_bomb" } },
	Doppelganger = { hp = 170, dm = 20, rg = 10, cd = 0.5, sp = 18, melee = true, model = "dagger",
		info = "Disguises as a normal monster, then strikes.", abilities = { "disguise", "mimic_strike", "doppel_dash" } },
	Reaper = { hp = 195, dm = 24, rg = 12, cd = 0.8, sp = 17, melee = true, model = "scythe",
		info = "Tanky stalker. Sees souls through walls and reaps groups.", abilities = { "soul_sight", "phase", "reap" } },
}
-- Trials: arena modes for loot
Items.Trials = {
	waves = { name = "Survival Waves", info = "Hold out against endless waves in an arena. A reward chest every 5 waves, with a short window to escape or keep going." },
	bossrush = { name = "Boss Rush", info = "Fight the Lich King, Cave Troll and Ash Lord back to back, then stronger versions. A boss hoard after every kill." },
}
Items.HunterOrder = { "Gunslinger", "Doppelganger", "Reaper" }
for id, a in pairs({
	fan_hammer = { cls = "Gunslinger", name = "Fan the Hammer", cd = 12, kind = "multishot", n = 6, spread = 3, mult = 0.6, info = "Empty the revolver in a quick spread." },
	deadeye = { cls = "Gunslinger", name = "X-Ray Eye", cd = 22, kind = "xray", dur = 8, info = "See every player through walls for 8s." },
	smoke_bomb = { cls = "Gunslinger", name = "Smoke Bomb", cd = 20, kind = "invis", dur = 5, sp = 6, info = "Vanish and run for 5s." },
	disguise = { cls = "Doppelganger", name = "Disguise", cd = 25, kind = "disguise", dur = 30, info = "Look like a normal monster until you attack (30s)." },
	mimic_strike = { cls = "Doppelganger", name = "Mimic Strike", cd = 10, kind = "nexthit", mult = 3, info = "Your next hit deals 3x damage." },
	doppel_dash = { cls = "Doppelganger", name = "Shadow Dash", cd = 9, kind = "dash", dist = 24, info = "Dash forward." },
	soul_sight = { cls = "Reaper", name = "Soul Sight", cd = 20, kind = "xray", dur = 6, info = "See every player through walls for 6s." },
	phase = { cls = "Reaper", name = "Phase", cd = 18, kind = "invis", dur = 4, sp = 8, info = "Fade out and move fast for 4s." },
	reap = { cls = "Reaper", name = "Reap", cd = 12, kind = "aoe_self", radius = 12, mult = 1.7, slow = 0.4, info = "Sweep the scythe around you and slow." },
}) do
	a.hunter = true
	a.lvl = 1
	Items.Abilities[id] = a
end

Items.ClassAbilities = {}
for id, a in pairs(Items.Abilities) do
	a.id = id
	Items.ClassAbilities[a.cls] = Items.ClassAbilities[a.cls] or {}
	table.insert(Items.ClassAbilities[a.cls], a)
end
for _, list in pairs(Items.ClassAbilities) do
	table.sort(list, function(a, b)
		return a.lvl < b.lvl
	end)
end
function Items.defaultLoadout(cls)
	return { Items.ClassAbilities[cls][1].id, "", "" }
end

-- blacksmith costs
Items.MAX_UPGRADE = 10
function Items.upgradeCost(it)
	local u = (it.up or 0) + 1
	local mats = { iron = 2 * u }
	if u >= 2 then mats.hide = u end
	if u >= 4 then mats.essence = u - 3 end
	if u >= 7 then mats.crystal = u - 6 end
	if u >= 9 then mats.ancient = 1 end
	return math.floor(30 * u * u * (1 + it.r * 0.5)), mats
end
function Items.ascendCost(it)
	local r = it.r
	local mats = { crystal = r, essence = 2 * r }
	if r >= 3 then mats.ancient = r - 2 end
	return 400 * r, mats
end
function Items.reforgeCost(it)
	return 150 * it.r, { essence = 2, crystal = 1 }
end
function Items.salvageYield(it)
	local y = { iron = 2 + it.r * 2 + (it.up or 0) * 2, hide = it.r }
	if it.r >= 3 then y.essence = it.r - 2 end
	if it.r >= 4 then y.crystal = it.r - 3 end
	return y
end
Items.Recipes = {
	{ id = "weapon", name = "Forge a weapon", kind = "w", gold = 120, mats = { iron = 8, hide = 3 }, rb = 8, maxR = 3, info = "A weapon for your class (up to Fine)." },
	{ id = "armor", name = "Forge armor", kind = "armor", gold = 100, mats = { iron = 6, hide = 6 }, rb = 8, maxR = 3, info = "Helmet, armor or boots (up to Fine)." },
	{ id = "ring", name = "Forge a ring", kind = "r", gold = 300, mats = { bone = 10, crystal = 2 }, rb = 12, maxR = 4, info = "A ring: crit chance and bonus stats." },
	{ id = "amulet", name = "Forge an amulet", kind = "t", gold = 250, mats = { bone = 12, silk = 6 }, rb = 12, maxR = 4, info = "An amulet: health and bonus stats." },
	{ id = "mweapon", name = "Masterwork weapon", kind = "w", gold = 900, mats = { iron = 25, ember = 8, essence = 6, crystal = 3 }, rb = 40, minR = 3, maxR = 5, info = "Fine, Masterwork or Mythic." },
	{ id = "marmor", name = "Masterwork armor", kind = "armor", gold = 800, mats = { iron = 20, hide = 15, silk = 8, essence = 5, crystal = 2 }, rb = 40, minR = 3, maxR = 5, info = "Fine, Masterwork or Mythic." },
	{ id = "legend", name = "Legendary forging", kind = "any", gold = 5000, mats = { ancient = 3, crystal = 10, essence = 10, ember = 10 }, minR = 5, maxR = 5, info = "A guaranteed Mythic item of your choice." },
}
Items.RecipeById = {}
for _, r in ipairs(Items.Recipes) do
	Items.RecipeById[r.id] = r
end

-- player levels
Items.MAX_LEVEL = 50
function Items.xpFor(level)
	local l = level - 1
	return 100 + l * 60 + l * l * 10
end
function Items.levelBonus(level)
	level = level or 1
	return { hp = (level - 1) * 5, dm = math.floor((level - 1) * 0.8) }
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
		wall = Color3.fromRGB(92, 86, 108), wallMat = "SmoothPlastic",
		floor = Color3.fromRGB(34, 31, 40), floorMat = "SmoothPlastic",
		light = Color3.fromRGB(255, 160, 90),
		ambient = Color3.fromRGB(104, 98, 128), fog = Color3.fromRGB(16, 14, 24), fogEnd = 190,
		enemies = { "Skeleton", "Skeleton", "Skeleton Archer", "Zombie" },
		boss = "Lich King", portal = Color3.fromRGB(95, 211, 255),
	},
	{
		id = "caves", name = "Goblin Caves", fee = 0, lootBonus = 8, offset = 260, minLevel = 4,
		info = "Goblins, archers and giant spiders. Boss: the Cave Troll. Better loot.",
		origin = Vector3.new(700, 0, -300),
		wall = Color3.fromRGB(122, 98, 72), wallMat = "SmoothPlastic",
		floor = Color3.fromRGB(52, 42, 32), floorMat = "SmoothPlastic",
		light = Color3.fromRGB(140, 255, 160),
		ambient = Color3.fromRGB(92, 116, 94), fog = Color3.fromRGB(12, 20, 14), fogEnd = 180,
		enemies = { "Goblin", "Goblin", "Goblin Archer", "Spider" },
		boss = "Cave Troll", portal = Color3.fromRGB(95, 255, 170),
	},
	{
		id = "inferno", name = "Inferno (High Roller)", fee = 150, lootBonus = 18, offset = 520, minLevel = 8,
		info = "Demons, imps and wraiths. Lava burns. Boss: the Ash Lord. 150 gold entry, best loot.",
		origin = Vector3.new(700, 0, 100),
		wall = Color3.fromRGB(96, 44, 38), wallMat = "SmoothPlastic",
		floor = Color3.fromRGB(40, 22, 20), floorMat = "SmoothPlastic",
		light = Color3.fromRGB(255, 90, 50),
		ambient = Color3.fromRGB(134, 84, 72), fog = Color3.fromRGB(34, 10, 6), fogEnd = 190,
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

-- item level (1-50): gear from harder places is stronger. Tier names show it at a glance.
Items.Tiers = { "Iron", "Steel", "Mithril", "Adamant", "Dragonbone" }
function Items.tierOf(il)
	return Items.Tiers[math.clamp(math.ceil((il or 1) / 10), 1, 5)]
end
function Items.ilvlMult(il)
	return 1 + 0.05 * ((il or 1) - 1)
end

-- unique boss items: fixed bonus stats, small drop chance from boss hoards
Items.Uniques = {
	{ id = "lich_crown", name = "Lich King's Crown", boss = "Lich King", k = "h", at = "Cloth", fx = { { s = "cdr", v = 12 }, { s = "hp", v = 40 }, { s = "crit", v = 4 } } },
	{ id = "soulreaver", name = "Soulreaver", boss = "Lich King", k = "w", c = "Warlock", wt = "Hex Staff", fx = { { s = "ls", v = 6 }, { s = "dmgp", v = 12 }, { s = "cdr", v = 6 } } },
	{ id = "troll_hide", name = "Troll Hide", boss = "Cave Troll", k = "a", at = "Leather", fx = { { s = "hp", v = 80 }, { s = "def", v = 10 }, { s = "ls", v = 3 } } },
	{ id = "bonecrusher", name = "Bonecrusher", boss = "Cave Troll", k = "w", c = "Barbarian", wt = "Greataxe", fx = { { s = "dmgp", v = 18 }, { s = "crit", v = 6 }, { s = "hp", v = 30 } } },
	{ id = "ash_cleaver", name = "Ash Lord's Cleaver", boss = "Ash Lord", k = "w", c = "Fighter", wt = "Axe", fx = { { s = "dmgp", v = 15 }, { s = "ls", v = 5 }, { s = "crit", v = 5 } } },
	{ id = "ember_ring", name = "Ember Ring", boss = "Ash Lord", k = "r", fx = { { s = "crit", v = 8 }, { s = "dmgp", v = 8 }, { s = "sp", v = 1 } } },
	{ id = "shadow_fang", name = "Shadow Fang", boss = "any", k = "w", c = "Rogue", wt = "Dagger", fx = { { s = "crit", v = 10 }, { s = "sp", v = 2 }, { s = "dmgp", v = 8 } } },
	{ id = "dawnbow", name = "Dawnbreaker", boss = "any", k = "w", c = "Ranger", wt = "Bow", fx = { { s = "dmgp", v = 14 }, { s = "crit", v = 6 }, { s = "sp", v = 1 } } },
	{ id = "saint_mace", name = "Saint's Mercy", boss = "any", k = "w", c = "Cleric", wt = "Holy Mace", fx = { { s = "cdr", v = 14 }, { s = "hp", v = 50 }, { s = "def", v = 6 } } },
	{ id = "frost_staff", name = "Winter's Heart", boss = "any", k = "w", c = "Wizard", wt = "Staff", fx = { { s = "dmgp", v = 16 }, { s = "cdr", v = 8 }, { s = "crit", v = 4 } } },
}

local function rollAffixes(i)
	i.fx = {}
	local n = math.max(0, i.r - 2)
	local pool = table.clone(Items.AffixOrder)
	for _ = 1, n do
		local k = table.remove(pool, rng:NextInteger(1, #pool))
		local a = Items.Affixes[k]
		local v = a.per * i.r * (0.7 + rng:NextNumber() * 0.6)
		v = (k == "sp") and math.max(1, math.floor(v + 0.5)) or math.floor(v * 10 + 0.5) / 10
		table.insert(i.fx, { s = k, v = v })
	end
end
Items.rollAffixes = rollAffixes

local function basePower(kind, r)
	if kind == "w" then return math.floor((4 + r * 6) * (0.9 + rng:NextNumber() * 0.3)) end
	if kind == "h" then return 2 + r * 3 + rng:NextInteger(0, 2) end
	if kind == "a" then return 3 + r * 5 + rng:NextInteger(0, 3) end
	if kind == "b" then return r end
	if kind == "t" then return r * 10 + rng:NextInteger(0, 5) end
	if kind == "r" then return r * 2 end
	return 0
end
Items.basePower = basePower

function Items.rename(i)
	if i.u then
		i.n = i.uname .. ((i.up or 0) > 0 and (" +" .. i.up) or "")
		return
	end
	local base
	if i.k == "w" then
		base = i.wt or Items.WeaponName[i.c] or "Weapon"
	elseif i.k == "h" then
		base = (i.at or "Leather") .. " " .. Items.HelmName[i.at or "Leather"]
	elseif i.k == "a" then
		base = Items.BodyName[i.at or "Leather"]
		if i.at ~= "Plate" then
			base = (i.at or "Leather") .. " " .. base
		end
	elseif i.k == "b" then
		base = "Boots"
	elseif i.k == "t" then
		base = "Amulet"
	elseif i.k == "r" then
		base = "Ring"
	end
	local tier = i.il and (Items.tierOf(i.il) .. " ") or ""
	i.n = Items.RarityName[i.r] .. " " .. tier .. base .. ((i.up or 0) > 0 and (" +" .. i.up) or "")
end

function Items.value(i)
	local m = ({ w = 5, h = 7, a = 7, b = 25, t = 6, r = 30 })[i.k] or 5
	local p = i.k == "b" and i.r or i.p
	return math.floor(p * m * (1 + 0.3 * i.r) * (1 + 0.15 * (i.up or 0)))
end

-- kind: w h a b t r (gear) or l (treasure). at = armor type for h/a.
function Items.make(kind, r, cls, wt, at, il)
	local i = { k = kind, r = r, p = 0, c = "", up = 0, il = il and math.clamp(math.floor(il), 1, 50) or nil }
	if kind == "l" or not ({ w = 1, h = 1, a = 1, b = 1, t = 1, r = 1 })[kind] then
		local j = math.min(6, rng:NextInteger(0, 2) + r)
		i.k = "l"
		i.n = Items.Treasures[j][1]
		i.v = math.floor(Items.Treasures[j][2] * (0.5 + 0.5 * r))
		return i
	end
	if kind == "w" then
		i.c = cls or Items.ClassOrder[rng:NextInteger(1, #Items.ClassOrder)]
		local list = Items.ClassWeapons[i.c]
		i.wt = wt or list[rng:NextInteger(1, #list)]
	elseif kind == "h" or kind == "a" then
		i.at = at or Items.ArmorOrder[rng:NextInteger(1, 3)]
	end
	i.p = math.floor(basePower(kind, r) * Items.ilvlMult(i.il) + 0.5)
	rollAffixes(i)
	Items.rename(i)
	i.v = Items.value(i)
	return i
end

function Items.makeUnique(u, il)
	il = math.clamp(math.floor(il or 20), 1, 50)
	local i = { k = u.k, r = 5, c = u.c or "", wt = u.wt, at = u.at, up = 0, il = il, u = u.id, uname = u.name, fx = table.clone(u.fx) }
	i.p = math.floor(basePower(u.k, 5) * 1.15 * Items.ilvlMult(il) + 0.5)
	Items.rename(i)
	i.v = Items.value(i) * 2
	return i
end

-- gearChance: chance the drop is gear instead of treasure. il = item level of the place it dropped.
function Items.roll(bonus, gearChance, il)
	local r = Items.rollRarity(bonus)
	if rng:NextNumber() < gearChance then
		local kinds = { "w", "w", "h", "a", "b", "t", "r" }
		return Items.make(kinds[rng:NextInteger(1, #kinds)], r, nil, nil, nil, il)
	end
	local t = Items.make("l", r)
	if il then
		t.v = math.floor(t.v * (1 + 0.04 * il))
	end
	return t
end

-- effective power after blacksmith upgrades (+8% per level)
function Items.power(i)
	return i.p * (1 + 0.08 * (i.up or 0))
end

function Items.describe(i)
	if i.k == "l" then
		return "treasure"
	end
	local p = math.floor(Items.power(i) + 0.5)
	local d
	local pre = (i.u and "UNIQUE · " or "") .. (i.il and ("item level " .. i.il .. " · ") or "")
	if i.k == "w" then
		d = i.c .. " · damage +" .. p .. " · " .. Items.weaponType(i).info
	elseif i.k == "h" or i.k == "a" then
		local at = Items.ArmorTypes[i.at or "Leather"]
		d = (i.at or "Leather") .. " · defense +" .. math.floor(p * at.def + 0.5) .. " · health +" .. p * (i.k == "a" and 3 or 2)
	elseif i.k == "b" then
		d = "speed +" .. i.r + math.floor((i.up or 0) / 3)
	elseif i.k == "t" then
		d = "health +" .. p
	elseif i.k == "r" then
		d = "crit +" .. p .. "%"
	end
	for _, f in ipairs(i.fx or {}) do
		local a = Items.Affixes[f.s]
		if a then
			d ..= " · +" .. f.v .. a.unit .. " " .. a.name
		end
	end
	return pre .. d
end

function Items.gearScore(i)
	if not i or i.k == "l" then
		return 0
	end
	return math.floor(i.r * 10 + Items.power(i) + #(i.fx or {}) * 5 + (i.up or 0) * 3)
end

-- cosmetics: weapon skins and character outfits. Bought with gold or earned through achievements.
-- req = { stat, amount }: stats are level, kills, extracts, storyFloor, bossKills, huntKills
Items.ReqName = {
	level = "Reach level", kills = "Kill monsters/players", extracts = "Extract", storyFloor = "Reach campaign floor",
	bossKills = "Slay bosses", huntKills = "Kill players as a hunter",
}
Items.WeaponSkins = {
	{ id = "default", name = "Standard", info = "The look your weapon came with." },
	{ id = "obsidian", name = "Obsidian", gold = 1500, blade = Color3.fromRGB(22, 20, 28), bladeMat = "Glass", accent = Color3.fromRGB(170, 80, 255), info = "Black volcanic glass with violet edges." },
	{ id = "gilded", name = "Gilded", gold = 4000, blade = Color3.fromRGB(255, 196, 70), bladeMat = "Metal", accent = Color3.fromRGB(255, 255, 235), handle = Color3.fromRGB(120, 20, 30), info = "Pure gold. Very shiny." },
	{ id = "verdant", name = "Verdant", req = { "level", 15 }, blade = Color3.fromRGB(40, 140, 80), bladeMat = "Glass", accent = Color3.fromRGB(120, 255, 150), info = "Living emerald." },
	{ id = "frostbite", name = "Frostbite", req = { "storyFloor", 6 }, blade = Color3.fromRGB(170, 225, 255), bladeMat = "Ice", accent = Color3.fromRGB(110, 240, 255), fx = "frost", info = "Cold enough to burn." },
	{ id = "inferno", name = "Inferno", req = { "kills", 300 }, blade = Color3.fromRGB(90, 20, 14), bladeMat = "Basalt", accent = Color3.fromRGB(255, 120, 30), fx = "fire", info = "Forged in the Ash Lord's flames." },
	{ id = "bloodmoon", name = "Blood Moon", req = { "huntKills", 5 }, blade = Color3.fromRGB(110, 10, 20), bladeMat = "Metal", accent = Color3.fromRGB(255, 30, 50), fx = "smoke", info = "Only true hunters carry this." },
	{ id = "void", name = "Void", req = { "bossKills", 20 }, blade = Color3.fromRGB(70, 20, 110), bladeMat = "ForceField", accent = Color3.fromRGB(255, 80, 255), fx = "sparkle", info = "A tear in reality." },
	{ id = "celestial", name = "Celestial", req = { "level", 40 }, blade = Color3.fromRGB(245, 245, 255), bladeMat = "Marble", accent = Color3.fromRGB(255, 215, 90), fx = "light", info = "Blessed by the stars." },
}
Items.Outfits = {
	{ id = "default", name = "Adventurer", info = "Just you." },
	{ id = "knight", name = "Knight", gold = 2000, info = "Steel pauldrons, chest plate and a blue cape." },
	{ id = "shadow", name = "Shadowcloak", gold = 2500, info = "A black hood and long cloak." },
	{ id = "gunslinger", name = "Drifter", req = { "huntKills", 3 }, info = "Long coat and a wide-brimmed hat." },
	{ id = "bone", name = "Bone King", req = { "bossKills", 10 }, info = "Bone armor and a skull crown." },
	{ id = "frost", name = "Frost Warden", req = { "storyFloor", 9 }, info = "Ice armor and a white mantle." },
	{ id = "ember", name = "Ember Lord", req = { "kills", 500 }, info = "Burning shoulders and a dark cape." },
	{ id = "royal", name = "Royal", gold = 8000, info = "A purple cape with gold trim and a crown." },
	{ id = "mythic", name = "Mythic Aura", req = { "level", 50 }, info = "A golden aura and cape. Max level only." },
}
Items.WeaponSkinById, Items.OutfitById = {}, {}
for _, x in ipairs(Items.WeaponSkins) do
	Items.WeaponSkinById[x.id] = x
end
for _, x in ipairs(Items.Outfits) do
	Items.OutfitById[x.id] = x
end

-- names for NPC adventurers
Items.BotNames = {
	"Grimwald", "Sable_Fox", "IronMara", "Kestrel99", "DuskRunner", "Brannock", "VexTheBold", "Mossbeard",
	"Lyra_Ash", "Thornic", "Corvin", "EmberLynx", "Odrik", "Skarn", "Wren_Blade", "Halvard", "NightOwl_7",
	"Bramble", "Rook", "Seraphine", "Torvald", "Quill", "Ashgrave", "Morrigan", "Fenwick",
}

-- daily quests: three a day, picked at random. n = goal by difficulty, g = gold reward
Items.Quests = {
	kill = { text = "Slay %d monsters", n = { 15, 25, 40 }, g = 120 },
	extract = { text = "Escape with loot %d times", n = { 1, 2, 3 }, g = 200 },
	chest = { text = "Search %d chests", n = { 4, 8, 12 }, g = 100 },
	parry = { text = "Parry %d attacks", n = { 2, 4, 8 }, g = 150 },
	boss = { text = "Defeat %d bosses", n = { 1, 2, 3 }, g = 250 },
	floor = { text = "Clear %d campaign floors", n = { 2, 3, 5 }, g = 180 },
	dodge = { text = "Dodge %d attacks with a roll", n = { 2, 4, 6 }, g = 120 },
}
Items.QuestOrder = { "kill", "extract", "chest", "parry", "boss", "floor", "dodge" }

-- achievements: lifetime goals, each pays out once
Items.Achievements = {
	{ id = "k1", name = "First Blood", desc = "Slay 10 monsters", stat = "kills", goal = 10, gold = 100 },
	{ id = "k2", name = "Monster Hunter", desc = "Slay 250 monsters", stat = "kills", goal = 250, gold = 500 },
	{ id = "k3", name = "Legend of the Deep", desc = "Slay 2000 monsters", stat = "kills", goal = 2000, gold = 2500 },
	{ id = "e1", name = "Made It Out", desc = "Escape with loot once", stat = "extracts", goal = 1, gold = 150 },
	{ id = "e2", name = "Vault Runner", desc = "Escape 25 times", stat = "extracts", goal = 25, gold = 800 },
	{ id = "e3", name = "Master Thief", desc = "Escape 100 times", stat = "extracts", goal = 100, gold = 3000 },
	{ id = "b1", name = "Boss Slayer", desc = "Defeat a boss", stat = "bossKills", goal = 1, gold = 250 },
	{ id = "b2", name = "Kingsbane", desc = "Defeat 25 bosses", stat = "bossKills", goal = 25, gold = 1500 },
	{ id = "l1", name = "Seasoned", desc = "Reach level 10", stat = "level", goal = 10, gold = 400 },
	{ id = "l2", name = "Champion", desc = "Reach level 25", stat = "level", goal = 25, gold = 1500 },
	{ id = "l3", name = "Max Level", desc = "Reach level 50", stat = "level", goal = 50, gold = 5000 },
	{ id = "f1", name = "Into the Dark", desc = "Reach campaign floor 5", stat = "storyFloor", goal = 5, gold = 300 },
	{ id = "f2", name = "The Descent", desc = "Reach campaign floor 15", stat = "storyFloor", goal = 15, gold = 1200 },
	{ id = "p1", name = "Perfect Timing", desc = "Parry 25 attacks", stat = "parries", goal = 25, gold = 400 },
	{ id = "p2", name = "Untouchable", desc = "Parry 250 attacks", stat = "parries", goal = 250, gold = 2000 },
	{ id = "h1", name = "The Hunter", desc = "Kill 5 players as a Hunter", stat = "huntKills", goal = 5, gold = 600 },
	{ id = "u1", name = "One of a Kind", desc = "Find a UNIQUE item", stat = "uniques", goal = 1, gold = 500 },
	{ id = "q1", name = "Dutiful", desc = "Finish 20 daily quests", stat = "questsDone", goal = 20, gold = 800 },
}

return Items
