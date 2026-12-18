# "Behind you." hunter post, v3: bigger, more detailed hunter looming over an unaware knight.
import asyncio
src = open("posts2.py").read()
src = src[:src.index("async def run():")]
exec(src)

def gunslinger(x, y, s):
    S = lambda v: v * s
    coat, coatD, skin = "#3b2a1e", "#2a1d14", "#b9a99a"
    g = []
    # long coat tails behind the legs
    g.append(f'<polygon points="{x-S(10)},{y+S(240)} {x+S(146)},{y+S(240)} {x+S(170)},{y+S(400)} {x-S(34)},{y+S(400)}" fill="{coatD}" stroke="#120c10" stroke-width="5"/>')
    g.append(cube(x+S(12), y+S(250), S(54), S(140), S(36), "#1e1a18"))
    g.append(cube(x+S(70), y+S(250), S(54), S(140), S(36), "#191513"))
    g.append(cube(x+S(6), y+S(372), S(64), S(28), S(38), "#2a1a10"))
    g.append(cube(x+S(68), y+S(372), S(64), S(28), S(38), "#2a1a10"))
    g.append(cube(x, y+S(118), S(136), S(140), S(40), coat))
    # belt with bullets and a holster
    g.append(f'<rect x="{x}" y="{y+S(214)}" width="{S(136)}" height="{S(16)}" fill="#5a3b22" stroke="#120c10" stroke-width="3"/>')
    for i in range(7):
        g.append(f'<rect x="{x+S(10+i*17)}" y="{y+S(208)}" width="{S(8)}" height="{S(14)}" fill="#d9a441" stroke="#120c10" stroke-width="2"/>')
    g.append(f'<rect x="{x+S(56)}" y="{y+S(212)}" width="{S(22)}" height="{S(20)}" fill="#c9a24a" stroke="#120c10" stroke-width="3"/>')
    # left arm hanging, right arm raised forward holding the revolver
    g.append(cube(x+S(138), y+S(122), S(50), S(125), S(34), coatD))
    # right arm stretched out toward the knight, hand gripping the revolver
    px, py = x - S(26), y + S(132)                     # shoulder
    hx, hy = px - S(118), py                           # hand
    aim = 6                                            # tilt down a little, at the knight's head
    arm = cube(x - S(52), y + S(122), S(50), S(125), S(34), coatD)
    gun = (
        f'<rect x="{hx-S(110)}" y="{hy-S(16)}" width="{S(110)}" height="{S(20)}" fill="#8a8f9a" stroke="#120c10" stroke-width="4"/>'      # barrel
        f'<rect x="{hx-S(110)}" y="{hy-S(24)}" width="{S(8)}" height="{S(10)}" fill="#c8ccd4" stroke="#120c10" stroke-width="2"/>'       # front sight
        f'<circle cx="{hx-S(22)}" cy="{hy-S(4)}" r="{S(19)}" fill="#6a6f7a" stroke="#120c10" stroke-width="4"/>'                          # cylinder
        f'<rect x="{hx-S(8)}" y="{hy-S(14)}" width="{S(26)}" height="{S(52)}" rx="{S(5)}" fill="#5c3d22" stroke="#120c10" stroke-width="4" transform="rotate(-18 {hx} {hy})"/>'  # grip in the hand
        f'<path d="M{hx-S(14)} {hy+S(6)} q{S(-6)} {S(18)} {S(8)} {S(20)}" fill="none" stroke="#120c10" stroke-width="{S(4)}"/>'            # trigger guard
        f'<rect x="{hx-S(14)}" y="{hy-S(18)}" width="{S(30)}" height="{S(34)}" fill="{skin}" stroke="#120c10" stroke-width="4"/>'         # fist
        f'<rect x="{hx-S(36)}" y="{hy-S(32)}" width="{S(10)}" height="{S(12)}" fill="#4a4f5a" stroke="#120c10" stroke-width="2"/>'        # cocked hammer
    )
    g.append(f'<g transform="rotate({aim} {px} {py})"><g transform="rotate(90 {px} {py})">{arm}</g>{gun}</g>')
    # head: pale face, dark bandana, glowing eyes, wide hat
    g.append(cube(x+S(22), y+S(22), S(92), S(96), S(40), skin))
    g.append(f'<polygon points="{x+S(22)},{y+S(80)} {x+S(114)},{y+S(80)} {x+S(114)},{y+S(118)} {x+S(68)},{y+S(126)} {x+S(22)},{y+S(118)}" fill="#6a1418" stroke="#120c10" stroke-width="4"/>')
    for ex in (40, 80):
        g.append(f'<circle cx="{x+S(ex+8)}" cy="{y+S(60)}" r="{S(26)}" fill="#ff2a1f" opacity="0.35"/>')
        g.append(f'<rect x="{x+S(ex)}" y="{y+S(52)}" width="{S(16)}" height="{S(14)}" fill="#ff3b2f"/>')
    g.append(f'<rect x="{x-S(26)}" y="{y+S(14)}" width="{S(188)}" height="{S(18)}" rx="{S(6)}" fill="#4a3220" stroke="#120c10" stroke-width="5"/>')
    g.append(cube(x+S(20), y-S(36), S(96), S(52), S(40), "#4a3220"))
    g.append(f'<rect x="{x+S(20)}" y="{y+S(4)}" width="{S(96)}" height="{S(10)}" fill="#7a1418"/>')
    return "".join(g)

def scatter():
    g = []
    random.seed(4)
    for _ in range(10):
        x, y = random.uniform(40, 1040), random.uniform(1040, 1300)
        g.append(f'<rect x="{x:.0f}" y="{y:.0f}" width="{random.uniform(30, 70):.0f}" height="12" rx="6" fill="#d8d0b8" opacity="0.8" transform="rotate({random.uniform(-40, 40):.0f} {x:.0f} {y:.0f})"/>')
    for _ in range(8):
        x, y = random.uniform(60, 700), random.uniform(1080, 1280)
        g.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="16" ry="10" fill="#ffd24a" stroke="#8a5a10" stroke-width="3"/>')
    return "".join(g)

scene = (frame(
    '<rect width="1080" height="1350" fill="#000" opacity="0.45"/>'
    + portal(330, 470, 210)                       # escape portal far behind the knight
    + torch(80, 470)
    + '<ellipse cx="300" cy="1010" rx="300" ry="60" fill="#5fd3ff" opacity="0.10"/>'
    + hero(130, 600, 0.95)                        # the knight, unaware
    + scatter()
    + '<circle cx="820" cy="640" r="420" fill="url(#red)"/>'
    + '<rect y="1000" width="1080" height="350" fill="#000" opacity="0.25"/>'
    + gunslinger(700, 420, 1.55)                  # the hunter looming in the foreground
)
    + title_text(540, 165, 118, "BEHIND YOU.")
    + label(540, 1300, "hunters can invade your run", "#ffb0a8", 40))

async def run3():
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        pg = await b.new_page(viewport={"width": W, "height": H})
        await pg.set_content(page(scene)); await pg.wait_for_timeout(300)
        await pg.screenshot(path="posts/post3_hunters.jpg", type="jpeg", quality=92)
        await b.close()
asyncio.run(run3())
