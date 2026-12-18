# Instagram launch posts v2: scene-based, few words, in the game's blocky style.
import asyncio
src = open("keyart.py").read().replace("asyncio.run(main())", "")
exec(src)  # reuse cube/hero/skeleton/chest/torch/portal/bricks/title_text/shade

W, H = 1080, 1350

def guy(x, y, s, body, legs, skin="#f2c39a", hat=None, weapon=None, wcol="#dfe6f0", cape=None):
    S = lambda v: v * s
    g = []
    if cape:
        g.append(f'<rect x="{x+S(4)}" y="{y+S(125)}" width="{S(128)}" height="{S(190)}" fill="{cape}" stroke="#120c10" stroke-width="4"/>')
    g.append(cube(x+S(10), y+S(250), S(56), S(115), S(36), legs))
    g.append(cube(x+S(70), y+S(250), S(56), S(115), S(36), shade(legs, 0.9)))
    g.append(cube(x, y+S(120), S(136), S(135), S(40), body))
    g.append(cube(x-S(52), y+S(122), S(50), S(120), S(34), shade(body, 0.9)))
    g.append(cube(x+S(138), y+S(122), S(50), S(120), S(34), shade(body, 0.9)))
    g.append(cube(x+S(22), y+S(22), S(92), S(96), S(40), skin))
    g.append(f'<rect x="{x+S(42)}" y="{y+S(62)}" width="{S(13)}" height="{S(15)}" fill="#1a1414"/><rect x="{x+S(80)}" y="{y+S(62)}" width="{S(13)}" height="{S(15)}" fill="#1a1414"/>')
    if hat == "helm":
        g.append(cube(x+S(14), y+S(4), S(108), S(50), S(46), "#9aa2b4"))
    elif hat == "hood":
        g.append(cube(x+S(12), y+S(4), S(112), S(44), S(46), body))
    elif hat == "wizard":
        g.append(f'<polygon points="{x+S(68)},{y-S(90)} {x+S(14)},{y+S(26)} {x+S(122)},{y+S(26)}" fill="{body}" stroke="#120c10" stroke-width="4"/>')
    elif hat == "horns":
        g.append(f'<polygon points="{x+S(24)},{y+S(26)} {x+S(4)},{y-S(30)} {x+S(44)},{y+S(26)}" fill="#e8e0c8" stroke="#120c10" stroke-width="4"/><polygon points="{x+S(92)},{y+S(26)} {x+S(132)},{y-S(30)} {x+S(112)},{y+S(26)}" fill="#e8e0c8" stroke="#120c10" stroke-width="4"/>')
    elif hat == "cowboy":
        g.append(f'<rect x="{x-S(14)}" y="{y+S(14)}" width="{S(164)}" height="{S(16)}" fill="#5a3b22" stroke="#120c10" stroke-width="4"/><rect x="{x+S(22)}" y="{y-S(30)}" width="{S(92)}" height="{S(46)}" fill="#5a3b22" stroke="#120c10" stroke-width="4"/>')
    hx, hy = x+S(190), y+S(235)
    if weapon == "sword":
        g.append(f'<rect x="{hx-S(8)}" y="{hy-S(190)}" width="{S(16)}" height="{S(190)}" fill="{wcol}" stroke="#120c10" stroke-width="4"/><rect x="{hx-S(30)}" y="{hy-S(8)}" width="{S(60)}" height="{S(12)}" fill="#d9a441" stroke="#120c10" stroke-width="3"/>')
    elif weapon == "axe":
        g.append(f'<rect x="{hx-S(6)}" y="{hy-S(200)}" width="{S(12)}" height="{S(210)}" fill="#5c3d22" stroke="#120c10" stroke-width="4"/><path d="M{hx} {hy-S(200)} q{S(70)} {S(10)} {S(60)} {S(80)} q-{S(30)} -{S(20)} -{S(60)} -{S(20)} z" fill="{wcol}" stroke="#120c10" stroke-width="4"/>')
    elif weapon == "bow":
        g.append(f'<path d="M{hx-S(10)} {hy-S(160)} q{S(70)} {S(90)} 0 {S(180)}" fill="none" stroke="#7a5230" stroke-width="{S(10)}"/><line x1="{hx-S(10)}" y1="{hy-S(160)}" x2="{hx-S(10)}" y2="{hy+S(20)}" stroke="#eee" stroke-width="3"/>')
    elif weapon == "staff":
        g.append(f'<rect x="{hx-S(6)}" y="{hy-S(220)}" width="{S(12)}" height="{S(250)}" fill="#5c3d22" stroke="#120c10" stroke-width="4"/><circle cx="{hx}" cy="{hy-S(226)}" r="{S(22)}" fill="{wcol}" stroke="#120c10" stroke-width="4"/><circle cx="{hx}" cy="{hy-S(226)}" r="{S(40)}" fill="{wcol}" opacity="0.25"/>')
    elif weapon == "mace":
        g.append(f'<rect x="{hx-S(6)}" y="{hy-S(150)}" width="{S(12)}" height="{S(160)}" fill="#5c3d22" stroke="#120c10" stroke-width="4"/><circle cx="{hx}" cy="{hy-S(160)}" r="{S(26)}" fill="{wcol}" stroke="#120c10" stroke-width="4"/>')
    elif weapon == "daggers":
        g.append(f'<rect x="{hx-S(5)}" y="{hy-S(90)}" width="{S(10)}" height="{S(90)}" fill="{wcol}" stroke="#120c10" stroke-width="3"/><rect x="{x-S(32)}" y="{hy-S(90)}" width="{S(10)}" height="{S(90)}" fill="{wcol}" stroke="#120c10" stroke-width="3"/>')
    elif weapon == "book":
        g.append(cube(hx-S(26), hy-S(60), S(52), S(64), S(16), "#4a1a5a"))
        g.append(f'<circle cx="{hx}" cy="{hy-S(28)}" r="{S(10)}" fill="{wcol}"/>')
    elif weapon == "gun":
        g.append(f'<rect x="{hx-S(8)}" y="{hy-S(30)}" width="{S(16)}" height="{S(36)}" fill="#5c3d22" stroke="#120c10" stroke-width="3"/><rect x="{hx-S(8)}" y="{hy-S(30)}" width="{S(70)}" height="{S(14)}" fill="#8a8f9a" stroke="#120c10" stroke-width="3"/>')
    return "".join(g)

def label(x, y, txt, col="#f4efe2", size=34):
    return f'<text x="{x}" y="{y}" text-anchor="middle" font-family="Archivo Black" font-size="{size}" fill="{col}" stroke="#120c10" stroke-width="6" paint-order="stroke">{txt}</text>'

defs = '''<defs>
  <radialGradient id="portal" cx="50%" cy="55%" r="60%"><stop offset="0" stop-color="#f0feff"/><stop offset="0.3" stop-color="#6fdcff"/><stop offset="0.75" stop-color="#1a5f96"/><stop offset="1" stop-color="#0a1f36"/></radialGradient>
  <radialGradient id="fire" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb347" stop-opacity="0.55"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient>
  <radialGradient id="vig" cx="50%" cy="50%" r="72%"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.8"/></radialGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset="0.45" stop-color="#ffc83d"/><stop offset="1" stop-color="#c77812"/></linearGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2430"/><stop offset="1" stop-color="#120e16"/></linearGradient>
  <radialGradient id="red" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff3b2f" stop-opacity="0.5"/><stop offset="1" stop-color="#ff3b2f" stop-opacity="0"/></radialGradient>
</defs>'''

def frame(inner):
    return f'{defs}<rect width="{W}" height="{H}" fill="#17131c"/>{bricks(W, H)}<rect y="{H*0.74}" width="{W}" height="{H*0.26}" fill="url(#floor)"/>{inner}<rect width="{W}" height="{H}" fill="url(#vig)"/>'

# 1: the launch scene, nearly no text
p1 = frame(portal(540, 420, 300) + torch(120, 420) + torch(960, 420) + skeleton(740, 600, 1.15) + chest(70, 1040, 1.0) + hero(320, 560, 1.3)
           + title_text(540, 1250, 104, "VAULTBREAKERS") + label(540, 1318, "out now on roblox", "#9fe6ff", 34))
# 2: class line-up on the dungeon floor
crew = [
    ("Fighter", "#8e96a8", "#3b3f5c", "helm", "sword", "#dfe6f0", "#2a4fa0"),
    ("Rogue", "#2a2730", "#1c1a22", "hood", "daggers", "#dfe6f0", None),
    ("Ranger", "#3f6b45", "#2f4a32", "hood", "bow", "#dfe6f0", None),
    ("Wizard", "#5a3290", "#3a2260", "wizard", "staff", "#9fe6ff", None),
    ("Cleric", "#e8e0c8", "#8a7a5a", "helm", "mace", "#ffd24a", "#d9a441"),
    ("Barbarian", "#8a4a2a", "#4a2e1c", "horns", "axe", "#dfe6f0", None),
    ("Warlock", "#3a1a4a", "#24122e", "hood", "book", "#c06bff", "#2a0d35"),
]
row1, row2 = crew[:4], crew[4:]
inner = ""
for i, c in enumerate(row1):
    x = 70 + i * 250
    inner += guy(x, 250, 0.82, c[1], c[2], hat=c[3], weapon=c[4], wcol=c[5], cape=c[6]) + label(x + 56, 600, c[0], "#ffd36b", 32)
for i, c in enumerate(row2):
    x = 190 + i * 250
    inner += guy(x, 720, 0.82, c[1], c[2], hat=c[3], weapon=c[4], wcol=c[5], cape=c[6]) + label(x + 56, 1070, c[0], "#ffd36b", 32)
p2 = frame(inner + title_text(540, 175, 92, "PICK YOUR CLASS") + label(540, 1250, "which one are you?", "#f4efe2", 40))
# 3: a hunter creeping up behind a player in a dark corridor
p3 = frame('<rect width="1080" height="1350" fill="#000" opacity="0.55"/>'
           + '<circle cx="760" cy="760" r="330" fill="url(#red)"/>'
           + guy(640, 545, 1.25, "#3a2a1e", "#241a12", skin="#b9a99a", hat="cowboy", weapon="gun", wcol="#8a8f9a")
           + '<rect x="690" y="620" width="20" height="22" fill="#ff3b2f"/><rect x="738" y="620" width="20" height="22" fill="#ff3b2f"/>'
           + hero(120, 640, 1.1)
           + title_text(540, 175, 110, "BEHIND YOU.")
           + label(540, 1290, "hunters can invade your run", "#ffb0a8", 38))

def page(svg):
    return f'<html><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{svg}</svg></body></html>'

async def run():
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        pg = await b.new_page(viewport={"width": W, "height": H})
        for name, svg in [("post1_launch.jpg", p1), ("post2_classes.jpg", p2), ("post3_hunters.jpg", p3)]:
            await pg.set_content(page(svg)); await pg.wait_for_timeout(300)
            await pg.screenshot(path="posts/" + name, type="jpeg", quality=92)
        await b.close()
asyncio.run(run())
