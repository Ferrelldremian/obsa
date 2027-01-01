# DREX "Pick 5" car Shorts: new edits of the best passes in Mix v4 / Evo v3 (7 s, 1080x1920).
# usage: python3 make_pick5.py <mix4 folder> <evo3 folder> <out folder>
import subprocess,sys,os
from PIL import Image,ImageDraw,ImageFont
M,E,O=sys.argv[1:4]; F='/usr/share/fonts/truetype/google-fonts/ofl/'
A=lambda s:ImageFont.truetype(F+'anton/Anton-Regular.ttf',s); B=lambda s:ImageFont.truetype(F+'archivoblack/ArchivoBlack-Regular.ttf',s)
Y=(250,222,44); W=(255,255,255)
CAR={'01':'BMW 1M','07':'BMW 1M','11':'BMW 1M','15':'BMW 1M','17':'BMW 1M','02':'TOYOTA SUPRA','09':'TOYOTA SUPRA','14':'TOYOTA SUPRA','04':'HONDA CIVIC','16':'HONDA CIVIC','12':'HONDA CIVIC','03':'LEXUS LC500','08':'LEXUS LC500','06':'LEXUS LC500','05':'BMW M4','13':'BMW M4','10':'SKYLINE R34'}
T=7/3
V=[ # out, kind, hook line 1, line 2, clips (triples: with start second), labels, sound clip
('01','s','SUPRA','OR M4?',['14','13'],None,'14'),
('02','t','WHICH PASS WAS','THE CLOSEST?',[('10',4.0),('07',0),('13',4.6)],None,'10'),
('03','s','WATCH BOTH.','COUNT THE CARS',['17','09'],None,'09'),
('04','t','DAY, SUNSET','OR NIGHT?',[('03',4.0),('02',4.0),('08',1.5)],['DAY','SUNSET','NIGHT'],'08'),
('05','s','EVO','OR SKYLINE?',['e22','10'],None,'10'),
('06','t','3 CARS.','PICK ONE',[('05',.8),('09',2.8),('08',0)],None,'05'),
('07','s','INSIDE OR','OUTSIDE VIEW?',['12','04'],['INSIDE','OUTSIDE'],'04'),
('08','t','WHICH GAP','SCARED YOU?',[('15',3.1),('14',1.0),('04',0)],None,'15'),
('09','s','OLD CIVIC','OR NEW LEXUS?',['16','08'],None,'16'),
('10','t','SAME CAR.','3 CLOSE CALLS',[('01',.7),('07',4.0),('15',0)],['CALL 1','CALL 2','CALL 3'],'01'),
('11','s','DAY RUN','OR NIGHT RUN?',['03','08'],['DAY','NIGHT'],'03'),
('12','t','WHICH RUN WAS','THE CLEANEST?',[('16',2.3),('10',.2),('17',3.4)],None,'17'),
('13','s','SMALL 1M','OR BIG M4?',['11','05'],None,'11'),
('14','t','CIVIC, SKYLINE','OR SUPRA?',[('04',4.6),('10',5.0-.4),('02',0)],None,'02'),
('15','t','WHICH ONE WAS','JUST LUCK?',[('13',0),('11',2.8),('16',4.3)],None,'13'),
]
def car(c): return 'MITSUBISHI EVO' if c[0]=='e' else CAR[c]
def src(c): return f'{E}/evo3_{c[1:]}.mp4' if c[0]=='e' else f'{M}/mix4_{c}.mp4'
def txt(d,xy,s,f,c,sw=8): d.text(xy,s,font=f,fill=c,anchor='mm',stroke_width=sw,stroke_fill=(0,0,0))
def head(d,a,b,top,gap,size):
  for i,(s,c) in enumerate(((a,W),(b,Y))): txt(d,(540,top+i*gap),s,A(size),c,9)
def badge(d,x,y,n,r=62):
  d.ellipse((x-r,y-r,x+r,y+r),fill=Y,outline=(0,0,0),width=7); d.text((x,y-2),str(n),font=A(int(r*1.25)),fill=(0,0,0),anchor='mm')
def tag(d,x,y,s):
  f=B(38); w=d.textlength(s,font=f); d.rounded_rectangle((x,y-34,x+w+44,y+34),14,fill=(0,0,0,205)); d.text((x+22,y),s,font=f,fill=W,anchor='lm')
def run(a): subprocess.run(['ffmpeg','-v','error','-y']+a,check=True)
ENC=['-t','7','-r','30','-c:v','libx264','-preset','medium','-crf','18','-maxrate','10M','-bufsize','20M','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart']
only=sys.argv[4:] 
for n,k,a,b,cl,lab,snd in V:
  if only and n not in only: continue
  out=f'{O}/pick5_{n}.mp4'
  if k=='s':
    im=Image.new('RGBA',(1080,1920),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rectangle((0,0,1080,264),fill=(14,12,20,255)); d.rectangle((0,1704,1080,1920),fill=(14,12,20,255))
    for y in (264,980,1698): d.rectangle((0,y,1080,y+6),fill=Y)
    head(d,a,b,82,112,98)
    L=lab or [car(c) for c in cl]
    for i,y in ((0,350),(1,1066)): badge(d,92,y,i+1); tag(d,174,y,L[i])
    txt(d,(540,1752),'COMMENT '+('YOUR NUMBER' if 'COUNT' in b else '1 OR 2'),B(42),W,5); txt(d,(540,1808),'@MK2-D.R.E.X',B(32),W,4)
    im.save('w/o.png'); fc=''
    for i,c in enumerate(cl):
      y0=800 if c[0]=='e' else 656
      fc+=f'[{i}:v]crop=1080:710:0:{y0},setsar=1[p{i}];'
    fc+=f'color=black:s=1080x1920:r=30:d=7[bg];[bg][p0]overlay=0:270[x];[x][p1]overlay=0:986[y];[y][2:v]overlay=0:0[v]'
    run(['-i',src(cl[0]),'-i',src(cl[1]),'-i','w/o.png','-i',src(snd),'-filter_complex',fc,'-map','[v]','-map','3:a']+ENC+[out])
  else:
    inp=[];fc=''
    for i,(c,s) in enumerate(cl):
      im=Image.new('RGBA',(1080,1920),(0,0,0,0)); d=ImageDraw.Draw(im)
      head(d,a,b,128,118,108 if max(len(a),len(b))<15 else 100)
      badge(d,100,420,i+1,72); tag(d,196,420,(lab[i] if lab else car(c)))
      for j in range(3):
        x=540+(j-1)*150; on=j==i
        d.ellipse((x-46,1644-46,x+46,1644+46),fill=Y if on else (40,38,48,255),outline=(0,0,0),width=5); d.text((x,1642),str(j+1),font=A(58),fill=(0,0,0) if on else (190,190,190),anchor='mm')
      txt(d,(540,1740),'COMMENT 1, 2 OR 3',B(42),W,5); txt(d,(540,1798),'@MK2-D.R.E.X',B(32),W,4)
      im.save(f'w/t{i}.png'); inp+=['-ss',str(s),'-t',str(T+.1),'-i',src(c)]
    for i in range(3): inp+=['-i',f'w/t{i}.png']
    inp+=['-i',src(snd)]
    fr=[70,70,70]
    for i in range(3):
      # window between the yellow lines; header/footer = dark blur of the same picture
      fc+=(f'[{i}:v]fps=30,trim=end_frame={fr[i]},setpts=PTS-STARTPTS,crop=1080:1240:0:330,setsar=1,split[g{i}][h{i}];'
           f'[h{i}]scale=270:480,boxblur=14:2,scale=1080:1920,eq=brightness=-0.22:saturation=0.8,setsar=1[b{i}];'
           f'[b{i}][g{i}]overlay=0:326[c{i}];[c{i}]drawbox=0:320:1080:6:color=0xFADE2C:t=fill,drawbox=0:1566:1080:6:color=0xFADE2C:t=fill[e{i}];'
           f'[e{i}][{i+3}:v]overlay=0:0'+(',fade=t=in:st=0:d=0.12:color=white' if i else '')+f'[s{i}];')
    fc+='[s0][s1][s2]concat=n=3:v=1:a=0[v]'
    run(inp+['-filter_complex',fc,'-map','[v]','-map','6:a']+ENC+[out])
  print(out,flush=True)
