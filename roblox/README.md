# Vaultbreakers: Extraction (Roblox)

Roblox version of the browser game: first-person dark dungeon extraction.
Pick a class, enter a shared maze vault, search chests, fight skeletons, the Lich King and other players, then extract through a cyan portal. Sell loot to the merchant in the lobby. Each vault lasts 13 minutes, then collapses and a new maze is built.

## Open it
1. Install Roblox Studio (free) from https://create.roblox.com and sign in.
2. Open `Vaultbreakers.rbxlx` (File > Open from File).
3. Press Play to test. To test PvP, use Test > Clients and Servers > 2 players.

## Publish it
1. File > Publish to Roblox > create a new experience, give it a name.
2. Game Settings > Security > turn on "Enable Studio Access to API Services" (needed for saving gold and stash).
3. In the Creator Dashboard, set the experience to Public and fill in the age/content questionnaire.

## Files
- `src/shared/Items.lua` classes, abilities, the hex spellbook boards, combos, rarities, loot tables
- `src/server/Status.lua` burn, poison, slow, stun and shock, and the combos they set off
- `src/server/Abilities.lua` what each kind of ability does
- `src/server/Main.server.lua` lobby, maze, monsters, combat, saving
- `src/client/Client.client.lua` menus, HUD, controls (PC, phone, gamepad)
- `src/server/World.lua` builds the hall (stations, tavern, library, armoury, mirror) and the dungeon mazes
- `src/server/Bots.lua` NPC adventurers, the people who work in the hall, and their conversations; `src/server/Talk.lua` holds what they say
- `src/character/Health.server.lua` turns off auto-healing (use potions)
- `default.project.json` for Rojo users; `tools/build_place.py` rebuilds the .rbxlx without Rojo
