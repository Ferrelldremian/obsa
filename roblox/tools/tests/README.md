# Checks for the Roblox sources

These run the game's logic outside Roblox, so a change can be checked before it is published.

    pip install lupa        # a Lua VM for Python
    npm install luaparse    # a Lua parser (run inside this folder)

    python3 lint.py             # every script parses; no names that are neither locals nor Roblox globals
    python3 run_tests.py        # hex boards, statuses, combos and every ability, against a mock of Roblox (mock.lua)
    python3 run_main_tests.py   # the attack code cut out of Main.server.lua, in a simulated fight
    python3 run_lobby_tests.py  # builds the hall and runs its staff and talking adventurers for a simulated ten minutes

They do not replace playing the game: menus, animations and anything that needs a real Roblox server are not covered.
