#!/usr/bin/env python3
"""Makes versions.json (every version of DREX, newest first) and a picture of each in pics/versions/.
Run it from the repo with its whole history:  python3 tools/versions/build.py
The number of a version is the "drex-vNN" in its sw.js. Before that file existed, each change to the page is "pre 1", "pre 2", ...
Pictures already made are kept. They're of the app signed out, with no internet, so nobody's posts or messages are in them."""
import http.server, io, json, os, re, shutil, subprocess, threading, functools
from PIL import Image
from playwright.sync_api import sync_playwright
REF = os.environ.get("REF", "origin/main"); W = "/tmp/drex-versions"
git = lambda *a, **k: subprocess.run(["git", *a], capture_output=True, text=True, check=False, **k).stdout
nums, pre = {}, []
SKIP = re.compile(r"^(Posted |Merge|Publish|App version)", re.I); page = None
for line in git("log", REF, "--date-order", "--reverse", "--format=%H\t%cI\t%s").splitlines():
    sha, at, what = line.split("\t", 2); m = re.search(r'CACHE = "drex-v(\d+)"', git("show", sha + ":sw.js"))
    clean = re.sub(r"\s*[;(]?\s*\(?v\d{2,3}\)?\s*$", "", what).strip()
    if m:
        x = nums.setdefault(int(m[1]), dict(v=int(m[1]), sha=sha, at=at, what=""))
        x["sha"] = sha   # the last state of that version
        if not SKIP.match(what) and not x["what"]: x["what"], x["at"] = clean, at
    elif not nums:
        now = git("rev-parse", sha + ":index.html").strip()
        if re.fullmatch(r"[0-9a-f]{40}", now) and now != page: page = now; pre.append(dict(v=f"pre {len(pre) + 1}", sha=sha, at=at, what=clean, files=["index.html"]))
for x in nums.values(): x["what"] = x["what"] or "Small update"
if 24 in nums: nums[24]["what"] = "Add the Hashtag app"   # everyone can read this list, so don't explain that app here
allv = [nums[k] for k in sorted(nums, reverse=True)] + pre[::-1]
os.makedirs("pics/versions", exist_ok=True); shutil.rmtree(W, ignore_errors=True); git("worktree", "prune"); git("worktree", "add", "--detach", W, REF)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
class Srv(http.server.ThreadingHTTPServer):
    def handle_error(self, *a): pass   # a page closing early is fine
srv = Srv(("127.0.0.1", 8799), functools.partial(Quiet, directory=W)); threading.Thread(target=srv.serve_forever, daemon=True).start()
HOME = json.dumps(["drex", "wolfx", "titan", "arcade", "maps", "roblox", "web", "contacts", "msg", "cam", "goal", "gear"])
with sync_playwright() as p:
    b = p.chromium.launch()
    for x in allv:
        f = "pics/versions/" + str(x["v"]).replace(" ", "") + ".webp"
        if not os.path.exists(f):
            git("-C", W, "checkout", "-q", "-f", x["sha"])
            c = b.new_context(viewport=dict(width=390, height=780), device_scale_factor=1, is_mobile=True, has_touch=True, service_workers="block")
            c.route("**/*", lambda r: r.continue_() if "127.0.0.1:8799" in r.request.url else r.abort())
            c.add_init_script(f"try{{localStorage['drex-home-apps']=JSON.stringify({HOME});localStorage['drex-titan-over']='false'}}catch(e){{}};document.addEventListener('DOMContentLoaded',()=>{{const s=document.createElement('style');s.textContent='#gate{{display:none!important}}';document.head.appendChild(s)}})")
            g = c.new_page()
            try:
                g.goto("http://127.0.0.1:8799/index.html", wait_until="domcontentloaded", timeout=15000); g.wait_for_timeout(1600)
                Image.open(io.BytesIO(g.screenshot())).convert("RGB").resize((240, 480), Image.LANCZOS).save(f, quality=62, method=6)
            except Exception as e: print("no picture for", x["v"], str(e)[:80])
            c.close()
        if os.path.exists(f): x["pic"] = f
    b.close()
git("worktree", "remove", "--force", W)
json.dump(allv, open("versions.json", "w"), ensure_ascii=False, indent=0)
print(len(allv), "versions,", len(pre), "before numbers,", sum("pic" in x for x in allv), "pictures")
