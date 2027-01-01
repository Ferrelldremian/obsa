import numpy as np,soundfile as sf,json,os
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly,butter,sosfilt
from lines import SHOTS
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin');os.makedirs('voice',exist_ok=True);D={}
sos=lambda f,b,n=2:butter(n,f,b,fs=24000,output='sos')
for _,L,_ in SHOTS:
    for n,w,txt,_ in L:
        v,sp=('am_liam',.90) if w!='f' else ('bm_fable',.84)
        a,r=k.create(txt,voice=v,speed=sp,lang='en-us' if w!='f' else 'en-gb');assert r==24000
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+2400]
        if w=='f':
            a=resample_poly(a,100,119)                        # smaller and higher
            h=sosfilt(sos([500,5200],'band'),a);d=int(.0042*r);e=h.copy();e[d:]+=.45*h[:-d];a=.55*a+.6*e   # a tin body round the voice
        elif w=='t':a=sosfilt(sos(3600,'low'),a)+.18*a          # behind the helmet
        a=a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.11;a=np.tanh(a*1.2)/1.2;a[:200]*=np.linspace(0,1,200);a[-1500:]*=np.linspace(1,0,1500)
        sf.write(f'voice/{n}.wav',a,r);D[n]=len(a)/r
json.dump(D,open('voice/dur.json','w'))
t=sum(sum(p+D[n] for n,_,_,p in L)+x for _,L,x in SHOTS);print('length',t);print({k:round(v,2) for k,v in D.items()})
