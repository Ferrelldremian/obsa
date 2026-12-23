"""Uploads files from roblox-games/skyhook/art to the owner's Roblox account and prints their ids. Runs on GitHub, which holds the key.
   python3 upload.py NAME ...    NAME is a file in art/. A file already in art/ids.json is skipped."""
import json, os, sys, time, urllib.request, urllib.error, uuid
A = os.path.dirname(os.path.abspath(__file__)) + "/../art/"; KEY = os.environ["ROBLOX_API_KEY"]
def call(url, data=None, head={}, key=True):
    r = urllib.request.Request(url, data=data, headers={**({"x-api-key": KEY} if key else {}), **head})
    try: return json.load(urllib.request.urlopen(r, timeout=120))
    except urllib.error.HTTPError as e: print("HTTP", e.code, e.read()[:600].decode("utf8", "replace")); return None
u = call("https://users.roblox.com/v1/usernames/users", json.dumps({"usernames": ["Drexsterdreboy"], "excludeBannedUsers": False}).encode(), {"Content-Type": "application/json"}, False); uid = str(u["data"][0]["id"]); print("owner", uid)
ids = json.load(open(A + "ids.json")) if os.path.exists(A + "ids.json") else {}; bad = 0
KIND = {"glb": ("Model", "model/gltf-binary"), "ogg": ("Audio", "audio/ogg"), "mp3": ("Audio", "audio/mpeg"), "png": ("Image", "image/png")}
for n in sys.argv[1:]:
    if n in ids: print("have", n, ids[n]); continue
    ty, ct = KIND[n.rsplit(".", 1)[1]]; b = uuid.uuid4().hex; req = {"assetType": ty, "displayName": "Skyhook " + n.rsplit(".", 1)[0], "description": "Made for Skyhook", "creationContext": {"creator": {"userId": uid}}}
    body = (f'--{b}\r\nContent-Disposition: form-data; name="request"\r\nContent-Type: application/json\r\n\r\n{json.dumps(req)}\r\n--{b}\r\nContent-Disposition: form-data; name="fileContent"; filename="{n}"\r\nContent-Type: {ct}\r\n\r\n').encode() + open(A + n, "rb").read() + f"\r\n--{b}--\r\n".encode()
    r = call("https://apis.roblox.com/assets/v1/assets", body, {"Content-Type": "multipart/form-data; boundary=" + b})
    if not r: bad = 1; break
    op = r.get("path") or "operations/" + r.get("operationId", "")
    for i in range(60):
        if r.get("done"): break
        time.sleep(3); r = call("https://apis.roblox.com/assets/v1/" + op) or {}
    print("RESULT", n, json.dumps(r.get("response") or r)); bad |= not r.get("response")
sys.exit(bad)
