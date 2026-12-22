var Real3D=(()=>{var Jc=Object.defineProperty;var Jf=Object.getOwnPropertyDescriptor;var Kf=Object.getOwnPropertyNames;var Qf=Object.prototype.hasOwnProperty;var jf=(i,t)=>{for(var e in t)Jc(i,e,{get:t[e],enumerable:!0})},tp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Kf(t))!Qf.call(i,s)&&s!==e&&Jc(i,s,{get:()=>t[s],enumerable:!(n=Jf(t,s))||n.enumerable});return i};var ep=i=>tp(Jc({},"__esModule",{value:!0}),i);var av={};jf(av,{open:()=>rv,works:()=>sv});var Md=0,Oh=1,Sd=2;var ar=1,bd=2,Kr=3,zs=0,ai=1,ni=2,or=0,Qr=1,Bh=2,zh=3,kh=4,wd=5;var lr=100,Td=101,Ad=102,Ed=103,Rd=104,Cd=200,Id=201,Pd=202,Ld=203,Gh=204,Vh=205,Dd=206,Nd=207,Ud=208,Fd=209,Od=210,Bd=211,zd=212,kd=213,Gd=214,pl=0,ml=1,gl=2,Fr=3,_l=4,xl=5,vl=6,yl=7,Jl=0,Vd=1,Hd=2,us=0,Hh=1,Wh=2,Xh=3,ro=4,qh=5,Yh=6,Zh=7;var $h=300,As=301,ks=302,ao=303,oo=304,Or=1e3,Si=1001,Ml=1002,Wn=1003,Kl=1004;var Jh=1005;var ri=1006,Wd=1007;var cr=1008;var bi=1009,Kh=1010,Qh=1011,jr=1012,Ql=1013,Ji=1014,Di=1015,Ki=1016,jl=1017,tc=1018,hr=1020,jh=35902,tu=35899,eu=1021,nu=1022,Qi=1023,rs=1026,ds=1027,ec=1028,nc=1029,Gs=1030,ic=1031;var sc=1033,lo=33776,co=33777,ho=33778,uo=33779,rc=35840,ac=35841,oc=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37488,fc=37489,fo=37490,pc=37491,mc=37808,gc=37809,_c=37810,xc=37811,vc=37812,yc=37813,Mc=37814,Sc=37815,bc=37816,wc=37817,Tc=37818,Ac=37819,Ec=37820,Rc=37821,Cc=36492,Ic=36494,Pc=36495,Lc=36283,Dc=36284,po=36285,Nc=36286;var Ea=2300,Sl=2301,dl=2302,Th=2303,Ah=2400,Eh=2401,Rh=2402;var Xd=3200;var mo=0,qd=1,Es="",$n="srgb",Ra="srgb-linear",Ca="linear",Mn="srgb";var fl=7680;var Yd=519,Zd=512,$d=513,Jd=514,iu=515,Kd=516,Qd=517,su=518,ru=519,au=35044;var ou="300 es",zi=2e3,Br=2001;function np(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ip.Float16Array=Float16Array);function sp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jd(){let i=Ia("canvas");return i.style.display="block",i}var Fu={},zr=null;function Pa(...i){let t="THREE."+i.shift();zr?zr("log",t,...i):console.log(t,...i)}function tf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=tf(i);let t="THREE."+i.shift();if(zr)zr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xe(...i){i=tf(i);let t="THREE."+i.shift();if(zr)zr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ss(...i){let t=i.join(" ");t in Fu||(Fu[t]=!0,Ye(...i))}function ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nf={[pl]:pl,[gl]:vl,[_l]:_l,[Fr]:xl,[ml]:ml,[vl]:gl,[yl]:yl,[xl]:Fr},as=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kc=Math.PI/180,bl=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[e&63|128]+ci[e>>8&255]+"-"+ci[e>>16&255]+ci[e>>24&255]+ci[n&255]+ci[n>>8&255]+ci[n>>16&255]+ci[n>>24&255]).toLowerCase()}function fn(i,t,e){return Math.max(t,Math.min(e,i))}function rp(i,t){return(i%t+t)%t}function Qc(i,t,e){return(1-e)*i+e*t}function Uc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fn(this.x,t.x,e.x),this.y=fn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fn(this.x,t,e),this.y=fn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],x=r[a+2],b=r[a+3];if(u!==b||l!==d||c!==f||h!==x){let m=l*d+c*f+h*x+u*b;m<0&&(d=-d,f=-f,x=-x,b=-b,m=-m);let g=1-o;if(m<.9995){let C=Math.acos(m),P=Math.sin(C);g=Math.sin(g*C)/P,o=Math.sin(o*C)/P,l=l*g+d*o,c=c*g+f*o,h=h*g+x*o,u=u*g+b*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+x*o,u=u*g+b*o;let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fn(this.x,t.x,e.x),this.y=fn(this.y,t.y,e.y),this.z=fn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fn(this.x,t,e),this.y=fn(this.y,t,e),this.z=fn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jc.copy(this).projectOnVector(t),this.sub(jc)}reflect(t){return this.sub(jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jc=new Z,Ou=new ei,Je=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],b=s[0],m=s[3],g=s[6],C=s[1],P=s[4],A=s[7],L=s[2],y=s[5],_=s[8];return r[0]=a*b+o*C+l*L,r[3]=a*m+o*P+l*y,r[6]=a*g+o*A+l*_,r[1]=c*b+h*C+u*L,r[4]=c*m+h*P+u*y,r[7]=c*g+h*A+u*_,r[2]=d*b+f*C+x*L,r[5]=d*m+f*P+x*y,r[8]=d*g+f*A+x*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return t[0]=u*b,t[1]=(s*c-h*n)*b,t[2]=(o*n-s*a)*b,t[3]=d*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=f*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(t,e)),this}rotate(t){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-t)),this}translate(t,e){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},th=new Je,Bu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let i={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mn&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mn&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?Ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ra]:{primaries:t,whitePoint:n,transfer:Ca,toXYZ:Bu,fromXYZ:zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:t,whitePoint:n,transfer:Mn,toXYZ:Bu,fromXYZ:zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),i}var mn=ap();function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_r===void 0&&(_r=Ia("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bs(e[n]/255)*255):e[n]=bs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},op=0,kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eh(s[a].image)):r.push(eh(s[a]))}else r=eh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var lp=0,nh=new Z,_i=class i extends as{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,r=ri,a=cr,o=Qi,l=bi,c=i.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Vs(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ye(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ye(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Or:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Or:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=$h;_i.DEFAULT_ANISOTROPY=1;var wn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fn(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,A=(f+1)/2,L=(g+1)/2,y=(h+d)/4,_=(u+b)/4,E=(x+m)/4;return P>A&&P>L?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=y/n,r=_/n):A>L?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=y/s,r=E/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=_/r,s=E/r),this.set(n,s,r,e),this}let C=Math.sqrt((m-x)*(m-x)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(C)<.001&&(C=1),this.x=(m-x)/C,this.y=(u-b)/C,this.z=(d-h)/C,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fn(this.x,t.x,e.x),this.y=fn(this.y,t.y,e.y),this.z=fn(this.z,t.z,e.z),this.w=fn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fn(this.x,t,e),this.y=fn(this.y,t,e),this.z=fn(this.z,t,e),this.w=fn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends as{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new wn(0,0,t,e),this.scissorTest=!1,this.viewport=new wn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _i({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},La=class extends _i{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends _i{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var dn=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,x,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,x,b,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,x,b,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=x,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),a=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,b=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-b*c,e[9]=-o*l,e[2]=b-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,b=c*u;e[0]=d+b*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=b+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,b=c*u;e[0]=d-b*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=b-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,b=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+b,e[1]=l*u,e[5]=b*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,b=o*c;e[0]=l*h,e[4]=b-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-b*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,b=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+b,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=b*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cp,t,hp)}lookAt(t,e,n){let s=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),Cs.crossVectors(n,Ai),Cs.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),Cs.crossVectors(n,Ai)),Cs.normalize(),Uo.crossVectors(Ai,Cs),s[0]=Cs.x,s[4]=Uo.x,s[8]=Ai.x,s[1]=Cs.y,s[5]=Uo.y,s[9]=Ai.y,s[2]=Cs.z,s[6]=Uo.z,s[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],b=n[6],m=n[10],g=n[14],C=n[3],P=n[7],A=n[11],L=n[15],y=s[0],_=s[4],E=s[8],k=s[12],D=s[1],W=s[5],J=s[9],G=s[13],j=s[2],ct=s[6],yt=s[10],ot=s[14],Et=s[3],dt=s[7],ht=s[11],Jt=s[15];return r[0]=a*y+o*D+l*j+c*Et,r[4]=a*_+o*W+l*ct+c*dt,r[8]=a*E+o*J+l*yt+c*ht,r[12]=a*k+o*G+l*ot+c*Jt,r[1]=h*y+u*D+d*j+f*Et,r[5]=h*_+u*W+d*ct+f*dt,r[9]=h*E+u*J+d*yt+f*ht,r[13]=h*k+u*G+d*ot+f*Jt,r[2]=x*y+b*D+m*j+g*Et,r[6]=x*_+b*W+m*ct+g*dt,r[10]=x*E+b*J+m*yt+g*ht,r[14]=x*k+b*G+m*ot+g*Jt,r[3]=C*y+P*D+A*j+L*Et,r[7]=C*_+P*W+A*ct+L*dt,r[11]=C*E+P*J+A*yt+L*ht,r[15]=C*k+P*G+A*ot+L*Jt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],b=t[7],m=t[11],g=t[15],C=l*f-c*d,P=o*f-c*u,A=o*d-l*u,L=a*f-c*h,y=a*d-l*h,_=a*u-o*h;return e*(b*C-m*P+g*A)-n*(x*C-m*L+g*y)+s*(x*P-b*L+g*_)-r*(x*A-b*y+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],b=t[13],m=t[14],g=t[15],C=e*o-n*a,P=e*l-s*a,A=e*c-r*a,L=n*l-s*o,y=n*c-r*o,_=s*c-r*l,E=h*b-u*x,k=h*m-d*x,D=h*g-f*x,W=u*m-d*b,J=u*g-f*b,G=d*g-f*m,j=C*G-P*J+A*W+L*D-y*k+_*E;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ct=1/j;return t[0]=(o*G-l*J+c*W)*ct,t[1]=(s*J-n*G-r*W)*ct,t[2]=(b*_-m*y+g*L)*ct,t[3]=(d*y-u*_-f*L)*ct,t[4]=(l*D-a*G-c*k)*ct,t[5]=(e*G-s*D+r*k)*ct,t[6]=(m*A-x*_-g*P)*ct,t[7]=(h*_-d*A+f*P)*ct,t[8]=(a*J-o*D+c*E)*ct,t[9]=(n*D-e*J-r*E)*ct,t[10]=(x*y-b*A+g*C)*ct,t[11]=(u*A-h*y-f*C)*ct,t[12]=(o*k-a*W-l*E)*ct,t[13]=(e*W-n*k+s*E)*ct,t[14]=(b*P-x*L-m*C)*ct,t[15]=(h*L-u*P+d*C)*ct,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,b=a*h,m=a*u,g=o*u,C=l*c,P=l*h,A=l*u,L=n.x,y=n.y,_=n.z;return s[0]=(1-(b+g))*L,s[1]=(f+A)*L,s[2]=(x-P)*L,s[3]=0,s[4]=(f-A)*y,s[5]=(1-(d+g))*y,s[6]=(m+C)*y,s[7]=0,s[8]=(x+P)*_,s[9]=(m-C)*_,s[10]=(1-(d+b))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wi.copy(this);let c=1/a,h=1/o,u=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=h,Wi.elements[5]*=h,Wi.elements[6]*=h,Wi.elements[8]*=u,Wi.elements[9]*=u,Wi.elements[10]*=u,e.setFromRotationMatrix(Wi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=zi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),x,b;if(l)x=r/(a-r),b=a*r/(a-r);else if(o===zi)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Br)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),x,b;if(l)x=1/(a-r),b=a/(a-r);else if(o===zi)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===Br)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xr=new Z,Wi=new dn,cp=new Z(0,0,0),hp=new Z(1,1,1),Cs=new Z,Uo=new Z,Ai=new Z,ku=new dn,Gu=new ei,os=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ku,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},up=0,Vu=new Z,vr=new ei,xs=new dn,Fo=new Z,ma=new Z,dp=new Z,fp=new ei,Hu=new Z(1,0,0),Wu=new Z(0,1,0),Xu=new Z(0,0,1),qu={type:"added"},pp={type:"removed"},yr={type:"childadded",child:null},ih={type:"childremoved",child:null},sh=!0,rh=!0,xi=class i extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new os,n=new ei,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dn},normalMatrix:{value:new Je}}),this.matrix=new dn,this.matrixWorld=new dn,this.matrixAutoUpdate=sh,this.matrixWorldAutoUpdate=rh,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(Hu,t)}rotateY(t){return this.rotateOnAxis(Wu,t)}rotateZ(t){return this.rotateOnAxis(Xu,t)}translateOnAxis(t,e){return Vu.copy(t).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hu,t)}translateY(t){return this.translateOnAxis(Wu,t)}translateZ(t){return this.translateOnAxis(Xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fo.copy(t):Fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(ma,Fo,this.up):xs.lookAt(Fo,ma,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(xs),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qu),yr.child=t,this.dispatchEvent(yr),yr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pp),ih.child=t,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qu),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rh=t}};xi.DEFAULT_UP=new Z(0,1,0);var Gn=class extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},mp={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function ah(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var nn=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,mn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=mn.workingColorSpace){return this.r=t,this.g=e,this.b=n,mn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=mn.workingColorSpace){if(t=rp(t,1),e=fn(e,0,1),n=fn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ah(a,r,t+1/3),this.g=ah(a,r,t),this.b=ah(a,r,t-1/3)}return mn.colorSpaceToWorking(this,s),this}setStyle(t,e=$n){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ye("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ye("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$n){let n=af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ye("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$n){return mn.workingToColorSpace(hi.copy(this),t),Math.round(fn(hi.r*255,0,255))*65536+Math.round(fn(hi.g*255,0,255))*256+Math.round(fn(hi.b*255,0,255))}getHexString(t=$n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=mn.workingColorSpace){mn.workingToColorSpace(hi.copy(this),e);let n=hi.r,s=hi.g,r=hi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=mn.workingColorSpace){return mn.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=$n){mn.workingToColorSpace(hi.copy(this),t);let e=hi.r,n=hi.g,s=hi.b;return t!==$n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Zs),Xi.s===0&&(Xi.h=Zs.h),Zs.s===0&&(Zs.h=Xi.h);let n=Qc(Xi.h,Zs.h,e),s=Qc(Xi.s,Zs.s,e),r=Qc(Xi.l,Zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new nn;nn.NAMES=af;var Da=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new nn(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hr=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qi=new Z,vs=new Z,oh=new Z,ys=new Z,Mr=new Z,Sr=new Z,Yu=new Z,lh=new Z,ch=new Z,hh=new Z,uh=new wn,dh=new wn,fh=new wn,Wr=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qi.subVectors(t,e),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qi.subVectors(s,e),vs.subVectors(n,e),oh.subVectors(t,e);let a=qi.dot(qi),o=qi.dot(vs),l=qi.dot(oh),c=vs.dot(vs),h=vs.dot(oh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ys.x),l.addScaledVector(a,ys.y),l.addScaledVector(o,ys.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return uh.setScalar(0),dh.setScalar(0),fh.setScalar(0),uh.fromBufferAttribute(t,e),dh.fromBufferAttribute(t,n),fh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(uh,r.x),a.addScaledVector(dh,r.y),a.addScaledVector(fh,r.z),a}static isFrontFacing(t,e,n,s){return qi.subVectors(n,e),vs.subVectors(t,e),qi.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),qi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Mr.subVectors(s,n),Sr.subVectors(r,n),lh.subVectors(t,n);let l=Mr.dot(lh),c=Sr.dot(lh);if(l<=0&&c<=0)return e.copy(n);ch.subVectors(t,s);let h=Mr.dot(ch),u=Sr.dot(ch);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Mr,a);hh.subVectors(t,r);let f=Mr.dot(hh),x=Sr.dot(hh);if(x>=0&&f<=x)return e.copy(r);let b=f*c-l*x;if(b<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Sr,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Yu.subVectors(r,s),o=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Yu,o);let g=1/(m+b+d);return a=b*g,o=d*g,e.copy(n).addScaledVector(Mr,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ls=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ga),Bo.subVectors(this.max,ga),br.subVectors(t.a,ga),wr.subVectors(t.b,ga),Tr.subVectors(t.c,ga),!ph(gp,br,wr,Tr,Bo)))return!1;Is.subVectors(wr,br),Ps.subVectors(Tr,wr),$s.subVectors(br,Tr);let e=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-$s.z,$s.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,$s.z,0,-$s.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-$s.y,$s.x,0];return ph(e,br,wr,Tr,Bo)?(zo.crossVectors(Is,Ps),e=[zo.x,zo.y,zo.z],ph(e,br,wr,Tr,Bo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ms=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Yi=new Z,Oo=new ls,br=new Z,wr=new Z,Tr=new Z,Is=new Z,Ps=new Z,$s=new Z,ga=new Z,Bo=new Z,zo=new Z,Js=new Z,gp=[1,0,0,0,1,0,0,0,1];function ph(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Js.fromArray(i,r);let o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=t.dot(Js),c=e.dot(Js),h=n.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yn=new Z,ko=new kt,_p=0,ki=class extends as{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=t!==void 0?Fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Yn.fromBufferAttribute(this,e),Yn.applyMatrix3(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Yn.fromBufferAttribute(this,e),Yn.applyMatrix4(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Yn.fromBufferAttribute(this,e),Yn.applyNormalMatrix(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Yn.fromBufferAttribute(this,e),Yn.transformDirection(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rf(t,this.array)}};var Na=class extends ki{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ua=class extends ki{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var cn=class extends ki{constructor(t,e,n){super(new Float32Array(t),e,n)}},xp=new ls,_a=new Z,mh=new Z,Ds=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let e=_a.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_a,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(mh)),this.expandByPoint(_a.copy(t.center).sub(mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vp=0,Bi=new dn,gh=new xi,Ar=new Z,Ei=new ls,xa=new ls,ns=new Z,Go=new Z,Vo=new Z,Jn=class i extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(np(t)?Ua:Na)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,n){return Bi.makeTranslation(t,e,n),this.applyMatrix4(Bi),this}scale(t,e,n){return Bi.makeScale(t,e,n),this.applyMatrix4(Bi),this}lookAt(t){return gh.lookAt(t),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new cn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Go.addVectors(this.boundingBox.min,Ei.min),Vo.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Go),this.boundingBox.expandByPoint(Vo)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Go.addVectors(Ei.min,xa.min),Vo.addVectors(Ei.max,xa.max),Ei.expandByPoint(Go),Ei.expandByPoint(Vo)):(Ei.expandByPoint(xa.min),Ei.expandByPoint(xa.max))}Ei.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ns.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ns));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ns.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(t,c),ns.add(Ar)),s=Math.max(s,n.distanceToSquared(ns))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ki(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new Z,l[k]=new Z;let h=new Z,u=new Z,d=new Z,f=new kt,x=new kt,b=new kt,m=new Z,g=new Z;function C(k,D,W){c[k]=c[D]=c[W]=1,h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,W),f.fromBufferAttribute(r,k),x.fromBufferAttribute(r,D),b.fromBufferAttribute(r,W),u.sub(h),d.sub(h),x.sub(f),b.sub(f);let J=1/(x.x*b.y-b.x*x.y);isFinite(J)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(d,-x.y).multiplyScalar(J),g.copy(d).multiplyScalar(x.x).addScaledVector(u,-b.x).multiplyScalar(J),o[k].add(m),o[D].add(m),o[W].add(m),l[k].add(g),l[D].add(g),l[W].add(g))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let k=0,D=P.length;k<D;++k){let W=P[k],J=W.start,G=W.count;for(let j=J,ct=Math.min(t.count,J+G);j<ct;j+=3)C(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let A=new Z,L=new Z,y=new Z,_=new Z;function E(k){y.fromBufferAttribute(s,k),_.copy(y);let D=o[k];A.copy(D),A.sub(y.multiplyScalar(y.dot(D))).normalize(),A.lengthSq()===0&&(Math.abs(_.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(_,A).normalize()),L.crossVectors(_,D);let J=L.dot(l[k])<0?-1:1;a.setXYZW(k,A.x,A.y,A.z,J)}for(let k=0,D=n.count;k<D;++k)c[k]&&E(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ki(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,c=new Z,h=new Z,u=new Z;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),b=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ns.fromBufferAttribute(t,e),ns.normalize(),t.setXYZ(e,ns.x,ns.y,ns.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let g=0;g<h;g++)d[x++]=c[f++]}return new ki(d,h,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},El=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=Vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Vs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mi=new Z,Fa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Fc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mi.fromBufferAttribute(this,e),mi.applyMatrix4(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mi.fromBufferAttribute(this,e),mi.applyNormalMatrix(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mi.fromBufferAttribute(this,e),mi.transformDirection(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ki(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rf(t,this.data.array)}},_h=new Z,yp=new Z,Mp=new Je,Ri=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_h.subVectors(n,e).cross(yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(_h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mp.getNormalMatrix(t),s=this.coplanarPoint(_h).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sp=0,cs=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=Qr,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Vh,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nn(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ye(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ye(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new nn().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xr=class extends cs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nn(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Er,va=new Z,Rr=new Z,Cr=new Z,Ir=new kt,ya=new kt,of=new dn,Ho=new Z,Ma=new Z,Wo=new Z,$u=new kt,xh=new kt,Ju=new kt,Oa=class extends xi{constructor(t=new Xr){if(super(),this.isSprite=!0,this.type="Sprite",Er===void 0){Er=new Jn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new El(e,5);Er.setIndex([0,1,2,0,2,3]),Er.setAttribute("position",new Fa(n,3,0,!1)),Er.setAttribute("uv",new Fa(n,2,3,!1))}this.geometry=Er,this.material=t,this.center=new kt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),of.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xo(Ho.set(-.5,-.5,0),Cr,a,Rr,s,r),Xo(Ma.set(.5,-.5,0),Cr,a,Rr,s,r),Xo(Wo.set(.5,.5,0),Cr,a,Rr,s,r),$u.set(0,0),xh.set(1,0),Ju.set(1,1);let o=t.ray.intersectTriangle(Ho,Ma,Wo,!1,va);if(o===null&&(Xo(Ma.set(-.5,.5,0),Cr,a,Rr,s,r),xh.set(0,1),o=t.ray.intersectTriangle(Ho,Wo,Ma,!1,va),o===null))return;let l=t.ray.origin.distanceTo(va);l<t.near||l>t.far||e.push({distance:l,point:va.clone(),uv:Wr.getInterpolation(va,Ho,Ma,Wo,$u,xh,Ju,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Xo(i,t,e,n,s,r){Ir.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ya.x=r*Ir.x-s*Ir.y,ya.y=s*Ir.x+r*Ir.y):ya.copy(Ir),i.copy(t),i.x+=ya.x,i.y+=ya.y,i.applyMatrix4(of)}var Ss=new Z,vh=new Z,qo=new Z,Yo=new Z,Ba=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ss.copy(this.origin).addScaledVector(this.direction,e),Ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vh.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Yo.copy(this.origin).sub(vh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qo),o=Yo.dot(this.direction),l=-Yo.dot(qo),c=Yo.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vh).addScaledVector(qo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ss.subVectors(t.center,this.origin);let n=Ss.dot(this.direction),s=Ss.dot(Ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ss)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,x=e.x-a.x,b=e.y-a.y,m=e.z-a.z,g=n.x-a.x,C=n.y-a.y,P=n.z-a.z,A=Math.abs(l),L=Math.abs(c),y=Math.abs(h),_,E,k,D,W,J,G,j,ct,yt,ot,Et;if(A>=L&&A>=y?(k=l,J=u,ct=x,Et=g,l>=0?(_=c,E=h,D=d,W=f,G=b,j=m,yt=C,ot=P):(_=h,E=c,D=f,W=d,G=m,j=b,yt=P,ot=C)):L>=y?(k=c,J=d,ct=b,Et=C,c>=0?(_=h,E=l,D=f,W=u,G=m,j=x,yt=P,ot=g):(_=l,E=h,D=u,W=f,G=x,j=m,yt=g,ot=P)):(k=h,J=f,ct=m,Et=P,h>=0?(_=l,E=c,D=u,W=d,G=x,j=b,yt=g,ot=C):(_=c,E=l,D=d,W=u,G=b,j=x,yt=C,ot=g)),k===0)return null;let dt=_/k,ht=E/k,Jt=1/k,re=D-dt*J,ze=W-ht*J,mt=G-dt*ct,Xt=j-ht*ct,ge=yt-dt*Et,Se=ot-ht*Et,ee=ge*Xt-Se*mt,Be=re*Se-ze*ge,Sn=mt*ze-Xt*re;if(s){if(ee<0||Be<0||Sn<0)return null}else if((ee<0||Be<0||Sn<0)&&(ee>0||Be>0||Sn>0))return null;let Ae=ee+Be+Sn;if(Ae===0)return null;let Qe=Jt*(ee*J+Be*ct+Sn*Et);return(Ae>0?Qe<0:Qe>0)?null:this.at(Qe/Ae,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ku=new dn,Ks=new Ba,Zo=new Ds,Qu=new Z,$o=new Z,Jo=new Z,Ko=new Z,ju=new Z,td=new Z,ed=new Z,Qo=new kt,jo=new kt,tl=new kt,yh=new wn,el=new wn,nd=new Z,nl=new Z,Ln=class extends xi{constructor(t=new Jn,e=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){el.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(yh.fromBufferAttribute(a[c],e),o?el.addScaledVector(yh,u):el.addScaledVector(yh.sub(n),u))}n.add(el)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(Zo.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Zo,Qu)===null||Ks.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&(Ku.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(Ku),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=d.length;x<b;x++){let m=d[x],g=a[m.materialIndex],C=Math.max(m.start,f.start),P=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let A=C,L=P;A<L;A+=3){let y=o.getX(A),_=o.getX(A+1),E=o.getX(A+2);s=il(this,g,t,n,c,h,u,y,_,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=x,g=b;m<g;m+=3){let C=o.getX(m),P=o.getX(m+1),A=o.getX(m+2);s=il(this,a,t,n,c,h,u,C,P,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,b=d.length;x<b;x++){let m=d[x],g=a[m.materialIndex],C=Math.max(m.start,f.start),P=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let A=C,L=P;A<L;A+=3){let y=A,_=A+1,E=A+2;s=il(this,g,t,n,c,h,u,y,_,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=x,g=b;m<g;m+=3){let C=m,P=m+1,A=m+2;s=il(this,a,t,n,c,h,u,C,P,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bp(i,t,e,n,s,r,a,o){let l;if(t.side===ai?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===zs,o),l===null)return null;nl.copy(o),nl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nl);return c<e.near||c>e.far?null:{distance:c,point:nl.clone(),object:i}}function il(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,$o),i.getVertexAttribute("position",l,Jo),i.getVertexAttribute("position",c,Ko);let h=bp(i,t,e,n,$o,Jo,Ko,nd);if(h){let u=new Z;Wr.getBarycoord(nd,$o,Jo,Ko,u),s&&(i.getVertexAttribute("uv",o,Qo),i.getVertexAttribute("uv",l,jo),i.getVertexAttribute("uv",c,tl),h.uv=new kt().addScaledVector(Qo,u.x).addScaledVector(jo,u.y).addScaledVector(tl,u.z)),r&&(i.getVertexAttribute("uv1",o,Qo),i.getVertexAttribute("uv1",l,jo),i.getVertexAttribute("uv1",c,tl),h.uv1=new kt().addScaledVector(Qo,u.x).addScaledVector(jo,u.y).addScaledVector(tl,u.z)),a&&(i.getVertexAttribute("normal",o,ju),i.getVertexAttribute("normal",l,td),i.getVertexAttribute("normal",c,ed),h.normal=new Z().addScaledVector(ju,u.x).addScaledVector(td,u.y).addScaledVector(ed,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new Z,materialIndex:0};Wr.getNormal($o,Jo,Ko,d.normal),h.face=d,h.barycoord=u}return h}var js=class extends _i{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Wn,h=Wn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var za=class extends ki{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new dn,id=new dn,sl=[],sd=new ls,wp=new dn,Sa=new Ln,ba=new Ds,Ii=class extends Ln{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new za(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ls),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),sd.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),ba.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),t.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),id.multiplyMatrices(n,Pr),Sa.matrixWorld=id,Sa.raycast(t,sl);for(let a=0,o=sl.length;a<o;a++){let l=sl[a];l.instanceId=r,l.object=this,e.push(l)}sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,ec,Di));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qs=new Ds,Tp=new kt(.5,.5),rl=new Z,Ns=class{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],b=r[9],m=r[10],g=r[11],C=r[12],P=r[13],A=r[14],L=r[15];if(s[0].setComponents(c-a,f-h,g-x,L-C).normalize(),s[1].setComponents(c+a,f+h,g+x,L+C).normalize(),s[2].setComponents(c+o,f+u,g+b,L+P).normalize(),s[3].setComponents(c-o,f-u,g-b,L-P).normalize(),n)s[4].setComponents(l,d,m,A).normalize(),s[5].setComponents(c-l,f-d,g-m,L-A).normalize();else if(s[4].setComponents(c-l,f-d,g-m,L-A).normalize(),e===zi)s[5].setComponents(c+l,f+d,g+m,L+A).normalize();else if(e===Br)s[5].setComponents(l,d,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);let e=Tp.distanceTo(t.center);return Qs.radius=.7071067811865476+e,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(rl.x=s.normal.x>0?t.max.x:t.min.x,rl.y=s.normal.y>0?t.max.y:t.min.y,rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rd=new dn,Rl=class i{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(rd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ka=class extends _i{constructor(t=[],e=As,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ws=class extends _i{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends _i{constructor(t,e,n=Ji,s,r,a,o=Wn,l=Wn,c,h=rs,u=1){if(h!==rs&&h!==ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ga=class extends Ts{constructor(t,e=Ji,n=As,s,r,a=Wn,o=Wn,l,c=rs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends _i{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hs=class i extends Jn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(u,2));function x(b,m,g,C,P,A,L,y,_,E,k){let D=A/_,W=L/E,J=A/2,G=L/2,j=y/2,ct=_+1,yt=E+1,ot=0,Et=0,dt=new Z;for(let ht=0;ht<yt;ht++){let Jt=ht*W-G;for(let re=0;re<ct;re++){let ze=re*D-J;dt[b]=ze*C,dt[m]=Jt*P,dt[g]=j,c.push(dt.x,dt.y,dt.z),dt[b]=0,dt[m]=0,dt[g]=y>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(re/_),u.push(1-ht/E),ot+=1}}for(let ht=0;ht<E;ht++)for(let Jt=0;Jt<_;Jt++){let re=d+Jt+ct*ht,ze=d+Jt+ct*(ht+1),mt=d+(Jt+1)+ct*(ht+1),Xt=d+(Jt+1)+ct*ht;l.push(re,ze,Xt),l.push(ze,mt,Xt),Et+=6}o.addGroup(f,Et,k),f+=Et,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tr=class i extends Jn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,x=n*2+r,b=s+1,m=new Z,g=new Z;for(let C=0;C<=x;C++){let P=0,A=0,L=0,y=0;if(C<=n){let k=C/n,D=k*Math.PI/2;A=-h-t*Math.cos(D),L=t*Math.sin(D),y=-t*Math.cos(D),P=k*u}else if(C<=n+r){let k=(C-n)/r;A=-h+k*e,L=t,y=0,P=u+k*d}else{let k=(C-n-r)/n,D=k*Math.PI/2;A=h+t*Math.sin(D),L=t*Math.cos(D),y=t*Math.sin(D),P=u+d+k*u}let _=Math.max(0,Math.min(1,P/f)),E=0;C===0?E=-.5/s:C===x&&(E=.5/s);for(let k=0;k<=s;k++){let D=k/s,W=D*Math.PI*2,J=Math.sin(W),G=Math.cos(W);g.x=-L*G,g.y=A,g.z=L*J,o.push(g.x,g.y,g.z),m.set(-L*G,y,L*J),m.normalize(),l.push(m.x,m.y,m.z),c.push(D+E,_)}if(C>0){let k=(C-1)*b;for(let D=0;D<s;D++){let W=k+D,J=k+D+1,G=C*b+D,j=C*b+D+1;a.push(W,J,G),a.push(J,j,G)}}}this.setIndex(a),this.setAttribute("position",new cn(o,3)),this.setAttribute("normal",new cn(l,3)),this.setAttribute("uv",new cn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Us=class i extends Jn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new Z,h=new kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new cn(a,3)),this.setAttribute("normal",new cn(o,3)),this.setAttribute("uv",new cn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},er=class i extends Jn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,b=[],m=n/2,g=0;C(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new cn(u,3)),this.setAttribute("normal",new cn(d,3)),this.setAttribute("uv",new cn(f,2));function C(){let A=new Z,L=new Z,y=0,_=(e-t)/n;for(let E=0;E<=r;E++){let k=[],D=E/r,W=D*(e-t)+t;for(let J=0;J<=s;J++){let G=J/s,j=G*l+o,ct=Math.sin(j),yt=Math.cos(j);L.x=W*ct,L.y=-D*n+m,L.z=W*yt,u.push(L.x,L.y,L.z),A.set(ct,_,yt).normalize(),d.push(A.x,A.y,A.z),f.push(G,1-D),k.push(x++)}b.push(k)}for(let E=0;E<s;E++)for(let k=0;k<r;k++){let D=b[k][E],W=b[k+1][E],J=b[k+1][E+1],G=b[k][E+1];(t>0||k!==0)&&(h.push(D,W,G),y+=3),(e>0||k!==r-1)&&(h.push(W,J,G),y+=3)}c.addGroup(g,y,0),g+=y}function P(A){let L=x,y=new kt,_=new Z,E=0,k=A===!0?t:e,D=A===!0?1:-1;for(let J=1;J<=s;J++)u.push(0,m*D,0),d.push(0,D,0),f.push(.5,.5),x++;let W=x;for(let J=0;J<=s;J++){let j=J/s*l+o,ct=Math.cos(j),yt=Math.sin(j);_.x=k*yt,_.y=m*D,_.z=k*ct,u.push(_.x,_.y,_.z),d.push(0,D,0),y.x=ct*.5+.5,y.y=yt*.5*D+.5,f.push(y.x,y.y),x++}for(let J=0;J<s;J++){let G=L+J,j=W+J;A===!0?h.push(j,j+1,G):h.push(j+1,j,G),E+=3}c.addGroup(g,E,A===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nr=class i extends er{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new kt:new Z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],a=[],o=new Z,l=new dn;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new Z)}r[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(fn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(fn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},qr=class extends Pi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cl=class extends qr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ad=new Z,od=new Z,Mh=new lu,Sh=new lu,bh=new lu,Il=class extends Pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(od.subVectors(s[0],s[1]).add(s[0]),c=od);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ad.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ad),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),x<1e-4&&(x=b),m<1e-4&&(m=b),Mh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,b,m),Sh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,b,m),bh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,b,m)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),bh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Mh.calc(l),Sh.calc(l),bh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ld(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Ap(i,t){let e=1-i;return e*e*t}function Ep(i,t){return 2*(1-i)*i*t}function Rp(i,t){return i*i*t}function Ta(i,t,e,n){return Ap(i,t)+Ep(i,e)+Rp(i,n)}function Cp(i,t){let e=1-i;return e*e*e*t}function Ip(i,t){let e=1-i;return 3*e*e*i*t}function Pp(i,t){return 3*(1-i)*i*i*t}function Lp(i,t){return i*i*i*t}function Aa(i,t,e,n,s){return Cp(i,t)+Ip(i,e)+Pp(i,n)+Lp(i,s)}var Ha=class extends Pi{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Aa(t,s.x,r.x,a.x,o.x),Aa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends Pi{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Aa(t,s.x,r.x,a.x,o.x),Aa(t,s.y,r.y,a.y,o.y),Aa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends Pi{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends Pi{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Pi{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ta(t,s.x,r.x,a.x),Ta(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends Pi{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ta(t,s.x,r.x,a.x),Ta(t,s.y,r.y,a.y),Ta(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ld(o,l.x,c.x,h.x,u.x),ld(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},Ch=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Il,CubicBezierCurve:Ha,CubicBezierCurve3:Pl,EllipseCurve:qr,LineCurve:Wa,LineCurve3:Ll,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:Dl,SplineCurve:qa}),Nl=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ch[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ch[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ya=class extends Nl{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wa(this.currentPoint.clone(),new kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xa(this.currentPoint.clone(),new kt(t,e),new kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ha(this.currentPoint.clone(),new kt(t,e),new kt(n,s),new kt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new qr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Yr=class extends Ya{constructor(t){super(t),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ya().fromJSON(s))}return this}};function Dp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=lf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Bp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],x=i[d+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Za(r,a,e,o,l,c,0),a}function lf(i,t,e,n,s){let r;if(s===$p(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=cd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=cd(a/n|0,i[a],i[a+1],r);return r&&Zr(r,r.next)&&(Ja(r),r=r.next),r}function ir(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zr(e,e.next)||Hn(e.prev,e,e.next)===0)){if(Ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Za(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Hp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Up(i,n,s,r):Np(i)){t.push(l.i,i.i,c.i),Ja(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Fp(ir(i),t),Za(i,t,e,n,s,r,2)):a===2&&Op(i,t,e,n,s,r):Za(ir(i),t,e,n,s,r,1);break}}}function Np(i){let t=i.prev,e=i,n=i.next;if(Hn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&wa(s,o,r,l,a,c,x.x,x.y)&&Hn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Up(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Hn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),x=Math.min(h,u,d),b=Math.max(o,l,c),m=Math.max(h,u,d),g=Ih(f,x,t,e,n),C=Ih(b,m,t,e,n),P=i.prevZ,A=i.nextZ;for(;P&&P.z>=g&&A&&A.z<=C;){if(P.x>=f&&P.x<=b&&P.y>=x&&P.y<=m&&P!==s&&P!==a&&wa(o,h,l,u,c,d,P.x,P.y)&&Hn(P.prev,P,P.next)>=0||(P=P.prevZ,A.x>=f&&A.x<=b&&A.y>=x&&A.y<=m&&A!==s&&A!==a&&wa(o,h,l,u,c,d,A.x,A.y)&&Hn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;P&&P.z>=g;){if(P.x>=f&&P.x<=b&&P.y>=x&&P.y<=m&&P!==s&&P!==a&&wa(o,h,l,u,c,d,P.x,P.y)&&Hn(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;A&&A.z<=C;){if(A.x>=f&&A.x<=b&&A.y>=x&&A.y<=m&&A!==s&&A!==a&&wa(o,h,l,u,c,d,A.x,A.y)&&Hn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function Fp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zr(n,s)&&hf(n,e,e.next,s)&&$a(n,s)&&$a(s,n)&&(t.push(n.i,e.i,s.i),Ja(e),Ja(e.next),e=i=s),e=e.next}while(e!==i);return ir(e)}function Op(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qp(a,o)){let l=uf(a,o);a=ir(a,a.next),l=ir(l,l.next),Za(a,t,e,n,s,r,0),Za(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=lf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Xp(c))}s.sort(zp);for(let r=0;r<s.length;r++)e=kp(s[r],e);return e}function zp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function kp(i,t){let e=Gp(i,t);if(!e)return t;let n=uf(e,i);return ir(n,n.next),ir(e,e.next)}function Gp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Zr(i,e))return e;do{if(Zr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&cf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);$a(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Vp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Vp(i,t){return Hn(i.prev,i,t.prev)<0&&Hn(t.next,i,i.next)<0}function Hp(i,t,e,n){let s=i;do s.z===0&&(s.z=Ih(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wp(s)}function Wp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ih(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function wa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&cf(i,t,e,n,s,r,a,o)}function qp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yp(i,t)&&($a(i,t)&&$a(t,i)&&Zp(i,t)&&(Hn(i.prev,i,t.prev)||Hn(i,t.prev,t))||Zr(i,t)&&Hn(i.prev,i,i.next)>0&&Hn(t.prev,t,t.next)>0)}function Hn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zr(i,t){return i.x===t.x&&i.y===t.y}function hf(i,t,e,n){let s=ol(Hn(i,t,e)),r=ol(Hn(i,t,n)),a=ol(Hn(e,n,i)),o=ol(Hn(e,n,t));return!!(s!==r&&a!==o||s===0&&al(i,e,t)||r===0&&al(i,n,t)||a===0&&al(e,i,n)||o===0&&al(e,t,n))}function al(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ol(i){return i>0?1:i<0?-1:0}function Yp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $a(i,t){return Hn(i.prev,i,i.next)<0?Hn(i,t,i.next)>=0&&Hn(i,i.prev,t)>=0:Hn(i,t,i.prev)<0||Hn(i,i.next,t)<0}function Zp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function uf(i,t){let e=Ph(i.i,i.x,i.y),n=Ph(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cd(i,t,e,n){let s=Ph(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ph(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $p(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Lh=class{static triangulate(t,e,n=2){return Dp(t,e,n)}},Zi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hd(t),ud(n,t);let a=t.length;e.forEach(hd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ud(n,e[l]);let o=Lh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function hd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ud(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ka=class i extends Jn{constructor(t=new Yr([new kt(.5,.5),new kt(-.5,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new cn(s,3)),this.setAttribute("uv",new cn(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:Jp,P,A=!1,L,y,_,E;if(g){P=g.getSpacedPoints(h),A=!0,d=!1;let bt=g.isCatmullRomCurve3?g.closed:!1;L=g.computeFrenetFrames(h,bt),y=new Z,_=new Z,E=new Z}d||(m=0,f=0,x=0,b=0);let k=o.extractPoints(c),D=k.shape,W=k.holes;!Zi.isClockWise(D)&&(D=D.reverse());for(let bt=0,Yt=W.length;bt<Yt;bt++){let Ht=W[bt];Zi.isClockWise(Ht)&&(W[bt]=Ht.reverse())}function G(bt){let Ht=10000000000000001e-36,ve=bt[0];for(let jt=1;jt<=bt.length;jt++){let He=jt%bt.length,Ie=bt[He],rn=Ie.x-ve.x,an=Ie.y-ve.y,gn=rn*rn+an*an,z=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(ve.x),Math.abs(ve.y)),On=Ht*z*z;if(gn<=On){bt.splice(He,1),jt--;continue}ve=Ie}}G(D),W.forEach(G);let j=W.length,ct=D;for(let bt=0;bt<j;bt++){let Yt=W[bt];D=D.concat(Yt)}function yt(bt,Yt,Ht){return Yt||Xe("ExtrudeGeometry: vec does not exist"),bt.clone().addScaledVector(Yt,Ht)}let ot=D.length;function Et(bt,Yt,Ht){let ve,jt,He,Ie=bt.x-Yt.x,rn=bt.y-Yt.y,an=Ht.x-bt.x,gn=Ht.y-bt.y,z=Ie*Ie+rn*rn,On=Ie*gn-rn*an;if(Math.abs(On)>Number.EPSILON){let Ue=Math.sqrt(z),un=Math.sqrt(an*an+gn*gn),$t=Yt.x-rn/Ue,xn=Yt.y+Ie/Ue,we=Ht.x-gn/un,Ce=Ht.y+an/un,I=((we-$t)*gn-(Ce-xn)*an)/(Ie*gn-rn*an);ve=$t+Ie*I-bt.x,jt=xn+rn*I-bt.y;let M=ve*ve+jt*jt;if(M<=2)return new kt(ve,jt);He=Math.sqrt(M/2)}else{let Ue=!1;Ie>Number.EPSILON?an>Number.EPSILON&&(Ue=!0):Ie<-Number.EPSILON?an<-Number.EPSILON&&(Ue=!0):Math.sign(rn)===Math.sign(gn)&&(Ue=!0),Ue?(ve=-rn,jt=Ie,He=Math.sqrt(z)):(ve=Ie,jt=rn,He=Math.sqrt(z/2))}return new kt(ve/He,jt/He)}let dt=[];for(let bt=0,Yt=ct.length,Ht=Yt-1,ve=bt+1;bt<Yt;bt++,Ht++,ve++)Ht===Yt&&(Ht=0),ve===Yt&&(ve=0),dt[bt]=Et(ct[bt],ct[Ht],ct[ve]);let ht=[],Jt,re=dt.concat();for(let bt=0,Yt=j;bt<Yt;bt++){let Ht=W[bt];Jt=[];for(let ve=0,jt=Ht.length,He=jt-1,Ie=ve+1;ve<jt;ve++,He++,Ie++)He===jt&&(He=0),Ie===jt&&(Ie=0),Jt[ve]=Et(Ht[ve],Ht[He],Ht[Ie]);ht.push(Jt),re=re.concat(Jt)}let ze;if(m===0)ze=Zi.triangulateShape(ct,W);else{let bt=[],Yt=[];for(let Ht=0;Ht<m;Ht++){let ve=Ht/m,jt=f*Math.cos(ve*Math.PI/2),He=x*Math.sin(ve*Math.PI/2)+b;for(let Ie=0,rn=ct.length;Ie<rn;Ie++){let an=yt(ct[Ie],dt[Ie],He);Be(an.x,an.y,-jt),ve===0&&bt.push(an)}for(let Ie=0,rn=j;Ie<rn;Ie++){let an=W[Ie];Jt=ht[Ie];let gn=[];for(let z=0,On=an.length;z<On;z++){let Ue=yt(an[z],Jt[z],He);Be(Ue.x,Ue.y,-jt),ve===0&&gn.push(Ue)}ve===0&&Yt.push(gn)}}ze=Zi.triangulateShape(bt,Yt)}let mt=ze.length,Xt=x+b;for(let bt=0;bt<ot;bt++){let Yt=d?yt(D[bt],re[bt],Xt):D[bt];A?(_.copy(L.normals[0]).multiplyScalar(Yt.x),y.copy(L.binormals[0]).multiplyScalar(Yt.y),E.copy(P[0]).add(_).add(y),Be(E.x,E.y,E.z)):Be(Yt.x,Yt.y,0)}for(let bt=1;bt<=h;bt++)for(let Yt=0;Yt<ot;Yt++){let Ht=d?yt(D[Yt],re[Yt],Xt):D[Yt];A?(_.copy(L.normals[bt]).multiplyScalar(Ht.x),y.copy(L.binormals[bt]).multiplyScalar(Ht.y),E.copy(P[bt]).add(_).add(y),Be(E.x,E.y,E.z)):Be(Ht.x,Ht.y,u/h*bt)}for(let bt=m-1;bt>=0;bt--){let Yt=bt/m,Ht=f*Math.cos(Yt*Math.PI/2),ve=x*Math.sin(Yt*Math.PI/2)+b;for(let jt=0,He=ct.length;jt<He;jt++){let Ie=yt(ct[jt],dt[jt],ve);Be(Ie.x,Ie.y,u+Ht)}for(let jt=0,He=W.length;jt<He;jt++){let Ie=W[jt];Jt=ht[jt];for(let rn=0,an=Ie.length;rn<an;rn++){let gn=yt(Ie[rn],Jt[rn],ve);A?Be(gn.x,gn.y+P[h-1].y,P[h-1].x+Ht):Be(gn.x,gn.y,u+Ht)}}}ge(),Se();function ge(){let bt=s.length/3;if(d){let Yt=0,Ht=ot*Yt;for(let ve=0;ve<mt;ve++){let jt=ze[ve];Sn(jt[2]+Ht,jt[1]+Ht,jt[0]+Ht)}Yt=h+m*2,Ht=ot*Yt;for(let ve=0;ve<mt;ve++){let jt=ze[ve];Sn(jt[0]+Ht,jt[1]+Ht,jt[2]+Ht)}}else{for(let Yt=0;Yt<mt;Yt++){let Ht=ze[Yt];Sn(Ht[2],Ht[1],Ht[0])}for(let Yt=0;Yt<mt;Yt++){let Ht=ze[Yt];Sn(Ht[0]+ot*h,Ht[1]+ot*h,Ht[2]+ot*h)}}n.addGroup(bt,s.length/3-bt,0)}function Se(){let bt=s.length/3,Yt=0;ee(ct,Yt),Yt+=ct.length;for(let Ht=0,ve=W.length;Ht<ve;Ht++){let jt=W[Ht];ee(jt,Yt),Yt+=jt.length}n.addGroup(bt,s.length/3-bt,1)}function ee(bt,Yt){let Ht=bt.length;for(;--Ht>=0;){let ve=Ht,jt=Ht-1;jt<0&&(jt=bt.length-1);for(let He=0,Ie=h+m*2;He<Ie;He++){let rn=ot*He,an=ot*(He+1),gn=Yt+ve+rn,z=Yt+jt+rn,On=Yt+jt+an,Ue=Yt+ve+an;Ae(gn,z,On,Ue)}}}function Be(bt,Yt,Ht){l.push(bt),l.push(Yt),l.push(Ht)}function Sn(bt,Yt,Ht){Qe(bt),Qe(Yt),Qe(Ht);let ve=s.length/3,jt=C.generateTopUV(n,s,ve-3,ve-2,ve-1);ln(jt[0]),ln(jt[1]),ln(jt[2])}function Ae(bt,Yt,Ht,ve){Qe(bt),Qe(Yt),Qe(ve),Qe(Yt),Qe(Ht),Qe(ve);let jt=s.length/3,He=C.generateSideWallUV(n,s,jt-6,jt-3,jt-2,jt-1);ln(He[0]),ln(He[1]),ln(He[3]),ln(He[1]),ln(He[2]),ln(He[3])}function Qe(bt){s.push(l[bt*3+0]),s.push(l[bt*3+1]),s.push(l[bt*3+2])}function ln(bt){r.push(bt.x),r.push(bt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Kp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ch[s.type]().fromJSON(s)),new i(n,t.options)}},Jp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new kt(r,a),new kt(o,l),new kt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],b=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new kt(a,1-l),new kt(c,1-u),new kt(d,1-x),new kt(b,1-g)]:[new kt(o,1-l),new kt(h,1-u),new kt(f,1-x),new kt(m,1-g)]}};function Kp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sr=class i extends Jn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],b=[],m=[];for(let g=0;g<h;g++){let C=g*d-a;for(let P=0;P<c;P++){let A=P*u-r;x.push(A,-C,0),b.push(0,0,1),m.push(P/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let C=0;C<o;C++){let P=C+c*g,A=C+c*(g+1),L=C+1+c*(g+1),y=C+1+c*g;f.push(P,A,y),f.push(A,L,y)}this.setIndex(f),this.setAttribute("position",new cn(x,3)),this.setAttribute("normal",new cn(b,3)),this.setAttribute("uv",new cn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Qa=class i extends Jn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new Z,x=new kt;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let b=0;b<s;b++){let m=b*(n+1);for(let g=0;g<n;g++){let C=g+m,P=C,A=C+n+1,L=C+n+2,y=C+1;o.push(P,A,y),o.push(A,L,y)}}this.setIndex(o),this.setAttribute("position",new cn(l,3)),this.setAttribute("normal",new cn(c,3)),this.setAttribute("uv",new cn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var $i=class i extends Jn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new Z,d=new Z,f=[],x=[],b=[],m=[];for(let g=0;g<=n;g++){let C=[],P=g/n,A=a+P*o,L=t*Math.cos(A),y=Math.sqrt(t*t-L*L),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let k=E/e,D=s+k*r;u.x=-y*Math.cos(D),u.y=L,u.z=y*Math.sin(D),x.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(k+_,1-P),C.push(c++)}h.push(C)}for(let g=0;g<n;g++)for(let C=0;C<e;C++){let P=h[g][C+1],A=h[g][C],L=h[g+1][C],y=h[g+1][C+1];(g!==0||a>0)&&f.push(P,A,y),(g!==n-1||l<Math.PI)&&f.push(A,L,y)}this.setIndex(f),this.setAttribute("position",new cn(x,3)),this.setAttribute("normal",new cn(b,3)),this.setAttribute("uv",new cn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dd(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function di(i){let t={};for(let e=0;e<i.length;e++){let n=ur(i[e]);for(let s in n)t[s]=n[s]}return t}function dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mn.workingColorSpace}var df={clone:ur,merge:di},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gi=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=Qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new nn().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new dn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ul=class extends Gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rr=class extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ui=class extends cs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=Jl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fl=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ol=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Lr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ll(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eh:r=t,o=2*e-n;break;case Rh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:a=t,l=2*n-e;break;case Rh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),b=x*x,m=b*x,g=-d*m+2*d*b-d*x,C=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*x+1,P=(-1-f)*m+(1.5+f)*b+.5*x,A=f*m-f*b;for(let L=0;L!==o;++L)r[L]=g*a[h+L]+C*a[c+L]+P*a[l+L]+A*a[u+L];return r}},zl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},kl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gl=class extends Fs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),b=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*x;return r}let d=o*2,f=t-1;for(let x=0;x!==o;++x){let b=a[c+x],m=a[l+x],g=f*d+x*2,C=u[g],P=u[g+1],A=t*d+x*2,L=h[A],y=h[A+1],_=nm(n,e,C,L,s);r[x]=ff(_,b,P,y,m)}return r}};function ff(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function em(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function nm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ff(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=em(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ll(t.settings)&&(n.settings={inTangents:Lr(t.settings.inTangents,Array),outTangents:Lr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case Sl:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break;case Th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Sl;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ll(this.settings)&&(fd(this.settings.inTangents,t),fd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ll(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&sp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let b=e[u+x];if(b!==e[d+x]||b!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Sl;var Os=class extends Li{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Ea;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}};Vl.prototype.ValueTypeName="color";var Hl=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="number";var Wl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},ja=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends Li{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Ea;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="vector";var ql=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pf=new ql,Yl=class{constructor(t){this.manager=t!==void 0?t:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends xi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new nn(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},eo=class extends to{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wh=new dn,md=new Z,gd=new Z,Zl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new dn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new wn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;md.setFromMatrixPosition(t.matrixWorld),e.position.copy(md),gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Br||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},cl=new Z,hl=new ei,is=new Z,no=class extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dn,this.projectionMatrix=new dn,this.projectionMatrixInverse=new dn,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(cl,hl,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,is.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(cl,hl,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,is.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ls=new Z,_d=new kt,xd=new kt,gi=class extends no{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bl*2*Math.atan(Math.tan(Kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,_d,xd),e.subVectors(xd,_d)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var io=class extends no{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dh=class extends Zl{constructor(){super(new io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.target=new xi,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Dr=-90,Nr=1,$r=class extends xi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gi(Dr,Nr,t,e);s.layers=this.layers,this.add(s);let r=new gi(Dr,Nr,t,e);r.layers=this.layers,this.add(r);let a=new gi(Dr,Nr,t,e);a.layers=this.layers,this.add(a);let o=new gi(Dr,Nr,t,e);o.layers=this.layers,this.add(o);let l=new gi(Dr,Nr,t,e);l.layers=this.layers,this.add(l);let c=new gi(Dr,Nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},$l=class extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hu="\\[\\]\\.:\\/",im=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",sm="[^"+hu.replace("\\.","")+"]",rm=/((?:WC+[\/:])*)/.source.replace("WC",uu),am=/(WCOD+)?/.source.replace("WCOD",sm),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),cm=new RegExp("^"+rm+am+om+lm+"$"),hm=["material","materials","bones","map"],ul=["__proto__","constructor","prototype"],Nh=class{constructor(t,e,n){let s=n||Fn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(im,"")}static parseTrackName(t){let e=cm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(ul.includes(n)||ul.includes(e.objectIndex)||ul.includes(s)||ul.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fn.Composite=Nh;Fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fn.prototype.GetterByBindingType=[Fn.prototype._getValue_direct,Fn.prototype._getValue_array,Fn.prototype._getValue_arrayElement,Fn.prototype._getValue_toArray];Fn.prototype.SetterByBindingTypeAndVersioning=[[Fn.prototype._setValue_direct,Fn.prototype._setValue_direct_setNeedsUpdate,Fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fn.prototype._setValue_array,Fn.prototype._setValue_array_setNeedsUpdate,Fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fn.prototype._setValue_arrayElement,Fn.prototype._setValue_arrayElement_setNeedsUpdate,Fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fn.prototype._setValue_fromArray,Fn.prototype._setValue_fromArray_setNeedsUpdate,Fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lv=new Float32Array(1);var vd=new dn,Jr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ba(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(t,e=!0,n=[]){return Uh(t,this,n,e),n.sort(yd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Uh(t[s],this,n,e);return n.sort(yd),n}};function yd(i,t){return i.distance-t.distance}function Uh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Uh(r[a],t,e,!0)}}var Fh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function du(i,t,e,n){let s=um(n);switch(e){case eu:return i*t;case ec:return i*t/s.components*s.byteLength;case nc:return i*t/s.components*s.byteLength;case Gs:return i*t*2/s.components*s.byteLength;case ic:return i*t*2/s.components*s.byteLength;case nu:return i*t*3/s.components*s.byteLength;case Qi:return i*t*4/s.components*s.byteLength;case sc:return i*t*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:case lc:return Math.max(i,16)*Math.max(t,8)/4;case rc:case oc:return Math.max(i,8)*Math.max(t,8)/2;case cc:case hc:case dc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:case fo:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cc:case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case po:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function um(i){switch(i){case bi:case Kh:return{byteLength:1,components:1};case jr:case Qh:case Ki:return{byteLength:2,components:1};case jl:case tc:return{byteLength:2,components:4};case Ji:case Ql:case Di:return{byteLength:4,components:1};case jh:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ff(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fm(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let b=d[f],m=d[x];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,d[f]=m)}d.length=f+1;for(let x=0,b=d.length;x<b;x++){let m=d[x];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r0=`#ifdef USE_ANISOTROPY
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,u0=`uniform sampler2D dfgLUT;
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
}`,d0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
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
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform float backgroundBlurriness;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Ig=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,kg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,hn={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:_m,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:ym,aomap_pars_fragment:Mm,batching_pars_vertex:Sm,batching_vertex:bm,begin_vertex:wm,beginnormal_vertex:Tm,bsdfs:Am,iridescence_fragment:Em,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Lm,color_fragment:Dm,color_pars_fragment:Nm,color_pars_vertex:Um,color_vertex:Fm,common:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:zm,displacementmap_vertex:km,emissivemap_fragment:Gm,emissivemap_pars_fragment:Vm,colorspace_fragment:Hm,colorspace_pars_fragment:Wm,envmap_fragment:Xm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Ym,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:r0,envmap_vertex:$m,fog_vertex:Jm,fog_pars_vertex:Km,fog_fragment:Qm,fog_pars_fragment:jm,gradientmap_pars_fragment:t0,lightmap_pars_fragment:e0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:a0,lights_toon_pars_fragment:o0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:h0,lights_physical_pars_fragment:u0,lights_fragment_begin:d0,lights_fragment_maps:f0,lights_fragment_end:p0,lightprobes_pars_fragment:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:y0,map_pars_fragment:M0,map_particle_fragment:S0,map_particle_pars_fragment:b0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:T0,morphinstance_vertex:A0,morphcolor_vertex:E0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:I0,normal_fragment_begin:P0,normal_fragment_maps:L0,normal_pars_fragment:D0,normal_pars_vertex:N0,normal_vertex:U0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:k0,opaque_fragment:G0,packing:V0,premultiplied_alpha_fragment:H0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:q0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:J0,shadowmap_vertex:K0,shadowmask_pars_fragment:Q0,skinbase_vertex:j0,skinning_pars_vertex:tg,skinning_vertex:eg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:ag,transmission_fragment:og,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:dg,background_vert:fg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:_g,cube_frag:xg,depth_vert:vg,depth_frag:yg,distance_vert:Mg,distance_frag:Sg,equirect_vert:bg,equirect_frag:wg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Eg,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Ig,meshmatcap_vert:Pg,meshmatcap_frag:Lg,meshnormal_vert:Dg,meshnormal_frag:Ng,meshphong_vert:Ug,meshphong_frag:Fg,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:zg,meshtoon_frag:kg,points_vert:Gg,points_frag:Vg,shadow_vert:Hg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:qg},xo=class extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new Gi({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ai,blending:or});r.uniforms.tEquirect.value=e;let a=new Ln(s,r),o=e.minFilter;return e.minFilter===cr&&(e.minFilter=ri),new $r(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Ln(new hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===As||t.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kc(i,t,e){return new xo(i,{minFilter:cr,generateMipmaps:t,type:Ki,colorSpace:Ra,depthBuffer:e})}function na(i,t,e){return new Gi({name:i,uniforms:t,vertexShader:hn.cube_vert,fragmentShader:e,side:ai,blending:or,depthTest:!1,depthWrite:!1})}function mf(i){return na(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gf(i){return na(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yg=256,_f=256,Zg=512,mu=class{constructor(t){this._cubeMapGenerator=new zc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Uc(6/r),16),Yg),o=Math.min(2*a,_f),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=kc(a,!1,!1),n.texture.minFilter=ri);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$g());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===As||t.mapping===ks?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Uc(s),_f),Zg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $g(){return na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var me={common:{diffuse:{value:new nn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new nn(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ps={basic:{uniforms:di([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:hn.meshbasic_vert,fragmentShader:hn.meshbasic_frag},lambert:{uniforms:di([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new nn(0)},envMapIntensity:{value:1}}]),vertexShader:hn.meshlambert_vert,fragmentShader:hn.meshlambert_frag},phong:{uniforms:di([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new nn(0)},specular:{value:new nn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:hn.meshphong_vert,fragmentShader:hn.meshphong_frag},standard:{uniforms:di([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new nn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hn.meshphysical_vert,fragmentShader:hn.meshphysical_frag},toon:{uniforms:di([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new nn(0)}}]),vertexShader:hn.meshtoon_vert,fragmentShader:hn.meshtoon_frag},matcap:{uniforms:di([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:hn.meshmatcap_vert,fragmentShader:hn.meshmatcap_frag},points:{uniforms:di([me.points,me.fog]),vertexShader:hn.points_vert,fragmentShader:hn.points_frag},dashed:{uniforms:di([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hn.linedashed_vert,fragmentShader:hn.linedashed_frag},depth:{uniforms:di([me.common,me.displacementmap]),vertexShader:hn.depth_vert,fragmentShader:hn.depth_frag},normal:{uniforms:di([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:hn.meshnormal_vert,fragmentShader:hn.meshnormal_frag},sprite:{uniforms:di([me.sprite,me.fog]),vertexShader:hn.sprite_vert,fragmentShader:hn.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hn.background_vert,fragmentShader:hn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:hn.backgroundCube_vert,fragmentShader:hn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hn.cube_vert,fragmentShader:hn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hn.equirect_vert,fragmentShader:hn.equirect_frag},distance:{uniforms:di([me.common,me.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hn.distance_vert,fragmentShader:hn.distance_frag},shadow:{uniforms:di([me.lights,me.fog,{color:{value:new nn(0)},opacity:{value:1}}]),vertexShader:hn.shadow_vert,fragmentShader:hn.shadow_frag}};ps.physical={uniforms:di([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new nn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new nn(0)},specularColor:{value:new nn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:hn.meshphysical_vert,fragmentShader:hn.meshphysical_frag};var Oc={r:0,b:0,g:0},Jg=new dn,Of=new Je;Of.set(-1,0,0,0,1,0,0,0,1);function Kg(i,t,e,n,s,r){let a=new nn(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,x=null;function b(L){let y=L.isScene===!0?L.background:null;if(y&&y.isTexture){let _=y.mapping;(_===As||_===ks||_===ao||_===oo)&&L.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(L):y=t.get(y)}return y}function m(L){let y=L.background,_=f.get(L);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(L,_));let E=L.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==E){let k=y.image;if(!(k&&(y.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;x===null&&(x=new mu(i)),_.renderTarget=x.fromTexture(y,E,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function g(L){let y=!1,_=b(L);_===null?P(a,o):_&&_.isColor&&(P(_,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(L,y){let _=b(y);_&&_.isCubeTexture?(c===void 0&&(c=new Ln(new hs(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:ur(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,k,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Of),c.material.toneMapped=mn.getTransfer(_.colorSpace)!==Mn,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ln(new sr(2,2),new Gi({name:"BackgroundMaterial",uniforms:ur(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=mn.getTransfer(_.colorSpace)!==Mn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function P(L,y){L.getRGB(Oc,cu(i)),e.buffers.color.setClear(Oc.r,Oc.g,Oc.b,y,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(L,y=1){a.set(L),o=y,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,P(a,o)},render:g,addToRenderList:C,dispose:A}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(W,J,G,j,ct){let yt=!1,ot=u(W,j,G,J);r!==ot&&(r=ot,c(r.object)),yt=f(W,j,G,ct),yt&&x(W,j,G,ct),ct!==null&&t.update(ct,i.ELEMENT_ARRAY_BUFFER),(yt||a)&&(a=!1,A(W,J,G,j),ct!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ct).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function u(W,J,G,j){let ct=j.wireframe===!0,yt=n[J.id];yt===void 0&&(yt={},n[J.id]=yt);let ot=W.isInstancedMesh===!0?W.id:0,Et=yt[ot];Et===void 0&&(Et={},yt[ot]=Et);let dt=Et[G.id];dt===void 0&&(dt={},Et[G.id]=dt);let ht=dt[ct];return ht===void 0&&(ht=d(l()),dt[ct]=ht),ht}function d(W){let J=[],G=[],j=[];for(let ct=0;ct<e;ct++)J[ct]=0,G[ct]=0,j[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:G,attributeDivisors:j,object:W,attributes:{},index:null}}function f(W,J,G,j){let ct=r.attributes,yt=J.attributes,ot=0,Et=G.getAttributes();for(let dt in Et)if(Et[dt].location>=0){let Jt=ct[dt],re=yt[dt];if(re===void 0&&(dt==="instanceMatrix"&&W.instanceMatrix&&(re=W.instanceMatrix),dt==="instanceColor"&&W.instanceColor&&(re=W.instanceColor)),Jt===void 0||Jt.attribute!==re||re&&Jt.data!==re.data)return!0;ot++}return r.attributesNum!==ot||r.index!==j}function x(W,J,G,j){let ct={},yt=J.attributes,ot=0,Et=G.getAttributes();for(let dt in Et)if(Et[dt].location>=0){let Jt=yt[dt];Jt===void 0&&(dt==="instanceMatrix"&&W.instanceMatrix&&(Jt=W.instanceMatrix),dt==="instanceColor"&&W.instanceColor&&(Jt=W.instanceColor));let re={};re.attribute=Jt,Jt&&Jt.data&&(re.data=Jt.data),ct[dt]=re,ot++}r.attributes=ct,r.attributesNum=ot,r.index=j}function b(){let W=r.newAttributes;for(let J=0,G=W.length;J<G;J++)W[J]=0}function m(W){g(W,0)}function g(W,J){let G=r.newAttributes,j=r.enabledAttributes,ct=r.attributeDivisors;G[W]=1,j[W]===0&&(i.enableVertexAttribArray(W),j[W]=1),ct[W]!==J&&(i.vertexAttribDivisor(W,J),ct[W]=J)}function C(){let W=r.newAttributes,J=r.enabledAttributes;for(let G=0,j=J.length;G<j;G++)J[G]!==W[G]&&(i.disableVertexAttribArray(G),J[G]=0)}function P(W,J,G,j,ct,yt,ot){ot===!0?i.vertexAttribIPointer(W,J,G,ct,yt):i.vertexAttribPointer(W,J,G,j,ct,yt)}function A(W,J,G,j){b();let ct=j.attributes,yt=G.getAttributes(),ot=J.defaultAttributeValues;for(let Et in yt){let dt=yt[Et];if(dt.location>=0){let ht=ct[Et];if(ht===void 0&&(Et==="instanceMatrix"&&W.instanceMatrix&&(ht=W.instanceMatrix),Et==="instanceColor"&&W.instanceColor&&(ht=W.instanceColor)),ht!==void 0){let Jt=ht.normalized,re=ht.itemSize,ze=t.get(ht);if(ze===void 0)continue;let mt=ze.buffer,Xt=ze.type,ge=ze.bytesPerElement,Se=Xt===i.INT||Xt===i.UNSIGNED_INT||ht.gpuType===Ql;if(ht.isInterleavedBufferAttribute){let ee=ht.data,Be=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Sn=ht.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let Ae=0;Ae<dt.locationSize;Ae++)g(dt.location+Ae,ee.meshPerAttribute);W.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ae=0;Ae<dt.locationSize;Ae++)m(dt.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let Ae=0;Ae<dt.locationSize;Ae++)P(dt.location+Ae,re/dt.locationSize,Xt,Jt,Be*ge,(Sn+re/dt.locationSize*Ae)*ge,Se)}else{if(ht.isInstancedBufferAttribute){for(let ee=0;ee<dt.locationSize;ee++)g(dt.location+ee,ht.meshPerAttribute);W.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ee=0;ee<dt.locationSize;ee++)m(dt.location+ee);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let ee=0;ee<dt.locationSize;ee++)P(dt.location+ee,re/dt.locationSize,Xt,Jt,re*ge,re/dt.locationSize*ee*ge,Se)}}else if(ot!==void 0){let Jt=ot[Et];if(Jt!==void 0)switch(Jt.length){case 2:i.vertexAttrib2fv(dt.location,Jt);break;case 3:i.vertexAttrib3fv(dt.location,Jt);break;case 4:i.vertexAttrib4fv(dt.location,Jt);break;default:i.vertexAttrib1fv(dt.location,Jt)}}}}C()}function L(){k();for(let W in n){let J=n[W];for(let G in J){let j=J[G];for(let ct in j){let yt=j[ct];for(let ot in yt)h(yt[ot].object),delete yt[ot];delete j[ct]}}delete n[W]}}function y(W){if(n[W.id]===void 0)return;let J=n[W.id];for(let G in J){let j=J[G];for(let ct in j){let yt=j[ct];for(let ot in yt)h(yt[ot].object),delete yt[ot];delete j[ct]}}delete n[W.id]}function _(W){for(let J in n){let G=n[J];for(let j in G){let ct=G[j];if(ct[W.id]===void 0)continue;let yt=ct[W.id];for(let ot in yt)h(yt[ot].object),delete yt[ot];delete ct[W.id]}}}function E(W){for(let J in n){let G=n[J],j=W.isInstancedMesh===!0?W.id:0,ct=G[j];if(ct!==void 0){for(let yt in ct){let ot=ct[yt];for(let Et in ot)h(ot[Et].object),delete ot[Et];delete ct[yt]}delete G[j],Object.keys(G).length===0&&delete n[J]}}}function k(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:D,dispose:L,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:m,disableUnusedAttributes:C}}function jg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function t_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Qi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===Ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==bi&&_!==Di&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:C,maxVaryings:P,maxFragmentUniforms:A,maxSamples:L,samples:y}}function e_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ri,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let C=r?0:n,P=C*4,A=g.clippingState||null;l.value=A,A=h(x,d,P,f);for(let L=0;L!==P;++L)A[L]=e[L];g.clippingState=A,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,x!==!0||m===null){let g=f+b*4,C=d.matrixWorldInverse;o.getNormalMatrix(C),(m===null||m.length<g)&&(m=new Float32Array(g));for(let P=0,A=f;P!==b;++P,A+=4)a.copy(u[P]).applyMatrix4(C,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var xf=256,n_=3,i_=20,Bf=256,zf=16,s_=3,r_=new Z,a_=new nn,ea=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=r_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(a_));let m=new $r(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xf,Uc(t))}_fromTexture(t,e){t.mapping===As||t.mapping===ks?this._setSize(t.image.length===0?xf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kc(t,!1,!1),n=Math.log2(t)-n_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o_(),this._integrationMaterial=l_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-s_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function o_(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bf}u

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
	`)}function l_(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zf}},`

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
	`)}function c_(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function h_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ao||f===oo)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let b=new xo(x.height);return b.fromEquirectangularTexture(i,d),t.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===ao||f===oo,b=f===As||f===ks;if(x||b){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ea(i)),m=x?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let C=d.image;return x&&C&&C.height>0||b&&C&&l(C)?(n===null&&(n=new ea(i)),m=x?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===ao?d.mapping=As:f===oo&&(d.mapping=ks),d}function l(d){let f=0,x=6;for(let b=0;b<x;b++)d[b]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function u_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ss("WebGLRenderer: "+n+" extension not supported."),s}}}function d_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let b=r.get(x);b&&(t.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(x){let b=x.attributes;for(let m in b)t.update(b[m],i.ARRAY_BUFFER)}function u(x){let b=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let C=b!==null?b.count:m.count-1,P=m.count>=65535?Ua:Na,A=new P(Math.ceil(C/3)*6,1),L=A.array;if(b!==null){let _=b.array;g=b.version;for(let E=0,k=0;E<C;E+=3){let D=_[E+0],W=_[E+1],J=_[E+2];L[k++]=D,L[k++]=W,L[k++]=W,L[k++]=J,L[k++]=J,L[k++]=D}}else{g=m.version;for(let _=0,E=0;_<C;_+=3){let k=_+0,D=_+1,W=_+2;L[E++]=k,L[E++]=D,L[E++]=D,L[E++]=W,L[E++]=W,L[E++]=k}}A.version=g;let y=r.get(x);y&&t.remove(y),r.set(x,A)}function d(x){let b=r.get(x);if(b){let m=x.index;m!==null&&b.version<m.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let b=s[x].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function f_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function p_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,t,e){let n=new WeakMap,s=new wn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let k=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],P=0;f===!0&&(P=1),x===!0&&(P=2),b===!0&&(P=3);let A=o.attributes.position.count*P,L=1;A>t.maxTextureSize&&(L=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let y=new Float32Array(A*L*4*u),_=new La(y,A,L,u);_.type=Di,_.needsUpdate=!0;let E=P*4;for(let D=0;D<u;D++){let W=m[D],J=g[D],G=C[D],j=A*L*4*D;for(let ct=0;ct<W.count;ct++){let yt=ct*E;f===!0&&(s.fromBufferAttribute(W,ct),y[j+yt+0]=s.x,y[j+yt+1]=s.y,y[j+yt+2]=s.z,y[j+yt+3]=0),x===!0&&(s.fromBufferAttribute(J,ct),y[j+yt+4]=s.x,y[j+yt+5]=s.y,y[j+yt+6]=s.z,y[j+yt+7]=0),b===!0&&(s.fromBufferAttribute(G,ct),y[j+yt+8]=s.x,y[j+yt+9]=s.y,y[j+yt+10]=s.z,y[j+yt+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new kt(A,L)},n.set(o,d),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function g_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var __={[Hh]:"LINEAR_TONE_MAPPING",[Wh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[ro]:"ACES_FILMIC_TONE_MAPPING",[Yh]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};function x_(i,t,e,n,s,r){let a=new Ci(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Jn;h.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new cn([0,2,0,0,2,0],2));let u=new Ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ln(h,u),f=new io(-1,1,1,-1,0,1),x=null,b=null,m=!1,g,C=null,P=[],A=!1,L=performance.now();this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let E=0;E<P.length;E++){let k=P[E];k.setSize&&k.setSize(y,_)}},this.setEffects=function(y){P=y,A=P.length>0&&P[0].isRenderPass===!0;let _=a.width,E=a.height;P.length>0&&o===null&&(o=new Ci(_,E,{type:Ki,depthBuffer:!1,stencilBuffer:!1}),l=new Ci(_,E,{type:Ki,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&P.some(D=>D.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&c===null&&(c=new Ts(_,E),r===!0&&(c.format=ds,c.type=hr)),a.dispose(),a.depthTexture=k?c:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let D=0;D<P.length;D++){let W=P[D];W.setSize&&W.setSize(_,E),k&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(y,_){if(m||y.toneMapping===us&&P.length===0)return!1;if(C=_,_!==null){let E=_.width,k=_.height;(a.width!==E||a.height!==k)&&this.setSize(E,k)}return A===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=us,!0},this.hasRenderPass=function(){return A},this.end=function(y){y.toneMapping=g,m=!0;let _=performance.now(),E=(_-L)/1e3;L=_;let k=a,D=o;for(let W=0;W<P.length;W++){let J=P[W];J.enabled!==!1&&(J.render(y,D,k,E),J.needsSwap!==!1&&(k=D,D=D===o?l:o))}if(x!==y.outputColorSpace||b!==y.toneMapping){x=y.outputColorSpace,b=y.toneMapping,u.defines={},mn.getTransfer(x)===Mn&&(u.defines.SRGB_TRANSFER="");let W=__[b];W&&(u.defines[W]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=k.texture,y.setRenderTarget(C),y.render(d,f),C=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var kf=new _i,Gf=new Ts(1,1),Vf=new Ga(1),Hf=new La,Wf=new Al,Xf=new ka,vf=[],yf=[],Mf=new Float32Array(16),Sf=new Float32Array(9),bf=new Float32Array(4);function ia(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Kn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vc(i,t){let e=yf[t];e===void 0&&(e=new Int32Array(t),yf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Kn(e,t))return;i.uniform2fv(this.addr,t),Qn(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Kn(e,t))return;i.uniform3fv(this.addr,t),Qn(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Kn(e,t))return;i.uniform4fv(this.addr,t),Qn(e,t)}}function b_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Kn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qn(e,t)}else{if(Kn(e,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),Qn(e,n)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Kn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qn(e,t)}else{if(Kn(e,n))return;Sf.set(n),i.uniformMatrix3fv(this.addr,!1,Sf),Qn(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Kn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qn(e,t)}else{if(Kn(e,n))return;Mf.set(n),i.uniformMatrix4fv(this.addr,!1,Mf),Qn(e,n)}}function A_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Kn(e,t))return;i.uniform2iv(this.addr,t),Qn(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Kn(e,t))return;i.uniform3iv(this.addr,t),Qn(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Kn(e,t))return;i.uniform4iv(this.addr,t),Qn(e,t)}}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Kn(e,t))return;i.uniform2uiv(this.addr,t),Qn(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Kn(e,t))return;i.uniform3uiv(this.addr,t),Qn(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Kn(e,t))return;i.uniform4uiv(this.addr,t),Qn(e,t)}}function Hc(i){return i.version===0&&(i.compareFunction=ru,i.needsUpdate=!0),i}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hc(Gf):r=kf,e.setTexture2D(t||r,s)}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wf,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hc(Vf):r=Xf,e.setTextureCube(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hf,s)}function B_(i){switch(i){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return E_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,t){i.uniform1fv(this.addr,t)}function k_(i,t){let e=ia(t,this.size,2);i.uniform2fv(this.addr,e)}function G_(i,t){let e=ia(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){let e=ia(t,this.size,4);i.uniform4fv(this.addr,e)}function H_(i,t){let e=ia(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W_(i,t){let e=ia(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X_(i,t){let e=ia(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q_(i,t){i.uniform1iv(this.addr,t)}function Y_(i,t){i.uniform2iv(this.addr,t)}function Z_(i,t){i.uniform3iv(this.addr,t)}function $_(i,t){i.uniform4iv(this.addr,t)}function J_(i,t){i.uniform1uiv(this.addr,t)}function K_(i,t){i.uniform2uiv(this.addr,t)}function Q_(i,t){i.uniform3uiv(this.addr,t)}function j_(i,t){i.uniform4uiv(this.addr,t)}function tx(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);Kn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hc(Gf):a=kf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ex(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);Kn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wf,r[a])}function nx(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);Kn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Hc(Vf):a=Xf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ix(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);Kn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hf,r[a])}function sx(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return G_;case 35666:return V_;case 35674:return H_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return $_;case 5125:return J_;case 36294:return K_;case 36295:return Q_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}},_u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function wf(i,t){i.seq.push(t),i.map[t.id]=t}function rx(i,t,e){let n=i.name,s=n.length;for(fu.lastIndex=0;;){let r=fu.exec(n),a=fu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wf(e,c===void 0?new gu(o,i,t):new _u(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new xu(o),wf(e,u)),e=u}}}var ta=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);rx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,ox=0;function lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Af=new Je;function cx(i){mn._getMatrix(Af,mn.workingColorSpace,i);let t=`mat3( ${Af.elements.map(e=>e.toFixed(4))} )`;switch(mn.getTransfer(i)){case Ca:return[t,"LinearTransferOETF"];case Mn:return[t,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+lx(i.getShaderSource(t),o)}else return r}function hx(i,t){let e=cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ux={[Hh]:"Linear",[Wh]:"Reinhard",[Xh]:"Cineon",[ro]:"ACESFilmic",[Yh]:"AgX",[Zh]:"Neutral",[qh]:"Custom"};function dx(i,t){let e=ux[t];return e===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bc=new Z;function fx(){mn.getLuminanceCoefficients(Bc);let i=Bc.x.toFixed(4),t=Bc.y.toFixed(4),e=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _o(i){return i!==""}function Rf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(i){return i.replace(_x,xx)}function xx(i,t){let e=hn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vu(e)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace(vx,yx)}function yx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Mx={[ar]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function Sx(i){return Mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bx={[ks]:"ENVMAP_MODE_REFRACTION"};function wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tx={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[Vd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function Ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ex(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Sx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wx(e),u=Ax(e),d=px(e),f=mx(r),x=s.createProgram(),b,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),m.length>0&&(m+=`
`)):(b=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),m=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==us?"#define TONE_MAPPING":"",e.toneMapping!==us?hn.tonemapping_pars_fragment:"",e.toneMapping!==us?dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",hn.colorspace_pars_fragment,hx("linearToOutputTexel",e.outputColorSpace),fx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),a=vu(a),a=Rf(a,e),a=Cf(a,e),o=vu(o),o=Rf(o,e),o=Cf(o,e),a=If(a),o=If(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let C=g+b+a,P=g+m+o,A=Tf(s,s.VERTEX_SHADER,C),L=Tf(s,s.FRAGMENT_SHADER,P);s.attachShader(x,A),s.attachShader(x,L),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(D){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(x)||"",J=s.getShaderInfoLog(A)||"",G=s.getShaderInfoLog(L)||"",j=W.trim(),ct=J.trim(),yt=G.trim(),ot=!0,Et=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,L);else{let dt=Ef(s,A,"vertex"),ht=Ef(s,L,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+j+`
`+dt+`
`+ht)}else j!==""?Ye("WebGLProgram: Program Info Log:",j):(ct===""||yt==="")&&(Et=!1);Et&&(D.diagnostics={runnable:ot,programLog:j,vertexShader:{log:ct,prefix:b},fragmentShader:{log:yt,prefix:m}})}s.deleteShader(A),s.deleteShader(L),_=new ta(s,x),E=gx(s,x)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(x,ax)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ox++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=L,this}var Rx=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mu(t),e.set(t,n)),n}},Mu=class{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}};function Cx(i){return i===Gs||i===fo||i===po}function Ix(i,t,e,n,s,r){let a=new Gr,o=new yu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,E,k,D,W,J){let G=D.fog,j=W.geometry,ct=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,yt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ot=t.get(_.envMap||ct,yt),Et=d[_.type],dt=n.precision;_.precision!==null&&(dt=n.getMaxPrecision(_.precision),dt!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",dt,"instead."));let ht=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Jt=ht!==void 0?ht.length:0,re=0;j.morphAttributes.position!==void 0&&(re=1),j.morphAttributes.normal!==void 0&&(re=2),j.morphAttributes.color!==void 0&&(re=3);let ze,mt,Xt,ge;if(Et){let oe=ps[Et];ze=oe.vertexShader,mt=oe.fragmentShader}else{ze=_.vertexShader,mt=_.fragmentShader;let oe=o.getVertexShaderStage(_),en=o.getFragmentShaderStage(_);o.update(_,oe,en),Xt=oe.id,ge=en.id}let Se=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),Be=W.isInstancedMesh===!0,Sn=W.isBatchedMesh===!0,Ae=!!_.map,Qe=!!_.matcap,ln=!!ot,bt=ln&&ot.isPMREMTexture===!0,Yt=!!_.aoMap,Ht=!!_.lightMap,ve=!!_.bumpMap&&_.wireframe===!1,jt=!!_.normalMap,He=!!_.displacementMap,Ie=!!_.emissiveMap,rn=!!_.metalnessMap,an=!!_.roughnessMap,gn=_.anisotropy>0,z=_.clearcoat>0,On=_.diffuseRoughness>0,Ue=_.dispersion>0,un=_.retroreflectivity>0,$t=_.iridescence>0,xn=_.sheen>0,we=_.transmission>0,Ce=gn&&!!_.anisotropyMap,I=z&&!!_.clearcoatMap,M=z&&!!_.clearcoatNormalMap,K=z&&!!_.clearcoatRoughnessMap,Dt=On&&!!_.diffuseRoughnessMap,wt=$t&&!!_.iridescenceMap,Rt=$t&&!!_.iridescenceThicknessMap,Kt=xn&&!!_.sheenColorMap,vt=xn&&!!_.sheenRoughnessMap,gt=!!_.specularMap,Gt=!!_.specularColorMap,Ee=!!_.specularIntensityMap,U=we&&!!_.transmissionMap,xt=we&&!!_.thicknessMap,Ft=!!_.gradientMap,Vt=!!_.alphaMap,ie=_.alphaTest>0,ae=!!_.alphaHash,We=!!_.extensions,Nt=us;_.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let Ze=bt?ot.isCompressedCubeTexture?ot.image[0].mipmaps:ot.mipmaps:null,Pe={shaderID:Et,shaderType:_.type,shaderName:_.name,vertexShader:ze,fragmentShader:mt,defines:_.defines,customVertexShaderID:Xt,customFragmentShaderID:ge,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:dt,batching:Sn,batchingColor:Sn&&W._colorsTexture!==null,instancing:Be,instancingColor:Be&&W.instanceColor!==null,instancingMorph:Be&&W.morphTexture!==null,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:mn.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ae,matcap:Qe,envMap:ln,envMapMode:ln&&ot.mapping,envMapPMREM:bt,envMapMaxLod:bt?Ze.length-1:null,envMapSize:bt?Ze[0].width:null,aoMap:Yt,lightMap:Ht,bumpMap:ve,normalMap:jt,displacementMap:He,emissiveMap:Ie,normalMapObjectSpace:jt&&_.normalMapType===qd,normalMapTangentSpace:jt&&_.normalMapType===mo,packedNormalMap:jt&&_.normalMapType===mo&&Cx(_.normalMap.format),metalnessMap:rn,roughnessMap:an,anisotropy:gn,anisotropyMap:Ce,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:K,diffuseRoughness:On,diffuseRoughnessMap:Dt,dispersion:Ue,retroreflection:un,iridescence:$t,iridescenceMap:wt,iridescenceThicknessMap:Rt,sheen:xn,sheenColorMap:Kt,sheenRoughnessMap:vt,specularMap:gt,specularColorMap:Gt,specularIntensityMap:Ee,transmission:we,transmissionMap:U,thicknessMap:xt,gradientMap:Ft,opaque:_.transparent===!1&&_.blending===Qr&&_.alphaToCoverage===!1,alphaMap:Vt,alphaTest:ie,alphaHash:ae,combine:_.combine,mapUv:Ae&&f(_.map.channel),aoMapUv:Yt&&f(_.aoMap.channel),lightMapUv:Ht&&f(_.lightMap.channel),bumpMapUv:ve&&f(_.bumpMap.channel),normalMapUv:jt&&f(_.normalMap.channel),displacementMapUv:He&&f(_.displacementMap.channel),emissiveMapUv:Ie&&f(_.emissiveMap.channel),metalnessMapUv:rn&&f(_.metalnessMap.channel),roughnessMapUv:an&&f(_.roughnessMap.channel),anisotropyMapUv:Ce&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Dt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:wt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:vt&&f(_.sheenRoughnessMap.channel),specularMapUv:gt&&f(_.specularMap.channel),specularColorMapUv:Gt&&f(_.specularColorMap.channel),specularIntensityMapUv:Ee&&f(_.specularIntensityMap.channel),transmissionMapUv:U&&f(_.transmissionMap.channel),thicknessMapUv:xt&&f(_.thicknessMap.channel),alphaMapUv:Vt&&f(_.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(jt||gn),vertexNormals:!!j.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!j.attributes.uv&&(Ae||Vt),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||j.attributes.normal===void 0&&jt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Jt,morphTextureStride:re,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(oe=>oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Ae&&_.map.isVideoTexture===!0&&mn.getTransfer(_.map.colorSpace)===Mn,decodeVideoTextureEmissive:Ie&&_.emissiveMap.isVideoTexture===!0&&mn.getTransfer(_.emissiveMap.colorSpace)===Mn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ni,flipSided:_.side===ai,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:We&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&_.extensions.multiDraw===!0||Sn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function b(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let k in _.defines)E.push(k),E.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(m(E,_),g(E,_)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function C(_){let E=d[_.type],k;if(E){let D=ps[E];k=df.clone(D.uniforms)}else k=_.uniforms;return k}function P(_,E){let k=h.get(E);return k!==void 0?++k.usedTimes:(k=new Ex(i,E,_,s),c.push(k),h.set(E,k)),k}function A(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function L(_){o.remove(_)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:C,acquireProgram:P,releaseProgram:A,releaseShaderCache:L,programs:c,dispose:y}}function Px(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Df(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,b,m,g){let C=i[t];return C===void 0?(C={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:g},i[t]=C):(C.id=d.id,C.object=d,C.geometry=f,C.material=x,C.materialVariant=a(d),C.groupOrder=b,C.renderOrder=d.renderOrder,C.z=m,C.group=g),t++,C}function l(d,f,x,b,m,g,C){C.reversedDepth===!0&&(m=-m);let P=o(d,f,x,b,m,g);x.transmission>0?n.push(P):x.transparent===!0?s.push(P):e.push(P)}function c(d,f,x,b,m,g){let C=o(d,f,x,b,m,g);x.transmission>0?n.unshift(C):x.transparent===!0?s.unshift(C):e.unshift(C)}function h(d,f){e.length>1&&e.sort(d||Lx),n.length>1&&n.sort(f||Lf),s.length>1&&s.sort(f||Lf)}function u(){for(let d=t,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Dx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Df,i.set(n,[a])):s>=r.length?(a=new Df,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new nn};break;case"SpotLight":e={position:new Z,direction:new Z,color:new nn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new nn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new nn,groundColor:new nn};break;case"RectAreaLight":e={color:new nn,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fx=0;function Ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){let t=new Nx,e=Ux(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new dn,a=new dn;function o(c){let h=0,u=0,d=0,f=0,x=0,b=0,m=0,g=0,C=0,P=0,A=0,L=0,y=0,_=0,E=0,k=0;c.sort(Ox);for(let W=0,J=c.length;W<J;W++){let G=c[W],j=G.color,ct=G.intensity,yt=G.distance,ot=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Gs?ot=G.shadow.map.texture:ot=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)h+=j.r*ct,u+=j.g*ct,d+=j.b*ct;else if(G.isSunLight){let Et=t.get(G);if(Et.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let dt=G.shadow,ht=e.get(G);ht.shadowIntensity=dt.intensity,ht.shadowBias=dt.bias,ht.shadowNormalBias=dt.normalBias,ht.shadowRadius=dt.radius,ht.shadowMapSize.copy(dt.mapSize).multiply(dt.getFrameExtents()),n.sunShadow[x]=ht,n.sunShadowMap[x]=ot;let Jt=dt.getViewportCount();for(let re=0;re<Jt;re++)n.sunShadowMatrix[b+re]=dt.getMatrix(re),n.sunShadowCascade[b+re]=dt._cascadeData[re];b+=Jt,x++}n.sun[f]=Et,f++}else if(G.isDirectionalLight){let Et=t.get(G);if(Et.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let dt=G.shadow,ht=e.get(G);ht.shadowIntensity=dt.intensity,ht.shadowBias=dt.bias,ht.shadowNormalBias=dt.normalBias,ht.shadowRadius=dt.radius,ht.shadowMapSize=dt.mapSize,n.directionalShadow[m]=ht,n.directionalShadowMap[m]=ot,n.directionalShadowMatrix[m]=G.shadow.matrix,L++}n.directional[m]=Et,m++}else if(G.isSpotLight){let Et=t.get(G);Et.position.setFromMatrixPosition(G.matrixWorld),Et.color.copy(j).multiplyScalar(ct),Et.distance=yt,Et.coneCos=Math.cos(G.angle),Et.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),Et.decay=G.decay,n.spot[C]=Et;let dt=G.shadow;if(G.map&&(n.spotLightMap[E]=G.map,E++,dt.updateMatrices(G),G.castShadow&&k++),n.spotLightMatrix[C]=dt.matrix,G.castShadow){let ht=e.get(G);ht.shadowIntensity=dt.intensity,ht.shadowBias=dt.bias,ht.shadowNormalBias=dt.normalBias,ht.shadowRadius=dt.radius,ht.shadowMapSize=dt.mapSize,n.spotShadow[C]=ht,n.spotShadowMap[C]=ot,_++}C++}else if(G.isRectAreaLight){let Et=t.get(G);Et.color.copy(j).multiplyScalar(ct),Et.halfWidth.set(G.width*.5,0,0),Et.halfHeight.set(0,G.height*.5,0),n.rectArea[P]=Et,P++}else if(G.isPointLight){let Et=t.get(G);if(Et.color.copy(G.color).multiplyScalar(G.intensity),Et.distance=G.distance,Et.decay=G.decay,G.castShadow){let dt=G.shadow,ht=e.get(G);ht.shadowIntensity=dt.intensity,ht.shadowBias=dt.bias,ht.shadowNormalBias=dt.normalBias,ht.shadowRadius=dt.radius,ht.shadowMapSize=dt.mapSize,ht.shadowCameraNear=dt.camera.near,ht.shadowCameraFar=dt.camera.far,n.pointShadow[g]=ht,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=G.shadow.matrix,y++}n.point[g]=Et,g++}else if(G.isHemisphereLight){let Et=t.get(G);Et.skyColor.copy(G.color).multiplyScalar(ct),Et.groundColor.copy(G.groundColor).multiplyScalar(ct),n.hemi[A]=Et,A++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==C||D.rectAreaLength!==P||D.hemiLength!==A||D.numSunShadows!==x||D.numDirectionalShadows!==L||D.numPointShadows!==y||D.numSpotShadows!==_||D.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=m,n.spot.length=C,n.rectArea.length=P,n.point.length=g,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-k,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=k,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=C,D.rectAreaLength=P,D.hemiLength=A,D.numSunShadows=x,D.numDirectionalShadows=L,D.numPointShadows=y,D.numSpotShadows=_,D.numSpotMaps=E,n.version=Fx++)}function l(c,h){let u=0,d=0,f=0,x=0,b=0,m=0,g=h.matrixWorldInverse;for(let C=0,P=c.length;C<P;C++){let A=c[C];if(A.isSunLight){let L=n.sun[u];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(g),u++}else if(A.isDirectionalLight){let L=n.directional[d];L.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),d++}else if(A.isSpotLight){let L=n.spot[x];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),x++}else if(A.isRectAreaLight){let L=n.rectArea[b];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),b++}else if(A.isPointLight){let L=n.point[f];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){let L=n.hemi[m];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Nf(i){let t=new Bx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nf(i),t.set(s,[o])):r>=a.length?(o=new Nf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,Vx=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Hx=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Uf=new dn,go=new Z,pu=new Z;function Wx(i,t,e){let n=new Ns,s=new kt,r=new kt,a=new wn,o=new Fl,l=new Ol,c={},h=e.maxTextureSize,u={[zs]:ai,[ai]:zs,[ni]:ni},d=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:kx,fragmentShader:Gx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Jn;x.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ln(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let g=this.type;this.render=function(y,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===bd&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let k=i.getRenderTarget(),D=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),J=i.state;J.setBlending(or),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let G=g!==this.type;G&&_.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(ct=>ct.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,ct=y.length;j<ct;j++){let yt=y[j],ot=yt.shadow;if(ot===void 0){Ye("WebGLShadowMap:",yt,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let Et=ot.getFrameExtents();s.multiply(Et),r.copy(ot.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Et.x),s.x=r.x*Et.x,ot.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Et.y),s.y=r.y*Et.y,ot.mapSize.y=r.y));let dt=i.state.buffers.depth.getReversed();if(ot.camera._reversedDepth=dt,ot.map===null||G===!0){if(ot.map!==null&&(ot.map.depthTexture!==null&&(ot.map.depthTexture.dispose(),ot.map.depthTexture=null),ot.map.dispose()),this.type===Kr){if(yt.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ot.map=new Ci(s.x,s.y,{format:Gs,type:Ki,minFilter:ri,magFilter:ri,generateMipmaps:!1}),ot.map.texture.name=yt.name+".shadowMap",ot.map.depthTexture=new Ts(s.x,s.y,Di),ot.map.depthTexture.name=yt.name+".shadowMapDepth",ot.map.depthTexture.format=rs,ot.map.depthTexture.compareFunction=null,ot.map.depthTexture.minFilter=Wn,ot.map.depthTexture.magFilter=Wn}else yt.isPointLight?(ot.map=new xo(s.x),ot.map.depthTexture=new Ga(s.x,Ji)):(ot.map=new Ci(s.x,s.y),ot.map.depthTexture=new Ts(s.x,s.y,Ji)),ot.map.depthTexture.name=yt.name+".shadowMap",ot.map.depthTexture.format=rs,this.type===ar?(ot.map.depthTexture.compareFunction=dt?su:iu,ot.map.depthTexture.minFilter=ri,ot.map.depthTexture.magFilter=ri):(ot.map.depthTexture.compareFunction=null,ot.map.depthTexture.minFilter=Wn,ot.map.depthTexture.magFilter=Wn);ot.camera.updateProjectionMatrix()}ot.map.isWebGLCubeRenderTarget!==!0&&(ot.map.width!==s.x||ot.map.height!==s.y)&&ot.map.setSize(s.x,s.y);let ht=ot.map.isWebGLCubeRenderTarget?6:ot.getViewportCount();yt.isPointLight!==!0&&ot.updateMatrices(yt,E);let Jt=(ot.camera.layers.mask&4294967294)!==0?ot.camera.layers:E.layers;for(let re=0;re<ht;re++){let ze=ot.getCamera(re);if(yt.isPointLight){let mt=ot.camera,Xt=ot.matrix,ge=yt.distance||mt.far;ge!==mt.far&&(mt.far=ge,mt.updateProjectionMatrix()),go.setFromMatrixPosition(yt.matrixWorld),mt.position.copy(go),pu.copy(mt.position),pu.add(Vx[re]),mt.up.copy(Hx[re]),mt.lookAt(pu),mt.updateMatrixWorld(),Xt.makeTranslation(-go.x,-go.y,-go.z),Uf.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),ot._frustum.setFromProjectionMatrix(Uf,mt.coordinateSystem,mt.reversedDepth)}if(ot.map.isWebGLCubeRenderTarget)i.setRenderTarget(ot.map,re),i.clear();else{re===0&&(i.setRenderTarget(ot.map),i.clear());let mt=ot.getViewport(re);a.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),J.viewport(a)}n=ot.getFrustum(re),A(_,E,ze,yt,Jt,this.type)}ot.isPointLightShadow!==!0&&this.type===Kr&&C(ot,E),ot.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(k,D,W)};function C(y,_){let E=t.update(b);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ci(s.x,s.y,{format:Gs,type:Ki}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,E,d,b,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,E,f,b,null)}function P(y,_,E,k){let D=null,W=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(W!==void 0)D=W;else if(D=E.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let J=D.uuid,G=_.uuid,j=c[J];j===void 0&&(j={},c[J]=j);let ct=j[G];ct===void 0&&(ct=D.clone(),j[G]=ct,_.addEventListener("dispose",L)),D=ct}if(D.visible=_.visible,D.wireframe=_.wireframe,k===Kr?D.side=_.shadowSide!==null?_.shadowSide:_.side:D.side=_.shadowSide!==null?_.shadowSide:u[_.side],D.alphaMap=_.alphaMap,D.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,D.map=_.map,D.clipShadows=_.clipShadows,D.clippingPlanes=_.clippingPlanes,D.clipIntersection=_.clipIntersection,D.displacementMap=_.displacementMap,D.displacementScale=_.displacementScale,D.displacementBias=_.displacementBias,D.wireframeLinewidth=_.wireframeLinewidth,D.linewidth=_.linewidth,E.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let J=i.properties.get(D);J.light=E}return D}function A(y,_,E,k,D,W){if(y.visible===!1)return;if(y.layers.test(D)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&W===Kr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);let j=t.update(y),ct=y.material;if(Array.isArray(ct)){let yt=j.groups;for(let ot=0,Et=yt.length;ot<Et;ot++){let dt=yt[ot],ht=ct[dt.materialIndex];if(ht&&ht.visible){let Jt=P(y,ht,k,W);y.onBeforeShadow(i,y,_,E,j,Jt,dt),i.renderBufferDirect(E,null,j,Jt,y,dt),y.onAfterShadow(i,y,_,E,j,Jt,dt)}}}else if(ct.visible){let yt=P(y,ct,k,W);y.onBeforeShadow(i,y,_,E,j,yt,null),i.renderBufferDirect(E,null,j,yt,y,null),y.onAfterShadow(i,y,_,E,j,yt,null)}}let G=y.children;for(let j=0,ct=G.length;j<ct;j++)A(G[j],_,E,k,D,W)}function L(y){y.target.removeEventListener("dispose",L);for(let E in c){let k=c[E],D=y.target.uuid;D in k&&(k[D].dispose(),delete k[D])}}}function Xx(i,t){function e(){let U=!1,xt=new wn,Ft=null,Vt=new wn(0,0,0,0);return{setMask:function(ie){Ft!==ie&&!U&&(i.colorMask(ie,ie,ie,ie),Ft=ie)},setLocked:function(ie){U=ie},setClear:function(ie,ae,We,Nt,Ze){Ze===!0&&(ie*=Nt,ae*=Nt,We*=Nt),xt.set(ie,ae,We,Nt),Vt.equals(xt)===!1&&(i.clearColor(ie,ae,We,Nt),Vt.copy(xt))},reset:function(){U=!1,Ft=null,Vt.set(-1,0,0,0)}}}function n(){let U=!1,xt=!1,Ft=null,Vt=null,ie=null;return{setReversed:function(ae){if(xt!==ae){let We=t.get("EXT_clip_control");ae?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),xt=ae;let Nt=ie;ie=null,this.setClear(Nt)}},getReversed:function(){return xt},setTest:function(ae){ae?ee(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(ae){Ft!==ae&&!U&&(i.depthMask(ae),Ft=ae)},setFunc:function(ae){if(xt&&(ae=nf[ae]),Vt!==ae){switch(ae){case pl:i.depthFunc(i.NEVER);break;case ml:i.depthFunc(i.ALWAYS);break;case gl:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case xl:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=ae}},setLocked:function(ae){U=ae},setClear:function(ae){ie!==ae&&(ie=ae,xt&&(ae=1-ae),i.clearDepth(ae))},reset:function(){U=!1,Ft=null,Vt=null,ie=null,xt=!1}}}function s(){let U=!1,xt=null,Ft=null,Vt=null,ie=null,ae=null,We=null,Nt=null,Ze=null;return{setTest:function(Pe){U||(Pe?ee(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Pe){xt!==Pe&&!U&&(i.stencilMask(Pe),xt=Pe)},setFunc:function(Pe,oe,en){(Ft!==Pe||Vt!==oe||ie!==en)&&(i.stencilFunc(Pe,oe,en),Ft=Pe,Vt=oe,ie=en)},setOp:function(Pe,oe,en){(ae!==Pe||We!==oe||Nt!==en)&&(i.stencilOp(Pe,oe,en),ae=Pe,We=oe,Nt=en)},setLocked:function(Pe){U=Pe},setClear:function(Pe){Ze!==Pe&&(i.clearStencil(Pe),Ze=Pe)},reset:function(){U=!1,xt=null,Ft=null,Vt=null,ie=null,ae=null,We=null,Nt=null,Ze=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],b=null,m=!1,g=null,C=null,P=null,A=null,L=null,y=null,_=null,E=new nn(0,0,0),k=0,D=!1,W=null,J=null,G=null,j=null,ct=null,yt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,Et=0,dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(Et=parseFloat(/^WebGL (\d)/.exec(dt)[1]),ot=Et>=1):dt.indexOf("OpenGL ES")!==-1&&(Et=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),ot=Et>=2);let ht=null,Jt={},re=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),mt=new wn().fromArray(re),Xt=new wn().fromArray(ze);function ge(U,xt,Ft,Vt){let ie=new Uint8Array(4),ae=i.createTexture();i.bindTexture(U,ae),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<Ft;We++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(xt+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return ae}let Se={};Se[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(Fr),jt(!1),He(Oh),ee(i.CULL_FACE),Ht(or);function ee(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Be(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Sn(U,xt){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===xt&&d[i.READ_FRAMEBUFFER]===xt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,xt),d[i.DRAW_FRAMEBUFFER]=xt,d[i.READ_FRAMEBUFFER]=xt,!0):d[U]===xt?!1:(i.bindFramebuffer(U,xt),d[U]=xt,!0)}function Ae(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function Qe(U,xt){let Ft=x,Vt=!1;if(U){Ft=f.get(xt),Ft===void 0&&(Ft=[],f.set(xt,Ft));let ie=U.textures;if(Ft.length!==ie.length||Ft[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,We=ie.length;ae<We;ae++)Ft[ae]=i.COLOR_ATTACHMENT0+ae;Ft.length=ie.length,Vt=!0}}else Ft[0]!==i.BACK&&(Ft[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(Ft)}function ln(U){return b!==U?(i.useProgram(U),b=U,!0):!1}let bt={[lr]:i.FUNC_ADD,[Td]:i.FUNC_SUBTRACT,[Ad]:i.FUNC_REVERSE_SUBTRACT};bt[Ed]=i.MIN,bt[Rd]=i.MAX;let Yt={[Cd]:i.ZERO,[Id]:i.ONE,[Pd]:i.SRC_COLOR,[Gh]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Ud]:i.DST_COLOR,[Dd]:i.DST_ALPHA,[Ld]:i.ONE_MINUS_SRC_COLOR,[Vh]:i.ONE_MINUS_SRC_ALPHA,[Fd]:i.ONE_MINUS_DST_COLOR,[Nd]:i.ONE_MINUS_DST_ALPHA,[Bd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ht(U,xt,Ft,Vt,ie,ae,We,Nt,Ze,Pe){if(U===or){m===!0&&(Be(i.BLEND),m=!1);return}if(m===!1&&(ee(i.BLEND),m=!0),U!==wd){if(U!==g||Pe!==D){if((C!==lr||L!==lr)&&(i.blendEquation(i.FUNC_ADD),C=lr,L=lr),Pe)switch(U){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bh:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",U);break}else switch(U){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zh:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",U);break}P=null,A=null,y=null,_=null,E.set(0,0,0),k=0,g=U,D=Pe}return}ie=ie||xt,ae=ae||Ft,We=We||Vt,(xt!==C||ie!==L)&&(i.blendEquationSeparate(bt[xt],bt[ie]),C=xt,L=ie),(Ft!==P||Vt!==A||ae!==y||We!==_)&&(i.blendFuncSeparate(Yt[Ft],Yt[Vt],Yt[ae],Yt[We]),P=Ft,A=Vt,y=ae,_=We),(Nt.equals(E)===!1||Ze!==k)&&(i.blendColor(Nt.r,Nt.g,Nt.b,Ze),E.copy(Nt),k=Ze),g=U,D=!1}function ve(U,xt){U.side===ni?Be(i.CULL_FACE):ee(i.CULL_FACE);let Ft=U.side===ai;xt&&(Ft=!Ft),jt(Ft),U.blending===Qr&&U.transparent===!1?Ht(or):Ht(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Vt=U.stencilWrite;o.setTest(Vt),Vt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),rn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(U){W!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),W=U)}function He(U){U!==Md?(ee(i.CULL_FACE),U!==J&&(U===Oh?i.cullFace(i.BACK):U===Sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),J=U}function Ie(U){U!==G&&(ot&&i.lineWidth(U),G=U)}function rn(U,xt,Ft){U?(ee(i.POLYGON_OFFSET_FILL),(j!==xt||ct!==Ft)&&(j=xt,ct=Ft,a.getReversed()&&(xt=-xt,Ft=-Ft),i.polygonOffset(xt,Ft))):Be(i.POLYGON_OFFSET_FILL)}function an(U){U?ee(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function gn(U){U===void 0&&(U=i.TEXTURE0+yt-1),ht!==U&&(i.activeTexture(U),ht=U)}function z(U,xt,Ft){Ft===void 0&&(ht===null?Ft=i.TEXTURE0+yt-1:Ft=ht);let Vt=Jt[Ft];Vt===void 0&&(Vt={type:void 0,texture:void 0},Jt[Ft]=Vt),(Vt.type!==U||Vt.texture!==xt)&&(ht!==Ft&&(i.activeTexture(Ft),ht=Ft),i.bindTexture(U,xt||Se[U]),Vt.type=U,Vt.texture=xt)}function On(){let U=Jt[ht];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ue(){try{i.compressedTexImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function un(){try{i.compressedTexImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function $t(){try{i.texSubImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function xn(){try{i.texSubImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function we(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function I(){try{i.texStorage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function M(){try{i.texStorage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function K(){try{i.texImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function Dt(){try{i.texImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function wt(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function Rt(U,xt){u[U]!==xt&&(i.pixelStorei(U,xt),u[U]=xt)}function Kt(U){mt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),mt.copy(U))}function vt(U){Xt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Xt.copy(U))}function gt(U,xt){let Ft=c.get(xt);Ft===void 0&&(Ft=new WeakMap,c.set(xt,Ft));let Vt=Ft.get(U);Vt===void 0&&(Vt=i.getUniformBlockIndex(xt,U.name),i.uniformBlockBinding(xt,Vt,Vt),Ft.set(U,Vt))}function Gt(U,xt,Ft){let ie=c.get(xt).get(U);l[ie]!==Ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,Ft),l[ie]=Ft)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ht=null,Jt={},d={},l={},f=new WeakMap,x=[],b=null,m=!1,g=null,C=null,P=null,A=null,L=null,y=null,_=null,E=new nn(0,0,0),k=0,D=!1,W=null,J=null,G=null,j=null,ct=null,mt.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:Be,bindFramebuffer:Sn,getBoundFramebuffer:Ae,drawBuffers:Qe,useProgram:ln,setBlending:Ht,setMaterial:ve,setFlipSided:jt,setCullFace:He,setLineWidth:Ie,setPolygonOffset:rn,setScissorTest:an,activeTexture:gn,bindTexture:z,unbindTexture:On,compressedTexImage2D:Ue,compressedTexImage3D:un,texImage2D:K,texImage3D:Dt,pixelStorei:Rt,getParameter:wt,updateUBOMapping:gt,uniformBlockBinding:Gt,texStorage2D:I,texStorage3D:M,texSubImage2D:$t,texSubImage3D:xn,compressedTexSubImage2D:we,compressedTexSubImage3D:Ce,scissor:Kt,viewport:vt,reset:Ee}}function qx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,b=new FinalizationRegistry(I=>x.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,M){return m?new OffscreenCanvas(I,M):Ia("canvas")}function C(I,M,K){let Dt=1,wt=Ce(I);if((wt.width>K||wt.height>K)&&(Dt=K/Math.max(wt.width,wt.height)),Dt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Rt=Math.floor(Dt*wt.width),Kt=Math.floor(Dt*wt.height);d===void 0&&(d=g(Rt,Kt));let vt=M?g(Rt,Kt):d;return vt.width=Rt,vt.height=Kt,vt.getContext("2d").drawImage(I,0,0,Rt,Kt),Ye("WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+Rt+"x"+Kt+")."),vt}else return"data"in I&&Ye("WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),I;return I}function P(I){return I.type===Di&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function A(I){i.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,M,K,Dt,wt,Rt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Kt;Dt&&(Kt=t.get("EXT_texture_norm16"),Kt||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let vt=M;if(M===i.RED&&(K===i.FLOAT&&(vt=i.R32F),K===i.HALF_FLOAT&&(vt=i.R16F),K===i.UNSIGNED_BYTE&&(vt=i.R8),K===i.UNSIGNED_SHORT&&Kt&&(vt=Kt.R16_EXT),K===i.SHORT&&Kt&&(vt=Kt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(vt=i.R8UI),K===i.UNSIGNED_SHORT&&(vt=i.R16UI),K===i.UNSIGNED_INT&&(vt=i.R32UI),K===i.BYTE&&(vt=i.R8I),K===i.SHORT&&(vt=i.R16I),K===i.INT&&(vt=i.R32I)),M===i.RG&&(K===i.FLOAT&&(vt=i.RG32F),K===i.HALF_FLOAT&&(vt=i.RG16F),K===i.UNSIGNED_BYTE&&(vt=i.RG8),K===i.UNSIGNED_SHORT&&Kt&&(vt=Kt.RG16_EXT),K===i.SHORT&&Kt&&(vt=Kt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(vt=i.RG8UI),K===i.UNSIGNED_SHORT&&(vt=i.RG16UI),K===i.UNSIGNED_INT&&(vt=i.RG32UI),K===i.BYTE&&(vt=i.RG8I),K===i.SHORT&&(vt=i.RG16I),K===i.INT&&(vt=i.RG32I)),M===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),K===i.UNSIGNED_INT&&(vt=i.RGB32UI),K===i.BYTE&&(vt=i.RGB8I),K===i.SHORT&&(vt=i.RGB16I),K===i.INT&&(vt=i.RGB32I)),M===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),K===i.UNSIGNED_INT&&(vt=i.RGBA32UI),K===i.BYTE&&(vt=i.RGBA8I),K===i.SHORT&&(vt=i.RGBA16I),K===i.INT&&(vt=i.RGBA32I)),M===i.RGB&&(K===i.UNSIGNED_SHORT&&Kt&&(vt=Kt.RGB16_EXT),K===i.SHORT&&Kt&&(vt=Kt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(vt=i.R11F_G11F_B10F)),M===i.RGBA){let gt=Rt?Ca:mn.getTransfer(wt);K===i.FLOAT&&(vt=i.RGBA32F),K===i.HALF_FLOAT&&(vt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(vt=gt===Mn?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Kt&&(vt=Kt.RGBA16_EXT),K===i.SHORT&&Kt&&(vt=Kt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function _(I,M){let K;return I?M===null||M===Ji||M===hr?K=i.DEPTH24_STENCIL8:M===Di?K=i.DEPTH32F_STENCIL8:M===jr&&(K=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ji||M===hr?K=i.DEPTH_COMPONENT24:M===Di?K=i.DEPTH_COMPONENT32F:M===jr&&(K=i.DEPTH_COMPONENT16),K}function E(I,M){return P(I)===!0||I.isFramebufferTexture&&I.minFilter!==Wn&&I.minFilter!==ri?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function k(I){let M=new WeakRef(I);n.get(I).__ref=M,x.add(M),b.register(I,M,M)}function D(I){let M=n.get(I).__ref;M!==void 0&&(x.delete(M),b.unregister(M))}function W(I){G(I.target)}function J(I){j(I.target)}function G(I){I.removeEventListener("dispose",W),D(I),yt(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function j(I){I.removeEventListener("dispose",J),D(I),Et(I)}function ct(){for(let I of x){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?j(M):G(M))}x.clear(),u.clear()}function yt(I){let M=n.get(I);if(M.__webglInit===void 0)return;let K=I.source,Dt=f.get(K);if(Dt){let wt=Dt[M.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&ot(I),Object.keys(Dt).length===0&&f.delete(K)}n.remove(I)}function ot(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let K=I.source,Dt=f.get(K);delete Dt[M.__cacheKey],a.memory.textures--}function Et(I){let M=n.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let K=I.depthTexture;if(K&&K.renderTarget===I&&G(K),I.isWebGLCubeRenderTarget)for(let wt=0;wt<6;wt++){if(Array.isArray(M.__webglFramebuffer[wt]))for(let Rt=0;Rt<M.__webglFramebuffer[wt].length;Rt++)i.deleteFramebuffer(M.__webglFramebuffer[wt][Rt]);else i.deleteFramebuffer(M.__webglFramebuffer[wt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[wt])}else{if(Array.isArray(M.__webglFramebuffer))for(let wt=0;wt<M.__webglFramebuffer.length;wt++)i.deleteFramebuffer(M.__webglFramebuffer[wt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let wt=0;wt<M.__webglColorRenderbuffer.length;wt++)M.__webglColorRenderbuffer[wt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[wt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Dt=I.textures;for(let wt=0,Rt=Dt.length;wt<Rt;wt++){let Kt=n.get(Dt[wt]);Kt.__webglTexture&&(i.deleteTexture(Kt.__webglTexture),a.memory.textures--),n.remove(Dt[wt])}n.remove(I)}let dt=0;function ht(){dt=0}function Jt(){return dt}function re(I){dt=I}function ze(){let I=dt;return I>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),dt+=1,I}function mt(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function Xt(I,M){let K=n.get(I);if(I.isVideoTexture&&xn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let Dt=I.image;if(Dt===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(Dt.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(K,I,M);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+M)}function ge(I,M){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){Ht(K,I,M);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+M)}function Se(I,M){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){Ht(K,I,M);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+M)}function ee(I,M){let K=n.get(I);if(I.version>0&&K.__version!==I.version){ve(K,I,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+M)}let Be={[Or]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Ml]:i.MIRRORED_REPEAT},Sn={[Wn]:i.NEAREST,[Kl]:i.NEAREST_MIPMAP_NEAREST,[Jh]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[Wd]:i.LINEAR_MIPMAP_NEAREST,[cr]:i.LINEAR_MIPMAP_LINEAR},Ae={[Zd]:i.NEVER,[ru]:i.ALWAYS,[$d]:i.LESS,[iu]:i.LEQUAL,[Jd]:i.EQUAL,[su]:i.GEQUAL,[Kd]:i.GREATER,[Qd]:i.NOTEQUAL};function Qe(I,M){let K=M.magFilter,Dt=M.minFilter;if(M.type===Di&&M.format!==rs&&M.format!==ds&&t.has("OES_texture_float_linear")===!1&&((K!==Wn||Dt!==Wn&&Dt!==Kl)&&ss("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Wn,Dt=Dt!==Wn&&Dt!==ri&&M.mipmaps.length>0?Kl:Wn),i.texParameteri(I,i.TEXTURE_WRAP_S,Be[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Be[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Be[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Sn[K]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Sn[Dt]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ae[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Wn||M.minFilter!==Jh&&M.minFilter!==cr||M.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let wt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,wt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ln(I,M){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",W),k(M));let Dt=M.source,wt=f.get(Dt);wt===void 0&&(wt={},f.set(Dt,wt));let Rt=mt(M);if(Rt!==I.__cacheKey){wt[Rt]===void 0&&(wt[Rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),wt[Rt].usedTimes++;let Kt=wt[I.__cacheKey];Kt!==void 0&&(wt[I.__cacheKey].usedTimes--,Kt.usedTimes===0&&ot(M)),I.__cacheKey=Rt,I.__webglTexture=wt[Rt].texture}return K}function bt(I,M,K){return Math.floor(Math.floor(I/K)/M)}function Yt(I,M,K,Dt){let Rt=I.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,K,Dt,M.data);else{Rt.sort((Ee,U)=>Ee.start-U.start);let Kt=0;for(let Ee=1;Ee<Rt.length;Ee++){let U=Rt[Kt],xt=Rt[Ee],Ft=U.start+U.count,Vt=bt(xt.start,M.width,4),ie=bt(U.start,M.width,4);xt.start<=Ft+1&&Vt===ie&&bt(xt.start+xt.count-1,M.width,4)===Vt?U.count=Math.max(U.count,xt.start+xt.count-U.start):(++Kt,Rt[Kt]=xt)}Rt.length=Kt+1;let vt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ee=0,U=Rt.length;Ee<U;Ee++){let xt=Rt[Ee],Ft=Math.floor(xt.start/4),Vt=Math.ceil(xt.count/4),ie=Ft%M.width,ae=Math.floor(Ft/M.width),We=Vt,Nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),e.pixelStorei(i.UNPACK_SKIP_ROWS,ae),e.texSubImage2D(i.TEXTURE_2D,0,ie,ae,We,Nt,K,Dt,M.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,vt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt)}}function Ht(I,M,K){let Dt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Dt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Dt=i.TEXTURE_3D);let wt=ln(I,M),Rt=M.source;e.bindTexture(Dt,I.__webglTexture,i.TEXTURE0+K);let Kt=n.get(Rt);if(Rt.version!==Kt.__version||wt===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Nt=mn.getPrimaries(mn.workingColorSpace),Ze=M.colorSpace===Es?null:mn.getPrimaries(M.colorSpace),Pe=M.colorSpace===Es||Nt===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let gt=C(M.image,!1,s.maxTextureSize);gt=we(M,gt);let Gt=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),U=y(M.internalFormat,Gt,Ee,M.normalized,M.colorSpace,M.isVideoTexture);Qe(Dt,M);let xt,Ft=M.mipmaps,Vt=M.isVideoTexture!==!0,ie=Kt.__version===void 0||wt===!0,ae=Rt.dataReady,We=E(M,gt);if(M.isDepthTexture)U=_(M.format===ds,M.type),ie&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,U,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,U,gt.width,gt.height,0,Gt,Ee,null));else if(M.isDataTexture)if(Ft.length>0){Vt&&ie&&e.texStorage2D(i.TEXTURE_2D,We,U,Ft[0].width,Ft[0].height);for(let Nt=0,Ze=Ft.length;Nt<Ze;Nt++)xt=Ft[Nt],Vt?ae&&e.texSubImage2D(i.TEXTURE_2D,Nt,0,0,xt.width,xt.height,Gt,Ee,xt.data):e.texImage2D(i.TEXTURE_2D,Nt,U,xt.width,xt.height,0,Gt,Ee,xt.data);M.generateMipmaps=!1}else Vt?(ie&&e.texStorage2D(i.TEXTURE_2D,We,U,gt.width,gt.height),ae&&Yt(M,gt,Gt,Ee)):e.texImage2D(i.TEXTURE_2D,0,U,gt.width,gt.height,0,Gt,Ee,gt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Vt&&ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,We,U,Ft[0].width,Ft[0].height,gt.depth);for(let Nt=0,Ze=Ft.length;Nt<Ze;Nt++)if(xt=Ft[Nt],M.format!==Qi)if(Gt!==null)if(Vt){if(ae)if(M.layerUpdates.size>0){let Pe=du(xt.width,xt.height,M.format,M.type);for(let oe of M.layerUpdates){let en=xt.data.subarray(oe*Pe/xt.data.BYTES_PER_ELEMENT,(oe+1)*Pe/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Nt,0,0,oe,xt.width,xt.height,1,Gt,en)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Nt,0,0,0,xt.width,xt.height,gt.depth,Gt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Nt,U,xt.width,xt.height,gt.depth,0,xt.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?ae&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Nt,0,0,0,xt.width,xt.height,gt.depth,Gt,Ee,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Nt,U,xt.width,xt.height,gt.depth,0,Gt,Ee,xt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Vt&&ie&&e.texStorage2D(i.TEXTURE_2D,We,U,Ft[0].width,Ft[0].height);for(let Nt=0,Ze=Ft.length;Nt<Ze;Nt++)xt=Ft[Nt],M.format!==Qi?Gt!==null?Vt?ae&&e.compressedTexSubImage2D(i.TEXTURE_2D,Nt,0,0,xt.width,xt.height,Gt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,Nt,U,xt.width,xt.height,0,xt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?ae&&e.texSubImage2D(i.TEXTURE_2D,Nt,0,0,xt.width,xt.height,Gt,Ee,xt.data):e.texImage2D(i.TEXTURE_2D,Nt,U,xt.width,xt.height,0,Gt,Ee,xt.data)}else if(M.isDataArrayTexture)if(Vt){if(ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,We,U,gt.width,gt.height,gt.depth),ae)if(M.layerUpdates.size>0){let Nt=du(gt.width,gt.height,M.format,M.type);for(let Ze of M.layerUpdates){let Pe=gt.data.subarray(Ze*Nt/gt.data.BYTES_PER_ELEMENT,(Ze+1)*Nt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,gt.width,gt.height,1,Gt,Ee,Pe)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Gt,Ee,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,gt.width,gt.height,gt.depth,0,Gt,Ee,gt.data);else if(M.isData3DTexture)Vt?(ie&&e.texStorage3D(i.TEXTURE_3D,We,U,gt.width,gt.height,gt.depth),ae&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Gt,Ee,gt.data)):e.texImage3D(i.TEXTURE_3D,0,U,gt.width,gt.height,gt.depth,0,Gt,Ee,gt.data);else if(M.isFramebufferTexture){if(ie)if(Vt)e.texStorage2D(i.TEXTURE_2D,We,U,gt.width,gt.height);else{let Nt=gt.width,Ze=gt.height;for(let Pe=0;Pe<We;Pe++)e.texImage2D(i.TEXTURE_2D,Pe,U,Nt,Ze,0,Gt,Ee,null),Nt>>=1,Ze>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Nt=i.canvas;if(Nt.getAttribute("content")!=="drawable"&&Nt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Nt){Nt.appendChild(gt),u.add(M),Nt.onpaint=en=>{let Cn=en.changedElements;for(let Ti of u)Cn.includes(Ti.image)&&(Ti.needsUpdate=!0)},Nt.requestPaint();return}let Ze;try{Ze=Nt.getElementImageDefaultSize(gt)}catch(en){if(en.name!=="InvalidStateError")throw en;Nt.requestPaint();return}let Pe=Math.ceil(Ze.width),oe=Math.ceil(Ze.height);if(Pe===0||oe===0)return;(ie||I.__width!==Pe||I.__height!==oe)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,oe,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Pe,I.__height=oe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:Pe,height:oe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Vt&&ie){let Nt=Ce(Ft[0]);e.texStorage2D(i.TEXTURE_2D,We,U,Nt.width,Nt.height)}for(let Nt=0,Ze=Ft.length;Nt<Ze;Nt++)xt=Ft[Nt],Vt?ae&&e.texSubImage2D(i.TEXTURE_2D,Nt,0,0,Gt,Ee,xt):e.texImage2D(i.TEXTURE_2D,Nt,U,Gt,Ee,xt);M.generateMipmaps=!1}else if(Vt){if(ie){let Nt=Ce(gt);e.texStorage2D(i.TEXTURE_2D,We,U,Nt.width,Nt.height)}ae&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,Ee,gt)}else e.texImage2D(i.TEXTURE_2D,0,U,Gt,Ee,gt);P(M)&&M.mipmapsAutoUpdate===!0&&A(Dt),Kt.__version=Rt.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ve(I,M,K){if(M.image.length!==6)return;let Dt=ln(I,M),wt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+K);let Rt=n.get(wt);if(wt.version!==Rt.__version||Dt===!0){e.activeTexture(i.TEXTURE0+K);let Kt=mn.getPrimaries(mn.workingColorSpace),vt=M.colorSpace===Es?null:mn.getPrimaries(M.colorSpace),gt=M.colorSpace===Es||Kt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Gt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ee=M.image[0]&&M.image[0].isDataTexture,U=[];for(let oe=0;oe<6;oe++)!Gt&&!Ee?U[oe]=C(M.image[oe],!0,s.maxCubemapSize):U[oe]=Ee?M.image[oe].image:M.image[oe],U[oe]=we(M,U[oe]);let xt=U[0],Ft=r.convert(M.format,M.colorSpace),Vt=r.convert(M.type),ie=y(M.internalFormat,Ft,Vt,M.normalized,M.colorSpace),ae=M.isVideoTexture!==!0,We=Rt.__version===void 0||Dt===!0,Nt=wt.dataReady,Ze=E(M,xt);Qe(i.TEXTURE_CUBE_MAP,M);let Pe;if(M.isDepthTexture){if(ie=_(M.format===ds,M.type),We)if(ae)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ie,xt.width,xt.height);else for(let oe=0;oe<6;oe++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ie,xt.width,xt.height,0,Ft,Vt,null)}else if(Gt){ae&&We&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ie,xt.width,xt.height);for(let oe=0;oe<6;oe++){Pe=U[oe].mipmaps;for(let en=0;en<Pe.length;en++){let Cn=Pe[en];M.format!==Qi?Ft!==null?ae?Nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,en,0,0,Cn.width,Cn.height,Ft,Cn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,en,ie,Cn.width,Cn.height,0,Cn.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,en,0,0,Cn.width,Cn.height,Ft,Vt,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,en,ie,Cn.width,Cn.height,0,Ft,Vt,Cn.data)}}}else{if(Pe=M.mipmaps,ae&&We){Pe.length>0&&Ze++;let oe=Ce(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ie,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(Ee){ae?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,U[oe].width,U[oe].height,Ft,Vt,U[oe].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ie,U[oe].width,U[oe].height,0,Ft,Vt,U[oe].data);for(let en=0;en<Pe.length;en++){let Ti=Pe[en].image[oe].image;ae?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,en+1,0,0,Ti.width,Ti.height,Ft,Vt,Ti.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,en+1,ie,Ti.width,Ti.height,0,Ft,Vt,Ti.data)}}else{ae?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ft,Vt,U[oe]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ie,Ft,Vt,U[oe]);for(let en=0;en<Pe.length;en++){let Cn=Pe[en];ae?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,en+1,0,0,Ft,Vt,Cn.image[oe]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,en+1,ie,Ft,Vt,Cn.image[oe])}}}P(M)&&M.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Rt.__version=wt.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function jt(I,M,K,Dt,wt,Rt){let Kt=r.convert(K.format,K.colorSpace),vt=r.convert(K.type),gt=y(K.internalFormat,Kt,vt,K.normalized,K.colorSpace),Gt=n.get(M),Ee=n.get(K);if(Ee.__renderTarget=M,!Gt.__hasExternalTextures){let U=Math.max(1,M.width>>Rt),xt=Math.max(1,M.height>>Rt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,Rt,gt,U,xt,M.depth,0,Kt,vt,null):e.texImage2D(wt,Rt,gt,U,xt,0,Kt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),$t(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,wt,Ee.__webglTexture,0,un(M)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Dt,wt,Ee.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(I,M,K){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let Dt=M.depthTexture,wt=Dt&&Dt.isDepthTexture?Dt.type:null,Rt=_(M.stencilBuffer,wt),Kt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$t(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,un(M),Rt,M.width,M.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,un(M),Rt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Kt,i.RENDERBUFFER,I)}else{let Dt=M.textures;for(let wt=0;wt<Dt.length;wt++){let Rt=Dt[wt],Kt=r.convert(Rt.format,Rt.colorSpace),vt=r.convert(Rt.type),gt=y(Rt.internalFormat,Kt,vt,Rt.normalized,Rt.colorSpace);$t(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,un(M),gt,M.width,M.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,un(M),gt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,gt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(I,M,K){let Dt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let wt=n.get(M.depthTexture);wt.__renderTarget=M;let Rt=Dt?M.depthTexture.image[0]:M.depthTexture.image;(!wt.__webglTexture||Rt.width!==M.width||Rt.height!==M.height)&&(Rt.width=M.width,Rt.height=M.height,M.depthTexture.needsUpdate=!0),Dt?ee(M.depthTexture,0):Xt(M.depthTexture,0);let Kt=wt.__webglTexture,vt=un(M),gt=Dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Gt=M.depthTexture.format===ds?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===rs)$t(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,gt,Kt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,Gt,gt,Kt,0);else if(M.depthTexture.format===ds)$t(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,gt,Kt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,Gt,gt,Kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rn(I){let M=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let Dt=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Dt){let wt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Dt.removeEventListener("dispose",wt)};Dt.addEventListener("dispose",wt),M.__depthDisposeCallback=wt}M.__boundDepthTexture=Dt}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(K)for(let Dt=0;Dt<6;Dt++)Ie(M.__webglFramebuffer[Dt],I,Dt);else I.texture.mipmaps.length>0?Ie(M.__webglFramebuffer[0],I,0):Ie(M.__webglFramebuffer,I,0);else if(K){M.__webglDepthbuffer=[];for(let Dt=0;Dt<6;Dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Dt]),M.__webglDepthbuffer[Dt]===void 0)M.__webglDepthbuffer[Dt]=i.createRenderbuffer(),He(M.__webglDepthbuffer[Dt],I,!1);else{let wt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=M.__webglDepthbuffer[Dt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Rt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),He(M.__webglDepthbuffer,I,!1);else{let wt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function an(I,M,K){let Dt=n.get(I);M!==void 0&&jt(Dt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&rn(I)}function gn(I){let M=I.texture,K=n.get(I),Dt=n.get(M);I.addEventListener("dispose",J),k(I);let wt=I.textures,Rt=I.isWebGLCubeRenderTarget===!0,Kt=wt.length>1;if(Kt||(Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture()),Dt.__version=M.version,a.memory.textures++),Rt){K.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(M.mipmaps.length>0){K.__webglFramebuffer[vt]=[];for(let gt=0;gt<M.mipmaps.length;gt++)K.__webglFramebuffer[vt][gt]=i.createFramebuffer()}else K.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){K.__webglFramebuffer=[];for(let vt=0;vt<M.mipmaps.length;vt++)K.__webglFramebuffer[vt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Kt)for(let vt=0,gt=wt.length;vt<gt;vt++){let Gt=n.get(wt[vt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&$t(I)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let vt=0;vt<wt.length;vt++){let gt=wt[vt];K.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[vt]);let Gt=r.convert(gt.format,gt.colorSpace),Ee=r.convert(gt.type),U=y(gt.internalFormat,Gt,Ee,gt.normalized,gt.colorSpace,I.isXRRenderTarget===!0),xt=un(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,U,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,K.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),He(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,Dt.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,M);for(let vt=0;vt<6;vt++)if(M.mipmaps.length>0)for(let gt=0;gt<M.mipmaps.length;gt++)jt(K.__webglFramebuffer[vt][gt],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,gt);else jt(K.__webglFramebuffer[vt],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);P(M)?A(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Kt){for(let vt=0,gt=wt.length;vt<gt;vt++){let Gt=wt[vt],Ee=n.get(Gt),U=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Ee.__webglTexture),Qe(U,Gt),jt(K.__webglFramebuffer,I,Gt,i.COLOR_ATTACHMENT0+vt,U,0),P(Gt)&&A(U)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Dt.__webglTexture),Qe(vt,M),M.mipmaps.length>0)for(let gt=0;gt<M.mipmaps.length;gt++)jt(K.__webglFramebuffer[gt],I,M,i.COLOR_ATTACHMENT0,vt,gt);else jt(K.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,vt,0);P(M)?A(vt):M.mipmaps.length>0&&i.texParameteri(vt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&rn(I)}function z(I){let M=I.textures;for(let K=0,Dt=M.length;K<Dt;K++){let wt=M[K];if(P(wt)&&wt.mipmapsAutoUpdate===!0){let Rt=L(I),Kt=n.get(wt).__webglTexture;e.bindTexture(Rt,Kt),A(Rt),e.unbindTexture()}}}let On=[];function Ue(I){if(I.samples>0){if($t(I)===!1){let M=I.textures,K=I.width,Dt=I.height,wt=i.COLOR_BUFFER_BIT,Rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Kt=n.get(I),vt=M.length>1;if(vt)for(let Gt=0;Gt<M.length;Gt++)e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Gt=0;Gt<M.length;Gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[Gt]);let Ee=n.get(M[Gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,K,Dt,0,0,K,Dt,wt,i.NEAREST),l===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+Gt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&On.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Gt=0;Gt<M.length;Gt++){e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[Gt]);let Ee=n.get(M[Gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,Ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function un(I){return Math.min(s.maxSamples,I.samples)}function $t(I){let M=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function xn(I){let M=a.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function we(I,M){let K=I.colorSpace,Dt=I.format,wt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==Ra&&K!==Es&&(mn.getTransfer(K)===Mn?(Dt!==Qi||wt!==bi)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",K)),M}function Ce(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=ht,this.getTextureUnits=Jt,this.setTextureUnits=re,this.setTexture2D=Xt,this.setTexture2DArray=ge,this.setTexture3D=Se,this.setTextureCube=ee,this.rebindTextures=an,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=rn,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=$t,this.dispose=ct}function Yx(i,t){function e(n,s=Es){let r,a=mn.getTransfer(s);if(n===bi)return i.UNSIGNED_BYTE;if(n===jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Ql)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===nu)return i.RGB;if(n===Qi)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===ds)return i.DEPTH_STENCIL;if(n===ec)return i.RED;if(n===nc)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===ic)return i.RG_INTEGER;if(n===sc)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(a===Mn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===ac||n===oc||n===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===hc||n===uc||n===dc||n===fc||n===fo||n===pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===hc)return a===Mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fo)return r.COMPRESSED_RG11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mc||n===gc||n===_c||n===xc||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Tc||n===Ac||n===Ec||n===Rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return a===Mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Ic||n===Pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return a===Mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Dc||n===po||n===Nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Gi({vertexShader:Zx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ln(new sr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends as{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,b=typeof XRWebGLBinding<"u",m=new Su,g={},C=e.getContextAttributes(),P=null,A=null,L=[],y=[],_=new kt,E=null,k=null,D=new gi;D.viewport=new wn;let W=new gi;W.viewport=new wn;let J=[D,W],G=new $l,j=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(mt){let Xt=L[mt];return Xt===void 0&&(Xt=new Vr,L[mt]=Xt),Xt.getTargetRaySpace()},this.getControllerGrip=function(mt){let Xt=L[mt];return Xt===void 0&&(Xt=new Vr,L[mt]=Xt),Xt.getGripSpace()},this.getHand=function(mt){let Xt=L[mt];return Xt===void 0&&(Xt=new Vr,L[mt]=Xt),Xt.getHandSpace()};function yt(mt){let Xt=y.indexOf(mt.inputSource);if(Xt===-1)return;let ge=L[Xt];ge!==void 0&&(ge.update(mt.inputSource,mt.frame,c||a),ge.dispatchEvent({type:mt.type,data:mt.inputSource}))}function ot(){s.removeEventListener("select",yt),s.removeEventListener("selectstart",yt),s.removeEventListener("selectend",yt),s.removeEventListener("squeeze",yt),s.removeEventListener("squeezestart",yt),s.removeEventListener("squeezeend",yt),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",Et);for(let mt=0;mt<L.length;mt++){let Xt=y[mt];Xt!==null&&(y[mt]=null,L[mt].disconnect(Xt))}j=null,ct=null,m.reset();for(let mt in g)delete g[mt];if(t.setRenderTarget(P),f=null,d=null,u=null,s=null,A=null,ze.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),k!==null){let mt=k.camera;mt.fov=k.fov,mt.zoom=k.zoom,mt.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(mt){r=mt,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(mt){o=mt,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(mt){c=mt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(mt){if(s=mt,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",yt),s.addEventListener("selectstart",yt),s.addEventListener("selectend",yt),s.addEventListener("squeeze",yt),s.addEventListener("squeezestart",yt),s.addEventListener("squeezeend",yt),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",Et),C.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Se=null,ee=null;C.depth&&(ee=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ge=C.stencil?ds:rs,Se=C.stencil?hr:Ji);let Be={colorFormat:e.RGBA8,depthFormat:ee,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Be),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new Ci(d.textureWidth,d.textureHeight,{format:Qi,type:bi,depthTexture:new Ts(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ge),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new Ci(f.framebufferWidth,f.framebufferHeight,{format:Qi,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Et(mt){for(let Xt=0;Xt<mt.removed.length;Xt++){let ge=mt.removed[Xt],Se=y.indexOf(ge);Se>=0&&(y[Se]=null,L[Se].disconnect(ge))}for(let Xt=0;Xt<mt.added.length;Xt++){let ge=mt.added[Xt],Se=y.indexOf(ge);if(Se===-1){for(let Be=0;Be<L.length;Be++)if(Be>=y.length){y.push(ge),Se=Be;break}else if(y[Be]===null){y[Be]=ge,Se=Be;break}if(Se===-1)break}let ee=L[Se];ee&&ee.connect(ge)}}function dt(mt,Xt){Xt===null?mt.matrixWorld.copy(mt.matrix):mt.matrixWorld.multiplyMatrices(Xt.matrixWorld,mt.matrix),mt.matrixWorldInverse.copy(mt.matrixWorld).invert()}this.updateCamera=function(mt){if(s===null)return;let Xt=mt.near,ge=mt.far;m.texture!==null&&(m.depthNear>0&&(Xt=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),G.near=W.near=D.near=Xt,G.far=W.far=D.far=ge,(j!==G.near||ct!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),j=G.near,ct=G.far),G.layers.mask=mt.layers.mask|6,D.layers.mask=G.layers.mask&-5,W.layers.mask=G.layers.mask&-3;let Se=mt.parent,ee=G.cameras;dt(G,Se);for(let Be=0;Be<ee.length;Be++)dt(ee[Be],Se);G.projectionMatrix.copy(D.projectionMatrix),G.projectionMatrixInverse.copy(D.projectionMatrixInverse),k===null&&mt.isPerspectiveCamera&&(k={camera:mt,fov:mt.fov,zoom:mt.zoom}),ht(mt,G,Se)};function ht(mt,Xt,ge){ge===null?mt.matrix.copy(Xt.matrixWorld):(mt.matrix.copy(ge.matrixWorld),mt.matrix.invert(),mt.matrix.multiply(Xt.matrixWorld)),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.updateMatrixWorld(!0),mt.projectionMatrix.copy(Xt.projectionMatrix),mt.projectionMatrixInverse.copy(Xt.projectionMatrixInverse),mt.isPerspectiveCamera&&(mt.fov=bl*2*Math.atan(1/mt.projectionMatrix.elements[5]),mt.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(mt){l=mt,d!==null&&(d.fixedFoveation=mt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=mt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(mt){return g[mt]};let Jt=null;function re(mt,Xt){if(h=Xt.getViewerPose(c||a),x=Xt,h!==null){let ge=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let Se=!1;ge.length!==G.cameras.length&&(G.cameras.length=0,Se=!0);for(let Ae=0;Ae<ge.length;Ae++){let Qe=ge[Ae],ln=null;if(f!==null)ln=f.getViewport(Qe);else{let Yt=u.getViewSubImage(d,Qe);ln=Yt.viewport,Ae===0&&(t.setRenderTargetTextures(A,Yt.colorTexture,Yt.depthStencilTexture),t.setRenderTarget(A))}let bt=J[Ae];bt===void 0&&(bt=new gi,bt.layers.enable(Ae),bt.viewport=new wn,J[Ae]=bt),bt.matrix.fromArray(Qe.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Qe.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(ln.x,ln.y,ln.width,ln.height),Ae===0&&(G.matrix.copy(bt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Se===!0&&G.cameras.push(bt)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Ae=u.getDepthInformation(ge[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,s.renderState)}if(ee&&ee.includes("camera-access")&&b){t.state.unbindTexture(),u=n.getBinding();for(let Ae=0;Ae<ge.length;Ae++){let Qe=ge[Ae].camera;if(Qe){let ln=g[Qe];ln||(ln=new Va,g[Qe]=ln);let bt=u.getCameraImage(Qe);ln.sourceTexture=bt}}}}for(let ge=0;ge<L.length;ge++){let Se=y[ge],ee=L[ge];Se!==null&&ee!==void 0&&ee.update(Se,Xt,c||a)}Jt&&Jt(mt,Xt),Xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Xt}),x=null}let ze=new Ff;ze.setAnimationLoop(re),this.setAnimationLoop=function(mt){Jt=mt},this.dispose=function(){}}},Jx=new dn,qf=new Je;qf.set(-1,0,0,0,1,0,0,0,1);function Kx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,cu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,C,P,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,A)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,C,P):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ai&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ai&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let C=t.get(g),P=C.envMap,A=C.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(A)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,C,P){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*C,m.scale.value=P*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,C){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ai&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let C=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},r={};function a(C,P){let A=P.program;n.uniformBlockBinding(C,A,s[C.id])}function o(C,P){let A=s[C.id];A===void 0&&(x(C),A=l(C),s[C.id]=A,C.addEventListener("dispose",m));let L=P.program;n.updateUBOMapping(C,L);let y=t.render.frame;r[C.id]!==y&&(c(C),r[C.id]=y)}function l(C){let P=i.createBuffer(),A=C.__size,L=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,A,L),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(C){let P=s[C.id],A=C.uniforms,L=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let y=0,_=A.length;y<_;y++){let E=A[y];if(Array.isArray(E))for(let k=0,D=E.length;k<D;k++)h(E[k],y,k,L);else h(E,y,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(C,P,A,L){if(d(C,P,A,L)===!0){let y=C.__offset,_=C.value;if(Array.isArray(_)){let E=0;for(let k=0;k<_.length;k++){let D=_[k],W=b(D,!0);u(D,C.__data,E),E+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,C.__data)}}function u(C,P,A){typeof C=="number"||typeof C=="boolean"?P[A]=C:C.isMatrix3?(P[A]=C.elements[0],P[A+1]=C.elements[1],P[A+2]=C.elements[2],P[A+3]=0,P[A+4]=C.elements[3],P[A+5]=C.elements[4],P[A+6]=C.elements[5],P[A+7]=0,P[A+8]=C.elements[6],P[A+9]=C.elements[7],P[A+10]=C.elements[8],P[A+11]=0):ArrayBuffer.isView(C)?P.set(C.subarray(0,P.length-A),A):C.toArray(P,A)}function d(C,P,A,L){let y=C.value,_=P+"_"+A;if(Array.isArray(y)){L[_]===void 0&&(L[_]=[]);let E=L[_],k=!1;for(let D=0;D<y.length;D++)f(y[D],E,D)===!0&&(k=!0);return k}return f(y,L,_)}function f(C,P,A){if(P[A]===void 0)return typeof C=="number"||typeof C=="boolean"?P[A]=C:ArrayBuffer.isView(C)?P[A]=C.slice():P[A]=C.clone(),!0;{let L=P[A];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return P[A]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(L.equals(C)===!1)return L.copy(C),!0}}return!1}function x(C){let P=C.uniforms,A=0,L=16;for(let _=0,E=P.length;_<E;_++){let k=Array.isArray(P[_])?P[_]:[P[_]];for(let D=0,W=k.length;D<W;D++){let J=k[D],G=Array.isArray(J.value)?J.value:[J.value],j=Array.isArray(P[_])||Array.isArray(J.value),ct=A;for(let ot=0,Et=G.length;ot<Et;ot++){let dt=G[ot],ht=b(dt,j),Jt=A%L,re=Jt%ht.boundary,ze=Jt+re;A+=re,ze!==0&&L-ze<ht.storage&&(A+=L-ze),ot===0&&(ct=A),A+=ht.storage}let yt=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new yt((A-ct)/Float32Array.BYTES_PER_ELEMENT),J.__offset=ct}}let y=A%L;return y>0&&(A+=L-y),C.__size=A,C.__cache={},this}function b(C,P){let A={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(A.boundary=4,A.storage=4):C.isVector2?(A.boundary=8,A.storage=8):C.isVector3||C.isColor?(A.boundary=16,A.storage=12):C.isVector4?(A.boundary=16,A.storage=16):C.isMatrix3?(A.boundary=16,A.storage=48):C.isMatrix4?(A.boundary=16,A.storage=64):C.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(A.boundary=16,A.storage=C.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",C),P===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(C){let P=C.target;P.removeEventListener("dispose",m),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function g(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:a,update:o,dispose:g}}var jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fs=null;function tv(){return fs===null&&(fs=new js(jx,16,16,Gs,Ki),fs.name="DFG_LUT",fs.minFilter=ri,fs.magFilter=ri,fs.wrapS=Si,fs.wrapT=Si,fs.generateMipmaps=!1,fs.needsUpdate=!0),fs}var Gc=class{constructor(t={}){let{canvas:e=jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bi}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=f,m=new Set([sc,ic,nc]),g=new Set([bi,Ji,jr,hr,jl,tc]),C=new Uint32Array(4),P=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,y=null,_=[],E=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,W=!1,J=null,G=null,j=null,ct=null;this._outputColorSpace=$n;let yt=0,ot=0,Et=null,dt=-1,ht=null,Jt=new wn,re=new wn,ze=null,mt=new nn(0),Xt=0,ge=e.width,Se=e.height,ee=1,Be=null,Sn=null,Ae=new wn(0,0,ge,Se),Qe=new wn(0,0,ge,Se),ln=!1,bt=new Ns,Yt=new Rl,Ht=!1,ve=!1,jt=new dn,He=new Z,Ie=new wn,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},an=!1;function gn(){return Et===null?ee:1}let z=n;function On(S,B){return e.getContext(S,B)}let Ue,un,$t,xn,we,Ce,I,M,K,Dt,wt,Rt,Kt,vt,gt,Gt,Ee,U,xt,Ft,Vt,ie,ae;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ze,!1),e.addEventListener("webglcontextrestored",Pe,!1),e.addEventListener("webglcontextcreationerror",oe,!1),z===null){let B="webgl2";if(z=On(B,S),z===null)throw On(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(S){throw e.removeEventListener("webglcontextlost",Ze,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",oe,!1),Xe("WebGLRenderer: "+S.message),S}function We(){Ue=new u_(z),Ue.init(),Vt=new Yx(z,Ue),un=new t_(z,Ue,t,Vt),$t=new Xx(z,Ue),un.reversedDepthBuffer&&d&&$t.buffers.depth.setReversed(!0),G=z.createFramebuffer(),j=z.createFramebuffer(),ct=z.createFramebuffer(),xn=new p_(z),we=new Px,Ce=new qx(z,Ue,$t,we,un,Vt,xn),I=new h_(D),M=new fm(z),ie=new Qg(z,M),K=new d_(z,M,xn,ie),Dt=new g_(z,K,M,ie,xn),U=new m_(z,un,Ce),gt=new e_(we),wt=new Ix(D,I,Ue,un,ie,gt),Rt=new Kx(D,we),Kt=new Dx,vt=new zx(Ue),Ee=new Kg(D,I,$t,Dt,x,l),Gt=new Wx(D,Dt,un),ae=new Qx(z,xn,un,$t),xt=new jg(z,Ue,xn),Ft=new f_(z,Ue,xn),xn.programs=wt.programs,D.capabilities=un,D.extensions=Ue,D.properties=we,D.renderLists=Kt,D.shadowMap=Gt,D.state=$t,D.info=xn}b!==bi&&(k=new x_(b,e.width,e.height,o,s,r));let Nt=new bu(D,z);this.xr=Nt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=Ue.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ue.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(S){S===void 0||S===ee||(ee=S,this.setSize(ge,Se,!1))},this.getSize=function(S){return S.set(ge,Se)},this.setSize=function(S,B,ft=!0){if(Nt.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=S,Se=B,e.width=Math.floor(S*ee),e.height=Math.floor(B*ee),ft===!0&&(e.style.width=S+"px",e.style.height=B+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(ge*ee,Se*ee).floor()},this.setDrawingBufferSize=function(S,B,ft){ge=S,Se=B,ee=ft,e.width=Math.floor(S*ft),e.height=Math.floor(B*ft),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,S,B)},this.setEffects=function(S){if(b===bi){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let B=0;B<S.length;B++)if(S[B].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Jt)},this.getViewport=function(S){return S.copy(Ae)},this.setViewport=function(S,B,ft,tt){S.isVector4?Ae.set(S.x,S.y,S.z,S.w):Ae.set(S,B,ft,tt),$t.viewport(Jt.copy(Ae).multiplyScalar(gn()).round())},this.getScissor=function(S){return S.copy(Qe)},this.setScissor=function(S,B,ft,tt){S.isVector4?Qe.set(S.x,S.y,S.z,S.w):Qe.set(S,B,ft,tt),$t.scissor(re.copy(Qe).multiplyScalar(gn()).round())},this.getScissorTest=function(){return ln},this.setScissorTest=function(S){$t.setScissorTest(ln=S)},this.setOpaqueSort=function(S){Be=S},this.setTransparentSort=function(S){Sn=S},this.getClearColor=function(S){return S.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,ft=!0){let tt=0;if(S){let lt=!1;if(Et!==null){let te=Et.texture.format;lt=m.has(te)}if(lt){let te=Et.texture.type,Wt=g.has(te),Lt=Ee.getClearColor(),Ut=Ee.getClearAlpha(),_e=Lt.r,ke=Lt.g,$e=Lt.b;Wt?(C[0]=_e,C[1]=ke,C[2]=$e,C[3]=Ut,z.clearBufferuiv(z.COLOR,0,C)):(P[0]=_e,P[1]=ke,P[2]=$e,P[3]=Ut,z.clearBufferiv(z.COLOR,0,P))}else tt|=z.COLOR_BUFFER_BIT}B&&(tt|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(tt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&z.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),J=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Ze,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",oe,!1),k!==null&&k.dispose(),Ee.dispose(),Kt.dispose(),vt.dispose(),Ce.dispose(),we.dispose(),I.dispose(),Dt.dispose(),K.dispose(),ie.dispose(),ae.dispose(),wt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",vo),Nt.removeEventListener("sessionend",la),Vi.stop()};function Ze(S){S.preventDefault(),Pa("WebGLRenderer: Context Lost."),W=!0}function Pe(){Pa("WebGLRenderer: Context Restored."),W=!1;let S=xn.autoReset,B=Gt.enabled,ft=Gt.autoUpdate,tt=Gt.needsUpdate,lt=Gt.type;We(),xn.autoReset=S,Gt.enabled=B,Gt.autoUpdate=ft,Gt.needsUpdate=tt,Gt.type=lt}function oe(S){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function en(S){let B=S.target;B.removeEventListener("dispose",en),Cn(B)}function Cn(S){Ti(S),we.remove(S)}function Ti(S){let B=we.get(S).programs;B!==void 0&&(B.forEach(function(ft){wt.releaseProgram(ft)}),(S.isShaderMaterial||S.isNodeMaterial)&&wt.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,ft,tt,lt,te){B===null&&(B=rn);let Wt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Lt=wo(S,B,ft,tt,lt);$t.setMaterial(tt,Wt);let Ut=ft.index,_e=1;if(tt.wireframe===!0){if(Ut=K.getWireframeAttribute(ft),Ut===void 0)return;_e=2}let ke=ft.drawRange,$e=ft.attributes.position,qt=ke.start*_e,on=(ke.start+ke.count)*_e;te!==null&&(qt=Math.max(qt,te.start*_e),on=Math.min(on,(te.start+te.count)*_e)),Ut!==null?(qt=Math.max(qt,0),on=Math.min(on,Ut.count)):$e!=null&&(qt=Math.max(qt,0),on=Math.min(on,$e.count));let Bn=on-qt;if(Bn<0||Bn===1/0)return;ie.setup(lt,tt,Lt,ft,Ut);let rt,je=xt;if(Ut!==null&&(rt=M.get(Ut),je=Ft,je.setIndex(rt)),lt.isMesh)tt.wireframe===!0?($t.setLineWidth(tt.wireframeLinewidth*gn()),je.setMode(z.LINES)):je.setMode(z.TRIANGLES);else if(lt.isLine){let zn=tt.linewidth;zn===void 0&&(zn=1),$t.setLineWidth(zn*gn()),lt.isLineSegments?je.setMode(z.LINES):lt.isLineLoop?je.setMode(z.LINE_LOOP):je.setMode(z.LINE_STRIP)}else lt.isPoints?je.setMode(z.POINTS):lt.isSprite&&je.setMode(z.TRIANGLES);if(lt.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))je.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let zn=lt._multiDrawStarts,ye=lt._multiDrawCounts,Dn=lt._multiDrawCount,vn=Ut?M.get(Ut).bytesPerElement:1,ms=we.get(tt).currentProgram.getUniforms();for(let jn=0;jn<Dn;jn++)ms.setValue(z,"_gl_DrawID",jn),je.render(zn[jn]/vn,ye[jn])}else if(lt.isInstancedMesh)je.renderInstances(qt,Bn,lt.count);else if(ft.isInstancedBufferGeometry){let zn=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,ye=Math.min(ft.instanceCount,zn);je.renderInstances(qt,Bn,ye)}else je.render(qt,Bn)};function ra(S,B,ft,tt){J!==null&&S.isNodeMaterial&&J.setObject(tt,S),Ht===!0&&gt.setState(S,ft,!1),S.transparent===!0&&S.side===ni&&S.forceSinglePass===!1?(S.side=ai,S.needsUpdate=!0,Hs(S,B,tt),S.side=zs,S.needsUpdate=!0,Hs(S,B,tt),S.side=ni):Hs(S,B,tt)}this.compile=function(S,B,ft=null){ft===null&&(ft=S),J!==null&&J.renderStart(S,B,ft),y=vt.get(ft),y.init(B),E.push(y),ft.traverseVisible(function(lt){lt.isLight&&lt.layers.test(B.layers)&&(y.pushLight(lt),lt.castShadow&&y.pushShadow(lt))}),S!==ft&&S.traverseVisible(function(lt){lt.isLight&&lt.layers.test(B.layers)&&(y.pushLight(lt),lt.castShadow&&y.pushShadow(lt))}),y.setupLights(),J!==null&&J.updateLights(y.state.lightsArray),ve=this.localClippingEnabled,Ht=gt.init(this.clippingPlanes,ve),Ht===!0&&gt.setGlobalState(this.clippingPlanes,B),J!==null&&Gt.render(y.state.shadowsArray,ft,B);let tt=new Set;return S.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let te=lt.material;if(te)if(Array.isArray(te))for(let Wt=0;Wt<te.length;Wt++){let Lt=te[Wt];ra(Lt,ft,B,lt),tt.add(Lt)}else ra(te,ft,B,lt),tt.add(te)}),y=E.pop(),J!==null&&J.renderEnd(),tt},this.compileAsync=function(S,B,ft=null){let tt=this.compile(S,B,ft);return new Promise(lt=>{function te(){if(tt.forEach(function(Wt){let Ut=we.get(Wt).currentProgram;(Ut===void 0||Ut.isReady())&&tt.delete(Wt)}),tt.size===0){lt(S);return}setTimeout(te,10)}Ue.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let aa=null;function oa(S){aa&&aa(S)}function vo(){Vi.stop()}function la(){Vi.start()}let Vi=new Ff;Vi.setAnimationLoop(oa),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(S){aa=S,Nt.setAnimationLoop(S),S===null?Vi.stop():Vi.start()},Nt.addEventListener("sessionstart",vo),Nt.addEventListener("sessionend",la),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;J!==null&&J.renderStart(S,B);let ft=Nt.enabled===!0&&Nt.isPresenting===!0,tt=k!==null&&(Et===null||ft)&&k.begin(D,Et);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(B),B=Nt.getCamera()),S.isScene===!0&&S.onBeforeRender(D,S,B,Et),y=vt.get(S,E.length),y.init(B),y.state.textureUnits=Ce.getTextureUnits(),E.push(y),jt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Yt.setFromArrayCamera(B):bt.setFromProjectionMatrix(jt,zi,B.reversedDepth),ve=this.localClippingEnabled,Ht=gt.init(this.clippingPlanes,ve),L=Kt.get(S,_.length),L.init(),_.push(L),this.info.render.frame++,Nt.enabled===!0&&Nt.isPresenting===!0){let Wt=D.xr.getDepthSensingMesh();Wt!==null&&ca(Wt,B,-1/0,D.sortObjects)}ca(S,B,0,D.sortObjects),L.finish(),J!==null&&J.updateLights(y.state.lightsArray),D.sortObjects===!0&&L.sort(Be,Sn),an=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,an&&Ee.addToRenderList(L,S),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&gt.beginShadows();let lt=y.state.shadowsArray;if(Gt.render(lt,S,B),Ht===!0&&gt.endShadows(),(tt&&k.hasRenderPass())===!1){let Wt=L.opaque,Lt=L.transmissive;if(y.setupLights(),B.isArrayCamera){let Ut=B.cameras;if(Lt.length>0)for(let _e=0,ke=Ut.length;_e<ke;_e++){let $e=Ut[_e];yo(Wt,Lt,S,$e)}an&&Ee.render(S);for(let _e=0,ke=Ut.length;_e<ke;_e++){let $e=Ut[_e];ha(L,S,$e,$e.viewport)}}else Lt.length>0&&yo(Wt,Lt,S,B),an&&Ee.render(S),ha(L,S,B)}Et!==null&&ot===0&&(Ce.updateMultisampleRenderTarget(Et),Ce.updateRenderTargetMipmap(Et)),tt&&k.end(D),S.isScene===!0&&S.onAfterRender(D,S,B),ie.resetDefaultState(),dt=-1,ht=null,E.pop(),E.length>0?(y=E[E.length-1],Ce.setTextureUnits(y.state.textureUnits),Ht===!0&&gt.setGlobalState(D.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?L=_[_.length-1]:L=null,J!==null&&J.renderEnd()};function ca(S,B,ft,tt){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)ft=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)y.pushLight(S),S.castShadow&&y.pushShadow(S);else if(S.isSprite){let Wt=B.isArrayCamera?Yt:bt;if(!S.frustumCulled||S.intersectsFrustum(Wt)){tt&&Ie.setFromMatrixPosition(S.matrixWorld).applyMatrix4(jt);let Lt=Dt.update(S),Ut=S.material;Ut.visible&&L.push(S,Lt,Ut,ft,Ie.z,null,B)}}else if(S.isMesh||S.isLine||S.isPoints){let Wt=B.isArrayCamera?Yt:bt;if(!S.frustumCulled||S.intersectsFrustum(Wt)){let Lt=Dt.update(S),Ut=S.material;if(tt&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ie.copy(S.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Ie.copy(Lt.boundingSphere.center)),Ie.applyMatrix4(S.matrixWorld).applyMatrix4(jt)),Array.isArray(Ut)){let _e=Lt.groups;for(let ke=0,$e=_e.length;ke<$e;ke++){let qt=_e[ke],on=Ut[qt.materialIndex];on&&on.visible&&L.push(S,Lt,on,ft,Ie.z,qt,B)}}else Ut.visible&&L.push(S,Lt,Ut,ft,Ie.z,null,B)}}}let te=S.children;for(let Wt=0,Lt=te.length;Wt<Lt;Wt++)ca(te[Wt],B,ft,tt)}function ha(S,B,ft,tt){let{opaque:lt,transmissive:te,transparent:Wt}=S;y.setupLightsView(ft),Ht===!0&&gt.setGlobalState(D.clippingPlanes,ft),tt&&$t.viewport(Jt.copy(tt)),lt.length>0&&dr(lt,B,ft),te.length>0&&dr(te,B,ft),Wt.length>0&&dr(Wt,B,ft),$t.buffers.depth.setTest(!0),$t.buffers.depth.setMask(!0),$t.buffers.color.setMask(!0),$t.setPolygonOffset(!1)}function yo(S,B,ft,tt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[tt.id]===void 0){let qt=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[tt.id]=new Ci(1,1,{generateMipmaps:!0,type:qt?Ki:bi,minFilter:cr,samples:Math.max(4,un.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mn.workingColorSpace})}let te=y.state.transmissionRenderTarget[tt.id],Wt=tt.viewport||Jt;te.setSize(Wt.z*D.transmissionResolutionScale,Wt.w*D.transmissionResolutionScale);let Lt=D.getRenderTarget(),Ut=D.getActiveCubeFace(),_e=D.getActiveMipmapLevel();D.setRenderTarget(te),D.getClearColor(mt),Xt=D.getClearAlpha(),Xt<1&&D.setClearColor(16777215,.5),D.clear(),an&&Ee.render(ft);let ke=D.toneMapping;D.toneMapping=us;let $e=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),y.setupLightsView(tt),Ht===!0&&gt.setGlobalState(D.clippingPlanes,tt),dr(S,ft,tt),Ce.updateMultisampleRenderTarget(te),Ce.updateRenderTargetMipmap(te),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let on=0,Bn=B.length;on<Bn;on++){let rt=B[on],{object:je,geometry:zn,material:ye,group:Dn}=rt;if(ye.side===ni&&je.layers.test(tt.layers)){let vn=ye.side;ye.side=ai,ye.needsUpdate=!0,Mo(je,ft,tt,zn,ye,Dn),ye.side=vn,ye.needsUpdate=!0,qt=!0}}qt===!0&&(Ce.updateMultisampleRenderTarget(te),Ce.updateRenderTargetMipmap(te))}D.setRenderTarget(Lt,Ut,_e),D.setClearColor(mt,Xt),$e!==void 0&&(tt.viewport=$e),D.toneMapping=ke}function dr(S,B,ft){let tt=B.isScene===!0?B.overrideMaterial:null;for(let lt=0,te=S.length;lt<te;lt++){let Wt=S[lt],{object:Lt,geometry:Ut,group:_e}=Wt,ke=Wt.material;ke.allowOverride===!0&&tt!==null&&(ke=tt),Lt.layers.test(ft.layers)&&Mo(Lt,B,ft,Ut,ke,_e)}}function Mo(S,B,ft,tt,lt,te){J!==null&&lt.isNodeMaterial&&J.setObject(S,lt),S.onBeforeRender(D,B,ft,tt,lt,te),S.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),lt.onBeforeRender(D,B,ft,tt,S,te),lt.transparent===!0&&lt.side===ni&&lt.forceSinglePass===!1?(lt.side=ai,lt.needsUpdate=!0,D.renderBufferDirect(ft,B,tt,lt,S,te),lt.side=zs,lt.needsUpdate=!0,D.renderBufferDirect(ft,B,tt,lt,S,te),lt.side=ni):D.renderBufferDirect(ft,B,tt,lt,S,te),S.onAfterRender(D,B,ft,tt,lt,te)}function So(S){let B=0;for(let ft of S)ft.texture!==null&&B++;return B}function Hs(S,B,ft){B.isScene!==!0&&(B=rn);let tt=we.get(S),lt=y.state.lights,te=y.state.shadowsArray,Wt=lt.state.version,Lt=wt.getParameters(S,lt.state,te,B,ft,y.state.lightProbeGridArray),Ut=wt.getProgramCacheKey(Lt),_e=tt.programs;tt.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,tt.fog=B.fog;let ke=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;tt.envMap=I.get(S.envMap||tt.environment,ke),tt.envMapRotation=tt.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,_e===void 0&&(S.addEventListener("dispose",en),_e=new Map,tt.programs=_e,tt.programVariants=new Map);let $e=_e.get(Ut);if($e!==void 0){if(tt.currentProgram===$e&&tt.lightsStateVersion===Wt)return ji(S,Lt),$e}else Lt.uniforms=wt.getUniforms(S),J!==null&&S.isNodeMaterial&&J.build(S,ft,Lt),S.onBeforeCompile(Lt,D),$e=wt.acquireProgram(Lt,Ut),_e.set(Ut,$e),tt.uniforms=Lt.uniforms;let qt=tt.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(qt.clippingPlanes=gt.uniform),ji(S,Lt),tt.needsLights=Xc(S),tt.lightsStateVersion=Wt,tt.needsLights&&(qt.ambientLightColor.value=lt.state.ambient,qt.sunLights.value=lt.state.sun,qt.sunLightShadows.value=lt.state.sunShadow,qt.directionalLights.value=lt.state.directional,qt.directionalLightShadows.value=lt.state.directionalShadow,qt.spotLights.value=lt.state.spot,qt.spotLightShadows.value=lt.state.spotShadow,qt.rectAreaLights.value=lt.state.rectArea,qt.ltc_1.value=lt.state.rectAreaLTC1,qt.ltc_2.value=lt.state.rectAreaLTC2,qt.pointLights.value=lt.state.point,qt.pointLightShadows.value=lt.state.pointShadow,qt.hemisphereLights.value=lt.state.hemi,qt.sunShadowMatrix.value=lt.state.sunShadowMatrix,qt.sunShadowCascade.value=lt.state.sunShadowCascade,qt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,qt.spotLightMatrix.value=lt.state.spotLightMatrix,qt.spotLightMap.value=lt.state.spotLightMap,qt.pointShadowMatrix.value=lt.state.pointShadowMatrix),tt.numLightProbeGrids=So(y.state.lightProbeGridArray),tt.currentProgram=$e,tt.uniformsList=null,$e}function bo(S,B,ft,tt,lt){let te=we.get(S),Wt=te.currentProgram.id+","+tt+","+lt,Lt=te.programVariants.get(Wt);return Lt===void 0?(Lt=Hs(S,B,ft),te.programVariants.set(Wt,Lt)):(te.currentProgram=Lt,te.uniformsList=null,te.outputColorSpace=tt,te.toneMapping=lt),Lt}function ua(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=ta.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function ji(S,B){let ft=we.get(S);ft.outputColorSpace=B.outputColorSpace,ft.batching=B.batching,ft.batchingColor=B.batchingColor,ft.instancing=B.instancing,ft.instancingColor=B.instancingColor,ft.instancingMorph=B.instancingMorph,ft.skinning=B.skinning,ft.morphTargets=B.morphTargets,ft.morphNormals=B.morphNormals,ft.morphColors=B.morphColors,ft.morphTargetsCount=B.morphTargetsCount,ft.numClippingPlanes=B.numClippingPlanes,ft.numIntersection=B.numClipIntersection,ft.vertexAlphas=B.vertexAlphas,ft.vertexTangents=B.vertexTangents,ft.toneMapping=B.toneMapping}function wo(S,B,ft,tt,lt){B.isScene!==!0&&(B=rn),Ce.resetTextureUnits();let te=B.fog,Wt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?B.environment:null,Lt=Et===null?D.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:mn.workingColorSpace,Ut=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,_e=I.get(tt.envMap||Wt,Ut),ke=tt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,$e=!!ft.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),qt=!!ft.morphAttributes.position,on=!!ft.morphAttributes.normal,Bn=!!ft.morphAttributes.color,rt=us;tt.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(rt=D.toneMapping);let je=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,zn=je!==void 0?je.length:0,ye=we.get(tt),Dn=y.state.lights;if(Ht===!0&&(ve===!0||S!==ht)){let Tn=S===ht&&tt.id===dt;gt.setState(tt,S,Tn)}let vn=!1,ms=!1;tt.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==Dn.state.version||lt.isBatchedMesh&&ye.batching===!1||!lt.isBatchedMesh&&ye.batching===!0||lt.isBatchedMesh&&ye.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&ye.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&ye.instancing===!1||!lt.isInstancedMesh&&ye.instancing===!0||lt.isSkinnedMesh&&ye.skinning===!1||!lt.isSkinnedMesh&&ye.skinning===!0||lt.isInstancedMesh&&ye.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&ye.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&ye.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&ye.instancingMorph===!1&&lt.morphTexture!==null||ye.envMap!==_e||tt.fog===!0&&ye.fog!==te||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==gt.numPlanes||ye.numIntersection!==gt.numIntersection)||ye.vertexAlphas!==ke||ye.vertexTangents!==$e||ye.morphTargets!==qt||ye.morphNormals!==on||ye.morphColors!==Bn||ye.morphTargetsCount!==zn||ye.numLightProbeGrids!==So(y.state.lightProbeGridArray)?vn=!0:(ye.outputColorSpace!==Lt||ye.toneMapping!==rt)&&(ms=!0):(vn=!0,ye.__version=tt.version);let jn=ye.currentProgram;(vn===!0||ms===!0)&&(jn=ms===!0?bo(tt,B,lt,Lt,rt):Hs(tt,B,lt),J&&tt.isNodeMaterial&&J.onUpdateProgram(tt,jn,ye));let ts=!1,yn=!1,gs=!1,pn=jn.getUniforms(),Nn=ye.uniforms;if($t.useProgram(jn.program)&&(ts=!0,yn=!0,gs=!0),tt.id!==dt&&(dt=tt.id,yn=!0),ts||ht!==S){$t.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pn.setValue(z,"projectionMatrix",S.projectionMatrix),pn.setValue(z,"viewMatrix",S.matrixWorldInverse);let Rn=pn.map.cameraPosition;Rn!==void 0&&Rn.setValue(z,He.setFromMatrixPosition(S.matrixWorld)),un.logarithmicDepthBuffer&&pn.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&pn.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),ht!==S&&(ht=S,yn=!0,gs=!0)}if(ye.needsLights&&(Dn.state.sunShadowMap.length>0&&pn.setValue(z,"sunShadowMap",Dn.state.sunShadowMap,Ce),Dn.state.directionalShadowMap.length>0&&pn.setValue(z,"directionalShadowMap",Dn.state.directionalShadowMap,Ce),Dn.state.spotShadowMap.length>0&&pn.setValue(z,"spotShadowMap",Dn.state.spotShadowMap,Ce),Dn.state.pointShadowMap.length>0&&pn.setValue(z,"pointShadowMap",Dn.state.pointShadowMap,Ce)),lt.isSkinnedMesh){pn.setOptional(z,lt,"bindMatrix"),pn.setOptional(z,lt,"bindMatrixInverse");let Tn=lt.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),pn.setValue(z,"boneTexture",Tn.boneTexture,Ce))}lt.isBatchedMesh&&(pn.setOptional(z,lt,"batchingTexture"),pn.setValue(z,"batchingTexture",lt._matricesTexture,Ce),pn.setOptional(z,lt,"batchingIdTexture"),pn.setValue(z,"batchingIdTexture",lt._indirectTexture,Ce),pn.setOptional(z,lt,"batchingColorTexture"),lt._colorsTexture!==null&&pn.setValue(z,"batchingColorTexture",lt._colorsTexture,Ce));let Ni=ft.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&U.update(lt,ft,jn),(yn||ye.receiveShadow!==lt.receiveShadow)&&(ye.receiveShadow=lt.receiveShadow,pn.setValue(z,"receiveShadow",lt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&B.environment!==null&&(Nn.envMapIntensity.value=B.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=tv()),yn){if(pn.setValue(z,"toneMappingExposure",D.toneMappingExposure),ye.needsLights&&To(Nn,gs),te&&tt.fog===!0&&Rt.refreshFogUniforms(Nn,te),Rt.refreshMaterialUniforms(Nn,tt,ee,Se,y.state.transmissionRenderTarget[S.id]),ye.needsLights&&ye.numLightProbeGrids>0){let Tn=A,Rn=0;for(let Ui of y.state.lightProbeGridArray)Ui.texture!==null&&(Tn.textures[Rn]=Ui.texture,Tn.min[Rn]=Ui.boundingBox.min,Tn.max[Rn]=Ui.boundingBox.max,Tn.resolution[Rn]=Ui.resolution,Tn.intensity[Rn]=Ui.intensity,Rn++);for(let Ui in Tn)Tn[Ui].length=Rn;Nn.probesSH.value=Tn.textures,Nn.probesMin.value=Tn.min,Nn.probesMax.value=Tn.max,Nn.probesResolution.value=Tn.resolution,Nn.probesIntensity.value=Tn.intensity}ta.upload(z,ua(ye),Nn,Ce)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ta.upload(z,ua(ye),Nn,Ce),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&pn.setValue(z,"center",lt.center),pn.setValue(z,"modelViewMatrix",lt.modelViewMatrix),pn.setValue(z,"normalMatrix",lt.normalMatrix),pn.setValue(z,"modelMatrix",lt.matrixWorld),tt.uniformsGroups!==void 0){let Tn=tt.uniformsGroups;for(let Rn=0,Ui=Tn.length;Rn<Ui;Rn++){let Xs=Tn[Rn];ae.update(Xs,jn),ae.bind(Xs,jn)}}return jn}function To(S,B){S.ambientLightColor.needsUpdate=B,S.sunLights.needsUpdate=B,S.sunLightShadows.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function Xc(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return yt},this.getActiveMipmapLevel=function(){return ot},this.getRenderTarget=function(){return Et},this.setRenderTargetTextures=function(S,B,ft){let tt=we.get(S);tt.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),we.get(S.texture).__webglTexture=B,we.get(S.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ft,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let ft=we.get(S);ft.__webglFramebuffer=B,ft.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,ft=0){Et=S,yt=B,ot=ft;let tt=null,lt=!1,te=!1;if(S){let Lt=we.get(S);if(Lt.__useDefaultFramebuffer!==void 0){$t.bindFramebuffer(z.FRAMEBUFFER,Lt.__webglFramebuffer),Jt.copy(S.viewport),re.copy(S.scissor),ze=S.scissorTest,$t.viewport(Jt),$t.scissor(re),$t.setScissorTest(ze),dt=-1;return}else if(Lt.__webglFramebuffer===void 0)Ce.setupRenderTarget(S);else if(Lt.__hasExternalTextures)Ce.rebindTextures(S,we.get(S.texture).__webglTexture,we.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ke=S.depthTexture;if(Lt.__boundDepthTexture!==ke){if(ke!==null&&we.has(ke)&&(S.width!==ke.image.width||S.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(S)}}let Ut=S.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(te=!0);let _e=we.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(_e[B])?tt=_e[B][ft]:tt=_e[B],lt=!0):S.samples>0&&Ce.useMultisampledRTT(S)===!1?tt=we.get(S).__webglMultisampledFramebuffer:Array.isArray(_e)?tt=_e[ft]:tt=_e,Jt.copy(S.viewport),re.copy(S.scissor),ze=S.scissorTest}else Jt.copy(Ae).multiplyScalar(ee).round(),re.copy(Qe).multiplyScalar(ee).round(),ze=ln;if(ft!==0&&(tt=G),$t.bindFramebuffer(z.FRAMEBUFFER,tt)&&$t.drawBuffers(S,tt),$t.viewport(Jt),$t.scissor(re),$t.setScissorTest(ze),lt){let Lt=we.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,Lt.__webglTexture,ft)}else if(te){let Lt=B;for(let Ut=0;Ut<S.textures.length;Ut++){let _e=we.get(S.textures[Ut]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ut,_e.__webglTexture,ft,Lt)}}else if(S!==null&&ft!==0){let Lt=we.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Lt.__webglTexture,ft)}dt=-1};function Ws(S){let B=we.get(S);return(B.__readFormat!==S.format||B.__readType!==S.type)&&(B.__readFormat=S.format,B.__readType=S.type,B.__formatReadable=un.textureFormatReadable(S.format),B.__typeReadable=un.textureTypeReadable(S.type)),B}this.readRenderTargetPixels=function(S,B,ft,tt,lt,te,Wt,Lt=0){if(!(S&&S.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ut=Ut[Wt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let _e=$t.getBoundFramebuffer(z.READ_FRAMEBUFFER);$t.bindFramebuffer(z.READ_FRAMEBUFFER,Ut);try{let ke=S.textures[Lt],$e=ke.format,qt=ke.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Lt);let on=Ws(ke);if(on.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(on.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-tt&&ft>=0&&ft<=S.height-lt&&z.readPixels(B,ft,tt,lt,Vt.convert($e),Vt.convert(qt),te)}finally{$t.bindFramebuffer(z.READ_FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(S,B,ft,tt,lt,te,Wt,Lt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ut=Ut[Wt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(B>=0&&B<=S.width-tt&&ft>=0&&ft<=S.height-lt){let _e=$t.getBoundFramebuffer(z.READ_FRAMEBUFFER);$t.bindFramebuffer(z.READ_FRAMEBUFFER,Ut);let ke=S.textures[Lt],$e=ke.format,qt=ke.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Lt);let on=Ws(ke);if(on.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(on.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Bn),z.bufferData(z.PIXEL_PACK_BUFFER,te.byteLength,z.STREAM_READ),z.readPixels(B,ft,tt,lt,Vt.convert($e),Vt.convert(qt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),$t.bindFramebuffer(z.READ_FRAMEBUFFER,_e);let rt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ef(z,rt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Bn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,te),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Bn),z.deleteSync(rt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,ft=0){let tt=Math.pow(2,-ft),lt=Math.floor(S.image.width*tt),te=Math.floor(S.image.height*tt),Wt=B!==null?B.x:0,Lt=B!==null?B.y:0;Ce.setTexture2D(S,0),$t.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ft,0,0,Wt,Lt,lt,te),$t.unbindTexture()},this.copyTextureToTexture=function(S,B,ft=null,tt=null,lt=0,te=0){let Wt,Lt,Ut,_e,ke,$e,qt,on,Bn,rt=S.isCompressedTexture?S.mipmaps[te]:S.image;if(ft!==null)Wt=ft.max.x-ft.min.x,Lt=ft.max.y-ft.min.y,Ut=ft.isBox3?ft.max.z-ft.min.z:1,_e=ft.min.x,ke=ft.min.y,$e=ft.isBox3?ft.min.z:0;else{let pn=Math.pow(2,-lt);Wt=Math.floor(S.width*pn),Lt=Math.floor(S.height*pn),S.isDataArrayTexture?Ut=rt.depth:S.isData3DTexture?Ut=Math.floor(rt.depth*pn):Ut=1,_e=0,ke=0,$e=0}tt!==null?(qt=tt.x,on=tt.y,Bn=tt.z):(qt=0,on=0,Bn=0);let je=Vt.convert(B.format),zn=Vt.convert(B.type),ye;B.isData3DTexture?(Ce.setTexture3D(B,0),ye=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ce.setTexture2DArray(B,0),ye=z.TEXTURE_2D_ARRAY):(Ce.setTexture2D(B,0),ye=z.TEXTURE_2D),$t.activeTexture(z.TEXTURE0),$t.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),$t.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),$t.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Dn=$t.getParameter(z.UNPACK_ROW_LENGTH),vn=$t.getParameter(z.UNPACK_IMAGE_HEIGHT),ms=$t.getParameter(z.UNPACK_SKIP_PIXELS),jn=$t.getParameter(z.UNPACK_SKIP_ROWS),ts=$t.getParameter(z.UNPACK_SKIP_IMAGES);$t.pixelStorei(z.UNPACK_ROW_LENGTH,rt.width),$t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,rt.height),$t.pixelStorei(z.UNPACK_SKIP_PIXELS,_e),$t.pixelStorei(z.UNPACK_SKIP_ROWS,ke),$t.pixelStorei(z.UNPACK_SKIP_IMAGES,$e);let yn=S.isDataArrayTexture||S.isData3DTexture,gs=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let pn=we.get(S),Nn=we.get(B),Ni=we.get(pn.__renderTarget),Tn=we.get(Nn.__renderTarget);$t.bindFramebuffer(z.READ_FRAMEBUFFER,Ni.__webglFramebuffer),$t.bindFramebuffer(z.DRAW_FRAMEBUFFER,Tn.__webglFramebuffer);for(let Rn=0;Rn<Ut;Rn++)yn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.get(S).__webglTexture,lt,$e+Rn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.get(B).__webglTexture,te,Bn+Rn)),z.blitFramebuffer(_e,ke,_e+Wt,ke+Lt,qt,on,qt+Wt,on+Lt,z.DEPTH_BUFFER_BIT,z.NEAREST);$t.bindFramebuffer(z.READ_FRAMEBUFFER,null),$t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(lt!==0||S.isRenderTargetTexture||we.has(S)){let pn=we.get(S),Nn=we.get(B);$t.bindFramebuffer(z.READ_FRAMEBUFFER,j),$t.bindFramebuffer(z.DRAW_FRAMEBUFFER,ct);for(let Ni=0;Ni<Ut;Ni++)yn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pn.__webglTexture,lt,$e+Ni):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pn.__webglTexture,lt),gs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nn.__webglTexture,te,Bn+Ni):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Nn.__webglTexture,te),lt!==0?z.blitFramebuffer(_e,ke,_e+Wt,ke+Lt,qt,on,qt+Wt,on+Lt,z.COLOR_BUFFER_BIT,z.NEAREST):gs?z.copyTexSubImage3D(ye,te,qt,on,Bn+Ni,_e,ke,Wt,Lt):z.copyTexSubImage2D(ye,te,qt,on,_e,ke,Wt,Lt);$t.bindFramebuffer(z.READ_FRAMEBUFFER,null),$t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else gs?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(ye,te,qt,on,Bn,Wt,Lt,Ut,je,zn,rt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(ye,te,qt,on,Bn,rt.width,rt.height,Ut,je,rt.data):z.texSubImage3D(ye,te,qt,on,Bn,Wt,Lt,Ut,je,zn,rt):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,te,qt,on,Wt,Lt,je,zn,rt.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,te,qt,on,rt.width,rt.height,je,rt.data):z.texSubImage2D(z.TEXTURE_2D,te,qt,on,Wt,Lt,je,zn,rt);$t.pixelStorei(z.UNPACK_ROW_LENGTH,Dn),$t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vn),$t.pixelStorei(z.UNPACK_SKIP_PIXELS,ms),$t.pixelStorei(z.UNPACK_SKIP_ROWS,jn),$t.pixelStorei(z.UNPACK_SKIP_IMAGES,ts),te===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(ye),$t.unbindTexture()},this.initRenderTarget=function(S){we.get(S).__webglFramebuffer===void 0&&Ce.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ce.setTextureCube(S,0):S.isData3DTexture?Ce.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ce.setTexture2DArray(S,0):Ce.setTexture2D(S,0),$t.unbindTexture()},this.resetState=function(){yt=0,ot=0,Et=null,$t.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=mn._getDrawingBufferColorSpace(t),e.unpackColorSpace=mn._getUnpackColorSpace()}};var Ne=(i,t,e)=>new Z(i,t,e),Wc=i=>()=>(i=i*16807%2147483647)/2147483647,wi=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-2;s<i.length;r=s,s+=2)i[s+1]>e!=i[r+1]>e&&t<(i[r]-i[s])*(e-i[s+1])/(i[r+1]-i[s+1])+i[s]&&(n=!n);return n},nv=i=>{let t=0;for(let e=0;e<i.length;e+=2){let n=(e+2)%i.length;t+=i[e]*i[n+1]-i[n]*i[e+1]}return t/2},qn=(i,t,e)=>Math.max(t,Math.min(e,i));function ii(i,t,e,n=1,s=1){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new ws(r);return a.wrapS=a.wrapT=Or,a.repeat.set(n,s),a.colorSpace=$n,a.anisotropy=8,a}var sa=(i,t,e,n,s,r)=>{for(let a=0;a<n;a++){let o=r()>.5?255:0;i.fillStyle=`rgba(${o},${o},${o},${s*r()})`;let l=1+r()*3;i.fillRect(r()*t,r()*e,l,l)}};function iv(){let i=Wc(77);return{concrete:ii(256,256,(t,e,n)=>{t.fillStyle="#fff",t.fillRect(0,0,e,n);for(let s=0;s<26;s++){let r=i()*e,a=i()*n,o=30+i()*70,l=t.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,`rgba(90,95,92,${.05+i()*.07})`),l.addColorStop(1,"rgba(90,95,92,0)"),t.fillStyle=l,t.fillRect(0,0,e,n)}sa(t,e,n,900,.07,i),t.strokeStyle="#0000001f",t.lineWidth=2,t.strokeRect(0,0,e,n),t.fillStyle="#0000002b";for(let s of[40,216])for(let r of[40,216])t.beginPath(),t.arc(s,r,3,0,7),t.fill()},1/3,1/3),paver:ii(256,256,(t,e,n)=>{for(let s=0;s<8;s++)for(let r=0;r<4;r++){let a=232+i()*23|0;t.fillStyle=`rgb(${a},${a-3},${a-8})`,t.fillRect(r*64+s%2*32,s*32,64,32),t.fillRect(r*64+s%2*32-256,s*32,64,32),t.strokeStyle="#00000022",t.strokeRect(r*64+s%2*32,s*32,64,32)}sa(t,e,n,700,.06,i)},1/2.4,1/2.4),road:ii(512,512,(t,e,n)=>{t.fillStyle="#e6e6e6",t.fillRect(0,0,e,n);for(let s=0;s<26e3;s++){let r=i()>.5?255:0;t.fillStyle=`rgba(${r},${r},${r},${.1*i()})`,t.fillRect(i()*e,i()*n,2,2)}for(let s=0;s<14;s++){let r=i()*e,a=i()*n,o=40+i()*80,l=t.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,"rgba(40,42,44,.07)"),l.addColorStop(1,"rgba(40,42,44,0)"),t.fillStyle=l,t.fillRect(0,0,e,n)}},1/4,1/4),grass:ii(512,512,(t,e,n)=>{t.fillStyle="#dfe6d2",t.fillRect(0,0,e,n);for(let s=0;s<15e3;s++){t.strokeStyle=`rgba(${i()>.5?"255,255,200":"20,50,10"},${i()*.22})`;let r=i()*e,a=i()*n;t.beginPath(),t.moveTo(r,a),t.lineTo(r+i()*5-2.5,a-6),t.stroke()}},1/4,1/4),tile:ii(128,128,(t,e,n)=>{for(let s=0;s<4;s++)for(let r=0;r<8;r++){let a=205+i()*50|0,o=t.createLinearGradient(r*16,0,r*16+16,0);o.addColorStop(0,`rgb(${a-70},${a-70},${a-70})`),o.addColorStop(.45,`rgb(${a},${a},${a})`),o.addColorStop(1,`rgb(${a-45},${a-45},${a-45})`),t.fillStyle=o,t.fillRect(r*16,s*32,16,32),t.fillStyle="#0000003a",t.fillRect(r*16,s*32+28,16,4)}},1/2.4,1/1.6),thatch:ii(128,128,(t,e,n)=>{t.fillStyle="#c9b48c",t.fillRect(0,0,e,n);for(let s=0;s<1600;s++){t.strokeStyle=`rgba(${i()>.5?"255,240,200":"70,50,25"},${i()*.4})`;let r=i()*e,a=i()*n;t.beginPath(),t.moveTo(r,a),t.lineTo(r+i()*4-2,a+14),t.stroke()}},4,1),tower:ii(256,256,(t,e,n)=>{t.fillStyle="#eceeed",t.fillRect(0,0,e,n);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=t.createLinearGradient(0,s*64,0,s*64+44);a.addColorStop(0,"#50687a"),a.addColorStop(1,i()>.7?"#8fa5b1":"#6d8798"),t.fillStyle=a,t.fillRect(r*64+8,s*64+12,48,40),t.fillStyle="#dfe2e1",t.fillRect(r*64+31,s*64+12,2,40),t.fillStyle="#c2c6c5",t.fillRect(r*64,s*64+56,64,5)}},1/12,1/12.4),raw:ii(512,512,(t,e,n)=>{t.fillStyle="#f4f3f0",t.fillRect(0,0,e,n);for(let s=0;s<60;s++){let r=i()*e,a=i()*n,o=25+i()*90,l=t.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,`rgba(${i()>.6?"255,255,255":"80,84,80"},${.04+i()*.08})`),l.addColorStop(1,"rgba(90,95,92,0)"),t.fillStyle=l,t.fillRect(r-o,a-o,o*2,o*2)}sa(t,e,n,2600,.07,i),t.strokeStyle="#0000002e",t.lineWidth=2,t.strokeRect(0,0,e,n)},1/4,1/4),brick:ii(512,512,(t,e,n)=>{t.fillStyle="#8d8078",t.fillRect(0,0,e,n);let s=32,r=()=>{let a=i();return`rgb(${176+a*60|0},${120+a*42|0},${98+a*34|0})`};for(let a=-4;a<20;a++)for(let o=-4;o<20;o++){let l=((o+a)%4+4)%4;l===0?(t.fillStyle=r(),t.fillRect(o*s+1.5,a*s+1.5,s*2-3,s-3)):l===2&&(t.fillStyle=r(),t.fillRect(o*s+1.5,a*s+1.5,s-3,s*2-3))}sa(t,e,n,2600,.12,i)},1/1.8,1/1.8),stone:ii(512,512,(t,e,n)=>{t.fillStyle="#77746a",t.fillRect(0,0,e,n);let s=[];for(let r=0;r<8;r++)for(let a=0;a<8;a++)s.push([(r+.5+(i()-.5)*.75)*64,(a+.5+(i()-.5)*.75)*64]);s.forEach(([r,a])=>{let o=185+i()*60|0,l=`rgb(${o},${o-6},${o-18})`,c=Array.from({length:8},(h,u)=>[Math.cos(u*.785)*(27+i()*7),Math.sin(u*.785)*(27+i()*7)]);for(let h of[-e,0,e])for(let u of[-n,0,n])t.fillStyle=l,t.beginPath(),c.forEach((d,f)=>f?t.lineTo(r+h+d[0],a+u+d[1]):t.moveTo(r+h+d[0],a+u+d[1])),t.fill()}),sa(t,e,n,2600,.12,i)},1/3.2,1/3.2),cover:ii(512,512,(t,e,n)=>{t.fillStyle="#5d6b45",t.fillRect(0,0,e,n);for(let s=0;s<5200;s++){let r=i()*e,a=i()*n,o=i();t.fillStyle=`rgba(${70+o*110|0},${100+o*110|0},${45+o*60|0},.85)`,t.beginPath(),t.ellipse(r,a,2+i()*5,1+i()*2.5,i()*3.14,0,7),t.fill()}},1/3,1/3),wood:ii(512,512,(t,e,n)=>{for(let s=0;s<8;s++){let r=i()*e;for(let a=0;a<2;a++){let o=190+i()*55|0;t.fillStyle=`rgb(${o},${o-22},${o-50})`,t.fillRect(r+a*256-e,s*64,256,64),t.fillRect(r+a*256,s*64,256,64),t.fillStyle="#0004",t.fillRect(r+a*256-e,s*64,2,64),t.fillRect(r+a*256,s*64,2,64)}for(let a=0;a<26;a++){t.strokeStyle=`rgba(80,45,20,${i()*.16})`;let o=s*64+i()*64;t.beginPath(),t.moveTo(0,o),t.bezierCurveTo(e*.3,o+i()*6-3,e*.6,o+i()*6-3,e,o),t.stroke()}t.fillStyle="#0005",t.fillRect(0,s*64,e,1.5)}},1/1.8,1/1.8),ftile:ii(256,256,(t,e,n)=>{for(let s=0;s<2;s++)for(let r=0;r<2;r++){let a=238+i()*14|0;t.fillStyle=`rgb(${a},${a},${a-3})`,t.fillRect(r*128,s*128,128,128)}sa(t,e,n,500,.04,i),t.strokeStyle="#0000002c",t.lineWidth=2;for(let s of[0,128,256])t.beginPath(),t.moveTo(s,0),t.lineTo(s,n),t.moveTo(0,s),t.lineTo(e,s),t.stroke()},1/1.2,1/1.2),net:ii(64,64,(t,e,n)=>{t.clearRect(0,0,e,n),t.strokeStyle="#22272a",t.lineWidth=5;for(let s of[-64,-32,0,32,64,96])t.beginPath(),t.moveTo(s,0),t.lineTo(s+64,64),t.moveTo(s+64,0),t.lineTo(s,64),t.stroke()},6,6),vine:(()=>{let t=ii(512,512,(e,n,s)=>{for(let r=0;r<34;r++){let a=i()*n,o=s*(.35+i()*.65),l=a;e.strokeStyle="#6d6a3a",e.lineWidth=1.5,e.beginPath(),e.moveTo(l,0),e.lineTo(l+i()*10-5,o),e.stroke();for(let c=0;c<o;c+=6){let h=i(),u=1-c/o*.35;e.fillStyle=`rgb(${95+h*95|0},${135+h*95|0},${45+h*50|0})`;for(let d of[-1,1]){let f=l+d*(4+i()*5)*u;for(let x of[-n,0,n])e.beginPath(),e.ellipse(f+x,c+i()*5,5.5*u,3.2*u,d*.6+i()-.5,0,7),e.fill()}l=a+Math.sin(c*.02+r)*4}}});return t.wrapT=Si,t})(),big:(()=>{let t=ii(128,128,(e,n,s)=>{for(let r=0;r<9;r++){let a=r*.7+i()*.4,o=150+i()*95|0;e.save(),e.translate(64,66),e.rotate(a),e.fillStyle=`rgb(${o*.8|0},${o},${o*.6|0})`,e.beginPath(),e.moveTo(4,0),e.bezierCurveTo(16,-20,42,-18,60,0),e.bezierCurveTo(42,18,16,20,4,0),e.fill(),e.strokeStyle="#ffffff55",e.lineWidth=1.5,e.beginPath(),e.moveTo(4,0),e.lineTo(58,0),e.stroke(),e.restore()}});return t.wrapS=t.wrapT=Si,t})(),fins:ii(512,512,(t,e,n)=>{t.fillStyle="#eceae4",t.fillRect(0,0,e,n);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=r*128,o=s*128,l=(r+s)%2;t.fillStyle="#8f9290",t.fillRect(a+8,o+12,112,92);let c=t.createLinearGradient(0,o+12,0,o+100);c.addColorStop(0,"#3d4f5d"),c.addColorStop(1,i()>.7?"#a8b7bf":"#6d8290"),t.fillStyle=c,t.fillRect(a+(l?14:52),o+18,62,80),t.fillStyle="#d9d8d2",t.fillRect(a+(l?44:82),o+18,3,80),t.fillRect(a+(l?14:52),o+60,62,3);for(let h=0;h<5;h++){t.fillStyle=h%2?"#dddbd4":"#c3c1ba",t.beginPath();let u=a+(l?80:8)+h*8;t.moveTo(u,o+12+(l?h*3:12-h*3)),t.lineTo(u+6,o+12+(l?h*3:12-h*3)),t.lineTo(u+6,o+104),t.lineTo(u,o+104),t.fill()}t.fillStyle="#c9c7c0",t.fillRect(a,o+112,128,5)}},1/12,1/12.4),leaf:(()=>{let t=ii(128,128,(e,n,s)=>{for(let r=0;r<120;r++){let a=i()*7,o=Math.sqrt(i())*50,l=150+i()*105|0;e.save(),e.translate(64+Math.cos(a)*o,64+Math.sin(a)*o),e.rotate(i()*7),e.fillStyle=`rgb(${l},${l},${l*.85|0})`,e.beginPath(),e.ellipse(0,0,9+i()*5,3.5+i()*2,0,0,7),e.fill(),e.restore()}});return t.wrapS=t.wrapT=Si,t})()}}var Ke=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}tri(t,e,n,s,r,a,o,l){let c=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],h=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];(c[1]*h[2]-c[2]*h[1])*s[0]+(c[2]*h[0]-c[0]*h[2])*s[1]+(c[0]*h[1]-c[1]*h[0])*s[2]<0&&([e,n]=[n,e],[a,o]=[o,a]);for(let[u,d]of[[t,r],[e,a],[n,o]])this.p.push(u[0],u[1],u[2]),this.n.push(s[0],s[1],s[2]),this.u.push(d[0],d[1]),this.c.push(l.r,l.g,l.b)}quad(t,e,n,s,r,a,o){let l=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),c=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),[h,u,d,f]=o||[[0,t[1]],[l,t[1]],[l,t[1]+c],[0,t[1]+c]],x=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],b=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],m=[x[1]*b[2]-x[2]*b[1],x[2]*b[0]-x[0]*b[2],x[0]*b[1]-x[1]*b[0]];m[0]*r[0]+m[1]*r[1]+m[2]*r[2]<0&&([e,s]=[s,e],[u,f]=[f,u]),this.tri(t,e,n,r,h,u,d,a),this.tri(t,n,s,r,h,d,f,a)}flat(t,e,n,s,r){let a=h=>{let u=[];for(let d=0;d<h.length;d+=2)u.push(new kt(h[d],h[d+1]));return u},o=a(t),l=e.map(a);Zi.isClockWise(o)&&o.reverse(),l.forEach(h=>Zi.isClockWise(h)||h.reverse());let c=[o,...l].flat();for(let[h,u,d]of Zi.triangulateShape(o,l)){let f=[c[h],c[u],c[d]];s&&f.reverse();let x=f.map(m=>[m.x,n,m.y]),b=f.map(m=>[m.x,m.y]);this.tri(x[0],x[1],x[2],[0,s?1:-1,0],b[0],b[1],b[2],r)}}box(t,e,n,s,r,a,o,l){let c=Math.cos(r),h=Math.sin(r),u=(f,x)=>[t+f*n/2*c-x*s/2*h,e+f*n/2*h+x*s/2*c],d=[u(-1,-1),u(1,-1),u(1,1),u(-1,1)];for(let f=0;f<4;f++){let x=d[f],b=d[(f+1)%4],m=[(x[0]+b[0])/2-t,0,(x[1]+b[1])/2-e],g=Math.hypot(m[0],m[2])||1;this.quad([x[0],a,x[1]],[b[0],a,b[1]],[b[0],o,b[1]],[x[0],o,x[1]],[m[0]/g,0,m[2]/g],l)}this.quad(...d.map(f=>[f[0],o,f[1]]),[0,1,0],l,d)}beam(t,e,n,s){let r=Ne(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=(Math.abs(r.y)>.95?Ne(1,0,0):Ne(0,1,0)).cross(r).normalize().multiplyScalar(n/2),o=r.clone().cross(a).normalize().multiplyScalar(n/2),l=(c,h,u)=>[c[0]+a.x*h+o.x*u,c[1]+a.y*h+o.y*u,c[2]+a.z*h+o.z*u];for(let[c,h,u,d]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){let f=Ne(0,0,0).addScaledVector(a,c+u).addScaledVector(o,h+d).normalize();this.quad(l(t,c,h),l(t,u,d),l(e,u,d),l(e,c,h),[f.x,f.y,f.z],s)}}mesh(t,e=!0,n=!0){if(!this.p.length)return null;let s=new Jn;s.setAttribute("position",new cn(this.p,3)),s.setAttribute("normal",new cn(this.n,3)),s.setAttribute("uv",new cn(this.u,2)),s.setAttribute("color",new cn(this.c,3));let r=new Ln(s,t);return r.castShadow=e,r.receiveShadow=n,r}},sv=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};function rv(i){let{place:t,canvas:e}=i,n=i.real||null,s=t.m/1e3,r=Math.max(...t.levels.map(p=>p.h)),a=500,o=r/2,l=p=>(p-a)*s,c=p=>(p-o)*s,h=p=>p/s+a,u=p=>p/s+o,d=t.levels.length,f=n?n.elev:t.levels.map((p,w)=>w*4),x=n?n.top:d*4,b=p=>p.map((w,v)=>v%2?c(w):l(w)),m=new Gc({canvas:e,antialias:!0,powerPreference:"high-performance"}),g=Math.min(screen.width,screen.height)<500,C=Math.min(devicePixelRatio||1,2);m.setPixelRatio(C),m.shadowMap.enabled=!0,m.shadowMap.type=ar,m.shadowMap.autoUpdate=!1,m.toneMapping=ro,m.localClippingEnabled=!1;let P=new Hr,A=new gi(50,1,.3,2500),L=iv(),y=p=>new nn(p),_=(p,w={})=>new ui({map:p,vertexColors:!0,side:ni,...w}),E=new Gi({side:ai,depthWrite:!1,fog:!1,uniforms:{a:{value:y("#3f86cf")},b:{value:y("#dcebf3")},cl:{value:1}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;uniform float cl;varying vec3 v;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}void main(){vec3 d=normalize(v);float h=clamp(d.y,0.,1.);vec3 c=mix(b,a,pow(h,.55));if(d.y>.03){vec2 q=d.xz/(d.y+.12)*1.3;float f=0.,w=.5;for(int i=0;i<5;i++){f+=w*ns(q);q=q*2.03+vec2(1.7,9.2);w*=.5;}c=mix(c,mix(b,vec3(1.),.75),smoothstep(.48,.8,f)*smoothstep(.03,.25,d.y)*cl);}float s=max(dot(d,normalize(vec3(-.55,1.05,.42))),0.);c+=vec3(1.,.93,.8)*(pow(s,900.)*4.+pow(s,24.)*.12)*cl;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),k=new Ln(new $i(1800,24,12),E);P.add(k),P.fog=new Da("#dcebf3",260,1500);let D=new so("#fff1d8",2.9),W=new eo("#dcecff","#c9c0ae",2.05),J=Math.max(t.m,r*s);D.castShadow=!0,D.shadow.mapSize.set(g?2048:4096,g?2048:4096),D.position.set(-J*.55,J*1.05,J*.42),Object.assign(D.shadow.camera,{left:-J*.85,right:J*.85,top:J*.85,bottom:-J*.85,near:1,far:J*3}),D.shadow.bias=-6e-4,D.shadow.normalBias=.25,P.add(D,W);let G=new ea(m),j=new Hr;j.add(new Ln(new $i(50,16,8),E));let ct=new Ln(new Us(50,16),new vi({color:"#7d8272"}));ct.rotation.x=-Math.PI/2,ct.position.y=-4,j.add(ct);let yt=G.fromScene(j,.02).texture;G.dispose();let ot={lm:{value:null},wk:{value:.5},eL:{value:f},org:{value:new wn(l(0),c(0),1e3*s,r*s)}};function Et(p,w){return p.onBeforeCompile=v=>{Object.assign(v.uniforms,{lm:ot.lm,wk:ot.wk,eL:ot.eL,org:ot.org}),w&&(v.uniforms.eR={value:w.a},v.uniforms.eD={value:w.d}),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
wP=(modelMatrix*wq).xyz;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D lm;uniform float wk;uniform float eL[${d}];uniform vec4 org;`+(w?`uniform vec4 eR[${w.a.length}];uniform vec2 eD[${w.a.length}];`:"")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{int li=0;for(int i=0;i<${d};i++)if(wP.y>=eL[i]-.25)li=i;vec2 g=(wP.xz-org.xy)/org.zw;if(g.x>0.&&g.y>0.&&g.x<1.&&g.y<1.&&wP.y<${(x+.2).toFixed(1)}){vec4 q=texture2D(lm,(vec2(float(li-(li/4)*4),float(li/4))+clamp(g,.004,.996))*vec2(.25,${d>4?"0.5":"1."}));float ao=mix(q.b,1.,smoothstep(0.,1.4,wP.y-eL[li]));reflectedLight.indirectDiffuse*=mix(.5,1.,q.r)*ao;reflectedLight.directDiffuse*=mix(.7,1.,ao);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.84,.62)*q.g*wk*ao;}}`),w&&(v.fragmentShader=v.fragmentShader.replace("void main() {",`void main() {
for(int i=0;i<${w.a.length};i++){vec2 q=wP.xz-eR[i].xy;if(abs(dot(q,eD[i]))<eR[i].z&&abs(dot(q,vec2(-eD[i].y,eD[i].x)))<eR[i].w)discard;}`))},p.customProgramCacheKey=()=>"lit"+(w?w.a.length:0),p}let dt=(p,w)=>Et(_(p,w)),ht={wall:dt(L.concrete),tile:_(L.tile),paver:dt(L.paver),road:dt(L.road),grass:dt(L.grass),plain:dt(null),raw:dt(L.raw),brick:dt(L.brick),stone:dt(L.stone),cover:dt(L.cover),wood:dt(L.wood),ftile:dt(L.ftile),net:_(L.net,{transparent:!0,depthWrite:!1,opacity:.85}),vine:_(L.vine,{alphaTest:.35}),glow:new vi({vertexColors:!0,toneMapped:!1}),glass:new rr({color:"#a9c4cc",metalness:.55,roughness:.08,envMap:yt,envMapIntensity:.9,transparent:!0,opacity:.34,side:ni,depthWrite:!1})},Jt={walk:["raw","#cbc9c2"],road:["road","#83878a"],park:["raw","#a9aba8"],grass:["grass","#86a35c"]},re=t.levels.map((p,w)=>p.rooms.map((v,R)=>{let et=v[6]?v[6].slice():[v[1],v[2],v[1]+v[3],v[2],v[1]+v[3],v[2]+v[4],v[1],v[2]+v[4]];if(nv(et)<0){let pt=[];for(let ut=et.length-2;ut>=0;ut-=2)pt.push(et[ut],et[ut+1]);et=pt}let nt=et.filter((pt,ut)=>!(ut%2)),Mt=et.filter((pt,ut)=>ut%2),Q=v[1]+v[3]/2,V=v[2]+v[4]/2;return wi(et,Q,V)||(Q=nt.reduce((pt,ut)=>pt+ut)/nt.length,V=Mt.reduce((pt,ut)=>pt+ut)/Mt.length),{r:v,p:et,l:w,i:R,name:v[0]||(v[7]?"Unit "+v[7]:""),x:Q,y:V,bb:[Math.min(...nt),Math.min(...Mt),Math.max(...nt),Math.max(...Mt)],pav:n&&/^GP/.test(v[7]||""),kiosk:n&&/-K\d/.test(v[7]||"")}})),ze=t.levels.map((p,w)=>n?n.floors[w]:[[p.base||[0,0,1e3,0,1e3,p.h,0,p.h],[],"walk"]]),mt=(p,w,v)=>re[p].find(R=>w>=R.bb[0]&&w<=R.bb[2]&&v>=R.bb[1]&&v<=R.bb[3]&&wi(R.p,w,v)),Xt=(p,w,v)=>ze[p].some(R=>wi(R[0],w,v)&&!R[1].some(et=>wi(et,w,v)))||!!mt(p,w,v),ge=(p,w,v)=>{for(let R=p+1;R<d;R++)if(Xt(R,w,v))return f[R];return 0},Se=t.levels.map(()=>{let p=new Gn;return p.lid=new Gn,p.tags=new Gn,p.add(p.lid,p.tags),P.add(p),p}),ee=new Gn;P.add(ee);let Be=[],Sn=[],Ae=t.levels.map(()=>[]),Qe=[],ln=new Map;re.flat().forEach(p=>{p.r[0]&&!ln.has(p.r[0])&&(ln.set(p.r[0],Qe.length),Qe.push(p))});let bt=8,Yt=Math.max(1,Math.ceil(Math.max(1,Qe.length)/bt)),Ht=document.createElement("canvas");Ht.width=2048,Ht.height=Math.min(4096,Yt*48);let ve=256,jt=Ht.height/Yt,He=Ht.getContext("2d"),Ie=[["#1d2a35","#fff"],["#fff","#1d2a35"],["#12664f","#fff"],["#a3242b","#fff"],["#f4c63d","#2a2110"],["#25407a","#fff"],["#efe6d6","#5a3a22"],["#2b2b2b","#ffd98a"],["#e6772e","#fff"],["#5b3a78","#fff"]],rn=p=>{let w=7;for(let v of p)w=w*31+v.charCodeAt(0)>>>0;return w};Qe.forEach((p,w)=>{let v=w%bt*ve,R=(w/bt|0)*jt,[et,nt]=Ie[rn(p.r[0])%Ie.length];He.fillStyle=et,He.fillRect(v,R,ve,jt),He.fillStyle=nt,He.textAlign="center",He.textBaseline="middle";let Mt=jt*.62;He.font=`800 ${Mt}px system-ui,sans-serif`;let Q=He.measureText(p.r[0]).width;Q>ve-16&&(Mt*=(ve-16)/Q,He.font=`800 ${Mt}px system-ui,sans-serif`),He.fillText(p.r[0],v+ve/2,R+jt/2+1)});let an=new ws(Ht);an.colorSpace=$n,an.anisotropy=m.capabilities.getMaxAnisotropy();let gn=new vi({map:an,toneMapped:!1,side:ni}),z=new vi({map:an,toneMapped:!1,side:ni,polygonOffset:!0,polygonOffsetFactor:-4}),On=p=>{let w=p%bt/bt,v=1-(p/bt|0)/Yt;return[[w,v-1/Yt],[w+1/bt,v-1/Yt],[w+1/bt,v],[w,v]]},Ue=y("#fff"),un=(n?n.esc:[]).map(([p,w,v,R,et,nt])=>{let Mt=f[et]-f[R],Q=Mt/Math.tan(nt==="t"?.21:.55),V=v*Math.PI/180,pt=Math.cos(V),ut=Math.sin(V),Tt=l(p),Bt=c(w);return{f:R,t:et,rise:Mt,run:Q,dx:pt,dz:ut,an:V,x:Tt,z:Bt,lo:[Tt-pt*(Q/2+1),Bt-ut*(Q/2+1)],hi:[Tt+pt*(Q/2+1),Bt+ut*(Q/2+1)],w:nt==="t"?1.5:1.1,belt:nt==="t"}});function $t(p,w){let v=un.filter(R=>R.t===w);return!v.length||!p.onBeforeCompile?p:Et(p.clone(),{a:v.map(R=>{let et=-R.run/2+R.run*qn(1-2.6/R.rise,0,.5),nt=R.run/2-.15;return new wn(R.x+R.dx*(et+nt)/2,R.z+R.dz*(et+nt)/2,(nt-et)/2,R.w/2+.35)}),d:v.map(R=>new kt(R.dx,R.dz))})}let xn=t.levels.map(()=>[]),we=t.levels.map(()=>[]),Ce=(n?n.pav:[]).map(([p,w,v,R])=>({x:l(p),z:c(w),u:p,v:w,r:v*s,top:R})),I=(p,w,v,R)=>un.some(et=>{if(p<et.f||p>et.t)return!1;let nt=w-et.x,Mt=v-et.z;return Math.abs(nt*et.dx+Mt*et.dz)<et.run/2+2+R&&Math.abs(-nt*et.dz+Mt*et.dx)<et.w/2+.3+R}),M=(p,w,v)=>[0,1,2,3,4,5,6,7].map(R=>[p+Math.cos(R*Math.PI/4)*v,w+Math.sin(R*Math.PI/4)*v]),K=(p,w,v,R)=>!xn[p].some(et=>Math.hypot(et[0]-w,et[1]-v)<et[2]+R)&&!I(p,w,v,R)&&!mt(p,h(w),u(v))&&Xt(p,h(w),u(v))&&M(w,v,R).every(et=>!mt(p,h(et[0]),u(et[1]))&&Xt(p,h(et[0]),u(et[1])));for(let p of Ce){p.out=Math.min(p.r*1.34,...Ce.filter(w=>w!==p).map(w=>Math.hypot(w.x-p.x,w.z-p.z)-w.r-.5));for(let w=4;w<=Math.min(d-1,p.top+1);w++)for(;p.out>p.r*1.05&&M(p.x,p.z,p.out).some(v=>Xt(w,h(v[0]),u(v[1])));)p.out-=.15;for(let w=2;w<=p.top;w++)xn[w].push([p.x,p.z,p.out+.3])}let Dt=[];n&&t.levels.forEach((p,w)=>p.pins.forEach(v=>{if(v[0]!=="lift")return;let R=l(v[1]),et=c(v[2]),nt=Dt.find(Q=>Math.hypot(Q.x-R,Q.z-et)<7),Mt=nt&&K(w,nt.x,nt.z,1.3)?[nt.x,nt.z]:null;for(let Q=0;Q<9&&!Mt;Q+=.6)for(let V=0;V<12&&!Mt;V++){let pt=R+Math.cos(V*.524)*Q,ut=et+Math.sin(V*.524)*Q;K(w,pt,ut,1.3)&&(Mt=[pt,ut])}Mt&&(Dt.push({l:w,x:Mt[0],z:Mt[1]}),xn[w].push([Mt[0],Mt[1],1.7]))}));let wt=[];(n&&n.trees||[]).forEach((p,w)=>p.forEach(v=>{let R=l(v[0]),et=c(v[1]);if(!K(w,R,et,.5))return;let nt=8+(v[0]*7+v[1])%5;for(let Mt of[nt,10,8.5,7,5.6,4.4])for(let Q of[1,.8,.62]){let V=v[2]*s*Q,pt=f[w]+Mt,ut=!0;for(let Tt=w+1;Tt<d&&ut&&!(f[Tt]>pt+V);Tt++)Xt(Tt,h(R),u(et))?ut=!1:f[Tt]>pt-V*.8&&(ut=M(R,et,V*.95).every(Bt=>!Xt(Tt,h(Bt[0]),u(Bt[1]))));if(ut&&!Ce.some(Tt=>f[Math.min(d-1,Tt.top+1)]+2>pt-V*.8&&Math.hypot(Tt.x-R,Tt.z-et)<Tt.out+V*.9)&&!re[w].some(Tt=>!Tt.pav&&pt-V<f[w]+4&&Math.hypot(qn(h(R),Tt.bb[0],Tt.bb[2])-h(R),qn(u(et),Tt.bb[1],Tt.bb[3])-u(et))*s<V)){wt.push(Object.assign([R,f[w],et,V,w],{h:Mt})),xn[w].push([R,et,.5]),we[w].push([R,et,.24]);return}}}));let Rt=Wc(4242),Kt=new hs(1,1,1),vt=["#e9e6df","#dcd9d2","#e4ddd0","#d6dad8"].map(y),gt=y("#33383b"),Gt=y("#c9c6bf"),Ee=i.col.map(p=>y(p).lerp(y("#fff"),.45)),U=p=>/caf|coffee|kopi|tea|chagee|mixue|restor|kitchen|food|noodle|chicken|burger|pizza|bak|sushi|grill|bbq|nasi|mee|cuisine|dapur|zuby|rasa|botanist|thai|korean|cream|dessert|bistro|hot|brew|eat|luckin|barba|steak|western|juice|bubble/i.test(p)?"food":/salon|hair|barber|nail|beaut|spa|lash|cut|wellness|physio|massage/i.test(p)?"care":/mart|grocer|shop|pharm|watson|news|store|book|eco|optic|phone|talk|vape|mobile|gadget|fashion|cloth|pet/i.test(p)?"shop":/kinder|academy|school|music|learn|tuition|studio|art/i.test(p)?"class":/gym|fit|martial|pilates|yoga|dance/i.test(p)?"gym":"desk",xt=["#f3efe6","#efeeea","#e9e2d2","#e2e6e2","#f1e8dc"].map(y),Ft=["#5f7a68","#a8553f","#38434c","#c79a55","#7d8f9c","#e4dccb","#8a6a50"].map(y),Vt=y("#fff1cf"),ie=["#cfe08a","#b4cf7a","#dbe69c","#9fbd68"].map(y),ae={food:[["wood","#c79a6d"],["brick","#d8b8a6"],["ftile","#d9d4c8"],["wood","#8f6a4a"]],shop:[["ftile","#f0efea"],["raw","#d9d7d0"]],care:[["wood","#d8bd97"],["ftile","#efe9e2"]],gym:[["raw","#5a6064"],["wood","#c9a06a"]],class:[["wood","#dcc09a"],["ftile","#dfe8ea"]],desk:[["raw","#a7acaf"],["wood","#b99a77"],["ftile","#e4e4e0"]]},We=t.levels.map(()=>[]),Nt=t.levels.map(()=>[]);ht.dark=_(null),ht.inst=Et(new ui);let Ze=[];if((n&&t.levels[4]?t.levels[4].flats.find(p=>p[0]===2):null)&&Ce.length){let p=[Ce.reduce((v,R)=>v+R.x,0)/Ce.length,Ce.reduce((v,R)=>v+R.z,0)/Ce.length],w=Ce.slice().sort((v,R)=>Math.atan2(v.z-p[1],v.x-p[0])-Math.atan2(R.z-p[1],R.x-p[0]));w.forEach((v,R)=>{let et=w[(R+1)%w.length];Ze.push([v.x,v.z,et.x,et.z,1.1]);let nt=Math.hypot(v.x-p[0],v.z-p[1])||1;Ze.push([v.x,v.z,v.x+(v.x-p[0])/nt*16,v.z+(v.z-p[1])/nt*16,1])})}let oe=(p,w,v)=>{let R=v[2]-v[0],et=v[3]-v[1],nt=qn(((p-v[0])*R+(w-v[1])*et)/(R*R+et*et||1),0,1);return Math.hypot(p-v[0]-R*nt,w-v[1]-et*nt)},en=(p,w,v)=>p===2&&(Ze.some(R=>oe(w,v,R)<R[4]+.5)||Ce.some(R=>Math.hypot(R.x-w,R.z-v)<R.out+1.2)),Cn=[[262,512],[300,522],[345,508],[390,512],[430,500],[452,512]].map(p=>[l(p[0]),c(p[1])]),Ti=(p,w,v)=>Cn.some((R,et)=>et&&oe(p,w,[...Cn[et-1],...R])<.7+v),ra=n&&t.levels[2].flats.find(p=>p[0]===1);function aa(p,w){let v=p("stone"),R=y("#cfc8b8"),et=(V,pt)=>ra&&wi(ra[1],h(V),u(pt));for(let V of Ze){let pt=Math.hypot(V[2]-V[0],V[3]-V[1]),ut=(V[2]-V[0])/pt,Tt=(V[3]-V[1])/pt,Bt=V[4];for(let Le=0;Le<pt;Le+=1){let be=V[0]+ut*(Le+.5),ne=V[1]+Tt*(Le+.5);if(!et(be,ne))continue;let xe=[[Le,-Bt],[Le+1.02,-Bt],[Le+1.02,Bt],[Le,Bt]].map(ce=>[V[0]+ut*ce[0]-Tt*ce[1],V[1]+Tt*ce[0]+ut*ce[1]]);v.quad(...xe.map(ce=>[ce[0],w+.05,ce[1]]),[0,1,0],R,xe)}}for(let V of Ce)v.flat(Array.from({length:48},(pt,ut)=>ut%2?V.z+Math.sin((ut>>1)*Math.PI/12)*(V.out+1.1):V.x+Math.cos((ut>>1)*Math.PI/12)*(V.out+1.1)),[],w+.05,!0,R);let nt=new Ke,Mt=p("stone");for(let V=1;V<Cn.length;V++){let pt=Cn[V-1],ut=Cn[V],Tt=Math.hypot(ut[0]-pt[0],ut[1]-pt[1]),Bt=[-(ut[1]-pt[1])/Tt,(ut[0]-pt[0])/Tt],Le=be=>[[pt[0]-Bt[0]*be,pt[1]-Bt[1]*be],[ut[0]-Bt[0]*be,ut[1]-Bt[1]*be],[ut[0]+Bt[0]*be,ut[1]+Bt[1]*be],[pt[0]+Bt[0]*be,pt[1]+Bt[1]*be]];Mt.quad(...Le(.95).map(be=>[be[0],w+.03,be[1]]),[0,1,0],y("#8f8a7c"),Le(.95)),nt.quad(...Le(.62).map(be=>[be[0],w+.04,be[1]]),[0,1,0],Ue)}let Q=nt.mesh(new rr({color:"#4f7d80",roughness:.06,metalness:.5,envMap:yt,envMapIntensity:1.2}),!1,!0);Se[2].add(Q)}for(let p=0;p<d;p++){let w=Se[p],v=f[p],R=new Ke,et=new Ke,nt=new Ke,Mt=[new Ke,new Ke,new Ke,new Ke],Q=new Ke,V={},pt=[],ut=new Ke,Tt=new Ke,Bt=new Ke,Le=new Ke,be=new Ke,ne=[],xe=T=>V[T]||(V[T]=new Ke);for(let T of ze[p]){let[O,Y]=Jt[T[2]]||Jt.walk,X=b(T[0]),Ct=T[1].map(b);xe(O).flat(X,Ct,v-.02*ze[p].indexOf(T)*-1,!0,y(Y)),R.flat(X,Ct,v-.28,!1,Gt);for(let F of[X,...Ct])for(let it=0;it<F.length;it+=2){let at=(it+2)%F.length,N=Math.hypot(F[at]-F[it],F[at+1]-F[it+1])||1;R.quad([F[it],v-.28,F[it+1]],[F[at],v-.28,F[at+1]],[F[at],v,F[at+1]],[F[it],v,F[it+1]],[(F[at+1]-F[it+1])/N,0,(F[it]-F[at])/N],Gt)}}if(n&&(t.levels[p].flats||[]).forEach((T,O)=>{if(T[0]===2||T[0]===0||T[0]===3&&p>2)return;let[Y,X]=T[0]===1?Jt.grass:T[0]===3?Jt.park:Jt.walk;if(T[0]===1&&p!==2&&p!==4)return;let Ct=b(T[1]);if(/Barn/.test(T[2])){let F=Ct.filter((N,H)=>!(H%2)).reduce((N,H)=>N+H)/(Ct.length/2),it=Ct.filter((N,H)=>H%2).reduce((N,H)=>N+H)/(Ct.length/2),at=N=>Ct.map((H,q)=>q%2?it+(H-it)*N:F+(H-F)*N);xe("brick").flat(at(.92),[at(.84)],v+.055,!0,y("#e8c9ba")),xe("brick").flat(at(.62),[],v+.055,!0,y("#e8c9ba"));return}xe(T[0]===1?"cover":Y).flat(Ct,[],v+(p>2?.045:.015)+O*.004,!0,y(T[0]===1?"#d3dcb4":X))}),n&&p===2&&aa(xe,v),n&&n.lanes){for(let[T,O,Y]of n.lanes)if(T===p){let X=b(Y);for(let Ct=2;Ct<X.length;Ct+=2){let F=X[Ct-2],it=X[Ct-1],at=Math.hypot(X[Ct]-F,X[Ct+1]-it),N=(X[Ct]-F)/at,H=(X[Ct+1]-it)/at;for(let q=0;q<at;q+=1){let It=F+N*(q+.5),$=it+H*(q+.5),_t=O/2;if([-_t-.3,0,_t+.3].some(Ot=>mt(p,h(It-H*Ot),u($+N*Ot))||!Xt(p,h(It-H*Ot),u($+N*Ot))))continue;let St=(Ot,ue,Fe)=>{let fe=F+N*Ot,Ge=it+H*Ot;return[fe-H*ue,Fe,Ge+N*ue]},At=(Ot,ue,Fe,fe,Ge,st,Qt)=>{let Zt=[St(ue,fe,st),St(Fe,fe,st),St(Fe,Ge,st),St(ue,Ge,st)];xe(Ot).quad(...Zt,[0,1,0],Qt,Zt.map(Pt=>[Pt[0],Pt[2]]))};At("road",q,Math.min(at,q+1.05),-_t,_t,v+.05,y("#8a8d90"));for(let Ot of[-1,1])At("plain",q,Math.min(at,q+1.05),Ot*_t-.06,Ot*_t+.06,v+.06,y("#e9d38a"));q%5<2&&At("plain",q,q+1,-.06,.06,v+.06,Ue)}}}}if(n)for(let T of ze[p])for(let O of p>1?[T[0],...T[1]]:T[1])for(let Y=0;Y<O.length;Y+=2){let X=(Y+2)%O.length,Ct=l(O[Y]),F=c(O[Y+1]),it=l(O[X])-Ct,at=c(O[X+1])-F,N=Math.hypot(it,at);if(N<.3)continue;let H=Math.max(1,Math.round(N/2)),q=Math.atan2(at,it),It=0,$=0;for(let _t=0;_t<H;_t++){let St=_t/H,At=(_t+1)/H,Ot=(St+At)/2,ue=Ct+it*Ot,Fe=F+at*Ot,fe=[1,-1].map(De=>[ue+at/N*.45*De,Fe-it/N*.45*De]),Ge=fe.map(De=>Xt(p,h(De[0]),u(De[1])));if(fe.some(De=>mt(p,h(De[0]),u(De[1])))||Ge[0]&&Ge[1]||un.some(De=>(De.f===p||De.t===p)&&(Math.hypot(De.lo[0]-ue,De.lo[1]-Fe)<2.2&&De.f===p||Math.hypot(De.hi[0]-ue,De.hi[1]-Fe)<2.2&&De.t===p)))continue;let st=[Ct+it*St,F+at*St],Qt=[Ct+it*At,F+at*At],Zt=[at/N,0,-it/N],Pt=Ge[0]?-1:1;if(R.box(ue,Fe,N/H+.02,.16,q,v-.02,v+.2,Gt),ut.quad([st[0],v+.22,st[1]],[Qt[0],v+.22,Qt[1]],[Qt[0],v+1.08,Qt[1]],[st[0],v+1.08,st[1]],Zt,Ue),R.box(ue,Fe,N/H+.02,.06,q,v+1.08,v+1.14,gt),R.box(st[0],st[1],.06,.06,q,v+.2,v+1.1,gt),Ae[p].push([st[0],st[1],Qt[0],Qt[1]]),p>2){$=$*.7+Rt()*.45;let De=p===6?2.2:2.7;if($>.42&&!I(p-1,ue,Fe,.4)&&!I(p,ue,Fe,.4)&&![1.3,.7].some(pe=>mt(p-1,h(ue+Zt[0]*Pt*pe),u(Fe+Zt[2]*Pt*pe)))){let pe=Math.min(De,.7+$*2.3),Oe=.13*Pt,Me=Rt()*4,Te=ie[Rt()*4|0];Tt.quad([st[0]+Zt[0]*Oe,v+.3-pe,st[1]+Zt[2]*Oe],[Qt[0]+Zt[0]*Oe,v+.3-pe,Qt[1]+Zt[2]*Oe],[Qt[0]+Zt[0]*Oe,v+.3,Qt[1]+Zt[2]*Oe],[st[0]+Zt[0]*Oe,v+.3,st[1]+Zt[2]*Oe],Zt,Te,[[Me,.02],[Me+.9,.02],[Me+.9,1],[Me,1]])}}let de=ue-Zt[0]*Pt*.62,qe=Fe-Zt[2]*Pt*.62;if(It++%4===1){let De=ge(p,h(ue),u(Fe))||ge(p,h(de),u(qe));if(De&&K(p,ue-Zt[0]*Pt*.45,Fe-Zt[2]*Pt*.45,.25)){let pe=ue-Zt[0]*Pt*.45,Oe=Fe-Zt[2]*Pt*.45;R.box(pe,Oe,.5,.5,q,v,De-.28,y("#dbd9d3")),xn[p].push([pe,Oe,.5]),we[p].push([pe,Oe,.34])}}else if(p>1&&Rt()<.2&&K(p,de,qe,.34)&&K(p,de+it/N*.7,qe+at/N*.7,.3)&&K(p,de-it/N*.7,qe-at/N*.7,.3)){R.box(de,qe,1.5,.5,q,v,v+.52,y("#c4c3be"));for(let De of[-.45,0,.45])ne.push([de+it/N*De,v+.72+Rt()*.1,qe+at/N*De,.42+Rt()*.16]);xn[p].push([de,qe,.9]);for(let De of[-.45,.45])we[p].push([de+it/N*De,qe+at/N*De,.34])}}}for(let T of re[p]){if(T.pav)continue;let O=b(T.p),Y=O.length/2,X=ge(p,T.x,T.y),Ct=n&&!X?[...n.roofs.map(st=>[[st[0][0],st[0][1],st[0][2],st[0][3],st[0][6],st[0][7],st[0][4],st[0][5]].flat(),st[1]]),...n.caps.filter(st=>st[0]).map(st=>[st[0],st[1]])].find(st=>wi(st[0].length===4?st[0].flat():st[0],T.x,T.y)):null,F=T.kiosk?2.9:(X?X-v:Ct&&Ct[1]>v?Ct[1]-v:3.7)-.3,it=vt[T.i%4],at=U(T.r[0]||""),N=rn(T.r[0]||T.r[7]||"x"),H=!T.r[0],q=H?y("#b9b7b1"):xt[N%xt.length],It=H?q:Ft[(N>>>3)%Ft.length],$=[],_t=[];for(let st=0;st<Y;st++){let Qt=st*2,Zt=(st+1)%Y*2,Pt=O[Zt]-O[Qt],de=O[Zt+1]-O[Qt+1],qe=Math.hypot(Pt,de)||1;$.push([de/qe,-Pt/qe]),_t.push(qe)}let St=[];for(let st=0;st<Y;st++){let Qt=$[(st+Y-1)%Y],Zt=$[st],Pt=Math.max(.35,1+Qt[0]*Zt[0]+Qt[1]*Zt[1]);St.push(O[st*2]-(Qt[0]+Zt[0])/Pt*.09,O[st*2+1]-(Qt[1]+Zt[1])/Pt*.09)}let At=_t.map((st,Qt)=>{if(st<1.3)return 0;let Zt=Qt*2,Pt=(Qt+1)%Y*2,de=0,qe=0;for(let De of[.2,.5,.8]){let pe=h(O[Zt]+(O[Pt]-O[Zt])*De+$[Qt][0]*.7),Oe=u(O[Zt+1]+(O[Pt+1]-O[Zt+1])*De+$[Qt][1]*.7);mt(p,pe,Oe)||(de++,(p===0||Xt(p,pe,Oe))&&qe++)}return de<2?0:qe>1?2:1}),Ot=-1;At.forEach((st,Qt)=>{st===2&&(Ot<0||_t[Qt]>_t[Ot]&&_t[Ot]<5)&&(Ot=Qt)}),T.door=Ot,T.h=F;{let[st,Qt]=H?["raw","#aeaca6"]:ae[at][N%ae[at].length];xe(st).flat(St,[],v+.05,!0,y(Qt))}(!X||T.kiosk)&&Q.flat(O,[],v+F+.28,!0,T.kiosk?gt:y("#c4c3bd")),Q.flat(O,[],v+F,!1,vt[0]);for(let st=0;st<Y;st++){let Qt=st*2,Zt=(st+1)%Y*2,Pt=[O[Qt],O[Qt+1]],de=[O[Zt],O[Zt+1]],qe=[St[Qt],St[Qt+1]],De=[St[Zt],St[Zt+1]],pe=[$[st][0],0,$[st][1]],Oe=[-pe[0],0,-pe[2]],Me=_t[st],Te=At[st],Ve=(En,Vn,bn)=>[En[0]+(Vn[0]-En[0])*bn,En[1]+(Vn[1]-En[1])*bn],Pn=(En,Vn,bn,sn,si,pi,Mi)=>{let Oi=Ve(Pt,de,En),li=Ve(Pt,de,Vn),qs=Ve(qe,De,En),Ys=Ve(qe,De,Vn);Mi&&R.quad([Oi[0],bn,Oi[1]],[li[0],bn,li[1]],[li[0],sn,li[1]],[Oi[0],sn,Oi[1]],pe,si),Bt.quad([qs[0],bn,qs[1]],[Ys[0],bn,Ys[1]],[Ys[0],sn,Ys[1]],[qs[0],sn,qs[1]],Oe,pi),R.quad([Oi[0],sn,Oi[1]],[li[0],sn,li[1]],[Ys[0],sn,Ys[1]],[qs[0],sn,qs[1]],[0,1,0],si,[Oi,li,Ys,qs])},yi=(En,Vn)=>{let bn=Ve(Pt,de,En),sn=Ve(Pt,de,Vn);Ae[p].push([bn[0],bn[1],sn[0],sn[1]])};if(!Te){Pn(0,1,v,v+F,it,st%2?q:It,!1),yi(0,1);continue}let _n=v+(Te===2?Math.min(2.7,F*.8):F-.55),tn=v+(Te===2?.12:.95),An=Math.min(.12,.3/Me),Un=st===Ot?[.5-Math.min(.3,.75/Me),.5+Math.min(.3,.75/Me)]:null;Pn(0,An,v,_n,it,q,!0),Pn(1-An,1,v,_n,it,q,!0);let kn=Math.min(v+F,_n+1.05);Pn(0,1,_n,kn,Te===2&&T.r[0]?gt:it,q,!0),v+F+(X?0:.28)>kn&&Pn(0,1,kn,v+F+(X?0:.28),it,q,!0);let oi=(En,Vn)=>{Pn(En,Vn,v,tn,Te===2?gt:it,q,!0);let bn=Ve(Pt,de,En),sn=Ve(Pt,de,Vn);et.quad([bn[0],tn,bn[1]],[sn[0],tn,sn[1]],[sn[0],_n,sn[1]],[bn[0],_n,bn[1]],pe,Ue);let si=Math.max(1,Math.round((Vn-En)*Me/1.6));for(let pi=0;pi<=si;pi++){let Mi=Ve(bn,sn,pi/si);R.box(Mi[0],Mi[1],.06,.1,Math.atan2(de[1]-Pt[1],de[0]-Pt[0]),tn,_n,gt)}yi(En,Vn)};if(Un?(oi(An,Un[0]),oi(Un[1],1-An),yi(0,An),yi(1-An,1)):(oi(An,1-An),yi(0,1)),T.r[0]&&Te===2&&(st===Ot||Me>3.5)){let En=Math.max(.4,Math.min(.85,v+F-_n-.08)),Vn=Math.min(Me*.92,En*5.3),bn=Vn/5.3,sn=Ve(Pt,de,.5),si=(de[0]-Pt[0])/Me*Vn/2,pi=(de[1]-Pt[1])/Me*Vn/2,Mi=pe[0]*.08,Oi=pe[2]*.08,li=Math.min(_n+.06,v+F-bn);nt.quad([sn[0]+si+Mi,li,sn[1]+pi+Oi],[sn[0]-si+Mi,li,sn[1]-pi+Oi],[sn[0]-si+Mi,li+bn,sn[1]-pi+Oi],[sn[0]+si+Mi,li+bn,sn[1]+pi+Oi],pe,Ue,On(ln.get(T.r[0]))),R.box(sn[0]+pe[0]*.035,sn[1]+pe[2]*.035,Vn+.08,.07,Math.atan2(de[1]-Pt[1],de[0]-Pt[0]),li-.04,li+bn+.04,gt),be.box(sn[0]+pe[0]*.2,sn[1]+pe[2]*.2,Vn*.9,.05,Math.atan2(de[1]-Pt[1],de[0]-Pt[0]),li+bn+.06,li+bn+.1,Vt)}}let ue=(T.bb[2]-T.bb[0])*s,Fe=(T.bb[3]-T.bb[1])*s,fe=St.map((st,Qt)=>Qt%2?u(st):h(st)),Ge=(st,Qt,Zt,Pt,de)=>{let qe=Math.cos(Zt),De=Math.sin(Zt);return[[-1,-1],[1,-1],[1,1],[-1,1],[0,1],[0,-1],[1,0],[-1,0]].every(pe=>wi(fe,h(st+pe[0]*Pt*qe-pe[1]*de*De),u(Qt+pe[0]*Pt*De+pe[1]*de*qe)))};if(T.r[0]){let st=Ot>=0?[(O[Ot*2]+O[(Ot+1)%Y*2])/2,(O[Ot*2+1]+O[(Ot+1)%Y*2+1])/2,$[Ot][0],$[Ot][1]]:[l(T.x),c(T.y),0,1],Qt=Math.atan2(st[2],-st[3]),Zt=[[st[0],st[1],1.5],[st[0]-st[2]*1.5,st[1]-st[3]*1.5,.9]],Pt=(pe,Oe,Me,Te,Ve,Pn,yi)=>{let _n=Math.hypot(Ve,Pn);if(!Ge(Oe,Me,Te,Ve+.12,Pn+.12)||Zt.some(kn=>Math.hypot(kn[0]-Oe,kn[1]-Me)<kn[2]+_n*.92))return!1;Zt.push([Oe,Me,_n]),pt.push([pe,Oe,v+.05,Me,Te,yi??Rt(),T.i]);let tn=Math.cos(Te),An=Math.sin(Te),Un=Math.max(1,Math.round(Ve/Pn));for(let kn=0;kn<Un;kn++){let oi=Un===1?0:-Ve+Pn+(Ve-Pn)*2*kn/(Un-1);we[p].push([Oe+oi*tn,Me+oi*An,Math.min(Pn,Ve)*.95])}return!0};if(T.kiosk)Pt("till",l(T.x),c(T.y),Qt,.8,.3);else{let pe=0;for(;pe<24&&wi(fe,h(st[0]-st[2]*(pe+.5)),u(st[1]-st[3]*(pe+.5)));)pe+=.25;for(let Me of[pe-.45])if(!(Me>pe-1&&At.some((Te,Ve)=>Te&&Math.abs((st[0]-st[2]*pe-O[Ve*2])*$[Ve][0]+(st[1]-st[3]*pe-O[Ve*2+1])*$[Ve][1])<.5))&&Pt("rack",st[0]-st[2]*Me,st[1]-st[3]*Me,Qt+Math.PI,1.15,.2)){Pt("till",st[0]-st[2]*(Me-1.35),st[1]-st[3]*(Me-1.35),Qt,1.15,.32);break}else for(let Te of[.75,.6,.45])if(Pt("till",st[0]-st[2]*pe*Te,st[1]-st[3]*pe*Te,Qt,1.15,.32))break;for(let Me=0;Me<Y;Me++)if(!At[Me])for(let Te=1.2;Te<_t[Me]-1.1;Te+=2.3){if(Rt()<.35)continue;let Ve=Me*2,Pn=(Me+1)%Y*2,yi=Te/_t[Me],_n=O[Ve]+(O[Pn]-O[Ve])*yi-$[Me][0]*.42,tn=O[Ve+1]+(O[Pn+1]-O[Ve+1])*yi-$[Me][1]*.42,An=Math.atan2(-$[Me][1],-$[Me][0])-Math.PI/2;Pt(at==="shop"?"rack":at==="food"?"sofa":at==="care"?"care":"low",_n,tn,An,at==="care"?.7:1,.24)}let Oe={food:[1.2,.46],shop:[1,.38],care:[1,.5],gym:[.95,.65],class:[.7,.8],desk:[.7,.8]}[at];for(let Me=0,Te=0;Me<60&&Te<Math.min(16,ue*Fe/8);Me++){let Ve=l(T.bb[0])+Rt()*ue,Pn=c(T.bb[1])+Rt()*Fe;Pt(at,Ve,Pn,Qt+(at==="food"&&Rt()<.5?Math.PI/2:0),Oe[0],Oe[1])&&Te++}if(at==="food"&&Ot>=0&&p>1)for(let Me of[-2.6,2.6]){let Te=st[0]+st[2]*2.3-st[3]*Me,Ve=st[1]+st[3]*2.3+st[2]*Me;K(p,Te,Ve,1.25)&&!en(p,Te,Ve)&&(pt.push(["food",Te,v+.02,Ve,Qt,Rt(),-1],...ge(p,h(Te),u(Ve))?[]:[["shade",Te,v,Ve,0,Rt(),-1]]),xn[p].push([Te,Ve,1.5]),we[p].push([Te,Ve,.5],[Te+Math.cos(Qt)*.8,Ve+Math.sin(Qt)*.8,.3],[Te-Math.cos(Qt)*.8,Ve-Math.sin(Qt)*.8,.3]))}}let de=Math.cos(Qt),qe=Math.sin(Qt),De=v+F-.03;for(let pe=-40;pe<=40;pe+=3)for(let Oe=-40;Oe<=40;Oe+=3){let Me=l(T.x)+pe*de-Oe*qe,Te=c(T.y)+pe*qe+Oe*de;Me<l(T.bb[0])||Me>l(T.bb[2])||Te<c(T.bb[1])||Te>c(T.bb[3])||!Ge(Me,Te,Qt+Math.PI/2,.8,.25)||Le.box(Me,Te,1.3,.13,Qt+Math.PI/2,De-.05,De,Vt)}}if(T.r[0]){let st=ue>=Fe*.9,Qt=st?ue:Fe,Zt=st?Fe:ue,Pt=Math.min(Qt*.94,Zt*.62*5.3),de=Pt/5.3,qe=l(T.x),De=c(T.y),pe=v+F+.2,Oe=st?[[-Pt/2,de/2],[Pt/2,de/2],[Pt/2,-de/2],[-Pt/2,-de/2]]:[[de/2,Pt/2],[de/2,-Pt/2],[-de/2,-Pt/2],[-de/2,Pt/2]],Me=On(ln.get(T.r[0])),Te=Oe.map(Ve=>[qe+Ve[0],pe,De+Ve[1]]);Mt[st?0:2].quad(...Te,[0,1,0],Ue,Me),Mt[st?1:3].quad(...Te,[0,1,0],Ue,[Me[2],Me[3],Me[0],Me[1]])}}if(n&&p<2){let T=b(ze[p][0][0]);for(let O=0;O<T.length;O+=2){let Y=(O+2)%T.length,X=Math.hypot(T[Y]-T[O],T[Y+1]-T[O+1]),Ct=Math.max(1,Math.round(X/3)),F=[(T[Y+1]-T[O+1])/X,0,(T[O]-T[Y])/X];for(let it=0;it<Ct;it++){let at=$=>[T[O]+(T[Y]-T[O])*$-0,T[O+1]+(T[Y+1]-T[O+1])*$],N=at(it/Ct),H=at((it+1)/Ct),q=at((it+.5)/Ct);if(n.city&&p===0&&[[965,815],[100,740],[560,1520]].some($=>Math.hypot(q[0]-l($[0]),q[1]-c($[1]))<4.5)||[-1.5,1.5].some($=>mt(p,h(q[0]+F[0]*$),u(q[1]+F[2]*$))))continue;let It=Math.atan2(H[1]-N[1],H[0]-N[0]);R.box(q[0],q[1],X/Ct,.2,It,v,v+1.1,Gt),R.box(N[0],N[1],.5,.5,It,v,f[p+1]-.28,Gt);for(let $=0;$<5;$++)R.box(q[0],q[1],X/Ct,.06,It,v+1.5+$*.52,v+1.62+$*.52,y("#a08a6c"));Ae[p].push([N[0],N[1],H[0],H[1]])}}}if(n){let T=b(ze[p].map(N=>N[0]).flat()),O=T.filter((N,H)=>!(H%2)),Y=T.filter((N,H)=>H%2),X=Math.min(...O),Ct=Math.max(...O),F=Math.min(...Y),it=Math.max(...Y),at=p<2?8:5.2;for(let N=X+4;N<Ct;N+=at)for(let H=F+4;H<it;H+=at){let q=ge(p,h(N),u(H));if(!q||mt(p,h(N),u(H))||!Xt(p,h(N),u(H)))continue;p<2&&K(p,N,H,.8)&&(R.box(N,H,.62,.62,0,v,q-.28,y("#cfcdc7")),R.box(N,H,.66,.66,0,v+.1,v+1.2,y("#d9b23c")),xn[p].push([N,H,.7]),we[p].push([N,H,.44]));let It=N+(p<2?at/2:0);ge(p,h(It),u(H))===q&&!mt(p,h(It),u(H))&&!I(p,It,H,.8)&&M(It,H,.8).every($=>ge(p,h($[0]),u($[1]))===q&&!mt(p,h($[0]),u($[1])))&&(be.box(It,H,1.3,.14,p<2?Math.PI/2:0,q-.36,q-.29,Vt),We[p].push([It,H]))}}for(let T of t.levels[p].pins){let O=T[3]||"",Y=l(T[1]),X=c(T[2]);if(!(T[0]==="lift"&&n)){if(T[0]==="lift"){let Ct=Math.max(2.9,(f[p+1]||x)-v-.3);R.box(Y,X,2.3,2.3,0,v,v+Ct,y("#8f979b"));for(let F of[-1,1])for(let it of[-.42,.42])R.box(Y+it,X+F*1.17,.8,.05,0,v+.02,v+2.2,y("#cfd6d9"));Ae[p].push([Y-1.15,X-1.15,Y+1.15,X-1.15],[Y+1.15,X-1.15,Y+1.15,X+1.15],[Y+1.15,X+1.15,Y-1.15,X+1.15],[Y-1.15,X+1.15,Y-1.15,X-1.15])}else if(!/escal|travel/i.test(O)){R.box(Y,X,.08,.08,0,v,v+2.3,gt);let Ct=y(T[0]==="exit"?"#0f8a5f":T[0]==="wc"?"#1f6fd1":"#2b6f8f");if(R.box(Y,X,.8,.06,0,v+2.2,v+2.9,Ct),R.box(Y,X,.06,.8,0,v+2.2,v+2.9,Ct),T[0]==="stairs")for(let F=0;F<7;F++)R.box(Y+1+F*.32,X,.32,1.5,0,v,v+.18*(F+1),Gt)}}}for(let T of Dt.filter(O=>O.l===p)){let O=(ge(p,h(T.x),u(T.z))||v+3.4)-.28,Y=y("#5b6266");R.box(T.x,T.z,2.3,2.3,0,v,O,y("#d3d1cb"));for(let Ct of[-1,1]){for(let F of[-.36,.36])R.box(T.x+F,T.z+Ct*1.16,.7,.05,0,v+.02,v+2.15,y("#b9c1c5"));R.box(T.x,T.z+Ct*1.15,1.7,.05,0,v+2.15,v+2.3,Y),R.box(T.x+.95,T.z+Ct*1.17,.12,.05,0,v+1.05,v+1.3,y("#ffd98a"))}let X=1.15;Ae[p].push([T.x-X,T.z-X,T.x+X,T.z-X],[T.x+X,T.z-X,T.x+X,T.z+X],[T.x+X,T.z+X,T.x-X,T.z+X],[T.x-X,T.z+X,T.x-X,T.z-X])}{let T=Tt.mesh(ht.vine,!0,!0);T&&w.add(T);let O=ut.mesh(ht.net,!1,!1);O&&(O.renderOrder=2,w.add(O));let Y=Bt.mesh($t(ht.plain,p),!1,!0);Y&&w.add(Y);let X=Le.mesh(ht.glow,!1,!1);X&&w.lid.add(X);let Ct=be.mesh(ht.glow,!1,!1);Ct&&w.lid.add(Ct)}Nt[p].push(...ne),w.add(...[R.mesh($t(ht.wall,p)),...Object.entries(V).map(([T,O])=>O.mesh($t(ht[T],p),!1)),nt.mesh(gn,!1,!1)].filter(Boolean));let ce=et.mesh(ht.glass,!1,!1);ce&&(ce.renderOrder=3,w.add(ce));let Re=Q.mesh(ht.wall);Re&&w.lid.add(Re),Mt.forEach((T,O)=>{let Y=T.mesh(z,!1,!1);Y&&(Y.renderOrder=4,Y.way=O,Sn.push(Y),w.tags.add(Y))});let se=[],zt=(T,O,Y,X,Ct,F,it,at)=>{let N=Math.cos(T[4]),H=Math.sin(T[4]);se.push([T[1]+O*N-X*H,T[2]+Y+F/2,T[3]+O*H+X*N,T[4],Ct,F,it,at])},le=(T,O)=>O[T[5]*O.length|0],he=["#8a5a35","#b98a5b","#6b4a33"];for(let T of pt)if(T[0]==="till")zt(T,0,0,0,2.2,1.02,.56,le(T,["#8a5a35","#3a4247","#d9d2c4"])),zt(T,0,1.02,0,2.3,.05,.62,"#efece4"),zt(T,.55,1.07,0,.36,.28,.06,"#1b2024"),zt(T,-.5,1.07,0,.5,.2,.34,"#cfd8da");else if(T[0]==="rack"){zt(T,0,0,0,2.2,2.05,.06,"#6b4a33");for(let O=0;O<4;O++){zt(T,0,.12+O*.5,.12,2.2,.04,.3,"#8a5a35");for(let Y=0;Y<6;Y++)zt(T,-.92+Y*.37,.16+O*.5,.12,.3,.2+(T[5]*97+Y*3+O*5|0)%4*.05,.22,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#efe6d6","#7a5a8a","#2f3a3f"][(T[5]*61+Y*2+O*3|0)%7])}}else if(T[0]==="sofa"){let O=le(T,["#6b4a3a","#3f5a4c","#8a3f35","#4a5568"]);zt(T,0,0,0,1.9,.44,.44,O),zt(T,0,.44,-.18,1.9,.5,.1,O)}else if(T[0]==="low")zt(T,0,0,0,1.9,.8,.42,"#ded8cb"),zt(T,0,.8,0,1.94,.04,.46,"#a9805a"),zt(T,-.5,.84,0,.3,.34,.2,"#5a7f52");else if(T[0]==="shade"){zt(T,0,0,0,.06,2.5,.06,"#3a3f42");for(let O=0;O<5;O++)zt(T,0,2.25+O*.09,0,2.5-O*.5,.1,2.5-O*.5,le(T,["#efe6d6","#d9713c","#4f7f66"]))}else if(T[0]==="food"){let O=le(T,he);zt(T,0,.7,0,.85,.06,.85,O),zt(T,0,0,0,.1,.7,.1,"#333");for(let Y of[-1,1])zt(T,Y*.75,0,0,.42,.45,.42,le(T,["#2f3a3f","#b5533c","#5c7a5a"])),zt(T,Y*.95,.45,0,.05,.45,.42,"#3a3030")}else if(T[0]==="shop"){zt(T,0,0,0,1.9,1.7,.5,"#e8e6e0");for(let O=0;O<3;O++)zt(T,0,.25+O*.5,0,1.8,.32,.6,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#d98aa8"][(T[5]*5+O|0)%5])}else T[0]==="care"?(zt(T,0,.35,0,.6,.15,.6,"#22262a"),zt(T,0,0,0,.12,.35,.12,"#999"),zt(T,-.28,.5,0,.1,.7,.55,"#22262a"),zt(T,1,.8,0,.06,1.2,.8,"#dfeaf0"),zt(T,.9,.7,0,.35,.06,.9,"#c9a882")):T[0]==="gym"?(zt(T,0,0,0,1.8,.06,1.2,"#28415c"),zt(T,0,.3,.2,.9,.12,.3,"#9c2f2f")):(zt(T,0,.68,0,1.3,.05,.65,le(T,["#d9c7a8","#efefec","#a9805a"])),zt(T,-.55,0,0,.06,.68,.55,"#666"),zt(T,.55,0,0,.06,.68,.55,"#666"),zt(T,0,.38,.7,.45,.08,.45,"#30363c"),zt(T,0,.46,.9,.45,.45,.06,"#30363c"),T[0]==="desk"&&zt(T,0,.73,-.1,.5,.34,.04,"#1b2024"));if(se.length){let T=new Ii(Kt,ht.inst,se.length),O=new dn,Y=new ei,X=Ne(0,1,0);se.forEach((Ct,F)=>{O.compose(Ne(Ct[0],Ct[1],Ct[2]),Y.setFromAxisAngle(X,-Ct[3]),Ne(Ct[4],Ct[5],Ct[6])),T.setMatrixAt(F,O),T.setColorAt(F,y(Ct[7]))}),T.receiveShadow=!0,w.add(T),Be.push([T,p,150])}}let oa=p=>{let w=Wc(p*991+5),v=[],R=[],et=[],nt=54;for(let Q=0;Q<nt;Q++){let V=w()*2-.75,pt=w()*Math.PI*2,ut=Math.sqrt(Math.max(.05,1-Math.min(1,V*V))),Tt=.55+w()*.42,Bt=Ne(Math.cos(pt)*ut*Tt,qn(V,-.6,1)*.62*Tt,Math.sin(pt)*ut*Tt),Le=Ne(w()-.5,w()-.5,w()-.5).normalize(),be=Ne(w()-.5,w()-.5,w()-.5).cross(Le).normalize(),ne=.3+w()*.16,xe=Bt.clone().add(Ne(0,.35,0)).normalize();for(let[ce,Re]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let se=Bt.clone().addScaledVector(Le,ce*ne).addScaledVector(be,Re*ne);v.push(se.x,se.y,se.z),R.push(xe.x,xe.y,xe.z),et.push((ce+1)/2,(Re+1)/2)}}let Mt=new Jn;return Mt.setAttribute("position",new cn(v,3)),Mt.setAttribute("normal",new cn(R,3)),Mt.setAttribute("uv",new cn(et,2)),Mt},vo=[oa(1),oa(2),oa(3)],la=new er(.55,1,1,6);la.translate(0,.5,0);let Vi=new ui({map:L.leaf,alphaTest:.4,side:ni}),ca=new ui,ha=["#a9aeb2","#93a09a","#b79f8c","#a3a8b4","#6e5a48"].map(y);Vi.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let yo=["#6b9440","#527f36","#7fa548","#466f31","#8aa850","#5d8a45"].map(y),dr=[0,1].map(p=>{let w=Wc(p*77+9),v=[],R=[],et=[];for(let Mt=0;Mt<24;Mt++){let Q=w()*6.283,V=w()*1.3-.3,pt=Math.sqrt(Math.max(.1,1-V*V))*(.35+w()*.5),ut=Ne(Math.cos(Q)*pt,V*.7,Math.sin(Q)*pt),Tt=Ne(Math.cos(Q+1.57),w()-.5,Math.sin(Q+1.57)).normalize(),Bt=Ne(Math.cos(Q)*.5,.9,Math.sin(Q)*.5).normalize(),Le=p?.5:.36,be=ut.clone().add(Ne(0,.6,0)).normalize();for(let[ne,xe]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let ce=ut.clone().addScaledVector(Tt,ne*Le).addScaledVector(Bt,xe*Le);v.push(ce.x,Math.max(-.5,ce.y),ce.z),R.push(be.x,be.y,be.z),et.push((ne+1)/2,(xe+1)/2)}}let nt=new Jn;return nt.setAttribute("position",new cn(v,3)),nt.setAttribute("normal",new cn(R,3)),nt.setAttribute("uv",new cn(et,2)),nt}),Mo=[L.leaf,L.big].map(p=>{let w=new ui({map:p,alphaTest:.4,side:ni});return w.onBeforeCompile=Vi.onBeforeCompile,w}),So=["#7fa84e","#5f8a3c","#94b85c","#4f7a38"].map(y);function Hs(p,w){let v=new dn,R=new ei,et=Ne(0,1,0);[0,1].forEach(nt=>{let Mt=p.filter((V,pt)=>pt%5<2?nt:!nt);if(!Mt.length)return;let Q=new Ii(dr[nt],Mo[nt],Mt.length);Mt.forEach((V,pt)=>{v.compose(Ne(V[0],V[1],V[2]),R.setFromAxisAngle(et,pt*1.7),Ne(V[3],V[3],V[3])),Q.setMatrixAt(pt,v),Q.setColorAt(pt,So[pt%4])}),Q.receiveShadow=!0,w.add(Q)})}function bo(p,w,v=!0){if(!p.length)return;let R=new dn,et=new ei,nt=Ne(0,1,0),Mt=new Ii(la,ca,p.length);p.forEach((Q,V)=>{let pt=Q.h||Q[3]*1.9,ut=Q.h?.13+Q[3]*.02:Q[3]*.055+.03;R.compose(Ne(Q[0],Q[1],Q[2]),et.setFromAxisAngle(nt,V),Ne(ut,pt,ut)),Mt.setMatrixAt(V,R),Mt.setColorAt(V,Q.h?ha[V%4]:ha[4])}),Mt.castShadow=v,w.add(Mt),vo.forEach((Q,V)=>{let pt=p.filter((Tt,Bt)=>Bt%3===V);if(!pt.length)return;let ut=new Ii(Q,Vi,pt.length);pt.forEach((Tt,Bt)=>{R.compose(Ne(Tt[0],Tt[1]+(Tt.h||Tt[3]*2),Tt[2]),et.setFromAxisAngle(nt,Bt*2.4),Ne(Tt[3],Tt[3]*(.95+Rt()*.3),Tt[3])),ut.setMatrixAt(Bt,R),ut.setColorAt(Bt,yo[Rt()*6|0])}),ut.castShadow=v,ut.receiveShadow=!0,w.add(ut)})}for(let p=0;p<d;p++){let w=wt.filter(v=>v[4]===p);if(bo(w,Se[p]),n&&w.length)for(let v of w)for(let R=0;R<(g?5:9);R++){let et=Rt()*7,nt=.8+Rt()*3.2,Mt=v[0]+Math.cos(et)*nt,Q=v[2]+Math.sin(et)*nt,V=.45+Rt()*.55;K(p,Mt,Q,V*.7)&&!en(p,Mt,Q)&&!(p===2&&Ti(Mt,Q,V))&&(t.levels[p].flats||[]).some(pt=>pt[0]===1&&!/Barn/.test(pt[2])&&wi(pt[1],h(Mt),u(Q)))&&(Nt[p].push([Mt,f[p]+V*.5,Q,V]),V>.7&&we[p].push([Mt,Q,V*.5]))}Hs(Nt[p],Se[p])}let ua=un.reduce((p,w)=>p+Math.ceil(w.run/.4)+1,0),ji=ua?new Ii(Kt,new ui({color:"#5c6468"}),ua):null;ji&&(ji.frustumCulled=!1,P.add(ji)),un.forEach(p=>{let w=new Gn,v=new Ke,R=new Ke,et=[-p.dz,0,p.dx],nt=(le,he,T)=>[p.x+p.dx*le+et[0]*he,T,p.z+p.dz*le+et[2]*he],Mt=f[p.f],Q=f[p.t],V=p.run/2,pt=p.w/2,ut=y("#aab2b5"),Tt=y("#1c1e20");v.quad(nt(-V,-pt-.15,Mt-.27),nt(-V,pt+.15,Mt-.27),nt(V,pt+.15,Q-.75),nt(V,-pt-.15,Q-.75),[-p.dx*.4,-.9,-p.dz*.4],y("#8b8f8e"));for(let le of[-1,1]){let he=le*(pt+.15),T=le*pt,O=[et[0]*le,0,et[2]*le];v.quad(nt(-V,he,Mt-.27),nt(V,he,Q-.75),nt(V,he,Q+.25),nt(-V,he,Mt+.25),O,ut),v.quad(nt(-V,he,Mt+.25),nt(V,he,Q+.25),nt(V,T,Q+.25),nt(-V,T,Mt+.25),[0,1,0],ut),v.quad(nt(-V,T,Mt),nt(V,T,Q),nt(V,T,Q+.25),nt(-V,T,Mt+.25),[-O[0],0,-O[2]],ut);let Y=le*(pt+.07);R.quad(nt(-V,Y,Mt+.25),nt(V,Y,Q+.25),nt(V,Y,Q+.95),nt(-V,Y,Mt+.95),O,Ue);for(let[X,Ct,F,it]of[[-V-1,-V,Mt,Mt],[-V,V,Mt,Q],[V,V+1,Q,Q]]){R.quad(nt(X,Y,F+.1),nt(Ct,Y,it+.1),nt(Ct,Y,it+.95),nt(X,Y,F+.95),O,Ue),v.quad(nt(X,Y-.05,F+1),nt(Ct,Y-.05,it+1),nt(Ct,Y+.05,it+1),nt(X,Y+.05,F+1),[0,1,0],Tt);for(let at of[-1,1])v.quad(nt(X,Y+at*.05,F+.92),nt(Ct,Y+at*.05,it+.92),nt(Ct,Y+at*.05,it+1),nt(X,Y+at*.05,F+1),[et[0]*at,0,et[2]*at],Tt)}}for(let[le,he]of[[-V-.5,Mt],[V+.5,Q]])v.quad(nt(le-.5,-pt,he+.03),nt(le+.5,-pt,he+.03),nt(le+.5,pt,he+.03),nt(le-.5,pt,he+.03),[0,1,0],y("#c3cacc"));w.add(v.mesh(ht.plain));let Bt=R.mesh(ht.glass,!1,!1);Bt.renderOrder=3,w.add(Bt),w.l=[p.f,p.t],p.g=w,P.add(w);let Le=-V+p.run*qn(1-2.6/p.rise,0,.5)-.1,be=pt+.42,ne=f[p.t],xe=new Ke,ce=new Ke,Re=(le,he)=>{let T=nt(le,he,0);return[T[0],T[2]]};for(let[le,he]of[[[Le,-be],[V-.1,-be]],[[Le,be],[V-.1,be]],[[Le,-be],[Le,be]]]){let T=Re(...le),O=Re(...he),Y=Math.hypot(O[0]-T[0],O[1]-T[1]),X=Math.atan2(O[1]-T[1],O[0]-T[0]);ce.quad([T[0],ne+.1,T[1]],[O[0],ne+.1,O[1]],[O[0],ne+1.05,O[1]],[T[0],ne+1.05,T[1]],[Math.sin(X),0,-Math.cos(X)],Ue),xe.box((T[0]+O[0])/2,(T[1]+O[1])/2,Y,.06,X,ne+1.05,ne+1.11,gt),xe.box((T[0]+O[0])/2,(T[1]+O[1])/2,Y,.1,X,ne,ne+.1,Gt);for(let Ct of[T,O])xe.box(Ct[0],Ct[1],.06,.06,X,ne,ne+1.08,gt);Ae[p.t].push([...T,...O])}let se=ce.mesh(ht.net,!1,!1);se.renderOrder=2,Se[p.t].add(se,xe.mesh(ht.plain));let zt=Math.min(V,-V+p.run*Math.min(1,2.85/p.rise));for(let le of[-pt-.2,pt+.2])Ae[p.f].push([...Re(-V-1,le),...Re(zt,le)]),Ae[p.t].push([...Re(V-.1,le),...Re(V+1,le)]);Ae[p.f].push([...Re(zt,-pt-.2),...Re(zt,pt+.2)])});let wo=new dn,To=new ei,Xc=new dn().makeScale(0,0,0);function Ws(p){if(!ji)return;let w=0;for(let v of un){let R=Math.ceil(v.run/.4)+1;To.setFromAxisAngle(Ne(0,1,0),-v.an);for(let et=0;et<R;et++){let nt=(et*.4+p*.5)%(R*.4),Mt=nt/v.run;!v.g.visible||Mt>1?ji.setMatrixAt(w++,Xc):(wo.compose(Ne(v.x+v.dx*(nt-v.run/2),f[v.f]+v.rise*Mt-(v.belt?.13:.16),v.z+v.dz*(nt-v.run/2)),To,Ne(v.belt?.41:.38,.2,v.w-.04)),ji.setMatrixAt(w++,wo))}}ji.instanceMatrix.needsUpdate=!0}Ws(0);let S=null,B=[],ft=new vi({color:"#f3f0e4"}),tt=[];function lt(p){let w=new Ke,v=new Ke,R=new Ke,et={},nt=y("#f3f3ee"),Mt=F=>et[F]||(et[F]=new Ke),Q=p.roads.map((F,it)=>{let at=b(F[4]),N=[];for(let $=0;$<at.length;$+=2)N.push([at[$],at[$+1]]);let H=0,q=[0];for(let $=1;$<N.length;$++)q.push(H+=Math.hypot(N[$][0]-N[$-1][0],N[$][1]-N[$-1][1]));let It=N.map(($,_t)=>{let St=N[Math.max(0,_t-1)],At=N[Math.min(N.length-1,_t+1)],Ot=Math.hypot(At[0]-St[0],At[1]-St[1])||1;return[-(At[1]-St[1])/Ot,(At[0]-St[0])/Ot]});return{i:it,n:F[0],w:F[1],lanes:F[2],one:F[3],P:N,at:q,L:H,nr:It}}),V=(F,it,at)=>{let N=1;for(;N<F.at.length-1&&F.at[N]<it;)N++;let H=qn((it-F.at[N-1])/(F.at[N]-F.at[N-1]||1),0,1),q=F.P[N-1],It=F.P[N],$=[F.nr[N-1][0]+(F.nr[N][0]-F.nr[N-1][0])*H,F.nr[N-1][1]+(F.nr[N][1]-F.nr[N-1][1])*H];return[q[0]+(It[0]-q[0])*H+$[0]*at,q[1]+(It[1]-q[1])*H+$[1]*at,Math.atan2(It[1]-q[1],It[0]-q[0])]},pt=(F,it,at,N=-1)=>Q.some(H=>H.i!==N&&H.P.some((q,It)=>{if(!It)return!1;let $=H.P[It-1],_t=q[0]-$[0],St=q[1]-$[1],At=qn(((F-$[0])*_t+(it-$[1])*St)/(_t*_t+St*St||1),0,1);return Math.hypot(F-$[0]-_t*At,it-$[1]-St*At)<H.w/2+at})),ut=(F,it,at,N,H,q,It=0,$=1e9)=>{for(let _t=1;_t<it.P.length;_t++){let St=it.P[_t-1],At=it.P[_t],Ot=it.nr[_t-1],ue=it.nr[_t],Fe=(Ge,st,Qt)=>[Ge[0]+st[0]*Qt,H,Ge[1]+st[1]*Qt],fe=[Fe(St,Ot,at),Fe(At,ue,at),Fe(At,ue,N),Fe(St,Ot,N)];F.quad(...fe,[0,1,0],q,fe.map(Ge=>[Ge[0],Ge[2]]))}},Tt=b(p.pave);w.flat(Tt,[],-.1,!0,y("#b9b5aa"));for(let[F,it]of p.land)Mt(it===1?"road":"grass").flat(b(F),[],it===0?-.085:-.1,!0,y(["#79a552","#c3a277","#b7b894"][it]));for(let F of Q){ut(w,F,-F.w/2-1.9,F.w/2+1.9,-.08,y("#c9c4b8")),ut(v,F,-F.w/2,F.w/2,-.055+F.i*.0015,y("#6c6f72"));let it=F.w/2,at=(F.w-.8)/F.lanes;for(let N=1;N<F.L-1;N+=2){let H=(q,It,$)=>{let _t=V(F,N,q),St=V(F,Math.min(F.L,N+It),q),At=(_t[0]+St[0])/2,Ot=(_t[1]+St[1])/2;if(pt(At,Ot,.6,F.i))return;let ue=[-Math.sin(_t[2])*$,Math.cos(_t[2])*$];R.quad([_t[0]-ue[0],-.015,_t[1]-ue[1]],[St[0]-ue[0],-.015,St[1]-ue[1]],[St[0]+ue[0],-.015,St[1]+ue[1]],[_t[0]+ue[0],-.015,_t[1]+ue[1]],[0,1,0],nt)};if(F.w>6&&(H(-it+.4,2.05,.06),H(it-.4,2.05,.06)),Math.round(N)%7<2)for(let q=1;q<F.lanes;q++)H(-it+.4+at*q,2.6,.07)}}let Bt=[l(p.lights[0]),c(p.lights[1])],Le=Q.filter(F=>F.w>10);for(let F of Le){let it=1e9,at=0;for(let _t=0;_t<F.L;_t+=2){let St=V(F,_t,0),At=Math.hypot(St[0]-Bt[0],St[1]-Bt[1]);At<it&&(it=At,at=_t)}F.stop=at-19;let N=V(F,F.stop+1.5,0),H=[Math.cos(N[2]),Math.sin(N[2])],q=[-H[1],H[0]],It=(_t,St,At,Ot)=>{let ue=(Fe,fe)=>[N[0]+H[0]*Fe+q[0]*fe,-.012,N[1]+H[1]*Fe+q[1]*fe];R.quad(ue(_t,At),ue(St,At),ue(St,Ot),ue(_t,Ot),[0,1,0],nt)};It(-.3,.2,-F.w/2+.5,F.w/2-.5);for(let _t=-F.w/2+.6;_t<F.w/2-.5;_t+=1.1)It(1.6,4.6,_t,_t+.55);let $=V(F,F.stop+2,-F.w/2-1.1);w.box($[0],$[1],.16,.16,0,-.1,5.6,gt),w.box($[0]+q[0]*2.2,$[1]+q[1]*2.2,.12,4.6,N[2],5.5,5.62,gt);for(let _t of[1.8,4.2])w.box($[0]+q[0]*_t,$[1]+q[1]*_t,.3,.38,N[2],4.7,5.5,y("#181b1d"));F.sig=[$[0]+q[0]*4.2-H[0]*.22,$[1]+q[1]*4.2-H[1]*.22]}let be=Le.map(F=>{let it=new Ln(new $i(.17,8,6),new vi({color:"#28d35c",toneMapped:!1}));return it.position.set(F.sig[0],5.2,F.sig[1]),P.add(it),it}),ne=new Ke,xe=new Ke,ce=p.near.map(F=>{let it=b(F[0]),at=it.length/2,N=F[1],H=[0,1,2,3].map(_t=>[it[_t*2],it[_t*2+1]]),q=[H.reduce((_t,St)=>_t+St[0],0)/4,H.reduce((_t,St)=>_t+St[1],0)/4];for(let _t=0;_t<at;_t++){let St=H[_t],At=H[(_t+1)%at],Ot=Ne((St[0]+At[0])/2-q[0],0,(St[1]+At[1])/2-q[1]).normalize();ne.quad([St[0],-.1,St[1]],[At[0],-.1,At[1]],[At[0],N,At[1]],[St[0],N,St[1]],[Ot.x,0,Ot.z],F[2]?y("#f0e6d2"):Ue),B.push([St[0],St[1],At[0],At[1]])}if(F[2]){let _t=Math.hypot(H[1][0]-H[0][0],H[1][1]-H[0][1])>=Math.hypot(H[2][0]-H[1][0],H[2][1]-H[1][1]),St=_t?H:[H[1],H[2],H[3],H[0]],At=St.map(pe=>[q[0]+(pe[0]-q[0])*1.08,q[1]+(pe[1]-q[1])*1.08]),Ot=(pe,Oe,Me)=>[pe[0]+(Oe[0]-pe[0])*Me,pe[1]+(Oe[1]-pe[1])*Me],ue=Ot(St[0],St[3],.5),Fe=Ot(St[1],St[2],.5),fe=Math.hypot(St[3][0]-St[0][0],St[3][1]-St[0][1]),Ge=Math.hypot(Fe[0]-ue[0],Fe[1]-ue[1]),st=Math.min(.45,fe/2/Ge),Qt=Ot(ue,Fe,st),Zt=Ot(ue,Fe,1-st),Pt=N+fe*.24,de=y("#b9694a"),qe=(pe,Oe)=>[pe[0],Oe,pe[1]],De=(pe,Oe)=>{let Me=Ne((pe[0]+Oe[0])/2-q[0],0,(pe[1]+Oe[1])/2-q[1]).normalize();return[Me.x*.45,.89,Me.z*.45]};xe.quad(qe(At[0],N),qe(At[1],N),qe(Zt,Pt),qe(Qt,Pt),De(At[0],At[1]),de),xe.quad(qe(At[2],N),qe(At[3],N),qe(Qt,Pt),qe(Zt,Pt),De(At[2],At[3]),de),xe.tri(qe(At[1],N),qe(At[2],N),qe(Zt,Pt),De(At[1],At[2]),[0,0],[fe,0],[fe/2,5],de),xe.tri(qe(At[3],N),qe(At[0],N),qe(Qt,Pt),De(At[3],At[0]),[0,0],[fe,0],[fe/2,5],de)}else w.flat(it,[],N,!0,y("#c9cac6")),w.box(q[0],q[1],5,4,.1,N,N+2.5,vt[1]);let It=H.map(_t=>_t[0]),$=H.map(_t=>_t[1]);return[Math.min(...It)-3,Math.min(...$)-3,Math.max(...It)+3,Math.max(...$)+3]}),Re=p.pave,se=p.land.map(F=>F[0]),zt=(F,it,at)=>!pt(F,it,at)&&!wi(Re,h(F),u(it))&&!ce.some(N=>F>N[0]-at&&F<N[2]+at&&it>N[1]-at&&it<N[3]+at),le=[],he=[];for(let F of Q)if(F.w>=8&&F.L>60)for(let it=4,at=0;it<F.L;it+=10.5,at++)for(let N of F.one&&F.w>10?[-1,1]:[-1,1]){let H=V(F,it+Rt()*3,N*(F.w/2+3.8));if(zt(H[0],H[1],1.6)&&!se.some((q,It)=>p.land[It][1]===0&&wi(q,h(H[0]),u(H[1])))&&le.push([H[0],-.1,H[1],1.9+Rt()*1.3]),at%3===1&&N<0){let q=V(F,it,-(F.w/2+1));pt(q[0],q[1],.4)||he.push([q[0],q[1],q[2]])}}for(let F of p.woods){let it=b(F),at=it.filter((St,At)=>!(At%2)),N=it.filter((St,At)=>At%2),H=Math.min(...at),q=Math.max(...at),It=Math.min(...N),$=Math.max(...N),_t=(q-H)*($-It)/(g?85:52);for(let St=0;St<_t;St++){let At=H+Rt()*(q-H),Ot=It+Rt()*($-It);wi(it,At,Ot)&&zt(At,Ot,4)&&le.push([At,-.1,Ot,2.6+Rt()*2.4])}}let T=b(p.pave),O=[l(513+(-113*.685+1.1)/.192),c(763+(213*.685+38.7)/.192)];le.push([O[0],-.1,O[1],6.5]),w.flat(Array.from({length:48},(F,it)=>it%2?O[1]+Math.sin((it>>1)*Math.PI/12)*17.5:O[0]+Math.cos((it>>1)*Math.PI/12)*17.5),[],-.03,!0,y("#8fae66"));let Y=new Gn;if(bo(le,Y,!0),P.add(Y),he.length){let F=new Ii(Kt,new ui({color:"#7c8488"}),he.length*2),it=new Ii(Kt,ft,he.length),at=new dn,N=new ei,H=Ne(0,1,0);he.forEach((q,It)=>{let $=[-Math.sin(q[2]),Math.cos(q[2])];N.setFromAxisAngle(H,-q[2]),at.compose(Ne(q[0],4.4,q[1]),N,Ne(.14,9,.14)),F.setMatrixAt(It*2,at),at.compose(Ne(q[0]+$[0]*1.2,8.9,q[1]+$[1]*1.2),N,Ne(.1,.1,2.5)),F.setMatrixAt(It*2+1,at),at.compose(Ne(q[0]+$[0]*2.2,8.82,q[1]+$[1]*2.2),N,Ne(.3,.08,.9)),it.setMatrixAt(It,at)}),P.add(F,it)}for(let F=0;F<p.stops.length;F+=2){let it=l(p.stops[F]),at=c(p.stops[F+1]),N=F?Math.PI/2:0;w.box(it,at,5,1.9,N,2.5,2.65,y("#2f7d6b")),w.box(it,at,3.6,.5,N,.35,.45,y("#a9805a"));for(let H of[-2.2,2.2])w.box(it+Math.cos(N)*H,at+Math.sin(N)*H,.1,.1,N,-.1,2.5,gt)}let X=new Set,Ct=[];for(let F of Q)if(F.n&&!(X.has(F.n)&&!/Bestari|Multimedia/.test(F.n))&&!Ct.some(it=>it[0]===F.n)){X.add(F.n),Ct.push([F.n]);let it=document.createElement("canvas");it.width=512,it.height=64;let at=it.getContext("2d");at.font="700 44px system-ui",at.textAlign="center",at.textBaseline="middle",at.lineWidth=9,at.lineJoin="round",at.strokeStyle="#ffffffe6",at.strokeText(F.n,256,33),at.fillStyle="#26323a",at.fillText(F.n,256,33);let N=new ws(it);N.colorSpace=$n,N.anisotropy=8;let H=new Ln(new sr(56,7),new vi({map:N,transparent:!0,depthWrite:!1,toneMapped:!1})),q=V(F,F.L*(/Sepang/.test(F.n)?.5:.56),0);H.rotation.set(-Math.PI/2,0,-q[2],"YXZ"),H.rotation.set(-Math.PI/2,0,0),H.rotateZ(-q[2]),H.position.set(q[0],.25,q[1]),H.renderOrder=5,H.an=q[2],tt.push(H),P.add(H)}return P.add(...[w.mesh(ht.wall),v.mesh(ht.road,!1),R.mesh(ht.plain,!1),ne.mesh(_(L.tower)),xe.mesh(ht.tile),...Object.entries(et).map(([F,it])=>it.mesh(ht[F],!1))].filter(Boolean)),{cars(F){let it=[];for(let q of Q)if(q.w>=7&&q.L>90&&q.i!==13)for(let It=0;It<q.lanes;It++){let $=(q.w-.8)/q.lanes,_t=!q.one&&It>=q.lanes/2,St=-q.w/2+.4+$*(It+.5),At=[];for(let Ot=Rt()*40;Ot<q.L-8;Ot+=26+Rt()*75)At.push({q,off:St,back:_t,s:Ot,v:9,top:(q.w>10?13:8)*(.8+Rt()*.35)});At.sort((Ot,ue)=>ue.s-Ot.s),At.forEach((Ot,ue)=>{Ot.row=At}),it.push(...At)}let at=F(it.map(()=>[0,-.05,0,0]),P);if(!at)return;let N=[...new Set(it.map(q=>q.row))];it.forEach((q,It)=>{q.i=It});let H=0;S=q=>{H=(H+q)%34;let It=$=>/Multimedia/.test($.n)?H<14:H>17&&H<31;be.forEach(($,_t)=>$.material.color.set(It(Le[_t])?"#28d35c":"#ff3b30"));for(let $ of N){$.sort((_t,St)=>St.s-_t.s);for(let _t=0;_t<$.length;_t++){let St=$[_t],At=St.q,Ot=_t?$[_t-1].s-7.5:1e9;At.stop>0&&!It(At)&&St.s<=At.stop-2.4&&(Ot=Math.min(Ot,At.stop-2.4));let ue=Ot-St.s,Fe=ue<1?0:Math.min(St.top,ue*.9);St.v+=qn(Fe-St.v,-9*q,3.5*q),ue<.4&&(St.v=0),St.s+=Math.max(0,St.v)*q,St.s>At.L-1&&$[$.length-1].s>14?(St.s=0,St.v=St.top):St.s>At.L-1&&(St.s=At.L-1);let fe=V(At,St.back?At.L-St.s:St.s,St.off);at(St.i,fe[0],-.05,fe[1],fe[2]+(St.back?Math.PI:0))}}at.done()},S(.02)}}}if(n){let p=new Ke,w=new Ke,v=new Ke,R=new Ke,et=y("#c27a56"),nt=y("#7a4a38");for(let[T,O]of n.roofs){let[Y,X,Ct,F]=T.map($=>[l($[0]),c($[1])]),it=($,_t)=>[($[0]+_t[0])/2,($[1]+_t[1])/2],at=it(Y,Ct),N=it(X,F),H=O+.35,q=O+3.3,It=($,_t)=>[$[0]+($[0]-_t[0])*.1,$[1]+($[1]-_t[1])*.1];for(let[$,_t]of[[It(Y,at),It(X,N)],[It(Ct,at),It(F,N)]]){let St=Math.hypot(_t[0]-$[0],_t[1]-$[1]),At=Math.hypot($[0]-at[0],$[1]-at[1]),Ot=Math.hypot(At,3.4),ue=Ne($[0]-at[0],0,$[1]-at[1]).normalize().multiplyScalar(.55);p.quad([$[0],H-.3,$[1]],[_t[0],H-.3,_t[1]],[N[0],q,N[1]],[at[0],q,at[1]],[ue.x,.83,ue.z],et,[[0,0],[St,0],[St,Ot],[0,Ot]]);let Fe=Math.max(1,Math.round(St/6.7));for(let fe=0;fe<=Fe;fe++){let Ge=fe/Fe,st=[$[0]+(_t[0]-$[0])*Ge,$[1]+(_t[1]-$[1])*Ge],Qt=[at[0]+(N[0]-at[0])*Ge,at[1]+(N[1]-at[1])*Ge],Zt=(_t[0]-$[0])/St*.16,Pt=(_t[1]-$[1])/St*.16;p.quad([st[0]-Zt,H-.22,st[1]-Pt],[st[0]+Zt,H-.22,st[1]+Pt],[Qt[0]+Zt,q+.1,Qt[1]+Pt],[Qt[0]-Zt,q+.1,Qt[1]-Pt],[ue.x,.83,ue.z],nt)}}for(let[$,_t,St]of[[Y,Ct,at],[X,F,N]]){let At=Ne($[1]-_t[1],0,_t[0]-$[0]).normalize();w.tri([$[0],H,$[1]],[_t[0],H,_t[1]],[St[0],q,St[1]],[At.x,0,At.z],[0,0],[8,0],[4,3],vt[0])}}for(let[T,O]of n.caps){if(!T)continue;let Y=b(T),X=Y.length/2,Ct=0,F=0;for(let it=0;it<X;it++)Ct+=Y[it*2]/X,F+=Y[it*2+1]/X;for(let it=0;it<X;it++){let at=[Y[it*2],Y[it*2+1]],N=(it+1)%X,H=[Y[N*2],Y[N*2+1]],q=Ne((at[0]+H[0])/2-Ct,0,(at[1]+H[1])/2-F).normalize().multiplyScalar(.5),It=Math.hypot(H[0]-at[0],H[1]-at[1]),$=[at[0],O-.2,at[1]],_t=[H[0],O-.2,H[1]];p.tri($,_t,[Ct,O+3.1,F],[q.x,.85,q.z],[0,0],[It,0],[It/2,6],et)}}{let T=n.canopy.map(N=>[l(N[0]),c(N[1])]),O=[T.reduce((N,H)=>N+H[0],0)/4,T.reduce((N,H)=>N+H[1],0)/4],Y=n.top+1.2,X=T.map(N=>[O[0]+(N[0]-O[0])*.52,O[1]+(N[1]-O[1])*.52]),Ct=y("#f4f3ee"),F=y("#2b2f32");for(let N=0;N<4;N++){let H=(N+1)%4,q=Ne((T[N][0]+T[H][0])/2-O[0],0,(T[N][1]+T[H][1])/2-O[1]).normalize().multiplyScalar(.4);w.quad([T[N][0],Y,T[N][1]],[T[H][0],Y,T[H][1]],[X[H][0],Y+4,X[H][1]],[X[N][0],Y+4,X[N][1]],[q.x,.9,q.z],Ct),w.quad([X[N][0],Y+3.2,X[N][1]],[X[H][0],Y+3.2,X[H][1]],[X[H][0],Y+4.3,X[H][1]],[X[N][0],Y+4.3,X[N][1]],[q.x*2.5,0,q.z*2.5],y("#59605f"));for(let It=0;It<4;It++){let $=It/4,_t=T[N][0]+(T[H][0]-T[N][0])*$,St=T[N][1]+(T[H][1]-T[N][1])*$,At=_t+(O[0]-_t)*.04,Ot=St+(O[1]-St)*.04,ue=!1;for(let Fe=0;Fe<14&&!ue;Fe++)ue=[4,5,6].every(fe=>!M(At,Ot,.55).some(Ge=>mt(fe,h(Ge[0]),u(Ge[1])))&&!I(fe,At,Ot,.5)),ue||(At+=(O[0]-At)*.06,Ot+=(O[1]-Ot)*.06);if(ue){w.box(At,Ot,.8,.8,0,f[4],Y+.3,y("#e9e7e1"));for(let st of[4,5,6])xn[st].push([At,Ot,.8]),we[st].push([At,Ot,.52]);let Fe=It/4,fe=[X[N][0]+(X[H][0]-X[N][0])*Fe,Y+3.5,X[N][1]+(X[H][1]-X[N][1])*Fe],Ge=[At,Y-.1,Ot];v.beam(Ge,fe,.22,F),v.beam([At,Y-1.3,Ot],[fe[0],fe[1]-1.4,fe[2]],.16,F);for(let st=.125;st<1;st+=.125){let Qt=[At+(fe[0]-At)*(st-.06),Y-1.3+3.5*(st-.06),Ot+(fe[2]-Ot)*(st-.06)],Zt=[At+(fe[0]-At)*st,Y-.1+3.6*st,Ot+(fe[2]-Ot)*st];v.beam(Qt,Zt,.09,F)}}}{let It=T[N],$=T[H],_t=.16;R.quad([It[0],Y-_t,It[1]],[$[0],Y-_t,$[1]],[X[H][0],Y+4-_t,X[H][1]],[X[N][0],Y+4-_t,X[N][1]],[-q.x,-.9,-q.z],y("#79828a"));for(let St=.1;St<1;St+=.15){let At=(Ot,ue)=>[Ot[0]+(ue[0]-Ot[0])*St,Y-_t-.1+4*St,Ot[1]+(ue[1]-Ot[1])*St];v.beam(At(It,X[N]),At($,X[H]),.1,F)}}}w.quad(...X.map(N=>[N[0],Y+4.3,N[1]]),[0,1,0],Ct,X);let it=new Ke;it.quad(...X.map(N=>[O[0]+(N[0]-O[0])*.8,Y+4.12,O[1]+(N[1]-O[1])*.8]),[0,-1,0],y("#dfeaf0"),X),R.quad(...X.map(N=>[N[0],Y+4.15,N[1]]),[0,-1,0],y("#5a6268"),X);let at=it.mesh(ht.glow,!1,!1);at.material=ht.sky2=ht.glow.clone(),ee.add(at)}{let T=n.glassbox.map(it=>[l(it[0]),c(it[1])]),O=f[5]+.3,Y=(it,at)=>[(it[0]+at[0])/2,(it[1]+at[1])/2],X=Y(T[0],T[1]),Ct=Y(T[3],T[2]),F=y("#5d6f82");p.quad([T[0][0],O,T[0][1]],[T[3][0],O,T[3][1]],[Ct[0],O+1.7,Ct[1]],[X[0],O+1.7,X[1]],[-.3,.9,0],F),p.quad([T[1][0],O,T[1][1]],[T[2][0],O,T[2][1]],[Ct[0],O+1.7,Ct[1]],[X[0],O+1.7,X[1]],[.3,.9,0],F)}ee.add(p.mesh(ht.tile),w.mesh(ht.wall),v.mesh(ht.dark,!1,!1),R.mesh(ht.dark,!1,!1));let Mt=new Ke,Q=new Ke,V=_(L.fins),pt=22,ut=0,Tt=document.createElement("canvas");Tt.width=768,Tt.height=512;{let T=Tt.getContext("2d");for(let O=0;O<6;O++){let Y=O%3*256,X=(O/3|0)*256;T.fillStyle="#5fae84",T.fillRect(Y,X,256,256),T.fillStyle="#eef2ee",T.font="800 150px system-ui",T.textAlign="center",T.textBaseline="middle",T.fillText("0"+(O+1),Y+136,X+140),T.save(),T.translate(Y+26,X+140),T.rotate(-Math.PI/2),T.font="800 34px system-ui",T.fillText("POD",0,0),T.restore()}}let Bt=new ws(Tt);Bt.colorSpace=$n;let Le=new Ke,be=new Ke;for(let[T,O]of n.towers){let Y=[0,1,3,2].map(N=>T[N]?[l(T[N][0]),c(T[N][1])]:0),X=[...Y].sort((N,H)=>0),Ct=[X.reduce((N,H)=>N+H[0],0)/4,X.reduce((N,H)=>N+H[1],0)/4];X.sort((N,H)=>Math.atan2(N[1]-Ct[1],N[0]-Ct[0])-Math.atan2(H[1]-Ct[1],H[0]-Ct[0]));let F=pt+O*3.1,it=N=>[Ct[0]+(N[0]-Ct[0])*.86,Ct[1]+(N[1]-Ct[1])*.86];for(let N=0;N<4;N++){let H=(N+1)%4,q=X[N],It=X[H],$=Ne((q[0]+It[0])/2-Ct[0],0,(q[1]+It[1])/2-Ct[1]).normalize();Mt.quad([q[0],pt,q[1]],[It[0],pt,It[1]],[It[0],pt+24.8,It[1]],[q[0],pt+24.8,q[1]],[$.x,0,$.z],Ue);let _t=it(q),St=it(It);Mt.quad([_t[0],pt+24.8,_t[1]],[St[0],pt+24.8,St[1]],[St[0],F,St[1]],[_t[0],F,_t[1]],[$.x,0,$.z],Ue);let At=Math.hypot(It[0]-q[0],It[1]-q[1]),Ot=Math.atan2(It[1]-q[1],It[0]-q[0]),ue=Math.max(2,Math.round(At/6.5));for(let Fe=0;Fe<=ue;Fe++){let fe=Fe/ue,Ge=q[0]+(It[0]-q[0])*fe,st=q[1]+(It[1]-q[1])*fe,Qt=1.5,Zt=.3;Q.beam([Ge+$.x*Qt,-.1,st+$.z*Qt],[Ge+$.x*Zt,pt,st+$.z*Zt],1.05,y("#d6d4cd")),we[0].push([Ge+$.x*Qt,st+$.z*Qt,.75])}if(Q.box((q[0]+It[0])/2+$.x*.3,(q[1]+It[1])/2+$.z*.3,At,1.2,Ot,pt-1.1,pt,y("#d6d4cd")),$.z>.5)for(let Fe=0;Fe<ue&&ut<6;Fe+=2){let fe=(Fe+.5)/ue,Ge=q[0]+(It[0]-q[0])*fe+$.x*2,st=q[1]+(It[1]-q[1])*fe+$.z*2,Qt=At/ue*.74,Zt=12+ut%2*1.5;be.box(Ge,st,Qt,3.2,Ot,Zt,Zt+3.6,y("#e2e0d9"));let Pt=Ge+$.x*1.64,de=st+$.z*1.64,qe=Math.cos(Ot),De=Math.sin(Ot),pe=qe*$.z-De*$.x>0?1:-1,Oe=(Ve,Pn)=>[Pt+qe*Ve*pe,Pn,de+De*Ve*pe],Me=ut%3/3,Te=1-(ut/3|0)/2;Le.quad(Oe(0,Zt+.5),Oe(Qt*.46,Zt+.5),Oe(Qt*.46,Zt+3),Oe(0,Zt+3),[$.x,0,$.z],Ue,[[Me,Te-.5],[Me+1/3,Te-.5],[Me+1/3,Te],[Me,Te]]),be.quad(Oe(-Qt*.45,Zt+.9),Oe(-.1,Zt+.9),Oe(-.1,Zt+3.2),Oe(-Qt*.45,Zt+3.2),[$.x,0,$.z],y("#52697a")),ut++}}Q.quad(...X.map(N=>[N[0],pt+24.8,N[1]]),[0,1,0],Gt,X),Q.quad(...X.map(N=>[N[0],pt,N[1]]),[0,-1,0],Gt,X);let at=X.map(it);Q.quad(...at.map(N=>[N[0],F,N[1]]),[0,1,0],Gt,at),Q.box(Ct[0],Ct[1],9,6,0,F,F+4,vt[1])}ee.add(Mt.mesh(V),Q.mesh(ht.wall),...[be.mesh(ht.dark),Le.mesh(new ui({map:Bt,side:ni}),!1)].filter(Boolean));for(let T of Ce){let O=T.r,Y=T.x,X=T.z,Ct=T.out,F=f[2],it=f[T.top+1],at=it+1.9,N=y("#4b5054"),H=y("#26292b"),q=(fe,Ge,st)=>[Y+Math.cos(Ge/st*6.2832)*fe,X+Math.sin(Ge/st*6.2832)*fe],It=fe=>fe<.5?O*1.08+(Ct-O*1.08)*Math.sin(fe*Math.PI):Ct-(Ct-O*.62)*Math.pow((fe-.5)*2,1.8),$=new Ke,_t=new Ke,St=new Ke,At=14,Ot=7;for(let fe=0;fe<At;fe++)for(let Ge=0;Ge<Ot;Ge++){let st=Ge/Ot,Qt=(Ge+1)/Ot,Zt=.35,Pt=(Te,Ve)=>{let Pn=q(It(Te),fe+Ve+Te*Zt,At);return[Pn[0],F+(at-F)*Te,Pn[1]]},de=Pt(st,0),qe=Pt(Qt,0),De=Pt(Qt,1),pe=Pt(st,1),Oe=Ne((de[0]+pe[0])/2-Y,0,(de[2]+pe[2])/2-X).normalize();$.beam(de,qe,.085,N),(Ge===3||Ge===Ot-1)&&$.beam(qe,De,.06,N),Ge&&_t.quad(de,pe,De,qe,[Oe.x,0,Oe.z],Ue);let Me=.18+st*.75;if(Ge&&Rt()<Me){let Te=Rt()*3;St.quad(de,pe,De,qe,[Oe.x,.3,Oe.z],[y("#a9b56a"),y("#8f9a55"),y("#c3a878"),y("#b8c47c")][Rt()*4|0],[[Te,.3],[Te+.8,.3],[Te+.8,.98],[Te,.98]])}}{let fe=Array.from({length:At*2},(Ge,st)=>q(It(1),st>>1,At)[st%2]);St.flat(fe,[],at,!0,y("#9a9a5c"))}let ue=new Gn;ue.add($.mesh(ht.dark));let Fe=_t.mesh(ht.net,!1,!1);Fe.renderOrder=2,ue.add(Fe,St.mesh(ht.vine)),Se[T.top].lid.add(ue);for(let fe=2;fe<=T.top;fe++){let Ge=new Gn,st=new Ke,Qt=new Ke,Zt=f[fe+1]-f[fe],Pt=f[fe],de=16,qe=Math.atan2(c(620)-X,l(400)-Y),De=Math.round((qe+6.2832)/6.2832*de)%de,pe=re[fe].find(_n=>_n.pav&&Math.hypot(_n.x-T.u,_n.y-T.v)<14),Oe=(_n,tn,An,Un,kn=st)=>kn.flat(Array.from({length:de*2},(oi,En)=>q(_n,En>>1,de)[En%2]),[],tn,An,Un),Me=new Ke;Oe(O,Pt+.1,!0,y("#b98f66"),Me),Ge.add(Me.mesh(ht.wood,!1)),Oe(O*1.06,Pt+Zt-.12,!1,y("#8f8a80"));for(let _n=0;_n<de;_n++){let tn=q(O*.96,_n,de),An=q(O*.96,_n+1,de),Un=q(O*1.08,_n,de),kn=q(O*1.08,_n+1,de),oi=Ne((tn[0]+An[0])/2-Y,0,(tn[1]+An[1])/2-X).normalize(),En=[oi.x,0,oi.z];st.beam([tn[0],Pt+.1,tn[1]],[tn[0],Pt+Zt-.1,tn[1]],.09,H),st.quad([Un[0],Pt+Zt-.3,Un[1]],[kn[0],Pt+Zt-.3,kn[1]],[kn[0],Pt+Zt+.06,kn[1]],[Un[0],Pt+Zt+.06,Un[1]],En,H),st.quad([Un[0],Pt-.04,Un[1]],[kn[0],Pt-.04,kn[1]],[kn[0],Pt+.1,kn[1]],[Un[0],Pt+.1,Un[1]],En,N),!(fe===2&&_n===De)&&(Qt.quad([tn[0],Pt+.15,tn[1]],[An[0],Pt+.15,An[1]],[An[0],Pt+Zt-.3,An[1]],[tn[0],Pt+Zt-.3,tn[1]],En,Ue),st.beam([tn[0],Pt+1.05,tn[1]],[An[0],Pt+1.05,An[1]],.05,H),Ae[fe].push([tn[0],tn[1],An[0],An[1]]))}let Te=q(O*.5,De+de/2,de),Ve=Math.atan2(Te[1]-X,Te[0]-Y)+Math.PI/2;st.box(Te[0],Te[1],O*.85,.55,Ve,Pt+.1,Pt+1.12,y("#7a5338")),st.box(Te[0],Te[1],O*.9,.62,Ve,Pt+1.12,Pt+1.17,y("#e9e5da")),we[fe].push([Te[0],Te[1],.55]);for(let _n of[-.42,.42]){let tn=q(O*.52,De+_n*de*.62,de);st.box(tn[0],tn[1],.7,.7,Ve,Pt+.78,Pt+.83,y("#a9805a")),st.box(tn[0],tn[1],.09,.09,Ve,Pt+.1,Pt+.78,H),st.box(tn[0]+Math.cos(Ve)*.62,tn[1]+Math.sin(Ve)*.62,.38,.38,Ve,Pt+.1,Pt+.54,y("#3a4247")),we[fe].push([tn[0],tn[1],.4])}let Pn=new Ke;for(let _n of[0,1.57])Pn.box(Y,X,O*.9,.06,_n,Pt+Zt-.42,Pt+Zt-.36,Vt);Ge.add(st.mesh(ht.plain),Pn.mesh(ht.glow,!1,!1));let yi=Qt.mesh(ht.glass,!1,!1);if(yi.renderOrder=3,Ge.add(yi),pe&&pe.r[0]){let _n=new Ke,tn=Math.min(3,O*.95),An=tn/5.3,Un=On(ln.get(pe.r[0]));for(let Vn of[0,de/4,de/2,de*3/4]){let bn=(De+.5+Vn)/de*6.2832,sn=Math.cos(bn),si=Math.sin(bn),pi=Y+sn*O*1.13,Mi=X+si*O*1.13;_n.quad([pi-si*tn/2,Pt+Zt-.62,Mi+sn*tn/2],[pi+si*tn/2,Pt+Zt-.62,Mi-sn*tn/2],[pi+si*tn/2,Pt+Zt-.62+An,Mi-sn*tn/2],[pi-si*tn/2,Pt+Zt-.62+An,Mi+sn*tn/2],[sn,0,si],Ue,Un)}let kn=_n.mesh(gn,!1,!1);Ge.add(kn);let oi=O*1.8,En=oi/5.3;for(let Vn of[0,1]){let bn=new Ke;bn.quad([Y-oi/2,Pt+3.3,X+En/2],[Y+oi/2,Pt+3.3,X+En/2],[Y+oi/2,Pt+3.3,X-En/2],[Y-oi/2,Pt+3.3,X-En/2],[0,1,0],Ue,Vn?[Un[2],Un[3],Un[0],Un[1]]:Un);let sn=bn.mesh(z,!1,!1);sn.renderOrder=4,sn.way=Vn,Sn.push(sn),Se[fe].tags.add(sn)}}Se[fe].add(Ge)}}let ne=new Ln(new Us(1500,48),new ui({map:L.grass.clone(),color:"#8aa564"}));ne.material.map.repeat.set(200,200),ne.rotation.x=-Math.PI/2,ne.position.y=-.12,ne.receiveShadow=!0,P.add(ne);let xe=lt(n.city),ce=new Yr;[[-2.1,.35],[2.1,.35],[2.15,.75],[1.95,.9],[1.15,1],[.55,1.48],[-1.15,1.48],[-1.85,1],[-2.15,.92]].forEach((T,O)=>O?ce.lineTo(...T):ce.moveTo(...T));let Re=new Ka(ce,{depth:1.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.08,bevelSegments:1});Re.translate(0,0,-.85);let se=["#d8dadb","#2c3035","#8b1f24","#e9e9e6","#3a5575","#7b8287"].map(y),zt=[[1.35,.32,0,.62,.62,1.9],[-1.35,.32,0,.62,.62,1.9],[-.3,1.22,0,1.6,.32,1.84],[.95,1.2,0,.1,.3,1.5],[-1.5,1.22,0,.1,.3,1.5]],le=(T,O)=>{if(!T.length)return;let Y=new Ii(Re,new rr({roughness:.35,metalness:.3,envMap:yt}),T.length),X=new Ii(Kt,new ui({color:"#1c2227"}),T.length*5),Ct=new dn,F=new dn,it=new ei,at=new ei;T.forEach((q,It)=>{Ct.compose(Ne(q[0],q[1],q[2]),it.setFromAxisAngle(Ne(0,1,0),-q[3]),Ne(1,1,1)),Y.setMatrixAt(It,Ct),Y.setColorAt(It,se[Rt()*6|0]),zt.forEach(($,_t)=>{F.compose(Ne($[0],$[1],$[2]),at,Ne($[3],$[4],$[5])),X.setMatrixAt(It*5+_t,F.premultiply(Ct))})}),Y.castShadow=!0,Y.receiveShadow=!0,O.add(Y,X),Y.castShadow=O!==P;let N=(q,It,$,_t,St)=>{Ct.compose(Ne(It,$,_t),it.setFromAxisAngle(Ne(0,1,0),-St),Ne(1,1,1)),Y.setMatrixAt(q,Ct),zt.forEach((At,Ot)=>{F.compose(Ne(At[0],At[1],At[2]),at,Ne(At[3],At[4],At[5])),X.setMatrixAt(q*5+Ot,F.premultiply(Ct))})};N.done=()=>{Y.instanceMatrix.needsUpdate=X.instanceMatrix.needsUpdate=!0},O===P&&(Y.frustumCulled=X.frustumCulled=!1);let H=Se.indexOf(O);return H>=0&&Be.push([Y,H,260],[X,H,260]),N},he=T=>{let O=new Ke,Y=[],X=t.levels[T].base||ze[T][0][0],Ct=b(X),F=Ct.filter((at,N)=>!(N%2)),it=Ct.filter((at,N)=>N%2);for(let at=Math.min(...F)+6;at<Math.max(...F)-4;at+=16)for(let N of[0,5.4])for(let H=Math.min(...it)+5;H<Math.max(...it)-4;H+=2.7){let q=Rt()>.52;if(!([[-3,-1.5],[3,-1.5],[3,1.5],[-3,1.5]].some(It=>{let $=h(at+N+It[0]),_t=u(H+It[1]);return!Xt(T,$,_t)||mt(T,$,_t)||(t.levels[T].flats||[]).some(St=>St[0]<2&&wi(St[1],$,_t))})||[-1.5,0,1.5].some(It=>xn[T].some($=>Math.hypot($[0]-at-N-It,$[1]-H)<$[2]+.75))||un.some(It=>Math.hypot(It.x-at-N,It.z-H)<It.run/2+4)||t.levels[T].pins.some(It=>Math.hypot(l(It[1])-at-N,c(It[2])-H)<4.5))){for(let It of[-1.35,1.35])O.box(at+N,H+It,4.8,.1,0,f[T]-.02,f[T]+.012,Ue);if(q){Y.push([at+N,f[T],H,N?Math.PI:0]);for(let It of[-1.5,0,1.5])we[T].push([at+N+It,H,.95])}}}return Se[T].add(O.mesh(ht.plain,!1)),Y};le(he(0),Se[0]),le(he(1),Se[1]),xe.cars(le)}else{let p=new Ln(new Us(J*6,48),new ui({color:"#93ab72"}));p.rotation.x=-Math.PI/2,p.position.y=-.4,p.receiveShadow=!0,P.add(p)}(function(){let w=g?256:384,v=g?420:640,R=4,et=d>4?2:1,nt=new Uint8Array(w*R*v*et*4),Mt=document.createElement("canvas");Mt.width=w,Mt.height=v;let Q=Mt.getContext("2d",{willReadFrequently:!0}),V=ne=>(ne-l(0))/(1e3*s)*w,pt=ne=>(ne-c(0))/(r*s)*v,ut=ne=>{ne.forEach((xe,ce)=>ce%2?0:ce?Q.lineTo(V(l(xe)),pt(c(ne[ce+1]))):Q.moveTo(V(l(xe)),pt(c(ne[ce+1])))),Q.closePath()},Tt=(ne,xe)=>{for(let ce=0;ce<2;ce++)for(let[Re,se,zt,le]of[[v,w,w,1],[w,v,1,w]])for(let he=0;he<Re;he++){let T=new Float32Array(se),O=he*zt,Y=0;for(let X=-xe;X<=xe;X++)Y+=ne[O+qn(X,0,se-1)*le];for(let X=0;X<se;X++)T[X]=Y/(xe*2+1),Y+=ne[O+Math.min(se-1,X+xe+1)*le]-ne[O+Math.max(0,X-xe)*le];for(let X=0;X<se;X++)ne[O+X*le]=T[X]}return ne},Bt=ne=>{let xe=Q.getImageData(0,0,w,v).data,ce=new Float32Array(w*v);for(let Re=0;Re<ce.length;Re++)ce[Re]=xe[Re*4];return ne?Tt(ce,ne):ce},Le=ne=>[...re[ne],...re.slice(0,ne).flat().filter(xe=>xe.h&&f[xe.l]+xe.h>f[ne]+.5)];for(let ne=0;ne<d;ne++){Q.fillStyle="#fff",Q.fillRect(0,0,w,v),Q.fillStyle="#000";for(let he=ne+1;he<d;he++)for(let T of ze[he])Q.beginPath(),ut(T[0]),T[1].forEach(ut),Q.fill("evenodd");for(let he of[...Le(ne),...re.slice(ne+1).flat()])Q.beginPath(),ut(he.p),Q.fill();n&&ne>3&&(Q.fillStyle="#0007",Q.beginPath(),ut(n.canopy.flat()),Q.fill());let xe=Bt(g?3:5);Q.fillStyle="#000",Q.fillRect(0,0,w,v);for(let he of Le(ne))Q.fillStyle=he.r[0]?"#c8c8c8":"#1c1c1c",Q.beginPath(),ut(he.p),Q.fill();let ce=ne<2?5:4;Q.fillStyle="#ffffff70";for(let he of We[ne])Q.beginPath(),Q.arc(V(he[0]),pt(he[1]),ce*w/(1e3*s)*.62,0,7),Q.fill();let Re=Bt(2);Q.fillStyle="#fff",Q.fillRect(0,0,w,v),Q.strokeStyle="#000",Q.lineWidth=g?1.3:1.9;for(let he of re[ne])Q.beginPath(),ut(he.p),Q.stroke();Q.fillStyle="#000";for(let he of we[ne])Q.beginPath(),Q.arc(V(he[0]),pt(he[1]),he[2]*w/(1e3*s),0,7),Q.fill();let se=Bt(1),zt=ne%4*w,le=(ne/4|0)*v;for(let he=0;he<v;he++)for(let T=0;T<w;T++){let O=he*w+T,Y=((le+he)*w*R+zt+T)*4;nt[Y]=xe[O],nt[Y+1]=Re[O],nt[Y+2]=90+se[O]*.647,nt[Y+3]=255}}let be=new js(nt,w*R,v*et);be.magFilter=be.minFilter=ri,be.needsUpdate=!0,ot.lm.value=be})();let te=()=>({x:0,y:x*.3,z:0,yaw:2.45,pitch:.62,d:J*1.3/Math.min(1,A.aspect*1.15)}),Wt=te(),Lt=te(),Ut="out",_e=null,ke=1,$e=1,qt=3,on=!1,Bn=!1,rt={x:0,z:0,l:0,y:0,yaw:0,pitch:0},je=null,zn=null,ye=new Set;function Dn(){let p=Ut==="in"?null:_e;Se.forEach((w,v)=>{w.visible=!ye.has(v)&&(p==null||v<=p);let R=p===v;w.lid.visible=!R,w.tags.visible=R}),ee.visible=p==null,un.forEach(w=>{w.g.visible=p==null?!ye.has(w.f):w.f<p||w.f===p,p!=null&&w.f===p&&(w.g.visible=!1)}),Ws(Zc),m.shadowMap.needsUpdate=!0,qt=3}function vn(){for(let[p,w,v]of Be)p.visible=Ut==="in"?Math.abs(w-rt.l)<(g?1:2):Wt.d<v&&(_e==null?w>1:w===_e);if(Ut==="in"){A.fov=68;let p=Math.min(1,Math.hypot(In[0],In[1])/3)*Eu,w=1.62+Math.sin(pa*2)*.028*p,v=Math.cos(pa)*.018*p;if(!Ro)A.position.set(rt.x+Math.cos(rt.yaw)*v,rt.y+w,rt.z-Math.sin(rt.yaw)*v);else{let R=Math.sin(rt.yaw),et=Math.cos(rt.yaw),nt=Math.cos(rt.pitch),Mt=Math.cos(rt.yaw)*.35,Q=-Math.sin(rt.yaw)*.35,V=.3;for(let pt=.3;pt<=3;pt+=.15){let ut=rt.x+(R*pt+Mt*Math.min(1,pt))*nt,Tt=rt.z+(et*pt+Q*Math.min(1,pt))*nt;if(da(rt.l,rt.x,rt.z,ut,Tt,.22)||!fr(rt.l,ut,Tt)&&mt(rt.l,h(rt.x),u(rt.z)))break;V=pt}A.position.set(rt.x+(R*V+Mt*Math.min(1,V))*nt,rt.y+qn(1.72-Math.sin(rt.pitch)*V,.3,2.45),rt.z+(et*V+Q*Math.min(1,V))*nt)}A.rotation.set(rt.pitch,rt.yaw,0,"YXZ")}else{A.fov=45;let p=Math.cos(Wt.pitch);A.position.set(Wt.x+Math.sin(Wt.yaw)*p*Wt.d,Math.max(.6,Wt.y+Math.sin(Wt.pitch)*Wt.d),Wt.z+Math.cos(Wt.yaw)*p*Wt.d),A.lookAt(Wt.x,Wt.y,Wt.z);let w=Math.cos(Wt.yaw)>=0,v=Math.sin(Wt.yaw)>=0;for(let R of Sn)R.visible=R.way===(R.way<2?w?0:1:v?2:3);for(let R of tt){let et=Math.cos(-R.an-Wt.yaw)>=0?0:Math.PI;R.rotation.set(-Math.PI/2,0,-R.an+et)}}tt.forEach(p=>{p.visible=Ut==="out"&&_e==null}),A.near=Ut==="in"?.08:Math.max(.3,Wt.d*.02),A.updateProjectionMatrix()}function ms(p,w){p===ke&&w===$e||(ke=p,$e=w,Xn.style.top=$e-142+"px",m.setSize(p,w,!0),A.aspect=p/w,qt=3,Ut&&$c())}let jn=J*3.2,ts=()=>{Lt.d=qn(Lt.d,8,jn),Lt.pitch=qn(Lt.pitch,.06,1.5),Lt.x=qn(Lt.x,-J*1.1,J*1.1),Lt.z=qn(Lt.z,-J*1.1,J*1.1)},yn={head:new $i(.115,16,12),body:new tr(.155,.3,4,12),limb:new tr(.052,.3,3,8),leg:new tr(.075,.34,3,8),foot:new hs(.1,.07,.24),hair:new $i(.124,16,10,0,6.2832,0,1.7),brim:new er(.2,.2,.02,18),cone:new nr(.15,.38,16),ear:new nr(.045,.1,8),cube:new hs(.21,.2,.2),ball:new $i(.17,18,14)};yn.leg.translate(0,-.24,0),yn.limb.translate(0,-.2,0);function gs(p,w,v){let R=new Gn,et=xe=>new ui({color:xe,transparent:!!v,opacity:v?.5:1}),nt=p==="wolf"?"#8c95a6":"#e09a4a",Mt=et(p==="robot"?"#b9c4d0":p==="wolf"||p==="cat"?nt:"#dba77f"),Q=et(w),V=et(p==="astro"?"#e6eaef":p==="robot"?"#7f8c9b":"#343b4c"),pt=et("#1f2329"),ut=(xe,ce,Re,se,zt,le)=>{let he=new Ln(ce,Re);return he.position.set(se,zt,le),he.castShadow=!1,xe.add(he),he},Tt=new Gn;R.add(Tt),ut(Tt,yn.body,Q,0,1.18,0).scale.set(1.15,1,.8),ut(Tt,yn.body,V,0,.97,0).scale.set(1.05,.45,.8);let Bt=new Gn;if(Bt.position.set(0,1.59,0),Tt.add(Bt),p==="robot"?ut(Bt,yn.cube,Mt,0,0,0):p==="astro"?(ut(Bt,yn.ball,et("#f4f6f9"),0,0,0),ut(Bt,yn.head,et("#24406b"),0,0,-.085)):ut(Bt,yn.head,Mt,0,0,0).scale.set(.92,1.12,1),ut(Bt,yn.limb,Mt,0,0,0).scale.set(1,.4,1),p==="explorer")ut(Bt,yn.brim,et("#b98a4a"),0,.07,0),ut(Bt,yn.hair,et("#cfa05a"),0,.06,0).scale.set(1,.8,1);else if(p==="knight")ut(Bt,yn.hair,et("#b9c4d0"),0,.01,0).scale.set(1.08,1.08,1.08),ut(Bt,yn.cone,Q,0,.24,.02).scale.set(.3,.6,.3);else if(p==="wizard")ut(Bt,yn.brim,et("#5b3a9e"),0,.07,0).scale.set(1.15,1,1.15),ut(Bt,yn.cone,et("#5b3a9e"),0,.26,0);else if(p==="ninja")ut(Bt,yn.hair,pt,0,.005,.012).scale.set(1.04,1.2,1.04);else if(p==="wolf"||p==="cat"){for(let xe of[-.06,.06])ut(Bt,yn.ear,Mt,xe,.15,0);ut(Bt,yn.head,et("#f2ede6"),0,-.04,-.085).scale.set(.45,.35,.5)}let Le=[],be=[];for(let xe of[-1,1]){let ce=new Gn;ce.position.set(xe*.085,.92,0),Tt.add(ce);let Re=ut(ce,yn.leg,V,0,0,0),se=new Gn;se.position.set(0,-.43,0),ce.add(se),ut(se,yn.leg,V,0,.02,0).scale.set(.85,.92,.85),ut(se,yn.foot,pt,0,-.45,-.05),Le.push([ce,se]);let zt=new Gn;zt.position.set(xe*.215,1.4,0),Tt.add(zt),ut(zt,yn.limb,Q,0,0,0);let le=new Gn;le.position.set(0,-.33,0),zt.add(le),ut(le,yn.limb,Mt,0,.05,0).scale.set(.82,.85,.82),be.push([zt,le])}let ne=new Ln(new Us(.3,20),new vi({color:"#000",transparent:!0,opacity:.28,depthWrite:!1}));return ne.rotation.x=-Math.PI/2,ne.position.y=.06,ne.renderOrder=1,R.add(ne),R.pose=(xe,ce)=>{Tt.position.y=Math.abs(Math.sin(xe))*.035*ce,Tt.rotation.y=Math.sin(xe)*.07*ce,Le.forEach(([Re,se],zt)=>{let le=xe+zt*Math.PI;Re.rotation.x=Math.sin(le)*.55*ce,se.rotation.x=-Math.max(0,Math.cos(le))*.85*ce}),be.forEach(([Re,se],zt)=>{let le=xe+(zt+1)*Math.PI;Re.rotation.x=Math.sin(le)*.5*ce,Re.rotation.z=(zt?1:-1)*.035,se.rotation.x=.25+Math.max(0,Math.sin(le))*.4*ce})},R.pose(0,0),R}let pn=p=>p.traverse(w=>{w.isMesh&&w.material.dispose()}),Nn=new Map,Ni=0;function Tn(){let p=i.people(),w=new Set;for(let v of p){if(Ut==="in"&&v.me&&!Ro)continue;w.add(v.id);let R=Nn.get(v.id),et=[v.look,v.c,v.n,v.say||"",v.dim,(Nn.get(v.id)||{}).tagOnly&&v.say].join("|");if(R||(R={s:new Oa(new Xr({transparent:!0,depthTest:!1,toneMapped:!1})),key:""},R.s.center.set(.5,.14),R.s.renderOrder=9,P.add(R.s),Nn.set(v.id,R)),R.key!==et){R.key=et;let ce=document.createElement("canvas");ce.width=256,ce.height=256;let Re=ce.getContext("2d");R.tagOnly||(Re.save(),Re.translate(128,218),Re.scale(3,3),Re.globalAlpha=v.dim?.5:1,i.chara(Re,v.look,v.c),Re.restore());let se=(zt,le,he,T,O)=>{Re.font=`700 ${O}px system-ui`;let Y=Re.measureText(zt).width;Y>232&&(Re.font=`700 ${O*232/Y}px system-ui`,Y=232),Re.fillStyle=he,Re.beginPath(),Re.roundRect(128-Y/2-11,le-O*.7,Y+22,O*1.4,O*.7),Re.fill(),Re.fillStyle=T,Re.textAlign="center",Re.textBaseline="middle",Re.fillText(zt,128,le+1)};se(v.n,238,"#fffffff0","#17251f",23),v.say&&se(v.say,R.tagOnly?192:24,"#17251f","#fff",24),R.s.material.map&&R.s.material.map.dispose(),R.s.material.map=new ws(ce),R.s.material.map.colorSpace=$n,R.s.material.needsUpdate=!0,qt=2}let nt=v.me&&Ut==="in",Mt=nt?Ne(rt.x,rt.y,rt.z):Ne(l(v.x),Xs(l(v.x),c(v.y))?0:f[v.l],c(v.y));R.at||(R.at=Mt.clone());let Q=performance.now(),V=Math.min(.1,(Q-(R.t||Q))/1e3);R.t=Q,(R.at.distanceTo(Mt)>12||Math.abs(R.at.y-Mt.y)>1.5&&!nt)&&R.at.copy(Mt);let pt=nt?1:1-Math.exp(-V*7),ut=R.at.x,Tt=R.at.z;R.at.lerp(Mt,pt);let Bt=Math.hypot(R.at.x-ut,R.at.z-Tt),Le=nt?Math.hypot(In[0],In[1]):V?Bt/V:0;if(R.amt=(R.amt||0)+(Math.min(1,Le/2.2)-(R.amt||0))*(1-Math.exp(-V*9)),R.ph=nt?pa:(R.ph||0)+Bt*2.1,nt)R.yaw=Co;else if(Bt>.002){let ce=Math.atan2(-(R.at.x-ut),-(R.at.z-Tt))-(R.yaw||0);ce=Math.atan2(Math.sin(ce),Math.cos(ce)),R.yaw=(R.yaw||0)+ce*(1-Math.exp(-V*8))}(Bt>1e-4||R.amt>.01)&&(qt=Math.max(qt,1));let be=A.position.distanceTo(R.at),ne=!ye.has(v.l)&&(Ut==="in"||_e==null||v.l<=_e),xe=ne&&be<45&&!(nt&&be<.9);if(xe&&(!R.g||R.gk!==v.look+v.c+v.dim)&&(R.g&&(P.remove(R.g),pn(R.g)),R.g=gs(v.look,v.c,v.dim),R.gk=v.look+v.c+v.dim,P.add(R.g)),R.g&&(R.g.visible=xe,xe&&(R.g.position.copy(R.at),R.g.rotation.y=R.yaw||0,R.g.pose(R.ph,R.amt))),R.s.position.copy(R.at),R.s.visible=ne&&!(nt&&!v.say),R.tagOnly=xe,xe){let ce=v.say?.36:.16,Re=Math.max(v.say?1.9:1,be*(v.say?.17:.13));R.s.material.map.repeat.set(1,ce),R.s.center.set(.5,0),R.s.position.y+=1.84,R.s.scale.set(Re,Re*ce,1)}else{R.s.material.map.repeat.set(1,1),R.s.center.set(.5,.14);let ce=Math.max(Ut==="in"?3.4:4,be*(Ut==="in"?.07:.13));R.s.scale.set(ce,ce,1)}R.p=v}for(let[v,R]of Nn)w.has(v)||(P.remove(R.s),R.g&&(P.remove(R.g),pn(R.g)),R.s.material.map.dispose(),R.s.material.dispose(),Nn.delete(v),qt=2)}let Rn=new Gn;{let p=new vi({color:"#e0362c",depthTest:!1,toneMapped:!1}),w=new Ln(new $i(.5,16,12),p),v=new Ln(new nr(.42,1.1,16),p);w.position.y=1.3,v.rotation.x=Math.PI,v.position.y=.55,w.renderOrder=v.renderOrder=8,Rn.add(w,v),Rn.visible=!1,P.add(Rn)}let Ui=n?ze[0][0][0]:null,Xs=(p,w)=>n&&Math.hypot(p,w)<330&&!wi(Ui,h(p),u(w)),fr=(p,w,v)=>Xt(p,h(w),u(v))||p===0&&Xs(w,v),da=(p,w,v,R,et,nt=.28)=>{let Mt=R-w,Q=et-v,V=Math.hypot(Mt,Q)||1,pt=R+Mt/V*nt,ut=et+Q/V*nt;for(let Tt of Au(p,w,v)[0]){let Bt=Tt[2]-Tt[0],Le=Tt[3]-Tt[1],be=pt-w,ne=ut-v,xe=be*Le-ne*Bt;if(Math.abs(xe)<1e-9)continue;let ce=((Tt[0]-w)*Le-(Tt[1]-v)*Bt)/xe,Re=((Tt[0]-w)*ne-(Tt[1]-v)*be)/xe;if(ce>=0&&ce<=1&&Re>=-.01&&Re<=1.01)return!0}return!1},Rs=.27,pr=4,wu=t.levels.map(()=>null),Tu=(p,w)=>(p+500)*1e3+w+500;function Au(p,w,v){let R=wu[p];if(!R){R=wu[p]=new Map;let et=(nt,Mt,Q,V,pt,ut)=>{for(let Tt=Math.floor((Math.min(nt,Q)-ut)/pr);Tt<=Math.floor((Math.max(nt,Q)+ut)/pr);Tt++)for(let Bt=Math.floor((Math.min(Mt,V)-ut)/pr);Bt<=Math.floor((Math.max(Mt,V)+ut)/pr);Bt++){let Le=Tu(Tt,Bt),be=R.get(Le);be||R.set(Le,be=[[],[]]),be[pt.length===4?0:1].push(pt)}};for(let nt of p===0?Ae[0].concat(B):Ae[p])et(nt[0],nt[1],nt[2],nt[3],nt,.5);for(let nt of we[p])et(nt[0],nt[1],nt[0],nt[1],nt,nt[2]+.5)}return R.get(Tu(Math.floor(w/pr),Math.floor(v/pr)))||[[],[]]}function fa(p,w,v){let R=0;for(let et=0;et<4;et++){let[nt,Mt]=Au(p,w,v),Q=!1;for(let V of nt){let pt=V[2]-V[0],ut=V[3]-V[1],Tt=qn(((w-V[0])*pt+(v-V[1])*ut)/(pt*pt+ut*ut||1),0,1),Bt=w-V[0]-pt*Tt,Le=v-V[1]-ut*Tt,be=Math.hypot(Bt,Le);be<Rs&&be>1e-6&&(w+=Bt/be*(Rs-be),v+=Le/be*(Rs-be),R=Math.max(R,Rs-be),Q=!0)}for(let V of Mt){let pt=w-V[0],ut=v-V[1],Tt=Math.hypot(pt,ut)||1e-6;Tt<V[2]+Rs&&(w+=pt/Tt*(V[2]+Rs-Tt),v+=ut/Tt*(V[2]+Rs-Tt),R=Math.max(R,V[2]+Rs-Tt),Q=!0)}if(!Q)break}return[w,v,R]}function Ao(p,w,v){for(let R=0;R<60;R+=.5)for(let et=0;et<(R?16:1);et++){let nt=et*Math.PI/8,Mt=w+Math.cos(nt)*R,Q=v+Math.sin(nt)*R;if(fr(p,Mt,Q)&&!I(p,Mt,Q,.1)&&fa(p,Mt,Q)[2]<.02&&(R>12||M(Mt,Q,1.5).filter(V=>fr(p,V[0],V[1])&&!da(p,Mt,Q,V[0],V[1])&&fa(p,V[0],V[1])[2]<.1).length>3))return[Mt,Q]}return[w,v]}let es=[0,0],Hi=new Set,In=[0,0],fi=[0,0],qc=0,pa=0,Zn=null,Eo=0,Ro=!1,ti=null,Co=0,Eu=1;try{matchMedia("(prefers-reduced-motion: reduce)").matches&&(Eu=0)}catch{}let _s=new Ln(new Qa(.28,.42,28),new vi({color:"#12a07a",transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));_s.rotation.x=-Math.PI/2,_s.visible=!1,_s.renderOrder=6,P.add(_s);function Ru(p){if(!Fi.size&&Math.abs(fi[0])+Math.abs(fi[1])>.002){rt.yaw+=fi[0]*p,rt.pitch=qn(rt.pitch+fi[1]*p,-1.2,1.2);let se=Math.exp(-p*7);fi[0]*=se,fi[1]*=se,qt=2}if(je){je.t+=p/je.dur;let se=Math.min(1,je.t),zt=je.e,le=je.up?se:1-se,he=[zt.lo[0]+(zt.hi[0]-zt.lo[0])*le,zt.lo[1]+(zt.hi[1]-zt.lo[1])*le],T=zt.run+2,O=qn((le*T-1)/zt.run,0,1),Y=1-Math.exp(-p*8);if(rt.x+=(he[0]-rt.x)*(se>.1?1:Y),rt.z+=(he[1]-rt.z)*(se>.1?1:Y),rt.y=f[zt.f]+zt.rise*O,In[0]=In[1]=0,se>=1){rt.l=je.up?zt.t:zt.f,rt.y=f[rt.l];let X=je.up?1:-1;[rt.x,rt.z]=Ao(rt.l,rt.x+zt.dx*X*1.1,rt.z+zt.dz*X*1.1),In[0]=zt.dx*X*1.5,In[1]=zt.dz*X*1.5,je=null,i.onLevel(rt.l),qc=0,Yc()}qt=2;return}if(ti){let se=1-Math.exp(-p*2.2),zt=ti[0]-rt.x,le=ti[1]-rt.z,he=Math.hypot(zt,le);if(he>.03&&(rt.x+=zt*se,rt.z+=le*se,pa+=he*se*2.1,Co=Math.atan2(-zt,-le),qt=2),ti[2]!=null){let T=ti[2]-rt.yaw;T=Math.atan2(Math.sin(T),Math.cos(T)),Math.abs(T)>.004&&(rt.yaw+=T*se,qt=2)}rt.y+=((Xs(rt.x,rt.z)?0:f[rt.l])-rt.y)*se}let w=es[0],v=es[1];(Hi.has("a")||Hi.has("arrowleft"))&&(w-=1),(Hi.has("d")||Hi.has("arrowright"))&&(w+=1),(Hi.has("w")||Hi.has("arrowup"))&&(v-=1),(Hi.has("s")||Hi.has("arrowdown"))&&(v+=1);let R=Math.hypot(w,v);R>1&&(w/=R,v/=R,R=1),R<.1&&(w=v=R=0),R&&(Zn=null,ti&&(ti=null,i.onSteer()));let et=R?(R<.92?.5+2.7*R*R:4.9)/R:0,nt=Math.cos(rt.yaw),Mt=Math.sin(rt.yaw),Q=(w*nt+v*Mt)*et,V=(-w*Mt+v*nt)*et;if(Zn){let se=Zn[0]-rt.x,zt=Zn[1]-rt.z,le=Math.hypot(se,zt);if(le<.25)Zn=null;else{let he=Math.min(3.2,le*2.5+.4);Q=se/le*he,V=zt/le*he}}let pt=1-Math.exp(-p*(R||Zn?9:13));In[0]+=(Q-In[0])*pt,In[1]+=(V-In[1])*pt;let ut=Math.hypot(In[0],In[1]);if(ut<.03&&(In[0]=In[1]=0,!R&&!Zn)){_s.visible=!1;return}gr=performance.now();let Tt=Math.max(1,Math.ceil(ut*p/.12)),Bt=rt.x,Le=rt.z,be=(se,zt)=>fr(rt.l,se,zt);for(let se=0;se<Tt;se++){let zt=In[0]*p/Tt,le=In[1]*p/Tt,he=!1;for(let[T,O]of[[zt,le],[zt,0],[0,le]]){if(Math.abs(T)+Math.abs(O)<1e-7)continue;let[Y,X]=fa(rt.l,rt.x+T,rt.z+O);if(be(Y,X)&&Math.hypot(Y-rt.x,X-rt.z)<.6&&!da(rt.l,rt.x,rt.z,Y,X,0)){rt.x=Y,rt.z=X,he=!0;break}}if(!he)break}let ne=Math.hypot(rt.x-Bt,rt.z-Le);if(p>0&&ne<ut*p*.5){let se=Math.max(.25,ne/(ut*p||1));In[0]*=se,In[1]*=se}Zn&&ne<.15*ut*p?(Eo+=p,Eo>.5&&(Zn=null)):Eo=0,pa+=ne*2.1;let xe=rt.l===0&&Xs(rt.x,rt.z)?-.05:f[rt.l];if(rt.y+=(xe-rt.y)*(1-Math.exp(-p*10)),ne>1e-4){let se=Math.atan2(-In[0],-In[1])-Co;se=Math.atan2(Math.sin(se),Math.cos(se)),Co+=se*(1-Math.exp(-p*10)),Yc()}_s.visible=!!Zn,Zn&&_s.position.set(Zn[0],f[rt.l]+.07,Zn[1]),qt=2;let ce=rt.x-Bt,Re=rt.z-Le;ut=ne;for(let se of un){if(ye.has(se.f)||ye.has(se.t))continue;let zt=rt.l===se.f,le=rt.l===se.t;if(!zt&&!le)continue;let he=zt?se.lo:se.hi,T=Math.hypot(he[0]-rt.x,he[1]-rt.z),O=(zt?1:-1)*(ce*se.dx+Re*se.dz)/(ut||1);if(T<.95&&O>.5){Zn=null,_s.visible=!1,je={e:se,up:zt,t:0,dur:(se.run+2)/2.4};break}}}function Yc(){let p=Date.now();p-qc>350&&(qc=p,i.onMove(rt.l,h(rt.x),u(rt.z)))}let Fi=new Map,Io=0,mr=null,Cu=0,Xn=document.createElement("div");Xn.style.cssText="position:fixed;right:22px;width:112px;height:112px;border-radius:50%;background:#ffffff40;border:2px solid #ffffffb0;touch-action:none;z-index:2;display:none",Xn.innerHTML='<i style="position:absolute;left:32px;top:32px;width:44px;height:44px;border-radius:50%;background:#fffffff0;box-shadow:0 1px 6px #0005"></i>',Xn.setAttribute("aria-label","Walk"),e.parentNode.insertBefore(Xn,e.nextSibling);let Iu=p=>{let w=Xn.getBoundingClientRect(),v=(p.clientX-w.left-56)/40,R=(p.clientY-w.top-56)/40,et=Math.hypot(v,R);et>1&&(v/=et,R/=et),es[0]=v,es[1]=R,Xn.firstChild.style.transform=`translate(${v*34}px,${R*34}px)`};Xn.onpointerdown=p=>{try{Xn.setPointerCapture(p.pointerId)}catch{}Xn.on=1,Iu(p)},Xn.onpointermove=p=>Xn.on&&Iu(p),Xn.onpointerup=Xn.onpointercancel=()=>{Xn.on=0,es[0]=es[1]=0,Xn.firstChild.style.transform=""};let Po=p=>{if(Ut!=="in"||/INPUT/.test(p.target.tagName))return;let w=p.key.toLowerCase();/^(w|a|s|d|arrow(up|down|left|right))$/.test(w)&&(p.type==="keydown"?Hi.add(w):Hi.delete(w),p.preventDefault())};addEventListener("keydown",Po),addEventListener("keyup",Po);let Pu=(p,w,v)=>{let R=new kt(p/ke*2-1,1-w/$e*2),et=new Jr;return et.setFromCamera(R,A),et.ray.intersectPlane(new Ri(Ne(0,1,0),-v),Ne(0,0,0))};e.onpointerdown=p=>{try{e.setPointerCapture(p.pointerId)}catch{}if(Fi.set(p.pointerId,[p.clientX,p.clientY]),Fi.size===1)Io=0,Cu=Date.now();else{Io=99;let[w,v]=[...Fi.values()];mr=[Math.hypot(w[0]-v[0],w[1]-v[1]),Math.atan2(v[1]-w[1],v[0]-w[0])]}},e.onpointermove=p=>{gr=performance.now();let w=Fi.get(p.pointerId);if(!w)return;let v=p.clientX-w[0],R=p.clientY-w[1];if(w[0]=p.clientX,w[1]=p.clientY,Io+=Math.abs(v)+Math.abs(R),qt=2,Ut==="in"){if(Fi.size===1){let et=performance.now(),nt=Math.max(8,et-(fi.t||0))/1e3;fi.t=et;let Mt=v*.0046,Q=R*.004;rt.yaw+=Mt,rt.pitch=qn(rt.pitch+Q,-1.2,1.2),fi[0]=fi[0]*.6+qn(Mt/nt,-5,5)*.4,fi[1]=fi[1]*.6+qn(Q/nt,-4,4)*.4,ti&&(ti[2]=null)}return}if(Fi.size===1&&!(p.buttons&2))Lt.yaw-=v*.0075,Lt.pitch+=R*.006;else{let et=Lt.d/$e*.85/Math.max(1,Fi.size),nt=Math.cos(Wt.yaw),Mt=Math.sin(Wt.yaw);if(Lt.x-=(v*nt+R*Mt)*et,Lt.z-=(-v*Mt+R*nt)*et,Fi.size===2&&mr){let[Q,V]=[...Fi.values()],pt=Math.hypot(Q[0]-V[0],Q[1]-V[1]),ut=Math.atan2(V[1]-Q[1],V[0]-Q[0]);Lt.d*=mr[0]/Math.max(20,pt);let Tt=ut-mr[1];Tt>Math.PI&&(Tt-=Math.PI*2),Tt<-Math.PI&&(Tt+=Math.PI*2),Lt.yaw+=Tt,mr=[pt,ut]}}ts()},e.onpointerup=e.onpointercancel=p=>{if(!Fi.delete(p.pointerId)||(mr=null,performance.now()-(fi.t||0)>60&&(fi[0]=fi[1]=0),p.type==="pointercancel"||Io>9||Fi.size||Date.now()-Cu>600))return;let w=e.getBoundingClientRect();Yf(p.clientX-w.left,p.clientY-w.top)},e.oncontextmenu=p=>p.preventDefault(),e.onwheel=p=>{p.preventDefault(),Ut==="out"&&(Lt.d*=Math.exp(p.deltaY*.0012),ts(),qt=2)};function Yf(p,w){let v=null,R=34;for(let[ut,Tt]of Nn)if(Tt.s.visible){let Bt=Tt.s.position.clone().add(Ne(0,Tt.s.scale.y*.28,0)).project(A);if(Bt.z>1)continue;let Le=Math.hypot((Bt.x+1)/2*ke-p,(1-Bt.y)/2*$e-w);Le<R&&(R=Le,v=ut)}if(v)return i.onPerson(v);if(Ut==="in"&&!je){let ut=Pu(p,w,f[rt.l]);if(ut&&Math.hypot(ut.x-rt.x,ut.z-rt.z)<22&&fr(rt.l,ut.x,ut.z)&&A.getWorldDirection(Ne(0,0,0)).dot(ut.clone().sub(A.position))>0){let[Tt,Bt]=fa(rt.l,ut.x,ut.z);if(!da(rt.l,rt.x,rt.z,Tt,Bt,0)){ti&&(ti=null,i.onSteer()),Zn=[Tt,Bt],Eo=0,gr=performance.now();return}}}if(Ut==="out"&&_e!=null){let ut=Pu(p,w,f[_e]);if(!ut)return;let Tt=h(ut.x),Bt=u(ut.z),Le=mt(_e,Tt,Bt);return Tt<0||Bt<0||Tt>1e3||Bt>r?void 0:i.onTap(_e,Tt,Bt,Le?Le.r:null,!0)}let et=new Jr;et.setFromCamera(new kt(p/ke*2-1,1-w/$e*2),A);let nt=[];Se.forEach((ut,Tt)=>{ut.visible&&ut.traverseVisible(Bt=>{Bt.isMesh&&!Bt.isInstancedMesh&&(Bt.lvl=Tt,nt.push(Bt))})});let Mt=et.intersectObjects(nt,!1)[0];if(!Mt)return;let Q=Mt.object.lvl,V=Mt.point.clone().addScaledVector(et.ray.direction,.4),pt=mt(Q,h(V.x),u(V.z));i.onTap(Q,h(V.x),u(V.z),pt?pt.r:null,!1)}let gr=0,Lo=0,Zc=0,Lu=0,Do=0,No=0,Du=!1,Zf=()=>Ut==="in"||Wt.d<75;function $c(){if(Ut==="in"&&(Xn.style.display="block"),vn(),Tn(),Rn.visible=!!zn&&(Ut==="in"||_e==null||zn[0]<=_e),Rn.visible){let p=Ne(l(zn[1]),f[zn[0]]+(Ut==="in"?2.6:3),c(zn[2])),w=Math.max(1,A.position.distanceTo(p)*.035);Rn.position.copy(p),Rn.scale.setScalar(w)}m.render(P,A)}function Nu(p){if(on||(requestAnimationFrame(Nu),Du))return;let w=Math.min(.1,(p-Lu)/1e3||0);if(Lu=p,!document.hidden){for(let v in Lt){let R=Lt[v]-Wt[v];Math.abs(R)>8e-4&&(Wt[v]+=R*Math.min(1,w*11),qt=Math.max(qt,1))}Ut==="in"&&Ru(w),S&&p-gr<25e3&&(Ut==="in"?rt.l<3||!0:Wt.d<420)&&(Lo+=w,Lo>.03&&(S(Math.min(.1,Lo)),Lo=0,qt=Math.max(qt,1))),Tn(),Zf()&&un.some(v=>v.g.visible)&&(Zc+=w,Ws(Zc),qt=Math.max(qt,1)),qt>0&&(qt--,$c(),No++,No>20&&(Do=Do*.95+w*.05,Do>.045&&C>1&&No>60&&(C=Math.max(1,C-.5),m.setPixelRatio(C),m.setSize(ke,$e,!0),No=0,Do=0)))}}function $f(p){Bn=p,D.intensity=p?.9:2.9,D.color.set(p?"#9db8ff":"#fff1d8"),W.intensity=p?1.25:2.05,W.color.set(p?"#5b76b5":"#dcecff"),W.groundColor.set(p?"#5a4a35":"#c9c0ae"),E.uniforms.a.value.set(p?"#050a1a":"#3f86cf"),E.uniforms.b.value.set(p?"#1d2b4a":"#dcebf3"),P.fog.color.set(p?"#1d2b4a":"#dcebf3"),ot.wk.value=p?1.5:.5,E.uniforms.cl.value=p?.12:1,ht.glass.emissive.set(p?"#c08a3a":"#000"),ht.sky2&&ht.sky2.color.set(p?"#1b2740":"#fff"),ft.color.set(p?"#ffe2a0":"#f3f0e4"),qt=3}let Uu={resize:ms,setNight:$f,render:$c,people:()=>{qt=2},steps:Ws,hold:p=>{Du=p},cam:()=>({...Wt,mode:Ut,lv:_e,eye:{...rt},ride:!!je}),info:()=>m.info.render,heavy(){let p=[];return P.traverse(w=>{if(w.isMesh){let v=w.geometry,R=(v.index?v.index.count:v.attributes.position.count)/3*(w.isInstancedMesh?w.count:1);p.push([Math.round(R/1e3),w.count||0,w.parent.type+Se.indexOf(w.parent),w.material.color&&w.material.color.getHexString()])}}),p.sort((w,v)=>v[0]-w[0]).slice(0,22)},drive:p=>S&&S(p),snap(){Object.assign(Wt,Lt)},view(p){Ro=p,qt=3},get third(){return Ro},clear:(p,w,v)=>fa(p,l(w),c(v)),solids:()=>({sol:xn,obs:we,walls:Ae,TR:wt,LIFTS:Dt,PAVS:Ce,ESC:un}),glide(p,w,v,R){Ut==="in"&&(p!==rt.l&&(rt.l=p,rt.y=f[p],Dn()),ti=[l(w),c(v),R],Zn=null,je=null,Math.hypot(ti[0]-rt.x,ti[1]-rt.z)>25&&(rt.x=ti[0],rt.z=ti[1]),gr=performance.now(),qt=2)},face(p,w){rt.yaw=p,rt.pitch=w||0,qt=2},orbit(p){Object.assign(Lt,p),ts(),qt=2},push(p,w){es[0]=p,es[1]=w},tick:Ru,hide(p){ye.clear(),p.forEach(w=>ye.add(w)),Dn()},level(p){_e=p,Ut==="in"?p!=null&&p!==rt.l&&(je=null,Zn=null,In[0]=In[1]=0,[rt.x,rt.z]=Ao(p,rt.x,rt.z),rt.l=p,rt.y=f[p],Yc()):p!=null&&(Lt.y=f[p],Lt.pitch<.85&&(Lt.pitch=1),Lt.d=Math.min(Lt.d,J*1.15/Math.min(1,A.aspect*1.15))),Dn()},whole(){_e=null,Ut==="in"&&Uu.leave(),Object.assign(Lt,te()),Dn()},zoom(p){Ut==="out"?(Lt.d/=p,ts()):A.fov/=p,qt=2},goTo(p,w,v){if(zn=[p,w,v],Ut==="in"){let[R,et]=Ao(p,l(w),c(v));rt.x=R,rt.z=et,rt.l=p,rt.y=f[p],je=null,Dn();return}_e=p,Object.assign(Lt,{x:l(w),y:f[p],z:c(v),d:34,pitch:.95}),ts(),Dn()},mark(p){zn=p,qt=2},enter(p,w,v){let R=mt(p,w,v),et=l(w),nt=c(v);if([et,nt]=Ao(p,et,nt),Object.assign(rt,{x:et,z:nt,l:p,y:f[p],pitch:-.02}),!(R&&R.door>=0)){let Mt=0;for(let Q=0;Q<16;Q++){let V=Q*Math.PI/8,pt=0;for(;pt<30&&fr(p,et-Math.sin(V)*pt,nt-Math.cos(V)*pt)&&!da(p,et,nt,et-Math.sin(V)*pt,nt-Math.cos(V)*pt);)pt+=1.5;pt>Mt&&(Mt=pt,rt.yaw=V)}}Ut="in",Zn=ti=null,In[0]=In[1]=0,Xn.style.display="block",Xn.style.top=$e-142+"px",je=null,Dn()},leave(){Ut="out",_s.visible=!1,ti=Zn=null,Xn.style.display="none",Hi.clear(),es[0]=es[1]=0,Object.assign(Lt,{x:rt.x,z:rt.z,y:f[rt.l],d:60,pitch:.9,yaw:rt.yaw}),Object.assign(Wt,{x:rt.x,z:rt.z,y:f[rt.l],d:12}),_e=rt.l,Dn()},get in(){return Ut==="in"},get lvl(){return Ut==="in"?rt.l:_e},close(){on=!0,removeEventListener("keydown",Po),removeEventListener("keyup",Po),Xn.remove(),P.traverse(p=>{p.geometry&&p.geometry.dispose(),p.material&&[].concat(p.material).forEach(w=>{w.map&&w.map.dispose(),w.dispose()})}),yt.dispose(),m.dispose(),m.forceContextLoss()}};return gr=performance.now(),Dn(),requestAnimationFrame(Nu),Uu}return ep(av);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
