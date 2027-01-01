import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import butter,sosfilt,resample_poly
K=Kokoro('../dl/kokoro-v1.0.onnx','../dl/voices-v1.0.bin')
V=dict(ten=('am_liam',.82,'en-us'),rook=('am_puck',.77,'en-us'),fuse=('bm_fable',.74,'en-gb'))
L=[('n1','ten',"This is Rook. I've known him since we were four.",.98),('n2','ten',"He bit me. It went on from there.",.98),
('a1','rook',"I've been looking for you on nine levels.",1),('a2','rook',"You've got a bucket.",.95),('a3','ten',"He's called Fuse.",.95),('a4','fuse',"How do you do.",.95),
('b1','rook',"So. Where are we going?",.97),('b2','ten',"Up.",.9),('b3','rook',"That's not a plan. That's a direction.",1),
('c1','fuse',"There's a lift that goes all the way.",1),('c2','fuse',"I did her bearings every spring.",.97),('c3','rook',"Where does she start?",.97),('c4','fuse',"In the floor of the Chrome Palace.",.93),('c5','ten',"Of course she does.",.9),
('d1','ten',"Is that how you used to get in?",.95),('d2','fuse',"Yes.",.85),
('e1','ten',"I'll go.",.92),('e2','ten',"We don't make anyone go in the pipe who doesn't want to.",.90),('e3','fuse',"You won't know which handle.",.95),('e4','fuse',"It has to be me. Doesn't it?",.88),
('f1','ten',"What if somebody went with you?",.95),('f2','ten',"All the way. And didn't let go.",.9),('f3','fuse',"Would you mind if I screamed?",.9),('f4','ten',"I'd be disappointed if you didn't.",.95)]
SR=24000;bt=lambda k,f,b:butter(k,f,b,fs=SR,output='sos');J={}
for n,who,t,k in L:
    v,s,lang=V[who];x,r=K.create(t,voice=v,speed=s*k,lang=lang);x=np.asarray(x,np.float32).ravel()
    i=np.where(np.abs(x)>.012)[0];x=x[max(0,i[0]-300):i[-1]+1500]
    if who=='fuse':
        x=resample_poly(x,20,26).astype(np.float32);d=int(.0042*SR);y=x.copy();y[d:]+=.25*x[:-d];x=sosfilt(bt(2,210,'high'),y);x=x+.30*sosfilt(bt(2,[1500,2600],'band'),x)
    elif who=='ten':
        x=sosfilt(bt(1,70,'high'),x);x=x+.25*sosfilt(bt(1,[110,260],'band'),x)
        if not n.startswith('n'):x=.55*x+.6*sosfilt(bt(2,2600,'low'),x)
    else:x=.75*x+.3*sosfilt(bt(2,3200,'low'),x)
    x=np.tanh(x/np.sqrt((x[np.abs(x)>.02]**2).mean())*.13*1.2)/1.2
    sf.write(f'voice/{n}.wav',x.astype(np.float32),SR);h=SR//24;e=np.array([np.sqrt((x[q:q+h]**2).mean()) for q in range(0,len(x)-h,h)]);J[n]=dict(who=who,t=t,d=len(x)/SR,env=[round(float(min(1,a/.16)),3) for a in e]);print(n,who,round(len(x)/SR,2),len(t.split()),t)
json.dump(J,open('voice/v.json','w'));print(sum(j['d'] for j in J.values()))
