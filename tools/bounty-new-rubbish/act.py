from scene import *
D=json.load(open('voice/dur.json'));AT={};SH=[];WHO={};t=0.
for n,L,x in SHOTS:
    a=t
    for l,w,_,p in L:t+=p;AT[l]=t;WHO[l]=w;t+=D[l]
    t+=x;SH.append((n,a,t))
END=t;at=lambda l,o=0.:AT[l]+o;en=lambda l,o=0.:AT[l]+D[l]+o
ENV={}
for l in AT:
    a,r=sf.read(f'voice/{l}.wav');k=r//50;ENV[l]=np.array([np.sqrt((a[i*k:(i+2)*k]**2).mean()) for i in range(len(a)//k)])
def talk(w,t):
    for l in AT:
        if WHO[l]==w and AT[l]<=t<en(l):e=ENV[l];return float(min(1,e[min(len(e)-1,int((t-AT[l])*50))]/.15))
    return 0.
def keys(K,t,w=.6):
    v=dict(K[0][1])
    for k in K[1:]:
        ww=k[2] if len(k)>2 else w;u=ss(k[0]-ww/2,k[0]+ww/2,t)
        if u<=0:break
        v={n:(v[n]+(k[1].get(n,v[n])-v[n])*u if not isinstance(v[n],tuple) else mixv(v[n],k[1].get(n,v[n]),u)) for n in v}
    return v
Q=lambda **k:k
if __name__=='__main__':
    setmarket();skip();TUB=junk();FU=Fuse();TE=Ten()
T=lambda n,k=0:[s for s in SH if s[0]==n][k]
TS=(.04,-1.16);TUB0=Ve((0,-.18,1.27));SP=.83;CY=.62/.6/SP
# Ten's head while he stands there: small, slow
HK=[(0,Q(h=(0,0,0),le=.03,tw=0.)),(at('t1',-.5),Q(h=(.10,.0,-.10),le=.06)),(at('f2',.3),Q(h=(.12,.10,.0),le=.06)),(at('t2',-.2),Q(h=(.08,-.04,.05),le=.05)),(en('t2',.5),Q(h=(.14,.13,.0),le=.08)),(at('f3',.4),Q(h=(.18,.0,0),le=.10)),
(T('LIFT')[1]+.3,Q(h=(.22,0,0),le=.20)),(T('LIFT')[2]-.4,Q(h=(.25,.0,.10),le=.10)),(at('f4'),Q(h=(.28,.0,0),le=.12)),(at('t3',-.7),Q(h=(.02,0,.55),le=.05),.7),(at('t3',-.1),Q(h=(.05,0,.35),le=.05),.6),(en('t3',-.1),Q(h=(.26,.05,0),le=.10),.8),
(at('t4'),Q(h=(.24,-.10,0),le=.12)),(at('f8',2.),Q(h=(.28,.0,0),le=.13)),(at('t5'),Q(h=(.26,.10,0),le=.14)),(en('f9',.3),Q(h=(.32,.0,0),le=.12),1.),(at('t6',-.9),Q(h=(.06,0,-.30),le=.06),1.),(at('t6',.5),Q(h=(.24,.0,0),le=.10),.9),(at('t7'),Q(h=(.30,-.06,0),le=.10)),
(at('f12',1.),Q(h=(.20,.0,0),le=.06),1.2),(T('TEN3')[1]+.9,Q(h=(.10,.0,.22),le=.02),1.4),(at('t8',.1),Q(h=(.30,.0,.08),le=.05),.9),(at('f13'),Q(h=(.24,.08,0),le=.10)),(T('OUT')[1]+.5,Q(h=(.24,0,0),le=.30),.8),(T('OUT')[1]+2.6,Q(h=(.18,0,0),le=.02),1.4)]
FK=[(0,Q(h=(.10,0,0),g=(0,0),s=1.,s2=1.,w=1.,z=0.,la=.45,wi=0.)),(T('LIFT')[1]+2.,Q(s=1.)),(T('FUSE')[1]+.9,Q(s2=.55,z=.02),.5),(T('FUSE')[1]+1.7,Q(s2=.25,g=(0,.25),h=(-.14,0,0),z=.07),.6),(at('f4',-.1),Q(s2=.10,s=.55,h=(-.20,.06,0),z=.10)),(at('f5',-.3),Q(s=.25,s2=.25,h=(-.05,0,.15),g=(.2,-.2))),
(at('f5',1.),Q(h=(.05,0,.2),g=(.25,-.3),s=.35,s2=.35)),(at('f6',-.1),Q(h=(.28,0,0),g=(0,-.35),s=.30,s2=.30,la=.7)),(at('f6',1.6),Q(h=(-.06,.05,-.25),g=(-.3,.1),s=.10,s2=.10,la=.45,wi=.3)),(en('f6',.5),Q(h=(-.16,0,0),g=(0,.15),wi=0.)),
(at('f7',-.2),Q(h=(.10,.10,.10),g=(.1,-.15),s=.30,s2=.30)),(at('f8',.1),Q(h=(-.14,-.05,0),g=(0,.15),s=.05,s2=.05,w=.6,la=.9)),(at('f8',2.3),Q(h=(-.05,.0,.3),g=(.2,0),w=1.,la=.5,wi=.35)),(at('f8',4.2),Q(h=(.16,0,.05),g=(0,-.25),s=.45,s2=.45,wi=0.)),(at('f9',-.4),Q(h=(.10,.0,0),g=(0,-.2),s=.35,s2=.35)),(at('f9',.3),Q(h=(-.12,.08,0),g=(0,.2),s=.15,s2=.15)),
(at('f10',-.2),Q(h=(-.15,-.06,0),s=.0,s2=.0,w=.55,la=.85,g=(0,.15))),(at('f10',1.5),Q(h=(-.16,.16,0))),(at('f11',-.3),Q(h=(-.14,-.14,0),w=.35)),(at('f12',-.3),Q(h=(-.16,.17,.05),w=.7)),(en('f12'),Q(h=(-.20,.05,0),w=.8)),
(at('f13',-.2),Q(h=(-.18,0,0),w=.3,la=1.)),(at('f14',-.3),Q(h=(-.24,.0,0),w=.45,la=1.05)),(T('OUT')[1]+1.6,Q(h=(-.05,.0,0),wi=.5,w=.9)),(T('HAND')[1],Q(h=(-.28,0,.25),wi=0.,w=.4,g=(.15,.2)),.05),(at('v4',.6),Q(h=(-.34,.10,.40),w=.15,la=1.5),1.2),(T('AWAY')[1],Q(h=(-.05,0,.0),la=1.3),.05),(at('f15',-.4),Q(h=(-.30,0,.5))),(at('t9',.3),Q(h=(-.26,.0,.45))),(at('f16',.6),Q(h=(-.02,0,0)),1.)]
REST=[((-.24,-.03,.80),(0,-.12,-1),(-1,0,0),.35),((.24,-.03,.80),(0,-.12,-1),(1,0,0),.35)]
RIM=[((-.27,-.44,1.13),(.1,-1,-.25),(0,0,1),[.9]*4),((.30,-.45,1.13),(-.1,-1,-.25),(0,0,1),[.9]*4)]
def mixh(A,B,u):return [tuple(mixv(a,b,u) if hasattr(a,'__len__') and hasattr(b,'__len__') else ((a if hasattr(a,'__len__') else [a]*4) if u<.5 else (b if hasattr(b,'__len__') else [b]*4)) for a,b in zip(x,y)) for x,y in zip(A,B)]
blink=lambda t,s:max([0.]+[1-abs((t+s)%p-1)/.10 for p in(3.7,5.3) if abs((t+s)%p-1)<.10])
def pose(n,a,b,t):
    u=t-a;br=sin(t*1.7)*.004;F=keys(FK,t);H=keys(HK,t);tk=talk('t',t);tf=talk('f',t);hd=tuple(x+.018*N(t*.9,i*2.)+(.05*tk*sin(t*5) if i==0 else 0) for i,x in enumerate(H['h']))
    fh=tuple(x+.022*N(t*1.1,5+i)+(.05*tf*sin(t*6.1) if i==0 else 0) for i,x in enumerate(F['h']));bl=blink(t,0);line=.8+.7*tk
    fw=dict(head=fh,gaze=F['g'],shut=max(F['s'],bl),shut2=max(F['s2'],bl),worry=F['w'],lamp=F['la']*(1+.05*sin(t*9)*sin(t*3.1)),talk=tf,wide=F['wi'])
    tub=(TUB0,(0,0,0));fl=(0,-.18,.40+F['z']);fy=0.;fhands=None
    def walker(x0,y,t0,stop=None,hands=None,head=(0,0,0),le=.03):
        d=SP*t0;v=1.
        if stop:
            s0=stop-.55
            if t0>s0:q=min(t0-s0,1.1);d=SP*(s0+q-q*q/2.2);v=1-q/1.1
        ph=(d/.62*.6)%1;fe=walkfeet(ph)
        if stop and v<1:
            g=ss(0,1,1-v);fe=[(mixv(p,(-.10 if i==0 else .10,-.02+.10*(i==0),.095),g),pt*(1-g)) for i,(p,pt) in enumerate(fe)]
        sw=cos(ph*2*pi)*v;hz=.040*(1-v)+(-.004-.014*cos(ph*4*pi))*v
        ha=hands or [((-.235,-.03-.17*-sw,.82+.03*abs(sw)),(0,-.25-.2*-sw,-1),(-1,0,0),.4),((.235,-.03-.17*sw,.82+.03*abs(sw)),(0,-.25-.2*sw,-1),(1,0,0),.4)]
        TE.set((x0+d,y,0),pi/2,hz,le,-.10*sw,head,ha,fe,line,.018*sin(ph*2*pi)*v);return x0+d
    if n=='WALK':walker(-9.6,-1.9,u,head=(.10+.03*N(t,1),0,.30*ss(4,4.8,u)*(1-ss(6.4,7.4,u))-.28*ss(8.2,9.,u)*(1-ss(10.2,11,u))))
    elif n=='PASS':walker(-2.75,-1.62,u,stop=3.95,head=(.10-.04*ss(3.8,4.2,u)+.06*ss(4.6,5.2,u),.10*ss(4.8,5.4,u),1.05*ss(3.95,4.7,u)))
    elif n in('TEN1','SKIP','LIFT','FUSE','TEN2','TWO','FUSE2','TEN3','OUT'):
        ha=REST;rim=ss(T('LIFT')[1]-1.2,T('LIFT')[1]-.3,t);yy=TS[1]+.02
        ha=mixh(REST,RIM,ss(at('f2',.5),at('f2',1.7),t));hz=-.012;L0=T('LIFT')[1]
        if t>=L0:
            q=t-L0;up=ss(1.0,1.9,q);sd=ss(1.7,3.0,q);p=Ve((0,-.18,1.27))+Ve((-.74*sd,.06*sd,.30*up-.16*ss(2.5,3.1,q)));tub=(p,(0,.0-.42*ss(2.2,3.1,q),.15*sd))
            g=ss(.1,.8,q)*(1-ss(3.1,3.9,q));own=lambda w:(-(w[0]-TS[0]),-(w[1]-TS[1]),w[2])
            c=cos(tub[1][1]);hd_=[((-.40),),((.40),)];GR=[]
            for sg in(-1,1):w=p+Ve((-sg*.40*c,-.07,-.03+sg*.40*sin(tub[1][1])*-1));GR.append((own(w),(-sg*.15,-1,.05),(sg*.9,0,.35),[1.]*4))
            if q<4.3:ha=mixh(ha,GR,g)
        if n=='OUT':
            up=ss(1.2,2.6,u);bk=ss(1.9,3.5,u);fl=(.0,-.18-.40*bk,.50+.46*up);own=lambda w:(-(w[0]-TS[0]),-(w[1]-TS[1]),w[2]);w=Ve(fl)+Ve((0,0,.20+.17))
            GR=[(own(w+Ve((-sg*.205,-.06,0))),(-sg*-.25,-1,.05),(sg,0,.0),[.35,.4,.4,.45]) for sg in(-1,1)];ha=mixh(RIM,GR,ss(.2,1.1,u));fw['legs' if 0 else 'head']=fw['head'];hz=-.03*(1-up)-.012
            fhands=[((-.20+.06*bk,-.20,.42-.16*bk),(0,-.4,.9),.3),((.20-.06*bk,-.20,.42-.16*bk),(0,-.4,.9),.3)];fw['legs']=(.25*sin(u*4)*up,-.25*sin(u*4+.7)*up)
        TE.set((TS[0],TS[1]-.05*(n=='OUT')*ss(1.9,3.5,u),0),pi,hz+br,H['le'],0.,hd,ha,None,line)
        if at('f6',-.2)<t<at('f6',1.6) :k=ss(at('f6',-.2),at('f6',.5),t);fhands=[((-.10+.03*k,-.19-.02*k,.10+.04*k),(.5,-.3,.6),.5-.2*k),((.10-.03*k,-.19-.02*k,.10+.04*k),(-.5,-.3,.6),.5-.2*k)]
        if n=='TWO' and t>at('f13'):k=ss(at('f14',-.5),at('f14',.5),t);fhands=[(mixv((-.10,-.19,.10),(-.20,-.20,.42),k),mixv((.5,-.3,.6),(0,-.4,.9),k),.4),(mixv((.10,-.19,.10),(.20,-.20,.42),k),mixv((-.5,-.3,.6),(0,-.4,.9),k),.4)]
    elif n=='HAND':
        tub=((-.74,-.12,1.41),(0,-.42,.15));k=ss(at('v4',-.3),at('v4',1.2),t);g=ss(at('v4',1.2),at('v4',1.9),t)
        TE.set((0,-1.6,0),pi/2,-.012+br,.03,0,(.16+.20*k,-.06*k,-.25-.45*k),[((-.25,-.04,.80-.055*k),(0,-.10,-1),(-1,0,0),[.15+.5*g,.15+.5*g,.5,.7]),REST[1]],None,.9)
        fl=(.03,-2.05,0);fy=pi/2;h0=(.13,-.16,.12);h1=(.212,-.030,.530);fhands=[((-.13,-.12,.08),(0,-.5,-.6),.4),(mixv(h0,h1,k),mixv((0,-.5,.5),(.10,.0,1),k),.15+.75*g)]
    elif n=='AWAY':
        tub=((-.74,-.12,1.41),(0,-.42,.15));x0=-.6;X=walker(x0,-1.6,u,hands=[((-.25,-.04,.75),(0,-.10,-1),(-1,0,0),[.6,.7,.7,.8]),((.235,-.03-.14*cos(u/CY*2*pi),.82),(0,-.25,-1),(1,0,0),.4)],head=(.08+.16*ss(at('f15',.8),at('f15',1.6),t)*(1-ss(at('f16',.5),at('f16',1.5),t)),0,-.55*ss(at('f15',.6),at('f15',1.4),t)*(1-ss(at('f16',.6),at('f16',1.6),t))))
        st=u*2*pi/CY*1.5;fl=(X+.03,-2.05,.012*abs(sin(st)));fy=pi/2;fw['legs']=(.42*sin(st),-.42*sin(st));fw['head']=(fw['head'][0],fw['head'][1]+.05*sin(st),fw['head'][2]);fhands=[((-.17,-.05-.06*sin(st),.05),(0,-.3,-.9),.3),((.212,-.030,.530),(.10,0,1),.9)]
    if n in('WALK','PASS'):fw['lamp']*=.5
    FU.set(fl,fy,0.02*sin(t*1.3) if n!='AWAY' else .03,hands=fhands,**fw);TUB.location=tub[0];TUB.rotation_euler=tub[1]
# camera: from, to, look from, look to, lens from, to, f-stop, what is sharp
CAM=dict(WALK=((-11.9,-3.15,1.45),)*2+((0,-1.75,1.55),)*2+(30,30,4.,(-7.,-1.9,1.3)),PASS=((1.9,-4.0,.95),(1.72,-3.75,1.0),(-.55,-1.0,1.02),(.0,-1.0,1.08),30,32,4.,(.2,-1.5,1.3)),
TEN1=((.62,.50,1.66),(.54,.42,1.66),(.03,-1.12,1.55),(.03,-1.12,1.56),50,52,2.,'ten'),SKIP=((-.66,-2.25,1.86),(-.58,-2.12,1.82),(.08,-.3,1.10),(.06,-.3,1.14),38,40,2.8,(0,-.4,1.2)),
LIFT=((2.05,-1.75,1.72),(1.95,-1.62,1.70),(-.02,-.55,1.25),(-.08,-.5,1.28),38,40,3.5,(0,-.4,1.3)),FUSE=((.30,-1.10,1.38),(.25,-1.0,1.37),(0,-.2,1.215),(0,-.2,1.235),52,56,3.2,'fuse'),FUSE2=((-.34,-1.02,1.42),(-.29,-.96,1.41),(.01,-.2,1.235),(.01,-.2,1.24),54,57,3.2,'fuse'),
TEN2=((-.34,-.10,1.40),(-.30,-.14,1.40),(.05,-1.12,1.565),(.05,-1.12,1.57),44,46,2.4,'ten'),TEN3=((.30,-.02,1.42),(.18,-.34,1.46),(.04,-1.12,1.57),(.04,-1.12,1.575),44,50,2.2,'ten'),
TWO=((2.0,-2.25,1.45),(1.86,-2.10,1.45),(.02,-.68,1.24),(.02,-.68,1.25),38,40,3.5,(0,-.6,1.4)),OUT=((1.95,-2.35,1.20),(1.85,-2.45,1.25),(.02,-.72,1.20),(.02,-.85,1.28),34,35,3.5,(0,-.6,1.3)),
HAND=((2.15,-2.42,.74),(2.15,-2.42,.74),(.05,-1.97,.73),(.05,-1.97,.73),60,60,2.8,(.1,-2.0,.7)),AWAY=((-3.3,-2.75,.62),(-3.2,-2.7,.66),(2.0,-1.75,.95),(3.0,-1.75,1.0),32,34,5.,(1.5,-1.85,.9)))
if __name__=='__main__':
    c=bpy.data.cameras.new('c');co=link(bpy.data.objects.new('c',c));S.camera=co;c.dof.use_dof=True;c.clip_end=60
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.016,.020,.040,1);w.node_tree.nodes['Background'].inputs[1].default_value=1.
    # one warm lamp over the skip, a cold edge, a red back light
    light((-.6,-1.6,3.9),(0,-.6,1.1),70,(1,.72,.46),.8);light((2.2,2.0,3.2),(0,-.8,1.3),85,(.36,.58,1.),.9);light((-2.8,1.6,2.6),(0,-1.,1.3),55,(1,.22,.28),.8);light((1.8,-3.8,2.6),(0,-1.2,1.2),26,(.60,.72,1.),1.6);k1=light((0,0,2.9),(0,0,1),0,(1,.72,.46),.6)
    def setcam(n,a,b,t):
        u=.5;hh=Ve((0,0,0))
        p,q,l,m,z0,z1,fs,f=CAM[n];A=Ve(mixv(p,q,u));L=Ve(mixv(l,m,u));z=z0+(z1-z0)*u
        bpy.context.view_layer.update();f=TE.helm.matrix_world@Ve((0,-.14,.13)) if f=='ten' else FU.eye[0][0].matrix_world.translation if f=='fuse' else Ve(f)
        A+=hh;L+=hh*.5;co.location=A;co.rotation_euler=(L-A).to_track_quat('-Z','Y').to_euler();c.lens=z;c.dof.focus_distance=(f-A).dot((L-A).normalized());c.dof.aperture_fstop=fs
    wh=sys.argv[1];W_,H_,SPP=[int(x) for x in sys.argv[2].split('x')];S.render.engine='CYCLES';y=S.cycles;y.device='CPU';y.samples=SPP;y.use_adaptive_sampling=False;y.use_denoising=True;y.denoiser='OPENIMAGEDENOISE';y.max_bounces=4;y.diffuse_bounces=2;y.glossy_bounces=2;y.transmission_bounces=3;y.caustics_reflective=y.caustics_refractive=False;y.sample_clamp_indirect=3;y.sample_clamp_direct=12;y.use_light_tree=True
    r=S.render;r.resolution_x=W_;r.resolution_y=H_;r.use_persistent_data=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.35;r.image_settings.file_format='JPEG';r.image_settings.quality=95;os.makedirs('pic',exist_ok=True);os.makedirs('test',exist_ok=True)
    from bpy_extras.object_utils import world_to_camera_view as wv
    desc=lambda o:[o]+[x for c in o.children for x in desc(c)]
    AC=[o for q in(FU.root,TE.root,TUB) for o in desc(q) if o.type in('MESH','CURVE')];MO=('WALK','PASS','AWAY')
    def region(n):
        bpy.context.view_layer.update();x0=y0=1.;x1=y1=0.
        for o in AC:
            if n in MO and o in desc(TUB):continue
            P=[wv(S,co,o.matrix_world@Ve(c)) for c in o.bound_box]
            if min(p.z for p in P)<.05:
                if max(p.z for p in P)<.05:continue
                P=[p for p in P if p.z>.05]
            a_,b_,c_,d_=min(p.x for p in P),max(p.x for p in P),min(p.y for p in P),max(p.y for p in P)
            if b_<0 or a_>1 or d_<0 or c_>1:continue
            x0,x1,y0,y1=min(x0,a_),max(x1,b_),min(y0,c_),max(y1,d_)
        if n in MO:y0-=.55*(y1-y0)
        m=.035;return max(0,x0-m),min(1,x1+m),max(0,y0-m*1.6),min(1,y1+m*1.6)
    def shoot(p,reg=None,spp=SPP):
        y.samples=spp;r.use_border=r.use_crop_to_border=reg is not None
        if reg:r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=reg
        q=os.path.abspath(p).replace('.jpg','_tmp.jpg');r.filepath=q;bpy.ops.render.render(write_still=True);os.replace(q,p)
    STEP=dict(TEN1=6,TEN2=6,TEN3=6,SKIP=6,WALK=3,PASS=2,LIFT=2,OUT=2,HAND=4,AWAY=3);tot=0
    pts=[float(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else None;d_='test' if wh=='test' else 'pic'
    for i,(n,a,b) in enumerate(SH):
        f0,f1=round(a*24),round(b*24);F=list(range(f0,f1,STEP.get(n,4)))+[f1]
        if pts:F=[round(p*24) for p in pts if a<=p<b]
        if not F:continue
        T_=lambda f:min(max(f/24,a),b-.001);pl=f'{d_}/P{i:02d}.jpg';RG=None
        if n not in MO:
            Z=[]
            for q in np.linspace(a,b-.002,9):pose(n,a,b,q);setcam(n,a,b,q);Z.append(region(n))
            RG=(min(z[0] for z in Z),max(z[1] for z in Z),min(z[2] for z in Z),max(z[3] for z in Z))
        if not os.path.exists(pl):
            tm=(a+b)/2;pose(n,a,b,tm);setcam(n,a,b,tm)
            if n in MO:
                for o in AC:o.hide_render=o not in desc(TUB)
                FU.l.energy=0
            shoot(pl,None,28)
            for o in AC:o.hide_render=False
        q=time.time()
        for f in F:
            p=f'{d_}/S{i:02d}_{f:05d}.jpg';tot+=1
            if os.path.exists(p):continue
            t=T_(f);pose(n,a,b,t);setcam(n,a,b,t);g=RG or region(n);json.dump([g,W_,H_],open(p[:-3]+'json','w'));shoot(p,g)
        print('shot',i,n,len(F),'pictures, size %.2f'%((g[1]-g[0])*(g[3]-g[2]) if F else 0),round(time.time()-q),'s',flush=True)
    print('ALL',tot)
