-- Slime Rising: how a tower is made from one number, the kinds of steps and the numbers
local D = { STEPS = 58, RISE = 4.4, R = 40, BREAK = 12, CROWD = 8, MAX = 150, WAIT = 7, SHOVE = 8 }
D.TOWERS = { { n = "CANDY TOWER", d = "Sweet and normal", c = { "ff8ac4", "ffd23f", "8dff7a", "7fd8ff" }, sky = "ffe0f0", slime = "8dff3f" }, { n = "TOY TOWER", d = "Lots of trampolines", spring = 0.16, c = { "ff5f6f", "4b8dff", "ffc92f", "5fc24a" }, sky = "dff0ff", slime = "ff7ad0" }, { n = "NIGHT TOWER", d = "Climb under the stars", clock = 0.5, c = { "7d6cff", "3fd0c0", "ff7ab8", "a8b4ff" }, sky = "3a3470", slime = "5ff0ff" }, { n = "BISCUIT TOWER", d = "Half of the steps break!", c = { "e0a860", "c98a4a", "ffd9a0", "f0c080" }, sky = "ffe8c8", slime = "8a5a34", weak = 0.34 }, { n = "ANGRY SLIME", d = "The slime is much faster", c = { "ff8a4b", "ffc92f", "ff5f6f", "ffb07a" }, sky = "ffd0b0", slime = "ff4b2f", rush = 1.4 } }
-- kind: 1 normal, 2 crumbles after you touch it, 3 trampoline, 4 thin beam, 5 big rest place with a gift
-- the tower is a double spiral, so there are always two ways up. Returns { { at, size, kind, turn, lane } }
function D.make(seed, style)
	style = style or {}
	local r, l = Random.new(seed), {}
	for lane = 0, 1 do
		local a, rad = lane * math.pi, D.R - 8
		for i = 1, D.STEPS do
			local rest = i % 12 == 0
			local kind = rest and 5 or i < 4 and 1 or (function() local v = r:NextNumber() local h = i / D.STEPS return v < 0.12 + h * 0.14 + (style.weak or 0) and 2 or v < 0.34 + h * 0.1 + (style.weak or 0) and 4 or v > 0.93 - (style.spring or 0) and 3 or 1 end)()
			local w = kind == 5 and 15 or kind == 4 and 11 or kind == 3 and 8 or 9.5 - i / D.STEPS * 2
			local d = kind == 5 and 12 or kind == 4 and 3 or w
			rad = math.clamp(rad + r:NextNumber(-4, 4), D.R - 16, D.R - 4)
			if i > D.STEPS - 7 then rad = math.min(rad, 24 + (D.STEPS - i) * 2) end -- the last steps lead in to the trophy
			table.insert(l, { at = Vector3.new(math.cos(a) * rad, i * D.RISE, math.sin(a) * rad), size = Vector3.new(d, 1.6, w), kind = kind, turn = -a, lane = lane, i = i })
			a += (w / 2 + 6.1 + i / D.STEPS * 2.4 + r:NextNumber(0, 1.6) + (kind == 3 and 1.5 or 0)) / rad + (rest and 0.06 or 0)
		end
	end
	return l
end
D.TOP = (D.STEPS + 1) * D.RISE
D.BOTS = { { "Bouncy Bob", "ff8a4b" }, { "Hoppy", "4bb3ff" }, { "Jumpin' Jo", "8dd44a" }, { "Wobbles", "ff8ac4" }, { "Rocket Ray", "a05cff" }, { "Skippy", "ffc92f" }, { "Captain Leap", "ff5f6f" }, { "Springs", "3fd0b0" } }
D.CFG = {
	store = "Slime_v1", music = { 1840082532, 1836405813 }, title = "SLIME RISING!", how = "Jump up the tower before the slime gets you! The first one at the trophy wins. The tower is different every time.", gift = 60, star = 30000, starName = "KING OF THE TOWER: start again at the bottom", board = "Best", show = { "Best", "Wins", "Tops" },
	upgrades = {
		{ id = "feet", n = "Fast feet", d = "Run a little faster", icon = "🏃", max = 8, cost = 50, grow = 1.6 }, { id = "jump", n = "Springy shoes", d = "Jump a little higher", icon = "🦘", max = 6, cost = 80, grow = 1.8 }, { id = "bubble", n = "Bubble", d = "Saves you from the slime, once or more in every round", icon = "🫧", max = 3, cost = 300, grow = 4 },
		{ id = "grip", n = "Heavy boots", d = "Shoves move you less", icon = "🥾", max = 6, cost = 70, grow = 1.7 }, { id = "pay", n = "Tower bonus", d = "15% more coins", icon = "💰", max = 25, cost = 60, grow = 1.45 },
	},
	looks = {
		{ n = "White trail", c = "ffffff", c2 = "d8e8ff", price = 0, d = "Stars that follow your jumps" }, { n = "Sky trail", c = "4bb3ff", c2 = "e0f4ff", price = 200, d = "Like a small cloud" }, { n = "Lime trail", c = "8dff3f", c2 = "f0ffd0", price = 600, d = "A bit slimy" }, { n = "Pink trail", c = "ff5fb8", c2 = "ffe0f0", price = 1500, d = "Very fancy jumping" },
		{ n = "Comet trail", c = "8a5fff", c2 = "ffd23f", price = 4000, d = "Out of this world" }, { n = "Golden trail", c = "ffc02f", c2 = "fff6c8", price = 15000, d = "For people who reach the top" },
	},
	quests = { { "step", 60, "Climb 60 steps", 130 }, { "top", 1, "Reach the top", 200 }, { "gift", 4, "Open 4 gifts on the tower", 130 }, { "shove", 4, "Shove 4 people", 130 }, { "play", 3, "Finish 3 rounds", 130 }, { "win", 1, "Win a round", 240 }, { "half", 3, "Climb half of the tower, 3 times", 160 } },
}
return D
