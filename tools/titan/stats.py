# Collects public numbers about DREX's Roblox games for Titan. Writes stats.json. No key needed: this is what anyone sees on the game page.
import json, sys, time, urllib.request
GAMES = [("Dig to the Vault", "107112033949597"), ("Vaultbreakers", "98578764390774"), ("Battles", "99513036756871"), ("FD's Game", "91559309335714")]
def get(url):
    for n in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "DREX-Titan/1.0"}), timeout=20) as r: return json.load(r)
        except Exception as e:
            if n == 3: raise
            time.sleep(3 * (n + 1))
uni = {name: str(get(f"https://apis.roblox.com/universes/v1/places/{place}/universe")["universeId"]) for name, place in GAMES}
ids = ",".join(uni.values())
info = {str(g["id"]): g for g in get(f"https://games.roblox.com/v1/games?universeIds={ids}")["data"]}
votes = {str(v["id"]): v for v in get(f"https://games.roblox.com/v1/games/votes?universeIds={ids}")["data"]}
out = [{"name": n, "visits": info[u]["visits"], "playing": info[u]["playing"], "favorites": info[u].get("favoritedCount", 0), "updated": info[u]["updated"],
        "up": votes.get(u, {}).get("upVotes", 0), "down": votes.get(u, {}).get("downVotes", 0)} for n, u in uni.items() if u in info]
if not out: sys.exit("no games came back")
json.dump({"at": int(time.time() * 1000), "games": out}, open(sys.argv[1], "w"), indent=1); print(json.dumps(out, indent=1))
