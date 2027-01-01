"""Soft clouds and plain shine pictures for the flying bank on Roblox -> Bank2.rbxmx (brought in the same way as BankUp.rbxmx)"""
import numpy as np, base64
from scipy.ndimage import gaussian_filter as gf
out = []
def item(n, a): h, w = a.shape[:2]; out.append((n, b"A" + np.array([w, h], "<u2").tobytes() + a.astype(np.uint8).tobytes()))
for k in range(3):
    r = np.random.default_rng(k + 4); N = 256; y, x = np.mgrid[0:N, 0:N] / N; d = np.zeros((N, N)); lit = np.zeros((N, N))
    puffs = sorted([(r.uniform(.2, .8), r.uniform(.42, .68) - .0, r.uniform(.08, .2)) for _ in range(34)], key=lambda q: q[1] - q[2])
    for cx, cy, s in puffs:
        cy = .66 - (.66 - cy) * (1 - (abs(cx - .5) / .36) ** 2); s *= 1 - .55 * abs(cx - .5) / .3; u, v = (x - cx) / s, (y - cy) / s / .8; m = np.clip(1.15 - u * u - v * v, 0, 1); z = np.sqrt(np.clip(1 - u * u - v * v, 0, 1)); sh = np.clip(.55 + .45 * (-v * .8 - u * .35 + z * .3), 0, 1); a = np.clip(m * 2.2, 0, 1); lit = lit * (1 - a) + sh * a; d = 1 - (1 - d) * (1 - a * .9)
    n = sum(gf(r.normal(size=(N, N)), s, mode="wrap") * s * w for s, w in ((3, .8), (7, 1.), (16, 1.))); n /= n.std(); d = gf(d, 5); d = np.clip(d * 1.25 - .14 + n * .09 * (d > .02), 0, 1); d = gf(d, 1.2); edge = np.clip(np.minimum.reduce([x, 1 - x, y, 1 - y]) * 14, 0, 1); d *= edge; lit = np.clip(gf(lit, 3) + n * .035, 0, 1)
    c = np.array([196, 186, 206]) + (np.array([255, 250, 242]) - np.array([196, 186, 206])) * np.clip(lit * 1.15, 0, 1)[..., None]; item(f"cloud{k}_a", np.dstack([c, d * 255]))
from PIL import Image; Image.fromarray(np.hstack([np.frombuffer(b[5:], np.uint8).reshape(256, 256, 4) for _, b in out])).save("/tmp/bk2/c.png")
for v in (64, 102, 150, 255): item(f"flat{v}_a", np.full((16, 16, 4), [v, v, v, 255]))
it = "".join(f'<Item class="StringValue" referent="W{i}"><Properties><string name="Name">{n}</string><string name="Value">{base64.b64encode(b).decode()}</string></Properties></Item>' for i, (n, b) in enumerate(out))
open("/mnt/user-data/outputs/roblox/Bank2.rbxmx", "w").write('<roblox version="4"><Item class="Folder" referent="F2"><Properties><string name="Name">Up2</string></Properties>' + it + "</Item></roblox>")
