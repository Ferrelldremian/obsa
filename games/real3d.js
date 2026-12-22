var Real3D=(()=>{var zf=Object.defineProperty;var wm=Object.getOwnPropertyDescriptor;var Tm=Object.getOwnPropertyNames;var Am=Object.prototype.hasOwnProperty;var Em=(i,t)=>{for(var e in t)zf(i,e,{get:t[e],enumerable:!0})},Rm=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Tm(t))!Am.call(i,s)&&s!==e&&zf(i,s,{get:()=>t[s],enumerable:!(n=wm(t,s))||n.enumerable});return i};var Cm=i=>Rm(zf({},"__esModule",{value:!0}),i);var F2={};Em(F2,{open:()=>N2,openSoon:()=>U2,works:()=>D2});var Ep=0,Au=1,Rp=2;var Da=1,Cp=2,To=3,ra=0,fs=1,ki=2,Na=0,Ao=1,Eu=2,Ru=3,Cu=4,Pp=5;var Ua=100,Ip=101,Lp=102,Dp=103,Np=104,Up=200,Fp=201,Op=202,Bp=203,Pu=204,Iu=205,zp=206,kp=207,Gp=208,Vp=209,Hp=210,Wp=211,Xp=212,qp=213,Yp=214,kc=0,Gc=1,Vc=2,uo=3,Hc=4,Wc=5,Xc=6,qc=7,Sh=0,Zp=1,$p=2,Sr=0,Lu=1,Du=2,Nu=3,Nl=4,Uu=5,Fu=6,Ou=7;var Bu=300,kr=301,aa=302,Ul=303,Fl=304,wa=1e3,Es=1001,Yc=1002,zi=1003,wh=1004;var zu=1005;var hs=1006,Jp=1007;var Fa=1008;var Rs=1009,ku=1010,Gu=1011,Eo=1012,Th=1013,lr=1014,Fs=1015,cr=1016,Ah=1017,Eh=1018,Oa=1020,Vu=35902,Hu=35899,Wu=1021,Xu=1022,hr=1023,xr=1026,wr=1027,Rh=1028,Ch=1029,oa=1030,Ph=1031;var Ih=1033,Ol=33776,Bl=33777,zl=33778,kl=33779,Lh=35840,Dh=35841,Nh=35842,Uh=35843,Fh=36196,Oh=37492,Bh=37496,zh=37488,kh=37489,Gl=37490,Gh=37491,Vh=37808,Hh=37809,Wh=37810,Xh=37811,qh=37812,Yh=37813,Zh=37814,$h=37815,Jh=37816,Kh=37817,jh=37818,Qh=37819,tf=37820,ef=37821,nf=36492,sf=36494,rf=36495,af=36283,of=36284,Vl=36285,lf=36286;var il=2300,Zc=2301,Bc=2302,pu=2303,mu=2400,gu=2401,xu=2402;var Kp=3200;var Hl=0,jp=1,Gr="",di="srgb",sl="srgb-linear",rl="linear",pi="srgb";var zc=7680;var Qp=519,t0=512,e0=513,n0=514,qu=515,i0=516,s0=517,Yu=518,Zu=519,$u=35044,Ju=35048;var Ku="300 es",Hs=2e3,po=2001;function Pm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Im={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Im.Float16Array=Float16Array);function Lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function al(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function r0(){let i=al("canvas");return i.style.display="block",i}var Vd={},mo=null;function ol(...i){let t="THREE."+i.shift();mo?mo("log",t,...i):console.log(t,...i)}function a0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pn(...i){i=a0(i);let t="THREE."+i.shift();if(mo)mo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function vn(...i){i=a0(i);let t="THREE."+i.shift();if(mo)mo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gr(...i){let t=i.join(" ");t in Vd||(Vd[t]=!0,Pn(...i))}function o0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var l0={[kc]:kc,[Vc]:Xc,[Hc]:Hc,[uo]:Wc,[Gc]:Gc,[Xc]:Vc,[qc]:qc,[Wc]:uo},_r=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ps=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kf=Math.PI/180,$c=180/Math.PI;function la(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ps[i&255]+ps[i>>8&255]+ps[i>>16&255]+ps[i>>24&255]+"-"+ps[t&255]+ps[t>>8&255]+"-"+ps[t>>16&15|64]+ps[t>>24&255]+"-"+ps[e&63|128]+ps[e>>8&255]+"-"+ps[e>>16&255]+ps[e>>24&255]+ps[n&255]+ps[n>>8&255]+ps[n>>16&255]+ps[n>>24&255]).toLowerCase()}function Qn(i,t,e){return Math.max(t,Math.min(e,i))}function Dm(i,t){return(i%t+t)%t}function Gf(i,t,e){return(1-e)*i+e*t}function cf(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function c0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function h0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ce=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qn(this.x,t.x,e.x),this.y=Qn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qn(this.x,t,e),this.y=Qn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ji=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,c){let h=n[s+0],f=n[s+1],d=n[s+2],x=n[s+3],g=r[a+0],M=r[a+1],y=r[a+2],D=r[a+3];if(x!==D||h!==g||f!==M||d!==y){let b=h*g+f*M+d*y+x*D;b<0&&(g=-g,M=-M,y=-y,D=-D,b=-b);let S=1-c;if(b<.9995){let N=Math.acos(b),k=Math.sin(N);S=Math.sin(S*N)/k,c=Math.sin(c*N)/k,h=h*S+g*c,f=f*S+M*c,d=d*S+y*c,x=x*S+D*c}else{h=h*S+g*c,f=f*S+M*c,d=d*S+y*c,x=x*S+D*c;let N=1/Math.sqrt(h*h+f*f+d*d+x*x);h*=N,f*=N,d*=N,x*=N}}t[e]=h,t[e+1]=f,t[e+2]=d,t[e+3]=x}static multiplyQuaternionsFlat(t,e,n,s,r,a){let c=n[s],h=n[s+1],f=n[s+2],d=n[s+3],x=r[a],g=r[a+1],M=r[a+2],y=r[a+3];return t[e]=c*y+d*x+h*M-f*g,t[e+1]=h*y+d*g+f*x-c*M,t[e+2]=f*y+d*M+c*g-h*x,t[e+3]=d*y-c*x-h*g-f*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,c=Math.cos,h=Math.sin,f=c(n/2),d=c(s/2),x=c(r/2),g=h(n/2),M=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=g*d*x+f*M*y,this._y=f*M*x-g*d*y,this._z=f*d*y+g*M*x,this._w=f*d*x-g*M*y;break;case"YXZ":this._x=g*d*x+f*M*y,this._y=f*M*x-g*d*y,this._z=f*d*y-g*M*x,this._w=f*d*x+g*M*y;break;case"ZXY":this._x=g*d*x-f*M*y,this._y=f*M*x+g*d*y,this._z=f*d*y+g*M*x,this._w=f*d*x-g*M*y;break;case"ZYX":this._x=g*d*x-f*M*y,this._y=f*M*x+g*d*y,this._z=f*d*y-g*M*x,this._w=f*d*x+g*M*y;break;case"YZX":this._x=g*d*x+f*M*y,this._y=f*M*x+g*d*y,this._z=f*d*y-g*M*x,this._w=f*d*x-g*M*y;break;case"XZY":this._x=g*d*x-f*M*y,this._y=f*M*x-g*d*y,this._z=f*d*y+g*M*x,this._w=f*d*x+g*M*y;break;default:Pn("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],c=e[5],h=e[9],f=e[2],d=e[6],x=e[10],g=n+c+x;if(g>0){let M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(d-h)*M,this._y=(r-f)*M,this._z=(a-s)*M}else if(n>c&&n>x){let M=2*Math.sqrt(1+n-c-x);this._w=(d-h)/M,this._x=.25*M,this._y=(s+a)/M,this._z=(r+f)/M}else if(c>x){let M=2*Math.sqrt(1+c-n-x);this._w=(r-f)/M,this._x=(s+a)/M,this._y=.25*M,this._z=(h+d)/M}else{let M=2*Math.sqrt(1+x-n-c);this._w=(a-s)/M,this._x=(r+f)/M,this._y=(h+d)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,c=e._x,h=e._y,f=e._z,d=e._w;return this._x=n*d+a*c+s*f-r*h,this._y=s*d+a*h+r*c-n*f,this._z=r*d+a*f+n*h-s*c,this._w=a*d-n*c-s*h-r*f,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,c=this.dot(t);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let h=1-e;if(c<.9995){let f=Math.acos(c),d=Math.sin(f);h=Math.sin(h*f)/d,e=Math.sin(e*f)/d,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,c=t.z,h=t.w,f=2*(a*s-c*n),d=2*(c*e-r*s),x=2*(r*n-a*e);return this.x=e+h*f+a*x-c*d,this.y=n+h*d+c*f-r*x,this.z=s+h*x+r*d-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qn(this.x,t.x,e.x),this.y=Qn(this.y,t.y,e.y),this.z=Qn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qn(this.x,t,e),this.y=Qn(this.y,t,e),this.z=Qn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,c=e.y,h=e.z;return this.x=s*h-r*c,this.y=r*a-n*h,this.z=n*c-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vf.copy(this).projectOnVector(t),this.sub(Vf)}reflect(t){return this.sub(Vf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vf=new gt,Hd=new ji,Fn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,c,h,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,c,h,f)}set(t,e,n,s,r,a,c,h,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=c,d[3]=e,d[4]=r,d[5]=h,d[6]=n,d[7]=a,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],c=n[3],h=n[6],f=n[1],d=n[4],x=n[7],g=n[2],M=n[5],y=n[8],D=s[0],b=s[3],S=s[6],N=s[1],k=s[4],I=s[7],z=s[2],F=s[5],m=s[8];return r[0]=a*D+c*N+h*z,r[3]=a*b+c*k+h*F,r[6]=a*S+c*I+h*m,r[1]=f*D+d*N+x*z,r[4]=f*b+d*k+x*F,r[7]=f*S+d*I+x*m,r[2]=g*D+M*N+y*z,r[5]=g*b+M*k+y*F,r[8]=g*S+M*I+y*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],h=t[6],f=t[7],d=t[8];return e*a*d-e*c*f-n*r*d+n*c*h+s*r*f-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],h=t[6],f=t[7],d=t[8],x=d*a-c*f,g=c*h-d*r,M=f*r-a*h,y=e*x+n*g+s*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/y;return t[0]=x*D,t[1]=(s*f-d*n)*D,t[2]=(c*n-s*a)*D,t[3]=g*D,t[4]=(d*e-s*h)*D,t[5]=(s*r-c*e)*D,t[6]=M*D,t[7]=(n*h-f*e)*D,t[8]=(a*e-n*r)*D,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,c){let h=Math.cos(r),f=Math.sin(r);return this.set(n*h,n*f,-n*(h*a+f*c)+a+t,-s*f,s*h,-s*(-f*a+h*c)+c+e,0,0,1),this}scale(t,e){return gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hf.makeScale(t,e)),this}rotate(t){return gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hf.makeRotation(-t)),this}translate(t,e){return gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hf=new Fn,Wd=new Fn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new Fn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let i={enabled:!0,workingColorSpace:sl,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pi&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pi&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gr?rl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sl]:{primaries:t,whitePoint:n,transfer:rl,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:t,whitePoint:n,transfer:pi,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),i}var ei=Nm();function Fr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ya,Jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ya===void 0&&(Ya=al("canvas")),Ya.width=t.width,Ya.height=t.height;let s=Ya.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ya}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=al("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fr(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fr(e[n]/255)*255):e[n]=Fr(e[n]);return{data:e,width:t.width,height:t.height}}else return Pn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Um=0,go=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=la(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Wf(s[a].image)):r.push(Wf(s[a]))}else r=Wf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pn("Texture: Unable to serialize Texture."),{})}var Fm=0,Xf=new gt,Ts=class i extends _r{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Es,s=Es,r=hs,a=Fa,c=hr,h=Rs,f=i.DEFAULT_ANISOTROPY,d=Gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=la(),this.name="",this.source=new go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=h,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xf).x}get height(){return this.source.getSize(Xf).y}get depth(){return this.source.getSize(Xf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Pn(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pn(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wa:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case Yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wa:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case Yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ts.DEFAULT_IMAGE=null;Ts.DEFAULT_MAPPING=Bu;Ts.DEFAULT_ANISOTROPY=1;var _i=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qn(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,f=h[0],d=h[4],x=h[8],g=h[1],M=h[5],y=h[9],D=h[2],b=h[6],S=h[10];if(Math.abs(d-g)<.01&&Math.abs(x-D)<.01&&Math.abs(y-b)<.01){if(Math.abs(d+g)<.1&&Math.abs(x+D)<.1&&Math.abs(y+b)<.1&&Math.abs(f+M+S-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let k=(f+1)/2,I=(M+1)/2,z=(S+1)/2,F=(d+g)/4,m=(x+D)/4,O=(y+b)/4;return k>I&&k>z?k<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(k),s=F/n,r=m/n):I>z?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=F/s,r=O/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=m/r,s=O/r),this.set(n,s,r,e),this}let N=Math.sqrt((b-y)*(b-y)+(x-D)*(x-D)+(g-d)*(g-d));return Math.abs(N)<.001&&(N=1),this.x=(b-y)/N,this.y=(x-D)/N,this.z=(g-d)/N,this.w=Math.acos((f+M+S-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qn(this.x,t.x,e.x),this.y=Qn(this.y,t.y,e.y),this.z=Qn(this.z,t.z,e.z),this.w=Qn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qn(this.x,t,e),this.y=Qn(this.y,t,e),this.z=Qn(this.z,t,e),this.w=Qn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends _r{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hs,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _i(0,0,t,e),this.scissorTest=!1,this.viewport=new _i(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ts({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hs,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],h=c.images?c.images[0]:c.image;h.width=t,h.height=e,h.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new go(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ls=class extends Kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ll=class extends Ts{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=zi,this.minFilter=zi,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jc=class extends Ts{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=zi,this.minFilter=zi,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var In=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,c,h,f,d,x,g,M,y,D,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,c,h,f,d,x,g,M,y,D,b)}set(t,e,n,s,r,a,c,h,f,d,x,g,M,y,D,b){let S=this.elements;return S[0]=t,S[4]=e,S[8]=n,S[12]=s,S[1]=r,S[5]=a,S[9]=c,S[13]=h,S[2]=f,S[6]=d,S[10]=x,S[14]=g,S[3]=M,S[7]=y,S[11]=D,S[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Za.setFromMatrixColumn(t,0).length(),r=1/Za.setFromMatrixColumn(t,1).length(),a=1/Za.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),c=Math.sin(n),h=Math.cos(s),f=Math.sin(s),d=Math.cos(r),x=Math.sin(r);if(t.order==="XYZ"){let g=a*d,M=a*x,y=c*d,D=c*x;e[0]=h*d,e[4]=-h*x,e[8]=f,e[1]=M+y*f,e[5]=g-D*f,e[9]=-c*h,e[2]=D-g*f,e[6]=y+M*f,e[10]=a*h}else if(t.order==="YXZ"){let g=h*d,M=h*x,y=f*d,D=f*x;e[0]=g+D*c,e[4]=y*c-M,e[8]=a*f,e[1]=a*x,e[5]=a*d,e[9]=-c,e[2]=M*c-y,e[6]=D+g*c,e[10]=a*h}else if(t.order==="ZXY"){let g=h*d,M=h*x,y=f*d,D=f*x;e[0]=g-D*c,e[4]=-a*x,e[8]=y+M*c,e[1]=M+y*c,e[5]=a*d,e[9]=D-g*c,e[2]=-a*f,e[6]=c,e[10]=a*h}else if(t.order==="ZYX"){let g=a*d,M=a*x,y=c*d,D=c*x;e[0]=h*d,e[4]=y*f-M,e[8]=g*f+D,e[1]=h*x,e[5]=D*f+g,e[9]=M*f-y,e[2]=-f,e[6]=c*h,e[10]=a*h}else if(t.order==="YZX"){let g=a*h,M=a*f,y=c*h,D=c*f;e[0]=h*d,e[4]=D-g*x,e[8]=y*x+M,e[1]=x,e[5]=a*d,e[9]=-c*d,e[2]=-f*d,e[6]=M*x+y,e[10]=g-D*x}else if(t.order==="XZY"){let g=a*h,M=a*f,y=c*h,D=c*f;e[0]=h*d,e[4]=-x,e[8]=f*d,e[1]=g*x+D,e[5]=a*d,e[9]=M*x-y,e[2]=y*x-M,e[6]=c*d,e[10]=D*x+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Om,t,Bm)}lookAt(t,e,n){let s=this.elements;return Cs.subVectors(t,e),Cs.lengthSq()===0&&(Cs.z=1),Cs.normalize(),Jr.crossVectors(n,Cs),Jr.lengthSq()===0&&(Math.abs(n.z)===1?Cs.x+=1e-4:Cs.z+=1e-4,Cs.normalize(),Jr.crossVectors(n,Cs)),Jr.normalize(),oc.crossVectors(Cs,Jr),s[0]=Jr.x,s[4]=oc.x,s[8]=Cs.x,s[1]=Jr.y,s[5]=oc.y,s[9]=Cs.y,s[2]=Jr.z,s[6]=oc.z,s[10]=Cs.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],c=n[4],h=n[8],f=n[12],d=n[1],x=n[5],g=n[9],M=n[13],y=n[2],D=n[6],b=n[10],S=n[14],N=n[3],k=n[7],I=n[11],z=n[15],F=s[0],m=s[4],O=s[8],nt=s[12],W=s[1],ct=s[5],bt=s[9],rt=s[13],Rt=s[2],Ot=s[6],Ht=s[10],Nt=s[14],Kt=s[3],zt=s[7],$t=s[11],de=s[15];return r[0]=a*F+c*W+h*Rt+f*Kt,r[4]=a*m+c*ct+h*Ot+f*zt,r[8]=a*O+c*bt+h*Ht+f*$t,r[12]=a*nt+c*rt+h*Nt+f*de,r[1]=d*F+x*W+g*Rt+M*Kt,r[5]=d*m+x*ct+g*Ot+M*zt,r[9]=d*O+x*bt+g*Ht+M*$t,r[13]=d*nt+x*rt+g*Nt+M*de,r[2]=y*F+D*W+b*Rt+S*Kt,r[6]=y*m+D*ct+b*Ot+S*zt,r[10]=y*O+D*bt+b*Ht+S*$t,r[14]=y*nt+D*rt+b*Nt+S*de,r[3]=N*F+k*W+I*Rt+z*Kt,r[7]=N*m+k*ct+I*Ot+z*zt,r[11]=N*O+k*bt+I*Ht+z*$t,r[15]=N*nt+k*rt+I*Nt+z*de,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],c=t[5],h=t[9],f=t[13],d=t[2],x=t[6],g=t[10],M=t[14],y=t[3],D=t[7],b=t[11],S=t[15],N=h*M-f*g,k=c*M-f*x,I=c*g-h*x,z=a*M-f*d,F=a*g-h*d,m=a*x-c*d;return e*(D*N-b*k+S*I)-n*(y*N-b*z+S*F)+s*(y*k-D*z+S*m)-r*(y*I-D*F+b*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],c=t[9],h=t[2],f=t[6],d=t[10];return e*(a*d-c*f)-n*(r*d-c*h)+s*(r*f-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],h=t[6],f=t[7],d=t[8],x=t[9],g=t[10],M=t[11],y=t[12],D=t[13],b=t[14],S=t[15],N=e*c-n*a,k=e*h-s*a,I=e*f-r*a,z=n*h-s*c,F=n*f-r*c,m=s*f-r*h,O=d*D-x*y,nt=d*b-g*y,W=d*S-M*y,ct=x*b-g*D,bt=x*S-M*D,rt=g*S-M*b,Rt=N*rt-k*bt+I*ct+z*W-F*nt+m*O;if(Rt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Ot=1/Rt;return t[0]=(c*rt-h*bt+f*ct)*Ot,t[1]=(s*bt-n*rt-r*ct)*Ot,t[2]=(D*m-b*F+S*z)*Ot,t[3]=(g*F-x*m-M*z)*Ot,t[4]=(h*W-a*rt-f*nt)*Ot,t[5]=(e*rt-s*W+r*nt)*Ot,t[6]=(b*I-y*m-S*k)*Ot,t[7]=(d*m-g*I+M*k)*Ot,t[8]=(a*bt-c*W+f*O)*Ot,t[9]=(n*W-e*bt-r*O)*Ot,t[10]=(y*F-D*I+S*N)*Ot,t[11]=(x*I-d*F-M*N)*Ot,t[12]=(c*nt-a*ct-h*O)*Ot,t[13]=(e*ct-n*nt+s*O)*Ot,t[14]=(D*k-y*z-b*N)*Ot,t[15]=(d*z-x*k+g*N)*Ot,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,c=t.y,h=t.z,f=r*a,d=r*c;return this.set(f*a+n,f*c-s*h,f*h+s*c,0,f*c+s*h,d*c+n,d*h-s*a,0,f*h-s*c,d*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,c=e._z,h=e._w,f=r+r,d=a+a,x=c+c,g=r*f,M=r*d,y=r*x,D=a*d,b=a*x,S=c*x,N=h*f,k=h*d,I=h*x,z=n.x,F=n.y,m=n.z;return s[0]=(1-(D+S))*z,s[1]=(M+I)*z,s[2]=(y-k)*z,s[3]=0,s[4]=(M-I)*F,s[5]=(1-(g+S))*F,s[6]=(b+N)*F,s[7]=0,s[8]=(y+k)*m,s[9]=(b-N)*m,s[10]=(1-(g+D))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Za.set(s[0],s[1],s[2]).length(),c=Za.set(s[4],s[5],s[6]).length(),h=Za.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ir.copy(this);let f=1/a,d=1/c,x=1/h;return ir.elements[0]*=f,ir.elements[1]*=f,ir.elements[2]*=f,ir.elements[4]*=d,ir.elements[5]*=d,ir.elements[6]*=d,ir.elements[8]*=x,ir.elements[9]*=x,ir.elements[10]*=x,e.setFromRotationMatrix(ir),n.x=a,n.y=c,n.z=h,this}makePerspective(t,e,n,s,r,a,c=Hs,h=!1){let f=this.elements,d=2*r/(e-t),x=2*r/(n-s),g=(e+t)/(e-t),M=(n+s)/(n-s),y,D;if(h)y=r/(a-r),D=a*r/(a-r);else if(c===Hs)y=-(a+r)/(a-r),D=-2*a*r/(a-r);else if(c===po)y=-a/(a-r),D=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return f[0]=d,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=x,f[9]=M,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=D,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,n,s,r,a,c=Hs,h=!1){let f=this.elements,d=2/(e-t),x=2/(n-s),g=-(e+t)/(e-t),M=-(n+s)/(n-s),y,D;if(h)y=1/(a-r),D=a/(a-r);else if(c===Hs)y=-2/(a-r),D=-(a+r)/(a-r);else if(c===po)y=-1/(a-r),D=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return f[0]=d,f[4]=0,f[8]=0,f[12]=g,f[1]=0,f[5]=x,f[9]=0,f[13]=M,f[2]=0,f[6]=0,f[10]=y,f[14]=D,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Za=new gt,ir=new In,Om=new gt(0,0,0),Bm=new gt(1,1,1),Jr=new gt,oc=new gt,Cs=new gt,qd=new In,Yd=new ji,Xs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],c=s[8],h=s[1],f=s[5],d=s[9],x=s[2],g=s[6],M=s[10];switch(e){case"XYZ":this._y=Math.asin(Qn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,M),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Qn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(c,M),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-x,M),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Qn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(Qn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(c,M));break;case"XZY":this._z=Math.asin(-Qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-d,M),this._y=0);break;default:Pn("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xs.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zm=0,Zd=new gt,$a=new ji,Ir=new In,lc=new gt,Xo=new gt,km=new gt,Gm=new ji,$d=new gt(1,0,0),Jd=new gt(0,1,0),Kd=new gt(0,0,1),jd={type:"added"},Vm={type:"removed"},Ja={type:"childadded",child:null},qf={type:"childremoved",child:null},Yf=!0,Zf=!0,As=class i extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=la(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new gt,e=new Xs,n=new ji,s=new gt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new In},normalMatrix:{value:new Fn}}),this.matrix=new In,this.matrixWorld=new In,this.matrixAutoUpdate=Yf,this.matrixWorldAutoUpdate=Zf,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $a.setFromAxisAngle(t,e),this.quaternion.multiply($a),this}rotateOnWorldAxis(t,e){return $a.setFromAxisAngle(t,e),this.quaternion.premultiply($a),this}rotateX(t){return this.rotateOnAxis($d,t)}rotateY(t){return this.rotateOnAxis(Jd,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return Zd.copy(t).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($d,t)}translateY(t){return this.translateOnAxis(Jd,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ir.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lc.copy(t):lc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ir.lookAt(Xo,lc,this.up):Ir.lookAt(lc,Xo,this.up),this.quaternion.setFromRotationMatrix(Ir),s&&(Ir.extractRotation(s.matrixWorld),$a.setFromRotationMatrix(Ir),this.quaternion.premultiply($a.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(vn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jd),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null):vn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vm),qf.child=t,this.dispatchEvent(qf),qf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ir.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ir.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ir),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jd),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,t,km),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,Gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let f=0,d=h.length;f<d;f++){let x=h[f];r(t.shapes,x)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,f=this.material.length;h<f;h++)c.push(r(t.materials,this.material[h]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];s.animations.push(r(t.animations,h))}}if(e){let c=a(t.geometries),h=a(t.materials),f=a(t.textures),d=a(t.images),x=a(t.shapes),g=a(t.skeletons),M=a(t.animations),y=a(t.nodes);c.length>0&&(n.geometries=c),h.length>0&&(n.materials=h),f.length>0&&(n.textures=f),d.length>0&&(n.images=d),x.length>0&&(n.shapes=x),g.length>0&&(n.skeletons=g),M.length>0&&(n.animations=M),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(c){let h=[];for(let f in c){let d=c[f];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zf=t}};As.DEFAULT_UP=new gt(0,1,0);var ci=class extends As{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hm={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new gt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new gt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new gt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new gt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,c=this._targetRay,h=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){a=!0;for(let D of t.hand.values()){let b=e.getJointPose(D,n),S=this._getHandJoint(f,D);b!==null&&(S.matrix.fromArray(b.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=b.radius),S.visible=b!==null}let d=f.joints["index-finger-tip"],x=f.joints["thumb-tip"],g=d.position.distanceTo(x.position),M=.02,y=.005;f.inputState.pinching&&g>M+y?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&g<=M-y&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return c!==null&&(c.visible=s!==null),h!==null&&(h.visible=r!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},ya={h:0,s:0,l:0};function $f(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vn=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ei.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ei.workingColorSpace){return this.r=t,this.g=e,this.b=n,ei.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ei.workingColorSpace){if(t=Dm(t,1),e=Qn(e,0,1),n=Qn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$f(a,r,t+1/3),this.g=$f(a,r,t),this.b=$f(a,r,t-1/3)}return ei.colorSpaceToWorking(this,s),this}setStyle(t,e=di){function n(r){r!==void 0&&parseFloat(r)<1&&Pn("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pn("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Pn("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=di){let n=f0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Pn("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}copyLinearToSRGB(t){return this.r=fo(t.r),this.g=fo(t.g),this.b=fo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return ei.workingToColorSpace(ms.copy(this),t),Math.round(Qn(ms.r*255,0,255))*65536+Math.round(Qn(ms.g*255,0,255))*256+Math.round(Qn(ms.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ei.workingColorSpace){ei.workingToColorSpace(ms.copy(this),e);let n=ms.r,s=ms.g,r=ms.b,a=Math.max(n,s,r),c=Math.min(n,s,r),h,f,d=(c+a)/2;if(c===a)h=0,f=0;else{let x=a-c;switch(f=d<=.5?x/(a+c):x/(2-a-c),a){case n:h=(s-r)/x+(s<r?6:0);break;case s:h=(r-n)/x+2;break;case r:h=(n-s)/x+4;break}h/=6}return t.h=h,t.s=f,t.l=d,t}getRGB(t,e=ei.workingColorSpace){return ei.workingToColorSpace(ms.copy(this),e),t.r=ms.r,t.g=ms.g,t.b=ms.b,t}getStyle(t=di){ei.workingToColorSpace(ms.copy(this),t);let e=ms.r,n=ms.g,s=ms.b;return t!==di?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(sr),this.setHSL(sr.h+t,sr.s+e,sr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(sr),t.getHSL(ya),sr.s===0&&(sr.h=ya.h),ya.s===0&&(ya.h=sr.h);let n=Gf(sr.h,ya.h,e),s=Gf(sr.s,ya.s,e),r=Gf(sr.l,ya.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ms=new Vn;Vn.NAMES=f0;var cl=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vn(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yo=class extends As{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xs,this.environmentIntensity=1,this.environmentRotation=new Xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},rr=new gt,Lr=new gt,Jf=new gt,Dr=new gt,Ka=new gt,ja=new gt,Qd=new gt,Kf=new gt,jf=new gt,Qf=new gt,tu=new _i,eu=new _i,nu=new _i,vo=class i{constructor(t=new gt,e=new gt,n=new gt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rr.subVectors(t,e),s.cross(rr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){rr.subVectors(s,e),Lr.subVectors(n,e),Jf.subVectors(t,e);let a=rr.dot(rr),c=rr.dot(Lr),h=rr.dot(Jf),f=Lr.dot(Lr),d=Lr.dot(Jf),x=a*f-c*c;if(x===0)return r.set(0,0,0),null;let g=1/x,M=(f*h-c*d)*g,y=(a*d-c*h)*g;return r.set(1-M-y,y,M)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dr)===null?!1:Dr.x>=0&&Dr.y>=0&&Dr.x+Dr.y<=1}static getInterpolation(t,e,n,s,r,a,c,h){return this.getBarycoord(t,e,n,s,Dr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Dr.x),h.addScaledVector(a,Dr.y),h.addScaledVector(c,Dr.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return tu.setScalar(0),eu.setScalar(0),nu.setScalar(0),tu.fromBufferAttribute(t,e),eu.fromBufferAttribute(t,n),nu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tu,r.x),a.addScaledVector(eu,r.y),a.addScaledVector(nu,r.z),a}static isFrontFacing(t,e,n,s){return rr.subVectors(n,e),Lr.subVectors(t,e),rr.cross(Lr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rr.subVectors(this.c,this.b),Lr.subVectors(this.a,this.b),rr.cross(Lr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,c;Ka.subVectors(s,n),ja.subVectors(r,n),Kf.subVectors(t,n);let h=Ka.dot(Kf),f=ja.dot(Kf);if(h<=0&&f<=0)return e.copy(n);jf.subVectors(t,s);let d=Ka.dot(jf),x=ja.dot(jf);if(d>=0&&x<=d)return e.copy(s);let g=h*x-d*f;if(g<=0&&h>=0&&d<=0&&h-d>0)return a=h/(h-d),e.copy(n).addScaledVector(Ka,a);Qf.subVectors(t,r);let M=Ka.dot(Qf),y=ja.dot(Qf);if(y>=0&&M<=y)return e.copy(r);let D=M*f-h*y;if(D<=0&&f>=0&&y<=0)return c=f/(f-y),e.copy(n).addScaledVector(ja,c);let b=d*y-M*x;if(b<=0&&x-d>=0&&M-y>=0)return Qd.subVectors(r,s),c=(x-d)/(x-d+(M-y)),e.copy(s).addScaledVector(Qd,c);let S=1/(b+D+g);return a=D*S,c=g*S,e.copy(n).addScaledVector(Ka,a).addScaledVector(ja,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ds=class{constructor(t=new gt(1/0,1/0,1/0),e=new gt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ar.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ar.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ar.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,ar):ar.fromBufferAttribute(r,a),ar.applyMatrix4(t.matrixWorld),this.expandByPoint(ar);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cc.copy(n.boundingBox)),cc.applyMatrix4(t.matrixWorld),this.union(cc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ar),ar.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qo),hc.subVectors(this.max,qo),Qa.subVectors(t.a,qo),to.subVectors(t.b,qo),eo.subVectors(t.c,qo),!iu(Wm,Qa,to,eo,hc)))return!1;Kr.subVectors(to,Qa),jr.subVectors(eo,to),va.subVectors(Qa,eo);let e=[0,-Kr.z,Kr.y,0,-jr.z,jr.y,0,-va.z,va.y,Kr.z,0,-Kr.x,jr.z,0,-jr.x,va.z,0,-va.x,-Kr.y,Kr.x,0,-jr.y,jr.x,0,-va.y,va.x,0];return iu(e,Qa,to,eo,hc)?(fc.crossVectors(Kr,jr),e=[fc.x,fc.y,fc.z],iu(e,Qa,to,eo,hc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ar).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ar).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nr=[new gt,new gt,new gt,new gt,new gt,new gt,new gt,new gt],ar=new gt,cc=new Ds,Qa=new gt,to=new gt,eo=new gt,Kr=new gt,jr=new gt,va=new gt,qo=new gt,hc=new gt,fc=new gt,Ma=new gt,Wm=[1,0,0,0,1,0,0,0,1];function iu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ma.fromArray(i,r);let c=s.x*Math.abs(Ma.x)+s.y*Math.abs(Ma.y)+s.z*Math.abs(Ma.z),h=t.dot(Ma),f=e.dot(Ma),d=n.dot(Ma);if(Math.max(-Math.max(h,f,d),Math.min(h,f,d))>c)return!1}return!0}var Ki=new gt,uc=new ce,Xm=0,Ws=class extends _r{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$u,this.updateRanges=[],this.gpuType=Fs,this.version=0,this._normalizationScale=t!==void 0?hf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uc.fromBufferAttribute(this,e),uc.applyMatrix3(t),this.setXY(e,uc.x,uc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ki.fromBufferAttribute(this,e),Ki.applyMatrix3(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ki.fromBufferAttribute(this,e),Ki.applyMatrix4(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ki.fromBufferAttribute(this,e),Ki.applyNormalMatrix(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ki.fromBufferAttribute(this,e),Ki.transformDirection(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):c0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):h0(t,this.array)}};var hl=class extends Ws{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fl=class extends Ws{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Un=class extends Ws{constructor(t,e,n){super(new Float32Array(t),e,n)}},qm=new Ds,Yo=new gt,su=new gt,yr=class{constructor(t=new gt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yo.subVectors(t,this.center);let e=Yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yo.copy(t.center).add(su)),this.expandByPoint(Yo.copy(t.center).sub(su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ym=0,Vs=new In,ru=new As,no=new gt,Ps=new Ds,Zo=new Ds,pr=new gt,dc=new gt,pc=new gt,$i=class i extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=la(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pm(t)?fl:hl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vs.makeRotationFromQuaternion(t),this.applyMatrix4(Vs),this}rotateX(t){return Vs.makeRotationX(t),this.applyMatrix4(Vs),this}rotateY(t){return Vs.makeRotationY(t),this.applyMatrix4(Vs),this}rotateZ(t){return Vs.makeRotationZ(t),this.applyMatrix4(Vs),this}translate(t,e,n){return Vs.makeTranslation(t,e,n),this.applyMatrix4(Vs),this}scale(t,e,n){return Vs.makeScale(t,e,n),this.applyMatrix4(Vs),this}lookAt(t){return ru.lookAt(t),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Un(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){vn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new gt(-1/0,-1/0,-1/0),new gt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ps.setFromBufferAttribute(r),this.morphTargetsRelative?(dc.addVectors(this.boundingBox.min,Ps.min),pc.addVectors(this.boundingBox.max,Ps.max),this.boundingBox.expandByPoint(dc),this.boundingBox.expandByPoint(pc)):(this.boundingBox.expandByPoint(Ps.min),this.boundingBox.expandByPoint(Ps.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){vn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new gt,1/0);return}if(t){let n=this.boundingSphere.center;if(Ps.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let c=e[r];Zo.setFromBufferAttribute(c),this.morphTargetsRelative?(dc.addVectors(Ps.min,Zo.min),pc.addVectors(Ps.max,Zo.max),Ps.expandByPoint(dc),Ps.expandByPoint(pc)):(Ps.expandByPoint(Zo.min),Ps.expandByPoint(Zo.max))}Ps.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pr.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pr));if(e)for(let r=0,a=e.length;r<a;r++){let c=e[r],h=this.morphTargetsRelative;for(let f=0,d=c.count;f<d;f++)pr.fromBufferAttribute(c,f),h&&(no.fromBufferAttribute(t,f),pr.add(no)),s=Math.max(s,n.distanceToSquared(pr))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&vn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){vn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ws(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],h=[],f=new Uint8Array(n.count);for(let nt=0;nt<n.count;nt++)c[nt]=new gt,h[nt]=new gt;let d=new gt,x=new gt,g=new gt,M=new ce,y=new ce,D=new ce,b=new gt,S=new gt;function N(nt,W,ct){f[nt]=f[W]=f[ct]=1,d.fromBufferAttribute(n,nt),x.fromBufferAttribute(n,W),g.fromBufferAttribute(n,ct),M.fromBufferAttribute(r,nt),y.fromBufferAttribute(r,W),D.fromBufferAttribute(r,ct),x.sub(d),g.sub(d),y.sub(M),D.sub(M);let bt=1/(y.x*D.y-D.x*y.y);isFinite(bt)&&(b.copy(x).multiplyScalar(D.y).addScaledVector(g,-y.y).multiplyScalar(bt),S.copy(g).multiplyScalar(y.x).addScaledVector(x,-D.x).multiplyScalar(bt),c[nt].add(b),c[W].add(b),c[ct].add(b),h[nt].add(S),h[W].add(S),h[ct].add(S))}let k=this.groups;k.length===0&&(k=[{start:0,count:t.count}]);for(let nt=0,W=k.length;nt<W;++nt){let ct=k[nt],bt=ct.start,rt=ct.count;for(let Rt=bt,Ot=Math.min(t.count,bt+rt);Rt<Ot;Rt+=3)N(t.getX(Rt+0),t.getX(Rt+1),t.getX(Rt+2))}let I=new gt,z=new gt,F=new gt,m=new gt;function O(nt){F.fromBufferAttribute(s,nt),m.copy(F);let W=c[nt];I.copy(W),I.sub(F.multiplyScalar(F.dot(W))).normalize(),I.lengthSq()===0&&(Math.abs(m.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(m,I).normalize()),z.crossVectors(m,W);let bt=z.dot(h[nt])<0?-1:1;a.setXYZW(nt,I.x,I.y,I.z,bt)}for(let nt=0,W=n.count;nt<W;++nt)f[nt]&&O(nt);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ws(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,M=n.count;g<M;g++)n.setXYZ(g,0,0,0);let s=new gt,r=new gt,a=new gt,c=new gt,h=new gt,f=new gt,d=new gt,x=new gt;if(t)for(let g=0,M=t.count;g<M;g+=3){let y=t.getX(g+0),D=t.getX(g+1),b=t.getX(g+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,D),a.fromBufferAttribute(e,b),d.subVectors(a,r),x.subVectors(s,r),d.cross(x),c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,b),c.add(d),h.add(d),f.add(d),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(D,h.x,h.y,h.z),n.setXYZ(b,f.x,f.y,f.z)}else for(let g=0,M=e.count;g<M;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),d.subVectors(a,r),x.subVectors(s,r),d.cross(x),n.setXYZ(g+0,d.x,d.y,d.z),n.setXYZ(g+1,d.x,d.y,d.z),n.setXYZ(g+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pr.fromBufferAttribute(t,e),pr.normalize(),t.setXYZ(e,pr.x,pr.y,pr.z)}toNonIndexed(){function t(c,h){let f=c.array,d=c.itemSize,x=c.normalized,g=new f.constructor(h.length*d),M=0,y=0;for(let D=0,b=h.length;D<b;D++){c.isInterleavedBufferAttribute?M=h[D]*c.data.stride+c.offset:M=h[D]*d;for(let S=0;S<d;S++)g[y++]=f[M++]}return new Ws(g,d,x)}if(this.index===null)return Pn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let c in s){let h=s[c],f=t(h,n);e.setAttribute(c,f)}let r=this.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,x=f.length;d<x;d++){let g=f[d],M=t(g,n);h.push(M)}e.morphAttributes[c]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let f in h)h[f]!==void 0&&(t[f]=h[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let f=n[h];t.data.attributes[h]=f.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let f=this.morphAttributes[h],d=[];for(let x=0,g=f.length;x<g;x++){let M=f[x];d.push(M.toJSON(t.data))}d.length>0&&(s[h]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let r=t.morphAttributes;for(let f in r){let d=[],x=r[f];for(let g=0,M=x.length;g<M;g++)d.push(x[g].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let f=0,d=a.length;f<d;f++){let x=a[f];this.addGroup(x.start,x.count,x.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$u,this.updateRanges=[],this.version=0,this.uuid=la()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=tp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=tp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function tp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=la()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ss=new gt,ul=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?hf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ss.fromBufferAttribute(this,e),Ss.applyMatrix4(t),this.setXYZ(e,Ss.x,Ss.y,Ss.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ss.fromBufferAttribute(this,e),Ss.applyNormalMatrix(t),this.setXYZ(e,Ss.x,Ss.y,Ss.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ss.fromBufferAttribute(this,e),Ss.transformDirection(t),this.setXYZ(e,Ss.x,Ss.y,Ss.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ol("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ws(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ol("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):c0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):h0(t,this.data.array)}},au=new gt,Zm=new gt,$m=new Fn,Is=class{constructor(t=new gt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=au.subVectors(n,e).cross(Zm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$m.getNormalMatrix(t),s=this.coplanarPoint(au).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jm=0,vr=class extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=la(),this.name="",this.type="Material",this.blending=Ao,this.side=ra,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Iu,this.blendEquation=Ua,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vn(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zc,this.stencilZFail=zc,this.stencilZPass=zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Pn(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pn(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let h=r[c];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vn().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Is().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mo=class extends vr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vn(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},io,$o=new gt,so=new gt,ro=new gt,ao=new ce,Jo=new ce,u0=new In,mc=new gt,Ko=new gt,gc=new gt,ep=new ce,ou=new ce,np=new ce,dl=class extends As{constructor(t=new Mo){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new $i;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qc(e,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new ul(n,3,0,!1)),io.setAttribute("uv",new ul(n,2,3,!1))}this.geometry=io,this.material=t,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&vn('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),u0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-ro.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;xc(mc.set(-.5,-.5,0),ro,a,so,s,r),xc(Ko.set(.5,-.5,0),ro,a,so,s,r),xc(gc.set(.5,.5,0),ro,a,so,s,r),ep.set(0,0),ou.set(1,0),np.set(1,1);let c=t.ray.intersectTriangle(mc,Ko,gc,!1,$o);if(c===null&&(xc(Ko.set(-.5,.5,0),ro,a,so,s,r),ou.set(0,1),c=t.ray.intersectTriangle(mc,gc,Ko,!1,$o),c===null))return;let h=t.ray.origin.distanceTo($o);h<t.near||h>t.far||e.push({distance:h,point:$o.clone(),uv:vo.getInterpolation($o,mc,Ko,gc,ep,ou,np,new ce),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function xc(i,t,e,n,s,r){ao.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Jo.x=r*ao.x-s*ao.y,Jo.y=s*ao.x+r*ao.y):Jo.copy(ao),i.copy(t),i.x+=Jo.x,i.y+=Jo.y,i.applyMatrix4(u0)}var Ur=new gt,lu=new gt,_c=new gt,yc=new gt,pl=class{constructor(t=new gt,e=new gt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ur)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ur.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ur.copy(this.origin).addScaledVector(this.direction,e),Ur.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lu.copy(t).add(e).multiplyScalar(.5),_c.copy(e).sub(t).normalize(),yc.copy(this.origin).sub(lu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_c),c=yc.dot(this.direction),h=-yc.dot(_c),f=yc.lengthSq(),d=Math.abs(1-a*a),x,g,M,y;if(d>0)if(x=a*h-c,g=a*c-h,y=r*d,x>=0)if(g>=-y)if(g<=y){let D=1/d;x*=D,g*=D,M=x*(x+a*g+2*c)+g*(a*x+g+2*h)+f}else g=r,x=Math.max(0,-(a*g+c)),M=-x*x+g*(g+2*h)+f;else g=-r,x=Math.max(0,-(a*g+c)),M=-x*x+g*(g+2*h)+f;else g<=-y?(x=Math.max(0,-(-a*r+c)),g=x>0?-r:Math.min(Math.max(-r,-h),r),M=-x*x+g*(g+2*h)+f):g<=y?(x=0,g=Math.min(Math.max(-r,-h),r),M=g*(g+2*h)+f):(x=Math.max(0,-(a*r+c)),g=x>0?r:Math.min(Math.max(-r,-h),r),M=-x*x+g*(g+2*h)+f);else g=a>0?-r:r,x=Math.max(0,-(a*g+c)),M=-x*x+g*(g+2*h)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(lu).addScaledVector(_c,g),M}intersectSphere(t,e){if(t.radius<0)return null;Ur.subVectors(t.center,this.origin);let n=Ur.dot(this.direction),s=Ur.dot(Ur)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,h=n+a;return h<0?null:c<0?this.at(h,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,c,h,f=1/this.direction.x,d=1/this.direction.y,x=1/this.direction.z,g=this.origin;return f>=0?(n=(t.min.x-g.x)*f,s=(t.max.x-g.x)*f):(n=(t.max.x-g.x)*f,s=(t.min.x-g.x)*f),d>=0?(r=(t.min.y-g.y)*d,a=(t.max.y-g.y)*d):(r=(t.max.y-g.y)*d,a=(t.min.y-g.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),x>=0?(c=(t.min.z-g.z)*x,h=(t.max.z-g.z)*x):(c=(t.max.z-g.z)*x,h=(t.min.z-g.z)*x),n>h||c>s)||((c>n||n!==n)&&(n=c),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ur)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,c=this.direction,h=c.x,f=c.y,d=c.z,x=t.x-a.x,g=t.y-a.y,M=t.z-a.z,y=e.x-a.x,D=e.y-a.y,b=e.z-a.z,S=n.x-a.x,N=n.y-a.y,k=n.z-a.z,I=Math.abs(h),z=Math.abs(f),F=Math.abs(d),m,O,nt,W,ct,bt,rt,Rt,Ot,Ht,Nt,Kt;if(I>=z&&I>=F?(nt=h,bt=x,Ot=y,Kt=S,h>=0?(m=f,O=d,W=g,ct=M,rt=D,Rt=b,Ht=N,Nt=k):(m=d,O=f,W=M,ct=g,rt=b,Rt=D,Ht=k,Nt=N)):z>=F?(nt=f,bt=g,Ot=D,Kt=N,f>=0?(m=d,O=h,W=M,ct=x,rt=b,Rt=y,Ht=k,Nt=S):(m=h,O=d,W=x,ct=M,rt=y,Rt=b,Ht=S,Nt=k)):(nt=d,bt=M,Ot=b,Kt=k,d>=0?(m=h,O=f,W=x,ct=g,rt=y,Rt=D,Ht=S,Nt=N):(m=f,O=h,W=g,ct=x,rt=D,Rt=y,Ht=N,Nt=S)),nt===0)return null;let zt=m/nt,$t=O/nt,de=1/nt,Bt=W-zt*bt,Mn=ct-$t*bt,kt=rt-zt*Ot,pe=Rt-$t*Ot,ye=Ht-zt*Kt,Qe=Nt-$t*Kt,ge=ye*pe-Qe*kt,Te=Bt*Qe-Mn*ye,jn=kt*Mn-pe*Bt;if(s){if(ge<0||Te<0||jn<0)return null}else if((ge<0||Te<0||jn<0)&&(ge>0||Te>0||jn>0))return null;let dn=ge+Te+jn;if(dn===0)return null;let Hn=de*(ge*bt+Te*Ot+jn*Kt);return(dn>0?Hn<0:Hn>0)?null:this.at(Hn/dn,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ei=class extends vr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ip=new In,ba=new pl,vc=new yr,sp=new gt,Mc=new gt,bc=new gt,Sc=new gt,rp=new gt,ap=new gt,op=new gt,wc=new ce,Tc=new ce,Ac=new ce,cu=new _i,Ec=new _i,lp=new gt,Rc=new gt,yi=class extends As{constructor(t=new $i,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],c=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let h=this.morphTargetInfluences;if(a&&h){Ec.setScalar(0);for(let f=0,d=a.length;f<d;f++){let x=h[f];x!==0&&(cu.fromBufferAttribute(a[f],e),c?Ec.addScaledVector(cu,x):Ec.addScaledVector(cu.sub(n),x))}n.add(Ec)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(r),ba.copy(t.ray).recast(t.near),!(vc.containsPoint(ba.origin)===!1&&(ba.intersectSphere(vc,sp)===null||ba.origin.distanceToSquared(sp)>(t.far-t.near)**2))&&(ip.copy(r).invert(),ba.copy(t.ray).applyMatrix4(ip),!(n.boundingBox!==null&&ba.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ba)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,c=r.index,h=r.attributes.position,f=r.attributes.uv,d=r.attributes.uv1,x=r.attributes.normal,g=r.groups,M=r.drawRange;if(c!==null)if(Array.isArray(a))for(let y=0,D=g.length;y<D;y++){let b=g[y],S=a[b.materialIndex],N=Math.max(b.start,M.start),k=Math.min(c.count,Math.min(b.start+b.count,M.start+M.count));for(let I=N,z=k;I<z;I+=3){let F=c.getX(I),m=c.getX(I+1),O=c.getX(I+2);s=Cc(this,S,t,n,f,d,x,F,m,O),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=b.materialIndex,e.push(s))}}else{let y=Math.max(0,M.start),D=Math.min(c.count,M.start+M.count);for(let b=y,S=D;b<S;b+=3){let N=c.getX(b),k=c.getX(b+1),I=c.getX(b+2);s=Cc(this,a,t,n,f,d,x,N,k,I),s&&(s.faceIndex=Math.floor(b/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,D=g.length;y<D;y++){let b=g[y],S=a[b.materialIndex],N=Math.max(b.start,M.start),k=Math.min(h.count,Math.min(b.start+b.count,M.start+M.count));for(let I=N,z=k;I<z;I+=3){let F=I,m=I+1,O=I+2;s=Cc(this,S,t,n,f,d,x,F,m,O),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=b.materialIndex,e.push(s))}}else{let y=Math.max(0,M.start),D=Math.min(h.count,M.start+M.count);for(let b=y,S=D;b<S;b+=3){let N=b,k=b+1,I=b+2;s=Cc(this,a,t,n,f,d,x,N,k,I),s&&(s.faceIndex=Math.floor(b/3),e.push(s))}}}};function Km(i,t,e,n,s,r,a,c){let h;if(t.side===fs?h=n.intersectTriangle(a,r,s,!0,c):h=n.intersectTriangle(s,r,a,t.side===ra,c),h===null)return null;Rc.copy(c),Rc.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(Rc);return f<e.near||f>e.far?null:{distance:f,point:Rc.clone(),object:i}}function Cc(i,t,e,n,s,r,a,c,h,f){i.getVertexAttribute("position",c,Mc),i.getVertexAttribute("position",h,bc),i.getVertexAttribute("position",f,Sc);let d=Km(i,t,e,n,Mc,bc,Sc,lp);if(d){let x=new gt;vo.getBarycoord(lp,Mc,bc,Sc,x),s&&(i.getVertexAttribute("uv",c,wc),i.getVertexAttribute("uv",h,Tc),i.getVertexAttribute("uv",f,Ac),d.uv=new ce().addScaledVector(wc,x.x).addScaledVector(Tc,x.y).addScaledVector(Ac,x.z)),r&&(i.getVertexAttribute("uv1",c,wc),i.getVertexAttribute("uv1",h,Tc),i.getVertexAttribute("uv1",f,Ac),d.uv1=new ce().addScaledVector(wc,x.x).addScaledVector(Tc,x.y).addScaledVector(Ac,x.z)),a&&(i.getVertexAttribute("normal",c,rp),i.getVertexAttribute("normal",h,ap),i.getVertexAttribute("normal",f,op),d.normal=new gt().addScaledVector(rp,x.x).addScaledVector(ap,x.y).addScaledVector(op,x.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let g={a:c,b:h,c:f,normal:new gt,materialIndex:0};vo.getNormal(Mc,bc,Sc,g.normal),d.face=g,d.barycoord=x}return d}var Ta=class extends Ts{constructor(t=null,e=1,n=1,s,r,a,c,h,f=zi,d=zi,x,g){super(null,a,c,h,f,d,s,r,x,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ml=class extends Ws{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oo=new In,cp=new In,Pc=[],hp=new Ds,jm=new In,jo=new yi,Qo=new yr,Li=class extends yi{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ml(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ds),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),hp.copy(t.boundingBox).applyMatrix4(oo),this.boundingBox.union(hp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),Qo.copy(t.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(Qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(n),t.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oo),cp.multiplyMatrices(n,oo),jo.matrixWorld=cp,jo.raycast(t,Pc);for(let a=0,c=Pc.length;a<c;a++){let h=Pc[a];h.instanceId=r,h.object=this,e.push(h)}Pc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ml(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ta(new Float32Array(s*this.count),s,this.count,Rh,Fs));let r=this.morphTexture.source.data.data,a=0;for(let f=0;f<n.length;f++)a+=n[f];let c=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=c,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sa=new yr,Qm=new ce(.5,.5),Ic=new gt,ta=class{constructor(t=new Is,e=new Is,n=new Is,s=new Is,r=new Is,a=new Is){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hs,n=!1){let s=this.planes,r=t.elements,a=r[0],c=r[1],h=r[2],f=r[3],d=r[4],x=r[5],g=r[6],M=r[7],y=r[8],D=r[9],b=r[10],S=r[11],N=r[12],k=r[13],I=r[14],z=r[15];if(s[0].setComponents(f-a,M-d,S-y,z-N).normalize(),s[1].setComponents(f+a,M+d,S+y,z+N).normalize(),s[2].setComponents(f+c,M+x,S+D,z+k).normalize(),s[3].setComponents(f-c,M-x,S-D,z-k).normalize(),n)s[4].setComponents(h,g,b,I).normalize(),s[5].setComponents(f-h,M-g,S-b,z-I).normalize();else if(s[4].setComponents(f-h,M-g,S-b,z-I).normalize(),e===Hs)s[5].setComponents(f+h,M+g,S+b,z+I).normalize();else if(e===po)s[5].setComponents(h,g,b,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sa.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sa.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sa)}intersectsSprite(t){Sa.center.set(0,0,0);let e=Qm.distanceTo(t.center);return Sa.radius=.7071067811865476+e,Sa.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sa)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ic.x=s.normal.x>0?t.max.x:t.min.x,Ic.y=s.normal.y>0?t.max.y:t.min.y,Ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fp=new In,th=class i{constructor(){this.coordinateSystem=Hs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ta),n[s].setFromProjectionMatrix(fp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ta),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var gl=class extends Ts{constructor(t=[],e=kr,n,s,r,a,c,h,f,d){super(t,e,n,s,r,a,c,h,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qi=class extends Ts{constructor(t,e,n,s,r,a,c,h,f){super(t,e,n,s,r,a,c,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Or=class extends Ts{constructor(t,e,n=lr,s,r,a,c=zi,h=zi,f,d=xr,x=1){if(d!==xr&&d!==wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:x};super(g,s,r,a,c,h,d,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xl=class extends Or{constructor(t,e=lr,n=kr,s,r,a=zi,c=zi,h,f=xr){let d={width:t,height:t,depth:1},x=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,c,h,f),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_l=class extends Ts{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mr=class i extends $i{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],f=[],d=[],x=[],g=0,M=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Un(f,3)),this.setAttribute("normal",new Un(d,3)),this.setAttribute("uv",new Un(x,2));function y(D,b,S,N,k,I,z,F,m,O,nt){let W=I/m,ct=z/O,bt=I/2,rt=z/2,Rt=F/2,Ot=m+1,Ht=O+1,Nt=0,Kt=0,zt=new gt;for(let $t=0;$t<Ht;$t++){let de=$t*ct-rt;for(let Bt=0;Bt<Ot;Bt++){let Mn=Bt*W-bt;zt[D]=Mn*N,zt[b]=de*k,zt[S]=Rt,f.push(zt.x,zt.y,zt.z),zt[D]=0,zt[b]=0,zt[S]=F>0?1:-1,d.push(zt.x,zt.y,zt.z),x.push(Bt/m),x.push(1-$t/O),Nt+=1}}for(let $t=0;$t<O;$t++)for(let de=0;de<m;de++){let Bt=g+de+Ot*$t,Mn=g+de+Ot*($t+1),kt=g+(de+1)+Ot*($t+1),pe=g+(de+1)+Ot*$t;h.push(Bt,Mn,pe),h.push(Mn,kt,pe),Kt+=6}c.addGroup(M,Kt,nt),M+=Kt,g+=Nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Aa=class i extends $i{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],c=[],h=[],f=[],d=e/2,x=Math.PI/2*t,g=e,M=2*x+g,y=n*2+r,D=s+1,b=new gt,S=new gt;for(let N=0;N<=y;N++){let k=0,I=0,z=0,F=0;if(N<=n){let nt=N/n,W=nt*Math.PI/2;I=-d-t*Math.cos(W),z=t*Math.sin(W),F=-t*Math.cos(W),k=nt*x}else if(N<=n+r){let nt=(N-n)/r;I=-d+nt*e,z=t,F=0,k=x+nt*g}else{let nt=(N-n-r)/n,W=nt*Math.PI/2;I=d+t*Math.sin(W),z=t*Math.cos(W),F=t*Math.sin(W),k=x+g+nt*x}let m=Math.max(0,Math.min(1,k/M)),O=0;N===0?O=-.5/s:N===y&&(O=.5/s);for(let nt=0;nt<=s;nt++){let W=nt/s,ct=W*Math.PI*2,bt=Math.sin(ct),rt=Math.cos(ct);S.x=-z*rt,S.y=I,S.z=z*bt,c.push(S.x,S.y,S.z),b.set(-z*rt,F,z*bt),b.normalize(),h.push(b.x,b.y,b.z),f.push(W+O,m)}if(N>0){let nt=(N-1)*D;for(let W=0;W<s;W++){let ct=nt+W,bt=nt+W+1,rt=N*D+W,Rt=N*D+W+1;a.push(ct,bt,rt),a.push(bt,Rt,rt)}}}this.setIndex(a),this.setAttribute("position",new Un(c,3)),this.setAttribute("normal",new Un(h,3)),this.setAttribute("uv",new Un(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Br=class i extends $i{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],c=[],h=[],f=new gt,d=new ce;a.push(0,0,0),c.push(0,0,1),h.push(.5,.5);for(let x=0,g=3;x<=e;x++,g+=3){let M=n+x/e*s;f.x=t*Math.cos(M),f.y=t*Math.sin(M),a.push(f.x,f.y,f.z),c.push(0,0,1),d.x=(a[g]/t+1)/2,d.y=(a[g+1]/t+1)/2,h.push(d.x,d.y)}for(let x=1;x<=e;x++)r.push(x,x+1,0);this.setIndex(r),this.setAttribute("position",new Un(a,3)),this.setAttribute("normal",new Un(c,3)),this.setAttribute("uv",new Un(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},br=class i extends $i{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:h};let f=this;s=Math.floor(s),r=Math.floor(r);let d=[],x=[],g=[],M=[],y=0,D=[],b=n/2,S=0;N(),a===!1&&(t>0&&k(!0),e>0&&k(!1)),this.setIndex(d),this.setAttribute("position",new Un(x,3)),this.setAttribute("normal",new Un(g,3)),this.setAttribute("uv",new Un(M,2));function N(){let I=new gt,z=new gt,F=0,m=(e-t)/n;for(let O=0;O<=r;O++){let nt=[],W=O/r,ct=W*(e-t)+t;for(let bt=0;bt<=s;bt++){let rt=bt/s,Rt=rt*h+c,Ot=Math.sin(Rt),Ht=Math.cos(Rt);z.x=ct*Ot,z.y=-W*n+b,z.z=ct*Ht,x.push(z.x,z.y,z.z),I.set(Ot,m,Ht).normalize(),g.push(I.x,I.y,I.z),M.push(rt,1-W),nt.push(y++)}D.push(nt)}for(let O=0;O<s;O++)for(let nt=0;nt<r;nt++){let W=D[nt][O],ct=D[nt+1][O],bt=D[nt+1][O+1],rt=D[nt][O+1];(t>0||nt!==0)&&(d.push(W,ct,rt),F+=3),(e>0||nt!==r-1)&&(d.push(ct,bt,rt),F+=3)}f.addGroup(S,F,0),S+=F}function k(I){let z=y,F=new ce,m=new gt,O=0,nt=I===!0?t:e,W=I===!0?1:-1;for(let bt=1;bt<=s;bt++)x.push(0,b*W,0),g.push(0,W,0),M.push(.5,.5),y++;let ct=y;for(let bt=0;bt<=s;bt++){let Rt=bt/s*h+c,Ot=Math.cos(Rt),Ht=Math.sin(Rt);m.x=nt*Ht,m.y=b*W,m.z=nt*Ot,x.push(m.x,m.y,m.z),g.push(0,W,0),F.x=Ot*.5+.5,F.y=Ht*.5*W+.5,M.push(F.x,F.y),y++}for(let bt=0;bt<s;bt++){let rt=z+bt,Rt=ct+bt;I===!0?d.push(Rt,Rt+1,rt):d.push(Rt+1,Rt,rt),O+=3}f.addGroup(S,O,I===!0?1:2),S+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ea=class i extends br{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,c=Math.PI*2){super(0,t,e,n,s,r,a,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eh=class i extends $i{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];c(s),f(n),d(),this.setAttribute("position",new Un(r,3)),this.setAttribute("normal",new Un(r.slice(),3)),this.setAttribute("uv",new Un(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(N){let k=new gt,I=new gt,z=new gt;for(let F=0;F<e.length;F+=3)M(e[F+0],k),M(e[F+1],I),M(e[F+2],z),h(k,I,z,N)}function h(N,k,I,z){let F=z+1,m=[];for(let O=0;O<=F;O++){m[O]=[];let nt=N.clone().lerp(I,O/F),W=k.clone().lerp(I,O/F),ct=F-O;for(let bt=0;bt<=ct;bt++)bt===0&&O===F?m[O][bt]=nt:m[O][bt]=nt.clone().lerp(W,bt/ct)}for(let O=0;O<F;O++)for(let nt=0;nt<2*(F-O)-1;nt++){let W=Math.floor(nt/2);nt%2===0?(g(m[O][W+1]),g(m[O+1][W]),g(m[O][W])):(g(m[O][W+1]),g(m[O+1][W+1]),g(m[O+1][W]))}}function f(N){let k=new gt;for(let I=0;I<r.length;I+=3)k.x=r[I+0],k.y=r[I+1],k.z=r[I+2],k.normalize().multiplyScalar(N),r[I+0]=k.x,r[I+1]=k.y,r[I+2]=k.z}function d(){let N=new gt;for(let k=0;k<r.length;k+=3){N.x=r[k+0],N.y=r[k+1],N.z=r[k+2];let I=b(N)/2/Math.PI+.5,z=S(N)/Math.PI+.5;a.push(I,1-z)}y(),x()}function x(){for(let N=0;N<a.length;N+=6){let k=a[N+0],I=a[N+2],z=a[N+4],F=Math.max(k,I,z),m=Math.min(k,I,z);F>.9&&m<.1&&(k<.2&&(a[N+0]+=1),I<.2&&(a[N+2]+=1),z<.2&&(a[N+4]+=1))}}function g(N){r.push(N.x,N.y,N.z)}function M(N,k){let I=N*3;k.x=t[I+0],k.y=t[I+1],k.z=t[I+2]}function y(){let N=new gt,k=new gt,I=new gt,z=new gt,F=new ce,m=new ce,O=new ce;for(let nt=0,W=0;nt<r.length;nt+=9,W+=6){N.set(r[nt+0],r[nt+1],r[nt+2]),k.set(r[nt+3],r[nt+4],r[nt+5]),I.set(r[nt+6],r[nt+7],r[nt+8]),F.set(a[W+0],a[W+1]),m.set(a[W+2],a[W+3]),O.set(a[W+4],a[W+5]),z.copy(N).add(k).add(I).divideScalar(3);let ct=b(z);D(F,W+0,N,ct),D(m,W+2,k,ct),D(O,W+4,I,ct)}}function D(N,k,I,z){z<0&&N.x===1&&(a[k]=N.x-1),I.x===0&&I.z===0&&(a[k]=z/2/Math.PI+.5)}function b(N){return Math.atan2(N.z,-N.x)}function S(N){return Math.atan2(-N.y,Math.sqrt(N.x*N.x+N.z*N.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ns=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pn("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let c=0,h=r-1,f;for(;c<=h;)if(s=Math.floor(c+(h-c)/2),f=n[s]-a,f<0)c=s+1;else if(f>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let d=n[s],g=n[s+1]-d,M=(a-d)/g;return(s+M)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),c=this.getPoint(r),h=e||(a.isVector2?new ce:new gt);return h.copy(c).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new gt,s=[],r=[],a=[],c=new gt,h=new In;for(let M=0;M<=t;M++){let y=M/t;s[M]=this.getTangentAt(y,new gt)}r[0]=new gt,a[0]=new gt;let f=Number.MAX_VALUE,d=Math.abs(s[0].x),x=Math.abs(s[0].y),g=Math.abs(s[0].z);d<=f&&(f=d,n.set(1,0,0)),x<=f&&(f=x,n.set(0,1,0)),g<=f&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),a[0].crossVectors(s[0],r[0]);for(let M=1;M<=t;M++){if(r[M]=r[M-1].clone(),a[M]=a[M-1].clone(),c.crossVectors(s[M-1],s[M]),c.length()>Number.EPSILON){c.normalize();let y=Math.acos(Qn(s[M-1].dot(s[M]),-1,1));r[M].applyMatrix4(h.makeRotationAxis(c,y))}a[M].crossVectors(s[M],r[M])}if(e===!0){let M=Math.acos(Qn(r[0].dot(r[t]),-1,1));M/=t,s[0].dot(c.crossVectors(r[0],r[t]))>0&&(M=-M);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],M*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},bo=class extends Ns{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,c=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=c,this.aRotation=h}getPoint(t,e=new ce){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(c),f=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let d=Math.cos(this.aRotation),x=Math.sin(this.aRotation),g=h-this.aX,M=f-this.aY;h=g*d-M*x+this.aX,f=g*x+M*d+this.aY}return n.set(h,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nh=class extends bo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ju(){let i=0,t=0,e=0,n=0;function s(r,a,c,h){i=r,t=c,e=-3*r+3*a-2*c-h,n=2*r-2*a+c+h}return{initCatmullRom:function(r,a,c,h,f){s(a,c,f*(c-r),f*(h-a))},initNonuniformCatmullRom:function(r,a,c,h,f,d,x){let g=(a-r)/f-(c-r)/(f+d)+(c-a)/d,M=(c-a)/d-(h-a)/(d+x)+(h-c)/x;g*=d,M*=d,s(a,c,g,M)},calc:function(r){let a=r*r,c=a*r;return i+t*r+e*a+n*c}}}var up=new gt,dp=new gt,hu=new ju,fu=new ju,uu=new ju,ih=class extends Ns{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new gt){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1);let f,d;this.closed||c>0?f=s[(c-1)%r]:(dp.subVectors(s[0],s[1]).add(s[0]),f=dp);let x=s[c%r],g=s[(c+1)%r];if(this.closed||c+2<r?d=s[(c+2)%r]:(up.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=up),this.curveType==="centripetal"||this.curveType==="chordal"){let M=this.curveType==="chordal"?.5:.25,y=Math.pow(f.distanceToSquared(x),M),D=Math.pow(x.distanceToSquared(g),M),b=Math.pow(g.distanceToSquared(d),M);D<1e-4&&(D=1),y<1e-4&&(y=D),b<1e-4&&(b=D),hu.initNonuniformCatmullRom(f.x,x.x,g.x,d.x,y,D,b),fu.initNonuniformCatmullRom(f.y,x.y,g.y,d.y,y,D,b),uu.initNonuniformCatmullRom(f.z,x.z,g.z,d.z,y,D,b)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(f.x,x.x,g.x,d.x,this.tension),fu.initCatmullRom(f.y,x.y,g.y,d.y,this.tension),uu.initCatmullRom(f.z,x.z,g.z,d.z,this.tension));return n.set(hu.calc(h),fu.calc(h),uu.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,c=i*i,h=i*c;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*c+r*i+e}function tg(i,t){let e=1-i;return e*e*t}function eg(i,t){return 2*(1-i)*i*t}function ng(i,t){return i*i*t}function el(i,t,e,n){return tg(i,t)+eg(i,e)+ng(i,n)}function ig(i,t){let e=1-i;return e*e*e*t}function sg(i,t){let e=1-i;return 3*e*e*i*t}function rg(i,t){return 3*(1-i)*i*i*t}function ag(i,t){return i*i*i*t}function nl(i,t,e,n,s){return ig(i,t)+sg(i,e)+rg(i,n)+ag(i,s)}var yl=class extends Ns{constructor(t=new ce,e=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ce){let n=e,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(nl(t,s.x,r.x,a.x,c.x),nl(t,s.y,r.y,a.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sh=class extends Ns{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(nl(t,s.x,r.x,a.x,c.x),nl(t,s.y,r.y,a.y,c.y),nl(t,s.z,r.z,a.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vl=class extends Ns{constructor(t=new ce,e=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ce){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ce){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rh=class extends Ns{constructor(t=new gt,e=new gt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends Ns{constructor(t=new ce,e=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ce){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(el(t,s.x,r.x,a.x),el(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ah=class extends Ns{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(el(t,s.x,r.x,a.x),el(t,s.y,r.y,a.y),el(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends Ns{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ce){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),c=r-a,h=s[a===0?a:a-1],f=s[a],d=s[a>s.length-2?s.length-1:a+1],x=s[a>s.length-3?s.length-1:a+2];return n.set(pp(c,h.x,f.x,d.x,x.x),pp(c,h.y,f.y,d.y,x.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ce().fromArray(s))}return this}},_u=Object.freeze({__proto__:null,ArcCurve:nh,CatmullRomCurve3:ih,CubicBezierCurve:yl,CubicBezierCurve3:sh,EllipseCurve:bo,LineCurve:vl,LineCurve3:rh,QuadraticBezierCurve:Ml,QuadraticBezierCurve3:ah,SplineCurve:bl}),oh=class extends Ns{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _u[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,c=this.curves[r],h=c.getLength(),f=h===0?0:1-a/h;return c.getPointAt(f,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(c);for(let f=0;f<h.length;f++){let d=h[f];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new _u[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ra=class extends oh{constructor(t){super(),this.type="Path",this.currentPoint=new ce,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vl(this.currentPoint.clone(),new ce(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ml(this.currentPoint.clone(),new ce(t,e),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let c=new yl(this.currentPoint.clone(),new ce(t,e),new ce(n,s),new ce(r,a));return this.curves.push(c),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new bl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,e+h,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,c,h){let f=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+f,e+d,n,s,r,a,c,h),this}absellipse(t,e,n,s,r,a,c,h){let f=new bo(t,e,n,s,r,a,c,h);if(this.curves.length>0){let x=f.getPoint(0);x.equals(this.currentPoint)||this.lineTo(x.x,x.y)}this.curves.push(f);let d=f.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ea=class extends Ra{constructor(t){super(t),this.uuid=la(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ra().fromJSON(s))}return this}};function og(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=d0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let c,h,f;if(n&&(r=ug(i,t,r,e)),i.length>80*e){c=i[0],h=i[1];let d=c,x=h;for(let g=e;g<s;g+=e){let M=i[g],y=i[g+1];M<c&&(c=M),y<h&&(h=y),M>d&&(d=M),y>x&&(x=y)}f=Math.max(d-c,x-h),f=f!==0?32767/f:0}return Sl(r,a,e,c,h,f,0),a}function d0(i,t,e,n,s){let r;if(s===Sg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=mp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=mp(a/n|0,i[a],i[a+1],r);return r&&So(r,r.next)&&(Tl(r),r=r.next),r}function Ca(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(So(e,e.next)||Bi(e.prev,e,e.next)===0)){if(Tl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sl(i,t,e,n,s,r,a){if(!i)return;!a&&r&&xg(i,n,s,r);let c=i;for(;i.prev!==i.next;){let h=i.prev,f=i.next;if(r?cg(i,n,s,r):lg(i)){t.push(h.i,i.i,f.i),Tl(i),i=f.next,c=f.next;continue}if(i=f,i===c){a?a===1?(i=hg(Ca(i),t),Sl(i,t,e,n,s,r,2)):a===2&&fg(i,t,e,n,s,r):Sl(Ca(i),t,e,n,s,r,1);break}}}function lg(i){let t=i.prev,e=i,n=i.next;if(Bi(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,c=t.y,h=e.y,f=n.y,d=Math.min(s,r,a),x=Math.min(c,h,f),g=Math.max(s,r,a),M=Math.max(c,h,f),y=n.next;for(;y!==t;){if(y.x>=d&&y.x<=g&&y.y>=x&&y.y<=M&&tl(s,c,r,h,a,f,y.x,y.y)&&Bi(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function cg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Bi(s,r,a)>=0)return!1;let c=s.x,h=r.x,f=a.x,d=s.y,x=r.y,g=a.y,M=Math.min(c,h,f),y=Math.min(d,x,g),D=Math.max(c,h,f),b=Math.max(d,x,g),S=yu(M,y,t,e,n),N=yu(D,b,t,e,n),k=i.prevZ,I=i.nextZ;for(;k&&k.z>=S&&I&&I.z<=N;){if(k.x>=M&&k.x<=D&&k.y>=y&&k.y<=b&&k!==s&&k!==a&&tl(c,d,h,x,f,g,k.x,k.y)&&Bi(k.prev,k,k.next)>=0||(k=k.prevZ,I.x>=M&&I.x<=D&&I.y>=y&&I.y<=b&&I!==s&&I!==a&&tl(c,d,h,x,f,g,I.x,I.y)&&Bi(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;k&&k.z>=S;){if(k.x>=M&&k.x<=D&&k.y>=y&&k.y<=b&&k!==s&&k!==a&&tl(c,d,h,x,f,g,k.x,k.y)&&Bi(k.prev,k,k.next)>=0)return!1;k=k.prevZ}for(;I&&I.z<=N;){if(I.x>=M&&I.x<=D&&I.y>=y&&I.y<=b&&I!==s&&I!==a&&tl(c,d,h,x,f,g,I.x,I.y)&&Bi(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function hg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!So(n,s)&&m0(n,e,e.next,s)&&wl(n,s)&&wl(s,n)&&(t.push(n.i,e.i,s.i),Tl(e),Tl(e.next),e=i=s),e=e.next}while(e!==i);return Ca(e)}function fg(i,t,e,n,s,r){let a=i;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&vg(a,c)){let h=g0(a,c);a=Ca(a,a.next),h=Ca(h,h.next),Sl(a,t,e,n,s,r,0),Sl(h,t,e,n,s,r,0);return}c=c.next}a=a.next}while(a!==i)}function ug(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let c=t[r]*n,h=r<a-1?t[r+1]*n:i.length,f=d0(i,c,h,n,!1);f===f.next&&(f.steiner=!0),s.push(yg(f))}s.sort(dg);for(let r=0;r<s.length;r++)e=pg(s[r],e);return e}function dg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function pg(i,t){let e=mg(i,t);if(!e)return t;let n=g0(e,i);return Ca(n,n.next),Ca(e,e.next)}function mg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(So(i,e))return e;do{if(So(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let x=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(x<=n&&x>r&&(r=x,a=e.x<e.next.x?e:e.next,x===n))return a}e=e.next}while(e!==t);if(!a)return null;let c=a,h=a.x,f=a.y,d=1/0;e=a;do{if(n>=e.x&&e.x>=h&&n!==e.x&&p0(s<f?n:r,s,h,f,s<f?r:n,s,e.x,e.y)){let x=Math.abs(s-e.y)/(n-e.x);wl(e,i)&&(x<d||x===d&&(e.x>a.x||e.x===a.x&&gg(a,e)))&&(a=e,d=x)}e=e.next}while(e!==c);return a}function gg(i,t){return Bi(i.prev,i,t.prev)<0&&Bi(t.next,i,i.next)<0}function xg(i,t,e,n){let s=i;do s.z===0&&(s.z=yu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_g(s)}function _g(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,c=0;for(let f=0;f<e&&(c++,a=a.nextZ,!!a);f++);let h=e;for(;c>0||h>0&&a;)c!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,c--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function yu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function yg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function p0(i,t,e,n,s,r,a,c){return(s-a)*(t-c)>=(i-a)*(r-c)&&(i-a)*(n-c)>=(e-a)*(t-c)&&(e-a)*(r-c)>=(s-a)*(n-c)}function tl(i,t,e,n,s,r,a,c){return!(i===a&&t===c)&&p0(i,t,e,n,s,r,a,c)}function vg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Mg(i,t)&&(wl(i,t)&&wl(t,i)&&bg(i,t)&&(Bi(i.prev,i,t.prev)||Bi(i,t.prev,t))||So(i,t)&&Bi(i.prev,i,i.next)>0&&Bi(t.prev,t,t.next)>0)}function Bi(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function So(i,t){return i.x===t.x&&i.y===t.y}function m0(i,t,e,n){let s=Dc(Bi(i,t,e)),r=Dc(Bi(i,t,n)),a=Dc(Bi(e,n,i)),c=Dc(Bi(e,n,t));return!!(s!==r&&a!==c||s===0&&Lc(i,e,t)||r===0&&Lc(i,n,t)||a===0&&Lc(e,i,n)||c===0&&Lc(e,t,n))}function Lc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Dc(i){return i>0?1:i<0?-1:0}function Mg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&m0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wl(i,t){return Bi(i.prev,i,i.next)<0?Bi(i,t,i.next)>=0&&Bi(i,i.prev,t)>=0:Bi(i,t,i.prev)<0||Bi(i,i.next,t)<0}function bg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function g0(i,t){let e=vu(i.i,i.x,i.y),n=vu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mp(i,t,e,n){let s=vu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Mu=class{static triangulate(t,e,n=2){return og(t,e,n)}},or=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gp(t),xp(n,t);let a=t.length;e.forEach(gp);for(let h=0;h<e.length;h++)s.push(a),a+=e[h].length,xp(n,e[h]);let c=Mu.triangulate(n,s);for(let h=0;h<c.length;h+=3)r.push(c.slice(h,h+3));return r}};function gp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Pa=class i extends $i{constructor(t=new ea([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let c=0,h=t.length;c<h;c++){let f=t[c];a(f)}this.setAttribute("position",new Un(s,3)),this.setAttribute("uv",new Un(r,2)),this.computeVertexNormals();function a(c){let h=[],f=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,x=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,M=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:M-.1,D=e.bevelOffset!==void 0?e.bevelOffset:0,b=e.bevelSegments!==void 0?e.bevelSegments:3,S=e.extrudePath,N=e.UVGenerator!==void 0?e.UVGenerator:wg,k,I=!1,z,F,m,O;if(S){k=S.getSpacedPoints(d),I=!0,g=!1;let Jt=S.isCatmullRomCurve3?S.closed:!1;z=S.computeFrenetFrames(d,Jt),F=new gt,m=new gt,O=new gt}g||(b=0,M=0,y=0,D=0);let nt=c.extractPoints(f),W=nt.shape,ct=nt.holes;!or.isClockWise(W)&&(W=W.reverse());for(let Jt=0,ve=ct.length;Jt<ve;Jt++){let fe=ct[Jt];or.isClockWise(fe)&&(ct[Jt]=fe.reverse())}function rt(Jt){let fe=10000000000000001e-36,$e=Jt[0];for(let Pe=1;Pe<=Jt.length;Pe++){let Tn=Pe%Jt.length,ln=Jt[Tn],Ln=ln.x-$e.x,Zn=ln.y-$e.y,ni=Ln*Ln+Zn*Zn,pt=Math.max(Math.abs(ln.x),Math.abs(ln.y),Math.abs($e.x),Math.abs($e.y)),Ri=fe*pt*pt;if(ni<=Ri){Jt.splice(Tn,1),Pe--;continue}$e=ln}}rt(W),ct.forEach(rt);let Rt=ct.length,Ot=W;for(let Jt=0;Jt<Rt;Jt++){let ve=ct[Jt];W=W.concat(ve)}function Ht(Jt,ve,fe){return ve||vn("ExtrudeGeometry: vec does not exist"),Jt.clone().addScaledVector(ve,fe)}let Nt=W.length;function Kt(Jt,ve,fe){let $e,Pe,Tn,ln=Jt.x-ve.x,Ln=Jt.y-ve.y,Zn=fe.x-Jt.x,ni=fe.y-Jt.y,pt=ln*ln+Ln*Ln,Ri=ln*ni-Ln*Zn;if(Math.abs(Ri)>Number.EPSILON){let qn=Math.sqrt(pt),hi=Math.sqrt(Zn*Zn+ni*ni),Ae=ve.x-Ln/qn,Je=ve.y+ln/qn,un=fe.x-ni/hi,xn=fe.y+Zn/hi,G=((un-Ae)*ni-(xn-Je)*Zn)/(ln*ni-Ln*Zn);$e=Ae+ln*G-Jt.x,Pe=Je+Ln*G-Jt.y;let P=$e*$e+Pe*Pe;if(P<=2)return new ce($e,Pe);Tn=Math.sqrt(P/2)}else{let qn=!1;ln>Number.EPSILON?Zn>Number.EPSILON&&(qn=!0):ln<-Number.EPSILON?Zn<-Number.EPSILON&&(qn=!0):Math.sign(Ln)===Math.sign(ni)&&(qn=!0),qn?($e=-Ln,Pe=ln,Tn=Math.sqrt(pt)):($e=ln,Pe=Ln,Tn=Math.sqrt(pt/2))}return new ce($e/Tn,Pe/Tn)}let zt=[];for(let Jt=0,ve=Ot.length,fe=ve-1,$e=Jt+1;Jt<ve;Jt++,fe++,$e++)fe===ve&&(fe=0),$e===ve&&($e=0),zt[Jt]=Kt(Ot[Jt],Ot[fe],Ot[$e]);let $t=[],de,Bt=zt.concat();for(let Jt=0,ve=Rt;Jt<ve;Jt++){let fe=ct[Jt];de=[];for(let $e=0,Pe=fe.length,Tn=Pe-1,ln=$e+1;$e<Pe;$e++,Tn++,ln++)Tn===Pe&&(Tn=0),ln===Pe&&(ln=0),de[$e]=Kt(fe[$e],fe[Tn],fe[ln]);$t.push(de),Bt=Bt.concat(de)}let Mn;if(b===0)Mn=or.triangulateShape(Ot,ct);else{let Jt=[],ve=[];for(let fe=0;fe<b;fe++){let $e=fe/b,Pe=M*Math.cos($e*Math.PI/2),Tn=y*Math.sin($e*Math.PI/2)+D;for(let ln=0,Ln=Ot.length;ln<Ln;ln++){let Zn=Ht(Ot[ln],zt[ln],Tn);Te(Zn.x,Zn.y,-Pe),$e===0&&Jt.push(Zn)}for(let ln=0,Ln=Rt;ln<Ln;ln++){let Zn=ct[ln];de=$t[ln];let ni=[];for(let pt=0,Ri=Zn.length;pt<Ri;pt++){let qn=Ht(Zn[pt],de[pt],Tn);Te(qn.x,qn.y,-Pe),$e===0&&ni.push(qn)}$e===0&&ve.push(ni)}}Mn=or.triangulateShape(Jt,ve)}let kt=Mn.length,pe=y+D;for(let Jt=0;Jt<Nt;Jt++){let ve=g?Ht(W[Jt],Bt[Jt],pe):W[Jt];I?(m.copy(z.normals[0]).multiplyScalar(ve.x),F.copy(z.binormals[0]).multiplyScalar(ve.y),O.copy(k[0]).add(m).add(F),Te(O.x,O.y,O.z)):Te(ve.x,ve.y,0)}for(let Jt=1;Jt<=d;Jt++)for(let ve=0;ve<Nt;ve++){let fe=g?Ht(W[ve],Bt[ve],pe):W[ve];I?(m.copy(z.normals[Jt]).multiplyScalar(fe.x),F.copy(z.binormals[Jt]).multiplyScalar(fe.y),O.copy(k[Jt]).add(m).add(F),Te(O.x,O.y,O.z)):Te(fe.x,fe.y,x/d*Jt)}for(let Jt=b-1;Jt>=0;Jt--){let ve=Jt/b,fe=M*Math.cos(ve*Math.PI/2),$e=y*Math.sin(ve*Math.PI/2)+D;for(let Pe=0,Tn=Ot.length;Pe<Tn;Pe++){let ln=Ht(Ot[Pe],zt[Pe],$e);Te(ln.x,ln.y,x+fe)}for(let Pe=0,Tn=ct.length;Pe<Tn;Pe++){let ln=ct[Pe];de=$t[Pe];for(let Ln=0,Zn=ln.length;Ln<Zn;Ln++){let ni=Ht(ln[Ln],de[Ln],$e);I?Te(ni.x,ni.y+k[d-1].y,k[d-1].x+fe):Te(ni.x,ni.y,x+fe)}}}ye(),Qe();function ye(){let Jt=s.length/3;if(g){let ve=0,fe=Nt*ve;for(let $e=0;$e<kt;$e++){let Pe=Mn[$e];jn(Pe[2]+fe,Pe[1]+fe,Pe[0]+fe)}ve=d+b*2,fe=Nt*ve;for(let $e=0;$e<kt;$e++){let Pe=Mn[$e];jn(Pe[0]+fe,Pe[1]+fe,Pe[2]+fe)}}else{for(let ve=0;ve<kt;ve++){let fe=Mn[ve];jn(fe[2],fe[1],fe[0])}for(let ve=0;ve<kt;ve++){let fe=Mn[ve];jn(fe[0]+Nt*d,fe[1]+Nt*d,fe[2]+Nt*d)}}n.addGroup(Jt,s.length/3-Jt,0)}function Qe(){let Jt=s.length/3,ve=0;ge(Ot,ve),ve+=Ot.length;for(let fe=0,$e=ct.length;fe<$e;fe++){let Pe=ct[fe];ge(Pe,ve),ve+=Pe.length}n.addGroup(Jt,s.length/3-Jt,1)}function ge(Jt,ve){let fe=Jt.length;for(;--fe>=0;){let $e=fe,Pe=fe-1;Pe<0&&(Pe=Jt.length-1);for(let Tn=0,ln=d+b*2;Tn<ln;Tn++){let Ln=Nt*Tn,Zn=Nt*(Tn+1),ni=ve+$e+Ln,pt=ve+Pe+Ln,Ri=ve+Pe+Zn,qn=ve+$e+Zn;dn(ni,pt,Ri,qn)}}}function Te(Jt,ve,fe){h.push(Jt),h.push(ve),h.push(fe)}function jn(Jt,ve,fe){Hn(Jt),Hn(ve),Hn(fe);let $e=s.length/3,Pe=N.generateTopUV(n,s,$e-3,$e-2,$e-1);pn(Pe[0]),pn(Pe[1]),pn(Pe[2])}function dn(Jt,ve,fe,$e){Hn(Jt),Hn(ve),Hn($e),Hn(ve),Hn(fe),Hn($e);let Pe=s.length/3,Tn=N.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);pn(Tn[0]),pn(Tn[1]),pn(Tn[3]),pn(Tn[1]),pn(Tn[2]),pn(Tn[3])}function Hn(Jt){s.push(h[Jt*3+0]),s.push(h[Jt*3+1]),s.push(h[Jt*3+2])}function pn(Jt){r.push(Jt.x),r.push(Jt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let c=e[t.shapes[r]];n.push(c)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _u[s.type]().fromJSON(s)),new i(n,t.options)}},wg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],c=t[n*3],h=t[n*3+1],f=t[s*3],d=t[s*3+1];return[new ce(r,a),new ce(c,h),new ce(f,d)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],c=t[e*3+1],h=t[e*3+2],f=t[n*3],d=t[n*3+1],x=t[n*3+2],g=t[s*3],M=t[s*3+1],y=t[s*3+2],D=t[r*3],b=t[r*3+1],S=t[r*3+2];return Math.abs(c-d)<Math.abs(a-f)?[new ce(a,1-h),new ce(f,1-x),new ce(g,1-y),new ce(D,1-S)]:[new ce(c,1-h),new ce(d,1-x),new ce(M,1-y),new ce(b,1-S)]}};function Tg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Al=class i extends eh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ia=class i extends $i{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,c=Math.floor(n),h=Math.floor(s),f=c+1,d=h+1,x=t/c,g=e/h,M=[],y=[],D=[],b=[];for(let S=0;S<d;S++){let N=S*g-a;for(let k=0;k<f;k++){let I=k*x-r;y.push(I,-N,0),D.push(0,0,1),b.push(k/c),b.push(1-S/h)}}for(let S=0;S<h;S++)for(let N=0;N<c;N++){let k=N+f*S,I=N+f*(S+1),z=N+1+f*(S+1),F=N+1+f*S;M.push(k,I,F),M.push(I,z,F)}this.setIndex(M),this.setAttribute("position",new Un(y,3)),this.setAttribute("normal",new Un(D,3)),this.setAttribute("uv",new Un(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},El=class i extends $i{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let c=[],h=[],f=[],d=[],x=t,g=(e-t)/s,M=new gt,y=new ce;for(let D=0;D<=s;D++){for(let b=0;b<=n;b++){let S=r+b/n*a;M.x=x*Math.cos(S),M.y=x*Math.sin(S),h.push(M.x,M.y,M.z),f.push(0,0,1),y.x=(M.x/e+1)/2,y.y=(M.y/e+1)/2,d.push(y.x,y.y)}x+=g}for(let D=0;D<s;D++){let b=D*(n+1);for(let S=0;S<n;S++){let N=S+b,k=N,I=N+n+1,z=N+n+2,F=N+1;c.push(k,I,F),c.push(I,z,F)}}this.setIndex(c),this.setAttribute("position",new Un(h,3)),this.setAttribute("normal",new Un(f,3)),this.setAttribute("uv",new Un(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qs=class i extends $i{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+c,Math.PI),f=0,d=[],x=new gt,g=new gt,M=[],y=[],D=[],b=[];for(let S=0;S<=n;S++){let N=[],k=S/n,I=a+k*c,z=t*Math.cos(I),F=Math.sqrt(t*t-z*z),m=0;S===0&&a===0?m=.5/e:S===n&&h===Math.PI&&(m=-.5/e);for(let O=0;O<=e;O++){let nt=O/e,W=s+nt*r;x.x=-F*Math.cos(W),x.y=z,x.z=F*Math.sin(W),y.push(x.x,x.y,x.z),g.copy(x).normalize(),D.push(g.x,g.y,g.z),b.push(nt+m,1-k),N.push(f++)}d.push(N)}for(let S=0;S<n;S++)for(let N=0;N<e;N++){let k=d[S][N+1],I=d[S][N],z=d[S+1][N],F=d[S+1][N+1];(S!==0||a>0)&&M.push(k,I,F),(S!==n-1||h<Math.PI)&&M.push(I,z,F)}this.setIndex(M),this.setAttribute("position",new Un(y,3)),this.setAttribute("normal",new Un(D,3)),this.setAttribute("uv",new Un(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ba(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_p(s))s.isRenderTargetTexture?(Pn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_p(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gs(i){let t={};for(let e=0;e<i.length;e++){let n=Ba(i[e]);for(let s in n)t[s]=n[s]}return t}function _p(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ei.workingColorSpace}var x0={clone:Ba,merge:gs},Eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ys=class extends vr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eg,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ba(t.uniforms),this.uniformsGroups=Ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vn().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _i().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new In().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},lh=class extends Ys{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zr=class extends vr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Di=class extends vr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.combine=Sh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ch=class extends vr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hh=class extends vr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Nc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var na=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let c=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(n=2,r=c);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let c=n+a>>>1;t<e[c]?a=c:n=c+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fh=class extends na{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,c=s[r],h=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case gu:r=t,c=2*e-n;break;case xu:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=n}if(h===void 0)switch(this.getSettings_().endingEnd){case gu:a=t,h=2*n-e;break;case xu:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let f=(n-e)*.5,d=this.valueSize;this._weightPrev=f/(e-c),this._weightNext=f/(h-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,f=h-c,d=this._offsetPrev,x=this._offsetNext,g=this._weightPrev,M=this._weightNext,y=(n-e)/(s-e),D=y*y,b=D*y,S=-g*b+2*g*D-g*y,N=(1+g)*b+(-1.5-2*g)*D+(-.5+g)*y+1,k=(-1-M)*b+(1.5+M)*D+.5*y,I=M*b-M*D;for(let z=0;z!==c;++z)r[z]=S*a[d+z]+N*a[f+z]+k*a[h+z]+I*a[x+z];return r}},uh=class extends na{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,f=h-c,d=(n-e)/(s-e),x=1-d;for(let g=0;g!==c;++g)r[g]=a[f+g]*x+a[h+g]*d;return r}},dh=class extends na{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ph=class extends na{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,f=h-c,d=this.inTangents,x=this.outTangents;if(!d||!x){let y=(n-e)/(s-e),D=1-y;for(let b=0;b!==c;++b)r[b]=a[f+b]*D+a[h+b]*y;return r}let g=c*2,M=t-1;for(let y=0;y!==c;++y){let D=a[f+y],b=a[h+y],S=M*g+y*2,N=x[S],k=x[S+1],I=t*g+y*2,z=d[I],F=d[I+1],m=Pg(n,e,N,z,s);r[y]=_0(m,D,k,F,b)}return r}};function _0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Cg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let c=_0(r,t,e,n,s)-i;if(Math.abs(c)<1e-10)break;let h=Cg(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-c/h))}return r}var Us=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lo(e,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lo(t.times,Array),values:lo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Nc(t.settings)&&(n.settings={inTangents:lo(t.settings.inTangents,Array),outTangents:lo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ph(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case il:e=this.InterpolantFactoryMethodDiscrete;break;case Zc:e=this.InterpolantFactoryMethodLinear;break;case Bc:e=this.InterpolantFactoryMethodSmooth;break;case pu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pn("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return il;case this.InterpolantFactoryMethodLinear:return Zc;case this.InterpolantFactoryMethodSmooth:return Bc;case this.InterpolantFactoryMethodBezier:return pu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Nc(this.settings)&&(yp(this.settings.inTangents,t),yp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Nc(this.settings)&&(vp(this.settings.inTangents,t),vp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(vn("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(vn("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==r;c++){let h=n[c];if(typeof h=="number"&&isNaN(h)){vn("KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(a!==null&&a>h){vn("KeyframeTrack: Out of order keys.",this,c,h,a),t=!1;break}a=h}if(s!==void 0&&Lm(s))for(let c=0,h=s.length;c!==h;++c){let f=s[c];if(isNaN(f)){vn("KeyframeTrack: Value is not a valid number.",this,c,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bc,r=t.length-1,a=1;for(let c=1;c<r;++c){let h=!1,f=t[c],d=t[c+1];if(f!==d&&(c!==1||f!==t[0]))if(s)h=!0;else{let x=c*n,g=x-n,M=x+n;for(let y=0;y!==n;++y){let D=e[x+y];if(D!==e[g+y]||D!==e[M+y]){h=!0;break}}}if(h){if(c!==a){t[a]=t[c];let x=c*n,g=a*n;for(let M=0;M!==n;++M)e[g+M]=e[x+M]}++a}}if(r>0){t[a]=t[r];for(let c=r*n,h=a*n,f=0;f!==n;++f)e[h+f]=e[c+f];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Nc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Us.prototype.ValueTypeName="";Us.prototype.TimeBufferType=Float32Array;Us.prototype.ValueBufferType=Float32Array;Us.prototype.DefaultInterpolation=Zc;var ia=class extends Us{constructor(t,e,n){super(t,e,n)}};ia.prototype.ValueTypeName="bool";ia.prototype.ValueBufferType=Array;ia.prototype.DefaultInterpolation=il;ia.prototype.InterpolantFactoryMethodLinear=void 0;ia.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}};mh.prototype.ValueTypeName="color";var gh=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}};gh.prototype.ValueTypeName="number";var xh=class extends na{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=(n-e)/(s-e),f=t*c;for(let d=f+c;f!==d;f+=4)ji.slerpFlat(r,0,a,f-c,a,f,h);return r}},Rl=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xh(this.times,this.values,this.getValueSize(),t)}};Rl.prototype.ValueTypeName="quaternion";Rl.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Us{constructor(t,e,n){super(t,e,n)}};sa.prototype.ValueTypeName="string";sa.prototype.ValueBufferType=Array;sa.prototype.DefaultInterpolation=il;sa.prototype.InterpolantFactoryMethodLinear=void 0;sa.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}};_h.prototype.ValueTypeName="vector";var yh=class{constructor(t,e,n){let s=this,r=!1,a=0,c=0,h,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){c++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,c),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,x){return f.push(d,x),this},this.removeHandler=function(d){let x=f.indexOf(d);return x!==-1&&f.splice(x,2),this},this.getHandler=function(d){for(let x=0,g=f.length;x<g;x+=2){let M=f[x],y=f[x+1];if(M.global&&(M.lastIndex=0),M.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},y0=new yh,vh=class{constructor(t){this.manager=t!==void 0?t:y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cl=class extends As{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vn(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Pl=class extends Cl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(As.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},du=new In,Mp=new gt,bp=new gt,Mh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Rs,this.map=null,this.mapPass=null,this.matrix=new In,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new _i(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mp),bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){du.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(du,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,h=s?s.x/r.x:0,f=s?s.y/r.y:0;t.coordinateSystem===po||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*c,0,.5*c+f,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*c,0,.5*c+f,0,0,.5,.5,0,0,0,1),e.multiply(du)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uc=new gt,Fc=new ji,mr=new gt,Il=class extends As{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new In,this.projectionMatrix=new In,this.projectionMatrixInverse=new In,this.coordinateSystem=Hs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Uc,Fc,mr),mr.x===1&&mr.y===1&&mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Fc,mr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Uc,Fc,mr),mr.x===1&&mr.y===1&&mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Fc,mr.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qr=new gt,Sp=new ce,wp=new ce,ws=class extends Il{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$c*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $c*2*Math.atan(Math.tan(kf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qr.x,Qr.y).multiplyScalar(-t/Qr.z),Qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qr.x,Qr.y).multiplyScalar(-t/Qr.z)}getViewSize(t,e){return this.getViewBounds(t,Sp,wp),e.subVectors(wp,Sp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kf*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,f=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/f,s*=a.width/h,n*=a.height/f}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ll=class extends Il{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,c=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,a=r+f*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bu=class extends Mh{constructor(){super(new Ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dl=class extends Cl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(As.DEFAULT_UP),this.updateMatrix(),this.target=new As,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var co=-90,ho=1,wo=class extends As{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ws(co,ho,t,e);s.layers=this.layers,this.add(s);let r=new ws(co,ho,t,e);r.layers=this.layers,this.add(r);let a=new ws(co,ho,t,e);a.layers=this.layers,this.add(a);let c=new ws(co,ho,t,e);c.layers=this.layers,this.add(c);let h=new ws(co,ho,t,e);h.layers=this.layers,this.add(h);let f=new ws(co,ho,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,c,h]=e;for(let f of e)this.remove(f);if(t===Hs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,h,f,d]=this.children,x=t.getRenderTarget(),g=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let D=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;t.isWebGLRenderer===!0?b=t.state.buffers.depth.getReversed():b=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,3,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),n.texture.mipmapsAutoUpdate=D,t.setRenderTarget(n,5,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(x,g,M),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},bh=class extends ws{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var td="\\[\\]\\.:\\/",Ig=new RegExp("["+td+"]","g"),ed="[^"+td+"]",Lg="[^"+td.replace("\\.","")+"]",Dg=/((?:WC+[\/:])*)/.source.replace("WC",ed),Ng=/(WCOD+)?/.source.replace("WCOD",Lg),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ed),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ed),Og=new RegExp("^"+Dg+Ng+Ug+Fg+"$"),Bg=["material","materials","bones","map"],Oc=["__proto__","constructor","prototype"],Su=class{constructor(t,e,n){let s=n||Ii.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ii=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(t){let e=Og.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===e||c.uuid===e)return c;let h=n(c.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pn("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oc.includes(n)||Oc.includes(e.objectIndex)||Oc.includes(s)||Oc.includes(r)){vn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=e.objectIndex;switch(n){case"materials":if(!t.material){vn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){vn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){vn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){vn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){vn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){vn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(f!==void 0){if(t[f]===void 0){vn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let a=t[s];if(a===void 0){let f=e.nodeName;vn("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){vn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){vn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){vn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ii.Composite=Su;Ii.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ii.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ii.prototype.GetterByBindingType=[Ii.prototype._getValue_direct,Ii.prototype._getValue_array,Ii.prototype._getValue_arrayElement,Ii.prototype._getValue_toArray];Ii.prototype.SetterByBindingTypeAndVersioning=[[Ii.prototype._setValue_direct,Ii.prototype._setValue_direct_setNeedsUpdate,Ii.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ii.prototype._setValue_array,Ii.prototype._setValue_array_setNeedsUpdate,Ii.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ii.prototype._setValue_arrayElement,Ii.prototype._setValue_arrayElement_setNeedsUpdate,Ii.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ii.prototype._setValue_fromArray,Ii.prototype._setValue_fromArray_setNeedsUpdate,Ii.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k2=new Float32Array(1);var Tp=new In,La=class{constructor(t,e,n=0,s=1/0){this.ray=new pl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):vn("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tp),this}intersectObject(t,e=!0,n=[]){return wu(t,this,n,e),n.sort(Ap),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)wu(t[s],this,n,e);return n.sort(Ap),n}};function Ap(i,t){return i.distance-t.distance}function wu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,c=r.length;a<c;a++)wu(r[a],t,e,!0)}}var Tu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function nd(i,t,e,n){let s=zg(n);switch(e){case Wu:return i*t;case Rh:return i*t/s.components*s.byteLength;case Ch:return i*t/s.components*s.byteLength;case oa:return i*t*2/s.components*s.byteLength;case Ph:return i*t*2/s.components*s.byteLength;case Xu:return i*t*3/s.components*s.byteLength;case hr:return i*t*4/s.components*s.byteLength;case Ih:return i*t*4/s.components*s.byteLength;case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zl:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dh:case Uh:return Math.max(i,16)*Math.max(t,8)/4;case Lh:case Nh:return Math.max(i,8)*Math.max(t,8)/2;case Fh:case Oh:case zh:case kh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bh:case Gl:case Gh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $h:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ef:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nf:case sf:case rf:return Math.ceil(i/4)*Math.ceil(t/4)*16;case af:case of:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vl:case lf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zg(i){switch(i){case Rs:case ku:return{byteLength:1,components:1};case Eo:case Gu:case cr:return{byteLength:2,components:1};case Ah:case Eh:return{byteLength:2,components:4};case lr:case Th:case Fs:return{byteLength:4,components:1};case Vu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function G0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gg(i){let t=new WeakMap;function e(h,f){let d=h.array,x=h.usage,g=d.byteLength,M=i.createBuffer();i.bindBuffer(f,M),i.bufferData(f,d,x),h.onUploadCallback();let y;if(d instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)y=i.HALF_FLOAT;else if(d instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=i.SHORT;else if(d instanceof Uint32Array)y=i.UNSIGNED_INT;else if(d instanceof Int32Array)y=i.INT;else if(d instanceof Int8Array)y=i.BYTE;else if(d instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:M,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:g}}function n(h,f,d){let x=f.array,g=f.updateRanges;if(i.bindBuffer(d,h),g.length===0)i.bufferSubData(d,0,x);else{g.sort(s);let M=0;for(let y=1;y<g.length;y++){let D=g[M],b=g[y];b.start<=D.start+D.count+1?D.count=Math.max(D.count,b.start+b.count-D.start):(++M,g[M]=b)}g.length=M+1;for(let y=0,D=g.length;y<D;y++){let b=g[y];i.bufferSubData(d,b.start*x.BYTES_PER_ELEMENT,x,b.start,b.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(h,f){return h.start-f.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=t.get(h);f&&(i.deleteBuffer(f.buffer),t.delete(h))}function c(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let x=t.get(h);(!x||x.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=t.get(h);if(d===void 0)t.set(h,e(h,f));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,h,f),d.version=h.version}}return{get:r,remove:a,update:c}}var Vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zg=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e1=`#ifdef USE_IRIDESCENCE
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
#endif`,n1=`#ifdef USE_BUMPMAP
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,h1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,f1=`#define PI 3.141592653589793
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
} // validated`,u1=`vec3 transformedNormal = objectNormal;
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
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x1="gl_FragColor = linearToOutputTexel( gl_FragColor );",_1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R1=`#ifdef USE_GRADIENTMAP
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
}`,C1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,D1=`#ifdef USE_ANISOTROPY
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
#endif`,N1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B1=`PhysicalMaterial material;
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
#endif`,z1=`uniform sampler2D dfgLUT;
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
}`,k1=`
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
#endif`,G1=`#if defined( RE_IndirectDiffuse )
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
#endif`,V1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,W1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K1=`#if defined( USE_POINTS_UV )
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
#endif`,j1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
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
#endif`,nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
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
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hx=`#ifdef USE_NORMALMAP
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
#endif`,fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform float backgroundBlurriness;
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`#include <common>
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
}`,Zx=`#if DEPTH_PACKING == 3200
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
}`,$x=`#define DISTANCE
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
}`,Jx=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,t_=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define MATCAP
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
}`,a_=`#define MATCAP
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
}`,o_=`#define NORMAL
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
}`,l_=`#define NORMAL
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
}`,c_=`#define PHONG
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
}`,h_=`#define PHONG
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
}`,f_=`#define STANDARD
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
}`,u_=`#define STANDARD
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
}`,d_=`#define TOON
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
}`,p_=`#define TOON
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
}`,m_=`uniform float size;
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,__=`uniform vec3 color;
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
}`,y_=`uniform float rotation;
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
}`,v_=`uniform vec3 diffuse;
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
}`,Yn={alphahash_fragment:Vg,alphahash_pars_fragment:Hg,alphamap_fragment:Wg,alphamap_pars_fragment:Xg,alphatest_fragment:qg,alphatest_pars_fragment:Yg,aomap_fragment:Zg,aomap_pars_fragment:$g,batching_pars_vertex:Jg,batching_vertex:Kg,begin_vertex:jg,beginnormal_vertex:Qg,bsdfs:t1,iridescence_fragment:e1,bumpmap_pars_fragment:n1,clipping_planes_fragment:i1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:r1,clipping_planes_vertex:a1,color_fragment:o1,color_pars_fragment:l1,color_pars_vertex:c1,color_vertex:h1,common:f1,defaultnormal_vertex:u1,displacementmap_pars_vertex:d1,displacementmap_vertex:p1,emissivemap_fragment:m1,emissivemap_pars_fragment:g1,colorspace_fragment:x1,colorspace_pars_fragment:_1,envmap_fragment:y1,envmap_common_pars_fragment:v1,envmap_pars_fragment:M1,envmap_pars_vertex:b1,envmap_physical_pars_fragment:D1,envmap_vertex:S1,fog_vertex:w1,fog_pars_vertex:T1,fog_fragment:A1,fog_pars_fragment:E1,gradientmap_pars_fragment:R1,lightmap_pars_fragment:C1,lights_lambert_fragment:P1,lights_lambert_pars_fragment:I1,lights_pars_begin:L1,lights_toon_fragment:N1,lights_toon_pars_fragment:U1,lights_phong_fragment:F1,lights_phong_pars_fragment:O1,lights_physical_fragment:B1,lights_physical_pars_fragment:z1,lights_fragment_begin:k1,lights_fragment_maps:G1,lights_fragment_end:V1,lightprobes_pars_fragment:H1,logdepthbuf_fragment:W1,logdepthbuf_pars_fragment:X1,logdepthbuf_pars_vertex:q1,logdepthbuf_vertex:Y1,map_fragment:Z1,map_pars_fragment:$1,map_particle_fragment:J1,map_particle_pars_fragment:K1,metalnessmap_fragment:j1,metalnessmap_pars_fragment:Q1,morphinstance_vertex:tx,morphcolor_vertex:ex,morphnormal_vertex:nx,morphtarget_pars_vertex:ix,morphtarget_vertex:sx,normal_fragment_begin:rx,normal_fragment_maps:ax,normal_pars_fragment:ox,normal_pars_vertex:lx,normal_vertex:cx,normalmap_pars_fragment:hx,clearcoat_normal_fragment_begin:fx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:dx,iridescence_pars_fragment:px,opaque_fragment:mx,packing:gx,premultiplied_alpha_fragment:xx,project_vertex:_x,dithering_fragment:yx,dithering_pars_fragment:vx,roughnessmap_fragment:Mx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:wx,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ax,skinbase_vertex:Ex,skinning_pars_vertex:Rx,skinning_vertex:Cx,skinnormal_vertex:Px,specularmap_fragment:Ix,specularmap_pars_fragment:Lx,tonemapping_fragment:Dx,tonemapping_pars_fragment:Nx,transmission_fragment:Ux,transmission_pars_fragment:Fx,uv_pars_fragment:Ox,uv_pars_vertex:Bx,uv_vertex:zx,worldpos_vertex:kx,background_vert:Gx,background_frag:Vx,backgroundCube_vert:Hx,backgroundCube_frag:Wx,cube_vert:Xx,cube_frag:qx,depth_vert:Yx,depth_frag:Zx,distance_vert:$x,distance_frag:Jx,equirect_vert:Kx,equirect_frag:jx,linedashed_vert:Qx,linedashed_frag:t_,meshbasic_vert:e_,meshbasic_frag:n_,meshlambert_vert:i_,meshlambert_frag:s_,meshmatcap_vert:r_,meshmatcap_frag:a_,meshnormal_vert:o_,meshnormal_frag:l_,meshphong_vert:c_,meshphong_frag:h_,meshphysical_vert:f_,meshphysical_frag:u_,meshtoon_vert:d_,meshtoon_frag:p_,points_vert:m_,points_frag:g_,shadow_vert:x_,shadow_frag:__,sprite_vert:y_,sprite_frag:v_},ql=class extends Ls{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mr(5,5,5),r=new Ys({name:"CubemapFromEquirect",uniforms:Ba(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fs,blending:Na});r.uniforms.tEquirect.value=e;let a=new yi(s,r),c=e.minFilter;return e.minFilter===Fa&&(e.minFilter=hs),new wo(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},df=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wo(1,10,null),this._boxMesh=new yi(new Mr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===kr||t.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=M0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=v0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=M0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pf(i,t,e){return new ql(i,{minFilter:Fa,generateMipmaps:t,type:cr,colorSpace:sl,depthBuffer:e})}function Po(i,t,e){return new Ys({name:i,uniforms:t,vertexShader:Yn.cube_vert,fragmentShader:e,side:fs,blending:Na,depthTest:!1,depthWrite:!1})}function v0(i){return Po(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function M0(i){return Po(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var M_=256,b0=256,b_=512,rd=class{constructor(t){this._cubeMapGenerator=new df(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(cf(6/r),16),M_),c=Math.min(2*a,b0),h=2/c,f=2/a,d=Math.max(Math.sqrt(Math.max(r*r-f*f/3-h*h/6,0)),.25*f);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pf(a,!1,!1),n.texture.minFilter=hs);let x=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=S_());let g=this._blurMaterial.uniforms;return g.envMap.value=x.texture,g.falloff.value=-.5/(d*d),g.level.value=Math.log2(x.width/c),g.sourceSize.value=c,g.radius.value=a>16?Math.ceil(4*d/h):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===kr||t.mapping===aa?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(cf(s),b0),b_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function S_(){return Po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xe={common:{diffuse:{value:new Vn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fn},alphaMap:{value:null},alphaMapTransform:{value:new Fn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fn}},envmap:{envMap:{value:null},envMapRotation:{value:new Fn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fn},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fn},alphaTest:{value:0},uvTransform:{value:new Fn}},sprite:{diffuse:{value:new Vn(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fn},alphaMap:{value:null},alphaMapTransform:{value:new Fn},alphaTest:{value:0}}},Ar={basic:{uniforms:gs([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Yn.meshbasic_vert,fragmentShader:Yn.meshbasic_frag},lambert:{uniforms:gs([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Vn(0)},envMapIntensity:{value:1}}]),vertexShader:Yn.meshlambert_vert,fragmentShader:Yn.meshlambert_frag},phong:{uniforms:gs([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Vn(0)},specular:{value:new Vn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yn.meshphong_vert,fragmentShader:Yn.meshphong_frag},standard:{uniforms:gs([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Vn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yn.meshphysical_vert,fragmentShader:Yn.meshphysical_frag},toon:{uniforms:gs([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Vn(0)}}]),vertexShader:Yn.meshtoon_vert,fragmentShader:Yn.meshtoon_frag},matcap:{uniforms:gs([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Yn.meshmatcap_vert,fragmentShader:Yn.meshmatcap_frag},points:{uniforms:gs([Xe.points,Xe.fog]),vertexShader:Yn.points_vert,fragmentShader:Yn.points_frag},dashed:{uniforms:gs([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yn.linedashed_vert,fragmentShader:Yn.linedashed_frag},depth:{uniforms:gs([Xe.common,Xe.displacementmap]),vertexShader:Yn.depth_vert,fragmentShader:Yn.depth_frag},normal:{uniforms:gs([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Yn.meshnormal_vert,fragmentShader:Yn.meshnormal_frag},sprite:{uniforms:gs([Xe.sprite,Xe.fog]),vertexShader:Yn.sprite_vert,fragmentShader:Yn.sprite_frag},background:{uniforms:{uvTransform:{value:new Fn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yn.background_vert,fragmentShader:Yn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fn}},vertexShader:Yn.backgroundCube_vert,fragmentShader:Yn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yn.cube_vert,fragmentShader:Yn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yn.equirect_vert,fragmentShader:Yn.equirect_frag},distance:{uniforms:gs([Xe.common,Xe.displacementmap,{referencePosition:{value:new gt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yn.distance_vert,fragmentShader:Yn.distance_frag},shadow:{uniforms:gs([Xe.lights,Xe.fog,{color:{value:new Vn(0)},opacity:{value:1}}]),vertexShader:Yn.shadow_vert,fragmentShader:Yn.shadow_frag}};Ar.physical={uniforms:gs([Ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fn},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fn},sheen:{value:0},sheenColor:{value:new Vn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fn},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fn},attenuationDistance:{value:0},attenuationColor:{value:new Vn(0)},specularColor:{value:new Vn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fn},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fn}}]),vertexShader:Yn.meshphysical_vert,fragmentShader:Yn.meshphysical_frag};var ff={r:0,b:0,g:0},w_=new In,V0=new Fn;V0.set(-1,0,0,0,1,0,0,0,1);function T_(i,t,e,n,s,r){let a=new Vn(0),c=s===!0?0:1,h,f,d=null,x=0,g=null,M=new WeakMap,y=null;function D(z){let F=z.isScene===!0?z.background:null;if(F&&F.isTexture){let m=F.mapping;(m===kr||m===aa||m===Ul||m===Fl)&&z.backgroundBlurriness>0&&F.isPMREMTexture===!1?F=b(z):F=t.get(F)}return F}function b(z){let F=z.background,m=M.get(z);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},M.set(z,m));let O=z.backgroundBlurriness;if(m.texture!==F||m.version!==F.pmremVersion||m.blurriness!==O){let nt=F.image;if(!(nt&&(F.isCubeTexture===!0?nt.length===6&&nt.includes(void 0)===!1:nt.height>0)))return null;y===null&&(y=new rd(i)),m.renderTarget=y.fromTexture(F,O,m.renderTarget),m.texture!==F&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),F.addEventListener("dispose",m.onTextureDispose),m.texture=F),m.version=F.pmremVersion,m.blurriness=O}return m.renderTarget.texture}function S(z){let F=!1,m=D(z);m===null?k(a,c):m&&m.isColor&&(k(m,1),F=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?e.buffers.color.setClear(0,0,0,1,r):O==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||F)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function N(z,F){let m=D(F);m&&m.isCubeTexture?(f===void 0&&(f=new yi(new Mr(1,1,1),new Ys({name:"BackgroundCubeMaterial",uniforms:Ba(Ar.backgroundCube.uniforms),vertexShader:Ar.backgroundCube.vertexShader,fragmentShader:Ar.backgroundCube.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(O,nt,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=m,f.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(w_.makeRotationFromEuler(F.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(V0),f.material.toneMapped=ei.getTransfer(m.colorSpace)!==pi,(d!==m||x!==m.version||g!==i.toneMapping)&&(f.material.needsUpdate=!0,d=m,x=m.version,g=i.toneMapping),f.layers.enableAll(),z.unshift(f,f.geometry,f.material,0,0,null)):m&&m.isTexture&&(h===void 0&&(h=new yi(new Ia(2,2),new Ys({name:"BackgroundMaterial",uniforms:Ba(Ar.background.uniforms),vertexShader:Ar.background.vertexShader,fragmentShader:Ar.background.fragmentShader,side:ra,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=m,h.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,h.material.toneMapped=ei.getTransfer(m.colorSpace)!==pi,m.matrixAutoUpdate===!0&&m.updateMatrix(),h.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||x!==m.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,d=m,x=m.version,g=i.toneMapping),h.layers.enableAll(),z.unshift(h,h.geometry,h.material,0,0,null))}function k(z,F){z.getRGB(ff,Qu(i)),e.buffers.color.setClear(ff.r,ff.g,ff.b,F,r)}function I(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),M=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(z,F=1){a.set(z),c=F,k(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(z){c=z,k(a,c)},render:S,addToRenderList:N,dispose:I}}function A_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,a=!1;function c(ct,bt,rt,Rt,Ot){let Ht=!1,Nt=x(ct,Rt,rt,bt);r!==Nt&&(r=Nt,f(r.object)),Ht=M(ct,Rt,rt,Ot),Ht&&y(ct,Rt,rt,Ot),Ot!==null&&t.update(Ot,i.ELEMENT_ARRAY_BUFFER),(Ht||a)&&(a=!1,I(ct,bt,rt,Rt),Ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Ot).buffer))}function h(){return i.createVertexArray()}function f(ct){return i.bindVertexArray(ct)}function d(ct){return i.deleteVertexArray(ct)}function x(ct,bt,rt,Rt){let Ot=Rt.wireframe===!0,Ht=n[bt.id];Ht===void 0&&(Ht={},n[bt.id]=Ht);let Nt=ct.isInstancedMesh===!0?ct.id:0,Kt=Ht[Nt];Kt===void 0&&(Kt={},Ht[Nt]=Kt);let zt=Kt[rt.id];zt===void 0&&(zt={},Kt[rt.id]=zt);let $t=zt[Ot];return $t===void 0&&($t=g(h()),zt[Ot]=$t),$t}function g(ct){let bt=[],rt=[],Rt=[];for(let Ot=0;Ot<e;Ot++)bt[Ot]=0,rt[Ot]=0,Rt[Ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:bt,enabledAttributes:rt,attributeDivisors:Rt,object:ct,attributes:{},index:null}}function M(ct,bt,rt,Rt){let Ot=r.attributes,Ht=bt.attributes,Nt=0,Kt=rt.getAttributes();for(let zt in Kt)if(Kt[zt].location>=0){let de=Ot[zt],Bt=Ht[zt];if(Bt===void 0&&(zt==="instanceMatrix"&&ct.instanceMatrix&&(Bt=ct.instanceMatrix),zt==="instanceColor"&&ct.instanceColor&&(Bt=ct.instanceColor)),de===void 0||de.attribute!==Bt||Bt&&de.data!==Bt.data)return!0;Nt++}return r.attributesNum!==Nt||r.index!==Rt}function y(ct,bt,rt,Rt){let Ot={},Ht=bt.attributes,Nt=0,Kt=rt.getAttributes();for(let zt in Kt)if(Kt[zt].location>=0){let de=Ht[zt];de===void 0&&(zt==="instanceMatrix"&&ct.instanceMatrix&&(de=ct.instanceMatrix),zt==="instanceColor"&&ct.instanceColor&&(de=ct.instanceColor));let Bt={};Bt.attribute=de,de&&de.data&&(Bt.data=de.data),Ot[zt]=Bt,Nt++}r.attributes=Ot,r.attributesNum=Nt,r.index=Rt}function D(){let ct=r.newAttributes;for(let bt=0,rt=ct.length;bt<rt;bt++)ct[bt]=0}function b(ct){S(ct,0)}function S(ct,bt){let rt=r.newAttributes,Rt=r.enabledAttributes,Ot=r.attributeDivisors;rt[ct]=1,Rt[ct]===0&&(i.enableVertexAttribArray(ct),Rt[ct]=1),Ot[ct]!==bt&&(i.vertexAttribDivisor(ct,bt),Ot[ct]=bt)}function N(){let ct=r.newAttributes,bt=r.enabledAttributes;for(let rt=0,Rt=bt.length;rt<Rt;rt++)bt[rt]!==ct[rt]&&(i.disableVertexAttribArray(rt),bt[rt]=0)}function k(ct,bt,rt,Rt,Ot,Ht,Nt){Nt===!0?i.vertexAttribIPointer(ct,bt,rt,Ot,Ht):i.vertexAttribPointer(ct,bt,rt,Rt,Ot,Ht)}function I(ct,bt,rt,Rt){D();let Ot=Rt.attributes,Ht=rt.getAttributes(),Nt=bt.defaultAttributeValues;for(let Kt in Ht){let zt=Ht[Kt];if(zt.location>=0){let $t=Ot[Kt];if($t===void 0&&(Kt==="instanceMatrix"&&ct.instanceMatrix&&($t=ct.instanceMatrix),Kt==="instanceColor"&&ct.instanceColor&&($t=ct.instanceColor)),$t!==void 0){let de=$t.normalized,Bt=$t.itemSize,Mn=t.get($t);if(Mn===void 0)continue;let kt=Mn.buffer,pe=Mn.type,ye=Mn.bytesPerElement,Qe=pe===i.INT||pe===i.UNSIGNED_INT||$t.gpuType===Th;if($t.isInterleavedBufferAttribute){let ge=$t.data,Te=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,jn=$t.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let dn=0;dn<zt.locationSize;dn++)S(zt.location+dn,ge.meshPerAttribute);ct.isInstancedMesh!==!0&&Rt._maxInstanceCount===void 0&&(Rt._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let dn=0;dn<zt.locationSize;dn++)b(zt.location+dn);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let dn=0;dn<zt.locationSize;dn++)k(zt.location+dn,Bt/zt.locationSize,pe,de,Te*ye,(jn+Bt/zt.locationSize*dn)*ye,Qe)}else{if($t.isInstancedBufferAttribute){for(let ge=0;ge<zt.locationSize;ge++)S(zt.location+ge,$t.meshPerAttribute);ct.isInstancedMesh!==!0&&Rt._maxInstanceCount===void 0&&(Rt._maxInstanceCount=$t.meshPerAttribute*$t.count)}else for(let ge=0;ge<zt.locationSize;ge++)b(zt.location+ge);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let ge=0;ge<zt.locationSize;ge++)k(zt.location+ge,Bt/zt.locationSize,pe,de,Bt*ye,Bt/zt.locationSize*ge*ye,Qe)}}else if(Nt!==void 0){let de=Nt[Kt];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(zt.location,de);break;case 3:i.vertexAttrib3fv(zt.location,de);break;case 4:i.vertexAttrib4fv(zt.location,de);break;default:i.vertexAttrib1fv(zt.location,de)}}}}N()}function z(){nt();for(let ct in n){let bt=n[ct];for(let rt in bt){let Rt=bt[rt];for(let Ot in Rt){let Ht=Rt[Ot];for(let Nt in Ht)d(Ht[Nt].object),delete Ht[Nt];delete Rt[Ot]}}delete n[ct]}}function F(ct){if(n[ct.id]===void 0)return;let bt=n[ct.id];for(let rt in bt){let Rt=bt[rt];for(let Ot in Rt){let Ht=Rt[Ot];for(let Nt in Ht)d(Ht[Nt].object),delete Ht[Nt];delete Rt[Ot]}}delete n[ct.id]}function m(ct){for(let bt in n){let rt=n[bt];for(let Rt in rt){let Ot=rt[Rt];if(Ot[ct.id]===void 0)continue;let Ht=Ot[ct.id];for(let Nt in Ht)d(Ht[Nt].object),delete Ht[Nt];delete Ot[ct.id]}}}function O(ct){for(let bt in n){let rt=n[bt],Rt=ct.isInstancedMesh===!0?ct.id:0,Ot=rt[Rt];if(Ot!==void 0){for(let Ht in Ot){let Nt=Ot[Ht];for(let Kt in Nt)d(Nt[Kt].object),delete Nt[Kt];delete Ot[Ht]}delete rt[Rt],Object.keys(rt).length===0&&delete n[bt]}}}function nt(){W(),a=!0,r!==s&&(r=s,f(r.object))}function W(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:nt,resetDefaultState:W,dispose:z,releaseStatesOfGeometry:F,releaseStatesOfObject:O,releaseStatesOfProgram:m,initAttributes:D,enableAttribute:b,disableUnusedAttributes:N}}function E_(i,t,e){let n;function s(h){n=h}function r(h,f){i.drawArrays(n,h,f),e.update(f,n,1)}function a(h,f,d){d!==0&&(i.drawArraysInstanced(n,h,f,d),e.update(f,n,d))}function c(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,d);let g=0;for(let M=0;M<d;M++)g+=f[M];e.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function R_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==hr&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(m){let O=m===cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Rs&&m!==Fs&&!O&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=h(f);d!==f&&(Pn("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&x===!1;e.reversedDepthBuffer===!0&&x===!1&&Pn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&x===!0&&Pn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let M=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),S=i.getParameter(i.MAX_VERTEX_ATTRIBS),N=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),k=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=i.getParameter(i.MAX_SAMPLES),F=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:c,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:M,maxVertexTextures:y,maxTextureSize:D,maxCubemapSize:b,maxAttributes:S,maxVertexUniforms:N,maxVaryings:k,maxFragmentUniforms:I,maxSamples:z,samples:F}}function C_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Is,c=new Fn,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(x,g){let M=x.length!==0||g||n!==0||s;return s=g,n=x.length,M},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,g){e=d(x,g,0)},this.setState=function(x,g,M){let y=x.clippingPlanes,D=x.clipIntersection,b=x.clipShadows,S=i.get(x);if(!s||y===null||y.length===0||r&&!b)r?d(null):f();else{let N=r?0:n,k=N*4,I=S.clippingState||null;h.value=I,I=d(y,g,k,M);for(let z=0;z!==k;++z)I[z]=e[z];S.clippingState=I,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=N}};function f(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(x,g,M,y){let D=x!==null?x.length:0,b=null;if(D!==0){if(b=h.value,y!==!0||b===null){let S=M+D*4,N=g.matrixWorldInverse;c.getNormalMatrix(N),(b===null||b.length<S)&&(b=new Float32Array(S));for(let k=0,I=M;k!==D;++k,I+=4)a.copy(x[k]).applyMatrix4(N,c),a.normal.toArray(b,I),b[I+3]=a.constant}h.value=b,h.needsUpdate=!0}return t.numPlanes=D,t.numIntersection=0,b}}var S0=256,P_=3,I_=20,H0=256,W0=16,L_=3,D_=new gt,N_=new Vn,Co=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new df(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:c=D_}=r,h=this._renderer;this._setSize(a);let f=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let x=h.autoClear,g=h.autoClearColor,M=h.autoClearDepth,y=h.autoClearStencil,D=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,D===null&&(t.background=h.getClearColor(N_));let b=new wo(n,s,d);return b.position.copy(c),b.update(h,t),h.autoClear=x,h.autoClearColor=g,h.autoClearDepth=M,h.autoClearStencil=y,t.background=D,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(S0,cf(t))}_fromTexture(t,e){t.mapping===kr||t.mapping===aa?this._setSize(t.image.length===0?S0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pf(t,!1,!1),n=Math.log2(t)-P_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=U_(),this._integrationMaterial=F_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/W0);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-L_)r.roughness.value=c,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let h=c>0?Math.log2(e)+.5*Math.log2(6/(H0*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=h,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=O_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function U_(){return Po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${H0}u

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
	`)}function F_(){return Po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:W0}},`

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
	`)}function O_(){return Po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${I_}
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
	`)}function B_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(g,M=!1){return g==null?null:M?a(g):r(g)}function r(g){if(g&&g.isTexture){let M=g.mapping;if(M===Ul||M===Fl)if(t.has(g)){let y=t.get(g).texture;return c(y,g.mapping)}else{let y=g.image;if(y&&y.height>0){let D=new ql(y.height);return D.fromEquirectangularTexture(i,g),t.set(g,D),g.addEventListener("dispose",f),c(D.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let M=g.mapping,y=M===Ul||M===Fl,D=M===kr||M===aa;if(y||D){let b=e.get(g),S=b!==void 0?b.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return n===null&&(n=new Co(i)),b=y?n.fromEquirectangular(g,b):n.fromCubemap(g,b),b.texture.pmremVersion=g.pmremVersion,e.set(g,b),b.texture;if(b!==void 0)return b.texture;{let N=g.image;return y&&N&&N.height>0||D&&N&&h(N)?(n===null&&(n=new Co(i)),b=y?n.fromEquirectangular(g):n.fromCubemap(g),b.texture.pmremVersion=g.pmremVersion,e.set(g,b),g.addEventListener("dispose",d),b.texture):null}}}return g}function c(g,M){return M===Ul?g.mapping=kr:M===Fl&&(g.mapping=aa),g}function h(g){let M=0,y=6;for(let D=0;D<y;D++)g[D]!==void 0&&M++;return M===y}function f(g){let M=g.target;M.removeEventListener("dispose",f);let y=t.get(M);y!==void 0&&(t.delete(M),y.dispose())}function d(g){let M=g.target;M.removeEventListener("dispose",d);let y=e.get(M);y!==void 0&&(e.delete(M),y.dispose())}function x(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function z_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gr("WebGLRenderer: "+n+" extension not supported."),s}}}function k_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function c(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let b in y.attributes)t.remove(y.attributes[b]);y.removeEventListener("dispose",c),delete s[y.id],a.unregister(y);let D=r.get(y);D&&(t.remove(D),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function f(y,D){return s[D.id]!==void 0||(D.addEventListener("dispose",c),s[D.id]=new WeakRef(D),a.register(D,D.id,D),e.memory.geometries++),D}function d(y){let D=y.attributes;for(let b in D)t.update(D[b],i.ARRAY_BUFFER)}function x(y){let D=y.index,b=y.attributes.position,S=0;if(b===void 0)return;let N=D!==null?D.count:b.count-1,k=b.count>=65535?fl:hl,I=new k(Math.ceil(N/3)*6,1),z=I.array;if(D!==null){let m=D.array;S=D.version;for(let O=0,nt=0;O<N;O+=3){let W=m[O+0],ct=m[O+1],bt=m[O+2];z[nt++]=W,z[nt++]=ct,z[nt++]=ct,z[nt++]=bt,z[nt++]=bt,z[nt++]=W}}else{S=b.version;for(let m=0,O=0;m<N;m+=3){let nt=m+0,W=m+1,ct=m+2;z[O++]=nt,z[O++]=W,z[O++]=W,z[O++]=ct,z[O++]=ct,z[O++]=nt}}I.version=S;let F=r.get(y);F&&t.remove(F),r.set(y,I)}function g(y){let D=r.get(y);if(D){let b=y.index;b!==null&&D.version<b.version&&x(y)}else x(y);return r.get(y)}function M(){for(let y in s){let D=s[y].deref();D!==void 0&&h(D)}}return{get:f,update:d,getWireframeAttribute:g,dispose:M}}function G_(i,t,e){let n;function s(x){n=x}let r,a;function c(x){r=x.type,a=x.bytesPerElement}function h(x,g){i.drawElements(n,g,r,x*a),e.update(g,n,1)}function f(x,g,M){M!==0&&(i.drawElementsInstanced(n,g,r,x*a,M),e.update(g,n,M))}function d(x,g,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,x,0,M);let D=0;for(let b=0;b<M;b++)D+=g[b];e.update(D,n,1)}this.setMode=s,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function V_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=c*(r/3);break;case i.LINES:e.lines+=c*(r/2);break;case i.LINE_STRIP:e.lines+=c*(r-1);break;case i.LINE_LOOP:e.lines+=c*r;break;case i.POINTS:e.points+=c*r;break;default:vn("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function H_(i,t,e){let n=new WeakMap,s=new _i;function r(a,c,h){let f=a.morphTargetInfluences,d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,x=d!==void 0?d.length:0,g=n.get(c);if(g===void 0||g.count!==x){let nt=function(){m.dispose(),n.delete(c),c.removeEventListener("dispose",nt)};g!==void 0&&g.texture.dispose();let M=c.morphAttributes.position!==void 0,y=c.morphAttributes.normal!==void 0,D=c.morphAttributes.color!==void 0,b=c.morphAttributes.position||[],S=c.morphAttributes.normal||[],N=c.morphAttributes.color||[],k=0;M===!0&&(k=1),y===!0&&(k=2),D===!0&&(k=3);let I=c.attributes.position.count*k,z=1;I>t.maxTextureSize&&(z=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let F=new Float32Array(I*z*4*x),m=new ll(F,I,z,x);m.type=Fs,m.needsUpdate=!0;let O=k*4;for(let W=0;W<x;W++){let ct=b[W],bt=S[W],rt=N[W],Rt=I*z*4*W;for(let Ot=0;Ot<ct.count;Ot++){let Ht=Ot*O;M===!0&&(s.fromBufferAttribute(ct,Ot),F[Rt+Ht+0]=s.x,F[Rt+Ht+1]=s.y,F[Rt+Ht+2]=s.z,F[Rt+Ht+3]=0),y===!0&&(s.fromBufferAttribute(bt,Ot),F[Rt+Ht+4]=s.x,F[Rt+Ht+5]=s.y,F[Rt+Ht+6]=s.z,F[Rt+Ht+7]=0),D===!0&&(s.fromBufferAttribute(rt,Ot),F[Rt+Ht+8]=s.x,F[Rt+Ht+9]=s.y,F[Rt+Ht+10]=s.z,F[Rt+Ht+11]=rt.itemSize===4?s.w:1)}}g={count:x,texture:m,size:new ce(I,z)},n.set(c,g),c.addEventListener("dispose",nt)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let M=0;for(let D=0;D<f.length;D++)M+=f[D];let y=c.morphTargetsRelative?1:1-M;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",f)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function W_(i,t,e,n,s){let r=new WeakMap;function a(f){let d=s.render.frame,x=f.geometry,g=t.get(f,x);if(r.get(g)!==d&&(t.update(g),r.set(g,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),r.get(f)!==d&&(e.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,i.ARRAY_BUFFER),r.set(f,d))),f.isSkinnedMesh){let M=f.skeleton;r.get(M)!==d&&(M.update(),r.set(M,d))}return g}function c(){r=new WeakMap}function h(f){let d=f.target;d.removeEventListener("dispose",h),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:c}}var X_={[Lu]:"LINEAR_TONE_MAPPING",[Du]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Nl]:"ACES_FILMIC_TONE_MAPPING",[Fu]:"AGX_TONE_MAPPING",[Ou]:"NEUTRAL_TONE_MAPPING",[Uu]:"CUSTOM_TONE_MAPPING"};function q_(i,t,e,n,s,r){let a=new Ls(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,h=null,f=null,d=new $i;d.setAttribute("position",new Un([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Un([0,2,0,0,2,0],2));let x=new lh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new yi(d,x),M=new Ll(-1,1,1,-1,0,1),y=null,D=null,b=!1,S,N=null,k=[],I=!1,z=performance.now();this.setSize=function(F,m){a.setSize(F,m),c!==null&&c.setSize(F,m),h!==null&&h.setSize(F,m);for(let O=0;O<k.length;O++){let nt=k[O];nt.setSize&&nt.setSize(F,m)}},this.setEffects=function(F){k=F,I=k.length>0&&k[0].isRenderPass===!0;let m=a.width,O=a.height;k.length>0&&c===null&&(c=new Ls(m,O,{type:cr,depthBuffer:!1,stencilBuffer:!1}),h=new Ls(m,O,{type:cr,depthBuffer:!1,stencilBuffer:!1}));let nt=s===!0&&k.some(W=>W.needsDepthTexture===!0);nt!==(a.depthTexture!==null)&&(nt===!0&&f===null&&(f=new Or(m,O),r===!0&&(f.format=wr,f.type=Oa)),a.dispose(),a.depthTexture=nt?f:null,a.resolveDepthBuffer=nt,a.storeMultisampledDepthBuffer=nt);for(let W=0;W<k.length;W++){let ct=k[W];ct.setSize&&ct.setSize(m,O),nt&&ct.needsDepthTexture===!0&&ct.setDepthTexture&&ct.setDepthTexture(f)}},this.begin=function(F,m){if(b||F.toneMapping===Sr&&k.length===0)return!1;if(N=m,m!==null){let O=m.width,nt=m.height;(a.width!==O||a.height!==nt)&&this.setSize(O,nt)}return I===!1&&F.setRenderTarget(a),S=F.toneMapping,F.toneMapping=Sr,!0},this.hasRenderPass=function(){return I},this.end=function(F){F.toneMapping=S,b=!0;let m=performance.now(),O=(m-z)/1e3;z=m;let nt=a,W=c;for(let ct=0;ct<k.length;ct++){let bt=k[ct];bt.enabled!==!1&&(bt.render(F,W,nt,O),bt.needsSwap!==!1&&(nt=W,W=W===c?h:c))}if(y!==F.outputColorSpace||D!==F.toneMapping){y=F.outputColorSpace,D=F.toneMapping,x.defines={},ei.getTransfer(y)===pi&&(x.defines.SRGB_TRANSFER="");let ct=X_[D];ct&&(x.defines[ct]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=nt.texture,F.setRenderTarget(N),F.render(g,M),N=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f!==null&&f.dispose(),d.dispose(),x.dispose()}}var X0=new Ts,q0=new Or(1,1),Y0=new xl(1),Z0=new ll,$0=new jc,J0=new gl,w0=[],T0=[],A0=new Float32Array(16),E0=new Float32Array(9),R0=new Float32Array(4);function Io(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=w0[s];if(r===void 0&&(r=new Float32Array(s),w0[s]=r),t!==0){n.toArray(r,0);for(let a=1,c=0;a!==t;++a)c+=e,i[a].toArray(r,c)}return r}function ns(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function is(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gf(i,t){let e=T0[t];e===void 0&&(e=new Int32Array(t),T0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ns(e,t))return;i.uniform2fv(this.addr,t),is(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ns(e,t))return;i.uniform3fv(this.addr,t),is(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ns(e,t))return;i.uniform4fv(this.addr,t),is(e,t)}}function K_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ns(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),is(e,t)}else{if(ns(e,n))return;R0.set(n),i.uniformMatrix2fv(this.addr,!1,R0),is(e,n)}}function j_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ns(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),is(e,t)}else{if(ns(e,n))return;E0.set(n),i.uniformMatrix3fv(this.addr,!1,E0),is(e,n)}}function Q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ns(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),is(e,t)}else{if(ns(e,n))return;A0.set(n),i.uniformMatrix4fv(this.addr,!1,A0),is(e,n)}}function ty(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ns(e,t))return;i.uniform2iv(this.addr,t),is(e,t)}}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ns(e,t))return;i.uniform3iv(this.addr,t),is(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ns(e,t))return;i.uniform4iv(this.addr,t),is(e,t)}}function sy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ns(e,t))return;i.uniform2uiv(this.addr,t),is(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ns(e,t))return;i.uniform3uiv(this.addr,t),is(e,t)}}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ns(e,t))return;i.uniform4uiv(this.addr,t),is(e,t)}}function xf(i){return i.version===0&&(i.compareFunction=Zu,i.needsUpdate=!0),i}function ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xf(q0):r=X0,e.setTexture2D(t||r,s)}function cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$0,s)}function hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xf(Y0):r=J0,e.setTextureCube(t||r,s)}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Z0,s)}function uy(i){switch(i){case 5126:return Y_;case 35664:return Z_;case 35665:return $_;case 35666:return J_;case 35674:return K_;case 35675:return j_;case 35676:return Q_;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return ay;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return fy}}function dy(i,t){i.uniform1fv(this.addr,t)}function py(i,t){let e=Io(t,this.size,2);i.uniform2fv(this.addr,e)}function my(i,t){let e=Io(t,this.size,3);i.uniform3fv(this.addr,e)}function gy(i,t){let e=Io(t,this.size,4);i.uniform4fv(this.addr,e)}function xy(i,t){let e=Io(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _y(i,t){let e=Io(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yy(i,t){let e=Io(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vy(i,t){i.uniform1iv(this.addr,t)}function My(i,t){i.uniform2iv(this.addr,t)}function by(i,t){i.uniform3iv(this.addr,t)}function Sy(i,t){i.uniform4iv(this.addr,t)}function wy(i,t){i.uniform1uiv(this.addr,t)}function Ty(i,t){i.uniform2uiv(this.addr,t)}function Ay(i,t){i.uniform3uiv(this.addr,t)}function Ey(i,t){i.uniform4uiv(this.addr,t)}function Ry(i,t,e){let n=this.cache,s=t.length,r=gf(e,s);ns(n,r)||(i.uniform1iv(this.addr,r),is(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=xf(q0):a=X0;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||a,r[c])}function Cy(i,t,e){let n=this.cache,s=t.length,r=gf(e,s);ns(n,r)||(i.uniform1iv(this.addr,r),is(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$0,r[a])}function Py(i,t,e){let n=this.cache,s=t.length,r=gf(e,s);ns(n,r)||(i.uniform1iv(this.addr,r),is(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=xf(Y0):a=J0;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||a,r[c])}function Iy(i,t,e){let n=this.cache,s=t.length,r=gf(e,s);ns(n,r)||(i.uniform1iv(this.addr,r),is(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Z0,r[a])}function Ly(i){switch(i){case 5126:return dy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return xy;case 35675:return _y;case 35676:return yy;case 5124:case 35670:return vy;case 35667:case 35671:return My;case 35668:case 35672:return by;case 35669:case 35673:return Sy;case 5125:return wy;case 36294:return Ty;case 36295:return Ay;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Iy}}var ad=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=uy(e.type)}},od=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ly(e.type)}},ld=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(t,e[c.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function C0(i,t){i.seq.push(t),i.map[t.id]=t}function Dy(i,t,e){let n=i.name,s=n.length;for(id.lastIndex=0;;){let r=id.exec(n),a=id.lastIndex,c=r[1],h=r[2]==="]",f=r[3];if(h&&(c=c|0),f===void 0||f==="["&&a+2===s){C0(e,f===void 0?new ad(c,i,t):new od(c,i,t));break}else{let x=e.map[c];x===void 0&&(x=new ld(c),C0(e,x)),e=x}}}var Ro=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=t.getActiveUniform(e,a),h=t.getUniformLocation(e,c.name);Dy(c,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let c=e[r],h=n[c.id];h.needsUpdate!==!1&&c.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function P0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ny=37297,Uy=0;function Fy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return n.join(`
`)}var I0=new Fn;function Oy(i){ei._getMatrix(I0,ei.workingColorSpace,i);let t=`mat3( ${I0.elements.map(e=>e.toFixed(4))} )`;switch(ei.getTransfer(i)){case rl:return[t,"LinearTransferOETF"];case pi:return[t,"sRGBTransferOETF"];default:return Pn("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function L0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fy(i.getShaderSource(t),c)}else return r}function By(i,t){let e=Oy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zy={[Lu]:"Linear",[Du]:"Reinhard",[Nu]:"Cineon",[Nl]:"ACESFilmic",[Fu]:"AgX",[Ou]:"Neutral",[Uu]:"Custom"};function ky(i,t){let e=zy[t];return e===void 0?(Pn("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uf=new gt;function Gy(){ei.getLuminanceCoefficients(uf);let i=uf.x.toFixed(4),t=uf.y.toFixed(4),e=uf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xl).join(`
`)}function Hy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:c}}return e}function Xl(i){return i!==""}function D0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function N0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(i){return i.replace(Xy,qy)}function qy(i,t){let e=Yn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cd(e)}var Yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U0(i){return i.replace(Yy,Zy)}function Zy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function F0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var $y={[Da]:"SHADOWMAP_TYPE_PCF",[To]:"SHADOWMAP_TYPE_VSM"};function Jy(i){return $y[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ky={[aa]:"ENVMAP_MODE_REFRACTION"};function jy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ky[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qy={[Sh]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[$p]:"ENVMAP_BLENDING_ADD"};function t2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qy[i.combine]||"ENVMAP_BLENDING_NONE"}function e2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,c=e.fragmentShader,h=Jy(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=jy(e),x=t2(e),g=Vy(e),M=Hy(r),y=s.createProgram(),D,b,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(D=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Xl).join(`
`),D.length>0&&(D+=`
`),b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Xl).join(`
`),b.length>0&&(b+=`
`)):(D=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xl).join(`
`),b=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+x:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sr?"#define TONE_MAPPING":"",e.toneMapping!==Sr?Yn.tonemapping_pars_fragment:"",e.toneMapping!==Sr?ky("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yn.colorspace_pars_fragment,By("linearToOutputTexel",e.outputColorSpace),Gy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xl).join(`
`)),a=cd(a),a=D0(a,e),a=N0(a,e),c=cd(c),c=D0(c,e),c=N0(c,e),a=U0(a),c=U0(c),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,D=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,b=["#define varying in",e.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let N=S+D+a,k=S+b+c,I=P0(s,s.VERTEX_SHADER,N),z=P0(s,s.FRAGMENT_SHADER,k);s.attachShader(y,I),s.attachShader(y,z),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function F(W){if(i.debug.checkShaderErrors){let ct=s.getProgramInfoLog(y)||"",bt=s.getShaderInfoLog(I)||"",rt=s.getShaderInfoLog(z)||"",Rt=ct.trim(),Ot=bt.trim(),Ht=rt.trim(),Nt=!0,Kt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,z);else{let zt=L0(s,I,"vertex"),$t=L0(s,z,"fragment");vn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+Rt+`
`+zt+`
`+$t)}else Rt!==""?Pn("WebGLProgram: Program Info Log:",Rt):(Ot===""||Ht==="")&&(Kt=!1);Kt&&(W.diagnostics={runnable:Nt,programLog:Rt,vertexShader:{log:Ot,prefix:D},fragmentShader:{log:Ht,prefix:b}})}s.deleteShader(I),s.deleteShader(z),m=new Ro(s,y),O=Wy(s,y)}let m;this.getUniforms=function(){return m===void 0&&F(this),m};let O;this.getAttributes=function(){return O===void 0&&F(this),O};let nt=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return nt===!1&&(nt=s.getProgramParameter(y,Ny)),nt},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=z,this}var n2=0,hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fd(t),e.set(t,n)),n}},fd=class{constructor(t){this.id=n2++,this.code=t,this.usedTimes=0}};function i2(i){return i===oa||i===Gl||i===Vl}function s2(i,t,e,n,s,r){let a=new xo,c=new hd,h=new Set,f=[],d=new Map,x=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(m){return h.add(m),m===0?"uv":`uv${m}`}function y(m,O,nt,W,ct,bt){let rt=W.fog,Rt=ct.geometry,Ot=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?W.environment:null,Ht=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Nt=t.get(m.envMap||Ot,Ht),Kt=g[m.type],zt=n.precision;m.precision!==null&&(zt=n.getMaxPrecision(m.precision),zt!==m.precision&&Pn("WebGLProgram.getParameters:",m.precision,"not supported, using",zt,"instead."));let $t=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,de=$t!==void 0?$t.length:0,Bt=0;Rt.morphAttributes.position!==void 0&&(Bt=1),Rt.morphAttributes.normal!==void 0&&(Bt=2),Rt.morphAttributes.color!==void 0&&(Bt=3);let Mn,kt,pe,ye;if(Kt){let Be=Ar[Kt];Mn=Be.vertexShader,kt=Be.fragmentShader}else{Mn=m.vertexShader,kt=m.fragmentShader;let Be=c.getVertexShaderStage(m),Bn=c.getFragmentShaderStage(m);c.update(m,Be,Bn),pe=Be.id,ye=Bn.id}let Qe=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Te=ct.isInstancedMesh===!0,jn=ct.isBatchedMesh===!0,dn=!!m.map,Hn=!!m.matcap,pn=!!Nt,Jt=pn&&Nt.isPMREMTexture===!0,ve=!!m.aoMap,fe=!!m.lightMap,$e=!!m.bumpMap&&m.wireframe===!1,Pe=!!m.normalMap,Tn=!!m.displacementMap,ln=!!m.emissiveMap,Ln=!!m.metalnessMap,Zn=!!m.roughnessMap,ni=m.anisotropy>0,pt=m.clearcoat>0,Ri=m.diffuseRoughness>0,qn=m.dispersion>0,hi=m.retroreflectivity>0,Ae=m.iridescence>0,Je=m.sheen>0,un=m.transmission>0,xn=ni&&!!m.anisotropyMap,G=pt&&!!m.clearcoatMap,P=pt&&!!m.clearcoatNormalMap,Ct=pt&&!!m.clearcoatRoughnessMap,se=Ri&&!!m.diffuseRoughnessMap,Yt=Ae&&!!m.iridescenceMap,Me=Ae&&!!m.iridescenceThicknessMap,Ie=Je&&!!m.sheenColorMap,Wt=Je&&!!m.sheenRoughnessMap,qt=!!m.specularMap,Le=!!m.specularColorMap,tn=!!m.specularIntensityMap,Q=un&&!!m.transmissionMap,Vt=un&&!!m.thicknessMap,ie=!!m.gradientMap,me=!!m.alphaMap,Oe=m.alphaTest>0,Ge=!!m.alphaHash,bn=!!m.extensions,ae=Sr;m.toneMapped&&(Qe===null||Qe.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Wn=Jt?Nt.isCompressedCubeTexture?Nt.image[0].mipmaps:Nt.mipmaps:null,hn={shaderID:Kt,shaderType:m.type,shaderName:m.name,vertexShader:Mn,fragmentShader:kt,defines:m.defines,customVertexShaderID:pe,customFragmentShaderID:ye,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:zt,batching:jn,batchingColor:jn&&ct._colorsTexture!==null,instancing:Te,instancingColor:Te&&ct.instanceColor!==null,instancingMorph:Te&&ct.morphTexture!==null,outputColorSpace:Qe===null?i.outputColorSpace:Qe.isXRRenderTarget===!0?Qe.texture.colorSpace:ei.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:dn,matcap:Hn,envMap:pn,envMapMode:pn&&Nt.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?Wn.length-1:null,envMapSize:Jt?Wn[0].width:null,aoMap:ve,lightMap:fe,bumpMap:$e,normalMap:Pe,displacementMap:Tn,emissiveMap:ln,normalMapObjectSpace:Pe&&m.normalMapType===jp,normalMapTangentSpace:Pe&&m.normalMapType===Hl,packedNormalMap:Pe&&m.normalMapType===Hl&&i2(m.normalMap.format),metalnessMap:Ln,roughnessMap:Zn,anisotropy:ni,anisotropyMap:xn,clearcoat:pt,clearcoatMap:G,clearcoatNormalMap:P,clearcoatRoughnessMap:Ct,diffuseRoughness:Ri,diffuseRoughnessMap:se,dispersion:qn,retroreflection:hi,iridescence:Ae,iridescenceMap:Yt,iridescenceThicknessMap:Me,sheen:Je,sheenColorMap:Ie,sheenRoughnessMap:Wt,specularMap:qt,specularColorMap:Le,specularIntensityMap:tn,transmission:un,transmissionMap:Q,thicknessMap:Vt,gradientMap:ie,opaque:m.transparent===!1&&m.blending===Ao&&m.alphaToCoverage===!1,alphaMap:me,alphaTest:Oe,alphaHash:Ge,combine:m.combine,mapUv:dn&&M(m.map.channel),aoMapUv:ve&&M(m.aoMap.channel),lightMapUv:fe&&M(m.lightMap.channel),bumpMapUv:$e&&M(m.bumpMap.channel),normalMapUv:Pe&&M(m.normalMap.channel),displacementMapUv:Tn&&M(m.displacementMap.channel),emissiveMapUv:ln&&M(m.emissiveMap.channel),metalnessMapUv:Ln&&M(m.metalnessMap.channel),roughnessMapUv:Zn&&M(m.roughnessMap.channel),anisotropyMapUv:xn&&M(m.anisotropyMap.channel),clearcoatMapUv:G&&M(m.clearcoatMap.channel),clearcoatNormalMapUv:P&&M(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&M(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&M(m.diffuseRoughnessMap.channel),iridescenceMapUv:Yt&&M(m.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&M(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&M(m.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&M(m.sheenRoughnessMap.channel),specularMapUv:qt&&M(m.specularMap.channel),specularColorMapUv:Le&&M(m.specularColorMap.channel),specularIntensityMapUv:tn&&M(m.specularIntensityMap.channel),transmissionMapUv:Q&&M(m.transmissionMap.channel),thicknessMapUv:Vt&&M(m.thicknessMap.channel),alphaMapUv:me&&M(m.alphaMap.channel),vertexTangents:!!Rt.attributes.tangent&&(Pe||ni),vertexNormals:!!Rt.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,pointsUvs:ct.isPoints===!0&&!!Rt.attributes.uv&&(dn||me),fog:!!rt,useFog:m.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||Rt.attributes.normal===void 0&&Pe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:ge,skinning:ct.isSkinnedMesh===!0,hasPositionAttribute:Rt.attributes.position!==void 0,morphTargets:Rt.morphAttributes.position!==void 0,morphNormals:Rt.morphAttributes.normal!==void 0,morphColors:Rt.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Bt,numSunLights:O.sun.length,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numSunLightShadows:O.sunShadowMap.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbeGrids:bt.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&nt.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:dn&&m.map.isVideoTexture===!0&&ei.getTransfer(m.map.colorSpace)===pi,decodeVideoTextureEmissive:ln&&m.emissiveMap.isVideoTexture===!0&&ei.getTransfer(m.emissiveMap.colorSpace)===pi,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ki,flipSided:m.side===fs,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:bn&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bn&&m.extensions.multiDraw===!0||jn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return hn.vertexUv1s=h.has(1),hn.vertexUv2s=h.has(2),hn.vertexUv3s=h.has(3),h.clear(),hn}function D(m){let O=[];if(m.shaderID?O.push(m.shaderID):(O.push(m.customVertexShaderID),O.push(m.customFragmentShaderID)),m.defines!==void 0)for(let nt in m.defines)O.push(nt),O.push(m.defines[nt]);return m.isRawShaderMaterial===!1&&(b(O,m),S(O,m)),O.push(m.customProgramCacheKey),O.join()}function b(m,O){m.push(O.precision),m.push(O.outputColorSpace),m.push(O.envMapMode),m.push(O.envMapPMREM),m.push(O.envMapMaxLod),m.push(O.envMapSize),m.push(O.mapUv),m.push(O.alphaMapUv),m.push(O.lightMapUv),m.push(O.aoMapUv),m.push(O.bumpMapUv),m.push(O.normalMapUv),m.push(O.displacementMapUv),m.push(O.emissiveMapUv),m.push(O.metalnessMapUv),m.push(O.roughnessMapUv),m.push(O.anisotropyMapUv),m.push(O.clearcoatMapUv),m.push(O.clearcoatNormalMapUv),m.push(O.clearcoatRoughnessMapUv),m.push(O.diffuseRoughnessMapUv),m.push(O.iridescenceMapUv),m.push(O.iridescenceThicknessMapUv),m.push(O.sheenColorMapUv),m.push(O.sheenRoughnessMapUv),m.push(O.specularMapUv),m.push(O.specularColorMapUv),m.push(O.specularIntensityMapUv),m.push(O.transmissionMapUv),m.push(O.thicknessMapUv),m.push(O.combine),m.push(O.fogExp2),m.push(O.sizeAttenuation),m.push(O.morphTargetsCount),m.push(O.numSunLights),m.push(O.numDirLights),m.push(O.numPointLights),m.push(O.numSpotLights),m.push(O.numSpotLightMaps),m.push(O.numHemiLights),m.push(O.numRectAreaLights),m.push(O.numSunLightShadows),m.push(O.numDirLightShadows),m.push(O.numPointLightShadows),m.push(O.numSpotLightShadows),m.push(O.numSpotLightShadowsWithMaps),m.push(O.numLightProbeGrids),m.push(O.shadowMapType),m.push(O.toneMapping),m.push(O.numClippingPlanes),m.push(O.numClipIntersection),m.push(O.depthPacking)}function S(m,O){a.disableAll(),O.instancing&&a.enable(0),O.instancingColor&&a.enable(1),O.instancingMorph&&a.enable(2),O.matcap&&a.enable(3),O.envMap&&a.enable(4),O.normalMapObjectSpace&&a.enable(5),O.normalMapTangentSpace&&a.enable(6),O.clearcoat&&a.enable(7),O.iridescence&&a.enable(8),O.alphaTest&&a.enable(9),O.vertexColors&&a.enable(10),O.vertexAlphas&&a.enable(11),O.vertexUv1s&&a.enable(12),O.vertexUv2s&&a.enable(13),O.vertexUv3s&&a.enable(14),O.vertexTangents&&a.enable(15),O.anisotropy&&a.enable(16),O.alphaHash&&a.enable(17),O.batching&&a.enable(18),O.dispersion&&a.enable(19),O.retroreflection&&a.enable(24),O.diffuseRoughness&&a.enable(25),O.batchingColor&&a.enable(20),O.gradientMap&&a.enable(21),O.packedNormalMap&&a.enable(22),O.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),O.fog&&a.enable(0),O.useFog&&a.enable(1),O.flatShading&&a.enable(2),O.logarithmicDepthBuffer&&a.enable(3),O.reversedDepthBuffer&&a.enable(4),O.skinning&&a.enable(5),O.morphTargets&&a.enable(6),O.morphNormals&&a.enable(7),O.morphColors&&a.enable(8),O.premultipliedAlpha&&a.enable(9),O.shadowMapEnabled&&a.enable(10),O.doubleSided&&a.enable(11),O.flipSided&&a.enable(12),O.useDepthPacking&&a.enable(13),O.dithering&&a.enable(14),O.transmission&&a.enable(15),O.sheen&&a.enable(16),O.opaque&&a.enable(17),O.pointsUvs&&a.enable(18),O.decodeVideoTexture&&a.enable(19),O.decodeVideoTextureEmissive&&a.enable(20),O.alphaToCoverage&&a.enable(21),O.numLightProbeGrids>0&&a.enable(22),O.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function N(m){let O=g[m.type],nt;if(O){let W=Ar[O];nt=x0.clone(W.uniforms)}else nt=m.uniforms;return nt}function k(m,O){let nt=d.get(O);return nt!==void 0?++nt.usedTimes:(nt=new e2(i,O,m,s),f.push(nt),d.set(O,nt)),nt}function I(m){if(--m.usedTimes===0){let O=f.indexOf(m);f[O]=f[f.length-1],f.pop(),d.delete(m.cacheKey),m.destroy()}}function z(m){c.remove(m)}function F(){c.dispose()}return{getParameters:y,getProgramCacheKey:D,getUniforms:N,acquireProgram:k,releaseProgram:I,releaseShaderCache:z,programs:f,dispose:F}}function r2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,h){i.get(a)[c]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function O0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function B0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(g){let M=0;return g.isInstancedMesh&&(M+=2),g.isSkinnedMesh&&(M+=1),M}function c(g,M,y,D,b,S){let N=i[t];return N===void 0?(N={id:g.id,object:g,geometry:M,material:y,materialVariant:a(g),groupOrder:D,renderOrder:g.renderOrder,z:b,group:S},i[t]=N):(N.id=g.id,N.object=g,N.geometry=M,N.material=y,N.materialVariant=a(g),N.groupOrder=D,N.renderOrder=g.renderOrder,N.z=b,N.group=S),t++,N}function h(g,M,y,D,b,S,N){N.reversedDepth===!0&&(b=-b);let k=c(g,M,y,D,b,S);y.transmission>0?n.push(k):y.transparent===!0?s.push(k):e.push(k)}function f(g,M,y,D,b,S){let N=c(g,M,y,D,b,S);y.transmission>0?n.unshift(N):y.transparent===!0?s.unshift(N):e.unshift(N)}function d(g,M){e.length>1&&e.sort(g||a2),n.length>1&&n.sort(M||O0),s.length>1&&s.sort(M||O0)}function x(){for(let g=t,M=i.length;g<M;g++){let y=i[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:f,finish:x,sort:d}}function o2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new B0,i.set(n,[a])):s>=r.length?(a=new B0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function l2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new gt,color:new Vn};break;case"SpotLight":e={position:new gt,direction:new gt,color:new Vn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new gt,color:new Vn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new gt,skyColor:new Vn,groundColor:new Vn};break;case"RectAreaLight":e={color:new Vn,position:new gt,halfWidth:new gt,halfHeight:new gt};break}return i[t.id]=e,e}}}function c2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var h2=0;function f2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u2(i){let t=new l2,e=c2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new gt,r=new In,a=new In;function c(f){let d=0,x=0,g=0,M=0,y=0,D=0,b=0,S=0,N=0,k=0,I=0,z=0,F=0,m=0,O=0,nt=0;f.sort(f2);for(let ct=0,bt=f.length;ct<bt;ct++){let rt=f[ct],Rt=rt.color,Ot=rt.intensity,Ht=rt.distance,Nt=null;if(rt.shadow&&rt.shadow.map&&(rt.shadow.map.texture.format===oa?Nt=rt.shadow.map.texture:Nt=rt.shadow.map.depthTexture||rt.shadow.map.texture),rt.isAmbientLight)d+=Rt.r*Ot,x+=Rt.g*Ot,g+=Rt.b*Ot;else if(rt.isSunLight){let Kt=t.get(rt);if(Kt.color.copy(rt.color).multiplyScalar(rt.intensity),rt.castShadow){let zt=rt.shadow,$t=e.get(rt);$t.shadowIntensity=zt.intensity,$t.shadowBias=zt.bias,$t.shadowNormalBias=zt.normalBias,$t.shadowRadius=zt.radius,$t.shadowMapSize.copy(zt.mapSize).multiply(zt.getFrameExtents()),n.sunShadow[y]=$t,n.sunShadowMap[y]=Nt;let de=zt.getViewportCount();for(let Bt=0;Bt<de;Bt++)n.sunShadowMatrix[D+Bt]=zt.getMatrix(Bt),n.sunShadowCascade[D+Bt]=zt._cascadeData[Bt];D+=de,y++}n.sun[M]=Kt,M++}else if(rt.isDirectionalLight){let Kt=t.get(rt);if(Kt.color.copy(rt.color).multiplyScalar(rt.intensity),rt.castShadow){let zt=rt.shadow,$t=e.get(rt);$t.shadowIntensity=zt.intensity,$t.shadowBias=zt.bias,$t.shadowNormalBias=zt.normalBias,$t.shadowRadius=zt.radius,$t.shadowMapSize=zt.mapSize,n.directionalShadow[b]=$t,n.directionalShadowMap[b]=Nt,n.directionalShadowMatrix[b]=rt.shadow.matrix,z++}n.directional[b]=Kt,b++}else if(rt.isSpotLight){let Kt=t.get(rt);Kt.position.setFromMatrixPosition(rt.matrixWorld),Kt.color.copy(Rt).multiplyScalar(Ot),Kt.distance=Ht,Kt.coneCos=Math.cos(rt.angle),Kt.penumbraCos=Math.cos(rt.angle*(1-rt.penumbra)),Kt.decay=rt.decay,n.spot[N]=Kt;let zt=rt.shadow;if(rt.map&&(n.spotLightMap[O]=rt.map,O++,zt.updateMatrices(rt),rt.castShadow&&nt++),n.spotLightMatrix[N]=zt.matrix,rt.castShadow){let $t=e.get(rt);$t.shadowIntensity=zt.intensity,$t.shadowBias=zt.bias,$t.shadowNormalBias=zt.normalBias,$t.shadowRadius=zt.radius,$t.shadowMapSize=zt.mapSize,n.spotShadow[N]=$t,n.spotShadowMap[N]=Nt,m++}N++}else if(rt.isRectAreaLight){let Kt=t.get(rt);Kt.color.copy(Rt).multiplyScalar(Ot),Kt.halfWidth.set(rt.width*.5,0,0),Kt.halfHeight.set(0,rt.height*.5,0),n.rectArea[k]=Kt,k++}else if(rt.isPointLight){let Kt=t.get(rt);if(Kt.color.copy(rt.color).multiplyScalar(rt.intensity),Kt.distance=rt.distance,Kt.decay=rt.decay,rt.castShadow){let zt=rt.shadow,$t=e.get(rt);$t.shadowIntensity=zt.intensity,$t.shadowBias=zt.bias,$t.shadowNormalBias=zt.normalBias,$t.shadowRadius=zt.radius,$t.shadowMapSize=zt.mapSize,$t.shadowCameraNear=zt.camera.near,$t.shadowCameraFar=zt.camera.far,n.pointShadow[S]=$t,n.pointShadowMap[S]=Nt,n.pointShadowMatrix[S]=rt.shadow.matrix,F++}n.point[S]=Kt,S++}else if(rt.isHemisphereLight){let Kt=t.get(rt);Kt.skyColor.copy(rt.color).multiplyScalar(Ot),Kt.groundColor.copy(rt.groundColor).multiplyScalar(Ot),n.hemi[I]=Kt,I++}}k>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=x,n.ambient[2]=g;let W=n.hash;(W.sunLength!==M||W.directionalLength!==b||W.pointLength!==S||W.spotLength!==N||W.rectAreaLength!==k||W.hemiLength!==I||W.numSunShadows!==y||W.numDirectionalShadows!==z||W.numPointShadows!==F||W.numSpotShadows!==m||W.numSpotMaps!==O)&&(n.sun.length=M,n.directional.length=b,n.spot.length=N,n.rectArea.length=k,n.point.length=S,n.hemi.length=I,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=D,n.sunShadowCascade.length=D,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.directionalShadowMatrix.length=z,n.pointShadow.length=F,n.pointShadowMap.length=F,n.pointShadowMatrix.length=F,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+O-nt,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=nt,W.sunLength=M,W.directionalLength=b,W.pointLength=S,W.spotLength=N,W.rectAreaLength=k,W.hemiLength=I,W.numSunShadows=y,W.numDirectionalShadows=z,W.numPointShadows=F,W.numSpotShadows=m,W.numSpotMaps=O,n.version=h2++)}function h(f,d){let x=0,g=0,M=0,y=0,D=0,b=0,S=d.matrixWorldInverse;for(let N=0,k=f.length;N<k;N++){let I=f[N];if(I.isSunLight){let z=n.sun[x];z.direction.setFromMatrixPosition(I.matrixWorld),z.direction.transformDirection(S),x++}else if(I.isDirectionalLight){let z=n.directional[g];z.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(S),g++}else if(I.isSpotLight){let z=n.spot[y];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(S),z.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(S),y++}else if(I.isRectAreaLight){let z=n.rectArea[D];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(S),a.identity(),r.copy(I.matrixWorld),r.premultiply(S),a.extractRotation(r),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),z.halfWidth.applyMatrix4(a),z.halfHeight.applyMatrix4(a),D++}else if(I.isPointLight){let z=n.point[M];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(S),M++}else if(I.isHemisphereLight){let z=n.hemi[b];z.direction.setFromMatrixPosition(I.matrixWorld),z.direction.transformDirection(S),b++}}}return{setup:c,setupView:h,state:n}}function z0(i){let t=new u2(i),e=[],n=[],s=[];function r(x){d.camera=x,e.length=0,n.length=0,s.length=0}function a(x){x.isLightProbeGrid?s.push(x):e.push(x)}function c(x){n.push(x)}function h(){t.setup(e),s.sort((x,g)=>x.priority-g.priority||x.id-g.id)}function f(x){t.setupView(e,x)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:f,pushLight:a,pushShadow:c}}function d2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),c;return a===void 0?(c=new z0(i),t.set(s,[c])):r>=a.length?(c=new z0(i),a.push(c)):c=a[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}var p2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m2=`uniform sampler2D shadow_pass;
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
}`,g2=[new gt(1,0,0),new gt(-1,0,0),new gt(0,1,0),new gt(0,-1,0),new gt(0,0,1),new gt(0,0,-1)],x2=[new gt(0,-1,0),new gt(0,-1,0),new gt(0,0,1),new gt(0,0,-1),new gt(0,-1,0),new gt(0,-1,0)],k0=new In,Wl=new gt,sd=new gt;function _2(i,t,e){let n=new ta,s=new ce,r=new ce,a=new _i,c=new ch,h=new hh,f={},d=e.maxTextureSize,x={[ra]:fs,[fs]:ra,[ki]:ki},g=new Ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:p2,fragmentShader:m2}),M=g.clone();M.defines.HORIZONTAL_PASS=1;let y=new $i;y.setAttribute("position",new Ws(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let D=new yi(y,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let S=this.type;this.render=function(F,m,O){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||F.length===0)return;this.type===Cp&&(Pn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Da);let nt=i.getRenderTarget(),W=i.getActiveCubeFace(),ct=i.getActiveMipmapLevel(),bt=i.state;bt.setBlending(Na),bt.buffers.depth.getReversed()===!0?bt.buffers.color.setClear(0,0,0,0):bt.buffers.color.setClear(1,1,1,1),bt.buffers.depth.setTest(!0),bt.setScissorTest(!1);let rt=S!==this.type;rt&&m.traverse(function(Rt){Rt.material&&(Array.isArray(Rt.material)?Rt.material.forEach(Ot=>Ot.needsUpdate=!0):Rt.material.needsUpdate=!0)});for(let Rt=0,Ot=F.length;Rt<Ot;Rt++){let Ht=F[Rt],Nt=Ht.shadow;if(Nt===void 0){Pn("WebGLShadowMap:",Ht,"has no shadow.");continue}if(Nt.autoUpdate===!1&&Nt.needsUpdate===!1)continue;s.copy(Nt.mapSize);let Kt=Nt.getFrameExtents();s.multiply(Kt),r.copy(Nt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Kt.x),s.x=r.x*Kt.x,Nt.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Kt.y),s.y=r.y*Kt.y,Nt.mapSize.y=r.y));let zt=i.state.buffers.depth.getReversed();if(Nt.camera._reversedDepth=zt,Nt.map===null||rt===!0){if(Nt.map!==null&&(Nt.map.depthTexture!==null&&(Nt.map.depthTexture.dispose(),Nt.map.depthTexture=null),Nt.map.dispose()),this.type===To){if(Ht.isPointLight){Pn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Nt.map=new Ls(s.x,s.y,{format:oa,type:cr,minFilter:hs,magFilter:hs,generateMipmaps:!1}),Nt.map.texture.name=Ht.name+".shadowMap",Nt.map.depthTexture=new Or(s.x,s.y,Fs),Nt.map.depthTexture.name=Ht.name+".shadowMapDepth",Nt.map.depthTexture.format=xr,Nt.map.depthTexture.compareFunction=null,Nt.map.depthTexture.minFilter=zi,Nt.map.depthTexture.magFilter=zi}else Ht.isPointLight?(Nt.map=new ql(s.x),Nt.map.depthTexture=new xl(s.x,lr)):(Nt.map=new Ls(s.x,s.y),Nt.map.depthTexture=new Or(s.x,s.y,lr)),Nt.map.depthTexture.name=Ht.name+".shadowMap",Nt.map.depthTexture.format=xr,this.type===Da?(Nt.map.depthTexture.compareFunction=zt?Yu:qu,Nt.map.depthTexture.minFilter=hs,Nt.map.depthTexture.magFilter=hs):(Nt.map.depthTexture.compareFunction=null,Nt.map.depthTexture.minFilter=zi,Nt.map.depthTexture.magFilter=zi);Nt.camera.updateProjectionMatrix()}Nt.map.isWebGLCubeRenderTarget!==!0&&(Nt.map.width!==s.x||Nt.map.height!==s.y)&&Nt.map.setSize(s.x,s.y);let $t=Nt.map.isWebGLCubeRenderTarget?6:Nt.getViewportCount();Ht.isPointLight!==!0&&Nt.updateMatrices(Ht,O);let de=(Nt.camera.layers.mask&4294967294)!==0?Nt.camera.layers:O.layers;for(let Bt=0;Bt<$t;Bt++){let Mn=Nt.getCamera(Bt);if(Ht.isPointLight){let kt=Nt.camera,pe=Nt.matrix,ye=Ht.distance||kt.far;ye!==kt.far&&(kt.far=ye,kt.updateProjectionMatrix()),Wl.setFromMatrixPosition(Ht.matrixWorld),kt.position.copy(Wl),sd.copy(kt.position),sd.add(g2[Bt]),kt.up.copy(x2[Bt]),kt.lookAt(sd),kt.updateMatrixWorld(),pe.makeTranslation(-Wl.x,-Wl.y,-Wl.z),k0.multiplyMatrices(kt.projectionMatrix,kt.matrixWorldInverse),Nt._frustum.setFromProjectionMatrix(k0,kt.coordinateSystem,kt.reversedDepth)}if(Nt.map.isWebGLCubeRenderTarget)i.setRenderTarget(Nt.map,Bt),i.clear();else{Bt===0&&(i.setRenderTarget(Nt.map),i.clear());let kt=Nt.getViewport(Bt);a.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),bt.viewport(a)}n=Nt.getFrustum(Bt),I(m,O,Mn,Ht,de,this.type)}Nt.isPointLightShadow!==!0&&this.type===To&&N(Nt,O),Nt.needsUpdate=!1}S=this.type,b.needsUpdate=!1,i.setRenderTarget(nt,W,ct)};function N(F,m){let O=t.update(D);g.defines.VSM_SAMPLES!==F.blurSamples&&(g.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null?F.mapPass=new Ls(s.x,s.y,{format:oa,type:cr}):(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)&&F.mapPass.setSize(F.map.width,F.map.height),g.uniforms.shadow_pass.value=F.map.depthTexture,g.uniforms.resolution.value.set(F.map.width,F.map.height),g.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(m,null,O,g,D,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value.set(F.map.width,F.map.height),M.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(m,null,O,M,D,null)}function k(F,m,O,nt){let W=null,ct=O.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(ct!==void 0)W=ct;else if(W=O.isPointLight===!0?h:c,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let bt=W.uuid,rt=m.uuid,Rt=f[bt];Rt===void 0&&(Rt={},f[bt]=Rt);let Ot=Rt[rt];Ot===void 0&&(Ot=W.clone(),Rt[rt]=Ot,m.addEventListener("dispose",z)),W=Ot}if(W.visible=m.visible,W.wireframe=m.wireframe,nt===To?W.side=m.shadowSide!==null?m.shadowSide:m.side:W.side=m.shadowSide!==null?m.shadowSide:x[m.side],W.alphaMap=m.alphaMap,W.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,W.map=m.map,W.clipShadows=m.clipShadows,W.clippingPlanes=m.clippingPlanes,W.clipIntersection=m.clipIntersection,W.displacementMap=m.displacementMap,W.displacementScale=m.displacementScale,W.displacementBias=m.displacementBias,W.wireframeLinewidth=m.wireframeLinewidth,W.linewidth=m.linewidth,O.isPointLight===!0&&W.isMeshDistanceMaterial===!0){let bt=i.properties.get(W);bt.light=O}return W}function I(F,m,O,nt,W,ct){if(F.visible===!1)return;if(F.layers.test(W)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&ct===To)&&(!F.frustumCulled||F.intersectsFrustum(n))){F.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,F.matrixWorld);let Rt=t.update(F),Ot=F.material;if(Array.isArray(Ot)){let Ht=Rt.groups;for(let Nt=0,Kt=Ht.length;Nt<Kt;Nt++){let zt=Ht[Nt],$t=Ot[zt.materialIndex];if($t&&$t.visible){let de=k(F,$t,nt,ct);F.onBeforeShadow(i,F,m,O,Rt,de,zt),i.renderBufferDirect(O,null,Rt,de,F,zt),F.onAfterShadow(i,F,m,O,Rt,de,zt)}}}else if(Ot.visible){let Ht=k(F,Ot,nt,ct);F.onBeforeShadow(i,F,m,O,Rt,Ht,null),i.renderBufferDirect(O,null,Rt,Ht,F,null),F.onAfterShadow(i,F,m,O,Rt,Ht,null)}}let rt=F.children;for(let Rt=0,Ot=rt.length;Rt<Ot;Rt++)I(rt[Rt],m,O,nt,W,ct)}function z(F){F.target.removeEventListener("dispose",z);for(let O in f){let nt=f[O],W=F.target.uuid;W in nt&&(nt[W].dispose(),delete nt[W])}}}function y2(i,t){function e(){let Q=!1,Vt=new _i,ie=null,me=new _i(0,0,0,0);return{setMask:function(Oe){ie!==Oe&&!Q&&(i.colorMask(Oe,Oe,Oe,Oe),ie=Oe)},setLocked:function(Oe){Q=Oe},setClear:function(Oe,Ge,bn,ae,Wn){Wn===!0&&(Oe*=ae,Ge*=ae,bn*=ae),Vt.set(Oe,Ge,bn,ae),me.equals(Vt)===!1&&(i.clearColor(Oe,Ge,bn,ae),me.copy(Vt))},reset:function(){Q=!1,ie=null,me.set(-1,0,0,0)}}}function n(){let Q=!1,Vt=!1,ie=null,me=null,Oe=null;return{setReversed:function(Ge){if(Vt!==Ge){let bn=t.get("EXT_clip_control");Ge?bn.clipControlEXT(bn.LOWER_LEFT_EXT,bn.ZERO_TO_ONE_EXT):bn.clipControlEXT(bn.LOWER_LEFT_EXT,bn.NEGATIVE_ONE_TO_ONE_EXT),Vt=Ge;let ae=Oe;Oe=null,this.setClear(ae)}},getReversed:function(){return Vt},setTest:function(Ge){Ge?ge(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(Ge){ie!==Ge&&!Q&&(i.depthMask(Ge),ie=Ge)},setFunc:function(Ge){if(Vt&&(Ge=l0[Ge]),me!==Ge){switch(Ge){case kc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Vc:i.depthFunc(i.LESS);break;case uo:i.depthFunc(i.LEQUAL);break;case Hc:i.depthFunc(i.EQUAL);break;case Wc:i.depthFunc(i.GEQUAL);break;case Xc:i.depthFunc(i.GREATER);break;case qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Ge}},setLocked:function(Ge){Q=Ge},setClear:function(Ge){Oe!==Ge&&(Oe=Ge,Vt&&(Ge=1-Ge),i.clearDepth(Ge))},reset:function(){Q=!1,ie=null,me=null,Oe=null,Vt=!1}}}function s(){let Q=!1,Vt=null,ie=null,me=null,Oe=null,Ge=null,bn=null,ae=null,Wn=null;return{setTest:function(hn){Q||(hn?ge(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(hn){Vt!==hn&&!Q&&(i.stencilMask(hn),Vt=hn)},setFunc:function(hn,Be,Bn){(ie!==hn||me!==Be||Oe!==Bn)&&(i.stencilFunc(hn,Be,Bn),ie=hn,me=Be,Oe=Bn)},setOp:function(hn,Be,Bn){(Ge!==hn||bn!==Be||ae!==Bn)&&(i.stencilOp(hn,Be,Bn),Ge=hn,bn=Be,ae=Bn)},setLocked:function(hn){Q=hn},setClear:function(hn){Wn!==hn&&(i.clearStencil(hn),Wn=hn)},reset:function(){Q=!1,Vt=null,ie=null,me=null,Oe=null,Ge=null,bn=null,ae=null,Wn=null}}}let r=new e,a=new n,c=new s,h={},f=new WeakMap,d={},x={},g={},M=new WeakMap,y=[],D=null,b=!1,S=null,N=null,k=null,I=null,z=null,F=null,m=null,O=new Vn(0,0,0),nt=0,W=!1,ct=null,bt=null,rt=null,Rt=null,Ot=null,Ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Nt=!1,Kt=0,zt=i.getParameter(i.VERSION);zt.indexOf("WebGL")!==-1?(Kt=parseFloat(/^WebGL (\d)/.exec(zt)[1]),Nt=Kt>=1):zt.indexOf("OpenGL ES")!==-1&&(Kt=parseFloat(/^OpenGL ES (\d)/.exec(zt)[1]),Nt=Kt>=2);let $t=null,de={},Bt=i.getParameter(i.SCISSOR_BOX),Mn=i.getParameter(i.VIEWPORT),kt=new _i().fromArray(Bt),pe=new _i().fromArray(Mn);function ye(Q,Vt,ie,me){let Oe=new Uint8Array(4),Ge=i.createTexture();i.bindTexture(Q,Ge),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bn=0;bn<ie;bn++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(Vt,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(Vt+bn,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return Ge}let Qe={};Qe[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Qe[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qe[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Qe[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),ge(i.DEPTH_TEST),a.setFunc(uo),Pe(!1),Tn(Au),ge(i.CULL_FACE),fe(Na);function ge(Q){d[Q]!==!0&&(i.enable(Q),d[Q]=!0)}function Te(Q){d[Q]!==!1&&(i.disable(Q),d[Q]=!1)}function jn(Q,Vt){return Q===i.FRAMEBUFFER?g[i.DRAW_FRAMEBUFFER]===Vt&&g[i.READ_FRAMEBUFFER]===Vt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Vt),g[i.DRAW_FRAMEBUFFER]=Vt,g[i.READ_FRAMEBUFFER]=Vt,!0):g[Q]===Vt?!1:(i.bindFramebuffer(Q,Vt),g[Q]=Vt,!0)}function dn(Q){return Q===i.FRAMEBUFFER&&(Q=i.DRAW_FRAMEBUFFER),g[Q]||null}function Hn(Q,Vt){let ie=y,me=!1;if(Q){ie=M.get(Vt),ie===void 0&&(ie=[],M.set(Vt,ie));let Oe=Q.textures;if(ie.length!==Oe.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Ge=0,bn=Oe.length;Ge<bn;Ge++)ie[Ge]=i.COLOR_ATTACHMENT0+Ge;ie.length=Oe.length,me=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,me=!0);me&&i.drawBuffers(ie)}function pn(Q){return D!==Q?(i.useProgram(Q),D=Q,!0):!1}let Jt={[Ua]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Lp]:i.FUNC_REVERSE_SUBTRACT};Jt[Dp]=i.MIN,Jt[Np]=i.MAX;let ve={[Up]:i.ZERO,[Fp]:i.ONE,[Op]:i.SRC_COLOR,[Pu]:i.SRC_ALPHA,[Hp]:i.SRC_ALPHA_SATURATE,[Gp]:i.DST_COLOR,[zp]:i.DST_ALPHA,[Bp]:i.ONE_MINUS_SRC_COLOR,[Iu]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[kp]:i.ONE_MINUS_DST_ALPHA,[Wp]:i.CONSTANT_COLOR,[Xp]:i.ONE_MINUS_CONSTANT_COLOR,[qp]:i.CONSTANT_ALPHA,[Yp]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(Q,Vt,ie,me,Oe,Ge,bn,ae,Wn,hn){if(Q===Na){b===!0&&(Te(i.BLEND),b=!1);return}if(b===!1&&(ge(i.BLEND),b=!0),Q!==Pp){if(Q!==S||hn!==W){if((N!==Ua||z!==Ua)&&(i.blendEquation(i.FUNC_ADD),N=Ua,z=Ua),hn)switch(Q){case Ao:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eu:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:vn("WebGLState: Invalid blending: ",Q);break}else switch(Q){case Ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ru:vn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:vn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vn("WebGLState: Invalid blending: ",Q);break}k=null,I=null,F=null,m=null,O.set(0,0,0),nt=0,S=Q,W=hn}return}Oe=Oe||Vt,Ge=Ge||ie,bn=bn||me,(Vt!==N||Oe!==z)&&(i.blendEquationSeparate(Jt[Vt],Jt[Oe]),N=Vt,z=Oe),(ie!==k||me!==I||Ge!==F||bn!==m)&&(i.blendFuncSeparate(ve[ie],ve[me],ve[Ge],ve[bn]),k=ie,I=me,F=Ge,m=bn),(ae.equals(O)===!1||Wn!==nt)&&(i.blendColor(ae.r,ae.g,ae.b,Wn),O.copy(ae),nt=Wn),S=Q,W=!1}function $e(Q,Vt){Q.side===ki?Te(i.CULL_FACE):ge(i.CULL_FACE);let ie=Q.side===fs;Vt&&(ie=!ie),Pe(ie),Q.blending===Ao&&Q.transparent===!1?fe(Na):fe(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),a.setFunc(Q.depthFunc),a.setTest(Q.depthTest),a.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let me=Q.stencilWrite;c.setTest(me),me&&(c.setMask(Q.stencilWriteMask),c.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),c.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Ln(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(Q){ct!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),ct=Q)}function Tn(Q){Q!==Ep?(ge(i.CULL_FACE),Q!==bt&&(Q===Au?i.cullFace(i.BACK):Q===Rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),bt=Q}function ln(Q){Q!==rt&&(Nt&&i.lineWidth(Q),rt=Q)}function Ln(Q,Vt,ie){Q?(ge(i.POLYGON_OFFSET_FILL),(Rt!==Vt||Ot!==ie)&&(Rt=Vt,Ot=ie,a.getReversed()&&(Vt=-Vt,ie=-ie),i.polygonOffset(Vt,ie))):Te(i.POLYGON_OFFSET_FILL)}function Zn(Q){Q?ge(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function ni(Q){Q===void 0&&(Q=i.TEXTURE0+Ht-1),$t!==Q&&(i.activeTexture(Q),$t=Q)}function pt(Q,Vt,ie){ie===void 0&&($t===null?ie=i.TEXTURE0+Ht-1:ie=$t);let me=de[ie];me===void 0&&(me={type:void 0,texture:void 0},de[ie]=me),(me.type!==Q||me.texture!==Vt)&&($t!==ie&&(i.activeTexture(ie),$t=ie),i.bindTexture(Q,Vt||Qe[Q]),me.type=Q,me.texture=Vt)}function Ri(){let Q=de[$t];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function qn(){try{i.compressedTexImage2D(...arguments)}catch(Q){vn("WebGLState:",Q)}}function hi(){try{i.compressedTexImage3D(...arguments)}catch(Q){vn("WebGLState:",Q)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(Q){vn("WebGLState:",Q)}}function Je(){try{i.texSubImage3D(...arguments)}catch(Q){vn("WebGLState:",Q)}}function un(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){vn("WebGLState:",Q)}}function xn(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){vn("WebGLState:",Q)}}function G(){try{i.texStorage2D(...arguments)}catch(Q){vn("WebGLState:",Q)}}function P(){try{i.texStorage3D(...arguments)}catch(Q){vn("WebGLState:",Q)}}function Ct(){try{i.texImage2D(...arguments)}catch(Q){vn("WebGLState:",Q)}}function se(){try{i.texImage3D(...arguments)}catch(Q){vn("WebGLState:",Q)}}function Yt(Q){return x[Q]!==void 0?x[Q]:i.getParameter(Q)}function Me(Q,Vt){x[Q]!==Vt&&(i.pixelStorei(Q,Vt),x[Q]=Vt)}function Ie(Q){kt.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),kt.copy(Q))}function Wt(Q){pe.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),pe.copy(Q))}function qt(Q,Vt){let ie=f.get(Vt);ie===void 0&&(ie=new WeakMap,f.set(Vt,ie));let me=ie.get(Q);me===void 0&&(me=i.getUniformBlockIndex(Vt,Q.name),i.uniformBlockBinding(Vt,me,me),ie.set(Q,me))}function Le(Q,Vt,ie){let Oe=f.get(Vt).get(Q);h[Oe]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Oe,ie),h[Oe]=ie)}function tn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},x={},$t=null,de={},g={},h={},M=new WeakMap,y=[],D=null,b=!1,S=null,N=null,k=null,I=null,z=null,F=null,m=null,O=new Vn(0,0,0),nt=0,W=!1,ct=null,bt=null,rt=null,Rt=null,Ot=null,kt.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:ge,disable:Te,bindFramebuffer:jn,getBoundFramebuffer:dn,drawBuffers:Hn,useProgram:pn,setBlending:fe,setMaterial:$e,setFlipSided:Pe,setCullFace:Tn,setLineWidth:ln,setPolygonOffset:Ln,setScissorTest:Zn,activeTexture:ni,bindTexture:pt,unbindTexture:Ri,compressedTexImage2D:qn,compressedTexImage3D:hi,texImage2D:Ct,texImage3D:se,pixelStorei:Me,getParameter:Yt,updateUBOMapping:qt,uniformBlockBinding:Le,texStorage2D:G,texStorage3D:P,texSubImage2D:Ae,texSubImage3D:Je,compressedTexSubImage2D:un,compressedTexSubImage3D:xn,scissor:Ie,viewport:Wt,reset:tn}}function v2(i,t,e,n,s,r,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ce,d=new WeakMap,x=new Set,g,M=new WeakMap,y=new Set,D=new FinalizationRegistry(G=>y.delete(G)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(G,P){return b?new OffscreenCanvas(G,P):al("canvas")}function N(G,P,Ct){let se=1,Yt=xn(G);if((Yt.width>Ct||Yt.height>Ct)&&(se=Ct/Math.max(Yt.width,Yt.height)),se<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let Me=Math.floor(se*Yt.width),Ie=Math.floor(se*Yt.height);g===void 0&&(g=S(Me,Ie));let Wt=P?S(Me,Ie):g;return Wt.width=Me,Wt.height=Ie,Wt.getContext("2d").drawImage(G,0,0,Me,Ie),Pn("WebGLRenderer: Texture has been resized from ("+Yt.width+"x"+Yt.height+") to ("+Me+"x"+Ie+")."),Wt}else return"data"in G&&Pn("WebGLRenderer: Image in DataTexture is too big ("+Yt.width+"x"+Yt.height+")."),G;return G}function k(G){return G.type===Fs&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:G.generateMipmaps}function I(G){i.generateMipmap(G)}function z(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function F(G,P,Ct,se,Yt,Me=!1){if(G!==null){if(i[G]!==void 0)return i[G];Pn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Ie;se&&(Ie=t.get("EXT_texture_norm16"),Ie||Pn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Wt=P;if(P===i.RED&&(Ct===i.FLOAT&&(Wt=i.R32F),Ct===i.HALF_FLOAT&&(Wt=i.R16F),Ct===i.UNSIGNED_BYTE&&(Wt=i.R8),Ct===i.UNSIGNED_SHORT&&Ie&&(Wt=Ie.R16_EXT),Ct===i.SHORT&&Ie&&(Wt=Ie.R16_SNORM_EXT)),P===i.RED_INTEGER&&(Ct===i.UNSIGNED_BYTE&&(Wt=i.R8UI),Ct===i.UNSIGNED_SHORT&&(Wt=i.R16UI),Ct===i.UNSIGNED_INT&&(Wt=i.R32UI),Ct===i.BYTE&&(Wt=i.R8I),Ct===i.SHORT&&(Wt=i.R16I),Ct===i.INT&&(Wt=i.R32I)),P===i.RG&&(Ct===i.FLOAT&&(Wt=i.RG32F),Ct===i.HALF_FLOAT&&(Wt=i.RG16F),Ct===i.UNSIGNED_BYTE&&(Wt=i.RG8),Ct===i.UNSIGNED_SHORT&&Ie&&(Wt=Ie.RG16_EXT),Ct===i.SHORT&&Ie&&(Wt=Ie.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(Ct===i.UNSIGNED_BYTE&&(Wt=i.RG8UI),Ct===i.UNSIGNED_SHORT&&(Wt=i.RG16UI),Ct===i.UNSIGNED_INT&&(Wt=i.RG32UI),Ct===i.BYTE&&(Wt=i.RG8I),Ct===i.SHORT&&(Wt=i.RG16I),Ct===i.INT&&(Wt=i.RG32I)),P===i.RGB_INTEGER&&(Ct===i.UNSIGNED_BYTE&&(Wt=i.RGB8UI),Ct===i.UNSIGNED_SHORT&&(Wt=i.RGB16UI),Ct===i.UNSIGNED_INT&&(Wt=i.RGB32UI),Ct===i.BYTE&&(Wt=i.RGB8I),Ct===i.SHORT&&(Wt=i.RGB16I),Ct===i.INT&&(Wt=i.RGB32I)),P===i.RGBA_INTEGER&&(Ct===i.UNSIGNED_BYTE&&(Wt=i.RGBA8UI),Ct===i.UNSIGNED_SHORT&&(Wt=i.RGBA16UI),Ct===i.UNSIGNED_INT&&(Wt=i.RGBA32UI),Ct===i.BYTE&&(Wt=i.RGBA8I),Ct===i.SHORT&&(Wt=i.RGBA16I),Ct===i.INT&&(Wt=i.RGBA32I)),P===i.RGB&&(Ct===i.UNSIGNED_SHORT&&Ie&&(Wt=Ie.RGB16_EXT),Ct===i.SHORT&&Ie&&(Wt=Ie.RGB16_SNORM_EXT),Ct===i.UNSIGNED_INT_5_9_9_9_REV&&(Wt=i.RGB9_E5),Ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(Wt=i.R11F_G11F_B10F)),P===i.RGBA){let qt=Me?rl:ei.getTransfer(Yt);Ct===i.FLOAT&&(Wt=i.RGBA32F),Ct===i.HALF_FLOAT&&(Wt=i.RGBA16F),Ct===i.UNSIGNED_BYTE&&(Wt=qt===pi?i.SRGB8_ALPHA8:i.RGBA8),Ct===i.UNSIGNED_SHORT&&Ie&&(Wt=Ie.RGBA16_EXT),Ct===i.SHORT&&Ie&&(Wt=Ie.RGBA16_SNORM_EXT),Ct===i.UNSIGNED_SHORT_4_4_4_4&&(Wt=i.RGBA4),Ct===i.UNSIGNED_SHORT_5_5_5_1&&(Wt=i.RGB5_A1)}return(Wt===i.R16F||Wt===i.R32F||Wt===i.RG16F||Wt===i.RG32F||Wt===i.RGBA16F||Wt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Wt}function m(G,P){let Ct;return G?P===null||P===lr||P===Oa?Ct=i.DEPTH24_STENCIL8:P===Fs?Ct=i.DEPTH32F_STENCIL8:P===Eo&&(Ct=i.DEPTH24_STENCIL8,Pn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===lr||P===Oa?Ct=i.DEPTH_COMPONENT24:P===Fs?Ct=i.DEPTH_COMPONENT32F:P===Eo&&(Ct=i.DEPTH_COMPONENT16),Ct}function O(G,P){return k(G)===!0||G.isFramebufferTexture&&G.minFilter!==zi&&G.minFilter!==hs?Math.log2(Math.max(P.width,P.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?P.mipmaps.length:1}function nt(G){let P=new WeakRef(G);n.get(G).__ref=P,y.add(P),D.register(G,P,P)}function W(G){let P=n.get(G).__ref;P!==void 0&&(y.delete(P),D.unregister(P))}function ct(G){rt(G.target)}function bt(G){Rt(G.target)}function rt(G){G.removeEventListener("dispose",ct),W(G),Ht(G),G.isVideoTexture&&d.delete(G),G.isHTMLTexture&&x.delete(G)}function Rt(G){G.removeEventListener("dispose",bt),W(G),Kt(G)}function Ot(){for(let G of y){let P=G.deref();P!==void 0&&(P.isRenderTarget===!0?Rt(P):rt(P))}y.clear(),x.clear()}function Ht(G){let P=n.get(G);if(P.__webglInit===void 0)return;let Ct=G.source,se=M.get(Ct);if(se){let Yt=se[P.__cacheKey];Yt.usedTimes--,Yt.usedTimes===0&&Nt(G),Object.keys(se).length===0&&M.delete(Ct)}n.remove(G)}function Nt(G){let P=n.get(G);i.deleteTexture(P.__webglTexture);let Ct=G.source,se=M.get(Ct);delete se[P.__cacheKey],a.memory.textures--}function Kt(G){let P=n.get(G);P.__depthDisposeCallback&&P.__depthDisposeCallback();let Ct=G.depthTexture;if(Ct&&Ct.renderTarget===G&&rt(Ct),G.isWebGLCubeRenderTarget)for(let Yt=0;Yt<6;Yt++){if(Array.isArray(P.__webglFramebuffer[Yt]))for(let Me=0;Me<P.__webglFramebuffer[Yt].length;Me++)i.deleteFramebuffer(P.__webglFramebuffer[Yt][Me]);else i.deleteFramebuffer(P.__webglFramebuffer[Yt]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[Yt])}else{if(Array.isArray(P.__webglFramebuffer))for(let Yt=0;Yt<P.__webglFramebuffer.length;Yt++)i.deleteFramebuffer(P.__webglFramebuffer[Yt]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Yt=0;Yt<P.__webglColorRenderbuffer.length;Yt++)P.__webglColorRenderbuffer[Yt]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[Yt]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let se=G.textures;for(let Yt=0,Me=se.length;Yt<Me;Yt++){let Ie=n.get(se[Yt]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(se[Yt])}n.remove(G)}let zt=0;function $t(){zt=0}function de(){return zt}function Bt(G){zt=G}function Mn(){let G=zt;return G>=s.maxTextures&&Pn("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),zt+=1,G}function kt(G){let P=[];return P.push(G.wrapS),P.push(G.wrapT),P.push(G.wrapR||0),P.push(G.magFilter),P.push(G.minFilter),P.push(G.anisotropy),P.push(G.internalFormat),P.push(G.format),P.push(G.type),P.push(G.generateMipmaps),P.push(G.mipmapsAutoUpdate),P.push(G.premultiplyAlpha),P.push(G.flipY),P.push(G.unpackAlignment),P.push(G.colorSpace),P.join()}function pe(G,P){let Ct=n.get(G);if(G.isVideoTexture&&Je(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&Ct.__version!==G.version){let se=G.image;if(se===null)Pn("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Pn("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(Ct,G,P);return}}else G.isExternalTexture&&(Ct.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Ct.__webglTexture,i.TEXTURE0+P)}function ye(G,P){let Ct=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&Ct.__version!==G.version){fe(Ct,G,P);return}else G.isExternalTexture&&(Ct.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Ct.__webglTexture,i.TEXTURE0+P)}function Qe(G,P){let Ct=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&Ct.__version!==G.version){fe(Ct,G,P);return}e.bindTexture(i.TEXTURE_3D,Ct.__webglTexture,i.TEXTURE0+P)}function ge(G,P){let Ct=n.get(G);if(G.version>0&&Ct.__version!==G.version){$e(Ct,G,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Ct.__webglTexture,i.TEXTURE0+P)}let Te={[wa]:i.REPEAT,[Es]:i.CLAMP_TO_EDGE,[Yc]:i.MIRRORED_REPEAT},jn={[zi]:i.NEAREST,[wh]:i.NEAREST_MIPMAP_NEAREST,[zu]:i.NEAREST_MIPMAP_LINEAR,[hs]:i.LINEAR,[Jp]:i.LINEAR_MIPMAP_NEAREST,[Fa]:i.LINEAR_MIPMAP_LINEAR},dn={[t0]:i.NEVER,[Zu]:i.ALWAYS,[e0]:i.LESS,[qu]:i.LEQUAL,[n0]:i.EQUAL,[Yu]:i.GEQUAL,[i0]:i.GREATER,[s0]:i.NOTEQUAL};function Hn(G,P){let Ct=P.magFilter,se=P.minFilter;if(P.type===Fs&&P.format!==xr&&P.format!==wr&&t.has("OES_texture_float_linear")===!1&&((Ct!==zi||se!==zi&&se!==wh)&&gr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Ct=zi,se=se!==zi&&se!==hs&&P.mipmaps.length>0?wh:zi),i.texParameteri(G,i.TEXTURE_WRAP_S,Te[P.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,Te[P.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,Te[P.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,jn[Ct]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,jn[se]),P.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,dn[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===zi||P.minFilter!==zu&&P.minFilter!==Fa||P.type===Fs&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let Yt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(G,Yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function pn(G,P){let Ct=!1;G.__webglInit===void 0&&(G.__webglInit=!0,P.addEventListener("dispose",ct),nt(P));let se=P.source,Yt=M.get(se);Yt===void 0&&(Yt={},M.set(se,Yt));let Me=kt(P);if(Me!==G.__cacheKey){Yt[Me]===void 0&&(Yt[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Ct=!0),Yt[Me].usedTimes++;let Ie=Yt[G.__cacheKey];Ie!==void 0&&(Yt[G.__cacheKey].usedTimes--,Ie.usedTimes===0&&Nt(P)),G.__cacheKey=Me,G.__webglTexture=Yt[Me].texture}return Ct}function Jt(G,P,Ct){return Math.floor(Math.floor(G/Ct)/P)}function ve(G,P,Ct,se){let Me=G.updateRanges;if(Me.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,Ct,se,P.data);else{Me.sort((tn,Q)=>tn.start-Q.start);let Ie=0;for(let tn=1;tn<Me.length;tn++){let Q=Me[Ie],Vt=Me[tn],ie=Q.start+Q.count,me=Jt(Vt.start,P.width,4),Oe=Jt(Q.start,P.width,4);Vt.start<=ie+1&&me===Oe&&Jt(Vt.start+Vt.count-1,P.width,4)===me?Q.count=Math.max(Q.count,Vt.start+Vt.count-Q.start):(++Ie,Me[Ie]=Vt)}Me.length=Ie+1;let Wt=e.getParameter(i.UNPACK_ROW_LENGTH),qt=e.getParameter(i.UNPACK_SKIP_PIXELS),Le=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let tn=0,Q=Me.length;tn<Q;tn++){let Vt=Me[tn],ie=Math.floor(Vt.start/4),me=Math.ceil(Vt.count/4),Oe=ie%P.width,Ge=Math.floor(ie/P.width),bn=me,ae=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),e.texSubImage2D(i.TEXTURE_2D,0,Oe,Ge,bn,ae,Ct,se,P.data)}G.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Wt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function fe(G,P,Ct){let se=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(se=i.TEXTURE_3D);let Yt=pn(G,P),Me=P.source;e.bindTexture(se,G.__webglTexture,i.TEXTURE0+Ct);let Ie=n.get(Me);if(Me.version!==Ie.__version||Yt===!0){if(e.activeTexture(i.TEXTURE0+Ct),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let ae=ei.getPrimaries(ei.workingColorSpace),Wn=P.colorSpace===Gr?null:ei.getPrimaries(P.colorSpace),hn=P.colorSpace===Gr||ae===Wn?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,hn)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let qt=N(P.image,!1,s.maxTextureSize);qt=un(P,qt);let Le=r.convert(P.format,P.colorSpace),tn=r.convert(P.type),Q=F(P.internalFormat,Le,tn,P.normalized,P.colorSpace,P.isVideoTexture);Hn(se,P);let Vt,ie=P.mipmaps,me=P.isVideoTexture!==!0,Oe=Ie.__version===void 0||Yt===!0,Ge=Me.dataReady,bn=O(P,qt);if(P.isDepthTexture)Q=m(P.format===wr,P.type),Oe&&(me?e.texStorage2D(i.TEXTURE_2D,1,Q,qt.width,qt.height):e.texImage2D(i.TEXTURE_2D,0,Q,qt.width,qt.height,0,Le,tn,null));else if(P.isDataTexture)if(ie.length>0){me&&Oe&&e.texStorage2D(i.TEXTURE_2D,bn,Q,ie[0].width,ie[0].height);for(let ae=0,Wn=ie.length;ae<Wn;ae++)Vt=ie[ae],me?Ge&&e.texSubImage2D(i.TEXTURE_2D,ae,0,0,Vt.width,Vt.height,Le,tn,Vt.data):e.texImage2D(i.TEXTURE_2D,ae,Q,Vt.width,Vt.height,0,Le,tn,Vt.data);P.generateMipmaps=!1}else me?(Oe&&e.texStorage2D(i.TEXTURE_2D,bn,Q,qt.width,qt.height),Ge&&ve(P,qt,Le,tn)):e.texImage2D(i.TEXTURE_2D,0,Q,qt.width,qt.height,0,Le,tn,qt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){me&&Oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bn,Q,ie[0].width,ie[0].height,qt.depth);for(let ae=0,Wn=ie.length;ae<Wn;ae++)if(Vt=ie[ae],P.format!==hr)if(Le!==null)if(me){if(Ge)if(P.layerUpdates.size>0){let hn=nd(Vt.width,Vt.height,P.format,P.type);for(let Be of P.layerUpdates){let Bn=Vt.data.subarray(Be*hn/Vt.data.BYTES_PER_ELEMENT,(Be+1)*hn/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Be,Vt.width,Vt.height,1,Le,Bn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Vt.width,Vt.height,qt.depth,Le,Vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Q,Vt.width,Vt.height,qt.depth,0,Vt.data,0,0);else Pn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ge&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Vt.width,Vt.height,qt.depth,Le,tn,Vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ae,Q,Vt.width,Vt.height,qt.depth,0,Le,tn,Vt.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{me&&Oe&&e.texStorage2D(i.TEXTURE_2D,bn,Q,ie[0].width,ie[0].height);for(let ae=0,Wn=ie.length;ae<Wn;ae++)Vt=ie[ae],P.format!==hr?Le!==null?me?Ge&&e.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Vt.width,Vt.height,Le,Vt.data):e.compressedTexImage2D(i.TEXTURE_2D,ae,Q,Vt.width,Vt.height,0,Vt.data):Pn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ge&&e.texSubImage2D(i.TEXTURE_2D,ae,0,0,Vt.width,Vt.height,Le,tn,Vt.data):e.texImage2D(i.TEXTURE_2D,ae,Q,Vt.width,Vt.height,0,Le,tn,Vt.data)}else if(P.isDataArrayTexture)if(me){if(Oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bn,Q,qt.width,qt.height,qt.depth),Ge)if(P.layerUpdates.size>0){let ae=nd(qt.width,qt.height,P.format,P.type);for(let Wn of P.layerUpdates){let hn=qt.data.subarray(Wn*ae/qt.data.BYTES_PER_ELEMENT,(Wn+1)*ae/qt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wn,qt.width,qt.height,1,Le,tn,hn)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,qt.width,qt.height,qt.depth,Le,tn,qt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,qt.width,qt.height,qt.depth,0,Le,tn,qt.data);else if(P.isData3DTexture)me?(Oe&&e.texStorage3D(i.TEXTURE_3D,bn,Q,qt.width,qt.height,qt.depth),Ge&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,qt.width,qt.height,qt.depth,Le,tn,qt.data)):e.texImage3D(i.TEXTURE_3D,0,Q,qt.width,qt.height,qt.depth,0,Le,tn,qt.data);else if(P.isFramebufferTexture){if(Oe)if(me)e.texStorage2D(i.TEXTURE_2D,bn,Q,qt.width,qt.height);else{let ae=qt.width,Wn=qt.height;for(let hn=0;hn<bn;hn++)e.texImage2D(i.TEXTURE_2D,hn,Q,ae,Wn,0,Le,tn,null),ae>>=1,Wn>>=1}}else if(P.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),qt.hasAttribute("drawable")||qt.setAttribute("drawable",""),qt.parentNode!==ae){ae.appendChild(qt),x.add(P),ae.onpaint=Bn=>{let Ni=Bn.changedElements;for(let us of x)Ni.includes(us.image)&&(us.needsUpdate=!0)},ae.requestPaint();return}let Wn;try{Wn=ae.getElementImageDefaultSize(qt)}catch(Bn){if(Bn.name!=="InvalidStateError")throw Bn;ae.requestPaint();return}let hn=Math.ceil(Wn.width),Be=Math.ceil(Wn.height);if(hn===0||Be===0)return;(Oe||G.__width!==hn||G.__height!==Be)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,hn,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),G.__width=hn,G.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,qt,{width:hn,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(me&&Oe){let ae=xn(ie[0]);e.texStorage2D(i.TEXTURE_2D,bn,Q,ae.width,ae.height)}for(let ae=0,Wn=ie.length;ae<Wn;ae++)Vt=ie[ae],me?Ge&&e.texSubImage2D(i.TEXTURE_2D,ae,0,0,Le,tn,Vt):e.texImage2D(i.TEXTURE_2D,ae,Q,Le,tn,Vt);P.generateMipmaps=!1}else if(me){if(Oe){let ae=xn(qt);e.texStorage2D(i.TEXTURE_2D,bn,Q,ae.width,ae.height)}Ge&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,tn,qt)}else e.texImage2D(i.TEXTURE_2D,0,Q,Le,tn,qt);k(P)&&P.mipmapsAutoUpdate===!0&&I(se),Ie.__version=Me.version,P.onUpdate&&P.onUpdate(P)}G.__version=P.version}function $e(G,P,Ct){if(P.image.length!==6)return;let se=pn(G,P),Yt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+Ct);let Me=n.get(Yt);if(Yt.version!==Me.__version||se===!0){e.activeTexture(i.TEXTURE0+Ct);let Ie=ei.getPrimaries(ei.workingColorSpace),Wt=P.colorSpace===Gr?null:ei.getPrimaries(P.colorSpace),qt=P.colorSpace===Gr||Ie===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Le=P.isCompressedTexture||P.image[0].isCompressedTexture,tn=P.image[0]&&P.image[0].isDataTexture,Q=[];for(let Be=0;Be<6;Be++)!Le&&!tn?Q[Be]=N(P.image[Be],!0,s.maxCubemapSize):Q[Be]=tn?P.image[Be].image:P.image[Be],Q[Be]=un(P,Q[Be]);let Vt=Q[0],ie=r.convert(P.format,P.colorSpace),me=r.convert(P.type),Oe=F(P.internalFormat,ie,me,P.normalized,P.colorSpace),Ge=P.isVideoTexture!==!0,bn=Me.__version===void 0||se===!0,ae=Yt.dataReady,Wn=O(P,Vt);Hn(i.TEXTURE_CUBE_MAP,P);let hn;if(P.isDepthTexture){if(Oe=m(P.format===wr,P.type),bn)if(Ge)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Oe,Vt.width,Vt.height);else for(let Be=0;Be<6;Be++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,Vt.width,Vt.height,0,ie,me,null)}else if(Le){Ge&&bn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wn,Oe,Vt.width,Vt.height);for(let Be=0;Be<6;Be++){hn=Q[Be].mipmaps;for(let Bn=0;Bn<hn.length;Bn++){let Ni=hn[Bn];P.format!==hr?ie!==null?Ge?ae&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Bn,0,0,Ni.width,Ni.height,ie,Ni.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Bn,Oe,Ni.width,Ni.height,0,Ni.data):Pn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Bn,0,0,Ni.width,Ni.height,ie,me,Ni.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Bn,Oe,Ni.width,Ni.height,0,ie,me,Ni.data)}}}else{if(hn=P.mipmaps,Ge&&bn){hn.length>0&&Wn++;let Be=xn(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wn,Oe,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(tn){Ge?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Q[Be].width,Q[Be].height,ie,me,Q[Be].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,Q[Be].width,Q[Be].height,0,ie,me,Q[Be].data);for(let Bn=0;Bn<hn.length;Bn++){let us=hn[Bn].image[Be].image;Ge?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Bn+1,0,0,us.width,us.height,ie,me,us.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Bn+1,Oe,us.width,us.height,0,ie,me,us.data)}}else{Ge?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ie,me,Q[Be]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,ie,me,Q[Be]);for(let Bn=0;Bn<hn.length;Bn++){let Ni=hn[Bn];Ge?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Bn+1,0,0,ie,me,Ni.image[Be]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Bn+1,Oe,ie,me,Ni.image[Be])}}}k(P)&&P.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),Me.__version=Yt.version,P.onUpdate&&P.onUpdate(P)}G.__version=P.version}function Pe(G,P,Ct,se,Yt,Me){let Ie=r.convert(Ct.format,Ct.colorSpace),Wt=r.convert(Ct.type),qt=F(Ct.internalFormat,Ie,Wt,Ct.normalized,Ct.colorSpace),Le=n.get(P),tn=n.get(Ct);if(tn.__renderTarget=P,!Le.__hasExternalTextures){let Q=Math.max(1,P.width>>Me),Vt=Math.max(1,P.height>>Me);Yt===i.TEXTURE_3D||Yt===i.TEXTURE_2D_ARRAY?e.texImage3D(Yt,Me,qt,Q,Vt,P.depth,0,Ie,Wt,null):e.texImage2D(Yt,Me,qt,Q,Vt,0,Ie,Wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,G),Ae(P)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Yt,tn.__webglTexture,0,hi(P)):(Yt===i.TEXTURE_2D||Yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,Yt,tn.__webglTexture,Me),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(G,P,Ct){if(i.bindRenderbuffer(i.RENDERBUFFER,G),P.depthBuffer){let se=P.depthTexture,Yt=se&&se.isDepthTexture?se.type:null,Me=m(P.stencilBuffer,Yt),Ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(P)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,hi(P),Me,P.width,P.height):Ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,hi(P),Me,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Me,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,G)}else{let se=P.textures;for(let Yt=0;Yt<se.length;Yt++){let Me=se[Yt],Ie=r.convert(Me.format,Me.colorSpace),Wt=r.convert(Me.type),qt=F(Me.internalFormat,Ie,Wt,Me.normalized,Me.colorSpace);Ae(P)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,hi(P),qt,P.width,P.height):Ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,hi(P),qt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,qt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ln(G,P,Ct){let se=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,G),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Yt=n.get(P.depthTexture);Yt.__renderTarget=P;let Me=se?P.depthTexture.image[0]:P.depthTexture.image;(!Yt.__webglTexture||Me.width!==P.width||Me.height!==P.height)&&(Me.width=P.width,Me.height=P.height,P.depthTexture.needsUpdate=!0),se?ge(P.depthTexture,0):pe(P.depthTexture,0);let Ie=Yt.__webglTexture,Wt=hi(P),qt=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct:i.TEXTURE_2D,Le=P.depthTexture.format===wr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===xr)Ae(P)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,qt,Ie,0,Wt):i.framebufferTexture2D(i.FRAMEBUFFER,Le,qt,Ie,0);else if(P.depthTexture.format===wr)Ae(P)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,qt,Ie,0,Wt):i.framebufferTexture2D(i.FRAMEBUFFER,Le,qt,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ln(G){let P=n.get(G),Ct=G.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==G.depthTexture){let se=G.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),se){let Yt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,se.removeEventListener("dispose",Yt)};se.addEventListener("dispose",Yt),P.__depthDisposeCallback=Yt}P.__boundDepthTexture=se}if(G.depthTexture&&!P.__autoAllocateDepthBuffer)if(Ct)for(let se=0;se<6;se++)ln(P.__webglFramebuffer[se],G,se);else G.texture.mipmaps.length>0?ln(P.__webglFramebuffer[0],G,0):ln(P.__webglFramebuffer,G,0);else if(Ct){P.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[se]),P.__webglDepthbuffer[se]===void 0)P.__webglDepthbuffer[se]=i.createRenderbuffer(),Tn(P.__webglDepthbuffer[se],G,!1);else{let Yt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=P.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,Yt,i.RENDERBUFFER,Me)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Tn(P.__webglDepthbuffer,G,!1);else{let Yt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,Yt,i.RENDERBUFFER,Me)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(G,P,Ct){let se=n.get(G);P!==void 0&&Pe(se.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Ct!==void 0&&Ln(G)}function ni(G){let P=G.texture,Ct=n.get(G),se=n.get(P);G.addEventListener("dispose",bt),nt(G);let Yt=G.textures,Me=G.isWebGLCubeRenderTarget===!0,Ie=Yt.length>1;if(Ie||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=P.version,a.memory.textures++),Me){Ct.__webglFramebuffer=[];for(let Wt=0;Wt<6;Wt++)if(P.mipmaps.length>0){Ct.__webglFramebuffer[Wt]=[];for(let qt=0;qt<P.mipmaps.length;qt++)Ct.__webglFramebuffer[Wt][qt]=i.createFramebuffer()}else Ct.__webglFramebuffer[Wt]=i.createFramebuffer()}else{if(P.mipmaps.length>0){Ct.__webglFramebuffer=[];for(let Wt=0;Wt<P.mipmaps.length;Wt++)Ct.__webglFramebuffer[Wt]=i.createFramebuffer()}else Ct.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let Wt=0,qt=Yt.length;Wt<qt;Wt++){let Le=n.get(Yt[Wt]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),a.memory.textures++)}if(G.samples>0&&Ae(G)===!1){Ct.__webglMultisampledFramebuffer=i.createFramebuffer(),Ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);for(let Wt=0;Wt<Yt.length;Wt++){let qt=Yt[Wt];Ct.__webglColorRenderbuffer[Wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Wt]);let Le=r.convert(qt.format,qt.colorSpace),tn=r.convert(qt.type),Q=F(qt.internalFormat,Le,tn,qt.normalized,qt.colorSpace,G.isXRRenderTarget===!0),Vt=hi(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Q,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(Ct.__webglDepthRenderbuffer=i.createRenderbuffer(),Tn(Ct.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){e.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Hn(i.TEXTURE_CUBE_MAP,P);for(let Wt=0;Wt<6;Wt++)if(P.mipmaps.length>0)for(let qt=0;qt<P.mipmaps.length;qt++)Pe(Ct.__webglFramebuffer[Wt][qt],G,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,qt);else Pe(Ct.__webglFramebuffer[Wt],G,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0);k(P)?I(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(Ie){for(let Wt=0,qt=Yt.length;Wt<qt;Wt++){let Le=Yt[Wt],tn=n.get(Le),Q=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Q=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,tn.__webglTexture),Hn(Q,Le),Pe(Ct.__webglFramebuffer,G,Le,i.COLOR_ATTACHMENT0+Wt,Q,0),k(Le)&&I(Q)}e.unbindTexture()}else{let Wt=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Wt=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Wt,se.__webglTexture),Hn(Wt,P),P.mipmaps.length>0)for(let qt=0;qt<P.mipmaps.length;qt++)Pe(Ct.__webglFramebuffer[qt],G,P,i.COLOR_ATTACHMENT0,Wt,qt);else Pe(Ct.__webglFramebuffer,G,P,i.COLOR_ATTACHMENT0,Wt,0);k(P)?I(Wt):P.mipmaps.length>0&&i.texParameteri(Wt,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&Ln(G)}function pt(G){let P=G.textures;for(let Ct=0,se=P.length;Ct<se;Ct++){let Yt=P[Ct];if(k(Yt)&&Yt.mipmapsAutoUpdate===!0){let Me=z(G),Ie=n.get(Yt).__webglTexture;e.bindTexture(Me,Ie),I(Me),e.unbindTexture()}}}let Ri=[];function qn(G){if(G.samples>0){if(Ae(G)===!1){let P=G.textures,Ct=G.width,se=G.height,Yt=i.COLOR_BUFFER_BIT,Me=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(G),Wt=P.length>1;if(Wt)for(let Le=0;Le<P.length;Le++)e.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Le=0;Le<P.length;Le++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(Yt|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(Yt|=i.STENCIL_BUFFER_BIT)),Wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Le]);let tn=n.get(P[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tn,0)}i.blitFramebuffer(0,0,Ct,se,0,0,Ct,se,Yt,i.NEAREST),h===!0&&(Ri.length=0,Ri.push(i.COLOR_ATTACHMENT0+Le),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&Ri.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ri))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Wt)for(let Le=0;Le<P.length;Le++){e.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Le]);let tn=n.get(P[Le]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,tn,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&h){let P=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function hi(G){return Math.min(s.maxSamples,G.samples)}function Ae(G){let P=n.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Je(G){let P=a.render.frame;d.get(G)!==P&&(d.set(G,P),G.update())}function un(G,P){let Ct=G.colorSpace,se=G.format,Yt=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||Ct!==sl&&Ct!==Gr&&(ei.getTransfer(Ct)===pi?(se!==hr||Yt!==Rs)&&Pn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vn("WebGLTextures: Unsupported texture color space:",Ct)),P}function xn(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(f.width=G.naturalWidth||G.width,f.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(f.width=G.displayWidth,f.height=G.displayHeight):(f.width=G.width,f.height=G.height),f}this.allocateTextureUnit=Mn,this.resetTextureUnits=$t,this.getTextureUnits=de,this.setTextureUnits=Bt,this.setTexture2D=pe,this.setTexture2DArray=ye,this.setTexture3D=Qe,this.setTextureCube=ge,this.rebindTextures=Zn,this.setupRenderTarget=ni,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=qn,this.setupDepthRenderbuffer=Ln,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ae,this.dispose=Ot}function M2(i,t){function e(n,s=Gr){let r,a=ei.getTransfer(s);if(n===Rs)return i.UNSIGNED_BYTE;if(n===Ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ku)return i.BYTE;if(n===Gu)return i.SHORT;if(n===Eo)return i.UNSIGNED_SHORT;if(n===Th)return i.INT;if(n===lr)return i.UNSIGNED_INT;if(n===Fs)return i.FLOAT;if(n===cr)return i.HALF_FLOAT;if(n===Wu)return i.ALPHA;if(n===Xu)return i.RGB;if(n===hr)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===wr)return i.DEPTH_STENCIL;if(n===Rh)return i.RED;if(n===Ch)return i.RED_INTEGER;if(n===oa)return i.RG;if(n===Ph)return i.RG_INTEGER;if(n===Ih)return i.RGBA_INTEGER;if(n===Ol||n===Bl||n===zl||n===kl)if(a===pi)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lh||n===Dh||n===Nh||n===Uh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fh||n===Oh||n===Bh||n===zh||n===kh||n===Gl||n===Gh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fh||n===Oh)return a===pi?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bh)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zh)return r.COMPRESSED_R11_EAC;if(n===kh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gl)return r.COMPRESSED_RG11_EAC;if(n===Gh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vh||n===Hh||n===Wh||n===Xh||n===qh||n===Yh||n===Zh||n===$h||n===Jh||n===Kh||n===jh||n===Qh||n===tf||n===ef)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vh)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hh)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wh)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xh)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qh)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yh)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zh)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$h)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jh)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kh)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jh)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qh)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tf)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ef)return a===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nf||n===sf||n===rf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nf)return a===pi?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===af||n===of||n===Vl||n===lf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===af)return r.COMPRESSED_RED_RGTC1_EXT;if(n===of)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var b2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S2=`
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

}`,ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _l(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ys({vertexShader:b2,fragmentShader:S2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yi(new Ia(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends _r{constructor(t,e){super();let n=this,s=null,r=1,a=null,c="local-floor",h=1,f=null,d=null,x=null,g=null,M=null,y=null,D=typeof XRWebGLBinding<"u",b=new ud,S={},N=e.getContextAttributes(),k=null,I=null,z=[],F=[],m=new ce,O=null,nt=null,W=new ws;W.viewport=new _i;let ct=new ws;ct.viewport=new _i;let bt=[W,ct],rt=new bh,Rt=null,Ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(kt){let pe=z[kt];return pe===void 0&&(pe=new _o,z[kt]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(kt){let pe=z[kt];return pe===void 0&&(pe=new _o,z[kt]=pe),pe.getGripSpace()},this.getHand=function(kt){let pe=z[kt];return pe===void 0&&(pe=new _o,z[kt]=pe),pe.getHandSpace()};function Ht(kt){let pe=F.indexOf(kt.inputSource);if(pe===-1)return;let ye=z[pe];ye!==void 0&&(ye.update(kt.inputSource,kt.frame,f||a),ye.dispatchEvent({type:kt.type,data:kt.inputSource}))}function Nt(){s.removeEventListener("select",Ht),s.removeEventListener("selectstart",Ht),s.removeEventListener("selectend",Ht),s.removeEventListener("squeeze",Ht),s.removeEventListener("squeezestart",Ht),s.removeEventListener("squeezeend",Ht),s.removeEventListener("end",Nt),s.removeEventListener("inputsourceschange",Kt);for(let kt=0;kt<z.length;kt++){let pe=F[kt];pe!==null&&(F[kt]=null,z[kt].disconnect(pe))}Rt=null,Ot=null,b.reset();for(let kt in S)delete S[kt];if(t.setRenderTarget(k),M=null,g=null,x=null,s=null,I=null,Mn.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(m.width,m.height,!1),nt!==null){let kt=nt.camera;kt.fov=nt.fov,kt.zoom=nt.zoom,kt.updateProjectionMatrix(),nt=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(kt){r=kt,n.isPresenting===!0&&Pn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(kt){c=kt,n.isPresenting===!0&&Pn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(kt){f=kt},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return x===null&&D&&(x=new XRWebGLBinding(s,e)),x},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(kt){if(s=kt,s!==null){if(k=t.getRenderTarget(),s.addEventListener("select",Ht),s.addEventListener("selectstart",Ht),s.addEventListener("selectend",Ht),s.addEventListener("squeeze",Ht),s.addEventListener("squeezestart",Ht),s.addEventListener("squeezeend",Ht),s.addEventListener("end",Nt),s.addEventListener("inputsourceschange",Kt),N.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(m),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Qe=null,ge=null;N.depth&&(ge=N.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ye=N.stencil?wr:xr,Qe=N.stencil?Oa:lr);let Te={colorFormat:e.RGBA8,depthFormat:ge,scaleFactor:r};x=this.getBinding(),g=x.createProjectionLayer(Te),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),I=new Ls(g.textureWidth,g.textureHeight,{format:hr,type:Rs,depthTexture:new Or(g.textureWidth,g.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:N.stencil,colorSpace:t.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let ye={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:r};M=new XRWebGLLayer(s,e,ye),s.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),I=new Ls(M.framebufferWidth,M.framebufferHeight,{format:hr,type:Rs,colorSpace:t.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(h),f=null,a=await s.requestReferenceSpace(c),Mn.setContext(s),Mn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Kt(kt){for(let pe=0;pe<kt.removed.length;pe++){let ye=kt.removed[pe],Qe=F.indexOf(ye);Qe>=0&&(F[Qe]=null,z[Qe].disconnect(ye))}for(let pe=0;pe<kt.added.length;pe++){let ye=kt.added[pe],Qe=F.indexOf(ye);if(Qe===-1){for(let Te=0;Te<z.length;Te++)if(Te>=F.length){F.push(ye),Qe=Te;break}else if(F[Te]===null){F[Te]=ye,Qe=Te;break}if(Qe===-1)break}let ge=z[Qe];ge&&ge.connect(ye)}}function zt(kt,pe){pe===null?kt.matrixWorld.copy(kt.matrix):kt.matrixWorld.multiplyMatrices(pe.matrixWorld,kt.matrix),kt.matrixWorldInverse.copy(kt.matrixWorld).invert()}this.updateCamera=function(kt){if(s===null)return;let pe=kt.near,ye=kt.far;b.texture!==null&&(b.depthNear>0&&(pe=b.depthNear),b.depthFar>0&&(ye=b.depthFar)),rt.near=ct.near=W.near=pe,rt.far=ct.far=W.far=ye,(Rt!==rt.near||Ot!==rt.far)&&(s.updateRenderState({depthNear:rt.near,depthFar:rt.far}),Rt=rt.near,Ot=rt.far),rt.layers.mask=kt.layers.mask|6,W.layers.mask=rt.layers.mask&-5,ct.layers.mask=rt.layers.mask&-3;let Qe=kt.parent,ge=rt.cameras;zt(rt,Qe);for(let Te=0;Te<ge.length;Te++)zt(ge[Te],Qe);rt.projectionMatrix.copy(W.projectionMatrix),rt.projectionMatrixInverse.copy(W.projectionMatrixInverse),nt===null&&kt.isPerspectiveCamera&&(nt={camera:kt,fov:kt.fov,zoom:kt.zoom}),$t(kt,rt,Qe)};function $t(kt,pe,ye){ye===null?kt.matrix.copy(pe.matrixWorld):(kt.matrix.copy(ye.matrixWorld),kt.matrix.invert(),kt.matrix.multiply(pe.matrixWorld)),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.updateMatrixWorld(!0),kt.projectionMatrix.copy(pe.projectionMatrix),kt.projectionMatrixInverse.copy(pe.projectionMatrixInverse),kt.isPerspectiveCamera&&(kt.fov=$c*2*Math.atan(1/kt.projectionMatrix.elements[5]),kt.zoom=1)}this.getCamera=function(){return rt},this.getFoveation=function(){if(!(g===null&&M===null))return h},this.setFoveation=function(kt){h=kt,g!==null&&(g.fixedFoveation=kt),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=kt)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(rt)},this.getCameraTexture=function(kt){return S[kt]};let de=null;function Bt(kt,pe){if(d=pe.getViewerPose(f||a),y=pe,d!==null){let ye=d.views;M!==null&&(t.setRenderTargetFramebuffer(I,M.framebuffer),t.setRenderTarget(I));let Qe=!1;ye.length!==rt.cameras.length&&(rt.cameras.length=0,Qe=!0);for(let dn=0;dn<ye.length;dn++){let Hn=ye[dn],pn=null;if(M!==null)pn=M.getViewport(Hn);else{let ve=x.getViewSubImage(g,Hn);pn=ve.viewport,dn===0&&(t.setRenderTargetTextures(I,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(I))}let Jt=bt[dn];Jt===void 0&&(Jt=new ws,Jt.layers.enable(dn),Jt.viewport=new _i,bt[dn]=Jt),Jt.matrix.fromArray(Hn.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Hn.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(pn.x,pn.y,pn.width,pn.height),dn===0&&(rt.matrix.copy(Jt.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale)),Qe===!0&&rt.cameras.push(Jt)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&D){x=n.getBinding();let dn=x.getDepthInformation(ye[0]);dn&&dn.isValid&&dn.texture&&b.init(dn,s.renderState)}if(ge&&ge.includes("camera-access")&&D){t.state.unbindTexture(),x=n.getBinding();for(let dn=0;dn<ye.length;dn++){let Hn=ye[dn].camera;if(Hn){let pn=S[Hn];pn||(pn=new _l,S[Hn]=pn);let Jt=x.getCameraImage(Hn);pn.sourceTexture=Jt}}}}for(let ye=0;ye<z.length;ye++){let Qe=F[ye],ge=z[ye];Qe!==null&&ge!==void 0&&ge.update(Qe,pe,f||a)}de&&de(kt,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),y=null}let Mn=new G0;Mn.setAnimationLoop(Bt),this.setAnimationLoop=function(kt){de=kt},this.dispose=function(){}}},w2=new In,K0=new Fn;K0.set(-1,0,0,0,1,0,0,0,1);function T2(i,t){function e(b,S){b.matrixAutoUpdate===!0&&b.updateMatrix(),S.value.copy(b.matrix)}function n(b,S){S.color.getRGB(b.fogColor.value,Qu(i)),S.isFog?(b.fogNear.value=S.near,b.fogFar.value=S.far):S.isFogExp2&&(b.fogDensity.value=S.density)}function s(b,S,N,k,I){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?r(b,S):S.isMeshLambertMaterial?(r(b,S),S.envMap&&(b.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(r(b,S),x(b,S)):S.isMeshPhongMaterial?(r(b,S),d(b,S),S.envMap&&(b.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(r(b,S),g(b,S),S.isMeshPhysicalMaterial&&M(b,S,I)):S.isMeshMatcapMaterial?(r(b,S),y(b,S)):S.isMeshDepthMaterial?r(b,S):S.isMeshDistanceMaterial?(r(b,S),D(b,S)):S.isMeshNormalMaterial?r(b,S):S.isLineBasicMaterial?(a(b,S),S.isLineDashedMaterial&&c(b,S)):S.isPointsMaterial?h(b,S,N,k):S.isSpriteMaterial?f(b,S):S.isShadowMaterial?(b.color.value.copy(S.color),b.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function r(b,S){b.opacity.value=S.opacity,S.color&&b.diffuse.value.copy(S.color),S.emissive&&b.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(b.map.value=S.map,e(S.map,b.mapTransform)),S.alphaMap&&(b.alphaMap.value=S.alphaMap,e(S.alphaMap,b.alphaMapTransform)),S.bumpMap&&(b.bumpMap.value=S.bumpMap,e(S.bumpMap,b.bumpMapTransform),b.bumpScale.value=S.bumpScale,S.side===fs&&(b.bumpScale.value*=-1)),S.normalMap&&(b.normalMap.value=S.normalMap,e(S.normalMap,b.normalMapTransform),b.normalScale.value.copy(S.normalScale),S.side===fs&&b.normalScale.value.negate()),S.displacementMap&&(b.displacementMap.value=S.displacementMap,e(S.displacementMap,b.displacementMapTransform),b.displacementScale.value=S.displacementScale,b.displacementBias.value=S.displacementBias),S.emissiveMap&&(b.emissiveMap.value=S.emissiveMap,e(S.emissiveMap,b.emissiveMapTransform)),S.specularMap&&(b.specularMap.value=S.specularMap,e(S.specularMap,b.specularMapTransform)),S.alphaTest>0&&(b.alphaTest.value=S.alphaTest);let N=t.get(S),k=N.envMap,I=N.envMapRotation;k&&(b.envMap.value=k,b.envMapRotation.value.setFromMatrix4(w2.makeRotationFromEuler(I)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(K0),b.reflectivity.value=S.reflectivity,b.ior.value=S.ior,b.refractionRatio.value=S.refractionRatio),S.lightMap&&(b.lightMap.value=S.lightMap,b.lightMapIntensity.value=S.lightMapIntensity,e(S.lightMap,b.lightMapTransform)),S.aoMap&&(b.aoMap.value=S.aoMap,b.aoMapIntensity.value=S.aoMapIntensity,e(S.aoMap,b.aoMapTransform))}function a(b,S){b.diffuse.value.copy(S.color),b.opacity.value=S.opacity,S.map&&(b.map.value=S.map,e(S.map,b.mapTransform))}function c(b,S){b.dashSize.value=S.dashSize,b.totalSize.value=S.dashSize+S.gapSize,b.scale.value=S.scale}function h(b,S,N,k){b.diffuse.value.copy(S.color),b.opacity.value=S.opacity,b.size.value=S.size*N,b.scale.value=k*.5,S.map&&(b.map.value=S.map,e(S.map,b.uvTransform)),S.alphaMap&&(b.alphaMap.value=S.alphaMap,e(S.alphaMap,b.alphaMapTransform)),S.alphaTest>0&&(b.alphaTest.value=S.alphaTest)}function f(b,S){b.diffuse.value.copy(S.color),b.opacity.value=S.opacity,b.rotation.value=S.rotation,S.map&&(b.map.value=S.map,e(S.map,b.mapTransform)),S.alphaMap&&(b.alphaMap.value=S.alphaMap,e(S.alphaMap,b.alphaMapTransform)),S.alphaTest>0&&(b.alphaTest.value=S.alphaTest)}function d(b,S){b.specular.value.copy(S.specular),b.shininess.value=Math.max(S.shininess,1e-4)}function x(b,S){S.gradientMap&&(b.gradientMap.value=S.gradientMap)}function g(b,S){b.metalness.value=S.metalness,S.metalnessMap&&(b.metalnessMap.value=S.metalnessMap,e(S.metalnessMap,b.metalnessMapTransform)),b.roughness.value=S.roughness,S.roughnessMap&&(b.roughnessMap.value=S.roughnessMap,e(S.roughnessMap,b.roughnessMapTransform)),S.envMap&&(b.envMapIntensity.value=S.envMapIntensity)}function M(b,S,N){b.ior.value=S.ior,S.diffuseRoughness>0&&(b.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=S.diffuseRoughnessMap,e(S.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),S.sheen>0&&(b.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),b.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(b.sheenColorMap.value=S.sheenColorMap,e(S.sheenColorMap,b.sheenColorMapTransform)),S.sheenRoughnessMap&&(b.sheenRoughnessMap.value=S.sheenRoughnessMap,e(S.sheenRoughnessMap,b.sheenRoughnessMapTransform))),S.clearcoat>0&&(b.clearcoat.value=S.clearcoat,b.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(b.clearcoatMap.value=S.clearcoatMap,e(S.clearcoatMap,b.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,e(S.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(b.clearcoatNormalMap.value=S.clearcoatNormalMap,e(S.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===fs&&b.clearcoatNormalScale.value.negate())),S.dispersion>0&&(b.dispersion.value=S.dispersion),S.retroreflectivity>0&&(b.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(b.iridescence.value=S.iridescence,b.iridescenceIOR.value=S.iridescenceIOR,b.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(b.iridescenceMap.value=S.iridescenceMap,e(S.iridescenceMap,b.iridescenceMapTransform)),S.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=S.iridescenceThicknessMap,e(S.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),S.transmission>0&&(b.transmission.value=S.transmission,b.transmissionSamplerMap.value=N.texture,b.transmissionSamplerSize.value.set(N.width,N.height),S.transmissionMap&&(b.transmissionMap.value=S.transmissionMap,e(S.transmissionMap,b.transmissionMapTransform)),b.thickness.value=S.thickness,S.thicknessMap&&(b.thicknessMap.value=S.thicknessMap,e(S.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=S.attenuationDistance,b.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(b.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(b.anisotropyMap.value=S.anisotropyMap,e(S.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=S.specularIntensity,b.specularColor.value.copy(S.specularColor),S.specularColorMap&&(b.specularColorMap.value=S.specularColorMap,e(S.specularColorMap,b.specularColorMapTransform)),S.specularIntensityMap&&(b.specularIntensityMap.value=S.specularIntensityMap,e(S.specularIntensityMap,b.specularIntensityMapTransform))}function y(b,S){S.matcap&&(b.matcap.value=S.matcap)}function D(b,S){let N=t.get(S).light;b.referencePosition.value.setFromMatrixPosition(N.matrixWorld),b.nearDistance.value=N.shadow.camera.near,b.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A2(i,t,e,n){let s={},r={};function a(N,k){let I=k.program;n.uniformBlockBinding(N,I,s[N.id])}function c(N,k){let I=s[N.id];I===void 0&&(y(N),I=h(N),s[N.id]=I,N.addEventListener("dispose",b));let z=k.program;n.updateUBOMapping(N,z);let F=t.render.frame;r[N.id]!==F&&(f(N),r[N.id]=F)}function h(N){let k=i.createBuffer(),I=N.__size,z=N.usage;return i.bindBuffer(i.UNIFORM_BUFFER,k),i.bufferData(i.UNIFORM_BUFFER,I,z),i.bindBuffer(i.UNIFORM_BUFFER,null),k}function f(N){let k=s[N.id],I=N.uniforms,z=N.__cache;i.bindBuffer(i.UNIFORM_BUFFER,k);for(let F=0,m=I.length;F<m;F++){let O=I[F];if(Array.isArray(O))for(let nt=0,W=O.length;nt<W;nt++)d(O[nt],F,nt,z);else d(O,F,0,z)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(N,k,I,z){if(g(N,k,I,z)===!0){let F=N.__offset,m=N.value;if(Array.isArray(m)){let O=0;for(let nt=0;nt<m.length;nt++){let W=m[nt],ct=D(W,!0);x(W,N.__data,O),O+=ct.storage/Float32Array.BYTES_PER_ELEMENT}}else x(m,N.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,F,N.__data)}}function x(N,k,I){typeof N=="number"||typeof N=="boolean"?k[I]=N:N.isMatrix3?(k[I]=N.elements[0],k[I+1]=N.elements[1],k[I+2]=N.elements[2],k[I+3]=0,k[I+4]=N.elements[3],k[I+5]=N.elements[4],k[I+6]=N.elements[5],k[I+7]=0,k[I+8]=N.elements[6],k[I+9]=N.elements[7],k[I+10]=N.elements[8],k[I+11]=0):ArrayBuffer.isView(N)?k.set(N.subarray(0,k.length-I),I):N.toArray(k,I)}function g(N,k,I,z){let F=N.value,m=k+"_"+I;if(Array.isArray(F)){z[m]===void 0&&(z[m]=[]);let O=z[m],nt=!1;for(let W=0;W<F.length;W++)M(F[W],O,W)===!0&&(nt=!0);return nt}return M(F,z,m)}function M(N,k,I){if(k[I]===void 0)return typeof N=="number"||typeof N=="boolean"?k[I]=N:ArrayBuffer.isView(N)?k[I]=N.slice():k[I]=N.clone(),!0;{let z=k[I];if(typeof N=="number"||typeof N=="boolean"){if(z!==N)return k[I]=N,!0}else{if(ArrayBuffer.isView(N))return!0;if(z.equals(N)===!1)return z.copy(N),!0}}return!1}function y(N){let k=N.uniforms,I=0,z=16;for(let m=0,O=k.length;m<O;m++){let nt=Array.isArray(k[m])?k[m]:[k[m]];for(let W=0,ct=nt.length;W<ct;W++){let bt=nt[W],rt=Array.isArray(bt.value)?bt.value:[bt.value],Rt=Array.isArray(k[m])||Array.isArray(bt.value),Ot=I;for(let Nt=0,Kt=rt.length;Nt<Kt;Nt++){let zt=rt[Nt],$t=D(zt,Rt),de=I%z,Bt=de%$t.boundary,Mn=de+Bt;I+=Bt,Mn!==0&&z-Mn<$t.storage&&(I+=z-Mn),Nt===0&&(Ot=I),I+=$t.storage}let Ht=bt.type==="int"?Int32Array:bt.type==="uint"?Uint32Array:Float32Array;bt.__data=new Ht((I-Ot)/Float32Array.BYTES_PER_ELEMENT),bt.__offset=Ot}}let F=I%z;return F>0&&(I+=z-F),N.__size=I,N.__cache={},this}function D(N,k){let I={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(I.boundary=4,I.storage=4):N.isVector2?(I.boundary=8,I.storage=8):N.isVector3||N.isColor?(I.boundary=16,I.storage=12):N.isVector4?(I.boundary=16,I.storage=16):N.isMatrix3?(I.boundary=16,I.storage=48):N.isMatrix4?(I.boundary=16,I.storage=64):N.isTexture?Pn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(N)?(I.boundary=16,I.storage=N.byteLength):Pn("WebGLRenderer: Unsupported uniform value type.",N),k===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function b(N){let k=N.target;k.removeEventListener("dispose",b),i.deleteBuffer(s[k.id]),delete s[k.id],delete r[k.id]}function S(){for(let N in s)i.deleteBuffer(s[N]);s={},r={}}return{bind:a,update:c,dispose:S}}var E2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tr=null;function R2(){return Tr===null&&(Tr=new Ta(E2,16,16,oa,cr),Tr.name="DFG_LUT",Tr.minFilter=hs,Tr.magFilter=hs,Tr.wrapS=Es,Tr.wrapT=Es,Tr.generateMipmaps=!1,Tr.needsUpdate=!0),Tr}var mf=class{constructor(t={}){let{canvas:e=r0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:g=!1,outputBufferType:M=Rs}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let D=M,b=new Set([Ih,Ph,Ch]),S=new Set([Rs,lr,Eo,Oa,Ah,Eh]),N=new Uint32Array(4),k=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},z=null,F=null,m=[],O=[],nt=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let W=this,ct=!1,bt=null,rt=null,Rt=null,Ot=null;this._outputColorSpace=di;let Ht=0,Nt=0,Kt=null,zt=-1,$t=null,de=new _i,Bt=new _i,Mn=null,kt=new Vn(0),pe=0,ye=e.width,Qe=e.height,ge=1,Te=null,jn=null,dn=new _i(0,0,ye,Qe),Hn=new _i(0,0,ye,Qe),pn=!1,Jt=new ta,ve=new th,fe=!1,$e=!1,Pe=new In,Tn=new gt,ln=new _i,Ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zn=!1;function ni(){return Kt===null?ge:1}let pt=n;function Ri(L,ht){return e.getContext(L,ht)}let qn,hi,Ae,Je,un,xn,G,P,Ct,se,Yt,Me,Ie,Wt,qt,Le,tn,Q,Vt,ie,me,Oe,Ge;try{let L={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wn,!1),e.addEventListener("webglcontextrestored",hn,!1),e.addEventListener("webglcontextcreationerror",Be,!1),pt===null){let ht="webgl2";if(pt=Ri(ht,L),pt===null)throw Ri(ht)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bn()}catch(L){throw e.removeEventListener("webglcontextlost",Wn,!1),e.removeEventListener("webglcontextrestored",hn,!1),e.removeEventListener("webglcontextcreationerror",Be,!1),vn("WebGLRenderer: "+L.message),L}function bn(){qn=new z_(pt),qn.init(),me=new M2(pt,qn),hi=new R_(pt,qn,t,me),Ae=new y2(pt,qn),hi.reversedDepthBuffer&&g&&Ae.buffers.depth.setReversed(!0),rt=pt.createFramebuffer(),Rt=pt.createFramebuffer(),Ot=pt.createFramebuffer(),Je=new V_(pt),un=new r2,xn=new v2(pt,qn,Ae,un,hi,me,Je),G=new B_(W),P=new Gg(pt),Oe=new A_(pt,P),Ct=new k_(pt,P,Je,Oe),se=new W_(pt,Ct,P,Oe,Je),Q=new H_(pt,hi,xn),qt=new C_(un),Yt=new s2(W,G,qn,hi,Oe,qt),Me=new T2(W,un),Ie=new o2,Wt=new d2(qn),tn=new T_(W,G,Ae,se,y,h),Le=new _2(W,se,hi),Ge=new A2(pt,Je,hi,Ae),Vt=new E_(pt,qn,Je),ie=new G_(pt,qn,Je),Je.programs=Yt.programs,W.capabilities=hi,W.extensions=qn,W.properties=un,W.renderLists=Ie,W.shadowMap=Le,W.state=Ae,W.info=Je}D!==Rs&&(nt=new q_(D,e.width,e.height,c,s,r));let ae=new dd(W,pt);this.xr=ae,this.getContext=function(){return pt},this.getContextAttributes=function(){return pt.getContextAttributes()},this.forceContextLoss=function(){let L=qn.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=qn.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(L){L===void 0||L===ge||(ge=L,this.setSize(ye,Qe,!1))},this.getSize=function(L){return L.set(ye,Qe)},this.setSize=function(L,ht,It=!0){if(ae.isPresenting){Pn("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=L,Qe=ht,e.width=Math.floor(L*ge),e.height=Math.floor(ht*ge),It===!0&&(e.style.width=L+"px",e.style.height=ht+"px"),nt!==null&&nt.setSize(e.width,e.height),this.setViewport(0,0,L,ht)},this.getDrawingBufferSize=function(L){return L.set(ye*ge,Qe*ge).floor()},this.setDrawingBufferSize=function(L,ht,It){ye=L,Qe=ht,ge=It,e.width=Math.floor(L*It),e.height=Math.floor(ht*It),nt!==null&&nt.setSize(e.width,e.height),this.setViewport(0,0,L,ht)},this.setEffects=function(L){if(D===Rs){vn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let ht=0;ht<L.length;ht++)if(L[ht].isOutputPass===!0){Pn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}nt.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(de)},this.getViewport=function(L){return L.copy(dn)},this.setViewport=function(L,ht,It,At){L.isVector4?dn.set(L.x,L.y,L.z,L.w):dn.set(L,ht,It,At),Ae.viewport(de.copy(dn).multiplyScalar(ni()).round())},this.getScissor=function(L){return L.copy(Hn)},this.setScissor=function(L,ht,It,At){L.isVector4?Hn.set(L.x,L.y,L.z,L.w):Hn.set(L,ht,It,At),Ae.scissor(Bt.copy(Hn).multiplyScalar(ni()).round())},this.getScissorTest=function(){return pn},this.setScissorTest=function(L){Ae.setScissorTest(pn=L)},this.setOpaqueSort=function(L){Te=L},this.setTransparentSort=function(L){jn=L},this.getClearColor=function(L){return L.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(L=!0,ht=!0,It=!0){let At=0;if(L){let Ut=!1;if(Kt!==null){let Fe=Kt.texture.format;Ut=b.has(Fe)}if(Ut){let Fe=Kt.texture.type,sn=S.has(Fe),Ue=tn.getClearColor(),We=tn.getClearAlpha(),fn=Ue.r,An=Ue.g,$n=Ue.b;sn?(N[0]=fn,N[1]=An,N[2]=$n,N[3]=We,pt.clearBufferuiv(pt.COLOR,0,N)):(k[0]=fn,k[1]=An,k[2]=$n,k[3]=We,pt.clearBufferiv(pt.COLOR,0,k))}else At|=pt.COLOR_BUFFER_BIT}ht&&(At|=pt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),It&&(At|=pt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),At!==0&&pt.clear(At)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),bt=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Wn,!1),e.removeEventListener("webglcontextrestored",hn,!1),e.removeEventListener("webglcontextcreationerror",Be,!1),nt!==null&&nt.dispose(),tn.dispose(),Ie.dispose(),Wt.dispose(),xn.dispose(),un.dispose(),G.dispose(),se.dispose(),Ct.dispose(),Oe.dispose(),Ge.dispose(),Yt.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",za),ae.removeEventListener("sessionend",Yl),Si.stop()};function Wn(L){L.preventDefault(),ol("WebGLRenderer: Context Lost."),ct=!0}function hn(){ol("WebGLRenderer: Context Restored."),ct=!1;let L=Je.autoReset,ht=Le.enabled,It=Le.autoUpdate,At=Le.needsUpdate,Ut=Le.type;bn(),Je.autoReset=L,Le.enabled=ht,Le.autoUpdate=It,Le.needsUpdate=At,Le.type=Ut}function Be(L){vn("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Bn(L){let ht=L.target;ht.removeEventListener("dispose",Bn),Ni(ht)}function Ni(L){us(L),un.remove(L)}function us(L){let ht=un.get(L).programs;ht!==void 0&&(ht.forEach(function(It){Yt.releaseProgram(It)}),(L.isShaderMaterial||L.isNodeMaterial)&&Yt.releaseShaderCache(L))}this.renderBufferDirect=function(L,ht,It,At,Ut,Fe){ht===null&&(ht=Ln);let sn=Ut.isMesh&&Ut.matrixWorld.determinantAffine()<0,Ue=$l(L,ht,It,At,Ut);Ae.setMaterial(At,sn);let We=It.index,fn=1;if(At.wireframe===!0){if(We=Ct.getWireframeAttribute(It),We===void 0)return;fn=2}let An=It.drawRange,$n=It.attributes.position,on=An.start*fn,zn=(An.start+An.count)*fn;Fe!==null&&(on=Math.max(on,Fe.start*fn),zn=Math.min(zn,(Fe.start+Fe.count)*fn)),We!==null?(on=Math.max(on,0),zn=Math.min(zn,We.count)):$n!=null&&(on=Math.max(on,0),zn=Math.min(zn,$n.count));let Ui=zn-on;if(Ui<0||Ui===1/0)return;Oe.setup(Ut,At,Ue,It,We);let mi,fi=Vt;if(We!==null&&(mi=P.get(We),fi=ie,fi.setIndex(mi)),Ut.isMesh)At.wireframe===!0?(Ae.setLineWidth(At.wireframeLinewidth*ni()),fi.setMode(pt.LINES)):fi.setMode(pt.TRIANGLES);else if(Ut.isLine){let Xi=At.linewidth;Xi===void 0&&(Xi=1),Ae.setLineWidth(Xi*ni()),Ut.isLineSegments?fi.setMode(pt.LINES):Ut.isLineLoop?fi.setMode(pt.LINE_LOOP):fi.setMode(pt.LINE_STRIP)}else Ut.isPoints?fi.setMode(pt.POINTS):Ut.isSprite&&fi.setMode(pt.TRIANGLES);if(Ut.isBatchedMesh)if(qn.get("WEBGL_multi_draw"))fi.renderMultiDraw(Ut._multiDrawStarts,Ut._multiDrawCounts,Ut._multiDrawCount);else{let Xi=Ut._multiDrawStarts,rn=Ut._multiDrawCounts,as=Ut._multiDrawCount,si=We?P.get(We).bytesPerElement:1,Zs=un.get(At).currentProgram.getUniforms();for(let qi=0;qi<as;qi++)Zs.setValue(pt,"_gl_DrawID",qi),fi.render(Xi[qi]/si,rn[qi])}else if(Ut.isInstancedMesh)fi.renderInstances(on,Ui,Ut.count);else if(It.isInstancedBufferGeometry){let Xi=It._maxInstanceCount!==void 0?It._maxInstanceCount:1/0,rn=Math.min(It.instanceCount,Xi);fi.renderInstances(on,Ui,rn)}else fi.render(on,Ui)};function Do(L,ht,It,At){bt!==null&&L.isNodeMaterial&&bt.setObject(At,L),fe===!0&&qt.setState(L,It,!1),L.transparent===!0&&L.side===ki&&L.forceSinglePass===!1?(L.side=fs,L.needsUpdate=!0,Ai(L,ht,At),L.side=ra,L.needsUpdate=!0,Ai(L,ht,At),L.side=ki):Ai(L,ht,At)}this.compile=function(L,ht,It=null){It===null&&(It=L),bt!==null&&bt.renderStart(L,ht,It),F=Wt.get(It),F.init(ht),O.push(F),It.traverseVisible(function(Ut){Ut.isLight&&Ut.layers.test(ht.layers)&&(F.pushLight(Ut),Ut.castShadow&&F.pushShadow(Ut))}),L!==It&&L.traverseVisible(function(Ut){Ut.isLight&&Ut.layers.test(ht.layers)&&(F.pushLight(Ut),Ut.castShadow&&F.pushShadow(Ut))}),F.setupLights(),bt!==null&&bt.updateLights(F.state.lightsArray),$e=this.localClippingEnabled,fe=qt.init(this.clippingPlanes,$e),fe===!0&&qt.setGlobalState(this.clippingPlanes,ht),bt!==null&&Le.render(F.state.shadowsArray,It,ht);let At=new Set;return L.traverse(function(Ut){if(!(Ut.isMesh||Ut.isPoints||Ut.isLine||Ut.isSprite))return;let Fe=Ut.material;if(Fe)if(Array.isArray(Fe))for(let sn=0;sn<Fe.length;sn++){let Ue=Fe[sn];Do(Ue,It,ht,Ut),At.add(Ue)}else Do(Fe,It,ht,Ut),At.add(Fe)}),F=O.pop(),bt!==null&&bt.renderEnd(),At},this.compileAsync=function(L,ht,It=null){let At=this.compile(L,ht,It);return new Promise(Ut=>{function Fe(){if(At.forEach(function(sn){let We=un.get(sn).currentProgram;(We===void 0||We.isReady())&&At.delete(sn)}),At.size===0){Ut(L);return}setTimeout(Fe,10)}qn.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let ts=null;function ca(L){ts&&ts(L)}function za(){Si.stop()}function Yl(){Si.start()}let Si=new G0;Si.setAnimationLoop(ca),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(L){ts=L,ae.setAnimationLoop(L),L===null?Si.stop():Si.start()},ae.addEventListener("sessionstart",za),ae.addEventListener("sessionend",Yl),this.render=function(L,ht){if(ht!==void 0&&ht.isCamera!==!0){vn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ct===!0)return;bt!==null&&bt.renderStart(L,ht);let It=ae.enabled===!0&&ae.isPresenting===!0,At=nt!==null&&(Kt===null||It)&&nt.begin(W,Kt);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ht.parent===null&&ht.matrixWorldAutoUpdate===!0&&ht.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(nt===null||nt.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(ht),ht=ae.getCamera()),L.isScene===!0&&L.onBeforeRender(W,L,ht,Kt),F=Wt.get(L,O.length),F.init(ht),F.state.textureUnits=xn.getTextureUnits(),O.push(F),Pe.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),ht.isArrayCamera?ve.setFromArrayCamera(ht):Jt.setFromProjectionMatrix(Pe,Hs,ht.reversedDepth),$e=this.localClippingEnabled,fe=qt.init(this.clippingPlanes,$e),z=Ie.get(L,m.length),z.init(),m.push(z),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let sn=W.xr.getDepthSensingMesh();sn!==null&&ha(sn,ht,-1/0,W.sortObjects)}ha(L,ht,0,W.sortObjects),z.finish(),bt!==null&&bt.updateLights(F.state.lightsArray),W.sortObjects===!0&&z.sort(Te,jn),Zn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Zn&&tn.addToRenderList(z,L),this.info.autoReset===!0&&this.info.reset(),fe===!0&&qt.beginShadows();let Ut=F.state.shadowsArray;if(Le.render(Ut,L,ht),fe===!0&&qt.endShadows(),(At&&nt.hasRenderPass())===!1){let sn=z.opaque,Ue=z.transmissive;if(F.setupLights(),ht.isArrayCamera){let We=ht.cameras;if(Ue.length>0)for(let fn=0,An=We.length;fn<An;fn++){let $n=We[fn];Rn(sn,Ue,L,$n)}Zn&&tn.render(L);for(let fn=0,An=We.length;fn<An;fn++){let $n=We[fn];Mi(z,L,$n,$n.viewport)}}else Ue.length>0&&Rn(sn,Ue,L,ht),Zn&&tn.render(L),Mi(z,L,ht)}Kt!==null&&Nt===0&&(xn.updateMultisampleRenderTarget(Kt),xn.updateRenderTargetMipmap(Kt)),At&&nt.end(W),L.isScene===!0&&L.onAfterRender(W,L,ht),Oe.resetDefaultState(),zt=-1,$t=null,O.pop(),O.length>0?(F=O[O.length-1],xn.setTextureUnits(F.state.textureUnits),fe===!0&&qt.setGlobalState(W.clippingPlanes,F.state.camera)):F=null,m.pop(),m.length>0?z=m[m.length-1]:z=null,bt!==null&&bt.renderEnd()};function ha(L,ht,It,At){if(L.visible===!1)return;if(L.layers.test(ht.layers)){if(L.isGroup)It=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ht);else if(L.isLight)F.pushLight(L),L.castShadow&&F.pushShadow(L);else if(L.isSprite){let sn=ht.isArrayCamera?ve:Jt;if(!L.frustumCulled||L.intersectsFrustum(sn)){At&&ln.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Pe);let Ue=se.update(L),We=L.material;We.visible&&z.push(L,Ue,We,It,ln.z,null,ht)}}else if(L.isMesh||L.isLine||L.isPoints){let sn=ht.isArrayCamera?ve:Jt;if(!L.frustumCulled||L.intersectsFrustum(sn)){let Ue=se.update(L),We=L.material;if(At&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ln.copy(L.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ln.copy(Ue.boundingSphere.center)),ln.applyMatrix4(L.matrixWorld).applyMatrix4(Pe)),Array.isArray(We)){let fn=Ue.groups;for(let An=0,$n=fn.length;An<$n;An++){let on=fn[An],zn=We[on.materialIndex];zn&&zn.visible&&z.push(L,Ue,zn,It,ln.z,on,ht)}}else We.visible&&z.push(L,Ue,We,It,ln.z,null,ht)}}}let Fe=L.children;for(let sn=0,Ue=Fe.length;sn<Ue;sn++)ha(Fe[sn],ht,It,At)}function Mi(L,ht,It,At){let{opaque:Ut,transmissive:Fe,transparent:sn}=L;F.setupLightsView(It),fe===!0&&qt.setGlobalState(W.clippingPlanes,It),At&&Ae.viewport(de.copy(At)),Ut.length>0&&Hi(Ut,ht,It),Fe.length>0&&Hi(Fe,ht,It),sn.length>0&&Hi(sn,ht,It),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Rn(L,ht,It,At){if((It.isScene===!0?It.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[At.id]===void 0){let on=qn.has("EXT_color_buffer_half_float")||qn.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[At.id]=new Ls(1,1,{generateMipmaps:!0,type:on?cr:Rs,minFilter:Fa,samples:Math.max(4,hi.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ei.workingColorSpace})}let Fe=F.state.transmissionRenderTarget[At.id],sn=At.viewport||de;Fe.setSize(sn.z*W.transmissionResolutionScale,sn.w*W.transmissionResolutionScale);let Ue=W.getRenderTarget(),We=W.getActiveCubeFace(),fn=W.getActiveMipmapLevel();W.setRenderTarget(Fe),W.getClearColor(kt),pe=W.getClearAlpha(),pe<1&&W.setClearColor(16777215,.5),W.clear(),Zn&&tn.render(It);let An=W.toneMapping;W.toneMapping=Sr;let $n=At.viewport;if(At.viewport!==void 0&&(At.viewport=void 0),F.setupLightsView(At),fe===!0&&qt.setGlobalState(W.clippingPlanes,At),Hi(L,It,At),xn.updateMultisampleRenderTarget(Fe),xn.updateRenderTargetMipmap(Fe),qn.has("WEBGL_multisampled_render_to_texture")===!1){let on=!1;for(let zn=0,Ui=ht.length;zn<Ui;zn++){let mi=ht[zn],{object:fi,geometry:Xi,material:rn,group:as}=mi;if(rn.side===ki&&fi.layers.test(At.layers)){let si=rn.side;rn.side=fs,rn.needsUpdate=!0,ds(fi,It,At,Xi,rn,as),rn.side=si,rn.needsUpdate=!0,on=!0}}on===!0&&(xn.updateMultisampleRenderTarget(Fe),xn.updateRenderTargetMipmap(Fe))}W.setRenderTarget(Ue,We,fn),W.setClearColor(kt,pe),$n!==void 0&&(At.viewport=$n),W.toneMapping=An}function Hi(L,ht,It){let At=ht.isScene===!0?ht.overrideMaterial:null;for(let Ut=0,Fe=L.length;Ut<Fe;Ut++){let sn=L[Ut],{object:Ue,geometry:We,group:fn}=sn,An=sn.material;An.allowOverride===!0&&At!==null&&(An=At),Ue.layers.test(It.layers)&&ds(Ue,ht,It,We,An,fn)}}function ds(L,ht,It,At,Ut,Fe){bt!==null&&Ut.isNodeMaterial&&bt.setObject(L,Ut),L.onBeforeRender(W,ht,It,At,Ut,Fe),L.modelViewMatrix.multiplyMatrices(It.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Ut.onBeforeRender(W,ht,It,At,L,Fe),Ut.transparent===!0&&Ut.side===ki&&Ut.forceSinglePass===!1?(Ut.side=fs,Ut.needsUpdate=!0,W.renderBufferDirect(It,ht,At,Ut,L,Fe),Ut.side=ra,Ut.needsUpdate=!0,W.renderBufferDirect(It,ht,At,Ut,L,Fe),Ut.side=ki):W.renderBufferDirect(It,ht,At,Ut,L,Fe),L.onAfterRender(W,ht,It,At,Ut,Fe)}function Ji(L){let ht=0;for(let It of L)It.texture!==null&&ht++;return ht}function Ai(L,ht,It){ht.isScene!==!0&&(ht=Ln);let At=un.get(L),Ut=F.state.lights,Fe=F.state.shadowsArray,sn=Ut.state.version,Ue=Yt.getParameters(L,Ut.state,Fe,ht,It,F.state.lightProbeGridArray),We=Yt.getProgramCacheKey(Ue),fn=At.programs;At.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?ht.environment:null,At.fog=ht.fog;let An=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;At.envMap=G.get(L.envMap||At.environment,An),At.envMapRotation=At.environment!==null&&L.envMap===null?ht.environmentRotation:L.envMapRotation,fn===void 0&&(L.addEventListener("dispose",Bn),fn=new Map,At.programs=fn,At.programVariants=new Map);let $n=fn.get(We);if($n!==void 0){if(At.currentProgram===$n&&At.lightsStateVersion===sn)return Wi(L,Ue),$n}else Ue.uniforms=Yt.getUniforms(L),bt!==null&&L.isNodeMaterial&&bt.build(L,It,Ue),L.onBeforeCompile(Ue,W),$n=Yt.acquireProgram(Ue,We),fn.set(We,$n),At.uniforms=Ue.uniforms;let on=At.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(on.clippingPlanes=qt.uniform),Wi(L,Ue),At.needsLights=ka(L),At.lightsStateVersion=sn,At.needsLights&&(on.ambientLightColor.value=Ut.state.ambient,on.sunLights.value=Ut.state.sun,on.sunLightShadows.value=Ut.state.sunShadow,on.directionalLights.value=Ut.state.directional,on.directionalLightShadows.value=Ut.state.directionalShadow,on.spotLights.value=Ut.state.spot,on.spotLightShadows.value=Ut.state.spotShadow,on.rectAreaLights.value=Ut.state.rectArea,on.ltc_1.value=Ut.state.rectAreaLTC1,on.ltc_2.value=Ut.state.rectAreaLTC2,on.pointLights.value=Ut.state.point,on.pointLightShadows.value=Ut.state.pointShadow,on.hemisphereLights.value=Ut.state.hemi,on.sunShadowMatrix.value=Ut.state.sunShadowMatrix,on.sunShadowCascade.value=Ut.state.sunShadowCascade,on.directionalShadowMatrix.value=Ut.state.directionalShadowMatrix,on.spotLightMatrix.value=Ut.state.spotLightMatrix,on.spotLightMap.value=Ut.state.spotLightMap,on.pointShadowMatrix.value=Ut.state.pointShadowMatrix),At.numLightProbeGrids=Ji(F.state.lightProbeGridArray),At.currentProgram=$n,At.uniformsList=null,$n}function Zl(L,ht,It,At,Ut){let Fe=un.get(L),sn=Fe.currentProgram.id+","+At+","+Ut,Ue=Fe.programVariants.get(sn);return Ue===void 0?(Ue=Ai(L,ht,It),Fe.programVariants.set(sn,Ue)):(Fe.currentProgram=Ue,Fe.uniformsList=null,Fe.outputColorSpace=At,Fe.toneMapping=Ut),Ue}function fr(L){if(L.uniformsList===null){let ht=L.currentProgram.getUniforms();L.uniformsList=Ro.seqWithValue(ht.seq,L.uniforms)}return L.uniformsList}function Wi(L,ht){let It=un.get(L);It.outputColorSpace=ht.outputColorSpace,It.batching=ht.batching,It.batchingColor=ht.batchingColor,It.instancing=ht.instancing,It.instancingColor=ht.instancingColor,It.instancingMorph=ht.instancingMorph,It.skinning=ht.skinning,It.morphTargets=ht.morphTargets,It.morphNormals=ht.morphNormals,It.morphColors=ht.morphColors,It.morphTargetsCount=ht.morphTargetsCount,It.numClippingPlanes=ht.numClippingPlanes,It.numIntersection=ht.numClipIntersection,It.vertexAlphas=ht.vertexAlphas,It.vertexTangents=ht.vertexTangents,It.toneMapping=ht.toneMapping}function $l(L,ht,It,At,Ut){ht.isScene!==!0&&(ht=Ln),xn.resetTextureUnits();let Fe=ht.fog,sn=At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial?ht.environment:null,Ue=Kt===null?W.outputColorSpace:Kt.isXRRenderTarget===!0?Kt.texture.colorSpace:ei.workingColorSpace,We=At.isMeshStandardMaterial||At.isMeshLambertMaterial&&!At.envMap||At.isMeshPhongMaterial&&!At.envMap,fn=G.get(At.envMap||sn,We),An=At.vertexColors===!0&&!!It.attributes.color&&It.attributes.color.itemSize===4,$n=!!It.attributes.tangent&&(!!At.normalMap||At.anisotropy>0),on=!!It.morphAttributes.position,zn=!!It.morphAttributes.normal,Ui=!!It.morphAttributes.color,mi=Sr;At.toneMapped&&(Kt===null||Kt.isXRRenderTarget===!0)&&(mi=W.toneMapping);let fi=It.morphAttributes.position||It.morphAttributes.normal||It.morphAttributes.color,Xi=fi!==void 0?fi.length:0,rn=un.get(At),as=F.state.lights;if(fe===!0&&($e===!0||L!==$t)){let wi=L===$t&&At.id===zt;qt.setState(At,L,wi)}let si=!1,Zs=!1;At.version===rn.__version?rn.needsLights&&rn.lightsStateVersion!==as.state.version||Ut.isBatchedMesh&&rn.batching===!1||!Ut.isBatchedMesh&&rn.batching===!0||Ut.isBatchedMesh&&rn.batchingColor===!0&&Ut._colorsTexture===null||Ut.isBatchedMesh&&rn.batchingColor===!1&&Ut._colorsTexture!==null||Ut.isInstancedMesh&&rn.instancing===!1||!Ut.isInstancedMesh&&rn.instancing===!0||Ut.isSkinnedMesh&&rn.skinning===!1||!Ut.isSkinnedMesh&&rn.skinning===!0||Ut.isInstancedMesh&&rn.instancingColor===!0&&Ut.instanceColor===null||Ut.isInstancedMesh&&rn.instancingColor===!1&&Ut.instanceColor!==null||Ut.isInstancedMesh&&rn.instancingMorph===!0&&Ut.morphTexture===null||Ut.isInstancedMesh&&rn.instancingMorph===!1&&Ut.morphTexture!==null||rn.envMap!==fn||At.fog===!0&&rn.fog!==Fe||rn.numClippingPlanes!==void 0&&(rn.numClippingPlanes!==qt.numPlanes||rn.numIntersection!==qt.numIntersection)||rn.vertexAlphas!==An||rn.vertexTangents!==$n||rn.morphTargets!==on||rn.morphNormals!==zn||rn.morphColors!==Ui||rn.morphTargetsCount!==Xi||rn.numLightProbeGrids!==Ji(F.state.lightProbeGridArray)?si=!0:(rn.outputColorSpace!==Ue||rn.toneMapping!==mi)&&(Zs=!0):(si=!0,rn.__version=At.version);let qi=rn.currentProgram;(si===!0||Zs===!0)&&(qi=Zs===!0?Zl(At,ht,Ut,Ue,mi):Ai(At,ht,Ut),bt&&At.isNodeMaterial&&bt.onUpdateProgram(At,qi,rn));let No=!1,Os=!1,$s=!1,Jn=qi.getUniforms(),Yi=rn.uniforms;if(Ae.useProgram(qi.program)&&(No=!0,Os=!0,$s=!0),At.id!==zt&&(zt=At.id,Os=!0),No||$t!==L){Ae.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Jn.setValue(pt,"projectionMatrix",L.projectionMatrix),Jn.setValue(pt,"viewMatrix",L.matrixWorldInverse);let Fi=Jn.map.cameraPosition;Fi!==void 0&&Fi.setValue(pt,Tn.setFromMatrixPosition(L.matrixWorld)),hi.logarithmicDepthBuffer&&Jn.setValue(pt,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(At.isMeshPhongMaterial||At.isMeshToonMaterial||At.isMeshLambertMaterial||At.isMeshBasicMaterial||At.isMeshStandardMaterial||At.isShaderMaterial)&&Jn.setValue(pt,"isOrthographic",L.isOrthographicCamera===!0),$t!==L&&($t=L,Os=!0,$s=!0)}if(rn.needsLights&&(as.state.sunShadowMap.length>0&&Jn.setValue(pt,"sunShadowMap",as.state.sunShadowMap,xn),as.state.directionalShadowMap.length>0&&Jn.setValue(pt,"directionalShadowMap",as.state.directionalShadowMap,xn),as.state.spotShadowMap.length>0&&Jn.setValue(pt,"spotShadowMap",as.state.spotShadowMap,xn),as.state.pointShadowMap.length>0&&Jn.setValue(pt,"pointShadowMap",as.state.pointShadowMap,xn)),Ut.isSkinnedMesh){Jn.setOptional(pt,Ut,"bindMatrix"),Jn.setOptional(pt,Ut,"bindMatrixInverse");let wi=Ut.skeleton;wi&&(wi.boneTexture===null&&wi.computeBoneTexture(),Jn.setValue(pt,"boneTexture",wi.boneTexture,xn))}Ut.isBatchedMesh&&(Jn.setOptional(pt,Ut,"batchingTexture"),Jn.setValue(pt,"batchingTexture",Ut._matricesTexture,xn),Jn.setOptional(pt,Ut,"batchingIdTexture"),Jn.setValue(pt,"batchingIdTexture",Ut._indirectTexture,xn),Jn.setOptional(pt,Ut,"batchingColorTexture"),Ut._colorsTexture!==null&&Jn.setValue(pt,"batchingColorTexture",Ut._colorsTexture,xn));let os=It.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&Q.update(Ut,It,qi),(Os||rn.receiveShadow!==Ut.receiveShadow)&&(rn.receiveShadow=Ut.receiveShadow,Jn.setValue(pt,"receiveShadow",Ut.receiveShadow)),(At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial)&&At.envMap===null&&ht.environment!==null&&(Yi.envMapIntensity.value=ht.environmentIntensity),Yi.dfgLUT!==void 0&&(Yi.dfgLUT.value=R2()),Os){if(Jn.setValue(pt,"toneMappingExposure",W.toneMappingExposure),rn.needsLights&&Vr(Yi,$s),Fe&&At.fog===!0&&Me.refreshFogUniforms(Yi,Fe),Me.refreshMaterialUniforms(Yi,At,ge,Qe,F.state.transmissionRenderTarget[L.id]),rn.needsLights&&rn.numLightProbeGrids>0){let wi=I,Fi=0;for(let Bs of F.state.lightProbeGridArray)Bs.texture!==null&&(wi.textures[Fi]=Bs.texture,wi.min[Fi]=Bs.boundingBox.min,wi.max[Fi]=Bs.boundingBox.max,wi.resolution[Fi]=Bs.resolution,wi.intensity[Fi]=Bs.intensity,Fi++);for(let Bs in wi)wi[Bs].length=Fi;Yi.probesSH.value=wi.textures,Yi.probesMin.value=wi.min,Yi.probesMax.value=wi.max,Yi.probesResolution.value=wi.resolution,Yi.probesIntensity.value=wi.intensity}Ro.upload(pt,fr(rn),Yi,xn)}if(At.isShaderMaterial&&At.uniformsNeedUpdate===!0&&(Ro.upload(pt,fr(rn),Yi,xn),At.uniformsNeedUpdate=!1),At.isSpriteMaterial&&Jn.setValue(pt,"center",Ut.center),Jn.setValue(pt,"modelViewMatrix",Ut.modelViewMatrix),Jn.setValue(pt,"normalMatrix",Ut.normalMatrix),Jn.setValue(pt,"modelMatrix",Ut.matrixWorld),At.uniformsGroups!==void 0){let wi=At.uniformsGroups;for(let Fi=0,Bs=wi.length;Fi<Bs;Fi++){let Uo=wi[Fi];Ge.update(Uo,qi),Ge.bind(Uo,qi)}}return qi}function Vr(L,ht){L.ambientLightColor.needsUpdate=ht,L.sunLights.needsUpdate=ht,L.sunLightShadows.needsUpdate=ht,L.directionalLights.needsUpdate=ht,L.directionalLightShadows.needsUpdate=ht,L.pointLights.needsUpdate=ht,L.pointLightShadows.needsUpdate=ht,L.spotLights.needsUpdate=ht,L.spotLightShadows.needsUpdate=ht,L.rectAreaLights.needsUpdate=ht,L.hemisphereLights.needsUpdate=ht}function ka(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return Ht},this.getActiveMipmapLevel=function(){return Nt},this.getRenderTarget=function(){return Kt},this.setRenderTargetTextures=function(L,ht,It){let At=un.get(L);At.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,At.__autoAllocateDepthBuffer===!1&&(At.__useRenderToTexture=!1),un.get(L.texture).__webglTexture=ht,un.get(L.depthTexture).__webglTexture=At.__autoAllocateDepthBuffer?void 0:It,At.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,ht){let It=un.get(L);It.__webglFramebuffer=ht,It.__useDefaultFramebuffer=ht===void 0},this.setRenderTarget=function(L,ht=0,It=0){Kt=L,Ht=ht,Nt=It;let At=null,Ut=!1,Fe=!1;if(L){let Ue=un.get(L);if(Ue.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(pt.FRAMEBUFFER,Ue.__webglFramebuffer),de.copy(L.viewport),Bt.copy(L.scissor),Mn=L.scissorTest,Ae.viewport(de),Ae.scissor(Bt),Ae.setScissorTest(Mn),zt=-1;return}else if(Ue.__webglFramebuffer===void 0)xn.setupRenderTarget(L);else if(Ue.__hasExternalTextures)xn.rebindTextures(L,un.get(L.texture).__webglTexture,un.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let An=L.depthTexture;if(Ue.__boundDepthTexture!==An){if(An!==null&&un.has(An)&&(L.width!==An.image.width||L.height!==An.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xn.setupDepthRenderbuffer(L)}}let We=L.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Fe=!0);let fn=un.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(fn[ht])?At=fn[ht][It]:At=fn[ht],Ut=!0):L.samples>0&&xn.useMultisampledRTT(L)===!1?At=un.get(L).__webglMultisampledFramebuffer:Array.isArray(fn)?At=fn[It]:At=fn,de.copy(L.viewport),Bt.copy(L.scissor),Mn=L.scissorTest}else de.copy(dn).multiplyScalar(ge).round(),Bt.copy(Hn).multiplyScalar(ge).round(),Mn=pn;if(It!==0&&(At=rt),Ae.bindFramebuffer(pt.FRAMEBUFFER,At)&&Ae.drawBuffers(L,At),Ae.viewport(de),Ae.scissor(Bt),Ae.setScissorTest(Mn),Ut){let Ue=un.get(L.texture);pt.framebufferTexture2D(pt.FRAMEBUFFER,pt.COLOR_ATTACHMENT0,pt.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ue.__webglTexture,It)}else if(Fe){let Ue=ht;for(let We=0;We<L.textures.length;We++){let fn=un.get(L.textures[We]);pt.framebufferTextureLayer(pt.FRAMEBUFFER,pt.COLOR_ATTACHMENT0+We,fn.__webglTexture,It,Ue)}}else if(L!==null&&It!==0){let Ue=un.get(L.texture);pt.framebufferTexture2D(pt.FRAMEBUFFER,pt.COLOR_ATTACHMENT0,pt.TEXTURE_2D,Ue.__webglTexture,It)}zt=-1};function Sn(L){let ht=un.get(L);return(ht.__readFormat!==L.format||ht.__readType!==L.type)&&(ht.__readFormat=L.format,ht.__readType=L.type,ht.__formatReadable=hi.textureFormatReadable(L.format),ht.__typeReadable=hi.textureTypeReadable(L.type)),ht}this.readRenderTargetPixels=function(L,ht,It,At,Ut,Fe,sn,Ue=0){if(!(L&&L.isWebGLRenderTarget)){vn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=un.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&sn!==void 0&&(We=We[sn]),Array.isArray(We)&&(We=We[0]),We){let fn=Ae.getBoundFramebuffer(pt.READ_FRAMEBUFFER);Ae.bindFramebuffer(pt.READ_FRAMEBUFFER,We);try{let An=L.textures[Ue],$n=An.format,on=An.type;L.textures.length>1&&pt.readBuffer(pt.COLOR_ATTACHMENT0+Ue);let zn=Sn(An);if(zn.__formatReadable===!1){vn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zn.__typeReadable===!1){vn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ht>=0&&ht<=L.width-At&&It>=0&&It<=L.height-Ut&&pt.readPixels(ht,It,At,Ut,me.convert($n),me.convert(on),Fe)}finally{Ae.bindFramebuffer(pt.READ_FRAMEBUFFER,fn)}}},this.readRenderTargetPixelsAsync=async function(L,ht,It,At,Ut,Fe,sn,Ue=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=un.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&sn!==void 0&&(We=We[sn]),Array.isArray(We)&&(We=We[0]),We)if(ht>=0&&ht<=L.width-At&&It>=0&&It<=L.height-Ut){let fn=Ae.getBoundFramebuffer(pt.READ_FRAMEBUFFER);Ae.bindFramebuffer(pt.READ_FRAMEBUFFER,We);let An=L.textures[Ue],$n=An.format,on=An.type;L.textures.length>1&&pt.readBuffer(pt.COLOR_ATTACHMENT0+Ue);let zn=Sn(An);if(zn.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zn.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ui=pt.createBuffer();pt.bindBuffer(pt.PIXEL_PACK_BUFFER,Ui),pt.bufferData(pt.PIXEL_PACK_BUFFER,Fe.byteLength,pt.STREAM_READ),pt.readPixels(ht,It,At,Ut,me.convert($n),me.convert(on),0),pt.bindBuffer(pt.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(pt.READ_FRAMEBUFFER,fn);let mi=pt.fenceSync(pt.SYNC_GPU_COMMANDS_COMPLETE,0);return pt.flush(),await o0(pt,mi,4),pt.bindBuffer(pt.PIXEL_PACK_BUFFER,Ui),pt.getBufferSubData(pt.PIXEL_PACK_BUFFER,0,Fe),pt.bindBuffer(pt.PIXEL_PACK_BUFFER,null),pt.deleteBuffer(Ui),pt.deleteSync(mi),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,ht=null,It=0){let At=Math.pow(2,-It),Ut=Math.floor(L.image.width*At),Fe=Math.floor(L.image.height*At),sn=ht!==null?ht.x:0,Ue=ht!==null?ht.y:0;xn.setTexture2D(L,0),Ae.activeTexture(pt.TEXTURE0),pt.copyTexSubImage2D(pt.TEXTURE_2D,It,0,0,sn,Ue,Ut,Fe),Ae.unbindTexture()},this.copyTextureToTexture=function(L,ht,It=null,At=null,Ut=0,Fe=0){let sn,Ue,We,fn,An,$n,on,zn,Ui,mi=L.isCompressedTexture?L.mipmaps[Fe]:L.image;if(It!==null)sn=It.max.x-It.min.x,Ue=It.max.y-It.min.y,We=It.isBox3?It.max.z-It.min.z:1,fn=It.min.x,An=It.min.y,$n=It.isBox3?It.min.z:0;else{let Jn=Math.pow(2,-Ut);sn=Math.floor(L.width*Jn),Ue=Math.floor(L.height*Jn),L.isDataArrayTexture?We=mi.depth:L.isData3DTexture?We=Math.floor(mi.depth*Jn):We=1,fn=0,An=0,$n=0}At!==null?(on=At.x,zn=At.y,Ui=At.z):(on=0,zn=0,Ui=0);let fi=me.convert(ht.format),Xi=me.convert(ht.type),rn;ht.isData3DTexture?(xn.setTexture3D(ht,0),rn=pt.TEXTURE_3D):ht.isDataArrayTexture||ht.isCompressedArrayTexture?(xn.setTexture2DArray(ht,0),rn=pt.TEXTURE_2D_ARRAY):(xn.setTexture2D(ht,0),rn=pt.TEXTURE_2D),Ae.activeTexture(pt.TEXTURE0),Ae.pixelStorei(pt.UNPACK_FLIP_Y_WEBGL,ht.flipY),Ae.pixelStorei(pt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ht.premultiplyAlpha),Ae.pixelStorei(pt.UNPACK_ALIGNMENT,ht.unpackAlignment);let as=Ae.getParameter(pt.UNPACK_ROW_LENGTH),si=Ae.getParameter(pt.UNPACK_IMAGE_HEIGHT),Zs=Ae.getParameter(pt.UNPACK_SKIP_PIXELS),qi=Ae.getParameter(pt.UNPACK_SKIP_ROWS),No=Ae.getParameter(pt.UNPACK_SKIP_IMAGES);Ae.pixelStorei(pt.UNPACK_ROW_LENGTH,mi.width),Ae.pixelStorei(pt.UNPACK_IMAGE_HEIGHT,mi.height),Ae.pixelStorei(pt.UNPACK_SKIP_PIXELS,fn),Ae.pixelStorei(pt.UNPACK_SKIP_ROWS,An),Ae.pixelStorei(pt.UNPACK_SKIP_IMAGES,$n);let Os=L.isDataArrayTexture||L.isData3DTexture,$s=ht.isDataArrayTexture||ht.isData3DTexture;if(L.isDepthTexture){let Jn=un.get(L),Yi=un.get(ht),os=un.get(Jn.__renderTarget),wi=un.get(Yi.__renderTarget);Ae.bindFramebuffer(pt.READ_FRAMEBUFFER,os.__webglFramebuffer),Ae.bindFramebuffer(pt.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Fi=0;Fi<We;Fi++)Os&&(pt.framebufferTextureLayer(pt.READ_FRAMEBUFFER,pt.COLOR_ATTACHMENT0,un.get(L).__webglTexture,Ut,$n+Fi),pt.framebufferTextureLayer(pt.DRAW_FRAMEBUFFER,pt.COLOR_ATTACHMENT0,un.get(ht).__webglTexture,Fe,Ui+Fi)),pt.blitFramebuffer(fn,An,fn+sn,An+Ue,on,zn,on+sn,zn+Ue,pt.DEPTH_BUFFER_BIT,pt.NEAREST);Ae.bindFramebuffer(pt.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(pt.DRAW_FRAMEBUFFER,null)}else if(Ut!==0||L.isRenderTargetTexture||un.has(L)){let Jn=un.get(L),Yi=un.get(ht);Ae.bindFramebuffer(pt.READ_FRAMEBUFFER,Rt),Ae.bindFramebuffer(pt.DRAW_FRAMEBUFFER,Ot);for(let os=0;os<We;os++)Os?pt.framebufferTextureLayer(pt.READ_FRAMEBUFFER,pt.COLOR_ATTACHMENT0,Jn.__webglTexture,Ut,$n+os):pt.framebufferTexture2D(pt.READ_FRAMEBUFFER,pt.COLOR_ATTACHMENT0,pt.TEXTURE_2D,Jn.__webglTexture,Ut),$s?pt.framebufferTextureLayer(pt.DRAW_FRAMEBUFFER,pt.COLOR_ATTACHMENT0,Yi.__webglTexture,Fe,Ui+os):pt.framebufferTexture2D(pt.DRAW_FRAMEBUFFER,pt.COLOR_ATTACHMENT0,pt.TEXTURE_2D,Yi.__webglTexture,Fe),Ut!==0?pt.blitFramebuffer(fn,An,fn+sn,An+Ue,on,zn,on+sn,zn+Ue,pt.COLOR_BUFFER_BIT,pt.NEAREST):$s?pt.copyTexSubImage3D(rn,Fe,on,zn,Ui+os,fn,An,sn,Ue):pt.copyTexSubImage2D(rn,Fe,on,zn,fn,An,sn,Ue);Ae.bindFramebuffer(pt.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(pt.DRAW_FRAMEBUFFER,null)}else $s?L.isDataTexture||L.isData3DTexture?pt.texSubImage3D(rn,Fe,on,zn,Ui,sn,Ue,We,fi,Xi,mi.data):ht.isCompressedArrayTexture?pt.compressedTexSubImage3D(rn,Fe,on,zn,Ui,mi.width,mi.height,We,fi,mi.data):pt.texSubImage3D(rn,Fe,on,zn,Ui,sn,Ue,We,fi,Xi,mi):L.isDataTexture?pt.texSubImage2D(pt.TEXTURE_2D,Fe,on,zn,sn,Ue,fi,Xi,mi.data):L.isCompressedTexture?pt.compressedTexSubImage2D(pt.TEXTURE_2D,Fe,on,zn,mi.width,mi.height,fi,mi.data):pt.texSubImage2D(pt.TEXTURE_2D,Fe,on,zn,sn,Ue,fi,Xi,mi);Ae.pixelStorei(pt.UNPACK_ROW_LENGTH,as),Ae.pixelStorei(pt.UNPACK_IMAGE_HEIGHT,si),Ae.pixelStorei(pt.UNPACK_SKIP_PIXELS,Zs),Ae.pixelStorei(pt.UNPACK_SKIP_ROWS,qi),Ae.pixelStorei(pt.UNPACK_SKIP_IMAGES,No),Fe===0&&ht.generateMipmaps===!0&&ht.mipmapsAutoUpdate===!0&&pt.generateMipmap(rn),Ae.unbindTexture()},this.initRenderTarget=function(L){un.get(L).__webglFramebuffer===void 0&&xn.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?xn.setTextureCube(L,0):L.isData3DTexture?xn.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?xn.setTexture2DArray(L,0):xn.setTexture2D(L,0),Ae.unbindTexture()},this.resetState=function(){Ht=0,Nt=0,Kt=null,Ae.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ei._getDrawingBufferColorSpace(t),e.unpackColorSpace=ei._getUnpackColorSpace()}};var qe=(i,t,e)=>new gt(i,t,e),xs=i=>()=>(i=i*16807%2147483647)/2147483647,Gi=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-2;s<i.length;r=s,s+=2)i[s+1]>e!=i[r+1]>e&&t<(i[r]-i[s])*(e-i[s+1])/(i[r+1]-i[s+1])+i[s]&&(n=!n);return n},P2=i=>{let t=0;for(let e=0;e<i.length;e+=2){let n=(e+2)%i.length;t+=i[e]*i[n+1]-i[n]*i[e+1]}return t/2},vi=(i,t,e)=>Math.max(t,Math.min(e,i));function Vi(i,t,e,n=1,s=1){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new Qi(r);return a.wrapS=a.wrapT=wa,a.repeat.set(n,s),a.colorSpace=di,a.anisotropy=8,a}var Lo=(i,t,e,n,s,r)=>{for(let a=0;a<n;a++){let c=r()>.5?255:0;i.fillStyle=`rgba(${c},${c},${c},${s*r()})`;let h=1+r()*3;i.fillRect(r()*t,r()*e,h,h)}};function*I2(){let i=xs(77),t={};return t.concrete=Vi(512,512,(e,n,s)=>{e.fillStyle="#fbfaf7",e.fillRect(0,0,n,s);for(let r=0;r<4;r++)e.fillStyle=`rgba(80,84,82,${i()*.07})`,e.fillRect(r%2*256,(r>>1)*256,256,256);for(let r=0;r<46;r++){let a=i()*n,c=i()*s,h=40+i()*110,f=i()>.45?"78,82,80":"255,252,244";for(let d of[-n,0,n])for(let x of[-s,0,s]){if(a+d+h<0||a+d-h>n||c+x+h<0||c+x-h>s)continue;let g=e.createRadialGradient(a+d,c+x,0,a+d,c+x,h);g.addColorStop(0,`rgba(${f},.085)`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(a+d-h,c+x-h,h*2,h*2)}}for(let r=0;r<40;r++){let a=i()*n,c=60+i()*260,h=i()<.6?0:256,f=e.createLinearGradient(0,h,0,h+c);f.addColorStop(0,`rgba(60,62,56,${.05+i()*.1})`),f.addColorStop(1,"rgba(60,62,56,0)"),e.fillStyle=f,e.fillRect(a,h,2+i()*9,c)}Lo(e,n,s,3600,.09,i);for(let r=0;r<90;r++)e.fillStyle=`rgba(40,42,40,${.1+i()*.18})`,e.beginPath(),e.arc(i()*n,i()*s,.6+i()*1.5,0,7),e.fill();e.strokeStyle="#00000030",e.lineWidth=2;for(let r of[0,256])e.beginPath(),e.moveTo(r+1,0),e.lineTo(r+1,s),e.moveTo(0,r+1),e.lineTo(n,r+1),e.stroke();e.strokeStyle="#ffffff50",e.lineWidth=1;for(let r of[3,259])e.beginPath(),e.moveTo(r,0),e.lineTo(r,s),e.moveTo(0,r),e.lineTo(n,r),e.stroke();for(let r of[64,192,320,448])for(let a of[64,192,320,448])e.fillStyle="#0000004a",e.beginPath(),e.arc(r,a,3.6,0,7),e.fill(),e.strokeStyle="#ffffff45",e.beginPath(),e.arc(r,a+.8,4.2,.3,2.8),e.stroke()},1/4.8,1/4.8),yield,t.paver=Vi(256,256,(e,n,s)=>{for(let r=0;r<8;r++)for(let a=0;a<4;a++){let c=232+i()*23|0;e.fillStyle=`rgb(${c},${c-3},${c-8})`,e.fillRect(a*64+r%2*32,r*32,64,32),e.fillRect(a*64+r%2*32-256,r*32,64,32),e.strokeStyle="#00000022",e.strokeRect(a*64+r%2*32,r*32,64,32)}Lo(e,n,s,700,.06,i)},1/2.4,1/2.4),yield,t.road=Vi(512,512,(e,n,s)=>{e.fillStyle="#e6e6e6",e.fillRect(0,0,n,s);for(let r=0;r<26e3;r++){let a=i()>.5?255:0;e.fillStyle=`rgba(${a},${a},${a},${.1*i()})`,e.fillRect(i()*n,i()*s,2,2)}for(let r=0;r<14;r++){let a=i()*n,c=i()*s,h=40+i()*80,f=e.createRadialGradient(a,c,0,a,c,h);f.addColorStop(0,"rgba(40,42,44,.07)"),f.addColorStop(1,"rgba(40,42,44,0)"),e.fillStyle=f,e.fillRect(0,0,n,s)}},1/4,1/4),yield,t.grass=Vi(512,512,(e,n,s)=>{e.fillStyle="#dfe6d2",e.fillRect(0,0,n,s);for(let r=0;r<15e3;r++){e.strokeStyle=`rgba(${i()>.5?"255,255,200":"20,50,10"},${i()*.22})`;let a=i()*n,c=i()*s;e.beginPath(),e.moveTo(a,c),e.lineTo(a+i()*5-2.5,c-6),e.stroke()}},1/4,1/4),yield,t.tile=Vi(128,128,(e,n,s)=>{for(let r=0;r<4;r++)for(let a=0;a<8;a++){let c=205+i()*50|0,h=e.createLinearGradient(a*16,0,a*16+16,0);h.addColorStop(0,`rgb(${c-70},${c-70},${c-70})`),h.addColorStop(.45,`rgb(${c},${c},${c})`),h.addColorStop(1,`rgb(${c-45},${c-45},${c-45})`),e.fillStyle=h,e.fillRect(a*16,r*32,16,32),e.fillStyle="#0000003a",e.fillRect(a*16,r*32+28,16,4)}},1/2.4,1/1.6),yield,t.thatch=Vi(128,128,(e,n,s)=>{e.fillStyle="#c9b48c",e.fillRect(0,0,n,s);for(let r=0;r<1600;r++){e.strokeStyle=`rgba(${i()>.5?"255,240,200":"70,50,25"},${i()*.4})`;let a=i()*n,c=i()*s;e.beginPath(),e.moveTo(a,c),e.lineTo(a+i()*4-2,c+14),e.stroke()}},4,1),yield,t.tower=Vi(256,256,(e,n,s)=>{e.fillStyle="#eceeed",e.fillRect(0,0,n,s);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let c=e.createLinearGradient(0,r*64,0,r*64+44);c.addColorStop(0,"#50687a"),c.addColorStop(1,i()>.7?"#8fa5b1":"#6d8798"),e.fillStyle=c,e.fillRect(a*64+8,r*64+12,48,40),e.fillStyle="#dfe2e1",e.fillRect(a*64+31,r*64+12,2,40),e.fillStyle="#c2c6c5",e.fillRect(a*64,r*64+56,64,5)}},1/12,1/12.4),yield,t.raw=Vi(512,512,(e,n,s)=>{e.fillStyle="#f4f3f0",e.fillRect(0,0,n,s);for(let r=0;r<60;r++){let a=i()*n,c=i()*s,h=25+i()*90,f=e.createRadialGradient(a,c,0,a,c,h);f.addColorStop(0,`rgba(${i()>.6?"255,255,255":"80,84,80"},${.04+i()*.08})`),f.addColorStop(1,"rgba(90,95,92,0)"),e.fillStyle=f,e.fillRect(a-h,c-h,h*2,h*2)}Lo(e,n,s,2600,.07,i),e.strokeStyle="#0000002e",e.lineWidth=2,e.strokeRect(0,0,n,s)},1/4,1/4),yield,t.brick=Vi(512,512,(e,n,s)=>{e.fillStyle="#8d8078",e.fillRect(0,0,n,s);let r=32,a=()=>{let c=i();return`rgb(${176+c*60|0},${120+c*42|0},${98+c*34|0})`};for(let c=-4;c<20;c++)for(let h=-4;h<20;h++){let f=((h+c)%4+4)%4;f===0?(e.fillStyle=a(),e.fillRect(h*r+1.5,c*r+1.5,r*2-3,r-3)):f===2&&(e.fillStyle=a(),e.fillRect(h*r+1.5,c*r+1.5,r-3,r*2-3))}Lo(e,n,s,2600,.12,i)},1/1.8,1/1.8),yield,t.stone=Vi(512,512,(e,n,s)=>{e.fillStyle="#77746a",e.fillRect(0,0,n,s);let r=[];for(let a=0;a<8;a++)for(let c=0;c<8;c++)r.push([(a+.5+(i()-.5)*.75)*64,(c+.5+(i()-.5)*.75)*64]);r.forEach(([a,c])=>{let h=185+i()*60|0,f=`rgb(${h},${h-6},${h-18})`,d=Array.from({length:8},(x,g)=>[Math.cos(g*.785)*(27+i()*7),Math.sin(g*.785)*(27+i()*7)]);for(let x of[-n,0,n])for(let g of[-s,0,s])e.fillStyle=f,e.beginPath(),d.forEach((M,y)=>y?e.lineTo(a+x+M[0],c+g+M[1]):e.moveTo(a+x+M[0],c+g+M[1])),e.fill()}),Lo(e,n,s,2600,.12,i)},1/3.2,1/3.2),yield,t.cover=Vi(512,512,(e,n,s)=>{e.fillStyle="#5d6b45",e.fillRect(0,0,n,s);for(let r=0;r<5200;r++){let a=i()*n,c=i()*s,h=i();e.fillStyle=`rgba(${70+h*110|0},${100+h*110|0},${45+h*60|0},.85)`,e.beginPath(),e.ellipse(a,c,2+i()*5,1+i()*2.5,i()*3.14,0,7),e.fill()}},1/3,1/3),yield,t.wood=Vi(512,512,(e,n,s)=>{for(let r=0;r<8;r++){let a=i()*n;for(let c=0;c<2;c++){let h=190+i()*55|0;e.fillStyle=`rgb(${h},${h-22},${h-50})`,e.fillRect(a+c*256-n,r*64,256,64),e.fillRect(a+c*256,r*64,256,64),e.fillStyle="#0004",e.fillRect(a+c*256-n,r*64,2,64),e.fillRect(a+c*256,r*64,2,64)}for(let c=0;c<26;c++){e.strokeStyle=`rgba(80,45,20,${i()*.16})`;let h=r*64+i()*64;e.beginPath(),e.moveTo(0,h),e.bezierCurveTo(n*.3,h+i()*6-3,n*.6,h+i()*6-3,n,h),e.stroke()}e.fillStyle="#0005",e.fillRect(0,r*64,n,1.5)}},1/1.8,1/1.8),yield,t.ftile=Vi(256,256,(e,n,s)=>{for(let r=0;r<2;r++)for(let a=0;a<2;a++){let c=238+i()*14|0;e.fillStyle=`rgb(${c},${c},${c-3})`,e.fillRect(a*128,r*128,128,128)}Lo(e,n,s,500,.04,i),e.strokeStyle="#0000002c",e.lineWidth=2;for(let r of[0,128,256])e.beginPath(),e.moveTo(r,0),e.lineTo(r,s),e.moveTo(0,r),e.lineTo(n,r),e.stroke()},1/1.2,1/1.2),yield,t.net=Vi(64,64,(e,n,s)=>{e.clearRect(0,0,n,s),e.strokeStyle="#22272a",e.lineWidth=5;for(let r of[-64,-32,0,32,64,96])e.beginPath(),e.moveTo(r,0),e.lineTo(r+64,64),e.moveTo(r+64,0),e.lineTo(r,64),e.stroke()},6,6),yield,t.vine=(()=>{let e=Vi(512,512,(n,s,r)=>{for(let a=0;a<34;a++){let c=i()*s,h=r*(.35+i()*.65),f=c;n.strokeStyle="#6d6a3a",n.lineWidth=1.5,n.beginPath(),n.moveTo(f,0),n.lineTo(f+i()*10-5,h),n.stroke();for(let d=0;d<h;d+=6){let x=i(),g=1-d/h*.35;n.fillStyle=`rgb(${95+x*95|0},${135+x*95|0},${45+x*50|0})`;for(let M of[-1,1]){let y=f+M*(4+i()*5)*g;for(let D of[-s,0,s])n.beginPath(),n.ellipse(y+D,d+i()*5,5.5*g,3.2*g,M*.6+i()-.5,0,7),n.fill()}f=c+Math.sin(d*.02+a)*4}}});return e.wrapT=Es,e})(),yield,t.big=(()=>{let e=Vi(128,128,(n,s,r)=>{for(let a=0;a<9;a++){let c=a*.7+i()*.4,h=150+i()*95|0;n.save(),n.translate(64,66),n.rotate(c),n.fillStyle=`rgb(${h*.8|0},${h},${h*.6|0})`,n.beginPath(),n.moveTo(4,0),n.bezierCurveTo(16,-20,42,-18,60,0),n.bezierCurveTo(42,18,16,20,4,0),n.fill(),n.strokeStyle="#ffffff55",n.lineWidth=1.5,n.beginPath(),n.moveTo(4,0),n.lineTo(58,0),n.stroke(),n.restore()}});return e.wrapS=e.wrapT=Es,e})(),yield,t.suite=Vi(1024,1024,(e,n,s)=>{let r=xs(202),a=128,c=102.4;e.fillStyle="#e6dfd2",e.fillRect(0,0,n,s);for(let h=0;h<10;h++)for(let f=0;f<8;f++){let d=f*a,x=h*c,g=(f*3+h*5)%7<2?34:0,M=a-14-g;e.fillStyle="#8d8a82",e.fillRect(d+7,x+12,a-14,c-20),e.fillStyle="#4a6072",e.fillRect(d+7,x+12,M,c-20);let y=r();if(e.fillStyle=y<.3?"#7e95a5":y<.6?"#cfcabd":y<.8?"#4f6679":"#99a9b3",e.fillRect(d+12,x+18,M-10,44),y<.6){e.fillStyle="#3f5364",e.fillRect(d+12+M*(.2+y*.3),x+18,M*(.2+y*.3),44),e.fillStyle="#00000014";for(let D=0;D<M-14;D+=7)e.fillRect(d+13+D,x+18,3,44)}e.fillStyle="#e9e6de";for(let D of[.33,.66])e.fillRect(d+12+M*D,x+16,3,48);e.fillRect(d+10,x+60,M-6,4);for(let D=0;D<g;D+=8)e.fillStyle=D%16?"#efeade":"#bdb6a8",e.fillRect(d+a-7-g+D,x+12,5,c-20);e.fillStyle="#b3ac9e",e.fillRect(d,x+c-9,a,3)}for(let[h,f,d]of[[2,1,"#c23a24"],[5,3,"#3b2a28"],[1,5,"#3b2a28"],[6,6,"#c23a24"],[3,7,"#c23a24"]]){let x=h*a+6,g=f*c+6,M=a-12,y=c*2-16;e.fillStyle=d,e.fillRect(x,g,M,y),e.fillStyle="#241715",e.fillRect(x+12,g+10,M-24,y-22),e.fillStyle=d,e.fillRect(x+M*.62,g+10,8,y-20);for(let D=0;D<26;D++)e.fillStyle=D%2?"#4f7a34":"#7ba04a",e.beginPath(),e.arc(x+38+(r()-.5)*42,g+y-52+(r()-.5)*40,9,0,7),e.fill()}},1/27.2,1/31),yield,t.suiteN=Vi(512,512,(e,n,s)=>{let r=xs(414);e.fillStyle="#000",e.fillRect(0,0,n,s);for(let a=0;a<10;a++)for(let c=0;c<8;c++){if(r()>.46)continue;let h=(c*3+a*5)%7<2?17:0;e.fillStyle=["#ffd59a","#ffe9c8","#e8f0ff","#ffc277"][r()*4|0],e.globalAlpha=.45+r()*.55,e.fillRect(c*64+6,a*51.2+9,52-h,22),e.globalAlpha=1}},1/27.2,1/31),yield,t.far=Vi(128,256,(e,n,s)=>{let r=xs(515);e.fillStyle="#e9e8e4",e.fillRect(0,0,n,s);for(let a=0;a<20;a++)for(let c=0;c<8;c++)e.fillStyle=r()>.75?"#9fb0ba":"#64798a",e.fillRect(c*16+3,a*12.8+3,10,7)}),yield,t.core=Vi(256,256,(e,n,s)=>{e.fillStyle="#22303d",e.fillRect(0,0,n,s);for(let r=0;r<8;r++)e.fillStyle="#4d6474",e.fillRect(0,r*32+6,n,9),e.fillStyle="#16202a",e.fillRect(0,r*32+24,n,3);e.fillStyle="#d9b070";for(let[r,a]of[[40,38],[150,102],[210,166],[90,230]])e.fillRect(r,a,12,8)},1/12,1/12.4),yield,t.fins=Vi(512,512,(e,n,s)=>{e.fillStyle="#eceae4",e.fillRect(0,0,n,s);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let c=a*128,h=r*128,f=(a+r)%2;e.fillStyle="#8f9290",e.fillRect(c+8,h+12,112,92);let d=e.createLinearGradient(0,h+12,0,h+100);d.addColorStop(0,"#3d4f5d"),d.addColorStop(1,i()>.7?"#a8b7bf":"#6d8290"),e.fillStyle=d,e.fillRect(c+(f?14:52),h+18,62,80),e.fillStyle="#d9d8d2",e.fillRect(c+(f?44:82),h+18,3,80),e.fillRect(c+(f?14:52),h+60,62,3);for(let x=0;x<5;x++){e.fillStyle=x%2?"#dddbd4":"#c3c1ba",e.beginPath();let g=c+(f?80:8)+x*8;e.moveTo(g,h+12+(f?x*3:12-x*3)),e.lineTo(g+6,h+12+(f?x*3:12-x*3)),e.lineTo(g+6,h+104),e.lineTo(g,h+104),e.fill()}e.fillStyle="#c9c7c0",e.fillRect(c,h+112,128,5)}},1/12,1/12.4),yield,t.leaf=(()=>{let e=Vi(128,128,(n,s,r)=>{for(let a=0;a<120;a++){let c=i()*7,h=Math.sqrt(i())*50,f=150+i()*105|0;n.save(),n.translate(64+Math.cos(c)*h,64+Math.sin(c)*h),n.rotate(i()*7),n.fillStyle=`rgb(${f},${f},${f*.85|0})`,n.beginPath(),n.ellipse(0,0,9+i()*5,3.5+i()*2,0,0,7),n.fill(),n.restore()}});return e.wrapS=e.wrapT=Es,e})(),t}var Ne=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}tri(t,e,n,s,r,a,c,h){let f=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];(f[1]*d[2]-f[2]*d[1])*s[0]+(f[2]*d[0]-f[0]*d[2])*s[1]+(f[0]*d[1]-f[1]*d[0])*s[2]<0&&([e,n]=[n,e],[a,c]=[c,a]);for(let[x,g]of[[t,r],[e,a],[n,c]])this.p.push(x[0],x[1],x[2]),this.n.push(s[0],s[1],s[2]),this.u.push(g[0],g[1]),this.c.push(h.r,h.g,h.b)}quad(t,e,n,s,r,a,c){let h=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),f=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),[d,x,g,M]=c||[[0,t[1]],[h,t[1]],[h,t[1]+f],[0,t[1]+f]],y=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],D=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],b=[y[1]*D[2]-y[2]*D[1],y[2]*D[0]-y[0]*D[2],y[0]*D[1]-y[1]*D[0]];b[0]*r[0]+b[1]*r[1]+b[2]*r[2]<0&&([e,s]=[s,e],[x,M]=[M,x]),this.tri(t,e,n,r,d,x,g,a),this.tri(t,n,s,r,d,g,M,a)}flat(t,e,n,s,r){let a=d=>{let x=[];for(let g=0;g<d.length;g+=2)x.push(new ce(d[g],d[g+1]));return x},c=a(t),h=e.map(a);or.isClockWise(c)&&c.reverse(),h.forEach(d=>or.isClockWise(d)||d.reverse());let f=[c,...h].flat();for(let[d,x,g]of or.triangulateShape(c,h)){let M=[f[d],f[x],f[g]];s&&M.reverse();let y=M.map(b=>[b.x,n,b.y]),D=M.map(b=>[b.x,b.y]);this.tri(y[0],y[1],y[2],[0,s?1:-1,0],D[0],D[1],D[2],r)}}box(t,e,n,s,r,a,c,h){let f=Math.cos(r),d=Math.sin(r),x=(M,y)=>[t+M*n/2*f-y*s/2*d,e+M*n/2*d+y*s/2*f],g=[x(-1,-1),x(1,-1),x(1,1),x(-1,1)];for(let M=0;M<4;M++){let y=g[M],D=g[(M+1)%4],b=[(y[0]+D[0])/2-t,0,(y[1]+D[1])/2-e],S=Math.hypot(b[0],b[2])||1;this.quad([y[0],a,y[1]],[D[0],a,D[1]],[D[0],c,D[1]],[y[0],c,y[1]],[b[0]/S,0,b[2]/S],h)}this.quad(...g.map(M=>[M[0],c,M[1]]),[0,1,0],h,g)}beam(t,e,n,s){let r=qe(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=(Math.abs(r.y)>.95?qe(1,0,0):qe(0,1,0)).cross(r).normalize().multiplyScalar(n/2),c=r.clone().cross(a).normalize().multiplyScalar(n/2),h=(f,d,x)=>[f[0]+a.x*d+c.x*x,f[1]+a.y*d+c.y*x,f[2]+a.z*d+c.z*x];for(let[f,d,x,g]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){let M=qe(0,0,0).addScaledVector(a,f+x).addScaledVector(c,d+g).normalize();this.quad(h(t,f,d),h(t,x,g),h(e,x,g),h(e,f,d),[M.x,M.y,M.z],s)}}mesh(t,e=!0,n=!0){if(!this.p.length)return null;let s=new $i;s.setAttribute("position",new Un(this.p,3)),s.setAttribute("normal",new Un(this.n,3)),s.setAttribute("uv",new Un(this.u,2)),s.setAttribute("color",new Un(this.c,3));let r=new yi(s,t);return r.castShadow=e,r.receiveShadow=n,r}},L2=[[/San Francisco/,{s:"#17120f",t:"#ff2a1c",b:["#e3271b","#fff"],w:["#b98a5b","#7a4a2c"],c:"#2b2623",lamp:["bulb","#ffd9a0"],ch:"#4a3324",tb:"#8a5a35",ct:"#6b4a33",out:["aboard","poster"]}],[/Village Grocer/,{lit:1,big:1,t:"#49d916",f:"r",band:"#a9a69e",w:["#f1efe8","#dfe9d6"],c:"#e9e8e4",out:["poster","poster","cone"]}],[/BookXcess/,{lit:1,t:"#ffffff",f:"l",band:"#1b1b1b",w:["#3a3835","#5d4330"],c:"#1f1e1d",out:["table","table"],open:.8}],[/Burger King/,{s:"#6b4a34",t:"#f4f1ea",b:["#f3e7d3","#c8351f"],u:"#d8301f",w:["#cfc0a4","#4f7a4a"],c:"#3a3633",lamp:["dome","#2b2b2b"],ch:"#1f1f1f",tb:"#b98a5b",ct:"#6b4a34",out:["poster","poster","aboard"]}],[/Chagee/,{s:"#121212",t:"#f6f1e6",b:["#d8261c","#fff"],w:["#e9d9bd","#caa477"],c:"#efe4cf",lamp:["bulb","#fff0cf"],ch:"#c9a26f",tb:"#e3cba2",ct:"#d9b98c",out:["hedge","aboard"],fl:["ftile","#e9dfcc"]}],[/Mixue/,{s:"#1c2c5b",t:"#ffffff",b:["#e02a2a","#fff"],u:"#e02a2a",ct:"#e02a2a",w:["#e02a2a","#e02a2a"],out:["poster","poster"]}],[/Luckin/,{lit:1,t:"#ffffff",f:"l",band:"#3a4047",w:["#2c3440","#1f3f9e"],c:"#23272c",lamp:["bulb","#ffd08a"],ch:"#2b2f36",tb:"#d98a4a",ct:"#c9773a",fl:["raw","#9a9ca0"],neon:["~","#4f8dff"]}],[/ZUS/,{s:"#12265c",t:"#ffffff",b:["#ffffff","#12265c"],w:["#d98a4a","#33302e"],c:"#2b2d30",lamp:["bulb","#ffd9a0"],ch:"#d98a4a",tb:"#e0a86a",ct:"#8f9498",fl:["raw","#a9abac"],out:["hedge"]}],[/Watsons/,{s:"#10a79f",t:"#ffffff",f:"l",band:"#111315",w:["#f4f4f2","#7a2f78"],c:"#f3f2ee",open:.6,side:["#c8337e","#5b2f86"],out:["gate"]}],[/DIY/,{s:"#ffd400",t:"#d61f26",w:["#f3f1ea","#ffd400"],c:"#d9d8d2",open:.55,side:["#b8703a","#b8703a"]}],[/Eco Shop/,{s:"#b3161f",t:"#ffffff",f:"l",w:["#f1e9e0","#b3161f"],c:"#2a2a2a",side:["#b3161f","#b3161f"],open:.55,out:["cold","cold"]}],[/Anytime/,{s:"#3a2466",t:"#ffffff",w:["#f2f1ee","#2d2a29"],c:"#d9d8d4",fl:["raw","#a987d6"],neon:["AF","#58c4ff"]}],[/HWC/,{s:"#f3f2ee",t:"#151515",ct:"#f3f2ee",w:["#f3f2ee","#f3f2ee"],strip:1}],[/MyNews/,{s:"#d9202a",t:"#ffffff",u:"#f7b500",band:"#d9202a",w:["#ffffff","#f4f3ee"],c:"#ffffff",open:.5,out:["poster","poster"]}],[/After 7/,{k:"food",s:"#1f1b18",t:"#e9c98a",f:"r",w:["#5a3f33","#8a4a35"],c:"#1d1b1a",lamp:["bulb","#ffc37a"],ch:"#3a3a3a",tb:"#7a4a2c",ct:"#4a2f22",fl:["wood","#7a5a40"],cage:1}],[/Al Basha/,{k:"food",s:"#0f0f0f",t:"#e6c069",f:"r",b:["#2f7a4a","#e6c069"],w:["#2b2420","#b98a3a"],c:"#1f1a17",lamp:["dome","#d9a83c"],ch:"#1f4f52",tb:"#efe9df",ct:"#b98a3a",fl:["ftile","#e6dccb"],out:["bulbs","hedge"]}],[/Murni/,{k:"food",s:"#121212",t:"#e9d5a4",f:"r",rib:1,w:["#c9a26f","#6b4a33"],c:"#2b2623",lamp:["dome","#2b2b2b"],ch:"#3a2f28",tb:"#a9773f",ct:"#6b4a33",fl:["ftile","#d9d2c4"],out:["hedge","hedge"]}],[/Wallace/,{s:"#d61f26",t:"#ffffff",b:["#ffffff","#d61f26"],w:["#ffffff","#d61f26"],c:"#efeeea",ch:"#d61f26",tb:"#f3efe6",ct:"#d61f26",open:.6,out:["poster","aboard"]}],[/Arabesq/,{k:"food",s:"#141414",t:"#ffffff",w:["#3a3a38","#3a3a38"],tb:"#a9683f",ch:"#2b2b2b",out:["hedge"]}],[/10 Gram/,{k:"food",lit:1,t:"#ffffff",f:"l",band:"#77797a",rib:1,w:["#f3f3f0","#9fbdb8"],c:"#cfd3d4",truss:"#f1f1ee",lamp:["dome","#2f3a3a"],ch:"#c79a55",tb:"#d9b98c",ct:"#d9b98c",fl:["raw","#a9abaa"],out:["hedge"]}],[/10 Thai/,{k:"food",s:"#2b2f2f",t:"#ffffff",w:["#dcdad4","#6d7472"],c:"#8f9494",truss:"#5b6163",lamp:["lantern","#d8372a"],ch:"#2b2b2b",tb:"#9a6236",ct:"#6b4a33",fl:["raw","#a4a5a2"],out:["hedge"]}],[/10 Pots/,{k:"food",lit:1,t:"#f0252b",b:["#171717","#fff"],band:"#1d2022",w:["#dad6cc","#3f5a4c"],c:"#8d9090",truss:"#55595b",lamp:["dome","#2b2b2b"],ch:"#b98a5b",tb:"#f1eee7",ct:"#efece4",fl:["brick","#d99a78"],out:["bench"]}],[/Sukhothai/,{k:"food",s:"#101010",t:"#dcb867",f:"s",w:["#2f4a40","#25322d"],c:"#1c1e1d",lamp:["globe","#ffe0a8"],ch:"#a9683f",tb:"#5a4030",ct:"#25322d",fl:["ftile","#8f8b84"],out:["hedge"]}],[/Glaze/,{k:"food",lit:1,t:"#ffffff",band:"#2c3336",rib:1,u:"#c8351f",w:["#f4f3ef","#dfe4e6"],c:"#d9dcdc",truss:"#3f474a",lamp:["dome","#e07b2a"],ch:"#c79a55",tb:"#c9a26f",ct:"#1f2f63",fl:["raw","#aeb0ae"],out:["hedge"]}],[/Kocha Lala/,{k:"food",lit:1,t:"#ff6a3c",f:"s",b:["#1f8a5a","#fff"],band:"#141414",w:["#2a2a28","#3a4f42"],c:"#1a1a19",lamp:["dome","#efe2c4"],ch:"#2f9a72",tb:"#d9b98c",ct:"#3a2f28",fl:["raw","#8f8f8b"],out:["bulbs"]}],[/^Bored/,{lit:1,t:"#151515",f:"l",band:"#e2c79c",w:["#e9e4d8","#2f6b4a"],c:"#efece4",lamp:["dome","#efe2c4"],fl:["wood","#a9825c"],out:["bench"]}],[/Food Court/,{s:"#f0b81c",t:"#20262a",w:["#efb51d","#efb51d"],c:"#3a4043",lamp:["dome","#22262a"],ch:"#2b2f32",tb:"#d9c7a8",fl:["raw","#9da09f"],rib:1}],[/Duer/,{k:"food",s:"#1b1715",t:"#f6ead2",f:"l",w:["#efece6","#8a5f3e"],c:"#33302e",lamp:["spot","#fff3dc"],ch:"#e3b62c",tb:"#f3f1ec",ct:"#7a5236",fl:["ftile","#d9d6cf"],out:["aboard"]}],[/Maybematcha/,{k:"food",lit:1,t:"#ffffff",f:"r",band:"#6a665f",w:["#d9d2c4","#d9d2c4"],ct:"#e9e2d2",tb:"#d9b98c",ch:"#efe6d6",out:["hedge"]}],[/^Noir/,{k:"food",s:"#0c0c0c",t:"#d9d3c8",w:["#191817","#121211"],c:"#0f0f0f",lamp:["spot","#ffd9a0"],ch:"#1f1c1a",tb:"#2b2320",ct:"#3a2b22",fl:["ftile","#4a4845"]}],[/Kaysha/,{k:"food",s:"#15130f",t:"#e9b949",f:"s",rib:1,w:["#e9d5cf","#b98a8a"],c:"#2b2725",lamp:["shower","#e9b949"],ch:"#c98f98",tb:"#f3eee8",ct:"#efe6dc",fl:["ftile","#d9d0ca"],neon:["Kaysha","#e9b949"],out:["hedge"]}],[/Celsius/,{k:"food",s:"#161616",t:"#ffffff",f:"s",w:["#f4f3f0","#e2d8c8"],c:"#efeeea",ch:"#1f1f1f",tb:"#f3f1ec",ct:"#efece4",fl:["ftile","#eceae6"],lamp:["spot","#fff3dc"],out:["aboard"]}],[/^Bings/,{k:"food",s:"#2a1f5e",t:"#7fe3ff",b:["#9fe0ff","#2a1f5e"],w:["#ffffff","#9fe0cf"],c:"#f4f7f4",lamp:["bulb","#fff0cf"],ch:"#efe2c9",tb:"#ffffff",ct:"#ddbf94",fl:["ftile","#f1efe9"],neon:["Bings","#ff5fd0"],stripe:["#8fd6c4","#ffffff"],tree:1,out:["aboard"]}],[/JAAD/,{k:"food",s:"#2f3a2c",t:"#f1ead8",w:["#2b2d2a","#2b2d2a"],tb:"#8a5a35",ch:"#6b4a33",ct:"#f1efe8"}],[/Origin Blend/,{k:"food",s:"#f3e2ba",t:"#7a5a1c",f:"r",b:["#7a5a1c","#f3e2ba"],tb:"#b9783a",ch:"#2b2b2b",ct:"#8a5a35",out:["hedge"]}],[/Auntea/,{k:"food",s:"#3c3f42",t:"#ffffff",b:["#d8261c","#fff"],rib:1,u:"#c8261c",w:["#f3e6dc","#caa477"],c:"#efece6",lamp:["globe","#ffe6bd"],ch:"#b98a5b",tb:"#efe9df",ct:"#4a352c",fl:["brick","#caa58c"],out:["poster","poster"]}],[/Valentine/,{k:"food",s:"#f0a9ba",t:"#a3242b",f:"s",tb:"#c9473f",ch:"#ffffff",ct:"#f3d5dc"}],[/Toast Maker/,{k:"food",lit:1,t:"#ffffff",band:"#151515",w:["#e9e6dd","#2f4f55"],c:"#222526",lamp:["dome","#111111"],ch:"#2b2b2b",tb:"#d9b98c",ct:"#111111",stripe:["#111111","#f3f1ec"],fl:["ftile","#d9d7d0"],out:["aboard"]}],[/^The Botanist/,{k:"food",s:"#f6f4ee",t:"#1f1f1f",f:"r",tb:"#c79a6d",ch:"#c79a55",ct:"#b98a5b",out:["hedge"]}],[/Alfie/,{k:"food",s:"#26356e",t:"#ffffff",tb:"#2b2b2b",ch:"#1f1f1f",ct:"#4a3627"}],[/Shisha/,{s:"#101010",t:"#ffffff",b:["#ffffff","#101010"],w:["#3a2a22","#5a2a2a"],c:"#1c1917",lamp:["lantern","#d98a2c"],out:["hedge"]}],[/Boat Noodle/,{k:"food",s:"#1d2a44",t:"#ffd9a0",rib:1,w:["#f1efe8","#c9773a"],c:"#3a3a3a",lamp:["dome","#d9713c"],ch:"#b9783a",tb:"#a9683f",ct:"#f3f1ec",fl:["ftile","#c9c4b8"],out:["poster"]}],[/Food Project/,{k:"food",s:"#1f2220",t:"#ffffff",tb:"#d9b98c",ch:"#1f1f1f",ct:"#8f9090"}],[/Four Season/,{k:"food",s:"#f3dcb4",t:"#7a1c12",u:"#e07b2a",w:["#f4efe4","#e9cf9f"],c:"#e9e6de",ch:"#8a3f2c",tb:"#c9a26f",ct:"#a9683f",fl:["ftile","#e2dccd"],out:["poster"]}],[/Ayam Gepuk/,{s:"#18244f",t:"#ffffff",b:["#e02a2a","#fff"],u:"#e02a2a",w:["#f3efe6","#18244f"],c:"#2b2b2b",ch:"#e02a2a",tb:"#d9b98c",ct:"#18244f",neon:["NOM NOM","#ff4fb0"],out:["poster","poster"]}],[/Warung Geprek/,{k:"food",s:"#141414",t:"#ffd21f",b:["#e02a2a","#ffd21f"],w:["#c9b594","#6b4a33"],c:"#33302d",lamp:["dome","#2b2b2b"],ch:"#8a5a35",tb:"#b9834f",ct:"#8f9090",open:.7,out:["poster","poster"]}],[/Dokebi/,{k:"food",lit:1,t:"#ffffff",band:"#8f1d22",w:["#a89c8c","#5f7a58"],c:"#2f2d2b",lamp:["bulb","#ffd9a0"],ch:"#1f1f1f",tb:"#a9773f",ct:"#6b4a33",fl:["raw","#918f8a"],out:["aboard","bulbs"]}],[/Furu/,{k:"food",s:"#0f1012",t:"#6fb0ff",f:"s",w:["#d9c7a8","#2b2623"],c:"#2b2623",lamp:["lantern","#efe2c4"],ch:"#6b4a33",tb:"#b98a5b",ct:"#5a4030",fl:["wood","#a9825c"],out:["hedge"]}],[/Praise the Cut/,{s:"#1c2438",t:"#e9e6dd",b:["#e9e6dd","#1c2438"],out:["hedge"]}],[/Pastribella/,{k:"food",s:"#f1efea",t:"#2b2b2b",band:"#f1efea",w:["#efece6","#d9c3cf"],c:"#33302f",lamp:["globe","#ffe6bd"],ch:"#2b2b2b",tb:"#f3f1ec",ct:"#f1e6ea",fl:["ftile","#d9d6d0"],neon:["pastribella","#c86bff"],out:["aboard","hedge"]}],[/Barba Bros/,{k:"food",lit:1,t:"#8fd0ff",f:"s",band:"#8b877e",w:["#b98a5b","#8a4a2c"],c:"#2a2624",lamp:["bulb","#ffc98a"],ch:"#8a3f35",tb:"#8a5a35",ct:"#5a4030",fl:["wood","#a9774a"],out:["bulbs","aboard"]}],[/Tomyam Maphraw/,{k:"food",s:"#141414",t:"#f0d9a0",w:["#4a4038","#2f4a3a"],c:"#1d1c1b",lamp:["dome","#c9a26f"],ch:"#6b4a33",tb:"#8a5a35",ct:"#4a3627",fl:["ftile","#a9a399"],out:["hedge"]}],[/Cha Tra Mue/,{k:"food",s:"#c4552d",t:"#ffffff",f:"r",w:["#efe9df","#c4633c"],c:"#f4f1ea",lamp:["spot","#fff3dc"],ch:"#d9b487",tb:"#e3cba2",ct:"#c4633c",fl:["ftile","#ece6da"]}],[/Klinik Cyberjaya/,{s:"#f7f8f8",t:"#1f5fa8",w:["#dfe2e3","#8f979b"],c:"#f4f5f5",ct:"#a9adae",fl:["ftile","#f3f4f3"],out:["hedge"]}],[/The Hour/,{k:"desk",lit:1,t:"#4a4a48",band:"#d5d0c4",f:"r",w:["#efe9df","#a9b5a2"],fl:["wood","#c9a77c"],out:["poster"]}],[/Haemodialysis/,{s:"#ffffff",t:"#1f56b8",u:"#d8261c",b:["#d8261c","#fff"],w:["#f1f4f5","#bcd3dc"],c:"#f7f8f8",out:["hedge","hedge"]}],[/Ninety Six/,{k:"food",lit:1,t:"#2b2b2b",f:"l",band:"#d9d4c9",w:["#e9e2d5","#d9cbb4"],c:"#8f9090",lamp:["spot","#fff0cf"],ch:"#2b2b2b",tb:"#6b4a33",ct:"#efe9dd",fl:["raw","#b3aea4"],out:["aboard"]}],[/Glassbox/,{k:"food",s:"#1d2124",t:"#ffffff",w:["#2b2d2e","#2b2d2e"],c:"#2b2d2e",lamp:["bulb","#ffe0a8"],ch:"#f3efe6",tb:"#ffffff"}],[/Rifhan/,{s:"#4a4f52",t:"#ffffff"}],[/Restoran Rajo Padang|Padang Ijau|Rasa Lemak|Dapur Pramugari|Sand Kitchen|Makdas|Pekan Ipoh|Bunka Tei|Zuby|Savoir|Herbs & Butter|A Bite of Yunnam|Thai Moment|Zans Pizza|Fuel Shack|Alcea|Afters Baker|Cafe Met|The Kitchen Club/,{k:"food",guess:1,lamp:["dome","#2b2b2b"],out:["aboard"]}]],_f={},j0=i=>(i&&L2.find(t=>t[0].test(i))||[0,_f])[1],D2=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};function N2(i){let t=Q0(i);for(;;){let e=t.next();if(e.done)return e.value}}async function U2(i,t){let e=Q0({...i,soon:!0},t),n=performance.now();for(;;){if(t.stop&&t.stop())return t.drop&&t.drop(),null;let s=e.next();if(s.done)return s.value;typeof s.value=="number"?t.at&&t.at(s.value):s.value&&s.value.then&&(await s.value.catch(()=>{}),n=performance.now());let r=!t.fast||t.fast();performance.now()-n>(r?36:9)&&(await new Promise(a=>r||!window.requestIdleCallback?setTimeout(a,r?0:12):requestIdleCallback(a,{timeout:120})),n=performance.now())}}function*Q0(i,t){yield;let{place:e,canvas:n}=i,s=i.real||null,r=e.m/1e3,a=Math.max(...e.levels.map(o=>o.h)),c=500,h=a/2,f=o=>(o-c)*r,d=o=>(o-h)*r,x=o=>o/r+c,g=o=>o/r+h,M=e.levels.length;yield;let y=s?s.elev:e.levels.map((o,_)=>_*4),D=s?s.top:M*4,b=o=>o.map((_,u)=>u%2?d(_):f(_));yield;let S=new mf({canvas:n,antialias:!0,powerPreference:"high-performance"}),N=Math.min(screen.width,screen.height)<500,k=Math.min(devicePixelRatio||1,2);S.setPixelRatio(k),S.shadowMap.enabled=!0,S.shadowMap.type=Da,S.shadowMap.autoUpdate=!1,S.toneMapping=Nl,S.localClippingEnabled=!1,t&&(t.drop=()=>{S.dispose(),S.forceContextLoss()}),yield .02,yield;let I=new yo,z=new ws(50,1,.3,2500),F=yield*I2(),m=o=>new Vn(o),O=(o,_={})=>new Di({map:o,vertexColors:!0,side:ki,..._});yield;let nt=new Ys({side:fs,depthWrite:!1,fog:!1,uniforms:{ct:{value:0},a:{value:m("#3f86cf")},b:{value:m("#dcebf3")},cl:{value:1}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;uniform float cl,ct;varying vec3 v;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}void main(){vec3 d=normalize(v);float h=clamp(d.y,0.,1.);vec3 c=mix(b,a,pow(h,.55));if(d.y>.03){vec2 q=d.xz/(d.y+.12)*1.3+ct*vec2(.010,.004);float f=0.,w=.5;for(int i=0;i<5;i++){f+=w*ns(q);q=q*2.03+vec2(1.7,9.2);w*=.5;}c=mix(c,mix(b,vec3(1.),.75),smoothstep(.48,.8,f)*smoothstep(.03,.25,d.y)*cl);}float s=max(dot(d,normalize(vec3(-.55,1.05,.42))),0.);c+=vec3(1.,.93,.8)*(pow(s,900.)*4.+pow(s,24.)*.12)*cl;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),W=new yi(new qs(1800,24,12),nt);I.add(W),I.fog=new cl("#dcebf3",260,1500),yield;let ct=new Dl("#fff1d8",2.9),bt=new Pl("#dcecff","#c9c0ae",2.05),rt=Math.max(e.m,a*r);ct.castShadow=!0,ct.shadow.mapSize.set(N?2048:4096,N?2048:4096),ct.position.set(-rt*.55,rt*1.05,rt*.42),Object.assign(ct.shadow.camera,{left:-rt*.85,right:rt*.85,top:rt*.85,bottom:-rt*.85,near:1,far:rt*3}),ct.shadow.bias=-6e-4,ct.shadow.normalBias=.25,I.add(ct,bt),yield;let Rt=new Co(S),Ot=new yo;Ot.add(new yi(new qs(50,16,8),nt));let Ht=new yi(new Br(50,16),new Ei({color:"#7d8272"}));Ht.rotation.x=-Math.PI/2,Ht.position.y=-4,Ot.add(Ht);let Nt=Rt.fromScene(Ot,.02).texture;Rt.dispose(),yield;let Kt={value:0},zt={lm:{value:null},wk:{value:.5},eL:{value:y},org:{value:new _i(f(0),d(0),1e3*r,a*r)}};function $t(o,_){return o.onBeforeCompile=u=>{Object.assign(u.uniforms,{lm:zt.lm,wk:zt.wk,eL:zt.eL,org:zt.org}),_&&(u.uniforms.eR={value:_.a},u.uniforms.eD={value:_.d}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
wP=(modelMatrix*wq).xyz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D lm;uniform float wk;uniform float eL[${M}];uniform vec4 org;float mh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float mn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mh(i),mh(i+vec2(1,0)),f.x),mix(mh(i+vec2(0,1)),mh(i+vec2(1,1)),f.x),f.y);}`+(_?`uniform vec4 eR[${_.a.length}];uniform vec2 eD[${_.a.length}];`:"")).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 mp=wP.xz+wP.y*vec2(.7,.4);diffuseColor.rgb*=.86+.17*mn(mp*.23)+.11*mn(mp*1.1);}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{int li=0;for(int i=0;i<${M};i++)if(wP.y>=eL[i]-.25)li=i;vec2 g=(wP.xz-org.xy)/org.zw;if(g.x>0.&&g.y>0.&&g.x<1.&&g.y<1.&&wP.y<${(D+.2).toFixed(1)}){vec4 q=texture2D(lm,(vec2(float(li-(li/4)*4),float(li/4))+clamp(g,.004,.996))*vec2(.25,${M>4?"0.5":"1."}));float ao=mix(q.b,1.,smoothstep(0.,1.4,wP.y-eL[li]));reflectedLight.indirectDiffuse*=mix(.5,1.,q.r)*ao;reflectedLight.directDiffuse*=mix(.7,1.,ao);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.84,.62)*q.g*wk*ao;}}`),_&&(u.fragmentShader=u.fragmentShader.replace("void main() {",`void main() {
for(int i=0;i<${_.a.length};i++){vec2 q=wP.xz-eR[i].xy;if(abs(dot(q,eD[i]))<eR[i].z&&abs(dot(q,vec2(-eD[i].y,eD[i].x)))<eR[i].w)discard;}`))},o.customProgramCacheKey=()=>"lit"+(_?_.a.length:0),o}yield;let de=(o,_)=>$t(O(o,_));yield;let Bt={wall:de(F.concrete),tile:O(F.tile),paver:de(F.paver),road:de(F.road),grass:de(F.grass),plain:de(null),raw:de(F.raw),brick:de(F.brick),stone:de(F.stone),cover:de(F.cover),wood:de(F.wood),ftile:de(F.ftile),net:O(F.net,{transparent:!0,depthWrite:!1,opacity:.85}),vine:O(F.vine,{alphaTest:.35}),glow:new Ei({vertexColors:!0,toneMapped:!1}),glass:new zr({color:"#a9c4cc",metalness:.55,roughness:.08,envMap:Nt,envMapIntensity:.9,transparent:!0,opacity:.34,side:ki,depthWrite:!1})};yield;let Mn={deck:["wall","#b9b5ab"],walk:["raw","#cbc9c2"],road:["road","#83878a"],park:["raw","#a9aba8"],grass:["grass","#86a35c"]};yield;let kt=e.levels.map((o,_)=>o.rooms.map((u,v)=>{let T=u[6]?u[6].slice():[u[1],u[2],u[1]+u[3],u[2],u[1]+u[3],u[2]+u[4],u[1],u[2]+u[4]];if(P2(T)<0){let U=[];for(let Z=T.length-2;Z>=0;Z-=2)U.push(T[Z],T[Z+1]);T=U}let R=T.filter((U,Z)=>!(Z%2)),j=T.filter((U,Z)=>Z%2),X=u[1]+u[3]/2,w=u[2]+u[4]/2;return Gi(T,X,w)||(X=R.reduce((U,Z)=>U+Z)/R.length,w=j.reduce((U,Z)=>U+Z)/j.length),{r:u,p:T,l:_,i:v,name:u[0]||(u[7]?"Unit "+u[7]:""),x:X,y:w,bb:[Math.min(...R),Math.min(...j),Math.max(...R),Math.max(...j)],pav:s&&/^GP/.test(u[7]||""),kiosk:s&&/-K\d/.test(u[7]||""),lk:j0(u[0])}}));yield;let pe=e.levels.map((o,_)=>s?s.floors[_]:[[o.base||[0,0,1e3,0,1e3,o.h,0,o.h],[],"walk"]]);yield;let ye=(o,_,u)=>kt[o].find(v=>_>=v.bb[0]&&_<=v.bb[2]&&u>=v.bb[1]&&u<=v.bb[3]&&Gi(v.p,_,u)),Qe=(o,_,u)=>pe[o].some(v=>Gi(v[0],_,u)&&!v[1].some(T=>Gi(T,_,u)))||!!ye(o,_,u);yield;let ge=(o,_,u)=>{for(let v=o+1;v<M;v++)if(Qe(v,_,u))return y[v];return 0};yield;let Te=e.levels.map(()=>{let o=new ci;return o.lid=new ci,o.tags=new ci,o.add(o.lid,o.tags),I.add(o),o}),jn=new ci;I.add(jn),yield;let dn=[],Hn=[],pn=e.levels.map(()=>[]);yield;let Jt=[],ve=new Map;kt.flat().forEach(o=>{o.r[0]&&!ve.has(o.r[0])&&(ve.set(o.r[0],Jt.length),Jt.push(o))});let fe=8,$e=Math.max(1,Math.ceil(Math.max(1,Jt.length)/fe)),Pe=document.createElement("canvas");Pe.width=2048,Pe.height=Math.min(4096,$e*48);let Tn=256,ln=Pe.height/$e,Ln=Pe.getContext("2d"),Zn=[["#1d2a35","#fff"],["#fff","#1d2a35"],["#12664f","#fff"],["#a3242b","#fff"],["#f4c63d","#2a2110"],["#25407a","#fff"],["#efe6d6","#5a3a22"],["#2b2b2b","#ffd98a"],["#e6772e","#fff"],["#5b3a78","#fff"]];yield;let ni=[[/BookXcess/,["#1f1f1f","#ffffff"]],[/Village Grocer/,["#2f6b3c","#ffffff"]],[/DIY/,["#ffd400","#1c1c1c"]],[/Watsons/,["#0a8f96","#ffffff"]],[/Luckin/,["#1f3f9e","#ffffff"]],[/Mixue/,["#d4252c","#ffffff"]],[/Chagee/,["#1f3a70","#f3ead6"]],[/Burger King/,["#f3e7d3","#c8351f"]],[/Anytime/,["#4b2d7f","#ffffff"]],[/Eco Shop/,["#1d8f4d","#ffffff"]],[/MyNews/,["#d9272e","#ffffff"]],[/Focus Point/,["#ffffff","#cc2030"]],[/San Francisco/,["#6a1f2b","#f6ead2"]]];yield;let pt=o=>{let _=7;for(let u of o)_=_*31+u.charCodeAt(0)>>>0;return _};yield,Jt.forEach((o,_)=>{let u=_%fe*Tn,v=(_/fe|0)*ln,[T,R]=(ni.find(w=>w[0].test(o.r[0]))||[0,Zn[pt(o.r[0])%Zn.length]])[1];Ln.fillStyle=T,Ln.fillRect(u,v,Tn,ln),Ln.fillStyle=R,Ln.textAlign="center",Ln.textBaseline="middle";let j=ln*.62;Ln.font=`800 ${j}px system-ui,sans-serif`;let X=Ln.measureText(o.r[0]).width;X>Tn-16&&(j*=(Tn-16)/X,Ln.font=`800 ${j}px system-ui,sans-serif`),Ln.fillText(o.r[0],u+Tn/2,v+ln/2+1)}),yield;let Ri=new Qi(Pe);Ri.colorSpace=di,Ri.anisotropy=S.capabilities.getMaxAnisotropy();let qn=new Ei({map:Ri,toneMapped:!1,side:ki}),hi=new Ei({map:Ri,toneMapped:!1,side:ki,polygonOffset:!0,polygonOffsetFactor:-4});yield;let Ae=o=>{let _=o%fe/fe,u=1-(o/fe|0)/$e;return[[_,u-1/$e],[_+1/fe,u-1/$e],[_+1/fe,u],[_,u]]},Je=m("#fff");yield;let un=new Map,xn=[];for(let o of kt.flat())o.r[0]&&(o.lk.s||o.lk.lit)&&!un.has(o.r[0])&&(un.set(o.r[0],xn.length),xn.push([o.lk.n||o.r[0],o.lk.s&&(o.lk.band||o.pav||o.kiosk)?{...o.lk,bg:1}:o.lk]),o.lk.neon&&(un.set("~"+o.r[0],xn.length),xn.push([o.lk.neon[0],{lit:1,t:o.lk.neon[1],f:"s",glow:1}])));yield;let G=document.createElement("canvas"),P=Math.max(1,Math.ceil(xn.length/4));G.width=2048,G.height=P*96;{let o=G.getContext("2d");o.textBaseline="middle",xn.forEach(([_,u],v)=>{let T=v%4*512,R=(v/4|0)*96,j=u.b?84:0;o.save(),o.beginPath(),o.rect(T,R,512,96),o.clip(),u.bg&&(o.fillStyle=u.s,o.fillRect(T,R,512,96));let X=u.f==="s"?"'Brush Script MT','Dancing Script','Segoe Script',cursive":u.f==="r"?"Georgia,'Noto Serif',serif":"system-ui,sans-serif",w=u.f==="l"?_.toLowerCase():u.f==="s"||u.f==="r"?_:_.toUpperCase(),U=u.f==="s"?78:64,Z=()=>o.font=(u.f==="s"?"italic 700 ":u.f==="r"?"700 ":"800 ")+U+"px "+X;Z();let J=o.measureText(w).width,lt=488-j;J>lt&&(U*=lt/J,Z());let mt=Math.min(lt,J),Et=T+256-(mt+j)/2;if(u.b){o.fillStyle=u.b[0],o.beginPath(),o.arc(Et+36,R+48,36,0,7),o.fill(),o.fillStyle=u.b[1],o.textAlign="center";let ot=U;U=46,o.font="800 46px system-ui,sans-serif",o.fillText(_.replace(/^The /,"")[0].toUpperCase(),Et+36,R+51),U=ot,Z()}o.textAlign="left",(u.glow||u.lit)&&(o.shadowColor=u.t,o.shadowBlur=u.glow?10:5),o.fillStyle=u.t,o.fillText(w,Et+j,R+50,lt),o.restore()})}yield;let Ct=new Qi(G);Ct.colorSpace=di,Ct.anisotropy=S.capabilities.getMaxAnisotropy();let se=new Ei({map:Ct,toneMapped:!1,side:ki,transparent:!0,alphaTest:.12,polygonOffset:!0,polygonOffsetFactor:-2}),Yt=o=>{let _=un.get(o),u=_%4/4,v=1-(_/4|0)/P;return[[u+.002,v-1/P+.001],[u+.248,v-1/P+.001],[u+.248,v-.001],[u+.002,v-.001]]};yield;let Me=document.createElement("canvas");Me.width=1024,Me.height=512;{let o=Me.getContext("2d");[["#d8301f","#ffd21f",0,"BIG","VALUE"],["#f3dcb4","#7a1c12",1,"HOT","NOODLES"],["#1f5a3a","#f6e9c8",2,"ICED","MATCHA"],["#26356e","#ffffff",2,"NEW","DRINKS"],["#f5b21c","#7a1c12",0,"SET","LUNCH"],["#8a2f4a","#ffe3ea",3,"SWEET","TREATS"],["#efe9df","#2b2b2b",1,"TODAY","SPECIAL"],["#e0672a","#ffffff",3,"BUY 1","FREE 1"]].forEach(([u,v,T,R,j],X)=>{let w=X%8*128,U=0;for(let[Z,J]of[[0,256],[256,256]]){if(o.fillStyle=Z?"#22221f":u,o.fillRect(w,Z,128,J),o.fillStyle=Z?X%2?"#ffe9b8":"#ffffff":v,o.textAlign="center",o.textBaseline="middle",o.font="800 27px system-ui,sans-serif",o.fillText(Z?"MENU":R,w+64,Z+30,118),Z){for(let ot=0;ot<9;ot++)o.globalAlpha=.75,o.fillRect(w+14,Z+58+ot*20,50+(ot*37+X*13)%26,5),o.fillRect(w+98,Z+58+ot*20,16,5);o.globalAlpha=1;continue}o.fillText(j,w+64,U+62,118);let lt=w+64,mt=U+160,Et=(ot,St,_t,Gt,xe)=>{o.fillStyle=ot,o.beginPath(),o.ellipse(lt+St,mt+_t,Gt,xe,0,0,7),o.fill()};T===0?(Et("#c9873f",0,-18,44,26),o.fillStyle="#6fae3f",o.fillRect(lt-46,mt-6,92,9),o.fillStyle="#5a2f1c",o.fillRect(lt-44,mt+3,88,14),o.fillStyle="#d9984a",o.fillRect(lt-44,mt+17,88,14)):T===1?(Et("#ffffff",0,0,50,50),Et("#c9713a",0,0,40,40),Et("#f0d28a",-6,4,26,22),Et("#5a9a3f",14,-12,12,8),Et("#d23c2e",-16,-14,8,8)):T===2?(o.fillStyle="#ffffffcc",o.beginPath(),o.moveTo(lt-28,mt-44),o.lineTo(lt+28,mt-44),o.lineTo(lt+20,mt+50),o.lineTo(lt-20,mt+50),o.fill(),o.fillStyle=X===2?"#8fbf5a":"#c9873f",o.fillRect(lt-22,mt-16,44,58),o.fillStyle="#fff",o.fillRect(lt-32,mt-52,64,9)):(Et("#ffe9c8",0,20,36,14),Et("#f0a7b4",0,0,28,24),Et("#fff4e2",0,-18,20,17),Et("#c9473f",0,-36,7,7)),o.fillStyle=v,o.font="700 15px system-ui,sans-serif",o.fillText("ask at the counter",w+64,U+236,116)}})}yield;let Ie=document.createElement("canvas");Ie.width=256,Ie.height=64;{let o=Ie.getContext("2d");for(let _=0;_<14;_++)o.fillStyle=_%2?"#fff":"#c8102e",o.fillRect(0,_*64/14,128,5);o.fillStyle="#12206b",o.fillRect(0,0,66,36.5),o.fillStyle="#ffcc00",o.beginPath(),o.arc(26,18,13,0,7),o.fill(),o.fillStyle="#12206b",o.beginPath(),o.arc(31,18,11,0,7),o.fill(),o.fillStyle="#ffcc00",o.beginPath();for(let _=0;_<28;_++){let u=_*Math.PI/14,v=_%2?4:10;o.lineTo(44+Math.cos(u)*v,18+Math.sin(u)*v)}o.fill(),o.fillStyle="#d8201f",o.fillRect(128,0,64,32),o.fillRect(192,32,64,32),o.fillStyle="#ffcc00",o.fillRect(192,0,64,32),o.fillRect(128,32,64,32)}let Wt=new Qi(Ie);Wt.colorSpace=di;let qt=$t(new Di({map:Wt,side:ki})),Le=s&&s.canopy?(o=>s.canopy.map(_=>[o[0]+(_[0]-o[0])*1.2,o[1]+(_[1]-o[1])*1.2]).flat())([s.canopy.reduce((o,_)=>o+_[0],0)/4,s.canopy.reduce((o,_)=>o+_[1],0)/4]):null;yield;let tn=new Qi(Me);tn.colorSpace=di,tn.anisotropy=4;let Q=$t(new Di({map:tn,side:ki,emissiveMap:tn,emissive:m("#3a3a3a")})),Vt=(o,_)=>{let u=o%8/8,v=_?0:.5;return[[u+.002,v+.003],[u+.123,v+.003],[u+.123,v+.497],[u+.002,v+.497]]},ie=!1,me=[],Oe=[];yield;let Ge=["#f0c8a4","#e3b088","#cf9a70","#b07a52","#8a5a3b","#6b4530"],bn=["#e9e6df","#2f3e55","#a8463c","#5f7a68","#c79a55","#7d8f9c","#33383b","#d9b0b8","#4f7fa8","#e0c25a","#7a5a8a","#f4f3ee"],ae=["#2b3344","#3a3f47","#5a5348","#1f2226","#6b7484","#b9a78a"],Wn=["#1b1715","#2b1f18","#3d2a1e","#15120f","#6b6460"],hn=["#d9c7b0","#8a5f6b","#2f3a4a","#b7c4b1","#c99aa0","#6f7f92"],Be=(o,_)=>_[o()*_.length|0];yield;let Bn=o=>{let _=o()<.3,u=o()<.09;return{skin:Be(o,Ge),top:Be(o,bn),low:Be(o,ae),hair:_?Be(o,hn):Be(o,Wn),scarf:_,long:_||o()<.12,h:u?.62+o()*.15:.92+o()*.14,w:.92+o()*.2,bag:o()<.35}},Ni=e.levels.map(()=>[]);yield;let us=new Map,Do=[],ts=[],ca=[],za=(o,_,u,v,T,R,j,X)=>{let w=_.join("|");us.has(w)||us.set(w,_),Do.push([o,w,u,v,T,R,j,X])};function Yl(){let o=[...us.keys()];if(!o.length)return;let _=document.createElement("canvas"),u=96,v=2;_.width=1024,_.height=Math.ceil(o.length/v)*u;let T=_.getContext("2d"),R=new Map;o.forEach((U,Z)=>{let[J,lt,mt]=us.get(U),Et=Z%v*512,ot=(Z/v|0)*u;R.set(U,[Et/1024,1-(ot+u)/_.height,(Et+512)/1024,1-ot/_.height]),T.fillStyle="#17201f",T.fillRect(Et,ot,512,u),T.fillStyle="#ffd24a",T.fillRect(Et,ot,96,u),T.fillStyle=T.strokeStyle="#17201f",T.lineWidth=7,T.lineCap="round",T.lineJoin="round";let St=Et+48,_t=ot+48;if(T.beginPath(),J==="lift"){T.rect(St-24,_t-32,48,64),T.moveTo(St,_t-32),T.lineTo(St,_t+32),T.stroke();for(let Gt of[-1,1])T.beginPath(),T.moveTo(St+Gt*12-7,_t+Gt*5),T.lineTo(St+Gt*12+7,_t+Gt*5),T.lineTo(St+Gt*12,_t-Gt*9+(Gt>0,0)),T.fill()}else{let Gt=J==="up"?1:-1;if(J==="stairs"){T.moveTo(St-32,_t+26);for(let xe=0;xe<4;xe++)T.lineTo(St-32+xe*16,_t+26-(xe+1)*13),T.lineTo(St-16+xe*16,_t+26-(xe+1)*13);T.stroke()}else T.moveTo(St-36,_t+Gt*26),T.lineTo(St-18,_t+Gt*26),T.lineTo(St+18,_t-Gt*22),T.lineTo(St+36,_t-Gt*22),T.stroke(),T.beginPath(),T.moveTo(St-22,_t-30),T.lineTo(St-22,_t-4),T.moveTo(St-32,Gt>0?_t-20:_t-14),T.lineTo(St-22,Gt>0?_t-31:_t-3),T.lineTo(St-12,Gt>0?_t-20:_t-14),T.stroke()}T.fillStyle="#fff",T.textAlign="left",T.textBaseline="middle",T.font="800 44px system-ui,sans-serif",T.fillText(lt,Et+116,ot+34,380),T.fillStyle="#ffd24a",T.font="700 32px system-ui,sans-serif",T.fillText(mt,Et+116,ot+72,380)});let j=new Qi(_);j.colorSpace=di,j.anisotropy=4;let X=new Ei({map:j,vertexColors:!0,toneMapped:!1}),w=e.levels.map(()=>new Ne);for(let[U,Z,J,lt,mt,Et,ot,St]of Do){let _t=Et*96/512,Gt=R.get(Z),xe=Math.cos(ot),Dt=Math.sin(ot);for(let be of St?[1,-1]:[1]){let Xt=xe*Et/2*be,_e=-Dt*Et/2*be,E=Dt*be,oe=xe*be,ke=St?.035:.012;w[U].quad([J-Xt+E*ke,lt,mt-_e+oe*ke],[J+Xt+E*ke,lt,mt+_e+oe*ke],[J+Xt+E*ke,lt+_t,mt+_e+oe*ke],[J-Xt+E*ke,lt+_t,mt-_e+oe*ke],[E,0,oe],Je,[[Gt[0],Gt[1]],[Gt[2],Gt[1]],[Gt[2],Gt[3]],[Gt[0],Gt[3]]])}}w.forEach((U,Z)=>{let J=U.mesh(X,!1,!1);J&&(Te[Z].add(J),Oe.push(J))})}yield;let Si=(s?s.esc:[]).map(([o,_,u,v,T,R])=>{let j=R==="s"||R==="h",X=y[T]-y[v],w=X/Math.tan(R==="t"?.21:R==="h"?.6:.55),U=u*Math.PI/180,Z=Math.cos(U),J=Math.sin(U),lt=f(o),mt=d(_);return{f:v,t:T,rise:X,run:w,dx:Z,dz:J,an:U,x:lt,z:mt,lo:[lt-Z*(w/2+1),mt-J*(w/2+1)],hi:[lt+Z*(w/2+1),mt+J*(w/2+1)],w:R==="t"?1.5:j?R==="h"?2:1.7:1.1,belt:R==="t",st:j,hedge:R==="h",off:0,way:1}});function ha(o,_){let u=Si.filter(v=>v.t===_);return!u.length||!o.onBeforeCompile?o:$t(o.clone(),{a:u.map(v=>{let T=-v.run/2+v.run*vi(1-2.6/v.rise,0,.5),R=v.run/2-.15;return new _i(v.x+v.dx*(T+R)/2,v.z+v.dz*(T+R)/2,(R-T)/2,v.w/2+.35)}),d:u.map(v=>new ce(v.dx,v.dz))})}yield;let Mi=e.levels.map(()=>[]),Rn=e.levels.map(()=>[]),Hi=(s?s.pav:[]).map(([o,_,u,v])=>({x:f(o),z:d(_),u:o,v:_,r:u*r,top:v})),ds=(o,_,u,v)=>Si.some(T=>{if(o<T.f||o>T.t)return!1;let R=_-T.x,j=u-T.z;return Math.abs(R*T.dx+j*T.dz)<T.run/2+2+v&&Math.abs(-R*T.dz+j*T.dx)<T.w/2+.3+v});yield;let Ji=s&&s.courts,Ai=Ji?((o,_)=>(u,v)=>[f(Ji.x)+u*o-v*_,d(Ji.y)+u*_+v*o])(Math.cos(Ji.a),Math.sin(Ji.a)):null;if(Ji)for(let o=-Ji.w+1.5;o<Ji.w;o+=2.6)for(let _=-Ji.d+1.5;_<Ji.d;_+=2.6){let u=Ai(o,_);Mi[Ji.l].push([u[0],u[1],1.7])}if(yield,s)for(let[o,_,u]of s.lanes||[])for(let v=2;v<u.length;v+=2){let T=[f(u[v-2]),d(u[v-1])],R=[f(u[v]),d(u[v+1])],j=Math.ceil(Math.hypot(R[0]-T[0],R[1]-T[1])/1.5);for(let X=0;X<=j;X++)Mi[o].push([T[0]+(R[0]-T[0])*X/j,T[1]+(R[1]-T[1])*X/j,_/2])}yield;let Zl=s?[f(500),d(800)]:[0,0];yield;let fr=(o,_,u)=>[0,1,2,3,4,5,6,7].map(v=>[o+Math.cos(v*Math.PI/4)*u,_+Math.sin(v*Math.PI/4)*u]);yield;let Wi=(o,_,u,v)=>!Mi[o].some(T=>Math.hypot(T[0]-_,T[1]-u)<T[2]+v)&&!ds(o,_,u,v)&&!ye(o,x(_),g(u))&&Qe(o,x(_),g(u))&&fr(_,u,v).every(T=>!ye(o,x(T[0]),g(T[1]))&&Qe(o,x(T[0]),g(T[1])));yield;for(let o of Hi){o.out=Math.min(o.r*1.3,...Hi.filter(_=>_!==o).map(_=>Math.hypot(_.x-o.x,_.z-o.z)-_.r-.5));for(let _=3;_<=Math.min(M-1,o.top+1);_++)for(;o.out>o.r*1.05&&fr(o.x,o.z,o.out).some(u=>Qe(_,x(u[0]),g(u[1])));)o.out-=.15;for(let _=2;_<=o.top;_++)Mi[_].push([o.x,o.z,o.out+.3]);o.gate={};for(let _=3;_<=o.top;_++){let u=-1,v=0;for(let T=0;T<16;T++){let R=(T+.5)/16*6.2832,j=0;for(let X of[1.18,1.35,1.6])for(let w of[-.16,0,.16]){let U=x(o.x+Math.cos(R+w)*o.r*X),Z=g(o.z+Math.sin(R+w)*o.r*X);pe[_].some(J=>Gi(J[0],U,Z)&&!J[1].some(lt=>Gi(lt,U,Z)))&&(j+=1)}j>v&&!ds(_,o.x+Math.cos(R)*o.r*1.3,o.z+Math.sin(R)*o.r*1.3,.3)&&(v=j,u=T)}if(u>=0){let T=(u+.5)/16*6.2832;o.gate[_]={i:u,a:T,x:o.x+Math.cos(T)*o.r*1.28,z:o.z+Math.sin(T)*o.r*1.28}}}}yield;let $l=[];s&&pe.forEach((o,_)=>o.forEach(u=>{if(u[2]!=="deck")return;let v=b(u[0]);for(let T=0;T<v.length;T+=2){let R=(T+2)%v.length,j=Math.hypot(v[R]-v[T],v[R+1]-v[T+1]),X=Math.max(1,Math.round(j/4.2));for(let w=0;w<X;w++){let U=v[T]+(v[R]-v[T])*(w+.5)/X,Z=v[T+1]+(v[R+1]-v[T+1])*(w+.5)/X,J=v.filter((Et,ot)=>!(ot%2)).reduce((Et,ot)=>Et+ot)/(v.length/2),lt=U+(J-U)*.02,mt=Z;if(!(Hi.some(Et=>Math.hypot(Et.x-lt,Et.z-mt)<Et.r*1.08+.3)||ds(2,lt,mt,.3)||ds(3,lt,mt,.3)||ye(2,x(lt),g(mt)))){$l.push([lt,mt,_]);for(let Et=2;Et<_;Et++)Mi[Et].push([lt,mt,.5]),Rn[Et].push([lt,mt,.16])}}}})),yield;let Vr=[];if(s){let o=[];e.levels.forEach((u,v)=>u.pins.forEach(T=>{if(T[0]!=="lift")return;let R=f(T[1]),j=d(T[2]),X=o.find(w=>!w.p.some(U=>U[0]===v)&&Math.hypot(w.x-R,w.z-j)<11);X||o.push(X={p:[],x:R,z:j}),X.p.push([v,R,j]),X.x=X.p.reduce((w,U)=>w+U[1],0)/X.p.length,X.z=X.p.reduce((w,U)=>w+U[2],0)/X.p.length}));let _=(u,v,T,R)=>{for(let j=0;j<R;j+=.5)for(let X=0;X<(j?16:1);X++){let w=v+Math.cos(X*.3927)*j,U=T+Math.sin(X*.3927)*j;if(u.every(Z=>Wi(Z,w,U,1.3)&&[-1,1].some(J=>Wi(Z,w,U+J*1.9,.5))))return[w,U]}return null};o.forEach((u,v)=>{let T=_(u.p.map(R=>R[0]),u.x,u.z,20);T||console.warn("lift "+v+" has no straight shaft");for(let[R,j,X]of u.p){let w=T||_([R],j,X,9);if(w){Vr.push({l:R,x:w[0],z:w[1],id:v}),Mi[R].push([w[0],w[1],1.7]);for(let U of[-1,1])Mi[R].push([w[0],w[1]+U*1.9,.75])}}})}yield;let ka=[];(s&&s.trees||[]).forEach((o,_)=>o.forEach(u=>{let v=f(u[0]),T=d(u[1]);if(!Wi(_,v,T,.5))return;let R=8+(u[0]*7+u[1])%5;for(let j of[R,10,8.5,7,5.6,4.4])for(let X of[1,.8,.62]){let w=u[2]*r*X,U=y[_]+j,Z=!0;for(let J=_+1;J<M&&Z&&!(y[J]>U+w);J++)Qe(J,x(v),g(T))?Z=!1:y[J]>U-w*.8&&(Z=fr(v,T,w*.95).every(lt=>!Qe(J,x(lt[0]),g(lt[1]))));if(Z&&!Hi.some(J=>y[Math.min(M-1,J.top+1)]+2>U-w*.8&&Math.hypot(J.x-v,J.z-T)<J.out+w*.9)&&!kt[_].some(J=>!J.pav&&U-w<y[_]+4&&Math.hypot(vi(x(v),J.bb[0],J.bb[2])-x(v),vi(g(T),J.bb[1],J.bb[3])-g(T))*r<w)){ka.push(Object.assign([v,y[_],T,w,_],{h:j})),Mi[_].push([v,T,.5]),Rn[_].push([v,T,.24]);return}}})),yield;let Sn=xs(4242),L=new Mr(1,1,1),ht=["#e9e6df","#dcd9d2","#e4ddd0","#d6dad8"].map(m),It=m("#33383b"),At=m("#c9c6bf"),Ut=i.col.map(o=>m(o).lerp(m("#fff"),.45));yield;let Fe=o=>j0(o).k||(/caf|coffee|kopi|tea|chagee|mixue|restor|kitchen|food|noodle|chicken|burger|pizza|bak|sushi|grill|bbq|nasi|mee|cuisine|dapur|zuby|rasa|botanist|thai|korean|cream|dessert|bistro|hot|brew|eat|luckin|barba|steak|western|juice|bubble/i.test(o)?"food":/salon|hair|barber|nail|beaut|spa|lash|cut|wellness|physio|massage/i.test(o)?"care":/mart|grocer|shop|pharm|watson|news|store|book|eco|optic|phone|talk|vape|mobile|gadget|fashion|cloth|pet/i.test(o)?"shop":/kinder|academy|school|music|learn|tuition|studio|art/i.test(o)?"class":/gym|fit|martial|pilates|yoga|dance/i.test(o)?"gym":"desk");yield;let sn=[[/After 7/i,{fl:["wood","#7a5a40"],wall:["sofa"],mid:["food","high","sofa2"],till:"bar",back:"bottles"}],[/Pastribella/i,{fl:["ftile","#d9d6d0"],wall:["sofa","bread"],mid:["round","food"],till:"cakes",back:"brew"}],[/Celsius|Duer/i,{wall:["sofa"],mid:["food","round","food"],till:"cakes",back:"brew"}],[/^Noir/i,{wall:["sofa"],mid:["food","food"],till:"bar",back:"bottles"}],[/Dokebi/i,{wall:["shelfy","sofa"],mid:["food","high","food"],till:"bar",back:"fryer"}],[/10 Pots/i,{wall:["sofa"],mid:["round","food","booth"],till:"salad",back:"drinks"}],[/10 Gram|10 Thai|Murni|Kaysha|Sukhothai|Glaze|Al Basha|Barba Bros|Kocha Lala|Tomyam|Thai Moment|Furu|Bings|Boat Noodle|Four Season|Ninety Six|Pekan Ipoh|Bunka Tei|Zuby|Kitchen Club|Savoir|Padang|Makdas|Sand Kitchen|Yunnam|Herbs/i,{wall:["sofa","shelfy"],mid:["food","food","round"],till:"bar",back:"shelfy"}],[/BookXcess/,{fl:["raw","#b9b6ae"],wall:["books"],mid:["books2","books2","table"],rows:3.4,till:"till",bays:1,tone:["#ffffff","#c2423a"]}],[/Village Grocer/,{fl:["ftile","#e9e6dd"],wall:["fridge","fridge","produce"],mid:["aisle"],rows:2.9,till:"belt",door:"produce",tone:["#2f6b3c","#ffffff"]}],[/Bakez Grocer|MyNews|Emart|Kedai Mari/i,{fl:["ftile","#eceae4"],wall:["fridge","rack"],mid:["aisle"],rows:2.5,till:"till",back:"drinks"}],[/Eco Shop|DIY/i,{fl:["ftile","#ecebe6"],wall:["aisle1","aisle1","aisle1","cold"],mid:["aisle"],rows:2.6,till:"belt"}],[/Watsons|iTherbs|Jin Gwan|Botanist Services|Kurechii/i,{fl:["ftile","#f3f3f1"],wall:["cosmetic"],mid:["aisle"],rows:2.6,till:"till",back:"cosmetic"}],[/Food Court/i,{fl:["ftile","#d9d2c2"],wall:["stall"],mid:["long"],rows:2.9}],[/Burger King|Fuel Shack|Wallace|Dokebi|Ayam Gepuk|Zans Pizza|Hot & Roll|Geprek/i,{fl:["ftile","#cfc6b8"],wall:["booth"],mid:["food","booth"],till:"bar",back:"fryer"}],[/Mixue|Chagee|Auntea|Cha Tra Mue|Wow Tea|Kocha|HWC|Luckin|Celsius|Coffee|Kopi|Maybematcha|Matcha|Tinklewave/i,{fl:["wood","#c9a27a"],wall:["sofa","shelfy"],mid:["round","food","round"],till:"bar",back:"brew"}],[/Pastribella|Baker|Toast|Dessert|Dotty/i,{fl:["wood","#d8bd97"],wall:["sofa","bread"],mid:["round","food"],till:"cakes",back:"brew"}],[/Bored/i,{fl:["wood","#a9825c"],wall:["games"],mid:["play"],till:"till"}],[/Shisha/i,{fl:["wood","#6f4f3a"],wall:["sofa"],mid:["pipe"],till:"till"}],[/Esport|Virtual Space/i,{fl:["raw","#3a3f48"],wall:["pc"],mid:["pc"],rows:2.5,till:"till",back:"drinks"}],[/Focus Point|Optique|Optometry/i,{fl:["wood","#dcc7a4"],wall:["specs"],mid:["case","mirror"],till:"case"}],[/UR By Switch|iTools|Digital Pylot/i,{fl:["wood","#e0d2b8"],wall:["gadget"],mid:["phones"],till:"till"}],[/Vape/i,{fl:["raw","#6d7276"],wall:["cosmetic"],mid:["case"],till:"case"}],[/Anytime|Glam Fit|Kinofit|Terus Tumboh|Stealzone/i,{fl:["raw","#4b5055"],wall:["dumb","tread","mirrorw"],mid:["tread","bench","press"],till:"till"}],[/Pilates|Yoga|Barre/i,{fl:["wood","#d9b98c"],wall:["mirrorw"],mid:["mat"],rows:2.2,till:"till"}],[/Gymnastic/i,{fl:["raw","#3f6fa8"],wall:["crash"],mid:["beamg","crash","vault"]}],[/Fight|Hammerfist|Taekwondo|Self Defense|SheFights/i,{fl:["raw","#b13a34"],wall:["bag","mirrorw"],mid:["bag","mat"]}],[/Clean Pro/i,{fl:["ftile","#dfe9ee"],wall:["washer"],mid:["fold"]}],[/Dental|Pergigian/i,{fl:["ftile","#eef2f2"],wall:["wait","cabinet"],mid:["dent"],till:"till",back:"cabinet"}],[/Haemodialysis/i,{fl:["ftile","#e6eeee"],wall:["dialysis"],mid:["dialysis"],rows:2.6,till:"till"}],[/Clinic|Klinik|Medical|Healthcare|Avisena|Medlife|Laser/i,{fl:["ftile","#e9eff0"],wall:["wait","cabinet"],mid:["bed"],till:"till",back:"cabinet"}],[/Veterinary/i,{fl:["ftile","#e3ebe4"],wall:["cage","wait"],mid:["bed"],till:"till",back:"cabinet"}],[/Hair|Barba Bros|Cut|Barber|Salon|MPW Sanam/i,{fl:["wood","#cdb08a"],wall:["care"],mid:["wash","care"],till:"till"}],[/Beaut|Lash|Spa|Urut|Alchemy|Yang Li|Zen Den/i,{fl:["wood","#dcc3a2"],wall:["cosmetic","sofa"],mid:["bed"],till:"till"}],[/Pre School|Preschool|Child|QDees|QKids|Kidz|Kids|Garten|Kiddo|Little Master|Dino|Green Shoots|Discovery/i,{fl:["wood","#e2c79c"],wall:["cubby","board"],mid:["tiny","rug"]}],[/Music/i,{fl:["wood","#b98f62"],wall:["guitar"],mid:["piano","drum"],till:"till"}],[/Film|Picture|Shutter|Lawa|Next Studio|Bolt Studio|Fusion Studio/i,{fl:["raw","#b9bcbd"],wall:["cabinet"],mid:["shoot","desk"]}],[/Academy|Eduwis|English|Learning|Baihaqi|Studylab|Ebright|La Bright|Art\b|Training|Go Learn|Acumen/i,{fl:["ftile","#dfe6e6"],wall:["board","cabinet"],mid:["class"],rows:2}],[/Fashion|Emporium|Ilham|Luxury|Farahs|Gisomo|Antibodi|Pyjamas|Tackle Classic|2 Monsters|Ahorro|Embun|Sabrina|Glass Galore|AJ Wonderland/i,{fl:["wood","#dac6a6"],wall:["rail"],mid:["rail","dummy"],till:"till"}],[/Curtain/i,{fl:["wood","#cbb08a"],wall:["drape"],mid:["fold"],till:"till"}],[/Kuma Journals|Print Here|Candle|Balloon|OWL Baby|Lume|Bits and Blob/i,{fl:["wood","#e0cdae"],wall:["gifts"],mid:["gifttable"],till:"till"}],[/Money Changer/i,{till:"rates"}],[/Glassbox|Lounge|Tamarind Suites|Avenue/i,{fl:["wood","#b99a77"],wall:["sofa"],mid:["round","sofa2"]}]],Ue={food:{wall:["sofa","shelfy"],mid:["food","food","booth"],till:"till",back:"shelfy"},shop:{wall:["rack"],mid:["shop"]},care:{wall:["care"],mid:["care"]},gym:{wall:["mirrorw"],mid:["gym"]},class:{wall:["board","low"],mid:["class"]},desk:{wall:["cabinet","low"],mid:["pod","desk","desk","meet"],back:"cabinet"}},We=(o,_)=>(sn.find(u=>u[0].test(o))||[0,Ue[_]])[1],fn={till:[1.15,.32],bar:[1.5,.36],cakes:[1.5,.4],belt:[1.4,.5],case:[.95,.34],rates:[.8,.3],books2:[1.15,.36],aisle:[1.2,.42],table:[.9,.5],long:[1.3,.85],booth:[.7,.95],round:[.75,.75],play:[1,1],pipe:[.95,.95],pc:[.75,.75],phones:[1.1,.45],mirror:[.4,.3],tread:[.45,.95],bench:[.7,.8],press:[.95,.75],mat:[.35,.95],crash:[1,.6],beamg:[1.6,.3],vault:[.6,.8],bag:[.35,.35],fold:[.95,.45],dent:[.75,1],dialysis:[.75,.85],bed:[.45,1],wash:[.45,.75],tiny:[.75,.75],rug:[1,.9],piano:[.8,.7],drum:[.8,.7],shoot:[1.2,1.2],class:[.6,.75],rail:[.8,.32],dummy:[.35,.35],gifttable:[.8,.5],sofa2:[1,1],pod:[1.3,1.25],meet:[1.2,1],produce:[1,.4],food:[1.2,.46],high:[1.05,.4],salad:[1.5,.5],shop:[1,.38],care:[1,.5],gym:[.95,.65],desk:[.7,.8]},An={care:[.7,.24],tread:[.45,.95],pc:[.75,.75],stall:[1.1,.7],washer:[1,.36],fridge:[1.08,.36],cage:[1,.34],dialysis:[.75,.85],booth:[.7,.95],bag:[.35,.35],crash:[1,.3],guitar:[1,.2],mirrorw:[1,.1],board:[1,.1],drape:[1,.16],produce:[1,.4],rail:[.8,.32]};yield;let $n=["#f3efe6","#efeeea","#e9e2d2","#e2e6e2","#f1e8dc"].map(m),on=["#5f7a68","#a8553f","#38434c","#c79a55","#7d8f9c","#e4dccb","#8a6a50"].map(m),zn=m("#fff1cf"),Ui=["#cfe08a","#b4cf7a","#dbe69c","#9fbd68"].map(m),mi={food:[["wood","#c79a6d"],["brick","#d8b8a6"],["ftile","#d9d4c8"],["wood","#8f6a4a"]],shop:[["ftile","#f0efea"],["raw","#d9d7d0"]],care:[["wood","#d8bd97"],["ftile","#efe9e2"]],gym:[["raw","#5a6064"],["wood","#c9a06a"]],class:[["wood","#dcc09a"],["ftile","#dfe8ea"]],desk:[["raw","#a7acaf"],["wood","#b99a77"],["ftile","#e4e4e0"]]},fi=e.levels.map(()=>[]),Xi=e.levels.map(()=>[]);yield;let rn=o=>{let _=document.createElement("canvas");_.width=_.height=128;let u=_.getContext("2d");o(u,xs(91));let v=new Qi(_);return v.colorSpace=di,v.anisotropy=4,$t(new Di({map:v}))},as=rn((o,_)=>{o.fillStyle="#3a2c22",o.fillRect(0,0,128,128);for(let u=0;u<128;){let v=8+_()*11,T=96+_()*32,R=["#fff","#e9dcc8","#cfe0ea","#f0cfc6","#d6e6cf","#8d8d95","#f3e6b8","#c9b9dc"][_()*8|0];o.fillStyle=R,o.fillRect(u,128-T,v-1.2,T),o.fillStyle="#0004",o.fillRect(u+v*.3,128-T*.85,v*.3,T*.45),o.fillStyle="#0003",o.fillRect(u,128-T*.2,v-1.2,5),u+=v}}),si=rn((o,_)=>{o.fillStyle="#5a5a58",o.fillRect(0,0,128,128);for(let u=0;u<4;u++){let v=u*32,T=104+_()*22;o.fillStyle="#fff",o.fillRect(v+1,128-T,29,T),o.fillStyle=["#e8d9b8","#c9dcea","#f0d0c8","#d5e6cc"][u],o.fillRect(v+4,128-T*.72,23,T*.42),o.fillStyle="#0005",o.fillRect(v+7,128-T*.62,17,5),o.fillRect(v+7,128-T*.5,11,4)}}),Zs=new Ei({toneMapped:!1});Bt.dark=O(null),Bt.inst=$t(new Di),yield;let qi=[];if((s&&e.levels[4]?e.levels[4].flats.find(o=>o[0]===2):null)&&Hi.length){let o=[Hi.reduce((u,v)=>u+v.x,0)/Hi.length,Hi.reduce((u,v)=>u+v.z,0)/Hi.length],_=Hi.slice().sort((u,v)=>Math.atan2(u.z-o[1],u.x-o[0])-Math.atan2(v.z-o[1],v.x-o[0]));_.forEach((u,v)=>{let T=_[(v+1)%_.length];qi.push([u.x,u.z,T.x,T.z,1.1]);let R=Math.hypot(u.x-o[0],u.z-o[1])||1;qi.push([u.x,u.z,u.x+(u.x-o[0])/R*16,u.z+(u.z-o[1])/R*16,1])})}yield;let Os=(o,_,u)=>{let v=u[2]-u[0],T=u[3]-u[1],R=vi(((o-u[0])*v+(_-u[1])*T)/(v*v+T*T||1),0,1);return Math.hypot(o-u[0]-v*R,_-u[1]-T*R)},$s=(o,_,u)=>o===2&&(qi.some(v=>Os(_,u,v)<v[4]+.5)||Hi.some(v=>Math.hypot(v.x-_,v.z-u)<v.out+1.2)),Jn=[[262,542],[300,541],[336,532],[384,520],[428,520],[460,548],[520,556]].map(o=>[f(o[0]),d(o[1])]),Yi=(o,_,u)=>Jn.some((v,T)=>T&&Os(o,_,[...Jn[T-1],...v])<.7+u),os=s&&e.levels[2].flats.find(o=>o[0]===1);function wi(o,_){let u=o("stone"),v=m("#cfc8b8"),T=(U,Z)=>os&&Gi(os[1],x(U),g(Z));for(let U of qi){let Z=Math.hypot(U[2]-U[0],U[3]-U[1]),J=(U[2]-U[0])/Z,lt=(U[3]-U[1])/Z,mt=U[4];for(let Et=0;Et<Z;Et+=1){let ot=U[0]+J*(Et+.5),St=U[1]+lt*(Et+.5);if(!T(ot,St))continue;let _t=[[Et,-mt],[Et+1.02,-mt],[Et+1.02,mt],[Et,mt]].map(Gt=>[U[0]+J*Gt[0]-lt*Gt[1],U[1]+lt*Gt[0]+J*Gt[1]]);u.quad(..._t.map(Gt=>[Gt[0],_+.05,Gt[1]]),[0,1,0],v,_t)}}for(let U of Hi)u.flat(Array.from({length:48},(Z,J)=>J%2?U.z+Math.sin((J>>1)*Math.PI/12)*(U.out+1.1):U.x+Math.cos((J>>1)*Math.PI/12)*(U.out+1.1)),[],_+.05,!0,v);let R=new Ne,j=o("stone");for(let U=1;U<Jn.length;U++){let Z=Jn[U-1],J=Jn[U],lt=Math.hypot(J[0]-Z[0],J[1]-Z[1]),mt=[-(J[1]-Z[1])/lt,(J[0]-Z[0])/lt],Et=ot=>[[Z[0]-mt[0]*ot,Z[1]-mt[1]*ot],[J[0]-mt[0]*ot,J[1]-mt[1]*ot],[J[0]+mt[0]*ot,J[1]+mt[1]*ot],[Z[0]+mt[0]*ot,Z[1]+mt[1]*ot]];j.quad(...Et(.95).map(ot=>[ot[0],_+.03,ot[1]]),[0,1,0],m("#8f8a7c"),Et(.95)),R.quad(...Et(.62).map(ot=>[ot[0],_+.04,ot[1]]),[0,1,0],Je)}let X=new zr({color:"#2f544e",roughness:.08,metalness:.5,envMap:Nt,envMapIntensity:.8});X.onBeforeCompile=U=>{U.uniforms.wt=Kt,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wQ=(modelMatrix*vec4(transformed,1.)).xyz;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wQ;uniform float wt;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec2 p=wQ.xz;vec2 d=vec2(cos(p.x*5.1+p.y*2.3+wt*1.7)+.6*cos(p.x*11.-p.y*7.+wt*2.9),cos(p.y*6.3-p.x*1.9+wt*1.4)+.6*cos(p.y*12.+p.x*5.-wt*2.3))*.075;normal=normalize(normal+(viewMatrix*vec4(d.x,0.,d.y,0.)).xyz);}`)};let w=R.mesh(X,!1,!0);Te[2].add(w)}yield;for(let o=0;o<M;o++){let _=Te[o],u=y[o],v=new Ne,T=new Ne,R=new Ne,j=[new Ne,new Ne,new Ne,new Ne],X=new Ne,w={},U=[],Z=new Ne,J=new Ne,lt=new Ne,mt=new Ne,Et=new Ne,ot=new Ne,St=new Ne,_t=new Ne,Gt=[],xe=0,Dt=l=>w[l]||(w[l]=new Ne);for(let l of pe[o]){let[p,A]=Mn[l[2]]||Mn.walk,tt=b(l[0]),xt=l[1].map(b);Dt(p).flat(tt,xt,u-.02*pe[o].indexOf(l)*-1,!0,m(A)),v.flat(tt,xt,u-.28,!1,At);for(let ut of[tt,...xt])for(let Tt=0;Tt<ut.length;Tt+=2){let ft=(Tt+2)%ut.length,yt=Math.hypot(ut[ft]-ut[Tt],ut[ft+1]-ut[Tt+1])||1;v.quad([ut[Tt],u-.28,ut[Tt+1]],[ut[ft],u-.28,ut[ft+1]],[ut[ft],u,ut[ft+1]],[ut[Tt],u,ut[Tt+1]],[(ut[ft+1]-ut[Tt+1])/yt,0,(ut[Tt]-ut[ft])/yt],At)}}if(s&&(e.levels[o].flats||[]).forEach((l,p)=>{if(l[0]===2||l[0]===0||l[0]===3&&o>2)return;let[A,tt]=l[0]===1?Mn.grass:l[0]===3?Mn.park:Mn.walk;if(l[0]===1&&o!==2&&o!==4)return;let xt=b(l[1]);s.courts&&/Pickle/.test(l[2])||Dt(l[0]===1?"cover":A).flat(xt,[],u+(o>2?.045:.015)+p*.004,!0,m(l[0]===1?"#d3dcb4":tt))}),s&&o===2){wi(Dt,u);for(let[l,p,A]of $l)v.box(l,p,.2,.2,0,u,y[A]-.27,m("#23272a"))}if(s&&s.lanes){for(let[l,p,A]of s.lanes)if(l===o){let tt=b(A);for(let xt=2;xt<tt.length;xt+=2){let ut=tt[xt-2],Tt=tt[xt-1],ft=Math.hypot(tt[xt]-ut,tt[xt+1]-Tt),yt=(tt[xt]-ut)/ft,it=(tt[xt+1]-Tt)/ft;for(let Pt=0;Pt<ft;Pt+=1){let Ft=ut+yt*(Pt+.5),Zt=Tt+it*(Pt+.5),te=p/2;if([-te-.3,0,te+.3].some(Se=>ye(o,x(Ft-it*Se),g(Zt+yt*Se))||!Qe(o,x(Ft-it*Se),g(Zt+yt*Se))))continue;let Lt=(Se,Ye,le)=>{let Ee=ut+yt*Se,gn=Tt+it*Se;return[Ee-it*Ye,le,gn+yt*Ye]},re=(Se,Ye,le,Ee,gn,Kn,Ke)=>{let jt=[Lt(Ye,Ee,Kn),Lt(le,Ee,Kn),Lt(le,gn,Kn),Lt(Ye,gn,Kn)];Dt(Se).quad(...jt,[0,1,0],Ke,jt.map(at=>[at[0],at[2]]))};re("road",Pt,Math.min(ft,Pt+1.05),-te,te,u+.05,m("#8a8d90"));for(let Se of[-1,1])re("plain",Pt,Math.min(ft,Pt+1.05),Se*te-.06,Se*te+.06,u+.06,m("#e9d38a"));Pt%5<2&&re("plain",Pt,Pt+1,-.06,.06,u+.06,Je)}}}}if(s)for(let l of pe[o])for(let p of o>1?[l[0],...l[1]]:l[1])for(let A=0;A<p.length;A+=2){let tt=(A+2)%p.length,xt=f(p[A]),ut=d(p[A+1]),Tt=f(p[tt])-xt,ft=d(p[tt+1])-ut,yt=Math.hypot(Tt,ft);if(yt<.3)continue;let it=Math.max(1,Math.round(yt/2)),Pt=Math.atan2(ft,Tt),Ft=0,Zt=0;for(let te=0;te<it;te++){let Lt=te/it,re=(te+1)/it,Se=(Lt+re)/2,Ye=xt+Tt*Se,le=ut+ft*Se,Ee=[1,-1].map(ee=>[Ye+ft/yt*.45*ee,le-Tt/yt*.45*ee]),gn=Ee.map(ee=>Qe(o,x(ee[0]),g(ee[1])));if(Ee.some(ee=>ye(o,x(ee[0]),g(ee[1])))||gn[0]&&gn[1]||Si.some(ee=>(ee.f===o||ee.t===o)&&(Math.hypot(ee.lo[0]-Ye,ee.lo[1]-le)<2.2&&ee.f===o||Math.hypot(ee.hi[0]-Ye,ee.hi[1]-le)<2.2&&ee.t===o)))continue;let Kn=[xt+Tt*Lt,ut+ft*Lt],Ke=[xt+Tt*re,ut+ft*re],jt=[ft/yt,0,-Tt/yt],at=gn[0]?-1:1;if(v.box(Ye,le,yt/it+.02,.16,Pt,u-.02,u+.2,At),Z.quad([Kn[0],u+.22,Kn[1]],[Ke[0],u+.22,Ke[1]],[Ke[0],u+1.08,Ke[1]],[Kn[0],u+1.08,Kn[1]],jt,Je),v.box(Ye,le,yt/it+.02,.06,Pt,u+1.08,u+1.14,It),v.box(Kn[0],Kn[1],.06,.06,Pt,u+.2,u+1.1,It),pn[o].push([Kn[0],Kn[1],Ke[0],Ke[1]]),Le&&o>3&&Gi(Le,x(Ye),g(le))&&xe++%4===1){let ee=.07*at,en=(xe>>2)%2?.5:0,Ve=(Ke[0]-Kn[0])*.3,Re=(Ke[1]-Kn[1])*.3,Qt=at<0?-1:1;_t.quad([Ye+jt[0]*ee+Ve*Qt,u+.45,le+jt[2]*ee+Re*Qt],[Ye+jt[0]*ee-Ve*Qt,u+.45,le+jt[2]*ee-Re*Qt],[Ye+jt[0]*ee-Ve*Qt,u+1.05,le+jt[2]*ee-Re*Qt],[Ye+jt[0]*ee+Ve*Qt,u+1.05,le+jt[2]*ee+Re*Qt],jt,Je,[[en,0],[en+.5,0],[en+.5,1],[en,1]])}if(o>2){Zt=Zt*.7+Sn()*.45;let ee=o===6?2.2:2.7;if(Zt>.42&&!ds(o-1,Ye,le,.4)&&!ds(o,Ye,le,.4)&&![1.3,.7].some(en=>ye(o-1,x(Ye+jt[0]*at*en),g(le+jt[2]*at*en)))){let en=Math.min(ee,.7+Zt*2.3),Ve=.13*at,Re=Sn()*4,Qt=Ui[Sn()*4|0];J.quad([Kn[0]+jt[0]*Ve,u+.3-en,Kn[1]+jt[2]*Ve],[Ke[0]+jt[0]*Ve,u+.3-en,Ke[1]+jt[2]*Ve],[Ke[0]+jt[0]*Ve,u+.3,Ke[1]+jt[2]*Ve],[Kn[0]+jt[0]*Ve,u+.3,Kn[1]+jt[2]*Ve],jt,Qt,[[Re,.02],[Re+.9,.02],[Re+.9,1],[Re,1]])}}let ne=Ye-jt[0]*at*.62,He=le-jt[2]*at*.62;if(Ft++%4===1){let ee=ge(o,x(Ye),g(le))||ge(o,x(ne),g(He));if(ee&&Wi(o,Ye-jt[0]*at*.45,le-jt[2]*at*.45,.25)){let en=Ye-jt[0]*at*.45,Ve=le-jt[2]*at*.45;v.box(en,Ve,.5,.5,Pt,u,ee-.28,m("#dbd9d3")),Mi[o].push([en,Ve,.5]),Rn[o].push([en,Ve,.34])}}else if(o>1&&Sn()<.2&&Wi(o,Ye-jt[0]*at*1.7,le-jt[2]*at*1.7,.55)&&Wi(o,ne,He,.34)&&Wi(o,ne+Tt/yt*.7,He+ft/yt*.7,.3)&&Wi(o,ne-Tt/yt*.7,He-ft/yt*.7,.3)){v.box(ne,He,1.5,.5,Pt,u,u+.52,m("#c4c3be"));for(let ee of[-.45,0,.45])Gt.push([ne+Tt/yt*ee,u+.72+Sn()*.1,He+ft/yt*ee,.42+Sn()*.16]);Mi[o].push([ne,He,.9]);for(let ee of[-.45,.45])Rn[o].push([ne+Tt/yt*ee,He+ft/yt*ee,.34])}}}yield;for(let l of kt[o]){if(yield .08+.55*(o+l.i/kt[o].length)/M,l.pav)continue;let p=l.lk,A=b(l.p),tt=A.length/2,xt=ge(o,l.x,l.y),ut=s&&!xt?[...s.roofs.map(at=>[[at[0][0],at[0][1],at[0][2],at[0][3],at[0][6],at[0][7],at[0][4],at[0][5]].flat(),at[1]]),...s.caps.filter(at=>at[0]).map(at=>[at[0],at[1]])].find(at=>Gi(at[0].length===4?at[0].flat():at[0],l.x,l.y)):null,Tt=l.kiosk?2.9:(xt?xt-u:ut&&ut[1]>u?ut[1]-u:3.7)-.3,ft=ht[l.i%4],yt=Fe(l.r[0]||""),it=pt(l.r[0]||l.r[7]||"x"),Pt=!l.r[0],Ft=Pt?m("#b9b7b1"):p.w?m(p.w[0]):$n[it%$n.length],Zt=Pt?Ft:p.w?m(p.w[1]):on[(it>>>3)%on.length],te=p.band?m(p.band):p.s?m(p.s):It,Lt=[],re=[];for(let at=0;at<tt;at++){let ne=at*2,He=(at+1)%tt*2,ee=A[He]-A[ne],en=A[He+1]-A[ne+1],Ve=Math.hypot(ee,en)||1;Lt.push([en/Ve,-ee/Ve]),re.push(Ve)}let Se=[];for(let at=0;at<tt;at++){let ne=Lt[(at+tt-1)%tt],He=Lt[at],ee=Math.max(.35,1+ne[0]*He[0]+ne[1]*He[1]);Se.push(A[at*2]-(ne[0]+He[0])/ee*.09,A[at*2+1]-(ne[1]+He[1])/ee*.09)}let Ye=re.map((at,ne)=>{if(at<1.3)return 0;let He=ne*2,ee=(ne+1)%tt*2,en=0,Ve=0;for(let Re of[.2,.5,.8]){let Qt=x(A[He]+(A[ee]-A[He])*Re+Lt[ne][0]*.7),ii=g(A[He+1]+(A[ee+1]-A[He+1])*Re+Lt[ne][1]*.7);ye(o,Qt,ii)||(en++,(o===0||Qe(o,Qt,ii))&&Ve++)}return en<2?0:Ve>1?2:1}),le=-1;{let at=Math.max(0,...re.filter((He,ee)=>Ye[ee]===2)),ne=He=>Math.hypot((A[He*2]+A[(He+1)%tt*2])/2-Zl[0],(A[He*2+1]+A[(He+1)%tt*2+1])/2-Zl[1]);Ye.forEach((He,ee)=>{He===2&&re[ee]>=Math.min(4,at*.6)&&(le<0||ne(ee)<ne(le))&&(le=ee)})}l.door=le,l.h=Tt;{let at=We(l.r[0]||"",yt),[ne,He]=Pt?["raw","#aeaca6"]:p.fl||at.fl||mi[yt][it%mi[yt].length];Dt(ne).flat(Se,[],u+.05,!0,m(He))}(!xt||l.kiosk)&&X.flat(A,[],u+Tt+.28,!0,l.kiosk?It:m("#c4c3bd")),X.flat(A,[],u+Tt,!1,p.c?m(p.c):ht[0]);for(let at=0;at<tt;at++){let ne=at*2,He=(at+1)%tt*2,ee=[A[ne],A[ne+1]],en=[A[He],A[He+1]],Ve=[Se[ne],Se[ne+1]],Re=[Se[He],Se[He+1]],Qt=[Lt[at][0],0,Lt[at][1]],ii=[-Qt[0],0,-Qt[2]],En=re[at],Ti=Ye[at],kn=(Ce,De,ze)=>[Ce[0]+(De[0]-Ce[0])*ze,Ce[1]+(De[1]-Ce[1])*ze],Oi=(Ce,De,ze,we,wn,cn,li)=>{let Xn=kn(ee,en,Ce),On=kn(ee,en,De),ai=kn(Ve,Re,Ce),rs=kn(Ve,Re,De);li&&v.quad([Xn[0],ze,Xn[1]],[On[0],ze,On[1]],[On[0],we,On[1]],[Xn[0],we,Xn[1]],Qt,wn),lt.quad([ai[0],ze,ai[1]],[rs[0],ze,rs[1]],[rs[0],we,rs[1]],[ai[0],we,ai[1]],ii,cn),v.quad([Xn[0],we,Xn[1]],[On[0],we,On[1]],[rs[0],we,rs[1]],[ai[0],we,ai[1]],[0,1,0],wn,[Xn,On,rs,ai])},xi=(Ce,De)=>{let ze=kn(ee,en,Ce),we=kn(ee,en,De);pn[o].push([ze[0],ze[1],we[0],we[1]])};if(!Ti){Oi(0,1,u,u+Tt,ft,at%2?Ft:Zt,!1),xi(0,1);continue}let Gn=u+(Ti===2?Math.min(2.7,Tt*.8):Tt-.55),Pi=u+(Ti===2?.12:.95),ri=Math.min(.12,.3/En),je=p.open&&En>4?p.open/2:Math.min(.3,.75/En),Ze=at===le?[.5-je,.5+je]:null,ue=Ti===2&&l.r[0]&&o>1&&u+Tt-Gn>2.3,an=at===le&&p.side?p.side.map(m):[ft,ft];Oi(0,ri,u,Gn,an[0],Ft,!0),Oi(1-ri,1,u,Gn,an[1],Ft,!0);let he=Math.min(u+Tt,Gn+1.05);Oi(0,1,Gn,he,Ti===2&&l.r[0]?te:ft,Ft,!0);let Dn=Math.atan2(en[1]-ee[1],en[0]-ee[0]);if(ue){let Ce=u+Tt-.12,De=kn(ee,en,ri),ze=kn(ee,en,1-ri);Oi(0,ri,he,u+Tt+(xt?0:.28),ft,Ft,!0),Oi(1-ri,1,he,u+Tt+(xt?0:.28),ft,Ft,!0),Oi(ri,1-ri,Ce,u+Tt+(xt?0:.28),ft,Ft,!0),T.quad([De[0],he,De[1]],[ze[0],he,ze[1]],[ze[0],Ce,ze[1]],[De[0],Ce,De[1]],Qt,Je);let we=Math.max(1,Math.round((1-2*ri)*En/1.3));for(let cn=0;cn<=we;cn++){let li=kn(De,ze,cn/we);v.box(li[0],li[1],.05,.09,Dn,he,Ce,It)}let wn=kn(ee,en,.5);if(v.box(wn[0],wn[1],En*(1-2*ri),.08,Dn,(he+Ce)/2-.03,(he+Ce)/2+.03,It),at===le&&un.has("~"+l.r[0])){let cn=Math.min(En*.7,(Ce-he)*.8*5.33),li=cn/5.33,Xn=(en[0]-ee[0])/En*cn/2,On=(en[1]-ee[1])/En*cn/2,ai=(he+Ce)/2-li/2;ot.quad([wn[0]+Xn+Qt[0]*.1,ai,wn[1]+On+Qt[2]*.1],[wn[0]-Xn+Qt[0]*.1,ai,wn[1]-On+Qt[2]*.1],[wn[0]-Xn+Qt[0]*.1,ai+li,wn[1]-On+Qt[2]*.1],[wn[0]+Xn+Qt[0]*.1,ai+li,wn[1]+On+Qt[2]*.1],Qt,Je,Yt("~"+l.r[0]))}else if(yt==="food"&&!p.lit&&it%3&&at===le)for(let cn=0;cn<we;cn++){if((cn+it)%3===0)continue;let li=kn(De,ze,(cn+.06)/we),Xn=kn(De,ze,(cn+.94)/we),On=Math.min(Ce-he-.1,2.3);St.quad([Xn[0]+Qt[0]*.055,he+.05,Xn[1]+Qt[2]*.055],[li[0]+Qt[0]*.055,he+.05,li[1]+Qt[2]*.055],[li[0]+Qt[0]*.055,he+.05+On,li[1]+Qt[2]*.055],[Xn[0]+Qt[0]*.055,he+.05+On,Xn[1]+Qt[2]*.055],Qt,Je,Vt(it+cn*3))}}else u+Tt+(xt?0:.28)>he&&Oi(0,1,he,u+Tt+(xt?0:.28),ft,Ft,!0);if(Ti===2&&l.r[0]&&p.rib)for(let Ce=.12;Ce<En;Ce+=.24){let De=kn(ee,en,Ce/En);v.box(De[0]+Qt[0]*.02,De[1]+Qt[2]*.02,.1,.06,Dn,Gn+.02,he-.02,te)}if(Ti===2&&p.u){let Ce=kn(ee,en,.5);v.box(Ce[0]+Qt[0]*.04,Ce[1]+Qt[2]*.04,En*.98,.1,Dn,Gn-.06,Gn+.06,m(p.u))}let nn=(Ce,De)=>{Oi(Ce,De,u,Pi,Ti===2?It:ft,Ft,!0);let ze=kn(ee,en,Ce),we=kn(ee,en,De);T.quad([ze[0],Pi,ze[1]],[we[0],Pi,we[1]],[we[0],Gn,we[1]],[ze[0],Gn,ze[1]],Qt,Je);let wn=Math.max(1,Math.round((De-Ce)*En/1.6));for(let cn=0;cn<=wn;cn++){let li=kn(ze,we,cn/wn);v.box(li[0],li[1],.06,.1,Math.atan2(en[1]-ee[1],en[0]-ee[0]),Pi,Gn,It)}xi(Ce,De)};if(Ze?(nn(ri,Ze[0]),nn(Ze[1],1-ri),xi(0,ri),xi(1-ri,1)):(nn(ri,1-ri),xi(0,1)),l.r[0]&&Ti===2&&(at===le||En>3.5)){let Ce=p.big||Math.max(.4,Math.min(.85,u+Tt-Gn-.08)),De=Math.min(En*.92,Ce*5.3),ze=De/5.3,we=kn(ee,en,.5),wn=(en[0]-ee[0])/En*De/2,cn=(en[1]-ee[1])/En*De/2,li=Qt[0]*(p.big?.5:.08),Xn=Qt[2]*(p.big?.5:.08),On=p.big?u+1.95:Math.min(Gn+.1,u+Tt-ze),ai=un.has(l.r[0]);if((ai?ot:R).quad([we[0]+wn+li,On,we[1]+cn+Xn],[we[0]-wn+li,On,we[1]-cn+Xn],[we[0]-wn+li,On+ze,we[1]-cn+Xn],[we[0]+wn+li,On+ze,we[1]+cn+Xn],Qt,Je,ai?Yt(l.r[0]):Ae(ve.get(l.r[0]))),(!ai||p.s&&p.band)&&v.box(we[0]+Qt[0]*.035,we[1]+Qt[2]*.035,De+.08,.07,Math.atan2(en[1]-ee[1],en[0]-ee[0]),On-.04,On+ze+.04,ai?m(p.s):It),ai&&at===le&&En>4&&o>1&&it%2){let er=kn(ee,en,1-.28/En),Pr=er[0]+Qt[0]*.62,Wo=er[1]+Qt[2]*.62,Gd=Math.atan2(Qt[2],Qt[0]),Gs=[-Qt[2],0,Qt[0]];v.box(Pr,Wo,1,.09,Gd,u+2.26,u+2.5,m(p.s||p.band)),v.box(er[0]+Qt[0]*.3,er[1]+Qt[2]*.3,.6,.03,Gd,u+2.5,u+2.54,It);for(let nr of[-1,1])ot.quad([Pr-Qt[0]*.49+Gs[0]*.05*nr,u+2.29,Wo-Qt[2]*.49+Gs[2]*.05*nr],[Pr+Qt[0]*.49+Gs[0]*.05*nr,u+2.29,Wo+Qt[2]*.49+Gs[2]*.05*nr],[Pr+Qt[0]*.49+Gs[0]*.05*nr,u+2.475,Wo+Qt[2]*.49+Gs[2]*.05*nr],[Pr-Qt[0]*.49+Gs[0]*.05*nr,u+2.475,Wo-Qt[2]*.49+Gs[2]*.05*nr],[Gs[0]*nr,0,Gs[2]*nr],Je,nr>0==Gs[0]*Qt[2]-Gs[2]*Qt[0]>0?(ac=>[ac[1],ac[0],ac[3],ac[2]])(Yt(l.r[0])):Yt(l.r[0]))}Et.box(we[0]+Qt[0]*.2,we[1]+Qt[2]*.2,De*.9,.05,Math.atan2(en[1]-ee[1],en[0]-ee[0]),On+ze+.06,On+ze+.1,zn)}}let Ee=(l.bb[2]-l.bb[0])*r,gn=(l.bb[3]-l.bb[1])*r,Kn=Se.map((at,ne)=>ne%2?g(at):x(at)),Ke=(at,ne,He,ee,en)=>{let Ve=Math.cos(He),Re=Math.sin(He);return[[-1,-1],[1,-1],[1,1],[-1,1],[0,1],[0,-1],[1,0],[-1,0]].every(Qt=>Gi(Kn,x(at+Qt[0]*ee*Ve-Qt[1]*en*Re),g(ne+Qt[0]*ee*Re+Qt[1]*en*Ve)))},jt=We(l.r[0]||"",yt);if(l.r[0]){let at=le>=0?[(A[le*2]+A[(le+1)%tt*2])/2,(A[le*2+1]+A[(le+1)%tt*2+1])/2,Lt[le][0],Lt[le][1]]:[f(l.x),d(l.y),0,1],ne=Math.atan2(at[2],-at[3]),He=[[at[0],at[1],1.5],[at[0]-at[2]*1.5,at[1]-at[3]*1.5,.9]],ee=[],en=Rn[o].length,Ve=(je,Ze,ue,an,he,Dn,nn,Ce)=>{let De=Math.hypot(he,Dn);if(!Ke(Ze,ue,an,he+.12,Dn+.12)||ds(o,Ze,ue,Math.max(he,Dn)))return!1;if(Ce){let cn=Math.cos(an),li=Math.sin(an);for(let Xn of He){let On=Xn[0]-Ze,ai=Xn[1]-ue,rs=Math.max(0,Math.abs(On*cn+ai*li)-he),er=Math.max(0,Math.abs(-On*li+ai*cn)-Dn);if(Math.hypot(rs,er)<Xn[2]+.55)return!1}ee.push([Ze,ue,De])}else{if(He.some(cn=>Math.hypot(cn[0]-Ze,cn[1]-ue)<cn[2]+De*.92)||ee.some(cn=>Math.hypot(cn[0]-Ze,cn[1]-ue)<cn[2]+De*.92))return!1;He.push([Ze,ue,De])}U.push([je,Ze,u+.05,ue,an,nn??Sn(),l.i]);let ze=Math.cos(an),we=Math.sin(an),wn=Math.max(1,Math.round(he/Dn));for(let cn=0;cn<wn;cn++){let li=wn===1?0:-he+Dn+(he-Dn)*2*cn/(wn-1);Rn[o].push([Ze+li*ze,ue+li*we,Math.min(Dn,he)*.95])}return!0},Re=.3,Qt=Math.ceil(Ee/Re),ii=Math.ceil(gn/Re),En=f(l.bb[0]),Ti=d(l.bb[1]),kn=null,Oi=-1,xi=()=>{if(!kn){kn=new Uint8Array(Qt*ii);let nn=9;for(let Ce=0;Ce<Qt*ii;Ce++){let De=En+(Ce%Qt+.5)*Re,ze=Ti+((Ce/Qt|0)+.5)*Re;if(!Ke(De,ze,0,.24,.24))continue;kn[Ce]=1;let we=Math.hypot(De-at[0]+at[2]*.6,ze-at[1]+at[3]*.6);we<nn&&(nn=we,Oi=Ce)}}if(Oi<0)return!0;let je=kn.slice();for(let nn=en;nn<Rn[o].length;nn++){let[Ce,De,ze]=Rn[o][nn],we=ze+.34;for(let wn=Math.max(0,Math.floor((Ce-we-En)/Re));wn<=Math.min(Qt-1,(Ce+we-En)/Re);wn++)for(let cn=Math.max(0,Math.floor((De-we-Ti)/Re));cn<=Math.min(ii-1,(De+we-Ti)/Re);cn++)Math.hypot(En+(wn+.5)*Re-Ce,Ti+(cn+.5)*Re-De)<we&&(je[cn*Qt+wn]=0)}if(!je[Oi])return!1;let Ze=0;for(let nn=0;nn<je.length;nn++)Ze+=je[nn];let ue=xi.st&&xi.st.length>=je.length?xi.st:xi.st=new Int32Array(je.length),an=nn=>{je[nn]=0,Dn++,ue[he++]=nn},he=0,Dn=0;for(an(Oi);he;){let nn=ue[--he],Ce=nn%Qt;Ce&&je[nn-1]&&an(nn-1),Ce<Qt-1&&je[nn+1]&&an(nn+1),nn>=Qt&&je[nn-Qt]&&an(nn-Qt),nn+Qt<je.length&&je[nn+Qt]&&an(nn+Qt)}return Dn>Ze*.93},Gn=(...je)=>{let Ze=[U.length,Rn[o].length,He.length,ee.length];return Ve(...je)?le>=0&&Ee*gn<320&&!xi()?(U.length=Ze[0],Rn[o].length=Ze[1],He.length=Ze[2],ee.length=Ze[3],!1):!0:!1},Pi=jt.till||"till",ri=je=>{if(jt.mid&&!jt.till&&!jt.back&&sn.some(ue=>ue[1]===jt))return!0;let Ze=jt.back||"rack";return Gn(Ze,at[0]-at[2]*je,at[1]-at[3]*je,ne+Math.PI,1.15,Ze==="fridge"?.36:.2)?(Gn(Pi,at[0]-at[2]*(je-1.42),at[1]-at[3]*(je-1.42),ne,...fn[Pi]),!0):!1};if(l.kiosk)Gn(Pi==="rates"?"rates":"till",f(l.x),d(l.y),ne,.8,.3);else{let je=0;for(;je<24&&Gi(Kn,x(at[0]-at[2]*(je+.5)),g(at[1]-at[3]*(je+.5)));)je+=.25;for(let ue of[je-.45]){if(!(ue>je-1&&Ye.some((an,he)=>an&&Math.abs((at[0]-at[2]*je-A[he*2])*Lt[he][0]+(at[1]-at[3]*je-A[he*2+1])*Lt[he][1])<.5))&&ri(ue))break;{let an=!1;for(let he of[.75,.6,.45])an||(an=Gn(Pi,at[0]-at[2]*je*he,at[1]-at[3]*je*he,ne,...fn[Pi]));for(let he of[.85,.7,.5,.3])for(let Dn of[0,-1.4,1.4,-2.4,2.4])for(let nn of[Pi,"till"])for(let Ce of[ne,ne+Math.PI/2,ne-Math.PI/2])an||(an=Gn(nn,at[0]-at[2]*je*he-at[3]*Dn,at[1]-at[3]*je*he+at[2]*Dn,Ce,...fn[nn]))}}let Ze=Ee*gn>260;if(Ze&&jt.rows)for(let ue of[-6,-3.2,3.2,6,8.8])Gn(Pi,at[0]-at[2]*3.6-at[3]*ue,at[1]-at[3]*3.6+at[2]*ue,ne+(Pi==="belt"?Math.PI/2:0),...fn[Pi]);if(jt.door)for(let ue of[-2.7,2.7])for(let an of[2.4,3.7])Gn(jt.door,at[0]-at[2]*an-at[3]*ue,at[1]-at[3]*an+at[2]*ue,ne+Math.PI,1,.4);for(let ue=0;ue<tt;ue++)if(!Ye[ue])for(let an=1.2;an<re[ue]-1.1;an+=2.3){if(Sn()<(yt==="desk"&&jt===Ue.desk?.3:.06))continue;let he=jt.wall[(an/2.3+ue+it|0)%jt.wall.length],[Dn,nn]=An[he]||[1,.24],Ce=ue*2,De=(ue+1)%tt*2,ze=an/re[ue],we=A[Ce]+(A[De]-A[Ce])*ze-Lt[ue][0]*(nn+.24),wn=A[Ce+1]+(A[De+1]-A[Ce+1])*ze-Lt[ue][1]*(nn+.24),cn=Math.atan2(-Lt[ue][1],-Lt[ue][0])-Math.PI/2;Gn(he,we,wn,cn,Dn,nn)}if(jt.rows){let ue=Math.cos(ne),an=Math.sin(ne),he=Math.hypot(Ee,gn)/2,Dn=(f(l.bb[0])+f(l.bb[2]))/2,nn=(d(l.bb[1])+d(l.bb[3]))/2,Ce=Ze?3:2,De=0;for(let ze=-Math.ceil(he/jt.rows)*jt.rows,we=0;ze<he;ze+=jt.rows,we++){let wn=jt.mid[we%jt.mid.length],[cn,li]=fn[wn],Xn=cn*2+(wn==="aisle"||wn==="books2"?.04:.75);for(let On=-he,ai=0;On<he;On+=Xn,ai++){if(ai%(Ce+1)===Ce&&Xn<cn*2+.5){if(On-=Xn-1.7,jt.bays){let rs=Dn+(On+.9)*ue-ze*an,er=nn+(On+.9)*an+ze*ue;we%3===1&&Ke(rs,er,ne,.5,.5)&&He.every(Pr=>Math.hypot(Pr[0]-rs,Pr[1]-er)>Pr[2]+.9)&&(U.push(["pillar",rs,u+.05,er,ne,Sn(),l.i,Tt]),Rn[o].push([rs,er,.4]))}continue}De<420&&Gn(wn,Dn+On*ue-ze*an,nn+On*an+ze*ue,ne,cn,li,null,1)&&De++}if(jt.bays&&we%2)for(let On=-he;On<he;On+=2.6){let ai=Dn+On*ue-(ze+jt.rows/2)*an,rs=nn+On*an+(ze+jt.rows/2)*ue;Ke(ai,rs,ne,1.3,.1)&&U.push(["bay",ai,u+.05,rs,ne,Sn(),l.i])}}}else for(let ue=0,an=0,he=Math.min(Ze?44:16,Ee*gn/7);ue<he*9&&an<he;ue++){let Dn=jt.mid[an%jt.mid.length],nn=fn[Dn],Ce=f(l.bb[0])+Sn()*Ee,De=d(l.bb[1])+Sn()*gn;Gn(Dn,Ce,De,ne+(yt==="food"&&Sn()<.5?Math.PI/2:0),nn[0],nn[1])&&an++}if(yt==="food"&&le>=0&&o>1)for(let ue of[-2.6,2.6]){let an=at[0]+at[2]*2.3-at[3]*ue,he=at[1]+at[3]*2.3+at[2]*ue;Wi(o,an,he,1.25)&&!$s(o,an,he)&&(U.push(["food",an,u+.02,he,ne,Sn(),-1,0,l.i],...ge(o,x(an),g(he))?[]:[["shade",an,u,he,0,Sn(),-1]]),Mi[o].push([an,he,1.5]),Rn[o].push([an,he,.5],[an+Math.cos(ne)*.8,he+Math.sin(ne)*.8,.3],[an-Math.cos(ne)*.8,he-Math.sin(ne)*.8,.3]))}}if(le>=0&&o>0&&p.out){let je=re[le],Ze=-at[3],ue=at[2],an=[1.5,-1.5,2.5,-2.5,3.5,-3.5].map(he=>he*(p.open&&je>4?1+p.open*.3:1));for(let he of p.out){if(he==="bulbs"){for(let we of[-1,1])U.push(["string",at[0]+at[2]*1.7+Ze*we*je/4,u,at[1]+at[3]*1.7+ue*we*je/4,ne,Sn(),-1,0,l.i,je/2]);continue}if(he==="gate"){for(let we of[-1.3,0,1.3])U.push(["gate",at[0]-at[2]*.5+Ze*we,u+.05,at[1]-at[3]*.5+ue*we,ne+Math.PI/2,Sn(),-1,0,l.i]),Rn[o].push([at[0]-at[2]*.5+Ze*we,at[1]-at[3]*.5+ue*we,.2]);continue}let Dn=he==="hedge"||he==="bench"||he==="table"?.72:.62,nn=he==="hedge"||he==="bench"||he==="table"?.5:.3,Ce=an.find(we=>Math.abs(we)<je/2+.3&&Wi(o,at[0]+at[2]*Dn+Ze*we,at[1]+at[3]*Dn+ue*we,nn)&&(nn<.4||[-.6,.6].every(wn=>Wi(o,at[0]+at[2]*Dn+Ze*(we+wn),at[1]+at[3]*Dn+ue*(we+wn),nn-.06))));if(Ce==null)continue;an=an.filter(we=>Math.abs(we-Ce)>(nn>.4?1.5:.8));let De=at[0]+at[2]*Dn+Ze*Ce,ze=at[1]+at[3]*Dn+ue*Ce;if(he==="poster"||he==="aboard"){let we=he==="aboard",wn=we?1:1.75,cn=we?.62:.72,li=it+Ce*2|0;v.box(De,ze,cn+.06,we?.34:.3,ne,u,u+.05,It),v.box(De,ze,cn+.04,.035,ne,u+.05,u+.08+wn,we?m("#5a4030"):It);for(let Xn of[-1,1]){let On=at[2]*.022*Xn,ai=at[3]*.022*Xn;St.quad([De+Ze*cn/2*Xn+On,u+.06,ze+ue*cn/2*Xn+ai],[De-Ze*cn/2*Xn+On,u+.06,ze-ue*cn/2*Xn+ai],[De-Ze*cn/2*Xn+On,u+.06+wn,ze-ue*cn/2*Xn+ai],[De+Ze*cn/2*Xn+On,u+.06+wn,ze+ue*cn/2*Xn+ai],[at[2]*Xn,0,at[3]*Xn],Je,Vt(Math.abs(li),we))}}else if(he==="hedge"){v.box(De,ze,1.5,.42,ne,u,u+.5,m("#77756f"));for(let we of[-.48,0,.48])Gt.push([De+Ze*we,u+.68+Sn()*.08,ze+ue*we,.36+Sn()*.12]);for(let we of[-.5,0,.5])Rn[o].push([De+Ze*we,ze+ue*we,.24])}else U.push([he==="bench"?"seat":he,De,u+.02,ze,ne,Sn(),-1,0,l.i]);if(Mi[o].push([De,ze,nn+.1]),he==="bench"||he==="table")for(let we of[-.5,.5])Rn[o].push([De+Ze*we,ze+ue*we,.3]);else he!=="hedge"&&Rn[o].push([De,ze,.22])}}if(p.truss&&Tt>4){let je=Math.cos(ne),Ze=Math.sin(ne),ue=m(p.truss),an=f(l.x),he=d(l.y),Dn=(Ce,De)=>Gi(Kn,x(an+Ce*je-De*Ze),g(he+Ce*Ze+De*je)),nn=(Ce,De,ze)=>[an+Ce*je-De*Ze,u+ze,he+Ce*Ze+De*je];for(let Ce=-10;Ce<=10;Ce+=2.5){let De=0,ze=0;if(!Dn(0,Ce))continue;for(;De>-20&&Dn(De-.3,Ce);)De-=.3;for(;ze<20&&Dn(ze+.3,Ce);)ze+=.3;if(ze-De<2)continue;lt.beam(nn(De,Ce,Tt-1),nn(ze,Ce,Tt-1),.09,ue),lt.beam(nn(De,Ce,Tt-.12),nn(ze,Ce,Tt-.12),.09,ue);let we=Math.max(2,Math.round((ze-De)/1.3));for(let wn=0;wn<we;wn++)lt.beam(nn(De+(ze-De)*wn/we,Ce,wn%2?Tt-.12:Tt-1),nn(De+(ze-De)*(wn+1)/we,Ce,wn%2?Tt-1:Tt-.12),.055,ue)}}if(p.stripe&&le>=0)for(let je=-6;je<6;je++){let Ze=at[0]-at[2]*2.2-at[3]*(je+.5)*.36,ue=at[1]-at[3]*2.2+at[2]*(je+.5)*.36;Ke(Ze,ue,ne,.2,.3)&&U.push(["awn",Ze,u+2.45,ue,ne,Sn(),-1,p.stripe[je&1],l.i])}if(p.tree)for(let je=0;je<60;je++){let Ze=f(l.bb[0])+Sn()*Ee,ue=d(l.bb[1])+Sn()*gn;if(Gn("pot",Ze,ue,0,.4,.4)){Gt.push([Ze,u+2.1,ue,.75],[Ze+.25,u+2.5,ue-.15,.6]);break}}if(p.lamp){let je=Ee*gn>220,Ze=je?3.8:p.lamp[0]==="spot"?1.9:2.4,ue=Math.cos(ne),an=Math.sin(ne);for(let he=-24;he<=24;he++)for(let Dn=-24;Dn<=24;Dn++){let nn=he*Ze,Ce=Dn*Ze+(he&1)*Ze/2,De=f(l.x)+nn*ue-Ce*an,ze=d(l.y)+nn*an+Ce*ue;De<f(l.bb[0])||De>f(l.bb[2])||ze<d(l.bb[1])||ze>d(l.bb[3])||!Ke(De,ze,0,.35,.35)||U.push(["pend",De,u+Tt,ze,ne,Sn(),-1,p.lamp,l.i,Tt])}}else{let je=Math.cos(ne),Ze=Math.sin(ne),ue=u+Tt-.03;for(let an=-40;an<=40;an+=3)for(let he=-40;he<=40;he+=3){let Dn=f(l.x)+an*je-he*Ze,nn=d(l.y)+an*Ze+he*je;Dn<f(l.bb[0])||Dn>f(l.bb[2])||nn<d(l.bb[1])||nn>d(l.bb[3])||!Ke(Dn,nn,ne+Math.PI/2,.8,.25)||mt.box(Dn,nn,1.3,.13,ne+Math.PI/2,ue-.05,ue,zn)}}}if(l.r[0]){let at=Ee>=gn*.9,ne=at?Ee:gn,He=at?gn:Ee,ee=Math.min(ne*.94,He*.62*5.3),en=ee/5.3,Ve=f(l.x),Re=d(l.y),Qt=u+Tt+.2,ii=at?[[-ee/2,en/2],[ee/2,en/2],[ee/2,-en/2],[-ee/2,-en/2]]:[[en/2,ee/2],[en/2,-ee/2],[-en/2,-ee/2],[-en/2,ee/2]],En=Ae(ve.get(l.r[0])),Ti=ii.map(kn=>[Ve+kn[0],Qt,Re+kn[1]]);j[at?0:2].quad(...Ti,[0,1,0],Je,En),j[at?1:3].quad(...Ti,[0,1,0],Je,[En[2],En[3],En[0],En[1]])}}if(s&&o<2){let l=b(pe[o][0][0]);for(let p=0;p<l.length;p+=2){let A=(p+2)%l.length,tt=Math.hypot(l[A]-l[p],l[A+1]-l[p+1]),xt=Math.max(1,Math.round(tt/3)),ut=[(l[A+1]-l[p+1])/tt,0,(l[p]-l[A])/tt];for(let Tt=0;Tt<xt;Tt++){let ft=Zt=>[l[p]+(l[A]-l[p])*Zt-0,l[p+1]+(l[A+1]-l[p+1])*Zt],yt=ft(Tt/xt),it=ft((Tt+1)/xt),Pt=ft((Tt+.5)/xt);if(s.city&&o===0&&[[965,815],[100,740],[560,1520]].some(Zt=>Math.hypot(Pt[0]-f(Zt[0]),Pt[1]-d(Zt[1]))<4.5)||[-1.5,1.5].some(Zt=>ye(o,x(Pt[0]+ut[0]*Zt),g(Pt[1]+ut[2]*Zt))))continue;let Ft=Math.atan2(it[1]-yt[1],it[0]-yt[0]);v.box(Pt[0],Pt[1],tt/xt,.2,Ft,u,u+1.1,At),v.box(yt[0],yt[1],.5,.5,Ft,u,y[o+1]-.28,At);for(let Zt=0;Zt<5;Zt++)v.box(Pt[0],Pt[1],tt/xt,.06,Ft,u+1.5+Zt*.52,u+1.62+Zt*.52,m("#a08a6c"));pn[o].push([yt[0],yt[1],it[0],it[1]])}}}if(s){let l=b(pe[o].map(yt=>yt[0]).flat()),p=l.filter((yt,it)=>!(it%2)),A=l.filter((yt,it)=>it%2),tt=Math.min(...p),xt=Math.max(...p),ut=Math.min(...A),Tt=Math.max(...A),ft=o<2?8:5.2;for(let yt=tt+4;yt<xt;yt+=ft)for(let it=ut+4;it<Tt;it+=ft){let Pt=ge(o,x(yt),g(it));if(!Pt||ye(o,x(yt),g(it))||!Qe(o,x(yt),g(it)))continue;o<2&&Wi(o,yt,it,.8)&&(v.box(yt,it,.62,.62,0,u,Pt-.28,m("#cfcdc7")),v.box(yt,it,.66,.66,0,u+.1,u+1.2,m("#d9b23c")),Mi[o].push([yt,it,.7]),Rn[o].push([yt,it,.44]));let Ft=yt+(o<2?ft/2:0);ge(o,x(Ft),g(it))===Pt&&!ye(o,x(Ft),g(it))&&!ds(o,Ft,it,.8)&&fr(Ft,it,.8).every(Zt=>ge(o,x(Zt[0]),g(Zt[1]))===Pt&&!ye(o,x(Zt[0]),g(Zt[1])))&&([-1,1].every(Zt=>ge(o,x(Ft+Zt*ft*.5),g(it))===Pt&&!ye(o,x(Ft+Zt*ft*.5),g(it)))&&(v.box(Ft,it+.16,ft,.045,0,Pt-.43,Pt-.385,m("#4a4f52")),!ds(o,Ft,it+1.3,.6)&&[-1,1].every(Zt=>!ye(o,x(Ft+Zt*ft*.5),g(it+1.3))&&ge(o,x(Ft+Zt*ft*.5),g(it+1.3))===Pt)&&(v.box(Ft,it+1.3,ft,.1,0,Pt-.52,Pt-.42,m(o<2?"#b23a2c":"#8d9295")),v.box(Ft,it+1.3,.05,.05,0,Pt-.6,Pt-.52,m("#c9ccce")),v.box(Ft+ft*.3,it+1.3,.03,.03,0,Pt-.42,Pt-.28,m("#4a4f52")),o>1&&v.box(Ft,it+1.48,ft,.06,0,Pt-.49,Pt-.43,m("#5b6063")))),Et.box(Ft,it,1.3,.14,o<2?Math.PI/2:0,Pt-.36,Pt-.29,zn),fi[o].push([Ft,it]))}}for(let l of e.levels[o].pins){let p=l[3]||"",A=f(l[1]),tt=d(l[2]);if(!(l[0]==="lift"&&s)){if(l[0]==="lift"){let xt=Math.max(2.9,(y[o+1]||D)-u-.3);v.box(A,tt,2.3,2.3,0,u,u+xt,m("#8f979b"));for(let ut of[-1,1])for(let Tt of[-.42,.42])v.box(A+Tt,tt+ut*1.17,.8,.05,0,u+.02,u+2.2,m("#cfd6d9"));pn[o].push([A-1.15,tt-1.15,A+1.15,tt-1.15],[A+1.15,tt-1.15,A+1.15,tt+1.15],[A+1.15,tt+1.15,A-1.15,tt+1.15],[A-1.15,tt+1.15,A-1.15,tt-1.15])}else if(!/escal|travel/i.test(p)){v.box(A,tt,.08,.08,0,u,u+2.3,It);let xt=m(l[0]==="exit"?"#0f8a5f":l[0]==="wc"?"#1f6fd1":"#2b6f8f");if(v.box(A,tt,.8,.06,0,u+2.2,u+2.9,xt),v.box(A,tt,.06,.8,0,u+2.2,u+2.9,xt),l[0]==="stairs")for(let ut=0;ut<7;ut++)v.box(A+1+ut*.32,tt,.32,1.5,0,u,u+.18*(ut+1),At)}}}for(let l of Vr.filter(p=>p.l===o)){let p=(ge(o,x(l.x),g(l.z))||u+3.4)-.28,A=m("#3f464a"),tt=m("#c3cacd"),xt=m("#dcdad4");for(let ft of[-1,1]){v.box(l.x+ft*.95,l.z,.4,2.3,0,u,p,xt),lt.box(l.x+ft*.742,l.z,.02,2.2,0,u+.06,u+2.15,m("#a9b2b6"));let yt=l.z+ft*1.155;for(let it of[-.79,.79])lt.box(l.x+it,yt,.1,.06,0,u,u+2.2,tt);lt.box(l.x,yt,1.68,.06,0,u+2.15,u+2.26,tt),lt.box(l.x+.98,yt+ft*.01,.16,.04,0,u+.95,u+1.35,A),mt.box(l.x+.98,yt+ft*.035,.07,.012,0,u+1.18,u+1.25,m("#ffcf7a")),mt.box(l.x+.98,yt+ft*.035,.07,.012,0,u+1.05,u+1.12,m("#ffcf7a")),za(o,["lift","Lift","Level "+e.levels[o].name],l.x,u+2.3,l.z+ft*1.2,1.7,ft>0?0:Math.PI),ts.push([o,l.x,u+.04,l.z+ft*1.13,ft,"l"+l.id,[l.x-.745,l.z+ft*1.13,l.x+.745,l.z+ft*1.13]]),ca.push({k:"lift",id:"l"+l.id,l:o,x:l.x,z:l.z+ft*1.75,cx:l.x,cz:l.z,side:ft,name:"Lift"})}for(let ft of[-1,1])v.box(l.x,l.z+ft*1.09,1.52,.12,0,u+2.18,p,xt);let ut=1.15,Tt=.745;for(let ft of[-1,1])pn[o].push([l.x+ft*ut,l.z-ut,l.x+ft*ut,l.z+ut],[l.x+ft*Tt,l.z-ut,l.x+ft*Tt,l.z+ut],[l.x+ft*Tt,l.z-ut,l.x+ft*ut,l.z-ut],[l.x+ft*Tt,l.z+ut,l.x+ft*ut,l.z+ut])}if(s&&o>1)for(let l of Vr.filter(p=>p.l===o))for(let[p,A]of[[2.1,1.7],[-2.1,1.7],[2.1,-1.7],[-2.1,-1.7],[2.6,0],[-2.6,0]]){let tt=l.x+p,xt=l.z+A;if(Wi(o,tt,xt,.45)){v.box(tt,xt,.74,.09,0,u,u+2.05,m("#17191a")),v.box(tt+.27,xt,.2,.1,0,u+1.78,u+2.05,m("#c8261c"));for(let ut of[-1,1])St.quad([tt+.34*-ut,u+.3,xt+.05*ut],[tt+.34*ut,u+.3,xt+.05*ut],[tt+.34*ut,u+1.74,xt+.05*ut],[tt+.34*-ut,u+1.74,xt+.05*ut],[0,0,ut],Je,Vt(1,1));Mi[o].push([tt,xt,.5]),Rn[o].push([tt,xt,.26]);break}}if(s&&o===2&&os){let l=b(os[1]),p=Dt("stone"),A=xs(616),tt=l.length/2,xt=0;for(let ut=0;ut<400&&xt<9;ut++){let Tt=A()*tt|0,ft=(Tt+1)%tt,yt=.1+A()*.8,it=l[ft*2]-l[Tt*2],Pt=l[ft*2+1]-l[Tt*2+1],Ft=Math.hypot(it,Pt);if(Ft<6)continue;let Zt=Gi(os[1],x(l[Tt*2]+it*yt+Pt/Ft*1.5),g(l[Tt*2+1]+Pt*yt-it/Ft*1.5))?1:-1,te=l[Tt*2]+it*yt+Pt/Ft*.8*Zt,Lt=l[Tt*2+1]+Pt*yt-it/Ft*.8*Zt,re=it/Ft,Se=Pt/Ft,Ye=[-1.5,-.75,0,.75,1.5];if(!Ye.every(Ee=>Wi(2,te+re*Ee,Lt+Se*Ee,.5)&&!$s(2,te+re*Ee,Lt+Se*Ee)&&!Yi(te+re*Ee,Lt+Se*Ee,.5)))continue;let le=Math.atan2(Pt,it);p.box(te,Lt,3.3,.42,le,u,u+.5,m("#d9cdb4")),v.box(te,Lt,3.44,.54,le,u+.5,u+.57,m("#2b2d2e"));for(let Ee of Ye)Mi[2].push([te+re*Ee,Lt+Se*Ee,.45]),Rn[2].push([te+re*Ee,Lt+Se*Ee,.3]);xt++}}{let l=J.mesh(Bt.vine,!0,!0);l&&_.add(l);let p=Z.mesh(Bt.net,!1,!1);p&&(p.renderOrder=2,_.add(p));let A=lt.mesh(ha(Bt.plain,o),!1,!0);A&&_.add(A);let tt=mt.mesh(Bt.glow,!1,!1);tt&&_.lid.add(tt);let xt=Et.mesh(Bt.glow,!1,!1);xt&&_.lid.add(xt)}Xi[o].push(...Gt),_.add(...[v.mesh(ha(Bt.wall,o)),...Object.entries(w).map(([l,p])=>p.mesh(ha(Bt[l],o),!1)),R.mesh(qn,!1,!1),ot.mesh(se,!1,!1),St.mesh(Q,!1),_t.mesh(qt,!1)].filter(Boolean));let be=T.mesh(Bt.glass,!1,!1);be&&(be.renderOrder=3,_.add(be));let Xt=X.mesh(Bt.wall);Xt&&_.lid.add(Xt),j.forEach((l,p)=>{let A=l.mesh(hi,!1,!1);A&&(A.renderOrder=4,A.way=p,Hn.push(A),_.tags.add(A))});let _e=[],E=(l,p,A,tt,xt,ut,Tt,ft)=>{let yt=Math.cos(l[4]),it=Math.sin(l[4]);_e.push([l[1]+p*yt-tt*it,l[2]+A+ut/2,l[3]+p*it+tt*yt,l[4],xt,ut,Tt,ft])},oe=(l,p)=>p[l[5]*p.length|0],ke=["#8a5a35","#b98a5b","#6b4a33"],Nn=[],dt=[],K=[],C=(...l)=>{E(...l),Nn.push(_e.pop())},q=["#c46a60","#e2bd74","#6f9dc0","#86ae84","#f1eadd","#97829f","#56636a","#dda9ba","#dd9a68","#d9d5cb","#8fb7b4","#b98f6f"],V=(l,p)=>q[(l[5]*9973+p*7+(p*p>>2)|0)%12],B=N?4:5,Y=(l,p,A,tt,xt,ut,Tt)=>{let ft=/^book/.test(l[0])?dt:K;for(let yt=0;yt<A;yt++)E(l,-p/2+(yt+.5)*p/A,tt,ut,p/A*.9,xt*(.7+(l[5]*97+yt*5)%1*.3),Tt,V(l,yt+(tt*7|0))),ft.push(_e.pop())},wt=(l,p,A,tt,xt)=>{E(l,p,.4,A,.44,.06,.44,tt);for(let ut of[-.17,.17])E(l,p+ut,0,A,.035,.4,.36,"#4a4440");xt&&E(l,p+(xt===1?.2:xt===2?-.2:0),.46,A+(xt===3?.2:xt===4?-.2:0),xt<3?.05:.44,.45,xt<3?.44:.05,tt)},Mt=_f,$=(l,p)=>Mt[l]||p,H=(l,p)=>"#"+m(l).multiplyScalar(p).getHexString(),st={pend(l){let[p,A]=l[7],tt=l[9],xt=p==="spot"||p==="shower"?tt-.1:Math.min(tt-.45,2.35)+(l[5]-.5)*(p==="lantern"?.5:.12),ut=xt-tt;if(p!=="spot"&&p!=="shower"&&E(l,0,ut+.2,0,.018,tt-xt-.2,.018,"#1b1b1b"),p==="dome")E(l,0,ut+.1,0,.2,.14,.2,A),E(l,0,ut,0,.44,.11,.44,A),C(l,0,ut-.015,0,.34,.02,.34,"#ffe2ad");else if(p==="bulb")E(l,0,ut+.1,0,.06,.1,.06,"#2b2b2b"),C(l,0,ut,0,.1,.11,.1,A);else if(p==="globe")C(l,0,ut,0,.24,.24,.24,A);else if(p==="lantern"){let Tt=[A,"#efe6d6",A,"#e9a03c"][l[5]*4|0];C(l,0,ut+.06,0,.34,.2,.34,Tt),C(l,0,ut,0,.24,.32,.24,Tt),E(l,0,ut-.12,0,.05,.12,.05,"#c9973a")}else if(p==="spot")E(l,0,-.09,0,.12,.09,.12,"#1b1b1b"),C(l,0,-.105,0,.09,.015,.09,A);else for(let Tt=0;Tt<9;Tt++)C(l,(Tt%3-1)*.5+(l[5]-.5)*.3,-.7-(Tt*37+l[5]*50)%10*.06,((Tt/3|0)-1)*.5,.035,.65,.035,Tt%2?A:"#ffe9b8")},string(l){let p=l[9];for(let A=0;A<9;A++){let tt=A/8-.5;C(l,tt*p,2.45-.28*(1-4*tt*tt),0,.07,.09,.07,"#ffd79a"),A<8&&E(l,(tt+.0625)*p,2.54-.28*(1-4*(tt+.0625)**2),0,p/8,.012,.012,"#1b1b1b")}},gate(l){E(l,0,0,0,.7,1.5,.05,"#d9dcdc"),E(l,0,.15,0,.56,1.2,.06,"#33383b")},seat(l){E(l,0,.42,0,1.5,.06,.4,"#8a5a35");for(let p of[-.6,.6])E(l,p,0,0,.06,.42,.36,"#1f2224")},cone(l){E(l,0,0,0,.36,.03,.36,"#22262a"),E(l,0,.03,0,.24,.2,.24,"#e8501f"),E(l,0,.23,0,.17,.16,.17,"#f3f1ec"),E(l,0,.39,0,.11,.24,.11,"#e8501f")},awn(l){E(l,0,0,0,.36,.04,.9,l[7]),E(l,0,-.18,.44,.36,.2,.03,l[7])},pot(l){E(l,0,0,0,.75,.55,.75,"#efe9df"),E(l,0,.55,0,.1,1.5,.1,"#7a5a3c")},bottles(l){E(l,0,0,0,2.2,.95,.4,H($("ct","#4a2f22"),.8)),E(l,0,.95,-.16,2.2,1.45,.05,"#2b221c");for(let p=0;p<3;p++){E(l,0,1.15+p*.42,-.04,2.1,.03,.22,"#7a5a3c"),C(l,0,1.14+p*.42,.06,2,.012,.02,"#ffc37a");for(let A=0;A<11;A++){let tt=.2+(A*5+p)%4*.03;E(l,-.95+A*.19,1.18+p*.42,-.04,.07,tt,.07,["#3f6b3a","#8a4a1c","#d9c9a0","#22333f","#a3242b"][(A*2+p+(l[5]*5|0))%5])}}},high(l){E(l,0,1.02,0,.7,.05,.7,$("tb","#8a5a35")),E(l,0,0,0,.07,1.02,.07,"#1f2224"),E(l,0,0,0,.45,.03,.45,"#1f2224");for(let p of[-1,1]){E(l,p*.68,.68,0,.34,.06,.34,$("tb","#8a5a35"));for(let[A,tt]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]])E(l,p*.68+A,0,tt,.03,.68,.03,"#1f2224")}},salad(l){E(l,0,0,0,2.9,.85,.9,$("ct","#efece4")),E(l,0,.85,0,2.96,.05,.96,"#d3d1cb");for(let p=0;p<7;p++)for(let A of[-.22,.22])E(l,-1.2+p*.4,.9,A,.3,.03,.34,"#aeb5b9"),E(l,-1.2+p*.4,.92,A,.25,.035,.28,["#6fae3f","#d9984a","#c9473f","#efe2b8","#8a5a35","#e8d24a"][(p*2+(A>0)*3)%6]);for(let p of[-1.4,1.4])E(l,p,.9,0,.04,.55,.04,"#aeb5b9");C(l,0,1.45,0,2.9,.05,.5,"#fff3dc")},cold(l){E(l,0,0,-.05,2.16,2,.6,"#17191b"),E(l,0,2,0,2.16,.34,.66,"#c81f28"),C(l,-.5,2.08,.335,.7,.16,.01,"#ffffff"),C(l,.5,2.08,.335,.7,.16,.01,"#ffffff"),C(l,0,.16,.255,2.04,1.78,.01,"#dff1f6");for(let p=0;p<5;p++)E(l,0,.18+p*.36,.27,2.04,.02,.04,"#8fa0a6"),Y(l,1.98,6,.2+p*.36,.26,.28,.05);for(let p of[-1.04,-.34,.34,1.04])E(l,p,.1,.3,.05,1.88,.05,"#17191b")},books(l){E(l,0,0,-.16,2.2,2.7,.05,"#5d4330");for(let p of[-1.08,1.08])E(l,p,0,0,.05,2.7,.34,"#6f5138");for(let p=0;p<7;p++)E(l,0,.06+p*.38,0,2.15,.03,.32,"#7d5c40"),Y(l,2.08,B+1,.09+p*.38,.29,.02,.22)},books2(l){E(l,0,0,0,2.3,.1,.7,"#4a3627"),E(l,0,.1,0,2.3,1.5,.04,"#5d4330");for(let p of[-1.13,1.13])E(l,p,0,0,.05,1.62,.7,"#6f5138");for(let p=0;p<4;p++){E(l,0,.1+p*.38,0,2.24,.03,.66,"#7d5c40");for(let A of[-.18,.18])Y([...l.slice(0,5),(l[5]+A+1)%1],2.16,B,.13+p*.38,.28,A,.24)}},aisle(l){E(l,0,0,0,2.4,.14,.8,"#dcdcd8"),E(l,0,.14,0,2.4,1.55,.05,"#e8e8e4");for(let p=0;p<4;p++){E(l,0,.14+p*.4,0,2.4,.03,.76,"#c9ccce");for(let A of[-.2,.2])Y([...l.slice(0,5),(l[5]+A+1)%1],2.34,B,.17+p*.4,.3,A,.3)}},aisle1(l){E(l,0,0,-.18,2.2,2.3,.05,"#e8e8e4");for(let p=0;p<5;p++)E(l,0,.1+p*.45,0,2.2,.03,.36,"#c9ccce"),Y(l,2.14,B,.13+p*.45,.34,.02,.28)},cosmetic(l){E(l,0,0,-.16,2.2,2.3,.05,"#f7f7f5"),C(l,0,2.15,0,2.2,.14,.3,"#fff4dc");for(let p=0;p<5;p++){E(l,0,.1+p*.42,0,2.2,.03,.32,"#e3e6e6");for(let A=0;A<B+2;A++)E(l,-.95+A*1.9/(B+1),.13+p*.42,.02,.15,.16+(A*3+p)%3*.05,.16,["#ffffff","#d98aa8","#7fc0c4","#e9d9a8","#8f7ab8","#f0b7a0"][(A+p*2+(l[5]*6|0))%6])}},fridge(l){E(l,0,0,-.05,2.16,2.2,.6,"#3c4448"),C(l,0,.22,.252,2.04,1.85,.02,"#d9ecf2");for(let p=0;p<4;p++){E(l,0,.24+p*.46,.27,2.04,.03,.05,"#9fb0b6");for(let A=0;A<B+3;A++)E(l,-.92+A*1.84/(B+2),.27+p*.46,.285,.13,.28,.05,V(l,A+p*4))}for(let p of[-1.02,-.34,.34,1.02])E(l,p,.2,.33,.04,1.88,.04,"#22282b")},produce(l){E(l,0,0,0,2,.62,.78,"#7a5a3c");for(let p=0;p<4;p++){E(l,-.75+p*.5,.62,.08,.46,.1,.6,"#a9805a");for(let A=0;A<4;A++)E(l,-.84+p*.5+(A&1)*.18,.72,-.06+(A>>1)*.24,.15,.1,.18,["#d23c2e","#f0a32b","#6fae3f","#e8d24a","#8a3f7a","#e6772e"][(p+(l[5]*6|0))%6])}},belt(l){E(l,0,0,0,2.6,.82,.6,"#e4e4df"),E(l,-.4,.82,0,1.6,.03,.46,"#26292b"),E(l,.8,.82,0,.5,.4,.36,"#33393c"),C(l,.8,1.24,.1,.36,.26,.03,"#bfe3f2"),E(l,1.2,0,-.2,.06,2.1,.06,"#8a9094"),C(l,1.2,2.1,-.2,.3,.3,.1,"#7ddc8b"),Y(l,1,3,.85,.16,0,.2)},bar(l){let p=$("ct",oe(l,["#8a5a35","#2f3a3f","#d9d2c4","#a8553f"]));E(l,0,0,0,2.9,1.05,.6,p),E(l,0,1.05,0,3,.06,.7,"#efece4"),E(l,1,1.11,0,.36,.3,.06,"#1b2024"),E(l,.3,1.11,0,.3,.24,.3,"#d9dde0");for(let A=0;A<4;A++)E(l,-1.2+A*.22,1.11,-.1,.09,.17,.09,A&1?"#efe6d6":"#c9a882");for(let A=0;A<3;A++){E(l,-1+A,2.25,.55,.96,.56,.05,"#1f2426"),C(l,-1+A,2.29,.52,.88,.48,.02,["#fff0cf","#ffe3b0","#f7f3e6"][A]);for(let tt=0;tt<3;tt++)E(l,-1.2+A+tt*.2,2.5,.505,.14,.16,.01,V(l,A*3+tt))}},cakes(l){E(l,0,0,0,2.9,.5,.7,$("ct","#7a5a3c")),C(l,0,.5,.2,2.8,.8,.02,"#fff0d2"),E(l,0,1.3,0,2.9,.05,.7,"#efece4");for(let p=0;p<2;p++){E(l,0,.52+p*.38,-.05,2.8,.03,.5,"#cfd8da");for(let A=0;A<8;A++)E(l,-1.22+A*.35,.55+p*.38,-.12,.22,.13,.22,["#f3d9b0","#8a4a2c","#f0a7b4","#fff4e2","#c9473f"][(A+p*2+(l[5]*5|0))%5])}},brew(l){E(l,0,0,0,2.2,.95,.4,H($("ct","#6b4a33"),.85)),E(l,0,.95,0,2.26,.05,.44,"#e8e4da"),E(l,-.5,1,0,.8,.45,.36,"#b9c0c4"),E(l,-.5,1.05,.19,.6,.1,.04,"#2b2f32"),E(l,.35,1,0,.24,.5,.28,"#2b2f32"),E(l,.75,1,0,.24,.55,.28,"#c9473f");for(let p of[1.75,2.1]){E(l,0,p,-.05,2.2,.04,.26,"#8a5a35");for(let A=0;A<7;A++)E(l,-.93+A*.31,p+.04,-.05,.11,.15,.11,A%3?"#efe6d6":"#a8553f")}},fryer(l){E(l,0,0,0,2.2,.95,.4,"#aeb5b9"),E(l,0,1.7,0,2.2,.5,.4,"#c3c9cc");for(let p=0;p<3;p++)E(l,-.7+p*.5,.95,0,.4,.14,.3,"#d9a13c");C(l,.75,.98,.1,.5,.35,.04,"#ffb35a")},drinks(l){E(l,0,0,-.1,2.2,2.3,.2,"#4a4f52");for(let p=0;p<5;p++)E(l,0,.3+p*.4,.06,2.16,.03,.2,"#c9ccce"),Y(l,2.1,B+2,.33+p*.4,.26,.06,.14)},stall(l){let p=V(l,3);E(l,0,0,.3,2.1,1,.5,p),E(l,0,1,.3,2.16,.05,.56,"#efece4"),E(l,0,0,-.6,2.1,2.7,.08,"#e4ddd0"),E(l,0,2.35,.2,2.16,.42,.1,p),C(l,0,2.42,.262,1.9,.28,.02,"#fff3d6"),E(l,-.5,1.05,.25,.7,.3,.36,"#aeb5b9"),E(l,.5,0,-.35,.8,.95,.4,"#aeb5b9"),Y(l,.9,3,1.7,.3,-.5,.06)},long(l){E(l,0,.72,0,2.4,.05,.8,$("tb","#d9c7a8"));for(let p of[-1,1])E(l,p,0,0,.08,.72,.6,"#555");for(let p of[-.8,0,.8])for(let A of[-.68,.68])wt(l,p,A,$("ch","#c9473f"),A>0?3:4)},booth(l){let p=$("ch",oe(l,["#8a3f35","#3f5a4c","#a8553f","#4a5568"]));for(let A of[-1,1])E(l,0,0,A*.68,1.3,.45,.46,p),E(l,0,.45,A*.88,1.3,.65,.1,p);E(l,0,.7,0,1.2,.05,.62,$("tb",oe(l,ke))),E(l,0,0,0,.1,.7,.1,"#333"),E(l,.35,.75,0,.12,.16,.12,"#c9473f")},round(l){let p=$("tb",oe(l,["#efece4","#b98a5b","#3a3f42"]));for(let A of[0,.393,.785,1.178])E([...l.slice(0,4),l[4]+A,l[5]],0,.7,0,.62,.04,.62,p);E(l,0,0,0,.07,.7,.07,"#333"),E(l,0,0,0,.4,.03,.4,"#333"),wt(l,-.52,0,$("ch",oe(l,["#c79a55","#5c7a5a","#d9d2c4"])),2),wt(l,.52,0,$("ch",oe(l,["#c79a55","#5c7a5a","#d9d2c4"])),1),E(l,.12,.74,.05,.08,.11,.08,"#fff")},shelfy(l){E(l,0,0,0,2,.85,.4,"#a9805a");for(let p of[1.35,1.8]){E(l,0,p,-.08,2,.04,.26,"#8a5a35");for(let A=0;A<5;A++)E(l,-.8+A*.4,p+.04,-.08,.15,.18,.15,A%2?"#5a7f52":V(l,A))}},bread(l){E(l,0,0,0,2,1.9,.06,"#a9805a");for(let p=0;p<4;p++){E(l,0,.4+p*.42,.14,2,.04,.34,"#8a5a35");for(let A=0;A<6;A++)E(l,-.8+A*.32,.44+p*.42,.14,.24,.12,.2,A%2?"#d9a05a":"#b9783a")}},games(l){E(l,0,0,-.14,2.2,2.3,.05,"#4a3627");for(let p=0;p<6;p++){E(l,0,.06+p*.38,0,2.2,.03,.3,"#7d5c40");for(let A=0;A<5;A++)E(l,-.86+A*.43,.09+p*.38,0,.38,.09,.26,V(l,A+p)),E(l,-.86+A*.43,.18+p*.38,0,.36,.08,.25,V(l,A+p*3+2))}},play(l){E(l,0,.7,0,1.1,.05,1.1,"#8a5a35"),E(l,0,0,0,.12,.7,.12,"#333"),E(l,0,.75,0,.6,.015,.6,"#efe6d6");for(let p=0;p<6;p++)E(l,-.2+p%3*.2,.765,-.15+(p>>1)*.15,.05,.05,.05,V(l,p));E(l,.38,.75,.3,.12,.02,.18,"#c9473f"),wt(l,-.8,0,"#3f5a4c",2),wt(l,.8,0,"#3f5a4c",1),wt(l,0,.8,"#c79a55",3),wt(l,0,-.8,"#c79a55",4)},pipe(l){E(l,0,.35,0,.7,.04,.7,"#4a3627"),E(l,0,0,0,.3,.35,.3,"#333"),E(l,0,.39,0,.16,.18,.16,"#3f7fb5"),E(l,0,.57,0,.05,.4,.05,"#c79a55"),E(l,0,.97,0,.12,.05,.12,"#c9473f");for(let p of[-1,1])E(l,p*.75,0,0,.4,.38,1.1,"#7a2f35"),E(l,p*.92,.38,0,.1,.35,1.1,"#7a2f35")},pc(l){E(l,0,.72,-.35,1.3,.05,.6,"#22262b");for(let p of[-.6,.6])E(l,p,0,-.35,.05,.72,.5,"#333");E(l,0,.85,-.5,.75,.42,.04,"#111"),C(l,0,.88,-.475,.7,.36,.01,oe(l,["#6ac7ff","#b48cff","#7dffb0","#ff9a7a"])),C(l,0,.77,-.2,.42,.02,.14,"#ff5fa8"),E(l,.5,.1,-.35,.2,.45,.4,"#111"),E(l,0,.42,.3,.5,.1,.5,"#1b1e22"),E(l,0,.5,.54,.48,.8,.1,oe(l,["#c9473f","#3f7fb5","#5a9a5a"])),E(l,0,0,.3,.08,.42,.08,"#444")},specs(l){E(l,0,0,-.14,2.2,2.4,.06,"#f3f1ec"),E(l,0,0,.02,2.2,.6,.34,"#d8c3a0"),C(l,0,2.3,0,2.1,.08,.2,"#fff4dc");for(let p=0;p<6;p++){E(l,0,.78+p*.25,-.05,2,.015,.16,"#dfe6e8");for(let A=0;A<6;A++)for(let tt of[-.055,.055])E(l,-.82+A*.33+tt,.8+p*.25,0,.09,.06,.02,["#1b1e22","#7a4a2c","#b03a3a","#33507a"][(A+p)%4])}},case(l){E(l,0,0,0,1.8,.6,.6,"#e4ddd0"),C(l,0,.62,0,1.7,.02,.5,"#fff6e2");for(let p of[-.88,.88])E(l,p,.6,0,.03,.36,.6,"#b9c4c8");E(l,0,.96,0,1.82,.03,.62,"#cfe0e6");for(let p=0;p<7;p++)E(l,-.72+p*.24,.64,0,.12,.05,.1,V(l,p))},mirror(l){E(l,0,0,0,.5,.05,.4,"#333"),E(l,0,0,-.05,.06,.8,.06,"#333"),E(l,0,.7,0,.56,1.05,.04,"#8a5a35"),E(l,0,.75,.03,.48,.95,.02,"#dfeaf0")},gadget(l){E(l,0,0,-.14,2.2,2.3,.05,"#e9e9e6"),C(l,0,1.5,-.09,1.5,.7,.02,oe(l,["#8fc6ee","#f0c27a","#b7a5e8"]));for(let p=0;p<3;p++){E(l,0,.3+p*.4,0,2.2,.03,.28,"#c9a882");for(let A=0;A<6;A++)E(l,-.88+A*.35,.33+p*.4,0,.2,.24,.06,A%2?"#ffffff":"#33383b")}},phones(l){E(l,0,.8,0,2.2,.07,.9,"#d9b98c");for(let p of[-1,1])E(l,p,0,0,.08,.8,.8,"#c9a26f");for(let p=0;p<5;p++)for(let A of[-.25,.25])E(l,-.85+p*.42,.87,A,.1,.1,.05,"#ddd"),E(l,-.85+p*.42,.95,A,.1,.17,.02,"#111"),C(l,-.85+p*.42,.96,A+(A>0?.013:-.013),.085,.15,.004,["#7ec8ff","#ffb27a","#c7a0ff"][p%3])},tread(l){E(l,0,.1,.15,.75,.12,1.5,"#1b1e22");for(let p of[-.38,.38])E(l,p,.1,.15,.06,.16,1.5,"#9aa2a6"),E(l,p,.2,-.6,.05,1.05,.06,"#9aa2a6"),E(l,p,.95,-.35,.05,.05,.5,"#33383b");E(l,0,1.15,-.62,.74,.34,.08,"#22262b"),C(l,0,1.2,-.575,.4,.22,.01,"#7ec8ff")},dumb(l){for(let p=0;p<3;p++){E(l,0,.25+p*.38,0,2,.05,.34,"#33383b");for(let A=0;A<6;A++){E(l,-.8+A*.32,.33+p*.38,0,.05,.05,.3,"#b9c0c4");for(let tt of[-.12,.12])E(l,-.8+A*.32,.3+p*.38,tt,.15,.15,.09,"#1b1e22")}}for(let p of[-1,1])E(l,p,0,0,.06,1.2,.4,"#7a4aa8")},bench(l){E(l,0,.38,.1,.34,.1,1.15,"#1b1e22");for(let p of[-.35,.55])E(l,0,0,p,.3,.38,.06,"#8a9094");for(let p of[-.45,.45])E(l,p,0,-.4,.06,1.15,.06,"#8a9094");E(l,0,1.08,-.4,1.35,.035,.035,"#d3d9dc");for(let p of[-.6,.6])E(l,p,.9,-.4,.07,.4,.4,"#22262b")},press(l){for(let p of[-.8,.8])for(let A of[-.6,.6])E(l,p,0,A,.08,2.2,.08,"#5a3a8a");for(let p of[-.6,.6])E(l,0,2.15,p,1.68,.08,.08,"#5a3a8a");for(let p of[-.8,.8])E(l,p,2.15,0,.08,.08,1.28,"#5a3a8a");E(l,0,1.25,.5,1.8,.035,.035,"#d3d9dc");for(let p of[-.72,.72])E(l,p,1.05,.5,.08,.44,.44,"#22262b");E(l,0,0,0,1.5,.02,1.1,"#2b2f32")},mirrorw(l){E(l,0,.15,-.04,2.2,2.05,.04,"#8a9094"),E(l,0,.2,-.015,2.12,1.95,.02,"#cfdde3")},mat(l){E(l,0,0,0,.62,.015,1.8,oe(l,["#7a9a8a","#a87a9a","#5f8fb0","#c79a55"])),E(l,0,.015,-.75,.16,.1,.16,"#e6dcc8")},crash(l){E(l,0,0,0,1.9,.32,1,oe(l,["#c9473f","#3f7fb5","#e0a63a"])),E(l,0,.32,0,1.9,.02,1,"#efe6d6")},beamg(l){E(l,0,1.05,0,3.1,.15,.12,"#d9b98c");for(let p of[-1.2,1.2])E(l,p,0,0,.1,1.05,.08,"#3f7fb5"),E(l,p,0,0,.1,.06,.8,"#33383b")},vault(l){E(l,0,.25,0,.5,.75,1.1,"#a8553f"),E(l,0,0,0,.4,.25,.7,"#33383b"),E(l,0,0,.75,.9,.12,.1,"#d9b98c")},bag(l){E(l,0,.55,0,.34,1.25,.34,oe(l,["#1b1e22","#a3242b"])),E(l,0,.9,0,.36,.1,.36,"#efe6d6"),E(l,0,1.8,0,.03,.8,.03,"#8a9094")},washer(l){for(let p of[-.5,.5])for(let A of[0,1.05])E(l,p,A,0,.94,1,.66,A?"#e9edee":"#dfe5e7"),E(l,p,A+.28,.335,.52,.52,.02,"#33383b"),C(l,p,A+.36,.348,.36,.36,.01,"#a9d3e6"),E(l,p,A+.87,.335,.8,.08,.02,"#3f7fb5")},fold(l){E(l,0,.85,0,1.8,.05,.8,"#efece4");for(let p of[-.8,.8])E(l,p,0,0,.06,.85,.7,"#8a9094");for(let p=0;p<3;p++)E(l,-.5+p*.5,.9,0,.34,.1+p%2*.08,.3,V(l,p))},dent(l){E(l,0,.5,.1,.6,.12,1.5,"#5fa8a0"),E(l,0,.6,-.65,.5,.3,.12,"#5fa8a0"),E(l,0,0,.1,.4,.5,.6,"#e4e8e8"),E(l,.55,0,-.4,.08,1.9,.08,"#dfe5e7"),E(l,.25,1.85,-.35,.7,.06,.06,"#dfe5e7"),C(l,0,1.76,-.35,.28,.06,.2,"#fff6dc"),E(l,-.6,.7,0,.4,.04,.3,"#cfd8da"),E(l,-.6,0,0,.06,.7,.06,"#cfd8da")},dialysis(l){E(l,-.15,.35,.1,.7,.16,1.3,"#6f94a8"),E(l,-.15,.45,-.5,.7,.65,.14,"#6f94a8"),E(l,-.15,0,.1,.6,.35,.9,"#5a6a72"),E(l,.5,0,-.3,.4,1.35,.4,"#e9edee"),C(l,.5,1.08,-.09,.28,.2,.01,"#8fdc9a")},bed(l){E(l,0,.55,0,.75,.12,1.9,"#dfe7e9"),E(l,0,.67,-.72,.5,.09,.32,"#ffffff");for(let p of[-.7,.7])E(l,0,0,p,.6,.55,.08,"#8a9094");E(l,0,.665,.35,.76,.02,1,"#a7c7cf")},wait(l){for(let p=0;p<4;p++)E(l,-.75+p*.5,.42,.05,.46,.06,.44,"#4f7f92"),E(l,-.75+p*.5,.5,-.17,.46,.42,.05,"#4f7f92");E(l,0,.2,0,2,.06,.08,"#8a9094")},cabinet(l){E(l,0,0,0,2,1.95,.38,oe(l,["#e6e3da","#d0c2a8","#c5ccd0"]));for(let p=0;p<4;p++)E(l,-.75+p*.5,.06,.195,.47,1.83,.012,oe(l,["#f0eee7","#dccfb6","#d5dbde"])),E(l,-.6+p*.5,.9,.21,.02,.18,.02,"#33383b");E(l,.5,1.95,0,.3,.25,.2,"#5a7f52")},cage(l){for(let p of[-.5,.5])for(let A of[.05,.95]){E(l,p,A,0,.94,.85,.6,"#aeb5b9"),E(l,p,A+.06,.305,.84,.72,.01,"#3a4043");for(let tt=0;tt<6;tt++)E(l,p-.36+tt*.145,A+.06,.315,.02,.72,.02,"#d3d9dc")}},wash(l){E(l,0,.35,.2,.55,.12,.7,"#22262a"),E(l,0,.45,.5,.55,.5,.12,"#22262a"),E(l,0,0,.2,.4,.35,.4,"#8a9094"),E(l,0,0,-.5,.5,.85,.4,"#2b2f32"),E(l,0,.85,-.45,.55,.12,.5,"#f3f5f5")},cubby(l){E(l,0,0,0,2,1.1,.36,"#d9b98c");for(let p=0;p<10;p++)E(l,-.8+p%5*.4,.08+(p/5|0)*.52,.185,.34,.42,.01,V(l,p));Y(l,1.6,4,1.1,.22,0,.2)},board(l){E(l,0,.8,-.04,2,1.2,.05,"#a9805a"),E(l,0,.86,-.01,1.9,1.08,.02,"#f7faf9");for(let p=0;p<4;p++)E(l,-.5+(p&1)*.3,1.1+p*.18,.005,.7+p*37%5*.08,.025,.005,["#25407a","#a3242b","#2f6b3c"][p%3])},tiny(l){E(l,0,.46,0,.9,.05,.9,oe(l,["#f4c63d","#7fc0c4","#e99a7a"])),E(l,0,0,0,.3,.46,.3,"#d9b98c");for(let[p,A,tt]of[[-.62,0,0],[.62,0,1],[0,.62,2],[0,-.62,3]])E(l,p,.26,A,.3,.05,.3,V(l,tt)),E(l,p*1.2,.3,A*1.2,p?.04:.3,.3,p?.3:.04,V(l,tt)),E(l,p,0,A,.2,.26,.2,"#c9a26f");E(l,.15,.51,.1,.2,.01,.26,"#fff")},rug(l){for(let p=0;p<12;p++)E(l,-.75+p%4*.5,0,-.5+(p/4|0)*.5,.5,.014,.5,["#f4c63d","#e6772e","#5a9a5a","#3f7fb5","#d98aa8"][(p*2+(p/4|0))%5]);for(let p=0;p<5;p++)E(l,-.4+p*.17,.014,.1+p%2*.2,.13,.13*(1+p%2),.13,V(l,p))},guitar(l){E(l,0,.5,-.12,2.2,1.9,.05,"#7a5a3c");for(let p=0;p<5;p++){let A=["#b9783a","#1b1e22","#a3242b","#d9a05a","#3f7fb5"][p];E(l,-.8+p*.4,.8,-.04,.28,.3,.07,A),E(l,-.8+p*.4,1.08,-.04,.2,.22,.07,A),E(l,-.8+p*.4,1.3,-.04,.05,.6,.03,"#4a3627")}},piano(l){E(l,0,0,-.35,1.45,1.2,.35,"#1b1e22"),E(l,0,.68,-.08,1.45,.08,.3,"#1b1e22"),E(l,0,.76,-.05,1.25,.02,.16,"#f7f5ee");for(let p=0;p<9;p++)E(l,-.54+p*.135,.78,-.09,.05,.015,.09,"#111");E(l,0,0,.45,.75,.48,.32,"#3a2a20")},drum(l){E(l,0,.05,0,.5,.5,.4,"#a3242b");for(let[p,A,tt]of[[-.45,.15,.5],[.45,.15,.45],[-.2,-.05,.75],[.2,-.05,.75]])E(l,p,tt-.02,A,.3,.2,.3,"#a3242b"),E(l,p,tt+.18,A,.3,.02,.3,"#f3f1ec");for(let p of[-.65,.65])E(l,p,0,-.2,.03,1.1,.03,"#8a9094"),E(l,p,1.1,-.2,.42,.02,.42,"#d9b23c")},shoot(l){E(l,0,0,-1,2.1,2.3,.04,oe(l,["#e9e6df","#8fa7b0","#c9b39a"])),E(l,0,0,-.3,2.1,.012,1.4,oe(l,["#e9e6df","#8fa7b0","#c9b39a"]));for(let p of[-1,1])E(l,p,0,.5,.04,1.7,.04,"#22262a"),E(l,p,1.65,.45,.5,.5,.16,"#22262a"),C(l,p,1.69,.365,.42,.42,.01,"#fffaf0");E(l,0,0,1,.05,1.3,.05,"#22262a"),E(l,0,1.3,1,.16,.12,.2,"#111")},rail(l){E(l,0,1.45,0,1.5,.04,.04,"#2b2f32");for(let p of[-.74,.74])E(l,p,0,0,.04,1.45,.04,"#2b2f32"),E(l,p,0,0,.05,.04,.5,"#2b2f32");for(let p=0;p<9;p++)E(l,-.62+p*.155,.55+p%3*.08,0,.07,.88-p%3*.08,.42,["#efe6d6","#33507a","#a8553f","#5f7a68","#d9b9b0","#2b2f32","#c79a55"][(p+(l[5]*7|0))%7])},dummy(l){let p=oe(l,["#a8553f","#33507a","#5f7a68","#d9b9b0"]);E(l,0,0,0,.45,.04,.45,"#d3d1cb"),E(l,0,.04,0,.06,.75,.06,"#8a9094"),E(l,0,.6,0,.4,.5,.26,p),E(l,0,1.05,0,.44,.42,.24,p),E(l,0,1.5,0,.16,.24,.18,"#efe6d6")},drape(l){E(l,0,2.35,0,2.2,.05,.05,"#5a3a22");for(let p=0;p<9;p++)E(l,-.96+p*.24,.1,p%2*.06,.22,2.26,.08,[["#a8553f","#c06a52"],["#5f7a68","#76917f"],["#d9c7a8","#c9b48f"],["#33507a","#48699a"]][l[5]*4|0][p%2])},gifts(l){E(l,0,0,-.12,2,2,.05,"#b98a5b");for(let p=0;p<4;p++){E(l,0,.2+p*.46,.02,2,.04,.32,"#d9b98c");for(let A=0;A<6;A++)E(l,-.8+A*.32,.24+p*.46,.02,.16+(A+p)%3*.05,.12+(A*3+p)%4*.06,.18,["#f0b7a0","#a7c7cf","#efe6d6","#c9d6a0","#d9b9d6","#e0a63a"][(A+p*2)%6])}},gifttable(l){E(l,0,.75,0,1.6,.05,.9,"#d9b98c");for(let p of[-.7,.7])E(l,p,0,0,.06,.75,.8,"#8a5a35");for(let p=0;p<8;p++)E(l,-.6+p%4*.4,.8,p>3?.22:-.22,.26,.05+p%3*.07,.2,["#f0b7a0","#a7c7cf","#efe6d6","#c9d6a0"][p%4])},table(l){E(l,0,.72,0,1.7,.05,.9,"#8a5a35");for(let p of[-.75,.75])E(l,p,0,0,.07,.72,.8,"#4a3627");for(let p=0;p<6;p++)for(let A=0;A<2;A++)E(l,-.6+p%3*.6,.77+A*.07,p>2?.22:-.22,.3-A*.04,.065,.22,V(l,p+A*5))},sofa2(l){let p=$("ch",oe(l,["#8a9a8a","#a8755f","#6f7f92"]));for(let A of[-1,1])E(l,0,.1,A*.72,1.8,.34,.5,p),E(l,0,.44,A*.92,1.8,.4,.12,p);E(l,0,.32,0,.9,.05,.5,"#a9805a"),E(l,0,0,0,.7,.32,.3,"#5a4030")},pod(l){for(let p of[-1,1])for(let A of[-.62,.62])E(l,A,.7,p*.36,1.2,.04,.66,"#e9e4d8"),E(l,A,.86,p*.12,.52,.32,.03,"#1b2024"),C(l,A,.89,p*.137,.47,.26,.004,"#bcd9ea"),E(l,A,.74,p*.4,.4,.02,.14,"#c5ccd0"),E(l,A,.42,p*.95,.46,.08,.44,"#30363c"),E(l,A,.5,p*1.16,.44,.5,.06,"#30363c"),E(l,A,0,p*.95,.06,.42,.06,"#777");E(l,0,.5,0,2.46,.7,.04,oe(l,["#6f8f7f","#8f9aa5","#c79a75"]));for(let p of[-1.2,1.2])E(l,p,0,0,.05,.7,1.3,"#8a9094")},meet(l){E(l,0,.72,0,1.9,.05,.95,"#8a6a4a"),E(l,0,0,0,1.1,.72,.3,"#5a4030");for(let p of[-.6,.1,.7])for(let A of[-.72,.72])wt(l,p-.05,A,"#33383b",A>0?3:4);E(l,.2,.77,0,.3,.02,.2,"#fff")},rates(l){E(l,0,0,0,1.6,1.05,.5,"#25407a"),E(l,0,1.05,0,1.66,.05,.56,"#efece4"),E(l,0,1.85,0,1.5,.7,.06,"#111");for(let p of[-.036,.036])for(let A=0;A<5;A++)C(l,-.4,1.93+A*.12,p,.35,.05,.006,"#ffd36a"),C(l,.2,1.93+A*.12,p,.3,.05,.006,"#ff7a5a");for(let p of[-.7,.7])E(l,p,1.1,0,.04,.75,.04,"#8a9094")},pillar(l){E(l,0,0,0,.55,l[7],.55,"#cfcdc7"),E(l,0,.2,0,.58,.9,.58,"#d9b23c"),E(l,0,.5,0,.585,.12,.585,"#22262a"),E(l,0,1.7,0,.57,.5,.57,"#25407a")},bay(l){E(l,0,0,0,2.6,.006,.1,"#d9b23c"),l[5]<.4&&E(l,0,0,-1,.1,.006,2,"#d9b23c")}},vt=0;for(let l of U){vt++%60===0&&(yield);{let p=kt[o][l[8]==null?l[6]:l[8]];Mt=p?p.lk:_f}if(st[l[0]])st[l[0]](l);else if(l[0]==="till")E(l,0,0,0,2.2,1.02,.56,$("ct",oe(l,["#8a5a35","#3a4247","#d9d2c4"]))),E(l,0,1.02,0,2.3,.05,.62,"#efece4"),E(l,.55,1.07,0,.36,.28,.06,"#1b2024"),E(l,-.5,1.07,0,.5,.2,.34,"#cfd8da");else if(l[0]==="rack"){E(l,0,0,0,2.2,2.05,.06,"#6b4a33");for(let p=0;p<4;p++){E(l,0,.12+p*.5,.12,2.2,.04,.3,"#8a5a35");for(let A=0;A<6;A++)E(l,-.92+A*.37,.16+p*.5,.12,.3,.2+(l[5]*97+A*3+p*5|0)%4*.05,.22,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#efe6d6","#7a5a8a","#2f3a3f"][(l[5]*61+A*2+p*3|0)%7])}}else if(l[0]==="sofa"){let p=$("ch",oe(l,["#6b4a3a","#3f5a4c","#8a3f35","#4a5568"]));E(l,0,0,0,1.9,.44,.44,p),E(l,0,.44,-.18,1.9,.5,.1,p)}else if(l[0]==="low")E(l,0,0,0,1.9,.8,.42,"#ded8cb"),E(l,0,.8,0,1.94,.04,.46,"#a9805a"),E(l,-.5,.84,0,.3,.34,.2,"#5a7f52");else if(l[0]==="shade"){E(l,0,0,0,.06,2.5,.06,"#3a3f42");for(let p=0;p<5;p++)E(l,0,2.25+p*.09,0,2.5-p*.5,.1,2.5-p*.5,oe(l,["#efe6d6","#d9713c","#4f7f66"]))}else if(l[0]==="food"){let p=$("tb",oe(l,ke)),A=$("ch",0);E(l,0,.7,0,.85,.06,.85,p),E(l,0,0,0,.1,.7,.1,"#333");for(let tt of[-1,1]){if(A){wt(l,tt*.75,0,A,tt<0?2:1);continue}E(l,tt*.75,0,0,.42,.45,.42,oe(l,["#2f3a3f","#b5533c","#5c7a5a"])),E(l,tt*.95,.45,0,.05,.45,.42,"#3a3030")}}else if(l[0]==="shop"){E(l,0,0,0,1.9,1.7,.5,"#e8e6e0");for(let p=0;p<3;p++)E(l,0,.25+p*.5,0,1.8,.32,.6,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#d98aa8"][(l[5]*5+p|0)%5])}else l[0]==="care"?(E(l,0,.35,0,.6,.15,.6,"#22262a"),E(l,0,0,0,.12,.35,.12,"#999"),E(l,-.28,.5,0,.1,.7,.55,"#22262a"),E(l,1,.8,0,.06,1.2,.8,"#dfeaf0"),E(l,.9,.7,0,.35,.06,.9,"#c9a882")):l[0]==="gym"?(E(l,0,0,0,1.8,.06,1.2,"#28415c"),E(l,0,.3,.2,.9,.12,.3,"#9c2f2f")):(E(l,0,.68,0,1.3,.05,.65,oe(l,["#d9c7a8","#efefec","#a9805a"])),E(l,-.55,0,0,.06,.68,.55,"#666"),E(l,.55,0,0,.06,.68,.55,"#666"),E(l,0,.38,.7,.45,.08,.45,"#30363c"),E(l,0,.46,.9,.45,.45,.06,"#30363c"),l[0]==="desk"&&E(l,0,.73,-.1,.5,.34,.04,"#1b2024"))}if(s)for(let l of U){let p=(tt,xt,ut,Tt,ft)=>{if(Sn()>ft)return;let yt=Math.cos(l[4]),it=Math.sin(l[4]),Pt=l[1]+tt*yt-xt*it,Ft=l[3]+tt*it+xt*yt;l[6]>=0&&(ye(o,x(Pt),g(Ft))||{}).i!==l[6]||Ni[o].push({x:Pt,y:u,z:Ft,yaw:-l[4]+ut,sit:Tt,...Bn(Sn)})},A=Math.PI/2;if(/^(till|bar|cakes|belt|case|rates|salad)$/.test(l[0]))p(-.35,.78,0,0,.9),p(-.35,-.95,Math.PI,0,.4);else if(l[0]==="food")p(-.75,0,-A,1,.42),p(.75,0,A,1,.42);else if(l[0]==="high")p(-.68,0,-A,1,.4);else if(l[0]==="round")p(-.52,0,-A,1,.4),p(.52,0,A,1,.4);else if(l[0]==="booth")p(-.25,-.68,Math.PI,1,.45),p(.25,.68,0,1,.45);else if(l[0]==="long")for(let tt of[-.8,0,.8])p(tt,.68,0,1,.3),p(tt,-.68,Math.PI,1,.3);else if(l[0]==="play")p(-.8,0,-A,1,.6),p(.8,0,A,1,.6);else if(l[0]==="pc")p(0,.3,0,1,.5);else if(l[0]==="desk")p(0,.7,0,1,.5);else if(l[0]==="class")p(0,.7,0,1,.55);else if(l[0]==="pod")for(let tt of[-.62,.62])p(tt,.95,0,1,.5),p(tt,-.95,Math.PI,1,.5);else/^(books2|aisle)$/.test(l[0])&&p(0,.85,0,0,.06)}for(let[l,p]of[[_e,Bt.inst],[Nn,Zs],[dt,as],[K,si]]){let A=new Map;for(let tt of l){let xt=Math.floor(tt[0]/24)+","+Math.floor(tt[2]/24);(A.get(xt)||A.set(xt,[]).get(xt)).push(tt)}for(let tt of A.values()){let xt=new Li(L,p,tt.length),ut=new In,Tt=new ji,ft=qe(0,1,0),yt=new Ds;tt.forEach((it,Pt)=>{ut.compose(qe(it[0],it[1],it[2]),Tt.setFromAxisAngle(ft,-it[3]),qe(it[4],it[5],it[6])),xt.setMatrixAt(Pt,ut),xt.setColorAt(Pt,p===Zs?m(it[7]):m(it[7]).lerp(Je,p===Bt.inst?.07:.3)),yt.expandByPoint(qe(it[0],it[1],it[2]))}),xt.receiveShadow=p!==Zs,xt.boundingSphere=yt.getBoundingSphere(new yr),xt.boundingSphere.radius+=3,_.add(xt),dn.push([xt,o,150,xt.boundingSphere.center])}}}if(yield,Ji){let o=Ji.l,_=Te[o],u=y[o]+.06,v=Ji.a,T=Ji.w,R=Ji.d,j=N?40:60,X=document.createElement("canvas"),w=X.getContext("2d"),U=new Ne,Z=new Ne,J=new Ne,lt=new Ne,mt=new Ne,Et=m("#1b1e20"),ot=xs(77);X.width=T*2*j,X.height=R*2*j,w.scale(j,j),w.translate(T,R),w.fillStyle="#cd7650",w.fillRect(-T,-R,T*2,R*2),w.fillStyle="#a5a29b",w.fillRect(1.8,3.3,T,R);for(let dt=0;dt<5e3;dt++)w.fillStyle=ot()<.5?"#0000000c":"#ffffff0c",w.fillRect((ot()*2-1)*T,(ot()*2-1)*R,.05+ot()*.3,.05+ot()*.3);let St=(dt,K,C,q,V,B)=>{w.save(),w.translate(K,C),w.rotate(q),w.fillStyle=B,w.font=`italic 800 ${V}px system-ui,sans-serif`,w.textAlign="center",w.textBaseline="middle",w.fillText(dt,0,0),w.restore()},_t=(dt,K,C,q,V,B,Y,wt=U,Mt=0)=>{let $=Ai(dt,K);wt.box($[0],$[1],C,q,v+Mt,V,B,m(Y))},Gt=(dt,K,C,q)=>{pn[o].push([...Ai(dt,K),...Ai(C,q)])},xe=(dt,K,C,q,V,B,Y,wt=q)=>{let Mt=Ai(K,C),$=14,H=(vt,l)=>[Mt[0]+Math.cos(vt*6.2832/$)*l,Mt[1]+Math.sin(vt*6.2832/$)*l],st=m(Y);for(let vt=0;vt<$;vt++){let l=H(vt,q),p=H(vt+1,q),A=H(vt,wt),tt=H(vt+1,wt),xt=(vt+.5)*6.2832/$;dt.quad([l[0],V,l[1]],[p[0],V,p[1]],[tt[0],B,tt[1]],[A[0],B,A[1]],[Math.cos(xt),0,Math.sin(xt)],st)}dt.flat(Array.from({length:$*2},(vt,l)=>H(l>>1,wt)[l&1]),[],B,!0,st)},Dt=(dt,K,C)=>{_t(dt,K,.09,.09,u,u+C,"#1b1e20")},be=(dt,K,C,q,V,B,Y=!0)=>{let wt=Ai(dt,K),Mt=Ai(C,q),$=Math.hypot(C-dt,q-K),H=Math.max(1,Math.round($/3.3));if(Z.quad([wt[0],V,wt[1]],[Mt[0],V,Mt[1]],[Mt[0],B,Mt[1]],[wt[0],B,wt[1]],[Math.sin(v),0,Math.cos(v)],Je),B>u+2){for(let st=0;st<=H;st++)Dt(dt+(C-dt)*st/H,K+(q-K)*st/H,B-u);U.beam([wt[0],B,wt[1]],[Mt[0],B,Mt[1]],.06,Et)}Y&&Gt(dt,K,C,q)};for(let[dt,K,C,q]of Ji.at){let Mt=(H,st,vt,l,p)=>{w.fillStyle=p,C?w.fillRect(dt+st,K+H,l-st,vt-H):w.fillRect(dt+H,K+st,vt-H,l-st)};C&&(w.fillStyle="#cd7650",w.fillRect(dt-6.1/2-1.5,K-13.41/2-1.9,6.1+3,13.41+3.3)),Mt(-13.41/2,-6.1/2,13.41/2,6.1/2,"#2d4c7c"),Mt(-2.13,-6.1/2,2.13,6.1/2,"#4a93cf");for(let H of[-1,1])Mt(H<0?-13.41/2:13.41/2-.05,-6.1/2,H<0?-13.41/2+.05:13.41/2,6.1/2,"#fff"),Mt(-13.41/2,H<0?-6.1/2:6.1/2-.05,13.41/2,H<0?-6.1/2+.05:6.1/2,"#fff"),Mt(H*2.13-.05/2,-6.1/2,H*2.13+.05/2,6.1/2,"#fff"),Mt(H<0?-13.41/2:2.13,-.05/2,H<0?-2.13:13.41/2,.05/2,"#fff"),St("HYPRGROUND",C?dt:dt+H*(13.41/2+.8),C?K+H*(13.41/2+.7):K,C?H<0?Math.PI:0:-H*Math.PI/2,.8,"#f0d9c8");let $=C?[[dt-3.35,K],[dt+3.35,K]]:[[dt,K-3.35],[dt,K+3.35]];be(...$[0],...$[1],u+.06,u+.88);for(let H of $)_t(...H,.1,.1,u,u+.96,"#1b1e20"),_t(...H,C?.5:.1,C?.1:.5,u,u+.05,"#1b1e20");_t(dt,K,C?6.7:.05,C?.05:6.7,u+.85,u+.91,"#f4f4f0"),_t(dt,K,C?.06:.055,C?.055:.06,u,u+.86,"#f4f4f0")}let Xt=new Qi(X);Xt.colorSpace=di,Xt.anisotropy=S.capabilities.getMaxAnisotropy();let _e=new Ne,E=[Ai(-T,R),Ai(T,R),Ai(T,-R),Ai(-T,-R)].map(dt=>[dt[0],u-.01,dt[1]]);_e.quad(...E,[0,1,0],Je,[[0,0],[1,0],[1,1],[0,1]]),_.add(_e.mesh(de(Xt),!1));let oe=(dt,K,C,q,V,B,Y)=>{_t((dt+C)/2,(K+q)/2,Math.max(.16,Math.abs(C-dt)),Math.max(.16,Math.abs(q-K)),u-.05,u+V,B,Y),Gt(dt,K,C,q)};oe(-T,-R,-3,-R,2.3,"#b98d78",J),oe(-3,-R,T,-R,2.3,"#94473d",U),oe(T,3.5,T,R,2.3,"#94473d",U),oe(-T,3,-T,R,1.1,"#b98d78",J),be(-T,-R,-T,R,u+.02,u+3.2),be(T,-R,T,3.5,u+.02,u+3.2),be(-T,R,3.7,R,u+.02,u+3.2),be(6.7,R,T,R,u+.02,u+3.2),be(-T,-R,T,-R,u+2.3,u+3.6),be(1.7,-R,1.7,3,u+.02,u+3.2);for(let dt of[-5.6,2.6])be(-T,dt,-.6,dt,u+.02,u+3.2);_t(13.3,7,5,4.8,u-.02,u+2.6,"#94473d"),_t(13.3,9.43,1,.06,u,u+2.1,"#2b2f32");for(let[dt,K]of[[[10.8,4.6],[15.8,4.6]],[[15.8,4.6],[15.8,9.4]],[[15.8,9.4],[10.8,9.4]],[[10.8,9.4],[10.8,4.6]]])Gt(...dt,...K);_t(6.5,4.2,6.6,.22,u-.02,u+2.4,"#c9a591",J),Gt(3.2,4.2,9.8,4.2),_t(6.8,10.4,2.6,.65,u,u+1.05,"#8a5a35"),_t(6.8,10.4,2.7,.75,u+1.05,u+1.1,"#efece4"),_t(7.5,10.4,.36,.06,u+1.1,u+1.4,"#1b2024");for(let dt=0;dt<4;dt++)_t(5.85+dt*.22,10.45,.17,.03,u+1.14,u+1.36,["#e0a63a","#3f7fb5","#c9473f","#5a9a5a"][dt]),_t(5.85+dt*.22,10.45,.04,.03,u+1.1,u+1.15,"#1b1e20");for(let dt of[-.9,0,.9]){let K=Ai(6.8+dt,10.4);Rn[o].push([K[0],K[1],.42])}let ke=(dt,K,C)=>{xe(U,dt,K,.42,u+.12,u+.4,"#c79a62"),xe(U,dt,K,.36,u+.4,u+.46,"#efe6d6");for(let V=-3;V<=3;V++){let B=C+V*.42;_t(dt+Math.cos(B)*.4,K+Math.sin(B)*.4,.06,.16,u+.4,u+.86-Math.abs(V)*.05,"#b98a52",U,B)}let q=Ai(dt,K);Rn[o].push([q[0],q[1],.42])};ke(4.3,6.2,Math.PI),ke(4.4,7.7,Math.PI*.85),ke(8.5,6.7,0),_t(6.5,5.1,2.2,.8,u+.1,u+.44,"#8f9a94"),_t(6.5,4.7,2.2,.2,u+.44,u+.9,"#8f9a94");for(let dt of[-.7,.7]){let K=Ai(6.5+dt,5);Rn[o].push([K[0],K[1],.5])}xe(U,6.5,6.9,.5,u+.36,u+.42,"#8a5a35"),xe(U,6.5,6.9,.1,u,u+.36,"#3a3f42");{let dt=Ai(6.5,6.9);Rn[o].push([dt[0],dt[1],.5])}for(let[dt,K,C]of[[3.5,5,.55],[9.5,5,.6],[10.3,8.7,.45],[2.5,12.9,.55],[15.2,12.9,.6],[.4,-12.9,.5],[15.2,-12.8,.6]]){xe(U,dt,K,.22,u,u+.5,"#e0dbd0",.3);let q=Ai(dt,K);Xi[o].push([q[0],u+.5+C*.55,q[1],C]),Rn[o].push([q[0],q[1],.36])}for(let[dt,K,C]of[[1.3,-9.7,1],[1.3,-1.5,1],[1.3,6.7,1],[13.6,-9,1],[-7.3,11.9,0]]){_t(dt,K,C?.42:2,C?2:.42,u+.4,u+.46,"#a9754a");for(let q of[-.8,.8])_t(dt+(C?0:q),K+(C?q:0),C?.36:.06,C?.06:.36,u,u+.4,"#2b2f32");for(let q of[-.7,0,.7]){let V=Ai(dt+(C?0:q),K+(C?q:0));Rn[o].push([V[0],V[1],.24])}}for(let[dt,K]of[[1.3,1.4],[14.6,-6]]){_t(dt,K,.4,.6,u,u+.42,"#2f78b8"),_t(dt,K,.42,.62,u+.42,u+.5,"#f4f4f0");let C=Ai(dt,K);Rn[o].push([C[0],C[1],.3])}for(let[dt,K,C]of[[-T,-5.6,1],[-T,2.6,1],[1.7,-5.6,0],[1.7,2.6,0],[T,-R,-1],[T,1.5,-1],[-T,-R,1],[-T,R,1]]){_t(dt,K,.13,.13,u,u+6.2,"#1b1e20");for(let q of C?[C]:[-1,1])_t(dt+q*.45,K,.8,.5,u+6.15,u+6.25,"#2b2f32"),_t(dt+q*.5,K,.6,.4,u+6.12,u+6.15,"#fff6dc",lt)}{let dt=document.createElement("canvas");dt.width=1024,dt.height=128;let K=dt.getContext("2d");K.fillStyle="#1b1e20",K.fillRect(0,0,1024,128),K.fillStyle="#f3efe6",K.font="italic 800 78px system-ui,sans-serif",K.textAlign="center",K.textBaseline="middle",K.fillText("HYPRGROUND PICKLEBALL",512,68,980);let C=new Qi(dt);C.colorSpace=di,C.anisotropy=4;let q=(V,B,Y,wt,Mt)=>{let $=Ai(V-Mt*Y/2,B),H=Ai(V+Mt*Y/2,B),st=Y/8;mt.quad([$[0],wt,$[1]],[H[0],wt,H[1]],[H[0],wt+st,H[1]],[$[0],wt+st,$[1]],[-Math.sin(v)*Mt,0,Math.cos(v)*Mt],Je,[[0,0],[1,0],[1,1],[0,1]])};_t(5.2,R,4,.1,u+2.7,u+3.25,"#1b1e20");for(let V of[3.2,7.2])Dt(V,R,3.25);q(5.2,R+.06,4,u+2.725,1),q(5.2,R-.06,4,u+2.725,-1),q(6.5,4.33,4.4,u+1.45,1),q(6.5,4.07,4.4,u+1.45,-1),_.add(mt.mesh(new Ei({map:C,vertexColors:!0,toneMapped:!1}),!1,!1))}_.add(U.mesh(Bt.plain),J.mesh(Bt.brick),lt.mesh(Bt.glow,!1,!1));let Nn=Z.mesh(Bt.net,!1,!1);Nn.renderOrder=2,_.add(Nn)}if(yield,s)for(let o=0;o<M;o++){let _=Si.find(ot=>ot.t===o)||Si.find(ot=>ot.f===o);if(!_)continue;let u=_.t===o?_.hi:_.lo,v=null;for(let ot=1.8;ot<9&&!v;ot+=.4)for(let St=0;St<16&&!v;St++){let _t=u[0]+Math.cos(St*.3927)*ot,Gt=u[1]+Math.sin(St*.3927)*ot;Wi(o,_t,Gt,.9)&&(v=[_t,Gt])}if(!v)continue;Mi[o].push([v[0],v[1],1.1]);for(let ot of[-.45,0,.45])Rn[o].push([v[0]+ot,v[1],.2]);let T=document.createElement("canvas");T.width=384,T.height=640;let R=T.getContext("2d");R.fillStyle="#f6f5f0",R.fillRect(0,0,384,640),R.fillStyle="#17201f",R.fillRect(0,0,384,74),R.fillStyle="#ffd24a",R.font="800 40px system-ui,sans-serif",R.textBaseline="middle",R.fillText("Level "+e.levels[o].name,18,39);let j=[80,160,990,1500],X=Math.min(364/(j[2]-j[0]),545/(j[3]-j[1])),w=ot=>12+(ot-j[0])*X,U=ot=>84+(ot-j[1])*X,Z=(ot,St)=>{R.beginPath();for(let _t=0;_t<ot.length;_t+=2)_t?R.lineTo(w(ot[_t]),U(ot[_t+1])):R.moveTo(w(ot[_t]),U(ot[_t+1]));R.closePath(),R.fillStyle=St,R.fill()};for(let ot of pe[o])Z(ot[0],"#e2e0d8");for(let ot of pe[o])for(let St of ot[1])Z(St,"#f6f5f0");for(let ot of kt[o])Z(ot.p,ot.r[0]?i.col[ot.r[5]]||"#ccc":"#cfd3d0"),R.strokeStyle="#0004",R.lineWidth=.8,R.stroke();R.fillStyle="#17201f";for(let ot of Vr)ot.l===o&&R.fillRect(w(x(ot.x))-5,U(g(ot.z))-5,10,10);R.fillStyle="#d1342f",R.beginPath(),R.arc(w(x(v[0])),U(g(v[1])),9,0,7),R.fill(),R.strokeStyle="#fff",R.lineWidth=3,R.stroke(),R.fillStyle="#d1342f",R.font="800 22px system-ui,sans-serif",R.fillText("You are here",18,618);let J=new Qi(T);J.colorSpace=di,J.anisotropy=4;let lt=y[o],mt=new Ne,Et=new Ne;mt.box(v[0],v[1],1.16,.12,0,lt,lt+2.1,It);for(let ot of[-1,1])Et.quad([v[0]-ot*.52,lt+.3,v[1]+ot*.066],[v[0]+ot*.52,lt+.3,v[1]+ot*.066],[v[0]+ot*.52,lt+2.03,v[1]+ot*.066],[v[0]-ot*.52,lt+2.03,v[1]+ot*.066],[0,0,ot],Je,[[0,0],[1,0],[1,1],[0,1]]);Te[o].add(mt.mesh(Bt.plain),(ot=>(me.push(ot),ot))(Et.mesh(new Ei({map:J,vertexColors:!0,toneMapped:!1}),!1,!1)))}yield;let Fi=o=>{let _=xs(o*991+5),u=[],v=[],T=[],R=54;for(let X=0;X<R;X++){let w=_()*2-.75,U=_()*Math.PI*2,Z=Math.sqrt(Math.max(.05,1-Math.min(1,w*w))),J=.55+_()*.42,lt=qe(Math.cos(U)*Z*J,vi(w,-.6,1)*.62*J,Math.sin(U)*Z*J),mt=qe(_()-.5,_()-.5,_()-.5).normalize(),Et=qe(_()-.5,_()-.5,_()-.5).cross(mt).normalize(),ot=.3+_()*.16,St=lt.clone().add(qe(0,.35,0)).normalize();for(let[_t,Gt]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let xe=lt.clone().addScaledVector(mt,_t*ot).addScaledVector(Et,Gt*ot);u.push(xe.x,xe.y,xe.z),v.push(St.x,St.y,St.z),T.push((_t+1)/2,(Gt+1)/2)}}let j=new $i;return j.setAttribute("position",new Un(u,3)),j.setAttribute("normal",new Un(v,3)),j.setAttribute("uv",new Un(T,2)),j};yield;let Bs=[Fi(1),Fi(2),Fi(3)],Uo=new br(.55,1,1,6);Uo.translate(0,.5,0);let yf=new Di({map:F.leaf,alphaTest:.4,side:ki}),tm=new Di,pd=["#a9aeb2","#93a09a","#b79f8c","#a3a8b4","#6e5a48"].map(m),em=Kt;yf.onBeforeCompile=o=>{o.uniforms.wt=em,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float wt;varying float lh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
lh=clamp(length(position*vec3(1.,1.5,1.))*.62+position.y*.42,0.,1.2);
#ifdef USE_INSTANCING
{float ph=instanceMatrix[3].x*.37+instanceMatrix[3].z*.29;transformed.xz+=(sin(wt*1.1+ph+position.yx*2.2)*.035+sin(wt*2.7+ph*2.+position.zx*5.)*.014)*(position.y+1.);}
#endif`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float lh;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(vec3(.34,.42,.40),vec3(1.16,1.14,.92),smoothstep(.12,1.,lh));`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)},yield;let nm=["#6b9440","#527f36","#7fa548","#466f31","#8aa850","#5d8a45"].map(m);yield;let im=[0,1].map(o=>{let _=xs(o*77+9),u=[],v=[],T=[];for(let j=0;j<24;j++){let X=_()*6.283,w=_()*1.3-.3,U=Math.sqrt(Math.max(.1,1-w*w))*(.35+_()*.5),Z=qe(Math.cos(X)*U,w*.7,Math.sin(X)*U),J=qe(Math.cos(X+1.57),_()-.5,Math.sin(X+1.57)).normalize(),lt=qe(Math.cos(X)*.5,.9,Math.sin(X)*.5).normalize(),mt=o?.5:.36,Et=Z.clone().add(qe(0,.6,0)).normalize();for(let[ot,St]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let _t=Z.clone().addScaledVector(J,ot*mt).addScaledVector(lt,St*mt);u.push(_t.x,Math.max(-.5,_t.y),_t.z),v.push(Et.x,Et.y,Et.z),T.push((ot+1)/2,(St+1)/2)}}let R=new $i;return R.setAttribute("position",new Un(u,3)),R.setAttribute("normal",new Un(v,3)),R.setAttribute("uv",new Un(T,2)),R}),sm=[F.leaf,F.big].map(o=>{let _=new Di({map:o,alphaTest:.4,side:ki});return _.onBeforeCompile=yf.onBeforeCompile,_}),rm=["#7fa84e","#5f8a3c","#94b85c","#4f7a38"].map(m),vf=new Map,md=(o,_,u,v)=>{for(let T=Math.floor((o-v)/4);T<=Math.floor((o+v)/4);T++)for(let R=Math.floor((u-v)/4);R<=Math.floor((u+v)/4);R++){let j=T*1e3+R,X=vf.get(j);X||vf.set(j,X=[]),X.push([o,_,u,v])}},am=(o,_,u)=>{let v=vf.get(Math.floor(o/4)*1e3+Math.floor(u/4));if(v){for(let T of v)if((o-T[0])**2+(u-T[2])**2+((_-T[1])*1.15)**2<T[3]*T[3])return!0}return!1};function Fo(o,_){for(let R of o)md(R[0],R[1],R[2],R[3]*.95+.2);let u=new In,v=new ji,T=qe(0,1,0);[0,1].forEach(R=>{let j=o.filter((w,U)=>U%5<2?R:!R);if(!j.length)return;let X=new Li(im[R],sm[R],j.length);j.forEach((w,U)=>{u.compose(qe(w[0],w[1],w[2]),v.setFromAxisAngle(T,U*1.7),qe(w[3],w[3],w[3])),X.setMatrixAt(U,u),X.setColorAt(U,rm[U%4])}),X.receiveShadow=!0,_.add(X)})}function gd(o,_,u=!0){if(!o.length)return;for(let X of o)Math.abs(X[0])<260&&Math.abs(X[2])<260&&md(X[0],X[1]+(X.h||X[3]*2),X[2],X[3]*.8);let v=new In,T=new ji,R=qe(0,1,0),j=new Li(Uo,tm,o.length);o.forEach((X,w)=>{let U=X.h||X[3]*1.9,Z=X.h?.13+X[3]*.02:X[3]*.055+.03;v.compose(qe(X[0],X[1],X[2]),T.setFromAxisAngle(R,w),qe(Z,U,Z)),j.setMatrixAt(w,v),j.setColorAt(w,X.h?pd[w%4]:pd[4])}),j.castShadow=u,_.add(j),Bs.forEach((X,w)=>{let U=o.filter((J,lt)=>lt%3===w);if(!U.length)return;let Z=new Li(X,yf,U.length);U.forEach((J,lt)=>{v.compose(qe(J[0],J[1]+(J.h||J[3]*2),J[2]),T.setFromAxisAngle(R,lt*2.4),qe(J[3],J[3]*(.95+Sn()*.3),J[3])),Z.setMatrixAt(lt,v),Z.setColorAt(lt,nm[Sn()*6|0])}),Z.castShadow=u,Z.receiveShadow=!0,_.add(Z)})}yield;for(let o=0;o<M;o++){let _=ka.filter(u=>u[4]===o);if(gd(_,Te[o]),s&&_.length)for(let u of _)for(let v=0;v<7;v++){let T=Sn()*7,R=.8+Sn()*3.2,j=u[0]+Math.cos(T)*R,X=u[2]+Math.sin(T)*R,w=.45+Sn()*.55;Wi(o,j,X,w*.7)&&!$s(o,j,X)&&!(o===2&&Yi(j,X,w))&&(e.levels[o].flats||[]).some(U=>U[0]===1&&!/Pickle/.test(U[2])&&Gi(U[1],x(j),g(X)))&&(Xi[o].push([j,y[o]+w*.5,X,w]),w>.7&&Rn[o].push([j,X,w*.5]))}Fo(Xi[o],Te[o])}yield;let xd=Si.filter(o=>!o.st).reduce((o,_)=>o+Math.ceil(_.run/.4)+1,0),fa=xd?new Li(L,new Di({map:(()=>{let o=document.createElement("canvas");o.width=o.height=64;let _=o.getContext("2d");_.fillStyle="#6a7276",_.fillRect(0,0,64,64),_.fillStyle="#3f4649";for(let v=2;v<64;v+=4)_.fillRect(0,v,64,2);_.fillStyle="#ffd24a",_.fillRect(0,0,5,64),_.fillRect(0,0,64,3),_.fillRect(0,61,64,3);let u=new Qi(o);return u.colorSpace=di,u})()}),xd):null;fa&&(fa.frustumCulled=!1,I.add(fa)),yield,Si.filter(o=>o.st).forEach(o=>{let _=[],u=new ci,v=new Ne,T=new Ne,R=y[o.f],j=Math.ceil(o.rise/.172),X=o.an,w=(St,_t,Gt)=>[o.x+o.dx*St-o.dz*_t,Gt,o.z+o.dz*St+o.dx*_t],U=o.run/2,Z=o.w/2,J=m(o.hedge?"#b4b9b8":"#c9c5bb"),lt=m("#4b5054");for(let St=0;St<j;St++){let _t=w(-U+(St+.5)*o.run/j,0,0),Gt=R+(St+1)*o.rise/j;if(v.box(_t[0],_t[2],o.run/j*1.12,o.w,X,Gt-(o.hedge?.045:.09),Gt,J),o.hedge)for(let xe of[-.6,-.2,.2,.6]){let Dt=w(-U+(St+.5)*o.run/j,xe,0);v.box(Dt[0],Dt[2],o.run/j*1,.02,X,Gt,Gt+.004,m("#7d8482"))}}for(let St of[-1,1]){v.beam(w(-U,St*Z,R+.02),w(U,St*Z,R+o.rise-.12),.16,m("#8f918c")),v.beam(w(-U,St*Z,R+1.05),w(U,St*Z,R+o.rise+1),.055,lt);for(let _t=0;_t<=1.001;_t+=1/Math.max(2,Math.round(o.run/1.5)))v.beam(w(-U+o.run*_t,St*Z,R+o.rise*_t),w(-U+o.run*_t,St*Z,R+o.rise*_t+1.02),.045,lt);if(!o.hedge)T.quad(w(-U,St*Z,R+.15),w(U,St*Z,R+o.rise+.1),w(U,St*Z,R+o.rise+.97),w(-U,St*Z,R+1),[-o.dz*St,0,o.dx*St],Je);else for(let _t=-.02;_t<1;_t+=.085)for(let Gt of[.35,1.05]){let xe=w(-U+o.run*_t+.3,St*(Z+(Gt<1?.5:.75)),0);_.push([xe[0],R+o.rise*_t+Gt+.1,xe[2],.62+_t*37%1*.2])}}Fo(_,u);{let St=w(-U-.3,Z+(o.hedge?1.5:.75),0);v.box(St[0],St[2],.05,.05,0,R,R+1.25,lt)}u.add(v.mesh(Bt.plain));let mt=T.mesh(Bt.net,!1,!1);mt&&(mt.renderOrder=2,u.add(mt)),u.l=[o.f,o.t],o.g=u,I.add(u);let Et=(St,_t)=>{let Gt=w(St,_t,0);return[Gt[0],Gt[2]]},ot=Math.min(U,-U+o.run*Math.min(1,2.5/o.rise));for(let St of[-Z-.1,Z+.1])pn[o.f].push([...Et(-U-.3,St),...Et(ot,St)]),pn[o.t].push([...Et(U-.4,St),...Et(U+.3,St)]);pn[o.f].push([...Et(ot,-Z-.1),...Et(ot,Z+.1)]),pn[o.t].push([...Et(U-.4,-Z-.1),...Et(U-.4,Z+.1)]),za(o.f,["stairs","Up to Level "+e.levels[o.t].name,o.hedge?"Centre Court":"Tree houses"],...(St=>[St[0],R+1.25,St[2]])(w(-U-.3,Z+(o.hedge?1.5:.75),0)),.95,Math.atan2(-o.dx,-o.dz),!0)}),yield,Si.filter(o=>!o.st).forEach(o=>{let _=new ci,u=new Ne,v=new Ne,T=[-o.dz,0,o.dx],R=(Xt,_e,E)=>[o.x+o.dx*Xt+T[0]*_e,E,o.z+o.dz*Xt+T[2]*_e],j=y[o.f],X=y[o.t],w=o.run/2,U=o.w/2,Z=m("#aab2b5"),J=m("#1c1e20");u.quad(R(-w,-U-.15,j-.27),R(-w,U+.15,j-.27),R(w,U+.15,X-.75),R(w,-U-.15,X-.75),[-o.dx*.4,-.9,-o.dz*.4],m("#8b8f8e"));for(let Xt of[-1,1]){let _e=Xt*(U+.15),E=Xt*U,oe=[T[0]*Xt,0,T[2]*Xt];u.quad(R(-w,_e,j-.27),R(w,_e,X-.75),R(w,_e,X+.25),R(-w,_e,j+.25),oe,Z),u.quad(R(-w,_e,j+.25),R(w,_e,X+.25),R(w,E,X+.25),R(-w,E,j+.25),[0,1,0],Z),u.quad(R(-w,E,j),R(w,E,X),R(w,E,X+.25),R(-w,E,j+.25),[-oe[0],0,-oe[2]],Z);let ke=Xt*(U+.07);v.quad(R(-w,ke,j+.25),R(w,ke,X+.25),R(w,ke,X+.95),R(-w,ke,j+.95),oe,Je);for(let[Nn,dt,K,C]of[[-w-1,-w,j,j],[-w,w,j,X],[w,w+1,X,X]]){v.quad(R(Nn,ke,K+.1),R(dt,ke,C+.1),R(dt,ke,C+.95),R(Nn,ke,K+.95),oe,Je),u.quad(R(Nn,ke-.05,K+1),R(dt,ke-.05,C+1),R(dt,ke+.05,C+1),R(Nn,ke+.05,K+1),[0,1,0],J);for(let q of[-1,1])u.quad(R(Nn,ke+q*.05,K+.92),R(dt,ke+q*.05,C+.92),R(dt,ke+q*.05,C+1),R(Nn,ke+q*.05,K+1),[T[0]*q,0,T[2]*q],J)}}for(let[Xt,_e]of[[-w-.5,j],[w+.5,X]])u.quad(R(Xt-.5,-U,_e+.03),R(Xt+.5,-U,_e+.03),R(Xt+.5,U,_e+.03),R(Xt-.5,U,_e+.03),[0,1,0],m("#c3cacc"));let lt=new Ne;for(let[Xt,_e]of[[-w-.02,j],[w+.02,X]]){lt.quad(R(Xt-.05,-U,_e+.036),R(Xt+.05,-U,_e+.036),R(Xt+.05,U,_e+.036),R(Xt-.05,U,_e+.036),[0,1,0],m("#ffd24a"));for(let E of[-.3,-.15,0,.15,.3])u.quad(R(Xt-.9*Math.sign(-Xt),E-.02,_e+.034),R(Xt-.12*Math.sign(-Xt),E-.02,_e+.034),R(Xt-.12*Math.sign(-Xt),E+.02,_e+.034),R(Xt-.9*Math.sign(-Xt),E+.02,_e+.034),[0,1,0],m("#8c9599"))}for(let Xt of[-1,1]){let _e=Xt*(U+.015);lt.quad(R(-w,_e,j+.2),R(w,_e,X+.2),R(w,_e,X+.235),R(-w,_e,j+.235),[T[0]*-Xt,0,T[2]*-Xt],m("#e9f6ff"))}for(let[Xt,_e,E,oe]of[[-w-1.1,o.f,["up","Up to Level "+e.levels[o.t].name,o.belt?"Travelator":"Escalator"],-1],[w+1.1,o.t,["down","Down to Level "+e.levels[o.f].name,o.belt?"Travelator":"Escalator"],1]]){let ke=R(Xt,0,0),Nn=y[_e],dt=ge(_e,x(ke[0]),g(ke[2])),K=Math.atan2(o.dx*oe,o.dz*oe),C=Math.min(dt?dt-.3:99,Nn+3),q=Math.min(Nn+2.3,C-.34);za(_e,E,ke[0],q,ke[2],1.7,K,!1);let V=-K;u.box(ke[0]-Math.sin(K)*.025,ke[2]-Math.cos(K)*.025,1.74,.045,V,q-.015,q+.334,m("#17201f"));for(let B of[-.8,.8]){let Y=R(Xt,B*.98,0);dt?u.box(Y[0],Y[2],.03,.03,V,q+.33,dt-.27,m("#3a3f42")):u.box(Y[0],Y[2],.06,.06,V,Nn,q+.3,m("#3a3f42"))}}_.add(u.mesh(Bt.plain),lt.mesh(Bt.glow,!1,!1));let mt=v.mesh(Bt.glass,!1,!1);mt.renderOrder=3,_.add(mt),_.l=[o.f,o.t],o.g=_,I.add(_);let Et=-w+o.run*vi(1-2.6/o.rise,0,.5)-.1,ot=U+.42,St=y[o.t],_t=new Ne,Gt=new Ne,xe=(Xt,_e)=>{let E=R(Xt,_e,0);return[E[0],E[2]]};for(let[Xt,_e]of[[[Et,-ot],[w-.1,-ot]],[[Et,ot],[w-.1,ot]],[[Et,-ot],[Et,ot]]]){let E=xe(...Xt),oe=xe(..._e),ke=Math.hypot(oe[0]-E[0],oe[1]-E[1]),Nn=Math.atan2(oe[1]-E[1],oe[0]-E[0]);Gt.quad([E[0],St+.1,E[1]],[oe[0],St+.1,oe[1]],[oe[0],St+1.05,oe[1]],[E[0],St+1.05,E[1]],[Math.sin(Nn),0,-Math.cos(Nn)],Je),_t.box((E[0]+oe[0])/2,(E[1]+oe[1])/2,ke,.06,Nn,St+1.05,St+1.11,It),_t.box((E[0]+oe[0])/2,(E[1]+oe[1])/2,ke,.1,Nn,St,St+.1,At);for(let dt of[E,oe])_t.box(dt[0],dt[1],.06,.06,Nn,St,St+1.08,It);pn[o.t].push([...E,...oe])}let Dt=Gt.mesh(Bt.net,!1,!1);Dt.renderOrder=2,Te[o.t].add(Dt,_t.mesh(Bt.plain));let be=Math.min(w,-w+o.run*Math.min(1,2.85/o.rise));for(let Xt of[-U-.2,U+.2])pn[o.f].push([...xe(-w-1,Xt),...xe(be,Xt)]),pn[o.t].push([...xe(w-.1,Xt),...xe(w+1,Xt)]);pn[o.f].push([...xe(be,-U-.2),...xe(be,U+.2)])}),yield;let Mf=[];if(s&&s.canopy){let o=s.canopy.map(u=>[f(u[0]),d(u[1])]),_=[o.reduce((u,v)=>u+v[0],0)/4,o.reduce((u,v)=>u+v[1],0)/4];for(let u of[0,2]){let v=(o[u][0]+_[0])/2,T=(o[u][1]+_[1])/2,R=s.top-1.3,j=new Ne,X=new Ne;j.box(v,T,.1,.1,0,R+.15,s.top+3,m("#d9dcda")),j.box(v,T,.5,.5,.4,R-.1,R+.3,m("#c9cdcb")),jn.add(j.mesh(Bt.plain));for(let U=0;U<6;U++){let Z=U*Math.PI/3;X.box(Math.cos(Z)*1.9,Math.sin(Z)*1.9,3.5,.26,Z,0,.03,m("#4a4e50")),X.box(Math.cos(Z)*3.56,Math.sin(Z)*3.56,.2,.27,Z,0,.035,m("#e9c33a"))}let w=new ci;w.add(X.mesh(Bt.plain)),w.position.set(v,R,T),jn.add(w),Mf.push(w)}}yield,Yl(),yield;let _d=new In,yd=new ji,om=new In().makeScale(0,0,0);function Ga(o){if(!fa)return;let _=Math.max(0,Math.min(.2,o-(Ga.t||0)));Ga.t=o;let u=0;for(let v of Si){if(v.st)continue;v.off+=_*.62*v.way;let T=Math.ceil(v.run/.4)+1,R=T*.4;yd.setFromAxisAngle(qe(0,1,0),-v.an);for(let j=0;j<T;j++){let X=((j*.4+v.off)%R+R)%R,w=X/v.run;!v.g.visible||w>1?fa.setMatrixAt(u++,om):(_d.compose(qe(v.x+v.dx*(X-v.run/2),y[v.f]+v.rise*w-(v.belt?.13:.16),v.z+v.dz*(X-v.run/2)),yd,qe(v.belt?.41:.38,.2,v.w-.04)),fa.setMatrixAt(u++,_d))}}fa.instanceMatrix.needsUpdate=!0}Ga(0),yield;let Er=null,lm=null,Va=null,cm=(o,_,u)=>{if(!Er||yn&&yn.stuck>2.5)return null;let v=null;for(let T of Er.V1)if(T.lp.l===o&&Math.abs(T.x-_)<4&&Math.abs(T.z-u)<4){v=v||[];let R=Math.cos(T.an),j=Math.sin(T.an);if(T.bike)v.push([T.x,T.z,.5]);else for(let X of[-1.45,0,1.45])v.push([T.x+R*X,T.z+j*X,.92])}return v},vd=[],Md=new Ei({color:"#f3f0e4"}),bf=[];function*hm(o){yield;let _=new Ne,u=new Ne,v=new Ne,T={},R=m("#f3f3ee"),j=K=>T[K]||(T[K]=new Ne),X=o.roads.map((K,C)=>{let q=b(K[4]),V=[];for(let Mt=0;Mt<q.length;Mt+=2)V.push([q[Mt],q[Mt+1]]);let B=0,Y=[0];for(let Mt=1;Mt<V.length;Mt++)Y.push(B+=Math.hypot(V[Mt][0]-V[Mt-1][0],V[Mt][1]-V[Mt-1][1]));let wt=V.map((Mt,$)=>{let H=V[Math.max(0,$-1)],st=V[Math.min(V.length-1,$+1)],vt=Math.hypot(st[0]-H[0],st[1]-H[1])||1;return[-(st[1]-H[1])/vt,(st[0]-H[0])/vt]});return{i:C,n:K[0],w:K[1],lanes:K[2],one:K[3],P:V,at:Y,L:B,nr:wt}});yield;let w=(K,C,q)=>{let V=1;for(;V<K.at.length-1&&K.at[V]<C;)V++;let B=vi((C-K.at[V-1])/(K.at[V]-K.at[V-1]||1),0,1),Y=K.P[V-1],wt=K.P[V],Mt=[K.nr[V-1][0]+(K.nr[V][0]-K.nr[V-1][0])*B,K.nr[V-1][1]+(K.nr[V][1]-K.nr[V-1][1])*B];return[Y[0]+(wt[0]-Y[0])*B+Mt[0]*q,Y[1]+(wt[1]-Y[1])*B+Mt[1]*q,Math.atan2(wt[1]-Y[1],wt[0]-Y[0])]};yield;let U=(K,C,q,V=-1)=>X.some(B=>B.i!==V&&B.P.some((Y,wt)=>{if(!wt)return!1;let Mt=B.P[wt-1],$=B.w/2+q;if(K<Mt[0]-$&&K<Y[0]-$||K>Mt[0]+$&&K>Y[0]+$||C<Mt[1]-$&&C<Y[1]-$||C>Mt[1]+$&&C>Y[1]+$)return!1;let H=Y[0]-Mt[0],st=Y[1]-Mt[1],vt=vi(((K-Mt[0])*H+(C-Mt[1])*st)/(H*H+st*st||1),0,1);return Math.hypot(K-Mt[0]-H*vt,C-Mt[1]-st*vt)<B.w/2+q}));yield;let Z=(K,C,q,V,B,Y,wt=0,Mt=1e9)=>{for(let $=1;$<C.P.length;$++){let H=C.P[$-1],st=C.P[$],vt=C.nr[$-1],l=C.nr[$],p=(tt,xt,ut)=>[tt[0]+xt[0]*ut,B,tt[1]+xt[1]*ut],A=[p(H,vt,q),p(st,l,q),p(st,l,V),p(H,vt,V)];K.quad(...A,[0,1,0],Y,A.map(tt=>[tt[0],tt[2]]))}};yield;let J=b(o.pave);_.flat(J,[],-.1,!0,m("#b9b5aa"));for(let[K,C]of o.land)j(C===1?"road":"grass").flat(b(K),[],C===0?-.085:-.1,!0,m(["#79a552","#c3a277","#b7b894"][C]));yield;for(let K of X){Z(_,K,-K.w/2-1.9,K.w/2+1.9,-.08,m("#c9c4b8")),Z(u,K,-K.w/2,K.w/2,-.055+K.i*.0015,m("#6c6f72"));let C=K.w/2,q=(K.w-.8)/K.lanes;for(let V=1;V<K.L-1;V+=2){let B=(Y,wt,Mt)=>{let $=w(K,V,Y),H=w(K,Math.min(K.L,V+wt),Y),st=($[0]+H[0])/2,vt=($[1]+H[1])/2;if(U(st,vt,.6,K.i))return;let l=[-Math.sin($[2])*Mt,Math.cos($[2])*Mt];v.quad([$[0]-l[0],-.015,$[1]-l[1]],[H[0]-l[0],-.015,H[1]-l[1]],[H[0]+l[0],-.015,H[1]+l[1]],[$[0]+l[0],-.015,$[1]+l[1]],[0,1,0],R)};if(K.w>6&&(B(-C+.4,2.05,.06),B(C-.4,2.05,.06)),Math.round(V)%7<2)for(let Y=1;Y<K.lanes;Y++)B(-C+.4+q*Y,2.6,.07)}}yield;let lt=[f(o.lights[0]),d(o.lights[1])],mt=X.filter(K=>K.w>10);for(let K of mt){let C=1e9,q=0;for(let $=0;$<K.L;$+=2){let H=w(K,$,0),st=Math.hypot(H[0]-lt[0],H[1]-lt[1]);st<C&&(C=st,q=$)}K.stop=q-19;let V=w(K,K.stop+1.5,0),B=[Math.cos(V[2]),Math.sin(V[2])],Y=[-B[1],B[0]],wt=($,H,st,vt)=>{let l=(p,A)=>[V[0]+B[0]*p+Y[0]*A,-.012,V[1]+B[1]*p+Y[1]*A];v.quad(l($,st),l(H,st),l(H,vt),l($,vt),[0,1,0],R)};wt(-.3,.2,-K.w/2+.5,K.w/2-.5);for(let $=-K.w/2+.6;$<K.w/2-.5;$+=1.1)wt(1.6,4.6,$,$+.55);let Mt=w(K,K.stop+2,-K.w/2-1.1);_.box(Mt[0],Mt[1],.16,.16,0,-.1,5.6,It),_.box(Mt[0]+Y[0]*2.2,Mt[1]+Y[1]*2.2,.12,4.6,V[2],5.5,5.62,It);for(let $ of[1.8,4.2])_.box(Mt[0]+Y[0]*$,Mt[1]+Y[1]*$,.3,.38,V[2],4.7,5.5,m("#181b1d"));K.sig=[Mt[0]+Y[0]*4.2-B[0]*.22,Mt[1]+Y[1]*4.2-B[1]*.22]}yield;let Et=mt.map(K=>{let C=new yi(new qs(.17,8,6),new Ei({color:"#28d35c",toneMapped:!1}));return C.position.set(K.sig[0],5.2,K.sig[1]),I.add(C),C});yield;let ot=new Ne,St=new Ne,_t=o.near.map(K=>{let C=b(K[0]),q=C.length/2,V=K[1],B=[0,1,2,3].map($=>[C[$*2],C[$*2+1]]),Y=[B.reduce(($,H)=>$+H[0],0)/4,B.reduce(($,H)=>$+H[1],0)/4];for(let $=0;$<q;$++){let H=B[$],st=B[($+1)%q],vt=qe((H[0]+st[0])/2-Y[0],0,(H[1]+st[1])/2-Y[1]).normalize();ot.quad([H[0],-.1,H[1]],[st[0],-.1,st[1]],[st[0],V,st[1]],[H[0],V,H[1]],[vt.x,0,vt.z],K[2]?m("#f0e6d2"):Je),vd.push([H[0],H[1],st[0],st[1]])}if(K[2]){let $=Math.hypot(B[1][0]-B[0][0],B[1][1]-B[0][1])>=Math.hypot(B[2][0]-B[1][0],B[2][1]-B[1][1]),H=$?B:[B[1],B[2],B[3],B[0]],st=H.map(Ft=>[Y[0]+(Ft[0]-Y[0])*1.08,Y[1]+(Ft[1]-Y[1])*1.08]),vt=(Ft,Zt,te)=>[Ft[0]+(Zt[0]-Ft[0])*te,Ft[1]+(Zt[1]-Ft[1])*te],l=vt(H[0],H[3],.5),p=vt(H[1],H[2],.5),A=Math.hypot(H[3][0]-H[0][0],H[3][1]-H[0][1]),tt=Math.hypot(p[0]-l[0],p[1]-l[1]),xt=Math.min(.45,A/2/tt),ut=vt(l,p,xt),Tt=vt(l,p,1-xt),ft=V+A*.24,yt=m("#b9694a"),it=(Ft,Zt)=>[Ft[0],Zt,Ft[1]],Pt=(Ft,Zt)=>{let te=qe((Ft[0]+Zt[0])/2-Y[0],0,(Ft[1]+Zt[1])/2-Y[1]).normalize();return[te.x*.45,.89,te.z*.45]};St.quad(it(st[0],V),it(st[1],V),it(Tt,ft),it(ut,ft),Pt(st[0],st[1]),yt),St.quad(it(st[2],V),it(st[3],V),it(ut,ft),it(Tt,ft),Pt(st[2],st[3]),yt),St.tri(it(st[1],V),it(st[2],V),it(Tt,ft),Pt(st[1],st[2]),[0,0],[A,0],[A/2,5],yt),St.tri(it(st[3],V),it(st[0],V),it(ut,ft),Pt(st[3],st[0]),[0,0],[A,0],[A/2,5],yt)}else _.flat(C,[],V,!0,m("#c9cac6")),_.box(Y[0],Y[1],5,4,.1,V,V+2.5,ht[1]);let wt=B.map($=>$[0]),Mt=B.map($=>$[1]);return[Math.min(...wt)-3,Math.min(...Mt)-3,Math.max(...wt)+3,Math.max(...Mt)+3]});yield;let Gt=o.pave,xe=o.land.map(K=>K[0]),Dt=(K,C,q)=>!(s.suites&&Math.hypot(K-f(s.suites.sign[0]),C-d(s.suites.sign[1]))<9.5)&&!U(K,C,q)&&!Gi(Gt,x(K),g(C))&&!_t.some(V=>K>V[0]-q&&K<V[2]+q&&C>V[1]-q&&C<V[3]+q),be=[],Xt=[];yield;for(let K of X)if(K.w>=8&&K.L>60)for(let C=4,q=0;C<K.L;C+=10.5,q++)for(let V of K.one&&K.w>10?[-1,1]:[-1,1]){let B=w(K,C+Sn()*3,V*(K.w/2+3.8));if(Dt(B[0],B[1],1.6)&&!xe.some((Y,wt)=>o.land[wt][1]===0&&Gi(Y,x(B[0]),g(B[1])))&&be.push([B[0],-.1,B[1],1.9+Sn()*1.3]),q%3===1&&V<0){let Y=w(K,C,-(K.w/2+1));U(Y[0],Y[1],.4)||Xt.push([Y[0],Y[1],Y[2]])}}yield;let _e=xs(99);for(let K of o.woods){let C=b(K),q=C.filter((H,st)=>!(st%2)),V=C.filter((H,st)=>st%2),B=Math.min(...q),Y=Math.max(...q),wt=Math.min(...V),Mt=Math.max(...V),$=(Y-B)*(Mt-wt)/(N?85:52);for(let H=0;H<$;H++){let st=B+_e()*(Y-B),vt=wt+_e()*(Mt-wt);Gi(C,st,vt)&&Dt(st,vt,4)&&be.push([st,-.1,vt,2.6+_e()*2.4])}}yield;let E=b(o.pave),oe=[f(513+(-113*.685+1.1)/.192),d(763+(213*.685+38.7)/.192)];be.push([oe[0],-.1,oe[1],6.5]),_.flat(Array.from({length:48},(K,C)=>C%2?oe[1]+Math.sin((C>>1)*Math.PI/12)*17.5:oe[0]+Math.cos((C>>1)*Math.PI/12)*17.5),[],-.03,!0,m("#8fae66")),yield;let ke=new ci;if(gd(be,ke,!0),I.add(ke),yield,Xt.length){let K=new Li(L,new Di({color:"#7c8488"}),Xt.length*2),C=new Li(L,Md,Xt.length),q=new In,V=new ji,B=qe(0,1,0);Xt.forEach((Y,wt)=>{let Mt=[-Math.sin(Y[2]),Math.cos(Y[2])];V.setFromAxisAngle(B,-Y[2]),q.compose(qe(Y[0],4.4,Y[1]),V,qe(.14,9,.14)),K.setMatrixAt(wt*2,q),q.compose(qe(Y[0]+Mt[0]*1.2,8.9,Y[1]+Mt[1]*1.2),V,qe(.1,.1,2.5)),K.setMatrixAt(wt*2+1,q),q.compose(qe(Y[0]+Mt[0]*2.2,8.82,Y[1]+Mt[1]*2.2),V,qe(.3,.08,.9)),C.setMatrixAt(wt,q)}),I.add(K,C)}yield;for(let K=0;K<o.stops.length;K+=2){let C=f(o.stops[K]),q=d(o.stops[K+1]),V=K?Math.PI/2:0;_.box(C,q,5,1.9,V,2.5,2.65,m("#2f7d6b")),_.box(C,q,3.6,.5,V,.35,.45,m("#a9805a"));for(let B of[-2.2,2.2])_.box(C+Math.cos(V)*B,q+Math.sin(V)*B,.1,.1,V,-.1,2.5,It)}yield;let Nn=new Set,dt=[];for(let K of X)if(K.n&&!(Nn.has(K.n)&&!/Bestari|Multimedia/.test(K.n))&&!dt.some(C=>C[0]===K.n)){Nn.add(K.n),dt.push([K.n]);let C=document.createElement("canvas");C.width=512,C.height=64;let q=C.getContext("2d");q.font="700 44px system-ui",q.textAlign="center",q.textBaseline="middle",q.lineWidth=9,q.lineJoin="round",q.strokeStyle="#ffffffe6",q.strokeText(K.n,256,33),q.fillStyle="#26323a",q.fillText(K.n,256,33);let V=new Qi(C);V.colorSpace=di,V.anisotropy=8;let B=new yi(new Ia(56,7),new Ei({map:V,transparent:!0,depthWrite:!1,toneMapped:!1})),Y=w(K,K.L*(/Sepang/.test(K.n)?.5:.56),0);B.rotation.set(-Math.PI/2,0,-Y[2],"YXZ"),B.rotation.set(-Math.PI/2,0,0),B.rotateZ(-Y[2]),B.position.set(Y[0],.25,Y[1]),B.renderOrder=5,B.an=Y[2],bf.push(B),I.add(B)}return yield,I.add(...[_.mesh(Bt.wall),u.mesh(Bt.road,!1),v.mesh(Bt.plain,!1),ot.mesh(O(F.tower)),St.mesh(Bt.tile),...Object.entries(T).map(([K,C])=>C.mesh(Bt[K],!1))].filter(Boolean)),{cars(K,C){let q=[];for(let H of X)if(H.w>=7&&H.L>90&&H.i!==13)for(let st=0;st<H.lanes;st++){let vt=(H.w-.8)/H.lanes,l=!H.one&&st>=H.lanes/2,p=-H.w/2+.4+vt*(st+.5),A=[];for(let tt=Sn()*40;tt<H.L-8;tt+=26+Sn()*75)A.push({q:H,off:p,back:l,s:tt,v:9,bike:Sn()<.24,top:(H.w>10?13:8)*(.8+Sn()*.35)});A.sort((tt,xt)=>xt.s-tt.s),A.forEach((tt,xt)=>{tt.row=A}),q.push(...A)}let V=q.filter(H=>!H.bike),B=q.filter(H=>H.bike),Y=K(V.map(()=>[0,-.05,0,0]),I),wt=C(B.map(()=>[0,-.05,0,0]),I);if(!Y)return;V.forEach((H,st)=>{H.n=st}),B.forEach((H,st)=>{H.n=st});let Mt=[...new Set(q.map(H=>H.row))],$=0;Va=H=>{$=($+H)%34;let st=vt=>/Multimedia/.test(vt.n)?$<14:$>17&&$<31;Et.forEach((vt,l)=>vt.material.color.set(st(mt[l])?"#28d35c":"#ff3b30"));for(let vt of Mt){vt.sort((l,p)=>p.s-l.s);for(let l=0;l<vt.length;l++){let p=vt[l],A=p.q,tt=l?vt[l-1].s-7.5:1e9;A.stop>0&&!st(A)&&p.s<=A.stop-2.4&&(tt=Math.min(tt,A.stop-2.4));let xt=tt-p.s,ut=xt<1?0:Math.min(p.top,xt*.9);p.v+=vi(ut-p.v,-9*H,3.5*H),xt<.4&&(p.v=0),p.s+=Math.max(0,p.v)*H,p.s>A.L-1&&vt[vt.length-1].s>14?(p.s=0,p.v=p.top):p.s>A.L-1&&(p.s=A.L-1);let Tt=w(A,p.back?A.L-p.s:p.s,p.off);(p.bike?wt:Y)(p.n,Tt[0],-.05,Tt[1],Tt[2]+(p.back?Math.PI:0))}}Y.done(),wt&&wt.done()},Va(.02)}}}if(yield,s){yield;let o=new Ne,_=new Ne,u=new Ne,v=new Ne,T=m("#c27a56"),R=m("#34363b");yield;for(let[C,q]of s.roofs){let[V,B,Y,wt]=C.map(xt=>[f(xt[0]),d(xt[1])]),Mt=(xt,ut)=>[xt[0]+(ut[0]-xt[0])*.27,xt[1]+(ut[1]-xt[1])*.27],$=Mt(V,Y),H=Mt(B,wt),st=(xt,ut)=>[(xt[0]+ut[0])/2,(xt[1]+ut[1])/2],vt=st($,Y),l=st(H,wt),p=q+.35,A=q+3.3,tt=(xt,ut)=>[xt[0]+(xt[0]-ut[0])*.1,xt[1]+(xt[1]-ut[1])*.1];for(let[xt,ut]of[[tt($,vt),tt(H,l)],[tt(Y,vt),tt(wt,l)]]){let Tt=Math.hypot(ut[0]-xt[0],ut[1]-xt[1]),ft=Math.hypot(xt[0]-vt[0],xt[1]-vt[1]),yt=Math.hypot(ft,3.4),it=qe(xt[0]-vt[0],0,xt[1]-vt[1]).normalize().multiplyScalar(.55);o.quad([xt[0],p-.3,xt[1]],[ut[0],p-.3,ut[1]],[l[0],A,l[1]],[vt[0],A,vt[1]],[it.x,.83,it.z],T,[[0,0],[Tt,0],[Tt,yt],[0,yt]]);let Pt=Math.max(1,Math.round(Tt/6.7));for(let Ft=0;Ft<=Pt;Ft++){let Zt=Ft/Pt,te=[xt[0]+(ut[0]-xt[0])*Zt,xt[1]+(ut[1]-xt[1])*Zt],Lt=[vt[0]+(l[0]-vt[0])*Zt,vt[1]+(l[1]-vt[1])*Zt],re=(ut[0]-xt[0])/Tt*.42,Se=(ut[1]-xt[1])/Tt*.42;o.quad([te[0]-re,p-.22,te[1]-Se],[te[0]+re,p-.22,te[1]+Se],[Lt[0]+re,A+.1,Lt[1]+Se],[Lt[0]-re,A+.1,Lt[1]-Se],[it.x,.83,it.z],R)}}for(let[xt,ut,Tt]of[[$,Y,vt],[H,wt,l]]){let ft=qe(xt[1]-ut[1],0,ut[0]-xt[0]).normalize();_.tri([xt[0],p,xt[1]],[ut[0],p,ut[1]],[Tt[0],A,Tt[1]],[ft.x,0,ft.z],[0,0],[8,0],[4,3],ht[0])}{let xt=Math.hypot(B[0]-V[0],B[1]-V[1]),ut=Math.max(1,Math.round(xt/6.7)),Tt=Math.atan2(B[1]-V[1],B[0]-V[0]),ft=Math.hypot($[0]-V[0],$[1]-V[1]),yt=(Ft,Zt)=>[V[0]+(B[0]-V[0])*Ft+($[0]-V[0])*Zt,V[1]+(B[1]-V[1])*Ft+($[1]-V[1])*Zt],it=q+.34,Pt=[yt(0,0),yt(1,0),yt(1,1),yt(0,1)];_.quad(...Pt.map(Ft=>[Ft[0],it,Ft[1]]),[0,1,0],m("#cbc3b6"),Pt);{let Ft=yt(.5,0);_.box(Ft[0],Ft[1],xt,.16,Tt,q-.3,it+.85,ht[0])}for(let Ft=0;Ft<=ut;Ft++){let Zt=yt(Ft/ut,.5);if(_.box(Zt[0],Zt[1],.16,ft,Tt,it,it+1.25,ht[0]),Ft<ut&&Ft%2===0){let te=yt((Ft+.16)/ut,.72);_.box(te[0],te[1],1.5,1.2,Tt,it,it+1.5,ht[1])}}}}yield;for(let[C,q]of s.caps){if(!C)continue;let V=b(C),B=V.length/2,Y=0,wt=0;for(let Mt=0;Mt<B;Mt++)Y+=V[Mt*2]/B,wt+=V[Mt*2+1]/B;for(let Mt=0;Mt<B;Mt++){let $=[V[Mt*2],V[Mt*2+1]],H=(Mt+1)%B,st=[V[H*2],V[H*2+1]],vt=qe(($[0]+st[0])/2-Y,0,($[1]+st[1])/2-wt).normalize().multiplyScalar(.5),l=Math.hypot(st[0]-$[0],st[1]-$[1]),p=[$[0],q-.2,$[1]],A=[st[0],q-.2,st[1]];o.tri(p,A,[Y,q+3.1,wt],[vt.x,.85,vt.z],[0,0],[l,0],[l/2,6],T)}}yield;{let C=s.canopy.map(H=>[f(H[0]),d(H[1])]),q=[C.reduce((H,st)=>H+st[0],0)/4,C.reduce((H,st)=>H+st[1],0)/4],V=s.top+1.2,B=C.map(H=>[q[0]+(H[0]-q[0])*.52,q[1]+(H[1]-q[1])*.52]),Y=m("#f4f3ee"),wt=m("#8d918d");for(let H=0;H<4;H++){let st=(H+1)%4,vt=qe((C[H][0]+C[st][0])/2-q[0],0,(C[H][1]+C[st][1])/2-q[1]).normalize().multiplyScalar(.4);_.quad([C[H][0],V,C[H][1]],[C[st][0],V,C[st][1]],[B[st][0],V+4,B[st][1]],[B[H][0],V+4,B[H][1]],[vt.x,.9,vt.z],Y),_.quad([B[H][0],V+3.2,B[H][1]],[B[st][0],V+3.2,B[st][1]],[B[st][0],V+4.3,B[st][1]],[B[H][0],V+4.3,B[H][1]],[vt.x*2.5,0,vt.z*2.5],m("#59605f"));for(let l=0;l<4;l++){let p=l/4,A=C[H][0]+(C[st][0]-C[H][0])*p,tt=C[H][1]+(C[st][1]-C[H][1])*p,xt=A+(q[0]-A)*.04,ut=tt+(q[1]-tt)*.04,Tt=!1;for(let ft=0;ft<14&&!Tt;ft++)Tt=[4,5,6].every(yt=>!fr(xt,ut,.55).some(it=>ye(yt,x(it[0]),g(it[1])))&&!ds(yt,xt,ut,.5)),Tt||(xt+=(q[0]-xt)*.06,ut+=(q[1]-ut)*.06);if(Tt){_.box(xt,ut,.8,.8,0,y[4],V+.3,m("#e9e7e1"));for(let Pt of[4,5,6])Mi[Pt].push([xt,ut,.8]),Rn[Pt].push([xt,ut,.52]);let ft=l/4,yt=[B[H][0]+(B[st][0]-B[H][0])*ft,V+3.5,B[H][1]+(B[st][1]-B[H][1])*ft],it=[xt,V-.1,ut];u.beam(it,yt,.22,wt),u.beam([xt,V-1.3,ut],[yt[0],yt[1]-1.4,yt[2]],.16,wt);for(let Pt=.125;Pt<1;Pt+=.125){let Ft=[xt+(yt[0]-xt)*(Pt-.06),V-1.3+3.5*(Pt-.06),ut+(yt[2]-ut)*(Pt-.06)],Zt=[xt+(yt[0]-xt)*Pt,V-.1+3.6*Pt,ut+(yt[2]-ut)*Pt];u.beam(Ft,Zt,.09,wt)}}}{let l=C[H],p=C[st],A=.16;v.quad([l[0],V-A,l[1]],[p[0],V-A,p[1]],[B[st][0],V+4-A,B[st][1]],[B[H][0],V+4-A,B[H][1]],[-vt.x,-.9,-vt.z],m("#79828a"));for(let tt=.1;tt<1;tt+=.15){let xt=(ut,Tt)=>[ut[0]+(Tt[0]-ut[0])*tt,V-A-.1+4*tt,ut[1]+(Tt[1]-ut[1])*tt];u.beam(xt(l,B[H]),xt(p,B[st]),.1,wt)}}}_.quad(...B.map(H=>[H[0],V+4.3,H[1]]),[0,1,0],Y,B);let Mt=new Ne;Mt.quad(...B.map(H=>[q[0]+(H[0]-q[0])*.8,V+4.12,q[1]+(H[1]-q[1])*.8]),[0,-1,0],m("#dfeaf0"),B),v.quad(...B.map(H=>[H[0],V+4.15,H[1]]),[0,-1,0],m("#5a6268"),B);let $=Mt.mesh(Bt.glow,!1,!1);$.material=Bt.sky2=Bt.glow.clone(),jn.add($)}yield;{let C=s.glassbox.map(Mt=>[f(Mt[0]),d(Mt[1])]),q=y[5]+.3,V=(Mt,$)=>[(Mt[0]+$[0])/2,(Mt[1]+$[1])/2],B=V(C[0],C[1]),Y=V(C[3],C[2]),wt=m("#5d6f82");o.quad([C[0][0],q,C[0][1]],[C[3][0],q,C[3][1]],[Y[0],q+1.7,Y[1]],[B[0],q+1.7,B[1]],[-.3,.9,0],wt),o.quad([C[1][0],q,C[1][1]],[C[2][0],q,C[2][1]],[Y[0],q+1.7,Y[1]],[B[0],q+1.7,B[1]],[.3,.9,0],wt)}if(yield,jn.add(o.mesh(Bt.tile),_.mesh(Bt.wall),u.mesh(Bt.dark,!1,!1),v.mesh(Bt.dark,!1,!1)),yield,s.suites){let C=s.suites,q=Math.cos(C.a),V=Math.sin(C.a),B=(ft,yt)=>[f(C.o[0]+ft*q-yt*V),d(C.o[1]+ft*V+yt*q)],Y=new Ne,wt=new Ne,Mt=new Ne,$=[],H=m("#cfccc4"),st=m("#f1ece2"),vt=m("#c4beb2"),l=22,p=(ft,yt,it,Pt,Ft,Zt,te)=>{let Lt=Math.hypot(it[0]-yt[0],it[1]-yt[1]);ft.quad([yt[0],Pt,yt[1]],[it[0],Pt,it[1]],[it[0],Ft,it[1]],[yt[0],Ft,yt[1]],Zt,te,[[0,0],[Lt,0],[Lt,Ft-Pt],[0,Ft-Pt]])},A=(ft,yt)=>[0,1,2,3,4].every(it=>!Qe(it,x(ft),g(yt))||!ye(it,x(ft),g(yt))&&!ds(it,ft,yt,.8)&&!Vr.some(Pt=>Pt.l===it&&Math.hypot(Pt.x-ft,Pt.z-yt)<3.2)),tt=(ft,yt,it,Pt=-.1,Ft=l)=>{Mt.box(ft,yt,it,it,C.a,Pt,Ft,H);for(let Zt=0;Zt<5;Zt++)y[Zt]>=Pt-.2&&(Mi[Zt].push([ft,yt,it*.75]),Rn[Zt].push([ft,yt,it*.6]))};for(let[ft,yt,it,Pt,Ft,Zt,te,Lt]of C.blocks){let re=[B(ft,it),B(yt,it),B(yt,Pt),B(ft,Pt)],Se=B((ft+yt)/2,(it+Pt)/2),Ye=te?wt:Y;for(let le=0;le<4;le++){let Ee=re[le],gn=re[(le+1)%4],Kn=qe((Ee[0]+gn[0])/2-Se[0],0,(Ee[1]+gn[1])/2-Se[1]),Ke=Math.hypot(gn[0]-Ee[0],gn[1]-Ee[1]),jt=qe(gn[1]-Ee[1],0,Ee[0]-gn[0]).normalize();if(jt.dot(Kn)<0&&jt.negate(),p(Ye,Ee,gn,Ft,Zt,[jt.x,0,jt.z],Je),!Lt)continue;let at=Math.max(1,Math.round(Ke/3.4)),ne=(He,ee,en)=>[Ee[0]+(gn[0]-Ee[0])*He+jt.x*ee,en,Ee[1]+(gn[1]-Ee[1])*He+jt.z*ee];for(let He=0;He<at;He++){let ee=He/at,en=(He+1)/at,Ve=ee+(en-ee)*.72;Mt.quad(ne(ee,.02,Zt-.1),ne(Ve,.02,Zt-.1),ne(Ve,.75,Zt+3.6),ne(ee,.02,Zt+3.6),[jt.x,.1,jt.z],st),Mt.quad(ne(Ve,.02,Zt-.1),ne(en,.02,Zt-.1),ne(en,.02,Zt+3.6),ne(Ve,.75,Zt+3.6),[jt.x,.1,jt.z],vt)}}Mt.quad(...re.map(le=>[le[0],Zt+(Lt?.4:0),le[1]]),[0,1,0],m("#bdbab2"),re),Mt.quad(...re.map(le=>[le[0],Ft,le[1]]),[0,-1,0],m("#a9a69e"),re)}for(let ft=6;ft<476;ft+=9){let yt=B(ft,-109);$.push([yt[0],46.9,yt[1],.8+ft*7%5*.09])}for(let ft=30;ft<305;ft+=34)for(let yt of[-104,-66]){let it=B(ft,yt);Mt.box(it[0],it[1],.8,.8,C.a,46.8,49.7,H)}let xt=(ft,yt)=>{let it=B(ft[2],ft[3]);Mt.beam([ft[0],-.1,ft[1]],[it[0],l+.1,it[1]],1.1,H);for(let Pt=0;Pt<5;Pt++){let Ft=y[Pt]/l,Zt=ft[0]+(it[0]-ft[0])*Ft,te=ft[1]+(it[1]-ft[1])*Ft;Mi[Pt].push([Zt,te,1]),Rn[Pt].push([Zt,te,.75])}};for(let ft=332;ft<=735;ft+=33.5){let yt=B(ft,78),it=B(ft,70);if(A(...yt)&&xt([...yt,ft,68]),ft>490){let Pt=B(ft,-42);A(...Pt)&&tt(...Pt,.9)}}for(let ft=4;ft<=480;ft+=34)for(let yt of[-109,-58]){let it=B(ft,yt);A(...it)&&tt(...it,.9)}let ut=y[2],Tt=l-ut;for(let ft=30;ft<=302;ft+=34){let yt=B(ft,-20),it=40*r,Pt=6.2,Ft=.55,Zt=8.9,te=1.5;if(!A(...yt))continue;let Lt=new ea;Lt.moveTo(-it/2,0),Lt.lineTo(it/2,0),Lt.lineTo(it/2,Tt),Lt.lineTo(-it/2,Tt),Lt.closePath();let re=new Ra,Se=Pt/2;re.moveTo(-Se+te,Ft),re.lineTo(Se-te,Ft),re.quadraticCurveTo(Se,Ft,Se,Ft+te),re.lineTo(Se,Zt-te),re.quadraticCurveTo(Se,Zt,Se-te,Zt),re.lineTo(-Se+te,Zt),re.quadraticCurveTo(-Se,Zt,-Se,Zt-te),re.lineTo(-Se,Ft+te),re.quadraticCurveTo(-Se,Ft,-Se+te,Ft),Lt.holes.push(re);let Ye=new Pa(Lt,{depth:.7,bevelEnabled:!1,curveSegments:5});Ye.translate(0,0,-.35),Ye.rotateY(Math.PI/2-C.a),Ye.translate(yt[0],ut,yt[1]);let le=Ye.attributes.uv;for(let Ke=0;Ke<le.count;Ke++)le.setXY(Ke,le.getX(Ke),le.getY(Ke));Ye.setAttribute("color",new Un(new Float32Array(Ye.attributes.position.count*3).fill(.86),3));let Ee=new yi(Ye,Bt.raw);Ee.castShadow=Ee.receiveShadow=!0,jn.add(Ee);let gn=B(ft,-40),Kn=B(ft,0);pn[2].push([gn[0],gn[1],Kn[0],Kn[1]]);for(let Ke=-38;Ke<=-2;Ke+=6){let jt=B(ft,Ke);Mi[2].push([jt[0],jt[1],1.2])}for(let Ke of[-37,-3]){let jt=B(ft,Ke);for(let at of[0,1])A(...jt)&&(Mi[at].push([...jt,.7]),Rn[at].push([...jt,.55]));A(...jt)&&Mt.box(jt[0],jt[1],.9,.9,C.a,-.1,ut,H)}for(let Ke=0;Ke<5;Ke++){let jt=B(ft+5+Ke*5.6,-11);ft<300&&Qe(2,x(jt[0]),g(jt[1]))&&Wi(2,jt[0],jt[1],.2)&&($.push([jt[0],ut+.1,jt[1],.55]),Rn[2].push([jt[0],jt[1],.4]))}}{let ft=b(C.plaza),yt=new Ne;yt.flat(ft,[],.02,!0,m("#d9cdb8"));for(let[it,Pt]of[[.28,.2],[.72,.24],[.5,.5],[.24,.78],[.76,.76]]){let Ft=(ft[0]*(1-it)+ft[2]*it)*(1-Pt)+(ft[6]*(1-it)+ft[4]*it)*Pt,Zt=(ft[1]*(1-it)+ft[3]*it)*(1-Pt)+(ft[7]*(1-it)+ft[5]*it)*Pt;yt.flat(Array.from({length:24},(te,Lt)=>Lt%2?Zt+Math.sin((Lt>>1)*Math.PI/6)*1.5:Ft+Math.cos((Lt>>1)*Math.PI/6)*1.5),[],.05,!0,m("#6b5a45"));for(let te of[-.5,.5])$.push([Ft+te,.05,Zt+te*.6,1.15]);Rn[0].push([Ft,Zt,1.3]),Mi[0].push([Ft,Zt,1.6])}jn.add(yt.mesh(Bt.paver,!1))}{let[ft,yt]=[f(C.sign[0]),d(C.sign[1])],it=C.sign[2],Pt=Math.cos(it),Ft=Math.sin(it),Zt=new Ne,te=m("#e2432a"),Lt=m("#8f2015"),re=(Ke,jt)=>[ft+Ke*Pt-jt*Ft,yt+Ke*Ft+jt*Pt],Se=.55,Ye=(Ke,jt,at,ne)=>{let He=re((Ke+jt)/2,0);Zt.box(He[0],He[1],jt-Ke,Se*2,it,at,ne,te)};for(let Ke=0;Ke<2;Ke++){let jt=-1.6,at=Ke;for(;jt<6.8;){let ne=[1.5,.8,1.9,1.1][at++%4],He=.1+Ke*1.7,ee=He+1.6;Ye(jt,jt+.09,He,ee),Ye(jt+ne-.09,jt+ne,He,ee),Ye(jt,jt+ne,He,He+.09),Ye(jt,jt+ne,ee-.09,ee),at%3===0&&Ye(jt,jt+ne,He+.75,He+.83),jt+=ne+.06}}{let Ke=re(-3.6,0);Zt.box(Ke[0],Ke[1],3.9,Se*2,it,.1,3.4,te)}let le=document.createElement("canvas");le.width=512,le.height=432;let Ee=le.getContext("2d");Ee.fillStyle="#e2432a",Ee.fillRect(0,0,512,432),Ee.fillStyle="#17140f",Ee.textAlign="center",Ee.font="800 84px 'Courier New',monospace",Ee.fillText("TAMARIND",256,130),Ee.fillText("SQUARE",256,225),Ee.font="700 54px 'Courier New',monospace",Ee.fillText("CYBERJAYA",256,340);let gn=new Qi(le);gn.colorSpace=di;let Kn=new Ne;for(let Ke of[-1,1]){let jt=re(-3.6-Ke*1.9,Ke*(Se+.02)),at=re(-3.6+Ke*1.9,Ke*(Se+.02));Kn.quad([jt[0],.15,jt[1]],[at[0],.15,at[1]],[at[0],3.35,at[1]],[jt[0],3.35,jt[1]],[-Ft*Ke,0,Pt*Ke],Je,[[0,0],[1,0],[1,1],[0,1]])}jn.add(Zt.mesh(Bt.plain),Kn.mesh(new Di({map:gn}),!1));for(let Ke=-6;Ke<8;Ke+=.9){let jt=re(Ke,1.3);$.push([jt[0],-.05,jt[1],.5])}}jn.add(Y.mesh(Bt.suite=O(F.suite,{emissiveMap:F.suiteN,emissive:m("#000")})),wt.mesh(O(F.core)),Mt.mesh(Bt.wall)),Fo($,jn)}yield;{let C={4:13,5:17};for(let q of[4,5]){let V=pe[q].find(l=>l[1].some(p=>Gi(p,420,500)));if(!V)continue;let B=b(V[1].find(l=>Gi(l,420,500))),Y=B.length/2,wt=new Ne,Mt=new Ne,$=[],H=f(420),st=d(510);for(let l=0;l<Y;l++){let p=[B[l*2],B[l*2+1]],A=(l+1)%Y,tt=[B[A*2],B[A*2+1]],xt=Math.hypot(tt[0]-p[0],tt[1]-p[1]);if(xt<8)continue;let ut=(tt[0]-p[0])/xt,Tt=(tt[1]-p[1])/xt,ft=-Tt,yt=ut;(H-p[0])*ft+(st-p[1])*yt<0&&(ft=-ft,yt=-yt);let it=Math.atan2(Tt,ut),Pt=q;for(let Ft=3;Ft<xt-3;Ft+=6.2){let Zt=[4.2,2.8,3.4][Pt++%3],te=[2.4,1.7,2][Pt%3],Lt=p[0]+ut*Ft+ft*(te/2+.12),re=p[1]+Tt*Ft+yt*(te/2+.12),Se=y[q];if(Hi.some(Ee=>Math.hypot(Ee.x-Lt,Ee.z-re)<Ee.out+2.3)||Si.some(Ee=>Ee.f<=q&&Ee.t>=q-1&&Math.hypot(Ee.x-Lt,Ee.z-re)<Ee.run/2+2.5)||pe[q].some(Ee=>Ee[2]==="deck"&&fr(Lt,re,2).some(gn=>Gi(Ee[0],x(gn[0]),g(gn[1]))))||ka.some(Ee=>Math.hypot(Ee[0]-Lt,Ee[2]-re)<1.6))continue;Mt.box(Lt,re,Zt,te,it,Se-.55,Se-.02,m("#cfccc4")),wt.flat([[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([Ee,gn])=>[Lt+ut*Ee*Zt/2+ft*gn*te/2,re+Tt*Ee*Zt/2+yt*gn*te/2]),[],Se,!0,m("#e9cdbd"));for(let[Ee,gn,Kn,Ke]of[[0,1,Zt,.14],[-1,0,.14,te],[1,0,.14,te]])Mt.box(Lt+ut*Ee*Zt/2+ft*gn*te/2,re+Tt*Ee*Zt/2+yt*gn*te/2,Kn,Ke,it,Se-.02,Se+.75,m("#dcd9d2"));let Ye=Lt+ut*Zt*.22,le=re+Tt*Zt*.22;Mt.box(Ye,le,1.15,1.15,it,Se,Se+.6,m("#8d8a83")),Mt.box(Ye,le,.1,.1,it,Se+.6,Se+1.9,m("#7a6a58")),$.push([Ye,Se+1.75,le,1.25],[Ye+.3,Se+2.25,le-.2,1],[Ye,Se+.55,le,.6])}}let vt=new ci;vt.add(...[wt.mesh(Bt.brick,!1),Mt.mesh(Bt.raw)].filter(Boolean)),$.length&&Fo($,vt),Te[q].add(vt)}}yield;for(let[C,q]of[[339,368],[572,449]]){let V=f(C),B=d(q),Y=y[6]+3.2,wt=new Ne,Mt=new Ne,$=m("#6d7579");if(Y>s.top+6)continue;for(let st of[-2.9,0,2.9])wt.beam([V+st,Y,B-2.9],[V+st,Y,B+2.9],.1,$),wt.beam([V-2.9,Y,B+st],[V+2.9,Y,B+st],.1,$);Mt.quad([V-2.9,Y+.06,B-2.9],[V+2.9,Y+.06,B-2.9],[V+2.9,Y+.06,B+2.9],[V-2.9,Y+.06,B+2.9],[0,1,0],Je);for(let st of[-2.9,2.9])for(let vt of[-2.9,2.9]){wt.beam([V+st,y[5],B+vt],[V+st,Y,B+vt],.12,$);for(let l of[5,6])Rn[l].push([V+st,B+vt,.12])}let H=Mt.mesh(Bt.glass,!1,!1);H.renderOrder=3,Te[6].lid.add(wt.mesh(Bt.dark),H)}yield;for(let C of Hi){let q=C.r,V=C.x,B=C.z,Y=C.out,wt=y[2],Mt=y[C.top+1],$=Mt+1.9,H=m("#4b5054"),st=m("#26292b"),vt=(it,Pt,Ft)=>[V+Math.cos(Pt/Ft*6.2832)*it,B+Math.sin(Pt/Ft*6.2832)*it],l=s.bare&&Math.hypot(s.bare[0]-C.u,s.bare[1]-C.v)<6,p=it=>q*1.06+(Y-q*1.06)*it,A=new Ne,tt=new Ne,xt=new Ne,ut=14,Tt=7;for(let it=0;it<ut;it++)for(let Pt=0;Pt<Tt;Pt++){let Ft=Pt/Tt,Zt=(Pt+1)/Tt,te=0,Lt=(at,ne)=>{let He=vt(p(at),it+ne+at*te,ut);return[He[0],wt+($-wt)*at,He[1]]},re=Lt(Ft,0),Se=Lt(Zt,0),Ye=Lt(Zt,1),le=Lt(Ft,1),Ee=qe((re[0]+le[0])/2-V,0,(re[2]+le[2])/2-B).normalize(),gn=(re[1]+Ye[1])/2,Kn=Math.atan2((re[2]+Ye[2])/2-B,(re[0]+Ye[0])/2-V),Ke=Object.keys(C.gate).some(at=>gn>y[at]-.3&&gn<y[at]+2.9&&Math.abs(Math.atan2(Math.sin(Kn-C.gate[at].a),Math.cos(Kn-C.gate[at].a)))<.42);if(A.beam(re,Se,.085,H),Ke)continue;(Pt===3||Pt===Tt-1)&&A.beam(Se,Ye,.06,H),Pt&&tt.quad(re,le,Ye,Se,[Ee.x,0,Ee.z],Je);let jt=l?0:Ft*Ft*1.5;if(Pt&&Sn()<jt){let at=Sn()*3;xt.quad(re,le,Ye,Se,[Ee.x,.3,Ee.z],[m("#a9b56a"),m("#8f9a55"),m("#c3a878"),m("#b8c47c")][Sn()*4|0],[[at,.3],[at+.8,.3],[at+.8,.98],[at,.98]])}}{let it=Array.from({length:ut*2},(te,Lt)=>vt(p(1),Lt>>1,ut)[Lt%2]),Pt=q*1.18,Ft=new Ne,Zt=C.u%7*.2;Ft.box(V,B,Pt,Pt,Zt,Mt-.1,Mt+.55,m("#b7b3aa")),Ft.box(V+Pt*.2,B-Pt*.15,1,1,Zt,Mt+.55,Mt+.8,m("#8b877e"));for(let te=0;te<ut;te+=2)A.beam([...vt(p(1),te,ut)].flatMap((Lt,re)=>re?[$,Lt]:[Lt]),[V+Math.cos(te/ut*6.2832)*Pt*.5,Mt+.4,B+Math.sin(te/ut*6.2832)*Pt*.5],.06,H);if(Te[C.top].lid.add(Ft.mesh(Bt.raw)),!l){let te=[];for(let re=0;re<20;re++){let Se=vt(p(.97)-.1,re+Sn()*.5,20);te.push([Se[0],$-.55+Sn()*.3,Se[1],.62+Sn()*.25])}Fo(te,Te[C.top].lid);let Lt=new Ne;for(let re=0;re<70;re++){let Se=.72+Sn()*.3,Ye=vt(p(Se)+.28,Sn()*40,40),le=wt+($-wt)*Se;Lt.box(Ye[0],Ye[1],.13,.13,Sn()*3,le,le+.12,m(Sn()<.8?"#d98aa8":"#f0c1cf"))}Te[C.top].lid.add(Lt.mesh(Bt.plain,!1))}}let ft=new ci;ft.add(A.mesh(Bt.dark));let yt=tt.mesh(Bt.net,!1,!1);yt.renderOrder=2,ft.add(yt,...[xt.mesh(Bt.vine)].filter(Boolean)),Te[C.top].lid.add(ft);for(let it=2;it<=C.top;it++){let Pt=new ci,Ft=new Ne,Zt=new Ne,te=y[it+1]-y[it],Lt=y[it],re=16,Se=Math.atan2(d(620)-B,f(400)-V),Ye=Math.round((Se+6.2832)/6.2832*re)%re,le=kt[it].find(Ve=>Ve.pav&&Math.hypot(Ve.x-C.u,Ve.y-C.v)<14),Ee=(Ve,Re,Qt,ii,En=Ft)=>En.flat(Array.from({length:re*2},(Ti,kn)=>vt(Ve,kn>>1,re)[kn%2]),[],Re,Qt,ii),gn=new Ne,Kn=Ve=>Array.from({length:32},(Re,Qt)=>vt(Ve,Qt>>1,16)[Qt%2]),Ke=Ve=>Array.from({length:re*2},(Re,Qt)=>vt(Ve,Qt>>1,re)[Qt%2]),jt=1.02;gn.flat(Ke(q),[],Lt+.1,!0,m("#b98f66")),Pt.add(gn.mesh(Bt.wood,!1)),Ft.flat(Ke(q*1.06),[],Lt+te-.12,!1,m("#8f8a80"));for(let Ve=0;Ve<re;Ve++){let Re=vt(q*.96,Ve,re),Qt=vt(q*.96,Ve+1,re),ii=vt(q*1.08,Ve,re),En=vt(q*1.08,Ve+1,re),Ti=qe((Re[0]+Qt[0])/2-V,0,(Re[1]+Qt[1])/2-B).normalize(),kn=[Ti.x,0,Ti.z];Ft.beam([Re[0],Lt+.1,Re[1]],[Re[0],Lt+te-.1,Re[1]],.09,st),Ft.quad([ii[0],Lt+te-.3,ii[1]],[En[0],Lt+te-.3,En[1]],[En[0],Lt+te+.06,En[1]],[ii[0],Lt+te+.06,ii[1]],kn,st),Ft.quad([ii[0],Lt-.04,ii[1]],[En[0],Lt-.04,En[1]],[En[0],Lt+.1,En[1]],[ii[0],Lt+.1,ii[1]],kn,H),!(it===2&&Ve===Ye||it>2&&C.gate[it]&&Ve===C.gate[it].i)&&(Zt.quad([Re[0],Lt+.15,Re[1]],[Qt[0],Lt+.15,Qt[1]],[Qt[0],Lt+te-.3,Qt[1]],[Re[0],Lt+te-.3,Re[1]],kn,Je),Ft.beam([Re[0],Lt+1.05,Re[1]],[Qt[0],Lt+1.05,Qt[1]],.05,st),pn[it].push([Re[0],Re[1],Qt[0],Qt[1]]))}let at=vt(q*.5,Ye+re/2,re),ne=Math.atan2(at[1]-B,at[0]-V)+Math.PI/2,He=le?le.lk:_f;Ft.box(at[0],at[1],q*.85,.55,ne,Lt+.1,Lt+1.12,m(He.ct||"#7a5338")),Ft.box(at[0],at[1],q*.9,.62,ne,Lt+1.12,Lt+1.17,m("#e9e5da")),Rn[it].push([at[0],at[1],.55]);for(let Ve of[-.42,.42]){let Re=vt(q*.52,Ye+Ve*re*.62,re);Ft.box(Re[0],Re[1],.7,.7,ne,Lt+.78,Lt+.83,m(He.tb||"#a9805a")),Ft.box(Re[0],Re[1],.09,.09,ne,Lt+.1,Lt+.78,st),Ft.box(Re[0]+Math.cos(ne)*.62,Re[1]+Math.sin(ne)*.62,.38,.38,ne,Lt+.1,Lt+.54,m(He.ch||"#3a4247")),Rn[it].push([Re[0],Re[1],.4])}{let Ve=Math.cos(ne),Re=Math.sin(ne),Qt=V-at[0],ii=B-at[1],En=Math.hypot(Qt,ii)||1,Ti=(xi,Gn)=>[at[0]+Ve*xi+Qt/En*Gn,at[1]+Re*xi+ii/En*Gn],kn=Ti(q*.28,-.05);Ft.box(kn[0],kn[1],.55,.4,ne,Lt+1.17,Lt+1.56,m("#aeb5b9")),Ft.box(kn[0],kn[1],.57,.1,ne,Lt+1.56,Lt+1.62,m("#22262a"));for(let xi=0;xi<6;xi++)kn=Ti(-q*.3+xi*.16,-.08),Ft.box(kn[0],kn[1],.09,.09,ne,Lt+1.17,Lt+1.29+xi%3*.06,m(xi%2?"#f1ede4":"#c9713a"));let Oi=new Ne;for(let xi of[-.8,0,.8]){let Gn=Ti(xi,-.5),Pi=.34,ri=[Gn[0]+Ve*Pi,Gn[1]+Re*Pi],je=[Gn[0]-Ve*Pi,Gn[1]-Re*Pi],Ze=Math.min(Lt+1.9,Lt+te-1.15);Ft.box(Gn[0]-Qt/En*.03,Gn[1]-ii/En*.03,.74,.04,ne,Ze-.03,Ze+.83,st);let ue=Ve*ii-Re*Qt>0?[je,ri]:[ri,je];Oi.quad([ue[0][0],Ze,ue[0][1]],[ue[1][0],Ze,ue[1][1]],[ue[1][0],Ze+.8,ue[1][1]],[ue[0][0],Ze+.8,ue[0][1]],[Qt/En,0,ii/En],Je,Vt(xi+5|0,xi!==0)),Ft.beam([Gn[0],Ze+.8,Gn[1]],[Gn[0],Lt+te-.12,Gn[1]],.02,st)}Pt.add(Oi.mesh(Q,!1))}let ee=new Ne;if(He.w||He.ct||He.s)for(let Ve=0;Ve<9;Ve++){let Re=vt(q*.84,Ve+.5,9);ee.box(Re[0],Re[1],.09,.09,Ve,Lt+te-.72,Lt+te-.6,zn),Ft.beam([Re[0],Lt+te-.6,Re[1]],[Re[0],Lt+te-.12,Re[1]],.014,st)}for(let Ve=0;Ve<6;Ve++){let Re=vt(q*.66,Ve,6);ee.box(Re[0],Re[1],.24,.24,Ve,Lt+te-.5,Lt+te-.4,zn),Ft.beam([Re[0],Lt+te-.4,Re[1]],[Re[0],Lt+te-.12,Re[1]],.02,st)}Pt.add(Ft.mesh(Bt.plain),ee.mesh(Bt.glow,!1,!1));let en=Zt.mesh(Bt.glass,!1,!1);if(en.renderOrder=3,Pt.add(en),le&&le.r[0]){let Ve=new Ne,Re=Math.min(3,q*.95),Qt=Re/5.3,ii=Ae(ve.get(le.r[0])),En=un.has(le.r[0]),Ti=En?Yt(le.r[0]):ii;for(let Gn of[0,re/4,re/2,re*3/4]){let Pi=(Ye+.5+Gn)/re*6.2832,ri=Math.cos(Pi),je=Math.sin(Pi),Ze=V+ri*q*1.13,ue=B+je*q*1.13;Ve.quad([Ze-je*Re/2,Lt+te-.62,ue+ri*Re/2],[Ze+je*Re/2,Lt+te-.62,ue-ri*Re/2],[Ze+je*Re/2,Lt+te-.62+Qt,ue-ri*Re/2],[Ze-je*Re/2,Lt+te-.62+Qt,ue+ri*Re/2],[ri,0,je],Je,Ti)}let kn=Ve.mesh(En?se:qn,!1,!1);Pt.add(kn);let Oi=q*1.8,xi=Oi/5.3;for(let Gn of[0,1]){let Pi=new Ne;Pi.quad([V-Oi/2,Lt+3.3,B+xi/2],[V+Oi/2,Lt+3.3,B+xi/2],[V+Oi/2,Lt+3.3,B-xi/2],[V-Oi/2,Lt+3.3,B-xi/2],[0,1,0],Je,Gn?[ii[2],ii[3],ii[0],ii[1]]:ii);let ri=Pi.mesh(hi,!1,!1);ri.renderOrder=4,ri.way=Gn,Hn.push(ri),Te[it].tags.add(ri)}}Te[it].add(Pt)}}yield;let j=new yi(new Br(1500,48),de(F.grass.clone(),{vertexColors:!1,color:"#8aa564"}));j.material.map.repeat.set(200,200),j.rotation.x=-Math.PI/2,j.position.y=-.12,j.receiveShadow=!0,I.add(j),yield;{let C=xs(808),q=[],V=[],B=m("#dcebf3");[[1010,34,26,"#6f9463",.32],[1190,62,46,"#6d8f7c",.5],[1390,105,74,"#7f9db0",.66]].forEach(([l,p,A,tt,xt],ut)=>{let Tt=it=>p+A*(.5*Math.sin(it*3+ut*2)+.3*Math.sin(it*7.3+ut)+.2*Math.sin(it*17+ut*5)+.1*Math.sin(it*41)),ft=m(tt).lerp(B,xt),yt=m(tt).lerp(B,Math.min(1,xt+.22));for(let it=0;it<150;it++){let Pt=it/150*6.28319,Ft=(it+1)/150*6.28319,Zt=[Math.cos(Pt)*l,Math.sin(Pt)*l],te=[Math.cos(Ft)*l,Math.sin(Ft)*l],Lt=Math.max(4,Tt(Pt)),re=Math.max(4,Tt(it===149?0:Ft));for(let[Se,Ye,le]of[[Zt,-2,yt],[te,-2,yt],[te,re,ft],[Zt,-2,yt],[te,re,ft],[Zt,Lt,ft]])q.push(Se[0],Ye,Se[1]),V.push(le.r,le.g,le.b)}});let Y=new $i;Y.setAttribute("position",new Un(q,3)),Y.setAttribute("color",new Un(V,3)),Bt.hill=new Ei({vertexColors:!0,side:ki,fog:!1,toneMapped:!0}),I.add(new yi(Y,Bt.hill));let wt=new In,Mt=new ji,$=qe(0,1,0);Bt.farB=new Di({map:F.far});let H=new Li(L,Bt.farB,74);for(let l=0;l<74;l++){let p=l<40?-2.5+C()*2.3:C()*6.283,A=520+C()*420,tt=l%5===0?70+C()*70:14+C()*42;wt.compose(qe(Math.cos(p)*A,tt/2-.2,Math.sin(p)*A),Mt.setFromAxisAngle($,C()*3),qe(18+C()*34,tt,16+C()*16)),H.setMatrixAt(l,wt),H.setColorAt(l,m(["#ffffff","#e8e2d6","#d9e2e8","#f2e9dd"][C()*4|0]))}I.add(H);let st=N?420:700,vt=new Li(new Al(1,1),new Di,st);for(let l=0;l<st;l++){let p=C()*6.283,A=430+Math.sqrt(C())*540,tt=7+C()*15;wt.compose(qe(Math.cos(p)*A,tt*.28,Math.sin(p)*A),Mt.setFromAxisAngle($,C()*6),qe(tt,tt*(.55+C()*.3),tt)),vt.setMatrixAt(l,wt),vt.setColorAt(l,m(["#5d7f45","#6c8f4e","#4e7040","#7a9a57"][C()*4|0]))}I.add(vt)}yield .8;let X=yield*hm(s.city),w=new ea;[[-2.1,.35],[2.1,.35],[2.15,.75],[1.95,.9],[1.15,1],[.55,1.48],[-1.15,1.48],[-1.85,1],[-2.15,.92]].forEach((C,q)=>q?w.lineTo(...C):w.moveTo(...C));let U=new Pa(w,{depth:1.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.08,bevelSegments:1});U.translate(0,0,-.85);let Z=["#d8dadb","#2c3035","#8b1f24","#e9e9e6","#3a5575","#7b8287"].map(m),J=[[2.17,.66,.62,.06,.15,.36,"#f4f6f2"],[2.17,.66,-.62,.06,.15,.36,"#f4f6f2"],[-2.17,.74,.66,.06,.17,.3,"#c22a24"],[-2.17,.74,-.66,.06,.17,.3,"#c22a24"],[2.2,.42,0,.04,.12,.5,"#e8e8e4"],[-2.2,.6,0,.04,.12,.5,"#e8e8e4"],[.78,.98,0,.16,.12,2.12,"#2a2f32"],[2.19,.56,0,.05,.1,1,"#1c2227"],[0,.3,0,1.9,.1,1.82,"#1c2227"]],lt=[[1.35,.82],[1.35,-.82],[-1.35,.82],[-1.35,-.82]],mt=new br(.32,.32,.22,N?8:12).rotateX(Math.PI/2),Et=new br(.19,.19,.235,N?6:10).rotateX(Math.PI/2),ot=new ea;[[1.2,1.02],[.74,1.4],[-1.37,1.4],[-1.91,1.02]].forEach((C,q)=>q?ot.lineTo(...C):ot.moveTo(...C));let St=new Pa(ot,{depth:1.88,bevelEnabled:!1});St.translate(0,0,-.94);let _t=J.length;yield;let Gt=(C,q)=>{if(!C.length)return;let V=new Li(U,new zr({roughness:.35,metalness:.3,envMap:Nt}),C.length),B=new Li(St,new zr({color:"#1a2024",roughness:.12,metalness:.5,envMap:Nt}),C.length),Y=new Li(mt,new Di({color:"#1b1e20"}),C.length*4),wt=new Li(Et,new Di({color:"#a9b0b4"}),C.length*4),Mt=tt=>{B.setMatrixAt(tt,H),lt.forEach((xt,ut)=>{st.compose(qe(xt[0],.32,xt[1]),l,qe(1,1,1)).premultiply(H),Y.setMatrixAt(tt*4+ut,st),wt.setMatrixAt(tt*4+ut,st)})},$=new Li(L,new Di,C.length*_t),H=new In,st=new In,vt=new ji,l=new ji;C.forEach((tt,xt)=>{H.compose(qe(tt[0],tt[1],tt[2]),vt.setFromAxisAngle(qe(0,1,0),-tt[3]),qe(1,1,1)),V.setMatrixAt(xt,H),Mt(xt),V.setColorAt(xt,Z[Sn()*6|0]),J.forEach((ut,Tt)=>{st.compose(qe(ut[0],ut[1],ut[2]),l,qe(ut[3],ut[4],ut[5])),$.setMatrixAt(xt*_t+Tt,st.premultiply(H)),$.setColorAt(xt*_t+Tt,m(ut[6]||"#1c2227"))})}),V.castShadow=!0,V.receiveShadow=!0,q.add(V,$,B,Y,wt),V.castShadow=q!==I;let p=(tt,xt,ut,Tt,ft)=>{H.compose(qe(xt,ut,Tt),vt.setFromAxisAngle(qe(0,1,0),-ft),qe(1,1,1)),V.setMatrixAt(tt,H),Mt(tt),J.forEach((yt,it)=>{st.compose(qe(yt[0],yt[1],yt[2]),l,qe(yt[3],yt[4],yt[5])),$.setMatrixAt(tt*_t+it,st.premultiply(H))})};if(p.done=()=>{for(let tt of[V,$,B,Y,wt])tt.instanceMatrix.needsUpdate=!0},q===I||C.live)for(let tt of[V,$,B,Y,wt])tt.frustumCulled=!1;let A=Te.indexOf(q);return A>=0&&dn.push(...[V,$,B,Y,wt].map(tt=>[tt,A,260])),p};yield;let xe=(C,q,V,B,Y)=>{let Mt=($,H,st)=>[q+Math.cos($*Math.PI*2/12)*st,V+Math.sin($*Math.PI*2/12)*st,H];for(let $=0;$<12;$++){let H=($+.5)*Math.PI*2/12,st=[Math.cos(H),Math.sin(H),0];C.quad(Mt($,-B,V),Mt($+1,-B,V),Mt($+1,B,V),Mt($,B,V),st,Y);for(let vt of[-1,1])C.quad(Mt($,vt*B,V),Mt($+1,vt*B,V),Mt($+1,vt*B,V*.72),Mt($,vt*B,V*.72),[0,0,vt],Y)}},Dt=C=>C.mesh(Bt.plain).geometry,be=m("#22262a"),Xt=m("#9aa2a6");yield;let _e=(()=>{let C=new Ne,q=new Ne,V=new Ne;C.beam([.42,.62,0],[.05,.5,0],.2,Je),C.beam([.52,1,0],[.44,.55,0],.22,Je),C.beam([-.2,.72,0],[-.72,.82,0],.2,Je),C.box(.6,0,.34,.1,0,.6,.66,Je);for(let B of[.62,-.6])xe(q,B,.29,.05,be);q.box(-.25,0,.8,.24,0,.76,.84,be),q.box(-.1,0,.36,.26,0,.28,.52,Xt),q.beam([.62,.3,0],[.5,1,0],.06,Xt),q.beam([.48,1.04,-.32],[.48,1.04,.32],.045,be),q.beam([-.6,.3,.1],[-.05,.42,.1],.06,Xt),q.beam([-.8,.34,-.12],[-.1,.34,-.12],.07,Xt),q.box(.6,0,.05,.16,0,.86,.98,m("#f4f6f2")),q.box(-.76,0,.05,.14,0,.78,.86,m("#c22a24"));for(let B of[-.3,.3])q.box(.5,B,.02,.1,0,1.08,1.18,be);return V.beam([-.18,.86,0],[-.05,1.42,0],.3,Je),[Dt(C),Dt(q)]})();yield;let E=(()=>{let C=new Ne,q=m("#c98f66"),V=m("#2f3a4a");C.beam([-.2,.82,0],[-.04,1.36,0],.32,Je);for(let B of[-1,1])C.beam([-.2,.86,B*.1],[.18,.74,B*.17],.14,V),C.beam([.18,.74,B*.17],[.06,.34,B*.17],.11,V),C.beam([-.05,1.3,B*.17],[.2,1.06,B*.27],.09,Je),C.beam([.2,1.06,B*.27],[.46,1.05,B*.27],.075,q);return C.box(-.01,0,.13,.13,0,1.34,1.44,q),Dt(C)})(),oe=(()=>{let C=new qs(.15,12,10);return C.translate(.01,1.53,0),C})();yield;let ke=(()=>{let C=new Ne,q=new Ne;for(let B of[.52,-.5])xe(q,B,.33,.018,be);let V=(B,Y,wt=.035)=>C.beam([...B,0],[...Y,0],wt,Je);return V([.42,.78],[-.08,.3]),V([.4,.82],[-.2,.8]),V([-.2,.86],[-.08,.3]),V([-.5,.33],[-.08,.3]),V([-.5,.33],[-.2,.78]),V([.52,.33],[.4,.95]),q.beam([.38,.98,-.26],[.38,.98,.26],.03,be),q.box(-.22,0,.26,.14,0,.88,.93,be),q.box(-.08,0,.2,.03,0,.24,.36,Xt),[Dt(C),Dt(q)]})();yield;let Nn=["#b3262b","#1f4f9a","#22262a","#e4e6e6","#d9822b","#2f7d5b"].map(m),dt=([C,q],V,B,Y)=>{if(!V.length)return null;let wt=()=>new Di({vertexColors:!0}),Mt=[new Li(C,wt(),V.length),new Li(q,wt(),V.length)],$=xs(V.length+77);Y&&Mt.push(new Li(E,wt(),V.length),new Li(oe,new Di,V.length));let H=new In,st=new ji,vt=qe(0,1,0),l=(A,tt,xt,ut,Tt)=>{H.compose(qe(tt,xt,ut),st.setFromAxisAngle(vt,-Tt),qe(1,1,1)),Mt.forEach(ft=>ft.setMatrixAt(A,H))};V.forEach((A,tt)=>{l(tt,A[0],A[1],A[2],A[3]),Mt[0].setColorAt(tt,Nn[$()*6|0]),Y&&(Mt[2].setColorAt(tt,m(["#a8463c","#4f7fa8","#5f7a68","#33383b","#c79a55"][$()*5|0])),Mt[3].setColorAt(tt,Nn[$()*6|0]))}),l.done=()=>Mt.forEach(A=>{A.instanceMatrix.needsUpdate=!0});let p=Te.indexOf(B);return Mt.forEach(A=>{A.castShadow=p<0||!Y,Y&&(A.frustumCulled=!1),B.add(A),p>=0&&dn.push([A,p,200])}),l};yield;let K=C=>{let q=xs(31+C),V=new Ne,B=Object.assign([],{bikes:[]}),Y=e.levels[C].base||pe[C][0][0],wt=b(Y),Mt=wt.filter((H,st)=>!(st%2)),$=wt.filter((H,st)=>st%2);for(let H=Math.min(...Mt)+6;H<Math.max(...Mt)-4;H+=16)for(let st of[0,5.4])for(let vt=Math.min(...$)+5;vt<Math.max(...$)-4;vt+=2.7){let l=q()>.52;if(!([[-3,-1.5],[3,-1.5],[3,1.5],[-3,1.5]].some(p=>{let A=x(H+st+p[0]),tt=g(vt+p[1]);return!Qe(C,A,tt)||ye(C,A,tt)||(e.levels[C].flats||[]).some(xt=>xt[0]<2&&Gi(xt[1],A,tt))})||[-1.5,0,1.5].some(p=>Mi[C].some(A=>Math.hypot(A[0]-H-st-p,A[1]-vt)<A[2]+.75))||Si.some(p=>Math.hypot(p.x-H-st,p.z-vt)<p.run/2+4)||e.levels[C].pins.some(p=>Math.hypot(f(p[1])-H-st,d(p[2])-vt)<4.5))){for(let p of[-1.35,1.35])V.box(H+st,vt+p,4.8,.1,0,y[C]-.02,y[C]+.012,Je);if(l){if(q()<.09){for(let p=0;p<6;p++)q()<.85&&B.bikes.push([H+st-1.95+p*.78,y[C],vt+(q()-.5)*.2,Math.PI/2+(q()-.5)*.12]);for(let p of[-1.5,0,1.5])Rn[C].push([H+st+p,vt,.95]);continue}B.push([H+st,y[C],vt,st?Math.PI:0]);for(let p of[-1.5,0,1.5])Rn[C].push([H+st+p,vt,.95])}}}return Te[C].add(V.mesh(Bt.plain,!1)),B};for(let C of[0,1]){yield;let q=K(C);Gt(q,Te[C]),dt(_e,q.bikes,Te[C])}X.cars(Gt,(C,q)=>dt(_e,C,q,!0)),yield;for(let C=2;C<M;C++){let q=(s.parked||[]).filter(B=>B[0]===C&&!ye(C,B[1],B[2])&&!ds(C,f(B[1]),d(B[2]),1.3));if(q.length){let B=new Ne;Gt(q.map(Y=>[f(Y[1]),y[C],d(Y[2]),Y[3]*Math.PI/180]),Te[C]);for(let Y of q){for(let wt of[-1.5,0,1.5])Rn[C].push([f(Y[1])+wt,d(Y[2]),.95]);for(let wt of[-2.55,2.55])B.box(f(Y[1])+wt,d(Y[2]),.08,2.1,0,y[C],y[C]+.064,Je)}Te[C].add(B.mesh(Bt.plain,!1))}let V=(s.cross||[]).filter(B=>B[0]===C);if(V.length){let B=new Ne;for(let[,Y,wt,Mt,$]of V){for(let H=-1.6;H<=1.6;H+=.8)B.box(f((Y+Mt)/2)+H,d((wt+$)/2),.42,Math.abs($-wt)*r,0,y[C],y[C]+.072,Je);for(let H of[-1,1])for(let st of[wt-6,$+6]){let vt=f(Y)+H*2.6,l=d(st);B.box(vt,l,.36,.36,0,y[C],y[C]+.05,m("#1f2326"));for(let p=0;p<5;p++)B.box(vt,l,.26-p*.045,.26-p*.045,.4,y[C]+.05+p*.13,y[C]+.18+p*.13,p===2?Je:m("#e2542b"));Rn[C].push([vt,l,.16])}}Te[C].add(B.mesh(Bt.plain))}}yield;{let q=[],V=new Ne;for(let[Y,wt]of[[290,690],[540,690],[330,760]])for(let Mt=0;Mt<6;Mt++){let $=f(Y)+Mt*.75,H=d(wt);if(Wi(2,$,H,.8)){for(let st of[-.42,.42])V.beam([$,y[2],H+st],[$,y[2]+.78,H+st],.045,m("#9aa2a6"));V.beam([$,y[2]+.78,H-.42],[$,y[2]+.78,H+.42],.045,m("#9aa2a6")),Mt!==3&&q.push([$+.2,y[2],H,Math.PI/2]),Rn[2].push([$,H,.42]),Mi[2].push([$,H,.7])}}dt(ke,q,Te[2]);let B=V.mesh(Bt.plain);B&&Te[2].add(B)}yield;{let C=[],q=$=>{let H=$;for(let st=0;st<2;st++)H=H.flatMap((vt,l)=>{let p=H[(l+1)%H.length];return[[vt[0]*.75+p[0]*.25,vt[1]*.75+p[1]*.25],[vt[0]*.25+p[0]*.75,vt[1]*.25+p[1]*.75]]});return H},V=($,H)=>{let st=[0];for(let vt=1;vt<=H.length;vt++){let l=H[vt-1],p=H[vt%H.length];st.push(st[vt-1]+Math.hypot(p[0]-l[0],p[1]-l[1]))}C.push({l:$,p:H,at:st,L:st[H.length]})};for(let[$,H]of i.drives||[]){let st=[];for(let vt=0;vt<H.length;vt+=2)st.push([f(H[vt]),d(H[vt+1])]);V($,q(st))}for(let[$,H,st]of s.lanes||[]){let vt=[];for(let ut=0;ut<st.length;ut+=2)vt.push([f(st[ut]),d(st[ut+1])]);let l=ut=>vt.map((Tt,ft)=>{let yt=vt[Math.max(0,ft-1)],it=vt[Math.min(vt.length-1,ft+1)],Pt=Math.hypot(it[0]-yt[0],it[1]-yt[1])||1;return[Tt[0]+(it[1]-yt[1])/Pt*ut,Tt[1]-(it[0]-yt[0])/Pt*ut]}),p=H/4,A=(ut,Tt,ft)=>{let yt=Math.hypot(ut[0]-Tt[0],ut[1]-Tt[1])||1;return[ut[0]+(ut[0]-Tt[0])/yt*ft,ut[1]+(ut[1]-Tt[1])/yt*ft]},tt=ut=>ut.flatMap((Tt,ft)=>{let yt=ut[(ft+1)%ut.length],it=Math.hypot(yt[0]-Tt[0],yt[1]-Tt[1]),Pt=Math.max(1,Math.round(it/6));return Array.from({length:Pt},(Ft,Zt)=>[Tt[0]+(yt[0]-Tt[0])*Zt/Pt,Tt[1]+(yt[1]-Tt[1])*Zt/Pt])}),xt=vt.length;V($,q(tt([...l(p),...l(-p).reverse()])))}let B=[],Y=xs(4711);C.forEach(($,H)=>{let st=Math.max(1,Math.min(N?3:5,Math.floor($.L/42)));for(let vt=0;vt<st;vt++)B.push({lp:$,s:(vt+Y()*.3)/st*$.L,v:2,top:3+Y()*1.2,bike:Y()<.3,x:0,z:0,an:0})});let wt=[];for(let $=0;$<M;$++)for(let H of[!1,!0]){let st=B.filter(p=>p.lp.l===$&&p.bike===H);if(!st.length)continue;let vt=Object.assign(st.map(()=>[0,y[$],0,0]),{live:1}),l=H?dt(_e,vt,Te[$],!0):Gt(vt,Te[$]);st.forEach((p,A)=>{p.i=A,p.put=l}),wt.push([$,st,l])}let Mt=($,H)=>{H=(H%$.L+$.L)%$.L;let st=0,vt=$.at.length-1;for(;vt-st>1;){let tt=st+vt>>1;$.at[tt]<=H?st=tt:vt=tt}let l=$.p[st%$.p.length],p=$.p[(st+1)%$.p.length],A=(H-$.at[st])/($.at[st+1]-$.at[st]||1);return[l[0]+(p[0]-l[0])*A,l[1]+(p[1]-l[1])*A]};for(let $ of B){let H=Mt($.lp,$.s);$.x=H[0],$.z=H[1]}Er={V1:B,LP:C,tick($){let H=_n==="in"?et.l:Ci,st=zs&&zs.on&&H!=null?zs.LV[H]||[]:[];for(let[vt,l,p]of wt)if(_n==="in"?vt===H||Math.abs(vt-H)<2:Ci===vt&&oi.d<200){for(let A of l){let tt=Mt(A.lp,A.s-(A.bike?.6:1.3)),xt=Mt(A.lp,A.s+(A.bike?.6:1.3)),ut=Math.cos(A.an),Tt=Math.sin(A.an),ft=A.top,yt=A.bike?.7:1.25,it=A.bike?1:2.3,Pt=(Lt,re,Se,Ye)=>{let le=Lt-A.x,Ee=re-A.z,gn=le*ut+Ee*Tt,Kn=Math.abs(-le*Tt+Ee*ut);gn>0&&gn<it+7&&Kn<yt+Se&&(ft=Math.min(ft,Math.max(0,(gn-it-Se-Ye)*1.1)))};if(_n==="in"&&!Cn&&vt===et.l&&!Hr&&Pt(et.x,et.z,.35,.9),vt===H)for(let Lt of st)Lt.path&&!(Lt.wait>0)&&Math.abs(Lt.x-A.x)<9&&Math.abs(Lt.z-A.z)<9&&Pt(Lt.x,Lt.z,.3,.5);for(let Lt of B)if(Lt!==A&&Lt.lp.l===vt&&Math.abs(Lt.x-A.x)<12&&Math.abs(Lt.z-A.z)<12){let re=Lt.lp===A.lp?((Lt.s-A.s)%Lt.lp.L+Lt.lp.L)%Lt.lp.L:0;if(Lt.lp===A.lp?re>13:A.jam>5&&!(Lt.jam>5&&Lt.jam>A.jam))continue;(Lt.lp===A.lp||Lt.i+(Lt.bike?100:0)<A.i+(A.bike?100:0)||Math.cos(Lt.an-A.an)>.6)&&Pt(Lt.x,Lt.z,Lt.bike?.4:.9,Lt.bike?1.2:2.6)}let Ft=Math.atan2(xt[1]-tt[1],xt[0]-tt[0]),Zt=Math.atan2(Math.sin(Ft-A.an),Math.cos(Ft-A.an));ft=Math.min(ft,4.2-Math.min(2.6,Math.abs(Zt)*9)),A.jam=A.v<.05?(A.jam||0)+$:A.jam>5?A.jam-$*.5:0,A.v+=vi(ft-A.v,-7*$,2.2*$),A.v<.02&&(A.v=0),A.s+=A.v*$,A.an=A.set?A.an+Zt*(1-Math.exp(-$*7)):Ft,A.set=1;let te=Mt(A.lp,A.s);A.x=te[0],A.z=te[1],p(A.i,te[0],y[vt]+(vt>1?.05:0),te[1],A.an)}p.done(),mn=Math.max(mn,1)}}},lm=()=>Er.tick(.01)}}else{let o=new yi(new Br(rt*6,48),new Di({color:"#93ab72"}));o.rotation.x=-Math.PI/2,o.position.y=-.4,o.receiveShadow=!0,I.add(o)}yield,(function(){let _=N?256:384,u=N?420:640,v=4,T=M>4?2:1,R=new Uint8Array(_*v*u*T*4),j=document.createElement("canvas");j.width=_,j.height=u;let X=j.getContext("2d",{willReadFrequently:!0}),w=ot=>(ot-f(0))/(1e3*r)*_,U=ot=>(ot-d(0))/(a*r)*u,Z=ot=>{ot.forEach((St,_t)=>_t%2?0:_t?X.lineTo(w(f(St)),U(d(ot[_t+1]))):X.moveTo(w(f(St)),U(d(ot[_t+1])))),X.closePath()},J=(ot,St)=>{for(let _t=0;_t<2;_t++)for(let[Gt,xe,Dt,be]of[[u,_,_,1],[_,u,1,_]])for(let Xt=0;Xt<Gt;Xt++){let _e=new Float32Array(xe),E=Xt*Dt,oe=0;for(let ke=-St;ke<=St;ke++)oe+=ot[E+vi(ke,0,xe-1)*be];for(let ke=0;ke<xe;ke++)_e[ke]=oe/(St*2+1),oe+=ot[E+Math.min(xe-1,ke+St+1)*be]-ot[E+Math.max(0,ke-St)*be];for(let ke=0;ke<xe;ke++)ot[E+ke*be]=_e[ke]}return ot},lt=ot=>{let St=X.getImageData(0,0,_,u).data,_t=new Float32Array(_*u);for(let Gt=0;Gt<_t.length;Gt++)_t[Gt]=St[Gt*4];return ot?J(_t,ot):_t},mt=ot=>[...kt[ot],...kt.slice(0,ot).flat().filter(St=>St.h&&y[St.l]+St.h>y[ot]+.5)];for(let ot=0;ot<M;ot++){X.fillStyle="#fff",X.fillRect(0,0,_,u),X.fillStyle="#000";for(let Xt=ot+1;Xt<M;Xt++)for(let _e of pe[Xt])X.beginPath(),Z(_e[0]),_e[1].forEach(Z),X.fill("evenodd");for(let Xt of[...mt(ot),...kt.slice(ot+1).flat()])X.beginPath(),Z(Xt.p),X.fill();s&&ot>3&&(X.fillStyle="#0007",X.beginPath(),Z(s.canopy.flat()),X.fill());let St=lt(N?3:5);X.fillStyle="#000",X.fillRect(0,0,_,u);for(let Xt of mt(ot))X.fillStyle=Xt.r[0]?"#c8c8c8":"#1c1c1c",X.beginPath(),Z(Xt.p),X.fill();let _t=ot<2?5:4;X.fillStyle="#ffffff70";for(let Xt of fi[ot])X.beginPath(),X.arc(w(Xt[0]),U(Xt[1]),_t*_/(1e3*r)*.62,0,7),X.fill();let Gt=lt(2);X.fillStyle="#fff",X.fillRect(0,0,_,u),X.strokeStyle="#000",X.lineWidth=N?1.3:1.9;for(let Xt of kt[ot])X.beginPath(),Z(Xt.p),X.stroke();X.fillStyle="#000";for(let Xt of Rn[ot])X.beginPath(),X.arc(w(Xt[0]),U(Xt[1]),Xt[2]*_/(1e3*r),0,7),X.fill();let xe=lt(1),Dt=ot%4*_,be=(ot/4|0)*u;for(let Xt=0;Xt<u;Xt++)for(let _e=0;_e<_;_e++){let E=Xt*_+_e,oe=((be+Xt)*_*v+Dt+_e)*4;R[oe]=St[E],R[oe+1]=Gt[E],R[oe+2]=90+xe[E]*.647,R[oe+3]=255}}let Et=new Ta(R,_*v,u*T);Et.magFilter=Et.minFilter=hs,Et.needsUpdate=!0,zt.lm.value=Et})(),yield;let Sf=()=>({x:0,y:D*.3,z:0,yaw:2.45,pitch:.62,d:rt*1.3/Math.min(1,z.aspect*1.15)}),oi=Sf(),gi=Sf(),_n="out",Ci=null,Js=1,_s=1,mn=3,bd=!1,fm=!1,et={x:0,z:0,l:0,y:0,yaw:0,pitch:0},Cn=null,ua=null;yield;let Ks=new Set;function ys(){let o=_n==="in"?null:Ci;Te.forEach((_,u)=>{_.visible=!Ks.has(u)&&(o==null||u<=o);let v=o===u;_.lid.visible=!v,_.tags.visible=v}),jn.visible=o==null,Si.forEach(_=>{_.g.visible=o==null?!Ks.has(_.f):_.f<o||_.f===o,o!=null&&_.f===o&&(_.g.visible=!1)}),Ga(Ff),Sd(!0),mn=3}function wf(){for(let[o,_,u,v]of dn)o.visible=_n==="in"?Math.abs(_-et.l)<(N?1:2)&&(!v||Math.hypot(v.x-et.x,v.z-et.z)<(_===et.l?62:34)):oi.d<u&&(Ci==null?_>1:_===Ci);if(_n==="in"){z.fov=68;let o=Math.min(1,Math.hypot(ti[0],ti[1])/3)*Nf,_=1.62+Math.sin(qa*2)*.028*o,u=Math.cos(qa)*.018*o;if(!Zr()||Jl&&ko(Jl))z.position.set(et.x+Math.cos(et.yaw)*u,et.y+ls+_,et.z-Math.sin(et.yaw)*u),ks=.6;else{let v=Math.cos(et.pitch),T=Math.sin(et.yaw)*v,R=Math.cos(et.yaw)*v,j=-Math.sin(et.pitch),X=et.y+1.56+ls*.75,w=(ge(et.l,x(et.x),g(et.z))||99)-.4,U=!!ye(et.l,x(et.x),g(et.z)),Z=.35;for(let J=.35;J<=Qs;J+=.2){let lt=et.x+T*J,mt=et.z+R*J,Et=X+j*J;if(Et<et.y+.22||Et>w||am(lt,Et,mt)||Et<et.y+1.7&&Dd(et.l,lt,mt)[1].some(ot=>(ot[0]-lt)**2+(ot[1]-mt)**2<(ot[2]+.12)**2)||Go(et.l,et.x,et.z,lt,mt,.2)||U&&!xa(et.l,lt,mt))break;Z=J}ks=Z<ks?Z+(ks-Z)*.35:ks+(Z-ks)*.14,Math.abs(Z-ks)>.02&&(mn=Math.max(mn,1)),z.position.set(et.x+T*ks,X+j*ks,et.z+R*ks)}z.rotation.set(et.pitch,et.yaw,0,"YXZ")}else{z.fov=45;let o=Math.cos(oi.pitch);z.position.set(oi.x+Math.sin(oi.yaw)*o*oi.d,Math.max(.6,oi.y+Math.sin(oi.pitch)*oi.d),oi.z+Math.cos(oi.yaw)*o*oi.d),z.lookAt(oi.x,oi.y,oi.z);let _=Math.cos(oi.yaw)>=0,u=Math.sin(oi.yaw)>=0;for(let v of Hn)v.visible=v.way===(v.way<2?_?0:1:u?2:3);for(let v of bf){let T=Math.cos(-v.an-oi.yaw)>=0?0:Math.PI;v.rotation.set(-Math.PI/2,0,-v.an+T)}}bf.forEach(o=>{o.visible=_n==="out"&&Ci==null}),z.near=_n==="in"?.08:Math.max(.3,oi.d*.02),z.updateProjectionMatrix()}I.add(ct.target);let um=ct.position.clone().normalize(),da=qe(1e9,0,0),Tf=null,Af="";function Sd(o){let _=_n==="in",u=ct.shadow.camera;if(_){let T=et.x-Math.sin(et.yaw)*10,R=et.z-Math.cos(et.yaw)*10;if(!o&&Tf&&Math.hypot(da.x-T,da.z-R)<15&&Math.abs(da.y-et.y)<2)return;da.set(T,et.y,R)}else{let T=Te.map(R=>+R.visible+ +R.lid.visible).join("")+jn.visible;if(Tf===!1){o&&T!==Af&&(Af=T,S.shadowMap.needsUpdate=!0);return}Af=T,da.set(0,0,0)}Tf=_;let v=_?44:rt*.85;Object.assign(u,{left:-v,right:v,top:v,bottom:-v}),u.updateProjectionMatrix(),ct.shadow.bias=_?-4e-4:-6e-4,ct.shadow.normalBias=_?.05:.25,ct.target.position.copy(da),ct.position.copy(da).addScaledVector(um,rt*1.26),ct.target.updateMatrixWorld(),S.shadowMap.needsUpdate=!0}function dm(o,_){o===Js&&_===_s||(Js=o,_s=_,Zi||ec(),S.setSize(o,_,!0),z.aspect=o/_,mn=3,_n&&Of())}yield;let pm=rt*3.2,Oo=()=>{gi.d=vi(gi.d,8,pm),gi.pitch=vi(gi.pitch,.06,1.5),gi.x=vi(gi.x,-rt*1.1,rt*1.1),gi.z=vi(gi.z,-rt*1.1,rt*1.1)};yield;let ui={head:new qs(.115,16,12),body:new Aa(.155,.3,4,12),limb:new Aa(.052,.3,3,8),leg:new Aa(.075,.34,3,8),foot:new Mr(.1,.07,.24),hair:new qs(.124,16,10,0,6.2832,0,1.7),brim:new br(.2,.2,.02,18),cone:new Ea(.15,.38,16),ear:new Ea(.045,.1,8),cube:new Mr(.21,.2,.2),ball:new qs(.17,18,14)};ui.leg.translate(0,-.24,0),ui.limb.translate(0,-.2,0);function mm(o,_,u){let v=new ci,T=St=>new Di({color:St,transparent:!!u,opacity:u?.5:1}),R=o==="wolf"?"#8c95a6":"#e09a4a",j=T(o==="robot"?"#b9c4d0":o==="wolf"||o==="cat"?R:"#dba77f"),X=T(_),w=T(o==="astro"?"#e6eaef":o==="robot"?"#7f8c9b":"#343b4c"),U=T("#1f2329"),Z=(St,_t,Gt,xe,Dt,be)=>{let Xt=new yi(_t,Gt);return Xt.position.set(xe,Dt,be),Xt.castShadow=!1,St.add(Xt),Xt},J=new ci;v.add(J),Z(J,ui.body,X,0,1.18,0).scale.set(1.15,1,.8),Z(J,ui.body,w,0,.97,0).scale.set(1.05,.45,.8);let lt=new ci;if(lt.position.set(0,1.59,0),J.add(lt),o==="robot"?Z(lt,ui.cube,j,0,0,0):o==="astro"?(Z(lt,ui.ball,T("#f4f6f9"),0,0,0),Z(lt,ui.head,T("#24406b"),0,0,-.085)):Z(lt,ui.head,j,0,0,0).scale.set(.92,1.12,1),Z(lt,ui.limb,j,0,0,0).scale.set(1,.4,1),o==="explorer")Z(lt,ui.brim,T("#b98a4a"),0,.07,0),Z(lt,ui.hair,T("#cfa05a"),0,.06,0).scale.set(1,.8,1);else if(o==="knight")Z(lt,ui.hair,T("#b9c4d0"),0,.01,0).scale.set(1.08,1.08,1.08),Z(lt,ui.cone,X,0,.24,.02).scale.set(.3,.6,.3);else if(o==="wizard")Z(lt,ui.brim,T("#5b3a9e"),0,.07,0).scale.set(1.15,1,1.15),Z(lt,ui.cone,T("#5b3a9e"),0,.26,0);else if(o==="ninja")Z(lt,ui.hair,U,0,.005,.012).scale.set(1.04,1.2,1.04);else if(o==="wolf"||o==="cat"){for(let St of[-.06,.06])Z(lt,ui.ear,j,St,.15,0);Z(lt,ui.head,T("#f2ede6"),0,-.04,-.085).scale.set(.45,.35,.5)}let mt=[],Et=[];for(let St of[-1,1]){let _t=new ci;_t.position.set(St*.085,.92,0),J.add(_t);let Gt=Z(_t,ui.leg,w,0,0,0),xe=new ci;xe.position.set(0,-.43,0),_t.add(xe),Z(xe,ui.leg,w,0,.02,0).scale.set(.85,.92,.85),Z(xe,ui.foot,U,0,-.45,-.05),mt.push([_t,xe]);let Dt=new ci;Dt.position.set(St*.215,1.4,0),J.add(Dt),Z(Dt,ui.limb,X,0,0,0);let be=new ci;be.position.set(0,-.33,0),Dt.add(be),Z(be,ui.limb,j,0,.05,0).scale.set(.82,.85,.82),Et.push([Dt,be])}let ot=new yi(new Br(.3,20),new Ei({color:"#000",transparent:!0,opacity:.28,depthWrite:!1}));return ot.rotation.x=-Math.PI/2,ot.position.y=.06,ot.renderOrder=1,v.add(ot),v.pose=(St,_t,Gt=0)=>{ot.position.y=.06-(Gt?ls:0),J.position.y=Math.abs(Math.sin(St))*.035*_t,J.rotation.y=Math.sin(St)*.07*_t,mt.forEach(([xe,Dt],be)=>{let Xt=St+be*Math.PI;xe.rotation.x=Math.sin(Xt)*.55*_t,Dt.rotation.x=-Math.max(0,Math.cos(Xt))*.85*_t}),Et.forEach(([xe,Dt],be)=>{let Xt=St+(be+1)*Math.PI;xe.rotation.x=Math.sin(Xt)*.5*_t,xe.rotation.z=(be?1:-1)*.035,Dt.rotation.x=.25+Math.max(0,Math.sin(Xt))*.4*_t}),Gt&&(Et.forEach(([xe])=>{xe.rotation.x+=(2.7-xe.rotation.x)*Gt}),mt.forEach(([xe,Dt],be)=>{xe.rotation.x+=((be?.55:.1)-xe.rotation.x)*Gt,Dt.rotation.x+=(-(be?.9:.35)-Dt.rotation.x)*Gt}))},v.pose(0,0),v}yield;let wd=o=>o.traverse(_=>{_.isMesh&&_.material.dispose()});yield;let Ha=new Map,O2=0;function Td(){let o=i.people(),_=new Set;for(let u of o){if(_n==="in"&&u.me&&!Zr())continue;_.add(u.id);let v=Ha.get(u.id),T=[u.look,u.c,u.n,u.say||"",u.dim,(Ha.get(u.id)||{}).tagOnly&&u.say].join("|");if(v||(v={s:new dl(new Mo({transparent:!0,depthTest:!1,toneMapped:!1})),key:""},v.s.center.set(.5,.14),v.s.renderOrder=9,I.add(v.s),Ha.set(u.id,v)),v.key!==T){v.key=T;let _t=document.createElement("canvas");_t.width=256,_t.height=256;let Gt=_t.getContext("2d");v.tagOnly||(Gt.save(),Gt.translate(128,218),Gt.scale(3,3),Gt.globalAlpha=u.dim?.5:1,i.chara(Gt,u.look,u.c),Gt.restore());let xe=(Dt,be,Xt,_e,E)=>{Gt.font=`700 ${E}px system-ui`;let oe=Gt.measureText(Dt).width;oe>232&&(Gt.font=`700 ${E*232/oe}px system-ui`,oe=232),Gt.fillStyle=Xt,Gt.beginPath(),Gt.roundRect(128-oe/2-11,be-E*.7,oe+22,E*1.4,E*.7),Gt.fill(),Gt.fillStyle=_e,Gt.textAlign="center",Gt.textBaseline="middle",Gt.fillText(Dt,128,be+1)};xe(u.n,238,"#fffffff0","#17251f",23),u.say&&xe(u.say,v.tagOnly?192:24,"#17251f","#fff",24),v.s.material.map&&v.s.material.map.dispose(),v.s.material.map=new Qi(_t),v.s.material.map.colorSpace=di,v.s.material.needsUpdate=!0,mn=2}let R=u.me&&_n==="in",j=R?qe(et.x,et.y+ls,et.z):qe(f(u.x),jl(f(u.x),d(u.y))?0:y[u.l],d(u.y));v.at||(v.at=j.clone());let X=performance.now(),w=Math.min(.1,(X-(v.t||X))/1e3);v.t=X,(v.at.distanceTo(j)>12||Math.abs(v.at.y-j.y)>1.5&&!R)&&v.at.copy(j);let U=R?1:1-Math.exp(-w*7),Z=v.at.x,J=v.at.z;v.at.lerp(j,U);let lt=Math.hypot(v.at.x-Z,v.at.z-J),mt=R?Math.hypot(ti[0],ti[1]):w?lt/w:0;if(v.amt=(v.amt||0)+(Math.min(1,mt/2.2)-(v.amt||0))*(1-Math.exp(-w*9)),v.ph=R?qa:(v.ph||0)+lt*2.1,R)v.yaw=$r;else if(lt>.002){let _t=Math.atan2(-(v.at.x-Z),-(v.at.z-J))-(v.yaw||0);_t=Math.atan2(Math.sin(_t),Math.cos(_t)),v.yaw=(v.yaw||0)+_t*(1-Math.exp(-w*8))}(lt>1e-4||v.amt>.01)&&(mn=Math.max(mn,1));let Et=z.position.distanceTo(v.at),ot=!Ks.has(u.l)&&(_n==="in"||Ci==null||u.l<=Ci),St=ot&&Et<45&&!(R&&ks<1.3);if(St&&(!v.g||v.gk!==u.look+u.c+u.dim)&&(v.g&&(I.remove(v.g),wd(v.g)),v.g=mm(u.look,u.c,u.dim),v.gk=u.look+u.c+u.dim,I.add(v.g)),v.g&&(v.g.visible=St,St&&(v.g.position.copy(v.at),v.g.rotation.y=v.yaw||0,v.g.pose(v.ph,v.amt,R&&ls>.02?Math.min(1,ls*3):0))),v.s.position.copy(v.at),v.s.visible=ot&&!(R&&!u.say),v.tagOnly=St,St){let _t=u.say?.36:.16,Gt=Math.max(u.say?1.9:1,Et*(u.say?.17:.13));v.s.material.map.repeat.set(1,_t),v.s.center.set(.5,0),v.s.position.y+=1.84,v.s.scale.set(Gt,Gt*_t,1)}else{v.s.material.map.repeat.set(1,1),v.s.center.set(.5,.14);let _t=Math.max(_n==="in"?3.4:4,Et*(_n==="in"?.07:.13));v.s.scale.set(_t,_t,1)}v.p=u}for(let[u,v]of Ha)_.has(u)||(I.remove(v.s),v.g&&(I.remove(v.g),wd(v.g)),v.s.material.map.dispose(),v.s.material.dispose(),Ha.delete(u),mn=2)}yield;let pa=new ci;{let o=new Ei({color:"#e0362c",depthTest:!1,toneMapped:!1}),_=new yi(new qs(.5,16,12),o),u=new yi(new Ea(.42,1.1,16),o);_.position.y=1.3,u.rotation.x=Math.PI,u.position.y=.55,_.renderOrder=u.renderOrder=8,pa.add(_,u),pa.visible=!1,I.add(pa)}yield;let zs=(()=>{if(!s)return null;let o=N?60:110,_={head:[ui.head,1],hair:[ui.hair,1],body:[ui.body,2],limb:[ui.limb,5],leg:[ui.leg,4],foot:[ui.foot,2],bag:[ui.cube,1]},u=new ci,v={};for(let dt in _){let K=new Li(_[dt][0],new Di,o*_[dt][1]);K.frustumCulled=!1,K.instanceMatrix.setUsage(Ju),K.setColorAt(0,Je),v[dt]=K,u.add(K)}I.add(u);let T=new Li(new Br(.3,14).rotateX(-Math.PI/2),new Ei({color:"#000",transparent:!0,opacity:.25,depthWrite:!1}),o);T.frustumCulled=!1,T.renderOrder=1,u.add(T);let R=new In,j=new In,X=new In,w=new Xs,U=new In,Z=new Vn,J={},lt=(dt,K,C)=>{let q=J[dt]++;v[dt].setMatrixAt(q,K),v[dt].setColorAt(q,Z.set(C))},mt=(dt,K,C,q,V,B,Y,wt,Mt)=>{X.copy(K).multiply(U.makeScale(B,Y,wt).setPosition(C,q,V)),lt(dt,X,Mt)},Et=(dt,K,C,q,V,B,Y=0)=>(dt.makeRotationFromEuler(w.set(B,0,Y)).setPosition(C,q,V),dt.premultiply(K),dt),ot=new In,St=new In,_t=new In,Gt=0;function xe(dt){if(Gt>=o)return;let K=Math.sin(dt.ph||0),C=dt.amt||0;_t.makeRotationY(dt.yaw).scale(new gt(dt.h*dt.w,dt.h,dt.h*dt.w)).setPosition(dt.x,dt.y+(dt.sit?.53-.92*dt.h:Math.abs(K)*.035*C),dt.z),mt("body",_t,0,1.18,0,1.15,1,.8,dt.top),mt("body",_t,0,.97,0,dt.long?1.18:1.05,dt.long?.8:.45,dt.long?.95:.8,dt.long?dt.top:dt.low),mt("head",_t,0,1.59,0,.92,1.12,1,dt.skin),mt("limb",_t,0,1.59,0,1,.4,1,dt.scarf?dt.hair:dt.skin),dt.scarf?(mt("hair",_t,0,1.59,.012,1.08,1.2,1.08,dt.hair),mt("body",_t,0,1.4,.01,1.05,.36,.92,dt.hair)):mt("hair",_t,0,1.605,.012,1.01,1.12,1.04,dt.hair);for(let q=0;q<2;q++){let V=q?1:-1,B=(dt.ph||0)+q*Math.PI;Et(ot,_t,V*.085,.92,0,dt.sit?1.48:Math.sin(B)*.55*C),mt("leg",ot,0,0,0,1,1,1,dt.low),Et(St,ot,0,-.43,0,dt.sit?-1.48:-Math.max(0,Math.cos(B))*.85*C),mt("leg",St,0,.02,0,.85,.92,.85,dt.low),mt("foot",St,0,-.45,-.05,1,1,1,"#25282c");let Y=B+Math.PI;Et(ot,_t,V*.215,1.4,0,dt.sit?.75:Math.sin(Y)*.5*C,V*.06),mt("limb",ot,0,0,0,1,1,1,dt.top),Et(St,ot,0,-.33,0,dt.sit?.75:.25+Math.max(0,Math.sin(Y))*.4*C),mt("limb",St,0,.05,0,.82,.85,.82,dt.long?dt.top:dt.skin),q&&dt.bag&&!dt.sit&&mt("bag",St,0,-.5,0,.9,1.1,.45,dt.top==="#e9e6df"?"#a8463c":"#e9e6df")}R.makeScale(1,1,1).setPosition(dt.x,dt.y+.07,dt.z),T.setMatrixAt(Gt,R),Gt++}let Dt=xs(777),be=e.levels.map((dt,K)=>{let C=i.paths&&i.paths[K]||[],q=Math.round((K<2?8:K===2?44:K===4?32:16)*(N?.6:1));return C.length?Array.from({length:q},()=>({...Bn(Dt),l:K,path:null,v:.85+Dt()*.55,off:(Dt()-.5)*.3})):[]}),Xt=[];Si.forEach((dt,K)=>{if(!(dt.belt||dt.st||Dt()<.3))for(let C=0;C<(Dt()<.4?2:1);C++)Xt.push({...Bn(Dt),e:dt,t:Dt()})});let _e=(dt,K)=>{let C=i.paths[dt.l],q=C[Dt()*C.length|0],V=Dt()<.5?q:q.slice().reverse().reduce((wt,Mt,$,H)=>($%2&&wt.push(Mt,H[$-1]),wt),[]),B=[];for(let wt=0;wt<V.length;wt+=2)B.push([f(V[wt]),d(V[wt+1])]);if(dt.path=B,dt.i=1,dt.x=B[0][0],dt.z=B[0][1],dt.y=y[dt.l],dt.wait=K?0:Dt()*3,K){dt.i=1+(Dt()*(B.length-1)|0);let wt=B[dt.i-1],Mt=B[dt.i],$=Dt();dt.x=wt[0]+(Mt[0]-wt[0])*$,dt.z=wt[1]+(Mt[1]-wt[1])*$}let Y=dt.path[dt.i];dt.yaw=Math.atan2(-(Y[0]-dt.x),-(Y[1]-dt.z)),dt.ph=Dt()*6},E=!0,oe=[],ke=0,Nn=-1;return{get on(){return E},set on(dt){E=dt,mn=3},LV:be,EXTRA:Ni,tick(dt){let K=_n==="in"?et.l:Ci,C=E&&K!=null&&(_n==="in"||oi.d<150);if(u.visible=C,!C)return;for(let Y in _)J[Y]=0;Gt=0;let q=_n==="in"?et.x:oi.x,V=_n==="in"?et.z:oi.z,B=_n==="in"?48:70;ke-=dt,(ke<0||Nn!==K)&&(ke=.7,Nn=K,oe=Ni[K].map(Y=>[Math.hypot(Y.x-q,Y.z-V),Y]).filter(Y=>Y[0]<B*.7).sort((Y,wt)=>Y[0]-wt[0]).slice(0,N?26:56).map(Y=>Y[1]));for(let Y of be[K]){if(Y.path||_e(Y,!0),Y.wait>0){Y.wait-=dt;continue}let wt=Y.path[Y.i],Mt=wt[0]-Y.x,$=wt[1]-Y.z,H=Math.hypot(Mt,$),st=Y.v;if(_n==="in"){let l=et.x-Y.x,p=et.z-Y.z;Math.hypot(l,p)<1.1&&l*Mt+p*$>0&&(st=0)}if(H<.15+st*dt){if(++Y.i>=Y.path.length){_e(Y);continue}}else Y.x+=Mt/H*st*dt,Y.z+=$/H*st*dt;let vt=Math.atan2(-Mt,-$)-Y.yaw;if(vt=Math.atan2(Math.sin(vt),Math.cos(vt)),Y.yaw+=vt*(1-Math.exp(-dt*6)),Y.amt=(Y.amt||0)+((st?.62+st*.2:0)-(Y.amt||0))*(1-Math.exp(-dt*8)),Y.ph+=st*dt*2.3/Y.h,Math.hypot(Y.x-q,Y.z-V)<B){let l=Math.cos(Y.yaw)*Y.off,p=-Math.sin(Y.yaw)*Y.off;Y.x+=l,Y.z+=p,xe(Y),Y.x-=l,Y.z-=p}}for(let Y of Xt){let wt=Y.e;if(!wt.g.visible||wt.way<0||wt.f!==K&&wt.t!==K||(Y.t+=dt*.62/(wt.run+1.6),Y.t>1.4&&(Y.t=0),Y.t>1))continue;let Mt=Y.t*(wt.run+1.6)-.8,$=vi(Mt/wt.run,0,1);Y.x=wt.x+wt.dx*(Mt-wt.run/2)-wt.dz*.22,Y.z=wt.z+wt.dz*(Mt-wt.run/2)+wt.dx*.22,Y.y=y[wt.f]+wt.rise*$+.02,Y.yaw=Math.atan2(-wt.dx,-wt.dz),Y.amt=0,xe(Y)}for(let Y of oe)xe(Y);for(let Y in v)v[Y].count=J[Y],v[Y].instanceMatrix.needsUpdate=!0,v[Y].instanceColor.needsUpdate=!0;T.count=Gt,T.instanceMatrix.needsUpdate=!0,(_n==="in"||be[K].length)&&(mn=Math.max(mn,1))}}})();yield;let Wa=ts.length?new Li(L,new zr({color:"#c9d0d3",metalness:.55,roughness:.32,envMap:Nt,envMapIntensity:.8}),ts.length*2):null,Bo=ts.map(()=>0);Wa&&(Wa.frustumCulled=!1,I.add(Wa)),yield;let js=new Map;for(let o of ca){let _=js.get(o.id);_||js.set(o.id,_={id:o.id,x:o.cx,z:o.cz,ls:[],open:0,state:"idle",hold:0,go:null,v:0}),_.ls.includes(o.l)||_.ls.push(o.l)}for(let o of js.values())o.ls.sort((_,u)=>_-u),o.l=o.ls[(o.x*7+900|0)%o.ls.length],o.y=y[o.l];yield;let ma=new ci,Ef=new ci,Jl=null,Hr=!1,Rf="",Wr=null,Kl=document.createElement("canvas");Kl.width=512,Kl.height=512;let Cf=new Qi(Kl);if(Cf.colorSpace=di,yield,js.size){let o=new Ne,_=new Ne,u=new Ne,v=new Ne,T=m("#b9c1c5"),R=m("#a5aeb3");for(let w of[-1,1]){for(let U=0;U<3;U++)o.box(w*.728,-.72+U*.72,.02,.7,0,.02,2.18,U&1?T:R);o.box(w*.69,0,.045,1.05,0,.92,.97,m("#e4e8ea"));for(let U of[-1,1])o.box(w*.56,U*1.03,.36,.03,0,2.08,2.18,R)}o.box(0,0,1.48,2.2,0,-.02,.055,m("#4d5558"));for(let w=0;w<4;w++)for(let U=0;U<6;U++)w+U&1&&o.box(-.54+w*.36,-.9+U*.36,.36,.36,0,.05,.058,m("#5d666a"));o.box(0,0,1.48,2.2,0,2.18,2.22,m("#d9dcdc")),_.box(0,0,.8,1.5,0,2.165,2.18,m("#fff6e4")),o.box(.7,.78,.03,.34,0,.8,1.72,m("#2a3033")),o.box(-.7,-.78,.03,.34,0,.8,1.72,m("#2a3033"));for(let w of[-1,1])for(let U of[-.375,.375])u.box(U,w*1.075,.742,.03,0,.05,2.15,U<0?m("#c5ccd0"):m("#bdc5c9"));for(let[w,U,Z]of[[.682,.78,-1],[-.682,-.78,1]])v.quad([w,.84,U+Z*-.15],[w,.84,U+Z*.15],[w,1.68,U+Z*.15],[w,1.68,U+Z*-.15],[Z,0,0],Je,[[.5,0],[0,0],[0,1],[.5,1]]);for(let w of[-1,1])v.quad([-.24*-w,2.02,w*1.02],[.24*-w,2.02,w*1.02],[.24*-w,2.16,w*1.02],[-.24*-w,2.16,w*1.02],[0,0,-w],Je,[[.5,.7],[1,.7],[1,1],[.5,1]]);let j=new Ei({vertexColors:!0,side:ki}),X=new Ei({map:Cf,toneMapped:!1});ma.add(o.mesh(j,!1,!1),_.mesh(Bt.glow,!1,!1),v.mesh(X,!1,!1)),Ef.add(u.mesh(j,!1,!1)),ma.add(Ef),ma.traverse(w=>w.layers.enable(1)),ma.visible=!1,I.add(ma)}function zo(o){let _=Kl.getContext("2d"),u=R=>e.levels[R].name,v=o.show==null?o.l:o.show;_.fillStyle="#1c2224",_.fillRect(0,0,512,512),_.textAlign="center",_.textBaseline="middle",_.fillStyle="#ff9d3b",_.font="800 52px system-ui,sans-serif",_.fillText((o.state==="moving"?o.go>o.l?"\u25B2 ":"\u25BC ":"")+u(v),128,44),_.font="800 92px system-ui,sans-serif",_.fillText((o.state==="moving"?o.go>o.l?"\u25B2 ":"\u25BC ":"")+u(v),384,78),o.ls.slice().reverse().forEach((R,j)=>{let w=120+j*62;_.fillStyle=R===o.go?"#ffcf4a":"#dfe4e6",_.beginPath(),_.arc(128,w,26,0,7),_.fill(),_.fillStyle="#1c2224",_.font="800 28px system-ui,sans-serif",_.fillText(u(R),128,w+1)}),Cf.needsUpdate=!0,mn=3}function gm(){try{Wr||(Wr=new(window.AudioContext||window.webkitAudioContext)),Wr.state!=="running"&&Wr.resume();let o=Wr.currentTime;[880,660].forEach((_,u)=>{let v=Wr.createOscillator(),T=Wr.createGain();v.frequency.value=_,T.gain.setValueAtTime(0,o+u*.28),T.gain.linearRampToValueAtTime(.05,o+u*.28+.02),T.gain.exponentialRampToValueAtTime(5e-4,o+u*.28+.7),v.connect(T).connect(Wr.destination),v.start(o+u*.28),v.stop(o+u*.28+.75)})}catch{}}yield;let ko=o=>_n==="in"&&Math.abs(et.x-o.x)<.76&&Math.abs(et.z-o.z)<1.08&&(et.l===o.l||o.rider),B2=o=>ts.filter(_=>_[5]===o.id&&_[0]===o.l);function xm(o){return o.ok==null&&(o.ok=xa(o[0],o[1],o[3]+o[4]*.65)&&_a(o[0],o[1],o[3]+o[4]*.65)[2]<.12),o.ok}function ga(o,_){let u=js.get(o);return!u||!u.ls.includes(_)?!1:u.state==="moving"||u.state==="closing"?(u.go!==_&&!u.rider&&(u.next=_),!0):u.l===_?(u.state="opening",u.hold=5,!0):(u.go=_,u.state="closing",zo(u),!0)}function Ad(o,_){if(!Wa)return;let u=_;for(let w of js.values()){let U=_n==="in"&&Math.hypot(et.x-w.x,et.z-w.z)<3,Z=ko(w);if(!(w.state==="idle"&&!U&&w.open===0)){if(w.state==="idle"&&U&&et.l===w.l&&w.open<.5&&Math.hypot(et.x-w.x,et.z-w.z)<2.3&&(w.state="opening",w.hold=4),w.state==="opening")w.open=Math.min(1,w.open+o/.9),w.open>=1&&(w.state="open");else if(w.state==="open"){let J=_n==="in"&&et.l===w.l&&Math.abs(et.x-w.x)<.8&&Math.abs(Math.abs(et.z-w.z)-1.13)<.5;(Z||U&&et.l===w.l||J)&&(w.hold=Math.max(w.hold,1.5)),w.hold-=o,w.hold<=0&&(w.state="closing")}else if(w.state==="closing")_n==="in"&&et.l===w.l&&Math.abs(et.x-w.x)<.8&&Math.abs(Math.abs(et.z-w.z)-1.13)<.42?yn||Z?(et.z+=Math.sign(w.z-et.z)*Math.min(o*1.2,Math.abs(w.z-et.z)),mn=2):(w.state="opening",w.hold=3):w.open=Math.max(0,w.open-o/.9),w.open<=0&&(w.go!=null?(w.state="moving",w.rider=Z,w.v=0,w.from=w.l,zo(w),w.rider&&(Cn=null,bi=null)):w.state="idle");else if(w.state==="moving"){let J=y[w.go],lt=J-w.y,mt=w.rider?2.4:5,Et=Math.min(mt,Math.sqrt(2*1.3*Math.abs(lt))+.06);w.v=Math.min(Et,w.v+1.3*o);let ot=Math.min(Math.abs(lt),w.v*o);w.y+=Math.sign(lt)*ot;let St=w.ls[0];for(let _t=0;_t<M;_t++)Math.abs(y[_t]-w.y)<Math.abs(y[St]-w.y)&&(St=_t);if(St!==w.show&&(w.show=St,zo(w)),w.rider&&(et.y=w.y,mn=2),Math.abs(J-w.y)<.004){w.y=J;let _t=w.rider;if(w.l=w.go,w.go=null,w.show=null,w.state="opening",w.hold=5,w.rider=!1,_t&&(et.l=w.l,et.y=w.y,i.onLevel(et.l),Vo=0,Ho(),ys()),U&&gm(),w.next!=null){let Gt=w.next;w.next=null,Gt!==w.l&&!_t&&ga(w.id,Gt)}zo(w)}}for(let J=0;J<ts.length;J++){let lt=ts[J];if(lt[5]!==w.id)continue;let mt=lt[0]===w.l&&w.state!=="moving"&&xm(lt)?w.open*w.open*(3-2*w.open):0;Math.abs(Bo[J]-mt)>5e-4&&(Bo[J]=mt,u=!0)}}}let v=null,T=9;if(_n==="in")for(let w of js.values()){let U=Math.hypot(et.x-w.x,et.z-w.z);U<T&&(w.rider||w.l===et.l)&&(T=U,v=w)}Jl!==v&&(Jl=v,v&&zo(v),mn=3),ma.visible=!!v,v&&(ma.position.set(v.x,v.y,v.z),Ef.visible=v.state==="moving");let R=!!(v&&v.rider&&v.state==="moving");if(R!==Hr&&(Hr=R,R?z.layers.set(1):z.layers.set(0),mn=3),ts.forEach(([w],U)=>{let Z=_n==="in"?!Ks.has(w)&&Math.abs(w-et.l)<2:!Ks.has(w)&&(Ci==null||w<=Ci);Z!==ts[U].vis&&(ts[U].vis=Z,u=!0)}),u){let w=new In;ts.forEach(([U,Z,J,lt,mt],Et)=>{for(let ot of[0,1]){let St=(ot?1:-1)*(.375+Bo[Et]*.7);ts[Et].vis?w.makeScale(.745,2.11,.035).setPosition(Z+St,J+1.055,lt-ot*.001-mt*.02*Bo[Et]):w.makeScale(0,0,0),Wa.setMatrixAt(Et*2+ot,w)}}),Wa.instanceMatrix.needsUpdate=!0,mn=Math.max(mn,1)}let j=null;if(_n==="in"&&!Cn)for(let w of js.values()){let U=ko(w),Z=Math.hypot(et.x-w.x,et.z-w.z);if(U||Z<2.7&&w.ls.includes(et.l)){j={k:"lift",name:"Lift",id:w.id,inside:U,at:et.l,car:w.l,show:w.show==null?w.l:w.show,state:w.state,go:w.go,to:w.ls.filter(J=>!Ks.has(J))};break}}let X=j?[j.id,j.inside,j.at,j.show,j.state,j.go].join():"";X!==Rf&&(Rf=X,i.onHop&&i.onHop(j))}function Ed(){for(let o of js.values())o.rider&&(o.rider=!1,o.y=y[o.l],o.go=null,o.show=null,o.state="idle",o.open=0);Hr=!1,z.layers.set(0)}yield;let _m=(o,_,u)=>{let v=null;for(let T=0;T<ts.length;T++){let R=ts[T];R[0]===o&&Bo[T]<.75&&Math.abs(R[1]-_)<3&&Math.abs(R[3]-u)<3&&(v=v||[]).push(R[6])}return v};yield;let ur=null,yn=null,Pf=(()=>{let o=document.createElement("canvas");o.width=64,o.height=64;let _=o.getContext("2d");_.fillStyle="#1f6fe0",_.fillRect(0,0,64,64),_.fillStyle="#fff",_.beginPath(),_.moveTo(14,18),_.lineTo(34,32),_.lineTo(14,46),_.lineTo(24,46),_.lineTo(44,32),_.lineTo(24,18),_.closePath(),_.fill();let u=new Qi(o);return u.wrapS=wa,u.colorSpace=di,u.anisotropy=4,u})();function ym(o){if(ur&&(I.remove(ur),ur.traverse(R=>R.geometry&&R.geometry.dispose()),ur=null),mn=3,!o)return;ur=new ci;let _=new Ei({map:Pf,toneMapped:!1,transparent:!0,opacity:.93,side:ki,depthWrite:!1}),u=.24,v=0,T=(R,j,X=qe(0,1,0))=>{let w=new Ne;for(let Z=1;Z<R.length;Z++){let J=R[Z-1],lt=R[Z],mt=lt[0]-J[0],Et=lt[2]-J[2],ot=Math.hypot(mt,Et,lt[1]-J[1]);if(ot<.02)continue;let St=Math.hypot(mt,Et)||1,_t=-Et/St*u,Gt=mt/St*u,xe=Z<R.length-1?.12:0,Dt=Z>1?.12:0,be=mt/ot,Xt=(lt[1]-J[1])/ot,_e=Et/ot,E=[J[0]-be*Dt,J[1]-Xt*Dt,J[2]-_e*Dt],oe=[lt[0]+be*xe,lt[1]+Xt*xe,lt[2]+_e*xe],ke=v/.8,Nn=(v+ot)/.8;w.quad([E[0]-_t,E[1],E[2]-Gt],[oe[0]-_t,oe[1],oe[2]-Gt],[oe[0]+_t,oe[1],oe[2]+Gt],[E[0]+_t,E[1],E[2]+Gt],[0,1,0],Je,[[ke,1],[Nn,1],[Nn,0],[ke,0]]),v+=ot}let U=w.mesh(_,!1,!1);U&&(U.renderOrder=5,U.lv=j,ur.add(U))};for(let R of o.legs)if(R.k==="walk"){let j=y[R.l]+.11,X=[];for(let w=0;w<R.pts.length;w+=2)X.push([f(R.pts[w]),j,d(R.pts[w+1])]);T(X,[R.l])}else if(R.k==="esc"){let j=y[R.from]+.2,X=y[R.to]+.2,w=[f(R.a[0]),d(R.a[1])],U=[f(R.b[0]),d(R.b[1])],Z=Math.hypot(U[0]-w[0],U[1]-w[1])||1,J=ot=>[w[0]+(U[0]-w[0])*ot,w[1]+(U[1]-w[1])*ot],lt=1/Z,mt=J(lt),Et=J(1-lt);T([[w[0],j,w[1]],[mt[0],j,mt[1]],[Et[0],X,Et[1]],[U[0],X,U[1]]],[R.from,R.to])}else{let j=new yi(new br(.16,.16,Math.abs(y[R.to]-y[R.from]),12),new Ei({color:"#1f6fe0",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1})),X=ca.find(w=>Math.hypot(w.x-f(R.a[0]),w.z-d(R.a[1]))<1)||{cx:f(R.a[0]),cz:d(R.a[1])};j.position.set(X.cx,(y[R.to]+y[R.from])/2,X.cz),j.lv=[R.from,R.to],ur.add(j)}I.add(ur)}function Rd(o){if(!ur)return;Pf.offset.x=(Pf.offset.x-o*1.1)%1;let _=_n==="in";for(let u of ur.children)u.visible=u.lv.some(v=>!Ks.has(v)&&(_?Math.abs(v-et.l)<2:Ci==null||v===Ci)),u.material.depthTest=_;mn=Math.max(mn,1)}function Cd(o){if(Cn)return null;let _=yn.legs[yn.i];if(!_)return yn=null,i.onGuide&&i.onGuide(!1),null;if(_.k==="walk"){if(et.l!==_.l)return yn=null,i.onGuide&&i.onGuide(!1),null;let w=[f(_.pts[yn.j*2]),d(_.pts[yn.j*2+1])],U=w[0]-et.x,Z=w[1]-et.z,J=Math.hypot(U,Z),lt=yn.j>=_.pts.length/2-1;if(J<(lt?.3:.55))return lt?(yn.i++,yn.j=0):yn.j++,yn.stuck=0,[0,0,1];let mt=yn.i*1e4+yn.j;if(yn.best=Math.min(yn.last!==mt?1e9:yn.best,J),yn.last!==mt&&(yn.last=mt,yn.stuck=0),(J>yn.best+.01||Math.hypot(ti[0],ti[1])<.3)&&(yn.stuck+=o),yn.stuck>9)return yn=null,i.onGuide&&i.onGuide(!1,!0),null;let Et=lt?Math.min(2.6,J*3+.5):2.6;return[U/J*Et,Z/J*Et]}if(_.k==="esc"||_.k==="stairs"){let w=Si.find(U=>{let Z=_.to>_.from?U.lo:U.hi;return U.f===Math.min(_.from,_.to)&&U.t===Math.max(_.from,_.to)&&Math.hypot(Z[0]-f(_.a[0]),Z[1]-d(_.a[1]))<1});return w?(yn.i++,yn.j=0,w.way=_.to>_.from?1:-1,Cn={e:w,way:w.way,s:w.way>0?.02:w.run+1.98,v:0},null):If(_)}let u=w=>ca.find(U=>U.l===w&&Math.hypot(U.x-f(w===_.from?_.a[0]:_.b[0]),U.z-d(w===_.from?_.a[1]:_.b[1]))<1.3),v=u(_.from),T=v&&js.get(v.id);if(!T)return If(_);let R=(w,U,Z)=>{let J=w-et.x,lt=U-et.z,mt=Math.hypot(J,lt),Et=Math.min(1.7,mt*3+.3);return mt<Z?null:[J/mt*Et,lt/mt*Et]};if(yn.w=(yn.w||0)+o,yn.w>60)return yn.w=0,If(_);if(et.l===_.from&&!T.rider&&T.l!==_.to||T.rider){if(T.rider||T.state==="moving"&&T.go!==_.from)return[0,0];if(!ko(T)||T.l!==_.from){if(T.l!==_.from){if(T.state!=="moving"&&T.go==null){let U=T.ls.indexOf(_.from),Z=T.ls[U?U-1:1];T.l=Z,T.y=y[Z],T.open=0,T.state="idle",ga(T.id,_.from)}return[0,0]}return T.open<.95?((T.state==="idle"||T.state==="closing")&&ga(T.id,_.from),[0,0]):R(T.x,T.z,.08)||[0,0]}let w=R(T.x,T.z,.12);return w||(T.go==null&&ga(T.id,_.to),[0,0])}if(T.open<.95)return(T.state==="idle"||T.state==="closing")&&ga(T.id,_.to),[0,0];let j=u(_.to),X=R(j?j.x:T.x,j?j.z:T.z,.35);return X||(yn.i++,yn.j=0,yn.w=0,null)}function If(o){return yn.i++,yn.j=0,[et.x,et.z]=[f(o.b[0]),d(o.b[1])],et.l=o.to,et.y=y[o.to],Cn=null,i.onLevel(et.l),ys(),null}yield;let vm=s?pe[0][0][0]:null,jl=(o,_)=>s&&Math.hypot(o,_)<330&&!Gi(vm,x(o),g(_)),xa=(o,_,u)=>Qe(o,x(_),g(u))||o===0&&jl(_,u),Go=(o,_,u,v,T,R=.28)=>{let j=v-_,X=T-u,w=Math.hypot(j,X)||1,U=v+j/w*R,Z=T+X/w*R;for(let J of Ld(o,_,u)[0]){let lt=J[2]-J[0],mt=J[3]-J[1],Et=U-_,ot=Z-u,St=Et*mt-ot*lt;if(Math.abs(St)<1e-9)continue;let _t=((J[0]-_)*mt-(J[1]-u)*lt)/St,Gt=((J[0]-_)*ot-(J[1]-u)*Et)/St;if(_t>=0&&_t<=1&&Gt>=-.01&&Gt<=1.01)return!0}return!1};yield;let Xr=.27,Xa=4,Pd=e.levels.map(()=>null),Id=(o,_)=>(o+500)*1e3+_+500;function Ld(o,_,u){let v=Dd(o,_,u),T=_m(o,_,u),R=cm(o,_,u);return T||R?[T?v[0].concat(T):v[0],R?v[1].concat(R):v[1]]:v}function Dd(o,_,u){let v=Pd[o];if(!v){v=Pd[o]=new Map;let T=(R,j,X,w,U,Z)=>{for(let J=Math.floor((Math.min(R,X)-Z)/Xa);J<=Math.floor((Math.max(R,X)+Z)/Xa);J++)for(let lt=Math.floor((Math.min(j,w)-Z)/Xa);lt<=Math.floor((Math.max(j,w)+Z)/Xa);lt++){let mt=Id(J,lt),Et=v.get(mt);Et||v.set(mt,Et=[[],[]]),Et[U.length===4?0:1].push(U)}};for(let R of o===0?pn[0].concat(vd):pn[o])T(R[0],R[1],R[2],R[3],R,.5);for(let R of Rn[o])T(R[0],R[1],R[0],R[1],R,R[2]+.5)}return v.get(Id(Math.floor(_/Xa),Math.floor(u/Xa)))||[[],[]]}function _a(o,_,u){let v=0;for(let T=0;T<4;T++){let[R,j]=Ld(o,_,u),X=!1;for(let w of R){let U=w[2]-w[0],Z=w[3]-w[1],J=vi(((_-w[0])*U+(u-w[1])*Z)/(U*U+Z*Z||1),0,1),lt=_-w[0]-U*J,mt=u-w[1]-Z*J,Et=Math.hypot(lt,mt);Et<Xr&&Et>1e-6&&(_+=lt/Et*(Xr-Et),u+=mt/Et*(Xr-Et),v=Math.max(v,Xr-Et),X=!0)}for(let w of j){let U=_-w[0],Z=u-w[1],J=Math.hypot(U,Z)||1e-6;J<w[2]+Xr&&(_+=U/J*(w[2]+Xr-J),u+=Z/J*(w[2]+Xr-J),v=Math.max(v,w[2]+Xr-J),X=!0)}if(!X)break}return[_,u,v]}function Lf(o,_,u){for(let v=0;v<60;v+=.5)for(let T=0;T<(v?16:1);T++){let R=T*Math.PI/8,j=_+Math.cos(R)*v,X=u+Math.sin(R)*v;if(xa(o,j,X)&&!ds(o,j,X,.1)&&_a(o,j,X)[2]<.02&&(v>12||fr(j,X,1.5).filter(w=>xa(o,w[0],w[1])&&!Go(o,j,X,w[0],w[1])&&_a(o,w[0],w[1])[2]<.1).length>3))return[j,X]}return[_,u]}yield;let dr=[0,0],vs=new Set,ti=[0,0],Ms=[0,0],Qs=4.6,ks=4.6,ls=0,qr=0,Yr=!1,Zi=null,Zr=()=>Df&&Qs>.95,Vo=0,qa=0,bi=null,Ql=0,Df=!0,ss=null,$r=0,Nf=1;try{matchMedia("(prefers-reduced-motion: reduce)").matches&&(Nf=0)}catch{}yield;let Rr=new yi(new El(.28,.42,28),new Ei({color:"#12a07a",transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));Rr.rotation.x=-Math.PI/2,Rr.visible=!1,Rr.renderOrder=6,I.add(Rr);function Nd(o){if(!bs.size&&Math.abs(Ms[0])+Math.abs(Ms[1])>.002){et.yaw+=Ms[0]*o,et.pitch=vi(et.pitch+Ms[1]*o,-1.2,1.2);let Dt=Math.exp(-o*7);Ms[0]*=Dt,Ms[1]*=Dt,mn=2}if((Yr||vs.has(" "))&&ls<=0&&!Hr&&!yn&&(qr=8.2,ls=.001),ls>0){qr-=27*o,ls+=qr*o;let Dt=ge(et.l,x(et.x),g(et.z));Dt&&ls>Dt-et.y-2.05&&(ls=Math.max(.001,Dt-et.y-2.05),qr=Math.min(qr,0)),ls<=0&&(ls=qr=0),mn=2,tr=performance.now()}(vs.has("arrowleft")||vs.has("arrowright"))&&(et.yaw+=(vs.has("arrowleft")?1:-1)*2.2*o,mn=2),Hr&&(ti[0]=ti[1]=0,yn&&Cd(o));let _=yn?Cd(o):null,u=dr[0],v=dr[1];vs.has("a")&&(u-=1),vs.has("d")&&(u+=1),(vs.has("w")||vs.has("arrowup"))&&(v-=1),(vs.has("s")||vs.has("arrowdown"))&&(v+=1);let T=Math.hypot(u,v);if(ie&&(u=v=T=0,Yr=!1,vs.delete(" ")),T>1&&(u/=T,v/=T,T=1),T<.1&&(u=v=T=0),T&&Zr()&&!bs.size&&!vs.size&&(et.yaw-=u*.85*o,mn=2),Cn){let Dt=Cn.e,be=Dt.run+2,Xt=Math.cos(et.yaw),_e=Math.sin(et.yaw),E=T?(T<.92?.5+1.6*T:2.9)/(Dt.st?1.35:1.5):0,oe=(u*Xt+v*_e)*E,ke=(-u*_e+v*Xt)*E,Nn=oe*Dt.dx+ke*Dt.dz,dt=-oe*Dt.dz+ke*Dt.dx;T&&yn&&(yn=null,i.onGuide&&i.onGuide(!1)),yn&&(Nn=Cn.way*(Dt.st?1.5:.9)),bi&&(Nn=Cn.way*1.3),Cn.va=(Cn.va||0)+(Nn-(Cn.va||0))*(1-Math.exp(-o*8)),Cn.vl=(Cn.vl||0)+(dt-(Cn.vl||0))*(1-Math.exp(-o*8));let K=Cn.s>.6&&Cn.s<be-.6,C=(Cn.va+(Dt.st?0:Cn.way*(Dt.belt?.9:.62)*(K?1:.8)))*o;Cn.s+=C,Cn.v=vi(Cn.v+Cn.vl*o,-(Dt.w/2-.24),Dt.w/2-.24);let q=vi((Cn.s-1)/Dt.run,0,1);if(et.x=Dt.lo[0]+Dt.dx*Cn.s-Dt.dz*Cn.v,et.z=Dt.lo[1]+Dt.dz*Cn.s+Dt.dx*Cn.v,et.y=y[Dt.f]+Dt.rise*(Dt.st?vi((Cn.s-1)/Dt.run+.02,0,1):q),qa+=Math.abs(Cn.va)*o*2.1,ti[0]=Dt.dx*Cn.va,ti[1]=Dt.dz*Cn.va,Math.abs(Cn.va)>.1&&($r+=Math.atan2(Math.sin(Math.atan2(-ti[0],-ti[1])-$r),Math.cos(Math.atan2(-ti[0],-ti[1])-$r))*(1-Math.exp(-o*8))),yn){let B=Math.atan2(-Dt.dx*Cn.way,-Dt.dz*Cn.way)-et.yaw;B=Math.atan2(Math.sin(B),Math.cos(B)),et.yaw+=B*(1-Math.exp(-o*3))}let V=Cn.s>be/2?Dt.t:Dt.f;if(V!==et.l&&(et.l=V,i.onLevel(V),ys()),Cn.s<=0||Cn.s>=be){let B=Cn.s>=be,Y=B?Dt.t:Dt.f;et.l!==Y&&(et.l=Y,i.onLevel(Y)),et.y=y[Y];let wt=B?1:-1;ti[0]=Dt.dx*wt*1.2,ti[1]=Dt.dz*wt*1.2,et.x+=Dt.dx*wt*.12,et.z+=Dt.dz*wt*.12,[et.x,et.z]=_a(Y,et.x,et.z),Cn=null,Dt.way=1,Vo=0,ys()}Ho(),tr=performance.now(),mn=2;return}if(Hr){mn=2;return}if(ss){let Dt=1-Math.exp(-o*2.2),be=ss[0]-et.x,Xt=ss[1]-et.z,_e=Math.hypot(be,Xt);if(_e>.03&&(et.x+=be*Dt,et.z+=Xt*Dt,qa+=_e*Dt*2.1,$r=Math.atan2(-be,-Xt),mn=2),ss[2]!=null){let E=ss[2]-et.yaw;E=Math.atan2(Math.sin(E),Math.cos(E)),Math.abs(E)>.004&&(et.yaw+=E*Dt,mn=2)}et.y+=((jl(et.x,et.z)?0:y[et.l])-et.y)*Dt}T&&(bi=null,yn&&(yn=null,i.onGuide&&i.onGuide(!1)),ss&&(ss=null,i.onSteer()));let R=T?(T<.92?.6+4*T:4.7)/T:0,j=Math.cos(et.yaw),X=Math.sin(et.yaw),w=(u*j+v*X)*R,U=(-u*X+v*j)*R;if(bi){let Dt=bi[0]-et.x,be=bi[1]-et.z,Xt=Math.hypot(Dt,be);if(Xt<.25)bi=null;else{let _e=Math.min(3.2,Xt*2.5+.4);w=Dt/Xt*_e,U=be/Xt*_e}}if(_&&yn&&!T){if(_.length<3){if(w=_[0],U=_[1],Math.abs(w)+Math.abs(U)>.05){let Dt=Math.atan2(-w,-U)-et.yaw;Dt=Math.atan2(Math.sin(Dt),Math.cos(Dt)),et.yaw+=Dt*(1-Math.exp(-o*3)),et.pitch+=(-.06-et.pitch)*(1-Math.exp(-o*2))}}else w=ti[0],U=ti[1];mn=2}let Z=1-Math.exp(-o*(T&&Zr()?18:T||bi||_?9:18));ti[0]+=(w-ti[0])*Z,ti[1]+=(U-ti[1])*Z;let J=Math.hypot(ti[0],ti[1]);if(J<.03&&(ti[0]=ti[1]=0,!T&&!bi&&!_)){Rr.visible=!1;return}tr=performance.now();let lt=Math.max(1,Math.ceil(J*o/.12)),mt=et.x,Et=et.z,ot=(Dt,be)=>xa(et.l,Dt,be);for(let Dt=0;Dt<lt;Dt++){let be=ti[0]*o/lt,Xt=ti[1]*o/lt,_e=!1;for(let[E,oe]of[[be,Xt],[be,0],[0,Xt]]){if(Math.abs(E)+Math.abs(oe)<1e-7)continue;let[ke,Nn]=_a(et.l,et.x+E,et.z+oe);if(ot(ke,Nn)&&Math.hypot(ke-et.x,Nn-et.z)<.6&&!Go(et.l,et.x,et.z,ke,Nn,0)){et.x=ke,et.z=Nn,_e=!0;break}}if(!_e)break}let St=Math.hypot(et.x-mt,et.z-Et);if(o>0&&St<J*o*.5){let Dt=Math.max(.25,St/(J*o||1));ti[0]*=Dt,ti[1]*=Dt}bi&&St<.15*J*o?(Ql+=o,Ql>.5&&(bi=null)):Ql=0,qa+=St*2.1;let _t=et.l===0&&jl(et.x,et.z)?-.05:y[et.l];if(et.y+=(_t-et.y)*(1-Math.exp(-o*10)),St>1e-4){let Dt=Math.atan2(-ti[0],-ti[1])-$r;Dt=Math.atan2(Math.sin(Dt),Math.cos(Dt)),$r+=Dt*(1-Math.exp(-o*(Zr()?15:10))),Ho()}Rr.visible=!!bi,bi&&Rr.position.set(bi[0],y[et.l]+.07,bi[1]),mn=2;let Gt=et.x-mt,xe=et.z-Et;if(J=St,!yn)for(let Dt of Si){if(Ks.has(Dt.f)||Ks.has(Dt.t))continue;let be=et.l===Dt.f,Xt=et.l===Dt.t;if(!be&&!Xt)continue;let _e=be?Dt.lo:Dt.hi,E=Math.hypot(_e[0]-et.x,_e[1]-et.z),oe=(be?1:-1)*(Gt*Dt.dx+xe*Dt.dz)/(J||1),ke=-(et.x-Dt.lo[0])*Dt.dz+(et.z-Dt.lo[1])*Dt.dx,Nn=(et.x-Dt.lo[0])*Dt.dx+(et.z-Dt.lo[1])*Dt.dz;if(E<1.1&&Math.abs(ke)<Dt.w/2+.12&&oe>.4&&Nn>.02&&Nn<Dt.run+1.98){let dt=!!bi;if(Rr.visible=!1,Dt.way=be?1:-1,Cn={e:Dt,way:Dt.way,s:Nn,v:ke},bi=dt?bi:null,bi){let K=(bi[0]-Dt.lo[0])*Dt.dx+(bi[1]-Dt.lo[1])*Dt.dz;be?K<1:K>Dt.run+1,bi=null}break}}}function Ho(){let o=Date.now();o-Vo>350&&(Vo=o,i.onMove(et.l,x(et.x),g(et.z)))}yield;let bs=new Map,tc=0,Cr=null,Ud=0,es=document.createElement("div");es.style.cssText="position:fixed;right:22px;width:112px;height:112px;border-radius:50%;background:#ffffff40;border:2px solid #ffffffb0;touch-action:none;z-index:2;display:none",es.innerHTML='<i style="position:absolute;left:32px;top:32px;width:44px;height:44px;border-radius:50%;background:#fffffff0;box-shadow:0 1px 6px #0005"></i>',es.setAttribute("aria-label","Walk"),n.parentNode.insertBefore(es,n.nextSibling),es.style.right="auto",es.style.left="24px",es.style.pointerEvents="none",es.style.transition="opacity .2s";let cs=document.createElement("button");cs.type="button",cs.setAttribute("aria-label","Jump"),cs.innerHTML='<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 1px 2px #0008)"><path d="M12 20V5M5.500 11.500L12 5l6.500 6.500"/></svg>',cs.style.cssText="position:fixed;right:26px;width:76px;height:76px;border-radius:50%;background:#ffffff40;border:2px solid #ffffffb0;padding:0;display:none;align-items:center;justify-content:center;touch-action:none;z-index:2;-webkit-tap-highlight-color:transparent;user-select:none",es.after(cs),cs.onpointerdown=o=>{Yr=!0,tr=performance.now(),cs.style.background="#ffffff80";try{cs.setPointerCapture(o.pointerId)}catch{}o.preventDefault()},cs.onpointerup=cs.onpointercancel=()=>{Yr=!1,cs.style.background="#ffffff40"},cs.oncontextmenu=o=>o.preventDefault(),cs.onkeydown=o=>{o.key==="Enter"&&(Yr=!0,setTimeout(()=>{Yr=!1},80))};let Uf=o=>{o=o&&!ie,es.style.display=o?"block":"none",cs.style.display=o?"flex":"none"},ec=()=>{es.style.left="24px",es.style.top=_s-142+"px",cs.style.top=_s-122+"px",es.style.opacity=.75,es.firstChild.style.transform=""},Mm=o=>{let _=o.clientX-Zi.x,u=o.clientY-Zi.y,v=Math.hypot(_,u);if(v>44&&(Zi.x+=_*(1-44/v),Zi.y+=u*(1-44/v),_*=44/v,u*=44/v),Zi.far<9)return;dr[0]=_/44,dr[1]=u/44;let T=n.getBoundingClientRect();es.style.opacity=1,es.style.left=vi(Zi.x,60,Js-60)-56+"px",es.style.top=vi(Zi.y-T.top,60,_s-50)-56+"px",es.firstChild.style.transform=`translate(${_*.78}px,${u*.78}px)`};yield;let nc=o=>{if(_n!=="in"||/INPUT/.test(o.target.tagName))return;let _=o.key.toLowerCase();/^(w|a|s|d| |arrow(up|down|left|right))$/.test(_)&&!(_===" "&&/BUTTON|A/.test(o.target.tagName)&&o.target!==cs)&&(o.type==="keydown"?vs.add(_):vs.delete(_),o.preventDefault())};addEventListener("keydown",nc),addEventListener("keyup",nc),yield;let Fd=(o,_,u)=>{let v=new ce(o/Js*2-1,1-_/_s*2),T=new La;return T.setFromCamera(v,z),T.ray.intersectPlane(new Is(qe(0,1,0),-u),qe(0,0,0))};n.onpointerdown=o=>{try{n.setPointerCapture(o.pointerId)}catch{}if(_n==="in"&&!Zi&&!ie){let _=n.getBoundingClientRect(),u=o.clientX-_.left,v=o.clientY-_.top;if(o.pointerType==="mouse"?Math.hypot(u-80,v-_s+86)<60:u<Js*.45&&v>_s*.4){Zi={id:o.pointerId,x:o.clientX,y:o.clientY,x0:o.clientX,y0:o.clientY,far:0,t:Date.now()};return}}if(bs.set(o.pointerId,[o.clientX,o.clientY]),bs.size===1)tc=0,Ud=Date.now();else{tc=99;let[_,u]=[...bs.values()];Cr=[Math.hypot(_[0]-u[0],_[1]-u[1]),Math.atan2(u[1]-_[1],u[0]-_[0])]}},n.onpointermove=o=>{if(tr=performance.now(),Zi&&Zi.id===o.pointerId){Zi.far=Math.max(Zi.far,Math.hypot(o.clientX-Zi.x0,o.clientY-Zi.y0)),Mm(o);return}let _=bs.get(o.pointerId);if(!_)return;let u=o.clientX-_[0],v=o.clientY-_[1];if(_[0]=o.clientX,_[1]=o.clientY,tc+=Math.abs(u)+Math.abs(v),mn=2,_n==="in"){if(bs.size===1){let T=performance.now(),R=Math.max(8,T-(Ms.t||0))/1e3;Ms.t=T;let j=-u*.0062,X=-v*.0052;et.yaw+=j,et.pitch=vi(et.pitch+X,-1.2,1.2),Ms[0]=Ms[0]*.6+vi(j/R,-5,5)*.4,Ms[1]=Ms[1]*.6+vi(X/R,-4,4)*.4,ss&&(ss[2]=null)}else if(bs.size===2&&Cr){let[T,R]=[...bs.values()],j=Math.hypot(T[0]-R[0],T[1]-R[1]);Qs=vi(Qs*Cr[0]/Math.max(20,j),.6,11),Cr=[j,0]}return}if(bs.size===1&&!(o.buttons&2))gi.yaw-=u*.0075,gi.pitch+=v*.006;else{let T=gi.d/_s*.85/Math.max(1,bs.size),R=Math.cos(oi.yaw),j=Math.sin(oi.yaw);if(gi.x-=(u*R+v*j)*T,gi.z-=(-u*j+v*R)*T,bs.size===2&&Cr){let[X,w]=[...bs.values()],U=Math.hypot(X[0]-w[0],X[1]-w[1]),Z=Math.atan2(w[1]-X[1],w[0]-X[0]);gi.d*=Cr[0]/Math.max(20,U);let J=Z-Cr[1];J>Math.PI&&(J-=Math.PI*2),J<-Math.PI&&(J+=Math.PI*2),gi.yaw+=J,Cr=[U,Z]}}Oo()},n.onpointerup=n.onpointercancel=o=>{if(Zi&&Zi.id===o.pointerId){let u=Zi;if(Zi=null,dr[0]=dr[1]=0,ec(),o.type!=="pointercancel"&&u.far<9&&Date.now()-u.t<600){let v=n.getBoundingClientRect();Od(o.clientX-v.left,o.clientY-v.top)}return}if(!bs.delete(o.pointerId)||(Cr=null,performance.now()-(Ms.t||0)>60&&(Ms[0]=Ms[1]=0),o.type==="pointercancel"||tc>9||bs.size||Date.now()-Ud>600))return;let _=n.getBoundingClientRect();Od(o.clientX-_.left,o.clientY-_.top)},n.oncontextmenu=o=>o.preventDefault(),n.onwheel=o=>{o.preventDefault(),_n==="out"?(gi.d*=Math.exp(o.deltaY*.0012),Oo()):Qs=vi(Qs*Math.exp(o.deltaY*.0012),.6,11),mn=2};function Od(o,_){let u=null,v=34;for(let[Z,J]of Ha)if(J.s.visible){let lt=J.s.position.clone().add(qe(0,J.s.scale.y*.28,0)).project(z);if(lt.z>1)continue;let mt=Math.hypot((lt.x+1)/2*Js-o,(1-lt.y)/2*_s-_);mt<v&&(v=mt,u=Z)}if(u)return i.onPerson(u);if(_n==="in"&&(ie||i.noLifts))return;if(_n==="in"&&!Cn&&!Hr){let Z=new La;Z.setFromCamera(new ce(o/Js*2-1,1-_/_s*2),z);for(let lt of js.values())if(lt.ls.includes(et.l)&&!ko(lt)&&Math.hypot(lt.x-et.x,lt.z-et.z)<6&&(lt.l!==et.l||lt.open<.1)){let mt=new Ds(qe(lt.x-1.2,y[et.l],lt.z-1.2),qe(lt.x+1.2,y[et.l]+2.4,lt.z+1.2));if(Z.ray.intersectsBox(mt)){ga(lt.id,et.l),tr=performance.now();return}}let J=Fd(o,_,y[et.l]);if(J&&Math.hypot(J.x-et.x,J.z-et.z)<22&&xa(et.l,J.x,J.z)&&z.getWorldDirection(qe(0,0,0)).dot(J.clone().sub(z.position))>0){let[lt,mt]=_a(et.l,J.x,J.z);if(!Go(et.l,et.x,et.z,lt,mt,0)){ss&&(ss=null,i.onSteer()),bi=[lt,mt],Ql=0,tr=performance.now();return}}}if(_n==="out"&&Ci!=null){let Z=Fd(o,_,y[Ci]);if(!Z)return;let J=x(Z.x),lt=g(Z.z),mt=ye(Ci,J,lt);return J<0||lt<0||J>1e3||lt>a?void 0:i.onTap(Ci,J,lt,mt?mt.r:null,!0)}let T=new La;T.setFromCamera(new ce(o/Js*2-1,1-_/_s*2),z);let R=[];Te.forEach((Z,J)=>{Z.visible&&Z.traverseVisible(lt=>{lt.isMesh&&!lt.isInstancedMesh&&(lt.lvl=J,R.push(lt))})});let j=T.intersectObjects(R,!1)[0];if(!j)return;let X=j.object.lvl,w=j.point.clone().addScaledVector(T.ray.direction,.4),U=ye(X,x(w.x),g(w.z));i.onTap(X,x(w.x),g(w.z),U?U.r:null,!1)}yield;let tr=0,ic=0,Ff=0,Bd=0,sc=0,rc=0,zd=!1,bm=()=>_n==="in"||oi.d<75;function Of(){if(wf(),Td(),pa.visible=!!ua&&(_n==="in"||Ci==null||ua[0]<=Ci),pa.visible){let o=qe(f(ua[1]),y[ua[0]]+(_n==="in"?2.6:3),d(ua[2])),_=Math.max(1,z.position.distanceTo(o)*.035);pa.position.copy(o),pa.scale.setScalar(_)}Nf&&(Kt.value=performance.now()/1e3%3600,nt.uniforms.ct.value=Kt.value),S.render(I,z)}function kd(o){if(bd||(requestAnimationFrame(kd),zd))return;let _=Math.min(.1,(o-Bd)/1e3||0);if(Bd=o,!document.hidden){for(let u in gi){let v=gi[u]-oi[u];Math.abs(v)>8e-4&&(oi[u]+=v*Math.min(1,_*11),mn=Math.max(mn,1))}if(_n==="in"&&(Nd(_),Sd()),zs&&zs.tick(_),Er&&Er.tick(_),Mf.length&&_n==="in"&&et.l>3){for(let u of Mf)u.rotation.y+=_*1.5;mn=Math.max(mn,1)}Ad(_),Rd(_),Va&&o-tr<25e3&&(_n==="in"?et.l<3||!0:oi.d<420)&&(ic+=_,ic>.03&&(Va(Math.min(.1,ic)),ic=0,mn=Math.max(mn,1))),Td(),bm()&&Si.some(u=>u.g.visible)&&(Ff+=_,Ga(Ff),mn=Math.max(mn,1)),mn>0&&(mn--,Of(),rc++,rc>20&&(sc=sc*.95+_*.05,sc>.045&&k>1&&rc>60&&(k=Math.max(1,k-.5),S.setPixelRatio(k),S.setSize(Js,_s,!0),rc=0,sc=0)))}}function Sm(o){fm=o,ct.intensity=o?.9:2.9,ct.color.set(o?"#9db8ff":"#fff1d8"),bt.intensity=o?1.25:2.05,bt.color.set(o?"#5b76b5":"#dcecff"),bt.groundColor.set(o?"#5a4a35":"#c9c0ae"),nt.uniforms.a.value.set(o?"#050a1a":"#3f86cf"),nt.uniforms.b.value.set(o?"#1d2b4a":"#dcebf3"),I.fog.color.set(o?"#1d2b4a":"#dcebf3"),zt.wk.value=o?1.5:.5,nt.uniforms.cl.value=o?.12:1,Bt.glass.emissive.set(o?"#c08a3a":"#000"),Bt.suite&&Bt.suite.emissive.set(o?"#ffe0b0":"#000"),Bt.hill&&(Bt.hill.color.set(o?"#1a2233":"#fff"),Bt.farB.color.set(o?"#39445c":"#fff")),Bt.sky2&&Bt.sky2.color.set(o?"#1b2740":"#fff"),Md.color.set(o?"#ffe2a0":"#f3f0e4"),mn=3}let Bf={resize:dm,setNight:Sm,render:Of,people:()=>{mn=2},steps:Ga,hold:o=>{zd=o,o||(mn=3,tr=performance.now())},cam:()=>({...oi,mode:_n,lv:Ci,eye:{...et},ride:!!Cn}),info:()=>S.info.render,heavy(){let o=[];return I.traverse(_=>{if(_.isMesh){let u=_.geometry,v=(u.index?u.index.count:u.attributes.position.count)/3*(_.isInstancedMesh?_.count:1);o.push([Math.round(v/1e3),_.count||0,_.parent.type+Te.indexOf(_.parent),_.material.color&&_.material.color.getHexString()])}}),o.sort((_,u)=>u[0]-_[0]).slice(0,22)},drive:o=>Va&&Va(o),snap(){Object.assign(oi,gi)},view(o){Df=o,o&&Qs<1.5&&(Qs=4.6),mn=3},get third(){return Zr()},game(o){ie=!!o.stay,Df=!o.stay;for(let _ of me)_.visible=!1;for(let _ of Oe)_.visible=!!o.signs;qn.visible=se.visible=!!o.signs,_n==="in"&&(Uf(!0),ec()),mn=3},settle(){for(let o=0;o<40;o++)wf()},jump(o){Yr=o},get air(){return ls},clear:(o,_,u)=>_a(o,f(_),d(u)),drv:()=>Er,solids:()=>({sol:Mi,obs:Rn,walls:pn,TR:ka,LIFTS:Vr,PAVS:Hi,ESC:Si}),glide(o,_,u,v){_n==="in"&&(o!==et.l&&(et.l=o,et.y=y[o],ys()),ss=[f(_),d(u),v],bi=null,Cn=null,Math.hypot(ss[0]-et.x,ss[1]-et.z)>25&&(et.x=ss[0],et.z=ss[1]),tr=performance.now(),mn=2)},face(o,_){et.yaw=o,et.pitch=_||0,mn=2},orbit(o){Object.assign(gi,o),Oo(),mn=2},push(o,_){dr[0]=o,dr[1]=_},tick:Nd,route:ym,lift:ga,get crowd(){return!!zs&&zs.on},set crowd(o){zs&&(zs.on=o,zs.tick(0))},crowdTick:o=>{zs&&zs.tick(o),Ad(o,!0),Rd(o),Er&&Er.tick(o)},guide(o){if(!o){yn=null;return}let _=o.legs[0];Bf.enter(_.l!=null?_.l:_.from,..._.pts||_.a),et.x=f((_.pts||_.a)[0]),et.z=d((_.pts||_.a)[1]),_.pts&&_.pts.length>2&&(et.yaw=Math.atan2(-(_.pts[2]-_.pts[0]),-(_.pts[3]-_.pts[1]))),yn={legs:o.legs,i:0,j:0,stuck:0},i.onGuide&&i.onGuide(!0)},get guiding(){return!!yn},where:()=>[x(et.x),g(et.z),et.l],nav(o){let _=Math.ceil(1e3/o),u=Math.ceil(a/o),v=[];for(let U=0;U<M;U++){let Z=new Uint8Array(_*u);for(let mt=0;mt<Z.length;mt++){let Et=(mt%_+.5)*o,ot=((mt/_|0)+.5)*o;Z[mt]=Qe(U,Et,ot)?1:0}let J=.3,lt=(mt,Et,ot,St,_t)=>{for(let Gt=Math.max(0,Math.floor(g(Et)/o));Gt<=Math.min(u-1,g(St)/o);Gt++)for(let xe=Math.max(0,Math.floor(x(mt)/o));xe<=Math.min(_-1,x(ot)/o);xe++)_t(f((xe+.5)*o),d((Gt+.5)*o))<J&&(Z[Gt*_+xe]=0)};for(let mt of pn[U].concat(ts.filter(Et=>Et[0]===U).map(Et=>Et[6])))lt(Math.min(mt[0],mt[2])-J,Math.min(mt[1],mt[3])-J,Math.max(mt[0],mt[2])+J,Math.max(mt[1],mt[3])+J,(Et,ot)=>Os(Et,ot,mt));for(let mt of Rn[U])lt(mt[0]-mt[2]-J,mt[1]-mt[2]-J,mt[0]+mt[2]+J,mt[1]+mt[2]+J,(Et,ot)=>Math.hypot(Et-mt[0],ot-mt[1])-mt[2]);for(let mt of Si)(U===mt.f||U===mt.t)&&lt(mt.x-mt.run/2-1,mt.z-mt.run/2-1,mt.x+mt.run/2+1,mt.z+mt.run/2+1,(Et,ot)=>{let St=Math.abs((Et-mt.x)*mt.dx+(ot-mt.z)*mt.dz)-mt.run/2-.3,_t=Math.abs(-(Et-mt.x)*mt.dz+(ot-mt.z)*mt.dx)-mt.w/2-.15;return St<0&&_t<0?0:9});v.push(Z)}let T=[],R=[],j=(U,Z,J,lt)=>T.push([U,Math.round(x(Z)*10)/10,Math.round(g(J)*10)/10,lt]);Si.forEach(U=>{let Z=R.push(U.st?["stairs",U.hedge?"Garden steps":"Tree house steps",Math.round(Math.hypot(U.run,U.rise)/.65/(U.t-U.f))]:["esc",U.belt?"Travelator":"Escalator",Math.round((Math.hypot(U.run,U.rise)+1.5)/(U.belt?.9:.62))])-1;j(U.f,U.lo[0],U.lo[1],Z),j(U.t,U.hi[0],U.hi[1],Z)});let X=new Map;ca.forEach(U=>{X.has(U.id)||X.set(U.id,R.push([U.k,U.name,U.k==="lift"?0:14])-1),j(U.l,U.x,U.z,X.get(U.id))});let w=kt.map((U,Z)=>U.map(J=>{if(J.pav){let _t=Hi.find(xe=>Math.hypot(xe.u-J.x,xe.v-J.y)<14),Gt=_t&&_t.gate[Z];return Z>2?Gt?[x(Gt.x),g(Gt.z)]:0:[J.x,J.y]}if(!(J.door>=0))return 0;let lt=J.p,mt=lt.length/2,Et=J.door*2,ot=(J.door+1)%mt*2,St=Math.hypot(lt[ot]-lt[Et],lt[ot+1]-lt[Et+1])||1;return[(lt[Et]+lt[ot])/2-(lt[ot+1]-lt[Et+1])/St*3.5,(lt[Et+1]+lt[ot+1])/2+(lt[ot]-lt[Et])/St*3.5]}));return{c:o,w:_,h:u,lev:v,nodes:T,links:R,doors:w}},hide(o){Ks.clear(),o.forEach(_=>Ks.add(_)),ys()},level(o){Ci=o,_n==="in"?o!=null&&o!==et.l&&(Cn=null,Ed(),yn=null,bi=null,ti[0]=ti[1]=0,[et.x,et.z]=Lf(o,et.x,et.z),et.l=o,et.y=y[o],Ho()):o!=null&&(gi.y=y[o],gi.pitch<.85&&(gi.pitch=1),gi.d=Math.min(gi.d,rt*1.15/Math.min(1,z.aspect*1.15))),ys()},whole(){Ci=null,_n==="in"&&Bf.leave(),Object.assign(gi,Sf()),ys()},zoom(o){_n==="out"?(gi.d/=o,Oo()):Qs=vi(Qs/o,.6,11),mn=2},goTo(o,_,u){if(ua=[o,_,u],_n==="in"){let[v,T]=Lf(o,f(_),d(u));et.x=v,et.z=T,et.l=o,et.y=y[o],Cn=null,ys();return}Ci=o,Object.assign(gi,{x:f(_),y:y[o],z:d(u),d:34,pitch:.95}),Oo(),ys()},mark(o){ua=o,mn=2},front(o,_=5){for(let u of kt)for(let v of u)if(v.r[0]===o){if(v.pav||!(v.door>=0))return{l:v.l,x:v.x,y:v.y,yaw:0};let T=b(v.p),R=T.length/2,j=v.door*2,X=(v.door+1)%R*2,w=Math.hypot(T[X]-T[j],T[X+1]-T[j+1]),U=(T[X+1]-T[j+1])/w,Z=-(T[X]-T[j])/w;return{l:v.l,x:x((T[j]+T[X])/2+U*_),y:g((T[j+1]+T[X+1])/2+Z*_),yaw:Math.atan2(U,Z)}}return null},enter(o,_,u){let v=ye(o,_,u),T=f(_),R=d(u);if([T,R]=Lf(o,T,R),Object.assign(et,{x:T,z:R,l:o,y:y[o],pitch:-.02}),!(v&&v.door>=0)){let j=0;for(let X=0;X<16;X++){let w=X*Math.PI/8,U=0;for(;U<30&&xa(o,T-Math.sin(w)*U,R-Math.cos(w)*U)&&!Go(o,T,R,T-Math.sin(w)*U,R-Math.cos(w)*U);)U+=1.5;U>j&&(j=U,et.yaw=w)}}_n="in",bi=ss=null,ti[0]=ti[1]=0,Uf(!0),ec(),ks=Zr()?Math.min(Qs,2):.6,$r=et.yaw,ls=qr=0,Cn=null,ys(),Zr()&&(Vo=0,Ho())},leave(){_n="out",Ed(),Cn=null,yn=null,Rf="",i.onHop&&i.onHop(null),Rr.visible=!1,ss=bi=null,Uf(!1),Zi=null,Yr=!1,ls=qr=0,vs.clear(),dr[0]=dr[1]=0,Object.assign(gi,{x:et.x,z:et.z,y:y[et.l],d:60,pitch:.9,yaw:et.yaw}),Object.assign(oi,{x:et.x,z:et.z,y:y[et.l],d:12}),Ci=et.l,ys()},get in(){return _n==="in"},get lvl(){return _n==="in"?et.l:Ci},close(){bd=!0,removeEventListener("keydown",nc),removeEventListener("keyup",nc),es.remove(),cs.remove(),I.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&[].concat(o.material).forEach(_=>{_.map&&_.map.dispose(),_.dispose()})}),Nt.dispose(),S.dispose(),S.forceContextLoss()}};if(i.soon){yield .88,ys(),wf();try{yield S.compileAsync(I,z)}catch{}yield .92;let o=new Set,_=[];I.traverse(T=>{if(T.material)for(let R of[].concat(T.material))for(let j of["map","emissiveMap"])R[j]&&!o.has(R[j])&&(o.add(R[j]),_.push(R[j]))});for(let T of _)S.initTexture(T),yield;Js=_s=32,S.setSize(32,32,!1),z.aspect=1;let u=I.children.filter(T=>T.visible&&!T.isLight),v=Te.map(T=>T.visible);S.shadowMap.needsUpdate=!1;for(let T of u)T.visible=!1;for(let T=0;T<u.length;T++)if(u[T].visible=!0,T%6===5||Te.includes(u[T])||T===u.length-1){S.render(I,z);for(let R=0;R<=T;R++)u[R].visible=!1;yield .93+.06*T/u.length}for(let T of u)T.visible=!0;yield,ys(),S.render(I,z),Js=_s=1}return tr=performance.now(),ys(),requestAnimationFrame(kd),Bf}return Cm(F2);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
