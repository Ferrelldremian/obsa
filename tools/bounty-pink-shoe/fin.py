"puts the pictures together: fills in the movement between them, light, grain, words, sound. python3 fin.py out.mp4 [shots]"
import os,sys,json,subprocess,glob,math
os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
from shots import *
OUT=sys.argv[1];ONLY=sys.argv[2].split(',') if len(sys.argv)>2 else None;W,H=1280,720
def load(p):
    import OpenEXR
    c=OpenEXR.File(p).channels();a=c['RGB'].pixels if 'RGB' in c else c['RGBA'].pixels[...,:3] if 'RGBA' in c else np.stack([c[k].pixels for k in 'RGB'],-1)
    return np.ascontiguousarray(np.nan_to_num(a.astype(np.float32)))
M1=np.array([[.842479062253094,.0784335999999992,.0792237451477643],[.0423282422610123,.878468636469772,.0791661274605434],[.0423756549057051,.0784336,.879142973793104]],np.float32);M2=np.array([[1.19687900512017,-.0980208811401368,-.0990297440797205],[-.0528968517574562,1.15190312990417,-.0989611768448433],[-.0529716355144438,-.0980434501171241,1.15107367264116]],np.float32)
def agx(x):
    x=np.maximum(x@M1.T,1e-10);x=np.clip((np.log2(x)+12.47393)/(4.026069+12.47393),0,1);x2=x*x;x4=x2*x2;x=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;return np.clip(x@M2.T,0,1)
def blur(a,s):
    h,w=a.shape[:2];k=max(1,int(s/3));b=cv2.resize(a,(w//k,h//k),interpolation=cv2.INTER_AREA);return cv2.resize(cv2.GaussianBlur(b,(0,0),s/k),(w,h))
DIS=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);DIS.setFinestScale(0)
g8=lambda a:cv2.cvtColor((np.clip(a/(1+a),0,1)**.6*255).astype(np.uint8),cv2.COLOR_RGB2GRAY)
def between(a,b,n):
    "n-1 pictures between two rendered ones, following the movement"
    ga,gb=g8(a),g8(b);h,w=ga.shape;Y,X=np.mgrid[0:h,0:w].astype(np.float32);f=cv2.GaussianBlur(DIS.calc(ga,gb,None),(0,0),1.5);g=cv2.GaussianBlur(DIS.calc(gb,ga,None),(0,0),1.5);o=[]
    for i in range(1,n):
        k=i/n;p=cv2.remap(a,X-f[...,0]*k,Y-f[...,1]*k,1,borderMode=1);q=cv2.remap(b,X-g[...,0]*(1-k),Y-g[...,1]*(1-k),1,borderMode=1);o.append(p*(1-k)+q*k)
    return o
def frames(i):
    s=TL[i];n=s['n'];J=json.load(open(f'fr/{i:02d}_{n}.json'));rg=J['rg'];P={f:load(f'fr/{i:02d}_{n}_{f:04d}.exr') for f,_ in J['F']};full=[f for f,c in J['F'] if c];pl={}
    st=lambda f:[c for a,b,c in s['seg'] if a<=f<b][0]
    for f in full:pl[st(f)]=P[f]
    h,w=next(iter(P.values())).shape[:2]
    if rg:
        x0,x1,y0,y1=int(rg[0]*w),int(rg[1]*w),int((1-rg[3])*h),int((1-rg[2])*h);m=np.zeros((h,w),np.float32);e=9;m[(y0+e if y0>1 else 0):(y1-e if y1<h-1 else h),(x0+e if x0>1 else 0):(x1-e if x1<w-1 else w)]=1;m=cv2.GaussianBlur(m,(0,0),3.)[...,None];m=np.clip((m-.02)/.96,0,1)
        for f in P:
            if f not in full:P[f]=pl[st(f)]*(1-m)+P[f]*m
    o={}
    for a,b,c in s['seg']:
        F=sorted(f for f in P if a<=f<b)
        if not F or n in('ext','out'):
            for f in range(a,b):o[f]=pl[c]
            continue
        for x,y in zip(F[:-1],F[1:]):
            o[x]=P[x]
            for k,z in enumerate(between(P[x],P[y],y-x)):o[x+1+k]=z
        for f in range(F[-1],b):o[f]=P[F[-1]]
    for k,(a,b,c) in enumerate(s['seg']):      # the tube flutters when it comes on, and dies away when it goes off
        if k:
            q=o[a-1]
            for j,z in enumerate((.50,.95,.55,1.) if c else (.45,.15)):
                if a+j<b:o[a+j]=q*(1-z)+o[a+j]*z if c else o[a+j]*(1-z)+q*z
    return [o[f] for f in range(s['N'])]
FB=lambda z,n='barlow':ImageFont.truetype(f'fonts/{n}.ttf',z)
def words(im,t,y,f,al,col=(255,246,236),tr=0,sh=.85):
    L=Image.new('L',(W,H),0);d=ImageDraw.Draw(L);w=sum(f.getlength(c)+tr for c in t)-tr;x=W/2-w/2
    if tr:
        for c in t:d.text((x,y),c,font=f,fill=255,anchor='ls');x+=f.getlength(c)+tr
    else:d.text((W/2,y),t,font=f,fill=255,anchor='ms')
    a=np.asarray(L).astype(np.float32)/255;s=np.clip(cv2.GaussianBlur(a,(0,0),5)*2.4,0,1)[...,None]*al*sh;a=a[...,None]*al;return im*(1-s)*(1-a)+np.array(col,np.float32)/255*a
SUB=[]
for s in TL:
    for i,x in s['E'].items():SUB.append((s['t']+x,s['t']+x+D(i)+.45,V[i]['t']))
SUB=[(a,min(b,SUB[k+1][0]-.04) if k+1<len(SUB) else b,t) for k,(a,b,t) in enumerate(SUB)]
rn=np.random.default_rng(5);RN=np.stack([rn.uniform(-60,W+60,420),rn.uniform(0,H,420),rn.uniform(.4,1,420)],1)
def rain(im,f):
    L=np.zeros((H,W),np.uint8)
    for x,y,k in RN:
        y=(y+f*46*k)%(H+80)-40;x=(x-f*3*k)%(W+80)-40;cv2.line(L,(int(x),int(y)),(int(x-2.4*k),int(y+34*k)),int(58*k),1,cv2.LINE_AA)
    return im+cv2.GaussianBlur(L,(0,0),.7).astype(np.float32)[...,None]/255*np.array([.75,.82,1.],np.float32)*(.35+im.mean()*2)
yy,xx=np.mgrid[-1:1:H*1j,-1:1:W*1j];VG=(1-.34*np.clip(np.hypot(xx*.8,yy*.8)-.35,0,1)**1.5)[...,None].astype(np.float32);GR=[cv2.GaussianBlur(np.random.default_rng(k).normal(0,1,(H,W)).astype(np.float32),(0,0),.75)[...,None] for k in range(7)]
PUSH=dict(ext=.05,out=-.05,climb=.03,bread=.02,quiet=.05,paper=.05,bun=.045,shake=.03)
def finish(a,i,f):
    s=TL[i];n=s['n'];t=s['t']+f/24;u=f/s['N'];p=PUSH.get(n,.035);z=1+(p*(u*u*(3-2*u)) if p>0 else -p*(1-u*u*(3-2*u)))
    if n not in('ext','out'):z+=0.
    h,w=a.shape[:2];k=W/w*z;cy=.5;Mx=np.float32([[k,0,W/2-w/2*k],[0,k,H/2-h/2*k]]);a=np.expm1(cv2.warpAffine(np.log1p(np.maximum(a,0)),Mx,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE));a=np.maximum(a,0)
    b=np.maximum(a-.9,0);b=b/(1+.25*b);a=a+blur(b,7)*.16+blur(b,26)*.14+blur(b,80)*.10
    o=agx(a*1.22);l=(o@np.array([.3,.59,.11],np.float32))[...,None];o=l+(o-l)*1.16;o=o+.16*(o-.45)*(1-np.abs(2*np.clip(o,0,1)-1))*1.5
    if n in('ext','out'):o=rain(o,f)
    o=o+.55*(o-cv2.GaussianBlur(o,(0,0),1.3));o=o*VG+GR[(i*3+f)%7]*.011*(1.15-l)
    if n=='ext':
        q=min(1,max(0,(f-34)/18))*min(1,max(0,(s['N']-8-f)/14));o=words(o,'BOUNTY BELOW',H*.865,FB(24),q,(255,196,150),9);o=words(o,'The Pink Shoe',H*.945,FB(56,'anton'),q,tr=2);o=o*min(1,(f+1)/24)
    if n=='out':
        q=min(1,max(0,(f-122)/18));o=words(o,'NEXT',H*.80,FB(24),q,(255,196,150),9);o=words(o,'The dark pipe',H*.88,FB(54,'anton'),q,tr=2);q=min(1,max(0,(s['N']-1-f)/22));o=o*q
        c=min(1,max(0,(f-4)/14))*min(1,max(0,(104-f)/12));o=words(o,'Animation by code. Voices by AI (Kokoro).',H*.935,FB(21),c,(200,190,196))
    for x,y,w_ in SUB:
        if x<=t<y:o=words(o,w_,H*.925,FB(36),min(1,(t-x)/.10+.2)*min(1,(y-t)/.12+.1))
    return (np.clip(o,0,1)*255+.5).astype(np.uint8)
if __name__=='__main__':
    idx=[i for i,s in enumerate(TL) if not ONLY or s['n'] in ONLY];a0=TL[idx[0]]['t'];cmd=['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','24','-i','-']+(['-i','mix.wav'] if not ONLY else ['-f','lavfi','-t',str(sum(TL[i]['d'] for i in idx)),'-i','anullsrc=r=48000:cl=stereo'])+['-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-af','loudnorm=I=-16:TP=-1.2:LRA=12','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',OUT];p=subprocess.Popen(cmd,stdin=subprocess.PIPE);c=0
    for i in idx:
        for f,a in enumerate(frames(i)):p.stdin.write(np.ascontiguousarray(finish(a,i,f)).tobytes());c+=1
        print(TL[i]['n'],c,flush=True)
    p.stdin.close();print('pictures',c,'ffmpeg',p.wait())
