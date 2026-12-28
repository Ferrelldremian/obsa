import subprocess
from PIL import Image, ImageOps
# makes a pretend camera film (/tmp/cam.y4m) from the MIT-licensed hand photos in the npm package fingerpose 0.1.0 (package/assets)
import sys; A=sys.argv[1].rstrip('/')+'/'
im={k:Image.open(A+f).convert('RGB') for k,f in dict(fist='fullcurl.jpg',point='nocurl.jpg').items()}
for k,i in im.items(): print(k,i.size)
W,H=640,480
def put(bg,i,cx,cy,h,flip=False):
    if flip: i=ImageOps.mirror(i)
    i=i.resize((int(i.width*h/i.height),h)); bg.paste(i,(int(cx-i.width/2),int(cy-h/2)))
bgc=im['fist'].getpixel((5,5)); fr=[]
def frame(*L):
    b=Image.new('RGB',(W,H),bgc)
    for l in L: put(b,*l)
    fr.append(b)
f=im['fist']; HH=270
for i in range(40): frame((f,180,240,HH))            # hold
for i in range(60): frame((f,180+280*i/59,240,HH))   # move sideways
for i in range(20): frame()
for i in range(40): frame((f,225,240,HH),(f,415,240,HH,True))
for i in range(60): frame((f,225-95*i/59,240,HH),(f,415+95*i/59,240,HH,True))
for i in range(30): frame((f,130,240,HH),(f,510,240,HH,True))
for i in range(30): frame()
for i in range(60): frame((im['point'],320,240,300))
p=subprocess.Popen('ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgb24 -s 640x480 -r 20 -i - -pix_fmt yuv420p /tmp/cam.y4m',shell=True,stdin=subprocess.PIPE)
for x in fr: p.stdin.write(x.tobytes())
p.stdin.close(); p.wait(); fr[60].save('/tmp/f1.png'); fr[200].save('/tmp/f2.png'); fr[-1].save('/tmp/f3.png')
s=Image.new('RGB',(1920,480)); [s.paste(fr[k],(j*640,0)) for j,k in enumerate((60,200,-1))]; s.save('/tmp/film.jpg')
