-- Wall Panic!: the poses, the walls and their holes, and the numbers
local D = { WIDE = 48, TALL = 13, FAR = 150, FLOOR = 40, BREAK = 12 } -- the platform is 48 wide; walls start 150 away
-- a pose: name, sign, the key, and its hole as rows from the top (one letter is one stud)
D.POSES = {
	{ n = "STAND", e = "🧍", hole = { "..####..", "..####..", "..####..", "########", "########", "########", "########", ".######.", "..####..", "..####..", "..####.." } },
	{ n = "STAR", e = "⭐", hole = { "#....####....#", "##...####...##", ".###.####.###.", "..##########..", "...########...", "....######....", "....######....", "...########...", "..###....###..", ".###......###.", "###........###" } },
	{ n = "BALL", e = "🥚", hole = { "..######..", ".########.", "##########", "##########", "##########" } },
	{ n = "FLAMINGO", e = "🦩", hole = { "...####...", "...####...", "...####...", "##########", "##########", "...####...", "...####...", "...######.", "...#######", "...##..###", "...##....." } },
	{ n = "MUSCLE", e = "💪", hole = { "##..####..##", "##..####..##", "##..####..##", "############", "############", "..########..", "...######...", "...######...", "..###..###..", "..###..###..", "..###..###.." } },
	{ n = "ZOMBIE", e = "🧟", hole = { "..####......", "..####......", "..####......", "############", "############", "..######....", "..######....", "..####......", "..####......", "..####......", "..####......" } },
	{ n = "HERO", e = "🦸", hole = { "........###.", "....#######.", "....#######.", "....#######.", ".##########.", "##########..", "##.######...", ".########...", "...######...", "..###..###..", "..###..###.." } },
	{ n = "SPLITS", e = "🤸", hole = { ".....####.....", ".....####.....", "..##########..", "..##########..", "....######....", "##############", "##############" } },
}
D.STAGES = { -- a new studio for every game: the pool, the floor and the splash
	{ n = "SLIME STUDIO", pool = "6fe04f", deep = "3fae3a", floor = "ffffff", edge = "ff5fa8", tile = { "ffe45c", "8dffef" } },
	{ n = "VOLCANO SHOW", pool = "ff7a1f", deep = "c9301f", floor = "6a5560", edge = "ffd23f", tile = { "ff5f3f", "ffb52e" } },
	{ n = "BUBBLE BATH", pool = "9fe0ff", deep = "4b9fe0", floor = "ffe6f4", edge = "4bb3ff", tile = { "ffb0dc", "bfe8ff" } },
	{ n = "CHOCOLATE FACTORY", pool = "8a5230", deep = "5a3218", floor = "fff0d8", edge = "ff8ac4", tile = { "d9a066", "ffb0c8" } },
	{ n = "OUTER SPACE", pool = "7d4bff", deep = "2a1a5f", floor = "3a3f68", edge = "4bffd0", tile = { "5f6fd8", "b06bff" } },
}
D.GOLD = { "ffc21f", "fff6b0" } -- every fifth wall is a gold wall and pays three times as much
D.TASTE = { -- what the walls look like
	{ "ff5fa8", "ffffff" }, { "4bb3ff", "ffe45c" }, { "8dd44a", "ffffff" }, { "ffb52e", "ff5f3f" }, { "b06bff", "8dffef" }, { "ff7a5f", "ffe9c0" }, { "2fc0a9", "ffffff" }, { "ffd23f", "7d5cff" },
}
D.KINDS = { "plain", "plain", "plain", "slide", "blink", "late", "double", "fast", "one", "dark" } -- slide: holes move; blink: you see them on and off; late: the holes open near you; double: two walls; fast: an express wall; one: a single hole for everybody; dark: the lights go out
function D.speed(n) return math.min(70, 22 + n * 2.1) end
function D.holes(n, alive) return math.max(1, math.min(4, math.ceil(alive * math.max(0.45, 1.05 - n * 0.045)))) end -- how many holes
function D.room(n) return math.max(1, 3 - n // 6) end -- how many fit through one hole
D.CFG = {
	store = "Wall_v1", music = { 1842172845, 1846743916 }, title = "WALL PANIC!", how = "A wall is coming! Run to a hole and copy its pose, or end up in the slime.", gift = 60, star = 30000, starName = "GOLD MEDAL: start again as a beginner", board = "Best", show = { "Best", "Wins", "Stars" },
	upgrades = {
		{ id = "feet", n = "Fast feet", d = "Run to the hole quicker", icon = "🏃", max = 10, cost = 45, grow = 1.6 }, { id = "bend", n = "Bendy", d = "Holes forgive you a bit more", icon = "🤸", max = 6, cost = 90, grow = 2 },
		{ id = "helmet", n = "Hard hat", d = "Chance to survive one wall each game", icon = "⛑", max = 8, cost = 80, grow = 1.75 }, { id = "pay", n = "Prize money", d = "15% more coins for every wall", icon = "💰", max = 25, cost = 60, grow = 1.45 },
		{ id = "style", n = "Show off", d = "Bigger bonus for a perfect pose", icon = "🕶", max = 10, cost = 50, grow = 1.55 }, { id = "push", n = "Strong elbows", d = "Shove works more often", icon = "👊", max = 6, cost = 70, grow = 1.7 },
	},
	looks = {
		{ n = "White trail", c = "ffffff", c2 = "bfe8ff", price = 0, d = "Simple" }, { n = "Slime trail", c = "5fdc4f", c2 = "d8ff5f", price = 300, d = "You fell in too often" }, { n = "Fire trail", c = "ff7a2f", c2 = "ffe45c", price = 900, d = "Too hot for walls" }, { n = "Ice trail", c = "4bd0ff", c2 = "ffffff", price = 2200, d = "Cool under pressure" },
		{ n = "Candy trail", c = "ff7ab8", c2 = "9ff0ff", price = 5000, d = "Sweet moves" }, { n = "Galaxy trail", c = "7d5cff", c2 = "ff5fd0", price = 13000, d = "Out of this world" }, { n = "Champion trail", c = "ffc21f", c2 = "fff6b0", price = 32000, d = "Everybody knows you" }, { n = "Northern lights trail", c = "3fffb0", c2 = "7d9cff", price = 75000, d = "The sky came to watch" },
	},
	quests = { { "wall", 25, "Get through 25 walls", 130 }, { "perfect", 10, "10 perfect poses", 160 }, { "play", 4, "Play 4 games", 100 }, { "win", 1, "Win a game", 220 }, { "wall", 70, "Get through 70 walls", 300 }, { "far", 2, "Reach wall 10 twice", 200 }, { "push", 5, "Shove 5 players", 120 } },
}
return D
