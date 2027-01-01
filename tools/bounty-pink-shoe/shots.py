import json,math
V=json.load(open('voice/v.json'));D=lambda i:V[i]['d']
# shot, lines with the pause before each, quiet time after, is the shoe lit at the start, seconds at which it switches
S=[('ext',[],7.0,1,(2.6,4.4)),
('climb',[('n1',3.4),('n2',.9)],1.3,0,(1.5,)),
('rookA',[('a1',1.0),('a2',1.9)],1.3,1,()),
('both',[('a3',1.5),('a4',1.0)],1.0,0,(.7,)),
('shake',[],3.8,1,()),
('bread',[],12.0,1,(2.6,4.4,7.0,8.8)),
('plan',[('b1',1.0),('b2',1.0),('b3',1.1)],1.3,1,()),
('fuseA',[('c1',1.1),('c2',.7)],.8,1,()),
('rookB',[('c3',.7)],.7,1,()),
('fuseB',[('c4',.8)],1.1,1,()),
('quiet',[('c5',5.4)],1.5,1,(1.2,3.0)),
('paper',[('d1',5.2),('d2',1.6)],1.6,1,()),
('tenA',[('e1',1.0),('e2',.9)],1.0,1,()),
('fuseC',[('e3',.8),('e4',2.6)],1.6,1,('e3',)),
('pair',[('f1',1.1),('f2',.8)],1.0,0,()),
('fuseD',[('f3',1.3)],1.0,0,()),
('tenB',[('f4',1.0)],3.0,0,('f4',)),
('bun',[],8.2,1,()),
('out',[],8.5,1,(3.0,4.8))]
TL=[];t=0
for n,L,tail,on,sw in S:
    u=0;E={}
    for i,g in L:u+=g;E[i]=u;u+=D(i)
    N=round((u+tail)*24);q=[0]+[round((E[x]+D(x)+.9 if isinstance(x,str) else x)*24) for x in sw]+[N]
    TL.append(dict(n=n,t=t,d=N/24,N=N,E=E,seg=[(q[k],q[k+1],(on+k)%2) for k in range(len(q)-1)]));t+=N/24
T=t
if __name__=='__main__':
    for s in TL:print(s['n'],round(s['t'],2),round(s['d'],2),{k:round(v,2) for k,v in s['E'].items()},s['seg'])
    print(T)
