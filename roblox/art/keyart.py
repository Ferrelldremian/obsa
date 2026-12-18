# Roblox-style key art: blocky hero, skeleton, treasure, dungeon portal. Rendered with Chromium.
import asyncio, random, math
from playwright.async_api import async_playwright
random.seed(11)

def shade(hexc, f):
    c = [int(hexc[i:i+2], 16) for i in (1, 3, 5)]
    c = [max(0, min(255, int(v * f))) for v in c]
    return "#%02x%02x%02x" % tuple(c)

def cube(x, y, w, h, d, col, stroke="#120c10"):
    # front face at (x,y,w,h); depth d goes up-right
    dx, dy = d * 0.6, -d * 0.45
    top = f'<polygon points="{x},{y} {x+dx},{y+dy} {x+w+dx},{y+dy} {x+w},{y}" fill="{shade(col,1.25)}" stroke="{stroke}" stroke-width="4" stroke-linejoin="round"/>'
    side = f'<polygon points="{x+w},{y} {x+w+dx},{y+dy} {x+w+dx},{y+h+dy} {x+w},{y+h}" fill="{shade(col,0.7)}" stroke="{stroke}" stroke-width="4" stroke-linejoin="round"/>'
    front = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{col}" stroke="{stroke}" stroke-width="4" stroke-linejoin="round"/>'
    return top + side + front

def bricks(w, h, bw=96, bh=48):
    out = []
    for row in range(int(h / bh) + 1):
        off = (bw / 2) if row % 2 else 0
        for i in range(-1, int(w / bw) + 2):
            v = random.uniform(0.75, 1.1)
            out.append(f'<rect x="{i*bw+off:.0f}" y="{row*bh}" width="{bw-5}" height="{bh-5}" rx="4" fill="{shade("#3a3344", v)}"/>')
    return "".join(out)

def hero(x, y, s=1.0):
    g = []
    S = lambda v: v * s
    # legs
    g.append(cube(x+S(10), y+S(250), S(56), S(120), S(40), "#3b3f5c"))
    g.append(cube(x+S(70), y+S(250), S(56), S(120), S(40), "#343852"))
    # boots
    g.append(cube(x+S(6), y+S(345), S(64), S(30), S(42), "#4a2e1c"))
    g.append(cube(x+S(68), y+S(345), S(64), S(30), S(42), "#4a2e1c"))
    # torso armour
    g.append(cube(x, y+S(120), S(136), S(135), S(46), "#8e96a8"))
    g.append(f'<rect x="{x+S(20)}" y="{y+S(140)}" width="{S(96)}" height="{S(18)}" fill="#d9a441" stroke="#120c10" stroke-width="3"/>')
    g.append(f'<rect x="{x+S(58)}" y="{y+S(158)}" width="{S(20)}" height="{S(90)}" fill="#7a1f26" stroke="#120c10" stroke-width="3"/>')
    # left arm (down)
    g.append(cube(x-S(58), y+S(122), S(56), S(126), S(40), "#7d8597"))
    # head with helmet
    g.append(cube(x+S(22), y+S(20), S(92), S(98), S(46), "#f2c39a"))
    g.append(cube(x+S(14), y+S(2), S(108), S(52), S(50), "#9aa2b4"))
    g.append(f'<rect x="{x+S(22)}" y="{y+S(52)}" width="{S(92)}" height="{S(12)}" fill="#5c6274" stroke="#120c10" stroke-width="3"/>')
    # face
    g.append(f'<rect x="{x+S(42)}" y="{y+S(74)}" width="{S(14)}" height="{S(16)}" fill="#1a1414"/><rect x="{x+S(82)}" y="{y+S(74)}" width="{S(14)}" height="{S(16)}" fill="#1a1414"/>')
    g.append(f'<path d="M{x+S(52)} {y+S(100)} Q{x+S(69)} {y+S(110)} {x+S(88)} {y+S(100)}" stroke="#1a1414" stroke-width="{S(5)}" fill="none" stroke-linecap="round"/>')
    # right arm raised with sword
    g.append(f'<g transform="rotate(-150 {x+S(162)} {y+S(132)})">{cube(x+S(136), y+S(122), S(56), S(126), S(40), "#7d8597")}</g>')
    sx, sy = x+S(205), y-S(60)
    g.append(f'<g transform="rotate(18 {sx} {sy+S(120)})">'
             f'<rect x="{sx-S(14)}" y="{sy-S(300)}" width="{S(28)}" height="{S(330)}" fill="#dfe6f0" stroke="#120c10" stroke-width="5"/>'
             f'<rect x="{sx-S(3)}" y="{sy-S(290)}" width="{S(6)}" height="{S(300)}" fill="#7fe3ff"/>'
             f'<rect x="{sx-S(52)}" y="{sy+S(30)}" width="{S(104)}" height="{S(22)}" fill="#d9a441" stroke="#120c10" stroke-width="5"/>'
             f'<rect x="{sx-S(11)}" y="{sy+S(52)}" width="{S(22)}" height="{S(60)}" fill="#5c3d22" stroke="#120c10" stroke-width="5"/></g>')
    return "".join(g)

def skeleton(x, y, s=1.0):
    S = lambda v: v * s
    bone = "#e4dcc4"
    g = []
    g.append(cube(x+S(18), y+S(240), S(34), S(120), S(26), bone))
    g.append(cube(x+S(70), y+S(240), S(34), S(120), S(26), bone))
    g.append(cube(x+S(10), y+S(118), S(104), S(126), S(36), "#2a2430"))
    for i in range(4):
        g.append(f'<rect x="{x+S(20)}" y="{y+S(134+i*26)}" width="{S(84)}" height="{S(12)}" fill="{bone}" stroke="#120c10" stroke-width="3"/>')
    g.append(cube(x-S(30), y+S(122), S(34), S(120), S(26), bone))
    g.append(cube(x+S(118), y+S(122), S(34), S(120), S(26), bone))
    g.append(cube(x+S(14), y+S(10), S(96), S(96), S(40), bone))
    g.append(f'<rect x="{x+S(30)}" y="{y+S(40)}" width="{S(24)}" height="{S(24)}" fill="#120c10"/><rect x="{x+S(70)}" y="{y+S(40)}" width="{S(24)}" height="{S(24)}" fill="#120c10"/>')
    g.append(f'<rect x="{x+S(35)}" y="{y+S(45)}" width="{S(14)}" height="{S(14)}" fill="#ff3b2f"/><rect x="{x+S(75)}" y="{y+S(45)}" width="{S(14)}" height="{S(14)}" fill="#ff3b2f"/>')
    g.append(f'<circle cx="{x+S(42)}" cy="{y+S(52)}" r="{S(26)}" fill="#ff3b2f" opacity="0.25"/><circle cx="{x+S(82)}" cy="{y+S(52)}" r="{S(26)}" fill="#ff3b2f" opacity="0.25"/>')
    for i in range(4):
        g.append(f'<rect x="{x+S(34+i*16)}" y="{y+S(84)}" width="{S(10)}" height="{S(14)}" fill="#120c10"/>')
    return "".join(g)

def chest(x, y, s=1.0):
    S = lambda v: v * s
    g = [f'<ellipse cx="{x+S(110)}" cy="{y+S(40)}" rx="{S(170)}" ry="{S(110)}" fill="#ffcf4d" opacity="0.22"/>']
    for i in range(14):
        cx, cy = x+S(random.uniform(20, 190)), y+S(random.uniform(-30, 30))
        g.append(f'<ellipse cx="{cx:.0f}" cy="{cy:.0f}" rx="{S(16)}" ry="{S(10)}" fill="#ffd24a" stroke="#8a5a10" stroke-width="3"/>')
    g.append(cube(x, y+S(20), S(200), S(100), S(70), "#8a5a2b"))
    g.append(f'<rect x="{x}" y="{y+S(40)}" width="{S(200)}" height="{S(16)}" fill="#d9a441" stroke="#120c10" stroke-width="3"/>')
    g.append(f'<rect x="{x+S(88)}" y="{y+S(50)}" width="{S(26)}" height="{S(32)}" fill="#d9a441" stroke="#120c10" stroke-width="3"/>')
    g.append(f'<polygon points="{x+S(-6)},{y+S(20)} {x+S(30)},{y+S(-80)} {x+S(240)},{y+S(-80)} {x+S(204)},{y+S(20)}" fill="#6e4421" stroke="#120c10" stroke-width="4"/>')
    for i in range(6):
        g.append(f'<circle cx="{x+S(40+i*26)}" cy="{y+S(10 - (i%2)*8)}" r="{S(13)}" fill="#ffd24a" stroke="#8a5a10" stroke-width="3"/>')
    g.append(f'<polygon points="{x+S(120)},{y+S(-14)} {x+S(136)},{y+S(-40)} {x+S(152)},{y+S(-14)} {x+S(136)},{y+S(6)}" fill="#be6eff" stroke="#120c10" stroke-width="3"/>')
    return "".join(g)

def torch(x, y):
    return (f'<circle cx="{x}" cy="{y-30}" r="110" fill="url(#fire)"/>'
            f'<rect x="{x-10}" y="{y}" width="20" height="70" fill="#4a2e1c" stroke="#120c10" stroke-width="4"/>'
            f'<path d="M{x-22} {y} Q{x} {y-90} {x+22} {y} Z" fill="#ff8a1f"/><path d="M{x-11} {y} Q{x} {y-50} {x+11} {y} Z" fill="#ffe27a"/>')

def scene(w, h, title, sub, layout):
    defs = '''<defs>
      <radialGradient id="portal" cx="50%" cy="55%" r="60%"><stop offset="0" stop-color="#f0feff"/><stop offset="0.3" stop-color="#6fdcff"/><stop offset="0.75" stop-color="#1a5f96"/><stop offset="1" stop-color="#0a1f36"/></radialGradient>
      <radialGradient id="fire" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb347" stop-opacity="0.55"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient>
      <radialGradient id="vig" cx="50%" cy="50%" r="72%"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.75"/></radialGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset="0.45" stop-color="#ffc83d"/><stop offset="1" stop-color="#c77812"/></linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2430"/><stop offset="1" stop-color="#120e16"/></linearGradient>
    </defs>'''
    return f'''{defs}<rect width="{w}" height="{h}" fill="#17131c"/>{bricks(w, h)}
      <rect y="{h*0.78}" width="{w}" height="{h*0.22}" fill="url(#floor)"/>{layout}
      <rect width="{w}" height="{h}" fill="url(#vig)"/>{title}{sub}'''

def title_text(x, y, size, txt, anchor="middle"):
    layers = []
    for i in range(10, 0, -2):
        layers.append(f'<text x="{x+i*0.5}" y="{y+i}" text-anchor="{anchor}" font-family="Archivo Black" font-size="{size}" fill="#3a1208">{txt}</text>')
    layers.append(f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="Archivo Black" font-size="{size}" fill="url(#gold)" stroke="#2a0d05" stroke-width="{size*0.06:.1f}" paint-order="stroke">{txt}</text>')
    return "".join(layers)

def portal(cx, cy, r):
    return (f'<path d="M{cx-r} {cy+r*1.4} L{cx-r} {cy} A{r} {r} 0 0 1 {cx+r} {cy} L{cx+r} {cy+r*1.4} Z" fill="#2c2534" stroke="#120c10" stroke-width="10"/>'
            f'<path d="M{cx-r*0.78} {cy+r*1.4} L{cx-r*0.78} {cy} A{r*0.78} {r*0.78} 0 0 1 {cx+r*0.78} {cy} L{cx+r*0.78} {cy+r*1.4} Z" fill="url(#portal)"/>'
            f'<circle cx="{cx}" cy="{cy+r*0.3}" r="{r*1.6}" fill="#5fd3ff" opacity="0.10"/>')

icon_layout = portal(512, 330, 250) + torch(130, 330) + torch(894, 330) + skeleton(690, 360, 1.0) + chest(70, 800, 0.95) + hero(330, 330, 1.12)
icon = scene(1024, 1024, title_text(512, 985, 98, "VAULTBREAKERS"), "", icon_layout)
insta_layout = portal(512, 330, 250) + torch(130, 330) + torch(894, 330) + skeleton(690, 420, 1.0) + chest(70, 830, 0.95) + hero(330, 370, 1.12)
insta = scene(1024, 1024, "", "", insta_layout)
thumb_layout = portal(560, 360, 300) + torch(150, 380) + torch(980, 380) + skeleton(820, 500, 1.15) + chest(110, 860, 1.0) + hero(360, 470, 1.25)
thumb = scene(1920, 1080, title_text(1460, 440, 122, "VAULT") + title_text(1460, 590, 122, "BREAKERS"),
              '<text x="1460" y="690" text-anchor="middle" font-family="Archivo Black" font-size="46" fill="#f4efe2" stroke="#120c10" stroke-width="5" paint-order="stroke">LOOT · SURVIVE · EXTRACT</text>'
              '<text x="1460" y="760" text-anchor="middle" font-family="Archivo Black" font-size="28" fill="#7fe3ff" stroke="#120c10" stroke-width="4" paint-order="stroke">3 DUNGEONS · BOSSES · STORY MODE · PVP</text>',
              thumb_layout)

def page(svg, w, h):
    return f'<html><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{svg}</svg></body></html>'

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1024, "height": 1024})
        for name, svg in [("roblox_icon.png", icon), ("instagram_profile.png", insta)]:
            await pg.set_content(page(svg, 1024, 1024)); await pg.wait_for_timeout(300)
            await pg.screenshot(path=name)
        await pg.set_viewport_size({"width": 1920, "height": 1080})
        await pg.set_content(page(thumb, 1920, 1080)); await pg.wait_for_timeout(300)
        await pg.screenshot(path="roblox_thumbnail.png")
        await b.close()
asyncio.run(main())
