# Renders the Vaultbreakers icon, Instagram picture and game thumbnail with Chromium.
import asyncio, random
from playwright.async_api import async_playwright
random.seed(7)

def sparks(n, cx, cy, r):
    out = []
    for _ in range(n):
        import math
        a = random.random()*6.283; d = r*(0.3+random.random()*0.9)
        x, y = cx+math.cos(a)*d, cy+math.sin(a)*d*0.9
        s = 1.5+random.random()*4
        out.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{s:.1f}" fill="#{random.choice(["9ef3ff","5fd3ff","ffd27a"])}" opacity="{0.4+random.random()*0.6:.2f}"/>')
    return "".join(out)

def emblem(title=True, bg=True):
    # 1024 x 1024 artwork
    figure = '''
      <g transform="translate(512 600)" fill="#06080c">
        <path d="M-58 230 L-40 40 Q-48 -20 -30 -60 L30 -60 Q48 -20 40 40 L58 230 Z"/>
        <path d="M-34 -55 Q-40 -120 0 -135 Q40 -120 34 -55 Z"/>
        <path d="M-40 40 L-110 160 L-96 168 L-30 70 Z"/>
        <path d="M40 30 L96 -90 L108 -84 L52 40 Z"/>
        <rect x="96" y="-210" width="10" height="150" transform="rotate(25 101 -135)"/>
        <rect x="80" y="-112" width="44" height="9" transform="rotate(25 101 -108)"/>
      </g>'''
    arch = '''
      <path d="M232 900 L232 470 Q232 190 512 160 Q792 190 792 470 L792 900 Z" fill="url(#stone)" stroke="#d9a441" stroke-width="14"/>
      <path d="M300 900 L300 480 Q300 250 512 228 Q724 250 724 480 L724 900 Z" fill="url(#portal)"/>
      <g fill="none" stroke="#9ef3ff" stroke-width="4" opacity="0.5">
        <ellipse cx="512" cy="560" rx="170" ry="250"/>
        <ellipse cx="512" cy="590" rx="120" ry="190" opacity="0.7"/>
        <ellipse cx="512" cy="620" rx="70" ry="120" opacity="0.8"/>
      </g>
      <g fill="#2a2433" stroke="#120f16" stroke-width="4">
        <rect x="210" y="430" width="44" height="64" rx="4"/><rect x="770" y="430" width="44" height="64" rx="4"/>
        <rect x="210" y="620" width="44" height="64" rx="4"/><rect x="770" y="620" width="44" height="64" rx="4"/>
      </g>
      <path d="M470 150 L512 95 L554 150 L512 205 Z" fill="#d9a441" stroke="#7a5418" stroke-width="6"/>
      <circle cx="512" cy="150" r="16" fill="#9ef3ff"/>'''
    weapons = '''
      <g transform="rotate(-38 512 520)">
        <rect x="502" y="60" width="20" height="560" fill="#c9ccd4" stroke="#55565c" stroke-width="4"/>
        <rect x="462" y="610" width="100" height="22" fill="#d9a441"/>
        <rect x="503" y="632" width="18" height="90" fill="#5c3d22"/>
      </g>
      <g transform="rotate(38 512 520)">
        <rect x="503" y="80" width="18" height="660" fill="#5c3d22" stroke="#2d1d10" stroke-width="4"/>
        <circle cx="512" cy="80" r="36" fill="#be6eff" stroke="#3b1c55" stroke-width="6"/>
        <circle cx="512" cy="80" r="60" fill="#be6eff" opacity="0.25"/>
      </g>'''
    banner = '''
      <path d="M90 812 L934 812 L900 870 L934 928 L90 928 L124 870 Z" fill="#3a0d12" stroke="#d9a441" stroke-width="8"/>
      <text x="512" y="895" text-anchor="middle" font-family="Noto Serif CJK JP" font-weight="900" font-size="76" letter-spacing="2" fill="url(#goldtext)" stroke="#1a0a05" stroke-width="3">VAULTBREAKERS</text>''' if title else ''
    return f'''
    <defs>
      <radialGradient id="bg" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#2b1f3d"/><stop offset="0.6" stop-color="#0f0b16"/><stop offset="1" stop-color="#050407"/></radialGradient>
      <radialGradient id="portal" cx="50%" cy="60%" r="65%"><stop offset="0" stop-color="#e6fdff"/><stop offset="0.25" stop-color="#5fd3ff"/><stop offset="0.7" stop-color="#145a8a"/><stop offset="1" stop-color="#071a2c"/></radialGradient>
      <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4256"/><stop offset="1" stop-color="#1f1a26"/></linearGradient>
      <linearGradient id="goldtext" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a3"/><stop offset="0.5" stop-color="#e0a83c"/><stop offset="1" stop-color="#9a6416"/></linearGradient>
      <radialGradient id="glow" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="#5fd3ff" stop-opacity="0.55"/><stop offset="1" stop-color="#5fd3ff" stop-opacity="0"/></radialGradient>
    </defs>
    {'<rect width="1024" height="1024" fill="url(#bg)"/>' if bg else ''}
    <circle cx="512" cy="560" r="480" fill="url(#glow)"/>
    {weapons}{arch}{figure}
    {sparks(70, 512, 560, 380)}
    {banner}'''

def page(svg, w, h):
    return f'<html><body style="margin:0;background:#000"><svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{svg}</svg></body></html>'

thumb = f'''
  <defs><radialGradient id="tbg" cx="30%" cy="50%" r="80%"><stop offset="0" stop-color="#1d2a44"/><stop offset="0.6" stop-color="#0c0a12"/><stop offset="1" stop-color="#040306"/></radialGradient>
  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a3"/><stop offset="0.5" stop-color="#e0a83c"/><stop offset="1" stop-color="#9a6416"/></linearGradient></defs>
  <rect width="1920" height="1080" fill="url(#tbg)"/>
  <g transform="translate(60 40)"><svg width="1000" height="1000" viewBox="0 0 1024 1024">{emblem(False, False)}</svg></g>
  <text x="1440" y="430" text-anchor="middle" font-family="Noto Serif CJK JP" font-weight="900" font-size="128" fill="url(#g2)" stroke="#1a0a05" stroke-width="4">VAULT</text>
  <text x="1440" y="570" text-anchor="middle" font-family="Noto Serif CJK JP" font-weight="900" font-size="128" fill="url(#g2)" stroke="#1a0a05" stroke-width="4">BREAKERS</text>
  <text x="1440" y="680" text-anchor="middle" font-family="Anton" font-size="64" letter-spacing="6" fill="#e8e4d8">LOOT. SURVIVE. EXTRACT.</text>
  <text x="1440" y="770" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="34" fill="#9ef3ff">3 DUNGEONS · BOSSES · PVP · STORY MODE</text>'''

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1024, "height": 1024})
        for name, svg in [("roblox_icon.png", emblem(True)), ("instagram_profile.png", emblem(False))]:
            await pg.set_content(page(svg, 1024, 1024)); await pg.wait_for_timeout(300)
            await pg.screenshot(path=name)
        await pg.set_viewport_size({"width": 1920, "height": 1080})
        await pg.set_content(page(thumb, 1920, 1080)); await pg.wait_for_timeout(300)
        await pg.screenshot(path="roblox_thumbnail.png")
        await b.close()
asyncio.run(main())
