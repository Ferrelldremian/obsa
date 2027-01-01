from cast import *
from PIL import Image,ImageDraw,ImageFont
PAL=[(1.,.42,.10),(1.,.10,.34),(.10,.62,1.),(.15,1.,.62),(.62,.22,1.),(1.,.72,.25)]
def start(w,h,spp):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.samples=spp;c.use_adaptive_sampling=True;c.adaptive_threshold=.06;c.adaptive_min_samples=3;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=3;c.diffuse_bounces=1;c.glossy_bounces=3;c.transparent_max_bounces=8;c.caustics_reflective=c.caustics_refractive=False;c.sample_clamp_indirect=3;c.sample_clamp_direct=40;c.use_light_tree=True;c.seed=3
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.use_persistent_data=True;s.world=bpy.data.worlds.new('w');s.world.use_nodes=True;b=s.world.node_tree.nodes['Background'];b.inputs[0].default_value=(.04,.055,.11,1);b.inputs[1].default_value=.45;s.render.fps=24;s.render.threads_mode='AUTO';return s
def junklib():
    G=rusty;m=[G('j1',(.16,.17,.18),wear=.7),G('j2',(.05,.13,.14),wear=.6),G('j3',(.26,.20,.12),wear=.5),G('j4',(.30,.06,.03),wear=.6),G('j5',(.34,.33,.30),wear=.35,me=1.),G('j6',(.06,.06,.065),wear=.6)];L=[]
    t_=lambda p,r,q,c=False:L.append(tube(p,r,m[q],c))
    t_([(.06*math.cos(a),.06*math.sin(a),a*.008-.12) for a in np.linspace(0,30,200)],.0075,0);t_([(.045*math.cos(a),.045*math.sin(a),a*.006-.1) for a in np.linspace(0,34,220)],.006,4)
    def gear(r,n,h,q):
        bm=bmesh.new();V=[];k=n*4
        P_=[((r if (i%4) in(0,1) else r*.82)*math.cos(2*math.pi*i/k),(r if (i%4) in(0,1) else r*.82)*math.sin(2*math.pi*i/k)) for i in range(k)];a=[bm.verts.new((x,y,-h/2)) for x,y in P_];b=[bm.verts.new((x,y,h/2)) for x,y in P_];bm.faces.new(a[::-1]);bm.faces.new(b);[bm.faces.new((a[i],a[(i+1)%k],b[(i+1)%k],b[i])) for i in range(k)];L.append(frombm('gear',bm,m[q]))
    gear(.14,14,.035,2);gear(.09,10,.04,4);gear(.19,20,.03,0)
    L.append(cyl((0,0,0),.045,.62,m[1],n='pipe'));L.append(cyl((0,0,0),.028,.8,m[3],n='pipe'));t_([(0,0,-.2),(0,0,0),(.03,0,.08),(.11,0,.12),(.25,0,.12)],.04,5);L.append(box((0,0,0),(.30,.22,.14),m[1],bev=.015));L.append(box((0,0,0),(.24,.34,.05),m[3]));L.append(box((0,0,0),(.62,.07,.035),m[0]));L.append(box((0,0,0),(.45,.38,.012),m[2]))
    L.append(lathe([(0,-.1),(.10,-.1),(.13,.08),(.14,.085),(.125,.07),(.09,-.085),(0,-.085)],m[4],32));L.append(lathe([(0,0),(.11,.004),(.15,.03),(.155,.032),(.11,-.004),(0,-.008)],m[4],32));L.append(cyl((0,0,0),.11,.20,m[3],n='can'));L.append(lathe([(0,-.09),(.085,-.09),(.10,-.02),(.075,.05),(.02,.075),(.018,.09),(0,.095)],m[2],28))
    for o in L:o.location=(0,0,-60)
    return L,m
def heap(L,lo,hi,n,top,seed,s=(.75,1.25),keep=lambda p:True):
    r=np.random.default_rng(seed);O=[]
    for i in range(n):
        x,y=r.uniform(lo[0],hi[0]),r.uniform(lo[1],hi[1]);z=top(x,y)-abs(r.normal(0,.10))
        if keep((x,y,z)):O.append(dup(L[r.integers(len(L))],TRS((x,y,z),tuple(r.uniform(-1.,1.,2)*1.5)+(r.uniform(0,6.3),),r.uniform(*s))))
    return O
def text(s,loc,rot,size,m,font='anton',ex=.006):
    f=bpy.data.curves.new('tx','FONT');f.body=s;f.size=size;f.align_x='CENTER';f.align_y='CENTER';f.extrude=ex;f.font=bpy.data.fonts.load(os.path.abspath(f'fonts/{font}.ttf'),check_existing=True);o=link(bpy.data.objects.new('tx',f));f.materials.append(m);o.location=loc;o.rotation_euler=rot;return o
def chalk():
    im=Image.new('RGB',(900,520),(26,30,30));d=ImageDraw.Draw(im);f=ImageFont.truetype('fonts/hand.ttf',150);g=ImageFont.truetype('fonts/hand.ttf',92);d.text((450,120),'SCRAP',font=f,fill=(214,210,196),anchor='mm');d.text((450,270),'by weight',font=g,fill=(200,196,182),anchor='mm');d.text((450,390),'NO RETURNS',font=g,fill=(206,202,188),anchor='mm');a=np.asarray(im).astype(float);r=np.random.default_rng(2);a=a*(.72+.28*r.random((520,900,1)))+6*r.random((520,900,1));Image.fromarray(a.clip(0,255).astype(np.uint8)).save('chalk.png')
    M,t=mat('chalk');i=t('ShaderNodeTexImage');i.image=bpy.data.images.load(os.path.abspath('chalk.png'));t.out(t(P,{'Base Color':i.outputs[0],'Roughness':.95}));o=mesh('sign',[(-.34,0,-.2),(.34,0,-.2),(.34,0,.2),(-.34,0,.2)],[(0,1,2,3)],M,False);u=o.data.uv_layers.new(name='u');u.data.foreach_set('uv',[0,0,1,0,1,1,0,1]);return o
def cloak(m,hood,eye,H=1.6):
    f=lambda p:smin(smin(cap(p,(0,0,.1),(0,0,H-.38),.27,.17),ell(p,(0,0,H-.40),(.23,.15,.12)),.08),ell(p,(0,.01,H-.14),(.125,.145,.16)),.05)+.012*np.sin(np.arctan2(p[:,1],p[:,0])*9+p[:,2]*2)*np.clip(1.2-p[:,2],0,1)
    g=lambda p:np.maximum(np.maximum(f(p),-ell(p,(0,.15,H-.15),(.085,.10,.105))),-p[:,2]+.01);a=sdfmesh(g,(-.36,-.36,0),(.36,.36,H+.08),.016,m,'cloak');b=ball((0,.045,H-.15),(.075,.07,.095),hood,seg=18);c=[ball((x*.028,.112,H-.145),.0085,eye,seg=8) for x in(1,-1)];return [a,b]+c
def market(seed=4):
    r=np.random.default_rng(seed);L,jm=junklib();wood=rusty('wood',(.13,.075,.04),(.05,.03,.02),.3,.75,1.5,0.);iron=rusty('iron',(.07,.07,.075),wear=.7);wall=rusty('wall',(.06,.065,.07),(.07,.035,.02),.6,.6,.5,.2);tar=[cloth('t%d'%i,c,.7) for i,c in enumerate(((.20,.03,.03),(.03,.11,.13),(.24,.14,.03),(.08,.05,.13),(.05,.10,.05),(.16,.14,.11)))];bulb=[glow('b%d'%i,c,7) for i,c in enumerate(PAL)];neon=[glow('n%d'%i,c,2.4) for i,c in enumerate(PAL)]
    # the floor: wet stones and puddles
    M,t=mat('floor');p=t('ShaderNodeNewGeometry').outputs['Position'];br=t('ShaderNodeTexBrick',{'Vector':p,'Scale':1.9,'Mortar Size':.018,'Mortar Smooth':.3});n=t.noise(p,.7,5.);pu=t.ramp(n,.50,.58);f=t.noise(p,14.,7.,.7);c=t.mix(t.ramp(f,.3,.7),(.022,.022,.025),(.062,.058,.056));c=t.mix(pu,c,(.006,.007,.009));h=t.m('ADD',t.m('MULTIPLY',br.outputs[1],-1.),t.m('MULTIPLY',f,.5));b=t.bump(t.m('MULTIPLY',h,t.m('SUBTRACT',1.,pu)),.55,.02);t.out(t(P,{'Base Color':c,'Roughness':t.m('ADD',.05,t.m('MULTIPLY',t.m('SUBTRACT',1.,pu),t.m('ADD',.22,t.m('MULTIPLY',f,.3)))),'Normal':b}));mesh('floor',[(-60,-30,0),(60,-30,0),(60,30,0),(-60,30,0)],[(0,1,2,3)],M,False)
    plank=box((0,0,-60),(2.56,1.5,.05),wood);post=box((0,0,-60),(.07,.07,2.5),iron);rail=cyl((0,0,-60),.02,2.6,iron);cnt=box((0,0,-60),(2.1,.62,.86),wood,bev=.02);lad=group([cyl((x*.2,0,0),.022,2.7,wood) for x in(1,-1)]+[cyl((0,0,-1.2+i*.28),.016,.4,wood,(0,math.pi/2,0)) for i in range(9)]);lo=list(lad.children);lad.location=(0,0,-60)
    canv=[]
    for i,m in enumerate(tar):
        N,K=16,10;V=[(-1.28+2.56*a/(N-1),-.0-1.15*b/(K-1),.55-.55*(b/(K-1))**1.3-.07*math.sin(math.pi*a/(N-1)*2.)**2*(b/(K-1))-.05*abs(math.sin(a*1.9+i))) for b in range(K) for a in range(N)];o=mesh('canopy',V,[(b*N+a,b*N+a+1,(b+1)*N+a+1,(b+1)*N+a) for b in range(K-1) for a in range(N-1)],m);o.modifiers.new('s','SOLIDIFY').thickness=.01;o.location=(0,0,-60);canv.append(o)
    bb=ball((0,0,-60),1.,bulb[0],seg=14);bs=[bb]+[bpy.data.objects.new('b',bb.data.copy()) for _ in range(5)]
    for o,m in zip(bs,bulb):o.data.materials.clear();o.data.materials.append(m)
    shd=lathe([(.02,.10),(.05,.09),(.13,.0),(.135,.0),(.055,.10),(.02,.115)],iron,20);shd.location=(0,0,-60)
    wm=[cloth('ck%d'%i,c,1.,1.) for i,c in enumerate(((.05,.045,.05),(.09,.06,.035),(.03,.05,.07)))];hood=plain('hood',(.004,.004,.005),.9);eyes=[glow('e%d'%i,c,5) for i,c in enumerate(((1,.7,.2),(.3,1,.8),(1,.3,.3)))];ck=[cloak(m,hood,e,h_) for m,e,h_ in zip(wm,eyes,(1.62,1.45,1.78))]
    [setattr(o,'location',(o.location.x,o.location.y,o.location.z-60)) for g in ck for o in g];bpy.context.view_layer.update();W=[]
    def guest(k,Mx,seed_=0,walk=None):
        O=[(dup(o,Mx),o.matrix_world.copy()) for o in ck[k]];[setattr(o,'matrix_world',Mx@TRS((0,0,60))@b) for o,b in O];W.append((O,Mx,seed_,walk));return O
    names=iter(('LEGS','DOORBELLS','TIN FISH','EYES','HOT NOODLES','TEETH','WHISTLES','ARMS','KEYS','SPARE EARS','BOLTS','HATS','TRAYS','SOUP'))
    for side in(1,-1):
        y0=2.35 if side==1 else -5.75
        for lay in range(7):
            z=lay*2.5
            for i in range(-11,12):
                x=i*2.6;S=TRS((x,y0+side*.25*lay*.0,z),(0,0,0 if side==1 else math.pi))
                if abs(x)>24 and lay>3:continue
                dup(post,S@TRS((-1.3,-.62,1.25)));
                if lay:dup(plank,S@TRS((0,.1,0)));dup(rail,S@TRS((0,-.62,.92),(0,math.pi/2,0)))
                if r.random()<.86:dup(canv[r.integers(6)],S@TRS((0,.15,1.72+r.uniform(-.05,.1))))
                k=r.integers(6)
                near=lay==0 and side==1 and abs(x)<2
                if not near:
                    dup(cnt,S@TRS((0,-.1,.43)))
                    for q in range(r.integers(4,8) if lay<3 else 2):dup(L[r.integers(len(L))],S@TRS((r.uniform(-.95,.95),-.1+r.uniform(-.2,.2),.98),tuple(r.uniform(0,6.3,3)),r.uniform(.6,1.)))
                    for q in range(3 if lay<2 else 1):dup(L[r.integers(len(L))],S@TRS((r.uniform(-1.1,1.1),-.45+r.uniform(-.1,.1),1.55+r.uniform(-.1,.1)),tuple(r.uniform(0,6.3,3)),r.uniform(.5,.9)))
                nb=r.integers(1,4)
                for q in range(nb):xx=r.uniform(-1.1,1.1);zz=1.5+r.uniform(-.1,.25);dup(bs[k],S@TRS((xx,-.55,zz),(0,0,0),.042));dup(shd,S@TRS((xx,-.55,zz+.0)))
                if r.random()<.30 and not near:guest(r.integers(3),S@TRS((r.uniform(-.7,.7),.55 if lay==0 else .45,0),(0,0,math.pi+r.uniform(-.4,.4))),r.integers(100))
                if r.random()<.16 and lay<5 and not(side==1 and abs(x)<4 and lay==0):
                    for o in lo:c=dup(o,S@TRS((.9,-.75,1.25),(.10,0,0))@o.matrix_basis)
                if lay<5 and r.random()<(.36 if lay else .5) and not near:
                    nm=next(names,None)
                    if nm is None:names=iter(('GEARS','LEFT SHOES','SPRINGS','TEA','LAMPS','KNEES','FISH','MAPS','BELLS','OIL','HANDS','WIGS','BROTH','TUBES','PIPES'));nm=next(names)
                    text(nm,tuple(S@Vector((0,-.80,2.02))),(math.pi/2,0,0 if side==1 else math.pi),.30,neon[(k+1)%6])
                if lay<2 and abs(x)<15:point(tuple(S@Vector((0,-.9,1.45))),[42,26][lay],PAL[k],.15)
    mesh('wallb',[(-60,4.2,0),(60,4.2,0),(60,4.2,30),(-60,4.2,30)],[(0,1,2,3)],wall,False);mesh('walla',[(-60,-7.6,0),(-60,-7.6,30),(60,-7.6,30),(60,-7.6,0)],[(0,1,2,3)],wall,False)
    mesh('wallc',[(28,-9,0),(28,6,0),(28,6,40),(28,-9,40)],[(0,1,2,3)],wall,False);mesh('walld',[(-28,-9,0),(-28,-9,40),(-28,6,40),(-28,6,0)],[(0,1,2,3)],wall,False);area((26,-1.7,7),(28,-1.7,7),900,(1.,.30,.45),5.)
    for i in range(14):
        x=r.uniform(-24,24);z=r.uniform(5,14);tube([(x+u*.6,3.-9*u,z-1.2*math.sin(math.pi*u)) for u in np.linspace(0,1,20)],.012,iron)
        for q in range(4):u=(q+.7)/5;dup(bs[r.integers(6)],TRS((x+u*.6,3.-9*u,z-1.2*math.sin(math.pi*u)-.05),(0,0,0),.05))
    for x in(-20,-13,-5,6,15):cyl((x,-1.6,15.),.9,16,wall,(math.pi/2,0,0),32)
    # people in the lane
    for i,(x,y,a,k,v) in enumerate(((-7.5,-4.0,-1.2,0,0),(-6.9,-4.3,2.,1,0),(-2.4,-4.4,2.8,2,0),(3.2,-4.1,2.9,0,0),(5.6,1.,.2,1,0),(7.5,-3.9,-2.,2,0),(4.6,-1.9,1.57,2,.42),(11,-3.3,1.57,0,.35),(-4.6,.85,.1,1,0),(-9.3,.8,.3,2,0),(16,-1.5,1.57,1,.5))):guest(k,TRS((x,y,0),(0,0,a)),i,v)
    # the palace, far up at the end
    nx=glow('pal',(1.,.16,.55),16);text('CHROME PALACE',(5.5,3.1,19.3),(math.pi/2+.35,0,0),1.5,nx,ex=.03)
    return dict(L=L,jm=jm,guests=W,iron=iron,wood=wood)
def skip(w):
    L=w['L'];rs=rusty('skip',(.20,.13,.03),(.17,.06,.02),.95,.5,.8,.5);X0,X1,Y0,Y1,H=-1.35,1.35,.28,1.62,.98
    V=[];q=.07
    for z,e in((.10,.16),(H,0.)):V+=[(X0+e,Y0+e*.5,z),(X1-e,Y0+e*.5,z),(X1-e,Y1-e*.5,z),(X0+e,Y1-e*.5,z)]
    o=mesh('skip',V,[(3,2,1,0),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],rs,False);d=o.modifiers.new('s','SOLIDIFY');d.thickness=.02;b=o.modifiers.new('b','BEVEL');b.width=.01
    tube([(X0,Y0,H),(X1,Y0,H),(X1,Y1,H),(X0,Y1,H)],.030,rs,True)
    for x in np.linspace(X0+.25,X1-.25,6):o=box((x,Y0+.005,.54),(.07,.05,.88),rs,(-.09,0,0),.008)
    for x in(X0+.1,X1-.1):cyl((x,Y0-.03,.62),.05,.10,rs,(math.pi/2,0,0))
    for x in(-.9,.9):box((x,.95,.05),(.14,1.1,.10),rs)
    s=chalk();s.location=(-.72,.215,.58);s.rotation_euler=(-.09,.06,0);bk=box((-.72,.226,.58),(.72,.014,.44),w['wood'],(-.09,.06,0),.004)
    FX,FY=.05,.74;top=lambda x,y:1.02+.30*math.exp(-((x+.75)**2+(y-1.05)**2)/.16)+.34*math.exp(-((x-.85)**2+(y-1.1)**2)/.15)+.22*math.exp(-((x-.05)**2+(y-1.35)**2)/.12)-.05*(y<.5);far=lambda p:math.hypot(p[0]-FX,(p[1]-FY)*1.)>.30 and not(abs(p[0]-FX)<.27 and p[1]<FY+.05)
    heap(L,(X0+.15,Y0+.14),(X1-.15,Y1-.14),240,top,7,keep=far);heap(L,(FX-.3,.40),(FX+.3,.62),26,lambda x,y:.95,8,(.5,.75))
    # what lies on top of him: a tub, a wheel, a few bits
    jm=w['jm'];tub=lathe([(0,.0),(.20,.0),(.215,-.02),(.265,-.27),(.280,-.275),(.283,-.262),(.272,-.255),(.228,-.0),(.20,.018),(0,.018)],rusty('tub',(.40,.42,.42),(.15,.07,.03),.35,.4,2.,1.),48);th=[tube([(x*.255,-.05,-.12),(x*.31,-.04,-.13),(x*.31,.04,-.13),(x*.255,.05,-.12)],.010,jm[5]) for x in(1,-1)];tub=group([tub]+th,'tub')
    st=plain('spoke',(.5,.5,.5),.35,1.);wh=[tube([(.24*math.cos(a),.24*math.sin(a),0) for a in np.linspace(0,2*math.pi,60)[:-1]],.013,jm[5],True),tube([(.225*math.cos(a),.225*math.sin(a),0) for a in np.linspace(0,2*math.pi,60)[:-1]],.007,st,True),cyl((0,0,0),.022,.07,st)]+[tube([(.02*math.cos(a),.02*math.sin(a),.02*(-1)**i),(.222*math.cos(a+.25*(-1)**i),.222*math.sin(a+.25*(-1)**i),0)],.0016,st) for i,a in enumerate(np.linspace(0,2*math.pi,25)[:-1])];wh=group(wh,'wheel')
    return dict(tub=tub,wheel=wh,F=(FX,FY,.90))
