var Real3D=(()=>{var eu=Object.defineProperty;var b0=Object.getOwnPropertyDescriptor;var S0=Object.getOwnPropertyNames;var w0=Object.prototype.hasOwnProperty;var T0=(i,t)=>{for(var e in t)eu(i,e,{get:t[e],enumerable:!0})},A0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of S0(t))!w0.call(i,s)&&s!==e&&eu(i,s,{get:()=>t[s],enumerable:!(n=b0(t,s))||n.enumerable});return i};var E0=i=>A0(eu({},"__esModule",{value:!0}),i);var Lv={};T0(Lv,{open:()=>Iv,works:()=>Pv});var Fd=0,Vu=1,Od=2;var na=1,Bd=2,$a=3,Pr=0,ki=1,Ai=2,ia=0,Ja=1,Hu=2,Wu=3,Xu=4,zd=5;var sa=100,kd=101,Gd=102,Vd=103,Hd=104,Wd=200,Xd=201,qd=202,Yd=203,qu=204,Yu=205,Zd=206,$d=207,Jd=208,Kd=209,jd=210,Qd=211,tp=212,ep=213,np=214,fc=0,dc=1,pc=2,Fa=3,mc=4,gc=5,xc=6,_c=7,Zc=0,ip=1,sp=2,Ks=0,Zu=1,$u=2,Ju=3,nl=4,Ku=5,ju=6,Qu=7;var tf=300,mr=301,Ir=302,il=303,sl=304,Zr=1e3,Qi=1001,vc=1002,xi=1003,$c=1004;var ef=1005;var Bi=1006,rp=1007;var ra=1008;var ts=1009,nf=1010,sf=1011,Ka=1012,Jc=1013,Ds=1014,hs=1015,Ns=1016,Kc=1017,jc=1018,aa=1020,rf=35902,af=35899,of=1021,lf=1022,Us=1023,Xs=1026,js=1027,Qc=1028,th=1029,Lr=1030,eh=1031;var nh=1033,rl=33776,al=33777,ol=33778,ll=33779,ih=35840,sh=35841,rh=35842,ah=35843,oh=36196,lh=37492,ch=37496,hh=37488,uh=37489,cl=37490,fh=37491,dh=37808,ph=37809,mh=37810,gh=37811,xh=37812,_h=37813,vh=37814,yh=37815,Mh=37816,bh=37817,Sh=37818,wh=37819,Th=37820,Ah=37821,Eh=36492,Rh=36494,Ch=36495,Ph=36283,Ih=36284,hl=36285,Lh=36286;var To=2300,yc=2301,hc=2302,Pu=2303,Iu=2400,Lu=2401,Du=2402;var ap=3200;var ul=0,op=1,gr="",si="srgb",Ao="srgb-linear",Eo="linear",qn="srgb";var uc=7680;var lp=519,cp=512,hp=513,up=514,cf=515,fp=516,dp=517,hf=518,uf=519,ff=35044,df=35048;var pf="300 es",_s=2e3,Oa=2001;function R0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var C0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(C0.Float16Array=Float16Array);function P0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pp(){let i=Ro("canvas");return i.style.display="block",i}var Kf={},Ba=null;function Co(...i){let t="THREE."+i.shift();Ba?Ba("log",t,...i):console.log(t,...i)}function mp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pn(...i){i=mp(i);let t="THREE."+i.shift();if(Ba)Ba("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function on(...i){i=mp(i);let t="THREE."+i.shift();if(Ba)Ba("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ws(...i){let t=i.join(" ");t in Kf||(Kf[t]=!0,pn(...i))}function gp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xp={[fc]:fc,[pc]:xc,[mc]:mc,[Fa]:gc,[dc]:dc,[xc]:pc,[_c]:_c,[gc]:Fa},qs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nu=Math.PI/180,Mc=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hi[i&255]+Hi[i>>8&255]+Hi[i>>16&255]+Hi[i>>24&255]+"-"+Hi[t&255]+Hi[t>>8&255]+"-"+Hi[t>>16&15|64]+Hi[t>>24&255]+"-"+Hi[e&63|128]+Hi[e>>8&255]+"-"+Hi[e>>16&255]+Hi[e>>24&255]+Hi[n&255]+Hi[n>>8&255]+Hi[n>>16&255]+Hi[n>>24&255]).toLowerCase()}function Dn(i,t,e){return Math.max(t,Math.min(e,i))}function I0(i,t){return(i%t+t)%t}function iu(i,t,e){return(1-e)*i+e*t}function Dh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _p(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function vp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var oe=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Dn(this.x,t.x,e.x),this.y=Dn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Dn(this.x,t,e),this.y=Dn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],u=n[s+1],f=n[s+2],m=n[s+3],x=r[a+0],g=r[a+1],w=r[a+2],I=r[a+3];if(m!==I||c!==x||u!==g||f!==w){let v=c*x+u*g+f*w+m*I;v<0&&(x=-x,g=-g,w=-w,I=-I,v=-v);let M=1-o;if(v<.9995){let O=Math.acos(v),B=Math.sin(O);M=Math.sin(M*O)/B,o=Math.sin(o*O)/B,c=c*M+x*o,u=u*M+g*o,f=f*M+w*o,m=m*M+I*o}else{c=c*M+x*o,u=u*M+g*o,f=f*M+w*o,m=m*M+I*o;let O=1/Math.sqrt(c*c+u*u+f*f+m*m);c*=O,u*=O,f*=O,m*=O}}t[e]=c,t[e+1]=u,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],u=n[s+2],f=n[s+3],m=r[a],x=r[a+1],g=r[a+2],w=r[a+3];return t[e]=o*w+f*m+c*g-u*x,t[e+1]=c*w+f*x+u*m-o*g,t[e+2]=u*w+f*g+o*x-c*m,t[e+3]=f*w-o*m-c*x-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,u=o(n/2),f=o(s/2),m=o(r/2),x=c(n/2),g=c(s/2),w=c(r/2);switch(a){case"XYZ":this._x=x*f*m+u*g*w,this._y=u*g*m-x*f*w,this._z=u*f*w+x*g*m,this._w=u*f*m-x*g*w;break;case"YXZ":this._x=x*f*m+u*g*w,this._y=u*g*m-x*f*w,this._z=u*f*w-x*g*m,this._w=u*f*m+x*g*w;break;case"ZXY":this._x=x*f*m-u*g*w,this._y=u*g*m+x*f*w,this._z=u*f*w+x*g*m,this._w=u*f*m-x*g*w;break;case"ZYX":this._x=x*f*m-u*g*w,this._y=u*g*m+x*f*w,this._z=u*f*w-x*g*m,this._w=u*f*m+x*g*w;break;case"YZX":this._x=x*f*m+u*g*w,this._y=u*g*m+x*f*w,this._z=u*f*w-x*g*m,this._w=u*f*m-x*g*w;break;case"XZY":this._x=x*f*m-u*g*w,this._y=u*g*m-x*f*w,this._z=u*f*w+x*g*m,this._w=u*f*m+x*g*w;break;default:pn("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],u=e[2],f=e[6],m=e[10],x=n+o+m;if(x>0){let g=.5/Math.sqrt(x+1);this._w=.25/g,this._x=(f-c)*g,this._y=(r-u)*g,this._z=(a-s)*g}else if(n>o&&n>m){let g=2*Math.sqrt(1+n-o-m);this._w=(f-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+u)/g}else if(o>m){let g=2*Math.sqrt(1+o-n-m);this._w=(r-u)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+f)/g}else{let g=2*Math.sqrt(1+m-n-o);this._w=(a-s)/g,this._x=(r+u)/g,this._y=(c+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Dn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,u=e._z,f=e._w;return this._x=n*f+a*o+s*u-r*c,this._y=s*f+a*c+r*o-n*u,this._z=r*f+a*u+n*c-s*o,this._w=a*f-n*o-s*c-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let u=Math.acos(o),f=Math.sin(u);c=Math.sin(c*u)/f,e=Math.sin(e*u)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ct=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,u=2*(a*s-o*n),f=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+c*u+a*m-o*f,this.y=n+c*f+o*u-r*m,this.z=s+c*m+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Dn(this.x,t.x,e.x),this.y=Dn(this.y,t.y,e.y),this.z=Dn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Dn(this.x,t,e),this.y=Dn(this.y,t,e),this.z=Dn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new ct,jf=new Ri,vn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,u)}set(t,e,n,s,r,a,o,c,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],u=n[1],f=n[4],m=n[7],x=n[2],g=n[5],w=n[8],I=s[0],v=s[3],M=s[6],O=s[1],B=s[4],N=s[7],k=s[2],A=s[5],S=s[8];return r[0]=a*I+o*O+c*k,r[3]=a*v+o*B+c*A,r[6]=a*M+o*N+c*S,r[1]=u*I+f*O+m*k,r[4]=u*v+f*B+m*A,r[7]=u*M+f*N+m*S,r[2]=x*I+g*O+w*k,r[5]=x*v+g*B+w*A,r[8]=x*M+g*N+w*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],f=t[8];return e*a*f-e*o*u-n*r*f+n*o*c+s*r*u-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],f=t[8],m=f*a-o*u,x=o*c-f*r,g=u*r-a*c,w=e*m+n*x+s*g;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/w;return t[0]=m*I,t[1]=(s*u-f*n)*I,t[2]=(o*n-s*a)*I,t[3]=x*I,t[4]=(f*e-s*c)*I,t[5]=(s*r-o*e)*I,t[6]=g*I,t[7]=(n*c-u*e)*I,t[8]=(a*e-n*r)*I,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*o)+a+t,-s*u,s*c,-s*(-u*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ru.makeScale(t,e)),this}rotate(t){return Ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return Ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new vn,Qf=new vn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new vn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){let i={enabled:!0,workingColorSpace:Ao,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qn&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qn&&(s.r=Ua(s.r),s.g=Ua(s.g),s.b=Ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gr?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ao]:{primaries:t,whitePoint:n,transfer:Eo,toXYZ:Qf,fromXYZ:td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:n,transfer:qn,toXYZ:Qf,fromXYZ:td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),i}var Bn=L0();function ur(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xa,bc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xa===void 0&&(xa=Ro("canvas")),xa.width=t.width,xa.height=t.height;let s=xa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xa}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ur(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ur(e[n]/255)*255):e[n]=ur(e[n]);return{data:e,width:t.width,height:t.height}}else return pn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},D0=0,za=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(au(s[a].image)):r.push(au(s[a]))}else r=au(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function au(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pn("Texture: Unable to serialize Texture."),{})}var N0=0,ou=new ct,Ki=class i extends qs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qi,s=Qi,r=Bi,a=ra,o=Us,c=ts,u=i.DEFAULT_ANISOTROPY,f=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Dr(),this.name="",this.source=new za(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pn(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pn(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zr:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zr:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ki.DEFAULT_IMAGE=null;Ki.DEFAULT_MAPPING=tf;Ki.DEFAULT_ANISOTROPY=1;var jn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Dn(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,u=c[0],f=c[4],m=c[8],x=c[1],g=c[5],w=c[9],I=c[2],v=c[6],M=c[10];if(Math.abs(f-x)<.01&&Math.abs(m-I)<.01&&Math.abs(w-v)<.01){if(Math.abs(f+x)<.1&&Math.abs(m+I)<.1&&Math.abs(w+v)<.1&&Math.abs(u+g+M-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let B=(u+1)/2,N=(g+1)/2,k=(M+1)/2,A=(f+x)/4,S=(m+I)/4,U=(w+v)/4;return B>N&&B>k?B<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(B),s=A/n,r=S/n):N>k?N<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(N),n=A/s,r=U/s):k<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),n=S/r,s=U/r),this.set(n,s,r,e),this}let O=Math.sqrt((v-w)*(v-w)+(m-I)*(m-I)+(x-f)*(x-f));return Math.abs(O)<.001&&(O=1),this.x=(v-w)/O,this.y=(m-I)/O,this.z=(x-f)/O,this.w=Math.acos((u+g+M-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Dn(this.x,t.x,e.x),this.y=Dn(this.y,t.y,e.y),this.z=Dn(this.z,t.z,e.z),this.w=Dn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Dn(this.x,t,e),this.y=Dn(this.y,t,e),this.z=Dn(this.z,t,e),this.w=Dn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sc=class extends qs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new jn(0,0,t,e),this.scissorTest=!1,this.viewport=new jn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ki({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new za(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},as=class extends Sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends Ki{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xi,this.minFilter=xi,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wc=class extends Ki{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xi,this.minFilter=xi,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _n=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,u,f,m,x,g,w,I,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,u,f,m,x,g,w,I,v)}set(t,e,n,s,r,a,o,c,u,f,m,x,g,w,I,v){let M=this.elements;return M[0]=t,M[4]=e,M[8]=n,M[12]=s,M[1]=r,M[5]=a,M[9]=o,M[13]=c,M[2]=u,M[6]=f,M[10]=m,M[14]=x,M[3]=g,M[7]=w,M[11]=I,M[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_a.setFromMatrixColumn(t,0).length(),r=1/_a.setFromMatrixColumn(t,1).length(),a=1/_a.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),u=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let x=a*f,g=a*m,w=o*f,I=o*m;e[0]=c*f,e[4]=-c*m,e[8]=u,e[1]=g+w*u,e[5]=x-I*u,e[9]=-o*c,e[2]=I-x*u,e[6]=w+g*u,e[10]=a*c}else if(t.order==="YXZ"){let x=c*f,g=c*m,w=u*f,I=u*m;e[0]=x+I*o,e[4]=w*o-g,e[8]=a*u,e[1]=a*m,e[5]=a*f,e[9]=-o,e[2]=g*o-w,e[6]=I+x*o,e[10]=a*c}else if(t.order==="ZXY"){let x=c*f,g=c*m,w=u*f,I=u*m;e[0]=x-I*o,e[4]=-a*m,e[8]=w+g*o,e[1]=g+w*o,e[5]=a*f,e[9]=I-x*o,e[2]=-a*u,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let x=a*f,g=a*m,w=o*f,I=o*m;e[0]=c*f,e[4]=w*u-g,e[8]=x*u+I,e[1]=c*m,e[5]=I*u+x,e[9]=g*u-w,e[2]=-u,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let x=a*c,g=a*u,w=o*c,I=o*u;e[0]=c*f,e[4]=I-x*m,e[8]=w*m+g,e[1]=m,e[5]=a*f,e[9]=-o*f,e[2]=-u*f,e[6]=g*m+w,e[10]=x-I*m}else if(t.order==="XZY"){let x=a*c,g=a*u,w=o*c,I=o*u;e[0]=c*f,e[4]=-m,e[8]=u*f,e[1]=x*m+I,e[5]=a*f,e[9]=g*m-w,e[2]=w*m-g,e[6]=o*f,e[10]=I*m+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,F0)}lookAt(t,e,n){let s=this.elements;return is.subVectors(t,e),is.lengthSq()===0&&(is.z=1),is.normalize(),br.crossVectors(n,is),br.lengthSq()===0&&(Math.abs(n.z)===1?is.x+=1e-4:is.z+=1e-4,is.normalize(),br.crossVectors(n,is)),br.normalize(),Dl.crossVectors(is,br),s[0]=br.x,s[4]=Dl.x,s[8]=is.x,s[1]=br.y,s[5]=Dl.y,s[9]=is.y,s[2]=br.z,s[6]=Dl.z,s[10]=is.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],u=n[12],f=n[1],m=n[5],x=n[9],g=n[13],w=n[2],I=n[6],v=n[10],M=n[14],O=n[3],B=n[7],N=n[11],k=n[15],A=s[0],S=s[4],U=s[8],nt=s[12],G=s[1],ot=s[5],dt=s[9],it=s[13],_t=s[2],Tt=s[6],Bt=s[10],bt=s[14],$t=s[3],Ct=s[7],xt=s[11],ve=s[15];return r[0]=a*A+o*G+c*_t+u*$t,r[4]=a*S+o*ot+c*Tt+u*Ct,r[8]=a*U+o*dt+c*Bt+u*xt,r[12]=a*nt+o*it+c*bt+u*ve,r[1]=f*A+m*G+x*_t+g*$t,r[5]=f*S+m*ot+x*Tt+g*Ct,r[9]=f*U+m*dt+x*Bt+g*xt,r[13]=f*nt+m*it+x*bt+g*ve,r[2]=w*A+I*G+v*_t+M*$t,r[6]=w*S+I*ot+v*Tt+M*Ct,r[10]=w*U+I*dt+v*Bt+M*xt,r[14]=w*nt+I*it+v*bt+M*ve,r[3]=O*A+B*G+N*_t+k*$t,r[7]=O*S+B*ot+N*Tt+k*Ct,r[11]=O*U+B*dt+N*Bt+k*xt,r[15]=O*nt+B*it+N*bt+k*ve,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],u=t[13],f=t[2],m=t[6],x=t[10],g=t[14],w=t[3],I=t[7],v=t[11],M=t[15],O=c*g-u*x,B=o*g-u*m,N=o*x-c*m,k=a*g-u*f,A=a*x-c*f,S=a*m-o*f;return e*(I*O-v*B+M*N)-n*(w*O-v*k+M*A)+s*(w*B-I*k+M*S)-r*(w*N-I*A+v*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],u=t[6],f=t[10];return e*(a*f-o*u)-n*(r*f-o*c)+s*(r*u-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],f=t[8],m=t[9],x=t[10],g=t[11],w=t[12],I=t[13],v=t[14],M=t[15],O=e*o-n*a,B=e*c-s*a,N=e*u-r*a,k=n*c-s*o,A=n*u-r*o,S=s*u-r*c,U=f*I-m*w,nt=f*v-x*w,G=f*M-g*w,ot=m*v-x*I,dt=m*M-g*I,it=x*M-g*v,_t=O*it-B*dt+N*ot+k*G-A*nt+S*U;if(_t===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Tt=1/_t;return t[0]=(o*it-c*dt+u*ot)*Tt,t[1]=(s*dt-n*it-r*ot)*Tt,t[2]=(I*S-v*A+M*k)*Tt,t[3]=(x*A-m*S-g*k)*Tt,t[4]=(c*G-a*it-u*nt)*Tt,t[5]=(e*it-s*G+r*nt)*Tt,t[6]=(v*N-w*S-M*B)*Tt,t[7]=(f*S-x*N+g*B)*Tt,t[8]=(a*dt-o*G+u*U)*Tt,t[9]=(n*G-e*dt-r*U)*Tt,t[10]=(w*A-I*N+M*O)*Tt,t[11]=(m*N-f*A-g*O)*Tt,t[12]=(o*nt-a*ot-c*U)*Tt,t[13]=(e*ot-n*nt+s*U)*Tt,t[14]=(I*B-w*k-v*O)*Tt,t[15]=(f*k-m*B+x*O)*Tt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,u=r*a,f=r*o;return this.set(u*a+n,u*o-s*c,u*c+s*o,0,u*o+s*c,f*o+n,f*c-s*a,0,u*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,u=r+r,f=a+a,m=o+o,x=r*u,g=r*f,w=r*m,I=a*f,v=a*m,M=o*m,O=c*u,B=c*f,N=c*m,k=n.x,A=n.y,S=n.z;return s[0]=(1-(I+M))*k,s[1]=(g+N)*k,s[2]=(w-B)*k,s[3]=0,s[4]=(g-N)*A,s[5]=(1-(x+M))*A,s[6]=(v+O)*A,s[7]=0,s[8]=(w+B)*S,s[9]=(v-O)*S,s[10]=(1-(x+I))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_a.set(s[0],s[1],s[2]).length(),o=_a.set(s[4],s[5],s[6]).length(),c=_a.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rs.copy(this);let u=1/a,f=1/o,m=1/c;return Rs.elements[0]*=u,Rs.elements[1]*=u,Rs.elements[2]*=u,Rs.elements[4]*=f,Rs.elements[5]*=f,Rs.elements[6]*=f,Rs.elements[8]*=m,Rs.elements[9]*=m,Rs.elements[10]*=m,e.setFromRotationMatrix(Rs),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=_s,c=!1){let u=this.elements,f=2*r/(e-t),m=2*r/(n-s),x=(e+t)/(e-t),g=(n+s)/(n-s),w,I;if(c)w=r/(a-r),I=a*r/(a-r);else if(o===_s)w=-(a+r)/(a-r),I=-2*a*r/(a-r);else if(o===Oa)w=-a/(a-r),I=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=x,u[12]=0,u[1]=0,u[5]=m,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=w,u[14]=I,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_s,c=!1){let u=this.elements,f=2/(e-t),m=2/(n-s),x=-(e+t)/(e-t),g=-(n+s)/(n-s),w,I;if(c)w=1/(a-r),I=a/(a-r);else if(o===_s)w=-2/(a-r),I=-(a+r)/(a-r);else if(o===Oa)w=-1/(a-r),I=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=x,u[1]=0,u[5]=m,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=w,u[14]=I,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_a=new ct,Rs=new _n,U0=new ct(0,0,0),F0=new ct(1,1,1),br=new ct,Dl=new ct,is=new ct,ed=new _n,nd=new Ri,ys=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],f=s[9],m=s[2],x=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(x,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Dn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,g),this._y=0);break;default:pn("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ed,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nd.setFromEuler(this),this.setFromQuaternion(nd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ys.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},O0=0,id=new ct,va=new Ri,ar=new _n,Nl=new ct,fo=new ct,B0=new ct,z0=new Ri,sd=new ct(1,0,0),rd=new ct(0,1,0),ad=new ct(0,0,1),od={type:"added"},k0={type:"removed"},ya={type:"childadded",child:null},lu={type:"childremoved",child:null},cu=!0,hu=!0,ji=class i extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ct,e=new ys,n=new Ri,s=new ct(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _n},normalMatrix:{value:new vn}}),this.matrix=new _n,this.matrixWorld=new _n,this.matrixAutoUpdate=cu,this.matrixWorldAutoUpdate=hu,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return va.setFromAxisAngle(t,e),this.quaternion.multiply(va),this}rotateOnWorldAxis(t,e){return va.setFromAxisAngle(t,e),this.quaternion.premultiply(va),this}rotateX(t){return this.rotateOnAxis(sd,t)}rotateY(t){return this.rotateOnAxis(rd,t)}rotateZ(t){return this.rotateOnAxis(ad,t)}translateOnAxis(t,e){return id.copy(t).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sd,t)}translateY(t){return this.translateOnAxis(rd,t)}translateZ(t){return this.translateOnAxis(ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nl.copy(t):Nl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(fo,Nl,this.up):ar.lookAt(Nl,fo,this.up),this.quaternion.setFromRotationMatrix(ar),s&&(ar.extractRotation(s.matrixWorld),va.setFromRotationMatrix(ar),this.quaternion.premultiply(va.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(on("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(od),ya.child=t,this.dispatchEvent(ya),ya.child=null):on("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k0),lu.child=t,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ar.multiply(t.parent.matrixWorld)),t.applyMatrix4(ar),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(od),ya.child=t,this.dispatchEvent(ya),ya.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,t,B0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let m=c[u];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),u=a(t.textures),f=a(t.images),m=a(t.shapes),x=a(t.skeletons),g=a(t.animations),w=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),x.length>0&&(n.skeletons=x),g.length>0&&(n.animations=g),w.length>0&&(n.nodes=w)}return n.object=s,n;function a(o){let c=[];for(let u in o){let f=o[u];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ws('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ws('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ws('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ws('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu=t}};ji.DEFAULT_UP=new ct(0,1,0);var Xn=class extends ji{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},Ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let I of t.hand.values()){let v=e.getJointPose(I,n),M=this._getHandJoint(u,I);v!==null&&(M.matrix.fromArray(v.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=v.radius),M.visible=v!==null}let f=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],x=f.position.distanceTo(m.position),g=.02,w=.005;u.inputState.pinching&&x>g+w?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&x<=g-w&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function uu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Sn=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Bn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Bn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Bn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Bn.workingColorSpace){if(t=I0(t,1),e=Dn(e,0,1),n=Dn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=uu(a,r,t+1/3),this.g=uu(a,r,t),this.b=uu(a,r,t-1/3)}return Bn.colorSpaceToWorking(this,s),this}setStyle(t,e=si){function n(r){r!==void 0&&parseFloat(r)<1&&pn("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:pn("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);pn("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let n=yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pn("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}copyLinearToSRGB(t){return this.r=Ua(t.r),this.g=Ua(t.g),this.b=Ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return Bn.workingToColorSpace(Wi.copy(this),t),Math.round(Dn(Wi.r*255,0,255))*65536+Math.round(Dn(Wi.g*255,0,255))*256+Math.round(Dn(Wi.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Bn.workingColorSpace){Bn.workingToColorSpace(Wi.copy(this),e);let n=Wi.r,s=Wi.g,r=Wi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,u,f=(o+a)/2;if(o===a)c=0,u=0;else{let m=a-o;switch(u=f<=.5?m/(a+o):m/(2-a-o),a){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=u,t.l=f,t}getRGB(t,e=Bn.workingColorSpace){return Bn.workingToColorSpace(Wi.copy(this),e),t.r=Wi.r,t.g=Wi.g,t.b=Wi.b,t}getStyle(t=si){Bn.workingToColorSpace(Wi.copy(this),t);let e=Wi.r,n=Wi.g,s=Wi.b;return t!==si?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(Hr),Cs.s===0&&(Cs.h=Hr.h),Hr.s===0&&(Hr.h=Cs.h);let n=iu(Cs.h,Hr.h,e),s=iu(Cs.s,Hr.s,e),r=iu(Cs.l,Hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wi=new Sn;Sn.NAMES=yp;var Io=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Sn(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Va=class extends ji{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ps=new ct,or=new ct,fu=new ct,lr=new ct,Ma=new ct,ba=new ct,ld=new ct,du=new ct,pu=new ct,mu=new ct,gu=new jn,xu=new jn,_u=new jn,Ha=class i{constructor(t=new ct,e=new ct,n=new ct){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ps.subVectors(t,e),s.cross(Ps);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ps.subVectors(s,e),or.subVectors(n,e),fu.subVectors(t,e);let a=Ps.dot(Ps),o=Ps.dot(or),c=Ps.dot(fu),u=or.dot(or),f=or.dot(fu),m=a*u-o*o;if(m===0)return r.set(0,0,0),null;let x=1/m,g=(u*c-o*f)*x,w=(a*f-o*c)*x;return r.set(1-g-w,w,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,lr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,lr.x),c.addScaledVector(a,lr.y),c.addScaledVector(o,lr.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return gu.setScalar(0),xu.setScalar(0),_u.setScalar(0),gu.fromBufferAttribute(t,e),xu.fromBufferAttribute(t,n),_u.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gu,r.x),a.addScaledVector(xu,r.y),a.addScaledVector(_u,r.z),a}static isFrontFacing(t,e,n,s){return Ps.subVectors(n,e),or.subVectors(t,e),Ps.cross(or).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ps.subVectors(this.c,this.b),or.subVectors(this.a,this.b),Ps.cross(or).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ma.subVectors(s,n),ba.subVectors(r,n),du.subVectors(t,n);let c=Ma.dot(du),u=ba.dot(du);if(c<=0&&u<=0)return e.copy(n);pu.subVectors(t,s);let f=Ma.dot(pu),m=ba.dot(pu);if(f>=0&&m<=f)return e.copy(s);let x=c*m-f*u;if(x<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(n).addScaledVector(Ma,a);mu.subVectors(t,r);let g=Ma.dot(mu),w=ba.dot(mu);if(w>=0&&g<=w)return e.copy(r);let I=g*u-c*w;if(I<=0&&u>=0&&w<=0)return o=u/(u-w),e.copy(n).addScaledVector(ba,o);let v=f*w-g*m;if(v<=0&&m-f>=0&&g-w>=0)return ld.subVectors(r,s),o=(m-f)/(m-f+(g-w)),e.copy(s).addScaledVector(ld,o);let M=1/(v+I+x);return a=I*M,o=x*M,e.copy(n).addScaledVector(Ma,a).addScaledVector(ba,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},os=class{constructor(t=new ct(1/0,1/0,1/0),e=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Is.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Is.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Is.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Is):Is.fromBufferAttribute(r,a),Is.applyMatrix4(t.matrixWorld),this.expandByPoint(Is);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ul.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ul.copy(n.boundingBox)),Ul.applyMatrix4(t.matrixWorld),this.union(Ul)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Is),Is.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(po),Fl.subVectors(this.max,po),Sa.subVectors(t.a,po),wa.subVectors(t.b,po),Ta.subVectors(t.c,po),!vu(V0,Sa,wa,Ta,Fl)))return!1;Sr.subVectors(wa,Sa),wr.subVectors(Ta,wa),Wr.subVectors(Sa,Ta);let e=[0,-Sr.z,Sr.y,0,-wr.z,wr.y,0,-Wr.z,Wr.y,Sr.z,0,-Sr.x,wr.z,0,-wr.x,Wr.z,0,-Wr.x,-Sr.y,Sr.x,0,-wr.y,wr.x,0,-Wr.y,Wr.x,0];return vu(e,Sa,wa,Ta,Fl)?(Ol.crossVectors(Sr,wr),e=[Ol.x,Ol.y,Ol.z],vu(e,Sa,wa,Ta,Fl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Is).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Is).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cr=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],Is=new ct,Ul=new os,Sa=new ct,wa=new ct,Ta=new ct,Sr=new ct,wr=new ct,Wr=new ct,po=new ct,Fl=new ct,Ol=new ct,Xr=new ct,V0=[1,0,0,0,1,0,0,0,1];function vu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xr.fromArray(i,r);let o=s.x*Math.abs(Xr.x)+s.y*Math.abs(Xr.y)+s.z*Math.abs(Xr.z),c=t.dot(Xr),u=e.dot(Xr),f=n.dot(Xr);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>o)return!1}return!0}var Ti=new ct,Bl=new oe,H0=0,vs=class extends qs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ff,this.updateRanges=[],this.gpuType=hs,this.version=0,this._normalizationScale=t!==void 0?Nh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bl.fromBufferAttribute(this,e),Bl.applyMatrix3(t),this.setXY(e,Bl.x,Bl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix3(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix4(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyNormalMatrix(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.transformDirection(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_p(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vp(t,this.array)}};var Lo=class extends vs{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Do=class extends vs{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Cn=class extends vs{constructor(t,e,n){super(new Float32Array(t),e,n)}},W0=new os,mo=new ct,yu=new ct,Ys=class{constructor(t=new ct,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):W0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mo.subVectors(t,this.center);let e=mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mo.copy(t.center).add(yu)),this.expandByPoint(mo.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},X0=0,xs=new _n,Mu=new ji,Aa=new ct,ss=new os,go=new os,Vs=new ct,zl=new ct,kl=new ct,Ci=class i extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(R0(t)?Do:Lo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xs.makeRotationFromQuaternion(t),this.applyMatrix4(xs),this}rotateX(t){return xs.makeRotationX(t),this.applyMatrix4(xs),this}rotateY(t){return xs.makeRotationY(t),this.applyMatrix4(xs),this}rotateZ(t){return xs.makeRotationZ(t),this.applyMatrix4(xs),this}translate(t,e,n){return xs.makeTranslation(t,e,n),this.applyMatrix4(xs),this}scale(t,e,n){return xs.makeScale(t,e,n),this.applyMatrix4(xs),this}lookAt(t){return Mu.lookAt(t),Mu.updateMatrix(),this.applyMatrix4(Mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Aa).negate(),this.translate(Aa.x,Aa.y,Aa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Cn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&pn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){on("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ss.setFromBufferAttribute(r),this.morphTargetsRelative?(zl.addVectors(this.boundingBox.min,ss.min),kl.addVectors(this.boundingBox.max,ss.max),this.boundingBox.expandByPoint(zl),this.boundingBox.expandByPoint(kl)):(this.boundingBox.expandByPoint(ss.min),this.boundingBox.expandByPoint(ss.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&on('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){on("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(t){let n=this.boundingSphere.center;if(ss.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];go.setFromBufferAttribute(o),this.morphTargetsRelative?(zl.addVectors(ss.min,go.min),kl.addVectors(ss.max,go.max),ss.expandByPoint(zl),ss.expandByPoint(kl)):(ss.expandByPoint(go.min),ss.expandByPoint(go.max))}ss.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Vs.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vs));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)Vs.fromBufferAttribute(o,u),c&&(Aa.fromBufferAttribute(t,u),Vs.add(Aa)),s=Math.max(s,n.distanceToSquared(Vs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&on('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){on("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vs(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],u=new Uint8Array(n.count);for(let nt=0;nt<n.count;nt++)o[nt]=new ct,c[nt]=new ct;let f=new ct,m=new ct,x=new ct,g=new oe,w=new oe,I=new oe,v=new ct,M=new ct;function O(nt,G,ot){u[nt]=u[G]=u[ot]=1,f.fromBufferAttribute(n,nt),m.fromBufferAttribute(n,G),x.fromBufferAttribute(n,ot),g.fromBufferAttribute(r,nt),w.fromBufferAttribute(r,G),I.fromBufferAttribute(r,ot),m.sub(f),x.sub(f),w.sub(g),I.sub(g);let dt=1/(w.x*I.y-I.x*w.y);isFinite(dt)&&(v.copy(m).multiplyScalar(I.y).addScaledVector(x,-w.y).multiplyScalar(dt),M.copy(x).multiplyScalar(w.x).addScaledVector(m,-I.x).multiplyScalar(dt),o[nt].add(v),o[G].add(v),o[ot].add(v),c[nt].add(M),c[G].add(M),c[ot].add(M))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let nt=0,G=B.length;nt<G;++nt){let ot=B[nt],dt=ot.start,it=ot.count;for(let _t=dt,Tt=Math.min(t.count,dt+it);_t<Tt;_t+=3)O(t.getX(_t+0),t.getX(_t+1),t.getX(_t+2))}let N=new ct,k=new ct,A=new ct,S=new ct;function U(nt){A.fromBufferAttribute(s,nt),S.copy(A);let G=o[nt];N.copy(G),N.sub(A.multiplyScalar(A.dot(G))).normalize(),N.lengthSq()===0&&(Math.abs(S.x)<.9?N.set(1,0,0):N.set(0,1,0),N.crossVectors(S,N).normalize()),k.crossVectors(S,G);let dt=k.dot(c[nt])<0?-1:1;a.setXYZW(nt,N.x,N.y,N.z,dt)}for(let nt=0,G=n.count;nt<G;++nt)u[nt]&&U(nt);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vs(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let x=0,g=n.count;x<g;x++)n.setXYZ(x,0,0,0);let s=new ct,r=new ct,a=new ct,o=new ct,c=new ct,u=new ct,f=new ct,m=new ct;if(t)for(let x=0,g=t.count;x<g;x+=3){let w=t.getX(x+0),I=t.getX(x+1),v=t.getX(x+2);s.fromBufferAttribute(e,w),r.fromBufferAttribute(e,I),a.fromBufferAttribute(e,v),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),o.fromBufferAttribute(n,w),c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,v),o.add(f),c.add(f),u.add(f),n.setXYZ(w,o.x,o.y,o.z),n.setXYZ(I,c.x,c.y,c.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let x=0,g=e.count;x<g;x+=3)s.fromBufferAttribute(e,x+0),r.fromBufferAttribute(e,x+1),a.fromBufferAttribute(e,x+2),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),n.setXYZ(x+0,f.x,f.y,f.z),n.setXYZ(x+1,f.x,f.y,f.z),n.setXYZ(x+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vs.fromBufferAttribute(t,e),Vs.normalize(),t.setXYZ(e,Vs.x,Vs.y,Vs.z)}toNonIndexed(){function t(o,c){let u=o.array,f=o.itemSize,m=o.normalized,x=new u.constructor(c.length*f),g=0,w=0;for(let I=0,v=c.length;I<v;I++){o.isInterleavedBufferAttribute?g=c[I]*o.data.stride+o.offset:g=c[I]*f;for(let M=0;M<f;M++)x[w++]=u[g++]}return new vs(x,f,m)}if(this.index===null)return pn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],u=t(c,n);e.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let c=[],u=r[o];for(let f=0,m=u.length;f<m;f++){let x=u[f],g=t(x,n);c.push(g)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let m=0,x=u.length;m<x;m++){let g=u[m];f.push(g.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],m=r[u];for(let x=0,g=m.length;x<g;x++)f.push(m[x].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let m=a[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ff,this.updateRanges=[],this.version=0,this.uuid=Dr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Dr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $i=new ct,No=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Nh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$i.fromBufferAttribute(this,e),$i.applyMatrix4(t),this.setXYZ(e,$i.x,$i.y,$i.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$i.fromBufferAttribute(this,e),$i.applyNormalMatrix(t),this.setXYZ(e,$i.x,$i.y,$i.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$i.fromBufferAttribute(this,e),$i.transformDirection(t),this.setXYZ(e,$i.x,$i.y,$i.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new vs(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_p(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vp(t,this.data.array)}},bu=new ct,q0=new ct,Y0=new vn,rs=class{constructor(t=new ct(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bu.subVectors(n,e).cross(q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Y0.getNormalMatrix(t),s=this.coplanarPoint(bu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Z0=0,Zs=class extends qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Ja,this.side=Pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qu,this.blendDst=Yu,this.blendEquation=sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Sn(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uc,this.stencilZFail=uc,this.stencilZPass=uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pn(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pn(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Sn().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new rs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wa=class extends Zs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Sn(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ea,xo=new ct,Ra=new ct,Ca=new ct,Pa=new oe,_o=new oe,Mp=new _n,Gl=new ct,vo=new ct,Vl=new ct,hd=new oe,Su=new oe,ud=new oe,Uo=class extends ji{constructor(t=new Wa){if(super(),this.isSprite=!0,this.type="Sprite",Ea===void 0){Ea=new Ci;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tc(e,5);Ea.setIndex([0,1,2,0,2,3]),Ea.setAttribute("position",new No(n,3,0,!1)),Ea.setAttribute("uv",new No(n,2,3,!1))}this.geometry=Ea,this.material=t,this.center=new oe(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&on('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ra.setFromMatrixScale(this.matrixWorld),Mp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ca.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ra.multiplyScalar(-Ca.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Hl(Gl.set(-.5,-.5,0),Ca,a,Ra,s,r),Hl(vo.set(.5,-.5,0),Ca,a,Ra,s,r),Hl(Vl.set(.5,.5,0),Ca,a,Ra,s,r),hd.set(0,0),Su.set(1,0),ud.set(1,1);let o=t.ray.intersectTriangle(Gl,vo,Vl,!1,xo);if(o===null&&(Hl(vo.set(-.5,.5,0),Ca,a,Ra,s,r),Su.set(0,1),o=t.ray.intersectTriangle(Gl,Vl,vo,!1,xo),o===null))return;let c=t.ray.origin.distanceTo(xo);c<t.near||c>t.far||e.push({distance:c,point:xo.clone(),uv:Ha.getInterpolation(xo,Gl,vo,Vl,hd,Su,ud,new oe),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Hl(i,t,e,n,s,r){Pa.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_o.x=r*Pa.x-s*Pa.y,_o.y=s*Pa.x+r*Pa.y):_o.copy(Pa),i.copy(t),i.x+=_o.x,i.y+=_o.y,i.applyMatrix4(Mp)}var hr=new ct,wu=new ct,Wl=new ct,Xl=new ct,Fo=class{constructor(t=new ct,e=new ct(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hr.copy(this.origin).addScaledVector(this.direction,e),hr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wu.copy(t).add(e).multiplyScalar(.5),Wl.copy(e).sub(t).normalize(),Xl.copy(this.origin).sub(wu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wl),o=Xl.dot(this.direction),c=-Xl.dot(Wl),u=Xl.lengthSq(),f=Math.abs(1-a*a),m,x,g,w;if(f>0)if(m=a*c-o,x=a*o-c,w=r*f,m>=0)if(x>=-w)if(x<=w){let I=1/f;m*=I,x*=I,g=m*(m+a*x+2*o)+x*(a*m+x+2*c)+u}else x=r,m=Math.max(0,-(a*x+o)),g=-m*m+x*(x+2*c)+u;else x=-r,m=Math.max(0,-(a*x+o)),g=-m*m+x*(x+2*c)+u;else x<=-w?(m=Math.max(0,-(-a*r+o)),x=m>0?-r:Math.min(Math.max(-r,-c),r),g=-m*m+x*(x+2*c)+u):x<=w?(m=0,x=Math.min(Math.max(-r,-c),r),g=x*(x+2*c)+u):(m=Math.max(0,-(a*r+o)),x=m>0?r:Math.min(Math.max(-r,-c),r),g=-m*m+x*(x+2*c)+u);else x=a>0?-r:r,m=Math.max(0,-(a*x+o)),g=-m*m+x*(x+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(wu).addScaledVector(Wl,x),g}intersectSphere(t,e){if(t.radius<0)return null;hr.subVectors(t.center,this.origin);let n=hr.dot(this.direction),s=hr.dot(hr)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,u=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,x=this.origin;return u>=0?(n=(t.min.x-x.x)*u,s=(t.max.x-x.x)*u):(n=(t.max.x-x.x)*u,s=(t.min.x-x.x)*u),f>=0?(r=(t.min.y-x.y)*f,a=(t.max.y-x.y)*f):(r=(t.max.y-x.y)*f,a=(t.min.y-x.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-x.z)*m,c=(t.max.z-x.z)*m):(o=(t.max.z-x.z)*m,c=(t.min.z-x.z)*m),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hr)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,u=o.y,f=o.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,w=e.x-a.x,I=e.y-a.y,v=e.z-a.z,M=n.x-a.x,O=n.y-a.y,B=n.z-a.z,N=Math.abs(c),k=Math.abs(u),A=Math.abs(f),S,U,nt,G,ot,dt,it,_t,Tt,Bt,bt,$t;if(N>=k&&N>=A?(nt=c,dt=m,Tt=w,$t=M,c>=0?(S=u,U=f,G=x,ot=g,it=I,_t=v,Bt=O,bt=B):(S=f,U=u,G=g,ot=x,it=v,_t=I,Bt=B,bt=O)):k>=A?(nt=u,dt=x,Tt=I,$t=O,u>=0?(S=f,U=c,G=g,ot=m,it=v,_t=w,Bt=B,bt=M):(S=c,U=f,G=m,ot=g,it=w,_t=v,Bt=M,bt=B)):(nt=f,dt=g,Tt=v,$t=B,f>=0?(S=c,U=u,G=m,ot=x,it=w,_t=I,Bt=M,bt=O):(S=u,U=c,G=x,ot=m,it=I,_t=w,Bt=O,bt=M)),nt===0)return null;let Ct=S/nt,xt=U/nt,ve=1/nt,Pe=G-Ct*dt,je=ot-xt*dt,Lt=it-Ct*Tt,fe=_t-xt*Tt,Fe=Bt-Ct*$t,Ie=bt-xt*$t,Se=Fe*fe-Ie*Lt,Qe=Pe*Ie-je*Fe,Yn=Lt*je-fe*Pe;if(s){if(Se<0||Qe<0||Yn<0)return null}else if((Se<0||Qe<0||Yn<0)&&(Se>0||Qe>0||Yn>0))return null;let Ve=Se+Qe+Yn;if(Ve===0)return null;let Mn=ve*(Se*dt+Qe*Tt+Yn*$t);return(Ve>0?Mn<0:Mn>0)?null:this.at(Mn/Ve,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pi=class extends Zs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Sn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fd=new _n,qr=new Fo,ql=new Ys,dd=new ct,Yl=new ct,Zl=new ct,$l=new ct,pd=new ct,md=new ct,gd=new ct,Jl=new oe,Kl=new oe,jl=new oe,Tu=new jn,Ql=new jn,xd=new ct,tc=new ct,ri=class extends ji{constructor(t=new Ci,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Ql.setScalar(0);for(let u=0,f=a.length;u<f;u++){let m=c[u];m!==0&&(Tu.fromBufferAttribute(a[u],e),o?Ql.addScaledVector(Tu,m):Ql.addScaledVector(Tu.sub(n),m))}n.add(Ql)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ql.copy(n.boundingSphere),ql.applyMatrix4(r),qr.copy(t.ray).recast(t.near),!(ql.containsPoint(qr.origin)===!1&&(qr.intersectSphere(ql,dd)===null||qr.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(fd.copy(r).invert(),qr.copy(t.ray).applyMatrix4(fd),!(n.boundingBox!==null&&qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,x=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let w=0,I=x.length;w<I;w++){let v=x[w],M=a[v.materialIndex],O=Math.max(v.start,g.start),B=Math.min(o.count,Math.min(v.start+v.count,g.start+g.count));for(let N=O,k=B;N<k;N+=3){let A=o.getX(N),S=o.getX(N+1),U=o.getX(N+2);s=ec(this,M,t,n,u,f,m,A,S,U),s&&(s.faceIndex=Math.floor(N/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let w=Math.max(0,g.start),I=Math.min(o.count,g.start+g.count);for(let v=w,M=I;v<M;v+=3){let O=o.getX(v),B=o.getX(v+1),N=o.getX(v+2);s=ec(this,a,t,n,u,f,m,O,B,N),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let w=0,I=x.length;w<I;w++){let v=x[w],M=a[v.materialIndex],O=Math.max(v.start,g.start),B=Math.min(c.count,Math.min(v.start+v.count,g.start+g.count));for(let N=O,k=B;N<k;N+=3){let A=N,S=N+1,U=N+2;s=ec(this,M,t,n,u,f,m,A,S,U),s&&(s.faceIndex=Math.floor(N/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let w=Math.max(0,g.start),I=Math.min(c.count,g.start+g.count);for(let v=w,M=I;v<M;v+=3){let O=v,B=v+1,N=v+2;s=ec(this,a,t,n,u,f,m,O,B,N),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function $0(i,t,e,n,s,r,a,o){let c;if(t.side===ki?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Pr,o),c===null)return null;tc.copy(o),tc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(tc);return u<e.near||u>e.far?null:{distance:u,point:tc.clone(),object:i}}function ec(i,t,e,n,s,r,a,o,c,u){i.getVertexAttribute("position",o,Yl),i.getVertexAttribute("position",c,Zl),i.getVertexAttribute("position",u,$l);let f=$0(i,t,e,n,Yl,Zl,$l,xd);if(f){let m=new ct;Ha.getBarycoord(xd,Yl,Zl,$l,m),s&&(i.getVertexAttribute("uv",o,Jl),i.getVertexAttribute("uv",c,Kl),i.getVertexAttribute("uv",u,jl),f.uv=new oe().addScaledVector(Jl,m.x).addScaledVector(Kl,m.y).addScaledVector(jl,m.z)),r&&(i.getVertexAttribute("uv1",o,Jl),i.getVertexAttribute("uv1",c,Kl),i.getVertexAttribute("uv1",u,jl),f.uv1=new oe().addScaledVector(Jl,m.x).addScaledVector(Kl,m.y).addScaledVector(jl,m.z)),a&&(i.getVertexAttribute("normal",o,pd),i.getVertexAttribute("normal",c,md),i.getVertexAttribute("normal",u,gd),f.normal=new ct().addScaledVector(pd,m.x).addScaledVector(md,m.y).addScaledVector(gd,m.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let x={a:o,b:c,c:u,normal:new ct,materialIndex:0};Ha.getNormal(Yl,Zl,$l,x.normal),f.face=x,f.barycoord=m}return f}var $r=class extends Ki{constructor(t=null,e=1,n=1,s,r,a,o,c,u=xi,f=xi,m,x){super(null,a,o,c,u,f,s,r,m,x),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oo=class extends vs{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ia=new _n,_d=new _n,nc=[],vd=new os,J0=new _n,yo=new ri,Mo=new Ys,_i=class extends ri{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new os),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ia),vd.copy(t.boundingBox).applyMatrix4(Ia),this.boundingBox.union(vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ia),Mo.copy(t.boundingSphere).applyMatrix4(Ia),this.boundingSphere.union(Mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),t.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ia),_d.multiplyMatrices(n,Ia),yo.matrixWorld=_d,yo.raycast(t,nc);for(let a=0,o=nc.length;a<o;a++){let c=nc[a];c.instanceId=r,c.object=this,e.push(c)}nc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Oo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(s*this.count),s,this.count,Qc,hs));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Yr=new Ys,K0=new oe(.5,.5),ic=new ct,Ar=class{constructor(t=new rs,e=new rs,n=new rs,s=new rs,r=new rs,a=new rs){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_s,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],u=r[3],f=r[4],m=r[5],x=r[6],g=r[7],w=r[8],I=r[9],v=r[10],M=r[11],O=r[12],B=r[13],N=r[14],k=r[15];if(s[0].setComponents(u-a,g-f,M-w,k-O).normalize(),s[1].setComponents(u+a,g+f,M+w,k+O).normalize(),s[2].setComponents(u+o,g+m,M+I,k+B).normalize(),s[3].setComponents(u-o,g-m,M-I,k-B).normalize(),n)s[4].setComponents(c,x,v,N).normalize(),s[5].setComponents(u-c,g-x,M-v,k-N).normalize();else if(s[4].setComponents(u-c,g-x,M-v,k-N).normalize(),e===_s)s[5].setComponents(u+c,g+x,M+v,k+N).normalize();else if(e===Oa)s[5].setComponents(c,x,v,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(t){Yr.center.set(0,0,0);let e=K0.distanceTo(t.center);return Yr.radius=.7071067811865476+e,Yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ic.x=s.normal.x>0?t.max.x:t.min.x,ic.y=s.normal.y>0?t.max.y:t.min.y,ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new _n,Ac=class i{constructor(){this.coordinateSystem=_s,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ar),n[s].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ar),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Bo=class extends Ki{constructor(t=[],e=mr,n,s,r,a,o,c,u,f){super(t,e,n,s,r,a,o,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zi=class extends Ki{constructor(t,e,n,s,r,a,o,c,u){super(t,e,n,s,r,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fr=class extends Ki{constructor(t,e,n=Ds,s,r,a,o=xi,c=xi,u,f=Xs,m=1){if(f!==Xs&&f!==js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:m};super(x,s,r,a,o,c,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new za(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zo=class extends fr{constructor(t,e=Ds,n=mr,s,r,a=xi,o=xi,c,u=Xs){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,c,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ko=class extends Ki{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$s=class i extends Ci{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],f=[],m=[],x=0,g=0;w("z","y","x",-1,-1,n,e,t,a,r,0),w("z","y","x",1,-1,n,e,-t,a,r,1),w("x","z","y",1,1,t,n,e,s,a,2),w("x","z","y",1,-1,t,n,-e,s,a,3),w("x","y","z",1,-1,t,e,n,s,r,4),w("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Cn(u,3)),this.setAttribute("normal",new Cn(f,3)),this.setAttribute("uv",new Cn(m,2));function w(I,v,M,O,B,N,k,A,S,U,nt){let G=N/S,ot=k/U,dt=N/2,it=k/2,_t=A/2,Tt=S+1,Bt=U+1,bt=0,$t=0,Ct=new ct;for(let xt=0;xt<Bt;xt++){let ve=xt*ot-it;for(let Pe=0;Pe<Tt;Pe++){let je=Pe*G-dt;Ct[I]=je*O,Ct[v]=ve*B,Ct[M]=_t,u.push(Ct.x,Ct.y,Ct.z),Ct[I]=0,Ct[v]=0,Ct[M]=A>0?1:-1,f.push(Ct.x,Ct.y,Ct.z),m.push(Pe/S),m.push(1-xt/U),bt+=1}}for(let xt=0;xt<U;xt++)for(let ve=0;ve<S;ve++){let Pe=x+ve+Tt*xt,je=x+ve+Tt*(xt+1),Lt=x+(ve+1)+Tt*(xt+1),fe=x+(ve+1)+Tt*xt;c.push(Pe,je,fe),c.push(je,Lt,fe),$t+=6}o.addGroup(g,$t,nt),g+=$t,x+=bt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Jr=class i extends Ci{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],u=[],f=e/2,m=Math.PI/2*t,x=e,g=2*m+x,w=n*2+r,I=s+1,v=new ct,M=new ct;for(let O=0;O<=w;O++){let B=0,N=0,k=0,A=0;if(O<=n){let nt=O/n,G=nt*Math.PI/2;N=-f-t*Math.cos(G),k=t*Math.sin(G),A=-t*Math.cos(G),B=nt*m}else if(O<=n+r){let nt=(O-n)/r;N=-f+nt*e,k=t,A=0,B=m+nt*x}else{let nt=(O-n-r)/n,G=nt*Math.PI/2;N=f+t*Math.sin(G),k=t*Math.cos(G),A=t*Math.sin(G),B=m+x+nt*m}let S=Math.max(0,Math.min(1,B/g)),U=0;O===0?U=-.5/s:O===w&&(U=.5/s);for(let nt=0;nt<=s;nt++){let G=nt/s,ot=G*Math.PI*2,dt=Math.sin(ot),it=Math.cos(ot);M.x=-k*it,M.y=N,M.z=k*dt,o.push(M.x,M.y,M.z),v.set(-k*it,A,k*dt),v.normalize(),c.push(v.x,v.y,v.z),u.push(G+U,S)}if(O>0){let nt=(O-1)*I;for(let G=0;G<s;G++){let ot=nt+G,dt=nt+G+1,it=O*I+G,_t=O*I+G+1;a.push(ot,dt,it),a.push(dt,_t,it)}}}this.setIndex(a),this.setAttribute("position",new Cn(o,3)),this.setAttribute("normal",new Cn(c,3)),this.setAttribute("uv",new Cn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},dr=class i extends Ci{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],u=new ct,f=new oe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let m=0,x=3;m<=e;m++,x+=3){let g=n+m/e*s;u.x=t*Math.cos(g),u.y=t*Math.sin(g),a.push(u.x,u.y,u.z),o.push(0,0,1),f.x=(a[x]/t+1)/2,f.y=(a[x+1]/t+1)/2,c.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Cn(a,3)),this.setAttribute("normal",new Cn(o,3)),this.setAttribute("uv",new Cn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Js=class i extends Ci{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],x=[],g=[],w=0,I=[],v=n/2,M=0;O(),a===!1&&(t>0&&B(!0),e>0&&B(!1)),this.setIndex(f),this.setAttribute("position",new Cn(m,3)),this.setAttribute("normal",new Cn(x,3)),this.setAttribute("uv",new Cn(g,2));function O(){let N=new ct,k=new ct,A=0,S=(e-t)/n;for(let U=0;U<=r;U++){let nt=[],G=U/r,ot=G*(e-t)+t;for(let dt=0;dt<=s;dt++){let it=dt/s,_t=it*c+o,Tt=Math.sin(_t),Bt=Math.cos(_t);k.x=ot*Tt,k.y=-G*n+v,k.z=ot*Bt,m.push(k.x,k.y,k.z),N.set(Tt,S,Bt).normalize(),x.push(N.x,N.y,N.z),g.push(it,1-G),nt.push(w++)}I.push(nt)}for(let U=0;U<s;U++)for(let nt=0;nt<r;nt++){let G=I[nt][U],ot=I[nt+1][U],dt=I[nt+1][U+1],it=I[nt][U+1];(t>0||nt!==0)&&(f.push(G,ot,it),A+=3),(e>0||nt!==r-1)&&(f.push(ot,dt,it),A+=3)}u.addGroup(M,A,0),M+=A}function B(N){let k=w,A=new oe,S=new ct,U=0,nt=N===!0?t:e,G=N===!0?1:-1;for(let dt=1;dt<=s;dt++)m.push(0,v*G,0),x.push(0,G,0),g.push(.5,.5),w++;let ot=w;for(let dt=0;dt<=s;dt++){let _t=dt/s*c+o,Tt=Math.cos(_t),Bt=Math.sin(_t);S.x=nt*Bt,S.y=v*G,S.z=nt*Tt,m.push(S.x,S.y,S.z),x.push(0,G,0),A.x=Tt*.5+.5,A.y=Bt*.5*G+.5,g.push(A.x,A.y),w++}for(let dt=0;dt<s;dt++){let it=k+dt,_t=ot+dt;N===!0?f.push(_t,_t+1,it):f.push(_t+1,_t,it),U+=3}u.addGroup(M,U,N===!0?1:2),M+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kr=class i extends Js{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ls=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pn("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,u;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],x=n[s+1]-f,g=(a-f)/x;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new oe:new ct);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new ct,s=[],r=[],a=[],o=new ct,c=new _n;for(let g=0;g<=t;g++){let w=g/t;s[g]=this.getTangentAt(w,new ct)}r[0]=new ct,a[0]=new ct;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),x=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),m<=u&&(u=m,n.set(0,1,0)),x<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let w=Math.acos(Dn(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(o,w))}a[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Dn(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(g=-g);for(let w=1;w<=t;w++)r[w].applyMatrix4(c.makeRotationAxis(s[w],g*w)),a[w].crossVectors(s[w],r[w])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Xa=class extends ls{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new oe){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),x=c-this.aX,g=u-this.aY;c=x*f-g*m+this.aX,u=x*m+g*f+this.aY}return n.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ec=class extends Xa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mf(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,u){s(a,o,u*(o-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,u,f,m){let x=(a-r)/u-(o-r)/(u+f)+(o-a)/f,g=(o-a)/f-(c-a)/(f+m)+(c-o)/m;x*=f,g*=f,s(a,o,x,g)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Md=new ct,bd=new ct,Au=new mf,Eu=new mf,Ru=new mf,Rc=class extends ls{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ct){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let u,f;this.closed||o>0?u=s[(o-1)%r]:(bd.subVectors(s[0],s[1]).add(s[0]),u=bd);let m=s[o%r],x=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Md.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Md),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,w=Math.pow(u.distanceToSquared(m),g),I=Math.pow(m.distanceToSquared(x),g),v=Math.pow(x.distanceToSquared(f),g);I<1e-4&&(I=1),w<1e-4&&(w=I),v<1e-4&&(v=I),Au.initNonuniformCatmullRom(u.x,m.x,x.x,f.x,w,I,v),Eu.initNonuniformCatmullRom(u.y,m.y,x.y,f.y,w,I,v),Ru.initNonuniformCatmullRom(u.z,m.z,x.z,f.z,w,I,v)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(u.x,m.x,x.x,f.x,this.tension),Eu.initCatmullRom(u.y,m.y,x.y,f.y,this.tension),Ru.initCatmullRom(u.z,m.z,x.z,f.z,this.tension));return n.set(Au.calc(c),Eu.calc(c),Ru.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function j0(i,t){let e=1-i;return e*e*t}function Q0(i,t){return 2*(1-i)*i*t}function tm(i,t){return i*i*t}function So(i,t,e,n){return j0(i,t)+Q0(i,e)+tm(i,n)}function em(i,t){let e=1-i;return e*e*e*t}function nm(i,t){let e=1-i;return 3*e*e*i*t}function im(i,t){return 3*(1-i)*i*i*t}function sm(i,t){return i*i*i*t}function wo(i,t,e,n,s){return em(i,t)+nm(i,e)+im(i,n)+sm(i,s)}var Go=class extends ls{constructor(t=new oe,e=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new oe){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wo(t,s.x,r.x,a.x,o.x),wo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cc=class extends ls{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wo(t,s.x,r.x,a.x,o.x),wo(t,s.y,r.y,a.y,o.y),wo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends ls{constructor(t=new oe,e=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new oe){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new oe){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends ls{constructor(t=new ct,e=new ct){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends ls{constructor(t=new oe,e=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new oe){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(So(t,s.x,r.x,a.x),So(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ic=class extends ls{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(So(t,s.x,r.x,a.x),So(t,s.y,r.y,a.y),So(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends ls{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new oe){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Sd(o,c.x,u.x,f.x,m.x),Sd(o,c.y,u.y,f.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new oe().fromArray(s))}return this}},Nu=Object.freeze({__proto__:null,ArcCurve:Ec,CatmullRomCurve3:Rc,CubicBezierCurve:Go,CubicBezierCurve3:Cc,EllipseCurve:Xa,LineCurve:Vo,LineCurve3:Pc,QuadraticBezierCurve:Ho,QuadraticBezierCurve3:Ic,SplineCurve:Wo}),Lc=class extends ls{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let u=0;u<c.length;u++){let f=c[u];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xo=class extends Lc{constructor(t){super(),this.type="Path",this.currentPoint=new oe,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vo(this.currentPoint.clone(),new oe(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ho(this.currentPoint.clone(),new oe(t,e),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Go(this.currentPoint.clone(),new oe(t,e),new oe(n,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+u,e+f,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let u=new Xa(t,e,n,s,r,a,o,c);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},jr=class extends Xo{constructor(t){super(t),this.uuid=Dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xo().fromJSON(s))}return this}};function rm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=bp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,u;if(n&&(r=hm(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let f=o,m=c;for(let x=e;x<s;x+=e){let g=i[x],w=i[x+1];g<o&&(o=g),w<c&&(c=w),g>f&&(f=g),w>m&&(m=w)}u=Math.max(f-o,m-c),u=u!==0?32767/u:0}return qo(r,a,e,o,c,u,0),a}function bp(i,t,e,n,s){let r;if(s===Mm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=wd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=wd(a/n|0,i[a],i[a+1],r);return r&&qa(r,r.next)&&(Zo(r),r=r.next),r}function Qr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qa(e,e.next)||gi(e.prev,e,e.next)===0)){if(Zo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&mm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(r?om(i,n,s,r):am(i)){t.push(c.i,i.i,u.i),Zo(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=lm(Qr(i),t),qo(i,t,e,n,s,r,2)):a===2&&cm(i,t,e,n,s,r):qo(Qr(i),t,e,n,s,r,1);break}}}function am(i){let t=i.prev,e=i,n=i.next;if(gi(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,u=n.y,f=Math.min(s,r,a),m=Math.min(o,c,u),x=Math.max(s,r,a),g=Math.max(o,c,u),w=n.next;for(;w!==t;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=g&&bo(s,o,r,c,a,u,w.x,w.y)&&gi(w.prev,w,w.next)>=0)return!1;w=w.next}return!0}function om(i,t,e,n){let s=i.prev,r=i,a=i.next;if(gi(s,r,a)>=0)return!1;let o=s.x,c=r.x,u=a.x,f=s.y,m=r.y,x=a.y,g=Math.min(o,c,u),w=Math.min(f,m,x),I=Math.max(o,c,u),v=Math.max(f,m,x),M=Uu(g,w,t,e,n),O=Uu(I,v,t,e,n),B=i.prevZ,N=i.nextZ;for(;B&&B.z>=M&&N&&N.z<=O;){if(B.x>=g&&B.x<=I&&B.y>=w&&B.y<=v&&B!==s&&B!==a&&bo(o,f,c,m,u,x,B.x,B.y)&&gi(B.prev,B,B.next)>=0||(B=B.prevZ,N.x>=g&&N.x<=I&&N.y>=w&&N.y<=v&&N!==s&&N!==a&&bo(o,f,c,m,u,x,N.x,N.y)&&gi(N.prev,N,N.next)>=0))return!1;N=N.nextZ}for(;B&&B.z>=M;){if(B.x>=g&&B.x<=I&&B.y>=w&&B.y<=v&&B!==s&&B!==a&&bo(o,f,c,m,u,x,B.x,B.y)&&gi(B.prev,B,B.next)>=0)return!1;B=B.prevZ}for(;N&&N.z<=O;){if(N.x>=g&&N.x<=I&&N.y>=w&&N.y<=v&&N!==s&&N!==a&&bo(o,f,c,m,u,x,N.x,N.y)&&gi(N.prev,N,N.next)>=0)return!1;N=N.nextZ}return!0}function lm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!qa(n,s)&&wp(n,e,e.next,s)&&Yo(n,s)&&Yo(s,n)&&(t.push(n.i,e.i,s.i),Zo(e),Zo(e.next),e=i=s),e=e.next}while(e!==i);return Qr(e)}function cm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_m(a,o)){let c=Tp(a,o);a=Qr(a,a.next),c=Qr(c,c.next),qo(a,t,e,n,s,r,0),qo(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function hm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,u=bp(i,o,c,n,!1);u===u.next&&(u.steiner=!0),s.push(xm(u))}s.sort(um);for(let r=0;r<s.length;r++)e=fm(s[r],e);return e}function um(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function fm(i,t){let e=dm(i,t);if(!e)return t;let n=Tp(e,i);return Qr(n,n.next),Qr(e,e.next)}function dm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(qa(i,e))return e;do{if(qa(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,u=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Sp(s<u?n:r,s,c,u,s<u?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);Yo(e,i)&&(m<f||m===f&&(e.x>a.x||e.x===a.x&&pm(a,e)))&&(a=e,f=m)}e=e.next}while(e!==o);return a}function pm(i,t){return gi(i.prev,i,t.prev)<0&&gi(t.next,i,i.next)<0}function mm(i,t,e,n){let s=i;do s.z===0&&(s.z=Uu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gm(s)}function gm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let u=0;u<e&&(o++,a=a.nextZ,!!a);u++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Uu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function bo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Sp(i,t,e,n,s,r,a,o)}function _m(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vm(i,t)&&(Yo(i,t)&&Yo(t,i)&&ym(i,t)&&(gi(i.prev,i,t.prev)||gi(i,t.prev,t))||qa(i,t)&&gi(i.prev,i,i.next)>0&&gi(t.prev,t,t.next)>0)}function gi(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qa(i,t){return i.x===t.x&&i.y===t.y}function wp(i,t,e,n){let s=rc(gi(i,t,e)),r=rc(gi(i,t,n)),a=rc(gi(e,n,i)),o=rc(gi(e,n,t));return!!(s!==r&&a!==o||s===0&&sc(i,e,t)||r===0&&sc(i,n,t)||a===0&&sc(e,i,n)||o===0&&sc(e,t,n))}function sc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rc(i){return i>0?1:i<0?-1:0}function vm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Yo(i,t){return gi(i.prev,i,i.next)<0?gi(i,t,i.next)>=0&&gi(i,i.prev,t)>=0:gi(i,t,i.prev)<0||gi(i,i.next,t)<0}function ym(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Tp(i,t){let e=Fu(i.i,i.x,i.y),n=Fu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wd(i,t,e,n){let s=Fu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ou=class{static triangulate(t,e,n=2){return rm(t,e,n)}},Ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Td(t),Ad(n,t);let a=t.length;e.forEach(Td);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Ad(n,e[c]);let o=Ou.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Td(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ya=class i extends Ci{constructor(t=new jr([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let u=t[o];a(u)}this.setAttribute("position",new Cn(s,3)),this.setAttribute("uv",new Cn(r,2)),this.computeVertexNormals();function a(o){let c=[],u=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,x=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,w=e.bevelSize!==void 0?e.bevelSize:g-.1,I=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,M=e.extrudePath,O=e.UVGenerator!==void 0?e.UVGenerator:bm,B,N=!1,k,A,S,U;if(M){B=M.getSpacedPoints(f),N=!0,x=!1;let qt=M.isCatmullRomCurve3?M.closed:!1;k=M.computeFrenetFrames(f,qt),A=new ct,S=new ct,U=new ct}x||(v=0,g=0,w=0,I=0);let nt=o.extractPoints(u),G=nt.shape,ot=nt.holes;!Ls.isClockWise(G)&&(G=G.reverse());for(let qt=0,ge=ot.length;qt<ge;qt++){let ce=ot[qt];Ls.isClockWise(ce)&&(ot[qt]=ce.reverse())}function it(qt){let ce=10000000000000001e-36,Ge=qt[0];for(let we=1;we<=qt.length;we++){let nn=we%qt.length,Je=qt[nn],Rn=Je.x-Ge.x,In=Je.y-Ge.y,Nn=Rn*Rn+In*In,tt=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(Ge.x),Math.abs(Ge.y)),mi=ce*tt*tt;if(Nn<=mi){qt.splice(nn,1),we--;continue}Ge=Je}}it(G),ot.forEach(it);let _t=ot.length,Tt=G;for(let qt=0;qt<_t;qt++){let ge=ot[qt];G=G.concat(ge)}function Bt(qt,ge,ce){return ge||on("ExtrudeGeometry: vec does not exist"),qt.clone().addScaledVector(ge,ce)}let bt=G.length;function $t(qt,ge,ce){let Ge,we,nn,Je=qt.x-ge.x,Rn=qt.y-ge.y,In=ce.x-qt.x,Nn=ce.y-qt.y,tt=Je*Je+Rn*Rn,mi=Je*Nn-Rn*In;if(Math.abs(mi)>Number.EPSILON){let wn=Math.sqrt(tt),We=Math.sqrt(In*In+Nn*Nn),be=ge.x-Rn/wn,ui=ge.y+Je/wn,sn=ce.x-Nn/We,fn=ce.y+In/We,z=((sn-be)*Nn-(fn-ui)*In)/(Je*Nn-Rn*In);Ge=be+Je*z-qt.x,we=ui+Rn*z-qt.y;let R=Ge*Ge+we*we;if(R<=2)return new oe(Ge,we);nn=Math.sqrt(R/2)}else{let wn=!1;Je>Number.EPSILON?In>Number.EPSILON&&(wn=!0):Je<-Number.EPSILON?In<-Number.EPSILON&&(wn=!0):Math.sign(Rn)===Math.sign(Nn)&&(wn=!0),wn?(Ge=-Rn,we=Je,nn=Math.sqrt(tt)):(Ge=Je,we=Rn,nn=Math.sqrt(tt/2))}return new oe(Ge/nn,we/nn)}let Ct=[];for(let qt=0,ge=Tt.length,ce=ge-1,Ge=qt+1;qt<ge;qt++,ce++,Ge++)ce===ge&&(ce=0),Ge===ge&&(Ge=0),Ct[qt]=$t(Tt[qt],Tt[ce],Tt[Ge]);let xt=[],ve,Pe=Ct.concat();for(let qt=0,ge=_t;qt<ge;qt++){let ce=ot[qt];ve=[];for(let Ge=0,we=ce.length,nn=we-1,Je=Ge+1;Ge<we;Ge++,nn++,Je++)nn===we&&(nn=0),Je===we&&(Je=0),ve[Ge]=$t(ce[Ge],ce[nn],ce[Je]);xt.push(ve),Pe=Pe.concat(ve)}let je;if(v===0)je=Ls.triangulateShape(Tt,ot);else{let qt=[],ge=[];for(let ce=0;ce<v;ce++){let Ge=ce/v,we=g*Math.cos(Ge*Math.PI/2),nn=w*Math.sin(Ge*Math.PI/2)+I;for(let Je=0,Rn=Tt.length;Je<Rn;Je++){let In=Bt(Tt[Je],Ct[Je],nn);Qe(In.x,In.y,-we),Ge===0&&qt.push(In)}for(let Je=0,Rn=_t;Je<Rn;Je++){let In=ot[Je];ve=xt[Je];let Nn=[];for(let tt=0,mi=In.length;tt<mi;tt++){let wn=Bt(In[tt],ve[tt],nn);Qe(wn.x,wn.y,-we),Ge===0&&Nn.push(wn)}Ge===0&&ge.push(Nn)}}je=Ls.triangulateShape(qt,ge)}let Lt=je.length,fe=w+I;for(let qt=0;qt<bt;qt++){let ge=x?Bt(G[qt],Pe[qt],fe):G[qt];N?(S.copy(k.normals[0]).multiplyScalar(ge.x),A.copy(k.binormals[0]).multiplyScalar(ge.y),U.copy(B[0]).add(S).add(A),Qe(U.x,U.y,U.z)):Qe(ge.x,ge.y,0)}for(let qt=1;qt<=f;qt++)for(let ge=0;ge<bt;ge++){let ce=x?Bt(G[ge],Pe[ge],fe):G[ge];N?(S.copy(k.normals[qt]).multiplyScalar(ce.x),A.copy(k.binormals[qt]).multiplyScalar(ce.y),U.copy(B[qt]).add(S).add(A),Qe(U.x,U.y,U.z)):Qe(ce.x,ce.y,m/f*qt)}for(let qt=v-1;qt>=0;qt--){let ge=qt/v,ce=g*Math.cos(ge*Math.PI/2),Ge=w*Math.sin(ge*Math.PI/2)+I;for(let we=0,nn=Tt.length;we<nn;we++){let Je=Bt(Tt[we],Ct[we],Ge);Qe(Je.x,Je.y,m+ce)}for(let we=0,nn=ot.length;we<nn;we++){let Je=ot[we];ve=xt[we];for(let Rn=0,In=Je.length;Rn<In;Rn++){let Nn=Bt(Je[Rn],ve[Rn],Ge);N?Qe(Nn.x,Nn.y+B[f-1].y,B[f-1].x+ce):Qe(Nn.x,Nn.y,m+ce)}}}Fe(),Ie();function Fe(){let qt=s.length/3;if(x){let ge=0,ce=bt*ge;for(let Ge=0;Ge<Lt;Ge++){let we=je[Ge];Yn(we[2]+ce,we[1]+ce,we[0]+ce)}ge=f+v*2,ce=bt*ge;for(let Ge=0;Ge<Lt;Ge++){let we=je[Ge];Yn(we[0]+ce,we[1]+ce,we[2]+ce)}}else{for(let ge=0;ge<Lt;ge++){let ce=je[ge];Yn(ce[2],ce[1],ce[0])}for(let ge=0;ge<Lt;ge++){let ce=je[ge];Yn(ce[0]+bt*f,ce[1]+bt*f,ce[2]+bt*f)}}n.addGroup(qt,s.length/3-qt,0)}function Ie(){let qt=s.length/3,ge=0;Se(Tt,ge),ge+=Tt.length;for(let ce=0,Ge=ot.length;ce<Ge;ce++){let we=ot[ce];Se(we,ge),ge+=we.length}n.addGroup(qt,s.length/3-qt,1)}function Se(qt,ge){let ce=qt.length;for(;--ce>=0;){let Ge=ce,we=ce-1;we<0&&(we=qt.length-1);for(let nn=0,Je=f+v*2;nn<Je;nn++){let Rn=bt*nn,In=bt*(nn+1),Nn=ge+Ge+Rn,tt=ge+we+Rn,mi=ge+we+In,wn=ge+Ge+In;Ve(Nn,tt,mi,wn)}}}function Qe(qt,ge,ce){c.push(qt),c.push(ge),c.push(ce)}function Yn(qt,ge,ce){Mn(qt),Mn(ge),Mn(ce);let Ge=s.length/3,we=O.generateTopUV(n,s,Ge-3,Ge-2,Ge-1);En(we[0]),En(we[1]),En(we[2])}function Ve(qt,ge,ce,Ge){Mn(qt),Mn(ge),Mn(Ge),Mn(ge),Mn(ce),Mn(Ge);let we=s.length/3,nn=O.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);En(nn[0]),En(nn[1]),En(nn[3]),En(nn[1]),En(nn[2]),En(nn[3])}function Mn(qt){s.push(c[qt*3+0]),s.push(c[qt*3+1]),s.push(c[qt*3+2])}function En(qt){r.push(qt.x),r.push(qt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nu[s.type]().fromJSON(s)),new i(n,t.options)}},bm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],u=t[s*3],f=t[s*3+1];return[new oe(r,a),new oe(o,c),new oe(u,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],u=t[n*3],f=t[n*3+1],m=t[n*3+2],x=t[s*3],g=t[s*3+1],w=t[s*3+2],I=t[r*3],v=t[r*3+1],M=t[r*3+2];return Math.abs(o-f)<Math.abs(a-u)?[new oe(a,1-c),new oe(u,1-m),new oe(x,1-w),new oe(I,1-M)]:[new oe(o,1-c),new oe(f,1-m),new oe(g,1-w),new oe(v,1-M)]}};function Sm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ta=class i extends Ci{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),u=o+1,f=c+1,m=t/o,x=e/c,g=[],w=[],I=[],v=[];for(let M=0;M<f;M++){let O=M*x-a;for(let B=0;B<u;B++){let N=B*m-r;w.push(N,-O,0),I.push(0,0,1),v.push(B/o),v.push(1-M/c)}}for(let M=0;M<c;M++)for(let O=0;O<o;O++){let B=O+u*M,N=O+u*(M+1),k=O+1+u*(M+1),A=O+1+u*M;g.push(B,N,A),g.push(N,k,A)}this.setIndex(g),this.setAttribute("position",new Cn(w,3)),this.setAttribute("normal",new Cn(I,3)),this.setAttribute("uv",new Cn(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$o=class i extends Ci{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],u=[],f=[],m=t,x=(e-t)/s,g=new ct,w=new oe;for(let I=0;I<=s;I++){for(let v=0;v<=n;v++){let M=r+v/n*a;g.x=m*Math.cos(M),g.y=m*Math.sin(M),c.push(g.x,g.y,g.z),u.push(0,0,1),w.x=(g.x/e+1)/2,w.y=(g.y/e+1)/2,f.push(w.x,w.y)}m+=x}for(let I=0;I<s;I++){let v=I*(n+1);for(let M=0;M<n;M++){let O=M+v,B=O,N=O+n+1,k=O+n+2,A=O+1;o.push(B,N,A),o.push(N,k,A)}}this.setIndex(o),this.setAttribute("position",new Cn(c,3)),this.setAttribute("normal",new Cn(u,3)),this.setAttribute("uv",new Cn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ms=class i extends Ci{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),u=0,f=[],m=new ct,x=new ct,g=[],w=[],I=[],v=[];for(let M=0;M<=n;M++){let O=[],B=M/n,N=a+B*o,k=t*Math.cos(N),A=Math.sqrt(t*t-k*k),S=0;M===0&&a===0?S=.5/e:M===n&&c===Math.PI&&(S=-.5/e);for(let U=0;U<=e;U++){let nt=U/e,G=s+nt*r;m.x=-A*Math.cos(G),m.y=k,m.z=A*Math.sin(G),w.push(m.x,m.y,m.z),x.copy(m).normalize(),I.push(x.x,x.y,x.z),v.push(nt+S,1-B),O.push(u++)}f.push(O)}for(let M=0;M<n;M++)for(let O=0;O<e;O++){let B=f[M][O+1],N=f[M][O],k=f[M+1][O],A=f[M+1][O+1];(M!==0||a>0)&&g.push(B,N,A),(M!==n-1||c<Math.PI)&&g.push(N,k,A)}this.setIndex(g),this.setAttribute("position",new Cn(w,3)),this.setAttribute("normal",new Cn(I,3)),this.setAttribute("uv",new Cn(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function oa(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ed(s))s.isRenderTargetTexture?(pn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ed(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Xi(i){let t={};for(let e=0;e<i.length;e++){let n=oa(i[e]);for(let s in n)t[s]=n[s]}return t}function Ed(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Bn.workingColorSpace}var Ap={clone:oa,merge:Xi},Tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bs=class extends Zs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tm,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oa(t.uniforms),this.uniformsGroups=wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Sn().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v4":this.uniforms[n].value=new jn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _n().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Dc=class extends bs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pr=class extends Zs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Sn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Sn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var yi=class extends Zs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Sn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Sn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=Zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nc=class extends Zs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uc=class extends Zs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function La(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ac(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fc=class extends Er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lu:r=t,o=2*e-n;break;case Du:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lu:a=t,c=2*n-e;break;case Du:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-o),this._weightNext=u/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,u=c-o,f=this._offsetPrev,m=this._offsetNext,x=this._weightPrev,g=this._weightNext,w=(n-e)/(s-e),I=w*w,v=I*w,M=-x*v+2*x*I-x*w,O=(1+x)*v+(-1.5-2*x)*I+(-.5+x)*w+1,B=(-1-g)*v+(1.5+g)*I+.5*w,N=g*v-g*I;for(let k=0;k!==o;++k)r[k]=M*a[f+k]+O*a[u+k]+B*a[c+k]+N*a[m+k];return r}},Oc=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,u=c-o,f=(n-e)/(s-e),m=1-f;for(let x=0;x!==o;++x)r[x]=a[u+x]*m+a[c+x]*f;return r}},Bc=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zc=class extends Er{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,u=c-o,f=this.inTangents,m=this.outTangents;if(!f||!m){let w=(n-e)/(s-e),I=1-w;for(let v=0;v!==o;++v)r[v]=a[u+v]*I+a[c+v]*w;return r}let x=o*2,g=t-1;for(let w=0;w!==o;++w){let I=a[u+w],v=a[c+w],M=g*x+w*2,O=m[M],B=m[M+1],N=t*x+w*2,k=f[N],A=f[N+1],S=Rm(n,e,O,k,s);r[w]=Ep(S,I,B,A,v)}return r}};function Ep(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Em(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ep(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Em(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var cs=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=La(e,this.TimeBufferType),this.values=La(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:La(t.times,Array),values:La(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ac(t.settings)&&(n.settings={inTangents:La(t.settings.inTangents,Array),outTangents:La(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case To:e=this.InterpolantFactoryMethodDiscrete;break;case yc:e=this.InterpolantFactoryMethodLinear;break;case hc:e=this.InterpolantFactoryMethodSmooth;break;case Pu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pn("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return hc;case this.InterpolantFactoryMethodBezier:return Pu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ac(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ac(this.settings)&&(Cd(this.settings.inTangents,t),Cd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(on("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(on("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){on("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){on("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&P0(s))for(let o=0,c=s.length;o!==c;++o){let u=s[o];if(isNaN(u)){on("KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,u=t[o],f=t[o+1];if(u!==f&&(o!==1||u!==t[0]))if(s)c=!0;else{let m=o*n,x=m-n,g=m+n;for(let w=0;w!==n;++w){let I=e[m+w];if(I!==e[x+w]||I!==e[g+w]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let m=o*n,x=a*n;for(let g=0;g!==n;++g)e[x+g]=e[m+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,u=0;u!==n;++u)e[c+u]=e[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ac(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}cs.prototype.ValueTypeName="";cs.prototype.TimeBufferType=Float32Array;cs.prototype.ValueBufferType=Float32Array;cs.prototype.DefaultInterpolation=yc;var Rr=class extends cs{constructor(t,e,n){super(t,e,n)}};Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=To;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}};kc.prototype.ValueTypeName="color";var Gc=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}};Gc.prototype.ValueTypeName="number";var Vc=class extends Er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),u=t*o;for(let f=u+o;u!==f;u+=4)Ri.slerpFlat(r,0,a,u-o,a,u,c);return r}},Jo=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends cs{constructor(t,e,n){super(t,e,n)}};Cr.prototype.ValueTypeName="string";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=To;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}};Hc.prototype.ValueTypeName="vector";var Wc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,m){return u.push(f,m),this},this.removeHandler=function(f){let m=u.indexOf(f);return m!==-1&&u.splice(m,2),this},this.getHandler=function(f){for(let m=0,x=u.length;m<x;m+=2){let g=u[m],w=u[m+1];if(g.global&&(g.lastIndex=0),g.test(f))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rp=new Wc,Xc=class{constructor(t){this.manager=t!==void 0?t:Rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends ji{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Sn(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},jo=class extends Ko{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ji.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Sn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cu=new _n,Pd=new ct,Id=new ct,qc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=ts,this.map=null,this.mapPass=null,this.matrix=new _n,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new jn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pd),Id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Oa||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),e.multiply(Cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oc=new ct,lc=new Ri,Hs=new ct,Qo=class extends ji{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _n,this.projectionMatrix=new _n,this.projectionMatrixInverse=new _n,this.coordinateSystem=_s,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oc,lc,Hs),Hs.x===1&&Hs.y===1&&Hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,lc,Hs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(oc,lc,Hs),Hs.x===1&&Hs.y===1&&Hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,lc,Hs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Tr=new ct,Ld=new oe,Dd=new oe,Ji=class extends Qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mc*2*Math.atan(Math.tan(nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tr.x,Tr.y).multiplyScalar(-t/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-t/Tr.z)}getViewSize(t,e){return this.getViewBounds(t,Ld,Dd),e.subVectors(Dd,Ld)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/u,s*=a.width/c,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tl=class extends Qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bu=class extends qc{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},el=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ji.DEFAULT_UP),this.updateMatrix(),this.target=new ji,this.shadow=new Bu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Da=-90,Na=1,Za=class extends ji{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ji(Da,Na,t,e);s.layers=this.layers,this.add(s);let r=new Ji(Da,Na,t,e);r.layers=this.layers,this.add(r);let a=new Ji(Da,Na,t,e);a.layers=this.layers,this.add(a);let o=new Ji(Da,Na,t,e);o.layers=this.layers,this.add(o);let c=new Ji(Da,Na,t,e);c.layers=this.layers,this.add(c);let u=new Ji(Da,Na,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let u of e)this.remove(u);if(t===_s)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,u,f]=this.children,m=t.getRenderTarget(),x=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),w=t.xr.enabled;t.xr.enabled=!1;let I=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=I,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,x,g),t.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},Yc=class extends Ji{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xf="\\[\\]\\.:\\/",Cm=new RegExp("["+xf+"]","g"),_f="[^"+xf+"]",Pm="[^"+xf.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",_f),Lm=/(WCOD+)?/.source.replace("WCOD",Pm),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_f),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_f),Um=new RegExp("^"+Im+Lm+Dm+Nm+"$"),Fm=["material","materials","bones","map"],cc=["__proto__","constructor","prototype"],zu=class{constructor(t,e,n){let s=n||ci.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ci=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(t){let e=Um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pn("PropertyBinding: No target node found for track: "+this.path+".");return}if(cc.includes(n)||cc.includes(e.objectIndex)||cc.includes(s)||cc.includes(r)){on("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){on("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){on("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){on("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){on("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){on("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){on("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){on("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;on("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){on("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){on("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){on("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ci.Composite=zu;ci.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ci.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ci.prototype.GetterByBindingType=[ci.prototype._getValue_direct,ci.prototype._getValue_array,ci.prototype._getValue_arrayElement,ci.prototype._getValue_toArray];ci.prototype.SetterByBindingTypeAndVersioning=[[ci.prototype._setValue_direct,ci.prototype._setValue_direct_setNeedsUpdate,ci.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_array,ci.prototype._setValue_array_setNeedsUpdate,ci.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_arrayElement,ci.prototype._setValue_arrayElement_setNeedsUpdate,ci.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_fromArray,ci.prototype._setValue_fromArray_setNeedsUpdate,ci.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fv=new Float32Array(1);var Nd=new _n,ea=class{constructor(t,e,n=0,s=1/0){this.ray=new Fo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):on("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nd),this}intersectObject(t,e=!0,n=[]){return ku(t,this,n,e),n.sort(Ud),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ku(t[s],this,n,e);return n.sort(Ud),n}};function Ud(i,t){return i.distance-t.distance}function ku(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ku(r[a],t,e,!0)}}var Gu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function vf(i,t,e,n){let s=Om(n);switch(e){case of:return i*t;case Qc:return i*t/s.components*s.byteLength;case th:return i*t/s.components*s.byteLength;case Lr:return i*t*2/s.components*s.byteLength;case eh:return i*t*2/s.components*s.byteLength;case lf:return i*t*3/s.components*s.byteLength;case Us:return i*t*4/s.components*s.byteLength;case nh:return i*t*4/s.components*s.byteLength;case rl:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sh:case ah:return Math.max(i,16)*Math.max(t,8)/4;case ih:case rh:return Math.max(i,8)*Math.max(t,8)/2;case oh:case lh:case hh:case uh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ch:case cl:case fh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _h:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Eh:case Rh:case Ch:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ph:case Ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hl:case Lh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Om(i){switch(i){case ts:case nf:return{byteLength:1,components:1};case Ka:case sf:case Ns:return{byteLength:2,components:1};case Kc:case jc:return{byteLength:2,components:4};case Ds:case Jc:case hs:return{byteLength:4,components:1};case rf:case af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zm(i){let t=new WeakMap;function e(c,u){let f=c.array,m=c.usage,x=f.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,f,m),c.onUploadCallback();let w;if(f instanceof Float32Array)w=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)w=i.HALF_FLOAT;else if(f instanceof Uint16Array)w=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)w=i.SHORT;else if(f instanceof Uint32Array)w=i.UNSIGNED_INT;else if(f instanceof Int32Array)w=i.INT;else if(f instanceof Int8Array)w=i.BYTE;else if(f instanceof Uint8Array)w=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)w=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:w,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:x}}function n(c,u,f){let m=u.array,x=u.updateRanges;if(i.bindBuffer(f,c),x.length===0)i.bufferSubData(f,0,m);else{x.sort(s);let g=0;for(let w=1;w<x.length;w++){let I=x[g],v=x[w];v.start<=I.start+I.count+1?I.count=Math.max(I.count,v.start+v.count-I.start):(++g,x[g]=v)}x.length=g+1;for(let w=0,I=x.length;w<I;w++){let v=x[w];i.bufferSubData(f,v.start*m.BYTES_PER_ELEMENT,m,v.start,v.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(c,u){return c.start-u.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function o(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,u),f.version=c.version}}return{get:r,remove:a,update:o}}var km=`#ifdef USE_ALPHAHASH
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
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`#ifdef USE_MORPHTARGETS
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
#endif`,nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wx=`float getShadowMask() {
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform float backgroundBlurriness;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`#include <common>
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
}`,qx=`#if DEPTH_PACKING == 3200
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#define LAMBERT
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define MATCAP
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
}`,s1=`#define MATCAP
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
}`,r1=`#define NORMAL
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
}`,a1=`#define NORMAL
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
}`,o1=`#define PHONG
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
}`,l1=`#define PHONG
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
}`,c1=`#define STANDARD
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
}`,h1=`#define STANDARD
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
}`,u1=`#define TOON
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
}`,f1=`#define TOON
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
}`,d1=`uniform float size;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 color;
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
}`,x1=`uniform float rotation;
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
}`,_1=`uniform vec3 diffuse;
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
}`,Pn={alphahash_fragment:km,alphahash_pars_fragment:Gm,alphamap_fragment:Vm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:$m,begin_vertex:Jm,beginnormal_vertex:Km,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:tg,clipping_planes_fragment:eg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:ag,color_pars_vertex:og,color_vertex:lg,common:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:ug,displacementmap_vertex:fg,emissivemap_fragment:dg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:xg,envmap_common_pars_fragment:_g,envmap_pars_fragment:vg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Ig,envmap_vertex:Mg,fog_vertex:bg,fog_pars_vertex:Sg,fog_fragment:wg,fog_pars_fragment:Tg,gradientmap_pars_fragment:Ag,lightmap_pars_fragment:Eg,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Pg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Ug,lights_physical_fragment:Fg,lights_physical_pars_fragment:Og,lights_fragment_begin:Bg,lights_fragment_maps:zg,lights_fragment_end:kg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:Yg,map_particle_fragment:Zg,map_particle_pars_fragment:$g,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:jg,morphcolor_vertex:Qg,morphnormal_vertex:tx,morphtarget_pars_vertex:ex,morphtarget_vertex:nx,normal_fragment_begin:ix,normal_fragment_maps:sx,normal_pars_fragment:rx,normal_pars_vertex:ax,normal_vertex:ox,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:cx,clearcoat_normal_fragment_maps:hx,clearcoat_pars_fragment:ux,iridescence_pars_fragment:fx,opaque_fragment:dx,packing:px,premultiplied_alpha_fragment:mx,project_vertex:gx,dithering_fragment:xx,dithering_pars_fragment:_x,roughnessmap_fragment:vx,roughnessmap_pars_fragment:yx,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:bx,shadowmap_vertex:Sx,shadowmask_pars_fragment:wx,skinbase_vertex:Tx,skinning_pars_vertex:Ax,skinning_vertex:Ex,skinnormal_vertex:Rx,specularmap_fragment:Cx,specularmap_pars_fragment:Px,tonemapping_fragment:Ix,tonemapping_pars_fragment:Lx,transmission_fragment:Dx,transmission_pars_fragment:Nx,uv_pars_fragment:Ux,uv_pars_vertex:Fx,uv_vertex:Ox,worldpos_vertex:Bx,background_vert:zx,background_frag:kx,backgroundCube_vert:Gx,backgroundCube_frag:Vx,cube_vert:Hx,cube_frag:Wx,depth_vert:Xx,depth_frag:qx,distance_vert:Yx,distance_frag:Zx,equirect_vert:$x,equirect_frag:Jx,linedashed_vert:Kx,linedashed_frag:jx,meshbasic_vert:Qx,meshbasic_frag:t1,meshlambert_vert:e1,meshlambert_frag:n1,meshmatcap_vert:i1,meshmatcap_frag:s1,meshnormal_vert:r1,meshnormal_frag:a1,meshphong_vert:o1,meshphong_frag:l1,meshphysical_vert:c1,meshphysical_frag:h1,meshtoon_vert:u1,meshtoon_frag:f1,points_vert:d1,points_frag:p1,shadow_vert:m1,shadow_frag:g1,sprite_vert:x1,sprite_frag:_1},pl=class extends as{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $s(5,5,5),r=new bs({name:"CubemapFromEquirect",uniforms:oa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ki,blending:ia});r.uniforms.tEquirect.value=e;let a=new ri(s,r),o=e.minFilter;return e.minFilter===ra&&(e.minFilter=Bi),new Za(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Oh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Za(1,10,null),this._boxMesh=new ri(new $s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mr||t.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bh(i,t,e){return new pl(i,{minFilter:ra,generateMipmaps:t,type:Ns,colorSpace:Ao,depthBuffer:e})}function to(i,t,e){return new bs({name:i,uniforms:t,vertexShader:Pn.cube_vert,fragmentShader:e,side:ki,blending:ia,depthTest:!1,depthWrite:!1})}function Cp(i){return to(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pp(i){return to(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var v1=256,Ip=256,y1=512,bf=class{constructor(t){this._cubeMapGenerator=new Oh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Dh(6/r),16),v1),o=Math.min(2*a,Ip),c=2/o,u=2/a,f=Math.max(Math.sqrt(Math.max(r*r-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bh(a,!1,!1),n.texture.minFilter=Bi);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=M1());let x=this._blurMaterial.uniforms;return x.envMap.value=m.texture,x.falloff.value=-.5/(f*f),x.level.value=Math.log2(m.width/o),x.sourceSize.value=o,x.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mr||t.mapping===Ir?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dh(s),Ip),y1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function M1(){return to("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new Sn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vn}},envmap:{envMap:{value:null},envMapRotation:{value:new vn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vn},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Sn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Sn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0},uvTransform:{value:new vn}},sprite:{diffuse:{value:new Sn(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}}},tr={basic:{uniforms:Xi([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:Pn.meshbasic_vert,fragmentShader:Pn.meshbasic_frag},lambert:{uniforms:Xi([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Sn(0)},envMapIntensity:{value:1}}]),vertexShader:Pn.meshlambert_vert,fragmentShader:Pn.meshlambert_frag},phong:{uniforms:Xi([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Sn(0)},specular:{value:new Sn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pn.meshphong_vert,fragmentShader:Pn.meshphong_frag},standard:{uniforms:Xi([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Sn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pn.meshphysical_vert,fragmentShader:Pn.meshphysical_frag},toon:{uniforms:Xi([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Sn(0)}}]),vertexShader:Pn.meshtoon_vert,fragmentShader:Pn.meshtoon_frag},matcap:{uniforms:Xi([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:Pn.meshmatcap_vert,fragmentShader:Pn.meshmatcap_frag},points:{uniforms:Xi([Oe.points,Oe.fog]),vertexShader:Pn.points_vert,fragmentShader:Pn.points_frag},dashed:{uniforms:Xi([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pn.linedashed_vert,fragmentShader:Pn.linedashed_frag},depth:{uniforms:Xi([Oe.common,Oe.displacementmap]),vertexShader:Pn.depth_vert,fragmentShader:Pn.depth_frag},normal:{uniforms:Xi([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:Pn.meshnormal_vert,fragmentShader:Pn.meshnormal_frag},sprite:{uniforms:Xi([Oe.sprite,Oe.fog]),vertexShader:Pn.sprite_vert,fragmentShader:Pn.sprite_frag},background:{uniforms:{uvTransform:{value:new vn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pn.background_vert,fragmentShader:Pn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vn}},vertexShader:Pn.backgroundCube_vert,fragmentShader:Pn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pn.cube_vert,fragmentShader:Pn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pn.equirect_vert,fragmentShader:Pn.equirect_frag},distance:{uniforms:Xi([Oe.common,Oe.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pn.distance_vert,fragmentShader:Pn.distance_frag},shadow:{uniforms:Xi([Oe.lights,Oe.fog,{color:{value:new Sn(0)},opacity:{value:1}}]),vertexShader:Pn.shadow_vert,fragmentShader:Pn.shadow_frag}};tr.physical={uniforms:Xi([tr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vn},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vn},sheen:{value:0},sheenColor:{value:new Sn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vn},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vn},attenuationDistance:{value:0},attenuationColor:{value:new Sn(0)},specularColor:{value:new Sn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vn},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vn}}]),vertexShader:Pn.meshphysical_vert,fragmentShader:Pn.meshphysical_frag};var Uh={r:0,b:0,g:0},b1=new _n,Kp=new vn;Kp.set(-1,0,0,0,1,0,0,0,1);function S1(i,t,e,n,s,r){let a=new Sn(0),o=s===!0?0:1,c,u,f=null,m=0,x=null,g=new WeakMap,w=null;function I(k){let A=k.isScene===!0?k.background:null;if(A&&A.isTexture){let S=A.mapping;(S===mr||S===Ir||S===il||S===sl)&&k.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=v(k):A=t.get(A)}return A}function v(k){let A=k.background,S=g.get(k);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},g.set(k,S));let U=k.backgroundBlurriness;if(S.texture!==A||S.version!==A.pmremVersion||S.blurriness!==U){let nt=A.image;if(!(nt&&(A.isCubeTexture===!0?nt.length===6&&nt.includes(void 0)===!1:nt.height>0)))return null;w===null&&(w=new bf(i)),S.renderTarget=w.fromTexture(A,U,S.renderTarget),S.texture!==A&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),A.addEventListener("dispose",S.onTextureDispose),S.texture=A),S.version=A.pmremVersion,S.blurriness=U}return S.renderTarget.texture}function M(k){let A=!1,S=I(k);S===null?B(a,o):S&&S.isColor&&(B(S,1),A=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?e.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function O(k,A){let S=I(A);S&&S.isCubeTexture?(u===void 0&&(u=new ri(new $s(1,1,1),new bs({name:"BackgroundCubeMaterial",uniforms:oa(tr.backgroundCube.uniforms),vertexShader:tr.backgroundCube.vertexShader,fragmentShader:tr.backgroundCube.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,nt,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(b1.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Kp),u.material.toneMapped=Bn.getTransfer(S.colorSpace)!==qn,(f!==S||m!==S.version||x!==i.toneMapping)&&(u.material.needsUpdate=!0,f=S,m=S.version,x=i.toneMapping),u.layers.enableAll(),k.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ri(new ta(2,2),new bs({name:"BackgroundMaterial",uniforms:oa(tr.background.uniforms),vertexShader:tr.background.vertexShader,fragmentShader:tr.background.fragmentShader,side:Pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Bn.getTransfer(S.colorSpace)!==qn,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||m!==S.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,f=S,m=S.version,x=i.toneMapping),c.layers.enableAll(),k.unshift(c,c.geometry,c.material,0,0,null))}function B(k,A){k.getRGB(Uh,gf(i)),e.buffers.color.setClear(Uh.r,Uh.g,Uh.b,A,r)}function N(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return a},setClearColor:function(k,A=1){a.set(k),o=A,B(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(k){o=k,B(a,o)},render:M,addToRenderList:O,dispose:N}}function w1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=x(null),r=s,a=!1;function o(ot,dt,it,_t,Tt){let Bt=!1,bt=m(ot,_t,it,dt);r!==bt&&(r=bt,u(r.object)),Bt=g(ot,_t,it,Tt),Bt&&w(ot,_t,it,Tt),Tt!==null&&t.update(Tt,i.ELEMENT_ARRAY_BUFFER),(Bt||a)&&(a=!1,N(ot,dt,it,_t),Tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Tt).buffer))}function c(){return i.createVertexArray()}function u(ot){return i.bindVertexArray(ot)}function f(ot){return i.deleteVertexArray(ot)}function m(ot,dt,it,_t){let Tt=_t.wireframe===!0,Bt=n[dt.id];Bt===void 0&&(Bt={},n[dt.id]=Bt);let bt=ot.isInstancedMesh===!0?ot.id:0,$t=Bt[bt];$t===void 0&&($t={},Bt[bt]=$t);let Ct=$t[it.id];Ct===void 0&&(Ct={},$t[it.id]=Ct);let xt=Ct[Tt];return xt===void 0&&(xt=x(c()),Ct[Tt]=xt),xt}function x(ot){let dt=[],it=[],_t=[];for(let Tt=0;Tt<e;Tt++)dt[Tt]=0,it[Tt]=0,_t[Tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:dt,enabledAttributes:it,attributeDivisors:_t,object:ot,attributes:{},index:null}}function g(ot,dt,it,_t){let Tt=r.attributes,Bt=dt.attributes,bt=0,$t=it.getAttributes();for(let Ct in $t)if($t[Ct].location>=0){let ve=Tt[Ct],Pe=Bt[Ct];if(Pe===void 0&&(Ct==="instanceMatrix"&&ot.instanceMatrix&&(Pe=ot.instanceMatrix),Ct==="instanceColor"&&ot.instanceColor&&(Pe=ot.instanceColor)),ve===void 0||ve.attribute!==Pe||Pe&&ve.data!==Pe.data)return!0;bt++}return r.attributesNum!==bt||r.index!==_t}function w(ot,dt,it,_t){let Tt={},Bt=dt.attributes,bt=0,$t=it.getAttributes();for(let Ct in $t)if($t[Ct].location>=0){let ve=Bt[Ct];ve===void 0&&(Ct==="instanceMatrix"&&ot.instanceMatrix&&(ve=ot.instanceMatrix),Ct==="instanceColor"&&ot.instanceColor&&(ve=ot.instanceColor));let Pe={};Pe.attribute=ve,ve&&ve.data&&(Pe.data=ve.data),Tt[Ct]=Pe,bt++}r.attributes=Tt,r.attributesNum=bt,r.index=_t}function I(){let ot=r.newAttributes;for(let dt=0,it=ot.length;dt<it;dt++)ot[dt]=0}function v(ot){M(ot,0)}function M(ot,dt){let it=r.newAttributes,_t=r.enabledAttributes,Tt=r.attributeDivisors;it[ot]=1,_t[ot]===0&&(i.enableVertexAttribArray(ot),_t[ot]=1),Tt[ot]!==dt&&(i.vertexAttribDivisor(ot,dt),Tt[ot]=dt)}function O(){let ot=r.newAttributes,dt=r.enabledAttributes;for(let it=0,_t=dt.length;it<_t;it++)dt[it]!==ot[it]&&(i.disableVertexAttribArray(it),dt[it]=0)}function B(ot,dt,it,_t,Tt,Bt,bt){bt===!0?i.vertexAttribIPointer(ot,dt,it,Tt,Bt):i.vertexAttribPointer(ot,dt,it,_t,Tt,Bt)}function N(ot,dt,it,_t){I();let Tt=_t.attributes,Bt=it.getAttributes(),bt=dt.defaultAttributeValues;for(let $t in Bt){let Ct=Bt[$t];if(Ct.location>=0){let xt=Tt[$t];if(xt===void 0&&($t==="instanceMatrix"&&ot.instanceMatrix&&(xt=ot.instanceMatrix),$t==="instanceColor"&&ot.instanceColor&&(xt=ot.instanceColor)),xt!==void 0){let ve=xt.normalized,Pe=xt.itemSize,je=t.get(xt);if(je===void 0)continue;let Lt=je.buffer,fe=je.type,Fe=je.bytesPerElement,Ie=fe===i.INT||fe===i.UNSIGNED_INT||xt.gpuType===Jc;if(xt.isInterleavedBufferAttribute){let Se=xt.data,Qe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Yn=xt.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ve=0;Ve<Ct.locationSize;Ve++)M(Ct.location+Ve,Se.meshPerAttribute);ot.isInstancedMesh!==!0&&_t._maxInstanceCount===void 0&&(_t._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ve=0;Ve<Ct.locationSize;Ve++)v(Ct.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let Ve=0;Ve<Ct.locationSize;Ve++)B(Ct.location+Ve,Pe/Ct.locationSize,fe,ve,Qe*Fe,(Yn+Pe/Ct.locationSize*Ve)*Fe,Ie)}else{if(xt.isInstancedBufferAttribute){for(let Se=0;Se<Ct.locationSize;Se++)M(Ct.location+Se,xt.meshPerAttribute);ot.isInstancedMesh!==!0&&_t._maxInstanceCount===void 0&&(_t._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Se=0;Se<Ct.locationSize;Se++)v(Ct.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let Se=0;Se<Ct.locationSize;Se++)B(Ct.location+Se,Pe/Ct.locationSize,fe,ve,Pe*Fe,Pe/Ct.locationSize*Se*Fe,Ie)}}else if(bt!==void 0){let ve=bt[$t];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(Ct.location,ve);break;case 3:i.vertexAttrib3fv(Ct.location,ve);break;case 4:i.vertexAttrib4fv(Ct.location,ve);break;default:i.vertexAttrib1fv(Ct.location,ve)}}}}O()}function k(){nt();for(let ot in n){let dt=n[ot];for(let it in dt){let _t=dt[it];for(let Tt in _t){let Bt=_t[Tt];for(let bt in Bt)f(Bt[bt].object),delete Bt[bt];delete _t[Tt]}}delete n[ot]}}function A(ot){if(n[ot.id]===void 0)return;let dt=n[ot.id];for(let it in dt){let _t=dt[it];for(let Tt in _t){let Bt=_t[Tt];for(let bt in Bt)f(Bt[bt].object),delete Bt[bt];delete _t[Tt]}}delete n[ot.id]}function S(ot){for(let dt in n){let it=n[dt];for(let _t in it){let Tt=it[_t];if(Tt[ot.id]===void 0)continue;let Bt=Tt[ot.id];for(let bt in Bt)f(Bt[bt].object),delete Bt[bt];delete Tt[ot.id]}}}function U(ot){for(let dt in n){let it=n[dt],_t=ot.isInstancedMesh===!0?ot.id:0,Tt=it[_t];if(Tt!==void 0){for(let Bt in Tt){let bt=Tt[Bt];for(let $t in bt)f(bt[$t].object),delete bt[$t];delete Tt[Bt]}delete it[_t],Object.keys(it).length===0&&delete n[dt]}}}function nt(){G(),a=!0,r!==s&&(r=s,u(r.object))}function G(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:nt,resetDefaultState:G,dispose:k,releaseStatesOfGeometry:A,releaseStatesOfObject:U,releaseStatesOfProgram:S,initAttributes:I,enableAttribute:v,disableUnusedAttributes:O}}function T1(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function A1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Us&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let U=S===Ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ts&&S!==hs&&!U&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=c(u);f!==u&&(pn("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&pn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&pn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),M=i.getParameter(i.MAX_VERTEX_ATTRIBS),O=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),N=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:x,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:w,maxTextureSize:I,maxCubemapSize:v,maxAttributes:M,maxVertexUniforms:O,maxVaryings:B,maxFragmentUniforms:N,maxSamples:k,samples:A}}function E1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new rs,o=new vn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){let g=m.length!==0||x||n!==0||s;return s=x,n=m.length,g},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,x){e=f(m,x,0)},this.setState=function(m,x,g){let w=m.clippingPlanes,I=m.clipIntersection,v=m.clipShadows,M=i.get(m);if(!s||w===null||w.length===0||r&&!v)r?f(null):u();else{let O=r?0:n,B=O*4,N=M.clippingState||null;c.value=N,N=f(w,x,B,g);for(let k=0;k!==B;++k)N[k]=e[k];M.clippingState=N,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=O}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,x,g,w){let I=m!==null?m.length:0,v=null;if(I!==0){if(v=c.value,w!==!0||v===null){let M=g+I*4,O=x.matrixWorldInverse;o.getNormalMatrix(O),(v===null||v.length<M)&&(v=new Float32Array(M));for(let B=0,N=g;B!==I;++B,N+=4)a.copy(m[B]).applyMatrix4(O,o),a.normal.toArray(v,N),v[N+3]=a.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=I,t.numIntersection=0,v}}var Lp=256,R1=3,C1=20,jp=256,Qp=16,P1=3,I1=new ct,L1=new Sn,Qa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=I1}=r,c=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,x=c.autoClearColor,g=c.autoClearDepth,w=c.autoClearStencil,I=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,I===null&&(t.background=c.getClearColor(L1));let v=new Za(n,s,f);return v.position.copy(o),v.update(c,t),c.autoClear=m,c.autoClearColor=x,c.autoClearDepth=g,c.autoClearStencil=w,t.background=I,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lp,Dh(t))}_fromTexture(t,e){t.mapping===mr||t.mapping===Ir?this._setSize(t.image.length===0?Lp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bh(t,!1,!1),n=Math.log2(t)-R1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=D1(),this._integrationMaterial=N1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-P1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(jp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=U1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function D1(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function N1(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qp}},`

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
	`)}function U1(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C1}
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
	`)}function F1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(x,g=!1){return x==null?null:g?a(x):r(x)}function r(x){if(x&&x.isTexture){let g=x.mapping;if(g===il||g===sl)if(t.has(x)){let w=t.get(x).texture;return o(w,x.mapping)}else{let w=x.image;if(w&&w.height>0){let I=new pl(w.height);return I.fromEquirectangularTexture(i,x),t.set(x,I),x.addEventListener("dispose",u),o(I.texture,x.mapping)}else return null}}return x}function a(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let g=x.mapping,w=g===il||g===sl,I=g===mr||g===Ir;if(w||I){let v=e.get(x),M=v!==void 0?v.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==M)return n===null&&(n=new Qa(i)),v=w?n.fromEquirectangular(x,v):n.fromCubemap(x,v),v.texture.pmremVersion=x.pmremVersion,e.set(x,v),v.texture;if(v!==void 0)return v.texture;{let O=x.image;return w&&O&&O.height>0||I&&O&&c(O)?(n===null&&(n=new Qa(i)),v=w?n.fromEquirectangular(x):n.fromCubemap(x),v.texture.pmremVersion=x.pmremVersion,e.set(x,v),x.addEventListener("dispose",f),v.texture):null}}}return x}function o(x,g){return g===il?x.mapping=mr:g===sl&&(x.mapping=Ir),x}function c(x){let g=0,w=6;for(let I=0;I<w;I++)x[I]!==void 0&&g++;return g===w}function u(x){let g=x.target;g.removeEventListener("dispose",u);let w=t.get(g);w!==void 0&&(t.delete(g),w.dispose())}function f(x){let g=x.target;g.removeEventListener("dispose",f);let w=e.get(g);w!==void 0&&(e.delete(g),w.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function O1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ws("WebGLRenderer: "+n+" extension not supported."),s}}}function B1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(w=>delete s[w]);function o(w){c(w.target)}function c(w){w.index!==null&&t.remove(w.index);for(let v in w.attributes)t.remove(w.attributes[v]);w.removeEventListener("dispose",o),delete s[w.id],a.unregister(w);let I=r.get(w);I&&(t.remove(I),r.delete(w)),n.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,e.memory.geometries--}function u(w,I){return s[I.id]!==void 0||(I.addEventListener("dispose",o),s[I.id]=new WeakRef(I),a.register(I,I.id,I),e.memory.geometries++),I}function f(w){let I=w.attributes;for(let v in I)t.update(I[v],i.ARRAY_BUFFER)}function m(w){let I=w.index,v=w.attributes.position,M=0;if(v===void 0)return;let O=I!==null?I.count:v.count-1,B=v.count>=65535?Do:Lo,N=new B(Math.ceil(O/3)*6,1),k=N.array;if(I!==null){let S=I.array;M=I.version;for(let U=0,nt=0;U<O;U+=3){let G=S[U+0],ot=S[U+1],dt=S[U+2];k[nt++]=G,k[nt++]=ot,k[nt++]=ot,k[nt++]=dt,k[nt++]=dt,k[nt++]=G}}else{M=v.version;for(let S=0,U=0;S<O;S+=3){let nt=S+0,G=S+1,ot=S+2;k[U++]=nt,k[U++]=G,k[U++]=G,k[U++]=ot,k[U++]=ot,k[U++]=nt}}N.version=M;let A=r.get(w);A&&t.remove(A),r.set(w,N)}function x(w){let I=r.get(w);if(I){let v=w.index;v!==null&&I.version<v.version&&m(w)}else m(w);return r.get(w)}function g(){for(let w in s){let I=s[w].deref();I!==void 0&&c(I)}}return{get:u,update:f,getWireframeAttribute:x,dispose:g}}function z1(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,x){i.drawElements(n,x,r,m*a),e.update(x,n,1)}function u(m,x,g){g!==0&&(i.drawElementsInstanced(n,x,r,m*a,g),e.update(x,n,g))}function f(m,x,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,m,0,g);let I=0;for(let v=0;v<g;v++)I+=x[v];e.update(I,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function k1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:on("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function G1(i,t,e){let n=new WeakMap,s=new jn;function r(a,o,c){let u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0,x=n.get(o);if(x===void 0||x.count!==m){let nt=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",nt)};x!==void 0&&x.texture.dispose();let g=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,I=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],O=o.morphAttributes.color||[],B=0;g===!0&&(B=1),w===!0&&(B=2),I===!0&&(B=3);let N=o.attributes.position.count*B,k=1;N>t.maxTextureSize&&(k=Math.ceil(N/t.maxTextureSize),N=t.maxTextureSize);let A=new Float32Array(N*k*4*m),S=new Po(A,N,k,m);S.type=hs,S.needsUpdate=!0;let U=B*4;for(let G=0;G<m;G++){let ot=v[G],dt=M[G],it=O[G],_t=N*k*4*G;for(let Tt=0;Tt<ot.count;Tt++){let Bt=Tt*U;g===!0&&(s.fromBufferAttribute(ot,Tt),A[_t+Bt+0]=s.x,A[_t+Bt+1]=s.y,A[_t+Bt+2]=s.z,A[_t+Bt+3]=0),w===!0&&(s.fromBufferAttribute(dt,Tt),A[_t+Bt+4]=s.x,A[_t+Bt+5]=s.y,A[_t+Bt+6]=s.z,A[_t+Bt+7]=0),I===!0&&(s.fromBufferAttribute(it,Tt),A[_t+Bt+8]=s.x,A[_t+Bt+9]=s.y,A[_t+Bt+10]=s.z,A[_t+Bt+11]=it.itemSize===4?s.w:1)}}x={count:m,texture:S,size:new oe(N,k)},n.set(o,x),o.addEventListener("dispose",nt)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let I=0;I<u.length;I++)g+=u[I];let w=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",w),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:r}}function V1(i,t,e,n,s){let r=new WeakMap;function a(u){let f=s.render.frame,m=u.geometry,x=t.get(u,m);if(r.get(x)!==f&&(t.update(x),r.set(x,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let g=u.skeleton;r.get(g)!==f&&(g.update(),r.set(g,f))}return x}function o(){r=new WeakMap}function c(u){let f=u.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var H1={[Zu]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[nl]:"ACES_FILMIC_TONE_MAPPING",[ju]:"AGX_TONE_MAPPING",[Qu]:"NEUTRAL_TONE_MAPPING",[Ku]:"CUSTOM_TONE_MAPPING"};function W1(i,t,e,n,s,r){let a=new as(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,u=null,f=new Ci;f.setAttribute("position",new Cn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Cn([0,2,0,0,2,0],2));let m=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new ri(f,m),g=new tl(-1,1,1,-1,0,1),w=null,I=null,v=!1,M,O=null,B=[],N=!1,k=performance.now();this.setSize=function(A,S){a.setSize(A,S),o!==null&&o.setSize(A,S),c!==null&&c.setSize(A,S);for(let U=0;U<B.length;U++){let nt=B[U];nt.setSize&&nt.setSize(A,S)}},this.setEffects=function(A){B=A,N=B.length>0&&B[0].isRenderPass===!0;let S=a.width,U=a.height;B.length>0&&o===null&&(o=new as(S,U,{type:Ns,depthBuffer:!1,stencilBuffer:!1}),c=new as(S,U,{type:Ns,depthBuffer:!1,stencilBuffer:!1}));let nt=s===!0&&B.some(G=>G.needsDepthTexture===!0);nt!==(a.depthTexture!==null)&&(nt===!0&&u===null&&(u=new fr(S,U),r===!0&&(u.format=js,u.type=aa)),a.dispose(),a.depthTexture=nt?u:null,a.resolveDepthBuffer=nt,a.storeMultisampledDepthBuffer=nt);for(let G=0;G<B.length;G++){let ot=B[G];ot.setSize&&ot.setSize(S,U),nt&&ot.needsDepthTexture===!0&&ot.setDepthTexture&&ot.setDepthTexture(u)}},this.begin=function(A,S){if(v||A.toneMapping===Ks&&B.length===0)return!1;if(O=S,S!==null){let U=S.width,nt=S.height;(a.width!==U||a.height!==nt)&&this.setSize(U,nt)}return N===!1&&A.setRenderTarget(a),M=A.toneMapping,A.toneMapping=Ks,!0},this.hasRenderPass=function(){return N},this.end=function(A){A.toneMapping=M,v=!0;let S=performance.now(),U=(S-k)/1e3;k=S;let nt=a,G=o;for(let ot=0;ot<B.length;ot++){let dt=B[ot];dt.enabled!==!1&&(dt.render(A,G,nt,U),dt.needsSwap!==!1&&(nt=G,G=G===o?c:o))}if(w!==A.outputColorSpace||I!==A.toneMapping){w=A.outputColorSpace,I=A.toneMapping,m.defines={},Bn.getTransfer(w)===qn&&(m.defines.SRGB_TRANSFER="");let ot=H1[I];ot&&(m.defines[ot]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=nt.texture,A.setRenderTarget(O),A.render(x,g),O=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),f.dispose(),m.dispose()}}var t0=new Ki,e0=new fr(1,1),n0=new zo(1),i0=new Po,s0=new wc,r0=new Bo,Dp=[],Np=[],Up=new Float32Array(16),Fp=new Float32Array(9),Op=new Float32Array(4);function eo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dp[s];if(r===void 0&&(r=new Float32Array(s),Dp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ii(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kh(i,t){let e=Np[t];e===void 0&&(e=new Int32Array(t),Np[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function X1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pi(e,t))return;i.uniform2fv(this.addr,t),Ii(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pi(e,t))return;i.uniform3fv(this.addr,t),Ii(e,t)}}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pi(e,t))return;i.uniform4fv(this.addr,t),Ii(e,t)}}function $1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ii(e,t)}else{if(Pi(e,n))return;Op.set(n),i.uniformMatrix2fv(this.addr,!1,Op),Ii(e,n)}}function J1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ii(e,t)}else{if(Pi(e,n))return;Fp.set(n),i.uniformMatrix3fv(this.addr,!1,Fp),Ii(e,n)}}function K1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ii(e,t)}else{if(Pi(e,n))return;Up.set(n),i.uniformMatrix4fv(this.addr,!1,Up),Ii(e,n)}}function j1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pi(e,t))return;i.uniform2iv(this.addr,t),Ii(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pi(e,t))return;i.uniform3iv(this.addr,t),Ii(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pi(e,t))return;i.uniform4iv(this.addr,t),Ii(e,t)}}function n_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pi(e,t))return;i.uniform2uiv(this.addr,t),Ii(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pi(e,t))return;i.uniform3uiv(this.addr,t),Ii(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pi(e,t))return;i.uniform4uiv(this.addr,t),Ii(e,t)}}function Gh(i){return i.version===0&&(i.compareFunction=uf,i.needsUpdate=!0),i}function a_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gh(e0):r=t0,e.setTexture2D(t||r,s)}function o_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||s0,s)}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gh(n0):r=r0,e.setTextureCube(t||r,s)}function c_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||i0,s)}function h_(i){switch(i){case 5126:return X1;case 35664:return q1;case 35665:return Y1;case 35666:return Z1;case 35674:return $1;case 35675:return J1;case 35676:return K1;case 5124:case 35670:return j1;case 35667:case 35671:return Q1;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function u_(i,t){i.uniform1fv(this.addr,t)}function f_(i,t){let e=eo(t,this.size,2);i.uniform2fv(this.addr,e)}function d_(i,t){let e=eo(t,this.size,3);i.uniform3fv(this.addr,e)}function p_(i,t){let e=eo(t,this.size,4);i.uniform4fv(this.addr,e)}function m_(i,t){let e=eo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g_(i,t){let e=eo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x_(i,t){let e=eo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function __(i,t){i.uniform1iv(this.addr,t)}function v_(i,t){i.uniform2iv(this.addr,t)}function y_(i,t){i.uniform3iv(this.addr,t)}function M_(i,t){i.uniform4iv(this.addr,t)}function b_(i,t){i.uniform1uiv(this.addr,t)}function S_(i,t){i.uniform2uiv(this.addr,t)}function w_(i,t){i.uniform3uiv(this.addr,t)}function T_(i,t){i.uniform4uiv(this.addr,t)}function A_(i,t,e){let n=this.cache,s=t.length,r=kh(e,s);Pi(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gh(e0):a=t0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function E_(i,t,e){let n=this.cache,s=t.length,r=kh(e,s);Pi(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||s0,r[a])}function R_(i,t,e){let n=this.cache,s=t.length,r=kh(e,s);Pi(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gh(n0):a=r0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function C_(i,t,e){let n=this.cache,s=t.length,r=kh(e,s);Pi(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||i0,r[a])}function P_(i){switch(i){case 5126:return u_;case 35664:return f_;case 35665:return d_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return M_;case 5125:return b_;case 36294:return S_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}var Sf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h_(e.type)}},wf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P_(e.type)}},Tf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},yf=/(\w+)(\])?(\[|\.)?/g;function Bp(i,t){i.seq.push(t),i.map[t.id]=t}function I_(i,t,e){let n=i.name,s=n.length;for(yf.lastIndex=0;;){let r=yf.exec(n),a=yf.lastIndex,o=r[1],c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){Bp(e,u===void 0?new Sf(o,i,t):new wf(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Tf(o),Bp(e,m)),e=m}}}var ja=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);I_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L_=37297,D_=0;function N_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kp=new vn;function U_(i){Bn._getMatrix(kp,Bn.workingColorSpace,i);let t=`mat3( ${kp.elements.map(e=>e.toFixed(4))} )`;switch(Bn.getTransfer(i)){case Eo:return[t,"LinearTransferOETF"];case qn:return[t,"sRGBTransferOETF"];default:return pn("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+N_(i.getShaderSource(t),o)}else return r}function F_(i,t){let e=U_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O_={[Zu]:"Linear",[$u]:"Reinhard",[Ju]:"Cineon",[nl]:"ACESFilmic",[ju]:"AgX",[Qu]:"Neutral",[Ku]:"Custom"};function B_(i,t){let e=O_[t];return e===void 0?(pn("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fh=new ct;function z_(){Bn.getLuminanceCoefficients(Fh);let i=Fh.x.toFixed(4),t=Fh.y.toFixed(4),e=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function G_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function dl(i){return i!==""}function Vp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Af(i){return i.replace(H_,W_)}function W_(i,t){let e=Pn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Af(e)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(i){return i.replace(X_,q_)}function q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Y_={[na]:"SHADOWMAP_TYPE_PCF",[$a]:"SHADOWMAP_TYPE_VSM"};function Z_(i){return Y_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $_={[Ir]:"ENVMAP_MODE_REFRACTION"};function J_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K_={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[ip]:"ENVMAP_BLENDING_MIX",[sp]:"ENVMAP_BLENDING_ADD"};function j_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K_[i.combine]||"ENVMAP_BLENDING_NONE"}function Q_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Z_(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=J_(e),m=j_(e),x=k_(e),g=G_(r),w=s.createProgram(),I,v,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(I=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dl).join(`
`),I.length>0&&(I+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dl).join(`
`),v.length>0&&(v+=`
`)):(I=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),v=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ks?"#define TONE_MAPPING":"",e.toneMapping!==Ks?Pn.tonemapping_pars_fragment:"",e.toneMapping!==Ks?B_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pn.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dl).join(`
`)),a=Af(a),a=Vp(a,e),a=Hp(a,e),o=Af(o),o=Vp(o,e),o=Hp(o,e),a=Wp(a),o=Wp(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,I=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,v=["#define varying in",e.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let O=M+I+a,B=M+v+o,N=zp(s,s.VERTEX_SHADER,O),k=zp(s,s.FRAGMENT_SHADER,B);s.attachShader(w,N),s.attachShader(w,k),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function A(G){if(i.debug.checkShaderErrors){let ot=s.getProgramInfoLog(w)||"",dt=s.getShaderInfoLog(N)||"",it=s.getShaderInfoLog(k)||"",_t=ot.trim(),Tt=dt.trim(),Bt=it.trim(),bt=!0,$t=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(bt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,N,k);else{let Ct=Gp(s,N,"vertex"),xt=Gp(s,k,"fragment");on("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+_t+`
`+Ct+`
`+xt)}else _t!==""?pn("WebGLProgram: Program Info Log:",_t):(Tt===""||Bt==="")&&($t=!1);$t&&(G.diagnostics={runnable:bt,programLog:_t,vertexShader:{log:Tt,prefix:I},fragmentShader:{log:Bt,prefix:v}})}s.deleteShader(N),s.deleteShader(k),S=new ja(s,w),U=V_(s,w)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let U;this.getAttributes=function(){return U===void 0&&A(this),U};let nt=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return nt===!1&&(nt=s.getProgramParameter(w,L_)),nt},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D_++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=N,this.fragmentShader=k,this}var tv=0,Ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rf(t),e.set(t,n)),n}},Rf=class{constructor(t){this.id=tv++,this.code=t,this.usedTimes=0}};function ev(i){return i===Lr||i===cl||i===hl}function nv(i,t,e,n,s,r){let a=new ka,o=new Ef,c=new Set,u=[],f=new Map,m=n.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function w(S,U,nt,G,ot,dt){let it=G.fog,_t=ot.geometry,Tt=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?G.environment:null,Bt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,bt=t.get(S.envMap||Tt,Bt),$t=x[S.type],Ct=n.precision;S.precision!==null&&(Ct=n.getMaxPrecision(S.precision),Ct!==S.precision&&pn("WebGLProgram.getParameters:",S.precision,"not supported, using",Ct,"instead."));let xt=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,ve=xt!==void 0?xt.length:0,Pe=0;_t.morphAttributes.position!==void 0&&(Pe=1),_t.morphAttributes.normal!==void 0&&(Pe=2),_t.morphAttributes.color!==void 0&&(Pe=3);let je,Lt,fe,Fe;if($t){let De=tr[$t];je=De.vertexShader,Lt=De.fragmentShader}else{je=S.vertexShader,Lt=S.fragmentShader;let De=o.getVertexShaderStage(S),yn=o.getFragmentShaderStage(S);o.update(S,De,yn),fe=De.id,Fe=yn.id}let Ie=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Qe=ot.isInstancedMesh===!0,Yn=ot.isBatchedMesh===!0,Ve=!!S.map,Mn=!!S.matcap,En=!!bt,qt=En&&bt.isPMREMTexture===!0,ge=!!S.aoMap,ce=!!S.lightMap,Ge=!!S.bumpMap&&S.wireframe===!1,we=!!S.normalMap,nn=!!S.displacementMap,Je=!!S.emissiveMap,Rn=!!S.metalnessMap,In=!!S.roughnessMap,Nn=S.anisotropy>0,tt=S.clearcoat>0,mi=S.diffuseRoughness>0,wn=S.dispersion>0,We=S.retroreflectivity>0,be=S.iridescence>0,ui=S.sheen>0,sn=S.transmission>0,fn=Nn&&!!S.anisotropyMap,z=tt&&!!S.clearcoatMap,R=tt&&!!S.clearcoatNormalMap,vt=tt&&!!S.clearcoatRoughnessMap,jt=mi&&!!S.diffuseRoughnessMap,Xt=be&&!!S.iridescenceMap,ye=be&&!!S.iridescenceThicknessMap,re=ui&&!!S.sheenColorMap,zt=ui&&!!S.sheenRoughnessMap,kt=!!S.specularMap,Te=!!S.specularColorMap,Ee=!!S.specularIntensityMap,q=sn&&!!S.transmissionMap,Pt=sn&&!!S.thicknessMap,Ft=!!S.gradientMap,Qt=!!S.alphaMap,de=S.alphaTest>0,le=!!S.alphaHash,He=!!S.extensions,te=Ks;S.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(te=i.toneMapping);let mn=qt?bt.isCompressedCubeTexture?bt.image[0].mipmaps:bt.mipmaps:null,ze={shaderID:$t,shaderType:S.type,shaderName:S.name,vertexShader:je,fragmentShader:Lt,defines:S.defines,customVertexShaderID:fe,customFragmentShaderID:Fe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:Ct,batching:Yn,batchingColor:Yn&&ot._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&ot.instanceColor!==null,instancingMorph:Qe&&ot.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Bn.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Ve,matcap:Mn,envMap:En,envMapMode:En&&bt.mapping,envMapPMREM:qt,envMapMaxLod:qt?mn.length-1:null,envMapSize:qt?mn[0].width:null,aoMap:ge,lightMap:ce,bumpMap:Ge,normalMap:we,displacementMap:nn,emissiveMap:Je,normalMapObjectSpace:we&&S.normalMapType===op,normalMapTangentSpace:we&&S.normalMapType===ul,packedNormalMap:we&&S.normalMapType===ul&&ev(S.normalMap.format),metalnessMap:Rn,roughnessMap:In,anisotropy:Nn,anisotropyMap:fn,clearcoat:tt,clearcoatMap:z,clearcoatNormalMap:R,clearcoatRoughnessMap:vt,diffuseRoughness:mi,diffuseRoughnessMap:jt,dispersion:wn,retroreflection:We,iridescence:be,iridescenceMap:Xt,iridescenceThicknessMap:ye,sheen:ui,sheenColorMap:re,sheenRoughnessMap:zt,specularMap:kt,specularColorMap:Te,specularIntensityMap:Ee,transmission:sn,transmissionMap:q,thicknessMap:Pt,gradientMap:Ft,opaque:S.transparent===!1&&S.blending===Ja&&S.alphaToCoverage===!1,alphaMap:Qt,alphaTest:de,alphaHash:le,combine:S.combine,mapUv:Ve&&g(S.map.channel),aoMapUv:ge&&g(S.aoMap.channel),lightMapUv:ce&&g(S.lightMap.channel),bumpMapUv:Ge&&g(S.bumpMap.channel),normalMapUv:we&&g(S.normalMap.channel),displacementMapUv:nn&&g(S.displacementMap.channel),emissiveMapUv:Je&&g(S.emissiveMap.channel),metalnessMapUv:Rn&&g(S.metalnessMap.channel),roughnessMapUv:In&&g(S.roughnessMap.channel),anisotropyMapUv:fn&&g(S.anisotropyMap.channel),clearcoatMapUv:z&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:R&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&g(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:jt&&g(S.diffuseRoughnessMap.channel),iridescenceMapUv:Xt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:re&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:zt&&g(S.sheenRoughnessMap.channel),specularMapUv:kt&&g(S.specularMap.channel),specularColorMapUv:Te&&g(S.specularColorMap.channel),specularIntensityMapUv:Ee&&g(S.specularIntensityMap.channel),transmissionMapUv:q&&g(S.transmissionMap.channel),thicknessMapUv:Pt&&g(S.thicknessMap.channel),alphaMapUv:Qt&&g(S.alphaMap.channel),vertexTangents:!!_t.attributes.tangent&&(we||Nn),vertexNormals:!!_t.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!_t.attributes.uv&&(Ve||Qt),fog:!!it,useFog:S.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||_t.attributes.normal===void 0&&we===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Se,skinning:ot.isSkinnedMesh===!0,hasPositionAttribute:_t.attributes.position!==void 0,morphTargets:_t.morphAttributes.position!==void 0,morphNormals:_t.morphAttributes.normal!==void 0,morphColors:_t.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Pe,numSunLights:U.sun.length,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numSunLightShadows:U.sunShadowMap.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbeGrids:dt.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&nt.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ve&&S.map.isVideoTexture===!0&&Bn.getTransfer(S.map.colorSpace)===qn,decodeVideoTextureEmissive:Je&&S.emissiveMap.isVideoTexture===!0&&Bn.getTransfer(S.emissiveMap.colorSpace)===qn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ai,flipSided:S.side===ki,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:He&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&S.extensions.multiDraw===!0||Yn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function I(S){let U=[];if(S.shaderID?U.push(S.shaderID):(U.push(S.customVertexShaderID),U.push(S.customFragmentShaderID)),S.defines!==void 0)for(let nt in S.defines)U.push(nt),U.push(S.defines[nt]);return S.isRawShaderMaterial===!1&&(v(U,S),M(U,S)),U.push(S.customProgramCacheKey),U.join()}function v(S,U){S.push(U.precision),S.push(U.outputColorSpace),S.push(U.envMapMode),S.push(U.envMapPMREM),S.push(U.envMapMaxLod),S.push(U.envMapSize),S.push(U.mapUv),S.push(U.alphaMapUv),S.push(U.lightMapUv),S.push(U.aoMapUv),S.push(U.bumpMapUv),S.push(U.normalMapUv),S.push(U.displacementMapUv),S.push(U.emissiveMapUv),S.push(U.metalnessMapUv),S.push(U.roughnessMapUv),S.push(U.anisotropyMapUv),S.push(U.clearcoatMapUv),S.push(U.clearcoatNormalMapUv),S.push(U.clearcoatRoughnessMapUv),S.push(U.diffuseRoughnessMapUv),S.push(U.iridescenceMapUv),S.push(U.iridescenceThicknessMapUv),S.push(U.sheenColorMapUv),S.push(U.sheenRoughnessMapUv),S.push(U.specularMapUv),S.push(U.specularColorMapUv),S.push(U.specularIntensityMapUv),S.push(U.transmissionMapUv),S.push(U.thicknessMapUv),S.push(U.combine),S.push(U.fogExp2),S.push(U.sizeAttenuation),S.push(U.morphTargetsCount),S.push(U.numSunLights),S.push(U.numDirLights),S.push(U.numPointLights),S.push(U.numSpotLights),S.push(U.numSpotLightMaps),S.push(U.numHemiLights),S.push(U.numRectAreaLights),S.push(U.numSunLightShadows),S.push(U.numDirLightShadows),S.push(U.numPointLightShadows),S.push(U.numSpotLightShadows),S.push(U.numSpotLightShadowsWithMaps),S.push(U.numLightProbeGrids),S.push(U.shadowMapType),S.push(U.toneMapping),S.push(U.numClippingPlanes),S.push(U.numClipIntersection),S.push(U.depthPacking)}function M(S,U){a.disableAll(),U.instancing&&a.enable(0),U.instancingColor&&a.enable(1),U.instancingMorph&&a.enable(2),U.matcap&&a.enable(3),U.envMap&&a.enable(4),U.normalMapObjectSpace&&a.enable(5),U.normalMapTangentSpace&&a.enable(6),U.clearcoat&&a.enable(7),U.iridescence&&a.enable(8),U.alphaTest&&a.enable(9),U.vertexColors&&a.enable(10),U.vertexAlphas&&a.enable(11),U.vertexUv1s&&a.enable(12),U.vertexUv2s&&a.enable(13),U.vertexUv3s&&a.enable(14),U.vertexTangents&&a.enable(15),U.anisotropy&&a.enable(16),U.alphaHash&&a.enable(17),U.batching&&a.enable(18),U.dispersion&&a.enable(19),U.retroreflection&&a.enable(24),U.diffuseRoughness&&a.enable(25),U.batchingColor&&a.enable(20),U.gradientMap&&a.enable(21),U.packedNormalMap&&a.enable(22),U.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),U.fog&&a.enable(0),U.useFog&&a.enable(1),U.flatShading&&a.enable(2),U.logarithmicDepthBuffer&&a.enable(3),U.reversedDepthBuffer&&a.enable(4),U.skinning&&a.enable(5),U.morphTargets&&a.enable(6),U.morphNormals&&a.enable(7),U.morphColors&&a.enable(8),U.premultipliedAlpha&&a.enable(9),U.shadowMapEnabled&&a.enable(10),U.doubleSided&&a.enable(11),U.flipSided&&a.enable(12),U.useDepthPacking&&a.enable(13),U.dithering&&a.enable(14),U.transmission&&a.enable(15),U.sheen&&a.enable(16),U.opaque&&a.enable(17),U.pointsUvs&&a.enable(18),U.decodeVideoTexture&&a.enable(19),U.decodeVideoTextureEmissive&&a.enable(20),U.alphaToCoverage&&a.enable(21),U.numLightProbeGrids>0&&a.enable(22),U.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function O(S){let U=x[S.type],nt;if(U){let G=tr[U];nt=Ap.clone(G.uniforms)}else nt=S.uniforms;return nt}function B(S,U){let nt=f.get(U);return nt!==void 0?++nt.usedTimes:(nt=new Q_(i,U,S,s),u.push(nt),f.set(U,nt)),nt}function N(S){if(--S.usedTimes===0){let U=u.indexOf(S);u[U]=u[u.length-1],u.pop(),f.delete(S.cacheKey),S.destroy()}}function k(S){o.remove(S)}function A(){o.dispose()}return{getParameters:w,getProgramCacheKey:I,getUniforms:O,acquireProgram:B,releaseProgram:N,releaseShaderCache:k,programs:u,dispose:A}}function iv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(x){let g=0;return x.isInstancedMesh&&(g+=2),x.isSkinnedMesh&&(g+=1),g}function o(x,g,w,I,v,M){let O=i[t];return O===void 0?(O={id:x.id,object:x,geometry:g,material:w,materialVariant:a(x),groupOrder:I,renderOrder:x.renderOrder,z:v,group:M},i[t]=O):(O.id=x.id,O.object=x,O.geometry=g,O.material=w,O.materialVariant=a(x),O.groupOrder=I,O.renderOrder=x.renderOrder,O.z=v,O.group=M),t++,O}function c(x,g,w,I,v,M,O){O.reversedDepth===!0&&(v=-v);let B=o(x,g,w,I,v,M);w.transmission>0?n.push(B):w.transparent===!0?s.push(B):e.push(B)}function u(x,g,w,I,v,M){let O=o(x,g,w,I,v,M);w.transmission>0?n.unshift(O):w.transparent===!0?s.unshift(O):e.unshift(O)}function f(x,g){e.length>1&&e.sort(x||sv),n.length>1&&n.sort(g||qp),s.length>1&&s.sort(g||qp)}function m(){for(let x=t,g=i.length;x<g;x++){let w=i[x];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:u,finish:m,sort:f}}function rv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Yp,i.set(n,[a])):s>=r.length?(a=new Yp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new ct,color:new Sn};break;case"SpotLight":e={position:new ct,direction:new ct,color:new Sn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ct,color:new Sn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ct,skyColor:new Sn,groundColor:new Sn};break;case"RectAreaLight":e={color:new Sn,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return i[t.id]=e,e}}}function ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lv=0;function cv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hv(i){let t=new av,e=ov(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ct,r=new _n,a=new _n;function o(u){let f=0,m=0,x=0,g=0,w=0,I=0,v=0,M=0,O=0,B=0,N=0,k=0,A=0,S=0,U=0,nt=0;u.sort(cv);for(let ot=0,dt=u.length;ot<dt;ot++){let it=u[ot],_t=it.color,Tt=it.intensity,Bt=it.distance,bt=null;if(it.shadow&&it.shadow.map&&(it.shadow.map.texture.format===Lr?bt=it.shadow.map.texture:bt=it.shadow.map.depthTexture||it.shadow.map.texture),it.isAmbientLight)f+=_t.r*Tt,m+=_t.g*Tt,x+=_t.b*Tt;else if(it.isSunLight){let $t=t.get(it);if($t.color.copy(it.color).multiplyScalar(it.intensity),it.castShadow){let Ct=it.shadow,xt=e.get(it);xt.shadowIntensity=Ct.intensity,xt.shadowBias=Ct.bias,xt.shadowNormalBias=Ct.normalBias,xt.shadowRadius=Ct.radius,xt.shadowMapSize.copy(Ct.mapSize).multiply(Ct.getFrameExtents()),n.sunShadow[w]=xt,n.sunShadowMap[w]=bt;let ve=Ct.getViewportCount();for(let Pe=0;Pe<ve;Pe++)n.sunShadowMatrix[I+Pe]=Ct.getMatrix(Pe),n.sunShadowCascade[I+Pe]=Ct._cascadeData[Pe];I+=ve,w++}n.sun[g]=$t,g++}else if(it.isDirectionalLight){let $t=t.get(it);if($t.color.copy(it.color).multiplyScalar(it.intensity),it.castShadow){let Ct=it.shadow,xt=e.get(it);xt.shadowIntensity=Ct.intensity,xt.shadowBias=Ct.bias,xt.shadowNormalBias=Ct.normalBias,xt.shadowRadius=Ct.radius,xt.shadowMapSize=Ct.mapSize,n.directionalShadow[v]=xt,n.directionalShadowMap[v]=bt,n.directionalShadowMatrix[v]=it.shadow.matrix,k++}n.directional[v]=$t,v++}else if(it.isSpotLight){let $t=t.get(it);$t.position.setFromMatrixPosition(it.matrixWorld),$t.color.copy(_t).multiplyScalar(Tt),$t.distance=Bt,$t.coneCos=Math.cos(it.angle),$t.penumbraCos=Math.cos(it.angle*(1-it.penumbra)),$t.decay=it.decay,n.spot[O]=$t;let Ct=it.shadow;if(it.map&&(n.spotLightMap[U]=it.map,U++,Ct.updateMatrices(it),it.castShadow&&nt++),n.spotLightMatrix[O]=Ct.matrix,it.castShadow){let xt=e.get(it);xt.shadowIntensity=Ct.intensity,xt.shadowBias=Ct.bias,xt.shadowNormalBias=Ct.normalBias,xt.shadowRadius=Ct.radius,xt.shadowMapSize=Ct.mapSize,n.spotShadow[O]=xt,n.spotShadowMap[O]=bt,S++}O++}else if(it.isRectAreaLight){let $t=t.get(it);$t.color.copy(_t).multiplyScalar(Tt),$t.halfWidth.set(it.width*.5,0,0),$t.halfHeight.set(0,it.height*.5,0),n.rectArea[B]=$t,B++}else if(it.isPointLight){let $t=t.get(it);if($t.color.copy(it.color).multiplyScalar(it.intensity),$t.distance=it.distance,$t.decay=it.decay,it.castShadow){let Ct=it.shadow,xt=e.get(it);xt.shadowIntensity=Ct.intensity,xt.shadowBias=Ct.bias,xt.shadowNormalBias=Ct.normalBias,xt.shadowRadius=Ct.radius,xt.shadowMapSize=Ct.mapSize,xt.shadowCameraNear=Ct.camera.near,xt.shadowCameraFar=Ct.camera.far,n.pointShadow[M]=xt,n.pointShadowMap[M]=bt,n.pointShadowMatrix[M]=it.shadow.matrix,A++}n.point[M]=$t,M++}else if(it.isHemisphereLight){let $t=t.get(it);$t.skyColor.copy(it.color).multiplyScalar(Tt),$t.groundColor.copy(it.groundColor).multiplyScalar(Tt),n.hemi[N]=$t,N++}}B>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=x;let G=n.hash;(G.sunLength!==g||G.directionalLength!==v||G.pointLength!==M||G.spotLength!==O||G.rectAreaLength!==B||G.hemiLength!==N||G.numSunShadows!==w||G.numDirectionalShadows!==k||G.numPointShadows!==A||G.numSpotShadows!==S||G.numSpotMaps!==U)&&(n.sun.length=g,n.directional.length=v,n.spot.length=O,n.rectArea.length=B,n.point.length=M,n.hemi.length=N,n.sunShadow.length=w,n.sunShadowMap.length=w,n.sunShadowMatrix.length=I,n.sunShadowCascade.length=I,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.directionalShadowMatrix.length=k,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+U-nt,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=nt,G.sunLength=g,G.directionalLength=v,G.pointLength=M,G.spotLength=O,G.rectAreaLength=B,G.hemiLength=N,G.numSunShadows=w,G.numDirectionalShadows=k,G.numPointShadows=A,G.numSpotShadows=S,G.numSpotMaps=U,n.version=lv++)}function c(u,f){let m=0,x=0,g=0,w=0,I=0,v=0,M=f.matrixWorldInverse;for(let O=0,B=u.length;O<B;O++){let N=u[O];if(N.isSunLight){let k=n.sun[m];k.direction.setFromMatrixPosition(N.matrixWorld),k.direction.transformDirection(M),m++}else if(N.isDirectionalLight){let k=n.directional[x];k.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(M),x++}else if(N.isSpotLight){let k=n.spot[w];k.position.setFromMatrixPosition(N.matrixWorld),k.position.applyMatrix4(M),k.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(M),w++}else if(N.isRectAreaLight){let k=n.rectArea[I];k.position.setFromMatrixPosition(N.matrixWorld),k.position.applyMatrix4(M),a.identity(),r.copy(N.matrixWorld),r.premultiply(M),a.extractRotation(r),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),k.halfWidth.applyMatrix4(a),k.halfHeight.applyMatrix4(a),I++}else if(N.isPointLight){let k=n.point[g];k.position.setFromMatrixPosition(N.matrixWorld),k.position.applyMatrix4(M),g++}else if(N.isHemisphereLight){let k=n.hemi[v];k.direction.setFromMatrixPosition(N.matrixWorld),k.direction.transformDirection(M),v++}}}return{setup:o,setupView:c,state:n}}function Zp(i){let t=new hv(i),e=[],n=[],s=[];function r(m){f.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function c(){t.setup(e),s.sort((m,x)=>m.priority-x.priority||m.id-x.id)}function u(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function uv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zp(i),t.set(s,[o])):r>=a.length?(o=new Zp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`,pv=[new ct(1,0,0),new ct(-1,0,0),new ct(0,1,0),new ct(0,-1,0),new ct(0,0,1),new ct(0,0,-1)],mv=[new ct(0,-1,0),new ct(0,-1,0),new ct(0,0,1),new ct(0,0,-1),new ct(0,-1,0),new ct(0,-1,0)],$p=new _n,fl=new ct,Mf=new ct;function gv(i,t,e){let n=new Ar,s=new oe,r=new oe,a=new jn,o=new Nc,c=new Uc,u={},f=e.maxTextureSize,m={[Pr]:ki,[ki]:Pr,[Ai]:Ai},x=new bs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:fv,fragmentShader:dv}),g=x.clone();g.defines.HORIZONTAL_PASS=1;let w=new Ci;w.setAttribute("position",new vs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new ri(w,x),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let M=this.type;this.render=function(A,S,U){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;this.type===Bd&&(pn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let nt=i.getRenderTarget(),G=i.getActiveCubeFace(),ot=i.getActiveMipmapLevel(),dt=i.state;dt.setBlending(ia),dt.buffers.depth.getReversed()===!0?dt.buffers.color.setClear(0,0,0,0):dt.buffers.color.setClear(1,1,1,1),dt.buffers.depth.setTest(!0),dt.setScissorTest(!1);let it=M!==this.type;it&&S.traverse(function(_t){_t.material&&(Array.isArray(_t.material)?_t.material.forEach(Tt=>Tt.needsUpdate=!0):_t.material.needsUpdate=!0)});for(let _t=0,Tt=A.length;_t<Tt;_t++){let Bt=A[_t],bt=Bt.shadow;if(bt===void 0){pn("WebGLShadowMap:",Bt,"has no shadow.");continue}if(bt.autoUpdate===!1&&bt.needsUpdate===!1)continue;s.copy(bt.mapSize);let $t=bt.getFrameExtents();s.multiply($t),r.copy(bt.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/$t.x),s.x=r.x*$t.x,bt.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/$t.y),s.y=r.y*$t.y,bt.mapSize.y=r.y));let Ct=i.state.buffers.depth.getReversed();if(bt.camera._reversedDepth=Ct,bt.map===null||it===!0){if(bt.map!==null&&(bt.map.depthTexture!==null&&(bt.map.depthTexture.dispose(),bt.map.depthTexture=null),bt.map.dispose()),this.type===$a){if(Bt.isPointLight){pn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}bt.map=new as(s.x,s.y,{format:Lr,type:Ns,minFilter:Bi,magFilter:Bi,generateMipmaps:!1}),bt.map.texture.name=Bt.name+".shadowMap",bt.map.depthTexture=new fr(s.x,s.y,hs),bt.map.depthTexture.name=Bt.name+".shadowMapDepth",bt.map.depthTexture.format=Xs,bt.map.depthTexture.compareFunction=null,bt.map.depthTexture.minFilter=xi,bt.map.depthTexture.magFilter=xi}else Bt.isPointLight?(bt.map=new pl(s.x),bt.map.depthTexture=new zo(s.x,Ds)):(bt.map=new as(s.x,s.y),bt.map.depthTexture=new fr(s.x,s.y,Ds)),bt.map.depthTexture.name=Bt.name+".shadowMap",bt.map.depthTexture.format=Xs,this.type===na?(bt.map.depthTexture.compareFunction=Ct?hf:cf,bt.map.depthTexture.minFilter=Bi,bt.map.depthTexture.magFilter=Bi):(bt.map.depthTexture.compareFunction=null,bt.map.depthTexture.minFilter=xi,bt.map.depthTexture.magFilter=xi);bt.camera.updateProjectionMatrix()}bt.map.isWebGLCubeRenderTarget!==!0&&(bt.map.width!==s.x||bt.map.height!==s.y)&&bt.map.setSize(s.x,s.y);let xt=bt.map.isWebGLCubeRenderTarget?6:bt.getViewportCount();Bt.isPointLight!==!0&&bt.updateMatrices(Bt,U);let ve=(bt.camera.layers.mask&4294967294)!==0?bt.camera.layers:U.layers;for(let Pe=0;Pe<xt;Pe++){let je=bt.getCamera(Pe);if(Bt.isPointLight){let Lt=bt.camera,fe=bt.matrix,Fe=Bt.distance||Lt.far;Fe!==Lt.far&&(Lt.far=Fe,Lt.updateProjectionMatrix()),fl.setFromMatrixPosition(Bt.matrixWorld),Lt.position.copy(fl),Mf.copy(Lt.position),Mf.add(pv[Pe]),Lt.up.copy(mv[Pe]),Lt.lookAt(Mf),Lt.updateMatrixWorld(),fe.makeTranslation(-fl.x,-fl.y,-fl.z),$p.multiplyMatrices(Lt.projectionMatrix,Lt.matrixWorldInverse),bt._frustum.setFromProjectionMatrix($p,Lt.coordinateSystem,Lt.reversedDepth)}if(bt.map.isWebGLCubeRenderTarget)i.setRenderTarget(bt.map,Pe),i.clear();else{Pe===0&&(i.setRenderTarget(bt.map),i.clear());let Lt=bt.getViewport(Pe);a.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),dt.viewport(a)}n=bt.getFrustum(Pe),N(S,U,je,Bt,ve,this.type)}bt.isPointLightShadow!==!0&&this.type===$a&&O(bt,U),bt.needsUpdate=!1}M=this.type,v.needsUpdate=!1,i.setRenderTarget(nt,G,ot)};function O(A,S){let U=t.update(I);x.defines.VSM_SAMPLES!==A.blurSamples&&(x.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,x.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new as(s.x,s.y,{format:Lr,type:Ns}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),x.uniforms.shadow_pass.value=A.map.depthTexture,x.uniforms.resolution.value.set(A.map.width,A.map.height),x.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(S,null,U,x,I,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(S,null,U,g,I,null)}function B(A,S,U,nt){let G=null,ot=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(ot!==void 0)G=ot;else if(G=U.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let dt=G.uuid,it=S.uuid,_t=u[dt];_t===void 0&&(_t={},u[dt]=_t);let Tt=_t[it];Tt===void 0&&(Tt=G.clone(),_t[it]=Tt,S.addEventListener("dispose",k)),G=Tt}if(G.visible=S.visible,G.wireframe=S.wireframe,nt===$a?G.side=S.shadowSide!==null?S.shadowSide:S.side:G.side=S.shadowSide!==null?S.shadowSide:m[S.side],G.alphaMap=S.alphaMap,G.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,G.map=S.map,G.clipShadows=S.clipShadows,G.clippingPlanes=S.clippingPlanes,G.clipIntersection=S.clipIntersection,G.displacementMap=S.displacementMap,G.displacementScale=S.displacementScale,G.displacementBias=S.displacementBias,G.wireframeLinewidth=S.wireframeLinewidth,G.linewidth=S.linewidth,U.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let dt=i.properties.get(G);dt.light=U}return G}function N(A,S,U,nt,G,ot){if(A.visible===!1)return;if(A.layers.test(G)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&ot===$a)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let _t=t.update(A),Tt=A.material;if(Array.isArray(Tt)){let Bt=_t.groups;for(let bt=0,$t=Bt.length;bt<$t;bt++){let Ct=Bt[bt],xt=Tt[Ct.materialIndex];if(xt&&xt.visible){let ve=B(A,xt,nt,ot);A.onBeforeShadow(i,A,S,U,_t,ve,Ct),i.renderBufferDirect(U,null,_t,ve,A,Ct),A.onAfterShadow(i,A,S,U,_t,ve,Ct)}}}else if(Tt.visible){let Bt=B(A,Tt,nt,ot);A.onBeforeShadow(i,A,S,U,_t,Bt,null),i.renderBufferDirect(U,null,_t,Bt,A,null),A.onAfterShadow(i,A,S,U,_t,Bt,null)}}let it=A.children;for(let _t=0,Tt=it.length;_t<Tt;_t++)N(it[_t],S,U,nt,G,ot)}function k(A){A.target.removeEventListener("dispose",k);for(let U in u){let nt=u[U],G=A.target.uuid;G in nt&&(nt[G].dispose(),delete nt[G])}}}function xv(i,t){function e(){let q=!1,Pt=new jn,Ft=null,Qt=new jn(0,0,0,0);return{setMask:function(de){Ft!==de&&!q&&(i.colorMask(de,de,de,de),Ft=de)},setLocked:function(de){q=de},setClear:function(de,le,He,te,mn){mn===!0&&(de*=te,le*=te,He*=te),Pt.set(de,le,He,te),Qt.equals(Pt)===!1&&(i.clearColor(de,le,He,te),Qt.copy(Pt))},reset:function(){q=!1,Ft=null,Qt.set(-1,0,0,0)}}}function n(){let q=!1,Pt=!1,Ft=null,Qt=null,de=null;return{setReversed:function(le){if(Pt!==le){let He=t.get("EXT_clip_control");le?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Pt=le;let te=de;de=null,this.setClear(te)}},getReversed:function(){return Pt},setTest:function(le){le?Se(i.DEPTH_TEST):Qe(i.DEPTH_TEST)},setMask:function(le){Ft!==le&&!q&&(i.depthMask(le),Ft=le)},setFunc:function(le){if(Pt&&(le=xp[le]),Qt!==le){switch(le){case fc:i.depthFunc(i.NEVER);break;case dc:i.depthFunc(i.ALWAYS);break;case pc:i.depthFunc(i.LESS);break;case Fa:i.depthFunc(i.LEQUAL);break;case mc:i.depthFunc(i.EQUAL);break;case gc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case _c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Qt=le}},setLocked:function(le){q=le},setClear:function(le){de!==le&&(de=le,Pt&&(le=1-le),i.clearDepth(le))},reset:function(){q=!1,Ft=null,Qt=null,de=null,Pt=!1}}}function s(){let q=!1,Pt=null,Ft=null,Qt=null,de=null,le=null,He=null,te=null,mn=null;return{setTest:function(ze){q||(ze?Se(i.STENCIL_TEST):Qe(i.STENCIL_TEST))},setMask:function(ze){Pt!==ze&&!q&&(i.stencilMask(ze),Pt=ze)},setFunc:function(ze,De,yn){(Ft!==ze||Qt!==De||de!==yn)&&(i.stencilFunc(ze,De,yn),Ft=ze,Qt=De,de=yn)},setOp:function(ze,De,yn){(le!==ze||He!==De||te!==yn)&&(i.stencilOp(ze,De,yn),le=ze,He=De,te=yn)},setLocked:function(ze){q=ze},setClear:function(ze){mn!==ze&&(i.clearStencil(ze),mn=ze)},reset:function(){q=!1,Pt=null,Ft=null,Qt=null,de=null,le=null,He=null,te=null,mn=null}}}let r=new e,a=new n,o=new s,c={},u=new WeakMap,f={},m={},x={},g=new WeakMap,w=[],I=null,v=!1,M=null,O=null,B=null,N=null,k=null,A=null,S=null,U=new Sn(0,0,0),nt=0,G=!1,ot=null,dt=null,it=null,_t=null,Tt=null,Bt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),bt=!1,$t=0,Ct=i.getParameter(i.VERSION);Ct.indexOf("WebGL")!==-1?($t=parseFloat(/^WebGL (\d)/.exec(Ct)[1]),bt=$t>=1):Ct.indexOf("OpenGL ES")!==-1&&($t=parseFloat(/^OpenGL ES (\d)/.exec(Ct)[1]),bt=$t>=2);let xt=null,ve={},Pe=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),Lt=new jn().fromArray(Pe),fe=new jn().fromArray(je);function Fe(q,Pt,Ft,Qt){let de=new Uint8Array(4),le=i.createTexture();i.bindTexture(q,le),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Ft;He++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Pt,0,i.RGBA,1,1,Qt,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(Pt+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return le}let Ie={};Ie[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(i.DEPTH_TEST),a.setFunc(Fa),we(!1),nn(Vu),Se(i.CULL_FACE),ce(ia);function Se(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function Qe(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function Yn(q,Pt){return q===i.FRAMEBUFFER?x[i.DRAW_FRAMEBUFFER]===Pt&&x[i.READ_FRAMEBUFFER]===Pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Pt),x[i.DRAW_FRAMEBUFFER]=Pt,x[i.READ_FRAMEBUFFER]=Pt,!0):x[q]===Pt?!1:(i.bindFramebuffer(q,Pt),x[q]=Pt,!0)}function Ve(q){return q===i.FRAMEBUFFER&&(q=i.DRAW_FRAMEBUFFER),x[q]||null}function Mn(q,Pt){let Ft=w,Qt=!1;if(q){Ft=g.get(Pt),Ft===void 0&&(Ft=[],g.set(Pt,Ft));let de=q.textures;if(Ft.length!==de.length||Ft[0]!==i.COLOR_ATTACHMENT0){for(let le=0,He=de.length;le<He;le++)Ft[le]=i.COLOR_ATTACHMENT0+le;Ft.length=de.length,Qt=!0}}else Ft[0]!==i.BACK&&(Ft[0]=i.BACK,Qt=!0);Qt&&i.drawBuffers(Ft)}function En(q){return I!==q?(i.useProgram(q),I=q,!0):!1}let qt={[sa]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[Gd]:i.FUNC_REVERSE_SUBTRACT};qt[Vd]=i.MIN,qt[Hd]=i.MAX;let ge={[Wd]:i.ZERO,[Xd]:i.ONE,[qd]:i.SRC_COLOR,[qu]:i.SRC_ALPHA,[jd]:i.SRC_ALPHA_SATURATE,[Jd]:i.DST_COLOR,[Zd]:i.DST_ALPHA,[Yd]:i.ONE_MINUS_SRC_COLOR,[Yu]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[$d]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[np]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(q,Pt,Ft,Qt,de,le,He,te,mn,ze){if(q===ia){v===!0&&(Qe(i.BLEND),v=!1);return}if(v===!1&&(Se(i.BLEND),v=!0),q!==zd){if(q!==M||ze!==G){if((O!==sa||k!==sa)&&(i.blendEquation(i.FUNC_ADD),O=sa,k=sa),ze)switch(q){case Ja:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFunc(i.ONE,i.ONE);break;case Wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:on("WebGLState: Invalid blending: ",q);break}else switch(q){case Ja:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wu:on("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:on("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:on("WebGLState: Invalid blending: ",q);break}B=null,N=null,A=null,S=null,U.set(0,0,0),nt=0,M=q,G=ze}return}de=de||Pt,le=le||Ft,He=He||Qt,(Pt!==O||de!==k)&&(i.blendEquationSeparate(qt[Pt],qt[de]),O=Pt,k=de),(Ft!==B||Qt!==N||le!==A||He!==S)&&(i.blendFuncSeparate(ge[Ft],ge[Qt],ge[le],ge[He]),B=Ft,N=Qt,A=le,S=He),(te.equals(U)===!1||mn!==nt)&&(i.blendColor(te.r,te.g,te.b,mn),U.copy(te),nt=mn),M=q,G=!1}function Ge(q,Pt){q.side===Ai?Qe(i.CULL_FACE):Se(i.CULL_FACE);let Ft=q.side===ki;Pt&&(Ft=!Ft),we(Ft),q.blending===Ja&&q.transparent===!1?ce(ia):ce(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Qt=q.stencilWrite;o.setTest(Qt),Qt&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Rn(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(q){ot!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),ot=q)}function nn(q){q!==Fd?(Se(i.CULL_FACE),q!==dt&&(q===Vu?i.cullFace(i.BACK):q===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qe(i.CULL_FACE),dt=q}function Je(q){q!==it&&(bt&&i.lineWidth(q),it=q)}function Rn(q,Pt,Ft){q?(Se(i.POLYGON_OFFSET_FILL),(_t!==Pt||Tt!==Ft)&&(_t=Pt,Tt=Ft,a.getReversed()&&(Pt=-Pt,Ft=-Ft),i.polygonOffset(Pt,Ft))):Qe(i.POLYGON_OFFSET_FILL)}function In(q){q?Se(i.SCISSOR_TEST):Qe(i.SCISSOR_TEST)}function Nn(q){q===void 0&&(q=i.TEXTURE0+Bt-1),xt!==q&&(i.activeTexture(q),xt=q)}function tt(q,Pt,Ft){Ft===void 0&&(xt===null?Ft=i.TEXTURE0+Bt-1:Ft=xt);let Qt=ve[Ft];Qt===void 0&&(Qt={type:void 0,texture:void 0},ve[Ft]=Qt),(Qt.type!==q||Qt.texture!==Pt)&&(xt!==Ft&&(i.activeTexture(Ft),xt=Ft),i.bindTexture(q,Pt||Ie[q]),Qt.type=q,Qt.texture=Pt)}function mi(){let q=ve[xt];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function wn(){try{i.compressedTexImage2D(...arguments)}catch(q){on("WebGLState:",q)}}function We(){try{i.compressedTexImage3D(...arguments)}catch(q){on("WebGLState:",q)}}function be(){try{i.texSubImage2D(...arguments)}catch(q){on("WebGLState:",q)}}function ui(){try{i.texSubImage3D(...arguments)}catch(q){on("WebGLState:",q)}}function sn(){try{i.compressedTexSubImage2D(...arguments)}catch(q){on("WebGLState:",q)}}function fn(){try{i.compressedTexSubImage3D(...arguments)}catch(q){on("WebGLState:",q)}}function z(){try{i.texStorage2D(...arguments)}catch(q){on("WebGLState:",q)}}function R(){try{i.texStorage3D(...arguments)}catch(q){on("WebGLState:",q)}}function vt(){try{i.texImage2D(...arguments)}catch(q){on("WebGLState:",q)}}function jt(){try{i.texImage3D(...arguments)}catch(q){on("WebGLState:",q)}}function Xt(q){return m[q]!==void 0?m[q]:i.getParameter(q)}function ye(q,Pt){m[q]!==Pt&&(i.pixelStorei(q,Pt),m[q]=Pt)}function re(q){Lt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),Lt.copy(q))}function zt(q){fe.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),fe.copy(q))}function kt(q,Pt){let Ft=u.get(Pt);Ft===void 0&&(Ft=new WeakMap,u.set(Pt,Ft));let Qt=Ft.get(q);Qt===void 0&&(Qt=i.getUniformBlockIndex(Pt,q.name),i.uniformBlockBinding(Pt,Qt,Qt),Ft.set(q,Qt))}function Te(q,Pt,Ft){let de=u.get(Pt).get(q);c[de]!==Ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,Ft),c[de]=Ft)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},xt=null,ve={},x={},c={},g=new WeakMap,w=[],I=null,v=!1,M=null,O=null,B=null,N=null,k=null,A=null,S=null,U=new Sn(0,0,0),nt=0,G=!1,ot=null,dt=null,it=null,_t=null,Tt=null,Lt.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Qe,bindFramebuffer:Yn,getBoundFramebuffer:Ve,drawBuffers:Mn,useProgram:En,setBlending:ce,setMaterial:Ge,setFlipSided:we,setCullFace:nn,setLineWidth:Je,setPolygonOffset:Rn,setScissorTest:In,activeTexture:Nn,bindTexture:tt,unbindTexture:mi,compressedTexImage2D:wn,compressedTexImage3D:We,texImage2D:vt,texImage3D:jt,pixelStorei:ye,getParameter:Xt,updateUBOMapping:kt,uniformBlockBinding:Te,texStorage2D:z,texStorage3D:R,texSubImage2D:be,texSubImage3D:ui,compressedTexSubImage2D:sn,compressedTexSubImage3D:fn,scissor:re,viewport:zt,reset:Ee}}function _v(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new oe,f=new WeakMap,m=new Set,x,g=new WeakMap,w=new Set,I=new FinalizationRegistry(z=>w.delete(z)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(z,R){return v?new OffscreenCanvas(z,R):Ro("canvas")}function O(z,R,vt){let jt=1,Xt=fn(z);if((Xt.width>vt||Xt.height>vt)&&(jt=vt/Math.max(Xt.width,Xt.height)),jt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ye=Math.floor(jt*Xt.width),re=Math.floor(jt*Xt.height);x===void 0&&(x=M(ye,re));let zt=R?M(ye,re):x;return zt.width=ye,zt.height=re,zt.getContext("2d").drawImage(z,0,0,ye,re),pn("WebGLRenderer: Texture has been resized from ("+Xt.width+"x"+Xt.height+") to ("+ye+"x"+re+")."),zt}else return"data"in z&&pn("WebGLRenderer: Image in DataTexture is too big ("+Xt.width+"x"+Xt.height+")."),z;return z}function B(z){return z.type===hs&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function N(z){i.generateMipmap(z)}function k(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(z,R,vt,jt,Xt,ye=!1){if(z!==null){if(i[z]!==void 0)return i[z];pn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let re;jt&&(re=t.get("EXT_texture_norm16"),re||pn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let zt=R;if(R===i.RED&&(vt===i.FLOAT&&(zt=i.R32F),vt===i.HALF_FLOAT&&(zt=i.R16F),vt===i.UNSIGNED_BYTE&&(zt=i.R8),vt===i.UNSIGNED_SHORT&&re&&(zt=re.R16_EXT),vt===i.SHORT&&re&&(zt=re.R16_SNORM_EXT)),R===i.RED_INTEGER&&(vt===i.UNSIGNED_BYTE&&(zt=i.R8UI),vt===i.UNSIGNED_SHORT&&(zt=i.R16UI),vt===i.UNSIGNED_INT&&(zt=i.R32UI),vt===i.BYTE&&(zt=i.R8I),vt===i.SHORT&&(zt=i.R16I),vt===i.INT&&(zt=i.R32I)),R===i.RG&&(vt===i.FLOAT&&(zt=i.RG32F),vt===i.HALF_FLOAT&&(zt=i.RG16F),vt===i.UNSIGNED_BYTE&&(zt=i.RG8),vt===i.UNSIGNED_SHORT&&re&&(zt=re.RG16_EXT),vt===i.SHORT&&re&&(zt=re.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(vt===i.UNSIGNED_BYTE&&(zt=i.RG8UI),vt===i.UNSIGNED_SHORT&&(zt=i.RG16UI),vt===i.UNSIGNED_INT&&(zt=i.RG32UI),vt===i.BYTE&&(zt=i.RG8I),vt===i.SHORT&&(zt=i.RG16I),vt===i.INT&&(zt=i.RG32I)),R===i.RGB_INTEGER&&(vt===i.UNSIGNED_BYTE&&(zt=i.RGB8UI),vt===i.UNSIGNED_SHORT&&(zt=i.RGB16UI),vt===i.UNSIGNED_INT&&(zt=i.RGB32UI),vt===i.BYTE&&(zt=i.RGB8I),vt===i.SHORT&&(zt=i.RGB16I),vt===i.INT&&(zt=i.RGB32I)),R===i.RGBA_INTEGER&&(vt===i.UNSIGNED_BYTE&&(zt=i.RGBA8UI),vt===i.UNSIGNED_SHORT&&(zt=i.RGBA16UI),vt===i.UNSIGNED_INT&&(zt=i.RGBA32UI),vt===i.BYTE&&(zt=i.RGBA8I),vt===i.SHORT&&(zt=i.RGBA16I),vt===i.INT&&(zt=i.RGBA32I)),R===i.RGB&&(vt===i.UNSIGNED_SHORT&&re&&(zt=re.RGB16_EXT),vt===i.SHORT&&re&&(zt=re.RGB16_SNORM_EXT),vt===i.UNSIGNED_INT_5_9_9_9_REV&&(zt=i.RGB9_E5),vt===i.UNSIGNED_INT_10F_11F_11F_REV&&(zt=i.R11F_G11F_B10F)),R===i.RGBA){let kt=ye?Eo:Bn.getTransfer(Xt);vt===i.FLOAT&&(zt=i.RGBA32F),vt===i.HALF_FLOAT&&(zt=i.RGBA16F),vt===i.UNSIGNED_BYTE&&(zt=kt===qn?i.SRGB8_ALPHA8:i.RGBA8),vt===i.UNSIGNED_SHORT&&re&&(zt=re.RGBA16_EXT),vt===i.SHORT&&re&&(zt=re.RGBA16_SNORM_EXT),vt===i.UNSIGNED_SHORT_4_4_4_4&&(zt=i.RGBA4),vt===i.UNSIGNED_SHORT_5_5_5_1&&(zt=i.RGB5_A1)}return(zt===i.R16F||zt===i.R32F||zt===i.RG16F||zt===i.RG32F||zt===i.RGBA16F||zt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),zt}function S(z,R){let vt;return z?R===null||R===Ds||R===aa?vt=i.DEPTH24_STENCIL8:R===hs?vt=i.DEPTH32F_STENCIL8:R===Ka&&(vt=i.DEPTH24_STENCIL8,pn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ds||R===aa?vt=i.DEPTH_COMPONENT24:R===hs?vt=i.DEPTH_COMPONENT32F:R===Ka&&(vt=i.DEPTH_COMPONENT16),vt}function U(z,R){return B(z)===!0||z.isFramebufferTexture&&z.minFilter!==xi&&z.minFilter!==Bi?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function nt(z){let R=new WeakRef(z);n.get(z).__ref=R,w.add(R),I.register(z,R,R)}function G(z){let R=n.get(z).__ref;R!==void 0&&(w.delete(R),I.unregister(R))}function ot(z){it(z.target)}function dt(z){_t(z.target)}function it(z){z.removeEventListener("dispose",ot),G(z),Bt(z),z.isVideoTexture&&f.delete(z),z.isHTMLTexture&&m.delete(z)}function _t(z){z.removeEventListener("dispose",dt),G(z),$t(z)}function Tt(){for(let z of w){let R=z.deref();R!==void 0&&(R.isRenderTarget===!0?_t(R):it(R))}w.clear(),m.clear()}function Bt(z){let R=n.get(z);if(R.__webglInit===void 0)return;let vt=z.source,jt=g.get(vt);if(jt){let Xt=jt[R.__cacheKey];Xt.usedTimes--,Xt.usedTimes===0&&bt(z),Object.keys(jt).length===0&&g.delete(vt)}n.remove(z)}function bt(z){let R=n.get(z);i.deleteTexture(R.__webglTexture);let vt=z.source,jt=g.get(vt);delete jt[R.__cacheKey],a.memory.textures--}function $t(z){let R=n.get(z);R.__depthDisposeCallback&&R.__depthDisposeCallback();let vt=z.depthTexture;if(vt&&vt.renderTarget===z&&it(vt),z.isWebGLCubeRenderTarget)for(let Xt=0;Xt<6;Xt++){if(Array.isArray(R.__webglFramebuffer[Xt]))for(let ye=0;ye<R.__webglFramebuffer[Xt].length;ye++)i.deleteFramebuffer(R.__webglFramebuffer[Xt][ye]);else i.deleteFramebuffer(R.__webglFramebuffer[Xt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Xt])}else{if(Array.isArray(R.__webglFramebuffer))for(let Xt=0;Xt<R.__webglFramebuffer.length;Xt++)i.deleteFramebuffer(R.__webglFramebuffer[Xt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Xt=0;Xt<R.__webglColorRenderbuffer.length;Xt++)R.__webglColorRenderbuffer[Xt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Xt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let jt=z.textures;for(let Xt=0,ye=jt.length;Xt<ye;Xt++){let re=n.get(jt[Xt]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(jt[Xt])}n.remove(z)}let Ct=0;function xt(){Ct=0}function ve(){return Ct}function Pe(z){Ct=z}function je(){let z=Ct;return z>=s.maxTextures&&pn("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),Ct+=1,z}function Lt(z){let R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.mipmapsAutoUpdate),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function fe(z,R){let vt=n.get(z);if(z.isVideoTexture&&ui(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&vt.__version!==z.version){let jt=z.image;if(jt===null)pn("WebGLRenderer: Texture marked for update but no image data found.");else if(jt.complete===!1)pn("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(vt,z,R);return}}else z.isExternalTexture&&(vt.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture,i.TEXTURE0+R)}function Fe(z,R){let vt=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&vt.__version!==z.version){ce(vt,z,R);return}else z.isExternalTexture&&(vt.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,vt.__webglTexture,i.TEXTURE0+R)}function Ie(z,R){let vt=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&vt.__version!==z.version){ce(vt,z,R);return}e.bindTexture(i.TEXTURE_3D,vt.__webglTexture,i.TEXTURE0+R)}function Se(z,R){let vt=n.get(z);if(z.version>0&&vt.__version!==z.version){Ge(vt,z,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture,i.TEXTURE0+R)}let Qe={[Zr]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[vc]:i.MIRRORED_REPEAT},Yn={[xi]:i.NEAREST,[$c]:i.NEAREST_MIPMAP_NEAREST,[ef]:i.NEAREST_MIPMAP_LINEAR,[Bi]:i.LINEAR,[rp]:i.LINEAR_MIPMAP_NEAREST,[ra]:i.LINEAR_MIPMAP_LINEAR},Ve={[cp]:i.NEVER,[uf]:i.ALWAYS,[hp]:i.LESS,[cf]:i.LEQUAL,[up]:i.EQUAL,[hf]:i.GEQUAL,[fp]:i.GREATER,[dp]:i.NOTEQUAL};function Mn(z,R){let vt=R.magFilter,jt=R.minFilter;if(R.type===hs&&R.format!==Xs&&R.format!==js&&t.has("OES_texture_float_linear")===!1&&((vt!==xi||jt!==xi&&jt!==$c)&&Ws("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),vt=xi,jt=jt!==xi&&jt!==Bi&&R.mipmaps.length>0?$c:xi),i.texParameteri(z,i.TEXTURE_WRAP_S,Qe[R.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Qe[R.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Qe[R.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Yn[vt]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Yn[jt]),R.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Ve[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===xi||R.minFilter!==ef&&R.minFilter!==ra||R.type===hs&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Xt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,Xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function En(z,R){let vt=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",ot),nt(R));let jt=R.source,Xt=g.get(jt);Xt===void 0&&(Xt={},g.set(jt,Xt));let ye=Lt(R);if(ye!==z.__cacheKey){Xt[ye]===void 0&&(Xt[ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,vt=!0),Xt[ye].usedTimes++;let re=Xt[z.__cacheKey];re!==void 0&&(Xt[z.__cacheKey].usedTimes--,re.usedTimes===0&&bt(R)),z.__cacheKey=ye,z.__webglTexture=Xt[ye].texture}return vt}function qt(z,R,vt){return Math.floor(Math.floor(z/vt)/R)}function ge(z,R,vt,jt){let ye=z.updateRanges;if(ye.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,vt,jt,R.data);else{ye.sort((Ee,q)=>Ee.start-q.start);let re=0;for(let Ee=1;Ee<ye.length;Ee++){let q=ye[re],Pt=ye[Ee],Ft=q.start+q.count,Qt=qt(Pt.start,R.width,4),de=qt(q.start,R.width,4);Pt.start<=Ft+1&&Qt===de&&qt(Pt.start+Pt.count-1,R.width,4)===Qt?q.count=Math.max(q.count,Pt.start+Pt.count-q.start):(++re,ye[re]=Pt)}ye.length=re+1;let zt=e.getParameter(i.UNPACK_ROW_LENGTH),kt=e.getParameter(i.UNPACK_SKIP_PIXELS),Te=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ee=0,q=ye.length;Ee<q;Ee++){let Pt=ye[Ee],Ft=Math.floor(Pt.start/4),Qt=Math.ceil(Pt.count/4),de=Ft%R.width,le=Math.floor(Ft/R.width),He=Qt,te=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,de),e.pixelStorei(i.UNPACK_SKIP_ROWS,le),e.texSubImage2D(i.TEXTURE_2D,0,de,le,He,te,vt,jt,R.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,zt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function ce(z,R,vt){let jt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(jt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(jt=i.TEXTURE_3D);let Xt=En(z,R),ye=R.source;e.bindTexture(jt,z.__webglTexture,i.TEXTURE0+vt);let re=n.get(ye);if(ye.version!==re.__version||Xt===!0){if(e.activeTexture(i.TEXTURE0+vt),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let te=Bn.getPrimaries(Bn.workingColorSpace),mn=R.colorSpace===gr?null:Bn.getPrimaries(R.colorSpace),ze=R.colorSpace===gr||te===mn?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let kt=O(R.image,!1,s.maxTextureSize);kt=sn(R,kt);let Te=r.convert(R.format,R.colorSpace),Ee=r.convert(R.type),q=A(R.internalFormat,Te,Ee,R.normalized,R.colorSpace,R.isVideoTexture);Mn(jt,R);let Pt,Ft=R.mipmaps,Qt=R.isVideoTexture!==!0,de=re.__version===void 0||Xt===!0,le=ye.dataReady,He=U(R,kt);if(R.isDepthTexture)q=S(R.format===js,R.type),de&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,q,kt.width,kt.height):e.texImage2D(i.TEXTURE_2D,0,q,kt.width,kt.height,0,Te,Ee,null));else if(R.isDataTexture)if(Ft.length>0){Qt&&de&&e.texStorage2D(i.TEXTURE_2D,He,q,Ft[0].width,Ft[0].height);for(let te=0,mn=Ft.length;te<mn;te++)Pt=Ft[te],Qt?le&&e.texSubImage2D(i.TEXTURE_2D,te,0,0,Pt.width,Pt.height,Te,Ee,Pt.data):e.texImage2D(i.TEXTURE_2D,te,q,Pt.width,Pt.height,0,Te,Ee,Pt.data);R.generateMipmaps=!1}else Qt?(de&&e.texStorage2D(i.TEXTURE_2D,He,q,kt.width,kt.height),le&&ge(R,kt,Te,Ee)):e.texImage2D(i.TEXTURE_2D,0,q,kt.width,kt.height,0,Te,Ee,kt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Qt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,He,q,Ft[0].width,Ft[0].height,kt.depth);for(let te=0,mn=Ft.length;te<mn;te++)if(Pt=Ft[te],R.format!==Us)if(Te!==null)if(Qt){if(le)if(R.layerUpdates.size>0){let ze=vf(Pt.width,Pt.height,R.format,R.type);for(let De of R.layerUpdates){let yn=Pt.data.subarray(De*ze/Pt.data.BYTES_PER_ELEMENT,(De+1)*ze/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,De,Pt.width,Pt.height,1,Te,yn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Pt.width,Pt.height,kt.depth,Te,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,q,Pt.width,Pt.height,kt.depth,0,Pt.data,0,0);else pn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?le&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Pt.width,Pt.height,kt.depth,Te,Ee,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,te,q,Pt.width,Pt.height,kt.depth,0,Te,Ee,Pt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Qt&&de&&e.texStorage2D(i.TEXTURE_2D,He,q,Ft[0].width,Ft[0].height);for(let te=0,mn=Ft.length;te<mn;te++)Pt=Ft[te],R.format!==Us?Te!==null?Qt?le&&e.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,Pt.width,Pt.height,Te,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,te,q,Pt.width,Pt.height,0,Pt.data):pn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?le&&e.texSubImage2D(i.TEXTURE_2D,te,0,0,Pt.width,Pt.height,Te,Ee,Pt.data):e.texImage2D(i.TEXTURE_2D,te,q,Pt.width,Pt.height,0,Te,Ee,Pt.data)}else if(R.isDataArrayTexture)if(Qt){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,He,q,kt.width,kt.height,kt.depth),le)if(R.layerUpdates.size>0){let te=vf(kt.width,kt.height,R.format,R.type);for(let mn of R.layerUpdates){let ze=kt.data.subarray(mn*te/kt.data.BYTES_PER_ELEMENT,(mn+1)*te/kt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mn,kt.width,kt.height,1,Te,Ee,ze)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,kt.width,kt.height,kt.depth,Te,Ee,kt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,q,kt.width,kt.height,kt.depth,0,Te,Ee,kt.data);else if(R.isData3DTexture)Qt?(de&&e.texStorage3D(i.TEXTURE_3D,He,q,kt.width,kt.height,kt.depth),le&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,kt.width,kt.height,kt.depth,Te,Ee,kt.data)):e.texImage3D(i.TEXTURE_3D,0,q,kt.width,kt.height,kt.depth,0,Te,Ee,kt.data);else if(R.isFramebufferTexture){if(de)if(Qt)e.texStorage2D(i.TEXTURE_2D,He,q,kt.width,kt.height);else{let te=kt.width,mn=kt.height;for(let ze=0;ze<He;ze++)e.texImage2D(i.TEXTURE_2D,ze,q,te,mn,0,Te,Ee,null),te>>=1,mn>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),kt.hasAttribute("drawable")||kt.setAttribute("drawable",""),kt.parentNode!==te){te.appendChild(kt),m.add(R),te.onpaint=yn=>{let fi=yn.changedElements;for(let bn of m)fi.includes(bn.image)&&(bn.needsUpdate=!0)},te.requestPaint();return}let mn;try{mn=te.getElementImageDefaultSize(kt)}catch(yn){if(yn.name!=="InvalidStateError")throw yn;te.requestPaint();return}let ze=Math.ceil(mn.width),De=Math.ceil(mn.height);if(ze===0||De===0)return;(de||z.__width!==ze||z.__height!==De)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,De,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=ze,z.__height=De),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,kt,{width:ze,height:De}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Qt&&de){let te=fn(Ft[0]);e.texStorage2D(i.TEXTURE_2D,He,q,te.width,te.height)}for(let te=0,mn=Ft.length;te<mn;te++)Pt=Ft[te],Qt?le&&e.texSubImage2D(i.TEXTURE_2D,te,0,0,Te,Ee,Pt):e.texImage2D(i.TEXTURE_2D,te,q,Te,Ee,Pt);R.generateMipmaps=!1}else if(Qt){if(de){let te=fn(kt);e.texStorage2D(i.TEXTURE_2D,He,q,te.width,te.height)}le&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ee,kt)}else e.texImage2D(i.TEXTURE_2D,0,q,Te,Ee,kt);B(R)&&R.mipmapsAutoUpdate===!0&&N(jt),re.__version=ye.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function Ge(z,R,vt){if(R.image.length!==6)return;let jt=En(z,R),Xt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+vt);let ye=n.get(Xt);if(Xt.version!==ye.__version||jt===!0){e.activeTexture(i.TEXTURE0+vt);let re=Bn.getPrimaries(Bn.workingColorSpace),zt=R.colorSpace===gr?null:Bn.getPrimaries(R.colorSpace),kt=R.colorSpace===gr||re===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Te=R.isCompressedTexture||R.image[0].isCompressedTexture,Ee=R.image[0]&&R.image[0].isDataTexture,q=[];for(let De=0;De<6;De++)!Te&&!Ee?q[De]=O(R.image[De],!0,s.maxCubemapSize):q[De]=Ee?R.image[De].image:R.image[De],q[De]=sn(R,q[De]);let Pt=q[0],Ft=r.convert(R.format,R.colorSpace),Qt=r.convert(R.type),de=A(R.internalFormat,Ft,Qt,R.normalized,R.colorSpace),le=R.isVideoTexture!==!0,He=ye.__version===void 0||jt===!0,te=Xt.dataReady,mn=U(R,Pt);Mn(i.TEXTURE_CUBE_MAP,R);let ze;if(R.isDepthTexture){if(de=S(R.format===js,R.type),He)if(le)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,Pt.width,Pt.height);else for(let De=0;De<6;De++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,de,Pt.width,Pt.height,0,Ft,Qt,null)}else if(Te){le&&He&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mn,de,Pt.width,Pt.height);for(let De=0;De<6;De++){ze=q[De].mipmaps;for(let yn=0;yn<ze.length;yn++){let fi=ze[yn];R.format!==Us?Ft!==null?le?te&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yn,0,0,fi.width,fi.height,Ft,fi.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yn,de,fi.width,fi.height,0,fi.data):pn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yn,0,0,fi.width,fi.height,Ft,Qt,fi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yn,de,fi.width,fi.height,0,Ft,Qt,fi.data)}}}else{if(ze=R.mipmaps,le&&He){ze.length>0&&mn++;let De=fn(q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mn,de,De.width,De.height)}for(let De=0;De<6;De++)if(Ee){le?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,q[De].width,q[De].height,Ft,Qt,q[De].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,de,q[De].width,q[De].height,0,Ft,Qt,q[De].data);for(let yn=0;yn<ze.length;yn++){let bn=ze[yn].image[De].image;le?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yn+1,0,0,bn.width,bn.height,Ft,Qt,bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yn+1,de,bn.width,bn.height,0,Ft,Qt,bn.data)}}else{le?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Ft,Qt,q[De]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,de,Ft,Qt,q[De]);for(let yn=0;yn<ze.length;yn++){let fi=ze[yn];le?te&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yn+1,0,0,Ft,Qt,fi.image[De]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yn+1,de,Ft,Qt,fi.image[De])}}}B(R)&&R.mipmapsAutoUpdate===!0&&N(i.TEXTURE_CUBE_MAP),ye.__version=Xt.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function we(z,R,vt,jt,Xt,ye){let re=r.convert(vt.format,vt.colorSpace),zt=r.convert(vt.type),kt=A(vt.internalFormat,re,zt,vt.normalized,vt.colorSpace),Te=n.get(R),Ee=n.get(vt);if(Ee.__renderTarget=R,!Te.__hasExternalTextures){let q=Math.max(1,R.width>>ye),Pt=Math.max(1,R.height>>ye);Xt===i.TEXTURE_3D||Xt===i.TEXTURE_2D_ARRAY?e.texImage3D(Xt,ye,kt,q,Pt,R.depth,0,re,zt,null):e.texImage2D(Xt,ye,kt,q,Pt,0,re,zt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),be(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,jt,Xt,Ee.__webglTexture,0,We(R)):(Xt===i.TEXTURE_2D||Xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,jt,Xt,Ee.__webglTexture,ye),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nn(z,R,vt){if(i.bindRenderbuffer(i.RENDERBUFFER,z),R.depthBuffer){let jt=R.depthTexture,Xt=jt&&jt.isDepthTexture?jt.type:null,ye=S(R.stencilBuffer,Xt),re=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(R),ye,R.width,R.height):vt?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(R),ye,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ye,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,z)}else{let jt=R.textures;for(let Xt=0;Xt<jt.length;Xt++){let ye=jt[Xt],re=r.convert(ye.format,ye.colorSpace),zt=r.convert(ye.type),kt=A(ye.internalFormat,re,zt,ye.normalized,ye.colorSpace);be(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(R),kt,R.width,R.height):vt?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(R),kt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,kt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(z,R,vt){let jt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Xt=n.get(R.depthTexture);Xt.__renderTarget=R;let ye=jt?R.depthTexture.image[0]:R.depthTexture.image;(!Xt.__webglTexture||ye.width!==R.width||ye.height!==R.height)&&(ye.width=R.width,ye.height=R.height,R.depthTexture.needsUpdate=!0),jt?Se(R.depthTexture,0):fe(R.depthTexture,0);let re=Xt.__webglTexture,zt=We(R),kt=jt?i.TEXTURE_CUBE_MAP_POSITIVE_X+vt:i.TEXTURE_2D,Te=R.depthTexture.format===js?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Xs)be(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,kt,re,0,zt):i.framebufferTexture2D(i.FRAMEBUFFER,Te,kt,re,0);else if(R.depthTexture.format===js)be(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,kt,re,0,zt):i.framebufferTexture2D(i.FRAMEBUFFER,Te,kt,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rn(z){let R=n.get(z),vt=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){let jt=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),jt){let Xt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,jt.removeEventListener("dispose",Xt)};jt.addEventListener("dispose",Xt),R.__depthDisposeCallback=Xt}R.__boundDepthTexture=jt}if(z.depthTexture&&!R.__autoAllocateDepthBuffer)if(vt)for(let jt=0;jt<6;jt++)Je(R.__webglFramebuffer[jt],z,jt);else z.texture.mipmaps.length>0?Je(R.__webglFramebuffer[0],z,0):Je(R.__webglFramebuffer,z,0);else if(vt){R.__webglDepthbuffer=[];for(let jt=0;jt<6;jt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[jt]),R.__webglDepthbuffer[jt]===void 0)R.__webglDepthbuffer[jt]=i.createRenderbuffer(),nn(R.__webglDepthbuffer[jt],z,!1);else{let Xt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=R.__webglDepthbuffer[jt];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,ye)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),nn(R.__webglDepthbuffer,z,!1);else{let Xt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,ye)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(z,R,vt){let jt=n.get(z);R!==void 0&&we(jt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),vt!==void 0&&Rn(z)}function Nn(z){let R=z.texture,vt=n.get(z),jt=n.get(R);z.addEventListener("dispose",dt),nt(z);let Xt=z.textures,ye=z.isWebGLCubeRenderTarget===!0,re=Xt.length>1;if(re||(jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture()),jt.__version=R.version,a.memory.textures++),ye){vt.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(R.mipmaps.length>0){vt.__webglFramebuffer[zt]=[];for(let kt=0;kt<R.mipmaps.length;kt++)vt.__webglFramebuffer[zt][kt]=i.createFramebuffer()}else vt.__webglFramebuffer[zt]=i.createFramebuffer()}else{if(R.mipmaps.length>0){vt.__webglFramebuffer=[];for(let zt=0;zt<R.mipmaps.length;zt++)vt.__webglFramebuffer[zt]=i.createFramebuffer()}else vt.__webglFramebuffer=i.createFramebuffer();if(re)for(let zt=0,kt=Xt.length;zt<kt;zt++){let Te=n.get(Xt[zt]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&be(z)===!1){vt.__webglMultisampledFramebuffer=i.createFramebuffer(),vt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer);for(let zt=0;zt<Xt.length;zt++){let kt=Xt[zt];vt.__webglColorRenderbuffer[zt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,vt.__webglColorRenderbuffer[zt]);let Te=r.convert(kt.format,kt.colorSpace),Ee=r.convert(kt.type),q=A(kt.internalFormat,Te,Ee,kt.normalized,kt.colorSpace,z.isXRRenderTarget===!0),Pt=We(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,q,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[zt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(vt.__webglDepthRenderbuffer=i.createRenderbuffer(),nn(vt.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){e.bindTexture(i.TEXTURE_CUBE_MAP,jt.__webglTexture),Mn(i.TEXTURE_CUBE_MAP,R);for(let zt=0;zt<6;zt++)if(R.mipmaps.length>0)for(let kt=0;kt<R.mipmaps.length;kt++)we(vt.__webglFramebuffer[zt][kt],z,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,kt);else we(vt.__webglFramebuffer[zt],z,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);B(R)?N(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(re){for(let zt=0,kt=Xt.length;zt<kt;zt++){let Te=Xt[zt],Ee=n.get(Te),q=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(q=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,Ee.__webglTexture),Mn(q,Te),we(vt.__webglFramebuffer,z,Te,i.COLOR_ATTACHMENT0+zt,q,0),B(Te)&&N(q)}e.unbindTexture()}else{let zt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(zt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(zt,jt.__webglTexture),Mn(zt,R),R.mipmaps.length>0)for(let kt=0;kt<R.mipmaps.length;kt++)we(vt.__webglFramebuffer[kt],z,R,i.COLOR_ATTACHMENT0,zt,kt);else we(vt.__webglFramebuffer,z,R,i.COLOR_ATTACHMENT0,zt,0);B(R)?N(zt):R.mipmaps.length>0&&i.texParameteri(zt,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&Rn(z)}function tt(z){let R=z.textures;for(let vt=0,jt=R.length;vt<jt;vt++){let Xt=R[vt];if(B(Xt)&&Xt.mipmapsAutoUpdate===!0){let ye=k(z),re=n.get(Xt).__webglTexture;e.bindTexture(ye,re),N(ye),e.unbindTexture()}}}let mi=[];function wn(z){if(z.samples>0){if(be(z)===!1){let R=z.textures,vt=z.width,jt=z.height,Xt=i.COLOR_BUFFER_BIT,ye=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(z),zt=R.length>1;if(zt)for(let Te=0;Te<R.length;Te++)e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Te=0;Te<R.length;Te++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Xt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Xt|=i.STENCIL_BUFFER_BIT)),zt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[Te]);let Ee=n.get(R[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,vt,jt,0,0,vt,jt,Xt,i.NEAREST),c===!0&&(mi.length=0,mi.push(i.COLOR_ATTACHMENT0+Te),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&mi.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mi))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),zt)for(let Te=0;Te<R.length;Te++){e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,re.__webglColorRenderbuffer[Te]);let Ee=n.get(R[Te]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&c){let R=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function We(z){return Math.min(s.maxSamples,z.samples)}function be(z){let R=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ui(z){let R=a.render.frame;f.get(z)!==R&&(f.set(z,R),z.update())}function sn(z,R){let vt=z.colorSpace,jt=z.format,Xt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||vt!==Ao&&vt!==gr&&(Bn.getTransfer(vt)===qn?(jt!==Us||Xt!==ts)&&pn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):on("WebGLTextures: Unsupported texture color space:",vt)),R}function fn(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(u.width=z.naturalWidth||z.width,u.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(u.width=z.displayWidth,u.height=z.displayHeight):(u.width=z.width,u.height=z.height),u}this.allocateTextureUnit=je,this.resetTextureUnits=xt,this.getTextureUnits=ve,this.setTextureUnits=Pe,this.setTexture2D=fe,this.setTexture2DArray=Fe,this.setTexture3D=Ie,this.setTextureCube=Se,this.rebindTextures=In,this.setupRenderTarget=Nn,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=wn,this.setupDepthRenderbuffer=Rn,this.setupFrameBufferTexture=we,this.useMultisampledRTT=be,this.dispose=Tt}function vv(i,t){function e(n,s=gr){let r,a=Bn.getTransfer(s);if(n===ts)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===af)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nf)return i.BYTE;if(n===sf)return i.SHORT;if(n===Ka)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===Ds)return i.UNSIGNED_INT;if(n===hs)return i.FLOAT;if(n===Ns)return i.HALF_FLOAT;if(n===of)return i.ALPHA;if(n===lf)return i.RGB;if(n===Us)return i.RGBA;if(n===Xs)return i.DEPTH_COMPONENT;if(n===js)return i.DEPTH_STENCIL;if(n===Qc)return i.RED;if(n===th)return i.RED_INTEGER;if(n===Lr)return i.RG;if(n===eh)return i.RG_INTEGER;if(n===nh)return i.RGBA_INTEGER;if(n===rl||n===al||n===ol||n===ll)if(a===qn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ih||n===sh||n===rh||n===ah)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oh||n===lh||n===ch||n===hh||n===uh||n===cl||n===fh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oh||n===lh)return a===qn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ch)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hh)return r.COMPRESSED_R11_EAC;if(n===uh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cl)return r.COMPRESSED_RG11_EAC;if(n===fh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===vh||n===yh||n===Mh||n===bh||n===Sh||n===wh||n===Th||n===Ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dh)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ph)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mh)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gh)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xh)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_h)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vh)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yh)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mh)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bh)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sh)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wh)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Th)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ah)return a===qn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eh||n===Rh||n===Ch)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Eh)return a===qn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===Ih||n===hl||n===Lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===aa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`,Cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bs({vertexShader:yv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ri(new ta(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pf=class extends qs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,u=null,f=null,m=null,x=null,g=null,w=null,I=typeof XRWebGLBinding<"u",v=new Cf,M={},O=e.getContextAttributes(),B=null,N=null,k=[],A=[],S=new oe,U=null,nt=null,G=new Ji;G.viewport=new jn;let ot=new Ji;ot.viewport=new jn;let dt=[G,ot],it=new Yc,_t=null,Tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Lt){let fe=k[Lt];return fe===void 0&&(fe=new Ga,k[Lt]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Lt){let fe=k[Lt];return fe===void 0&&(fe=new Ga,k[Lt]=fe),fe.getGripSpace()},this.getHand=function(Lt){let fe=k[Lt];return fe===void 0&&(fe=new Ga,k[Lt]=fe),fe.getHandSpace()};function Bt(Lt){let fe=A.indexOf(Lt.inputSource);if(fe===-1)return;let Fe=k[fe];Fe!==void 0&&(Fe.update(Lt.inputSource,Lt.frame,u||a),Fe.dispatchEvent({type:Lt.type,data:Lt.inputSource}))}function bt(){s.removeEventListener("select",Bt),s.removeEventListener("selectstart",Bt),s.removeEventListener("selectend",Bt),s.removeEventListener("squeeze",Bt),s.removeEventListener("squeezestart",Bt),s.removeEventListener("squeezeend",Bt),s.removeEventListener("end",bt),s.removeEventListener("inputsourceschange",$t);for(let Lt=0;Lt<k.length;Lt++){let fe=A[Lt];fe!==null&&(A[Lt]=null,k[Lt].disconnect(fe))}_t=null,Tt=null,v.reset();for(let Lt in M)delete M[Lt];if(t.setRenderTarget(B),g=null,x=null,m=null,s=null,N=null,je.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(S.width,S.height,!1),nt!==null){let Lt=nt.camera;Lt.fov=nt.fov,Lt.zoom=nt.zoom,Lt.updateProjectionMatrix(),nt=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Lt){r=Lt,n.isPresenting===!0&&pn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Lt){o=Lt,n.isPresenting===!0&&pn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Lt){u=Lt},this.getBaseLayer=function(){return x!==null?x:g},this.getBinding=function(){return m===null&&I&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(Lt){if(s=Lt,s!==null){if(B=t.getRenderTarget(),s.addEventListener("select",Bt),s.addEventListener("selectstart",Bt),s.addEventListener("selectend",Bt),s.addEventListener("squeeze",Bt),s.addEventListener("squeezestart",Bt),s.addEventListener("squeezeend",Bt),s.addEventListener("end",bt),s.addEventListener("inputsourceschange",$t),O.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(S),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Ie=null,Se=null;O.depth&&(Se=O.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Fe=O.stencil?js:Xs,Ie=O.stencil?aa:Ds);let Qe={colorFormat:e.RGBA8,depthFormat:Se,scaleFactor:r};m=this.getBinding(),x=m.createProjectionLayer(Qe),s.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),N=new as(x.textureWidth,x.textureHeight,{format:Us,type:ts,depthTexture:new fr(x.textureWidth,x.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:O.stencil,colorSpace:t.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let Fe={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Fe),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),N=new as(g.framebufferWidth,g.framebufferHeight,{format:Us,type:ts,colorSpace:t.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $t(Lt){for(let fe=0;fe<Lt.removed.length;fe++){let Fe=Lt.removed[fe],Ie=A.indexOf(Fe);Ie>=0&&(A[Ie]=null,k[Ie].disconnect(Fe))}for(let fe=0;fe<Lt.added.length;fe++){let Fe=Lt.added[fe],Ie=A.indexOf(Fe);if(Ie===-1){for(let Qe=0;Qe<k.length;Qe++)if(Qe>=A.length){A.push(Fe),Ie=Qe;break}else if(A[Qe]===null){A[Qe]=Fe,Ie=Qe;break}if(Ie===-1)break}let Se=k[Ie];Se&&Se.connect(Fe)}}function Ct(Lt,fe){fe===null?Lt.matrixWorld.copy(Lt.matrix):Lt.matrixWorld.multiplyMatrices(fe.matrixWorld,Lt.matrix),Lt.matrixWorldInverse.copy(Lt.matrixWorld).invert()}this.updateCamera=function(Lt){if(s===null)return;let fe=Lt.near,Fe=Lt.far;v.texture!==null&&(v.depthNear>0&&(fe=v.depthNear),v.depthFar>0&&(Fe=v.depthFar)),it.near=ot.near=G.near=fe,it.far=ot.far=G.far=Fe,(_t!==it.near||Tt!==it.far)&&(s.updateRenderState({depthNear:it.near,depthFar:it.far}),_t=it.near,Tt=it.far),it.layers.mask=Lt.layers.mask|6,G.layers.mask=it.layers.mask&-5,ot.layers.mask=it.layers.mask&-3;let Ie=Lt.parent,Se=it.cameras;Ct(it,Ie);for(let Qe=0;Qe<Se.length;Qe++)Ct(Se[Qe],Ie);it.projectionMatrix.copy(G.projectionMatrix),it.projectionMatrixInverse.copy(G.projectionMatrixInverse),nt===null&&Lt.isPerspectiveCamera&&(nt={camera:Lt,fov:Lt.fov,zoom:Lt.zoom}),xt(Lt,it,Ie)};function xt(Lt,fe,Fe){Fe===null?Lt.matrix.copy(fe.matrixWorld):(Lt.matrix.copy(Fe.matrixWorld),Lt.matrix.invert(),Lt.matrix.multiply(fe.matrixWorld)),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.updateMatrixWorld(!0),Lt.projectionMatrix.copy(fe.projectionMatrix),Lt.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Lt.isPerspectiveCamera&&(Lt.fov=Mc*2*Math.atan(1/Lt.projectionMatrix.elements[5]),Lt.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(x===null&&g===null))return c},this.setFoveation=function(Lt){c=Lt,x!==null&&(x.fixedFoveation=Lt),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Lt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(it)},this.getCameraTexture=function(Lt){return M[Lt]};let ve=null;function Pe(Lt,fe){if(f=fe.getViewerPose(u||a),w=fe,f!==null){let Fe=f.views;g!==null&&(t.setRenderTargetFramebuffer(N,g.framebuffer),t.setRenderTarget(N));let Ie=!1;Fe.length!==it.cameras.length&&(it.cameras.length=0,Ie=!0);for(let Ve=0;Ve<Fe.length;Ve++){let Mn=Fe[Ve],En=null;if(g!==null)En=g.getViewport(Mn);else{let ge=m.getViewSubImage(x,Mn);En=ge.viewport,Ve===0&&(t.setRenderTargetTextures(N,ge.colorTexture,ge.depthStencilTexture),t.setRenderTarget(N))}let qt=dt[Ve];qt===void 0&&(qt=new Ji,qt.layers.enable(Ve),qt.viewport=new jn,dt[Ve]=qt),qt.matrix.fromArray(Mn.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Mn.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(En.x,En.y,En.width,En.height),Ve===0&&(it.matrix.copy(qt.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),Ie===!0&&it.cameras.push(qt)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&I){m=n.getBinding();let Ve=m.getDepthInformation(Fe[0]);Ve&&Ve.isValid&&Ve.texture&&v.init(Ve,s.renderState)}if(Se&&Se.includes("camera-access")&&I){t.state.unbindTexture(),m=n.getBinding();for(let Ve=0;Ve<Fe.length;Ve++){let Mn=Fe[Ve].camera;if(Mn){let En=M[Mn];En||(En=new ko,M[Mn]=En);let qt=m.getCameraImage(Mn);En.sourceTexture=qt}}}}for(let Fe=0;Fe<k.length;Fe++){let Ie=A[Fe],Se=k[Fe];Ie!==null&&Se!==void 0&&Se.update(Ie,fe,u||a)}ve&&ve(Lt,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),w=null}let je=new Jp;je.setAnimationLoop(Pe),this.setAnimationLoop=function(Lt){ve=Lt},this.dispose=function(){}}},bv=new _n,a0=new vn;a0.set(-1,0,0,0,1,0,0,0,1);function Sv(i,t){function e(v,M){v.matrixAutoUpdate===!0&&v.updateMatrix(),M.value.copy(v.matrix)}function n(v,M){M.color.getRGB(v.fogColor.value,gf(i)),M.isFog?(v.fogNear.value=M.near,v.fogFar.value=M.far):M.isFogExp2&&(v.fogDensity.value=M.density)}function s(v,M,O,B,N){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?r(v,M):M.isMeshLambertMaterial?(r(v,M),M.envMap&&(v.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(r(v,M),m(v,M)):M.isMeshPhongMaterial?(r(v,M),f(v,M),M.envMap&&(v.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(r(v,M),x(v,M),M.isMeshPhysicalMaterial&&g(v,M,N)):M.isMeshMatcapMaterial?(r(v,M),w(v,M)):M.isMeshDepthMaterial?r(v,M):M.isMeshDistanceMaterial?(r(v,M),I(v,M)):M.isMeshNormalMaterial?r(v,M):M.isLineBasicMaterial?(a(v,M),M.isLineDashedMaterial&&o(v,M)):M.isPointsMaterial?c(v,M,O,B):M.isSpriteMaterial?u(v,M):M.isShadowMaterial?(v.color.value.copy(M.color),v.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function r(v,M){v.opacity.value=M.opacity,M.color&&v.diffuse.value.copy(M.color),M.emissive&&v.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(v.map.value=M.map,e(M.map,v.mapTransform)),M.alphaMap&&(v.alphaMap.value=M.alphaMap,e(M.alphaMap,v.alphaMapTransform)),M.bumpMap&&(v.bumpMap.value=M.bumpMap,e(M.bumpMap,v.bumpMapTransform),v.bumpScale.value=M.bumpScale,M.side===ki&&(v.bumpScale.value*=-1)),M.normalMap&&(v.normalMap.value=M.normalMap,e(M.normalMap,v.normalMapTransform),v.normalScale.value.copy(M.normalScale),M.side===ki&&v.normalScale.value.negate()),M.displacementMap&&(v.displacementMap.value=M.displacementMap,e(M.displacementMap,v.displacementMapTransform),v.displacementScale.value=M.displacementScale,v.displacementBias.value=M.displacementBias),M.emissiveMap&&(v.emissiveMap.value=M.emissiveMap,e(M.emissiveMap,v.emissiveMapTransform)),M.specularMap&&(v.specularMap.value=M.specularMap,e(M.specularMap,v.specularMapTransform)),M.alphaTest>0&&(v.alphaTest.value=M.alphaTest);let O=t.get(M),B=O.envMap,N=O.envMapRotation;B&&(v.envMap.value=B,v.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(N)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(a0),v.reflectivity.value=M.reflectivity,v.ior.value=M.ior,v.refractionRatio.value=M.refractionRatio),M.lightMap&&(v.lightMap.value=M.lightMap,v.lightMapIntensity.value=M.lightMapIntensity,e(M.lightMap,v.lightMapTransform)),M.aoMap&&(v.aoMap.value=M.aoMap,v.aoMapIntensity.value=M.aoMapIntensity,e(M.aoMap,v.aoMapTransform))}function a(v,M){v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,M.map&&(v.map.value=M.map,e(M.map,v.mapTransform))}function o(v,M){v.dashSize.value=M.dashSize,v.totalSize.value=M.dashSize+M.gapSize,v.scale.value=M.scale}function c(v,M,O,B){v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,v.size.value=M.size*O,v.scale.value=B*.5,M.map&&(v.map.value=M.map,e(M.map,v.uvTransform)),M.alphaMap&&(v.alphaMap.value=M.alphaMap,e(M.alphaMap,v.alphaMapTransform)),M.alphaTest>0&&(v.alphaTest.value=M.alphaTest)}function u(v,M){v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,v.rotation.value=M.rotation,M.map&&(v.map.value=M.map,e(M.map,v.mapTransform)),M.alphaMap&&(v.alphaMap.value=M.alphaMap,e(M.alphaMap,v.alphaMapTransform)),M.alphaTest>0&&(v.alphaTest.value=M.alphaTest)}function f(v,M){v.specular.value.copy(M.specular),v.shininess.value=Math.max(M.shininess,1e-4)}function m(v,M){M.gradientMap&&(v.gradientMap.value=M.gradientMap)}function x(v,M){v.metalness.value=M.metalness,M.metalnessMap&&(v.metalnessMap.value=M.metalnessMap,e(M.metalnessMap,v.metalnessMapTransform)),v.roughness.value=M.roughness,M.roughnessMap&&(v.roughnessMap.value=M.roughnessMap,e(M.roughnessMap,v.roughnessMapTransform)),M.envMap&&(v.envMapIntensity.value=M.envMapIntensity)}function g(v,M,O){v.ior.value=M.ior,M.diffuseRoughness>0&&(v.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=M.diffuseRoughnessMap,e(M.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),M.sheen>0&&(v.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),v.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(v.sheenColorMap.value=M.sheenColorMap,e(M.sheenColorMap,v.sheenColorMapTransform)),M.sheenRoughnessMap&&(v.sheenRoughnessMap.value=M.sheenRoughnessMap,e(M.sheenRoughnessMap,v.sheenRoughnessMapTransform))),M.clearcoat>0&&(v.clearcoat.value=M.clearcoat,v.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(v.clearcoatMap.value=M.clearcoatMap,e(M.clearcoatMap,v.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,e(M.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(v.clearcoatNormalMap.value=M.clearcoatNormalMap,e(M.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===ki&&v.clearcoatNormalScale.value.negate())),M.dispersion>0&&(v.dispersion.value=M.dispersion),M.retroreflectivity>0&&(v.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(v.iridescence.value=M.iridescence,v.iridescenceIOR.value=M.iridescenceIOR,v.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(v.iridescenceMap.value=M.iridescenceMap,e(M.iridescenceMap,v.iridescenceMapTransform)),M.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=M.iridescenceThicknessMap,e(M.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),M.transmission>0&&(v.transmission.value=M.transmission,v.transmissionSamplerMap.value=O.texture,v.transmissionSamplerSize.value.set(O.width,O.height),M.transmissionMap&&(v.transmissionMap.value=M.transmissionMap,e(M.transmissionMap,v.transmissionMapTransform)),v.thickness.value=M.thickness,M.thicknessMap&&(v.thicknessMap.value=M.thicknessMap,e(M.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=M.attenuationDistance,v.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(v.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(v.anisotropyMap.value=M.anisotropyMap,e(M.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=M.specularIntensity,v.specularColor.value.copy(M.specularColor),M.specularColorMap&&(v.specularColorMap.value=M.specularColorMap,e(M.specularColorMap,v.specularColorMapTransform)),M.specularIntensityMap&&(v.specularIntensityMap.value=M.specularIntensityMap,e(M.specularIntensityMap,v.specularIntensityMapTransform))}function w(v,M){M.matcap&&(v.matcap.value=M.matcap)}function I(v,M){let O=t.get(M).light;v.referencePosition.value.setFromMatrixPosition(O.matrixWorld),v.nearDistance.value=O.shadow.camera.near,v.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wv(i,t,e,n){let s={},r={};function a(O,B){let N=B.program;n.uniformBlockBinding(O,N,s[O.id])}function o(O,B){let N=s[O.id];N===void 0&&(w(O),N=c(O),s[O.id]=N,O.addEventListener("dispose",v));let k=B.program;n.updateUBOMapping(O,k);let A=t.render.frame;r[O.id]!==A&&(u(O),r[O.id]=A)}function c(O){let B=i.createBuffer(),N=O.__size,k=O.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,N,k),i.bindBuffer(i.UNIFORM_BUFFER,null),B}function u(O){let B=s[O.id],N=O.uniforms,k=O.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let A=0,S=N.length;A<S;A++){let U=N[A];if(Array.isArray(U))for(let nt=0,G=U.length;nt<G;nt++)f(U[nt],A,nt,k);else f(U,A,0,k)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(O,B,N,k){if(x(O,B,N,k)===!0){let A=O.__offset,S=O.value;if(Array.isArray(S)){let U=0;for(let nt=0;nt<S.length;nt++){let G=S[nt],ot=I(G,!0);m(G,O.__data,U),U+=ot.storage/Float32Array.BYTES_PER_ELEMENT}}else m(S,O.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,O.__data)}}function m(O,B,N){typeof O=="number"||typeof O=="boolean"?B[N]=O:O.isMatrix3?(B[N]=O.elements[0],B[N+1]=O.elements[1],B[N+2]=O.elements[2],B[N+3]=0,B[N+4]=O.elements[3],B[N+5]=O.elements[4],B[N+6]=O.elements[5],B[N+7]=0,B[N+8]=O.elements[6],B[N+9]=O.elements[7],B[N+10]=O.elements[8],B[N+11]=0):ArrayBuffer.isView(O)?B.set(O.subarray(0,B.length-N),N):O.toArray(B,N)}function x(O,B,N,k){let A=O.value,S=B+"_"+N;if(Array.isArray(A)){k[S]===void 0&&(k[S]=[]);let U=k[S],nt=!1;for(let G=0;G<A.length;G++)g(A[G],U,G)===!0&&(nt=!0);return nt}return g(A,k,S)}function g(O,B,N){if(B[N]===void 0)return typeof O=="number"||typeof O=="boolean"?B[N]=O:ArrayBuffer.isView(O)?B[N]=O.slice():B[N]=O.clone(),!0;{let k=B[N];if(typeof O=="number"||typeof O=="boolean"){if(k!==O)return B[N]=O,!0}else{if(ArrayBuffer.isView(O))return!0;if(k.equals(O)===!1)return k.copy(O),!0}}return!1}function w(O){let B=O.uniforms,N=0,k=16;for(let S=0,U=B.length;S<U;S++){let nt=Array.isArray(B[S])?B[S]:[B[S]];for(let G=0,ot=nt.length;G<ot;G++){let dt=nt[G],it=Array.isArray(dt.value)?dt.value:[dt.value],_t=Array.isArray(B[S])||Array.isArray(dt.value),Tt=N;for(let bt=0,$t=it.length;bt<$t;bt++){let Ct=it[bt],xt=I(Ct,_t),ve=N%k,Pe=ve%xt.boundary,je=ve+Pe;N+=Pe,je!==0&&k-je<xt.storage&&(N+=k-je),bt===0&&(Tt=N),N+=xt.storage}let Bt=dt.type==="int"?Int32Array:dt.type==="uint"?Uint32Array:Float32Array;dt.__data=new Bt((N-Tt)/Float32Array.BYTES_PER_ELEMENT),dt.__offset=Tt}}let A=N%k;return A>0&&(N+=k-A),O.__size=N,O.__cache={},this}function I(O,B){let N={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(N.boundary=4,N.storage=4):O.isVector2?(N.boundary=8,N.storage=8):O.isVector3||O.isColor?(N.boundary=16,N.storage=12):O.isVector4?(N.boundary=16,N.storage=16):O.isMatrix3?(N.boundary=16,N.storage=48):O.isMatrix4?(N.boundary=16,N.storage=64):O.isTexture?pn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(O)?(N.boundary=16,N.storage=O.byteLength):pn("WebGLRenderer: Unsupported uniform value type.",O),B===!0&&(N.boundary=16,N.storage=Math.ceil(N.storage/16)*16),N}function v(O){let B=O.target;B.removeEventListener("dispose",v),i.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function M(){for(let O in s)i.deleteBuffer(s[O]);s={},r={}}return{bind:a,update:o,dispose:M}}var Tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qs=null;function Av(){return Qs===null&&(Qs=new $r(Tv,16,16,Lr,Ns),Qs.name="DFG_LUT",Qs.minFilter=Bi,Qs.magFilter=Bi,Qs.wrapS=Qi,Qs.wrapT=Qi,Qs.generateMipmaps=!1,Qs.needsUpdate=!0),Qs}var zh=class{constructor(t={}){let{canvas:e=pp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:x=!1,outputBufferType:g=ts}=t;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=n.getContextAttributes().alpha}else w=a;let I=g,v=new Set([nh,eh,th]),M=new Set([ts,Ds,Ka,aa,Kc,jc]),O=new Uint32Array(4),B=new Int32Array(4),N={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,A=null,S=[],U=[],nt=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ks,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let G=this,ot=!1,dt=null,it=null,_t=null,Tt=null;this._outputColorSpace=si;let Bt=0,bt=0,$t=null,Ct=-1,xt=null,ve=new jn,Pe=new jn,je=null,Lt=new Sn(0),fe=0,Fe=e.width,Ie=e.height,Se=1,Qe=null,Yn=null,Ve=new jn(0,0,Fe,Ie),Mn=new jn(0,0,Fe,Ie),En=!1,qt=new Ar,ge=new Ac,ce=!1,Ge=!1,we=new _n,nn=new ct,Je=new jn,Rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},In=!1;function Nn(){return $t===null?Se:1}let tt=n;function mi(P,Q){return e.getContext(P,Q)}let wn,We,be,ui,sn,fn,z,R,vt,jt,Xt,ye,re,zt,kt,Te,Ee,q,Pt,Ft,Qt,de,le;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",mn,!1),e.addEventListener("webglcontextrestored",ze,!1),e.addEventListener("webglcontextcreationerror",De,!1),tt===null){let Q="webgl2";if(tt=mi(Q,P),tt===null)throw mi(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(P){throw e.removeEventListener("webglcontextlost",mn,!1),e.removeEventListener("webglcontextrestored",ze,!1),e.removeEventListener("webglcontextcreationerror",De,!1),on("WebGLRenderer: "+P.message),P}function He(){wn=new O1(tt),wn.init(),Qt=new vv(tt,wn),We=new A1(tt,wn,t,Qt),be=new xv(tt,wn),We.reversedDepthBuffer&&x&&be.buffers.depth.setReversed(!0),it=tt.createFramebuffer(),_t=tt.createFramebuffer(),Tt=tt.createFramebuffer(),ui=new k1(tt),sn=new iv,fn=new _v(tt,wn,be,sn,We,Qt,ui),z=new F1(G),R=new zm(tt),de=new w1(tt,R),vt=new B1(tt,R,ui,de),jt=new V1(tt,vt,R,de,ui),q=new G1(tt,We,fn),kt=new E1(sn),Xt=new nv(G,z,wn,We,de,kt),ye=new Sv(G,sn),re=new rv,zt=new uv(wn),Ee=new S1(G,z,be,jt,w,c),Te=new gv(G,jt,We),le=new wv(tt,ui,We,be),Pt=new T1(tt,wn,ui),Ft=new z1(tt,wn,ui),ui.programs=Xt.programs,G.capabilities=We,G.extensions=wn,G.properties=sn,G.renderLists=re,G.shadowMap=Te,G.state=be,G.info=ui}I!==ts&&(nt=new W1(I,e.width,e.height,o,s,r));let te=new Pf(G,tt);this.xr=te,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let P=wn.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=wn.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(P){P===void 0||P===Se||(Se=P,this.setSize(Fe,Ie,!1))},this.getSize=function(P){return P.set(Fe,Ie)},this.setSize=function(P,Q,Et=!0){if(te.isPresenting){pn("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=P,Ie=Q,e.width=Math.floor(P*Se),e.height=Math.floor(Q*Se),Et===!0&&(e.style.width=P+"px",e.style.height=Q+"px"),nt!==null&&nt.setSize(e.width,e.height),this.setViewport(0,0,P,Q)},this.getDrawingBufferSize=function(P){return P.set(Fe*Se,Ie*Se).floor()},this.setDrawingBufferSize=function(P,Q,Et){Fe=P,Ie=Q,Se=Et,e.width=Math.floor(P*Et),e.height=Math.floor(Q*Et),nt!==null&&nt.setSize(e.width,e.height),this.setViewport(0,0,P,Q)},this.setEffects=function(P){if(I===ts){on("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Q=0;Q<P.length;Q++)if(P[Q].isOutputPass===!0){pn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}nt.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ve)},this.getViewport=function(P){return P.copy(Ve)},this.setViewport=function(P,Q,Et,yt){P.isVector4?Ve.set(P.x,P.y,P.z,P.w):Ve.set(P,Q,Et,yt),be.viewport(ve.copy(Ve).multiplyScalar(Nn()).round())},this.getScissor=function(P){return P.copy(Mn)},this.setScissor=function(P,Q,Et,yt){P.isVector4?Mn.set(P.x,P.y,P.z,P.w):Mn.set(P,Q,Et,yt),be.scissor(Pe.copy(Mn).multiplyScalar(Nn()).round())},this.getScissorTest=function(){return En},this.setScissorTest=function(P){be.setScissorTest(En=P)},this.setOpaqueSort=function(P){Qe=P},this.setTransparentSort=function(P){Yn=P},this.getClearColor=function(P){return P.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(P=!0,Q=!0,Et=!0){let yt=0;if(P){let Mt=!1;if($t!==null){let Ae=$t.texture.format;Mt=v.has(Ae)}if(Mt){let Ae=$t.texture.type,Xe=M.has(Ae),Re=Ee.getClearColor(),Ue=Ee.getClearAlpha(),tn=Re.r,rn=Re.g,Ln=Re.b;Xe?(O[0]=tn,O[1]=rn,O[2]=Ln,O[3]=Ue,tt.clearBufferuiv(tt.COLOR,0,O)):(B[0]=tn,B[1]=rn,B[2]=Ln,B[3]=Ue,tt.clearBufferiv(tt.COLOR,0,B))}else yt|=tt.COLOR_BUFFER_BIT}Q&&(yt|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Et&&(yt|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),yt!==0&&tt.clear(yt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),dt=P},this.dispose=function(){e.removeEventListener("webglcontextlost",mn,!1),e.removeEventListener("webglcontextrestored",ze,!1),e.removeEventListener("webglcontextcreationerror",De,!1),nt!==null&&nt.dispose(),Ee.dispose(),re.dispose(),zt.dispose(),fn.dispose(),sn.dispose(),z.dispose(),jt.dispose(),vt.dispose(),de.dispose(),le.dispose(),Xt.dispose(),te.dispose(),te.removeEventListener("sessionstart",es),te.removeEventListener("sessionend",Vh),ir.stop()};function mn(P){P.preventDefault(),Co("WebGLRenderer: Context Lost."),ot=!0}function ze(){Co("WebGLRenderer: Context Restored."),ot=!1;let P=ui.autoReset,Q=Te.enabled,Et=Te.autoUpdate,yt=Te.needsUpdate,Mt=Te.type;He(),ui.autoReset=P,Te.enabled=Q,Te.autoUpdate=Et,Te.needsUpdate=yt,Te.type=Mt}function De(P){on("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function yn(P){let Q=P.target;Q.removeEventListener("dispose",yn),fi(Q)}function fi(P){bn(P),sn.remove(P)}function bn(P){let Q=sn.get(P).programs;Q!==void 0&&(Q.forEach(function(Et){Xt.releaseProgram(Et)}),(P.isShaderMaterial||P.isNodeMaterial)&&Xt.releaseShaderCache(P))}this.renderBufferDirect=function(P,Q,Et,yt,Mt,Ae){Q===null&&(Q=Rn);let Xe=Mt.isMesh&&Mt.matrixWorld.determinantAffine()<0,Re=xl(P,Q,Et,yt,Mt);be.setMaterial(yt,Xe);let Ue=Et.index,tn=1;if(yt.wireframe===!0){if(Ue=vt.getWireframeAttribute(Et),Ue===void 0)return;tn=2}let rn=Et.drawRange,Ln=Et.attributes.position,Ze=rn.start*tn,Tn=(rn.start+rn.count)*tn;Ae!==null&&(Ze=Math.max(Ze,Ae.start*tn),Tn=Math.min(Tn,(Ae.start+Ae.count)*tn)),Ue!==null?(Ze=Math.max(Ze,0),Tn=Math.min(Tn,Ue.count)):Ln!=null&&(Ze=Math.max(Ze,0),Tn=Math.min(Tn,Ln.count));let di=Tn-Ze;if(di<0||di===1/0)return;de.setup(Mt,yt,Re,Et,Ue);let Zn,$n=Pt;if(Ue!==null&&(Zn=R.get(Ue),$n=Ft,$n.setIndex(Zn)),Mt.isMesh)yt.wireframe===!0?(be.setLineWidth(yt.wireframeLinewidth*Nn()),$n.setMode(tt.LINES)):$n.setMode(tt.TRIANGLES);else if(Mt.isLine){let Li=yt.linewidth;Li===void 0&&(Li=1),be.setLineWidth(Li*Nn()),Mt.isLineSegments?$n.setMode(tt.LINES):Mt.isLineLoop?$n.setMode(tt.LINE_LOOP):$n.setMode(tt.LINE_STRIP)}else Mt.isPoints?$n.setMode(tt.POINTS):Mt.isSprite&&$n.setMode(tt.TRIANGLES);if(Mt.isBatchedMesh)if(wn.get("WEBGL_multi_draw"))$n.renderMultiDraw(Mt._multiDrawStarts,Mt._multiDrawCounts,Mt._multiDrawCount);else{let Li=Mt._multiDrawStarts,Ye=Mt._multiDrawCounts,Fi=Mt._multiDrawCount,kn=Ue?R.get(Ue).bytesPerElement:1,Os=sn.get(yt).currentProgram.getUniforms();for(let Ei=0;Ei<Fi;Ei++)Os.setValue(tt,"_gl_DrawID",Ei),$n.render(Li[Ei]/kn,Ye[Ei])}else if(Mt.isInstancedMesh)$n.renderInstances(Ze,di,Mt.count);else if(Et.isInstancedBufferGeometry){let Li=Et._maxInstanceCount!==void 0?Et._maxInstanceCount:1/0,Ye=Math.min(Et.instanceCount,Li);$n.renderInstances(Ze,di,Ye)}else $n.render(Ze,di)};function er(P,Q,Et,yt){dt!==null&&P.isNodeMaterial&&dt.setObject(yt,P),ce===!0&&kt.setState(P,Et,!1),P.transparent===!0&&P.side===Ai&&P.forceSinglePass===!1?(P.side=ki,P.needsUpdate=!0,xr(P,Q,yt),P.side=Pr,P.needsUpdate=!0,xr(P,Q,yt),P.side=Ai):xr(P,Q,yt)}this.compile=function(P,Q,Et=null){Et===null&&(Et=P),dt!==null&&dt.renderStart(P,Q,Et),A=zt.get(Et),A.init(Q),U.push(A),Et.traverseVisible(function(Mt){Mt.isLight&&Mt.layers.test(Q.layers)&&(A.pushLight(Mt),Mt.castShadow&&A.pushShadow(Mt))}),P!==Et&&P.traverseVisible(function(Mt){Mt.isLight&&Mt.layers.test(Q.layers)&&(A.pushLight(Mt),Mt.castShadow&&A.pushShadow(Mt))}),A.setupLights(),dt!==null&&dt.updateLights(A.state.lightsArray),Ge=this.localClippingEnabled,ce=kt.init(this.clippingPlanes,Ge),ce===!0&&kt.setGlobalState(this.clippingPlanes,Q),dt!==null&&Te.render(A.state.shadowsArray,Et,Q);let yt=new Set;return P.traverse(function(Mt){if(!(Mt.isMesh||Mt.isPoints||Mt.isLine||Mt.isSprite))return;let Ae=Mt.material;if(Ae)if(Array.isArray(Ae))for(let Xe=0;Xe<Ae.length;Xe++){let Re=Ae[Xe];er(Re,Et,Q,Mt),yt.add(Re)}else er(Ae,Et,Q,Mt),yt.add(Ae)}),A=U.pop(),dt!==null&&dt.renderEnd(),yt},this.compileAsync=function(P,Q,Et=null){let yt=this.compile(P,Q,Et);return new Promise(Mt=>{function Ae(){if(yt.forEach(function(Xe){let Ue=sn.get(Xe).currentProgram;(Ue===void 0||Ue.isReady())&&yt.delete(Xe)}),yt.size===0){Mt(P);return}setTimeout(Ae,10)}wn.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let nr=null;function Gi(P){nr&&nr(P)}function es(){ir.stop()}function Vh(){ir.start()}let ir=new Jp;ir.setAnimationLoop(Gi),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(P){nr=P,te.setAnimationLoop(P),P===null?ir.stop():ir.start()},te.addEventListener("sessionstart",es),te.addEventListener("sessionend",Vh),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0){on("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ot===!0)return;dt!==null&&dt.renderStart(P,Q);let Et=te.enabled===!0&&te.isPresenting===!0,yt=nt!==null&&($t===null||Et)&&nt.begin(G,$t);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(nt===null||nt.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(Q),Q=te.getCamera()),P.isScene===!0&&P.onBeforeRender(G,P,Q,$t),A=zt.get(P,U.length),A.init(Q),A.state.textureUnits=fn.getTextureUnits(),U.push(A),we.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?ge.setFromArrayCamera(Q):qt.setFromProjectionMatrix(we,_s,Q.reversedDepth),Ge=this.localClippingEnabled,ce=kt.init(this.clippingPlanes,Ge),k=re.get(P,S.length),k.init(),S.push(k),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Xe=G.xr.getDepthSensingMesh();Xe!==null&&la(Xe,Q,-1/0,G.sortObjects)}la(P,Q,0,G.sortObjects),k.finish(),dt!==null&&dt.updateLights(A.state.lightsArray),G.sortObjects===!0&&k.sort(Qe,Yn),In=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,In&&Ee.addToRenderList(k,P),this.info.autoReset===!0&&this.info.reset(),ce===!0&&kt.beginShadows();let Mt=A.state.shadowsArray;if(Te.render(Mt,P,Q),ce===!0&&kt.endShadows(),(yt&&nt.hasRenderPass())===!1){let Xe=k.opaque,Re=k.transmissive;if(A.setupLights(),Q.isArrayCamera){let Ue=Q.cameras;if(Re.length>0)for(let tn=0,rn=Ue.length;tn<rn;tn++){let Ln=Ue[tn];so(Xe,Re,P,Ln)}In&&Ee.render(P);for(let tn=0,rn=Ue.length;tn<rn;tn++){let Ln=Ue[tn];io(k,P,Ln,Ln.viewport)}}else Re.length>0&&so(Xe,Re,P,Q),In&&Ee.render(P),io(k,P,Q)}$t!==null&&bt===0&&(fn.updateMultisampleRenderTarget($t),fn.updateRenderTargetMipmap($t)),yt&&nt.end(G),P.isScene===!0&&P.onAfterRender(G,P,Q),de.resetDefaultState(),Ct=-1,xt=null,U.pop(),U.length>0?(A=U[U.length-1],fn.setTextureUnits(A.state.textureUnits),ce===!0&&kt.setGlobalState(G.clippingPlanes,A.state.camera)):A=null,S.pop(),S.length>0?k=S[S.length-1]:k=null,dt!==null&&dt.renderEnd()};function la(P,Q,Et,yt){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)Et=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLight)A.pushLight(P),P.castShadow&&A.pushShadow(P);else if(P.isSprite){let Xe=Q.isArrayCamera?ge:qt;if(!P.frustumCulled||P.intersectsFrustum(Xe)){yt&&Je.setFromMatrixPosition(P.matrixWorld).applyMatrix4(we);let Re=jt.update(P),Ue=P.material;Ue.visible&&k.push(P,Re,Ue,Et,Je.z,null,Q)}}else if(P.isMesh||P.isLine||P.isPoints){let Xe=Q.isArrayCamera?ge:qt;if(!P.frustumCulled||P.intersectsFrustum(Xe)){let Re=jt.update(P),Ue=P.material;if(yt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Je.copy(P.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Je.copy(Re.boundingSphere.center)),Je.applyMatrix4(P.matrixWorld).applyMatrix4(we)),Array.isArray(Ue)){let tn=Re.groups;for(let rn=0,Ln=tn.length;rn<Ln;rn++){let Ze=tn[rn],Tn=Ue[Ze.materialIndex];Tn&&Tn.visible&&k.push(P,Re,Tn,Et,Je.z,Ze,Q)}}else Ue.visible&&k.push(P,Re,Ue,Et,Je.z,null,Q)}}}let Ae=P.children;for(let Xe=0,Re=Ae.length;Xe<Re;Xe++)la(Ae[Xe],Q,Et,yt)}function io(P,Q,Et,yt){let{opaque:Mt,transmissive:Ae,transparent:Xe}=P;A.setupLightsView(Et),ce===!0&&kt.setGlobalState(G.clippingPlanes,Et),yt&&be.viewport(ve.copy(yt)),Mt.length>0&&Ss(Mt,Q,Et),Ae.length>0&&Ss(Ae,Q,Et),Xe.length>0&&Ss(Xe,Q,Et),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function so(P,Q,Et,yt){if((Et.isScene===!0?Et.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[yt.id]===void 0){let Ze=wn.has("EXT_color_buffer_half_float")||wn.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[yt.id]=new as(1,1,{generateMipmaps:!0,type:Ze?Ns:ts,minFilter:ra,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bn.workingColorSpace})}let Ae=A.state.transmissionRenderTarget[yt.id],Xe=yt.viewport||ve;Ae.setSize(Xe.z*G.transmissionResolutionScale,Xe.w*G.transmissionResolutionScale);let Re=G.getRenderTarget(),Ue=G.getActiveCubeFace(),tn=G.getActiveMipmapLevel();G.setRenderTarget(Ae),G.getClearColor(Lt),fe=G.getClearAlpha(),fe<1&&G.setClearColor(16777215,.5),G.clear(),In&&Ee.render(Et);let rn=G.toneMapping;G.toneMapping=Ks;let Ln=yt.viewport;if(yt.viewport!==void 0&&(yt.viewport=void 0),A.setupLightsView(yt),ce===!0&&kt.setGlobalState(G.clippingPlanes,yt),Ss(P,Et,yt),fn.updateMultisampleRenderTarget(Ae),fn.updateRenderTargetMipmap(Ae),wn.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Tn=0,di=Q.length;Tn<di;Tn++){let Zn=Q[Tn],{object:$n,geometry:Li,material:Ye,group:Fi}=Zn;if(Ye.side===Ai&&$n.layers.test(yt.layers)){let kn=Ye.side;Ye.side=ki,Ye.needsUpdate=!0,ml($n,Et,yt,Li,Ye,Fi),Ye.side=kn,Ye.needsUpdate=!0,Ze=!0}}Ze===!0&&(fn.updateMultisampleRenderTarget(Ae),fn.updateRenderTargetMipmap(Ae))}G.setRenderTarget(Re,Ue,tn),G.setClearColor(Lt,fe),Ln!==void 0&&(yt.viewport=Ln),G.toneMapping=rn}function Ss(P,Q,Et){let yt=Q.isScene===!0?Q.overrideMaterial:null;for(let Mt=0,Ae=P.length;Mt<Ae;Mt++){let Xe=P[Mt],{object:Re,geometry:Ue,group:tn}=Xe,rn=Xe.material;rn.allowOverride===!0&&yt!==null&&(rn=yt),Re.layers.test(Et.layers)&&ml(Re,Q,Et,Ue,rn,tn)}}function ml(P,Q,Et,yt,Mt,Ae){dt!==null&&Mt.isNodeMaterial&&dt.setObject(P,Mt),P.onBeforeRender(G,Q,Et,yt,Mt,Ae),P.modelViewMatrix.multiplyMatrices(Et.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Mt.onBeforeRender(G,Q,Et,yt,P,Ae),Mt.transparent===!0&&Mt.side===Ai&&Mt.forceSinglePass===!1?(Mt.side=ki,Mt.needsUpdate=!0,G.renderBufferDirect(Et,Q,yt,Mt,P,Ae),Mt.side=Pr,Mt.needsUpdate=!0,G.renderBufferDirect(Et,Q,yt,Mt,P,Ae),Mt.side=Ai):G.renderBufferDirect(Et,Q,yt,Mt,P,Ae),P.onAfterRender(G,Q,Et,yt,Mt,Ae)}function ro(P){let Q=0;for(let Et of P)Et.texture!==null&&Q++;return Q}function xr(P,Q,Et){Q.isScene!==!0&&(Q=Rn);let yt=sn.get(P),Mt=A.state.lights,Ae=A.state.shadowsArray,Xe=Mt.state.version,Re=Xt.getParameters(P,Mt.state,Ae,Q,Et,A.state.lightProbeGridArray),Ue=Xt.getProgramCacheKey(Re),tn=yt.programs;yt.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Q.environment:null,yt.fog=Q.fog;let rn=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;yt.envMap=z.get(P.envMap||yt.environment,rn),yt.envMapRotation=yt.environment!==null&&P.envMap===null?Q.environmentRotation:P.envMapRotation,tn===void 0&&(P.addEventListener("dispose",yn),tn=new Map,yt.programs=tn,yt.programVariants=new Map);let Ln=tn.get(Ue);if(Ln!==void 0){if(yt.currentProgram===Ln&&yt.lightsStateVersion===Xe)return ao(P,Re),Ln}else Re.uniforms=Xt.getUniforms(P),dt!==null&&P.isNodeMaterial&&dt.build(P,Et,Re),P.onBeforeCompile(Re,G),Ln=Xt.acquireProgram(Re,Ue),tn.set(Ue,Ln),yt.uniforms=Re.uniforms;let Ze=yt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ze.clippingPlanes=kt.uniform),ao(P,Re),yt.needsLights=_l(P),yt.lightsStateVersion=Xe,yt.needsLights&&(Ze.ambientLightColor.value=Mt.state.ambient,Ze.sunLights.value=Mt.state.sun,Ze.sunLightShadows.value=Mt.state.sunShadow,Ze.directionalLights.value=Mt.state.directional,Ze.directionalLightShadows.value=Mt.state.directionalShadow,Ze.spotLights.value=Mt.state.spot,Ze.spotLightShadows.value=Mt.state.spotShadow,Ze.rectAreaLights.value=Mt.state.rectArea,Ze.ltc_1.value=Mt.state.rectAreaLTC1,Ze.ltc_2.value=Mt.state.rectAreaLTC2,Ze.pointLights.value=Mt.state.point,Ze.pointLightShadows.value=Mt.state.pointShadow,Ze.hemisphereLights.value=Mt.state.hemi,Ze.sunShadowMatrix.value=Mt.state.sunShadowMatrix,Ze.sunShadowCascade.value=Mt.state.sunShadowCascade,Ze.directionalShadowMatrix.value=Mt.state.directionalShadowMatrix,Ze.spotLightMatrix.value=Mt.state.spotLightMatrix,Ze.spotLightMap.value=Mt.state.spotLightMap,Ze.pointShadowMatrix.value=Mt.state.pointShadowMatrix),yt.numLightProbeGrids=ro(A.state.lightProbeGridArray),yt.currentProgram=Ln,yt.uniformsList=null,Ln}function ca(P,Q,Et,yt,Mt){let Ae=sn.get(P),Xe=Ae.currentProgram.id+","+yt+","+Mt,Re=Ae.programVariants.get(Xe);return Re===void 0?(Re=xr(P,Q,Et),Ae.programVariants.set(Xe,Re)):(Ae.currentProgram=Re,Ae.uniformsList=null,Ae.outputColorSpace=yt,Ae.toneMapping=Mt),Re}function gl(P){if(P.uniformsList===null){let Q=P.currentProgram.getUniforms();P.uniformsList=ja.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function ao(P,Q){let Et=sn.get(P);Et.outputColorSpace=Q.outputColorSpace,Et.batching=Q.batching,Et.batchingColor=Q.batchingColor,Et.instancing=Q.instancing,Et.instancingColor=Q.instancingColor,Et.instancingMorph=Q.instancingMorph,Et.skinning=Q.skinning,Et.morphTargets=Q.morphTargets,Et.morphNormals=Q.morphNormals,Et.morphColors=Q.morphColors,Et.morphTargetsCount=Q.morphTargetsCount,Et.numClippingPlanes=Q.numClippingPlanes,Et.numIntersection=Q.numClipIntersection,Et.vertexAlphas=Q.vertexAlphas,Et.vertexTangents=Q.vertexTangents,Et.toneMapping=Q.toneMapping}function xl(P,Q,Et,yt,Mt){Q.isScene!==!0&&(Q=Rn),fn.resetTextureUnits();let Ae=Q.fog,Xe=yt.isMeshStandardMaterial||yt.isMeshLambertMaterial||yt.isMeshPhongMaterial?Q.environment:null,Re=$t===null?G.outputColorSpace:$t.isXRRenderTarget===!0?$t.texture.colorSpace:Bn.workingColorSpace,Ue=yt.isMeshStandardMaterial||yt.isMeshLambertMaterial&&!yt.envMap||yt.isMeshPhongMaterial&&!yt.envMap,tn=z.get(yt.envMap||Xe,Ue),rn=yt.vertexColors===!0&&!!Et.attributes.color&&Et.attributes.color.itemSize===4,Ln=!!Et.attributes.tangent&&(!!yt.normalMap||yt.anisotropy>0),Ze=!!Et.morphAttributes.position,Tn=!!Et.morphAttributes.normal,di=!!Et.morphAttributes.color,Zn=Ks;yt.toneMapped&&($t===null||$t.isXRRenderTarget===!0)&&(Zn=G.toneMapping);let $n=Et.morphAttributes.position||Et.morphAttributes.normal||Et.morphAttributes.color,Li=$n!==void 0?$n.length:0,Ye=sn.get(yt),Fi=A.state.lights;if(ce===!0&&(Ge===!0||P!==xt)){let zn=P===xt&&yt.id===Ct;kt.setState(yt,P,zn)}let kn=!1,Os=!1;yt.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Fi.state.version||Mt.isBatchedMesh&&Ye.batching===!1||!Mt.isBatchedMesh&&Ye.batching===!0||Mt.isBatchedMesh&&Ye.batchingColor===!0&&Mt._colorsTexture===null||Mt.isBatchedMesh&&Ye.batchingColor===!1&&Mt._colorsTexture!==null||Mt.isInstancedMesh&&Ye.instancing===!1||!Mt.isInstancedMesh&&Ye.instancing===!0||Mt.isSkinnedMesh&&Ye.skinning===!1||!Mt.isSkinnedMesh&&Ye.skinning===!0||Mt.isInstancedMesh&&Ye.instancingColor===!0&&Mt.instanceColor===null||Mt.isInstancedMesh&&Ye.instancingColor===!1&&Mt.instanceColor!==null||Mt.isInstancedMesh&&Ye.instancingMorph===!0&&Mt.morphTexture===null||Mt.isInstancedMesh&&Ye.instancingMorph===!1&&Mt.morphTexture!==null||Ye.envMap!==tn||yt.fog===!0&&Ye.fog!==Ae||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==kt.numPlanes||Ye.numIntersection!==kt.numIntersection)||Ye.vertexAlphas!==rn||Ye.vertexTangents!==Ln||Ye.morphTargets!==Ze||Ye.morphNormals!==Tn||Ye.morphColors!==di||Ye.morphTargetsCount!==Li||Ye.numLightProbeGrids!==ro(A.state.lightProbeGridArray)?kn=!0:(Ye.outputColorSpace!==Re||Ye.toneMapping!==Zn)&&(Os=!0):(kn=!0,Ye.__version=yt.version);let Ei=Ye.currentProgram;(kn===!0||Os===!0)&&(Ei=Os===!0?ca(yt,Q,Mt,Re,Zn):xr(yt,Q,Mt),dt&&yt.isNodeMaterial&&dt.onUpdateProgram(yt,Ei,Ye));let us=!1,fs=!1,Bs=!1,Fn=Ei.getUniforms(),Si=Ye.uniforms;if(be.useProgram(Ei.program)&&(us=!0,fs=!0,Bs=!0),yt.id!==Ct&&(Ct=yt.id,fs=!0),us||xt!==P){be.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Fn.setValue(tt,"projectionMatrix",P.projectionMatrix),Fn.setValue(tt,"viewMatrix",P.matrixWorldInverse);let Mi=Fn.map.cameraPosition;Mi!==void 0&&Mi.setValue(tt,nn.setFromMatrixPosition(P.matrixWorld)),We.logarithmicDepthBuffer&&Fn.setValue(tt,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(yt.isMeshPhongMaterial||yt.isMeshToonMaterial||yt.isMeshLambertMaterial||yt.isMeshBasicMaterial||yt.isMeshStandardMaterial||yt.isShaderMaterial)&&Fn.setValue(tt,"isOrthographic",P.isOrthographicCamera===!0),xt!==P&&(xt=P,fs=!0,Bs=!0)}if(Ye.needsLights&&(Fi.state.sunShadowMap.length>0&&Fn.setValue(tt,"sunShadowMap",Fi.state.sunShadowMap,fn),Fi.state.directionalShadowMap.length>0&&Fn.setValue(tt,"directionalShadowMap",Fi.state.directionalShadowMap,fn),Fi.state.spotShadowMap.length>0&&Fn.setValue(tt,"spotShadowMap",Fi.state.spotShadowMap,fn),Fi.state.pointShadowMap.length>0&&Fn.setValue(tt,"pointShadowMap",Fi.state.pointShadowMap,fn)),Mt.isSkinnedMesh){Fn.setOptional(tt,Mt,"bindMatrix"),Fn.setOptional(tt,Mt,"bindMatrixInverse");let zn=Mt.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Fn.setValue(tt,"boneTexture",zn.boneTexture,fn))}Mt.isBatchedMesh&&(Fn.setOptional(tt,Mt,"batchingTexture"),Fn.setValue(tt,"batchingTexture",Mt._matricesTexture,fn),Fn.setOptional(tt,Mt,"batchingIdTexture"),Fn.setValue(tt,"batchingIdTexture",Mt._indirectTexture,fn),Fn.setOptional(tt,Mt,"batchingColorTexture"),Mt._colorsTexture!==null&&Fn.setValue(tt,"batchingColorTexture",Mt._colorsTexture,fn));let Di=Et.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&q.update(Mt,Et,Ei),(fs||Ye.receiveShadow!==Mt.receiveShadow)&&(Ye.receiveShadow=Mt.receiveShadow,Fn.setValue(tt,"receiveShadow",Mt.receiveShadow)),(yt.isMeshStandardMaterial||yt.isMeshLambertMaterial||yt.isMeshPhongMaterial)&&yt.envMap===null&&Q.environment!==null&&(Si.envMapIntensity.value=Q.environmentIntensity),Si.dfgLUT!==void 0&&(Si.dfgLUT.value=Av()),fs){if(Fn.setValue(tt,"toneMappingExposure",G.toneMappingExposure),Ye.needsLights&&ha(Si,Bs),Ae&&yt.fog===!0&&ye.refreshFogUniforms(Si,Ae),ye.refreshMaterialUniforms(Si,yt,Se,Ie,A.state.transmissionRenderTarget[P.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let zn=N,Mi=0;for(let Oi of A.state.lightProbeGridArray)Oi.texture!==null&&(zn.textures[Mi]=Oi.texture,zn.min[Mi]=Oi.boundingBox.min,zn.max[Mi]=Oi.boundingBox.max,zn.resolution[Mi]=Oi.resolution,zn.intensity[Mi]=Oi.intensity,Mi++);for(let Oi in zn)zn[Oi].length=Mi;Si.probesSH.value=zn.textures,Si.probesMin.value=zn.min,Si.probesMax.value=zn.max,Si.probesResolution.value=zn.resolution,Si.probesIntensity.value=zn.intensity}ja.upload(tt,gl(Ye),Si,fn)}if(yt.isShaderMaterial&&yt.uniformsNeedUpdate===!0&&(ja.upload(tt,gl(Ye),Si,fn),yt.uniformsNeedUpdate=!1),yt.isSpriteMaterial&&Fn.setValue(tt,"center",Mt.center),Fn.setValue(tt,"modelViewMatrix",Mt.modelViewMatrix),Fn.setValue(tt,"normalMatrix",Mt.normalMatrix),Fn.setValue(tt,"modelMatrix",Mt.matrixWorld),yt.uniformsGroups!==void 0){let zn=yt.uniformsGroups;for(let Mi=0,Oi=zn.length;Mi<Oi;Mi++){let yl=zn[Mi];le.update(yl,Ei),le.bind(yl,Ei)}}return Ei}function ha(P,Q){P.ambientLightColor.needsUpdate=Q,P.sunLights.needsUpdate=Q,P.sunLightShadows.needsUpdate=Q,P.directionalLights.needsUpdate=Q,P.directionalLightShadows.needsUpdate=Q,P.pointLights.needsUpdate=Q,P.pointLightShadows.needsUpdate=Q,P.spotLights.needsUpdate=Q,P.spotLightShadows.needsUpdate=Q,P.rectAreaLights.needsUpdate=Q,P.hemisphereLights.needsUpdate=Q}function _l(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Bt},this.getActiveMipmapLevel=function(){return bt},this.getRenderTarget=function(){return $t},this.setRenderTargetTextures=function(P,Q,Et){let yt=sn.get(P);yt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,yt.__autoAllocateDepthBuffer===!1&&(yt.__useRenderToTexture=!1),sn.get(P.texture).__webglTexture=Q,sn.get(P.depthTexture).__webglTexture=yt.__autoAllocateDepthBuffer?void 0:Et,yt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Q){let Et=sn.get(P);Et.__webglFramebuffer=Q,Et.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(P,Q=0,Et=0){$t=P,Bt=Q,bt=Et;let yt=null,Mt=!1,Ae=!1;if(P){let Re=sn.get(P);if(Re.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(tt.FRAMEBUFFER,Re.__webglFramebuffer),ve.copy(P.viewport),Pe.copy(P.scissor),je=P.scissorTest,be.viewport(ve),be.scissor(Pe),be.setScissorTest(je),Ct=-1;return}else if(Re.__webglFramebuffer===void 0)fn.setupRenderTarget(P);else if(Re.__hasExternalTextures)fn.rebindTextures(P,sn.get(P.texture).__webglTexture,sn.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let rn=P.depthTexture;if(Re.__boundDepthTexture!==rn){if(rn!==null&&sn.has(rn)&&(P.width!==rn.image.width||P.height!==rn.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fn.setupDepthRenderbuffer(P)}}let Ue=P.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ae=!0);let tn=sn.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(tn[Q])?yt=tn[Q][Et]:yt=tn[Q],Mt=!0):P.samples>0&&fn.useMultisampledRTT(P)===!1?yt=sn.get(P).__webglMultisampledFramebuffer:Array.isArray(tn)?yt=tn[Et]:yt=tn,ve.copy(P.viewport),Pe.copy(P.scissor),je=P.scissorTest}else ve.copy(Ve).multiplyScalar(Se).round(),Pe.copy(Mn).multiplyScalar(Se).round(),je=En;if(Et!==0&&(yt=it),be.bindFramebuffer(tt.FRAMEBUFFER,yt)&&be.drawBuffers(P,yt),be.viewport(ve),be.scissor(Pe),be.setScissorTest(je),Mt){let Re=sn.get(P.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re.__webglTexture,Et)}else if(Ae){let Re=Q;for(let Ue=0;Ue<P.textures.length;Ue++){let tn=sn.get(P.textures[Ue]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+Ue,tn.__webglTexture,Et,Re)}}else if(P!==null&&Et!==0){let Re=sn.get(P.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Re.__webglTexture,Et)}Ct=-1};function vl(P){let Q=sn.get(P);return(Q.__readFormat!==P.format||Q.__readType!==P.type)&&(Q.__readFormat=P.format,Q.__readType=P.type,Q.__formatReadable=We.textureFormatReadable(P.format),Q.__typeReadable=We.textureTypeReadable(P.type)),Q}this.readRenderTargetPixels=function(P,Q,Et,yt,Mt,Ae,Xe,Re=0){if(!(P&&P.isWebGLRenderTarget)){on("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=sn.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ue=Ue[Xe]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let tn=be.getBoundFramebuffer(tt.READ_FRAMEBUFFER);be.bindFramebuffer(tt.READ_FRAMEBUFFER,Ue);try{let rn=P.textures[Re],Ln=rn.format,Ze=rn.type;P.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Re);let Tn=vl(rn);if(Tn.__formatReadable===!1){on("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tn.__typeReadable===!1){on("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=P.width-yt&&Et>=0&&Et<=P.height-Mt&&tt.readPixels(Q,Et,yt,Mt,Qt.convert(Ln),Qt.convert(Ze),Ae)}finally{be.bindFramebuffer(tt.READ_FRAMEBUFFER,tn)}}},this.readRenderTargetPixelsAsync=async function(P,Q,Et,yt,Mt,Ae,Xe,Re=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=sn.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ue=Ue[Xe]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(Q>=0&&Q<=P.width-yt&&Et>=0&&Et<=P.height-Mt){let tn=be.getBoundFramebuffer(tt.READ_FRAMEBUFFER);be.bindFramebuffer(tt.READ_FRAMEBUFFER,Ue);let rn=P.textures[Re],Ln=rn.format,Ze=rn.type;P.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Re);let Tn=vl(rn);if(Tn.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tn.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let di=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,di),tt.bufferData(tt.PIXEL_PACK_BUFFER,Ae.byteLength,tt.STREAM_READ),tt.readPixels(Q,Et,yt,Mt,Qt.convert(Ln),Qt.convert(Ze),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(tt.READ_FRAMEBUFFER,tn);let Zn=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await gp(tt,Zn,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,di),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,Ae),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(di),tt.deleteSync(Zn),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Q=null,Et=0){let yt=Math.pow(2,-Et),Mt=Math.floor(P.image.width*yt),Ae=Math.floor(P.image.height*yt),Xe=Q!==null?Q.x:0,Re=Q!==null?Q.y:0;fn.setTexture2D(P,0),be.activeTexture(tt.TEXTURE0),tt.copyTexSubImage2D(tt.TEXTURE_2D,Et,0,0,Xe,Re,Mt,Ae),be.unbindTexture()},this.copyTextureToTexture=function(P,Q,Et=null,yt=null,Mt=0,Ae=0){let Xe,Re,Ue,tn,rn,Ln,Ze,Tn,di,Zn=P.isCompressedTexture?P.mipmaps[Ae]:P.image;if(Et!==null)Xe=Et.max.x-Et.min.x,Re=Et.max.y-Et.min.y,Ue=Et.isBox3?Et.max.z-Et.min.z:1,tn=Et.min.x,rn=Et.min.y,Ln=Et.isBox3?Et.min.z:0;else{let Fn=Math.pow(2,-Mt);Xe=Math.floor(P.width*Fn),Re=Math.floor(P.height*Fn),P.isDataArrayTexture?Ue=Zn.depth:P.isData3DTexture?Ue=Math.floor(Zn.depth*Fn):Ue=1,tn=0,rn=0,Ln=0}yt!==null?(Ze=yt.x,Tn=yt.y,di=yt.z):(Ze=0,Tn=0,di=0);let $n=Qt.convert(Q.format),Li=Qt.convert(Q.type),Ye;Q.isData3DTexture?(fn.setTexture3D(Q,0),Ye=tt.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(fn.setTexture2DArray(Q,0),Ye=tt.TEXTURE_2D_ARRAY):(fn.setTexture2D(Q,0),Ye=tt.TEXTURE_2D),be.activeTexture(tt.TEXTURE0),be.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,Q.flipY),be.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),be.pixelStorei(tt.UNPACK_ALIGNMENT,Q.unpackAlignment);let Fi=be.getParameter(tt.UNPACK_ROW_LENGTH),kn=be.getParameter(tt.UNPACK_IMAGE_HEIGHT),Os=be.getParameter(tt.UNPACK_SKIP_PIXELS),Ei=be.getParameter(tt.UNPACK_SKIP_ROWS),us=be.getParameter(tt.UNPACK_SKIP_IMAGES);be.pixelStorei(tt.UNPACK_ROW_LENGTH,Zn.width),be.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Zn.height),be.pixelStorei(tt.UNPACK_SKIP_PIXELS,tn),be.pixelStorei(tt.UNPACK_SKIP_ROWS,rn),be.pixelStorei(tt.UNPACK_SKIP_IMAGES,Ln);let fs=P.isDataArrayTexture||P.isData3DTexture,Bs=Q.isDataArrayTexture||Q.isData3DTexture;if(P.isDepthTexture){let Fn=sn.get(P),Si=sn.get(Q),Di=sn.get(Fn.__renderTarget),zn=sn.get(Si.__renderTarget);be.bindFramebuffer(tt.READ_FRAMEBUFFER,Di.__webglFramebuffer),be.bindFramebuffer(tt.DRAW_FRAMEBUFFER,zn.__webglFramebuffer);for(let Mi=0;Mi<Ue;Mi++)fs&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,sn.get(P).__webglTexture,Mt,Ln+Mi),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,sn.get(Q).__webglTexture,Ae,di+Mi)),tt.blitFramebuffer(tn,rn,tn+Xe,rn+Re,Ze,Tn,Ze+Xe,Tn+Re,tt.DEPTH_BUFFER_BIT,tt.NEAREST);be.bindFramebuffer(tt.READ_FRAMEBUFFER,null),be.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(Mt!==0||P.isRenderTargetTexture||sn.has(P)){let Fn=sn.get(P),Si=sn.get(Q);be.bindFramebuffer(tt.READ_FRAMEBUFFER,_t),be.bindFramebuffer(tt.DRAW_FRAMEBUFFER,Tt);for(let Di=0;Di<Ue;Di++)fs?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Fn.__webglTexture,Mt,Ln+Di):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Fn.__webglTexture,Mt),Bs?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Si.__webglTexture,Ae,di+Di):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Si.__webglTexture,Ae),Mt!==0?tt.blitFramebuffer(tn,rn,tn+Xe,rn+Re,Ze,Tn,Ze+Xe,Tn+Re,tt.COLOR_BUFFER_BIT,tt.NEAREST):Bs?tt.copyTexSubImage3D(Ye,Ae,Ze,Tn,di+Di,tn,rn,Xe,Re):tt.copyTexSubImage2D(Ye,Ae,Ze,Tn,tn,rn,Xe,Re);be.bindFramebuffer(tt.READ_FRAMEBUFFER,null),be.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else Bs?P.isDataTexture||P.isData3DTexture?tt.texSubImage3D(Ye,Ae,Ze,Tn,di,Xe,Re,Ue,$n,Li,Zn.data):Q.isCompressedArrayTexture?tt.compressedTexSubImage3D(Ye,Ae,Ze,Tn,di,Zn.width,Zn.height,Ue,$n,Zn.data):tt.texSubImage3D(Ye,Ae,Ze,Tn,di,Xe,Re,Ue,$n,Li,Zn):P.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,Ae,Ze,Tn,Xe,Re,$n,Li,Zn.data):P.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,Ae,Ze,Tn,Zn.width,Zn.height,$n,Zn.data):tt.texSubImage2D(tt.TEXTURE_2D,Ae,Ze,Tn,Xe,Re,$n,Li,Zn);be.pixelStorei(tt.UNPACK_ROW_LENGTH,Fi),be.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,kn),be.pixelStorei(tt.UNPACK_SKIP_PIXELS,Os),be.pixelStorei(tt.UNPACK_SKIP_ROWS,Ei),be.pixelStorei(tt.UNPACK_SKIP_IMAGES,us),Ae===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&tt.generateMipmap(Ye),be.unbindTexture()},this.initRenderTarget=function(P){sn.get(P).__webglFramebuffer===void 0&&fn.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?fn.setTextureCube(P,0):P.isData3DTexture?fn.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?fn.setTexture2DArray(P,0):fn.setTexture2D(P,0),be.unbindTexture()},this.resetState=function(){Bt=0,bt=0,$t=null,be.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _s}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Bn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Bn._getUnpackColorSpace()}};var qe=(i,t,e)=>new ct(i,t,e),Fs=i=>()=>(i=i*16807%2147483647)/2147483647,qi=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-2;s<i.length;r=s,s+=2)i[s+1]>e!=i[r+1]>e&&t<(i[r]-i[s])*(e-i[s+1])/(i[r+1]-i[s+1])+i[s]&&(n=!n);return n},Rv=i=>{let t=0;for(let e=0;e<i.length;e+=2){let n=(e+2)%i.length;t+=i[e]*i[n+1]-i[n]*i[e+1]}return t/2},hi=(i,t,e)=>Math.max(t,Math.min(e,i));function Ui(i,t,e,n=1,s=1){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new zi(r);return a.wrapS=a.wrapT=Zr,a.repeat.set(n,s),a.colorSpace=si,a.anisotropy=8,a}var no=(i,t,e,n,s,r)=>{for(let a=0;a<n;a++){let o=r()>.5?255:0;i.fillStyle=`rgba(${o},${o},${o},${s*r()})`;let c=1+r()*3;i.fillRect(r()*t,r()*e,c,c)}};function Cv(){let i=Fs(77);return{concrete:Ui(256,256,(t,e,n)=>{t.fillStyle="#fff",t.fillRect(0,0,e,n);for(let s=0;s<26;s++){let r=i()*e,a=i()*n,o=30+i()*70,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,`rgba(90,95,92,${.05+i()*.07})`),c.addColorStop(1,"rgba(90,95,92,0)"),t.fillStyle=c,t.fillRect(0,0,e,n)}no(t,e,n,900,.07,i),t.strokeStyle="#0000001f",t.lineWidth=2,t.strokeRect(0,0,e,n),t.fillStyle="#0000002b";for(let s of[40,216])for(let r of[40,216])t.beginPath(),t.arc(s,r,3,0,7),t.fill()},1/3,1/3),paver:Ui(256,256,(t,e,n)=>{for(let s=0;s<8;s++)for(let r=0;r<4;r++){let a=232+i()*23|0;t.fillStyle=`rgb(${a},${a-3},${a-8})`,t.fillRect(r*64+s%2*32,s*32,64,32),t.fillRect(r*64+s%2*32-256,s*32,64,32),t.strokeStyle="#00000022",t.strokeRect(r*64+s%2*32,s*32,64,32)}no(t,e,n,700,.06,i)},1/2.4,1/2.4),road:Ui(512,512,(t,e,n)=>{t.fillStyle="#e6e6e6",t.fillRect(0,0,e,n);for(let s=0;s<26e3;s++){let r=i()>.5?255:0;t.fillStyle=`rgba(${r},${r},${r},${.1*i()})`,t.fillRect(i()*e,i()*n,2,2)}for(let s=0;s<14;s++){let r=i()*e,a=i()*n,o=40+i()*80,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(40,42,44,.07)"),c.addColorStop(1,"rgba(40,42,44,0)"),t.fillStyle=c,t.fillRect(0,0,e,n)}},1/4,1/4),grass:Ui(512,512,(t,e,n)=>{t.fillStyle="#dfe6d2",t.fillRect(0,0,e,n);for(let s=0;s<15e3;s++){t.strokeStyle=`rgba(${i()>.5?"255,255,200":"20,50,10"},${i()*.22})`;let r=i()*e,a=i()*n;t.beginPath(),t.moveTo(r,a),t.lineTo(r+i()*5-2.5,a-6),t.stroke()}},1/4,1/4),tile:Ui(128,128,(t,e,n)=>{for(let s=0;s<4;s++)for(let r=0;r<8;r++){let a=205+i()*50|0,o=t.createLinearGradient(r*16,0,r*16+16,0);o.addColorStop(0,`rgb(${a-70},${a-70},${a-70})`),o.addColorStop(.45,`rgb(${a},${a},${a})`),o.addColorStop(1,`rgb(${a-45},${a-45},${a-45})`),t.fillStyle=o,t.fillRect(r*16,s*32,16,32),t.fillStyle="#0000003a",t.fillRect(r*16,s*32+28,16,4)}},1/2.4,1/1.6),thatch:Ui(128,128,(t,e,n)=>{t.fillStyle="#c9b48c",t.fillRect(0,0,e,n);for(let s=0;s<1600;s++){t.strokeStyle=`rgba(${i()>.5?"255,240,200":"70,50,25"},${i()*.4})`;let r=i()*e,a=i()*n;t.beginPath(),t.moveTo(r,a),t.lineTo(r+i()*4-2,a+14),t.stroke()}},4,1),tower:Ui(256,256,(t,e,n)=>{t.fillStyle="#eceeed",t.fillRect(0,0,e,n);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=t.createLinearGradient(0,s*64,0,s*64+44);a.addColorStop(0,"#50687a"),a.addColorStop(1,i()>.7?"#8fa5b1":"#6d8798"),t.fillStyle=a,t.fillRect(r*64+8,s*64+12,48,40),t.fillStyle="#dfe2e1",t.fillRect(r*64+31,s*64+12,2,40),t.fillStyle="#c2c6c5",t.fillRect(r*64,s*64+56,64,5)}},1/12,1/12.4),raw:Ui(512,512,(t,e,n)=>{t.fillStyle="#f4f3f0",t.fillRect(0,0,e,n);for(let s=0;s<60;s++){let r=i()*e,a=i()*n,o=25+i()*90,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,`rgba(${i()>.6?"255,255,255":"80,84,80"},${.04+i()*.08})`),c.addColorStop(1,"rgba(90,95,92,0)"),t.fillStyle=c,t.fillRect(r-o,a-o,o*2,o*2)}no(t,e,n,2600,.07,i),t.strokeStyle="#0000002e",t.lineWidth=2,t.strokeRect(0,0,e,n)},1/4,1/4),brick:Ui(512,512,(t,e,n)=>{t.fillStyle="#8d8078",t.fillRect(0,0,e,n);let s=32,r=()=>{let a=i();return`rgb(${176+a*60|0},${120+a*42|0},${98+a*34|0})`};for(let a=-4;a<20;a++)for(let o=-4;o<20;o++){let c=((o+a)%4+4)%4;c===0?(t.fillStyle=r(),t.fillRect(o*s+1.5,a*s+1.5,s*2-3,s-3)):c===2&&(t.fillStyle=r(),t.fillRect(o*s+1.5,a*s+1.5,s-3,s*2-3))}no(t,e,n,2600,.12,i)},1/1.8,1/1.8),stone:Ui(512,512,(t,e,n)=>{t.fillStyle="#77746a",t.fillRect(0,0,e,n);let s=[];for(let r=0;r<8;r++)for(let a=0;a<8;a++)s.push([(r+.5+(i()-.5)*.75)*64,(a+.5+(i()-.5)*.75)*64]);s.forEach(([r,a])=>{let o=185+i()*60|0,c=`rgb(${o},${o-6},${o-18})`,u=Array.from({length:8},(f,m)=>[Math.cos(m*.785)*(27+i()*7),Math.sin(m*.785)*(27+i()*7)]);for(let f of[-e,0,e])for(let m of[-n,0,n])t.fillStyle=c,t.beginPath(),u.forEach((x,g)=>g?t.lineTo(r+f+x[0],a+m+x[1]):t.moveTo(r+f+x[0],a+m+x[1])),t.fill()}),no(t,e,n,2600,.12,i)},1/3.2,1/3.2),cover:Ui(512,512,(t,e,n)=>{t.fillStyle="#5d6b45",t.fillRect(0,0,e,n);for(let s=0;s<5200;s++){let r=i()*e,a=i()*n,o=i();t.fillStyle=`rgba(${70+o*110|0},${100+o*110|0},${45+o*60|0},.85)`,t.beginPath(),t.ellipse(r,a,2+i()*5,1+i()*2.5,i()*3.14,0,7),t.fill()}},1/3,1/3),wood:Ui(512,512,(t,e,n)=>{for(let s=0;s<8;s++){let r=i()*e;for(let a=0;a<2;a++){let o=190+i()*55|0;t.fillStyle=`rgb(${o},${o-22},${o-50})`,t.fillRect(r+a*256-e,s*64,256,64),t.fillRect(r+a*256,s*64,256,64),t.fillStyle="#0004",t.fillRect(r+a*256-e,s*64,2,64),t.fillRect(r+a*256,s*64,2,64)}for(let a=0;a<26;a++){t.strokeStyle=`rgba(80,45,20,${i()*.16})`;let o=s*64+i()*64;t.beginPath(),t.moveTo(0,o),t.bezierCurveTo(e*.3,o+i()*6-3,e*.6,o+i()*6-3,e,o),t.stroke()}t.fillStyle="#0005",t.fillRect(0,s*64,e,1.5)}},1/1.8,1/1.8),ftile:Ui(256,256,(t,e,n)=>{for(let s=0;s<2;s++)for(let r=0;r<2;r++){let a=238+i()*14|0;t.fillStyle=`rgb(${a},${a},${a-3})`,t.fillRect(r*128,s*128,128,128)}no(t,e,n,500,.04,i),t.strokeStyle="#0000002c",t.lineWidth=2;for(let s of[0,128,256])t.beginPath(),t.moveTo(s,0),t.lineTo(s,n),t.moveTo(0,s),t.lineTo(e,s),t.stroke()},1/1.2,1/1.2),net:Ui(64,64,(t,e,n)=>{t.clearRect(0,0,e,n),t.strokeStyle="#22272a",t.lineWidth=5;for(let s of[-64,-32,0,32,64,96])t.beginPath(),t.moveTo(s,0),t.lineTo(s+64,64),t.moveTo(s+64,0),t.lineTo(s,64),t.stroke()},6,6),vine:(()=>{let t=Ui(512,512,(e,n,s)=>{for(let r=0;r<34;r++){let a=i()*n,o=s*(.35+i()*.65),c=a;e.strokeStyle="#6d6a3a",e.lineWidth=1.5,e.beginPath(),e.moveTo(c,0),e.lineTo(c+i()*10-5,o),e.stroke();for(let u=0;u<o;u+=6){let f=i(),m=1-u/o*.35;e.fillStyle=`rgb(${95+f*95|0},${135+f*95|0},${45+f*50|0})`;for(let x of[-1,1]){let g=c+x*(4+i()*5)*m;for(let w of[-n,0,n])e.beginPath(),e.ellipse(g+w,u+i()*5,5.5*m,3.2*m,x*.6+i()-.5,0,7),e.fill()}c=a+Math.sin(u*.02+r)*4}}});return t.wrapT=Qi,t})(),big:(()=>{let t=Ui(128,128,(e,n,s)=>{for(let r=0;r<9;r++){let a=r*.7+i()*.4,o=150+i()*95|0;e.save(),e.translate(64,66),e.rotate(a),e.fillStyle=`rgb(${o*.8|0},${o},${o*.6|0})`,e.beginPath(),e.moveTo(4,0),e.bezierCurveTo(16,-20,42,-18,60,0),e.bezierCurveTo(42,18,16,20,4,0),e.fill(),e.strokeStyle="#ffffff55",e.lineWidth=1.5,e.beginPath(),e.moveTo(4,0),e.lineTo(58,0),e.stroke(),e.restore()}});return t.wrapS=t.wrapT=Qi,t})(),fins:Ui(512,512,(t,e,n)=>{t.fillStyle="#eceae4",t.fillRect(0,0,e,n);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=r*128,o=s*128,c=(r+s)%2;t.fillStyle="#8f9290",t.fillRect(a+8,o+12,112,92);let u=t.createLinearGradient(0,o+12,0,o+100);u.addColorStop(0,"#3d4f5d"),u.addColorStop(1,i()>.7?"#a8b7bf":"#6d8290"),t.fillStyle=u,t.fillRect(a+(c?14:52),o+18,62,80),t.fillStyle="#d9d8d2",t.fillRect(a+(c?44:82),o+18,3,80),t.fillRect(a+(c?14:52),o+60,62,3);for(let f=0;f<5;f++){t.fillStyle=f%2?"#dddbd4":"#c3c1ba",t.beginPath();let m=a+(c?80:8)+f*8;t.moveTo(m,o+12+(c?f*3:12-f*3)),t.lineTo(m+6,o+12+(c?f*3:12-f*3)),t.lineTo(m+6,o+104),t.lineTo(m,o+104),t.fill()}t.fillStyle="#c9c7c0",t.fillRect(a,o+112,128,5)}},1/12,1/12.4),leaf:(()=>{let t=Ui(128,128,(e,n,s)=>{for(let r=0;r<120;r++){let a=i()*7,o=Math.sqrt(i())*50,c=150+i()*105|0;e.save(),e.translate(64+Math.cos(a)*o,64+Math.sin(a)*o),e.rotate(i()*7),e.fillStyle=`rgb(${c},${c},${c*.85|0})`,e.beginPath(),e.ellipse(0,0,9+i()*5,3.5+i()*2,0,0,7),e.fill(),e.restore()}});return t.wrapS=t.wrapT=Qi,t})()}}var Be=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}tri(t,e,n,s,r,a,o,c){let u=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],f=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];(u[1]*f[2]-u[2]*f[1])*s[0]+(u[2]*f[0]-u[0]*f[2])*s[1]+(u[0]*f[1]-u[1]*f[0])*s[2]<0&&([e,n]=[n,e],[a,o]=[o,a]);for(let[m,x]of[[t,r],[e,a],[n,o]])this.p.push(m[0],m[1],m[2]),this.n.push(s[0],s[1],s[2]),this.u.push(x[0],x[1]),this.c.push(c.r,c.g,c.b)}quad(t,e,n,s,r,a,o){let c=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),u=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),[f,m,x,g]=o||[[0,t[1]],[c,t[1]],[c,t[1]+u],[0,t[1]+u]],w=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],I=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],v=[w[1]*I[2]-w[2]*I[1],w[2]*I[0]-w[0]*I[2],w[0]*I[1]-w[1]*I[0]];v[0]*r[0]+v[1]*r[1]+v[2]*r[2]<0&&([e,s]=[s,e],[m,g]=[g,m]),this.tri(t,e,n,r,f,m,x,a),this.tri(t,n,s,r,f,x,g,a)}flat(t,e,n,s,r){let a=f=>{let m=[];for(let x=0;x<f.length;x+=2)m.push(new oe(f[x],f[x+1]));return m},o=a(t),c=e.map(a);Ls.isClockWise(o)&&o.reverse(),c.forEach(f=>Ls.isClockWise(f)||f.reverse());let u=[o,...c].flat();for(let[f,m,x]of Ls.triangulateShape(o,c)){let g=[u[f],u[m],u[x]];s&&g.reverse();let w=g.map(v=>[v.x,n,v.y]),I=g.map(v=>[v.x,v.y]);this.tri(w[0],w[1],w[2],[0,s?1:-1,0],I[0],I[1],I[2],r)}}box(t,e,n,s,r,a,o,c){let u=Math.cos(r),f=Math.sin(r),m=(g,w)=>[t+g*n/2*u-w*s/2*f,e+g*n/2*f+w*s/2*u],x=[m(-1,-1),m(1,-1),m(1,1),m(-1,1)];for(let g=0;g<4;g++){let w=x[g],I=x[(g+1)%4],v=[(w[0]+I[0])/2-t,0,(w[1]+I[1])/2-e],M=Math.hypot(v[0],v[2])||1;this.quad([w[0],a,w[1]],[I[0],a,I[1]],[I[0],o,I[1]],[w[0],o,w[1]],[v[0]/M,0,v[2]/M],c)}this.quad(...x.map(g=>[g[0],o,g[1]]),[0,1,0],c,x)}beam(t,e,n,s){let r=qe(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=(Math.abs(r.y)>.95?qe(1,0,0):qe(0,1,0)).cross(r).normalize().multiplyScalar(n/2),o=r.clone().cross(a).normalize().multiplyScalar(n/2),c=(u,f,m)=>[u[0]+a.x*f+o.x*m,u[1]+a.y*f+o.y*m,u[2]+a.z*f+o.z*m];for(let[u,f,m,x]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){let g=qe(0,0,0).addScaledVector(a,u+m).addScaledVector(o,f+x).normalize();this.quad(c(t,u,f),c(t,m,x),c(e,m,x),c(e,u,f),[g.x,g.y,g.z],s)}}mesh(t,e=!0,n=!0){if(!this.p.length)return null;let s=new Ci;s.setAttribute("position",new Cn(this.p,3)),s.setAttribute("normal",new Cn(this.n,3)),s.setAttribute("uv",new Cn(this.u,2)),s.setAttribute("color",new Cn(this.c,3));let r=new ri(s,t);return r.castShadow=e,r.receiveShadow=n,r}},Pv=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};function Iv(i){let{place:t,canvas:e}=i,n=i.real||null,s=t.m/1e3,r=Math.max(...t.levels.map(l=>l.h)),a=500,o=r/2,c=l=>(l-a)*s,u=l=>(l-o)*s,f=l=>l/s+a,m=l=>l/s+o,x=t.levels.length,g=n?n.elev:t.levels.map((l,_)=>_*4),w=n?n.top:x*4,I=l=>l.map((_,d)=>d%2?u(_):c(_)),v=new zh({canvas:e,antialias:!0,powerPreference:"high-performance"}),M=Math.min(screen.width,screen.height)<500,O=Math.min(devicePixelRatio||1,2);v.setPixelRatio(O),v.shadowMap.enabled=!0,v.shadowMap.type=na,v.shadowMap.autoUpdate=!1,v.toneMapping=nl,v.localClippingEnabled=!1;let B=new Va,N=new Ji(50,1,.3,2500),k=Cv(),A=l=>new Sn(l),S=(l,_={})=>new yi({map:l,vertexColors:!0,side:Ai,..._}),U=new bs({side:ki,depthWrite:!1,fog:!1,uniforms:{a:{value:A("#3f86cf")},b:{value:A("#dcebf3")},cl:{value:1}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;uniform float cl;varying vec3 v;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}void main(){vec3 d=normalize(v);float h=clamp(d.y,0.,1.);vec3 c=mix(b,a,pow(h,.55));if(d.y>.03){vec2 q=d.xz/(d.y+.12)*1.3;float f=0.,w=.5;for(int i=0;i<5;i++){f+=w*ns(q);q=q*2.03+vec2(1.7,9.2);w*=.5;}c=mix(c,mix(b,vec3(1.),.75),smoothstep(.48,.8,f)*smoothstep(.03,.25,d.y)*cl);}float s=max(dot(d,normalize(vec3(-.55,1.05,.42))),0.);c+=vec3(1.,.93,.8)*(pow(s,900.)*4.+pow(s,24.)*.12)*cl;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),nt=new ri(new Ms(1800,24,12),U);B.add(nt),B.fog=new Io("#dcebf3",260,1500);let G=new el("#fff1d8",2.9),ot=new jo("#dcecff","#c9c0ae",2.05),dt=Math.max(t.m,r*s);G.castShadow=!0,G.shadow.mapSize.set(M?2048:4096,M?2048:4096),G.position.set(-dt*.55,dt*1.05,dt*.42),Object.assign(G.shadow.camera,{left:-dt*.85,right:dt*.85,top:dt*.85,bottom:-dt*.85,near:1,far:dt*3}),G.shadow.bias=-6e-4,G.shadow.normalBias=.25,B.add(G,ot);let it=new Qa(v),_t=new Va;_t.add(new ri(new Ms(50,16,8),U));let Tt=new ri(new dr(50,16),new pi({color:"#7d8272"}));Tt.rotation.x=-Math.PI/2,Tt.position.y=-4,_t.add(Tt);let Bt=it.fromScene(_t,.02).texture;it.dispose();let bt={lm:{value:null},wk:{value:.5},eL:{value:g},org:{value:new jn(c(0),u(0),1e3*s,r*s)}};function $t(l,_){return l.onBeforeCompile=d=>{Object.assign(d.uniforms,{lm:bt.lm,wk:bt.wk,eL:bt.eL,org:bt.org}),_&&(d.uniforms.eR={value:_.a},d.uniforms.eD={value:_.d}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
wP=(modelMatrix*wq).xyz;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D lm;uniform float wk;uniform float eL[${x}];uniform vec4 org;`+(_?`uniform vec4 eR[${_.a.length}];uniform vec2 eD[${_.a.length}];`:"")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{int li=0;for(int i=0;i<${x};i++)if(wP.y>=eL[i]-.25)li=i;vec2 g=(wP.xz-org.xy)/org.zw;if(g.x>0.&&g.y>0.&&g.x<1.&&g.y<1.&&wP.y<${(w+.2).toFixed(1)}){vec4 q=texture2D(lm,(vec2(float(li-(li/4)*4),float(li/4))+clamp(g,.004,.996))*vec2(.25,${x>4?"0.5":"1."}));float ao=mix(q.b,1.,smoothstep(0.,1.4,wP.y-eL[li]));reflectedLight.indirectDiffuse*=mix(.5,1.,q.r)*ao;reflectedLight.directDiffuse*=mix(.7,1.,ao);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.84,.62)*q.g*wk*ao;}}`),_&&(d.fragmentShader=d.fragmentShader.replace("void main() {",`void main() {
for(int i=0;i<${_.a.length};i++){vec2 q=wP.xz-eR[i].xy;if(abs(dot(q,eD[i]))<eR[i].z&&abs(dot(q,vec2(-eD[i].y,eD[i].x)))<eR[i].w)discard;}`))},l.customProgramCacheKey=()=>"lit"+(_?_.a.length:0),l}let Ct=(l,_)=>$t(S(l,_)),xt={wall:Ct(k.concrete),tile:S(k.tile),paver:Ct(k.paver),road:Ct(k.road),grass:Ct(k.grass),plain:Ct(null),raw:Ct(k.raw),brick:Ct(k.brick),stone:Ct(k.stone),cover:Ct(k.cover),wood:Ct(k.wood),ftile:Ct(k.ftile),net:S(k.net,{transparent:!0,depthWrite:!1,opacity:.85}),vine:S(k.vine,{alphaTest:.35}),glow:new pi({vertexColors:!0,toneMapped:!1}),glass:new pr({color:"#a9c4cc",metalness:.55,roughness:.08,envMap:Bt,envMapIntensity:.9,transparent:!0,opacity:.34,side:Ai,depthWrite:!1})},ve={deck:["wall","#b9b5ab"],walk:["raw","#cbc9c2"],road:["road","#83878a"],park:["raw","#a9aba8"],grass:["grass","#86a35c"]},Pe=t.levels.map((l,_)=>l.rooms.map((d,y)=>{let E=d[6]?d[6].slice():[d[1],d[2],d[1]+d[3],d[2],d[1]+d[3],d[2]+d[4],d[1],d[2]+d[4]];if(Rv(E)<0){let D=[];for(let Y=E.length-2;Y>=0;Y-=2)D.push(E[Y],E[Y+1]);E=D}let C=E.filter((D,Y)=>!(Y%2)),j=E.filter((D,Y)=>Y%2),W=d[1]+d[3]/2,b=d[2]+d[4]/2;return qi(E,W,b)||(W=C.reduce((D,Y)=>D+Y)/C.length,b=j.reduce((D,Y)=>D+Y)/j.length),{r:d,p:E,l:_,i:y,name:d[0]||(d[7]?"Unit "+d[7]:""),x:W,y:b,bb:[Math.min(...C),Math.min(...j),Math.max(...C),Math.max(...j)],pav:n&&/^GP/.test(d[7]||""),kiosk:n&&/-K\d/.test(d[7]||"")}})),je=t.levels.map((l,_)=>n?n.floors[_]:[[l.base||[0,0,1e3,0,1e3,l.h,0,l.h],[],"walk"]]),Lt=(l,_,d)=>Pe[l].find(y=>_>=y.bb[0]&&_<=y.bb[2]&&d>=y.bb[1]&&d<=y.bb[3]&&qi(y.p,_,d)),fe=(l,_,d)=>je[l].some(y=>qi(y[0],_,d)&&!y[1].some(E=>qi(E,_,d)))||!!Lt(l,_,d),Fe=(l,_,d)=>{for(let y=l+1;y<x;y++)if(fe(y,_,d))return g[y];return 0},Ie=t.levels.map(()=>{let l=new Xn;return l.lid=new Xn,l.tags=new Xn,l.add(l.lid,l.tags),B.add(l),l}),Se=new Xn;B.add(Se);let Qe=[],Yn=[],Ve=t.levels.map(()=>[]),Mn=[],En=new Map;Pe.flat().forEach(l=>{l.r[0]&&!En.has(l.r[0])&&(En.set(l.r[0],Mn.length),Mn.push(l))});let qt=8,ge=Math.max(1,Math.ceil(Math.max(1,Mn.length)/qt)),ce=document.createElement("canvas");ce.width=2048,ce.height=Math.min(4096,ge*48);let Ge=256,we=ce.height/ge,nn=ce.getContext("2d"),Je=[["#1d2a35","#fff"],["#fff","#1d2a35"],["#12664f","#fff"],["#a3242b","#fff"],["#f4c63d","#2a2110"],["#25407a","#fff"],["#efe6d6","#5a3a22"],["#2b2b2b","#ffd98a"],["#e6772e","#fff"],["#5b3a78","#fff"]],Rn=[[/BookXcess/,["#1f1f1f","#ffffff"]],[/Village Grocer/,["#2f6b3c","#ffffff"]],[/DIY/,["#ffd400","#1c1c1c"]],[/Watsons/,["#0a8f96","#ffffff"]],[/Luckin/,["#1f3f9e","#ffffff"]],[/Mixue/,["#d4252c","#ffffff"]],[/Chagee/,["#1f3a70","#f3ead6"]],[/Burger King/,["#f3e7d3","#c8351f"]],[/Anytime/,["#4b2d7f","#ffffff"]],[/Eco Shop/,["#1d8f4d","#ffffff"]],[/MyNews/,["#d9272e","#ffffff"]],[/Focus Point/,["#ffffff","#cc2030"]],[/San Francisco/,["#6a1f2b","#f6ead2"]]],In=l=>{let _=7;for(let d of l)_=_*31+d.charCodeAt(0)>>>0;return _};Mn.forEach((l,_)=>{let d=_%qt*Ge,y=(_/qt|0)*we,[E,C]=(Rn.find(b=>b[0].test(l.r[0]))||[0,Je[In(l.r[0])%Je.length]])[1];nn.fillStyle=E,nn.fillRect(d,y,Ge,we),nn.fillStyle=C,nn.textAlign="center",nn.textBaseline="middle";let j=we*.62;nn.font=`800 ${j}px system-ui,sans-serif`;let W=nn.measureText(l.r[0]).width;W>Ge-16&&(j*=(Ge-16)/W,nn.font=`800 ${j}px system-ui,sans-serif`),nn.fillText(l.r[0],d+Ge/2,y+we/2+1)});let Nn=new zi(ce);Nn.colorSpace=si,Nn.anisotropy=v.capabilities.getMaxAnisotropy();let tt=new pi({map:Nn,toneMapped:!1,side:Ai}),mi=new pi({map:Nn,toneMapped:!1,side:Ai,polygonOffset:!0,polygonOffsetFactor:-4}),wn=l=>{let _=l%qt/qt,d=1-(l/qt|0)/ge;return[[_,d-1/ge],[_+1/qt,d-1/ge],[_+1/qt,d],[_,d]]},We=A("#fff"),be=["#f0c8a4","#e3b088","#cf9a70","#b07a52","#8a5a3b","#6b4530"],ui=["#e9e6df","#2f3e55","#a8463c","#5f7a68","#c79a55","#7d8f9c","#33383b","#d9b0b8","#4f7fa8","#e0c25a","#7a5a8a","#f4f3ee"],sn=["#2b3344","#3a3f47","#5a5348","#1f2226","#6b7484","#b9a78a"],fn=["#1b1715","#2b1f18","#3d2a1e","#15120f","#6b6460"],z=["#d9c7b0","#8a5f6b","#2f3a4a","#b7c4b1","#c99aa0","#6f7f92"],R=(l,_)=>_[l()*_.length|0],vt=l=>{let _=l()<.3,d=l()<.09;return{skin:R(l,be),top:R(l,ui),low:R(l,sn),hair:_?R(l,z):R(l,fn),scarf:_,long:_||l()<.12,h:d?.62+l()*.15:.92+l()*.14,w:.92+l()*.2,bag:l()<.35}},jt=t.levels.map(()=>[]),Xt=new Map,ye=[],re=[],zt=[],kt=(l,_,d,y,E,C,j,W)=>{let b=_.join("|");Xt.has(b)||Xt.set(b,_),ye.push([l,b,d,y,E,C,j,W])};function Te(){let l=[...Xt.keys()];if(!l.length)return;let _=document.createElement("canvas"),d=96,y=2;_.width=1024,_.height=Math.ceil(l.length/y)*d;let E=_.getContext("2d"),C=new Map;l.forEach((D,Y)=>{let[$,st,ut]=Xt.get(D),At=Y%y*512,ft=(Y/y|0)*d;C.set(D,[At/1024,1-(ft+d)/_.height,(At+512)/1024,1-ft/_.height]),E.fillStyle="#17201f",E.fillRect(At,ft,512,d),E.fillStyle="#ffd24a",E.fillRect(At,ft,96,d),E.fillStyle=E.strokeStyle="#17201f",E.lineWidth=7,E.lineCap="round",E.lineJoin="round";let mt=At+48,lt=ft+48;if(E.beginPath(),$==="lift"){E.rect(mt-24,lt-32,48,64),E.moveTo(mt,lt-32),E.lineTo(mt,lt+32),E.stroke();for(let Wt of[-1,1])E.beginPath(),E.moveTo(mt+Wt*12-7,lt+Wt*5),E.lineTo(mt+Wt*12+7,lt+Wt*5),E.lineTo(mt+Wt*12,lt-Wt*9+(Wt>0,0)),E.fill()}else{let Wt=$==="up"?1:-1;if($==="stairs"){E.moveTo(mt-32,lt+26);for(let Ce=0;Ce<4;Ce++)E.lineTo(mt-32+Ce*16,lt+26-(Ce+1)*13),E.lineTo(mt-16+Ce*16,lt+26-(Ce+1)*13);E.stroke()}else E.moveTo(mt-36,lt+Wt*26),E.lineTo(mt-18,lt+Wt*26),E.lineTo(mt+18,lt-Wt*22),E.lineTo(mt+36,lt-Wt*22),E.stroke(),E.beginPath(),E.moveTo(mt-22,lt-30),E.lineTo(mt-22,lt-4),E.moveTo(mt-32,Wt>0?lt-20:lt-14),E.lineTo(mt-22,Wt>0?lt-31:lt-3),E.lineTo(mt-12,Wt>0?lt-20:lt-14),E.stroke()}E.fillStyle="#fff",E.textAlign="left",E.textBaseline="middle",E.font="800 44px system-ui,sans-serif",E.fillText(st,At+116,ft+34,380),E.fillStyle="#ffd24a",E.font="700 32px system-ui,sans-serif",E.fillText(ut,At+116,ft+72,380)});let j=new zi(_);j.colorSpace=si,j.anisotropy=4;let W=new pi({map:j,vertexColors:!0,toneMapped:!1}),b=t.levels.map(()=>new Be);for(let[D,Y,$,st,ut,At,ft,mt]of ye){let lt=At*96/512,Wt=C.get(Y),Ce=Math.cos(ft),T=Math.sin(ft);for(let ee of mt?[1,-1]:[1]){let Zt=Ce*At/2*ee,Me=-T*At/2*ee,xe=T*ee,Ne=Ce*ee,ie=mt?.035:.012;b[D].quad([$-Zt+xe*ie,st,ut-Me+Ne*ie],[$+Zt+xe*ie,st,ut+Me+Ne*ie],[$+Zt+xe*ie,st+lt,ut+Me+Ne*ie],[$-Zt+xe*ie,st+lt,ut-Me+Ne*ie],[xe,0,Ne],We,[[Wt[0],Wt[1]],[Wt[2],Wt[1]],[Wt[2],Wt[3]],[Wt[0],Wt[3]]])}}b.forEach((D,Y)=>{let $=D.mesh(W,!1,!1);$&&Ie[Y].add($)})}let Ee=(n?n.esc:[]).map(([l,_,d,y,E,C])=>{let j=C==="s"||C==="h",W=g[E]-g[y],b=W/Math.tan(C==="t"?.21:C==="h"?.6:.55),D=d*Math.PI/180,Y=Math.cos(D),$=Math.sin(D),st=c(l),ut=u(_);return{f:y,t:E,rise:W,run:b,dx:Y,dz:$,an:D,x:st,z:ut,lo:[st-Y*(b/2+1),ut-$*(b/2+1)],hi:[st+Y*(b/2+1),ut+$*(b/2+1)],w:C==="t"?1.5:j?C==="h"?2:1.7:1.1,belt:C==="t",st:j,hedge:C==="h",off:0,way:1}});function q(l,_){let d=Ee.filter(y=>y.t===_);return!d.length||!l.onBeforeCompile?l:$t(l.clone(),{a:d.map(y=>{let E=-y.run/2+y.run*hi(1-2.6/y.rise,0,.5),C=y.run/2-.15;return new jn(y.x+y.dx*(E+C)/2,y.z+y.dz*(E+C)/2,(C-E)/2,y.w/2+.35)}),d:d.map(y=>new oe(y.dx,y.dz))})}let Pt=t.levels.map(()=>[]),Ft=t.levels.map(()=>[]),Qt=(n?n.pav:[]).map(([l,_,d,y])=>({x:c(l),z:u(_),u:l,v:_,r:d*s,top:y})),de=(l,_,d,y)=>Ee.some(E=>{if(l<E.f||l>E.t)return!1;let C=_-E.x,j=d-E.z;return Math.abs(C*E.dx+j*E.dz)<E.run/2+2+y&&Math.abs(-C*E.dz+j*E.dx)<E.w/2+.3+y}),le=n&&n.courts,He=le?((l,_)=>(d,y)=>[c(le.x)+d*l-y*_,u(le.y)+d*_+y*l])(Math.cos(le.a),Math.sin(le.a)):null;if(le)for(let l=-le.w+1.5;l<le.w;l+=2.6)for(let _=-le.d+1.5;_<le.d;_+=2.6){let d=He(l,_);Pt[le.l].push([d[0],d[1],1.7])}if(n)for(let[l,_,d]of n.lanes||[])for(let y=2;y<d.length;y+=2){let E=[c(d[y-2]),u(d[y-1])],C=[c(d[y]),u(d[y+1])],j=Math.ceil(Math.hypot(C[0]-E[0],C[1]-E[1])/1.5);for(let W=0;W<=j;W++)Pt[l].push([E[0]+(C[0]-E[0])*W/j,E[1]+(C[1]-E[1])*W/j,_/2])}let te=n?[c(500),u(800)]:[0,0],mn=(l,_,d)=>[0,1,2,3,4,5,6,7].map(y=>[l+Math.cos(y*Math.PI/4)*d,_+Math.sin(y*Math.PI/4)*d]),ze=(l,_,d,y)=>!Pt[l].some(E=>Math.hypot(E[0]-_,E[1]-d)<E[2]+y)&&!de(l,_,d,y)&&!Lt(l,f(_),m(d))&&fe(l,f(_),m(d))&&mn(_,d,y).every(E=>!Lt(l,f(E[0]),m(E[1]))&&fe(l,f(E[0]),m(E[1])));for(let l of Qt){l.out=Math.min(l.r*1.34,...Qt.filter(_=>_!==l).map(_=>Math.hypot(_.x-l.x,_.z-l.z)-_.r-.5));for(let _=3;_<=Math.min(x-1,l.top+1);_++)for(;l.out>l.r*1.05&&mn(l.x,l.z,l.out).some(d=>fe(_,f(d[0]),m(d[1])));)l.out-=.15;for(let _=2;_<=l.top;_++)Pt[_].push([l.x,l.z,l.out+.3]);l.gate={};for(let _=3;_<=l.top;_++){let d=-1,y=0;for(let E=0;E<16;E++){let C=(E+.5)/16*6.2832,j=0;for(let W of[1.18,1.35,1.6])for(let b of[-.16,0,.16]){let D=f(l.x+Math.cos(C+b)*l.r*W),Y=m(l.z+Math.sin(C+b)*l.r*W);je[_].some($=>qi($[0],D,Y)&&!$[1].some(st=>qi(st,D,Y)))&&(j+=1)}j>y&&!de(_,l.x+Math.cos(C)*l.r*1.3,l.z+Math.sin(C)*l.r*1.3,.3)&&(y=j,d=E)}if(d>=0){let E=(d+.5)/16*6.2832;l.gate[_]={i:d,a:E,x:l.x+Math.cos(E)*l.r*1.28,z:l.z+Math.sin(E)*l.r*1.28}}}}let De=[];n&&je.forEach((l,_)=>l.forEach(d=>{if(d[2]!=="deck")return;let y=I(d[0]);for(let E=0;E<y.length;E+=2){let C=(E+2)%y.length,j=Math.hypot(y[C]-y[E],y[C+1]-y[E+1]),W=Math.max(1,Math.round(j/4.2));for(let b=0;b<W;b++){let D=y[E]+(y[C]-y[E])*(b+.5)/W,Y=y[E+1]+(y[C+1]-y[E+1])*(b+.5)/W,$=y.filter((At,ft)=>!(ft%2)).reduce((At,ft)=>At+ft)/(y.length/2),st=D+($-D)*.02,ut=Y;if(!(Qt.some(At=>Math.hypot(At.x-st,At.z-ut)<At.r*1.08+.3)||de(2,st,ut,.3)||de(3,st,ut,.3)||Lt(2,f(st),m(ut)))){De.push([st,ut,_]);for(let At=2;At<_;At++)Pt[At].push([st,ut,.5]),Ft[At].push([st,ut,.16])}}}}));let yn=[];if(n){let l=[];t.levels.forEach((d,y)=>d.pins.forEach(E=>{if(E[0]!=="lift")return;let C=c(E[1]),j=u(E[2]),W=l.find(b=>!b.p.some(D=>D[0]===y)&&Math.hypot(b.x-C,b.z-j)<11);W||l.push(W={p:[],x:C,z:j}),W.p.push([y,C,j]),W.x=W.p.reduce((b,D)=>b+D[1],0)/W.p.length,W.z=W.p.reduce((b,D)=>b+D[2],0)/W.p.length}));let _=(d,y,E,C)=>{for(let j=0;j<C;j+=.5)for(let W=0;W<(j?16:1);W++){let b=y+Math.cos(W*.3927)*j,D=E+Math.sin(W*.3927)*j;if(d.every(Y=>ze(Y,b,D,1.3)&&[-1,1].some($=>ze(Y,b,D+$*1.9,.5))))return[b,D]}return null};l.forEach((d,y)=>{let E=_(d.p.map(C=>C[0]),d.x,d.z,20);E||console.warn("lift "+y+" has no straight shaft");for(let[C,j,W]of d.p){let b=E||_([C],j,W,9);if(b){yn.push({l:C,x:b[0],z:b[1],id:y}),Pt[C].push([b[0],b[1],1.7]);for(let D of[-1,1])Pt[C].push([b[0],b[1]+D*1.9,.75])}}})}let fi=[];(n&&n.trees||[]).forEach((l,_)=>l.forEach(d=>{let y=c(d[0]),E=u(d[1]);if(!ze(_,y,E,.5))return;let C=8+(d[0]*7+d[1])%5;for(let j of[C,10,8.5,7,5.6,4.4])for(let W of[1,.8,.62]){let b=d[2]*s*W,D=g[_]+j,Y=!0;for(let $=_+1;$<x&&Y&&!(g[$]>D+b);$++)fe($,f(y),m(E))?Y=!1:g[$]>D-b*.8&&(Y=mn(y,E,b*.95).every(st=>!fe($,f(st[0]),m(st[1]))));if(Y&&!Qt.some($=>g[Math.min(x-1,$.top+1)]+2>D-b*.8&&Math.hypot($.x-y,$.z-E)<$.out+b*.9)&&!Pe[_].some($=>!$.pav&&D-b<g[_]+4&&Math.hypot(hi(f(y),$.bb[0],$.bb[2])-f(y),hi(m(E),$.bb[1],$.bb[3])-m(E))*s<b)){fi.push(Object.assign([y,g[_],E,b,_],{h:j})),Pt[_].push([y,E,.5]),Ft[_].push([y,E,.24]);return}}}));let bn=Fs(4242),er=new $s(1,1,1),nr=["#e9e6df","#dcd9d2","#e4ddd0","#d6dad8"].map(A),Gi=A("#33383b"),es=A("#c9c6bf"),Vh=i.col.map(l=>A(l).lerp(A("#fff"),.45)),ir=l=>/caf|coffee|kopi|tea|chagee|mixue|restor|kitchen|food|noodle|chicken|burger|pizza|bak|sushi|grill|bbq|nasi|mee|cuisine|dapur|zuby|rasa|botanist|thai|korean|cream|dessert|bistro|hot|brew|eat|luckin|barba|steak|western|juice|bubble/i.test(l)?"food":/salon|hair|barber|nail|beaut|spa|lash|cut|wellness|physio|massage/i.test(l)?"care":/mart|grocer|shop|pharm|watson|news|store|book|eco|optic|phone|talk|vape|mobile|gadget|fashion|cloth|pet/i.test(l)?"shop":/kinder|academy|school|music|learn|tuition|studio|art/i.test(l)?"class":/gym|fit|martial|pilates|yoga|dance/i.test(l)?"gym":"desk",la=[[/BookXcess/,{fl:["raw","#b9b6ae"],wall:["books"],mid:["books2","books2","table"],rows:3.4,till:"till",bays:1,tone:["#ffffff","#c2423a"]}],[/Village Grocer/,{fl:["ftile","#e9e6dd"],wall:["fridge","fridge","produce"],mid:["aisle"],rows:2.9,till:"belt",door:"produce",tone:["#2f6b3c","#ffffff"]}],[/Bakez Grocer|MyNews|Emart|Kedai Mari/i,{fl:["ftile","#eceae4"],wall:["fridge","rack"],mid:["aisle"],rows:2.5,till:"till",back:"drinks"}],[/Eco Shop|DIY/i,{fl:["ftile","#ecebe6"],wall:["aisle1"],mid:["aisle"],rows:2.6,till:"belt"}],[/Watsons|iTherbs|Kaysha|Jin Gwan|Botanist Services|Kurechii/i,{fl:["ftile","#f3f3f1"],wall:["cosmetic"],mid:["aisle"],rows:2.6,till:"till",back:"cosmetic"}],[/Food Court/i,{fl:["ftile","#d9d2c2"],wall:["stall"],mid:["long"],rows:2.9}],[/Burger King|Fuel Shack|Wallace|Dokebi|Ayam Gepuk|Zans Pizza|Hot & Roll|Geprek/i,{fl:["ftile","#cfc6b8"],wall:["booth"],mid:["food","booth"],till:"bar",back:"fryer"}],[/Mixue|Chagee|Auntea|Cha Tra Mue|Wow Tea|Kocha|HWC|Luckin|Celsius|Coffee|Kopi|Maybematcha|Matcha|Tinklewave/i,{fl:["wood","#c9a27a"],wall:["sofa","shelfy"],mid:["round","food","round"],till:"bar",back:"brew"}],[/Pastribella|Baker|Toast|Dessert|Dotty/i,{fl:["wood","#d8bd97"],wall:["sofa","bread"],mid:["round","food"],till:"cakes",back:"brew"}],[/Bored/i,{fl:["wood","#a9825c"],wall:["games"],mid:["play"],till:"till"}],[/Shisha/i,{fl:["wood","#6f4f3a"],wall:["sofa"],mid:["pipe"],till:"till"}],[/Esport|Virtual Space/i,{fl:["raw","#3a3f48"],wall:["pc"],mid:["pc"],rows:2.5,till:"till",back:"drinks"}],[/Focus Point|Optique|Optometry/i,{fl:["wood","#dcc7a4"],wall:["specs"],mid:["case","mirror"],till:"case"}],[/UR By Switch|iTools|Digital Pylot/i,{fl:["wood","#e0d2b8"],wall:["gadget"],mid:["phones"],till:"till"}],[/Vape/i,{fl:["raw","#6d7276"],wall:["cosmetic"],mid:["case"],till:"case"}],[/Anytime|Glam Fit|Kinofit|Terus Tumboh|Stealzone/i,{fl:["raw","#4b5055"],wall:["dumb","tread","mirrorw"],mid:["tread","bench","press"],till:"till"}],[/Pilates|Yoga|Barre/i,{fl:["wood","#d9b98c"],wall:["mirrorw"],mid:["mat"],rows:2.2,till:"till"}],[/Gymnastic/i,{fl:["raw","#3f6fa8"],wall:["crash"],mid:["beamg","crash","vault"]}],[/Fight|Hammerfist|Taekwondo|Self Defense|SheFights/i,{fl:["raw","#b13a34"],wall:["bag","mirrorw"],mid:["bag","mat"]}],[/Clean Pro/i,{fl:["ftile","#dfe9ee"],wall:["washer"],mid:["fold"]}],[/Dental|Pergigian/i,{fl:["ftile","#eef2f2"],wall:["wait","cabinet"],mid:["dent"],till:"till",back:"cabinet"}],[/Haemodialysis/i,{fl:["ftile","#e6eeee"],wall:["dialysis"],mid:["dialysis"],rows:2.6,till:"till"}],[/Clinic|Klinik|Medical|Healthcare|Avisena|Medlife|Laser/i,{fl:["ftile","#e9eff0"],wall:["wait","cabinet"],mid:["bed"],till:"till",back:"cabinet"}],[/Veterinary/i,{fl:["ftile","#e3ebe4"],wall:["cage","wait"],mid:["bed"],till:"till",back:"cabinet"}],[/Hair|Barba Bros|Cut|Barber|Salon|MPW Sanam/i,{fl:["wood","#cdb08a"],wall:["care"],mid:["wash","care"],till:"till"}],[/Beaut|Lash|Spa|Urut|Alchemy|Yang Li|Zen Den/i,{fl:["wood","#dcc3a2"],wall:["cosmetic","sofa"],mid:["bed"],till:"till"}],[/Pre School|Preschool|Child|QDees|QKids|Kidz|Kids|Garten|Kiddo|Little Master|Dino|Green Shoots|Discovery/i,{fl:["wood","#e2c79c"],wall:["cubby","board"],mid:["tiny","rug"]}],[/Music/i,{fl:["wood","#b98f62"],wall:["guitar"],mid:["piano","drum"],till:"till"}],[/Film|Picture|Shutter|Lawa|Next Studio|Bolt Studio|Fusion Studio/i,{fl:["raw","#b9bcbd"],wall:["cabinet"],mid:["shoot","desk"]}],[/Academy|Eduwis|English|Learning|Baihaqi|Studylab|Ebright|La Bright|Art\b|Training|Go Learn|Acumen/i,{fl:["ftile","#dfe6e6"],wall:["board","cabinet"],mid:["class"],rows:2}],[/Fashion|Emporium|Ilham|Luxury|Farahs|Gisomo|Antibodi|Pyjamas|Tackle Classic|2 Monsters|Ahorro|Embun|Sabrina|Glass Galore|AJ Wonderland/i,{fl:["wood","#dac6a6"],wall:["rail"],mid:["rail","dummy"],till:"till"}],[/Curtain/i,{fl:["wood","#cbb08a"],wall:["drape"],mid:["fold"],till:"till"}],[/Kuma Journals|Print Here|Candle|Balloon|OWL Baby|Lume|Bits and Blob/i,{fl:["wood","#e0cdae"],wall:["gifts"],mid:["gifttable"],till:"till"}],[/Money Changer/i,{till:"rates"}],[/Glassbox|Lounge|Tamarind Suites|Avenue/i,{fl:["wood","#b99a77"],wall:["sofa"],mid:["round","sofa2"]}]],io={food:{wall:["sofa","shelfy"],mid:["food","food","booth"],till:"till",back:"shelfy"},shop:{wall:["rack"],mid:["shop"]},care:{wall:["care"],mid:["care"]},gym:{wall:["mirrorw"],mid:["gym"]},class:{wall:["board","low"],mid:["class"]},desk:{wall:["cabinet","low"],mid:["pod","desk","desk","meet"],back:"cabinet"}},so=(l,_)=>(la.find(d=>d[0].test(l))||[0,io[_]])[1],Ss={till:[1.15,.32],bar:[1.5,.36],cakes:[1.5,.4],belt:[1.4,.5],case:[.95,.34],rates:[.8,.3],books2:[1.15,.36],aisle:[1.2,.42],table:[.9,.5],long:[1.3,.85],booth:[.7,.95],round:[.75,.75],play:[1,1],pipe:[.95,.95],pc:[.75,.75],phones:[1.1,.45],mirror:[.4,.3],tread:[.45,.95],bench:[.7,.8],press:[.95,.75],mat:[.35,.95],crash:[1,.6],beamg:[1.6,.3],vault:[.6,.8],bag:[.35,.35],fold:[.95,.45],dent:[.75,1],dialysis:[.75,.85],bed:[.45,1],wash:[.45,.75],tiny:[.75,.75],rug:[1,.9],piano:[.8,.7],drum:[.8,.7],shoot:[1.2,1.2],class:[.6,.75],rail:[.8,.32],dummy:[.35,.35],gifttable:[.8,.5],sofa2:[1,1],pod:[1.3,1.25],meet:[1.2,1],produce:[1,.4],food:[1.2,.46],shop:[1,.38],care:[1,.5],gym:[.95,.65],desk:[.7,.8]},ml={care:[.7,.24],tread:[.45,.95],pc:[.75,.75],stall:[1.1,.7],washer:[1,.36],fridge:[1.08,.36],cage:[1,.34],dialysis:[.75,.85],booth:[.7,.95],bag:[.35,.35],crash:[1,.3],guitar:[1,.2],mirrorw:[1,.1],board:[1,.1],drape:[1,.16],produce:[1,.4],rail:[.8,.32]},ro=["#f3efe6","#efeeea","#e9e2d2","#e2e6e2","#f1e8dc"].map(A),xr=["#5f7a68","#a8553f","#38434c","#c79a55","#7d8f9c","#e4dccb","#8a6a50"].map(A),ca=A("#fff1cf"),gl=["#cfe08a","#b4cf7a","#dbe69c","#9fbd68"].map(A),ao={food:[["wood","#c79a6d"],["brick","#d8b8a6"],["ftile","#d9d4c8"],["wood","#8f6a4a"]],shop:[["ftile","#f0efea"],["raw","#d9d7d0"]],care:[["wood","#d8bd97"],["ftile","#efe9e2"]],gym:[["raw","#5a6064"],["wood","#c9a06a"]],class:[["wood","#dcc09a"],["ftile","#dfe8ea"]],desk:[["raw","#a7acaf"],["wood","#b99a77"],["ftile","#e4e4e0"]]},xl=t.levels.map(()=>[]),ha=t.levels.map(()=>[]),_l=l=>{let _=document.createElement("canvas");_.width=_.height=128;let d=_.getContext("2d");l(d,Fs(91));let y=new zi(_);return y.colorSpace=si,y.anisotropy=4,$t(new yi({map:y}))},vl=_l((l,_)=>{l.fillStyle="#3a2c22",l.fillRect(0,0,128,128);for(let d=0;d<128;){let y=8+_()*11,E=96+_()*32,C=["#fff","#e9dcc8","#cfe0ea","#f0cfc6","#d6e6cf","#8d8d95","#f3e6b8","#c9b9dc"][_()*8|0];l.fillStyle=C,l.fillRect(d,128-E,y-1.2,E),l.fillStyle="#0004",l.fillRect(d+y*.3,128-E*.85,y*.3,E*.45),l.fillStyle="#0003",l.fillRect(d,128-E*.2,y-1.2,5),d+=y}}),P=_l((l,_)=>{l.fillStyle="#5a5a58",l.fillRect(0,0,128,128);for(let d=0;d<4;d++){let y=d*32,E=104+_()*22;l.fillStyle="#fff",l.fillRect(y+1,128-E,29,E),l.fillStyle=["#e8d9b8","#c9dcea","#f0d0c8","#d5e6cc"][d],l.fillRect(y+4,128-E*.72,23,E*.42),l.fillStyle="#0005",l.fillRect(y+7,128-E*.62,17,5),l.fillRect(y+7,128-E*.5,11,4)}}),Q=new pi({toneMapped:!1});xt.dark=S(null),xt.inst=$t(new yi);let Et=[];if((n&&t.levels[4]?t.levels[4].flats.find(l=>l[0]===2):null)&&Qt.length){let l=[Qt.reduce((d,y)=>d+y.x,0)/Qt.length,Qt.reduce((d,y)=>d+y.z,0)/Qt.length],_=Qt.slice().sort((d,y)=>Math.atan2(d.z-l[1],d.x-l[0])-Math.atan2(y.z-l[1],y.x-l[0]));_.forEach((d,y)=>{let E=_[(y+1)%_.length];Et.push([d.x,d.z,E.x,E.z,1.1]);let C=Math.hypot(d.x-l[0],d.z-l[1])||1;Et.push([d.x,d.z,d.x+(d.x-l[0])/C*16,d.z+(d.z-l[1])/C*16,1])})}let Mt=(l,_,d)=>{let y=d[2]-d[0],E=d[3]-d[1],C=hi(((l-d[0])*y+(_-d[1])*E)/(y*y+E*E||1),0,1);return Math.hypot(l-d[0]-y*C,_-d[1]-E*C)},Ae=(l,_,d)=>l===2&&(Et.some(y=>Mt(_,d,y)<y[4]+.5)||Qt.some(y=>Math.hypot(y.x-_,y.z-d)<y.out+1.2)),Xe=[[262,512],[300,522],[345,508],[390,512],[430,500],[452,512]].map(l=>[c(l[0]),u(l[1])]),Re=(l,_,d)=>Xe.some((y,E)=>E&&Mt(l,_,[...Xe[E-1],...y])<.7+d),Ue=n&&t.levels[2].flats.find(l=>l[0]===1);function tn(l,_){let d=l("stone"),y=A("#cfc8b8"),E=(b,D)=>Ue&&qi(Ue[1],f(b),m(D));for(let b of Et){let D=Math.hypot(b[2]-b[0],b[3]-b[1]),Y=(b[2]-b[0])/D,$=(b[3]-b[1])/D,st=b[4];for(let ut=0;ut<D;ut+=1){let At=b[0]+Y*(ut+.5),ft=b[1]+$*(ut+.5);if(!E(At,ft))continue;let mt=[[ut,-st],[ut+1.02,-st],[ut+1.02,st],[ut,st]].map(lt=>[b[0]+Y*lt[0]-$*lt[1],b[1]+$*lt[0]+Y*lt[1]]);d.quad(...mt.map(lt=>[lt[0],_+.05,lt[1]]),[0,1,0],y,mt)}}for(let b of Qt)d.flat(Array.from({length:48},(D,Y)=>Y%2?b.z+Math.sin((Y>>1)*Math.PI/12)*(b.out+1.1):b.x+Math.cos((Y>>1)*Math.PI/12)*(b.out+1.1)),[],_+.05,!0,y);let C=new Be,j=l("stone");for(let b=1;b<Xe.length;b++){let D=Xe[b-1],Y=Xe[b],$=Math.hypot(Y[0]-D[0],Y[1]-D[1]),st=[-(Y[1]-D[1])/$,(Y[0]-D[0])/$],ut=At=>[[D[0]-st[0]*At,D[1]-st[1]*At],[Y[0]-st[0]*At,Y[1]-st[1]*At],[Y[0]+st[0]*At,Y[1]+st[1]*At],[D[0]+st[0]*At,D[1]+st[1]*At]];j.quad(...ut(.95).map(At=>[At[0],_+.03,At[1]]),[0,1,0],A("#8f8a7c"),ut(.95)),C.quad(...ut(.62).map(At=>[At[0],_+.04,At[1]]),[0,1,0],We)}let W=C.mesh(new pr({color:"#4f7d80",roughness:.06,metalness:.5,envMap:Bt,envMapIntensity:1.2}),!1,!0);Ie[2].add(W)}for(let l=0;l<x;l++){let _=Ie[l],d=g[l],y=new Be,E=new Be,C=new Be,j=[new Be,new Be,new Be,new Be],W=new Be,b={},D=[],Y=new Be,$=new Be,st=new Be,ut=new Be,At=new Be,ft=[],mt=h=>b[h]||(b[h]=new Be);for(let h of je[l]){let[p,L]=ve[h[2]]||ve.walk,ht=I(h[0]),gt=h[1].map(I);mt(p).flat(ht,gt,d-.02*je[l].indexOf(h)*-1,!0,A(L)),y.flat(ht,gt,d-.28,!1,es);for(let et of[ht,...gt])for(let F=0;F<et.length;F+=2){let X=(F+2)%et.length,Z=Math.hypot(et[X]-et[F],et[X+1]-et[F+1])||1;y.quad([et[F],d-.28,et[F+1]],[et[X],d-.28,et[X+1]],[et[X],d,et[X+1]],[et[F],d,et[F+1]],[(et[X+1]-et[F+1])/Z,0,(et[F]-et[X])/Z],es)}}if(n&&(t.levels[l].flats||[]).forEach((h,p)=>{if(h[0]===2||h[0]===0||h[0]===3&&l>2)return;let[L,ht]=h[0]===1?ve.grass:h[0]===3?ve.park:ve.walk;if(h[0]===1&&l!==2&&l!==4)return;let gt=I(h[1]);n.courts&&/Pickle/.test(h[2])||mt(h[0]===1?"cover":L).flat(gt,[],d+(l>2?.045:.015)+p*.004,!0,A(h[0]===1?"#d3dcb4":ht))}),n&&l===2){tn(mt,d);for(let[h,p,L]of De)y.box(h,p,.2,.2,0,d,g[L]-.27,A("#23272a"))}if(n&&n.lanes){for(let[h,p,L]of n.lanes)if(h===l){let ht=I(L);for(let gt=2;gt<ht.length;gt+=2){let et=ht[gt-2],F=ht[gt-1],X=Math.hypot(ht[gt]-et,ht[gt+1]-F),Z=(ht[gt]-et)/X,H=(ht[gt+1]-F)/X;for(let It=0;It<X;It+=1){let ae=et+Z*(It+.5),Yt=F+H*(It+.5),Dt=p/2;if([-Dt-.3,0,Dt+.3].some(wt=>Lt(l,f(ae-H*wt),m(Yt+Z*wt))||!fe(l,f(ae-H*wt),m(Yt+Z*wt))))continue;let at=(wt,Jt,St)=>{let Ot=et+Z*wt,_e=F+H*wt;return[Ot-H*Jt,St,_e+Z*Jt]},Ut=(wt,Jt,St,Ot,_e,se,rt)=>{let Vt=[at(Jt,Ot,se),at(St,Ot,se),at(St,_e,se),at(Jt,_e,se)];mt(wt).quad(...Vt,[0,1,0],rt,Vt.map(he=>[he[0],he[2]]))};Ut("road",It,Math.min(X,It+1.05),-Dt,Dt,d+.05,A("#8a8d90"));for(let wt of[-1,1])Ut("plain",It,Math.min(X,It+1.05),wt*Dt-.06,wt*Dt+.06,d+.06,A("#e9d38a"));It%5<2&&Ut("plain",It,It+1,-.06,.06,d+.06,We)}}}}if(n)for(let h of je[l])for(let p of l>1?[h[0],...h[1]]:h[1])for(let L=0;L<p.length;L+=2){let ht=(L+2)%p.length,gt=c(p[L]),et=u(p[L+1]),F=c(p[ht])-gt,X=u(p[ht+1])-et,Z=Math.hypot(F,X);if(Z<.3)continue;let H=Math.max(1,Math.round(Z/2)),It=Math.atan2(X,F),ae=0,Yt=0;for(let Dt=0;Dt<H;Dt++){let at=Dt/H,Ut=(Dt+1)/H,wt=(at+Ut)/2,Jt=gt+F*wt,St=et+X*wt,Ot=[1,-1].map(ne=>[Jt+X/Z*.45*ne,St-F/Z*.45*ne]),_e=Ot.map(ne=>fe(l,f(ne[0]),m(ne[1])));if(Ot.some(ne=>Lt(l,f(ne[0]),m(ne[1])))||_e[0]&&_e[1]||Ee.some(ne=>(ne.f===l||ne.t===l)&&(Math.hypot(ne.lo[0]-Jt,ne.lo[1]-St)<2.2&&ne.f===l||Math.hypot(ne.hi[0]-Jt,ne.hi[1]-St)<2.2&&ne.t===l)))continue;let se=[gt+F*at,et+X*at],rt=[gt+F*Ut,et+X*Ut],Vt=[X/Z,0,-F/Z],he=_e[0]?-1:1;if(y.box(Jt,St,Z/H+.02,.16,It,d-.02,d+.2,es),Y.quad([se[0],d+.22,se[1]],[rt[0],d+.22,rt[1]],[rt[0],d+1.08,rt[1]],[se[0],d+1.08,se[1]],Vt,We),y.box(Jt,St,Z/H+.02,.06,It,d+1.08,d+1.14,Gi),y.box(se[0],se[1],.06,.06,It,d+.2,d+1.1,Gi),Ve[l].push([se[0],se[1],rt[0],rt[1]]),l>2){Yt=Yt*.7+bn()*.45;let ne=l===6?2.2:2.7;if(Yt>.42&&!de(l-1,Jt,St,.4)&&!de(l,Jt,St,.4)&&![1.3,.7].some(Ke=>Lt(l-1,f(Jt+Vt[0]*he*Ke),m(St+Vt[2]*he*Ke)))){let Ke=Math.min(ne,.7+Yt*2.3),pe=.13*he,ke=bn()*4,Le=gl[bn()*4|0];$.quad([se[0]+Vt[0]*pe,d+.3-Ke,se[1]+Vt[2]*pe],[rt[0]+Vt[0]*pe,d+.3-Ke,rt[1]+Vt[2]*pe],[rt[0]+Vt[0]*pe,d+.3,rt[1]+Vt[2]*pe],[se[0]+Vt[0]*pe,d+.3,se[1]+Vt[2]*pe],Vt,Le,[[ke,.02],[ke+.9,.02],[ke+.9,1],[ke,1]])}}let Gt=Jt-Vt[0]*he*.62,ue=St-Vt[2]*he*.62;if(ae++%4===1){let ne=Fe(l,f(Jt),m(St))||Fe(l,f(Gt),m(ue));if(ne&&ze(l,Jt-Vt[0]*he*.45,St-Vt[2]*he*.45,.25)){let Ke=Jt-Vt[0]*he*.45,pe=St-Vt[2]*he*.45;y.box(Ke,pe,.5,.5,It,d,ne-.28,A("#dbd9d3")),Pt[l].push([Ke,pe,.5]),Ft[l].push([Ke,pe,.34])}}else if(l>1&&bn()<.2&&ze(l,Jt-Vt[0]*he*1.7,St-Vt[2]*he*1.7,.55)&&ze(l,Gt,ue,.34)&&ze(l,Gt+F/Z*.7,ue+X/Z*.7,.3)&&ze(l,Gt-F/Z*.7,ue-X/Z*.7,.3)){y.box(Gt,ue,1.5,.5,It,d,d+.52,A("#c4c3be"));for(let ne of[-.45,0,.45])ft.push([Gt+F/Z*ne,d+.72+bn()*.1,ue+X/Z*ne,.42+bn()*.16]);Pt[l].push([Gt,ue,.9]);for(let ne of[-.45,.45])Ft[l].push([Gt+F/Z*ne,ue+X/Z*ne,.34])}}}for(let h of Pe[l]){if(h.pav)continue;let p=I(h.p),L=p.length/2,ht=Fe(l,h.x,h.y),gt=n&&!ht?[...n.roofs.map(rt=>[[rt[0][0],rt[0][1],rt[0][2],rt[0][3],rt[0][6],rt[0][7],rt[0][4],rt[0][5]].flat(),rt[1]]),...n.caps.filter(rt=>rt[0]).map(rt=>[rt[0],rt[1]])].find(rt=>qi(rt[0].length===4?rt[0].flat():rt[0],h.x,h.y)):null,et=h.kiosk?2.9:(ht?ht-d:gt&&gt[1]>d?gt[1]-d:3.7)-.3,F=nr[h.i%4],X=ir(h.r[0]||""),Z=In(h.r[0]||h.r[7]||"x"),H=!h.r[0],It=H?A("#b9b7b1"):ro[Z%ro.length],ae=H?It:xr[(Z>>>3)%xr.length],Yt=[],Dt=[];for(let rt=0;rt<L;rt++){let Vt=rt*2,he=(rt+1)%L*2,Gt=p[he]-p[Vt],ue=p[he+1]-p[Vt+1],ne=Math.hypot(Gt,ue)||1;Yt.push([ue/ne,-Gt/ne]),Dt.push(ne)}let at=[];for(let rt=0;rt<L;rt++){let Vt=Yt[(rt+L-1)%L],he=Yt[rt],Gt=Math.max(.35,1+Vt[0]*he[0]+Vt[1]*he[1]);at.push(p[rt*2]-(Vt[0]+he[0])/Gt*.09,p[rt*2+1]-(Vt[1]+he[1])/Gt*.09)}let Ut=Dt.map((rt,Vt)=>{if(rt<1.3)return 0;let he=Vt*2,Gt=(Vt+1)%L*2,ue=0,ne=0;for(let Ke of[.2,.5,.8]){let pe=f(p[he]+(p[Gt]-p[he])*Ke+Yt[Vt][0]*.7),ke=m(p[he+1]+(p[Gt+1]-p[he+1])*Ke+Yt[Vt][1]*.7);Lt(l,pe,ke)||(ue++,(l===0||fe(l,pe,ke))&&ne++)}return ue<2?0:ne>1?2:1}),wt=-1;{let rt=Math.max(0,...Dt.filter((he,Gt)=>Ut[Gt]===2)),Vt=he=>Math.hypot((p[he*2]+p[(he+1)%L*2])/2-te[0],(p[he*2+1]+p[(he+1)%L*2+1])/2-te[1]);Ut.forEach((he,Gt)=>{he===2&&Dt[Gt]>=Math.min(4,rt*.6)&&(wt<0||Vt(Gt)<Vt(wt))&&(wt=Gt)})}h.door=wt,h.h=et;{let rt=so(h.r[0]||"",X),[Vt,he]=H?["raw","#aeaca6"]:rt.fl||ao[X][Z%ao[X].length];mt(Vt).flat(at,[],d+.05,!0,A(he))}(!ht||h.kiosk)&&W.flat(p,[],d+et+.28,!0,h.kiosk?Gi:A("#c4c3bd")),W.flat(p,[],d+et,!1,nr[0]);for(let rt=0;rt<L;rt++){let Vt=rt*2,he=(rt+1)%L*2,Gt=[p[Vt],p[Vt+1]],ue=[p[he],p[he+1]],ne=[at[Vt],at[Vt+1]],Ke=[at[he],at[he+1]],pe=[Yt[rt][0],0,Yt[rt][1]],ke=[-pe[0],0,-pe[2]],Le=Dt[rt],ti=Ut[rt],Un=(en,cn,Kt)=>[en[0]+(cn[0]-en[0])*Kt,en[1]+(cn[1]-en[1])*Kt],ai=(en,cn,Kt,Ht,me,$e,hn)=>{let An=Un(Gt,ue,en),un=Un(Gt,ue,cn),Hn=Un(ne,Ke,en),ni=Un(ne,Ke,cn);hn&&y.quad([An[0],Kt,An[1]],[un[0],Kt,un[1]],[un[0],Ht,un[1]],[An[0],Ht,An[1]],pe,me),st.quad([Hn[0],Kt,Hn[1]],[ni[0],Kt,ni[1]],[ni[0],Ht,ni[1]],[Hn[0],Ht,Hn[1]],ke,$e),y.quad([An[0],Ht,An[1]],[un[0],Ht,un[1]],[ni[0],Ht,ni[1]],[Hn[0],Ht,Hn[1]],[0,1,0],me,[An,un,ni,Hn])},li=(en,cn)=>{let Kt=Un(Gt,ue,en),Ht=Un(Gt,ue,cn);Ve[l].push([Kt[0],Kt[1],Ht[0],Ht[1]])};if(!ti){ai(0,1,d,d+et,F,rt%2?It:ae,!1),li(0,1);continue}let Gn=d+(ti===2?Math.min(2.7,et*.8):et-.55),ei=d+(ti===2?.12:.95),wi=Math.min(.12,.3/Le),Es=rt===wt?[.5-Math.min(.3,.75/Le),.5+Math.min(.3,.75/Le)]:null;ai(0,wi,d,Gn,F,It,!0),ai(1-wi,1,d,Gn,F,It,!0);let Kn=Math.min(d+et,Gn+1.05);ai(0,1,Gn,Kn,ti===2&&h.r[0]?Gi:F,It,!0),d+et+(ht?0:.28)>Kn&&ai(0,1,Kn,d+et+(ht?0:.28),F,It,!0);let Vi=(en,cn)=>{ai(en,cn,d,ei,ti===2?Gi:F,It,!0);let Kt=Un(Gt,ue,en),Ht=Un(Gt,ue,cn);E.quad([Kt[0],ei,Kt[1]],[Ht[0],ei,Ht[1]],[Ht[0],Gn,Ht[1]],[Kt[0],Gn,Kt[1]],pe,We);let me=Math.max(1,Math.round((cn-en)*Le/1.6));for(let $e=0;$e<=me;$e++){let hn=Un(Kt,Ht,$e/me);y.box(hn[0],hn[1],.06,.1,Math.atan2(ue[1]-Gt[1],ue[0]-Gt[0]),ei,Gn,Gi)}li(en,cn)};if(Es?(Vi(wi,Es[0]),Vi(Es[1],1-wi),li(0,wi),li(1-wi,1)):(Vi(wi,1-wi),li(0,1)),h.r[0]&&ti===2&&(rt===wt||Le>3.5)){let en=Math.max(.4,Math.min(.85,d+et-Gn-.08)),cn=Math.min(Le*.92,en*5.3),Kt=cn/5.3,Ht=Un(Gt,ue,.5),me=(ue[0]-Gt[0])/Le*cn/2,$e=(ue[1]-Gt[1])/Le*cn/2,hn=pe[0]*.08,An=pe[2]*.08,un=Math.min(Gn+.06,d+et-Kt);C.quad([Ht[0]+me+hn,un,Ht[1]+$e+An],[Ht[0]-me+hn,un,Ht[1]-$e+An],[Ht[0]-me+hn,un+Kt,Ht[1]-$e+An],[Ht[0]+me+hn,un+Kt,Ht[1]+$e+An],pe,We,wn(En.get(h.r[0]))),y.box(Ht[0]+pe[0]*.035,Ht[1]+pe[2]*.035,cn+.08,.07,Math.atan2(ue[1]-Gt[1],ue[0]-Gt[0]),un-.04,un+Kt+.04,Gi),At.box(Ht[0]+pe[0]*.2,Ht[1]+pe[2]*.2,cn*.9,.05,Math.atan2(ue[1]-Gt[1],ue[0]-Gt[0]),un+Kt+.06,un+Kt+.1,ca)}}let Jt=(h.bb[2]-h.bb[0])*s,St=(h.bb[3]-h.bb[1])*s,Ot=at.map((rt,Vt)=>Vt%2?m(rt):f(rt)),_e=(rt,Vt,he,Gt,ue)=>{let ne=Math.cos(he),Ke=Math.sin(he);return[[-1,-1],[1,-1],[1,1],[-1,1],[0,1],[0,-1],[1,0],[-1,0]].every(pe=>qi(Ot,f(rt+pe[0]*Gt*ne-pe[1]*ue*Ke),m(Vt+pe[0]*Gt*Ke+pe[1]*ue*ne)))},se=so(h.r[0]||"",X);if(h.r[0]){let rt=wt>=0?[(p[wt*2]+p[(wt+1)%L*2])/2,(p[wt*2+1]+p[(wt+1)%L*2+1])/2,Yt[wt][0],Yt[wt][1]]:[c(h.x),u(h.y),0,1],Vt=Math.atan2(rt[2],-rt[3]),he=[[rt[0],rt[1],1.5],[rt[0]-rt[2]*1.5,rt[1]-rt[3]*1.5,.9]],Gt=[],ue=Ft[l].length,ne=(en,cn,Kt,Ht,me,$e,hn,An)=>{let un=Math.hypot(me,$e);if(!_e(cn,Kt,Ht,me+.12,$e+.12)||de(l,cn,Kt,Math.max(me,$e)))return!1;if(An){let ii=Math.cos(Ht),ms=Math.sin(Ht);for(let gs of he){let Zi=gs[0]-cn,Mr=gs[1]-Kt,rr=Math.max(0,Math.abs(Zi*ii+Mr*ms)-me),ga=Math.max(0,Math.abs(-Zi*ms+Mr*ii)-$e);if(Math.hypot(rr,ga)<gs[2]+.55)return!1}Gt.push([cn,Kt,un])}else{if(he.some(ii=>Math.hypot(ii[0]-cn,ii[1]-Kt)<ii[2]+un*.92)||Gt.some(ii=>Math.hypot(ii[0]-cn,ii[1]-Kt)<ii[2]+un*.92))return!1;he.push([cn,Kt,un])}D.push([en,cn,d+.05,Kt,Ht,hn??bn(),h.i]);let Hn=Math.cos(Ht),ni=Math.sin(Ht),vi=Math.max(1,Math.round(me/$e));for(let ii=0;ii<vi;ii++){let ms=vi===1?0:-me+$e+(me-$e)*2*ii/(vi-1);Ft[l].push([cn+ms*Hn,Kt+ms*ni,Math.min($e,me)*.95])}return!0},Ke=.3,pe=Math.ceil(Jt/Ke),ke=Math.ceil(St/Ke),Le=c(h.bb[0]),ti=u(h.bb[1]),Un=null,ai=-1,li=()=>{if(!Un){Un=new Uint8Array(pe*ke);let me=9;for(let $e=0;$e<pe*ke;$e++){let hn=Le+($e%pe+.5)*Ke,An=ti+(($e/pe|0)+.5)*Ke;if(!_e(hn,An,0,.24,.24))continue;Un[$e]=1;let un=Math.hypot(hn-rt[0]+rt[2]*.6,An-rt[1]+rt[3]*.6);un<me&&(me=un,ai=$e)}}if(ai<0)return!0;let en=Un.slice();for(let me=ue;me<Ft[l].length;me++){let[$e,hn,An]=Ft[l][me],un=An+.34;for(let Hn=Math.max(0,Math.floor(($e-un-Le)/Ke));Hn<=Math.min(pe-1,($e+un-Le)/Ke);Hn++)for(let ni=Math.max(0,Math.floor((hn-un-ti)/Ke));ni<=Math.min(ke-1,(hn+un-ti)/Ke);ni++)Math.hypot(Le+(Hn+.5)*Ke-$e,ti+(ni+.5)*Ke-hn)<un&&(en[ni*pe+Hn]=0)}if(!en[ai])return!1;let cn=0;for(let me of en)cn+=me;let Kt=[ai];en[ai]=0;let Ht=1;for(;Kt.length;){let me=Kt.pop(),$e=me%pe;for(let hn of[$e?me-1:-1,$e<pe-1?me+1:-1,me-pe,me+pe])en[hn]&&(en[hn]=0,Ht++,Kt.push(hn))}return Ht>cn*.93},Gn=(...en)=>{let cn=[D.length,Ft[l].length,he.length,Gt.length];return ne(...en)?wt>=0&&Jt*St<320&&!li()?(D.length=cn[0],Ft[l].length=cn[1],he.length=cn[2],Gt.length=cn[3],!1):!0:!1},ei=se.till||"till",wi=en=>{if(se.mid&&!se.till&&!se.back&&la.some(Kt=>Kt[1]===se))return!0;let cn=se.back||"rack";return Gn(cn,rt[0]-rt[2]*en,rt[1]-rt[3]*en,Vt+Math.PI,1.15,cn==="fridge"?.36:.2)?(Gn(ei,rt[0]-rt[2]*(en-1.42),rt[1]-rt[3]*(en-1.42),Vt,...Ss[ei]),!0):!1};if(h.kiosk)Gn(ei==="rates"?"rates":"till",c(h.x),u(h.y),Vt,.8,.3);else{let en=0;for(;en<24&&qi(Ot,f(rt[0]-rt[2]*(en+.5)),m(rt[1]-rt[3]*(en+.5)));)en+=.25;for(let Kt of[en-.45]){if(!(Kt>en-1&&Ut.some((Ht,me)=>Ht&&Math.abs((rt[0]-rt[2]*en-p[me*2])*Yt[me][0]+(rt[1]-rt[3]*en-p[me*2+1])*Yt[me][1])<.5))&&wi(Kt))break;{let Ht=!1;for(let me of[.75,.6,.45])Ht||(Ht=Gn(ei,rt[0]-rt[2]*en*me,rt[1]-rt[3]*en*me,Vt,...Ss[ei]));for(let me of[.85,.7,.5,.3])for(let $e of[0,-1.4,1.4,-2.4,2.4])for(let hn of[ei,"till"])for(let An of[Vt,Vt+Math.PI/2,Vt-Math.PI/2])Ht||(Ht=Gn(hn,rt[0]-rt[2]*en*me-rt[3]*$e,rt[1]-rt[3]*en*me+rt[2]*$e,An,...Ss[hn]))}}let cn=Jt*St>260;if(cn&&se.rows)for(let Kt of[-6,-3.2,3.2,6,8.8])Gn(ei,rt[0]-rt[2]*3.6-rt[3]*Kt,rt[1]-rt[3]*3.6+rt[2]*Kt,Vt+(ei==="belt"?Math.PI/2:0),...Ss[ei]);if(se.door)for(let Kt of[-2.7,2.7])for(let Ht of[2.4,3.7])Gn(se.door,rt[0]-rt[2]*Ht-rt[3]*Kt,rt[1]-rt[3]*Ht+rt[2]*Kt,Vt+Math.PI,1,.4);for(let Kt=0;Kt<L;Kt++)if(!Ut[Kt])for(let Ht=1.2;Ht<Dt[Kt]-1.1;Ht+=2.3){if(bn()<(X==="desk"&&se===io.desk?.3:.06))continue;let me=se.wall[(Ht/2.3+Kt+Z|0)%se.wall.length],[$e,hn]=ml[me]||[1,.24],An=Kt*2,un=(Kt+1)%L*2,Hn=Ht/Dt[Kt],ni=p[An]+(p[un]-p[An])*Hn-Yt[Kt][0]*(hn+.24),vi=p[An+1]+(p[un+1]-p[An+1])*Hn-Yt[Kt][1]*(hn+.24),ii=Math.atan2(-Yt[Kt][1],-Yt[Kt][0])-Math.PI/2;Gn(me,ni,vi,ii,$e,hn)}if(se.rows){let Kt=Math.cos(Vt),Ht=Math.sin(Vt),me=Math.hypot(Jt,St)/2,$e=(c(h.bb[0])+c(h.bb[2]))/2,hn=(u(h.bb[1])+u(h.bb[3]))/2,An=cn?3:2,un=0;for(let Hn=-Math.ceil(me/se.rows)*se.rows,ni=0;Hn<me;Hn+=se.rows,ni++){let vi=se.mid[ni%se.mid.length],[ii,ms]=Ss[vi],gs=ii*2+(vi==="aisle"||vi==="books2"?.04:.75);for(let Zi=-me,Mr=0;Zi<me;Zi+=gs,Mr++){if(Mr%(An+1)===An&&gs<ii*2+.5){if(Zi-=gs-1.7,se.bays){let rr=$e+(Zi+.9)*Kt-Hn*Ht,ga=hn+(Zi+.9)*Ht+Hn*Kt;ni%3===1&&_e(rr,ga,Vt,.5,.5)&&he.every(tu=>Math.hypot(tu[0]-rr,tu[1]-ga)>tu[2]+.9)&&(D.push(["pillar",rr,d+.05,ga,Vt,bn(),h.i,et]),Ft[l].push([rr,ga,.4]))}continue}un<420&&Gn(vi,$e+Zi*Kt-Hn*Ht,hn+Zi*Ht+Hn*Kt,Vt,ii,ms,null,1)&&un++}if(se.bays&&ni%2)for(let Zi=-me;Zi<me;Zi+=2.6){let Mr=$e+Zi*Kt-(Hn+se.rows/2)*Ht,rr=hn+Zi*Ht+(Hn+se.rows/2)*Kt;_e(Mr,rr,Vt,1.3,.1)&&D.push(["bay",Mr,d+.05,rr,Vt,bn(),h.i])}}}else for(let Kt=0,Ht=0,me=Math.min(cn?44:16,Jt*St/7);Kt<me*9&&Ht<me;Kt++){let $e=se.mid[Ht%se.mid.length],hn=Ss[$e],An=c(h.bb[0])+bn()*Jt,un=u(h.bb[1])+bn()*St;Gn($e,An,un,Vt+(X==="food"&&bn()<.5?Math.PI/2:0),hn[0],hn[1])&&Ht++}if(X==="food"&&wt>=0&&l>1)for(let Kt of[-2.6,2.6]){let Ht=rt[0]+rt[2]*2.3-rt[3]*Kt,me=rt[1]+rt[3]*2.3+rt[2]*Kt;ze(l,Ht,me,1.25)&&!Ae(l,Ht,me)&&(D.push(["food",Ht,d+.02,me,Vt,bn(),-1],...Fe(l,f(Ht),m(me))?[]:[["shade",Ht,d,me,0,bn(),-1]]),Pt[l].push([Ht,me,1.5]),Ft[l].push([Ht,me,.5],[Ht+Math.cos(Vt)*.8,me+Math.sin(Vt)*.8,.3],[Ht-Math.cos(Vt)*.8,me-Math.sin(Vt)*.8,.3]))}}let Es=Math.cos(Vt),Kn=Math.sin(Vt),Vi=d+et-.03;for(let en=-40;en<=40;en+=3)for(let cn=-40;cn<=40;cn+=3){let Kt=c(h.x)+en*Es-cn*Kn,Ht=u(h.y)+en*Kn+cn*Es;Kt<c(h.bb[0])||Kt>c(h.bb[2])||Ht<u(h.bb[1])||Ht>u(h.bb[3])||!_e(Kt,Ht,Vt+Math.PI/2,.8,.25)||ut.box(Kt,Ht,1.3,.13,Vt+Math.PI/2,Vi-.05,Vi,ca)}}if(h.r[0]){let rt=Jt>=St*.9,Vt=rt?Jt:St,he=rt?St:Jt,Gt=Math.min(Vt*.94,he*.62*5.3),ue=Gt/5.3,ne=c(h.x),Ke=u(h.y),pe=d+et+.2,ke=rt?[[-Gt/2,ue/2],[Gt/2,ue/2],[Gt/2,-ue/2],[-Gt/2,-ue/2]]:[[ue/2,Gt/2],[ue/2,-Gt/2],[-ue/2,-Gt/2],[-ue/2,Gt/2]],Le=wn(En.get(h.r[0])),ti=ke.map(Un=>[ne+Un[0],pe,Ke+Un[1]]);j[rt?0:2].quad(...ti,[0,1,0],We,Le),j[rt?1:3].quad(...ti,[0,1,0],We,[Le[2],Le[3],Le[0],Le[1]])}}if(n&&l<2){let h=I(je[l][0][0]);for(let p=0;p<h.length;p+=2){let L=(p+2)%h.length,ht=Math.hypot(h[L]-h[p],h[L+1]-h[p+1]),gt=Math.max(1,Math.round(ht/3)),et=[(h[L+1]-h[p+1])/ht,0,(h[p]-h[L])/ht];for(let F=0;F<gt;F++){let X=Yt=>[h[p]+(h[L]-h[p])*Yt-0,h[p+1]+(h[L+1]-h[p+1])*Yt],Z=X(F/gt),H=X((F+1)/gt),It=X((F+.5)/gt);if(n.city&&l===0&&[[965,815],[100,740],[560,1520]].some(Yt=>Math.hypot(It[0]-c(Yt[0]),It[1]-u(Yt[1]))<4.5)||[-1.5,1.5].some(Yt=>Lt(l,f(It[0]+et[0]*Yt),m(It[1]+et[2]*Yt))))continue;let ae=Math.atan2(H[1]-Z[1],H[0]-Z[0]);y.box(It[0],It[1],ht/gt,.2,ae,d,d+1.1,es),y.box(Z[0],Z[1],.5,.5,ae,d,g[l+1]-.28,es);for(let Yt=0;Yt<5;Yt++)y.box(It[0],It[1],ht/gt,.06,ae,d+1.5+Yt*.52,d+1.62+Yt*.52,A("#a08a6c"));Ve[l].push([Z[0],Z[1],H[0],H[1]])}}}if(n){let h=I(je[l].map(Z=>Z[0]).flat()),p=h.filter((Z,H)=>!(H%2)),L=h.filter((Z,H)=>H%2),ht=Math.min(...p),gt=Math.max(...p),et=Math.min(...L),F=Math.max(...L),X=l<2?8:5.2;for(let Z=ht+4;Z<gt;Z+=X)for(let H=et+4;H<F;H+=X){let It=Fe(l,f(Z),m(H));if(!It||Lt(l,f(Z),m(H))||!fe(l,f(Z),m(H)))continue;l<2&&ze(l,Z,H,.8)&&(y.box(Z,H,.62,.62,0,d,It-.28,A("#cfcdc7")),y.box(Z,H,.66,.66,0,d+.1,d+1.2,A("#d9b23c")),Pt[l].push([Z,H,.7]),Ft[l].push([Z,H,.44]));let ae=Z+(l<2?X/2:0);Fe(l,f(ae),m(H))===It&&!Lt(l,f(ae),m(H))&&!de(l,ae,H,.8)&&mn(ae,H,.8).every(Yt=>Fe(l,f(Yt[0]),m(Yt[1]))===It&&!Lt(l,f(Yt[0]),m(Yt[1])))&&(At.box(ae,H,1.3,.14,l<2?Math.PI/2:0,It-.36,It-.29,ca),xl[l].push([ae,H]))}}for(let h of t.levels[l].pins){let p=h[3]||"",L=c(h[1]),ht=u(h[2]);if(!(h[0]==="lift"&&n)){if(h[0]==="lift"){let gt=Math.max(2.9,(g[l+1]||w)-d-.3);y.box(L,ht,2.3,2.3,0,d,d+gt,A("#8f979b"));for(let et of[-1,1])for(let F of[-.42,.42])y.box(L+F,ht+et*1.17,.8,.05,0,d+.02,d+2.2,A("#cfd6d9"));Ve[l].push([L-1.15,ht-1.15,L+1.15,ht-1.15],[L+1.15,ht-1.15,L+1.15,ht+1.15],[L+1.15,ht+1.15,L-1.15,ht+1.15],[L-1.15,ht+1.15,L-1.15,ht-1.15])}else if(!/escal|travel/i.test(p)){y.box(L,ht,.08,.08,0,d,d+2.3,Gi);let gt=A(h[0]==="exit"?"#0f8a5f":h[0]==="wc"?"#1f6fd1":"#2b6f8f");if(y.box(L,ht,.8,.06,0,d+2.2,d+2.9,gt),y.box(L,ht,.06,.8,0,d+2.2,d+2.9,gt),h[0]==="stairs")for(let et=0;et<7;et++)y.box(L+1+et*.32,ht,.32,1.5,0,d,d+.18*(et+1),es)}}}for(let h of yn.filter(p=>p.l===l)){let p=(Fe(l,f(h.x),m(h.z))||d+3.4)-.28,L=A("#3f464a"),ht=A("#c3cacd"),gt=A("#dcdad4");for(let X of[-1,1]){y.box(h.x+X*.95,h.z,.4,2.3,0,d,p,gt),st.box(h.x+X*.742,h.z,.02,2.2,0,d+.06,d+2.15,A("#a9b2b6"));let Z=h.z+X*1.155;for(let H of[-.79,.79])st.box(h.x+H,Z,.1,.06,0,d,d+2.2,ht);st.box(h.x,Z,1.68,.06,0,d+2.15,d+2.26,ht),st.box(h.x+.98,Z+X*.01,.16,.04,0,d+.95,d+1.35,L),ut.box(h.x+.98,Z+X*.035,.07,.012,0,d+1.18,d+1.25,A("#ffcf7a")),ut.box(h.x+.98,Z+X*.035,.07,.012,0,d+1.05,d+1.12,A("#ffcf7a")),kt(l,["lift","Lift","Level "+t.levels[l].name],h.x,d+2.3,h.z+X*1.2,1.7,X>0?0:Math.PI),re.push([l,h.x,d+.04,h.z+X*1.13,X,"l"+h.id,[h.x-.745,h.z+X*1.13,h.x+.745,h.z+X*1.13]]),zt.push({k:"lift",id:"l"+h.id,l,x:h.x,z:h.z+X*1.75,cx:h.x,cz:h.z,side:X,name:"Lift"})}for(let X of[-1,1])y.box(h.x,h.z+X*1.09,1.52,.12,0,d+2.18,p,gt);let et=1.15,F=.745;for(let X of[-1,1])Ve[l].push([h.x+X*et,h.z-et,h.x+X*et,h.z+et],[h.x+X*F,h.z-et,h.x+X*F,h.z+et],[h.x+X*F,h.z-et,h.x+X*et,h.z-et],[h.x+X*F,h.z+et,h.x+X*et,h.z+et])}{let h=$.mesh(xt.vine,!0,!0);h&&_.add(h);let p=Y.mesh(xt.net,!1,!1);p&&(p.renderOrder=2,_.add(p));let L=st.mesh(q(xt.plain,l),!1,!0);L&&_.add(L);let ht=ut.mesh(xt.glow,!1,!1);ht&&_.lid.add(ht);let gt=At.mesh(xt.glow,!1,!1);gt&&_.lid.add(gt)}ha[l].push(...ft),_.add(...[y.mesh(q(xt.wall,l)),...Object.entries(b).map(([h,p])=>p.mesh(q(xt[h],l),!1)),C.mesh(tt,!1,!1)].filter(Boolean));let lt=E.mesh(xt.glass,!1,!1);lt&&(lt.renderOrder=3,_.add(lt));let Wt=W.mesh(xt.wall);Wt&&_.lid.add(Wt),j.forEach((h,p)=>{let L=h.mesh(mi,!1,!1);L&&(L.renderOrder=4,L.way=p,Yn.push(L),_.tags.add(L))});let Ce=[],T=(h,p,L,ht,gt,et,F,X)=>{let Z=Math.cos(h[4]),H=Math.sin(h[4]);Ce.push([h[1]+p*Z-ht*H,h[2]+L+et/2,h[3]+p*H+ht*Z,h[4],gt,et,F,X])},ee=(h,p)=>p[h[5]*p.length|0],Zt=["#8a5a35","#b98a5b","#6b4a33"],Me=[],xe=[],Ne=[],ie=(...h)=>{T(...h),Me.push(Ce.pop())},xn=["#c46a60","#e2bd74","#6f9dc0","#86ae84","#f1eadd","#97829f","#56636a","#dda9ba","#dd9a68","#d9d5cb","#8fb7b4","#b98f6f"],J=(h,p)=>xn[(h[5]*9973+p*7+(p*p>>2)|0)%12],V=M?4:5,pt=(h,p,L,ht,gt,et,F)=>{let X=/^book/.test(h[0])?xe:Ne;for(let Z=0;Z<L;Z++)T(h,-p/2+(Z+.5)*p/L,ht,et,p/L*.9,gt*(.7+(h[5]*97+Z*5)%1*.3),F,J(h,Z+(ht*7|0))),X.push(Ce.pop())},Rt=(h,p,L,ht,gt)=>{T(h,p,.4,L,.44,.06,.44,ht);for(let et of[-.17,.17])T(h,p+et,0,L,.035,.4,.36,"#4a4440");gt&&T(h,p+(gt===1?.2:gt===2?-.2:0),.46,L+(gt===3?.2:gt===4?-.2:0),gt<3?.05:.44,.45,gt<3?.44:.05,ht)},Nt={books(h){T(h,0,0,-.16,2.2,2.7,.05,"#5d4330");for(let p of[-1.08,1.08])T(h,p,0,0,.05,2.7,.34,"#6f5138");for(let p=0;p<7;p++)T(h,0,.06+p*.38,0,2.15,.03,.32,"#7d5c40"),pt(h,2.08,V+1,.09+p*.38,.29,.02,.22)},books2(h){T(h,0,0,0,2.3,.1,.7,"#4a3627"),T(h,0,.1,0,2.3,1.5,.04,"#5d4330");for(let p of[-1.13,1.13])T(h,p,0,0,.05,1.62,.7,"#6f5138");for(let p=0;p<4;p++){T(h,0,.1+p*.38,0,2.24,.03,.66,"#7d5c40");for(let L of[-.18,.18])pt([...h.slice(0,5),(h[5]+L+1)%1],2.16,V,.13+p*.38,.28,L,.24)}},aisle(h){T(h,0,0,0,2.4,.14,.8,"#dcdcd8"),T(h,0,.14,0,2.4,1.55,.05,"#e8e8e4");for(let p=0;p<4;p++){T(h,0,.14+p*.4,0,2.4,.03,.76,"#c9ccce");for(let L of[-.2,.2])pt([...h.slice(0,5),(h[5]+L+1)%1],2.34,V,.17+p*.4,.3,L,.3)}},aisle1(h){T(h,0,0,-.18,2.2,2.3,.05,"#e8e8e4");for(let p=0;p<5;p++)T(h,0,.1+p*.45,0,2.2,.03,.36,"#c9ccce"),pt(h,2.14,V,.13+p*.45,.34,.02,.28)},cosmetic(h){T(h,0,0,-.16,2.2,2.3,.05,"#f7f7f5"),ie(h,0,2.15,0,2.2,.14,.3,"#fff4dc");for(let p=0;p<5;p++){T(h,0,.1+p*.42,0,2.2,.03,.32,"#e3e6e6");for(let L=0;L<V+2;L++)T(h,-.95+L*1.9/(V+1),.13+p*.42,.02,.15,.16+(L*3+p)%3*.05,.16,["#ffffff","#d98aa8","#7fc0c4","#e9d9a8","#8f7ab8","#f0b7a0"][(L+p*2+(h[5]*6|0))%6])}},fridge(h){T(h,0,0,-.05,2.16,2.2,.6,"#3c4448"),ie(h,0,.22,.252,2.04,1.85,.02,"#d9ecf2");for(let p=0;p<4;p++){T(h,0,.24+p*.46,.27,2.04,.03,.05,"#9fb0b6");for(let L=0;L<V+3;L++)T(h,-.92+L*1.84/(V+2),.27+p*.46,.285,.13,.28,.05,J(h,L+p*4))}for(let p of[-1.02,-.34,.34,1.02])T(h,p,.2,.33,.04,1.88,.04,"#22282b")},produce(h){T(h,0,0,0,2,.62,.78,"#7a5a3c");for(let p=0;p<4;p++){T(h,-.75+p*.5,.62,.08,.46,.1,.6,"#a9805a");for(let L=0;L<4;L++)T(h,-.84+p*.5+(L&1)*.18,.72,-.06+(L>>1)*.24,.15,.1,.18,["#d23c2e","#f0a32b","#6fae3f","#e8d24a","#8a3f7a","#e6772e"][(p+(h[5]*6|0))%6])}},belt(h){T(h,0,0,0,2.6,.82,.6,"#e4e4df"),T(h,-.4,.82,0,1.6,.03,.46,"#26292b"),T(h,.8,.82,0,.5,.4,.36,"#33393c"),ie(h,.8,1.24,.1,.36,.26,.03,"#bfe3f2"),T(h,1.2,0,-.2,.06,2.1,.06,"#8a9094"),ie(h,1.2,2.1,-.2,.3,.3,.1,"#7ddc8b"),pt(h,1,3,.85,.16,0,.2)},bar(h){let p=ee(h,["#8a5a35","#2f3a3f","#d9d2c4","#a8553f"]);T(h,0,0,0,2.9,1.05,.6,p),T(h,0,1.05,0,3,.06,.7,"#efece4"),T(h,1,1.11,0,.36,.3,.06,"#1b2024"),T(h,.3,1.11,0,.3,.24,.3,"#d9dde0");for(let L=0;L<4;L++)T(h,-1.2+L*.22,1.11,-.1,.09,.17,.09,L&1?"#efe6d6":"#c9a882");for(let L=0;L<3;L++){T(h,-1+L,2.25,.55,.96,.56,.05,"#1f2426"),ie(h,-1+L,2.29,.52,.88,.48,.02,["#fff0cf","#ffe3b0","#f7f3e6"][L]);for(let ht=0;ht<3;ht++)T(h,-1.2+L+ht*.2,2.5,.505,.14,.16,.01,J(h,L*3+ht))}},cakes(h){T(h,0,0,0,2.9,.5,.7,"#7a5a3c"),ie(h,0,.5,.2,2.8,.8,.02,"#fff0d2"),T(h,0,1.3,0,2.9,.05,.7,"#efece4");for(let p=0;p<2;p++){T(h,0,.52+p*.38,-.05,2.8,.03,.5,"#cfd8da");for(let L=0;L<8;L++)T(h,-1.22+L*.35,.55+p*.38,-.12,.22,.13,.22,["#f3d9b0","#8a4a2c","#f0a7b4","#fff4e2","#c9473f"][(L+p*2+(h[5]*5|0))%5])}},brew(h){T(h,0,0,0,2.2,.95,.4,"#6b4a33"),T(h,0,.95,0,2.26,.05,.44,"#e8e4da"),T(h,-.5,1,0,.8,.45,.36,"#b9c0c4"),T(h,-.5,1.05,.19,.6,.1,.04,"#2b2f32"),T(h,.35,1,0,.24,.5,.28,"#2b2f32"),T(h,.75,1,0,.24,.55,.28,"#c9473f");for(let p of[1.75,2.1]){T(h,0,p,-.05,2.2,.04,.26,"#8a5a35");for(let L=0;L<7;L++)T(h,-.93+L*.31,p+.04,-.05,.11,.15,.11,L%3?"#efe6d6":"#a8553f")}},fryer(h){T(h,0,0,0,2.2,.95,.4,"#aeb5b9"),T(h,0,1.7,0,2.2,.5,.4,"#c3c9cc");for(let p=0;p<3;p++)T(h,-.7+p*.5,.95,0,.4,.14,.3,"#d9a13c");ie(h,.75,.98,.1,.5,.35,.04,"#ffb35a")},drinks(h){T(h,0,0,-.1,2.2,2.3,.2,"#4a4f52");for(let p=0;p<5;p++)T(h,0,.3+p*.4,.06,2.16,.03,.2,"#c9ccce"),pt(h,2.1,V+2,.33+p*.4,.26,.06,.14)},stall(h){let p=J(h,3);T(h,0,0,.3,2.1,1,.5,p),T(h,0,1,.3,2.16,.05,.56,"#efece4"),T(h,0,0,-.6,2.1,2.7,.08,"#e4ddd0"),T(h,0,2.35,.2,2.16,.42,.1,p),ie(h,0,2.42,.262,1.9,.28,.02,"#fff3d6"),T(h,-.5,1.05,.25,.7,.3,.36,"#aeb5b9"),T(h,.5,0,-.35,.8,.95,.4,"#aeb5b9"),pt(h,.9,3,1.7,.3,-.5,.06)},long(h){T(h,0,.72,0,2.4,.05,.8,"#d9c7a8");for(let p of[-1,1])T(h,p,0,0,.08,.72,.6,"#555");for(let p of[-.8,0,.8])for(let L of[-.68,.68])Rt(h,p,L,"#c9473f",L>0?3:4)},booth(h){let p=ee(h,["#8a3f35","#3f5a4c","#a8553f","#4a5568"]);for(let L of[-1,1])T(h,0,0,L*.68,1.3,.45,.46,p),T(h,0,.45,L*.88,1.3,.65,.1,p);T(h,0,.7,0,1.2,.05,.62,ee(h,Zt)),T(h,0,0,0,.1,.7,.1,"#333"),T(h,.35,.75,0,.12,.16,.12,"#c9473f")},round(h){let p=ee(h,["#efece4","#b98a5b","#3a3f42"]);for(let L of[0,.393,.785,1.178])T([...h.slice(0,4),h[4]+L,h[5]],0,.7,0,.62,.04,.62,p);T(h,0,0,0,.07,.7,.07,"#333"),T(h,0,0,0,.4,.03,.4,"#333"),Rt(h,-.52,0,ee(h,["#c79a55","#5c7a5a","#d9d2c4"]),2),Rt(h,.52,0,ee(h,["#c79a55","#5c7a5a","#d9d2c4"]),1),T(h,.12,.74,.05,.08,.11,.08,"#fff")},shelfy(h){T(h,0,0,0,2,.85,.4,"#a9805a");for(let p of[1.35,1.8]){T(h,0,p,-.08,2,.04,.26,"#8a5a35");for(let L=0;L<5;L++)T(h,-.8+L*.4,p+.04,-.08,.15,.18,.15,L%2?"#5a7f52":J(h,L))}},bread(h){T(h,0,0,0,2,1.9,.06,"#a9805a");for(let p=0;p<4;p++){T(h,0,.4+p*.42,.14,2,.04,.34,"#8a5a35");for(let L=0;L<6;L++)T(h,-.8+L*.32,.44+p*.42,.14,.24,.12,.2,L%2?"#d9a05a":"#b9783a")}},games(h){T(h,0,0,-.14,2.2,2.3,.05,"#4a3627");for(let p=0;p<6;p++){T(h,0,.06+p*.38,0,2.2,.03,.3,"#7d5c40");for(let L=0;L<5;L++)T(h,-.86+L*.43,.09+p*.38,0,.38,.09,.26,J(h,L+p)),T(h,-.86+L*.43,.18+p*.38,0,.36,.08,.25,J(h,L+p*3+2))}},play(h){T(h,0,.7,0,1.1,.05,1.1,"#8a5a35"),T(h,0,0,0,.12,.7,.12,"#333"),T(h,0,.75,0,.6,.015,.6,"#efe6d6");for(let p=0;p<6;p++)T(h,-.2+p%3*.2,.765,-.15+(p>>1)*.15,.05,.05,.05,J(h,p));T(h,.38,.75,.3,.12,.02,.18,"#c9473f"),Rt(h,-.8,0,"#3f5a4c",2),Rt(h,.8,0,"#3f5a4c",1),Rt(h,0,.8,"#c79a55",3),Rt(h,0,-.8,"#c79a55",4)},pipe(h){T(h,0,.35,0,.7,.04,.7,"#4a3627"),T(h,0,0,0,.3,.35,.3,"#333"),T(h,0,.39,0,.16,.18,.16,"#3f7fb5"),T(h,0,.57,0,.05,.4,.05,"#c79a55"),T(h,0,.97,0,.12,.05,.12,"#c9473f");for(let p of[-1,1])T(h,p*.75,0,0,.4,.38,1.1,"#7a2f35"),T(h,p*.92,.38,0,.1,.35,1.1,"#7a2f35")},pc(h){T(h,0,.72,-.35,1.3,.05,.6,"#22262b");for(let p of[-.6,.6])T(h,p,0,-.35,.05,.72,.5,"#333");T(h,0,.85,-.5,.75,.42,.04,"#111"),ie(h,0,.88,-.475,.7,.36,.01,ee(h,["#6ac7ff","#b48cff","#7dffb0","#ff9a7a"])),ie(h,0,.77,-.2,.42,.02,.14,"#ff5fa8"),T(h,.5,.1,-.35,.2,.45,.4,"#111"),T(h,0,.42,.3,.5,.1,.5,"#1b1e22"),T(h,0,.5,.54,.48,.8,.1,ee(h,["#c9473f","#3f7fb5","#5a9a5a"])),T(h,0,0,.3,.08,.42,.08,"#444")},specs(h){T(h,0,0,-.14,2.2,2.4,.06,"#f3f1ec"),T(h,0,0,.02,2.2,.6,.34,"#d8c3a0"),ie(h,0,2.3,0,2.1,.08,.2,"#fff4dc");for(let p=0;p<6;p++){T(h,0,.78+p*.25,-.05,2,.015,.16,"#dfe6e8");for(let L=0;L<6;L++)for(let ht of[-.055,.055])T(h,-.82+L*.33+ht,.8+p*.25,0,.09,.06,.02,["#1b1e22","#7a4a2c","#b03a3a","#33507a"][(L+p)%4])}},case(h){T(h,0,0,0,1.8,.6,.6,"#e4ddd0"),ie(h,0,.62,0,1.7,.02,.5,"#fff6e2");for(let p of[-.88,.88])T(h,p,.6,0,.03,.36,.6,"#b9c4c8");T(h,0,.96,0,1.82,.03,.62,"#cfe0e6");for(let p=0;p<7;p++)T(h,-.72+p*.24,.64,0,.12,.05,.1,J(h,p))},mirror(h){T(h,0,0,0,.5,.05,.4,"#333"),T(h,0,0,-.05,.06,.8,.06,"#333"),T(h,0,.7,0,.56,1.05,.04,"#8a5a35"),T(h,0,.75,.03,.48,.95,.02,"#dfeaf0")},gadget(h){T(h,0,0,-.14,2.2,2.3,.05,"#e9e9e6"),ie(h,0,1.5,-.09,1.5,.7,.02,ee(h,["#8fc6ee","#f0c27a","#b7a5e8"]));for(let p=0;p<3;p++){T(h,0,.3+p*.4,0,2.2,.03,.28,"#c9a882");for(let L=0;L<6;L++)T(h,-.88+L*.35,.33+p*.4,0,.2,.24,.06,L%2?"#ffffff":"#33383b")}},phones(h){T(h,0,.8,0,2.2,.07,.9,"#d9b98c");for(let p of[-1,1])T(h,p,0,0,.08,.8,.8,"#c9a26f");for(let p=0;p<5;p++)for(let L of[-.25,.25])T(h,-.85+p*.42,.87,L,.1,.1,.05,"#ddd"),T(h,-.85+p*.42,.95,L,.1,.17,.02,"#111"),ie(h,-.85+p*.42,.96,L+(L>0?.013:-.013),.085,.15,.004,["#7ec8ff","#ffb27a","#c7a0ff"][p%3])},tread(h){T(h,0,.1,.15,.75,.12,1.5,"#1b1e22");for(let p of[-.38,.38])T(h,p,.1,.15,.06,.16,1.5,"#9aa2a6"),T(h,p,.2,-.6,.05,1.05,.06,"#9aa2a6"),T(h,p,.95,-.35,.05,.05,.5,"#33383b");T(h,0,1.15,-.62,.74,.34,.08,"#22262b"),ie(h,0,1.2,-.575,.4,.22,.01,"#7ec8ff")},dumb(h){for(let p=0;p<3;p++){T(h,0,.25+p*.38,0,2,.05,.34,"#33383b");for(let L=0;L<6;L++){T(h,-.8+L*.32,.33+p*.38,0,.05,.05,.3,"#b9c0c4");for(let ht of[-.12,.12])T(h,-.8+L*.32,.3+p*.38,ht,.15,.15,.09,"#1b1e22")}}for(let p of[-1,1])T(h,p,0,0,.06,1.2,.4,"#7a4aa8")},bench(h){T(h,0,.38,.1,.34,.1,1.15,"#1b1e22");for(let p of[-.35,.55])T(h,0,0,p,.3,.38,.06,"#8a9094");for(let p of[-.45,.45])T(h,p,0,-.4,.06,1.15,.06,"#8a9094");T(h,0,1.08,-.4,1.35,.035,.035,"#d3d9dc");for(let p of[-.6,.6])T(h,p,.9,-.4,.07,.4,.4,"#22262b")},press(h){for(let p of[-.8,.8])for(let L of[-.6,.6])T(h,p,0,L,.08,2.2,.08,"#5a3a8a");for(let p of[-.6,.6])T(h,0,2.15,p,1.68,.08,.08,"#5a3a8a");for(let p of[-.8,.8])T(h,p,2.15,0,.08,.08,1.28,"#5a3a8a");T(h,0,1.25,.5,1.8,.035,.035,"#d3d9dc");for(let p of[-.72,.72])T(h,p,1.05,.5,.08,.44,.44,"#22262b");T(h,0,0,0,1.5,.02,1.1,"#2b2f32")},mirrorw(h){T(h,0,.15,-.04,2.2,2.05,.04,"#8a9094"),T(h,0,.2,-.015,2.12,1.95,.02,"#cfdde3")},mat(h){T(h,0,0,0,.62,.015,1.8,ee(h,["#7a9a8a","#a87a9a","#5f8fb0","#c79a55"])),T(h,0,.015,-.75,.16,.1,.16,"#e6dcc8")},crash(h){T(h,0,0,0,1.9,.32,1,ee(h,["#c9473f","#3f7fb5","#e0a63a"])),T(h,0,.32,0,1.9,.02,1,"#efe6d6")},beamg(h){T(h,0,1.05,0,3.1,.15,.12,"#d9b98c");for(let p of[-1.2,1.2])T(h,p,0,0,.1,1.05,.08,"#3f7fb5"),T(h,p,0,0,.1,.06,.8,"#33383b")},vault(h){T(h,0,.25,0,.5,.75,1.1,"#a8553f"),T(h,0,0,0,.4,.25,.7,"#33383b"),T(h,0,0,.75,.9,.12,.1,"#d9b98c")},bag(h){T(h,0,.55,0,.34,1.25,.34,ee(h,["#1b1e22","#a3242b"])),T(h,0,.9,0,.36,.1,.36,"#efe6d6"),T(h,0,1.8,0,.03,.8,.03,"#8a9094")},washer(h){for(let p of[-.5,.5])for(let L of[0,1.05])T(h,p,L,0,.94,1,.66,L?"#e9edee":"#dfe5e7"),T(h,p,L+.28,.335,.52,.52,.02,"#33383b"),ie(h,p,L+.36,.348,.36,.36,.01,"#a9d3e6"),T(h,p,L+.87,.335,.8,.08,.02,"#3f7fb5")},fold(h){T(h,0,.85,0,1.8,.05,.8,"#efece4");for(let p of[-.8,.8])T(h,p,0,0,.06,.85,.7,"#8a9094");for(let p=0;p<3;p++)T(h,-.5+p*.5,.9,0,.34,.1+p%2*.08,.3,J(h,p))},dent(h){T(h,0,.5,.1,.6,.12,1.5,"#5fa8a0"),T(h,0,.6,-.65,.5,.3,.12,"#5fa8a0"),T(h,0,0,.1,.4,.5,.6,"#e4e8e8"),T(h,.55,0,-.4,.08,1.9,.08,"#dfe5e7"),T(h,.25,1.85,-.35,.7,.06,.06,"#dfe5e7"),ie(h,0,1.76,-.35,.28,.06,.2,"#fff6dc"),T(h,-.6,.7,0,.4,.04,.3,"#cfd8da"),T(h,-.6,0,0,.06,.7,.06,"#cfd8da")},dialysis(h){T(h,-.15,.35,.1,.7,.16,1.3,"#6f94a8"),T(h,-.15,.45,-.5,.7,.65,.14,"#6f94a8"),T(h,-.15,0,.1,.6,.35,.9,"#5a6a72"),T(h,.5,0,-.3,.4,1.35,.4,"#e9edee"),ie(h,.5,1.08,-.09,.28,.2,.01,"#8fdc9a")},bed(h){T(h,0,.55,0,.75,.12,1.9,"#dfe7e9"),T(h,0,.67,-.72,.5,.09,.32,"#ffffff");for(let p of[-.7,.7])T(h,0,0,p,.6,.55,.08,"#8a9094");T(h,0,.665,.35,.76,.02,1,"#a7c7cf")},wait(h){for(let p=0;p<4;p++)T(h,-.75+p*.5,.42,.05,.46,.06,.44,"#4f7f92"),T(h,-.75+p*.5,.5,-.17,.46,.42,.05,"#4f7f92");T(h,0,.2,0,2,.06,.08,"#8a9094")},cabinet(h){T(h,0,0,0,2,1.95,.38,ee(h,["#e6e3da","#d0c2a8","#c5ccd0"]));for(let p=0;p<4;p++)T(h,-.75+p*.5,.06,.195,.47,1.83,.012,ee(h,["#f0eee7","#dccfb6","#d5dbde"])),T(h,-.6+p*.5,.9,.21,.02,.18,.02,"#33383b");T(h,.5,1.95,0,.3,.25,.2,"#5a7f52")},cage(h){for(let p of[-.5,.5])for(let L of[.05,.95]){T(h,p,L,0,.94,.85,.6,"#aeb5b9"),T(h,p,L+.06,.305,.84,.72,.01,"#3a4043");for(let ht=0;ht<6;ht++)T(h,p-.36+ht*.145,L+.06,.315,.02,.72,.02,"#d3d9dc")}},wash(h){T(h,0,.35,.2,.55,.12,.7,"#22262a"),T(h,0,.45,.5,.55,.5,.12,"#22262a"),T(h,0,0,.2,.4,.35,.4,"#8a9094"),T(h,0,0,-.5,.5,.85,.4,"#2b2f32"),T(h,0,.85,-.45,.55,.12,.5,"#f3f5f5")},cubby(h){T(h,0,0,0,2,1.1,.36,"#d9b98c");for(let p=0;p<10;p++)T(h,-.8+p%5*.4,.08+(p/5|0)*.52,.185,.34,.42,.01,J(h,p));pt(h,1.6,4,1.1,.22,0,.2)},board(h){T(h,0,.8,-.04,2,1.2,.05,"#a9805a"),T(h,0,.86,-.01,1.9,1.08,.02,"#f7faf9");for(let p=0;p<4;p++)T(h,-.5+(p&1)*.3,1.1+p*.18,.005,.7+p*37%5*.08,.025,.005,["#25407a","#a3242b","#2f6b3c"][p%3])},tiny(h){T(h,0,.46,0,.9,.05,.9,ee(h,["#f4c63d","#7fc0c4","#e99a7a"])),T(h,0,0,0,.3,.46,.3,"#d9b98c");for(let[p,L,ht]of[[-.62,0,0],[.62,0,1],[0,.62,2],[0,-.62,3]])T(h,p,.26,L,.3,.05,.3,J(h,ht)),T(h,p*1.2,.3,L*1.2,p?.04:.3,.3,p?.3:.04,J(h,ht)),T(h,p,0,L,.2,.26,.2,"#c9a26f");T(h,.15,.51,.1,.2,.01,.26,"#fff")},rug(h){for(let p=0;p<12;p++)T(h,-.75+p%4*.5,0,-.5+(p/4|0)*.5,.5,.014,.5,["#f4c63d","#e6772e","#5a9a5a","#3f7fb5","#d98aa8"][(p*2+(p/4|0))%5]);for(let p=0;p<5;p++)T(h,-.4+p*.17,.014,.1+p%2*.2,.13,.13*(1+p%2),.13,J(h,p))},guitar(h){T(h,0,.5,-.12,2.2,1.9,.05,"#7a5a3c");for(let p=0;p<5;p++){let L=["#b9783a","#1b1e22","#a3242b","#d9a05a","#3f7fb5"][p];T(h,-.8+p*.4,.8,-.04,.28,.3,.07,L),T(h,-.8+p*.4,1.08,-.04,.2,.22,.07,L),T(h,-.8+p*.4,1.3,-.04,.05,.6,.03,"#4a3627")}},piano(h){T(h,0,0,-.35,1.45,1.2,.35,"#1b1e22"),T(h,0,.68,-.08,1.45,.08,.3,"#1b1e22"),T(h,0,.76,-.05,1.25,.02,.16,"#f7f5ee");for(let p=0;p<9;p++)T(h,-.54+p*.135,.78,-.09,.05,.015,.09,"#111");T(h,0,0,.45,.75,.48,.32,"#3a2a20")},drum(h){T(h,0,.05,0,.5,.5,.4,"#a3242b");for(let[p,L,ht]of[[-.45,.15,.5],[.45,.15,.45],[-.2,-.05,.75],[.2,-.05,.75]])T(h,p,ht-.02,L,.3,.2,.3,"#a3242b"),T(h,p,ht+.18,L,.3,.02,.3,"#f3f1ec");for(let p of[-.65,.65])T(h,p,0,-.2,.03,1.1,.03,"#8a9094"),T(h,p,1.1,-.2,.42,.02,.42,"#d9b23c")},shoot(h){T(h,0,0,-1,2.1,2.3,.04,ee(h,["#e9e6df","#8fa7b0","#c9b39a"])),T(h,0,0,-.3,2.1,.012,1.4,ee(h,["#e9e6df","#8fa7b0","#c9b39a"]));for(let p of[-1,1])T(h,p,0,.5,.04,1.7,.04,"#22262a"),T(h,p,1.65,.45,.5,.5,.16,"#22262a"),ie(h,p,1.69,.365,.42,.42,.01,"#fffaf0");T(h,0,0,1,.05,1.3,.05,"#22262a"),T(h,0,1.3,1,.16,.12,.2,"#111")},rail(h){T(h,0,1.45,0,1.5,.04,.04,"#2b2f32");for(let p of[-.74,.74])T(h,p,0,0,.04,1.45,.04,"#2b2f32"),T(h,p,0,0,.05,.04,.5,"#2b2f32");for(let p=0;p<9;p++)T(h,-.62+p*.155,.55+p%3*.08,0,.07,.88-p%3*.08,.42,["#efe6d6","#33507a","#a8553f","#5f7a68","#d9b9b0","#2b2f32","#c79a55"][(p+(h[5]*7|0))%7])},dummy(h){let p=ee(h,["#a8553f","#33507a","#5f7a68","#d9b9b0"]);T(h,0,0,0,.45,.04,.45,"#d3d1cb"),T(h,0,.04,0,.06,.75,.06,"#8a9094"),T(h,0,.6,0,.4,.5,.26,p),T(h,0,1.05,0,.44,.42,.24,p),T(h,0,1.5,0,.16,.24,.18,"#efe6d6")},drape(h){T(h,0,2.35,0,2.2,.05,.05,"#5a3a22");for(let p=0;p<9;p++)T(h,-.96+p*.24,.1,p%2*.06,.22,2.26,.08,[["#a8553f","#c06a52"],["#5f7a68","#76917f"],["#d9c7a8","#c9b48f"],["#33507a","#48699a"]][h[5]*4|0][p%2])},gifts(h){T(h,0,0,-.12,2,2,.05,"#b98a5b");for(let p=0;p<4;p++){T(h,0,.2+p*.46,.02,2,.04,.32,"#d9b98c");for(let L=0;L<6;L++)T(h,-.8+L*.32,.24+p*.46,.02,.16+(L+p)%3*.05,.12+(L*3+p)%4*.06,.18,["#f0b7a0","#a7c7cf","#efe6d6","#c9d6a0","#d9b9d6","#e0a63a"][(L+p*2)%6])}},gifttable(h){T(h,0,.75,0,1.6,.05,.9,"#d9b98c");for(let p of[-.7,.7])T(h,p,0,0,.06,.75,.8,"#8a5a35");for(let p=0;p<8;p++)T(h,-.6+p%4*.4,.8,p>3?.22:-.22,.26,.05+p%3*.07,.2,["#f0b7a0","#a7c7cf","#efe6d6","#c9d6a0"][p%4])},table(h){T(h,0,.72,0,1.7,.05,.9,"#8a5a35");for(let p of[-.75,.75])T(h,p,0,0,.07,.72,.8,"#4a3627");for(let p=0;p<6;p++)for(let L=0;L<2;L++)T(h,-.6+p%3*.6,.77+L*.07,p>2?.22:-.22,.3-L*.04,.065,.22,J(h,p+L*5))},sofa2(h){let p=ee(h,["#8a9a8a","#a8755f","#6f7f92"]);for(let L of[-1,1])T(h,0,.1,L*.72,1.8,.34,.5,p),T(h,0,.44,L*.92,1.8,.4,.12,p);T(h,0,.32,0,.9,.05,.5,"#a9805a"),T(h,0,0,0,.7,.32,.3,"#5a4030")},pod(h){for(let p of[-1,1])for(let L of[-.62,.62])T(h,L,.7,p*.36,1.2,.04,.66,"#e9e4d8"),T(h,L,.86,p*.12,.52,.32,.03,"#1b2024"),ie(h,L,.89,p*.137,.47,.26,.004,"#bcd9ea"),T(h,L,.74,p*.4,.4,.02,.14,"#c5ccd0"),T(h,L,.42,p*.95,.46,.08,.44,"#30363c"),T(h,L,.5,p*1.16,.44,.5,.06,"#30363c"),T(h,L,0,p*.95,.06,.42,.06,"#777");T(h,0,.5,0,2.46,.7,.04,ee(h,["#6f8f7f","#8f9aa5","#c79a75"]));for(let p of[-1.2,1.2])T(h,p,0,0,.05,.7,1.3,"#8a9094")},meet(h){T(h,0,.72,0,1.9,.05,.95,"#8a6a4a"),T(h,0,0,0,1.1,.72,.3,"#5a4030");for(let p of[-.6,.1,.7])for(let L of[-.72,.72])Rt(h,p-.05,L,"#33383b",L>0?3:4);T(h,.2,.77,0,.3,.02,.2,"#fff")},rates(h){T(h,0,0,0,1.6,1.05,.5,"#25407a"),T(h,0,1.05,0,1.66,.05,.56,"#efece4"),T(h,0,1.85,0,1.5,.7,.06,"#111");for(let p of[-.036,.036])for(let L=0;L<5;L++)ie(h,-.4,1.93+L*.12,p,.35,.05,.006,"#ffd36a"),ie(h,.2,1.93+L*.12,p,.3,.05,.006,"#ff7a5a");for(let p of[-.7,.7])T(h,p,1.1,0,.04,.75,.04,"#8a9094")},pillar(h){T(h,0,0,0,.55,h[7],.55,"#cfcdc7"),T(h,0,.2,0,.58,.9,.58,"#d9b23c"),T(h,0,.5,0,.585,.12,.585,"#22262a"),T(h,0,1.7,0,.57,.5,.57,"#25407a")},bay(h){T(h,0,0,0,2.6,.006,.1,"#d9b23c"),h[5]<.4&&T(h,0,0,-1,.1,.006,2,"#d9b23c")}};for(let h of D)if(Nt[h[0]])Nt[h[0]](h);else if(h[0]==="till")T(h,0,0,0,2.2,1.02,.56,ee(h,["#8a5a35","#3a4247","#d9d2c4"])),T(h,0,1.02,0,2.3,.05,.62,"#efece4"),T(h,.55,1.07,0,.36,.28,.06,"#1b2024"),T(h,-.5,1.07,0,.5,.2,.34,"#cfd8da");else if(h[0]==="rack"){T(h,0,0,0,2.2,2.05,.06,"#6b4a33");for(let p=0;p<4;p++){T(h,0,.12+p*.5,.12,2.2,.04,.3,"#8a5a35");for(let L=0;L<6;L++)T(h,-.92+L*.37,.16+p*.5,.12,.3,.2+(h[5]*97+L*3+p*5|0)%4*.05,.22,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#efe6d6","#7a5a8a","#2f3a3f"][(h[5]*61+L*2+p*3|0)%7])}}else if(h[0]==="sofa"){let p=ee(h,["#6b4a3a","#3f5a4c","#8a3f35","#4a5568"]);T(h,0,0,0,1.9,.44,.44,p),T(h,0,.44,-.18,1.9,.5,.1,p)}else if(h[0]==="low")T(h,0,0,0,1.9,.8,.42,"#ded8cb"),T(h,0,.8,0,1.94,.04,.46,"#a9805a"),T(h,-.5,.84,0,.3,.34,.2,"#5a7f52");else if(h[0]==="shade"){T(h,0,0,0,.06,2.5,.06,"#3a3f42");for(let p=0;p<5;p++)T(h,0,2.25+p*.09,0,2.5-p*.5,.1,2.5-p*.5,ee(h,["#efe6d6","#d9713c","#4f7f66"]))}else if(h[0]==="food"){let p=ee(h,Zt);T(h,0,.7,0,.85,.06,.85,p),T(h,0,0,0,.1,.7,.1,"#333");for(let L of[-1,1])T(h,L*.75,0,0,.42,.45,.42,ee(h,["#2f3a3f","#b5533c","#5c7a5a"])),T(h,L*.95,.45,0,.05,.45,.42,"#3a3030")}else if(h[0]==="shop"){T(h,0,0,0,1.9,1.7,.5,"#e8e6e0");for(let p=0;p<3;p++)T(h,0,.25+p*.5,0,1.8,.32,.6,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#d98aa8"][(h[5]*5+p|0)%5])}else h[0]==="care"?(T(h,0,.35,0,.6,.15,.6,"#22262a"),T(h,0,0,0,.12,.35,.12,"#999"),T(h,-.28,.5,0,.1,.7,.55,"#22262a"),T(h,1,.8,0,.06,1.2,.8,"#dfeaf0"),T(h,.9,.7,0,.35,.06,.9,"#c9a882")):h[0]==="gym"?(T(h,0,0,0,1.8,.06,1.2,"#28415c"),T(h,0,.3,.2,.9,.12,.3,"#9c2f2f")):(T(h,0,.68,0,1.3,.05,.65,ee(h,["#d9c7a8","#efefec","#a9805a"])),T(h,-.55,0,0,.06,.68,.55,"#666"),T(h,.55,0,0,.06,.68,.55,"#666"),T(h,0,.38,.7,.45,.08,.45,"#30363c"),T(h,0,.46,.9,.45,.45,.06,"#30363c"),h[0]==="desk"&&T(h,0,.73,-.1,.5,.34,.04,"#1b2024"));if(n)for(let h of D){let p=(ht,gt,et,F,X)=>{if(bn()>X)return;let Z=Math.cos(h[4]),H=Math.sin(h[4]),It=h[1]+ht*Z-gt*H,ae=h[3]+ht*H+gt*Z;h[6]>=0&&(Lt(l,f(It),m(ae))||{}).i!==h[6]||jt[l].push({x:It,y:d,z:ae,yaw:-h[4]+et,sit:F,...vt(bn)})},L=Math.PI/2;if(/^(till|bar|cakes|belt|case|rates)$/.test(h[0]))p(-.35,.78,0,0,.9),p(-.35,-.95,Math.PI,0,.4);else if(h[0]==="food")p(-.75,0,-L,1,.42),p(.75,0,L,1,.42);else if(h[0]==="round")p(-.52,0,-L,1,.4),p(.52,0,L,1,.4);else if(h[0]==="booth")p(-.25,-.68,Math.PI,1,.45),p(.25,.68,0,1,.45);else if(h[0]==="long")for(let ht of[-.8,0,.8])p(ht,.68,0,1,.3),p(ht,-.68,Math.PI,1,.3);else if(h[0]==="play")p(-.8,0,-L,1,.6),p(.8,0,L,1,.6);else if(h[0]==="pc")p(0,.3,0,1,.5);else if(h[0]==="desk")p(0,.7,0,1,.5);else if(h[0]==="class")p(0,.7,0,1,.55);else if(h[0]==="pod")for(let ht of[-.62,.62])p(ht,.95,0,1,.5),p(ht,-.95,Math.PI,1,.5);else/^(books2|aisle)$/.test(h[0])&&p(0,.85,0,0,.06)}for(let[h,p]of[[Ce,xt.inst],[Me,Q],[xe,vl],[Ne,P]]){let L=new Map;for(let ht of h){let gt=Math.floor(ht[0]/24)+","+Math.floor(ht[2]/24);(L.get(gt)||L.set(gt,[]).get(gt)).push(ht)}for(let ht of L.values()){let gt=new _i(er,p,ht.length),et=new _n,F=new Ri,X=qe(0,1,0),Z=new os;ht.forEach((H,It)=>{et.compose(qe(H[0],H[1],H[2]),F.setFromAxisAngle(X,-H[3]),qe(H[4],H[5],H[6])),gt.setMatrixAt(It,et),gt.setColorAt(It,p===Q?A(H[7]):A(H[7]).lerp(We,p===xt.inst?.07:.3)),Z.expandByPoint(qe(H[0],H[1],H[2]))}),gt.receiveShadow=p!==Q,gt.boundingSphere=Z.getBoundingSphere(new Ys),gt.boundingSphere.radius+=3,_.add(gt),Qe.push([gt,l,150,gt.boundingSphere.center])}}}if(le){let l=le.l,_=Ie[l],d=g[l]+.06,y=le.a,E=le.w,C=le.d,j=M?40:60,W=document.createElement("canvas"),b=W.getContext("2d"),D=new Be,Y=new Be,$=new Be,st=new Be,ut=new Be,At=A("#1b1e20"),ft=Fs(77);W.width=E*2*j,W.height=C*2*j,b.scale(j,j),b.translate(E,C),b.fillStyle="#cd7650",b.fillRect(-E,-C,E*2,C*2),b.fillStyle="#a5a29b",b.fillRect(1.8,3.3,E,C);for(let J=0;J<5e3;J++)b.fillStyle=ft()<.5?"#0000000c":"#ffffff0c",b.fillRect((ft()*2-1)*E,(ft()*2-1)*C,.05+ft()*.3,.05+ft()*.3);let mt=(J,V,pt,Rt,Nt,h)=>{b.save(),b.translate(V,pt),b.rotate(Rt),b.fillStyle=h,b.font=`italic 800 ${Nt}px system-ui,sans-serif`,b.textAlign="center",b.textBaseline="middle",b.fillText(J,0,0),b.restore()},lt=(J,V,pt,Rt,Nt,h,p,L=D,ht=0)=>{let gt=He(J,V);L.box(gt[0],gt[1],pt,Rt,y+ht,Nt,h,A(p))},Wt=(J,V,pt,Rt)=>{Ve[l].push([...He(J,V),...He(pt,Rt)])},Ce=(J,V,pt,Rt,Nt,h,p,L=Rt)=>{let ht=He(V,pt),gt=14,et=(X,Z)=>[ht[0]+Math.cos(X*6.2832/gt)*Z,ht[1]+Math.sin(X*6.2832/gt)*Z],F=A(p);for(let X=0;X<gt;X++){let Z=et(X,Rt),H=et(X+1,Rt),It=et(X,L),ae=et(X+1,L),Yt=(X+.5)*6.2832/gt;J.quad([Z[0],Nt,Z[1]],[H[0],Nt,H[1]],[ae[0],h,ae[1]],[It[0],h,It[1]],[Math.cos(Yt),0,Math.sin(Yt)],F)}J.flat(Array.from({length:gt*2},(X,Z)=>et(Z>>1,L)[Z&1]),[],h,!0,F)},T=(J,V,pt)=>{lt(J,V,.09,.09,d,d+pt,"#1b1e20")},ee=(J,V,pt,Rt,Nt,h,p=!0)=>{let L=He(J,V),ht=He(pt,Rt),gt=Math.hypot(pt-J,Rt-V),et=Math.max(1,Math.round(gt/3.3));if(Y.quad([L[0],Nt,L[1]],[ht[0],Nt,ht[1]],[ht[0],h,ht[1]],[L[0],h,L[1]],[Math.sin(y),0,Math.cos(y)],We),h>d+2){for(let F=0;F<=et;F++)T(J+(pt-J)*F/et,V+(Rt-V)*F/et,h-d);D.beam([L[0],h,L[1]],[ht[0],h,ht[1]],.06,At)}p&&Wt(J,V,pt,Rt)};for(let[J,V,pt,Rt]of le.at){let ht=(et,F,X,Z,H)=>{b.fillStyle=H,pt?b.fillRect(J+F,V+et,Z-F,X-et):b.fillRect(J+et,V+F,X-et,Z-F)};pt&&(b.fillStyle="#cd7650",b.fillRect(J-6.1/2-1.5,V-13.41/2-1.9,6.1+3,13.41+3.3)),ht(-13.41/2,-6.1/2,13.41/2,6.1/2,"#2d4c7c"),ht(-2.13,-6.1/2,2.13,6.1/2,"#4a93cf");for(let et of[-1,1])ht(et<0?-13.41/2:13.41/2-.05,-6.1/2,et<0?-13.41/2+.05:13.41/2,6.1/2,"#fff"),ht(-13.41/2,et<0?-6.1/2:6.1/2-.05,13.41/2,et<0?-6.1/2+.05:6.1/2,"#fff"),ht(et*2.13-.05/2,-6.1/2,et*2.13+.05/2,6.1/2,"#fff"),ht(et<0?-13.41/2:2.13,-.05/2,et<0?-2.13:13.41/2,.05/2,"#fff"),mt("HYPRGROUND",pt?J:J+et*(13.41/2+.8),pt?V+et*(13.41/2+.7):V,pt?et<0?Math.PI:0:-et*Math.PI/2,.8,"#f0d9c8");let gt=pt?[[J-3.35,V],[J+3.35,V]]:[[J,V-3.35],[J,V+3.35]];ee(...gt[0],...gt[1],d+.06,d+.88);for(let et of gt)lt(...et,.1,.1,d,d+.96,"#1b1e20"),lt(...et,pt?.5:.1,pt?.1:.5,d,d+.05,"#1b1e20");lt(J,V,pt?6.7:.05,pt?.05:6.7,d+.85,d+.91,"#f4f4f0"),lt(J,V,pt?.06:.055,pt?.055:.06,d,d+.86,"#f4f4f0")}let Zt=new zi(W);Zt.colorSpace=si,Zt.anisotropy=v.capabilities.getMaxAnisotropy();let Me=new Be,xe=[He(-E,C),He(E,C),He(E,-C),He(-E,-C)].map(J=>[J[0],d-.01,J[1]]);Me.quad(...xe,[0,1,0],We,[[0,0],[1,0],[1,1],[0,1]]),_.add(Me.mesh(Ct(Zt),!1));let Ne=(J,V,pt,Rt,Nt,h,p)=>{lt((J+pt)/2,(V+Rt)/2,Math.max(.16,Math.abs(pt-J)),Math.max(.16,Math.abs(Rt-V)),d-.05,d+Nt,h,p),Wt(J,V,pt,Rt)};Ne(-E,-C,-3,-C,2.3,"#b98d78",$),Ne(-3,-C,E,-C,2.3,"#94473d",D),Ne(E,3.5,E,C,2.3,"#94473d",D),Ne(-E,3,-E,C,1.1,"#b98d78",$),ee(-E,-C,-E,C,d+.02,d+3.2),ee(E,-C,E,3.5,d+.02,d+3.2),ee(-E,C,3.7,C,d+.02,d+3.2),ee(6.7,C,E,C,d+.02,d+3.2),ee(-E,-C,E,-C,d+2.3,d+3.6),ee(1.7,-C,1.7,3,d+.02,d+3.2);for(let J of[-5.6,2.6])ee(-E,J,-.6,J,d+.02,d+3.2);lt(13.3,7,5,4.8,d-.02,d+2.6,"#94473d"),lt(13.3,9.43,1,.06,d,d+2.1,"#2b2f32");for(let[J,V]of[[[10.8,4.6],[15.8,4.6]],[[15.8,4.6],[15.8,9.4]],[[15.8,9.4],[10.8,9.4]],[[10.8,9.4],[10.8,4.6]]])Wt(...J,...V);lt(6.5,4.2,6.6,.22,d-.02,d+2.4,"#c9a591",$),Wt(3.2,4.2,9.8,4.2),lt(6.8,10.4,2.6,.65,d,d+1.05,"#8a5a35"),lt(6.8,10.4,2.7,.75,d+1.05,d+1.1,"#efece4"),lt(7.5,10.4,.36,.06,d+1.1,d+1.4,"#1b2024");for(let J=0;J<4;J++)lt(5.85+J*.22,10.45,.17,.03,d+1.14,d+1.36,["#e0a63a","#3f7fb5","#c9473f","#5a9a5a"][J]),lt(5.85+J*.22,10.45,.04,.03,d+1.1,d+1.15,"#1b1e20");for(let J of[-.9,0,.9]){let V=He(6.8+J,10.4);Ft[l].push([V[0],V[1],.42])}let ie=(J,V,pt)=>{Ce(D,J,V,.42,d+.12,d+.4,"#c79a62"),Ce(D,J,V,.36,d+.4,d+.46,"#efe6d6");for(let Nt=-3;Nt<=3;Nt++){let h=pt+Nt*.42;lt(J+Math.cos(h)*.4,V+Math.sin(h)*.4,.06,.16,d+.4,d+.86-Math.abs(Nt)*.05,"#b98a52",D,h)}let Rt=He(J,V);Ft[l].push([Rt[0],Rt[1],.42])};ie(4.3,6.2,Math.PI),ie(4.4,7.7,Math.PI*.85),ie(8.5,6.7,0),lt(6.5,5.1,2.2,.8,d+.1,d+.44,"#8f9a94"),lt(6.5,4.7,2.2,.2,d+.44,d+.9,"#8f9a94");for(let J of[-.7,.7]){let V=He(6.5+J,5);Ft[l].push([V[0],V[1],.5])}Ce(D,6.5,6.9,.5,d+.36,d+.42,"#8a5a35"),Ce(D,6.5,6.9,.1,d,d+.36,"#3a3f42");{let J=He(6.5,6.9);Ft[l].push([J[0],J[1],.5])}for(let[J,V,pt]of[[3.5,5,.55],[9.5,5,.6],[10.3,8.7,.45],[2.5,12.9,.55],[15.2,12.9,.6],[.4,-12.9,.5],[15.2,-12.8,.6]]){Ce(D,J,V,.22,d,d+.5,"#e0dbd0",.3);let Rt=He(J,V);ha[l].push([Rt[0],d+.5+pt*.55,Rt[1],pt]),Ft[l].push([Rt[0],Rt[1],.36])}for(let[J,V,pt]of[[1.3,-9.7,1],[1.3,-1.5,1],[1.3,6.7,1],[13.6,-9,1],[-7.3,11.9,0]]){lt(J,V,pt?.42:2,pt?2:.42,d+.4,d+.46,"#a9754a");for(let Rt of[-.8,.8])lt(J+(pt?0:Rt),V+(pt?Rt:0),pt?.36:.06,pt?.06:.36,d,d+.4,"#2b2f32");for(let Rt of[-.7,0,.7]){let Nt=He(J+(pt?0:Rt),V+(pt?Rt:0));Ft[l].push([Nt[0],Nt[1],.24])}}for(let[J,V]of[[1.3,1.4],[14.6,-6]]){lt(J,V,.4,.6,d,d+.42,"#2f78b8"),lt(J,V,.42,.62,d+.42,d+.5,"#f4f4f0");let pt=He(J,V);Ft[l].push([pt[0],pt[1],.3])}for(let[J,V,pt]of[[-E,-5.6,1],[-E,2.6,1],[1.7,-5.6,0],[1.7,2.6,0],[E,-C,-1],[E,1.5,-1],[-E,-C,1],[-E,C,1]]){lt(J,V,.13,.13,d,d+6.2,"#1b1e20");for(let Rt of pt?[pt]:[-1,1])lt(J+Rt*.45,V,.8,.5,d+6.15,d+6.25,"#2b2f32"),lt(J+Rt*.5,V,.6,.4,d+6.12,d+6.15,"#fff6dc",st)}{let J=document.createElement("canvas");J.width=1024,J.height=128;let V=J.getContext("2d");V.fillStyle="#1b1e20",V.fillRect(0,0,1024,128),V.fillStyle="#f3efe6",V.font="italic 800 78px system-ui,sans-serif",V.textAlign="center",V.textBaseline="middle",V.fillText("HYPRGROUND PICKLEBALL",512,68,980);let pt=new zi(J);pt.colorSpace=si,pt.anisotropy=4;let Rt=(Nt,h,p,L,ht)=>{let gt=He(Nt-ht*p/2,h),et=He(Nt+ht*p/2,h),F=p/8;ut.quad([gt[0],L,gt[1]],[et[0],L,et[1]],[et[0],L+F,et[1]],[gt[0],L+F,gt[1]],[-Math.sin(y)*ht,0,Math.cos(y)*ht],We,[[0,0],[1,0],[1,1],[0,1]])};lt(5.2,C,4,.1,d+2.7,d+3.25,"#1b1e20");for(let Nt of[3.2,7.2])T(Nt,C,3.25);Rt(5.2,C+.06,4,d+2.725,1),Rt(5.2,C-.06,4,d+2.725,-1),Rt(6.5,4.33,4.4,d+1.45,1),Rt(6.5,4.07,4.4,d+1.45,-1),_.add(ut.mesh(new pi({map:pt,vertexColors:!0,toneMapped:!1}),!1,!1))}_.add(D.mesh(xt.plain),$.mesh(xt.brick),st.mesh(xt.glow,!1,!1));let xn=Y.mesh(xt.net,!1,!1);xn.renderOrder=2,_.add(xn)}if(n)for(let l=0;l<x;l++){let _=Ee.find(ft=>ft.t===l)||Ee.find(ft=>ft.f===l);if(!_)continue;let d=_.t===l?_.hi:_.lo,y=null;for(let ft=1.8;ft<9&&!y;ft+=.4)for(let mt=0;mt<16&&!y;mt++){let lt=d[0]+Math.cos(mt*.3927)*ft,Wt=d[1]+Math.sin(mt*.3927)*ft;ze(l,lt,Wt,.9)&&(y=[lt,Wt])}if(!y)continue;Pt[l].push([y[0],y[1],1.1]);for(let ft of[-.45,0,.45])Ft[l].push([y[0]+ft,y[1],.2]);let E=document.createElement("canvas");E.width=384,E.height=640;let C=E.getContext("2d");C.fillStyle="#f6f5f0",C.fillRect(0,0,384,640),C.fillStyle="#17201f",C.fillRect(0,0,384,74),C.fillStyle="#ffd24a",C.font="800 40px system-ui,sans-serif",C.textBaseline="middle",C.fillText("Level "+t.levels[l].name,18,39);let j=[80,160,990,1500],W=Math.min(364/(j[2]-j[0]),545/(j[3]-j[1])),b=ft=>12+(ft-j[0])*W,D=ft=>84+(ft-j[1])*W,Y=(ft,mt)=>{C.beginPath();for(let lt=0;lt<ft.length;lt+=2)lt?C.lineTo(b(ft[lt]),D(ft[lt+1])):C.moveTo(b(ft[lt]),D(ft[lt+1]));C.closePath(),C.fillStyle=mt,C.fill()};for(let ft of je[l])Y(ft[0],"#e2e0d8");for(let ft of je[l])for(let mt of ft[1])Y(mt,"#f6f5f0");for(let ft of Pe[l])Y(ft.p,ft.r[0]?i.col[ft.r[5]]||"#ccc":"#cfd3d0"),C.strokeStyle="#0004",C.lineWidth=.8,C.stroke();C.fillStyle="#17201f";for(let ft of yn)ft.l===l&&C.fillRect(b(f(ft.x))-5,D(m(ft.z))-5,10,10);C.fillStyle="#d1342f",C.beginPath(),C.arc(b(f(y[0])),D(m(y[1])),9,0,7),C.fill(),C.strokeStyle="#fff",C.lineWidth=3,C.stroke(),C.fillStyle="#d1342f",C.font="800 22px system-ui,sans-serif",C.fillText("You are here",18,618);let $=new zi(E);$.colorSpace=si,$.anisotropy=4;let st=g[l],ut=new Be,At=new Be;ut.box(y[0],y[1],1.16,.12,0,st,st+2.1,Gi);for(let ft of[-1,1])At.quad([y[0]-ft*.52,st+.3,y[1]+ft*.066],[y[0]+ft*.52,st+.3,y[1]+ft*.066],[y[0]+ft*.52,st+2.03,y[1]+ft*.066],[y[0]-ft*.52,st+2.03,y[1]+ft*.066],[0,0,ft],We,[[0,0],[1,0],[1,1],[0,1]]);Ie[l].add(ut.mesh(xt.plain),At.mesh(new pi({map:$,vertexColors:!0,toneMapped:!1}),!1,!1))}let rn=l=>{let _=Fs(l*991+5),d=[],y=[],E=[],C=54;for(let W=0;W<C;W++){let b=_()*2-.75,D=_()*Math.PI*2,Y=Math.sqrt(Math.max(.05,1-Math.min(1,b*b))),$=.55+_()*.42,st=qe(Math.cos(D)*Y*$,hi(b,-.6,1)*.62*$,Math.sin(D)*Y*$),ut=qe(_()-.5,_()-.5,_()-.5).normalize(),At=qe(_()-.5,_()-.5,_()-.5).cross(ut).normalize(),ft=.3+_()*.16,mt=st.clone().add(qe(0,.35,0)).normalize();for(let[lt,Wt]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let Ce=st.clone().addScaledVector(ut,lt*ft).addScaledVector(At,Wt*ft);d.push(Ce.x,Ce.y,Ce.z),y.push(mt.x,mt.y,mt.z),E.push((lt+1)/2,(Wt+1)/2)}}let j=new Ci;return j.setAttribute("position",new Cn(d,3)),j.setAttribute("normal",new Cn(y,3)),j.setAttribute("uv",new Cn(E,2)),j},Ln=[rn(1),rn(2),rn(3)],Ze=new Js(.55,1,1,6);Ze.translate(0,.5,0);let Tn=new yi({map:k.leaf,alphaTest:.4,side:Ai}),di=new yi,Zn=["#a9aeb2","#93a09a","#b79f8c","#a3a8b4","#6e5a48"].map(A);Tn.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let $n=["#6b9440","#527f36","#7fa548","#466f31","#8aa850","#5d8a45"].map(A),Li=[0,1].map(l=>{let _=Fs(l*77+9),d=[],y=[],E=[];for(let j=0;j<24;j++){let W=_()*6.283,b=_()*1.3-.3,D=Math.sqrt(Math.max(.1,1-b*b))*(.35+_()*.5),Y=qe(Math.cos(W)*D,b*.7,Math.sin(W)*D),$=qe(Math.cos(W+1.57),_()-.5,Math.sin(W+1.57)).normalize(),st=qe(Math.cos(W)*.5,.9,Math.sin(W)*.5).normalize(),ut=l?.5:.36,At=Y.clone().add(qe(0,.6,0)).normalize();for(let[ft,mt]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let lt=Y.clone().addScaledVector($,ft*ut).addScaledVector(st,mt*ut);d.push(lt.x,Math.max(-.5,lt.y),lt.z),y.push(At.x,At.y,At.z),E.push((ft+1)/2,(mt+1)/2)}}let C=new Ci;return C.setAttribute("position",new Cn(d,3)),C.setAttribute("normal",new Cn(y,3)),C.setAttribute("uv",new Cn(E,2)),C}),Ye=[k.leaf,k.big].map(l=>{let _=new yi({map:l,alphaTest:.4,side:Ai});return _.onBeforeCompile=Tn.onBeforeCompile,_}),Fi=["#7fa84e","#5f8a3c","#94b85c","#4f7a38"].map(A);function kn(l,_){let d=new _n,y=new Ri,E=qe(0,1,0);[0,1].forEach(C=>{let j=l.filter((b,D)=>D%5<2?C:!C);if(!j.length)return;let W=new _i(Li[C],Ye[C],j.length);j.forEach((b,D)=>{d.compose(qe(b[0],b[1],b[2]),y.setFromAxisAngle(E,D*1.7),qe(b[3],b[3],b[3])),W.setMatrixAt(D,d),W.setColorAt(D,Fi[D%4])}),W.receiveShadow=!0,_.add(W)})}function Os(l,_,d=!0){if(!l.length)return;let y=new _n,E=new Ri,C=qe(0,1,0),j=new _i(Ze,di,l.length);l.forEach((W,b)=>{let D=W.h||W[3]*1.9,Y=W.h?.13+W[3]*.02:W[3]*.055+.03;y.compose(qe(W[0],W[1],W[2]),E.setFromAxisAngle(C,b),qe(Y,D,Y)),j.setMatrixAt(b,y),j.setColorAt(b,W.h?Zn[b%4]:Zn[4])}),j.castShadow=d,_.add(j),Ln.forEach((W,b)=>{let D=l.filter(($,st)=>st%3===b);if(!D.length)return;let Y=new _i(W,Tn,D.length);D.forEach(($,st)=>{y.compose(qe($[0],$[1]+($.h||$[3]*2),$[2]),E.setFromAxisAngle(C,st*2.4),qe($[3],$[3]*(.95+bn()*.3),$[3])),Y.setMatrixAt(st,y),Y.setColorAt(st,$n[bn()*6|0])}),Y.castShadow=d,Y.receiveShadow=!0,_.add(Y)})}for(let l=0;l<x;l++){let _=fi.filter(d=>d[4]===l);if(Os(_,Ie[l]),n&&_.length)for(let d of _)for(let y=0;y<7;y++){let E=bn()*7,C=.8+bn()*3.2,j=d[0]+Math.cos(E)*C,W=d[2]+Math.sin(E)*C,b=.45+bn()*.55;ze(l,j,W,b*.7)&&!Ae(l,j,W)&&!(l===2&&Re(j,W,b))&&(t.levels[l].flats||[]).some(D=>D[0]===1&&!/Pickle/.test(D[2])&&qi(D[1],f(j),m(W)))&&(ha[l].push([j,g[l]+b*.5,W,b]),b>.7&&Ft[l].push([j,W,b*.5]))}kn(ha[l],Ie[l])}let Ei=Ee.filter(l=>!l.st).reduce((l,_)=>l+Math.ceil(_.run/.4)+1,0),us=Ei?new _i(er,new yi({map:(()=>{let l=document.createElement("canvas");l.width=l.height=64;let _=l.getContext("2d");_.fillStyle="#6a7276",_.fillRect(0,0,64,64),_.fillStyle="#3f4649";for(let y=2;y<64;y+=4)_.fillRect(0,y,64,2);_.fillStyle="#ffd24a",_.fillRect(0,0,5,64),_.fillRect(0,0,64,3),_.fillRect(0,61,64,3);let d=new zi(l);return d.colorSpace=si,d})()}),Ei):null;us&&(us.frustumCulled=!1,B.add(us)),Ee.filter(l=>l.st).forEach(l=>{let _=[],d=new Xn,y=new Be,E=new Be,C=g[l.f],j=Math.ceil(l.rise/.172),W=l.an,b=(mt,lt,Wt)=>[l.x+l.dx*mt-l.dz*lt,Wt,l.z+l.dz*mt+l.dx*lt],D=l.run/2,Y=l.w/2,$=A(l.hedge?"#b4b9b8":"#c9c5bb"),st=A("#4b5054");for(let mt=0;mt<j;mt++){let lt=b(-D+(mt+.5)*l.run/j,0,0),Wt=C+(mt+1)*l.rise/j;if(y.box(lt[0],lt[2],l.run/j*1.12,l.w,W,Wt-(l.hedge?.045:.09),Wt,$),l.hedge)for(let Ce of[-.6,-.2,.2,.6]){let T=b(-D+(mt+.5)*l.run/j,Ce,0);y.box(T[0],T[2],l.run/j*1,.02,W,Wt,Wt+.004,A("#7d8482"))}}for(let mt of[-1,1]){y.beam(b(-D,mt*Y,C+.02),b(D,mt*Y,C+l.rise-.12),.16,A("#8f918c")),y.beam(b(-D,mt*Y,C+1.05),b(D,mt*Y,C+l.rise+1),.055,st);for(let lt=0;lt<=1.001;lt+=1/Math.max(2,Math.round(l.run/1.5)))y.beam(b(-D+l.run*lt,mt*Y,C+l.rise*lt),b(-D+l.run*lt,mt*Y,C+l.rise*lt+1.02),.045,st);if(!l.hedge)E.quad(b(-D,mt*Y,C+.15),b(D,mt*Y,C+l.rise+.1),b(D,mt*Y,C+l.rise+.97),b(-D,mt*Y,C+1),[-l.dz*mt,0,l.dx*mt],We);else for(let lt=-.02;lt<1;lt+=.085)for(let Wt of[.35,1.05]){let Ce=b(-D+l.run*lt+.3,mt*(Y+(Wt<1?.5:.75)),0);_.push([Ce[0],C+l.rise*lt+Wt+.1,Ce[2],.62+lt*37%1*.2])}}kn(_,d);{let mt=b(-D-.3,Y+(l.hedge?1.5:.75),0);y.box(mt[0],mt[2],.05,.05,0,C,C+1.25,st)}d.add(y.mesh(xt.plain));let ut=E.mesh(xt.net,!1,!1);ut&&(ut.renderOrder=2,d.add(ut)),d.l=[l.f,l.t],l.g=d,B.add(d);let At=(mt,lt)=>{let Wt=b(mt,lt,0);return[Wt[0],Wt[2]]},ft=Math.min(D,-D+l.run*Math.min(1,2.5/l.rise));for(let mt of[-Y-.1,Y+.1])Ve[l.f].push([...At(-D-.3,mt),...At(ft,mt)]),Ve[l.t].push([...At(D-.4,mt),...At(D+.3,mt)]);Ve[l.f].push([...At(ft,-Y-.1),...At(ft,Y+.1)]),Ve[l.t].push([...At(D-.4,-Y-.1),...At(D-.4,Y+.1)]),kt(l.f,["stairs","Up to Level "+t.levels[l.t].name,l.hedge?"Centre Court":"Tree houses"],...(mt=>[mt[0],C+1.25,mt[2]])(b(-D-.3,Y+(l.hedge?1.5:.75),0)),.95,Math.atan2(-l.dx,-l.dz),!0)}),Ee.filter(l=>!l.st).forEach(l=>{let _=new Xn,d=new Be,y=new Be,E=[-l.dz,0,l.dx],C=(Zt,Me,xe)=>[l.x+l.dx*Zt+E[0]*Me,xe,l.z+l.dz*Zt+E[2]*Me],j=g[l.f],W=g[l.t],b=l.run/2,D=l.w/2,Y=A("#aab2b5"),$=A("#1c1e20");d.quad(C(-b,-D-.15,j-.27),C(-b,D+.15,j-.27),C(b,D+.15,W-.75),C(b,-D-.15,W-.75),[-l.dx*.4,-.9,-l.dz*.4],A("#8b8f8e"));for(let Zt of[-1,1]){let Me=Zt*(D+.15),xe=Zt*D,Ne=[E[0]*Zt,0,E[2]*Zt];d.quad(C(-b,Me,j-.27),C(b,Me,W-.75),C(b,Me,W+.25),C(-b,Me,j+.25),Ne,Y),d.quad(C(-b,Me,j+.25),C(b,Me,W+.25),C(b,xe,W+.25),C(-b,xe,j+.25),[0,1,0],Y),d.quad(C(-b,xe,j),C(b,xe,W),C(b,xe,W+.25),C(-b,xe,j+.25),[-Ne[0],0,-Ne[2]],Y);let ie=Zt*(D+.07);y.quad(C(-b,ie,j+.25),C(b,ie,W+.25),C(b,ie,W+.95),C(-b,ie,j+.95),Ne,We);for(let[xn,J,V,pt]of[[-b-1,-b,j,j],[-b,b,j,W],[b,b+1,W,W]]){y.quad(C(xn,ie,V+.1),C(J,ie,pt+.1),C(J,ie,pt+.95),C(xn,ie,V+.95),Ne,We),d.quad(C(xn,ie-.05,V+1),C(J,ie-.05,pt+1),C(J,ie+.05,pt+1),C(xn,ie+.05,V+1),[0,1,0],$);for(let Rt of[-1,1])d.quad(C(xn,ie+Rt*.05,V+.92),C(J,ie+Rt*.05,pt+.92),C(J,ie+Rt*.05,pt+1),C(xn,ie+Rt*.05,V+1),[E[0]*Rt,0,E[2]*Rt],$)}}for(let[Zt,Me]of[[-b-.5,j],[b+.5,W]])d.quad(C(Zt-.5,-D,Me+.03),C(Zt+.5,-D,Me+.03),C(Zt+.5,D,Me+.03),C(Zt-.5,D,Me+.03),[0,1,0],A("#c3cacc"));let st=new Be;for(let[Zt,Me]of[[-b-.02,j],[b+.02,W]]){st.quad(C(Zt-.05,-D,Me+.036),C(Zt+.05,-D,Me+.036),C(Zt+.05,D,Me+.036),C(Zt-.05,D,Me+.036),[0,1,0],A("#ffd24a"));for(let xe of[-.3,-.15,0,.15,.3])d.quad(C(Zt-.9*Math.sign(-Zt),xe-.02,Me+.034),C(Zt-.12*Math.sign(-Zt),xe-.02,Me+.034),C(Zt-.12*Math.sign(-Zt),xe+.02,Me+.034),C(Zt-.9*Math.sign(-Zt),xe+.02,Me+.034),[0,1,0],A("#8c9599"))}for(let Zt of[-1,1]){let Me=Zt*(D+.015);st.quad(C(-b,Me,j+.2),C(b,Me,W+.2),C(b,Me,W+.235),C(-b,Me,j+.235),[E[0]*-Zt,0,E[2]*-Zt],A("#e9f6ff"))}for(let[Zt,Me,xe,Ne]of[[-b-1.1,l.f,["up","Up to Level "+t.levels[l.t].name,l.belt?"Travelator":"Escalator"],-1],[b+1.1,l.t,["down","Down to Level "+t.levels[l.f].name,l.belt?"Travelator":"Escalator"],1]]){let ie=C(Zt,0,0),xn=g[Me],J=Fe(Me,f(ie[0]),m(ie[2])),V=Math.atan2(l.dx*Ne,l.dz*Ne),pt=Math.min(J?J-.3:99,xn+3),Rt=Math.min(xn+2.3,pt-.34);kt(Me,xe,ie[0],Rt,ie[2],1.7,V,!1);let Nt=-V;d.box(ie[0]-Math.sin(V)*.025,ie[2]-Math.cos(V)*.025,1.74,.045,Nt,Rt-.015,Rt+.334,A("#17201f"));for(let h of[-.8,.8]){let p=C(Zt,h*.98,0);J?d.box(p[0],p[2],.03,.03,Nt,Rt+.33,J-.27,A("#3a3f42")):d.box(p[0],p[2],.06,.06,Nt,xn,Rt+.3,A("#3a3f42"))}}_.add(d.mesh(xt.plain),st.mesh(xt.glow,!1,!1));let ut=y.mesh(xt.glass,!1,!1);ut.renderOrder=3,_.add(ut),_.l=[l.f,l.t],l.g=_,B.add(_);let At=-b+l.run*hi(1-2.6/l.rise,0,.5)-.1,ft=D+.42,mt=g[l.t],lt=new Be,Wt=new Be,Ce=(Zt,Me)=>{let xe=C(Zt,Me,0);return[xe[0],xe[2]]};for(let[Zt,Me]of[[[At,-ft],[b-.1,-ft]],[[At,ft],[b-.1,ft]],[[At,-ft],[At,ft]]]){let xe=Ce(...Zt),Ne=Ce(...Me),ie=Math.hypot(Ne[0]-xe[0],Ne[1]-xe[1]),xn=Math.atan2(Ne[1]-xe[1],Ne[0]-xe[0]);Wt.quad([xe[0],mt+.1,xe[1]],[Ne[0],mt+.1,Ne[1]],[Ne[0],mt+1.05,Ne[1]],[xe[0],mt+1.05,xe[1]],[Math.sin(xn),0,-Math.cos(xn)],We),lt.box((xe[0]+Ne[0])/2,(xe[1]+Ne[1])/2,ie,.06,xn,mt+1.05,mt+1.11,Gi),lt.box((xe[0]+Ne[0])/2,(xe[1]+Ne[1])/2,ie,.1,xn,mt,mt+.1,es);for(let J of[xe,Ne])lt.box(J[0],J[1],.06,.06,xn,mt,mt+1.08,Gi);Ve[l.t].push([...xe,...Ne])}let T=Wt.mesh(xt.net,!1,!1);T.renderOrder=2,Ie[l.t].add(T,lt.mesh(xt.plain));let ee=Math.min(b,-b+l.run*Math.min(1,2.85/l.rise));for(let Zt of[-D-.2,D+.2])Ve[l.f].push([...Ce(-b-1,Zt),...Ce(ee,Zt)]),Ve[l.t].push([...Ce(b-.1,Zt),...Ce(b+1,Zt)]);Ve[l.f].push([...Ce(ee,-D-.2),...Ce(ee,D+.2)])});let fs=[];if(n&&n.canopy){let l=n.canopy.map(d=>[c(d[0]),u(d[1])]),_=[l.reduce((d,y)=>d+y[0],0)/4,l.reduce((d,y)=>d+y[1],0)/4];for(let d of[0,2]){let y=(l[d][0]+_[0])/2,E=(l[d][1]+_[1])/2,C=n.top-1.3,j=new Be,W=new Be;j.box(y,E,.1,.1,0,C+.15,n.top+3,A("#d9dcda")),j.box(y,E,.5,.5,.4,C-.1,C+.3,A("#c9cdcb")),Se.add(j.mesh(xt.plain));for(let D=0;D<6;D++){let Y=D*Math.PI/3;W.box(Math.cos(Y)*1.9,Math.sin(Y)*1.9,3.5,.26,Y,0,.03,A("#4a4e50")),W.box(Math.cos(Y)*3.56,Math.sin(Y)*3.56,.2,.27,Y,0,.035,A("#e9c33a"))}let b=new Xn;b.add(W.mesh(xt.plain)),b.position.set(y,C,E),Se.add(b),fs.push(b)}}Te();let Bs=new _n,Fn=new Ri,Si=new _n().makeScale(0,0,0);function Di(l){if(!us)return;let _=Math.max(0,Math.min(.2,l-(Di.t||0)));Di.t=l;let d=0;for(let y of Ee){if(y.st)continue;y.off+=_*.62*y.way;let E=Math.ceil(y.run/.4)+1,C=E*.4;Fn.setFromAxisAngle(qe(0,1,0),-y.an);for(let j=0;j<E;j++){let W=((j*.4+y.off)%C+C)%C,b=W/y.run;!y.g.visible||b>1?us.setMatrixAt(d++,Si):(Bs.compose(qe(y.x+y.dx*(W-y.run/2),g[y.f]+y.rise*b-(y.belt?.13:.16),y.z+y.dz*(W-y.run/2)),Fn,qe(y.belt?.41:.38,.2,y.w-.04)),us.setMatrixAt(d++,Bs))}}us.instanceMatrix.needsUpdate=!0}Di(0);let zn=null,Mi=null,Oi=null,yl=(l,_,d)=>{if(!zn||an&&an.stuck>2.5)return null;let y=null;for(let E of zn.V1)if(E.lp.l===l&&Math.abs(E.x-_)<4&&Math.abs(E.z-d)<4){y=y||[];let C=Math.cos(E.an),j=Math.sin(E.an);if(E.bike)y.push([E.x,E.z,.5]);else for(let W of[-1.45,0,1.45])y.push([E.x+C*W,E.z+j*W,.92])}return y},If=[],Lf=new pi({color:"#f3f0e4"}),Hh=[];function o0(l){let _=new Be,d=new Be,y=new Be,E={},C=A("#f3f3ee"),j=V=>E[V]||(E[V]=new Be),W=l.roads.map((V,pt)=>{let Rt=I(V[4]),Nt=[];for(let ht=0;ht<Rt.length;ht+=2)Nt.push([Rt[ht],Rt[ht+1]]);let h=0,p=[0];for(let ht=1;ht<Nt.length;ht++)p.push(h+=Math.hypot(Nt[ht][0]-Nt[ht-1][0],Nt[ht][1]-Nt[ht-1][1]));let L=Nt.map((ht,gt)=>{let et=Nt[Math.max(0,gt-1)],F=Nt[Math.min(Nt.length-1,gt+1)],X=Math.hypot(F[0]-et[0],F[1]-et[1])||1;return[-(F[1]-et[1])/X,(F[0]-et[0])/X]});return{i:pt,n:V[0],w:V[1],lanes:V[2],one:V[3],P:Nt,at:p,L:h,nr:L}}),b=(V,pt,Rt)=>{let Nt=1;for(;Nt<V.at.length-1&&V.at[Nt]<pt;)Nt++;let h=hi((pt-V.at[Nt-1])/(V.at[Nt]-V.at[Nt-1]||1),0,1),p=V.P[Nt-1],L=V.P[Nt],ht=[V.nr[Nt-1][0]+(V.nr[Nt][0]-V.nr[Nt-1][0])*h,V.nr[Nt-1][1]+(V.nr[Nt][1]-V.nr[Nt-1][1])*h];return[p[0]+(L[0]-p[0])*h+ht[0]*Rt,p[1]+(L[1]-p[1])*h+ht[1]*Rt,Math.atan2(L[1]-p[1],L[0]-p[0])]},D=(V,pt,Rt,Nt=-1)=>W.some(h=>h.i!==Nt&&h.P.some((p,L)=>{if(!L)return!1;let ht=h.P[L-1],gt=p[0]-ht[0],et=p[1]-ht[1],F=hi(((V-ht[0])*gt+(pt-ht[1])*et)/(gt*gt+et*et||1),0,1);return Math.hypot(V-ht[0]-gt*F,pt-ht[1]-et*F)<h.w/2+Rt})),Y=(V,pt,Rt,Nt,h,p,L=0,ht=1e9)=>{for(let gt=1;gt<pt.P.length;gt++){let et=pt.P[gt-1],F=pt.P[gt],X=pt.nr[gt-1],Z=pt.nr[gt],H=(ae,Yt,Dt)=>[ae[0]+Yt[0]*Dt,h,ae[1]+Yt[1]*Dt],It=[H(et,X,Rt),H(F,Z,Rt),H(F,Z,Nt),H(et,X,Nt)];V.quad(...It,[0,1,0],p,It.map(ae=>[ae[0],ae[2]]))}},$=I(l.pave);_.flat($,[],-.1,!0,A("#b9b5aa"));for(let[V,pt]of l.land)j(pt===1?"road":"grass").flat(I(V),[],pt===0?-.085:-.1,!0,A(["#79a552","#c3a277","#b7b894"][pt]));for(let V of W){Y(_,V,-V.w/2-1.9,V.w/2+1.9,-.08,A("#c9c4b8")),Y(d,V,-V.w/2,V.w/2,-.055+V.i*.0015,A("#6c6f72"));let pt=V.w/2,Rt=(V.w-.8)/V.lanes;for(let Nt=1;Nt<V.L-1;Nt+=2){let h=(p,L,ht)=>{let gt=b(V,Nt,p),et=b(V,Math.min(V.L,Nt+L),p),F=(gt[0]+et[0])/2,X=(gt[1]+et[1])/2;if(D(F,X,.6,V.i))return;let Z=[-Math.sin(gt[2])*ht,Math.cos(gt[2])*ht];y.quad([gt[0]-Z[0],-.015,gt[1]-Z[1]],[et[0]-Z[0],-.015,et[1]-Z[1]],[et[0]+Z[0],-.015,et[1]+Z[1]],[gt[0]+Z[0],-.015,gt[1]+Z[1]],[0,1,0],C)};if(V.w>6&&(h(-pt+.4,2.05,.06),h(pt-.4,2.05,.06)),Math.round(Nt)%7<2)for(let p=1;p<V.lanes;p++)h(-pt+.4+Rt*p,2.6,.07)}}let st=[c(l.lights[0]),u(l.lights[1])],ut=W.filter(V=>V.w>10);for(let V of ut){let pt=1e9,Rt=0;for(let gt=0;gt<V.L;gt+=2){let et=b(V,gt,0),F=Math.hypot(et[0]-st[0],et[1]-st[1]);F<pt&&(pt=F,Rt=gt)}V.stop=Rt-19;let Nt=b(V,V.stop+1.5,0),h=[Math.cos(Nt[2]),Math.sin(Nt[2])],p=[-h[1],h[0]],L=(gt,et,F,X)=>{let Z=(H,It)=>[Nt[0]+h[0]*H+p[0]*It,-.012,Nt[1]+h[1]*H+p[1]*It];y.quad(Z(gt,F),Z(et,F),Z(et,X),Z(gt,X),[0,1,0],C)};L(-.3,.2,-V.w/2+.5,V.w/2-.5);for(let gt=-V.w/2+.6;gt<V.w/2-.5;gt+=1.1)L(1.6,4.6,gt,gt+.55);let ht=b(V,V.stop+2,-V.w/2-1.1);_.box(ht[0],ht[1],.16,.16,0,-.1,5.6,Gi),_.box(ht[0]+p[0]*2.2,ht[1]+p[1]*2.2,.12,4.6,Nt[2],5.5,5.62,Gi);for(let gt of[1.8,4.2])_.box(ht[0]+p[0]*gt,ht[1]+p[1]*gt,.3,.38,Nt[2],4.7,5.5,A("#181b1d"));V.sig=[ht[0]+p[0]*4.2-h[0]*.22,ht[1]+p[1]*4.2-h[1]*.22]}let At=ut.map(V=>{let pt=new ri(new Ms(.17,8,6),new pi({color:"#28d35c",toneMapped:!1}));return pt.position.set(V.sig[0],5.2,V.sig[1]),B.add(pt),pt}),ft=new Be,mt=new Be,lt=l.near.map(V=>{let pt=I(V[0]),Rt=pt.length/2,Nt=V[1],h=[0,1,2,3].map(gt=>[pt[gt*2],pt[gt*2+1]]),p=[h.reduce((gt,et)=>gt+et[0],0)/4,h.reduce((gt,et)=>gt+et[1],0)/4];for(let gt=0;gt<Rt;gt++){let et=h[gt],F=h[(gt+1)%Rt],X=qe((et[0]+F[0])/2-p[0],0,(et[1]+F[1])/2-p[1]).normalize();ft.quad([et[0],-.1,et[1]],[F[0],-.1,F[1]],[F[0],Nt,F[1]],[et[0],Nt,et[1]],[X.x,0,X.z],V[2]?A("#f0e6d2"):We),If.push([et[0],et[1],F[0],F[1]])}if(V[2]){let gt=Math.hypot(h[1][0]-h[0][0],h[1][1]-h[0][1])>=Math.hypot(h[2][0]-h[1][0],h[2][1]-h[1][1]),et=gt?h:[h[1],h[2],h[3],h[0]],F=et.map(Ot=>[p[0]+(Ot[0]-p[0])*1.08,p[1]+(Ot[1]-p[1])*1.08]),X=(Ot,_e,se)=>[Ot[0]+(_e[0]-Ot[0])*se,Ot[1]+(_e[1]-Ot[1])*se],Z=X(et[0],et[3],.5),H=X(et[1],et[2],.5),It=Math.hypot(et[3][0]-et[0][0],et[3][1]-et[0][1]),ae=Math.hypot(H[0]-Z[0],H[1]-Z[1]),Yt=Math.min(.45,It/2/ae),Dt=X(Z,H,Yt),at=X(Z,H,1-Yt),Ut=Nt+It*.24,wt=A("#b9694a"),Jt=(Ot,_e)=>[Ot[0],_e,Ot[1]],St=(Ot,_e)=>{let se=qe((Ot[0]+_e[0])/2-p[0],0,(Ot[1]+_e[1])/2-p[1]).normalize();return[se.x*.45,.89,se.z*.45]};mt.quad(Jt(F[0],Nt),Jt(F[1],Nt),Jt(at,Ut),Jt(Dt,Ut),St(F[0],F[1]),wt),mt.quad(Jt(F[2],Nt),Jt(F[3],Nt),Jt(Dt,Ut),Jt(at,Ut),St(F[2],F[3]),wt),mt.tri(Jt(F[1],Nt),Jt(F[2],Nt),Jt(at,Ut),St(F[1],F[2]),[0,0],[It,0],[It/2,5],wt),mt.tri(Jt(F[3],Nt),Jt(F[0],Nt),Jt(Dt,Ut),St(F[3],F[0]),[0,0],[It,0],[It/2,5],wt)}else _.flat(pt,[],Nt,!0,A("#c9cac6")),_.box(p[0],p[1],5,4,.1,Nt,Nt+2.5,nr[1]);let L=h.map(gt=>gt[0]),ht=h.map(gt=>gt[1]);return[Math.min(...L)-3,Math.min(...ht)-3,Math.max(...L)+3,Math.max(...ht)+3]}),Wt=l.pave,Ce=l.land.map(V=>V[0]),T=(V,pt,Rt)=>!D(V,pt,Rt)&&!qi(Wt,f(V),m(pt))&&!lt.some(Nt=>V>Nt[0]-Rt&&V<Nt[2]+Rt&&pt>Nt[1]-Rt&&pt<Nt[3]+Rt),ee=[],Zt=[];for(let V of W)if(V.w>=8&&V.L>60)for(let pt=4,Rt=0;pt<V.L;pt+=10.5,Rt++)for(let Nt of V.one&&V.w>10?[-1,1]:[-1,1]){let h=b(V,pt+bn()*3,Nt*(V.w/2+3.8));if(T(h[0],h[1],1.6)&&!Ce.some((p,L)=>l.land[L][1]===0&&qi(p,f(h[0]),m(h[1])))&&ee.push([h[0],-.1,h[1],1.9+bn()*1.3]),Rt%3===1&&Nt<0){let p=b(V,pt,-(V.w/2+1));D(p[0],p[1],.4)||Zt.push([p[0],p[1],p[2]])}}let Me=Fs(99);for(let V of l.woods){let pt=I(V),Rt=pt.filter((et,F)=>!(F%2)),Nt=pt.filter((et,F)=>F%2),h=Math.min(...Rt),p=Math.max(...Rt),L=Math.min(...Nt),ht=Math.max(...Nt),gt=(p-h)*(ht-L)/(M?85:52);for(let et=0;et<gt;et++){let F=h+Me()*(p-h),X=L+Me()*(ht-L);qi(pt,F,X)&&T(F,X,4)&&ee.push([F,-.1,X,2.6+Me()*2.4])}}let xe=I(l.pave),Ne=[c(513+(-113*.685+1.1)/.192),u(763+(213*.685+38.7)/.192)];ee.push([Ne[0],-.1,Ne[1],6.5]),_.flat(Array.from({length:48},(V,pt)=>pt%2?Ne[1]+Math.sin((pt>>1)*Math.PI/12)*17.5:Ne[0]+Math.cos((pt>>1)*Math.PI/12)*17.5),[],-.03,!0,A("#8fae66"));let ie=new Xn;if(Os(ee,ie,!0),B.add(ie),Zt.length){let V=new _i(er,new yi({color:"#7c8488"}),Zt.length*2),pt=new _i(er,Lf,Zt.length),Rt=new _n,Nt=new Ri,h=qe(0,1,0);Zt.forEach((p,L)=>{let ht=[-Math.sin(p[2]),Math.cos(p[2])];Nt.setFromAxisAngle(h,-p[2]),Rt.compose(qe(p[0],4.4,p[1]),Nt,qe(.14,9,.14)),V.setMatrixAt(L*2,Rt),Rt.compose(qe(p[0]+ht[0]*1.2,8.9,p[1]+ht[1]*1.2),Nt,qe(.1,.1,2.5)),V.setMatrixAt(L*2+1,Rt),Rt.compose(qe(p[0]+ht[0]*2.2,8.82,p[1]+ht[1]*2.2),Nt,qe(.3,.08,.9)),pt.setMatrixAt(L,Rt)}),B.add(V,pt)}for(let V=0;V<l.stops.length;V+=2){let pt=c(l.stops[V]),Rt=u(l.stops[V+1]),Nt=V?Math.PI/2:0;_.box(pt,Rt,5,1.9,Nt,2.5,2.65,A("#2f7d6b")),_.box(pt,Rt,3.6,.5,Nt,.35,.45,A("#a9805a"));for(let h of[-2.2,2.2])_.box(pt+Math.cos(Nt)*h,Rt+Math.sin(Nt)*h,.1,.1,Nt,-.1,2.5,Gi)}let xn=new Set,J=[];for(let V of W)if(V.n&&!(xn.has(V.n)&&!/Bestari|Multimedia/.test(V.n))&&!J.some(pt=>pt[0]===V.n)){xn.add(V.n),J.push([V.n]);let pt=document.createElement("canvas");pt.width=512,pt.height=64;let Rt=pt.getContext("2d");Rt.font="700 44px system-ui",Rt.textAlign="center",Rt.textBaseline="middle",Rt.lineWidth=9,Rt.lineJoin="round",Rt.strokeStyle="#ffffffe6",Rt.strokeText(V.n,256,33),Rt.fillStyle="#26323a",Rt.fillText(V.n,256,33);let Nt=new zi(pt);Nt.colorSpace=si,Nt.anisotropy=8;let h=new ri(new ta(56,7),new pi({map:Nt,transparent:!0,depthWrite:!1,toneMapped:!1})),p=b(V,V.L*(/Sepang/.test(V.n)?.5:.56),0);h.rotation.set(-Math.PI/2,0,-p[2],"YXZ"),h.rotation.set(-Math.PI/2,0,0),h.rotateZ(-p[2]),h.position.set(p[0],.25,p[1]),h.renderOrder=5,h.an=p[2],Hh.push(h),B.add(h)}return B.add(...[_.mesh(xt.wall),d.mesh(xt.road,!1),y.mesh(xt.plain,!1),ft.mesh(S(k.tower)),mt.mesh(xt.tile),...Object.entries(E).map(([V,pt])=>pt.mesh(xt[V],!1))].filter(Boolean)),{cars(V,pt){let Rt=[];for(let et of W)if(et.w>=7&&et.L>90&&et.i!==13)for(let F=0;F<et.lanes;F++){let X=(et.w-.8)/et.lanes,Z=!et.one&&F>=et.lanes/2,H=-et.w/2+.4+X*(F+.5),It=[];for(let ae=bn()*40;ae<et.L-8;ae+=26+bn()*75)It.push({q:et,off:H,back:Z,s:ae,v:9,bike:bn()<.24,top:(et.w>10?13:8)*(.8+bn()*.35)});It.sort((ae,Yt)=>Yt.s-ae.s),It.forEach((ae,Yt)=>{ae.row=It}),Rt.push(...It)}let Nt=Rt.filter(et=>!et.bike),h=Rt.filter(et=>et.bike),p=V(Nt.map(()=>[0,-.05,0,0]),B),L=pt(h.map(()=>[0,-.05,0,0]),B);if(!p)return;Nt.forEach((et,F)=>{et.n=F}),h.forEach((et,F)=>{et.n=F});let ht=[...new Set(Rt.map(et=>et.row))],gt=0;Oi=et=>{gt=(gt+et)%34;let F=X=>/Multimedia/.test(X.n)?gt<14:gt>17&&gt<31;At.forEach((X,Z)=>X.material.color.set(F(ut[Z])?"#28d35c":"#ff3b30"));for(let X of ht){X.sort((Z,H)=>H.s-Z.s);for(let Z=0;Z<X.length;Z++){let H=X[Z],It=H.q,ae=Z?X[Z-1].s-7.5:1e9;It.stop>0&&!F(It)&&H.s<=It.stop-2.4&&(ae=Math.min(ae,It.stop-2.4));let Yt=ae-H.s,Dt=Yt<1?0:Math.min(H.top,Yt*.9);H.v+=hi(Dt-H.v,-9*et,3.5*et),Yt<.4&&(H.v=0),H.s+=Math.max(0,H.v)*et,H.s>It.L-1&&X[X.length-1].s>14?(H.s=0,H.v=H.top):H.s>It.L-1&&(H.s=It.L-1);let at=b(It,H.back?It.L-H.s:H.s,H.off);(H.bike?L:p)(H.n,at[0],-.05,at[1],at[2]+(H.back?Math.PI:0))}}p.done(),L&&L.done()},Oi(.02)}}}if(n){let l=new Be,_=new Be,d=new Be,y=new Be,E=A("#c27a56"),C=A("#7a4a38");for(let[F,X]of n.roofs){let[Z,H,It,ae]=F.map(St=>[c(St[0]),u(St[1])]),Yt=(St,Ot)=>[(St[0]+Ot[0])/2,(St[1]+Ot[1])/2],Dt=Yt(Z,It),at=Yt(H,ae),Ut=X+.35,wt=X+3.3,Jt=(St,Ot)=>[St[0]+(St[0]-Ot[0])*.1,St[1]+(St[1]-Ot[1])*.1];for(let[St,Ot]of[[Jt(Z,Dt),Jt(H,at)],[Jt(It,Dt),Jt(ae,at)]]){let _e=Math.hypot(Ot[0]-St[0],Ot[1]-St[1]),se=Math.hypot(St[0]-Dt[0],St[1]-Dt[1]),rt=Math.hypot(se,3.4),Vt=qe(St[0]-Dt[0],0,St[1]-Dt[1]).normalize().multiplyScalar(.55);l.quad([St[0],Ut-.3,St[1]],[Ot[0],Ut-.3,Ot[1]],[at[0],wt,at[1]],[Dt[0],wt,Dt[1]],[Vt.x,.83,Vt.z],E,[[0,0],[_e,0],[_e,rt],[0,rt]]);let he=Math.max(1,Math.round(_e/6.7));for(let Gt=0;Gt<=he;Gt++){let ue=Gt/he,ne=[St[0]+(Ot[0]-St[0])*ue,St[1]+(Ot[1]-St[1])*ue],Ke=[Dt[0]+(at[0]-Dt[0])*ue,Dt[1]+(at[1]-Dt[1])*ue],pe=(Ot[0]-St[0])/_e*.16,ke=(Ot[1]-St[1])/_e*.16;l.quad([ne[0]-pe,Ut-.22,ne[1]-ke],[ne[0]+pe,Ut-.22,ne[1]+ke],[Ke[0]+pe,wt+.1,Ke[1]+ke],[Ke[0]-pe,wt+.1,Ke[1]-ke],[Vt.x,.83,Vt.z],C)}}for(let[St,Ot,_e]of[[Z,It,Dt],[H,ae,at]]){let se=qe(St[1]-Ot[1],0,Ot[0]-St[0]).normalize();_.tri([St[0],Ut,St[1]],[Ot[0],Ut,Ot[1]],[_e[0],wt,_e[1]],[se.x,0,se.z],[0,0],[8,0],[4,3],nr[0])}}for(let[F,X]of n.caps){if(!F)continue;let Z=I(F),H=Z.length/2,It=0,ae=0;for(let Yt=0;Yt<H;Yt++)It+=Z[Yt*2]/H,ae+=Z[Yt*2+1]/H;for(let Yt=0;Yt<H;Yt++){let Dt=[Z[Yt*2],Z[Yt*2+1]],at=(Yt+1)%H,Ut=[Z[at*2],Z[at*2+1]],wt=qe((Dt[0]+Ut[0])/2-It,0,(Dt[1]+Ut[1])/2-ae).normalize().multiplyScalar(.5),Jt=Math.hypot(Ut[0]-Dt[0],Ut[1]-Dt[1]),St=[Dt[0],X-.2,Dt[1]],Ot=[Ut[0],X-.2,Ut[1]];l.tri(St,Ot,[It,X+3.1,ae],[wt.x,.85,wt.z],[0,0],[Jt,0],[Jt/2,6],E)}}{let F=n.canopy.map(at=>[c(at[0]),u(at[1])]),X=[F.reduce((at,Ut)=>at+Ut[0],0)/4,F.reduce((at,Ut)=>at+Ut[1],0)/4],Z=n.top+1.2,H=F.map(at=>[X[0]+(at[0]-X[0])*.52,X[1]+(at[1]-X[1])*.52]),It=A("#f4f3ee"),ae=A("#8d918d");for(let at=0;at<4;at++){let Ut=(at+1)%4,wt=qe((F[at][0]+F[Ut][0])/2-X[0],0,(F[at][1]+F[Ut][1])/2-X[1]).normalize().multiplyScalar(.4);_.quad([F[at][0],Z,F[at][1]],[F[Ut][0],Z,F[Ut][1]],[H[Ut][0],Z+4,H[Ut][1]],[H[at][0],Z+4,H[at][1]],[wt.x,.9,wt.z],It),_.quad([H[at][0],Z+3.2,H[at][1]],[H[Ut][0],Z+3.2,H[Ut][1]],[H[Ut][0],Z+4.3,H[Ut][1]],[H[at][0],Z+4.3,H[at][1]],[wt.x*2.5,0,wt.z*2.5],A("#59605f"));for(let Jt=0;Jt<4;Jt++){let St=Jt/4,Ot=F[at][0]+(F[Ut][0]-F[at][0])*St,_e=F[at][1]+(F[Ut][1]-F[at][1])*St,se=Ot+(X[0]-Ot)*.04,rt=_e+(X[1]-_e)*.04,Vt=!1;for(let he=0;he<14&&!Vt;he++)Vt=[4,5,6].every(Gt=>!mn(se,rt,.55).some(ue=>Lt(Gt,f(ue[0]),m(ue[1])))&&!de(Gt,se,rt,.5)),Vt||(se+=(X[0]-se)*.06,rt+=(X[1]-rt)*.06);if(Vt){_.box(se,rt,.8,.8,0,g[4],Z+.3,A("#e9e7e1"));for(let ne of[4,5,6])Pt[ne].push([se,rt,.8]),Ft[ne].push([se,rt,.52]);let he=Jt/4,Gt=[H[at][0]+(H[Ut][0]-H[at][0])*he,Z+3.5,H[at][1]+(H[Ut][1]-H[at][1])*he],ue=[se,Z-.1,rt];d.beam(ue,Gt,.22,ae),d.beam([se,Z-1.3,rt],[Gt[0],Gt[1]-1.4,Gt[2]],.16,ae);for(let ne=.125;ne<1;ne+=.125){let Ke=[se+(Gt[0]-se)*(ne-.06),Z-1.3+3.5*(ne-.06),rt+(Gt[2]-rt)*(ne-.06)],pe=[se+(Gt[0]-se)*ne,Z-.1+3.6*ne,rt+(Gt[2]-rt)*ne];d.beam(Ke,pe,.09,ae)}}}{let Jt=F[at],St=F[Ut],Ot=.16;y.quad([Jt[0],Z-Ot,Jt[1]],[St[0],Z-Ot,St[1]],[H[Ut][0],Z+4-Ot,H[Ut][1]],[H[at][0],Z+4-Ot,H[at][1]],[-wt.x,-.9,-wt.z],A("#79828a"));for(let _e=.1;_e<1;_e+=.15){let se=(rt,Vt)=>[rt[0]+(Vt[0]-rt[0])*_e,Z-Ot-.1+4*_e,rt[1]+(Vt[1]-rt[1])*_e];d.beam(se(Jt,H[at]),se(St,H[Ut]),.1,ae)}}}_.quad(...H.map(at=>[at[0],Z+4.3,at[1]]),[0,1,0],It,H);let Yt=new Be;Yt.quad(...H.map(at=>[X[0]+(at[0]-X[0])*.8,Z+4.12,X[1]+(at[1]-X[1])*.8]),[0,-1,0],A("#dfeaf0"),H),y.quad(...H.map(at=>[at[0],Z+4.15,at[1]]),[0,-1,0],A("#5a6268"),H);let Dt=Yt.mesh(xt.glow,!1,!1);Dt.material=xt.sky2=xt.glow.clone(),Se.add(Dt)}{let F=n.glassbox.map(Yt=>[c(Yt[0]),u(Yt[1])]),X=g[5]+.3,Z=(Yt,Dt)=>[(Yt[0]+Dt[0])/2,(Yt[1]+Dt[1])/2],H=Z(F[0],F[1]),It=Z(F[3],F[2]),ae=A("#5d6f82");l.quad([F[0][0],X,F[0][1]],[F[3][0],X,F[3][1]],[It[0],X+1.7,It[1]],[H[0],X+1.7,H[1]],[-.3,.9,0],ae),l.quad([F[1][0],X,F[1][1]],[F[2][0],X,F[2][1]],[It[0],X+1.7,It[1]],[H[0],X+1.7,H[1]],[.3,.9,0],ae)}Se.add(l.mesh(xt.tile),_.mesh(xt.wall),d.mesh(xt.dark,!1,!1),y.mesh(xt.dark,!1,!1));let j=new Be,W=new Be,b=S(k.fins),D=22,Y=0,$=document.createElement("canvas");$.width=768,$.height=512;{let F=$.getContext("2d");for(let X=0;X<6;X++){let Z=X%3*256,H=(X/3|0)*256;F.fillStyle="#5fae84",F.fillRect(Z,H,256,256),F.fillStyle="#eef2ee",F.font="800 150px system-ui",F.textAlign="center",F.textBaseline="middle",F.fillText("0"+(X+1),Z+136,H+140),F.save(),F.translate(Z+26,H+140),F.rotate(-Math.PI/2),F.font="800 34px system-ui",F.fillText("POD",0,0),F.restore()}}let st=new zi($);st.colorSpace=si;let ut=new Be,At=new Be;for(let[F,X]of n.towers){let Z=[0,1,3,2].map(at=>F[at]?[c(F[at][0]),u(F[at][1])]:0),H=[...Z].sort((at,Ut)=>0),It=[H.reduce((at,Ut)=>at+Ut[0],0)/4,H.reduce((at,Ut)=>at+Ut[1],0)/4];H.sort((at,Ut)=>Math.atan2(at[1]-It[1],at[0]-It[0])-Math.atan2(Ut[1]-It[1],Ut[0]-It[0]));let ae=D+X*3.1,Yt=at=>[It[0]+(at[0]-It[0])*.86,It[1]+(at[1]-It[1])*.86];for(let at=0;at<4;at++){let Ut=(at+1)%4,wt=H[at],Jt=H[Ut],St=qe((wt[0]+Jt[0])/2-It[0],0,(wt[1]+Jt[1])/2-It[1]).normalize();j.quad([wt[0],D,wt[1]],[Jt[0],D,Jt[1]],[Jt[0],D+24.8,Jt[1]],[wt[0],D+24.8,wt[1]],[St.x,0,St.z],We);let Ot=Yt(wt),_e=Yt(Jt);j.quad([Ot[0],D+24.8,Ot[1]],[_e[0],D+24.8,_e[1]],[_e[0],ae,_e[1]],[Ot[0],ae,Ot[1]],[St.x,0,St.z],We);let se=Math.hypot(Jt[0]-wt[0],Jt[1]-wt[1]),rt=Math.atan2(Jt[1]-wt[1],Jt[0]-wt[0]),Vt=Math.max(2,Math.round(se/6.5));for(let he=0;he<=Vt;he++){let Gt=he/Vt,ue=wt[0]+(Jt[0]-wt[0])*Gt,ne=wt[1]+(Jt[1]-wt[1])*Gt,Ke=1.5,pe=.3;W.beam([ue+St.x*Ke,-.1,ne+St.z*Ke],[ue+St.x*pe,D,ne+St.z*pe],1.05,A("#d6d4cd")),Ft[0].push([ue+St.x*Ke,ne+St.z*Ke,.75])}if(W.box((wt[0]+Jt[0])/2+St.x*.3,(wt[1]+Jt[1])/2+St.z*.3,se,1.2,rt,D-1.1,D,A("#d6d4cd")),St.z>.5)for(let he=0;he<Vt&&Y<6;he+=2){let Gt=(he+.5)/Vt,ue=wt[0]+(Jt[0]-wt[0])*Gt+St.x*2,ne=wt[1]+(Jt[1]-wt[1])*Gt+St.z*2,Ke=se/Vt*.74,pe=12+Y%2*1.5;At.box(ue,ne,Ke,3.2,rt,pe,pe+3.6,A("#e2e0d9"));let ke=ue+St.x*1.64,Le=ne+St.z*1.64,ti=Math.cos(rt),Un=Math.sin(rt),ai=ti*St.z-Un*St.x>0?1:-1,li=(wi,Es)=>[ke+ti*wi*ai,Es,Le+Un*wi*ai],Gn=Y%3/3,ei=1-(Y/3|0)/2;ut.quad(li(0,pe+.5),li(Ke*.46,pe+.5),li(Ke*.46,pe+3),li(0,pe+3),[St.x,0,St.z],We,[[Gn,ei-.5],[Gn+1/3,ei-.5],[Gn+1/3,ei],[Gn,ei]]),At.quad(li(-Ke*.45,pe+.9),li(-.1,pe+.9),li(-.1,pe+3.2),li(-Ke*.45,pe+3.2),[St.x,0,St.z],A("#52697a")),Y++}}W.quad(...H.map(at=>[at[0],D+24.8,at[1]]),[0,1,0],es,H),W.quad(...H.map(at=>[at[0],D,at[1]]),[0,-1,0],es,H);let Dt=H.map(Yt);W.quad(...Dt.map(at=>[at[0],ae,at[1]]),[0,1,0],es,Dt),W.box(It[0],It[1],9,6,0,ae,ae+4,nr[1])}Se.add(j.mesh(b),W.mesh(xt.wall),...[At.mesh(xt.dark),ut.mesh(new yi({map:st,side:Ai}),!1)].filter(Boolean));for(let F of Qt){let X=F.r,Z=F.x,H=F.z,It=F.out,ae=g[2],Yt=g[F.top+1],Dt=Yt+1.9,at=A("#4b5054"),Ut=A("#26292b"),wt=(Gt,ue,ne)=>[Z+Math.cos(ue/ne*6.2832)*Gt,H+Math.sin(ue/ne*6.2832)*Gt],Jt=Gt=>Gt<.5?X*1.08+(It-X*1.08)*Math.sin(Gt*Math.PI):It-(It-X*.62)*Math.pow((Gt-.5)*2,1.8),St=new Be,Ot=new Be,_e=new Be,se=14,rt=7;for(let Gt=0;Gt<se;Gt++)for(let ue=0;ue<rt;ue++){let ne=ue/rt,Ke=(ue+1)/rt,pe=.35,ke=(Kn,Vi)=>{let en=wt(Jt(Kn),Gt+Vi+Kn*pe,se);return[en[0],ae+(Dt-ae)*Kn,en[1]]},Le=ke(ne,0),ti=ke(Ke,0),Un=ke(Ke,1),ai=ke(ne,1),li=qe((Le[0]+ai[0])/2-Z,0,(Le[2]+ai[2])/2-H).normalize(),Gn=(Le[1]+Un[1])/2,ei=Math.atan2((Le[2]+Un[2])/2-H,(Le[0]+Un[0])/2-Z),wi=Object.keys(F.gate).some(Kn=>Gn>g[Kn]-.3&&Gn<g[Kn]+2.9&&Math.abs(Math.atan2(Math.sin(ei-F.gate[Kn].a),Math.cos(ei-F.gate[Kn].a)))<.42);if(St.beam(Le,ti,.085,at),wi)continue;(ue===3||ue===rt-1)&&St.beam(ti,Un,.06,at),ue&&Ot.quad(Le,ai,Un,ti,[li.x,0,li.z],We);let Es=.18+ne*.75;if(ue&&bn()<Es){let Kn=bn()*3;_e.quad(Le,ai,Un,ti,[li.x,.3,li.z],[A("#a9b56a"),A("#8f9a55"),A("#c3a878"),A("#b8c47c")][bn()*4|0],[[Kn,.3],[Kn+.8,.3],[Kn+.8,.98],[Kn,.98]])}}{let Gt=Array.from({length:se*2},(ue,ne)=>wt(Jt(1),ne>>1,se)[ne%2]);_e.flat(Gt,[],Dt,!0,A("#9a9a5c"))}let Vt=new Xn;Vt.add(St.mesh(xt.dark));let he=Ot.mesh(xt.net,!1,!1);he.renderOrder=2,Vt.add(he,_e.mesh(xt.vine)),Ie[F.top].lid.add(Vt);for(let Gt=2;Gt<=F.top;Gt++){let ue=new Xn,ne=new Be,Ke=new Be,pe=g[Gt+1]-g[Gt],ke=g[Gt],Le=16,ti=Math.atan2(u(620)-H,c(400)-Z),Un=Math.round((ti+6.2832)/6.2832*Le)%Le,ai=Pe[Gt].find(Kt=>Kt.pav&&Math.hypot(Kt.x-F.u,Kt.y-F.v)<14),li=(Kt,Ht,me,$e,hn=ne)=>hn.flat(Array.from({length:Le*2},(An,un)=>wt(Kt,un>>1,Le)[un%2]),[],Ht,me,$e),Gn=new Be,ei=Kt=>Array.from({length:32},(Ht,me)=>wt(Kt,me>>1,16)[me%2]),wi=Kt=>Array.from({length:Le*2},(Ht,me)=>wt(Kt,me>>1,Le)[me%2]),Es=1.02;Gn.flat(wi(X),[],ke+.1,!0,A("#b98f66")),ue.add(Gn.mesh(xt.wood,!1)),ne.flat(wi(X*1.06),[],ke+pe-.12,!1,A("#8f8a80"));for(let Kt=0;Kt<Le;Kt++){let Ht=wt(X*.96,Kt,Le),me=wt(X*.96,Kt+1,Le),$e=wt(X*1.08,Kt,Le),hn=wt(X*1.08,Kt+1,Le),An=qe((Ht[0]+me[0])/2-Z,0,(Ht[1]+me[1])/2-H).normalize(),un=[An.x,0,An.z];ne.beam([Ht[0],ke+.1,Ht[1]],[Ht[0],ke+pe-.1,Ht[1]],.09,Ut),ne.quad([$e[0],ke+pe-.3,$e[1]],[hn[0],ke+pe-.3,hn[1]],[hn[0],ke+pe+.06,hn[1]],[$e[0],ke+pe+.06,$e[1]],un,Ut),ne.quad([$e[0],ke-.04,$e[1]],[hn[0],ke-.04,hn[1]],[hn[0],ke+.1,hn[1]],[$e[0],ke+.1,$e[1]],un,at),!(Gt===2&&Kt===Un||Gt>2&&F.gate[Gt]&&Kt===F.gate[Gt].i)&&(Ke.quad([Ht[0],ke+.15,Ht[1]],[me[0],ke+.15,me[1]],[me[0],ke+pe-.3,me[1]],[Ht[0],ke+pe-.3,Ht[1]],un,We),ne.beam([Ht[0],ke+1.05,Ht[1]],[me[0],ke+1.05,me[1]],.05,Ut),Ve[Gt].push([Ht[0],Ht[1],me[0],me[1]]))}let Kn=wt(X*.5,Un+Le/2,Le),Vi=Math.atan2(Kn[1]-H,Kn[0]-Z)+Math.PI/2;ne.box(Kn[0],Kn[1],X*.85,.55,Vi,ke+.1,ke+1.12,A("#7a5338")),ne.box(Kn[0],Kn[1],X*.9,.62,Vi,ke+1.12,ke+1.17,A("#e9e5da")),Ft[Gt].push([Kn[0],Kn[1],.55]);for(let Kt of[-.42,.42]){let Ht=wt(X*.52,Un+Kt*Le*.62,Le);ne.box(Ht[0],Ht[1],.7,.7,Vi,ke+.78,ke+.83,A("#a9805a")),ne.box(Ht[0],Ht[1],.09,.09,Vi,ke+.1,ke+.78,Ut),ne.box(Ht[0]+Math.cos(Vi)*.62,Ht[1]+Math.sin(Vi)*.62,.38,.38,Vi,ke+.1,ke+.54,A("#3a4247")),Ft[Gt].push([Ht[0],Ht[1],.4])}let en=new Be;for(let Kt=0;Kt<6;Kt++){let Ht=wt(X*.66,Kt,6);en.box(Ht[0],Ht[1],.24,.24,Kt,ke+pe-.5,ke+pe-.4,ca),ne.beam([Ht[0],ke+pe-.4,Ht[1]],[Ht[0],ke+pe-.12,Ht[1]],.02,Ut)}ue.add(ne.mesh(xt.plain),en.mesh(xt.glow,!1,!1));let cn=Ke.mesh(xt.glass,!1,!1);if(cn.renderOrder=3,ue.add(cn),ai&&ai.r[0]){let Kt=new Be,Ht=Math.min(3,X*.95),me=Ht/5.3,$e=wn(En.get(ai.r[0]));for(let Hn of[0,Le/4,Le/2,Le*3/4]){let ni=(Un+.5+Hn)/Le*6.2832,vi=Math.cos(ni),ii=Math.sin(ni),ms=Z+vi*X*1.13,gs=H+ii*X*1.13;Kt.quad([ms-ii*Ht/2,ke+pe-.62,gs+vi*Ht/2],[ms+ii*Ht/2,ke+pe-.62,gs-vi*Ht/2],[ms+ii*Ht/2,ke+pe-.62+me,gs-vi*Ht/2],[ms-ii*Ht/2,ke+pe-.62+me,gs+vi*Ht/2],[vi,0,ii],We,$e)}let hn=Kt.mesh(tt,!1,!1);ue.add(hn);let An=X*1.8,un=An/5.3;for(let Hn of[0,1]){let ni=new Be;ni.quad([Z-An/2,ke+3.3,H+un/2],[Z+An/2,ke+3.3,H+un/2],[Z+An/2,ke+3.3,H-un/2],[Z-An/2,ke+3.3,H-un/2],[0,1,0],We,Hn?[$e[2],$e[3],$e[0],$e[1]]:$e);let vi=ni.mesh(mi,!1,!1);vi.renderOrder=4,vi.way=Hn,Yn.push(vi),Ie[Gt].tags.add(vi)}}Ie[Gt].add(ue)}}let ft=new ri(new dr(1500,48),new yi({map:k.grass.clone(),color:"#8aa564"}));ft.material.map.repeat.set(200,200),ft.rotation.x=-Math.PI/2,ft.position.y=-.12,ft.receiveShadow=!0,B.add(ft);let mt=o0(n.city),lt=new jr;[[-2.1,.35],[2.1,.35],[2.15,.75],[1.95,.9],[1.15,1],[.55,1.48],[-1.15,1.48],[-1.85,1],[-2.15,.92]].forEach((F,X)=>X?lt.lineTo(...F):lt.moveTo(...F));let Wt=new Ya(lt,{depth:1.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.08,bevelSegments:1});Wt.translate(0,0,-.85);let Ce=["#d8dadb","#2c3035","#8b1f24","#e9e9e6","#3a5575","#7b8287"].map(A),T=[[2.17,.66,.62,.06,.15,.36,"#f4f6f2"],[2.17,.66,-.62,.06,.15,.36,"#f4f6f2"],[-2.17,.74,.66,.06,.17,.3,"#c22a24"],[-2.17,.74,-.66,.06,.17,.3,"#c22a24"],[2.2,.42,0,.04,.12,.5,"#e8e8e4"],[-2.2,.6,0,.04,.12,.5,"#e8e8e4"],[.78,.98,0,.16,.12,2.12,"#2a2f32"],[2.19,.56,0,.05,.1,1,"#1c2227"],[0,.3,0,1.9,.1,1.82,"#1c2227"]],ee=[[1.35,.82],[1.35,-.82],[-1.35,.82],[-1.35,-.82]],Zt=new Js(.32,.32,.22,M?8:12).rotateX(Math.PI/2),Me=new Js(.19,.19,.235,M?6:10).rotateX(Math.PI/2),xe=new jr;[[1.2,1.02],[.74,1.4],[-1.37,1.4],[-1.91,1.02]].forEach((F,X)=>X?xe.lineTo(...F):xe.moveTo(...F));let Ne=new Ya(xe,{depth:1.88,bevelEnabled:!1});Ne.translate(0,0,-.94);let ie=T.length,xn=(F,X)=>{if(!F.length)return;let Z=new _i(Wt,new pr({roughness:.35,metalness:.3,envMap:Bt}),F.length),H=new _i(Ne,new pr({color:"#1a2024",roughness:.12,metalness:.5,envMap:Bt}),F.length),It=new _i(Zt,new yi({color:"#1b1e20"}),F.length*4),ae=new _i(Me,new yi({color:"#a9b0b4"}),F.length*4),Yt=_e=>{H.setMatrixAt(_e,at),ee.forEach((se,rt)=>{Ut.compose(qe(se[0],.32,se[1]),Jt,qe(1,1,1)).premultiply(at),It.setMatrixAt(_e*4+rt,Ut),ae.setMatrixAt(_e*4+rt,Ut)})},Dt=new _i(er,new yi,F.length*ie),at=new _n,Ut=new _n,wt=new Ri,Jt=new Ri;F.forEach((_e,se)=>{at.compose(qe(_e[0],_e[1],_e[2]),wt.setFromAxisAngle(qe(0,1,0),-_e[3]),qe(1,1,1)),Z.setMatrixAt(se,at),Yt(se),Z.setColorAt(se,Ce[bn()*6|0]),T.forEach((rt,Vt)=>{Ut.compose(qe(rt[0],rt[1],rt[2]),Jt,qe(rt[3],rt[4],rt[5])),Dt.setMatrixAt(se*ie+Vt,Ut.premultiply(at)),Dt.setColorAt(se*ie+Vt,A(rt[6]||"#1c2227"))})}),Z.castShadow=!0,Z.receiveShadow=!0,X.add(Z,Dt,H,It,ae),Z.castShadow=X!==B;let St=(_e,se,rt,Vt,he)=>{at.compose(qe(se,rt,Vt),wt.setFromAxisAngle(qe(0,1,0),-he),qe(1,1,1)),Z.setMatrixAt(_e,at),Yt(_e),T.forEach((Gt,ue)=>{Ut.compose(qe(Gt[0],Gt[1],Gt[2]),Jt,qe(Gt[3],Gt[4],Gt[5])),Dt.setMatrixAt(_e*ie+ue,Ut.premultiply(at))})};if(St.done=()=>{for(let _e of[Z,Dt,H,It,ae])_e.instanceMatrix.needsUpdate=!0},X===B||F.live)for(let _e of[Z,Dt,H,It,ae])_e.frustumCulled=!1;let Ot=Ie.indexOf(X);return Ot>=0&&Qe.push(...[Z,Dt,H,It,ae].map(_e=>[_e,Ot,260])),St},J=(F,X,Z,H,It)=>{let Yt=(Dt,at,Ut)=>[X+Math.cos(Dt*Math.PI*2/12)*Ut,Z+Math.sin(Dt*Math.PI*2/12)*Ut,at];for(let Dt=0;Dt<12;Dt++){let at=(Dt+.5)*Math.PI*2/12,Ut=[Math.cos(at),Math.sin(at),0];F.quad(Yt(Dt,-H,Z),Yt(Dt+1,-H,Z),Yt(Dt+1,H,Z),Yt(Dt,H,Z),Ut,It);for(let wt of[-1,1])F.quad(Yt(Dt,wt*H,Z),Yt(Dt+1,wt*H,Z),Yt(Dt+1,wt*H,Z*.72),Yt(Dt,wt*H,Z*.72),[0,0,wt],It)}},V=F=>F.mesh(xt.plain).geometry,pt=A("#22262a"),Rt=A("#9aa2a6"),Nt=(()=>{let F=new Be,X=new Be,Z=new Be;F.beam([.42,.62,0],[.05,.5,0],.2,We),F.beam([.52,1,0],[.44,.55,0],.22,We),F.beam([-.2,.72,0],[-.72,.82,0],.2,We),F.box(.6,0,.34,.1,0,.6,.66,We);for(let H of[.62,-.6])J(X,H,.29,.05,pt);X.box(-.25,0,.8,.24,0,.76,.84,pt),X.box(-.1,0,.36,.26,0,.28,.52,Rt),X.beam([.62,.3,0],[.5,1,0],.06,Rt),X.beam([.48,1.04,-.32],[.48,1.04,.32],.045,pt),X.beam([-.6,.3,.1],[-.05,.42,.1],.06,Rt),X.beam([-.8,.34,-.12],[-.1,.34,-.12],.07,Rt),X.box(.6,0,.05,.16,0,.86,.98,A("#f4f6f2")),X.box(-.76,0,.05,.14,0,.78,.86,A("#c22a24"));for(let H of[-.3,.3])X.box(.5,H,.02,.1,0,1.08,1.18,pt);return Z.beam([-.18,.86,0],[-.05,1.42,0],.3,We),[V(F),V(X)]})(),h=(()=>{let F=new Be,X=A("#c98f66"),Z=A("#2f3a4a");F.beam([-.2,.82,0],[-.04,1.36,0],.32,We);for(let H of[-1,1])F.beam([-.2,.86,H*.1],[.18,.74,H*.17],.14,Z),F.beam([.18,.74,H*.17],[.06,.34,H*.17],.11,Z),F.beam([-.05,1.3,H*.17],[.2,1.06,H*.27],.09,We),F.beam([.2,1.06,H*.27],[.46,1.05,H*.27],.075,X);return F.box(-.01,0,.13,.13,0,1.34,1.44,X),V(F)})(),p=(()=>{let F=new Ms(.15,12,10);return F.translate(.01,1.53,0),F})(),L=(()=>{let F=new Be,X=new Be;for(let H of[.52,-.5])J(X,H,.33,.018,pt);let Z=(H,It,ae=.035)=>F.beam([...H,0],[...It,0],ae,We);return Z([.42,.78],[-.08,.3]),Z([.4,.82],[-.2,.8]),Z([-.2,.86],[-.08,.3]),Z([-.5,.33],[-.08,.3]),Z([-.5,.33],[-.2,.78]),Z([.52,.33],[.4,.95]),X.beam([.38,.98,-.26],[.38,.98,.26],.03,pt),X.box(-.22,0,.26,.14,0,.88,.93,pt),X.box(-.08,0,.2,.03,0,.24,.36,Rt),[V(F),V(X)]})(),ht=["#b3262b","#1f4f9a","#22262a","#e4e6e6","#d9822b","#2f7d5b"].map(A),gt=([F,X],Z,H,It)=>{if(!Z.length)return null;let ae=()=>new yi({vertexColors:!0}),Yt=[new _i(F,ae(),Z.length),new _i(X,ae(),Z.length)],Dt=Fs(Z.length+77);It&&Yt.push(new _i(h,ae(),Z.length),new _i(p,new yi,Z.length));let at=new _n,Ut=new Ri,wt=qe(0,1,0),Jt=(Ot,_e,se,rt,Vt)=>{at.compose(qe(_e,se,rt),Ut.setFromAxisAngle(wt,-Vt),qe(1,1,1)),Yt.forEach(he=>he.setMatrixAt(Ot,at))};Z.forEach((Ot,_e)=>{Jt(_e,Ot[0],Ot[1],Ot[2],Ot[3]),Yt[0].setColorAt(_e,ht[Dt()*6|0]),It&&(Yt[2].setColorAt(_e,A(["#a8463c","#4f7fa8","#5f7a68","#33383b","#c79a55"][Dt()*5|0])),Yt[3].setColorAt(_e,ht[Dt()*6|0]))}),Jt.done=()=>Yt.forEach(Ot=>{Ot.instanceMatrix.needsUpdate=!0});let St=Ie.indexOf(H);return Yt.forEach(Ot=>{Ot.castShadow=St<0||!It,It&&(Ot.frustumCulled=!1),H.add(Ot),St>=0&&Qe.push([Ot,St,200])}),Jt},et=F=>{let X=Fs(31+F),Z=new Be,H=Object.assign([],{bikes:[]}),It=t.levels[F].base||je[F][0][0],ae=I(It),Yt=ae.filter((at,Ut)=>!(Ut%2)),Dt=ae.filter((at,Ut)=>Ut%2);for(let at=Math.min(...Yt)+6;at<Math.max(...Yt)-4;at+=16)for(let Ut of[0,5.4])for(let wt=Math.min(...Dt)+5;wt<Math.max(...Dt)-4;wt+=2.7){let Jt=X()>.52;if(!([[-3,-1.5],[3,-1.5],[3,1.5],[-3,1.5]].some(St=>{let Ot=f(at+Ut+St[0]),_e=m(wt+St[1]);return!fe(F,Ot,_e)||Lt(F,Ot,_e)||(t.levels[F].flats||[]).some(se=>se[0]<2&&qi(se[1],Ot,_e))})||[-1.5,0,1.5].some(St=>Pt[F].some(Ot=>Math.hypot(Ot[0]-at-Ut-St,Ot[1]-wt)<Ot[2]+.75))||Ee.some(St=>Math.hypot(St.x-at-Ut,St.z-wt)<St.run/2+4)||t.levels[F].pins.some(St=>Math.hypot(c(St[1])-at-Ut,u(St[2])-wt)<4.5))){for(let St of[-1.35,1.35])Z.box(at+Ut,wt+St,4.8,.1,0,g[F]-.02,g[F]+.012,We);if(Jt){if(X()<.09){for(let St=0;St<6;St++)X()<.85&&H.bikes.push([at+Ut-1.95+St*.78,g[F],wt+(X()-.5)*.2,Math.PI/2+(X()-.5)*.12]);for(let St of[-1.5,0,1.5])Ft[F].push([at+Ut+St,wt,.95]);continue}H.push([at+Ut,g[F],wt,Ut?Math.PI:0]);for(let St of[-1.5,0,1.5])Ft[F].push([at+Ut+St,wt,.95])}}}return Ie[F].add(Z.mesh(xt.plain,!1)),H};for(let F of[0,1]){let X=et(F);xn(X,Ie[F]),gt(Nt,X.bikes,Ie[F])}mt.cars(xn,(F,X)=>gt(Nt,F,X,!0));for(let F=2;F<x;F++){let X=(n.parked||[]).filter(H=>H[0]===F&&!Lt(F,H[1],H[2])&&!de(F,c(H[1]),u(H[2]),1.3));if(X.length){let H=new Be;xn(X.map(It=>[c(It[1]),g[F],u(It[2]),It[3]*Math.PI/180]),Ie[F]);for(let It of X){for(let ae of[-1.5,0,1.5])Ft[F].push([c(It[1])+ae,u(It[2]),.95]);for(let ae of[-2.55,2.55])H.box(c(It[1])+ae,u(It[2]),.08,2.1,0,g[F],g[F]+.064,We)}Ie[F].add(H.mesh(xt.plain,!1))}let Z=(n.cross||[]).filter(H=>H[0]===F);if(Z.length){let H=new Be;for(let[,It,ae,Yt,Dt]of Z){for(let at=-1.6;at<=1.6;at+=.8)H.box(c((It+Yt)/2)+at,u((ae+Dt)/2),.42,Math.abs(Dt-ae)*s,0,g[F],g[F]+.072,We);for(let at of[-1,1])for(let Ut of[ae-6,Dt+6]){let wt=c(It)+at*2.6,Jt=u(Ut);H.box(wt,Jt,.36,.36,0,g[F],g[F]+.05,A("#1f2326"));for(let St=0;St<5;St++)H.box(wt,Jt,.26-St*.045,.26-St*.045,.4,g[F]+.05+St*.13,g[F]+.18+St*.13,St===2?We:A("#e2542b"));Ft[F].push([wt,Jt,.16])}}Ie[F].add(H.mesh(xt.plain))}}{let X=[],Z=new Be;for(let[It,ae]of[[290,690],[540,690],[330,760]])for(let Yt=0;Yt<6;Yt++){let Dt=c(It)+Yt*.75,at=u(ae);if(ze(2,Dt,at,.8)){for(let Ut of[-.42,.42])Z.beam([Dt,g[2],at+Ut],[Dt,g[2]+.78,at+Ut],.045,A("#9aa2a6"));Z.beam([Dt,g[2]+.78,at-.42],[Dt,g[2]+.78,at+.42],.045,A("#9aa2a6")),Yt!==3&&X.push([Dt+.2,g[2],at,Math.PI/2]),Ft[2].push([Dt,at,.42]),Pt[2].push([Dt,at,.7])}}gt(L,X,Ie[2]);let H=Z.mesh(xt.plain);H&&Ie[2].add(H)}{let F=[],X=Dt=>{let at=Dt;for(let Ut=0;Ut<2;Ut++)at=at.flatMap((wt,Jt)=>{let St=at[(Jt+1)%at.length];return[[wt[0]*.75+St[0]*.25,wt[1]*.75+St[1]*.25],[wt[0]*.25+St[0]*.75,wt[1]*.25+St[1]*.75]]});return at},Z=(Dt,at)=>{let Ut=[0];for(let wt=1;wt<=at.length;wt++){let Jt=at[wt-1],St=at[wt%at.length];Ut.push(Ut[wt-1]+Math.hypot(St[0]-Jt[0],St[1]-Jt[1]))}F.push({l:Dt,p:at,at:Ut,L:Ut[at.length]})};for(let[Dt,at]of i.drives||[]){let Ut=[];for(let wt=0;wt<at.length;wt+=2)Ut.push([c(at[wt]),u(at[wt+1])]);Z(Dt,X(Ut))}for(let[Dt,at,Ut]of n.lanes||[]){let wt=[];for(let rt=0;rt<Ut.length;rt+=2)wt.push([c(Ut[rt]),u(Ut[rt+1])]);let Jt=rt=>wt.map((Vt,he)=>{let Gt=wt[Math.max(0,he-1)],ue=wt[Math.min(wt.length-1,he+1)],ne=Math.hypot(ue[0]-Gt[0],ue[1]-Gt[1])||1;return[Vt[0]+(ue[1]-Gt[1])/ne*rt,Vt[1]-(ue[0]-Gt[0])/ne*rt]}),St=at/4,Ot=(rt,Vt,he)=>{let Gt=Math.hypot(rt[0]-Vt[0],rt[1]-Vt[1])||1;return[rt[0]+(rt[0]-Vt[0])/Gt*he,rt[1]+(rt[1]-Vt[1])/Gt*he]},_e=rt=>rt.flatMap((Vt,he)=>{let Gt=rt[(he+1)%rt.length],ue=Math.hypot(Gt[0]-Vt[0],Gt[1]-Vt[1]),ne=Math.max(1,Math.round(ue/6));return Array.from({length:ne},(Ke,pe)=>[Vt[0]+(Gt[0]-Vt[0])*pe/ne,Vt[1]+(Gt[1]-Vt[1])*pe/ne])}),se=wt.length;Z(Dt,X(_e([...Jt(St),...Jt(-St).reverse()])))}let H=[],It=Fs(4711);F.forEach((Dt,at)=>{let Ut=Math.max(1,Math.min(M?3:5,Math.floor(Dt.L/42)));for(let wt=0;wt<Ut;wt++)H.push({lp:Dt,s:(wt+It()*.3)/Ut*Dt.L,v:2,top:3+It()*1.2,bike:It()<.3,x:0,z:0,an:0})});let ae=[];for(let Dt=0;Dt<x;Dt++)for(let at of[!1,!0]){let Ut=H.filter(St=>St.lp.l===Dt&&St.bike===at);if(!Ut.length)continue;let wt=Object.assign(Ut.map(()=>[0,g[Dt],0,0]),{live:1}),Jt=at?gt(Nt,wt,Ie[Dt],!0):xn(wt,Ie[Dt]);Ut.forEach((St,Ot)=>{St.i=Ot,St.put=Jt}),ae.push([Dt,Ut,Jt])}let Yt=(Dt,at)=>{at=(at%Dt.L+Dt.L)%Dt.L;let Ut=0,wt=Dt.at.length-1;for(;wt-Ut>1;){let _e=Ut+wt>>1;Dt.at[_e]<=at?Ut=_e:wt=_e}let Jt=Dt.p[Ut%Dt.p.length],St=Dt.p[(Ut+1)%Dt.p.length],Ot=(at-Dt.at[Ut])/(Dt.at[Ut+1]-Dt.at[Ut]||1);return[Jt[0]+(St[0]-Jt[0])*Ot,Jt[1]+(St[1]-Jt[1])*Ot]};for(let Dt of H){let at=Yt(Dt.lp,Dt.s);Dt.x=at[0],Dt.z=at[1]}zn={V1:H,LP:F,tick(Dt){let at=ln==="in"?K.l:oi,Ut=ds&&ds.on&&at!=null?ds.LV[at]||[]:[];for(let[wt,Jt,St]of ae)if(ln==="in"?wt===at||Math.abs(wt-at)<2:oi===wt&&Vn.d<200){for(let Ot of Jt){let _e=Yt(Ot.lp,Ot.s-(Ot.bike?.6:1.3)),se=Yt(Ot.lp,Ot.s+(Ot.bike?.6:1.3)),rt=Math.cos(Ot.an),Vt=Math.sin(Ot.an),he=Ot.top,Gt=Ot.bike?.7:1.25,ue=Ot.bike?1:2.3,ne=(Le,ti,Un,ai)=>{let li=Le-Ot.x,Gn=ti-Ot.z,ei=li*rt+Gn*Vt,wi=Math.abs(-li*Vt+Gn*rt);ei>0&&ei<ue+7&&wi<Gt+Un&&(he=Math.min(he,Math.max(0,(ei-ue-Un-ai)*1.1)))};if(ln==="in"&&!dn&&wt===K.l&&!Br&&ne(K.x,K.z,.35,.9),wt===at)for(let Le of Ut)Le.path&&!(Le.wait>0)&&Math.abs(Le.x-Ot.x)<9&&Math.abs(Le.z-Ot.z)<9&&ne(Le.x,Le.z,.3,.5);for(let Le of H)if(Le!==Ot&&Le.lp.l===wt&&Math.abs(Le.x-Ot.x)<12&&Math.abs(Le.z-Ot.z)<12){let ti=Le.lp===Ot.lp?((Le.s-Ot.s)%Le.lp.L+Le.lp.L)%Le.lp.L:0;if(Le.lp===Ot.lp&&ti>13)continue;(Le.lp===Ot.lp||Le.i+(Le.bike?100:0)<Ot.i+(Ot.bike?100:0)||Math.cos(Le.an-Ot.an)>.6)&&ne(Le.x,Le.z,Le.bike?.4:.9,Le.bike?1.2:2.6)}let Ke=Math.atan2(se[1]-_e[1],se[0]-_e[0]),pe=Math.atan2(Math.sin(Ke-Ot.an),Math.cos(Ke-Ot.an));he=Math.min(he,4.2-Math.min(2.6,Math.abs(pe)*9)),Ot.v+=hi(he-Ot.v,-7*Dt,2.2*Dt),Ot.v<.02&&(Ot.v=0),Ot.s+=Ot.v*Dt,Ot.an=Ot.set?Ot.an+pe*(1-Math.exp(-Dt*7)):Ke,Ot.set=1;let ke=Yt(Ot.lp,Ot.s);Ot.x=ke[0],Ot.z=ke[1],St(Ot.i,ke[0],g[wt]+(wt>1?.05:0),ke[1],Ot.an)}St.done(),gn=Math.max(gn,1)}}},Mi=()=>zn.tick(.01)}}else{let l=new ri(new dr(dt*6,48),new yi({color:"#93ab72"}));l.rotation.x=-Math.PI/2,l.position.y=-.4,l.receiveShadow=!0,B.add(l)}(function(){let _=M?256:384,d=M?420:640,y=4,E=x>4?2:1,C=new Uint8Array(_*y*d*E*4),j=document.createElement("canvas");j.width=_,j.height=d;let W=j.getContext("2d",{willReadFrequently:!0}),b=ft=>(ft-c(0))/(1e3*s)*_,D=ft=>(ft-u(0))/(r*s)*d,Y=ft=>{ft.forEach((mt,lt)=>lt%2?0:lt?W.lineTo(b(c(mt)),D(u(ft[lt+1]))):W.moveTo(b(c(mt)),D(u(ft[lt+1])))),W.closePath()},$=(ft,mt)=>{for(let lt=0;lt<2;lt++)for(let[Wt,Ce,T,ee]of[[d,_,_,1],[_,d,1,_]])for(let Zt=0;Zt<Wt;Zt++){let Me=new Float32Array(Ce),xe=Zt*T,Ne=0;for(let ie=-mt;ie<=mt;ie++)Ne+=ft[xe+hi(ie,0,Ce-1)*ee];for(let ie=0;ie<Ce;ie++)Me[ie]=Ne/(mt*2+1),Ne+=ft[xe+Math.min(Ce-1,ie+mt+1)*ee]-ft[xe+Math.max(0,ie-mt)*ee];for(let ie=0;ie<Ce;ie++)ft[xe+ie*ee]=Me[ie]}return ft},st=ft=>{let mt=W.getImageData(0,0,_,d).data,lt=new Float32Array(_*d);for(let Wt=0;Wt<lt.length;Wt++)lt[Wt]=mt[Wt*4];return ft?$(lt,ft):lt},ut=ft=>[...Pe[ft],...Pe.slice(0,ft).flat().filter(mt=>mt.h&&g[mt.l]+mt.h>g[ft]+.5)];for(let ft=0;ft<x;ft++){W.fillStyle="#fff",W.fillRect(0,0,_,d),W.fillStyle="#000";for(let Zt=ft+1;Zt<x;Zt++)for(let Me of je[Zt])W.beginPath(),Y(Me[0]),Me[1].forEach(Y),W.fill("evenodd");for(let Zt of[...ut(ft),...Pe.slice(ft+1).flat()])W.beginPath(),Y(Zt.p),W.fill();n&&ft>3&&(W.fillStyle="#0007",W.beginPath(),Y(n.canopy.flat()),W.fill());let mt=st(M?3:5);W.fillStyle="#000",W.fillRect(0,0,_,d);for(let Zt of ut(ft))W.fillStyle=Zt.r[0]?"#c8c8c8":"#1c1c1c",W.beginPath(),Y(Zt.p),W.fill();let lt=ft<2?5:4;W.fillStyle="#ffffff70";for(let Zt of xl[ft])W.beginPath(),W.arc(b(Zt[0]),D(Zt[1]),lt*_/(1e3*s)*.62,0,7),W.fill();let Wt=st(2);W.fillStyle="#fff",W.fillRect(0,0,_,d),W.strokeStyle="#000",W.lineWidth=M?1.3:1.9;for(let Zt of Pe[ft])W.beginPath(),Y(Zt.p),W.stroke();W.fillStyle="#000";for(let Zt of Ft[ft])W.beginPath(),W.arc(b(Zt[0]),D(Zt[1]),Zt[2]*_/(1e3*s),0,7),W.fill();let Ce=st(1),T=ft%4*_,ee=(ft/4|0)*d;for(let Zt=0;Zt<d;Zt++)for(let Me=0;Me<_;Me++){let xe=Zt*_+Me,Ne=((ee+Zt)*_*y+T+Me)*4;C[Ne]=mt[xe],C[Ne+1]=Wt[xe],C[Ne+2]=90+Ce[xe]*.647,C[Ne+3]=255}}let At=new $r(C,_*y,d*E);At.magFilter=At.minFilter=Bi,At.needsUpdate=!0,bt.lm.value=At})();let Wh=()=>({x:0,y:w*.3,z:0,yaw:2.45,pitch:.62,d:dt*1.3/Math.min(1,N.aspect*1.15)}),Vn=Wh(),Jn=Wh(),ln="out",oi=null,Nr=1,zs=1,gn=3,Df=!1,l0=!1,K={x:0,z:0,l:0,y:0,yaw:0,pitch:0},dn=null,Ur=null,ws=new Set;function ns(){let l=ln==="in"?null:oi;Ie.forEach((_,d)=>{_.visible=!ws.has(d)&&(l==null||d<=l);let y=l===d;_.lid.visible=!y,_.tags.visible=y}),Se.visible=l==null,Ee.forEach(_=>{_.g.visible=l==null?!ws.has(_.f):_.f<l||_.f===l,l!=null&&_.f===l&&(_.g.visible=!1)}),Di(Kh),v.shadowMap.needsUpdate=!0,gn=3}function c0(){for(let[l,_,d,y]of Qe)l.visible=ln==="in"?Math.abs(_-K.l)<(M?1:2)&&(!y||Math.hypot(y.x-K.x,y.z-K.z)<(_===K.l?62:34)):Vn.d<d&&(oi==null?_>1:_===oi);if(ln==="in"){N.fov=68;let l=Math.min(1,Math.hypot(On[0],On[1])/3)*Hf,_=1.62+Math.sin(pa*2)*.028*l,d=Math.cos(pa)*.018*l;if(!Al||Ml&&ho(Ml))N.position.set(K.x+Math.cos(K.yaw)*d,K.y+_,K.z-Math.sin(K.yaw)*d);else{let y=Math.sin(K.yaw),E=Math.cos(K.yaw),C=Math.cos(K.pitch),j=Math.cos(K.yaw)*.35,W=-Math.sin(K.yaw)*.35,b=.3;for(let D=.3;D<=3;D+=.15){let Y=K.x+(y*D+j*Math.min(1,D))*C,$=K.z+(E*D+W*Math.min(1,D))*C;if(uo(K.l,K.x,K.z,Y,$,.22)||!kr(K.l,Y,$)&&Lt(K.l,f(K.x),m(K.z)))break;b=D}N.position.set(K.x+(y*b+j*Math.min(1,b))*C,K.y+hi(1.72-Math.sin(K.pitch)*b,.3,2.45),K.z+(E*b+W*Math.min(1,b))*C)}N.rotation.set(K.pitch,K.yaw,0,"YXZ")}else{N.fov=45;let l=Math.cos(Vn.pitch);N.position.set(Vn.x+Math.sin(Vn.yaw)*l*Vn.d,Math.max(.6,Vn.y+Math.sin(Vn.pitch)*Vn.d),Vn.z+Math.cos(Vn.yaw)*l*Vn.d),N.lookAt(Vn.x,Vn.y,Vn.z);let _=Math.cos(Vn.yaw)>=0,d=Math.sin(Vn.yaw)>=0;for(let y of Yn)y.visible=y.way===(y.way<2?_?0:1:d?2:3);for(let y of Hh){let E=Math.cos(-y.an-Vn.yaw)>=0?0:Math.PI;y.rotation.set(-Math.PI/2,0,-y.an+E)}}Hh.forEach(l=>{l.visible=ln==="out"&&oi==null}),N.near=ln==="in"?.08:Math.max(.3,Vn.d*.02),N.updateProjectionMatrix()}function h0(l,_){l===Nr&&_===zs||(Nr=l,zs=_,bi.style.top=zs-142+"px",v.setSize(l,_,!0),N.aspect=l/_,gn=3,ln&&jh())}let u0=dt*3.2,oo=()=>{Jn.d=hi(Jn.d,8,u0),Jn.pitch=hi(Jn.pitch,.06,1.5),Jn.x=hi(Jn.x,-dt*1.1,dt*1.1),Jn.z=hi(Jn.z,-dt*1.1,dt*1.1)},Wn={head:new Ms(.115,16,12),body:new Jr(.155,.3,4,12),limb:new Jr(.052,.3,3,8),leg:new Jr(.075,.34,3,8),foot:new $s(.1,.07,.24),hair:new Ms(.124,16,10,0,6.2832,0,1.7),brim:new Js(.2,.2,.02,18),cone:new Kr(.15,.38,16),ear:new Kr(.045,.1,8),cube:new $s(.21,.2,.2),ball:new Ms(.17,18,14)};Wn.leg.translate(0,-.24,0),Wn.limb.translate(0,-.2,0);function f0(l,_,d){let y=new Xn,E=mt=>new yi({color:mt,transparent:!!d,opacity:d?.5:1}),C=l==="wolf"?"#8c95a6":"#e09a4a",j=E(l==="robot"?"#b9c4d0":l==="wolf"||l==="cat"?C:"#dba77f"),W=E(_),b=E(l==="astro"?"#e6eaef":l==="robot"?"#7f8c9b":"#343b4c"),D=E("#1f2329"),Y=(mt,lt,Wt,Ce,T,ee)=>{let Zt=new ri(lt,Wt);return Zt.position.set(Ce,T,ee),Zt.castShadow=!1,mt.add(Zt),Zt},$=new Xn;y.add($),Y($,Wn.body,W,0,1.18,0).scale.set(1.15,1,.8),Y($,Wn.body,b,0,.97,0).scale.set(1.05,.45,.8);let st=new Xn;if(st.position.set(0,1.59,0),$.add(st),l==="robot"?Y(st,Wn.cube,j,0,0,0):l==="astro"?(Y(st,Wn.ball,E("#f4f6f9"),0,0,0),Y(st,Wn.head,E("#24406b"),0,0,-.085)):Y(st,Wn.head,j,0,0,0).scale.set(.92,1.12,1),Y(st,Wn.limb,j,0,0,0).scale.set(1,.4,1),l==="explorer")Y(st,Wn.brim,E("#b98a4a"),0,.07,0),Y(st,Wn.hair,E("#cfa05a"),0,.06,0).scale.set(1,.8,1);else if(l==="knight")Y(st,Wn.hair,E("#b9c4d0"),0,.01,0).scale.set(1.08,1.08,1.08),Y(st,Wn.cone,W,0,.24,.02).scale.set(.3,.6,.3);else if(l==="wizard")Y(st,Wn.brim,E("#5b3a9e"),0,.07,0).scale.set(1.15,1,1.15),Y(st,Wn.cone,E("#5b3a9e"),0,.26,0);else if(l==="ninja")Y(st,Wn.hair,D,0,.005,.012).scale.set(1.04,1.2,1.04);else if(l==="wolf"||l==="cat"){for(let mt of[-.06,.06])Y(st,Wn.ear,j,mt,.15,0);Y(st,Wn.head,E("#f2ede6"),0,-.04,-.085).scale.set(.45,.35,.5)}let ut=[],At=[];for(let mt of[-1,1]){let lt=new Xn;lt.position.set(mt*.085,.92,0),$.add(lt);let Wt=Y(lt,Wn.leg,b,0,0,0),Ce=new Xn;Ce.position.set(0,-.43,0),lt.add(Ce),Y(Ce,Wn.leg,b,0,.02,0).scale.set(.85,.92,.85),Y(Ce,Wn.foot,D,0,-.45,-.05),ut.push([lt,Ce]);let T=new Xn;T.position.set(mt*.215,1.4,0),$.add(T),Y(T,Wn.limb,W,0,0,0);let ee=new Xn;ee.position.set(0,-.33,0),T.add(ee),Y(ee,Wn.limb,j,0,.05,0).scale.set(.82,.85,.82),At.push([T,ee])}let ft=new ri(new dr(.3,20),new pi({color:"#000",transparent:!0,opacity:.28,depthWrite:!1}));return ft.rotation.x=-Math.PI/2,ft.position.y=.06,ft.renderOrder=1,y.add(ft),y.pose=(mt,lt)=>{$.position.y=Math.abs(Math.sin(mt))*.035*lt,$.rotation.y=Math.sin(mt)*.07*lt,ut.forEach(([Wt,Ce],T)=>{let ee=mt+T*Math.PI;Wt.rotation.x=Math.sin(ee)*.55*lt,Ce.rotation.x=-Math.max(0,Math.cos(ee))*.85*lt}),At.forEach(([Wt,Ce],T)=>{let ee=mt+(T+1)*Math.PI;Wt.rotation.x=Math.sin(ee)*.5*lt,Wt.rotation.z=(T?1:-1)*.035,Ce.rotation.x=.25+Math.max(0,Math.sin(ee))*.4*lt})},y.pose(0,0),y}let Nf=l=>l.traverse(_=>{_.isMesh&&_.material.dispose()}),ua=new Map,Dv=0;function Uf(){let l=i.people(),_=new Set;for(let d of l){if(ln==="in"&&d.me&&!Al)continue;_.add(d.id);let y=ua.get(d.id),E=[d.look,d.c,d.n,d.say||"",d.dim,(ua.get(d.id)||{}).tagOnly&&d.say].join("|");if(y||(y={s:new Uo(new Wa({transparent:!0,depthTest:!1,toneMapped:!1})),key:""},y.s.center.set(.5,.14),y.s.renderOrder=9,B.add(y.s),ua.set(d.id,y)),y.key!==E){y.key=E;let lt=document.createElement("canvas");lt.width=256,lt.height=256;let Wt=lt.getContext("2d");y.tagOnly||(Wt.save(),Wt.translate(128,218),Wt.scale(3,3),Wt.globalAlpha=d.dim?.5:1,i.chara(Wt,d.look,d.c),Wt.restore());let Ce=(T,ee,Zt,Me,xe)=>{Wt.font=`700 ${xe}px system-ui`;let Ne=Wt.measureText(T).width;Ne>232&&(Wt.font=`700 ${xe*232/Ne}px system-ui`,Ne=232),Wt.fillStyle=Zt,Wt.beginPath(),Wt.roundRect(128-Ne/2-11,ee-xe*.7,Ne+22,xe*1.4,xe*.7),Wt.fill(),Wt.fillStyle=Me,Wt.textAlign="center",Wt.textBaseline="middle",Wt.fillText(T,128,ee+1)};Ce(d.n,238,"#fffffff0","#17251f",23),d.say&&Ce(d.say,y.tagOnly?192:24,"#17251f","#fff",24),y.s.material.map&&y.s.material.map.dispose(),y.s.material.map=new zi(lt),y.s.material.map.colorSpace=si,y.s.material.needsUpdate=!0,gn=2}let C=d.me&&ln==="in",j=C?qe(K.x,K.y,K.z):qe(c(d.x),Sl(c(d.x),u(d.y))?0:g[d.l],u(d.y));y.at||(y.at=j.clone());let W=performance.now(),b=Math.min(.1,(W-(y.t||W))/1e3);y.t=W,(y.at.distanceTo(j)>12||Math.abs(y.at.y-j.y)>1.5&&!C)&&y.at.copy(j);let D=C?1:1-Math.exp(-b*7),Y=y.at.x,$=y.at.z;y.at.lerp(j,D);let st=Math.hypot(y.at.x-Y,y.at.z-$),ut=C?Math.hypot(On[0],On[1]):b?st/b:0;if(y.amt=(y.amt||0)+(Math.min(1,ut/2.2)-(y.amt||0))*(1-Math.exp(-b*9)),y.ph=C?pa:(y.ph||0)+st*2.1,C)y.yaw=Vr;else if(st>.002){let lt=Math.atan2(-(y.at.x-Y),-(y.at.z-$))-(y.yaw||0);lt=Math.atan2(Math.sin(lt),Math.cos(lt)),y.yaw=(y.yaw||0)+lt*(1-Math.exp(-b*8))}(st>1e-4||y.amt>.01)&&(gn=Math.max(gn,1));let At=N.position.distanceTo(y.at),ft=!ws.has(d.l)&&(ln==="in"||oi==null||d.l<=oi),mt=ft&&At<45&&!(C&&At<.9);if(mt&&(!y.g||y.gk!==d.look+d.c+d.dim)&&(y.g&&(B.remove(y.g),Nf(y.g)),y.g=f0(d.look,d.c,d.dim),y.gk=d.look+d.c+d.dim,B.add(y.g)),y.g&&(y.g.visible=mt,mt&&(y.g.position.copy(y.at),y.g.rotation.y=y.yaw||0,y.g.pose(y.ph,y.amt))),y.s.position.copy(y.at),y.s.visible=ft&&!(C&&!d.say),y.tagOnly=mt,mt){let lt=d.say?.36:.16,Wt=Math.max(d.say?1.9:1,At*(d.say?.17:.13));y.s.material.map.repeat.set(1,lt),y.s.center.set(.5,0),y.s.position.y+=1.84,y.s.scale.set(Wt,Wt*lt,1)}else{y.s.material.map.repeat.set(1,1),y.s.center.set(.5,.14);let lt=Math.max(ln==="in"?3.4:4,At*(ln==="in"?.07:.13));y.s.scale.set(lt,lt,1)}y.p=d}for(let[d,y]of ua)_.has(d)||(B.remove(y.s),y.g&&(B.remove(y.g),Nf(y.g)),y.s.material.map.dispose(),y.s.material.dispose(),ua.delete(d),gn=2)}let Fr=new Xn;{let l=new pi({color:"#e0362c",depthTest:!1,toneMapped:!1}),_=new ri(new Ms(.5,16,12),l),d=new ri(new Kr(.42,1.1,16),l);_.position.y=1.3,d.rotation.x=Math.PI,d.position.y=.55,_.renderOrder=d.renderOrder=8,Fr.add(_,d),Fr.visible=!1,B.add(Fr)}let ds=(()=>{if(!n)return null;let l=M?60:110,_={head:[Wn.head,1],hair:[Wn.hair,1],body:[Wn.body,2],limb:[Wn.limb,5],leg:[Wn.leg,4],foot:[Wn.foot,2],bag:[Wn.cube,1]},d=new Xn,y={};for(let J in _){let V=new _i(_[J][0],new yi,l*_[J][1]);V.frustumCulled=!1,V.instanceMatrix.setUsage(df),V.setColorAt(0,We),y[J]=V,d.add(V)}B.add(d);let E=new _i(new dr(.3,14).rotateX(-Math.PI/2),new pi({color:"#000",transparent:!0,opacity:.25,depthWrite:!1}),l);E.frustumCulled=!1,E.renderOrder=1,d.add(E);let C=new _n,j=new _n,W=new _n,b=new ys,D=new _n,Y=new Sn,$={},st=(J,V,pt)=>{let Rt=$[J]++;y[J].setMatrixAt(Rt,V),y[J].setColorAt(Rt,Y.set(pt))},ut=(J,V,pt,Rt,Nt,h,p,L,ht)=>{W.copy(V).multiply(D.makeScale(h,p,L).setPosition(pt,Rt,Nt)),st(J,W,ht)},At=(J,V,pt,Rt,Nt,h,p=0)=>(J.makeRotationFromEuler(b.set(h,0,p)).setPosition(pt,Rt,Nt),J.premultiply(V),J),ft=new _n,mt=new _n,lt=new _n,Wt=0;function Ce(J){if(Wt>=l)return;let V=Math.sin(J.ph||0),pt=J.amt||0;lt.makeRotationY(J.yaw).scale(new ct(J.h*J.w,J.h,J.h*J.w)).setPosition(J.x,J.y+(J.sit?.53-.92*J.h:Math.abs(V)*.035*pt),J.z),ut("body",lt,0,1.18,0,1.15,1,.8,J.top),ut("body",lt,0,.97,0,J.long?1.18:1.05,J.long?.8:.45,J.long?.95:.8,J.long?J.top:J.low),ut("head",lt,0,1.59,0,.92,1.12,1,J.skin),ut("limb",lt,0,1.59,0,1,.4,1,J.scarf?J.hair:J.skin),J.scarf?(ut("hair",lt,0,1.59,.012,1.08,1.2,1.08,J.hair),ut("body",lt,0,1.4,.01,1.05,.36,.92,J.hair)):ut("hair",lt,0,1.605,.012,1.01,1.12,1.04,J.hair);for(let Rt=0;Rt<2;Rt++){let Nt=Rt?1:-1,h=(J.ph||0)+Rt*Math.PI;At(ft,lt,Nt*.085,.92,0,J.sit?1.48:Math.sin(h)*.55*pt),ut("leg",ft,0,0,0,1,1,1,J.low),At(mt,ft,0,-.43,0,J.sit?-1.48:-Math.max(0,Math.cos(h))*.85*pt),ut("leg",mt,0,.02,0,.85,.92,.85,J.low),ut("foot",mt,0,-.45,-.05,1,1,1,"#25282c");let p=h+Math.PI;At(ft,lt,Nt*.215,1.4,0,J.sit?.75:Math.sin(p)*.5*pt,Nt*.06),ut("limb",ft,0,0,0,1,1,1,J.top),At(mt,ft,0,-.33,0,J.sit?.75:.25+Math.max(0,Math.sin(p))*.4*pt),ut("limb",mt,0,.05,0,.82,.85,.82,J.long?J.top:J.skin),Rt&&J.bag&&!J.sit&&ut("bag",mt,0,-.5,0,.9,1.1,.45,J.top==="#e9e6df"?"#a8463c":"#e9e6df")}C.makeScale(1,1,1).setPosition(J.x,J.y+.07,J.z),E.setMatrixAt(Wt,C),Wt++}let T=Fs(777),ee=t.levels.map((J,V)=>{let pt=i.paths&&i.paths[V]||[],Rt=Math.round((V<2?8:V===2?44:V===4?32:16)*(M?.6:1));return pt.length?Array.from({length:Rt},()=>({...vt(T),l:V,path:null,v:.85+T()*.55,off:(T()-.5)*.3})):[]}),Zt=[];Ee.forEach((J,V)=>{if(!(J.belt||J.st||T()<.3))for(let pt=0;pt<(T()<.4?2:1);pt++)Zt.push({...vt(T),e:J,t:T()})});let Me=(J,V)=>{let pt=i.paths[J.l],Rt=pt[T()*pt.length|0],Nt=T()<.5?Rt:Rt.slice().reverse().reduce((L,ht,gt,et)=>(gt%2&&L.push(ht,et[gt-1]),L),[]),h=[];for(let L=0;L<Nt.length;L+=2)h.push([c(Nt[L]),u(Nt[L+1])]);if(J.path=h,J.i=1,J.x=h[0][0],J.z=h[0][1],J.y=g[J.l],J.wait=V?0:T()*3,V){J.i=1+(T()*(h.length-1)|0);let L=h[J.i-1],ht=h[J.i],gt=T();J.x=L[0]+(ht[0]-L[0])*gt,J.z=L[1]+(ht[1]-L[1])*gt}let p=J.path[J.i];J.yaw=Math.atan2(-(p[0]-J.x),-(p[1]-J.z)),J.ph=T()*6},xe=!0,Ne=[],ie=0,xn=-1;return{get on(){return xe},set on(J){xe=J,gn=3},LV:ee,EXTRA:jt,tick(J){let V=ln==="in"?K.l:oi,pt=xe&&V!=null&&(ln==="in"||Vn.d<150);if(d.visible=pt,!pt)return;for(let p in _)$[p]=0;Wt=0;let Rt=ln==="in"?K.x:Vn.x,Nt=ln==="in"?K.z:Vn.z,h=ln==="in"?48:70;ie-=J,(ie<0||xn!==V)&&(ie=.7,xn=V,Ne=jt[V].map(p=>[Math.hypot(p.x-Rt,p.z-Nt),p]).filter(p=>p[0]<h*.7).sort((p,L)=>p[0]-L[0]).slice(0,M?26:56).map(p=>p[1]));for(let p of ee[V]){if(p.path||Me(p,!0),p.wait>0){p.wait-=J;continue}let L=p.path[p.i],ht=L[0]-p.x,gt=L[1]-p.z,et=Math.hypot(ht,gt),F=p.v;if(ln==="in"){let Z=K.x-p.x,H=K.z-p.z;Math.hypot(Z,H)<1.1&&Z*ht+H*gt>0&&(F=0)}if(et<.15+F*J){if(++p.i>=p.path.length){Me(p);continue}}else p.x+=ht/et*F*J,p.z+=gt/et*F*J;let X=Math.atan2(-ht,-gt)-p.yaw;if(X=Math.atan2(Math.sin(X),Math.cos(X)),p.yaw+=X*(1-Math.exp(-J*6)),p.amt=(p.amt||0)+((F?.62+F*.2:0)-(p.amt||0))*(1-Math.exp(-J*8)),p.ph+=F*J*2.3/p.h,Math.hypot(p.x-Rt,p.z-Nt)<h){let Z=Math.cos(p.yaw)*p.off,H=-Math.sin(p.yaw)*p.off;p.x+=Z,p.z+=H,Ce(p),p.x-=Z,p.z-=H}}for(let p of Zt){let L=p.e;if(!L.g.visible||L.way<0||L.f!==V&&L.t!==V||(p.t+=J*.62/(L.run+1.6),p.t>1.4&&(p.t=0),p.t>1))continue;let ht=p.t*(L.run+1.6)-.8,gt=hi(ht/L.run,0,1);p.x=L.x+L.dx*(ht-L.run/2)-L.dz*.22,p.z=L.z+L.dz*(ht-L.run/2)+L.dx*.22,p.y=g[L.f]+L.rise*gt+.02,p.yaw=Math.atan2(-L.dx,-L.dz),p.amt=0,Ce(p)}for(let p of Ne)Ce(p);for(let p in y)y[p].count=$[p],y[p].instanceMatrix.needsUpdate=!0,y[p].instanceColor.needsUpdate=!0;E.count=Wt,E.instanceMatrix.needsUpdate=!0,(ln==="in"||ee[V].length)&&(gn=Math.max(gn,1))}}})(),fa=re.length?new _i(er,new pr({color:"#c9d0d3",metalness:.55,roughness:.32,envMap:Bt,envMapIntensity:.8}),re.length*2):null,lo=re.map(()=>0);fa&&(fa.frustumCulled=!1,B.add(fa));let Ts=new Map;for(let l of zt){let _=Ts.get(l.id);_||Ts.set(l.id,_={id:l.id,x:l.cx,z:l.cz,ls:[],open:0,state:"idle",hold:0,go:null,v:0}),_.ls.includes(l.l)||_.ls.push(l.l)}for(let l of Ts.values())l.ls.sort((_,d)=>_-d),l.l=l.ls[(l.x*7+900|0)%l.ls.length],l.y=g[l.l];let Or=new Xn,Xh=new Xn,Ml=null,Br=!1,qh="",_r=null,bl=document.createElement("canvas");bl.width=512,bl.height=512;let Yh=new zi(bl);if(Yh.colorSpace=si,Ts.size){let l=new Be,_=new Be,d=new Be,y=new Be,E=A("#b9c1c5"),C=A("#a5aeb3");for(let b of[-1,1]){for(let D=0;D<3;D++)l.box(b*.728,-.72+D*.72,.02,.7,0,.02,2.18,D&1?E:C);l.box(b*.69,0,.045,1.05,0,.92,.97,A("#e4e8ea"));for(let D of[-1,1])l.box(b*.56,D*1.03,.36,.03,0,2.08,2.18,C)}l.box(0,0,1.48,2.2,0,-.02,.055,A("#4d5558"));for(let b=0;b<4;b++)for(let D=0;D<6;D++)b+D&1&&l.box(-.54+b*.36,-.9+D*.36,.36,.36,0,.05,.058,A("#5d666a"));l.box(0,0,1.48,2.2,0,2.18,2.22,A("#d9dcdc")),_.box(0,0,.8,1.5,0,2.165,2.18,A("#fff6e4")),l.box(.7,.78,.03,.34,0,.8,1.72,A("#2a3033")),l.box(-.7,-.78,.03,.34,0,.8,1.72,A("#2a3033"));for(let b of[-1,1])for(let D of[-.375,.375])d.box(D,b*1.075,.742,.03,0,.05,2.15,D<0?A("#c5ccd0"):A("#bdc5c9"));for(let[b,D,Y]of[[.682,.78,-1],[-.682,-.78,1]])y.quad([b,.84,D+Y*-.15],[b,.84,D+Y*.15],[b,1.68,D+Y*.15],[b,1.68,D+Y*-.15],[Y,0,0],We,[[.5,0],[0,0],[0,1],[.5,1]]);for(let b of[-1,1])y.quad([-.24*-b,2.02,b*1.02],[.24*-b,2.02,b*1.02],[.24*-b,2.16,b*1.02],[-.24*-b,2.16,b*1.02],[0,0,-b],We,[[.5,.7],[1,.7],[1,1],[.5,1]]);let j=new pi({vertexColors:!0,side:Ai}),W=new pi({map:Yh,toneMapped:!1});Or.add(l.mesh(j,!1,!1),_.mesh(xt.glow,!1,!1),y.mesh(W,!1,!1)),Xh.add(d.mesh(j,!1,!1)),Or.add(Xh),Or.traverse(b=>b.layers.enable(1)),Or.visible=!1,B.add(Or)}function co(l){let _=bl.getContext("2d"),d=C=>t.levels[C].name,y=l.show==null?l.l:l.show;_.fillStyle="#1c2224",_.fillRect(0,0,512,512),_.textAlign="center",_.textBaseline="middle",_.fillStyle="#ff9d3b",_.font="800 52px system-ui,sans-serif",_.fillText((l.state==="moving"?l.go>l.l?"\u25B2 ":"\u25BC ":"")+d(y),128,44),_.font="800 92px system-ui,sans-serif",_.fillText((l.state==="moving"?l.go>l.l?"\u25B2 ":"\u25BC ":"")+d(y),384,78),l.ls.slice().reverse().forEach((C,j)=>{let b=120+j*62;_.fillStyle=C===l.go?"#ffcf4a":"#dfe4e6",_.beginPath(),_.arc(128,b,26,0,7),_.fill(),_.fillStyle="#1c2224",_.font="800 28px system-ui,sans-serif",_.fillText(d(C),128,b+1)}),Yh.needsUpdate=!0,gn=3}function d0(){try{_r||(_r=new(window.AudioContext||window.webkitAudioContext)),_r.state!=="running"&&_r.resume();let l=_r.currentTime;[880,660].forEach((_,d)=>{let y=_r.createOscillator(),E=_r.createGain();y.frequency.value=_,E.gain.setValueAtTime(0,l+d*.28),E.gain.linearRampToValueAtTime(.05,l+d*.28+.02),E.gain.exponentialRampToValueAtTime(5e-4,l+d*.28+.7),y.connect(E).connect(_r.destination),y.start(l+d*.28),y.stop(l+d*.28+.75)})}catch{}}let ho=l=>ln==="in"&&Math.abs(K.x-l.x)<.76&&Math.abs(K.z-l.z)<1.08&&(K.l===l.l||l.rider),Nv=l=>re.filter(_=>_[5]===l.id&&_[0]===l.l);function p0(l){return l.ok==null&&(l.ok=kr(l[0],l[1],l[3]+l[4]*.65)&&Gr(l[0],l[1],l[3]+l[4]*.65)[2]<.12),l.ok}function zr(l,_){let d=Ts.get(l);return!d||!d.ls.includes(_)?!1:d.state==="moving"||d.state==="closing"?(d.go!==_&&!d.rider&&(d.next=_),!0):d.l===_?(d.state="opening",d.hold=5,!0):(d.go=_,d.state="closing",co(d),!0)}function Ff(l,_){if(!fa)return;let d=_;for(let b of Ts.values()){let D=ln==="in"&&Math.hypot(K.x-b.x,K.z-b.z)<3,Y=ho(b);if(!(b.state==="idle"&&!D&&b.open===0)){if(b.state==="idle"&&D&&K.l===b.l&&b.open<.5&&Math.hypot(K.x-b.x,K.z-b.z)<2.3&&(b.state="opening",b.hold=4),b.state==="opening")b.open=Math.min(1,b.open+l/.9),b.open>=1&&(b.state="open");else if(b.state==="open"){let $=ln==="in"&&K.l===b.l&&Math.abs(K.x-b.x)<.8&&Math.abs(Math.abs(K.z-b.z)-1.13)<.5;(Y||D&&K.l===b.l||$)&&(b.hold=Math.max(b.hold,1.5)),b.hold-=l,b.hold<=0&&(b.state="closing")}else if(b.state==="closing")ln==="in"&&K.l===b.l&&Math.abs(K.x-b.x)<.8&&Math.abs(Math.abs(K.z-b.z)-1.13)<.42?an||Y?(K.z+=Math.sign(b.z-K.z)*Math.min(l*1.2,Math.abs(b.z-K.z)),gn=2):(b.state="opening",b.hold=3):b.open=Math.max(0,b.open-l/.9),b.open<=0&&(b.go!=null?(b.state="moving",b.rider=Y,b.v=0,b.from=b.l,co(b),b.rider&&(dn=null,Qn=null)):b.state="idle");else if(b.state==="moving"){let $=g[b.go],st=$-b.y,ut=b.rider?2.4:5,At=Math.min(ut,Math.sqrt(2*1.3*Math.abs(st))+.06);b.v=Math.min(At,b.v+1.3*l);let ft=Math.min(Math.abs(st),b.v*l);b.y+=Math.sign(st)*ft;let mt=b.ls[0];for(let lt=0;lt<x;lt++)Math.abs(g[lt]-b.y)<Math.abs(g[mt]-b.y)&&(mt=lt);if(mt!==b.show&&(b.show=mt,co(b)),b.rider&&(K.y=b.y,gn=2),Math.abs($-b.y)<.004){b.y=$;let lt=b.rider;if(b.l=b.go,b.go=null,b.show=null,b.state="opening",b.hold=5,b.rider=!1,lt&&(K.l=b.l,K.y=b.y,i.onLevel(K.l),wl=0,El(),ns()),D&&d0(),b.next!=null){let Wt=b.next;b.next=null,Wt!==b.l&&!lt&&zr(b.id,Wt)}co(b)}}for(let $=0;$<re.length;$++){let st=re[$];if(st[5]!==b.id)continue;let ut=st[0]===b.l&&b.state!=="moving"&&p0(st)?b.open*b.open*(3-2*b.open):0;Math.abs(lo[$]-ut)>5e-4&&(lo[$]=ut,d=!0)}}}let y=null,E=9;if(ln==="in")for(let b of Ts.values()){let D=Math.hypot(K.x-b.x,K.z-b.z);D<E&&(b.rider||b.l===K.l)&&(E=D,y=b)}Ml!==y&&(Ml=y,y&&co(y),gn=3),Or.visible=!!y,y&&(Or.position.set(y.x,y.y,y.z),Xh.visible=y.state==="moving");let C=!!(y&&y.rider&&y.state==="moving");if(C!==Br&&(Br=C,C?N.layers.set(1):N.layers.set(0),gn=3),re.forEach(([b],D)=>{let Y=ln==="in"?!ws.has(b)&&Math.abs(b-K.l)<2:!ws.has(b)&&(oi==null||b<=oi);Y!==re[D].vis&&(re[D].vis=Y,d=!0)}),d){let b=new _n;re.forEach(([D,Y,$,st,ut],At)=>{for(let ft of[0,1]){let mt=(ft?1:-1)*(.375+lo[At]*.7);re[At].vis?b.makeScale(.745,2.11,.035).setPosition(Y+mt,$+1.055,st-ft*.001-ut*.02*lo[At]):b.makeScale(0,0,0),fa.setMatrixAt(At*2+ft,b)}}),fa.instanceMatrix.needsUpdate=!0,gn=Math.max(gn,1)}let j=null;if(ln==="in"&&!dn)for(let b of Ts.values()){let D=ho(b),Y=Math.hypot(K.x-b.x,K.z-b.z);if(D||Y<2.7&&b.ls.includes(K.l)){j={k:"lift",name:"Lift",id:b.id,inside:D,at:K.l,car:b.l,show:b.show==null?b.l:b.show,state:b.state,go:b.go,to:b.ls.filter($=>!ws.has($))};break}}let W=j?[j.id,j.inside,j.at,j.show,j.state,j.go].join():"";W!==qh&&(qh=W,i.onHop&&i.onHop(j))}function Of(){for(let l of Ts.values())l.rider&&(l.rider=!1,l.y=g[l.l],l.go=null,l.show=null,l.state="idle",l.open=0);Br=!1,N.layers.set(0)}let m0=(l,_,d)=>{let y=null;for(let E=0;E<re.length;E++){let C=re[E];C[0]===l&&lo[E]<.75&&Math.abs(C[1]-_)<3&&Math.abs(C[3]-d)<3&&(y=y||[]).push(C[6])}return y},ks=null,an=null,Zh=(()=>{let l=document.createElement("canvas");l.width=64,l.height=64;let _=l.getContext("2d");_.fillStyle="#1f6fe0",_.fillRect(0,0,64,64),_.fillStyle="#fff",_.beginPath(),_.moveTo(14,18),_.lineTo(34,32),_.lineTo(14,46),_.lineTo(24,46),_.lineTo(44,32),_.lineTo(24,18),_.closePath(),_.fill();let d=new zi(l);return d.wrapS=Zr,d.colorSpace=si,d.anisotropy=4,d})();function g0(l){if(ks&&(B.remove(ks),ks.traverse(C=>C.geometry&&C.geometry.dispose()),ks=null),gn=3,!l)return;ks=new Xn;let _=new pi({map:Zh,toneMapped:!1,transparent:!0,opacity:.93,side:Ai,depthWrite:!1}),d=.24,y=0,E=(C,j,W=qe(0,1,0))=>{let b=new Be;for(let Y=1;Y<C.length;Y++){let $=C[Y-1],st=C[Y],ut=st[0]-$[0],At=st[2]-$[2],ft=Math.hypot(ut,At,st[1]-$[1]);if(ft<.02)continue;let mt=Math.hypot(ut,At)||1,lt=-At/mt*d,Wt=ut/mt*d,Ce=Y<C.length-1?.12:0,T=Y>1?.12:0,ee=ut/ft,Zt=(st[1]-$[1])/ft,Me=At/ft,xe=[$[0]-ee*T,$[1]-Zt*T,$[2]-Me*T],Ne=[st[0]+ee*Ce,st[1]+Zt*Ce,st[2]+Me*Ce],ie=y/.8,xn=(y+ft)/.8;b.quad([xe[0]-lt,xe[1],xe[2]-Wt],[Ne[0]-lt,Ne[1],Ne[2]-Wt],[Ne[0]+lt,Ne[1],Ne[2]+Wt],[xe[0]+lt,xe[1],xe[2]+Wt],[0,1,0],We,[[ie,1],[xn,1],[xn,0],[ie,0]]),y+=ft}let D=b.mesh(_,!1,!1);D&&(D.renderOrder=5,D.lv=j,ks.add(D))};for(let C of l.legs)if(C.k==="walk"){let j=g[C.l]+.11,W=[];for(let b=0;b<C.pts.length;b+=2)W.push([c(C.pts[b]),j,u(C.pts[b+1])]);E(W,[C.l])}else if(C.k==="esc"){let j=g[C.from]+.2,W=g[C.to]+.2,b=[c(C.a[0]),u(C.a[1])],D=[c(C.b[0]),u(C.b[1])],Y=Math.hypot(D[0]-b[0],D[1]-b[1])||1,$=ft=>[b[0]+(D[0]-b[0])*ft,b[1]+(D[1]-b[1])*ft],st=1/Y,ut=$(st),At=$(1-st);E([[b[0],j,b[1]],[ut[0],j,ut[1]],[At[0],W,At[1]],[D[0],W,D[1]]],[C.from,C.to])}else{let j=new ri(new Js(.16,.16,Math.abs(g[C.to]-g[C.from]),12),new pi({color:"#1f6fe0",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1})),W=zt.find(b=>Math.hypot(b.x-c(C.a[0]),b.z-u(C.a[1]))<1)||{cx:c(C.a[0]),cz:u(C.a[1])};j.position.set(W.cx,(g[C.to]+g[C.from])/2,W.cz),j.lv=[C.from,C.to],ks.add(j)}B.add(ks)}function Bf(l){if(!ks)return;Zh.offset.x=(Zh.offset.x-l*1.1)%1;let _=ln==="in";for(let d of ks.children)d.visible=d.lv.some(y=>!ws.has(y)&&(_?Math.abs(y-K.l)<2:oi==null||y===oi)),d.material.depthTest=_;gn=Math.max(gn,1)}function zf(l){if(dn)return null;let _=an.legs[an.i];if(!_)return an=null,i.onGuide&&i.onGuide(!1),null;if(_.k==="walk"){if(K.l!==_.l)return an=null,i.onGuide&&i.onGuide(!1),null;let b=[c(_.pts[an.j*2]),u(_.pts[an.j*2+1])],D=b[0]-K.x,Y=b[1]-K.z,$=Math.hypot(D,Y),st=an.j>=_.pts.length/2-1;if($<(st?.3:.55))return st?(an.i++,an.j=0):an.j++,an.stuck=0,[0,0,1];let ut=an.i*1e4+an.j;if(an.best=Math.min(an.last!==ut?1e9:an.best,$),an.last!==ut&&(an.last=ut,an.stuck=0),($>an.best+.01||Math.hypot(On[0],On[1])<.3)&&(an.stuck+=l),an.stuck>9)return an=null,i.onGuide&&i.onGuide(!1,!0),null;let At=st?Math.min(2.6,$*3+.5):2.6;return[D/$*At,Y/$*At]}if(_.k==="esc"||_.k==="stairs"){let b=Ee.find(D=>{let Y=_.to>_.from?D.lo:D.hi;return D.f===Math.min(_.from,_.to)&&D.t===Math.max(_.from,_.to)&&Math.hypot(Y[0]-c(_.a[0]),Y[1]-u(_.a[1]))<1});return b?(an.i++,an.j=0,b.way=_.to>_.from?1:-1,dn={e:b,way:b.way,s:b.way>0?.02:b.run+1.98,v:0},null):$h(_)}let d=b=>zt.find(D=>D.l===b&&Math.hypot(D.x-c(b===_.from?_.a[0]:_.b[0]),D.z-u(b===_.from?_.a[1]:_.b[1]))<1.3),y=d(_.from),E=y&&Ts.get(y.id);if(!E)return $h(_);let C=(b,D,Y)=>{let $=b-K.x,st=D-K.z,ut=Math.hypot($,st),At=Math.min(1.7,ut*3+.3);return ut<Y?null:[$/ut*At,st/ut*At]};if(an.w=(an.w||0)+l,an.w>60)return an.w=0,$h(_);if(K.l===_.from&&!E.rider&&E.l!==_.to||E.rider){if(E.rider||E.state==="moving"&&E.go!==_.from)return[0,0];if(!ho(E)||E.l!==_.from){if(E.l!==_.from){if(E.state!=="moving"&&E.go==null){let D=E.ls.indexOf(_.from),Y=E.ls[D?D-1:1];E.l=Y,E.y=g[Y],E.open=0,E.state="idle",zr(E.id,_.from)}return[0,0]}return E.open<.95?((E.state==="idle"||E.state==="closing")&&zr(E.id,_.from),[0,0]):C(E.x,E.z,.08)||[0,0]}let b=C(E.x,E.z,.12);return b||(E.go==null&&zr(E.id,_.to),[0,0])}if(E.open<.95)return(E.state==="idle"||E.state==="closing")&&zr(E.id,_.to),[0,0];let j=d(_.to),W=C(j?j.x:E.x,j?j.z:E.z,.35);return W||(an.i++,an.j=0,an.w=0,null)}function $h(l){return an.i++,an.j=0,[K.x,K.z]=[c(l.b[0]),u(l.b[1])],K.l=l.to,K.y=g[l.to],dn=null,i.onLevel(K.l),ns(),null}let x0=n?je[0][0][0]:null,Sl=(l,_)=>n&&Math.hypot(l,_)<330&&!qi(x0,f(l),m(_)),kr=(l,_,d)=>fe(l,f(_),m(d))||l===0&&Sl(_,d),uo=(l,_,d,y,E,C=.28)=>{let j=y-_,W=E-d,b=Math.hypot(j,W)||1,D=y+j/b*C,Y=E+W/b*C;for(let $ of Vf(l,_,d)[0]){let st=$[2]-$[0],ut=$[3]-$[1],At=D-_,ft=Y-d,mt=At*ut-ft*st;if(Math.abs(mt)<1e-9)continue;let lt=(($[0]-_)*ut-($[1]-d)*st)/mt,Wt=(($[0]-_)*ft-($[1]-d)*At)/mt;if(lt>=0&&lt<=1&&Wt>=-.01&&Wt<=1.01)return!0}return!1},vr=.27,da=4,kf=t.levels.map(()=>null),Gf=(l,_)=>(l+500)*1e3+_+500;function Vf(l,_,d){let y=_0(l,_,d),E=m0(l,_,d),C=yl(l,_,d);return E||C?[E?y[0].concat(E):y[0],C?y[1].concat(C):y[1]]:y}function _0(l,_,d){let y=kf[l];if(!y){y=kf[l]=new Map;let E=(C,j,W,b,D,Y)=>{for(let $=Math.floor((Math.min(C,W)-Y)/da);$<=Math.floor((Math.max(C,W)+Y)/da);$++)for(let st=Math.floor((Math.min(j,b)-Y)/da);st<=Math.floor((Math.max(j,b)+Y)/da);st++){let ut=Gf($,st),At=y.get(ut);At||y.set(ut,At=[[],[]]),At[D.length===4?0:1].push(D)}};for(let C of l===0?Ve[0].concat(If):Ve[l])E(C[0],C[1],C[2],C[3],C,.5);for(let C of Ft[l])E(C[0],C[1],C[0],C[1],C,C[2]+.5)}return y.get(Gf(Math.floor(_/da),Math.floor(d/da)))||[[],[]]}function Gr(l,_,d){let y=0;for(let E=0;E<4;E++){let[C,j]=Vf(l,_,d),W=!1;for(let b of C){let D=b[2]-b[0],Y=b[3]-b[1],$=hi(((_-b[0])*D+(d-b[1])*Y)/(D*D+Y*Y||1),0,1),st=_-b[0]-D*$,ut=d-b[1]-Y*$,At=Math.hypot(st,ut);At<vr&&At>1e-6&&(_+=st/At*(vr-At),d+=ut/At*(vr-At),y=Math.max(y,vr-At),W=!0)}for(let b of j){let D=_-b[0],Y=d-b[1],$=Math.hypot(D,Y)||1e-6;$<b[2]+vr&&(_+=D/$*(b[2]+vr-$),d+=Y/$*(b[2]+vr-$),y=Math.max(y,b[2]+vr-$),W=!0)}if(!W)break}return[_,d,y]}function Jh(l,_,d){for(let y=0;y<60;y+=.5)for(let E=0;E<(y?16:1);E++){let C=E*Math.PI/8,j=_+Math.cos(C)*y,W=d+Math.sin(C)*y;if(kr(l,j,W)&&!de(l,j,W,.1)&&Gr(l,j,W)[2]<.02&&(y>12||mn(j,W,1.5).filter(b=>kr(l,b[0],b[1])&&!uo(l,j,W,b[0],b[1])&&Gr(l,b[0],b[1])[2]<.1).length>3))return[j,W]}return[_,d]}let Gs=[0,0],As=new Set,On=[0,0],Yi=[0,0],wl=0,pa=0,Qn=null,Tl=0,Al=!1,Ni=null,Vr=0,Hf=1;try{matchMedia("(prefers-reduced-motion: reduce)").matches&&(Hf=0)}catch{}let sr=new ri(new $o(.28,.42,28),new pi({color:"#12a07a",transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));sr.rotation.x=-Math.PI/2,sr.visible=!1,sr.renderOrder=6,B.add(sr);function Wf(l){if(!ps.size&&Math.abs(Yi[0])+Math.abs(Yi[1])>.002){K.yaw+=Yi[0]*l,K.pitch=hi(K.pitch+Yi[1]*l,-1.2,1.2);let T=Math.exp(-l*7);Yi[0]*=T,Yi[1]*=T,gn=2}Br&&(On[0]=On[1]=0,an&&zf(l));let _=an?zf(l):null,d=Gs[0],y=Gs[1];(As.has("a")||As.has("arrowleft"))&&(d-=1),(As.has("d")||As.has("arrowright"))&&(d+=1),(As.has("w")||As.has("arrowup"))&&(y-=1),(As.has("s")||As.has("arrowdown"))&&(y+=1);let E=Math.hypot(d,y);if(E>1&&(d/=E,y/=E,E=1),E<.1&&(d=y=E=0),dn){let T=dn.e,ee=T.run+2,Zt=Math.cos(K.yaw),Me=Math.sin(K.yaw),xe=E?(E<.92?.5+1.6*E:2.9)/(T.st?1.35:1.5):0,Ne=(d*Zt+y*Me)*xe,ie=(-d*Me+y*Zt)*xe,xn=Ne*T.dx+ie*T.dz,J=-Ne*T.dz+ie*T.dx;E&&an&&(an=null,i.onGuide&&i.onGuide(!1)),an&&(xn=dn.way*(T.st?1.5:.9)),Qn&&(xn=dn.way*1.3),dn.va=(dn.va||0)+(xn-(dn.va||0))*(1-Math.exp(-l*8)),dn.vl=(dn.vl||0)+(J-(dn.vl||0))*(1-Math.exp(-l*8));let V=dn.s>.6&&dn.s<ee-.6,pt=(dn.va+(T.st?0:dn.way*(T.belt?.9:.62)*(V?1:.8)))*l;dn.s+=pt,dn.v=hi(dn.v+dn.vl*l,-(T.w/2-.24),T.w/2-.24);let Rt=hi((dn.s-1)/T.run,0,1);if(K.x=T.lo[0]+T.dx*dn.s-T.dz*dn.v,K.z=T.lo[1]+T.dz*dn.s+T.dx*dn.v,K.y=g[T.f]+T.rise*(T.st?hi((dn.s-1)/T.run+.02,0,1):Rt),pa+=Math.abs(dn.va)*l*2.1,On[0]=T.dx*dn.va,On[1]=T.dz*dn.va,Math.abs(dn.va)>.1&&(Vr+=Math.atan2(Math.sin(Math.atan2(-On[0],-On[1])-Vr),Math.cos(Math.atan2(-On[0],-On[1])-Vr))*(1-Math.exp(-l*8))),an){let h=Math.atan2(-T.dx*dn.way,-T.dz*dn.way)-K.yaw;h=Math.atan2(Math.sin(h),Math.cos(h)),K.yaw+=h*(1-Math.exp(-l*3))}let Nt=dn.s>ee/2?T.t:T.f;if(Nt!==K.l&&(K.l=Nt,i.onLevel(Nt),ns()),dn.s<=0||dn.s>=ee){let h=dn.s>=ee,p=h?T.t:T.f;K.l!==p&&(K.l=p,i.onLevel(p)),K.y=g[p];let L=h?1:-1;On[0]=T.dx*L*1.2,On[1]=T.dz*L*1.2,K.x+=T.dx*L*.12,K.z+=T.dz*L*.12,[K.x,K.z]=Gr(p,K.x,K.z),dn=null,T.way=1,wl=0,ns()}El(),yr=performance.now(),gn=2;return}if(Br){gn=2;return}if(Ni){let T=1-Math.exp(-l*2.2),ee=Ni[0]-K.x,Zt=Ni[1]-K.z,Me=Math.hypot(ee,Zt);if(Me>.03&&(K.x+=ee*T,K.z+=Zt*T,pa+=Me*T*2.1,Vr=Math.atan2(-ee,-Zt),gn=2),Ni[2]!=null){let xe=Ni[2]-K.yaw;xe=Math.atan2(Math.sin(xe),Math.cos(xe)),Math.abs(xe)>.004&&(K.yaw+=xe*T,gn=2)}K.y+=((Sl(K.x,K.z)?0:g[K.l])-K.y)*T}E&&(Qn=null,an&&(an=null,i.onGuide&&i.onGuide(!1)),Ni&&(Ni=null,i.onSteer()));let C=E?(E<.92?.5+2.7*E*E:4.9)/E:0,j=Math.cos(K.yaw),W=Math.sin(K.yaw),b=(d*j+y*W)*C,D=(-d*W+y*j)*C;if(Qn){let T=Qn[0]-K.x,ee=Qn[1]-K.z,Zt=Math.hypot(T,ee);if(Zt<.25)Qn=null;else{let Me=Math.min(3.2,Zt*2.5+.4);b=T/Zt*Me,D=ee/Zt*Me}}if(_&&an&&!E){if(_.length<3){if(b=_[0],D=_[1],Math.abs(b)+Math.abs(D)>.05){let T=Math.atan2(-b,-D)-K.yaw;T=Math.atan2(Math.sin(T),Math.cos(T)),K.yaw+=T*(1-Math.exp(-l*3)),K.pitch+=(-.06-K.pitch)*(1-Math.exp(-l*2))}}else b=On[0],D=On[1];gn=2}let Y=1-Math.exp(-l*(E||Qn||_?9:13));On[0]+=(b-On[0])*Y,On[1]+=(D-On[1])*Y;let $=Math.hypot(On[0],On[1]);if($<.03&&(On[0]=On[1]=0,!E&&!Qn&&!_)){sr.visible=!1;return}yr=performance.now();let st=Math.max(1,Math.ceil($*l/.12)),ut=K.x,At=K.z,ft=(T,ee)=>kr(K.l,T,ee);for(let T=0;T<st;T++){let ee=On[0]*l/st,Zt=On[1]*l/st,Me=!1;for(let[xe,Ne]of[[ee,Zt],[ee,0],[0,Zt]]){if(Math.abs(xe)+Math.abs(Ne)<1e-7)continue;let[ie,xn]=Gr(K.l,K.x+xe,K.z+Ne);if(ft(ie,xn)&&Math.hypot(ie-K.x,xn-K.z)<.6&&!uo(K.l,K.x,K.z,ie,xn,0)){K.x=ie,K.z=xn,Me=!0;break}}if(!Me)break}let mt=Math.hypot(K.x-ut,K.z-At);if(l>0&&mt<$*l*.5){let T=Math.max(.25,mt/($*l||1));On[0]*=T,On[1]*=T}Qn&&mt<.15*$*l?(Tl+=l,Tl>.5&&(Qn=null)):Tl=0,pa+=mt*2.1;let lt=K.l===0&&Sl(K.x,K.z)?-.05:g[K.l];if(K.y+=(lt-K.y)*(1-Math.exp(-l*10)),mt>1e-4){let T=Math.atan2(-On[0],-On[1])-Vr;T=Math.atan2(Math.sin(T),Math.cos(T)),Vr+=T*(1-Math.exp(-l*10)),El()}sr.visible=!!Qn,Qn&&sr.position.set(Qn[0],g[K.l]+.07,Qn[1]),gn=2;let Wt=K.x-ut,Ce=K.z-At;if($=mt,!an)for(let T of Ee){if(ws.has(T.f)||ws.has(T.t))continue;let ee=K.l===T.f,Zt=K.l===T.t;if(!ee&&!Zt)continue;let Me=ee?T.lo:T.hi,xe=Math.hypot(Me[0]-K.x,Me[1]-K.z),Ne=(ee?1:-1)*(Wt*T.dx+Ce*T.dz)/($||1),ie=-(K.x-T.lo[0])*T.dz+(K.z-T.lo[1])*T.dx,xn=(K.x-T.lo[0])*T.dx+(K.z-T.lo[1])*T.dz;if(xe<1.1&&Math.abs(ie)<T.w/2+.12&&Ne>.4&&xn>.02&&xn<T.run+1.98){let J=!!Qn;if(sr.visible=!1,T.way=ee?1:-1,dn={e:T,way:T.way,s:xn,v:ie},Qn=J?Qn:null,Qn){let V=(Qn[0]-T.lo[0])*T.dx+(Qn[1]-T.lo[1])*T.dz;ee?V<1:V>T.run+1,Qn=null}break}}}function El(){let l=Date.now();l-wl>350&&(wl=l,i.onMove(K.l,f(K.x),m(K.z)))}let ps=new Map,Rl=0,ma=null,Xf=0,bi=document.createElement("div");bi.style.cssText="position:fixed;right:22px;width:112px;height:112px;border-radius:50%;background:#ffffff40;border:2px solid #ffffffb0;touch-action:none;z-index:2;display:none",bi.innerHTML='<i style="position:absolute;left:32px;top:32px;width:44px;height:44px;border-radius:50%;background:#fffffff0;box-shadow:0 1px 6px #0005"></i>',bi.setAttribute("aria-label","Walk"),e.parentNode.insertBefore(bi,e.nextSibling);let qf=l=>{let _=bi.getBoundingClientRect(),d=(l.clientX-_.left-56)/40,y=(l.clientY-_.top-56)/40,E=Math.hypot(d,y);E>1&&(d/=E,y/=E),Gs[0]=d,Gs[1]=y,bi.firstChild.style.transform=`translate(${d*34}px,${y*34}px)`};bi.onpointerdown=l=>{try{bi.setPointerCapture(l.pointerId)}catch{}bi.on=1,qf(l)},bi.onpointermove=l=>bi.on&&qf(l),bi.onpointerup=bi.onpointercancel=()=>{bi.on=0,Gs[0]=Gs[1]=0,bi.firstChild.style.transform=""};let Cl=l=>{if(ln!=="in"||/INPUT/.test(l.target.tagName))return;let _=l.key.toLowerCase();/^(w|a|s|d|arrow(up|down|left|right))$/.test(_)&&(l.type==="keydown"?As.add(_):As.delete(_),l.preventDefault())};addEventListener("keydown",Cl),addEventListener("keyup",Cl);let Yf=(l,_,d)=>{let y=new oe(l/Nr*2-1,1-_/zs*2),E=new ea;return E.setFromCamera(y,N),E.ray.intersectPlane(new rs(qe(0,1,0),-d),qe(0,0,0))};e.onpointerdown=l=>{try{e.setPointerCapture(l.pointerId)}catch{}if(ps.set(l.pointerId,[l.clientX,l.clientY]),ps.size===1)Rl=0,Xf=Date.now();else{Rl=99;let[_,d]=[...ps.values()];ma=[Math.hypot(_[0]-d[0],_[1]-d[1]),Math.atan2(d[1]-_[1],d[0]-_[0])]}},e.onpointermove=l=>{yr=performance.now();let _=ps.get(l.pointerId);if(!_)return;let d=l.clientX-_[0],y=l.clientY-_[1];if(_[0]=l.clientX,_[1]=l.clientY,Rl+=Math.abs(d)+Math.abs(y),gn=2,ln==="in"){if(ps.size===1){let E=performance.now(),C=Math.max(8,E-(Yi.t||0))/1e3;Yi.t=E;let j=d*.0046,W=y*.004;K.yaw+=j,K.pitch=hi(K.pitch+W,-1.2,1.2),Yi[0]=Yi[0]*.6+hi(j/C,-5,5)*.4,Yi[1]=Yi[1]*.6+hi(W/C,-4,4)*.4,Ni&&(Ni[2]=null)}return}if(ps.size===1&&!(l.buttons&2))Jn.yaw-=d*.0075,Jn.pitch+=y*.006;else{let E=Jn.d/zs*.85/Math.max(1,ps.size),C=Math.cos(Vn.yaw),j=Math.sin(Vn.yaw);if(Jn.x-=(d*C+y*j)*E,Jn.z-=(-d*j+y*C)*E,ps.size===2&&ma){let[W,b]=[...ps.values()],D=Math.hypot(W[0]-b[0],W[1]-b[1]),Y=Math.atan2(b[1]-W[1],b[0]-W[0]);Jn.d*=ma[0]/Math.max(20,D);let $=Y-ma[1];$>Math.PI&&($-=Math.PI*2),$<-Math.PI&&($+=Math.PI*2),Jn.yaw+=$,ma=[D,Y]}}oo()},e.onpointerup=e.onpointercancel=l=>{if(!ps.delete(l.pointerId)||(ma=null,performance.now()-(Yi.t||0)>60&&(Yi[0]=Yi[1]=0),l.type==="pointercancel"||Rl>9||ps.size||Date.now()-Xf>600))return;let _=e.getBoundingClientRect();v0(l.clientX-_.left,l.clientY-_.top)},e.oncontextmenu=l=>l.preventDefault(),e.onwheel=l=>{l.preventDefault(),ln==="out"&&(Jn.d*=Math.exp(l.deltaY*.0012),oo(),gn=2)};function v0(l,_){let d=null,y=34;for(let[Y,$]of ua)if($.s.visible){let st=$.s.position.clone().add(qe(0,$.s.scale.y*.28,0)).project(N);if(st.z>1)continue;let ut=Math.hypot((st.x+1)/2*Nr-l,(1-st.y)/2*zs-_);ut<y&&(y=ut,d=Y)}if(d)return i.onPerson(d);if(ln==="in"&&!dn&&!Br){let Y=new ea;Y.setFromCamera(new oe(l/Nr*2-1,1-_/zs*2),N);for(let st of Ts.values())if(st.ls.includes(K.l)&&!ho(st)&&Math.hypot(st.x-K.x,st.z-K.z)<6&&(st.l!==K.l||st.open<.1)){let ut=new os(qe(st.x-1.2,g[K.l],st.z-1.2),qe(st.x+1.2,g[K.l]+2.4,st.z+1.2));if(Y.ray.intersectsBox(ut)){zr(st.id,K.l),yr=performance.now();return}}let $=Yf(l,_,g[K.l]);if($&&Math.hypot($.x-K.x,$.z-K.z)<22&&kr(K.l,$.x,$.z)&&N.getWorldDirection(qe(0,0,0)).dot($.clone().sub(N.position))>0){let[st,ut]=Gr(K.l,$.x,$.z);if(!uo(K.l,K.x,K.z,st,ut,0)){Ni&&(Ni=null,i.onSteer()),Qn=[st,ut],Tl=0,yr=performance.now();return}}}if(ln==="out"&&oi!=null){let Y=Yf(l,_,g[oi]);if(!Y)return;let $=f(Y.x),st=m(Y.z),ut=Lt(oi,$,st);return $<0||st<0||$>1e3||st>r?void 0:i.onTap(oi,$,st,ut?ut.r:null,!0)}let E=new ea;E.setFromCamera(new oe(l/Nr*2-1,1-_/zs*2),N);let C=[];Ie.forEach((Y,$)=>{Y.visible&&Y.traverseVisible(st=>{st.isMesh&&!st.isInstancedMesh&&(st.lvl=$,C.push(st))})});let j=E.intersectObjects(C,!1)[0];if(!j)return;let W=j.object.lvl,b=j.point.clone().addScaledVector(E.ray.direction,.4),D=Lt(W,f(b.x),m(b.z));i.onTap(W,f(b.x),m(b.z),D?D.r:null,!1)}let yr=0,Pl=0,Kh=0,Zf=0,Il=0,Ll=0,$f=!1,y0=()=>ln==="in"||Vn.d<75;function jh(){if(ln==="in"&&(bi.style.display="block"),c0(),Uf(),Fr.visible=!!Ur&&(ln==="in"||oi==null||Ur[0]<=oi),Fr.visible){let l=qe(c(Ur[1]),g[Ur[0]]+(ln==="in"?2.6:3),u(Ur[2])),_=Math.max(1,N.position.distanceTo(l)*.035);Fr.position.copy(l),Fr.scale.setScalar(_)}v.render(B,N)}function Jf(l){if(Df||(requestAnimationFrame(Jf),$f))return;let _=Math.min(.1,(l-Zf)/1e3||0);if(Zf=l,!document.hidden){for(let d in Jn){let y=Jn[d]-Vn[d];Math.abs(y)>8e-4&&(Vn[d]+=y*Math.min(1,_*11),gn=Math.max(gn,1))}if(ln==="in"&&Wf(_),ds&&ds.tick(_),zn&&zn.tick(_),fs.length&&ln==="in"&&K.l>3){for(let d of fs)d.rotation.y+=_*1.5;gn=Math.max(gn,1)}Ff(_),Bf(_),Oi&&l-yr<25e3&&(ln==="in"?K.l<3||!0:Vn.d<420)&&(Pl+=_,Pl>.03&&(Oi(Math.min(.1,Pl)),Pl=0,gn=Math.max(gn,1))),Uf(),y0()&&Ee.some(d=>d.g.visible)&&(Kh+=_,Di(Kh),gn=Math.max(gn,1)),gn>0&&(gn--,jh(),Ll++,Ll>20&&(Il=Il*.95+_*.05,Il>.045&&O>1&&Ll>60&&(O=Math.max(1,O-.5),v.setPixelRatio(O),v.setSize(Nr,zs,!0),Ll=0,Il=0)))}}function M0(l){l0=l,G.intensity=l?.9:2.9,G.color.set(l?"#9db8ff":"#fff1d8"),ot.intensity=l?1.25:2.05,ot.color.set(l?"#5b76b5":"#dcecff"),ot.groundColor.set(l?"#5a4a35":"#c9c0ae"),U.uniforms.a.value.set(l?"#050a1a":"#3f86cf"),U.uniforms.b.value.set(l?"#1d2b4a":"#dcebf3"),B.fog.color.set(l?"#1d2b4a":"#dcebf3"),bt.wk.value=l?1.5:.5,U.uniforms.cl.value=l?.12:1,xt.glass.emissive.set(l?"#c08a3a":"#000"),xt.sky2&&xt.sky2.color.set(l?"#1b2740":"#fff"),Lf.color.set(l?"#ffe2a0":"#f3f0e4"),gn=3}let Qh={resize:h0,setNight:M0,render:jh,people:()=>{gn=2},steps:Di,hold:l=>{$f=l},cam:()=>({...Vn,mode:ln,lv:oi,eye:{...K},ride:!!dn}),info:()=>v.info.render,heavy(){let l=[];return B.traverse(_=>{if(_.isMesh){let d=_.geometry,y=(d.index?d.index.count:d.attributes.position.count)/3*(_.isInstancedMesh?_.count:1);l.push([Math.round(y/1e3),_.count||0,_.parent.type+Ie.indexOf(_.parent),_.material.color&&_.material.color.getHexString()])}}),l.sort((_,d)=>d[0]-_[0]).slice(0,22)},drive:l=>Oi&&Oi(l),snap(){Object.assign(Vn,Jn)},view(l){Al=l,gn=3},get third(){return Al},clear:(l,_,d)=>Gr(l,c(_),u(d)),drv:()=>zn,solids:()=>({sol:Pt,obs:Ft,walls:Ve,TR:fi,LIFTS:yn,PAVS:Qt,ESC:Ee}),glide(l,_,d,y){ln==="in"&&(l!==K.l&&(K.l=l,K.y=g[l],ns()),Ni=[c(_),u(d),y],Qn=null,dn=null,Math.hypot(Ni[0]-K.x,Ni[1]-K.z)>25&&(K.x=Ni[0],K.z=Ni[1]),yr=performance.now(),gn=2)},face(l,_){K.yaw=l,K.pitch=_||0,gn=2},orbit(l){Object.assign(Jn,l),oo(),gn=2},push(l,_){Gs[0]=l,Gs[1]=_},tick:Wf,route:g0,lift:zr,get crowd(){return!!ds&&ds.on},set crowd(l){ds&&(ds.on=l,ds.tick(0))},crowdTick:l=>{ds&&ds.tick(l),Ff(l,!0),Bf(l),zn&&zn.tick(l)},guide(l){if(!l){an=null;return}let _=l.legs[0];Qh.enter(_.l!=null?_.l:_.from,..._.pts||_.a),K.x=c((_.pts||_.a)[0]),K.z=u((_.pts||_.a)[1]),_.pts&&_.pts.length>2&&(K.yaw=Math.atan2(-(_.pts[2]-_.pts[0]),-(_.pts[3]-_.pts[1]))),an={legs:l.legs,i:0,j:0,stuck:0},i.onGuide&&i.onGuide(!0)},get guiding(){return!!an},where:()=>[f(K.x),m(K.z),K.l],nav(l){let _=Math.ceil(1e3/l),d=Math.ceil(r/l),y=[];for(let D=0;D<x;D++){let Y=new Uint8Array(_*d);for(let ut=0;ut<Y.length;ut++){let At=(ut%_+.5)*l,ft=((ut/_|0)+.5)*l;Y[ut]=fe(D,At,ft)?1:0}let $=.3,st=(ut,At,ft,mt,lt)=>{for(let Wt=Math.max(0,Math.floor(m(At)/l));Wt<=Math.min(d-1,m(mt)/l);Wt++)for(let Ce=Math.max(0,Math.floor(f(ut)/l));Ce<=Math.min(_-1,f(ft)/l);Ce++)lt(c((Ce+.5)*l),u((Wt+.5)*l))<$&&(Y[Wt*_+Ce]=0)};for(let ut of Ve[D].concat(re.filter(At=>At[0]===D).map(At=>At[6])))st(Math.min(ut[0],ut[2])-$,Math.min(ut[1],ut[3])-$,Math.max(ut[0],ut[2])+$,Math.max(ut[1],ut[3])+$,(At,ft)=>Mt(At,ft,ut));for(let ut of Ft[D])st(ut[0]-ut[2]-$,ut[1]-ut[2]-$,ut[0]+ut[2]+$,ut[1]+ut[2]+$,(At,ft)=>Math.hypot(At-ut[0],ft-ut[1])-ut[2]);for(let ut of Ee)(D===ut.f||D===ut.t)&&st(ut.x-ut.run/2-1,ut.z-ut.run/2-1,ut.x+ut.run/2+1,ut.z+ut.run/2+1,(At,ft)=>{let mt=Math.abs((At-ut.x)*ut.dx+(ft-ut.z)*ut.dz)-ut.run/2-.3,lt=Math.abs(-(At-ut.x)*ut.dz+(ft-ut.z)*ut.dx)-ut.w/2-.15;return mt<0&&lt<0?0:9});y.push(Y)}let E=[],C=[],j=(D,Y,$,st)=>E.push([D,Math.round(f(Y)*10)/10,Math.round(m($)*10)/10,st]);Ee.forEach(D=>{let Y=C.push(D.st?["stairs",D.hedge?"Garden steps":"Tree house steps",Math.round(Math.hypot(D.run,D.rise)/.65/(D.t-D.f))]:["esc",D.belt?"Travelator":"Escalator",Math.round((Math.hypot(D.run,D.rise)+1.5)/(D.belt?.9:.62))])-1;j(D.f,D.lo[0],D.lo[1],Y),j(D.t,D.hi[0],D.hi[1],Y)});let W=new Map;zt.forEach(D=>{W.has(D.id)||W.set(D.id,C.push([D.k,D.name,D.k==="lift"?0:14])-1),j(D.l,D.x,D.z,W.get(D.id))});let b=Pe.map((D,Y)=>D.map($=>{if($.pav){let lt=Qt.find(Ce=>Math.hypot(Ce.u-$.x,Ce.v-$.y)<14),Wt=lt&&lt.gate[Y];return Y>2?Wt?[f(Wt.x),m(Wt.z)]:0:[$.x,$.y]}if(!($.door>=0))return 0;let st=$.p,ut=st.length/2,At=$.door*2,ft=($.door+1)%ut*2,mt=Math.hypot(st[ft]-st[At],st[ft+1]-st[At+1])||1;return[(st[At]+st[ft])/2-(st[ft+1]-st[At+1])/mt*3.5,(st[At+1]+st[ft+1])/2+(st[ft]-st[At])/mt*3.5]}));return{c:l,w:_,h:d,lev:y,nodes:E,links:C,doors:b}},hide(l){ws.clear(),l.forEach(_=>ws.add(_)),ns()},level(l){oi=l,ln==="in"?l!=null&&l!==K.l&&(dn=null,Of(),an=null,Qn=null,On[0]=On[1]=0,[K.x,K.z]=Jh(l,K.x,K.z),K.l=l,K.y=g[l],El()):l!=null&&(Jn.y=g[l],Jn.pitch<.85&&(Jn.pitch=1),Jn.d=Math.min(Jn.d,dt*1.15/Math.min(1,N.aspect*1.15))),ns()},whole(){oi=null,ln==="in"&&Qh.leave(),Object.assign(Jn,Wh()),ns()},zoom(l){ln==="out"?(Jn.d/=l,oo()):N.fov/=l,gn=2},goTo(l,_,d){if(Ur=[l,_,d],ln==="in"){let[y,E]=Jh(l,c(_),u(d));K.x=y,K.z=E,K.l=l,K.y=g[l],dn=null,ns();return}oi=l,Object.assign(Jn,{x:c(_),y:g[l],z:u(d),d:34,pitch:.95}),oo(),ns()},mark(l){Ur=l,gn=2},enter(l,_,d){let y=Lt(l,_,d),E=c(_),C=u(d);if([E,C]=Jh(l,E,C),Object.assign(K,{x:E,z:C,l,y:g[l],pitch:-.02}),!(y&&y.door>=0)){let j=0;for(let W=0;W<16;W++){let b=W*Math.PI/8,D=0;for(;D<30&&kr(l,E-Math.sin(b)*D,C-Math.cos(b)*D)&&!uo(l,E,C,E-Math.sin(b)*D,C-Math.cos(b)*D);)D+=1.5;D>j&&(j=D,K.yaw=b)}}ln="in",Qn=Ni=null,On[0]=On[1]=0,bi.style.display="block",bi.style.top=zs-142+"px",dn=null,ns()},leave(){ln="out",Of(),dn=null,an=null,qh="",i.onHop&&i.onHop(null),sr.visible=!1,Ni=Qn=null,bi.style.display="none",As.clear(),Gs[0]=Gs[1]=0,Object.assign(Jn,{x:K.x,z:K.z,y:g[K.l],d:60,pitch:.9,yaw:K.yaw}),Object.assign(Vn,{x:K.x,z:K.z,y:g[K.l],d:12}),oi=K.l,ns()},get in(){return ln==="in"},get lvl(){return ln==="in"?K.l:oi},close(){Df=!0,removeEventListener("keydown",Cl),removeEventListener("keyup",Cl),bi.remove(),B.traverse(l=>{l.geometry&&l.geometry.dispose(),l.material&&[].concat(l.material).forEach(_=>{_.map&&_.map.dispose(),_.dispose()})}),Bt.dispose(),v.dispose(),v.forceContextLoss()}};return yr=performance.now(),ns(),requestAnimationFrame(Jf),Qh}return E0(Lv);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
