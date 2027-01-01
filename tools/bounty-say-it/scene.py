"Bounty Below, 'New Rubbish' (Book 1, chapter 9): set, Ten, Fuse, acting, cameras. Metres, +y is behind the skip."
import bpy,bmesh,math,json,sys,os,time,numpy as np
from mathutils import Vector as Ve,Matrix,Euler,Quaternion
from lines import SHOTS
import soundfile as sf
pi=math.pi;sin,cos=math.sin,math.cos;R=np.random.default_rng(7)
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def link(o):bpy.context.collection.objects.link(o);return o
# ---------- materials
def mat(n,c,r=.5,m=0.,em=None,es=0.,bump=None,dirt=None,coat=0.,trans=0.,sheen=0.):
    M=bpy.data.materials.new(n);M.use_nodes=True;t=M.node_tree;p=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED')
    I=p.inputs;I['Base Color'].default_value=(*c,1);I['Roughness'].default_value=r;I['Metallic'].default_value=m;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.1;I['Transmission Weight'].default_value=trans;I['Sheen Weight'].default_value=sheen
    if em:I['Emission Color'].default_value=(*em,1);I['Emission Strength'].default_value=es
    if bump or dirt:
        tc=t.nodes.new('ShaderNodeTexCoord')
    if bump:
        n1=t.nodes.new('ShaderNodeTexNoise');n1.inputs['Scale'].default_value=bump[0];n1.inputs['Detail'].default_value=6;b=t.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=bump[1];b.inputs['Distance'].default_value=bump[2]
        t.links.new(tc.outputs['Object'],n1.inputs['Vector']);t.links.new(n1.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],I['Normal'])
    if dirt:
        n2=t.nodes.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=dirt[1];n2.inputs['Detail'].default_value=8;n2.inputs['Roughness'].default_value=.68;q=t.nodes.new('ShaderNodeMapRange');q.inputs[1].default_value=dirt[2];q.inputs[2].default_value=dirt[2]+.14
        x=t.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.inputs[6].default_value=(*c,1);x.inputs[7].default_value=(*dirt[0],1)
        t.links.new(tc.outputs['Object'],n2.inputs['Vector']);t.links.new(n2.outputs[0],q.inputs[0]);t.links.new(q.outputs[0],x.inputs[0]);t.links.new(x.outputs[2],I['Base Color'])
        y=t.nodes.new('ShaderNodeMapRange');y.inputs[3].default_value=r;y.inputs[4].default_value=.85;t.links.new(q.outputs[0],y.inputs[0]);t.links.new(y.outputs[0],I['Roughness'])
        if m:z=t.nodes.new('ShaderNodeMapRange');z.inputs[3].default_value=m;z.inputs[4].default_value=.1;t.links.new(q.outputs[0],z.inputs[0]);t.links.new(z.outputs[0],I['Metallic'])
    return M
def glow(c,s):return mat('g',(0,0,0),em=c,es=s)
# ---------- shapes
def obj(bm,m,loc=(0,0,0),rot=(0,0,0),par=None,smooth=True,sub=0):
    me=bpy.data.meshes.new('m');bm.to_mesh(me);bm.free();o=link(bpy.data.objects.new('o',me));me.materials.append(m)
    for p in me.polygons:p.use_smooth=smooth
    o.location=loc;o.rotation_euler=rot;o.parent=par
    if sub:u=o.modifiers.new('s','SUBSURF');u.levels=u.render_levels=sub
    return o
def empty(loc=(0,0,0),par=None):o=link(bpy.data.objects.new('e',None));o.location=loc;o.parent=par;return o
def box(d,m,loc=(0,0,0),rot=(0,0,0),par=None,bev=.01,seg=2):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts:v.co=Ve((v.co.x*d[0],v.co.y*d[1],v.co.z*d[2]))
    if bev:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(bev,min(d)*.45),segments=seg,affect='EDGES',profile=.5)
    return obj(bm,m,loc,rot,par,smooth=bev>0 and seg>1)
def lathe(pr,m,loc=(0,0,0),rot=(0,0,0),par=None,seg=32,sc=(1,1,1)):
    bm=bmesh.new();Rw=[]
    for r,z in pr:Rw.append([bm.verts.new((r*cos(k/seg*2*pi)*sc[0],r*sin(k/seg*2*pi)*sc[1],z*sc[2])) for k in range(seg)])
    for a,b in zip(Rw[:-1],Rw[1:]):
        for k in range(seg):bm.faces.new((a[k],a[(k+1)%seg],b[(k+1)%seg],b[k]))
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);return obj(bm,m,loc,rot,par)
def cyl(r,h,m,loc=(0,0,0),rot=(0,0,0),par=None,seg=20,r2=None,b=.15):
    r2=r if r2 is None else r2;e=min(r,r2,h)*b;return lathe([(0,0),(r-e,0),(r,e),(r2,h-e),(r2-e,h),(0,h)],m,loc,rot,par,seg)
def ball(r,m,loc=(0,0,0),par=None,sc=(1,1,1),seg=28):
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r)
    for v in bm.verts:v.co=Ve((v.co.x*sc[0],v.co.y*sc[1],v.co.z*sc[2]))
    return obj(bm,m,loc,(0,0,0),par)
def tube(P,r,m,par=None,cyc=False,loc=(0,0,0),rot=(0,0,0)):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3;c.use_fill_caps=True;s=c.splines.new('POLY');s.points.add(len(P)-1)
    for q,p in zip(s.points,P):q.co=(*p,1)
    s.use_cyclic_u=cyc;o=link(bpy.data.objects.new('t',c));c.materials.append(m);o.parent=par;o.location=loc;o.rotation_euler=rot;return o
def text(s,size,m,loc,rot,par=None,ext=.001):
    c=bpy.data.curves.new('x','FONT');c.body=s;c.size=size;c.align_x='CENTER';c.align_y='CENTER';c.extrude=ext;o=link(bpy.data.objects.new('x',c));o.location=loc;o.rotation_euler=rot;c.materials.append(m);o.parent=par;return o
ring=lambda r,n=32:[(r*cos(k/n*2*pi),r*sin(k/n*2*pi),0) for k in range(n)]
def light(loc,to,e,c,sz,ty='AREA'):
    l=bpy.data.lights.new('l',ty);l.energy=e;l.color=c;o=link(bpy.data.objects.new('l',l));o.location=loc;o.rotation_euler=(Ve(to)-Ve(loc)).to_track_quat('-Z','Y').to_euler()
    if ty=='AREA':l.size=sz
    else:l.shadow_soft_size=sz
    return o
ss=lambda a,b,x:(lambda u:u*u*(3-2*u))(min(1.,max(0.,(x-a)/(b-a))))
mixv=lambda a,b,u:tuple(x+(y-x)*u for x,y in zip(a,b))
N=lambda t,s:.6*sin(t*1.13+s)+.4*sin(t*2.41+s*2.3)
# ---------- the market
BR=mat('brass',(.62,.37,.12),.26,1.,bump=(60,.15,.002),dirt=((.10,.075,.04),9.,.56));BR2=mat('brass2',(.70,.44,.16),.2,1.);IR=mat('iron',(.05,.05,.055),.45,.9,bump=(40,.2,.003));RU=mat('rust',(.16,.17,.15),.5,.6,bump=(14,.4,.008),dirt=((.22,.075,.025),3.2,.47));ST=mat('steel',(.42,.43,.45),.28,1.,dirt=((.14,.07,.04),6.,.55));WD=mat('wood',(.11,.06,.035),.7,bump=(18,.5,.01));CH=mat('chalk',(.75,.74,.70),.95)
def setmarket():
    fl=mat('floor',(.035,.035,.042),.22,0.,bump=(2.2,.35,.03),dirt=((.05,.045,.045),.9,.50),coat=.5);box((34,24,.1),fl,(0,0,-.05),bev=0)
    jo=mat('joint',(.012,.012,.014),.9)
    for i in range(-14,15):box((.03,24,.012),jo,(i*1.2,0,0),bev=0)
    LC=[(1,.55,.20),(1,.20,.42),(.16,.62,1.),(.25,1.,.62),(1,.78,.35),(.62,.32,1.)];LM=[glow(c,15) for c in LC];CL=[mat('aw',c,.85,bump=(25,.3,.004)) for c in ((.30,.05,.05),(.05,.16,.20),(.30,.19,.05),(.09,.07,.20),(.10,.17,.08))]
    def stalls(y0,sg,n,x0):
        for i in range(n):
            x=x0+i*2.35
            for lv in range(4):
                z=lv*2.25;y=y0+sg*(lv*.35)
                for dx in(-1.1,1.1):tube([(x+dx,y,z),(x+dx,y,z+2.25)],.03,IR)
                tube([(x-1.1,y,z+.05),(x+1.1,y+sg*.6,z+2.2)],.014,IR);box((2.3,1.5,.05),WD,(x,y+sg*.6,z+2.22),bev=.01)
                c=CL[int(R.integers(5))];w=box((2.25,1.0,.02),c,(x,y-sg*.32,z+1.95),(sg*.38,0,0),bev=.005)
                box((2.0,.5,.85),[WD,RU,IR][int(R.integers(3))],(x,y+sg*.25,z+.45));box((2.2,.05,1.6),mat('back',(.06,.045,.04),.9),(x,y+sg*1.25,z+1.1),bev=0)
                for k in range(int(R.integers(5,9))):
                    q=(x-.85+R.random()*1.7,y+sg*(.1+R.random()*.3),z+.88);h=.08+R.random()*.25;m=[BR,ST,RU,CL[int(R.integers(5))]][int(R.integers(4))];cyl(.03+R.random()*.07,h,m,q) if k%2 else box((.1+R.random()*.15,.14,h),m,(q[0],q[1],q[2]+h/2),(0,0,R.random()))
                for k in range(3):
                    q=x-.8+k*.8+R.random()*.2;L=.25+R.random()*.35;tube([(q,y-sg*.02,z+1.9),(q,y-sg*.02,z+1.9-L)],.006,IR);(ball(.05+R.random()*.05,[BR,ST][k%2],(q,y-sg*.02,z+1.86-L)) if R.random()<.5 else box((.09,.05,.22),[ST,BR,RU][k],(q,y-sg*.02,z+1.8-L)))
                j=int(R.integers(6));bx=x+R.uniform(-.7,.7);ball(.085,LM[j],(bx,y-sg*.55,z+1.62));tube([(bx,y-sg*.55,z+1.7),(bx,y-sg*.4,z+1.95)],.006,IR)
                if lv<2:light((bx,y-sg*.55,z+1.5),(bx,y+sg*.2,z+.6),26,LC[j],.12,'POINT')
            if i%2==0:
                j=int(R.integers(6));s_=['DOORBELLS','LEGS','NOODLES','GLASS EYES','WHISTLES','TEETH','KEYS'][i%7];text(s_,.34,glow(LC[j],7),(x+.1,y0-sg*.45,2.55+(i%3)*1.1),(pi/2,0,0 if sg>0 else pi),ext=.01)
    stalls(4.6,1,9,-9.5);stalls(-6.2,-1,9,-9.5)
    for i in range(7):tube([(-9+i*3,4.4,5.4+(i%3)*.5),(-8+i*3,0,4.7+(i%2)*.4),(-9+i*3,-6,5.6)],.012,IR);[ball(.05,LM[int(R.integers(6))],(-8.6+i*3,-5+k*2.,5.0+.1*(k%2))) for k in range(5)]
    box((34,.3,12),mat('wall',(.03,.03,.036),.9),(0,7.4,5),bev=0);box((34,.3,12),mat('wall',(.03,.03,.036),.9),(0,-9.4,5),bev=0)
    for k in range(3):
        W2=2.1+k*.55;tube([(12.6-k*.5,-1.7-W2,0),(12.6-k*.5,-1.7-W2,3.2+k*.4),(12.6-k*.5,-1.7-W2*.5,4.1+k*.5),(12.6-k*.5,-1.7+W2*.5,4.1+k*.5),(12.6-k*.5,-1.7+W2,3.2+k*.4),(12.6-k*.5,-1.7+W2,0)],.035,LM[(4,0,1)[k]])
    light((11.6,-1.7,2.6),(4,-1.7,0),420,(1,.66,.34),2.6);box((.05,4.2,3.3),glow((1,.50,.20),.55),(12.8,-1.7,1.65),bev=0);text('UP',.9,glow((1,.8,.5),12),(12.2,-1.7,4.9),(pi/2,0,-pi/2),ext=.02)
    for x in(-13,13):box((.3,24,12),mat('wall',(.03,.03,.036),.9),(x,0,5),bev=0)
def skip():
    s=empty();W,D,H=2.3,1.25,1.02;f=.10;th=.05
    for sg in(-1,1):
        box((W,th,H),RU,(0,sg*D/2,H/2+.04),(-sg*.06,0,0),s);box((th,D,H),RU,(sg*W/2,0,H/2+.04),(0,0,0),s)
        for k in range(5):box((.07,.05,H-.08),RU,(-W/2+.15+k*.5,sg*(D/2+.035),H/2+.04),(-sg*.06,0,0),s)
    box((W,D,.06),RU,(0,0,.1),par=s)
    for a,b in(((-W/2,-D/2-.03),(W/2,-D/2-.03)),((-W/2,D/2+.03),(W/2,D/2+.03)),((-W/2,-D/2),(-W/2,D/2)),((W/2,-D/2),(W/2,D/2))):tube([(*a,H+.05),(*b,H+.05)],.035,RU,s)
    bd=mat('board',(.03,.035,.04),.9,bump=(40,.2,.002));q=empty((-.42,-D/2-.115,.60),s);q.rotation_euler=(pi/2+.02,0,.0);box((.98,.50,.03),bd,par=q);box((1.04,.56,.02),WD,(0,0,-.012),par=q)
    for z,t_,k in((.13,'SCRAP',.17),(-.02,'BY WEIGHT',.105),(-.14,'NO RETURNS',.105)):text(t_,k,CH,(0,z,.02),(0,0,.01*(k<.15)),q)
    return s
def junk():
    Z=.80
    box((2.1,1.05,.5),mat('fill',(.05,.04,.035),.9,bump=(12,1.,.05)),(0,.02,.45),bev=.08)
    for k in range(70):   # a heap, with a hollow in the middle front for Fuse
        x,y=R.uniform(-1.02,1.02),R.uniform(-.48,.48)
        if abs(x)<.36 and y<.30:continue
        z=Z+R.random()*.10+.16*(y>.1)+.10*abs(x);r=tuple(R.uniform(-1,1,3)*(1.,1.,3.));m=[ST,RU,BR,IR,WD,ST][int(R.integers(6))];j=k%7
        if j==0:tube([(.06*cos(a*1.0),.06*sin(a),a*.006) for a in np.linspace(0,42,160)],.005,ST,loc=(x,y,z),rot=r)
        elif j==1:cyl(.03+R.random()*.03,.35+R.random()*.3,m,(x,y,z-.1),(r[0]*.9,r[1]*.9,r[2]))
        elif j==2:box((.25+R.random()*.2,.18,.06),m,(x,y,z),r)
        elif j==3:tube(ring(.10+R.random()*.06),.014,m,loc=(x,y,z+.03),rot=r,cyc=True)
        elif j==4:lathe([(0,0),(.09,0),(.10,.02),(.11,.16),(.105,.16),(.095,.02),(0,.015)],m,(x,y,z-.03),r)
        elif j==5:box((.05,.05,.55),m,(x,y,z),(r[0]*1.3,r[1]*1.3,r[2]))
        else:cyl(.09,.05,m,(x,y,z),r)
    w=empty((.78,.33,1.20));w.rotation_euler=(1.15,.25,.5)   # a bicycle wheel
    tube(ring(.33,48),.016,IR,w,True);tube(ring(.31,48),.008,ST,w,True);cyl(.025,.07,ST,(0,0,-.035),par=w)
    for k in range(18):a=k/18*2*pi;tube([(0,0,.02*(-1)**k),(.31*cos(a),.31*sin(a),0)],.0025,ST,w)
    for k,(x,a) in enumerate(((-.78,.2),(-.55,-.12),(.45,-.2))):cyl(.035,.9,[ST,RU,BR][k],(x,.30,.75),(-.35,a,0))
    t=empty((-.0,-.18,1.16));   # the washtub that hides him
    lathe([(0,.0),(.27,.0),(.30,.02),(.36,-.20),(.375,-.205),(.375,-.19),(.315,.03),(.28,.045),(0,.04)],ST,par=t,seg=40);[tube([(s_*.33,-.06,-.08),(s_*.40,-.06,-.08),(s_*.40,.06,-.08),(s_*.33,.06,-.08)],.010,IR,t) for s_ in(-1,1)];return t
# ---------- Fuse: a brass bucket with a lamp in him
class Fuse:
    def __init__(s):
        s.root=empty();s.body=empty((0,0,.20),s.root);b=s.body
        lathe([(0,0),(.125,0),(.140,.012),(.150,.05),(.168,.30),(.172,.325),(.165,.345),(.10,.365),(0,.37)],BR,par=b,seg=48)
        for z,r in((.045,.153),(.305,.1725)):tube(ring(r,48),.008,BR2,b,True,(0,0,z))
        for k in range(14):a=k/14*2*pi;ball(.007,BR2,(.175*cos(a),.175*sin(a),.305),b,seg=10)
        w=empty((0,-.160,.175),b);w.rotation_euler=(pi/2-.05,0,0)
        tube(ring(.080,40),.014,BR2,w,True);[ball(.008,IR,(.080*cos(a),.080*sin(a),.013),w,seg=10) for a in np.linspace(0,2*pi,9)[:-1]]
        s.lamp=glow((1,.66,.26),6.);cyl(.072,.01,s.lamp,(0,0,-.004),par=w,seg=32);tube([(-.03,-.02,.008),(-.012,.025,.008),(.0,-.015,.008),(.012,.025,.008),(.03,-.02,.008)],.0032,glow((1,.9,.6),40),w);lathe([(.074,.0),(.06,.018),(.03,.028),(0,.031)],mat('lens',(1,1,1),.02,trans=1.),par=w,seg=32)
        l=bpy.data.lights.new('fl','POINT');l.color=(1,.62,.26);l.shadow_soft_size=.05;s.l=l;o=link(bpy.data.objects.new('fl',l));o.parent=b;o.location=(0,-.25,.20)
        s.neck=empty((0,0,.365),b);cyl(.05,.05,IR,(0,0,0),par=s.neck);s.head=empty((0,0,.045),s.neck);h=s.head
        hd=ball(.165,BR,(0,0,.115),h,(1.,.90,.80),seg=56)
        for v in hd.data.vertices:   # the dent
            d=(v.co-Ve((.115,-.07,.075))).length;v.co+=Ve((-.75,.45,-.5))*.028*math.exp(-(d/.045)**2)
        tube([(.166*cos(a),.150*sin(a),.10) for a in np.linspace(0,2*pi,49)[:-1]],.005,BR2,h,True);cyl(.025,.03,IR,(0,0,.24),par=h);tube([(0,0,.265),(.01,0,.31),(-.015,0,.335)],.004,ST,h);ball(.011,BR2,(-.015,0,.34),h,seg=12)
        for sg in(-1,1):cyl(.028,.03,IR,(sg*.155,0,.115),(0,sg*pi/2,0),h)
        s.eye=[];dk=mat('pup',(.004,.004,.006),.05,coat=1.);ir=glow((1.,.60,.22),2.2)
        for sg in(-1,1):
            e=empty((sg*.062,-.128,.128),h);cyl(.050,.045,BR2,(0,.012,0),(pi/2,0,0),e,seg=32);tube(ring(.049,32),.006,IR,e,True,(0,-.034,0),(pi/2,0,0))
            g=empty((0,-.022,0),e);ball(.040,dk,(0,0,0),g,(1,.55,1));tube(ring(.021,24),.0035,ir,g,True,(0,-.0205,0),(pi/2,0,0));ball(.005,glow((1,1,1),9),(-.010,-.023,.012),g,seg=8)
            L=[]
            for up in(1,-1):
                bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=28,v_segments=14,radius=.0475);bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z*up<-.001],context='VERTS');q=obj(bm,BR,(0,-.022,0),par=e);q.scale=(1,.72,1);L.append(q)
            br=box((.082,.012,.014),IR,(0,-.045,.062),par=e,bev=.005);s.eye.append((e,g,L,br,sg))
        mp=empty((0,0,.045),h);mo=tube([(x,-.140+abs(x)*.25,.004-.008*cos(x*40)) for x in np.linspace(-.035,.035,9)],.0035,IR,mp);mo=mp;s.mouth=mo
        s.arm=[]
        for sg in(-1,1):
            ball(.026,IR,(sg*.172,0,.27),b);A=[cyl(.0125,1,BR2,par=b,seg=12),cyl(.0125,1,BR2,par=b,seg=12),ball(.019,IR,par=b,seg=14)];hnd=empty(par=b);ball(.024,BR,(0,0,0),hnd,(1,.7,1),14)
            F=[]
            for k,a in enumerate((-.5,0,.5)):q=empty((.012*(k-1),0,.014),hnd);q.rotation_euler=(0,a*.8,0);cyl(.0085,.045,BR2,par=q,seg=10);j=empty((0,0,.045),q);cyl(.0075,.030,BR2,par=j,seg=10);F.append((q,j,a))
            s.arm.append((sg,A,hnd,F))
        s.leg=[]
        for sg in(-1,1):q=empty((sg*.075,0,.01),b);cyl(.022,.17,IR,(0,0,-.17),par=q,seg=14);f=box((.095,.15,.045),BR,(0,-.022,-.188),par=q,bev=.02,seg=3);s.leg.append(q)
    def hand(s,i,P,d=(0,0,1),curl=.2):
        "P is where the hand goes, in the body's own space"
        sg,A,h,F=s.arm[i];a=Ve((sg*.175,0,.27));P=Ve(P);v=P-a;L1=L2=.165;L=min(v.length,.325);P=a+v.normalized()*L;n=v.normalized();m=(L/2);y=math.sqrt(max(0,L1*L1-m*m));pl=Ve((sg*.9,.25,-.55));pl=(pl-n*pl.dot(n)).normalized();e=a+n*m+pl*y
        for q,(u,w) in zip(A[:2],((a,e),(e,P))):q.location=u;q.rotation_mode='QUATERNION';q.rotation_quaternion=(w-u).to_track_quat('Z','Y');q.scale=(1,1,(w-u).length)
        A[2].location=e;h.location=P;h.rotation_mode='QUATERNION';h.rotation_quaternion=Ve(d).to_track_quat('Z','Y')
        for q,j,a_ in F:q.rotation_euler=(curl*.8,a_*.8,0);j.rotation_euler=(curl*1.1,0,0)
    def set(s,loc,yaw=0.,lean=0.,head=(0,0,0),gaze=(0,0),shut=0.,shut2=None,worry=.5,lamp=1.,talk=0.,legs=(0,0),hands=None,wide=0.):
        s.root.location=loc;s.root.rotation_euler=(0,0,yaw);s.body.rotation_euler=(lean,0,0);s.head.rotation_euler=head
        for e,g,(u,d),br,sg in s.eye:
            k=shut if sg<0 or shut2 is None else shut2;op=1-k;g.rotation_euler=(gaze[1],0,gaze[0]);u.rotation_euler=(-(.25+.72*op+wide*.3),0,0) if 1 else 0;d.rotation_euler=(.02+.55*op+wide*.3,0,0)
            br.rotation_euler=(0,sg*(.10+.42*worry),0);br.location=(0,-.046,.062+.012*op-.010*k+.010*wide)
        k=(1.1-2.2*worry)*(1-min(1,talk*1.5))+4.2*talk*(1 if worry<.5 else -1);s.mouth.scale=(1-.25*talk,1,k if abs(k)>.15 else .15);s.mouth.location=(0,0,.045)
        fl=lamp*(1+.25*talk);E=next(x for x in s.lamp.node_tree.nodes if x.type=='BSDF_PRINCIPLED');E.inputs['Emission Strength'].default_value=5.5*fl;s.l.energy=3.0*fl
        for q,a in zip(s.leg,legs):q.rotation_euler=(a,0,0)
        for i,h in enumerate(hands or [((-.10,-.19,.10),(.5,-.3,.6),.5),((.10,-.19,.10),(-.5,-.3,.6),.5)]):s.hand(i,*h)
# ---------- Ten: red and black helmet, his brother's jacket (too big: the sleeves come over his hands)
class Ten:
    def __init__(s):
        LE=mat('leather',(.20,.014,.013),.58,bump=(17,.75,.012),dirt=((.075,.012,.012),11.,.54));s.LE=LE;BK=mat('blk',(.015,.015,.018),.35,bump=(60,.2,.002));JE=mat('jean',(.022,.030,.055),.85,bump=(170,.4,.002),sheen=.3);GL=mat('glv',(.055,.04,.032),.6,bump=(80,.3,.002));HR=mat('hred',(.42,.014,.018),.18,coat=1.);VI=mat('visor',(.004,.005,.008),.06,coat=1.);ZP=mat('zip',(.5,.48,.44),.3,1.)
        s.root=empty();s.hip=empty((0,0,.93),s.root);s.sp=empty((0,0,.06),s.hip);s.ch=empty((0,0,.20),s.sp)
        def puff(pr,sc,par,m,loc=(0,0,0),seg=40):return lathe(pr,m,loc,(0,0,0),par,seg,sc)
        puff([(0,-.10),(.13,-.10),(.165,-.02),(.160,.07),(.10,.10),(0,.10)],(1.,.72,1),s.hip,JE)
        puff([(0,-.06),(.168,-.065),(.182,-.04),(.178,0),(.168,.03),(.178,.07),(.172,.13),(.180,.18),(.17,.24),(0,.26)],(1.,.74,1),s.sp,LE)
        puff([(0,-.03),(.165,-.03),(.182,.03),(.176,.08),(.192,.14),(.200,.20),(.190,.245),(.150,.285),(.085,.31),(0,.315)],(1.,.72,1),s.ch,LE)
        tube([(0,-.140,.0),(0,-.146,.10),(0,-.142,.20),(0,-.125,.27)],.006,ZP,s.ch);tube([(0,-.128,-.05),(0,-.134,.08),(0,-.133,.18)],.006,ZP,s.sp)
        for sg in(-1,1):tube([(sg*.03,-.140,.06),(sg*.11,-.118,.16)],.005,ZP,s.ch);box((.09,.02,.012),LE,(sg*.095,-.128,.20),(0,sg*.1,0),s.ch,.005)
        puff([(.075,.27),(.098,.285),(.108,.33),(.100,.355),(.085,.352),(.078,.30)],(1,.95,1),s.ch,LE)
        s.nk=empty((0,0,.305),s.ch);cyl(.055,.1,BK,(0,0,0),par=s.nk);s.hd=empty((0,0,.07),s.nk);h=s.hd
        bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=56,v_segments=36,radius=.145)
        for v in bm.verts:
            c=v.co;x,y,z=c
            y2=y*1.12+(.012 if y>0 else 0);z2=z*1.08
            if z<-.03:k=(-.03-z)/.115;x*=1+.0*k;y2-= .020*k*(y<0);z2*=.96
            v.co=Ve((x*.93,y2,z2+.125))
        s.helm=obj(bm,HR,par=h)
        # visor: the same shape a little larger, only the front band
        def band(r,z0,z1,ang,m,thick=0):
            bm=bmesh.new();V=[]
            for i in range(13):
                a=z0+(z1-z0)*i/12;row=[]
                for k in range(41):
                    b=-pi/2+ang*(k/20-1);x=r*cos(a)*cos(b);y=r*cos(a)*sin(b);z=r*sin(a);row.append(bm.verts.new((x*.93,y*1.12,z*1.08+.125)))
                V.append(row)
            for i in range(12):
                for k in range(40):bm.faces.new((V[i][k],V[i][k+1],V[i+1][k+1],V[i+1][k]))
            return obj(bm,m,par=h)
        band(.1485,-.30,.46,1.22,VI);band(.1478,-.37,.53,1.30,BK);s.ln=glow((1.,.20,.10),9.);lp=[(.1495*cos(.02)*cos(-pi/2+b)*.93,.1495*cos(.02)*sin(-pi/2+b)*1.12,.1495*sin(.02)*1.08+.125+.010*abs(b)) for b in np.linspace(-.98,.98,40)];tube(lp,.0032,s.ln,h)
        for k in(-1,1):tube([(k*.05,.145*1.12*sin(a)*-1*.0+(-.155+.0*a),.0) for a in(0,)]+[(k*.03,-.158,.02)],.004,BK,h)
        box((.10,.05,.035),BK,(0,-.150,.020),(.25,0,0),h,.012);[box((.022,.01,.006),IR,(x,-.174,.024),(.25,0,0),h,.002) for x in(-.03,0,.03)]
        tube([(.0,-.06+.145*1.12*0,.283),(0,0,.284),(0,.08,.27),(0,.14,.215)],.014,BK,h)
        s.arm=[];s.leg=[]
        up=[(0,-.04),(.058,-.035),(.074,0),(.070,.06),(.075,.11),(.066,.16),(.070,.21),(.062,.27),(0,.285)];fo=[(0,-.03),(.055,-.025),(.063,.01),(.057,.06),(.063,.10),(.055,.15),(.060,.20),(.064,.245),(.052,.25),(0,.25)]
        for sg in(-1,1):
            U=lathe(up,LE,par=s.root,seg=28);F=lathe(fo,LE,par=s.root,seg=28);H=empty(par=s.root);ball(.043,GL,(0,0,.035),H,(.95,.55,1.1),18);fi=[]
            for k in range(4):q=empty(((k-1.5)*.021,0,.070),H);cyl(.0115,.042,GL,par=q,seg=10,b=.5);j=empty((0,0,.038),q);cyl(.0105,.038,GL,par=j,seg=10,b=.6);fi.append((q,j))
            th=empty((-sg*.036,-.010,.025),H);cyl(.013,.055,GL,par=th,seg=10,b=.5);th.rotation_euler=(-.3,-sg*.7,0);s.arm.append((sg,U,F,H,fi))
            T=lathe([(0,-.05),(.075,-.045),(.088,.02),(.082,.15),(.072,.28),(.064,.40),(.058,.44),(0,.45)],JE,par=s.root,seg=26);C=lathe([(0,-.045),(.056,-.035),(.062,.02),(.060,.12),(.050,.25),(.055,.35),(.060,.40),(.052,.41),(0,.41)],JE,par=s.root,seg=26);B=empty(par=s.root);box((.105,.27,.085),BK,(0,-.05,-.035),par=B,bev=.035,seg=4);box((.110,.285,.03),mat('sole',(.30,.28,.25),.8),(0,-.05,-.078),par=B,bev=.012);lathe([(0,0),(.055,0),(.060,.10),(.052,.11),(0,.11)],BK,(0,.02,-.02),par=B,seg=22);s.leg.append((sg,T,C,B))
    def limb(s,a,b,P,Q,l1,l2,pole):
        a,b=Ve(P),Ve(Q);v=b-a;L=min(v.length,(l1+l2)*.998);n=v.normalized();b=a+n*L;x=(l1*l1-l2*l2+L*L)/(2*L);y=math.sqrt(max(0,l1*l1-x*x));pl=Ve(pole);pl=(pl-n*pl.dot(n)).normalized();return a+n*x+pl*y,b
    def aim(s,o,a,b,yhint=None):o.location=a;o.rotation_mode='QUATERNION';o.rotation_quaternion=(b-a).to_track_quat('Z','Y')
    def set(s,loc,yaw=0.,hipz=0.,lean=0.,twist=0.,head=(0,0,0),hands=None,feet=None,line=1.,sway=0.):
        "hands and feet are given in Ten's own space: forward is -y, his left is +x"
        s.root.location=loc;s.root.rotation_euler=(0,0,yaw);s.hip.location=(sway,0,.93+hipz);s.hip.rotation_euler=(lean*.25,0,twist*.3);s.sp.rotation_euler=(lean*.40,0,twist*.3);s.ch.rotation_euler=(lean*.35,0,twist*.4);s.nk.rotation_euler=(head[0]*.35-lean*.4,head[1]*.3,head[2]*.35);s.hd.rotation_euler=(head[0]*.65-lean*.3,head[1]*.7,head[2]*.65)
        bpy.context.view_layer.update();inv=s.root.matrix_world.inverted();w=lambda o,p:inv@(o.matrix_world@Ve(p))
        for i,(sg,U,F,H,fi) in enumerate(s.arm):
            P,d,nrm,c=(hands or [((-.235,-.02,.80),(0,-.12,-1),(-1,0,0),.35),((.235,-.02,.80),(0,-.12,-1),(1,0,0),.35)])[i];A=w(s.ch,(sg*.185,0,.215));E,W=s.limb(0,0,A,P,.275,.245,(sg*.55,.75,-.35));s.aim(U,A,E);s.aim(F,E,W)
            d=Ve(d).normalized();n=Ve(nrm);n=(n-d*n.dot(d)).normalized();X=(-n).cross(d)*1.;M=Matrix((X,-n,d)).transposed()   # palm side is +y of the hand, back is -y... n points out of the back
            H.location=W;H.rotation_mode='QUATERNION';H.rotation_quaternion=M.to_quaternion()
            cc=c if hasattr(c,'__len__') else [c*(1+.12*k) for k in range(4)]
            for (q,j),k in zip(fi,cc):q.rotation_euler=(-k,0,0);j.rotation_euler=(-k*1.25,0,0)
        for i,(sg,T,C,B) in enumerate(s.leg):
            P,pt=(feet or [((-.11,0,.095),0.),((.11,0,.095),0.)])[i];A=w(s.hip,(sg*.085,0,-.03));K,An=s.limb(0,0,A,Ve(P)+Ve((0,0,.0)),.43,.415,(sg*.12,-1,.1));s.aim(T,A,K);s.aim(C,K,An);B.location=An;B.rotation_euler=(pt,0,sg*.12)
        E_=next(x for x in s.ln.node_tree.nodes if x.type=='BSDF_PRINCIPLED');E_.inputs['Emission Strength'].default_value=7*line
def walkfeet(ph,st=.62):
    "one step cycle: the foot on the ground stays where it is, heel first, toes up"
    o=[];
    for k in(0,.5):
        u=(ph+k)%1
        if u<.6:q=u/.6;y=-st/2+st*q;z=.095;pt=-.30*(1-ss(0,.16,q))+.45*ss(.78,1,q);z+=.045*ss(.72,1,q)+.012*(1-ss(0,.16,q))
        else:q=(u-.6)/.4;e=ss(0,1,q);y=st/2-st*e;z=.095+.045*(1-e)+.085*sin(pi*q);pt=.45*(1-ss(0,.5,q))-.30*ss(.5,1,q)
        o.append((( -.095 if k==0 else .095,y,z),pt))
    return o
