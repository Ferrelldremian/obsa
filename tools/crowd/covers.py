import re,io
from PIL import Image
from playwright.sync_api import sync_playwright
bg=dict(brain="#8fd6ff",oddword="#1b7a4b",doodle="#ffd9e6")
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome"); pg=b.new_page(viewport={"width":480,"height":300},device_scale_factor=2)
    for g in ["letgo","spill","brain","panic","oddword","doodle"]:
        s=open(f"/home/claude/obsa/games/crowd/{g}.js").read(); i=s.index("function art()"); m=s[i:]
        svg=pg.evaluate("(src)=>{ const COL=[]; return new Function(src+';return art()')(); }", m[:m.index("</svg>`; }")+len("</svg>`; }")])
        svg=svg.replace("<svg ",'<svg style="width:480px;height:300px;display:block" preserveAspectRatio="xMidYMid %s" '%("meet" if g in bg else "slice"),1)
        if g in bg: svg=svg.replace("width:480px","width:%dpx;margin:0 auto"%dict(brain=330,oddword=350,doodle=330)[g],1)
        pg.set_content(f'<body style="margin:0;background:{bg.get(g,"#000")}">{svg}'); im=Image.open(io.BytesIO(pg.screenshot())).convert("RGB").resize((480,300),Image.LANCZOS); im.save(f"/home/claude/obsa/games/covers/{g}.webp",quality=88,method=6)
    b.close()
