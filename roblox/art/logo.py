# Simple bold Vaultbreakers emblem for small round profile pictures.
import asyncio, math
from playwright.async_api import async_playwright

def bolts(cx, cy, r, n):
    out = []
    for i in range(n):
        a = i * 2 * math.pi / n
        out.append(f'<circle cx="{cx + math.cos(a)*r:.1f}" cy="{cy + math.sin(a)*r:.1f}" r="14" fill="#d9a441" stroke="#2a1a08" stroke-width="5"/>')
    return "".join(out)

svg = f'''
<defs>
  <radialGradient id="bg" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#2a2238"/><stop offset="1" stop-color="#0c0a12"/></radialGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="0.5" stop-color="#e0a63a"/><stop offset="1" stop-color="#a8680f"/></linearGradient>
  <linearGradient id="door" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a5f70"/><stop offset="1" stop-color="#2c2f3a"/></linearGradient>
  <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#8ff0ff"/><stop offset="1" stop-color="#1f8fd0" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1080" height="1080" fill="url(#bg)"/>
<!-- sword behind -->
<g transform="rotate(-40 540 540)">
  <rect x="520" y="80" width="40" height="760" fill="#dfe6f0" stroke="#15101a" stroke-width="10"/>
  <rect x="534" y="100" width="12" height="720" fill="#7fe3ff"/>
  <rect x="440" y="820" width="200" height="40" fill="url(#gold)" stroke="#15101a" stroke-width="10"/>
  <rect x="522" y="860" width="36" height="140" fill="#5c3d22" stroke="#15101a" stroke-width="10"/>
</g>
<!-- shield -->
<path d="M540 150 L850 250 L850 560 Q850 820 540 950 Q230 820 230 560 L230 250 Z" fill="#191422" stroke="url(#gold)" stroke-width="34" stroke-linejoin="round"/>
<!-- vault door -->
<circle cx="540" cy="540" r="230" fill="url(#door)" stroke="#15101a" stroke-width="14"/>
<circle cx="540" cy="540" r="185" fill="none" stroke="#7a7f90" stroke-width="10"/>
{bolts(540, 540, 207, 12)}
<!-- glowing crack -->
<circle cx="540" cy="540" r="160" fill="url(#glow)" opacity="0.55"/>
<path d="M455 360 L520 470 L470 520 L560 610 L515 660 L600 730" fill="none" stroke="#bff6ff" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M455 360 L520 470 L470 520 L560 610 L515 660 L600 730" fill="none" stroke="#3fc6ff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<!-- VB -->
<text x="540" y="600" text-anchor="middle" font-family="Archivo Black" font-size="190" fill="url(#gold)" stroke="#15101a" stroke-width="14" paint-order="stroke">VB</text>
'''
page = f'<html><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">{svg}</svg></body></html>'

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1080, "height": 1080})
        await pg.set_content(page); await pg.wait_for_timeout(300)
        await pg.screenshot(path="instagram_logo.png")
        # a round-cropped check of how it looks as a small profile picture
        await pg.set_content(f'<html><body style="margin:0;background:#fff"><img src="data:image/png;base64,{__import__("base64").b64encode(open("instagram_logo.png","rb").read()).decode()}" style="width:110px;height:110px;border-radius:50%;margin:20px"></body></html>')
        await pg.set_viewport_size({"width": 150, "height": 150}); await pg.wait_for_timeout(200)
        await pg.screenshot(path="/tmp/claude-0/-home-claude-obsa/5940c24e-1755-5fc0-81cc-e94b37cf2ce1/scratchpad/logo_small.png")
        await b.close()
asyncio.run(main())
