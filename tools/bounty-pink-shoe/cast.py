from kit import *
# ------------------------------------------------------------------ cloth and skin
def leather(n,col,r=.34):
    M,t=mat(n);v=t.obj();a=t.noise(v,7.,8.,.65);f=t.noise(v,60.,7.,.7);c=t.mix(t.ramp(a,.32,.7),[x*.35 for x in col],col);pt=t('ShaderNodeNewGeometry').outputs['Pointiness'];c=t.mix(t.m('MULTIPLY',t.ramp(t.m('ADD',pt,t.m('MULTIPLY',t.m('SUBTRACT',f,.5),.05)),.515,.57),.5),c,[min(1,x*1.6+.06) for x in col])
    wr=t.noise(t('ShaderNodeMapping',{'Vector':v,'Scale':(1,1,1.7)}).outputs[0],6.5,2.5,.5,.5);b=t.bump(t.ramp(wr,.35,.65),.30,.014);b=t.bump(t('ShaderNodeTexVoronoi',{'Vector':v,'Scale':380.},feature='DISTANCE_TO_EDGE').outputs[0],.35,.001,b);t.out(t(P,{'Base Color':c,'Roughness':t.m('ADD',r,t.m('MULTIPLY',f,.25)),'Normal':b,'Coat Weight':.15,'Coat Roughness':.3}));return M
def cloth(n,col,sc=1.,wr=1.):
    M,t=mat(n);v=t.obj();a=t.noise(v,6.,7.,.65);c=t.mix(t.ramp(a,.3,.7),[x*.5 for x in col],col);b=t.bump(t.noise(v,9.*sc,4.,.55,.8),.5*wr,.03);b=t.bump(t.noise(v,500.,2.),.35,.0012,b);t.out(t(P,{'Base Color':c,'Roughness':.9,'Sheen Weight':.25,'Normal':b}));return M
def limb(L,r0,r1,m,n='limb',wr=.0035,sd=0):
    "one sleeve or trouser leg, z from 0 to L, with soft rings where the cloth gathers"
    N,K=36,30;V=[];r=np.random.default_rng(sd);p=r.random(6)*6.28
    for j in range(K):
        u=j/(K-1);rr=r0+(r1-r0)*u;e=1. if .0<u<1. else .0
        for i in range(N):
            a=2*math.pi*i/N;w=wr*(math.sin(u*26+2.2*math.sin(a+p[0])+p[1])*(.35+.65*abs(2*u-1)**1.5)+.6*math.sin(3*a+u*9+p[2])*.6);q=(rr+w);V.append((math.cos(a)*q,math.sin(a)*q,u*L))
    F=[(j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i) for j in range(K-1) for i in range(N)]+[tuple(range(N))[::-1],tuple((K-1)*N+i for i in range(N))];return mesh(n,V,F,m)
def rball(r,m):
    o=ball((0,0,0),1.,m);o.data.transform(Matrix.Scale(r,4));return o
class Hand:
    "a glove: palm and five fingers made of soft pieces; local z = towards the fingers, x = across, y = palm side"
    def __init__(s,m,side):
        s.sd=side;s.p=[];s.palm=sdfmesh(lambda p:smin(ell(p,(0,0,.045),(.046,.021,.056)),smin(ell(p,(-.024*side,.007,.03),(.023,.020,.034)),ell(p,(0,0,.082),(.044,.0165,.018)),.02),.015),(-.07,-.04,-.03),(.07,.04,.12),.004,m,'palm');s.f=[]
        for k in range(5):
            R=(.0128,.0120,.0112) if k else (.0142,.0135,.0125);Ls=((.032,.027,.020),(.036,.023,.018),(.040,.025,.019),(.037,.024,.018),(.029,.019,.016))[k];s.f.append([(sdfmesh(lambda p,L=L,r=r:cap(p,(0,0,0),(0,0,L),r,r*.94),(-.016,-.016,-.016),(.016,.016,L+.016),.0032,m,'fing'),L) for L,r in zip(Ls,R)])
    def set(s,M,curl,spread=.06):
        "curl: thumb, index, middle, ring, little; 0 open .. 1 fist"
        s.palm.matrix_world=M
        for k in range(5):
            c=curl[k] if np.ndim(curl) else curl
            if k:x=(-.0315+.021*(k-1))*s.sd;A=M@TRS((x,0,.088-.004*abs(k-2.3)),(0,(k-2.5)*spread*s.sd,0));q=[(-c*1.25),(-c*1.55),(-c*1.1)]
            else:A=M@TRS((-.034*s.sd,.006,.022),(-.25-.5*c,-.75*s.sd+.35*c*s.sd,0));q=[-c*.25,-c*.6,-c*.7]
            for (o,L),a in zip(s.f[k],q):A=A@Matrix.Rotation(a,4,'X');o.matrix_world=A;A=A@Matrix.Translation((0,0,L))
def ik(a,b,l1,l2,pole):
    a,b,p=V3(*a),V3(*b),V3(*pole);d=b-a;L=min(np.linalg.norm(d),(l1+l2)*.995);n=unit(d);x=(l1*l1-l2*l2+L*L)/(2*L);y=math.sqrt(max(0,l1*l1-x*x));q=p-n*(p@n);return a+n*x+unit(q)*y,a+n*L
def boot(m,sole):
    f=lambda p:smin(cap(p,(0,-.02,.05),(0,-.02,.26),.050,.062),smin(cap(p*[1,1,1.2],(0,.02,.062),(0,.13,.05),.046,.042),cap(p*[1,1,1.2],(0,.12,.05),(0,.185,.046),.044,.036),.02),.035);a=sdfmesh(lambda p:np.maximum(f(p),-(p[:,2]-.02)),(-.1,-.12,0),(.1,.27,.29),.007,m,'boot');V=[];n=30
    for z in(-.0,.028):
        for i in range(n):an=2*math.pi*i/n;y=math.cos(an);V.append((math.sin(an)*(.050 if y>0 else .041),.065+.155*y,z))
    return [a,mesh('sole',V,[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],sole,False)]
class Person:
    "a clothed puppet: z up, faces +y in its own space"
    def __init__(s,H=1.76,jm=None,pm=None,bm=None,gm=None,sm=None,wide=1.):
        k=s.k=H/1.76;s.H=H;s.sh=V3(.185*wide,0,1.43)*k;s.ua,s.fa=.285*k,.255*k;s.th,s.ca=.43*k,.43*k;s.hip=V3(.088,0,.93)*k
        def tor(p):
            q=p/k;d=ell(q,(0,-.005,1.24),(.178*wide,.118,.25));d=smin(d,ell(q,(0,.0,1.02),(.168*wide,.118,.12)),.07);d=smin(d,cap(q,(-.165*wide,-.005,1.425),(.165*wide,-.005,1.425),.070,.070),.07);d=smin(d,cap(q,(0,0,1.44),(0,.0,1.50),.085,.070),.04)
            fold=.007*np.sin(q[:,2]*55+2.5*np.sin(q[:,0]*14+q[:,1]*9))*np.clip((1.16-q[:,2])*6,0,1)+.004*np.sin(q[:,2]*30+q[:,0]*22)+.004*np.sin(q[:,0]*40-q[:,2]*26);d=d+fold;return np.maximum(d,.93-q[:,2])*k
        s.tor=sdfmesh(tor,(-.32*k,-.2*k,.9*k),(.32*k,.2*k,1.60*k),.0085*k,jm,'torso')
        rib=[];
        for z,a,b,r in((.935,.165,.112,.016),(.96,.166,.114,.013)):rib.append(tube([(a*wide*k*math.cos(x),b*k*math.sin(x),z*k) for x in np.linspace(0,2*math.pi,48)[:-1]],r*k,sm or jm,True))
        col=[];V=[];n=44
        for j in range(7):
            u=j/6
            for i in range(n):a=rad(28)+(2*math.pi-rad(56))*i/(n-1);x=-(0);V.append(((.086+.020*u+.006*math.sin(a*5)*u)*math.sin(a)*k,(.004+(.080+.022*u)*math.cos(a))*k,(1.485+.070*u-.012*math.cos(a))*k))
        cl=mesh('collar',V,[(j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i) for j in range(6) for i in range(n-1)],jm);sd=cl.modifiers.new('s','SOLIDIFY');sd.thickness=.012;zp=[zipper(s.tor,k)]
        s.body=group([s.tor,cl]+rib+zp,'body');s.arm={}
        for sd_,x in(('l',-1),('r',1)):
            e=rball(.057*k,jm);s.arm[sd_]=(limb(s.ua,.071*k,.055*k,jm,sd=3+x),limb(s.fa*.93,.056*k,.046*k,jm,sd=5+x),e,tube([(.045*k*math.cos(a),.045*k*math.sin(a),s.fa*.93) for a in np.linspace(0,2*math.pi,30)[:-1]],.010*k,sm or jm,True),Hand(gm,x),rball(.079*k,jm))
        s.leg={}
        for sd_,x in(('l',-1),('r',1)):g=group(boot(bm[0],bm[1]),'boot');s.leg[sd_]=(limb(s.th,.083*k,.062*k,pm,wr=.003,sd=8+x),limb(s.ca*.94,.062*k,.056*k,pm,wr=.005,sd=9+x),ball((0,0,0),.063*k,pm),g)
        s.pel=ball((0,0,0),V3(.150*wide,.108,.10)*k,pm);s.head=None
    def pose(s,base,lean=0.,turn=0.,side=0.,drop=0.,head=(0,0,0),hands={},feet={},curl={},headup=0.,kp=(0,1,0),sink=0.):
        "base: matrix on the floor. hands/feet: targets in the person's own space (hand also: direction, palm)"
        k=s.k;hipc=V3(0,0,.95*k-drop);B=TRS(hipc,(-lean,side,turn));T=base@B@Matrix.Translation(-Vector((0,0,.95*k)));s.body.matrix_world=T;s.pel.matrix_world=base@TRS(hipc,(0,0,turn*.5))@Matrix.Diagonal((*(V3(.150,.108,.10)*k),1));W=lambda M,p:np.array(M@Vector(p))
        if s.head:s.head.matrix_world=T@Matrix.Translation((0,.012*k,(1.55+headup)*k))@Euler((head[0]+lean*.8,head[1],head[2]-turn*.0),'YXZ' if 0 else 'XYZ').to_matrix().to_4x4()
        iv=base.inverted()
        for sd,x in(('l',-1),('r',1)):
            a=W(iv@T,(x*s.sh[0],0,s.sh[2]));h=hands.get(sd,((x*.25,.06,.78*k),(0,.15,-1),(-x,0,0)));e,w=ik(a,h[0],s.ua,s.fa,(x*.55,-.75,-.55));U,Fo,E,Cu,Ha,S=s.arm[sd]
            U.matrix_world=base@along(a,e);Fo.matrix_world=base@along(e,w);Cu.matrix_world=base@along(e,w);E.matrix_world=base@TRS(e);S.matrix_world=base@TRS(a);Ha.set(base@along(w,V3(*w)+V3(*h[1]),h[2]),curl.get(sd,.35))
            a=W(iv@base@TRS(hipc,(0,0,turn*.5)),(x*s.hip[0],0,-.02));f=feet.get(sd,((x*.11,0,0),0,x*.16));an=V3(*f[0])+V3(0,0,.09*k);kn,an=ik(a,an,s.th,s.ca,(x*.1+kp[0]*x,kp[1],kp[2]));Th,Ca,K,Bo=s.leg[sd];Th.matrix_world=base@along(a,kn);Ca.matrix_world=base@along(kn,an);K.matrix_world=base@TRS(kn)@Matrix.Scale(.063*k,4);Bo.matrix_world=base@TRS(an-V3(0,0,.09*k))@Matrix.Translation((0,0,.09))@Euler((f[1],0,-f[2])).to_matrix().to_4x4()@Matrix.Translation((0,0,-.09))
_z=[None]
def zipper(o,k):
    from mathutils.bvhtree import BVHTree
    bv=BVHTree.FromObject(o,bpy.context.evaluated_depsgraph_get());p=[]
    for z in np.linspace(.955,1.47,30):
        h=bv.ray_cast(Vector((.012,.5,z*k)),Vector((0,-1,0)))
        if h[0]:p.append(tuple(h[0]+Vector((0,.002,0))))
    return tube(p,.0055*k,s_zip())
def s_zip():
    if not _z[0]:_z[0]=plain('zip',(.5,.5,.48),.3,1.)
    return _z[0]
def helmet():
    "Ten's helmet: red shell, black face, one glowing line"
    red,t=mat('hred');v=t.obj();a=t.noise(v,16.,8.,.7);b=t.noise(v,70.,6.,.75);x=t('ShaderNodeSeparateXYZ',{0:v}).outputs;st=t.m('LESS_THAN',t.m('ABSOLUTE',t.m('SUBTRACT',t.m('ABSOLUTE',x[0]),.034)),.007);c=t.mix(t.ramp(a,.3,.7),(.26,.008,.008),(.50,.016,.014));c=t.mix(st,c,(.012,.011,.012));sc=t.ramp(b,.64,.70);c=t.mix(sc,c,(.35,.32,.30));t.out(t(P,{'Base Color':c,'Roughness':t.m('ADD',.22,t.m('MULTIPLY',a,.25)),'Metallic':t.m('MULTIPLY',sc,.8),'Coat Weight':.7,'Coat Roughness':.08,'Normal':t.bump(b,.15,.001)}))
    bk=plain('hblk',(.014,.014,.016),.42,.2,(90,.3,.001));vis,t=mat('visor');t.out(t(P,{'Base Color':(.004,.004,.006),'Roughness':.06,'Specular IOR Level':.8,'Coat Weight':1.,'Coat Roughness':.02}));ln=glow('hline',(1.,.20,.10),9.)
    def sh(p):
        d=ell(p,(0,-.005,.075),(.128,.148,.142));d=smin(d,ell(p,(0,.060,-.005),(.088,.095,.080)),.06);d=smin(d,cap(p,(0,-.02,-.045),(0,-.02,.03),.108,.118),.05);return np.maximum(d,-.085-p[:,2])
    s=sdfmesh(sh,(-.18,-.2,-.12),(.18,.2,.26),.0055,red,'shell')
    # the face: a black piece let into the front, pushed out a little from the shell
    from mathutils.bvhtree import BVHTree
    bv=BVHTree.FromObject(s,bpy.context.evaluated_depsgraph_get())
    def onshell(ax,z,off):
        d=Vector((math.sin(ax),math.cos(ax),0));o=Vector((0,.0,z));h=bv.ray_cast(o+d*.5,-d);return (h[0]+d*off) if h[0] else o+d*.12
    def patch(f0,f1,az,off,m,n=60,k=18,nme='face'):
        V=[onshell((i/(n-1)*2-1)*az,f0(i/(n-1)*2-1)+(f1(i/(n-1)*2-1)-f0(i/(n-1)*2-1))*j/(k-1),off*min(1,min(j,k-1-j,i,n-1-i)/1.5)) for j in range(k) for i in range(n)];return mesh(nme,V,[(j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i) for j in range(k-1) for i in range(n-1)],m)
    v=patch(lambda u:.012+.018*u*u,lambda u:.118-.030*u*u,1.18,.004,vis);j=patch(lambda u:-.070+.045*abs(u)**1.5,lambda u:.004+.018*u*u,.95,.005,bk,nme='jaw')
    L=[onshell(a,.058+.010*abs(a)**1.3,.0062) for a in np.linspace(-.98,.98,40)];l=tube(L,.0030,ln);sl=[tube([onshell(a,z,.007) for a in np.linspace(-.22,.22,9)],.0022,plain('slot',(.002,.002,.002),.9)) for z in(-.040,-.030,-.020)]
    e=[cyl((x*.126,-.01,.045),.034,.018,bk,(0,math.pi/2,0)) for x in(1,-1)]+[cyl((x*.137,-.01,.045),.014,.008,plain('scr',(.4,.38,.35),.35,1.),(0,math.pi/2,0)) for x in(1,-1)]
    nk=cyl((0,-.01,-.095),.088,.09,plain('neck',(.015,.015,.016),.8))
    g=group([s,v,j,l,nk]+sl+e,'head');g['k']=1;return g
def ten():
    R=leather('jacket',(.42,.018,.014));bk=cloth('rib',(.018,.017,.018),4.,.4);p=Person(1.76,R,cloth('jean',(.035,.045,.075)),(leather('boot',(.045,.03,.022),.45),plain('sole',(.01,.01,.01),.8)),leather('glove',(.030,.022,.018),.42),bk);p.head=helmet();p.headoff=0
    b=[];b.append(tube([(-.16,-.100,1.385),(-.08,-.112,1.375),(0,-.115,1.372),(.08,-.112,1.375),(.16,-.100,1.385)],.004,bk))
    for o in b:o.parent=p.body
    return p
def rook():
    sh=cloth('rshirt',(.16,.17,.10));p=Person(1.86,sh,cloth('rtr',(.07,.055,.045)),(leather('rboot',(.10,.055,.03),.5),plain('rs',(.03,.03,.03),.8)),plain('rhand',(.55,.33,.24),.55,0.,(120,.2,.001),Subsurface_Weight=.3,Subsurface_Scale=.01),sh,.92)
    sk=plain('rskin',(.58,.35,.25),.5,0.,(90,.25,.001),Subsurface_Weight=.4,Subsurface_Scale=.01);org=cloth('cap',(.85,.24,.03),2.,.5);hm=plain('rhair',(.36,.20,.085),.7,0.,(40,1.,.01))
    hd=sdfmesh(lambda q:smin(smin(ell(q,(0,-.01,.09),(.080,.100,.110)),ell(q,(0,.035,.02),(.055,.062,.07)),.04),cap(q,(0,-.01,-.14),(0,0,.02),.055,.055),.03),(-.14,-.16,-.2),(.14,.16,.25),.006,sk,'rhead');ear=[ball((x*.086,-.012,.055),(.012,.024,.036),sk) for x in(1,-1)]
    hr=sdfmesh(lambda q:np.maximum(ell(q,(0,-.018,.085),(.092,.108,.108))+.006*np.sin(q[:,0]*160+4*np.sin(q[:,2]*50))*1.,np.maximum(q[:,1]-.045,-.0-q[:,2]+.0)),(-.14,-.16,-.06),(.14,.16,.25),.005,hm,'rhair');cp=sdfmesh(lambda q:np.maximum(ell(q,(0,-.012,.135),(.108,.128,.078)),.118-q[:,2]-.10*q[:,1]),(-.16,-.18,.06),(.16,.18,.24),.006,org,'cap');br=sdfmesh(lambda q:np.maximum(ell(q,(0,.085,.140),(.088,.105,.030)),np.abs(q[:,2]-.140+.15*q[:,1])-.005),(-.12,-.0,.08),(.12,.22,.18),.004,org,'brim')
    lens,t=mat('rlens');t.out(t(P,{'Base Color':(.03,.018,.008),'Roughness':.05,'Coat Weight':1.,'Coat Roughness':.01,'Metallic':.5}));bz=plain('rgog',(.25,.15,.06),.4,1.);gs=[]
    for x in(1,-1):
        q=Vector((x*.25,1,0)).to_track_quat('Z','Y').to_euler();c=V3(x*.037,.083,.062)
        for rr,dp,of,m_ in((.034,.030,0,bz),(.028,.006,.014,lens)):gs.append(cyl(tuple(c+V3(x*.25,1,0)*of),rr,dp,m_,q,36))
    gs.append(tube([(.090*math.sin(a),-.008+.100*math.cos(a),.064) for a in np.linspace(.75,2*math.pi-.75,40)],.007,bz));scf=cloth('rscarf',(.10,.22,.24),1.,.8)
    gs.append(sdfmesh(lambda q:np.maximum(smin(ell(q,(0,.030,.005),(.078,.080,.055)),cap(q,(0,-.01,-.10),(0,.01,-.03),.098,.080),.04)+.005*np.sin(q[:,2]*120+3*np.sin(q[:,0]*30)),q[:,2]-.040),(-.15,-.16,-.17),(.15,.16,.09),.005,scf,'scarf'))
    p.head=group([hd,hr,cp,br]+ear+gs,'rhead')
    bag=cloth('bag',(.80,.22,.03),1.2,.35);dk=plain('strap',(.05,.03,.02),.6);B=[box((0,-.335,1.17),(.46,.34,.56),bag,bev=.045),box((0,-.515,1.05),(.36,.045,.22),bag,bev=.02),box((0,-.33,1.455),(.48,.36,.05),bag,bev=.02)]+[box((x*.13,-.512,1.22),(.035,.012,.48),dk,bev=.004) for x in(1,-1)]+[tube([(x*.13,-.16,1.50),(x*.135,.02,1.545),(x*.145,.125,1.42),(x*.15,.13,1.20),(x*.17,-.02,1.03),(x*.15,-.17,1.0)],.014,dk) for x in(1,-1)]
    B.append(tube([(.235,-.28,1.46),(.27,-.22,1.52),(.235,-.17,1.44)],.006,dk));dk_=plain('duck',(.95,.62,.05),.4);B+=[ball((.160,.147,1.33),(.018,.010,.014),dk_),ball((.172,.150,1.348),.010,dk_)]
    for o in B:o.parent=p.body
    wh=plain('wheel',(.75,.72,.62),.5);mt=plain('wm',(.3,.3,.3),.35,1.)
    for sd in 'lr':
        for x in(-.035,.035):
            for y in(-.02,.15):
                c=cyl((x,y,-.034),.032,.022,wh,(0,math.pi/2,0),20);c.parent=p.leg[sd][3]
        c=box((0,.065,-.012),(.06,.24,.014),mt);c.parent=p.leg[sd][3]
    return p
class Fuse:
    "a brass bucket with worried eyes and a small lamp; stands .56 m, faces -y"
    def __init__(s):
        br=rusty('brass',(.62,.34,.10),(.10,.05,.025),.12,.34,3.,1.);dk=rusty('dbrass',(.30,.17,.07),(.08,.04,.02),.3,.45,4.,1.);st=plain('steel',(.33,.32,.30),.35,1.);bl=plain('blk',(.008,.008,.008),.5)
        # body, like a bucket; z from 0 (feet)
        pf=[(.0,.085),(.095,.085),(.112,.092),(.117,.11),(.150,.335),(.158,.345),(.158,.362),(.146,.368),(.10,.385),(.055,.392),(0,.392)];bd=lathe(pf,br,56);W=[]
        for z,r in((.115,.1195),(.235,.1385),(.335,.152)):W.append(tube([(r*math.cos(a),r*math.sin(a),z) for a in np.linspace(0,2*math.pi,60)[:-1]],.0055,dk,True))
        for z,r in((.125,.121),(.322,.1505)):
            for a in np.linspace(0,2*math.pi,15)[:-1]:W.append(ball((r*math.cos(a),r*math.sin(a),z),.0062,dk,seg=12))
        # the porthole and the lamp
        R=TRS((0,-.128,.215),(math.pi/2-.16,0,0));ho=[cyl((0,0,0),.060,.034,dk,bev=.15),cyl((0,0,.012),.049,.022,bl)]
        for a in np.linspace(0,2*math.pi,9)[:-1]:ho.append(ball((.054*math.cos(a),.054*math.sin(a),.018),.0052,st,seg=10))
        ho.append(tube([(.058*math.cos(a),.058*math.sin(a),.014) for a in np.linspace(0,2*math.pi,50)[:-1]],.0055,br,True))
        s.lampm,t=mat('lamp');s.lampm.cycles.emission_sampling='NONE';s.em=t('ShaderNodeEmission',{0:(1.,.62,.20),1:20.});t.out(s.em);ho.append(ball((0,0,.030),(.017,.017,.021),s.lampm,seg=20));ho.append(tube([(.010*math.cos(a*3),.010*math.sin(a*3),.018+a*.003) for a in np.linspace(0,6.28,40)],.0016,st))
        M,t=mat('pglow');M.cycles.emission_sampling='NONE';v=t.obj();d=t('ShaderNodeVectorMath',{0:v},operation='LENGTH').outputs['Value'];s.eg=t('ShaderNodeEmission',{0:(1.,.50,.12),1:1.});mx=t('ShaderNodeMixShader',{0:t.ramp(d,.05,.0,.0,.55)});t.t.links.new(t('ShaderNodeBsdfTransparent').outputs[0],mx.inputs[1]);t.t.links.new(s.eg.outputs[0],mx.inputs[2]);t.out(mx);g=cyl((0,0,.026),.048,.001,M,bev=0);ho.append(g)
        for a in(0,math.pi/2):ho.append(box((0,0,.046),(.100,.0045,.0045),dk,(0,0,a),.001))
        for o in ho:o.matrix_world=R@o.matrix_basis
        s.li=point((0,-.215,.225),5.,(1.,.55,.18),.03)
        s.body=group([bd,s.li]+W+ho,'fbody')
        # the head
        H=[sdfmesh(lambda p:np.maximum(ell(p,(0,0,.105),(.138,.118,.112)),-ell(p,(.085,-.02,.215),(.055,.06,.030)))+.0,(-.16,-.14,-.02),(.16,.14,.24),.0042,br,'fhead'),cyl((0,0,-.012),.045,.06,dk),tube([(.137*math.cos(a),.117*math.sin(a),.098) for a in np.linspace(0,2*math.pi,60)[:-1]],.0052,dk,True),tube([(-.05,.02,.21),(-.055,.02,.255),(-.03,.02,.285)],.0045,st),ball((-.028,.02,.290),.012,dk,seg=14)]
        for x in(1,-1):H+=[cyl((x*.137,0,.10),.030,.022,dk,(0,math.pi/2,0)),cyl((x*.151,0,.10),.012,.010,st,(0,math.pi/2,0))]
        H+=[tube([(x,-.101-.012*(1-(x/.034)**2),.040-.000*abs(x)) for x in np.linspace(-.034,.034,12)],.0026,bl)]
        s.eye=[]
        gl,t=mat('feye');gl.cycles.emission_sampling='NONE';v=t('ShaderNodeSeparateXYZ',{0:t.obj()}).outputs;r=t.m('SQRT',t.m('ADD',t.m('MULTIPLY',v[0],v[0]),t.m('MULTIPLY',v[2],v[2])));c=t.mix(t.ramp(r,.30,.34),(.0,.0,.0),(.10,.42,.50));c=t.mix(t.ramp(r,.60,.66),c,(.80,.76,.66));e=t.m('MULTIPLY',t.ramp(r,.66,.36),t.ramp(r,.28,.36));t.out(t(P,{'Base Color':c,'Roughness':.12,'Coat Weight':1.,'Coat Roughness':.02,'Emission Color':(.35,.85,.95),'Emission Strength':t.m('MULTIPLY',e,.9)}))
        for x in(1,-1):
            c=V3(x*.056,-.108,.122);H+=[cyl(tuple(c+[0,.010,0]),.047,.062,dk,(math.pi/2,0,0),bev=.1),tube([tuple(c+[.0445*math.cos(a),-.020,.0445*math.sin(a)]) for a in np.linspace(0,2*math.pi,40)[:-1]],.0055,br,True)]
            b=ball((0,0,0),.0375,gl,seg=36);L=[]
            for up in(1,-1):
                V=[];N,K=28,12
                for j in range(K):
                    for i in range(N):th=math.pi*i/(N-1);ph=math.pi/2*j/(K-1);V.append((.0412*math.cos(th),-.0412*math.sin(th)*math.cos(ph),.0412*math.sin(th)*math.sin(ph)*up))
                o=mesh('lid',V,[(j*N+i,j*N+i+1,(j+1)*N+i+1,(j+1)*N+i) for j in range(K-1) for i in range(N-1)],br);o.modifiers.new('s','SOLIDIFY').thickness=.0022;e_=tube([(.0418*math.cos(a),-.0418*math.sin(a),0) for a in np.linspace(0,math.pi,24)],.0021,dk);e_.parent=o;L.append(o)
            s.eye.append((x,c,b,L))
        s.head=group(H,'fhd');s.arms=[];s.am=(st,dk)
        for x in(1,-1):
            A=[limb(.13,.0105,.0105,st,wr=.0012),limb(.13,.0105,.0105,st,wr=.0012),ball((0,0,0),.0155,dk,seg=16),ball((0,0,0),.021,dk,seg=18)];hp=ball((0,0,0),.022,br,seg=18);fi=[sdfmesh(lambda p:cap(p,(0,0,0),(0,0,.030),.0072,.0062),(-.012,-.012,-.012),(.012,.012,.045),.0026,br,'ff') for _ in range(4)];s.arms.append((x,A,hp,fi))
        s.legs=[group([cyl((x*.055,0,.055),.020,.07,st),lathe([(0,0),(.040,0),(.044,.006),(.040,.020),(.022,.034),(0,.036)],dk,28)],'fl') for x in(1,-1)];[setattr(s.legs[i].children[1],'location',(x*.058,-.012,0)) for i,x in enumerate((1,-1))]
    def pose(s,M,head=(0,0,0),lid=(1.,1.),worry=.5,look=(0,0),hands=None,lamp=1.,low=.72,tilt=(0,0,0)):
        "lid: how open the left and right shutter are; worry: shutters go up in the middle; look: eyes right/up"
        B=M@TRS((0,0,.09),tilt)@Matrix.Translation((0,0,-.09));s.body.matrix_world=B;h=B@TRS((0,0,.405),(head[0],head[1],head[2]));s.head.matrix_world=h
        for (x,c,b,L),o in zip(s.eye,lid):
            b.matrix_world=h@TRS(c,(look[1],0,look[0]))@Matrix.Scale(.0375,4);r=x*worry*.42
            for k,l in enumerate(L):
                a=(o*1.05 if k==0 else -min(1,o)*low);l.matrix_world=h@TRS(c,(0,r if k==0 else r*.3,0))@Matrix.Rotation(-a,4,'X')
        s.em.inputs[1].default_value=26*lamp;s.eg.inputs[1].default_value=2.2*lamp;s.li.data.energy=3.2*lamp
        for i,(x,A,hp,fi) in enumerate(s.arms):
            a=V3(x*.150,-.005,.325);d=(V3(x*.20,-.03,.10),(0,0,-1),.25) if not hands or not hands[i] else hands[i];e,w=ik(a,d[0],.13,.13,(x*.8,.25,-.5))
            for o,p,q in((A[0],a,e),(A[1],e,w)):o.matrix_world=B@along(p,q)
            A[2].matrix_world=B@TRS(e)@Matrix.Scale(.0155,4);A[3].matrix_world=B@TRS(a)@Matrix.Scale(.021,4);H=B@along(w,w+V3(*d[1]),(0,-1,0));hp.matrix_world=H@TRS((0,0,.01))@Matrix.Scale(.022,4)
            for k,f in enumerate(fi):f.matrix_world=H@(TRS(((k-1)*.014,0,.026),(-d[2],0,(k-1)*.0))@Matrix.Rotation((k-1)*.22,4,'Y') if k<3 else TRS((-x*.018,-.004,.012),(-d[2]*.6,-x*.9,0)))
        for l in s.legs:l.matrix_world=M
