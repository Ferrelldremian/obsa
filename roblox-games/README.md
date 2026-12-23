# Roblox games (code on GitHub)

Each folder is one Roblox experience, exported from Studio on 20 Dec 2026:

| Folder | Game | Scripts |
|---|---|---|
| `dig-to-the-vault/` | ⛏️ Dig to the Vault | 4 |
| `battles/` | Battles | 60 |
| `fds-game/` | FD's Game (the public sandbox) | 1191 |
| `magnet-for-robots/` | 🧲 Magnet for Robots (private, see its README) | 6 |
| `bluff-tavern/` | 🎲 Bluff Tavern (new, not published yet; see its README) | 3 |
| `skyhook/` | Skyhook spy missions (publishes by its own workflow). `Skyhook.rbxlx` opens in Studio | 7 |

Vaultbreakers lives separately in `roblox/`.

## How it works
- `place.rbxl` is the whole game as Studio saved it (map, parts, UI, terrain).
- `scripts/` holds every script as a plain file, in the same folders as Studio's Explorer.
  `.server.lua` = Script, `.client.lua` = LocalScript, `.lua` = ModuleScript.
- `scripts.json` links each file to its script inside `place.rbxl`.

Edit any file in `scripts/` and push to `main`. The **Publish other Roblox games** action
rebuilds `place.rbxl` with your edited code and publishes it, so no PC is needed.
You can also run it by hand from the Actions tab and pick a game.

## Important
Publishing replaces the live game with `place.rbxl` + these scripts. If you change the
**map or parts in Studio**, export the game again first (File > Download a Copy, then run
`python3 roblox-games/tools/rbxl_scripts.py extract roblox-games/<game>` after copying it
in as `place.rbxl`), otherwise the next publish undoes your Studio changes.

New scripts can't be added from GitHub yet, only existing ones edited. Add a new script
in Studio, then export again.

## Tools
`tools/rbxl_scripts.py extract <game>` splits scripts out of `place.rbxl`.
`tools/rbxl_scripts.py build <game>` puts them back into `build/game.rbxl`.
Needs `pip install lz4 zstandard`.
