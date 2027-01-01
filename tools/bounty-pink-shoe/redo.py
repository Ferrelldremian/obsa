"lines that were not understood well: try other readings, keep the one the checker hears right, same length"
import json,re,numpy as np,soundfile as sf,sherpa_onnx as so
from kokoro_onnx import Kokoro
from scipy.signal import butter,sosfilt
K=Kokoro('../dl/kokoro-v1.0.onnx','../dl/voices-v1.0.bin');W='../dl/sherpa-onnx-whisper-tiny.en/tiny.en-';R=so.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx',decoder=W+'decoder.int8.onnx',tokens=W+'tokens.txt')
SR=24000;bt=lambda k,f,b:butter(k,f,b,fs=SR,output='sos');V=json.load(open('voice/v.json'));cl=lambda s:re.sub('[^a-z ]','',s.lower()).split()
def hear(x):s=R.create_stream();s.accept_waveform(SR,np.r_[np.zeros(9000),x,np.zeros(9000)].astype(np.float32));R.decode_stream(s);return s.result.text.strip()
T=dict(a3=["He's called Fuse.","He's called Fuse!","He's called... Fuse.","Hes called Fuse."],e1=["I'll go.","I'll go!","Ill go.","I'll... go."])
for n,ts in T.items():
    best=None;d=V[n]['d']
    for t in ts:
        for sp in(.74,.78,.82,.86,.9):
            x,_=K.create(t,voice='am_liam',speed=sp,lang='en-us');x=np.asarray(x,np.float32).ravel();i=np.where(np.abs(x)>.02)[0];x=x[max(0,i[0]-700):i[-1]+1500]
            if len(x)/SR>d+.35:continue
            x=sosfilt(bt(1,70,'high'),x);x=x+.2*sosfilt(bt(1,[110,260],'band'),x);x=.75*x+.35*sosfilt(bt(2,3000,'low'),x);x[:480]*=np.linspace(0,1,480);x=np.tanh(x/np.sqrt((x[np.abs(x)>.02]**2).mean())*.13*1.2)/1.2;h=hear(x);a,b=cl(t),cl(h);e=len(set(a)^set(b))+abs(len(a)-len(b));c=(e,abs(len(x)/SR-d))
            if best is None or c<best[0]:best=(c,x,h,t,sp)
    print(n,best[0],best[3],best[4],'|',best[2],round(len(best[1])/SR,2),round(d,2));sf.write(f'voice/{n}.wav',best[1].astype(np.float32),SR)
