from cast import *
from shots import *
from PIL import Image,ImageDraw
import time
W,H,SPP=[int(x) for x in sys.argv[1].split('x')];ONLY=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2]!='all' else None;TEST=[float(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else None
OUT='fr' if not TEST else 'tt';os.makedirs(OUT,exist_ok=True)
def start(w,h,spp):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.samples=spp;c.use_adaptive_sampling=False;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=3;c.diffuse_bounces=1;c.glossy_bounces=2;c.transparent_max_bounces=6;c.caustics_reflective=c.caustics_refractive=False;c.sample_clamp_indirect=3;c.sample_clamp_direct=30;c.use_light_tree=True;c.seed=3
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.use_persistent_data=True;s.world=bpy.data.worlds.new('w');s.world.use_nodes=True;b=s.world.node_tree.nodes['Background'];b.inputs[0].default_value=(.035,.06,.13,1);b.inputs[1].default_value=.14;s.render.fps=24;return s
sc=start(W,H,SPP);t0=time.time()
cd=bpy.data.cameras.new('c');cam=link(bpy.data.objects.new('c',cd));sc.camera=cam;cd.clip_start=.03;cd.clip_end=400;cd.dof.use_dof=True
# ------------------------------------------------------------------ inside the heel of the shoe
def neon(n,col,s):
    "a tube that can be switched: lit, or dark glass"
    M,t=mat(n);M.cycles.emission_sampling='NONE';e=t('ShaderNodeEmission',{0:col,1:s});g=t(P,{'Base Color':[x*.16+.02 for x in col],'Roughness':.15,'Coat Weight':1.});m=t('ShaderNodeMixShader');t.t.links.new(g.outputs[0],m.inputs[1]);t.t.links.new(e.outputs[0],m.inputs[2]);t.out(m);return M,m
PK,sw1=neon('pink',(1.,.035,.26),1.9);PK2,sw2=neon('pink2',(1.,.035,.27),2.6)
steel=rusty('steelw',(.15,.16,.18),wear=.5,sc=.8,me=.7);dark=rusty('darkw',(.05,.05,.058),wear=.45,me=.6);wood=rusty('woodw',(.16,.09,.045),(.06,.035,.02),.3,.75,1.5,0.);wire=plain('wire',(.20,.20,.21),.4,1.);rub=plain('rub',(.02,.02,.022),.6)
IN=[];a0=set(bpy.data.objects)
HX=(-2.02,-1.06);HY=(-.44,.34)
for c_,d_ in(((HX[1]+1.6,.1,-.03),(3.2,2.5,.06)),((HX[0]-.5,.1,-.03),(1.,2.5,.06)),((sum(HX)/2,(HY[1]+1.35)/2,-.03),(HX[1]-HX[0],1.35-HY[1],.06)),((sum(HX)/2,(HY[0]-1.15)/2,-.03),(HX[1]-HX[0],HY[0]+1.15,.06))):box(c_,d_,steel,bev=.006)
for q in((HX[0],HY[0],HX[1],HY[0]),(HX[0],HY[1],HX[1],HY[1]),(HX[0],HY[0],HX[0],HY[1]),(HX[1],HY[0],HX[1],HY[1])):tube([(q[0],q[1],.006),(q[2],q[3],.006)],.016,dark)
lid=box((-1.54,HY[1]+.05,.42),(.94,.03,.80),dark,(-.16,0,0),.008);cyl((-1.54,HY[1]+.01,.72),.012,.24,wire,(0,math.pi/2,0))
for x in(-1.33,-.98):pass
for z in np.arange(-2.2,.0,.27):cyl((-1.02,-.05,z-.1),.014,.44,wire,(math.pi/2,0,0))
for y in(-.27,.17):cyl((-1.02,y,-1.2),.02,2.5,wire)
r=np.random.default_rng(5)
for i in range(60):cyl((r.uniform(-2.6,2.1),r.choice([-1.02,1.22]),.004),.011,.012,wire,seg=10)
# the back of the sign: glass tubes, holders, a wire guard, a ribbed plate
for i,x in enumerate(np.linspace(-2.55,2.05,9)):
    k=.10*math.sin(i*1.7);tube([(x+k*math.sin(z*1.4),1.12-.02*z,z) for z in np.linspace(-.3,3.4,24)],.034,PK)
    for z in(.35,1.25,2.2):cyl((x+k*math.sin(z*1.4),1.17-.02*z,z),.020,.09,rub,(math.pi/2,0,0),14)
for z in np.arange(.10,1.55,.145):tube([(-2.9,1.035,z),(2.4,1.035,z)],.0042,wire)
for x in np.arange(-2.85,2.4,.29):tube([(x,1.035,0),(x,1.035,1.5)],.0042,wire)
for i in range(40):box((-3.0+i*.14,1.26,.72),(.07,.03,1.5),dark,bev=.008)
tube([(-3.,1.03,1.52),(2.5,1.03,1.52)],.022,steel)
for x in(-2.75,2.28):box((x,.95,1.5),(.11,.11,3.6),steel,bev=.01);tube([(x,.95,.4),(x*.55,.98,3.)],.03,steel)
box((1.72,.72,.22),(.62,.5,.44),dark,bev=.02);[box((1.50+.085*i,.463,.25),(.035,.02,.26),steel,bev=.005) for i in range(6)];box((1.78,.74,.52),(.36,.34,.16),steel,bev=.02)
for i in range(4):tube([(1.55+.1*i,.72,.6),(1.5+.12*i,.9,.95+.1*i),(1.2+.2*i,1.12,1.25),(1.0+.25*i,1.14,1.9)],.012,rub)
box((-2.42,.66,.16),(.46,.42,.32),wood,bev=.01);bl=plain('bulbg',(.65,.62,.58),.1,0.,(60,.05,.001))
for i in range(7):ball((-2.56+.14*(i%3),.56+.11*(i//3),.36),.050,bl,seg=18)
tube([(2.0,.3,.02),(1.5,.1,.02),(1.15,-.35,.02),(1.4,-.75,.02),(2.2,-.9,.02)],.013,rub)
for x,w_ in((-3.05,1),(2.55,1)):
    for j in range(5):box((x,-.98+.5*j,1.45),(.05,.47,3.1),dark,bev=.01)
    for z in(.5,1.5,2.5):box((x+(.05 if x<0 else -.05),.02,z),(.06,2.5,.07),steel,bev=.01)
tube([(-3.,-.6,0),(-2.98,-.55,1.2),(-2.96,-.2,1.9),(-2.95,.5,3.)],.03,rub)
# the city outside
Mw,t=mat('win');v=t.obj();q=t('ShaderNodeSeparateXYZ',{0:v}).outputs;cx,cz=t.m('DIVIDE',q[0],.62),t.m('DIVIDE',q[2],.95);wn=t('ShaderNodeTexWhiteNoise',{'Vector':t('ShaderNodeCombineXYZ',{0:t.m('FLOOR',cx),1:t.m('FLOOR',cz),2:t('ShaderNodeObjectInfo').outputs['Random']}).outputs[0]});fx,fz=t.m('FRACT',cx),t.m('FRACT',cz);wi=t.m('MULTIPLY',t.m('MULTIPLY',t.m('GREATER_THAN',fx,.2),t.m('LESS_THAN',fx,.8)),t.m('MULTIPLY',t.m('GREATER_THAN',fz,.3),t.m('LESS_THAN',fz,.8)));lit=t.m('LESS_THAN',wn.outputs[0],.13);col=t.mix(t.m('GREATER_THAN',wn.outputs[0],.045),(.25,.75,1.),(1.,.58,.24));Mw.cycles.emission_sampling='NONE';t.out(t(P,{'Base Color':(.018,.020,.028),'Roughness':.5,'Emission Color':col,'Emission Strength':t.m('MULTIPLY',t.m('MULTIPLY',wi,lit),.75)}))
rr=np.random.default_rng(8);CITY=[]
for i in range(26):x=rr.uniform(-34,34);y=rr.uniform(16,44);w=rr.uniform(4,9);CITY.append(box((x,y,rr.uniform(-6,8)),(w,5,rr.uniform(26,60)),Mw,bev=0,n='twr'))
LB=[glow('cb%d'%i,c,6) for i,c in enumerate(((1,.5,.15),(.1,.7,1),(.2,1,.6),(.7,.25,1)))]
for i in range(46):ball((rr.uniform(-16,16),rr.uniform(11,16),rr.uniform(-3,11)),rr.uniform(.05,.13),LB[i%4],seg=10)
# lights
LP=[area((-1.2,.95,1.9),(-.6,-.1,.5),34,(1.,.10,.40),1.6),area((1.1,.95,1.9),(.3,-.1,.5),30,(1.,.12,.42),1.6),area((-1.5,-1.9,2.1),(-.3,.3,.5),44,(1.,.50,.56),1.1),area((1.6,-1.7,.9),(0,.3,.5),9,(1.,.22,.48),.9)]
LB_=[area((1.9,-2.2,2.4),(-.3,.3,.4),22,(.28,.50,1.),1.6),area((-.2,1.0,2.6),(-.3,-.2,.4),20,(.20,.45,1.),1.2)]
INSIDE=[o for o in bpy.data.objects if o not in a0]
# ------------------------------------------------------------------ outside: the whole sign
a1=set(bpy.data.objects);OY=300.
def spline(P_,n=12):
    P_=[V3(*p) for p in P_];o=[]
    for i in range(len(P_)-1):
        a,b,c,d=P_[max(0,i-1)],P_[i],P_[i+1],P_[min(len(P_)-1,i+2)]
        for u in np.linspace(0,1,n,endpoint=False):o.append(.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u**3))
    return o+[P_[-1]]
def sign(P2,r=.075,m=PK2):return tube([(p[0],OY+(p[2] if len(p)>2 else 0),p[1]) for p in spline([(a,b,0) for a,b in P2])],r,m)
ol=[(0.,.35),(.25,1.15),(1.2,1.75),(2.3,2.35),(3.2,3.5),(4.1,5.1),(4.75,6.0),(5.55,6.15),(6.05,5.3),(6.1,4.1),(5.95,2.6),(5.92,1.2),(5.9,.1)]
sign(ol);sign([(5.9,.1),(5.45,.1)]);sign([(5.45,.1),(5.25,1.5),(4.9,2.75),(4.2,2.75),(3.3,1.7),(2.4,.55),(1.5,.1),(.5,.1),(0.,.35)]);sign([(2.3,2.35),(2.6,1.9),(3.3,2.5),(4.2,3.7),(5.0,4.5),(6.05,5.3)],.05)
bow=[((2.0,2.55),(1.3,3.3),(1.2,2.4),(2.0,2.55)),((2.0,2.55),(2.1,3.6),(2.9,3.25),(2.0,2.55))]
for b in bow:sign(b,.055)
rr=np.random.default_rng(3)
for x in np.arange(-.6,7.,.95):cyl((x,OY+.35,3.0),.045,7.6,dark)
for z in np.arange(-.4,6.9,.9):cyl((3.2,OY+.35,z),.04,8.2,dark,(0,math.pi/2,0))
box((5.66,OY+.30,1.9),(.72,.5,3.4),dark,bev=.02);win=glow('heelw',(1.,.55,.18),5.);box((5.60,OY+.03,2.35),(.20,.02,.26),win,bev=.004);box((5.60,OY+.02,2.35),(.02,.02,.26),dark,bev=0);box((5.60,OY+.02,2.35),(.20,.02,.02),dark,bev=0)
bld=box((3.,OY+3.2,-2),(11,5,40),Mw,bev=0);box((3.2,OY+.5,-.75),(9.2,1.2,.14),steel);tube([(-1.5,OY-.1,-.3),(7.8,OY-.1,-.3)],.025,steel)
for i in range(18):x=rr.uniform(-40,46);box((x,OY+rr.uniform(14,40),rr.uniform(-8,4)),(rr.uniform(5,10),6,rr.uniform(30,70)),Mw,bev=0)
for i in range(7):y=rr.uniform(2,9);z=rr.uniform(-6,9);tube([(x_,OY+y-3*(x_/20),z-.0016*(400-x_*x_)) for x_ in np.linspace(-20,22,24)],.03,rub)
for i in range(34):ball((rr.uniform(-16,20),OY+rr.uniform(8,13),rr.uniform(-7,13)),rr.uniform(.05,.12),LB[i%4],seg=10)
LX=[area((3.2,OY-2.2,3.2),(3.2,OY+.6,2.6),420,(1.,.10,.40),4.)];LXb=[area((-5,OY-7,9),(3,OY,2),260,(.25,.48,1.),5.)]
OUTSIDE=[o for o in bpy.data.objects if o not in a1]
# ------------------------------------------------------------------ the people and the things they hold
T_=ten();R_=rook();F_=Fuse()
def breadm():
    c,t=mat('crust');v=t.obj();n=t.noise(v,30.,6.);t.out(t(P,{'Base Color':t.mix(t.ramp(n,.35,.65),(.36,.16,.05),(.60,.33,.12)),'Roughness':.8,'Normal':t.bump(n,.6,.006)}));return c
crust=breadm();crumb=plain('crumb',(.80,.66,.44),.95,0.,(160,.9,.004))
def loaf(a,b,c):
    f=lambda p:np.maximum(ell(p,(0,0,0),(a,b,c))+.003*np.sin(p[:,0]*70)*(p[:,2]>0),p[:,0]-a*.55-.006*np.sin(p[:,1]*150+p[:,2]*90));o=sdfmesh(f,(-a-.02,-b-.02,-c-.02),(a+.02,b+.02,c+.02),.005,crust,'loaf');q=ball((a*.53,0,0),(.012,b*.76,c*.76),crumb,seg=20);return group([o,q],'loaf')
B1,B2=loaf(.115,.068,.058),loaf(.10,.062,.054)
pap=plain('wrap',(.90,.80,.60),.9,0.,(40,1.,.012));bun=group([ball((0,0,0),(.066,.062,.046),pap),cyl((0,0,.052),.008,.045,pap,r2=.026)],'bun')
pen=group([cyl((0,0,.055),.0042,.095,plain('pen',(.80,.50,.06),.4),seg=8),cyl((0,0,.004),.0008,.012,plain('lead',(.02,.02,.02),.5),r2=.0042,seg=8)],'pen')
# the drawing, more of it every picture
def drawing(u,p='draw.png'):
    im=Image.new('RGB',(1000,760),(196,176,140));r=np.random.default_rng(1);a=np.asarray(im).astype(float)+r.normal(0,5,(760,1000,1));im=Image.fromarray(a.clip(0,255).astype(np.uint8));d=ImageDraw.Draw(im);L=[];I=(42,38,40)
    w=lambda x,y,k:(x+3*math.sin(k*.7+y*.03),y+3*math.cos(k*.9+x*.02))
    L.append([w(500+215*math.cos(a),215+92*math.sin(a),a*9) for a in np.linspace(-1.5,4.9,90)]);L.append([w(500+80*math.cos(a),215+34*math.sin(a),a*9) for a in np.linspace(-1.5,4.9,50)]);L.append([w(*q) for q in((455,225,1),(458,330,2),(460,452,3),(540,455,4),(542,330,5),(545,225,6))]);L.append([w(x,y,x) for x,y in((545,440),(610,440),(612,402),(640,402))])
    top=[w(x,560+18*math.sin(x*.012),x*.1) for x in np.linspace(470,70,60)];bo=[w(x,640+18*math.sin(x*.012),x*.1) for x in np.linspace(70,470,60)];L+=[[w(470,455,3)]+top,bo+[w(540,456,3)]];n=sum(len(l) for l in L);k=min(1,u/.55)*n;c=0;pen_=(500,120)
    for l in L:
        m=int(min(len(l),max(0,k-c)));c+=len(l)
        if m>1:d.line(l[:m],fill=I,width=11,joint='curve');pen_=l[m-1]
    if u>.58:
        q=(u-.58)/.42;x1=470-400*min(1,q);z=[]
        for i,x in enumerate(np.arange(470,x1,-5.)):z.append((x+(9 if i%2 else -9),(566 if i%2 else 634)+18*math.sin(x*.012)+r.uniform(-3,3)))
        if len(z)>1:d.line(z,fill=(20,18,20),width=12);pen_=z[-1]
    im.save(p);return pen_
drawing(0);PM,t=mat('paper');PI=t('ShaderNodeTexImage');PI.image=bpy.data.images.load(os.path.abspath('draw.png'));t.out(t(P,{'Base Color':PI.outputs[0],'Roughness':.95,'Normal':t.bump(t.noise(t.obj(),16.,5.),.5,.004)}))
g=17;PV=[((i/(g-1)-.5)*.30,(j/(g-1)-.5)*.228,.004+.003*math.sin(i*.9+j*.5)+.006*(abs(i/(g-1)-.5)*2)**4) for j in range(g) for i in range(g)];paper=mesh('paper',PV,[(j*g+i,j*g+i+1,(j+1)*g+i+1,(j+1)*g+i) for j in range(g-1) for i in range(g-1)],PM);uv=paper.data.uv_layers.new(name='u')
for p_ in paper.data.polygons:
    for li in p_.loop_indices:i_=paper.data.loops[li].vertex_index;uv.data[li].uv=((i_%g)/(g-1),(i_//g)/(g-1))
board=box((0,0,-60),(.36,.27,.02),wood,bev=.006);box_=box((0,0,-60),(.30,.22,.20),dark,bev=.01);os.makedirs('dr',exist_ok=True)
bpy.context.view_layer.update();print('BUILT',round(time.time()-t0,1),len(bpy.data.objects),flush=True)
# ------------------------------------------------------------------ acting
HIDE=Matrix.Translation((0,0,-40))
def env(i,t):
    e=V[i]['env'];k=t*24;j=int(k)
    if k<0 or j>=len(e)-1:return 0.
    return e[j]*(1-k+j)+e[j+1]*(k-j)
def talk(E,t,who):return sum(env(i,t-s) for i,s in E.items() if V[i]['who']==who and i[0]!='n')
def wob(t,k,a=1.):return a*(math.sin(t*1.1+k*1.7)+.5*math.sin(t*2.3+k*3.1))
ek=lambda a,b,t:ss(a,b,t);bell=lambda a,b,c,d,t:ss(a,b,t)*(1-ss(c,d,t))
mixv=lambda a,b,u:tuple(x*(1-u)+y*u for x,y in zip(a,b))
mixh=lambda a,b,u:[(mixv(p[0],q[0],u),mixv(p[1],q[1],u),p[2]*(1-u)+q[2]*u) for p,q in zip(a,b)]
BL={};CUR=['']
def W2(M,p):return tuple(M.inverted()@Vector(p))
KN=lambda x,z=.56,y=.36:((x*.17,y,z),(-x*.25,.8,-.55),(0,-.3,-1))
SITF=lambda a=0:{'l':((-.15,.60+a,0),0,-.12),'r':((.15,.50-a,0),0,.14)}
TM=TRS((.46,.50,0),(0,0,math.pi+.10));RM=TRS((-1.10,.42,0),(0,0,math.pi-.18))
def tens(t,E,look=(0,0),lean=-.10,turn=0.,hands=None,curl=None,M=None):
    "Ten sits with his back to the warm tubes. look: + = to his left"
    v=talk(E,t,'ten');br=math.sin(t*1.5);T_.pose(M or TM,lean=lean+.008*br,turn=turn+.01*wob(t,1),drop=.95-.15,head=(look[1]-.045*v+.012*wob(t,5),.02*v*math.sin(t*2.)+.012*wob(t,8),-look[0]+.02*wob(t*.8,3)),hands=hands or {'l':KN(-1),'r':KN(1)},curl=curl or {'l':.38,'r':.38},feet=SITF(),kp=(.25,.35,1))
def rooks(t,E,look=(0,0),lean=.05,turn=0.,hands=None,curl=None):
    v=talk(E,t,'rook');br=math.sin(t*1.8+1);R_.pose(RM,lean=lean+.008*br,turn=turn+.014*wob(t,11),drop=.95*R_.k-.15,head=(look[1]-.06*v+.015*wob(t,14),.05*v*math.sin(t*2.7)+.012*wob(t,15),look[0]+.03*wob(t,16)),hands=hands or {'l':KN(-1,.60,.40),'r':KN(1,.60,.40)},curl=curl or {'l':.4,'r':.4},feet={'l':((-.17,.62,0),0,-.15),'r':((.17,.54,0),0,.18)},kp=(.3,.35,1))
HUG=[((.055,-.155,.20),(-1,-.15,.25),1.1),((-.055,-.160,.17),(1,-.15,.25),1.1)];LOW=[((.19,-.06,.10),(0,-.2,-1),.3),((-.19,-.06,.10),(0,-.2,-1),.3)]
def fuse(t,E,x=.02,y=.28,rz=0.,head=(0,0,0),lid=(.85,.85),worry=.5,look=(0,0),hands=None,lamp=1.,blink=(),tilt=(0,0,0),hop=0.,k=0):
    if blink:BL[CUR[0]]=blink
    v=talk(E,t,'fuse');b=max([0]+[1-abs(t-q)/.13 for q in blink]);M=TRS((x,y,hop),(0,0,rz));F_.pose(M,head=(head[0]+.05*v+.012*wob(t,k+21),head[1]+.015*wob(t,k+22),head[2]+.02*wob(t,k+23)),lid=tuple(l*(1-b) for l in lid),worry=worry,look=look,hands=hands or HUG,lamp=lamp*(1+.35*v+.05*math.sin(t*7.3)+.04*math.sin(t*12.1)),tilt=tilt);return M
def hide(*o):
    for p in o:
        if not isinstance(p,bpy.types.Object):p.pose(HIDE)
        else:p.matrix_world=HIDE
def nothing():hide(B1,B2,bun,pen,paper,board,box_)
def inhand(o,p,sd,M):o.matrix_world=p.arm[sd][4].palm.matrix_world@M
fill=area((0,0,0),(0,1,0),0,(1,1,1),.5)
def L_(f=0,fl=(0,0,0),fa=(0,0,1),col=(1.,.72,.55)):fill.data.energy=f;fill.data.color=col;fill.location=fl;fill.rotation_euler=(Vector(fa)-Vector(fl)).to_track_quat('-Z','Y').to_euler()
def C(loc,at,lens,foc=None,fst=2.4):
    loc=V3(*loc);at=V3(*at);cam.location=loc;cam.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler();cd.lens=lens;cd.dof.focus_distance=float(np.linalg.norm(V3(*(foc if foc is not None else at))-loc));cd.dof.aperture_fstop=fst
NX=.02   # where Fuse stands once he has come close
def sh_ext(t,d,E):C((1.2,OY-15.5,-1.2),(3.5,OY,3.3),38,(3.5,OY,3),8.)
def sh_out(t,d,E):C((6.6,OY-12.5,.3),(3.6,OY,3.5),35,(3.5,OY,3),8.)
def climbing(t,up):
    "Rook in the hatch: his hands come first, then the cap, then the bag"
    z=-1.86+.90*up;sg=.03*math.sin(t*5)*(1-ss(.9,1,up));h=ek(.0,.12,up);hz=lambda x:W2(M,(-1.12+.02*x,-.05+x*-.24,.03));M=TRS((-1.43,-.05,z+sg),(0,0,-math.pi/2));return M,{'l':(hz(-1),(.15,1,-.25),(0,-.2,-1)),'r':(hz(1),(-.15,1,-.25),(0,-.2,-1))}
def rookhatch(t,E,up,look=(0,0),lean=.10):
    v=talk(E,t,'rook');M,h=climbing(t,up);puff=math.sin(t*3.4);R_.pose(M,lean=lean+.014*puff,turn=.03*wob(t,11),head=(look[1]-.06*v+.02*puff*(.5),.05*v*math.sin(t*2.7)+.015*wob(t,15),look[0]+.03*wob(t,16)),hands=h,curl={'l':.30,'r':.30})
def sh_climb(t,d,E):
    nothing();tens(t,E,look=(.55,-.05));fuse(t,E,x=-.02,y=.62,rz=.3,lid=(.95,.95),head=(0,0,-.5));u=.30*ek(1.1,2.1,t)+.34*ek(2.5,3.4,t)+.36*ek(3.9,5.0,t);rookhatch(t,{},u,look=(-.35*bell(4.6,5.2,6.0,6.7,t)+.25*bell(2.6,3.1,3.6,4.2,t),.10*(1-ek(4.,5,t))+.05));C((.10,-1.30,.80),(-1.34,-.02,.42),35,(-1.30,-.05,.6),2.8);L_(7,(-.1,-1.2,1.3),(-1.35,0,.7))
def sh_rookA(t,d,E):
    nothing();hide(T_,F_);q=ek(E['a1']+2.6,E['a1']+3.5,t) if 0 else ek(E['a2']-1.2,E['a2']-.5,t);k=ek(E['a2']+1.5,E['a2']+2.1,t);rookhatch(t,E,1.,look=(-.10-.18*q,.02-.24*q+.16*k),lean=.13);C((-.05,-.66,.74),(-1.34,-.05,.66),46,(-1.28,-.05,.72),2.2);L_(8,(-.2,-.9,1.2),(-1.3,0,.85))
def sh_both(t,d,E):
    nothing();hide(R_);a=ek(.9,1.6,t);b=ek(E['a4']-.5,E['a4']+.2,t);tens(t,E,look=(.50-.75*bell(E['a3']-.2,E['a3']+.4,E['a3']+1.7,E['a3']+2.4,t),-.10-.18*bell(E['a3']-.2,E['a3']+.4,E['a3']+1.7,E['a3']+2.4,t)));fuse(t,E,x=-.06+.05*b*0-.07*b,y=.36-.06*b,rz=-.55,head=(-.14,.10*b,-.1),lid=(.70+.25*b,.70+.25*b),worry=.9-.6*b,look=(-.1,.2),hands=mixh(HUG,[LOW[0],((-.15,-.20,.26),(-.3,-1,.1),.2)],b),blink=(E['a4']-.6,),lamp=1.05);C((-1.15,-.98,.72),(.20,.36,.58),44,(-.02,.25,.55),2.8);L_(7,(-.9,-1.2,1.1),(.1,.3,.5))
def sh_shake(t,d,E):
    nothing();hide(T_);g=ek(.5,1.3,t);s=.022*math.sin((t-1.5)*2*math.pi*1.25)*bell(1.5,1.7,2.9,3.1,t);c=V3(-.76,.02,.36+s);rookhatch(t,{},1.,look=(-.3,-.2),lean=.30);M=R_.arm and climbing(t,1.)[0];h=V3(*W2(M,tuple(c+V3(-.115,0,.02)+V3(-.14*(1-g),0,.03*(1-g)))));mm=climbing(t,1.)[1];R_.pose(M,lean=.42,head=(-.15,0,-.1),hands={'l':(tuple(h),(.02,1,-.12),(-1,0,0)),'r':mm['r']},curl={'l':(.45,.25+.25*g,.3+.25*g,.35+.25*g,.4+.25*g),'r':.3})
    F=TRS((-.53,.10,0),(0,0,-.95));p=W2(F,tuple(c+V3(.045,.005,.0)+V3(.05*(1-g),0,-.06*(1-g))));fuse(t,E,x=-.53,y=.10,rz=-.95,head=(-.05,.1,0),lid=(.95,.95),worry=.1,hands=[LOW[0],(p,(-1,-.55,.05),.25+.75*g)],lamp=1.1);C((-.66,-1.02,.58),(-.72,.04,.40),46,(-.76,0,.38),2.6);L_(6,(-.6,-1.,.9),(-.75,0,.4))
SX=[-.58,-.33,-.10];SEGB=[s for s in TL if s['n']=='bread'][0]['seg']
def breadpose(t,E,bite=True):
    b=bell(1.0,1.8,2.2,3.0,t)+bell(6.6,7.3,7.8,8.6,t) if bite else 0;rooks(t,E,look=(-.10+.25*bell(4.8,5.4,6.1,6.8,t)+.25*bell(9.4,9.9,11,11.6,t),-.10+.05*b),hands={'l':KN(-1,.60,.40),'r':(mixv((.10,.36,.66),(.035,.25,.885),b),(-.45,.55,.5),(-.3,-1,.3))},curl={'l':.4,'r':(.35,.42,.45,.45,.5)});inhand(B2,R_,'r',TRS((-.01,.052,.10),(0,.2,1.2)))
    tens(t,E,look=(.18*bell(4.9,5.5,6.2,6.9,t)+.42*bell(9.3,9.9,11.0,11.8,t),-.16-.14*bell(9.3,9.9,11.,11.8,t)),hands={'l':((-.12,.34,.50),(.35,.9,-.1),(.2,-.2,1)),'r':KN(1)},curl={'l':(.3,.35,.4,.42,.45),'r':.38});inhand(B1,T_,'l',TRS((.01,.058,.09),(0,-.3,1.4)))
def sh_bread(t,d,E):
    hide(bun,pen,paper,board,box_);breadpose(t,E);f=t*24;k1=ek(SEGB[1][0]/24+.35,SEGB[1][1]/24-.25,t);k2=ek(SEGB[3][0]/24+.35,SEGB[3][1]/24-.25,t);mv=k1*(1-k1)*4+k2*(1-k2)*4;x=SX[0]+(SX[1]-SX[0])*k1+(SX[2]-SX[1])*k2;side=.10*math.sin(t*17)*min(1,mv*2);fuse(t,E,x=x,y=.30,rz=.12,head=(-.02,0,.25*bell(5.0,5.4,6.0,6.5,t)-.25*bell(9.2,9.7,11.2,11.7,t)),lid=(.9,.9),worry=.55,look=(.25*bell(5.,5.3,6.4,6.8,t),.0),hands=HUG,tilt=(0,side,0),hop=.012*abs(math.sin(t*17))*min(1,mv*2),blink=(1.3,5.9,10.4));C((-.34,-2.62,.84),(-.34,.4,.60),33,(-.3,.35,.6),3.6);L_(0)
def trio(t,E,rl,tl,**k):
    hide(bun,pen,paper,board,box_);rooks(t,E,look=rl,hands=k.get('rh') or {'l':KN(-1,.60,.40),'r':((.10,.36,.66),(-.45,.55,.5),(-.3,-1,.3))},curl={'l':.4,'r':(.35,.42,.45,.45,.5)});inhand(B2,R_,'r',TRS((-.01,.052,.10),(0,.2,1.2)));tens(t,E,look=tl,hands={'l':((-.12,.34,.50),(.35,.9,-.1),(.2,-.2,1)),'r':KN(1)},curl={'l':(.3,.35,.4,.42,.45),'r':.38});inhand(B1,T_,'l',TRS((.01,.058,.09),(0,-.3,1.4)))
def sh_plan(t,d,E):
    g=bell(E['b3']+.2,E['b3']+.7,E['b3']+2.0,E['b3']+2.7,t);trio(t,E,(.60*ek(.3,1.,t),.02),(-.02-.0+.45*-1*ek(.9,1.6,t)*-1*0+.45*bell(.9,1.6,d-.9,d,t)*1.,-.04+.22*bell(E['b2']-.5,E['b2']+.1,E['b2']+.9,E['b2']+1.6,t)),rh={'l':(mixv(KN(-1,.60,.40)[0],(-.30,.50,.58),g),mixv((.25,.8,-.55),(-.25,.9,.15),g),mixv((0,-.3,-1),(.4,-.2,1),g)),'r':((.10,.36,.66),(-.45,.55,.5),(-.3,-1,.3))});w=.35*ek(E['b1']-.3,E['b1']+.3,t)*(1-ek(E['b2']-.3,E['b2']+.2,t))-.35*bell(E['b2']-.2,E['b2']+.2,E['b3']-.5,E['b3']+.2,t)+.35*ek(E['b3']-.2,E['b3']+.4,t);fuse(t,E,x=SX[2],y=.30,rz=.05,head=(-.12,0,-w*1.1),look=(-w*.5,.15),lid=(.92,.92),worry=.35,blink=(2.1,5.6));C((-.34,-2.05,.80),(-.32,.4,.70),37,(-.3,.3,.7),3.2);L_(0)
def fcu(t,d,E,cm,**k):
    "Fuse alone in the picture"
    hide(R_,T_);nothing();fuse(t,E,x=NX,y=.28,**k);C(cm[0],cm[1],cm[2],(NX,.17,.53),2.2);L_(5,(-.5,-1.,.95),(NX,.2,.5))
def sh_fuseA(t,d,E):b=ek(E['c1']-.2,E['c1']+.6,t);fcu(t,d,E,((-.20,-.92,.60),(NX,.2,.505),52),rz=-.12,head=(-.10-.05*b,.10*b,-.35+.20*ek(E['c2']-.5,E['c2']+.2,t)),lid=(.9,.9),worry=.5-.45*b,look=(-.25,.18),lamp=1.+.55*b,hands=mixh(HUG,LOW,b),blink=(.5,E['c2']-.35))
def sh_fuseB(t,d,E):b=ek(E['c4']+2.2,E['c4']+2.9,t);fcu(t,d,E,((-.20,-.92,.60),(NX,.2,.505),52),rz=-.12,head=(-.12,0,-.32+.30*b),lid=(.95,.95),worry=.15+.55*b,look=(-.25+.3*b,.18),lamp=1.4-.3*b,hands=LOW,blink=(.4,E['c4']+2.5))
def sh_rookB(t,d,E):hide(T_,F_);nothing();rooks(t,E,look=(.42,-.16),lean=.16);C((-.38,-.66,.80),(-1.06,.24,.86),50,(-1.07,.20,.88),2.2);L_(7,(-.5,-.9,1.2),(-1.1,.2,.8))
def sh_quiet(t,d,E):
    a=ek(3.3,4.1,t);trio(t,E,(.10+.55*a,-.03-.12*ek(E['c5']+1.5,E['c5']+2.1,t)),(.05+.55*a*(1-ek(E['c5']-.5,E['c5']+.1,t)),-.05-.20*ek(E['c5']-.6,E['c5'],t)));fuse(t,E,x=SX[2],y=.30,rz=.05,head=(-.08,0,-.42*bell(4.3,4.7,5.2,5.6,t)+.42*bell(E['c5']+.4,E['c5']+.8,99,100,t)),look=(-.2*bell(4.3,4.6,5.2,5.5,t)+.2*ek(E['c5']+.3,E['c5']+.6,t),.1),lid=(.95,.95),worry=.6,blink=(2.2,4.0,E['c5']+1.7),lamp=1.1);C((-.34,-2.62,.84),(-.34,.4,.62),33,(-.3,.35,.6),3.6);L_(0)
PP=V3(-.10,-.155,.225)
def sh_paper(t,d,E):
    hide(R_,bun,B1,B2);u=.80*ek(.0,1.,t/4.6*.999) if 0 else min(.60,.13*t)+.40*ss(5.6,E['d2']+2.0,t)*1.;px,py=drawing(u,f'dr/{int(t*24):04d}.png');im_=bpy.data.images.load(os.path.abspath(f'dr/{int(t*24):04d}.png'));old=PI.image;PI.image=im_;bpy.data.images.remove(old);board.matrix_world=TRS((PP[0],PP[1]-.01,PP[2]-.011),(0,0,.03));box_.matrix_world=TRS((PP[0],PP[1]-.01,PP[2]-.125),(0,0,.03));M=TRS((PP[0],PP[1],PP[2]),(0,0,.03));paper.matrix_world=M;tip=M@Vector(((px/1000-.5)*.30,(.5-py/760)*.228,.008));pen.matrix_world=along(tuple(tip),tuple(tip+Vector((-.30,.42,.85))))
    F=dict(x=-.10,y=.145);TL_=(.14,0,0);Mf=TRS((F['x'],F['y'],0))@TRS((0,0,.09),TL_)@Matrix.Translation((0,0,-.09));q=tip+Vector((-.020,.030,.062));press=ss(5.6,6.2,t);p=W2(Mf,tuple(q+Vector((0,.030,.014))));l=W2(Mf,(PP[0]+.135,PP[1]+.095,PP[2]+.035));tens(t,E,look=(.30,-.42),lean=.15);fuse(t,E,**F,rz=0,head=(.30+.06*press,0,.02),lid=(.75,.75),worry=.5+.5*press,look=(0,-.5),hands=[(l,(0,-1,-.3),.3),(p,(.15,-.75,-.65),.95)],lamp=1.0-.15*press,tilt=TL_);C((-.02,-.95,.80),(PP[0]+.005,PP[1]+.07,.275),44,tuple(PP),3.6);L_(5,(.5,-1.1,1.0),tuple(PP),(1.,.75,.6))
def tcu(t,d,E,look,lean=-.02,fl=6):
    hide(R_);nothing();tens(t,E,look=look,lean=lean);fuse(t,{},x=NX,y=.28,head=(-.2,0,.5),lid=(.95,.95),lamp=1.1);C((-.10,-.62,.70),(.44,.38,.80),50,(.42,.30,.84),2.2);L_(fl,(-.15,-.35,.35),(.42,.35,.8),(1.,.60,.28))
def sh_tenA(t,d,E):a=ek(E['e2']-.7,E['e2']-.1,t);tcu(t,d,E,(.72*(1-.5*bell(.0,.4,.9,1.4,t)),-.22+.06*a-.05*bell(E['e2']+2.4,E['e2']+2.9,99,100,t)))
def sh_fuseC(t,d,E):
    b=ek(E['e4']-1.0,E['e4']-.2,t);c=ek(E['e4']+1.5,E['e4']+2.1,t);fcu(t,d,E,((-.28,-.88,.60),(NX,.2,.495),52),rz=.10,head=(-.12+.24*b-.26*c,0,.30-.25*b+.30*c),lid=(.88-.16*b+.14*c,)*2,worry=.6+.4*b,look=(.25*(1-b)+.25*c,.2-.6*b+.55*c),lamp=1.15,hands=HUG,blink=(.45,E['e4']-.9,E['e4']+2.0))
def sh_pair(t,d,E):
    hide(R_);nothing();a=ek(.2,1.,t);h=ek(E['f2']+.9,E['f2']+2.0,t);tens(t,E,look=(.80*a,-.20-.14*a),lean=-.02+.05*a,turn=-.12*a,hands={'l':(mixv((-.17,.36,.56),W2(TM,(-.14,-.02,.46)),h),mixv((.25,.8,-.55),W2(TM.to_3x3().to_4x4(),(-.55,-.85,.02)),h),mixv((0,-.3,-1),(0,.1,1),h)),'r':KN(1)},curl={'l':.38-.20*h,'r':.38});fuse(t,E,x=NX,y=.28,rz=.16,head=(-.20+.22*h*.6,.06,.45-.30*h),lid=(.92,.92),worry=.75,look=(.3-.25*h,.25-.55*h),lamp=1.2,blink=(.7,E['f2']+.5));C((-.42,-1.34,.66),(.20,.34,.60),42,(.12,.2,.58),2.6);L_(0)
def sh_fuseD(t,d,E):b=ek(E['f3']-.8,E['f3']-.1,t);fcu(t,d,E,((-.22,-.84,.52),(NX,.2,.50),54),rz=.10,head=(.06-.26*b,.12*b,.05+.32*b),lid=(.72+.2*b,)*2,worry=1.,look=(.25*b,-.3+.6*b),lamp=1.1,hands=HUG,blink=(.5,E['f3']+2.9))
def sh_tenB(t,d,E):n=sum(math.exp(-((t-E['f4']-x)/.2)**2)*g for x,g in((.55,1),(1.9,.7)));tcu(t,d,E,(.72+.03*math.sin(t),-.27-.07*n),fl=9)
def sh_bun(t,d,E):
    hide(T_,F_,B1,B2,pen,paper,board,box_);up=ek(2.9,4.0,t);p=ek(5.2,6.6,t);h0=(.06,.40,.44);h1=(.05,.36,.56);pk=(.07,.205,.55);h=mixv(mixv(h0,h1,up),pk,p);rooks(t,E,look=(.55*(1-ek(1.6,2.6,t))+.45*bell(4.3,4.8,5.0,5.5,t)-.16*ek(5.2,6.,t),-.08-.30*ek(2.2,3.0,t)+.12*ek(6.8,7.5,t)),lean=.07+.03*up,hands={'l':KN(-1,.60,.40),'r':(h,mixv((-.55,.8,.1),(-.55,.45,-.55),p),mixv((-.2,-.5,1),(-.3,-1,.2),p))},curl={'l':.4,'r':(.38,.40,.42,.45,.5)});inhand(bun,R_,'r',TRS((-.005,.064,.092),(.9,0,.3)));C((-.42,-1.08,.74),(-1.06,.22,.72),45,(-1.07,.16,.76),2.3);L_(8,(-.4,-1.,1.1),(-1.1,.2,.7))
def draw(i,t):
    s=TL[i];n=s['n'];CUR[0]=n;f=round(t*24);on=[c for a,b,c in s['seg'] if a<=f<b or f>=b==s['N']][-1] if f<s['N'] else s['seg'][-1][2];ex=n in('ext','out')
    for o in INSIDE:o.hide_render=ex
    for o in OUTSIDE:o.hide_render=not ex
    for m in(sw1,sw2):m.inputs[0].default_value=float(on)
    for o in LP:o.hide_render=ex or not on
    for o in LX:o.hide_render=not ex or not on
    fill.hide_render=ex;globals()['sh_'+n](t,s['d'],s['E'])
    if not on:fill.data.energy*=.22;fill.data.color=(.45,.62,1.) if n not in('tenB','tenA') else (1.,.60,.28)
    if n=='tenB' and not on:fill.data.energy=3.5
    if not on:
        g={'fuseC':(NX-.02,-.42,.22),'fuseD':(NX+.04,-.42,.20),'pair':(.10,-.40,.34)}.get(n)
        if g:L_({'pair':3.2}.get(n,1.5),g,(.16,.25,.62) if n=='pair' else (NX,.2,.56),(1.,.55,.20))
STEP=dict(ext=999,out=999,rookA=6,plan=6,quiet=6,both=5,bread=5,pair=6,tenA=6,tenB=6,rookB=5,bun=5,shake=3)
def region(i):
    from bpy_extras.object_utils import world_to_camera_view as wc
    d=TL[i]['d'];M={};B=set();obs=[o for o in bpy.data.objects if o.type in('MESH','CURVE') and not o.hide_render and abs(o.matrix_world.translation.y)<6];x0=y0=1.;x1=y1=0.
    for k in range(2):
        for t in np.linspace(0,d-.05,11):
            draw(i,float(t));bpy.context.view_layer.update()
            for o in obs:
                if k==0:
                    m=np.array(o.matrix_world)
                    if o.name in M and np.abs(m-M[o.name]).max()>1e-5:B.add(o.name)
                    M.setdefault(o.name,m)
                elif o.name in B:
                    P_=[wc(sc,cam,o.matrix_world@Vector(c)) for c in o.bound_box]
                    if max(p.z for p in P_)<.02:continue
                    if min(p.z for p in P_)<.05:return None
                    x0=min(x0,min(p.x for p in P_));x1=max(x1,max(p.x for p in P_));y0=min(y0,min(p.y for p in P_));y1=max(y1,max(p.y for p in P_))
    m=.03;b=(max(0,x0-m),min(1,x1+m),max(0,y0-m*1.5),min(1,y1+m*1.5));return None if (b[1]-b[0])*(b[3]-b[2])>.9 else b
def passes():
    f=sc.render.image_settings
    if hasattr(f,'media_type'):f.media_type='IMAGE'
    f.file_format='OPEN_EXR';f.color_depth='16'
if __name__=='__main__':
    if not TEST:passes()
    for i,s in enumerate(TL):
        if ONLY and s['n'] not in ONLY:continue
        N=s['N'];st=STEP.get(s['n'],4);ex=s['n'] in('ext','out')
        if TEST:F=[(min(N-1,round(x*N)),1) for x in TEST]
        else:
            rg=None if ex else region(i);bl=[round((b+q)*24) for b in BL.get(s['n'],()) for q in(-.13,0,.13)];F=[];seen=set()
            for a,b,c in s['seg']:
                if ex and c in seen:continue
                q=sorted(set([x for x in range(a,b,st) if x==a or all(abs(x-z)>1 for z in bl)]+([] if ex else [b-1])+[z for z in bl if a<=z<b and not ex]));F+=[(x,c not in seen and x==a) for x in q];seen.add(c)
            json.dump(dict(rg=rg,F=F),open(f"{OUT}/{i:02d}_{s['n']}.json",'w'));print('REGION',s['n'],len(F),rg and [round(float(q),2) for q in rg],flush=True)
        for f,full in F:
            p=os.path.abspath(f"{OUT}/{i:02d}_{s['n']}_{f:04d}."+('png' if TEST else 'exr'))
            if os.path.exists(p) and not TEST:continue
            a=time.time();draw(i,f/24);b_=None if full or TEST else rg;sc.render.use_border=b_ is not None
            if b_:sc.render.border_min_x,sc.render.border_max_x,sc.render.border_min_y,sc.render.border_max_y=map(float,b_)
            bpy.context.view_layer.update();sc.render.filepath=p;bpy.ops.render.render(write_still=True);print('F',s['n'],f,N,round(time.time()-a,1),flush=True)
    print('ALLDONE',flush=True)
