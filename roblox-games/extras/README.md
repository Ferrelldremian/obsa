# Extras
Levels, three daily quests, a daily gift, 8 trails, 8 pets and a top 10, shared by Battles, FD's Game and Dig to the Vault. Looks only, nothing sold.
- `server.lua` and `client.lua` are the code. What each game counts, and its quests, are at the bottom of `inject.py`
- `python3 roblox-games/extras/inject.py` puts them at the top of one script in each game (between the EXTRAS marks). Edit here, never there
- `fit-fds.lua` and `fit-dig.lua` keep those games' own buttons on the screen on phones held sideways
- `node roblox-games/extras/tests/run.mjs <folder with luau-web and API-Dump.json> <battles|fds-game|dig-to-the-vault> 844 390` must end with ALL GOOD
