"cut, sound and words for New Rubbish"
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
END=t;TITLE=6.2;TOT=END+TITLE;at=lambda l,o=0.:AT[l]+o;T=lambda n,k=0:[s for s in SH if s[0]==n][k]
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
mu,fx,vo,am=Mix(),Mix(),Mix(),Mix()
# the market far away: voices without words, a low hum, drips, a grinder now and then
c=np.zeros(N_)
for k in range(7):e=np.interp(np.arange(N_),np.arange(0,N_+SR//5,SR//5),rn.random(N_//(SR//5)+2)**2);c+=band(rn.normal(0,1,N_),220+90*k,420+170*k)*e
am.b[:,0]=c*.020;am.b[:,1]=np.roll(c,2100)*.020;am.b+=(sosfilt(sos(95,'low'),rn.normal(0,1,N_))*.10)[:,None]
for q in np.arange(2,END,3.7):fx.add(bell(96+rn.integers(0,7),.25)*np.exp(-tt(.25)*22),q+rn.random()*2,.03,rn.uniform(-.8,.8))
for q in(5.2,47.,88.):fx.add(band(nz(.9),2500,7000)*np.sin(np.linspace(0,np.pi,int(.9*SR))),q,.012,.6)
SP,CY=.83,.62/.6/.83
def step(t,g=1.):fx.add(band(nz(.16),90,700)*np.exp(-tt(.16)*34),t,.34*g);fx.add(band(nz(.07),1500,6000)*np.exp(-tt(.07)*70),t,.05*g)
for n in('WALK','PASS','AWAY'):
    _,a,b=T(n);k=0
    while a+.1+k*CY/2<(b if n!='PASS' else a+4.2):q=k*CY/2;step(a+.1+q,(1-.6*q/(b-a)) if n!='PASS' else .9);k+=1
    if n=='AWAY':
        for k in range(int((b-a)/(CY/3))):fx.add(bell(88+(k%2)*2,.12)*np.exp(-tt(.12)*45),a+.05+k*CY/3,.06*(1-.06*k*.5 if k<16 else .5),.2)
TUNE=[(62,.62),(64,.62),(67,.62),(69,.70)]
fx.add(hum(TUNE),T('PASS')[1]+.75,.085,.25);fx.add(hum(TUNE[:2]),T('PASS')[1]-2.0,.035,.3)
L0=T('LIFT')[1]
for q,d,g in((.9,.9,.16),(2.9,.35,.20)):fx.add(band(nz(d),700,5200)*(.4+.6*np.abs(np.sin(tt(d)*38)))*np.sin(np.linspace(0,np.pi,int(d*SR))),L0+q,g)
for m,g in((52,.10),(59,.07),(71,.04)):fx.add(bell(m,1.6),L0+3.05,g,-.3)
for q in np.arange(.4,1.5,.12):fx.add(band(nz(.03),1800,7000)*np.exp(-tt(.03)*120),at('f4',-1.6)+q,.07)          # shutters
fx.add(band(nz(.5),300,2500)*np.exp(-tt(.5)*6),T('OUT')[1]+1.3,.14);fx.add(bell(55,1.),T('OUT')[1]+1.5,.07)
for q in np.arange(1.3,2.7,.17):fx.add(bell(86+rn.integers(0,5),.14)*np.exp(-tt(.14)*30),T('OUT')[1]+q,.035)
# music: almost nothing, it leaves room
CH=[(50,57,62),(47,54,62),(43,50,59),(45,52,57)]
mu.add(pad(CH[0],12.5,600),0,.10);mu.add(pad((38,50,57),9,500),T('TEN1')[1],.05)
q=at('f4',-1.);k=0
while q<T('TEN3')[1]-1:mu.add(pad(CH[k%4],9.6,700),q,.075);q+=7.5;k+=1
mu.add(pad((47,54,57,62),9,900),at('f12',.6),.11)
for i,(m,o) in enumerate(((74,0),(76,.9),(79,1.8),(81,2.8))):mu.add(bell(m,3),at('f13',.2)+o,.035,.3*(-1)**i)
h=T('OUT')[1]+.6
for i,c_ in enumerate(((43,50,59,62),(45,52,57,64),(50,57,62,66),(47,54,62,66),(43,50,59,62,67),(50,57,62,66,69),(50,57,62,66,74))):mu.add(pad(c_,6.6,1000+150*i),h+i*4.5,.10+.008*i)
s=T('HAND')[1]+.4
for rep,o in enumerate((0.,6.0)):
    for m,w in((62,0),(64,.8),(67,1.6),(69,2.4),(74,3.4)):mu.add(bell(m+12*rep,3.2),s+o+w,.075,.2)
for i,m in enumerate((62,64,67,69,74,78,81)):mu.add(bell(m+12,3.5),END-.6+i*.62,.07,.25*(-1)**i)
for l in AT:
    a,r=sf.read(f'voice/{l}.wav');a=resample_poly(a,2,1);vo.add(a,AT[l],1.45 if WHO[l]!='v' else 1.5,{'v':0,'t':-.10,'f':.10}[WHO[l]])
    if l in('f1','f2','f3'):i=int(AT[l]*SR);j=i+len(a);vo.b[i:j]=sosfilt(sos([300,2400],'band'),vo.b[i:j],axis=0)*1.35   # still under the tub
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
fs=Fo(BA,36);SUB=[(AT[l]-.05,AT[l]+D[l]+.45,lab(wrap(TX[l],fs),fs,{'v':(222,226,235),'t':(255,255,255),'f':(255,214,140)}[WHO[l]])) for l in AT]
DIS=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);YY,XX=np.mgrid[0:432,0:768].astype(np.float32)
def between(a,b,n):
    ga,gb=(cv2.cvtColor(x,cv2.COLOR_BGR2GRAY) for x in(a,b));f=DIS.calc(ga,gb,None);g=DIS.calc(gb,ga,None);o=[]
    for i in range(1,n):k=i/n;o.append(cv2.addWeighted(cv2.remap(a,XX-f[...,0]*k,YY-f[...,1]*k,1,borderMode=1),1-k,cv2.remap(b,XX-g[...,0]*(1-k),YY-g[...,1]*(1-k),1,borderMode=1),k,0))
    return o
PUSH=dict(WALK=(1.0,1.05,.0,.05),PASS=(1.0,1.03,0,0),TEN1=(1.02,1.05,0,.05),SKIP=(1.,1.04,.1,0),LIFT=(1.,1.05,0,.05),FUSE=(1.,1.05,0,0),FUSE2=(1.,1.06,0,0),TEN2=(1.,1.04,0,0),TEN3=(1.,1.09,0,0),TWO=(1.,1.04,0,0),OUT=(1.03,1.0,0,0),HAND=(1.,1.12,.05,-.1),AWAY=(1.,1.06,.1,.2))
vg=(1-.30*np.clip(np.hypot(*np.meshgrid(np.linspace(-1,1,W),np.linspace(-1,1,H)*.8))-.45,0,1))[...,None].astype(np.float32);gr=[cv2.resize(rn.normal(0,3.2,(H//2,W//2)).astype(np.float32),(W,H))[...,None] for _ in range(7)]
def frames():
    for i,(n,a,b) in enumerate(SH):
        P=sorted(glob.glob(f'pic/S{i:02d}_*[0-9].jpg'));no=[int(re.findall(r'_(\d+)\.',p)[0]) for p in P];f0,f1=round(a*24),round(b*24);I=[whole(p,f'pic/P{i:02d}.jpg') for p in P];q=[]
        for x,y_,k,l in zip(I[:-1],I[1:],no[:-1],no[1:]):q+=[x]+between(x,y_,l-k)
        q=(q+[I[-1]]*8)[:f1-f0];z0,z1,dx,dy=PUSH[n]
        for k,im in enumerate(q):u=k/max(1,len(q)-1);u=.5*u+.5*u*u*(3-2*u);z=z0+(z1-z0)*u;s=W/768*z;M=np.float32([[s,0,W/2-384*s-dx*W/2*(z-1)],[0,s,H/2-216*s-dy*H/2*(z-1)]]);yield cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=1)
        print(n,len(P),flush=True)
loc=lab('THE NIGHT MARKET, LEVEL TWO',Fo(BB,44),(255,226,190));ti=lab('BOUNTY BELOW',Fo(BB,170),(255,240,222),9);t2=lab('NEW RUBBISH',Fo(BB,60),(255,170,80));cr=lab('Animated draft. Computer voices.',Fo(BA,26),(170,170,178))
o=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','24','-i','-','-i','mix.wav','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-af','loudnorm=I=-17:TP=-1.5','-ar','48000','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
def look(im,i):
    b=im.astype(np.float32);b+=.55*(b-cv2.GaussianBlur(b,(0,0),1.5));s=cv2.resize(im,(320,180)).astype(np.float32);g=cv2.resize(cv2.GaussianBlur(np.maximum(s-150,0),(0,0),7),(W,H));return (b+g*.42)*vg+gr[i%7]
last=None;i=0
for im in frames():
    t=i/24;c=look(im,i);c*=min(1,t/1.6);last=im
    if 1.<t<5.:put(c,loc,40,36,min(1,(t-1)/.6,(5.-t)/.6))
    for a,b,s in SUB:
        if a<=t<b:put(c,s,(W-s.shape[1])/2,H-s.shape[0]-22,min(1,(t-a)/.12+.1,(b-t)/.15))
    c*=min(1,max(0,(END-t)/1.4)*.72+.28) if t>END-1.4 else 1
    o.stdin.write(c.clip(0,255).astype(np.uint8).tobytes());i+=1
while i<TOT*24:
    t=i/24-END;c=look(last,i)*(.28*max(.0,1-t/2.5)+.0);put(c,ti,(W-ti.shape[1])/2,215,min(1,max(0,t-.3)/1.,max(0,TITLE-t)/1.2));put(c,t2,(W-t2.shape[1])/2,408,min(1,max(0,t-1.3)/.9,max(0,TITLE-t)/1.2));put(c,cr,(W-cr.shape[1])/2,620,min(1,max(0,t-2)/.9,max(0,TITLE-t)/1.2));o.stdin.write(c.clip(0,255).astype(np.uint8).tobytes());i+=1
o.stdin.close();print('done',o.wait(),i/24)
