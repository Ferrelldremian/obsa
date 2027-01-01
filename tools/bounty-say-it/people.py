"Ten without a helmet, and Moth, who you can see through. Faces that talk. Built on scene.py."
from scene import *
from skimage.measure import marching_cubes
V3=lambda *a:np.array(a,float)
def ell(p,c,r):q=(p-V3(*c))/V3(*r);n=np.linalg.norm(q,axis=1);m=np.linalg.norm(q/V3(*r),axis=1)+1e-9;return n*(n-1)/m
def cap(p,a,b,ra,rb):a,b=V3(*a),V3(*b);ab=b-a;t=np.clip(((p-a)@ab)/(ab@ab),0,1);return np.linalg.norm(p-(a+t[:,None]*ab),axis=1)-(ra+(rb-ra)*t)
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
smax=lambda a,b,k:-smin(-a,-b,k)
def pym(X,F,m,par=None,smooth=True):
    me=bpy.data.meshes.new('m');me.from_pydata([tuple(x) for x in X],[],[tuple(int(i) for i in f) for f in F]);me.materials.append(m);me.polygons.foreach_set('use_smooth',[smooth]*len(me.polygons));o=link(bpy.data.objects.new('o',me));o.parent=par;return o
def sdf(f,lo,hi,g,m,par=None):
    lo,hi=V3(*lo),V3(*hi);k=((hi-lo)/g).astype(int)+1;G=np.stack(np.meshgrid(*[lo[i]+g*np.arange(k[i]) for i in range(3)],indexing='ij'),-1).reshape(-1,3);X,F,_,_=marching_cubes(f(G).reshape(k),0,spacing=(g,)*3);return pym(X+lo,F[:,::-1],m,par),X+lo,F
def lock(P,R,m,par=None,res=2):
    "many tapered strands in one object: P is a list of point lists, R the radius along each"
    c=bpy.data.curves.new('h','CURVE');c.dimensions='3D';c.bevel_depth=1.;c.bevel_resolution=res;c.use_fill_caps=True
    for p,r in zip(P,R):
        s=c.splines.new('POLY');s.points.add(len(p)-1)
        for q,x,w in zip(s.points,p,r):q.co=(*x,1);q.radius=w
    o=link(bpy.data.objects.new('h',c));c.materials.append(m);o.parent=par;return o
desc=lambda o:[o]+[x for c in o.children for x in desc(c)]
def veil(M,a=.62):
    "violet water: the first surface is half clear, everything of her behind it is left out, so you see the room through her"
    t=M.node_tree;out=next(x for x in t.nodes if x.type=='OUTPUT_MATERIAL');p=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED');lp=t.nodes.new('ShaderNodeLightPath');lw=t.nodes.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.35
    def mt(op,x,y,z=0.):
        n=t.nodes.new('ShaderNodeMath');n.operation=op
        for i,v in enumerate((x,y,z)):
            if hasattr(v,'links'):t.links.new(v,n.inputs[i])
            else:n.inputs[i].default_value=v
        return n.outputs[0]
    a=max(.30,a**3.6);lw.inputs[0].default_value=.42;al=mt('MULTIPLY_ADD',lw.outputs['Facing'],1-a,a);first=mt('LESS_THAN',lp.outputs['Transparent Depth'],.5);cam=lp.outputs['Is Camera Ray'];f=mt('MULTIPLY',al,first);oth=mt('SUBTRACT',1.,mt('MULTIPLY',lp.outputs['Is Shadow Ray'],.45));f=mt('ADD',mt('MULTIPLY',f,cam),mt('MULTIPLY',oth,mt('SUBTRACT',1.,cam)))
    tr=t.nodes.new('ShaderNodeBsdfTransparent');mx=t.nodes.new('ShaderNodeMixShader');t.links.new(f,mx.inputs[0]);t.links.new(tr.outputs[0],mx.inputs[1]);t.links.new(p.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],out.inputs['Surface']);return M
def skin(n,c,**k):
    M=mat(n,c,.46,bump=(95,.10,.0012),**k);p=next(x for x in M.node_tree.nodes if x.type=='BSDF_PRINCIPLED').inputs;p['Subsurface Weight'].default_value=.25;p['Subsurface Radius'].default_value=(1,.35,.2);p['Subsurface Scale'].default_value=.012;return M
def irism(n,c1,c2,white=(.82,.80,.76)):
    M=mat(n,white,.18,coat=1.);t=M.node_tree;p=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED');tc=t.nodes.new('ShaderNodeTexCoord');s=t.nodes.new('ShaderNodeSeparateXYZ');t.links.new(tc.outputs['Object'],s.inputs[0]);cv=t.nodes.new('ShaderNodeCombineXYZ');t.links.new(s.outputs[0],cv.inputs[0]);t.links.new(s.outputs[2],cv.inputs[1]);ln=t.nodes.new('ShaderNodeVectorMath');ln.operation='LENGTH';t.links.new(cv.outputs[0],ln.inputs[0]);mr=t.nodes.new('ShaderNodeMapRange');mr.inputs[2].default_value=1.;t.links.new(ln.outputs['Value'],mr.inputs[0]);r=t.nodes.new('ShaderNodeValToRGB');t.links.new(mr.outputs[0],r.inputs[0]);e=r.color_ramp.elements
    e[0].position=.0;e[0].color=(.002,.002,.003,1);e[1].position=1.;e[1].color=(*white,1)
    for q,c in((.235,(.002,.002,.003)),(.255,c2),(.42,c1),(.49,(c1[0]*.3,c1[1]*.3,c1[2]*.3)),(.53,white)):x=e.new(q);x.color=(*c,1)
    t.links.new(r.outputs[0],p.inputs['Base Color']);return M
MU=33;ML=7
class Face:
    "head on an empty; forward is -y. Everything that moves: lids, brows, eyes, jaw, mouth"
    def __init__(s,h,fn,sk,hl,eye,brow,lip,RE=.0262,ex=.0345,ey=-.0640,ez=.118,mz=.050,mw=.0225,bz=.158,by=.0042,bt=1.,lash=1.,browP=None,see=None,lidm=None):
        s.h=h;g=.0028;lo,hi=(-.135,-.150,-.10),(.135,.145,.262);s.o,X,F=sdf(fn,lo,hi,g,sk,h);s.mz=mz;s.mw=mw;s.see=see or (lambda m:m)
        from mathutils.bvhtree import BVHTree
        bv=BVHTree.FromPolygons([tuple(x) for x in X],[tuple(int(i) for i in f) for f in F]);s.bv=bv
        s.gx=np.linspace(-.06,.06,61);s.gz=np.linspace(-.01,.20,106);s.gy=np.array([[(lambda q:q[0].y if q[0] else -.05)(bv.ray_cast(Ve((x,-.4,z)),Ve((0,1,0)))) for z in s.gz] for x in s.gx])
        # the jaw goes down with the mouth
        s.o.shape_key_add(name='b');kk=s.o.shape_key_add(name='jaw');w=np.clip((mz-.001-X[:,2])/.012,0,1)*np.clip((-.005-X[:,1])/.04,0,1)*np.clip((X[:,2]+.035)/.03,0,1);Y=X.copy();Y[:,2]-=.014*w;Y[:,1]+=.004*w;kk.data.foreach_set('co',Y.ravel());s.jaw=kk
        s.eye=[]
        for sg in(-1,1):
            e=empty((sg*ex,ey,ez),h);b=ball(1.,eye,(0,0,0),e,seg=40);b.scale=(RE,)*3;gl=ball(.0030,s.see(glow((1,1,1),7)),(-.0062,-RE-.0006,.0075),e,seg=8);L=[]
            for up in(1,-1):
                bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=40,v_segments=24,radius=RE*1.075);bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z*up<-.0008],context='VERTS');q=obj(bm,lidm or sk,(0,0,0),par=e)
                P=[(RE*1.085*cos(a),-RE*1.085*sin(a),0) for a in np.linspace(.10,pi-.10,20)];lock([P],[[(.0023 if up>0 else .0012)*lash*(.35+.65*sin(pi*i/19)) for i in range(20)]],hl,q);L.append(q)
            n=12;U=np.linspace(0,1,n);bp=browP or (lambda u:(.012+.046*u,.0125*sin(pi*min(1,u*1.15)*.62)-.007*u*u,.0052*(1-.72*u**1.6)*(.55+.45*min(1,u*6))));Pt=[bp(u) for u in U];c=Pt[n//2];br=empty((sg*c[0],0,bz+c[1]),h);P=[(sg*(q[0]-c[0]),s.sy(sg*q[0],bz+q[1])-by,q[1]-c[1]) for q in Pt];lock([P],[[q[2]*bt for q in Pt]],brow,br,3);s.eye.append((sg,e,b,L,br,c))
        # the mouth is drawn on the face again for every picture
        uu=np.linspace(-1,1,MU);s.uu=uu;F=[(j*MU+i,j*MU+i+1,(j+1)*MU+i+1,(j+1)*MU+i) for j in range(ML-1) for i in range(MU-1)];s.ins=pym(np.zeros((MU*ML,3)),F,s.see(mat('mouth',(.045,.008,.010),.7)),h);s.tee=pym(np.zeros((MU*3,3)),[f for f in F if f[3]<MU*3],s.see(mat('teeth',(.78,.74,.66),.25,coat=.5)),h);s.ton=pym(np.zeros((MU*3,3)),[f for f in F if f[3]<MU*3],s.see(mat('tongue',(.42,.09,.09),.4)),h)
        s.lips=[lock([[(0,0,0)]*MU],[[(r*(1-abs(u)**3.2*.72)) for u in uu]],lip,h,3) for r in(.0030,.0038)]
    def sy(s,x,z):
        x=np.asarray(x,float);z=np.asarray(z,float);i=np.clip((x+.06)/.002,0,59.999);j=np.clip((z+.01)/.002,0,104.999);a,b=i.astype(int),j.astype(int);u,v=i-a,j-b;g=s.gy;return g[a,b]*(1-u)*(1-v)+g[a+1,b]*u*(1-v)+g[a,b+1]*(1-u)*v+g[a+1,b+1]*u*v
    def set(s,lid=(1,1),gaze=(0,0),bh=(0,0),bt=0.,smile=0.,op=0.,wide=0.,low=.5,sq=0.,side=0.):
        "lid 1 = open, bh = brows up, bt > 0 worried, < 0 angry, op = open mouth, wide > 0 'ee', < 0 'oo'"
        s.jaw.value=min(1,op*1.05)
        for (sg,e,b,(u,d),br,c),l,k in zip(s.eye,lid,bh):
            b.rotation_euler=(gaze[1],0,gaze[0]);l=max(0,l);u.rotation_euler=(-(-.16+.80*l)+gaze[1]*.35*min(1,l),0,sg*.06);d.rotation_euler=((.14+low*.52*min(1,l)+.0)*(1-.55*sq),0,0)
            br.location=(sg*c[0],0,c[1]+.158+(.0095*k-.0035*max(0,-bt))) if 0 else Ve((sg*c[0],0,s.bz0(c)+.0095*k-.0035*max(0,-bt)));br.rotation_euler=(0,sg*.34*bt,0)
        u=s.uu;w=s.mw*(1+.22*wide+.16*smile-.06*op);x=u*w+side*.004;c=s.mz+smile*.0085*(np.abs(u)**1.7-.35)+side*.002*u;f=np.clip(1-np.abs(u)**2.2,0,1)
        up=c+op*.0060*f+.0006-.0010*np.exp(-(u/.18)**2);lo=c-op*.0200*f**.75-.0006;ro=max(0,-wide)
        A=np.stack([x,s.sy(x,up)-.0010-.004*ro,up],1);J=s.jaw.value;B=np.stack([x,s.sy(x,np.minimum(lo+.011*J*f,c))-.0012-.003*ro+.0015*J*f,lo],1);T=np.linspace(0,1,ML)[:,None,None];G=A[None]*(1-T)+B[None]*T;G[:,:,1]-=.0012*np.sin(np.pi*T[:,:,0])*f
        def put(o,X):o.data.vertices.foreach_set('co',X.astype(np.float32).ravel());o.data.update()
        put(s.ins,G);gap=up-lo;th=np.minimum(.0052,gap*.55)*(f>.05);T3=np.linspace(0,1,3)[:,None];Q=np.stack([np.stack([x*.93,A[:,1]-.0006,up-th*k],1) for k in(0,.5,1)]);put(s.tee,Q);tg=np.minimum(.0060,gap*.35)*np.clip(1-(u/.75)**2,0,1);Q=np.stack([np.stack([x*.8,B[:,1]-.0009,lo+tg*k],1) for k in(0,.5,1)]);put(s.ton,Q)
        for o,P,dz in zip(s.lips,(A,B),(.0022,-.0028)):
            z=P[:,2]+dz*(.35+.65*f);y=(s.sy(x,z) if dz>0 else P[:,1]+.0002)-.0004-.0035*ro;co=np.stack([x,y,z,np.ones(MU)],1);o.data.splines[0].points.foreach_set('co',co.astype(np.float32).ravel());o.data.update_tag()
    def bz0(s,c):return s.BZ+c[1]
def wool(n,c,**k):return mat(n,c,.92,bump=(150,.55,.0025),sheen=.5,**k)
class Ten2(Ten):
    def __init__(s):
        super().__init__();keep=[x for x in desc(s.hd) if x is not s.hd]
        for o in keep:bpy.data.objects.remove(o)
        for c in list(s.nk.children):
            if c is not s.hd:bpy.data.objects.remove(c)
        sk=skin('tskin',(.66,.40,.27),dirt=((.56,.30,.19),42.,.60));s.sk=sk
        for _,_,_,H,_ in s.arm:
            for o in desc(H):
                if o.type=='MESH':o.data.materials[0]=sk
        hr=mat('thair',(.014,.011,.013),.48,bump=(70,.5,.002),coat=.08);dk=mat('tlash',(.010,.008,.008),.5)
        def fn(p):
            x=np.abs(p[:,0]);q=np.stack([x,p[:,1],p[:,2]],1);d=ell(p,(0,.016,.150),(.088,.102,.098));d=smin(d,ell(p,(0,-.026,.068),(.061,.062,.066)),.045);d=smin(d,ell(q,(.034,-.050,.078),(.030,.030,.026)),.030);d=smin(d,ell(p,(0,-.066,.026),(.022,.020,.016)),.030)
            d=smin(d,cap(p,(0,.020,-.10),(0,.014,.05),.045,.046),.030);d=smax(d,-ell(q,(.035,-.088,.120),(.026,.018,.020)),.014);d=smin(d,cap(p,(0,-.083,.126),(0,-.103,.090),.0075,.0125),.016);d=smin(d,ell(q,(.0105,-.094,.085),(.0075,.010,.0070)),.008);d=smin(d,ell(q,(.090,.010,.108),(.010,.022,.030)),.008);return smax(d,-ell(q,(.100,.002,.110),(.007,.012,.018)),.005)
        s.f=Face(s.hd,fn,sk,dk,irism('tiris',(.20,.085,.025),(.055,.022,.008)),hr,mat('tlip',(.50,.205,.16),.42),ez=.119,lidm=sk);s.f.BZ=.1545
        # the scar in one eyebrow
        c=s.f.eye[1];tube([(-.006,s.f.sy(.036,.166)-.0085,.008),(.002,s.f.sy(.036,.158)-.0090,-.006)],.0016,mat('scar',(.80,.52,.42),.5),c[4])
        sdf(lambda p:np.maximum(ell(p,(0,.020,.155),(.0945,.108,.106)),np.maximum(-(p[:,2]-.178+.62*np.clip(p[:,1]+.055,0,.14)),-(p[:,1]+.082))),(-.12,-.13,.02),(.12,.15,.29),.0035,hr,s.hd)
        r=np.random.default_rng(12);P=[];W=[]
        def grow(d,L,fl,g,r0,n=9,stick=.45):
            b=Ve((d.x*.090,.020+d.y*.103,.155+d.z*.101));q=[];v=(fl.normalized()*.8+d*stick);p=b.copy()
            for i in range(n):
                q.append(tuple(p));v+=Ve((0,0,-g));p=p+v.normalized()*L/(n-1);w=Ve((p.x/.0975,(p.y-.020)/.111,(p.z-.155)/.109));l=w.length
                if l<1.03:w*=1.03/l;p=Ve((w.x*.0975,w.y*.111+.020,w.z*.109+.155))
            P.append(q);W.append([r0*(1-(i/(n-1))**1.5)**.8*(.55+.45*min(1,i/2))+.0005 for i in range(n)])
        for k in range(230):          # the top: messy, goes forward and a little to one side
            a=r.uniform(-pi,pi);e=math.asin(r.uniform(.42,1.));d=Ve((cos(e)*sin(a),-cos(e)*cos(a),sin(e)))
            if d.y<-.25 and d.z<.62:continue
            grow(d,r.uniform(.045,.080),Ve((d.x*.8+r.normal(0,.35)+.2,d.y*.5-(.45 if d.y<.3 else -.5)+r.normal(0,.2),.15+r.normal(0,.2))),.17,.0098)
        for k in range(190):          # sides and back hang down over the top of his ears
            a=r.uniform(.30*pi,1.70*pi);e=r.uniform(-.25,.62);d=Ve((cos(e)*sin(a),-cos(e)*cos(a),sin(e)))
            if d.y<.05 and d.z<.10:continue
            grow(d,r.uniform(.045,.070)*(1.15 if d.y>.5 else .9),Ve((d.x*.25+r.normal(0,.15),.35+r.normal(0,.2),-1.)),.10,.0095,stick=.22)
        lock(P,W,hr,s.hd,2);P=[];W=[]                      # a few strands fall on his forehead
        for x0,dx,L in((-.050,-.20,.050),(-.030,.10,.062),(-.008,-.25,.058),(.014,.15,.066),(.034,-.10,.052),(.055,.15,.055)):
            q=[];z=.225-abs(x0)*.35;x=x0
            for i in range(8):
                u=i/7;zz=z-L*u**1.15;xx=x+dx*.03*u+.004*sin(u*5+x0*60);q.append((xx,s.f.sy(np.clip(xx,-.058,.058),min(zz,.199))-.010+.005*(1-u) if zz<.199 else -.064-.02*u,zz))
            P.append(q);W.append([.0085*(1-i/7)**.6+.0005 for i in range(8)])
        lock(P,W,hr,s.hd,2)
        tee=wool('tee',(.10,.10,.11));lathe([(.060,.255),(.062,.285),(.056,.300),(.050,.297)],tee,(0,.0,0),(0,0,0),s.ch,32,(1,.95,1))
        s.boot=[];s.sock=[];so=wool('sock',(.34,.30,.24));tip=wool('sockt',(.42,.06,.05))
        for sg,T,C,B in s.leg:
            s.boot+=[o for o in desc(B) if o is not B];a=ball(.050,so,(0,-.045,-.050),B,(.92,2.1,.72),24);b=lathe([(0,-.05),(.046,-.04),(.050,.0),(.048,.10),(.051,.115),(0,.115)],so,(0,.02,-.02),par=B,seg=20);c=ball(.040,tip,(0,-.112,-.052),B,(1.05,1.0,.78),20);s.sock+=[a,b,c]
        s.pocket=box((.085,.010,.095),s.LE,(-.085,-.128,.155),(.05,0,-.16),s.ch,.006);tube([(-.125,-.128,.203),(-.085,-.139,.204),(-.045,-.143,.203)],.0045,s.LE,s.ch)
        s.hd.scale=(1.08,)*3;s.hd.location=(0,0,.050)
        for sg,U,F,_,_ in s.arm:ball(.0755,s.LE,(0,0,.004),U,(1,1,1),26);ball(.0655,s.LE,(0,0,.0),F,(1,1,1),22)
        for o in list(s.ch.children):
            if o.type=='CURVE' and len(o.data.splines[0].points)==2 and o.data.splines[0].points[0].co.x<0:bpy.data.objects.remove(o)
        s.btn=ball(.0085,mat('brs',(.6,.42,.16),.3,1.),(.0,-.112,.302),s.ch,(1,.5,1),14)
class Moth(Ten):
    K=.86
    def __init__(s):
        v=veil;CA=v(wool('card',(.20,.13,.40),dirt=((.13,.08,.28),9.,.5)),.70);AP=v(mat('apron',(.56,.51,.68),.9,bump=(120,.35,.002),dirt=((.42,.36,.54),5.,.55)),.72);SK_=v(wool('skirt',(.15,.11,.27)),.72);BL=v(mat('blouse',(.72,.68,.82),.8,bump=(90,.3,.002)),.72);sk=v(skin('mskin',(.52,.38,.74),dirt=((.42,.28,.66),30.,.58)),.84);s.LE=CA;s.sk=sk
        s.root=empty();s.root.scale=(s.K,)*3;s.hip=empty((0,0,.93),s.root);s.sp=empty((0,0,.06),s.hip);s.ch=empty((0,0,.20),s.sp)
        pf=lambda pr,sc,par,m,loc=(0,0,0),seg=44:lathe(pr,m,loc,(0,0,0),par,seg,sc)
        sk1=pf([(0,-.80),(.235,-.80),(.245,-.78),(.225,-.55),(.205,-.30),(.195,-.10),(.170,.03),(.150,.10),(0,.10)],(1.,.80,1),s.hip,SK_)
        for q in sk1.data.vertices:a=math.atan2(q.co.y,q.co.x);f=max(0,-q.co.z+.0)*.05;q.co.x*=1+f*sin(a*11);q.co.y*=1+f*sin(a*11)
        pf([(0,-.12),(.178,-.125),(.192,-.10),(.186,-.02),(.172,.05),(.166,.12),(.172,.18),(.168,.24),(0,.26)],(1.,.80,1),s.sp,CA);pf([(0,-.03),(.160,-.03),(.176,.04),(.180,.10),(.176,.17),(.162,.225),(.128,.272),(.078,.302),(0,.31)],(1.,.80,1),s.ch,CA)
        pf([(.066,.262),(.076,.285),(.072,.312),(.058,.322),(.052,.315)],(1,.95,1),s.ch,BL);[box((.050,.012,.050),BL,(sg*.030,-.088,.276),(.55,sg*.5,0),s.ch,.005) for sg in(-1,1)]
        ap=pf([(.176,-.30),(.186,-.06),(.178,.04),(.172,.12),(.176,.20)],(1.,.83,1),s.sp,AP,seg=60);ap2=pf([(.262,-.62),(.236,-.40),(.214,-.12),(.196,.02)],(1.,.84,1),s.hip,AP,seg=60)
        for o,lim in((ap,.095),(ap2,.15)):
            bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.delete(bm,geom=[q for q in bm.verts if q.co.y>-.02 or abs(q.co.x)>lim],context='VERTS');bm.to_mesh(o.data);bm.free()
        tube([(.188*cos(a),.157*sin(a),.035) for a in np.linspace(0,2*pi,41)[:-1]],.008,AP,s.sp,True);[tube([(sg*.085,-.142,.0),(sg*.082,-.147,.10),(sg*.068,-.118,.24),(sg*.055,-.05,.305)],.009,AP,s.ch) for sg in(-1,1)]
        bt=v(mat('mbtn',(.85,.80,.95),.3),.85);[ball(.008,bt,(.0,-.148+.002*k,.02+.05*k),s.ch,(1,.5,1),12) for k in range(0)]
        s.nk=empty((0,0,.305),s.ch);s.hd=empty((0,0,.055),s.nk);s.hd.scale=(1.13,)*3;h=s.hd;hr=v(mat('mhair',(.80,.76,.92),.5,bump=(55,.8,.003),sheen=.4),.86);dk=v(mat('mlash',(.10,.06,.16),.5),.9)
        def fn(p):
            x=np.abs(p[:,0]);q=np.stack([x,p[:,1],p[:,2]],1);d=ell(p,(0,.016,.148),(.084,.098,.092));d=smin(d,ell(p,(0,-.022,.066),(.062,.062,.062)),.045);d=smin(d,ell(q,(.041,-.050,.070),(.026,.027,.027)),.022);d=smin(d,ell(p,(0,-.068,.022),(.021,.019,.016)),.022);d=smin(d,cap(p,(0,.022,-.10),(0,.016,.05),.037,.039),.028)
            d=smax(d,-ell(q,(.035,-.088,.120),(.026,.018,.020)),.012);d=smin(d,cap(p,(0,-.082,.124),(0,-.110,.088),.0070,.0120),.014);d=smin(d,ell(q,(.0105,-.097,.083),(.0075,.010,.0070)),.008);d=smin(d,ell(q,(.086,.012,.104),(.010,.022,.031)),.008)
            d=smax(d,-cap(q,(.022,-.100,.084),(.037,-.086,.046),.0028,.0022),.006);d=smax(d,-cap(q,(.022,-.099,.0930),(.050,-.083,.0935),.0020,.0016),.005);return smax(d,-ell(q,(.096,.004,.106),(.007,.012,.018)),.005)
        s.f=Face(h,fn,sk,dk,v(irism('miris',(.42,.20,.75),(.20,.08,.45),(.90,.88,.96)),.93),hr,v(mat('mlip',(.60,.34,.66),.45),.85),RE=.0250,ez=.119,mw=.0215,bt=.72,see=lambda m:v(m,.92),lidm=sk,lash=.8);s.f.BZ=.1555
        sdf(lambda p:np.maximum(ell(p,(0,.022,.152),(.0905,.1035,.0995)),np.maximum(-(p[:,2]-.186+.95*np.clip(p[:,1]+.060,0,.145)),-(p[:,1]+.078)))+.0011*np.sin(np.arctan2(p[:,0],p[:,2]-.10)*46),(-.12,-.13,.02),(.12,.15,.28),.003,hr,h);bn=sdf(lambda p:ell(p,(0,.075,.262),(.041,.039,.033))+.0022*np.sin(np.arctan2(p[:,2]-.262,p[:,0])*3+np.linalg.norm(p-V3(0,.075,.262),axis=1)*520),(-.05,.03,.22),(.05,.12,.30),.0025,hr,h)
        tube([(.030*cos(a),.066+.028*sin(a),.240+.006*sin(a)) for a in np.linspace(0,2*pi,30)[:-1]],.006,hr,h,True);tube([(-.065,.045,.275),(.065,.105,.250)],.0022,v(mat('pin',(.30,.20,.10),.4),.95),h)
        r=np.random.default_rng(5);P=[];W=[]
        for k in range(9):a=r.uniform(-1,1);P.append([(a*.06+r.normal(0,.004)*i,-.072+.010*i+.02*abs(a),.190+.008*i+.004*sin(i*1.3+k)) for i in range(5)]);W.append([.0011*(1-i/6) for i in range(5)])
        lock(P,W,hr,h,1)
        gm=v(mat('grim',(.50,.34,.14),.25,1.),.97);s.gls=empty((0,0,0),h);yy=-.1005
        for sg in(-1,1):tube([(sg*.0355+.0285*cos(a),yy-.0015+.20*(abs(sg*.0355+.0285*cos(a))-.03)*(abs(sg*.0355+.0285*cos(a))>.03),.1115+.0265*sin(a)) for a in np.linspace(0,2*pi,41)[:-1]],.0017,gm,s.gls,True);tube([(sg*.0640,-.094,.116),(sg*.088,-.040,.120),(sg*.096,.012,.124)],.0015,gm,s.gls);lock([[(sg*(.096-.004*sin(pi*u)),.012+.055*u,.122-.125*sin(pi*u*.5)**1.2+.02*u*u) for u in np.linspace(0,1,16)]],[[.0011+.0009*(i%2) for i in range(16)]],gm,s.gls)
        tube([(x,yy-.0045-.0012*(1-(x/.008)**2),.1165+.0035*(1-(x/.008)**2)) for x in np.linspace(-.0085,.0085,9)],.0017,gm,s.gls)
        s.arm=[];s.leg=[];gh=v(skin('ghost',(.70,.60,.92)),.10)
        up=[(0,-.04),(.052,-.035),(.064,0),(.060,.06),(.058,.11),(.056,.16),(.054,.21),(.050,.27),(0,.285)];fo=[(0,-.03),(.048,-.025),(.052,.01),(.049,.06),(.046,.10),(.044,.15),(.043,.19),(.047,.205),(.047,.225),(.040,.228),(0,.228)]
        for sg in(-1,1):
            U=lathe(up,CA,par=s.root,seg=28);F=lathe(fo,CA,par=s.root,seg=28);H=empty(par=s.root);ball(.036,sk,(0,0,.035),H,(.95,.55,1.15),18);fi=[]
            for k in range(4):m=gh if sg>0 and k in(2,3) else sk;q=empty(((k-1.5)*.0175*(-1 if 0 else 1),0,.066),H);cyl(.0090,.040,m,par=q,seg=10,b=.5);j=empty((0,0,.036),q);cyl(.0082,.036,m,par=j,seg=10,b=.6);ball(.0100,m,(0,0,0),j,seg=10);fi.append((q,j))
            th=empty((-sg*.030,-.010,.025),H);cyl(.0105,.052,sk,par=th,seg=10,b=.5);th.rotation_euler=(-.3,-sg*.7,0);s.arm.append((sg,U,F,H,fi));ball(.0660,CA,(0,0,.006),U,(1,1,1),26);ball(.0535,CA,(0,0,0),F,(1,1,1),22)
        s.ln=glow((0,0,0),0);sh=v(mat('mshoe',(.10,.06,.14),.4),.8);s.shoe=[box((.085,.24,.075),sh,(sg*.09,-.05,-.885),par=s.hip,bev=.03,seg=4) for sg in(-1,1)]
