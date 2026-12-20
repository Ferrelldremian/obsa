# 🎲 Bluff Tavern (new Roblox game)

A cosy tavern with four dice tables. Sit down, and everyone at the table rolls 5 hidden dice.
Take turns betting how many of a number are on the **whole table**, raise the bet, or call **LIAR!**
Caught lying or wrong call = lose a die. **SPOT ON** (exactly right) wins a die back. Ones are wild.
Last one with dice wins the table (+1 Win, +30 Coins, saved).

Empty chairs fill with tavern regulars after an 8 second countdown, so it plays fine solo.
Each regular has a **tell** that players can learn to read:

| Bot | Habit |
|---|---|
| Patrick | thinks for ages before a bluff, answers fast when honest |
| Nova | talks big ("Easy.", "Trust me.") when bluffing |
| Ghost | bluffs mostly on sixes |
| Rex | says "Hmm..." before a bluff |
| Mira | almost never bluffs, calls LIAR a lot |

Same rules as **Bluff Dice** in the DREX app.

## Put it on Roblox (one time, needs your PC)
1. Open `BluffTavern.rbxlx` in Roblox Studio (File > Open from File).
2. Press Play to try it (sit at a table).
3. File > Publish to Roblox > **New experience**, name it "Bluff Tavern".
4. Game Settings > Security > turn on **Enable Studio Access to API Services** (saves Wins and Coins).
5. Tell Claude the new place ID. It gets added to the "Publish other Roblox games" action, so
   later changes go live from GitHub like your other games.

## Files
- `src/shared/Rules.lua` the rules and the bots' thinking (pure Lua)
- `src/server/Main.server.lua` builds the tavern, runs the tables, bots, saving
- `src/client/Client.client.lua` the table screen (dice, bet picker, BID / LIAR! / SPOT ON)
- `tools/build.py` rebuilds `BluffTavern.rbxlx` from `src/`
- `tools/test_rules.py` plays 2,000 bot-only games to check the rules (`pip install lupa`)
