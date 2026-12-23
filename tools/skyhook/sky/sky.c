// Paints Skyhook's skies, six sides each: sunset, night, morning.  gcc -O3 -march=native -ffast-math sky.c -lm -o sky && ./sky outdir
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#define N 1024
typedef struct{float x,y,z;}V;static V v(float a,float b,float c){V r={a,b,c};return r;}static float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static V nrm(V a){float l=1/sqrtf(dot(a,a));return v(a.x*l,a.y*l,a.z*l);}static V mix(V a,V b,float t){return v(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,a.z+(b.z-a.z)*t);}static float cl(float x){return x<0?0:x>1?1:x;}static float ss(float a,float b,float x){x=cl((x-a)/(b-a));return x*x*(3-2*x);}
static float h3(int x,int y,int z){unsigned n=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;n=(n^(n>>13))*1274126177u;n^=n>>16;return (n&0xffffff)/16777215.f;}
static float no(float x,float y,float z){int X=floorf(x),Y=floorf(y),Z=floorf(z);x-=X;y-=Y;z-=Z;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);
#define L(a,b,t) ((a)+((b)-(a))*(t))
return L(L(L(h3(X,Y,Z),h3(X+1,Y,Z),x),L(h3(X,Y+1,Z),h3(X+1,Y+1,Z),x),y),L(L(h3(X,Y,Z+1),h3(X+1,Y,Z+1),x),L(h3(X,Y+1,Z+1),h3(X+1,Y+1,Z+1),x),y),z);}
static float fbm(float x,float y,float z,int o){float s=0,a=.5,t=0;for(int i=0;i<o;i++){s+=a*no(x,y,z);t+=a;a*=.52;x=x*2.03+17.1;y=y*2.03+9.2;z=z*2.03+4.7;}return s/t;}
#define C(h) v(((h>>16)&255)/255.f,((h>>8)&255)/255.f,(h&255)/255.f)
typedef struct{int hz,lo,mid,hi,sun,cl,cd,rim;V s;float cov,stars;}Sky;
static V paint(Sky*k,V d){float e=d.y,sd=dot(d,k->s),az=.5+.5*cl(.5+.5*dot(nrm(v(d.x,0,d.z)),nrm(v(k->s.x,0,k->s.z))));
 V c=mix(C(k->hz),C(k->lo),ss(-.02,.14,e));c=mix(c,C(k->mid),ss(.08,.36,e));c=mix(c,C(k->hi),ss(.28,.95,e));c=mix(c,C(k->sun),(1-ss(-.05,.42,e))*powf(cl(sd*.5+.5),5)*.85);if(e<0)c=mix(c,C(k->hz),ss(0,-.25,e));
 if(k->stars>0&&e>0){float t=e;for(int q=0;q<2;q++){float S=q?170:95;V p=v(d.x*S,d.y*S,d.z*S);int X=floorf(p.x),Y=floorf(p.y),Z=floorf(p.z);float r=h3(X+q*77,Y,Z);if(r>.985){float ox=h3(X,Y+9,Z)*.5+.25,oy=h3(X+5,Y,Z)*.5+.25,oz=h3(X,Y,Z+3)*.5+.25;float D=hypotf(hypotf(p.x-X-ox,p.y-Y-oy),p.z-Z-oz);float b=cl(1-D*(q?4.5:3.4));b*=b*(r-.985)*66*k->stars*ss(0,.2,t);c=v(c.x+b,c.y+b*.95,c.z+b*.9);}}
  float mw=fbm(d.x*3+d.z,d.y*3,d.z*3-d.x,5);float band=expf(-powf((d.x*.6+d.y*.5-d.z*.35)*3.2,2));float m=band*ss(.42,.75,mw)*.4*ss(.05,.3,e);c=v(c.x+m*.6,c.y+m*.55,c.z+m*.95);}
 float gl=powf(cl(sd),900)*1.4+powf(cl(sd),60)*.42+powf(cl(sd),9)*.22;V sc=C(k->sun);
 // two layers of cloud: high wisps, and big lit heaps near the horizon
 if(e>.015){float f=1/(e+.12);float x=d.x*f*1.1,z=d.z*f*1.1;float w=fbm(x*.55+3,1.7,z*2.1,6),w2=fbm(x*1.5+w*2,5,z*3.2,5);float a=ss(.52,.80,w*.7+w2*.3)*ss(.04,.25,e)*.75;V cc=mix(C(k->cd),C(k->cl),cl(.35+.75*powf(cl(sd*.5+.5),1.5)+.4*(w-.5)));c=mix(c,cc,a);}
 {float A=atan2f(d.x,d.z);float x=cosf(A)*2.6,z=sinf(A)*2.6;float y=e*7.5;float base=fbm(x*1.0+7,y*.55,z*1.0,7);float top=k->cov*(.55+.75*fbm(x*.7+30,2,z*.7,3));float den=base+(.42-ss(0,top,e)*.75)-.42*ss(.02,-.04,e);float a=ss(.50,.60,den)*ss(-.03,.02,e+.03);
  if(a>0){V l=k->s;float q=.045;float b2=fbm(x*1.0+7+l.x*.5,(y+.42*(.5+l.y))*.55+q,z*1.0+l.z*.5,6);float li=cl(.5+(base-b2)*4.2);li=li*.75+.25*ss(0,top,e);V cc=mix(C(k->cd),C(k->cl),li);float ed=ss(.62,.50,den)*powf(cl(sd*.5+.5),6);cc=mix(cc,C(k->rim),cl(ed*1.5+powf(cl(sd),14)*.35));cc=mix(cc,C(k->hz),.45*(1-ss(0,.16,e)));c=mix(c,cc,a);gl*=1-a*.75;}}
 c=v(c.x+sc.x*gl,c.y+sc.y*gl,c.z+sc.z*gl);return c;}
int main(int n,char**a){Sky K[3]={{0xffb886,0xff8f7a,0xb45a9c,0x3a2f7a,0xffd79a,0xffd9c2,0x9a5a9c,0xfff0c8,{-.62,.16,-.77},.34,0},{0x2c3f86,0x24357a,0x18235c,0x0b1034,0x9fb6ff,0x7f94dc,0x1c2658,0xd6e2ff,{-.35,.62,-.7},.2,1.5},{0xf3ead8,0xbfe0ee,0x74b9e4,0x2f78c4,0xfff4d6,0xffffff,0x9cc0dc,0xffffff,{-.5,.45,-.74},.24,0}};const char*nm[3]={"Sunset","Night","Morning"},*fc[6]={"Ft","Bk","Lf","Rt","Up","Dn"};
 unsigned char*b=malloc(N*N*3);for(int s=0;s<3;s++){K[s].s=nrm(K[s].s);for(int f=0;f<6;f++){
#pragma omp parallel for
 for(int j=0;j<N;j++)for(int i=0;i<N;i++){float cr=0,cg=0,cb=0;for(int q=0;q<2;q++){float u=2*(i+.25f+q*.5f)/N-1,t=1-2*(j+.25f+q*.5f)/N;V d;switch(f){case 0:d=v(u,t,-1);break;case 1:d=v(-u,t,1);break;case 2:d=v(-1,t,-u);break;case 3:d=v(1,t,u);break;case 4:d=v(u,1,-t*-1);break;default:d=v(u,-1,-t);}
  V c=paint(&K[s],nrm(d));cr+=c.x;cg+=c.y;cb+=c.z;}float dn=(h3(i,j,f)-.5f)/255;unsigned char*p=b+3*(j*N+i);p[0]=cl(cr/2+dn)*255;p[1]=cl(cg/2+dn)*255;p[2]=cl(cb/2+dn)*255;}
 char fn[300];sprintf(fn,"%s/Sky%s%s.ppm",a[1],nm[s],fc[f]);FILE*o=fopen(fn,"wb");fprintf(o,"P6 %d %d 255\n",N,N);fwrite(b,1,N*N*3,o);fclose(o);}}return 0;}
