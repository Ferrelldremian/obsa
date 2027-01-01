"cut, sound and words for Part 2"
import cv2,json,glob,re,subprocess,sys,numpy as np,soundfile as sf
from PIL import Image,ImageDraw,ImageFont
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
from lines import SHOTS
from comp import whole
D=json.load(open('voice/dur.json'));AT={};SH=[];TX={};WHO={};t=0.
for n,L,x in SHOTS:
    a=t
    for l,w,s,p in L:t+=p;AT[l]=t;TX[l]=s;WHO[l]=w;t+=D[l]
    t+=x;SH.append((n,a,t))
END=t;TITLE=6.2;TOT=END+TITLE;at=lambda l,o=0.:AT[l]+o;T=lambda n,k=0:[s for s in SH if s[0]==n][k];en_=lambda l:AT[l]+D[l]
# ---------- sound
SR=48000;rn=np.random.default_rng(4);sos=lambda f,b,n=2:butter(n,f,b,fs=SR,output='sos');N_=int((TOT+1)*SR);tt=lambda d:np.arange(int(d*SR))/SR
class Mix:
    def __init__(s):s.b=np.zeros((N_,2))
    def add(s,a,t,g=1.,p=0.):
        i=int(t*SR);a=a[:max(0,N_-i)];s.b[i:i+len(a),0]+=a*g*min(1,1-p);s.b[i:i+len(a),1]+=a*g*min(1,1+p)
def verb(x,d=1.6,g=.25):
    n=int(d*SR);h=rn.normal(0,1,(n,2))*np.exp(-np.linspace(0,7,n))[:,None];h=sosfilt(sos([250,4200],'band'),h,axis=0);h/=np.sqrt((h**2).sum(0));return x+g*np.stack([fftconvolve(x[:,i],h[:,i])[:len(x)] for i in(0,1)],1)
nz=lambda d:rn.normal(0,1,int(d*SR));band=lambda a,lo,hi:sosfilt(sos([lo,hi],'band'),a)
f0=lambda m:440*2**((m-69)/12)
def pad(ms,d,cut=900,g=1.):
    u=tt(d);a=sum(sum(np.sin(6.2832*f0(m)*(1+q)*u*k+rn.random()*6)/k**1.6 for k in(1,2,3,4)) for m in ms for q in(-.0016,.0016));e=np.minimum(1,u/1.8)*np.minimum(1,(d-u)/2.2).clip(0);return sosfilt(sos(cut,'low'),a)*e*g/len(ms)
def bell(m,d=2.4,g=1.):u=tt(d);f=f0(m);return (np.sin(6.2832*f*u)+.35*np.sin(6.2832*f*3.01*u)*np.exp(-u*6)+.12*np.sin(6.2832*f*6.2*u)*np.exp(-u*14))*np.exp(-u*1.9)*np.minimum(1,u*400)*g
def hum(ns,g=1.):   # Fuse hums through tin
    o=np.zeros(int((sum(d for _,d in ns)+.3)*SR));p=0
    for m,d in ns:u=tt(d+.12);f=f0(m)*(1+.006*np.sin(6.2832*5.2*u)*np.minimum(1,u*2));ph=np.cumsum(f)/SR*6.2832;a=(np.sin(ph)+.4*np.sin(2*ph)+.25*np.sin(3*ph)+.1*np.sin(5*ph))*np.minimum(1,u/.07)*np.minimum(1,(d+.12-u)/.12);o[p:p+len(a)]+=a;p+=int(d*SR)
    return band(o,300,3200)*g
mu,fx,vo,am=Mix(),Mix(),Mix(),Mix();L2=lambda n,o=0.,k=0:T(n,k)[1]+o
WAKE=1.45                                                    # the bar stands still until here, then all the sound comes back
def onoff(x,t0,t1=.5):e=np.clip((np.arange(len(x))/SR-t0)/t1,0,1);return x*(e[:,None] if x.ndim>1 else e)
ra=np.stack([band(rn.normal(0,1,N_),500,5200)*.55+sosfilt(sos(300,'low'),rn.normal(0,1,N_))*.5 for _ in(0,1)],1);am.b+=onoff(ra,WAKE,.25)*.011
for q in np.arange(WAKE,END+3,.085):q+=rn.random()*.08;m=rn.integers(84,101);fx.add(bell(m,.07)*np.exp(-tt(.07)*70),q,.0045*rn.random(),rn.uniform(-.9,.9))
G_=[];[G_.append(resample_poly(sf.read(f'voice/g/{i:02d}.wav')[0],2,1)) for i in range(12)]
q=WAKE-1.2;k=0;gb=Mix()
while q<END+1:
    a=G_[(k*5)%12];a=sosfilt(sos([220,1500],'band'),a);a=a/np.abs(a).max()
    st=max(0,int((WAKE-q)*SR));aa=a[st:].copy()
    if len(aa)>4000:aa[:300]*=np.linspace(0,1,300);gb.add(aa,max(q,WAKE),.5+.5*rn.random(),rn.uniform(-.8,.8))
    q+=rn.uniform(.8,1.9);k+=1
am.b+=gb.b*.040
for q in np.arange(WAKE+.3,END,1.15):
    q+=rn.random();m=rn.integers(85,97)
    if rn.random()<.72:fx.add(bell(m,.35)*np.exp(-tt(.35)*16),q,.012+.016*rn.random(),rn.uniform(-.8,.8))
fx.add(bell(105,2.6)*np.minimum(1,tt(2.6)*1.2),0.,.010);fx.add(band(nz(.5),300,6000)*np.linspace(0,1,int(.5*SR))**3,WAKE-.48,.10)
def step(t,g=1.,p=0.):fx.add(band(nz(.16),90,600)*np.exp(-tt(.16)*34),t,.20*g,p);fx.add(band(nz(.07),900,3800)*np.exp(-tt(.07)*70),t,.022*g,p)
def rub(t,d,g=.05,lo=700,hi=3800,p=0.):fx.add(band(nz(d),lo,hi)*np.sin(np.linspace(0,np.pi,int(d*SR)))**.7,t,g,p)
def thud(t,g=.3,f=70):u=tt(.3);fx.add(np.sin(6.2832*f*u*(1-.4*u))*np.exp(-u*18)*np.minimum(1,u*400),t,g);fx.add(band(nz(.08),200,2200)*np.exp(-tt(.08)*50),t,g*.35)
t0=L2('HAND');rub(t0+2.9,1.5,.022,400,2500);thud(t0+4.5,.10,90)
t0=L2('TWO1')
for k in range(5):step(t0+.05+k*.58,.7,-.4+.08*k)
for k in range(4):rub(t0+.3+k*.66,.5,.050,900,4200,-.3)
t0=L2('SODA')                                                # the bubbles remember
fx.add(bell(98,3.)*np.minimum(1,tt(3.)*.8),t0+.1,.012)
for k in range(150):q=t0+2.9+5.4*rn.random()**.7;m=rn.uniform(90,108);u=tt(.035);fx.add(np.sin(6.2832*f0(m)*u*(1+6*u))*np.sin(np.pi*u/.035),q,.016*rn.random())
fx.add(band(nz(5.6),4000,12000)*np.minimum(1,tt(5.6)*.8),t0+2.9,.007)
t0=L2('BOWLS')
for k in range(7):step(t0+.6+k*.47,.7,-.4+.1*k);step(t0+.83+k*.47,.5,-.5+.1*k) if k<7 else 0
for k in range(3):rub(t0+4.9+k*.42,.3,.045,600,3000,.1)
thud(t0+6.8,.10,110)
a=sf.read('voice/g/laugh0.wav')[0];a=resample_poly(a,2,1);a=sosfilt(sos([250,2000],'band'),a);fx.add(a/np.abs(a).max(),L2('TEN2',2.3,1),.055,.6);a=sf.read('voice/g/laugh1.wav')[0];a=resample_poly(a,2,1);a=sosfilt(sos([300,2300],'band'),a);fx.add(a/np.abs(a).max(),L2('TEN2',2.8,1),.030,.4)
t0=L2('POST');rub(t0+.3,.5,.035);rub(t0+1.5,.7,.025)
t0=L2('MEAS')
thud(t0+1.45,.14,120);[rub(t0+2.65+k*.5,.46,.060,1800,7000) for k in range(3)]
t0=L2('LINE');rub(t0+.95,.35,.07,1800,7000);rub(t0+1.55,.28,.06,1800,7000);rub(t0+2.0,.42,.07,1800,7000)
t0=L2('POCKET');rub(t0+.35,.5,.05,1200,6000);thud(t0+1.0,.06,160);rub(t0+2.,.5,.03);fx.add(bell(100,.12)*np.exp(-tt(.12)*60),t0+3.1,.05)
def squeak(t,d=.34,g=.05,f=1500):u=tt(d);w=np.sin(6.2832*np.cumsum(f*(1+.22*np.sin(np.pi*u/d)+.02*np.sin(6.2832*31*u)))/SR);fx.add((w+.4*np.sign(w)*np.abs(w)**.3)*np.sin(np.pi*u/d)**.6,t,g,.45)
t0=L2('TEN4');squeak(t0+3.3);squeak(t0+3.95,.28,.05,1650);t0=L2('LAST');squeak(t0+.55,.3,.045,1550);squeak(en_('m30')+.55,.4,.05,1480)
for k in range(5):fx.add(bell(80+rn.integers(0,7),.2)*np.exp(-tt(.2)*26),L2('LAST',.2)+k*.42,.028,.45)
ee=np.arange(N_)/SR;am.b*=(1.5+1.9*np.clip(1-(ee-L2('TWO1',1.))/3.,0,1))[:,None]
# music: a few warm notes, never under an important word
def pn(m,g=1.,d=4.):u=tt(d);f=f0(m);return sum(np.sin(6.2832*f*h*u*(1+.0004*h*h))*np.exp(-u*(1.+.55*h))/h**1.5 for h in range(1,7))*np.minimum(1,u*220)*g
def play(t,N,g=.06):[mu.add(pn(m),t+o,g*(1 if m>56 else .8),(m-64)/50) for o,m in N]
t0=L2('MOTH1');mu.add(pad((45,52,57),12,500),t0+.9,.075)
t0=L2('BOWLS');play(t0+.6,((0,57),(.05,64),(1.1,67),(2.2,69),(3.5,64),(4.9,62),(6.0,60)),.055);mu.add(pad((45,52,60),9,600),t0+.3,.05)
t0=L2('TEN3');mu.add(pad((38,45),11,300),t0+.5,.10);t0=L2('MOTH3');play(t0+1.6,((0,50),(.04,57),(1.8,65),(3.2,64)),.055)
t0=L2('MOTH3',0,1);mu.add(pad((41,48,57),13,520),t0+.2,.055);mu.add(pad((43,50,55,59),11,560),t0+12.,.055)
t0=at('m19');play(t0-.2,((0,45),(.04,52),(1.6,60),(2.4,64),(3.9,67),(5.2,69),(6.9,72),(8.1,71)),.060);mu.add(pad((45,52,57,60),14,760),t0-.4,.075)
t0=L2('MEAS');play(t0+1.,((0,53),(.04,60),(.9,65),(1.8,69),(2.9,67)),.045)
t0=L2('LINE');play(t0+3.1,((0,41),(.05,48),(.9,57),(1.7,60),(2.6,64),(5.4,65),(6.2,64),(7.,60)),.060);mu.add(pad((41,48,57,60),12,800),t0+2.9,.085)
t0=L2('POCKET');ch=((48,55,60,64),(45,52,60,64),(41,48,57,65),(43,50,59,62))
for i,c_ in enumerate(ch):mu.add(pad(c_,6.4,900),t0+i*4.3,.085);play(t0+i*4.3,((.1,c_[0]),(.15,c_[1]),(1.1,c_[2]+12),(2.1,c_[3]+12),(3.2,c_[2]+19 if i!=2 else 72)),.045)
t0=END-1.6;mu.add(pad((48,55,64,67,72),8.5,1300),t0,.15);play(t0+.5,((0,48),(.04,55),(.7,64),(1.4,67),(2.1,72),(3.2,76)),.080)
for l in AT:
    a,r=sf.read(f'voice/{l}.wav');a=resample_poly(a,2,1);vo.add(a,AT[l],1.5,{'t':-.08,'m':.08}[WHO[l]])
env=np.abs(vo.b).max(1);k=int(.3*SR);du=np.convolve(env[::60],np.ones(k//60)/(k//60),'same');du=np.clip(np.interp(np.arange(N_),np.arange(len(du))*60,du)*9,0,1)[:,None]
x=verb(mu.b,2.4,.35)*(1-.35*du)+am.b*(1-.35*du)+verb(fx.b,1.3,.25)+verb(vo.b,.9,.07);n=int(TOT*SR);x=x[:n];x[-int(1.8*SR):]*=np.linspace(1,0,int(1.8*SR))[:,None];x=np.tanh(x*1.15/max(.35,np.abs(x).max()*.9));sf.write('mix.wav',x*.9,SR)
if len(sys.argv)>2:sys.exit()
# ---------- picture
W,H=1280,720;BB='bebas.ttf';BA='barlow500.ttf';Fo=lambda p,s:ImageFont.truetype(p,s)
def lab(s,f,col,sh=5,pad_=24,sp=0):
    im=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(im);L=s.split('\n');hh=f.size*1.18;w=max(d.textlength(q,font=f) for q in L);im=Image.new('RGBA',(int(w)+pad_*2,int(hh*len(L))+pad_*2),(0,0,0,0));S_=Image.new('L',im.size,0);d=ImageDraw.Draw(im);ds=ImageDraw.Draw(S_)
    for i,q in enumerate(L):x=(im.width-d.textlength(q,font=f))/2;ds.text((x,pad_+i*hh),q,font=f,fill=255,stroke_width=3,stroke_fill=255)
    a=cv2.GaussianBlur(np.array(S_),(0,0),sh).astype(np.float32);al=np.clip(a*1.3,0,215).astype(np.uint8);b=Image.fromarray(np.dstack([np.zeros_like(al)]*3+[al]),'RGBA');d=ImageDraw.Draw(b)
    for i,q in enumerate(L):x=(im.width-d.textlength(q,font=f))/2;d.text((x,pad_+i*hh),q,font=f,fill=(*col,255))
    return np.array(b)
def put(c,im,x,y,a):
    x,y=int(x),int(y);h,w=im.shape[:2];m=im[...,3:].astype(np.float32)/255*a;c[y:y+h,x:x+w]=c[y:y+h,x:x+w]*(1-m)+im[...,2::-1].astype(np.float32)*m
def wrap(s,f):
    if f.getlength(s)<920:return s
    w=s.split();best=min(range(1,len(w)),key=lambda i:abs(f.getlength(' '.join(w[:i]))-f.getlength(' '.join(w[i:]))));return ' '.join(w[:best])+'\n'+' '.join(w[best:])
fs=Fo(BA,36);SUB=[(AT[l]-.05,AT[l]+D[l]+.45,lab(wrap(TX[l],fs),fs,{'t':(255,255,255),'m':(222,204,255)}[WHO[l]])) for l in AT]
DIS=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);YY,XX=np.mgrid[0:432,0:768].astype(np.float32)
def between(a,b,n):
    ga,gb=(cv2.cvtColor(x,cv2.COLOR_BGR2GRAY) for x in(a,b));f=DIS.calc(ga,gb,None);g=DIS.calc(gb,ga,None);o=[]
    for i in range(1,n):k=i/n;o.append(cv2.addWeighted(cv2.remap(a,XX-f[...,0]*k,YY-f[...,1]*k,1,borderMode=1),1-k,cv2.remap(b,XX-g[...,0]*(1-k),YY-g[...,1]*(1-k),1,borderMode=1),k,0))
    return o
PUSH=dict(WIDE=(1.0,1.16,-.05,-.1),HAND=(1.,1.10,.1,.15),TWO1=(1.0,1.04,0,0),SODA=(1.,1.14,.25,.1),MOTH1=(1.,1.05,.05,0),TEN1=(1.,1.05,.05,-.1),BOWLS=(1.06,1.0,0,0),MOTH2=(1.,1.04,0,0),TEN2=(1.,1.05,.1,0),TEN3=(1.,1.08,.1,0),MOTH3=(1.,1.08,0,0),TWO2=(1.,1.05,0,0),POST=(1.,1.05,.1,0),MEAS=(1.0,1.05,.1,-.1),MEAS2=(1.,1.05,0,0),LINE=(1.,1.10,-.1,-.15),POCKET=(1.,1.07,0,0),TEN4=(1.,1.06,0,0),LAST=(1.,1.05,-.2,0))
vg=(1-.30*np.clip(np.hypot(*np.meshgrid(np.linspace(-1,1,W),np.linspace(-1,1,H)*.8))-.45,0,1))[...,None].astype(np.float32);gr=[cv2.resize(rn.normal(0,3.2,(H//2,W//2)).astype(np.float32),(W,H))[...,None] for _ in range(7)]
def frames():
    for i,(n,a,b) in enumerate(SH):
        P=sorted(glob.glob(f'pic/S{i:02d}_*[0-9].jpg'));no=[int(re.findall(r'_(\d+)\.',p)[0]) for p in P];f0,f1=round(a*24),round(b*24);I=[whole(p,f'pic/P{i:02d}.jpg') for p in P];q=[]
        for x,y_,k,l in zip(I[:-1],I[1:],no[:-1],no[1:]):q+=[x]+between(x,y_,l-k)
        q=(q+[I[-1]]*8)[:f1-f0];z0,z1,dx,dy=PUSH[n]
        for k,im in enumerate(q):u=k/max(1,len(q)-1);u=.5*u+.5*u*u*(3-2*u);z=z0+(z1-z0)*u;s=W/768*z;M=np.float32([[s,0,W/2-384*s-dx*W/2*(z-1)],[0,s,H/2-216*s-dy*H/2*(z-1)]]);yield cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=1)
        print(n,len(P),flush=True)
loc=lab('THE LAST GLASS, THE SAME NIGHT',Fo(BB,44),(255,226,190));ti=lab('BOUNTY BELOW',Fo(BB,170),(255,240,222),9);t2=lab('PART 2: SAY IT SO I CAN HEAR',Fo(BB,60),(255,170,80));cr=lab('Animated draft. Computer voices.',Fo(BA,26),(170,170,178))
o=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','24','-i','-','-i','mix.wav','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-af','loudnorm=I=-17:TP=-1.5','-ar','48000','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
def look(im,i):
    b=im.astype(np.float32);b+=.55*(b-cv2.GaussianBlur(b,(0,0),1.5));s=cv2.resize(im,(320,180)).astype(np.float32);g=cv2.resize(cv2.GaussianBlur(np.maximum(s-150,0),(0,0),7),(W,H));return (b+g*.42)*vg+gr[i%7]
last=None;i=0
for im in frames():
    t=i/24;c=look(im,i);c*=min(1,t/1.6);last=im
    if 2.2<t<7.:put(c,loc,40,H-130,min(1,(t-2.2)/.6,(7.-t)/.6))
    for a,b,s in SUB:
        if a<=t<b:put(c,s,(W-s.shape[1])/2,H-s.shape[0]-22,min(1,(t-a)/.12+.1,(b-t)/.15))
    c*=min(1,max(0,(END-t)/1.4)*.72+.28) if t>END-1.4 else 1
    o.stdin.write(c.clip(0,255).astype(np.uint8).tobytes());i+=1
while i<TOT*24:
    t=i/24-END;c=look(last,i)*(.28*max(.0,1-t/2.5)+.0);put(c,ti,(W-ti.shape[1])/2,215,min(1,max(0,t-.3)/1.,max(0,TITLE-t)/1.2));put(c,t2,(W-t2.shape[1])/2,408,min(1,max(0,t-1.3)/.9,max(0,TITLE-t)/1.2));put(c,cr,(W-cr.shape[1])/2,620,min(1,max(0,t-2)/.9,max(0,TITLE-t)/1.2));o.stdin.write(c.clip(0,255).astype(np.uint8).tobytes());i+=1
o.stdin.close();print('done',o.wait(),i/24)
