# Makes the skull of Live Wire's X-ray: shapes in centimetres, melted together, turned into a mesh. x right, y up, z to the front, 0 is between the ears.
# pip install scikit-image fast-simplification scipy; python3 tools/livewire/skull.py -> games/livewire/skull.bin
import numpy as np, struct, os
from skimage.measure import marching_cubes
import fast_simplification as fs
S=.17; ax=np.arange(-8.8,8.8,S); ay=np.arange(-11,14,S); az=np.arange(-12.2,11.4,S); X,Y,Z=[a.astype(np.float32) for a in np.meshgrid(ax,ay,az,indexing="ij")]; A=np.abs(X)
def ell(cx,cy,cz,rx,ry,rz,x=None,rot=0):
    x=A if x is None else x; u,v,w=x-cx,Y-cy,Z-cz
    if rot: c,s=np.cos(rot),np.sin(rot); u,v=u*c+v*s,-u*s+v*c
    k0=np.sqrt((u/rx)**2+(v/ry)**2+(w/rz)**2); k1=np.sqrt((u/rx**2)**2+(v/ry**2)**2+(w/rz**2)**2)+1e-6; return k0*(k0-1)/k1
def cap(a,b,ra,rb,x=None):
    x=A if x is None else x; a=np.array(a,float); b=np.array(b,float); d=b-a; t=np.clip(((x-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/(d@d),0,1); return np.sqrt((x-a[0]-t*d[0])**2+(Y-a[1]-t*d[1])**2+(Z-a[2]-t*d[2])**2)-(ra+(rb-ra)*t)
def U(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def D(a,b,k): return -U(-a,b,k)
# the brain case, hollow, narrower at the temples
c=ell(0,5.0,-1.6,6.75,7.4,9.2); c=U(c,ell(0,4.6,3.6,5.9,5.7,5.0),1.6); c=U(c,ell(0,.9,-6.2,5.4,3.9,4.2),1.4); c=D(c,ell(7.9,1.3,4.6,1.9,3.0,3.0),1.0); inner=ell(0,5.0,-1.6,6.2,6.85,8.65); inner=U(inner,ell(0,4.8,3.2,5.3,5.1,4.6),1.6)
def ridge(R,z0,y,r):
    a=np.linspace(0,1.75,8); p=[(R[0]*np.sin(q),y,z0+R[1]*np.cos(q)) for q in a]; return np.minimum.reduce([cap(p[i],p[i+1],r,r) for i in range(7)])
# forehead, brow, cheeks, upper jaw
f=U(ell(0,-1.4,4.6,3.7,4.0,3.7),ell(2.9,4.35,7.3,2.6,.95,1.5,rot=-.12),.9); f=U(f,ell(0,3.4,8.2,1.3,1.8,1.0),.7); f=U(f,cap((0,3.2,8.6),(0,1.3,9.5),.62,.42),.5); f=U(f,ell(4.6,-.55,6.5,1.25,1.25,1.0),1.1); f=U(f,cap((5.2,.6,6.7),(5.4,3.7,6.6),.55,.6),.6); f=U(f,ell(0,-3.2,6.0,3.2,2.0,2.9),.8); f=U(f,ridge((3.0,4.6),4.3,-4.0,.62),.55)
arch=np.minimum(cap((5.0,-.75,6.7),(6.9,-.55,4.2),.78,.5),cap((6.9,-.55,4.2),(7.05,-.1,.9),.5,.42)); s=U(c,f,1.1); s=U(s,arch,.35); s=U(s,cap((5.6,-1.0,-1.6),(5.2,-3.3,-1.3),1.1,.55),.8)
s=D(s,inner,.25); s=D(s,ell(3.25,2.35,8.6,2.0,1.72,3.9,rot=-.16),.45); s=D(s,cap((3.0,2.2,6.0),(1.5,1.8,2.5),1.2,.4),.4)
nose=np.minimum(ell(.62,-1.35,9.0,.78,1.55,3.0,rot=.18),ell(0,.1,9.2,.55,1.3,2.6)); s=D(s,nose,.3); s=np.minimum(s,cap((0,.4,7.6),(0,-2.6,8.0),.13,.13)); s=D(s,ell(0,-1.0,-1.2,3.0,2.2,3.2),.8)
# lower jaw
def jaw(p,q,ra,rb,hh): return np.minimum.reduce([cap((p[0],p[1]+o,p[2]),(q[0],q[1]+o*.8,q[2]),ra,rb) for o in (-hh,-hh/2,0,hh/2,hh)])
P=[(0,-8.35,8.0),(1.9,-8.3,7.5),(3.7,-7.8,5.2),(4.9,-7.05,2.6),(5.45,-6.0,.9)]; j=jaw(P[0],P[1],.78,.78,.62)
for a,b in zip(P[1:],P[2:]): j=U(j,jaw(a,b,.72,.62,.62),.35)
j=U(j,ell(0,-9.0,8.5,1.5,.85,.75),.6); ram=np.minimum(cap((5.45,-6.2,.9),(6.0,-1.2,.1),.72,.5),cap((5.35,-6.0,2.0),(5.65,-1.9,2.9),.62,.34)); j=U(j,ram,1.2); j=U(j,ell(6.05,-.95,.05,.8,.55,.55),.35)
j=U(j,ridge((2.8,4.35),4.15,-7.0,.6),.5)
# teeth: sixteen above, sixteen below, in a horseshoe
def tooth(up):
    o=np.full_like(X,9.); w=[.46,.40,.42,.41,.41,.55,.55]; acc=.0; R=(3.05,4.75) if up else (2.85,4.5); z0=4.35 if up else 4.2; ang=0
    for i,h in enumerate(w):
        per=np.sqrt((R[0]*np.cos(ang))**2+(R[1]*np.sin(ang))**2)+.3; ang+=h/per; x0,zc=R[0]*np.sin(ang),z0+R[1]*np.cos(ang); ty=np.arctan2(R[1]*np.sin(ang)*1.0,R[0]*np.cos(ang)); ang+=h/per
        u,wz=(A-x0),(Z-zc); c0,s0=np.cos(ty),np.sin(ty); a,b=u*c0-wz*s0,u*s0+wz*c0; hh=.78 if i<3 else .66; y0=(-4.75 if up else -6.35); t=.27 if i<3 else .42; q=np.sqrt(np.maximum(np.abs(a)-h+.24,0)**2+np.maximum(np.abs(Y-y0)-hh+.2,0)**2+np.maximum(np.abs(b)-t+.1,0)**2)-.17; o=np.minimum(o,q)
    return o
up,lo=tooth(1),tooth(0); s=np.minimum(U(s,up,.12),9); j=U(j,lo,.12)
def mesh(d,n):
    v,t,_,_=marching_cubes(d,0,spacing=(S,S,S)); v+=np.array([ax[0],ay[0],az[0]]); v,t=fs.simplify(v.astype(np.float32),t.astype(np.int32),target_count=n); return v,t
out=[]; 
for d,n in ((s,17000),(j,8000)): v,t=mesh(d,n); out.append((v,t)); print(len(v),"points",len(t),"triangles",v.min(0).round(1),v.max(0).round(1))
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),"../../games/livewire/skull.bin")
with open(p,"wb") as f:
    for v,t in out: f.write(struct.pack("<II",len(v),len(t))); f.write((v*2000).round().astype("<i2").tobytes()); f.write(b"\0"*((-f.tell())%4)); f.write(t.astype("<u2").tobytes()); f.write(b"\0"*((-f.tell())%4))
print(os.path.getsize(p))
