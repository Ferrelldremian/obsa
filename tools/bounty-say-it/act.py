"Part 2: who stands where, what they do, the cameras, and the drawing"
from bar import *
D=json.load(open('voice/dur.json'));PH=json.load(open('voice/ph.json'));AT={};SH=[];WHO={};t=0.
for n,L,x in SHOTS:
    a=t
    for l,w,_,p in L:t+=p;AT[l]=t;WHO[l]=w;t+=D[l]
    t+=x;SH.append((n,a,t))
END=t;at=lambda l,o=0.:AT[l]+o;en=lambda l,o=0.:AT[l]+D[l]+o
T=lambda n,k=0:[s for s in SH if s[0]==n][k];TA=lambda n,o=0.,k=0:T(n,k)[1]+o;Q=lambda **k:k
# ---- mouths: the sounds of every line laid along its voice
VI=dict(a=(.9,.1),ɑ=(1.,0),ɒ=(.85,-.3),ɔ=(.7,-.6),o=(.6,-.6),e=(.55,.4),ɛ=(.65,.4),ɪ=(.4,.4),i=(.3,.8),ə=(.45,.1),ɐ=(.6,.1),ɜ=(.5,-.2),ʌ=(.7,.1),u=(.25,-1.),ʊ=(.35,-.8),w=(.15,-1.),j=(.25,.5),æ=(.9,.3),ɡ=(.35,.1),k=(.35,.1),h=(.45,.1),l=(.4,.15),d=(.25,.2),t=(.25,.2),n=(.25,.2),ŋ=(.3,.1),z=(.15,.4),s=(.15,.4),θ=(.25,.1),ð=(.25,.1),ʃ=(.2,-.6),ʒ=(.2,-.6),f=(.10,.1),v=(.10,.1),b=(0,0),m=(0,0),p=(0,0),ɹ=(.3,-.4),r=(.3,-.4),W=(.8,-.4),Y=(.6,-.3),A=(.6,.4),I=(.9,.2),O=(.6,-.6),Q=(.6,-.6))
LIP={}
for l in AT:
    a,r=sf.read(f'voice/{l}.wav');n=int(len(a)/r*100)+1;a=np.r_[a,np.zeros(600)];e=np.array([np.sqrt((a[int(i*r/100):int(i*r/100)+480]**2).mean()+1e-12) for i in range(n)]);on=e>.012;sp=[];i=0
    while i<n:
        if on[i]:
            j=i
            while j<n and on[j:j+13].any():j+=1
            if j-i>6:sp.append([i,j])
            i=j
        else:i+=1
    ph=[q for q in __import__('re').split(r'[.?,!]+',PH[l]) if q.strip()]
    while len(sp)>len(ph):g=[sp[i+1][0]-sp[i][1] for i in range(len(sp)-1)];k=int(np.argmin(g));sp[k][1]=sp.pop(k+1)[1]
    if len(sp)<len(ph):ph=[' '.join(ph)];sp=[[sp[0][0],sp[-1][1]]]
    K=np.zeros((n,2))
    for (x,y),q in zip(sp,ph):
        seq=[(VI[c],1.5 if c in 'aɑɒɔoeɛɪiəɐɜʌuʊæWYAIOQ' else .85) if c in VI else ((.15,0),.25) for c in q if c in VI or c==' '];W=sum(w for _,w in seq);u=x
        for v,w in seq:d=(y-x)*w/W;K[int(u):int(u+d)+1]=v;u+=d
    g=np.hanning(9);g/=g.sum();LIP[l]=(np.convolve(K[:,0],g,'same')*np.clip(.35+e/.13,0,1.15)*(np.convolve(e,np.ones(7)/7,'same')>.008),np.convolve(K[:,1],g,'same'))
def talk(w,t):
    for l in AT:
        if WHO[l]==w and AT[l]<=t<en(l):i=min(len(LIP[l][0])-1,int((t-AT[l])*100+4));return float(LIP[l][0][i]),float(LIP[l][1][i])
    return 0.,0.
def keys(K,t,w=.5):
    v=dict(K[0][1])
    for k in K[1:]:
        ww=k[2] if len(k)>2 else w;u=ss(k[0]-ww/2,k[0]+ww/2,t)
        if u<=0:break
        for n,x in k[1].items():
            y=v.get(n,0.);v[n]=mixv(y,x,u) if isinstance(x,tuple) else y+(x-y)*u
    return v
rb=np.random.default_rng(21);BL={w:np.cumsum(rb.uniform(2.3,4.6,120)) for w in 'tm'}
NOB=[(TA('TEN3',1.2),TA('TEN3',5.)),(TA('MOTH3',.5),TA('MOTH3',3.6))]
def blink(w,t):
    for a,b in NOB:
        if a<t<b:return 0.
    return max(0.,1-abs(BL[w]-t).min()/.11)
# ---- faces and heads. h = nod (+ is down), tilt, turn (+ is to their own left)
FT=[(0,Q(h=(.34,0,0),le=.04,tw=0.,L=.72,bh=0.,bt=.15,sm=0.,sq=0.,gx=0.,gy=.25,op=0.)),(TA('HAND',2.2),Q(h=(.40,.06,0),bt=.5,bh=.25)),(TA('HAND',4.4),Q(h=(.20,0,-.1),gy=.05,L=.9)),
(at('m1',-.5),Q(h=(.22,0,-.15),gx=-.15)),(at('m1',.5),Q(h=(.12,.04,-.62),gx=-.25,gy=.05,L=1.08,bh=.5,tw=-.15),.4),(at('t1',.2),Q(L=.85,bh=.1,bt=.1,h=(.16,-.05,-.55))),(at('t1',1.),Q(h=(.24,0,-.25),gx=.05,gy=.2)),(en('m2',.3),Q(h=(.30,0,-.1),gy=.25,bt=.5)),
(TA('TEN1',0),Q(h=(.26,0,-.42),gx=-.05,gy=.28,bt=.55,L=.72,bh=.05),.1),(at('t2',-.5),Q(h=(.10,0,-.66),gx=-.12,gy=.05,L=.9)),(at('t2',.5),Q(h=(.18,.03,-.60),L=.75)),(at('t3',-.2),Q(h=(.04,.0,-.70),L=1.06,bh=.55,bt=.55,gx=-.10,gy=.03)),(at('t3',1.1),Q(h=(.12,.05,-.66),bh=.35,bt=.75)),
(TA('BOWLS',1.),Q(h=(.10,0,-.15),gx=0.,gy=0.,L=.95,bt=.4,bh=.2,tw=0.)),(TA('BOWLS',5.),Q(h=(.24,0,0),gy=.1)),(TA('BOWLS',6.9),Q(h=(.34,0,-.25),gy=.2,bh=.4)),
(TA('TEN2'),Q(h=(.14,0,-.10),gx=-.05,gy=.08,L=.92,bt=.25,bh=.1),.1),(at('t4',.2),Q(h=(.10,.04,-.06),bh=.25)),(at('t4',1.5),Q(h=(.20,-.04,-.12),gy=.15,bt=.45)),(at('t5',.2),Q(h=(.06,.0,-.05),gy=.03,L=1.04,bh=.5,bt=.35,sm=.15)),(en('t5',.3),Q(sm=.05,bh=.3)),
(TA('TEN2',.3,1),Q(h=(.10,0,-.08),L=.95,bh=.1,bt=.45,sm=-.15)),(TA('TEN2',1.8,1),Q(h=(.24,.05,.40),gx=.13,gy=.22,L=.86,bt=.75),.9),(TA('TEN2',4.9,1),Q(h=(.28,.03,.05),gx=0.,gy=.25,L=.66),.9),
(at('m9',-.4),Q(h=(.26,0,-.02),gy=.15,L=.75)),(at('t6',-.5),Q(h=(.10,-.05,-.10),gy=.05,L=.92,bt=.1,bh=.15)),(at('t6',.7),Q(h=(.14,.05,-.06),bt=-.1)),
(TA('TEN3'),Q(h=(.18,0,-.06),gx=-.03,gy=.10,L=.90,bt=.6,bh=.15,sm=-.1),.1),(TA('TEN3',1.5),Q(op=.35,h=(.12,0,-.05),bh=.35),.5),(TA('TEN3',2.5),Q(op=0.,h=(.26,.04,-.02),gy=.28,L=.62,bt=.9),.7),(TA('TEN3',4.2),Q(h=(.20,0,-.04),gy=.2,L=.72),.7),(at('t7',-.35),Q(h=(.07,0,-.07),gx=-.04,gy=.04,L=.96,bt=.55,bh=.1),.5),(at('t7',1.2),Q(h=(.12,0,-.06),bt=.8,L=.88)),(en('t7',.7),Q(bt=1.,sm=-.35,h=(.16,.03,-.05))),
(at('t8',-.2),Q(h=(.04,.0,-.09),L=1.,bt=.2,bh=.25,sm=0.,gy=.03)),(at('t8',1.2),Q(h=(.12,.05,-.05),bt=.5)),(at('m12'),Q(h=(.16,0,-.06),L=.9,bt=.5,bh=.1)),
(at('m16',-.3),Q(h=(.18,0,-.05),L=.85,bt=.55,gy=.10,bh=.1),.1),(at('m16',1.4),Q(h=(.24,.04,.04),gy=.24,gx=.1,L=.68,bt=.8),.8),(TA('TEN2',.1,3),Q(h=(.14,0,-.08),gx=-.03,gy=.07,L=.95,bt=.3,bh=.25),.3),(at('t9',1.),Q(h=(.10,-.05,-.08),bh=.4)),
(at('m18'),Q(h=(.15,0,-.06),bt=.35)),(en('m18',.3),Q(sm=.25,h=(.18,.04,-.05)),.5),(at('m19'),Q(sm=0.,bt=.5)),(TA('TEN3',0,2),Q(h=(.24,0,-.03),gx=0.,gy=.22,L=.72,bt=.7,bh=.1,sm=0.),.1),(TA('TEN3',1.5,2),Q(h=(.10,.03,-.07),gx=-.04,gy=.05,L=1.06,bh=.7,bt=.85),.8),(TA('TEN3',3.6,2),Q(h=(.12,.08,-.06),L=.95,sm=.25,bh=.45,bt=.9),.9),
(TA('POST'),Q(h=(.12,0,0),gx=0.,gy=.05,L=.92,bt=.25,bh=.2,sm=0.),.1),(TA('POST',3.),Q(h=(.10,0,.12),bh=.5)),(at('t10',-.2),Q(h=(.10,-.10,-.1),bh=.5,bt=-.05,sm=.2,L=.95)),(en('t10',.3),Q(h=(.16,.0,-.05),sm=.1)),(en('m22',-.2),Q(h=(.04,0,-.1),sm=.3)),
(TA('MEAS'),Q(h=(0.,0,0),gx=-.1,gy=0.,L=.95,bt=.2,bh=.3,sm=.15,le=-.02),.1),(TA('MEAS',2.),Q(gx=-.3,gy=-.25,bh=.55)),(at('m23',.6),Q(gx=-.32,gy=-.05,h=(0.,0,-.10),bh=.3)),(at('t11',-.2),Q(h=(.0,.0,-.22),gx=-.3,gy=-.06,sm=.35,bh=.5,L=.98)),(at('m24',.2),Q(sm=.30)),(en('m25',.1),Q(sm=.15,bt=.75,bh=.5,L=1.02),.7),
(TA('LINE'),Q(h=(.10,0,-.15),gx=-.2,gy=.05,L=.92,bt=.45,bh=.35,sm=.05,le=.03),.1),(TA('LINE',3.4),Q(h=(.25,.03,-.18),gy=.25,bt=.6),.9),(TA('LINE',5.),Q(h=(.02,0,-.15),gy=-.05,L=1.,bh=.6),.9),(at('m26',1.),Q(h=(.05,.08,-.25),gx=-.3,gy=-.06,sm=.55,sq=.5,bt=.7,L=.85),.7),(en('m26',1.),Q(sm=.2,bt=.95,L=.75,h=(.16,.04,-.2)),.9),
(TA('POCKET'),Q(h=(.36,0,-.15),gx=-.1,gy=.28,L=.72,bt=.5,bh=.1,sm=0.,sq=0.,le=.04),.1),(at('m27',.3),Q(h=(.18,0,-.08),gx=0.,gy=.12,L=.9,bt=.6)),(at('m29',.5),Q(h=(.16,.03,-.06),bt=.75,bh=.3)),(at('m29',2.6),Q(h=(.17,.05,-.06),sm=.35,bt=1.,L=.82),.8),
(TA('TEN4'),Q(h=(.17,.03,-.06),gx=-.03,gy=.10,L=.85,bt=1.,bh=.3,sm=.1),.1),(TA('TEN4',1.0),Q(op=.22,bh=.45),.4),(TA('TEN4',1.7),Q(op=0.,sm=-.15,h=(.24,.04,-.03),gy=.2,L=.66),.6),(TA('TEN4',3.1),Q(h=(.14,.0,-.05),gy=.08,L=.9,sm=.0),.6),(TA('TEN4',4.0),Q(h=(.06,0,.18),gx=.3,gy=.0,L=1.1,bh=.75,bt=.3,sm=.1),.35),(at('m30',-.6),Q(h=(.05,0,.62),gx=.2,bh=.5)),(en('m30',.3),Q(h=(.12,.05,.55),sm=.4,bt=.5,L=.95))]
FM=[(0,Q(h=(.18,0,0),le=.04,tw=0.,L=.85,bh=0.,bt=.05,sm=.05,sq=0.,gx=0.,gy=.1,op=0.)),(TA('TWO1',2.5),Q(h=(.22,0,.2),gy=.15)),(at('m1',-.3),Q(h=(-.08,.04,.35),gx=.12,gy=-.05,L=.95,bh=.45)),(at('t1',.6),Q(h=(-.10,.08,.38),bh=.25)),(at('m2',-.2),Q(h=(-.06,-.05,.36),bh=.1,L=.85)),(en('m2',.4),Q(h=(.12,0,.55),gx=.25,gy=.2,bh=0.),.6),
(TA('SODA'),Q(h=(.10,.05,.45),gx=.1,gy=.2,L=.9,le=.12),.1),(TA('MOTH1'),Q(h=(.20,0,.30),gx=.1,gy=.35,L=.80,bt=.0,bh=.0,le=.04,sm=0.),.1),(TA('MOTH1',.9),Q(L=1.12,bh=.6,bt=.45,h=(.15,0,.28)),.5),(at('m3',-.4),Q(h=(-.10,0,.16),gx=.10,gy=-.08,L=1.02,bh=.3,bt=.6),.6),(en('m3',.4),Q(h=(-.08,0,.16),bt=.7)),
(at('m4',-.2),Q(h=(-.06,.05,.18),L=.98,bt=.55,bh=.2)),(at('m4',1.3),Q(h=(-.13,.0,.16),bt=.8)),(at('m5',-.4),Q(h=(-.04,0,.18),L=.82,bt=.25,bh=.0,sm=-.15)),(en('m5',.5),Q(h=(-.02,-.04,.20),L=.72,bt=.45,sm=-.3)),
(TA('BOWLS',1.),Q(h=(.10,0,.0),gx=0.,gy=.1,L=.85,bt=.2,sm=-.1)),(TA('BOWLS',4.8),Q(h=(.30,0,0),gy=.3,L=.72)),(TA('BOWLS',7.2),Q(h=(-.06,0,0),gy=-.05,L=.9,bt=.35),.6),
(TA('MOTH2'),Q(h=(-.08,0,.05),gx=.02,gy=-.06,L=.90,bt=.25,bh=.0,sm=-.1),.1),(at('m6',1.4),Q(h=(-.02,-.04,.08),bt=.1,L=.82)),(at('m7',-.2),Q(h=(-.12,.04,.05),bh=.25,bt=.45,L=.95)),(at('m8',-.5),Q(h=(-.06,0,.05),bh=.0,bt=.1,L=.88)),(at('m8',.8),Q(h=(-.13,.05,.05),bh=.35,bt=.55)),
(at('m9',-.2),Q(h=(-.08,.05,.04),bt=.3,bh=.3,L=.85,sm=.1)),(at('m10',.4),Q(h=(-.02,-.03,.04),bt=.2,bh=.1,sm=0.)),(at('m11',-.3),Q(h=(-.07,0,.05),L=.92,bt=.2,bh=.05)),(at('m11',1.0),Q(h=(-.14,.04,.05),bt=.6,bh=.2)),
(TA('MOTH3'),Q(h=(-.10,0,.05),gx=.02,gy=-.06,L=.98,bt=.75,bh=.15,sm=-.1),.1),(TA('MOTH3',2.4),Q(L=.80,bt=.95,sm=-.3,h=(-.06,.02,.05)),1.2),(TA('MOTH3',4.3),Q(h=(.10,.03,.04),gy=.15,L=.62),.9),
(at('m12',-.3),Q(h=(-.06,0,.05),gy=-.05,L=.85,bt=.35,bh=.05,sm=-.1)),(at('m12',1.2),Q(h=(-.02,-.05,.06),bt=.6)),(at('m13',-.2),Q(h=(-.12,0,.05),L=.98,bt=.2,bh=.1)),(at('m13',1.7),Q(h=(-.14,0,.05),bt=.1,L=1.)),
(TA('MOTH3',0,1),Q(h=(.02,.03,.12),gx=.25,gy=.06,L=.80,bt=.45,bh=.05,sm=0.),.1),(at('m14',2.4),Q(h=(-.06,0,.05),gx=.05,gy=-.04,L=.88,bh=.2)),(at('m14',3.6),Q(h=(.0,-.05,.08),bt=.7)),(at('m15',.2),Q(h=(-.05,.07,.05),bt=.3,bh=.35,sm=.15)),(at('m17',-.3),Q(h=(-.05,0,.05),L=.88,bt=.4,bh=.1,sm=0.,gx=.02),.1),(at('m17',1.9),Q(h=(-.10,.03,.05),bt=.85,L=.95)),(en('m17',.6),Q(h=(-.06,.05,.05),L=.78,bt=1.,sm=-.2)),
(at('m18',-.3),Q(h=(-.06,.07,.04),bt=.15,bh=.35,L=.82,sm=.3)),(en('m18',.5),Q(h=(.06,0,.05),sm=.05,gy=.1,bt=.5)),(TA('MOTH3',0,3),Q(h=(.10,.02,.05),gy=.18,L=.68,bt=.8,bh=.1,sm=0.),.1),(at('m19',-.1),Q(h=(-.06,0,.05),gy=-.05,L=.95,bt=.95)),(at('m20',-.2),Q(h=(-.10,.05,.05),bt=.7,bh=.3)),(at('m20',2.3),Q(h=(-.04,.07,.06),gx=-.2,bt=1.,L=.86)),
(TA('POST'),Q(h=(.28,0,.0),gx=0.,gy=.2,L=.8,bt=.3,sm=.05,bh=.1),.1),(TA('POST',2.),Q(h=(-.02,0,.7),gx=.3,gy=-.1,L=.95)),(at('m21',-.5),Q(h=(-.05,.0,-.55),gx=-.28,gy=-.06,bh=.3,bt=.1)),(at('m22',-.1),Q(h=(-.08,.06,-.58),bh=.45,sm=.25)),(en('m22',-.3),Q(h=(-.02,0,-.55),bh=.1)),
(TA('MEAS'),Q(h=(.0,0,.0),gx=.05,gy=-.05,L=.95,bt=.2,sm=.1,bh=.3,le=.05),.1),(TA('MEAS',2.6),Q(h=(-.06,0,.25),gx=.2,L=.85,sq=.3)),(at('m23',-.3),Q(h=(.35,0,-.15),gx=-.1,gy=.35,L=.75,sq=0.,bh=.2)),(at('m23',1.3),Q(h=(.18,.05,-.05),gy=.1,L=.92,bh=.5,sm=.2)),(TA('MEAS2',.3),Q(h=(.12,.05,-.05),gx=0.,gy=.05)),(at('m24',-.9),Q(h=(.50,0,-.1),gy=.35,L=.7),.5),(at('m24'),Q(h=(.22,0,-.05),gy=.08,L=.95,bt=.75,bh=.3,sm=.1),.6),(at('m25',.5),Q(h=(.14,.07,-.05),sm=.45,bt=1.,L=.86)),
(TA('LINE'),Q(h=(.02,0,.40),gx=.22,gy=.05,L=.85,bt=.3,bh=.2,sm=.1,le=.05,sq=.2),.1),(TA('LINE',3.4),Q(h=(.34,0,.42),gy=.30,bt=.7,sm=.0),.9),(TA('LINE',5.2),Q(h=(.10,0,.30),gy=.05,gx=.2),.8),(at('m26',-.2),Q(h=(.08,.06,.05),gx=.1,gy=.08,sm=.35,bt=.9,L=.88,sq=.3),.6),(en('m26',.9),Q(h=(.30,.0,.15),gy=.25,sm=.1,L=.66),.9),
(TA('POCKET'),Q(h=(.0,0,.04),gx=.05,gy=.15,L=.82,bt=.4,bh=.1,sm=0.,sq=0.,le=.05),.1),(TA('POCKET',2.),Q(h=(-.14,.03,.03),gy=.02)),(at('m27',-.2),Q(h=(-.18,0,.03),gy=-.06,L=.94,bt=.45,bh=.25)),(at('m28'),Q(h=(-.12,-.05,.04),bt=.3)),(at('m29',-.4),Q(h=(-.16,0,.03),bt=.8,L=.98,bh=.2)),(at('m29',2.2),Q(h=(-.14,.07,.03),sm=.45,bt=1.,L=.86)),
(TA('LAST'),Q(h=(-.14,.02,.05),gx=.05,gy=-.04,L=.9,bt=.9,bh=.1,sm=.25),.1),(at('m30',-.9),Q(h=(-.04,0,-.50),gx=-.35,gy=0.,L=1.02,bh=.4,bt=.2,sm=.1),.5),(at('m30',1.1),Q(h=(-.06,.06,-.18),gx=-.1,L=.86,bt=.1,bh=.3,sm=.35)),(en('m30',.2),Q(h=(-.06,.10,-.15),gx=0.,sm=.5,sq=.5,L=.78,bt=.6))]
if __name__=='__main__':
    G=bar();TE=Ten2();MO_=Moth()
    wad=ball(.055,wool('cloth',(.62,.60,.55)),(0,0,0),None,(1.25,.9,.45),30)
    from mathutils import noise
    for v in wad.data.vertices:v.co*=1+.55*noise.noise(v.co*22)
    fold=box((.17,.115,.022),wad.data.materials[0],bev=.009,seg=3);pen=empty();cyl(.0042,.062,mat('penc',(.72,.38,.05),.45),par=pen,seg=8);cyl(.0042,.012,mat('tip',(.55,.38,.22),.7),(0,0,-.012),par=pen,seg=8,r2=.0042);cyl(.0012,.006,mat('lead',(.02,.02,.02),.5),(0,0,-.017),par=pen,seg=8);pen2=pen
    book=box((.155,.215,.030),mat('book',(.33,.05,.045),.6,bump=(60,.3,.002)),bev=.004);pg=box((.150,.209,.022),mat('pages',(.70,.64,.50),.9),(-.004,0,0),par=book,bev=.001)
    sto=empty((2.90,.92,0));cyl(.19,.045,WD,(0,0,.315),par=sto,seg=32);[tube([(.10*sx,.10*sy,.32),(.15*sx,.15*sy,0)],.017,WD,sto) for sx in(-1,1) for sy in(-1,1)]
    shoes=empty((3.78,.80,0));bk=mat('bk2',(.015,.015,.018),.35);[(box((.105,.27,.085),bk,(x,-.03,.060),par=shoes,bev=.035,seg=4),box((.110,.285,.03),mat('sole2',(.30,.28,.25),.8),(x,-.03,.017),par=shoes,bev=.012),lathe([(0,0),(.055,0),(.062,.17),(.054,.17),(.047,.02),(0,.02)],bk,(x,.045,.07),par=shoes,seg=22)) for x in(-.075,.075)]
    pad=empty((-.085,-.142,.175),TE.ch);box((.062,.012,.10),mat('pad',(.78,.74,.64),.9),(0,0,.018),(.05,0,-.05),pad,.002);cyl(.0042,.085,mat('penc2',(.72,.38,.05),.45),(.040,0,-.010),(0,.08,0),par=pad,seg=8)
    gl=empty((.17,-.05,CT));lathe([(0,.007),(.0300,.007),(.0375,.118),(.0395,.120),(.0395,.118),(.0325,.0),(0,0)],clear('glass'),par=gl,seg=44);soda=lathe([(0,.0085),(.0293,.0085),(.0355,.094),(0,.094)],clear('soda',(.30,.72,.95),((.03,.42,.85),.42)),par=gl,seg=44);rg=np.random.default_rng(2);bbm=clear('bub',(.9,.97,1.),((.45,.85,1.),.9));BU=[]
    for k in range(64):a=rg.random()*2*pi;rr=.027*math.sqrt(rg.random());z=.012+rg.random()*.076;BU.append((ball(rg.uniform(.0010,.0024),bbm,(0,0,0),gl,seg=12),rr*cos(a),rr*sin(a),z,2.9+3.2*(z/.09)**.8*rg.uniform(.6,1.1),rg.uniform(.020,.034)))
    pk=mat('pencil2',(.020,.018,.020),.7);ZL=1.855;ml=tube([(3.240,1.1835,ZL),(3.30,1.1832,ZL+.002),(3.385,1.1835,ZL+.001)],.0022,pk);m1=text('1',.060,pk,(3.300,1.1835,ZL-.045),(pi/2,0,0),ext=.0006);m7=text('7',.060,pk,(3.326,1.1835,ZL-.045),(pi/2,.05,0),ext=.0006);m1.data.font=m7.data.font=HF()
    for o in(ml,m1,m7):o.scale=(1,1,1)
    CUR=[]
REST=[((-.25,-.03,.80),(0,-.12,-1),(-1,0,0),.35),((.25,-.03,.80),(0,-.12,-1),(1,0,0),.35)];FIST=[(a,b,c,1.15) for a,b,c,_ in REST]
MR=[((-.055,-.205,.985),(.86,-.40,-.10),(-.25,-.9,.35),.45),((.060,-.225,.975),(-.86,-.36,-.05),(.25,-.9,.35),.40)];MD=[((-.23,-.05,.80),(0,-.15,-1),(-1,0,0),.3),((.23,-.05,.80),(0,-.15,-1),(1,0,0),.3)]
def mixh(A,B,u):
    f=lambda c:np.array(c if hasattr(c,'__len__') else [c*(1+.12*k) for k in range(4)],float);return tuple(mixv(a,b,u) for a,b in zip(A[:3],B[:3]))+(tuple(f(A[3])*(1-u)+f(B[3])*u),)
def own(loc,yaw,K=1.):
    "world place or direction -> the person's own space"
    c,s_=cos(yaw),sin(yaw)
    def r(d):return (c*d[0]+s_*d[1],-s_*d[0]+c*d[1],d[2])
    return lambda P,d,n,cu:(tuple(x/K for x in r((P[0]-loc[0],P[1]-loc[1],P[2]-loc[2]))),r(d),r(n),cu)
ZL_=1.855
tl,ml_=(1.84,.74,0),(2.62,.74,0)
def pose(n,a,b,t):
    u=t-a;br=sin(t*1.75)*.0045;bm=sin(t*1.5+1)*.004;A=keys(FT,t);B=keys(FM,t);st=dict(wad=None,fold=None,pen=None,book=None,sto=0,shoes=0,pad=0,sock=0,line=0);tp,ty,mp,my=(0,.74,0),0.,(-.64,.76,0),.95;th,mh=REST,MR;tz=mz=0.;tsw=msw=0.;tlean=mlean=0.;lk=0
    step=lambda x0,x1,t0,t1:x0+(x1-x0)*(lambda q:q if 0<q<1 else min(1,max(0,q)))(.5*((u-t0)/(t1-t0))+.5*ss(t0,t1,u))
    OUT=((-.06,-.50,1.20),(.04,-1,.05),(-1,0,.12),[.10,.10,.12,.16]);e=ss(at('t4') if 0 else TA('TEN3',3.),TA('TEN3',5.),t)
    if n in('WIDE','HAND'):
        k=ss(2.9,4.6,u) if n=='HAND' else 0.;th=[mixh(OUT,((-.20,-.34,1.035),(.1,-1,-.05),(-.25,0,1),.15),k),((.26,-.28,1.04),(-.2,-1,0),(.1,.1,1),.2)];mp=(-2.3,.76,0);my=.2;st['wad']=(-2.2,.3,CT+.03);mh=[((-.10,-.42,1.16),(0,-1,0),(0,0,1),.3),MR[1]]
    elif n=='TWO1':
        x=step(-1.95,-.64,-.3,2.7);w=1-ss(2.3,2.9,u);mz=.012*abs(sin(u*5.2))*w;msw=.014*sin(u*5.2)*w;my=.95-.35*w*ss(-.5,0,u)*0+.25*w;mp=(x,.76,0);wp=(x+.30+.06*sin(u*6),.20+.06*cos(u*6)*.8,CT+.035);f=1-ss(2.9,3.7,u);o=own(mp,my,.86);mh=[mixh(MR[0],o((wp[0],wp[1]+.05,wp[2]+.035),(.3,-1,-.15),(0,0,1),.45),f),mixh(MR[1],((.20,-.20,.96),(-.3,-.8,-.3),(.6,-.3,.6),.35),f)];st['wad']=wp if f>.5 else 'hold'
        th=[((-.20,-.34,1.035),(.1,-1,-.05),(-.25,0,1),.2),((.24,-.32,1.035),(-.1,-1,-.05),(.25,0,1),.2)]
    elif n=='SODA':mp=(-.34,.60,0);my=.62;st['wad']='hold'
    elif n in('MOTH1','TEN1'):st['wad']='hold';th=[((-.20,-.34,1.035),(.1,-1,-.05),(-.25,0,1),.2),((.24,-.32,1.035),(-.1,-1,-.05),(.25,0,1),.2)]
    elif n=='BOWLS':
        x=step(.55,2.62,.5,3.9);x2=min(x-.62,1.84) if u<3.9 else 1.84;x2=step(-.07,1.84,.5,3.95);w=1-ss(3.5,4.,u);tz=.014*abs(sin(u*5.3))*w;mz=.012*abs(sin(u*5.3+1))*w;tsw=.012*sin(u*5.3)*w;msw=.012*sin(u*5.3+1)*w;q=ss(3.75,4.8,u);my=pi/2-pi*q;ty=pi/2;tp=(x2,.74,0);mp=(x,.74,0);g=1-ss(3.5,4.1,u)
        W=(x2+.40,.585,1.06);oT=own(tp,ty);oM=own(mp,my,.86);th=[mixh(REST[0],oT(W,(1,-.05,-.15),(0,-1,.2),.5),g),REST[1]];fo=ss(4.5,4.9,u);R1=oM((x2+.34,.565,1.10),(-.9,.0,-.35),(0,-.8,.6),[.9]*4)
        c0=(mp[0]-.30,.66,1.10+.02*sin(u*7)*(4.9<u<6.2));dn=ss(6.1,6.8,u);c1=(2.50,.22,CT+.03);cp=mixv(c0,c1,dn);bk_=ss(7.1,7.7,u);hh=[oM((cp[0]+.02,cp[1]-.07,cp[2]),(-1,.3,-.1),(.1,-.8,.5),.45),oM((cp[0]+.02,cp[1]+.08,cp[2]),(-1,-.3,-.1),(.1,.8,.5),.45)];hh=hh[::-1]
        mh=[mixh(R1,MR[0],ss(3.5,4.1,u)),MR[1]];mh=[mixh(p,q_,fo*(1-bk_)) for p,q_ in zip(mh,hh)];mlean=.20*dn*(1-bk_);st['wad']='hold1' if u<5.3 else None
        if u>=5.3:st['fold']=cp if u<6.9 else (c1[0],c1[1],CT+.011)
    elif n in('TEN2','TEN3','MOTH2','MOTH3','TWO2'):
        tp,ty,mp,my=tl,pi/2,ml_,-pi/2;st['fold']=(2.50,.22,CT+.011);f=ss(TA('TEN3',3.),TA('TEN3',5.),t)*(1-ss(at('m12'),at('m12',2),t));th=[mixh(x,y,f) for x,y in zip(REST,FIST)]
    elif n=='POST':
        tp,ty=(2.22,.74,0),pi/2;mp=(2.82,.84,0);my=.30;o=own(mp,my,.86);pt=ss(1.5,2.6,u);P=(3.19+.01*sin(t*3),1.06,1.30);gr=ss(.2,.9,u);mh=[MR[0],mixh(mixh(MR[1],((.10,-.22,.90),(-.2,-.5,-.8),(.3,-.9,.2),.6),gr),o(P,(.75,.62,.12),(.2,-.5,.85),[.15,1.0,1.1,1.2]),pt)];st['pen']='l' if u>1. else None;st['fold']=(2.50,.22,CT+.011)
    elif n in('MEAS','MEAS2'):
        tp=(3.32,1.005,0);ty=0.;mp=(2.915,.93,.338);my=1.50;st.update(sto=1,shoes=1,sock=1);o=own(mp,my,.86);U=u if n=='MEAS' else 9+u;k=ss(.3,1.5,U);off=ss(11.3,12.2,U)*0;dr=ss(2.6,4.2,U);top=1.853;bp=(3.315,.985,top+.25*(1-k));st['book']=bp;st['line']=.5 if U>3.4 else 0
        rt=o((3.235,.885,bp[2]-.004),(.95,.05,-.1),(0,-.3,1),[.25,.25,.3,.35]);wr=(3.205+.09*dr,1.135,ZL_+.012);lf=o(wr,(.55,.75,.0),(-.3,.3,.9),[.7,.7,1.,1.1]);bk_=ss(4.3,5.,U);mh=[rt,mixh(MR[1],mixh(lf,((.10,-.24,1.10),(-.4,-.6,.5),(.5,-.6,.4),.5),bk_),ss(1.6,2.5,U))];st['pen']='l';th=[((-.20,-.02,.80),(0,0,-1),(-1,0,0),.12),((.20,-.02,.80),(0,0,-1),(1,0,0),.12)]
    elif n=='LINE':
        tp=(3.80,.92,0);ty=-.75;mp=(2.84,.93,.338);my=1.55;st.update(sto=1,sock=1,line=.5);o=own(mp,my,.86);w=ss(.0,.3,u);wx=3.262+.030*ss(1.2,1.5,u)+.004*sin(u*14)*(u<2.9);wzz=ZL_-.005-.055*(ss(.9,1.25,u)-ss(1.35,1.6,u)+ss(1.95,2.5,u))-.06*0;bk_=ss(2.8,3.7,u);lf=o((wx,1.125,wzz),(.55,.75,-.05),(-.3,.3,.9),[.7,.7,1.,1.1]);mh=[MR[0],mixh(lf,MR[1],bk_)];st['pen']='l' if u<5 else None
        if u>1.25:st['line']=1
        if u>2.45:st['line']=2
    elif n in('POCKET','TEN4','LAST'):
        tp,ty,mp,my=(3.12,.60,0),pi/2*.92,(3.66,.60,0),-pi/2*.92;o=own(mp,my,.86);st['line']=2;st['pad']=0;PK=(3.265,.505,1.395);BT=(3.255,.60,1.505);d1=(-.95,.05,.15)
        if n!='POCKET':u=99.
        k0=ss(.0,.7,u);k1=ss(1.3,2.0,u);k2=ss(at('m27',-.2)-a,at('m27',.7)-a,u) if n=='POCKET' else 1.;k3=ss(at('m29',-.5)-a,at('m29',.3)-a,u) if n=='POCKET' else 1.;st['pad']=1 if u>.9 else 0
        h1=o((PK[0]+.085,PK[1]-.01,PK[2]+.045-.03*ss(.7,1.1,u)),(-.8,.0,-.55),(-.3,-.5,.8),[.55]*4);h2=o((BT[0]+.095,BT[1]-.035+.004*sin(u*9)*(2.<u<3.3),BT[2]+.0),d1,(.1,-.6,.8),[.5,.5,.6,.7]);h2b=o((BT[0]+.095,BT[1]+.055-.004*sin(u*9)*(2.<u<3.3),BT[2]-.005),(-.95,-.1,.15),(.1,.6,.8),[.5,.5,.6,.7]);h3=o((PK[0]+.075,PK[1]+.075,PK[2]+.0),(-.75,.05,.65),(.65,-.1,.75),[.10]*4)
        L=mixh(mixh(MR[1],h1,k0),h2,k1);R_=mixh(MR[0],h2b,k1);R_=mixh(R_,MR[0],k2);L=mixh(mixh(L,MR[1],k2),h3,k3)
        if n=='LAST':L=MR[1];my=-pi/2*.92-1.80*ss(at('m30',-1.1),at('m30',-.1),t)
        mh=[R_,L];lk=.0
    tk,tw=talk('t',t);mk,mw=talk('m',t);hd=lambda F,tk,s,f:tuple(x+.016*N(t*.9,i*2.+s)+(.045*tk*sin(t*f) if i==0 else .02*tk*sin(t*f*.6) if i==1 else 0) for i,x in enumerate(F['h']))
    TE.set(tp,ty,br+tz-(.018 if st['sock'] else 0),A['le']+tlean,A['tw'],hd(A,tk,0,5.),th,None if not st['sock'] else [((-.075,0,.088),0.),((.075,0,.088),0.)],0.,tsw)
    MO_.set(mp,my,bm+mz,B['le']+mlean,B['tw'],hd(B,mk,7,4.6),mh,None,0.,msw)
    for o_,F,w,(o1,wd_) in((TE,A,'t',(tk,tw)),(MO_,B,'m',(mk,mw))):
        k=1-blink(w,t);jt=.05*N(t*2.3,3. if w=='t' else 9.);o_.f.set(lid=((F['L']+.13)*k,)*2,gaze=(F['gx']+jt*.5,F['gy']+jt*.25),bh=(F['bh']+.25*o1,F['bh']+.25*o1),bt=F['bt'],smile=F['sm'],op=max(F['op'],min(1,o1*(.85 if w=='t' else .80))),wide=wd_,sq=F['sq'])
    bpy.context.view_layer.update()
    def show(o,v):
        for x in desc(o):x.hide_render=not v
    def hw(i,f=.075,nn=-.02):H=MO_.arm[i][3].matrix_world;return H@Ve((0,-nn,f)),H
    for o,v in((wad,st['wad']),(fold,st['fold']),(pen,st['pen']),(book,st['book']),(sto,st['sto']),(shoes,st['shoes']),(pad,st['pad']),(ml,st['line']),(m1,st['line']>=1),(m7,st['line']>=2)):show(o,bool(v))
    if isinstance(st['wad'],str):wad.location=hw(0 if st['wad']=='hold' else 1,.07,-.025)[0]
    elif st['wad']:wad.location=st['wad'];wad.rotation_euler=(0,0,sin(u*3)*.3)
    if st['fold']:fold.location=st['fold']
    if st['book']:book.location=st['book'];book.rotation_euler=(.0,0,.06)
    if st['pen']:P,H=hw(1,.105,-.012);pen.matrix_world=Matrix.Translation(P)@(H.to_quaternion()@Quaternion((1,0,0),pi+.35)).to_matrix().to_4x4()
    for o in TE.boot:o.hide_render=bool(st['sock'])
    for o in TE.sock:o.hide_render=not st['sock']
    for o,x,y,z,t0,v in BU:
        q=u-t0 if n=='SODA' else (9. if t>TA('SODA') else 0);zz=z
        if q>0:zz=.012+((z-.012)+v*q*min(1,q*1.5))%.080
        o.location=(x+(.0012*sin(q*9+z*300) if q>0 else 0),y,zz)
    if n=='WIDE':
        g=ss(1.5,2.1,u)
        for i,(g0,b0,h0,A0) in enumerate(G):q=g*(t-1.5);h0.rotation_euler=(.18+.16*sin(q*1.3+i*2)*g,.05*sin(q*.9+i),.35*sin(q*.7+i*1.7)*g);b0.rotation_euler=(.10+.05*sin(q*1.1+i*3)*g,0,.05*sin(q*.6+i));k=max(0,sin(q*1.9+i*2.1))*g;A0[0].rotation_euler=(-.75*k,0,.15*k);A0[1].rotation_euler=(-.18*max(0,sin(q*1.2+i))*g,0,0)
# camera: from, to look at, lens, f-stop, what is sharp; how it moves comes later, in the cut
CAM=dict(WIDE=((-3.05,-4.55,1.90),(.25,.55,1.20),29,5.6,(0,.6,1.4)),HAND=((-.72,-1.05,1.40),(-.02,.50,1.40),36,2.8,(0,.27,1.2)),TWO1=((-.20,-1.55,1.46),(-.34,.74,1.38),40,3.2,(-.3,.66,1.5)),SODA=((.02,-.64,1.115),(.135,-.05,1.055),52,3.5,(.17,-.07,1.03)),
MOTH1=((.22,-.26,1.45),(-.62,.74,1.40),52,2.2,'m'),TEN1=((-.80,-.40,1.60),(.0,.74,1.625),52,2.2,'t'),BOWLS=((2.24,-1.05,1.45),(2.24,1.25,1.28),40,3.5,(2.24,1.1,1.3)),MOTH2=((1.70,.16,1.50),(2.60,.74,1.405),44,2.2,'m'),MOTH3=((1.93,.30,1.475),(2.60,.74,1.43),47,2.4,'m'),
TEN2=((2.74,.18,1.60),(1.86,.74,1.625),44,2.2,'t'),TEN3=((2.52,.32,1.62),(1.86,.74,1.655),47,2.4,'t'),TWO2=((2.23,-1.50,1.47),(2.23,.74,1.42),42,3.2,(2.2,.66,1.5)),POST=((2.95,-1.95,1.42),(2.82,1.,1.22),33,4.,(2.9,.95,1.3)),MEAS=((3.72,-2.35,1.22),(3.22,1.,1.04),30,4.,(3.2,.95,1.5)),
MEAS2=((3.28,-.62,1.72),(3.13,.95,1.74),40,3.,(3.1,.85,1.7)),LINE=((3.10,-.80,1.60),(3.32,1.18,1.555),38,4.,(3.3,1.15,1.6)),POCKET=((3.42,-.98,1.50),(3.40,.60,1.475),40,3.2,(3.35,.52,1.5)),TEN4=((3.84,.06,1.61),(3.14,.60,1.645),47,2.3,'t'),LAST=((4.02,1.27,1.52),(3.62,.60,1.495),31,2.6,'m'))
SEE=dict(TEN1='t',MOTH1='m',SODA='m',MOTH2='m',MOTH3='m',TEN2='t',TEN3='t',TEN4='t');MO=('TWO1','BOWLS');ZL_=1.855
def frames(n,a,b):
    "draw often while somebody talks, blinks or does something quick, seldom when they only breathe"
    f0,f1=round(a*24),round(b*24);F=set(range(f0,f1,6))|{f1};me=SEE.get(n,'tm')
    def fine(x,y,s=3):F.update(range(max(f0,round(x*24)),min(f1,round(y*24))+1,s))
    for l in AT:
        if WHO[l] in me:fine(AT[l]-.05,en(l)+.08,4 if n in('TWO2','POST','MEAS','LINE') else 3)
    for w in me:
        for q in BL[w]:
            if a+.1<q<b-.1 and not any(x<q<y for x,y in NOB):fine(q-.13,q+.17,2)
    for m,x,y,s in(('WIDE',1.4,99,3),('HAND',2.8,4.7,3),('TWO1',0,3.9,3),('SODA',2.8,99,3),('MOTH1',.5,1.4,3),('BOWLS',.5,4.9,3),('BOWLS',4.9,7.8,3),('POST',0,4.,3),('MEAS',.2,5.,3),('LINE',0,3.8,3),('POCKET',0,3.9,3)):
        if m==n and (n!='MOTH1' or a==T('MOTH1')[1]):fine(a+x,a+y,s)
    for K in(FT,FM):
        for k in K:
            if a<k[0]<b and ('t' if K is FT else 'm') in me:fine(k[0]-.2,k[0]+.25,4)
    return sorted(F)
if __name__=='__main__':
    c=bpy.data.cameras.new('c');co=link(bpy.data.objects.new('c',c));S.camera=co;c.dof.use_dof=True;c.clip_end=60;c.clip_start=.03
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.030,.022,.020,1)
    for x,e in((0,1.),(2.2,1.),(3.35,.9)):
        for q in(light((x-.75,-1.25,2.35),(x,.74,1.45),26*e,(1,.74,.48),.7),light((x+1.1,-.9,1.9),(x,.74,1.45),4*e,(1.,.55,.55),.6),light((x+.1,1.25,2.55),(x,.72,1.5),13*e,(1,.66,.36),.4)):q.visible_camera=False;q.visible_glossy=False
    for q in(light((4.35,1.15,2.25),(3.6,.6,1.4),15,(1,.74,.46),.4),light((4.6,-2.3,1.9),(1.5,0,1.3),38,(.85,.30,.62),1.6),light((-.5,-5.8,2.8),(0,-2,.8),60,(1,.68,.42),2.5)):q.visible_camera=False;q.visible_glossy=False
    def setcam(n):
        A,L,z,fs,f=CAM[n];A=Ve(A);L=Ve(L);bpy.context.view_layer.update();f={'t':TE,'m':MO_}[f].f.eye[0 if n not in('TEN1',) else 0][1].matrix_world.translation if isinstance(f,str) else Ve(f);co.location=A;co.rotation_euler=(L-A).to_track_quat('-Z','Y').to_euler();c.lens=z;c.dof.focus_distance=(f-A).dot((L-A).normalized());c.dof.aperture_fstop=fs
    wh=sys.argv[1];W_,H_,SPP=[int(x) for x in sys.argv[2].split('x')];S.render.engine='CYCLES';y=S.cycles;y.device='CPU';y.samples=SPP;y.use_adaptive_sampling=False;y.use_denoising=True;y.denoiser='OPENIMAGEDENOISE';y.denoising_prefilter='FAST';y.denoising_quality='BALANCED';y.max_bounces=3;y.diffuse_bounces=1;y.glossy_bounces=1;y.transmission_bounces=3;y.transparent_max_bounces=32;y.caustics_reflective=y.caustics_refractive=False;y.sample_clamp_indirect=3;y.sample_clamp_direct=12;y.use_light_tree=True
    r=S.render;r.resolution_x=W_;r.resolution_y=H_;r.use_persistent_data=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.25;r.image_settings.file_format='JPEG';r.image_settings.quality=95;os.makedirs('pic',exist_ok=True);os.makedirs('test',exist_ok=True)
    for m in bpy.data.materials:m.cycles.emission_sampling='NONE'
    from bpy_extras.object_utils import world_to_camera_view as wv
    OB=dict(t=[o for o in desc(TE.root) if o.type in('MESH','CURVE')],m=[o for o in desc(MO_.root) if o.type in('MESH','CURVE')]);PR=[o for q in(wad,fold,pen,book,sto,shoes,ml,m1,m7) for o in desc(q) if o.type in('MESH','CURVE','FONT')];GU=[o for g in G for o in desc(g[0]) if o.type in('MESH','CURVE')];GL=[o for o in desc(gl) if o.type=='MESH'];EMI=set(id(o) for o in GU)
    def acts(n):return [o for k in SEE.get(n,'tm') for o in OB[k]]+PR+(GU if n=='WIDE' else [])+(GL if n=='SODA' else [])
    def seen(n):
        for k in 'tm':
            if k not in SEE.get(n,'tm'):
                for o in OB[k]:o.hide_render=True
            else:
                for o in OB[k]:
                    if o not in HID:o.hide_render=False
    HID=set(TE.boot+TE.sock+[o for o in desc(pad)])
    def put_(n,a,b,t):
        pose(n,a,b,t);setcam(n);seen(n)
        if 't' not in SEE.get(n,'tm'):
            for o in HID:o.hide_render=True
    def region(n):
        bpy.context.view_layer.update();x0=y0=1.;x1=y1=0.
        for o in acts(n):
            if o.hide_render:continue
            P=[wv(S,co,o.matrix_world@Ve(c)) for c in o.bound_box]
            if min(p.z for p in P)<.05:
                if max(p.z for p in P)<.05:continue
                P=[p for p in P if p.z>.05]
            a_,b_,c_,d_=min(p.x for p in P),max(p.x for p in P),min(p.y for p in P),max(p.y for p in P)
            if b_<0 or a_>1 or d_<0 or c_>1:continue
            x0,x1,y0,y1=min(x0,a_),max(x1,b_),min(y0,c_),max(y1,d_)
        if x1<=x0:return (.4,.6,.4,.6)
        m=.03;return max(0,x0-m),min(1,x1+m),max(0,y0-m*1.6),min(1,y1+m*1.6)
    def shoot(p,reg=None,spp=SPP):
        y.samples=spp;r.use_border=r.use_crop_to_border=reg is not None
        if reg:r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=reg
        q=os.path.abspath(p).replace('.jpg','_tmp.jpg');r.filepath=q;bpy.ops.render.render(write_still=True);os.replace(q,p)
    pts=sys.argv[3].split(',') if len(sys.argv)>3 else None;tot=0;d_='test' if wh=='test' else 'pic';SEEN={}
    for i,(n,a,b) in enumerate(SH):
        k=SEEN.get(n,0);SEEN[n]=k+1;F=frames(n,a,b)
        if pts:F=[round((a+float(p.split(':')[1]))*24) for p in pts if p.split(':')[0]==n+(str(k) if k else '')]
        if not F:continue
        T_=lambda f:min(max(f/24,a),b-.001);pl=f'{d_}/P{i:02d}.jpg';RG=None;q0=time.time()
        if wh!='test':
            if n not in MO:
                Z=[]
                for q in np.linspace(a,b-.002,9):put_(n,a,b,q);Z.append(region(n))
                RG=(min(z[0] for z in Z),max(z[1] for z in Z),min(z[2] for z in Z),max(z[3] for z in Z))
            if not os.path.exists(pl):
                put_(n,a,b,(a+b)/2)
                if n in MO:
                    for o in acts(n)+list(HID):o.hide_render=True
                shoot(pl,None,40)
        for f in F:
            p=f'{d_}/S{i:02d}_{f:05d}.jpg';tot+=1
            if os.path.exists(p):continue
            t=T_(f);put_(n,a,b,t);g=None
            if wh!='test':g=RG or region(n);json.dump([g,W_,H_],open(p[:-3]+'json','w'))
            shoot(p,g)
        g=RG or (0,1,0,1);print('shot',i,n,len(F),'pictures, size %.2f'%((g[1]-g[0])*(g[3]-g[2])),round(time.time()-q0),'s',flush=True)
    print('ALL',tot)
