# Collects public numbers about DREX's Roblox games for Titan. Writes stats.json, and history.json with one line a day (visits of each game, Instagram followers) for the Dashboard app. No key needed: this is what anyone sees on the game page.
# python3 stats.py <stats.json> <history.json: the old one, updated in place> <insta.json>
import datetime, json, os, sys, time, urllib.request
GAMES = [("Magnet for Robots", "87002703389836"), ("Skyhook", "124758117988603"), ("Dig to the Vault", "107112033949597"), ("Vaultbreakers", "98578764390774"), ("Battles", "99513036756871"), ("FD's Game", "91559309335714"), ("Shhh! Sleeping Giant", "116234600808354"), ("Boss for a Day", "70901839166447"), ("One More Floor", "106159369400273"), ("Cats vs Dogs 1v1", "16836275959"), ("Last Slice", "95426597060000"), ("Kitchen Defence", "105768732432349"), ("Monster Hotel", "92231816738350"), ("Colour Clash", "112663798052330"), ("Storm Train", "124725146404734"), ("My Pet Black Hole", "122481930889179"), ("Look Busy!", "90417317567944"), ("Rocket Toilet", "73634100090713"), ("Wall Panic!", "108203283874571"), ("Don't Drop the Cake", "77486284544470")]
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
place = dict(GAMES)
out = [{"name": n, "place": place[n], "visits": info[u]["visits"], "playing": info[u]["playing"], "favorites": info[u].get("favoritedCount", 0), "updated": info[u]["updated"],
        "up": votes.get(u, {}).get("upVotes", 0), "down": votes.get(u, {}).get("downVotes", 0)} for n, u in uni.items() if u in info]
if not out: sys.exit("no games came back")
json.dump({"at": int(time.time() * 1000), "games": out}, open(sys.argv[1], "w"), indent=1); print(json.dumps(out, indent=1))

if len(sys.argv) > 3:
    old = json.load(open(sys.argv[2])) if os.path.getsize(sys.argv[2]) else {}
    today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).strftime("%Y-%m-%d")   # Malaysia's day
    line = {"d": today, "g": {g["name"]: g["visits"] for g in out}, "ig": {a["name"]: a["followers"] for a in json.load(open(sys.argv[3]))["accounts"]}}
    days = [x for x in old.get("days", []) if x["d"] != today] + [line]
    json.dump({"days": days[-400:]}, open(sys.argv[2], "w"), indent=0)
