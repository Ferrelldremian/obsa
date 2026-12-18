# Instagram launch posts (1080x1350 JPEG) built from the game art.
import asyncio, base64
from playwright.async_api import async_playwright
def b64(p): return base64.b64encode(open(p, "rb").read()).decode()
icon, thumb = b64("roblox_icon.png"), b64("roblox_thumbnail.png")
CSS = """
body{margin:0;width:1080px;height:1350px;background:radial-gradient(circle at 50% 35%,#2b2238,#0c0a12 75%);font-family:'Archivo Black';color:#f4efe2;overflow:hidden}
.t{font-size:96px;line-height:1;text-align:center;background:linear-gradient(#fff1b8,#ffc83d 45%,#c77812);-webkit-background-clip:text;color:transparent;-webkit-text-stroke:3px #2a0d05;filter:drop-shadow(0 6px 0 #3a1208)}
.s{font-size:40px;text-align:center;color:#7fe3ff;-webkit-text-stroke:1px #120c10;margin-top:18px}
.foot{position:absolute;bottom:50px;width:100%;text-align:center;font-size:36px;color:#f4efe2}
.foot b{color:#ffc83d}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin:40px 60px}
.card{background:#211e27;border:3px solid #d9a441;border-radius:22px;padding:22px 26px}
.card h3{margin:0;font-size:40px;color:#ffc83d}
.card p{margin:8px 0 0;font:600 26px 'Montserrat';color:#d8d2c4}
"""
pages = {
 "post1_launch.jpg": f"""<img src="data:image/png;base64,{icon}" style="width:860px;display:block;margin:70px auto 0;border-radius:40px;box-shadow:0 0 80px #5fd3ff55">
 <div class="s" style="font-size:52px;color:#f4efe2;margin-top:40px">NOW ON ROBLOX</div>
 <div class="s">Loot · Survive · Extract</div>
 <div class="foot">Search <b>Vaultbreakers</b> on Roblox · link in bio</div>""",
 "post2_classes.jpg": """<div class="t" style="margin-top:70px">7 CLASSES</div><div class="s">35 abilities · build your loadout</div>
 <div class="grid">
 <div class="card"><h3>Fighter</h3><p>Sword, axe or mace. Whirlwind & War Cry.</p></div>
 <div class="card"><h3>Rogue</h3><p>Daggers. Vanish, Backstab, Fan of Knives.</p></div>
 <div class="card"><h3>Ranger</h3><p>Bow or crossbow. Traps & Rain of Arrows.</p></div>
 <div class="card"><h3>Wizard</h3><p>Fireball, Frost Nova, Blink, Meteor.</p></div>
 <div class="card"><h3>Cleric</h3><p>Heals and shields the whole party.</p></div>
 <div class="card"><h3>Barbarian</h3><p>Rage, Leap, Ground Slam.</p></div>
 <div class="card" style="grid-column:1/3;text-align:center"><h3>Warlock</h3><p>Drain Life, Curse, Doom.</p></div>
 </div><div class="foot">Which class are you? 👇</div>""",
 "post3_hunters.jpg": """<div class="t" style="margin-top:90px;background:linear-gradient(#ffd0c8,#ff5a4a 50%,#9a1408);-webkit-background-clip:text">YOU ARE<br>BEING HUNTED</div>
 <div class="s" style="color:#ffb0a8">Hunters can invade your campaign run</div>
 <div class="grid" style="grid-template-columns:1fr;margin-top:50px">
 <div class="card" style="border-color:#ff5a4a"><h3 style="color:#ff7a6a">Gunslinger</h3><p>Revolver · X-Ray Eye · Smoke Bomb</p></div>
 <div class="card" style="border-color:#ff5a4a"><h3 style="color:#ff7a6a">Doppelganger</h3><p>Disguises as a monster · Mimic Strike</p></div>
 <div class="card" style="border-color:#ff5a4a"><h3 style="color:#ff7a6a">Reaper</h3><p>Scythe · Soul Sight · Reap</p></div>
 </div><div class="foot">Hunt or be hunted · <b>Vaultbreakers</b> on Roblox</div>""",
}
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1080, "height": 1350})
        for name, html in pages.items():
            await pg.set_content(f"<html><head><style>{CSS}</style></head><body>{html}</body></html>"); await pg.wait_for_timeout(300)
            await pg.screenshot(path="posts/" + name, type="jpeg", quality=92)
        await b.close()
asyncio.run(main())
