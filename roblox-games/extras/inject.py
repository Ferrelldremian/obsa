"""Puts the extras (levels, quests, daily gift, trails, pets) into each game. Run after changing server.lua or client.lua: python3 roblox-games/extras/inject.py"""
import pathlib, re
H = pathlib.Path(__file__).resolve().parent; R = H.parent; A, Z = "\n-- >>> EXTRAS (made by roblox-games/extras/inject.py, don't edit here)\n", "\n-- <<< EXTRAS\n"
G = {
 "battles": ("scripts/ServerScriptService/GameManager.server.lua", "scripts/StarterGui/ScreenGui/StatusText/StatusDisplay.client.lua",
  '{ loaded = "StatsLoaded", stats = { "Coins", "Wins", "Kills" }, attrs = { InMatch = { starts = "Matches" } }, xp = { Coins = 1, Wins = 30, Matches = 15, Time = 6 },\n		quests = { { "Matches", 3, "Play 3 matches", 100 }, { "Coins", 60, "Earn 60 coins", 100 }, { "Time", 10, "Play for 10 minutes", 80 }, { "Studs", 3000, "Run 3,000 studs", 80 }, { "Matches", 6, "Play 6 matches", 150 }, { "Coins", 150, "Earn 150 coins", 160 } } }',
  '{ button = UDim2.fromOffset(12, 8) }', ''),
 "fds-game": ("scripts/ServerScriptService/DestroyHelperUI.server.lua", "scripts/StarterPlayer/StarterPlayerScripts/SoundScatter/Sound_Wind.client.lua",
  '{ loaded = "FDLoaded", hide = "FDRole", stats = { "Wins" }, attrs = { FDRole = { starts = "Rounds" } }, xp = { Wins = 40, Rounds = 20, Time = 12 },\n		quests = { { "Rounds", 2, "Play 2 game modes", 110 }, { "Time", 10, "Play for 10 minutes", 80 }, { "Studs", 4000, "Travel 4,000 studs", 80 }, { "Wins", 1, "Win a game mode", 130 }, { "Time", 20, "Play for 20 minutes", 140 }, { "Studs", 10000, "Travel 10,000 studs", 130 } } }',
  '{ hide = "FDRole", button = UDim2.new(0, 12, 0.35, -220) }', 'fit-fds.lua'),
 "dig-to-the-vault": ("scripts/ServerScriptService/Main.server.lua", "scripts/StarterPlayer/StarterPlayerScripts/Progression.client.lua",
  '{ loaded = "Gold", attrs = { Backpack = { up = "Blocks", zero = "Sells" }, MaxDepth = { up = "Metres" }, Treasures = { up = "Treasures" }, Rebirths = { up = "Rebirths" } }, xp = { Blocks = 0.25, Metres = 2, Treasures = 40, Rebirths = 100, Time = 6 },\n		quests = { { "Blocks", 200, "Dig 200 blocks", 100 }, { "Sells", 8, "Sell your bag 8 times", 90 }, { "Metres", 20, "Go 20 m deeper than ever", 120 }, { "Time", 10, "Play for 10 minutes", 80 }, { "Blocks", 600, "Dig 600 blocks", 170 }, { "Treasures", 1, "Find a new treasure", 150 } } }',
  '{ button = UDim2.new(1, -122, 0, 8) }', 'fit-dig.lua'),
}
def put(path, code):   # goes at the top: some of the scripts never finish, so nothing after them would run
    t = path.read_text(); i = t.find(Z)
    if i >= 0: t = t[i + len(Z):]
    path.write_text(A.lstrip("\n") + code.strip("\n") + Z + t)
if __name__ == "__main__":
    for g, (s, c, sc, cc, fit) in G.items():
        put(R / g / s, (H / "server.lua").read_text().replace("--[[CONFIG]]", sc))
        put(R / g / c, (H / "client.lua").read_text().replace("--[[CONFIG]]", cc) + ("\n" + (H / fit).read_text() if fit else ""))
        print("ok", g)
