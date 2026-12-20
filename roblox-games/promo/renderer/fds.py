import math, random, sys
sys.path.insert(0, '/home/claude/art')
from scene import *

BLD = ['#c9b79c', '#b46a55', '#8a9bb0', '#d8cbb0', '#9c7a5c', '#6f7d8c', '#c4a484', '#a35d4a']

def city(s, rng, road_z=0, length=400, lit=False, far=True):
    g = Frame()
    s.box(g, (900, 2, 900), '#6aa84f', off=(0, -1, 0))                            # grass
    s.box(g, (length, 0.4, 28), '#3c3f45', off=(0, 0.2, road_z))                     # road
    for x in range(-int(length / 2), int(length / 2), 16):                          # lane dashes
        s.box(g, (7, 0.42, 0.6), '#f2d14b', off=(x, 0.21, road_z))
    for side in (-1, 1):
        s.box(g, (length, 1.0, 10), '#b9b5ad', off=(0, 0.5, road_z + side * 19))      # sidewalks
        x = -length / 2 + 10
        while x < length / 2 - 10:
            w = rng.choice((22, 26, 30, 34))
            h = rng.choice((30, 38, 46, 56, 70))
            d = 26
            building(s, x + w / 2, road_z + side * (24 + d / 2), w, d, h, rng.choice(BLD), lit=lit, rng=rng)
            x += w + 3
        for lx in range(-int(length / 2) + 20, int(length / 2), 36):                 # street lamps
            f = Frame((lx, 1, road_z + side * 15.5))
            s.box(f, (0.6, 12, 0.6), '#3a3d42', off=(0, 6, 0))
            s.box(f, (0.6, 0.6, 3), '#3a3d42', off=(0, 12, -side * 1.3))
            s.box(f, (1.2, 0.5, 1.6), '#fff4c8', emit=(1.5, 1.4, 1.0) if lit else (0.3, 0.28, 0.2), off=(0, 11.7, -side * 2.6))
    if far:
        for i in range(30):
            x = rng.uniform(-400, 400); z = rng.uniform(140, 380) * rng.choice((-1, 1))
            h = rng.uniform(40, 140)
            s.box(Frame((x, 0, z)), (rng.uniform(20, 40), h, rng.uniform(20, 40)), rng.choice(BLD), off=(0, h / 2, 0))

def ramp(s, pos, yaw, w=12, l=22, h=7, color='#ff9b21'):
    f = Frame(pos, rot(yaw))
    ang = math.atan2(h, l)
    s.box(f, (w, 0.8, math.hypot(l, h)), color, off=(0, h / 2, 0), R=rot(0, -ang, 0))
    s.box(f, (w, h, 1.0), '#c46d10', off=(0, h / 2, l / 2))
    n = 8
    for i in range(n):  # stepped support under the slope
        z0 = -l / 2 + (i + 0.5) * l / n
        hh = (z0 + l / 2) / l * h - 0.6
        if hh > 0.2:
            s.box(f, (w - 1.2, hh, l / n), '#c46d10', off=(0, hh / 2, z0))

def helicopter(s, pos, yaw, body='#e8e8ec', stripe='#e23b2e', tilt=0.12):
    f = Frame(pos, rot(yaw, tilt, 0))
    s.box(f, (5, 4.5, 9), body, off=(0, 0, 0), spec=0.3)
    s.box(f, (4.6, 3, 3.5), '#20303f', off=(0, 0.5, -4.2), spec=0.8)
    s.box(f, (5.05, 1, 9.05), stripe, off=(0, -0.6, 0))
    s.box(f, (1.5, 1.5, 10), body, off=(0, 0.8, 9))
    s.box(f, (0.4, 4, 2.2), stripe, off=(0, 2.2, 13.5))
    s.box(f, (0.6, 1.2, 0.6), '#333333', off=(0, 2.8, 0))
    for a in (0.3, 0.3 + math.pi / 2):
        s.box(f, (1.2, 0.2, 26), '#2b2b30', off=(0, 3.4, 0), R=rot(a))
    for x in (-2.4, 2.4):
        s.box(f, (0.5, 0.5, 9), '#3a3a40', off=(x, -3.6, 0))
        s.box(f, (0.4, 1.4, 0.4), '#3a3a40', off=(x, -2.9, -2))
        s.box(f, (0.4, 1.4, 0.4), '#3a3a40', off=(x, -2.9, 2))

def police(s, pos, yaw):
    f = car(s, pos, yaw, '#f4f4f4', roof='#f4f4f4', stripes=None)
    s.box(f, (6.05, 0.9, 7), '#1f2a44', off=(0, 1.8, 0))
    s.box(f, (1.4, 0.5, 0.8), '#ff2a2a', emit=(3, 0.2, 0.2), off=(-0.9, 4.4, 0.6))
    s.box(f, (1.4, 0.5, 0.8), '#2a6bff', emit=(0.2, 0.6, 3.5), off=(0.9, 4.4, 0.6))

def spawn_menu(s, pos, yaw, rng, highlight=4):
    """the floating spawn menu, with a tiny car in each tile"""
    f = Frame(pos, rot(yaw, -0.12, 0))
    s.box(f, (19, 12, 0.4), '#1c2030', emit=(0.05, 0.06, 0.1), off=(0, 0, 0))
    s.box(f, (19.4, 0.4, 0.5), '#ffd447', emit=(1.6, 1.2, 0.2), off=(0, 6.1, 0))
    for i, col in enumerate(('#3a7be0', '#5a5a66', '#5a5a66', '#5a5a66')):
        s.box(f, (4.2, 1.2, 0.3), col, off=(-7 + i * 4.6, 4.6, -0.3))
    cols = ['#e23b2e', '#2f6fe0', '#f2c230', '#3cb44b', '#f4f4f4', '#8a4ee0', '#ff8a2a', '#20232a']
    for i in range(8):
        r, c = divmod(i, 4)
        tx, ty = -6.9 + c * 4.6, 1.4 - r * 4.6
        hl = i == highlight
        s.box(f, (4.1, 4.1, 0.3), '#4a5a78', emit=(0.12, 0.16, 0.26), off=(tx, ty, -0.3))
        if hl:
            for dx, dy, w, h in ((0, 2.1, 4.4, 0.25), (0, -2.1, 4.4, 0.25), (2.1, 0, 0.25, 4.4), (-2.1, 0, 0.25, 4.4)):
                s.box(f, (w, h, 0.35), '#ffd447', emit=(2.2, 1.6, 0.2), off=(tx + dx, ty + dy, -0.35))
        mini = f.child((tx, ty - 1.1, -1.4), rot(2.4, 0.35, 0))
        k = 0.33
        s.box(mini, (6 * k, 1.6 * k, 12 * k), cols[i], off=(0, 1.9 * k, 0))
        s.box(mini, (5.4 * k, 1.4 * k, 5.4 * k), cols[i], off=(0, 3.4 * k, 0.6 * k))
        s.box(mini, (5.5 * k, 1.0 * k, 4.2 * k), '#1b2633', off=(0, 3.45 * k, 0.6 * k))
        for x in (-3.1, 3.1):
            for z in (-3.8, 3.8):
                s.cyl(mini, 1.2 * k, 1.0 * k, '#1e1e22', off=(x * k, 1.2 * k, z * k))
    s.box(f, (6, 1.6, 0.4), '#46aa5a', emit=(0.3, 0.9, 0.35), off=(6, -6.6, -0.2))

def ghost_car(s, pos, yaw):
    """a car outlined in glowing blue, appearing where it will spawn"""
    f = Frame(pos, rot(yaw))
    glow = (0.5, 1.8, 3.2)
    for x in (-3, 3):
        for y in (0.6, 3.2):
            s.box(f, (0.25, 0.25, 12), '#7fd4ff', emit=glow, off=(x, y, 0))
        for z in (-6, 6):
            s.box(f, (0.25, 2.6, 0.25), '#7fd4ff', emit=glow, off=(x, 1.9, z))
    for y in (0.6, 3.2):
        for z in (-6, 6):
            s.box(f, (6, 0.25, 0.25), '#7fd4ff', emit=glow, off=(0, y, z))
    for x in (-2.7, 2.7):
        s.box(f, (0.25, 0.25, 5.6), '#7fd4ff', emit=glow, off=(x, 4.6, 0.6))
    for i in range(16):
        s.box(Frame((pos[0] + random.uniform(-4, 4), random.uniform(1, 7), pos[2] + random.uniform(-7, 7))), (0.3, 0.3, 0.3), '#bfeaff', emit=(1.2, 2.6, 3.6))

def icon():
    rng = random.Random(7)
    s = Scene()
    city(s, rng, road_z=0, length=300)
    ramp(s, (4, 0.4, 3), math.radians(-90), w=12, l=20, h=7)
    c = car(s, (-14, 8.5, 3), math.radians(90), '#e23b2e', pitch=0.28, roll=-0.08, stripes='#f4f4f4')
    barrel(s, -30, 8)
    barrel(s, -33, 5)
    crate(s, -28, -2, 5, yaw=0.3)
    crate(s, -31, 0, 4, yaw=0.1, y=5)
    helicopter(s, (-4, 30, 22), math.radians(-70))
    return s

def thumb_street():
    rng = random.Random(21)
    s = Scene()
    city(s, rng, road_z=0, length=500)
    random.seed(3)
    a = avatar(s, (-20, 0.4, -7), math.radians(-115), '#2f6fe0', '#2a2f3a', larm=0.2, rarm=1.6)
    spawn_menu(s, (-10, 10, -12), math.radians(65), rng, highlight=4)
    ghost_car(s, (-2, 0.4, 2), math.radians(70))
    car(s, (26, 0.4, 7), math.radians(-90), '#2f6fe0')
    police(s, (6, 0.4, 7), math.radians(-80))
    car(s, (52, 0.4, -6), math.radians(90), '#f2c230', stripes='#20232a')
    car(s, (-56, 0.4, -6), math.radians(90), '#3cb44b')
    helicopter(s, (30, 30, -2), math.radians(70), tilt=0.15)
    return s

def thumb_stunt():
    rng = random.Random(5)
    s = Scene()
    g = Frame()
    s.box(g, (900, 2, 900), '#6aa84f', off=(0, -1, 0))
    s.box(g, (220, 0.3, 160), '#7fbf5f', off=(0, 0.15, 0))
    for i in range(14):
        x = rng.uniform(-300, 300); z = rng.uniform(110, 300)
        h = rng.uniform(40, 120)
        s.box(Frame((x, 0, z)), (rng.uniform(20, 40), h, rng.uniform(20, 40)), rng.choice(BLD), off=(0, h / 2, 0))
    for i in range(20):
        tree(s, rng.uniform(-150, 150), rng.uniform(60, 100) * rng.choice((-1, 1)), h=rng.uniform(10, 16))
    ramp(s, (-10, 0, 10), math.radians(90), w=16, l=36, h=14, color='#3a8cff')
    # rocket kart flying off the big ramp, flames out the back
    k = Frame((18, 20, 10), rot(math.radians(-90), -0.25, 0.05))
    s.box(k, (8, 0.4, 8), '#9aa3ad', off=(0, 0, 0), spec=0.3)
    s.box(k, (2, 1, 2), '#e23b2e', off=(0, 0.7, 0.8))
    s.box(k, (4, 1, 2), '#e23b2e', off=(0, 0.7, -3.5))
    for x in (-4.6, 4.6):
        for z in (-3, 3):
            s.cyl(k, 1.5, 1.2, '#1e1e22', off=(x, 0, z))
    for x in (-2, 2):
        s.box(k, (1.5, 1.5, 3), '#4a4a52', off=(x, 0.95, 3.5))
        for j in range(5):
            s.sph(k.child((x, 0.95, 5.5 + j * 1.3)).p, 1.0 - j * 0.15, '#ff8a2a', emit=(3.0 - j * 0.4, 1.4 - j * 0.2, 0.2))
    a = avatar(s, (18.3, 20.4, 10), math.radians(-90), '#f08a24', '#2a2f3a', larm=2.9, rarm=2.9, lean=-0.2)
    # trampoline with a player bouncing
    t = Frame((4, 0, -6))
    s.box(t, (10, 1, 10), '#1e1e24', off=(0, 0.5, 0))
    s.box(t, (9, 0.4, 9), '#3ac6ff', emit=(0.3, 1.2, 1.8), off=(0, 1.2, 0))
    avatar(s, (4, 9, -6), math.radians(-120), '#3cb44b', '#2a2f3a', larm=2.6, rarm=2.6, lleg=0.4, rleg=-0.3)
    # explosive barrels going off
    boom(s, (36, 5, 30), 6, rng)
    barrel(s, 30, 20)
    barrel(s, 27, 23)
    # monster truck
    m = Frame((-46, 0, 4), rot(math.radians(60)))
    s.box(m, (8, 2, 12), '#46aa5a', off=(0, 6, 0), spec=0.3)
    s.box(m, (6, 3, 5), '#46aa5a', off=(0, 8.5, 1.5), spec=0.3)
    s.box(m, (6.1, 2, 3.5), '#1b2633', off=(0, 8.6, 1.5), spec=0.7)
    for x in (-5, 5):
        for z in (-4, 4):
            s.cyl(m, 3, 2.2, '#1e1e22', off=(x, 3, z))
            s.cyl(m, 1.3, 2.3, '#b8bcc4', off=(x, 3, z))
    crate(s, 4, -30, 5)
    crate(s, 9, -32, 5, yaw=0.2)
    crate(s, 6.5, -31, 4, y=5)
    return s

if __name__ == '__main__':
    which = sys.argv[1]
    q = sys.argv[2] if len(sys.argv) > 2 else 'draft'
    final = q == 'final'
    if which == 'icon':
        s = icon()
        W, H, spp = (512, 512, 96) if final else (256, 256, 6)
        s.render('/home/claude/art/out/fds_icon.png', W, H, spp, (-9, 9, -25), (-11, 7.5, 3), 46,
                 sun=(-0.3, 0.75, -0.55), skyz='#3f86e0', skyh='#cde6fa', fog=0.0016)
    elif which == 'street':
        s = thumb_street()
        W, H, spp = (1920, 1080, 24) if final else (640, 360, 4)
        s.render('/home/claude/art/out/fds_thumb1.png', W, H, spp, (-46, 10, -3), (0, 8, -6), 50,
                 sun=(-0.4, 0.75, -0.5), skyz='#3f86e0', skyh='#cde6fa', fog=0.0016)
    else:
        s = thumb_stunt()
        W, H, spp = (1920, 1080, 24) if final else (640, 360, 4)
        s.render('/home/claude/art/out/fds_thumb2.png', W, H, spp, (30, 17, -22), (12, 13, 8), 56,
                 sun=(-0.4, 0.75, -0.5), skyz='#3f86e0', skyh='#cde6fa', fog=0.0014)
