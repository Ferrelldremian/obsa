var Real3D=(()=>{var eu=Object.defineProperty;var b0=Object.getOwnPropertyDescriptor;var S0=Object.getOwnPropertyNames;var w0=Object.prototype.hasOwnProperty;var T0=(i,t)=>{for(var e in t)eu(i,e,{get:t[e],enumerable:!0})},A0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of S0(t))!w0.call(i,s)&&s!==e&&eu(i,s,{get:()=>t[s],enumerable:!(n=b0(t,s))||n.enumerable});return i};var E0=i=>A0(eu({},"__esModule",{value:!0}),i);var Ly={};T0(Ly,{open:()=>Iy,works:()=>Py});var Fd=0,Vu=1,Od=2;var sa=1,Bd=2,Ja=3,Cr=0,Gi=1,Pi=2,ra=0,Ka=1,Hu=2,Wu=3,Xu=4,zd=5;var aa=100,kd=101,Gd=102,Vd=103,Hd=104,Wd=200,Xd=201,qd=202,Yd=203,qu=204,Yu=205,Zd=206,$d=207,Jd=208,Kd=209,jd=210,Qd=211,tp=212,ep=213,np=214,fc=0,dc=1,pc=2,Ba=3,mc=4,gc=5,xc=6,_c=7,Zc=0,ip=1,sp=2,Js=0,Zu=1,$u=2,Ju=3,nl=4,Ku=5,ju=6,Qu=7;var tf=300,dr=301,Pr=302,il=303,sl=304,$r=1e3,Qi=1001,yc=1002,gi=1003,$c=1004;var ef=1005;var zi=1006,rp=1007;var oa=1008;var ts=1009,nf=1010,sf=1011,ja=1012,Jc=1013,Is=1014,cs=1015,Ls=1016,Kc=1017,jc=1018,la=1020,rf=35902,af=35899,of=1021,lf=1022,Ds=1023,Ws=1026,Ks=1027,Qc=1028,th=1029,Ir=1030,eh=1031;var nh=1033,rl=33776,al=33777,ol=33778,ll=33779,ih=35840,sh=35841,rh=35842,ah=35843,oh=36196,lh=37492,ch=37496,hh=37488,uh=37489,cl=37490,fh=37491,dh=37808,ph=37809,mh=37810,gh=37811,xh=37812,_h=37813,yh=37814,vh=37815,Mh=37816,bh=37817,Sh=37818,wh=37819,Th=37820,Ah=37821,Eh=36492,Rh=36494,Ch=36495,Ph=36283,Ih=36284,hl=36285,Lh=36286;var Ao=2300,vc=2301,hc=2302,Pu=2303,Iu=2400,Lu=2401,Du=2402;var ap=3200;var ul=0,op=1,pr="",ii="srgb",Eo="srgb-linear",Ro="linear",$n="srgb";var uc=7680;var lp=519,cp=512,hp=513,up=514,cf=515,fp=516,dp=517,hf=518,uf=519,ff=35044,df=35048;var pf="300 es",ms=2e3,za=2001;function R0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var C0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(C0.Float16Array=Float16Array);function P0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pp(){let i=Co("canvas");return i.style.display="block",i}var Kf={},ka=null;function Po(...i){let t="THREE."+i.shift();ka?ka("log",t,...i):console.log(t,...i)}function mp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xn(...i){i=mp(i);let t="THREE."+i.shift();if(ka)ka("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function hn(...i){i=mp(i);let t="THREE."+i.shift();if(ka)ka("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Hs(...i){let t=i.join(" ");t in Kf||(Kf[t]=!0,xn(...i))}function gp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xp={[fc]:fc,[pc]:xc,[mc]:mc,[Ba]:gc,[dc]:dc,[xc]:pc,[_c]:_c,[gc]:Ba},Xs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Wi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nu=Math.PI/180,Mc=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wi[i&255]+Wi[i>>8&255]+Wi[i>>16&255]+Wi[i>>24&255]+"-"+Wi[t&255]+Wi[t>>8&255]+"-"+Wi[t>>16&15|64]+Wi[t>>24&255]+"-"+Wi[e&63|128]+Wi[e>>8&255]+"-"+Wi[e>>16&255]+Wi[e>>24&255]+Wi[n&255]+Wi[n>>8&255]+Wi[n>>16&255]+Wi[n>>24&255]).toLowerCase()}function Fn(i,t,e){return Math.max(t,Math.min(e,i))}function I0(i,t){return(i%t+t)%t}function iu(i,t,e){return(1-e)*i+e*t}function Dh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _p(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ae=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Fn(this.x,t.x,e.x),this.y=Fn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Fn(this.x,t,e),this.y=Fn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let h=n[s+0],u=n[s+1],d=n[s+2],g=n[s+3],x=r[a+0],m=r[a+1],w=r[a+2],D=r[a+3];if(g!==D||h!==x||u!==m||d!==w){let y=h*x+u*m+d*w+g*D;y<0&&(x=-x,m=-m,w=-w,D=-D,y=-y);let M=1-l;if(y<.9995){let B=Math.acos(y),k=Math.sin(B);M=Math.sin(M*B)/k,l=Math.sin(l*B)/k,h=h*M+x*l,u=u*M+m*l,d=d*M+w*l,g=g*M+D*l}else{h=h*M+x*l,u=u*M+m*l,d=d*M+w*l,g=g*M+D*l;let B=1/Math.sqrt(h*h+u*u+d*d+g*g);h*=B,u*=B,d*=B,g*=B}}t[e]=h,t[e+1]=u,t[e+2]=d,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],h=n[s+1],u=n[s+2],d=n[s+3],g=r[a],x=r[a+1],m=r[a+2],w=r[a+3];return t[e]=l*w+d*g+h*m-u*x,t[e+1]=h*w+d*x+u*g-l*m,t[e+2]=u*w+d*m+l*x-h*g,t[e+3]=d*w-l*g-h*x-u*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,u=l(n/2),d=l(s/2),g=l(r/2),x=h(n/2),m=h(s/2),w=h(r/2);switch(a){case"XYZ":this._x=x*d*g+u*m*w,this._y=u*m*g-x*d*w,this._z=u*d*w+x*m*g,this._w=u*d*g-x*m*w;break;case"YXZ":this._x=x*d*g+u*m*w,this._y=u*m*g-x*d*w,this._z=u*d*w-x*m*g,this._w=u*d*g+x*m*w;break;case"ZXY":this._x=x*d*g-u*m*w,this._y=u*m*g+x*d*w,this._z=u*d*w+x*m*g,this._w=u*d*g-x*m*w;break;case"ZYX":this._x=x*d*g-u*m*w,this._y=u*m*g+x*d*w,this._z=u*d*w-x*m*g,this._w=u*d*g+x*m*w;break;case"YZX":this._x=x*d*g+u*m*w,this._y=u*m*g+x*d*w,this._z=u*d*w-x*m*g,this._w=u*d*g-x*m*w;break;case"XZY":this._x=x*d*g-u*m*w,this._y=u*m*g-x*d*w,this._z=u*d*w+x*m*g,this._w=u*d*g+x*m*w;break;default:xn("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],u=e[2],d=e[6],g=e[10],x=n+l+g;if(x>0){let m=.5/Math.sqrt(x+1);this._w=.25/m,this._x=(d-h)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>l&&n>g){let m=2*Math.sqrt(1+n-l-g);this._w=(d-h)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(l>g){let m=2*Math.sqrt(1+l-n-g);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(h+d)/m}else{let m=2*Math.sqrt(1+g-n-l);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(h+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,u=e._z,d=e._w;return this._x=n*d+a*l+s*u-r*h,this._y=s*d+a*h+r*l-n*u,this._z=r*d+a*u+n*h-s*l,this._w=a*d-n*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let u=Math.acos(l),d=Math.sin(u);h=Math.sin(h*u)/d,e=Math.sin(e*u)/d,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,u=2*(a*s-l*n),d=2*(l*e-r*s),g=2*(r*n-a*e);return this.x=e+h*u+a*g-l*d,this.y=n+h*d+l*u-r*g,this.z=s+h*g+r*d-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Fn(this.x,t.x,e.x),this.y=Fn(this.y,t.y,e.y),this.z=Fn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Fn(this.x,t,e),this.y=Fn(this.y,t,e),this.z=Fn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new pt,jf=new Ri,Sn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u)}set(t,e,n,s,r,a,l,h,u){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=r,d[5]=h,d[6]=n,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],h=n[6],u=n[1],d=n[4],g=n[7],x=n[2],m=n[5],w=n[8],D=s[0],y=s[3],M=s[6],B=s[1],k=s[4],U=s[7],H=s[2],A=s[5],S=s[8];return r[0]=a*D+l*B+h*H,r[3]=a*y+l*k+h*A,r[6]=a*M+l*U+h*S,r[1]=u*D+d*B+g*H,r[4]=u*y+d*k+g*A,r[7]=u*M+d*U+g*S,r[2]=x*D+m*B+w*H,r[5]=x*y+m*k+w*A,r[8]=x*M+m*U+w*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],d=t[8];return e*a*d-e*l*u-n*r*d+n*l*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],d=t[8],g=d*a-l*u,x=l*h-d*r,m=u*r-a*h,w=e*g+n*x+s*m;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/w;return t[0]=g*D,t[1]=(s*u-d*n)*D,t[2]=(l*n-s*a)*D,t[3]=x*D,t[4]=(d*e-s*h)*D,t[5]=(s*r-l*e)*D,t[6]=m*D,t[7]=(n*h-u*e)*D,t[8]=(a*e-n*r)*D,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*l)+a+t,-s*u,s*h,-s*(-u*a+h*l)+l+e,0,0,1),this}scale(t,e){return Hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ru.makeScale(t,e)),this}rotate(t){return Hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return Hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new Sn,Qf=new Sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new Sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){let i={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$n&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$n&&(s.r=Oa(s.r),s.g=Oa(s.g),s.b=Oa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pr?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Eo]:{primaries:t,whitePoint:n,transfer:Ro,toXYZ:Qf,fromXYZ:td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:n,transfer:$n,toXYZ:Qf,fromXYZ:td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),i}var Vn=L0();function cr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ya,bc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ya===void 0&&(ya=Co("canvas")),ya.width=t.width,ya.height=t.height;let s=ya.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ya}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cr(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cr(e[n]/255)*255):e[n]=cr(e[n]);return{data:e,width:t.width,height:t.height}}else return xn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},D0=0,Ga=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(au(s[a].image)):r.push(au(s[a]))}else r=au(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function au(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xn("Texture: Unable to serialize Texture."),{})}var N0=0,ou=new pt,Ki=class i extends Xs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qi,s=Qi,r=zi,a=oa,l=Ds,h=ts,u=i.DEFAULT_ANISOTROPY,d=pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Lr(),this.name="",this.source=new Ga(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Sn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){xn(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xn(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $r:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $r:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ki.DEFAULT_IMAGE=null;Ki.DEFAULT_MAPPING=tf;Ki.DEFAULT_ANISOTROPY=1;var ti=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Fn(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],d=h[4],g=h[8],x=h[1],m=h[5],w=h[9],D=h[2],y=h[6],M=h[10];if(Math.abs(d-x)<.01&&Math.abs(g-D)<.01&&Math.abs(w-y)<.01){if(Math.abs(d+x)<.1&&Math.abs(g+D)<.1&&Math.abs(w+y)<.1&&Math.abs(u+m+M-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let k=(u+1)/2,U=(m+1)/2,H=(M+1)/2,A=(d+x)/4,S=(g+D)/4,O=(w+y)/4;return k>U&&k>H?k<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(k),s=A/n,r=S/n):U>H?U<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(U),n=A/s,r=O/s):H<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(H),n=S/r,s=O/r),this.set(n,s,r,e),this}let B=Math.sqrt((y-w)*(y-w)+(g-D)*(g-D)+(x-d)*(x-d));return Math.abs(B)<.001&&(B=1),this.x=(y-w)/B,this.y=(g-D)/B,this.z=(x-d)/B,this.w=Math.acos((u+m+M-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Fn(this.x,t.x,e.x),this.y=Fn(this.y,t.y,e.y),this.z=Fn(this.z,t.z,e.z),this.w=Fn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Fn(this.x,t,e),this.y=Fn(this.y,t,e),this.z=Fn(this.z,t,e),this.w=Fn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sc=class extends Xs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ti(0,0,t,e),this.scissorTest=!1,this.viewport=new ti(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ki({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:zi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],h=l.images?l.images[0]:l.image;h.width=t,h.height=e,h.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ga(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rs=class extends Sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Io=class extends Ki{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wc=class extends Ki{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var yn=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,h,u,d,g,x,m,w,D,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u,d,g,x,m,w,D,y)}set(t,e,n,s,r,a,l,h,u,d,g,x,m,w,D,y){let M=this.elements;return M[0]=t,M[4]=e,M[8]=n,M[12]=s,M[1]=r,M[5]=a,M[9]=l,M[13]=h,M[2]=u,M[6]=d,M[10]=g,M[14]=x,M[3]=m,M[7]=w,M[11]=D,M[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/va.setFromMatrixColumn(t,0).length(),r=1/va.setFromMatrixColumn(t,1).length(),a=1/va.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s),d=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let x=a*d,m=a*g,w=l*d,D=l*g;e[0]=h*d,e[4]=-h*g,e[8]=u,e[1]=m+w*u,e[5]=x-D*u,e[9]=-l*h,e[2]=D-x*u,e[6]=w+m*u,e[10]=a*h}else if(t.order==="YXZ"){let x=h*d,m=h*g,w=u*d,D=u*g;e[0]=x+D*l,e[4]=w*l-m,e[8]=a*u,e[1]=a*g,e[5]=a*d,e[9]=-l,e[2]=m*l-w,e[6]=D+x*l,e[10]=a*h}else if(t.order==="ZXY"){let x=h*d,m=h*g,w=u*d,D=u*g;e[0]=x-D*l,e[4]=-a*g,e[8]=w+m*l,e[1]=m+w*l,e[5]=a*d,e[9]=D-x*l,e[2]=-a*u,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let x=a*d,m=a*g,w=l*d,D=l*g;e[0]=h*d,e[4]=w*u-m,e[8]=x*u+D,e[1]=h*g,e[5]=D*u+x,e[9]=m*u-w,e[2]=-u,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let x=a*h,m=a*u,w=l*h,D=l*u;e[0]=h*d,e[4]=D-x*g,e[8]=w*g+m,e[1]=g,e[5]=a*d,e[9]=-l*d,e[2]=-u*d,e[6]=m*g+w,e[10]=x-D*g}else if(t.order==="XZY"){let x=a*h,m=a*u,w=l*h,D=l*u;e[0]=h*d,e[4]=-g,e[8]=u*d,e[1]=x*g+D,e[5]=a*d,e[9]=m*g-w,e[2]=w*g-m,e[6]=l*d,e[10]=D*g+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,F0)}lookAt(t,e,n){let s=this.elements;return ns.subVectors(t,e),ns.lengthSq()===0&&(ns.z=1),ns.normalize(),vr.crossVectors(n,ns),vr.lengthSq()===0&&(Math.abs(n.z)===1?ns.x+=1e-4:ns.z+=1e-4,ns.normalize(),vr.crossVectors(n,ns)),vr.normalize(),Dl.crossVectors(ns,vr),s[0]=vr.x,s[4]=Dl.x,s[8]=ns.x,s[1]=vr.y,s[5]=Dl.y,s[9]=ns.y,s[2]=vr.z,s[6]=Dl.z,s[10]=ns.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],h=n[8],u=n[12],d=n[1],g=n[5],x=n[9],m=n[13],w=n[2],D=n[6],y=n[10],M=n[14],B=n[3],k=n[7],U=n[11],H=n[15],A=s[0],S=s[4],O=s[8],ot=s[12],q=s[1],ft=s[5],gt=s[9],lt=s[13],vt=s[2],Et=s[6],Ft=s[10],wt=s[14],Yt=s[3],It=s[7],_t=s[11],me=s[15];return r[0]=a*A+l*q+h*vt+u*Yt,r[4]=a*S+l*ft+h*Et+u*It,r[8]=a*O+l*gt+h*Ft+u*_t,r[12]=a*ot+l*lt+h*wt+u*me,r[1]=d*A+g*q+x*vt+m*Yt,r[5]=d*S+g*ft+x*Et+m*It,r[9]=d*O+g*gt+x*Ft+m*_t,r[13]=d*ot+g*lt+x*wt+m*me,r[2]=w*A+D*q+y*vt+M*Yt,r[6]=w*S+D*ft+y*Et+M*It,r[10]=w*O+D*gt+y*Ft+M*_t,r[14]=w*ot+D*lt+y*wt+M*me,r[3]=B*A+k*q+U*vt+H*Yt,r[7]=B*S+k*ft+U*Et+H*It,r[11]=B*O+k*gt+U*Ft+H*_t,r[15]=B*ot+k*lt+U*wt+H*me,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],u=t[13],d=t[2],g=t[6],x=t[10],m=t[14],w=t[3],D=t[7],y=t[11],M=t[15],B=h*m-u*x,k=l*m-u*g,U=l*x-h*g,H=a*m-u*d,A=a*x-h*d,S=a*g-l*d;return e*(D*B-y*k+M*U)-n*(w*B-y*H+M*A)+s*(w*k-D*H+M*S)-r*(w*U-D*A+y*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],u=t[6],d=t[10];return e*(a*d-l*u)-n*(r*d-l*h)+s*(r*u-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],d=t[8],g=t[9],x=t[10],m=t[11],w=t[12],D=t[13],y=t[14],M=t[15],B=e*l-n*a,k=e*h-s*a,U=e*u-r*a,H=n*h-s*l,A=n*u-r*l,S=s*u-r*h,O=d*D-g*w,ot=d*y-x*w,q=d*M-m*w,ft=g*y-x*D,gt=g*M-m*D,lt=x*M-m*y,vt=B*lt-k*gt+U*ft+H*q-A*ot+S*O;if(vt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Et=1/vt;return t[0]=(l*lt-h*gt+u*ft)*Et,t[1]=(s*gt-n*lt-r*ft)*Et,t[2]=(D*S-y*A+M*H)*Et,t[3]=(x*A-g*S-m*H)*Et,t[4]=(h*q-a*lt-u*ot)*Et,t[5]=(e*lt-s*q+r*ot)*Et,t[6]=(y*U-w*S-M*k)*Et,t[7]=(d*S-x*U+m*k)*Et,t[8]=(a*gt-l*q+u*O)*Et,t[9]=(n*q-e*gt-r*O)*Et,t[10]=(w*A-D*U+M*B)*Et,t[11]=(g*U-d*A-m*B)*Et,t[12]=(l*ot-a*ft-h*O)*Et,t[13]=(e*ft-n*ot+s*O)*Et,t[14]=(D*k-w*H-y*B)*Et,t[15]=(d*H-g*k+x*B)*Et,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,h=t.z,u=r*a,d=r*l;return this.set(u*a+n,u*l-s*h,u*h+s*l,0,u*l+s*h,d*l+n,d*h-s*a,0,u*h-s*l,d*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,u=r+r,d=a+a,g=l+l,x=r*u,m=r*d,w=r*g,D=a*d,y=a*g,M=l*g,B=h*u,k=h*d,U=h*g,H=n.x,A=n.y,S=n.z;return s[0]=(1-(D+M))*H,s[1]=(m+U)*H,s[2]=(w-k)*H,s[3]=0,s[4]=(m-U)*A,s[5]=(1-(x+M))*A,s[6]=(y+B)*A,s[7]=0,s[8]=(w+k)*S,s[9]=(y-B)*S,s[10]=(1-(x+D))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=va.set(s[0],s[1],s[2]).length(),l=va.set(s[4],s[5],s[6]).length(),h=va.set(s[8],s[9],s[10]).length();r<0&&(a=-a),As.copy(this);let u=1/a,d=1/l,g=1/h;return As.elements[0]*=u,As.elements[1]*=u,As.elements[2]*=u,As.elements[4]*=d,As.elements[5]*=d,As.elements[6]*=d,As.elements[8]*=g,As.elements[9]*=g,As.elements[10]*=g,e.setFromRotationMatrix(As),n.x=a,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,a,l=ms,h=!1){let u=this.elements,d=2*r/(e-t),g=2*r/(n-s),x=(e+t)/(e-t),m=(n+s)/(n-s),w,D;if(h)w=r/(a-r),D=a*r/(a-r);else if(l===ms)w=-(a+r)/(a-r),D=-2*a*r/(a-r);else if(l===za)w=-a/(a-r),D=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=x,u[12]=0,u[1]=0,u[5]=g,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=w,u[14]=D,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=ms,h=!1){let u=this.elements,d=2/(e-t),g=2/(n-s),x=-(e+t)/(e-t),m=-(n+s)/(n-s),w,D;if(h)w=1/(a-r),D=a/(a-r);else if(l===ms)w=-2/(a-r),D=-(a+r)/(a-r);else if(l===za)w=-1/(a-r),D=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=0,u[12]=x,u[1]=0,u[5]=g,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=w,u[14]=D,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},va=new pt,As=new yn,U0=new pt(0,0,0),F0=new pt(1,1,1),vr=new pt,Dl=new pt,ns=new pt,ed=new yn,nd=new Ri,xs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],d=s[9],g=s[2],x=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(x,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Fn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:xn("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ed,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nd.setFromEuler(this),this.setFromQuaternion(nd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},O0=0,id=new pt,Ma=new Ri,sr=new yn,Nl=new pt,po=new pt,B0=new pt,z0=new Ri,sd=new pt(1,0,0),rd=new pt(0,1,0),ad=new pt(0,0,1),od={type:"added"},k0={type:"removed"},ba={type:"childadded",child:null},lu={type:"childremoved",child:null},cu=!0,hu=!0,ji=class i extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new pt,e=new xs,n=new Ri,s=new pt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yn},normalMatrix:{value:new Sn}}),this.matrix=new yn,this.matrixWorld=new yn,this.matrixAutoUpdate=cu,this.matrixWorldAutoUpdate=hu,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ma.setFromAxisAngle(t,e),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(t,e){return Ma.setFromAxisAngle(t,e),this.quaternion.premultiply(Ma),this}rotateX(t){return this.rotateOnAxis(sd,t)}rotateY(t){return this.rotateOnAxis(rd,t)}rotateZ(t){return this.rotateOnAxis(ad,t)}translateOnAxis(t,e){return id.copy(t).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sd,t)}translateY(t){return this.translateOnAxis(rd,t)}translateZ(t){return this.translateOnAxis(ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nl.copy(t):Nl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(po,Nl,this.up):sr.lookAt(Nl,po,this.up),this.quaternion.setFromRotationMatrix(sr),s&&(sr.extractRotation(s.matrixWorld),Ma.setFromRotationMatrix(sr),this.quaternion.premultiply(Ma.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(hn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(od),ba.child=t,this.dispatchEvent(ba),ba.child=null):hn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k0),lu.child=t,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sr.multiply(t.parent.matrixWorld)),t.applyMatrix4(sr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(od),ba.child=t,this.dispatchEvent(ba),ba.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,t,B0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let g=h[u];r(t.shapes,g)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),u=a(t.textures),d=a(t.images),g=a(t.shapes),x=a(t.skeletons),m=a(t.animations),w=a(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),g.length>0&&(n.shapes=g),x.length>0&&(n.skeletons=x),m.length>0&&(n.animations=m),w.length>0&&(n.nodes=w)}return n.object=s,n;function a(l){let h=[];for(let u in l){let d=l[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu=t}};ji.DEFAULT_UP=new pt(0,1,0);var Yn=class extends ji{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},Ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new pt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new pt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new pt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new pt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let D of t.hand.values()){let y=e.getJointPose(D,n),M=this._getHandJoint(u,D);y!==null&&(M.matrix.fromArray(y.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=y.radius),M.visible=y!==null}let d=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],x=d.position.distanceTo(g.position),m=.02,w=.005;u.inputState.pinching&&x>m+w?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&x<=m-w&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function uu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tn=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Vn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Vn.workingColorSpace){if(t=I0(t,1),e=Fn(e,0,1),n=Fn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=uu(a,r,t+1/3),this.g=uu(a,r,t),this.b=uu(a,r,t-1/3)}return Vn.colorSpaceToWorking(this,s),this}setStyle(t,e=ii){function n(r){r!==void 0&&parseFloat(r)<1&&xn("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:xn("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);xn("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ii){let n=vp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):xn("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}copyLinearToSRGB(t){return this.r=Oa(t.r),this.g=Oa(t.g),this.b=Oa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return Vn.workingToColorSpace(Xi.copy(this),t),Math.round(Fn(Xi.r*255,0,255))*65536+Math.round(Fn(Xi.g*255,0,255))*256+Math.round(Fn(Xi.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vn.workingColorSpace){Vn.workingToColorSpace(Xi.copy(this),e);let n=Xi.r,s=Xi.g,r=Xi.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,u,d=(l+a)/2;if(l===a)h=0,u=0;else{let g=a-l;switch(u=d<=.5?g/(a+l):g/(2-a-l),a){case n:h=(s-r)/g+(s<r?6:0);break;case s:h=(r-n)/g+2;break;case r:h=(n-s)/g+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,e=Vn.workingColorSpace){return Vn.workingToColorSpace(Xi.copy(this),e),t.r=Xi.r,t.g=Xi.g,t.b=Xi.b,t}getStyle(t=ii){Vn.workingToColorSpace(Xi.copy(this),t);let e=Xi.r,n=Xi.g,s=Xi.b;return t!==ii?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Es),this.setHSL(Es.h+t,Es.s+e,Es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Es),t.getHSL(Wr),Es.s===0&&(Es.h=Wr.h),Wr.s===0&&(Wr.h=Es.h);let n=iu(Es.h,Wr.h,e),s=iu(Es.s,Wr.s,e),r=iu(Es.l,Wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xi=new Tn;Tn.NAMES=vp;var Lo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Tn(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wa=class extends ji{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Rs=new pt,rr=new pt,fu=new pt,ar=new pt,Sa=new pt,wa=new pt,ld=new pt,du=new pt,pu=new pt,mu=new pt,gu=new ti,xu=new ti,_u=new ti,Xa=class i{constructor(t=new pt,e=new pt,n=new pt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rs.subVectors(t,e),s.cross(Rs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rs.subVectors(s,e),rr.subVectors(n,e),fu.subVectors(t,e);let a=Rs.dot(Rs),l=Rs.dot(rr),h=Rs.dot(fu),u=rr.dot(rr),d=rr.dot(fu),g=a*u-l*l;if(g===0)return r.set(0,0,0),null;let x=1/g,m=(u*h-l*d)*x,w=(a*d-l*h)*x;return r.set(1-m-w,w,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(t,e,n,s,r,a,l,h){return this.getBarycoord(t,e,n,s,ar)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ar.x),h.addScaledVector(a,ar.y),h.addScaledVector(l,ar.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return gu.setScalar(0),xu.setScalar(0),_u.setScalar(0),gu.fromBufferAttribute(t,e),xu.fromBufferAttribute(t,n),_u.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gu,r.x),a.addScaledVector(xu,r.y),a.addScaledVector(_u,r.z),a}static isFrontFacing(t,e,n,s){return Rs.subVectors(n,e),rr.subVectors(t,e),Rs.cross(rr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rs.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),Rs.cross(rr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Sa.subVectors(s,n),wa.subVectors(r,n),du.subVectors(t,n);let h=Sa.dot(du),u=wa.dot(du);if(h<=0&&u<=0)return e.copy(n);pu.subVectors(t,s);let d=Sa.dot(pu),g=wa.dot(pu);if(d>=0&&g<=d)return e.copy(s);let x=h*g-d*u;if(x<=0&&h>=0&&d<=0&&h-d>0)return a=h/(h-d),e.copy(n).addScaledVector(Sa,a);mu.subVectors(t,r);let m=Sa.dot(mu),w=wa.dot(mu);if(w>=0&&m<=w)return e.copy(r);let D=m*u-h*w;if(D<=0&&u>=0&&w<=0)return l=u/(u-w),e.copy(n).addScaledVector(wa,l);let y=d*w-m*g;if(y<=0&&g-d>=0&&m-w>=0)return ld.subVectors(r,s),l=(g-d)/(g-d+(m-w)),e.copy(s).addScaledVector(ld,l);let M=1/(y+D+x);return a=D*M,l=x*M,e.copy(n).addScaledVector(Sa,a).addScaledVector(wa,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},as=class{constructor(t=new pt(1/0,1/0,1/0),e=new pt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Cs):Cs.fromBufferAttribute(r,a),Cs.applyMatrix4(t.matrixWorld),this.expandByPoint(Cs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ul.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ul.copy(n.boundingBox)),Ul.applyMatrix4(t.matrixWorld),this.union(Ul)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Cs),Cs.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(mo),Fl.subVectors(this.max,mo),Ta.subVectors(t.a,mo),Aa.subVectors(t.b,mo),Ea.subVectors(t.c,mo),!yu(V0,Ta,Aa,Ea,Fl)))return!1;Mr.subVectors(Aa,Ta),br.subVectors(Ea,Aa),Xr.subVectors(Ta,Ea);let e=[0,-Mr.z,Mr.y,0,-br.z,br.y,0,-Xr.z,Xr.y,Mr.z,0,-Mr.x,br.z,0,-br.x,Xr.z,0,-Xr.x,-Mr.y,Mr.x,0,-br.y,br.x,0,-Xr.y,Xr.x,0];return yu(e,Ta,Aa,Ea,Fl)?(Ol.crossVectors(Mr,br),e=[Ol.x,Ol.y,Ol.z],yu(e,Ta,Aa,Ea,Fl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(or),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},or=[new pt,new pt,new pt,new pt,new pt,new pt,new pt,new pt],Cs=new pt,Ul=new as,Ta=new pt,Aa=new pt,Ea=new pt,Mr=new pt,br=new pt,Xr=new pt,mo=new pt,Fl=new pt,Ol=new pt,qr=new pt,V0=[1,0,0,0,1,0,0,0,1];function yu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qr.fromArray(i,r);let l=s.x*Math.abs(qr.x)+s.y*Math.abs(qr.y)+s.z*Math.abs(qr.z),h=t.dot(qr),u=e.dot(qr),d=n.dot(qr);if(Math.max(-Math.max(h,u,d),Math.min(h,u,d))>l)return!1}return!0}var wi=new pt,Bl=new ae,H0=0,gs=class extends Xs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ff,this.updateRanges=[],this.gpuType=cs,this.version=0,this._normalizationScale=t!==void 0?Nh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bl.fromBufferAttribute(this,e),Bl.applyMatrix3(t),this.setXY(e,Bl.x,Bl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)wi.fromBufferAttribute(this,e),wi.applyMatrix3(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)wi.fromBufferAttribute(this,e),wi.applyMatrix4(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wi.fromBufferAttribute(this,e),wi.applyNormalMatrix(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wi.fromBufferAttribute(this,e),wi.transformDirection(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_p(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yp(t,this.array)}};var Do=class extends gs{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var No=class extends gs{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Cn=class extends gs{constructor(t,e,n){super(new Float32Array(t),e,n)}},W0=new as,go=new pt,vu=new pt,qs=class{constructor(t=new pt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):W0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(vu)),this.expandByPoint(go.copy(t.center).sub(vu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},X0=0,ps=new yn,Mu=new ji,Ra=new pt,is=new as,xo=new as,Gs=new pt,zl=new pt,kl=new pt,Ci=class i extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(R0(t)?No:Do)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Sn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ps.makeRotationFromQuaternion(t),this.applyMatrix4(ps),this}rotateX(t){return ps.makeRotationX(t),this.applyMatrix4(ps),this}rotateY(t){return ps.makeRotationY(t),this.applyMatrix4(ps),this}rotateZ(t){return ps.makeRotationZ(t),this.applyMatrix4(ps),this}translate(t,e,n){return ps.makeTranslation(t,e,n),this.applyMatrix4(ps),this}scale(t,e,n){return ps.makeScale(t,e,n),this.applyMatrix4(ps),this}lookAt(t){return Mu.lookAt(t),Mu.updateMatrix(),this.applyMatrix4(Mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Cn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&xn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){hn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new pt(-1/0,-1/0,-1/0),new pt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];is.setFromBufferAttribute(r),this.morphTargetsRelative?(zl.addVectors(this.boundingBox.min,is.min),kl.addVectors(this.boundingBox.max,is.max),this.boundingBox.expandByPoint(zl),this.boundingBox.expandByPoint(kl)):(this.boundingBox.expandByPoint(is.min),this.boundingBox.expandByPoint(is.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&hn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){hn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new pt,1/0);return}if(t){let n=this.boundingSphere.center;if(is.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];xo.setFromBufferAttribute(l),this.morphTargetsRelative?(zl.addVectors(is.min,xo.min),kl.addVectors(is.max,xo.max),is.expandByPoint(zl),is.expandByPoint(kl)):(is.expandByPoint(xo.min),is.expandByPoint(xo.max))}is.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Gs.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gs));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let u=0,d=l.count;u<d;u++)Gs.fromBufferAttribute(l,u),h&&(Ra.fromBufferAttribute(t,u),Gs.add(Ra)),s=Math.max(s,n.distanceToSquared(Gs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&hn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){hn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gs(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(n.count);for(let ot=0;ot<n.count;ot++)l[ot]=new pt,h[ot]=new pt;let d=new pt,g=new pt,x=new pt,m=new ae,w=new ae,D=new ae,y=new pt,M=new pt;function B(ot,q,ft){u[ot]=u[q]=u[ft]=1,d.fromBufferAttribute(n,ot),g.fromBufferAttribute(n,q),x.fromBufferAttribute(n,ft),m.fromBufferAttribute(r,ot),w.fromBufferAttribute(r,q),D.fromBufferAttribute(r,ft),g.sub(d),x.sub(d),w.sub(m),D.sub(m);let gt=1/(w.x*D.y-D.x*w.y);isFinite(gt)&&(y.copy(g).multiplyScalar(D.y).addScaledVector(x,-w.y).multiplyScalar(gt),M.copy(x).multiplyScalar(w.x).addScaledVector(g,-D.x).multiplyScalar(gt),l[ot].add(y),l[q].add(y),l[ft].add(y),h[ot].add(M),h[q].add(M),h[ft].add(M))}let k=this.groups;k.length===0&&(k=[{start:0,count:t.count}]);for(let ot=0,q=k.length;ot<q;++ot){let ft=k[ot],gt=ft.start,lt=ft.count;for(let vt=gt,Et=Math.min(t.count,gt+lt);vt<Et;vt+=3)B(t.getX(vt+0),t.getX(vt+1),t.getX(vt+2))}let U=new pt,H=new pt,A=new pt,S=new pt;function O(ot){A.fromBufferAttribute(s,ot),S.copy(A);let q=l[ot];U.copy(q),U.sub(A.multiplyScalar(A.dot(q))).normalize(),U.lengthSq()===0&&(Math.abs(S.x)<.9?U.set(1,0,0):U.set(0,1,0),U.crossVectors(S,U).normalize()),H.crossVectors(S,q);let gt=H.dot(h[ot])<0?-1:1;a.setXYZW(ot,U.x,U.y,U.z,gt)}for(let ot=0,q=n.count;ot<q;++ot)u[ot]&&O(ot);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gs(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let x=0,m=n.count;x<m;x++)n.setXYZ(x,0,0,0);let s=new pt,r=new pt,a=new pt,l=new pt,h=new pt,u=new pt,d=new pt,g=new pt;if(t)for(let x=0,m=t.count;x<m;x+=3){let w=t.getX(x+0),D=t.getX(x+1),y=t.getX(x+2);s.fromBufferAttribute(e,w),r.fromBufferAttribute(e,D),a.fromBufferAttribute(e,y),d.subVectors(a,r),g.subVectors(s,r),d.cross(g),l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,y),l.add(d),h.add(d),u.add(d),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(D,h.x,h.y,h.z),n.setXYZ(y,u.x,u.y,u.z)}else for(let x=0,m=e.count;x<m;x+=3)s.fromBufferAttribute(e,x+0),r.fromBufferAttribute(e,x+1),a.fromBufferAttribute(e,x+2),d.subVectors(a,r),g.subVectors(s,r),d.cross(g),n.setXYZ(x+0,d.x,d.y,d.z),n.setXYZ(x+1,d.x,d.y,d.z),n.setXYZ(x+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gs.fromBufferAttribute(t,e),Gs.normalize(),t.setXYZ(e,Gs.x,Gs.y,Gs.z)}toNonIndexed(){function t(l,h){let u=l.array,d=l.itemSize,g=l.normalized,x=new u.constructor(h.length*d),m=0,w=0;for(let D=0,y=h.length;D<y;D++){l.isInterleavedBufferAttribute?m=h[D]*l.data.stride+l.offset:m=h[D]*d;for(let M=0;M<d;M++)x[w++]=u[m++]}return new gs(x,d,g)}if(this.index===null)return xn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,g=u.length;d<g;d++){let x=u[d],m=t(x,n);h.push(m)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let g=0,x=u.length;g<x;g++){let m=u[g];d.push(m.toJSON(t.data))}d.length>0&&(s[h]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let d=s[u];this.setAttribute(u,d.clone(e))}let r=t.morphAttributes;for(let u in r){let d=[],g=r[u];for(let x=0,m=g.length;x<m;x++)d.push(g[x].clone(e));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,d=a.length;u<d;u++){let g=a[u];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ff,this.updateRanges=[],this.version=0,this.uuid=Lr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Lr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $i=new pt,Uo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Nh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$i.fromBufferAttribute(this,e),$i.applyMatrix4(t),this.setXYZ(e,$i.x,$i.y,$i.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$i.fromBufferAttribute(this,e),$i.applyNormalMatrix(t),this.setXYZ(e,$i.x,$i.y,$i.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$i.fromBufferAttribute(this,e),$i.transformDirection(t),this.setXYZ(e,$i.x,$i.y,$i.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new gs(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_p(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yp(t,this.data.array)}},bu=new pt,q0=new pt,Y0=new Sn,ss=class{constructor(t=new pt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bu.subVectors(n,e).cross(q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Y0.getNormalMatrix(t),s=this.coplanarPoint(bu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Z0=0,Ys=class extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Ka,this.side=Cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qu,this.blendDst=Yu,this.blendEquation=aa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tn(0,0,0),this.blendAlpha=0,this.depthFunc=Ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uc,this.stencilZFail=uc,this.stencilZPass=uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){xn(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xn(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tn().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ss().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qa=class extends Ys{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Tn(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ca,_o=new pt,Pa=new pt,Ia=new pt,La=new ae,yo=new ae,Mp=new yn,Gl=new pt,vo=new pt,Vl=new pt,hd=new ae,Su=new ae,ud=new ae,Fo=class extends ji{constructor(t=new qa){if(super(),this.isSprite=!0,this.type="Sprite",Ca===void 0){Ca=new Ci;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tc(e,5);Ca.setIndex([0,1,2,0,2,3]),Ca.setAttribute("position",new Uo(n,3,0,!1)),Ca.setAttribute("uv",new Uo(n,2,3,!1))}this.geometry=Ca,this.material=t,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&hn('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pa.setFromMatrixScale(this.matrixWorld),Mp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ia.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pa.multiplyScalar(-Ia.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Hl(Gl.set(-.5,-.5,0),Ia,a,Pa,s,r),Hl(vo.set(.5,-.5,0),Ia,a,Pa,s,r),Hl(Vl.set(.5,.5,0),Ia,a,Pa,s,r),hd.set(0,0),Su.set(1,0),ud.set(1,1);let l=t.ray.intersectTriangle(Gl,vo,Vl,!1,_o);if(l===null&&(Hl(vo.set(-.5,.5,0),Ia,a,Pa,s,r),Su.set(0,1),l=t.ray.intersectTriangle(Gl,Vl,vo,!1,_o),l===null))return;let h=t.ray.origin.distanceTo(_o);h<t.near||h>t.far||e.push({distance:h,point:_o.clone(),uv:Xa.getInterpolation(_o,Gl,vo,Vl,hd,Su,ud,new ae),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Hl(i,t,e,n,s,r){La.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(yo.x=r*La.x-s*La.y,yo.y=s*La.x+r*La.y):yo.copy(La),i.copy(t),i.x+=yo.x,i.y+=yo.y,i.applyMatrix4(Mp)}var lr=new pt,wu=new pt,Wl=new pt,Xl=new pt,Oo=class{constructor(t=new pt,e=new pt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,lr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=lr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(lr.copy(this.origin).addScaledVector(this.direction,e),lr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wu.copy(t).add(e).multiplyScalar(.5),Wl.copy(e).sub(t).normalize(),Xl.copy(this.origin).sub(wu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wl),l=Xl.dot(this.direction),h=-Xl.dot(Wl),u=Xl.lengthSq(),d=Math.abs(1-a*a),g,x,m,w;if(d>0)if(g=a*h-l,x=a*l-h,w=r*d,g>=0)if(x>=-w)if(x<=w){let D=1/d;g*=D,x*=D,m=g*(g+a*x+2*l)+x*(a*g+x+2*h)+u}else x=r,g=Math.max(0,-(a*x+l)),m=-g*g+x*(x+2*h)+u;else x=-r,g=Math.max(0,-(a*x+l)),m=-g*g+x*(x+2*h)+u;else x<=-w?(g=Math.max(0,-(-a*r+l)),x=g>0?-r:Math.min(Math.max(-r,-h),r),m=-g*g+x*(x+2*h)+u):x<=w?(g=0,x=Math.min(Math.max(-r,-h),r),m=x*(x+2*h)+u):(g=Math.max(0,-(a*r+l)),x=g>0?r:Math.min(Math.max(-r,-h),r),m=-g*g+x*(x+2*h)+u);else x=a>0?-r:r,g=Math.max(0,-(a*x+l)),m=-g*g+x*(x+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(wu).addScaledVector(Wl,x),m}intersectSphere(t,e){if(t.radius<0)return null;lr.subVectors(t.center,this.origin);let n=lr.dot(this.direction),s=lr.dot(lr)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,h,u=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,x=this.origin;return u>=0?(n=(t.min.x-x.x)*u,s=(t.max.x-x.x)*u):(n=(t.max.x-x.x)*u,s=(t.min.x-x.x)*u),d>=0?(r=(t.min.y-x.y)*d,a=(t.max.y-x.y)*d):(r=(t.max.y-x.y)*d,a=(t.min.y-x.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(l=(t.min.z-x.z)*g,h=(t.max.z-x.z)*g):(l=(t.max.z-x.z)*g,h=(t.min.z-x.z)*g),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,lr)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,d=l.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,w=e.x-a.x,D=e.y-a.y,y=e.z-a.z,M=n.x-a.x,B=n.y-a.y,k=n.z-a.z,U=Math.abs(h),H=Math.abs(u),A=Math.abs(d),S,O,ot,q,ft,gt,lt,vt,Et,Ft,wt,Yt;if(U>=H&&U>=A?(ot=h,gt=g,Et=w,Yt=M,h>=0?(S=u,O=d,q=x,ft=m,lt=D,vt=y,Ft=B,wt=k):(S=d,O=u,q=m,ft=x,lt=y,vt=D,Ft=k,wt=B)):H>=A?(ot=u,gt=x,Et=D,Yt=B,u>=0?(S=d,O=h,q=m,ft=g,lt=y,vt=w,Ft=k,wt=M):(S=h,O=d,q=g,ft=m,lt=w,vt=y,Ft=M,wt=k)):(ot=d,gt=m,Et=y,Yt=k,d>=0?(S=h,O=u,q=g,ft=x,lt=w,vt=D,Ft=M,wt=B):(S=u,O=h,q=x,ft=g,lt=D,vt=w,Ft=B,wt=M)),ot===0)return null;let It=S/ot,_t=O/ot,me=1/ot,Pe=q-It*gt,Ke=ft-_t*gt,Lt=lt-It*Et,le=vt-_t*Et,Ue=Ft-It*Yt,ve=wt-_t*Yt,fe=Ue*le-ve*Lt,tn=Pe*ve-Ke*Ue,Jn=Lt*Ke-le*Pe;if(s){if(fe<0||tn<0||Jn<0)return null}else if((fe<0||tn<0||Jn<0)&&(fe>0||tn>0||Jn>0))return null;let ze=fe+tn+Jn;if(ze===0)return null;let wn=me*(fe*gt+tn*Et+Jn*Yt);return(ze>0?wn<0:wn>0)?null:this.at(wn/ze,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fi=class extends Ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fd=new yn,Yr=new Oo,ql=new qs,dd=new pt,Yl=new pt,Zl=new pt,$l=new pt,pd=new pt,md=new pt,gd=new pt,Jl=new ae,Kl=new ae,jl=new ae,Tu=new ti,Ql=new ti,xd=new pt,tc=new pt,ni=class extends ji{constructor(t=new Ci,e=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let h=this.morphTargetInfluences;if(a&&h){Ql.setScalar(0);for(let u=0,d=a.length;u<d;u++){let g=h[u];g!==0&&(Tu.fromBufferAttribute(a[u],e),l?Ql.addScaledVector(Tu,g):Ql.addScaledVector(Tu.sub(n),g))}n.add(Ql)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ql.copy(n.boundingSphere),ql.applyMatrix4(r),Yr.copy(t.ray).recast(t.near),!(ql.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(ql,dd)===null||Yr.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(fd.copy(r).invert(),Yr.copy(t.ray).applyMatrix4(fd),!(n.boundingBox!==null&&Yr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,d=r.attributes.uv1,g=r.attributes.normal,x=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let w=0,D=x.length;w<D;w++){let y=x[w],M=a[y.materialIndex],B=Math.max(y.start,m.start),k=Math.min(l.count,Math.min(y.start+y.count,m.start+m.count));for(let U=B,H=k;U<H;U+=3){let A=l.getX(U),S=l.getX(U+1),O=l.getX(U+2);s=ec(this,M,t,n,u,d,g,A,S,O),s&&(s.faceIndex=Math.floor(U/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let w=Math.max(0,m.start),D=Math.min(l.count,m.start+m.count);for(let y=w,M=D;y<M;y+=3){let B=l.getX(y),k=l.getX(y+1),U=l.getX(y+2);s=ec(this,a,t,n,u,d,g,B,k,U),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let w=0,D=x.length;w<D;w++){let y=x[w],M=a[y.materialIndex],B=Math.max(y.start,m.start),k=Math.min(h.count,Math.min(y.start+y.count,m.start+m.count));for(let U=B,H=k;U<H;U+=3){let A=U,S=U+1,O=U+2;s=ec(this,M,t,n,u,d,g,A,S,O),s&&(s.faceIndex=Math.floor(U/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let w=Math.max(0,m.start),D=Math.min(h.count,m.start+m.count);for(let y=w,M=D;y<M;y+=3){let B=y,k=y+1,U=y+2;s=ec(this,a,t,n,u,d,g,B,k,U),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function $0(i,t,e,n,s,r,a,l){let h;if(t.side===Gi?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,t.side===Cr,l),h===null)return null;tc.copy(l),tc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(tc);return u<e.near||u>e.far?null:{distance:u,point:tc.clone(),object:i}}function ec(i,t,e,n,s,r,a,l,h,u){i.getVertexAttribute("position",l,Yl),i.getVertexAttribute("position",h,Zl),i.getVertexAttribute("position",u,$l);let d=$0(i,t,e,n,Yl,Zl,$l,xd);if(d){let g=new pt;Xa.getBarycoord(xd,Yl,Zl,$l,g),s&&(i.getVertexAttribute("uv",l,Jl),i.getVertexAttribute("uv",h,Kl),i.getVertexAttribute("uv",u,jl),d.uv=new ae().addScaledVector(Jl,g.x).addScaledVector(Kl,g.y).addScaledVector(jl,g.z)),r&&(i.getVertexAttribute("uv1",l,Jl),i.getVertexAttribute("uv1",h,Kl),i.getVertexAttribute("uv1",u,jl),d.uv1=new ae().addScaledVector(Jl,g.x).addScaledVector(Kl,g.y).addScaledVector(jl,g.z)),a&&(i.getVertexAttribute("normal",l,pd),i.getVertexAttribute("normal",h,md),i.getVertexAttribute("normal",u,gd),d.normal=new pt().addScaledVector(pd,g.x).addScaledVector(md,g.y).addScaledVector(gd,g.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let x={a:l,b:h,c:u,normal:new pt,materialIndex:0};Xa.getNormal(Yl,Zl,$l,x.normal),d.face=x,d.barycoord=g}return d}var Jr=class extends Ki{constructor(t=null,e=1,n=1,s,r,a,l,h,u=gi,d=gi,g,x){super(null,a,l,h,u,d,s,r,g,x),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bo=class extends gs{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Da=new yn,_d=new yn,nc=[],yd=new as,J0=new yn,Mo=new ni,bo=new qs,xi=class extends ni{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Da),yd.copy(t.boundingBox).applyMatrix4(Da),this.boundingBox.union(yd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Da),bo.copy(t.boundingSphere).applyMatrix4(Da),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Da),_d.multiplyMatrices(n,Da),Mo.matrixWorld=_d,Mo.raycast(t,nc);for(let a=0,l=nc.length;a<l;a++){let h=nc[a];h.instanceId=r,h.object=this,e.push(h)}nc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,Qc,cs));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zr=new qs,K0=new ae(.5,.5),ic=new pt,wr=class{constructor(t=new ss,e=new ss,n=new ss,s=new ss,r=new ss,a=new ss){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ms,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],d=r[4],g=r[5],x=r[6],m=r[7],w=r[8],D=r[9],y=r[10],M=r[11],B=r[12],k=r[13],U=r[14],H=r[15];if(s[0].setComponents(u-a,m-d,M-w,H-B).normalize(),s[1].setComponents(u+a,m+d,M+w,H+B).normalize(),s[2].setComponents(u+l,m+g,M+D,H+k).normalize(),s[3].setComponents(u-l,m-g,M-D,H-k).normalize(),n)s[4].setComponents(h,x,y,U).normalize(),s[5].setComponents(u-h,m-x,M-y,H-U).normalize();else if(s[4].setComponents(u-h,m-x,M-y,H-U).normalize(),e===ms)s[5].setComponents(u+h,m+x,M+y,H+U).normalize();else if(e===za)s[5].setComponents(h,x,y,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(t){Zr.center.set(0,0,0);let e=K0.distanceTo(t.center);return Zr.radius=.7071067811865476+e,Zr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ic.x=s.normal.x>0?t.max.x:t.min.x,ic.y=s.normal.y>0?t.max.y:t.min.y,ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vd=new yn,Ac=class i{constructor(){this.coordinateSystem=ms,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new wr),n[s].setFromProjectionMatrix(vd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new wr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zo=class extends Ki{constructor(t=[],e=dr,n,s,r,a,l,h,u,d){super(t,e,n,s,r,a,l,h,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ki=class extends Ki{constructor(t,e,n,s,r,a,l,h,u){super(t,e,n,s,r,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hr=class extends Ki{constructor(t,e,n=Is,s,r,a,l=gi,h=gi,u,d=Ws,g=1){if(d!==Ws&&d!==Ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:g};super(x,s,r,a,l,h,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ga(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ko=class extends hr{constructor(t,e=Is,n=dr,s,r,a=gi,l=gi,h,u=Ws){let d={width:t,height:t,depth:1},g=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,l,h,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Go=class extends Ki{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zs=class i extends Ci{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],g=[],x=0,m=0;w("z","y","x",-1,-1,n,e,t,a,r,0),w("z","y","x",1,-1,n,e,-t,a,r,1),w("x","z","y",1,1,t,n,e,s,a,2),w("x","z","y",1,-1,t,n,-e,s,a,3),w("x","y","z",1,-1,t,e,n,s,r,4),w("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Cn(u,3)),this.setAttribute("normal",new Cn(d,3)),this.setAttribute("uv",new Cn(g,2));function w(D,y,M,B,k,U,H,A,S,O,ot){let q=U/S,ft=H/O,gt=U/2,lt=H/2,vt=A/2,Et=S+1,Ft=O+1,wt=0,Yt=0,It=new pt;for(let _t=0;_t<Ft;_t++){let me=_t*ft-lt;for(let Pe=0;Pe<Et;Pe++){let Ke=Pe*q-gt;It[D]=Ke*B,It[y]=me*k,It[M]=vt,u.push(It.x,It.y,It.z),It[D]=0,It[y]=0,It[M]=A>0?1:-1,d.push(It.x,It.y,It.z),g.push(Pe/S),g.push(1-_t/O),wt+=1}}for(let _t=0;_t<O;_t++)for(let me=0;me<S;me++){let Pe=x+me+Et*_t,Ke=x+me+Et*(_t+1),Lt=x+(me+1)+Et*(_t+1),le=x+(me+1)+Et*_t;h.push(Pe,Ke,le),h.push(Ke,Lt,le),Yt+=6}l.addGroup(m,Yt,ot),m+=Yt,x+=wt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Kr=class i extends Ci{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],h=[],u=[],d=e/2,g=Math.PI/2*t,x=e,m=2*g+x,w=n*2+r,D=s+1,y=new pt,M=new pt;for(let B=0;B<=w;B++){let k=0,U=0,H=0,A=0;if(B<=n){let ot=B/n,q=ot*Math.PI/2;U=-d-t*Math.cos(q),H=t*Math.sin(q),A=-t*Math.cos(q),k=ot*g}else if(B<=n+r){let ot=(B-n)/r;U=-d+ot*e,H=t,A=0,k=g+ot*x}else{let ot=(B-n-r)/n,q=ot*Math.PI/2;U=d+t*Math.sin(q),H=t*Math.cos(q),A=t*Math.sin(q),k=g+x+ot*g}let S=Math.max(0,Math.min(1,k/m)),O=0;B===0?O=-.5/s:B===w&&(O=.5/s);for(let ot=0;ot<=s;ot++){let q=ot/s,ft=q*Math.PI*2,gt=Math.sin(ft),lt=Math.cos(ft);M.x=-H*lt,M.y=U,M.z=H*gt,l.push(M.x,M.y,M.z),y.set(-H*lt,A,H*gt),y.normalize(),h.push(y.x,y.y,y.z),u.push(q+O,S)}if(B>0){let ot=(B-1)*D;for(let q=0;q<s;q++){let ft=ot+q,gt=ot+q+1,lt=B*D+q,vt=B*D+q+1;a.push(ft,gt,lt),a.push(gt,vt,lt)}}}this.setIndex(a),this.setAttribute("position",new Cn(l,3)),this.setAttribute("normal",new Cn(h,3)),this.setAttribute("uv",new Cn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ur=class i extends Ci{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],h=[],u=new pt,d=new ae;a.push(0,0,0),l.push(0,0,1),h.push(.5,.5);for(let g=0,x=3;g<=e;g++,x+=3){let m=n+g/e*s;u.x=t*Math.cos(m),u.y=t*Math.sin(m),a.push(u.x,u.y,u.z),l.push(0,0,1),d.x=(a[x]/t+1)/2,d.y=(a[x+1]/t+1)/2,h.push(d.x,d.y)}for(let g=1;g<=e;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new Cn(a,3)),this.setAttribute("normal",new Cn(l,3)),this.setAttribute("uv",new Cn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$s=class i extends Ci{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let d=[],g=[],x=[],m=[],w=0,D=[],y=n/2,M=0;B(),a===!1&&(t>0&&k(!0),e>0&&k(!1)),this.setIndex(d),this.setAttribute("position",new Cn(g,3)),this.setAttribute("normal",new Cn(x,3)),this.setAttribute("uv",new Cn(m,2));function B(){let U=new pt,H=new pt,A=0,S=(e-t)/n;for(let O=0;O<=r;O++){let ot=[],q=O/r,ft=q*(e-t)+t;for(let gt=0;gt<=s;gt++){let lt=gt/s,vt=lt*h+l,Et=Math.sin(vt),Ft=Math.cos(vt);H.x=ft*Et,H.y=-q*n+y,H.z=ft*Ft,g.push(H.x,H.y,H.z),U.set(Et,S,Ft).normalize(),x.push(U.x,U.y,U.z),m.push(lt,1-q),ot.push(w++)}D.push(ot)}for(let O=0;O<s;O++)for(let ot=0;ot<r;ot++){let q=D[ot][O],ft=D[ot+1][O],gt=D[ot+1][O+1],lt=D[ot][O+1];(t>0||ot!==0)&&(d.push(q,ft,lt),A+=3),(e>0||ot!==r-1)&&(d.push(ft,gt,lt),A+=3)}u.addGroup(M,A,0),M+=A}function k(U){let H=w,A=new ae,S=new pt,O=0,ot=U===!0?t:e,q=U===!0?1:-1;for(let gt=1;gt<=s;gt++)g.push(0,y*q,0),x.push(0,q,0),m.push(.5,.5),w++;let ft=w;for(let gt=0;gt<=s;gt++){let vt=gt/s*h+l,Et=Math.cos(vt),Ft=Math.sin(vt);S.x=ot*Ft,S.y=y*q,S.z=ot*Et,g.push(S.x,S.y,S.z),x.push(0,q,0),A.x=Et*.5+.5,A.y=Ft*.5*q+.5,m.push(A.x,A.y),w++}for(let gt=0;gt<s;gt++){let lt=H+gt,vt=ft+gt;U===!0?d.push(vt,vt+1,lt):d.push(vt+1,vt,lt),O+=3}u.addGroup(M,O,U===!0?1:2),M+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jr=class i extends $s{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var os=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xn("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let d=n[s],x=n[s+1]-d,m=(a-d)/x;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=e||(a.isVector2?new ae:new pt);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new pt,s=[],r=[],a=[],l=new pt,h=new yn;for(let m=0;m<=t;m++){let w=m/t;s[m]=this.getTangentAt(w,new pt)}r[0]=new pt,a[0]=new pt;let u=Number.MAX_VALUE,d=Math.abs(s[0].x),g=Math.abs(s[0].y),x=Math.abs(s[0].z);d<=u&&(u=d,n.set(1,0,0)),g<=u&&(u=g,n.set(0,1,0)),x<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let w=Math.acos(Fn(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(h.makeRotationAxis(l,w))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Fn(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(m=-m);for(let w=1;w<=t;w++)r[w].applyMatrix4(h.makeRotationAxis(s[w],m*w)),a[w].crossVectors(s[w],r[w])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ya=class extends os{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new ae){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),g=Math.sin(this.aRotation),x=h-this.aX,m=u-this.aY;h=x*d-m*g+this.aX,u=x*g+m*d+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ec=class extends Ya{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mf(){let i=0,t=0,e=0,n=0;function s(r,a,l,h){i=r,t=l,e=-3*r+3*a-2*l-h,n=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,u){s(a,l,u*(l-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,u,d,g){let x=(a-r)/u-(l-r)/(u+d)+(l-a)/d,m=(l-a)/d-(h-a)/(d+g)+(h-l)/g;x*=d,m*=d,s(a,l,x,m)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Md=new pt,bd=new pt,Au=new mf,Eu=new mf,Ru=new mf,Rc=class extends os{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new pt){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,d;this.closed||l>0?u=s[(l-1)%r]:(bd.subVectors(s[0],s[1]).add(s[0]),u=bd);let g=s[l%r],x=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(Md.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Md),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,w=Math.pow(u.distanceToSquared(g),m),D=Math.pow(g.distanceToSquared(x),m),y=Math.pow(x.distanceToSquared(d),m);D<1e-4&&(D=1),w<1e-4&&(w=D),y<1e-4&&(y=D),Au.initNonuniformCatmullRom(u.x,g.x,x.x,d.x,w,D,y),Eu.initNonuniformCatmullRom(u.y,g.y,x.y,d.y,w,D,y),Ru.initNonuniformCatmullRom(u.z,g.z,x.z,d.z,w,D,y)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(u.x,g.x,x.x,d.x,this.tension),Eu.initCatmullRom(u.y,g.y,x.y,d.y,this.tension),Ru.initCatmullRom(u.z,g.z,x.z,d.z,this.tension));return n.set(Au.calc(h),Eu.calc(h),Ru.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,h=i*l;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*l+r*i+e}function j0(i,t){let e=1-i;return e*e*t}function Q0(i,t){return 2*(1-i)*i*t}function tm(i,t){return i*i*t}function wo(i,t,e,n){return j0(i,t)+Q0(i,e)+tm(i,n)}function em(i,t){let e=1-i;return e*e*e*t}function nm(i,t){let e=1-i;return 3*e*e*i*t}function im(i,t){return 3*(1-i)*i*i*t}function sm(i,t){return i*i*i*t}function To(i,t,e,n,s){return em(i,t)+nm(i,e)+im(i,n)+sm(i,s)}var Vo=class extends os{constructor(t=new ae,e=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ae){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(To(t,s.x,r.x,a.x,l.x),To(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cc=class extends os{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(To(t,s.x,r.x,a.x,l.x),To(t,s.y,r.y,a.y,l.y),To(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends os{constructor(t=new ae,e=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ae){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ae){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends os{constructor(t=new pt,e=new pt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends os{constructor(t=new ae,e=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ae){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wo(t,s.x,r.x,a.x),wo(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ic=class extends os{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wo(t,s.x,r.x,a.x),wo(t,s.y,r.y,a.y),wo(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends os{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ae){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],u=s[a],d=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(Sd(l,h.x,u.x,d.x,g.x),Sd(l,h.y,u.y,d.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ae().fromArray(s))}return this}},Nu=Object.freeze({__proto__:null,ArcCurve:Ec,CatmullRomCurve3:Rc,CubicBezierCurve:Vo,CubicBezierCurve3:Cc,EllipseCurve:Ya,LineCurve:Ho,LineCurve3:Pc,QuadraticBezierCurve:Wo,QuadraticBezierCurve3:Ic,SplineCurve:Xo}),Lc=class extends os{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],h=l.getLength(),u=h===0?0:1-a/h;return l.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(l);for(let u=0;u<h.length;u++){let d=h[u];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qr=class extends Lc{constructor(t){super(),this.type="Path",this.currentPoint=new ae,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ho(this.currentPoint.clone(),new ae(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wo(this.currentPoint.clone(),new ae(t,e),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new Vo(this.currentPoint.clone(),new ae(t,e),new ae(n,s),new ae(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+l,e+h,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,e+d,n,s,r,a,l,h),this}absellipse(t,e,n,s,r,a,l,h){let u=new Ya(t,e,n,s,r,a,l,h);if(this.curves.length>0){let g=u.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Tr=class extends Qr{constructor(t){super(t),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qr().fromJSON(s))}return this}};function rm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=bp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,h,u;if(n&&(r=hm(i,t,r,e)),i.length>80*e){l=i[0],h=i[1];let d=l,g=h;for(let x=e;x<s;x+=e){let m=i[x],w=i[x+1];m<l&&(l=m),w<h&&(h=w),m>d&&(d=m),w>g&&(g=w)}u=Math.max(d-l,g-h),u=u!==0?32767/u:0}return qo(r,a,e,l,h,u,0),a}function bp(i,t,e,n,s){let r;if(s===Mm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=wd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=wd(a/n|0,i[a],i[a+1],r);return r&&Za(r,r.next)&&(Zo(r),r=r.next),r}function ta(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Za(e,e.next)||mi(e.prev,e,e.next)===0)){if(Zo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&mm(i,n,s,r);let l=i;for(;i.prev!==i.next;){let h=i.prev,u=i.next;if(r?om(i,n,s,r):am(i)){t.push(h.i,i.i,u.i),Zo(i),i=u.next,l=u.next;continue}if(i=u,i===l){a?a===1?(i=lm(ta(i),t),qo(i,t,e,n,s,r,2)):a===2&&cm(i,t,e,n,s,r):qo(ta(i),t,e,n,s,r,1);break}}}function am(i){let t=i.prev,e=i,n=i.next;if(mi(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,h=e.y,u=n.y,d=Math.min(s,r,a),g=Math.min(l,h,u),x=Math.max(s,r,a),m=Math.max(l,h,u),w=n.next;for(;w!==t;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=m&&So(s,l,r,h,a,u,w.x,w.y)&&mi(w.prev,w,w.next)>=0)return!1;w=w.next}return!0}function om(i,t,e,n){let s=i.prev,r=i,a=i.next;if(mi(s,r,a)>=0)return!1;let l=s.x,h=r.x,u=a.x,d=s.y,g=r.y,x=a.y,m=Math.min(l,h,u),w=Math.min(d,g,x),D=Math.max(l,h,u),y=Math.max(d,g,x),M=Uu(m,w,t,e,n),B=Uu(D,y,t,e,n),k=i.prevZ,U=i.nextZ;for(;k&&k.z>=M&&U&&U.z<=B;){if(k.x>=m&&k.x<=D&&k.y>=w&&k.y<=y&&k!==s&&k!==a&&So(l,d,h,g,u,x,k.x,k.y)&&mi(k.prev,k,k.next)>=0||(k=k.prevZ,U.x>=m&&U.x<=D&&U.y>=w&&U.y<=y&&U!==s&&U!==a&&So(l,d,h,g,u,x,U.x,U.y)&&mi(U.prev,U,U.next)>=0))return!1;U=U.nextZ}for(;k&&k.z>=M;){if(k.x>=m&&k.x<=D&&k.y>=w&&k.y<=y&&k!==s&&k!==a&&So(l,d,h,g,u,x,k.x,k.y)&&mi(k.prev,k,k.next)>=0)return!1;k=k.prevZ}for(;U&&U.z<=B;){if(U.x>=m&&U.x<=D&&U.y>=w&&U.y<=y&&U!==s&&U!==a&&So(l,d,h,g,u,x,U.x,U.y)&&mi(U.prev,U,U.next)>=0)return!1;U=U.nextZ}return!0}function lm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Za(n,s)&&wp(n,e,e.next,s)&&Yo(n,s)&&Yo(s,n)&&(t.push(n.i,e.i,s.i),Zo(e),Zo(e.next),e=i=s),e=e.next}while(e!==i);return ta(e)}function cm(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&_m(a,l)){let h=Tp(a,l);a=ta(a,a.next),h=ta(h,h.next),qo(a,t,e,n,s,r,0),qo(h,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function hm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,h=r<a-1?t[r+1]*n:i.length,u=bp(i,l,h,n,!1);u===u.next&&(u.steiner=!0),s.push(xm(u))}s.sort(um);for(let r=0;r<s.length;r++)e=fm(s[r],e);return e}function um(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function fm(i,t){let e=dm(i,t);if(!e)return t;let n=Tp(e,i);return ta(n,n.next),ta(e,e.next)}function dm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Za(i,e))return e;do{if(Za(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,a=e.x<e.next.x?e:e.next,g===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,h=a.x,u=a.y,d=1/0;e=a;do{if(n>=e.x&&e.x>=h&&n!==e.x&&Sp(s<u?n:r,s,h,u,s<u?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);Yo(e,i)&&(g<d||g===d&&(e.x>a.x||e.x===a.x&&pm(a,e)))&&(a=e,d=g)}e=e.next}while(e!==l);return a}function pm(i,t){return mi(i.prev,i,t.prev)<0&&mi(t.next,i,i.next)<0}function mm(i,t,e,n){let s=i;do s.z===0&&(s.z=Uu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gm(s)}function gm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let u=0;u<e&&(l++,a=a.nextZ,!!a);u++);let h=e;for(;l>0||h>0&&a;)l!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Uu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sp(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function So(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&Sp(i,t,e,n,s,r,a,l)}function _m(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ym(i,t)&&(Yo(i,t)&&Yo(t,i)&&vm(i,t)&&(mi(i.prev,i,t.prev)||mi(i,t.prev,t))||Za(i,t)&&mi(i.prev,i,i.next)>0&&mi(t.prev,t,t.next)>0)}function mi(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Za(i,t){return i.x===t.x&&i.y===t.y}function wp(i,t,e,n){let s=rc(mi(i,t,e)),r=rc(mi(i,t,n)),a=rc(mi(e,n,i)),l=rc(mi(e,n,t));return!!(s!==r&&a!==l||s===0&&sc(i,e,t)||r===0&&sc(i,n,t)||a===0&&sc(e,i,n)||l===0&&sc(e,t,n))}function sc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rc(i){return i>0?1:i<0?-1:0}function ym(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Yo(i,t){return mi(i.prev,i,i.next)<0?mi(i,t,i.next)>=0&&mi(i,i.prev,t)>=0:mi(i,t,i.prev)<0||mi(i,i.next,t)<0}function vm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Tp(i,t){let e=Fu(i.i,i.x,i.y),n=Fu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wd(i,t,e,n){let s=Fu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ou=class{static triangulate(t,e,n=2){return rm(t,e,n)}},Ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Td(t),Ad(n,t);let a=t.length;e.forEach(Td);for(let h=0;h<e.length;h++)s.push(a),a+=e[h].length,Ad(n,e[h]);let l=Ou.triangulate(n,s);for(let h=0;h<l.length;h+=3)r.push(l.slice(h,h+3));return r}};function Td(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ea=class i extends Ci{constructor(t=new Tr([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];a(u)}this.setAttribute("position",new Cn(s,3)),this.setAttribute("uv",new Cn(r,2)),this.computeVertexNormals();function a(l){let h=[],u=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,x=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,w=e.bevelSize!==void 0?e.bevelSize:m-.1,D=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,M=e.extrudePath,B=e.UVGenerator!==void 0?e.UVGenerator:bm,k,U=!1,H,A,S,O;if(M){k=M.getSpacedPoints(d),U=!0,x=!1;let Xt=M.isCatmullRomCurve3?M.closed:!1;H=M.computeFrenetFrames(d,Xt),A=new pt,S=new pt,O=new pt}x||(y=0,m=0,w=0,D=0);let ot=l.extractPoints(u),q=ot.shape,ft=ot.holes;!Ps.isClockWise(q)&&(q=q.reverse());for(let Xt=0,de=ft.length;Xt<de;Xt++){let ce=ft[Xt];Ps.isClockWise(ce)&&(ft[Xt]=ce.reverse())}function lt(Xt){let ce=10000000000000001e-36,ke=Xt[0];for(let Me=1;Me<=Xt.length;Me++){let sn=Me%Xt.length,Qe=Xt[sn],In=Qe.x-ke.x,Dn=Qe.y-ke.y,On=In*In+Dn*Dn,at=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(ke.x),Math.abs(ke.y)),di=ce*at*at;if(On<=di){Xt.splice(sn,1),Me--;continue}ke=Qe}}lt(q),ft.forEach(lt);let vt=ft.length,Et=q;for(let Xt=0;Xt<vt;Xt++){let de=ft[Xt];q=q.concat(de)}function Ft(Xt,de,ce){return de||hn("ExtrudeGeometry: vec does not exist"),Xt.clone().addScaledVector(de,ce)}let wt=q.length;function Yt(Xt,de,ce){let ke,Me,sn,Qe=Xt.x-de.x,In=Xt.y-de.y,Dn=ce.x-Xt.x,On=ce.y-Xt.y,at=Qe*Qe+In*In,di=Qe*On-In*Dn;if(Math.abs(di)>Number.EPSILON){let An=Math.sqrt(at),Ve=Math.sqrt(Dn*Dn+On*On),_e=de.x-In/An,ci=de.y+Qe/An,an=ce.x-On/Ve,pn=ce.y+Dn/Ve,G=((an-_e)*On-(pn-ci)*Dn)/(Qe*On-In*Dn);ke=_e+Qe*G-Xt.x,Me=ci+In*G-Xt.y;let C=ke*ke+Me*Me;if(C<=2)return new ae(ke,Me);sn=Math.sqrt(C/2)}else{let An=!1;Qe>Number.EPSILON?Dn>Number.EPSILON&&(An=!0):Qe<-Number.EPSILON?Dn<-Number.EPSILON&&(An=!0):Math.sign(In)===Math.sign(On)&&(An=!0),An?(ke=-In,Me=Qe,sn=Math.sqrt(at)):(ke=Qe,Me=In,sn=Math.sqrt(at/2))}return new ae(ke/sn,Me/sn)}let It=[];for(let Xt=0,de=Et.length,ce=de-1,ke=Xt+1;Xt<de;Xt++,ce++,ke++)ce===de&&(ce=0),ke===de&&(ke=0),It[Xt]=Yt(Et[Xt],Et[ce],Et[ke]);let _t=[],me,Pe=It.concat();for(let Xt=0,de=vt;Xt<de;Xt++){let ce=ft[Xt];me=[];for(let ke=0,Me=ce.length,sn=Me-1,Qe=ke+1;ke<Me;ke++,sn++,Qe++)sn===Me&&(sn=0),Qe===Me&&(Qe=0),me[ke]=Yt(ce[ke],ce[sn],ce[Qe]);_t.push(me),Pe=Pe.concat(me)}let Ke;if(y===0)Ke=Ps.triangulateShape(Et,ft);else{let Xt=[],de=[];for(let ce=0;ce<y;ce++){let ke=ce/y,Me=m*Math.cos(ke*Math.PI/2),sn=w*Math.sin(ke*Math.PI/2)+D;for(let Qe=0,In=Et.length;Qe<In;Qe++){let Dn=Ft(Et[Qe],It[Qe],sn);tn(Dn.x,Dn.y,-Me),ke===0&&Xt.push(Dn)}for(let Qe=0,In=vt;Qe<In;Qe++){let Dn=ft[Qe];me=_t[Qe];let On=[];for(let at=0,di=Dn.length;at<di;at++){let An=Ft(Dn[at],me[at],sn);tn(An.x,An.y,-Me),ke===0&&On.push(An)}ke===0&&de.push(On)}}Ke=Ps.triangulateShape(Xt,de)}let Lt=Ke.length,le=w+D;for(let Xt=0;Xt<wt;Xt++){let de=x?Ft(q[Xt],Pe[Xt],le):q[Xt];U?(S.copy(H.normals[0]).multiplyScalar(de.x),A.copy(H.binormals[0]).multiplyScalar(de.y),O.copy(k[0]).add(S).add(A),tn(O.x,O.y,O.z)):tn(de.x,de.y,0)}for(let Xt=1;Xt<=d;Xt++)for(let de=0;de<wt;de++){let ce=x?Ft(q[de],Pe[de],le):q[de];U?(S.copy(H.normals[Xt]).multiplyScalar(ce.x),A.copy(H.binormals[Xt]).multiplyScalar(ce.y),O.copy(k[Xt]).add(S).add(A),tn(O.x,O.y,O.z)):tn(ce.x,ce.y,g/d*Xt)}for(let Xt=y-1;Xt>=0;Xt--){let de=Xt/y,ce=m*Math.cos(de*Math.PI/2),ke=w*Math.sin(de*Math.PI/2)+D;for(let Me=0,sn=Et.length;Me<sn;Me++){let Qe=Ft(Et[Me],It[Me],ke);tn(Qe.x,Qe.y,g+ce)}for(let Me=0,sn=ft.length;Me<sn;Me++){let Qe=ft[Me];me=_t[Me];for(let In=0,Dn=Qe.length;In<Dn;In++){let On=Ft(Qe[In],me[In],ke);U?tn(On.x,On.y+k[d-1].y,k[d-1].x+ce):tn(On.x,On.y,g+ce)}}}Ue(),ve();function Ue(){let Xt=s.length/3;if(x){let de=0,ce=wt*de;for(let ke=0;ke<Lt;ke++){let Me=Ke[ke];Jn(Me[2]+ce,Me[1]+ce,Me[0]+ce)}de=d+y*2,ce=wt*de;for(let ke=0;ke<Lt;ke++){let Me=Ke[ke];Jn(Me[0]+ce,Me[1]+ce,Me[2]+ce)}}else{for(let de=0;de<Lt;de++){let ce=Ke[de];Jn(ce[2],ce[1],ce[0])}for(let de=0;de<Lt;de++){let ce=Ke[de];Jn(ce[0]+wt*d,ce[1]+wt*d,ce[2]+wt*d)}}n.addGroup(Xt,s.length/3-Xt,0)}function ve(){let Xt=s.length/3,de=0;fe(Et,de),de+=Et.length;for(let ce=0,ke=ft.length;ce<ke;ce++){let Me=ft[ce];fe(Me,de),de+=Me.length}n.addGroup(Xt,s.length/3-Xt,1)}function fe(Xt,de){let ce=Xt.length;for(;--ce>=0;){let ke=ce,Me=ce-1;Me<0&&(Me=Xt.length-1);for(let sn=0,Qe=d+y*2;sn<Qe;sn++){let In=wt*sn,Dn=wt*(sn+1),On=de+ke+In,at=de+Me+In,di=de+Me+Dn,An=de+ke+Dn;ze(On,at,di,An)}}}function tn(Xt,de,ce){h.push(Xt),h.push(de),h.push(ce)}function Jn(Xt,de,ce){wn(Xt),wn(de),wn(ce);let ke=s.length/3,Me=B.generateTopUV(n,s,ke-3,ke-2,ke-1);Pn(Me[0]),Pn(Me[1]),Pn(Me[2])}function ze(Xt,de,ce,ke){wn(Xt),wn(de),wn(ke),wn(de),wn(ce),wn(ke);let Me=s.length/3,sn=B.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);Pn(sn[0]),Pn(sn[1]),Pn(sn[3]),Pn(sn[1]),Pn(sn[2]),Pn(sn[3])}function wn(Xt){s.push(h[Xt*3+0]),s.push(h[Xt*3+1]),s.push(h[Xt*3+2])}function Pn(Xt){r.push(Xt.x),r.push(Xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nu[s.type]().fromJSON(s)),new i(n,t.options)}},bm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],h=t[n*3+1],u=t[s*3],d=t[s*3+1];return[new ae(r,a),new ae(l,h),new ae(u,d)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],h=t[e*3+2],u=t[n*3],d=t[n*3+1],g=t[n*3+2],x=t[s*3],m=t[s*3+1],w=t[s*3+2],D=t[r*3],y=t[r*3+1],M=t[r*3+2];return Math.abs(l-d)<Math.abs(a-u)?[new ae(a,1-h),new ae(u,1-g),new ae(x,1-w),new ae(D,1-M)]:[new ae(l,1-h),new ae(d,1-g),new ae(m,1-w),new ae(y,1-M)]}};function Sm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var na=class i extends Ci{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),h=Math.floor(s),u=l+1,d=h+1,g=t/l,x=e/h,m=[],w=[],D=[],y=[];for(let M=0;M<d;M++){let B=M*x-a;for(let k=0;k<u;k++){let U=k*g-r;w.push(U,-B,0),D.push(0,0,1),y.push(k/l),y.push(1-M/h)}}for(let M=0;M<h;M++)for(let B=0;B<l;B++){let k=B+u*M,U=B+u*(M+1),H=B+1+u*(M+1),A=B+1+u*M;m.push(k,U,A),m.push(U,H,A)}this.setIndex(m),this.setAttribute("position",new Cn(w,3)),this.setAttribute("normal",new Cn(D,3)),this.setAttribute("uv",new Cn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$o=class i extends Ci{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],h=[],u=[],d=[],g=t,x=(e-t)/s,m=new pt,w=new ae;for(let D=0;D<=s;D++){for(let y=0;y<=n;y++){let M=r+y/n*a;m.x=g*Math.cos(M),m.y=g*Math.sin(M),h.push(m.x,m.y,m.z),u.push(0,0,1),w.x=(m.x/e+1)/2,w.y=(m.y/e+1)/2,d.push(w.x,w.y)}g+=x}for(let D=0;D<s;D++){let y=D*(n+1);for(let M=0;M<n;M++){let B=M+y,k=B,U=B+n+1,H=B+n+2,A=B+1;l.push(k,U,A),l.push(U,H,A)}}this.setIndex(l),this.setAttribute("position",new Cn(h,3)),this.setAttribute("normal",new Cn(u,3)),this.setAttribute("uv",new Cn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var _s=class i extends Ci{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),u=0,d=[],g=new pt,x=new pt,m=[],w=[],D=[],y=[];for(let M=0;M<=n;M++){let B=[],k=M/n,U=a+k*l,H=t*Math.cos(U),A=Math.sqrt(t*t-H*H),S=0;M===0&&a===0?S=.5/e:M===n&&h===Math.PI&&(S=-.5/e);for(let O=0;O<=e;O++){let ot=O/e,q=s+ot*r;g.x=-A*Math.cos(q),g.y=H,g.z=A*Math.sin(q),w.push(g.x,g.y,g.z),x.copy(g).normalize(),D.push(x.x,x.y,x.z),y.push(ot+S,1-k),B.push(u++)}d.push(B)}for(let M=0;M<n;M++)for(let B=0;B<e;B++){let k=d[M][B+1],U=d[M][B],H=d[M+1][B],A=d[M+1][B+1];(M!==0||a>0)&&m.push(k,U,A),(M!==n-1||h<Math.PI)&&m.push(U,H,A)}this.setIndex(m),this.setAttribute("position",new Cn(w,3)),this.setAttribute("normal",new Cn(D,3)),this.setAttribute("uv",new Cn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ca(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ed(s))s.isRenderTargetTexture?(xn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ed(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qi(i){let t={};for(let e=0;e<i.length;e++){let n=ca(i[e]);for(let s in n)t[s]=n[s]}return t}function Ed(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vn.workingColorSpace}var Ap={clone:ca,merge:qi},Tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ys=class extends Ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tm,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ca(t.uniforms),this.uniformsGroups=wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Tn().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ti().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Sn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Dc=class extends ys{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fr=class extends Ys{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _i=class extends Ys{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=Zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nc=class extends Ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uc=class extends Ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Na(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ac(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ar=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fc=class extends Ar{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Lu:r=t,l=2*e-n;break;case Du:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Lu:a=t,h=2*n-e;break;case Du:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let u=(n-e)*.5,d=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(h-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,d=this._offsetPrev,g=this._offsetNext,x=this._weightPrev,m=this._weightNext,w=(n-e)/(s-e),D=w*w,y=D*w,M=-x*y+2*x*D-x*w,B=(1+x)*y+(-1.5-2*x)*D+(-.5+x)*w+1,k=(-1-m)*y+(1.5+m)*D+.5*w,U=m*y-m*D;for(let H=0;H!==l;++H)r[H]=M*a[d+H]+B*a[u+H]+k*a[h+H]+U*a[g+H];return r}},Oc=class extends Ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,d=(n-e)/(s-e),g=1-d;for(let x=0;x!==l;++x)r[x]=a[u+x]*g+a[h+x]*d;return r}},Bc=class extends Ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zc=class extends Ar{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,d=this.inTangents,g=this.outTangents;if(!d||!g){let w=(n-e)/(s-e),D=1-w;for(let y=0;y!==l;++y)r[y]=a[u+y]*D+a[h+y]*w;return r}let x=l*2,m=t-1;for(let w=0;w!==l;++w){let D=a[u+w],y=a[h+w],M=m*x+w*2,B=g[M],k=g[M+1],U=t*x+w*2,H=d[U],A=d[U+1],S=Rm(n,e,B,H,s);r[w]=Ep(S,D,k,A,y)}return r}};function Ep(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Em(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Ep(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=Em(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var ls=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Na(e,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Na(t.times,Array),values:Na(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ac(t.settings)&&(n.settings={inTangents:Na(t.settings.inTangents,Array),outTangents:Na(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ao:e=this.InterpolantFactoryMethodDiscrete;break;case vc:e=this.InterpolantFactoryMethodLinear;break;case hc:e=this.InterpolantFactoryMethodSmooth;break;case Pu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xn("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return vc;case this.InterpolantFactoryMethodSmooth:return hc;case this.InterpolantFactoryMethodBezier:return Pu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ac(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ac(this.settings)&&(Cd(this.settings.inTangents,t),Cd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(hn("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(hn("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){hn("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){hn("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&P0(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){hn("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hc,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=t[l],d=t[l+1];if(u!==d&&(l!==1||u!==t[0]))if(s)h=!0;else{let g=l*n,x=g-n,m=g+n;for(let w=0;w!==n;++w){let D=e[g+w];if(D!==e[x+w]||D!==e[m+w]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let g=l*n,x=a*n;for(let m=0;m!==n;++m)e[x+m]=e[g+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,h=a*n,u=0;u!==n;++u)e[h+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ac(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ls.prototype.ValueTypeName="";ls.prototype.TimeBufferType=Float32Array;ls.prototype.ValueBufferType=Float32Array;ls.prototype.DefaultInterpolation=vc;var Er=class extends ls{constructor(t,e,n){super(t,e,n)}};Er.prototype.ValueTypeName="bool";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=Ao;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}};kc.prototype.ValueTypeName="color";var Gc=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}};Gc.prototype.ValueTypeName="number";var Vc=class extends Ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),u=t*l;for(let d=u+l;u!==d;u+=4)Ri.slerpFlat(r,0,a,u-l,a,u,h);return r}},Jo=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends ls{constructor(t,e,n){super(t,e,n)}};Rr.prototype.ValueTypeName="string";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=Ao;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}};Hc.prototype.ValueTypeName="vector";var Wc=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,g){return u.push(d,g),this},this.removeHandler=function(d){let g=u.indexOf(d);return g!==-1&&u.splice(g,2),this},this.getHandler=function(d){for(let g=0,x=u.length;g<x;g+=2){let m=u[g],w=u[g+1];if(m.global&&(m.lastIndex=0),m.test(d))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rp=new Wc,Xc=class{constructor(t){this.manager=t!==void 0?t:Rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends ji{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tn(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},jo=class extends Ko{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ji.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cu=new yn,Pd=new pt,Id=new pt,qc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=ts,this.map=null,this.mapPass=null,this.matrix=new yn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new ti(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pd),Id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===za||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oc=new pt,lc=new Ri,Vs=new pt,Qo=class extends ji{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yn,this.projectionMatrix=new yn,this.projectionMatrixInverse=new yn,this.coordinateSystem=ms,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oc,lc,Vs),Vs.x===1&&Vs.y===1&&Vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,lc,Vs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(oc,lc,Vs),Vs.x===1&&Vs.y===1&&Vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,lc,Vs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Sr=new pt,Ld=new ae,Dd=new ae,Ji=class extends Qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mc*2*Math.atan(Math.tan(nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Sr.x,Sr.y).multiplyScalar(-t/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sr.x,Sr.y).multiplyScalar(-t/Sr.z)}getViewSize(t,e){return this.getViewBounds(t,Ld,Dd),e.subVectors(Dd,Ld)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tl=class extends Qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=d*this.view.offsetY,h=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bu=class extends qc{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},el=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ji.DEFAULT_UP),this.updateMatrix(),this.target=new ji,this.shadow=new Bu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ua=-90,Fa=1,$a=class extends ji{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ji(Ua,Fa,t,e);s.layers=this.layers,this.add(s);let r=new Ji(Ua,Fa,t,e);r.layers=this.layers,this.add(r);let a=new Ji(Ua,Fa,t,e);a.layers=this.layers,this.add(a);let l=new Ji(Ua,Fa,t,e);l.layers=this.layers,this.add(l);let h=new Ji(Ua,Fa,t,e);h.layers=this.layers,this.add(h);let u=new Ji(Ua,Fa,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,h]=e;for(let u of e)this.remove(u);if(t===ms)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===za)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,d]=this.children,g=t.getRenderTarget(),x=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),w=t.xr.enabled;t.xr.enabled=!1;let D=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=D,t.setRenderTarget(n,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(g,x,m),t.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},Yc=class extends Ji{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xf="\\[\\]\\.:\\/",Cm=new RegExp("["+xf+"]","g"),_f="[^"+xf+"]",Pm="[^"+xf.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",_f),Lm=/(WCOD+)?/.source.replace("WCOD",Pm),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_f),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_f),Um=new RegExp("^"+Im+Lm+Dm+Nm+"$"),Fm=["material","materials","bones","map"],cc=["__proto__","constructor","prototype"],zu=class{constructor(t,e,n){let s=n||oi.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oi=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(t){let e=Um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){xn("PropertyBinding: No target node found for track: "+this.path+".");return}if(cc.includes(n)||cc.includes(e.objectIndex)||cc.includes(s)||cc.includes(r)){hn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){hn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){hn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){hn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){hn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){hn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){hn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){hn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;hn("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){hn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){hn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){hn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oi.Composite=zu;oi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oi.prototype.GetterByBindingType=[oi.prototype._getValue_direct,oi.prototype._getValue_array,oi.prototype._getValue_arrayElement,oi.prototype._getValue_toArray];oi.prototype.SetterByBindingTypeAndVersioning=[[oi.prototype._setValue_direct,oi.prototype._setValue_direct_setNeedsUpdate,oi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_array,oi.prototype._setValue_array_setNeedsUpdate,oi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_arrayElement,oi.prototype._setValue_arrayElement_setNeedsUpdate,oi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oi.prototype._setValue_fromArray,oi.prototype._setValue_fromArray_setNeedsUpdate,oi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fy=new Float32Array(1);var Nd=new yn,ia=class{constructor(t,e,n=0,s=1/0){this.ray=new Oo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):hn("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nd),this}intersectObject(t,e=!0,n=[]){return ku(t,this,n,e),n.sort(Ud),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ku(t[s],this,n,e);return n.sort(Ud),n}};function Ud(i,t){return i.distance-t.distance}function ku(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)ku(r[a],t,e,!0)}}var Gu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function yf(i,t,e,n){let s=Om(n);switch(e){case of:return i*t;case Qc:return i*t/s.components*s.byteLength;case th:return i*t/s.components*s.byteLength;case Ir:return i*t*2/s.components*s.byteLength;case eh:return i*t*2/s.components*s.byteLength;case lf:return i*t*3/s.components*s.byteLength;case Ds:return i*t*4/s.components*s.byteLength;case nh:return i*t*4/s.components*s.byteLength;case rl:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sh:case ah:return Math.max(i,16)*Math.max(t,8)/4;case ih:case rh:return Math.max(i,8)*Math.max(t,8)/2;case oh:case lh:case hh:case uh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ch:case cl:case fh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _h:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Eh:case Rh:case Ch:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ph:case Ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hl:case Lh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Om(i){switch(i){case ts:case nf:return{byteLength:1,components:1};case ja:case sf:case Ls:return{byteLength:2,components:1};case Kc:case jc:return{byteLength:2,components:4};case Is:case Jc:case cs:return{byteLength:4,components:1};case rf:case af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zm(i){let t=new WeakMap;function e(h,u){let d=h.array,g=h.usage,x=d.byteLength,m=i.createBuffer();i.bindBuffer(u,m),i.bufferData(u,d,g),h.onUploadCallback();let w;if(d instanceof Float32Array)w=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)w=i.HALF_FLOAT;else if(d instanceof Uint16Array)w=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)w=i.SHORT;else if(d instanceof Uint32Array)w=i.UNSIGNED_INT;else if(d instanceof Int32Array)w=i.INT;else if(d instanceof Int8Array)w=i.BYTE;else if(d instanceof Uint8Array)w=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)w=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:w,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:x}}function n(h,u,d){let g=u.array,x=u.updateRanges;if(i.bindBuffer(d,h),x.length===0)i.bufferSubData(d,0,g);else{x.sort(s);let m=0;for(let w=1;w<x.length;w++){let D=x[m],y=x[w];y.start<=D.start+D.count+1?D.count=Math.max(D.count,y.start+y.count-D.start):(++m,x[m]=y)}x.length=m+1;for(let w=0,D=x.length;w<D;w++){let y=x[w];i.bufferSubData(d,y.start*g.BYTES_PER_ELEMENT,g,y.start,y.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(h,u){return h.start-u.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=t.get(h);u&&(i.deleteBuffer(u.buffer),t.delete(h))}function l(h,u){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=t.get(h);if(d===void 0)t.set(h,e(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,h,u),d.version=h.version}}return{get:r,remove:a,update:l}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ag=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Og=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Bg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$g=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,s1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,c1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,S1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,w1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,T1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,E1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,C1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,N1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,B1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,q1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Y1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Z1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,j1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Q1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ex=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ix=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ax=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ox=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,px=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ln={alphahash_fragment:km,alphahash_pars_fragment:Gm,alphamap_fragment:Vm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:$m,begin_vertex:Jm,beginnormal_vertex:Km,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:tg,clipping_planes_fragment:eg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:ag,color_pars_vertex:og,color_vertex:lg,common:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:ug,displacementmap_vertex:fg,emissivemap_fragment:dg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:xg,envmap_common_pars_fragment:_g,envmap_pars_fragment:yg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Ig,envmap_vertex:Mg,fog_vertex:bg,fog_pars_vertex:Sg,fog_fragment:wg,fog_pars_fragment:Tg,gradientmap_pars_fragment:Ag,lightmap_pars_fragment:Eg,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Pg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Ug,lights_physical_fragment:Fg,lights_physical_pars_fragment:Og,lights_fragment_begin:Bg,lights_fragment_maps:zg,lights_fragment_end:kg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:Yg,map_particle_fragment:Zg,map_particle_pars_fragment:$g,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:jg,morphcolor_vertex:Qg,morphnormal_vertex:t1,morphtarget_pars_vertex:e1,morphtarget_vertex:n1,normal_fragment_begin:i1,normal_fragment_maps:s1,normal_pars_fragment:r1,normal_pars_vertex:a1,normal_vertex:o1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:c1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:u1,iridescence_pars_fragment:f1,opaque_fragment:d1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:x1,dithering_pars_fragment:_1,roughnessmap_fragment:y1,roughnessmap_pars_fragment:v1,shadowmap_pars_fragment:M1,shadowmap_pars_vertex:b1,shadowmap_vertex:S1,shadowmask_pars_fragment:w1,skinbase_vertex:T1,skinning_pars_vertex:A1,skinning_vertex:E1,skinnormal_vertex:R1,specularmap_fragment:C1,specularmap_pars_fragment:P1,tonemapping_fragment:I1,tonemapping_pars_fragment:L1,transmission_fragment:D1,transmission_pars_fragment:N1,uv_pars_fragment:U1,uv_pars_vertex:F1,uv_vertex:O1,worldpos_vertex:B1,background_vert:z1,background_frag:k1,backgroundCube_vert:G1,backgroundCube_frag:V1,cube_vert:H1,cube_frag:W1,depth_vert:X1,depth_frag:q1,distance_vert:Y1,distance_frag:Z1,equirect_vert:$1,equirect_frag:J1,linedashed_vert:K1,linedashed_frag:j1,meshbasic_vert:Q1,meshbasic_frag:tx,meshlambert_vert:ex,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ax,meshphong_vert:ox,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:fx,points_vert:dx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:_x},pl=class extends rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Zs(5,5,5),r=new ys({name:"CubemapFromEquirect",uniforms:ca(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gi,blending:ra});r.uniforms.tEquirect.value=e;let a=new ni(s,r),l=e.minFilter;return e.minFilter===oa&&(e.minFilter=zi),new $a(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Oh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $a(1,10,null),this._boxMesh=new ni(new Zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===dr||t.mapping===Pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bh(i,t,e){return new pl(i,{minFilter:oa,generateMipmaps:t,type:Ls,colorSpace:Eo,depthBuffer:e})}function eo(i,t,e){return new ys({name:i,uniforms:t,vertexShader:Ln.cube_vert,fragmentShader:e,side:Gi,blending:ra,depthTest:!1,depthWrite:!1})}function Cp(i){return eo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Pp(i){return eo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yx=256,Ip=256,vx=512,bf=class{constructor(t){this._cubeMapGenerator=new Oh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Dh(6/r),16),yx),l=Math.min(2*a,Ip),h=2/l,u=2/a,d=Math.max(Math.sqrt(Math.max(r*r-u*u/3-h*h/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bh(a,!1,!1),n.texture.minFilter=zi);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Mx());let x=this._blurMaterial.uniforms;return x.envMap.value=g.texture,x.falloff.value=-.5/(d*d),x.level.value=Math.log2(g.width/l),x.sourceSize.value=l,x.radius.value=a>16?Math.ceil(4*d/h):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===dr||t.mapping===Pr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dh(s),Ip),vx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Mx(){return eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Oe={common:{diffuse:{value:new Tn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Sn}},envmap:{envMap:{value:null},envMapRotation:{value:new Sn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Sn},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0},uvTransform:{value:new Sn}},sprite:{diffuse:{value:new Tn(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}}},Qs={basic:{uniforms:qi([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:Ln.meshbasic_vert,fragmentShader:Ln.meshbasic_frag},lambert:{uniforms:qi([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Tn(0)},envMapIntensity:{value:1}}]),vertexShader:Ln.meshlambert_vert,fragmentShader:Ln.meshlambert_frag},phong:{uniforms:qi([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Tn(0)},specular:{value:new Tn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ln.meshphong_vert,fragmentShader:Ln.meshphong_frag},standard:{uniforms:qi([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Tn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ln.meshphysical_vert,fragmentShader:Ln.meshphysical_frag},toon:{uniforms:qi([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Tn(0)}}]),vertexShader:Ln.meshtoon_vert,fragmentShader:Ln.meshtoon_frag},matcap:{uniforms:qi([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:Ln.meshmatcap_vert,fragmentShader:Ln.meshmatcap_frag},points:{uniforms:qi([Oe.points,Oe.fog]),vertexShader:Ln.points_vert,fragmentShader:Ln.points_frag},dashed:{uniforms:qi([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ln.linedashed_vert,fragmentShader:Ln.linedashed_frag},depth:{uniforms:qi([Oe.common,Oe.displacementmap]),vertexShader:Ln.depth_vert,fragmentShader:Ln.depth_frag},normal:{uniforms:qi([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ln.meshnormal_vert,fragmentShader:Ln.meshnormal_frag},sprite:{uniforms:qi([Oe.sprite,Oe.fog]),vertexShader:Ln.sprite_vert,fragmentShader:Ln.sprite_frag},background:{uniforms:{uvTransform:{value:new Sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ln.background_vert,fragmentShader:Ln.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Sn}},vertexShader:Ln.backgroundCube_vert,fragmentShader:Ln.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ln.cube_vert,fragmentShader:Ln.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ln.equirect_vert,fragmentShader:Ln.equirect_frag},distance:{uniforms:qi([Oe.common,Oe.displacementmap,{referencePosition:{value:new pt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ln.distance_vert,fragmentShader:Ln.distance_frag},shadow:{uniforms:qi([Oe.lights,Oe.fog,{color:{value:new Tn(0)},opacity:{value:1}}]),vertexShader:Ln.shadow_vert,fragmentShader:Ln.shadow_frag}};Qs.physical={uniforms:qi([Qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Sn},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Sn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Sn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Sn},sheen:{value:0},sheenColor:{value:new Tn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Sn},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Sn},attenuationDistance:{value:0},attenuationColor:{value:new Tn(0)},specularColor:{value:new Tn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Sn},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Sn}}]),vertexShader:Ln.meshphysical_vert,fragmentShader:Ln.meshphysical_frag};var Uh={r:0,b:0,g:0},bx=new yn,Kp=new Sn;Kp.set(-1,0,0,0,1,0,0,0,1);function Sx(i,t,e,n,s,r){let a=new Tn(0),l=s===!0?0:1,h,u,d=null,g=0,x=null,m=new WeakMap,w=null;function D(H){let A=H.isScene===!0?H.background:null;if(A&&A.isTexture){let S=A.mapping;(S===dr||S===Pr||S===il||S===sl)&&H.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=y(H):A=t.get(A)}return A}function y(H){let A=H.background,S=m.get(H);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},m.set(H,S));let O=H.backgroundBlurriness;if(S.texture!==A||S.version!==A.pmremVersion||S.blurriness!==O){let ot=A.image;if(!(ot&&(A.isCubeTexture===!0?ot.length===6&&ot.includes(void 0)===!1:ot.height>0)))return null;w===null&&(w=new bf(i)),S.renderTarget=w.fromTexture(A,O,S.renderTarget),S.texture!==A&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),A.addEventListener("dispose",S.onTextureDispose),S.texture=A),S.version=A.pmremVersion,S.blurriness=O}return S.renderTarget.texture}function M(H){let A=!1,S=D(H);S===null?k(a,l):S&&S.isColor&&(k(S,1),A=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?e.buffers.color.setClear(0,0,0,1,r):O==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function B(H,A){let S=D(A);S&&S.isCubeTexture?(u===void 0&&(u=new ni(new Zs(1,1,1),new ys({name:"BackgroundCubeMaterial",uniforms:ca(Qs.backgroundCube.uniforms),vertexShader:Qs.backgroundCube.vertexShader,fragmentShader:Qs.backgroundCube.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,ot,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bx.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Kp),u.material.toneMapped=Vn.getTransfer(S.colorSpace)!==$n,(d!==S||g!==S.version||x!==i.toneMapping)&&(u.material.needsUpdate=!0,d=S,g=S.version,x=i.toneMapping),u.layers.enableAll(),H.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new ni(new na(2,2),new ys({name:"BackgroundMaterial",uniforms:ca(Qs.background.uniforms),vertexShader:Qs.background.vertexShader,fragmentShader:Qs.background.fragmentShader,side:Cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=Vn.getTransfer(S.colorSpace)!==$n,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||g!==S.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,d=S,g=S.version,x=i.toneMapping),h.layers.enableAll(),H.unshift(h,h.geometry,h.material,0,0,null))}function k(H,A){H.getRGB(Uh,gf(i)),e.buffers.color.setClear(Uh.r,Uh.g,Uh.b,A,r)}function U(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),m=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return a},setClearColor:function(H,A=1){a.set(H),l=A,k(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(H){l=H,k(a,l)},render:M,addToRenderList:B,dispose:U}}function wx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=x(null),r=s,a=!1;function l(ft,gt,lt,vt,Et){let Ft=!1,wt=g(ft,vt,lt,gt);r!==wt&&(r=wt,u(r.object)),Ft=m(ft,vt,lt,Et),Ft&&w(ft,vt,lt,Et),Et!==null&&t.update(Et,i.ELEMENT_ARRAY_BUFFER),(Ft||a)&&(a=!1,U(ft,gt,lt,vt),Et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Et).buffer))}function h(){return i.createVertexArray()}function u(ft){return i.bindVertexArray(ft)}function d(ft){return i.deleteVertexArray(ft)}function g(ft,gt,lt,vt){let Et=vt.wireframe===!0,Ft=n[gt.id];Ft===void 0&&(Ft={},n[gt.id]=Ft);let wt=ft.isInstancedMesh===!0?ft.id:0,Yt=Ft[wt];Yt===void 0&&(Yt={},Ft[wt]=Yt);let It=Yt[lt.id];It===void 0&&(It={},Yt[lt.id]=It);let _t=It[Et];return _t===void 0&&(_t=x(h()),It[Et]=_t),_t}function x(ft){let gt=[],lt=[],vt=[];for(let Et=0;Et<e;Et++)gt[Et]=0,lt[Et]=0,vt[Et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:gt,enabledAttributes:lt,attributeDivisors:vt,object:ft,attributes:{},index:null}}function m(ft,gt,lt,vt){let Et=r.attributes,Ft=gt.attributes,wt=0,Yt=lt.getAttributes();for(let It in Yt)if(Yt[It].location>=0){let me=Et[It],Pe=Ft[It];if(Pe===void 0&&(It==="instanceMatrix"&&ft.instanceMatrix&&(Pe=ft.instanceMatrix),It==="instanceColor"&&ft.instanceColor&&(Pe=ft.instanceColor)),me===void 0||me.attribute!==Pe||Pe&&me.data!==Pe.data)return!0;wt++}return r.attributesNum!==wt||r.index!==vt}function w(ft,gt,lt,vt){let Et={},Ft=gt.attributes,wt=0,Yt=lt.getAttributes();for(let It in Yt)if(Yt[It].location>=0){let me=Ft[It];me===void 0&&(It==="instanceMatrix"&&ft.instanceMatrix&&(me=ft.instanceMatrix),It==="instanceColor"&&ft.instanceColor&&(me=ft.instanceColor));let Pe={};Pe.attribute=me,me&&me.data&&(Pe.data=me.data),Et[It]=Pe,wt++}r.attributes=Et,r.attributesNum=wt,r.index=vt}function D(){let ft=r.newAttributes;for(let gt=0,lt=ft.length;gt<lt;gt++)ft[gt]=0}function y(ft){M(ft,0)}function M(ft,gt){let lt=r.newAttributes,vt=r.enabledAttributes,Et=r.attributeDivisors;lt[ft]=1,vt[ft]===0&&(i.enableVertexAttribArray(ft),vt[ft]=1),Et[ft]!==gt&&(i.vertexAttribDivisor(ft,gt),Et[ft]=gt)}function B(){let ft=r.newAttributes,gt=r.enabledAttributes;for(let lt=0,vt=gt.length;lt<vt;lt++)gt[lt]!==ft[lt]&&(i.disableVertexAttribArray(lt),gt[lt]=0)}function k(ft,gt,lt,vt,Et,Ft,wt){wt===!0?i.vertexAttribIPointer(ft,gt,lt,Et,Ft):i.vertexAttribPointer(ft,gt,lt,vt,Et,Ft)}function U(ft,gt,lt,vt){D();let Et=vt.attributes,Ft=lt.getAttributes(),wt=gt.defaultAttributeValues;for(let Yt in Ft){let It=Ft[Yt];if(It.location>=0){let _t=Et[Yt];if(_t===void 0&&(Yt==="instanceMatrix"&&ft.instanceMatrix&&(_t=ft.instanceMatrix),Yt==="instanceColor"&&ft.instanceColor&&(_t=ft.instanceColor)),_t!==void 0){let me=_t.normalized,Pe=_t.itemSize,Ke=t.get(_t);if(Ke===void 0)continue;let Lt=Ke.buffer,le=Ke.type,Ue=Ke.bytesPerElement,ve=le===i.INT||le===i.UNSIGNED_INT||_t.gpuType===Jc;if(_t.isInterleavedBufferAttribute){let fe=_t.data,tn=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Jn=_t.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let ze=0;ze<It.locationSize;ze++)M(It.location+ze,fe.meshPerAttribute);ft.isInstancedMesh!==!0&&vt._maxInstanceCount===void 0&&(vt._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ze=0;ze<It.locationSize;ze++)y(It.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let ze=0;ze<It.locationSize;ze++)k(It.location+ze,Pe/It.locationSize,le,me,tn*Ue,(Jn+Pe/It.locationSize*ze)*Ue,ve)}else{if(_t.isInstancedBufferAttribute){for(let fe=0;fe<It.locationSize;fe++)M(It.location+fe,_t.meshPerAttribute);ft.isInstancedMesh!==!0&&vt._maxInstanceCount===void 0&&(vt._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let fe=0;fe<It.locationSize;fe++)y(It.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let fe=0;fe<It.locationSize;fe++)k(It.location+fe,Pe/It.locationSize,le,me,Pe*Ue,Pe/It.locationSize*fe*Ue,ve)}}else if(wt!==void 0){let me=wt[Yt];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(It.location,me);break;case 3:i.vertexAttrib3fv(It.location,me);break;case 4:i.vertexAttrib4fv(It.location,me);break;default:i.vertexAttrib1fv(It.location,me)}}}}B()}function H(){ot();for(let ft in n){let gt=n[ft];for(let lt in gt){let vt=gt[lt];for(let Et in vt){let Ft=vt[Et];for(let wt in Ft)d(Ft[wt].object),delete Ft[wt];delete vt[Et]}}delete n[ft]}}function A(ft){if(n[ft.id]===void 0)return;let gt=n[ft.id];for(let lt in gt){let vt=gt[lt];for(let Et in vt){let Ft=vt[Et];for(let wt in Ft)d(Ft[wt].object),delete Ft[wt];delete vt[Et]}}delete n[ft.id]}function S(ft){for(let gt in n){let lt=n[gt];for(let vt in lt){let Et=lt[vt];if(Et[ft.id]===void 0)continue;let Ft=Et[ft.id];for(let wt in Ft)d(Ft[wt].object),delete Ft[wt];delete Et[ft.id]}}}function O(ft){for(let gt in n){let lt=n[gt],vt=ft.isInstancedMesh===!0?ft.id:0,Et=lt[vt];if(Et!==void 0){for(let Ft in Et){let wt=Et[Ft];for(let Yt in wt)d(wt[Yt].object),delete wt[Yt];delete Et[Ft]}delete lt[vt],Object.keys(lt).length===0&&delete n[gt]}}}function ot(){q(),a=!0,r!==s&&(r=s,u(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:ot,resetDefaultState:q,dispose:H,releaseStatesOfGeometry:A,releaseStatesOfObject:O,releaseStatesOfProgram:S,initAttributes:D,enableAttribute:y,disableUnusedAttributes:B}}function Tx(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function a(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),e.update(u,n,d))}function l(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Ax(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Ds&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(S){let O=S===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ts&&S!==cs&&!O&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",d=h(u);d!==u&&(xn("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&xn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&xn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),M=i.getParameter(i.MAX_VERTEX_ATTRIBS),B=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),k=i.getParameter(i.MAX_VARYING_VECTORS),U=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:x,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:w,maxTextureSize:D,maxCubemapSize:y,maxAttributes:M,maxVertexUniforms:B,maxVaryings:k,maxFragmentUniforms:U,maxSamples:H,samples:A}}function Ex(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ss,l=new Sn,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){let m=g.length!==0||x||n!==0||s;return s=x,n=g.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,x){e=d(g,x,0)},this.setState=function(g,x,m){let w=g.clippingPlanes,D=g.clipIntersection,y=g.clipShadows,M=i.get(g);if(!s||w===null||w.length===0||r&&!y)r?d(null):u();else{let B=r?0:n,k=B*4,U=M.clippingState||null;h.value=U,U=d(w,x,k,m);for(let H=0;H!==k;++H)U[H]=e[H];M.clippingState=U,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=B}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(g,x,m,w){let D=g!==null?g.length:0,y=null;if(D!==0){if(y=h.value,w!==!0||y===null){let M=m+D*4,B=x.matrixWorldInverse;l.getNormalMatrix(B),(y===null||y.length<M)&&(y=new Float32Array(M));for(let k=0,U=m;k!==D;++k,U+=4)a.copy(g[k]).applyMatrix4(B,l),a.normal.toArray(y,U),y[U+3]=a.constant}h.value=y,h.needsUpdate=!0}return t.numPlanes=D,t.numIntersection=0,y}}var Lp=256,Rx=3,Cx=20,jp=256,Qp=16,Px=3,Ix=new pt,Lx=new Tn,to=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=Ix}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let g=h.autoClear,x=h.autoClearColor,m=h.autoClearDepth,w=h.autoClearStencil,D=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,D===null&&(t.background=h.getClearColor(Lx));let y=new $a(n,s,d);return y.position.copy(l),y.update(h,t),h.autoClear=g,h.autoClearColor=x,h.autoClearDepth=m,h.autoClearStencil=w,t.background=D,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lp,Dh(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===Pr?this._setSize(t.image.length===0?Lp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bh(t,!1,!1),n=Math.log2(t)-Rx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dx(),this._integrationMaterial=Nx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Px)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(jp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ux());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Dx(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nx(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ux(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(x,m=!1){return x==null?null:m?a(x):r(x)}function r(x){if(x&&x.isTexture){let m=x.mapping;if(m===il||m===sl)if(t.has(x)){let w=t.get(x).texture;return l(w,x.mapping)}else{let w=x.image;if(w&&w.height>0){let D=new pl(w.height);return D.fromEquirectangularTexture(i,x),t.set(x,D),x.addEventListener("dispose",u),l(D.texture,x.mapping)}else return null}}return x}function a(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let m=x.mapping,w=m===il||m===sl,D=m===dr||m===Pr;if(w||D){let y=e.get(x),M=y!==void 0?y.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==M)return n===null&&(n=new to(i)),y=w?n.fromEquirectangular(x,y):n.fromCubemap(x,y),y.texture.pmremVersion=x.pmremVersion,e.set(x,y),y.texture;if(y!==void 0)return y.texture;{let B=x.image;return w&&B&&B.height>0||D&&B&&h(B)?(n===null&&(n=new to(i)),y=w?n.fromEquirectangular(x):n.fromCubemap(x),y.texture.pmremVersion=x.pmremVersion,e.set(x,y),x.addEventListener("dispose",d),y.texture):null}}}return x}function l(x,m){return m===il?x.mapping=dr:m===sl&&(x.mapping=Pr),x}function h(x){let m=0,w=6;for(let D=0;D<w;D++)x[D]!==void 0&&m++;return m===w}function u(x){let m=x.target;m.removeEventListener("dispose",u);let w=t.get(m);w!==void 0&&(t.delete(m),w.dispose())}function d(x){let m=x.target;m.removeEventListener("dispose",d);let w=e.get(m);w!==void 0&&(e.delete(m),w.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function Ox(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hs("WebGLRenderer: "+n+" extension not supported."),s}}}function Bx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(w=>delete s[w]);function l(w){h(w.target)}function h(w){w.index!==null&&t.remove(w.index);for(let y in w.attributes)t.remove(w.attributes[y]);w.removeEventListener("dispose",l),delete s[w.id],a.unregister(w);let D=r.get(w);D&&(t.remove(D),r.delete(w)),n.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,e.memory.geometries--}function u(w,D){return s[D.id]!==void 0||(D.addEventListener("dispose",l),s[D.id]=new WeakRef(D),a.register(D,D.id,D),e.memory.geometries++),D}function d(w){let D=w.attributes;for(let y in D)t.update(D[y],i.ARRAY_BUFFER)}function g(w){let D=w.index,y=w.attributes.position,M=0;if(y===void 0)return;let B=D!==null?D.count:y.count-1,k=y.count>=65535?No:Do,U=new k(Math.ceil(B/3)*6,1),H=U.array;if(D!==null){let S=D.array;M=D.version;for(let O=0,ot=0;O<B;O+=3){let q=S[O+0],ft=S[O+1],gt=S[O+2];H[ot++]=q,H[ot++]=ft,H[ot++]=ft,H[ot++]=gt,H[ot++]=gt,H[ot++]=q}}else{M=y.version;for(let S=0,O=0;S<B;S+=3){let ot=S+0,q=S+1,ft=S+2;H[O++]=ot,H[O++]=q,H[O++]=q,H[O++]=ft,H[O++]=ft,H[O++]=ot}}U.version=M;let A=r.get(w);A&&t.remove(A),r.set(w,U)}function x(w){let D=r.get(w);if(D){let y=w.index;y!==null&&D.version<y.version&&g(w)}else g(w);return r.get(w)}function m(){for(let w in s){let D=s[w].deref();D!==void 0&&h(D)}}return{get:u,update:d,getWireframeAttribute:x,dispose:m}}function zx(i,t,e){let n;function s(g){n=g}let r,a;function l(g){r=g.type,a=g.bytesPerElement}function h(g,x){i.drawElements(n,x,r,g*a),e.update(x,n,1)}function u(g,x,m){m!==0&&(i.drawElementsInstanced(n,x,r,g*a,m),e.update(x,n,m))}function d(g,x,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,g,0,m);let D=0;for(let y=0;y<m;y++)D+=x[y];e.update(D,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function kx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:hn("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gx(i,t,e){let n=new WeakMap,s=new ti;function r(a,l,h){let u=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=d!==void 0?d.length:0,x=n.get(l);if(x===void 0||x.count!==g){let ot=function(){S.dispose(),n.delete(l),l.removeEventListener("dispose",ot)};x!==void 0&&x.texture.dispose();let m=l.morphAttributes.position!==void 0,w=l.morphAttributes.normal!==void 0,D=l.morphAttributes.color!==void 0,y=l.morphAttributes.position||[],M=l.morphAttributes.normal||[],B=l.morphAttributes.color||[],k=0;m===!0&&(k=1),w===!0&&(k=2),D===!0&&(k=3);let U=l.attributes.position.count*k,H=1;U>t.maxTextureSize&&(H=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);let A=new Float32Array(U*H*4*g),S=new Io(A,U,H,g);S.type=cs,S.needsUpdate=!0;let O=k*4;for(let q=0;q<g;q++){let ft=y[q],gt=M[q],lt=B[q],vt=U*H*4*q;for(let Et=0;Et<ft.count;Et++){let Ft=Et*O;m===!0&&(s.fromBufferAttribute(ft,Et),A[vt+Ft+0]=s.x,A[vt+Ft+1]=s.y,A[vt+Ft+2]=s.z,A[vt+Ft+3]=0),w===!0&&(s.fromBufferAttribute(gt,Et),A[vt+Ft+4]=s.x,A[vt+Ft+5]=s.y,A[vt+Ft+6]=s.z,A[vt+Ft+7]=0),D===!0&&(s.fromBufferAttribute(lt,Et),A[vt+Ft+8]=s.x,A[vt+Ft+9]=s.y,A[vt+Ft+10]=s.z,A[vt+Ft+11]=lt.itemSize===4?s.w:1)}}x={count:g,texture:S,size:new ae(U,H)},n.set(l,x),l.addEventListener("dispose",ot)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let D=0;D<u.length;D++)m+=u[D];let w=l.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",w),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:r}}function Vx(i,t,e,n,s){let r=new WeakMap;function a(u){let d=s.render.frame,g=u.geometry,x=t.get(u,g);if(r.get(x)!==d&&(t.update(x),r.set(x,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==d&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,d))),u.isSkinnedMesh){let m=u.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return x}function l(){r=new WeakMap}function h(u){let d=u.target;d.removeEventListener("dispose",h),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:l}}var Hx={[Zu]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[nl]:"ACES_FILMIC_TONE_MAPPING",[ju]:"AGX_TONE_MAPPING",[Qu]:"NEUTRAL_TONE_MAPPING",[Ku]:"CUSTOM_TONE_MAPPING"};function Wx(i,t,e,n,s,r){let a=new rs(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,d=new Ci;d.setAttribute("position",new Cn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Cn([0,2,0,0,2,0],2));let g=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),x=new ni(d,g),m=new tl(-1,1,1,-1,0,1),w=null,D=null,y=!1,M,B=null,k=[],U=!1,H=performance.now();this.setSize=function(A,S){a.setSize(A,S),l!==null&&l.setSize(A,S),h!==null&&h.setSize(A,S);for(let O=0;O<k.length;O++){let ot=k[O];ot.setSize&&ot.setSize(A,S)}},this.setEffects=function(A){k=A,U=k.length>0&&k[0].isRenderPass===!0;let S=a.width,O=a.height;k.length>0&&l===null&&(l=new rs(S,O,{type:Ls,depthBuffer:!1,stencilBuffer:!1}),h=new rs(S,O,{type:Ls,depthBuffer:!1,stencilBuffer:!1}));let ot=s===!0&&k.some(q=>q.needsDepthTexture===!0);ot!==(a.depthTexture!==null)&&(ot===!0&&u===null&&(u=new hr(S,O),r===!0&&(u.format=Ks,u.type=la)),a.dispose(),a.depthTexture=ot?u:null,a.resolveDepthBuffer=ot,a.storeMultisampledDepthBuffer=ot);for(let q=0;q<k.length;q++){let ft=k[q];ft.setSize&&ft.setSize(S,O),ot&&ft.needsDepthTexture===!0&&ft.setDepthTexture&&ft.setDepthTexture(u)}},this.begin=function(A,S){if(y||A.toneMapping===Js&&k.length===0)return!1;if(B=S,S!==null){let O=S.width,ot=S.height;(a.width!==O||a.height!==ot)&&this.setSize(O,ot)}return U===!1&&A.setRenderTarget(a),M=A.toneMapping,A.toneMapping=Js,!0},this.hasRenderPass=function(){return U},this.end=function(A){A.toneMapping=M,y=!0;let S=performance.now(),O=(S-H)/1e3;H=S;let ot=a,q=l;for(let ft=0;ft<k.length;ft++){let gt=k[ft];gt.enabled!==!1&&(gt.render(A,q,ot,O),gt.needsSwap!==!1&&(ot=q,q=q===l?h:l))}if(w!==A.outputColorSpace||D!==A.toneMapping){w=A.outputColorSpace,D=A.toneMapping,g.defines={},Vn.getTransfer(w)===$n&&(g.defines.SRGB_TRANSFER="");let ft=Hx[D];ft&&(g.defines[ft]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=ot.texture,A.setRenderTarget(B),A.render(x,m),B=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),d.dispose(),g.dispose()}}var t0=new Ki,e0=new hr(1,1),n0=new ko(1),i0=new Io,s0=new wc,r0=new zo,Dp=[],Np=[],Up=new Float32Array(16),Fp=new Float32Array(9),Op=new Float32Array(4);function no(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dp[s];if(r===void 0&&(r=new Float32Array(s),Dp[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Ii(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Li(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kh(i,t){let e=Np[t];e===void 0&&(e=new Int32Array(t),Np[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ii(e,t))return;i.uniform2fv(this.addr,t),Li(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ii(e,t))return;i.uniform3fv(this.addr,t),Li(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ii(e,t))return;i.uniform4fv(this.addr,t),Li(e,t)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ii(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Li(e,t)}else{if(Ii(e,n))return;Op.set(n),i.uniformMatrix2fv(this.addr,!1,Op),Li(e,n)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ii(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Li(e,t)}else{if(Ii(e,n))return;Fp.set(n),i.uniformMatrix3fv(this.addr,!1,Fp),Li(e,n)}}function Kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ii(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Li(e,t)}else{if(Ii(e,n))return;Up.set(n),i.uniformMatrix4fv(this.addr,!1,Up),Li(e,n)}}function jx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ii(e,t))return;i.uniform2iv(this.addr,t),Li(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ii(e,t))return;i.uniform3iv(this.addr,t),Li(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ii(e,t))return;i.uniform4iv(this.addr,t),Li(e,t)}}function n_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ii(e,t))return;i.uniform2uiv(this.addr,t),Li(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ii(e,t))return;i.uniform3uiv(this.addr,t),Li(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ii(e,t))return;i.uniform4uiv(this.addr,t),Li(e,t)}}function Gh(i){return i.version===0&&(i.compareFunction=uf,i.needsUpdate=!0),i}function a_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gh(e0):r=t0,e.setTexture2D(t||r,s)}function o_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||s0,s)}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gh(n0):r=r0,e.setTextureCube(t||r,s)}function c_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||i0,s)}function h_(i){switch(i){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return $x;case 35675:return Jx;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function u_(i,t){i.uniform1fv(this.addr,t)}function f_(i,t){let e=no(t,this.size,2);i.uniform2fv(this.addr,e)}function d_(i,t){let e=no(t,this.size,3);i.uniform3fv(this.addr,e)}function p_(i,t){let e=no(t,this.size,4);i.uniform4fv(this.addr,e)}function m_(i,t){let e=no(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g_(i,t){let e=no(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x_(i,t){let e=no(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function __(i,t){i.uniform1iv(this.addr,t)}function y_(i,t){i.uniform2iv(this.addr,t)}function v_(i,t){i.uniform3iv(this.addr,t)}function M_(i,t){i.uniform4iv(this.addr,t)}function b_(i,t){i.uniform1uiv(this.addr,t)}function S_(i,t){i.uniform2uiv(this.addr,t)}function w_(i,t){i.uniform3uiv(this.addr,t)}function T_(i,t){i.uniform4uiv(this.addr,t)}function A_(i,t,e){let n=this.cache,s=t.length,r=kh(e,s);Ii(n,r)||(i.uniform1iv(this.addr,r),Li(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gh(e0):a=t0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function E_(i,t,e){let n=this.cache,s=t.length,r=kh(e,s);Ii(n,r)||(i.uniform1iv(this.addr,r),Li(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||s0,r[a])}function R_(i,t,e){let n=this.cache,s=t.length,r=kh(e,s);Ii(n,r)||(i.uniform1iv(this.addr,r),Li(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gh(n0):a=r0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function C_(i,t,e){let n=this.cache,s=t.length,r=kh(e,s);Ii(n,r)||(i.uniform1iv(this.addr,r),Li(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||i0,r[a])}function P_(i){switch(i){case 5126:return u_;case 35664:return f_;case 35665:return d_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return y_;case 35668:case 35672:return v_;case 35669:case 35673:return M_;case 5125:return b_;case 36294:return S_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}var Sf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h_(e.type)}},wf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P_(e.type)}},Tf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},vf=/(\w+)(\])?(\[|\.)?/g;function Bp(i,t){i.seq.push(t),i.map[t.id]=t}function I_(i,t,e){let n=i.name,s=n.length;for(vf.lastIndex=0;;){let r=vf.exec(n),a=vf.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){Bp(e,u===void 0?new Sf(l,i,t):new wf(l,i,t));break}else{let g=e.map[l];g===void 0&&(g=new Tf(l),Bp(e,g)),e=g}}}var Qa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);I_(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L_=37297,D_=0;function N_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var kp=new Sn;function U_(i){Vn._getMatrix(kp,Vn.workingColorSpace,i);let t=`mat3( ${kp.elements.map(e=>e.toFixed(4))} )`;switch(Vn.getTransfer(i)){case Ro:return[t,"LinearTransferOETF"];case $n:return[t,"sRGBTransferOETF"];default:return xn("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+N_(i.getShaderSource(t),l)}else return r}function F_(i,t){let e=U_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O_={[Zu]:"Linear",[$u]:"Reinhard",[Ju]:"Cineon",[nl]:"ACESFilmic",[ju]:"AgX",[Qu]:"Neutral",[Ku]:"Custom"};function B_(i,t){let e=O_[t];return e===void 0?(xn("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fh=new pt;function z_(){Vn.getLuminanceCoefficients(Fh);let i=Fh.x.toFixed(4),t=Fh.y.toFixed(4),e=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function G_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function dl(i){return i!==""}function Vp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Af(i){return i.replace(H_,W_)}function W_(i,t){let e=Ln[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Af(e)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(i){return i.replace(X_,q_)}function q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Y_={[sa]:"SHADOWMAP_TYPE_PCF",[Ja]:"SHADOWMAP_TYPE_VSM"};function Z_(i){return Y_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $_={[Pr]:"ENVMAP_MODE_REFRACTION"};function J_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K_={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[ip]:"ENVMAP_BLENDING_MIX",[sp]:"ENVMAP_BLENDING_ADD"};function j_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K_[i.combine]||"ENVMAP_BLENDING_NONE"}function Q_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=Z_(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=J_(e),g=j_(e),x=k_(e),m=G_(r),w=s.createProgram(),D,y,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(D=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(dl).join(`
`),D.length>0&&(D+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(dl).join(`
`),y.length>0&&(y+=`
`)):(D=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),y=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Js?"#define TONE_MAPPING":"",e.toneMapping!==Js?Ln.tonemapping_pars_fragment:"",e.toneMapping!==Js?B_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ln.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dl).join(`
`)),a=Af(a),a=Vp(a,e),a=Hp(a,e),l=Af(l),l=Vp(l,e),l=Hp(l,e),a=Wp(a),l=Wp(l),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,D=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,y=["#define varying in",e.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let B=M+D+a,k=M+y+l,U=zp(s,s.VERTEX_SHADER,B),H=zp(s,s.FRAGMENT_SHADER,k);s.attachShader(w,U),s.attachShader(w,H),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function A(q){if(i.debug.checkShaderErrors){let ft=s.getProgramInfoLog(w)||"",gt=s.getShaderInfoLog(U)||"",lt=s.getShaderInfoLog(H)||"",vt=ft.trim(),Et=gt.trim(),Ft=lt.trim(),wt=!0,Yt=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(wt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,U,H);else{let It=Gp(s,U,"vertex"),_t=Gp(s,H,"fragment");hn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+vt+`
`+It+`
`+_t)}else vt!==""?xn("WebGLProgram: Program Info Log:",vt):(Et===""||Ft==="")&&(Yt=!1);Yt&&(q.diagnostics={runnable:wt,programLog:vt,vertexShader:{log:Et,prefix:D},fragmentShader:{log:Ft,prefix:y}})}s.deleteShader(U),s.deleteShader(H),S=new Qa(s,w),O=V_(s,w)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let O;this.getAttributes=function(){return O===void 0&&A(this),O};let ot=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ot===!1&&(ot=s.getProgramParameter(w,L_)),ot},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D_++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=U,this.fragmentShader=H,this}var ty=0,Ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rf(t),e.set(t,n)),n}},Rf=class{constructor(t){this.id=ty++,this.code=t,this.usedTimes=0}};function ey(i){return i===Ir||i===cl||i===hl}function ny(i,t,e,n,s,r){let a=new Va,l=new Ef,h=new Set,u=[],d=new Map,g=n.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return h.add(S),S===0?"uv":`uv${S}`}function w(S,O,ot,q,ft,gt){let lt=q.fog,vt=ft.geometry,Et=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?q.environment:null,Ft=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,wt=t.get(S.envMap||Et,Ft),Yt=x[S.type],It=n.precision;S.precision!==null&&(It=n.getMaxPrecision(S.precision),It!==S.precision&&xn("WebGLProgram.getParameters:",S.precision,"not supported, using",It,"instead."));let _t=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,me=_t!==void 0?_t.length:0,Pe=0;vt.morphAttributes.position!==void 0&&(Pe=1),vt.morphAttributes.normal!==void 0&&(Pe=2),vt.morphAttributes.color!==void 0&&(Pe=3);let Ke,Lt,le,Ue;if(Yt){let Le=Qs[Yt];Ke=Le.vertexShader,Lt=Le.fragmentShader}else{Ke=S.vertexShader,Lt=S.fragmentShader;let Le=l.getVertexShaderStage(S),vn=l.getFragmentShaderStage(S);l.update(S,Le,vn),le=Le.id,Ue=vn.id}let ve=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),tn=ft.isInstancedMesh===!0,Jn=ft.isBatchedMesh===!0,ze=!!S.map,wn=!!S.matcap,Pn=!!wt,Xt=Pn&&wt.isPMREMTexture===!0,de=!!S.aoMap,ce=!!S.lightMap,ke=!!S.bumpMap&&S.wireframe===!1,Me=!!S.normalMap,sn=!!S.displacementMap,Qe=!!S.emissiveMap,In=!!S.metalnessMap,Dn=!!S.roughnessMap,On=S.anisotropy>0,at=S.clearcoat>0,di=S.diffuseRoughness>0,An=S.dispersion>0,Ve=S.retroreflectivity>0,_e=S.iridescence>0,ci=S.sheen>0,an=S.transmission>0,pn=On&&!!S.anisotropyMap,G=at&&!!S.clearcoatMap,C=at&&!!S.clearcoatNormalMap,Mt=at&&!!S.clearcoatRoughnessMap,jt=di&&!!S.diffuseRoughnessMap,Ht=_e&&!!S.iridescenceMap,ge=_e&&!!S.iridescenceThicknessMap,ie=ci&&!!S.sheenColorMap,Ot=ci&&!!S.sheenRoughnessMap,kt=!!S.specularMap,be=!!S.specularColorMap,Te=!!S.specularIntensityMap,j=an&&!!S.transmissionMap,Rt=an&&!!S.thicknessMap,Nt=!!S.gradientMap,Qt=!!S.alphaMap,ue=S.alphaTest>0,oe=!!S.alphaHash,Ge=!!S.extensions,te=Js;S.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(te=i.toneMapping);let mn=Xt?wt.isCompressedCubeTexture?wt.image[0].mipmaps:wt.mipmaps:null,Be={shaderID:Yt,shaderType:S.type,shaderName:S.name,vertexShader:Ke,fragmentShader:Lt,defines:S.defines,customVertexShaderID:le,customFragmentShaderID:Ue,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:It,batching:Jn,batchingColor:Jn&&ft._colorsTexture!==null,instancing:tn,instancingColor:tn&&ft.instanceColor!==null,instancingMorph:tn&&ft.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Vn.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:ze,matcap:wn,envMap:Pn,envMapMode:Pn&&wt.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?mn.length-1:null,envMapSize:Xt?mn[0].width:null,aoMap:de,lightMap:ce,bumpMap:ke,normalMap:Me,displacementMap:sn,emissiveMap:Qe,normalMapObjectSpace:Me&&S.normalMapType===op,normalMapTangentSpace:Me&&S.normalMapType===ul,packedNormalMap:Me&&S.normalMapType===ul&&ey(S.normalMap.format),metalnessMap:In,roughnessMap:Dn,anisotropy:On,anisotropyMap:pn,clearcoat:at,clearcoatMap:G,clearcoatNormalMap:C,clearcoatRoughnessMap:Mt,diffuseRoughness:di,diffuseRoughnessMap:jt,dispersion:An,retroreflection:Ve,iridescence:_e,iridescenceMap:Ht,iridescenceThicknessMap:ge,sheen:ci,sheenColorMap:ie,sheenRoughnessMap:Ot,specularMap:kt,specularColorMap:be,specularIntensityMap:Te,transmission:an,transmissionMap:j,thicknessMap:Rt,gradientMap:Nt,opaque:S.transparent===!1&&S.blending===Ka&&S.alphaToCoverage===!1,alphaMap:Qt,alphaTest:ue,alphaHash:oe,combine:S.combine,mapUv:ze&&m(S.map.channel),aoMapUv:de&&m(S.aoMap.channel),lightMapUv:ce&&m(S.lightMap.channel),bumpMapUv:ke&&m(S.bumpMap.channel),normalMapUv:Me&&m(S.normalMap.channel),displacementMapUv:sn&&m(S.displacementMap.channel),emissiveMapUv:Qe&&m(S.emissiveMap.channel),metalnessMapUv:In&&m(S.metalnessMap.channel),roughnessMapUv:Dn&&m(S.roughnessMap.channel),anisotropyMapUv:pn&&m(S.anisotropyMap.channel),clearcoatMapUv:G&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:C&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&m(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:jt&&m(S.diffuseRoughnessMap.channel),iridescenceMapUv:Ht&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&m(S.sheenRoughnessMap.channel),specularMapUv:kt&&m(S.specularMap.channel),specularColorMapUv:be&&m(S.specularColorMap.channel),specularIntensityMapUv:Te&&m(S.specularIntensityMap.channel),transmissionMapUv:j&&m(S.transmissionMap.channel),thicknessMapUv:Rt&&m(S.thicknessMap.channel),alphaMapUv:Qt&&m(S.alphaMap.channel),vertexTangents:!!vt.attributes.tangent&&(Me||On),vertexNormals:!!vt.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,pointsUvs:ft.isPoints===!0&&!!vt.attributes.uv&&(ze||Qt),fog:!!lt,useFog:S.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||vt.attributes.normal===void 0&&Me===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:fe,skinning:ft.isSkinnedMesh===!0,hasPositionAttribute:vt.attributes.position!==void 0,morphTargets:vt.morphAttributes.position!==void 0,morphNormals:vt.morphAttributes.normal!==void 0,morphColors:vt.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Pe,numSunLights:O.sun.length,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numSunLightShadows:O.sunShadowMap.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbeGrids:gt.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&ot.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:ze&&S.map.isVideoTexture===!0&&Vn.getTransfer(S.map.colorSpace)===$n,decodeVideoTextureEmissive:Qe&&S.emissiveMap.isVideoTexture===!0&&Vn.getTransfer(S.emissiveMap.colorSpace)===$n,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pi,flipSided:S.side===Gi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ge&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&S.extensions.multiDraw===!0||Jn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Be.vertexUv1s=h.has(1),Be.vertexUv2s=h.has(2),Be.vertexUv3s=h.has(3),h.clear(),Be}function D(S){let O=[];if(S.shaderID?O.push(S.shaderID):(O.push(S.customVertexShaderID),O.push(S.customFragmentShaderID)),S.defines!==void 0)for(let ot in S.defines)O.push(ot),O.push(S.defines[ot]);return S.isRawShaderMaterial===!1&&(y(O,S),M(O,S)),O.push(S.customProgramCacheKey),O.join()}function y(S,O){S.push(O.precision),S.push(O.outputColorSpace),S.push(O.envMapMode),S.push(O.envMapPMREM),S.push(O.envMapMaxLod),S.push(O.envMapSize),S.push(O.mapUv),S.push(O.alphaMapUv),S.push(O.lightMapUv),S.push(O.aoMapUv),S.push(O.bumpMapUv),S.push(O.normalMapUv),S.push(O.displacementMapUv),S.push(O.emissiveMapUv),S.push(O.metalnessMapUv),S.push(O.roughnessMapUv),S.push(O.anisotropyMapUv),S.push(O.clearcoatMapUv),S.push(O.clearcoatNormalMapUv),S.push(O.clearcoatRoughnessMapUv),S.push(O.diffuseRoughnessMapUv),S.push(O.iridescenceMapUv),S.push(O.iridescenceThicknessMapUv),S.push(O.sheenColorMapUv),S.push(O.sheenRoughnessMapUv),S.push(O.specularMapUv),S.push(O.specularColorMapUv),S.push(O.specularIntensityMapUv),S.push(O.transmissionMapUv),S.push(O.thicknessMapUv),S.push(O.combine),S.push(O.fogExp2),S.push(O.sizeAttenuation),S.push(O.morphTargetsCount),S.push(O.numSunLights),S.push(O.numDirLights),S.push(O.numPointLights),S.push(O.numSpotLights),S.push(O.numSpotLightMaps),S.push(O.numHemiLights),S.push(O.numRectAreaLights),S.push(O.numSunLightShadows),S.push(O.numDirLightShadows),S.push(O.numPointLightShadows),S.push(O.numSpotLightShadows),S.push(O.numSpotLightShadowsWithMaps),S.push(O.numLightProbeGrids),S.push(O.shadowMapType),S.push(O.toneMapping),S.push(O.numClippingPlanes),S.push(O.numClipIntersection),S.push(O.depthPacking)}function M(S,O){a.disableAll(),O.instancing&&a.enable(0),O.instancingColor&&a.enable(1),O.instancingMorph&&a.enable(2),O.matcap&&a.enable(3),O.envMap&&a.enable(4),O.normalMapObjectSpace&&a.enable(5),O.normalMapTangentSpace&&a.enable(6),O.clearcoat&&a.enable(7),O.iridescence&&a.enable(8),O.alphaTest&&a.enable(9),O.vertexColors&&a.enable(10),O.vertexAlphas&&a.enable(11),O.vertexUv1s&&a.enable(12),O.vertexUv2s&&a.enable(13),O.vertexUv3s&&a.enable(14),O.vertexTangents&&a.enable(15),O.anisotropy&&a.enable(16),O.alphaHash&&a.enable(17),O.batching&&a.enable(18),O.dispersion&&a.enable(19),O.retroreflection&&a.enable(24),O.diffuseRoughness&&a.enable(25),O.batchingColor&&a.enable(20),O.gradientMap&&a.enable(21),O.packedNormalMap&&a.enable(22),O.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),O.fog&&a.enable(0),O.useFog&&a.enable(1),O.flatShading&&a.enable(2),O.logarithmicDepthBuffer&&a.enable(3),O.reversedDepthBuffer&&a.enable(4),O.skinning&&a.enable(5),O.morphTargets&&a.enable(6),O.morphNormals&&a.enable(7),O.morphColors&&a.enable(8),O.premultipliedAlpha&&a.enable(9),O.shadowMapEnabled&&a.enable(10),O.doubleSided&&a.enable(11),O.flipSided&&a.enable(12),O.useDepthPacking&&a.enable(13),O.dithering&&a.enable(14),O.transmission&&a.enable(15),O.sheen&&a.enable(16),O.opaque&&a.enable(17),O.pointsUvs&&a.enable(18),O.decodeVideoTexture&&a.enable(19),O.decodeVideoTextureEmissive&&a.enable(20),O.alphaToCoverage&&a.enable(21),O.numLightProbeGrids>0&&a.enable(22),O.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function B(S){let O=x[S.type],ot;if(O){let q=Qs[O];ot=Ap.clone(q.uniforms)}else ot=S.uniforms;return ot}function k(S,O){let ot=d.get(O);return ot!==void 0?++ot.usedTimes:(ot=new Q_(i,O,S,s),u.push(ot),d.set(O,ot)),ot}function U(S){if(--S.usedTimes===0){let O=u.indexOf(S);u[O]=u[u.length-1],u.pop(),d.delete(S.cacheKey),S.destroy()}}function H(S){l.remove(S)}function A(){l.dispose()}return{getParameters:w,getProgramCacheKey:D,getUniforms:B,acquireProgram:k,releaseProgram:U,releaseShaderCache:H,programs:u,dispose:A}}function iy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(x){let m=0;return x.isInstancedMesh&&(m+=2),x.isSkinnedMesh&&(m+=1),m}function l(x,m,w,D,y,M){let B=i[t];return B===void 0?(B={id:x.id,object:x,geometry:m,material:w,materialVariant:a(x),groupOrder:D,renderOrder:x.renderOrder,z:y,group:M},i[t]=B):(B.id=x.id,B.object=x,B.geometry=m,B.material=w,B.materialVariant=a(x),B.groupOrder=D,B.renderOrder=x.renderOrder,B.z=y,B.group=M),t++,B}function h(x,m,w,D,y,M,B){B.reversedDepth===!0&&(y=-y);let k=l(x,m,w,D,y,M);w.transmission>0?n.push(k):w.transparent===!0?s.push(k):e.push(k)}function u(x,m,w,D,y,M){let B=l(x,m,w,D,y,M);w.transmission>0?n.unshift(B):w.transparent===!0?s.unshift(B):e.unshift(B)}function d(x,m){e.length>1&&e.sort(x||sy),n.length>1&&n.sort(m||qp),s.length>1&&s.sort(m||qp)}function g(){for(let x=t,m=i.length;x<m;x++){let w=i[x];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:g,sort:d}}function ry(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Yp,i.set(n,[a])):s>=r.length?(a=new Yp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ay(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new pt,color:new Tn};break;case"SpotLight":e={position:new pt,direction:new pt,color:new Tn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new pt,color:new Tn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new pt,skyColor:new Tn,groundColor:new Tn};break;case"RectAreaLight":e={color:new Tn,position:new pt,halfWidth:new pt,halfHeight:new pt};break}return i[t.id]=e,e}}}function oy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ly=0;function cy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hy(i){let t=new ay,e=oy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new pt,r=new yn,a=new yn;function l(u){let d=0,g=0,x=0,m=0,w=0,D=0,y=0,M=0,B=0,k=0,U=0,H=0,A=0,S=0,O=0,ot=0;u.sort(cy);for(let ft=0,gt=u.length;ft<gt;ft++){let lt=u[ft],vt=lt.color,Et=lt.intensity,Ft=lt.distance,wt=null;if(lt.shadow&&lt.shadow.map&&(lt.shadow.map.texture.format===Ir?wt=lt.shadow.map.texture:wt=lt.shadow.map.depthTexture||lt.shadow.map.texture),lt.isAmbientLight)d+=vt.r*Et,g+=vt.g*Et,x+=vt.b*Et;else if(lt.isSunLight){let Yt=t.get(lt);if(Yt.color.copy(lt.color).multiplyScalar(lt.intensity),lt.castShadow){let It=lt.shadow,_t=e.get(lt);_t.shadowIntensity=It.intensity,_t.shadowBias=It.bias,_t.shadowNormalBias=It.normalBias,_t.shadowRadius=It.radius,_t.shadowMapSize.copy(It.mapSize).multiply(It.getFrameExtents()),n.sunShadow[w]=_t,n.sunShadowMap[w]=wt;let me=It.getViewportCount();for(let Pe=0;Pe<me;Pe++)n.sunShadowMatrix[D+Pe]=It.getMatrix(Pe),n.sunShadowCascade[D+Pe]=It._cascadeData[Pe];D+=me,w++}n.sun[m]=Yt,m++}else if(lt.isDirectionalLight){let Yt=t.get(lt);if(Yt.color.copy(lt.color).multiplyScalar(lt.intensity),lt.castShadow){let It=lt.shadow,_t=e.get(lt);_t.shadowIntensity=It.intensity,_t.shadowBias=It.bias,_t.shadowNormalBias=It.normalBias,_t.shadowRadius=It.radius,_t.shadowMapSize=It.mapSize,n.directionalShadow[y]=_t,n.directionalShadowMap[y]=wt,n.directionalShadowMatrix[y]=lt.shadow.matrix,H++}n.directional[y]=Yt,y++}else if(lt.isSpotLight){let Yt=t.get(lt);Yt.position.setFromMatrixPosition(lt.matrixWorld),Yt.color.copy(vt).multiplyScalar(Et),Yt.distance=Ft,Yt.coneCos=Math.cos(lt.angle),Yt.penumbraCos=Math.cos(lt.angle*(1-lt.penumbra)),Yt.decay=lt.decay,n.spot[B]=Yt;let It=lt.shadow;if(lt.map&&(n.spotLightMap[O]=lt.map,O++,It.updateMatrices(lt),lt.castShadow&&ot++),n.spotLightMatrix[B]=It.matrix,lt.castShadow){let _t=e.get(lt);_t.shadowIntensity=It.intensity,_t.shadowBias=It.bias,_t.shadowNormalBias=It.normalBias,_t.shadowRadius=It.radius,_t.shadowMapSize=It.mapSize,n.spotShadow[B]=_t,n.spotShadowMap[B]=wt,S++}B++}else if(lt.isRectAreaLight){let Yt=t.get(lt);Yt.color.copy(vt).multiplyScalar(Et),Yt.halfWidth.set(lt.width*.5,0,0),Yt.halfHeight.set(0,lt.height*.5,0),n.rectArea[k]=Yt,k++}else if(lt.isPointLight){let Yt=t.get(lt);if(Yt.color.copy(lt.color).multiplyScalar(lt.intensity),Yt.distance=lt.distance,Yt.decay=lt.decay,lt.castShadow){let It=lt.shadow,_t=e.get(lt);_t.shadowIntensity=It.intensity,_t.shadowBias=It.bias,_t.shadowNormalBias=It.normalBias,_t.shadowRadius=It.radius,_t.shadowMapSize=It.mapSize,_t.shadowCameraNear=It.camera.near,_t.shadowCameraFar=It.camera.far,n.pointShadow[M]=_t,n.pointShadowMap[M]=wt,n.pointShadowMatrix[M]=lt.shadow.matrix,A++}n.point[M]=Yt,M++}else if(lt.isHemisphereLight){let Yt=t.get(lt);Yt.skyColor.copy(lt.color).multiplyScalar(Et),Yt.groundColor.copy(lt.groundColor).multiplyScalar(Et),n.hemi[U]=Yt,U++}}k>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=g,n.ambient[2]=x;let q=n.hash;(q.sunLength!==m||q.directionalLength!==y||q.pointLength!==M||q.spotLength!==B||q.rectAreaLength!==k||q.hemiLength!==U||q.numSunShadows!==w||q.numDirectionalShadows!==H||q.numPointShadows!==A||q.numSpotShadows!==S||q.numSpotMaps!==O)&&(n.sun.length=m,n.directional.length=y,n.spot.length=B,n.rectArea.length=k,n.point.length=M,n.hemi.length=U,n.sunShadow.length=w,n.sunShadowMap.length=w,n.sunShadowMatrix.length=D,n.sunShadowCascade.length=D,n.directionalShadow.length=H,n.directionalShadowMap.length=H,n.directionalShadowMatrix.length=H,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+O-ot,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=ot,q.sunLength=m,q.directionalLength=y,q.pointLength=M,q.spotLength=B,q.rectAreaLength=k,q.hemiLength=U,q.numSunShadows=w,q.numDirectionalShadows=H,q.numPointShadows=A,q.numSpotShadows=S,q.numSpotMaps=O,n.version=ly++)}function h(u,d){let g=0,x=0,m=0,w=0,D=0,y=0,M=d.matrixWorldInverse;for(let B=0,k=u.length;B<k;B++){let U=u[B];if(U.isSunLight){let H=n.sun[g];H.direction.setFromMatrixPosition(U.matrixWorld),H.direction.transformDirection(M),g++}else if(U.isDirectionalLight){let H=n.directional[x];H.direction.setFromMatrixPosition(U.matrixWorld),s.setFromMatrixPosition(U.target.matrixWorld),H.direction.sub(s),H.direction.transformDirection(M),x++}else if(U.isSpotLight){let H=n.spot[w];H.position.setFromMatrixPosition(U.matrixWorld),H.position.applyMatrix4(M),H.direction.setFromMatrixPosition(U.matrixWorld),s.setFromMatrixPosition(U.target.matrixWorld),H.direction.sub(s),H.direction.transformDirection(M),w++}else if(U.isRectAreaLight){let H=n.rectArea[D];H.position.setFromMatrixPosition(U.matrixWorld),H.position.applyMatrix4(M),a.identity(),r.copy(U.matrixWorld),r.premultiply(M),a.extractRotation(r),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),H.halfWidth.applyMatrix4(a),H.halfHeight.applyMatrix4(a),D++}else if(U.isPointLight){let H=n.point[m];H.position.setFromMatrixPosition(U.matrixWorld),H.position.applyMatrix4(M),m++}else if(U.isHemisphereLight){let H=n.hemi[y];H.direction.setFromMatrixPosition(U.matrixWorld),H.direction.transformDirection(M),y++}}}return{setup:l,setupView:h,state:n}}function Zp(i){let t=new hy(i),e=[],n=[],s=[];function r(g){d.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function l(g){n.push(g)}function h(){t.setup(e),s.sort((g,x)=>g.priority-x.priority||g.id-x.id)}function u(g){t.setupView(e,g)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function uy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Zp(i),t.set(s,[l])):r>=a.length?(l=new Zp(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,py=[new pt(1,0,0),new pt(-1,0,0),new pt(0,1,0),new pt(0,-1,0),new pt(0,0,1),new pt(0,0,-1)],my=[new pt(0,-1,0),new pt(0,-1,0),new pt(0,0,1),new pt(0,0,-1),new pt(0,-1,0),new pt(0,-1,0)],$p=new yn,fl=new pt,Mf=new pt;function gy(i,t,e){let n=new wr,s=new ae,r=new ae,a=new ti,l=new Nc,h=new Uc,u={},d=e.maxTextureSize,g={[Cr]:Gi,[Gi]:Cr,[Pi]:Pi},x=new ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:fy,fragmentShader:dy}),m=x.clone();m.defines.HORIZONTAL_PASS=1;let w=new Ci;w.setAttribute("position",new gs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let D=new ni(w,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let M=this.type;this.render=function(A,S,O){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||A.length===0)return;this.type===Bd&&(xn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let ot=i.getRenderTarget(),q=i.getActiveCubeFace(),ft=i.getActiveMipmapLevel(),gt=i.state;gt.setBlending(ra),gt.buffers.depth.getReversed()===!0?gt.buffers.color.setClear(0,0,0,0):gt.buffers.color.setClear(1,1,1,1),gt.buffers.depth.setTest(!0),gt.setScissorTest(!1);let lt=M!==this.type;lt&&S.traverse(function(vt){vt.material&&(Array.isArray(vt.material)?vt.material.forEach(Et=>Et.needsUpdate=!0):vt.material.needsUpdate=!0)});for(let vt=0,Et=A.length;vt<Et;vt++){let Ft=A[vt],wt=Ft.shadow;if(wt===void 0){xn("WebGLShadowMap:",Ft,"has no shadow.");continue}if(wt.autoUpdate===!1&&wt.needsUpdate===!1)continue;s.copy(wt.mapSize);let Yt=wt.getFrameExtents();s.multiply(Yt),r.copy(wt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Yt.x),s.x=r.x*Yt.x,wt.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Yt.y),s.y=r.y*Yt.y,wt.mapSize.y=r.y));let It=i.state.buffers.depth.getReversed();if(wt.camera._reversedDepth=It,wt.map===null||lt===!0){if(wt.map!==null&&(wt.map.depthTexture!==null&&(wt.map.depthTexture.dispose(),wt.map.depthTexture=null),wt.map.dispose()),this.type===Ja){if(Ft.isPointLight){xn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}wt.map=new rs(s.x,s.y,{format:Ir,type:Ls,minFilter:zi,magFilter:zi,generateMipmaps:!1}),wt.map.texture.name=Ft.name+".shadowMap",wt.map.depthTexture=new hr(s.x,s.y,cs),wt.map.depthTexture.name=Ft.name+".shadowMapDepth",wt.map.depthTexture.format=Ws,wt.map.depthTexture.compareFunction=null,wt.map.depthTexture.minFilter=gi,wt.map.depthTexture.magFilter=gi}else Ft.isPointLight?(wt.map=new pl(s.x),wt.map.depthTexture=new ko(s.x,Is)):(wt.map=new rs(s.x,s.y),wt.map.depthTexture=new hr(s.x,s.y,Is)),wt.map.depthTexture.name=Ft.name+".shadowMap",wt.map.depthTexture.format=Ws,this.type===sa?(wt.map.depthTexture.compareFunction=It?hf:cf,wt.map.depthTexture.minFilter=zi,wt.map.depthTexture.magFilter=zi):(wt.map.depthTexture.compareFunction=null,wt.map.depthTexture.minFilter=gi,wt.map.depthTexture.magFilter=gi);wt.camera.updateProjectionMatrix()}wt.map.isWebGLCubeRenderTarget!==!0&&(wt.map.width!==s.x||wt.map.height!==s.y)&&wt.map.setSize(s.x,s.y);let _t=wt.map.isWebGLCubeRenderTarget?6:wt.getViewportCount();Ft.isPointLight!==!0&&wt.updateMatrices(Ft,O);let me=(wt.camera.layers.mask&4294967294)!==0?wt.camera.layers:O.layers;for(let Pe=0;Pe<_t;Pe++){let Ke=wt.getCamera(Pe);if(Ft.isPointLight){let Lt=wt.camera,le=wt.matrix,Ue=Ft.distance||Lt.far;Ue!==Lt.far&&(Lt.far=Ue,Lt.updateProjectionMatrix()),fl.setFromMatrixPosition(Ft.matrixWorld),Lt.position.copy(fl),Mf.copy(Lt.position),Mf.add(py[Pe]),Lt.up.copy(my[Pe]),Lt.lookAt(Mf),Lt.updateMatrixWorld(),le.makeTranslation(-fl.x,-fl.y,-fl.z),$p.multiplyMatrices(Lt.projectionMatrix,Lt.matrixWorldInverse),wt._frustum.setFromProjectionMatrix($p,Lt.coordinateSystem,Lt.reversedDepth)}if(wt.map.isWebGLCubeRenderTarget)i.setRenderTarget(wt.map,Pe),i.clear();else{Pe===0&&(i.setRenderTarget(wt.map),i.clear());let Lt=wt.getViewport(Pe);a.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),gt.viewport(a)}n=wt.getFrustum(Pe),U(S,O,Ke,Ft,me,this.type)}wt.isPointLightShadow!==!0&&this.type===Ja&&B(wt,O),wt.needsUpdate=!1}M=this.type,y.needsUpdate=!1,i.setRenderTarget(ot,q,ft)};function B(A,S){let O=t.update(D);x.defines.VSM_SAMPLES!==A.blurSamples&&(x.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,x.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new rs(s.x,s.y,{format:Ir,type:Ls}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),x.uniforms.shadow_pass.value=A.map.depthTexture,x.uniforms.resolution.value.set(A.map.width,A.map.height),x.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(S,null,O,x,D,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(S,null,O,m,D,null)}function k(A,S,O,ot){let q=null,ft=O.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(ft!==void 0)q=ft;else if(q=O.isPointLight===!0?h:l,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let gt=q.uuid,lt=S.uuid,vt=u[gt];vt===void 0&&(vt={},u[gt]=vt);let Et=vt[lt];Et===void 0&&(Et=q.clone(),vt[lt]=Et,S.addEventListener("dispose",H)),q=Et}if(q.visible=S.visible,q.wireframe=S.wireframe,ot===Ja?q.side=S.shadowSide!==null?S.shadowSide:S.side:q.side=S.shadowSide!==null?S.shadowSide:g[S.side],q.alphaMap=S.alphaMap,q.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,q.map=S.map,q.clipShadows=S.clipShadows,q.clippingPlanes=S.clippingPlanes,q.clipIntersection=S.clipIntersection,q.displacementMap=S.displacementMap,q.displacementScale=S.displacementScale,q.displacementBias=S.displacementBias,q.wireframeLinewidth=S.wireframeLinewidth,q.linewidth=S.linewidth,O.isPointLight===!0&&q.isMeshDistanceMaterial===!0){let gt=i.properties.get(q);gt.light=O}return q}function U(A,S,O,ot,q,ft){if(A.visible===!1)return;if(A.layers.test(q)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&ft===Ja)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,A.matrixWorld);let vt=t.update(A),Et=A.material;if(Array.isArray(Et)){let Ft=vt.groups;for(let wt=0,Yt=Ft.length;wt<Yt;wt++){let It=Ft[wt],_t=Et[It.materialIndex];if(_t&&_t.visible){let me=k(A,_t,ot,ft);A.onBeforeShadow(i,A,S,O,vt,me,It),i.renderBufferDirect(O,null,vt,me,A,It),A.onAfterShadow(i,A,S,O,vt,me,It)}}}else if(Et.visible){let Ft=k(A,Et,ot,ft);A.onBeforeShadow(i,A,S,O,vt,Ft,null),i.renderBufferDirect(O,null,vt,Ft,A,null),A.onAfterShadow(i,A,S,O,vt,Ft,null)}}let lt=A.children;for(let vt=0,Et=lt.length;vt<Et;vt++)U(lt[vt],S,O,ot,q,ft)}function H(A){A.target.removeEventListener("dispose",H);for(let O in u){let ot=u[O],q=A.target.uuid;q in ot&&(ot[q].dispose(),delete ot[q])}}}function xy(i,t){function e(){let j=!1,Rt=new ti,Nt=null,Qt=new ti(0,0,0,0);return{setMask:function(ue){Nt!==ue&&!j&&(i.colorMask(ue,ue,ue,ue),Nt=ue)},setLocked:function(ue){j=ue},setClear:function(ue,oe,Ge,te,mn){mn===!0&&(ue*=te,oe*=te,Ge*=te),Rt.set(ue,oe,Ge,te),Qt.equals(Rt)===!1&&(i.clearColor(ue,oe,Ge,te),Qt.copy(Rt))},reset:function(){j=!1,Nt=null,Qt.set(-1,0,0,0)}}}function n(){let j=!1,Rt=!1,Nt=null,Qt=null,ue=null;return{setReversed:function(oe){if(Rt!==oe){let Ge=t.get("EXT_clip_control");oe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Rt=oe;let te=ue;ue=null,this.setClear(te)}},getReversed:function(){return Rt},setTest:function(oe){oe?fe(i.DEPTH_TEST):tn(i.DEPTH_TEST)},setMask:function(oe){Nt!==oe&&!j&&(i.depthMask(oe),Nt=oe)},setFunc:function(oe){if(Rt&&(oe=xp[oe]),Qt!==oe){switch(oe){case fc:i.depthFunc(i.NEVER);break;case dc:i.depthFunc(i.ALWAYS);break;case pc:i.depthFunc(i.LESS);break;case Ba:i.depthFunc(i.LEQUAL);break;case mc:i.depthFunc(i.EQUAL);break;case gc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case _c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Qt=oe}},setLocked:function(oe){j=oe},setClear:function(oe){ue!==oe&&(ue=oe,Rt&&(oe=1-oe),i.clearDepth(oe))},reset:function(){j=!1,Nt=null,Qt=null,ue=null,Rt=!1}}}function s(){let j=!1,Rt=null,Nt=null,Qt=null,ue=null,oe=null,Ge=null,te=null,mn=null;return{setTest:function(Be){j||(Be?fe(i.STENCIL_TEST):tn(i.STENCIL_TEST))},setMask:function(Be){Rt!==Be&&!j&&(i.stencilMask(Be),Rt=Be)},setFunc:function(Be,Le,vn){(Nt!==Be||Qt!==Le||ue!==vn)&&(i.stencilFunc(Be,Le,vn),Nt=Be,Qt=Le,ue=vn)},setOp:function(Be,Le,vn){(oe!==Be||Ge!==Le||te!==vn)&&(i.stencilOp(Be,Le,vn),oe=Be,Ge=Le,te=vn)},setLocked:function(Be){j=Be},setClear:function(Be){mn!==Be&&(i.clearStencil(Be),mn=Be)},reset:function(){j=!1,Rt=null,Nt=null,Qt=null,ue=null,oe=null,Ge=null,te=null,mn=null}}}let r=new e,a=new n,l=new s,h={},u=new WeakMap,d={},g={},x={},m=new WeakMap,w=[],D=null,y=!1,M=null,B=null,k=null,U=null,H=null,A=null,S=null,O=new Tn(0,0,0),ot=0,q=!1,ft=null,gt=null,lt=null,vt=null,Et=null,Ft=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),wt=!1,Yt=0,It=i.getParameter(i.VERSION);It.indexOf("WebGL")!==-1?(Yt=parseFloat(/^WebGL (\d)/.exec(It)[1]),wt=Yt>=1):It.indexOf("OpenGL ES")!==-1&&(Yt=parseFloat(/^OpenGL ES (\d)/.exec(It)[1]),wt=Yt>=2);let _t=null,me={},Pe=i.getParameter(i.SCISSOR_BOX),Ke=i.getParameter(i.VIEWPORT),Lt=new ti().fromArray(Pe),le=new ti().fromArray(Ke);function Ue(j,Rt,Nt,Qt){let ue=new Uint8Array(4),oe=i.createTexture();i.bindTexture(j,oe),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<Nt;Ge++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,Qt,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(Rt+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return oe}let ve={};ve[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),fe(i.DEPTH_TEST),a.setFunc(Ba),Me(!1),sn(Vu),fe(i.CULL_FACE),ce(ra);function fe(j){d[j]!==!0&&(i.enable(j),d[j]=!0)}function tn(j){d[j]!==!1&&(i.disable(j),d[j]=!1)}function Jn(j,Rt){return j===i.FRAMEBUFFER?x[i.DRAW_FRAMEBUFFER]===Rt&&x[i.READ_FRAMEBUFFER]===Rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Rt),x[i.DRAW_FRAMEBUFFER]=Rt,x[i.READ_FRAMEBUFFER]=Rt,!0):x[j]===Rt?!1:(i.bindFramebuffer(j,Rt),x[j]=Rt,!0)}function ze(j){return j===i.FRAMEBUFFER&&(j=i.DRAW_FRAMEBUFFER),x[j]||null}function wn(j,Rt){let Nt=w,Qt=!1;if(j){Nt=m.get(Rt),Nt===void 0&&(Nt=[],m.set(Rt,Nt));let ue=j.textures;if(Nt.length!==ue.length||Nt[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ge=ue.length;oe<Ge;oe++)Nt[oe]=i.COLOR_ATTACHMENT0+oe;Nt.length=ue.length,Qt=!0}}else Nt[0]!==i.BACK&&(Nt[0]=i.BACK,Qt=!0);Qt&&i.drawBuffers(Nt)}function Pn(j){return D!==j?(i.useProgram(j),D=j,!0):!1}let Xt={[aa]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[Gd]:i.FUNC_REVERSE_SUBTRACT};Xt[Vd]=i.MIN,Xt[Hd]=i.MAX;let de={[Wd]:i.ZERO,[Xd]:i.ONE,[qd]:i.SRC_COLOR,[qu]:i.SRC_ALPHA,[jd]:i.SRC_ALPHA_SATURATE,[Jd]:i.DST_COLOR,[Zd]:i.DST_ALPHA,[Yd]:i.ONE_MINUS_SRC_COLOR,[Yu]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[$d]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[np]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(j,Rt,Nt,Qt,ue,oe,Ge,te,mn,Be){if(j===ra){y===!0&&(tn(i.BLEND),y=!1);return}if(y===!1&&(fe(i.BLEND),y=!0),j!==zd){if(j!==M||Be!==q){if((B!==aa||H!==aa)&&(i.blendEquation(i.FUNC_ADD),B=aa,H=aa),Be)switch(j){case Ka:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFunc(i.ONE,i.ONE);break;case Wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:hn("WebGLState: Invalid blending: ",j);break}else switch(j){case Ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wu:hn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:hn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:hn("WebGLState: Invalid blending: ",j);break}k=null,U=null,A=null,S=null,O.set(0,0,0),ot=0,M=j,q=Be}return}ue=ue||Rt,oe=oe||Nt,Ge=Ge||Qt,(Rt!==B||ue!==H)&&(i.blendEquationSeparate(Xt[Rt],Xt[ue]),B=Rt,H=ue),(Nt!==k||Qt!==U||oe!==A||Ge!==S)&&(i.blendFuncSeparate(de[Nt],de[Qt],de[oe],de[Ge]),k=Nt,U=Qt,A=oe,S=Ge),(te.equals(O)===!1||mn!==ot)&&(i.blendColor(te.r,te.g,te.b,mn),O.copy(te),ot=mn),M=j,q=!1}function ke(j,Rt){j.side===Pi?tn(i.CULL_FACE):fe(i.CULL_FACE);let Nt=j.side===Gi;Rt&&(Nt=!Nt),Me(Nt),j.blending===Ka&&j.transparent===!1?ce(ra):ce(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),r.setMask(j.colorWrite);let Qt=j.stencilWrite;l.setTest(Qt),Qt&&(l.setMask(j.stencilWriteMask),l.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),l.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),In(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):tn(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(j){ft!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),ft=j)}function sn(j){j!==Fd?(fe(i.CULL_FACE),j!==gt&&(j===Vu?i.cullFace(i.BACK):j===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tn(i.CULL_FACE),gt=j}function Qe(j){j!==lt&&(wt&&i.lineWidth(j),lt=j)}function In(j,Rt,Nt){j?(fe(i.POLYGON_OFFSET_FILL),(vt!==Rt||Et!==Nt)&&(vt=Rt,Et=Nt,a.getReversed()&&(Rt=-Rt,Nt=-Nt),i.polygonOffset(Rt,Nt))):tn(i.POLYGON_OFFSET_FILL)}function Dn(j){j?fe(i.SCISSOR_TEST):tn(i.SCISSOR_TEST)}function On(j){j===void 0&&(j=i.TEXTURE0+Ft-1),_t!==j&&(i.activeTexture(j),_t=j)}function at(j,Rt,Nt){Nt===void 0&&(_t===null?Nt=i.TEXTURE0+Ft-1:Nt=_t);let Qt=me[Nt];Qt===void 0&&(Qt={type:void 0,texture:void 0},me[Nt]=Qt),(Qt.type!==j||Qt.texture!==Rt)&&(_t!==Nt&&(i.activeTexture(Nt),_t=Nt),i.bindTexture(j,Rt||ve[j]),Qt.type=j,Qt.texture=Rt)}function di(){let j=me[_t];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function An(){try{i.compressedTexImage2D(...arguments)}catch(j){hn("WebGLState:",j)}}function Ve(){try{i.compressedTexImage3D(...arguments)}catch(j){hn("WebGLState:",j)}}function _e(){try{i.texSubImage2D(...arguments)}catch(j){hn("WebGLState:",j)}}function ci(){try{i.texSubImage3D(...arguments)}catch(j){hn("WebGLState:",j)}}function an(){try{i.compressedTexSubImage2D(...arguments)}catch(j){hn("WebGLState:",j)}}function pn(){try{i.compressedTexSubImage3D(...arguments)}catch(j){hn("WebGLState:",j)}}function G(){try{i.texStorage2D(...arguments)}catch(j){hn("WebGLState:",j)}}function C(){try{i.texStorage3D(...arguments)}catch(j){hn("WebGLState:",j)}}function Mt(){try{i.texImage2D(...arguments)}catch(j){hn("WebGLState:",j)}}function jt(){try{i.texImage3D(...arguments)}catch(j){hn("WebGLState:",j)}}function Ht(j){return g[j]!==void 0?g[j]:i.getParameter(j)}function ge(j,Rt){g[j]!==Rt&&(i.pixelStorei(j,Rt),g[j]=Rt)}function ie(j){Lt.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),Lt.copy(j))}function Ot(j){le.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),le.copy(j))}function kt(j,Rt){let Nt=u.get(Rt);Nt===void 0&&(Nt=new WeakMap,u.set(Rt,Nt));let Qt=Nt.get(j);Qt===void 0&&(Qt=i.getUniformBlockIndex(Rt,j.name),i.uniformBlockBinding(Rt,Qt,Qt),Nt.set(j,Qt))}function be(j,Rt,Nt){let ue=u.get(Rt).get(j);h[ue]!==Nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,Nt),h[ue]=Nt)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},g={},_t=null,me={},x={},h={},m=new WeakMap,w=[],D=null,y=!1,M=null,B=null,k=null,U=null,H=null,A=null,S=null,O=new Tn(0,0,0),ot=0,q=!1,ft=null,gt=null,lt=null,vt=null,Et=null,Lt.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:fe,disable:tn,bindFramebuffer:Jn,getBoundFramebuffer:ze,drawBuffers:wn,useProgram:Pn,setBlending:ce,setMaterial:ke,setFlipSided:Me,setCullFace:sn,setLineWidth:Qe,setPolygonOffset:In,setScissorTest:Dn,activeTexture:On,bindTexture:at,unbindTexture:di,compressedTexImage2D:An,compressedTexImage3D:Ve,texImage2D:Mt,texImage3D:jt,pixelStorei:ge,getParameter:Ht,updateUBOMapping:kt,uniformBlockBinding:be,texStorage2D:G,texStorage3D:C,texSubImage2D:_e,texSubImage3D:ci,compressedTexSubImage2D:an,compressedTexSubImage3D:pn,scissor:ie,viewport:Ot,reset:Te}}function _y(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ae,d=new WeakMap,g=new Set,x,m=new WeakMap,w=new Set,D=new FinalizationRegistry(G=>w.delete(G)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(G,C){return y?new OffscreenCanvas(G,C):Co("canvas")}function B(G,C,Mt){let jt=1,Ht=pn(G);if((Ht.width>Mt||Ht.height>Mt)&&(jt=Mt/Math.max(Ht.width,Ht.height)),jt<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let ge=Math.floor(jt*Ht.width),ie=Math.floor(jt*Ht.height);x===void 0&&(x=M(ge,ie));let Ot=C?M(ge,ie):x;return Ot.width=ge,Ot.height=ie,Ot.getContext("2d").drawImage(G,0,0,ge,ie),xn("WebGLRenderer: Texture has been resized from ("+Ht.width+"x"+Ht.height+") to ("+ge+"x"+ie+")."),Ot}else return"data"in G&&xn("WebGLRenderer: Image in DataTexture is too big ("+Ht.width+"x"+Ht.height+")."),G;return G}function k(G){return G.type===cs&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:G.generateMipmaps}function U(G){i.generateMipmap(G)}function H(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(G,C,Mt,jt,Ht,ge=!1){if(G!==null){if(i[G]!==void 0)return i[G];xn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let ie;jt&&(ie=t.get("EXT_texture_norm16"),ie||xn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ot=C;if(C===i.RED&&(Mt===i.FLOAT&&(Ot=i.R32F),Mt===i.HALF_FLOAT&&(Ot=i.R16F),Mt===i.UNSIGNED_BYTE&&(Ot=i.R8),Mt===i.UNSIGNED_SHORT&&ie&&(Ot=ie.R16_EXT),Mt===i.SHORT&&ie&&(Ot=ie.R16_SNORM_EXT)),C===i.RED_INTEGER&&(Mt===i.UNSIGNED_BYTE&&(Ot=i.R8UI),Mt===i.UNSIGNED_SHORT&&(Ot=i.R16UI),Mt===i.UNSIGNED_INT&&(Ot=i.R32UI),Mt===i.BYTE&&(Ot=i.R8I),Mt===i.SHORT&&(Ot=i.R16I),Mt===i.INT&&(Ot=i.R32I)),C===i.RG&&(Mt===i.FLOAT&&(Ot=i.RG32F),Mt===i.HALF_FLOAT&&(Ot=i.RG16F),Mt===i.UNSIGNED_BYTE&&(Ot=i.RG8),Mt===i.UNSIGNED_SHORT&&ie&&(Ot=ie.RG16_EXT),Mt===i.SHORT&&ie&&(Ot=ie.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(Mt===i.UNSIGNED_BYTE&&(Ot=i.RG8UI),Mt===i.UNSIGNED_SHORT&&(Ot=i.RG16UI),Mt===i.UNSIGNED_INT&&(Ot=i.RG32UI),Mt===i.BYTE&&(Ot=i.RG8I),Mt===i.SHORT&&(Ot=i.RG16I),Mt===i.INT&&(Ot=i.RG32I)),C===i.RGB_INTEGER&&(Mt===i.UNSIGNED_BYTE&&(Ot=i.RGB8UI),Mt===i.UNSIGNED_SHORT&&(Ot=i.RGB16UI),Mt===i.UNSIGNED_INT&&(Ot=i.RGB32UI),Mt===i.BYTE&&(Ot=i.RGB8I),Mt===i.SHORT&&(Ot=i.RGB16I),Mt===i.INT&&(Ot=i.RGB32I)),C===i.RGBA_INTEGER&&(Mt===i.UNSIGNED_BYTE&&(Ot=i.RGBA8UI),Mt===i.UNSIGNED_SHORT&&(Ot=i.RGBA16UI),Mt===i.UNSIGNED_INT&&(Ot=i.RGBA32UI),Mt===i.BYTE&&(Ot=i.RGBA8I),Mt===i.SHORT&&(Ot=i.RGBA16I),Mt===i.INT&&(Ot=i.RGBA32I)),C===i.RGB&&(Mt===i.UNSIGNED_SHORT&&ie&&(Ot=ie.RGB16_EXT),Mt===i.SHORT&&ie&&(Ot=ie.RGB16_SNORM_EXT),Mt===i.UNSIGNED_INT_5_9_9_9_REV&&(Ot=i.RGB9_E5),Mt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Ot=i.R11F_G11F_B10F)),C===i.RGBA){let kt=ge?Ro:Vn.getTransfer(Ht);Mt===i.FLOAT&&(Ot=i.RGBA32F),Mt===i.HALF_FLOAT&&(Ot=i.RGBA16F),Mt===i.UNSIGNED_BYTE&&(Ot=kt===$n?i.SRGB8_ALPHA8:i.RGBA8),Mt===i.UNSIGNED_SHORT&&ie&&(Ot=ie.RGBA16_EXT),Mt===i.SHORT&&ie&&(Ot=ie.RGBA16_SNORM_EXT),Mt===i.UNSIGNED_SHORT_4_4_4_4&&(Ot=i.RGBA4),Mt===i.UNSIGNED_SHORT_5_5_5_1&&(Ot=i.RGB5_A1)}return(Ot===i.R16F||Ot===i.R32F||Ot===i.RG16F||Ot===i.RG32F||Ot===i.RGBA16F||Ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Ot}function S(G,C){let Mt;return G?C===null||C===Is||C===la?Mt=i.DEPTH24_STENCIL8:C===cs?Mt=i.DEPTH32F_STENCIL8:C===ja&&(Mt=i.DEPTH24_STENCIL8,xn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Is||C===la?Mt=i.DEPTH_COMPONENT24:C===cs?Mt=i.DEPTH_COMPONENT32F:C===ja&&(Mt=i.DEPTH_COMPONENT16),Mt}function O(G,C){return k(G)===!0||G.isFramebufferTexture&&G.minFilter!==gi&&G.minFilter!==zi?Math.log2(Math.max(C.width,C.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?C.mipmaps.length:1}function ot(G){let C=new WeakRef(G);n.get(G).__ref=C,w.add(C),D.register(G,C,C)}function q(G){let C=n.get(G).__ref;C!==void 0&&(w.delete(C),D.unregister(C))}function ft(G){lt(G.target)}function gt(G){vt(G.target)}function lt(G){G.removeEventListener("dispose",ft),q(G),Ft(G),G.isVideoTexture&&d.delete(G),G.isHTMLTexture&&g.delete(G)}function vt(G){G.removeEventListener("dispose",gt),q(G),Yt(G)}function Et(){for(let G of w){let C=G.deref();C!==void 0&&(C.isRenderTarget===!0?vt(C):lt(C))}w.clear(),g.clear()}function Ft(G){let C=n.get(G);if(C.__webglInit===void 0)return;let Mt=G.source,jt=m.get(Mt);if(jt){let Ht=jt[C.__cacheKey];Ht.usedTimes--,Ht.usedTimes===0&&wt(G),Object.keys(jt).length===0&&m.delete(Mt)}n.remove(G)}function wt(G){let C=n.get(G);i.deleteTexture(C.__webglTexture);let Mt=G.source,jt=m.get(Mt);delete jt[C.__cacheKey],a.memory.textures--}function Yt(G){let C=n.get(G);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Mt=G.depthTexture;if(Mt&&Mt.renderTarget===G&&lt(Mt),G.isWebGLCubeRenderTarget)for(let Ht=0;Ht<6;Ht++){if(Array.isArray(C.__webglFramebuffer[Ht]))for(let ge=0;ge<C.__webglFramebuffer[Ht].length;ge++)i.deleteFramebuffer(C.__webglFramebuffer[Ht][ge]);else i.deleteFramebuffer(C.__webglFramebuffer[Ht]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Ht])}else{if(Array.isArray(C.__webglFramebuffer))for(let Ht=0;Ht<C.__webglFramebuffer.length;Ht++)i.deleteFramebuffer(C.__webglFramebuffer[Ht]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Ht=0;Ht<C.__webglColorRenderbuffer.length;Ht++)C.__webglColorRenderbuffer[Ht]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Ht]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let jt=G.textures;for(let Ht=0,ge=jt.length;Ht<ge;Ht++){let ie=n.get(jt[Ht]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(jt[Ht])}n.remove(G)}let It=0;function _t(){It=0}function me(){return It}function Pe(G){It=G}function Ke(){let G=It;return G>=s.maxTextures&&xn("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),It+=1,G}function Lt(G){let C=[];return C.push(G.wrapS),C.push(G.wrapT),C.push(G.wrapR||0),C.push(G.magFilter),C.push(G.minFilter),C.push(G.anisotropy),C.push(G.internalFormat),C.push(G.format),C.push(G.type),C.push(G.generateMipmaps),C.push(G.mipmapsAutoUpdate),C.push(G.premultiplyAlpha),C.push(G.flipY),C.push(G.unpackAlignment),C.push(G.colorSpace),C.join()}function le(G,C){let Mt=n.get(G);if(G.isVideoTexture&&ci(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&Mt.__version!==G.version){let jt=G.image;if(jt===null)xn("WebGLRenderer: Texture marked for update but no image data found.");else if(jt.complete===!1)xn("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(Mt,G,C);return}}else G.isExternalTexture&&(Mt.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture,i.TEXTURE0+C)}function Ue(G,C){let Mt=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&Mt.__version!==G.version){ce(Mt,G,C);return}else G.isExternalTexture&&(Mt.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Mt.__webglTexture,i.TEXTURE0+C)}function ve(G,C){let Mt=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&Mt.__version!==G.version){ce(Mt,G,C);return}e.bindTexture(i.TEXTURE_3D,Mt.__webglTexture,i.TEXTURE0+C)}function fe(G,C){let Mt=n.get(G);if(G.version>0&&Mt.__version!==G.version){ke(Mt,G,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture,i.TEXTURE0+C)}let tn={[$r]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[yc]:i.MIRRORED_REPEAT},Jn={[gi]:i.NEAREST,[$c]:i.NEAREST_MIPMAP_NEAREST,[ef]:i.NEAREST_MIPMAP_LINEAR,[zi]:i.LINEAR,[rp]:i.LINEAR_MIPMAP_NEAREST,[oa]:i.LINEAR_MIPMAP_LINEAR},ze={[cp]:i.NEVER,[uf]:i.ALWAYS,[hp]:i.LESS,[cf]:i.LEQUAL,[up]:i.EQUAL,[hf]:i.GEQUAL,[fp]:i.GREATER,[dp]:i.NOTEQUAL};function wn(G,C){let Mt=C.magFilter,jt=C.minFilter;if(C.type===cs&&C.format!==Ws&&C.format!==Ks&&t.has("OES_texture_float_linear")===!1&&((Mt!==gi||jt!==gi&&jt!==$c)&&Hs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Mt=gi,jt=jt!==gi&&jt!==zi&&C.mipmaps.length>0?$c:gi),i.texParameteri(G,i.TEXTURE_WRAP_S,tn[C.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,tn[C.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,tn[C.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,Jn[Mt]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,Jn[jt]),C.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,ze[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===gi||C.minFilter!==ef&&C.minFilter!==oa||C.type===cs&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let Ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(G,Ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Pn(G,C){let Mt=!1;G.__webglInit===void 0&&(G.__webglInit=!0,C.addEventListener("dispose",ft),ot(C));let jt=C.source,Ht=m.get(jt);Ht===void 0&&(Ht={},m.set(jt,Ht));let ge=Lt(C);if(ge!==G.__cacheKey){Ht[ge]===void 0&&(Ht[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Mt=!0),Ht[ge].usedTimes++;let ie=Ht[G.__cacheKey];ie!==void 0&&(Ht[G.__cacheKey].usedTimes--,ie.usedTimes===0&&wt(C)),G.__cacheKey=ge,G.__webglTexture=Ht[ge].texture}return Mt}function Xt(G,C,Mt){return Math.floor(Math.floor(G/Mt)/C)}function de(G,C,Mt,jt){let ge=G.updateRanges;if(ge.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,Mt,jt,C.data);else{ge.sort((Te,j)=>Te.start-j.start);let ie=0;for(let Te=1;Te<ge.length;Te++){let j=ge[ie],Rt=ge[Te],Nt=j.start+j.count,Qt=Xt(Rt.start,C.width,4),ue=Xt(j.start,C.width,4);Rt.start<=Nt+1&&Qt===ue&&Xt(Rt.start+Rt.count-1,C.width,4)===Qt?j.count=Math.max(j.count,Rt.start+Rt.count-j.start):(++ie,ge[ie]=Rt)}ge.length=ie+1;let Ot=e.getParameter(i.UNPACK_ROW_LENGTH),kt=e.getParameter(i.UNPACK_SKIP_PIXELS),be=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Te=0,j=ge.length;Te<j;Te++){let Rt=ge[Te],Nt=Math.floor(Rt.start/4),Qt=Math.ceil(Rt.count/4),ue=Nt%C.width,oe=Math.floor(Nt/C.width),Ge=Qt,te=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),e.pixelStorei(i.UNPACK_SKIP_ROWS,oe),e.texSubImage2D(i.TEXTURE_2D,0,ue,oe,Ge,te,Mt,jt,C.data)}G.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function ce(G,C,Mt){let jt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(jt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(jt=i.TEXTURE_3D);let Ht=Pn(G,C),ge=C.source;e.bindTexture(jt,G.__webglTexture,i.TEXTURE0+Mt);let ie=n.get(ge);if(ge.version!==ie.__version||Ht===!0){if(e.activeTexture(i.TEXTURE0+Mt),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let te=Vn.getPrimaries(Vn.workingColorSpace),mn=C.colorSpace===pr?null:Vn.getPrimaries(C.colorSpace),Be=C.colorSpace===pr||te===mn?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let kt=B(C.image,!1,s.maxTextureSize);kt=an(C,kt);let be=r.convert(C.format,C.colorSpace),Te=r.convert(C.type),j=A(C.internalFormat,be,Te,C.normalized,C.colorSpace,C.isVideoTexture);wn(jt,C);let Rt,Nt=C.mipmaps,Qt=C.isVideoTexture!==!0,ue=ie.__version===void 0||Ht===!0,oe=ge.dataReady,Ge=O(C,kt);if(C.isDepthTexture)j=S(C.format===Ks,C.type),ue&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,j,kt.width,kt.height):e.texImage2D(i.TEXTURE_2D,0,j,kt.width,kt.height,0,be,Te,null));else if(C.isDataTexture)if(Nt.length>0){Qt&&ue&&e.texStorage2D(i.TEXTURE_2D,Ge,j,Nt[0].width,Nt[0].height);for(let te=0,mn=Nt.length;te<mn;te++)Rt=Nt[te],Qt?oe&&e.texSubImage2D(i.TEXTURE_2D,te,0,0,Rt.width,Rt.height,be,Te,Rt.data):e.texImage2D(i.TEXTURE_2D,te,j,Rt.width,Rt.height,0,be,Te,Rt.data);C.generateMipmaps=!1}else Qt?(ue&&e.texStorage2D(i.TEXTURE_2D,Ge,j,kt.width,kt.height),oe&&de(C,kt,be,Te)):e.texImage2D(i.TEXTURE_2D,0,j,kt.width,kt.height,0,be,Te,kt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Qt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,j,Nt[0].width,Nt[0].height,kt.depth);for(let te=0,mn=Nt.length;te<mn;te++)if(Rt=Nt[te],C.format!==Ds)if(be!==null)if(Qt){if(oe)if(C.layerUpdates.size>0){let Be=yf(Rt.width,Rt.height,C.format,C.type);for(let Le of C.layerUpdates){let vn=Rt.data.subarray(Le*Be/Rt.data.BYTES_PER_ELEMENT,(Le+1)*Be/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Le,Rt.width,Rt.height,1,be,vn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Rt.width,Rt.height,kt.depth,be,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,j,Rt.width,Rt.height,kt.depth,0,Rt.data,0,0);else xn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?oe&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Rt.width,Rt.height,kt.depth,be,Te,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,te,j,Rt.width,Rt.height,kt.depth,0,be,Te,Rt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Qt&&ue&&e.texStorage2D(i.TEXTURE_2D,Ge,j,Nt[0].width,Nt[0].height);for(let te=0,mn=Nt.length;te<mn;te++)Rt=Nt[te],C.format!==Ds?be!==null?Qt?oe&&e.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,Rt.width,Rt.height,be,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,te,j,Rt.width,Rt.height,0,Rt.data):xn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?oe&&e.texSubImage2D(i.TEXTURE_2D,te,0,0,Rt.width,Rt.height,be,Te,Rt.data):e.texImage2D(i.TEXTURE_2D,te,j,Rt.width,Rt.height,0,be,Te,Rt.data)}else if(C.isDataArrayTexture)if(Qt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,j,kt.width,kt.height,kt.depth),oe)if(C.layerUpdates.size>0){let te=yf(kt.width,kt.height,C.format,C.type);for(let mn of C.layerUpdates){let Be=kt.data.subarray(mn*te/kt.data.BYTES_PER_ELEMENT,(mn+1)*te/kt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mn,kt.width,kt.height,1,be,Te,Be)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,kt.width,kt.height,kt.depth,be,Te,kt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,kt.width,kt.height,kt.depth,0,be,Te,kt.data);else if(C.isData3DTexture)Qt?(ue&&e.texStorage3D(i.TEXTURE_3D,Ge,j,kt.width,kt.height,kt.depth),oe&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,kt.width,kt.height,kt.depth,be,Te,kt.data)):e.texImage3D(i.TEXTURE_3D,0,j,kt.width,kt.height,kt.depth,0,be,Te,kt.data);else if(C.isFramebufferTexture){if(ue)if(Qt)e.texStorage2D(i.TEXTURE_2D,Ge,j,kt.width,kt.height);else{let te=kt.width,mn=kt.height;for(let Be=0;Be<Ge;Be++)e.texImage2D(i.TEXTURE_2D,Be,j,te,mn,0,be,Te,null),te>>=1,mn>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),kt.hasAttribute("drawable")||kt.setAttribute("drawable",""),kt.parentNode!==te){te.appendChild(kt),g.add(C),te.onpaint=vn=>{let ri=vn.changedElements;for(let un of g)ri.includes(un.image)&&(un.needsUpdate=!0)},te.requestPaint();return}let mn;try{mn=te.getElementImageDefaultSize(kt)}catch(vn){if(vn.name!=="InvalidStateError")throw vn;te.requestPaint();return}let Be=Math.ceil(mn.width),Le=Math.ceil(mn.height);if(Be===0||Le===0)return;(ue||G.__width!==Be||G.__height!==Le)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,Le,0,i.RGBA,i.UNSIGNED_BYTE,null),G.__width=Be,G.__height=Le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,kt,{width:Be,height:Le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(Qt&&ue){let te=pn(Nt[0]);e.texStorage2D(i.TEXTURE_2D,Ge,j,te.width,te.height)}for(let te=0,mn=Nt.length;te<mn;te++)Rt=Nt[te],Qt?oe&&e.texSubImage2D(i.TEXTURE_2D,te,0,0,be,Te,Rt):e.texImage2D(i.TEXTURE_2D,te,j,be,Te,Rt);C.generateMipmaps=!1}else if(Qt){if(ue){let te=pn(kt);e.texStorage2D(i.TEXTURE_2D,Ge,j,te.width,te.height)}oe&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Te,kt)}else e.texImage2D(i.TEXTURE_2D,0,j,be,Te,kt);k(C)&&C.mipmapsAutoUpdate===!0&&U(jt),ie.__version=ge.version,C.onUpdate&&C.onUpdate(C)}G.__version=C.version}function ke(G,C,Mt){if(C.image.length!==6)return;let jt=Pn(G,C),Ht=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+Mt);let ge=n.get(Ht);if(Ht.version!==ge.__version||jt===!0){e.activeTexture(i.TEXTURE0+Mt);let ie=Vn.getPrimaries(Vn.workingColorSpace),Ot=C.colorSpace===pr?null:Vn.getPrimaries(C.colorSpace),kt=C.colorSpace===pr||ie===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let be=C.isCompressedTexture||C.image[0].isCompressedTexture,Te=C.image[0]&&C.image[0].isDataTexture,j=[];for(let Le=0;Le<6;Le++)!be&&!Te?j[Le]=B(C.image[Le],!0,s.maxCubemapSize):j[Le]=Te?C.image[Le].image:C.image[Le],j[Le]=an(C,j[Le]);let Rt=j[0],Nt=r.convert(C.format,C.colorSpace),Qt=r.convert(C.type),ue=A(C.internalFormat,Nt,Qt,C.normalized,C.colorSpace),oe=C.isVideoTexture!==!0,Ge=ge.__version===void 0||jt===!0,te=Ht.dataReady,mn=O(C,Rt);wn(i.TEXTURE_CUBE_MAP,C);let Be;if(C.isDepthTexture){if(ue=S(C.format===Ks,C.type),Ge)if(oe)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,Rt.width,Rt.height);else for(let Le=0;Le<6;Le++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ue,Rt.width,Rt.height,0,Nt,Qt,null)}else if(be){oe&&Ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mn,ue,Rt.width,Rt.height);for(let Le=0;Le<6;Le++){Be=j[Le].mipmaps;for(let vn=0;vn<Be.length;vn++){let ri=Be[vn];C.format!==Ds?Nt!==null?oe?te&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,vn,0,0,ri.width,ri.height,Nt,ri.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,vn,ue,ri.width,ri.height,0,ri.data):xn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,vn,0,0,ri.width,ri.height,Nt,Qt,ri.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,vn,ue,ri.width,ri.height,0,Nt,Qt,ri.data)}}}else{if(Be=C.mipmaps,oe&&Ge){Be.length>0&&mn++;let Le=pn(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mn,ue,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(Te){oe?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,j[Le].width,j[Le].height,Nt,Qt,j[Le].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ue,j[Le].width,j[Le].height,0,Nt,Qt,j[Le].data);for(let vn=0;vn<Be.length;vn++){let un=Be[vn].image[Le].image;oe?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,vn+1,0,0,un.width,un.height,Nt,Qt,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,vn+1,ue,un.width,un.height,0,Nt,Qt,un.data)}}else{oe?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Nt,Qt,j[Le]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ue,Nt,Qt,j[Le]);for(let vn=0;vn<Be.length;vn++){let ri=Be[vn];oe?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,vn+1,0,0,Nt,Qt,ri.image[Le]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,vn+1,ue,Nt,Qt,ri.image[Le])}}}k(C)&&C.mipmapsAutoUpdate===!0&&U(i.TEXTURE_CUBE_MAP),ge.__version=Ht.version,C.onUpdate&&C.onUpdate(C)}G.__version=C.version}function Me(G,C,Mt,jt,Ht,ge){let ie=r.convert(Mt.format,Mt.colorSpace),Ot=r.convert(Mt.type),kt=A(Mt.internalFormat,ie,Ot,Mt.normalized,Mt.colorSpace),be=n.get(C),Te=n.get(Mt);if(Te.__renderTarget=C,!be.__hasExternalTextures){let j=Math.max(1,C.width>>ge),Rt=Math.max(1,C.height>>ge);Ht===i.TEXTURE_3D||Ht===i.TEXTURE_2D_ARRAY?e.texImage3D(Ht,ge,kt,j,Rt,C.depth,0,ie,Ot,null):e.texImage2D(Ht,ge,kt,j,Rt,0,ie,Ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,G),_e(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,jt,Ht,Te.__webglTexture,0,Ve(C)):(Ht===i.TEXTURE_2D||Ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,jt,Ht,Te.__webglTexture,ge),e.bindFramebuffer(i.FRAMEBUFFER,null)}function sn(G,C,Mt){if(i.bindRenderbuffer(i.RENDERBUFFER,G),C.depthBuffer){let jt=C.depthTexture,Ht=jt&&jt.isDepthTexture?jt.type:null,ge=S(C.stencilBuffer,Ht),ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(C),ge,C.width,C.height):Mt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(C),ge,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ge,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,G)}else{let jt=C.textures;for(let Ht=0;Ht<jt.length;Ht++){let ge=jt[Ht],ie=r.convert(ge.format,ge.colorSpace),Ot=r.convert(ge.type),kt=A(ge.internalFormat,ie,Ot,ge.normalized,ge.colorSpace);_e(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(C),kt,C.width,C.height):Mt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(C),kt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,kt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(G,C,Mt){let jt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,G),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ht=n.get(C.depthTexture);Ht.__renderTarget=C;let ge=jt?C.depthTexture.image[0]:C.depthTexture.image;(!Ht.__webglTexture||ge.width!==C.width||ge.height!==C.height)&&(ge.width=C.width,ge.height=C.height,C.depthTexture.needsUpdate=!0),jt?fe(C.depthTexture,0):le(C.depthTexture,0);let ie=Ht.__webglTexture,Ot=Ve(C),kt=jt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt:i.TEXTURE_2D,be=C.depthTexture.format===Ks?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ws)_e(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,kt,ie,0,Ot):i.framebufferTexture2D(i.FRAMEBUFFER,be,kt,ie,0);else if(C.depthTexture.format===Ks)_e(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,kt,ie,0,Ot):i.framebufferTexture2D(i.FRAMEBUFFER,be,kt,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function In(G){let C=n.get(G),Mt=G.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==G.depthTexture){let jt=G.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),jt){let Ht=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,jt.removeEventListener("dispose",Ht)};jt.addEventListener("dispose",Ht),C.__depthDisposeCallback=Ht}C.__boundDepthTexture=jt}if(G.depthTexture&&!C.__autoAllocateDepthBuffer)if(Mt)for(let jt=0;jt<6;jt++)Qe(C.__webglFramebuffer[jt],G,jt);else G.texture.mipmaps.length>0?Qe(C.__webglFramebuffer[0],G,0):Qe(C.__webglFramebuffer,G,0);else if(Mt){C.__webglDepthbuffer=[];for(let jt=0;jt<6;jt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[jt]),C.__webglDepthbuffer[jt]===void 0)C.__webglDepthbuffer[jt]=i.createRenderbuffer(),sn(C.__webglDepthbuffer[jt],G,!1);else{let Ht=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=C.__webglDepthbuffer[jt];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,ge)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),sn(C.__webglDepthbuffer,G,!1);else{let Ht=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,ge)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dn(G,C,Mt){let jt=n.get(G);C!==void 0&&Me(jt.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Mt!==void 0&&In(G)}function On(G){let C=G.texture,Mt=n.get(G),jt=n.get(C);G.addEventListener("dispose",gt),ot(G);let Ht=G.textures,ge=G.isWebGLCubeRenderTarget===!0,ie=Ht.length>1;if(ie||(jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture()),jt.__version=C.version,a.memory.textures++),ge){Mt.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(C.mipmaps.length>0){Mt.__webglFramebuffer[Ot]=[];for(let kt=0;kt<C.mipmaps.length;kt++)Mt.__webglFramebuffer[Ot][kt]=i.createFramebuffer()}else Mt.__webglFramebuffer[Ot]=i.createFramebuffer()}else{if(C.mipmaps.length>0){Mt.__webglFramebuffer=[];for(let Ot=0;Ot<C.mipmaps.length;Ot++)Mt.__webglFramebuffer[Ot]=i.createFramebuffer()}else Mt.__webglFramebuffer=i.createFramebuffer();if(ie)for(let Ot=0,kt=Ht.length;Ot<kt;Ot++){let be=n.get(Ht[Ot]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(G.samples>0&&_e(G)===!1){Mt.__webglMultisampledFramebuffer=i.createFramebuffer(),Mt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);for(let Ot=0;Ot<Ht.length;Ot++){let kt=Ht[Ot];Mt.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Ot]);let be=r.convert(kt.format,kt.colorSpace),Te=r.convert(kt.type),j=A(kt.internalFormat,be,Te,kt.normalized,kt.colorSpace,G.isXRRenderTarget===!0),Rt=Ve(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,j,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(Mt.__webglDepthRenderbuffer=i.createRenderbuffer(),sn(Mt.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){e.bindTexture(i.TEXTURE_CUBE_MAP,jt.__webglTexture),wn(i.TEXTURE_CUBE_MAP,C);for(let Ot=0;Ot<6;Ot++)if(C.mipmaps.length>0)for(let kt=0;kt<C.mipmaps.length;kt++)Me(Mt.__webglFramebuffer[Ot][kt],G,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,kt);else Me(Mt.__webglFramebuffer[Ot],G,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);k(C)?U(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(ie){for(let Ot=0,kt=Ht.length;Ot<kt;Ot++){let be=Ht[Ot],Te=n.get(be),j=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(j=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,Te.__webglTexture),wn(j,be),Me(Mt.__webglFramebuffer,G,be,i.COLOR_ATTACHMENT0+Ot,j,0),k(be)&&U(j)}e.unbindTexture()}else{let Ot=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Ot=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,jt.__webglTexture),wn(Ot,C),C.mipmaps.length>0)for(let kt=0;kt<C.mipmaps.length;kt++)Me(Mt.__webglFramebuffer[kt],G,C,i.COLOR_ATTACHMENT0,Ot,kt);else Me(Mt.__webglFramebuffer,G,C,i.COLOR_ATTACHMENT0,Ot,0);k(C)?U(Ot):C.mipmaps.length>0&&i.texParameteri(Ot,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&In(G)}function at(G){let C=G.textures;for(let Mt=0,jt=C.length;Mt<jt;Mt++){let Ht=C[Mt];if(k(Ht)&&Ht.mipmapsAutoUpdate===!0){let ge=H(G),ie=n.get(Ht).__webglTexture;e.bindTexture(ge,ie),U(ge),e.unbindTexture()}}}let di=[];function An(G){if(G.samples>0){if(_e(G)===!1){let C=G.textures,Mt=G.width,jt=G.height,Ht=i.COLOR_BUFFER_BIT,ge=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(G),Ot=C.length>1;if(Ot)for(let be=0;be<C.length;be++)e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let be=0;be<C.length;be++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(Ht|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(Ht|=i.STENCIL_BUFFER_BIT)),Ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[be]);let Te=n.get(C[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,Mt,jt,0,0,Mt,jt,Ht,i.NEAREST),h===!0&&(di.length=0,di.push(i.COLOR_ATTACHMENT0+be),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&di.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,di))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let be=0;be<C.length;be++){e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ie.__webglColorRenderbuffer[be]);let Te=n.get(C[be]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&h){let C=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ve(G){return Math.min(s.maxSamples,G.samples)}function _e(G){let C=n.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ci(G){let C=a.render.frame;d.get(G)!==C&&(d.set(G,C),G.update())}function an(G,C){let Mt=G.colorSpace,jt=G.format,Ht=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||Mt!==Eo&&Mt!==pr&&(Vn.getTransfer(Mt)===$n?(jt!==Ds||Ht!==ts)&&xn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):hn("WebGLTextures: Unsupported texture color space:",Mt)),C}function pn(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(u.width=G.naturalWidth||G.width,u.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(u.width=G.displayWidth,u.height=G.displayHeight):(u.width=G.width,u.height=G.height),u}this.allocateTextureUnit=Ke,this.resetTextureUnits=_t,this.getTextureUnits=me,this.setTextureUnits=Pe,this.setTexture2D=le,this.setTexture2DArray=Ue,this.setTexture3D=ve,this.setTextureCube=fe,this.rebindTextures=Dn,this.setupRenderTarget=On,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=An,this.setupDepthRenderbuffer=In,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=_e,this.dispose=Et}function yy(i,t){function e(n,s=pr){let r,a=Vn.getTransfer(s);if(n===ts)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===af)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nf)return i.BYTE;if(n===sf)return i.SHORT;if(n===ja)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===Is)return i.UNSIGNED_INT;if(n===cs)return i.FLOAT;if(n===Ls)return i.HALF_FLOAT;if(n===of)return i.ALPHA;if(n===lf)return i.RGB;if(n===Ds)return i.RGBA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===Ks)return i.DEPTH_STENCIL;if(n===Qc)return i.RED;if(n===th)return i.RED_INTEGER;if(n===Ir)return i.RG;if(n===eh)return i.RG_INTEGER;if(n===nh)return i.RGBA_INTEGER;if(n===rl||n===al||n===ol||n===ll)if(a===$n)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ih||n===sh||n===rh||n===ah)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oh||n===lh||n===ch||n===hh||n===uh||n===cl||n===fh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oh||n===lh)return a===$n?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ch)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hh)return r.COMPRESSED_R11_EAC;if(n===uh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cl)return r.COMPRESSED_RG11_EAC;if(n===fh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===yh||n===vh||n===Mh||n===bh||n===Sh||n===wh||n===Th||n===Ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dh)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ph)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mh)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gh)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xh)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_h)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yh)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vh)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mh)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bh)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sh)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wh)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Th)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ah)return a===$n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eh||n===Rh||n===Ch)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Eh)return a===$n?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===Ih||n===hl||n===Lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===la?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,My=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ys({vertexShader:vy,fragmentShader:My,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ni(new na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pf=class extends Xs{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,d=null,g=null,x=null,m=null,w=null,D=typeof XRWebGLBinding<"u",y=new Cf,M={},B=e.getContextAttributes(),k=null,U=null,H=[],A=[],S=new ae,O=null,ot=null,q=new Ji;q.viewport=new ti;let ft=new Ji;ft.viewport=new ti;let gt=[q,ft],lt=new Yc,vt=null,Et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Lt){let le=H[Lt];return le===void 0&&(le=new Ha,H[Lt]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Lt){let le=H[Lt];return le===void 0&&(le=new Ha,H[Lt]=le),le.getGripSpace()},this.getHand=function(Lt){let le=H[Lt];return le===void 0&&(le=new Ha,H[Lt]=le),le.getHandSpace()};function Ft(Lt){let le=A.indexOf(Lt.inputSource);if(le===-1)return;let Ue=H[le];Ue!==void 0&&(Ue.update(Lt.inputSource,Lt.frame,u||a),Ue.dispatchEvent({type:Lt.type,data:Lt.inputSource}))}function wt(){s.removeEventListener("select",Ft),s.removeEventListener("selectstart",Ft),s.removeEventListener("selectend",Ft),s.removeEventListener("squeeze",Ft),s.removeEventListener("squeezestart",Ft),s.removeEventListener("squeezeend",Ft),s.removeEventListener("end",wt),s.removeEventListener("inputsourceschange",Yt);for(let Lt=0;Lt<H.length;Lt++){let le=A[Lt];le!==null&&(A[Lt]=null,H[Lt].disconnect(le))}vt=null,Et=null,y.reset();for(let Lt in M)delete M[Lt];if(t.setRenderTarget(k),m=null,x=null,g=null,s=null,U=null,Ke.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(S.width,S.height,!1),ot!==null){let Lt=ot.camera;Lt.fov=ot.fov,Lt.zoom=ot.zoom,Lt.updateProjectionMatrix(),ot=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Lt){r=Lt,n.isPresenting===!0&&xn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Lt){l=Lt,n.isPresenting===!0&&xn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Lt){u=Lt},this.getBaseLayer=function(){return x!==null?x:m},this.getBinding=function(){return g===null&&D&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(Lt){if(s=Lt,s!==null){if(k=t.getRenderTarget(),s.addEventListener("select",Ft),s.addEventListener("selectstart",Ft),s.addEventListener("selectend",Ft),s.addEventListener("squeeze",Ft),s.addEventListener("squeezestart",Ft),s.addEventListener("squeezeend",Ft),s.addEventListener("end",wt),s.addEventListener("inputsourceschange",Yt),B.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(S),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,ve=null,fe=null;B.depth&&(fe=B.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ue=B.stencil?Ks:Ws,ve=B.stencil?la:Is);let tn={colorFormat:e.RGBA8,depthFormat:fe,scaleFactor:r};g=this.getBinding(),x=g.createProjectionLayer(tn),s.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),U=new rs(x.textureWidth,x.textureHeight,{format:Ds,type:ts,depthTexture:new hr(x.textureWidth,x.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:B.stencil,colorSpace:t.outputColorSpace,samples:B.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let Ue={antialias:B.antialias,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Ue),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),U=new rs(m.framebufferWidth,m.framebufferHeight,{format:Ds,type:ts,colorSpace:t.outputColorSpace,stencilBuffer:B.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Yt(Lt){for(let le=0;le<Lt.removed.length;le++){let Ue=Lt.removed[le],ve=A.indexOf(Ue);ve>=0&&(A[ve]=null,H[ve].disconnect(Ue))}for(let le=0;le<Lt.added.length;le++){let Ue=Lt.added[le],ve=A.indexOf(Ue);if(ve===-1){for(let tn=0;tn<H.length;tn++)if(tn>=A.length){A.push(Ue),ve=tn;break}else if(A[tn]===null){A[tn]=Ue,ve=tn;break}if(ve===-1)break}let fe=H[ve];fe&&fe.connect(Ue)}}function It(Lt,le){le===null?Lt.matrixWorld.copy(Lt.matrix):Lt.matrixWorld.multiplyMatrices(le.matrixWorld,Lt.matrix),Lt.matrixWorldInverse.copy(Lt.matrixWorld).invert()}this.updateCamera=function(Lt){if(s===null)return;let le=Lt.near,Ue=Lt.far;y.texture!==null&&(y.depthNear>0&&(le=y.depthNear),y.depthFar>0&&(Ue=y.depthFar)),lt.near=ft.near=q.near=le,lt.far=ft.far=q.far=Ue,(vt!==lt.near||Et!==lt.far)&&(s.updateRenderState({depthNear:lt.near,depthFar:lt.far}),vt=lt.near,Et=lt.far),lt.layers.mask=Lt.layers.mask|6,q.layers.mask=lt.layers.mask&-5,ft.layers.mask=lt.layers.mask&-3;let ve=Lt.parent,fe=lt.cameras;It(lt,ve);for(let tn=0;tn<fe.length;tn++)It(fe[tn],ve);lt.projectionMatrix.copy(q.projectionMatrix),lt.projectionMatrixInverse.copy(q.projectionMatrixInverse),ot===null&&Lt.isPerspectiveCamera&&(ot={camera:Lt,fov:Lt.fov,zoom:Lt.zoom}),_t(Lt,lt,ve)};function _t(Lt,le,Ue){Ue===null?Lt.matrix.copy(le.matrixWorld):(Lt.matrix.copy(Ue.matrixWorld),Lt.matrix.invert(),Lt.matrix.multiply(le.matrixWorld)),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.updateMatrixWorld(!0),Lt.projectionMatrix.copy(le.projectionMatrix),Lt.projectionMatrixInverse.copy(le.projectionMatrixInverse),Lt.isPerspectiveCamera&&(Lt.fov=Mc*2*Math.atan(1/Lt.projectionMatrix.elements[5]),Lt.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(x===null&&m===null))return h},this.setFoveation=function(Lt){h=Lt,x!==null&&(x.fixedFoveation=Lt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Lt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(lt)},this.getCameraTexture=function(Lt){return M[Lt]};let me=null;function Pe(Lt,le){if(d=le.getViewerPose(u||a),w=le,d!==null){let Ue=d.views;m!==null&&(t.setRenderTargetFramebuffer(U,m.framebuffer),t.setRenderTarget(U));let ve=!1;Ue.length!==lt.cameras.length&&(lt.cameras.length=0,ve=!0);for(let ze=0;ze<Ue.length;ze++){let wn=Ue[ze],Pn=null;if(m!==null)Pn=m.getViewport(wn);else{let de=g.getViewSubImage(x,wn);Pn=de.viewport,ze===0&&(t.setRenderTargetTextures(U,de.colorTexture,de.depthStencilTexture),t.setRenderTarget(U))}let Xt=gt[ze];Xt===void 0&&(Xt=new Ji,Xt.layers.enable(ze),Xt.viewport=new ti,gt[ze]=Xt),Xt.matrix.fromArray(wn.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(wn.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(Pn.x,Pn.y,Pn.width,Pn.height),ze===0&&(lt.matrix.copy(Xt.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),ve===!0&&lt.cameras.push(Xt)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&D){g=n.getBinding();let ze=g.getDepthInformation(Ue[0]);ze&&ze.isValid&&ze.texture&&y.init(ze,s.renderState)}if(fe&&fe.includes("camera-access")&&D){t.state.unbindTexture(),g=n.getBinding();for(let ze=0;ze<Ue.length;ze++){let wn=Ue[ze].camera;if(wn){let Pn=M[wn];Pn||(Pn=new Go,M[wn]=Pn);let Xt=g.getCameraImage(wn);Pn.sourceTexture=Xt}}}}for(let Ue=0;Ue<H.length;Ue++){let ve=A[Ue],fe=H[Ue];ve!==null&&fe!==void 0&&fe.update(ve,le,u||a)}me&&me(Lt,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),w=null}let Ke=new Jp;Ke.setAnimationLoop(Pe),this.setAnimationLoop=function(Lt){me=Lt},this.dispose=function(){}}},by=new yn,a0=new Sn;a0.set(-1,0,0,0,1,0,0,0,1);function Sy(i,t){function e(y,M){y.matrixAutoUpdate===!0&&y.updateMatrix(),M.value.copy(y.matrix)}function n(y,M){M.color.getRGB(y.fogColor.value,gf(i)),M.isFog?(y.fogNear.value=M.near,y.fogFar.value=M.far):M.isFogExp2&&(y.fogDensity.value=M.density)}function s(y,M,B,k,U){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?r(y,M):M.isMeshLambertMaterial?(r(y,M),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(r(y,M),g(y,M)):M.isMeshPhongMaterial?(r(y,M),d(y,M),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(r(y,M),x(y,M),M.isMeshPhysicalMaterial&&m(y,M,U)):M.isMeshMatcapMaterial?(r(y,M),w(y,M)):M.isMeshDepthMaterial?r(y,M):M.isMeshDistanceMaterial?(r(y,M),D(y,M)):M.isMeshNormalMaterial?r(y,M):M.isLineBasicMaterial?(a(y,M),M.isLineDashedMaterial&&l(y,M)):M.isPointsMaterial?h(y,M,B,k):M.isSpriteMaterial?u(y,M):M.isShadowMaterial?(y.color.value.copy(M.color),y.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function r(y,M){y.opacity.value=M.opacity,M.color&&y.diffuse.value.copy(M.color),M.emissive&&y.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(y.map.value=M.map,e(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,e(M.alphaMap,y.alphaMapTransform)),M.bumpMap&&(y.bumpMap.value=M.bumpMap,e(M.bumpMap,y.bumpMapTransform),y.bumpScale.value=M.bumpScale,M.side===Gi&&(y.bumpScale.value*=-1)),M.normalMap&&(y.normalMap.value=M.normalMap,e(M.normalMap,y.normalMapTransform),y.normalScale.value.copy(M.normalScale),M.side===Gi&&y.normalScale.value.negate()),M.displacementMap&&(y.displacementMap.value=M.displacementMap,e(M.displacementMap,y.displacementMapTransform),y.displacementScale.value=M.displacementScale,y.displacementBias.value=M.displacementBias),M.emissiveMap&&(y.emissiveMap.value=M.emissiveMap,e(M.emissiveMap,y.emissiveMapTransform)),M.specularMap&&(y.specularMap.value=M.specularMap,e(M.specularMap,y.specularMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest);let B=t.get(M),k=B.envMap,U=B.envMapRotation;k&&(y.envMap.value=k,y.envMapRotation.value.setFromMatrix4(by.makeRotationFromEuler(U)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(a0),y.reflectivity.value=M.reflectivity,y.ior.value=M.ior,y.refractionRatio.value=M.refractionRatio),M.lightMap&&(y.lightMap.value=M.lightMap,y.lightMapIntensity.value=M.lightMapIntensity,e(M.lightMap,y.lightMapTransform)),M.aoMap&&(y.aoMap.value=M.aoMap,y.aoMapIntensity.value=M.aoMapIntensity,e(M.aoMap,y.aoMapTransform))}function a(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,M.map&&(y.map.value=M.map,e(M.map,y.mapTransform))}function l(y,M){y.dashSize.value=M.dashSize,y.totalSize.value=M.dashSize+M.gapSize,y.scale.value=M.scale}function h(y,M,B,k){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.size.value=M.size*B,y.scale.value=k*.5,M.map&&(y.map.value=M.map,e(M.map,y.uvTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,e(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function u(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.rotation.value=M.rotation,M.map&&(y.map.value=M.map,e(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,e(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function d(y,M){y.specular.value.copy(M.specular),y.shininess.value=Math.max(M.shininess,1e-4)}function g(y,M){M.gradientMap&&(y.gradientMap.value=M.gradientMap)}function x(y,M){y.metalness.value=M.metalness,M.metalnessMap&&(y.metalnessMap.value=M.metalnessMap,e(M.metalnessMap,y.metalnessMapTransform)),y.roughness.value=M.roughness,M.roughnessMap&&(y.roughnessMap.value=M.roughnessMap,e(M.roughnessMap,y.roughnessMapTransform)),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)}function m(y,M,B){y.ior.value=M.ior,M.diffuseRoughness>0&&(y.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=M.diffuseRoughnessMap,e(M.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),M.sheen>0&&(y.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),y.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(y.sheenColorMap.value=M.sheenColorMap,e(M.sheenColorMap,y.sheenColorMapTransform)),M.sheenRoughnessMap&&(y.sheenRoughnessMap.value=M.sheenRoughnessMap,e(M.sheenRoughnessMap,y.sheenRoughnessMapTransform))),M.clearcoat>0&&(y.clearcoat.value=M.clearcoat,y.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(y.clearcoatMap.value=M.clearcoatMap,e(M.clearcoatMap,y.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,e(M.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(y.clearcoatNormalMap.value=M.clearcoatNormalMap,e(M.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===Gi&&y.clearcoatNormalScale.value.negate())),M.dispersion>0&&(y.dispersion.value=M.dispersion),M.retroreflectivity>0&&(y.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(y.iridescence.value=M.iridescence,y.iridescenceIOR.value=M.iridescenceIOR,y.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(y.iridescenceMap.value=M.iridescenceMap,e(M.iridescenceMap,y.iridescenceMapTransform)),M.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=M.iridescenceThicknessMap,e(M.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),M.transmission>0&&(y.transmission.value=M.transmission,y.transmissionSamplerMap.value=B.texture,y.transmissionSamplerSize.value.set(B.width,B.height),M.transmissionMap&&(y.transmissionMap.value=M.transmissionMap,e(M.transmissionMap,y.transmissionMapTransform)),y.thickness.value=M.thickness,M.thicknessMap&&(y.thicknessMap.value=M.thicknessMap,e(M.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=M.attenuationDistance,y.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(y.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(y.anisotropyMap.value=M.anisotropyMap,e(M.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=M.specularIntensity,y.specularColor.value.copy(M.specularColor),M.specularColorMap&&(y.specularColorMap.value=M.specularColorMap,e(M.specularColorMap,y.specularColorMapTransform)),M.specularIntensityMap&&(y.specularIntensityMap.value=M.specularIntensityMap,e(M.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,M){M.matcap&&(y.matcap.value=M.matcap)}function D(y,M){let B=t.get(M).light;y.referencePosition.value.setFromMatrixPosition(B.matrixWorld),y.nearDistance.value=B.shadow.camera.near,y.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wy(i,t,e,n){let s={},r={};function a(B,k){let U=k.program;n.uniformBlockBinding(B,U,s[B.id])}function l(B,k){let U=s[B.id];U===void 0&&(w(B),U=h(B),s[B.id]=U,B.addEventListener("dispose",y));let H=k.program;n.updateUBOMapping(B,H);let A=t.render.frame;r[B.id]!==A&&(u(B),r[B.id]=A)}function h(B){let k=i.createBuffer(),U=B.__size,H=B.usage;return i.bindBuffer(i.UNIFORM_BUFFER,k),i.bufferData(i.UNIFORM_BUFFER,U,H),i.bindBuffer(i.UNIFORM_BUFFER,null),k}function u(B){let k=s[B.id],U=B.uniforms,H=B.__cache;i.bindBuffer(i.UNIFORM_BUFFER,k);for(let A=0,S=U.length;A<S;A++){let O=U[A];if(Array.isArray(O))for(let ot=0,q=O.length;ot<q;ot++)d(O[ot],A,ot,H);else d(O,A,0,H)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(B,k,U,H){if(x(B,k,U,H)===!0){let A=B.__offset,S=B.value;if(Array.isArray(S)){let O=0;for(let ot=0;ot<S.length;ot++){let q=S[ot],ft=D(q,!0);g(q,B.__data,O),O+=ft.storage/Float32Array.BYTES_PER_ELEMENT}}else g(S,B.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,B.__data)}}function g(B,k,U){typeof B=="number"||typeof B=="boolean"?k[U]=B:B.isMatrix3?(k[U]=B.elements[0],k[U+1]=B.elements[1],k[U+2]=B.elements[2],k[U+3]=0,k[U+4]=B.elements[3],k[U+5]=B.elements[4],k[U+6]=B.elements[5],k[U+7]=0,k[U+8]=B.elements[6],k[U+9]=B.elements[7],k[U+10]=B.elements[8],k[U+11]=0):ArrayBuffer.isView(B)?k.set(B.subarray(0,k.length-U),U):B.toArray(k,U)}function x(B,k,U,H){let A=B.value,S=k+"_"+U;if(Array.isArray(A)){H[S]===void 0&&(H[S]=[]);let O=H[S],ot=!1;for(let q=0;q<A.length;q++)m(A[q],O,q)===!0&&(ot=!0);return ot}return m(A,H,S)}function m(B,k,U){if(k[U]===void 0)return typeof B=="number"||typeof B=="boolean"?k[U]=B:ArrayBuffer.isView(B)?k[U]=B.slice():k[U]=B.clone(),!0;{let H=k[U];if(typeof B=="number"||typeof B=="boolean"){if(H!==B)return k[U]=B,!0}else{if(ArrayBuffer.isView(B))return!0;if(H.equals(B)===!1)return H.copy(B),!0}}return!1}function w(B){let k=B.uniforms,U=0,H=16;for(let S=0,O=k.length;S<O;S++){let ot=Array.isArray(k[S])?k[S]:[k[S]];for(let q=0,ft=ot.length;q<ft;q++){let gt=ot[q],lt=Array.isArray(gt.value)?gt.value:[gt.value],vt=Array.isArray(k[S])||Array.isArray(gt.value),Et=U;for(let wt=0,Yt=lt.length;wt<Yt;wt++){let It=lt[wt],_t=D(It,vt),me=U%H,Pe=me%_t.boundary,Ke=me+Pe;U+=Pe,Ke!==0&&H-Ke<_t.storage&&(U+=H-Ke),wt===0&&(Et=U),U+=_t.storage}let Ft=gt.type==="int"?Int32Array:gt.type==="uint"?Uint32Array:Float32Array;gt.__data=new Ft((U-Et)/Float32Array.BYTES_PER_ELEMENT),gt.__offset=Et}}let A=U%H;return A>0&&(U+=H-A),B.__size=U,B.__cache={},this}function D(B,k){let U={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(U.boundary=4,U.storage=4):B.isVector2?(U.boundary=8,U.storage=8):B.isVector3||B.isColor?(U.boundary=16,U.storage=12):B.isVector4?(U.boundary=16,U.storage=16):B.isMatrix3?(U.boundary=16,U.storage=48):B.isMatrix4?(U.boundary=16,U.storage=64):B.isTexture?xn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(B)?(U.boundary=16,U.storage=B.byteLength):xn("WebGLRenderer: Unsupported uniform value type.",B),k===!0&&(U.boundary=16,U.storage=Math.ceil(U.storage/16)*16),U}function y(B){let k=B.target;k.removeEventListener("dispose",y),i.deleteBuffer(s[k.id]),delete s[k.id],delete r[k.id]}function M(){for(let B in s)i.deleteBuffer(s[B]);s={},r={}}return{bind:a,update:l,dispose:M}}var Ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),js=null;function Ay(){return js===null&&(js=new Jr(Ty,16,16,Ir,Ls),js.name="DFG_LUT",js.minFilter=zi,js.magFilter=zi,js.wrapS=Qi,js.wrapT=Qi,js.generateMipmaps=!1,js.needsUpdate=!0),js}var zh=class{constructor(t={}){let{canvas:e=pp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1,outputBufferType:m=ts}=t;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=n.getContextAttributes().alpha}else w=a;let D=m,y=new Set([nh,eh,th]),M=new Set([ts,Is,ja,la,Kc,jc]),B=new Uint32Array(4),k=new Int32Array(4),U={textures:[],min:[],max:[],resolution:[],intensity:[]},H=null,A=null,S=[],O=[],ot=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Js,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let q=this,ft=!1,gt=null,lt=null,vt=null,Et=null;this._outputColorSpace=ii;let Ft=0,wt=0,Yt=null,It=-1,_t=null,me=new ti,Pe=new ti,Ke=null,Lt=new Tn(0),le=0,Ue=e.width,ve=e.height,fe=1,tn=null,Jn=null,ze=new ti(0,0,Ue,ve),wn=new ti(0,0,Ue,ve),Pn=!1,Xt=new wr,de=new Ac,ce=!1,ke=!1,Me=new yn,sn=new pt,Qe=new ti,In={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dn=!1;function On(){return Yt===null?fe:1}let at=n;function di(I,st){return e.getContext(I,st)}let An,Ve,_e,ci,an,pn,G,C,Mt,jt,Ht,ge,ie,Ot,kt,be,Te,j,Rt,Nt,Qt,ue,oe;try{let I={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",mn,!1),e.addEventListener("webglcontextrestored",Be,!1),e.addEventListener("webglcontextcreationerror",Le,!1),at===null){let st="webgl2";if(at=di(st,I),at===null)throw di(st)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(I){throw e.removeEventListener("webglcontextlost",mn,!1),e.removeEventListener("webglcontextrestored",Be,!1),e.removeEventListener("webglcontextcreationerror",Le,!1),hn("WebGLRenderer: "+I.message),I}function Ge(){An=new Ox(at),An.init(),Qt=new yy(at,An),Ve=new Ax(at,An,t,Qt),_e=new xy(at,An),Ve.reversedDepthBuffer&&x&&_e.buffers.depth.setReversed(!0),lt=at.createFramebuffer(),vt=at.createFramebuffer(),Et=at.createFramebuffer(),ci=new kx(at),an=new iy,pn=new _y(at,An,_e,an,Ve,Qt,ci),G=new Fx(q),C=new zm(at),ue=new wx(at,C),Mt=new Bx(at,C,ci,ue),jt=new Vx(at,Mt,C,ue,ci),j=new Gx(at,Ve,pn),kt=new Ex(an),Ht=new ny(q,G,An,Ve,ue,kt),ge=new Sy(q,an),ie=new ry,Ot=new uy(An),Te=new Sx(q,G,_e,jt,w,h),be=new gy(q,jt,Ve),oe=new wy(at,ci,Ve,_e),Rt=new Tx(at,An,ci),Nt=new zx(at,An,ci),ci.programs=Ht.programs,q.capabilities=Ve,q.extensions=An,q.properties=an,q.renderLists=ie,q.shadowMap=be,q.state=_e,q.info=ci}D!==ts&&(ot=new Wx(D,e.width,e.height,l,s,r));let te=new Pf(q,at);this.xr=te,this.getContext=function(){return at},this.getContextAttributes=function(){return at.getContextAttributes()},this.forceContextLoss=function(){let I=An.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=An.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(I){I===void 0||I===fe||(fe=I,this.setSize(Ue,ve,!1))},this.getSize=function(I){return I.set(Ue,ve)},this.setSize=function(I,st,Pt=!0){if(te.isPresenting){xn("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=I,ve=st,e.width=Math.floor(I*fe),e.height=Math.floor(st*fe),Pt===!0&&(e.style.width=I+"px",e.style.height=st+"px"),ot!==null&&ot.setSize(e.width,e.height),this.setViewport(0,0,I,st)},this.getDrawingBufferSize=function(I){return I.set(Ue*fe,ve*fe).floor()},this.setDrawingBufferSize=function(I,st,Pt){Ue=I,ve=st,fe=Pt,e.width=Math.floor(I*Pt),e.height=Math.floor(st*Pt),ot!==null&&ot.setSize(e.width,e.height),this.setViewport(0,0,I,st)},this.setEffects=function(I){if(D===ts){hn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let st=0;st<I.length;st++)if(I[st].isOutputPass===!0){xn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}ot.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(me)},this.getViewport=function(I){return I.copy(ze)},this.setViewport=function(I,st,Pt,bt){I.isVector4?ze.set(I.x,I.y,I.z,I.w):ze.set(I,st,Pt,bt),_e.viewport(me.copy(ze).multiplyScalar(On()).round())},this.getScissor=function(I){return I.copy(wn)},this.setScissor=function(I,st,Pt,bt){I.isVector4?wn.set(I.x,I.y,I.z,I.w):wn.set(I,st,Pt,bt),_e.scissor(Pe.copy(wn).multiplyScalar(On()).round())},this.getScissorTest=function(){return Pn},this.setScissorTest=function(I){_e.setScissorTest(Pn=I)},this.setOpaqueSort=function(I){tn=I},this.setTransparentSort=function(I){Jn=I},this.getClearColor=function(I){return I.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(I=!0,st=!0,Pt=!0){let bt=0;if(I){let St=!1;if(Yt!==null){let Ae=Yt.texture.format;St=y.has(Ae)}if(St){let Ae=Yt.texture.type,He=M.has(Ae),Re=Te.getClearColor(),Ne=Te.getClearAlpha(),en=Re.r,ln=Re.g,Nn=Re.b;He?(B[0]=en,B[1]=ln,B[2]=Nn,B[3]=Ne,at.clearBufferuiv(at.COLOR,0,B)):(k[0]=en,k[1]=ln,k[2]=Nn,k[3]=Ne,at.clearBufferiv(at.COLOR,0,k))}else bt|=at.COLOR_BUFFER_BIT}st&&(bt|=at.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Pt&&(bt|=at.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),bt!==0&&at.clear(bt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),gt=I},this.dispose=function(){e.removeEventListener("webglcontextlost",mn,!1),e.removeEventListener("webglcontextrestored",Be,!1),e.removeEventListener("webglcontextcreationerror",Le,!1),ot!==null&&ot.dispose(),Te.dispose(),ie.dispose(),Ot.dispose(),pn.dispose(),an.dispose(),G.dispose(),jt.dispose(),Mt.dispose(),ue.dispose(),oe.dispose(),Ht.dispose(),te.dispose(),te.removeEventListener("sessionstart",Ns),te.removeEventListener("sessionend",Vh),er.stop()};function mn(I){I.preventDefault(),Po("WebGLRenderer: Context Lost."),ft=!0}function Be(){Po("WebGLRenderer: Context Restored."),ft=!1;let I=ci.autoReset,st=be.enabled,Pt=be.autoUpdate,bt=be.needsUpdate,St=be.type;Ge(),ci.autoReset=I,be.enabled=st,be.autoUpdate=Pt,be.needsUpdate=bt,be.type=St}function Le(I){hn("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function vn(I){let st=I.target;st.removeEventListener("dispose",vn),ri(st)}function ri(I){un(I),an.remove(I)}function un(I){let st=an.get(I).programs;st!==void 0&&(st.forEach(function(Pt){Ht.releaseProgram(Pt)}),(I.isShaderMaterial||I.isNodeMaterial)&&Ht.releaseShaderCache(I))}this.renderBufferDirect=function(I,st,Pt,bt,St,Ae){st===null&&(st=In);let He=St.isMesh&&St.matrixWorld.determinantAffine()<0,Re=xl(I,st,Pt,bt,St);_e.setMaterial(bt,He);let Ne=Pt.index,en=1;if(bt.wireframe===!0){if(Ne=Mt.getWireframeAttribute(Pt),Ne===void 0)return;en=2}let ln=Pt.drawRange,Nn=Pt.attributes.position,$e=ln.start*en,En=(ln.start+ln.count)*en;Ae!==null&&($e=Math.max($e,Ae.start*en),En=Math.min(En,(Ae.start+Ae.count)*en)),Ne!==null?($e=Math.max($e,0),En=Math.min(En,Ne.count)):Nn!=null&&($e=Math.max($e,0),En=Math.min(En,Nn.count));let hi=En-$e;if(hi<0||hi===1/0)return;ue.setup(St,bt,Re,Pt,Ne);let Kn,jn=Rt;if(Ne!==null&&(Kn=C.get(Ne),jn=Nt,jn.setIndex(Kn)),St.isMesh)bt.wireframe===!0?(_e.setLineWidth(bt.wireframeLinewidth*On()),jn.setMode(at.LINES)):jn.setMode(at.TRIANGLES);else if(St.isLine){let Ni=bt.linewidth;Ni===void 0&&(Ni=1),_e.setLineWidth(Ni*On()),St.isLineSegments?jn.setMode(at.LINES):St.isLineLoop?jn.setMode(at.LINE_LOOP):jn.setMode(at.LINE_STRIP)}else St.isPoints?jn.setMode(at.POINTS):St.isSprite&&jn.setMode(at.TRIANGLES);if(St.isBatchedMesh)if(An.get("WEBGL_multi_draw"))jn.renderMultiDraw(St._multiDrawStarts,St._multiDrawCounts,St._multiDrawCount);else{let Ni=St._multiDrawStarts,qe=St._multiDrawCounts,Oi=St._multiDrawCount,Bn=Ne?C.get(Ne).bytesPerElement:1,Us=an.get(bt).currentProgram.getUniforms();for(let Ai=0;Ai<Oi;Ai++)Us.setValue(at,"_gl_DrawID",Ai),jn.render(Ni[Ai]/Bn,qe[Ai])}else if(St.isInstancedMesh)jn.renderInstances($e,hi,St.count);else if(Pt.isInstancedBufferGeometry){let Ni=Pt._maxInstanceCount!==void 0?Pt._maxInstanceCount:1/0,qe=Math.min(Pt.instanceCount,Ni);jn.renderInstances($e,hi,qe)}else jn.render($e,hi)};function tr(I,st,Pt,bt){gt!==null&&I.isNodeMaterial&&gt.setObject(bt,I),ce===!0&&kt.setState(I,Pt,!1),I.transparent===!0&&I.side===Pi&&I.forceSinglePass===!1?(I.side=Gi,I.needsUpdate=!0,mr(I,st,bt),I.side=Cr,I.needsUpdate=!0,mr(I,st,bt),I.side=Pi):mr(I,st,bt)}this.compile=function(I,st,Pt=null){Pt===null&&(Pt=I),gt!==null&&gt.renderStart(I,st,Pt),A=Ot.get(Pt),A.init(st),O.push(A),Pt.traverseVisible(function(St){St.isLight&&St.layers.test(st.layers)&&(A.pushLight(St),St.castShadow&&A.pushShadow(St))}),I!==Pt&&I.traverseVisible(function(St){St.isLight&&St.layers.test(st.layers)&&(A.pushLight(St),St.castShadow&&A.pushShadow(St))}),A.setupLights(),gt!==null&&gt.updateLights(A.state.lightsArray),ke=this.localClippingEnabled,ce=kt.init(this.clippingPlanes,ke),ce===!0&&kt.setGlobalState(this.clippingPlanes,st),gt!==null&&be.render(A.state.shadowsArray,Pt,st);let bt=new Set;return I.traverse(function(St){if(!(St.isMesh||St.isPoints||St.isLine||St.isSprite))return;let Ae=St.material;if(Ae)if(Array.isArray(Ae))for(let He=0;He<Ae.length;He++){let Re=Ae[He];tr(Re,Pt,st,St),bt.add(Re)}else tr(Ae,Pt,st,St),bt.add(Ae)}),A=O.pop(),gt!==null&&gt.renderEnd(),bt},this.compileAsync=function(I,st,Pt=null){let bt=this.compile(I,st,Pt);return new Promise(St=>{function Ae(){if(bt.forEach(function(He){let Ne=an.get(He).currentProgram;(Ne===void 0||Ne.isReady())&&bt.delete(He)}),bt.size===0){St(I);return}setTimeout(Ae,10)}An.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Ms=null;function Vi(I){Ms&&Ms(I)}function Ns(){er.stop()}function Vh(){er.start()}let er=new Jp;er.setAnimationLoop(Vi),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(I){Ms=I,te.setAnimationLoop(I),I===null?er.stop():er.start()},te.addEventListener("sessionstart",Ns),te.addEventListener("sessionend",Vh),this.render=function(I,st){if(st!==void 0&&st.isCamera!==!0){hn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ft===!0)return;gt!==null&&gt.renderStart(I,st);let Pt=te.enabled===!0&&te.isPresenting===!0,bt=ot!==null&&(Yt===null||Pt)&&ot.begin(q,Yt);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(ot===null||ot.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(st),st=te.getCamera()),I.isScene===!0&&I.onBeforeRender(q,I,st,Yt),A=Ot.get(I,O.length),A.init(st),A.state.textureUnits=pn.getTextureUnits(),O.push(A),Me.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),st.isArrayCamera?de.setFromArrayCamera(st):Xt.setFromProjectionMatrix(Me,ms,st.reversedDepth),ke=this.localClippingEnabled,ce=kt.init(this.clippingPlanes,ke),H=ie.get(I,S.length),H.init(),S.push(H),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let He=q.xr.getDepthSensingMesh();He!==null&&ha(He,st,-1/0,q.sortObjects)}ha(I,st,0,q.sortObjects),H.finish(),gt!==null&&gt.updateLights(A.state.lightsArray),q.sortObjects===!0&&H.sort(tn,Jn),Dn=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Dn&&Te.addToRenderList(H,I),this.info.autoReset===!0&&this.info.reset(),ce===!0&&kt.beginShadows();let St=A.state.shadowsArray;if(be.render(St,I,st),ce===!0&&kt.endShadows(),(bt&&ot.hasRenderPass())===!1){let He=H.opaque,Re=H.transmissive;if(A.setupLights(),st.isArrayCamera){let Ne=st.cameras;if(Re.length>0)for(let en=0,ln=Ne.length;en<ln;en++){let Nn=Ne[en];ro(He,Re,I,Nn)}Dn&&Te.render(I);for(let en=0,ln=Ne.length;en<ln;en++){let Nn=Ne[en];so(H,I,Nn,Nn.viewport)}}else Re.length>0&&ro(He,Re,I,st),Dn&&Te.render(I),so(H,I,st)}Yt!==null&&wt===0&&(pn.updateMultisampleRenderTarget(Yt),pn.updateRenderTargetMipmap(Yt)),bt&&ot.end(q),I.isScene===!0&&I.onAfterRender(q,I,st),ue.resetDefaultState(),It=-1,_t=null,O.pop(),O.length>0?(A=O[O.length-1],pn.setTextureUnits(A.state.textureUnits),ce===!0&&kt.setGlobalState(q.clippingPlanes,A.state.camera)):A=null,S.pop(),S.length>0?H=S[S.length-1]:H=null,gt!==null&&gt.renderEnd()};function ha(I,st,Pt,bt){if(I.visible===!1)return;if(I.layers.test(st.layers)){if(I.isGroup)Pt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(st);else if(I.isLight)A.pushLight(I),I.castShadow&&A.pushShadow(I);else if(I.isSprite){let He=st.isArrayCamera?de:Xt;if(!I.frustumCulled||I.intersectsFrustum(He)){bt&&Qe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Me);let Re=jt.update(I),Ne=I.material;Ne.visible&&H.push(I,Re,Ne,Pt,Qe.z,null,st)}}else if(I.isMesh||I.isLine||I.isPoints){let He=st.isArrayCamera?de:Xt;if(!I.frustumCulled||I.intersectsFrustum(He)){let Re=jt.update(I),Ne=I.material;if(bt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Qe.copy(I.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Qe.copy(Re.boundingSphere.center)),Qe.applyMatrix4(I.matrixWorld).applyMatrix4(Me)),Array.isArray(Ne)){let en=Re.groups;for(let ln=0,Nn=en.length;ln<Nn;ln++){let $e=en[ln],En=Ne[$e.materialIndex];En&&En.visible&&H.push(I,Re,En,Pt,Qe.z,$e,st)}}else Ne.visible&&H.push(I,Re,Ne,Pt,Qe.z,null,st)}}}let Ae=I.children;for(let He=0,Re=Ae.length;He<Re;He++)ha(Ae[He],st,Pt,bt)}function so(I,st,Pt,bt){let{opaque:St,transmissive:Ae,transparent:He}=I;A.setupLightsView(Pt),ce===!0&&kt.setGlobalState(q.clippingPlanes,Pt),bt&&_e.viewport(me.copy(bt)),St.length>0&&bs(St,st,Pt),Ae.length>0&&bs(Ae,st,Pt),He.length>0&&bs(He,st,Pt),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ro(I,st,Pt,bt){if((Pt.isScene===!0?Pt.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[bt.id]===void 0){let $e=An.has("EXT_color_buffer_half_float")||An.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[bt.id]=new rs(1,1,{generateMipmaps:!0,type:$e?Ls:ts,minFilter:oa,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vn.workingColorSpace})}let Ae=A.state.transmissionRenderTarget[bt.id],He=bt.viewport||me;Ae.setSize(He.z*q.transmissionResolutionScale,He.w*q.transmissionResolutionScale);let Re=q.getRenderTarget(),Ne=q.getActiveCubeFace(),en=q.getActiveMipmapLevel();q.setRenderTarget(Ae),q.getClearColor(Lt),le=q.getClearAlpha(),le<1&&q.setClearColor(16777215,.5),q.clear(),Dn&&Te.render(Pt);let ln=q.toneMapping;q.toneMapping=Js;let Nn=bt.viewport;if(bt.viewport!==void 0&&(bt.viewport=void 0),A.setupLightsView(bt),ce===!0&&kt.setGlobalState(q.clippingPlanes,bt),bs(I,Pt,bt),pn.updateMultisampleRenderTarget(Ae),pn.updateRenderTargetMipmap(Ae),An.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let En=0,hi=st.length;En<hi;En++){let Kn=st[En],{object:jn,geometry:Ni,material:qe,group:Oi}=Kn;if(qe.side===Pi&&jn.layers.test(bt.layers)){let Bn=qe.side;qe.side=Gi,qe.needsUpdate=!0,ml(jn,Pt,bt,Ni,qe,Oi),qe.side=Bn,qe.needsUpdate=!0,$e=!0}}$e===!0&&(pn.updateMultisampleRenderTarget(Ae),pn.updateRenderTargetMipmap(Ae))}q.setRenderTarget(Re,Ne,en),q.setClearColor(Lt,le),Nn!==void 0&&(bt.viewport=Nn),q.toneMapping=ln}function bs(I,st,Pt){let bt=st.isScene===!0?st.overrideMaterial:null;for(let St=0,Ae=I.length;St<Ae;St++){let He=I[St],{object:Re,geometry:Ne,group:en}=He,ln=He.material;ln.allowOverride===!0&&bt!==null&&(ln=bt),Re.layers.test(Pt.layers)&&ml(Re,st,Pt,Ne,ln,en)}}function ml(I,st,Pt,bt,St,Ae){gt!==null&&St.isNodeMaterial&&gt.setObject(I,St),I.onBeforeRender(q,st,Pt,bt,St,Ae),I.modelViewMatrix.multiplyMatrices(Pt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),St.onBeforeRender(q,st,Pt,bt,I,Ae),St.transparent===!0&&St.side===Pi&&St.forceSinglePass===!1?(St.side=Gi,St.needsUpdate=!0,q.renderBufferDirect(Pt,st,bt,St,I,Ae),St.side=Cr,St.needsUpdate=!0,q.renderBufferDirect(Pt,st,bt,St,I,Ae),St.side=Pi):q.renderBufferDirect(Pt,st,bt,St,I,Ae),I.onAfterRender(q,st,Pt,bt,St,Ae)}function ao(I){let st=0;for(let Pt of I)Pt.texture!==null&&st++;return st}function mr(I,st,Pt){st.isScene!==!0&&(st=In);let bt=an.get(I),St=A.state.lights,Ae=A.state.shadowsArray,He=St.state.version,Re=Ht.getParameters(I,St.state,Ae,st,Pt,A.state.lightProbeGridArray),Ne=Ht.getProgramCacheKey(Re),en=bt.programs;bt.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?st.environment:null,bt.fog=st.fog;let ln=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;bt.envMap=G.get(I.envMap||bt.environment,ln),bt.envMapRotation=bt.environment!==null&&I.envMap===null?st.environmentRotation:I.envMapRotation,en===void 0&&(I.addEventListener("dispose",vn),en=new Map,bt.programs=en,bt.programVariants=new Map);let Nn=en.get(Ne);if(Nn!==void 0){if(bt.currentProgram===Nn&&bt.lightsStateVersion===He)return oo(I,Re),Nn}else Re.uniforms=Ht.getUniforms(I),gt!==null&&I.isNodeMaterial&&gt.build(I,Pt,Re),I.onBeforeCompile(Re,q),Nn=Ht.acquireProgram(Re,Ne),en.set(Ne,Nn),bt.uniforms=Re.uniforms;let $e=bt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&($e.clippingPlanes=kt.uniform),oo(I,Re),bt.needsLights=_l(I),bt.lightsStateVersion=He,bt.needsLights&&($e.ambientLightColor.value=St.state.ambient,$e.sunLights.value=St.state.sun,$e.sunLightShadows.value=St.state.sunShadow,$e.directionalLights.value=St.state.directional,$e.directionalLightShadows.value=St.state.directionalShadow,$e.spotLights.value=St.state.spot,$e.spotLightShadows.value=St.state.spotShadow,$e.rectAreaLights.value=St.state.rectArea,$e.ltc_1.value=St.state.rectAreaLTC1,$e.ltc_2.value=St.state.rectAreaLTC2,$e.pointLights.value=St.state.point,$e.pointLightShadows.value=St.state.pointShadow,$e.hemisphereLights.value=St.state.hemi,$e.sunShadowMatrix.value=St.state.sunShadowMatrix,$e.sunShadowCascade.value=St.state.sunShadowCascade,$e.directionalShadowMatrix.value=St.state.directionalShadowMatrix,$e.spotLightMatrix.value=St.state.spotLightMatrix,$e.spotLightMap.value=St.state.spotLightMap,$e.pointShadowMatrix.value=St.state.pointShadowMatrix),bt.numLightProbeGrids=ao(A.state.lightProbeGridArray),bt.currentProgram=Nn,bt.uniformsList=null,Nn}function ua(I,st,Pt,bt,St){let Ae=an.get(I),He=Ae.currentProgram.id+","+bt+","+St,Re=Ae.programVariants.get(He);return Re===void 0?(Re=mr(I,st,Pt),Ae.programVariants.set(He,Re)):(Ae.currentProgram=Re,Ae.uniformsList=null,Ae.outputColorSpace=bt,Ae.toneMapping=St),Re}function gl(I){if(I.uniformsList===null){let st=I.currentProgram.getUniforms();I.uniformsList=Qa.seqWithValue(st.seq,I.uniforms)}return I.uniformsList}function oo(I,st){let Pt=an.get(I);Pt.outputColorSpace=st.outputColorSpace,Pt.batching=st.batching,Pt.batchingColor=st.batchingColor,Pt.instancing=st.instancing,Pt.instancingColor=st.instancingColor,Pt.instancingMorph=st.instancingMorph,Pt.skinning=st.skinning,Pt.morphTargets=st.morphTargets,Pt.morphNormals=st.morphNormals,Pt.morphColors=st.morphColors,Pt.morphTargetsCount=st.morphTargetsCount,Pt.numClippingPlanes=st.numClippingPlanes,Pt.numIntersection=st.numClipIntersection,Pt.vertexAlphas=st.vertexAlphas,Pt.vertexTangents=st.vertexTangents,Pt.toneMapping=st.toneMapping}function xl(I,st,Pt,bt,St){st.isScene!==!0&&(st=In),pn.resetTextureUnits();let Ae=st.fog,He=bt.isMeshStandardMaterial||bt.isMeshLambertMaterial||bt.isMeshPhongMaterial?st.environment:null,Re=Yt===null?q.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:Vn.workingColorSpace,Ne=bt.isMeshStandardMaterial||bt.isMeshLambertMaterial&&!bt.envMap||bt.isMeshPhongMaterial&&!bt.envMap,en=G.get(bt.envMap||He,Ne),ln=bt.vertexColors===!0&&!!Pt.attributes.color&&Pt.attributes.color.itemSize===4,Nn=!!Pt.attributes.tangent&&(!!bt.normalMap||bt.anisotropy>0),$e=!!Pt.morphAttributes.position,En=!!Pt.morphAttributes.normal,hi=!!Pt.morphAttributes.color,Kn=Js;bt.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(Kn=q.toneMapping);let jn=Pt.morphAttributes.position||Pt.morphAttributes.normal||Pt.morphAttributes.color,Ni=jn!==void 0?jn.length:0,qe=an.get(bt),Oi=A.state.lights;if(ce===!0&&(ke===!0||I!==_t)){let Hn=I===_t&&bt.id===It;kt.setState(bt,I,Hn)}let Bn=!1,Us=!1;bt.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Oi.state.version||St.isBatchedMesh&&qe.batching===!1||!St.isBatchedMesh&&qe.batching===!0||St.isBatchedMesh&&qe.batchingColor===!0&&St._colorsTexture===null||St.isBatchedMesh&&qe.batchingColor===!1&&St._colorsTexture!==null||St.isInstancedMesh&&qe.instancing===!1||!St.isInstancedMesh&&qe.instancing===!0||St.isSkinnedMesh&&qe.skinning===!1||!St.isSkinnedMesh&&qe.skinning===!0||St.isInstancedMesh&&qe.instancingColor===!0&&St.instanceColor===null||St.isInstancedMesh&&qe.instancingColor===!1&&St.instanceColor!==null||St.isInstancedMesh&&qe.instancingMorph===!0&&St.morphTexture===null||St.isInstancedMesh&&qe.instancingMorph===!1&&St.morphTexture!==null||qe.envMap!==en||bt.fog===!0&&qe.fog!==Ae||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==kt.numPlanes||qe.numIntersection!==kt.numIntersection)||qe.vertexAlphas!==ln||qe.vertexTangents!==Nn||qe.morphTargets!==$e||qe.morphNormals!==En||qe.morphColors!==hi||qe.morphTargetsCount!==Ni||qe.numLightProbeGrids!==ao(A.state.lightProbeGridArray)?Bn=!0:(qe.outputColorSpace!==Re||qe.toneMapping!==Kn)&&(Us=!0):(Bn=!0,qe.__version=bt.version);let Ai=qe.currentProgram;(Bn===!0||Us===!0)&&(Ai=Us===!0?ua(bt,st,St,Re,Kn):mr(bt,st,St),gt&&bt.isNodeMaterial&&gt.onUpdateProgram(bt,Ai,qe));let hs=!1,us=!1,Fs=!1,kn=Ai.getUniforms(),bi=qe.uniforms;if(_e.useProgram(Ai.program)&&(hs=!0,us=!0,Fs=!0),bt.id!==It&&(It=bt.id,us=!0),hs||_t!==I){_e.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),kn.setValue(at,"projectionMatrix",I.projectionMatrix),kn.setValue(at,"viewMatrix",I.matrixWorldInverse);let yi=kn.map.cameraPosition;yi!==void 0&&yi.setValue(at,sn.setFromMatrixPosition(I.matrixWorld)),Ve.logarithmicDepthBuffer&&kn.setValue(at,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(bt.isMeshPhongMaterial||bt.isMeshToonMaterial||bt.isMeshLambertMaterial||bt.isMeshBasicMaterial||bt.isMeshStandardMaterial||bt.isShaderMaterial)&&kn.setValue(at,"isOrthographic",I.isOrthographicCamera===!0),_t!==I&&(_t=I,us=!0,Fs=!0)}if(qe.needsLights&&(Oi.state.sunShadowMap.length>0&&kn.setValue(at,"sunShadowMap",Oi.state.sunShadowMap,pn),Oi.state.directionalShadowMap.length>0&&kn.setValue(at,"directionalShadowMap",Oi.state.directionalShadowMap,pn),Oi.state.spotShadowMap.length>0&&kn.setValue(at,"spotShadowMap",Oi.state.spotShadowMap,pn),Oi.state.pointShadowMap.length>0&&kn.setValue(at,"pointShadowMap",Oi.state.pointShadowMap,pn)),St.isSkinnedMesh){kn.setOptional(at,St,"bindMatrix"),kn.setOptional(at,St,"bindMatrixInverse");let Hn=St.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),kn.setValue(at,"boneTexture",Hn.boneTexture,pn))}St.isBatchedMesh&&(kn.setOptional(at,St,"batchingTexture"),kn.setValue(at,"batchingTexture",St._matricesTexture,pn),kn.setOptional(at,St,"batchingIdTexture"),kn.setValue(at,"batchingIdTexture",St._indirectTexture,pn),kn.setOptional(at,St,"batchingColorTexture"),St._colorsTexture!==null&&kn.setValue(at,"batchingColorTexture",St._colorsTexture,pn));let Ui=Pt.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&j.update(St,Pt,Ai),(us||qe.receiveShadow!==St.receiveShadow)&&(qe.receiveShadow=St.receiveShadow,kn.setValue(at,"receiveShadow",St.receiveShadow)),(bt.isMeshStandardMaterial||bt.isMeshLambertMaterial||bt.isMeshPhongMaterial)&&bt.envMap===null&&st.environment!==null&&(bi.envMapIntensity.value=st.environmentIntensity),bi.dfgLUT!==void 0&&(bi.dfgLUT.value=Ay()),us){if(kn.setValue(at,"toneMappingExposure",q.toneMappingExposure),qe.needsLights&&fa(bi,Fs),Ae&&bt.fog===!0&&ge.refreshFogUniforms(bi,Ae),ge.refreshMaterialUniforms(bi,bt,fe,ve,A.state.transmissionRenderTarget[I.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Hn=U,yi=0;for(let Bi of A.state.lightProbeGridArray)Bi.texture!==null&&(Hn.textures[yi]=Bi.texture,Hn.min[yi]=Bi.boundingBox.min,Hn.max[yi]=Bi.boundingBox.max,Hn.resolution[yi]=Bi.resolution,Hn.intensity[yi]=Bi.intensity,yi++);for(let Bi in Hn)Hn[Bi].length=yi;bi.probesSH.value=Hn.textures,bi.probesMin.value=Hn.min,bi.probesMax.value=Hn.max,bi.probesResolution.value=Hn.resolution,bi.probesIntensity.value=Hn.intensity}Qa.upload(at,gl(qe),bi,pn)}if(bt.isShaderMaterial&&bt.uniformsNeedUpdate===!0&&(Qa.upload(at,gl(qe),bi,pn),bt.uniformsNeedUpdate=!1),bt.isSpriteMaterial&&kn.setValue(at,"center",St.center),kn.setValue(at,"modelViewMatrix",St.modelViewMatrix),kn.setValue(at,"normalMatrix",St.normalMatrix),kn.setValue(at,"modelMatrix",St.matrixWorld),bt.uniformsGroups!==void 0){let Hn=bt.uniformsGroups;for(let yi=0,Bi=Hn.length;yi<Bi;yi++){let vl=Hn[yi];oe.update(vl,Ai),oe.bind(vl,Ai)}}return Ai}function fa(I,st){I.ambientLightColor.needsUpdate=st,I.sunLights.needsUpdate=st,I.sunLightShadows.needsUpdate=st,I.directionalLights.needsUpdate=st,I.directionalLightShadows.needsUpdate=st,I.pointLights.needsUpdate=st,I.pointLightShadows.needsUpdate=st,I.spotLights.needsUpdate=st,I.spotLightShadows.needsUpdate=st,I.rectAreaLights.needsUpdate=st,I.hemisphereLights.needsUpdate=st}function _l(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return Ft},this.getActiveMipmapLevel=function(){return wt},this.getRenderTarget=function(){return Yt},this.setRenderTargetTextures=function(I,st,Pt){let bt=an.get(I);bt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,bt.__autoAllocateDepthBuffer===!1&&(bt.__useRenderToTexture=!1),an.get(I.texture).__webglTexture=st,an.get(I.depthTexture).__webglTexture=bt.__autoAllocateDepthBuffer?void 0:Pt,bt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,st){let Pt=an.get(I);Pt.__webglFramebuffer=st,Pt.__useDefaultFramebuffer=st===void 0},this.setRenderTarget=function(I,st=0,Pt=0){Yt=I,Ft=st,wt=Pt;let bt=null,St=!1,Ae=!1;if(I){let Re=an.get(I);if(Re.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(at.FRAMEBUFFER,Re.__webglFramebuffer),me.copy(I.viewport),Pe.copy(I.scissor),Ke=I.scissorTest,_e.viewport(me),_e.scissor(Pe),_e.setScissorTest(Ke),It=-1;return}else if(Re.__webglFramebuffer===void 0)pn.setupRenderTarget(I);else if(Re.__hasExternalTextures)pn.rebindTextures(I,an.get(I.texture).__webglTexture,an.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ln=I.depthTexture;if(Re.__boundDepthTexture!==ln){if(ln!==null&&an.has(ln)&&(I.width!==ln.image.width||I.height!==ln.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pn.setupDepthRenderbuffer(I)}}let Ne=I.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ae=!0);let en=an.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(en[st])?bt=en[st][Pt]:bt=en[st],St=!0):I.samples>0&&pn.useMultisampledRTT(I)===!1?bt=an.get(I).__webglMultisampledFramebuffer:Array.isArray(en)?bt=en[Pt]:bt=en,me.copy(I.viewport),Pe.copy(I.scissor),Ke=I.scissorTest}else me.copy(ze).multiplyScalar(fe).round(),Pe.copy(wn).multiplyScalar(fe).round(),Ke=Pn;if(Pt!==0&&(bt=lt),_e.bindFramebuffer(at.FRAMEBUFFER,bt)&&_e.drawBuffers(I,bt),_e.viewport(me),_e.scissor(Pe),_e.setScissorTest(Ke),St){let Re=an.get(I.texture);at.framebufferTexture2D(at.FRAMEBUFFER,at.COLOR_ATTACHMENT0,at.TEXTURE_CUBE_MAP_POSITIVE_X+st,Re.__webglTexture,Pt)}else if(Ae){let Re=st;for(let Ne=0;Ne<I.textures.length;Ne++){let en=an.get(I.textures[Ne]);at.framebufferTextureLayer(at.FRAMEBUFFER,at.COLOR_ATTACHMENT0+Ne,en.__webglTexture,Pt,Re)}}else if(I!==null&&Pt!==0){let Re=an.get(I.texture);at.framebufferTexture2D(at.FRAMEBUFFER,at.COLOR_ATTACHMENT0,at.TEXTURE_2D,Re.__webglTexture,Pt)}It=-1};function yl(I){let st=an.get(I);return(st.__readFormat!==I.format||st.__readType!==I.type)&&(st.__readFormat=I.format,st.__readType=I.type,st.__formatReadable=Ve.textureFormatReadable(I.format),st.__typeReadable=Ve.textureTypeReadable(I.type)),st}this.readRenderTargetPixels=function(I,st,Pt,bt,St,Ae,He,Re=0){if(!(I&&I.isWebGLRenderTarget)){hn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=an.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&He!==void 0&&(Ne=Ne[He]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let en=_e.getBoundFramebuffer(at.READ_FRAMEBUFFER);_e.bindFramebuffer(at.READ_FRAMEBUFFER,Ne);try{let ln=I.textures[Re],Nn=ln.format,$e=ln.type;I.textures.length>1&&at.readBuffer(at.COLOR_ATTACHMENT0+Re);let En=yl(ln);if(En.__formatReadable===!1){hn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(En.__typeReadable===!1){hn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=I.width-bt&&Pt>=0&&Pt<=I.height-St&&at.readPixels(st,Pt,bt,St,Qt.convert(Nn),Qt.convert($e),Ae)}finally{_e.bindFramebuffer(at.READ_FRAMEBUFFER,en)}}},this.readRenderTargetPixelsAsync=async function(I,st,Pt,bt,St,Ae,He,Re=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=an.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&He!==void 0&&(Ne=Ne[He]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(st>=0&&st<=I.width-bt&&Pt>=0&&Pt<=I.height-St){let en=_e.getBoundFramebuffer(at.READ_FRAMEBUFFER);_e.bindFramebuffer(at.READ_FRAMEBUFFER,Ne);let ln=I.textures[Re],Nn=ln.format,$e=ln.type;I.textures.length>1&&at.readBuffer(at.COLOR_ATTACHMENT0+Re);let En=yl(ln);if(En.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(En.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hi=at.createBuffer();at.bindBuffer(at.PIXEL_PACK_BUFFER,hi),at.bufferData(at.PIXEL_PACK_BUFFER,Ae.byteLength,at.STREAM_READ),at.readPixels(st,Pt,bt,St,Qt.convert(Nn),Qt.convert($e),0),at.bindBuffer(at.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(at.READ_FRAMEBUFFER,en);let Kn=at.fenceSync(at.SYNC_GPU_COMMANDS_COMPLETE,0);return at.flush(),await gp(at,Kn,4),at.bindBuffer(at.PIXEL_PACK_BUFFER,hi),at.getBufferSubData(at.PIXEL_PACK_BUFFER,0,Ae),at.bindBuffer(at.PIXEL_PACK_BUFFER,null),at.deleteBuffer(hi),at.deleteSync(Kn),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,st=null,Pt=0){let bt=Math.pow(2,-Pt),St=Math.floor(I.image.width*bt),Ae=Math.floor(I.image.height*bt),He=st!==null?st.x:0,Re=st!==null?st.y:0;pn.setTexture2D(I,0),_e.activeTexture(at.TEXTURE0),at.copyTexSubImage2D(at.TEXTURE_2D,Pt,0,0,He,Re,St,Ae),_e.unbindTexture()},this.copyTextureToTexture=function(I,st,Pt=null,bt=null,St=0,Ae=0){let He,Re,Ne,en,ln,Nn,$e,En,hi,Kn=I.isCompressedTexture?I.mipmaps[Ae]:I.image;if(Pt!==null)He=Pt.max.x-Pt.min.x,Re=Pt.max.y-Pt.min.y,Ne=Pt.isBox3?Pt.max.z-Pt.min.z:1,en=Pt.min.x,ln=Pt.min.y,Nn=Pt.isBox3?Pt.min.z:0;else{let kn=Math.pow(2,-St);He=Math.floor(I.width*kn),Re=Math.floor(I.height*kn),I.isDataArrayTexture?Ne=Kn.depth:I.isData3DTexture?Ne=Math.floor(Kn.depth*kn):Ne=1,en=0,ln=0,Nn=0}bt!==null?($e=bt.x,En=bt.y,hi=bt.z):($e=0,En=0,hi=0);let jn=Qt.convert(st.format),Ni=Qt.convert(st.type),qe;st.isData3DTexture?(pn.setTexture3D(st,0),qe=at.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(pn.setTexture2DArray(st,0),qe=at.TEXTURE_2D_ARRAY):(pn.setTexture2D(st,0),qe=at.TEXTURE_2D),_e.activeTexture(at.TEXTURE0),_e.pixelStorei(at.UNPACK_FLIP_Y_WEBGL,st.flipY),_e.pixelStorei(at.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),_e.pixelStorei(at.UNPACK_ALIGNMENT,st.unpackAlignment);let Oi=_e.getParameter(at.UNPACK_ROW_LENGTH),Bn=_e.getParameter(at.UNPACK_IMAGE_HEIGHT),Us=_e.getParameter(at.UNPACK_SKIP_PIXELS),Ai=_e.getParameter(at.UNPACK_SKIP_ROWS),hs=_e.getParameter(at.UNPACK_SKIP_IMAGES);_e.pixelStorei(at.UNPACK_ROW_LENGTH,Kn.width),_e.pixelStorei(at.UNPACK_IMAGE_HEIGHT,Kn.height),_e.pixelStorei(at.UNPACK_SKIP_PIXELS,en),_e.pixelStorei(at.UNPACK_SKIP_ROWS,ln),_e.pixelStorei(at.UNPACK_SKIP_IMAGES,Nn);let us=I.isDataArrayTexture||I.isData3DTexture,Fs=st.isDataArrayTexture||st.isData3DTexture;if(I.isDepthTexture){let kn=an.get(I),bi=an.get(st),Ui=an.get(kn.__renderTarget),Hn=an.get(bi.__renderTarget);_e.bindFramebuffer(at.READ_FRAMEBUFFER,Ui.__webglFramebuffer),_e.bindFramebuffer(at.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let yi=0;yi<Ne;yi++)us&&(at.framebufferTextureLayer(at.READ_FRAMEBUFFER,at.COLOR_ATTACHMENT0,an.get(I).__webglTexture,St,Nn+yi),at.framebufferTextureLayer(at.DRAW_FRAMEBUFFER,at.COLOR_ATTACHMENT0,an.get(st).__webglTexture,Ae,hi+yi)),at.blitFramebuffer(en,ln,en+He,ln+Re,$e,En,$e+He,En+Re,at.DEPTH_BUFFER_BIT,at.NEAREST);_e.bindFramebuffer(at.READ_FRAMEBUFFER,null),_e.bindFramebuffer(at.DRAW_FRAMEBUFFER,null)}else if(St!==0||I.isRenderTargetTexture||an.has(I)){let kn=an.get(I),bi=an.get(st);_e.bindFramebuffer(at.READ_FRAMEBUFFER,vt),_e.bindFramebuffer(at.DRAW_FRAMEBUFFER,Et);for(let Ui=0;Ui<Ne;Ui++)us?at.framebufferTextureLayer(at.READ_FRAMEBUFFER,at.COLOR_ATTACHMENT0,kn.__webglTexture,St,Nn+Ui):at.framebufferTexture2D(at.READ_FRAMEBUFFER,at.COLOR_ATTACHMENT0,at.TEXTURE_2D,kn.__webglTexture,St),Fs?at.framebufferTextureLayer(at.DRAW_FRAMEBUFFER,at.COLOR_ATTACHMENT0,bi.__webglTexture,Ae,hi+Ui):at.framebufferTexture2D(at.DRAW_FRAMEBUFFER,at.COLOR_ATTACHMENT0,at.TEXTURE_2D,bi.__webglTexture,Ae),St!==0?at.blitFramebuffer(en,ln,en+He,ln+Re,$e,En,$e+He,En+Re,at.COLOR_BUFFER_BIT,at.NEAREST):Fs?at.copyTexSubImage3D(qe,Ae,$e,En,hi+Ui,en,ln,He,Re):at.copyTexSubImage2D(qe,Ae,$e,En,en,ln,He,Re);_e.bindFramebuffer(at.READ_FRAMEBUFFER,null),_e.bindFramebuffer(at.DRAW_FRAMEBUFFER,null)}else Fs?I.isDataTexture||I.isData3DTexture?at.texSubImage3D(qe,Ae,$e,En,hi,He,Re,Ne,jn,Ni,Kn.data):st.isCompressedArrayTexture?at.compressedTexSubImage3D(qe,Ae,$e,En,hi,Kn.width,Kn.height,Ne,jn,Kn.data):at.texSubImage3D(qe,Ae,$e,En,hi,He,Re,Ne,jn,Ni,Kn):I.isDataTexture?at.texSubImage2D(at.TEXTURE_2D,Ae,$e,En,He,Re,jn,Ni,Kn.data):I.isCompressedTexture?at.compressedTexSubImage2D(at.TEXTURE_2D,Ae,$e,En,Kn.width,Kn.height,jn,Kn.data):at.texSubImage2D(at.TEXTURE_2D,Ae,$e,En,He,Re,jn,Ni,Kn);_e.pixelStorei(at.UNPACK_ROW_LENGTH,Oi),_e.pixelStorei(at.UNPACK_IMAGE_HEIGHT,Bn),_e.pixelStorei(at.UNPACK_SKIP_PIXELS,Us),_e.pixelStorei(at.UNPACK_SKIP_ROWS,Ai),_e.pixelStorei(at.UNPACK_SKIP_IMAGES,hs),Ae===0&&st.generateMipmaps===!0&&st.mipmapsAutoUpdate===!0&&at.generateMipmap(qe),_e.unbindTexture()},this.initRenderTarget=function(I){an.get(I).__webglFramebuffer===void 0&&pn.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?pn.setTextureCube(I,0):I.isData3DTexture?pn.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?pn.setTexture2DArray(I,0):pn.setTexture2D(I,0),_e.unbindTexture()},this.resetState=function(){Ft=0,wt=0,Yt=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ms}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Vn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vn._getUnpackColorSpace()}};var We=(i,t,e)=>new pt(i,t,e),vs=i=>()=>(i=i*16807%2147483647)/2147483647,Di=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-2;s<i.length;r=s,s+=2)i[s+1]>e!=i[r+1]>e&&t<(i[r]-i[s])*(e-i[s+1])/(i[r+1]-i[s+1])+i[s]&&(n=!n);return n},Ry=i=>{let t=0;for(let e=0;e<i.length;e+=2){let n=(e+2)%i.length;t+=i[e]*i[n+1]-i[n]*i[e+1]}return t/2},li=(i,t,e)=>Math.max(t,Math.min(e,i));function Ti(i,t,e,n=1,s=1){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new ki(r);return a.wrapS=a.wrapT=$r,a.repeat.set(n,s),a.colorSpace=ii,a.anisotropy=8,a}var io=(i,t,e,n,s,r)=>{for(let a=0;a<n;a++){let l=r()>.5?255:0;i.fillStyle=`rgba(${l},${l},${l},${s*r()})`;let h=1+r()*3;i.fillRect(r()*t,r()*e,h,h)}};function Cy(){let i=vs(77);return{concrete:Ti(256,256,(t,e,n)=>{t.fillStyle="#fff",t.fillRect(0,0,e,n);for(let s=0;s<26;s++){let r=i()*e,a=i()*n,l=30+i()*70,h=t.createRadialGradient(r,a,0,r,a,l);h.addColorStop(0,`rgba(90,95,92,${.05+i()*.07})`),h.addColorStop(1,"rgba(90,95,92,0)"),t.fillStyle=h,t.fillRect(0,0,e,n)}io(t,e,n,900,.07,i),t.strokeStyle="#0000001f",t.lineWidth=2,t.strokeRect(0,0,e,n),t.fillStyle="#0000002b";for(let s of[40,216])for(let r of[40,216])t.beginPath(),t.arc(s,r,3,0,7),t.fill()},1/3,1/3),paver:Ti(256,256,(t,e,n)=>{for(let s=0;s<8;s++)for(let r=0;r<4;r++){let a=232+i()*23|0;t.fillStyle=`rgb(${a},${a-3},${a-8})`,t.fillRect(r*64+s%2*32,s*32,64,32),t.fillRect(r*64+s%2*32-256,s*32,64,32),t.strokeStyle="#00000022",t.strokeRect(r*64+s%2*32,s*32,64,32)}io(t,e,n,700,.06,i)},1/2.4,1/2.4),road:Ti(512,512,(t,e,n)=>{t.fillStyle="#e6e6e6",t.fillRect(0,0,e,n);for(let s=0;s<26e3;s++){let r=i()>.5?255:0;t.fillStyle=`rgba(${r},${r},${r},${.1*i()})`,t.fillRect(i()*e,i()*n,2,2)}for(let s=0;s<14;s++){let r=i()*e,a=i()*n,l=40+i()*80,h=t.createRadialGradient(r,a,0,r,a,l);h.addColorStop(0,"rgba(40,42,44,.07)"),h.addColorStop(1,"rgba(40,42,44,0)"),t.fillStyle=h,t.fillRect(0,0,e,n)}},1/4,1/4),grass:Ti(512,512,(t,e,n)=>{t.fillStyle="#dfe6d2",t.fillRect(0,0,e,n);for(let s=0;s<15e3;s++){t.strokeStyle=`rgba(${i()>.5?"255,255,200":"20,50,10"},${i()*.22})`;let r=i()*e,a=i()*n;t.beginPath(),t.moveTo(r,a),t.lineTo(r+i()*5-2.5,a-6),t.stroke()}},1/4,1/4),tile:Ti(128,128,(t,e,n)=>{for(let s=0;s<4;s++)for(let r=0;r<8;r++){let a=205+i()*50|0,l=t.createLinearGradient(r*16,0,r*16+16,0);l.addColorStop(0,`rgb(${a-70},${a-70},${a-70})`),l.addColorStop(.45,`rgb(${a},${a},${a})`),l.addColorStop(1,`rgb(${a-45},${a-45},${a-45})`),t.fillStyle=l,t.fillRect(r*16,s*32,16,32),t.fillStyle="#0000003a",t.fillRect(r*16,s*32+28,16,4)}},1/2.4,1/1.6),thatch:Ti(128,128,(t,e,n)=>{t.fillStyle="#c9b48c",t.fillRect(0,0,e,n);for(let s=0;s<1600;s++){t.strokeStyle=`rgba(${i()>.5?"255,240,200":"70,50,25"},${i()*.4})`;let r=i()*e,a=i()*n;t.beginPath(),t.moveTo(r,a),t.lineTo(r+i()*4-2,a+14),t.stroke()}},4,1),tower:Ti(256,256,(t,e,n)=>{t.fillStyle="#eceeed",t.fillRect(0,0,e,n);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=t.createLinearGradient(0,s*64,0,s*64+44);a.addColorStop(0,"#50687a"),a.addColorStop(1,i()>.7?"#8fa5b1":"#6d8798"),t.fillStyle=a,t.fillRect(r*64+8,s*64+12,48,40),t.fillStyle="#dfe2e1",t.fillRect(r*64+31,s*64+12,2,40),t.fillStyle="#c2c6c5",t.fillRect(r*64,s*64+56,64,5)}},1/12,1/12.4),raw:Ti(512,512,(t,e,n)=>{t.fillStyle="#f4f3f0",t.fillRect(0,0,e,n);for(let s=0;s<60;s++){let r=i()*e,a=i()*n,l=25+i()*90,h=t.createRadialGradient(r,a,0,r,a,l);h.addColorStop(0,`rgba(${i()>.6?"255,255,255":"80,84,80"},${.04+i()*.08})`),h.addColorStop(1,"rgba(90,95,92,0)"),t.fillStyle=h,t.fillRect(r-l,a-l,l*2,l*2)}io(t,e,n,2600,.07,i),t.strokeStyle="#0000002e",t.lineWidth=2,t.strokeRect(0,0,e,n)},1/4,1/4),brick:Ti(512,512,(t,e,n)=>{t.fillStyle="#8d8078",t.fillRect(0,0,e,n);let s=32,r=()=>{let a=i();return`rgb(${176+a*60|0},${120+a*42|0},${98+a*34|0})`};for(let a=-4;a<20;a++)for(let l=-4;l<20;l++){let h=((l+a)%4+4)%4;h===0?(t.fillStyle=r(),t.fillRect(l*s+1.5,a*s+1.5,s*2-3,s-3)):h===2&&(t.fillStyle=r(),t.fillRect(l*s+1.5,a*s+1.5,s-3,s*2-3))}io(t,e,n,2600,.12,i)},1/1.8,1/1.8),stone:Ti(512,512,(t,e,n)=>{t.fillStyle="#77746a",t.fillRect(0,0,e,n);let s=[];for(let r=0;r<8;r++)for(let a=0;a<8;a++)s.push([(r+.5+(i()-.5)*.75)*64,(a+.5+(i()-.5)*.75)*64]);s.forEach(([r,a])=>{let l=185+i()*60|0,h=`rgb(${l},${l-6},${l-18})`,u=Array.from({length:8},(d,g)=>[Math.cos(g*.785)*(27+i()*7),Math.sin(g*.785)*(27+i()*7)]);for(let d of[-e,0,e])for(let g of[-n,0,n])t.fillStyle=h,t.beginPath(),u.forEach((x,m)=>m?t.lineTo(r+d+x[0],a+g+x[1]):t.moveTo(r+d+x[0],a+g+x[1])),t.fill()}),io(t,e,n,2600,.12,i)},1/3.2,1/3.2),cover:Ti(512,512,(t,e,n)=>{t.fillStyle="#5d6b45",t.fillRect(0,0,e,n);for(let s=0;s<5200;s++){let r=i()*e,a=i()*n,l=i();t.fillStyle=`rgba(${70+l*110|0},${100+l*110|0},${45+l*60|0},.85)`,t.beginPath(),t.ellipse(r,a,2+i()*5,1+i()*2.5,i()*3.14,0,7),t.fill()}},1/3,1/3),wood:Ti(512,512,(t,e,n)=>{for(let s=0;s<8;s++){let r=i()*e;for(let a=0;a<2;a++){let l=190+i()*55|0;t.fillStyle=`rgb(${l},${l-22},${l-50})`,t.fillRect(r+a*256-e,s*64,256,64),t.fillRect(r+a*256,s*64,256,64),t.fillStyle="#0004",t.fillRect(r+a*256-e,s*64,2,64),t.fillRect(r+a*256,s*64,2,64)}for(let a=0;a<26;a++){t.strokeStyle=`rgba(80,45,20,${i()*.16})`;let l=s*64+i()*64;t.beginPath(),t.moveTo(0,l),t.bezierCurveTo(e*.3,l+i()*6-3,e*.6,l+i()*6-3,e,l),t.stroke()}t.fillStyle="#0005",t.fillRect(0,s*64,e,1.5)}},1/1.8,1/1.8),ftile:Ti(256,256,(t,e,n)=>{for(let s=0;s<2;s++)for(let r=0;r<2;r++){let a=238+i()*14|0;t.fillStyle=`rgb(${a},${a},${a-3})`,t.fillRect(r*128,s*128,128,128)}io(t,e,n,500,.04,i),t.strokeStyle="#0000002c",t.lineWidth=2;for(let s of[0,128,256])t.beginPath(),t.moveTo(s,0),t.lineTo(s,n),t.moveTo(0,s),t.lineTo(e,s),t.stroke()},1/1.2,1/1.2),net:Ti(64,64,(t,e,n)=>{t.clearRect(0,0,e,n),t.strokeStyle="#22272a",t.lineWidth=5;for(let s of[-64,-32,0,32,64,96])t.beginPath(),t.moveTo(s,0),t.lineTo(s+64,64),t.moveTo(s+64,0),t.lineTo(s,64),t.stroke()},6,6),vine:(()=>{let t=Ti(512,512,(e,n,s)=>{for(let r=0;r<34;r++){let a=i()*n,l=s*(.35+i()*.65),h=a;e.strokeStyle="#6d6a3a",e.lineWidth=1.5,e.beginPath(),e.moveTo(h,0),e.lineTo(h+i()*10-5,l),e.stroke();for(let u=0;u<l;u+=6){let d=i(),g=1-u/l*.35;e.fillStyle=`rgb(${95+d*95|0},${135+d*95|0},${45+d*50|0})`;for(let x of[-1,1]){let m=h+x*(4+i()*5)*g;for(let w of[-n,0,n])e.beginPath(),e.ellipse(m+w,u+i()*5,5.5*g,3.2*g,x*.6+i()-.5,0,7),e.fill()}h=a+Math.sin(u*.02+r)*4}}});return t.wrapT=Qi,t})(),big:(()=>{let t=Ti(128,128,(e,n,s)=>{for(let r=0;r<9;r++){let a=r*.7+i()*.4,l=150+i()*95|0;e.save(),e.translate(64,66),e.rotate(a),e.fillStyle=`rgb(${l*.8|0},${l},${l*.6|0})`,e.beginPath(),e.moveTo(4,0),e.bezierCurveTo(16,-20,42,-18,60,0),e.bezierCurveTo(42,18,16,20,4,0),e.fill(),e.strokeStyle="#ffffff55",e.lineWidth=1.5,e.beginPath(),e.moveTo(4,0),e.lineTo(58,0),e.stroke(),e.restore()}});return t.wrapS=t.wrapT=Qi,t})(),suite:Ti(1024,1024,(t,e,n)=>{let s=vs(202),r=128,a=102.4;t.fillStyle="#e6dfd2",t.fillRect(0,0,e,n);for(let l=0;l<10;l++)for(let h=0;h<8;h++){let u=h*r,d=l*a,g=(h*3+l*5)%7<2?34:0,x=r-14-g;t.fillStyle="#8d8a82",t.fillRect(u+7,d+12,r-14,a-20),t.fillStyle="#4a6072",t.fillRect(u+7,d+12,x,a-20);let m=s();if(t.fillStyle=m<.3?"#7e95a5":m<.6?"#cfcabd":m<.8?"#4f6679":"#99a9b3",t.fillRect(u+12,d+18,x-10,44),m<.6){t.fillStyle="#3f5364",t.fillRect(u+12+x*(.2+m*.3),d+18,x*(.2+m*.3),44),t.fillStyle="#00000014";for(let w=0;w<x-14;w+=7)t.fillRect(u+13+w,d+18,3,44)}t.fillStyle="#e9e6de";for(let w of[.33,.66])t.fillRect(u+12+x*w,d+16,3,48);t.fillRect(u+10,d+60,x-6,4);for(let w=0;w<g;w+=8)t.fillStyle=w%16?"#efeade":"#bdb6a8",t.fillRect(u+r-7-g+w,d+12,5,a-20);t.fillStyle="#b3ac9e",t.fillRect(u,d+a-9,r,3)}for(let[l,h,u]of[[2,1,"#c23a24"],[5,3,"#3b2a28"],[1,5,"#3b2a28"],[6,6,"#c23a24"],[3,7,"#c23a24"]]){let d=l*r+6,g=h*a+6,x=r-12,m=a*2-16;t.fillStyle=u,t.fillRect(d,g,x,m),t.fillStyle="#241715",t.fillRect(d+12,g+10,x-24,m-22),t.fillStyle=u,t.fillRect(d+x*.62,g+10,8,m-20);for(let w=0;w<26;w++)t.fillStyle=w%2?"#4f7a34":"#7ba04a",t.beginPath(),t.arc(d+38+(s()-.5)*42,g+m-52+(s()-.5)*40,9,0,7),t.fill()}},1/27.2,1/31),core:Ti(256,256,(t,e,n)=>{t.fillStyle="#22303d",t.fillRect(0,0,e,n);for(let s=0;s<8;s++)t.fillStyle="#4d6474",t.fillRect(0,s*32+6,e,9),t.fillStyle="#16202a",t.fillRect(0,s*32+24,e,3);t.fillStyle="#d9b070";for(let[s,r]of[[40,38],[150,102],[210,166],[90,230]])t.fillRect(s,r,12,8)},1/12,1/12.4),fins:Ti(512,512,(t,e,n)=>{t.fillStyle="#eceae4",t.fillRect(0,0,e,n);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=r*128,l=s*128,h=(r+s)%2;t.fillStyle="#8f9290",t.fillRect(a+8,l+12,112,92);let u=t.createLinearGradient(0,l+12,0,l+100);u.addColorStop(0,"#3d4f5d"),u.addColorStop(1,i()>.7?"#a8b7bf":"#6d8290"),t.fillStyle=u,t.fillRect(a+(h?14:52),l+18,62,80),t.fillStyle="#d9d8d2",t.fillRect(a+(h?44:82),l+18,3,80),t.fillRect(a+(h?14:52),l+60,62,3);for(let d=0;d<5;d++){t.fillStyle=d%2?"#dddbd4":"#c3c1ba",t.beginPath();let g=a+(h?80:8)+d*8;t.moveTo(g,l+12+(h?d*3:12-d*3)),t.lineTo(g+6,l+12+(h?d*3:12-d*3)),t.lineTo(g+6,l+104),t.lineTo(g,l+104),t.fill()}t.fillStyle="#c9c7c0",t.fillRect(a,l+112,128,5)}},1/12,1/12.4),leaf:(()=>{let t=Ti(128,128,(e,n,s)=>{for(let r=0;r<120;r++){let a=i()*7,l=Math.sqrt(i())*50,h=150+i()*105|0;e.save(),e.translate(64+Math.cos(a)*l,64+Math.sin(a)*l),e.rotate(i()*7),e.fillStyle=`rgb(${h},${h},${h*.85|0})`,e.beginPath(),e.ellipse(0,0,9+i()*5,3.5+i()*2,0,0,7),e.fill(),e.restore()}});return t.wrapS=t.wrapT=Qi,t})()}}var Ce=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}tri(t,e,n,s,r,a,l,h){let u=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];(u[1]*d[2]-u[2]*d[1])*s[0]+(u[2]*d[0]-u[0]*d[2])*s[1]+(u[0]*d[1]-u[1]*d[0])*s[2]<0&&([e,n]=[n,e],[a,l]=[l,a]);for(let[g,x]of[[t,r],[e,a],[n,l]])this.p.push(g[0],g[1],g[2]),this.n.push(s[0],s[1],s[2]),this.u.push(x[0],x[1]),this.c.push(h.r,h.g,h.b)}quad(t,e,n,s,r,a,l){let h=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),u=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),[d,g,x,m]=l||[[0,t[1]],[h,t[1]],[h,t[1]+u],[0,t[1]+u]],w=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],D=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],y=[w[1]*D[2]-w[2]*D[1],w[2]*D[0]-w[0]*D[2],w[0]*D[1]-w[1]*D[0]];y[0]*r[0]+y[1]*r[1]+y[2]*r[2]<0&&([e,s]=[s,e],[g,m]=[m,g]),this.tri(t,e,n,r,d,g,x,a),this.tri(t,n,s,r,d,x,m,a)}flat(t,e,n,s,r){let a=d=>{let g=[];for(let x=0;x<d.length;x+=2)g.push(new ae(d[x],d[x+1]));return g},l=a(t),h=e.map(a);Ps.isClockWise(l)&&l.reverse(),h.forEach(d=>Ps.isClockWise(d)||d.reverse());let u=[l,...h].flat();for(let[d,g,x]of Ps.triangulateShape(l,h)){let m=[u[d],u[g],u[x]];s&&m.reverse();let w=m.map(y=>[y.x,n,y.y]),D=m.map(y=>[y.x,y.y]);this.tri(w[0],w[1],w[2],[0,s?1:-1,0],D[0],D[1],D[2],r)}}box(t,e,n,s,r,a,l,h){let u=Math.cos(r),d=Math.sin(r),g=(m,w)=>[t+m*n/2*u-w*s/2*d,e+m*n/2*d+w*s/2*u],x=[g(-1,-1),g(1,-1),g(1,1),g(-1,1)];for(let m=0;m<4;m++){let w=x[m],D=x[(m+1)%4],y=[(w[0]+D[0])/2-t,0,(w[1]+D[1])/2-e],M=Math.hypot(y[0],y[2])||1;this.quad([w[0],a,w[1]],[D[0],a,D[1]],[D[0],l,D[1]],[w[0],l,w[1]],[y[0]/M,0,y[2]/M],h)}this.quad(...x.map(m=>[m[0],l,m[1]]),[0,1,0],h,x)}beam(t,e,n,s){let r=We(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=(Math.abs(r.y)>.95?We(1,0,0):We(0,1,0)).cross(r).normalize().multiplyScalar(n/2),l=r.clone().cross(a).normalize().multiplyScalar(n/2),h=(u,d,g)=>[u[0]+a.x*d+l.x*g,u[1]+a.y*d+l.y*g,u[2]+a.z*d+l.z*g];for(let[u,d,g,x]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){let m=We(0,0,0).addScaledVector(a,u+g).addScaledVector(l,d+x).normalize();this.quad(h(t,u,d),h(t,g,x),h(e,g,x),h(e,u,d),[m.x,m.y,m.z],s)}}mesh(t,e=!0,n=!0){if(!this.p.length)return null;let s=new Ci;s.setAttribute("position",new Cn(this.p,3)),s.setAttribute("normal",new Cn(this.n,3)),s.setAttribute("uv",new Cn(this.u,2)),s.setAttribute("color",new Cn(this.c,3));let r=new ni(s,t);return r.castShadow=e,r.receiveShadow=n,r}},Py=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};function Iy(i){let{place:t,canvas:e}=i,n=i.real||null,s=t.m/1e3,r=Math.max(...t.levels.map(c=>c.h)),a=500,l=r/2,h=c=>(c-a)*s,u=c=>(c-l)*s,d=c=>c/s+a,g=c=>c/s+l,x=t.levels.length,m=n?n.elev:t.levels.map((c,_)=>_*4),w=n?n.top:x*4,D=c=>c.map((_,p)=>p%2?u(_):h(_)),y=new zh({canvas:e,antialias:!0,powerPreference:"high-performance"}),M=Math.min(screen.width,screen.height)<500,B=Math.min(devicePixelRatio||1,2);y.setPixelRatio(B),y.shadowMap.enabled=!0,y.shadowMap.type=sa,y.shadowMap.autoUpdate=!1,y.toneMapping=nl,y.localClippingEnabled=!1;let k=new Wa,U=new Ji(50,1,.3,2500),H=Cy(),A=c=>new Tn(c),S=(c,_={})=>new _i({map:c,vertexColors:!0,side:Pi,..._}),O=new ys({side:Gi,depthWrite:!1,fog:!1,uniforms:{a:{value:A("#3f86cf")},b:{value:A("#dcebf3")},cl:{value:1}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;uniform float cl;varying vec3 v;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}void main(){vec3 d=normalize(v);float h=clamp(d.y,0.,1.);vec3 c=mix(b,a,pow(h,.55));if(d.y>.03){vec2 q=d.xz/(d.y+.12)*1.3;float f=0.,w=.5;for(int i=0;i<5;i++){f+=w*ns(q);q=q*2.03+vec2(1.7,9.2);w*=.5;}c=mix(c,mix(b,vec3(1.),.75),smoothstep(.48,.8,f)*smoothstep(.03,.25,d.y)*cl);}float s=max(dot(d,normalize(vec3(-.55,1.05,.42))),0.);c+=vec3(1.,.93,.8)*(pow(s,900.)*4.+pow(s,24.)*.12)*cl;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),ot=new ni(new _s(1800,24,12),O);k.add(ot),k.fog=new Lo("#dcebf3",260,1500);let q=new el("#fff1d8",2.9),ft=new jo("#dcecff","#c9c0ae",2.05),gt=Math.max(t.m,r*s);q.castShadow=!0,q.shadow.mapSize.set(M?2048:4096,M?2048:4096),q.position.set(-gt*.55,gt*1.05,gt*.42),Object.assign(q.shadow.camera,{left:-gt*.85,right:gt*.85,top:gt*.85,bottom:-gt*.85,near:1,far:gt*3}),q.shadow.bias=-6e-4,q.shadow.normalBias=.25,k.add(q,ft);let lt=new to(y),vt=new Wa;vt.add(new ni(new _s(50,16,8),O));let Et=new ni(new ur(50,16),new fi({color:"#7d8272"}));Et.rotation.x=-Math.PI/2,Et.position.y=-4,vt.add(Et);let Ft=lt.fromScene(vt,.02).texture;lt.dispose();let wt={lm:{value:null},wk:{value:.5},eL:{value:m},org:{value:new ti(h(0),u(0),1e3*s,r*s)}};function Yt(c,_){return c.onBeforeCompile=p=>{Object.assign(p.uniforms,{lm:wt.lm,wk:wt.wk,eL:wt.eL,org:wt.org}),_&&(p.uniforms.eR={value:_.a},p.uniforms.eD={value:_.d}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
wP=(modelMatrix*wq).xyz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D lm;uniform float wk;uniform float eL[${x}];uniform vec4 org;`+(_?`uniform vec4 eR[${_.a.length}];uniform vec2 eD[${_.a.length}];`:"")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{int li=0;for(int i=0;i<${x};i++)if(wP.y>=eL[i]-.25)li=i;vec2 g=(wP.xz-org.xy)/org.zw;if(g.x>0.&&g.y>0.&&g.x<1.&&g.y<1.&&wP.y<${(w+.2).toFixed(1)}){vec4 q=texture2D(lm,(vec2(float(li-(li/4)*4),float(li/4))+clamp(g,.004,.996))*vec2(.25,${x>4?"0.5":"1."}));float ao=mix(q.b,1.,smoothstep(0.,1.4,wP.y-eL[li]));reflectedLight.indirectDiffuse*=mix(.5,1.,q.r)*ao;reflectedLight.directDiffuse*=mix(.7,1.,ao);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.84,.62)*q.g*wk*ao;}}`),_&&(p.fragmentShader=p.fragmentShader.replace("void main() {",`void main() {
for(int i=0;i<${_.a.length};i++){vec2 q=wP.xz-eR[i].xy;if(abs(dot(q,eD[i]))<eR[i].z&&abs(dot(q,vec2(-eD[i].y,eD[i].x)))<eR[i].w)discard;}`))},c.customProgramCacheKey=()=>"lit"+(_?_.a.length:0),c}let It=(c,_)=>Yt(S(c,_)),_t={wall:It(H.concrete),tile:S(H.tile),paver:It(H.paver),road:It(H.road),grass:It(H.grass),plain:It(null),raw:It(H.raw),brick:It(H.brick),stone:It(H.stone),cover:It(H.cover),wood:It(H.wood),ftile:It(H.ftile),net:S(H.net,{transparent:!0,depthWrite:!1,opacity:.85}),vine:S(H.vine,{alphaTest:.35}),glow:new fi({vertexColors:!0,toneMapped:!1}),glass:new fr({color:"#a9c4cc",metalness:.55,roughness:.08,envMap:Ft,envMapIntensity:.9,transparent:!0,opacity:.34,side:Pi,depthWrite:!1})},me={deck:["wall","#b9b5ab"],walk:["raw","#cbc9c2"],road:["road","#83878a"],park:["raw","#a9aba8"],grass:["grass","#86a35c"]},Pe=t.levels.map((c,_)=>c.rooms.map((p,v)=>{let E=p[6]?p[6].slice():[p[1],p[2],p[1]+p[3],p[2],p[1]+p[3],p[2]+p[4],p[1],p[2]+p[4]];if(Ry(E)<0){let F=[];for(let Q=E.length-2;Q>=0;Q-=2)F.push(E[Q],E[Q+1]);E=F}let P=E.filter((F,Q)=>!(Q%2)),it=E.filter((F,Q)=>Q%2),K=p[1]+p[3]/2,b=p[2]+p[4]/2;return Di(E,K,b)||(K=P.reduce((F,Q)=>F+Q)/P.length,b=it.reduce((F,Q)=>F+Q)/it.length),{r:p,p:E,l:_,i:v,name:p[0]||(p[7]?"Unit "+p[7]:""),x:K,y:b,bb:[Math.min(...P),Math.min(...it),Math.max(...P),Math.max(...it)],pav:n&&/^GP/.test(p[7]||""),kiosk:n&&/-K\d/.test(p[7]||"")}})),Ke=t.levels.map((c,_)=>n?n.floors[_]:[[c.base||[0,0,1e3,0,1e3,c.h,0,c.h],[],"walk"]]),Lt=(c,_,p)=>Pe[c].find(v=>_>=v.bb[0]&&_<=v.bb[2]&&p>=v.bb[1]&&p<=v.bb[3]&&Di(v.p,_,p)),le=(c,_,p)=>Ke[c].some(v=>Di(v[0],_,p)&&!v[1].some(E=>Di(E,_,p)))||!!Lt(c,_,p),Ue=(c,_,p)=>{for(let v=c+1;v<x;v++)if(le(v,_,p))return m[v];return 0},ve=t.levels.map(()=>{let c=new Yn;return c.lid=new Yn,c.tags=new Yn,c.add(c.lid,c.tags),k.add(c),c}),fe=new Yn;k.add(fe);let tn=[],Jn=[],ze=t.levels.map(()=>[]),wn=[],Pn=new Map;Pe.flat().forEach(c=>{c.r[0]&&!Pn.has(c.r[0])&&(Pn.set(c.r[0],wn.length),wn.push(c))});let Xt=8,de=Math.max(1,Math.ceil(Math.max(1,wn.length)/Xt)),ce=document.createElement("canvas");ce.width=2048,ce.height=Math.min(4096,de*48);let ke=256,Me=ce.height/de,sn=ce.getContext("2d"),Qe=[["#1d2a35","#fff"],["#fff","#1d2a35"],["#12664f","#fff"],["#a3242b","#fff"],["#f4c63d","#2a2110"],["#25407a","#fff"],["#efe6d6","#5a3a22"],["#2b2b2b","#ffd98a"],["#e6772e","#fff"],["#5b3a78","#fff"]],In=[[/BookXcess/,["#1f1f1f","#ffffff"]],[/Village Grocer/,["#2f6b3c","#ffffff"]],[/DIY/,["#ffd400","#1c1c1c"]],[/Watsons/,["#0a8f96","#ffffff"]],[/Luckin/,["#1f3f9e","#ffffff"]],[/Mixue/,["#d4252c","#ffffff"]],[/Chagee/,["#1f3a70","#f3ead6"]],[/Burger King/,["#f3e7d3","#c8351f"]],[/Anytime/,["#4b2d7f","#ffffff"]],[/Eco Shop/,["#1d8f4d","#ffffff"]],[/MyNews/,["#d9272e","#ffffff"]],[/Focus Point/,["#ffffff","#cc2030"]],[/San Francisco/,["#6a1f2b","#f6ead2"]]],Dn=c=>{let _=7;for(let p of c)_=_*31+p.charCodeAt(0)>>>0;return _};wn.forEach((c,_)=>{let p=_%Xt*ke,v=(_/Xt|0)*Me,[E,P]=(In.find(b=>b[0].test(c.r[0]))||[0,Qe[Dn(c.r[0])%Qe.length]])[1];sn.fillStyle=E,sn.fillRect(p,v,ke,Me),sn.fillStyle=P,sn.textAlign="center",sn.textBaseline="middle";let it=Me*.62;sn.font=`800 ${it}px system-ui,sans-serif`;let K=sn.measureText(c.r[0]).width;K>ke-16&&(it*=(ke-16)/K,sn.font=`800 ${it}px system-ui,sans-serif`),sn.fillText(c.r[0],p+ke/2,v+Me/2+1)});let On=new ki(ce);On.colorSpace=ii,On.anisotropy=y.capabilities.getMaxAnisotropy();let at=new fi({map:On,toneMapped:!1,side:Pi}),di=new fi({map:On,toneMapped:!1,side:Pi,polygonOffset:!0,polygonOffsetFactor:-4}),An=c=>{let _=c%Xt/Xt,p=1-(c/Xt|0)/de;return[[_,p-1/de],[_+1/Xt,p-1/de],[_+1/Xt,p],[_,p]]},Ve=A("#fff"),_e=["#f0c8a4","#e3b088","#cf9a70","#b07a52","#8a5a3b","#6b4530"],ci=["#e9e6df","#2f3e55","#a8463c","#5f7a68","#c79a55","#7d8f9c","#33383b","#d9b0b8","#4f7fa8","#e0c25a","#7a5a8a","#f4f3ee"],an=["#2b3344","#3a3f47","#5a5348","#1f2226","#6b7484","#b9a78a"],pn=["#1b1715","#2b1f18","#3d2a1e","#15120f","#6b6460"],G=["#d9c7b0","#8a5f6b","#2f3a4a","#b7c4b1","#c99aa0","#6f7f92"],C=(c,_)=>_[c()*_.length|0],Mt=c=>{let _=c()<.3,p=c()<.09;return{skin:C(c,_e),top:C(c,ci),low:C(c,an),hair:_?C(c,G):C(c,pn),scarf:_,long:_||c()<.12,h:p?.62+c()*.15:.92+c()*.14,w:.92+c()*.2,bag:c()<.35}},jt=t.levels.map(()=>[]),Ht=new Map,ge=[],ie=[],Ot=[],kt=(c,_,p,v,E,P,it,K)=>{let b=_.join("|");Ht.has(b)||Ht.set(b,_),ge.push([c,b,p,v,E,P,it,K])};function be(){let c=[...Ht.keys()];if(!c.length)return;let _=document.createElement("canvas"),p=96,v=2;_.width=1024,_.height=Math.ceil(c.length/v)*p;let E=_.getContext("2d"),P=new Map;c.forEach((F,Q)=>{let[tt,ht,mt]=Ht.get(F),Ct=Q%v*512,xt=(Q/v|0)*p;P.set(F,[Ct/1024,1-(xt+p)/_.height,(Ct+512)/1024,1-xt/_.height]),E.fillStyle="#17201f",E.fillRect(Ct,xt,512,p),E.fillStyle="#ffd24a",E.fillRect(Ct,xt,96,p),E.fillStyle=E.strokeStyle="#17201f",E.lineWidth=7,E.lineCap="round",E.lineJoin="round";let yt=Ct+48,ut=xt+48;if(E.beginPath(),tt==="lift"){E.rect(yt-24,ut-32,48,64),E.moveTo(yt,ut-32),E.lineTo(yt,ut+32),E.stroke();for(let Gt of[-1,1])E.beginPath(),E.moveTo(yt+Gt*12-7,ut+Gt*5),E.lineTo(yt+Gt*12+7,ut+Gt*5),E.lineTo(yt+Gt*12,ut-Gt*9+(Gt>0,0)),E.fill()}else{let Gt=tt==="up"?1:-1;if(tt==="stairs"){E.moveTo(yt-32,ut+26);for(let Ee=0;Ee<4;Ee++)E.lineTo(yt-32+Ee*16,ut+26-(Ee+1)*13),E.lineTo(yt-16+Ee*16,ut+26-(Ee+1)*13);E.stroke()}else E.moveTo(yt-36,ut+Gt*26),E.lineTo(yt-18,ut+Gt*26),E.lineTo(yt+18,ut-Gt*22),E.lineTo(yt+36,ut-Gt*22),E.stroke(),E.beginPath(),E.moveTo(yt-22,ut-30),E.lineTo(yt-22,ut-4),E.moveTo(yt-32,Gt>0?ut-20:ut-14),E.lineTo(yt-22,Gt>0?ut-31:ut-3),E.lineTo(yt-12,Gt>0?ut-20:ut-14),E.stroke()}E.fillStyle="#fff",E.textAlign="left",E.textBaseline="middle",E.font="800 44px system-ui,sans-serif",E.fillText(ht,Ct+116,xt+34,380),E.fillStyle="#ffd24a",E.font="700 32px system-ui,sans-serif",E.fillText(mt,Ct+116,xt+72,380)});let it=new ki(_);it.colorSpace=ii,it.anisotropy=4;let K=new fi({map:it,vertexColors:!0,toneMapped:!1}),b=t.levels.map(()=>new Ce);for(let[F,Q,tt,ht,mt,Ct,xt,yt]of ge){let ut=Ct*96/512,Gt=P.get(Q),Ee=Math.cos(xt),T=Math.sin(xt);for(let Jt of yt?[1,-1]:[1]){let qt=Ee*Ct/2*Jt,pe=-T*Ct/2*Jt,xe=T*Jt,De=Ee*Jt,ne=yt?.035:.012;b[F].quad([tt-qt+xe*ne,ht,mt-pe+De*ne],[tt+qt+xe*ne,ht,mt+pe+De*ne],[tt+qt+xe*ne,ht+ut,mt+pe+De*ne],[tt-qt+xe*ne,ht+ut,mt-pe+De*ne],[xe,0,De],Ve,[[Gt[0],Gt[1]],[Gt[2],Gt[1]],[Gt[2],Gt[3]],[Gt[0],Gt[3]]])}}b.forEach((F,Q)=>{let tt=F.mesh(K,!1,!1);tt&&ve[Q].add(tt)})}let Te=(n?n.esc:[]).map(([c,_,p,v,E,P])=>{let it=P==="s"||P==="h",K=m[E]-m[v],b=K/Math.tan(P==="t"?.21:P==="h"?.6:.55),F=p*Math.PI/180,Q=Math.cos(F),tt=Math.sin(F),ht=h(c),mt=u(_);return{f:v,t:E,rise:K,run:b,dx:Q,dz:tt,an:F,x:ht,z:mt,lo:[ht-Q*(b/2+1),mt-tt*(b/2+1)],hi:[ht+Q*(b/2+1),mt+tt*(b/2+1)],w:P==="t"?1.5:it?P==="h"?2:1.7:1.1,belt:P==="t",st:it,hedge:P==="h",off:0,way:1}});function j(c,_){let p=Te.filter(v=>v.t===_);return!p.length||!c.onBeforeCompile?c:Yt(c.clone(),{a:p.map(v=>{let E=-v.run/2+v.run*li(1-2.6/v.rise,0,.5),P=v.run/2-.15;return new ti(v.x+v.dx*(E+P)/2,v.z+v.dz*(E+P)/2,(P-E)/2,v.w/2+.35)}),d:p.map(v=>new ae(v.dx,v.dz))})}let Rt=t.levels.map(()=>[]),Nt=t.levels.map(()=>[]),Qt=(n?n.pav:[]).map(([c,_,p,v])=>({x:h(c),z:u(_),u:c,v:_,r:p*s,top:v})),ue=(c,_,p,v)=>Te.some(E=>{if(c<E.f||c>E.t)return!1;let P=_-E.x,it=p-E.z;return Math.abs(P*E.dx+it*E.dz)<E.run/2+2+v&&Math.abs(-P*E.dz+it*E.dx)<E.w/2+.3+v}),oe=n&&n.courts,Ge=oe?((c,_)=>(p,v)=>[h(oe.x)+p*c-v*_,u(oe.y)+p*_+v*c])(Math.cos(oe.a),Math.sin(oe.a)):null;if(oe)for(let c=-oe.w+1.5;c<oe.w;c+=2.6)for(let _=-oe.d+1.5;_<oe.d;_+=2.6){let p=Ge(c,_);Rt[oe.l].push([p[0],p[1],1.7])}if(n)for(let[c,_,p]of n.lanes||[])for(let v=2;v<p.length;v+=2){let E=[h(p[v-2]),u(p[v-1])],P=[h(p[v]),u(p[v+1])],it=Math.ceil(Math.hypot(P[0]-E[0],P[1]-E[1])/1.5);for(let K=0;K<=it;K++)Rt[c].push([E[0]+(P[0]-E[0])*K/it,E[1]+(P[1]-E[1])*K/it,_/2])}let te=n?[h(500),u(800)]:[0,0],mn=(c,_,p)=>[0,1,2,3,4,5,6,7].map(v=>[c+Math.cos(v*Math.PI/4)*p,_+Math.sin(v*Math.PI/4)*p]),Be=(c,_,p,v)=>!Rt[c].some(E=>Math.hypot(E[0]-_,E[1]-p)<E[2]+v)&&!ue(c,_,p,v)&&!Lt(c,d(_),g(p))&&le(c,d(_),g(p))&&mn(_,p,v).every(E=>!Lt(c,d(E[0]),g(E[1]))&&le(c,d(E[0]),g(E[1])));for(let c of Qt){c.out=Math.min(c.r*1.3,...Qt.filter(_=>_!==c).map(_=>Math.hypot(_.x-c.x,_.z-c.z)-_.r-.5));for(let _=3;_<=Math.min(x-1,c.top+1);_++)for(;c.out>c.r*1.05&&mn(c.x,c.z,c.out).some(p=>le(_,d(p[0]),g(p[1])));)c.out-=.15;for(let _=2;_<=c.top;_++)Rt[_].push([c.x,c.z,c.out+.3]);c.gate={};for(let _=3;_<=c.top;_++){let p=-1,v=0;for(let E=0;E<16;E++){let P=(E+.5)/16*6.2832,it=0;for(let K of[1.18,1.35,1.6])for(let b of[-.16,0,.16]){let F=d(c.x+Math.cos(P+b)*c.r*K),Q=g(c.z+Math.sin(P+b)*c.r*K);Ke[_].some(tt=>Di(tt[0],F,Q)&&!tt[1].some(ht=>Di(ht,F,Q)))&&(it+=1)}it>v&&!ue(_,c.x+Math.cos(P)*c.r*1.3,c.z+Math.sin(P)*c.r*1.3,.3)&&(v=it,p=E)}if(p>=0){let E=(p+.5)/16*6.2832;c.gate[_]={i:p,a:E,x:c.x+Math.cos(E)*c.r*1.28,z:c.z+Math.sin(E)*c.r*1.28}}}}let Le=[];n&&Ke.forEach((c,_)=>c.forEach(p=>{if(p[2]!=="deck")return;let v=D(p[0]);for(let E=0;E<v.length;E+=2){let P=(E+2)%v.length,it=Math.hypot(v[P]-v[E],v[P+1]-v[E+1]),K=Math.max(1,Math.round(it/4.2));for(let b=0;b<K;b++){let F=v[E]+(v[P]-v[E])*(b+.5)/K,Q=v[E+1]+(v[P+1]-v[E+1])*(b+.5)/K,tt=v.filter((Ct,xt)=>!(xt%2)).reduce((Ct,xt)=>Ct+xt)/(v.length/2),ht=F+(tt-F)*.02,mt=Q;if(!(Qt.some(Ct=>Math.hypot(Ct.x-ht,Ct.z-mt)<Ct.r*1.08+.3)||ue(2,ht,mt,.3)||ue(3,ht,mt,.3)||Lt(2,d(ht),g(mt)))){Le.push([ht,mt,_]);for(let Ct=2;Ct<_;Ct++)Rt[Ct].push([ht,mt,.5]),Nt[Ct].push([ht,mt,.16])}}}}));let vn=[];if(n){let c=[];t.levels.forEach((p,v)=>p.pins.forEach(E=>{if(E[0]!=="lift")return;let P=h(E[1]),it=u(E[2]),K=c.find(b=>!b.p.some(F=>F[0]===v)&&Math.hypot(b.x-P,b.z-it)<11);K||c.push(K={p:[],x:P,z:it}),K.p.push([v,P,it]),K.x=K.p.reduce((b,F)=>b+F[1],0)/K.p.length,K.z=K.p.reduce((b,F)=>b+F[2],0)/K.p.length}));let _=(p,v,E,P)=>{for(let it=0;it<P;it+=.5)for(let K=0;K<(it?16:1);K++){let b=v+Math.cos(K*.3927)*it,F=E+Math.sin(K*.3927)*it;if(p.every(Q=>Be(Q,b,F,1.3)&&[-1,1].some(tt=>Be(Q,b,F+tt*1.9,.5))))return[b,F]}return null};c.forEach((p,v)=>{let E=_(p.p.map(P=>P[0]),p.x,p.z,20);E||console.warn("lift "+v+" has no straight shaft");for(let[P,it,K]of p.p){let b=E||_([P],it,K,9);if(b){vn.push({l:P,x:b[0],z:b[1],id:v}),Rt[P].push([b[0],b[1],1.7]);for(let F of[-1,1])Rt[P].push([b[0],b[1]+F*1.9,.75])}}})}let ri=[];(n&&n.trees||[]).forEach((c,_)=>c.forEach(p=>{let v=h(p[0]),E=u(p[1]);if(!Be(_,v,E,.5))return;let P=8+(p[0]*7+p[1])%5;for(let it of[P,10,8.5,7,5.6,4.4])for(let K of[1,.8,.62]){let b=p[2]*s*K,F=m[_]+it,Q=!0;for(let tt=_+1;tt<x&&Q&&!(m[tt]>F+b);tt++)le(tt,d(v),g(E))?Q=!1:m[tt]>F-b*.8&&(Q=mn(v,E,b*.95).every(ht=>!le(tt,d(ht[0]),g(ht[1]))));if(Q&&!Qt.some(tt=>m[Math.min(x-1,tt.top+1)]+2>F-b*.8&&Math.hypot(tt.x-v,tt.z-E)<tt.out+b*.9)&&!Pe[_].some(tt=>!tt.pav&&F-b<m[_]+4&&Math.hypot(li(d(v),tt.bb[0],tt.bb[2])-d(v),li(g(E),tt.bb[1],tt.bb[3])-g(E))*s<b)){ri.push(Object.assign([v,m[_],E,b,_],{h:it})),Rt[_].push([v,E,.5]),Nt[_].push([v,E,.24]);return}}}));let un=vs(4242),tr=new Zs(1,1,1),Ms=["#e9e6df","#dcd9d2","#e4ddd0","#d6dad8"].map(A),Vi=A("#33383b"),Ns=A("#c9c6bf"),Vh=i.col.map(c=>A(c).lerp(A("#fff"),.45)),er=c=>/caf|coffee|kopi|tea|chagee|mixue|restor|kitchen|food|noodle|chicken|burger|pizza|bak|sushi|grill|bbq|nasi|mee|cuisine|dapur|zuby|rasa|botanist|thai|korean|cream|dessert|bistro|hot|brew|eat|luckin|barba|steak|western|juice|bubble/i.test(c)?"food":/salon|hair|barber|nail|beaut|spa|lash|cut|wellness|physio|massage/i.test(c)?"care":/mart|grocer|shop|pharm|watson|news|store|book|eco|optic|phone|talk|vape|mobile|gadget|fashion|cloth|pet/i.test(c)?"shop":/kinder|academy|school|music|learn|tuition|studio|art/i.test(c)?"class":/gym|fit|martial|pilates|yoga|dance/i.test(c)?"gym":"desk",ha=[[/BookXcess/,{fl:["raw","#b9b6ae"],wall:["books"],mid:["books2","books2","table"],rows:3.4,till:"till",bays:1,tone:["#ffffff","#c2423a"]}],[/Village Grocer/,{fl:["ftile","#e9e6dd"],wall:["fridge","fridge","produce"],mid:["aisle"],rows:2.9,till:"belt",door:"produce",tone:["#2f6b3c","#ffffff"]}],[/Bakez Grocer|MyNews|Emart|Kedai Mari/i,{fl:["ftile","#eceae4"],wall:["fridge","rack"],mid:["aisle"],rows:2.5,till:"till",back:"drinks"}],[/Eco Shop|DIY/i,{fl:["ftile","#ecebe6"],wall:["aisle1"],mid:["aisle"],rows:2.6,till:"belt"}],[/Watsons|iTherbs|Kaysha|Jin Gwan|Botanist Services|Kurechii/i,{fl:["ftile","#f3f3f1"],wall:["cosmetic"],mid:["aisle"],rows:2.6,till:"till",back:"cosmetic"}],[/Food Court/i,{fl:["ftile","#d9d2c2"],wall:["stall"],mid:["long"],rows:2.9}],[/Burger King|Fuel Shack|Wallace|Dokebi|Ayam Gepuk|Zans Pizza|Hot & Roll|Geprek/i,{fl:["ftile","#cfc6b8"],wall:["booth"],mid:["food","booth"],till:"bar",back:"fryer"}],[/Mixue|Chagee|Auntea|Cha Tra Mue|Wow Tea|Kocha|HWC|Luckin|Celsius|Coffee|Kopi|Maybematcha|Matcha|Tinklewave/i,{fl:["wood","#c9a27a"],wall:["sofa","shelfy"],mid:["round","food","round"],till:"bar",back:"brew"}],[/Pastribella|Baker|Toast|Dessert|Dotty/i,{fl:["wood","#d8bd97"],wall:["sofa","bread"],mid:["round","food"],till:"cakes",back:"brew"}],[/Bored/i,{fl:["wood","#a9825c"],wall:["games"],mid:["play"],till:"till"}],[/Shisha/i,{fl:["wood","#6f4f3a"],wall:["sofa"],mid:["pipe"],till:"till"}],[/Esport|Virtual Space/i,{fl:["raw","#3a3f48"],wall:["pc"],mid:["pc"],rows:2.5,till:"till",back:"drinks"}],[/Focus Point|Optique|Optometry/i,{fl:["wood","#dcc7a4"],wall:["specs"],mid:["case","mirror"],till:"case"}],[/UR By Switch|iTools|Digital Pylot/i,{fl:["wood","#e0d2b8"],wall:["gadget"],mid:["phones"],till:"till"}],[/Vape/i,{fl:["raw","#6d7276"],wall:["cosmetic"],mid:["case"],till:"case"}],[/Anytime|Glam Fit|Kinofit|Terus Tumboh|Stealzone/i,{fl:["raw","#4b5055"],wall:["dumb","tread","mirrorw"],mid:["tread","bench","press"],till:"till"}],[/Pilates|Yoga|Barre/i,{fl:["wood","#d9b98c"],wall:["mirrorw"],mid:["mat"],rows:2.2,till:"till"}],[/Gymnastic/i,{fl:["raw","#3f6fa8"],wall:["crash"],mid:["beamg","crash","vault"]}],[/Fight|Hammerfist|Taekwondo|Self Defense|SheFights/i,{fl:["raw","#b13a34"],wall:["bag","mirrorw"],mid:["bag","mat"]}],[/Clean Pro/i,{fl:["ftile","#dfe9ee"],wall:["washer"],mid:["fold"]}],[/Dental|Pergigian/i,{fl:["ftile","#eef2f2"],wall:["wait","cabinet"],mid:["dent"],till:"till",back:"cabinet"}],[/Haemodialysis/i,{fl:["ftile","#e6eeee"],wall:["dialysis"],mid:["dialysis"],rows:2.6,till:"till"}],[/Clinic|Klinik|Medical|Healthcare|Avisena|Medlife|Laser/i,{fl:["ftile","#e9eff0"],wall:["wait","cabinet"],mid:["bed"],till:"till",back:"cabinet"}],[/Veterinary/i,{fl:["ftile","#e3ebe4"],wall:["cage","wait"],mid:["bed"],till:"till",back:"cabinet"}],[/Hair|Barba Bros|Cut|Barber|Salon|MPW Sanam/i,{fl:["wood","#cdb08a"],wall:["care"],mid:["wash","care"],till:"till"}],[/Beaut|Lash|Spa|Urut|Alchemy|Yang Li|Zen Den/i,{fl:["wood","#dcc3a2"],wall:["cosmetic","sofa"],mid:["bed"],till:"till"}],[/Pre School|Preschool|Child|QDees|QKids|Kidz|Kids|Garten|Kiddo|Little Master|Dino|Green Shoots|Discovery/i,{fl:["wood","#e2c79c"],wall:["cubby","board"],mid:["tiny","rug"]}],[/Music/i,{fl:["wood","#b98f62"],wall:["guitar"],mid:["piano","drum"],till:"till"}],[/Film|Picture|Shutter|Lawa|Next Studio|Bolt Studio|Fusion Studio/i,{fl:["raw","#b9bcbd"],wall:["cabinet"],mid:["shoot","desk"]}],[/Academy|Eduwis|English|Learning|Baihaqi|Studylab|Ebright|La Bright|Art\b|Training|Go Learn|Acumen/i,{fl:["ftile","#dfe6e6"],wall:["board","cabinet"],mid:["class"],rows:2}],[/Fashion|Emporium|Ilham|Luxury|Farahs|Gisomo|Antibodi|Pyjamas|Tackle Classic|2 Monsters|Ahorro|Embun|Sabrina|Glass Galore|AJ Wonderland/i,{fl:["wood","#dac6a6"],wall:["rail"],mid:["rail","dummy"],till:"till"}],[/Curtain/i,{fl:["wood","#cbb08a"],wall:["drape"],mid:["fold"],till:"till"}],[/Kuma Journals|Print Here|Candle|Balloon|OWL Baby|Lume|Bits and Blob/i,{fl:["wood","#e0cdae"],wall:["gifts"],mid:["gifttable"],till:"till"}],[/Money Changer/i,{till:"rates"}],[/Glassbox|Lounge|Tamarind Suites|Avenue/i,{fl:["wood","#b99a77"],wall:["sofa"],mid:["round","sofa2"]}]],so={food:{wall:["sofa","shelfy"],mid:["food","food","booth"],till:"till",back:"shelfy"},shop:{wall:["rack"],mid:["shop"]},care:{wall:["care"],mid:["care"]},gym:{wall:["mirrorw"],mid:["gym"]},class:{wall:["board","low"],mid:["class"]},desk:{wall:["cabinet","low"],mid:["pod","desk","desk","meet"],back:"cabinet"}},ro=(c,_)=>(ha.find(p=>p[0].test(c))||[0,so[_]])[1],bs={till:[1.15,.32],bar:[1.5,.36],cakes:[1.5,.4],belt:[1.4,.5],case:[.95,.34],rates:[.8,.3],books2:[1.15,.36],aisle:[1.2,.42],table:[.9,.5],long:[1.3,.85],booth:[.7,.95],round:[.75,.75],play:[1,1],pipe:[.95,.95],pc:[.75,.75],phones:[1.1,.45],mirror:[.4,.3],tread:[.45,.95],bench:[.7,.8],press:[.95,.75],mat:[.35,.95],crash:[1,.6],beamg:[1.6,.3],vault:[.6,.8],bag:[.35,.35],fold:[.95,.45],dent:[.75,1],dialysis:[.75,.85],bed:[.45,1],wash:[.45,.75],tiny:[.75,.75],rug:[1,.9],piano:[.8,.7],drum:[.8,.7],shoot:[1.2,1.2],class:[.6,.75],rail:[.8,.32],dummy:[.35,.35],gifttable:[.8,.5],sofa2:[1,1],pod:[1.3,1.25],meet:[1.2,1],produce:[1,.4],food:[1.2,.46],shop:[1,.38],care:[1,.5],gym:[.95,.65],desk:[.7,.8]},ml={care:[.7,.24],tread:[.45,.95],pc:[.75,.75],stall:[1.1,.7],washer:[1,.36],fridge:[1.08,.36],cage:[1,.34],dialysis:[.75,.85],booth:[.7,.95],bag:[.35,.35],crash:[1,.3],guitar:[1,.2],mirrorw:[1,.1],board:[1,.1],drape:[1,.16],produce:[1,.4],rail:[.8,.32]},ao=["#f3efe6","#efeeea","#e9e2d2","#e2e6e2","#f1e8dc"].map(A),mr=["#5f7a68","#a8553f","#38434c","#c79a55","#7d8f9c","#e4dccb","#8a6a50"].map(A),ua=A("#fff1cf"),gl=["#cfe08a","#b4cf7a","#dbe69c","#9fbd68"].map(A),oo={food:[["wood","#c79a6d"],["brick","#d8b8a6"],["ftile","#d9d4c8"],["wood","#8f6a4a"]],shop:[["ftile","#f0efea"],["raw","#d9d7d0"]],care:[["wood","#d8bd97"],["ftile","#efe9e2"]],gym:[["raw","#5a6064"],["wood","#c9a06a"]],class:[["wood","#dcc09a"],["ftile","#dfe8ea"]],desk:[["raw","#a7acaf"],["wood","#b99a77"],["ftile","#e4e4e0"]]},xl=t.levels.map(()=>[]),fa=t.levels.map(()=>[]),_l=c=>{let _=document.createElement("canvas");_.width=_.height=128;let p=_.getContext("2d");c(p,vs(91));let v=new ki(_);return v.colorSpace=ii,v.anisotropy=4,Yt(new _i({map:v}))},yl=_l((c,_)=>{c.fillStyle="#3a2c22",c.fillRect(0,0,128,128);for(let p=0;p<128;){let v=8+_()*11,E=96+_()*32,P=["#fff","#e9dcc8","#cfe0ea","#f0cfc6","#d6e6cf","#8d8d95","#f3e6b8","#c9b9dc"][_()*8|0];c.fillStyle=P,c.fillRect(p,128-E,v-1.2,E),c.fillStyle="#0004",c.fillRect(p+v*.3,128-E*.85,v*.3,E*.45),c.fillStyle="#0003",c.fillRect(p,128-E*.2,v-1.2,5),p+=v}}),I=_l((c,_)=>{c.fillStyle="#5a5a58",c.fillRect(0,0,128,128);for(let p=0;p<4;p++){let v=p*32,E=104+_()*22;c.fillStyle="#fff",c.fillRect(v+1,128-E,29,E),c.fillStyle=["#e8d9b8","#c9dcea","#f0d0c8","#d5e6cc"][p],c.fillRect(v+4,128-E*.72,23,E*.42),c.fillStyle="#0005",c.fillRect(v+7,128-E*.62,17,5),c.fillRect(v+7,128-E*.5,11,4)}}),st=new fi({toneMapped:!1});_t.dark=S(null),_t.inst=Yt(new _i);let Pt=[];if((n&&t.levels[4]?t.levels[4].flats.find(c=>c[0]===2):null)&&Qt.length){let c=[Qt.reduce((p,v)=>p+v.x,0)/Qt.length,Qt.reduce((p,v)=>p+v.z,0)/Qt.length],_=Qt.slice().sort((p,v)=>Math.atan2(p.z-c[1],p.x-c[0])-Math.atan2(v.z-c[1],v.x-c[0]));_.forEach((p,v)=>{let E=_[(v+1)%_.length];Pt.push([p.x,p.z,E.x,E.z,1.1]);let P=Math.hypot(p.x-c[0],p.z-c[1])||1;Pt.push([p.x,p.z,p.x+(p.x-c[0])/P*16,p.z+(p.z-c[1])/P*16,1])})}let St=(c,_,p)=>{let v=p[2]-p[0],E=p[3]-p[1],P=li(((c-p[0])*v+(_-p[1])*E)/(v*v+E*E||1),0,1);return Math.hypot(c-p[0]-v*P,_-p[1]-E*P)},Ae=(c,_,p)=>c===2&&(Pt.some(v=>St(_,p,v)<v[4]+.5)||Qt.some(v=>Math.hypot(v.x-_,v.z-p)<v.out+1.2)),He=[[262,542],[300,541],[336,532],[384,520],[428,520],[460,548],[520,556]].map(c=>[h(c[0]),u(c[1])]),Re=(c,_,p)=>He.some((v,E)=>E&&St(c,_,[...He[E-1],...v])<.7+p),Ne=n&&t.levels[2].flats.find(c=>c[0]===1);function en(c,_){let p=c("stone"),v=A("#cfc8b8"),E=(b,F)=>Ne&&Di(Ne[1],d(b),g(F));for(let b of Pt){let F=Math.hypot(b[2]-b[0],b[3]-b[1]),Q=(b[2]-b[0])/F,tt=(b[3]-b[1])/F,ht=b[4];for(let mt=0;mt<F;mt+=1){let Ct=b[0]+Q*(mt+.5),xt=b[1]+tt*(mt+.5);if(!E(Ct,xt))continue;let yt=[[mt,-ht],[mt+1.02,-ht],[mt+1.02,ht],[mt,ht]].map(ut=>[b[0]+Q*ut[0]-tt*ut[1],b[1]+tt*ut[0]+Q*ut[1]]);p.quad(...yt.map(ut=>[ut[0],_+.05,ut[1]]),[0,1,0],v,yt)}}for(let b of Qt)p.flat(Array.from({length:48},(F,Q)=>Q%2?b.z+Math.sin((Q>>1)*Math.PI/12)*(b.out+1.1):b.x+Math.cos((Q>>1)*Math.PI/12)*(b.out+1.1)),[],_+.05,!0,v);let P=new Ce,it=c("stone");for(let b=1;b<He.length;b++){let F=He[b-1],Q=He[b],tt=Math.hypot(Q[0]-F[0],Q[1]-F[1]),ht=[-(Q[1]-F[1])/tt,(Q[0]-F[0])/tt],mt=Ct=>[[F[0]-ht[0]*Ct,F[1]-ht[1]*Ct],[Q[0]-ht[0]*Ct,Q[1]-ht[1]*Ct],[Q[0]+ht[0]*Ct,Q[1]+ht[1]*Ct],[F[0]+ht[0]*Ct,F[1]+ht[1]*Ct]];it.quad(...mt(.95).map(Ct=>[Ct[0],_+.03,Ct[1]]),[0,1,0],A("#8f8a7c"),mt(.95)),P.quad(...mt(.62).map(Ct=>[Ct[0],_+.04,Ct[1]]),[0,1,0],Ve)}let K=P.mesh(new fr({color:"#4f7d80",roughness:.06,metalness:.5,envMap:Ft,envMapIntensity:1.2}),!1,!0);ve[2].add(K)}for(let c=0;c<x;c++){let _=ve[c],p=m[c],v=new Ce,E=new Ce,P=new Ce,it=[new Ce,new Ce,new Ce,new Ce],K=new Ce,b={},F=[],Q=new Ce,tt=new Ce,ht=new Ce,mt=new Ce,Ct=new Ce,xt=[],yt=o=>b[o]||(b[o]=new Ce);for(let o of Ke[c]){let[f,R]=me[o[2]]||me.walk,W=D(o[0]),z=o[1].map(D);yt(f).flat(W,z,p-.02*Ke[c].indexOf(o)*-1,!0,A(R)),v.flat(W,z,p-.28,!1,Ns);for(let L of[W,...z])for(let X=0;X<L.length;X+=2){let Z=(X+2)%L.length,ct=Math.hypot(L[Z]-L[X],L[Z+1]-L[X+1])||1;v.quad([L[X],p-.28,L[X+1]],[L[Z],p-.28,L[Z+1]],[L[Z],p,L[Z+1]],[L[X],p,L[X+1]],[(L[Z+1]-L[X+1])/ct,0,(L[X]-L[Z])/ct],Ns)}}if(n&&(t.levels[c].flats||[]).forEach((o,f)=>{if(o[0]===2||o[0]===0||o[0]===3&&c>2)return;let[R,W]=o[0]===1?me.grass:o[0]===3?me.park:me.walk;if(o[0]===1&&c!==2&&c!==4)return;let z=D(o[1]);n.courts&&/Pickle/.test(o[2])||yt(o[0]===1?"cover":R).flat(z,[],p+(c>2?.045:.015)+f*.004,!0,A(o[0]===1?"#d3dcb4":W))}),n&&c===2){en(yt,p);for(let[o,f,R]of Le)v.box(o,f,.2,.2,0,p,m[R]-.27,A("#23272a"))}if(n&&n.lanes){for(let[o,f,R]of n.lanes)if(o===c){let W=D(R);for(let z=2;z<W.length;z+=2){let L=W[z-2],X=W[z-1],Z=Math.hypot(W[z]-L,W[z+1]-X),ct=(W[z]-L)/Z,rt=(W[z+1]-X)/Z;for(let dt=0;dt<Z;dt+=1){let Kt=L+ct*(dt+.5),Dt=X+rt*(dt+.5),Bt=f/2;if([-Bt-.3,0,Bt+.3].some(Ut=>Lt(c,d(Kt-rt*Ut),g(Dt+ct*Ut))||!le(c,d(Kt-rt*Ut),g(Dt+ct*Ut))))continue;let Se=(Ut,At,Vt)=>{let Zt=L+ct*Ut,se=X+rt*Ut;return[Zt-rt*At,Vt,se+ct*At]},zt=(Ut,At,Vt,Zt,se,Wt,J)=>{let Tt=[Se(At,Zt,Wt),Se(Vt,Zt,Wt),Se(Vt,se,Wt),Se(At,se,Wt)];yt(Ut).quad(...Tt,[0,1,0],J,Tt.map($t=>[$t[0],$t[2]]))};zt("road",dt,Math.min(Z,dt+1.05),-Bt,Bt,p+.05,A("#8a8d90"));for(let Ut of[-1,1])zt("plain",dt,Math.min(Z,dt+1.05),Ut*Bt-.06,Ut*Bt+.06,p+.06,A("#e9d38a"));dt%5<2&&zt("plain",dt,dt+1,-.06,.06,p+.06,Ve)}}}}if(n)for(let o of Ke[c])for(let f of c>1?[o[0],...o[1]]:o[1])for(let R=0;R<f.length;R+=2){let W=(R+2)%f.length,z=h(f[R]),L=u(f[R+1]),X=h(f[W])-z,Z=u(f[W+1])-L,ct=Math.hypot(X,Z);if(ct<.3)continue;let rt=Math.max(1,Math.round(ct/2)),dt=Math.atan2(Z,X),Kt=0,Dt=0;for(let Bt=0;Bt<rt;Bt++){let Se=Bt/rt,zt=(Bt+1)/rt,Ut=(Se+zt)/2,At=z+X*Ut,Vt=L+Z*Ut,Zt=[1,-1].map(ee=>[At+Z/ct*.45*ee,Vt-X/ct*.45*ee]),se=Zt.map(ee=>le(c,d(ee[0]),g(ee[1])));if(Zt.some(ee=>Lt(c,d(ee[0]),g(ee[1])))||se[0]&&se[1]||Te.some(ee=>(ee.f===c||ee.t===c)&&(Math.hypot(ee.lo[0]-At,ee.lo[1]-Vt)<2.2&&ee.f===c||Math.hypot(ee.hi[0]-At,ee.hi[1]-Vt)<2.2&&ee.t===c)))continue;let Wt=[z+X*Se,L+Z*Se],J=[z+X*zt,L+Z*zt],Tt=[Z/ct,0,-X/ct],$t=se[0]?-1:1;if(v.box(At,Vt,ct/rt+.02,.16,dt,p-.02,p+.2,Ns),Q.quad([Wt[0],p+.22,Wt[1]],[J[0],p+.22,J[1]],[J[0],p+1.08,J[1]],[Wt[0],p+1.08,Wt[1]],Tt,Ve),v.box(At,Vt,ct/rt+.02,.06,dt,p+1.08,p+1.14,Vi),v.box(Wt[0],Wt[1],.06,.06,dt,p+.2,p+1.1,Vi),ze[c].push([Wt[0],Wt[1],J[0],J[1]]),c>2){Dt=Dt*.7+un()*.45;let ee=c===6?2.2:2.7;if(Dt>.42&&!ue(c-1,At,Vt,.4)&&!ue(c,At,Vt,.4)&&![1.3,.7].some(Xe=>Lt(c-1,d(At+Tt[0]*$t*Xe),g(Vt+Tt[2]*$t*Xe)))){let Xe=Math.min(ee,.7+Dt*2.3),je=.13*$t,Ye=un()*4,Ie=gl[un()*4|0];tt.quad([Wt[0]+Tt[0]*je,p+.3-Xe,Wt[1]+Tt[2]*je],[J[0]+Tt[0]*je,p+.3-Xe,J[1]+Tt[2]*je],[J[0]+Tt[0]*je,p+.3,J[1]+Tt[2]*je],[Wt[0]+Tt[0]*je,p+.3,Wt[1]+Tt[2]*je],Tt,Ie,[[Ye,.02],[Ye+.9,.02],[Ye+.9,1],[Ye,1]])}}let re=At-Tt[0]*$t*.62,ye=Vt-Tt[2]*$t*.62;if(Kt++%4===1){let ee=Ue(c,d(At),g(Vt))||Ue(c,d(re),g(ye));if(ee&&Be(c,At-Tt[0]*$t*.45,Vt-Tt[2]*$t*.45,.25)){let Xe=At-Tt[0]*$t*.45,je=Vt-Tt[2]*$t*.45;v.box(Xe,je,.5,.5,dt,p,ee-.28,A("#dbd9d3")),Rt[c].push([Xe,je,.5]),Nt[c].push([Xe,je,.34])}}else if(c>1&&un()<.2&&Be(c,At-Tt[0]*$t*1.7,Vt-Tt[2]*$t*1.7,.55)&&Be(c,re,ye,.34)&&Be(c,re+X/ct*.7,ye+Z/ct*.7,.3)&&Be(c,re-X/ct*.7,ye-Z/ct*.7,.3)){v.box(re,ye,1.5,.5,dt,p,p+.52,A("#c4c3be"));for(let ee of[-.45,0,.45])xt.push([re+X/ct*ee,p+.72+un()*.1,ye+Z/ct*ee,.42+un()*.16]);Rt[c].push([re,ye,.9]);for(let ee of[-.45,.45])Nt[c].push([re+X/ct*ee,ye+Z/ct*ee,.34])}}}for(let o of Pe[c]){if(o.pav)continue;let f=D(o.p),R=f.length/2,W=Ue(c,o.x,o.y),z=n&&!W?[...n.roofs.map(J=>[[J[0][0],J[0][1],J[0][2],J[0][3],J[0][6],J[0][7],J[0][4],J[0][5]].flat(),J[1]]),...n.caps.filter(J=>J[0]).map(J=>[J[0],J[1]])].find(J=>Di(J[0].length===4?J[0].flat():J[0],o.x,o.y)):null,L=o.kiosk?2.9:(W?W-p:z&&z[1]>p?z[1]-p:3.7)-.3,X=Ms[o.i%4],Z=er(o.r[0]||""),ct=Dn(o.r[0]||o.r[7]||"x"),rt=!o.r[0],dt=rt?A("#b9b7b1"):ao[ct%ao.length],Kt=rt?dt:mr[(ct>>>3)%mr.length],Dt=[],Bt=[];for(let J=0;J<R;J++){let Tt=J*2,$t=(J+1)%R*2,re=f[$t]-f[Tt],ye=f[$t+1]-f[Tt+1],ee=Math.hypot(re,ye)||1;Dt.push([ye/ee,-re/ee]),Bt.push(ee)}let Se=[];for(let J=0;J<R;J++){let Tt=Dt[(J+R-1)%R],$t=Dt[J],re=Math.max(.35,1+Tt[0]*$t[0]+Tt[1]*$t[1]);Se.push(f[J*2]-(Tt[0]+$t[0])/re*.09,f[J*2+1]-(Tt[1]+$t[1])/re*.09)}let zt=Bt.map((J,Tt)=>{if(J<1.3)return 0;let $t=Tt*2,re=(Tt+1)%R*2,ye=0,ee=0;for(let Xe of[.2,.5,.8]){let je=d(f[$t]+(f[re]-f[$t])*Xe+Dt[Tt][0]*.7),Ye=g(f[$t+1]+(f[re+1]-f[$t+1])*Xe+Dt[Tt][1]*.7);Lt(c,je,Ye)||(ye++,(c===0||le(c,je,Ye))&&ee++)}return ye<2?0:ee>1?2:1}),Ut=-1;{let J=Math.max(0,...Bt.filter(($t,re)=>zt[re]===2)),Tt=$t=>Math.hypot((f[$t*2]+f[($t+1)%R*2])/2-te[0],(f[$t*2+1]+f[($t+1)%R*2+1])/2-te[1]);zt.forEach(($t,re)=>{$t===2&&Bt[re]>=Math.min(4,J*.6)&&(Ut<0||Tt(re)<Tt(Ut))&&(Ut=re)})}o.door=Ut,o.h=L;{let J=ro(o.r[0]||"",Z),[Tt,$t]=rt?["raw","#aeaca6"]:J.fl||oo[Z][ct%oo[Z].length];yt(Tt).flat(Se,[],p+.05,!0,A($t))}(!W||o.kiosk)&&K.flat(f,[],p+L+.28,!0,o.kiosk?Vi:A("#c4c3bd")),K.flat(f,[],p+L,!1,Ms[0]);for(let J=0;J<R;J++){let Tt=J*2,$t=(J+1)%R*2,re=[f[Tt],f[Tt+1]],ye=[f[$t],f[$t+1]],ee=[Se[Tt],Se[Tt+1]],Xe=[Se[$t],Se[$t+1]],je=[Dt[J][0],0,Dt[J][1]],Ye=[-je[0],0,-je[2]],Ie=Bt[J],rn=zt[J],bn=(Je,on,we)=>[Je[0]+(on[0]-Je[0])*we,Je[1]+(on[1]-Je[1])*we],zn=(Je,on,we,he,Fe,dn,Rn)=>{let qn=bn(re,ye,Je),Un=bn(re,ye,on),si=bn(ee,Xe,Je),Mi=bn(ee,Xe,on);Rn&&v.quad([qn[0],we,qn[1]],[Un[0],we,Un[1]],[Un[0],he,Un[1]],[qn[0],he,qn[1]],je,Fe),ht.quad([si[0],we,si[1]],[Mi[0],we,Mi[1]],[Mi[0],he,Mi[1]],[si[0],he,si[1]],Ye,dn),v.quad([qn[0],he,qn[1]],[Un[0],he,Un[1]],[Mi[0],he,Mi[1]],[si[0],he,si[1]],[0,1,0],Fe,[qn,Un,Mi,si])},pi=(Je,on)=>{let we=bn(re,ye,Je),he=bn(re,ye,on);ze[c].push([we[0],we[1],he[0],he[1]])};if(!rn){zn(0,1,p,p+L,X,J%2?dt:Kt,!1),pi(0,1);continue}let nn=p+(rn===2?Math.min(2.7,L*.8):L-.55),Ze=p+(rn===2?.12:.95),Wn=Math.min(.12,.3/Ie),ui=J===Ut?[.5-Math.min(.3,.75/Ie),.5+Math.min(.3,.75/Ie)]:null;zn(0,Wn,p,nn,X,dt,!0),zn(1-Wn,1,p,nn,X,dt,!0);let Ei=Math.min(p+L,nn+1.05);zn(0,1,nn,Ei,rn===2&&o.r[0]?Vi:X,dt,!0),p+L+(W?0:.28)>Ei&&zn(0,1,Ei,p+L+(W?0:.28),X,dt,!0);let Hi=(Je,on)=>{zn(Je,on,p,Ze,rn===2?Vi:X,dt,!0);let we=bn(re,ye,Je),he=bn(re,ye,on);E.quad([we[0],Ze,we[1]],[he[0],Ze,he[1]],[he[0],nn,he[1]],[we[0],nn,we[1]],je,Ve);let Fe=Math.max(1,Math.round((on-Je)*Ie/1.6));for(let dn=0;dn<=Fe;dn++){let Rn=bn(we,he,dn/Fe);v.box(Rn[0],Rn[1],.06,.1,Math.atan2(ye[1]-re[1],ye[0]-re[0]),Ze,nn,Vi)}pi(Je,on)};if(ui?(Hi(Wn,ui[0]),Hi(ui[1],1-Wn),pi(0,Wn),pi(1-Wn,1)):(Hi(Wn,1-Wn),pi(0,1)),o.r[0]&&rn===2&&(J===Ut||Ie>3.5)){let Je=Math.max(.4,Math.min(.85,p+L-nn-.08)),on=Math.min(Ie*.92,Je*5.3),we=on/5.3,he=bn(re,ye,.5),Fe=(ye[0]-re[0])/Ie*on/2,dn=(ye[1]-re[1])/Ie*on/2,Rn=je[0]*.08,qn=je[2]*.08,Un=Math.min(nn+.06,p+L-we);P.quad([he[0]+Fe+Rn,Un,he[1]+dn+qn],[he[0]-Fe+Rn,Un,he[1]-dn+qn],[he[0]-Fe+Rn,Un+we,he[1]-dn+qn],[he[0]+Fe+Rn,Un+we,he[1]+dn+qn],je,Ve,An(Pn.get(o.r[0]))),v.box(he[0]+je[0]*.035,he[1]+je[2]*.035,on+.08,.07,Math.atan2(ye[1]-re[1],ye[0]-re[0]),Un-.04,Un+we+.04,Vi),Ct.box(he[0]+je[0]*.2,he[1]+je[2]*.2,on*.9,.05,Math.atan2(ye[1]-re[1],ye[0]-re[0]),Un+we+.06,Un+we+.1,ua)}}let At=(o.bb[2]-o.bb[0])*s,Vt=(o.bb[3]-o.bb[1])*s,Zt=Se.map((J,Tt)=>Tt%2?g(J):d(J)),se=(J,Tt,$t,re,ye)=>{let ee=Math.cos($t),Xe=Math.sin($t);return[[-1,-1],[1,-1],[1,1],[-1,1],[0,1],[0,-1],[1,0],[-1,0]].every(je=>Di(Zt,d(J+je[0]*re*ee-je[1]*ye*Xe),g(Tt+je[0]*re*Xe+je[1]*ye*ee)))},Wt=ro(o.r[0]||"",Z);if(o.r[0]){let J=Ut>=0?[(f[Ut*2]+f[(Ut+1)%R*2])/2,(f[Ut*2+1]+f[(Ut+1)%R*2+1])/2,Dt[Ut][0],Dt[Ut][1]]:[h(o.x),u(o.y),0,1],Tt=Math.atan2(J[2],-J[3]),$t=[[J[0],J[1],1.5],[J[0]-J[2]*1.5,J[1]-J[3]*1.5,.9]],re=[],ye=Nt[c].length,ee=(Je,on,we,he,Fe,dn,Rn,qn)=>{let Un=Math.hypot(Fe,dn);if(!se(on,we,he,Fe+.12,dn+.12)||ue(c,on,we,Math.max(Fe,dn)))return!1;if(qn){let Si=Math.cos(he),Vr=Math.sin(he);for(let Hr of $t){let Zi=Hr[0]-on,yr=Hr[1]-we,ir=Math.max(0,Math.abs(Zi*Si+yr*Vr)-Fe),_a=Math.max(0,Math.abs(-Zi*Vr+yr*Si)-dn);if(Math.hypot(ir,_a)<Hr[2]+.55)return!1}re.push([on,we,Un])}else{if($t.some(Si=>Math.hypot(Si[0]-on,Si[1]-we)<Si[2]+Un*.92)||re.some(Si=>Math.hypot(Si[0]-on,Si[1]-we)<Si[2]+Un*.92))return!1;$t.push([on,we,Un])}F.push([Je,on,p+.05,we,he,Rn??un(),o.i]);let si=Math.cos(he),Mi=Math.sin(he),ks=Math.max(1,Math.round(Fe/dn));for(let Si=0;Si<ks;Si++){let Vr=ks===1?0:-Fe+dn+(Fe-dn)*2*Si/(ks-1);Nt[c].push([on+Vr*si,we+Vr*Mi,Math.min(dn,Fe)*.95])}return!0},Xe=.3,je=Math.ceil(At/Xe),Ye=Math.ceil(Vt/Xe),Ie=h(o.bb[0]),rn=u(o.bb[1]),bn=null,zn=-1,pi=()=>{if(!bn){bn=new Uint8Array(je*Ye);let Fe=9;for(let dn=0;dn<je*Ye;dn++){let Rn=Ie+(dn%je+.5)*Xe,qn=rn+((dn/je|0)+.5)*Xe;if(!se(Rn,qn,0,.24,.24))continue;bn[dn]=1;let Un=Math.hypot(Rn-J[0]+J[2]*.6,qn-J[1]+J[3]*.6);Un<Fe&&(Fe=Un,zn=dn)}}if(zn<0)return!0;let Je=bn.slice();for(let Fe=ye;Fe<Nt[c].length;Fe++){let[dn,Rn,qn]=Nt[c][Fe],Un=qn+.34;for(let si=Math.max(0,Math.floor((dn-Un-Ie)/Xe));si<=Math.min(je-1,(dn+Un-Ie)/Xe);si++)for(let Mi=Math.max(0,Math.floor((Rn-Un-rn)/Xe));Mi<=Math.min(Ye-1,(Rn+Un-rn)/Xe);Mi++)Math.hypot(Ie+(si+.5)*Xe-dn,rn+(Mi+.5)*Xe-Rn)<Un&&(Je[Mi*je+si]=0)}if(!Je[zn])return!1;let on=0;for(let Fe of Je)on+=Fe;let we=[zn];Je[zn]=0;let he=1;for(;we.length;){let Fe=we.pop(),dn=Fe%je;for(let Rn of[dn?Fe-1:-1,dn<je-1?Fe+1:-1,Fe-je,Fe+je])Je[Rn]&&(Je[Rn]=0,he++,we.push(Rn))}return he>on*.93},nn=(...Je)=>{let on=[F.length,Nt[c].length,$t.length,re.length];return ee(...Je)?Ut>=0&&At*Vt<320&&!pi()?(F.length=on[0],Nt[c].length=on[1],$t.length=on[2],re.length=on[3],!1):!0:!1},Ze=Wt.till||"till",Wn=Je=>{if(Wt.mid&&!Wt.till&&!Wt.back&&ha.some(we=>we[1]===Wt))return!0;let on=Wt.back||"rack";return nn(on,J[0]-J[2]*Je,J[1]-J[3]*Je,Tt+Math.PI,1.15,on==="fridge"?.36:.2)?(nn(Ze,J[0]-J[2]*(Je-1.42),J[1]-J[3]*(Je-1.42),Tt,...bs[Ze]),!0):!1};if(o.kiosk)nn(Ze==="rates"?"rates":"till",h(o.x),u(o.y),Tt,.8,.3);else{let Je=0;for(;Je<24&&Di(Zt,d(J[0]-J[2]*(Je+.5)),g(J[1]-J[3]*(Je+.5)));)Je+=.25;for(let we of[Je-.45]){if(!(we>Je-1&&zt.some((he,Fe)=>he&&Math.abs((J[0]-J[2]*Je-f[Fe*2])*Dt[Fe][0]+(J[1]-J[3]*Je-f[Fe*2+1])*Dt[Fe][1])<.5))&&Wn(we))break;{let he=!1;for(let Fe of[.75,.6,.45])he||(he=nn(Ze,J[0]-J[2]*Je*Fe,J[1]-J[3]*Je*Fe,Tt,...bs[Ze]));for(let Fe of[.85,.7,.5,.3])for(let dn of[0,-1.4,1.4,-2.4,2.4])for(let Rn of[Ze,"till"])for(let qn of[Tt,Tt+Math.PI/2,Tt-Math.PI/2])he||(he=nn(Rn,J[0]-J[2]*Je*Fe-J[3]*dn,J[1]-J[3]*Je*Fe+J[2]*dn,qn,...bs[Rn]))}}let on=At*Vt>260;if(on&&Wt.rows)for(let we of[-6,-3.2,3.2,6,8.8])nn(Ze,J[0]-J[2]*3.6-J[3]*we,J[1]-J[3]*3.6+J[2]*we,Tt+(Ze==="belt"?Math.PI/2:0),...bs[Ze]);if(Wt.door)for(let we of[-2.7,2.7])for(let he of[2.4,3.7])nn(Wt.door,J[0]-J[2]*he-J[3]*we,J[1]-J[3]*he+J[2]*we,Tt+Math.PI,1,.4);for(let we=0;we<R;we++)if(!zt[we])for(let he=1.2;he<Bt[we]-1.1;he+=2.3){if(un()<(Z==="desk"&&Wt===so.desk?.3:.06))continue;let Fe=Wt.wall[(he/2.3+we+ct|0)%Wt.wall.length],[dn,Rn]=ml[Fe]||[1,.24],qn=we*2,Un=(we+1)%R*2,si=he/Bt[we],Mi=f[qn]+(f[Un]-f[qn])*si-Dt[we][0]*(Rn+.24),ks=f[qn+1]+(f[Un+1]-f[qn+1])*si-Dt[we][1]*(Rn+.24),Si=Math.atan2(-Dt[we][1],-Dt[we][0])-Math.PI/2;nn(Fe,Mi,ks,Si,dn,Rn)}if(Wt.rows){let we=Math.cos(Tt),he=Math.sin(Tt),Fe=Math.hypot(At,Vt)/2,dn=(h(o.bb[0])+h(o.bb[2]))/2,Rn=(u(o.bb[1])+u(o.bb[3]))/2,qn=on?3:2,Un=0;for(let si=-Math.ceil(Fe/Wt.rows)*Wt.rows,Mi=0;si<Fe;si+=Wt.rows,Mi++){let ks=Wt.mid[Mi%Wt.mid.length],[Si,Vr]=bs[ks],Hr=Si*2+(ks==="aisle"||ks==="books2"?.04:.75);for(let Zi=-Fe,yr=0;Zi<Fe;Zi+=Hr,yr++){if(yr%(qn+1)===qn&&Hr<Si*2+.5){if(Zi-=Hr-1.7,Wt.bays){let ir=dn+(Zi+.9)*we-si*he,_a=Rn+(Zi+.9)*he+si*we;Mi%3===1&&se(ir,_a,Tt,.5,.5)&&$t.every(tu=>Math.hypot(tu[0]-ir,tu[1]-_a)>tu[2]+.9)&&(F.push(["pillar",ir,p+.05,_a,Tt,un(),o.i,L]),Nt[c].push([ir,_a,.4]))}continue}Un<420&&nn(ks,dn+Zi*we-si*he,Rn+Zi*he+si*we,Tt,Si,Vr,null,1)&&Un++}if(Wt.bays&&Mi%2)for(let Zi=-Fe;Zi<Fe;Zi+=2.6){let yr=dn+Zi*we-(si+Wt.rows/2)*he,ir=Rn+Zi*he+(si+Wt.rows/2)*we;se(yr,ir,Tt,1.3,.1)&&F.push(["bay",yr,p+.05,ir,Tt,un(),o.i])}}}else for(let we=0,he=0,Fe=Math.min(on?44:16,At*Vt/7);we<Fe*9&&he<Fe;we++){let dn=Wt.mid[he%Wt.mid.length],Rn=bs[dn],qn=h(o.bb[0])+un()*At,Un=u(o.bb[1])+un()*Vt;nn(dn,qn,Un,Tt+(Z==="food"&&un()<.5?Math.PI/2:0),Rn[0],Rn[1])&&he++}if(Z==="food"&&Ut>=0&&c>1)for(let we of[-2.6,2.6]){let he=J[0]+J[2]*2.3-J[3]*we,Fe=J[1]+J[3]*2.3+J[2]*we;Be(c,he,Fe,1.25)&&!Ae(c,he,Fe)&&(F.push(["food",he,p+.02,Fe,Tt,un(),-1],...Ue(c,d(he),g(Fe))?[]:[["shade",he,p,Fe,0,un(),-1]]),Rt[c].push([he,Fe,1.5]),Nt[c].push([he,Fe,.5],[he+Math.cos(Tt)*.8,Fe+Math.sin(Tt)*.8,.3],[he-Math.cos(Tt)*.8,Fe-Math.sin(Tt)*.8,.3]))}}let ui=Math.cos(Tt),Ei=Math.sin(Tt),Hi=p+L-.03;for(let Je=-40;Je<=40;Je+=3)for(let on=-40;on<=40;on+=3){let we=h(o.x)+Je*ui-on*Ei,he=u(o.y)+Je*Ei+on*ui;we<h(o.bb[0])||we>h(o.bb[2])||he<u(o.bb[1])||he>u(o.bb[3])||!se(we,he,Tt+Math.PI/2,.8,.25)||mt.box(we,he,1.3,.13,Tt+Math.PI/2,Hi-.05,Hi,ua)}}if(o.r[0]){let J=At>=Vt*.9,Tt=J?At:Vt,$t=J?Vt:At,re=Math.min(Tt*.94,$t*.62*5.3),ye=re/5.3,ee=h(o.x),Xe=u(o.y),je=p+L+.2,Ye=J?[[-re/2,ye/2],[re/2,ye/2],[re/2,-ye/2],[-re/2,-ye/2]]:[[ye/2,re/2],[ye/2,-re/2],[-ye/2,-re/2],[-ye/2,re/2]],Ie=An(Pn.get(o.r[0])),rn=Ye.map(bn=>[ee+bn[0],je,Xe+bn[1]]);it[J?0:2].quad(...rn,[0,1,0],Ve,Ie),it[J?1:3].quad(...rn,[0,1,0],Ve,[Ie[2],Ie[3],Ie[0],Ie[1]])}}if(n&&c<2){let o=D(Ke[c][0][0]);for(let f=0;f<o.length;f+=2){let R=(f+2)%o.length,W=Math.hypot(o[R]-o[f],o[R+1]-o[f+1]),z=Math.max(1,Math.round(W/3)),L=[(o[R+1]-o[f+1])/W,0,(o[f]-o[R])/W];for(let X=0;X<z;X++){let Z=Dt=>[o[f]+(o[R]-o[f])*Dt-0,o[f+1]+(o[R+1]-o[f+1])*Dt],ct=Z(X/z),rt=Z((X+1)/z),dt=Z((X+.5)/z);if(n.city&&c===0&&[[965,815],[100,740],[560,1520]].some(Dt=>Math.hypot(dt[0]-h(Dt[0]),dt[1]-u(Dt[1]))<4.5)||[-1.5,1.5].some(Dt=>Lt(c,d(dt[0]+L[0]*Dt),g(dt[1]+L[2]*Dt))))continue;let Kt=Math.atan2(rt[1]-ct[1],rt[0]-ct[0]);v.box(dt[0],dt[1],W/z,.2,Kt,p,p+1.1,Ns),v.box(ct[0],ct[1],.5,.5,Kt,p,m[c+1]-.28,Ns);for(let Dt=0;Dt<5;Dt++)v.box(dt[0],dt[1],W/z,.06,Kt,p+1.5+Dt*.52,p+1.62+Dt*.52,A("#a08a6c"));ze[c].push([ct[0],ct[1],rt[0],rt[1]])}}}if(n){let o=D(Ke[c].map(ct=>ct[0]).flat()),f=o.filter((ct,rt)=>!(rt%2)),R=o.filter((ct,rt)=>rt%2),W=Math.min(...f),z=Math.max(...f),L=Math.min(...R),X=Math.max(...R),Z=c<2?8:5.2;for(let ct=W+4;ct<z;ct+=Z)for(let rt=L+4;rt<X;rt+=Z){let dt=Ue(c,d(ct),g(rt));if(!dt||Lt(c,d(ct),g(rt))||!le(c,d(ct),g(rt)))continue;c<2&&Be(c,ct,rt,.8)&&(v.box(ct,rt,.62,.62,0,p,dt-.28,A("#cfcdc7")),v.box(ct,rt,.66,.66,0,p+.1,p+1.2,A("#d9b23c")),Rt[c].push([ct,rt,.7]),Nt[c].push([ct,rt,.44]));let Kt=ct+(c<2?Z/2:0);Ue(c,d(Kt),g(rt))===dt&&!Lt(c,d(Kt),g(rt))&&!ue(c,Kt,rt,.8)&&mn(Kt,rt,.8).every(Dt=>Ue(c,d(Dt[0]),g(Dt[1]))===dt&&!Lt(c,d(Dt[0]),g(Dt[1])))&&(Ct.box(Kt,rt,1.3,.14,c<2?Math.PI/2:0,dt-.36,dt-.29,ua),xl[c].push([Kt,rt]))}}for(let o of t.levels[c].pins){let f=o[3]||"",R=h(o[1]),W=u(o[2]);if(!(o[0]==="lift"&&n)){if(o[0]==="lift"){let z=Math.max(2.9,(m[c+1]||w)-p-.3);v.box(R,W,2.3,2.3,0,p,p+z,A("#8f979b"));for(let L of[-1,1])for(let X of[-.42,.42])v.box(R+X,W+L*1.17,.8,.05,0,p+.02,p+2.2,A("#cfd6d9"));ze[c].push([R-1.15,W-1.15,R+1.15,W-1.15],[R+1.15,W-1.15,R+1.15,W+1.15],[R+1.15,W+1.15,R-1.15,W+1.15],[R-1.15,W+1.15,R-1.15,W-1.15])}else if(!/escal|travel/i.test(f)){v.box(R,W,.08,.08,0,p,p+2.3,Vi);let z=A(o[0]==="exit"?"#0f8a5f":o[0]==="wc"?"#1f6fd1":"#2b6f8f");if(v.box(R,W,.8,.06,0,p+2.2,p+2.9,z),v.box(R,W,.06,.8,0,p+2.2,p+2.9,z),o[0]==="stairs")for(let L=0;L<7;L++)v.box(R+1+L*.32,W,.32,1.5,0,p,p+.18*(L+1),Ns)}}}for(let o of vn.filter(f=>f.l===c)){let f=(Ue(c,d(o.x),g(o.z))||p+3.4)-.28,R=A("#3f464a"),W=A("#c3cacd"),z=A("#dcdad4");for(let Z of[-1,1]){v.box(o.x+Z*.95,o.z,.4,2.3,0,p,f,z),ht.box(o.x+Z*.742,o.z,.02,2.2,0,p+.06,p+2.15,A("#a9b2b6"));let ct=o.z+Z*1.155;for(let rt of[-.79,.79])ht.box(o.x+rt,ct,.1,.06,0,p,p+2.2,W);ht.box(o.x,ct,1.68,.06,0,p+2.15,p+2.26,W),ht.box(o.x+.98,ct+Z*.01,.16,.04,0,p+.95,p+1.35,R),mt.box(o.x+.98,ct+Z*.035,.07,.012,0,p+1.18,p+1.25,A("#ffcf7a")),mt.box(o.x+.98,ct+Z*.035,.07,.012,0,p+1.05,p+1.12,A("#ffcf7a")),kt(c,["lift","Lift","Level "+t.levels[c].name],o.x,p+2.3,o.z+Z*1.2,1.7,Z>0?0:Math.PI),ie.push([c,o.x,p+.04,o.z+Z*1.13,Z,"l"+o.id,[o.x-.745,o.z+Z*1.13,o.x+.745,o.z+Z*1.13]]),Ot.push({k:"lift",id:"l"+o.id,l:c,x:o.x,z:o.z+Z*1.75,cx:o.x,cz:o.z,side:Z,name:"Lift"})}for(let Z of[-1,1])v.box(o.x,o.z+Z*1.09,1.52,.12,0,p+2.18,f,z);let L=1.15,X=.745;for(let Z of[-1,1])ze[c].push([o.x+Z*L,o.z-L,o.x+Z*L,o.z+L],[o.x+Z*X,o.z-L,o.x+Z*X,o.z+L],[o.x+Z*X,o.z-L,o.x+Z*L,o.z-L],[o.x+Z*X,o.z+L,o.x+Z*L,o.z+L])}{let o=tt.mesh(_t.vine,!0,!0);o&&_.add(o);let f=Q.mesh(_t.net,!1,!1);f&&(f.renderOrder=2,_.add(f));let R=ht.mesh(j(_t.plain,c),!1,!0);R&&_.add(R);let W=mt.mesh(_t.glow,!1,!1);W&&_.lid.add(W);let z=Ct.mesh(_t.glow,!1,!1);z&&_.lid.add(z)}fa[c].push(...xt),_.add(...[v.mesh(j(_t.wall,c)),...Object.entries(b).map(([o,f])=>f.mesh(j(_t[o],c),!1)),P.mesh(at,!1,!1)].filter(Boolean));let ut=E.mesh(_t.glass,!1,!1);ut&&(ut.renderOrder=3,_.add(ut));let Gt=K.mesh(_t.wall);Gt&&_.lid.add(Gt),it.forEach((o,f)=>{let R=o.mesh(di,!1,!1);R&&(R.renderOrder=4,R.way=f,Jn.push(R),_.tags.add(R))});let Ee=[],T=(o,f,R,W,z,L,X,Z)=>{let ct=Math.cos(o[4]),rt=Math.sin(o[4]);Ee.push([o[1]+f*ct-W*rt,o[2]+R+L/2,o[3]+f*rt+W*ct,o[4],z,L,X,Z])},Jt=(o,f)=>f[o[5]*f.length|0],qt=["#8a5a35","#b98a5b","#6b4a33"],pe=[],xe=[],De=[],ne=(...o)=>{T(...o),pe.push(Ee.pop())},Mn=["#c46a60","#e2bd74","#6f9dc0","#86ae84","#f1eadd","#97829f","#56636a","#dda9ba","#dd9a68","#d9d5cb","#8fb7b4","#b98f6f"],et=(o,f)=>Mn[(o[5]*9973+f*7+(f*f>>2)|0)%12],$=M?4:5,N=(o,f,R,W,z,L,X)=>{let Z=/^book/.test(o[0])?xe:De;for(let ct=0;ct<R;ct++)T(o,-f/2+(ct+.5)*f/R,W,L,f/R*.9,z*(.7+(o[5]*97+ct*5)%1*.3),X,et(o,ct+(W*7|0))),Z.push(Ee.pop())},Y=(o,f,R,W,z)=>{T(o,f,.4,R,.44,.06,.44,W);for(let L of[-.17,.17])T(o,f+L,0,R,.035,.4,.36,"#4a4440");z&&T(o,f+(z===1?.2:z===2?-.2:0),.46,R+(z===3?.2:z===4?-.2:0),z<3?.05:.44,.45,z<3?.44:.05,W)},V={books(o){T(o,0,0,-.16,2.2,2.7,.05,"#5d4330");for(let f of[-1.08,1.08])T(o,f,0,0,.05,2.7,.34,"#6f5138");for(let f=0;f<7;f++)T(o,0,.06+f*.38,0,2.15,.03,.32,"#7d5c40"),N(o,2.08,$+1,.09+f*.38,.29,.02,.22)},books2(o){T(o,0,0,0,2.3,.1,.7,"#4a3627"),T(o,0,.1,0,2.3,1.5,.04,"#5d4330");for(let f of[-1.13,1.13])T(o,f,0,0,.05,1.62,.7,"#6f5138");for(let f=0;f<4;f++){T(o,0,.1+f*.38,0,2.24,.03,.66,"#7d5c40");for(let R of[-.18,.18])N([...o.slice(0,5),(o[5]+R+1)%1],2.16,$,.13+f*.38,.28,R,.24)}},aisle(o){T(o,0,0,0,2.4,.14,.8,"#dcdcd8"),T(o,0,.14,0,2.4,1.55,.05,"#e8e8e4");for(let f=0;f<4;f++){T(o,0,.14+f*.4,0,2.4,.03,.76,"#c9ccce");for(let R of[-.2,.2])N([...o.slice(0,5),(o[5]+R+1)%1],2.34,$,.17+f*.4,.3,R,.3)}},aisle1(o){T(o,0,0,-.18,2.2,2.3,.05,"#e8e8e4");for(let f=0;f<5;f++)T(o,0,.1+f*.45,0,2.2,.03,.36,"#c9ccce"),N(o,2.14,$,.13+f*.45,.34,.02,.28)},cosmetic(o){T(o,0,0,-.16,2.2,2.3,.05,"#f7f7f5"),ne(o,0,2.15,0,2.2,.14,.3,"#fff4dc");for(let f=0;f<5;f++){T(o,0,.1+f*.42,0,2.2,.03,.32,"#e3e6e6");for(let R=0;R<$+2;R++)T(o,-.95+R*1.9/($+1),.13+f*.42,.02,.15,.16+(R*3+f)%3*.05,.16,["#ffffff","#d98aa8","#7fc0c4","#e9d9a8","#8f7ab8","#f0b7a0"][(R+f*2+(o[5]*6|0))%6])}},fridge(o){T(o,0,0,-.05,2.16,2.2,.6,"#3c4448"),ne(o,0,.22,.252,2.04,1.85,.02,"#d9ecf2");for(let f=0;f<4;f++){T(o,0,.24+f*.46,.27,2.04,.03,.05,"#9fb0b6");for(let R=0;R<$+3;R++)T(o,-.92+R*1.84/($+2),.27+f*.46,.285,.13,.28,.05,et(o,R+f*4))}for(let f of[-1.02,-.34,.34,1.02])T(o,f,.2,.33,.04,1.88,.04,"#22282b")},produce(o){T(o,0,0,0,2,.62,.78,"#7a5a3c");for(let f=0;f<4;f++){T(o,-.75+f*.5,.62,.08,.46,.1,.6,"#a9805a");for(let R=0;R<4;R++)T(o,-.84+f*.5+(R&1)*.18,.72,-.06+(R>>1)*.24,.15,.1,.18,["#d23c2e","#f0a32b","#6fae3f","#e8d24a","#8a3f7a","#e6772e"][(f+(o[5]*6|0))%6])}},belt(o){T(o,0,0,0,2.6,.82,.6,"#e4e4df"),T(o,-.4,.82,0,1.6,.03,.46,"#26292b"),T(o,.8,.82,0,.5,.4,.36,"#33393c"),ne(o,.8,1.24,.1,.36,.26,.03,"#bfe3f2"),T(o,1.2,0,-.2,.06,2.1,.06,"#8a9094"),ne(o,1.2,2.1,-.2,.3,.3,.1,"#7ddc8b"),N(o,1,3,.85,.16,0,.2)},bar(o){let f=Jt(o,["#8a5a35","#2f3a3f","#d9d2c4","#a8553f"]);T(o,0,0,0,2.9,1.05,.6,f),T(o,0,1.05,0,3,.06,.7,"#efece4"),T(o,1,1.11,0,.36,.3,.06,"#1b2024"),T(o,.3,1.11,0,.3,.24,.3,"#d9dde0");for(let R=0;R<4;R++)T(o,-1.2+R*.22,1.11,-.1,.09,.17,.09,R&1?"#efe6d6":"#c9a882");for(let R=0;R<3;R++){T(o,-1+R,2.25,.55,.96,.56,.05,"#1f2426"),ne(o,-1+R,2.29,.52,.88,.48,.02,["#fff0cf","#ffe3b0","#f7f3e6"][R]);for(let W=0;W<3;W++)T(o,-1.2+R+W*.2,2.5,.505,.14,.16,.01,et(o,R*3+W))}},cakes(o){T(o,0,0,0,2.9,.5,.7,"#7a5a3c"),ne(o,0,.5,.2,2.8,.8,.02,"#fff0d2"),T(o,0,1.3,0,2.9,.05,.7,"#efece4");for(let f=0;f<2;f++){T(o,0,.52+f*.38,-.05,2.8,.03,.5,"#cfd8da");for(let R=0;R<8;R++)T(o,-1.22+R*.35,.55+f*.38,-.12,.22,.13,.22,["#f3d9b0","#8a4a2c","#f0a7b4","#fff4e2","#c9473f"][(R+f*2+(o[5]*5|0))%5])}},brew(o){T(o,0,0,0,2.2,.95,.4,"#6b4a33"),T(o,0,.95,0,2.26,.05,.44,"#e8e4da"),T(o,-.5,1,0,.8,.45,.36,"#b9c0c4"),T(o,-.5,1.05,.19,.6,.1,.04,"#2b2f32"),T(o,.35,1,0,.24,.5,.28,"#2b2f32"),T(o,.75,1,0,.24,.55,.28,"#c9473f");for(let f of[1.75,2.1]){T(o,0,f,-.05,2.2,.04,.26,"#8a5a35");for(let R=0;R<7;R++)T(o,-.93+R*.31,f+.04,-.05,.11,.15,.11,R%3?"#efe6d6":"#a8553f")}},fryer(o){T(o,0,0,0,2.2,.95,.4,"#aeb5b9"),T(o,0,1.7,0,2.2,.5,.4,"#c3c9cc");for(let f=0;f<3;f++)T(o,-.7+f*.5,.95,0,.4,.14,.3,"#d9a13c");ne(o,.75,.98,.1,.5,.35,.04,"#ffb35a")},drinks(o){T(o,0,0,-.1,2.2,2.3,.2,"#4a4f52");for(let f=0;f<5;f++)T(o,0,.3+f*.4,.06,2.16,.03,.2,"#c9ccce"),N(o,2.1,$+2,.33+f*.4,.26,.06,.14)},stall(o){let f=et(o,3);T(o,0,0,.3,2.1,1,.5,f),T(o,0,1,.3,2.16,.05,.56,"#efece4"),T(o,0,0,-.6,2.1,2.7,.08,"#e4ddd0"),T(o,0,2.35,.2,2.16,.42,.1,f),ne(o,0,2.42,.262,1.9,.28,.02,"#fff3d6"),T(o,-.5,1.05,.25,.7,.3,.36,"#aeb5b9"),T(o,.5,0,-.35,.8,.95,.4,"#aeb5b9"),N(o,.9,3,1.7,.3,-.5,.06)},long(o){T(o,0,.72,0,2.4,.05,.8,"#d9c7a8");for(let f of[-1,1])T(o,f,0,0,.08,.72,.6,"#555");for(let f of[-.8,0,.8])for(let R of[-.68,.68])Y(o,f,R,"#c9473f",R>0?3:4)},booth(o){let f=Jt(o,["#8a3f35","#3f5a4c","#a8553f","#4a5568"]);for(let R of[-1,1])T(o,0,0,R*.68,1.3,.45,.46,f),T(o,0,.45,R*.88,1.3,.65,.1,f);T(o,0,.7,0,1.2,.05,.62,Jt(o,qt)),T(o,0,0,0,.1,.7,.1,"#333"),T(o,.35,.75,0,.12,.16,.12,"#c9473f")},round(o){let f=Jt(o,["#efece4","#b98a5b","#3a3f42"]);for(let R of[0,.393,.785,1.178])T([...o.slice(0,4),o[4]+R,o[5]],0,.7,0,.62,.04,.62,f);T(o,0,0,0,.07,.7,.07,"#333"),T(o,0,0,0,.4,.03,.4,"#333"),Y(o,-.52,0,Jt(o,["#c79a55","#5c7a5a","#d9d2c4"]),2),Y(o,.52,0,Jt(o,["#c79a55","#5c7a5a","#d9d2c4"]),1),T(o,.12,.74,.05,.08,.11,.08,"#fff")},shelfy(o){T(o,0,0,0,2,.85,.4,"#a9805a");for(let f of[1.35,1.8]){T(o,0,f,-.08,2,.04,.26,"#8a5a35");for(let R=0;R<5;R++)T(o,-.8+R*.4,f+.04,-.08,.15,.18,.15,R%2?"#5a7f52":et(o,R))}},bread(o){T(o,0,0,0,2,1.9,.06,"#a9805a");for(let f=0;f<4;f++){T(o,0,.4+f*.42,.14,2,.04,.34,"#8a5a35");for(let R=0;R<6;R++)T(o,-.8+R*.32,.44+f*.42,.14,.24,.12,.2,R%2?"#d9a05a":"#b9783a")}},games(o){T(o,0,0,-.14,2.2,2.3,.05,"#4a3627");for(let f=0;f<6;f++){T(o,0,.06+f*.38,0,2.2,.03,.3,"#7d5c40");for(let R=0;R<5;R++)T(o,-.86+R*.43,.09+f*.38,0,.38,.09,.26,et(o,R+f)),T(o,-.86+R*.43,.18+f*.38,0,.36,.08,.25,et(o,R+f*3+2))}},play(o){T(o,0,.7,0,1.1,.05,1.1,"#8a5a35"),T(o,0,0,0,.12,.7,.12,"#333"),T(o,0,.75,0,.6,.015,.6,"#efe6d6");for(let f=0;f<6;f++)T(o,-.2+f%3*.2,.765,-.15+(f>>1)*.15,.05,.05,.05,et(o,f));T(o,.38,.75,.3,.12,.02,.18,"#c9473f"),Y(o,-.8,0,"#3f5a4c",2),Y(o,.8,0,"#3f5a4c",1),Y(o,0,.8,"#c79a55",3),Y(o,0,-.8,"#c79a55",4)},pipe(o){T(o,0,.35,0,.7,.04,.7,"#4a3627"),T(o,0,0,0,.3,.35,.3,"#333"),T(o,0,.39,0,.16,.18,.16,"#3f7fb5"),T(o,0,.57,0,.05,.4,.05,"#c79a55"),T(o,0,.97,0,.12,.05,.12,"#c9473f");for(let f of[-1,1])T(o,f*.75,0,0,.4,.38,1.1,"#7a2f35"),T(o,f*.92,.38,0,.1,.35,1.1,"#7a2f35")},pc(o){T(o,0,.72,-.35,1.3,.05,.6,"#22262b");for(let f of[-.6,.6])T(o,f,0,-.35,.05,.72,.5,"#333");T(o,0,.85,-.5,.75,.42,.04,"#111"),ne(o,0,.88,-.475,.7,.36,.01,Jt(o,["#6ac7ff","#b48cff","#7dffb0","#ff9a7a"])),ne(o,0,.77,-.2,.42,.02,.14,"#ff5fa8"),T(o,.5,.1,-.35,.2,.45,.4,"#111"),T(o,0,.42,.3,.5,.1,.5,"#1b1e22"),T(o,0,.5,.54,.48,.8,.1,Jt(o,["#c9473f","#3f7fb5","#5a9a5a"])),T(o,0,0,.3,.08,.42,.08,"#444")},specs(o){T(o,0,0,-.14,2.2,2.4,.06,"#f3f1ec"),T(o,0,0,.02,2.2,.6,.34,"#d8c3a0"),ne(o,0,2.3,0,2.1,.08,.2,"#fff4dc");for(let f=0;f<6;f++){T(o,0,.78+f*.25,-.05,2,.015,.16,"#dfe6e8");for(let R=0;R<6;R++)for(let W of[-.055,.055])T(o,-.82+R*.33+W,.8+f*.25,0,.09,.06,.02,["#1b1e22","#7a4a2c","#b03a3a","#33507a"][(R+f)%4])}},case(o){T(o,0,0,0,1.8,.6,.6,"#e4ddd0"),ne(o,0,.62,0,1.7,.02,.5,"#fff6e2");for(let f of[-.88,.88])T(o,f,.6,0,.03,.36,.6,"#b9c4c8");T(o,0,.96,0,1.82,.03,.62,"#cfe0e6");for(let f=0;f<7;f++)T(o,-.72+f*.24,.64,0,.12,.05,.1,et(o,f))},mirror(o){T(o,0,0,0,.5,.05,.4,"#333"),T(o,0,0,-.05,.06,.8,.06,"#333"),T(o,0,.7,0,.56,1.05,.04,"#8a5a35"),T(o,0,.75,.03,.48,.95,.02,"#dfeaf0")},gadget(o){T(o,0,0,-.14,2.2,2.3,.05,"#e9e9e6"),ne(o,0,1.5,-.09,1.5,.7,.02,Jt(o,["#8fc6ee","#f0c27a","#b7a5e8"]));for(let f=0;f<3;f++){T(o,0,.3+f*.4,0,2.2,.03,.28,"#c9a882");for(let R=0;R<6;R++)T(o,-.88+R*.35,.33+f*.4,0,.2,.24,.06,R%2?"#ffffff":"#33383b")}},phones(o){T(o,0,.8,0,2.2,.07,.9,"#d9b98c");for(let f of[-1,1])T(o,f,0,0,.08,.8,.8,"#c9a26f");for(let f=0;f<5;f++)for(let R of[-.25,.25])T(o,-.85+f*.42,.87,R,.1,.1,.05,"#ddd"),T(o,-.85+f*.42,.95,R,.1,.17,.02,"#111"),ne(o,-.85+f*.42,.96,R+(R>0?.013:-.013),.085,.15,.004,["#7ec8ff","#ffb27a","#c7a0ff"][f%3])},tread(o){T(o,0,.1,.15,.75,.12,1.5,"#1b1e22");for(let f of[-.38,.38])T(o,f,.1,.15,.06,.16,1.5,"#9aa2a6"),T(o,f,.2,-.6,.05,1.05,.06,"#9aa2a6"),T(o,f,.95,-.35,.05,.05,.5,"#33383b");T(o,0,1.15,-.62,.74,.34,.08,"#22262b"),ne(o,0,1.2,-.575,.4,.22,.01,"#7ec8ff")},dumb(o){for(let f=0;f<3;f++){T(o,0,.25+f*.38,0,2,.05,.34,"#33383b");for(let R=0;R<6;R++){T(o,-.8+R*.32,.33+f*.38,0,.05,.05,.3,"#b9c0c4");for(let W of[-.12,.12])T(o,-.8+R*.32,.3+f*.38,W,.15,.15,.09,"#1b1e22")}}for(let f of[-1,1])T(o,f,0,0,.06,1.2,.4,"#7a4aa8")},bench(o){T(o,0,.38,.1,.34,.1,1.15,"#1b1e22");for(let f of[-.35,.55])T(o,0,0,f,.3,.38,.06,"#8a9094");for(let f of[-.45,.45])T(o,f,0,-.4,.06,1.15,.06,"#8a9094");T(o,0,1.08,-.4,1.35,.035,.035,"#d3d9dc");for(let f of[-.6,.6])T(o,f,.9,-.4,.07,.4,.4,"#22262b")},press(o){for(let f of[-.8,.8])for(let R of[-.6,.6])T(o,f,0,R,.08,2.2,.08,"#5a3a8a");for(let f of[-.6,.6])T(o,0,2.15,f,1.68,.08,.08,"#5a3a8a");for(let f of[-.8,.8])T(o,f,2.15,0,.08,.08,1.28,"#5a3a8a");T(o,0,1.25,.5,1.8,.035,.035,"#d3d9dc");for(let f of[-.72,.72])T(o,f,1.05,.5,.08,.44,.44,"#22262b");T(o,0,0,0,1.5,.02,1.1,"#2b2f32")},mirrorw(o){T(o,0,.15,-.04,2.2,2.05,.04,"#8a9094"),T(o,0,.2,-.015,2.12,1.95,.02,"#cfdde3")},mat(o){T(o,0,0,0,.62,.015,1.8,Jt(o,["#7a9a8a","#a87a9a","#5f8fb0","#c79a55"])),T(o,0,.015,-.75,.16,.1,.16,"#e6dcc8")},crash(o){T(o,0,0,0,1.9,.32,1,Jt(o,["#c9473f","#3f7fb5","#e0a63a"])),T(o,0,.32,0,1.9,.02,1,"#efe6d6")},beamg(o){T(o,0,1.05,0,3.1,.15,.12,"#d9b98c");for(let f of[-1.2,1.2])T(o,f,0,0,.1,1.05,.08,"#3f7fb5"),T(o,f,0,0,.1,.06,.8,"#33383b")},vault(o){T(o,0,.25,0,.5,.75,1.1,"#a8553f"),T(o,0,0,0,.4,.25,.7,"#33383b"),T(o,0,0,.75,.9,.12,.1,"#d9b98c")},bag(o){T(o,0,.55,0,.34,1.25,.34,Jt(o,["#1b1e22","#a3242b"])),T(o,0,.9,0,.36,.1,.36,"#efe6d6"),T(o,0,1.8,0,.03,.8,.03,"#8a9094")},washer(o){for(let f of[-.5,.5])for(let R of[0,1.05])T(o,f,R,0,.94,1,.66,R?"#e9edee":"#dfe5e7"),T(o,f,R+.28,.335,.52,.52,.02,"#33383b"),ne(o,f,R+.36,.348,.36,.36,.01,"#a9d3e6"),T(o,f,R+.87,.335,.8,.08,.02,"#3f7fb5")},fold(o){T(o,0,.85,0,1.8,.05,.8,"#efece4");for(let f of[-.8,.8])T(o,f,0,0,.06,.85,.7,"#8a9094");for(let f=0;f<3;f++)T(o,-.5+f*.5,.9,0,.34,.1+f%2*.08,.3,et(o,f))},dent(o){T(o,0,.5,.1,.6,.12,1.5,"#5fa8a0"),T(o,0,.6,-.65,.5,.3,.12,"#5fa8a0"),T(o,0,0,.1,.4,.5,.6,"#e4e8e8"),T(o,.55,0,-.4,.08,1.9,.08,"#dfe5e7"),T(o,.25,1.85,-.35,.7,.06,.06,"#dfe5e7"),ne(o,0,1.76,-.35,.28,.06,.2,"#fff6dc"),T(o,-.6,.7,0,.4,.04,.3,"#cfd8da"),T(o,-.6,0,0,.06,.7,.06,"#cfd8da")},dialysis(o){T(o,-.15,.35,.1,.7,.16,1.3,"#6f94a8"),T(o,-.15,.45,-.5,.7,.65,.14,"#6f94a8"),T(o,-.15,0,.1,.6,.35,.9,"#5a6a72"),T(o,.5,0,-.3,.4,1.35,.4,"#e9edee"),ne(o,.5,1.08,-.09,.28,.2,.01,"#8fdc9a")},bed(o){T(o,0,.55,0,.75,.12,1.9,"#dfe7e9"),T(o,0,.67,-.72,.5,.09,.32,"#ffffff");for(let f of[-.7,.7])T(o,0,0,f,.6,.55,.08,"#8a9094");T(o,0,.665,.35,.76,.02,1,"#a7c7cf")},wait(o){for(let f=0;f<4;f++)T(o,-.75+f*.5,.42,.05,.46,.06,.44,"#4f7f92"),T(o,-.75+f*.5,.5,-.17,.46,.42,.05,"#4f7f92");T(o,0,.2,0,2,.06,.08,"#8a9094")},cabinet(o){T(o,0,0,0,2,1.95,.38,Jt(o,["#e6e3da","#d0c2a8","#c5ccd0"]));for(let f=0;f<4;f++)T(o,-.75+f*.5,.06,.195,.47,1.83,.012,Jt(o,["#f0eee7","#dccfb6","#d5dbde"])),T(o,-.6+f*.5,.9,.21,.02,.18,.02,"#33383b");T(o,.5,1.95,0,.3,.25,.2,"#5a7f52")},cage(o){for(let f of[-.5,.5])for(let R of[.05,.95]){T(o,f,R,0,.94,.85,.6,"#aeb5b9"),T(o,f,R+.06,.305,.84,.72,.01,"#3a4043");for(let W=0;W<6;W++)T(o,f-.36+W*.145,R+.06,.315,.02,.72,.02,"#d3d9dc")}},wash(o){T(o,0,.35,.2,.55,.12,.7,"#22262a"),T(o,0,.45,.5,.55,.5,.12,"#22262a"),T(o,0,0,.2,.4,.35,.4,"#8a9094"),T(o,0,0,-.5,.5,.85,.4,"#2b2f32"),T(o,0,.85,-.45,.55,.12,.5,"#f3f5f5")},cubby(o){T(o,0,0,0,2,1.1,.36,"#d9b98c");for(let f=0;f<10;f++)T(o,-.8+f%5*.4,.08+(f/5|0)*.52,.185,.34,.42,.01,et(o,f));N(o,1.6,4,1.1,.22,0,.2)},board(o){T(o,0,.8,-.04,2,1.2,.05,"#a9805a"),T(o,0,.86,-.01,1.9,1.08,.02,"#f7faf9");for(let f=0;f<4;f++)T(o,-.5+(f&1)*.3,1.1+f*.18,.005,.7+f*37%5*.08,.025,.005,["#25407a","#a3242b","#2f6b3c"][f%3])},tiny(o){T(o,0,.46,0,.9,.05,.9,Jt(o,["#f4c63d","#7fc0c4","#e99a7a"])),T(o,0,0,0,.3,.46,.3,"#d9b98c");for(let[f,R,W]of[[-.62,0,0],[.62,0,1],[0,.62,2],[0,-.62,3]])T(o,f,.26,R,.3,.05,.3,et(o,W)),T(o,f*1.2,.3,R*1.2,f?.04:.3,.3,f?.3:.04,et(o,W)),T(o,f,0,R,.2,.26,.2,"#c9a26f");T(o,.15,.51,.1,.2,.01,.26,"#fff")},rug(o){for(let f=0;f<12;f++)T(o,-.75+f%4*.5,0,-.5+(f/4|0)*.5,.5,.014,.5,["#f4c63d","#e6772e","#5a9a5a","#3f7fb5","#d98aa8"][(f*2+(f/4|0))%5]);for(let f=0;f<5;f++)T(o,-.4+f*.17,.014,.1+f%2*.2,.13,.13*(1+f%2),.13,et(o,f))},guitar(o){T(o,0,.5,-.12,2.2,1.9,.05,"#7a5a3c");for(let f=0;f<5;f++){let R=["#b9783a","#1b1e22","#a3242b","#d9a05a","#3f7fb5"][f];T(o,-.8+f*.4,.8,-.04,.28,.3,.07,R),T(o,-.8+f*.4,1.08,-.04,.2,.22,.07,R),T(o,-.8+f*.4,1.3,-.04,.05,.6,.03,"#4a3627")}},piano(o){T(o,0,0,-.35,1.45,1.2,.35,"#1b1e22"),T(o,0,.68,-.08,1.45,.08,.3,"#1b1e22"),T(o,0,.76,-.05,1.25,.02,.16,"#f7f5ee");for(let f=0;f<9;f++)T(o,-.54+f*.135,.78,-.09,.05,.015,.09,"#111");T(o,0,0,.45,.75,.48,.32,"#3a2a20")},drum(o){T(o,0,.05,0,.5,.5,.4,"#a3242b");for(let[f,R,W]of[[-.45,.15,.5],[.45,.15,.45],[-.2,-.05,.75],[.2,-.05,.75]])T(o,f,W-.02,R,.3,.2,.3,"#a3242b"),T(o,f,W+.18,R,.3,.02,.3,"#f3f1ec");for(let f of[-.65,.65])T(o,f,0,-.2,.03,1.1,.03,"#8a9094"),T(o,f,1.1,-.2,.42,.02,.42,"#d9b23c")},shoot(o){T(o,0,0,-1,2.1,2.3,.04,Jt(o,["#e9e6df","#8fa7b0","#c9b39a"])),T(o,0,0,-.3,2.1,.012,1.4,Jt(o,["#e9e6df","#8fa7b0","#c9b39a"]));for(let f of[-1,1])T(o,f,0,.5,.04,1.7,.04,"#22262a"),T(o,f,1.65,.45,.5,.5,.16,"#22262a"),ne(o,f,1.69,.365,.42,.42,.01,"#fffaf0");T(o,0,0,1,.05,1.3,.05,"#22262a"),T(o,0,1.3,1,.16,.12,.2,"#111")},rail(o){T(o,0,1.45,0,1.5,.04,.04,"#2b2f32");for(let f of[-.74,.74])T(o,f,0,0,.04,1.45,.04,"#2b2f32"),T(o,f,0,0,.05,.04,.5,"#2b2f32");for(let f=0;f<9;f++)T(o,-.62+f*.155,.55+f%3*.08,0,.07,.88-f%3*.08,.42,["#efe6d6","#33507a","#a8553f","#5f7a68","#d9b9b0","#2b2f32","#c79a55"][(f+(o[5]*7|0))%7])},dummy(o){let f=Jt(o,["#a8553f","#33507a","#5f7a68","#d9b9b0"]);T(o,0,0,0,.45,.04,.45,"#d3d1cb"),T(o,0,.04,0,.06,.75,.06,"#8a9094"),T(o,0,.6,0,.4,.5,.26,f),T(o,0,1.05,0,.44,.42,.24,f),T(o,0,1.5,0,.16,.24,.18,"#efe6d6")},drape(o){T(o,0,2.35,0,2.2,.05,.05,"#5a3a22");for(let f=0;f<9;f++)T(o,-.96+f*.24,.1,f%2*.06,.22,2.26,.08,[["#a8553f","#c06a52"],["#5f7a68","#76917f"],["#d9c7a8","#c9b48f"],["#33507a","#48699a"]][o[5]*4|0][f%2])},gifts(o){T(o,0,0,-.12,2,2,.05,"#b98a5b");for(let f=0;f<4;f++){T(o,0,.2+f*.46,.02,2,.04,.32,"#d9b98c");for(let R=0;R<6;R++)T(o,-.8+R*.32,.24+f*.46,.02,.16+(R+f)%3*.05,.12+(R*3+f)%4*.06,.18,["#f0b7a0","#a7c7cf","#efe6d6","#c9d6a0","#d9b9d6","#e0a63a"][(R+f*2)%6])}},gifttable(o){T(o,0,.75,0,1.6,.05,.9,"#d9b98c");for(let f of[-.7,.7])T(o,f,0,0,.06,.75,.8,"#8a5a35");for(let f=0;f<8;f++)T(o,-.6+f%4*.4,.8,f>3?.22:-.22,.26,.05+f%3*.07,.2,["#f0b7a0","#a7c7cf","#efe6d6","#c9d6a0"][f%4])},table(o){T(o,0,.72,0,1.7,.05,.9,"#8a5a35");for(let f of[-.75,.75])T(o,f,0,0,.07,.72,.8,"#4a3627");for(let f=0;f<6;f++)for(let R=0;R<2;R++)T(o,-.6+f%3*.6,.77+R*.07,f>2?.22:-.22,.3-R*.04,.065,.22,et(o,f+R*5))},sofa2(o){let f=Jt(o,["#8a9a8a","#a8755f","#6f7f92"]);for(let R of[-1,1])T(o,0,.1,R*.72,1.8,.34,.5,f),T(o,0,.44,R*.92,1.8,.4,.12,f);T(o,0,.32,0,.9,.05,.5,"#a9805a"),T(o,0,0,0,.7,.32,.3,"#5a4030")},pod(o){for(let f of[-1,1])for(let R of[-.62,.62])T(o,R,.7,f*.36,1.2,.04,.66,"#e9e4d8"),T(o,R,.86,f*.12,.52,.32,.03,"#1b2024"),ne(o,R,.89,f*.137,.47,.26,.004,"#bcd9ea"),T(o,R,.74,f*.4,.4,.02,.14,"#c5ccd0"),T(o,R,.42,f*.95,.46,.08,.44,"#30363c"),T(o,R,.5,f*1.16,.44,.5,.06,"#30363c"),T(o,R,0,f*.95,.06,.42,.06,"#777");T(o,0,.5,0,2.46,.7,.04,Jt(o,["#6f8f7f","#8f9aa5","#c79a75"]));for(let f of[-1.2,1.2])T(o,f,0,0,.05,.7,1.3,"#8a9094")},meet(o){T(o,0,.72,0,1.9,.05,.95,"#8a6a4a"),T(o,0,0,0,1.1,.72,.3,"#5a4030");for(let f of[-.6,.1,.7])for(let R of[-.72,.72])Y(o,f-.05,R,"#33383b",R>0?3:4);T(o,.2,.77,0,.3,.02,.2,"#fff")},rates(o){T(o,0,0,0,1.6,1.05,.5,"#25407a"),T(o,0,1.05,0,1.66,.05,.56,"#efece4"),T(o,0,1.85,0,1.5,.7,.06,"#111");for(let f of[-.036,.036])for(let R=0;R<5;R++)ne(o,-.4,1.93+R*.12,f,.35,.05,.006,"#ffd36a"),ne(o,.2,1.93+R*.12,f,.3,.05,.006,"#ff7a5a");for(let f of[-.7,.7])T(o,f,1.1,0,.04,.75,.04,"#8a9094")},pillar(o){T(o,0,0,0,.55,o[7],.55,"#cfcdc7"),T(o,0,.2,0,.58,.9,.58,"#d9b23c"),T(o,0,.5,0,.585,.12,.585,"#22262a"),T(o,0,1.7,0,.57,.5,.57,"#25407a")},bay(o){T(o,0,0,0,2.6,.006,.1,"#d9b23c"),o[5]<.4&&T(o,0,0,-1,.1,.006,2,"#d9b23c")}};for(let o of F)if(V[o[0]])V[o[0]](o);else if(o[0]==="till")T(o,0,0,0,2.2,1.02,.56,Jt(o,["#8a5a35","#3a4247","#d9d2c4"])),T(o,0,1.02,0,2.3,.05,.62,"#efece4"),T(o,.55,1.07,0,.36,.28,.06,"#1b2024"),T(o,-.5,1.07,0,.5,.2,.34,"#cfd8da");else if(o[0]==="rack"){T(o,0,0,0,2.2,2.05,.06,"#6b4a33");for(let f=0;f<4;f++){T(o,0,.12+f*.5,.12,2.2,.04,.3,"#8a5a35");for(let R=0;R<6;R++)T(o,-.92+R*.37,.16+f*.5,.12,.3,.2+(o[5]*97+R*3+f*5|0)%4*.05,.22,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#efe6d6","#7a5a8a","#2f3a3f"][(o[5]*61+R*2+f*3|0)%7])}}else if(o[0]==="sofa"){let f=Jt(o,["#6b4a3a","#3f5a4c","#8a3f35","#4a5568"]);T(o,0,0,0,1.9,.44,.44,f),T(o,0,.44,-.18,1.9,.5,.1,f)}else if(o[0]==="low")T(o,0,0,0,1.9,.8,.42,"#ded8cb"),T(o,0,.8,0,1.94,.04,.46,"#a9805a"),T(o,-.5,.84,0,.3,.34,.2,"#5a7f52");else if(o[0]==="shade"){T(o,0,0,0,.06,2.5,.06,"#3a3f42");for(let f=0;f<5;f++)T(o,0,2.25+f*.09,0,2.5-f*.5,.1,2.5-f*.5,Jt(o,["#efe6d6","#d9713c","#4f7f66"]))}else if(o[0]==="food"){let f=Jt(o,qt);T(o,0,.7,0,.85,.06,.85,f),T(o,0,0,0,.1,.7,.1,"#333");for(let R of[-1,1])T(o,R*.75,0,0,.42,.45,.42,Jt(o,["#2f3a3f","#b5533c","#5c7a5a"])),T(o,R*.95,.45,0,.05,.45,.42,"#3a3030")}else if(o[0]==="shop"){T(o,0,0,0,1.9,1.7,.5,"#e8e6e0");for(let f=0;f<3;f++)T(o,0,.25+f*.5,0,1.8,.32,.6,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#d98aa8"][(o[5]*5+f|0)%5])}else o[0]==="care"?(T(o,0,.35,0,.6,.15,.6,"#22262a"),T(o,0,0,0,.12,.35,.12,"#999"),T(o,-.28,.5,0,.1,.7,.55,"#22262a"),T(o,1,.8,0,.06,1.2,.8,"#dfeaf0"),T(o,.9,.7,0,.35,.06,.9,"#c9a882")):o[0]==="gym"?(T(o,0,0,0,1.8,.06,1.2,"#28415c"),T(o,0,.3,.2,.9,.12,.3,"#9c2f2f")):(T(o,0,.68,0,1.3,.05,.65,Jt(o,["#d9c7a8","#efefec","#a9805a"])),T(o,-.55,0,0,.06,.68,.55,"#666"),T(o,.55,0,0,.06,.68,.55,"#666"),T(o,0,.38,.7,.45,.08,.45,"#30363c"),T(o,0,.46,.9,.45,.45,.06,"#30363c"),o[0]==="desk"&&T(o,0,.73,-.1,.5,.34,.04,"#1b2024"));if(n)for(let o of F){let f=(W,z,L,X,Z)=>{if(un()>Z)return;let ct=Math.cos(o[4]),rt=Math.sin(o[4]),dt=o[1]+W*ct-z*rt,Kt=o[3]+W*rt+z*ct;o[6]>=0&&(Lt(c,d(dt),g(Kt))||{}).i!==o[6]||jt[c].push({x:dt,y:p,z:Kt,yaw:-o[4]+L,sit:X,...Mt(un)})},R=Math.PI/2;if(/^(till|bar|cakes|belt|case|rates)$/.test(o[0]))f(-.35,.78,0,0,.9),f(-.35,-.95,Math.PI,0,.4);else if(o[0]==="food")f(-.75,0,-R,1,.42),f(.75,0,R,1,.42);else if(o[0]==="round")f(-.52,0,-R,1,.4),f(.52,0,R,1,.4);else if(o[0]==="booth")f(-.25,-.68,Math.PI,1,.45),f(.25,.68,0,1,.45);else if(o[0]==="long")for(let W of[-.8,0,.8])f(W,.68,0,1,.3),f(W,-.68,Math.PI,1,.3);else if(o[0]==="play")f(-.8,0,-R,1,.6),f(.8,0,R,1,.6);else if(o[0]==="pc")f(0,.3,0,1,.5);else if(o[0]==="desk")f(0,.7,0,1,.5);else if(o[0]==="class")f(0,.7,0,1,.55);else if(o[0]==="pod")for(let W of[-.62,.62])f(W,.95,0,1,.5),f(W,-.95,Math.PI,1,.5);else/^(books2|aisle)$/.test(o[0])&&f(0,.85,0,0,.06)}for(let[o,f]of[[Ee,_t.inst],[pe,st],[xe,yl],[De,I]]){let R=new Map;for(let W of o){let z=Math.floor(W[0]/24)+","+Math.floor(W[2]/24);(R.get(z)||R.set(z,[]).get(z)).push(W)}for(let W of R.values()){let z=new xi(tr,f,W.length),L=new yn,X=new Ri,Z=We(0,1,0),ct=new as;W.forEach((rt,dt)=>{L.compose(We(rt[0],rt[1],rt[2]),X.setFromAxisAngle(Z,-rt[3]),We(rt[4],rt[5],rt[6])),z.setMatrixAt(dt,L),z.setColorAt(dt,f===st?A(rt[7]):A(rt[7]).lerp(Ve,f===_t.inst?.07:.3)),ct.expandByPoint(We(rt[0],rt[1],rt[2]))}),z.receiveShadow=f!==st,z.boundingSphere=ct.getBoundingSphere(new qs),z.boundingSphere.radius+=3,_.add(z),tn.push([z,c,150,z.boundingSphere.center])}}}if(oe){let c=oe.l,_=ve[c],p=m[c]+.06,v=oe.a,E=oe.w,P=oe.d,it=M?40:60,K=document.createElement("canvas"),b=K.getContext("2d"),F=new Ce,Q=new Ce,tt=new Ce,ht=new Ce,mt=new Ce,Ct=A("#1b1e20"),xt=vs(77);K.width=E*2*it,K.height=P*2*it,b.scale(it,it),b.translate(E,P),b.fillStyle="#cd7650",b.fillRect(-E,-P,E*2,P*2),b.fillStyle="#a5a29b",b.fillRect(1.8,3.3,E,P);for(let et=0;et<5e3;et++)b.fillStyle=xt()<.5?"#0000000c":"#ffffff0c",b.fillRect((xt()*2-1)*E,(xt()*2-1)*P,.05+xt()*.3,.05+xt()*.3);let yt=(et,$,N,Y,V,o)=>{b.save(),b.translate($,N),b.rotate(Y),b.fillStyle=o,b.font=`italic 800 ${V}px system-ui,sans-serif`,b.textAlign="center",b.textBaseline="middle",b.fillText(et,0,0),b.restore()},ut=(et,$,N,Y,V,o,f,R=F,W=0)=>{let z=Ge(et,$);R.box(z[0],z[1],N,Y,v+W,V,o,A(f))},Gt=(et,$,N,Y)=>{ze[c].push([...Ge(et,$),...Ge(N,Y)])},Ee=(et,$,N,Y,V,o,f,R=Y)=>{let W=Ge($,N),z=14,L=(Z,ct)=>[W[0]+Math.cos(Z*6.2832/z)*ct,W[1]+Math.sin(Z*6.2832/z)*ct],X=A(f);for(let Z=0;Z<z;Z++){let ct=L(Z,Y),rt=L(Z+1,Y),dt=L(Z,R),Kt=L(Z+1,R),Dt=(Z+.5)*6.2832/z;et.quad([ct[0],V,ct[1]],[rt[0],V,rt[1]],[Kt[0],o,Kt[1]],[dt[0],o,dt[1]],[Math.cos(Dt),0,Math.sin(Dt)],X)}et.flat(Array.from({length:z*2},(Z,ct)=>L(ct>>1,R)[ct&1]),[],o,!0,X)},T=(et,$,N)=>{ut(et,$,.09,.09,p,p+N,"#1b1e20")},Jt=(et,$,N,Y,V,o,f=!0)=>{let R=Ge(et,$),W=Ge(N,Y),z=Math.hypot(N-et,Y-$),L=Math.max(1,Math.round(z/3.3));if(Q.quad([R[0],V,R[1]],[W[0],V,W[1]],[W[0],o,W[1]],[R[0],o,R[1]],[Math.sin(v),0,Math.cos(v)],Ve),o>p+2){for(let X=0;X<=L;X++)T(et+(N-et)*X/L,$+(Y-$)*X/L,o-p);F.beam([R[0],o,R[1]],[W[0],o,W[1]],.06,Ct)}f&&Gt(et,$,N,Y)};for(let[et,$,N,Y]of oe.at){let W=(L,X,Z,ct,rt)=>{b.fillStyle=rt,N?b.fillRect(et+X,$+L,ct-X,Z-L):b.fillRect(et+L,$+X,Z-L,ct-X)};N&&(b.fillStyle="#cd7650",b.fillRect(et-6.1/2-1.5,$-13.41/2-1.9,6.1+3,13.41+3.3)),W(-13.41/2,-6.1/2,13.41/2,6.1/2,"#2d4c7c"),W(-2.13,-6.1/2,2.13,6.1/2,"#4a93cf");for(let L of[-1,1])W(L<0?-13.41/2:13.41/2-.05,-6.1/2,L<0?-13.41/2+.05:13.41/2,6.1/2,"#fff"),W(-13.41/2,L<0?-6.1/2:6.1/2-.05,13.41/2,L<0?-6.1/2+.05:6.1/2,"#fff"),W(L*2.13-.05/2,-6.1/2,L*2.13+.05/2,6.1/2,"#fff"),W(L<0?-13.41/2:2.13,-.05/2,L<0?-2.13:13.41/2,.05/2,"#fff"),yt("HYPRGROUND",N?et:et+L*(13.41/2+.8),N?$+L*(13.41/2+.7):$,N?L<0?Math.PI:0:-L*Math.PI/2,.8,"#f0d9c8");let z=N?[[et-3.35,$],[et+3.35,$]]:[[et,$-3.35],[et,$+3.35]];Jt(...z[0],...z[1],p+.06,p+.88);for(let L of z)ut(...L,.1,.1,p,p+.96,"#1b1e20"),ut(...L,N?.5:.1,N?.1:.5,p,p+.05,"#1b1e20");ut(et,$,N?6.7:.05,N?.05:6.7,p+.85,p+.91,"#f4f4f0"),ut(et,$,N?.06:.055,N?.055:.06,p,p+.86,"#f4f4f0")}let qt=new ki(K);qt.colorSpace=ii,qt.anisotropy=y.capabilities.getMaxAnisotropy();let pe=new Ce,xe=[Ge(-E,P),Ge(E,P),Ge(E,-P),Ge(-E,-P)].map(et=>[et[0],p-.01,et[1]]);pe.quad(...xe,[0,1,0],Ve,[[0,0],[1,0],[1,1],[0,1]]),_.add(pe.mesh(It(qt),!1));let De=(et,$,N,Y,V,o,f)=>{ut((et+N)/2,($+Y)/2,Math.max(.16,Math.abs(N-et)),Math.max(.16,Math.abs(Y-$)),p-.05,p+V,o,f),Gt(et,$,N,Y)};De(-E,-P,-3,-P,2.3,"#b98d78",tt),De(-3,-P,E,-P,2.3,"#94473d",F),De(E,3.5,E,P,2.3,"#94473d",F),De(-E,3,-E,P,1.1,"#b98d78",tt),Jt(-E,-P,-E,P,p+.02,p+3.2),Jt(E,-P,E,3.5,p+.02,p+3.2),Jt(-E,P,3.7,P,p+.02,p+3.2),Jt(6.7,P,E,P,p+.02,p+3.2),Jt(-E,-P,E,-P,p+2.3,p+3.6),Jt(1.7,-P,1.7,3,p+.02,p+3.2);for(let et of[-5.6,2.6])Jt(-E,et,-.6,et,p+.02,p+3.2);ut(13.3,7,5,4.8,p-.02,p+2.6,"#94473d"),ut(13.3,9.43,1,.06,p,p+2.1,"#2b2f32");for(let[et,$]of[[[10.8,4.6],[15.8,4.6]],[[15.8,4.6],[15.8,9.4]],[[15.8,9.4],[10.8,9.4]],[[10.8,9.4],[10.8,4.6]]])Gt(...et,...$);ut(6.5,4.2,6.6,.22,p-.02,p+2.4,"#c9a591",tt),Gt(3.2,4.2,9.8,4.2),ut(6.8,10.4,2.6,.65,p,p+1.05,"#8a5a35"),ut(6.8,10.4,2.7,.75,p+1.05,p+1.1,"#efece4"),ut(7.5,10.4,.36,.06,p+1.1,p+1.4,"#1b2024");for(let et=0;et<4;et++)ut(5.85+et*.22,10.45,.17,.03,p+1.14,p+1.36,["#e0a63a","#3f7fb5","#c9473f","#5a9a5a"][et]),ut(5.85+et*.22,10.45,.04,.03,p+1.1,p+1.15,"#1b1e20");for(let et of[-.9,0,.9]){let $=Ge(6.8+et,10.4);Nt[c].push([$[0],$[1],.42])}let ne=(et,$,N)=>{Ee(F,et,$,.42,p+.12,p+.4,"#c79a62"),Ee(F,et,$,.36,p+.4,p+.46,"#efe6d6");for(let V=-3;V<=3;V++){let o=N+V*.42;ut(et+Math.cos(o)*.4,$+Math.sin(o)*.4,.06,.16,p+.4,p+.86-Math.abs(V)*.05,"#b98a52",F,o)}let Y=Ge(et,$);Nt[c].push([Y[0],Y[1],.42])};ne(4.3,6.2,Math.PI),ne(4.4,7.7,Math.PI*.85),ne(8.5,6.7,0),ut(6.5,5.1,2.2,.8,p+.1,p+.44,"#8f9a94"),ut(6.5,4.7,2.2,.2,p+.44,p+.9,"#8f9a94");for(let et of[-.7,.7]){let $=Ge(6.5+et,5);Nt[c].push([$[0],$[1],.5])}Ee(F,6.5,6.9,.5,p+.36,p+.42,"#8a5a35"),Ee(F,6.5,6.9,.1,p,p+.36,"#3a3f42");{let et=Ge(6.5,6.9);Nt[c].push([et[0],et[1],.5])}for(let[et,$,N]of[[3.5,5,.55],[9.5,5,.6],[10.3,8.7,.45],[2.5,12.9,.55],[15.2,12.9,.6],[.4,-12.9,.5],[15.2,-12.8,.6]]){Ee(F,et,$,.22,p,p+.5,"#e0dbd0",.3);let Y=Ge(et,$);fa[c].push([Y[0],p+.5+N*.55,Y[1],N]),Nt[c].push([Y[0],Y[1],.36])}for(let[et,$,N]of[[1.3,-9.7,1],[1.3,-1.5,1],[1.3,6.7,1],[13.6,-9,1],[-7.3,11.9,0]]){ut(et,$,N?.42:2,N?2:.42,p+.4,p+.46,"#a9754a");for(let Y of[-.8,.8])ut(et+(N?0:Y),$+(N?Y:0),N?.36:.06,N?.06:.36,p,p+.4,"#2b2f32");for(let Y of[-.7,0,.7]){let V=Ge(et+(N?0:Y),$+(N?Y:0));Nt[c].push([V[0],V[1],.24])}}for(let[et,$]of[[1.3,1.4],[14.6,-6]]){ut(et,$,.4,.6,p,p+.42,"#2f78b8"),ut(et,$,.42,.62,p+.42,p+.5,"#f4f4f0");let N=Ge(et,$);Nt[c].push([N[0],N[1],.3])}for(let[et,$,N]of[[-E,-5.6,1],[-E,2.6,1],[1.7,-5.6,0],[1.7,2.6,0],[E,-P,-1],[E,1.5,-1],[-E,-P,1],[-E,P,1]]){ut(et,$,.13,.13,p,p+6.2,"#1b1e20");for(let Y of N?[N]:[-1,1])ut(et+Y*.45,$,.8,.5,p+6.15,p+6.25,"#2b2f32"),ut(et+Y*.5,$,.6,.4,p+6.12,p+6.15,"#fff6dc",ht)}{let et=document.createElement("canvas");et.width=1024,et.height=128;let $=et.getContext("2d");$.fillStyle="#1b1e20",$.fillRect(0,0,1024,128),$.fillStyle="#f3efe6",$.font="italic 800 78px system-ui,sans-serif",$.textAlign="center",$.textBaseline="middle",$.fillText("HYPRGROUND PICKLEBALL",512,68,980);let N=new ki(et);N.colorSpace=ii,N.anisotropy=4;let Y=(V,o,f,R,W)=>{let z=Ge(V-W*f/2,o),L=Ge(V+W*f/2,o),X=f/8;mt.quad([z[0],R,z[1]],[L[0],R,L[1]],[L[0],R+X,L[1]],[z[0],R+X,z[1]],[-Math.sin(v)*W,0,Math.cos(v)*W],Ve,[[0,0],[1,0],[1,1],[0,1]])};ut(5.2,P,4,.1,p+2.7,p+3.25,"#1b1e20");for(let V of[3.2,7.2])T(V,P,3.25);Y(5.2,P+.06,4,p+2.725,1),Y(5.2,P-.06,4,p+2.725,-1),Y(6.5,4.33,4.4,p+1.45,1),Y(6.5,4.07,4.4,p+1.45,-1),_.add(mt.mesh(new fi({map:N,vertexColors:!0,toneMapped:!1}),!1,!1))}_.add(F.mesh(_t.plain),tt.mesh(_t.brick),ht.mesh(_t.glow,!1,!1));let Mn=Q.mesh(_t.net,!1,!1);Mn.renderOrder=2,_.add(Mn)}if(n)for(let c=0;c<x;c++){let _=Te.find(xt=>xt.t===c)||Te.find(xt=>xt.f===c);if(!_)continue;let p=_.t===c?_.hi:_.lo,v=null;for(let xt=1.8;xt<9&&!v;xt+=.4)for(let yt=0;yt<16&&!v;yt++){let ut=p[0]+Math.cos(yt*.3927)*xt,Gt=p[1]+Math.sin(yt*.3927)*xt;Be(c,ut,Gt,.9)&&(v=[ut,Gt])}if(!v)continue;Rt[c].push([v[0],v[1],1.1]);for(let xt of[-.45,0,.45])Nt[c].push([v[0]+xt,v[1],.2]);let E=document.createElement("canvas");E.width=384,E.height=640;let P=E.getContext("2d");P.fillStyle="#f6f5f0",P.fillRect(0,0,384,640),P.fillStyle="#17201f",P.fillRect(0,0,384,74),P.fillStyle="#ffd24a",P.font="800 40px system-ui,sans-serif",P.textBaseline="middle",P.fillText("Level "+t.levels[c].name,18,39);let it=[80,160,990,1500],K=Math.min(364/(it[2]-it[0]),545/(it[3]-it[1])),b=xt=>12+(xt-it[0])*K,F=xt=>84+(xt-it[1])*K,Q=(xt,yt)=>{P.beginPath();for(let ut=0;ut<xt.length;ut+=2)ut?P.lineTo(b(xt[ut]),F(xt[ut+1])):P.moveTo(b(xt[ut]),F(xt[ut+1]));P.closePath(),P.fillStyle=yt,P.fill()};for(let xt of Ke[c])Q(xt[0],"#e2e0d8");for(let xt of Ke[c])for(let yt of xt[1])Q(yt,"#f6f5f0");for(let xt of Pe[c])Q(xt.p,xt.r[0]?i.col[xt.r[5]]||"#ccc":"#cfd3d0"),P.strokeStyle="#0004",P.lineWidth=.8,P.stroke();P.fillStyle="#17201f";for(let xt of vn)xt.l===c&&P.fillRect(b(d(xt.x))-5,F(g(xt.z))-5,10,10);P.fillStyle="#d1342f",P.beginPath(),P.arc(b(d(v[0])),F(g(v[1])),9,0,7),P.fill(),P.strokeStyle="#fff",P.lineWidth=3,P.stroke(),P.fillStyle="#d1342f",P.font="800 22px system-ui,sans-serif",P.fillText("You are here",18,618);let tt=new ki(E);tt.colorSpace=ii,tt.anisotropy=4;let ht=m[c],mt=new Ce,Ct=new Ce;mt.box(v[0],v[1],1.16,.12,0,ht,ht+2.1,Vi);for(let xt of[-1,1])Ct.quad([v[0]-xt*.52,ht+.3,v[1]+xt*.066],[v[0]+xt*.52,ht+.3,v[1]+xt*.066],[v[0]+xt*.52,ht+2.03,v[1]+xt*.066],[v[0]-xt*.52,ht+2.03,v[1]+xt*.066],[0,0,xt],Ve,[[0,0],[1,0],[1,1],[0,1]]);ve[c].add(mt.mesh(_t.plain),Ct.mesh(new fi({map:tt,vertexColors:!0,toneMapped:!1}),!1,!1))}let ln=c=>{let _=vs(c*991+5),p=[],v=[],E=[],P=54;for(let K=0;K<P;K++){let b=_()*2-.75,F=_()*Math.PI*2,Q=Math.sqrt(Math.max(.05,1-Math.min(1,b*b))),tt=.55+_()*.42,ht=We(Math.cos(F)*Q*tt,li(b,-.6,1)*.62*tt,Math.sin(F)*Q*tt),mt=We(_()-.5,_()-.5,_()-.5).normalize(),Ct=We(_()-.5,_()-.5,_()-.5).cross(mt).normalize(),xt=.3+_()*.16,yt=ht.clone().add(We(0,.35,0)).normalize();for(let[ut,Gt]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let Ee=ht.clone().addScaledVector(mt,ut*xt).addScaledVector(Ct,Gt*xt);p.push(Ee.x,Ee.y,Ee.z),v.push(yt.x,yt.y,yt.z),E.push((ut+1)/2,(Gt+1)/2)}}let it=new Ci;return it.setAttribute("position",new Cn(p,3)),it.setAttribute("normal",new Cn(v,3)),it.setAttribute("uv",new Cn(E,2)),it},Nn=[ln(1),ln(2),ln(3)],$e=new $s(.55,1,1,6);$e.translate(0,.5,0);let En=new _i({map:H.leaf,alphaTest:.4,side:Pi}),hi=new _i,Kn=["#a9aeb2","#93a09a","#b79f8c","#a3a8b4","#6e5a48"].map(A);En.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let jn=["#6b9440","#527f36","#7fa548","#466f31","#8aa850","#5d8a45"].map(A),Ni=[0,1].map(c=>{let _=vs(c*77+9),p=[],v=[],E=[];for(let it=0;it<24;it++){let K=_()*6.283,b=_()*1.3-.3,F=Math.sqrt(Math.max(.1,1-b*b))*(.35+_()*.5),Q=We(Math.cos(K)*F,b*.7,Math.sin(K)*F),tt=We(Math.cos(K+1.57),_()-.5,Math.sin(K+1.57)).normalize(),ht=We(Math.cos(K)*.5,.9,Math.sin(K)*.5).normalize(),mt=c?.5:.36,Ct=Q.clone().add(We(0,.6,0)).normalize();for(let[xt,yt]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let ut=Q.clone().addScaledVector(tt,xt*mt).addScaledVector(ht,yt*mt);p.push(ut.x,Math.max(-.5,ut.y),ut.z),v.push(Ct.x,Ct.y,Ct.z),E.push((xt+1)/2,(yt+1)/2)}}let P=new Ci;return P.setAttribute("position",new Cn(p,3)),P.setAttribute("normal",new Cn(v,3)),P.setAttribute("uv",new Cn(E,2)),P}),qe=[H.leaf,H.big].map(c=>{let _=new _i({map:c,alphaTest:.4,side:Pi});return _.onBeforeCompile=En.onBeforeCompile,_}),Oi=["#7fa84e","#5f8a3c","#94b85c","#4f7a38"].map(A);function Bn(c,_){let p=new yn,v=new Ri,E=We(0,1,0);[0,1].forEach(P=>{let it=c.filter((b,F)=>F%5<2?P:!P);if(!it.length)return;let K=new xi(Ni[P],qe[P],it.length);it.forEach((b,F)=>{p.compose(We(b[0],b[1],b[2]),v.setFromAxisAngle(E,F*1.7),We(b[3],b[3],b[3])),K.setMatrixAt(F,p),K.setColorAt(F,Oi[F%4])}),K.receiveShadow=!0,_.add(K)})}function Us(c,_,p=!0){if(!c.length)return;let v=new yn,E=new Ri,P=We(0,1,0),it=new xi($e,hi,c.length);c.forEach((K,b)=>{let F=K.h||K[3]*1.9,Q=K.h?.13+K[3]*.02:K[3]*.055+.03;v.compose(We(K[0],K[1],K[2]),E.setFromAxisAngle(P,b),We(Q,F,Q)),it.setMatrixAt(b,v),it.setColorAt(b,K.h?Kn[b%4]:Kn[4])}),it.castShadow=p,_.add(it),Nn.forEach((K,b)=>{let F=c.filter((tt,ht)=>ht%3===b);if(!F.length)return;let Q=new xi(K,En,F.length);F.forEach((tt,ht)=>{v.compose(We(tt[0],tt[1]+(tt.h||tt[3]*2),tt[2]),E.setFromAxisAngle(P,ht*2.4),We(tt[3],tt[3]*(.95+un()*.3),tt[3])),Q.setMatrixAt(ht,v),Q.setColorAt(ht,jn[un()*6|0])}),Q.castShadow=p,Q.receiveShadow=!0,_.add(Q)})}for(let c=0;c<x;c++){let _=ri.filter(p=>p[4]===c);if(Us(_,ve[c]),n&&_.length)for(let p of _)for(let v=0;v<7;v++){let E=un()*7,P=.8+un()*3.2,it=p[0]+Math.cos(E)*P,K=p[2]+Math.sin(E)*P,b=.45+un()*.55;Be(c,it,K,b*.7)&&!Ae(c,it,K)&&!(c===2&&Re(it,K,b))&&(t.levels[c].flats||[]).some(F=>F[0]===1&&!/Pickle/.test(F[2])&&Di(F[1],d(it),g(K)))&&(fa[c].push([it,m[c]+b*.5,K,b]),b>.7&&Nt[c].push([it,K,b*.5]))}Bn(fa[c],ve[c])}let Ai=Te.filter(c=>!c.st).reduce((c,_)=>c+Math.ceil(_.run/.4)+1,0),hs=Ai?new xi(tr,new _i({map:(()=>{let c=document.createElement("canvas");c.width=c.height=64;let _=c.getContext("2d");_.fillStyle="#6a7276",_.fillRect(0,0,64,64),_.fillStyle="#3f4649";for(let v=2;v<64;v+=4)_.fillRect(0,v,64,2);_.fillStyle="#ffd24a",_.fillRect(0,0,5,64),_.fillRect(0,0,64,3),_.fillRect(0,61,64,3);let p=new ki(c);return p.colorSpace=ii,p})()}),Ai):null;hs&&(hs.frustumCulled=!1,k.add(hs)),Te.filter(c=>c.st).forEach(c=>{let _=[],p=new Yn,v=new Ce,E=new Ce,P=m[c.f],it=Math.ceil(c.rise/.172),K=c.an,b=(yt,ut,Gt)=>[c.x+c.dx*yt-c.dz*ut,Gt,c.z+c.dz*yt+c.dx*ut],F=c.run/2,Q=c.w/2,tt=A(c.hedge?"#b4b9b8":"#c9c5bb"),ht=A("#4b5054");for(let yt=0;yt<it;yt++){let ut=b(-F+(yt+.5)*c.run/it,0,0),Gt=P+(yt+1)*c.rise/it;if(v.box(ut[0],ut[2],c.run/it*1.12,c.w,K,Gt-(c.hedge?.045:.09),Gt,tt),c.hedge)for(let Ee of[-.6,-.2,.2,.6]){let T=b(-F+(yt+.5)*c.run/it,Ee,0);v.box(T[0],T[2],c.run/it*1,.02,K,Gt,Gt+.004,A("#7d8482"))}}for(let yt of[-1,1]){v.beam(b(-F,yt*Q,P+.02),b(F,yt*Q,P+c.rise-.12),.16,A("#8f918c")),v.beam(b(-F,yt*Q,P+1.05),b(F,yt*Q,P+c.rise+1),.055,ht);for(let ut=0;ut<=1.001;ut+=1/Math.max(2,Math.round(c.run/1.5)))v.beam(b(-F+c.run*ut,yt*Q,P+c.rise*ut),b(-F+c.run*ut,yt*Q,P+c.rise*ut+1.02),.045,ht);if(!c.hedge)E.quad(b(-F,yt*Q,P+.15),b(F,yt*Q,P+c.rise+.1),b(F,yt*Q,P+c.rise+.97),b(-F,yt*Q,P+1),[-c.dz*yt,0,c.dx*yt],Ve);else for(let ut=-.02;ut<1;ut+=.085)for(let Gt of[.35,1.05]){let Ee=b(-F+c.run*ut+.3,yt*(Q+(Gt<1?.5:.75)),0);_.push([Ee[0],P+c.rise*ut+Gt+.1,Ee[2],.62+ut*37%1*.2])}}Bn(_,p);{let yt=b(-F-.3,Q+(c.hedge?1.5:.75),0);v.box(yt[0],yt[2],.05,.05,0,P,P+1.25,ht)}p.add(v.mesh(_t.plain));let mt=E.mesh(_t.net,!1,!1);mt&&(mt.renderOrder=2,p.add(mt)),p.l=[c.f,c.t],c.g=p,k.add(p);let Ct=(yt,ut)=>{let Gt=b(yt,ut,0);return[Gt[0],Gt[2]]},xt=Math.min(F,-F+c.run*Math.min(1,2.5/c.rise));for(let yt of[-Q-.1,Q+.1])ze[c.f].push([...Ct(-F-.3,yt),...Ct(xt,yt)]),ze[c.t].push([...Ct(F-.4,yt),...Ct(F+.3,yt)]);ze[c.f].push([...Ct(xt,-Q-.1),...Ct(xt,Q+.1)]),ze[c.t].push([...Ct(F-.4,-Q-.1),...Ct(F-.4,Q+.1)]),kt(c.f,["stairs","Up to Level "+t.levels[c.t].name,c.hedge?"Centre Court":"Tree houses"],...(yt=>[yt[0],P+1.25,yt[2]])(b(-F-.3,Q+(c.hedge?1.5:.75),0)),.95,Math.atan2(-c.dx,-c.dz),!0)}),Te.filter(c=>!c.st).forEach(c=>{let _=new Yn,p=new Ce,v=new Ce,E=[-c.dz,0,c.dx],P=(qt,pe,xe)=>[c.x+c.dx*qt+E[0]*pe,xe,c.z+c.dz*qt+E[2]*pe],it=m[c.f],K=m[c.t],b=c.run/2,F=c.w/2,Q=A("#aab2b5"),tt=A("#1c1e20");p.quad(P(-b,-F-.15,it-.27),P(-b,F+.15,it-.27),P(b,F+.15,K-.75),P(b,-F-.15,K-.75),[-c.dx*.4,-.9,-c.dz*.4],A("#8b8f8e"));for(let qt of[-1,1]){let pe=qt*(F+.15),xe=qt*F,De=[E[0]*qt,0,E[2]*qt];p.quad(P(-b,pe,it-.27),P(b,pe,K-.75),P(b,pe,K+.25),P(-b,pe,it+.25),De,Q),p.quad(P(-b,pe,it+.25),P(b,pe,K+.25),P(b,xe,K+.25),P(-b,xe,it+.25),[0,1,0],Q),p.quad(P(-b,xe,it),P(b,xe,K),P(b,xe,K+.25),P(-b,xe,it+.25),[-De[0],0,-De[2]],Q);let ne=qt*(F+.07);v.quad(P(-b,ne,it+.25),P(b,ne,K+.25),P(b,ne,K+.95),P(-b,ne,it+.95),De,Ve);for(let[Mn,et,$,N]of[[-b-1,-b,it,it],[-b,b,it,K],[b,b+1,K,K]]){v.quad(P(Mn,ne,$+.1),P(et,ne,N+.1),P(et,ne,N+.95),P(Mn,ne,$+.95),De,Ve),p.quad(P(Mn,ne-.05,$+1),P(et,ne-.05,N+1),P(et,ne+.05,N+1),P(Mn,ne+.05,$+1),[0,1,0],tt);for(let Y of[-1,1])p.quad(P(Mn,ne+Y*.05,$+.92),P(et,ne+Y*.05,N+.92),P(et,ne+Y*.05,N+1),P(Mn,ne+Y*.05,$+1),[E[0]*Y,0,E[2]*Y],tt)}}for(let[qt,pe]of[[-b-.5,it],[b+.5,K]])p.quad(P(qt-.5,-F,pe+.03),P(qt+.5,-F,pe+.03),P(qt+.5,F,pe+.03),P(qt-.5,F,pe+.03),[0,1,0],A("#c3cacc"));let ht=new Ce;for(let[qt,pe]of[[-b-.02,it],[b+.02,K]]){ht.quad(P(qt-.05,-F,pe+.036),P(qt+.05,-F,pe+.036),P(qt+.05,F,pe+.036),P(qt-.05,F,pe+.036),[0,1,0],A("#ffd24a"));for(let xe of[-.3,-.15,0,.15,.3])p.quad(P(qt-.9*Math.sign(-qt),xe-.02,pe+.034),P(qt-.12*Math.sign(-qt),xe-.02,pe+.034),P(qt-.12*Math.sign(-qt),xe+.02,pe+.034),P(qt-.9*Math.sign(-qt),xe+.02,pe+.034),[0,1,0],A("#8c9599"))}for(let qt of[-1,1]){let pe=qt*(F+.015);ht.quad(P(-b,pe,it+.2),P(b,pe,K+.2),P(b,pe,K+.235),P(-b,pe,it+.235),[E[0]*-qt,0,E[2]*-qt],A("#e9f6ff"))}for(let[qt,pe,xe,De]of[[-b-1.1,c.f,["up","Up to Level "+t.levels[c.t].name,c.belt?"Travelator":"Escalator"],-1],[b+1.1,c.t,["down","Down to Level "+t.levels[c.f].name,c.belt?"Travelator":"Escalator"],1]]){let ne=P(qt,0,0),Mn=m[pe],et=Ue(pe,d(ne[0]),g(ne[2])),$=Math.atan2(c.dx*De,c.dz*De),N=Math.min(et?et-.3:99,Mn+3),Y=Math.min(Mn+2.3,N-.34);kt(pe,xe,ne[0],Y,ne[2],1.7,$,!1);let V=-$;p.box(ne[0]-Math.sin($)*.025,ne[2]-Math.cos($)*.025,1.74,.045,V,Y-.015,Y+.334,A("#17201f"));for(let o of[-.8,.8]){let f=P(qt,o*.98,0);et?p.box(f[0],f[2],.03,.03,V,Y+.33,et-.27,A("#3a3f42")):p.box(f[0],f[2],.06,.06,V,Mn,Y+.3,A("#3a3f42"))}}_.add(p.mesh(_t.plain),ht.mesh(_t.glow,!1,!1));let mt=v.mesh(_t.glass,!1,!1);mt.renderOrder=3,_.add(mt),_.l=[c.f,c.t],c.g=_,k.add(_);let Ct=-b+c.run*li(1-2.6/c.rise,0,.5)-.1,xt=F+.42,yt=m[c.t],ut=new Ce,Gt=new Ce,Ee=(qt,pe)=>{let xe=P(qt,pe,0);return[xe[0],xe[2]]};for(let[qt,pe]of[[[Ct,-xt],[b-.1,-xt]],[[Ct,xt],[b-.1,xt]],[[Ct,-xt],[Ct,xt]]]){let xe=Ee(...qt),De=Ee(...pe),ne=Math.hypot(De[0]-xe[0],De[1]-xe[1]),Mn=Math.atan2(De[1]-xe[1],De[0]-xe[0]);Gt.quad([xe[0],yt+.1,xe[1]],[De[0],yt+.1,De[1]],[De[0],yt+1.05,De[1]],[xe[0],yt+1.05,xe[1]],[Math.sin(Mn),0,-Math.cos(Mn)],Ve),ut.box((xe[0]+De[0])/2,(xe[1]+De[1])/2,ne,.06,Mn,yt+1.05,yt+1.11,Vi),ut.box((xe[0]+De[0])/2,(xe[1]+De[1])/2,ne,.1,Mn,yt,yt+.1,Ns);for(let et of[xe,De])ut.box(et[0],et[1],.06,.06,Mn,yt,yt+1.08,Vi);ze[c.t].push([...xe,...De])}let T=Gt.mesh(_t.net,!1,!1);T.renderOrder=2,ve[c.t].add(T,ut.mesh(_t.plain));let Jt=Math.min(b,-b+c.run*Math.min(1,2.85/c.rise));for(let qt of[-F-.2,F+.2])ze[c.f].push([...Ee(-b-1,qt),...Ee(Jt,qt)]),ze[c.t].push([...Ee(b-.1,qt),...Ee(b+1,qt)]);ze[c.f].push([...Ee(Jt,-F-.2),...Ee(Jt,F+.2)])});let us=[];if(n&&n.canopy){let c=n.canopy.map(p=>[h(p[0]),u(p[1])]),_=[c.reduce((p,v)=>p+v[0],0)/4,c.reduce((p,v)=>p+v[1],0)/4];for(let p of[0,2]){let v=(c[p][0]+_[0])/2,E=(c[p][1]+_[1])/2,P=n.top-1.3,it=new Ce,K=new Ce;it.box(v,E,.1,.1,0,P+.15,n.top+3,A("#d9dcda")),it.box(v,E,.5,.5,.4,P-.1,P+.3,A("#c9cdcb")),fe.add(it.mesh(_t.plain));for(let F=0;F<6;F++){let Q=F*Math.PI/3;K.box(Math.cos(Q)*1.9,Math.sin(Q)*1.9,3.5,.26,Q,0,.03,A("#4a4e50")),K.box(Math.cos(Q)*3.56,Math.sin(Q)*3.56,.2,.27,Q,0,.035,A("#e9c33a"))}let b=new Yn;b.add(K.mesh(_t.plain)),b.position.set(v,P,E),fe.add(b),us.push(b)}}be();let Fs=new yn,kn=new Ri,bi=new yn().makeScale(0,0,0);function Ui(c){if(!hs)return;let _=Math.max(0,Math.min(.2,c-(Ui.t||0)));Ui.t=c;let p=0;for(let v of Te){if(v.st)continue;v.off+=_*.62*v.way;let E=Math.ceil(v.run/.4)+1,P=E*.4;kn.setFromAxisAngle(We(0,1,0),-v.an);for(let it=0;it<E;it++){let K=((it*.4+v.off)%P+P)%P,b=K/v.run;!v.g.visible||b>1?hs.setMatrixAt(p++,bi):(Fs.compose(We(v.x+v.dx*(K-v.run/2),m[v.f]+v.rise*b-(v.belt?.13:.16),v.z+v.dz*(K-v.run/2)),kn,We(v.belt?.41:.38,.2,v.w-.04)),hs.setMatrixAt(p++,Fs))}}hs.instanceMatrix.needsUpdate=!0}Ui(0);let Hn=null,yi=null,Bi=null,vl=(c,_,p)=>{if(!Hn||cn&&cn.stuck>2.5)return null;let v=null;for(let E of Hn.V1)if(E.lp.l===c&&Math.abs(E.x-_)<4&&Math.abs(E.z-p)<4){v=v||[];let P=Math.cos(E.an),it=Math.sin(E.an);if(E.bike)v.push([E.x,E.z,.5]);else for(let K of[-1.45,0,1.45])v.push([E.x+P*K,E.z+it*K,.92])}return v},If=[],Lf=new fi({color:"#f3f0e4"}),Hh=[];function o0(c){let _=new Ce,p=new Ce,v=new Ce,E={},P=A("#f3f3ee"),it=$=>E[$]||(E[$]=new Ce),K=c.roads.map(($,N)=>{let Y=D($[4]),V=[];for(let W=0;W<Y.length;W+=2)V.push([Y[W],Y[W+1]]);let o=0,f=[0];for(let W=1;W<V.length;W++)f.push(o+=Math.hypot(V[W][0]-V[W-1][0],V[W][1]-V[W-1][1]));let R=V.map((W,z)=>{let L=V[Math.max(0,z-1)],X=V[Math.min(V.length-1,z+1)],Z=Math.hypot(X[0]-L[0],X[1]-L[1])||1;return[-(X[1]-L[1])/Z,(X[0]-L[0])/Z]});return{i:N,n:$[0],w:$[1],lanes:$[2],one:$[3],P:V,at:f,L:o,nr:R}}),b=($,N,Y)=>{let V=1;for(;V<$.at.length-1&&$.at[V]<N;)V++;let o=li((N-$.at[V-1])/($.at[V]-$.at[V-1]||1),0,1),f=$.P[V-1],R=$.P[V],W=[$.nr[V-1][0]+($.nr[V][0]-$.nr[V-1][0])*o,$.nr[V-1][1]+($.nr[V][1]-$.nr[V-1][1])*o];return[f[0]+(R[0]-f[0])*o+W[0]*Y,f[1]+(R[1]-f[1])*o+W[1]*Y,Math.atan2(R[1]-f[1],R[0]-f[0])]},F=($,N,Y,V=-1)=>K.some(o=>o.i!==V&&o.P.some((f,R)=>{if(!R)return!1;let W=o.P[R-1],z=f[0]-W[0],L=f[1]-W[1],X=li((($-W[0])*z+(N-W[1])*L)/(z*z+L*L||1),0,1);return Math.hypot($-W[0]-z*X,N-W[1]-L*X)<o.w/2+Y})),Q=($,N,Y,V,o,f,R=0,W=1e9)=>{for(let z=1;z<N.P.length;z++){let L=N.P[z-1],X=N.P[z],Z=N.nr[z-1],ct=N.nr[z],rt=(Kt,Dt,Bt)=>[Kt[0]+Dt[0]*Bt,o,Kt[1]+Dt[1]*Bt],dt=[rt(L,Z,Y),rt(X,ct,Y),rt(X,ct,V),rt(L,Z,V)];$.quad(...dt,[0,1,0],f,dt.map(Kt=>[Kt[0],Kt[2]]))}},tt=D(c.pave);_.flat(tt,[],-.1,!0,A("#b9b5aa"));for(let[$,N]of c.land)it(N===1?"road":"grass").flat(D($),[],N===0?-.085:-.1,!0,A(["#79a552","#c3a277","#b7b894"][N]));for(let $ of K){Q(_,$,-$.w/2-1.9,$.w/2+1.9,-.08,A("#c9c4b8")),Q(p,$,-$.w/2,$.w/2,-.055+$.i*.0015,A("#6c6f72"));let N=$.w/2,Y=($.w-.8)/$.lanes;for(let V=1;V<$.L-1;V+=2){let o=(f,R,W)=>{let z=b($,V,f),L=b($,Math.min($.L,V+R),f),X=(z[0]+L[0])/2,Z=(z[1]+L[1])/2;if(F(X,Z,.6,$.i))return;let ct=[-Math.sin(z[2])*W,Math.cos(z[2])*W];v.quad([z[0]-ct[0],-.015,z[1]-ct[1]],[L[0]-ct[0],-.015,L[1]-ct[1]],[L[0]+ct[0],-.015,L[1]+ct[1]],[z[0]+ct[0],-.015,z[1]+ct[1]],[0,1,0],P)};if($.w>6&&(o(-N+.4,2.05,.06),o(N-.4,2.05,.06)),Math.round(V)%7<2)for(let f=1;f<$.lanes;f++)o(-N+.4+Y*f,2.6,.07)}}let ht=[h(c.lights[0]),u(c.lights[1])],mt=K.filter($=>$.w>10);for(let $ of mt){let N=1e9,Y=0;for(let z=0;z<$.L;z+=2){let L=b($,z,0),X=Math.hypot(L[0]-ht[0],L[1]-ht[1]);X<N&&(N=X,Y=z)}$.stop=Y-19;let V=b($,$.stop+1.5,0),o=[Math.cos(V[2]),Math.sin(V[2])],f=[-o[1],o[0]],R=(z,L,X,Z)=>{let ct=(rt,dt)=>[V[0]+o[0]*rt+f[0]*dt,-.012,V[1]+o[1]*rt+f[1]*dt];v.quad(ct(z,X),ct(L,X),ct(L,Z),ct(z,Z),[0,1,0],P)};R(-.3,.2,-$.w/2+.5,$.w/2-.5);for(let z=-$.w/2+.6;z<$.w/2-.5;z+=1.1)R(1.6,4.6,z,z+.55);let W=b($,$.stop+2,-$.w/2-1.1);_.box(W[0],W[1],.16,.16,0,-.1,5.6,Vi),_.box(W[0]+f[0]*2.2,W[1]+f[1]*2.2,.12,4.6,V[2],5.5,5.62,Vi);for(let z of[1.8,4.2])_.box(W[0]+f[0]*z,W[1]+f[1]*z,.3,.38,V[2],4.7,5.5,A("#181b1d"));$.sig=[W[0]+f[0]*4.2-o[0]*.22,W[1]+f[1]*4.2-o[1]*.22]}let Ct=mt.map($=>{let N=new ni(new _s(.17,8,6),new fi({color:"#28d35c",toneMapped:!1}));return N.position.set($.sig[0],5.2,$.sig[1]),k.add(N),N}),xt=new Ce,yt=new Ce,ut=c.near.map($=>{let N=D($[0]),Y=N.length/2,V=$[1],o=[0,1,2,3].map(z=>[N[z*2],N[z*2+1]]),f=[o.reduce((z,L)=>z+L[0],0)/4,o.reduce((z,L)=>z+L[1],0)/4];for(let z=0;z<Y;z++){let L=o[z],X=o[(z+1)%Y],Z=We((L[0]+X[0])/2-f[0],0,(L[1]+X[1])/2-f[1]).normalize();xt.quad([L[0],-.1,L[1]],[X[0],-.1,X[1]],[X[0],V,X[1]],[L[0],V,L[1]],[Z.x,0,Z.z],$[2]?A("#f0e6d2"):Ve),If.push([L[0],L[1],X[0],X[1]])}if($[2]){let z=Math.hypot(o[1][0]-o[0][0],o[1][1]-o[0][1])>=Math.hypot(o[2][0]-o[1][0],o[2][1]-o[1][1]),L=z?o:[o[1],o[2],o[3],o[0]],X=L.map(Zt=>[f[0]+(Zt[0]-f[0])*1.08,f[1]+(Zt[1]-f[1])*1.08]),Z=(Zt,se,Wt)=>[Zt[0]+(se[0]-Zt[0])*Wt,Zt[1]+(se[1]-Zt[1])*Wt],ct=Z(L[0],L[3],.5),rt=Z(L[1],L[2],.5),dt=Math.hypot(L[3][0]-L[0][0],L[3][1]-L[0][1]),Kt=Math.hypot(rt[0]-ct[0],rt[1]-ct[1]),Dt=Math.min(.45,dt/2/Kt),Bt=Z(ct,rt,Dt),Se=Z(ct,rt,1-Dt),zt=V+dt*.24,Ut=A("#b9694a"),At=(Zt,se)=>[Zt[0],se,Zt[1]],Vt=(Zt,se)=>{let Wt=We((Zt[0]+se[0])/2-f[0],0,(Zt[1]+se[1])/2-f[1]).normalize();return[Wt.x*.45,.89,Wt.z*.45]};yt.quad(At(X[0],V),At(X[1],V),At(Se,zt),At(Bt,zt),Vt(X[0],X[1]),Ut),yt.quad(At(X[2],V),At(X[3],V),At(Bt,zt),At(Se,zt),Vt(X[2],X[3]),Ut),yt.tri(At(X[1],V),At(X[2],V),At(Se,zt),Vt(X[1],X[2]),[0,0],[dt,0],[dt/2,5],Ut),yt.tri(At(X[3],V),At(X[0],V),At(Bt,zt),Vt(X[3],X[0]),[0,0],[dt,0],[dt/2,5],Ut)}else _.flat(N,[],V,!0,A("#c9cac6")),_.box(f[0],f[1],5,4,.1,V,V+2.5,Ms[1]);let R=o.map(z=>z[0]),W=o.map(z=>z[1]);return[Math.min(...R)-3,Math.min(...W)-3,Math.max(...R)+3,Math.max(...W)+3]}),Gt=c.pave,Ee=c.land.map($=>$[0]),T=($,N,Y)=>!(n.suites&&Math.hypot($-h(n.suites.sign[0]),N-u(n.suites.sign[1]))<9.5)&&!F($,N,Y)&&!Di(Gt,d($),g(N))&&!ut.some(V=>$>V[0]-Y&&$<V[2]+Y&&N>V[1]-Y&&N<V[3]+Y),Jt=[],qt=[];for(let $ of K)if($.w>=8&&$.L>60)for(let N=4,Y=0;N<$.L;N+=10.5,Y++)for(let V of $.one&&$.w>10?[-1,1]:[-1,1]){let o=b($,N+un()*3,V*($.w/2+3.8));if(T(o[0],o[1],1.6)&&!Ee.some((f,R)=>c.land[R][1]===0&&Di(f,d(o[0]),g(o[1])))&&Jt.push([o[0],-.1,o[1],1.9+un()*1.3]),Y%3===1&&V<0){let f=b($,N,-($.w/2+1));F(f[0],f[1],.4)||qt.push([f[0],f[1],f[2]])}}let pe=vs(99);for(let $ of c.woods){let N=D($),Y=N.filter((L,X)=>!(X%2)),V=N.filter((L,X)=>X%2),o=Math.min(...Y),f=Math.max(...Y),R=Math.min(...V),W=Math.max(...V),z=(f-o)*(W-R)/(M?85:52);for(let L=0;L<z;L++){let X=o+pe()*(f-o),Z=R+pe()*(W-R);Di(N,X,Z)&&T(X,Z,4)&&Jt.push([X,-.1,Z,2.6+pe()*2.4])}}let xe=D(c.pave),De=[h(513+(-113*.685+1.1)/.192),u(763+(213*.685+38.7)/.192)];Jt.push([De[0],-.1,De[1],6.5]),_.flat(Array.from({length:48},($,N)=>N%2?De[1]+Math.sin((N>>1)*Math.PI/12)*17.5:De[0]+Math.cos((N>>1)*Math.PI/12)*17.5),[],-.03,!0,A("#8fae66"));let ne=new Yn;if(Us(Jt,ne,!0),k.add(ne),qt.length){let $=new xi(tr,new _i({color:"#7c8488"}),qt.length*2),N=new xi(tr,Lf,qt.length),Y=new yn,V=new Ri,o=We(0,1,0);qt.forEach((f,R)=>{let W=[-Math.sin(f[2]),Math.cos(f[2])];V.setFromAxisAngle(o,-f[2]),Y.compose(We(f[0],4.4,f[1]),V,We(.14,9,.14)),$.setMatrixAt(R*2,Y),Y.compose(We(f[0]+W[0]*1.2,8.9,f[1]+W[1]*1.2),V,We(.1,.1,2.5)),$.setMatrixAt(R*2+1,Y),Y.compose(We(f[0]+W[0]*2.2,8.82,f[1]+W[1]*2.2),V,We(.3,.08,.9)),N.setMatrixAt(R,Y)}),k.add($,N)}for(let $=0;$<c.stops.length;$+=2){let N=h(c.stops[$]),Y=u(c.stops[$+1]),V=$?Math.PI/2:0;_.box(N,Y,5,1.9,V,2.5,2.65,A("#2f7d6b")),_.box(N,Y,3.6,.5,V,.35,.45,A("#a9805a"));for(let o of[-2.2,2.2])_.box(N+Math.cos(V)*o,Y+Math.sin(V)*o,.1,.1,V,-.1,2.5,Vi)}let Mn=new Set,et=[];for(let $ of K)if($.n&&!(Mn.has($.n)&&!/Bestari|Multimedia/.test($.n))&&!et.some(N=>N[0]===$.n)){Mn.add($.n),et.push([$.n]);let N=document.createElement("canvas");N.width=512,N.height=64;let Y=N.getContext("2d");Y.font="700 44px system-ui",Y.textAlign="center",Y.textBaseline="middle",Y.lineWidth=9,Y.lineJoin="round",Y.strokeStyle="#ffffffe6",Y.strokeText($.n,256,33),Y.fillStyle="#26323a",Y.fillText($.n,256,33);let V=new ki(N);V.colorSpace=ii,V.anisotropy=8;let o=new ni(new na(56,7),new fi({map:V,transparent:!0,depthWrite:!1,toneMapped:!1})),f=b($,$.L*(/Sepang/.test($.n)?.5:.56),0);o.rotation.set(-Math.PI/2,0,-f[2],"YXZ"),o.rotation.set(-Math.PI/2,0,0),o.rotateZ(-f[2]),o.position.set(f[0],.25,f[1]),o.renderOrder=5,o.an=f[2],Hh.push(o),k.add(o)}return k.add(...[_.mesh(_t.wall),p.mesh(_t.road,!1),v.mesh(_t.plain,!1),xt.mesh(S(H.tower)),yt.mesh(_t.tile),...Object.entries(E).map(([$,N])=>N.mesh(_t[$],!1))].filter(Boolean)),{cars($,N){let Y=[];for(let L of K)if(L.w>=7&&L.L>90&&L.i!==13)for(let X=0;X<L.lanes;X++){let Z=(L.w-.8)/L.lanes,ct=!L.one&&X>=L.lanes/2,rt=-L.w/2+.4+Z*(X+.5),dt=[];for(let Kt=un()*40;Kt<L.L-8;Kt+=26+un()*75)dt.push({q:L,off:rt,back:ct,s:Kt,v:9,bike:un()<.24,top:(L.w>10?13:8)*(.8+un()*.35)});dt.sort((Kt,Dt)=>Dt.s-Kt.s),dt.forEach((Kt,Dt)=>{Kt.row=dt}),Y.push(...dt)}let V=Y.filter(L=>!L.bike),o=Y.filter(L=>L.bike),f=$(V.map(()=>[0,-.05,0,0]),k),R=N(o.map(()=>[0,-.05,0,0]),k);if(!f)return;V.forEach((L,X)=>{L.n=X}),o.forEach((L,X)=>{L.n=X});let W=[...new Set(Y.map(L=>L.row))],z=0;Bi=L=>{z=(z+L)%34;let X=Z=>/Multimedia/.test(Z.n)?z<14:z>17&&z<31;Ct.forEach((Z,ct)=>Z.material.color.set(X(mt[ct])?"#28d35c":"#ff3b30"));for(let Z of W){Z.sort((ct,rt)=>rt.s-ct.s);for(let ct=0;ct<Z.length;ct++){let rt=Z[ct],dt=rt.q,Kt=ct?Z[ct-1].s-7.5:1e9;dt.stop>0&&!X(dt)&&rt.s<=dt.stop-2.4&&(Kt=Math.min(Kt,dt.stop-2.4));let Dt=Kt-rt.s,Bt=Dt<1?0:Math.min(rt.top,Dt*.9);rt.v+=li(Bt-rt.v,-9*L,3.5*L),Dt<.4&&(rt.v=0),rt.s+=Math.max(0,rt.v)*L,rt.s>dt.L-1&&Z[Z.length-1].s>14?(rt.s=0,rt.v=rt.top):rt.s>dt.L-1&&(rt.s=dt.L-1);let Se=b(dt,rt.back?dt.L-rt.s:rt.s,rt.off);(rt.bike?R:f)(rt.n,Se[0],-.05,Se[1],Se[2]+(rt.back?Math.PI:0))}}f.done(),R&&R.done()},Bi(.02)}}}if(n){let c=new Ce,_=new Ce,p=new Ce,v=new Ce,E=A("#c27a56"),P=A("#34363b");for(let[N,Y]of n.roofs){let[V,o,f,R]=N.map(Dt=>[h(Dt[0]),u(Dt[1])]),W=(Dt,Bt)=>[Dt[0]+(Bt[0]-Dt[0])*.27,Dt[1]+(Bt[1]-Dt[1])*.27],z=W(V,f),L=W(o,R),X=(Dt,Bt)=>[(Dt[0]+Bt[0])/2,(Dt[1]+Bt[1])/2],Z=X(z,f),ct=X(L,R),rt=Y+.35,dt=Y+3.3,Kt=(Dt,Bt)=>[Dt[0]+(Dt[0]-Bt[0])*.1,Dt[1]+(Dt[1]-Bt[1])*.1];for(let[Dt,Bt]of[[Kt(z,Z),Kt(L,ct)],[Kt(f,Z),Kt(R,ct)]]){let Se=Math.hypot(Bt[0]-Dt[0],Bt[1]-Dt[1]),zt=Math.hypot(Dt[0]-Z[0],Dt[1]-Z[1]),Ut=Math.hypot(zt,3.4),At=We(Dt[0]-Z[0],0,Dt[1]-Z[1]).normalize().multiplyScalar(.55);c.quad([Dt[0],rt-.3,Dt[1]],[Bt[0],rt-.3,Bt[1]],[ct[0],dt,ct[1]],[Z[0],dt,Z[1]],[At.x,.83,At.z],E,[[0,0],[Se,0],[Se,Ut],[0,Ut]]);let Vt=Math.max(1,Math.round(Se/6.7));for(let Zt=0;Zt<=Vt;Zt++){let se=Zt/Vt,Wt=[Dt[0]+(Bt[0]-Dt[0])*se,Dt[1]+(Bt[1]-Dt[1])*se],J=[Z[0]+(ct[0]-Z[0])*se,Z[1]+(ct[1]-Z[1])*se],Tt=(Bt[0]-Dt[0])/Se*.42,$t=(Bt[1]-Dt[1])/Se*.42;c.quad([Wt[0]-Tt,rt-.22,Wt[1]-$t],[Wt[0]+Tt,rt-.22,Wt[1]+$t],[J[0]+Tt,dt+.1,J[1]+$t],[J[0]-Tt,dt+.1,J[1]-$t],[At.x,.83,At.z],P)}}for(let[Dt,Bt,Se]of[[z,f,Z],[L,R,ct]]){let zt=We(Dt[1]-Bt[1],0,Bt[0]-Dt[0]).normalize();_.tri([Dt[0],rt,Dt[1]],[Bt[0],rt,Bt[1]],[Se[0],dt,Se[1]],[zt.x,0,zt.z],[0,0],[8,0],[4,3],Ms[0])}{let Dt=Math.hypot(o[0]-V[0],o[1]-V[1]),Bt=Math.max(1,Math.round(Dt/6.7)),Se=Math.atan2(o[1]-V[1],o[0]-V[0]),zt=Math.hypot(z[0]-V[0],z[1]-V[1]),Ut=(Zt,se)=>[V[0]+(o[0]-V[0])*Zt+(z[0]-V[0])*se,V[1]+(o[1]-V[1])*Zt+(z[1]-V[1])*se],At=Y+.34,Vt=[Ut(0,0),Ut(1,0),Ut(1,1),Ut(0,1)];_.quad(...Vt.map(Zt=>[Zt[0],At,Zt[1]]),[0,1,0],A("#cbc3b6"),Vt);{let Zt=Ut(.5,0);_.box(Zt[0],Zt[1],Dt,.16,Se,Y-.3,At+.85,Ms[0])}for(let Zt=0;Zt<=Bt;Zt++){let se=Ut(Zt/Bt,.5);if(_.box(se[0],se[1],.16,zt,Se,At,At+1.25,Ms[0]),Zt<Bt&&Zt%2===0){let Wt=Ut((Zt+.16)/Bt,.72);_.box(Wt[0],Wt[1],1.5,1.2,Se,At,At+1.5,Ms[1])}}}}for(let[N,Y]of n.caps){if(!N)continue;let V=D(N),o=V.length/2,f=0,R=0;for(let W=0;W<o;W++)f+=V[W*2]/o,R+=V[W*2+1]/o;for(let W=0;W<o;W++){let z=[V[W*2],V[W*2+1]],L=(W+1)%o,X=[V[L*2],V[L*2+1]],Z=We((z[0]+X[0])/2-f,0,(z[1]+X[1])/2-R).normalize().multiplyScalar(.5),ct=Math.hypot(X[0]-z[0],X[1]-z[1]),rt=[z[0],Y-.2,z[1]],dt=[X[0],Y-.2,X[1]];c.tri(rt,dt,[f,Y+3.1,R],[Z.x,.85,Z.z],[0,0],[ct,0],[ct/2,6],E)}}{let N=n.canopy.map(L=>[h(L[0]),u(L[1])]),Y=[N.reduce((L,X)=>L+X[0],0)/4,N.reduce((L,X)=>L+X[1],0)/4],V=n.top+1.2,o=N.map(L=>[Y[0]+(L[0]-Y[0])*.52,Y[1]+(L[1]-Y[1])*.52]),f=A("#f4f3ee"),R=A("#8d918d");for(let L=0;L<4;L++){let X=(L+1)%4,Z=We((N[L][0]+N[X][0])/2-Y[0],0,(N[L][1]+N[X][1])/2-Y[1]).normalize().multiplyScalar(.4);_.quad([N[L][0],V,N[L][1]],[N[X][0],V,N[X][1]],[o[X][0],V+4,o[X][1]],[o[L][0],V+4,o[L][1]],[Z.x,.9,Z.z],f),_.quad([o[L][0],V+3.2,o[L][1]],[o[X][0],V+3.2,o[X][1]],[o[X][0],V+4.3,o[X][1]],[o[L][0],V+4.3,o[L][1]],[Z.x*2.5,0,Z.z*2.5],A("#59605f"));for(let ct=0;ct<4;ct++){let rt=ct/4,dt=N[L][0]+(N[X][0]-N[L][0])*rt,Kt=N[L][1]+(N[X][1]-N[L][1])*rt,Dt=dt+(Y[0]-dt)*.04,Bt=Kt+(Y[1]-Kt)*.04,Se=!1;for(let zt=0;zt<14&&!Se;zt++)Se=[4,5,6].every(Ut=>!mn(Dt,Bt,.55).some(At=>Lt(Ut,d(At[0]),g(At[1])))&&!ue(Ut,Dt,Bt,.5)),Se||(Dt+=(Y[0]-Dt)*.06,Bt+=(Y[1]-Bt)*.06);if(Se){_.box(Dt,Bt,.8,.8,0,m[4],V+.3,A("#e9e7e1"));for(let Vt of[4,5,6])Rt[Vt].push([Dt,Bt,.8]),Nt[Vt].push([Dt,Bt,.52]);let zt=ct/4,Ut=[o[L][0]+(o[X][0]-o[L][0])*zt,V+3.5,o[L][1]+(o[X][1]-o[L][1])*zt],At=[Dt,V-.1,Bt];p.beam(At,Ut,.22,R),p.beam([Dt,V-1.3,Bt],[Ut[0],Ut[1]-1.4,Ut[2]],.16,R);for(let Vt=.125;Vt<1;Vt+=.125){let Zt=[Dt+(Ut[0]-Dt)*(Vt-.06),V-1.3+3.5*(Vt-.06),Bt+(Ut[2]-Bt)*(Vt-.06)],se=[Dt+(Ut[0]-Dt)*Vt,V-.1+3.6*Vt,Bt+(Ut[2]-Bt)*Vt];p.beam(Zt,se,.09,R)}}}{let ct=N[L],rt=N[X],dt=.16;v.quad([ct[0],V-dt,ct[1]],[rt[0],V-dt,rt[1]],[o[X][0],V+4-dt,o[X][1]],[o[L][0],V+4-dt,o[L][1]],[-Z.x,-.9,-Z.z],A("#79828a"));for(let Kt=.1;Kt<1;Kt+=.15){let Dt=(Bt,Se)=>[Bt[0]+(Se[0]-Bt[0])*Kt,V-dt-.1+4*Kt,Bt[1]+(Se[1]-Bt[1])*Kt];p.beam(Dt(ct,o[L]),Dt(rt,o[X]),.1,R)}}}_.quad(...o.map(L=>[L[0],V+4.3,L[1]]),[0,1,0],f,o);let W=new Ce;W.quad(...o.map(L=>[Y[0]+(L[0]-Y[0])*.8,V+4.12,Y[1]+(L[1]-Y[1])*.8]),[0,-1,0],A("#dfeaf0"),o),v.quad(...o.map(L=>[L[0],V+4.15,L[1]]),[0,-1,0],A("#5a6268"),o);let z=W.mesh(_t.glow,!1,!1);z.material=_t.sky2=_t.glow.clone(),fe.add(z)}{let N=n.glassbox.map(W=>[h(W[0]),u(W[1])]),Y=m[5]+.3,V=(W,z)=>[(W[0]+z[0])/2,(W[1]+z[1])/2],o=V(N[0],N[1]),f=V(N[3],N[2]),R=A("#5d6f82");c.quad([N[0][0],Y,N[0][1]],[N[3][0],Y,N[3][1]],[f[0],Y+1.7,f[1]],[o[0],Y+1.7,o[1]],[-.3,.9,0],R),c.quad([N[1][0],Y,N[1][1]],[N[2][0],Y,N[2][1]],[f[0],Y+1.7,f[1]],[o[0],Y+1.7,o[1]],[.3,.9,0],R)}if(fe.add(c.mesh(_t.tile),_.mesh(_t.wall),p.mesh(_t.dark,!1,!1),v.mesh(_t.dark,!1,!1)),n.suites){let N=n.suites,Y=Math.cos(N.a),V=Math.sin(N.a),o=(zt,Ut)=>[h(N.o[0]+zt*Y-Ut*V),u(N.o[1]+zt*V+Ut*Y)],f=new Ce,R=new Ce,W=new Ce,z=[],L=A("#cfccc4"),X=A("#f1ece2"),Z=A("#c4beb2"),ct=22,rt=(zt,Ut,At,Vt,Zt,se,Wt)=>{let J=Math.hypot(At[0]-Ut[0],At[1]-Ut[1]);zt.quad([Ut[0],Vt,Ut[1]],[At[0],Vt,At[1]],[At[0],Zt,At[1]],[Ut[0],Zt,Ut[1]],se,Wt,[[0,0],[J,0],[J,Zt-Vt],[0,Zt-Vt]])},dt=(zt,Ut)=>[0,1,2,3,4].every(At=>!le(At,d(zt),g(Ut))||!Lt(At,d(zt),g(Ut))&&!ue(At,zt,Ut,.8)&&!vn.some(Vt=>Vt.l===At&&Math.hypot(Vt.x-zt,Vt.z-Ut)<3.2)),Kt=(zt,Ut,At,Vt=-.1,Zt=ct)=>{W.box(zt,Ut,At,At,N.a,Vt,Zt,L);for(let se=0;se<5;se++)m[se]>=Vt-.2&&(Rt[se].push([zt,Ut,At*.75]),Nt[se].push([zt,Ut,At*.6]))};for(let[zt,Ut,At,Vt,Zt,se,Wt,J]of N.blocks){let Tt=[o(zt,At),o(Ut,At),o(Ut,Vt),o(zt,Vt)],$t=o((zt+Ut)/2,(At+Vt)/2),re=Wt?R:f;for(let ye=0;ye<4;ye++){let ee=Tt[ye],Xe=Tt[(ye+1)%4],je=We((ee[0]+Xe[0])/2-$t[0],0,(ee[1]+Xe[1])/2-$t[1]),Ye=Math.hypot(Xe[0]-ee[0],Xe[1]-ee[1]),Ie=We(Xe[1]-ee[1],0,ee[0]-Xe[0]).normalize();if(Ie.dot(je)<0&&Ie.negate(),rt(re,ee,Xe,Zt,se,[Ie.x,0,Ie.z],Ve),!J)continue;let rn=Math.max(1,Math.round(Ye/3.4)),bn=(zn,pi,nn)=>[ee[0]+(Xe[0]-ee[0])*zn+Ie.x*pi,nn,ee[1]+(Xe[1]-ee[1])*zn+Ie.z*pi];for(let zn=0;zn<rn;zn++){let pi=zn/rn,nn=(zn+1)/rn,Ze=pi+(nn-pi)*.72;W.quad(bn(pi,.02,se-.1),bn(Ze,.02,se-.1),bn(Ze,.75,se+3.6),bn(pi,.02,se+3.6),[Ie.x,.1,Ie.z],X),W.quad(bn(Ze,.02,se-.1),bn(nn,.02,se-.1),bn(nn,.02,se+3.6),bn(Ze,.75,se+3.6),[Ie.x,.1,Ie.z],Z)}}W.quad(...Tt.map(ye=>[ye[0],se+(J?.4:0),ye[1]]),[0,1,0],A("#bdbab2"),Tt),W.quad(...Tt.map(ye=>[ye[0],Zt,ye[1]]),[0,-1,0],A("#a9a69e"),Tt)}for(let zt=6;zt<476;zt+=9){let Ut=o(zt,-109);z.push([Ut[0],46.9,Ut[1],.8+zt*7%5*.09])}for(let zt=30;zt<305;zt+=34)for(let Ut of[-104,-66]){let At=o(zt,Ut);W.box(At[0],At[1],.8,.8,N.a,46.8,49.7,L)}let Dt=(zt,Ut)=>{let At=o(zt[2],zt[3]);W.beam([zt[0],-.1,zt[1]],[At[0],ct+.1,At[1]],1.1,L);for(let Vt=0;Vt<5;Vt++){let Zt=m[Vt]/ct,se=zt[0]+(At[0]-zt[0])*Zt,Wt=zt[1]+(At[1]-zt[1])*Zt;Rt[Vt].push([se,Wt,1]),Nt[Vt].push([se,Wt,.75])}};for(let zt=332;zt<=735;zt+=33.5){let Ut=o(zt,78),At=o(zt,70);if(dt(...Ut)&&Dt([...Ut,zt,68]),zt>490){let Vt=o(zt,-42);dt(...Vt)&&Kt(...Vt,.9)}}for(let zt=4;zt<=480;zt+=34)for(let Ut of[-109,-58]){let At=o(zt,Ut);dt(...At)&&Kt(...At,.9)}let Bt=m[2],Se=ct-Bt;for(let zt=30;zt<=302;zt+=34){let Ut=o(zt,-20),At=40*s,Vt=6.2,Zt=.55,se=8.9,Wt=1.5;if(!dt(...Ut))continue;let J=new Tr;J.moveTo(-At/2,0),J.lineTo(At/2,0),J.lineTo(At/2,Se),J.lineTo(-At/2,Se),J.closePath();let Tt=new Qr,$t=Vt/2;Tt.moveTo(-$t+Wt,Zt),Tt.lineTo($t-Wt,Zt),Tt.quadraticCurveTo($t,Zt,$t,Zt+Wt),Tt.lineTo($t,se-Wt),Tt.quadraticCurveTo($t,se,$t-Wt,se),Tt.lineTo(-$t+Wt,se),Tt.quadraticCurveTo(-$t,se,-$t,se-Wt),Tt.lineTo(-$t,Zt+Wt),Tt.quadraticCurveTo(-$t,Zt,-$t+Wt,Zt),J.holes.push(Tt);let re=new ea(J,{depth:.7,bevelEnabled:!1,curveSegments:5});re.translate(0,0,-.35),re.rotateY(Math.PI/2-N.a),re.translate(Ut[0],Bt,Ut[1]);let ye=re.attributes.uv;for(let Ye=0;Ye<ye.count;Ye++)ye.setXY(Ye,ye.getX(Ye),ye.getY(Ye));re.setAttribute("color",new Cn(new Float32Array(re.attributes.position.count*3).fill(.86),3));let ee=new ni(re,_t.raw);ee.castShadow=ee.receiveShadow=!0,fe.add(ee);let Xe=o(zt,-40),je=o(zt,0);ze[2].push([Xe[0],Xe[1],je[0],je[1]]);for(let Ye=-38;Ye<=-2;Ye+=6){let Ie=o(zt,Ye);Rt[2].push([Ie[0],Ie[1],1.2])}for(let Ye of[-37,-3]){let Ie=o(zt,Ye);for(let rn of[0,1])dt(...Ie)&&(Rt[rn].push([...Ie,.7]),Nt[rn].push([...Ie,.55]));dt(...Ie)&&W.box(Ie[0],Ie[1],.9,.9,N.a,-.1,Bt,L)}for(let Ye=0;Ye<5;Ye++){let Ie=o(zt+5+Ye*5.6,-11);zt<300&&le(2,d(Ie[0]),g(Ie[1]))&&Be(2,Ie[0],Ie[1],.2)&&(z.push([Ie[0],Bt+.1,Ie[1],.55]),Nt[2].push([Ie[0],Ie[1],.4]))}}{let zt=D(N.plaza),Ut=new Ce;Ut.flat(zt,[],.02,!0,A("#d9cdb8"));for(let[At,Vt]of[[.28,.2],[.72,.24],[.5,.5],[.24,.78],[.76,.76]]){let Zt=(zt[0]*(1-At)+zt[2]*At)*(1-Vt)+(zt[6]*(1-At)+zt[4]*At)*Vt,se=(zt[1]*(1-At)+zt[3]*At)*(1-Vt)+(zt[7]*(1-At)+zt[5]*At)*Vt;Ut.flat(Array.from({length:24},(Wt,J)=>J%2?se+Math.sin((J>>1)*Math.PI/6)*1.5:Zt+Math.cos((J>>1)*Math.PI/6)*1.5),[],.05,!0,A("#6b5a45"));for(let Wt of[-.5,.5])z.push([Zt+Wt,.05,se+Wt*.6,1.15]);Nt[0].push([Zt,se,1.3]),Rt[0].push([Zt,se,1.6])}fe.add(Ut.mesh(_t.paver,!1))}{let[zt,Ut]=[h(N.sign[0]),u(N.sign[1])],At=N.sign[2],Vt=Math.cos(At),Zt=Math.sin(At),se=new Ce,Wt=A("#e2432a"),J=A("#8f2015"),Tt=(Ye,Ie)=>[zt+Ye*Vt-Ie*Zt,Ut+Ye*Zt+Ie*Vt],$t=.55,re=(Ye,Ie,rn,bn)=>{let zn=Tt((Ye+Ie)/2,0);se.box(zn[0],zn[1],Ie-Ye,$t*2,At,rn,bn,Wt)};for(let Ye=0;Ye<2;Ye++){let Ie=-1.6,rn=Ye;for(;Ie<6.8;){let bn=[1.5,.8,1.9,1.1][rn++%4],zn=.1+Ye*1.7,pi=zn+1.6;re(Ie,Ie+.09,zn,pi),re(Ie+bn-.09,Ie+bn,zn,pi),re(Ie,Ie+bn,zn,zn+.09),re(Ie,Ie+bn,pi-.09,pi),rn%3===0&&re(Ie,Ie+bn,zn+.75,zn+.83),Ie+=bn+.06}}{let Ye=Tt(-3.6,0);se.box(Ye[0],Ye[1],3.9,$t*2,At,.1,3.4,Wt)}let ye=document.createElement("canvas");ye.width=512,ye.height=432;let ee=ye.getContext("2d");ee.fillStyle="#e2432a",ee.fillRect(0,0,512,432),ee.fillStyle="#17140f",ee.textAlign="center",ee.font="800 84px 'Courier New',monospace",ee.fillText("TAMARIND",256,130),ee.fillText("SQUARE",256,225),ee.font="700 54px 'Courier New',monospace",ee.fillText("CYBERJAYA",256,340);let Xe=new ki(ye);Xe.colorSpace=ii;let je=new Ce;for(let Ye of[-1,1]){let Ie=Tt(-3.6-Ye*1.9,Ye*($t+.02)),rn=Tt(-3.6+Ye*1.9,Ye*($t+.02));je.quad([Ie[0],.15,Ie[1]],[rn[0],.15,rn[1]],[rn[0],3.35,rn[1]],[Ie[0],3.35,Ie[1]],[-Zt*Ye,0,Vt*Ye],Ve,[[0,0],[1,0],[1,1],[0,1]])}fe.add(se.mesh(_t.plain),je.mesh(new _i({map:Xe}),!1));for(let Ye=-6;Ye<8;Ye+=.9){let Ie=Tt(Ye,1.3);z.push([Ie[0],-.05,Ie[1],.5])}}fe.add(f.mesh(S(H.suite)),R.mesh(S(H.core)),W.mesh(_t.wall)),Bn(z,fe)}{let N={4:13,5:17};for(let Y of[4,5]){let V=Ke[Y].find(ct=>ct[1].some(rt=>Di(rt,420,500)));if(!V)continue;let o=D(V[1].find(ct=>Di(ct,420,500))),f=o.length/2,R=new Ce,W=new Ce,z=[],L=h(420),X=u(510);for(let ct=0;ct<f;ct++){let rt=[o[ct*2],o[ct*2+1]],dt=(ct+1)%f,Kt=[o[dt*2],o[dt*2+1]],Dt=Math.hypot(Kt[0]-rt[0],Kt[1]-rt[1]);if(Dt<8)continue;let Bt=(Kt[0]-rt[0])/Dt,Se=(Kt[1]-rt[1])/Dt,zt=-Se,Ut=Bt;(L-rt[0])*zt+(X-rt[1])*Ut<0&&(zt=-zt,Ut=-Ut);let At=Math.atan2(Se,Bt),Vt=Y;for(let Zt=3;Zt<Dt-3;Zt+=6.2){let se=[4.2,2.8,3.4][Vt++%3],Wt=[2.4,1.7,2][Vt%3],J=rt[0]+Bt*Zt+zt*(Wt/2+.12),Tt=rt[1]+Se*Zt+Ut*(Wt/2+.12),$t=m[Y];if(Qt.some(ee=>Math.hypot(ee.x-J,ee.z-Tt)<ee.out+2.3)||Te.some(ee=>ee.f<=Y&&ee.t>=Y-1&&Math.hypot(ee.x-J,ee.z-Tt)<ee.run/2+2.5)||Ke[Y].some(ee=>ee[2]==="deck"&&mn(J,Tt,2).some(Xe=>Di(ee[0],d(Xe[0]),g(Xe[1]))))||ri.some(ee=>Math.hypot(ee[0]-J,ee[2]-Tt)<1.6))continue;W.box(J,Tt,se,Wt,At,$t-.55,$t-.02,A("#cfccc4")),R.flat([[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([ee,Xe])=>[J+Bt*ee*se/2+zt*Xe*Wt/2,Tt+Se*ee*se/2+Ut*Xe*Wt/2]),[],$t,!0,A("#e9cdbd"));for(let[ee,Xe,je,Ye]of[[0,1,se,.14],[-1,0,.14,Wt],[1,0,.14,Wt]])W.box(J+Bt*ee*se/2+zt*Xe*Wt/2,Tt+Se*ee*se/2+Ut*Xe*Wt/2,je,Ye,At,$t-.02,$t+.75,A("#dcd9d2"));let re=J+Bt*se*.22,ye=Tt+Se*se*.22;W.box(re,ye,1.15,1.15,At,$t,$t+.6,A("#8d8a83")),W.box(re,ye,.1,.1,At,$t+.6,$t+1.9,A("#7a6a58")),z.push([re,$t+1.75,ye,1.25],[re+.3,$t+2.25,ye-.2,1],[re,$t+.55,ye,.6])}}let Z=new Yn;Z.add(...[R.mesh(_t.brick,!1),W.mesh(_t.raw)].filter(Boolean)),z.length&&Bn(z,Z),ve[Y].add(Z)}}for(let[N,Y]of[[339,368],[572,449]]){let V=h(N),o=u(Y),f=m[6]+3.2,R=new Ce,W=new Ce,z=A("#6d7579");if(f>n.top+6)continue;for(let X of[-2.9,0,2.9])R.beam([V+X,f,o-2.9],[V+X,f,o+2.9],.1,z),R.beam([V-2.9,f,o+X],[V+2.9,f,o+X],.1,z);W.quad([V-2.9,f+.06,o-2.9],[V+2.9,f+.06,o-2.9],[V+2.9,f+.06,o+2.9],[V-2.9,f+.06,o+2.9],[0,1,0],Ve);for(let X of[-2.9,2.9])for(let Z of[-2.9,2.9]){R.beam([V+X,m[5],o+Z],[V+X,f,o+Z],.12,z);for(let ct of[5,6])Nt[ct].push([V+X,o+Z,.12])}let L=W.mesh(_t.glass,!1,!1);L.renderOrder=3,ve[6].lid.add(R.mesh(_t.dark),L)}for(let N of Qt){let Y=N.r,V=N.x,o=N.z,f=N.out,R=m[2],W=m[N.top+1],z=W+1.9,L=A("#4b5054"),X=A("#26292b"),Z=(At,Vt,Zt)=>[V+Math.cos(Vt/Zt*6.2832)*At,o+Math.sin(Vt/Zt*6.2832)*At],ct=n.bare&&Math.hypot(n.bare[0]-N.u,n.bare[1]-N.v)<6,rt=At=>Y*1.06+(f-Y*1.06)*At,dt=new Ce,Kt=new Ce,Dt=new Ce,Bt=14,Se=7;for(let At=0;At<Bt;At++)for(let Vt=0;Vt<Se;Vt++){let Zt=Vt/Se,se=(Vt+1)/Se,Wt=0,J=(rn,bn)=>{let zn=Z(rt(rn),At+bn+rn*Wt,Bt);return[zn[0],R+(z-R)*rn,zn[1]]},Tt=J(Zt,0),$t=J(se,0),re=J(se,1),ye=J(Zt,1),ee=We((Tt[0]+ye[0])/2-V,0,(Tt[2]+ye[2])/2-o).normalize(),Xe=(Tt[1]+re[1])/2,je=Math.atan2((Tt[2]+re[2])/2-o,(Tt[0]+re[0])/2-V),Ye=Object.keys(N.gate).some(rn=>Xe>m[rn]-.3&&Xe<m[rn]+2.9&&Math.abs(Math.atan2(Math.sin(je-N.gate[rn].a),Math.cos(je-N.gate[rn].a)))<.42);if(dt.beam(Tt,$t,.085,L),Ye)continue;(Vt===3||Vt===Se-1)&&dt.beam($t,re,.06,L),Vt&&Kt.quad(Tt,ye,re,$t,[ee.x,0,ee.z],Ve);let Ie=ct?0:Zt*Zt*1.5;if(Vt&&un()<Ie){let rn=un()*3;Dt.quad(Tt,ye,re,$t,[ee.x,.3,ee.z],[A("#a9b56a"),A("#8f9a55"),A("#c3a878"),A("#b8c47c")][un()*4|0],[[rn,.3],[rn+.8,.3],[rn+.8,.98],[rn,.98]])}}{let At=Array.from({length:Bt*2},(Wt,J)=>Z(rt(1),J>>1,Bt)[J%2]),Vt=Y*1.18,Zt=new Ce,se=N.u%7*.2;Zt.box(V,o,Vt,Vt,se,W-.1,W+.55,A("#b7b3aa")),Zt.box(V+Vt*.2,o-Vt*.15,1,1,se,W+.55,W+.8,A("#8b877e"));for(let Wt=0;Wt<Bt;Wt+=2)dt.beam([...Z(rt(1),Wt,Bt)].flatMap((J,Tt)=>Tt?[z,J]:[J]),[V+Math.cos(Wt/Bt*6.2832)*Vt*.5,W+.4,o+Math.sin(Wt/Bt*6.2832)*Vt*.5],.06,L);if(ve[N.top].lid.add(Zt.mesh(_t.raw)),!ct){let Wt=[];for(let Tt=0;Tt<20;Tt++){let $t=Z(rt(.97)-.1,Tt+un()*.5,20);Wt.push([$t[0],z-.55+un()*.3,$t[1],.62+un()*.25])}Bn(Wt,ve[N.top].lid);let J=new Ce;for(let Tt=0;Tt<70;Tt++){let $t=.72+un()*.3,re=Z(rt($t)+.28,un()*40,40),ye=R+(z-R)*$t;J.box(re[0],re[1],.13,.13,un()*3,ye,ye+.12,A(un()<.8?"#d98aa8":"#f0c1cf"))}ve[N.top].lid.add(J.mesh(_t.plain,!1))}}let zt=new Yn;zt.add(dt.mesh(_t.dark));let Ut=Kt.mesh(_t.net,!1,!1);Ut.renderOrder=2,zt.add(Ut,...[Dt.mesh(_t.vine)].filter(Boolean)),ve[N.top].lid.add(zt);for(let At=2;At<=N.top;At++){let Vt=new Yn,Zt=new Ce,se=new Ce,Wt=m[At+1]-m[At],J=m[At],Tt=16,$t=Math.atan2(u(620)-o,h(400)-V),re=Math.round(($t+6.2832)/6.2832*Tt)%Tt,ye=Pe[At].find(nn=>nn.pav&&Math.hypot(nn.x-N.u,nn.y-N.v)<14),ee=(nn,Ze,Wn,ui,Ei=Zt)=>Ei.flat(Array.from({length:Tt*2},(Hi,Je)=>Z(nn,Je>>1,Tt)[Je%2]),[],Ze,Wn,ui),Xe=new Ce,je=nn=>Array.from({length:32},(Ze,Wn)=>Z(nn,Wn>>1,16)[Wn%2]),Ye=nn=>Array.from({length:Tt*2},(Ze,Wn)=>Z(nn,Wn>>1,Tt)[Wn%2]),Ie=1.02;Xe.flat(Ye(Y),[],J+.1,!0,A("#b98f66")),Vt.add(Xe.mesh(_t.wood,!1)),Zt.flat(Ye(Y*1.06),[],J+Wt-.12,!1,A("#8f8a80"));for(let nn=0;nn<Tt;nn++){let Ze=Z(Y*.96,nn,Tt),Wn=Z(Y*.96,nn+1,Tt),ui=Z(Y*1.08,nn,Tt),Ei=Z(Y*1.08,nn+1,Tt),Hi=We((Ze[0]+Wn[0])/2-V,0,(Ze[1]+Wn[1])/2-o).normalize(),Je=[Hi.x,0,Hi.z];Zt.beam([Ze[0],J+.1,Ze[1]],[Ze[0],J+Wt-.1,Ze[1]],.09,X),Zt.quad([ui[0],J+Wt-.3,ui[1]],[Ei[0],J+Wt-.3,Ei[1]],[Ei[0],J+Wt+.06,Ei[1]],[ui[0],J+Wt+.06,ui[1]],Je,X),Zt.quad([ui[0],J-.04,ui[1]],[Ei[0],J-.04,Ei[1]],[Ei[0],J+.1,Ei[1]],[ui[0],J+.1,ui[1]],Je,L),!(At===2&&nn===re||At>2&&N.gate[At]&&nn===N.gate[At].i)&&(se.quad([Ze[0],J+.15,Ze[1]],[Wn[0],J+.15,Wn[1]],[Wn[0],J+Wt-.3,Wn[1]],[Ze[0],J+Wt-.3,Ze[1]],Je,Ve),Zt.beam([Ze[0],J+1.05,Ze[1]],[Wn[0],J+1.05,Wn[1]],.05,X),ze[At].push([Ze[0],Ze[1],Wn[0],Wn[1]]))}let rn=Z(Y*.5,re+Tt/2,Tt),bn=Math.atan2(rn[1]-o,rn[0]-V)+Math.PI/2;Zt.box(rn[0],rn[1],Y*.85,.55,bn,J+.1,J+1.12,A("#7a5338")),Zt.box(rn[0],rn[1],Y*.9,.62,bn,J+1.12,J+1.17,A("#e9e5da")),Nt[At].push([rn[0],rn[1],.55]);for(let nn of[-.42,.42]){let Ze=Z(Y*.52,re+nn*Tt*.62,Tt);Zt.box(Ze[0],Ze[1],.7,.7,bn,J+.78,J+.83,A("#a9805a")),Zt.box(Ze[0],Ze[1],.09,.09,bn,J+.1,J+.78,X),Zt.box(Ze[0]+Math.cos(bn)*.62,Ze[1]+Math.sin(bn)*.62,.38,.38,bn,J+.1,J+.54,A("#3a4247")),Nt[At].push([Ze[0],Ze[1],.4])}let zn=new Ce;for(let nn=0;nn<6;nn++){let Ze=Z(Y*.66,nn,6);zn.box(Ze[0],Ze[1],.24,.24,nn,J+Wt-.5,J+Wt-.4,ua),Zt.beam([Ze[0],J+Wt-.4,Ze[1]],[Ze[0],J+Wt-.12,Ze[1]],.02,X)}Vt.add(Zt.mesh(_t.plain),zn.mesh(_t.glow,!1,!1));let pi=se.mesh(_t.glass,!1,!1);if(pi.renderOrder=3,Vt.add(pi),ye&&ye.r[0]){let nn=new Ce,Ze=Math.min(3,Y*.95),Wn=Ze/5.3,ui=An(Pn.get(ye.r[0]));for(let on of[0,Tt/4,Tt/2,Tt*3/4]){let we=(re+.5+on)/Tt*6.2832,he=Math.cos(we),Fe=Math.sin(we),dn=V+he*Y*1.13,Rn=o+Fe*Y*1.13;nn.quad([dn-Fe*Ze/2,J+Wt-.62,Rn+he*Ze/2],[dn+Fe*Ze/2,J+Wt-.62,Rn-he*Ze/2],[dn+Fe*Ze/2,J+Wt-.62+Wn,Rn-he*Ze/2],[dn-Fe*Ze/2,J+Wt-.62+Wn,Rn+he*Ze/2],[he,0,Fe],Ve,ui)}let Ei=nn.mesh(at,!1,!1);Vt.add(Ei);let Hi=Y*1.8,Je=Hi/5.3;for(let on of[0,1]){let we=new Ce;we.quad([V-Hi/2,J+3.3,o+Je/2],[V+Hi/2,J+3.3,o+Je/2],[V+Hi/2,J+3.3,o-Je/2],[V-Hi/2,J+3.3,o-Je/2],[0,1,0],Ve,on?[ui[2],ui[3],ui[0],ui[1]]:ui);let he=we.mesh(di,!1,!1);he.renderOrder=4,he.way=on,Jn.push(he),ve[At].tags.add(he)}}ve[At].add(Vt)}}let it=new ni(new ur(1500,48),new _i({map:H.grass.clone(),color:"#8aa564"}));it.material.map.repeat.set(200,200),it.rotation.x=-Math.PI/2,it.position.y=-.12,it.receiveShadow=!0,k.add(it);let K=o0(n.city),b=new Tr;[[-2.1,.35],[2.1,.35],[2.15,.75],[1.95,.9],[1.15,1],[.55,1.48],[-1.15,1.48],[-1.85,1],[-2.15,.92]].forEach((N,Y)=>Y?b.lineTo(...N):b.moveTo(...N));let F=new ea(b,{depth:1.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.08,bevelSegments:1});F.translate(0,0,-.85);let Q=["#d8dadb","#2c3035","#8b1f24","#e9e9e6","#3a5575","#7b8287"].map(A),tt=[[2.17,.66,.62,.06,.15,.36,"#f4f6f2"],[2.17,.66,-.62,.06,.15,.36,"#f4f6f2"],[-2.17,.74,.66,.06,.17,.3,"#c22a24"],[-2.17,.74,-.66,.06,.17,.3,"#c22a24"],[2.2,.42,0,.04,.12,.5,"#e8e8e4"],[-2.2,.6,0,.04,.12,.5,"#e8e8e4"],[.78,.98,0,.16,.12,2.12,"#2a2f32"],[2.19,.56,0,.05,.1,1,"#1c2227"],[0,.3,0,1.9,.1,1.82,"#1c2227"]],ht=[[1.35,.82],[1.35,-.82],[-1.35,.82],[-1.35,-.82]],mt=new $s(.32,.32,.22,M?8:12).rotateX(Math.PI/2),Ct=new $s(.19,.19,.235,M?6:10).rotateX(Math.PI/2),xt=new Tr;[[1.2,1.02],[.74,1.4],[-1.37,1.4],[-1.91,1.02]].forEach((N,Y)=>Y?xt.lineTo(...N):xt.moveTo(...N));let yt=new ea(xt,{depth:1.88,bevelEnabled:!1});yt.translate(0,0,-.94);let ut=tt.length,Gt=(N,Y)=>{if(!N.length)return;let V=new xi(F,new fr({roughness:.35,metalness:.3,envMap:Ft}),N.length),o=new xi(yt,new fr({color:"#1a2024",roughness:.12,metalness:.5,envMap:Ft}),N.length),f=new xi(mt,new _i({color:"#1b1e20"}),N.length*4),R=new xi(Ct,new _i({color:"#a9b0b4"}),N.length*4),W=Kt=>{o.setMatrixAt(Kt,L),ht.forEach((Dt,Bt)=>{X.compose(We(Dt[0],.32,Dt[1]),ct,We(1,1,1)).premultiply(L),f.setMatrixAt(Kt*4+Bt,X),R.setMatrixAt(Kt*4+Bt,X)})},z=new xi(tr,new _i,N.length*ut),L=new yn,X=new yn,Z=new Ri,ct=new Ri;N.forEach((Kt,Dt)=>{L.compose(We(Kt[0],Kt[1],Kt[2]),Z.setFromAxisAngle(We(0,1,0),-Kt[3]),We(1,1,1)),V.setMatrixAt(Dt,L),W(Dt),V.setColorAt(Dt,Q[un()*6|0]),tt.forEach((Bt,Se)=>{X.compose(We(Bt[0],Bt[1],Bt[2]),ct,We(Bt[3],Bt[4],Bt[5])),z.setMatrixAt(Dt*ut+Se,X.premultiply(L)),z.setColorAt(Dt*ut+Se,A(Bt[6]||"#1c2227"))})}),V.castShadow=!0,V.receiveShadow=!0,Y.add(V,z,o,f,R),V.castShadow=Y!==k;let rt=(Kt,Dt,Bt,Se,zt)=>{L.compose(We(Dt,Bt,Se),Z.setFromAxisAngle(We(0,1,0),-zt),We(1,1,1)),V.setMatrixAt(Kt,L),W(Kt),tt.forEach((Ut,At)=>{X.compose(We(Ut[0],Ut[1],Ut[2]),ct,We(Ut[3],Ut[4],Ut[5])),z.setMatrixAt(Kt*ut+At,X.premultiply(L))})};if(rt.done=()=>{for(let Kt of[V,z,o,f,R])Kt.instanceMatrix.needsUpdate=!0},Y===k||N.live)for(let Kt of[V,z,o,f,R])Kt.frustumCulled=!1;let dt=ve.indexOf(Y);return dt>=0&&tn.push(...[V,z,o,f,R].map(Kt=>[Kt,dt,260])),rt},Ee=(N,Y,V,o,f)=>{let W=(z,L,X)=>[Y+Math.cos(z*Math.PI*2/12)*X,V+Math.sin(z*Math.PI*2/12)*X,L];for(let z=0;z<12;z++){let L=(z+.5)*Math.PI*2/12,X=[Math.cos(L),Math.sin(L),0];N.quad(W(z,-o,V),W(z+1,-o,V),W(z+1,o,V),W(z,o,V),X,f);for(let Z of[-1,1])N.quad(W(z,Z*o,V),W(z+1,Z*o,V),W(z+1,Z*o,V*.72),W(z,Z*o,V*.72),[0,0,Z],f)}},T=N=>N.mesh(_t.plain).geometry,Jt=A("#22262a"),qt=A("#9aa2a6"),pe=(()=>{let N=new Ce,Y=new Ce,V=new Ce;N.beam([.42,.62,0],[.05,.5,0],.2,Ve),N.beam([.52,1,0],[.44,.55,0],.22,Ve),N.beam([-.2,.72,0],[-.72,.82,0],.2,Ve),N.box(.6,0,.34,.1,0,.6,.66,Ve);for(let o of[.62,-.6])Ee(Y,o,.29,.05,Jt);Y.box(-.25,0,.8,.24,0,.76,.84,Jt),Y.box(-.1,0,.36,.26,0,.28,.52,qt),Y.beam([.62,.3,0],[.5,1,0],.06,qt),Y.beam([.48,1.04,-.32],[.48,1.04,.32],.045,Jt),Y.beam([-.6,.3,.1],[-.05,.42,.1],.06,qt),Y.beam([-.8,.34,-.12],[-.1,.34,-.12],.07,qt),Y.box(.6,0,.05,.16,0,.86,.98,A("#f4f6f2")),Y.box(-.76,0,.05,.14,0,.78,.86,A("#c22a24"));for(let o of[-.3,.3])Y.box(.5,o,.02,.1,0,1.08,1.18,Jt);return V.beam([-.18,.86,0],[-.05,1.42,0],.3,Ve),[T(N),T(Y)]})(),xe=(()=>{let N=new Ce,Y=A("#c98f66"),V=A("#2f3a4a");N.beam([-.2,.82,0],[-.04,1.36,0],.32,Ve);for(let o of[-1,1])N.beam([-.2,.86,o*.1],[.18,.74,o*.17],.14,V),N.beam([.18,.74,o*.17],[.06,.34,o*.17],.11,V),N.beam([-.05,1.3,o*.17],[.2,1.06,o*.27],.09,Ve),N.beam([.2,1.06,o*.27],[.46,1.05,o*.27],.075,Y);return N.box(-.01,0,.13,.13,0,1.34,1.44,Y),T(N)})(),De=(()=>{let N=new _s(.15,12,10);return N.translate(.01,1.53,0),N})(),ne=(()=>{let N=new Ce,Y=new Ce;for(let o of[.52,-.5])Ee(Y,o,.33,.018,Jt);let V=(o,f,R=.035)=>N.beam([...o,0],[...f,0],R,Ve);return V([.42,.78],[-.08,.3]),V([.4,.82],[-.2,.8]),V([-.2,.86],[-.08,.3]),V([-.5,.33],[-.08,.3]),V([-.5,.33],[-.2,.78]),V([.52,.33],[.4,.95]),Y.beam([.38,.98,-.26],[.38,.98,.26],.03,Jt),Y.box(-.22,0,.26,.14,0,.88,.93,Jt),Y.box(-.08,0,.2,.03,0,.24,.36,qt),[T(N),T(Y)]})(),Mn=["#b3262b","#1f4f9a","#22262a","#e4e6e6","#d9822b","#2f7d5b"].map(A),et=([N,Y],V,o,f)=>{if(!V.length)return null;let R=()=>new _i({vertexColors:!0}),W=[new xi(N,R(),V.length),new xi(Y,R(),V.length)],z=vs(V.length+77);f&&W.push(new xi(xe,R(),V.length),new xi(De,new _i,V.length));let L=new yn,X=new Ri,Z=We(0,1,0),ct=(dt,Kt,Dt,Bt,Se)=>{L.compose(We(Kt,Dt,Bt),X.setFromAxisAngle(Z,-Se),We(1,1,1)),W.forEach(zt=>zt.setMatrixAt(dt,L))};V.forEach((dt,Kt)=>{ct(Kt,dt[0],dt[1],dt[2],dt[3]),W[0].setColorAt(Kt,Mn[z()*6|0]),f&&(W[2].setColorAt(Kt,A(["#a8463c","#4f7fa8","#5f7a68","#33383b","#c79a55"][z()*5|0])),W[3].setColorAt(Kt,Mn[z()*6|0]))}),ct.done=()=>W.forEach(dt=>{dt.instanceMatrix.needsUpdate=!0});let rt=ve.indexOf(o);return W.forEach(dt=>{dt.castShadow=rt<0||!f,f&&(dt.frustumCulled=!1),o.add(dt),rt>=0&&tn.push([dt,rt,200])}),ct},$=N=>{let Y=vs(31+N),V=new Ce,o=Object.assign([],{bikes:[]}),f=t.levels[N].base||Ke[N][0][0],R=D(f),W=R.filter((L,X)=>!(X%2)),z=R.filter((L,X)=>X%2);for(let L=Math.min(...W)+6;L<Math.max(...W)-4;L+=16)for(let X of[0,5.4])for(let Z=Math.min(...z)+5;Z<Math.max(...z)-4;Z+=2.7){let ct=Y()>.52;if(!([[-3,-1.5],[3,-1.5],[3,1.5],[-3,1.5]].some(rt=>{let dt=d(L+X+rt[0]),Kt=g(Z+rt[1]);return!le(N,dt,Kt)||Lt(N,dt,Kt)||(t.levels[N].flats||[]).some(Dt=>Dt[0]<2&&Di(Dt[1],dt,Kt))})||[-1.5,0,1.5].some(rt=>Rt[N].some(dt=>Math.hypot(dt[0]-L-X-rt,dt[1]-Z)<dt[2]+.75))||Te.some(rt=>Math.hypot(rt.x-L-X,rt.z-Z)<rt.run/2+4)||t.levels[N].pins.some(rt=>Math.hypot(h(rt[1])-L-X,u(rt[2])-Z)<4.5))){for(let rt of[-1.35,1.35])V.box(L+X,Z+rt,4.8,.1,0,m[N]-.02,m[N]+.012,Ve);if(ct){if(Y()<.09){for(let rt=0;rt<6;rt++)Y()<.85&&o.bikes.push([L+X-1.95+rt*.78,m[N],Z+(Y()-.5)*.2,Math.PI/2+(Y()-.5)*.12]);for(let rt of[-1.5,0,1.5])Nt[N].push([L+X+rt,Z,.95]);continue}o.push([L+X,m[N],Z,X?Math.PI:0]);for(let rt of[-1.5,0,1.5])Nt[N].push([L+X+rt,Z,.95])}}}return ve[N].add(V.mesh(_t.plain,!1)),o};for(let N of[0,1]){let Y=$(N);Gt(Y,ve[N]),et(pe,Y.bikes,ve[N])}K.cars(Gt,(N,Y)=>et(pe,N,Y,!0));for(let N=2;N<x;N++){let Y=(n.parked||[]).filter(o=>o[0]===N&&!Lt(N,o[1],o[2])&&!ue(N,h(o[1]),u(o[2]),1.3));if(Y.length){let o=new Ce;Gt(Y.map(f=>[h(f[1]),m[N],u(f[2]),f[3]*Math.PI/180]),ve[N]);for(let f of Y){for(let R of[-1.5,0,1.5])Nt[N].push([h(f[1])+R,u(f[2]),.95]);for(let R of[-2.55,2.55])o.box(h(f[1])+R,u(f[2]),.08,2.1,0,m[N],m[N]+.064,Ve)}ve[N].add(o.mesh(_t.plain,!1))}let V=(n.cross||[]).filter(o=>o[0]===N);if(V.length){let o=new Ce;for(let[,f,R,W,z]of V){for(let L=-1.6;L<=1.6;L+=.8)o.box(h((f+W)/2)+L,u((R+z)/2),.42,Math.abs(z-R)*s,0,m[N],m[N]+.072,Ve);for(let L of[-1,1])for(let X of[R-6,z+6]){let Z=h(f)+L*2.6,ct=u(X);o.box(Z,ct,.36,.36,0,m[N],m[N]+.05,A("#1f2326"));for(let rt=0;rt<5;rt++)o.box(Z,ct,.26-rt*.045,.26-rt*.045,.4,m[N]+.05+rt*.13,m[N]+.18+rt*.13,rt===2?Ve:A("#e2542b"));Nt[N].push([Z,ct,.16])}}ve[N].add(o.mesh(_t.plain))}}{let Y=[],V=new Ce;for(let[f,R]of[[290,690],[540,690],[330,760]])for(let W=0;W<6;W++){let z=h(f)+W*.75,L=u(R);if(Be(2,z,L,.8)){for(let X of[-.42,.42])V.beam([z,m[2],L+X],[z,m[2]+.78,L+X],.045,A("#9aa2a6"));V.beam([z,m[2]+.78,L-.42],[z,m[2]+.78,L+.42],.045,A("#9aa2a6")),W!==3&&Y.push([z+.2,m[2],L,Math.PI/2]),Nt[2].push([z,L,.42]),Rt[2].push([z,L,.7])}}et(ne,Y,ve[2]);let o=V.mesh(_t.plain);o&&ve[2].add(o)}{let N=[],Y=z=>{let L=z;for(let X=0;X<2;X++)L=L.flatMap((Z,ct)=>{let rt=L[(ct+1)%L.length];return[[Z[0]*.75+rt[0]*.25,Z[1]*.75+rt[1]*.25],[Z[0]*.25+rt[0]*.75,Z[1]*.25+rt[1]*.75]]});return L},V=(z,L)=>{let X=[0];for(let Z=1;Z<=L.length;Z++){let ct=L[Z-1],rt=L[Z%L.length];X.push(X[Z-1]+Math.hypot(rt[0]-ct[0],rt[1]-ct[1]))}N.push({l:z,p:L,at:X,L:X[L.length]})};for(let[z,L]of i.drives||[]){let X=[];for(let Z=0;Z<L.length;Z+=2)X.push([h(L[Z]),u(L[Z+1])]);V(z,Y(X))}for(let[z,L,X]of n.lanes||[]){let Z=[];for(let Bt=0;Bt<X.length;Bt+=2)Z.push([h(X[Bt]),u(X[Bt+1])]);let ct=Bt=>Z.map((Se,zt)=>{let Ut=Z[Math.max(0,zt-1)],At=Z[Math.min(Z.length-1,zt+1)],Vt=Math.hypot(At[0]-Ut[0],At[1]-Ut[1])||1;return[Se[0]+(At[1]-Ut[1])/Vt*Bt,Se[1]-(At[0]-Ut[0])/Vt*Bt]}),rt=L/4,dt=(Bt,Se,zt)=>{let Ut=Math.hypot(Bt[0]-Se[0],Bt[1]-Se[1])||1;return[Bt[0]+(Bt[0]-Se[0])/Ut*zt,Bt[1]+(Bt[1]-Se[1])/Ut*zt]},Kt=Bt=>Bt.flatMap((Se,zt)=>{let Ut=Bt[(zt+1)%Bt.length],At=Math.hypot(Ut[0]-Se[0],Ut[1]-Se[1]),Vt=Math.max(1,Math.round(At/6));return Array.from({length:Vt},(Zt,se)=>[Se[0]+(Ut[0]-Se[0])*se/Vt,Se[1]+(Ut[1]-Se[1])*se/Vt])}),Dt=Z.length;V(z,Y(Kt([...ct(rt),...ct(-rt).reverse()])))}let o=[],f=vs(4711);N.forEach((z,L)=>{let X=Math.max(1,Math.min(M?3:5,Math.floor(z.L/42)));for(let Z=0;Z<X;Z++)o.push({lp:z,s:(Z+f()*.3)/X*z.L,v:2,top:3+f()*1.2,bike:f()<.3,x:0,z:0,an:0})});let R=[];for(let z=0;z<x;z++)for(let L of[!1,!0]){let X=o.filter(rt=>rt.lp.l===z&&rt.bike===L);if(!X.length)continue;let Z=Object.assign(X.map(()=>[0,m[z],0,0]),{live:1}),ct=L?et(pe,Z,ve[z],!0):Gt(Z,ve[z]);X.forEach((rt,dt)=>{rt.i=dt,rt.put=ct}),R.push([z,X,ct])}let W=(z,L)=>{L=(L%z.L+z.L)%z.L;let X=0,Z=z.at.length-1;for(;Z-X>1;){let Kt=X+Z>>1;z.at[Kt]<=L?X=Kt:Z=Kt}let ct=z.p[X%z.p.length],rt=z.p[(X+1)%z.p.length],dt=(L-z.at[X])/(z.at[X+1]-z.at[X]||1);return[ct[0]+(rt[0]-ct[0])*dt,ct[1]+(rt[1]-ct[1])*dt]};for(let z of o){let L=W(z.lp,z.s);z.x=L[0],z.z=L[1]}Hn={V1:o,LP:N,tick(z){let L=fn==="in"?nt.l:ai,X=fs&&fs.on&&L!=null?fs.LV[L]||[]:[];for(let[Z,ct,rt]of R)if(fn==="in"?Z===L||Math.abs(Z-L)<2:ai===Z&&Xn.d<200){for(let dt of ct){let Kt=W(dt.lp,dt.s-(dt.bike?.6:1.3)),Dt=W(dt.lp,dt.s+(dt.bike?.6:1.3)),Bt=Math.cos(dt.an),Se=Math.sin(dt.an),zt=dt.top,Ut=dt.bike?.7:1.25,At=dt.bike?1:2.3,Vt=(J,Tt,$t,re)=>{let ye=J-dt.x,ee=Tt-dt.z,Xe=ye*Bt+ee*Se,je=Math.abs(-ye*Se+ee*Bt);Xe>0&&Xe<At+7&&je<Ut+$t&&(zt=Math.min(zt,Math.max(0,(Xe-At-$t-re)*1.1)))};if(fn==="in"&&!gn&&Z===nt.l&&!Or&&Vt(nt.x,nt.z,.35,.9),Z===L)for(let J of X)J.path&&!(J.wait>0)&&Math.abs(J.x-dt.x)<9&&Math.abs(J.z-dt.z)<9&&Vt(J.x,J.z,.3,.5);for(let J of o)if(J!==dt&&J.lp.l===Z&&Math.abs(J.x-dt.x)<12&&Math.abs(J.z-dt.z)<12){let Tt=J.lp===dt.lp?((J.s-dt.s)%J.lp.L+J.lp.L)%J.lp.L:0;if(J.lp===dt.lp?Tt>13:dt.jam>5&&!(J.jam>5&&J.jam>dt.jam))continue;(J.lp===dt.lp||J.i+(J.bike?100:0)<dt.i+(dt.bike?100:0)||Math.cos(J.an-dt.an)>.6)&&Vt(J.x,J.z,J.bike?.4:.9,J.bike?1.2:2.6)}let Zt=Math.atan2(Dt[1]-Kt[1],Dt[0]-Kt[0]),se=Math.atan2(Math.sin(Zt-dt.an),Math.cos(Zt-dt.an));zt=Math.min(zt,4.2-Math.min(2.6,Math.abs(se)*9)),dt.jam=dt.v<.05?(dt.jam||0)+z:dt.jam>5?dt.jam-z*.5:0,dt.v+=li(zt-dt.v,-7*z,2.2*z),dt.v<.02&&(dt.v=0),dt.s+=dt.v*z,dt.an=dt.set?dt.an+se*(1-Math.exp(-z*7)):Zt,dt.set=1;let Wt=W(dt.lp,dt.s);dt.x=Wt[0],dt.z=Wt[1],rt(dt.i,Wt[0],m[Z]+(Z>1?.05:0),Wt[1],dt.an)}rt.done(),_n=Math.max(_n,1)}}},yi=()=>Hn.tick(.01)}}else{let c=new ni(new ur(gt*6,48),new _i({color:"#93ab72"}));c.rotation.x=-Math.PI/2,c.position.y=-.4,c.receiveShadow=!0,k.add(c)}(function(){let _=M?256:384,p=M?420:640,v=4,E=x>4?2:1,P=new Uint8Array(_*v*p*E*4),it=document.createElement("canvas");it.width=_,it.height=p;let K=it.getContext("2d",{willReadFrequently:!0}),b=xt=>(xt-h(0))/(1e3*s)*_,F=xt=>(xt-u(0))/(r*s)*p,Q=xt=>{xt.forEach((yt,ut)=>ut%2?0:ut?K.lineTo(b(h(yt)),F(u(xt[ut+1]))):K.moveTo(b(h(yt)),F(u(xt[ut+1])))),K.closePath()},tt=(xt,yt)=>{for(let ut=0;ut<2;ut++)for(let[Gt,Ee,T,Jt]of[[p,_,_,1],[_,p,1,_]])for(let qt=0;qt<Gt;qt++){let pe=new Float32Array(Ee),xe=qt*T,De=0;for(let ne=-yt;ne<=yt;ne++)De+=xt[xe+li(ne,0,Ee-1)*Jt];for(let ne=0;ne<Ee;ne++)pe[ne]=De/(yt*2+1),De+=xt[xe+Math.min(Ee-1,ne+yt+1)*Jt]-xt[xe+Math.max(0,ne-yt)*Jt];for(let ne=0;ne<Ee;ne++)xt[xe+ne*Jt]=pe[ne]}return xt},ht=xt=>{let yt=K.getImageData(0,0,_,p).data,ut=new Float32Array(_*p);for(let Gt=0;Gt<ut.length;Gt++)ut[Gt]=yt[Gt*4];return xt?tt(ut,xt):ut},mt=xt=>[...Pe[xt],...Pe.slice(0,xt).flat().filter(yt=>yt.h&&m[yt.l]+yt.h>m[xt]+.5)];for(let xt=0;xt<x;xt++){K.fillStyle="#fff",K.fillRect(0,0,_,p),K.fillStyle="#000";for(let qt=xt+1;qt<x;qt++)for(let pe of Ke[qt])K.beginPath(),Q(pe[0]),pe[1].forEach(Q),K.fill("evenodd");for(let qt of[...mt(xt),...Pe.slice(xt+1).flat()])K.beginPath(),Q(qt.p),K.fill();n&&xt>3&&(K.fillStyle="#0007",K.beginPath(),Q(n.canopy.flat()),K.fill());let yt=ht(M?3:5);K.fillStyle="#000",K.fillRect(0,0,_,p);for(let qt of mt(xt))K.fillStyle=qt.r[0]?"#c8c8c8":"#1c1c1c",K.beginPath(),Q(qt.p),K.fill();let ut=xt<2?5:4;K.fillStyle="#ffffff70";for(let qt of xl[xt])K.beginPath(),K.arc(b(qt[0]),F(qt[1]),ut*_/(1e3*s)*.62,0,7),K.fill();let Gt=ht(2);K.fillStyle="#fff",K.fillRect(0,0,_,p),K.strokeStyle="#000",K.lineWidth=M?1.3:1.9;for(let qt of Pe[xt])K.beginPath(),Q(qt.p),K.stroke();K.fillStyle="#000";for(let qt of Nt[xt])K.beginPath(),K.arc(b(qt[0]),F(qt[1]),qt[2]*_/(1e3*s),0,7),K.fill();let Ee=ht(1),T=xt%4*_,Jt=(xt/4|0)*p;for(let qt=0;qt<p;qt++)for(let pe=0;pe<_;pe++){let xe=qt*_+pe,De=((Jt+qt)*_*v+T+pe)*4;P[De]=yt[xe],P[De+1]=Gt[xe],P[De+2]=90+Ee[xe]*.647,P[De+3]=255}}let Ct=new Jr(P,_*v,p*E);Ct.magFilter=Ct.minFilter=zi,Ct.needsUpdate=!0,wt.lm.value=Ct})();let Wh=()=>({x:0,y:w*.3,z:0,yaw:2.45,pitch:.62,d:gt*1.3/Math.min(1,U.aspect*1.15)}),Xn=Wh(),Qn=Wh(),fn="out",ai=null,Dr=1,Os=1,_n=3,Df=!1,l0=!1,nt={x:0,z:0,l:0,y:0,yaw:0,pitch:0},gn=null,Nr=null,Ss=new Set;function es(){let c=fn==="in"?null:ai;ve.forEach((_,p)=>{_.visible=!Ss.has(p)&&(c==null||p<=c);let v=c===p;_.lid.visible=!v,_.tags.visible=v}),fe.visible=c==null,Te.forEach(_=>{_.g.visible=c==null?!Ss.has(_.f):_.f<c||_.f===c,c!=null&&_.f===c&&(_.g.visible=!1)}),Ui(Kh),y.shadowMap.needsUpdate=!0,_n=3}function c0(){for(let[c,_,p,v]of tn)c.visible=fn==="in"?Math.abs(_-nt.l)<(M?1:2)&&(!v||Math.hypot(v.x-nt.x,v.z-nt.z)<(_===nt.l?62:34)):Xn.d<p&&(ai==null?_>1:_===ai);if(fn==="in"){U.fov=68;let c=Math.min(1,Math.hypot(Gn[0],Gn[1])/3)*Hf,_=1.62+Math.sin(ga*2)*.028*c,p=Math.cos(ga)*.018*c;if(!Al||Ml&&uo(Ml))U.position.set(nt.x+Math.cos(nt.yaw)*p,nt.y+_,nt.z-Math.sin(nt.yaw)*p);else{let v=Math.sin(nt.yaw),E=Math.cos(nt.yaw),P=Math.cos(nt.pitch),it=Math.cos(nt.yaw)*.35,K=-Math.sin(nt.yaw)*.35,b=.3;for(let F=.3;F<=3;F+=.15){let Q=nt.x+(v*F+it*Math.min(1,F))*P,tt=nt.z+(E*F+K*Math.min(1,F))*P;if(fo(nt.l,nt.x,nt.z,Q,tt,.22)||!zr(nt.l,Q,tt)&&Lt(nt.l,d(nt.x),g(nt.z)))break;b=F}U.position.set(nt.x+(v*b+it*Math.min(1,b))*P,nt.y+li(1.72-Math.sin(nt.pitch)*b,.3,2.45),nt.z+(E*b+K*Math.min(1,b))*P)}U.rotation.set(nt.pitch,nt.yaw,0,"YXZ")}else{U.fov=45;let c=Math.cos(Xn.pitch);U.position.set(Xn.x+Math.sin(Xn.yaw)*c*Xn.d,Math.max(.6,Xn.y+Math.sin(Xn.pitch)*Xn.d),Xn.z+Math.cos(Xn.yaw)*c*Xn.d),U.lookAt(Xn.x,Xn.y,Xn.z);let _=Math.cos(Xn.yaw)>=0,p=Math.sin(Xn.yaw)>=0;for(let v of Jn)v.visible=v.way===(v.way<2?_?0:1:p?2:3);for(let v of Hh){let E=Math.cos(-v.an-Xn.yaw)>=0?0:Math.PI;v.rotation.set(-Math.PI/2,0,-v.an+E)}}Hh.forEach(c=>{c.visible=fn==="out"&&ai==null}),U.near=fn==="in"?.08:Math.max(.3,Xn.d*.02),U.updateProjectionMatrix()}function h0(c,_){c===Dr&&_===Os||(Dr=c,Os=_,vi.style.top=Os-142+"px",y.setSize(c,_,!0),U.aspect=c/_,_n=3,fn&&jh())}let u0=gt*3.2,lo=()=>{Qn.d=li(Qn.d,8,u0),Qn.pitch=li(Qn.pitch,.06,1.5),Qn.x=li(Qn.x,-gt*1.1,gt*1.1),Qn.z=li(Qn.z,-gt*1.1,gt*1.1)},Zn={head:new _s(.115,16,12),body:new Kr(.155,.3,4,12),limb:new Kr(.052,.3,3,8),leg:new Kr(.075,.34,3,8),foot:new Zs(.1,.07,.24),hair:new _s(.124,16,10,0,6.2832,0,1.7),brim:new $s(.2,.2,.02,18),cone:new jr(.15,.38,16),ear:new jr(.045,.1,8),cube:new Zs(.21,.2,.2),ball:new _s(.17,18,14)};Zn.leg.translate(0,-.24,0),Zn.limb.translate(0,-.2,0);function f0(c,_,p){let v=new Yn,E=yt=>new _i({color:yt,transparent:!!p,opacity:p?.5:1}),P=c==="wolf"?"#8c95a6":"#e09a4a",it=E(c==="robot"?"#b9c4d0":c==="wolf"||c==="cat"?P:"#dba77f"),K=E(_),b=E(c==="astro"?"#e6eaef":c==="robot"?"#7f8c9b":"#343b4c"),F=E("#1f2329"),Q=(yt,ut,Gt,Ee,T,Jt)=>{let qt=new ni(ut,Gt);return qt.position.set(Ee,T,Jt),qt.castShadow=!1,yt.add(qt),qt},tt=new Yn;v.add(tt),Q(tt,Zn.body,K,0,1.18,0).scale.set(1.15,1,.8),Q(tt,Zn.body,b,0,.97,0).scale.set(1.05,.45,.8);let ht=new Yn;if(ht.position.set(0,1.59,0),tt.add(ht),c==="robot"?Q(ht,Zn.cube,it,0,0,0):c==="astro"?(Q(ht,Zn.ball,E("#f4f6f9"),0,0,0),Q(ht,Zn.head,E("#24406b"),0,0,-.085)):Q(ht,Zn.head,it,0,0,0).scale.set(.92,1.12,1),Q(ht,Zn.limb,it,0,0,0).scale.set(1,.4,1),c==="explorer")Q(ht,Zn.brim,E("#b98a4a"),0,.07,0),Q(ht,Zn.hair,E("#cfa05a"),0,.06,0).scale.set(1,.8,1);else if(c==="knight")Q(ht,Zn.hair,E("#b9c4d0"),0,.01,0).scale.set(1.08,1.08,1.08),Q(ht,Zn.cone,K,0,.24,.02).scale.set(.3,.6,.3);else if(c==="wizard")Q(ht,Zn.brim,E("#5b3a9e"),0,.07,0).scale.set(1.15,1,1.15),Q(ht,Zn.cone,E("#5b3a9e"),0,.26,0);else if(c==="ninja")Q(ht,Zn.hair,F,0,.005,.012).scale.set(1.04,1.2,1.04);else if(c==="wolf"||c==="cat"){for(let yt of[-.06,.06])Q(ht,Zn.ear,it,yt,.15,0);Q(ht,Zn.head,E("#f2ede6"),0,-.04,-.085).scale.set(.45,.35,.5)}let mt=[],Ct=[];for(let yt of[-1,1]){let ut=new Yn;ut.position.set(yt*.085,.92,0),tt.add(ut);let Gt=Q(ut,Zn.leg,b,0,0,0),Ee=new Yn;Ee.position.set(0,-.43,0),ut.add(Ee),Q(Ee,Zn.leg,b,0,.02,0).scale.set(.85,.92,.85),Q(Ee,Zn.foot,F,0,-.45,-.05),mt.push([ut,Ee]);let T=new Yn;T.position.set(yt*.215,1.4,0),tt.add(T),Q(T,Zn.limb,K,0,0,0);let Jt=new Yn;Jt.position.set(0,-.33,0),T.add(Jt),Q(Jt,Zn.limb,it,0,.05,0).scale.set(.82,.85,.82),Ct.push([T,Jt])}let xt=new ni(new ur(.3,20),new fi({color:"#000",transparent:!0,opacity:.28,depthWrite:!1}));return xt.rotation.x=-Math.PI/2,xt.position.y=.06,xt.renderOrder=1,v.add(xt),v.pose=(yt,ut)=>{tt.position.y=Math.abs(Math.sin(yt))*.035*ut,tt.rotation.y=Math.sin(yt)*.07*ut,mt.forEach(([Gt,Ee],T)=>{let Jt=yt+T*Math.PI;Gt.rotation.x=Math.sin(Jt)*.55*ut,Ee.rotation.x=-Math.max(0,Math.cos(Jt))*.85*ut}),Ct.forEach(([Gt,Ee],T)=>{let Jt=yt+(T+1)*Math.PI;Gt.rotation.x=Math.sin(Jt)*.5*ut,Gt.rotation.z=(T?1:-1)*.035,Ee.rotation.x=.25+Math.max(0,Math.sin(Jt))*.4*ut})},v.pose(0,0),v}let Nf=c=>c.traverse(_=>{_.isMesh&&_.material.dispose()}),da=new Map,Dy=0;function Uf(){let c=i.people(),_=new Set;for(let p of c){if(fn==="in"&&p.me&&!Al)continue;_.add(p.id);let v=da.get(p.id),E=[p.look,p.c,p.n,p.say||"",p.dim,(da.get(p.id)||{}).tagOnly&&p.say].join("|");if(v||(v={s:new Fo(new qa({transparent:!0,depthTest:!1,toneMapped:!1})),key:""},v.s.center.set(.5,.14),v.s.renderOrder=9,k.add(v.s),da.set(p.id,v)),v.key!==E){v.key=E;let ut=document.createElement("canvas");ut.width=256,ut.height=256;let Gt=ut.getContext("2d");v.tagOnly||(Gt.save(),Gt.translate(128,218),Gt.scale(3,3),Gt.globalAlpha=p.dim?.5:1,i.chara(Gt,p.look,p.c),Gt.restore());let Ee=(T,Jt,qt,pe,xe)=>{Gt.font=`700 ${xe}px system-ui`;let De=Gt.measureText(T).width;De>232&&(Gt.font=`700 ${xe*232/De}px system-ui`,De=232),Gt.fillStyle=qt,Gt.beginPath(),Gt.roundRect(128-De/2-11,Jt-xe*.7,De+22,xe*1.4,xe*.7),Gt.fill(),Gt.fillStyle=pe,Gt.textAlign="center",Gt.textBaseline="middle",Gt.fillText(T,128,Jt+1)};Ee(p.n,238,"#fffffff0","#17251f",23),p.say&&Ee(p.say,v.tagOnly?192:24,"#17251f","#fff",24),v.s.material.map&&v.s.material.map.dispose(),v.s.material.map=new ki(ut),v.s.material.map.colorSpace=ii,v.s.material.needsUpdate=!0,_n=2}let P=p.me&&fn==="in",it=P?We(nt.x,nt.y,nt.z):We(h(p.x),Sl(h(p.x),u(p.y))?0:m[p.l],u(p.y));v.at||(v.at=it.clone());let K=performance.now(),b=Math.min(.1,(K-(v.t||K))/1e3);v.t=K,(v.at.distanceTo(it)>12||Math.abs(v.at.y-it.y)>1.5&&!P)&&v.at.copy(it);let F=P?1:1-Math.exp(-b*7),Q=v.at.x,tt=v.at.z;v.at.lerp(it,F);let ht=Math.hypot(v.at.x-Q,v.at.z-tt),mt=P?Math.hypot(Gn[0],Gn[1]):b?ht/b:0;if(v.amt=(v.amt||0)+(Math.min(1,mt/2.2)-(v.amt||0))*(1-Math.exp(-b*9)),v.ph=P?ga:(v.ph||0)+ht*2.1,P)v.yaw=Gr;else if(ht>.002){let ut=Math.atan2(-(v.at.x-Q),-(v.at.z-tt))-(v.yaw||0);ut=Math.atan2(Math.sin(ut),Math.cos(ut)),v.yaw=(v.yaw||0)+ut*(1-Math.exp(-b*8))}(ht>1e-4||v.amt>.01)&&(_n=Math.max(_n,1));let Ct=U.position.distanceTo(v.at),xt=!Ss.has(p.l)&&(fn==="in"||ai==null||p.l<=ai),yt=xt&&Ct<45&&!(P&&Ct<.9);if(yt&&(!v.g||v.gk!==p.look+p.c+p.dim)&&(v.g&&(k.remove(v.g),Nf(v.g)),v.g=f0(p.look,p.c,p.dim),v.gk=p.look+p.c+p.dim,k.add(v.g)),v.g&&(v.g.visible=yt,yt&&(v.g.position.copy(v.at),v.g.rotation.y=v.yaw||0,v.g.pose(v.ph,v.amt))),v.s.position.copy(v.at),v.s.visible=xt&&!(P&&!p.say),v.tagOnly=yt,yt){let ut=p.say?.36:.16,Gt=Math.max(p.say?1.9:1,Ct*(p.say?.17:.13));v.s.material.map.repeat.set(1,ut),v.s.center.set(.5,0),v.s.position.y+=1.84,v.s.scale.set(Gt,Gt*ut,1)}else{v.s.material.map.repeat.set(1,1),v.s.center.set(.5,.14);let ut=Math.max(fn==="in"?3.4:4,Ct*(fn==="in"?.07:.13));v.s.scale.set(ut,ut,1)}v.p=p}for(let[p,v]of da)_.has(p)||(k.remove(v.s),v.g&&(k.remove(v.g),Nf(v.g)),v.s.material.map.dispose(),v.s.material.dispose(),da.delete(p),_n=2)}let Ur=new Yn;{let c=new fi({color:"#e0362c",depthTest:!1,toneMapped:!1}),_=new ni(new _s(.5,16,12),c),p=new ni(new jr(.42,1.1,16),c);_.position.y=1.3,p.rotation.x=Math.PI,p.position.y=.55,_.renderOrder=p.renderOrder=8,Ur.add(_,p),Ur.visible=!1,k.add(Ur)}let fs=(()=>{if(!n)return null;let c=M?60:110,_={head:[Zn.head,1],hair:[Zn.hair,1],body:[Zn.body,2],limb:[Zn.limb,5],leg:[Zn.leg,4],foot:[Zn.foot,2],bag:[Zn.cube,1]},p=new Yn,v={};for(let et in _){let $=new xi(_[et][0],new _i,c*_[et][1]);$.frustumCulled=!1,$.instanceMatrix.setUsage(df),$.setColorAt(0,Ve),v[et]=$,p.add($)}k.add(p);let E=new xi(new ur(.3,14).rotateX(-Math.PI/2),new fi({color:"#000",transparent:!0,opacity:.25,depthWrite:!1}),c);E.frustumCulled=!1,E.renderOrder=1,p.add(E);let P=new yn,it=new yn,K=new yn,b=new xs,F=new yn,Q=new Tn,tt={},ht=(et,$,N)=>{let Y=tt[et]++;v[et].setMatrixAt(Y,$),v[et].setColorAt(Y,Q.set(N))},mt=(et,$,N,Y,V,o,f,R,W)=>{K.copy($).multiply(F.makeScale(o,f,R).setPosition(N,Y,V)),ht(et,K,W)},Ct=(et,$,N,Y,V,o,f=0)=>(et.makeRotationFromEuler(b.set(o,0,f)).setPosition(N,Y,V),et.premultiply($),et),xt=new yn,yt=new yn,ut=new yn,Gt=0;function Ee(et){if(Gt>=c)return;let $=Math.sin(et.ph||0),N=et.amt||0;ut.makeRotationY(et.yaw).scale(new pt(et.h*et.w,et.h,et.h*et.w)).setPosition(et.x,et.y+(et.sit?.53-.92*et.h:Math.abs($)*.035*N),et.z),mt("body",ut,0,1.18,0,1.15,1,.8,et.top),mt("body",ut,0,.97,0,et.long?1.18:1.05,et.long?.8:.45,et.long?.95:.8,et.long?et.top:et.low),mt("head",ut,0,1.59,0,.92,1.12,1,et.skin),mt("limb",ut,0,1.59,0,1,.4,1,et.scarf?et.hair:et.skin),et.scarf?(mt("hair",ut,0,1.59,.012,1.08,1.2,1.08,et.hair),mt("body",ut,0,1.4,.01,1.05,.36,.92,et.hair)):mt("hair",ut,0,1.605,.012,1.01,1.12,1.04,et.hair);for(let Y=0;Y<2;Y++){let V=Y?1:-1,o=(et.ph||0)+Y*Math.PI;Ct(xt,ut,V*.085,.92,0,et.sit?1.48:Math.sin(o)*.55*N),mt("leg",xt,0,0,0,1,1,1,et.low),Ct(yt,xt,0,-.43,0,et.sit?-1.48:-Math.max(0,Math.cos(o))*.85*N),mt("leg",yt,0,.02,0,.85,.92,.85,et.low),mt("foot",yt,0,-.45,-.05,1,1,1,"#25282c");let f=o+Math.PI;Ct(xt,ut,V*.215,1.4,0,et.sit?.75:Math.sin(f)*.5*N,V*.06),mt("limb",xt,0,0,0,1,1,1,et.top),Ct(yt,xt,0,-.33,0,et.sit?.75:.25+Math.max(0,Math.sin(f))*.4*N),mt("limb",yt,0,.05,0,.82,.85,.82,et.long?et.top:et.skin),Y&&et.bag&&!et.sit&&mt("bag",yt,0,-.5,0,.9,1.1,.45,et.top==="#e9e6df"?"#a8463c":"#e9e6df")}P.makeScale(1,1,1).setPosition(et.x,et.y+.07,et.z),E.setMatrixAt(Gt,P),Gt++}let T=vs(777),Jt=t.levels.map((et,$)=>{let N=i.paths&&i.paths[$]||[],Y=Math.round(($<2?8:$===2?44:$===4?32:16)*(M?.6:1));return N.length?Array.from({length:Y},()=>({...Mt(T),l:$,path:null,v:.85+T()*.55,off:(T()-.5)*.3})):[]}),qt=[];Te.forEach((et,$)=>{if(!(et.belt||et.st||T()<.3))for(let N=0;N<(T()<.4?2:1);N++)qt.push({...Mt(T),e:et,t:T()})});let pe=(et,$)=>{let N=i.paths[et.l],Y=N[T()*N.length|0],V=T()<.5?Y:Y.slice().reverse().reduce((R,W,z,L)=>(z%2&&R.push(W,L[z-1]),R),[]),o=[];for(let R=0;R<V.length;R+=2)o.push([h(V[R]),u(V[R+1])]);if(et.path=o,et.i=1,et.x=o[0][0],et.z=o[0][1],et.y=m[et.l],et.wait=$?0:T()*3,$){et.i=1+(T()*(o.length-1)|0);let R=o[et.i-1],W=o[et.i],z=T();et.x=R[0]+(W[0]-R[0])*z,et.z=R[1]+(W[1]-R[1])*z}let f=et.path[et.i];et.yaw=Math.atan2(-(f[0]-et.x),-(f[1]-et.z)),et.ph=T()*6},xe=!0,De=[],ne=0,Mn=-1;return{get on(){return xe},set on(et){xe=et,_n=3},LV:Jt,EXTRA:jt,tick(et){let $=fn==="in"?nt.l:ai,N=xe&&$!=null&&(fn==="in"||Xn.d<150);if(p.visible=N,!N)return;for(let f in _)tt[f]=0;Gt=0;let Y=fn==="in"?nt.x:Xn.x,V=fn==="in"?nt.z:Xn.z,o=fn==="in"?48:70;ne-=et,(ne<0||Mn!==$)&&(ne=.7,Mn=$,De=jt[$].map(f=>[Math.hypot(f.x-Y,f.z-V),f]).filter(f=>f[0]<o*.7).sort((f,R)=>f[0]-R[0]).slice(0,M?26:56).map(f=>f[1]));for(let f of Jt[$]){if(f.path||pe(f,!0),f.wait>0){f.wait-=et;continue}let R=f.path[f.i],W=R[0]-f.x,z=R[1]-f.z,L=Math.hypot(W,z),X=f.v;if(fn==="in"){let ct=nt.x-f.x,rt=nt.z-f.z;Math.hypot(ct,rt)<1.1&&ct*W+rt*z>0&&(X=0)}if(L<.15+X*et){if(++f.i>=f.path.length){pe(f);continue}}else f.x+=W/L*X*et,f.z+=z/L*X*et;let Z=Math.atan2(-W,-z)-f.yaw;if(Z=Math.atan2(Math.sin(Z),Math.cos(Z)),f.yaw+=Z*(1-Math.exp(-et*6)),f.amt=(f.amt||0)+((X?.62+X*.2:0)-(f.amt||0))*(1-Math.exp(-et*8)),f.ph+=X*et*2.3/f.h,Math.hypot(f.x-Y,f.z-V)<o){let ct=Math.cos(f.yaw)*f.off,rt=-Math.sin(f.yaw)*f.off;f.x+=ct,f.z+=rt,Ee(f),f.x-=ct,f.z-=rt}}for(let f of qt){let R=f.e;if(!R.g.visible||R.way<0||R.f!==$&&R.t!==$||(f.t+=et*.62/(R.run+1.6),f.t>1.4&&(f.t=0),f.t>1))continue;let W=f.t*(R.run+1.6)-.8,z=li(W/R.run,0,1);f.x=R.x+R.dx*(W-R.run/2)-R.dz*.22,f.z=R.z+R.dz*(W-R.run/2)+R.dx*.22,f.y=m[R.f]+R.rise*z+.02,f.yaw=Math.atan2(-R.dx,-R.dz),f.amt=0,Ee(f)}for(let f of De)Ee(f);for(let f in v)v[f].count=tt[f],v[f].instanceMatrix.needsUpdate=!0,v[f].instanceColor.needsUpdate=!0;E.count=Gt,E.instanceMatrix.needsUpdate=!0,(fn==="in"||Jt[$].length)&&(_n=Math.max(_n,1))}}})(),pa=ie.length?new xi(tr,new fr({color:"#c9d0d3",metalness:.55,roughness:.32,envMap:Ft,envMapIntensity:.8}),ie.length*2):null,co=ie.map(()=>0);pa&&(pa.frustumCulled=!1,k.add(pa));let ws=new Map;for(let c of Ot){let _=ws.get(c.id);_||ws.set(c.id,_={id:c.id,x:c.cx,z:c.cz,ls:[],open:0,state:"idle",hold:0,go:null,v:0}),_.ls.includes(c.l)||_.ls.push(c.l)}for(let c of ws.values())c.ls.sort((_,p)=>_-p),c.l=c.ls[(c.x*7+900|0)%c.ls.length],c.y=m[c.l];let Fr=new Yn,Xh=new Yn,Ml=null,Or=!1,qh="",gr=null,bl=document.createElement("canvas");bl.width=512,bl.height=512;let Yh=new ki(bl);if(Yh.colorSpace=ii,ws.size){let c=new Ce,_=new Ce,p=new Ce,v=new Ce,E=A("#b9c1c5"),P=A("#a5aeb3");for(let b of[-1,1]){for(let F=0;F<3;F++)c.box(b*.728,-.72+F*.72,.02,.7,0,.02,2.18,F&1?E:P);c.box(b*.69,0,.045,1.05,0,.92,.97,A("#e4e8ea"));for(let F of[-1,1])c.box(b*.56,F*1.03,.36,.03,0,2.08,2.18,P)}c.box(0,0,1.48,2.2,0,-.02,.055,A("#4d5558"));for(let b=0;b<4;b++)for(let F=0;F<6;F++)b+F&1&&c.box(-.54+b*.36,-.9+F*.36,.36,.36,0,.05,.058,A("#5d666a"));c.box(0,0,1.48,2.2,0,2.18,2.22,A("#d9dcdc")),_.box(0,0,.8,1.5,0,2.165,2.18,A("#fff6e4")),c.box(.7,.78,.03,.34,0,.8,1.72,A("#2a3033")),c.box(-.7,-.78,.03,.34,0,.8,1.72,A("#2a3033"));for(let b of[-1,1])for(let F of[-.375,.375])p.box(F,b*1.075,.742,.03,0,.05,2.15,F<0?A("#c5ccd0"):A("#bdc5c9"));for(let[b,F,Q]of[[.682,.78,-1],[-.682,-.78,1]])v.quad([b,.84,F+Q*-.15],[b,.84,F+Q*.15],[b,1.68,F+Q*.15],[b,1.68,F+Q*-.15],[Q,0,0],Ve,[[.5,0],[0,0],[0,1],[.5,1]]);for(let b of[-1,1])v.quad([-.24*-b,2.02,b*1.02],[.24*-b,2.02,b*1.02],[.24*-b,2.16,b*1.02],[-.24*-b,2.16,b*1.02],[0,0,-b],Ve,[[.5,.7],[1,.7],[1,1],[.5,1]]);let it=new fi({vertexColors:!0,side:Pi}),K=new fi({map:Yh,toneMapped:!1});Fr.add(c.mesh(it,!1,!1),_.mesh(_t.glow,!1,!1),v.mesh(K,!1,!1)),Xh.add(p.mesh(it,!1,!1)),Fr.add(Xh),Fr.traverse(b=>b.layers.enable(1)),Fr.visible=!1,k.add(Fr)}function ho(c){let _=bl.getContext("2d"),p=P=>t.levels[P].name,v=c.show==null?c.l:c.show;_.fillStyle="#1c2224",_.fillRect(0,0,512,512),_.textAlign="center",_.textBaseline="middle",_.fillStyle="#ff9d3b",_.font="800 52px system-ui,sans-serif",_.fillText((c.state==="moving"?c.go>c.l?"\u25B2 ":"\u25BC ":"")+p(v),128,44),_.font="800 92px system-ui,sans-serif",_.fillText((c.state==="moving"?c.go>c.l?"\u25B2 ":"\u25BC ":"")+p(v),384,78),c.ls.slice().reverse().forEach((P,it)=>{let b=120+it*62;_.fillStyle=P===c.go?"#ffcf4a":"#dfe4e6",_.beginPath(),_.arc(128,b,26,0,7),_.fill(),_.fillStyle="#1c2224",_.font="800 28px system-ui,sans-serif",_.fillText(p(P),128,b+1)}),Yh.needsUpdate=!0,_n=3}function d0(){try{gr||(gr=new(window.AudioContext||window.webkitAudioContext)),gr.state!=="running"&&gr.resume();let c=gr.currentTime;[880,660].forEach((_,p)=>{let v=gr.createOscillator(),E=gr.createGain();v.frequency.value=_,E.gain.setValueAtTime(0,c+p*.28),E.gain.linearRampToValueAtTime(.05,c+p*.28+.02),E.gain.exponentialRampToValueAtTime(5e-4,c+p*.28+.7),v.connect(E).connect(gr.destination),v.start(c+p*.28),v.stop(c+p*.28+.75)})}catch{}}let uo=c=>fn==="in"&&Math.abs(nt.x-c.x)<.76&&Math.abs(nt.z-c.z)<1.08&&(nt.l===c.l||c.rider),Ny=c=>ie.filter(_=>_[5]===c.id&&_[0]===c.l);function p0(c){return c.ok==null&&(c.ok=zr(c[0],c[1],c[3]+c[4]*.65)&&kr(c[0],c[1],c[3]+c[4]*.65)[2]<.12),c.ok}function Br(c,_){let p=ws.get(c);return!p||!p.ls.includes(_)?!1:p.state==="moving"||p.state==="closing"?(p.go!==_&&!p.rider&&(p.next=_),!0):p.l===_?(p.state="opening",p.hold=5,!0):(p.go=_,p.state="closing",ho(p),!0)}function Ff(c,_){if(!pa)return;let p=_;for(let b of ws.values()){let F=fn==="in"&&Math.hypot(nt.x-b.x,nt.z-b.z)<3,Q=uo(b);if(!(b.state==="idle"&&!F&&b.open===0)){if(b.state==="idle"&&F&&nt.l===b.l&&b.open<.5&&Math.hypot(nt.x-b.x,nt.z-b.z)<2.3&&(b.state="opening",b.hold=4),b.state==="opening")b.open=Math.min(1,b.open+c/.9),b.open>=1&&(b.state="open");else if(b.state==="open"){let tt=fn==="in"&&nt.l===b.l&&Math.abs(nt.x-b.x)<.8&&Math.abs(Math.abs(nt.z-b.z)-1.13)<.5;(Q||F&&nt.l===b.l||tt)&&(b.hold=Math.max(b.hold,1.5)),b.hold-=c,b.hold<=0&&(b.state="closing")}else if(b.state==="closing")fn==="in"&&nt.l===b.l&&Math.abs(nt.x-b.x)<.8&&Math.abs(Math.abs(nt.z-b.z)-1.13)<.42?cn||Q?(nt.z+=Math.sign(b.z-nt.z)*Math.min(c*1.2,Math.abs(b.z-nt.z)),_n=2):(b.state="opening",b.hold=3):b.open=Math.max(0,b.open-c/.9),b.open<=0&&(b.go!=null?(b.state="moving",b.rider=Q,b.v=0,b.from=b.l,ho(b),b.rider&&(gn=null,ei=null)):b.state="idle");else if(b.state==="moving"){let tt=m[b.go],ht=tt-b.y,mt=b.rider?2.4:5,Ct=Math.min(mt,Math.sqrt(2*1.3*Math.abs(ht))+.06);b.v=Math.min(Ct,b.v+1.3*c);let xt=Math.min(Math.abs(ht),b.v*c);b.y+=Math.sign(ht)*xt;let yt=b.ls[0];for(let ut=0;ut<x;ut++)Math.abs(m[ut]-b.y)<Math.abs(m[yt]-b.y)&&(yt=ut);if(yt!==b.show&&(b.show=yt,ho(b)),b.rider&&(nt.y=b.y,_n=2),Math.abs(tt-b.y)<.004){b.y=tt;let ut=b.rider;if(b.l=b.go,b.go=null,b.show=null,b.state="opening",b.hold=5,b.rider=!1,ut&&(nt.l=b.l,nt.y=b.y,i.onLevel(nt.l),wl=0,El(),es()),F&&d0(),b.next!=null){let Gt=b.next;b.next=null,Gt!==b.l&&!ut&&Br(b.id,Gt)}ho(b)}}for(let tt=0;tt<ie.length;tt++){let ht=ie[tt];if(ht[5]!==b.id)continue;let mt=ht[0]===b.l&&b.state!=="moving"&&p0(ht)?b.open*b.open*(3-2*b.open):0;Math.abs(co[tt]-mt)>5e-4&&(co[tt]=mt,p=!0)}}}let v=null,E=9;if(fn==="in")for(let b of ws.values()){let F=Math.hypot(nt.x-b.x,nt.z-b.z);F<E&&(b.rider||b.l===nt.l)&&(E=F,v=b)}Ml!==v&&(Ml=v,v&&ho(v),_n=3),Fr.visible=!!v,v&&(Fr.position.set(v.x,v.y,v.z),Xh.visible=v.state==="moving");let P=!!(v&&v.rider&&v.state==="moving");if(P!==Or&&(Or=P,P?U.layers.set(1):U.layers.set(0),_n=3),ie.forEach(([b],F)=>{let Q=fn==="in"?!Ss.has(b)&&Math.abs(b-nt.l)<2:!Ss.has(b)&&(ai==null||b<=ai);Q!==ie[F].vis&&(ie[F].vis=Q,p=!0)}),p){let b=new yn;ie.forEach(([F,Q,tt,ht,mt],Ct)=>{for(let xt of[0,1]){let yt=(xt?1:-1)*(.375+co[Ct]*.7);ie[Ct].vis?b.makeScale(.745,2.11,.035).setPosition(Q+yt,tt+1.055,ht-xt*.001-mt*.02*co[Ct]):b.makeScale(0,0,0),pa.setMatrixAt(Ct*2+xt,b)}}),pa.instanceMatrix.needsUpdate=!0,_n=Math.max(_n,1)}let it=null;if(fn==="in"&&!gn)for(let b of ws.values()){let F=uo(b),Q=Math.hypot(nt.x-b.x,nt.z-b.z);if(F||Q<2.7&&b.ls.includes(nt.l)){it={k:"lift",name:"Lift",id:b.id,inside:F,at:nt.l,car:b.l,show:b.show==null?b.l:b.show,state:b.state,go:b.go,to:b.ls.filter(tt=>!Ss.has(tt))};break}}let K=it?[it.id,it.inside,it.at,it.show,it.state,it.go].join():"";K!==qh&&(qh=K,i.onHop&&i.onHop(it))}function Of(){for(let c of ws.values())c.rider&&(c.rider=!1,c.y=m[c.l],c.go=null,c.show=null,c.state="idle",c.open=0);Or=!1,U.layers.set(0)}let m0=(c,_,p)=>{let v=null;for(let E=0;E<ie.length;E++){let P=ie[E];P[0]===c&&co[E]<.75&&Math.abs(P[1]-_)<3&&Math.abs(P[3]-p)<3&&(v=v||[]).push(P[6])}return v},Bs=null,cn=null,Zh=(()=>{let c=document.createElement("canvas");c.width=64,c.height=64;let _=c.getContext("2d");_.fillStyle="#1f6fe0",_.fillRect(0,0,64,64),_.fillStyle="#fff",_.beginPath(),_.moveTo(14,18),_.lineTo(34,32),_.lineTo(14,46),_.lineTo(24,46),_.lineTo(44,32),_.lineTo(24,18),_.closePath(),_.fill();let p=new ki(c);return p.wrapS=$r,p.colorSpace=ii,p.anisotropy=4,p})();function g0(c){if(Bs&&(k.remove(Bs),Bs.traverse(P=>P.geometry&&P.geometry.dispose()),Bs=null),_n=3,!c)return;Bs=new Yn;let _=new fi({map:Zh,toneMapped:!1,transparent:!0,opacity:.93,side:Pi,depthWrite:!1}),p=.24,v=0,E=(P,it,K=We(0,1,0))=>{let b=new Ce;for(let Q=1;Q<P.length;Q++){let tt=P[Q-1],ht=P[Q],mt=ht[0]-tt[0],Ct=ht[2]-tt[2],xt=Math.hypot(mt,Ct,ht[1]-tt[1]);if(xt<.02)continue;let yt=Math.hypot(mt,Ct)||1,ut=-Ct/yt*p,Gt=mt/yt*p,Ee=Q<P.length-1?.12:0,T=Q>1?.12:0,Jt=mt/xt,qt=(ht[1]-tt[1])/xt,pe=Ct/xt,xe=[tt[0]-Jt*T,tt[1]-qt*T,tt[2]-pe*T],De=[ht[0]+Jt*Ee,ht[1]+qt*Ee,ht[2]+pe*Ee],ne=v/.8,Mn=(v+xt)/.8;b.quad([xe[0]-ut,xe[1],xe[2]-Gt],[De[0]-ut,De[1],De[2]-Gt],[De[0]+ut,De[1],De[2]+Gt],[xe[0]+ut,xe[1],xe[2]+Gt],[0,1,0],Ve,[[ne,1],[Mn,1],[Mn,0],[ne,0]]),v+=xt}let F=b.mesh(_,!1,!1);F&&(F.renderOrder=5,F.lv=it,Bs.add(F))};for(let P of c.legs)if(P.k==="walk"){let it=m[P.l]+.11,K=[];for(let b=0;b<P.pts.length;b+=2)K.push([h(P.pts[b]),it,u(P.pts[b+1])]);E(K,[P.l])}else if(P.k==="esc"){let it=m[P.from]+.2,K=m[P.to]+.2,b=[h(P.a[0]),u(P.a[1])],F=[h(P.b[0]),u(P.b[1])],Q=Math.hypot(F[0]-b[0],F[1]-b[1])||1,tt=xt=>[b[0]+(F[0]-b[0])*xt,b[1]+(F[1]-b[1])*xt],ht=1/Q,mt=tt(ht),Ct=tt(1-ht);E([[b[0],it,b[1]],[mt[0],it,mt[1]],[Ct[0],K,Ct[1]],[F[0],K,F[1]]],[P.from,P.to])}else{let it=new ni(new $s(.16,.16,Math.abs(m[P.to]-m[P.from]),12),new fi({color:"#1f6fe0",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1})),K=Ot.find(b=>Math.hypot(b.x-h(P.a[0]),b.z-u(P.a[1]))<1)||{cx:h(P.a[0]),cz:u(P.a[1])};it.position.set(K.cx,(m[P.to]+m[P.from])/2,K.cz),it.lv=[P.from,P.to],Bs.add(it)}k.add(Bs)}function Bf(c){if(!Bs)return;Zh.offset.x=(Zh.offset.x-c*1.1)%1;let _=fn==="in";for(let p of Bs.children)p.visible=p.lv.some(v=>!Ss.has(v)&&(_?Math.abs(v-nt.l)<2:ai==null||v===ai)),p.material.depthTest=_;_n=Math.max(_n,1)}function zf(c){if(gn)return null;let _=cn.legs[cn.i];if(!_)return cn=null,i.onGuide&&i.onGuide(!1),null;if(_.k==="walk"){if(nt.l!==_.l)return cn=null,i.onGuide&&i.onGuide(!1),null;let b=[h(_.pts[cn.j*2]),u(_.pts[cn.j*2+1])],F=b[0]-nt.x,Q=b[1]-nt.z,tt=Math.hypot(F,Q),ht=cn.j>=_.pts.length/2-1;if(tt<(ht?.3:.55))return ht?(cn.i++,cn.j=0):cn.j++,cn.stuck=0,[0,0,1];let mt=cn.i*1e4+cn.j;if(cn.best=Math.min(cn.last!==mt?1e9:cn.best,tt),cn.last!==mt&&(cn.last=mt,cn.stuck=0),(tt>cn.best+.01||Math.hypot(Gn[0],Gn[1])<.3)&&(cn.stuck+=c),cn.stuck>9)return cn=null,i.onGuide&&i.onGuide(!1,!0),null;let Ct=ht?Math.min(2.6,tt*3+.5):2.6;return[F/tt*Ct,Q/tt*Ct]}if(_.k==="esc"||_.k==="stairs"){let b=Te.find(F=>{let Q=_.to>_.from?F.lo:F.hi;return F.f===Math.min(_.from,_.to)&&F.t===Math.max(_.from,_.to)&&Math.hypot(Q[0]-h(_.a[0]),Q[1]-u(_.a[1]))<1});return b?(cn.i++,cn.j=0,b.way=_.to>_.from?1:-1,gn={e:b,way:b.way,s:b.way>0?.02:b.run+1.98,v:0},null):$h(_)}let p=b=>Ot.find(F=>F.l===b&&Math.hypot(F.x-h(b===_.from?_.a[0]:_.b[0]),F.z-u(b===_.from?_.a[1]:_.b[1]))<1.3),v=p(_.from),E=v&&ws.get(v.id);if(!E)return $h(_);let P=(b,F,Q)=>{let tt=b-nt.x,ht=F-nt.z,mt=Math.hypot(tt,ht),Ct=Math.min(1.7,mt*3+.3);return mt<Q?null:[tt/mt*Ct,ht/mt*Ct]};if(cn.w=(cn.w||0)+c,cn.w>60)return cn.w=0,$h(_);if(nt.l===_.from&&!E.rider&&E.l!==_.to||E.rider){if(E.rider||E.state==="moving"&&E.go!==_.from)return[0,0];if(!uo(E)||E.l!==_.from){if(E.l!==_.from){if(E.state!=="moving"&&E.go==null){let F=E.ls.indexOf(_.from),Q=E.ls[F?F-1:1];E.l=Q,E.y=m[Q],E.open=0,E.state="idle",Br(E.id,_.from)}return[0,0]}return E.open<.95?((E.state==="idle"||E.state==="closing")&&Br(E.id,_.from),[0,0]):P(E.x,E.z,.08)||[0,0]}let b=P(E.x,E.z,.12);return b||(E.go==null&&Br(E.id,_.to),[0,0])}if(E.open<.95)return(E.state==="idle"||E.state==="closing")&&Br(E.id,_.to),[0,0];let it=p(_.to),K=P(it?it.x:E.x,it?it.z:E.z,.35);return K||(cn.i++,cn.j=0,cn.w=0,null)}function $h(c){return cn.i++,cn.j=0,[nt.x,nt.z]=[h(c.b[0]),u(c.b[1])],nt.l=c.to,nt.y=m[c.to],gn=null,i.onLevel(nt.l),es(),null}let x0=n?Ke[0][0][0]:null,Sl=(c,_)=>n&&Math.hypot(c,_)<330&&!Di(x0,d(c),g(_)),zr=(c,_,p)=>le(c,d(_),g(p))||c===0&&Sl(_,p),fo=(c,_,p,v,E,P=.28)=>{let it=v-_,K=E-p,b=Math.hypot(it,K)||1,F=v+it/b*P,Q=E+K/b*P;for(let tt of Vf(c,_,p)[0]){let ht=tt[2]-tt[0],mt=tt[3]-tt[1],Ct=F-_,xt=Q-p,yt=Ct*mt-xt*ht;if(Math.abs(yt)<1e-9)continue;let ut=((tt[0]-_)*mt-(tt[1]-p)*ht)/yt,Gt=((tt[0]-_)*xt-(tt[1]-p)*Ct)/yt;if(ut>=0&&ut<=1&&Gt>=-.01&&Gt<=1.01)return!0}return!1},xr=.27,ma=4,kf=t.levels.map(()=>null),Gf=(c,_)=>(c+500)*1e3+_+500;function Vf(c,_,p){let v=_0(c,_,p),E=m0(c,_,p),P=vl(c,_,p);return E||P?[E?v[0].concat(E):v[0],P?v[1].concat(P):v[1]]:v}function _0(c,_,p){let v=kf[c];if(!v){v=kf[c]=new Map;let E=(P,it,K,b,F,Q)=>{for(let tt=Math.floor((Math.min(P,K)-Q)/ma);tt<=Math.floor((Math.max(P,K)+Q)/ma);tt++)for(let ht=Math.floor((Math.min(it,b)-Q)/ma);ht<=Math.floor((Math.max(it,b)+Q)/ma);ht++){let mt=Gf(tt,ht),Ct=v.get(mt);Ct||v.set(mt,Ct=[[],[]]),Ct[F.length===4?0:1].push(F)}};for(let P of c===0?ze[0].concat(If):ze[c])E(P[0],P[1],P[2],P[3],P,.5);for(let P of Nt[c])E(P[0],P[1],P[0],P[1],P,P[2]+.5)}return v.get(Gf(Math.floor(_/ma),Math.floor(p/ma)))||[[],[]]}function kr(c,_,p){let v=0;for(let E=0;E<4;E++){let[P,it]=Vf(c,_,p),K=!1;for(let b of P){let F=b[2]-b[0],Q=b[3]-b[1],tt=li(((_-b[0])*F+(p-b[1])*Q)/(F*F+Q*Q||1),0,1),ht=_-b[0]-F*tt,mt=p-b[1]-Q*tt,Ct=Math.hypot(ht,mt);Ct<xr&&Ct>1e-6&&(_+=ht/Ct*(xr-Ct),p+=mt/Ct*(xr-Ct),v=Math.max(v,xr-Ct),K=!0)}for(let b of it){let F=_-b[0],Q=p-b[1],tt=Math.hypot(F,Q)||1e-6;tt<b[2]+xr&&(_+=F/tt*(b[2]+xr-tt),p+=Q/tt*(b[2]+xr-tt),v=Math.max(v,b[2]+xr-tt),K=!0)}if(!K)break}return[_,p,v]}function Jh(c,_,p){for(let v=0;v<60;v+=.5)for(let E=0;E<(v?16:1);E++){let P=E*Math.PI/8,it=_+Math.cos(P)*v,K=p+Math.sin(P)*v;if(zr(c,it,K)&&!ue(c,it,K,.1)&&kr(c,it,K)[2]<.02&&(v>12||mn(it,K,1.5).filter(b=>zr(c,b[0],b[1])&&!fo(c,it,K,b[0],b[1])&&kr(c,b[0],b[1])[2]<.1).length>3))return[it,K]}return[_,p]}let zs=[0,0],Ts=new Set,Gn=[0,0],Yi=[0,0],wl=0,ga=0,ei=null,Tl=0,Al=!1,Fi=null,Gr=0,Hf=1;try{matchMedia("(prefers-reduced-motion: reduce)").matches&&(Hf=0)}catch{}let nr=new ni(new $o(.28,.42,28),new fi({color:"#12a07a",transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));nr.rotation.x=-Math.PI/2,nr.visible=!1,nr.renderOrder=6,k.add(nr);function Wf(c){if(!ds.size&&Math.abs(Yi[0])+Math.abs(Yi[1])>.002){nt.yaw+=Yi[0]*c,nt.pitch=li(nt.pitch+Yi[1]*c,-1.2,1.2);let T=Math.exp(-c*7);Yi[0]*=T,Yi[1]*=T,_n=2}Or&&(Gn[0]=Gn[1]=0,cn&&zf(c));let _=cn?zf(c):null,p=zs[0],v=zs[1];(Ts.has("a")||Ts.has("arrowleft"))&&(p-=1),(Ts.has("d")||Ts.has("arrowright"))&&(p+=1),(Ts.has("w")||Ts.has("arrowup"))&&(v-=1),(Ts.has("s")||Ts.has("arrowdown"))&&(v+=1);let E=Math.hypot(p,v);if(E>1&&(p/=E,v/=E,E=1),E<.1&&(p=v=E=0),gn){let T=gn.e,Jt=T.run+2,qt=Math.cos(nt.yaw),pe=Math.sin(nt.yaw),xe=E?(E<.92?.5+1.6*E:2.9)/(T.st?1.35:1.5):0,De=(p*qt+v*pe)*xe,ne=(-p*pe+v*qt)*xe,Mn=De*T.dx+ne*T.dz,et=-De*T.dz+ne*T.dx;E&&cn&&(cn=null,i.onGuide&&i.onGuide(!1)),cn&&(Mn=gn.way*(T.st?1.5:.9)),ei&&(Mn=gn.way*1.3),gn.va=(gn.va||0)+(Mn-(gn.va||0))*(1-Math.exp(-c*8)),gn.vl=(gn.vl||0)+(et-(gn.vl||0))*(1-Math.exp(-c*8));let $=gn.s>.6&&gn.s<Jt-.6,N=(gn.va+(T.st?0:gn.way*(T.belt?.9:.62)*($?1:.8)))*c;gn.s+=N,gn.v=li(gn.v+gn.vl*c,-(T.w/2-.24),T.w/2-.24);let Y=li((gn.s-1)/T.run,0,1);if(nt.x=T.lo[0]+T.dx*gn.s-T.dz*gn.v,nt.z=T.lo[1]+T.dz*gn.s+T.dx*gn.v,nt.y=m[T.f]+T.rise*(T.st?li((gn.s-1)/T.run+.02,0,1):Y),ga+=Math.abs(gn.va)*c*2.1,Gn[0]=T.dx*gn.va,Gn[1]=T.dz*gn.va,Math.abs(gn.va)>.1&&(Gr+=Math.atan2(Math.sin(Math.atan2(-Gn[0],-Gn[1])-Gr),Math.cos(Math.atan2(-Gn[0],-Gn[1])-Gr))*(1-Math.exp(-c*8))),cn){let o=Math.atan2(-T.dx*gn.way,-T.dz*gn.way)-nt.yaw;o=Math.atan2(Math.sin(o),Math.cos(o)),nt.yaw+=o*(1-Math.exp(-c*3))}let V=gn.s>Jt/2?T.t:T.f;if(V!==nt.l&&(nt.l=V,i.onLevel(V),es()),gn.s<=0||gn.s>=Jt){let o=gn.s>=Jt,f=o?T.t:T.f;nt.l!==f&&(nt.l=f,i.onLevel(f)),nt.y=m[f];let R=o?1:-1;Gn[0]=T.dx*R*1.2,Gn[1]=T.dz*R*1.2,nt.x+=T.dx*R*.12,nt.z+=T.dz*R*.12,[nt.x,nt.z]=kr(f,nt.x,nt.z),gn=null,T.way=1,wl=0,es()}El(),_r=performance.now(),_n=2;return}if(Or){_n=2;return}if(Fi){let T=1-Math.exp(-c*2.2),Jt=Fi[0]-nt.x,qt=Fi[1]-nt.z,pe=Math.hypot(Jt,qt);if(pe>.03&&(nt.x+=Jt*T,nt.z+=qt*T,ga+=pe*T*2.1,Gr=Math.atan2(-Jt,-qt),_n=2),Fi[2]!=null){let xe=Fi[2]-nt.yaw;xe=Math.atan2(Math.sin(xe),Math.cos(xe)),Math.abs(xe)>.004&&(nt.yaw+=xe*T,_n=2)}nt.y+=((Sl(nt.x,nt.z)?0:m[nt.l])-nt.y)*T}E&&(ei=null,cn&&(cn=null,i.onGuide&&i.onGuide(!1)),Fi&&(Fi=null,i.onSteer()));let P=E?(E<.92?.5+2.7*E*E:4.9)/E:0,it=Math.cos(nt.yaw),K=Math.sin(nt.yaw),b=(p*it+v*K)*P,F=(-p*K+v*it)*P;if(ei){let T=ei[0]-nt.x,Jt=ei[1]-nt.z,qt=Math.hypot(T,Jt);if(qt<.25)ei=null;else{let pe=Math.min(3.2,qt*2.5+.4);b=T/qt*pe,F=Jt/qt*pe}}if(_&&cn&&!E){if(_.length<3){if(b=_[0],F=_[1],Math.abs(b)+Math.abs(F)>.05){let T=Math.atan2(-b,-F)-nt.yaw;T=Math.atan2(Math.sin(T),Math.cos(T)),nt.yaw+=T*(1-Math.exp(-c*3)),nt.pitch+=(-.06-nt.pitch)*(1-Math.exp(-c*2))}}else b=Gn[0],F=Gn[1];_n=2}let Q=1-Math.exp(-c*(E||ei||_?9:13));Gn[0]+=(b-Gn[0])*Q,Gn[1]+=(F-Gn[1])*Q;let tt=Math.hypot(Gn[0],Gn[1]);if(tt<.03&&(Gn[0]=Gn[1]=0,!E&&!ei&&!_)){nr.visible=!1;return}_r=performance.now();let ht=Math.max(1,Math.ceil(tt*c/.12)),mt=nt.x,Ct=nt.z,xt=(T,Jt)=>zr(nt.l,T,Jt);for(let T=0;T<ht;T++){let Jt=Gn[0]*c/ht,qt=Gn[1]*c/ht,pe=!1;for(let[xe,De]of[[Jt,qt],[Jt,0],[0,qt]]){if(Math.abs(xe)+Math.abs(De)<1e-7)continue;let[ne,Mn]=kr(nt.l,nt.x+xe,nt.z+De);if(xt(ne,Mn)&&Math.hypot(ne-nt.x,Mn-nt.z)<.6&&!fo(nt.l,nt.x,nt.z,ne,Mn,0)){nt.x=ne,nt.z=Mn,pe=!0;break}}if(!pe)break}let yt=Math.hypot(nt.x-mt,nt.z-Ct);if(c>0&&yt<tt*c*.5){let T=Math.max(.25,yt/(tt*c||1));Gn[0]*=T,Gn[1]*=T}ei&&yt<.15*tt*c?(Tl+=c,Tl>.5&&(ei=null)):Tl=0,ga+=yt*2.1;let ut=nt.l===0&&Sl(nt.x,nt.z)?-.05:m[nt.l];if(nt.y+=(ut-nt.y)*(1-Math.exp(-c*10)),yt>1e-4){let T=Math.atan2(-Gn[0],-Gn[1])-Gr;T=Math.atan2(Math.sin(T),Math.cos(T)),Gr+=T*(1-Math.exp(-c*10)),El()}nr.visible=!!ei,ei&&nr.position.set(ei[0],m[nt.l]+.07,ei[1]),_n=2;let Gt=nt.x-mt,Ee=nt.z-Ct;if(tt=yt,!cn)for(let T of Te){if(Ss.has(T.f)||Ss.has(T.t))continue;let Jt=nt.l===T.f,qt=nt.l===T.t;if(!Jt&&!qt)continue;let pe=Jt?T.lo:T.hi,xe=Math.hypot(pe[0]-nt.x,pe[1]-nt.z),De=(Jt?1:-1)*(Gt*T.dx+Ee*T.dz)/(tt||1),ne=-(nt.x-T.lo[0])*T.dz+(nt.z-T.lo[1])*T.dx,Mn=(nt.x-T.lo[0])*T.dx+(nt.z-T.lo[1])*T.dz;if(xe<1.1&&Math.abs(ne)<T.w/2+.12&&De>.4&&Mn>.02&&Mn<T.run+1.98){let et=!!ei;if(nr.visible=!1,T.way=Jt?1:-1,gn={e:T,way:T.way,s:Mn,v:ne},ei=et?ei:null,ei){let $=(ei[0]-T.lo[0])*T.dx+(ei[1]-T.lo[1])*T.dz;Jt?$<1:$>T.run+1,ei=null}break}}}function El(){let c=Date.now();c-wl>350&&(wl=c,i.onMove(nt.l,d(nt.x),g(nt.z)))}let ds=new Map,Rl=0,xa=null,Xf=0,vi=document.createElement("div");vi.style.cssText="position:fixed;right:22px;width:112px;height:112px;border-radius:50%;background:#ffffff40;border:2px solid #ffffffb0;touch-action:none;z-index:2;display:none",vi.innerHTML='<i style="position:absolute;left:32px;top:32px;width:44px;height:44px;border-radius:50%;background:#fffffff0;box-shadow:0 1px 6px #0005"></i>',vi.setAttribute("aria-label","Walk"),e.parentNode.insertBefore(vi,e.nextSibling);let qf=c=>{let _=vi.getBoundingClientRect(),p=(c.clientX-_.left-56)/40,v=(c.clientY-_.top-56)/40,E=Math.hypot(p,v);E>1&&(p/=E,v/=E),zs[0]=p,zs[1]=v,vi.firstChild.style.transform=`translate(${p*34}px,${v*34}px)`};vi.onpointerdown=c=>{try{vi.setPointerCapture(c.pointerId)}catch{}vi.on=1,qf(c)},vi.onpointermove=c=>vi.on&&qf(c),vi.onpointerup=vi.onpointercancel=()=>{vi.on=0,zs[0]=zs[1]=0,vi.firstChild.style.transform=""};let Cl=c=>{if(fn!=="in"||/INPUT/.test(c.target.tagName))return;let _=c.key.toLowerCase();/^(w|a|s|d|arrow(up|down|left|right))$/.test(_)&&(c.type==="keydown"?Ts.add(_):Ts.delete(_),c.preventDefault())};addEventListener("keydown",Cl),addEventListener("keyup",Cl);let Yf=(c,_,p)=>{let v=new ae(c/Dr*2-1,1-_/Os*2),E=new ia;return E.setFromCamera(v,U),E.ray.intersectPlane(new ss(We(0,1,0),-p),We(0,0,0))};e.onpointerdown=c=>{try{e.setPointerCapture(c.pointerId)}catch{}if(ds.set(c.pointerId,[c.clientX,c.clientY]),ds.size===1)Rl=0,Xf=Date.now();else{Rl=99;let[_,p]=[...ds.values()];xa=[Math.hypot(_[0]-p[0],_[1]-p[1]),Math.atan2(p[1]-_[1],p[0]-_[0])]}},e.onpointermove=c=>{_r=performance.now();let _=ds.get(c.pointerId);if(!_)return;let p=c.clientX-_[0],v=c.clientY-_[1];if(_[0]=c.clientX,_[1]=c.clientY,Rl+=Math.abs(p)+Math.abs(v),_n=2,fn==="in"){if(ds.size===1){let E=performance.now(),P=Math.max(8,E-(Yi.t||0))/1e3;Yi.t=E;let it=p*.0046,K=v*.004;nt.yaw+=it,nt.pitch=li(nt.pitch+K,-1.2,1.2),Yi[0]=Yi[0]*.6+li(it/P,-5,5)*.4,Yi[1]=Yi[1]*.6+li(K/P,-4,4)*.4,Fi&&(Fi[2]=null)}return}if(ds.size===1&&!(c.buttons&2))Qn.yaw-=p*.0075,Qn.pitch+=v*.006;else{let E=Qn.d/Os*.85/Math.max(1,ds.size),P=Math.cos(Xn.yaw),it=Math.sin(Xn.yaw);if(Qn.x-=(p*P+v*it)*E,Qn.z-=(-p*it+v*P)*E,ds.size===2&&xa){let[K,b]=[...ds.values()],F=Math.hypot(K[0]-b[0],K[1]-b[1]),Q=Math.atan2(b[1]-K[1],b[0]-K[0]);Qn.d*=xa[0]/Math.max(20,F);let tt=Q-xa[1];tt>Math.PI&&(tt-=Math.PI*2),tt<-Math.PI&&(tt+=Math.PI*2),Qn.yaw+=tt,xa=[F,Q]}}lo()},e.onpointerup=e.onpointercancel=c=>{if(!ds.delete(c.pointerId)||(xa=null,performance.now()-(Yi.t||0)>60&&(Yi[0]=Yi[1]=0),c.type==="pointercancel"||Rl>9||ds.size||Date.now()-Xf>600))return;let _=e.getBoundingClientRect();y0(c.clientX-_.left,c.clientY-_.top)},e.oncontextmenu=c=>c.preventDefault(),e.onwheel=c=>{c.preventDefault(),fn==="out"&&(Qn.d*=Math.exp(c.deltaY*.0012),lo(),_n=2)};function y0(c,_){let p=null,v=34;for(let[Q,tt]of da)if(tt.s.visible){let ht=tt.s.position.clone().add(We(0,tt.s.scale.y*.28,0)).project(U);if(ht.z>1)continue;let mt=Math.hypot((ht.x+1)/2*Dr-c,(1-ht.y)/2*Os-_);mt<v&&(v=mt,p=Q)}if(p)return i.onPerson(p);if(fn==="in"&&!gn&&!Or){let Q=new ia;Q.setFromCamera(new ae(c/Dr*2-1,1-_/Os*2),U);for(let ht of ws.values())if(ht.ls.includes(nt.l)&&!uo(ht)&&Math.hypot(ht.x-nt.x,ht.z-nt.z)<6&&(ht.l!==nt.l||ht.open<.1)){let mt=new as(We(ht.x-1.2,m[nt.l],ht.z-1.2),We(ht.x+1.2,m[nt.l]+2.4,ht.z+1.2));if(Q.ray.intersectsBox(mt)){Br(ht.id,nt.l),_r=performance.now();return}}let tt=Yf(c,_,m[nt.l]);if(tt&&Math.hypot(tt.x-nt.x,tt.z-nt.z)<22&&zr(nt.l,tt.x,tt.z)&&U.getWorldDirection(We(0,0,0)).dot(tt.clone().sub(U.position))>0){let[ht,mt]=kr(nt.l,tt.x,tt.z);if(!fo(nt.l,nt.x,nt.z,ht,mt,0)){Fi&&(Fi=null,i.onSteer()),ei=[ht,mt],Tl=0,_r=performance.now();return}}}if(fn==="out"&&ai!=null){let Q=Yf(c,_,m[ai]);if(!Q)return;let tt=d(Q.x),ht=g(Q.z),mt=Lt(ai,tt,ht);return tt<0||ht<0||tt>1e3||ht>r?void 0:i.onTap(ai,tt,ht,mt?mt.r:null,!0)}let E=new ia;E.setFromCamera(new ae(c/Dr*2-1,1-_/Os*2),U);let P=[];ve.forEach((Q,tt)=>{Q.visible&&Q.traverseVisible(ht=>{ht.isMesh&&!ht.isInstancedMesh&&(ht.lvl=tt,P.push(ht))})});let it=E.intersectObjects(P,!1)[0];if(!it)return;let K=it.object.lvl,b=it.point.clone().addScaledVector(E.ray.direction,.4),F=Lt(K,d(b.x),g(b.z));i.onTap(K,d(b.x),g(b.z),F?F.r:null,!1)}let _r=0,Pl=0,Kh=0,Zf=0,Il=0,Ll=0,$f=!1,v0=()=>fn==="in"||Xn.d<75;function jh(){if(fn==="in"&&(vi.style.display="block"),c0(),Uf(),Ur.visible=!!Nr&&(fn==="in"||ai==null||Nr[0]<=ai),Ur.visible){let c=We(h(Nr[1]),m[Nr[0]]+(fn==="in"?2.6:3),u(Nr[2])),_=Math.max(1,U.position.distanceTo(c)*.035);Ur.position.copy(c),Ur.scale.setScalar(_)}y.render(k,U)}function Jf(c){if(Df||(requestAnimationFrame(Jf),$f))return;let _=Math.min(.1,(c-Zf)/1e3||0);if(Zf=c,!document.hidden){for(let p in Qn){let v=Qn[p]-Xn[p];Math.abs(v)>8e-4&&(Xn[p]+=v*Math.min(1,_*11),_n=Math.max(_n,1))}if(fn==="in"&&Wf(_),fs&&fs.tick(_),Hn&&Hn.tick(_),us.length&&fn==="in"&&nt.l>3){for(let p of us)p.rotation.y+=_*1.5;_n=Math.max(_n,1)}Ff(_),Bf(_),Bi&&c-_r<25e3&&(fn==="in"?nt.l<3||!0:Xn.d<420)&&(Pl+=_,Pl>.03&&(Bi(Math.min(.1,Pl)),Pl=0,_n=Math.max(_n,1))),Uf(),v0()&&Te.some(p=>p.g.visible)&&(Kh+=_,Ui(Kh),_n=Math.max(_n,1)),_n>0&&(_n--,jh(),Ll++,Ll>20&&(Il=Il*.95+_*.05,Il>.045&&B>1&&Ll>60&&(B=Math.max(1,B-.5),y.setPixelRatio(B),y.setSize(Dr,Os,!0),Ll=0,Il=0)))}}function M0(c){l0=c,q.intensity=c?.9:2.9,q.color.set(c?"#9db8ff":"#fff1d8"),ft.intensity=c?1.25:2.05,ft.color.set(c?"#5b76b5":"#dcecff"),ft.groundColor.set(c?"#5a4a35":"#c9c0ae"),O.uniforms.a.value.set(c?"#050a1a":"#3f86cf"),O.uniforms.b.value.set(c?"#1d2b4a":"#dcebf3"),k.fog.color.set(c?"#1d2b4a":"#dcebf3"),wt.wk.value=c?1.5:.5,O.uniforms.cl.value=c?.12:1,_t.glass.emissive.set(c?"#c08a3a":"#000"),_t.sky2&&_t.sky2.color.set(c?"#1b2740":"#fff"),Lf.color.set(c?"#ffe2a0":"#f3f0e4"),_n=3}let Qh={resize:h0,setNight:M0,render:jh,people:()=>{_n=2},steps:Ui,hold:c=>{$f=c},cam:()=>({...Xn,mode:fn,lv:ai,eye:{...nt},ride:!!gn}),info:()=>y.info.render,heavy(){let c=[];return k.traverse(_=>{if(_.isMesh){let p=_.geometry,v=(p.index?p.index.count:p.attributes.position.count)/3*(_.isInstancedMesh?_.count:1);c.push([Math.round(v/1e3),_.count||0,_.parent.type+ve.indexOf(_.parent),_.material.color&&_.material.color.getHexString()])}}),c.sort((_,p)=>p[0]-_[0]).slice(0,22)},drive:c=>Bi&&Bi(c),snap(){Object.assign(Xn,Qn)},view(c){Al=c,_n=3},get third(){return Al},clear:(c,_,p)=>kr(c,h(_),u(p)),drv:()=>Hn,solids:()=>({sol:Rt,obs:Nt,walls:ze,TR:ri,LIFTS:vn,PAVS:Qt,ESC:Te}),glide(c,_,p,v){fn==="in"&&(c!==nt.l&&(nt.l=c,nt.y=m[c],es()),Fi=[h(_),u(p),v],ei=null,gn=null,Math.hypot(Fi[0]-nt.x,Fi[1]-nt.z)>25&&(nt.x=Fi[0],nt.z=Fi[1]),_r=performance.now(),_n=2)},face(c,_){nt.yaw=c,nt.pitch=_||0,_n=2},orbit(c){Object.assign(Qn,c),lo(),_n=2},push(c,_){zs[0]=c,zs[1]=_},tick:Wf,route:g0,lift:Br,get crowd(){return!!fs&&fs.on},set crowd(c){fs&&(fs.on=c,fs.tick(0))},crowdTick:c=>{fs&&fs.tick(c),Ff(c,!0),Bf(c),Hn&&Hn.tick(c)},guide(c){if(!c){cn=null;return}let _=c.legs[0];Qh.enter(_.l!=null?_.l:_.from,..._.pts||_.a),nt.x=h((_.pts||_.a)[0]),nt.z=u((_.pts||_.a)[1]),_.pts&&_.pts.length>2&&(nt.yaw=Math.atan2(-(_.pts[2]-_.pts[0]),-(_.pts[3]-_.pts[1]))),cn={legs:c.legs,i:0,j:0,stuck:0},i.onGuide&&i.onGuide(!0)},get guiding(){return!!cn},where:()=>[d(nt.x),g(nt.z),nt.l],nav(c){let _=Math.ceil(1e3/c),p=Math.ceil(r/c),v=[];for(let F=0;F<x;F++){let Q=new Uint8Array(_*p);for(let mt=0;mt<Q.length;mt++){let Ct=(mt%_+.5)*c,xt=((mt/_|0)+.5)*c;Q[mt]=le(F,Ct,xt)?1:0}let tt=.3,ht=(mt,Ct,xt,yt,ut)=>{for(let Gt=Math.max(0,Math.floor(g(Ct)/c));Gt<=Math.min(p-1,g(yt)/c);Gt++)for(let Ee=Math.max(0,Math.floor(d(mt)/c));Ee<=Math.min(_-1,d(xt)/c);Ee++)ut(h((Ee+.5)*c),u((Gt+.5)*c))<tt&&(Q[Gt*_+Ee]=0)};for(let mt of ze[F].concat(ie.filter(Ct=>Ct[0]===F).map(Ct=>Ct[6])))ht(Math.min(mt[0],mt[2])-tt,Math.min(mt[1],mt[3])-tt,Math.max(mt[0],mt[2])+tt,Math.max(mt[1],mt[3])+tt,(Ct,xt)=>St(Ct,xt,mt));for(let mt of Nt[F])ht(mt[0]-mt[2]-tt,mt[1]-mt[2]-tt,mt[0]+mt[2]+tt,mt[1]+mt[2]+tt,(Ct,xt)=>Math.hypot(Ct-mt[0],xt-mt[1])-mt[2]);for(let mt of Te)(F===mt.f||F===mt.t)&&ht(mt.x-mt.run/2-1,mt.z-mt.run/2-1,mt.x+mt.run/2+1,mt.z+mt.run/2+1,(Ct,xt)=>{let yt=Math.abs((Ct-mt.x)*mt.dx+(xt-mt.z)*mt.dz)-mt.run/2-.3,ut=Math.abs(-(Ct-mt.x)*mt.dz+(xt-mt.z)*mt.dx)-mt.w/2-.15;return yt<0&&ut<0?0:9});v.push(Q)}let E=[],P=[],it=(F,Q,tt,ht)=>E.push([F,Math.round(d(Q)*10)/10,Math.round(g(tt)*10)/10,ht]);Te.forEach(F=>{let Q=P.push(F.st?["stairs",F.hedge?"Garden steps":"Tree house steps",Math.round(Math.hypot(F.run,F.rise)/.65/(F.t-F.f))]:["esc",F.belt?"Travelator":"Escalator",Math.round((Math.hypot(F.run,F.rise)+1.5)/(F.belt?.9:.62))])-1;it(F.f,F.lo[0],F.lo[1],Q),it(F.t,F.hi[0],F.hi[1],Q)});let K=new Map;Ot.forEach(F=>{K.has(F.id)||K.set(F.id,P.push([F.k,F.name,F.k==="lift"?0:14])-1),it(F.l,F.x,F.z,K.get(F.id))});let b=Pe.map((F,Q)=>F.map(tt=>{if(tt.pav){let ut=Qt.find(Ee=>Math.hypot(Ee.u-tt.x,Ee.v-tt.y)<14),Gt=ut&&ut.gate[Q];return Q>2?Gt?[d(Gt.x),g(Gt.z)]:0:[tt.x,tt.y]}if(!(tt.door>=0))return 0;let ht=tt.p,mt=ht.length/2,Ct=tt.door*2,xt=(tt.door+1)%mt*2,yt=Math.hypot(ht[xt]-ht[Ct],ht[xt+1]-ht[Ct+1])||1;return[(ht[Ct]+ht[xt])/2-(ht[xt+1]-ht[Ct+1])/yt*3.5,(ht[Ct+1]+ht[xt+1])/2+(ht[xt]-ht[Ct])/yt*3.5]}));return{c,w:_,h:p,lev:v,nodes:E,links:P,doors:b}},hide(c){Ss.clear(),c.forEach(_=>Ss.add(_)),es()},level(c){ai=c,fn==="in"?c!=null&&c!==nt.l&&(gn=null,Of(),cn=null,ei=null,Gn[0]=Gn[1]=0,[nt.x,nt.z]=Jh(c,nt.x,nt.z),nt.l=c,nt.y=m[c],El()):c!=null&&(Qn.y=m[c],Qn.pitch<.85&&(Qn.pitch=1),Qn.d=Math.min(Qn.d,gt*1.15/Math.min(1,U.aspect*1.15))),es()},whole(){ai=null,fn==="in"&&Qh.leave(),Object.assign(Qn,Wh()),es()},zoom(c){fn==="out"?(Qn.d/=c,lo()):U.fov/=c,_n=2},goTo(c,_,p){if(Nr=[c,_,p],fn==="in"){let[v,E]=Jh(c,h(_),u(p));nt.x=v,nt.z=E,nt.l=c,nt.y=m[c],gn=null,es();return}ai=c,Object.assign(Qn,{x:h(_),y:m[c],z:u(p),d:34,pitch:.95}),lo(),es()},mark(c){Nr=c,_n=2},enter(c,_,p){let v=Lt(c,_,p),E=h(_),P=u(p);if([E,P]=Jh(c,E,P),Object.assign(nt,{x:E,z:P,l:c,y:m[c],pitch:-.02}),!(v&&v.door>=0)){let it=0;for(let K=0;K<16;K++){let b=K*Math.PI/8,F=0;for(;F<30&&zr(c,E-Math.sin(b)*F,P-Math.cos(b)*F)&&!fo(c,E,P,E-Math.sin(b)*F,P-Math.cos(b)*F);)F+=1.5;F>it&&(it=F,nt.yaw=b)}}fn="in",ei=Fi=null,Gn[0]=Gn[1]=0,vi.style.display="block",vi.style.top=Os-142+"px",gn=null,es()},leave(){fn="out",Of(),gn=null,cn=null,qh="",i.onHop&&i.onHop(null),nr.visible=!1,Fi=ei=null,vi.style.display="none",Ts.clear(),zs[0]=zs[1]=0,Object.assign(Qn,{x:nt.x,z:nt.z,y:m[nt.l],d:60,pitch:.9,yaw:nt.yaw}),Object.assign(Xn,{x:nt.x,z:nt.z,y:m[nt.l],d:12}),ai=nt.l,es()},get in(){return fn==="in"},get lvl(){return fn==="in"?nt.l:ai},close(){Df=!0,removeEventListener("keydown",Cl),removeEventListener("keyup",Cl),vi.remove(),k.traverse(c=>{c.geometry&&c.geometry.dispose(),c.material&&[].concat(c.material).forEach(_=>{_.map&&_.map.dispose(),_.dispose()})}),Ft.dispose(),y.dispose(),y.forceContextLoss()}};return _r=performance.now(),es(),requestAnimationFrame(Jf),Qh}return E0(Ly);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
