"quiet talk for the other tables, so the bar sounds full. Nobody has to understand it"
import numpy as np,soundfile as sf,os
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin');os.makedirs('voice/g',exist_ok=True)
L=[('bm_george',"And I told him, you can't mend a lift with soup."),('af_sarah',"She's got the whole upstairs now, and she still pays for one room."),('bm_lewis',"It was dripping on my hat. My good hat!"),('am_michael',"Two more bowls over here, when you've got a minute."),('af_nicole',"No, no, that was last Thursday. This is a different leak."),('bm_daniel',"I've been oiling that crane for thirty years."),('bf_alice',"Well, he says it's blue. Who ever heard of a blue ceiling?"),('am_eric',"I'm not nervous. Who says I'm nervous?"),('bm_george',"Pass the mustard. No, the other mustard."),('af_heart',"And then the bucket fell on him as well."),('am_michael',"That's the best broth in the whole Sump, that is."),('bf_alice',"My sister went up to level nine, and she came back with a hat.")]
for i,(v,s) in enumerate(L):a,r=k.create(s,voice=v,speed=.95,lang='en-gb');sf.write(f'voice/g/{i:02d}.wav',a,r)
for i,(v,s) in enumerate((('bm_lewis',"Ha ha ha ha! Oh, ha ha ha!"),('af_sarah',"Ha ha ha ha ha!"))):a,r=k.create(s,voice=v,speed=1.05,lang='en-gb');sf.write(f'voice/g/laugh{i}.wav',a,r)
