-- Numbers and words both sides need
local rgb = Color3.fromRGB
return {
	K = 3.2, -- studs for one metre
	AT = Vector3.new(591, 300, -88), -- the corner of the dungeon
	SEATS = 5, WAIT = 14,
	NAMES = { "Pip", "Moss", "Rook", "Fig", "Wren", "Bram", "Nell", "Odo" },
	GLYPHS = { "🌙", "⭐", "🔥", "💧", "⚡", "🍀", "👁️", "🔑", "💀", "🍄", "🐍", "👑" },
	HUNTER = {
		warden = { icon = "🔔", tip = "Its bell shows every lit torch. Put yours out when it rings", you = "BELL shows every lit torch for 5 seconds" },
		hound = { icon = "🐺", tip = "It leaps in a straight line. Turn a corner", you = "POUNCE leaps forward and grabs whoever you hit" },
		moth = { icon = "🦋", tip = "It sees torches from far away and blows them out", you = "GUST blows out every torch near you" },
		mimic = { icon = "📦", tip = "A treasure chest that wasn't there before? Stay away", you = "HIDE turns you into a chest. GRAB to jump out" },
	},
	ITEM = { smoke = { "💨", "SMOKE" }, decoy = { "🕯️", "DECOY" }, dash = { "👟", "DASH" } },
	-- name, escapes needed, flame, its middle
	FLAMES = {
		{ "Ember", 0, rgb(255, 150, 50), rgb(255, 230, 150) }, { "Frost", 1, rgb(80, 180, 255), rgb(220, 245, 255) }, { "Slime", 3, rgb(90, 235, 90), rgb(225, 255, 190) }, { "Candy", 6, rgb(255, 110, 190), rgb(255, 225, 240) },
		{ "Violet", 10, rgb(165, 100, 255), rgb(235, 215, 255) }, { "Ghost", 15, rgb(225, 235, 255), rgb(255, 255, 255) }, { "Blood", 25, rgb(255, 45, 45), rgb(255, 170, 140) }, { "Rainbow", 40, rgb(255, 150, 50), rgb(255, 255, 255) },
	},
	-- wall, wall top, floor, low things, light in the air
	LOOK = {
		[0] = { "5f586e", "4a4458", "4b4656", "6b6577", rgb(34, 30, 50) }, { "55707f", "415766", "3d4f5c", "7893a3", rgb(24, 38, 54) },
		{ "54664f", "3f4f3d", "424a38", "6c7f62", rgb(26, 40, 28) }, { "74514a", "573a36", "4c3a38", "8a6259", rgb(50, 26, 22) },
	},
}
