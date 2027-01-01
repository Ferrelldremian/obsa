import cv2,json,numpy as np
def whole(p,pl):
    "the filmed piece laid into the still picture of the set, with soft edges"
    (x0,x1,y0,y1),W,H=json.load(open(p[:-3]+'json'));c=cv2.imread(p).astype(np.float32);P=cv2.imread(pl).astype(np.float32);h,w=c.shape[:2];X=min(int(round(x0*W)),W-w);Y=min(int(round((1-y1)*H)),H-h);m=np.ones((h,w),np.float32);k=14;r=np.linspace(0,1,k+2)[1:-1]
    if X>0:m[:,:k]*=r
    if X+w<W:m[:,-k:]*=r[::-1]
    if Y>0:m[:k]*=r[:,None]
    if Y+h<H:m[-k:]*=r[::-1][:,None]
    m=m[...,None];P[Y:Y+h,X:X+w]=P[Y:Y+h,X:X+w]*(1-m)+c*m;return P.clip(0,255).astype(np.uint8)
