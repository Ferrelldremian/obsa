# Renders every cover in covers.html to games/covers/<id>.webp
# python3 tools/covers/make.py snake,pong   (only those). Without names it draws all of them, and that would undo covers made from the games themselves (flappy, runner)
import io, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, "../../games/covers"); os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None); pg = b.new_page(viewport={"width": 1920, "height": 2400})
    pg.on("pageerror", lambda e: print("ERROR", e)); pg.goto("file://" + os.path.join(here, "covers.html"))
    for i in (sys.argv[1].split(",") if len(sys.argv) > 1 else pg.evaluate("IDS")):
        Image.open(io.BytesIO(pg.locator("#c_" + i).screenshot())).convert("RGB").save(os.path.join(out, i + ".webp"), quality=86, method=6)
    pg.screenshot(path="/tmp/covers.png", full_page=True); b.close()
