-- What can be bought with Robux. An item only shows in the game once its id is filled in (0 = not made yet).
-- Nothing here is random: every item says exactly what it gives, and neither Robux nor coins can change the odds of a catch.
local Rules = require(script.Parent:WaitForChild("Rules"))
local M = {}
M.PASSES = {
	{ key = "double", id = 2128957169, name = "Double Coins", d = "Every robot earns 2x, forever", robux = 199, c = "ffd23f" },
	{ key = "spots", id = 2130745517, name = "4 More Work Spots", d = "Four extra robots earning, forever", robux = 149, c = "5ad1ff" },
	{ key = "rope", id = 2129905474, name = "Golden Rope", d = "Your rope strains half as fast, forever", robux = 99, c = "ffb52e" },
	{ key = "sleep", id = 2129325499, name = "Night Shift", d = "Full pay while you're away, not half", robux = 129, c = "c79bff" },
}
M.PRODUCTS = {
	{ key = "c1", id = 3750356739, name = "Coin Bag", hours = 1, d = "1 hour of your robots' pay", robux = 25, c = "ffd23f" },
	{ key = "c6", id = 3750357130, name = "Coin Crate", hours = 6, d = "6 hours of your robots' pay", robux = 99, c = "ffb52e" },
	{ key = "c24", id = 3750357204, name = "Coin Truck", hours = 24, d = "A whole day of your robots' pay", robux = 249, c = "ff8f5a" },
	{ key = "boost", id = 3750357351, name = "30 Minute Turbo", d = "2x coins for 30 minutes. Adds up", robux = 39, c = "45e07b" },
	{ key = "rush", id = 3750357445, name = "Gold Rush for All", d = "25 seconds of gold robots for everyone here", robux = 59, c = "ffe45c" },
}
function M.coins(s, q) return math.max(2000 * q.hours, math.floor(Rules.rate(s) * 3600 * q.hours)) end
function M.any() for _, l in ipairs({ M.PASSES, M.PRODUCTS }) do for _, p in ipairs(l) do if p.id > 0 then return true end end end return false end
return M
