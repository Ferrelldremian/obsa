import sherpa_onnx as so,soundfile as sf,numpy as np,re
from lines import SHOTS
W='../dl/sherpa-onnx-whisper-base.en/base.en-';R=so.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx',decoder=W+'decoder.int8.onnx',tokens=W+'tokens.txt',num_threads=1);nm=lambda s:re.sub(r'[^a-z ]','',s.lower()).split()
for _,L,_ in SHOTS:
    for n,w,t,_ in L:
        a,r=sf.read(f'voice/{n}.wav');s=R.create_stream();s.accept_waveform(r,np.r_[np.zeros(r//3),a,np.zeros(r//2)].astype(np.float32));R.decode_stream(s);h=s.result.text.strip()
        if nm(h)!=nm(t):print(n,'|',t,'|',h)
