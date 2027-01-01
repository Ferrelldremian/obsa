import bpy,bmesh,numpy as np,math,json,os,sys
from mathutils import Vector,Matrix,Euler
rad=math.radians
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(b-a))))
V3=lambda *a:np.array(a,float)
def unit(v):return v/np.linalg.norm(v)
class NT:
    def __init__(s,t):s.t=t
    def __call__(s,ty,ins={},**a):
        o=s.t.nodes.new(ty)
        for k,v in a.items():setattr(o,k,v)
        for k,v in ins.items():
            i=o.inputs[k]
            if hasattr(v,'is_output'):s.t.links.new(v,i)
            else:i.default_value=(tuple(v)+(1,)) if i.type=='RGBA' and len(v)==3 else v
        return o
    def m(s,op,a,b=0.):
        return s('ShaderNodeMath',{0:a,1:b},operation=op).outputs[0]
    def mix(s,f,a,b):
        o=s.t.nodes.new('ShaderNodeMix');o.data_type='RGBA'
        for i,v in((0,f),(6,a),(7,b)):
            if hasattr(v,'is_output'):s.t.links.new(v,o.inputs[i])
            else:o.inputs[i].default_value=v if i==0 else tuple(v)+(1,)
        return o.outputs[2]
    def ramp(s,f,a,b,c=0.,d=1.):
        o=s('ShaderNodeMapRange',{1:a,2:b,3:c,4:d},interpolation_type='SMOOTHSTEP');s.t.links.new(f,o.inputs[0]);return o.outputs[0]
    def noise(s,v,sc,det=5.,ro=.6,w=0.):return s('ShaderNodeTexNoise',{'Vector':v,'Scale':sc,'Detail':det,'Roughness':ro,'Distortion':w}).outputs[0]
    def bump(s,h,st,d,n=None):
        b=s('ShaderNodeBump',{'Strength':st,'Distance':d,'Height':h})
        if n:s.t.links.new(n,b.inputs['Normal'])
        return b.outputs[0]
    def obj(s):return s('ShaderNodeTexCoord').outputs['Object']
    def out(s,sh):s.t.links.new(sh.outputs[0],s('ShaderNodeOutputMaterial').inputs[0])
P='ShaderNodeBsdfPrincipled'
def mat(n):
    m=bpy.data.materials.new(n);m.use_nodes=True;m.node_tree.nodes.clear();return m,NT(m.node_tree)
def plain(n,col,r=.6,me=0.,bump=(60,.3,.002),**k):
    M,t=mat(n);v=t.obj();a=t.noise(v,bump[0]*.15);c=t.mix(t.ramp(a,.3,.7),[x*.6 for x in col],col);t.out(t(P,{'Base Color':c,'Roughness':r,'Metallic':me,'Normal':t.bump(t.noise(v,bump[0]),bump[1],bump[2])}|{a.replace('_',' '):b for a,b in k.items()}));return M
def glow(n,col,s):
    M,t=mat(n);t.out(t('ShaderNodeEmission',{0:col,1:s}));M.cycles.emission_sampling='NONE';return M
def rusty(n,col,rust=(.17,.055,.02),wear=.5,r=.4,sc=1.,me=.6):
    M,t=mat(n);v=t.obj();a=t.noise(v,3.5*sc,8.,.68);b=t.noise(v,26*sc,6.,.7);st=t.noise(t('ShaderNodeMapping',{'Vector':v,'Scale':(6*sc,6*sc,.6*sc)}).outputs[0],2.,5.)
    f=t.ramp(t.m('ADD',t.m('MULTIPLY',a,.6),t.m('MULTIPLY',st,.4)),.60-.2*wear,.66-.12*wear);c=t.mix(t.ramp(b,.3,.7),[x*.65 for x in col],col);c=t.mix(f,c,t.mix(b,rust,[min(1,x*2.3) for x in rust]));c=t.mix(t.m('MULTIPLY',t.ramp(st,.45,.65),.5),c,(.02,.016,.013))
    t.out(t(P,{'Base Color':c,'Metallic':t.m('MULTIPLY',t.m('SUBTRACT',1.,f),me),'Roughness':t.m('ADD',t.m('MULTIPLY',f,.35),t.m('ADD',r-.1,t.m('MULTIPLY',b,.25))),'Normal':t.bump(t.m('ADD',b,t.m('MULTIPLY',f,.6)),.4,.006/sc)}));return M
def link(o):bpy.context.collection.objects.link(o);return o
def mesh(n,V,F,m=None,smooth=True):
    q=bpy.data.meshes.new(n);q.from_pydata([tuple(map(float,v)) for v in V],[],[tuple(int(i) for i in f) for f in F]);o=link(bpy.data.objects.new(n,q))
    if smooth:q.polygons.foreach_set('use_smooth',[True]*len(q.polygons))
    if m:q.materials.append(m)
    return o
def frombm(n,bm,m,smooth=False):
    q=bpy.data.meshes.new(n);bm.to_mesh(q);bm.free();o=link(bpy.data.objects.new(n,q));q.materials.append(m)
    if smooth:
        for p in q.polygons:p.use_smooth=len(p.vertices)<5
    return o
def box(loc,dim,m,rot=(0,0,0),bev=.01,n='box'):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts:v.co=Vector((v.co.x*dim[0],v.co.y*dim[1],v.co.z*dim[2]))
    if bev:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(bev,min(dim)*.3),segments=2,affect='EDGES')
    o=frombm(n,bm,m);o.location=loc;o.rotation_euler=rot;return o
def cyl(loc,r,h,m,rot=(0,0,0),seg=28,r2=None,n='cyl',bev=.06):
    bm=bmesh.new();bmesh.ops.create_cone(bm,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h,cap_ends=True)
    if bev:bmesh.ops.bevel(bm,geom=[e for e in bm.edges if len(e.link_faces)==2 and any(len(f.verts)>4 for f in e.link_faces)],offset=min(r,h)*bev,segments=2,affect='EDGES')
    o=frombm(n,bm,m,True);o.location=loc;o.rotation_euler=rot;return o
def ball(loc,r,m,n='ball',seg=32):
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=1.);o=frombm(n,bm,m,True);o.location=loc;o.scale=(r,)*3 if np.ndim(r)==0 else r;return o
def tube(pts,r,m,cyc=False,n='tube'):
    c=bpy.data.curves.new(n,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3;s=c.splines.new('POLY');s.points.add(len(pts)-1)
    for i,p in enumerate(pts):s.points[i].co=(*map(float,p),1)
    s.use_cyclic_u=cyc;s.use_smooth=True;o=link(bpy.data.objects.new(n,c));c.materials.append(m);return o
def lathe(pf,m,seg=40,n='lathe',cap=True):
    V=[(r*math.cos(i/seg*2*math.pi),r*math.sin(i/seg*2*math.pi),z) for r,z in pf for i in range(seg)];F=[(j*seg+i,j*seg+(i+1)%seg,(j+1)*seg+(i+1)%seg,(j+1)*seg+i) for j in range(len(pf)-1) for i in range(seg)]
    return mesh(n,V,F,m)
def dup(o,M):c=link(bpy.data.objects.new(o.name,o.data));c.matrix_world=M;return c
def group(objs,n='g'):
    e=link(bpy.data.objects.new(n,None))
    for o in objs:o.parent=e
    return e
def TRS(t,e=(0,0,0),s=1.):return Matrix.Translation(Vector(t))@Euler(e,'XYZ').to_matrix().to_4x4()@(Matrix.Scale(s,4) if np.ndim(s)==0 else Matrix.Diagonal((*s,1)))
def along(a,b,hint=(0,1,0)):
    "a frame at a whose z axis points to b"
    a,b=V3(*a),V3(*b);z=unit(b-a);h=V3(*hint);x=np.cross(h,z);x=unit(x) if np.linalg.norm(x)>1e-4 else unit(np.cross((1,0,0),z));y=np.cross(z,x);M=np.eye(4);M[:3,0],M[:3,1],M[:3,2],M[:3,3]=x,y,z,a;return Matrix(M.tolist())
def cap(p,a,b,ra,rb):
    a,b=V3(*a),V3(*b);ab=b-a;t=np.clip(((p-a)@ab)/(ab@ab),0,1);return np.linalg.norm(p-(a+t[:,None]*ab),axis=1)-(ra+(rb-ra)*t)
def ell(p,c,r):q=(p-V3(*c))/V3(*r);return (np.linalg.norm(q,axis=1)-1)*min(r)
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def sdfmesh(f,lo,hi,g,m,n='sdf'):
    from skimage.measure import marching_cubes
    lo,hi=V3(*lo),V3(*hi);k=((hi-lo)/g).astype(int)+1;G=np.stack(np.meshgrid(*[lo[i]+g*np.arange(k[i]) for i in range(3)],indexing='ij'),-1).reshape(-1,3);D=f(G).reshape(k);X,F,_,_=marching_cubes(D,0,spacing=(g,)*3);return mesh(n,X+lo,F[:,::-1],m)
def area(loc,at,e,col,sz=1.):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.color=col;l.size=sz;o=link(bpy.data.objects.new('a',l));o.location=loc;o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def point(loc,e,col,sz=.1):
    l=bpy.data.lights.new('p','POINT');l.energy=e;l.color=col;l.shadow_soft_size=sz;o=link(bpy.data.objects.new('p',l));o.location=loc;return o
