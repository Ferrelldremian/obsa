-- Dig to the Vault: game settings
-- Change numbers here to rebalance the game. Everything else reads from this file.
local Config = {}

Config.GAME_NAME = "Dig to the Vault"
Config.BLOCK = 4 -- block size in studs
Config.SIZE = 16 -- mine is SIZE x SIZE blocks wide
Config.MAX_DEPTH = 500 -- the Vault door sits at this depth
Config.SURFACE_Y = 2100 -- height of the ground (mine goes down from here)
Config.REACH = 26 -- how far away a player can dig (studs)
Config.MINE_RESET_SECONDS = 15 * 60
Config.VAULT_HP = 60000
Config.VAULT_BASE_REWARD = 50000
Config.VAULT_SHARE_REWARD = 1000000
Config.REBIRTH_BONUS = 0.5 -- each rebirth adds +50% to everything you sell
Config.TREASURE_BONUS = 0.1 -- each different treasure found adds +10% forever
Config.DAILY_HOURS = 20

-- Other ways to dig
Config.SUPER_DIG_COST = 60 -- blocks dug with your pickaxe to charge Super Dig
Config.SUPER_DIG_DEPTH = 12 -- Super Dig blasts a 3x3 hole this many blocks deep
Config.TNT = { packSize = 5, fuse = 2, radius = 2.3, damage = 400, starter = 3 }
function Config.tntPrice(maxDepth) -- price for ONE stick, goes up as you go deeper
	return math.floor(50 + (maxDepth or 0) * 8)
end
Config.NUKE_RADIUS = 6
Config.HOT_ORE_SECONDS = 300 -- every 5 min a random ore sells for x3
Config.LUCK_MINUTES = 15

function Config.rebirthCost(rebirths)
	return math.floor(250000 * 3 ^ rebirths)
end

function Config.multiplier(rebirths)
	return 1 + Config.REBIRTH_BONUS * (rebirths or 0)
end

--------------------------------------------------------------------------
-- ROBUX ITEMS
-- 1. Publish the game.  2. Go to create.roblox.com > your game > Monetization.
-- 3. Make each Pass / Developer Product below, set a price, copy its ID here.
-- Items with id = 0 show as "Coming soon" and can't be bought yet.
--------------------------------------------------------------------------
Config.GamePasses = {
	{ key = "VIP", id = 2129943314, name = "⭐ VIP", info = "x2 gold forever + VIP name tag", suggested = 199 },
	{ key = "AutoSell", id = 2129847291, name = "💸 Auto Sell", info = "Sells by itself when your bag is full", suggested = 149 },
	{ key = "FastDig", id = 2128635232, name = "⚡ Fast Dig", info = "Dig 30% faster forever", suggested = 129 },
	{ key = "BigPack", id = 2132265249, name = "🎒 Huge Backpack", info = "x3 backpack space forever", suggested = 99 },
	{ key = "ExtraDrone", id = 2132247199, name = "🤖 Extra Drone", info = "A second drone digs with you", suggested = 199 },
}

Config.Products = {
	{ key = "Gold1", id = 0, name = "💰 Bag of Gold", info = "Gold to help with your next drill", suggested = 25 },
	{ key = "Gold2", id = 0, name = "💎 Chest of Gold", info = "A LOT of gold", suggested = 99 },
	{ key = "TNT10", id = 0, name = "💣 10 Dynamite", info = "10 sticks of dynamite", suggested = 29 },
	{ key = "Luck", id = 0, name = "🍀 Server Luck x3", info = "x3 ores & treasures for everyone, 15 min", suggested = 49 },
	{ key = "Nuke", id = 0, name = "☢️ MEGA NUKE", info = "Blows a giant hole. Everyone gets a bonus!", suggested = 79 },
}

--------------------------------------------------------------------------
-- Rock layers, top to bottom
--------------------------------------------------------------------------
Config.Layers = {
	{ name = "Dirt", from = 0, to = 39, hp = 2, value = 1, color = Color3.fromRGB(121, 85, 58), material = Enum.Material.Ground },
	{ name = "Stone", from = 40, to = 119, hp = 6, value = 3, color = Color3.fromRGB(120, 120, 125), material = Enum.Material.Slate },
	{ name = "Deepstone", from = 120, to = 219, hp = 15, value = 8, color = Color3.fromRGB(70, 70, 82), material = Enum.Material.Basalt },
	{ name = "Frozen Rock", from = 220, to = 319, hp = 35, value = 20, color = Color3.fromRGB(175, 215, 240), material = Enum.Material.Snow },
	{ name = "Crystal Rock", from = 320, to = 419, hp = 80, value = 50, color = Color3.fromRGB(120, 80, 170), material = Enum.Material.Marble },
	{ name = "Magma Rock", from = 420, to = 499, hp = 180, value = 120, color = Color3.fromRGB(90, 30, 20), material = Enum.Material.CrackedLava },
}

-- Ores, rarest first. chance = chance per block.
Config.Ores = {
	{ name = "Vaultium", minDepth = 450, maxDepth = 499, chance = 0.006, value = 5000, color = Color3.fromRGB(255, 215, 0), material = Enum.Material.Neon },
	{ name = "Ruby", minDepth = 380, maxDepth = 499, chance = 0.015, value = 1200, color = Color3.fromRGB(220, 20, 60), material = Enum.Material.Glass },
	{ name = "Diamond", minDepth = 280, maxDepth = 499, chance = 0.02, value = 500, color = Color3.fromRGB(120, 240, 255), material = Enum.Material.Glass },
	{ name = "Emerald", minDepth = 200, maxDepth = 420, chance = 0.025, value = 200, color = Color3.fromRGB(40, 200, 90), material = Enum.Material.Glass },
	{ name = "Gold", minDepth = 120, maxDepth = 340, chance = 0.035, value = 80, color = Color3.fromRGB(240, 190, 40), material = Enum.Material.Metal },
	{ name = "Iron", minDepth = 60, maxDepth = 260, chance = 0.05, value = 30, color = Color3.fromRGB(205, 165, 145), material = Enum.Material.Metal },
	{ name = "Copper", minDepth = 20, maxDepth = 200, chance = 0.06, value = 12, color = Color3.fromRGB(200, 110, 50), material = Enum.Material.Metal },
	{ name = "Coal", minDepth = 2, maxDepth = 150, chance = 0.08, value = 5, color = Color3.fromRGB(35, 35, 35), material = Enum.Material.SmoothPlastic },
}

-- Treasures: very rare, sparkly, paid out instantly and announced to the server
Config.Treasures = {
	{ name = "Dragon Egg", minDepth = 420, maxDepth = 499, chance = 0.0008, value = 150000 },
	{ name = "Golden Skull", minDepth = 250, maxDepth = 499, chance = 0.001, value = 25000 },
	{ name = "Snow Globe", minDepth = 220, maxDepth = 319, chance = 0.0015, value = 12000 },
	{ name = "Old Crown", minDepth = 100, maxDepth = 499, chance = 0.0012, value = 5000 },
	{ name = "Lucky Coin", minDepth = 5, maxDepth = 499, chance = 0.0015, value = 300 },
}

-- Drills (your pickaxe): damage per hit, seconds between hits, radius 1 = digs a 3x3x3 area
Config.Drills = {
	{ name = "Rusty Pick", price = 0, damage = 1, interval = 0.45, radius = 0, color = Color3.fromRGB(130, 110, 100), material = Enum.Material.CorrodedMetal },
	{ name = "Copper Pick", price = 150, damage = 2, interval = 0.42, radius = 0, color = Color3.fromRGB(200, 110, 50), material = Enum.Material.Metal },
	{ name = "Iron Pick", price = 800, damage = 4, interval = 0.4, radius = 0, color = Color3.fromRGB(190, 190, 200), material = Enum.Material.Metal },
	{ name = "Gold Pick", price = 4000, damage = 8, interval = 0.35, radius = 0, color = Color3.fromRGB(240, 190, 40), material = Enum.Material.Metal },
	{ name = "Frost Pick", price = 20000, damage = 16, interval = 0.32, radius = 0, color = Color3.fromRGB(150, 220, 255), material = Enum.Material.Ice },
	{ name = "Diamond Pick", price = 90000, damage = 35, interval = 0.3, radius = 0, color = Color3.fromRGB(120, 240, 255), material = Enum.Material.Glass },
	{ name = "Magma Pick", price = 400000, damage = 80, interval = 0.27, radius = 0, color = Color3.fromRGB(255, 90, 30), material = Enum.Material.Neon },
	{ name = "Vault Breaker", price = 2000000, damage = 150, interval = 0.22, radius = 1, color = Color3.fromRGB(255, 215, 0), material = Enum.Material.Neon },
}

-- Drones: follow you and dig nearby blocks by themselves
Config.Drones = {
	{ name = "Scrap Bot", price = 500, damage = 1, interval = 1.5, color = Color3.fromRGB(140, 120, 100) },
	{ name = "Copper Drone", price = 5000, damage = 5, interval = 1.2, color = Color3.fromRGB(200, 110, 50) },
	{ name = "Gold Drone", price = 50000, damage = 25, interval = 1.0, color = Color3.fromRGB(240, 190, 40) },
	{ name = "Diamond Drone", price = 400000, damage = 90, interval = 0.8, color = Color3.fromRGB(120, 240, 255) },
	{ name = "Vault Drone", price = 3000000, damage = 250, interval = 0.6, color = Color3.fromRGB(255, 215, 0) },
}

-- Backpacks: how many blocks you carry before selling
Config.Packs = {
	{ name = "Pocket", price = 0, capacity = 15 },
	{ name = "Sack", price = 100, capacity = 40 },
	{ name = "Backpack", price = 600, capacity = 100 },
	{ name = "Big Backpack", price = 3000, capacity = 250 },
	{ name = "Mining Cart", price = 15000, capacity = 600 },
	{ name = "Ore Truck", price = 80000, capacity = 1500 },
	{ name = "Vault Bag", price = 400000, capacity = 5000 },
}

-- Codes (type in the CODES menu). Add new ones here.
Config.Codes = {
	DIG = { gold = 200 },
	VAULT = { gold = 500 },
	RELEASE = { gold = 300 },
}

--------------------------------------------------------------------------
-- PRESTIGE: reach the bottom (MAX_DEPTH) to prestige. It resets gold, gear,
-- rebirths and depth, but gives Prestige Tokens and a permanent gold bonus.
--------------------------------------------------------------------------
Config.PRESTIGE_BONUS = 1 -- each prestige adds +100% to all gold
function Config.prestigeTokens(rebirths) -- more rebirths before prestiging = more tokens
	return 3 + 2 * (rebirths or 0)
end

-- Perks bought with Prestige Tokens. Kept forever. cost = base x (next level)
Config.PrestigePerks = {
	{ key = "GoldBoost", name = "💰 Gold Boost", info = "+25% gold per level", max = 10, base = 1 },
	{ key = "StartPick", name = "⛏️ Head Start Pick", info = "Restart with a better pick (+1 tier per level)", max = 4, base = 2 },
	{ key = "StartBag", name = "🎒 Head Start Bag", info = "Restart with a bigger bag (+1 tier per level)", max = 4, base = 2 },
	{ key = "LuckyFinds", name = "🍀 Lucky Finds", info = "+0.5% chance per block of a big LUCKY payout", max = 10, base = 1 },
	{ key = "TNTStart", name = "💣 Demolition Kit", info = "+5 dynamite every rebirth and prestige", max = 5, base = 1 },
	{ key = "KeepDrone", name = "🤖 Loyal Drone", info = "Keep your drone when you prestige", max = 1, base = 5 },
}
function Config.perkCost(perk, level)
	return perk.base * (level + 1)
end

-- Depth milestones: bonus gold every 50m (paid again after every prestige)
Config.MILESTONE_EVERY = 50
function Config.milestoneReward(depth)
	return math.floor(2 * depth ^ 1.6)
end

-- Locked safes: rare blocks below SAFE_MIN_DEPTH. Breaking one starts a code-cracking puzzle:
-- guess the SAFE_LENGTH-digit code (digits 1..SAFE_DIGITS) in SAFE_TRIES tries.
-- After each guess you're told how many digits are right and in the right spot,
-- and how many are right but in the wrong spot. Fewer tries = more gold.
Config.SAFE_CHANCE = 0.0035
Config.SAFE_MIN_DEPTH = 5
Config.SAFE_LENGTH = 3
Config.SAFE_DIGITS = 6
Config.SAFE_TRIES = 6
Config.SAFE_SECONDS = 120
function Config.safeValue(depth)
	return math.floor(math.max(600, 80 * (depth + 1) ^ 1.25))
end

-- Simulator-style extras: levels, quests and the free gift chest
Config.MAX_LEVEL = 500
function Config.xpForLevel(level)
	return math.floor(40 * level ^ 1.35)
end
function Config.levelReward(level)
	return math.floor(150 * level ^ 1.6)
end

Config.GIFT_MINUTES = 10 -- the CLAIM ME chest refills this often
function Config.giftReward(level, rebirths)
	return math.floor((400 + 120 * level) * (1 + rebirths * 0.5))
end

-- Quests loop forever; goals and rewards grow each time round
Config.Quests = {
	{ kind = "blocks", goal = 25, text = "Dig %d blocks!" },
	{ kind = "sell", goal = 1, text = "Sell your backpack %d time!" },
	{ kind = "depth", goal = 15, text = "Reach %dm deep!" },
	{ kind = "ores", goal = 20, text = "Mine %d ores!" },
	{ kind = "tnt", goal = 3, text = "Blow up %d dynamite!" },
	{ kind = "buy", goal = 1, text = "Buy %d upgrade in the shop!" },
	{ kind = "blocks", goal = 150, text = "Dig %d blocks!" },
	{ kind = "depth", goal = 40, text = "Reach %dm deep!" },
	{ kind = "gold", goal = 5000, text = "Earn %s gold from selling!" },
	{ kind = "super", goal = 1, text = "Use Super Dig %d time!" },
}
function Config.questInfo(index)
	local n = #Config.Quests
	local q = Config.Quests[(index - 1) % n + 1]
	local loop = (index - 1) // n
	local goal = q.goal
	if q.kind == "depth" then
		goal = math.min(goal + loop * 30, Config.MAX_DEPTH)
	else
		goal = math.floor(goal * (1 + loop) ^ 1.5)
	end
	local shown = q.kind == "gold" and Config.fmt(goal) or goal
	return {
		kind = q.kind,
		goal = goal,
		text = string.format(q.text, shown),
		gold = math.floor(250 * (1 + index * 0.6) ^ 1.4),
		xp = 30 + index * 10,
	}
end

function Config.fmt(n)
	n = math.floor(n or 0)
	local suffixes = { "", "K", "M", "B", "T", "Qa" }
	local i, v = 1, n
	while math.abs(v) >= 1000 and i < #suffixes do
		v = v / 1000
		i += 1
	end
	if i == 1 then
		return tostring(n)
	end
	local f = v < 10 and "%.2f%s" or (v < 100 and "%.1f%s" or "%.0f%s")
	return string.format(f, v, suffixes[i])
end

return Config
