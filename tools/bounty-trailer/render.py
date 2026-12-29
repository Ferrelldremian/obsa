import sys,base64,subprocess,time,os; from playwright.sync_api import sync_playwright
A=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]; N=int(sys.argv[1]); only=sys.argv[2].split(",") if len(sys.argv)>2 else None; os.makedirs("out",exist_ok=True)
def go():
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=A); pg=b.new_page(viewport={"width":400,"height":700}); pg.set_default_timeout(280000); pg.goto("http://localhost:8767/page.html"); pg.wait_for_function("window.ready"); S=pg.evaluate("S.map(s=>[s.w,s.i,s.f0,s.n])"); t0=time.time(); last=None
    for k,(w,i,f0,n) in enumerate(S):
        f=f"out/{k:02d}.mp4"
        if only and f"{w}{i}" not in only or os.path.exists(f): continue
        if last not in (None,w): pg.reload(); pg.wait_for_function("window.ready")
        last=w; ff=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","image2pipe","-c:v","mjpeg","-framerate","24","-i","-","-vf","scale=out_color_matrix=bt709:out_range=tv,format=yuv420p","-c:v","libx264","-preset","medium","-crf","16","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-pix_fmt","yuv420p","tmp.mp4"],stdin=subprocess.PIPE)
        for q in range(n): ff.stdin.write(base64.b64decode(pg.evaluate("([n,k])=>frame(n,k,.95)",[f0+q,N]).split(",")[1]))
        ff.stdin.close(); assert ff.wait()==0; os.rename("tmp.mp4",f); print(k,w,i,n,round(time.time()-t0),"s",flush=True)
    b.close()
for a in range(4):
    try: go(); print("DONE",flush=True); break
    except Exception as e: print("again",str(e)[:300],flush=True)
