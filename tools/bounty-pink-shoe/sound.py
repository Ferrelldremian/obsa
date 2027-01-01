"music and sounds, all made here. python3 sound.py -> mix.wav"
import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
from shots import *
SR=48000;rn=np.random.default_rng(7);M=int((T+2)*SR);tt=lambda d:np.arange(int(d*SR))/SR;so=lambda k,f,b:butter(k,f,b,fs=SR,output='sos');nz=lambda d:rn.normal(0,1,int(d*SR));bp=lambda x,a,b,k=2:sosfilt(so(k,[a,b],'band'),x);lp=lambda x,f,k=2:sosfilt(so(k,f,'low'),x);hp=lambda x,f,k=2:sosfilt(so(k,f,'high'),x);nm=lambda x:x/(np.abs(x).max()+1e-9)
class Bus:
    def __init__(s):s.b=np.zeros((M,2))
    def add(s,a,t,g=1.,pan=0.):
        i=int(t*SR);n=min(len(a),M-i)
        if n>0:s.b[i:i+n]+=np.stack([a[:n]*np.sqrt(.5*(1-pan)),a[:n]*np.sqrt(.5*(1+pan))],1)*1.2*g
def rev(x,d=1.6,g=.2,br=4500):
    n=int(d*SR);ir=np.stack([lp(rn.normal(0,1,n),br)*np.exp(-np.arange(n)/SR*4.6/d) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0));return x+g*np.stack([fftconvolve(x[:,i],ir[:,i])[:len(x)] for i in(0,1)],1)
mu,fx,am,vo=Bus(),Bus(),Bus(),Bus();AT={s['n']:s for s in TL};at=lambda n,x=0:AT[n]['t']+x;L=lambda n,i,x=0:AT[n]['t']+AT[n]['E'][i]+x
# the city outside, the whole time; louder outside than in the heel
u=tt(T);w=nm(lp(nz(T),240));hum=w*(.7+.3*np.sin(u*.23));rain=nm(hp(nz(T),2200)*(.8+.2*np.sin(u*.31)));g=np.full(len(u),.34)
for n in('ext','out'):a,b=at(n),at(n)+AT[n]['d'];g=np.maximum(g,np.clip(np.minimum((u-a+.25)/.5,(b+.25-u)/.5),0,1))
am.add(hum,0,.085);am.add(rain*g,0,.030)
for k in range(9):x=rn.uniform(0,T-4);d=3.5;q=tt(d);am.add(nm(lp(nz(d),420)*np.sin(np.pi*q/d)**2),x,.05,rn.uniform(-.8,.8))      # something big goes by
# the tubes: a buzz while they are lit, a click and a flutter when they come on
def buzz(d):q=tt(d);return nm(np.sign(np.sin(6.2832*100*q))*.35+np.sin(6.2832*100*q)+.5*np.sin(6.2832*200*q+1)+.3*np.sin(6.2832*300*q)+.25*bp(nz(d),2500,5200))*np.minimum(1,q/.05)*np.minimum(1,(d-q)/.03)
def click(d=.16):q=tt(d);return nm(hp(nz(d),1500)*np.exp(-q*170)+.9*np.sin(6.2832*150*q)*np.exp(-q*55))
on_prev=None
for s in TL:
    for a,b,c in s['seg']:
        out=s['n'] in('ext','out')
        if c:fx.add(buzz((b-a)/24),s['t']+a/24,.020 if not out else .026)
        if on_prev is not None and c!=on_prev:fx.add(click(),s['t']+a/24,.16,.1)
        if on_prev is not None and c and not on_prev:
            for o in(.05,.10):fx.add(click(.08),s['t']+a/24+o,.07,.2)
        on_prev=c
def squeak(f=1900,d=.16):q=tt(d);return nm(np.sin(6.2832*np.cumsum(f+500*np.sin(np.pi*q/d))/SR)+.4*np.sin(6.2832*np.cumsum(2.02*(f+500*np.sin(np.pi*q/d)))/SR))*np.sin(np.pi*q/d)**1.2
def metal(f=420,d=.5,k=9.):q=tt(d);return nm(sum(np.sin(6.2832*f*m*q+m)*np.exp(-q*k*(.7+.3*m))*g for m,g in((1,1),(2.31,.6),(3.87,.45),(5.3,.3)))+hp(nz(d),1800)*np.exp(-q*120)*.7)
def thud(d=.3):q=tt(d);return nm(np.sin(6.2832*(70*q+40*(1-np.exp(-q*40))/40))*np.exp(-q*16)+.5*lp(nz(d),700)*np.exp(-q*30))
def rustle(d=.5):q=tt(d);return nm(bp(nz(d),900,6000)*np.sin(np.pi*q/d)**.7*(.35+.65*(np.repeat(rn.random(int(d*40)+2),SR//40)[:len(q)]>.55)))
def pencil(d):q=tt(d);return nm(bp(nz(d),1800,5200)*(.35+.65*np.abs(np.sin(6.2832*3.1*q+2*np.sin(q*3)))))
# he climbs up: wheel, rungs, hands, bag
for o,g in((.15,.10),(.62,.12),(.95,.11),(6.1,.03)):fx.add(squeak(rn.uniform(1750,2050)),at('climb',o),g,-.55)
for o,f in((1.15,380),(1.9,410),(2.55,395),(3.3,430),(3.95,400),(4.8,440)):fx.add(metal(f,.45),at('climb',o),.11,-.5)
fx.add(thud(),at('climb',5.0),.20,-.4);fx.add(rustle(.6),at('climb',4.4),.05,-.5)
def breath(d,g=1):q=tt(d);return nm(bp(nz(d),420,2300)*np.sin(np.pi*q/d)**1.4)*g
for o in(5.6,6.4,7.3,8.7,9.6):fx.add(breath(.45),at('climb',o),.030,-.4)
for o in(.1,.8,3.6,4.3):fx.add(breath(.5),at('rookA',o),.040,-.1)
def servo(d=.5,a=260,b=420):q=tt(d);f=a+(b-a)*np.sin(np.pi*q/d);return nm(np.sin(6.2832*np.cumsum(f)/SR)+.4*np.sin(6.2832*np.cumsum(f*2.01)/SR))*np.sin(np.pi*q/d)
fx.add(servo(.6),L('both','a4',-.55),.020,-.2);fx.add(servo(.7),at('shake',.5),.022);fx.add(metal(900,.2,22),at('shake',1.35),.05)
for o in(1.7,2.1,2.5,2.9):fx.add(metal(1100,.12,30),at('shake',o),.022)
# bread, and small steps in the dark
fx.add(rustle(.5),at('bread',.2),.05,.4);fx.add(rustle(.4),at('bread',1.5),.03,-.4);fx.add(rustle(.4),at('bread',7.1),.03,-.4)
for i in(1,3):
    a,b,_=AT['bread']['seg'][i];x0,x1=a/24+.35,b/24-.25
    for k,x in enumerate(np.arange(x0+.1,x1-.05,.185)):fx.add(metal(640+40*(k%2),.16,26),at('bread',x),.060,-.05+.1*i)
for n,i in(('fuseA','c1'),('fuseB','c4'),('fuseC','e4'),('fuseD','f3')):fx.add(servo(.55,240,360),L(n,i,-.65),.014)
# drawing: thin lines first, then hard and black
fx.add(pencil(4.3),at('paper',.25),.030,-.05);d0=5.9;fx.add(pencil(L('paper','d2',2.0)-at('paper',d0)),at('paper',d0),.055,-.1)
for x in np.arange(d0,AT['paper']['E']['d2']+1.9,.21):fx.add(thud(.1),at('paper',x),.018,-.1)
fx.add(rustle(1.1),at('bun',2.6),.06,-.2);fx.add(rustle(.9),at('bun',5.3),.05,-.2)
# a few soft notes. Fuse's five notes come once, at the very end
def note(n,d=3.2,k=1.):q=tt(d);f=440*2**((n-69)/12);return sum(np.sin(6.2832*f*m*q*(1+.0003*m*m))*np.exp(-q*(1.1+.8*m)*k)/m**1.6 for m in range(1,7))*(1-np.exp(-q*300))
def pad(ns,d,br=700):
    q=tt(d);x=np.zeros(len(q))
    for n in ns:
        for dt in(-.08,.07):x+=2*((440*2**((n-69+dt)/12)*q+rn.random())%1)-1
    return nm(lp(x,br))*np.minimum(1,q/2.)*np.minimum(1,(d-q)/2.)
P_=[((45,52,57),0,15),((41,48,57),24,14),((43,50,59),36,14),((45,52,60),50,18),((41,48,57),70,13),((38,50,53),80,16),((45,52,57),96,16),((41,53,60),110,16),((43,55,59),122,10),((48,55,60),128,T-128)]
for ns,a,d in P_:
    if d>3:mu.add(pad(ns,min(d,T-a)),a,.040)
for n,i,x,k in(('ext',None,1.2,69),('ext',None,3.4,64),('ext',None,5.2,60),('climb','n2',2.6,57),('shake',None,2.4,64),('shake',None,3.2,67),('bread',None,2.0,60),('bread',None,5.0,64),('bread',None,8.9,69),('fuseA','c2',2.9,71),('quiet',None,2.0,57),('quiet',None,3.2,53),('paper',None,7.4,50),('fuseC','e4',3.0,57),('pair','f2',2.7,64),('pair','f2',3.3,69),('tenB','f4',2.7,72),('tenB','f4',3.3,76),('bun',None,1.6,64),('bun',None,4.6,57),('bun',None,7.0,53)):
    mu.add(note(k),(L(n,i,x) if i else at(n,x)),.075,rn.uniform(-.25,.25))
for o,k in zip((1.2,1.75,2.3,2.95,3.9),(57,60,64,67,72)):mu.add(note(k,4.5,.7),at('out',o),.11)
for s in TL:
    for i,x in s['E'].items():
        a,r=sf.read(f'voice/{i}.wav');a=resample_poly(a,2,1);vo.add(a,s['t']+x,1.,{'rook':-.18,'fuse':-.04,'ten':.10}[V[i]['who']] if i[0]!='n' else 0.)
n=int(T*SR);e=np.abs(vo.b).max(1);du=np.convolve(e[::100],np.ones(160)/160,'same');du=np.clip(np.interp(np.arange(M),np.arange(len(du))*100,du)*8,0,1)[:,None]
x=rev(mu.b,2.6,.30)*(1-.35*du)+rev(fx.b,.9,.16)+am.b*(1-.25*du)+rev(vo.b,.45,.07,3800)*1.05;x=x[:n];f=int(.8*SR);x[:f//2]*=np.linspace(0,1,f//2)[:,None];x[-f:]*=np.linspace(1,0,f)[:,None];x=np.tanh(x*1.5)/1.5;x*=.86/np.abs(x).max();sf.write('mix.wav',x.astype(np.float32),SR);print('len',round(T,2),'rms dB',20*np.log10(np.sqrt((x**2).mean())))
