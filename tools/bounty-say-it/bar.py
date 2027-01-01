"The Last Glass from behind and in front of the counter. x runs along the counter, the guests sit at y < -1."
from people import *
CT=.98
def clear(n,c=(.80,.90,.95),e=None):
    M=mat(n,c,.05);t=M.node_tree;out=next(x for x in t.nodes if x.type=='OUTPUT_MATERIAL');lw=t.nodes.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.3;tr=t.nodes.new('ShaderNodeBsdfTransparent');tr.inputs[0].default_value=(*c,1);g=t.nodes.new('ShaderNodeBsdfGlossy');g.inputs['Roughness'].default_value=.05;mx=t.nodes.new('ShaderNodeMixShader');mr=t.nodes.new('ShaderNodeMapRange');mr.inputs[3].default_value=.06;mr.inputs[4].default_value=.80;t.links.new(lw.outputs['Facing'],mr.inputs[0]);t.links.new(mr.outputs[0],mx.inputs[0]);t.links.new(tr.outputs[0],mx.inputs[1]);t.links.new(g.outputs[0],mx.inputs[2]);L=mx
    if e:em=t.nodes.new('ShaderNodeEmission');em.inputs[0].default_value=(*e[0],1);em.inputs[1].default_value=e[1];ad=t.nodes.new('ShaderNodeAddShader');t.links.new(mx.outputs[0],ad.inputs[0]);t.links.new(em.outputs[0],ad.inputs[1]);L=ad
    t.links.new(L.outputs[0],out.inputs['Surface']);return M
def bottle(x,y,z,m,k,r):
    s=.9+r.random()*.25;pr=([(0,0),(.036,0),(.038,.01),(.038,.15),(.030,.18),(.013,.21),(.012,.26),(.016,.262),(.016,.275),(0,.276)],[(0,0),(.045,0),(.048,.01),(.046,.10),(.020,.135),(.015,.17),(.019,.172),(.018,.185),(0,.186)],[(0,0),(.028,0),(.030,.01),(.030,.20),(.011,.25),(.011,.30),(0,.302)])[k%3];lathe([(a,b*s) for a,b in pr],m,(x,y,z),seg=18)
def guest(x,y,yaw,coat,head,hair,kind=0,seat=.46):
    g=empty((x,y,seat));g.rotation_euler=(0,0,yaw);b=empty((0,0,0),g);lathe([(0,-.02),(.19,-.02),(.20,.05),(.175,.22),(.20,.40),(.15,.52),(.06,.57),(0,.575)],coat,(0,0,0),(0,0,0),b,28,(1.,.74,1) if kind!=1 else (1.35,.95,1.1));h=empty((0,-.02,.63 if kind!=1 else .70),b);ball(.060,head,(0,0,-.03),h,(1,1,1.6),16)
    if kind==0:ball(.112,head,(0,0,.10),h,(.92,1.02,1.12));ball(.118,hair,(0,.022,.125),h,(.98,1.0,1.02))
    elif kind==1:
        ball(.13,head,(0,-.02,.13),h,(1,1.15,.9));ball(.085,head,(0,-.17,.095),h,(.95,1.35,.62));[ball(.030,hair,(0,.10+.025*k,.24-.065*k),h,(.4,1,1.3),12) for k in range(4)];[ball(.024,glow((1,.75,.1),1.2),(sg*.085,-.10,.185),h,seg=12) for sg in(-1,1)]
    else:cyl(.10,.20,head,(0,0,.02),par=h);cyl(.115,.03,hair,(0,0,.20),par=h);[cyl(.032,.05,hair,(sg*.045,-.09,.13),(pi/2,0,0),h) for sg in(-1,1)];[ball(.022,glow((1,.7,.3),6),(sg*.045,-.145,.13),h,seg=12) for sg in(-1,1)]
    A=[]
    for sg in(-1,1):p=empty((sg*.20,0,.42),b);tube([(0,0,0),(sg*.07,-.06,-.20),(-sg*.03,-.27,-.15)],.050,coat,p);ball(.045,head,(-sg*.04,-.30,-.145),p,seg=14);A.append(p)
    tube([(.04,-.30,-.14),(-.01,-.36,-.10)],.006,ST,A[0]);return g,b,h,A
def bar():
    r=np.random.default_rng(3);wd=mat('wood1',(.17,.075,.032),.42,bump=(16,.45,.006),dirt=((.075,.032,.016),5.,.52),coat=.15);wk=mat('wood2',(.075,.034,.018),.5,bump=(14,.4,.006));wl=mat('wall',(.085,.040,.030),.85,bump=(7,.6,.02),dirt=((.045,.022,.018),2.2,.5));dr=mat('ship',(.13,.17,.17),.42,.55,bump=(20,.3,.004),dirt=((.19,.075,.03),4.5,.53));fl=mat('floor',(.060,.032,.020),.40,bump=(8,.4,.008),dirt=((.03,.016,.012),3.,.5),coat=.3)
    box((13,11,.1),fl,(0,-3,-.05),bev=0);[box((.012,11,.006),wk,(-6+k*.24,-3,.001),bev=0) for k in range(50)];box((13,.1,3.4),wl,(0,1.42,1.7),bev=0);box((.1,11,3.4),wl,(-5.2,-3,1.7),bev=0);box((13,.1,3.4),wl,(0,-7.2,1.7),bev=0);box((13,11,.1),mat('ceil',(.05,.028,.022),.9),(0,-3,3.15),bev=0)
    for y in(.9,-.6,-2.1,-3.6):box((13,.14,.16),wk,(0,y,3.02))
    for y,rr in((.45,.07),(.20,.045),(-1.2,.08),(-3.,.06)):tube([(-5.2,y,2.84),(5.,y,2.84)],rr,BR);[tube(ring(rr+.012,20),.012,BR2,None,True,(x,y,2.84),(0,pi/2,0)) for x in(-3,-1,1.1,3)]
    # the counter: a ship's door lying down, with its wheel and rivets on the front
    box((5.9,.66,.075),dr,(-.15,-.02,CT-.037),bev=.03,seg=4);tube([(-3.1,-.36,CT-.03),(2.8,-.36,CT-.03)],.020,BR);box((5.7,.42,.90),wk,(-.15,.02,.45))
    for k in range(10):box((.50,.03,.66),wd,(-2.7+k*.57,-.205,.47),bev=.012)
    for k in range(36):ball(.014,BR2,(-3.0+k*.163,-.335,CT+.002),seg=10);ball(.014,BR2,(-3.0+k*.163,.285,CT+.002),seg=10)
    tube([(-3,-.42,.18),(2.7,-.42,.18)],.022,BR);[tube([(x,-.42,.18),(x,-.20,.18)],.014,BR) for x in(-2.6,-.9,.8,2.4)]
    # behind it: a spotted mirror, shelves, bottles
    mi=mat('mirror',(.50,.47,.42),.10,1.,dirt=((.10,.07,.045),7.,.60));box((3.7,.02,1.05),mi,(-.95,1.36,1.72),bev=0)
    for a,b in(((3.84,.06,.07),(-.95,1.35,2.27)),((3.84,.06,.07),(-.95,1.35,1.17))):box(a,wd,b)
    for x in(-2.85,.95):box((.07,.06,1.1),wd,(x,1.35,1.72))
    box((3.9,.36,1.0),wk,(-.95,1.20,.50));box((4.0,.40,.045),wd,(-.95,1.19,1.02));cols=[(.030,.17,.055),(.26,.085,.010),(.022,.075,.20),(.23,.016,.016),(.26,.17,.03),(.055,.13,.05),(.05,.20,.19),(.16,.05,.012),(.30,.27,.20)];gm=[mat('bt',c,.07,coat=1.,em=c,es=.16) for c in cols]
    for z in(1.045,1.50,1.88):
        if z>1.1:box((3.6,.14,.025),wd,(-.95,1.29,z-.013))
        x=-2.68
        while x<.80:
            if r.random()>.14:bottle(x,1.28+r.uniform(-.02,.02),z,gm[int(r.integers(9))],int(r.integers(3)),r)
            x+=.095+r.random()*.05
    for k in range(7):g=lathe([(0,.006),(.030,.006),(.037,.105),(.034,.105),(.028,.0),(0,0)],ST,(-2.5+k*.11,.20,CT),seg=20) if 0 else None
    # the quiet end: one small shelf, two bowls
    box((.86,.20,.035),wd,(2.24,1.30,1.235));[box((.03,.16,.14),wd,(x,1.31,1.155),bev=.006) for x in(1.95,2.53)];bw=[(0,.006),(.036,.006),(.040,.0),(.046,.0),(.050,.010),(.078,.045),(.088,.078),(.084,.079),(.073,.046),(.040,.016),(0,.014)];bm_=[mat('b1',(.05,.16,.48),.15,coat=1.,bump=(30,.1,.002)),mat('b2',(.07,.34,.16),.15,coat=1.,bump=(30,.1,.002))]
    for x,m in((2.13,bm_[0]),(2.35,bm_[1])):lathe(bw,m,(x,1.285,1.2525),seg=44);tube([(.0865*cos(a),.0865*sin(a),.0785) for a in np.linspace(0,2*pi,49)[:-1]],.0022,mat('rim',(.55,.50,.42),.3),None,True,(x,1.285,1.2525))
    # the post with the pencil marks, and the kitchen door
    box((.17,.17,3.1),mat('post',(.34,.20,.10),.72,bump=(18,.6,.006),dirt=((.22,.12,.06),6.,.5)),(3.32,1.27,1.55),bev=.012);pk=mat('pencil',(.020,.018,.020),.7)
    for n_,z in((5,.56),(6,.66),(7,.75),(8,.85),(9,.95),(10,1.05),(11,1.13)):w=.085+.02*sin(n_*7.);tube([(3.262,1.1835,z),(3.262+w*.5,1.1832,z+.002),(3.262+w,1.1835,z+.0035*sin(n_))],.0020,pk);o=text(str(n_),.046,pk,(3.262+w*.5,1.1835,z+.032),(pi/2,.05*sin(n_*3),0),ext=.0006);o.data.font=HF()
    dw=mat('door',(.10,.17,.15),.55,bump=(14,.4,.006),dirt=((.05,.085,.075),5.,.5));box((.92,.06,2.10),dw,(4.02,1.38,1.05),bev=.012);[box((.07,.10,2.2),wd,(x,1.37,1.1)) for x in(3.52,4.52)];box((1.08,.10,.08),wd,(4.02,1.37,2.17));tube([(.13*cos(a),.13*sin(a),0) for a in np.linspace(0,2*pi,41)[:-1]],.018,BR,None,True,(4.02,1.345,1.62),(pi/2,0,0));cyl(.125,.012,glow((1.,.62,.28),1.3),(4.02,1.348,1.62),(pi/2,0,0),seg=36);ball(.032,BR2,(3.64,1.31,1.02));box((.60,.02,.16),BR,(4.02,1.345,.16),bev=.004)
    # right wall: the window, the rain and the pink sign over the street
    for y,d in((.55,1.75),(-5.7,3.0)):box((.1,d,3.4),wl,(4.9,y,1.7),bev=0)
    box((.1,3.9,.95),wl,(4.9,-2.25,.47),bev=0);box((.1,3.9,.75),wl,(4.9,-2.25,2.9),bev=0);box((.22,4.0,.05),wd,(4.82,-2.25,.96));[box((.07,.06,1.6),wk,(4.88,y,1.75)) for y in(-.32,-1.28,-2.25,-3.22,-4.2)];box((.05,3.9,.05),wk,(4.88,-2.25,1.95))
    nt=mat('night',(0,0,0),em=(.050,.035,.085),es=1.);box((.1,12,7),nt,(9.5,-2.5,2),bev=0);rs=np.random.default_rng(8);LC=[(1,.55,.20),(1,.20,.42),(.16,.62,1.),(1,.78,.35)]
    for k in range(70):box((.02,.10+rs.random()*.16,.12+rs.random()*.1),glow(LC[int(rs.integers(4))],1.5+rs.random()*3),(9.3,-7.5+rs.random()*10,-.5+rs.random()*5),bev=0)
    pn=glow((1,.16,.45),9);o=text('HOT BROTH',.62,pn,(7.5,-2.1,1.95),(pi/2,0,-pi/2),ext=.02);tube([(7.5,-3.9,1.52),(7.5,-.3,1.52)],.025,pn);rn_=mat('rain',(.6,.7,.85),.2,em=(.55,.60,.85),es=.5)
    for k in range(150):y,z=-4.1+rs.random()*3.8,.95+rs.random()*1.6;tube([(4.96,y,z),(4.96,y+.004,z-.04-rs.random()*.16)],.0022,rn_)
    # lamps with yellow shades
    sh=mat('shade',(.85,.55,.14),.7,em=(1,.60,.16),es=.85);bu=glow((1,.80,.45),18);LP=[(-2.1,-.05),(-.45,-.05),(1.15,-.05),(2.55,-.05),(-2.3,-2.3),(1.1,-2.5),(3.2,-3.2),(-1.0,-4.2)]
    for x,y in LP:lathe([(.05,.20),(.06,.19),(.19,.02),(.20,.0),(.196,.0),(.055,.18)],sh,(x,y,2.02),seg=36);ball(.045,bu,(x,y,2.07),seg=16);tube([(x,y,2.22),(x,y,3.1)],.006,IR);light((x,y,2.00),(x,y,0),30 if y>-1 else 26,(1,.70,.38),.16,'POINT')
    # tables and guests
    tt=empty();G=[];TB=[(-1.9,-2.35),(1.15,-2.45),(3.25,-3.1),(-.55,-4.2)];bw2=mat('b3',(.55,.50,.42),.3,coat=.6);so=mat('soup',(.45,.20,.05),.15)
    for x,y in TB:lathe([(0,.72),(.42,.72),(.43,.735),(.42,.75),(0,.75)],wd,(x,y,0),seg=40);cyl(.04,.72,IR,(x,y,0));cyl(.22,.03,IR,(x,y,0))
    wc=lambda c:wool('gc',c);hh=lambda c:mat('gh',c,.6,bump=(50,.6,.003));fa=lambda c:skin('gs',c)
    def sit(i,a,*k,**q):x,y=TB[i];X,Y=x+.62*cos(a),y+.62*sin(a);G.append(guest(X,Y,math.atan2(x-X,-(y-Y)),*k,**q));cyl(.17,.04,wk,(X,Y,.42));cyl(.03,.42,IR,(X,Y,0));lathe([(b,z*.8) for b,z in bw],bw2,(x+.24*cos(a),y+.24*sin(a),.75),seg=28);cyl(.062,.004,so,(x+.24*cos(a),y+.24*sin(a),.79),seg=24)
    sit(0,2.5,mat('rk',(.20,.10,.05),.6,.6,dirt=((.28,.10,.03),5.,.5)),mat('rk2',(.34,.20,.09),.4,.9),IR,kind=2);sit(0,-.5,wc((.10,.20,.28)),fa((.50,.30,.20)),hh((.16,.07,.03)),seat=.44)
    sit(1,.2,wc((.20,.18,.12)),mat('sk',(.16,.42,.20),.45,bump=(70,.7,.003)),mat('sk2',(.10,.25,.14),.5),kind=1);sit(2,2.2,wc((.34,.14,.07)),fa((.32,.18,.11)),hh((.02,.015,.015)));sit(2,-.6,wc((.10,.22,.16)),fa((.62,.40,.30)),hh((.30,.10,.04)));sit(3,1.2,wc((.14,.13,.20)),fa((.60,.40,.28)),hh((.35,.34,.33)))
    return G
_f=[None]
def HF():
    if not _f[0]:_f[0]=bpy.data.fonts.load(os.path.abspath('hand.ttf'))
    return _f[0]
