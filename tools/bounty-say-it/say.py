import numpy as np,soundfile as sf,json,os,re,sys
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly,butter,sosfilt
from lines import SHOTS
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin');os.makedirs('voice',exist_ok=True);D={};PH={}
sos=lambda f,b,n=2:butter(n,f,b,fs=24000,output='sos')
SLOW={'t7':.74,'t2':.8,'m24':.8,'m19':.78,'m26':.78,'m17':.80,'t11':.9}
for _,L,_ in SHOTS:
    for n,w,txt,_ in L:
        v=('am_liam' if w=='t' else 'bf_emma');lg='en-us' if w=='t' else 'en-gb';sp=SLOW.get(n,.88 if w=='t' else .86)
        a,r=k.create(txt,voice=v,speed=sp*(1.07 if w=='m' else 1),lang=lg);assert r==24000
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+2400]
        if w=='m':a=resample_poly(a,107,100);a=sosfilt(sos(7000,'low'),a)     # a little lower and older
        a=a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.11;a=np.tanh(a*1.2)/1.2;a[:200]*=np.linspace(0,1,200);a[-1500:]*=np.linspace(1,0,1500)
        sf.write(f'voice/{n}.wav',a,r);D[n]=len(a)/r;PH[n]=k.tokenizer.phonemize(txt,lg)
json.dump(D,open('voice/dur.json','w'));json.dump(PH,open('voice/ph.json','w'),ensure_ascii=False)
t=sum(sum(p+D[n] for n,_,_,p in L)+x for _,L,x in SHOTS);print('length',t,'talk',sum(D.values()));print({k:round(v,2) for k,v in D.items()})
