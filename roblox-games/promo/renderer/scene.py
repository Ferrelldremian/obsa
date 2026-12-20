"""Builds blocky Roblox-style scenes for rt.c."""
import math, subprocess, os
from PIL import Image

def rgb(h):
    h = h.lstrip('#')
    return tuple((int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4))

def rot(yaw=0, pitch=0, roll=0):
    cy, sy, cp, sp, cr, sr = math.cos(yaw), math.sin(yaw), math.cos(pitch), math.sin(pitch), math.cos(roll), math.sin(roll)
    return [[cy * cr + sy * sp * sr, -cy * sr + sy * sp * cr, sy * cp],
            [cp * sr, cp * cr, -sp],
            [-sy * cr + cy * sp * sr, sy * sr + cy * sp * cr, cy * cp]]

def mm(a, b):
    return [[sum(a[i][k] * b[k][j] for k in range(3)) for j in range(3)] for i in range(3)]

def mv(a, p):
    return [sum(a[i][k] * p[k] for k in range(3)) for i in range(3)]

def to_euler(m):
    # inverse of rot(): R = Ry Rx Rz
    sp = -m[1][2]
    sp = max(-1, min(1, sp))
    pitch = math.asin(sp)
    if abs(math.cos(pitch)) > 1e-6:
        yaw = math.atan2(m[0][2], m[2][2])
        roll = math.atan2(m[1][0], m[1][1])
    else:
        yaw = math.atan2(-m[2][0], m[0][0]); roll = 0
    return yaw, pitch, roll


class Frame:
    """A local coordinate frame: position + rotation matrix."""
    def __init__(self, pos=(0, 0, 0), R=None):
        self.p = list(pos); self.R = R or rot()

    def child(self, offset=(0, 0, 0), R=None, pivot=None):
        # optional rotation about a pivot (in this frame's coordinates)
        R = R or rot()
        if pivot is not None:
            off = [offset[i] - pivot[i] for i in range(3)]
            off = mv(R, off)
            offset = [pivot[i] + off[i] for i in range(3)]
        wp = mv(self.R, offset)
        return Frame([self.p[i] + wp[i] for i in range(3)], mm(self.R, R))


class Scene:
    def __init__(self):
        self.lines = []

    def box(self, f, size, color, emit=(0, 0, 0), spec=0.0, off=(0, 0, 0), R=None):
        g = f.child(off, R)
        y, p, r = to_euler(g.R)
        c = rgb(color) if isinstance(color, str) else color
        e = rgb(emit) if isinstance(emit, str) else emit
        self.lines.append("box %.3f %.3f %.3f %.3f %.3f %.3f %.5f %.5f %.5f %.4f %.4f %.4f %.4f %.4f %.4f %.3f" % (
            *g.p, size[0] / 2, size[1] / 2, size[2] / 2, y, p, r, *c, *e, spec))

    def cyl(self, f, radius, length, color, emit=(0, 0, 0), spec=0.0, off=(0, 0, 0), R=None):
        g = f.child(off, R)
        y, p, r = to_euler(g.R)
        c = rgb(color) if isinstance(color, str) else color
        e = rgb(emit) if isinstance(emit, str) else emit
        self.lines.append("cyl %.3f %.3f %.3f %.3f %.3f %.5f %.5f %.5f %.4f %.4f %.4f %.4f %.4f %.4f %.3f" % (
            *g.p, radius, length / 2, y, p, r, *c, *e, spec))

    def sph(self, pos, radius, color, emit=(0, 0, 0), spec=0.0):
        c = rgb(color) if isinstance(color, str) else color
        e = rgb(emit) if isinstance(emit, str) else emit
        self.lines.append("sph %.3f %.3f %.3f %.3f %.4f %.4f %.4f %.4f %.4f %.4f %.3f" % (*pos, radius, *c, *e, spec))

    def render(self, path, W, H, spp, cam, target, fov, sun=(-0.5, 0.8, 0.35), suncol=(2.6, 2.35, 2.0),
               skyz='#5d9ce6', skyh='#cfe3f5', fog=0.0012):
        head = ["size %d %d %d" % (W, H, spp), "cam %f %f %f %f %f %f %f" % (*cam, *target, fov),
                "sun %f %f %f %f %f %f" % (*sun, *suncol),
                "sky %f %f %f %f %f %f" % (*rgb(skyz), *rgb(skyh)), "fog %f" % fog]
        data = "\n".join(head + self.lines) + "\n"
        out = subprocess.run([os.path.join(os.path.dirname(__file__), "rt")], input=data.encode(), capture_output=True, check=True).stdout
        tmp = path + ".ppm"
        open(tmp, "wb").write(out)
        Image.open(tmp).save(path)
        os.remove(tmp)


# ---------------- reusable things ----------------
SKIN = '#f5cd30'  # classic Roblox yellow

def avatar(s, pos, yaw, shirt, pants, skin=SKIN, larm=0, rarm=0, lleg=0, rleg=0, lean=0, face=True, hat=None):
    """R6-style blocky character. Arm/leg angles swing forward (radians). Faces -Z when yaw=0."""
    base = Frame(pos, rot(yaw, lean, 0))
    s.box(base, (2, 2, 1), shirt, off=(0, 3, 0))
    # legs pivot at hip (y=2)
    s.box(base.child((0, 0, 0), rot(0, lleg, 0), pivot=None).child((0, 0, 0)), (1, 2, 1), pants,
          off=(0, 0, 0), R=None) if False else None
    for side, ang, col in ((-0.5, lleg, pants), (0.5, rleg, pants)):
        f = base.child((side, 1, 0), rot(0, ang, 0), pivot=(side, 2, 0))
        s.box(f, (1, 2, 1), col)
    arms = {}
    for side, ang in ((-1.5, larm), (1.5, rarm)):
        f = base.child((side, 3, 0), rot(0, ang, 0), pivot=(side, 3.9, 0))
        s.box(f, (1, 2, 1), skin)
        s.box(f, (1.02, 0.9, 1.02), shirt, off=(0, 0.55, 0))
        arms[side] = f
    head = base.child((0, 4.62, 0))
    s.cyl(head, 0.62, 1.2, skin, R=rot(0, 0, math.pi / 2))
    if face:
        for ex in (-0.25, 0.25):
            s.box(head, (0.16, 0.26, 0.05), '#141414', off=(ex, 0.12, -0.6))
        s.box(head, (0.5, 0.08, 0.05), '#141414', off=(0, -0.22, -0.6))
        s.box(head, (0.1, 0.1, 0.05), '#141414', off=(-0.27, -0.17, -0.6))
        s.box(head, (0.1, 0.1, 0.05), '#141414', off=(0.27, -0.17, -0.6))
    if hat:
        hat(s, head)
    return {"base": base, "left": arms[-1.5], "right": arms[1.5], "head": head}

def hand(arm):
    """frame at the hand, pointing along the arm's 'forward' when raised"""
    return arm.child((0, -1.05, 0), rot(0, -math.pi / 2, 0))

def sword(s, arm, glow='#59d9ff'):
    h = hand(arm)
    # handle in hand, blade pointing forward (-Z of the hand when arm is raised)
    s.box(h, (0.3, 0.3, 0.9), '#4a3020', off=(0, 0, -0.2))
    s.box(h, (1.2, 0.25, 0.25), '#d9b53f', off=(0, 0, -0.7), spec=0.3)
    s.box(h, (0.35, 0.12, 4.2), '#bfe9ff', emit=tuple(c * 1.6 for c in rgb(glow)), off=(0, 0, -2.9))

def blaster(s, arm, color='#e34b3b', beam=None, beamlen=40):
    h = hand(arm)
    s.box(h, (0.5, 0.7, 2.4), '#2b2b33', off=(0, 0.1, -0.9), spec=0.2)
    s.box(h, (0.55, 0.3, 1.2), color, off=(0, 0.45, -0.9))
    s.cyl(h, 0.18, 0.6, '#5c5c66', off=(0, 0.15, -2.3), R=rot(math.pi / 2, 0, 0))
    if beam:
        s.box(h, (0.25, 0.25, beamlen), '#ffffff', emit=tuple(c * 3 for c in rgb(beam)), off=(0, 0.15, -2.6 - beamlen / 2))

def car(s, pos, yaw, body, roof=None, pitch=0, roll=0, wheels=True, scale=1.0, stripes=None):
    f = Frame(pos, rot(yaw, pitch, roll))
    k = scale
    s.box(f, (6 * k, 1.6 * k, 12 * k), body, off=(0, 1.9 * k, 0), spec=0.35)
    s.box(f, (5.4 * k, 1.5 * k, 5.6 * k), roof or body, off=(0, 3.4 * k, 0.6 * k), spec=0.35)
    s.box(f, (5.5 * k, 1.1 * k, 0.15 * k), '#1b2633', off=(0, 3.45 * k, -2.25 * k), R=rot(0, -0.35, 0), spec=0.8)
    s.box(f, (5.6 * k, 1.0 * k, 4.2 * k), '#1b2633', off=(0, 3.45 * k, 0.6 * k), spec=0.8)
    s.box(f, (5.42 * k, 1.52 * k, 5.4 * k), roof or body, off=(0, 3.4 * k, 0.7 * k)) if False else None
    for x in (-2.1, 2.1):
        s.box(f, (1.0 * k, 0.5 * k, 0.15 * k), '#fff6c0', emit=(1.6, 1.5, 1.0), off=(x * k, 2.1 * k, -6.02 * k))
        s.box(f, (1.0 * k, 0.4 * k, 0.15 * k), '#ff3020', emit=(1.2, 0.1, 0.05), off=(x * k, 2.1 * k, 6.02 * k))
    if stripes:
        s.box(f, (1.2 * k, 1.62 * k, 12.05 * k), stripes, off=(0, 1.9 * k, 0))
    if wheels:
        for x in (-3.1, 3.1):
            for z in (-3.8, 3.8):
                s.cyl(f, 1.25 * k, 1.0 * k, '#1e1e22', off=(x * k, 1.25 * k, z * k))
                s.cyl(f, 0.6 * k, 1.05 * k, '#b8bcc4', off=(x * k, 1.25 * k, z * k), spec=0.4)
    return f

def building(s, x, z, w, d, h, color, yaw=0, lit=False, rng=None):
    f = Frame((x, 0, z), rot(yaw))
    s.box(f, (w, h, d), color, off=(0, h / 2, 0))
    s.box(f, (w + 0.8, 1.2, d + 0.8), '#d8d2c4', off=(0, h + 0.6, 0))
    # window rows on the -Z and +X faces
    floors = int((h - 4) // 7)
    for fl in range(floors):
        y = 6 + fl * 7
        cols = max(1, int((w - 4) // 6))
        for c in range(cols):
            wx = -w / 2 + 3 + (c + 0.5) * (w - 6) / cols
            on = lit and rng and rng.random() < 0.35
            s.box(f, (3, 3.6, 0.3), '#2a3a4c', emit=(1.4, 1.1, 0.6) if on else (0, 0, 0), off=(wx, y, -d / 2 - 0.1), spec=0.6)
        cols = max(1, int((d - 4) // 6))
        for c in range(cols):
            wz = -d / 2 + 3 + (c + 0.5) * (d - 6) / cols
            on = lit and rng and rng.random() < 0.35
            s.box(f, (0.3, 3.6, 3), '#2a3a4c', emit=(1.4, 1.1, 0.6) if on else (0, 0, 0), off=(w / 2 + 0.1, y, wz), spec=0.6)
    s.box(f, (5, 5, 0.4), '#3b2a1f', off=(0, 2.5, -d / 2 - 0.1))

def tree(s, x, z, h=10, leaf='#4f9a3a'):
    f = Frame((x, 0, z))
    s.box(f, (1.4, h * 0.5, 1.4), '#6b4a2e', off=(0, h * 0.25, 0))
    s.box(f, (h * 0.55, h * 0.45, h * 0.55), leaf, off=(0, h * 0.62, 0))
    s.box(f, (h * 0.35, h * 0.25, h * 0.35), leaf, off=(0, h * 0.95, 0))

def barrel(s, x, z, y=0):
    f = Frame((x, y, z))
    s.cyl(f, 1.5, 4, '#c8281e', R=rot(0, 0, math.pi / 2), off=(0, 2, 0), spec=0.3)
    s.cyl(f, 1.55, 0.3, '#3a3a40', R=rot(0, 0, math.pi / 2), off=(0, 1.0, 0))
    s.cyl(f, 1.55, 0.3, '#3a3a40', R=rot(0, 0, math.pi / 2), off=(0, 3.0, 0))

def crate(s, x, z, size=5, y=0, yaw=0):
    f = Frame((x, y, z), rot(yaw))
    s.box(f, (size, size, size), '#a87442', off=(0, size / 2, 0))
    for o in (-1, 1):
        s.box(f, (size * 1.01, 0.5, 0.5), '#6e4a28', off=(0, size / 2 + o * (size / 2 - 0.25), -size / 2))
        s.box(f, (0.5, size * 1.01, 0.5), '#6e4a28', off=(o * (size / 2 - 0.25), size / 2, -size / 2))

def boom(s, pos, r, rng):
    """blocky explosion: a cluster of glowing spheres + flying debris cubes"""
    s.sph(pos, r, '#ffcf4a', emit=(2.4, 1.3, 0.25))
    for i in range(14):
        a, b = rng.random() * 6.28, rng.random() * 3.14
        d = r * (0.6 + rng.random() * 0.6)
        p = (pos[0] + math.cos(a) * math.sin(b) * d, pos[1] + math.cos(b) * d * 0.8, pos[2] + math.sin(a) * math.sin(b) * d)
        t = rng.random()
        col = (2.6, 0.7 + t * 0.6, 0.1) if t < 0.6 else (2.8, 1.9, 0.6)
        s.sph(p, r * (0.35 + rng.random() * 0.35), '#ff8a2a', emit=col)
    for i in range(10):
        a = rng.random() * 6.28
        d = r * (1.6 + rng.random() * 1.6)
        p = (pos[0] + math.cos(a) * d, pos[1] + rng.random() * r * 1.5, pos[2] + math.sin(a) * d)
        s.box(Frame(p, rot(rng.random() * 3, rng.random() * 3, rng.random() * 3)), (1.2, 1.2, 1.2), '#4a3a30')
    # smoke
    for i in range(6):
        a = rng.random() * 6.28
        p = (pos[0] + math.cos(a) * r * 0.8, pos[1] + r * (0.9 + rng.random() * 0.8), pos[2] + math.sin(a) * r * 0.8)
        s.sph(p, r * (0.5 + rng.random() * 0.3), '#8c8680')
