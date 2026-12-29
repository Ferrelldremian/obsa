"""Music and sound for the Bounty Below trailer, all made from scratch (no samples)."""
import numpy as np, soundfile as sf, re
from scipy.signal import butter, sosfilt, fftconvolve
src = open("../reels2/score.py").read(); SR = 44100; BT = 60/144; TOT = 60*BT; n = int(TOT*SR); rng = np.random.default_rng(11)
exec(src[src.index("t_ = lambda"):src.index("L = {l[")].replace("mus = np.zeros((n, 2)); sfx = np.zeros((n, 2)); dry = np.zeros((n, 2))","mus = np.zeros((n, 2)); drm = np.zeros((n, 2)); sfx = np.zeros((n, 2)); dry = np.zeros((n, 2))"))
B = lambda b: b*BT; R = 38   # D
def kick(): s=.42; x=np.tanh(sine(47+190*np.exp(-t_(s)*42),s)*2.4); return env(x,.001,5.5)+env(filt(noise(s),2500),.0005,90)*.5
def bass8(m,s,to=None): f=hz(m)*np.ones(int(s*SR)); k=int(.06*SR); f=f if to is None else np.concatenate([f[:len(f)//2],np.linspace(hz(m),hz(to),k),np.full(len(f)-len(f)//2-k,hz(to))]); x=np.tanh(sine(f,s)*3.2)*.8+np.tanh(sine(f*2,s)*2)*.12; e=np.minimum(1,t_(s)/.006)*np.minimum(1,(s-t_(s))/.03); return x*e*np.exp(-t_(s)*.9)
def clap(): s=.3; x=np.zeros(int(s*SR)); [put(x,int(d*SR),env(filt(noise(.2),900,7500),.0006,8)*g) for d,g in((0,.6),(.011,.7),(.022,1))]; return x*1.1
def snare(): s=.26; return env(filt(noise(s),1200,9000),.0006,9)*.9+env(sine(190+80*np.exp(-t_(s)*40),s),.001,11)*.8
def hat(o=0): s=.22 if o else .06; return env(filt(noise(s),7500),.0005,6 if o else 8)*.5
def crash(): s=2.2; return env(filt(noise(s),3500),.001,5.5)*.8
def cow(m,s=.34): f=hz(m); tt=t_(s); x=np.sign(np.sin(2*np.pi*f*tt))+np.sign(np.sin(2*np.pi*f*1.483*tt)); x=filt(x,f*.8,min(9000,f*6)); return np.tanh(env(x,.001,7)*1.5)*.6
def brass(m,s): x=filt(np.tanh((saws(hz(m),s,(-.006,0,.005))+saws(hz(m)/2,s)*.6)*1.6),120,2600); return x*np.minimum(1,t_(s)/.03)*np.minimum(1,(s-t_(s))/.05)
def choir(m,s): f=hz(m)*(1+.006*sine(5.2,s)); x=filt(saws(1,s)*0+sum(np.sin(np.cumsum(f*k)/SR*2*np.pi)/k**.9 for k in range(1,9)),350,2800); return x*np.minimum(1,t_(s)/.12)*np.minimum(1,(s-t_(s))/.15)*.4
def twang(m,s=.7): f=hz(m)*(1+.05*np.exp(-t_(s)*28)); return env(filt(np.tanh(sum(np.sin(2*np.pi*np.cumsum(f*k)/SR)/k for k in range(1,12))*1.4),180,4200),.001,5.5)
def reverse(s): return swell(filt(noise(s),1500,9000),3)*.6
# ---------- the run
for i in range(12):
    b=i/2; add(mus,string(R+12+[0,0,0,3,0,0,5,0,7,5,3,2][i],BT*.6,2300),B(b),.5,.25*(-1)**i); add(mus,string(R+24+[0,0,0,3,0,0,5,0,7,5,3,2][i],BT*.4,3000),B(b),.18,-.25*(-1)**i)
for i in range(6): add(drm,kick(),B(i),.62+.05*i); add(mus,bass8(R-12,BT*.9),B(i),.42)
for i in range(24): add(drm,hat(),B(i/4),.22+.012*i,.3)
for i in range(8): add(drm,snare(),B(4+i/4),.16+.055*i)
add(mus,pad(R,B(6)+.4,900),0,.35); add(sfx,riser(B(3.6)),B(2.4),.85); add(sfx,reverse(.8),B(6.24)-.8,.6)
# ---------- the logo
T=B(6)+.1
for x,g in((boom(),1.),(braam(R-12,2.6),.95),(braam(R,2.2),.4),(crash(),.4),(sub(),.6)): add(mus,x,T,g)
[add(mus,choir(R+k,1.25),T,.35,p) for k,p in((24,-.3),(31,.3),(27,0))]; add(sfx,riser(.6),B(9)-.6,.6)
# ---------- the drop: phonk drums, sliding bass, cowbells
RIFF=[0,None,12,None,10,12,None,7, 0,None,12,None,15,14,12,10]; ROOT=[0,0,-4,-2]
def drop(a,b,mel=1.,full=1.):
    k0=int(a*4)
    for q in range(k0,int(b*4)):
        t=B(q/4); s16=q%16; bar=(q//16)%4; r=R+ROOT[bar]
        if s16 in(0,3,6,8,10,14): add(drm,kick(),t,.95 if s16 in(0,8) else .72)
        if s16 in(4,12): add(drm,clap(),t,.8); add(drm,snare(),t,.35)
        add(drm,hat(s16%8==6),t,(.34 if q%2==0 else .2),.3)
        if s16 in(0,6,10): add(mus,bass8(r-12,BT*(1.35 if s16==0 else .95),r-12+(0 if s16<10 else 3)),t,.72)
        if q%2==0:
            m=RIFF[(q//2)%16]
            if m is not None and mel: add(mus,cow(R+36+m+(ROOT[bar] if m==0 else 0)),t,.26*mel,.2*(-1)**(q//2)); add(mus,cow(R+24+m),t,.12*mel)
        if q%16==0: [add(mus,string(r+12+z,BT*3.6,1500),t,.24,(z-6)*.05) for z in(0,7,12)]
drop(9,37)
for i in range(13,18): [add(drm,snare(),B(i+j/4),.30-.10*(j%2),.15) for j in range(4)]
for b,m in((18,24),(18.75,27),(19.5,26),(20.25,24),(21,31),(22,24),(22.75,27),(23.5,29),(24.25,31),(25,34),(26,36)): add(mus,twang(R+m-12),B(b),.34,-.25)
for b,l in((28,(24,27,31)),(30,(20,24,27)),(32,(22,26,29))): [add(mus,choir(R+z,BT*2.1),B(b),.42,p) for z,p in zip(l,(-.4,0,.4))]
for i in range(16): add(drm,tom([88,88,120,70][i%4]),B(33+i/4),.5 if i%4 in(0,3) else .3,.4*(-1)**i)
for b in(9,13,18,28,33): add(drm,crash(),B(b),.42); add(mus,boom(),B(b),.55)
# ---------- the hunter
add(mus,pad(R-12,B(4)+.3,380),B(37),.75); add(mus,pad(R+1,B(3),700),B(38),.16); add(mus,boom(),B(37),.8)
for b in(37.3,38.7,40.0): add(sfx,heart(),B(b),.75)
for i in range(7): add(sfx,env(filt(noise(.05),2500,6000),.0005,9),B(37.5+i/2),.35,.3*(-1)**i)
add(mus,sting(),B(37)+1.08,.5); add(sfx,riser(.7),B(41)-.7,.7)
# ---------- gods and time
for b,m in((41,0),(43,-4),(45,-2)): add(mus,braam(R-12+m,2.2),B(b),.9); add(mus,boom(),B(b),.8); add(drm,crash(),B(b),.4); [add(mus,choir(R+m+z,BT*2),B(b),.4,p) for z,p in((24,-.4),(27,0),(31,.4))]
for q in range(41*4,48*4):
    t=B(q/4); m=[0,0,-4,-4,-2,-2,-2][int(q/4-41)]; add(mus,string(R+12+m+[0,7,12,7][q%4],BT*.3,2600),t,.42,.3*(-1)**q)
    if q%4==0: add(drm,drum(44,1.1),t,.75)
    if q%4==2: add(drm,tom(92),t,.5,.3)
for i in range(24): add(drm,snare(),B(46+i/12),.10+.026*i)
add(sfx,riser(B(3)),B(45),.9); add(sfx,reverse(.9),B(48)-.9,.6)
for i in range(6): add(sfx,clang(.55),B(45+i/2)+.01,.10,.35*(-1)**i)
# ---------- all five
drop(48,55,.8); add(mus,boom(),B(48),1.); add(drm,crash(),B(48),.6)
for b,l,m in((48,1.5,24),(49.5,.5,26),(50,1.5,27),(51.5,.5,26),(52,1,31),(53,.5,29),(53.5,.5,27),(54,1,26)): add(mus,brass(R+m,BT*l*.97),B(b),.42); add(mus,brass(R+m-12,BT*l*.97),B(b),.3); add(mus,choir(R+m+12,BT*l),B(b),.3)
# ---------- the end
for x,g in((boom(),1.1),(braam(R-12,2.4),1.),(crash(),.5),(sub(),.7)): add(mus,x,B(55),g)
[add(mus,choir(R+k,1.9),B(55),.4,p) for k,p in((24,-.3),(31,.3),(36,0))]; [add(mus,bell(R+36+m,2.),B(56)+i*.21,.22,.3*(-1)**i) for i,m in enumerate((0,7,12))]
# ---------- things you can hear happen
def pew(): s=.22; return env(np.tanh(sine(2400*np.exp(-t_(s)*13)+180,s)*2),.001,6)*.5
def punch(): x=thud()*1.1; put(x,0,env(filt(noise(.2),700,5000),.0005,16)*.9); put(x,0,env(sine(95+160*np.exp(-t_(.25)*50),.25),.001,8)); return x
def shot(): s=1.1; return env(filt(noise(s),200,8000),.0004,13)*1.6+env(filt(noise(s),60,500),.001,6)*1.1
def expl(): s=2.; return np.tanh((env(filt(noise(s),30,900),.002,5)*2.6+env(filt(noise(s),900,6000),.001,13)*.8+env(sine(40+50*np.exp(-t_(s)*8),s),.002,5)*.9)*1.2)
def horn(): s=1.5; return filt(sum(saws(f,s) for f in(311,370,466)),250,2600)*np.minimum(1,t_(s)/.07)*np.minimum(1,(s-t_(s))/.3)*.4
def crowd(s): x=filt(noise(s),350,2600)*(1+.3*sine(4,s)); return x*np.minimum(1,t_(s)/.1)*np.minimum(1,(s-t_(s))/.2)*.5
def engine(s): f=78+16*np.sin(t_(s)*5)+22*np.linspace(0,1,int(s*SR)); return filt(np.tanh((2*((np.cumsum(f)/SR)%1)-1)*2+filt(noise(s),80,600)*.6),60,1500)*np.minimum(1,t_(s)/.06)*np.minimum(1,(s-t_(s))/.1)*.5
for i in range(9): add(sfx,step(),.12+i*.27,.5,.2*(-1)**i)
for i in range(15): add(sfx,pew(),.15+i*.15,.26,rng.uniform(-.7,.7))
add(sfx,expl(),.75,.6,-.4); add(sfx,whoosh(.9),B(6)-.25,.8); add(sfx,shimmer(),B(8)+.05,.4)
for b in(13,18,28,33): add(sfx,whoosh(.5),B(b)-.3,.6); add(sfx,shimmer(),B(b)-.1,.22)
add(sfx,whoosh(.5),B(9)-.25,.7); add(sfx,crowd(B(4)),B(9),.5); add(sfx,whoosh(.35),B(9)+.05,.7)
for t in(B(9)+.30,B(11)+.34): add(sfx,punch(),t,1.5); add(sfx,clang(.7),t,.35); add(sfx,crowd(.7),t+.05,.5)
for d,g,p in((.02,.5,.5),(.14,.9,-.5),(.55,.9,.5),(.92,.9,-.4)): add(sfx,expl(),B(13)+d,g,p)
for i in range(5): add(sfx,step(),B(13)+.1+i*.3,.4)
add(sfx,thud(),B(16)+.05,.9); add(sfx,expl(),B(16)+.30,1.3); add(sfx,whoosh(.6),B(16),.5)
add(sfx,engine(B(4)),B(18),.7,-.2); add(sfx,horn(),B(18)+.5,.55,.3); add(sfx,whoosh(.7),B(22),.9); add(sfx,shot(),B(24)+.34,1.25); add(sfx,clang(1.3),B(24)+.5,.2,.4)
add(sfx,expl(),B(26)+.22,1.2); add(sfx,creak(),B(26),.5); add(sfx,horn(),B(26)+.1,.35); add(sfx,bones(),B(26)+.2,.6)
add(sfx,crowd(B(3)),B(28),.55); [add(sfx,step(),B(28)+i*.16,.35,rng.uniform(-.5,.5)) for i in range(8)]; add(sfx,whoosh(.4),B(31)-.05,.7); add(sfx,clang(),B(31)+.26,1.1); add(sfx,clang(1.35),B(31)+.32,.6)
[add(sfx,thud(),B(33)+i*.21,.6) for i in range(4)]; add(sfx,roar(),B(33)+.45,1.1); add(sfx,whoosh(.8),B(33)+.95,.9)
add(sfx,whoosh(.5),B(41)-.05,.8); add(sfx,roar(),B(41),.6); add(sfx,expl(),B(41)+.28,1.4); add(sfx,clang(),B(43)+.12,1.1); add(sfx,clang(1.25),B(43)+.17,.5); add(sfx,sting(),B(45),.35); add(sfx,bones(),B(45)+.2,.4)
for d,p in((.25,-.6),(.69,.6),(1.19,0),(1.75,-.5)): add(sfx,expl(),B(48)+d,.6,p)
for i in range(6): add(sfx,step(),B(48)+.2+i*.42,.45)
mus=verb(mus,HALL,.34); sfx=verb(sfx,ROOM,.45)
# the drums push everything else down a little on each hit
e=np.abs(drm).max(1); w=int(.012*SR); e=np.convolve(e,np.ones(w)/w,"same"); r_=np.zeros(n); g=0; a=np.exp(-1/(.11*SR))
from scipy.signal import lfilter
r_=np.minimum(1,lfilter([1-a],[1,-a],e)*3.2); duck=(1-.42*r_)[:,None]; rms=lambda x:np.sqrt((x**2).mean())
mix=mus/rms(mus)*.115*duck+drm/rms(drm)*.105+sfx/rms(sfx)*.085
i,j=int(B(37)*SR),int(B(41)*SR); f=int(.5*SR); mix[-f:]*=np.linspace(1,0,f)[:,None]**1.5; mix=sosfilt(butter(2,28,"high",fs=SR,output="sos"),mix,axis=0); mix=np.tanh(mix*1.5)/np.tanh(1.5); mix*=.92/np.abs(mix).max(); sf.write("mix.wav",mix,SR)
for a,b in((0,6),(6,9),(9,13),(13,18),(18,28),(28,33),(33,37),(37,41),(41,48),(48,55),(55,60)): s=mix[int(B(a)*SR):int(B(b)*SR)]; print(a,b,"loud %.1f dB peak %.2f"%(20*np.log10(rms(s)),np.abs(s).max()))
