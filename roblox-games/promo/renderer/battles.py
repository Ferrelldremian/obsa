import math, random, sys
sys.path.insert(0, '/home/claude/art')
from scene import *

def arena(s, rng, size=160):
    g = Frame()
    s.box(g, (600, 2, 600), '#d9b77a', off=(0, -1, 0))                    # desert sand
    s.box(g, (size, 0.6, size), '#c9a066', off=(0, 0.3, 0))               # arena floor
    for i in range(-8, 9):                                                # floor tiles
        s.box(g, (0.4, 0.62, size), '#b48d55', off=(i * size / 16, 0.31, 0))
    # walls
    for side in (-1, 1):
        for k in range(-7, 8):
            h = 9 + (k % 2) * 2
            s.box(g, (size / 15 - 0.5, h, 4), '#a8743f', off=(k * size / 15, h / 2, side * size / 2))
            s.box(g, (4, h, size / 15 - 0.5), '#a8743f', off=(side * size / 2, h / 2, k * size / 15))
    # watchtowers
    for x, z in ((-size / 2, -size / 2), (size / 2, -size / 2), (-size / 2, size / 2), (size / 2, size / 2)):
        t = Frame((x, 0, z))
        for dx in (-3, 3):
            for dz in (-3, 3):
                s.box(t, (1, 22, 1), '#6b4a2e', off=(dx, 11, dz))
        s.box(t, (9, 1, 9), '#7a5634', off=(0, 22, 0))
        s.box(t, (9, 2.5, 0.6), '#7a5634', off=(0, 23.7, -4.2))
        s.box(t, (10, 0.8, 10), '#b83b2e', off=(0, 28, 0))
        for dx in (-4, 4):
            for dz in (-4, 4):
                s.box(t, (0.6, 5, 0.6), '#6b4a2e', off=(dx, 25, dz))

def icon():
    rng = random.Random(4)
    s = Scene()
    arena(s, rng)
    for x, z, sz in ((-22, 14, 5), (-27, 18, 5), (-24.5, 15, 4), (20, 18, 5)):
        crate(s, x, z, sz, y=(5 if sz == 4 else 0))
    barrel(s, 26, 8)
    barrel(s, 29, 12)
    # red fighter swinging a glowing sword
    a = avatar(s, (-3.2, 0, 0), math.radians(-55), '#d63a2f', '#2f3542', larm=0.25, rarm=2.5, lleg=0.4, rleg=-0.4, lean=0.12)
    sword(s, a["right"], glow='#ffd04a')
    # blue fighter firing a laser
    b = avatar(s, (3.2, 0, 0.3), math.radians(55), '#2f6fe0', '#1f2a36', larm=1.3, rarm=1.5, lleg=-0.35, rleg=0.35, lean=-0.1)
    blaster(s, b["right"], color='#33c4ff', beam='#3ad0ff', beamlen=3.5)
    # sparks where they clash
    for i in range(18):
        p = (0.2 + rng.uniform(-1.6, 1.6), 6.2 + rng.uniform(-1.6, 1.8), rng.uniform(-1.2, 1.2))
        s.box(Frame(p, rot(rng.random() * 3, rng.random() * 3, 0)), (0.3, 0.3, 0.3), '#ffffff', emit=(2.2, 1.7, 0.6))
    s.sph((0.0, 6.0, -1.2), 0.55, '#fff3c0', emit=(3, 2.4, 1.2))
    return s

def thumb_brawl():
    rng = random.Random(11)
    s = Scene()
    arena(s, rng)
    for x, z in ((-30, -10), (-33, -6), (34, 20)):
        crate(s, x, z, 5)
    crate(s, -31.5, -8, 4, y=5)
    for x, z in ((25, -14), (28, -10), (-12, 30), (-19, -12)):
        barrel(s, x, z)
    crate(s, 17, -12, 5, yaw=0.3)
    crate(s, 21, -15, 4, yaw=0.1)
    crate(s, -22, -6, 4, yaw=0.5)
    # team flags on the back wall
    for i, col in enumerate(('#d63a2f', '#2f6fe0', '#3cb44b', '#8a4ee0', '#f08a24')):
        x = -48 + i * 24
        s.box(Frame((x, 0, 78)), (0.6, 20, 0.6), '#5a5a60', off=(0, 10, 0))
        s.box(Frame((x, 0, 78)), (6, 4, 0.3), col, off=(3.3, 17.5, 0))
    # explosion in the back
    boom(s, (30, 6, 34), 6, rng)
    # fighters
    a = avatar(s, (-6, 0, 2), math.radians(-40), '#d63a2f', '#2f3542', larm=0.4, rarm=2.3, lleg=0.5, rleg=-0.5, lean=0.15)
    sword(s, a["right"], glow='#ffd04a')
    b = avatar(s, (5, 0, -3), math.radians(45), '#2f6fe0', '#1f2a36', larm=-0.3, rarm=1.55, lleg=-0.4, rleg=0.4)
    blaster(s, b["right"], color='#33c4ff', beam='#3ad0ff', beamlen=5)
    c = avatar(s, (-15, 0, 8), math.radians(-25), '#3cb44b', '#2a3a2a', larm=1.5, rarm=1.5, lleg=0.6, rleg=-0.6, lean=0.1)
    blaster(s, c["right"], color='#9be15d')
    d = avatar(s, (14, 0, 12), math.radians(20), '#8a4ee0', '#2b2440', larm=2.8, rarm=2.8, lleg=0.0, rleg=0.0)
    # purple fighter's ground-slam shockwave
    for i in range(36):
        ang = i / 36 * 6.283
        r = 6.5
        s.box(Frame((14 + math.cos(ang) * r, 0.5, 12 + math.sin(ang) * r), rot(-ang)), (0.8, 0.6, 1.3), '#e0c8ff', emit=(2.2, 1.0, 3.4))
    e = avatar(s, (2, 0, 20), math.radians(200), '#f08a24', '#3a2a1a', larm=0.6, rarm=-0.6, lleg=-0.7, rleg=0.7, lean=0.25)
    # dash trail
    for i in range(6):
        s.box(Frame((2 - math.sin(math.radians(200)) * (i * 1.6 + 2), 3, 20 - math.cos(math.radians(200)) * (i * 1.6 + 2)), rot(math.radians(200))),
              (2.0 - i * 0.25, 3.5 - i * 0.4, 0.4), '#ffb84a', emit=(3 - i * 0.4, 1.5 - i * 0.2, 0.3))
    return s

if __name__ == '__main__':
    which = sys.argv[1]
    q = sys.argv[2] if len(sys.argv) > 2 else 'draft'
    if which == 'icon':
        s = icon()
        W, H, spp = (512, 512, 96) if q == 'final' else (256, 256, 6)
        s.render('/home/claude/art/out/battles_icon.png', W, H, spp, (-1.5, 4.2, -14.5), (0, 4.4, 0), 44,
                 sun=(0.25, 0.75, -0.65), suncol=(2.6, 2.25, 1.8), skyz='#4f86d9', skyh='#ffd9a8', fog=0.002)
    elif which == 'duel':
        s = icon()
        W, H, spp = (1920, 1080, 24) if q == 'final' else (640, 360, 4)
        s.render('/home/claude/art/out/battles_thumb2.png', W, H, spp, (-1.5, 4.6, -17), (0, 4.6, 0), 46,
                 sun=(0.25, 0.75, -0.65), suncol=(2.6, 2.25, 1.8), skyz='#4f86d9', skyh='#ffd9a8', fog=0.002)
    else:
        s = thumb_brawl()
        W, H, spp = (1920, 1080, 24) if q == 'final' else (640, 360, 4)
        s.render('/home/claude/art/out/battles_thumb1.png', W, H, spp, (-6, 8, -26), (2, 4.5, 2), 46,
                 sun=(-0.5, 0.6, -0.65), suncol=(2.8, 2.3, 1.7), skyz='#4f86d9', skyh='#ffd9a8', fog=0.0015)
