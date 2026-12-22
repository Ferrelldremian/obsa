var Real3D=(()=>{var wf=Object.defineProperty;var J0=Object.getOwnPropertyDescriptor;var K0=Object.getOwnPropertyNames;var j0=Object.prototype.hasOwnProperty;var Q0=(i,t)=>{for(var e in t)wf(i,e,{get:t[e],enumerable:!0})},tm=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of K0(t))!j0.call(i,s)&&s!==e&&wf(i,s,{get:()=>t[s],enumerable:!(n=J0(t,s))||n.enumerable});return i};var em=i=>tm(wf({},"__esModule",{value:!0}),i);var ov={};Q0(ov,{open:()=>rv,openSoon:()=>av,works:()=>sv});var op=0,fu=1,lp=2;var ya=1,cp=2,uo=3,Wr=0,qi=1,Ri=2,va=0,po=1,uu=2,du=3,pu=4,hp=5;var Ma=100,fp=101,up=102,dp=103,pp=104,mp=200,gp=201,xp=202,_p=203,mu=204,gu=205,yp=206,vp=207,Mp=208,bp=209,Sp=210,wp=211,Tp=212,Ap=213,Ep=214,Ec=0,Rc=1,Cc=2,to=3,Pc=4,Ic=5,Lc=6,Dc=7,hh=0,Rp=1,Cp=2,sr=0,xu=1,_u=2,yu=3,yl=4,vu=5,Mu=6,bu=7;var Su=300,wr=301,Xr=302,vl=303,Ml=304,ha=1e3,hs=1001,Nc=1002,yi=1003,fh=1004;var wu=1005;var Wi=1006,Pp=1007;var ba=1008;var fs=1009,Tu=1010,Au=1011,mo=1012,uh=1013,Gs=1014,Ms=1015,Vs=1016,dh=1017,ph=1018,Sa=1020,Eu=35902,Ru=35899,Cu=1021,Pu=1022,Hs=1023,js=1026,rr=1027,mh=1028,gh=1029,qr=1030,xh=1031;var _h=1033,bl=33776,Sl=33777,wl=33778,Tl=33779,yh=35840,vh=35841,Mh=35842,bh=35843,Sh=36196,wh=37492,Th=37496,Ah=37488,Eh=37489,Al=37490,Rh=37491,Ch=37808,Ph=37809,Ih=37810,Lh=37811,Dh=37812,Nh=37813,Uh=37814,Fh=37815,Oh=37816,Bh=37817,zh=37818,kh=37819,Gh=37820,Vh=37821,Hh=36492,Wh=36494,Xh=36495,qh=36283,Yh=36284,El=36285,$h=36286;var Vo=2300,Uc=2301,Tc=2302,Qf=2303,tu=2400,eu=2401,nu=2402;var Ip=3200;var Rl=0,Lp=1,Tr="",oi="srgb",Ho="srgb-linear",Wo="linear",jn="srgb";var Ac=7680;var Dp=519,Np=512,Up=513,Fp=514,Iu=515,Op=516,Bp=517,Lu=518,Du=519,Nu=35044,Uu=35048;var Fu="300 es",Ts=2e3,eo=2001;function nm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var im={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(im.Float16Array=Float16Array);function sm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zp(){let i=Xo("canvas");return i.style.display="block",i}var bd={},no=null;function qo(...i){let t="THREE."+i.shift();no?no("log",t,...i):console.log(t,...i)}function kp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xn(...i){i=kp(i);let t="THREE."+i.shift();if(no)no("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fn(...i){i=kp(i);let t="THREE."+i.shift();if(no)no("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ks(...i){let t=i.join(" ");t in bd||(bd[t]=!0,xn(...i))}function Gp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vp={[Ec]:Ec,[Cc]:Lc,[Pc]:Pc,[to]:Ic,[Rc]:Rc,[Lc]:Cc,[Dc]:Dc,[Ic]:to},Qs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tf=Math.PI/180,Fc=180/Math.PI;function Yr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($i[i&255]+$i[i>>8&255]+$i[i>>16&255]+$i[i>>24&255]+"-"+$i[t&255]+$i[t>>8&255]+"-"+$i[t>>16&15|64]+$i[t>>24&255]+"-"+$i[e&63|128]+$i[e>>8&255]+"-"+$i[e>>16&255]+$i[e>>24&255]+$i[n&255]+$i[n>>8&255]+$i[n>>16&255]+$i[n>>24&255]).toLowerCase()}function Bn(i,t,e){return Math.max(t,Math.min(e,i))}function rm(i,t){return(i%t+t)%t}function Af(i,t,e){return(1-e)*i+e*t}function Zh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ae=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Bn(this.x,t.x,e.x),this.y=Bn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Bn(this.x,t,e),this.y=Bn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let h=n[s+0],f=n[s+1],u=n[s+2],g=n[s+3],m=r[a+0],v=r[a+1],y=r[a+2],L=r[a+3];if(g!==L||h!==m||f!==v||u!==y){let b=h*m+f*v+u*y+g*L;b<0&&(m=-m,v=-v,y=-y,L=-L,b=-b);let S=1-l;if(b<.9995){let D=Math.acos(b),H=Math.sin(D);S=Math.sin(S*D)/H,l=Math.sin(l*D)/H,h=h*S+m*l,f=f*S+v*l,u=u*S+y*l,g=g*S+L*l}else{h=h*S+m*l,f=f*S+v*l,u=u*S+y*l,g=g*S+L*l;let D=1/Math.sqrt(h*h+f*f+u*u+g*g);h*=D,f*=D,u*=D,g*=D}}t[e]=h,t[e+1]=f,t[e+2]=u,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],h=n[s+1],f=n[s+2],u=n[s+3],g=r[a],m=r[a+1],v=r[a+2],y=r[a+3];return t[e]=l*y+u*g+h*v-f*m,t[e+1]=h*y+u*m+f*g-l*v,t[e+2]=f*y+u*v+l*m-h*g,t[e+3]=u*y-l*g-h*m-f*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,f=l(n/2),u=l(s/2),g=l(r/2),m=h(n/2),v=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=m*u*g+f*v*y,this._y=f*v*g-m*u*y,this._z=f*u*y+m*v*g,this._w=f*u*g-m*v*y;break;case"YXZ":this._x=m*u*g+f*v*y,this._y=f*v*g-m*u*y,this._z=f*u*y-m*v*g,this._w=f*u*g+m*v*y;break;case"ZXY":this._x=m*u*g-f*v*y,this._y=f*v*g+m*u*y,this._z=f*u*y+m*v*g,this._w=f*u*g-m*v*y;break;case"ZYX":this._x=m*u*g-f*v*y,this._y=f*v*g+m*u*y,this._z=f*u*y-m*v*g,this._w=f*u*g+m*v*y;break;case"YZX":this._x=m*u*g+f*v*y,this._y=f*v*g+m*u*y,this._z=f*u*y-m*v*g,this._w=f*u*g-m*v*y;break;case"XZY":this._x=m*u*g-f*v*y,this._y=f*v*g-m*u*y,this._z=f*u*y+m*v*g,this._w=f*u*g+m*v*y;break;default:xn("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],f=e[2],u=e[6],g=e[10],m=n+l+g;if(m>0){let v=.5/Math.sqrt(m+1);this._w=.25/v,this._x=(u-h)*v,this._y=(r-f)*v,this._z=(a-s)*v}else if(n>l&&n>g){let v=2*Math.sqrt(1+n-l-g);this._w=(u-h)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+f)/v}else if(l>g){let v=2*Math.sqrt(1+l-n-g);this._w=(r-f)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(h+u)/v}else{let v=2*Math.sqrt(1+g-n-l);this._w=(a-s)/v,this._x=(r+f)/v,this._y=(h+u)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Bn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,f=e._z,u=e._w;return this._x=n*u+a*l+s*f-r*h,this._y=s*u+a*h+r*l-n*f,this._z=r*u+a*f+n*h-s*l,this._w=a*u-n*l-s*h-r*f,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let f=Math.acos(l),u=Math.sin(f);h=Math.sin(h*f)/u,e=Math.sin(e*f)/u,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,f=2*(a*s-l*n),u=2*(l*e-r*s),g=2*(r*n-a*e);return this.x=e+h*f+a*g-l*u,this.y=n+h*u+l*f-r*g,this.z=s+h*g+r*u-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Bn(this.x,t.x,e.x),this.y=Bn(this.y,t.y,e.y),this.z=Bn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Bn(this.x,t,e),this.y=Bn(this.y,t,e),this.z=Bn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ef.copy(this).projectOnVector(t),this.sub(Ef)}reflect(t){return this.sub(Ef.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ef=new dt,Sd=new Ei,wn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,h,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,f)}set(t,e,n,s,r,a,l,h,f){let u=this.elements;return u[0]=t,u[1]=s,u[2]=l,u[3]=e,u[4]=r,u[5]=h,u[6]=n,u[7]=a,u[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],h=n[6],f=n[1],u=n[4],g=n[7],m=n[2],v=n[5],y=n[8],L=s[0],b=s[3],S=s[6],D=s[1],H=s[4],C=s[7],G=s[2],F=s[5],p=s[8];return r[0]=a*L+l*D+h*G,r[3]=a*b+l*H+h*F,r[6]=a*S+l*C+h*p,r[1]=f*L+u*D+g*G,r[4]=f*b+u*H+g*F,r[7]=f*S+u*C+g*p,r[2]=m*L+v*D+y*G,r[5]=m*b+v*H+y*F,r[8]=m*S+v*C+y*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],f=t[7],u=t[8];return e*a*u-e*l*f-n*r*u+n*l*h+s*r*f-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],f=t[7],u=t[8],g=u*a-l*f,m=l*h-u*r,v=f*r-a*h,y=e*g+n*m+s*v;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/y;return t[0]=g*L,t[1]=(s*f-u*n)*L,t[2]=(l*n-s*a)*L,t[3]=m*L,t[4]=(u*e-s*h)*L,t[5]=(s*r-l*e)*L,t[6]=v*L,t[7]=(n*h-f*e)*L,t[8]=(a*e-n*r)*L,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let h=Math.cos(r),f=Math.sin(r);return this.set(n*h,n*f,-n*(h*a+f*l)+a+t,-s*f,s*h,-s*(-f*a+h*l)+l+e,0,0,1),this}scale(t,e){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rf.makeScale(t,e)),this}rotate(t){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rf.makeRotation(-t)),this}translate(t,e){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rf=new wn,wd=new wn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new wn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let i={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jn&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jn&&(s.r=Qa(s.r),s.g=Qa(s.g),s.b=Qa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Tr?Wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ho]:{primaries:t,whitePoint:n,transfer:Wo,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:t,whitePoint:n,transfer:jn,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),i}var Hn=am();function vr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ua,Oc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ua===void 0&&(Ua=Xo("canvas")),Ua.width=t.width,Ua.height=t.height;let s=Ua.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ua}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vr(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vr(e[n]/255)*255):e[n]=vr(e[n]);return{data:e,width:t.width,height:t.height}}else return xn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},om=0,io=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Cf(s[a].image)):r.push(Cf(s[a]))}else r=Cf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xn("Texture: Unable to serialize Texture."),{})}var lm=0,Pf=new dt,os=class i extends Qs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hs,s=hs,r=Wi,a=ba,l=Hs,h=fs,f=i.DEFAULT_ANISOTROPY,u=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Yr(),this.name="",this.source=new io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=f,this.format=l,this.internalFormat=null,this.type=h,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pf).x}get height(){return this.source.getSize(Pf).y}get depth(){return this.source.getSize(Pf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){xn(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xn(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case Nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case Nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};os.DEFAULT_IMAGE=null;os.DEFAULT_MAPPING=Su;os.DEFAULT_ANISOTROPY=1;var ei=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Bn(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,f=h[0],u=h[4],g=h[8],m=h[1],v=h[5],y=h[9],L=h[2],b=h[6],S=h[10];if(Math.abs(u-m)<.01&&Math.abs(g-L)<.01&&Math.abs(y-b)<.01){if(Math.abs(u+m)<.1&&Math.abs(g+L)<.1&&Math.abs(y+b)<.1&&Math.abs(f+v+S-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let H=(f+1)/2,C=(v+1)/2,G=(S+1)/2,F=(u+m)/4,p=(g+L)/4,O=(y+b)/4;return H>C&&H>G?H<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(H),s=F/n,r=p/n):C>G?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=F/s,r=O/s):G<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),n=p/r,s=O/r),this.set(n,s,r,e),this}let D=Math.sqrt((b-y)*(b-y)+(g-L)*(g-L)+(m-u)*(m-u));return Math.abs(D)<.001&&(D=1),this.x=(b-y)/D,this.y=(g-L)/D,this.z=(m-u)/D,this.w=Math.acos((f+v+S-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Bn(this.x,t.x,e.x),this.y=Bn(this.y,t.y,e.y),this.z=Bn(this.z,t.z,e.z),this.w=Bn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Bn(this.x,t,e),this.y=Bn(this.y,t,e),this.z=Bn(this.z,t,e),this.w=Bn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bc=class extends Qs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ei(0,0,t,e),this.scissorTest=!1,this.viewport=new ei(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new os({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Wi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],h=l.images?l.images[0]:l.image;h.width=t,h.height=e,h.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new io(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xs=class extends Bc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yo=class extends os{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zc=class extends os{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _n=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,h,f,u,g,m,v,y,L,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,f,u,g,m,v,y,L,b)}set(t,e,n,s,r,a,l,h,f,u,g,m,v,y,L,b){let S=this.elements;return S[0]=t,S[4]=e,S[8]=n,S[12]=s,S[1]=r,S[5]=a,S[9]=l,S[13]=h,S[2]=f,S[6]=u,S[10]=g,S[14]=m,S[3]=v,S[7]=y,S[11]=L,S[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fa.setFromMatrixColumn(t,0).length(),r=1/Fa.setFromMatrixColumn(t,1).length(),a=1/Fa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),f=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let m=a*u,v=a*g,y=l*u,L=l*g;e[0]=h*u,e[4]=-h*g,e[8]=f,e[1]=v+y*f,e[5]=m-L*f,e[9]=-l*h,e[2]=L-m*f,e[6]=y+v*f,e[10]=a*h}else if(t.order==="YXZ"){let m=h*u,v=h*g,y=f*u,L=f*g;e[0]=m+L*l,e[4]=y*l-v,e[8]=a*f,e[1]=a*g,e[5]=a*u,e[9]=-l,e[2]=v*l-y,e[6]=L+m*l,e[10]=a*h}else if(t.order==="ZXY"){let m=h*u,v=h*g,y=f*u,L=f*g;e[0]=m-L*l,e[4]=-a*g,e[8]=y+v*l,e[1]=v+y*l,e[5]=a*u,e[9]=L-m*l,e[2]=-a*f,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let m=a*u,v=a*g,y=l*u,L=l*g;e[0]=h*u,e[4]=y*f-v,e[8]=m*f+L,e[1]=h*g,e[5]=L*f+m,e[9]=v*f-y,e[2]=-f,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let m=a*h,v=a*f,y=l*h,L=l*f;e[0]=h*u,e[4]=L-m*g,e[8]=y*g+v,e[1]=g,e[5]=a*u,e[9]=-l*u,e[2]=-f*u,e[6]=v*g+y,e[10]=m-L*g}else if(t.order==="XZY"){let m=a*h,v=a*f,y=l*h,L=l*f;e[0]=h*u,e[4]=-g,e[8]=f*u,e[1]=m*g+L,e[5]=a*u,e[9]=v*g-y,e[2]=y*g-v,e[6]=l*u,e[10]=L*g+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,hm)}lookAt(t,e,n){let s=this.elements;return ps.subVectors(t,e),ps.lengthSq()===0&&(ps.z=1),ps.normalize(),Ur.crossVectors(n,ps),Ur.lengthSq()===0&&(Math.abs(n.z)===1?ps.x+=1e-4:ps.z+=1e-4,ps.normalize(),Ur.crossVectors(n,ps)),Ur.normalize(),$l.crossVectors(ps,Ur),s[0]=Ur.x,s[4]=$l.x,s[8]=ps.x,s[1]=Ur.y,s[5]=$l.y,s[9]=ps.y,s[2]=Ur.z,s[6]=$l.z,s[10]=ps.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],h=n[8],f=n[12],u=n[1],g=n[5],m=n[9],v=n[13],y=n[2],L=n[6],b=n[10],S=n[14],D=n[3],H=n[7],C=n[11],G=n[15],F=s[0],p=s[4],O=s[8],et=s[12],q=s[1],lt=s[5],xt=s[9],ot=s[13],vt=s[2],Rt=s[6],Gt=s[10],Tt=s[14],Zt=s[3],Lt=s[7],Jt=s[11],ce=s[15];return r[0]=a*F+l*q+h*vt+f*Zt,r[4]=a*p+l*lt+h*Rt+f*Lt,r[8]=a*O+l*xt+h*Gt+f*Jt,r[12]=a*et+l*ot+h*Tt+f*ce,r[1]=u*F+g*q+m*vt+v*Zt,r[5]=u*p+g*lt+m*Rt+v*Lt,r[9]=u*O+g*xt+m*Gt+v*Jt,r[13]=u*et+g*ot+m*Tt+v*ce,r[2]=y*F+L*q+b*vt+S*Zt,r[6]=y*p+L*lt+b*Rt+S*Lt,r[10]=y*O+L*xt+b*Gt+S*Jt,r[14]=y*et+L*ot+b*Tt+S*ce,r[3]=D*F+H*q+C*vt+G*Zt,r[7]=D*p+H*lt+C*Rt+G*Lt,r[11]=D*O+H*xt+C*Gt+G*Jt,r[15]=D*et+H*ot+C*Tt+G*ce,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],f=t[13],u=t[2],g=t[6],m=t[10],v=t[14],y=t[3],L=t[7],b=t[11],S=t[15],D=h*v-f*m,H=l*v-f*g,C=l*m-h*g,G=a*v-f*u,F=a*m-h*u,p=a*g-l*u;return e*(L*D-b*H+S*C)-n*(y*D-b*G+S*F)+s*(y*H-L*G+S*p)-r*(y*C-L*F+b*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],f=t[6],u=t[10];return e*(a*u-l*f)-n*(r*u-l*h)+s*(r*f-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],f=t[7],u=t[8],g=t[9],m=t[10],v=t[11],y=t[12],L=t[13],b=t[14],S=t[15],D=e*l-n*a,H=e*h-s*a,C=e*f-r*a,G=n*h-s*l,F=n*f-r*l,p=s*f-r*h,O=u*L-g*y,et=u*b-m*y,q=u*S-v*y,lt=g*b-m*L,xt=g*S-v*L,ot=m*S-v*b,vt=D*ot-H*xt+C*lt+G*q-F*et+p*O;if(vt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Rt=1/vt;return t[0]=(l*ot-h*xt+f*lt)*Rt,t[1]=(s*xt-n*ot-r*lt)*Rt,t[2]=(L*p-b*F+S*G)*Rt,t[3]=(m*F-g*p-v*G)*Rt,t[4]=(h*q-a*ot-f*et)*Rt,t[5]=(e*ot-s*q+r*et)*Rt,t[6]=(b*C-y*p-S*H)*Rt,t[7]=(u*p-m*C+v*H)*Rt,t[8]=(a*xt-l*q+f*O)*Rt,t[9]=(n*q-e*xt-r*O)*Rt,t[10]=(y*F-L*C+S*D)*Rt,t[11]=(g*C-u*F-v*D)*Rt,t[12]=(l*et-a*lt-h*O)*Rt,t[13]=(e*lt-n*et+s*O)*Rt,t[14]=(L*H-y*G-b*D)*Rt,t[15]=(u*G-g*H+m*D)*Rt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,h=t.z,f=r*a,u=r*l;return this.set(f*a+n,f*l-s*h,f*h+s*l,0,f*l+s*h,u*l+n,u*h-s*a,0,f*h-s*l,u*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,f=r+r,u=a+a,g=l+l,m=r*f,v=r*u,y=r*g,L=a*u,b=a*g,S=l*g,D=h*f,H=h*u,C=h*g,G=n.x,F=n.y,p=n.z;return s[0]=(1-(L+S))*G,s[1]=(v+C)*G,s[2]=(y-H)*G,s[3]=0,s[4]=(v-C)*F,s[5]=(1-(m+S))*F,s[6]=(b+D)*F,s[7]=0,s[8]=(y+H)*p,s[9]=(b-D)*p,s[10]=(1-(m+L))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fa.set(s[0],s[1],s[2]).length(),l=Fa.set(s[4],s[5],s[6]).length(),h=Fa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fs.copy(this);let f=1/a,u=1/l,g=1/h;return Fs.elements[0]*=f,Fs.elements[1]*=f,Fs.elements[2]*=f,Fs.elements[4]*=u,Fs.elements[5]*=u,Fs.elements[6]*=u,Fs.elements[8]*=g,Fs.elements[9]*=g,Fs.elements[10]*=g,e.setFromRotationMatrix(Fs),n.x=a,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,a,l=Ts,h=!1){let f=this.elements,u=2*r/(e-t),g=2*r/(n-s),m=(e+t)/(e-t),v=(n+s)/(n-s),y,L;if(h)y=r/(a-r),L=a*r/(a-r);else if(l===Ts)y=-(a+r)/(a-r),L=-2*a*r/(a-r);else if(l===eo)y=-a/(a-r),L=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=u,f[4]=0,f[8]=m,f[12]=0,f[1]=0,f[5]=g,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=L,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Ts,h=!1){let f=this.elements,u=2/(e-t),g=2/(n-s),m=-(e+t)/(e-t),v=-(n+s)/(n-s),y,L;if(h)y=1/(a-r),L=a/(a-r);else if(l===Ts)y=-2/(a-r),L=-(a+r)/(a-r);else if(l===eo)y=-1/(a-r),L=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=u,f[4]=0,f[8]=0,f[12]=m,f[1]=0,f[5]=g,f[9]=0,f[13]=v,f[2]=0,f[6]=0,f[10]=y,f[14]=L,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fa=new dt,Fs=new _n,cm=new dt(0,0,0),hm=new dt(1,1,1),Ur=new dt,$l=new dt,ps=new dt,Ad=new _n,Ed=new Ei,Es=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],f=s[5],u=s[9],g=s[2],m=s[6],v=s[10];switch(e){case"XYZ":this._y=Math.asin(Bn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Bn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,v),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,v),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Bn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,v),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(Bn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,f),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,v));break;case"XZY":this._z=Math.asin(-Bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,f),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,v),this._y=0);break;default:xn("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fm=0,Rd=new dt,Oa=new Ei,mr=new _n,Zl=new dt,Po=new dt,um=new dt,dm=new Ei,Cd=new dt(1,0,0),Pd=new dt(0,1,0),Id=new dt(0,0,1),Ld={type:"added"},pm={type:"removed"},Ba={type:"childadded",child:null},If={type:"childremoved",child:null},Lf=!0,Df=!0,ls=class i extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new dt,e=new Es,n=new Ei,s=new dt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _n},normalMatrix:{value:new wn}}),this.matrix=new _n,this.matrixWorld=new _n,this.matrixAutoUpdate=Lf,this.matrixWorldAutoUpdate=Df,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oa.setFromAxisAngle(t,e),this.quaternion.multiply(Oa),this}rotateOnWorldAxis(t,e){return Oa.setFromAxisAngle(t,e),this.quaternion.premultiply(Oa),this}rotateX(t){return this.rotateOnAxis(Cd,t)}rotateY(t){return this.rotateOnAxis(Pd,t)}rotateZ(t){return this.rotateOnAxis(Id,t)}translateOnAxis(t,e){return Rd.copy(t).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cd,t)}translateY(t){return this.translateOnAxis(Pd,t)}translateZ(t){return this.translateOnAxis(Id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zl.copy(t):Zl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mr.lookAt(Po,Zl,this.up):mr.lookAt(Zl,Po,this.up),this.quaternion.setFromRotationMatrix(mr),s&&(mr.extractRotation(s.matrixWorld),Oa.setFromRotationMatrix(mr),this.quaternion.premultiply(Oa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ld),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null):fn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),If.child=t,this.dispatchEvent(If),If.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mr.multiply(t.parent.matrixWorld)),t.applyMatrix4(mr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ld),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,um),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let f=0,u=h.length;f<u;f++){let g=h[f];r(t.shapes,g)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,f=this.material.length;h<f;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),f=a(t.textures),u=a(t.images),g=a(t.shapes),m=a(t.skeletons),v=a(t.animations),y=a(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),f.length>0&&(n.textures=f),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),m.length>0&&(n.skeletons=m),v.length>0&&(n.animations=v),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(l){let h=[];for(let f in l){let u=l[f];delete u.metadata,h.push(u)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ks('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ks('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ks('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ks('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df=t}};ls.DEFAULT_UP=new dt(0,1,0);var $n=class extends ls{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new dt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new dt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new dt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new dt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){a=!0;for(let L of t.hand.values()){let b=e.getJointPose(L,n),S=this._getHandJoint(f,L);b!==null&&(S.matrix.fromArray(b.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=b.radius),S.visible=b!==null}let u=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],m=u.position.distanceTo(g.position),v=.02,y=.005;f.inputState.pinching&&m>v+y?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&m<=v-y&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Nf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tn=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Hn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Hn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Hn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Hn.workingColorSpace){if(t=rm(t,1),e=Bn(e,0,1),n=Bn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Nf(a,r,t+1/3),this.g=Nf(a,r,t),this.b=Nf(a,r,t-1/3)}return Hn.colorSpaceToWorking(this,s),this}setStyle(t,e=oi){function n(r){r!==void 0&&parseFloat(r)<1&&xn("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:xn("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);xn("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let n=Xp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):xn("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}copyLinearToSRGB(t){return this.r=Qa(t.r),this.g=Qa(t.g),this.b=Qa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return Hn.workingToColorSpace(Zi.copy(this),t),Math.round(Bn(Zi.r*255,0,255))*65536+Math.round(Bn(Zi.g*255,0,255))*256+Math.round(Bn(Zi.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Hn.workingColorSpace){Hn.workingToColorSpace(Zi.copy(this),e);let n=Zi.r,s=Zi.g,r=Zi.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,f,u=(l+a)/2;if(l===a)h=0,f=0;else{let g=a-l;switch(f=u<=.5?g/(a+l):g/(2-a-l),a){case n:h=(s-r)/g+(s<r?6:0);break;case s:h=(r-n)/g+2;break;case r:h=(n-s)/g+4;break}h/=6}return t.h=h,t.s=f,t.l=u,t}getRGB(t,e=Hn.workingColorSpace){return Hn.workingToColorSpace(Zi.copy(this),e),t.r=Zi.r,t.g=Zi.g,t.b=Zi.b,t}getStyle(t=oi){Hn.workingToColorSpace(Zi.copy(this),t);let e=Zi.r,n=Zi.g,s=Zi.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Os),this.setHSL(Os.h+t,Os.s+e,Os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Os),t.getHSL(ra),Os.s===0&&(Os.h=ra.h),ra.s===0&&(ra.h=Os.h);let n=Af(Os.h,ra.h,e),s=Af(Os.s,ra.s,e),r=Af(Os.l,ra.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zi=new Tn;Tn.NAMES=Xp;var $o=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Tn(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ao=class extends ls{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bs=new dt,gr=new dt,Uf=new dt,xr=new dt,za=new dt,ka=new dt,Dd=new dt,Ff=new dt,Of=new dt,Bf=new dt,zf=new ei,kf=new ei,Gf=new ei,oo=class i{constructor(t=new dt,e=new dt,n=new dt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bs.subVectors(t,e),s.cross(Bs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bs.subVectors(s,e),gr.subVectors(n,e),Uf.subVectors(t,e);let a=Bs.dot(Bs),l=Bs.dot(gr),h=Bs.dot(Uf),f=gr.dot(gr),u=gr.dot(Uf),g=a*f-l*l;if(g===0)return r.set(0,0,0),null;let m=1/g,v=(f*h-l*u)*m,y=(a*u-l*h)*m;return r.set(1-v-y,y,v)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xr)===null?!1:xr.x>=0&&xr.y>=0&&xr.x+xr.y<=1}static getInterpolation(t,e,n,s,r,a,l,h){return this.getBarycoord(t,e,n,s,xr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,xr.x),h.addScaledVector(a,xr.y),h.addScaledVector(l,xr.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return zf.setScalar(0),kf.setScalar(0),Gf.setScalar(0),zf.fromBufferAttribute(t,e),kf.fromBufferAttribute(t,n),Gf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zf,r.x),a.addScaledVector(kf,r.y),a.addScaledVector(Gf,r.z),a}static isFrontFacing(t,e,n,s){return Bs.subVectors(n,e),gr.subVectors(t,e),Bs.cross(gr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bs.subVectors(this.c,this.b),gr.subVectors(this.a,this.b),Bs.cross(gr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;za.subVectors(s,n),ka.subVectors(r,n),Ff.subVectors(t,n);let h=za.dot(Ff),f=ka.dot(Ff);if(h<=0&&f<=0)return e.copy(n);Of.subVectors(t,s);let u=za.dot(Of),g=ka.dot(Of);if(u>=0&&g<=u)return e.copy(s);let m=h*g-u*f;if(m<=0&&h>=0&&u<=0&&h-u>0)return a=h/(h-u),e.copy(n).addScaledVector(za,a);Bf.subVectors(t,r);let v=za.dot(Bf),y=ka.dot(Bf);if(y>=0&&v<=y)return e.copy(r);let L=v*f-h*y;if(L<=0&&f>=0&&y<=0)return l=f/(f-y),e.copy(n).addScaledVector(ka,l);let b=u*y-v*g;if(b<=0&&g-u>=0&&v-y>=0)return Dd.subVectors(r,s),l=(g-u)/(g-u+(v-y)),e.copy(s).addScaledVector(Dd,l);let S=1/(b+L+m);return a=L*S,l=m*S,e.copy(n).addScaledVector(za,a).addScaledVector(ka,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_s=class{constructor(t=new dt(1/0,1/0,1/0),e=new dt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,zs):zs.fromBufferAttribute(r,a),zs.applyMatrix4(t.matrixWorld),this.expandByPoint(zs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jl.copy(n.boundingBox)),Jl.applyMatrix4(t.matrixWorld),this.union(Jl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zs),zs.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Io),Kl.subVectors(this.max,Io),Ga.subVectors(t.a,Io),Va.subVectors(t.b,Io),Ha.subVectors(t.c,Io),!Vf(gm,Ga,Va,Ha,Kl)))return!1;Fr.subVectors(Va,Ga),Or.subVectors(Ha,Va),aa.subVectors(Ga,Ha);let e=[0,-Fr.z,Fr.y,0,-Or.z,Or.y,0,-aa.z,aa.y,Fr.z,0,-Fr.x,Or.z,0,-Or.x,aa.z,0,-aa.x,-Fr.y,Fr.x,0,-Or.y,Or.x,0,-aa.y,aa.x,0];return Vf(e,Ga,Va,Ha,Kl)?(jl.crossVectors(Fr,Or),e=[jl.x,jl.y,jl.z],Vf(e,Ga,Va,Ha,Kl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_r),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_r=[new dt,new dt,new dt,new dt,new dt,new dt,new dt,new dt],zs=new dt,Jl=new _s,Ga=new dt,Va=new dt,Ha=new dt,Fr=new dt,Or=new dt,aa=new dt,Io=new dt,Kl=new dt,jl=new dt,oa=new dt,gm=[1,0,0,0,1,0,0,0,1];function Vf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){oa.fromArray(i,r);let l=s.x*Math.abs(oa.x)+s.y*Math.abs(oa.y)+s.z*Math.abs(oa.z),h=t.dot(oa),f=e.dot(oa),u=n.dot(oa);if(Math.max(-Math.max(h,f,u),Math.min(h,f,u))>l)return!1}return!0}var Ai=new dt,Ql=new ae,xm=0,As=class extends Qs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nu,this.updateRanges=[],this.gpuType=Ms,this.version=0,this._normalizationScale=t!==void 0?Jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ql.fromBufferAttribute(this,e),Ql.applyMatrix3(t),this.setXY(e,Ql.x,Ql.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ai.fromBufferAttribute(this,e),Ai.applyMatrix3(t),this.setXYZ(e,Ai.x,Ai.y,Ai.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ai.fromBufferAttribute(this,e),Ai.applyMatrix4(t),this.setXYZ(e,Ai.x,Ai.y,Ai.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ai.fromBufferAttribute(this,e),Ai.applyNormalMatrix(t),this.setXYZ(e,Ai.x,Ai.y,Ai.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ai.fromBufferAttribute(this,e),Ai.transformDirection(t),this.setXYZ(e,Ai.x,Ai.y,Ai.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wp(t,this.array)}};var Zo=class extends As{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jo=class extends As{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Sn=class extends As{constructor(t,e,n){super(new Float32Array(t),e,n)}},_m=new _s,Lo=new dt,Hf=new dt,tr=class{constructor(t=new dt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_m.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(Hf)),this.expandByPoint(Lo.copy(t.center).sub(Hf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ym=0,ws=new _n,Wf=new ls,Wa=new dt,ms=new _s,Do=new _s,Zs=new dt,tc=new dt,ec=new dt,Ti=class i extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nm(t)?Jo:Zo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ws.makeRotationFromQuaternion(t),this.applyMatrix4(ws),this}rotateX(t){return ws.makeRotationX(t),this.applyMatrix4(ws),this}rotateY(t){return ws.makeRotationY(t),this.applyMatrix4(ws),this}rotateZ(t){return ws.makeRotationZ(t),this.applyMatrix4(ws),this}translate(t,e,n){return ws.makeTranslation(t,e,n),this.applyMatrix4(ws),this}scale(t,e,n){return ws.makeScale(t,e,n),this.applyMatrix4(ws),this}lookAt(t){return Wf.lookAt(t),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wa).negate(),this.translate(Wa.x,Wa.y,Wa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&xn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new dt(-1/0,-1/0,-1/0),new dt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ms.setFromBufferAttribute(r),this.morphTargetsRelative?(tc.addVectors(this.boundingBox.min,ms.min),ec.addVectors(this.boundingBox.max,ms.max),this.boundingBox.expandByPoint(tc),this.boundingBox.expandByPoint(ec)):(this.boundingBox.expandByPoint(ms.min),this.boundingBox.expandByPoint(ms.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new dt,1/0);return}if(t){let n=this.boundingSphere.center;if(ms.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Do.setFromBufferAttribute(l),this.morphTargetsRelative?(tc.addVectors(ms.min,Do.min),ec.addVectors(ms.max,Do.max),ms.expandByPoint(tc),ms.expandByPoint(ec)):(ms.expandByPoint(Do.min),ms.expandByPoint(Do.max))}ms.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Zs.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zs));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let f=0,u=l.count;f<u;f++)Zs.fromBufferAttribute(l,f),h&&(Wa.fromBufferAttribute(t,f),Zs.add(Wa)),s=Math.max(s,n.distanceToSquared(Zs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new As(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],f=new Uint8Array(n.count);for(let et=0;et<n.count;et++)l[et]=new dt,h[et]=new dt;let u=new dt,g=new dt,m=new dt,v=new ae,y=new ae,L=new ae,b=new dt,S=new dt;function D(et,q,lt){f[et]=f[q]=f[lt]=1,u.fromBufferAttribute(n,et),g.fromBufferAttribute(n,q),m.fromBufferAttribute(n,lt),v.fromBufferAttribute(r,et),y.fromBufferAttribute(r,q),L.fromBufferAttribute(r,lt),g.sub(u),m.sub(u),y.sub(v),L.sub(v);let xt=1/(y.x*L.y-L.x*y.y);isFinite(xt)&&(b.copy(g).multiplyScalar(L.y).addScaledVector(m,-y.y).multiplyScalar(xt),S.copy(m).multiplyScalar(y.x).addScaledVector(g,-L.x).multiplyScalar(xt),l[et].add(b),l[q].add(b),l[lt].add(b),h[et].add(S),h[q].add(S),h[lt].add(S))}let H=this.groups;H.length===0&&(H=[{start:0,count:t.count}]);for(let et=0,q=H.length;et<q;++et){let lt=H[et],xt=lt.start,ot=lt.count;for(let vt=xt,Rt=Math.min(t.count,xt+ot);vt<Rt;vt+=3)D(t.getX(vt+0),t.getX(vt+1),t.getX(vt+2))}let C=new dt,G=new dt,F=new dt,p=new dt;function O(et){F.fromBufferAttribute(s,et),p.copy(F);let q=l[et];C.copy(q),C.sub(F.multiplyScalar(F.dot(q))).normalize(),C.lengthSq()===0&&(Math.abs(p.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(p,C).normalize()),G.crossVectors(p,q);let xt=G.dot(h[et])<0?-1:1;a.setXYZW(et,C.x,C.y,C.z,xt)}for(let et=0,q=n.count;et<q;++et)f[et]&&O(et);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new As(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,v=n.count;m<v;m++)n.setXYZ(m,0,0,0);let s=new dt,r=new dt,a=new dt,l=new dt,h=new dt,f=new dt,u=new dt,g=new dt;if(t)for(let m=0,v=t.count;m<v;m+=3){let y=t.getX(m+0),L=t.getX(m+1),b=t.getX(m+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,L),a.fromBufferAttribute(e,b),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,b),l.add(u),h.add(u),f.add(u),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(L,h.x,h.y,h.z),n.setXYZ(b,f.x,f.y,f.z)}else for(let m=0,v=e.count;m<v;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zs.fromBufferAttribute(t,e),Zs.normalize(),t.setXYZ(e,Zs.x,Zs.y,Zs.z)}toNonIndexed(){function t(l,h){let f=l.array,u=l.itemSize,g=l.normalized,m=new f.constructor(h.length*u),v=0,y=0;for(let L=0,b=h.length;L<b;L++){l.isInterleavedBufferAttribute?v=h[L]*l.data.stride+l.offset:v=h[L]*u;for(let S=0;S<u;S++)m[y++]=f[v++]}return new As(m,u,g)}if(this.index===null)return xn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],f=t(h,n);e.setAttribute(l,f)}let r=this.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,g=f.length;u<g;u++){let m=f[u],v=t(m,n);h.push(v)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let f in h)h[f]!==void 0&&(t[f]=h[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let f=n[h];t.data.attributes[h]=f.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let f=this.morphAttributes[h],u=[];for(let g=0,m=f.length;g<m;g++){let v=f[g];u.push(v.toJSON(t.data))}u.length>0&&(s[h]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let f in s){let u=s[f];this.setAttribute(f,u.clone(e))}let r=t.morphAttributes;for(let f in r){let u=[],g=r[f];for(let m=0,v=g.length;m<v;m++)u.push(g[m].clone(e));this.morphAttributes[f]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let f=0,u=a.length;f<u;f++){let g=a[f];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},kc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nu,this.updateRanges=[],this.version=0,this.uuid=Yr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Yr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var rs=new dt,Ko=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Jh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.applyMatrix4(t),this.setXYZ(e,rs.x,rs.y,rs.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.applyNormalMatrix(t),this.setXYZ(e,rs.x,rs.y,rs.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.transformDirection(t),this.setXYZ(e,rs.x,rs.y,rs.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new As(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wp(t,this.data.array)}},Xf=new dt,vm=new dt,Mm=new wn,gs=class{constructor(t=new dt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xf.subVectors(n,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mm.getNormalMatrix(t),s=this.coplanarPoint(Xf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bm=0,er=class extends Qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=po,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=gu,this.blendEquation=Ma,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tn(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ac,this.stencilZFail=Ac,this.stencilZPass=Ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){xn(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xn(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tn().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},lo=class extends er{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Tn(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xa,No=new dt,qa=new dt,Ya=new dt,$a=new ae,Uo=new ae,qp=new _n,nc=new dt,Fo=new dt,ic=new dt,Ud=new ae,qf=new ae,Fd=new ae,jo=class extends ls{constructor(t=new lo){if(super(),this.isSprite=!0,this.type="Sprite",Xa===void 0){Xa=new Ti;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kc(e,5);Xa.setIndex([0,1,2,0,2,3]),Xa.setAttribute("position",new Ko(n,3,0,!1)),Xa.setAttribute("uv",new Ko(n,2,3,!1))}this.geometry=Xa,this.material=t,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fn('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qa.setFromMatrixScale(this.matrixWorld),qp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ya.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qa.multiplyScalar(-Ya.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;sc(nc.set(-.5,-.5,0),Ya,a,qa,s,r),sc(Fo.set(.5,-.5,0),Ya,a,qa,s,r),sc(ic.set(.5,.5,0),Ya,a,qa,s,r),Ud.set(0,0),qf.set(1,0),Fd.set(1,1);let l=t.ray.intersectTriangle(nc,Fo,ic,!1,No);if(l===null&&(sc(Fo.set(-.5,.5,0),Ya,a,qa,s,r),qf.set(0,1),l=t.ray.intersectTriangle(nc,ic,Fo,!1,No),l===null))return;let h=t.ray.origin.distanceTo(No);h<t.near||h>t.far||e.push({distance:h,point:No.clone(),uv:oo.getInterpolation(No,nc,Fo,ic,Ud,qf,Fd,new ae),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function sc(i,t,e,n,s,r){$a.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Uo.x=r*$a.x-s*$a.y,Uo.y=s*$a.x+r*$a.y):Uo.copy($a),i.copy(t),i.x+=Uo.x,i.y+=Uo.y,i.applyMatrix4(qp)}var yr=new dt,Yf=new dt,rc=new dt,ac=new dt,Qo=class{constructor(t=new dt,e=new dt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yr.copy(this.origin).addScaledVector(this.direction,e),yr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yf.copy(t).add(e).multiplyScalar(.5),rc.copy(e).sub(t).normalize(),ac.copy(this.origin).sub(Yf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(rc),l=ac.dot(this.direction),h=-ac.dot(rc),f=ac.lengthSq(),u=Math.abs(1-a*a),g,m,v,y;if(u>0)if(g=a*h-l,m=a*l-h,y=r*u,g>=0)if(m>=-y)if(m<=y){let L=1/u;g*=L,m*=L,v=g*(g+a*m+2*l)+m*(a*g+m+2*h)+f}else m=r,g=Math.max(0,-(a*m+l)),v=-g*g+m*(m+2*h)+f;else m=-r,g=Math.max(0,-(a*m+l)),v=-g*g+m*(m+2*h)+f;else m<=-y?(g=Math.max(0,-(-a*r+l)),m=g>0?-r:Math.min(Math.max(-r,-h),r),v=-g*g+m*(m+2*h)+f):m<=y?(g=0,m=Math.min(Math.max(-r,-h),r),v=m*(m+2*h)+f):(g=Math.max(0,-(a*r+l)),m=g>0?r:Math.min(Math.max(-r,-h),r),v=-g*g+m*(m+2*h)+f);else m=a>0?-r:r,g=Math.max(0,-(a*m+l)),v=-g*g+m*(m+2*h)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Yf).addScaledVector(rc,m),v}intersectSphere(t,e){if(t.radius<0)return null;yr.subVectors(t.center,this.origin);let n=yr.dot(this.direction),s=yr.dot(yr)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,h,f=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,m=this.origin;return f>=0?(n=(t.min.x-m.x)*f,s=(t.max.x-m.x)*f):(n=(t.max.x-m.x)*f,s=(t.min.x-m.x)*f),u>=0?(r=(t.min.y-m.y)*u,a=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,a=(t.min.y-m.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(l=(t.min.z-m.z)*g,h=(t.max.z-m.z)*g):(l=(t.max.z-m.z)*g,h=(t.min.z-m.z)*g),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yr)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,h=l.x,f=l.y,u=l.z,g=t.x-a.x,m=t.y-a.y,v=t.z-a.z,y=e.x-a.x,L=e.y-a.y,b=e.z-a.z,S=n.x-a.x,D=n.y-a.y,H=n.z-a.z,C=Math.abs(h),G=Math.abs(f),F=Math.abs(u),p,O,et,q,lt,xt,ot,vt,Rt,Gt,Tt,Zt;if(C>=G&&C>=F?(et=h,xt=g,Rt=y,Zt=S,h>=0?(p=f,O=u,q=m,lt=v,ot=L,vt=b,Gt=D,Tt=H):(p=u,O=f,q=v,lt=m,ot=b,vt=L,Gt=H,Tt=D)):G>=F?(et=f,xt=m,Rt=L,Zt=D,f>=0?(p=u,O=h,q=v,lt=g,ot=b,vt=y,Gt=H,Tt=S):(p=h,O=u,q=g,lt=v,ot=y,vt=b,Gt=S,Tt=H)):(et=u,xt=v,Rt=b,Zt=H,u>=0?(p=h,O=f,q=g,lt=m,ot=y,vt=L,Gt=S,Tt=D):(p=f,O=h,q=m,lt=g,ot=L,vt=y,Gt=D,Tt=S)),et===0)return null;let Lt=p/et,Jt=O/et,ce=1/et,It=q-Lt*xt,un=lt-Jt*xt,Nt=ot-Lt*Rt,ue=vt-Jt*Rt,ye=Gt-Lt*Zt,He=Tt-Jt*Zt,de=ye*ue-He*Nt,be=It*He-un*ye,On=Nt*un-ue*It;if(s){if(de<0||be<0||On<0)return null}else if((de<0||be<0||On<0)&&(de>0||be>0||On>0))return null;let sn=de+be+On;if(sn===0)return null;let An=ce*(de*xt+be*Rt+On*Zt);return(sn>0?An<0:An>0)?null:this.at(An/sn,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pi=class extends er{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Od=new _n,la=new Qo,oc=new tr,Bd=new dt,lc=new dt,cc=new dt,hc=new dt,zd=new dt,kd=new dt,Gd=new dt,fc=new ae,uc=new ae,dc=new ae,$f=new ei,pc=new ei,Vd=new dt,mc=new dt,ni=class extends ls{constructor(t=new Ti,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let h=this.morphTargetInfluences;if(a&&h){pc.setScalar(0);for(let f=0,u=a.length;f<u;f++){let g=h[f];g!==0&&($f.fromBufferAttribute(a[f],e),l?pc.addScaledVector($f,g):pc.addScaledVector($f.sub(n),g))}n.add(pc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(r),la.copy(t.ray).recast(t.near),!(oc.containsPoint(la.origin)===!1&&(la.intersectSphere(oc,Bd)===null||la.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),la.copy(t.ray).applyMatrix4(Od),!(n.boundingBox!==null&&la.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,la)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,f=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,m=r.groups,v=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,L=m.length;y<L;y++){let b=m[y],S=a[b.materialIndex],D=Math.max(b.start,v.start),H=Math.min(l.count,Math.min(b.start+b.count,v.start+v.count));for(let C=D,G=H;C<G;C+=3){let F=l.getX(C),p=l.getX(C+1),O=l.getX(C+2);s=gc(this,S,t,n,f,u,g,F,p,O),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=b.materialIndex,e.push(s))}}else{let y=Math.max(0,v.start),L=Math.min(l.count,v.start+v.count);for(let b=y,S=L;b<S;b+=3){let D=l.getX(b),H=l.getX(b+1),C=l.getX(b+2);s=gc(this,a,t,n,f,u,g,D,H,C),s&&(s.faceIndex=Math.floor(b/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,L=m.length;y<L;y++){let b=m[y],S=a[b.materialIndex],D=Math.max(b.start,v.start),H=Math.min(h.count,Math.min(b.start+b.count,v.start+v.count));for(let C=D,G=H;C<G;C+=3){let F=C,p=C+1,O=C+2;s=gc(this,S,t,n,f,u,g,F,p,O),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=b.materialIndex,e.push(s))}}else{let y=Math.max(0,v.start),L=Math.min(h.count,v.start+v.count);for(let b=y,S=L;b<S;b+=3){let D=b,H=b+1,C=b+2;s=gc(this,a,t,n,f,u,g,D,H,C),s&&(s.faceIndex=Math.floor(b/3),e.push(s))}}}};function Sm(i,t,e,n,s,r,a,l){let h;if(t.side===qi?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,t.side===Wr,l),h===null)return null;mc.copy(l),mc.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(mc);return f<e.near||f>e.far?null:{distance:f,point:mc.clone(),object:i}}function gc(i,t,e,n,s,r,a,l,h,f){i.getVertexAttribute("position",l,lc),i.getVertexAttribute("position",h,cc),i.getVertexAttribute("position",f,hc);let u=Sm(i,t,e,n,lc,cc,hc,Vd);if(u){let g=new dt;oo.getBarycoord(Vd,lc,cc,hc,g),s&&(i.getVertexAttribute("uv",l,fc),i.getVertexAttribute("uv",h,uc),i.getVertexAttribute("uv",f,dc),u.uv=new ae().addScaledVector(fc,g.x).addScaledVector(uc,g.y).addScaledVector(dc,g.z)),r&&(i.getVertexAttribute("uv1",l,fc),i.getVertexAttribute("uv1",h,uc),i.getVertexAttribute("uv1",f,dc),u.uv1=new ae().addScaledVector(fc,g.x).addScaledVector(uc,g.y).addScaledVector(dc,g.z)),a&&(i.getVertexAttribute("normal",l,zd),i.getVertexAttribute("normal",h,kd),i.getVertexAttribute("normal",f,Gd),u.normal=new dt().addScaledVector(zd,g.x).addScaledVector(kd,g.y).addScaledVector(Gd,g.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a:l,b:h,c:f,normal:new dt,materialIndex:0};oo.getNormal(lc,cc,hc,m.normal),u.face=m,u.barycoord=g}return u}var fa=class extends os{constructor(t=null,e=1,n=1,s,r,a,l,h,f=yi,u=yi,g,m){super(null,a,l,h,f,u,s,r,g,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tl=class extends As{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Za=new _n,Hd=new _n,xc=[],Wd=new _s,wm=new _n,Oo=new ni,Bo=new tr,mi=class extends ni{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _s),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Za),Wd.copy(t.boundingBox).applyMatrix4(Za),this.boundingBox.union(Wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Za),Bo.copy(t.boundingSphere).applyMatrix4(Za),this.boundingSphere.union(Bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(n),t.ray.intersectsSphere(Bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Za),Hd.multiplyMatrices(n,Za),Oo.matrixWorld=Hd,Oo.raycast(t,xc);for(let a=0,l=xc.length;a<l;a++){let h=xc[a];h.instanceId=r,h.object=this,e.push(h)}xc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new tl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fa(new Float32Array(s*this.count),s,this.count,mh,Ms));let r=this.morphTexture.source.data.data,a=0;for(let f=0;f<n.length;f++)a+=n[f];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ca=new tr,Tm=new ae(.5,.5),_c=new dt,zr=class{constructor(t=new gs,e=new gs,n=new gs,s=new gs,r=new gs,a=new gs){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ts,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],f=r[3],u=r[4],g=r[5],m=r[6],v=r[7],y=r[8],L=r[9],b=r[10],S=r[11],D=r[12],H=r[13],C=r[14],G=r[15];if(s[0].setComponents(f-a,v-u,S-y,G-D).normalize(),s[1].setComponents(f+a,v+u,S+y,G+D).normalize(),s[2].setComponents(f+l,v+g,S+L,G+H).normalize(),s[3].setComponents(f-l,v-g,S-L,G-H).normalize(),n)s[4].setComponents(h,m,b,C).normalize(),s[5].setComponents(f-h,v-m,S-b,G-C).normalize();else if(s[4].setComponents(f-h,v-m,S-b,G-C).normalize(),e===Ts)s[5].setComponents(f+h,v+m,S+b,G+C).normalize();else if(e===eo)s[5].setComponents(h,m,b,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ca.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ca.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ca)}intersectsSprite(t){ca.center.set(0,0,0);let e=Tm.distanceTo(t.center);return ca.radius=.7071067811865476+e,ca.applyMatrix4(t.matrixWorld),this.intersectsSphere(ca)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_c.x=s.normal.x>0?t.max.x:t.min.x,_c.y=s.normal.y>0?t.max.y:t.min.y,_c.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_c)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xd=new _n,Gc=class i{constructor(){this.coordinateSystem=Ts,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zr),n[s].setFromProjectionMatrix(Xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var el=class extends os{constructor(t=[],e=wr,n,s,r,a,l,h,f,u){super(t,e,n,s,r,a,l,h,f,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xi=class extends os{constructor(t,e,n,s,r,a,l,h,f){super(t,e,n,s,r,a,l,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mr=class extends os{constructor(t,e,n=Gs,s,r,a,l=yi,h=yi,f,u=js,g=1){if(u!==js&&u!==rr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:g};super(m,s,r,a,l,h,u,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},nl=class extends Mr{constructor(t,e=Gs,n=wr,s,r,a=yi,l=yi,h,f=js){let u={width:t,height:t,depth:1},g=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,l,h,f),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},il=class extends os{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nr=class i extends Ti{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],f=[],u=[],g=[],m=0,v=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Sn(f,3)),this.setAttribute("normal",new Sn(u,3)),this.setAttribute("uv",new Sn(g,2));function y(L,b,S,D,H,C,G,F,p,O,et){let q=C/p,lt=G/O,xt=C/2,ot=G/2,vt=F/2,Rt=p+1,Gt=O+1,Tt=0,Zt=0,Lt=new dt;for(let Jt=0;Jt<Gt;Jt++){let ce=Jt*lt-ot;for(let It=0;It<Rt;It++){let un=It*q-xt;Lt[L]=un*D,Lt[b]=ce*H,Lt[S]=vt,f.push(Lt.x,Lt.y,Lt.z),Lt[L]=0,Lt[b]=0,Lt[S]=F>0?1:-1,u.push(Lt.x,Lt.y,Lt.z),g.push(It/p),g.push(1-Jt/O),Tt+=1}}for(let Jt=0;Jt<O;Jt++)for(let ce=0;ce<p;ce++){let It=m+ce+Rt*Jt,un=m+ce+Rt*(Jt+1),Nt=m+(ce+1)+Rt*(Jt+1),ue=m+(ce+1)+Rt*Jt;h.push(It,un,ue),h.push(un,Nt,ue),Zt+=6}l.addGroup(v,Zt,et),v+=Zt,m+=Tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ua=class i extends Ti{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],h=[],f=[],u=e/2,g=Math.PI/2*t,m=e,v=2*g+m,y=n*2+r,L=s+1,b=new dt,S=new dt;for(let D=0;D<=y;D++){let H=0,C=0,G=0,F=0;if(D<=n){let et=D/n,q=et*Math.PI/2;C=-u-t*Math.cos(q),G=t*Math.sin(q),F=-t*Math.cos(q),H=et*g}else if(D<=n+r){let et=(D-n)/r;C=-u+et*e,G=t,F=0,H=g+et*m}else{let et=(D-n-r)/n,q=et*Math.PI/2;C=u+t*Math.sin(q),G=t*Math.cos(q),F=t*Math.sin(q),H=g+m+et*g}let p=Math.max(0,Math.min(1,H/v)),O=0;D===0?O=-.5/s:D===y&&(O=.5/s);for(let et=0;et<=s;et++){let q=et/s,lt=q*Math.PI*2,xt=Math.sin(lt),ot=Math.cos(lt);S.x=-G*ot,S.y=C,S.z=G*xt,l.push(S.x,S.y,S.z),b.set(-G*ot,F,G*xt),b.normalize(),h.push(b.x,b.y,b.z),f.push(q+O,p)}if(D>0){let et=(D-1)*L;for(let q=0;q<s;q++){let lt=et+q,xt=et+q+1,ot=D*L+q,vt=D*L+q+1;a.push(lt,xt,ot),a.push(xt,vt,ot)}}}this.setIndex(a),this.setAttribute("position",new Sn(l,3)),this.setAttribute("normal",new Sn(h,3)),this.setAttribute("uv",new Sn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},br=class i extends Ti{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],h=[],f=new dt,u=new ae;a.push(0,0,0),l.push(0,0,1),h.push(.5,.5);for(let g=0,m=3;g<=e;g++,m+=3){let v=n+g/e*s;f.x=t*Math.cos(v),f.y=t*Math.sin(v),a.push(f.x,f.y,f.z),l.push(0,0,1),u.x=(a[m]/t+1)/2,u.y=(a[m+1]/t+1)/2,h.push(u.x,u.y)}for(let g=1;g<=e;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new Sn(a,3)),this.setAttribute("normal",new Sn(l,3)),this.setAttribute("uv",new Sn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ir=class i extends Ti{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let f=this;s=Math.floor(s),r=Math.floor(r);let u=[],g=[],m=[],v=[],y=0,L=[],b=n/2,S=0;D(),a===!1&&(t>0&&H(!0),e>0&&H(!1)),this.setIndex(u),this.setAttribute("position",new Sn(g,3)),this.setAttribute("normal",new Sn(m,3)),this.setAttribute("uv",new Sn(v,2));function D(){let C=new dt,G=new dt,F=0,p=(e-t)/n;for(let O=0;O<=r;O++){let et=[],q=O/r,lt=q*(e-t)+t;for(let xt=0;xt<=s;xt++){let ot=xt/s,vt=ot*h+l,Rt=Math.sin(vt),Gt=Math.cos(vt);G.x=lt*Rt,G.y=-q*n+b,G.z=lt*Gt,g.push(G.x,G.y,G.z),C.set(Rt,p,Gt).normalize(),m.push(C.x,C.y,C.z),v.push(ot,1-q),et.push(y++)}L.push(et)}for(let O=0;O<s;O++)for(let et=0;et<r;et++){let q=L[et][O],lt=L[et+1][O],xt=L[et+1][O+1],ot=L[et][O+1];(t>0||et!==0)&&(u.push(q,lt,ot),F+=3),(e>0||et!==r-1)&&(u.push(lt,xt,ot),F+=3)}f.addGroup(S,F,0),S+=F}function H(C){let G=y,F=new ae,p=new dt,O=0,et=C===!0?t:e,q=C===!0?1:-1;for(let xt=1;xt<=s;xt++)g.push(0,b*q,0),m.push(0,q,0),v.push(.5,.5),y++;let lt=y;for(let xt=0;xt<=s;xt++){let vt=xt/s*h+l,Rt=Math.cos(vt),Gt=Math.sin(vt);p.x=et*Gt,p.y=b*q,p.z=et*Rt,g.push(p.x,p.y,p.z),m.push(0,q,0),F.x=Rt*.5+.5,F.y=Gt*.5*q+.5,v.push(F.x,F.y),y++}for(let xt=0;xt<s;xt++){let ot=G+xt,vt=lt+xt;C===!0?u.push(vt,vt+1,ot):u.push(vt+1,vt,ot),O+=3}f.addGroup(S,O,C===!0?1:2),S+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class i extends ir{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vc=class i extends Ti{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),f(n),u(),this.setAttribute("position",new Sn(r,3)),this.setAttribute("normal",new Sn(r.slice(),3)),this.setAttribute("uv",new Sn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(D){let H=new dt,C=new dt,G=new dt;for(let F=0;F<e.length;F+=3)v(e[F+0],H),v(e[F+1],C),v(e[F+2],G),h(H,C,G,D)}function h(D,H,C,G){let F=G+1,p=[];for(let O=0;O<=F;O++){p[O]=[];let et=D.clone().lerp(C,O/F),q=H.clone().lerp(C,O/F),lt=F-O;for(let xt=0;xt<=lt;xt++)xt===0&&O===F?p[O][xt]=et:p[O][xt]=et.clone().lerp(q,xt/lt)}for(let O=0;O<F;O++)for(let et=0;et<2*(F-O)-1;et++){let q=Math.floor(et/2);et%2===0?(m(p[O][q+1]),m(p[O+1][q]),m(p[O][q])):(m(p[O][q+1]),m(p[O+1][q+1]),m(p[O+1][q]))}}function f(D){let H=new dt;for(let C=0;C<r.length;C+=3)H.x=r[C+0],H.y=r[C+1],H.z=r[C+2],H.normalize().multiplyScalar(D),r[C+0]=H.x,r[C+1]=H.y,r[C+2]=H.z}function u(){let D=new dt;for(let H=0;H<r.length;H+=3){D.x=r[H+0],D.y=r[H+1],D.z=r[H+2];let C=b(D)/2/Math.PI+.5,G=S(D)/Math.PI+.5;a.push(C,1-G)}y(),g()}function g(){for(let D=0;D<a.length;D+=6){let H=a[D+0],C=a[D+2],G=a[D+4],F=Math.max(H,C,G),p=Math.min(H,C,G);F>.9&&p<.1&&(H<.2&&(a[D+0]+=1),C<.2&&(a[D+2]+=1),G<.2&&(a[D+4]+=1))}}function m(D){r.push(D.x,D.y,D.z)}function v(D,H){let C=D*3;H.x=t[C+0],H.y=t[C+1],H.z=t[C+2]}function y(){let D=new dt,H=new dt,C=new dt,G=new dt,F=new ae,p=new ae,O=new ae;for(let et=0,q=0;et<r.length;et+=9,q+=6){D.set(r[et+0],r[et+1],r[et+2]),H.set(r[et+3],r[et+4],r[et+5]),C.set(r[et+6],r[et+7],r[et+8]),F.set(a[q+0],a[q+1]),p.set(a[q+2],a[q+3]),O.set(a[q+4],a[q+5]),G.copy(D).add(H).add(C).divideScalar(3);let lt=b(G);L(F,q+0,D,lt),L(p,q+2,H,lt),L(O,q+4,C,lt)}}function L(D,H,C,G){G<0&&D.x===1&&(a[H]=D.x-1),C.x===0&&C.z===0&&(a[H]=G/2/Math.PI+.5)}function b(D){return Math.atan2(D.z,-D.x)}function S(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ys=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xn("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,h=r-1,f;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),f=n[s]-a,f<0)l=s+1;else if(f>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let u=n[s],m=n[s+1]-u,v=(a-u)/m;return(s+v)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=e||(a.isVector2?new ae:new dt);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new dt,s=[],r=[],a=[],l=new dt,h=new _n;for(let v=0;v<=t;v++){let y=v/t;s[v]=this.getTangentAt(y,new dt)}r[0]=new dt,a[0]=new dt;let f=Number.MAX_VALUE,u=Math.abs(s[0].x),g=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=f&&(f=u,n.set(1,0,0)),g<=f&&(f=g,n.set(0,1,0)),m<=f&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let v=1;v<=t;v++){if(r[v]=r[v-1].clone(),a[v]=a[v-1].clone(),l.crossVectors(s[v-1],s[v]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(Bn(s[v-1].dot(s[v]),-1,1));r[v].applyMatrix4(h.makeRotationAxis(l,y))}a[v].crossVectors(s[v],r[v])}if(e===!0){let v=Math.acos(Bn(r[0].dot(r[t]),-1,1));v/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(v=-v);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],v*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},co=class extends ys{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new ae){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),f=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=h-this.aX,v=f-this.aY;h=m*u-v*g+this.aX,f=m*g+v*u+this.aY}return n.set(h,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hc=class extends co{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let i=0,t=0,e=0,n=0;function s(r,a,l,h){i=r,t=l,e=-3*r+3*a-2*l-h,n=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,f){s(a,l,f*(l-r),f*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,f,u,g){let m=(a-r)/f-(l-r)/(f+u)+(l-a)/u,v=(l-a)/u-(h-a)/(u+g)+(h-l)/g;m*=u,v*=u,s(a,l,m,v)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var qd=new dt,Yd=new dt,Zf=new Ou,Jf=new Ou,Kf=new Ou,Wc=class extends ys{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new dt){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let f,u;this.closed||l>0?f=s[(l-1)%r]:(Yd.subVectors(s[0],s[1]).add(s[0]),f=Yd);let g=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(qd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qd),this.curveType==="centripetal"||this.curveType==="chordal"){let v=this.curveType==="chordal"?.5:.25,y=Math.pow(f.distanceToSquared(g),v),L=Math.pow(g.distanceToSquared(m),v),b=Math.pow(m.distanceToSquared(u),v);L<1e-4&&(L=1),y<1e-4&&(y=L),b<1e-4&&(b=L),Zf.initNonuniformCatmullRom(f.x,g.x,m.x,u.x,y,L,b),Jf.initNonuniformCatmullRom(f.y,g.y,m.y,u.y,y,L,b),Kf.initNonuniformCatmullRom(f.z,g.z,m.z,u.z,y,L,b)}else this.curveType==="catmullrom"&&(Zf.initCatmullRom(f.x,g.x,m.x,u.x,this.tension),Jf.initCatmullRom(f.y,g.y,m.y,u.y,this.tension),Kf.initCatmullRom(f.z,g.z,m.z,u.z,this.tension));return n.set(Zf.calc(h),Jf.calc(h),Kf.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $d(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,h=i*l;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*l+r*i+e}function Am(i,t){let e=1-i;return e*e*t}function Em(i,t){return 2*(1-i)*i*t}function Rm(i,t){return i*i*t}function ko(i,t,e,n){return Am(i,t)+Em(i,e)+Rm(i,n)}function Cm(i,t){let e=1-i;return e*e*e*t}function Pm(i,t){let e=1-i;return 3*e*e*i*t}function Im(i,t){return 3*(1-i)*i*i*t}function Lm(i,t){return i*i*i*t}function Go(i,t,e,n,s){return Cm(i,t)+Pm(i,e)+Im(i,n)+Lm(i,s)}var sl=class extends ys{constructor(t=new ae,e=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ae){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Go(t,s.x,r.x,a.x,l.x),Go(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xc=class extends ys{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Go(t,s.x,r.x,a.x,l.x),Go(t,s.y,r.y,a.y,l.y),Go(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rl=class extends ys{constructor(t=new ae,e=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ae){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ae){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends ys{constructor(t=new dt,e=new dt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends ys{constructor(t=new ae,e=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ae){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ko(t,s.x,r.x,a.x),ko(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yc=class extends ys{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ko(t,s.x,r.x,a.x),ko(t,s.y,r.y,a.y),ko(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends ys{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ae){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],f=s[a],u=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set($d(l,h.x,f.x,u.x,g.x),$d(l,h.y,f.y,u.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ae().fromArray(s))}return this}},iu=Object.freeze({__proto__:null,ArcCurve:Hc,CatmullRomCurve3:Wc,CubicBezierCurve:sl,CubicBezierCurve3:Xc,EllipseCurve:co,LineCurve:rl,LineCurve3:qc,QuadraticBezierCurve:al,QuadraticBezierCurve3:Yc,SplineCurve:ol}),$c=class extends ys{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new iu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],h=l.getLength(),f=h===0?0:1-a/h;return l.getPointAt(f,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(l);for(let f=0;f<h.length;f++){let u=h[f];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new iu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},pa=class extends $c{constructor(t){super(),this.type="Path",this.currentPoint=new ae,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new rl(this.currentPoint.clone(),new ae(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new al(this.currentPoint.clone(),new ae(t,e),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new sl(this.currentPoint.clone(),new ae(t,e),new ae(n,s),new ae(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ol(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+l,e+h,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,h){let f=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+f,e+u,n,s,r,a,l,h),this}absellipse(t,e,n,s,r,a,l,h){let f=new co(t,e,n,s,r,a,l,h);if(this.curves.length>0){let g=f.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(f);let u=f.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kr=class extends pa{constructor(t){super(t),this.uuid=Yr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new pa().fromJSON(s))}return this}};function Dm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Yp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,h,f;if(n&&(r=Bm(i,t,r,e)),i.length>80*e){l=i[0],h=i[1];let u=l,g=h;for(let m=e;m<s;m+=e){let v=i[m],y=i[m+1];v<l&&(l=v),y<h&&(h=y),v>u&&(u=v),y>g&&(g=y)}f=Math.max(u-l,g-h),f=f!==0?32767/f:0}return ll(r,a,e,l,h,f,0),a}function Yp(i,t,e,n,s){let r;if(s===Zm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Zd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Zd(a/n|0,i[a],i[a+1],r);return r&&ho(r,r.next)&&(hl(r),r=r.next),r}function ma(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ho(e,e.next)||_i(e.prev,e,e.next)===0)){if(hl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ll(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Hm(i,n,s,r);let l=i;for(;i.prev!==i.next;){let h=i.prev,f=i.next;if(r?Um(i,n,s,r):Nm(i)){t.push(h.i,i.i,f.i),hl(i),i=f.next,l=f.next;continue}if(i=f,i===l){a?a===1?(i=Fm(ma(i),t),ll(i,t,e,n,s,r,2)):a===2&&Om(i,t,e,n,s,r):ll(ma(i),t,e,n,s,r,1);break}}}function Nm(i){let t=i.prev,e=i,n=i.next;if(_i(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,h=e.y,f=n.y,u=Math.min(s,r,a),g=Math.min(l,h,f),m=Math.max(s,r,a),v=Math.max(l,h,f),y=n.next;for(;y!==t;){if(y.x>=u&&y.x<=m&&y.y>=g&&y.y<=v&&zo(s,l,r,h,a,f,y.x,y.y)&&_i(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Um(i,t,e,n){let s=i.prev,r=i,a=i.next;if(_i(s,r,a)>=0)return!1;let l=s.x,h=r.x,f=a.x,u=s.y,g=r.y,m=a.y,v=Math.min(l,h,f),y=Math.min(u,g,m),L=Math.max(l,h,f),b=Math.max(u,g,m),S=su(v,y,t,e,n),D=su(L,b,t,e,n),H=i.prevZ,C=i.nextZ;for(;H&&H.z>=S&&C&&C.z<=D;){if(H.x>=v&&H.x<=L&&H.y>=y&&H.y<=b&&H!==s&&H!==a&&zo(l,u,h,g,f,m,H.x,H.y)&&_i(H.prev,H,H.next)>=0||(H=H.prevZ,C.x>=v&&C.x<=L&&C.y>=y&&C.y<=b&&C!==s&&C!==a&&zo(l,u,h,g,f,m,C.x,C.y)&&_i(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;H&&H.z>=S;){if(H.x>=v&&H.x<=L&&H.y>=y&&H.y<=b&&H!==s&&H!==a&&zo(l,u,h,g,f,m,H.x,H.y)&&_i(H.prev,H,H.next)>=0)return!1;H=H.prevZ}for(;C&&C.z<=D;){if(C.x>=v&&C.x<=L&&C.y>=y&&C.y<=b&&C!==s&&C!==a&&zo(l,u,h,g,f,m,C.x,C.y)&&_i(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function Fm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ho(n,s)&&Zp(n,e,e.next,s)&&cl(n,s)&&cl(s,n)&&(t.push(n.i,e.i,s.i),hl(e),hl(e.next),e=i=s),e=e.next}while(e!==i);return ma(e)}function Om(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&qm(a,l)){let h=Jp(a,l);a=ma(a,a.next),h=ma(h,h.next),ll(a,t,e,n,s,r,0),ll(h,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Bm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,h=r<a-1?t[r+1]*n:i.length,f=Yp(i,l,h,n,!1);f===f.next&&(f.steiner=!0),s.push(Xm(f))}s.sort(zm);for(let r=0;r<s.length;r++)e=km(s[r],e);return e}function zm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function km(i,t){let e=Gm(i,t);if(!e)return t;let n=Jp(e,i);return ma(n,n.next),ma(e,e.next)}function Gm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ho(i,e))return e;do{if(ho(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,a=e.x<e.next.x?e:e.next,g===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,h=a.x,f=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=h&&n!==e.x&&$p(s<f?n:r,s,h,f,s<f?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);cl(e,i)&&(g<u||g===u&&(e.x>a.x||e.x===a.x&&Vm(a,e)))&&(a=e,u=g)}e=e.next}while(e!==l);return a}function Vm(i,t){return _i(i.prev,i,t.prev)<0&&_i(t.next,i,i.next)<0}function Hm(i,t,e,n){let s=i;do s.z===0&&(s.z=su(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wm(s)}function Wm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let f=0;f<e&&(l++,a=a.nextZ,!!a);f++);let h=e;for(;l>0||h>0&&a;)l!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function su(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $p(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function zo(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&$p(i,t,e,n,s,r,a,l)}function qm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ym(i,t)&&(cl(i,t)&&cl(t,i)&&$m(i,t)&&(_i(i.prev,i,t.prev)||_i(i,t.prev,t))||ho(i,t)&&_i(i.prev,i,i.next)>0&&_i(t.prev,t,t.next)>0)}function _i(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ho(i,t){return i.x===t.x&&i.y===t.y}function Zp(i,t,e,n){let s=vc(_i(i,t,e)),r=vc(_i(i,t,n)),a=vc(_i(e,n,i)),l=vc(_i(e,n,t));return!!(s!==r&&a!==l||s===0&&yc(i,e,t)||r===0&&yc(i,n,t)||a===0&&yc(e,i,n)||l===0&&yc(e,t,n))}function yc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vc(i){return i>0?1:i<0?-1:0}function Ym(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cl(i,t){return _i(i.prev,i,i.next)<0?_i(i,t,i.next)>=0&&_i(i,i.prev,t)>=0:_i(i,t,i.prev)<0||_i(i,i.next,t)<0}function $m(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jp(i,t){let e=ru(i.i,i.x,i.y),n=ru(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zd(i,t,e,n){let s=ru(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ru(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var au=class{static triangulate(t,e,n=2){return Dm(t,e,n)}},ks=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Jd(t),Kd(n,t);let a=t.length;e.forEach(Jd);for(let h=0;h<e.length;h++)s.push(a),a+=e[h].length,Kd(n,e[h]);let l=au.triangulate(n,s);for(let h=0;h<l.length;h+=3)r.push(l.slice(h,h+3));return r}};function Jd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ga=class i extends Ti{constructor(t=new kr([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,h=t.length;l<h;l++){let f=t[l];a(f)}this.setAttribute("position",new Sn(s,3)),this.setAttribute("uv",new Sn(r,2)),this.computeVertexNormals();function a(l){let h=[],f=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,v=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:v-.1,L=e.bevelOffset!==void 0?e.bevelOffset:0,b=e.bevelSegments!==void 0?e.bevelSegments:3,S=e.extrudePath,D=e.UVGenerator!==void 0?e.UVGenerator:Jm,H,C=!1,G,F,p,O;if(S){H=S.getSpacedPoints(u),C=!0,m=!1;let $t=S.isCatmullRomCurve3?S.closed:!1;G=S.computeFrenetFrames(u,$t),F=new dt,p=new dt,O=new dt}m||(b=0,v=0,y=0,L=0);let et=l.extractPoints(f),q=et.shape,lt=et.holes;!ks.isClockWise(q)&&(q=q.reverse());for(let $t=0,ve=lt.length;$t<ve;$t++){let le=lt[$t];ks.isClockWise(le)&&(lt[$t]=le.reverse())}function ot($t){let le=10000000000000001e-36,ke=$t[0];for(let Ee=1;Ee<=$t.length;Ee++){let pn=Ee%$t.length,$e=$t[pn],yn=$e.x-ke.x,Un=$e.y-ke.y,Wn=yn*yn+Un*Un,ft=Math.max(Math.abs($e.x),Math.abs($e.y),Math.abs(ke.x),Math.abs(ke.y)),ci=le*ft*ft;if(Wn<=ci){$t.splice(pn,1),Ee--;continue}ke=$e}}ot(q),lt.forEach(ot);let vt=lt.length,Rt=q;for(let $t=0;$t<vt;$t++){let ve=lt[$t];q=q.concat(ve)}function Gt($t,ve,le){return ve||fn("ExtrudeGeometry: vec does not exist"),$t.clone().addScaledVector(ve,le)}let Tt=q.length;function Zt($t,ve,le){let ke,Ee,pn,$e=$t.x-ve.x,yn=$t.y-ve.y,Un=le.x-$t.x,Wn=le.y-$t.y,ft=$e*$e+yn*yn,ci=$e*Wn-yn*Un;if(Math.abs(ci)>Number.EPSILON){let Rn=Math.sqrt(ft),Zn=Math.sqrt(Un*Un+Wn*Wn),Se=ve.x-yn/Rn,Ye=ve.y+$e/Rn,nn=le.x-Wn/Zn,mn=le.y+Un/Zn,W=((nn-Se)*Wn-(mn-Ye)*Un)/($e*Wn-yn*Un);ke=Se+$e*W-$t.x,Ee=Ye+yn*W-$t.y;let P=ke*ke+Ee*Ee;if(P<=2)return new ae(ke,Ee);pn=Math.sqrt(P/2)}else{let Rn=!1;$e>Number.EPSILON?Un>Number.EPSILON&&(Rn=!0):$e<-Number.EPSILON?Un<-Number.EPSILON&&(Rn=!0):Math.sign(yn)===Math.sign(Wn)&&(Rn=!0),Rn?(ke=-yn,Ee=$e,pn=Math.sqrt(ft)):(ke=$e,Ee=yn,pn=Math.sqrt(ft/2))}return new ae(ke/pn,Ee/pn)}let Lt=[];for(let $t=0,ve=Rt.length,le=ve-1,ke=$t+1;$t<ve;$t++,le++,ke++)le===ve&&(le=0),ke===ve&&(ke=0),Lt[$t]=Zt(Rt[$t],Rt[le],Rt[ke]);let Jt=[],ce,It=Lt.concat();for(let $t=0,ve=vt;$t<ve;$t++){let le=lt[$t];ce=[];for(let ke=0,Ee=le.length,pn=Ee-1,$e=ke+1;ke<Ee;ke++,pn++,$e++)pn===Ee&&(pn=0),$e===Ee&&($e=0),ce[ke]=Zt(le[ke],le[pn],le[$e]);Jt.push(ce),It=It.concat(ce)}let un;if(b===0)un=ks.triangulateShape(Rt,lt);else{let $t=[],ve=[];for(let le=0;le<b;le++){let ke=le/b,Ee=v*Math.cos(ke*Math.PI/2),pn=y*Math.sin(ke*Math.PI/2)+L;for(let $e=0,yn=Rt.length;$e<yn;$e++){let Un=Gt(Rt[$e],Lt[$e],pn);be(Un.x,Un.y,-Ee),ke===0&&$t.push(Un)}for(let $e=0,yn=vt;$e<yn;$e++){let Un=lt[$e];ce=Jt[$e];let Wn=[];for(let ft=0,ci=Un.length;ft<ci;ft++){let Rn=Gt(Un[ft],ce[ft],pn);be(Rn.x,Rn.y,-Ee),ke===0&&Wn.push(Rn)}ke===0&&ve.push(Wn)}}un=ks.triangulateShape($t,ve)}let Nt=un.length,ue=y+L;for(let $t=0;$t<Tt;$t++){let ve=m?Gt(q[$t],It[$t],ue):q[$t];C?(p.copy(G.normals[0]).multiplyScalar(ve.x),F.copy(G.binormals[0]).multiplyScalar(ve.y),O.copy(H[0]).add(p).add(F),be(O.x,O.y,O.z)):be(ve.x,ve.y,0)}for(let $t=1;$t<=u;$t++)for(let ve=0;ve<Tt;ve++){let le=m?Gt(q[ve],It[ve],ue):q[ve];C?(p.copy(G.normals[$t]).multiplyScalar(le.x),F.copy(G.binormals[$t]).multiplyScalar(le.y),O.copy(H[$t]).add(p).add(F),be(O.x,O.y,O.z)):be(le.x,le.y,g/u*$t)}for(let $t=b-1;$t>=0;$t--){let ve=$t/b,le=v*Math.cos(ve*Math.PI/2),ke=y*Math.sin(ve*Math.PI/2)+L;for(let Ee=0,pn=Rt.length;Ee<pn;Ee++){let $e=Gt(Rt[Ee],Lt[Ee],ke);be($e.x,$e.y,g+le)}for(let Ee=0,pn=lt.length;Ee<pn;Ee++){let $e=lt[Ee];ce=Jt[Ee];for(let yn=0,Un=$e.length;yn<Un;yn++){let Wn=Gt($e[yn],ce[yn],ke);C?be(Wn.x,Wn.y+H[u-1].y,H[u-1].x+le):be(Wn.x,Wn.y,g+le)}}}ye(),He();function ye(){let $t=s.length/3;if(m){let ve=0,le=Tt*ve;for(let ke=0;ke<Nt;ke++){let Ee=un[ke];On(Ee[2]+le,Ee[1]+le,Ee[0]+le)}ve=u+b*2,le=Tt*ve;for(let ke=0;ke<Nt;ke++){let Ee=un[ke];On(Ee[0]+le,Ee[1]+le,Ee[2]+le)}}else{for(let ve=0;ve<Nt;ve++){let le=un[ve];On(le[2],le[1],le[0])}for(let ve=0;ve<Nt;ve++){let le=un[ve];On(le[0]+Tt*u,le[1]+Tt*u,le[2]+Tt*u)}}n.addGroup($t,s.length/3-$t,0)}function He(){let $t=s.length/3,ve=0;de(Rt,ve),ve+=Rt.length;for(let le=0,ke=lt.length;le<ke;le++){let Ee=lt[le];de(Ee,ve),ve+=Ee.length}n.addGroup($t,s.length/3-$t,1)}function de($t,ve){let le=$t.length;for(;--le>=0;){let ke=le,Ee=le-1;Ee<0&&(Ee=$t.length-1);for(let pn=0,$e=u+b*2;pn<$e;pn++){let yn=Tt*pn,Un=Tt*(pn+1),Wn=ve+ke+yn,ft=ve+Ee+yn,ci=ve+Ee+Un,Rn=ve+ke+Un;sn(Wn,ft,ci,Rn)}}}function be($t,ve,le){h.push($t),h.push(ve),h.push(le)}function On($t,ve,le){An($t),An(ve),An(le);let ke=s.length/3,Ee=D.generateTopUV(n,s,ke-3,ke-2,ke-1);rn(Ee[0]),rn(Ee[1]),rn(Ee[2])}function sn($t,ve,le,ke){An($t),An(ve),An(ke),An(ve),An(le),An(ke);let Ee=s.length/3,pn=D.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);rn(pn[0]),rn(pn[1]),rn(pn[3]),rn(pn[1]),rn(pn[2]),rn(pn[3])}function An($t){s.push(h[$t*3+0]),s.push(h[$t*3+1]),s.push(h[$t*3+2])}function rn($t){r.push($t.x),r.push($t.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Km(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new iu[s.type]().fromJSON(s)),new i(n,t.options)}},Jm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],h=t[n*3+1],f=t[s*3],u=t[s*3+1];return[new ae(r,a),new ae(l,h),new ae(f,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],h=t[e*3+2],f=t[n*3],u=t[n*3+1],g=t[n*3+2],m=t[s*3],v=t[s*3+1],y=t[s*3+2],L=t[r*3],b=t[r*3+1],S=t[r*3+2];return Math.abs(l-u)<Math.abs(a-f)?[new ae(a,1-h),new ae(f,1-g),new ae(m,1-y),new ae(L,1-S)]:[new ae(l,1-h),new ae(u,1-g),new ae(v,1-y),new ae(b,1-S)]}};function Km(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fl=class i extends Vc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var xa=class i extends Ti{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),h=Math.floor(s),f=l+1,u=h+1,g=t/l,m=e/h,v=[],y=[],L=[],b=[];for(let S=0;S<u;S++){let D=S*m-a;for(let H=0;H<f;H++){let C=H*g-r;y.push(C,-D,0),L.push(0,0,1),b.push(H/l),b.push(1-S/h)}}for(let S=0;S<h;S++)for(let D=0;D<l;D++){let H=D+f*S,C=D+f*(S+1),G=D+1+f*(S+1),F=D+1+f*S;v.push(H,C,F),v.push(C,G,F)}this.setIndex(v),this.setAttribute("position",new Sn(y,3)),this.setAttribute("normal",new Sn(L,3)),this.setAttribute("uv",new Sn(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ul=class i extends Ti{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],h=[],f=[],u=[],g=t,m=(e-t)/s,v=new dt,y=new ae;for(let L=0;L<=s;L++){for(let b=0;b<=n;b++){let S=r+b/n*a;v.x=g*Math.cos(S),v.y=g*Math.sin(S),h.push(v.x,v.y,v.z),f.push(0,0,1),y.x=(v.x/e+1)/2,y.y=(v.y/e+1)/2,u.push(y.x,y.y)}g+=m}for(let L=0;L<s;L++){let b=L*(n+1);for(let S=0;S<n;S++){let D=S+b,H=D,C=D+n+1,G=D+n+2,F=D+1;l.push(H,C,F),l.push(C,G,F)}}this.setIndex(l),this.setAttribute("position",new Sn(h,3)),this.setAttribute("normal",new Sn(f,3)),this.setAttribute("uv",new Sn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Rs=class i extends Ti{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),f=0,u=[],g=new dt,m=new dt,v=[],y=[],L=[],b=[];for(let S=0;S<=n;S++){let D=[],H=S/n,C=a+H*l,G=t*Math.cos(C),F=Math.sqrt(t*t-G*G),p=0;S===0&&a===0?p=.5/e:S===n&&h===Math.PI&&(p=-.5/e);for(let O=0;O<=e;O++){let et=O/e,q=s+et*r;g.x=-F*Math.cos(q),g.y=G,g.z=F*Math.sin(q),y.push(g.x,g.y,g.z),m.copy(g).normalize(),L.push(m.x,m.y,m.z),b.push(et+p,1-H),D.push(f++)}u.push(D)}for(let S=0;S<n;S++)for(let D=0;D<e;D++){let H=u[S][D+1],C=u[S][D],G=u[S+1][D],F=u[S+1][D+1];(S!==0||a>0)&&v.push(H,C,F),(S!==n-1||h<Math.PI)&&v.push(C,G,F)}this.setIndex(v),this.setAttribute("position",new Sn(y,3)),this.setAttribute("normal",new Sn(L,3)),this.setAttribute("uv",new Sn(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function wa(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(jd(s))s.isRenderTargetTexture?(xn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(jd(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ji(i){let t={};for(let e=0;e<i.length;e++){let n=wa(i[e]);for(let s in n)t[s]=n[s]}return t}function jd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Hn.workingColorSpace}var Kp={clone:wa,merge:Ji},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cs=class extends er{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wa(t.uniforms),this.uniformsGroups=jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Tn().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ei().fromArray(s.value);break;case"m3":this.uniforms[n].value=new wn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _n().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zc=class extends Cs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sr=class extends er{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vi=class extends er{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=hh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jc=class extends er{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kc=class extends er{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ja(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jc=class extends Gr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case eu:r=t,l=2*e-n;break;case nu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case eu:a=t,h=2*n-e;break;case nu:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let f=(n-e)*.5,u=this.valueSize;this._weightPrev=f/(e-l),this._weightNext=f/(h-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,f=h-l,u=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,v=this._weightNext,y=(n-e)/(s-e),L=y*y,b=L*y,S=-m*b+2*m*L-m*y,D=(1+m)*b+(-1.5-2*m)*L+(-.5+m)*y+1,H=(-1-v)*b+(1.5+v)*L+.5*y,C=v*b-v*L;for(let G=0;G!==l;++G)r[G]=S*a[u+G]+D*a[f+G]+H*a[h+G]+C*a[g+G];return r}},Qc=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,f=h-l,u=(n-e)/(s-e),g=1-u;for(let m=0;m!==l;++m)r[m]=a[f+m]*g+a[h+m]*u;return r}},th=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eh=class extends Gr{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,f=h-l,u=this.inTangents,g=this.outTangents;if(!u||!g){let y=(n-e)/(s-e),L=1-y;for(let b=0;b!==l;++b)r[b]=a[f+b]*L+a[h+b]*y;return r}let m=l*2,v=t-1;for(let y=0;y!==l;++y){let L=a[f+y],b=a[h+y],S=v*m+y*2,D=g[S],H=g[S+1],C=t*m+y*2,G=u[C],F=u[C+1],p=ng(n,e,D,G,s);r[y]=jp(p,L,H,F,b)}return r}};function jp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function eg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ng(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=jp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=eg(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var vs=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ja(e,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ja(t.times,Array),values:Ja(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mc(t.settings)&&(n.settings={inTangents:Ja(t.settings.inTangents,Array),outTangents:Ja(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case Uc:e=this.InterpolantFactoryMethodLinear;break;case Tc:e=this.InterpolantFactoryMethodSmooth;break;case Qf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xn("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Uc;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return Qf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mc(this.settings)&&(Qd(this.settings.inTangents,t),Qd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mc(this.settings)&&(tp(this.settings.inTangents,t),tp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fn("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fn("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){fn("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){fn("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&sm(s))for(let l=0,h=s.length;l!==h;++l){let f=s[l];if(isNaN(f)){fn("KeyframeTrack: Value is not a valid number.",this,l,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tc,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,f=t[l],u=t[l+1];if(f!==u&&(l!==1||f!==t[0]))if(s)h=!0;else{let g=l*n,m=g-n,v=g+n;for(let y=0;y!==n;++y){let L=e[g+y];if(L!==e[m+y]||L!==e[v+y]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let g=l*n,m=a*n;for(let v=0;v!==n;++v)e[m+v]=e[g+v]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,h=a*n,f=0;f!==n;++f)e[h+f]=e[l+f];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function tp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vs.prototype.ValueTypeName="";vs.prototype.TimeBufferType=Float32Array;vs.prototype.ValueBufferType=Float32Array;vs.prototype.DefaultInterpolation=Uc;var Vr=class extends vs{constructor(t,e,n){super(t,e,n)}};Vr.prototype.ValueTypeName="bool";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=Vo;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}};nh.prototype.ValueTypeName="color";var ih=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}};ih.prototype.ValueTypeName="number";var sh=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),f=t*l;for(let u=f+l;f!==u;f+=4)Ei.slerpFlat(r,0,a,f-l,a,f,h);return r}},dl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sh(this.times,this.values,this.getValueSize(),t)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends vs{constructor(t,e,n){super(t,e,n)}};Hr.prototype.ValueTypeName="string";Hr.prototype.ValueBufferType=Array;Hr.prototype.DefaultInterpolation=Vo;Hr.prototype.InterpolantFactoryMethodLinear=void 0;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}};rh.prototype.ValueTypeName="vector";var ah=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,h,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,g){return f.push(u,g),this},this.removeHandler=function(u){let g=f.indexOf(u);return g!==-1&&f.splice(g,2),this},this.getHandler=function(u){for(let g=0,m=f.length;g<m;g+=2){let v=f[g],y=f[g+1];if(v.global&&(v.lastIndex=0),v.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qp=new ah,oh=class{constructor(t){this.manager=t!==void 0?t:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var pl=class extends ls{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tn(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ml=class extends pl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ls.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jf=new _n,ep=new dt,np=new dt,lh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=fs,this.map=null,this.mapPass=null,this.matrix=new _n,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new ei(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(ep),np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(np),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){jf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,f=s?s.y/r.y:0;t.coordinateSystem===eo||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+f,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+f,0,0,.5,.5,0,0,0,1),e.multiply(jf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bc=new dt,Sc=new Ei,Js=new dt,gl=class extends ls{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _n,this.projectionMatrix=new _n,this.projectionMatrixInverse=new _n,this.coordinateSystem=Ts,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bc,Sc,Js),Js.x===1&&Js.y===1&&Js.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,Sc,Js.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(bc,Sc,Js),Js.x===1&&Js.y===1&&Js.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,Sc,Js.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Br=new dt,ip=new ae,sp=new ae,as=class extends gl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fc*2*Math.atan(Math.tan(Tf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Br.x,Br.y).multiplyScalar(-t/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Br.x,Br.y).multiplyScalar(-t/Br.z)}getViewSize(t,e){return this.getViewBounds(t,ip,sp),e.subVectors(sp,ip)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tf*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,f=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/f,s*=a.width/h,n*=a.height/f}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xl=class extends gl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,a=r+f*this.view.width,l-=u*this.view.offsetY,h=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ou=class extends lh{constructor(){super(new xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_l=class extends pl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ls.DEFAULT_UP),this.updateMatrix(),this.target=new ls,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ka=-90,ja=1,fo=class extends ls{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new as(Ka,ja,t,e);s.layers=this.layers,this.add(s);let r=new as(Ka,ja,t,e);r.layers=this.layers,this.add(r);let a=new as(Ka,ja,t,e);a.layers=this.layers,this.add(a);let l=new as(Ka,ja,t,e);l.layers=this.layers,this.add(l);let h=new as(Ka,ja,t,e);h.layers=this.layers,this.add(h);let f=new as(Ka,ja,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,h]=e;for(let f of e)this.remove(f);if(t===Ts)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,f,u]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let L=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;t.isWebGLRenderer===!0?b=t.state.buffers.depth.getReversed():b=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),n.texture.mipmapsAutoUpdate=L,t.setRenderTarget(n,5,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(g,m,v),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},ch=class extends as{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",ig=new RegExp("["+zu+"]","g"),ku="[^"+zu+"]",sg="[^"+zu.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",ku),ag=/(WCOD+)?/.source.replace("WCOD",sg),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),cg=new RegExp("^"+rg+ag+og+lg+"$"),hg=["material","materials","bones","map"],wc=["__proto__","constructor","prototype"],lu=class{constructor(t,e,n){let s=n||di.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},di=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(t){let e=cg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){xn("PropertyBinding: No target node found for track: "+this.path+".");return}if(wc.includes(n)||wc.includes(e.objectIndex)||wc.includes(s)||wc.includes(r)){fn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=e.objectIndex;switch(n){case"materials":if(!t.material){fn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===f){f=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(f!==void 0){if(t[f]===void 0){fn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let a=t[s];if(a===void 0){let f=e.nodeName;fn("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){fn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};di.Composite=lu;di.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};di.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};di.prototype.GetterByBindingType=[di.prototype._getValue_direct,di.prototype._getValue_array,di.prototype._getValue_arrayElement,di.prototype._getValue_toArray];di.prototype.SetterByBindingTypeAndVersioning=[[di.prototype._setValue_direct,di.prototype._setValue_direct_setNeedsUpdate,di.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[di.prototype._setValue_array,di.prototype._setValue_array_setNeedsUpdate,di.prototype._setValue_array_setMatrixWorldNeedsUpdate],[di.prototype._setValue_arrayElement,di.prototype._setValue_arrayElement_setNeedsUpdate,di.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[di.prototype._setValue_fromArray,di.prototype._setValue_fromArray_setNeedsUpdate,di.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);var rp=new _n,_a=class{constructor(t,e,n=0,s=1/0){this.ray=new Qo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new so,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fn("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rp),this}intersectObject(t,e=!0,n=[]){return cu(t,this,n,e),n.sort(ap),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)cu(t[s],this,n,e);return n.sort(ap),n}};function ap(i,t){return i.distance-t.distance}function cu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)cu(r[a],t,e,!0)}}var hu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Gu(i,t,e,n){let s=fg(n);switch(e){case Cu:return i*t;case mh:return i*t/s.components*s.byteLength;case gh:return i*t/s.components*s.byteLength;case qr:return i*t*2/s.components*s.byteLength;case xh:return i*t*2/s.components*s.byteLength;case Pu:return i*t*3/s.components*s.byteLength;case Hs:return i*t*4/s.components*s.byteLength;case _h:return i*t*4/s.components*s.byteLength;case bl:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vh:case bh:return Math.max(i,16)*Math.max(t,8)/4;case yh:case Mh:return Math.max(i,8)*Math.max(t,8)/2;case Sh:case wh:case Ah:case Eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Th:case Al:case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hh:case Wh:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qh:case Yh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case El:case $h:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fg(i){switch(i){case fs:case Tu:return{byteLength:1,components:1};case mo:case Au:case Vs:return{byteLength:2,components:1};case dh:case ph:return{byteLength:2,components:4};case Gs:case uh:case Ms:return{byteLength:4,components:1};case Eu:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function M0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dg(i){let t=new WeakMap;function e(h,f){let u=h.array,g=h.usage,m=u.byteLength,v=i.createBuffer();i.bindBuffer(f,v),i.bufferData(f,u,g),h.onUploadCallback();let y;if(u instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)y=i.HALF_FLOAT;else if(u instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=i.SHORT;else if(u instanceof Uint32Array)y=i.UNSIGNED_INT;else if(u instanceof Int32Array)y=i.INT;else if(u instanceof Int8Array)y=i.BYTE;else if(u instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:m}}function n(h,f,u){let g=f.array,m=f.updateRanges;if(i.bindBuffer(u,h),m.length===0)i.bufferSubData(u,0,g);else{m.sort(s);let v=0;for(let y=1;y<m.length;y++){let L=m[v],b=m[y];b.start<=L.start+L.count+1?L.count=Math.max(L.count,b.start+b.count-L.start):(++v,m[v]=b)}m.length=v+1;for(let y=0,L=m.length;y<L;y++){let b=m[y];i.bufferSubData(u,b.start*g.BYTES_PER_ELEMENT,g,b.start,b.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(h,f){return h.start-f.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=t.get(h);f&&(i.deleteBuffer(f.buffer),t.delete(h))}function l(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let u=t.get(h);if(u===void 0)t.set(h,e(h,f));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,h,f),u.version=h.version}}return{get:r,remove:a,update:l}}var pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eg=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Bg=`vec3 transformedNormal = objectNormal;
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
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t1=`#ifdef USE_GRADIENTMAP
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
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r1=`#ifdef USE_ANISOTROPY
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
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
#endif`,f1=`uniform sampler2D dfgLUT;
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
}`,u1=`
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S1=`#if defined( USE_POINTS_UV )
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
#endif`,w1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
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
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F1=`#ifdef USE_NORMALMAP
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
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j1=`float getShadowMask() {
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
}`,Q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform float backgroundBlurriness;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,bx=`#define DISTANCE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#define LAMBERT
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
}`,Px=`#define LAMBERT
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
}`,Ix=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Nx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,kx=`#define TOON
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
}`,Gx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,Xx=`uniform float rotation;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Nn={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:xg,alphatest_fragment:_g,alphatest_pars_fragment:yg,aomap_fragment:vg,aomap_pars_fragment:Mg,batching_pars_vertex:bg,batching_vertex:Sg,begin_vertex:wg,beginnormal_vertex:Tg,bsdfs:Ag,iridescence_fragment:Eg,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Cg,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Lg,color_fragment:Dg,color_pars_fragment:Ng,color_pars_vertex:Ug,color_vertex:Fg,common:Og,defaultnormal_vertex:Bg,displacementmap_pars_vertex:zg,displacementmap_vertex:kg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Vg,colorspace_fragment:Hg,colorspace_pars_fragment:Wg,envmap_fragment:Xg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Yg,envmap_pars_vertex:$g,envmap_physical_pars_fragment:r1,envmap_vertex:Zg,fog_vertex:Jg,fog_pars_vertex:Kg,fog_fragment:jg,fog_pars_fragment:Qg,gradientmap_pars_fragment:t1,lightmap_pars_fragment:e1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:s1,lights_toon_fragment:a1,lights_toon_pars_fragment:o1,lights_phong_fragment:l1,lights_phong_pars_fragment:c1,lights_physical_fragment:h1,lights_physical_pars_fragment:f1,lights_fragment_begin:u1,lights_fragment_maps:d1,lights_fragment_end:p1,lightprobes_pars_fragment:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:x1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:y1,map_fragment:v1,map_pars_fragment:M1,map_particle_fragment:b1,map_particle_pars_fragment:S1,metalnessmap_fragment:w1,metalnessmap_pars_fragment:T1,morphinstance_vertex:A1,morphcolor_vertex:E1,morphnormal_vertex:R1,morphtarget_pars_vertex:C1,morphtarget_vertex:P1,normal_fragment_begin:I1,normal_fragment_maps:L1,normal_pars_fragment:D1,normal_pars_vertex:N1,normal_vertex:U1,normalmap_pars_fragment:F1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:B1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:k1,opaque_fragment:G1,packing:V1,premultiplied_alpha_fragment:H1,project_vertex:W1,dithering_fragment:X1,dithering_pars_fragment:q1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:J1,shadowmap_vertex:K1,shadowmask_pars_fragment:j1,skinbase_vertex:Q1,skinning_pars_vertex:tx,skinning_vertex:ex,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ax,transmission_fragment:ox,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:hx,uv_vertex:fx,worldpos_vertex:ux,background_vert:dx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:_x,depth_vert:yx,depth_frag:vx,distance_vert:Mx,distance_frag:bx,equirect_vert:Sx,equirect_frag:wx,linedashed_vert:Tx,linedashed_frag:Ax,meshbasic_vert:Ex,meshbasic_frag:Rx,meshlambert_vert:Cx,meshlambert_frag:Px,meshmatcap_vert:Ix,meshmatcap_frag:Lx,meshnormal_vert:Dx,meshnormal_frag:Nx,meshphong_vert:Ux,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:zx,meshtoon_frag:kx,points_vert:Gx,points_frag:Vx,shadow_vert:Hx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:qx},Il=class extends xs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new el(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nr(5,5,5),r=new Cs({name:"CubemapFromEquirect",uniforms:wa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qi,blending:va});r.uniforms.tEquirect.value=e;let a=new ni(s,r),l=e.minFilter;return e.minFilter===ba&&(e.minFilter=Wi),new fo(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fo(1,10,null),this._boxMesh=new ni(new nr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===wr||t.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=e0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tf(i,t,e){return new Il(i,{minFilter:ba,generateMipmaps:t,type:Vs,colorSpace:Ho,depthBuffer:e})}function _o(i,t,e){return new Cs({name:i,uniforms:t,vertexShader:Nn.cube_vert,fragmentShader:e,side:qi,blending:va,depthTest:!1,depthWrite:!1})}function t0(i){return _o(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function e0(i){return _o(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yx=256,n0=256,$x=512,Wu=class{constructor(t){this._cubeMapGenerator=new Qh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zh(6/r),16),Yx),l=Math.min(2*a,n0),h=2/l,f=2/a,u=Math.max(Math.sqrt(Math.max(r*r-f*f/3-h*h/6,0)),.25*f);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tf(a,!1,!1),n.texture.minFilter=Wi);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Zx());let m=this._blurMaterial.uniforms;return m.envMap.value=g.texture,m.falloff.value=-.5/(u*u),m.level.value=Math.log2(g.width/l),m.sourceSize.value=l,m.radius.value=a>16?Math.ceil(4*u/h):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===wr||t.mapping===Xr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zh(s),n0),$x);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Zx(){return _o("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Fe={common:{diffuse:{value:new Tn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wn},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wn}},envmap:{envMap:{value:null},envMapRotation:{value:new wn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wn},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0},uvTransform:{value:new wn}},sprite:{diffuse:{value:new Tn(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wn},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0}}},or={basic:{uniforms:Ji([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:Nn.meshbasic_vert,fragmentShader:Nn.meshbasic_frag},lambert:{uniforms:Ji([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Tn(0)},envMapIntensity:{value:1}}]),vertexShader:Nn.meshlambert_vert,fragmentShader:Nn.meshlambert_frag},phong:{uniforms:Ji([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Tn(0)},specular:{value:new Tn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nn.meshphong_vert,fragmentShader:Nn.meshphong_frag},standard:{uniforms:Ji([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Tn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nn.meshphysical_vert,fragmentShader:Nn.meshphysical_frag},toon:{uniforms:Ji([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Tn(0)}}]),vertexShader:Nn.meshtoon_vert,fragmentShader:Nn.meshtoon_frag},matcap:{uniforms:Ji([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:Nn.meshmatcap_vert,fragmentShader:Nn.meshmatcap_frag},points:{uniforms:Ji([Fe.points,Fe.fog]),vertexShader:Nn.points_vert,fragmentShader:Nn.points_frag},dashed:{uniforms:Ji([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nn.linedashed_vert,fragmentShader:Nn.linedashed_frag},depth:{uniforms:Ji([Fe.common,Fe.displacementmap]),vertexShader:Nn.depth_vert,fragmentShader:Nn.depth_frag},normal:{uniforms:Ji([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:Nn.meshnormal_vert,fragmentShader:Nn.meshnormal_frag},sprite:{uniforms:Ji([Fe.sprite,Fe.fog]),vertexShader:Nn.sprite_vert,fragmentShader:Nn.sprite_frag},background:{uniforms:{uvTransform:{value:new wn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nn.background_vert,fragmentShader:Nn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wn}},vertexShader:Nn.backgroundCube_vert,fragmentShader:Nn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nn.cube_vert,fragmentShader:Nn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nn.equirect_vert,fragmentShader:Nn.equirect_frag},distance:{uniforms:Ji([Fe.common,Fe.displacementmap,{referencePosition:{value:new dt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nn.distance_vert,fragmentShader:Nn.distance_frag},shadow:{uniforms:Ji([Fe.lights,Fe.fog,{color:{value:new Tn(0)},opacity:{value:1}}]),vertexShader:Nn.shadow_vert,fragmentShader:Nn.shadow_frag}};or.physical={uniforms:Ji([or.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wn},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wn},sheen:{value:0},sheenColor:{value:new Tn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wn},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wn},attenuationDistance:{value:0},attenuationColor:{value:new Tn(0)},specularColor:{value:new Tn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wn},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wn}}]),vertexShader:Nn.meshphysical_vert,fragmentShader:Nn.meshphysical_frag};var Kh={r:0,b:0,g:0},Jx=new _n,b0=new wn;b0.set(-1,0,0,0,1,0,0,0,1);function Kx(i,t,e,n,s,r){let a=new Tn(0),l=s===!0?0:1,h,f,u=null,g=0,m=null,v=new WeakMap,y=null;function L(G){let F=G.isScene===!0?G.background:null;if(F&&F.isTexture){let p=F.mapping;(p===wr||p===Xr||p===vl||p===Ml)&&G.backgroundBlurriness>0&&F.isPMREMTexture===!1?F=b(G):F=t.get(F)}return F}function b(G){let F=G.background,p=v.get(G);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},v.set(G,p));let O=G.backgroundBlurriness;if(p.texture!==F||p.version!==F.pmremVersion||p.blurriness!==O){let et=F.image;if(!(et&&(F.isCubeTexture===!0?et.length===6&&et.includes(void 0)===!1:et.height>0)))return null;y===null&&(y=new Wu(i)),p.renderTarget=y.fromTexture(F,O,p.renderTarget),p.texture!==F&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),F.addEventListener("dispose",p.onTextureDispose),p.texture=F),p.version=F.pmremVersion,p.blurriness=O}return p.renderTarget.texture}function S(G){let F=!1,p=L(G);p===null?H(a,l):p&&p.isColor&&(H(p,1),F=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?e.buffers.color.setClear(0,0,0,1,r):O==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||F)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function D(G,F){let p=L(F);p&&p.isCubeTexture?(f===void 0&&(f=new ni(new nr(1,1,1),new Cs({name:"BackgroundCubeMaterial",uniforms:wa(or.backgroundCube.uniforms),vertexShader:or.backgroundCube.vertexShader,fragmentShader:or.backgroundCube.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(O,et,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=p,f.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(F.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(b0),f.material.toneMapped=Hn.getTransfer(p.colorSpace)!==jn,(u!==p||g!==p.version||m!==i.toneMapping)&&(f.material.needsUpdate=!0,u=p,g=p.version,m=i.toneMapping),f.layers.enableAll(),G.unshift(f,f.geometry,f.material,0,0,null)):p&&p.isTexture&&(h===void 0&&(h=new ni(new xa(2,2),new Cs({name:"BackgroundMaterial",uniforms:wa(or.background.uniforms),vertexShader:or.background.vertexShader,fragmentShader:or.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=p,h.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,h.material.toneMapped=Hn.getTransfer(p.colorSpace)!==jn,p.matrixAutoUpdate===!0&&p.updateMatrix(),h.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||g!==p.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=p,g=p.version,m=i.toneMapping),h.layers.enableAll(),G.unshift(h,h.geometry,h.material,0,0,null))}function H(G,F){G.getRGB(Kh,Bu(i)),e.buffers.color.setClear(Kh.r,Kh.g,Kh.b,F,r)}function C(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),v=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(G,F=1){a.set(G),l=F,H(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(G){l=G,H(a,l)},render:S,addToRenderList:D,dispose:C}}function jx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function l(lt,xt,ot,vt,Rt){let Gt=!1,Tt=g(lt,vt,ot,xt);r!==Tt&&(r=Tt,f(r.object)),Gt=v(lt,vt,ot,Rt),Gt&&y(lt,vt,ot,Rt),Rt!==null&&t.update(Rt,i.ELEMENT_ARRAY_BUFFER),(Gt||a)&&(a=!1,C(lt,xt,ot,vt),Rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Rt).buffer))}function h(){return i.createVertexArray()}function f(lt){return i.bindVertexArray(lt)}function u(lt){return i.deleteVertexArray(lt)}function g(lt,xt,ot,vt){let Rt=vt.wireframe===!0,Gt=n[xt.id];Gt===void 0&&(Gt={},n[xt.id]=Gt);let Tt=lt.isInstancedMesh===!0?lt.id:0,Zt=Gt[Tt];Zt===void 0&&(Zt={},Gt[Tt]=Zt);let Lt=Zt[ot.id];Lt===void 0&&(Lt={},Zt[ot.id]=Lt);let Jt=Lt[Rt];return Jt===void 0&&(Jt=m(h()),Lt[Rt]=Jt),Jt}function m(lt){let xt=[],ot=[],vt=[];for(let Rt=0;Rt<e;Rt++)xt[Rt]=0,ot[Rt]=0,vt[Rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:xt,enabledAttributes:ot,attributeDivisors:vt,object:lt,attributes:{},index:null}}function v(lt,xt,ot,vt){let Rt=r.attributes,Gt=xt.attributes,Tt=0,Zt=ot.getAttributes();for(let Lt in Zt)if(Zt[Lt].location>=0){let ce=Rt[Lt],It=Gt[Lt];if(It===void 0&&(Lt==="instanceMatrix"&&lt.instanceMatrix&&(It=lt.instanceMatrix),Lt==="instanceColor"&&lt.instanceColor&&(It=lt.instanceColor)),ce===void 0||ce.attribute!==It||It&&ce.data!==It.data)return!0;Tt++}return r.attributesNum!==Tt||r.index!==vt}function y(lt,xt,ot,vt){let Rt={},Gt=xt.attributes,Tt=0,Zt=ot.getAttributes();for(let Lt in Zt)if(Zt[Lt].location>=0){let ce=Gt[Lt];ce===void 0&&(Lt==="instanceMatrix"&&lt.instanceMatrix&&(ce=lt.instanceMatrix),Lt==="instanceColor"&&lt.instanceColor&&(ce=lt.instanceColor));let It={};It.attribute=ce,ce&&ce.data&&(It.data=ce.data),Rt[Lt]=It,Tt++}r.attributes=Rt,r.attributesNum=Tt,r.index=vt}function L(){let lt=r.newAttributes;for(let xt=0,ot=lt.length;xt<ot;xt++)lt[xt]=0}function b(lt){S(lt,0)}function S(lt,xt){let ot=r.newAttributes,vt=r.enabledAttributes,Rt=r.attributeDivisors;ot[lt]=1,vt[lt]===0&&(i.enableVertexAttribArray(lt),vt[lt]=1),Rt[lt]!==xt&&(i.vertexAttribDivisor(lt,xt),Rt[lt]=xt)}function D(){let lt=r.newAttributes,xt=r.enabledAttributes;for(let ot=0,vt=xt.length;ot<vt;ot++)xt[ot]!==lt[ot]&&(i.disableVertexAttribArray(ot),xt[ot]=0)}function H(lt,xt,ot,vt,Rt,Gt,Tt){Tt===!0?i.vertexAttribIPointer(lt,xt,ot,Rt,Gt):i.vertexAttribPointer(lt,xt,ot,vt,Rt,Gt)}function C(lt,xt,ot,vt){L();let Rt=vt.attributes,Gt=ot.getAttributes(),Tt=xt.defaultAttributeValues;for(let Zt in Gt){let Lt=Gt[Zt];if(Lt.location>=0){let Jt=Rt[Zt];if(Jt===void 0&&(Zt==="instanceMatrix"&&lt.instanceMatrix&&(Jt=lt.instanceMatrix),Zt==="instanceColor"&&lt.instanceColor&&(Jt=lt.instanceColor)),Jt!==void 0){let ce=Jt.normalized,It=Jt.itemSize,un=t.get(Jt);if(un===void 0)continue;let Nt=un.buffer,ue=un.type,ye=un.bytesPerElement,He=ue===i.INT||ue===i.UNSIGNED_INT||Jt.gpuType===uh;if(Jt.isInterleavedBufferAttribute){let de=Jt.data,be=de.isInterleavedBuffer===!0?de.stride:de.itemSize,On=Jt.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let sn=0;sn<Lt.locationSize;sn++)S(Lt.location+sn,de.meshPerAttribute);lt.isInstancedMesh!==!0&&vt._maxInstanceCount===void 0&&(vt._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let sn=0;sn<Lt.locationSize;sn++)b(Lt.location+sn);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let sn=0;sn<Lt.locationSize;sn++)H(Lt.location+sn,It/Lt.locationSize,ue,ce,be*ye,(On+It/Lt.locationSize*sn)*ye,He)}else{if(Jt.isInstancedBufferAttribute){for(let de=0;de<Lt.locationSize;de++)S(Lt.location+de,Jt.meshPerAttribute);lt.isInstancedMesh!==!0&&vt._maxInstanceCount===void 0&&(vt._maxInstanceCount=Jt.meshPerAttribute*Jt.count)}else for(let de=0;de<Lt.locationSize;de++)b(Lt.location+de);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let de=0;de<Lt.locationSize;de++)H(Lt.location+de,It/Lt.locationSize,ue,ce,It*ye,It/Lt.locationSize*de*ye,He)}}else if(Tt!==void 0){let ce=Tt[Zt];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(Lt.location,ce);break;case 3:i.vertexAttrib3fv(Lt.location,ce);break;case 4:i.vertexAttrib4fv(Lt.location,ce);break;default:i.vertexAttrib1fv(Lt.location,ce)}}}}D()}function G(){et();for(let lt in n){let xt=n[lt];for(let ot in xt){let vt=xt[ot];for(let Rt in vt){let Gt=vt[Rt];for(let Tt in Gt)u(Gt[Tt].object),delete Gt[Tt];delete vt[Rt]}}delete n[lt]}}function F(lt){if(n[lt.id]===void 0)return;let xt=n[lt.id];for(let ot in xt){let vt=xt[ot];for(let Rt in vt){let Gt=vt[Rt];for(let Tt in Gt)u(Gt[Tt].object),delete Gt[Tt];delete vt[Rt]}}delete n[lt.id]}function p(lt){for(let xt in n){let ot=n[xt];for(let vt in ot){let Rt=ot[vt];if(Rt[lt.id]===void 0)continue;let Gt=Rt[lt.id];for(let Tt in Gt)u(Gt[Tt].object),delete Gt[Tt];delete Rt[lt.id]}}}function O(lt){for(let xt in n){let ot=n[xt],vt=lt.isInstancedMesh===!0?lt.id:0,Rt=ot[vt];if(Rt!==void 0){for(let Gt in Rt){let Tt=Rt[Gt];for(let Zt in Tt)u(Tt[Zt].object),delete Tt[Zt];delete Rt[Gt]}delete ot[vt],Object.keys(ot).length===0&&delete n[xt]}}}function et(){q(),a=!0,r!==s&&(r=s,f(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:et,resetDefaultState:q,dispose:G,releaseStatesOfGeometry:F,releaseStatesOfObject:O,releaseStatesOfProgram:p,initAttributes:L,enableAttribute:b,disableUnusedAttributes:D}}function Qx(i,t,e){let n;function s(h){n=h}function r(h,f){i.drawArrays(n,h,f),e.update(f,n,1)}function a(h,f,u){u!==0&&(i.drawArraysInstanced(n,h,f,u),e.update(f,n,u))}function l(h,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=f[v];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function t_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Hs&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let O=p===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==fs&&p!==Ms&&!O&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",u=h(f);u!==f&&(xn("WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&xn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&xn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),S=i.getParameter(i.MAX_VERTEX_ATTRIBS),D=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),H=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),G=i.getParameter(i.MAX_SAMPLES),F=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:f,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:v,maxVertexTextures:y,maxTextureSize:L,maxCubemapSize:b,maxAttributes:S,maxVertexUniforms:D,maxVaryings:H,maxFragmentUniforms:C,maxSamples:G,samples:F}}function e_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new gs,l=new wn,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let v=g.length!==0||m||n!==0||s;return s=m,n=g.length,v},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,m){e=u(g,m,0)},this.setState=function(g,m,v){let y=g.clippingPlanes,L=g.clipIntersection,b=g.clipShadows,S=i.get(g);if(!s||y===null||y.length===0||r&&!b)r?u(null):f();else{let D=r?0:n,H=D*4,C=S.clippingState||null;h.value=C,C=u(y,m,H,v);for(let G=0;G!==H;++G)C[G]=e[G];S.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=D}};function f(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(g,m,v,y){let L=g!==null?g.length:0,b=null;if(L!==0){if(b=h.value,y!==!0||b===null){let S=v+L*4,D=m.matrixWorldInverse;l.getNormalMatrix(D),(b===null||b.length<S)&&(b=new Float32Array(S));for(let H=0,C=v;H!==L;++H,C+=4)a.copy(g[H]).applyMatrix4(D,l),a.normal.toArray(b,C),b[C+3]=a.constant}h.value=b,h.needsUpdate=!0}return t.numPlanes=L,t.numIntersection=0,b}}var i0=256,n_=3,i_=20,S0=256,w0=16,s_=3,r_=new dt,a_=new Tn,xo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=r_}=r,h=this._renderer;this._setSize(a);let f=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let g=h.autoClear,m=h.autoClearColor,v=h.autoClearDepth,y=h.autoClearStencil,L=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,L===null&&(t.background=h.getClearColor(a_));let b=new fo(n,s,u);return b.position.copy(l),b.update(h,t),h.autoClear=g,h.autoClearColor=m,h.autoClearDepth=v,h.autoClearStencil=y,t.background=L,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(i0,Zh(t))}_fromTexture(t,e){t.mapping===wr||t.mapping===Xr?this._setSize(t.image.length===0?i0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tf(t,!1,!1),n=Math.log2(t)-n_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o_(),this._integrationMaterial=l_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/w0);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-s_)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(S0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function o_(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S0}u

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
	`)}function l_(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:w0}},`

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
	`)}function c_(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function h_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,v=!1){return m==null?null:v?a(m):r(m)}function r(m){if(m&&m.isTexture){let v=m.mapping;if(v===vl||v===Ml)if(t.has(m)){let y=t.get(m).texture;return l(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let L=new Il(y.height);return L.fromEquirectangularTexture(i,m),t.set(m,L),m.addEventListener("dispose",f),l(L.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let v=m.mapping,y=v===vl||v===Ml,L=v===wr||v===Xr;if(y||L){let b=e.get(m),S=b!==void 0?b.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==S)return n===null&&(n=new xo(i)),b=y?n.fromEquirectangular(m,b):n.fromCubemap(m,b),b.texture.pmremVersion=m.pmremVersion,e.set(m,b),b.texture;if(b!==void 0)return b.texture;{let D=m.image;return y&&D&&D.height>0||L&&D&&h(D)?(n===null&&(n=new xo(i)),b=y?n.fromEquirectangular(m):n.fromCubemap(m),b.texture.pmremVersion=m.pmremVersion,e.set(m,b),m.addEventListener("dispose",u),b.texture):null}}}return m}function l(m,v){return v===vl?m.mapping=wr:v===Ml&&(m.mapping=Xr),m}function h(m){let v=0,y=6;for(let L=0;L<y;L++)m[L]!==void 0&&v++;return v===y}function f(m){let v=m.target;v.removeEventListener("dispose",f);let y=t.get(v);y!==void 0&&(t.delete(v),y.dispose())}function u(m){let v=m.target;v.removeEventListener("dispose",u);let y=e.get(v);y!==void 0&&(e.delete(v),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function f_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ks("WebGLRenderer: "+n+" extension not supported."),s}}}function u_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let b in y.attributes)t.remove(y.attributes[b]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let L=r.get(y);L&&(t.remove(L),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function f(y,L){return s[L.id]!==void 0||(L.addEventListener("dispose",l),s[L.id]=new WeakRef(L),a.register(L,L.id,L),e.memory.geometries++),L}function u(y){let L=y.attributes;for(let b in L)t.update(L[b],i.ARRAY_BUFFER)}function g(y){let L=y.index,b=y.attributes.position,S=0;if(b===void 0)return;let D=L!==null?L.count:b.count-1,H=b.count>=65535?Jo:Zo,C=new H(Math.ceil(D/3)*6,1),G=C.array;if(L!==null){let p=L.array;S=L.version;for(let O=0,et=0;O<D;O+=3){let q=p[O+0],lt=p[O+1],xt=p[O+2];G[et++]=q,G[et++]=lt,G[et++]=lt,G[et++]=xt,G[et++]=xt,G[et++]=q}}else{S=b.version;for(let p=0,O=0;p<D;p+=3){let et=p+0,q=p+1,lt=p+2;G[O++]=et,G[O++]=q,G[O++]=q,G[O++]=lt,G[O++]=lt,G[O++]=et}}C.version=S;let F=r.get(y);F&&t.remove(F),r.set(y,C)}function m(y){let L=r.get(y);if(L){let b=y.index;b!==null&&L.version<b.version&&g(y)}else g(y);return r.get(y)}function v(){for(let y in s){let L=s[y].deref();L!==void 0&&h(L)}}return{get:f,update:u,getWireframeAttribute:m,dispose:v}}function d_(i,t,e){let n;function s(g){n=g}let r,a;function l(g){r=g.type,a=g.bytesPerElement}function h(g,m){i.drawElements(n,m,r,g*a),e.update(m,n,1)}function f(g,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,g*a,v),e.update(m,n,v))}function u(g,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,g,0,v);let L=0;for(let b=0;b<v;b++)L+=m[b];e.update(L,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=u}function p_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:fn("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,t,e){let n=new WeakMap,s=new ei;function r(a,l,h){let f=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=u!==void 0?u.length:0,m=n.get(l);if(m===void 0||m.count!==g){let et=function(){p.dispose(),n.delete(l),l.removeEventListener("dispose",et)};m!==void 0&&m.texture.dispose();let v=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,L=l.morphAttributes.color!==void 0,b=l.morphAttributes.position||[],S=l.morphAttributes.normal||[],D=l.morphAttributes.color||[],H=0;v===!0&&(H=1),y===!0&&(H=2),L===!0&&(H=3);let C=l.attributes.position.count*H,G=1;C>t.maxTextureSize&&(G=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let F=new Float32Array(C*G*4*g),p=new Yo(F,C,G,g);p.type=Ms,p.needsUpdate=!0;let O=H*4;for(let q=0;q<g;q++){let lt=b[q],xt=S[q],ot=D[q],vt=C*G*4*q;for(let Rt=0;Rt<lt.count;Rt++){let Gt=Rt*O;v===!0&&(s.fromBufferAttribute(lt,Rt),F[vt+Gt+0]=s.x,F[vt+Gt+1]=s.y,F[vt+Gt+2]=s.z,F[vt+Gt+3]=0),y===!0&&(s.fromBufferAttribute(xt,Rt),F[vt+Gt+4]=s.x,F[vt+Gt+5]=s.y,F[vt+Gt+6]=s.z,F[vt+Gt+7]=0),L===!0&&(s.fromBufferAttribute(ot,Rt),F[vt+Gt+8]=s.x,F[vt+Gt+9]=s.y,F[vt+Gt+10]=s.z,F[vt+Gt+11]=ot.itemSize===4?s.w:1)}}m={count:g,texture:p,size:new ae(C,G)},n.set(l,m),l.addEventListener("dispose",et)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let v=0;for(let L=0;L<f.length;L++)v+=f[L];let y=l.morphTargetsRelative?1:1-v;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",f)}h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function g_(i,t,e,n,s){let r=new WeakMap;function a(f){let u=s.render.frame,g=f.geometry,m=t.get(f,g);if(r.get(m)!==u&&(t.update(m),r.set(m,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),r.get(f)!==u&&(e.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,i.ARRAY_BUFFER),r.set(f,u))),f.isSkinnedMesh){let v=f.skeleton;r.get(v)!==u&&(v.update(),r.set(v,u))}return m}function l(){r=new WeakMap}function h(f){let u=f.target;u.removeEventListener("dispose",h),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:l}}var x_={[xu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[yl]:"ACES_FILMIC_TONE_MAPPING",[Mu]:"AGX_TONE_MAPPING",[bu]:"NEUTRAL_TONE_MAPPING",[vu]:"CUSTOM_TONE_MAPPING"};function __(i,t,e,n,s,r){let a=new xs(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,f=null,u=new Ti;u.setAttribute("position",new Sn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Sn([0,2,0,0,2,0],2));let g=new Zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ni(u,g),v=new xl(-1,1,1,-1,0,1),y=null,L=null,b=!1,S,D=null,H=[],C=!1,G=performance.now();this.setSize=function(F,p){a.setSize(F,p),l!==null&&l.setSize(F,p),h!==null&&h.setSize(F,p);for(let O=0;O<H.length;O++){let et=H[O];et.setSize&&et.setSize(F,p)}},this.setEffects=function(F){H=F,C=H.length>0&&H[0].isRenderPass===!0;let p=a.width,O=a.height;H.length>0&&l===null&&(l=new xs(p,O,{type:Vs,depthBuffer:!1,stencilBuffer:!1}),h=new xs(p,O,{type:Vs,depthBuffer:!1,stencilBuffer:!1}));let et=s===!0&&H.some(q=>q.needsDepthTexture===!0);et!==(a.depthTexture!==null)&&(et===!0&&f===null&&(f=new Mr(p,O),r===!0&&(f.format=rr,f.type=Sa)),a.dispose(),a.depthTexture=et?f:null,a.resolveDepthBuffer=et,a.storeMultisampledDepthBuffer=et);for(let q=0;q<H.length;q++){let lt=H[q];lt.setSize&&lt.setSize(p,O),et&&lt.needsDepthTexture===!0&&lt.setDepthTexture&&lt.setDepthTexture(f)}},this.begin=function(F,p){if(b||F.toneMapping===sr&&H.length===0)return!1;if(D=p,p!==null){let O=p.width,et=p.height;(a.width!==O||a.height!==et)&&this.setSize(O,et)}return C===!1&&F.setRenderTarget(a),S=F.toneMapping,F.toneMapping=sr,!0},this.hasRenderPass=function(){return C},this.end=function(F){F.toneMapping=S,b=!0;let p=performance.now(),O=(p-G)/1e3;G=p;let et=a,q=l;for(let lt=0;lt<H.length;lt++){let xt=H[lt];xt.enabled!==!1&&(xt.render(F,q,et,O),xt.needsSwap!==!1&&(et=q,q=q===l?h:l))}if(y!==F.outputColorSpace||L!==F.toneMapping){y=F.outputColorSpace,L=F.toneMapping,g.defines={},Hn.getTransfer(y)===jn&&(g.defines.SRGB_TRANSFER="");let lt=x_[L];lt&&(g.defines[lt]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=et.texture,F.setRenderTarget(D),F.render(m,v),D=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f!==null&&f.dispose(),u.dispose(),g.dispose()}}var T0=new os,A0=new Mr(1,1),E0=new nl(1),R0=new Yo,C0=new zc,P0=new el,s0=[],r0=[],a0=new Float32Array(16),o0=new Float32Array(9),l0=new Float32Array(4);function yo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=s0[s];if(r===void 0&&(r=new Float32Array(s),s0[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Di(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ni(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nf(i,t){let e=r0[t];e===void 0&&(e=new Int32Array(t),r0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Di(e,t))return;i.uniform2fv(this.addr,t),Ni(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Di(e,t))return;i.uniform3fv(this.addr,t),Ni(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Di(e,t))return;i.uniform4fv(this.addr,t),Ni(e,t)}}function S_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Di(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ni(e,t)}else{if(Di(e,n))return;l0.set(n),i.uniformMatrix2fv(this.addr,!1,l0),Ni(e,n)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Di(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ni(e,t)}else{if(Di(e,n))return;o0.set(n),i.uniformMatrix3fv(this.addr,!1,o0),Ni(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Di(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ni(e,t)}else{if(Di(e,n))return;a0.set(n),i.uniformMatrix4fv(this.addr,!1,a0),Ni(e,n)}}function A_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Di(e,t))return;i.uniform2iv(this.addr,t),Ni(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Di(e,t))return;i.uniform3iv(this.addr,t),Ni(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Di(e,t))return;i.uniform4iv(this.addr,t),Ni(e,t)}}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Di(e,t))return;i.uniform2uiv(this.addr,t),Ni(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Di(e,t))return;i.uniform3uiv(this.addr,t),Ni(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Di(e,t))return;i.uniform4uiv(this.addr,t),Ni(e,t)}}function sf(i){return i.version===0&&(i.compareFunction=Du,i.needsUpdate=!0),i}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sf(A0):r=T0,e.setTexture2D(t||r,s)}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||C0,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sf(E0):r=P0,e.setTextureCube(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||R0,s)}function B_(i){switch(i){case 5126:return y_;case 35664:return v_;case 35665:return M_;case 35666:return b_;case 35674:return S_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return E_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return I_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,t){i.uniform1fv(this.addr,t)}function k_(i,t){let e=yo(t,this.size,2);i.uniform2fv(this.addr,e)}function G_(i,t){let e=yo(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){let e=yo(t,this.size,4);i.uniform4fv(this.addr,e)}function H_(i,t){let e=yo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W_(i,t){let e=yo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X_(i,t){let e=yo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q_(i,t){i.uniform1iv(this.addr,t)}function Y_(i,t){i.uniform2iv(this.addr,t)}function $_(i,t){i.uniform3iv(this.addr,t)}function Z_(i,t){i.uniform4iv(this.addr,t)}function J_(i,t){i.uniform1uiv(this.addr,t)}function K_(i,t){i.uniform2uiv(this.addr,t)}function j_(i,t){i.uniform3uiv(this.addr,t)}function Q_(i,t){i.uniform4uiv(this.addr,t)}function ty(i,t,e){let n=this.cache,s=t.length,r=nf(e,s);Di(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sf(A0):a=T0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function ey(i,t,e){let n=this.cache,s=t.length,r=nf(e,s);Di(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||C0,r[a])}function ny(i,t,e){let n=this.cache,s=t.length,r=nf(e,s);Di(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sf(E0):a=P0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function iy(i,t,e){let n=this.cache,s=t.length,r=nf(e,s);Di(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||R0,r[a])}function sy(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return G_;case 35666:return V_;case 35674:return H_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return $_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return K_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}var Xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}},qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sy(e.type)}},Yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function c0(i,t){i.seq.push(t),i.map[t.id]=t}function ry(i,t,e){let n=i.name,s=n.length;for(Vu.lastIndex=0;;){let r=Vu.exec(n),a=Vu.lastIndex,l=r[1],h=r[2]==="]",f=r[3];if(h&&(l=l|0),f===void 0||f==="["&&a+2===s){c0(e,f===void 0?new Xu(l,i,t):new qu(l,i,t));break}else{let g=e.map[l];g===void 0&&(g=new Yu(l),c0(e,g)),e=g}}}var go=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);ry(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function h0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ay=37297,oy=0;function ly(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var f0=new wn;function cy(i){Hn._getMatrix(f0,Hn.workingColorSpace,i);let t=`mat3( ${f0.elements.map(e=>e.toFixed(4))} )`;switch(Hn.getTransfer(i)){case Wo:return[t,"LinearTransferOETF"];case jn:return[t,"sRGBTransferOETF"];default:return xn("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function u0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ly(i.getShaderSource(t),l)}else return r}function hy(i,t){let e=cy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fy={[xu]:"Linear",[_u]:"Reinhard",[yu]:"Cineon",[yl]:"ACESFilmic",[Mu]:"AgX",[bu]:"Neutral",[vu]:"Custom"};function uy(i,t){let e=fy[t];return e===void 0?(xn("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jh=new dt;function dy(){Hn.getLuminanceCoefficients(jh);let i=jh.x.toFixed(4),t=jh.y.toFixed(4),e=jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pl).join(`
`)}function my(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Pl(i){return i!==""}function d0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function p0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(i){return i.replace(xy,_y)}function _y(i,t){let e=Nn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $u(e)}var yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m0(i){return i.replace(yy,vy)}function vy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function g0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var My={[ya]:"SHADOWMAP_TYPE_PCF",[uo]:"SHADOWMAP_TYPE_VSM"};function by(i){return My[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sy={[Xr]:"ENVMAP_MODE_REFRACTION"};function wy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ty={[hh]:"ENVMAP_BLENDING_MULTIPLY",[Rp]:"ENVMAP_BLENDING_MIX",[Cp]:"ENVMAP_BLENDING_ADD"};function Ay(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ty[i.combine]||"ENVMAP_BLENDING_NONE"}function Ey(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=by(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=wy(e),g=Ay(e),m=py(e),v=my(r),y=s.createProgram(),L,b,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(L=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Pl).join(`
`),L.length>0&&(L+=`
`),b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Pl).join(`
`),b.length>0&&(b+=`
`)):(L=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pl).join(`
`),b=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==sr?"#define TONE_MAPPING":"",e.toneMapping!==sr?Nn.tonemapping_pars_fragment:"",e.toneMapping!==sr?uy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nn.colorspace_pars_fragment,hy("linearToOutputTexel",e.outputColorSpace),dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pl).join(`
`)),a=$u(a),a=d0(a,e),a=p0(a,e),l=$u(l),l=d0(l,e),l=p0(l,e),a=m0(a),l=m0(l),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,L=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,b=["#define varying in",e.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let D=S+L+a,H=S+b+l,C=h0(s,s.VERTEX_SHADER,D),G=h0(s,s.FRAGMENT_SHADER,H);s.attachShader(y,C),s.attachShader(y,G),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function F(q){if(i.debug.checkShaderErrors){let lt=s.getProgramInfoLog(y)||"",xt=s.getShaderInfoLog(C)||"",ot=s.getShaderInfoLog(G)||"",vt=lt.trim(),Rt=xt.trim(),Gt=ot.trim(),Tt=!0,Zt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,G);else{let Lt=u0(s,C,"vertex"),Jt=u0(s,G,"fragment");fn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+vt+`
`+Lt+`
`+Jt)}else vt!==""?xn("WebGLProgram: Program Info Log:",vt):(Rt===""||Gt==="")&&(Zt=!1);Zt&&(q.diagnostics={runnable:Tt,programLog:vt,vertexShader:{log:Rt,prefix:L},fragmentShader:{log:Gt,prefix:b}})}s.deleteShader(C),s.deleteShader(G),p=new go(s,y),O=gy(s,y)}let p;this.getUniforms=function(){return p===void 0&&F(this),p};let O;this.getAttributes=function(){return O===void 0&&F(this),O};let et=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return et===!1&&(et=s.getProgramParameter(y,ay)),et},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=oy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=G,this}var Ry=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ju(t),e.set(t,n)),n}},Ju=class{constructor(t){this.id=Ry++,this.code=t,this.usedTimes=0}};function Cy(i){return i===qr||i===Al||i===El}function Py(i,t,e,n,s,r){let a=new so,l=new Zu,h=new Set,f=[],u=new Map,g=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return h.add(p),p===0?"uv":`uv${p}`}function y(p,O,et,q,lt,xt){let ot=q.fog,vt=lt.geometry,Rt=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?q.environment:null,Gt=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,Tt=t.get(p.envMap||Rt,Gt),Zt=m[p.type],Lt=n.precision;p.precision!==null&&(Lt=n.getMaxPrecision(p.precision),Lt!==p.precision&&xn("WebGLProgram.getParameters:",p.precision,"not supported, using",Lt,"instead."));let Jt=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,ce=Jt!==void 0?Jt.length:0,It=0;vt.morphAttributes.position!==void 0&&(It=1),vt.morphAttributes.normal!==void 0&&(It=2),vt.morphAttributes.color!==void 0&&(It=3);let un,Nt,ue,ye;if(Zt){let fe=or[Zt];un=fe.vertexShader,Nt=fe.fragmentShader}else{un=p.vertexShader,Nt=p.fragmentShader;let fe=l.getVertexShaderStage(p),Ke=l.getFragmentShaderStage(p);l.update(p,fe,Ke),ue=fe.id,ye=Ke.id}let He=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),be=lt.isInstancedMesh===!0,On=lt.isBatchedMesh===!0,sn=!!p.map,An=!!p.matcap,rn=!!Tt,$t=rn&&Tt.isPMREMTexture===!0,ve=!!p.aoMap,le=!!p.lightMap,ke=!!p.bumpMap&&p.wireframe===!1,Ee=!!p.normalMap,pn=!!p.displacementMap,$e=!!p.emissiveMap,yn=!!p.metalnessMap,Un=!!p.roughnessMap,Wn=p.anisotropy>0,ft=p.clearcoat>0,ci=p.diffuseRoughness>0,Rn=p.dispersion>0,Zn=p.retroreflectivity>0,Se=p.iridescence>0,Ye=p.sheen>0,nn=p.transmission>0,mn=Wn&&!!p.anisotropyMap,W=ft&&!!p.clearcoatMap,P=ft&&!!p.clearcoatNormalMap,St=ft&&!!p.clearcoatRoughnessMap,Qt=ci&&!!p.diffuseRoughnessMap,qt=Se&&!!p.iridescenceMap,Re=Se&&!!p.iridescenceThicknessMap,Te=Ye&&!!p.sheenColorMap,Vt=Ye&&!!p.sheenRoughnessMap,Wt=!!p.specularMap,we=!!p.specularColorMap,We=!!p.specularIntensityMap,J=nn&&!!p.transmissionMap,Ot=nn&&!!p.thicknessMap,jt=!!p.gradientMap,pe=!!p.alphaMap,se=p.alphaTest>0,Le=!!p.alphaHash,Ge=!!p.extensions,Dt=sr;p.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let tn=$t?Tt.isCompressedCubeTexture?Tt.image[0].mipmaps:Tt.mipmaps:null,ze={shaderID:Zt,shaderType:p.type,shaderName:p.name,vertexShader:un,fragmentShader:Nt,defines:p.defines,customVertexShaderID:ue,customFragmentShaderID:ye,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Lt,batching:On,batchingColor:On&&lt._colorsTexture!==null,instancing:be,instancingColor:be&&lt.instanceColor!==null,instancingMorph:be&&lt.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:Hn.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:sn,matcap:An,envMap:rn,envMapMode:rn&&Tt.mapping,envMapPMREM:$t,envMapMaxLod:$t?tn.length-1:null,envMapSize:$t?tn[0].width:null,aoMap:ve,lightMap:le,bumpMap:ke,normalMap:Ee,displacementMap:pn,emissiveMap:$e,normalMapObjectSpace:Ee&&p.normalMapType===Lp,normalMapTangentSpace:Ee&&p.normalMapType===Rl,packedNormalMap:Ee&&p.normalMapType===Rl&&Cy(p.normalMap.format),metalnessMap:yn,roughnessMap:Un,anisotropy:Wn,anisotropyMap:mn,clearcoat:ft,clearcoatMap:W,clearcoatNormalMap:P,clearcoatRoughnessMap:St,diffuseRoughness:ci,diffuseRoughnessMap:Qt,dispersion:Rn,retroreflection:Zn,iridescence:Se,iridescenceMap:qt,iridescenceThicknessMap:Re,sheen:Ye,sheenColorMap:Te,sheenRoughnessMap:Vt,specularMap:Wt,specularColorMap:we,specularIntensityMap:We,transmission:nn,transmissionMap:J,thicknessMap:Ot,gradientMap:jt,opaque:p.transparent===!1&&p.blending===po&&p.alphaToCoverage===!1,alphaMap:pe,alphaTest:se,alphaHash:Le,combine:p.combine,mapUv:sn&&v(p.map.channel),aoMapUv:ve&&v(p.aoMap.channel),lightMapUv:le&&v(p.lightMap.channel),bumpMapUv:ke&&v(p.bumpMap.channel),normalMapUv:Ee&&v(p.normalMap.channel),displacementMapUv:pn&&v(p.displacementMap.channel),emissiveMapUv:$e&&v(p.emissiveMap.channel),metalnessMapUv:yn&&v(p.metalnessMap.channel),roughnessMapUv:Un&&v(p.roughnessMap.channel),anisotropyMapUv:mn&&v(p.anisotropyMap.channel),clearcoatMapUv:W&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:P&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Qt&&v(p.diffuseRoughnessMap.channel),iridescenceMapUv:qt&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&v(p.sheenRoughnessMap.channel),specularMapUv:Wt&&v(p.specularMap.channel),specularColorMapUv:we&&v(p.specularColorMap.channel),specularIntensityMapUv:We&&v(p.specularIntensityMap.channel),transmissionMapUv:J&&v(p.transmissionMap.channel),thicknessMapUv:Ot&&v(p.thicknessMap.channel),alphaMapUv:pe&&v(p.alphaMap.channel),vertexTangents:!!vt.attributes.tangent&&(Ee||Wn),vertexNormals:!!vt.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!vt.attributes.uv&&(sn||pe),fog:!!ot,useFog:p.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||vt.attributes.normal===void 0&&Ee===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:de,skinning:lt.isSkinnedMesh===!0,hasPositionAttribute:vt.attributes.position!==void 0,morphTargets:vt.morphAttributes.position!==void 0,morphNormals:vt.morphAttributes.normal!==void 0,morphColors:vt.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:It,numSunLights:O.sun.length,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numSunLightShadows:O.sunShadowMap.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbeGrids:xt.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&et.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:sn&&p.map.isVideoTexture===!0&&Hn.getTransfer(p.map.colorSpace)===jn,decodeVideoTextureEmissive:$e&&p.emissiveMap.isVideoTexture===!0&&Hn.getTransfer(p.emissiveMap.colorSpace)===jn,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ri,flipSided:p.side===qi,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ge&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&p.extensions.multiDraw===!0||On)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ze.vertexUv1s=h.has(1),ze.vertexUv2s=h.has(2),ze.vertexUv3s=h.has(3),h.clear(),ze}function L(p){let O=[];if(p.shaderID?O.push(p.shaderID):(O.push(p.customVertexShaderID),O.push(p.customFragmentShaderID)),p.defines!==void 0)for(let et in p.defines)O.push(et),O.push(p.defines[et]);return p.isRawShaderMaterial===!1&&(b(O,p),S(O,p)),O.push(p.customProgramCacheKey),O.join()}function b(p,O){p.push(O.precision),p.push(O.outputColorSpace),p.push(O.envMapMode),p.push(O.envMapPMREM),p.push(O.envMapMaxLod),p.push(O.envMapSize),p.push(O.mapUv),p.push(O.alphaMapUv),p.push(O.lightMapUv),p.push(O.aoMapUv),p.push(O.bumpMapUv),p.push(O.normalMapUv),p.push(O.displacementMapUv),p.push(O.emissiveMapUv),p.push(O.metalnessMapUv),p.push(O.roughnessMapUv),p.push(O.anisotropyMapUv),p.push(O.clearcoatMapUv),p.push(O.clearcoatNormalMapUv),p.push(O.clearcoatRoughnessMapUv),p.push(O.diffuseRoughnessMapUv),p.push(O.iridescenceMapUv),p.push(O.iridescenceThicknessMapUv),p.push(O.sheenColorMapUv),p.push(O.sheenRoughnessMapUv),p.push(O.specularMapUv),p.push(O.specularColorMapUv),p.push(O.specularIntensityMapUv),p.push(O.transmissionMapUv),p.push(O.thicknessMapUv),p.push(O.combine),p.push(O.fogExp2),p.push(O.sizeAttenuation),p.push(O.morphTargetsCount),p.push(O.numSunLights),p.push(O.numDirLights),p.push(O.numPointLights),p.push(O.numSpotLights),p.push(O.numSpotLightMaps),p.push(O.numHemiLights),p.push(O.numRectAreaLights),p.push(O.numSunLightShadows),p.push(O.numDirLightShadows),p.push(O.numPointLightShadows),p.push(O.numSpotLightShadows),p.push(O.numSpotLightShadowsWithMaps),p.push(O.numLightProbeGrids),p.push(O.shadowMapType),p.push(O.toneMapping),p.push(O.numClippingPlanes),p.push(O.numClipIntersection),p.push(O.depthPacking)}function S(p,O){a.disableAll(),O.instancing&&a.enable(0),O.instancingColor&&a.enable(1),O.instancingMorph&&a.enable(2),O.matcap&&a.enable(3),O.envMap&&a.enable(4),O.normalMapObjectSpace&&a.enable(5),O.normalMapTangentSpace&&a.enable(6),O.clearcoat&&a.enable(7),O.iridescence&&a.enable(8),O.alphaTest&&a.enable(9),O.vertexColors&&a.enable(10),O.vertexAlphas&&a.enable(11),O.vertexUv1s&&a.enable(12),O.vertexUv2s&&a.enable(13),O.vertexUv3s&&a.enable(14),O.vertexTangents&&a.enable(15),O.anisotropy&&a.enable(16),O.alphaHash&&a.enable(17),O.batching&&a.enable(18),O.dispersion&&a.enable(19),O.retroreflection&&a.enable(24),O.diffuseRoughness&&a.enable(25),O.batchingColor&&a.enable(20),O.gradientMap&&a.enable(21),O.packedNormalMap&&a.enable(22),O.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),O.fog&&a.enable(0),O.useFog&&a.enable(1),O.flatShading&&a.enable(2),O.logarithmicDepthBuffer&&a.enable(3),O.reversedDepthBuffer&&a.enable(4),O.skinning&&a.enable(5),O.morphTargets&&a.enable(6),O.morphNormals&&a.enable(7),O.morphColors&&a.enable(8),O.premultipliedAlpha&&a.enable(9),O.shadowMapEnabled&&a.enable(10),O.doubleSided&&a.enable(11),O.flipSided&&a.enable(12),O.useDepthPacking&&a.enable(13),O.dithering&&a.enable(14),O.transmission&&a.enable(15),O.sheen&&a.enable(16),O.opaque&&a.enable(17),O.pointsUvs&&a.enable(18),O.decodeVideoTexture&&a.enable(19),O.decodeVideoTextureEmissive&&a.enable(20),O.alphaToCoverage&&a.enable(21),O.numLightProbeGrids>0&&a.enable(22),O.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function D(p){let O=m[p.type],et;if(O){let q=or[O];et=Kp.clone(q.uniforms)}else et=p.uniforms;return et}function H(p,O){let et=u.get(O);return et!==void 0?++et.usedTimes:(et=new Ey(i,O,p,s),f.push(et),u.set(O,et)),et}function C(p){if(--p.usedTimes===0){let O=f.indexOf(p);f[O]=f[f.length-1],f.pop(),u.delete(p.cacheKey),p.destroy()}}function G(p){l.remove(p)}function F(){l.dispose()}return{getParameters:y,getProgramCacheKey:L,getUniforms:D,acquireProgram:H,releaseProgram:C,releaseShaderCache:G,programs:f,dispose:F}}function Iy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ly(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function x0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let v=0;return m.isInstancedMesh&&(v+=2),m.isSkinnedMesh&&(v+=1),v}function l(m,v,y,L,b,S){let D=i[t];return D===void 0?(D={id:m.id,object:m,geometry:v,material:y,materialVariant:a(m),groupOrder:L,renderOrder:m.renderOrder,z:b,group:S},i[t]=D):(D.id=m.id,D.object=m,D.geometry=v,D.material=y,D.materialVariant=a(m),D.groupOrder=L,D.renderOrder=m.renderOrder,D.z=b,D.group=S),t++,D}function h(m,v,y,L,b,S,D){D.reversedDepth===!0&&(b=-b);let H=l(m,v,y,L,b,S);y.transmission>0?n.push(H):y.transparent===!0?s.push(H):e.push(H)}function f(m,v,y,L,b,S){let D=l(m,v,y,L,b,S);y.transmission>0?n.unshift(D):y.transparent===!0?s.unshift(D):e.unshift(D)}function u(m,v){e.length>1&&e.sort(m||Ly),n.length>1&&n.sort(v||x0),s.length>1&&s.sort(v||x0)}function g(){for(let m=t,v=i.length;m<v;m++){let y=i[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:f,finish:g,sort:u}}function Dy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _0,i.set(n,[a])):s>=r.length?(a=new _0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ny(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new dt,color:new Tn};break;case"SpotLight":e={position:new dt,direction:new dt,color:new Tn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new dt,color:new Tn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new dt,skyColor:new Tn,groundColor:new Tn};break;case"RectAreaLight":e={color:new Tn,position:new dt,halfWidth:new dt,halfHeight:new dt};break}return i[t.id]=e,e}}}function Uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fy=0;function Oy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function By(i){let t=new Ny,e=Uy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new dt,r=new _n,a=new _n;function l(f){let u=0,g=0,m=0,v=0,y=0,L=0,b=0,S=0,D=0,H=0,C=0,G=0,F=0,p=0,O=0,et=0;f.sort(Oy);for(let lt=0,xt=f.length;lt<xt;lt++){let ot=f[lt],vt=ot.color,Rt=ot.intensity,Gt=ot.distance,Tt=null;if(ot.shadow&&ot.shadow.map&&(ot.shadow.map.texture.format===qr?Tt=ot.shadow.map.texture:Tt=ot.shadow.map.depthTexture||ot.shadow.map.texture),ot.isAmbientLight)u+=vt.r*Rt,g+=vt.g*Rt,m+=vt.b*Rt;else if(ot.isSunLight){let Zt=t.get(ot);if(Zt.color.copy(ot.color).multiplyScalar(ot.intensity),ot.castShadow){let Lt=ot.shadow,Jt=e.get(ot);Jt.shadowIntensity=Lt.intensity,Jt.shadowBias=Lt.bias,Jt.shadowNormalBias=Lt.normalBias,Jt.shadowRadius=Lt.radius,Jt.shadowMapSize.copy(Lt.mapSize).multiply(Lt.getFrameExtents()),n.sunShadow[y]=Jt,n.sunShadowMap[y]=Tt;let ce=Lt.getViewportCount();for(let It=0;It<ce;It++)n.sunShadowMatrix[L+It]=Lt.getMatrix(It),n.sunShadowCascade[L+It]=Lt._cascadeData[It];L+=ce,y++}n.sun[v]=Zt,v++}else if(ot.isDirectionalLight){let Zt=t.get(ot);if(Zt.color.copy(ot.color).multiplyScalar(ot.intensity),ot.castShadow){let Lt=ot.shadow,Jt=e.get(ot);Jt.shadowIntensity=Lt.intensity,Jt.shadowBias=Lt.bias,Jt.shadowNormalBias=Lt.normalBias,Jt.shadowRadius=Lt.radius,Jt.shadowMapSize=Lt.mapSize,n.directionalShadow[b]=Jt,n.directionalShadowMap[b]=Tt,n.directionalShadowMatrix[b]=ot.shadow.matrix,G++}n.directional[b]=Zt,b++}else if(ot.isSpotLight){let Zt=t.get(ot);Zt.position.setFromMatrixPosition(ot.matrixWorld),Zt.color.copy(vt).multiplyScalar(Rt),Zt.distance=Gt,Zt.coneCos=Math.cos(ot.angle),Zt.penumbraCos=Math.cos(ot.angle*(1-ot.penumbra)),Zt.decay=ot.decay,n.spot[D]=Zt;let Lt=ot.shadow;if(ot.map&&(n.spotLightMap[O]=ot.map,O++,Lt.updateMatrices(ot),ot.castShadow&&et++),n.spotLightMatrix[D]=Lt.matrix,ot.castShadow){let Jt=e.get(ot);Jt.shadowIntensity=Lt.intensity,Jt.shadowBias=Lt.bias,Jt.shadowNormalBias=Lt.normalBias,Jt.shadowRadius=Lt.radius,Jt.shadowMapSize=Lt.mapSize,n.spotShadow[D]=Jt,n.spotShadowMap[D]=Tt,p++}D++}else if(ot.isRectAreaLight){let Zt=t.get(ot);Zt.color.copy(vt).multiplyScalar(Rt),Zt.halfWidth.set(ot.width*.5,0,0),Zt.halfHeight.set(0,ot.height*.5,0),n.rectArea[H]=Zt,H++}else if(ot.isPointLight){let Zt=t.get(ot);if(Zt.color.copy(ot.color).multiplyScalar(ot.intensity),Zt.distance=ot.distance,Zt.decay=ot.decay,ot.castShadow){let Lt=ot.shadow,Jt=e.get(ot);Jt.shadowIntensity=Lt.intensity,Jt.shadowBias=Lt.bias,Jt.shadowNormalBias=Lt.normalBias,Jt.shadowRadius=Lt.radius,Jt.shadowMapSize=Lt.mapSize,Jt.shadowCameraNear=Lt.camera.near,Jt.shadowCameraFar=Lt.camera.far,n.pointShadow[S]=Jt,n.pointShadowMap[S]=Tt,n.pointShadowMatrix[S]=ot.shadow.matrix,F++}n.point[S]=Zt,S++}else if(ot.isHemisphereLight){let Zt=t.get(ot);Zt.skyColor.copy(ot.color).multiplyScalar(Rt),Zt.groundColor.copy(ot.groundColor).multiplyScalar(Rt),n.hemi[C]=Zt,C++}}H>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=g,n.ambient[2]=m;let q=n.hash;(q.sunLength!==v||q.directionalLength!==b||q.pointLength!==S||q.spotLength!==D||q.rectAreaLength!==H||q.hemiLength!==C||q.numSunShadows!==y||q.numDirectionalShadows!==G||q.numPointShadows!==F||q.numSpotShadows!==p||q.numSpotMaps!==O)&&(n.sun.length=v,n.directional.length=b,n.spot.length=D,n.rectArea.length=H,n.point.length=S,n.hemi.length=C,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=L,n.sunShadowCascade.length=L,n.directionalShadow.length=G,n.directionalShadowMap.length=G,n.directionalShadowMatrix.length=G,n.pointShadow.length=F,n.pointShadowMap.length=F,n.pointShadowMatrix.length=F,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+O-et,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=et,q.sunLength=v,q.directionalLength=b,q.pointLength=S,q.spotLength=D,q.rectAreaLength=H,q.hemiLength=C,q.numSunShadows=y,q.numDirectionalShadows=G,q.numPointShadows=F,q.numSpotShadows=p,q.numSpotMaps=O,n.version=Fy++)}function h(f,u){let g=0,m=0,v=0,y=0,L=0,b=0,S=u.matrixWorldInverse;for(let D=0,H=f.length;D<H;D++){let C=f[D];if(C.isSunLight){let G=n.sun[g];G.direction.setFromMatrixPosition(C.matrixWorld),G.direction.transformDirection(S),g++}else if(C.isDirectionalLight){let G=n.directional[m];G.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),G.direction.sub(s),G.direction.transformDirection(S),m++}else if(C.isSpotLight){let G=n.spot[y];G.position.setFromMatrixPosition(C.matrixWorld),G.position.applyMatrix4(S),G.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),G.direction.sub(s),G.direction.transformDirection(S),y++}else if(C.isRectAreaLight){let G=n.rectArea[L];G.position.setFromMatrixPosition(C.matrixWorld),G.position.applyMatrix4(S),a.identity(),r.copy(C.matrixWorld),r.premultiply(S),a.extractRotation(r),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),G.halfWidth.applyMatrix4(a),G.halfHeight.applyMatrix4(a),L++}else if(C.isPointLight){let G=n.point[v];G.position.setFromMatrixPosition(C.matrixWorld),G.position.applyMatrix4(S),v++}else if(C.isHemisphereLight){let G=n.hemi[b];G.direction.setFromMatrixPosition(C.matrixWorld),G.direction.transformDirection(S),b++}}}return{setup:l,setupView:h,state:n}}function y0(i){let t=new By(i),e=[],n=[],s=[];function r(g){u.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function l(g){n.push(g)}function h(){t.setup(e),s.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function f(g){t.setupView(e,g)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:f,pushLight:a,pushShadow:l}}function zy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new y0(i),t.set(s,[l])):r>=a.length?(l=new y0(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`,Vy=[new dt(1,0,0),new dt(-1,0,0),new dt(0,1,0),new dt(0,-1,0),new dt(0,0,1),new dt(0,0,-1)],Hy=[new dt(0,-1,0),new dt(0,-1,0),new dt(0,0,1),new dt(0,0,-1),new dt(0,-1,0),new dt(0,-1,0)],v0=new _n,Cl=new dt,Hu=new dt;function Wy(i,t,e){let n=new zr,s=new ae,r=new ae,a=new ei,l=new Jc,h=new Kc,f={},u=e.maxTextureSize,g={[Wr]:qi,[qi]:Wr,[Ri]:Ri},m=new Cs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:ky,fragmentShader:Gy}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new Ti;y.setAttribute("position",new As(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let L=new ni(y,m),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let S=this.type;this.render=function(F,p,O){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||F.length===0)return;this.type===cp&&(xn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ya);let et=i.getRenderTarget(),q=i.getActiveCubeFace(),lt=i.getActiveMipmapLevel(),xt=i.state;xt.setBlending(va),xt.buffers.depth.getReversed()===!0?xt.buffers.color.setClear(0,0,0,0):xt.buffers.color.setClear(1,1,1,1),xt.buffers.depth.setTest(!0),xt.setScissorTest(!1);let ot=S!==this.type;ot&&p.traverse(function(vt){vt.material&&(Array.isArray(vt.material)?vt.material.forEach(Rt=>Rt.needsUpdate=!0):vt.material.needsUpdate=!0)});for(let vt=0,Rt=F.length;vt<Rt;vt++){let Gt=F[vt],Tt=Gt.shadow;if(Tt===void 0){xn("WebGLShadowMap:",Gt,"has no shadow.");continue}if(Tt.autoUpdate===!1&&Tt.needsUpdate===!1)continue;s.copy(Tt.mapSize);let Zt=Tt.getFrameExtents();s.multiply(Zt),r.copy(Tt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Zt.x),s.x=r.x*Zt.x,Tt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Zt.y),s.y=r.y*Zt.y,Tt.mapSize.y=r.y));let Lt=i.state.buffers.depth.getReversed();if(Tt.camera._reversedDepth=Lt,Tt.map===null||ot===!0){if(Tt.map!==null&&(Tt.map.depthTexture!==null&&(Tt.map.depthTexture.dispose(),Tt.map.depthTexture=null),Tt.map.dispose()),this.type===uo){if(Gt.isPointLight){xn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Tt.map=new xs(s.x,s.y,{format:qr,type:Vs,minFilter:Wi,magFilter:Wi,generateMipmaps:!1}),Tt.map.texture.name=Gt.name+".shadowMap",Tt.map.depthTexture=new Mr(s.x,s.y,Ms),Tt.map.depthTexture.name=Gt.name+".shadowMapDepth",Tt.map.depthTexture.format=js,Tt.map.depthTexture.compareFunction=null,Tt.map.depthTexture.minFilter=yi,Tt.map.depthTexture.magFilter=yi}else Gt.isPointLight?(Tt.map=new Il(s.x),Tt.map.depthTexture=new nl(s.x,Gs)):(Tt.map=new xs(s.x,s.y),Tt.map.depthTexture=new Mr(s.x,s.y,Gs)),Tt.map.depthTexture.name=Gt.name+".shadowMap",Tt.map.depthTexture.format=js,this.type===ya?(Tt.map.depthTexture.compareFunction=Lt?Lu:Iu,Tt.map.depthTexture.minFilter=Wi,Tt.map.depthTexture.magFilter=Wi):(Tt.map.depthTexture.compareFunction=null,Tt.map.depthTexture.minFilter=yi,Tt.map.depthTexture.magFilter=yi);Tt.camera.updateProjectionMatrix()}Tt.map.isWebGLCubeRenderTarget!==!0&&(Tt.map.width!==s.x||Tt.map.height!==s.y)&&Tt.map.setSize(s.x,s.y);let Jt=Tt.map.isWebGLCubeRenderTarget?6:Tt.getViewportCount();Gt.isPointLight!==!0&&Tt.updateMatrices(Gt,O);let ce=(Tt.camera.layers.mask&4294967294)!==0?Tt.camera.layers:O.layers;for(let It=0;It<Jt;It++){let un=Tt.getCamera(It);if(Gt.isPointLight){let Nt=Tt.camera,ue=Tt.matrix,ye=Gt.distance||Nt.far;ye!==Nt.far&&(Nt.far=ye,Nt.updateProjectionMatrix()),Cl.setFromMatrixPosition(Gt.matrixWorld),Nt.position.copy(Cl),Hu.copy(Nt.position),Hu.add(Vy[It]),Nt.up.copy(Hy[It]),Nt.lookAt(Hu),Nt.updateMatrixWorld(),ue.makeTranslation(-Cl.x,-Cl.y,-Cl.z),v0.multiplyMatrices(Nt.projectionMatrix,Nt.matrixWorldInverse),Tt._frustum.setFromProjectionMatrix(v0,Nt.coordinateSystem,Nt.reversedDepth)}if(Tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(Tt.map,It),i.clear();else{It===0&&(i.setRenderTarget(Tt.map),i.clear());let Nt=Tt.getViewport(It);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),xt.viewport(a)}n=Tt.getFrustum(It),C(p,O,un,Gt,ce,this.type)}Tt.isPointLightShadow!==!0&&this.type===uo&&D(Tt,O),Tt.needsUpdate=!1}S=this.type,b.needsUpdate=!1,i.setRenderTarget(et,q,lt)};function D(F,p){let O=t.update(L);m.defines.VSM_SAMPLES!==F.blurSamples&&(m.defines.VSM_SAMPLES=F.blurSamples,v.defines.VSM_SAMPLES=F.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),F.mapPass===null?F.mapPass=new xs(s.x,s.y,{format:qr,type:Vs}):(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)&&F.mapPass.setSize(F.map.width,F.map.height),m.uniforms.shadow_pass.value=F.map.depthTexture,m.uniforms.resolution.value.set(F.map.width,F.map.height),m.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(p,null,O,m,L,null),v.uniforms.shadow_pass.value=F.mapPass.texture,v.uniforms.resolution.value.set(F.map.width,F.map.height),v.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(p,null,O,v,L,null)}function H(F,p,O,et){let q=null,lt=O.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(lt!==void 0)q=lt;else if(q=O.isPointLight===!0?h:l,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let xt=q.uuid,ot=p.uuid,vt=f[xt];vt===void 0&&(vt={},f[xt]=vt);let Rt=vt[ot];Rt===void 0&&(Rt=q.clone(),vt[ot]=Rt,p.addEventListener("dispose",G)),q=Rt}if(q.visible=p.visible,q.wireframe=p.wireframe,et===uo?q.side=p.shadowSide!==null?p.shadowSide:p.side:q.side=p.shadowSide!==null?p.shadowSide:g[p.side],q.alphaMap=p.alphaMap,q.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,q.map=p.map,q.clipShadows=p.clipShadows,q.clippingPlanes=p.clippingPlanes,q.clipIntersection=p.clipIntersection,q.displacementMap=p.displacementMap,q.displacementScale=p.displacementScale,q.displacementBias=p.displacementBias,q.wireframeLinewidth=p.wireframeLinewidth,q.linewidth=p.linewidth,O.isPointLight===!0&&q.isMeshDistanceMaterial===!0){let xt=i.properties.get(q);xt.light=O}return q}function C(F,p,O,et,q,lt){if(F.visible===!1)return;if(F.layers.test(q)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&lt===uo)&&(!F.frustumCulled||F.intersectsFrustum(n))){F.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,F.matrixWorld);let vt=t.update(F),Rt=F.material;if(Array.isArray(Rt)){let Gt=vt.groups;for(let Tt=0,Zt=Gt.length;Tt<Zt;Tt++){let Lt=Gt[Tt],Jt=Rt[Lt.materialIndex];if(Jt&&Jt.visible){let ce=H(F,Jt,et,lt);F.onBeforeShadow(i,F,p,O,vt,ce,Lt),i.renderBufferDirect(O,null,vt,ce,F,Lt),F.onAfterShadow(i,F,p,O,vt,ce,Lt)}}}else if(Rt.visible){let Gt=H(F,Rt,et,lt);F.onBeforeShadow(i,F,p,O,vt,Gt,null),i.renderBufferDirect(O,null,vt,Gt,F,null),F.onAfterShadow(i,F,p,O,vt,Gt,null)}}let ot=F.children;for(let vt=0,Rt=ot.length;vt<Rt;vt++)C(ot[vt],p,O,et,q,lt)}function G(F){F.target.removeEventListener("dispose",G);for(let O in f){let et=f[O],q=F.target.uuid;q in et&&(et[q].dispose(),delete et[q])}}}function Xy(i,t){function e(){let J=!1,Ot=new ei,jt=null,pe=new ei(0,0,0,0);return{setMask:function(se){jt!==se&&!J&&(i.colorMask(se,se,se,se),jt=se)},setLocked:function(se){J=se},setClear:function(se,Le,Ge,Dt,tn){tn===!0&&(se*=Dt,Le*=Dt,Ge*=Dt),Ot.set(se,Le,Ge,Dt),pe.equals(Ot)===!1&&(i.clearColor(se,Le,Ge,Dt),pe.copy(Ot))},reset:function(){J=!1,jt=null,pe.set(-1,0,0,0)}}}function n(){let J=!1,Ot=!1,jt=null,pe=null,se=null;return{setReversed:function(Le){if(Ot!==Le){let Ge=t.get("EXT_clip_control");Le?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Ot=Le;let Dt=se;se=null,this.setClear(Dt)}},getReversed:function(){return Ot},setTest:function(Le){Le?de(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(Le){jt!==Le&&!J&&(i.depthMask(Le),jt=Le)},setFunc:function(Le){if(Ot&&(Le=Vp[Le]),pe!==Le){switch(Le){case Ec:i.depthFunc(i.NEVER);break;case Rc:i.depthFunc(i.ALWAYS);break;case Cc:i.depthFunc(i.LESS);break;case to:i.depthFunc(i.LEQUAL);break;case Pc:i.depthFunc(i.EQUAL);break;case Ic:i.depthFunc(i.GEQUAL);break;case Lc:i.depthFunc(i.GREATER);break;case Dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Le}},setLocked:function(Le){J=Le},setClear:function(Le){se!==Le&&(se=Le,Ot&&(Le=1-Le),i.clearDepth(Le))},reset:function(){J=!1,jt=null,pe=null,se=null,Ot=!1}}}function s(){let J=!1,Ot=null,jt=null,pe=null,se=null,Le=null,Ge=null,Dt=null,tn=null;return{setTest:function(ze){J||(ze?de(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(ze){Ot!==ze&&!J&&(i.stencilMask(ze),Ot=ze)},setFunc:function(ze,fe,Ke){(jt!==ze||pe!==fe||se!==Ke)&&(i.stencilFunc(ze,fe,Ke),jt=ze,pe=fe,se=Ke)},setOp:function(ze,fe,Ke){(Le!==ze||Ge!==fe||Dt!==Ke)&&(i.stencilOp(ze,fe,Ke),Le=ze,Ge=fe,Dt=Ke)},setLocked:function(ze){J=ze},setClear:function(ze){tn!==ze&&(i.clearStencil(ze),tn=ze)},reset:function(){J=!1,Ot=null,jt=null,pe=null,se=null,Le=null,Ge=null,Dt=null,tn=null}}}let r=new e,a=new n,l=new s,h={},f=new WeakMap,u={},g={},m={},v=new WeakMap,y=[],L=null,b=!1,S=null,D=null,H=null,C=null,G=null,F=null,p=null,O=new Tn(0,0,0),et=0,q=!1,lt=null,xt=null,ot=null,vt=null,Rt=null,Gt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Tt=!1,Zt=0,Lt=i.getParameter(i.VERSION);Lt.indexOf("WebGL")!==-1?(Zt=parseFloat(/^WebGL (\d)/.exec(Lt)[1]),Tt=Zt>=1):Lt.indexOf("OpenGL ES")!==-1&&(Zt=parseFloat(/^OpenGL ES (\d)/.exec(Lt)[1]),Tt=Zt>=2);let Jt=null,ce={},It=i.getParameter(i.SCISSOR_BOX),un=i.getParameter(i.VIEWPORT),Nt=new ei().fromArray(It),ue=new ei().fromArray(un);function ye(J,Ot,jt,pe){let se=new Uint8Array(4),Le=i.createTexture();i.bindTexture(J,Le),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<jt;Ge++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(Ot+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return Le}let He={};He[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),de(i.DEPTH_TEST),a.setFunc(to),Ee(!1),pn(fu),de(i.CULL_FACE),le(va);function de(J){u[J]!==!0&&(i.enable(J),u[J]=!0)}function be(J){u[J]!==!1&&(i.disable(J),u[J]=!1)}function On(J,Ot){return J===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===Ot&&m[i.READ_FRAMEBUFFER]===Ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ot),m[i.DRAW_FRAMEBUFFER]=Ot,m[i.READ_FRAMEBUFFER]=Ot,!0):m[J]===Ot?!1:(i.bindFramebuffer(J,Ot),m[J]=Ot,!0)}function sn(J){return J===i.FRAMEBUFFER&&(J=i.DRAW_FRAMEBUFFER),m[J]||null}function An(J,Ot){let jt=y,pe=!1;if(J){jt=v.get(Ot),jt===void 0&&(jt=[],v.set(Ot,jt));let se=J.textures;if(jt.length!==se.length||jt[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,Ge=se.length;Le<Ge;Le++)jt[Le]=i.COLOR_ATTACHMENT0+Le;jt.length=se.length,pe=!0}}else jt[0]!==i.BACK&&(jt[0]=i.BACK,pe=!0);pe&&i.drawBuffers(jt)}function rn(J){return L!==J?(i.useProgram(J),L=J,!0):!1}let $t={[Ma]:i.FUNC_ADD,[fp]:i.FUNC_SUBTRACT,[up]:i.FUNC_REVERSE_SUBTRACT};$t[dp]=i.MIN,$t[pp]=i.MAX;let ve={[mp]:i.ZERO,[gp]:i.ONE,[xp]:i.SRC_COLOR,[mu]:i.SRC_ALPHA,[Sp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[yp]:i.DST_ALPHA,[_p]:i.ONE_MINUS_SRC_COLOR,[gu]:i.ONE_MINUS_SRC_ALPHA,[bp]:i.ONE_MINUS_DST_COLOR,[vp]:i.ONE_MINUS_DST_ALPHA,[wp]:i.CONSTANT_COLOR,[Tp]:i.ONE_MINUS_CONSTANT_COLOR,[Ap]:i.CONSTANT_ALPHA,[Ep]:i.ONE_MINUS_CONSTANT_ALPHA};function le(J,Ot,jt,pe,se,Le,Ge,Dt,tn,ze){if(J===va){b===!0&&(be(i.BLEND),b=!1);return}if(b===!1&&(de(i.BLEND),b=!0),J!==hp){if(J!==S||ze!==q){if((D!==Ma||G!==Ma)&&(i.blendEquation(i.FUNC_ADD),D=Ma,G=Ma),ze)switch(J){case po:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uu:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fn("WebGLState: Invalid blending: ",J);break}else switch(J){case po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case du:fn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:fn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fn("WebGLState: Invalid blending: ",J);break}H=null,C=null,F=null,p=null,O.set(0,0,0),et=0,S=J,q=ze}return}se=se||Ot,Le=Le||jt,Ge=Ge||pe,(Ot!==D||se!==G)&&(i.blendEquationSeparate($t[Ot],$t[se]),D=Ot,G=se),(jt!==H||pe!==C||Le!==F||Ge!==p)&&(i.blendFuncSeparate(ve[jt],ve[pe],ve[Le],ve[Ge]),H=jt,C=pe,F=Le,p=Ge),(Dt.equals(O)===!1||tn!==et)&&(i.blendColor(Dt.r,Dt.g,Dt.b,tn),O.copy(Dt),et=tn),S=J,q=!1}function ke(J,Ot){J.side===Ri?be(i.CULL_FACE):de(i.CULL_FACE);let jt=J.side===qi;Ot&&(jt=!jt),Ee(jt),J.blending===po&&J.transparent===!1?le(va):le(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),r.setMask(J.colorWrite);let pe=J.stencilWrite;l.setTest(pe),pe&&(l.setMask(J.stencilWriteMask),l.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),l.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),yn(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(J){lt!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),lt=J)}function pn(J){J!==op?(de(i.CULL_FACE),J!==xt&&(J===fu?i.cullFace(i.BACK):J===lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),xt=J}function $e(J){J!==ot&&(Tt&&i.lineWidth(J),ot=J)}function yn(J,Ot,jt){J?(de(i.POLYGON_OFFSET_FILL),(vt!==Ot||Rt!==jt)&&(vt=Ot,Rt=jt,a.getReversed()&&(Ot=-Ot,jt=-jt),i.polygonOffset(Ot,jt))):be(i.POLYGON_OFFSET_FILL)}function Un(J){J?de(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function Wn(J){J===void 0&&(J=i.TEXTURE0+Gt-1),Jt!==J&&(i.activeTexture(J),Jt=J)}function ft(J,Ot,jt){jt===void 0&&(Jt===null?jt=i.TEXTURE0+Gt-1:jt=Jt);let pe=ce[jt];pe===void 0&&(pe={type:void 0,texture:void 0},ce[jt]=pe),(pe.type!==J||pe.texture!==Ot)&&(Jt!==jt&&(i.activeTexture(jt),Jt=jt),i.bindTexture(J,Ot||He[J]),pe.type=J,pe.texture=Ot)}function ci(){let J=ce[Jt];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Rn(){try{i.compressedTexImage2D(...arguments)}catch(J){fn("WebGLState:",J)}}function Zn(){try{i.compressedTexImage3D(...arguments)}catch(J){fn("WebGLState:",J)}}function Se(){try{i.texSubImage2D(...arguments)}catch(J){fn("WebGLState:",J)}}function Ye(){try{i.texSubImage3D(...arguments)}catch(J){fn("WebGLState:",J)}}function nn(){try{i.compressedTexSubImage2D(...arguments)}catch(J){fn("WebGLState:",J)}}function mn(){try{i.compressedTexSubImage3D(...arguments)}catch(J){fn("WebGLState:",J)}}function W(){try{i.texStorage2D(...arguments)}catch(J){fn("WebGLState:",J)}}function P(){try{i.texStorage3D(...arguments)}catch(J){fn("WebGLState:",J)}}function St(){try{i.texImage2D(...arguments)}catch(J){fn("WebGLState:",J)}}function Qt(){try{i.texImage3D(...arguments)}catch(J){fn("WebGLState:",J)}}function qt(J){return g[J]!==void 0?g[J]:i.getParameter(J)}function Re(J,Ot){g[J]!==Ot&&(i.pixelStorei(J,Ot),g[J]=Ot)}function Te(J){Nt.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),Nt.copy(J))}function Vt(J){ue.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),ue.copy(J))}function Wt(J,Ot){let jt=f.get(Ot);jt===void 0&&(jt=new WeakMap,f.set(Ot,jt));let pe=jt.get(J);pe===void 0&&(pe=i.getUniformBlockIndex(Ot,J.name),i.uniformBlockBinding(Ot,pe,pe),jt.set(J,pe))}function we(J,Ot,jt){let se=f.get(Ot).get(J);h[se]!==jt&&(i.bindBufferBase(i.UNIFORM_BUFFER,se,jt),h[se]=jt)}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},g={},Jt=null,ce={},m={},h={},v=new WeakMap,y=[],L=null,b=!1,S=null,D=null,H=null,C=null,G=null,F=null,p=null,O=new Tn(0,0,0),et=0,q=!1,lt=null,xt=null,ot=null,vt=null,Rt=null,Nt.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:de,disable:be,bindFramebuffer:On,getBoundFramebuffer:sn,drawBuffers:An,useProgram:rn,setBlending:le,setMaterial:ke,setFlipSided:Ee,setCullFace:pn,setLineWidth:$e,setPolygonOffset:yn,setScissorTest:Un,activeTexture:Wn,bindTexture:ft,unbindTexture:ci,compressedTexImage2D:Rn,compressedTexImage3D:Zn,texImage2D:St,texImage3D:Qt,pixelStorei:Re,getParameter:qt,updateUBOMapping:Wt,uniformBlockBinding:we,texStorage2D:W,texStorage3D:P,texSubImage2D:Se,texSubImage3D:Ye,compressedTexSubImage2D:nn,compressedTexSubImage3D:mn,scissor:Te,viewport:Vt,reset:We}}function qy(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ae,u=new WeakMap,g=new Set,m,v=new WeakMap,y=new Set,L=new FinalizationRegistry(W=>y.delete(W)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(W,P){return b?new OffscreenCanvas(W,P):Xo("canvas")}function D(W,P,St){let Qt=1,qt=mn(W);if((qt.width>St||qt.height>St)&&(Qt=St/Math.max(qt.width,qt.height)),Qt<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let Re=Math.floor(Qt*qt.width),Te=Math.floor(Qt*qt.height);m===void 0&&(m=S(Re,Te));let Vt=P?S(Re,Te):m;return Vt.width=Re,Vt.height=Te,Vt.getContext("2d").drawImage(W,0,0,Re,Te),xn("WebGLRenderer: Texture has been resized from ("+qt.width+"x"+qt.height+") to ("+Re+"x"+Te+")."),Vt}else return"data"in W&&xn("WebGLRenderer: Image in DataTexture is too big ("+qt.width+"x"+qt.height+")."),W;return W}function H(W){return W.type===Ms&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:W.generateMipmaps}function C(W){i.generateMipmap(W)}function G(W){return W.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?i.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function F(W,P,St,Qt,qt,Re=!1){if(W!==null){if(i[W]!==void 0)return i[W];xn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let Te;Qt&&(Te=t.get("EXT_texture_norm16"),Te||xn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Vt=P;if(P===i.RED&&(St===i.FLOAT&&(Vt=i.R32F),St===i.HALF_FLOAT&&(Vt=i.R16F),St===i.UNSIGNED_BYTE&&(Vt=i.R8),St===i.UNSIGNED_SHORT&&Te&&(Vt=Te.R16_EXT),St===i.SHORT&&Te&&(Vt=Te.R16_SNORM_EXT)),P===i.RED_INTEGER&&(St===i.UNSIGNED_BYTE&&(Vt=i.R8UI),St===i.UNSIGNED_SHORT&&(Vt=i.R16UI),St===i.UNSIGNED_INT&&(Vt=i.R32UI),St===i.BYTE&&(Vt=i.R8I),St===i.SHORT&&(Vt=i.R16I),St===i.INT&&(Vt=i.R32I)),P===i.RG&&(St===i.FLOAT&&(Vt=i.RG32F),St===i.HALF_FLOAT&&(Vt=i.RG16F),St===i.UNSIGNED_BYTE&&(Vt=i.RG8),St===i.UNSIGNED_SHORT&&Te&&(Vt=Te.RG16_EXT),St===i.SHORT&&Te&&(Vt=Te.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(St===i.UNSIGNED_BYTE&&(Vt=i.RG8UI),St===i.UNSIGNED_SHORT&&(Vt=i.RG16UI),St===i.UNSIGNED_INT&&(Vt=i.RG32UI),St===i.BYTE&&(Vt=i.RG8I),St===i.SHORT&&(Vt=i.RG16I),St===i.INT&&(Vt=i.RG32I)),P===i.RGB_INTEGER&&(St===i.UNSIGNED_BYTE&&(Vt=i.RGB8UI),St===i.UNSIGNED_SHORT&&(Vt=i.RGB16UI),St===i.UNSIGNED_INT&&(Vt=i.RGB32UI),St===i.BYTE&&(Vt=i.RGB8I),St===i.SHORT&&(Vt=i.RGB16I),St===i.INT&&(Vt=i.RGB32I)),P===i.RGBA_INTEGER&&(St===i.UNSIGNED_BYTE&&(Vt=i.RGBA8UI),St===i.UNSIGNED_SHORT&&(Vt=i.RGBA16UI),St===i.UNSIGNED_INT&&(Vt=i.RGBA32UI),St===i.BYTE&&(Vt=i.RGBA8I),St===i.SHORT&&(Vt=i.RGBA16I),St===i.INT&&(Vt=i.RGBA32I)),P===i.RGB&&(St===i.UNSIGNED_SHORT&&Te&&(Vt=Te.RGB16_EXT),St===i.SHORT&&Te&&(Vt=Te.RGB16_SNORM_EXT),St===i.UNSIGNED_INT_5_9_9_9_REV&&(Vt=i.RGB9_E5),St===i.UNSIGNED_INT_10F_11F_11F_REV&&(Vt=i.R11F_G11F_B10F)),P===i.RGBA){let Wt=Re?Wo:Hn.getTransfer(qt);St===i.FLOAT&&(Vt=i.RGBA32F),St===i.HALF_FLOAT&&(Vt=i.RGBA16F),St===i.UNSIGNED_BYTE&&(Vt=Wt===jn?i.SRGB8_ALPHA8:i.RGBA8),St===i.UNSIGNED_SHORT&&Te&&(Vt=Te.RGBA16_EXT),St===i.SHORT&&Te&&(Vt=Te.RGBA16_SNORM_EXT),St===i.UNSIGNED_SHORT_4_4_4_4&&(Vt=i.RGBA4),St===i.UNSIGNED_SHORT_5_5_5_1&&(Vt=i.RGB5_A1)}return(Vt===i.R16F||Vt===i.R32F||Vt===i.RG16F||Vt===i.RG32F||Vt===i.RGBA16F||Vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Vt}function p(W,P){let St;return W?P===null||P===Gs||P===Sa?St=i.DEPTH24_STENCIL8:P===Ms?St=i.DEPTH32F_STENCIL8:P===mo&&(St=i.DEPTH24_STENCIL8,xn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Gs||P===Sa?St=i.DEPTH_COMPONENT24:P===Ms?St=i.DEPTH_COMPONENT32F:P===mo&&(St=i.DEPTH_COMPONENT16),St}function O(W,P){return H(W)===!0||W.isFramebufferTexture&&W.minFilter!==yi&&W.minFilter!==Wi?Math.log2(Math.max(P.width,P.height))+1:W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?P.mipmaps.length:1}function et(W){let P=new WeakRef(W);n.get(W).__ref=P,y.add(P),L.register(W,P,P)}function q(W){let P=n.get(W).__ref;P!==void 0&&(y.delete(P),L.unregister(P))}function lt(W){ot(W.target)}function xt(W){vt(W.target)}function ot(W){W.removeEventListener("dispose",lt),q(W),Gt(W),W.isVideoTexture&&u.delete(W),W.isHTMLTexture&&g.delete(W)}function vt(W){W.removeEventListener("dispose",xt),q(W),Zt(W)}function Rt(){for(let W of y){let P=W.deref();P!==void 0&&(P.isRenderTarget===!0?vt(P):ot(P))}y.clear(),g.clear()}function Gt(W){let P=n.get(W);if(P.__webglInit===void 0)return;let St=W.source,Qt=v.get(St);if(Qt){let qt=Qt[P.__cacheKey];qt.usedTimes--,qt.usedTimes===0&&Tt(W),Object.keys(Qt).length===0&&v.delete(St)}n.remove(W)}function Tt(W){let P=n.get(W);i.deleteTexture(P.__webglTexture);let St=W.source,Qt=v.get(St);delete Qt[P.__cacheKey],a.memory.textures--}function Zt(W){let P=n.get(W);P.__depthDisposeCallback&&P.__depthDisposeCallback();let St=W.depthTexture;if(St&&St.renderTarget===W&&ot(St),W.isWebGLCubeRenderTarget)for(let qt=0;qt<6;qt++){if(Array.isArray(P.__webglFramebuffer[qt]))for(let Re=0;Re<P.__webglFramebuffer[qt].length;Re++)i.deleteFramebuffer(P.__webglFramebuffer[qt][Re]);else i.deleteFramebuffer(P.__webglFramebuffer[qt]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[qt])}else{if(Array.isArray(P.__webglFramebuffer))for(let qt=0;qt<P.__webglFramebuffer.length;qt++)i.deleteFramebuffer(P.__webglFramebuffer[qt]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let qt=0;qt<P.__webglColorRenderbuffer.length;qt++)P.__webglColorRenderbuffer[qt]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[qt]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Qt=W.textures;for(let qt=0,Re=Qt.length;qt<Re;qt++){let Te=n.get(Qt[qt]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(Qt[qt])}n.remove(W)}let Lt=0;function Jt(){Lt=0}function ce(){return Lt}function It(W){Lt=W}function un(){let W=Lt;return W>=s.maxTextures&&xn("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),Lt+=1,W}function Nt(W){let P=[];return P.push(W.wrapS),P.push(W.wrapT),P.push(W.wrapR||0),P.push(W.magFilter),P.push(W.minFilter),P.push(W.anisotropy),P.push(W.internalFormat),P.push(W.format),P.push(W.type),P.push(W.generateMipmaps),P.push(W.mipmapsAutoUpdate),P.push(W.premultiplyAlpha),P.push(W.flipY),P.push(W.unpackAlignment),P.push(W.colorSpace),P.join()}function ue(W,P){let St=n.get(W);if(W.isVideoTexture&&Ye(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&St.__version!==W.version){let Qt=W.image;if(Qt===null)xn("WebGLRenderer: Texture marked for update but no image data found.");else if(Qt.complete===!1)xn("WebGLRenderer: Texture marked for update but image is incomplete");else{le(St,W,P);return}}else W.isExternalTexture&&(St.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,St.__webglTexture,i.TEXTURE0+P)}function ye(W,P){let St=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&St.__version!==W.version){le(St,W,P);return}else W.isExternalTexture&&(St.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,St.__webglTexture,i.TEXTURE0+P)}function He(W,P){let St=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&St.__version!==W.version){le(St,W,P);return}e.bindTexture(i.TEXTURE_3D,St.__webglTexture,i.TEXTURE0+P)}function de(W,P){let St=n.get(W);if(W.version>0&&St.__version!==W.version){ke(St,W,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture,i.TEXTURE0+P)}let be={[ha]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[Nc]:i.MIRRORED_REPEAT},On={[yi]:i.NEAREST,[fh]:i.NEAREST_MIPMAP_NEAREST,[wu]:i.NEAREST_MIPMAP_LINEAR,[Wi]:i.LINEAR,[Pp]:i.LINEAR_MIPMAP_NEAREST,[ba]:i.LINEAR_MIPMAP_LINEAR},sn={[Np]:i.NEVER,[Du]:i.ALWAYS,[Up]:i.LESS,[Iu]:i.LEQUAL,[Fp]:i.EQUAL,[Lu]:i.GEQUAL,[Op]:i.GREATER,[Bp]:i.NOTEQUAL};function An(W,P){let St=P.magFilter,Qt=P.minFilter;if(P.type===Ms&&P.format!==js&&P.format!==rr&&t.has("OES_texture_float_linear")===!1&&((St!==yi||Qt!==yi&&Qt!==fh)&&Ks("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),St=yi,Qt=Qt!==yi&&Qt!==Wi&&P.mipmaps.length>0?fh:yi),i.texParameteri(W,i.TEXTURE_WRAP_S,be[P.wrapS]),i.texParameteri(W,i.TEXTURE_WRAP_T,be[P.wrapT]),(W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY)&&i.texParameteri(W,i.TEXTURE_WRAP_R,be[P.wrapR]),i.texParameteri(W,i.TEXTURE_MAG_FILTER,On[St]),i.texParameteri(W,i.TEXTURE_MIN_FILTER,On[Qt]),P.compareFunction&&(i.texParameteri(W,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(W,i.TEXTURE_COMPARE_FUNC,sn[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===yi||P.minFilter!==wu&&P.minFilter!==ba||P.type===Ms&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let qt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(W,qt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function rn(W,P){let St=!1;W.__webglInit===void 0&&(W.__webglInit=!0,P.addEventListener("dispose",lt),et(P));let Qt=P.source,qt=v.get(Qt);qt===void 0&&(qt={},v.set(Qt,qt));let Re=Nt(P);if(Re!==W.__cacheKey){qt[Re]===void 0&&(qt[Re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,St=!0),qt[Re].usedTimes++;let Te=qt[W.__cacheKey];Te!==void 0&&(qt[W.__cacheKey].usedTimes--,Te.usedTimes===0&&Tt(P)),W.__cacheKey=Re,W.__webglTexture=qt[Re].texture}return St}function $t(W,P,St){return Math.floor(Math.floor(W/St)/P)}function ve(W,P,St,Qt){let Re=W.updateRanges;if(Re.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,St,Qt,P.data);else{Re.sort((We,J)=>We.start-J.start);let Te=0;for(let We=1;We<Re.length;We++){let J=Re[Te],Ot=Re[We],jt=J.start+J.count,pe=$t(Ot.start,P.width,4),se=$t(J.start,P.width,4);Ot.start<=jt+1&&pe===se&&$t(Ot.start+Ot.count-1,P.width,4)===pe?J.count=Math.max(J.count,Ot.start+Ot.count-J.start):(++Te,Re[Te]=Ot)}Re.length=Te+1;let Vt=e.getParameter(i.UNPACK_ROW_LENGTH),Wt=e.getParameter(i.UNPACK_SKIP_PIXELS),we=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let We=0,J=Re.length;We<J;We++){let Ot=Re[We],jt=Math.floor(Ot.start/4),pe=Math.ceil(Ot.count/4),se=jt%P.width,Le=Math.floor(jt/P.width),Ge=pe,Dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,se),e.pixelStorei(i.UNPACK_SKIP_ROWS,Le),e.texSubImage2D(i.TEXTURE_2D,0,se,Le,Ge,Dt,St,Qt,P.data)}W.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Vt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function le(W,P,St){let Qt=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Qt=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Qt=i.TEXTURE_3D);let qt=rn(W,P),Re=P.source;e.bindTexture(Qt,W.__webglTexture,i.TEXTURE0+St);let Te=n.get(Re);if(Re.version!==Te.__version||qt===!0){if(e.activeTexture(i.TEXTURE0+St),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let Dt=Hn.getPrimaries(Hn.workingColorSpace),tn=P.colorSpace===Tr?null:Hn.getPrimaries(P.colorSpace),ze=P.colorSpace===Tr||Dt===tn?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let Wt=D(P.image,!1,s.maxTextureSize);Wt=nn(P,Wt);let we=r.convert(P.format,P.colorSpace),We=r.convert(P.type),J=F(P.internalFormat,we,We,P.normalized,P.colorSpace,P.isVideoTexture);An(Qt,P);let Ot,jt=P.mipmaps,pe=P.isVideoTexture!==!0,se=Te.__version===void 0||qt===!0,Le=Re.dataReady,Ge=O(P,Wt);if(P.isDepthTexture)J=p(P.format===rr,P.type),se&&(pe?e.texStorage2D(i.TEXTURE_2D,1,J,Wt.width,Wt.height):e.texImage2D(i.TEXTURE_2D,0,J,Wt.width,Wt.height,0,we,We,null));else if(P.isDataTexture)if(jt.length>0){pe&&se&&e.texStorage2D(i.TEXTURE_2D,Ge,J,jt[0].width,jt[0].height);for(let Dt=0,tn=jt.length;Dt<tn;Dt++)Ot=jt[Dt],pe?Le&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,Ot.width,Ot.height,we,We,Ot.data):e.texImage2D(i.TEXTURE_2D,Dt,J,Ot.width,Ot.height,0,we,We,Ot.data);P.generateMipmaps=!1}else pe?(se&&e.texStorage2D(i.TEXTURE_2D,Ge,J,Wt.width,Wt.height),Le&&ve(P,Wt,we,We)):e.texImage2D(i.TEXTURE_2D,0,J,Wt.width,Wt.height,0,we,We,Wt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){pe&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,J,jt[0].width,jt[0].height,Wt.depth);for(let Dt=0,tn=jt.length;Dt<tn;Dt++)if(Ot=jt[Dt],P.format!==Hs)if(we!==null)if(pe){if(Le)if(P.layerUpdates.size>0){let ze=Gu(Ot.width,Ot.height,P.format,P.type);for(let fe of P.layerUpdates){let Ke=Ot.data.subarray(fe*ze/Ot.data.BYTES_PER_ELEMENT,(fe+1)*ze/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,fe,Ot.width,Ot.height,1,we,Ke)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,Ot.width,Ot.height,Wt.depth,we,Ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Dt,J,Ot.width,Ot.height,Wt.depth,0,Ot.data,0,0);else xn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Le&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,Ot.width,Ot.height,Wt.depth,we,We,Ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Dt,J,Ot.width,Ot.height,Wt.depth,0,we,We,Ot.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{pe&&se&&e.texStorage2D(i.TEXTURE_2D,Ge,J,jt[0].width,jt[0].height);for(let Dt=0,tn=jt.length;Dt<tn;Dt++)Ot=jt[Dt],P.format!==Hs?we!==null?pe?Le&&e.compressedTexSubImage2D(i.TEXTURE_2D,Dt,0,0,Ot.width,Ot.height,we,Ot.data):e.compressedTexImage2D(i.TEXTURE_2D,Dt,J,Ot.width,Ot.height,0,Ot.data):xn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Le&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,Ot.width,Ot.height,we,We,Ot.data):e.texImage2D(i.TEXTURE_2D,Dt,J,Ot.width,Ot.height,0,we,We,Ot.data)}else if(P.isDataArrayTexture)if(pe){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,J,Wt.width,Wt.height,Wt.depth),Le)if(P.layerUpdates.size>0){let Dt=Gu(Wt.width,Wt.height,P.format,P.type);for(let tn of P.layerUpdates){let ze=Wt.data.subarray(tn*Dt/Wt.data.BYTES_PER_ELEMENT,(tn+1)*Dt/Wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tn,Wt.width,Wt.height,1,we,We,ze)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Wt.width,Wt.height,Wt.depth,we,We,Wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Wt.width,Wt.height,Wt.depth,0,we,We,Wt.data);else if(P.isData3DTexture)pe?(se&&e.texStorage3D(i.TEXTURE_3D,Ge,J,Wt.width,Wt.height,Wt.depth),Le&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Wt.width,Wt.height,Wt.depth,we,We,Wt.data)):e.texImage3D(i.TEXTURE_3D,0,J,Wt.width,Wt.height,Wt.depth,0,we,We,Wt.data);else if(P.isFramebufferTexture){if(se)if(pe)e.texStorage2D(i.TEXTURE_2D,Ge,J,Wt.width,Wt.height);else{let Dt=Wt.width,tn=Wt.height;for(let ze=0;ze<Ge;ze++)e.texImage2D(i.TEXTURE_2D,ze,J,Dt,tn,0,we,We,null),Dt>>=1,tn>>=1}}else if(P.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Dt=i.canvas;if(Dt.getAttribute("content")!=="drawable"&&Dt.setAttribute("content","drawable"),Wt.hasAttribute("drawable")||Wt.setAttribute("drawable",""),Wt.parentNode!==Dt){Dt.appendChild(Wt),g.add(P),Dt.onpaint=Ke=>{let xi=Ke.changedElements;for(let Ci of g)xi.includes(Ci.image)&&(Ci.needsUpdate=!0)},Dt.requestPaint();return}let tn;try{tn=Dt.getElementImageDefaultSize(Wt)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;Dt.requestPaint();return}let ze=Math.ceil(tn.width),fe=Math.ceil(tn.height);if(ze===0||fe===0)return;(se||W.__width!==ze||W.__height!==fe)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,fe,0,i.RGBA,i.UNSIGNED_BYTE,null),W.__width=ze,W.__height=fe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Wt,{width:ze,height:fe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(jt.length>0){if(pe&&se){let Dt=mn(jt[0]);e.texStorage2D(i.TEXTURE_2D,Ge,J,Dt.width,Dt.height)}for(let Dt=0,tn=jt.length;Dt<tn;Dt++)Ot=jt[Dt],pe?Le&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,we,We,Ot):e.texImage2D(i.TEXTURE_2D,Dt,J,we,We,Ot);P.generateMipmaps=!1}else if(pe){if(se){let Dt=mn(Wt);e.texStorage2D(i.TEXTURE_2D,Ge,J,Dt.width,Dt.height)}Le&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,we,We,Wt)}else e.texImage2D(i.TEXTURE_2D,0,J,we,We,Wt);H(P)&&P.mipmapsAutoUpdate===!0&&C(Qt),Te.__version=Re.version,P.onUpdate&&P.onUpdate(P)}W.__version=P.version}function ke(W,P,St){if(P.image.length!==6)return;let Qt=rn(W,P),qt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+St);let Re=n.get(qt);if(qt.version!==Re.__version||Qt===!0){e.activeTexture(i.TEXTURE0+St);let Te=Hn.getPrimaries(Hn.workingColorSpace),Vt=P.colorSpace===Tr?null:Hn.getPrimaries(P.colorSpace),Wt=P.colorSpace===Tr||Te===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let we=P.isCompressedTexture||P.image[0].isCompressedTexture,We=P.image[0]&&P.image[0].isDataTexture,J=[];for(let fe=0;fe<6;fe++)!we&&!We?J[fe]=D(P.image[fe],!0,s.maxCubemapSize):J[fe]=We?P.image[fe].image:P.image[fe],J[fe]=nn(P,J[fe]);let Ot=J[0],jt=r.convert(P.format,P.colorSpace),pe=r.convert(P.type),se=F(P.internalFormat,jt,pe,P.normalized,P.colorSpace),Le=P.isVideoTexture!==!0,Ge=Re.__version===void 0||Qt===!0,Dt=qt.dataReady,tn=O(P,Ot);An(i.TEXTURE_CUBE_MAP,P);let ze;if(P.isDepthTexture){if(se=p(P.format===rr,P.type),Ge)if(Le)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,Ot.width,Ot.height);else for(let fe=0;fe<6;fe++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,se,Ot.width,Ot.height,0,jt,pe,null)}else if(we){Le&&Ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,tn,se,Ot.width,Ot.height);for(let fe=0;fe<6;fe++){ze=J[fe].mipmaps;for(let Ke=0;Ke<ze.length;Ke++){let xi=ze[Ke];P.format!==Hs?jt!==null?Le?Dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke,0,0,xi.width,xi.height,jt,xi.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke,se,xi.width,xi.height,0,xi.data):xn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke,0,0,xi.width,xi.height,jt,pe,xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke,se,xi.width,xi.height,0,jt,pe,xi.data)}}}else{if(ze=P.mipmaps,Le&&Ge){ze.length>0&&tn++;let fe=mn(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,tn,se,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(We){Le?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,J[fe].width,J[fe].height,jt,pe,J[fe].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,se,J[fe].width,J[fe].height,0,jt,pe,J[fe].data);for(let Ke=0;Ke<ze.length;Ke++){let Ci=ze[Ke].image[fe].image;Le?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke+1,0,0,Ci.width,Ci.height,jt,pe,Ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke+1,se,Ci.width,Ci.height,0,jt,pe,Ci.data)}}else{Le?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,jt,pe,J[fe]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,se,jt,pe,J[fe]);for(let Ke=0;Ke<ze.length;Ke++){let xi=ze[Ke];Le?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke+1,0,0,jt,pe,xi.image[fe]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke+1,se,jt,pe,xi.image[fe])}}}H(P)&&P.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Re.__version=qt.version,P.onUpdate&&P.onUpdate(P)}W.__version=P.version}function Ee(W,P,St,Qt,qt,Re){let Te=r.convert(St.format,St.colorSpace),Vt=r.convert(St.type),Wt=F(St.internalFormat,Te,Vt,St.normalized,St.colorSpace),we=n.get(P),We=n.get(St);if(We.__renderTarget=P,!we.__hasExternalTextures){let J=Math.max(1,P.width>>Re),Ot=Math.max(1,P.height>>Re);qt===i.TEXTURE_3D||qt===i.TEXTURE_2D_ARRAY?e.texImage3D(qt,Re,Wt,J,Ot,P.depth,0,Te,Vt,null):e.texImage2D(qt,Re,Wt,J,Ot,0,Te,Vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,W),Se(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Qt,qt,We.__webglTexture,0,Zn(P)):(qt===i.TEXTURE_2D||qt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&qt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Qt,qt,We.__webglTexture,Re),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(W,P,St){if(i.bindRenderbuffer(i.RENDERBUFFER,W),P.depthBuffer){let Qt=P.depthTexture,qt=Qt&&Qt.isDepthTexture?Qt.type:null,Re=p(P.stencilBuffer,qt),Te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zn(P),Re,P.width,P.height):St?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zn(P),Re,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Re,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,W)}else{let Qt=P.textures;for(let qt=0;qt<Qt.length;qt++){let Re=Qt[qt],Te=r.convert(Re.format,Re.colorSpace),Vt=r.convert(Re.type),Wt=F(Re.internalFormat,Te,Vt,Re.normalized,Re.colorSpace);Se(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zn(P),Wt,P.width,P.height):St?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zn(P),Wt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(W,P,St){let Qt=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,W),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let qt=n.get(P.depthTexture);qt.__renderTarget=P;let Re=Qt?P.depthTexture.image[0]:P.depthTexture.image;(!qt.__webglTexture||Re.width!==P.width||Re.height!==P.height)&&(Re.width=P.width,Re.height=P.height,P.depthTexture.needsUpdate=!0),Qt?de(P.depthTexture,0):ue(P.depthTexture,0);let Te=qt.__webglTexture,Vt=Zn(P),Wt=Qt?i.TEXTURE_CUBE_MAP_POSITIVE_X+St:i.TEXTURE_2D,we=P.depthTexture.format===rr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===js)Se(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,Wt,Te,0,Vt):i.framebufferTexture2D(i.FRAMEBUFFER,we,Wt,Te,0);else if(P.depthTexture.format===rr)Se(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,Wt,Te,0,Vt):i.framebufferTexture2D(i.FRAMEBUFFER,we,Wt,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(W){let P=n.get(W),St=W.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==W.depthTexture){let Qt=W.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Qt){let qt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Qt.removeEventListener("dispose",qt)};Qt.addEventListener("dispose",qt),P.__depthDisposeCallback=qt}P.__boundDepthTexture=Qt}if(W.depthTexture&&!P.__autoAllocateDepthBuffer)if(St)for(let Qt=0;Qt<6;Qt++)$e(P.__webglFramebuffer[Qt],W,Qt);else W.texture.mipmaps.length>0?$e(P.__webglFramebuffer[0],W,0):$e(P.__webglFramebuffer,W,0);else if(St){P.__webglDepthbuffer=[];for(let Qt=0;Qt<6;Qt++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[Qt]),P.__webglDepthbuffer[Qt]===void 0)P.__webglDepthbuffer[Qt]=i.createRenderbuffer(),pn(P.__webglDepthbuffer[Qt],W,!1);else{let qt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=P.__webglDepthbuffer[Qt];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,qt,i.RENDERBUFFER,Re)}}else if(W.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),pn(P.__webglDepthbuffer,W,!1);else{let qt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,qt,i.RENDERBUFFER,Re)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(W,P,St){let Qt=n.get(W);P!==void 0&&Ee(Qt.__webglFramebuffer,W,W.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),St!==void 0&&yn(W)}function Wn(W){let P=W.texture,St=n.get(W),Qt=n.get(P);W.addEventListener("dispose",xt),et(W);let qt=W.textures,Re=W.isWebGLCubeRenderTarget===!0,Te=qt.length>1;if(Te||(Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture()),Qt.__version=P.version,a.memory.textures++),Re){St.__webglFramebuffer=[];for(let Vt=0;Vt<6;Vt++)if(P.mipmaps.length>0){St.__webglFramebuffer[Vt]=[];for(let Wt=0;Wt<P.mipmaps.length;Wt++)St.__webglFramebuffer[Vt][Wt]=i.createFramebuffer()}else St.__webglFramebuffer[Vt]=i.createFramebuffer()}else{if(P.mipmaps.length>0){St.__webglFramebuffer=[];for(let Vt=0;Vt<P.mipmaps.length;Vt++)St.__webglFramebuffer[Vt]=i.createFramebuffer()}else St.__webglFramebuffer=i.createFramebuffer();if(Te)for(let Vt=0,Wt=qt.length;Vt<Wt;Vt++){let we=n.get(qt[Vt]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(W.samples>0&&Se(W)===!1){St.__webglMultisampledFramebuffer=i.createFramebuffer(),St.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer);for(let Vt=0;Vt<qt.length;Vt++){let Wt=qt[Vt];St.__webglColorRenderbuffer[Vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,St.__webglColorRenderbuffer[Vt]);let we=r.convert(Wt.format,Wt.colorSpace),We=r.convert(Wt.type),J=F(Wt.internalFormat,we,We,Wt.normalized,Wt.colorSpace,W.isXRRenderTarget===!0),Ot=Zn(W);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,J,W.width,W.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,St.__webglColorRenderbuffer[Vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),W.depthBuffer&&(St.__webglDepthRenderbuffer=i.createRenderbuffer(),pn(St.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){e.bindTexture(i.TEXTURE_CUBE_MAP,Qt.__webglTexture),An(i.TEXTURE_CUBE_MAP,P);for(let Vt=0;Vt<6;Vt++)if(P.mipmaps.length>0)for(let Wt=0;Wt<P.mipmaps.length;Wt++)Ee(St.__webglFramebuffer[Vt][Wt],W,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Wt);else Ee(St.__webglFramebuffer[Vt],W,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0);H(P)?C(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(Te){for(let Vt=0,Wt=qt.length;Vt<Wt;Vt++){let we=qt[Vt],We=n.get(we),J=i.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(J=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,We.__webglTexture),An(J,we),Ee(St.__webglFramebuffer,W,we,i.COLOR_ATTACHMENT0+Vt,J,0),H(we)&&C(J)}e.unbindTexture()}else{let Vt=i.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(Vt=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Vt,Qt.__webglTexture),An(Vt,P),P.mipmaps.length>0)for(let Wt=0;Wt<P.mipmaps.length;Wt++)Ee(St.__webglFramebuffer[Wt],W,P,i.COLOR_ATTACHMENT0,Vt,Wt);else Ee(St.__webglFramebuffer,W,P,i.COLOR_ATTACHMENT0,Vt,0);H(P)?C(Vt):P.mipmaps.length>0&&i.texParameteri(Vt,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}W.depthBuffer&&yn(W)}function ft(W){let P=W.textures;for(let St=0,Qt=P.length;St<Qt;St++){let qt=P[St];if(H(qt)&&qt.mipmapsAutoUpdate===!0){let Re=G(W),Te=n.get(qt).__webglTexture;e.bindTexture(Re,Te),C(Re),e.unbindTexture()}}}let ci=[];function Rn(W){if(W.samples>0){if(Se(W)===!1){let P=W.textures,St=W.width,Qt=W.height,qt=i.COLOR_BUFFER_BIT,Re=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(W),Vt=P.length>1;if(Vt)for(let we=0;we<P.length;we++)e.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),W.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<P.length;we++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(qt|=i.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(qt|=i.STENCIL_BUFFER_BIT)),Vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let We=n.get(P[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,St,Qt,0,0,St,Qt,qt,i.NEAREST),h===!0&&(ci.length=0,ci.push(i.COLOR_ATTACHMENT0+we),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&ci.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ci))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Vt)for(let we=0;we<P.length;we++){e.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let We=n.get(P[we]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,We,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&h){let P=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Zn(W){return Math.min(s.maxSamples,W.samples)}function Se(W){let P=n.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ye(W){let P=a.render.frame;u.get(W)!==P&&(u.set(W,P),W.update())}function nn(W,P){let St=W.colorSpace,Qt=W.format,qt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||St!==Ho&&St!==Tr&&(Hn.getTransfer(St)===jn?(Qt!==Hs||qt!==fs)&&xn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fn("WebGLTextures: Unsupported texture color space:",St)),P}function mn(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(f.width=W.naturalWidth||W.width,f.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(f.width=W.displayWidth,f.height=W.displayHeight):(f.width=W.width,f.height=W.height),f}this.allocateTextureUnit=un,this.resetTextureUnits=Jt,this.getTextureUnits=ce,this.setTextureUnits=It,this.setTexture2D=ue,this.setTexture2DArray=ye,this.setTexture3D=He,this.setTextureCube=de,this.rebindTextures=Un,this.setupRenderTarget=Wn,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Rn,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Se,this.dispose=Rt}function Yy(i,t){function e(n,s=Tr){let r,a=Hn.getTransfer(s);if(n===fs)return i.UNSIGNED_BYTE;if(n===dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tu)return i.BYTE;if(n===Au)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===uh)return i.INT;if(n===Gs)return i.UNSIGNED_INT;if(n===Ms)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===Hs)return i.RGBA;if(n===js)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===mh)return i.RED;if(n===gh)return i.RED_INTEGER;if(n===qr)return i.RG;if(n===xh)return i.RG_INTEGER;if(n===_h)return i.RGBA_INTEGER;if(n===bl||n===Sl||n===wl||n===Tl)if(a===jn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yh||n===vh||n===Mh||n===bh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sh||n===wh||n===Th||n===Ah||n===Eh||n===Al||n===Rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sh||n===wh)return a===jn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Th)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ah)return r.COMPRESSED_R11_EAC;if(n===Eh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Al)return r.COMPRESSED_RG11_EAC;if(n===Rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Uh||n===Fh||n===Oh||n===Bh||n===zh||n===kh||n===Gh||n===Vh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ch)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ph)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ih)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lh)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dh)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uh)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fh)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oh)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bh)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zh)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kh)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gh)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vh)return a===jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hh||n===Wh||n===Xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hh)return a===jn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===Yh||n===El||n===$h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zy=`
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

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new il(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Cs({vertexShader:$y,fragmentShader:Zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ni(new xa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Qs{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,f=null,u=null,g=null,m=null,v=null,y=null,L=typeof XRWebGLBinding<"u",b=new Ku,S={},D=e.getContextAttributes(),H=null,C=null,G=[],F=[],p=new ae,O=null,et=null,q=new as;q.viewport=new ei;let lt=new as;lt.viewport=new ei;let xt=[q,lt],ot=new ch,vt=null,Rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Nt){let ue=G[Nt];return ue===void 0&&(ue=new ro,G[Nt]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Nt){let ue=G[Nt];return ue===void 0&&(ue=new ro,G[Nt]=ue),ue.getGripSpace()},this.getHand=function(Nt){let ue=G[Nt];return ue===void 0&&(ue=new ro,G[Nt]=ue),ue.getHandSpace()};function Gt(Nt){let ue=F.indexOf(Nt.inputSource);if(ue===-1)return;let ye=G[ue];ye!==void 0&&(ye.update(Nt.inputSource,Nt.frame,f||a),ye.dispatchEvent({type:Nt.type,data:Nt.inputSource}))}function Tt(){s.removeEventListener("select",Gt),s.removeEventListener("selectstart",Gt),s.removeEventListener("selectend",Gt),s.removeEventListener("squeeze",Gt),s.removeEventListener("squeezestart",Gt),s.removeEventListener("squeezeend",Gt),s.removeEventListener("end",Tt),s.removeEventListener("inputsourceschange",Zt);for(let Nt=0;Nt<G.length;Nt++){let ue=F[Nt];ue!==null&&(F[Nt]=null,G[Nt].disconnect(ue))}vt=null,Rt=null,b.reset();for(let Nt in S)delete S[Nt];if(t.setRenderTarget(H),v=null,m=null,g=null,s=null,C=null,un.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(p.width,p.height,!1),et!==null){let Nt=et.camera;Nt.fov=et.fov,Nt.zoom=et.zoom,Nt.updateProjectionMatrix(),et=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Nt){r=Nt,n.isPresenting===!0&&xn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Nt){l=Nt,n.isPresenting===!0&&xn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(Nt){f=Nt},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return g===null&&L&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Nt){if(s=Nt,s!==null){if(H=t.getRenderTarget(),s.addEventListener("select",Gt),s.addEventListener("selectstart",Gt),s.addEventListener("selectend",Gt),s.addEventListener("squeeze",Gt),s.addEventListener("squeezestart",Gt),s.addEventListener("squeezeend",Gt),s.addEventListener("end",Tt),s.addEventListener("inputsourceschange",Zt),D.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(p),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,He=null,de=null;D.depth&&(de=D.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ye=D.stencil?rr:js,He=D.stencil?Sa:Gs);let be={colorFormat:e.RGBA8,depthFormat:de,scaleFactor:r};g=this.getBinding(),m=g.createProjectionLayer(be),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),C=new xs(m.textureWidth,m.textureHeight,{format:Hs,type:fs,depthTexture:new Mr(m.textureWidth,m.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:D.stencil,colorSpace:t.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ye={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,e,ye),s.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),C=new xs(v.framebufferWidth,v.framebufferHeight,{format:Hs,type:fs,colorSpace:t.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),f=null,a=await s.requestReferenceSpace(l),un.setContext(s),un.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Zt(Nt){for(let ue=0;ue<Nt.removed.length;ue++){let ye=Nt.removed[ue],He=F.indexOf(ye);He>=0&&(F[He]=null,G[He].disconnect(ye))}for(let ue=0;ue<Nt.added.length;ue++){let ye=Nt.added[ue],He=F.indexOf(ye);if(He===-1){for(let be=0;be<G.length;be++)if(be>=F.length){F.push(ye),He=be;break}else if(F[be]===null){F[be]=ye,He=be;break}if(He===-1)break}let de=G[He];de&&de.connect(ye)}}function Lt(Nt,ue){ue===null?Nt.matrixWorld.copy(Nt.matrix):Nt.matrixWorld.multiplyMatrices(ue.matrixWorld,Nt.matrix),Nt.matrixWorldInverse.copy(Nt.matrixWorld).invert()}this.updateCamera=function(Nt){if(s===null)return;let ue=Nt.near,ye=Nt.far;b.texture!==null&&(b.depthNear>0&&(ue=b.depthNear),b.depthFar>0&&(ye=b.depthFar)),ot.near=lt.near=q.near=ue,ot.far=lt.far=q.far=ye,(vt!==ot.near||Rt!==ot.far)&&(s.updateRenderState({depthNear:ot.near,depthFar:ot.far}),vt=ot.near,Rt=ot.far),ot.layers.mask=Nt.layers.mask|6,q.layers.mask=ot.layers.mask&-5,lt.layers.mask=ot.layers.mask&-3;let He=Nt.parent,de=ot.cameras;Lt(ot,He);for(let be=0;be<de.length;be++)Lt(de[be],He);ot.projectionMatrix.copy(q.projectionMatrix),ot.projectionMatrixInverse.copy(q.projectionMatrixInverse),et===null&&Nt.isPerspectiveCamera&&(et={camera:Nt,fov:Nt.fov,zoom:Nt.zoom}),Jt(Nt,ot,He)};function Jt(Nt,ue,ye){ye===null?Nt.matrix.copy(ue.matrixWorld):(Nt.matrix.copy(ye.matrixWorld),Nt.matrix.invert(),Nt.matrix.multiply(ue.matrixWorld)),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.updateMatrixWorld(!0),Nt.projectionMatrix.copy(ue.projectionMatrix),Nt.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Nt.isPerspectiveCamera&&(Nt.fov=Fc*2*Math.atan(1/Nt.projectionMatrix.elements[5]),Nt.zoom=1)}this.getCamera=function(){return ot},this.getFoveation=function(){if(!(m===null&&v===null))return h},this.setFoveation=function(Nt){h=Nt,m!==null&&(m.fixedFoveation=Nt),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=Nt)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(ot)},this.getCameraTexture=function(Nt){return S[Nt]};let ce=null;function It(Nt,ue){if(u=ue.getViewerPose(f||a),y=ue,u!==null){let ye=u.views;v!==null&&(t.setRenderTargetFramebuffer(C,v.framebuffer),t.setRenderTarget(C));let He=!1;ye.length!==ot.cameras.length&&(ot.cameras.length=0,He=!0);for(let sn=0;sn<ye.length;sn++){let An=ye[sn],rn=null;if(v!==null)rn=v.getViewport(An);else{let ve=g.getViewSubImage(m,An);rn=ve.viewport,sn===0&&(t.setRenderTargetTextures(C,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(C))}let $t=xt[sn];$t===void 0&&($t=new as,$t.layers.enable(sn),$t.viewport=new ei,xt[sn]=$t),$t.matrix.fromArray(An.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(An.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(rn.x,rn.y,rn.width,rn.height),sn===0&&(ot.matrix.copy($t.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale)),He===!0&&ot.cameras.push($t)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&L){g=n.getBinding();let sn=g.getDepthInformation(ye[0]);sn&&sn.isValid&&sn.texture&&b.init(sn,s.renderState)}if(de&&de.includes("camera-access")&&L){t.state.unbindTexture(),g=n.getBinding();for(let sn=0;sn<ye.length;sn++){let An=ye[sn].camera;if(An){let rn=S[An];rn||(rn=new il,S[An]=rn);let $t=g.getCameraImage(An);rn.sourceTexture=$t}}}}for(let ye=0;ye<G.length;ye++){let He=F[ye],de=G[ye];He!==null&&de!==void 0&&de.update(He,ue,f||a)}ce&&ce(Nt,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),y=null}let un=new M0;un.setAnimationLoop(It),this.setAnimationLoop=function(Nt){ce=Nt},this.dispose=function(){}}},Jy=new _n,I0=new wn;I0.set(-1,0,0,0,1,0,0,0,1);function Ky(i,t){function e(b,S){b.matrixAutoUpdate===!0&&b.updateMatrix(),S.value.copy(b.matrix)}function n(b,S){S.color.getRGB(b.fogColor.value,Bu(i)),S.isFog?(b.fogNear.value=S.near,b.fogFar.value=S.far):S.isFogExp2&&(b.fogDensity.value=S.density)}function s(b,S,D,H,C){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?r(b,S):S.isMeshLambertMaterial?(r(b,S),S.envMap&&(b.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(r(b,S),g(b,S)):S.isMeshPhongMaterial?(r(b,S),u(b,S),S.envMap&&(b.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(r(b,S),m(b,S),S.isMeshPhysicalMaterial&&v(b,S,C)):S.isMeshMatcapMaterial?(r(b,S),y(b,S)):S.isMeshDepthMaterial?r(b,S):S.isMeshDistanceMaterial?(r(b,S),L(b,S)):S.isMeshNormalMaterial?r(b,S):S.isLineBasicMaterial?(a(b,S),S.isLineDashedMaterial&&l(b,S)):S.isPointsMaterial?h(b,S,D,H):S.isSpriteMaterial?f(b,S):S.isShadowMaterial?(b.color.value.copy(S.color),b.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function r(b,S){b.opacity.value=S.opacity,S.color&&b.diffuse.value.copy(S.color),S.emissive&&b.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(b.map.value=S.map,e(S.map,b.mapTransform)),S.alphaMap&&(b.alphaMap.value=S.alphaMap,e(S.alphaMap,b.alphaMapTransform)),S.bumpMap&&(b.bumpMap.value=S.bumpMap,e(S.bumpMap,b.bumpMapTransform),b.bumpScale.value=S.bumpScale,S.side===qi&&(b.bumpScale.value*=-1)),S.normalMap&&(b.normalMap.value=S.normalMap,e(S.normalMap,b.normalMapTransform),b.normalScale.value.copy(S.normalScale),S.side===qi&&b.normalScale.value.negate()),S.displacementMap&&(b.displacementMap.value=S.displacementMap,e(S.displacementMap,b.displacementMapTransform),b.displacementScale.value=S.displacementScale,b.displacementBias.value=S.displacementBias),S.emissiveMap&&(b.emissiveMap.value=S.emissiveMap,e(S.emissiveMap,b.emissiveMapTransform)),S.specularMap&&(b.specularMap.value=S.specularMap,e(S.specularMap,b.specularMapTransform)),S.alphaTest>0&&(b.alphaTest.value=S.alphaTest);let D=t.get(S),H=D.envMap,C=D.envMapRotation;H&&(b.envMap.value=H,b.envMapRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(C)).transpose(),H.isCubeTexture&&H.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(I0),b.reflectivity.value=S.reflectivity,b.ior.value=S.ior,b.refractionRatio.value=S.refractionRatio),S.lightMap&&(b.lightMap.value=S.lightMap,b.lightMapIntensity.value=S.lightMapIntensity,e(S.lightMap,b.lightMapTransform)),S.aoMap&&(b.aoMap.value=S.aoMap,b.aoMapIntensity.value=S.aoMapIntensity,e(S.aoMap,b.aoMapTransform))}function a(b,S){b.diffuse.value.copy(S.color),b.opacity.value=S.opacity,S.map&&(b.map.value=S.map,e(S.map,b.mapTransform))}function l(b,S){b.dashSize.value=S.dashSize,b.totalSize.value=S.dashSize+S.gapSize,b.scale.value=S.scale}function h(b,S,D,H){b.diffuse.value.copy(S.color),b.opacity.value=S.opacity,b.size.value=S.size*D,b.scale.value=H*.5,S.map&&(b.map.value=S.map,e(S.map,b.uvTransform)),S.alphaMap&&(b.alphaMap.value=S.alphaMap,e(S.alphaMap,b.alphaMapTransform)),S.alphaTest>0&&(b.alphaTest.value=S.alphaTest)}function f(b,S){b.diffuse.value.copy(S.color),b.opacity.value=S.opacity,b.rotation.value=S.rotation,S.map&&(b.map.value=S.map,e(S.map,b.mapTransform)),S.alphaMap&&(b.alphaMap.value=S.alphaMap,e(S.alphaMap,b.alphaMapTransform)),S.alphaTest>0&&(b.alphaTest.value=S.alphaTest)}function u(b,S){b.specular.value.copy(S.specular),b.shininess.value=Math.max(S.shininess,1e-4)}function g(b,S){S.gradientMap&&(b.gradientMap.value=S.gradientMap)}function m(b,S){b.metalness.value=S.metalness,S.metalnessMap&&(b.metalnessMap.value=S.metalnessMap,e(S.metalnessMap,b.metalnessMapTransform)),b.roughness.value=S.roughness,S.roughnessMap&&(b.roughnessMap.value=S.roughnessMap,e(S.roughnessMap,b.roughnessMapTransform)),S.envMap&&(b.envMapIntensity.value=S.envMapIntensity)}function v(b,S,D){b.ior.value=S.ior,S.diffuseRoughness>0&&(b.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=S.diffuseRoughnessMap,e(S.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),S.sheen>0&&(b.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),b.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(b.sheenColorMap.value=S.sheenColorMap,e(S.sheenColorMap,b.sheenColorMapTransform)),S.sheenRoughnessMap&&(b.sheenRoughnessMap.value=S.sheenRoughnessMap,e(S.sheenRoughnessMap,b.sheenRoughnessMapTransform))),S.clearcoat>0&&(b.clearcoat.value=S.clearcoat,b.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(b.clearcoatMap.value=S.clearcoatMap,e(S.clearcoatMap,b.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,e(S.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(b.clearcoatNormalMap.value=S.clearcoatNormalMap,e(S.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===qi&&b.clearcoatNormalScale.value.negate())),S.dispersion>0&&(b.dispersion.value=S.dispersion),S.retroreflectivity>0&&(b.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(b.iridescence.value=S.iridescence,b.iridescenceIOR.value=S.iridescenceIOR,b.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(b.iridescenceMap.value=S.iridescenceMap,e(S.iridescenceMap,b.iridescenceMapTransform)),S.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=S.iridescenceThicknessMap,e(S.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),S.transmission>0&&(b.transmission.value=S.transmission,b.transmissionSamplerMap.value=D.texture,b.transmissionSamplerSize.value.set(D.width,D.height),S.transmissionMap&&(b.transmissionMap.value=S.transmissionMap,e(S.transmissionMap,b.transmissionMapTransform)),b.thickness.value=S.thickness,S.thicknessMap&&(b.thicknessMap.value=S.thicknessMap,e(S.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=S.attenuationDistance,b.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(b.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(b.anisotropyMap.value=S.anisotropyMap,e(S.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=S.specularIntensity,b.specularColor.value.copy(S.specularColor),S.specularColorMap&&(b.specularColorMap.value=S.specularColorMap,e(S.specularColorMap,b.specularColorMapTransform)),S.specularIntensityMap&&(b.specularIntensityMap.value=S.specularIntensityMap,e(S.specularIntensityMap,b.specularIntensityMapTransform))}function y(b,S){S.matcap&&(b.matcap.value=S.matcap)}function L(b,S){let D=t.get(S).light;b.referencePosition.value.setFromMatrixPosition(D.matrixWorld),b.nearDistance.value=D.shadow.camera.near,b.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jy(i,t,e,n){let s={},r={};function a(D,H){let C=H.program;n.uniformBlockBinding(D,C,s[D.id])}function l(D,H){let C=s[D.id];C===void 0&&(y(D),C=h(D),s[D.id]=C,D.addEventListener("dispose",b));let G=H.program;n.updateUBOMapping(D,G);let F=t.render.frame;r[D.id]!==F&&(f(D),r[D.id]=F)}function h(D){let H=i.createBuffer(),C=D.__size,G=D.usage;return i.bindBuffer(i.UNIFORM_BUFFER,H),i.bufferData(i.UNIFORM_BUFFER,C,G),i.bindBuffer(i.UNIFORM_BUFFER,null),H}function f(D){let H=s[D.id],C=D.uniforms,G=D.__cache;i.bindBuffer(i.UNIFORM_BUFFER,H);for(let F=0,p=C.length;F<p;F++){let O=C[F];if(Array.isArray(O))for(let et=0,q=O.length;et<q;et++)u(O[et],F,et,G);else u(O,F,0,G)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(D,H,C,G){if(m(D,H,C,G)===!0){let F=D.__offset,p=D.value;if(Array.isArray(p)){let O=0;for(let et=0;et<p.length;et++){let q=p[et],lt=L(q,!0);g(q,D.__data,O),O+=lt.storage/Float32Array.BYTES_PER_ELEMENT}}else g(p,D.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,F,D.__data)}}function g(D,H,C){typeof D=="number"||typeof D=="boolean"?H[C]=D:D.isMatrix3?(H[C]=D.elements[0],H[C+1]=D.elements[1],H[C+2]=D.elements[2],H[C+3]=0,H[C+4]=D.elements[3],H[C+5]=D.elements[4],H[C+6]=D.elements[5],H[C+7]=0,H[C+8]=D.elements[6],H[C+9]=D.elements[7],H[C+10]=D.elements[8],H[C+11]=0):ArrayBuffer.isView(D)?H.set(D.subarray(0,H.length-C),C):D.toArray(H,C)}function m(D,H,C,G){let F=D.value,p=H+"_"+C;if(Array.isArray(F)){G[p]===void 0&&(G[p]=[]);let O=G[p],et=!1;for(let q=0;q<F.length;q++)v(F[q],O,q)===!0&&(et=!0);return et}return v(F,G,p)}function v(D,H,C){if(H[C]===void 0)return typeof D=="number"||typeof D=="boolean"?H[C]=D:ArrayBuffer.isView(D)?H[C]=D.slice():H[C]=D.clone(),!0;{let G=H[C];if(typeof D=="number"||typeof D=="boolean"){if(G!==D)return H[C]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(G.equals(D)===!1)return G.copy(D),!0}}return!1}function y(D){let H=D.uniforms,C=0,G=16;for(let p=0,O=H.length;p<O;p++){let et=Array.isArray(H[p])?H[p]:[H[p]];for(let q=0,lt=et.length;q<lt;q++){let xt=et[q],ot=Array.isArray(xt.value)?xt.value:[xt.value],vt=Array.isArray(H[p])||Array.isArray(xt.value),Rt=C;for(let Tt=0,Zt=ot.length;Tt<Zt;Tt++){let Lt=ot[Tt],Jt=L(Lt,vt),ce=C%G,It=ce%Jt.boundary,un=ce+It;C+=It,un!==0&&G-un<Jt.storage&&(C+=G-un),Tt===0&&(Rt=C),C+=Jt.storage}let Gt=xt.type==="int"?Int32Array:xt.type==="uint"?Uint32Array:Float32Array;xt.__data=new Gt((C-Rt)/Float32Array.BYTES_PER_ELEMENT),xt.__offset=Rt}}let F=C%G;return F>0&&(C+=G-F),D.__size=C,D.__cache={},this}function L(D,H){let C={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(C.boundary=4,C.storage=4):D.isVector2?(C.boundary=8,C.storage=8):D.isVector3||D.isColor?(C.boundary=16,C.storage=12):D.isVector4?(C.boundary=16,C.storage=16):D.isMatrix3?(C.boundary=16,C.storage=48):D.isMatrix4?(C.boundary=16,C.storage=64):D.isTexture?xn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(C.boundary=16,C.storage=D.byteLength):xn("WebGLRenderer: Unsupported uniform value type.",D),H===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function b(D){let H=D.target;H.removeEventListener("dispose",b),i.deleteBuffer(s[H.id]),delete s[H.id],delete r[H.id]}function S(){for(let D in s)i.deleteBuffer(s[D]);s={},r={}}return{bind:a,update:l,dispose:S}}var Qy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ar=null;function tv(){return ar===null&&(ar=new fa(Qy,16,16,qr,Vs),ar.name="DFG_LUT",ar.minFilter=Wi,ar.magFilter=Wi,ar.wrapS=hs,ar.wrapT=hs,ar.generateMipmaps=!1,ar.needsUpdate=!0),ar}var ef=class{constructor(t={}){let{canvas:e=zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:v=fs}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let L=v,b=new Set([_h,xh,gh]),S=new Set([fs,Gs,mo,Sa,dh,ph]),D=new Uint32Array(4),H=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},G=null,F=null,p=[],O=[],et=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let q=this,lt=!1,xt=null,ot=null,vt=null,Rt=null;this._outputColorSpace=oi;let Gt=0,Tt=0,Zt=null,Lt=-1,Jt=null,ce=new ei,It=new ei,un=null,Nt=new Tn(0),ue=0,ye=e.width,He=e.height,de=1,be=null,On=null,sn=new ei(0,0,ye,He),An=new ei(0,0,ye,He),rn=!1,$t=new zr,ve=new Gc,le=!1,ke=!1,Ee=new _n,pn=new dt,$e=new ei,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function Wn(){return Zt===null?de:1}let ft=n;function ci(I,ht){return e.getContext(I,ht)}let Rn,Zn,Se,Ye,nn,mn,W,P,St,Qt,qt,Re,Te,Vt,Wt,we,We,J,Ot,jt,pe,se,Le;try{let I={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",tn,!1),e.addEventListener("webglcontextrestored",ze,!1),e.addEventListener("webglcontextcreationerror",fe,!1),ft===null){let ht="webgl2";if(ft=ci(ht,I),ft===null)throw ci(ht)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(I){throw e.removeEventListener("webglcontextlost",tn,!1),e.removeEventListener("webglcontextrestored",ze,!1),e.removeEventListener("webglcontextcreationerror",fe,!1),fn("WebGLRenderer: "+I.message),I}function Ge(){Rn=new f_(ft),Rn.init(),pe=new Yy(ft,Rn),Zn=new t_(ft,Rn,t,pe),Se=new Xy(ft,Rn),Zn.reversedDepthBuffer&&m&&Se.buffers.depth.setReversed(!0),ot=ft.createFramebuffer(),vt=ft.createFramebuffer(),Rt=ft.createFramebuffer(),Ye=new p_(ft),nn=new Iy,mn=new qy(ft,Rn,Se,nn,Zn,pe,Ye),W=new h_(q),P=new dg(ft),se=new jx(ft,P),St=new u_(ft,P,Ye,se),Qt=new g_(ft,St,P,se,Ye),J=new m_(ft,Zn,mn),Wt=new e_(nn),qt=new Py(q,W,Rn,Zn,se,Wt),Re=new Ky(q,nn),Te=new Dy,Vt=new zy(Rn),We=new Kx(q,W,Se,Qt,y,h),we=new Wy(q,Qt,Zn),Le=new jy(ft,Ye,Zn,Se),Ot=new Qx(ft,Rn,Ye),jt=new d_(ft,Rn,Ye),Ye.programs=qt.programs,q.capabilities=Zn,q.extensions=Rn,q.properties=nn,q.renderLists=Te,q.shadowMap=we,q.state=Se,q.info=Ye}L!==fs&&(et=new __(L,e.width,e.height,l,s,r));let Dt=new ju(q,ft);this.xr=Dt,this.getContext=function(){return ft},this.getContextAttributes=function(){return ft.getContextAttributes()},this.forceContextLoss=function(){let I=Rn.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Rn.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(I){I===void 0||I===de||(de=I,this.setSize(ye,He,!1))},this.getSize=function(I){return I.set(ye,He)},this.setSize=function(I,ht,Pt=!0){if(Dt.isPresenting){xn("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=I,He=ht,e.width=Math.floor(I*de),e.height=Math.floor(ht*de),Pt===!0&&(e.style.width=I+"px",e.style.height=ht+"px"),et!==null&&et.setSize(e.width,e.height),this.setViewport(0,0,I,ht)},this.getDrawingBufferSize=function(I){return I.set(ye*de,He*de).floor()},this.setDrawingBufferSize=function(I,ht,Pt){ye=I,He=ht,de=Pt,e.width=Math.floor(I*Pt),e.height=Math.floor(ht*Pt),et!==null&&et.setSize(e.width,e.height),this.setViewport(0,0,I,ht)},this.setEffects=function(I){if(L===fs){fn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let ht=0;ht<I.length;ht++)if(I[ht].isOutputPass===!0){xn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}et.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ce)},this.getViewport=function(I){return I.copy(sn)},this.setViewport=function(I,ht,Pt,Mt){I.isVector4?sn.set(I.x,I.y,I.z,I.w):sn.set(I,ht,Pt,Mt),Se.viewport(ce.copy(sn).multiplyScalar(Wn()).round())},this.getScissor=function(I){return I.copy(An)},this.setScissor=function(I,ht,Pt,Mt){I.isVector4?An.set(I.x,I.y,I.z,I.w):An.set(I,ht,Pt,Mt),Se.scissor(It.copy(An).multiplyScalar(Wn()).round())},this.getScissorTest=function(){return rn},this.setScissorTest=function(I){Se.setScissorTest(rn=I)},this.setOpaqueSort=function(I){be=I},this.setTransparentSort=function(I){On=I},this.getClearColor=function(I){return I.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(I=!0,ht=!0,Pt=!0){let Mt=0;if(I){let At=!1;if(Zt!==null){let Pe=Zt.texture.format;At=b.has(Pe)}if(At){let Pe=Zt.texture.type,Xe=S.has(Pe),Ce=We.getClearColor(),Be=We.getClearAlpha(),en=Ce.r,dn=Ce.g,Pn=Ce.b;Xe?(D[0]=en,D[1]=dn,D[2]=Pn,D[3]=Be,ft.clearBufferuiv(ft.COLOR,0,D)):(H[0]=en,H[1]=dn,H[2]=Pn,H[3]=Be,ft.clearBufferiv(ft.COLOR,0,H))}else Mt|=ft.COLOR_BUFFER_BIT}ht&&(Mt|=ft.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Pt&&(Mt|=ft.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Mt!==0&&ft.clear(Mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),xt=I},this.dispose=function(){e.removeEventListener("webglcontextlost",tn,!1),e.removeEventListener("webglcontextrestored",ze,!1),e.removeEventListener("webglcontextcreationerror",fe,!1),et!==null&&et.dispose(),We.dispose(),Te.dispose(),Vt.dispose(),mn.dispose(),nn.dispose(),W.dispose(),Qt.dispose(),St.dispose(),se.dispose(),Le.dispose(),qt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Zr),Dt.removeEventListener("sessionend",Cn),Ki.stop()};function tn(I){I.preventDefault(),qo("WebGLRenderer: Context Lost."),lt=!0}function ze(){qo("WebGLRenderer: Context Restored."),lt=!1;let I=Ye.autoReset,ht=we.enabled,Pt=we.autoUpdate,Mt=we.needsUpdate,At=we.type;Ge(),Ye.autoReset=I,we.enabled=ht,we.autoUpdate=Pt,we.needsUpdate=Mt,we.type=At}function fe(I){fn("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ke(I){let ht=I.target;ht.removeEventListener("dispose",Ke),xi(ht)}function xi(I){Ci(I),nn.remove(I)}function Ci(I){let ht=nn.get(I).programs;ht!==void 0&&(ht.forEach(function(Pt){qt.releaseProgram(Pt)}),(I.isShaderMaterial||I.isNodeMaterial)&&qt.releaseShaderCache(I))}this.renderBufferDirect=function(I,ht,Pt,Mt,At,Pe){ht===null&&(ht=yn);let Xe=At.isMesh&&At.matrixWorld.determinantAffine()<0,Ce=Ul(I,ht,Pt,Mt,At);Se.setMaterial(Mt,Xe);let Be=Pt.index,en=1;if(Mt.wireframe===!0){if(Be=St.getWireframeAttribute(Pt),Be===void 0)return;en=2}let dn=Pt.drawRange,Pn=Pt.attributes.position,Ze=dn.start*en,Ln=(dn.start+dn.count)*en;Pe!==null&&(Ze=Math.max(Ze,Pe.start*en),Ln=Math.min(Ln,(Pe.start+Pe.count)*en)),Be!==null?(Ze=Math.max(Ze,0),Ln=Math.min(Ln,Be.count)):Pn!=null&&(Ze=Math.max(Ze,0),Ln=Math.min(Ln,Pn.count));let gi=Ln-Ze;if(gi<0||gi===1/0)return;se.setup(At,Mt,Ce,Pt,Be);let Jn,Qn=Ot;if(Be!==null&&(Jn=P.get(Be),Qn=jt,Qn.setIndex(Jn)),At.isMesh)Mt.wireframe===!0?(Se.setLineWidth(Mt.wireframeLinewidth*Wn()),Qn.setMode(ft.LINES)):Qn.setMode(ft.TRIANGLES);else if(At.isLine){let Pi=Mt.linewidth;Pi===void 0&&(Pi=1),Se.setLineWidth(Pi*Wn()),At.isLineSegments?Qn.setMode(ft.LINES):At.isLineLoop?Qn.setMode(ft.LINE_LOOP):Qn.setMode(ft.LINE_STRIP)}else At.isPoints?Qn.setMode(ft.POINTS):At.isSprite&&Qn.setMode(ft.TRIANGLES);if(At.isBatchedMesh)if(Rn.get("WEBGL_multi_draw"))Qn.renderMultiDraw(At._multiDrawStarts,At._multiDrawCounts,At._multiDrawCount);else{let Pi=At._multiDrawStarts,qe=At._multiDrawCounts,Gi=At._multiDrawCount,Xn=Be?P.get(Be).bytesPerElement:1,cr=nn.get(Mt).currentProgram.getUniforms();for(let Fi=0;Fi<Gi;Fi++)cr.setValue(ft,"_gl_DrawID",Fi),Qn.render(Pi[Fi]/Xn,qe[Fi])}else if(At.isInstancedMesh)Qn.renderInstances(Ze,gi,At.count);else if(Pt.isInstancedBufferGeometry){let Pi=Pt._maxInstanceCount!==void 0?Pt._maxInstanceCount:1/0,qe=Math.min(Pt.instanceCount,Pi);Qn.renderInstances(Ze,gi,qe)}else Qn.render(Ze,gi)};function zi(I,ht,Pt,Mt){xt!==null&&I.isNodeMaterial&&xt.setObject(Mt,I),le===!0&&Wt.setState(I,Pt,!1),I.transparent===!0&&I.side===Ri&&I.forceSinglePass===!1?(I.side=qi,I.needsUpdate=!0,Ar(I,ht,Mt),I.side=Wr,I.needsUpdate=!0,Ar(I,ht,Mt),I.side=Ri):Ar(I,ht,Mt)}this.compile=function(I,ht,Pt=null){Pt===null&&(Pt=I),xt!==null&&xt.renderStart(I,ht,Pt),F=Vt.get(Pt),F.init(ht),O.push(F),Pt.traverseVisible(function(At){At.isLight&&At.layers.test(ht.layers)&&(F.pushLight(At),At.castShadow&&F.pushShadow(At))}),I!==Pt&&I.traverseVisible(function(At){At.isLight&&At.layers.test(ht.layers)&&(F.pushLight(At),At.castShadow&&F.pushShadow(At))}),F.setupLights(),xt!==null&&xt.updateLights(F.state.lightsArray),ke=this.localClippingEnabled,le=Wt.init(this.clippingPlanes,ke),le===!0&&Wt.setGlobalState(this.clippingPlanes,ht),xt!==null&&we.render(F.state.shadowsArray,Pt,ht);let Mt=new Set;return I.traverse(function(At){if(!(At.isMesh||At.isPoints||At.isLine||At.isSprite))return;let Pe=At.material;if(Pe)if(Array.isArray(Pe))for(let Xe=0;Xe<Pe.length;Xe++){let Ce=Pe[Xe];zi(Ce,Pt,ht,At),Mt.add(Ce)}else zi(Pe,Pt,ht,At),Mt.add(Pe)}),F=O.pop(),xt!==null&&xt.renderEnd(),Mt},this.compileAsync=function(I,ht,Pt=null){let Mt=this.compile(I,ht,Pt);return new Promise(At=>{function Pe(){if(Mt.forEach(function(Xe){let Be=nn.get(Xe).currentProgram;(Be===void 0||Be.isReady())&&Mt.delete(Xe)}),Mt.size===0){At(I);return}setTimeout(Pe,10)}Rn.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Ta=null;function $r(I){Ta&&Ta(I)}function Zr(){Ki.stop()}function Cn(){Ki.start()}let Ki=new M0;Ki.setAnimationLoop($r),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(I){Ta=I,Dt.setAnimationLoop(I),I===null?Ki.stop():Ki.start()},Dt.addEventListener("sessionstart",Zr),Dt.addEventListener("sessionend",Cn),this.render=function(I,ht){if(ht!==void 0&&ht.isCamera!==!0){fn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(lt===!0)return;xt!==null&&xt.renderStart(I,ht);let Pt=Dt.enabled===!0&&Dt.isPresenting===!0,Mt=et!==null&&(Zt===null||Pt)&&et.begin(q,Zt);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ht.parent===null&&ht.matrixWorldAutoUpdate===!0&&ht.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(et===null||et.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(ht),ht=Dt.getCamera()),I.isScene===!0&&I.onBeforeRender(q,I,ht,Zt),F=Vt.get(I,O.length),F.init(ht),F.state.textureUnits=mn.getTextureUnits(),O.push(F),Ee.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),ht.isArrayCamera?ve.setFromArrayCamera(ht):$t.setFromProjectionMatrix(Ee,Ts,ht.reversedDepth),ke=this.localClippingEnabled,le=Wt.init(this.clippingPlanes,ke),G=Te.get(I,p.length),G.init(),p.push(G),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let Xe=q.xr.getDepthSensingMesh();Xe!==null&&Ps(Xe,ht,-1/0,q.sortObjects)}Ps(I,ht,0,q.sortObjects),G.finish(),xt!==null&&xt.updateLights(F.state.lightsArray),q.sortObjects===!0&&G.sort(be,On),Un=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,Un&&We.addToRenderList(G,I),this.info.autoReset===!0&&this.info.reset(),le===!0&&Wt.beginShadows();let At=F.state.shadowsArray;if(we.render(At,I,ht),le===!0&&Wt.endShadows(),(Mt&&et.hasRenderPass())===!1){let Xe=G.opaque,Ce=G.transmissive;if(F.setupLights(),ht.isArrayCamera){let Be=ht.cameras;if(Ce.length>0)for(let en=0,dn=Be.length;en<dn;en++){let Pn=Be[en];Ws(Xe,Ce,I,Pn)}Un&&We.render(I);for(let en=0,dn=Be.length;en<dn;en++){let Pn=Be[en];ki(G,I,Pn,Pn.viewport)}}else Ce.length>0&&Ws(Xe,Ce,I,ht),Un&&We.render(I),ki(G,I,ht)}Zt!==null&&Tt===0&&(mn.updateMultisampleRenderTarget(Zt),mn.updateRenderTargetMipmap(Zt)),Mt&&et.end(q),I.isScene===!0&&I.onAfterRender(q,I,ht),se.resetDefaultState(),Lt=-1,Jt=null,O.pop(),O.length>0?(F=O[O.length-1],mn.setTextureUnits(F.state.textureUnits),le===!0&&Wt.setGlobalState(q.clippingPlanes,F.state.camera)):F=null,p.pop(),p.length>0?G=p[p.length-1]:G=null,xt!==null&&xt.renderEnd()};function Ps(I,ht,Pt,Mt){if(I.visible===!1)return;if(I.layers.test(ht.layers)){if(I.isGroup)Pt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ht);else if(I.isLight)F.pushLight(I),I.castShadow&&F.pushShadow(I);else if(I.isSprite){let Xe=ht.isArrayCamera?ve:$t;if(!I.frustumCulled||I.intersectsFrustum(Xe)){Mt&&$e.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ee);let Ce=Qt.update(I),Be=I.material;Be.visible&&G.push(I,Ce,Be,Pt,$e.z,null,ht)}}else if(I.isMesh||I.isLine||I.isPoints){let Xe=ht.isArrayCamera?ve:$t;if(!I.frustumCulled||I.intersectsFrustum(Xe)){let Ce=Qt.update(I),Be=I.material;if(Mt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),$e.copy(I.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),$e.copy(Ce.boundingSphere.center)),$e.applyMatrix4(I.matrixWorld).applyMatrix4(Ee)),Array.isArray(Be)){let en=Ce.groups;for(let dn=0,Pn=en.length;dn<Pn;dn++){let Ze=en[dn],Ln=Be[Ze.materialIndex];Ln&&Ln.visible&&G.push(I,Ce,Ln,Pt,$e.z,Ze,ht)}}else Be.visible&&G.push(I,Ce,Be,Pt,$e.z,null,ht)}}}let Pe=I.children;for(let Xe=0,Ce=Pe.length;Xe<Ce;Xe++)Ps(Pe[Xe],ht,Pt,Mt)}function ki(I,ht,Pt,Mt){let{opaque:At,transmissive:Pe,transparent:Xe}=I;F.setupLightsView(Pt),le===!0&&Wt.setGlobalState(q.clippingPlanes,Pt),Mt&&Se.viewport(ce.copy(Mt)),At.length>0&&Mo(At,ht,Pt),Pe.length>0&&Mo(Pe,ht,Pt),Xe.length>0&&Mo(Xe,ht,Pt),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ws(I,ht,Pt,Mt){if((Pt.isScene===!0?Pt.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[Mt.id]===void 0){let Ze=Rn.has("EXT_color_buffer_half_float")||Rn.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[Mt.id]=new xs(1,1,{generateMipmaps:!0,type:Ze?Vs:fs,minFilter:ba,samples:Math.max(4,Zn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Hn.workingColorSpace})}let Pe=F.state.transmissionRenderTarget[Mt.id],Xe=Mt.viewport||ce;Pe.setSize(Xe.z*q.transmissionResolutionScale,Xe.w*q.transmissionResolutionScale);let Ce=q.getRenderTarget(),Be=q.getActiveCubeFace(),en=q.getActiveMipmapLevel();q.setRenderTarget(Pe),q.getClearColor(Nt),ue=q.getClearAlpha(),ue<1&&q.setClearColor(16777215,.5),q.clear(),Un&&We.render(Pt);let dn=q.toneMapping;q.toneMapping=sr;let Pn=Mt.viewport;if(Mt.viewport!==void 0&&(Mt.viewport=void 0),F.setupLightsView(Mt),le===!0&&Wt.setGlobalState(q.clippingPlanes,Mt),Mo(I,Pt,Mt),mn.updateMultisampleRenderTarget(Pe),mn.updateRenderTargetMipmap(Pe),Rn.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Ln=0,gi=ht.length;Ln<gi;Ln++){let Jn=ht[Ln],{object:Qn,geometry:Pi,material:qe,group:Gi}=Jn;if(qe.side===Ri&&Qn.layers.test(Mt.layers)){let Xn=qe.side;qe.side=qi,qe.needsUpdate=!0,Ll(Qn,Pt,Mt,Pi,qe,Gi),qe.side=Xn,qe.needsUpdate=!0,Ze=!0}}Ze===!0&&(mn.updateMultisampleRenderTarget(Pe),mn.updateRenderTargetMipmap(Pe))}q.setRenderTarget(Ce,Be,en),q.setClearColor(Nt,ue),Pn!==void 0&&(Mt.viewport=Pn),q.toneMapping=dn}function Mo(I,ht,Pt){let Mt=ht.isScene===!0?ht.overrideMaterial:null;for(let At=0,Pe=I.length;At<Pe;At++){let Xe=I[At],{object:Ce,geometry:Be,group:en}=Xe,dn=Xe.material;dn.allowOverride===!0&&Mt!==null&&(dn=Mt),Ce.layers.test(Pt.layers)&&Ll(Ce,ht,Pt,Be,dn,en)}}function Ll(I,ht,Pt,Mt,At,Pe){xt!==null&&At.isNodeMaterial&&xt.setObject(I,At),I.onBeforeRender(q,ht,Pt,Mt,At,Pe),I.modelViewMatrix.multiplyMatrices(Pt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),At.onBeforeRender(q,ht,Pt,Mt,I,Pe),At.transparent===!0&&At.side===Ri&&At.forceSinglePass===!1?(At.side=qi,At.needsUpdate=!0,q.renderBufferDirect(Pt,ht,Mt,At,I,Pe),At.side=Wr,At.needsUpdate=!0,q.renderBufferDirect(Pt,ht,Mt,At,I,Pe),At.side=Ri):q.renderBufferDirect(Pt,ht,Mt,At,I,Pe),I.onAfterRender(q,ht,Pt,Mt,At,Pe)}function bo(I){let ht=0;for(let Pt of I)Pt.texture!==null&&ht++;return ht}function Ar(I,ht,Pt){ht.isScene!==!0&&(ht=yn);let Mt=nn.get(I),At=F.state.lights,Pe=F.state.shadowsArray,Xe=At.state.version,Ce=qt.getParameters(I,At.state,Pe,ht,Pt,F.state.lightProbeGridArray),Be=qt.getProgramCacheKey(Ce),en=Mt.programs;Mt.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?ht.environment:null,Mt.fog=ht.fog;let dn=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Mt.envMap=W.get(I.envMap||Mt.environment,dn),Mt.envMapRotation=Mt.environment!==null&&I.envMap===null?ht.environmentRotation:I.envMapRotation,en===void 0&&(I.addEventListener("dispose",Ke),en=new Map,Mt.programs=en,Mt.programVariants=new Map);let Pn=en.get(Be);if(Pn!==void 0){if(Mt.currentProgram===Pn&&Mt.lightsStateVersion===Xe)return Nl(I,Ce),Pn}else Ce.uniforms=qt.getUniforms(I),xt!==null&&I.isNodeMaterial&&xt.build(I,Pt,Ce),I.onBeforeCompile(Ce,q),Pn=qt.acquireProgram(Ce,Be),en.set(Be,Pn),Mt.uniforms=Ce.uniforms;let Ze=Mt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ze.clippingPlanes=Wt.uniform),Nl(I,Ce),Mt.needsLights=Aa(I),Mt.lightsStateVersion=Xe,Mt.needsLights&&(Ze.ambientLightColor.value=At.state.ambient,Ze.sunLights.value=At.state.sun,Ze.sunLightShadows.value=At.state.sunShadow,Ze.directionalLights.value=At.state.directional,Ze.directionalLightShadows.value=At.state.directionalShadow,Ze.spotLights.value=At.state.spot,Ze.spotLightShadows.value=At.state.spotShadow,Ze.rectAreaLights.value=At.state.rectArea,Ze.ltc_1.value=At.state.rectAreaLTC1,Ze.ltc_2.value=At.state.rectAreaLTC2,Ze.pointLights.value=At.state.point,Ze.pointLightShadows.value=At.state.pointShadow,Ze.hemisphereLights.value=At.state.hemi,Ze.sunShadowMatrix.value=At.state.sunShadowMatrix,Ze.sunShadowCascade.value=At.state.sunShadowCascade,Ze.directionalShadowMatrix.value=At.state.directionalShadowMatrix,Ze.spotLightMatrix.value=At.state.spotLightMatrix,Ze.spotLightMap.value=At.state.spotLightMap,Ze.pointShadowMatrix.value=At.state.pointShadowMatrix),Mt.numLightProbeGrids=bo(F.state.lightProbeGridArray),Mt.currentProgram=Pn,Mt.uniformsList=null,Pn}function Dl(I,ht,Pt,Mt,At){let Pe=nn.get(I),Xe=Pe.currentProgram.id+","+Mt+","+At,Ce=Pe.programVariants.get(Xe);return Ce===void 0?(Ce=Ar(I,ht,Pt),Pe.programVariants.set(Xe,Ce)):(Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=Mt,Pe.toneMapping=At),Ce}function lr(I){if(I.uniformsList===null){let ht=I.currentProgram.getUniforms();I.uniformsList=go.seqWithValue(ht.seq,I.uniforms)}return I.uniformsList}function Nl(I,ht){let Pt=nn.get(I);Pt.outputColorSpace=ht.outputColorSpace,Pt.batching=ht.batching,Pt.batchingColor=ht.batchingColor,Pt.instancing=ht.instancing,Pt.instancingColor=ht.instancingColor,Pt.instancingMorph=ht.instancingMorph,Pt.skinning=ht.skinning,Pt.morphTargets=ht.morphTargets,Pt.morphNormals=ht.morphNormals,Pt.morphColors=ht.morphColors,Pt.morphTargetsCount=ht.morphTargetsCount,Pt.numClippingPlanes=ht.numClippingPlanes,Pt.numIntersection=ht.numClipIntersection,Pt.vertexAlphas=ht.vertexAlphas,Pt.vertexTangents=ht.vertexTangents,Pt.toneMapping=ht.toneMapping}function Ul(I,ht,Pt,Mt,At){ht.isScene!==!0&&(ht=yn),mn.resetTextureUnits();let Pe=ht.fog,Xe=Mt.isMeshStandardMaterial||Mt.isMeshLambertMaterial||Mt.isMeshPhongMaterial?ht.environment:null,Ce=Zt===null?q.outputColorSpace:Zt.isXRRenderTarget===!0?Zt.texture.colorSpace:Hn.workingColorSpace,Be=Mt.isMeshStandardMaterial||Mt.isMeshLambertMaterial&&!Mt.envMap||Mt.isMeshPhongMaterial&&!Mt.envMap,en=W.get(Mt.envMap||Xe,Be),dn=Mt.vertexColors===!0&&!!Pt.attributes.color&&Pt.attributes.color.itemSize===4,Pn=!!Pt.attributes.tangent&&(!!Mt.normalMap||Mt.anisotropy>0),Ze=!!Pt.morphAttributes.position,Ln=!!Pt.morphAttributes.normal,gi=!!Pt.morphAttributes.color,Jn=sr;Mt.toneMapped&&(Zt===null||Zt.isXRRenderTarget===!0)&&(Jn=q.toneMapping);let Qn=Pt.morphAttributes.position||Pt.morphAttributes.normal||Pt.morphAttributes.color,Pi=Qn!==void 0?Qn.length:0,qe=nn.get(Mt),Gi=F.state.lights;if(le===!0&&(ke===!0||I!==Jt)){let qn=I===Jt&&Mt.id===Lt;Wt.setState(Mt,I,qn)}let Xn=!1,cr=!1;Mt.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Gi.state.version||At.isBatchedMesh&&qe.batching===!1||!At.isBatchedMesh&&qe.batching===!0||At.isBatchedMesh&&qe.batchingColor===!0&&At._colorsTexture===null||At.isBatchedMesh&&qe.batchingColor===!1&&At._colorsTexture!==null||At.isInstancedMesh&&qe.instancing===!1||!At.isInstancedMesh&&qe.instancing===!0||At.isSkinnedMesh&&qe.skinning===!1||!At.isSkinnedMesh&&qe.skinning===!0||At.isInstancedMesh&&qe.instancingColor===!0&&At.instanceColor===null||At.isInstancedMesh&&qe.instancingColor===!1&&At.instanceColor!==null||At.isInstancedMesh&&qe.instancingMorph===!0&&At.morphTexture===null||At.isInstancedMesh&&qe.instancingMorph===!1&&At.morphTexture!==null||qe.envMap!==en||Mt.fog===!0&&qe.fog!==Pe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Wt.numPlanes||qe.numIntersection!==Wt.numIntersection)||qe.vertexAlphas!==dn||qe.vertexTangents!==Pn||qe.morphTargets!==Ze||qe.morphNormals!==Ln||qe.morphColors!==gi||qe.morphTargetsCount!==Pi||qe.numLightProbeGrids!==bo(F.state.lightProbeGridArray)?Xn=!0:(qe.outputColorSpace!==Ce||qe.toneMapping!==Jn)&&(cr=!0):(Xn=!0,qe.__version=Mt.version);let Fi=qe.currentProgram;(Xn===!0||cr===!0)&&(Fi=cr===!0?Dl(Mt,ht,At,Ce,Jn):Ar(Mt,ht,At),xt&&Mt.isNodeMaterial&&xt.onUpdateProgram(Mt,Fi,qe));let Ea=!1,Xs=!1,hr=!1,zn=Fi.getUniforms(),Si=qe.uniforms;if(Se.useProgram(Fi.program)&&(Ea=!0,Xs=!0,hr=!0),Mt.id!==Lt&&(Lt=Mt.id,Xs=!0),Ea||Jt!==I){Se.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),zn.setValue(ft,"projectionMatrix",I.projectionMatrix),zn.setValue(ft,"viewMatrix",I.matrixWorldInverse);let Mi=zn.map.cameraPosition;Mi!==void 0&&Mi.setValue(ft,pn.setFromMatrixPosition(I.matrixWorld)),Zn.logarithmicDepthBuffer&&zn.setValue(ft,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Mt.isMeshPhongMaterial||Mt.isMeshToonMaterial||Mt.isMeshLambertMaterial||Mt.isMeshBasicMaterial||Mt.isMeshStandardMaterial||Mt.isShaderMaterial)&&zn.setValue(ft,"isOrthographic",I.isOrthographicCamera===!0),Jt!==I&&(Jt=I,Xs=!0,hr=!0)}if(qe.needsLights&&(Gi.state.sunShadowMap.length>0&&zn.setValue(ft,"sunShadowMap",Gi.state.sunShadowMap,mn),Gi.state.directionalShadowMap.length>0&&zn.setValue(ft,"directionalShadowMap",Gi.state.directionalShadowMap,mn),Gi.state.spotShadowMap.length>0&&zn.setValue(ft,"spotShadowMap",Gi.state.spotShadowMap,mn),Gi.state.pointShadowMap.length>0&&zn.setValue(ft,"pointShadowMap",Gi.state.pointShadowMap,mn)),At.isSkinnedMesh){zn.setOptional(ft,At,"bindMatrix"),zn.setOptional(ft,At,"bindMatrixInverse");let qn=At.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),zn.setValue(ft,"boneTexture",qn.boneTexture,mn))}At.isBatchedMesh&&(zn.setOptional(ft,At,"batchingTexture"),zn.setValue(ft,"batchingTexture",At._matricesTexture,mn),zn.setOptional(ft,At,"batchingIdTexture"),zn.setValue(ft,"batchingIdTexture",At._indirectTexture,mn),zn.setOptional(ft,At,"batchingColorTexture"),At._colorsTexture!==null&&zn.setValue(ft,"batchingColorTexture",At._colorsTexture,mn));let us=Pt.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&J.update(At,Pt,Fi),(Xs||qe.receiveShadow!==At.receiveShadow)&&(qe.receiveShadow=At.receiveShadow,zn.setValue(ft,"receiveShadow",At.receiveShadow)),(Mt.isMeshStandardMaterial||Mt.isMeshLambertMaterial||Mt.isMeshPhongMaterial)&&Mt.envMap===null&&ht.environment!==null&&(Si.envMapIntensity.value=ht.environmentIntensity),Si.dfgLUT!==void 0&&(Si.dfgLUT.value=tv()),Xs){if(zn.setValue(ft,"toneMappingExposure",q.toneMappingExposure),qe.needsLights&&Fl(Si,hr),Pe&&Mt.fog===!0&&Re.refreshFogUniforms(Si,Pe),Re.refreshMaterialUniforms(Si,Mt,de,He,F.state.transmissionRenderTarget[I.id]),qe.needsLights&&qe.numLightProbeGrids>0){let qn=C,Mi=0;for(let ds of F.state.lightProbeGridArray)ds.texture!==null&&(qn.textures[Mi]=ds.texture,qn.min[Mi]=ds.boundingBox.min,qn.max[Mi]=ds.boundingBox.max,qn.resolution[Mi]=ds.resolution,qn.intensity[Mi]=ds.intensity,Mi++);for(let ds in qn)qn[ds].length=Mi;Si.probesSH.value=qn.textures,Si.probesMin.value=qn.min,Si.probesMax.value=qn.max,Si.probesResolution.value=qn.resolution,Si.probesIntensity.value=qn.intensity}go.upload(ft,lr(qe),Si,mn)}if(Mt.isShaderMaterial&&Mt.uniformsNeedUpdate===!0&&(go.upload(ft,lr(qe),Si,mn),Mt.uniformsNeedUpdate=!1),Mt.isSpriteMaterial&&zn.setValue(ft,"center",At.center),zn.setValue(ft,"modelViewMatrix",At.modelViewMatrix),zn.setValue(ft,"normalMatrix",At.normalMatrix),zn.setValue(ft,"modelMatrix",At.matrixWorld),Mt.uniformsGroups!==void 0){let qn=Mt.uniformsGroups;for(let Mi=0,ds=qn.length;Mi<ds;Mi++){let qs=qn[Mi];Le.update(qs,Fi),Le.bind(qs,Fi)}}return Fi}function Fl(I,ht){I.ambientLightColor.needsUpdate=ht,I.sunLights.needsUpdate=ht,I.sunLightShadows.needsUpdate=ht,I.directionalLights.needsUpdate=ht,I.directionalLightShadows.needsUpdate=ht,I.pointLights.needsUpdate=ht,I.pointLightShadows.needsUpdate=ht,I.spotLights.needsUpdate=ht,I.spotLightShadows.needsUpdate=ht,I.rectAreaLights.needsUpdate=ht,I.hemisphereLights.needsUpdate=ht}function Aa(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return Gt},this.getActiveMipmapLevel=function(){return Tt},this.getRenderTarget=function(){return Zt},this.setRenderTargetTextures=function(I,ht,Pt){let Mt=nn.get(I);Mt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Mt.__autoAllocateDepthBuffer===!1&&(Mt.__useRenderToTexture=!1),nn.get(I.texture).__webglTexture=ht,nn.get(I.depthTexture).__webglTexture=Mt.__autoAllocateDepthBuffer?void 0:Pt,Mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,ht){let Pt=nn.get(I);Pt.__webglFramebuffer=ht,Pt.__useDefaultFramebuffer=ht===void 0},this.setRenderTarget=function(I,ht=0,Pt=0){Zt=I,Gt=ht,Tt=Pt;let Mt=null,At=!1,Pe=!1;if(I){let Ce=nn.get(I);if(Ce.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(ft.FRAMEBUFFER,Ce.__webglFramebuffer),ce.copy(I.viewport),It.copy(I.scissor),un=I.scissorTest,Se.viewport(ce),Se.scissor(It),Se.setScissorTest(un),Lt=-1;return}else if(Ce.__webglFramebuffer===void 0)mn.setupRenderTarget(I);else if(Ce.__hasExternalTextures)mn.rebindTextures(I,nn.get(I.texture).__webglTexture,nn.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let dn=I.depthTexture;if(Ce.__boundDepthTexture!==dn){if(dn!==null&&nn.has(dn)&&(I.width!==dn.image.width||I.height!==dn.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mn.setupDepthRenderbuffer(I)}}let Be=I.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Pe=!0);let en=nn.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(en[ht])?Mt=en[ht][Pt]:Mt=en[ht],At=!0):I.samples>0&&mn.useMultisampledRTT(I)===!1?Mt=nn.get(I).__webglMultisampledFramebuffer:Array.isArray(en)?Mt=en[Pt]:Mt=en,ce.copy(I.viewport),It.copy(I.scissor),un=I.scissorTest}else ce.copy(sn).multiplyScalar(de).round(),It.copy(An).multiplyScalar(de).round(),un=rn;if(Pt!==0&&(Mt=ot),Se.bindFramebuffer(ft.FRAMEBUFFER,Mt)&&Se.drawBuffers(I,Mt),Se.viewport(ce),Se.scissor(It),Se.setScissorTest(un),At){let Ce=nn.get(I.texture);ft.framebufferTexture2D(ft.FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ft.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ce.__webglTexture,Pt)}else if(Pe){let Ce=ht;for(let Be=0;Be<I.textures.length;Be++){let en=nn.get(I.textures[Be]);ft.framebufferTextureLayer(ft.FRAMEBUFFER,ft.COLOR_ATTACHMENT0+Be,en.__webglTexture,Pt,Ce)}}else if(I!==null&&Pt!==0){let Ce=nn.get(I.texture);ft.framebufferTexture2D(ft.FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ft.TEXTURE_2D,Ce.__webglTexture,Pt)}Lt=-1};function Ol(I){let ht=nn.get(I);return(ht.__readFormat!==I.format||ht.__readType!==I.type)&&(ht.__readFormat=I.format,ht.__readType=I.type,ht.__formatReadable=Zn.textureFormatReadable(I.format),ht.__typeReadable=Zn.textureTypeReadable(I.type)),ht}this.readRenderTargetPixels=function(I,ht,Pt,Mt,At,Pe,Xe,Ce=0){if(!(I&&I.isWebGLRenderTarget)){fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=nn.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe]),Array.isArray(Be)&&(Be=Be[0]),Be){let en=Se.getBoundFramebuffer(ft.READ_FRAMEBUFFER);Se.bindFramebuffer(ft.READ_FRAMEBUFFER,Be);try{let dn=I.textures[Ce],Pn=dn.format,Ze=dn.type;I.textures.length>1&&ft.readBuffer(ft.COLOR_ATTACHMENT0+Ce);let Ln=Ol(dn);if(Ln.__formatReadable===!1){fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ln.__typeReadable===!1){fn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ht>=0&&ht<=I.width-Mt&&Pt>=0&&Pt<=I.height-At&&ft.readPixels(ht,Pt,Mt,At,pe.convert(Pn),pe.convert(Ze),Pe)}finally{Se.bindFramebuffer(ft.READ_FRAMEBUFFER,en)}}},this.readRenderTargetPixelsAsync=async function(I,ht,Pt,Mt,At,Pe,Xe,Ce=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=nn.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe]),Array.isArray(Be)&&(Be=Be[0]),Be)if(ht>=0&&ht<=I.width-Mt&&Pt>=0&&Pt<=I.height-At){let en=Se.getBoundFramebuffer(ft.READ_FRAMEBUFFER);Se.bindFramebuffer(ft.READ_FRAMEBUFFER,Be);let dn=I.textures[Ce],Pn=dn.format,Ze=dn.type;I.textures.length>1&&ft.readBuffer(ft.COLOR_ATTACHMENT0+Ce);let Ln=Ol(dn);if(Ln.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ln.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gi=ft.createBuffer();ft.bindBuffer(ft.PIXEL_PACK_BUFFER,gi),ft.bufferData(ft.PIXEL_PACK_BUFFER,Pe.byteLength,ft.STREAM_READ),ft.readPixels(ht,Pt,Mt,At,pe.convert(Pn),pe.convert(Ze),0),ft.bindBuffer(ft.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(ft.READ_FRAMEBUFFER,en);let Jn=ft.fenceSync(ft.SYNC_GPU_COMMANDS_COMPLETE,0);return ft.flush(),await Gp(ft,Jn,4),ft.bindBuffer(ft.PIXEL_PACK_BUFFER,gi),ft.getBufferSubData(ft.PIXEL_PACK_BUFFER,0,Pe),ft.bindBuffer(ft.PIXEL_PACK_BUFFER,null),ft.deleteBuffer(gi),ft.deleteSync(Jn),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,ht=null,Pt=0){let Mt=Math.pow(2,-Pt),At=Math.floor(I.image.width*Mt),Pe=Math.floor(I.image.height*Mt),Xe=ht!==null?ht.x:0,Ce=ht!==null?ht.y:0;mn.setTexture2D(I,0),Se.activeTexture(ft.TEXTURE0),ft.copyTexSubImage2D(ft.TEXTURE_2D,Pt,0,0,Xe,Ce,At,Pe),Se.unbindTexture()},this.copyTextureToTexture=function(I,ht,Pt=null,Mt=null,At=0,Pe=0){let Xe,Ce,Be,en,dn,Pn,Ze,Ln,gi,Jn=I.isCompressedTexture?I.mipmaps[Pe]:I.image;if(Pt!==null)Xe=Pt.max.x-Pt.min.x,Ce=Pt.max.y-Pt.min.y,Be=Pt.isBox3?Pt.max.z-Pt.min.z:1,en=Pt.min.x,dn=Pt.min.y,Pn=Pt.isBox3?Pt.min.z:0;else{let zn=Math.pow(2,-At);Xe=Math.floor(I.width*zn),Ce=Math.floor(I.height*zn),I.isDataArrayTexture?Be=Jn.depth:I.isData3DTexture?Be=Math.floor(Jn.depth*zn):Be=1,en=0,dn=0,Pn=0}Mt!==null?(Ze=Mt.x,Ln=Mt.y,gi=Mt.z):(Ze=0,Ln=0,gi=0);let Qn=pe.convert(ht.format),Pi=pe.convert(ht.type),qe;ht.isData3DTexture?(mn.setTexture3D(ht,0),qe=ft.TEXTURE_3D):ht.isDataArrayTexture||ht.isCompressedArrayTexture?(mn.setTexture2DArray(ht,0),qe=ft.TEXTURE_2D_ARRAY):(mn.setTexture2D(ht,0),qe=ft.TEXTURE_2D),Se.activeTexture(ft.TEXTURE0),Se.pixelStorei(ft.UNPACK_FLIP_Y_WEBGL,ht.flipY),Se.pixelStorei(ft.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ht.premultiplyAlpha),Se.pixelStorei(ft.UNPACK_ALIGNMENT,ht.unpackAlignment);let Gi=Se.getParameter(ft.UNPACK_ROW_LENGTH),Xn=Se.getParameter(ft.UNPACK_IMAGE_HEIGHT),cr=Se.getParameter(ft.UNPACK_SKIP_PIXELS),Fi=Se.getParameter(ft.UNPACK_SKIP_ROWS),Ea=Se.getParameter(ft.UNPACK_SKIP_IMAGES);Se.pixelStorei(ft.UNPACK_ROW_LENGTH,Jn.width),Se.pixelStorei(ft.UNPACK_IMAGE_HEIGHT,Jn.height),Se.pixelStorei(ft.UNPACK_SKIP_PIXELS,en),Se.pixelStorei(ft.UNPACK_SKIP_ROWS,dn),Se.pixelStorei(ft.UNPACK_SKIP_IMAGES,Pn);let Xs=I.isDataArrayTexture||I.isData3DTexture,hr=ht.isDataArrayTexture||ht.isData3DTexture;if(I.isDepthTexture){let zn=nn.get(I),Si=nn.get(ht),us=nn.get(zn.__renderTarget),qn=nn.get(Si.__renderTarget);Se.bindFramebuffer(ft.READ_FRAMEBUFFER,us.__webglFramebuffer),Se.bindFramebuffer(ft.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Mi=0;Mi<Be;Mi++)Xs&&(ft.framebufferTextureLayer(ft.READ_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,nn.get(I).__webglTexture,At,Pn+Mi),ft.framebufferTextureLayer(ft.DRAW_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,nn.get(ht).__webglTexture,Pe,gi+Mi)),ft.blitFramebuffer(en,dn,en+Xe,dn+Ce,Ze,Ln,Ze+Xe,Ln+Ce,ft.DEPTH_BUFFER_BIT,ft.NEAREST);Se.bindFramebuffer(ft.READ_FRAMEBUFFER,null),Se.bindFramebuffer(ft.DRAW_FRAMEBUFFER,null)}else if(At!==0||I.isRenderTargetTexture||nn.has(I)){let zn=nn.get(I),Si=nn.get(ht);Se.bindFramebuffer(ft.READ_FRAMEBUFFER,vt),Se.bindFramebuffer(ft.DRAW_FRAMEBUFFER,Rt);for(let us=0;us<Be;us++)Xs?ft.framebufferTextureLayer(ft.READ_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,zn.__webglTexture,At,Pn+us):ft.framebufferTexture2D(ft.READ_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ft.TEXTURE_2D,zn.__webglTexture,At),hr?ft.framebufferTextureLayer(ft.DRAW_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,Si.__webglTexture,Pe,gi+us):ft.framebufferTexture2D(ft.DRAW_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ft.TEXTURE_2D,Si.__webglTexture,Pe),At!==0?ft.blitFramebuffer(en,dn,en+Xe,dn+Ce,Ze,Ln,Ze+Xe,Ln+Ce,ft.COLOR_BUFFER_BIT,ft.NEAREST):hr?ft.copyTexSubImage3D(qe,Pe,Ze,Ln,gi+us,en,dn,Xe,Ce):ft.copyTexSubImage2D(qe,Pe,Ze,Ln,en,dn,Xe,Ce);Se.bindFramebuffer(ft.READ_FRAMEBUFFER,null),Se.bindFramebuffer(ft.DRAW_FRAMEBUFFER,null)}else hr?I.isDataTexture||I.isData3DTexture?ft.texSubImage3D(qe,Pe,Ze,Ln,gi,Xe,Ce,Be,Qn,Pi,Jn.data):ht.isCompressedArrayTexture?ft.compressedTexSubImage3D(qe,Pe,Ze,Ln,gi,Jn.width,Jn.height,Be,Qn,Jn.data):ft.texSubImage3D(qe,Pe,Ze,Ln,gi,Xe,Ce,Be,Qn,Pi,Jn):I.isDataTexture?ft.texSubImage2D(ft.TEXTURE_2D,Pe,Ze,Ln,Xe,Ce,Qn,Pi,Jn.data):I.isCompressedTexture?ft.compressedTexSubImage2D(ft.TEXTURE_2D,Pe,Ze,Ln,Jn.width,Jn.height,Qn,Jn.data):ft.texSubImage2D(ft.TEXTURE_2D,Pe,Ze,Ln,Xe,Ce,Qn,Pi,Jn);Se.pixelStorei(ft.UNPACK_ROW_LENGTH,Gi),Se.pixelStorei(ft.UNPACK_IMAGE_HEIGHT,Xn),Se.pixelStorei(ft.UNPACK_SKIP_PIXELS,cr),Se.pixelStorei(ft.UNPACK_SKIP_ROWS,Fi),Se.pixelStorei(ft.UNPACK_SKIP_IMAGES,Ea),Pe===0&&ht.generateMipmaps===!0&&ht.mipmapsAutoUpdate===!0&&ft.generateMipmap(qe),Se.unbindTexture()},this.initRenderTarget=function(I){nn.get(I).__webglFramebuffer===void 0&&mn.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?mn.setTextureCube(I,0):I.isData3DTexture?mn.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?mn.setTexture2DArray(I,0):mn.setTexture2D(I,0),Se.unbindTexture()},this.resetState=function(){Gt=0,Tt=0,Zt=null,Se.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Hn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Hn._getUnpackColorSpace()}};var Oe=(i,t,e)=>new dt(i,t,e),cs=i=>()=>(i=i*16807%2147483647)/2147483647,Ui=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-2;s<i.length;r=s,s+=2)i[s+1]>e!=i[r+1]>e&&t<(i[r]-i[s])*(e-i[s+1])/(i[r+1]-i[s+1])+i[s]&&(n=!n);return n},nv=i=>{let t=0;for(let e=0;e<i.length;e+=2){let n=(e+2)%i.length;t+=i[e]*i[n+1]-i[n]*i[e+1]}return t/2},ii=(i,t,e)=>Math.max(t,Math.min(e,i));function bi(i,t,e,n=1,s=1){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new Xi(r);return a.wrapS=a.wrapT=ha,a.repeat.set(n,s),a.colorSpace=oi,a.anisotropy=8,a}var vo=(i,t,e,n,s,r)=>{for(let a=0;a<n;a++){let l=r()>.5?255:0;i.fillStyle=`rgba(${l},${l},${l},${s*r()})`;let h=1+r()*3;i.fillRect(r()*t,r()*e,h,h)}};function*iv(){let i=cs(77),t={};return t.concrete=bi(512,512,(e,n,s)=>{e.fillStyle="#fbfaf7",e.fillRect(0,0,n,s);for(let r=0;r<4;r++)e.fillStyle=`rgba(80,84,82,${i()*.07})`,e.fillRect(r%2*256,(r>>1)*256,256,256);for(let r=0;r<46;r++){let a=i()*n,l=i()*s,h=40+i()*110,f=i()>.45?"78,82,80":"255,252,244";for(let u of[-n,0,n])for(let g of[-s,0,s]){if(a+u+h<0||a+u-h>n||l+g+h<0||l+g-h>s)continue;let m=e.createRadialGradient(a+u,l+g,0,a+u,l+g,h);m.addColorStop(0,`rgba(${f},.085)`),m.addColorStop(1,`rgba(${f},0)`),e.fillStyle=m,e.fillRect(a+u-h,l+g-h,h*2,h*2)}}for(let r=0;r<40;r++){let a=i()*n,l=60+i()*260,h=i()<.6?0:256,f=e.createLinearGradient(0,h,0,h+l);f.addColorStop(0,`rgba(60,62,56,${.05+i()*.1})`),f.addColorStop(1,"rgba(60,62,56,0)"),e.fillStyle=f,e.fillRect(a,h,2+i()*9,l)}vo(e,n,s,3600,.09,i);for(let r=0;r<90;r++)e.fillStyle=`rgba(40,42,40,${.1+i()*.18})`,e.beginPath(),e.arc(i()*n,i()*s,.6+i()*1.5,0,7),e.fill();e.strokeStyle="#00000030",e.lineWidth=2;for(let r of[0,256])e.beginPath(),e.moveTo(r+1,0),e.lineTo(r+1,s),e.moveTo(0,r+1),e.lineTo(n,r+1),e.stroke();e.strokeStyle="#ffffff50",e.lineWidth=1;for(let r of[3,259])e.beginPath(),e.moveTo(r,0),e.lineTo(r,s),e.moveTo(0,r),e.lineTo(n,r),e.stroke();for(let r of[64,192,320,448])for(let a of[64,192,320,448])e.fillStyle="#0000004a",e.beginPath(),e.arc(r,a,3.6,0,7),e.fill(),e.strokeStyle="#ffffff45",e.beginPath(),e.arc(r,a+.8,4.2,.3,2.8),e.stroke()},1/4.8,1/4.8),yield,t.paver=bi(256,256,(e,n,s)=>{for(let r=0;r<8;r++)for(let a=0;a<4;a++){let l=232+i()*23|0;e.fillStyle=`rgb(${l},${l-3},${l-8})`,e.fillRect(a*64+r%2*32,r*32,64,32),e.fillRect(a*64+r%2*32-256,r*32,64,32),e.strokeStyle="#00000022",e.strokeRect(a*64+r%2*32,r*32,64,32)}vo(e,n,s,700,.06,i)},1/2.4,1/2.4),yield,t.road=bi(512,512,(e,n,s)=>{e.fillStyle="#e6e6e6",e.fillRect(0,0,n,s);for(let r=0;r<26e3;r++){let a=i()>.5?255:0;e.fillStyle=`rgba(${a},${a},${a},${.1*i()})`,e.fillRect(i()*n,i()*s,2,2)}for(let r=0;r<14;r++){let a=i()*n,l=i()*s,h=40+i()*80,f=e.createRadialGradient(a,l,0,a,l,h);f.addColorStop(0,"rgba(40,42,44,.07)"),f.addColorStop(1,"rgba(40,42,44,0)"),e.fillStyle=f,e.fillRect(0,0,n,s)}},1/4,1/4),yield,t.grass=bi(512,512,(e,n,s)=>{e.fillStyle="#dfe6d2",e.fillRect(0,0,n,s);for(let r=0;r<15e3;r++){e.strokeStyle=`rgba(${i()>.5?"255,255,200":"20,50,10"},${i()*.22})`;let a=i()*n,l=i()*s;e.beginPath(),e.moveTo(a,l),e.lineTo(a+i()*5-2.5,l-6),e.stroke()}},1/4,1/4),yield,t.tile=bi(128,128,(e,n,s)=>{for(let r=0;r<4;r++)for(let a=0;a<8;a++){let l=205+i()*50|0,h=e.createLinearGradient(a*16,0,a*16+16,0);h.addColorStop(0,`rgb(${l-70},${l-70},${l-70})`),h.addColorStop(.45,`rgb(${l},${l},${l})`),h.addColorStop(1,`rgb(${l-45},${l-45},${l-45})`),e.fillStyle=h,e.fillRect(a*16,r*32,16,32),e.fillStyle="#0000003a",e.fillRect(a*16,r*32+28,16,4)}},1/2.4,1/1.6),yield,t.thatch=bi(128,128,(e,n,s)=>{e.fillStyle="#c9b48c",e.fillRect(0,0,n,s);for(let r=0;r<1600;r++){e.strokeStyle=`rgba(${i()>.5?"255,240,200":"70,50,25"},${i()*.4})`;let a=i()*n,l=i()*s;e.beginPath(),e.moveTo(a,l),e.lineTo(a+i()*4-2,l+14),e.stroke()}},4,1),yield,t.tower=bi(256,256,(e,n,s)=>{e.fillStyle="#eceeed",e.fillRect(0,0,n,s);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let l=e.createLinearGradient(0,r*64,0,r*64+44);l.addColorStop(0,"#50687a"),l.addColorStop(1,i()>.7?"#8fa5b1":"#6d8798"),e.fillStyle=l,e.fillRect(a*64+8,r*64+12,48,40),e.fillStyle="#dfe2e1",e.fillRect(a*64+31,r*64+12,2,40),e.fillStyle="#c2c6c5",e.fillRect(a*64,r*64+56,64,5)}},1/12,1/12.4),yield,t.raw=bi(512,512,(e,n,s)=>{e.fillStyle="#f4f3f0",e.fillRect(0,0,n,s);for(let r=0;r<60;r++){let a=i()*n,l=i()*s,h=25+i()*90,f=e.createRadialGradient(a,l,0,a,l,h);f.addColorStop(0,`rgba(${i()>.6?"255,255,255":"80,84,80"},${.04+i()*.08})`),f.addColorStop(1,"rgba(90,95,92,0)"),e.fillStyle=f,e.fillRect(a-h,l-h,h*2,h*2)}vo(e,n,s,2600,.07,i),e.strokeStyle="#0000002e",e.lineWidth=2,e.strokeRect(0,0,n,s)},1/4,1/4),yield,t.brick=bi(512,512,(e,n,s)=>{e.fillStyle="#8d8078",e.fillRect(0,0,n,s);let r=32,a=()=>{let l=i();return`rgb(${176+l*60|0},${120+l*42|0},${98+l*34|0})`};for(let l=-4;l<20;l++)for(let h=-4;h<20;h++){let f=((h+l)%4+4)%4;f===0?(e.fillStyle=a(),e.fillRect(h*r+1.5,l*r+1.5,r*2-3,r-3)):f===2&&(e.fillStyle=a(),e.fillRect(h*r+1.5,l*r+1.5,r-3,r*2-3))}vo(e,n,s,2600,.12,i)},1/1.8,1/1.8),yield,t.stone=bi(512,512,(e,n,s)=>{e.fillStyle="#77746a",e.fillRect(0,0,n,s);let r=[];for(let a=0;a<8;a++)for(let l=0;l<8;l++)r.push([(a+.5+(i()-.5)*.75)*64,(l+.5+(i()-.5)*.75)*64]);r.forEach(([a,l])=>{let h=185+i()*60|0,f=`rgb(${h},${h-6},${h-18})`,u=Array.from({length:8},(g,m)=>[Math.cos(m*.785)*(27+i()*7),Math.sin(m*.785)*(27+i()*7)]);for(let g of[-n,0,n])for(let m of[-s,0,s])e.fillStyle=f,e.beginPath(),u.forEach((v,y)=>y?e.lineTo(a+g+v[0],l+m+v[1]):e.moveTo(a+g+v[0],l+m+v[1])),e.fill()}),vo(e,n,s,2600,.12,i)},1/3.2,1/3.2),yield,t.cover=bi(512,512,(e,n,s)=>{e.fillStyle="#5d6b45",e.fillRect(0,0,n,s);for(let r=0;r<5200;r++){let a=i()*n,l=i()*s,h=i();e.fillStyle=`rgba(${70+h*110|0},${100+h*110|0},${45+h*60|0},.85)`,e.beginPath(),e.ellipse(a,l,2+i()*5,1+i()*2.5,i()*3.14,0,7),e.fill()}},1/3,1/3),yield,t.wood=bi(512,512,(e,n,s)=>{for(let r=0;r<8;r++){let a=i()*n;for(let l=0;l<2;l++){let h=190+i()*55|0;e.fillStyle=`rgb(${h},${h-22},${h-50})`,e.fillRect(a+l*256-n,r*64,256,64),e.fillRect(a+l*256,r*64,256,64),e.fillStyle="#0004",e.fillRect(a+l*256-n,r*64,2,64),e.fillRect(a+l*256,r*64,2,64)}for(let l=0;l<26;l++){e.strokeStyle=`rgba(80,45,20,${i()*.16})`;let h=r*64+i()*64;e.beginPath(),e.moveTo(0,h),e.bezierCurveTo(n*.3,h+i()*6-3,n*.6,h+i()*6-3,n,h),e.stroke()}e.fillStyle="#0005",e.fillRect(0,r*64,n,1.5)}},1/1.8,1/1.8),yield,t.ftile=bi(256,256,(e,n,s)=>{for(let r=0;r<2;r++)for(let a=0;a<2;a++){let l=238+i()*14|0;e.fillStyle=`rgb(${l},${l},${l-3})`,e.fillRect(a*128,r*128,128,128)}vo(e,n,s,500,.04,i),e.strokeStyle="#0000002c",e.lineWidth=2;for(let r of[0,128,256])e.beginPath(),e.moveTo(r,0),e.lineTo(r,s),e.moveTo(0,r),e.lineTo(n,r),e.stroke()},1/1.2,1/1.2),yield,t.net=bi(64,64,(e,n,s)=>{e.clearRect(0,0,n,s),e.strokeStyle="#22272a",e.lineWidth=5;for(let r of[-64,-32,0,32,64,96])e.beginPath(),e.moveTo(r,0),e.lineTo(r+64,64),e.moveTo(r+64,0),e.lineTo(r,64),e.stroke()},6,6),yield,t.vine=(()=>{let e=bi(512,512,(n,s,r)=>{for(let a=0;a<34;a++){let l=i()*s,h=r*(.35+i()*.65),f=l;n.strokeStyle="#6d6a3a",n.lineWidth=1.5,n.beginPath(),n.moveTo(f,0),n.lineTo(f+i()*10-5,h),n.stroke();for(let u=0;u<h;u+=6){let g=i(),m=1-u/h*.35;n.fillStyle=`rgb(${95+g*95|0},${135+g*95|0},${45+g*50|0})`;for(let v of[-1,1]){let y=f+v*(4+i()*5)*m;for(let L of[-s,0,s])n.beginPath(),n.ellipse(y+L,u+i()*5,5.5*m,3.2*m,v*.6+i()-.5,0,7),n.fill()}f=l+Math.sin(u*.02+a)*4}}});return e.wrapT=hs,e})(),yield,t.big=(()=>{let e=bi(128,128,(n,s,r)=>{for(let a=0;a<9;a++){let l=a*.7+i()*.4,h=150+i()*95|0;n.save(),n.translate(64,66),n.rotate(l),n.fillStyle=`rgb(${h*.8|0},${h},${h*.6|0})`,n.beginPath(),n.moveTo(4,0),n.bezierCurveTo(16,-20,42,-18,60,0),n.bezierCurveTo(42,18,16,20,4,0),n.fill(),n.strokeStyle="#ffffff55",n.lineWidth=1.5,n.beginPath(),n.moveTo(4,0),n.lineTo(58,0),n.stroke(),n.restore()}});return e.wrapS=e.wrapT=hs,e})(),yield,t.suite=bi(1024,1024,(e,n,s)=>{let r=cs(202),a=128,l=102.4;e.fillStyle="#e6dfd2",e.fillRect(0,0,n,s);for(let h=0;h<10;h++)for(let f=0;f<8;f++){let u=f*a,g=h*l,m=(f*3+h*5)%7<2?34:0,v=a-14-m;e.fillStyle="#8d8a82",e.fillRect(u+7,g+12,a-14,l-20),e.fillStyle="#4a6072",e.fillRect(u+7,g+12,v,l-20);let y=r();if(e.fillStyle=y<.3?"#7e95a5":y<.6?"#cfcabd":y<.8?"#4f6679":"#99a9b3",e.fillRect(u+12,g+18,v-10,44),y<.6){e.fillStyle="#3f5364",e.fillRect(u+12+v*(.2+y*.3),g+18,v*(.2+y*.3),44),e.fillStyle="#00000014";for(let L=0;L<v-14;L+=7)e.fillRect(u+13+L,g+18,3,44)}e.fillStyle="#e9e6de";for(let L of[.33,.66])e.fillRect(u+12+v*L,g+16,3,48);e.fillRect(u+10,g+60,v-6,4);for(let L=0;L<m;L+=8)e.fillStyle=L%16?"#efeade":"#bdb6a8",e.fillRect(u+a-7-m+L,g+12,5,l-20);e.fillStyle="#b3ac9e",e.fillRect(u,g+l-9,a,3)}for(let[h,f,u]of[[2,1,"#c23a24"],[5,3,"#3b2a28"],[1,5,"#3b2a28"],[6,6,"#c23a24"],[3,7,"#c23a24"]]){let g=h*a+6,m=f*l+6,v=a-12,y=l*2-16;e.fillStyle=u,e.fillRect(g,m,v,y),e.fillStyle="#241715",e.fillRect(g+12,m+10,v-24,y-22),e.fillStyle=u,e.fillRect(g+v*.62,m+10,8,y-20);for(let L=0;L<26;L++)e.fillStyle=L%2?"#4f7a34":"#7ba04a",e.beginPath(),e.arc(g+38+(r()-.5)*42,m+y-52+(r()-.5)*40,9,0,7),e.fill()}},1/27.2,1/31),yield,t.suiteN=bi(512,512,(e,n,s)=>{let r=cs(414);e.fillStyle="#000",e.fillRect(0,0,n,s);for(let a=0;a<10;a++)for(let l=0;l<8;l++){if(r()>.46)continue;let h=(l*3+a*5)%7<2?17:0;e.fillStyle=["#ffd59a","#ffe9c8","#e8f0ff","#ffc277"][r()*4|0],e.globalAlpha=.45+r()*.55,e.fillRect(l*64+6,a*51.2+9,52-h,22),e.globalAlpha=1}},1/27.2,1/31),yield,t.far=bi(128,256,(e,n,s)=>{let r=cs(515);e.fillStyle="#e9e8e4",e.fillRect(0,0,n,s);for(let a=0;a<20;a++)for(let l=0;l<8;l++)e.fillStyle=r()>.75?"#9fb0ba":"#64798a",e.fillRect(l*16+3,a*12.8+3,10,7)}),yield,t.core=bi(256,256,(e,n,s)=>{e.fillStyle="#22303d",e.fillRect(0,0,n,s);for(let r=0;r<8;r++)e.fillStyle="#4d6474",e.fillRect(0,r*32+6,n,9),e.fillStyle="#16202a",e.fillRect(0,r*32+24,n,3);e.fillStyle="#d9b070";for(let[r,a]of[[40,38],[150,102],[210,166],[90,230]])e.fillRect(r,a,12,8)},1/12,1/12.4),yield,t.fins=bi(512,512,(e,n,s)=>{e.fillStyle="#eceae4",e.fillRect(0,0,n,s);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let l=a*128,h=r*128,f=(a+r)%2;e.fillStyle="#8f9290",e.fillRect(l+8,h+12,112,92);let u=e.createLinearGradient(0,h+12,0,h+100);u.addColorStop(0,"#3d4f5d"),u.addColorStop(1,i()>.7?"#a8b7bf":"#6d8290"),e.fillStyle=u,e.fillRect(l+(f?14:52),h+18,62,80),e.fillStyle="#d9d8d2",e.fillRect(l+(f?44:82),h+18,3,80),e.fillRect(l+(f?14:52),h+60,62,3);for(let g=0;g<5;g++){e.fillStyle=g%2?"#dddbd4":"#c3c1ba",e.beginPath();let m=l+(f?80:8)+g*8;e.moveTo(m,h+12+(f?g*3:12-g*3)),e.lineTo(m+6,h+12+(f?g*3:12-g*3)),e.lineTo(m+6,h+104),e.lineTo(m,h+104),e.fill()}e.fillStyle="#c9c7c0",e.fillRect(l,h+112,128,5)}},1/12,1/12.4),yield,t.leaf=(()=>{let e=bi(128,128,(n,s,r)=>{for(let a=0;a<120;a++){let l=i()*7,h=Math.sqrt(i())*50,f=150+i()*105|0;n.save(),n.translate(64+Math.cos(l)*h,64+Math.sin(l)*h),n.rotate(i()*7),n.fillStyle=`rgb(${f},${f},${f*.85|0})`,n.beginPath(),n.ellipse(0,0,9+i()*5,3.5+i()*2,0,0,7),n.fill(),n.restore()}});return e.wrapS=e.wrapT=hs,e})(),t}var Ie=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}tri(t,e,n,s,r,a,l,h){let f=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],u=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];(f[1]*u[2]-f[2]*u[1])*s[0]+(f[2]*u[0]-f[0]*u[2])*s[1]+(f[0]*u[1]-f[1]*u[0])*s[2]<0&&([e,n]=[n,e],[a,l]=[l,a]);for(let[g,m]of[[t,r],[e,a],[n,l]])this.p.push(g[0],g[1],g[2]),this.n.push(s[0],s[1],s[2]),this.u.push(m[0],m[1]),this.c.push(h.r,h.g,h.b)}quad(t,e,n,s,r,a,l){let h=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),f=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),[u,g,m,v]=l||[[0,t[1]],[h,t[1]],[h,t[1]+f],[0,t[1]+f]],y=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],L=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],b=[y[1]*L[2]-y[2]*L[1],y[2]*L[0]-y[0]*L[2],y[0]*L[1]-y[1]*L[0]];b[0]*r[0]+b[1]*r[1]+b[2]*r[2]<0&&([e,s]=[s,e],[g,v]=[v,g]),this.tri(t,e,n,r,u,g,m,a),this.tri(t,n,s,r,u,m,v,a)}flat(t,e,n,s,r){let a=u=>{let g=[];for(let m=0;m<u.length;m+=2)g.push(new ae(u[m],u[m+1]));return g},l=a(t),h=e.map(a);ks.isClockWise(l)&&l.reverse(),h.forEach(u=>ks.isClockWise(u)||u.reverse());let f=[l,...h].flat();for(let[u,g,m]of ks.triangulateShape(l,h)){let v=[f[u],f[g],f[m]];s&&v.reverse();let y=v.map(b=>[b.x,n,b.y]),L=v.map(b=>[b.x,b.y]);this.tri(y[0],y[1],y[2],[0,s?1:-1,0],L[0],L[1],L[2],r)}}box(t,e,n,s,r,a,l,h){let f=Math.cos(r),u=Math.sin(r),g=(v,y)=>[t+v*n/2*f-y*s/2*u,e+v*n/2*u+y*s/2*f],m=[g(-1,-1),g(1,-1),g(1,1),g(-1,1)];for(let v=0;v<4;v++){let y=m[v],L=m[(v+1)%4],b=[(y[0]+L[0])/2-t,0,(y[1]+L[1])/2-e],S=Math.hypot(b[0],b[2])||1;this.quad([y[0],a,y[1]],[L[0],a,L[1]],[L[0],l,L[1]],[y[0],l,y[1]],[b[0]/S,0,b[2]/S],h)}this.quad(...m.map(v=>[v[0],l,v[1]]),[0,1,0],h,m)}beam(t,e,n,s){let r=Oe(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=(Math.abs(r.y)>.95?Oe(1,0,0):Oe(0,1,0)).cross(r).normalize().multiplyScalar(n/2),l=r.clone().cross(a).normalize().multiplyScalar(n/2),h=(f,u,g)=>[f[0]+a.x*u+l.x*g,f[1]+a.y*u+l.y*g,f[2]+a.z*u+l.z*g];for(let[f,u,g,m]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){let v=Oe(0,0,0).addScaledVector(a,f+g).addScaledVector(l,u+m).normalize();this.quad(h(t,f,u),h(t,g,m),h(e,g,m),h(e,f,u),[v.x,v.y,v.z],s)}}mesh(t,e=!0,n=!0){if(!this.p.length)return null;let s=new Ti;s.setAttribute("position",new Sn(this.p,3)),s.setAttribute("normal",new Sn(this.n,3)),s.setAttribute("uv",new Sn(this.u,2)),s.setAttribute("color",new Sn(this.c,3));let r=new ni(s,t);return r.castShadow=e,r.receiveShadow=n,r}},sv=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};function rv(i){let t=L0(i);for(;;){let e=t.next();if(e.done)return e.value}}async function av(i,t){let e=L0({...i,soon:!0},t),n=performance.now();for(;;){if(t.stop&&t.stop())return t.drop&&t.drop(),null;let s=e.next();if(s.done)return s.value;typeof s.value=="number"?t.at&&t.at(s.value):s.value&&s.value.then&&(await s.value.catch(()=>{}),n=performance.now());let r=!t.fast||t.fast();performance.now()-n>(r?36:9)&&(await new Promise(a=>r||!window.requestIdleCallback?setTimeout(a,r?0:12):requestIdleCallback(a,{timeout:120})),n=performance.now())}}function*L0(i,t){yield;let{place:e,canvas:n}=i,s=i.real||null,r=e.m/1e3,a=Math.max(...e.levels.map(o=>o.h)),l=500,h=a/2,f=o=>(o-l)*r,u=o=>(o-h)*r,g=o=>o/r+l,m=o=>o/r+h,v=e.levels.length;yield;let y=s?s.elev:e.levels.map((o,_)=>_*4),L=s?s.top:v*4,b=o=>o.map((_,d)=>d%2?u(_):f(_));yield;let S=new ef({canvas:n,antialias:!0,powerPreference:"high-performance"}),D=Math.min(screen.width,screen.height)<500,H=Math.min(devicePixelRatio||1,2);S.setPixelRatio(H),S.shadowMap.enabled=!0,S.shadowMap.type=ya,S.shadowMap.autoUpdate=!1,S.toneMapping=yl,S.localClippingEnabled=!1,t&&(t.drop=()=>{S.dispose(),S.forceContextLoss()}),yield .02,yield;let C=new ao,G=new as(50,1,.3,2500),F=yield*iv(),p=o=>new Tn(o),O=(o,_={})=>new vi({map:o,vertexColors:!0,side:Ri,..._});yield;let et=new Cs({side:qi,depthWrite:!1,fog:!1,uniforms:{ct:{value:0},a:{value:p("#3f86cf")},b:{value:p("#dcebf3")},cl:{value:1}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;uniform float cl,ct;varying vec3 v;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}void main(){vec3 d=normalize(v);float h=clamp(d.y,0.,1.);vec3 c=mix(b,a,pow(h,.55));if(d.y>.03){vec2 q=d.xz/(d.y+.12)*1.3+ct*vec2(.010,.004);float f=0.,w=.5;for(int i=0;i<5;i++){f+=w*ns(q);q=q*2.03+vec2(1.7,9.2);w*=.5;}c=mix(c,mix(b,vec3(1.),.75),smoothstep(.48,.8,f)*smoothstep(.03,.25,d.y)*cl);}float s=max(dot(d,normalize(vec3(-.55,1.05,.42))),0.);c+=vec3(1.,.93,.8)*(pow(s,900.)*4.+pow(s,24.)*.12)*cl;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),q=new ni(new Rs(1800,24,12),et);C.add(q),C.fog=new $o("#dcebf3",260,1500),yield;let lt=new _l("#fff1d8",2.9),xt=new ml("#dcecff","#c9c0ae",2.05),ot=Math.max(e.m,a*r);lt.castShadow=!0,lt.shadow.mapSize.set(D?2048:4096,D?2048:4096),lt.position.set(-ot*.55,ot*1.05,ot*.42),Object.assign(lt.shadow.camera,{left:-ot*.85,right:ot*.85,top:ot*.85,bottom:-ot*.85,near:1,far:ot*3}),lt.shadow.bias=-6e-4,lt.shadow.normalBias=.25,C.add(lt,xt),yield;let vt=new xo(S),Rt=new ao;Rt.add(new ni(new Rs(50,16,8),et));let Gt=new ni(new br(50,16),new pi({color:"#7d8272"}));Gt.rotation.x=-Math.PI/2,Gt.position.y=-4,Rt.add(Gt);let Tt=vt.fromScene(Rt,.02).texture;vt.dispose(),yield;let Zt={value:0},Lt={lm:{value:null},wk:{value:.5},eL:{value:y},org:{value:new ei(f(0),u(0),1e3*r,a*r)}};function Jt(o,_){return o.onBeforeCompile=d=>{Object.assign(d.uniforms,{lm:Lt.lm,wk:Lt.wk,eL:Lt.eL,org:Lt.org}),_&&(d.uniforms.eR={value:_.a},d.uniforms.eD={value:_.d}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
wP=(modelMatrix*wq).xyz;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D lm;uniform float wk;uniform float eL[${v}];uniform vec4 org;float mh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float mn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mh(i),mh(i+vec2(1,0)),f.x),mix(mh(i+vec2(0,1)),mh(i+vec2(1,1)),f.x),f.y);}`+(_?`uniform vec4 eR[${_.a.length}];uniform vec2 eD[${_.a.length}];`:"")).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 mp=wP.xz+wP.y*vec2(.7,.4);diffuseColor.rgb*=.86+.17*mn(mp*.23)+.11*mn(mp*1.1);}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{int li=0;for(int i=0;i<${v};i++)if(wP.y>=eL[i]-.25)li=i;vec2 g=(wP.xz-org.xy)/org.zw;if(g.x>0.&&g.y>0.&&g.x<1.&&g.y<1.&&wP.y<${(L+.2).toFixed(1)}){vec4 q=texture2D(lm,(vec2(float(li-(li/4)*4),float(li/4))+clamp(g,.004,.996))*vec2(.25,${v>4?"0.5":"1."}));float ao=mix(q.b,1.,smoothstep(0.,1.4,wP.y-eL[li]));reflectedLight.indirectDiffuse*=mix(.5,1.,q.r)*ao;reflectedLight.directDiffuse*=mix(.7,1.,ao);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.84,.62)*q.g*wk*ao;}}`),_&&(d.fragmentShader=d.fragmentShader.replace("void main() {",`void main() {
for(int i=0;i<${_.a.length};i++){vec2 q=wP.xz-eR[i].xy;if(abs(dot(q,eD[i]))<eR[i].z&&abs(dot(q,vec2(-eD[i].y,eD[i].x)))<eR[i].w)discard;}`))},o.customProgramCacheKey=()=>"lit"+(_?_.a.length:0),o}yield;let ce=(o,_)=>Jt(O(o,_));yield;let It={wall:ce(F.concrete),tile:O(F.tile),paver:ce(F.paver),road:ce(F.road),grass:ce(F.grass),plain:ce(null),raw:ce(F.raw),brick:ce(F.brick),stone:ce(F.stone),cover:ce(F.cover),wood:ce(F.wood),ftile:ce(F.ftile),net:O(F.net,{transparent:!0,depthWrite:!1,opacity:.85}),vine:O(F.vine,{alphaTest:.35}),glow:new pi({vertexColors:!0,toneMapped:!1}),glass:new Sr({color:"#a9c4cc",metalness:.55,roughness:.08,envMap:Tt,envMapIntensity:.9,transparent:!0,opacity:.34,side:Ri,depthWrite:!1})};yield;let un={deck:["wall","#b9b5ab"],walk:["raw","#cbc9c2"],road:["road","#83878a"],park:["raw","#a9aba8"],grass:["grass","#86a35c"]};yield;let Nt=e.levels.map((o,_)=>o.rooms.map((d,M)=>{let A=d[6]?d[6].slice():[d[1],d[2],d[1]+d[3],d[2],d[1]+d[3],d[2]+d[4],d[1],d[2]+d[4]];if(nv(A)<0){let B=[];for(let Q=A.length-2;Q>=0;Q-=2)B.push(A[Q],A[Q+1]);A=B}let R=A.filter((B,Q)=>!(Q%2)),it=A.filter((B,Q)=>Q%2),$=d[1]+d[3]/2,w=d[2]+d[4]/2;return Ui(A,$,w)||($=R.reduce((B,Q)=>B+Q)/R.length,w=it.reduce((B,Q)=>B+Q)/it.length),{r:d,p:A,l:_,i:M,name:d[0]||(d[7]?"Unit "+d[7]:""),x:$,y:w,bb:[Math.min(...R),Math.min(...it),Math.max(...R),Math.max(...it)],pav:s&&/^GP/.test(d[7]||""),kiosk:s&&/-K\d/.test(d[7]||"")}}));yield;let ue=e.levels.map((o,_)=>s?s.floors[_]:[[o.base||[0,0,1e3,0,1e3,o.h,0,o.h],[],"walk"]]);yield;let ye=(o,_,d)=>Nt[o].find(M=>_>=M.bb[0]&&_<=M.bb[2]&&d>=M.bb[1]&&d<=M.bb[3]&&Ui(M.p,_,d)),He=(o,_,d)=>ue[o].some(M=>Ui(M[0],_,d)&&!M[1].some(A=>Ui(A,_,d)))||!!ye(o,_,d);yield;let de=(o,_,d)=>{for(let M=o+1;M<v;M++)if(He(M,_,d))return y[M];return 0};yield;let be=e.levels.map(()=>{let o=new $n;return o.lid=new $n,o.tags=new $n,o.add(o.lid,o.tags),C.add(o),o}),On=new $n;C.add(On),yield;let sn=[],An=[],rn=e.levels.map(()=>[]);yield;let $t=[],ve=new Map;Nt.flat().forEach(o=>{o.r[0]&&!ve.has(o.r[0])&&(ve.set(o.r[0],$t.length),$t.push(o))});let le=8,ke=Math.max(1,Math.ceil(Math.max(1,$t.length)/le)),Ee=document.createElement("canvas");Ee.width=2048,Ee.height=Math.min(4096,ke*48);let pn=256,$e=Ee.height/ke,yn=Ee.getContext("2d"),Un=[["#1d2a35","#fff"],["#fff","#1d2a35"],["#12664f","#fff"],["#a3242b","#fff"],["#f4c63d","#2a2110"],["#25407a","#fff"],["#efe6d6","#5a3a22"],["#2b2b2b","#ffd98a"],["#e6772e","#fff"],["#5b3a78","#fff"]];yield;let Wn=[[/BookXcess/,["#1f1f1f","#ffffff"]],[/Village Grocer/,["#2f6b3c","#ffffff"]],[/DIY/,["#ffd400","#1c1c1c"]],[/Watsons/,["#0a8f96","#ffffff"]],[/Luckin/,["#1f3f9e","#ffffff"]],[/Mixue/,["#d4252c","#ffffff"]],[/Chagee/,["#1f3a70","#f3ead6"]],[/Burger King/,["#f3e7d3","#c8351f"]],[/Anytime/,["#4b2d7f","#ffffff"]],[/Eco Shop/,["#1d8f4d","#ffffff"]],[/MyNews/,["#d9272e","#ffffff"]],[/Focus Point/,["#ffffff","#cc2030"]],[/San Francisco/,["#6a1f2b","#f6ead2"]]];yield;let ft=o=>{let _=7;for(let d of o)_=_*31+d.charCodeAt(0)>>>0;return _};yield,$t.forEach((o,_)=>{let d=_%le*pn,M=(_/le|0)*$e,[A,R]=(Wn.find(w=>w[0].test(o.r[0]))||[0,Un[ft(o.r[0])%Un.length]])[1];yn.fillStyle=A,yn.fillRect(d,M,pn,$e),yn.fillStyle=R,yn.textAlign="center",yn.textBaseline="middle";let it=$e*.62;yn.font=`800 ${it}px system-ui,sans-serif`;let $=yn.measureText(o.r[0]).width;$>pn-16&&(it*=(pn-16)/$,yn.font=`800 ${it}px system-ui,sans-serif`),yn.fillText(o.r[0],d+pn/2,M+$e/2+1)}),yield;let ci=new Xi(Ee);ci.colorSpace=oi,ci.anisotropy=S.capabilities.getMaxAnisotropy();let Rn=new pi({map:ci,toneMapped:!1,side:Ri}),Zn=new pi({map:ci,toneMapped:!1,side:Ri,polygonOffset:!0,polygonOffsetFactor:-4});yield;let Se=o=>{let _=o%le/le,d=1-(o/le|0)/ke;return[[_,d-1/ke],[_+1/le,d-1/ke],[_+1/le,d],[_,d]]},Ye=p("#fff"),nn=!1,mn=[],W=[];yield;let P=["#f0c8a4","#e3b088","#cf9a70","#b07a52","#8a5a3b","#6b4530"],St=["#e9e6df","#2f3e55","#a8463c","#5f7a68","#c79a55","#7d8f9c","#33383b","#d9b0b8","#4f7fa8","#e0c25a","#7a5a8a","#f4f3ee"],Qt=["#2b3344","#3a3f47","#5a5348","#1f2226","#6b7484","#b9a78a"],qt=["#1b1715","#2b1f18","#3d2a1e","#15120f","#6b6460"],Re=["#d9c7b0","#8a5f6b","#2f3a4a","#b7c4b1","#c99aa0","#6f7f92"],Te=(o,_)=>_[o()*_.length|0];yield;let Vt=o=>{let _=o()<.3,d=o()<.09;return{skin:Te(o,P),top:Te(o,St),low:Te(o,Qt),hair:_?Te(o,Re):Te(o,qt),scarf:_,long:_||o()<.12,h:d?.62+o()*.15:.92+o()*.14,w:.92+o()*.2,bag:o()<.35}},Wt=e.levels.map(()=>[]);yield;let we=new Map,We=[],J=[],Ot=[],jt=(o,_,d,M,A,R,it,$)=>{let w=_.join("|");we.has(w)||we.set(w,_),We.push([o,w,d,M,A,R,it,$])};function pe(){let o=[...we.keys()];if(!o.length)return;let _=document.createElement("canvas"),d=96,M=2;_.width=1024,_.height=Math.ceil(o.length/M)*d;let A=_.getContext("2d"),R=new Map;o.forEach((B,Q)=>{let[j,pt,mt]=we.get(B),Ct=Q%M*512,ut=(Q/M|0)*d;R.set(B,[Ct/1024,1-(ut+d)/_.height,(Ct+512)/1024,1-ut/_.height]),A.fillStyle="#17201f",A.fillRect(Ct,ut,512,d),A.fillStyle="#ffd24a",A.fillRect(Ct,ut,96,d),A.fillStyle=A.strokeStyle="#17201f",A.lineWidth=7,A.lineCap="round",A.lineJoin="round";let _t=Ct+48,gt=ut+48;if(A.beginPath(),j==="lift"){A.rect(_t-24,gt-32,48,64),A.moveTo(_t,gt-32),A.lineTo(_t,gt+32),A.stroke();for(let Bt of[-1,1])A.beginPath(),A.moveTo(_t+Bt*12-7,gt+Bt*5),A.lineTo(_t+Bt*12+7,gt+Bt*5),A.lineTo(_t+Bt*12,gt-Bt*9+(Bt>0,0)),A.fill()}else{let Bt=j==="up"?1:-1;if(j==="stairs"){A.moveTo(_t-32,gt+26);for(let me=0;me<4;me++)A.lineTo(_t-32+me*16,gt+26-(me+1)*13),A.lineTo(_t-16+me*16,gt+26-(me+1)*13);A.stroke()}else A.moveTo(_t-36,gt+Bt*26),A.lineTo(_t-18,gt+Bt*26),A.lineTo(_t+18,gt-Bt*22),A.lineTo(_t+36,gt-Bt*22),A.stroke(),A.beginPath(),A.moveTo(_t-22,gt-30),A.lineTo(_t-22,gt-4),A.moveTo(_t-32,Bt>0?gt-20:gt-14),A.lineTo(_t-22,Bt>0?gt-31:gt-3),A.lineTo(_t-12,Bt>0?gt-20:gt-14),A.stroke()}A.fillStyle="#fff",A.textAlign="left",A.textBaseline="middle",A.font="800 44px system-ui,sans-serif",A.fillText(pt,Ct+116,ut+34,380),A.fillStyle="#ffd24a",A.font="700 32px system-ui,sans-serif",A.fillText(mt,Ct+116,ut+72,380)});let it=new Xi(_);it.colorSpace=oi,it.anisotropy=4;let $=new pi({map:it,vertexColors:!0,toneMapped:!1}),w=e.levels.map(()=>new Ie);for(let[B,Q,j,pt,mt,Ct,ut,_t]of We){let gt=Ct*96/512,Bt=R.get(Q),me=Math.cos(ut),T=Math.sin(ut);for(let Kt of _t?[1,-1]:[1]){let Xt=me*Ct/2*Kt,Me=-T*Ct/2*Kt,Ae=T*Kt,Ne=me*Kt,ne=_t?.035:.012;w[B].quad([j-Xt+Ae*ne,pt,mt-Me+Ne*ne],[j+Xt+Ae*ne,pt,mt+Me+Ne*ne],[j+Xt+Ae*ne,pt+gt,mt+Me+Ne*ne],[j-Xt+Ae*ne,pt+gt,mt-Me+Ne*ne],[Ae,0,Ne],Ye,[[Bt[0],Bt[1]],[Bt[2],Bt[1]],[Bt[2],Bt[3]],[Bt[0],Bt[3]]])}}w.forEach((B,Q)=>{let j=B.mesh($,!1,!1);j&&(be[Q].add(j),W.push(j))})}yield;let se=(s?s.esc:[]).map(([o,_,d,M,A,R])=>{let it=R==="s"||R==="h",$=y[A]-y[M],w=$/Math.tan(R==="t"?.21:R==="h"?.6:.55),B=d*Math.PI/180,Q=Math.cos(B),j=Math.sin(B),pt=f(o),mt=u(_);return{f:M,t:A,rise:$,run:w,dx:Q,dz:j,an:B,x:pt,z:mt,lo:[pt-Q*(w/2+1),mt-j*(w/2+1)],hi:[pt+Q*(w/2+1),mt+j*(w/2+1)],w:R==="t"?1.5:it?R==="h"?2:1.7:1.1,belt:R==="t",st:it,hedge:R==="h",off:0,way:1}});function Le(o,_){let d=se.filter(M=>M.t===_);return!d.length||!o.onBeforeCompile?o:Jt(o.clone(),{a:d.map(M=>{let A=-M.run/2+M.run*ii(1-2.6/M.rise,0,.5),R=M.run/2-.15;return new ei(M.x+M.dx*(A+R)/2,M.z+M.dz*(A+R)/2,(R-A)/2,M.w/2+.35)}),d:d.map(M=>new ae(M.dx,M.dz))})}yield;let Ge=e.levels.map(()=>[]),Dt=e.levels.map(()=>[]),tn=(s?s.pav:[]).map(([o,_,d,M])=>({x:f(o),z:u(_),u:o,v:_,r:d*r,top:M})),ze=(o,_,d,M)=>se.some(A=>{if(o<A.f||o>A.t)return!1;let R=_-A.x,it=d-A.z;return Math.abs(R*A.dx+it*A.dz)<A.run/2+2+M&&Math.abs(-R*A.dz+it*A.dx)<A.w/2+.3+M});yield;let fe=s&&s.courts,Ke=fe?((o,_)=>(d,M)=>[f(fe.x)+d*o-M*_,u(fe.y)+d*_+M*o])(Math.cos(fe.a),Math.sin(fe.a)):null;if(fe)for(let o=-fe.w+1.5;o<fe.w;o+=2.6)for(let _=-fe.d+1.5;_<fe.d;_+=2.6){let d=Ke(o,_);Ge[fe.l].push([d[0],d[1],1.7])}if(yield,s)for(let[o,_,d]of s.lanes||[])for(let M=2;M<d.length;M+=2){let A=[f(d[M-2]),u(d[M-1])],R=[f(d[M]),u(d[M+1])],it=Math.ceil(Math.hypot(R[0]-A[0],R[1]-A[1])/1.5);for(let $=0;$<=it;$++)Ge[o].push([A[0]+(R[0]-A[0])*$/it,A[1]+(R[1]-A[1])*$/it,_/2])}yield;let xi=s?[f(500),u(800)]:[0,0];yield;let Ci=(o,_,d)=>[0,1,2,3,4,5,6,7].map(M=>[o+Math.cos(M*Math.PI/4)*d,_+Math.sin(M*Math.PI/4)*d]);yield;let zi=(o,_,d,M)=>!Ge[o].some(A=>Math.hypot(A[0]-_,A[1]-d)<A[2]+M)&&!ze(o,_,d,M)&&!ye(o,g(_),m(d))&&He(o,g(_),m(d))&&Ci(_,d,M).every(A=>!ye(o,g(A[0]),m(A[1]))&&He(o,g(A[0]),m(A[1])));yield;for(let o of tn){o.out=Math.min(o.r*1.3,...tn.filter(_=>_!==o).map(_=>Math.hypot(_.x-o.x,_.z-o.z)-_.r-.5));for(let _=3;_<=Math.min(v-1,o.top+1);_++)for(;o.out>o.r*1.05&&Ci(o.x,o.z,o.out).some(d=>He(_,g(d[0]),m(d[1])));)o.out-=.15;for(let _=2;_<=o.top;_++)Ge[_].push([o.x,o.z,o.out+.3]);o.gate={};for(let _=3;_<=o.top;_++){let d=-1,M=0;for(let A=0;A<16;A++){let R=(A+.5)/16*6.2832,it=0;for(let $ of[1.18,1.35,1.6])for(let w of[-.16,0,.16]){let B=g(o.x+Math.cos(R+w)*o.r*$),Q=m(o.z+Math.sin(R+w)*o.r*$);ue[_].some(j=>Ui(j[0],B,Q)&&!j[1].some(pt=>Ui(pt,B,Q)))&&(it+=1)}it>M&&!ze(_,o.x+Math.cos(R)*o.r*1.3,o.z+Math.sin(R)*o.r*1.3,.3)&&(M=it,d=A)}if(d>=0){let A=(d+.5)/16*6.2832;o.gate[_]={i:d,a:A,x:o.x+Math.cos(A)*o.r*1.28,z:o.z+Math.sin(A)*o.r*1.28}}}}yield;let Ta=[];s&&ue.forEach((o,_)=>o.forEach(d=>{if(d[2]!=="deck")return;let M=b(d[0]);for(let A=0;A<M.length;A+=2){let R=(A+2)%M.length,it=Math.hypot(M[R]-M[A],M[R+1]-M[A+1]),$=Math.max(1,Math.round(it/4.2));for(let w=0;w<$;w++){let B=M[A]+(M[R]-M[A])*(w+.5)/$,Q=M[A+1]+(M[R+1]-M[A+1])*(w+.5)/$,j=M.filter((Ct,ut)=>!(ut%2)).reduce((Ct,ut)=>Ct+ut)/(M.length/2),pt=B+(j-B)*.02,mt=Q;if(!(tn.some(Ct=>Math.hypot(Ct.x-pt,Ct.z-mt)<Ct.r*1.08+.3)||ze(2,pt,mt,.3)||ze(3,pt,mt,.3)||ye(2,g(pt),m(mt)))){Ta.push([pt,mt,_]);for(let Ct=2;Ct<_;Ct++)Ge[Ct].push([pt,mt,.5]),Dt[Ct].push([pt,mt,.16])}}}})),yield;let $r=[];if(s){let o=[];e.levels.forEach((d,M)=>d.pins.forEach(A=>{if(A[0]!=="lift")return;let R=f(A[1]),it=u(A[2]),$=o.find(w=>!w.p.some(B=>B[0]===M)&&Math.hypot(w.x-R,w.z-it)<11);$||o.push($={p:[],x:R,z:it}),$.p.push([M,R,it]),$.x=$.p.reduce((w,B)=>w+B[1],0)/$.p.length,$.z=$.p.reduce((w,B)=>w+B[2],0)/$.p.length}));let _=(d,M,A,R)=>{for(let it=0;it<R;it+=.5)for(let $=0;$<(it?16:1);$++){let w=M+Math.cos($*.3927)*it,B=A+Math.sin($*.3927)*it;if(d.every(Q=>zi(Q,w,B,1.3)&&[-1,1].some(j=>zi(Q,w,B+j*1.9,.5))))return[w,B]}return null};o.forEach((d,M)=>{let A=_(d.p.map(R=>R[0]),d.x,d.z,20);A||console.warn("lift "+M+" has no straight shaft");for(let[R,it,$]of d.p){let w=A||_([R],it,$,9);if(w){$r.push({l:R,x:w[0],z:w[1],id:M}),Ge[R].push([w[0],w[1],1.7]);for(let B of[-1,1])Ge[R].push([w[0],w[1]+B*1.9,.75])}}})}yield;let Zr=[];(s&&s.trees||[]).forEach((o,_)=>o.forEach(d=>{let M=f(d[0]),A=u(d[1]);if(!zi(_,M,A,.5))return;let R=8+(d[0]*7+d[1])%5;for(let it of[R,10,8.5,7,5.6,4.4])for(let $ of[1,.8,.62]){let w=d[2]*r*$,B=y[_]+it,Q=!0;for(let j=_+1;j<v&&Q&&!(y[j]>B+w);j++)He(j,g(M),m(A))?Q=!1:y[j]>B-w*.8&&(Q=Ci(M,A,w*.95).every(pt=>!He(j,g(pt[0]),m(pt[1]))));if(Q&&!tn.some(j=>y[Math.min(v-1,j.top+1)]+2>B-w*.8&&Math.hypot(j.x-M,j.z-A)<j.out+w*.9)&&!Nt[_].some(j=>!j.pav&&B-w<y[_]+4&&Math.hypot(ii(g(M),j.bb[0],j.bb[2])-g(M),ii(m(A),j.bb[1],j.bb[3])-m(A))*r<w)){Zr.push(Object.assign([M,y[_],A,w,_],{h:it})),Ge[_].push([M,A,.5]),Dt[_].push([M,A,.24]);return}}})),yield;let Cn=cs(4242),Ki=new nr(1,1,1),Ps=["#e9e6df","#dcd9d2","#e4ddd0","#d6dad8"].map(p),ki=p("#33383b"),Ws=p("#c9c6bf"),Mo=i.col.map(o=>p(o).lerp(p("#fff"),.45));yield;let Ll=o=>/caf|coffee|kopi|tea|chagee|mixue|restor|kitchen|food|noodle|chicken|burger|pizza|bak|sushi|grill|bbq|nasi|mee|cuisine|dapur|zuby|rasa|botanist|thai|korean|cream|dessert|bistro|hot|brew|eat|luckin|barba|steak|western|juice|bubble/i.test(o)?"food":/salon|hair|barber|nail|beaut|spa|lash|cut|wellness|physio|massage/i.test(o)?"care":/mart|grocer|shop|pharm|watson|news|store|book|eco|optic|phone|talk|vape|mobile|gadget|fashion|cloth|pet/i.test(o)?"shop":/kinder|academy|school|music|learn|tuition|studio|art/i.test(o)?"class":/gym|fit|martial|pilates|yoga|dance/i.test(o)?"gym":"desk";yield;let bo=[[/BookXcess/,{fl:["raw","#b9b6ae"],wall:["books"],mid:["books2","books2","table"],rows:3.4,till:"till",bays:1,tone:["#ffffff","#c2423a"]}],[/Village Grocer/,{fl:["ftile","#e9e6dd"],wall:["fridge","fridge","produce"],mid:["aisle"],rows:2.9,till:"belt",door:"produce",tone:["#2f6b3c","#ffffff"]}],[/Bakez Grocer|MyNews|Emart|Kedai Mari/i,{fl:["ftile","#eceae4"],wall:["fridge","rack"],mid:["aisle"],rows:2.5,till:"till",back:"drinks"}],[/Eco Shop|DIY/i,{fl:["ftile","#ecebe6"],wall:["aisle1"],mid:["aisle"],rows:2.6,till:"belt"}],[/Watsons|iTherbs|Kaysha|Jin Gwan|Botanist Services|Kurechii/i,{fl:["ftile","#f3f3f1"],wall:["cosmetic"],mid:["aisle"],rows:2.6,till:"till",back:"cosmetic"}],[/Food Court/i,{fl:["ftile","#d9d2c2"],wall:["stall"],mid:["long"],rows:2.9}],[/Burger King|Fuel Shack|Wallace|Dokebi|Ayam Gepuk|Zans Pizza|Hot & Roll|Geprek/i,{fl:["ftile","#cfc6b8"],wall:["booth"],mid:["food","booth"],till:"bar",back:"fryer"}],[/Mixue|Chagee|Auntea|Cha Tra Mue|Wow Tea|Kocha|HWC|Luckin|Celsius|Coffee|Kopi|Maybematcha|Matcha|Tinklewave/i,{fl:["wood","#c9a27a"],wall:["sofa","shelfy"],mid:["round","food","round"],till:"bar",back:"brew"}],[/Pastribella|Baker|Toast|Dessert|Dotty/i,{fl:["wood","#d8bd97"],wall:["sofa","bread"],mid:["round","food"],till:"cakes",back:"brew"}],[/Bored/i,{fl:["wood","#a9825c"],wall:["games"],mid:["play"],till:"till"}],[/Shisha/i,{fl:["wood","#6f4f3a"],wall:["sofa"],mid:["pipe"],till:"till"}],[/Esport|Virtual Space/i,{fl:["raw","#3a3f48"],wall:["pc"],mid:["pc"],rows:2.5,till:"till",back:"drinks"}],[/Focus Point|Optique|Optometry/i,{fl:["wood","#dcc7a4"],wall:["specs"],mid:["case","mirror"],till:"case"}],[/UR By Switch|iTools|Digital Pylot/i,{fl:["wood","#e0d2b8"],wall:["gadget"],mid:["phones"],till:"till"}],[/Vape/i,{fl:["raw","#6d7276"],wall:["cosmetic"],mid:["case"],till:"case"}],[/Anytime|Glam Fit|Kinofit|Terus Tumboh|Stealzone/i,{fl:["raw","#4b5055"],wall:["dumb","tread","mirrorw"],mid:["tread","bench","press"],till:"till"}],[/Pilates|Yoga|Barre/i,{fl:["wood","#d9b98c"],wall:["mirrorw"],mid:["mat"],rows:2.2,till:"till"}],[/Gymnastic/i,{fl:["raw","#3f6fa8"],wall:["crash"],mid:["beamg","crash","vault"]}],[/Fight|Hammerfist|Taekwondo|Self Defense|SheFights/i,{fl:["raw","#b13a34"],wall:["bag","mirrorw"],mid:["bag","mat"]}],[/Clean Pro/i,{fl:["ftile","#dfe9ee"],wall:["washer"],mid:["fold"]}],[/Dental|Pergigian/i,{fl:["ftile","#eef2f2"],wall:["wait","cabinet"],mid:["dent"],till:"till",back:"cabinet"}],[/Haemodialysis/i,{fl:["ftile","#e6eeee"],wall:["dialysis"],mid:["dialysis"],rows:2.6,till:"till"}],[/Clinic|Klinik|Medical|Healthcare|Avisena|Medlife|Laser/i,{fl:["ftile","#e9eff0"],wall:["wait","cabinet"],mid:["bed"],till:"till",back:"cabinet"}],[/Veterinary/i,{fl:["ftile","#e3ebe4"],wall:["cage","wait"],mid:["bed"],till:"till",back:"cabinet"}],[/Hair|Barba Bros|Cut|Barber|Salon|MPW Sanam/i,{fl:["wood","#cdb08a"],wall:["care"],mid:["wash","care"],till:"till"}],[/Beaut|Lash|Spa|Urut|Alchemy|Yang Li|Zen Den/i,{fl:["wood","#dcc3a2"],wall:["cosmetic","sofa"],mid:["bed"],till:"till"}],[/Pre School|Preschool|Child|QDees|QKids|Kidz|Kids|Garten|Kiddo|Little Master|Dino|Green Shoots|Discovery/i,{fl:["wood","#e2c79c"],wall:["cubby","board"],mid:["tiny","rug"]}],[/Music/i,{fl:["wood","#b98f62"],wall:["guitar"],mid:["piano","drum"],till:"till"}],[/Film|Picture|Shutter|Lawa|Next Studio|Bolt Studio|Fusion Studio/i,{fl:["raw","#b9bcbd"],wall:["cabinet"],mid:["shoot","desk"]}],[/Academy|Eduwis|English|Learning|Baihaqi|Studylab|Ebright|La Bright|Art\b|Training|Go Learn|Acumen/i,{fl:["ftile","#dfe6e6"],wall:["board","cabinet"],mid:["class"],rows:2}],[/Fashion|Emporium|Ilham|Luxury|Farahs|Gisomo|Antibodi|Pyjamas|Tackle Classic|2 Monsters|Ahorro|Embun|Sabrina|Glass Galore|AJ Wonderland/i,{fl:["wood","#dac6a6"],wall:["rail"],mid:["rail","dummy"],till:"till"}],[/Curtain/i,{fl:["wood","#cbb08a"],wall:["drape"],mid:["fold"],till:"till"}],[/Kuma Journals|Print Here|Candle|Balloon|OWL Baby|Lume|Bits and Blob/i,{fl:["wood","#e0cdae"],wall:["gifts"],mid:["gifttable"],till:"till"}],[/Money Changer/i,{till:"rates"}],[/Glassbox|Lounge|Tamarind Suites|Avenue/i,{fl:["wood","#b99a77"],wall:["sofa"],mid:["round","sofa2"]}]],Ar={food:{wall:["sofa","shelfy"],mid:["food","food","booth"],till:"till",back:"shelfy"},shop:{wall:["rack"],mid:["shop"]},care:{wall:["care"],mid:["care"]},gym:{wall:["mirrorw"],mid:["gym"]},class:{wall:["board","low"],mid:["class"]},desk:{wall:["cabinet","low"],mid:["pod","desk","desk","meet"],back:"cabinet"}},Dl=(o,_)=>(bo.find(d=>d[0].test(o))||[0,Ar[_]])[1],lr={till:[1.15,.32],bar:[1.5,.36],cakes:[1.5,.4],belt:[1.4,.5],case:[.95,.34],rates:[.8,.3],books2:[1.15,.36],aisle:[1.2,.42],table:[.9,.5],long:[1.3,.85],booth:[.7,.95],round:[.75,.75],play:[1,1],pipe:[.95,.95],pc:[.75,.75],phones:[1.1,.45],mirror:[.4,.3],tread:[.45,.95],bench:[.7,.8],press:[.95,.75],mat:[.35,.95],crash:[1,.6],beamg:[1.6,.3],vault:[.6,.8],bag:[.35,.35],fold:[.95,.45],dent:[.75,1],dialysis:[.75,.85],bed:[.45,1],wash:[.45,.75],tiny:[.75,.75],rug:[1,.9],piano:[.8,.7],drum:[.8,.7],shoot:[1.2,1.2],class:[.6,.75],rail:[.8,.32],dummy:[.35,.35],gifttable:[.8,.5],sofa2:[1,1],pod:[1.3,1.25],meet:[1.2,1],produce:[1,.4],food:[1.2,.46],shop:[1,.38],care:[1,.5],gym:[.95,.65],desk:[.7,.8]},Nl={care:[.7,.24],tread:[.45,.95],pc:[.75,.75],stall:[1.1,.7],washer:[1,.36],fridge:[1.08,.36],cage:[1,.34],dialysis:[.75,.85],booth:[.7,.95],bag:[.35,.35],crash:[1,.3],guitar:[1,.2],mirrorw:[1,.1],board:[1,.1],drape:[1,.16],produce:[1,.4],rail:[.8,.32]};yield;let Ul=["#f3efe6","#efeeea","#e9e2d2","#e2e6e2","#f1e8dc"].map(p),Fl=["#5f7a68","#a8553f","#38434c","#c79a55","#7d8f9c","#e4dccb","#8a6a50"].map(p),Aa=p("#fff1cf"),Ol=["#cfe08a","#b4cf7a","#dbe69c","#9fbd68"].map(p),I={food:[["wood","#c79a6d"],["brick","#d8b8a6"],["ftile","#d9d4c8"],["wood","#8f6a4a"]],shop:[["ftile","#f0efea"],["raw","#d9d7d0"]],care:[["wood","#d8bd97"],["ftile","#efe9e2"]],gym:[["raw","#5a6064"],["wood","#c9a06a"]],class:[["wood","#dcc09a"],["ftile","#dfe8ea"]],desk:[["raw","#a7acaf"],["wood","#b99a77"],["ftile","#e4e4e0"]]},ht=e.levels.map(()=>[]),Pt=e.levels.map(()=>[]);yield;let Mt=o=>{let _=document.createElement("canvas");_.width=_.height=128;let d=_.getContext("2d");o(d,cs(91));let M=new Xi(_);return M.colorSpace=oi,M.anisotropy=4,Jt(new vi({map:M}))},At=Mt((o,_)=>{o.fillStyle="#3a2c22",o.fillRect(0,0,128,128);for(let d=0;d<128;){let M=8+_()*11,A=96+_()*32,R=["#fff","#e9dcc8","#cfe0ea","#f0cfc6","#d6e6cf","#8d8d95","#f3e6b8","#c9b9dc"][_()*8|0];o.fillStyle=R,o.fillRect(d,128-A,M-1.2,A),o.fillStyle="#0004",o.fillRect(d+M*.3,128-A*.85,M*.3,A*.45),o.fillStyle="#0003",o.fillRect(d,128-A*.2,M-1.2,5),d+=M}}),Pe=Mt((o,_)=>{o.fillStyle="#5a5a58",o.fillRect(0,0,128,128);for(let d=0;d<4;d++){let M=d*32,A=104+_()*22;o.fillStyle="#fff",o.fillRect(M+1,128-A,29,A),o.fillStyle=["#e8d9b8","#c9dcea","#f0d0c8","#d5e6cc"][d],o.fillRect(M+4,128-A*.72,23,A*.42),o.fillStyle="#0005",o.fillRect(M+7,128-A*.62,17,5),o.fillRect(M+7,128-A*.5,11,4)}}),Xe=new pi({toneMapped:!1});It.dark=O(null),It.inst=Jt(new vi),yield;let Ce=[];if((s&&e.levels[4]?e.levels[4].flats.find(o=>o[0]===2):null)&&tn.length){let o=[tn.reduce((d,M)=>d+M.x,0)/tn.length,tn.reduce((d,M)=>d+M.z,0)/tn.length],_=tn.slice().sort((d,M)=>Math.atan2(d.z-o[1],d.x-o[0])-Math.atan2(M.z-o[1],M.x-o[0]));_.forEach((d,M)=>{let A=_[(M+1)%_.length];Ce.push([d.x,d.z,A.x,A.z,1.1]);let R=Math.hypot(d.x-o[0],d.z-o[1])||1;Ce.push([d.x,d.z,d.x+(d.x-o[0])/R*16,d.z+(d.z-o[1])/R*16,1])})}yield;let en=(o,_,d)=>{let M=d[2]-d[0],A=d[3]-d[1],R=ii(((o-d[0])*M+(_-d[1])*A)/(M*M+A*A||1),0,1);return Math.hypot(o-d[0]-M*R,_-d[1]-A*R)},dn=(o,_,d)=>o===2&&(Ce.some(M=>en(_,d,M)<M[4]+.5)||tn.some(M=>Math.hypot(M.x-_,M.z-d)<M.out+1.2)),Pn=[[262,542],[300,541],[336,532],[384,520],[428,520],[460,548],[520,556]].map(o=>[f(o[0]),u(o[1])]),Ze=(o,_,d)=>Pn.some((M,A)=>A&&en(o,_,[...Pn[A-1],...M])<.7+d),Ln=s&&e.levels[2].flats.find(o=>o[0]===1);function gi(o,_){let d=o("stone"),M=p("#cfc8b8"),A=(B,Q)=>Ln&&Ui(Ln[1],g(B),m(Q));for(let B of Ce){let Q=Math.hypot(B[2]-B[0],B[3]-B[1]),j=(B[2]-B[0])/Q,pt=(B[3]-B[1])/Q,mt=B[4];for(let Ct=0;Ct<Q;Ct+=1){let ut=B[0]+j*(Ct+.5),_t=B[1]+pt*(Ct+.5);if(!A(ut,_t))continue;let gt=[[Ct,-mt],[Ct+1.02,-mt],[Ct+1.02,mt],[Ct,mt]].map(Bt=>[B[0]+j*Bt[0]-pt*Bt[1],B[1]+pt*Bt[0]+j*Bt[1]]);d.quad(...gt.map(Bt=>[Bt[0],_+.05,Bt[1]]),[0,1,0],M,gt)}}for(let B of tn)d.flat(Array.from({length:48},(Q,j)=>j%2?B.z+Math.sin((j>>1)*Math.PI/12)*(B.out+1.1):B.x+Math.cos((j>>1)*Math.PI/12)*(B.out+1.1)),[],_+.05,!0,M);let R=new Ie,it=o("stone");for(let B=1;B<Pn.length;B++){let Q=Pn[B-1],j=Pn[B],pt=Math.hypot(j[0]-Q[0],j[1]-Q[1]),mt=[-(j[1]-Q[1])/pt,(j[0]-Q[0])/pt],Ct=ut=>[[Q[0]-mt[0]*ut,Q[1]-mt[1]*ut],[j[0]-mt[0]*ut,j[1]-mt[1]*ut],[j[0]+mt[0]*ut,j[1]+mt[1]*ut],[Q[0]+mt[0]*ut,Q[1]+mt[1]*ut]];it.quad(...Ct(.95).map(ut=>[ut[0],_+.03,ut[1]]),[0,1,0],p("#8f8a7c"),Ct(.95)),R.quad(...Ct(.62).map(ut=>[ut[0],_+.04,ut[1]]),[0,1,0],Ye)}let $=new Sr({color:"#2f544e",roughness:.08,metalness:.5,envMap:Tt,envMapIntensity:.8});$.onBeforeCompile=B=>{B.uniforms.wt=Zt,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wQ=(modelMatrix*vec4(transformed,1.)).xyz;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wQ;uniform float wt;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec2 p=wQ.xz;vec2 d=vec2(cos(p.x*5.1+p.y*2.3+wt*1.7)+.6*cos(p.x*11.-p.y*7.+wt*2.9),cos(p.y*6.3-p.x*1.9+wt*1.4)+.6*cos(p.y*12.+p.x*5.-wt*2.3))*.075;normal=normalize(normal+(viewMatrix*vec4(d.x,0.,d.y,0.)).xyz);}`)};let w=R.mesh($,!1,!0);be[2].add(w)}yield;for(let o=0;o<v;o++){let _=be[o],d=y[o],M=new Ie,A=new Ie,R=new Ie,it=[new Ie,new Ie,new Ie,new Ie],$=new Ie,w={},B=[],Q=new Ie,j=new Ie,pt=new Ie,mt=new Ie,Ct=new Ie,ut=[],_t=c=>w[c]||(w[c]=new Ie);for(let c of ue[o]){let[x,E]=un[c[2]]||un.walk,z=b(c[0]),U=c[1].map(b);_t(x).flat(z,U,d-.02*ue[o].indexOf(c)*-1,!0,p(E)),M.flat(z,U,d-.28,!1,Ws);for(let V of[z,...U])for(let K=0;K<V.length;K+=2){let rt=(K+2)%V.length,nt=Math.hypot(V[rt]-V[K],V[rt+1]-V[K+1])||1;M.quad([V[K],d-.28,V[K+1]],[V[rt],d-.28,V[rt+1]],[V[rt],d,V[rt+1]],[V[K],d,V[K+1]],[(V[rt+1]-V[K+1])/nt,0,(V[K]-V[rt])/nt],Ws)}}if(s&&(e.levels[o].flats||[]).forEach((c,x)=>{if(c[0]===2||c[0]===0||c[0]===3&&o>2)return;let[E,z]=c[0]===1?un.grass:c[0]===3?un.park:un.walk;if(c[0]===1&&o!==2&&o!==4)return;let U=b(c[1]);s.courts&&/Pickle/.test(c[2])||_t(c[0]===1?"cover":E).flat(U,[],d+(o>2?.045:.015)+x*.004,!0,p(c[0]===1?"#d3dcb4":z))}),s&&o===2){gi(_t,d);for(let[c,x,E]of Ta)M.box(c,x,.2,.2,0,d,y[E]-.27,p("#23272a"))}if(s&&s.lanes){for(let[c,x,E]of s.lanes)if(c===o){let z=b(E);for(let U=2;U<z.length;U+=2){let V=z[U-2],K=z[U-1],rt=Math.hypot(z[U]-V,z[U+1]-K),nt=(z[U]-V)/rt,st=(z[U+1]-K)/rt;for(let Et=0;Et<rt;Et+=1){let zt=V+nt*(Et+.5),bt=K+st*(Et+.5),ge=x/2;if([-ge-.3,0,ge+.3].some(yt=>ye(o,g(zt-st*yt),m(bt+nt*yt))||!He(o,g(zt-st*yt),m(bt+nt*yt))))continue;let Ut=(yt,Ht,kt)=>{let oe=V+nt*yt,ie=K+st*yt;return[oe-st*Ht,kt,ie+nt*Ht]},Yt=(yt,Ht,kt,oe,ie,wt,ct)=>{let Ft=[Ut(Ht,oe,wt),Ut(kt,oe,wt),Ut(kt,ie,wt),Ut(Ht,ie,wt)];_t(yt).quad(...Ft,[0,1,0],ct,Ft.map(he=>[he[0],he[2]]))};Yt("road",Et,Math.min(rt,Et+1.05),-ge,ge,d+.05,p("#8a8d90"));for(let yt of[-1,1])Yt("plain",Et,Math.min(rt,Et+1.05),yt*ge-.06,yt*ge+.06,d+.06,p("#e9d38a"));Et%5<2&&Yt("plain",Et,Et+1,-.06,.06,d+.06,Ye)}}}}if(s)for(let c of ue[o])for(let x of o>1?[c[0],...c[1]]:c[1])for(let E=0;E<x.length;E+=2){let z=(E+2)%x.length,U=f(x[E]),V=u(x[E+1]),K=f(x[z])-U,rt=u(x[z+1])-V,nt=Math.hypot(K,rt);if(nt<.3)continue;let st=Math.max(1,Math.round(nt/2)),Et=Math.atan2(rt,K),zt=0,bt=0;for(let ge=0;ge<st;ge++){let Ut=ge/st,Yt=(ge+1)/st,yt=(Ut+Yt)/2,Ht=U+K*yt,kt=V+rt*yt,oe=[1,-1].map(De=>[Ht+rt/nt*.45*De,kt-K/nt*.45*De]),ie=oe.map(De=>He(o,g(De[0]),m(De[1])));if(oe.some(De=>ye(o,g(De[0]),m(De[1])))||ie[0]&&ie[1]||se.some(De=>(De.f===o||De.t===o)&&(Math.hypot(De.lo[0]-Ht,De.lo[1]-kt)<2.2&&De.f===o||Math.hypot(De.hi[0]-Ht,De.hi[1]-kt)<2.2&&De.t===o)))continue;let wt=[U+K*Ut,V+rt*Ut],ct=[U+K*Yt,V+rt*Yt],Ft=[rt/nt,0,-K/nt],he=ie[0]?-1:1;if(M.box(Ht,kt,nt/st+.02,.16,Et,d-.02,d+.2,Ws),Q.quad([wt[0],d+.22,wt[1]],[ct[0],d+.22,ct[1]],[ct[0],d+1.08,ct[1]],[wt[0],d+1.08,wt[1]],Ft,Ye),M.box(Ht,kt,nt/st+.02,.06,Et,d+1.08,d+1.14,ki),M.box(wt[0],wt[1],.06,.06,Et,d+.2,d+1.1,ki),rn[o].push([wt[0],wt[1],ct[0],ct[1]]),o>2){bt=bt*.7+Cn()*.45;let De=o===6?2.2:2.7;if(bt>.42&&!ze(o-1,Ht,kt,.4)&&!ze(o,Ht,kt,.4)&&![1.3,.7].some(vn=>ye(o-1,g(Ht+Ft[0]*he*vn),m(kt+Ft[2]*he*vn)))){let vn=Math.min(De,.7+bt*2.3),re=.13*he,Ue=Cn()*4,je=Ol[Cn()*4|0];j.quad([wt[0]+Ft[0]*re,d+.3-vn,wt[1]+Ft[2]*re],[ct[0]+Ft[0]*re,d+.3-vn,ct[1]+Ft[2]*re],[ct[0]+Ft[0]*re,d+.3,ct[1]+Ft[2]*re],[wt[0]+Ft[0]*re,d+.3,wt[1]+Ft[2]*re],Ft,je,[[Ue,.02],[Ue+.9,.02],[Ue+.9,1],[Ue,1]])}}let te=Ht-Ft[0]*he*.62,ee=kt-Ft[2]*he*.62;if(zt++%4===1){let De=de(o,g(Ht),m(kt))||de(o,g(te),m(ee));if(De&&zi(o,Ht-Ft[0]*he*.45,kt-Ft[2]*he*.45,.25)){let vn=Ht-Ft[0]*he*.45,re=kt-Ft[2]*he*.45;M.box(vn,re,.5,.5,Et,d,De-.28,p("#dbd9d3")),Ge[o].push([vn,re,.5]),Dt[o].push([vn,re,.34])}}else if(o>1&&Cn()<.2&&zi(o,Ht-Ft[0]*he*1.7,kt-Ft[2]*he*1.7,.55)&&zi(o,te,ee,.34)&&zi(o,te+K/nt*.7,ee+rt/nt*.7,.3)&&zi(o,te-K/nt*.7,ee-rt/nt*.7,.3)){M.box(te,ee,1.5,.5,Et,d,d+.52,p("#c4c3be"));for(let De of[-.45,0,.45])ut.push([te+K/nt*De,d+.72+Cn()*.1,ee+rt/nt*De,.42+Cn()*.16]);Ge[o].push([te,ee,.9]);for(let De of[-.45,.45])Dt[o].push([te+K/nt*De,ee+rt/nt*De,.34])}}}yield;for(let c of Nt[o]){if(yield .08+.55*(o+c.i/Nt[o].length)/v,c.pav)continue;let x=b(c.p),E=x.length/2,z=de(o,c.x,c.y),U=s&&!z?[...s.roofs.map(ct=>[[ct[0][0],ct[0][1],ct[0][2],ct[0][3],ct[0][6],ct[0][7],ct[0][4],ct[0][5]].flat(),ct[1]]),...s.caps.filter(ct=>ct[0]).map(ct=>[ct[0],ct[1]])].find(ct=>Ui(ct[0].length===4?ct[0].flat():ct[0],c.x,c.y)):null,V=c.kiosk?2.9:(z?z-d:U&&U[1]>d?U[1]-d:3.7)-.3,K=Ps[c.i%4],rt=Ll(c.r[0]||""),nt=ft(c.r[0]||c.r[7]||"x"),st=!c.r[0],Et=st?p("#b9b7b1"):Ul[nt%Ul.length],zt=st?Et:Fl[(nt>>>3)%Fl.length],bt=[],ge=[];for(let ct=0;ct<E;ct++){let Ft=ct*2,he=(ct+1)%E*2,te=x[he]-x[Ft],ee=x[he+1]-x[Ft+1],De=Math.hypot(te,ee)||1;bt.push([ee/De,-te/De]),ge.push(De)}let Ut=[];for(let ct=0;ct<E;ct++){let Ft=bt[(ct+E-1)%E],he=bt[ct],te=Math.max(.35,1+Ft[0]*he[0]+Ft[1]*he[1]);Ut.push(x[ct*2]-(Ft[0]+he[0])/te*.09,x[ct*2+1]-(Ft[1]+he[1])/te*.09)}let Yt=ge.map((ct,Ft)=>{if(ct<1.3)return 0;let he=Ft*2,te=(Ft+1)%E*2,ee=0,De=0;for(let vn of[.2,.5,.8]){let re=g(x[he]+(x[te]-x[he])*vn+bt[Ft][0]*.7),Ue=m(x[he+1]+(x[te+1]-x[he+1])*vn+bt[Ft][1]*.7);ye(o,re,Ue)||(ee++,(o===0||He(o,re,Ue))&&De++)}return ee<2?0:De>1?2:1}),yt=-1;{let ct=Math.max(0,...ge.filter((he,te)=>Yt[te]===2)),Ft=he=>Math.hypot((x[he*2]+x[(he+1)%E*2])/2-xi[0],(x[he*2+1]+x[(he+1)%E*2+1])/2-xi[1]);Yt.forEach((he,te)=>{he===2&&ge[te]>=Math.min(4,ct*.6)&&(yt<0||Ft(te)<Ft(yt))&&(yt=te)})}c.door=yt,c.h=V;{let ct=Dl(c.r[0]||"",rt),[Ft,he]=st?["raw","#aeaca6"]:ct.fl||I[rt][nt%I[rt].length];_t(Ft).flat(Ut,[],d+.05,!0,p(he))}(!z||c.kiosk)&&$.flat(x,[],d+V+.28,!0,c.kiosk?ki:p("#c4c3bd")),$.flat(x,[],d+V,!1,Ps[0]);for(let ct=0;ct<E;ct++){let Ft=ct*2,he=(ct+1)%E*2,te=[x[Ft],x[Ft+1]],ee=[x[he],x[he+1]],De=[Ut[Ft],Ut[Ft+1]],vn=[Ut[he],Ut[he+1]],re=[bt[ct][0],0,bt[ct][1]],Ue=[-re[0],0,-re[2]],je=ge[ct],In=Yt[ct],En=(Qe,ln,_e)=>[Qe[0]+(ln[0]-Qe[0])*_e,Qe[1]+(ln[1]-Qe[1])*_e],ai=(Qe,ln,_e,xe,Je,Fn,hn)=>{let Dn=En(te,ee,Qe),Vn=En(te,ee,ln),li=En(De,vn,Qe),fi=En(De,vn,ln);hn&&M.quad([Dn[0],_e,Dn[1]],[Vn[0],_e,Vn[1]],[Vn[0],xe,Vn[1]],[Dn[0],xe,Dn[1]],re,Je),pt.quad([li[0],_e,li[1]],[fi[0],_e,fi[1]],[fi[0],xe,fi[1]],[li[0],xe,li[1]],Ue,Fn),M.quad([Dn[0],xe,Dn[1]],[Vn[0],xe,Vn[1]],[fi[0],xe,fi[1]],[li[0],xe,li[1]],[0,1,0],Je,[Dn,Vn,fi,li])},bn=(Qe,ln)=>{let _e=En(te,ee,Qe),xe=En(te,ee,ln);rn[o].push([_e[0],_e[1],xe[0],xe[1]])};if(!In){ai(0,1,d,d+V,K,ct%2?Et:zt,!1),bn(0,1);continue}let Ve=d+(In===2?Math.min(2.7,V*.8):V-.55),Gn=d+(In===2?.12:.95),ri=Math.min(.12,.3/je),Li=ct===yt?[.5-Math.min(.3,.75/je),.5+Math.min(.3,.75/je)]:null;ai(0,ri,d,Ve,K,Et,!0),ai(1-ri,1,d,Ve,K,Et,!0);let Yi=Math.min(d+V,Ve+1.05);ai(0,1,Ve,Yi,In===2&&c.r[0]?ki:K,Et,!0),d+V+(z?0:.28)>Yi&&ai(0,1,Yi,d+V+(z?0:.28),K,Et,!0);let Bi=(Qe,ln)=>{ai(Qe,ln,d,Gn,In===2?ki:K,Et,!0);let _e=En(te,ee,Qe),xe=En(te,ee,ln);A.quad([_e[0],Gn,_e[1]],[xe[0],Gn,xe[1]],[xe[0],Ve,xe[1]],[_e[0],Ve,_e[1]],re,Ye);let Je=Math.max(1,Math.round((ln-Qe)*je/1.6));for(let Fn=0;Fn<=Je;Fn++){let hn=En(_e,xe,Fn/Je);M.box(hn[0],hn[1],.06,.1,Math.atan2(ee[1]-te[1],ee[0]-te[0]),Gn,Ve,ki)}bn(Qe,ln)};if(Li?(Bi(ri,Li[0]),Bi(Li[1],1-ri),bn(0,ri),bn(1-ri,1)):(Bi(ri,1-ri),bn(0,1)),c.r[0]&&In===2&&(ct===yt||je>3.5)){let Qe=Math.max(.4,Math.min(.85,d+V-Ve-.08)),ln=Math.min(je*.92,Qe*5.3),_e=ln/5.3,xe=En(te,ee,.5),Je=(ee[0]-te[0])/je*ln/2,Fn=(ee[1]-te[1])/je*ln/2,hn=re[0]*.08,Dn=re[2]*.08,Vn=Math.min(Ve+.06,d+V-_e);R.quad([xe[0]+Je+hn,Vn,xe[1]+Fn+Dn],[xe[0]-Je+hn,Vn,xe[1]-Fn+Dn],[xe[0]-Je+hn,Vn+_e,xe[1]-Fn+Dn],[xe[0]+Je+hn,Vn+_e,xe[1]+Fn+Dn],re,Ye,Se(ve.get(c.r[0]))),M.box(xe[0]+re[0]*.035,xe[1]+re[2]*.035,ln+.08,.07,Math.atan2(ee[1]-te[1],ee[0]-te[0]),Vn-.04,Vn+_e+.04,ki),Ct.box(xe[0]+re[0]*.2,xe[1]+re[2]*.2,ln*.9,.05,Math.atan2(ee[1]-te[1],ee[0]-te[0]),Vn+_e+.06,Vn+_e+.1,Aa)}}let Ht=(c.bb[2]-c.bb[0])*r,kt=(c.bb[3]-c.bb[1])*r,oe=Ut.map((ct,Ft)=>Ft%2?m(ct):g(ct)),ie=(ct,Ft,he,te,ee)=>{let De=Math.cos(he),vn=Math.sin(he);return[[-1,-1],[1,-1],[1,1],[-1,1],[0,1],[0,-1],[1,0],[-1,0]].every(re=>Ui(oe,g(ct+re[0]*te*De-re[1]*ee*vn),m(Ft+re[0]*te*vn+re[1]*ee*De)))},wt=Dl(c.r[0]||"",rt);if(c.r[0]){let ct=yt>=0?[(x[yt*2]+x[(yt+1)%E*2])/2,(x[yt*2+1]+x[(yt+1)%E*2+1])/2,bt[yt][0],bt[yt][1]]:[f(c.x),u(c.y),0,1],Ft=Math.atan2(ct[2],-ct[3]),he=[[ct[0],ct[1],1.5],[ct[0]-ct[2]*1.5,ct[1]-ct[3]*1.5,.9]],te=[],ee=Dt[o].length,De=(Qe,ln,_e,xe,Je,Fn,hn,Dn)=>{let Vn=Math.hypot(Je,Fn);if(!ie(ln,_e,xe,Je+.12,Fn+.12)||ze(o,ln,_e,Math.max(Je,Fn)))return!1;if(Dn){let ui=Math.cos(xe),ia=Math.sin(xe);for(let sa of he){let ss=sa[0]-ln,Nr=sa[1]-_e,pr=Math.max(0,Math.abs(ss*ui+Nr*ia)-Je),Na=Math.max(0,Math.abs(-ss*ia+Nr*ui)-Fn);if(Math.hypot(pr,Na)<sa[2]+.55)return!1}te.push([ln,_e,Vn])}else{if(he.some(ui=>Math.hypot(ui[0]-ln,ui[1]-_e)<ui[2]+Vn*.92)||te.some(ui=>Math.hypot(ui[0]-ln,ui[1]-_e)<ui[2]+Vn*.92))return!1;he.push([ln,_e,Vn])}B.push([Qe,ln,d+.05,_e,xe,hn??Cn(),c.i]);let li=Math.cos(xe),fi=Math.sin(xe),is=Math.max(1,Math.round(Je/Fn));for(let ui=0;ui<is;ui++){let ia=is===1?0:-Je+Fn+(Je-Fn)*2*ui/(is-1);Dt[o].push([ln+ia*li,_e+ia*fi,Math.min(Fn,Je)*.95])}return!0},vn=.3,re=Math.ceil(Ht/vn),Ue=Math.ceil(kt/vn),je=f(c.bb[0]),In=u(c.bb[1]),En=null,ai=-1,bn=()=>{if(!En){En=new Uint8Array(re*Ue);let hn=9;for(let Dn=0;Dn<re*Ue;Dn++){let Vn=je+(Dn%re+.5)*vn,li=In+((Dn/re|0)+.5)*vn;if(!ie(Vn,li,0,.24,.24))continue;En[Dn]=1;let fi=Math.hypot(Vn-ct[0]+ct[2]*.6,li-ct[1]+ct[3]*.6);fi<hn&&(hn=fi,ai=Dn)}}if(ai<0)return!0;let Qe=En.slice();for(let hn=ee;hn<Dt[o].length;hn++){let[Dn,Vn,li]=Dt[o][hn],fi=li+.34;for(let is=Math.max(0,Math.floor((Dn-fi-je)/vn));is<=Math.min(re-1,(Dn+fi-je)/vn);is++)for(let ui=Math.max(0,Math.floor((Vn-fi-In)/vn));ui<=Math.min(Ue-1,(Vn+fi-In)/vn);ui++)Math.hypot(je+(is+.5)*vn-Dn,In+(ui+.5)*vn-Vn)<fi&&(Qe[ui*re+is]=0)}if(!Qe[ai])return!1;let ln=0;for(let hn=0;hn<Qe.length;hn++)ln+=Qe[hn];let _e=bn.st&&bn.st.length>=Qe.length?bn.st:bn.st=new Int32Array(Qe.length),xe=hn=>{Qe[hn]=0,Fn++,_e[Je++]=hn},Je=0,Fn=0;for(xe(ai);Je;){let hn=_e[--Je],Dn=hn%re;Dn&&Qe[hn-1]&&xe(hn-1),Dn<re-1&&Qe[hn+1]&&xe(hn+1),hn>=re&&Qe[hn-re]&&xe(hn-re),hn+re<Qe.length&&Qe[hn+re]&&xe(hn+re)}return Fn>ln*.93},Ve=(...Qe)=>{let ln=[B.length,Dt[o].length,he.length,te.length];return De(...Qe)?yt>=0&&Ht*kt<320&&!bn()?(B.length=ln[0],Dt[o].length=ln[1],he.length=ln[2],te.length=ln[3],!1):!0:!1},Gn=wt.till||"till",ri=Qe=>{if(wt.mid&&!wt.till&&!wt.back&&bo.some(_e=>_e[1]===wt))return!0;let ln=wt.back||"rack";return Ve(ln,ct[0]-ct[2]*Qe,ct[1]-ct[3]*Qe,Ft+Math.PI,1.15,ln==="fridge"?.36:.2)?(Ve(Gn,ct[0]-ct[2]*(Qe-1.42),ct[1]-ct[3]*(Qe-1.42),Ft,...lr[Gn]),!0):!1};if(c.kiosk)Ve(Gn==="rates"?"rates":"till",f(c.x),u(c.y),Ft,.8,.3);else{let Qe=0;for(;Qe<24&&Ui(oe,g(ct[0]-ct[2]*(Qe+.5)),m(ct[1]-ct[3]*(Qe+.5)));)Qe+=.25;for(let _e of[Qe-.45]){if(!(_e>Qe-1&&Yt.some((xe,Je)=>xe&&Math.abs((ct[0]-ct[2]*Qe-x[Je*2])*bt[Je][0]+(ct[1]-ct[3]*Qe-x[Je*2+1])*bt[Je][1])<.5))&&ri(_e))break;{let xe=!1;for(let Je of[.75,.6,.45])xe||(xe=Ve(Gn,ct[0]-ct[2]*Qe*Je,ct[1]-ct[3]*Qe*Je,Ft,...lr[Gn]));for(let Je of[.85,.7,.5,.3])for(let Fn of[0,-1.4,1.4,-2.4,2.4])for(let hn of[Gn,"till"])for(let Dn of[Ft,Ft+Math.PI/2,Ft-Math.PI/2])xe||(xe=Ve(hn,ct[0]-ct[2]*Qe*Je-ct[3]*Fn,ct[1]-ct[3]*Qe*Je+ct[2]*Fn,Dn,...lr[hn]))}}let ln=Ht*kt>260;if(ln&&wt.rows)for(let _e of[-6,-3.2,3.2,6,8.8])Ve(Gn,ct[0]-ct[2]*3.6-ct[3]*_e,ct[1]-ct[3]*3.6+ct[2]*_e,Ft+(Gn==="belt"?Math.PI/2:0),...lr[Gn]);if(wt.door)for(let _e of[-2.7,2.7])for(let xe of[2.4,3.7])Ve(wt.door,ct[0]-ct[2]*xe-ct[3]*_e,ct[1]-ct[3]*xe+ct[2]*_e,Ft+Math.PI,1,.4);for(let _e=0;_e<E;_e++)if(!Yt[_e])for(let xe=1.2;xe<ge[_e]-1.1;xe+=2.3){if(Cn()<(rt==="desk"&&wt===Ar.desk?.3:.06))continue;let Je=wt.wall[(xe/2.3+_e+nt|0)%wt.wall.length],[Fn,hn]=Nl[Je]||[1,.24],Dn=_e*2,Vn=(_e+1)%E*2,li=xe/ge[_e],fi=x[Dn]+(x[Vn]-x[Dn])*li-bt[_e][0]*(hn+.24),is=x[Dn+1]+(x[Vn+1]-x[Dn+1])*li-bt[_e][1]*(hn+.24),ui=Math.atan2(-bt[_e][1],-bt[_e][0])-Math.PI/2;Ve(Je,fi,is,ui,Fn,hn)}if(wt.rows){let _e=Math.cos(Ft),xe=Math.sin(Ft),Je=Math.hypot(Ht,kt)/2,Fn=(f(c.bb[0])+f(c.bb[2]))/2,hn=(u(c.bb[1])+u(c.bb[3]))/2,Dn=ln?3:2,Vn=0;for(let li=-Math.ceil(Je/wt.rows)*wt.rows,fi=0;li<Je;li+=wt.rows,fi++){let is=wt.mid[fi%wt.mid.length],[ui,ia]=lr[is],sa=ui*2+(is==="aisle"||is==="books2"?.04:.75);for(let ss=-Je,Nr=0;ss<Je;ss+=sa,Nr++){if(Nr%(Dn+1)===Dn&&sa<ui*2+.5){if(ss-=sa-1.7,wt.bays){let pr=Fn+(ss+.9)*_e-li*xe,Na=hn+(ss+.9)*xe+li*_e;fi%3===1&&ie(pr,Na,Ft,.5,.5)&&he.every(Sf=>Math.hypot(Sf[0]-pr,Sf[1]-Na)>Sf[2]+.9)&&(B.push(["pillar",pr,d+.05,Na,Ft,Cn(),c.i,V]),Dt[o].push([pr,Na,.4]))}continue}Vn<420&&Ve(is,Fn+ss*_e-li*xe,hn+ss*xe+li*_e,Ft,ui,ia,null,1)&&Vn++}if(wt.bays&&fi%2)for(let ss=-Je;ss<Je;ss+=2.6){let Nr=Fn+ss*_e-(li+wt.rows/2)*xe,pr=hn+ss*xe+(li+wt.rows/2)*_e;ie(Nr,pr,Ft,1.3,.1)&&B.push(["bay",Nr,d+.05,pr,Ft,Cn(),c.i])}}}else for(let _e=0,xe=0,Je=Math.min(ln?44:16,Ht*kt/7);_e<Je*9&&xe<Je;_e++){let Fn=wt.mid[xe%wt.mid.length],hn=lr[Fn],Dn=f(c.bb[0])+Cn()*Ht,Vn=u(c.bb[1])+Cn()*kt;Ve(Fn,Dn,Vn,Ft+(rt==="food"&&Cn()<.5?Math.PI/2:0),hn[0],hn[1])&&xe++}if(rt==="food"&&yt>=0&&o>1)for(let _e of[-2.6,2.6]){let xe=ct[0]+ct[2]*2.3-ct[3]*_e,Je=ct[1]+ct[3]*2.3+ct[2]*_e;zi(o,xe,Je,1.25)&&!dn(o,xe,Je)&&(B.push(["food",xe,d+.02,Je,Ft,Cn(),-1],...de(o,g(xe),m(Je))?[]:[["shade",xe,d,Je,0,Cn(),-1]]),Ge[o].push([xe,Je,1.5]),Dt[o].push([xe,Je,.5],[xe+Math.cos(Ft)*.8,Je+Math.sin(Ft)*.8,.3],[xe-Math.cos(Ft)*.8,Je-Math.sin(Ft)*.8,.3]))}}let Li=Math.cos(Ft),Yi=Math.sin(Ft),Bi=d+V-.03;for(let Qe=-40;Qe<=40;Qe+=3)for(let ln=-40;ln<=40;ln+=3){let _e=f(c.x)+Qe*Li-ln*Yi,xe=u(c.y)+Qe*Yi+ln*Li;_e<f(c.bb[0])||_e>f(c.bb[2])||xe<u(c.bb[1])||xe>u(c.bb[3])||!ie(_e,xe,Ft+Math.PI/2,.8,.25)||mt.box(_e,xe,1.3,.13,Ft+Math.PI/2,Bi-.05,Bi,Aa)}}if(c.r[0]){let ct=Ht>=kt*.9,Ft=ct?Ht:kt,he=ct?kt:Ht,te=Math.min(Ft*.94,he*.62*5.3),ee=te/5.3,De=f(c.x),vn=u(c.y),re=d+V+.2,Ue=ct?[[-te/2,ee/2],[te/2,ee/2],[te/2,-ee/2],[-te/2,-ee/2]]:[[ee/2,te/2],[ee/2,-te/2],[-ee/2,-te/2],[-ee/2,te/2]],je=Se(ve.get(c.r[0])),In=Ue.map(En=>[De+En[0],re,vn+En[1]]);it[ct?0:2].quad(...In,[0,1,0],Ye,je),it[ct?1:3].quad(...In,[0,1,0],Ye,[je[2],je[3],je[0],je[1]])}}if(s&&o<2){let c=b(ue[o][0][0]);for(let x=0;x<c.length;x+=2){let E=(x+2)%c.length,z=Math.hypot(c[E]-c[x],c[E+1]-c[x+1]),U=Math.max(1,Math.round(z/3)),V=[(c[E+1]-c[x+1])/z,0,(c[x]-c[E])/z];for(let K=0;K<U;K++){let rt=bt=>[c[x]+(c[E]-c[x])*bt-0,c[x+1]+(c[E+1]-c[x+1])*bt],nt=rt(K/U),st=rt((K+1)/U),Et=rt((K+.5)/U);if(s.city&&o===0&&[[965,815],[100,740],[560,1520]].some(bt=>Math.hypot(Et[0]-f(bt[0]),Et[1]-u(bt[1]))<4.5)||[-1.5,1.5].some(bt=>ye(o,g(Et[0]+V[0]*bt),m(Et[1]+V[2]*bt))))continue;let zt=Math.atan2(st[1]-nt[1],st[0]-nt[0]);M.box(Et[0],Et[1],z/U,.2,zt,d,d+1.1,Ws),M.box(nt[0],nt[1],.5,.5,zt,d,y[o+1]-.28,Ws);for(let bt=0;bt<5;bt++)M.box(Et[0],Et[1],z/U,.06,zt,d+1.5+bt*.52,d+1.62+bt*.52,p("#a08a6c"));rn[o].push([nt[0],nt[1],st[0],st[1]])}}}if(s){let c=b(ue[o].map(nt=>nt[0]).flat()),x=c.filter((nt,st)=>!(st%2)),E=c.filter((nt,st)=>st%2),z=Math.min(...x),U=Math.max(...x),V=Math.min(...E),K=Math.max(...E),rt=o<2?8:5.2;for(let nt=z+4;nt<U;nt+=rt)for(let st=V+4;st<K;st+=rt){let Et=de(o,g(nt),m(st));if(!Et||ye(o,g(nt),m(st))||!He(o,g(nt),m(st)))continue;o<2&&zi(o,nt,st,.8)&&(M.box(nt,st,.62,.62,0,d,Et-.28,p("#cfcdc7")),M.box(nt,st,.66,.66,0,d+.1,d+1.2,p("#d9b23c")),Ge[o].push([nt,st,.7]),Dt[o].push([nt,st,.44]));let zt=nt+(o<2?rt/2:0);de(o,g(zt),m(st))===Et&&!ye(o,g(zt),m(st))&&!ze(o,zt,st,.8)&&Ci(zt,st,.8).every(bt=>de(o,g(bt[0]),m(bt[1]))===Et&&!ye(o,g(bt[0]),m(bt[1])))&&([-1,1].every(bt=>de(o,g(zt+bt*rt*.5),m(st))===Et&&!ye(o,g(zt+bt*rt*.5),m(st)))&&(M.box(zt,st+.16,rt,.045,0,Et-.43,Et-.385,p("#4a4f52")),!ze(o,zt,st+1.3,.6)&&[-1,1].every(bt=>!ye(o,g(zt+bt*rt*.5),m(st+1.3))&&de(o,g(zt+bt*rt*.5),m(st+1.3))===Et)&&(M.box(zt,st+1.3,rt,.1,0,Et-.52,Et-.42,p(o<2?"#b23a2c":"#8d9295")),M.box(zt,st+1.3,.05,.05,0,Et-.6,Et-.52,p("#c9ccce")),M.box(zt+rt*.3,st+1.3,.03,.03,0,Et-.42,Et-.28,p("#4a4f52")),o>1&&M.box(zt,st+1.48,rt,.06,0,Et-.49,Et-.43,p("#5b6063")))),Ct.box(zt,st,1.3,.14,o<2?Math.PI/2:0,Et-.36,Et-.29,Aa),ht[o].push([zt,st]))}}for(let c of e.levels[o].pins){let x=c[3]||"",E=f(c[1]),z=u(c[2]);if(!(c[0]==="lift"&&s)){if(c[0]==="lift"){let U=Math.max(2.9,(y[o+1]||L)-d-.3);M.box(E,z,2.3,2.3,0,d,d+U,p("#8f979b"));for(let V of[-1,1])for(let K of[-.42,.42])M.box(E+K,z+V*1.17,.8,.05,0,d+.02,d+2.2,p("#cfd6d9"));rn[o].push([E-1.15,z-1.15,E+1.15,z-1.15],[E+1.15,z-1.15,E+1.15,z+1.15],[E+1.15,z+1.15,E-1.15,z+1.15],[E-1.15,z+1.15,E-1.15,z-1.15])}else if(!/escal|travel/i.test(x)){M.box(E,z,.08,.08,0,d,d+2.3,ki);let U=p(c[0]==="exit"?"#0f8a5f":c[0]==="wc"?"#1f6fd1":"#2b6f8f");if(M.box(E,z,.8,.06,0,d+2.2,d+2.9,U),M.box(E,z,.06,.8,0,d+2.2,d+2.9,U),c[0]==="stairs")for(let V=0;V<7;V++)M.box(E+1+V*.32,z,.32,1.5,0,d,d+.18*(V+1),Ws)}}}for(let c of $r.filter(x=>x.l===o)){let x=(de(o,g(c.x),m(c.z))||d+3.4)-.28,E=p("#3f464a"),z=p("#c3cacd"),U=p("#dcdad4");for(let rt of[-1,1]){M.box(c.x+rt*.95,c.z,.4,2.3,0,d,x,U),pt.box(c.x+rt*.742,c.z,.02,2.2,0,d+.06,d+2.15,p("#a9b2b6"));let nt=c.z+rt*1.155;for(let st of[-.79,.79])pt.box(c.x+st,nt,.1,.06,0,d,d+2.2,z);pt.box(c.x,nt,1.68,.06,0,d+2.15,d+2.26,z),pt.box(c.x+.98,nt+rt*.01,.16,.04,0,d+.95,d+1.35,E),mt.box(c.x+.98,nt+rt*.035,.07,.012,0,d+1.18,d+1.25,p("#ffcf7a")),mt.box(c.x+.98,nt+rt*.035,.07,.012,0,d+1.05,d+1.12,p("#ffcf7a")),jt(o,["lift","Lift","Level "+e.levels[o].name],c.x,d+2.3,c.z+rt*1.2,1.7,rt>0?0:Math.PI),J.push([o,c.x,d+.04,c.z+rt*1.13,rt,"l"+c.id,[c.x-.745,c.z+rt*1.13,c.x+.745,c.z+rt*1.13]]),Ot.push({k:"lift",id:"l"+c.id,l:o,x:c.x,z:c.z+rt*1.75,cx:c.x,cz:c.z,side:rt,name:"Lift"})}for(let rt of[-1,1])M.box(c.x,c.z+rt*1.09,1.52,.12,0,d+2.18,x,U);let V=1.15,K=.745;for(let rt of[-1,1])rn[o].push([c.x+rt*V,c.z-V,c.x+rt*V,c.z+V],[c.x+rt*K,c.z-V,c.x+rt*K,c.z+V],[c.x+rt*K,c.z-V,c.x+rt*V,c.z-V],[c.x+rt*K,c.z+V,c.x+rt*V,c.z+V])}{let c=j.mesh(It.vine,!0,!0);c&&_.add(c);let x=Q.mesh(It.net,!1,!1);x&&(x.renderOrder=2,_.add(x));let E=pt.mesh(Le(It.plain,o),!1,!0);E&&_.add(E);let z=mt.mesh(It.glow,!1,!1);z&&_.lid.add(z);let U=Ct.mesh(It.glow,!1,!1);U&&_.lid.add(U)}Pt[o].push(...ut),_.add(...[M.mesh(Le(It.wall,o)),...Object.entries(w).map(([c,x])=>x.mesh(Le(It[c],o),!1)),R.mesh(Rn,!1,!1)].filter(Boolean));let gt=A.mesh(It.glass,!1,!1);gt&&(gt.renderOrder=3,_.add(gt));let Bt=$.mesh(It.wall);Bt&&_.lid.add(Bt),it.forEach((c,x)=>{let E=c.mesh(Zn,!1,!1);E&&(E.renderOrder=4,E.way=x,An.push(E),_.tags.add(E))});let me=[],T=(c,x,E,z,U,V,K,rt)=>{let nt=Math.cos(c[4]),st=Math.sin(c[4]);me.push([c[1]+x*nt-z*st,c[2]+E+V/2,c[3]+x*st+z*nt,c[4],U,V,K,rt])},Kt=(c,x)=>x[c[5]*x.length|0],Xt=["#8a5a35","#b98a5b","#6b4a33"],Me=[],Ae=[],Ne=[],ne=(...c)=>{T(...c),Me.push(me.pop())},Mn=["#c46a60","#e2bd74","#6f9dc0","#86ae84","#f1eadd","#97829f","#56636a","#dda9ba","#dd9a68","#d9d5cb","#8fb7b4","#b98f6f"],at=(c,x)=>Mn[(c[5]*9973+x*7+(x*x>>2)|0)%12],Z=D?4:5,N=(c,x,E,z,U,V,K)=>{let rt=/^book/.test(c[0])?Ae:Ne;for(let nt=0;nt<E;nt++)T(c,-x/2+(nt+.5)*x/E,z,V,x/E*.9,U*(.7+(c[5]*97+nt*5)%1*.3),K,at(c,nt+(z*7|0))),rt.push(me.pop())},Y=(c,x,E,z,U)=>{T(c,x,.4,E,.44,.06,.44,z);for(let V of[-.17,.17])T(c,x+V,0,E,.035,.4,.36,"#4a4440");U&&T(c,x+(U===1?.2:U===2?-.2:0),.46,E+(U===3?.2:U===4?-.2:0),U<3?.05:.44,.45,U<3?.44:.05,z)},X={books(c){T(c,0,0,-.16,2.2,2.7,.05,"#5d4330");for(let x of[-1.08,1.08])T(c,x,0,0,.05,2.7,.34,"#6f5138");for(let x=0;x<7;x++)T(c,0,.06+x*.38,0,2.15,.03,.32,"#7d5c40"),N(c,2.08,Z+1,.09+x*.38,.29,.02,.22)},books2(c){T(c,0,0,0,2.3,.1,.7,"#4a3627"),T(c,0,.1,0,2.3,1.5,.04,"#5d4330");for(let x of[-1.13,1.13])T(c,x,0,0,.05,1.62,.7,"#6f5138");for(let x=0;x<4;x++){T(c,0,.1+x*.38,0,2.24,.03,.66,"#7d5c40");for(let E of[-.18,.18])N([...c.slice(0,5),(c[5]+E+1)%1],2.16,Z,.13+x*.38,.28,E,.24)}},aisle(c){T(c,0,0,0,2.4,.14,.8,"#dcdcd8"),T(c,0,.14,0,2.4,1.55,.05,"#e8e8e4");for(let x=0;x<4;x++){T(c,0,.14+x*.4,0,2.4,.03,.76,"#c9ccce");for(let E of[-.2,.2])N([...c.slice(0,5),(c[5]+E+1)%1],2.34,Z,.17+x*.4,.3,E,.3)}},aisle1(c){T(c,0,0,-.18,2.2,2.3,.05,"#e8e8e4");for(let x=0;x<5;x++)T(c,0,.1+x*.45,0,2.2,.03,.36,"#c9ccce"),N(c,2.14,Z,.13+x*.45,.34,.02,.28)},cosmetic(c){T(c,0,0,-.16,2.2,2.3,.05,"#f7f7f5"),ne(c,0,2.15,0,2.2,.14,.3,"#fff4dc");for(let x=0;x<5;x++){T(c,0,.1+x*.42,0,2.2,.03,.32,"#e3e6e6");for(let E=0;E<Z+2;E++)T(c,-.95+E*1.9/(Z+1),.13+x*.42,.02,.15,.16+(E*3+x)%3*.05,.16,["#ffffff","#d98aa8","#7fc0c4","#e9d9a8","#8f7ab8","#f0b7a0"][(E+x*2+(c[5]*6|0))%6])}},fridge(c){T(c,0,0,-.05,2.16,2.2,.6,"#3c4448"),ne(c,0,.22,.252,2.04,1.85,.02,"#d9ecf2");for(let x=0;x<4;x++){T(c,0,.24+x*.46,.27,2.04,.03,.05,"#9fb0b6");for(let E=0;E<Z+3;E++)T(c,-.92+E*1.84/(Z+2),.27+x*.46,.285,.13,.28,.05,at(c,E+x*4))}for(let x of[-1.02,-.34,.34,1.02])T(c,x,.2,.33,.04,1.88,.04,"#22282b")},produce(c){T(c,0,0,0,2,.62,.78,"#7a5a3c");for(let x=0;x<4;x++){T(c,-.75+x*.5,.62,.08,.46,.1,.6,"#a9805a");for(let E=0;E<4;E++)T(c,-.84+x*.5+(E&1)*.18,.72,-.06+(E>>1)*.24,.15,.1,.18,["#d23c2e","#f0a32b","#6fae3f","#e8d24a","#8a3f7a","#e6772e"][(x+(c[5]*6|0))%6])}},belt(c){T(c,0,0,0,2.6,.82,.6,"#e4e4df"),T(c,-.4,.82,0,1.6,.03,.46,"#26292b"),T(c,.8,.82,0,.5,.4,.36,"#33393c"),ne(c,.8,1.24,.1,.36,.26,.03,"#bfe3f2"),T(c,1.2,0,-.2,.06,2.1,.06,"#8a9094"),ne(c,1.2,2.1,-.2,.3,.3,.1,"#7ddc8b"),N(c,1,3,.85,.16,0,.2)},bar(c){let x=Kt(c,["#8a5a35","#2f3a3f","#d9d2c4","#a8553f"]);T(c,0,0,0,2.9,1.05,.6,x),T(c,0,1.05,0,3,.06,.7,"#efece4"),T(c,1,1.11,0,.36,.3,.06,"#1b2024"),T(c,.3,1.11,0,.3,.24,.3,"#d9dde0");for(let E=0;E<4;E++)T(c,-1.2+E*.22,1.11,-.1,.09,.17,.09,E&1?"#efe6d6":"#c9a882");for(let E=0;E<3;E++){T(c,-1+E,2.25,.55,.96,.56,.05,"#1f2426"),ne(c,-1+E,2.29,.52,.88,.48,.02,["#fff0cf","#ffe3b0","#f7f3e6"][E]);for(let z=0;z<3;z++)T(c,-1.2+E+z*.2,2.5,.505,.14,.16,.01,at(c,E*3+z))}},cakes(c){T(c,0,0,0,2.9,.5,.7,"#7a5a3c"),ne(c,0,.5,.2,2.8,.8,.02,"#fff0d2"),T(c,0,1.3,0,2.9,.05,.7,"#efece4");for(let x=0;x<2;x++){T(c,0,.52+x*.38,-.05,2.8,.03,.5,"#cfd8da");for(let E=0;E<8;E++)T(c,-1.22+E*.35,.55+x*.38,-.12,.22,.13,.22,["#f3d9b0","#8a4a2c","#f0a7b4","#fff4e2","#c9473f"][(E+x*2+(c[5]*5|0))%5])}},brew(c){T(c,0,0,0,2.2,.95,.4,"#6b4a33"),T(c,0,.95,0,2.26,.05,.44,"#e8e4da"),T(c,-.5,1,0,.8,.45,.36,"#b9c0c4"),T(c,-.5,1.05,.19,.6,.1,.04,"#2b2f32"),T(c,.35,1,0,.24,.5,.28,"#2b2f32"),T(c,.75,1,0,.24,.55,.28,"#c9473f");for(let x of[1.75,2.1]){T(c,0,x,-.05,2.2,.04,.26,"#8a5a35");for(let E=0;E<7;E++)T(c,-.93+E*.31,x+.04,-.05,.11,.15,.11,E%3?"#efe6d6":"#a8553f")}},fryer(c){T(c,0,0,0,2.2,.95,.4,"#aeb5b9"),T(c,0,1.7,0,2.2,.5,.4,"#c3c9cc");for(let x=0;x<3;x++)T(c,-.7+x*.5,.95,0,.4,.14,.3,"#d9a13c");ne(c,.75,.98,.1,.5,.35,.04,"#ffb35a")},drinks(c){T(c,0,0,-.1,2.2,2.3,.2,"#4a4f52");for(let x=0;x<5;x++)T(c,0,.3+x*.4,.06,2.16,.03,.2,"#c9ccce"),N(c,2.1,Z+2,.33+x*.4,.26,.06,.14)},stall(c){let x=at(c,3);T(c,0,0,.3,2.1,1,.5,x),T(c,0,1,.3,2.16,.05,.56,"#efece4"),T(c,0,0,-.6,2.1,2.7,.08,"#e4ddd0"),T(c,0,2.35,.2,2.16,.42,.1,x),ne(c,0,2.42,.262,1.9,.28,.02,"#fff3d6"),T(c,-.5,1.05,.25,.7,.3,.36,"#aeb5b9"),T(c,.5,0,-.35,.8,.95,.4,"#aeb5b9"),N(c,.9,3,1.7,.3,-.5,.06)},long(c){T(c,0,.72,0,2.4,.05,.8,"#d9c7a8");for(let x of[-1,1])T(c,x,0,0,.08,.72,.6,"#555");for(let x of[-.8,0,.8])for(let E of[-.68,.68])Y(c,x,E,"#c9473f",E>0?3:4)},booth(c){let x=Kt(c,["#8a3f35","#3f5a4c","#a8553f","#4a5568"]);for(let E of[-1,1])T(c,0,0,E*.68,1.3,.45,.46,x),T(c,0,.45,E*.88,1.3,.65,.1,x);T(c,0,.7,0,1.2,.05,.62,Kt(c,Xt)),T(c,0,0,0,.1,.7,.1,"#333"),T(c,.35,.75,0,.12,.16,.12,"#c9473f")},round(c){let x=Kt(c,["#efece4","#b98a5b","#3a3f42"]);for(let E of[0,.393,.785,1.178])T([...c.slice(0,4),c[4]+E,c[5]],0,.7,0,.62,.04,.62,x);T(c,0,0,0,.07,.7,.07,"#333"),T(c,0,0,0,.4,.03,.4,"#333"),Y(c,-.52,0,Kt(c,["#c79a55","#5c7a5a","#d9d2c4"]),2),Y(c,.52,0,Kt(c,["#c79a55","#5c7a5a","#d9d2c4"]),1),T(c,.12,.74,.05,.08,.11,.08,"#fff")},shelfy(c){T(c,0,0,0,2,.85,.4,"#a9805a");for(let x of[1.35,1.8]){T(c,0,x,-.08,2,.04,.26,"#8a5a35");for(let E=0;E<5;E++)T(c,-.8+E*.4,x+.04,-.08,.15,.18,.15,E%2?"#5a7f52":at(c,E))}},bread(c){T(c,0,0,0,2,1.9,.06,"#a9805a");for(let x=0;x<4;x++){T(c,0,.4+x*.42,.14,2,.04,.34,"#8a5a35");for(let E=0;E<6;E++)T(c,-.8+E*.32,.44+x*.42,.14,.24,.12,.2,E%2?"#d9a05a":"#b9783a")}},games(c){T(c,0,0,-.14,2.2,2.3,.05,"#4a3627");for(let x=0;x<6;x++){T(c,0,.06+x*.38,0,2.2,.03,.3,"#7d5c40");for(let E=0;E<5;E++)T(c,-.86+E*.43,.09+x*.38,0,.38,.09,.26,at(c,E+x)),T(c,-.86+E*.43,.18+x*.38,0,.36,.08,.25,at(c,E+x*3+2))}},play(c){T(c,0,.7,0,1.1,.05,1.1,"#8a5a35"),T(c,0,0,0,.12,.7,.12,"#333"),T(c,0,.75,0,.6,.015,.6,"#efe6d6");for(let x=0;x<6;x++)T(c,-.2+x%3*.2,.765,-.15+(x>>1)*.15,.05,.05,.05,at(c,x));T(c,.38,.75,.3,.12,.02,.18,"#c9473f"),Y(c,-.8,0,"#3f5a4c",2),Y(c,.8,0,"#3f5a4c",1),Y(c,0,.8,"#c79a55",3),Y(c,0,-.8,"#c79a55",4)},pipe(c){T(c,0,.35,0,.7,.04,.7,"#4a3627"),T(c,0,0,0,.3,.35,.3,"#333"),T(c,0,.39,0,.16,.18,.16,"#3f7fb5"),T(c,0,.57,0,.05,.4,.05,"#c79a55"),T(c,0,.97,0,.12,.05,.12,"#c9473f");for(let x of[-1,1])T(c,x*.75,0,0,.4,.38,1.1,"#7a2f35"),T(c,x*.92,.38,0,.1,.35,1.1,"#7a2f35")},pc(c){T(c,0,.72,-.35,1.3,.05,.6,"#22262b");for(let x of[-.6,.6])T(c,x,0,-.35,.05,.72,.5,"#333");T(c,0,.85,-.5,.75,.42,.04,"#111"),ne(c,0,.88,-.475,.7,.36,.01,Kt(c,["#6ac7ff","#b48cff","#7dffb0","#ff9a7a"])),ne(c,0,.77,-.2,.42,.02,.14,"#ff5fa8"),T(c,.5,.1,-.35,.2,.45,.4,"#111"),T(c,0,.42,.3,.5,.1,.5,"#1b1e22"),T(c,0,.5,.54,.48,.8,.1,Kt(c,["#c9473f","#3f7fb5","#5a9a5a"])),T(c,0,0,.3,.08,.42,.08,"#444")},specs(c){T(c,0,0,-.14,2.2,2.4,.06,"#f3f1ec"),T(c,0,0,.02,2.2,.6,.34,"#d8c3a0"),ne(c,0,2.3,0,2.1,.08,.2,"#fff4dc");for(let x=0;x<6;x++){T(c,0,.78+x*.25,-.05,2,.015,.16,"#dfe6e8");for(let E=0;E<6;E++)for(let z of[-.055,.055])T(c,-.82+E*.33+z,.8+x*.25,0,.09,.06,.02,["#1b1e22","#7a4a2c","#b03a3a","#33507a"][(E+x)%4])}},case(c){T(c,0,0,0,1.8,.6,.6,"#e4ddd0"),ne(c,0,.62,0,1.7,.02,.5,"#fff6e2");for(let x of[-.88,.88])T(c,x,.6,0,.03,.36,.6,"#b9c4c8");T(c,0,.96,0,1.82,.03,.62,"#cfe0e6");for(let x=0;x<7;x++)T(c,-.72+x*.24,.64,0,.12,.05,.1,at(c,x))},mirror(c){T(c,0,0,0,.5,.05,.4,"#333"),T(c,0,0,-.05,.06,.8,.06,"#333"),T(c,0,.7,0,.56,1.05,.04,"#8a5a35"),T(c,0,.75,.03,.48,.95,.02,"#dfeaf0")},gadget(c){T(c,0,0,-.14,2.2,2.3,.05,"#e9e9e6"),ne(c,0,1.5,-.09,1.5,.7,.02,Kt(c,["#8fc6ee","#f0c27a","#b7a5e8"]));for(let x=0;x<3;x++){T(c,0,.3+x*.4,0,2.2,.03,.28,"#c9a882");for(let E=0;E<6;E++)T(c,-.88+E*.35,.33+x*.4,0,.2,.24,.06,E%2?"#ffffff":"#33383b")}},phones(c){T(c,0,.8,0,2.2,.07,.9,"#d9b98c");for(let x of[-1,1])T(c,x,0,0,.08,.8,.8,"#c9a26f");for(let x=0;x<5;x++)for(let E of[-.25,.25])T(c,-.85+x*.42,.87,E,.1,.1,.05,"#ddd"),T(c,-.85+x*.42,.95,E,.1,.17,.02,"#111"),ne(c,-.85+x*.42,.96,E+(E>0?.013:-.013),.085,.15,.004,["#7ec8ff","#ffb27a","#c7a0ff"][x%3])},tread(c){T(c,0,.1,.15,.75,.12,1.5,"#1b1e22");for(let x of[-.38,.38])T(c,x,.1,.15,.06,.16,1.5,"#9aa2a6"),T(c,x,.2,-.6,.05,1.05,.06,"#9aa2a6"),T(c,x,.95,-.35,.05,.05,.5,"#33383b");T(c,0,1.15,-.62,.74,.34,.08,"#22262b"),ne(c,0,1.2,-.575,.4,.22,.01,"#7ec8ff")},dumb(c){for(let x=0;x<3;x++){T(c,0,.25+x*.38,0,2,.05,.34,"#33383b");for(let E=0;E<6;E++){T(c,-.8+E*.32,.33+x*.38,0,.05,.05,.3,"#b9c0c4");for(let z of[-.12,.12])T(c,-.8+E*.32,.3+x*.38,z,.15,.15,.09,"#1b1e22")}}for(let x of[-1,1])T(c,x,0,0,.06,1.2,.4,"#7a4aa8")},bench(c){T(c,0,.38,.1,.34,.1,1.15,"#1b1e22");for(let x of[-.35,.55])T(c,0,0,x,.3,.38,.06,"#8a9094");for(let x of[-.45,.45])T(c,x,0,-.4,.06,1.15,.06,"#8a9094");T(c,0,1.08,-.4,1.35,.035,.035,"#d3d9dc");for(let x of[-.6,.6])T(c,x,.9,-.4,.07,.4,.4,"#22262b")},press(c){for(let x of[-.8,.8])for(let E of[-.6,.6])T(c,x,0,E,.08,2.2,.08,"#5a3a8a");for(let x of[-.6,.6])T(c,0,2.15,x,1.68,.08,.08,"#5a3a8a");for(let x of[-.8,.8])T(c,x,2.15,0,.08,.08,1.28,"#5a3a8a");T(c,0,1.25,.5,1.8,.035,.035,"#d3d9dc");for(let x of[-.72,.72])T(c,x,1.05,.5,.08,.44,.44,"#22262b");T(c,0,0,0,1.5,.02,1.1,"#2b2f32")},mirrorw(c){T(c,0,.15,-.04,2.2,2.05,.04,"#8a9094"),T(c,0,.2,-.015,2.12,1.95,.02,"#cfdde3")},mat(c){T(c,0,0,0,.62,.015,1.8,Kt(c,["#7a9a8a","#a87a9a","#5f8fb0","#c79a55"])),T(c,0,.015,-.75,.16,.1,.16,"#e6dcc8")},crash(c){T(c,0,0,0,1.9,.32,1,Kt(c,["#c9473f","#3f7fb5","#e0a63a"])),T(c,0,.32,0,1.9,.02,1,"#efe6d6")},beamg(c){T(c,0,1.05,0,3.1,.15,.12,"#d9b98c");for(let x of[-1.2,1.2])T(c,x,0,0,.1,1.05,.08,"#3f7fb5"),T(c,x,0,0,.1,.06,.8,"#33383b")},vault(c){T(c,0,.25,0,.5,.75,1.1,"#a8553f"),T(c,0,0,0,.4,.25,.7,"#33383b"),T(c,0,0,.75,.9,.12,.1,"#d9b98c")},bag(c){T(c,0,.55,0,.34,1.25,.34,Kt(c,["#1b1e22","#a3242b"])),T(c,0,.9,0,.36,.1,.36,"#efe6d6"),T(c,0,1.8,0,.03,.8,.03,"#8a9094")},washer(c){for(let x of[-.5,.5])for(let E of[0,1.05])T(c,x,E,0,.94,1,.66,E?"#e9edee":"#dfe5e7"),T(c,x,E+.28,.335,.52,.52,.02,"#33383b"),ne(c,x,E+.36,.348,.36,.36,.01,"#a9d3e6"),T(c,x,E+.87,.335,.8,.08,.02,"#3f7fb5")},fold(c){T(c,0,.85,0,1.8,.05,.8,"#efece4");for(let x of[-.8,.8])T(c,x,0,0,.06,.85,.7,"#8a9094");for(let x=0;x<3;x++)T(c,-.5+x*.5,.9,0,.34,.1+x%2*.08,.3,at(c,x))},dent(c){T(c,0,.5,.1,.6,.12,1.5,"#5fa8a0"),T(c,0,.6,-.65,.5,.3,.12,"#5fa8a0"),T(c,0,0,.1,.4,.5,.6,"#e4e8e8"),T(c,.55,0,-.4,.08,1.9,.08,"#dfe5e7"),T(c,.25,1.85,-.35,.7,.06,.06,"#dfe5e7"),ne(c,0,1.76,-.35,.28,.06,.2,"#fff6dc"),T(c,-.6,.7,0,.4,.04,.3,"#cfd8da"),T(c,-.6,0,0,.06,.7,.06,"#cfd8da")},dialysis(c){T(c,-.15,.35,.1,.7,.16,1.3,"#6f94a8"),T(c,-.15,.45,-.5,.7,.65,.14,"#6f94a8"),T(c,-.15,0,.1,.6,.35,.9,"#5a6a72"),T(c,.5,0,-.3,.4,1.35,.4,"#e9edee"),ne(c,.5,1.08,-.09,.28,.2,.01,"#8fdc9a")},bed(c){T(c,0,.55,0,.75,.12,1.9,"#dfe7e9"),T(c,0,.67,-.72,.5,.09,.32,"#ffffff");for(let x of[-.7,.7])T(c,0,0,x,.6,.55,.08,"#8a9094");T(c,0,.665,.35,.76,.02,1,"#a7c7cf")},wait(c){for(let x=0;x<4;x++)T(c,-.75+x*.5,.42,.05,.46,.06,.44,"#4f7f92"),T(c,-.75+x*.5,.5,-.17,.46,.42,.05,"#4f7f92");T(c,0,.2,0,2,.06,.08,"#8a9094")},cabinet(c){T(c,0,0,0,2,1.95,.38,Kt(c,["#e6e3da","#d0c2a8","#c5ccd0"]));for(let x=0;x<4;x++)T(c,-.75+x*.5,.06,.195,.47,1.83,.012,Kt(c,["#f0eee7","#dccfb6","#d5dbde"])),T(c,-.6+x*.5,.9,.21,.02,.18,.02,"#33383b");T(c,.5,1.95,0,.3,.25,.2,"#5a7f52")},cage(c){for(let x of[-.5,.5])for(let E of[.05,.95]){T(c,x,E,0,.94,.85,.6,"#aeb5b9"),T(c,x,E+.06,.305,.84,.72,.01,"#3a4043");for(let z=0;z<6;z++)T(c,x-.36+z*.145,E+.06,.315,.02,.72,.02,"#d3d9dc")}},wash(c){T(c,0,.35,.2,.55,.12,.7,"#22262a"),T(c,0,.45,.5,.55,.5,.12,"#22262a"),T(c,0,0,.2,.4,.35,.4,"#8a9094"),T(c,0,0,-.5,.5,.85,.4,"#2b2f32"),T(c,0,.85,-.45,.55,.12,.5,"#f3f5f5")},cubby(c){T(c,0,0,0,2,1.1,.36,"#d9b98c");for(let x=0;x<10;x++)T(c,-.8+x%5*.4,.08+(x/5|0)*.52,.185,.34,.42,.01,at(c,x));N(c,1.6,4,1.1,.22,0,.2)},board(c){T(c,0,.8,-.04,2,1.2,.05,"#a9805a"),T(c,0,.86,-.01,1.9,1.08,.02,"#f7faf9");for(let x=0;x<4;x++)T(c,-.5+(x&1)*.3,1.1+x*.18,.005,.7+x*37%5*.08,.025,.005,["#25407a","#a3242b","#2f6b3c"][x%3])},tiny(c){T(c,0,.46,0,.9,.05,.9,Kt(c,["#f4c63d","#7fc0c4","#e99a7a"])),T(c,0,0,0,.3,.46,.3,"#d9b98c");for(let[x,E,z]of[[-.62,0,0],[.62,0,1],[0,.62,2],[0,-.62,3]])T(c,x,.26,E,.3,.05,.3,at(c,z)),T(c,x*1.2,.3,E*1.2,x?.04:.3,.3,x?.3:.04,at(c,z)),T(c,x,0,E,.2,.26,.2,"#c9a26f");T(c,.15,.51,.1,.2,.01,.26,"#fff")},rug(c){for(let x=0;x<12;x++)T(c,-.75+x%4*.5,0,-.5+(x/4|0)*.5,.5,.014,.5,["#f4c63d","#e6772e","#5a9a5a","#3f7fb5","#d98aa8"][(x*2+(x/4|0))%5]);for(let x=0;x<5;x++)T(c,-.4+x*.17,.014,.1+x%2*.2,.13,.13*(1+x%2),.13,at(c,x))},guitar(c){T(c,0,.5,-.12,2.2,1.9,.05,"#7a5a3c");for(let x=0;x<5;x++){let E=["#b9783a","#1b1e22","#a3242b","#d9a05a","#3f7fb5"][x];T(c,-.8+x*.4,.8,-.04,.28,.3,.07,E),T(c,-.8+x*.4,1.08,-.04,.2,.22,.07,E),T(c,-.8+x*.4,1.3,-.04,.05,.6,.03,"#4a3627")}},piano(c){T(c,0,0,-.35,1.45,1.2,.35,"#1b1e22"),T(c,0,.68,-.08,1.45,.08,.3,"#1b1e22"),T(c,0,.76,-.05,1.25,.02,.16,"#f7f5ee");for(let x=0;x<9;x++)T(c,-.54+x*.135,.78,-.09,.05,.015,.09,"#111");T(c,0,0,.45,.75,.48,.32,"#3a2a20")},drum(c){T(c,0,.05,0,.5,.5,.4,"#a3242b");for(let[x,E,z]of[[-.45,.15,.5],[.45,.15,.45],[-.2,-.05,.75],[.2,-.05,.75]])T(c,x,z-.02,E,.3,.2,.3,"#a3242b"),T(c,x,z+.18,E,.3,.02,.3,"#f3f1ec");for(let x of[-.65,.65])T(c,x,0,-.2,.03,1.1,.03,"#8a9094"),T(c,x,1.1,-.2,.42,.02,.42,"#d9b23c")},shoot(c){T(c,0,0,-1,2.1,2.3,.04,Kt(c,["#e9e6df","#8fa7b0","#c9b39a"])),T(c,0,0,-.3,2.1,.012,1.4,Kt(c,["#e9e6df","#8fa7b0","#c9b39a"]));for(let x of[-1,1])T(c,x,0,.5,.04,1.7,.04,"#22262a"),T(c,x,1.65,.45,.5,.5,.16,"#22262a"),ne(c,x,1.69,.365,.42,.42,.01,"#fffaf0");T(c,0,0,1,.05,1.3,.05,"#22262a"),T(c,0,1.3,1,.16,.12,.2,"#111")},rail(c){T(c,0,1.45,0,1.5,.04,.04,"#2b2f32");for(let x of[-.74,.74])T(c,x,0,0,.04,1.45,.04,"#2b2f32"),T(c,x,0,0,.05,.04,.5,"#2b2f32");for(let x=0;x<9;x++)T(c,-.62+x*.155,.55+x%3*.08,0,.07,.88-x%3*.08,.42,["#efe6d6","#33507a","#a8553f","#5f7a68","#d9b9b0","#2b2f32","#c79a55"][(x+(c[5]*7|0))%7])},dummy(c){let x=Kt(c,["#a8553f","#33507a","#5f7a68","#d9b9b0"]);T(c,0,0,0,.45,.04,.45,"#d3d1cb"),T(c,0,.04,0,.06,.75,.06,"#8a9094"),T(c,0,.6,0,.4,.5,.26,x),T(c,0,1.05,0,.44,.42,.24,x),T(c,0,1.5,0,.16,.24,.18,"#efe6d6")},drape(c){T(c,0,2.35,0,2.2,.05,.05,"#5a3a22");for(let x=0;x<9;x++)T(c,-.96+x*.24,.1,x%2*.06,.22,2.26,.08,[["#a8553f","#c06a52"],["#5f7a68","#76917f"],["#d9c7a8","#c9b48f"],["#33507a","#48699a"]][c[5]*4|0][x%2])},gifts(c){T(c,0,0,-.12,2,2,.05,"#b98a5b");for(let x=0;x<4;x++){T(c,0,.2+x*.46,.02,2,.04,.32,"#d9b98c");for(let E=0;E<6;E++)T(c,-.8+E*.32,.24+x*.46,.02,.16+(E+x)%3*.05,.12+(E*3+x)%4*.06,.18,["#f0b7a0","#a7c7cf","#efe6d6","#c9d6a0","#d9b9d6","#e0a63a"][(E+x*2)%6])}},gifttable(c){T(c,0,.75,0,1.6,.05,.9,"#d9b98c");for(let x of[-.7,.7])T(c,x,0,0,.06,.75,.8,"#8a5a35");for(let x=0;x<8;x++)T(c,-.6+x%4*.4,.8,x>3?.22:-.22,.26,.05+x%3*.07,.2,["#f0b7a0","#a7c7cf","#efe6d6","#c9d6a0"][x%4])},table(c){T(c,0,.72,0,1.7,.05,.9,"#8a5a35");for(let x of[-.75,.75])T(c,x,0,0,.07,.72,.8,"#4a3627");for(let x=0;x<6;x++)for(let E=0;E<2;E++)T(c,-.6+x%3*.6,.77+E*.07,x>2?.22:-.22,.3-E*.04,.065,.22,at(c,x+E*5))},sofa2(c){let x=Kt(c,["#8a9a8a","#a8755f","#6f7f92"]);for(let E of[-1,1])T(c,0,.1,E*.72,1.8,.34,.5,x),T(c,0,.44,E*.92,1.8,.4,.12,x);T(c,0,.32,0,.9,.05,.5,"#a9805a"),T(c,0,0,0,.7,.32,.3,"#5a4030")},pod(c){for(let x of[-1,1])for(let E of[-.62,.62])T(c,E,.7,x*.36,1.2,.04,.66,"#e9e4d8"),T(c,E,.86,x*.12,.52,.32,.03,"#1b2024"),ne(c,E,.89,x*.137,.47,.26,.004,"#bcd9ea"),T(c,E,.74,x*.4,.4,.02,.14,"#c5ccd0"),T(c,E,.42,x*.95,.46,.08,.44,"#30363c"),T(c,E,.5,x*1.16,.44,.5,.06,"#30363c"),T(c,E,0,x*.95,.06,.42,.06,"#777");T(c,0,.5,0,2.46,.7,.04,Kt(c,["#6f8f7f","#8f9aa5","#c79a75"]));for(let x of[-1.2,1.2])T(c,x,0,0,.05,.7,1.3,"#8a9094")},meet(c){T(c,0,.72,0,1.9,.05,.95,"#8a6a4a"),T(c,0,0,0,1.1,.72,.3,"#5a4030");for(let x of[-.6,.1,.7])for(let E of[-.72,.72])Y(c,x-.05,E,"#33383b",E>0?3:4);T(c,.2,.77,0,.3,.02,.2,"#fff")},rates(c){T(c,0,0,0,1.6,1.05,.5,"#25407a"),T(c,0,1.05,0,1.66,.05,.56,"#efece4"),T(c,0,1.85,0,1.5,.7,.06,"#111");for(let x of[-.036,.036])for(let E=0;E<5;E++)ne(c,-.4,1.93+E*.12,x,.35,.05,.006,"#ffd36a"),ne(c,.2,1.93+E*.12,x,.3,.05,.006,"#ff7a5a");for(let x of[-.7,.7])T(c,x,1.1,0,.04,.75,.04,"#8a9094")},pillar(c){T(c,0,0,0,.55,c[7],.55,"#cfcdc7"),T(c,0,.2,0,.58,.9,.58,"#d9b23c"),T(c,0,.5,0,.585,.12,.585,"#22262a"),T(c,0,1.7,0,.57,.5,.57,"#25407a")},bay(c){T(c,0,0,0,2.6,.006,.1,"#d9b23c"),c[5]<.4&&T(c,0,0,-1,.1,.006,2,"#d9b23c")}},k=0;for(let c of B)if(k++%60===0&&(yield),X[c[0]])X[c[0]](c);else if(c[0]==="till")T(c,0,0,0,2.2,1.02,.56,Kt(c,["#8a5a35","#3a4247","#d9d2c4"])),T(c,0,1.02,0,2.3,.05,.62,"#efece4"),T(c,.55,1.07,0,.36,.28,.06,"#1b2024"),T(c,-.5,1.07,0,.5,.2,.34,"#cfd8da");else if(c[0]==="rack"){T(c,0,0,0,2.2,2.05,.06,"#6b4a33");for(let x=0;x<4;x++){T(c,0,.12+x*.5,.12,2.2,.04,.3,"#8a5a35");for(let E=0;E<6;E++)T(c,-.92+E*.37,.16+x*.5,.12,.3,.2+(c[5]*97+E*3+x*5|0)%4*.05,.22,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#efe6d6","#7a5a8a","#2f3a3f"][(c[5]*61+E*2+x*3|0)%7])}}else if(c[0]==="sofa"){let x=Kt(c,["#6b4a3a","#3f5a4c","#8a3f35","#4a5568"]);T(c,0,0,0,1.9,.44,.44,x),T(c,0,.44,-.18,1.9,.5,.1,x)}else if(c[0]==="low")T(c,0,0,0,1.9,.8,.42,"#ded8cb"),T(c,0,.8,0,1.94,.04,.46,"#a9805a"),T(c,-.5,.84,0,.3,.34,.2,"#5a7f52");else if(c[0]==="shade"){T(c,0,0,0,.06,2.5,.06,"#3a3f42");for(let x=0;x<5;x++)T(c,0,2.25+x*.09,0,2.5-x*.5,.1,2.5-x*.5,Kt(c,["#efe6d6","#d9713c","#4f7f66"]))}else if(c[0]==="food"){let x=Kt(c,Xt);T(c,0,.7,0,.85,.06,.85,x),T(c,0,0,0,.1,.7,.1,"#333");for(let E of[-1,1])T(c,E*.75,0,0,.42,.45,.42,Kt(c,["#2f3a3f","#b5533c","#5c7a5a"])),T(c,E*.95,.45,0,.05,.45,.42,"#3a3030")}else if(c[0]==="shop"){T(c,0,0,0,1.9,1.7,.5,"#e8e6e0");for(let x=0;x<3;x++)T(c,0,.25+x*.5,0,1.8,.32,.6,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#d98aa8"][(c[5]*5+x|0)%5])}else c[0]==="care"?(T(c,0,.35,0,.6,.15,.6,"#22262a"),T(c,0,0,0,.12,.35,.12,"#999"),T(c,-.28,.5,0,.1,.7,.55,"#22262a"),T(c,1,.8,0,.06,1.2,.8,"#dfeaf0"),T(c,.9,.7,0,.35,.06,.9,"#c9a882")):c[0]==="gym"?(T(c,0,0,0,1.8,.06,1.2,"#28415c"),T(c,0,.3,.2,.9,.12,.3,"#9c2f2f")):(T(c,0,.68,0,1.3,.05,.65,Kt(c,["#d9c7a8","#efefec","#a9805a"])),T(c,-.55,0,0,.06,.68,.55,"#666"),T(c,.55,0,0,.06,.68,.55,"#666"),T(c,0,.38,.7,.45,.08,.45,"#30363c"),T(c,0,.46,.9,.45,.45,.06,"#30363c"),c[0]==="desk"&&T(c,0,.73,-.1,.5,.34,.04,"#1b2024"));if(s)for(let c of B){let x=(z,U,V,K,rt)=>{if(Cn()>rt)return;let nt=Math.cos(c[4]),st=Math.sin(c[4]),Et=c[1]+z*nt-U*st,zt=c[3]+z*st+U*nt;c[6]>=0&&(ye(o,g(Et),m(zt))||{}).i!==c[6]||Wt[o].push({x:Et,y:d,z:zt,yaw:-c[4]+V,sit:K,...Vt(Cn)})},E=Math.PI/2;if(/^(till|bar|cakes|belt|case|rates)$/.test(c[0]))x(-.35,.78,0,0,.9),x(-.35,-.95,Math.PI,0,.4);else if(c[0]==="food")x(-.75,0,-E,1,.42),x(.75,0,E,1,.42);else if(c[0]==="round")x(-.52,0,-E,1,.4),x(.52,0,E,1,.4);else if(c[0]==="booth")x(-.25,-.68,Math.PI,1,.45),x(.25,.68,0,1,.45);else if(c[0]==="long")for(let z of[-.8,0,.8])x(z,.68,0,1,.3),x(z,-.68,Math.PI,1,.3);else if(c[0]==="play")x(-.8,0,-E,1,.6),x(.8,0,E,1,.6);else if(c[0]==="pc")x(0,.3,0,1,.5);else if(c[0]==="desk")x(0,.7,0,1,.5);else if(c[0]==="class")x(0,.7,0,1,.55);else if(c[0]==="pod")for(let z of[-.62,.62])x(z,.95,0,1,.5),x(z,-.95,Math.PI,1,.5);else/^(books2|aisle)$/.test(c[0])&&x(0,.85,0,0,.06)}for(let[c,x]of[[me,It.inst],[Me,Xe],[Ae,At],[Ne,Pe]]){let E=new Map;for(let z of c){let U=Math.floor(z[0]/24)+","+Math.floor(z[2]/24);(E.get(U)||E.set(U,[]).get(U)).push(z)}for(let z of E.values()){let U=new mi(Ki,x,z.length),V=new _n,K=new Ei,rt=Oe(0,1,0),nt=new _s;z.forEach((st,Et)=>{V.compose(Oe(st[0],st[1],st[2]),K.setFromAxisAngle(rt,-st[3]),Oe(st[4],st[5],st[6])),U.setMatrixAt(Et,V),U.setColorAt(Et,x===Xe?p(st[7]):p(st[7]).lerp(Ye,x===It.inst?.07:.3)),nt.expandByPoint(Oe(st[0],st[1],st[2]))}),U.receiveShadow=x!==Xe,U.boundingSphere=nt.getBoundingSphere(new tr),U.boundingSphere.radius+=3,_.add(U),sn.push([U,o,150,U.boundingSphere.center])}}}if(yield,fe){let o=fe.l,_=be[o],d=y[o]+.06,M=fe.a,A=fe.w,R=fe.d,it=D?40:60,$=document.createElement("canvas"),w=$.getContext("2d"),B=new Ie,Q=new Ie,j=new Ie,pt=new Ie,mt=new Ie,Ct=p("#1b1e20"),ut=cs(77);$.width=A*2*it,$.height=R*2*it,w.scale(it,it),w.translate(A,R),w.fillStyle="#cd7650",w.fillRect(-A,-R,A*2,R*2),w.fillStyle="#a5a29b",w.fillRect(1.8,3.3,A,R);for(let at=0;at<5e3;at++)w.fillStyle=ut()<.5?"#0000000c":"#ffffff0c",w.fillRect((ut()*2-1)*A,(ut()*2-1)*R,.05+ut()*.3,.05+ut()*.3);let _t=(at,Z,N,Y,X,k)=>{w.save(),w.translate(Z,N),w.rotate(Y),w.fillStyle=k,w.font=`italic 800 ${X}px system-ui,sans-serif`,w.textAlign="center",w.textBaseline="middle",w.fillText(at,0,0),w.restore()},gt=(at,Z,N,Y,X,k,c,x=B,E=0)=>{let z=Ke(at,Z);x.box(z[0],z[1],N,Y,M+E,X,k,p(c))},Bt=(at,Z,N,Y)=>{rn[o].push([...Ke(at,Z),...Ke(N,Y)])},me=(at,Z,N,Y,X,k,c,x=Y)=>{let E=Ke(Z,N),z=14,U=(K,rt)=>[E[0]+Math.cos(K*6.2832/z)*rt,E[1]+Math.sin(K*6.2832/z)*rt],V=p(c);for(let K=0;K<z;K++){let rt=U(K,Y),nt=U(K+1,Y),st=U(K,x),Et=U(K+1,x),zt=(K+.5)*6.2832/z;at.quad([rt[0],X,rt[1]],[nt[0],X,nt[1]],[Et[0],k,Et[1]],[st[0],k,st[1]],[Math.cos(zt),0,Math.sin(zt)],V)}at.flat(Array.from({length:z*2},(K,rt)=>U(rt>>1,x)[rt&1]),[],k,!0,V)},T=(at,Z,N)=>{gt(at,Z,.09,.09,d,d+N,"#1b1e20")},Kt=(at,Z,N,Y,X,k,c=!0)=>{let x=Ke(at,Z),E=Ke(N,Y),z=Math.hypot(N-at,Y-Z),U=Math.max(1,Math.round(z/3.3));if(Q.quad([x[0],X,x[1]],[E[0],X,E[1]],[E[0],k,E[1]],[x[0],k,x[1]],[Math.sin(M),0,Math.cos(M)],Ye),k>d+2){for(let V=0;V<=U;V++)T(at+(N-at)*V/U,Z+(Y-Z)*V/U,k-d);B.beam([x[0],k,x[1]],[E[0],k,E[1]],.06,Ct)}c&&Bt(at,Z,N,Y)};for(let[at,Z,N,Y]of fe.at){let E=(U,V,K,rt,nt)=>{w.fillStyle=nt,N?w.fillRect(at+V,Z+U,rt-V,K-U):w.fillRect(at+U,Z+V,K-U,rt-V)};N&&(w.fillStyle="#cd7650",w.fillRect(at-6.1/2-1.5,Z-13.41/2-1.9,6.1+3,13.41+3.3)),E(-13.41/2,-6.1/2,13.41/2,6.1/2,"#2d4c7c"),E(-2.13,-6.1/2,2.13,6.1/2,"#4a93cf");for(let U of[-1,1])E(U<0?-13.41/2:13.41/2-.05,-6.1/2,U<0?-13.41/2+.05:13.41/2,6.1/2,"#fff"),E(-13.41/2,U<0?-6.1/2:6.1/2-.05,13.41/2,U<0?-6.1/2+.05:6.1/2,"#fff"),E(U*2.13-.05/2,-6.1/2,U*2.13+.05/2,6.1/2,"#fff"),E(U<0?-13.41/2:2.13,-.05/2,U<0?-2.13:13.41/2,.05/2,"#fff"),_t("HYPRGROUND",N?at:at+U*(13.41/2+.8),N?Z+U*(13.41/2+.7):Z,N?U<0?Math.PI:0:-U*Math.PI/2,.8,"#f0d9c8");let z=N?[[at-3.35,Z],[at+3.35,Z]]:[[at,Z-3.35],[at,Z+3.35]];Kt(...z[0],...z[1],d+.06,d+.88);for(let U of z)gt(...U,.1,.1,d,d+.96,"#1b1e20"),gt(...U,N?.5:.1,N?.1:.5,d,d+.05,"#1b1e20");gt(at,Z,N?6.7:.05,N?.05:6.7,d+.85,d+.91,"#f4f4f0"),gt(at,Z,N?.06:.055,N?.055:.06,d,d+.86,"#f4f4f0")}let Xt=new Xi($);Xt.colorSpace=oi,Xt.anisotropy=S.capabilities.getMaxAnisotropy();let Me=new Ie,Ae=[Ke(-A,R),Ke(A,R),Ke(A,-R),Ke(-A,-R)].map(at=>[at[0],d-.01,at[1]]);Me.quad(...Ae,[0,1,0],Ye,[[0,0],[1,0],[1,1],[0,1]]),_.add(Me.mesh(ce(Xt),!1));let Ne=(at,Z,N,Y,X,k,c)=>{gt((at+N)/2,(Z+Y)/2,Math.max(.16,Math.abs(N-at)),Math.max(.16,Math.abs(Y-Z)),d-.05,d+X,k,c),Bt(at,Z,N,Y)};Ne(-A,-R,-3,-R,2.3,"#b98d78",j),Ne(-3,-R,A,-R,2.3,"#94473d",B),Ne(A,3.5,A,R,2.3,"#94473d",B),Ne(-A,3,-A,R,1.1,"#b98d78",j),Kt(-A,-R,-A,R,d+.02,d+3.2),Kt(A,-R,A,3.5,d+.02,d+3.2),Kt(-A,R,3.7,R,d+.02,d+3.2),Kt(6.7,R,A,R,d+.02,d+3.2),Kt(-A,-R,A,-R,d+2.3,d+3.6),Kt(1.7,-R,1.7,3,d+.02,d+3.2);for(let at of[-5.6,2.6])Kt(-A,at,-.6,at,d+.02,d+3.2);gt(13.3,7,5,4.8,d-.02,d+2.6,"#94473d"),gt(13.3,9.43,1,.06,d,d+2.1,"#2b2f32");for(let[at,Z]of[[[10.8,4.6],[15.8,4.6]],[[15.8,4.6],[15.8,9.4]],[[15.8,9.4],[10.8,9.4]],[[10.8,9.4],[10.8,4.6]]])Bt(...at,...Z);gt(6.5,4.2,6.6,.22,d-.02,d+2.4,"#c9a591",j),Bt(3.2,4.2,9.8,4.2),gt(6.8,10.4,2.6,.65,d,d+1.05,"#8a5a35"),gt(6.8,10.4,2.7,.75,d+1.05,d+1.1,"#efece4"),gt(7.5,10.4,.36,.06,d+1.1,d+1.4,"#1b2024");for(let at=0;at<4;at++)gt(5.85+at*.22,10.45,.17,.03,d+1.14,d+1.36,["#e0a63a","#3f7fb5","#c9473f","#5a9a5a"][at]),gt(5.85+at*.22,10.45,.04,.03,d+1.1,d+1.15,"#1b1e20");for(let at of[-.9,0,.9]){let Z=Ke(6.8+at,10.4);Dt[o].push([Z[0],Z[1],.42])}let ne=(at,Z,N)=>{me(B,at,Z,.42,d+.12,d+.4,"#c79a62"),me(B,at,Z,.36,d+.4,d+.46,"#efe6d6");for(let X=-3;X<=3;X++){let k=N+X*.42;gt(at+Math.cos(k)*.4,Z+Math.sin(k)*.4,.06,.16,d+.4,d+.86-Math.abs(X)*.05,"#b98a52",B,k)}let Y=Ke(at,Z);Dt[o].push([Y[0],Y[1],.42])};ne(4.3,6.2,Math.PI),ne(4.4,7.7,Math.PI*.85),ne(8.5,6.7,0),gt(6.5,5.1,2.2,.8,d+.1,d+.44,"#8f9a94"),gt(6.5,4.7,2.2,.2,d+.44,d+.9,"#8f9a94");for(let at of[-.7,.7]){let Z=Ke(6.5+at,5);Dt[o].push([Z[0],Z[1],.5])}me(B,6.5,6.9,.5,d+.36,d+.42,"#8a5a35"),me(B,6.5,6.9,.1,d,d+.36,"#3a3f42");{let at=Ke(6.5,6.9);Dt[o].push([at[0],at[1],.5])}for(let[at,Z,N]of[[3.5,5,.55],[9.5,5,.6],[10.3,8.7,.45],[2.5,12.9,.55],[15.2,12.9,.6],[.4,-12.9,.5],[15.2,-12.8,.6]]){me(B,at,Z,.22,d,d+.5,"#e0dbd0",.3);let Y=Ke(at,Z);Pt[o].push([Y[0],d+.5+N*.55,Y[1],N]),Dt[o].push([Y[0],Y[1],.36])}for(let[at,Z,N]of[[1.3,-9.7,1],[1.3,-1.5,1],[1.3,6.7,1],[13.6,-9,1],[-7.3,11.9,0]]){gt(at,Z,N?.42:2,N?2:.42,d+.4,d+.46,"#a9754a");for(let Y of[-.8,.8])gt(at+(N?0:Y),Z+(N?Y:0),N?.36:.06,N?.06:.36,d,d+.4,"#2b2f32");for(let Y of[-.7,0,.7]){let X=Ke(at+(N?0:Y),Z+(N?Y:0));Dt[o].push([X[0],X[1],.24])}}for(let[at,Z]of[[1.3,1.4],[14.6,-6]]){gt(at,Z,.4,.6,d,d+.42,"#2f78b8"),gt(at,Z,.42,.62,d+.42,d+.5,"#f4f4f0");let N=Ke(at,Z);Dt[o].push([N[0],N[1],.3])}for(let[at,Z,N]of[[-A,-5.6,1],[-A,2.6,1],[1.7,-5.6,0],[1.7,2.6,0],[A,-R,-1],[A,1.5,-1],[-A,-R,1],[-A,R,1]]){gt(at,Z,.13,.13,d,d+6.2,"#1b1e20");for(let Y of N?[N]:[-1,1])gt(at+Y*.45,Z,.8,.5,d+6.15,d+6.25,"#2b2f32"),gt(at+Y*.5,Z,.6,.4,d+6.12,d+6.15,"#fff6dc",pt)}{let at=document.createElement("canvas");at.width=1024,at.height=128;let Z=at.getContext("2d");Z.fillStyle="#1b1e20",Z.fillRect(0,0,1024,128),Z.fillStyle="#f3efe6",Z.font="italic 800 78px system-ui,sans-serif",Z.textAlign="center",Z.textBaseline="middle",Z.fillText("HYPRGROUND PICKLEBALL",512,68,980);let N=new Xi(at);N.colorSpace=oi,N.anisotropy=4;let Y=(X,k,c,x,E)=>{let z=Ke(X-E*c/2,k),U=Ke(X+E*c/2,k),V=c/8;mt.quad([z[0],x,z[1]],[U[0],x,U[1]],[U[0],x+V,U[1]],[z[0],x+V,z[1]],[-Math.sin(M)*E,0,Math.cos(M)*E],Ye,[[0,0],[1,0],[1,1],[0,1]])};gt(5.2,R,4,.1,d+2.7,d+3.25,"#1b1e20");for(let X of[3.2,7.2])T(X,R,3.25);Y(5.2,R+.06,4,d+2.725,1),Y(5.2,R-.06,4,d+2.725,-1),Y(6.5,4.33,4.4,d+1.45,1),Y(6.5,4.07,4.4,d+1.45,-1),_.add(mt.mesh(new pi({map:N,vertexColors:!0,toneMapped:!1}),!1,!1))}_.add(B.mesh(It.plain),j.mesh(It.brick),pt.mesh(It.glow,!1,!1));let Mn=Q.mesh(It.net,!1,!1);Mn.renderOrder=2,_.add(Mn)}if(yield,s)for(let o=0;o<v;o++){let _=se.find(ut=>ut.t===o)||se.find(ut=>ut.f===o);if(!_)continue;let d=_.t===o?_.hi:_.lo,M=null;for(let ut=1.8;ut<9&&!M;ut+=.4)for(let _t=0;_t<16&&!M;_t++){let gt=d[0]+Math.cos(_t*.3927)*ut,Bt=d[1]+Math.sin(_t*.3927)*ut;zi(o,gt,Bt,.9)&&(M=[gt,Bt])}if(!M)continue;Ge[o].push([M[0],M[1],1.1]);for(let ut of[-.45,0,.45])Dt[o].push([M[0]+ut,M[1],.2]);let A=document.createElement("canvas");A.width=384,A.height=640;let R=A.getContext("2d");R.fillStyle="#f6f5f0",R.fillRect(0,0,384,640),R.fillStyle="#17201f",R.fillRect(0,0,384,74),R.fillStyle="#ffd24a",R.font="800 40px system-ui,sans-serif",R.textBaseline="middle",R.fillText("Level "+e.levels[o].name,18,39);let it=[80,160,990,1500],$=Math.min(364/(it[2]-it[0]),545/(it[3]-it[1])),w=ut=>12+(ut-it[0])*$,B=ut=>84+(ut-it[1])*$,Q=(ut,_t)=>{R.beginPath();for(let gt=0;gt<ut.length;gt+=2)gt?R.lineTo(w(ut[gt]),B(ut[gt+1])):R.moveTo(w(ut[gt]),B(ut[gt+1]));R.closePath(),R.fillStyle=_t,R.fill()};for(let ut of ue[o])Q(ut[0],"#e2e0d8");for(let ut of ue[o])for(let _t of ut[1])Q(_t,"#f6f5f0");for(let ut of Nt[o])Q(ut.p,ut.r[0]?i.col[ut.r[5]]||"#ccc":"#cfd3d0"),R.strokeStyle="#0004",R.lineWidth=.8,R.stroke();R.fillStyle="#17201f";for(let ut of $r)ut.l===o&&R.fillRect(w(g(ut.x))-5,B(m(ut.z))-5,10,10);R.fillStyle="#d1342f",R.beginPath(),R.arc(w(g(M[0])),B(m(M[1])),9,0,7),R.fill(),R.strokeStyle="#fff",R.lineWidth=3,R.stroke(),R.fillStyle="#d1342f",R.font="800 22px system-ui,sans-serif",R.fillText("You are here",18,618);let j=new Xi(A);j.colorSpace=oi,j.anisotropy=4;let pt=y[o],mt=new Ie,Ct=new Ie;mt.box(M[0],M[1],1.16,.12,0,pt,pt+2.1,ki);for(let ut of[-1,1])Ct.quad([M[0]-ut*.52,pt+.3,M[1]+ut*.066],[M[0]+ut*.52,pt+.3,M[1]+ut*.066],[M[0]+ut*.52,pt+2.03,M[1]+ut*.066],[M[0]-ut*.52,pt+2.03,M[1]+ut*.066],[0,0,ut],Ye,[[0,0],[1,0],[1,1],[0,1]]);be[o].add(mt.mesh(It.plain),(ut=>(mn.push(ut),ut))(Ct.mesh(new pi({map:j,vertexColors:!0,toneMapped:!1}),!1,!1)))}yield;let Jn=o=>{let _=cs(o*991+5),d=[],M=[],A=[],R=54;for(let $=0;$<R;$++){let w=_()*2-.75,B=_()*Math.PI*2,Q=Math.sqrt(Math.max(.05,1-Math.min(1,w*w))),j=.55+_()*.42,pt=Oe(Math.cos(B)*Q*j,ii(w,-.6,1)*.62*j,Math.sin(B)*Q*j),mt=Oe(_()-.5,_()-.5,_()-.5).normalize(),Ct=Oe(_()-.5,_()-.5,_()-.5).cross(mt).normalize(),ut=.3+_()*.16,_t=pt.clone().add(Oe(0,.35,0)).normalize();for(let[gt,Bt]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let me=pt.clone().addScaledVector(mt,gt*ut).addScaledVector(Ct,Bt*ut);d.push(me.x,me.y,me.z),M.push(_t.x,_t.y,_t.z),A.push((gt+1)/2,(Bt+1)/2)}}let it=new Ti;return it.setAttribute("position",new Sn(d,3)),it.setAttribute("normal",new Sn(M,3)),it.setAttribute("uv",new Sn(A,2)),it};yield;let Qn=[Jn(1),Jn(2),Jn(3)],Pi=new ir(.55,1,1,6);Pi.translate(0,.5,0);let qe=new vi({map:F.leaf,alphaTest:.4,side:Ri}),Gi=new vi,Xn=["#a9aeb2","#93a09a","#b79f8c","#a3a8b4","#6e5a48"].map(p),cr=Zt;qe.onBeforeCompile=o=>{o.uniforms.wt=cr,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float wt;varying float lh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
lh=clamp(length(position*vec3(1.,1.5,1.))*.62+position.y*.42,0.,1.2);
#ifdef USE_INSTANCING
{float ph=instanceMatrix[3].x*.37+instanceMatrix[3].z*.29;transformed.xz+=(sin(wt*1.1+ph+position.yx*2.2)*.035+sin(wt*2.7+ph*2.+position.zx*5.)*.014)*(position.y+1.);}
#endif`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float lh;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(vec3(.34,.42,.40),vec3(1.16,1.14,.92),smoothstep(.12,1.,lh));`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)},yield;let Fi=["#6b9440","#527f36","#7fa548","#466f31","#8aa850","#5d8a45"].map(p);yield;let Ea=[0,1].map(o=>{let _=cs(o*77+9),d=[],M=[],A=[];for(let it=0;it<24;it++){let $=_()*6.283,w=_()*1.3-.3,B=Math.sqrt(Math.max(.1,1-w*w))*(.35+_()*.5),Q=Oe(Math.cos($)*B,w*.7,Math.sin($)*B),j=Oe(Math.cos($+1.57),_()-.5,Math.sin($+1.57)).normalize(),pt=Oe(Math.cos($)*.5,.9,Math.sin($)*.5).normalize(),mt=o?.5:.36,Ct=Q.clone().add(Oe(0,.6,0)).normalize();for(let[ut,_t]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let gt=Q.clone().addScaledVector(j,ut*mt).addScaledVector(pt,_t*mt);d.push(gt.x,Math.max(-.5,gt.y),gt.z),M.push(Ct.x,Ct.y,Ct.z),A.push((ut+1)/2,(_t+1)/2)}}let R=new Ti;return R.setAttribute("position",new Sn(d,3)),R.setAttribute("normal",new Sn(M,3)),R.setAttribute("uv",new Sn(A,2)),R}),Xs=[F.leaf,F.big].map(o=>{let _=new vi({map:o,alphaTest:.4,side:Ri});return _.onBeforeCompile=qe.onBeforeCompile,_}),hr=["#7fa84e","#5f8a3c","#94b85c","#4f7a38"].map(p),zn=new Map,Si=(o,_,d,M)=>{for(let A=Math.floor((o-M)/4);A<=Math.floor((o+M)/4);A++)for(let R=Math.floor((d-M)/4);R<=Math.floor((d+M)/4);R++){let it=A*1e3+R,$=zn.get(it);$||zn.set(it,$=[]),$.push([o,_,d,M])}},us=(o,_,d)=>{let M=zn.get(Math.floor(o/4)*1e3+Math.floor(d/4));if(M){for(let A of M)if((o-A[0])**2+(d-A[2])**2+((_-A[1])*1.15)**2<A[3]*A[3])return!0}return!1};function qn(o,_){for(let R of o)Si(R[0],R[1],R[2],R[3]*.95+.2);let d=new _n,M=new Ei,A=Oe(0,1,0);[0,1].forEach(R=>{let it=o.filter((w,B)=>B%5<2?R:!R);if(!it.length)return;let $=new mi(Ea[R],Xs[R],it.length);it.forEach((w,B)=>{d.compose(Oe(w[0],w[1],w[2]),M.setFromAxisAngle(A,B*1.7),Oe(w[3],w[3],w[3])),$.setMatrixAt(B,d),$.setColorAt(B,hr[B%4])}),$.receiveShadow=!0,_.add($)})}function Mi(o,_,d=!0){if(!o.length)return;for(let $ of o)Math.abs($[0])<260&&Math.abs($[2])<260&&Si($[0],$[1]+($.h||$[3]*2),$[2],$[3]*.8);let M=new _n,A=new Ei,R=Oe(0,1,0),it=new mi(Pi,Gi,o.length);o.forEach(($,w)=>{let B=$.h||$[3]*1.9,Q=$.h?.13+$[3]*.02:$[3]*.055+.03;M.compose(Oe($[0],$[1],$[2]),A.setFromAxisAngle(R,w),Oe(Q,B,Q)),it.setMatrixAt(w,M),it.setColorAt(w,$.h?Xn[w%4]:Xn[4])}),it.castShadow=d,_.add(it),Qn.forEach(($,w)=>{let B=o.filter((j,pt)=>pt%3===w);if(!B.length)return;let Q=new mi($,qe,B.length);B.forEach((j,pt)=>{M.compose(Oe(j[0],j[1]+(j.h||j[3]*2),j[2]),A.setFromAxisAngle(R,pt*2.4),Oe(j[3],j[3]*(.95+Cn()*.3),j[3])),Q.setMatrixAt(pt,M),Q.setColorAt(pt,Fi[Cn()*6|0])}),Q.castShadow=d,Q.receiveShadow=!0,_.add(Q)})}yield;for(let o=0;o<v;o++){let _=Zr.filter(d=>d[4]===o);if(Mi(_,be[o]),s&&_.length)for(let d of _)for(let M=0;M<7;M++){let A=Cn()*7,R=.8+Cn()*3.2,it=d[0]+Math.cos(A)*R,$=d[2]+Math.sin(A)*R,w=.45+Cn()*.55;zi(o,it,$,w*.7)&&!dn(o,it,$)&&!(o===2&&Ze(it,$,w))&&(e.levels[o].flats||[]).some(B=>B[0]===1&&!/Pickle/.test(B[2])&&Ui(B[1],g(it),m($)))&&(Pt[o].push([it,y[o]+w*.5,$,w]),w>.7&&Dt[o].push([it,$,w*.5]))}qn(Pt[o],be[o])}yield;let ds=se.filter(o=>!o.st).reduce((o,_)=>o+Math.ceil(_.run/.4)+1,0),qs=ds?new mi(Ki,new vi({map:(()=>{let o=document.createElement("canvas");o.width=o.height=64;let _=o.getContext("2d");_.fillStyle="#6a7276",_.fillRect(0,0,64,64),_.fillStyle="#3f4649";for(let M=2;M<64;M+=4)_.fillRect(0,M,64,2);_.fillStyle="#ffd24a",_.fillRect(0,0,5,64),_.fillRect(0,0,64,3),_.fillRect(0,61,64,3);let d=new Xi(o);return d.colorSpace=oi,d})()}),ds):null;qs&&(qs.frustumCulled=!1,C.add(qs)),yield,se.filter(o=>o.st).forEach(o=>{let _=[],d=new $n,M=new Ie,A=new Ie,R=y[o.f],it=Math.ceil(o.rise/.172),$=o.an,w=(_t,gt,Bt)=>[o.x+o.dx*_t-o.dz*gt,Bt,o.z+o.dz*_t+o.dx*gt],B=o.run/2,Q=o.w/2,j=p(o.hedge?"#b4b9b8":"#c9c5bb"),pt=p("#4b5054");for(let _t=0;_t<it;_t++){let gt=w(-B+(_t+.5)*o.run/it,0,0),Bt=R+(_t+1)*o.rise/it;if(M.box(gt[0],gt[2],o.run/it*1.12,o.w,$,Bt-(o.hedge?.045:.09),Bt,j),o.hedge)for(let me of[-.6,-.2,.2,.6]){let T=w(-B+(_t+.5)*o.run/it,me,0);M.box(T[0],T[2],o.run/it*1,.02,$,Bt,Bt+.004,p("#7d8482"))}}for(let _t of[-1,1]){M.beam(w(-B,_t*Q,R+.02),w(B,_t*Q,R+o.rise-.12),.16,p("#8f918c")),M.beam(w(-B,_t*Q,R+1.05),w(B,_t*Q,R+o.rise+1),.055,pt);for(let gt=0;gt<=1.001;gt+=1/Math.max(2,Math.round(o.run/1.5)))M.beam(w(-B+o.run*gt,_t*Q,R+o.rise*gt),w(-B+o.run*gt,_t*Q,R+o.rise*gt+1.02),.045,pt);if(!o.hedge)A.quad(w(-B,_t*Q,R+.15),w(B,_t*Q,R+o.rise+.1),w(B,_t*Q,R+o.rise+.97),w(-B,_t*Q,R+1),[-o.dz*_t,0,o.dx*_t],Ye);else for(let gt=-.02;gt<1;gt+=.085)for(let Bt of[.35,1.05]){let me=w(-B+o.run*gt+.3,_t*(Q+(Bt<1?.5:.75)),0);_.push([me[0],R+o.rise*gt+Bt+.1,me[2],.62+gt*37%1*.2])}}qn(_,d);{let _t=w(-B-.3,Q+(o.hedge?1.5:.75),0);M.box(_t[0],_t[2],.05,.05,0,R,R+1.25,pt)}d.add(M.mesh(It.plain));let mt=A.mesh(It.net,!1,!1);mt&&(mt.renderOrder=2,d.add(mt)),d.l=[o.f,o.t],o.g=d,C.add(d);let Ct=(_t,gt)=>{let Bt=w(_t,gt,0);return[Bt[0],Bt[2]]},ut=Math.min(B,-B+o.run*Math.min(1,2.5/o.rise));for(let _t of[-Q-.1,Q+.1])rn[o.f].push([...Ct(-B-.3,_t),...Ct(ut,_t)]),rn[o.t].push([...Ct(B-.4,_t),...Ct(B+.3,_t)]);rn[o.f].push([...Ct(ut,-Q-.1),...Ct(ut,Q+.1)]),rn[o.t].push([...Ct(B-.4,-Q-.1),...Ct(B-.4,Q+.1)]),jt(o.f,["stairs","Up to Level "+e.levels[o.t].name,o.hedge?"Centre Court":"Tree houses"],...(_t=>[_t[0],R+1.25,_t[2]])(w(-B-.3,Q+(o.hedge?1.5:.75),0)),.95,Math.atan2(-o.dx,-o.dz),!0)}),yield,se.filter(o=>!o.st).forEach(o=>{let _=new $n,d=new Ie,M=new Ie,A=[-o.dz,0,o.dx],R=(Xt,Me,Ae)=>[o.x+o.dx*Xt+A[0]*Me,Ae,o.z+o.dz*Xt+A[2]*Me],it=y[o.f],$=y[o.t],w=o.run/2,B=o.w/2,Q=p("#aab2b5"),j=p("#1c1e20");d.quad(R(-w,-B-.15,it-.27),R(-w,B+.15,it-.27),R(w,B+.15,$-.75),R(w,-B-.15,$-.75),[-o.dx*.4,-.9,-o.dz*.4],p("#8b8f8e"));for(let Xt of[-1,1]){let Me=Xt*(B+.15),Ae=Xt*B,Ne=[A[0]*Xt,0,A[2]*Xt];d.quad(R(-w,Me,it-.27),R(w,Me,$-.75),R(w,Me,$+.25),R(-w,Me,it+.25),Ne,Q),d.quad(R(-w,Me,it+.25),R(w,Me,$+.25),R(w,Ae,$+.25),R(-w,Ae,it+.25),[0,1,0],Q),d.quad(R(-w,Ae,it),R(w,Ae,$),R(w,Ae,$+.25),R(-w,Ae,it+.25),[-Ne[0],0,-Ne[2]],Q);let ne=Xt*(B+.07);M.quad(R(-w,ne,it+.25),R(w,ne,$+.25),R(w,ne,$+.95),R(-w,ne,it+.95),Ne,Ye);for(let[Mn,at,Z,N]of[[-w-1,-w,it,it],[-w,w,it,$],[w,w+1,$,$]]){M.quad(R(Mn,ne,Z+.1),R(at,ne,N+.1),R(at,ne,N+.95),R(Mn,ne,Z+.95),Ne,Ye),d.quad(R(Mn,ne-.05,Z+1),R(at,ne-.05,N+1),R(at,ne+.05,N+1),R(Mn,ne+.05,Z+1),[0,1,0],j);for(let Y of[-1,1])d.quad(R(Mn,ne+Y*.05,Z+.92),R(at,ne+Y*.05,N+.92),R(at,ne+Y*.05,N+1),R(Mn,ne+Y*.05,Z+1),[A[0]*Y,0,A[2]*Y],j)}}for(let[Xt,Me]of[[-w-.5,it],[w+.5,$]])d.quad(R(Xt-.5,-B,Me+.03),R(Xt+.5,-B,Me+.03),R(Xt+.5,B,Me+.03),R(Xt-.5,B,Me+.03),[0,1,0],p("#c3cacc"));let pt=new Ie;for(let[Xt,Me]of[[-w-.02,it],[w+.02,$]]){pt.quad(R(Xt-.05,-B,Me+.036),R(Xt+.05,-B,Me+.036),R(Xt+.05,B,Me+.036),R(Xt-.05,B,Me+.036),[0,1,0],p("#ffd24a"));for(let Ae of[-.3,-.15,0,.15,.3])d.quad(R(Xt-.9*Math.sign(-Xt),Ae-.02,Me+.034),R(Xt-.12*Math.sign(-Xt),Ae-.02,Me+.034),R(Xt-.12*Math.sign(-Xt),Ae+.02,Me+.034),R(Xt-.9*Math.sign(-Xt),Ae+.02,Me+.034),[0,1,0],p("#8c9599"))}for(let Xt of[-1,1]){let Me=Xt*(B+.015);pt.quad(R(-w,Me,it+.2),R(w,Me,$+.2),R(w,Me,$+.235),R(-w,Me,it+.235),[A[0]*-Xt,0,A[2]*-Xt],p("#e9f6ff"))}for(let[Xt,Me,Ae,Ne]of[[-w-1.1,o.f,["up","Up to Level "+e.levels[o.t].name,o.belt?"Travelator":"Escalator"],-1],[w+1.1,o.t,["down","Down to Level "+e.levels[o.f].name,o.belt?"Travelator":"Escalator"],1]]){let ne=R(Xt,0,0),Mn=y[Me],at=de(Me,g(ne[0]),m(ne[2])),Z=Math.atan2(o.dx*Ne,o.dz*Ne),N=Math.min(at?at-.3:99,Mn+3),Y=Math.min(Mn+2.3,N-.34);jt(Me,Ae,ne[0],Y,ne[2],1.7,Z,!1);let X=-Z;d.box(ne[0]-Math.sin(Z)*.025,ne[2]-Math.cos(Z)*.025,1.74,.045,X,Y-.015,Y+.334,p("#17201f"));for(let k of[-.8,.8]){let c=R(Xt,k*.98,0);at?d.box(c[0],c[2],.03,.03,X,Y+.33,at-.27,p("#3a3f42")):d.box(c[0],c[2],.06,.06,X,Mn,Y+.3,p("#3a3f42"))}}_.add(d.mesh(It.plain),pt.mesh(It.glow,!1,!1));let mt=M.mesh(It.glass,!1,!1);mt.renderOrder=3,_.add(mt),_.l=[o.f,o.t],o.g=_,C.add(_);let Ct=-w+o.run*ii(1-2.6/o.rise,0,.5)-.1,ut=B+.42,_t=y[o.t],gt=new Ie,Bt=new Ie,me=(Xt,Me)=>{let Ae=R(Xt,Me,0);return[Ae[0],Ae[2]]};for(let[Xt,Me]of[[[Ct,-ut],[w-.1,-ut]],[[Ct,ut],[w-.1,ut]],[[Ct,-ut],[Ct,ut]]]){let Ae=me(...Xt),Ne=me(...Me),ne=Math.hypot(Ne[0]-Ae[0],Ne[1]-Ae[1]),Mn=Math.atan2(Ne[1]-Ae[1],Ne[0]-Ae[0]);Bt.quad([Ae[0],_t+.1,Ae[1]],[Ne[0],_t+.1,Ne[1]],[Ne[0],_t+1.05,Ne[1]],[Ae[0],_t+1.05,Ae[1]],[Math.sin(Mn),0,-Math.cos(Mn)],Ye),gt.box((Ae[0]+Ne[0])/2,(Ae[1]+Ne[1])/2,ne,.06,Mn,_t+1.05,_t+1.11,ki),gt.box((Ae[0]+Ne[0])/2,(Ae[1]+Ne[1])/2,ne,.1,Mn,_t,_t+.1,Ws);for(let at of[Ae,Ne])gt.box(at[0],at[1],.06,.06,Mn,_t,_t+1.08,ki);rn[o.t].push([...Ae,...Ne])}let T=Bt.mesh(It.net,!1,!1);T.renderOrder=2,be[o.t].add(T,gt.mesh(It.plain));let Kt=Math.min(w,-w+o.run*Math.min(1,2.85/o.rise));for(let Xt of[-B-.2,B+.2])rn[o.f].push([...me(-w-1,Xt),...me(Kt,Xt)]),rn[o.t].push([...me(w-.1,Xt),...me(w+1,Xt)]);rn[o.f].push([...me(Kt,-B-.2),...me(Kt,B+.2)])}),yield;let rf=[];if(s&&s.canopy){let o=s.canopy.map(d=>[f(d[0]),u(d[1])]),_=[o.reduce((d,M)=>d+M[0],0)/4,o.reduce((d,M)=>d+M[1],0)/4];for(let d of[0,2]){let M=(o[d][0]+_[0])/2,A=(o[d][1]+_[1])/2,R=s.top-1.3,it=new Ie,$=new Ie;it.box(M,A,.1,.1,0,R+.15,s.top+3,p("#d9dcda")),it.box(M,A,.5,.5,.4,R-.1,R+.3,p("#c9cdcb")),On.add(it.mesh(It.plain));for(let B=0;B<6;B++){let Q=B*Math.PI/3;$.box(Math.cos(Q)*1.9,Math.sin(Q)*1.9,3.5,.26,Q,0,.03,p("#4a4e50")),$.box(Math.cos(Q)*3.56,Math.sin(Q)*3.56,.2,.27,Q,0,.035,p("#e9c33a"))}let w=new $n;w.add($.mesh(It.plain)),w.position.set(M,R,A),On.add(w),rf.push(w)}}yield,pe(),yield;let Qu=new _n,td=new Ei,D0=new _n().makeScale(0,0,0);function Ra(o){if(!qs)return;let _=Math.max(0,Math.min(.2,o-(Ra.t||0)));Ra.t=o;let d=0;for(let M of se){if(M.st)continue;M.off+=_*.62*M.way;let A=Math.ceil(M.run/.4)+1,R=A*.4;td.setFromAxisAngle(Oe(0,1,0),-M.an);for(let it=0;it<A;it++){let $=((it*.4+M.off)%R+R)%R,w=$/M.run;!M.g.visible||w>1?qs.setMatrixAt(d++,D0):(Qu.compose(Oe(M.x+M.dx*($-M.run/2),y[M.f]+M.rise*w-(M.belt?.13:.16),M.z+M.dz*($-M.run/2)),td,Oe(M.belt?.41:.38,.2,M.w-.04)),qs.setMatrixAt(d++,Qu))}}qs.instanceMatrix.needsUpdate=!0}Ra(0),yield;let fr=null,N0=null,Ca=null,U0=(o,_,d)=>{if(!fr||cn&&cn.stuck>2.5)return null;let M=null;for(let A of fr.V1)if(A.lp.l===o&&Math.abs(A.x-_)<4&&Math.abs(A.z-d)<4){M=M||[];let R=Math.cos(A.an),it=Math.sin(A.an);if(A.bike)M.push([A.x,A.z,.5]);else for(let $ of[-1.45,0,1.45])M.push([A.x+R*$,A.z+it*$,.92])}return M},ed=[],nd=new pi({color:"#f3f0e4"}),af=[];function*F0(o){yield;let _=new Ie,d=new Ie,M=new Ie,A={},R=p("#f3f3ee"),it=Z=>A[Z]||(A[Z]=new Ie),$=o.roads.map((Z,N)=>{let Y=b(Z[4]),X=[];for(let E=0;E<Y.length;E+=2)X.push([Y[E],Y[E+1]]);let k=0,c=[0];for(let E=1;E<X.length;E++)c.push(k+=Math.hypot(X[E][0]-X[E-1][0],X[E][1]-X[E-1][1]));let x=X.map((E,z)=>{let U=X[Math.max(0,z-1)],V=X[Math.min(X.length-1,z+1)],K=Math.hypot(V[0]-U[0],V[1]-U[1])||1;return[-(V[1]-U[1])/K,(V[0]-U[0])/K]});return{i:N,n:Z[0],w:Z[1],lanes:Z[2],one:Z[3],P:X,at:c,L:k,nr:x}});yield;let w=(Z,N,Y)=>{let X=1;for(;X<Z.at.length-1&&Z.at[X]<N;)X++;let k=ii((N-Z.at[X-1])/(Z.at[X]-Z.at[X-1]||1),0,1),c=Z.P[X-1],x=Z.P[X],E=[Z.nr[X-1][0]+(Z.nr[X][0]-Z.nr[X-1][0])*k,Z.nr[X-1][1]+(Z.nr[X][1]-Z.nr[X-1][1])*k];return[c[0]+(x[0]-c[0])*k+E[0]*Y,c[1]+(x[1]-c[1])*k+E[1]*Y,Math.atan2(x[1]-c[1],x[0]-c[0])]};yield;let B=(Z,N,Y,X=-1)=>$.some(k=>k.i!==X&&k.P.some((c,x)=>{if(!x)return!1;let E=k.P[x-1],z=k.w/2+Y;if(Z<E[0]-z&&Z<c[0]-z||Z>E[0]+z&&Z>c[0]+z||N<E[1]-z&&N<c[1]-z||N>E[1]+z&&N>c[1]+z)return!1;let U=c[0]-E[0],V=c[1]-E[1],K=ii(((Z-E[0])*U+(N-E[1])*V)/(U*U+V*V||1),0,1);return Math.hypot(Z-E[0]-U*K,N-E[1]-V*K)<k.w/2+Y}));yield;let Q=(Z,N,Y,X,k,c,x=0,E=1e9)=>{for(let z=1;z<N.P.length;z++){let U=N.P[z-1],V=N.P[z],K=N.nr[z-1],rt=N.nr[z],nt=(Et,zt,bt)=>[Et[0]+zt[0]*bt,k,Et[1]+zt[1]*bt],st=[nt(U,K,Y),nt(V,rt,Y),nt(V,rt,X),nt(U,K,X)];Z.quad(...st,[0,1,0],c,st.map(Et=>[Et[0],Et[2]]))}};yield;let j=b(o.pave);_.flat(j,[],-.1,!0,p("#b9b5aa"));for(let[Z,N]of o.land)it(N===1?"road":"grass").flat(b(Z),[],N===0?-.085:-.1,!0,p(["#79a552","#c3a277","#b7b894"][N]));yield;for(let Z of $){Q(_,Z,-Z.w/2-1.9,Z.w/2+1.9,-.08,p("#c9c4b8")),Q(d,Z,-Z.w/2,Z.w/2,-.055+Z.i*.0015,p("#6c6f72"));let N=Z.w/2,Y=(Z.w-.8)/Z.lanes;for(let X=1;X<Z.L-1;X+=2){let k=(c,x,E)=>{let z=w(Z,X,c),U=w(Z,Math.min(Z.L,X+x),c),V=(z[0]+U[0])/2,K=(z[1]+U[1])/2;if(B(V,K,.6,Z.i))return;let rt=[-Math.sin(z[2])*E,Math.cos(z[2])*E];M.quad([z[0]-rt[0],-.015,z[1]-rt[1]],[U[0]-rt[0],-.015,U[1]-rt[1]],[U[0]+rt[0],-.015,U[1]+rt[1]],[z[0]+rt[0],-.015,z[1]+rt[1]],[0,1,0],R)};if(Z.w>6&&(k(-N+.4,2.05,.06),k(N-.4,2.05,.06)),Math.round(X)%7<2)for(let c=1;c<Z.lanes;c++)k(-N+.4+Y*c,2.6,.07)}}yield;let pt=[f(o.lights[0]),u(o.lights[1])],mt=$.filter(Z=>Z.w>10);for(let Z of mt){let N=1e9,Y=0;for(let z=0;z<Z.L;z+=2){let U=w(Z,z,0),V=Math.hypot(U[0]-pt[0],U[1]-pt[1]);V<N&&(N=V,Y=z)}Z.stop=Y-19;let X=w(Z,Z.stop+1.5,0),k=[Math.cos(X[2]),Math.sin(X[2])],c=[-k[1],k[0]],x=(z,U,V,K)=>{let rt=(nt,st)=>[X[0]+k[0]*nt+c[0]*st,-.012,X[1]+k[1]*nt+c[1]*st];M.quad(rt(z,V),rt(U,V),rt(U,K),rt(z,K),[0,1,0],R)};x(-.3,.2,-Z.w/2+.5,Z.w/2-.5);for(let z=-Z.w/2+.6;z<Z.w/2-.5;z+=1.1)x(1.6,4.6,z,z+.55);let E=w(Z,Z.stop+2,-Z.w/2-1.1);_.box(E[0],E[1],.16,.16,0,-.1,5.6,ki),_.box(E[0]+c[0]*2.2,E[1]+c[1]*2.2,.12,4.6,X[2],5.5,5.62,ki);for(let z of[1.8,4.2])_.box(E[0]+c[0]*z,E[1]+c[1]*z,.3,.38,X[2],4.7,5.5,p("#181b1d"));Z.sig=[E[0]+c[0]*4.2-k[0]*.22,E[1]+c[1]*4.2-k[1]*.22]}yield;let Ct=mt.map(Z=>{let N=new ni(new Rs(.17,8,6),new pi({color:"#28d35c",toneMapped:!1}));return N.position.set(Z.sig[0],5.2,Z.sig[1]),C.add(N),N});yield;let ut=new Ie,_t=new Ie,gt=o.near.map(Z=>{let N=b(Z[0]),Y=N.length/2,X=Z[1],k=[0,1,2,3].map(z=>[N[z*2],N[z*2+1]]),c=[k.reduce((z,U)=>z+U[0],0)/4,k.reduce((z,U)=>z+U[1],0)/4];for(let z=0;z<Y;z++){let U=k[z],V=k[(z+1)%Y],K=Oe((U[0]+V[0])/2-c[0],0,(U[1]+V[1])/2-c[1]).normalize();ut.quad([U[0],-.1,U[1]],[V[0],-.1,V[1]],[V[0],X,V[1]],[U[0],X,U[1]],[K.x,0,K.z],Z[2]?p("#f0e6d2"):Ye),ed.push([U[0],U[1],V[0],V[1]])}if(Z[2]){let z=Math.hypot(k[1][0]-k[0][0],k[1][1]-k[0][1])>=Math.hypot(k[2][0]-k[1][0],k[2][1]-k[1][1]),U=z?k:[k[1],k[2],k[3],k[0]],V=U.map(kt=>[c[0]+(kt[0]-c[0])*1.08,c[1]+(kt[1]-c[1])*1.08]),K=(kt,oe,ie)=>[kt[0]+(oe[0]-kt[0])*ie,kt[1]+(oe[1]-kt[1])*ie],rt=K(U[0],U[3],.5),nt=K(U[1],U[2],.5),st=Math.hypot(U[3][0]-U[0][0],U[3][1]-U[0][1]),Et=Math.hypot(nt[0]-rt[0],nt[1]-rt[1]),zt=Math.min(.45,st/2/Et),bt=K(rt,nt,zt),ge=K(rt,nt,1-zt),Ut=X+st*.24,Yt=p("#b9694a"),yt=(kt,oe)=>[kt[0],oe,kt[1]],Ht=(kt,oe)=>{let ie=Oe((kt[0]+oe[0])/2-c[0],0,(kt[1]+oe[1])/2-c[1]).normalize();return[ie.x*.45,.89,ie.z*.45]};_t.quad(yt(V[0],X),yt(V[1],X),yt(ge,Ut),yt(bt,Ut),Ht(V[0],V[1]),Yt),_t.quad(yt(V[2],X),yt(V[3],X),yt(bt,Ut),yt(ge,Ut),Ht(V[2],V[3]),Yt),_t.tri(yt(V[1],X),yt(V[2],X),yt(ge,Ut),Ht(V[1],V[2]),[0,0],[st,0],[st/2,5],Yt),_t.tri(yt(V[3],X),yt(V[0],X),yt(bt,Ut),Ht(V[3],V[0]),[0,0],[st,0],[st/2,5],Yt)}else _.flat(N,[],X,!0,p("#c9cac6")),_.box(c[0],c[1],5,4,.1,X,X+2.5,Ps[1]);let x=k.map(z=>z[0]),E=k.map(z=>z[1]);return[Math.min(...x)-3,Math.min(...E)-3,Math.max(...x)+3,Math.max(...E)+3]});yield;let Bt=o.pave,me=o.land.map(Z=>Z[0]),T=(Z,N,Y)=>!(s.suites&&Math.hypot(Z-f(s.suites.sign[0]),N-u(s.suites.sign[1]))<9.5)&&!B(Z,N,Y)&&!Ui(Bt,g(Z),m(N))&&!gt.some(X=>Z>X[0]-Y&&Z<X[2]+Y&&N>X[1]-Y&&N<X[3]+Y),Kt=[],Xt=[];yield;for(let Z of $)if(Z.w>=8&&Z.L>60)for(let N=4,Y=0;N<Z.L;N+=10.5,Y++)for(let X of Z.one&&Z.w>10?[-1,1]:[-1,1]){let k=w(Z,N+Cn()*3,X*(Z.w/2+3.8));if(T(k[0],k[1],1.6)&&!me.some((c,x)=>o.land[x][1]===0&&Ui(c,g(k[0]),m(k[1])))&&Kt.push([k[0],-.1,k[1],1.9+Cn()*1.3]),Y%3===1&&X<0){let c=w(Z,N,-(Z.w/2+1));B(c[0],c[1],.4)||Xt.push([c[0],c[1],c[2]])}}yield;let Me=cs(99);for(let Z of o.woods){let N=b(Z),Y=N.filter((U,V)=>!(V%2)),X=N.filter((U,V)=>V%2),k=Math.min(...Y),c=Math.max(...Y),x=Math.min(...X),E=Math.max(...X),z=(c-k)*(E-x)/(D?85:52);for(let U=0;U<z;U++){let V=k+Me()*(c-k),K=x+Me()*(E-x);Ui(N,V,K)&&T(V,K,4)&&Kt.push([V,-.1,K,2.6+Me()*2.4])}}yield;let Ae=b(o.pave),Ne=[f(513+(-113*.685+1.1)/.192),u(763+(213*.685+38.7)/.192)];Kt.push([Ne[0],-.1,Ne[1],6.5]),_.flat(Array.from({length:48},(Z,N)=>N%2?Ne[1]+Math.sin((N>>1)*Math.PI/12)*17.5:Ne[0]+Math.cos((N>>1)*Math.PI/12)*17.5),[],-.03,!0,p("#8fae66")),yield;let ne=new $n;if(Mi(Kt,ne,!0),C.add(ne),yield,Xt.length){let Z=new mi(Ki,new vi({color:"#7c8488"}),Xt.length*2),N=new mi(Ki,nd,Xt.length),Y=new _n,X=new Ei,k=Oe(0,1,0);Xt.forEach((c,x)=>{let E=[-Math.sin(c[2]),Math.cos(c[2])];X.setFromAxisAngle(k,-c[2]),Y.compose(Oe(c[0],4.4,c[1]),X,Oe(.14,9,.14)),Z.setMatrixAt(x*2,Y),Y.compose(Oe(c[0]+E[0]*1.2,8.9,c[1]+E[1]*1.2),X,Oe(.1,.1,2.5)),Z.setMatrixAt(x*2+1,Y),Y.compose(Oe(c[0]+E[0]*2.2,8.82,c[1]+E[1]*2.2),X,Oe(.3,.08,.9)),N.setMatrixAt(x,Y)}),C.add(Z,N)}yield;for(let Z=0;Z<o.stops.length;Z+=2){let N=f(o.stops[Z]),Y=u(o.stops[Z+1]),X=Z?Math.PI/2:0;_.box(N,Y,5,1.9,X,2.5,2.65,p("#2f7d6b")),_.box(N,Y,3.6,.5,X,.35,.45,p("#a9805a"));for(let k of[-2.2,2.2])_.box(N+Math.cos(X)*k,Y+Math.sin(X)*k,.1,.1,X,-.1,2.5,ki)}yield;let Mn=new Set,at=[];for(let Z of $)if(Z.n&&!(Mn.has(Z.n)&&!/Bestari|Multimedia/.test(Z.n))&&!at.some(N=>N[0]===Z.n)){Mn.add(Z.n),at.push([Z.n]);let N=document.createElement("canvas");N.width=512,N.height=64;let Y=N.getContext("2d");Y.font="700 44px system-ui",Y.textAlign="center",Y.textBaseline="middle",Y.lineWidth=9,Y.lineJoin="round",Y.strokeStyle="#ffffffe6",Y.strokeText(Z.n,256,33),Y.fillStyle="#26323a",Y.fillText(Z.n,256,33);let X=new Xi(N);X.colorSpace=oi,X.anisotropy=8;let k=new ni(new xa(56,7),new pi({map:X,transparent:!0,depthWrite:!1,toneMapped:!1})),c=w(Z,Z.L*(/Sepang/.test(Z.n)?.5:.56),0);k.rotation.set(-Math.PI/2,0,-c[2],"YXZ"),k.rotation.set(-Math.PI/2,0,0),k.rotateZ(-c[2]),k.position.set(c[0],.25,c[1]),k.renderOrder=5,k.an=c[2],af.push(k),C.add(k)}return yield,C.add(...[_.mesh(It.wall),d.mesh(It.road,!1),M.mesh(It.plain,!1),ut.mesh(O(F.tower)),_t.mesh(It.tile),...Object.entries(A).map(([Z,N])=>N.mesh(It[Z],!1))].filter(Boolean)),{cars(Z,N){let Y=[];for(let U of $)if(U.w>=7&&U.L>90&&U.i!==13)for(let V=0;V<U.lanes;V++){let K=(U.w-.8)/U.lanes,rt=!U.one&&V>=U.lanes/2,nt=-U.w/2+.4+K*(V+.5),st=[];for(let Et=Cn()*40;Et<U.L-8;Et+=26+Cn()*75)st.push({q:U,off:nt,back:rt,s:Et,v:9,bike:Cn()<.24,top:(U.w>10?13:8)*(.8+Cn()*.35)});st.sort((Et,zt)=>zt.s-Et.s),st.forEach((Et,zt)=>{Et.row=st}),Y.push(...st)}let X=Y.filter(U=>!U.bike),k=Y.filter(U=>U.bike),c=Z(X.map(()=>[0,-.05,0,0]),C),x=N(k.map(()=>[0,-.05,0,0]),C);if(!c)return;X.forEach((U,V)=>{U.n=V}),k.forEach((U,V)=>{U.n=V});let E=[...new Set(Y.map(U=>U.row))],z=0;Ca=U=>{z=(z+U)%34;let V=K=>/Multimedia/.test(K.n)?z<14:z>17&&z<31;Ct.forEach((K,rt)=>K.material.color.set(V(mt[rt])?"#28d35c":"#ff3b30"));for(let K of E){K.sort((rt,nt)=>nt.s-rt.s);for(let rt=0;rt<K.length;rt++){let nt=K[rt],st=nt.q,Et=rt?K[rt-1].s-7.5:1e9;st.stop>0&&!V(st)&&nt.s<=st.stop-2.4&&(Et=Math.min(Et,st.stop-2.4));let zt=Et-nt.s,bt=zt<1?0:Math.min(nt.top,zt*.9);nt.v+=ii(bt-nt.v,-9*U,3.5*U),zt<.4&&(nt.v=0),nt.s+=Math.max(0,nt.v)*U,nt.s>st.L-1&&K[K.length-1].s>14?(nt.s=0,nt.v=nt.top):nt.s>st.L-1&&(nt.s=st.L-1);let ge=w(st,nt.back?st.L-nt.s:nt.s,nt.off);(nt.bike?x:c)(nt.n,ge[0],-.05,ge[1],ge[2]+(nt.back?Math.PI:0))}}c.done(),x&&x.done()},Ca(.02)}}}if(yield,s){yield;let o=new Ie,_=new Ie,d=new Ie,M=new Ie,A=p("#c27a56"),R=p("#34363b");yield;for(let[N,Y]of s.roofs){let[X,k,c,x]=N.map(zt=>[f(zt[0]),u(zt[1])]),E=(zt,bt)=>[zt[0]+(bt[0]-zt[0])*.27,zt[1]+(bt[1]-zt[1])*.27],z=E(X,c),U=E(k,x),V=(zt,bt)=>[(zt[0]+bt[0])/2,(zt[1]+bt[1])/2],K=V(z,c),rt=V(U,x),nt=Y+.35,st=Y+3.3,Et=(zt,bt)=>[zt[0]+(zt[0]-bt[0])*.1,zt[1]+(zt[1]-bt[1])*.1];for(let[zt,bt]of[[Et(z,K),Et(U,rt)],[Et(c,K),Et(x,rt)]]){let ge=Math.hypot(bt[0]-zt[0],bt[1]-zt[1]),Ut=Math.hypot(zt[0]-K[0],zt[1]-K[1]),Yt=Math.hypot(Ut,3.4),yt=Oe(zt[0]-K[0],0,zt[1]-K[1]).normalize().multiplyScalar(.55);o.quad([zt[0],nt-.3,zt[1]],[bt[0],nt-.3,bt[1]],[rt[0],st,rt[1]],[K[0],st,K[1]],[yt.x,.83,yt.z],A,[[0,0],[ge,0],[ge,Yt],[0,Yt]]);let Ht=Math.max(1,Math.round(ge/6.7));for(let kt=0;kt<=Ht;kt++){let oe=kt/Ht,ie=[zt[0]+(bt[0]-zt[0])*oe,zt[1]+(bt[1]-zt[1])*oe],wt=[K[0]+(rt[0]-K[0])*oe,K[1]+(rt[1]-K[1])*oe],ct=(bt[0]-zt[0])/ge*.42,Ft=(bt[1]-zt[1])/ge*.42;o.quad([ie[0]-ct,nt-.22,ie[1]-Ft],[ie[0]+ct,nt-.22,ie[1]+Ft],[wt[0]+ct,st+.1,wt[1]+Ft],[wt[0]-ct,st+.1,wt[1]-Ft],[yt.x,.83,yt.z],R)}}for(let[zt,bt,ge]of[[z,c,K],[U,x,rt]]){let Ut=Oe(zt[1]-bt[1],0,bt[0]-zt[0]).normalize();_.tri([zt[0],nt,zt[1]],[bt[0],nt,bt[1]],[ge[0],st,ge[1]],[Ut.x,0,Ut.z],[0,0],[8,0],[4,3],Ps[0])}{let zt=Math.hypot(k[0]-X[0],k[1]-X[1]),bt=Math.max(1,Math.round(zt/6.7)),ge=Math.atan2(k[1]-X[1],k[0]-X[0]),Ut=Math.hypot(z[0]-X[0],z[1]-X[1]),Yt=(kt,oe)=>[X[0]+(k[0]-X[0])*kt+(z[0]-X[0])*oe,X[1]+(k[1]-X[1])*kt+(z[1]-X[1])*oe],yt=Y+.34,Ht=[Yt(0,0),Yt(1,0),Yt(1,1),Yt(0,1)];_.quad(...Ht.map(kt=>[kt[0],yt,kt[1]]),[0,1,0],p("#cbc3b6"),Ht);{let kt=Yt(.5,0);_.box(kt[0],kt[1],zt,.16,ge,Y-.3,yt+.85,Ps[0])}for(let kt=0;kt<=bt;kt++){let oe=Yt(kt/bt,.5);if(_.box(oe[0],oe[1],.16,Ut,ge,yt,yt+1.25,Ps[0]),kt<bt&&kt%2===0){let ie=Yt((kt+.16)/bt,.72);_.box(ie[0],ie[1],1.5,1.2,ge,yt,yt+1.5,Ps[1])}}}}yield;for(let[N,Y]of s.caps){if(!N)continue;let X=b(N),k=X.length/2,c=0,x=0;for(let E=0;E<k;E++)c+=X[E*2]/k,x+=X[E*2+1]/k;for(let E=0;E<k;E++){let z=[X[E*2],X[E*2+1]],U=(E+1)%k,V=[X[U*2],X[U*2+1]],K=Oe((z[0]+V[0])/2-c,0,(z[1]+V[1])/2-x).normalize().multiplyScalar(.5),rt=Math.hypot(V[0]-z[0],V[1]-z[1]),nt=[z[0],Y-.2,z[1]],st=[V[0],Y-.2,V[1]];o.tri(nt,st,[c,Y+3.1,x],[K.x,.85,K.z],[0,0],[rt,0],[rt/2,6],A)}}yield;{let N=s.canopy.map(U=>[f(U[0]),u(U[1])]),Y=[N.reduce((U,V)=>U+V[0],0)/4,N.reduce((U,V)=>U+V[1],0)/4],X=s.top+1.2,k=N.map(U=>[Y[0]+(U[0]-Y[0])*.52,Y[1]+(U[1]-Y[1])*.52]),c=p("#f4f3ee"),x=p("#8d918d");for(let U=0;U<4;U++){let V=(U+1)%4,K=Oe((N[U][0]+N[V][0])/2-Y[0],0,(N[U][1]+N[V][1])/2-Y[1]).normalize().multiplyScalar(.4);_.quad([N[U][0],X,N[U][1]],[N[V][0],X,N[V][1]],[k[V][0],X+4,k[V][1]],[k[U][0],X+4,k[U][1]],[K.x,.9,K.z],c),_.quad([k[U][0],X+3.2,k[U][1]],[k[V][0],X+3.2,k[V][1]],[k[V][0],X+4.3,k[V][1]],[k[U][0],X+4.3,k[U][1]],[K.x*2.5,0,K.z*2.5],p("#59605f"));for(let rt=0;rt<4;rt++){let nt=rt/4,st=N[U][0]+(N[V][0]-N[U][0])*nt,Et=N[U][1]+(N[V][1]-N[U][1])*nt,zt=st+(Y[0]-st)*.04,bt=Et+(Y[1]-Et)*.04,ge=!1;for(let Ut=0;Ut<14&&!ge;Ut++)ge=[4,5,6].every(Yt=>!Ci(zt,bt,.55).some(yt=>ye(Yt,g(yt[0]),m(yt[1])))&&!ze(Yt,zt,bt,.5)),ge||(zt+=(Y[0]-zt)*.06,bt+=(Y[1]-bt)*.06);if(ge){_.box(zt,bt,.8,.8,0,y[4],X+.3,p("#e9e7e1"));for(let Ht of[4,5,6])Ge[Ht].push([zt,bt,.8]),Dt[Ht].push([zt,bt,.52]);let Ut=rt/4,Yt=[k[U][0]+(k[V][0]-k[U][0])*Ut,X+3.5,k[U][1]+(k[V][1]-k[U][1])*Ut],yt=[zt,X-.1,bt];d.beam(yt,Yt,.22,x),d.beam([zt,X-1.3,bt],[Yt[0],Yt[1]-1.4,Yt[2]],.16,x);for(let Ht=.125;Ht<1;Ht+=.125){let kt=[zt+(Yt[0]-zt)*(Ht-.06),X-1.3+3.5*(Ht-.06),bt+(Yt[2]-bt)*(Ht-.06)],oe=[zt+(Yt[0]-zt)*Ht,X-.1+3.6*Ht,bt+(Yt[2]-bt)*Ht];d.beam(kt,oe,.09,x)}}}{let rt=N[U],nt=N[V],st=.16;M.quad([rt[0],X-st,rt[1]],[nt[0],X-st,nt[1]],[k[V][0],X+4-st,k[V][1]],[k[U][0],X+4-st,k[U][1]],[-K.x,-.9,-K.z],p("#79828a"));for(let Et=.1;Et<1;Et+=.15){let zt=(bt,ge)=>[bt[0]+(ge[0]-bt[0])*Et,X-st-.1+4*Et,bt[1]+(ge[1]-bt[1])*Et];d.beam(zt(rt,k[U]),zt(nt,k[V]),.1,x)}}}_.quad(...k.map(U=>[U[0],X+4.3,U[1]]),[0,1,0],c,k);let E=new Ie;E.quad(...k.map(U=>[Y[0]+(U[0]-Y[0])*.8,X+4.12,Y[1]+(U[1]-Y[1])*.8]),[0,-1,0],p("#dfeaf0"),k),M.quad(...k.map(U=>[U[0],X+4.15,U[1]]),[0,-1,0],p("#5a6268"),k);let z=E.mesh(It.glow,!1,!1);z.material=It.sky2=It.glow.clone(),On.add(z)}yield;{let N=s.glassbox.map(E=>[f(E[0]),u(E[1])]),Y=y[5]+.3,X=(E,z)=>[(E[0]+z[0])/2,(E[1]+z[1])/2],k=X(N[0],N[1]),c=X(N[3],N[2]),x=p("#5d6f82");o.quad([N[0][0],Y,N[0][1]],[N[3][0],Y,N[3][1]],[c[0],Y+1.7,c[1]],[k[0],Y+1.7,k[1]],[-.3,.9,0],x),o.quad([N[1][0],Y,N[1][1]],[N[2][0],Y,N[2][1]],[c[0],Y+1.7,c[1]],[k[0],Y+1.7,k[1]],[.3,.9,0],x)}if(yield,On.add(o.mesh(It.tile),_.mesh(It.wall),d.mesh(It.dark,!1,!1),M.mesh(It.dark,!1,!1)),yield,s.suites){let N=s.suites,Y=Math.cos(N.a),X=Math.sin(N.a),k=(Ut,Yt)=>[f(N.o[0]+Ut*Y-Yt*X),u(N.o[1]+Ut*X+Yt*Y)],c=new Ie,x=new Ie,E=new Ie,z=[],U=p("#cfccc4"),V=p("#f1ece2"),K=p("#c4beb2"),rt=22,nt=(Ut,Yt,yt,Ht,kt,oe,ie)=>{let wt=Math.hypot(yt[0]-Yt[0],yt[1]-Yt[1]);Ut.quad([Yt[0],Ht,Yt[1]],[yt[0],Ht,yt[1]],[yt[0],kt,yt[1]],[Yt[0],kt,Yt[1]],oe,ie,[[0,0],[wt,0],[wt,kt-Ht],[0,kt-Ht]])},st=(Ut,Yt)=>[0,1,2,3,4].every(yt=>!He(yt,g(Ut),m(Yt))||!ye(yt,g(Ut),m(Yt))&&!ze(yt,Ut,Yt,.8)&&!$r.some(Ht=>Ht.l===yt&&Math.hypot(Ht.x-Ut,Ht.z-Yt)<3.2)),Et=(Ut,Yt,yt,Ht=-.1,kt=rt)=>{E.box(Ut,Yt,yt,yt,N.a,Ht,kt,U);for(let oe=0;oe<5;oe++)y[oe]>=Ht-.2&&(Ge[oe].push([Ut,Yt,yt*.75]),Dt[oe].push([Ut,Yt,yt*.6]))};for(let[Ut,Yt,yt,Ht,kt,oe,ie,wt]of N.blocks){let ct=[k(Ut,yt),k(Yt,yt),k(Yt,Ht),k(Ut,Ht)],Ft=k((Ut+Yt)/2,(yt+Ht)/2),he=ie?x:c;for(let te=0;te<4;te++){let ee=ct[te],De=ct[(te+1)%4],vn=Oe((ee[0]+De[0])/2-Ft[0],0,(ee[1]+De[1])/2-Ft[1]),re=Math.hypot(De[0]-ee[0],De[1]-ee[1]),Ue=Oe(De[1]-ee[1],0,ee[0]-De[0]).normalize();if(Ue.dot(vn)<0&&Ue.negate(),nt(he,ee,De,kt,oe,[Ue.x,0,Ue.z],Ye),!wt)continue;let je=Math.max(1,Math.round(re/3.4)),In=(En,ai,bn)=>[ee[0]+(De[0]-ee[0])*En+Ue.x*ai,bn,ee[1]+(De[1]-ee[1])*En+Ue.z*ai];for(let En=0;En<je;En++){let ai=En/je,bn=(En+1)/je,Ve=ai+(bn-ai)*.72;E.quad(In(ai,.02,oe-.1),In(Ve,.02,oe-.1),In(Ve,.75,oe+3.6),In(ai,.02,oe+3.6),[Ue.x,.1,Ue.z],V),E.quad(In(Ve,.02,oe-.1),In(bn,.02,oe-.1),In(bn,.02,oe+3.6),In(Ve,.75,oe+3.6),[Ue.x,.1,Ue.z],K)}}E.quad(...ct.map(te=>[te[0],oe+(wt?.4:0),te[1]]),[0,1,0],p("#bdbab2"),ct),E.quad(...ct.map(te=>[te[0],kt,te[1]]),[0,-1,0],p("#a9a69e"),ct)}for(let Ut=6;Ut<476;Ut+=9){let Yt=k(Ut,-109);z.push([Yt[0],46.9,Yt[1],.8+Ut*7%5*.09])}for(let Ut=30;Ut<305;Ut+=34)for(let Yt of[-104,-66]){let yt=k(Ut,Yt);E.box(yt[0],yt[1],.8,.8,N.a,46.8,49.7,U)}let zt=(Ut,Yt)=>{let yt=k(Ut[2],Ut[3]);E.beam([Ut[0],-.1,Ut[1]],[yt[0],rt+.1,yt[1]],1.1,U);for(let Ht=0;Ht<5;Ht++){let kt=y[Ht]/rt,oe=Ut[0]+(yt[0]-Ut[0])*kt,ie=Ut[1]+(yt[1]-Ut[1])*kt;Ge[Ht].push([oe,ie,1]),Dt[Ht].push([oe,ie,.75])}};for(let Ut=332;Ut<=735;Ut+=33.5){let Yt=k(Ut,78),yt=k(Ut,70);if(st(...Yt)&&zt([...Yt,Ut,68]),Ut>490){let Ht=k(Ut,-42);st(...Ht)&&Et(...Ht,.9)}}for(let Ut=4;Ut<=480;Ut+=34)for(let Yt of[-109,-58]){let yt=k(Ut,Yt);st(...yt)&&Et(...yt,.9)}let bt=y[2],ge=rt-bt;for(let Ut=30;Ut<=302;Ut+=34){let Yt=k(Ut,-20),yt=40*r,Ht=6.2,kt=.55,oe=8.9,ie=1.5;if(!st(...Yt))continue;let wt=new kr;wt.moveTo(-yt/2,0),wt.lineTo(yt/2,0),wt.lineTo(yt/2,ge),wt.lineTo(-yt/2,ge),wt.closePath();let ct=new pa,Ft=Ht/2;ct.moveTo(-Ft+ie,kt),ct.lineTo(Ft-ie,kt),ct.quadraticCurveTo(Ft,kt,Ft,kt+ie),ct.lineTo(Ft,oe-ie),ct.quadraticCurveTo(Ft,oe,Ft-ie,oe),ct.lineTo(-Ft+ie,oe),ct.quadraticCurveTo(-Ft,oe,-Ft,oe-ie),ct.lineTo(-Ft,kt+ie),ct.quadraticCurveTo(-Ft,kt,-Ft+ie,kt),wt.holes.push(ct);let he=new ga(wt,{depth:.7,bevelEnabled:!1,curveSegments:5});he.translate(0,0,-.35),he.rotateY(Math.PI/2-N.a),he.translate(Yt[0],bt,Yt[1]);let te=he.attributes.uv;for(let re=0;re<te.count;re++)te.setXY(re,te.getX(re),te.getY(re));he.setAttribute("color",new Sn(new Float32Array(he.attributes.position.count*3).fill(.86),3));let ee=new ni(he,It.raw);ee.castShadow=ee.receiveShadow=!0,On.add(ee);let De=k(Ut,-40),vn=k(Ut,0);rn[2].push([De[0],De[1],vn[0],vn[1]]);for(let re=-38;re<=-2;re+=6){let Ue=k(Ut,re);Ge[2].push([Ue[0],Ue[1],1.2])}for(let re of[-37,-3]){let Ue=k(Ut,re);for(let je of[0,1])st(...Ue)&&(Ge[je].push([...Ue,.7]),Dt[je].push([...Ue,.55]));st(...Ue)&&E.box(Ue[0],Ue[1],.9,.9,N.a,-.1,bt,U)}for(let re=0;re<5;re++){let Ue=k(Ut+5+re*5.6,-11);Ut<300&&He(2,g(Ue[0]),m(Ue[1]))&&zi(2,Ue[0],Ue[1],.2)&&(z.push([Ue[0],bt+.1,Ue[1],.55]),Dt[2].push([Ue[0],Ue[1],.4]))}}{let Ut=b(N.plaza),Yt=new Ie;Yt.flat(Ut,[],.02,!0,p("#d9cdb8"));for(let[yt,Ht]of[[.28,.2],[.72,.24],[.5,.5],[.24,.78],[.76,.76]]){let kt=(Ut[0]*(1-yt)+Ut[2]*yt)*(1-Ht)+(Ut[6]*(1-yt)+Ut[4]*yt)*Ht,oe=(Ut[1]*(1-yt)+Ut[3]*yt)*(1-Ht)+(Ut[7]*(1-yt)+Ut[5]*yt)*Ht;Yt.flat(Array.from({length:24},(ie,wt)=>wt%2?oe+Math.sin((wt>>1)*Math.PI/6)*1.5:kt+Math.cos((wt>>1)*Math.PI/6)*1.5),[],.05,!0,p("#6b5a45"));for(let ie of[-.5,.5])z.push([kt+ie,.05,oe+ie*.6,1.15]);Dt[0].push([kt,oe,1.3]),Ge[0].push([kt,oe,1.6])}On.add(Yt.mesh(It.paver,!1))}{let[Ut,Yt]=[f(N.sign[0]),u(N.sign[1])],yt=N.sign[2],Ht=Math.cos(yt),kt=Math.sin(yt),oe=new Ie,ie=p("#e2432a"),wt=p("#8f2015"),ct=(re,Ue)=>[Ut+re*Ht-Ue*kt,Yt+re*kt+Ue*Ht],Ft=.55,he=(re,Ue,je,In)=>{let En=ct((re+Ue)/2,0);oe.box(En[0],En[1],Ue-re,Ft*2,yt,je,In,ie)};for(let re=0;re<2;re++){let Ue=-1.6,je=re;for(;Ue<6.8;){let In=[1.5,.8,1.9,1.1][je++%4],En=.1+re*1.7,ai=En+1.6;he(Ue,Ue+.09,En,ai),he(Ue+In-.09,Ue+In,En,ai),he(Ue,Ue+In,En,En+.09),he(Ue,Ue+In,ai-.09,ai),je%3===0&&he(Ue,Ue+In,En+.75,En+.83),Ue+=In+.06}}{let re=ct(-3.6,0);oe.box(re[0],re[1],3.9,Ft*2,yt,.1,3.4,ie)}let te=document.createElement("canvas");te.width=512,te.height=432;let ee=te.getContext("2d");ee.fillStyle="#e2432a",ee.fillRect(0,0,512,432),ee.fillStyle="#17140f",ee.textAlign="center",ee.font="800 84px 'Courier New',monospace",ee.fillText("TAMARIND",256,130),ee.fillText("SQUARE",256,225),ee.font="700 54px 'Courier New',monospace",ee.fillText("CYBERJAYA",256,340);let De=new Xi(te);De.colorSpace=oi;let vn=new Ie;for(let re of[-1,1]){let Ue=ct(-3.6-re*1.9,re*(Ft+.02)),je=ct(-3.6+re*1.9,re*(Ft+.02));vn.quad([Ue[0],.15,Ue[1]],[je[0],.15,je[1]],[je[0],3.35,je[1]],[Ue[0],3.35,Ue[1]],[-kt*re,0,Ht*re],Ye,[[0,0],[1,0],[1,1],[0,1]])}On.add(oe.mesh(It.plain),vn.mesh(new vi({map:De}),!1));for(let re=-6;re<8;re+=.9){let Ue=ct(re,1.3);z.push([Ue[0],-.05,Ue[1],.5])}}On.add(c.mesh(It.suite=O(F.suite,{emissiveMap:F.suiteN,emissive:p("#000")})),x.mesh(O(F.core)),E.mesh(It.wall)),qn(z,On)}yield;{let N={4:13,5:17};for(let Y of[4,5]){let X=ue[Y].find(rt=>rt[1].some(nt=>Ui(nt,420,500)));if(!X)continue;let k=b(X[1].find(rt=>Ui(rt,420,500))),c=k.length/2,x=new Ie,E=new Ie,z=[],U=f(420),V=u(510);for(let rt=0;rt<c;rt++){let nt=[k[rt*2],k[rt*2+1]],st=(rt+1)%c,Et=[k[st*2],k[st*2+1]],zt=Math.hypot(Et[0]-nt[0],Et[1]-nt[1]);if(zt<8)continue;let bt=(Et[0]-nt[0])/zt,ge=(Et[1]-nt[1])/zt,Ut=-ge,Yt=bt;(U-nt[0])*Ut+(V-nt[1])*Yt<0&&(Ut=-Ut,Yt=-Yt);let yt=Math.atan2(ge,bt),Ht=Y;for(let kt=3;kt<zt-3;kt+=6.2){let oe=[4.2,2.8,3.4][Ht++%3],ie=[2.4,1.7,2][Ht%3],wt=nt[0]+bt*kt+Ut*(ie/2+.12),ct=nt[1]+ge*kt+Yt*(ie/2+.12),Ft=y[Y];if(tn.some(ee=>Math.hypot(ee.x-wt,ee.z-ct)<ee.out+2.3)||se.some(ee=>ee.f<=Y&&ee.t>=Y-1&&Math.hypot(ee.x-wt,ee.z-ct)<ee.run/2+2.5)||ue[Y].some(ee=>ee[2]==="deck"&&Ci(wt,ct,2).some(De=>Ui(ee[0],g(De[0]),m(De[1]))))||Zr.some(ee=>Math.hypot(ee[0]-wt,ee[2]-ct)<1.6))continue;E.box(wt,ct,oe,ie,yt,Ft-.55,Ft-.02,p("#cfccc4")),x.flat([[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([ee,De])=>[wt+bt*ee*oe/2+Ut*De*ie/2,ct+ge*ee*oe/2+Yt*De*ie/2]),[],Ft,!0,p("#e9cdbd"));for(let[ee,De,vn,re]of[[0,1,oe,.14],[-1,0,.14,ie],[1,0,.14,ie]])E.box(wt+bt*ee*oe/2+Ut*De*ie/2,ct+ge*ee*oe/2+Yt*De*ie/2,vn,re,yt,Ft-.02,Ft+.75,p("#dcd9d2"));let he=wt+bt*oe*.22,te=ct+ge*oe*.22;E.box(he,te,1.15,1.15,yt,Ft,Ft+.6,p("#8d8a83")),E.box(he,te,.1,.1,yt,Ft+.6,Ft+1.9,p("#7a6a58")),z.push([he,Ft+1.75,te,1.25],[he+.3,Ft+2.25,te-.2,1],[he,Ft+.55,te,.6])}}let K=new $n;K.add(...[x.mesh(It.brick,!1),E.mesh(It.raw)].filter(Boolean)),z.length&&qn(z,K),be[Y].add(K)}}yield;for(let[N,Y]of[[339,368],[572,449]]){let X=f(N),k=u(Y),c=y[6]+3.2,x=new Ie,E=new Ie,z=p("#6d7579");if(c>s.top+6)continue;for(let V of[-2.9,0,2.9])x.beam([X+V,c,k-2.9],[X+V,c,k+2.9],.1,z),x.beam([X-2.9,c,k+V],[X+2.9,c,k+V],.1,z);E.quad([X-2.9,c+.06,k-2.9],[X+2.9,c+.06,k-2.9],[X+2.9,c+.06,k+2.9],[X-2.9,c+.06,k+2.9],[0,1,0],Ye);for(let V of[-2.9,2.9])for(let K of[-2.9,2.9]){x.beam([X+V,y[5],k+K],[X+V,c,k+K],.12,z);for(let rt of[5,6])Dt[rt].push([X+V,k+K,.12])}let U=E.mesh(It.glass,!1,!1);U.renderOrder=3,be[6].lid.add(x.mesh(It.dark),U)}yield;for(let N of tn){let Y=N.r,X=N.x,k=N.z,c=N.out,x=y[2],E=y[N.top+1],z=E+1.9,U=p("#4b5054"),V=p("#26292b"),K=(yt,Ht,kt)=>[X+Math.cos(Ht/kt*6.2832)*yt,k+Math.sin(Ht/kt*6.2832)*yt],rt=s.bare&&Math.hypot(s.bare[0]-N.u,s.bare[1]-N.v)<6,nt=yt=>Y*1.06+(c-Y*1.06)*yt,st=new Ie,Et=new Ie,zt=new Ie,bt=14,ge=7;for(let yt=0;yt<bt;yt++)for(let Ht=0;Ht<ge;Ht++){let kt=Ht/ge,oe=(Ht+1)/ge,ie=0,wt=(je,In)=>{let En=K(nt(je),yt+In+je*ie,bt);return[En[0],x+(z-x)*je,En[1]]},ct=wt(kt,0),Ft=wt(oe,0),he=wt(oe,1),te=wt(kt,1),ee=Oe((ct[0]+te[0])/2-X,0,(ct[2]+te[2])/2-k).normalize(),De=(ct[1]+he[1])/2,vn=Math.atan2((ct[2]+he[2])/2-k,(ct[0]+he[0])/2-X),re=Object.keys(N.gate).some(je=>De>y[je]-.3&&De<y[je]+2.9&&Math.abs(Math.atan2(Math.sin(vn-N.gate[je].a),Math.cos(vn-N.gate[je].a)))<.42);if(st.beam(ct,Ft,.085,U),re)continue;(Ht===3||Ht===ge-1)&&st.beam(Ft,he,.06,U),Ht&&Et.quad(ct,te,he,Ft,[ee.x,0,ee.z],Ye);let Ue=rt?0:kt*kt*1.5;if(Ht&&Cn()<Ue){let je=Cn()*3;zt.quad(ct,te,he,Ft,[ee.x,.3,ee.z],[p("#a9b56a"),p("#8f9a55"),p("#c3a878"),p("#b8c47c")][Cn()*4|0],[[je,.3],[je+.8,.3],[je+.8,.98],[je,.98]])}}{let yt=Array.from({length:bt*2},(ie,wt)=>K(nt(1),wt>>1,bt)[wt%2]),Ht=Y*1.18,kt=new Ie,oe=N.u%7*.2;kt.box(X,k,Ht,Ht,oe,E-.1,E+.55,p("#b7b3aa")),kt.box(X+Ht*.2,k-Ht*.15,1,1,oe,E+.55,E+.8,p("#8b877e"));for(let ie=0;ie<bt;ie+=2)st.beam([...K(nt(1),ie,bt)].flatMap((wt,ct)=>ct?[z,wt]:[wt]),[X+Math.cos(ie/bt*6.2832)*Ht*.5,E+.4,k+Math.sin(ie/bt*6.2832)*Ht*.5],.06,U);if(be[N.top].lid.add(kt.mesh(It.raw)),!rt){let ie=[];for(let ct=0;ct<20;ct++){let Ft=K(nt(.97)-.1,ct+Cn()*.5,20);ie.push([Ft[0],z-.55+Cn()*.3,Ft[1],.62+Cn()*.25])}qn(ie,be[N.top].lid);let wt=new Ie;for(let ct=0;ct<70;ct++){let Ft=.72+Cn()*.3,he=K(nt(Ft)+.28,Cn()*40,40),te=x+(z-x)*Ft;wt.box(he[0],he[1],.13,.13,Cn()*3,te,te+.12,p(Cn()<.8?"#d98aa8":"#f0c1cf"))}be[N.top].lid.add(wt.mesh(It.plain,!1))}}let Ut=new $n;Ut.add(st.mesh(It.dark));let Yt=Et.mesh(It.net,!1,!1);Yt.renderOrder=2,Ut.add(Yt,...[zt.mesh(It.vine)].filter(Boolean)),be[N.top].lid.add(Ut);for(let yt=2;yt<=N.top;yt++){let Ht=new $n,kt=new Ie,oe=new Ie,ie=y[yt+1]-y[yt],wt=y[yt],ct=16,Ft=Math.atan2(u(620)-k,f(400)-X),he=Math.round((Ft+6.2832)/6.2832*ct)%ct,te=Nt[yt].find(bn=>bn.pav&&Math.hypot(bn.x-N.u,bn.y-N.v)<14),ee=(bn,Ve,Gn,ri,Li=kt)=>Li.flat(Array.from({length:ct*2},(Yi,Bi)=>K(bn,Bi>>1,ct)[Bi%2]),[],Ve,Gn,ri),De=new Ie,vn=bn=>Array.from({length:32},(Ve,Gn)=>K(bn,Gn>>1,16)[Gn%2]),re=bn=>Array.from({length:ct*2},(Ve,Gn)=>K(bn,Gn>>1,ct)[Gn%2]),Ue=1.02;De.flat(re(Y),[],wt+.1,!0,p("#b98f66")),Ht.add(De.mesh(It.wood,!1)),kt.flat(re(Y*1.06),[],wt+ie-.12,!1,p("#8f8a80"));for(let bn=0;bn<ct;bn++){let Ve=K(Y*.96,bn,ct),Gn=K(Y*.96,bn+1,ct),ri=K(Y*1.08,bn,ct),Li=K(Y*1.08,bn+1,ct),Yi=Oe((Ve[0]+Gn[0])/2-X,0,(Ve[1]+Gn[1])/2-k).normalize(),Bi=[Yi.x,0,Yi.z];kt.beam([Ve[0],wt+.1,Ve[1]],[Ve[0],wt+ie-.1,Ve[1]],.09,V),kt.quad([ri[0],wt+ie-.3,ri[1]],[Li[0],wt+ie-.3,Li[1]],[Li[0],wt+ie+.06,Li[1]],[ri[0],wt+ie+.06,ri[1]],Bi,V),kt.quad([ri[0],wt-.04,ri[1]],[Li[0],wt-.04,Li[1]],[Li[0],wt+.1,Li[1]],[ri[0],wt+.1,ri[1]],Bi,U),!(yt===2&&bn===he||yt>2&&N.gate[yt]&&bn===N.gate[yt].i)&&(oe.quad([Ve[0],wt+.15,Ve[1]],[Gn[0],wt+.15,Gn[1]],[Gn[0],wt+ie-.3,Gn[1]],[Ve[0],wt+ie-.3,Ve[1]],Bi,Ye),kt.beam([Ve[0],wt+1.05,Ve[1]],[Gn[0],wt+1.05,Gn[1]],.05,V),rn[yt].push([Ve[0],Ve[1],Gn[0],Gn[1]]))}let je=K(Y*.5,he+ct/2,ct),In=Math.atan2(je[1]-k,je[0]-X)+Math.PI/2;kt.box(je[0],je[1],Y*.85,.55,In,wt+.1,wt+1.12,p("#7a5338")),kt.box(je[0],je[1],Y*.9,.62,In,wt+1.12,wt+1.17,p("#e9e5da")),Dt[yt].push([je[0],je[1],.55]);for(let bn of[-.42,.42]){let Ve=K(Y*.52,he+bn*ct*.62,ct);kt.box(Ve[0],Ve[1],.7,.7,In,wt+.78,wt+.83,p("#a9805a")),kt.box(Ve[0],Ve[1],.09,.09,In,wt+.1,wt+.78,V),kt.box(Ve[0]+Math.cos(In)*.62,Ve[1]+Math.sin(In)*.62,.38,.38,In,wt+.1,wt+.54,p("#3a4247")),Dt[yt].push([Ve[0],Ve[1],.4])}let En=new Ie;for(let bn=0;bn<6;bn++){let Ve=K(Y*.66,bn,6);En.box(Ve[0],Ve[1],.24,.24,bn,wt+ie-.5,wt+ie-.4,Aa),kt.beam([Ve[0],wt+ie-.4,Ve[1]],[Ve[0],wt+ie-.12,Ve[1]],.02,V)}Ht.add(kt.mesh(It.plain),En.mesh(It.glow,!1,!1));let ai=oe.mesh(It.glass,!1,!1);if(ai.renderOrder=3,Ht.add(ai),te&&te.r[0]){let bn=new Ie,Ve=Math.min(3,Y*.95),Gn=Ve/5.3,ri=Se(ve.get(te.r[0]));for(let Qe of[0,ct/4,ct/2,ct*3/4]){let ln=(he+.5+Qe)/ct*6.2832,_e=Math.cos(ln),xe=Math.sin(ln),Je=X+_e*Y*1.13,Fn=k+xe*Y*1.13;bn.quad([Je-xe*Ve/2,wt+ie-.62,Fn+_e*Ve/2],[Je+xe*Ve/2,wt+ie-.62,Fn-_e*Ve/2],[Je+xe*Ve/2,wt+ie-.62+Gn,Fn-_e*Ve/2],[Je-xe*Ve/2,wt+ie-.62+Gn,Fn+_e*Ve/2],[_e,0,xe],Ye,ri)}let Li=bn.mesh(Rn,!1,!1);Ht.add(Li);let Yi=Y*1.8,Bi=Yi/5.3;for(let Qe of[0,1]){let ln=new Ie;ln.quad([X-Yi/2,wt+3.3,k+Bi/2],[X+Yi/2,wt+3.3,k+Bi/2],[X+Yi/2,wt+3.3,k-Bi/2],[X-Yi/2,wt+3.3,k-Bi/2],[0,1,0],Ye,Qe?[ri[2],ri[3],ri[0],ri[1]]:ri);let _e=ln.mesh(Zn,!1,!1);_e.renderOrder=4,_e.way=Qe,An.push(_e),be[yt].tags.add(_e)}}be[yt].add(Ht)}}yield;let it=new ni(new br(1500,48),ce(F.grass.clone(),{vertexColors:!1,color:"#8aa564"}));it.material.map.repeat.set(200,200),it.rotation.x=-Math.PI/2,it.position.y=-.12,it.receiveShadow=!0,C.add(it),yield;{let N=cs(808),Y=[],X=[],k=p("#dcebf3");[[1010,34,26,"#6f9463",.32],[1190,62,46,"#6d8f7c",.5],[1390,105,74,"#7f9db0",.66]].forEach(([rt,nt,st,Et,zt],bt)=>{let ge=yt=>nt+st*(.5*Math.sin(yt*3+bt*2)+.3*Math.sin(yt*7.3+bt)+.2*Math.sin(yt*17+bt*5)+.1*Math.sin(yt*41)),Ut=p(Et).lerp(k,zt),Yt=p(Et).lerp(k,Math.min(1,zt+.22));for(let yt=0;yt<150;yt++){let Ht=yt/150*6.28319,kt=(yt+1)/150*6.28319,oe=[Math.cos(Ht)*rt,Math.sin(Ht)*rt],ie=[Math.cos(kt)*rt,Math.sin(kt)*rt],wt=Math.max(4,ge(Ht)),ct=Math.max(4,ge(yt===149?0:kt));for(let[Ft,he,te]of[[oe,-2,Yt],[ie,-2,Yt],[ie,ct,Ut],[oe,-2,Yt],[ie,ct,Ut],[oe,wt,Ut]])Y.push(Ft[0],he,Ft[1]),X.push(te.r,te.g,te.b)}});let c=new Ti;c.setAttribute("position",new Sn(Y,3)),c.setAttribute("color",new Sn(X,3)),It.hill=new pi({vertexColors:!0,side:Ri,fog:!1,toneMapped:!0}),C.add(new ni(c,It.hill));let x=new _n,E=new Ei,z=Oe(0,1,0);It.farB=new vi({map:F.far});let U=new mi(Ki,It.farB,74);for(let rt=0;rt<74;rt++){let nt=rt<40?-2.5+N()*2.3:N()*6.283,st=520+N()*420,Et=rt%5===0?70+N()*70:14+N()*42;x.compose(Oe(Math.cos(nt)*st,Et/2-.2,Math.sin(nt)*st),E.setFromAxisAngle(z,N()*3),Oe(18+N()*34,Et,16+N()*16)),U.setMatrixAt(rt,x),U.setColorAt(rt,p(["#ffffff","#e8e2d6","#d9e2e8","#f2e9dd"][N()*4|0]))}C.add(U);let V=D?420:700,K=new mi(new fl(1,1),new vi,V);for(let rt=0;rt<V;rt++){let nt=N()*6.283,st=430+Math.sqrt(N())*540,Et=7+N()*15;x.compose(Oe(Math.cos(nt)*st,Et*.28,Math.sin(nt)*st),E.setFromAxisAngle(z,N()*6),Oe(Et,Et*(.55+N()*.3),Et)),K.setMatrixAt(rt,x),K.setColorAt(rt,p(["#5d7f45","#6c8f4e","#4e7040","#7a9a57"][N()*4|0]))}C.add(K)}yield .8;let $=yield*F0(s.city),w=new kr;[[-2.1,.35],[2.1,.35],[2.15,.75],[1.95,.9],[1.15,1],[.55,1.48],[-1.15,1.48],[-1.85,1],[-2.15,.92]].forEach((N,Y)=>Y?w.lineTo(...N):w.moveTo(...N));let B=new ga(w,{depth:1.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.08,bevelSegments:1});B.translate(0,0,-.85);let Q=["#d8dadb","#2c3035","#8b1f24","#e9e9e6","#3a5575","#7b8287"].map(p),j=[[2.17,.66,.62,.06,.15,.36,"#f4f6f2"],[2.17,.66,-.62,.06,.15,.36,"#f4f6f2"],[-2.17,.74,.66,.06,.17,.3,"#c22a24"],[-2.17,.74,-.66,.06,.17,.3,"#c22a24"],[2.2,.42,0,.04,.12,.5,"#e8e8e4"],[-2.2,.6,0,.04,.12,.5,"#e8e8e4"],[.78,.98,0,.16,.12,2.12,"#2a2f32"],[2.19,.56,0,.05,.1,1,"#1c2227"],[0,.3,0,1.9,.1,1.82,"#1c2227"]],pt=[[1.35,.82],[1.35,-.82],[-1.35,.82],[-1.35,-.82]],mt=new ir(.32,.32,.22,D?8:12).rotateX(Math.PI/2),Ct=new ir(.19,.19,.235,D?6:10).rotateX(Math.PI/2),ut=new kr;[[1.2,1.02],[.74,1.4],[-1.37,1.4],[-1.91,1.02]].forEach((N,Y)=>Y?ut.lineTo(...N):ut.moveTo(...N));let _t=new ga(ut,{depth:1.88,bevelEnabled:!1});_t.translate(0,0,-.94);let gt=j.length;yield;let Bt=(N,Y)=>{if(!N.length)return;let X=new mi(B,new Sr({roughness:.35,metalness:.3,envMap:Tt}),N.length),k=new mi(_t,new Sr({color:"#1a2024",roughness:.12,metalness:.5,envMap:Tt}),N.length),c=new mi(mt,new vi({color:"#1b1e20"}),N.length*4),x=new mi(Ct,new vi({color:"#a9b0b4"}),N.length*4),E=Et=>{k.setMatrixAt(Et,U),pt.forEach((zt,bt)=>{V.compose(Oe(zt[0],.32,zt[1]),rt,Oe(1,1,1)).premultiply(U),c.setMatrixAt(Et*4+bt,V),x.setMatrixAt(Et*4+bt,V)})},z=new mi(Ki,new vi,N.length*gt),U=new _n,V=new _n,K=new Ei,rt=new Ei;N.forEach((Et,zt)=>{U.compose(Oe(Et[0],Et[1],Et[2]),K.setFromAxisAngle(Oe(0,1,0),-Et[3]),Oe(1,1,1)),X.setMatrixAt(zt,U),E(zt),X.setColorAt(zt,Q[Cn()*6|0]),j.forEach((bt,ge)=>{V.compose(Oe(bt[0],bt[1],bt[2]),rt,Oe(bt[3],bt[4],bt[5])),z.setMatrixAt(zt*gt+ge,V.premultiply(U)),z.setColorAt(zt*gt+ge,p(bt[6]||"#1c2227"))})}),X.castShadow=!0,X.receiveShadow=!0,Y.add(X,z,k,c,x),X.castShadow=Y!==C;let nt=(Et,zt,bt,ge,Ut)=>{U.compose(Oe(zt,bt,ge),K.setFromAxisAngle(Oe(0,1,0),-Ut),Oe(1,1,1)),X.setMatrixAt(Et,U),E(Et),j.forEach((Yt,yt)=>{V.compose(Oe(Yt[0],Yt[1],Yt[2]),rt,Oe(Yt[3],Yt[4],Yt[5])),z.setMatrixAt(Et*gt+yt,V.premultiply(U))})};if(nt.done=()=>{for(let Et of[X,z,k,c,x])Et.instanceMatrix.needsUpdate=!0},Y===C||N.live)for(let Et of[X,z,k,c,x])Et.frustumCulled=!1;let st=be.indexOf(Y);return st>=0&&sn.push(...[X,z,k,c,x].map(Et=>[Et,st,260])),nt};yield;let me=(N,Y,X,k,c)=>{let E=(z,U,V)=>[Y+Math.cos(z*Math.PI*2/12)*V,X+Math.sin(z*Math.PI*2/12)*V,U];for(let z=0;z<12;z++){let U=(z+.5)*Math.PI*2/12,V=[Math.cos(U),Math.sin(U),0];N.quad(E(z,-k,X),E(z+1,-k,X),E(z+1,k,X),E(z,k,X),V,c);for(let K of[-1,1])N.quad(E(z,K*k,X),E(z+1,K*k,X),E(z+1,K*k,X*.72),E(z,K*k,X*.72),[0,0,K],c)}},T=N=>N.mesh(It.plain).geometry,Kt=p("#22262a"),Xt=p("#9aa2a6");yield;let Me=(()=>{let N=new Ie,Y=new Ie,X=new Ie;N.beam([.42,.62,0],[.05,.5,0],.2,Ye),N.beam([.52,1,0],[.44,.55,0],.22,Ye),N.beam([-.2,.72,0],[-.72,.82,0],.2,Ye),N.box(.6,0,.34,.1,0,.6,.66,Ye);for(let k of[.62,-.6])me(Y,k,.29,.05,Kt);Y.box(-.25,0,.8,.24,0,.76,.84,Kt),Y.box(-.1,0,.36,.26,0,.28,.52,Xt),Y.beam([.62,.3,0],[.5,1,0],.06,Xt),Y.beam([.48,1.04,-.32],[.48,1.04,.32],.045,Kt),Y.beam([-.6,.3,.1],[-.05,.42,.1],.06,Xt),Y.beam([-.8,.34,-.12],[-.1,.34,-.12],.07,Xt),Y.box(.6,0,.05,.16,0,.86,.98,p("#f4f6f2")),Y.box(-.76,0,.05,.14,0,.78,.86,p("#c22a24"));for(let k of[-.3,.3])Y.box(.5,k,.02,.1,0,1.08,1.18,Kt);return X.beam([-.18,.86,0],[-.05,1.42,0],.3,Ye),[T(N),T(Y)]})();yield;let Ae=(()=>{let N=new Ie,Y=p("#c98f66"),X=p("#2f3a4a");N.beam([-.2,.82,0],[-.04,1.36,0],.32,Ye);for(let k of[-1,1])N.beam([-.2,.86,k*.1],[.18,.74,k*.17],.14,X),N.beam([.18,.74,k*.17],[.06,.34,k*.17],.11,X),N.beam([-.05,1.3,k*.17],[.2,1.06,k*.27],.09,Ye),N.beam([.2,1.06,k*.27],[.46,1.05,k*.27],.075,Y);return N.box(-.01,0,.13,.13,0,1.34,1.44,Y),T(N)})(),Ne=(()=>{let N=new Rs(.15,12,10);return N.translate(.01,1.53,0),N})();yield;let ne=(()=>{let N=new Ie,Y=new Ie;for(let k of[.52,-.5])me(Y,k,.33,.018,Kt);let X=(k,c,x=.035)=>N.beam([...k,0],[...c,0],x,Ye);return X([.42,.78],[-.08,.3]),X([.4,.82],[-.2,.8]),X([-.2,.86],[-.08,.3]),X([-.5,.33],[-.08,.3]),X([-.5,.33],[-.2,.78]),X([.52,.33],[.4,.95]),Y.beam([.38,.98,-.26],[.38,.98,.26],.03,Kt),Y.box(-.22,0,.26,.14,0,.88,.93,Kt),Y.box(-.08,0,.2,.03,0,.24,.36,Xt),[T(N),T(Y)]})();yield;let Mn=["#b3262b","#1f4f9a","#22262a","#e4e6e6","#d9822b","#2f7d5b"].map(p),at=([N,Y],X,k,c)=>{if(!X.length)return null;let x=()=>new vi({vertexColors:!0}),E=[new mi(N,x(),X.length),new mi(Y,x(),X.length)],z=cs(X.length+77);c&&E.push(new mi(Ae,x(),X.length),new mi(Ne,new vi,X.length));let U=new _n,V=new Ei,K=Oe(0,1,0),rt=(st,Et,zt,bt,ge)=>{U.compose(Oe(Et,zt,bt),V.setFromAxisAngle(K,-ge),Oe(1,1,1)),E.forEach(Ut=>Ut.setMatrixAt(st,U))};X.forEach((st,Et)=>{rt(Et,st[0],st[1],st[2],st[3]),E[0].setColorAt(Et,Mn[z()*6|0]),c&&(E[2].setColorAt(Et,p(["#a8463c","#4f7fa8","#5f7a68","#33383b","#c79a55"][z()*5|0])),E[3].setColorAt(Et,Mn[z()*6|0]))}),rt.done=()=>E.forEach(st=>{st.instanceMatrix.needsUpdate=!0});let nt=be.indexOf(k);return E.forEach(st=>{st.castShadow=nt<0||!c,c&&(st.frustumCulled=!1),k.add(st),nt>=0&&sn.push([st,nt,200])}),rt};yield;let Z=N=>{let Y=cs(31+N),X=new Ie,k=Object.assign([],{bikes:[]}),c=e.levels[N].base||ue[N][0][0],x=b(c),E=x.filter((U,V)=>!(V%2)),z=x.filter((U,V)=>V%2);for(let U=Math.min(...E)+6;U<Math.max(...E)-4;U+=16)for(let V of[0,5.4])for(let K=Math.min(...z)+5;K<Math.max(...z)-4;K+=2.7){let rt=Y()>.52;if(!([[-3,-1.5],[3,-1.5],[3,1.5],[-3,1.5]].some(nt=>{let st=g(U+V+nt[0]),Et=m(K+nt[1]);return!He(N,st,Et)||ye(N,st,Et)||(e.levels[N].flats||[]).some(zt=>zt[0]<2&&Ui(zt[1],st,Et))})||[-1.5,0,1.5].some(nt=>Ge[N].some(st=>Math.hypot(st[0]-U-V-nt,st[1]-K)<st[2]+.75))||se.some(nt=>Math.hypot(nt.x-U-V,nt.z-K)<nt.run/2+4)||e.levels[N].pins.some(nt=>Math.hypot(f(nt[1])-U-V,u(nt[2])-K)<4.5))){for(let nt of[-1.35,1.35])X.box(U+V,K+nt,4.8,.1,0,y[N]-.02,y[N]+.012,Ye);if(rt){if(Y()<.09){for(let nt=0;nt<6;nt++)Y()<.85&&k.bikes.push([U+V-1.95+nt*.78,y[N],K+(Y()-.5)*.2,Math.PI/2+(Y()-.5)*.12]);for(let nt of[-1.5,0,1.5])Dt[N].push([U+V+nt,K,.95]);continue}k.push([U+V,y[N],K,V?Math.PI:0]);for(let nt of[-1.5,0,1.5])Dt[N].push([U+V+nt,K,.95])}}}return be[N].add(X.mesh(It.plain,!1)),k};for(let N of[0,1]){yield;let Y=Z(N);Bt(Y,be[N]),at(Me,Y.bikes,be[N])}$.cars(Bt,(N,Y)=>at(Me,N,Y,!0)),yield;for(let N=2;N<v;N++){let Y=(s.parked||[]).filter(k=>k[0]===N&&!ye(N,k[1],k[2])&&!ze(N,f(k[1]),u(k[2]),1.3));if(Y.length){let k=new Ie;Bt(Y.map(c=>[f(c[1]),y[N],u(c[2]),c[3]*Math.PI/180]),be[N]);for(let c of Y){for(let x of[-1.5,0,1.5])Dt[N].push([f(c[1])+x,u(c[2]),.95]);for(let x of[-2.55,2.55])k.box(f(c[1])+x,u(c[2]),.08,2.1,0,y[N],y[N]+.064,Ye)}be[N].add(k.mesh(It.plain,!1))}let X=(s.cross||[]).filter(k=>k[0]===N);if(X.length){let k=new Ie;for(let[,c,x,E,z]of X){for(let U=-1.6;U<=1.6;U+=.8)k.box(f((c+E)/2)+U,u((x+z)/2),.42,Math.abs(z-x)*r,0,y[N],y[N]+.072,Ye);for(let U of[-1,1])for(let V of[x-6,z+6]){let K=f(c)+U*2.6,rt=u(V);k.box(K,rt,.36,.36,0,y[N],y[N]+.05,p("#1f2326"));for(let nt=0;nt<5;nt++)k.box(K,rt,.26-nt*.045,.26-nt*.045,.4,y[N]+.05+nt*.13,y[N]+.18+nt*.13,nt===2?Ye:p("#e2542b"));Dt[N].push([K,rt,.16])}}be[N].add(k.mesh(It.plain))}}yield;{let Y=[],X=new Ie;for(let[c,x]of[[290,690],[540,690],[330,760]])for(let E=0;E<6;E++){let z=f(c)+E*.75,U=u(x);if(zi(2,z,U,.8)){for(let V of[-.42,.42])X.beam([z,y[2],U+V],[z,y[2]+.78,U+V],.045,p("#9aa2a6"));X.beam([z,y[2]+.78,U-.42],[z,y[2]+.78,U+.42],.045,p("#9aa2a6")),E!==3&&Y.push([z+.2,y[2],U,Math.PI/2]),Dt[2].push([z,U,.42]),Ge[2].push([z,U,.7])}}at(ne,Y,be[2]);let k=X.mesh(It.plain);k&&be[2].add(k)}yield;{let N=[],Y=z=>{let U=z;for(let V=0;V<2;V++)U=U.flatMap((K,rt)=>{let nt=U[(rt+1)%U.length];return[[K[0]*.75+nt[0]*.25,K[1]*.75+nt[1]*.25],[K[0]*.25+nt[0]*.75,K[1]*.25+nt[1]*.75]]});return U},X=(z,U)=>{let V=[0];for(let K=1;K<=U.length;K++){let rt=U[K-1],nt=U[K%U.length];V.push(V[K-1]+Math.hypot(nt[0]-rt[0],nt[1]-rt[1]))}N.push({l:z,p:U,at:V,L:V[U.length]})};for(let[z,U]of i.drives||[]){let V=[];for(let K=0;K<U.length;K+=2)V.push([f(U[K]),u(U[K+1])]);X(z,Y(V))}for(let[z,U,V]of s.lanes||[]){let K=[];for(let bt=0;bt<V.length;bt+=2)K.push([f(V[bt]),u(V[bt+1])]);let rt=bt=>K.map((ge,Ut)=>{let Yt=K[Math.max(0,Ut-1)],yt=K[Math.min(K.length-1,Ut+1)],Ht=Math.hypot(yt[0]-Yt[0],yt[1]-Yt[1])||1;return[ge[0]+(yt[1]-Yt[1])/Ht*bt,ge[1]-(yt[0]-Yt[0])/Ht*bt]}),nt=U/4,st=(bt,ge,Ut)=>{let Yt=Math.hypot(bt[0]-ge[0],bt[1]-ge[1])||1;return[bt[0]+(bt[0]-ge[0])/Yt*Ut,bt[1]+(bt[1]-ge[1])/Yt*Ut]},Et=bt=>bt.flatMap((ge,Ut)=>{let Yt=bt[(Ut+1)%bt.length],yt=Math.hypot(Yt[0]-ge[0],Yt[1]-ge[1]),Ht=Math.max(1,Math.round(yt/6));return Array.from({length:Ht},(kt,oe)=>[ge[0]+(Yt[0]-ge[0])*oe/Ht,ge[1]+(Yt[1]-ge[1])*oe/Ht])}),zt=K.length;X(z,Y(Et([...rt(nt),...rt(-nt).reverse()])))}let k=[],c=cs(4711);N.forEach((z,U)=>{let V=Math.max(1,Math.min(D?3:5,Math.floor(z.L/42)));for(let K=0;K<V;K++)k.push({lp:z,s:(K+c()*.3)/V*z.L,v:2,top:3+c()*1.2,bike:c()<.3,x:0,z:0,an:0})});let x=[];for(let z=0;z<v;z++)for(let U of[!1,!0]){let V=k.filter(nt=>nt.lp.l===z&&nt.bike===U);if(!V.length)continue;let K=Object.assign(V.map(()=>[0,y[z],0,0]),{live:1}),rt=U?at(Me,K,be[z],!0):Bt(K,be[z]);V.forEach((nt,st)=>{nt.i=st,nt.put=rt}),x.push([z,V,rt])}let E=(z,U)=>{U=(U%z.L+z.L)%z.L;let V=0,K=z.at.length-1;for(;K-V>1;){let Et=V+K>>1;z.at[Et]<=U?V=Et:K=Et}let rt=z.p[V%z.p.length],nt=z.p[(V+1)%z.p.length],st=(U-z.at[V])/(z.at[V+1]-z.at[V]||1);return[rt[0]+(nt[0]-rt[0])*st,rt[1]+(nt[1]-rt[1])*st]};for(let z of k){let U=E(z.lp,z.s);z.x=U[0],z.z=U[1]}fr={V1:k,LP:N,tick(z){let U=on==="in"?tt.l:hi,V=bs&&bs.on&&U!=null?bs.LV[U]||[]:[];for(let[K,rt,nt]of x)if(on==="in"?K===U||Math.abs(K-U)<2:hi===K&&Yn.d<200){for(let st of rt){let Et=E(st.lp,st.s-(st.bike?.6:1.3)),zt=E(st.lp,st.s+(st.bike?.6:1.3)),bt=Math.cos(st.an),ge=Math.sin(st.an),Ut=st.top,Yt=st.bike?.7:1.25,yt=st.bike?1:2.3,Ht=(wt,ct,Ft,he)=>{let te=wt-st.x,ee=ct-st.z,De=te*bt+ee*ge,vn=Math.abs(-te*ge+ee*bt);De>0&&De<yt+7&&vn<Yt+Ft&&(Ut=Math.min(Ut,Math.max(0,(De-yt-Ft-he)*1.1)))};if(on==="in"&&!gn&&K===tt.l&&!Er&&Ht(tt.x,tt.z,.35,.9),K===U)for(let wt of V)wt.path&&!(wt.wait>0)&&Math.abs(wt.x-st.x)<9&&Math.abs(wt.z-st.z)<9&&Ht(wt.x,wt.z,.3,.5);for(let wt of k)if(wt!==st&&wt.lp.l===K&&Math.abs(wt.x-st.x)<12&&Math.abs(wt.z-st.z)<12){let ct=wt.lp===st.lp?((wt.s-st.s)%wt.lp.L+wt.lp.L)%wt.lp.L:0;if(wt.lp===st.lp?ct>13:st.jam>5&&!(wt.jam>5&&wt.jam>st.jam))continue;(wt.lp===st.lp||wt.i+(wt.bike?100:0)<st.i+(st.bike?100:0)||Math.cos(wt.an-st.an)>.6)&&Ht(wt.x,wt.z,wt.bike?.4:.9,wt.bike?1.2:2.6)}let kt=Math.atan2(zt[1]-Et[1],zt[0]-Et[0]),oe=Math.atan2(Math.sin(kt-st.an),Math.cos(kt-st.an));Ut=Math.min(Ut,4.2-Math.min(2.6,Math.abs(oe)*9)),st.jam=st.v<.05?(st.jam||0)+z:st.jam>5?st.jam-z*.5:0,st.v+=ii(Ut-st.v,-7*z,2.2*z),st.v<.02&&(st.v=0),st.s+=st.v*z,st.an=st.set?st.an+oe*(1-Math.exp(-z*7)):kt,st.set=1;let ie=E(st.lp,st.s);st.x=ie[0],st.z=ie[1],nt(st.i,ie[0],y[K]+(K>1?.05:0),ie[1],st.an)}nt.done(),an=Math.max(an,1)}}},N0=()=>fr.tick(.01)}}else{let o=new ni(new br(ot*6,48),new vi({color:"#93ab72"}));o.rotation.x=-Math.PI/2,o.position.y=-.4,o.receiveShadow=!0,C.add(o)}yield,(function(){let _=D?256:384,d=D?420:640,M=4,A=v>4?2:1,R=new Uint8Array(_*M*d*A*4),it=document.createElement("canvas");it.width=_,it.height=d;let $=it.getContext("2d",{willReadFrequently:!0}),w=ut=>(ut-f(0))/(1e3*r)*_,B=ut=>(ut-u(0))/(a*r)*d,Q=ut=>{ut.forEach((_t,gt)=>gt%2?0:gt?$.lineTo(w(f(_t)),B(u(ut[gt+1]))):$.moveTo(w(f(_t)),B(u(ut[gt+1])))),$.closePath()},j=(ut,_t)=>{for(let gt=0;gt<2;gt++)for(let[Bt,me,T,Kt]of[[d,_,_,1],[_,d,1,_]])for(let Xt=0;Xt<Bt;Xt++){let Me=new Float32Array(me),Ae=Xt*T,Ne=0;for(let ne=-_t;ne<=_t;ne++)Ne+=ut[Ae+ii(ne,0,me-1)*Kt];for(let ne=0;ne<me;ne++)Me[ne]=Ne/(_t*2+1),Ne+=ut[Ae+Math.min(me-1,ne+_t+1)*Kt]-ut[Ae+Math.max(0,ne-_t)*Kt];for(let ne=0;ne<me;ne++)ut[Ae+ne*Kt]=Me[ne]}return ut},pt=ut=>{let _t=$.getImageData(0,0,_,d).data,gt=new Float32Array(_*d);for(let Bt=0;Bt<gt.length;Bt++)gt[Bt]=_t[Bt*4];return ut?j(gt,ut):gt},mt=ut=>[...Nt[ut],...Nt.slice(0,ut).flat().filter(_t=>_t.h&&y[_t.l]+_t.h>y[ut]+.5)];for(let ut=0;ut<v;ut++){$.fillStyle="#fff",$.fillRect(0,0,_,d),$.fillStyle="#000";for(let Xt=ut+1;Xt<v;Xt++)for(let Me of ue[Xt])$.beginPath(),Q(Me[0]),Me[1].forEach(Q),$.fill("evenodd");for(let Xt of[...mt(ut),...Nt.slice(ut+1).flat()])$.beginPath(),Q(Xt.p),$.fill();s&&ut>3&&($.fillStyle="#0007",$.beginPath(),Q(s.canopy.flat()),$.fill());let _t=pt(D?3:5);$.fillStyle="#000",$.fillRect(0,0,_,d);for(let Xt of mt(ut))$.fillStyle=Xt.r[0]?"#c8c8c8":"#1c1c1c",$.beginPath(),Q(Xt.p),$.fill();let gt=ut<2?5:4;$.fillStyle="#ffffff70";for(let Xt of ht[ut])$.beginPath(),$.arc(w(Xt[0]),B(Xt[1]),gt*_/(1e3*r)*.62,0,7),$.fill();let Bt=pt(2);$.fillStyle="#fff",$.fillRect(0,0,_,d),$.strokeStyle="#000",$.lineWidth=D?1.3:1.9;for(let Xt of Nt[ut])$.beginPath(),Q(Xt.p),$.stroke();$.fillStyle="#000";for(let Xt of Dt[ut])$.beginPath(),$.arc(w(Xt[0]),B(Xt[1]),Xt[2]*_/(1e3*r),0,7),$.fill();let me=pt(1),T=ut%4*_,Kt=(ut/4|0)*d;for(let Xt=0;Xt<d;Xt++)for(let Me=0;Me<_;Me++){let Ae=Xt*_+Me,Ne=((Kt+Xt)*_*M+T+Me)*4;R[Ne]=_t[Ae],R[Ne+1]=Bt[Ae],R[Ne+2]=90+me[Ae]*.647,R[Ne+3]=255}}let Ct=new fa(R,_*M,d*A);Ct.magFilter=Ct.minFilter=Wi,Ct.needsUpdate=!0,Lt.lm.value=Ct})(),yield;let of=()=>({x:0,y:L*.3,z:0,yaw:2.45,pitch:.62,d:ot*1.3/Math.min(1,G.aspect*1.15)}),Yn=of(),ti=of(),on="out",hi=null,Is=1,ji=1,an=3,id=!1,O0=!1,tt={x:0,z:0,l:0,y:0,yaw:0,pitch:0},gn=null,Jr=null;yield;let Ls=new Set;function Qi(){let o=on==="in"?null:hi;be.forEach((_,d)=>{_.visible=!Ls.has(d)&&(o==null||d<=o);let M=o===d;_.lid.visible=!M,_.tags.visible=M}),On.visible=o==null,se.forEach(_=>{_.g.visible=o==null?!Ls.has(_.f):_.f<o||_.f===o,o!=null&&_.f===o&&(_.g.visible=!1)}),Ra(vf),sd(!0),an=3}function lf(){for(let[o,_,d,M]of sn)o.visible=on==="in"?Math.abs(_-tt.l)<(D?1:2)&&(!M||Math.hypot(M.x-tt.x,M.z-tt.z)<(_===tt.l?62:34)):Yn.d<d&&(hi==null?_>1:_===hi);if(on==="in"){G.fov=68;let o=Math.min(1,Math.hypot(kn[0],kn[1])/3)*_f,_=1.62+Math.sin(Da*2)*.028*o,d=Math.cos(Da)*.018*o;if(!Lr()||Bl&&Ao(Bl))G.position.set(tt.x+Math.cos(tt.yaw)*d,tt.y+Vi+_,tt.z-Math.sin(tt.yaw)*d),Ss=.6;else{let M=Math.cos(tt.pitch),A=Math.sin(tt.yaw)*M,R=Math.cos(tt.yaw)*M,it=-Math.sin(tt.pitch),$=tt.y+1.56+Vi*.75,w=(de(tt.l,g(tt.x),m(tt.z))||99)-.4,B=!!ye(tt.l,g(tt.x),m(tt.z)),Q=.35;for(let j=.35;j<=Ns;j+=.2){let pt=tt.x+A*j,mt=tt.z+R*j,Ct=$+it*j;if(Ct<tt.y+.22||Ct>w||us(pt,Ct,mt)||Ct<tt.y+1.7&&pd(tt.l,pt,mt)[1].some(ut=>(ut[0]-pt)**2+(ut[1]-mt)**2<(ut[2]+.12)**2)||Eo(tt.l,tt.x,tt.z,pt,mt,.2)||B&&!ea(tt.l,pt,mt))break;Q=j}Ss=Q<Ss?Q+(Ss-Q)*.35:Ss+(Q-Ss)*.14,Math.abs(Q-Ss)>.02&&(an=Math.max(an,1)),G.position.set(tt.x+A*Ss,$+it*Ss,tt.z+R*Ss)}G.rotation.set(tt.pitch,tt.yaw,0,"YXZ")}else{G.fov=45;let o=Math.cos(Yn.pitch);G.position.set(Yn.x+Math.sin(Yn.yaw)*o*Yn.d,Math.max(.6,Yn.y+Math.sin(Yn.pitch)*Yn.d),Yn.z+Math.cos(Yn.yaw)*o*Yn.d),G.lookAt(Yn.x,Yn.y,Yn.z);let _=Math.cos(Yn.yaw)>=0,d=Math.sin(Yn.yaw)>=0;for(let M of An)M.visible=M.way===(M.way<2?_?0:1:d?2:3);for(let M of af){let A=Math.cos(-M.an-Yn.yaw)>=0?0:Math.PI;M.rotation.set(-Math.PI/2,0,-M.an+A)}}af.forEach(o=>{o.visible=on==="out"&&hi==null}),G.near=on==="in"?.08:Math.max(.3,Yn.d*.02),G.updateProjectionMatrix()}C.add(lt.target);let B0=lt.position.clone().normalize(),Kr=Oe(1e9,0,0),cf=null,hf="";function sd(o){let _=on==="in",d=lt.shadow.camera;if(_){let A=tt.x-Math.sin(tt.yaw)*10,R=tt.z-Math.cos(tt.yaw)*10;if(!o&&cf&&Math.hypot(Kr.x-A,Kr.z-R)<15&&Math.abs(Kr.y-tt.y)<2)return;Kr.set(A,tt.y,R)}else{let A=be.map(R=>+R.visible+ +R.lid.visible).join("")+On.visible;if(cf===!1){o&&A!==hf&&(hf=A,S.shadowMap.needsUpdate=!0);return}hf=A,Kr.set(0,0,0)}cf=_;let M=_?44:ot*.85;Object.assign(d,{left:-M,right:M,top:M,bottom:-M}),d.updateProjectionMatrix(),lt.shadow.bias=_?-4e-4:-6e-4,lt.shadow.normalBias=_?.05:.25,lt.target.position.copy(Kr),lt.position.copy(Kr).addScaledVector(B0,ot*1.26),lt.target.updateMatrixWorld(),S.shadowMap.needsUpdate=!0}function z0(o,_){o===Is&&_===ji||(Is=o,ji=_,wi||Hl(),S.setSize(o,_,!0),G.aspect=o/_,an=3,on&&Mf())}yield;let k0=ot*3.2,So=()=>{ti.d=ii(ti.d,8,k0),ti.pitch=ii(ti.pitch,.06,1.5),ti.x=ii(ti.x,-ot*1.1,ot*1.1),ti.z=ii(ti.z,-ot*1.1,ot*1.1)};yield;let Kn={head:new Rs(.115,16,12),body:new ua(.155,.3,4,12),limb:new ua(.052,.3,3,8),leg:new ua(.075,.34,3,8),foot:new nr(.1,.07,.24),hair:new Rs(.124,16,10,0,6.2832,0,1.7),brim:new ir(.2,.2,.02,18),cone:new da(.15,.38,16),ear:new da(.045,.1,8),cube:new nr(.21,.2,.2),ball:new Rs(.17,18,14)};Kn.leg.translate(0,-.24,0),Kn.limb.translate(0,-.2,0);function G0(o,_,d){let M=new $n,A=_t=>new vi({color:_t,transparent:!!d,opacity:d?.5:1}),R=o==="wolf"?"#8c95a6":"#e09a4a",it=A(o==="robot"?"#b9c4d0":o==="wolf"||o==="cat"?R:"#dba77f"),$=A(_),w=A(o==="astro"?"#e6eaef":o==="robot"?"#7f8c9b":"#343b4c"),B=A("#1f2329"),Q=(_t,gt,Bt,me,T,Kt)=>{let Xt=new ni(gt,Bt);return Xt.position.set(me,T,Kt),Xt.castShadow=!1,_t.add(Xt),Xt},j=new $n;M.add(j),Q(j,Kn.body,$,0,1.18,0).scale.set(1.15,1,.8),Q(j,Kn.body,w,0,.97,0).scale.set(1.05,.45,.8);let pt=new $n;if(pt.position.set(0,1.59,0),j.add(pt),o==="robot"?Q(pt,Kn.cube,it,0,0,0):o==="astro"?(Q(pt,Kn.ball,A("#f4f6f9"),0,0,0),Q(pt,Kn.head,A("#24406b"),0,0,-.085)):Q(pt,Kn.head,it,0,0,0).scale.set(.92,1.12,1),Q(pt,Kn.limb,it,0,0,0).scale.set(1,.4,1),o==="explorer")Q(pt,Kn.brim,A("#b98a4a"),0,.07,0),Q(pt,Kn.hair,A("#cfa05a"),0,.06,0).scale.set(1,.8,1);else if(o==="knight")Q(pt,Kn.hair,A("#b9c4d0"),0,.01,0).scale.set(1.08,1.08,1.08),Q(pt,Kn.cone,$,0,.24,.02).scale.set(.3,.6,.3);else if(o==="wizard")Q(pt,Kn.brim,A("#5b3a9e"),0,.07,0).scale.set(1.15,1,1.15),Q(pt,Kn.cone,A("#5b3a9e"),0,.26,0);else if(o==="ninja")Q(pt,Kn.hair,B,0,.005,.012).scale.set(1.04,1.2,1.04);else if(o==="wolf"||o==="cat"){for(let _t of[-.06,.06])Q(pt,Kn.ear,it,_t,.15,0);Q(pt,Kn.head,A("#f2ede6"),0,-.04,-.085).scale.set(.45,.35,.5)}let mt=[],Ct=[];for(let _t of[-1,1]){let gt=new $n;gt.position.set(_t*.085,.92,0),j.add(gt);let Bt=Q(gt,Kn.leg,w,0,0,0),me=new $n;me.position.set(0,-.43,0),gt.add(me),Q(me,Kn.leg,w,0,.02,0).scale.set(.85,.92,.85),Q(me,Kn.foot,B,0,-.45,-.05),mt.push([gt,me]);let T=new $n;T.position.set(_t*.215,1.4,0),j.add(T),Q(T,Kn.limb,$,0,0,0);let Kt=new $n;Kt.position.set(0,-.33,0),T.add(Kt),Q(Kt,Kn.limb,it,0,.05,0).scale.set(.82,.85,.82),Ct.push([T,Kt])}let ut=new ni(new br(.3,20),new pi({color:"#000",transparent:!0,opacity:.28,depthWrite:!1}));return ut.rotation.x=-Math.PI/2,ut.position.y=.06,ut.renderOrder=1,M.add(ut),M.pose=(_t,gt,Bt=0)=>{ut.position.y=.06-(Bt?Vi:0),j.position.y=Math.abs(Math.sin(_t))*.035*gt,j.rotation.y=Math.sin(_t)*.07*gt,mt.forEach(([me,T],Kt)=>{let Xt=_t+Kt*Math.PI;me.rotation.x=Math.sin(Xt)*.55*gt,T.rotation.x=-Math.max(0,Math.cos(Xt))*.85*gt}),Ct.forEach(([me,T],Kt)=>{let Xt=_t+(Kt+1)*Math.PI;me.rotation.x=Math.sin(Xt)*.5*gt,me.rotation.z=(Kt?1:-1)*.035,T.rotation.x=.25+Math.max(0,Math.sin(Xt))*.4*gt}),Bt&&(Ct.forEach(([me])=>{me.rotation.x+=(2.7-me.rotation.x)*Bt}),mt.forEach(([me,T],Kt)=>{me.rotation.x+=((Kt?.55:.1)-me.rotation.x)*Bt,T.rotation.x+=(-(Kt?.9:.35)-T.rotation.x)*Bt}))},M.pose(0,0),M}yield;let rd=o=>o.traverse(_=>{_.isMesh&&_.material.dispose()});yield;let Pa=new Map,lv=0;function ad(){let o=i.people(),_=new Set;for(let d of o){if(on==="in"&&d.me&&!Lr())continue;_.add(d.id);let M=Pa.get(d.id),A=[d.look,d.c,d.n,d.say||"",d.dim,(Pa.get(d.id)||{}).tagOnly&&d.say].join("|");if(M||(M={s:new jo(new lo({transparent:!0,depthTest:!1,toneMapped:!1})),key:""},M.s.center.set(.5,.14),M.s.renderOrder=9,C.add(M.s),Pa.set(d.id,M)),M.key!==A){M.key=A;let gt=document.createElement("canvas");gt.width=256,gt.height=256;let Bt=gt.getContext("2d");M.tagOnly||(Bt.save(),Bt.translate(128,218),Bt.scale(3,3),Bt.globalAlpha=d.dim?.5:1,i.chara(Bt,d.look,d.c),Bt.restore());let me=(T,Kt,Xt,Me,Ae)=>{Bt.font=`700 ${Ae}px system-ui`;let Ne=Bt.measureText(T).width;Ne>232&&(Bt.font=`700 ${Ae*232/Ne}px system-ui`,Ne=232),Bt.fillStyle=Xt,Bt.beginPath(),Bt.roundRect(128-Ne/2-11,Kt-Ae*.7,Ne+22,Ae*1.4,Ae*.7),Bt.fill(),Bt.fillStyle=Me,Bt.textAlign="center",Bt.textBaseline="middle",Bt.fillText(T,128,Kt+1)};me(d.n,238,"#fffffff0","#17251f",23),d.say&&me(d.say,M.tagOnly?192:24,"#17251f","#fff",24),M.s.material.map&&M.s.material.map.dispose(),M.s.material.map=new Xi(gt),M.s.material.map.colorSpace=oi,M.s.material.needsUpdate=!0,an=2}let R=d.me&&on==="in",it=R?Oe(tt.x,tt.y+Vi,tt.z):Oe(f(d.x),kl(f(d.x),u(d.y))?0:y[d.l],u(d.y));M.at||(M.at=it.clone());let $=performance.now(),w=Math.min(.1,($-(M.t||$))/1e3);M.t=$,(M.at.distanceTo(it)>12||Math.abs(M.at.y-it.y)>1.5&&!R)&&M.at.copy(it);let B=R?1:1-Math.exp(-w*7),Q=M.at.x,j=M.at.z;M.at.lerp(it,B);let pt=Math.hypot(M.at.x-Q,M.at.z-j),mt=R?Math.hypot(kn[0],kn[1]):w?pt/w:0;if(M.amt=(M.amt||0)+(Math.min(1,mt/2.2)-(M.amt||0))*(1-Math.exp(-w*9)),M.ph=R?Da:(M.ph||0)+pt*2.1,R)M.yaw=Dr;else if(pt>.002){let gt=Math.atan2(-(M.at.x-Q),-(M.at.z-j))-(M.yaw||0);gt=Math.atan2(Math.sin(gt),Math.cos(gt)),M.yaw=(M.yaw||0)+gt*(1-Math.exp(-w*8))}(pt>1e-4||M.amt>.01)&&(an=Math.max(an,1));let Ct=G.position.distanceTo(M.at),ut=!Ls.has(d.l)&&(on==="in"||hi==null||d.l<=hi),_t=ut&&Ct<45&&!(R&&Ss<1.3);if(_t&&(!M.g||M.gk!==d.look+d.c+d.dim)&&(M.g&&(C.remove(M.g),rd(M.g)),M.g=G0(d.look,d.c,d.dim),M.gk=d.look+d.c+d.dim,C.add(M.g)),M.g&&(M.g.visible=_t,_t&&(M.g.position.copy(M.at),M.g.rotation.y=M.yaw||0,M.g.pose(M.ph,M.amt,R&&Vi>.02?Math.min(1,Vi*3):0))),M.s.position.copy(M.at),M.s.visible=ut&&!(R&&!d.say),M.tagOnly=_t,_t){let gt=d.say?.36:.16,Bt=Math.max(d.say?1.9:1,Ct*(d.say?.17:.13));M.s.material.map.repeat.set(1,gt),M.s.center.set(.5,0),M.s.position.y+=1.84,M.s.scale.set(Bt,Bt*gt,1)}else{M.s.material.map.repeat.set(1,1),M.s.center.set(.5,.14);let gt=Math.max(on==="in"?3.4:4,Ct*(on==="in"?.07:.13));M.s.scale.set(gt,gt,1)}M.p=d}for(let[d,M]of Pa)_.has(d)||(C.remove(M.s),M.g&&(C.remove(M.g),rd(M.g)),M.s.material.map.dispose(),M.s.material.dispose(),Pa.delete(d),an=2)}yield;let jr=new $n;{let o=new pi({color:"#e0362c",depthTest:!1,toneMapped:!1}),_=new ni(new Rs(.5,16,12),o),d=new ni(new da(.42,1.1,16),o);_.position.y=1.3,d.rotation.x=Math.PI,d.position.y=.55,_.renderOrder=d.renderOrder=8,jr.add(_,d),jr.visible=!1,C.add(jr)}yield;let bs=(()=>{if(!s)return null;let o=D?60:110,_={head:[Kn.head,1],hair:[Kn.hair,1],body:[Kn.body,2],limb:[Kn.limb,5],leg:[Kn.leg,4],foot:[Kn.foot,2],bag:[Kn.cube,1]},d=new $n,M={};for(let at in _){let Z=new mi(_[at][0],new vi,o*_[at][1]);Z.frustumCulled=!1,Z.instanceMatrix.setUsage(Uu),Z.setColorAt(0,Ye),M[at]=Z,d.add(Z)}C.add(d);let A=new mi(new br(.3,14).rotateX(-Math.PI/2),new pi({color:"#000",transparent:!0,opacity:.25,depthWrite:!1}),o);A.frustumCulled=!1,A.renderOrder=1,d.add(A);let R=new _n,it=new _n,$=new _n,w=new Es,B=new _n,Q=new Tn,j={},pt=(at,Z,N)=>{let Y=j[at]++;M[at].setMatrixAt(Y,Z),M[at].setColorAt(Y,Q.set(N))},mt=(at,Z,N,Y,X,k,c,x,E)=>{$.copy(Z).multiply(B.makeScale(k,c,x).setPosition(N,Y,X)),pt(at,$,E)},Ct=(at,Z,N,Y,X,k,c=0)=>(at.makeRotationFromEuler(w.set(k,0,c)).setPosition(N,Y,X),at.premultiply(Z),at),ut=new _n,_t=new _n,gt=new _n,Bt=0;function me(at){if(Bt>=o)return;let Z=Math.sin(at.ph||0),N=at.amt||0;gt.makeRotationY(at.yaw).scale(new dt(at.h*at.w,at.h,at.h*at.w)).setPosition(at.x,at.y+(at.sit?.53-.92*at.h:Math.abs(Z)*.035*N),at.z),mt("body",gt,0,1.18,0,1.15,1,.8,at.top),mt("body",gt,0,.97,0,at.long?1.18:1.05,at.long?.8:.45,at.long?.95:.8,at.long?at.top:at.low),mt("head",gt,0,1.59,0,.92,1.12,1,at.skin),mt("limb",gt,0,1.59,0,1,.4,1,at.scarf?at.hair:at.skin),at.scarf?(mt("hair",gt,0,1.59,.012,1.08,1.2,1.08,at.hair),mt("body",gt,0,1.4,.01,1.05,.36,.92,at.hair)):mt("hair",gt,0,1.605,.012,1.01,1.12,1.04,at.hair);for(let Y=0;Y<2;Y++){let X=Y?1:-1,k=(at.ph||0)+Y*Math.PI;Ct(ut,gt,X*.085,.92,0,at.sit?1.48:Math.sin(k)*.55*N),mt("leg",ut,0,0,0,1,1,1,at.low),Ct(_t,ut,0,-.43,0,at.sit?-1.48:-Math.max(0,Math.cos(k))*.85*N),mt("leg",_t,0,.02,0,.85,.92,.85,at.low),mt("foot",_t,0,-.45,-.05,1,1,1,"#25282c");let c=k+Math.PI;Ct(ut,gt,X*.215,1.4,0,at.sit?.75:Math.sin(c)*.5*N,X*.06),mt("limb",ut,0,0,0,1,1,1,at.top),Ct(_t,ut,0,-.33,0,at.sit?.75:.25+Math.max(0,Math.sin(c))*.4*N),mt("limb",_t,0,.05,0,.82,.85,.82,at.long?at.top:at.skin),Y&&at.bag&&!at.sit&&mt("bag",_t,0,-.5,0,.9,1.1,.45,at.top==="#e9e6df"?"#a8463c":"#e9e6df")}R.makeScale(1,1,1).setPosition(at.x,at.y+.07,at.z),A.setMatrixAt(Bt,R),Bt++}let T=cs(777),Kt=e.levels.map((at,Z)=>{let N=i.paths&&i.paths[Z]||[],Y=Math.round((Z<2?8:Z===2?44:Z===4?32:16)*(D?.6:1));return N.length?Array.from({length:Y},()=>({...Vt(T),l:Z,path:null,v:.85+T()*.55,off:(T()-.5)*.3})):[]}),Xt=[];se.forEach((at,Z)=>{if(!(at.belt||at.st||T()<.3))for(let N=0;N<(T()<.4?2:1);N++)Xt.push({...Vt(T),e:at,t:T()})});let Me=(at,Z)=>{let N=i.paths[at.l],Y=N[T()*N.length|0],X=T()<.5?Y:Y.slice().reverse().reduce((x,E,z,U)=>(z%2&&x.push(E,U[z-1]),x),[]),k=[];for(let x=0;x<X.length;x+=2)k.push([f(X[x]),u(X[x+1])]);if(at.path=k,at.i=1,at.x=k[0][0],at.z=k[0][1],at.y=y[at.l],at.wait=Z?0:T()*3,Z){at.i=1+(T()*(k.length-1)|0);let x=k[at.i-1],E=k[at.i],z=T();at.x=x[0]+(E[0]-x[0])*z,at.z=x[1]+(E[1]-x[1])*z}let c=at.path[at.i];at.yaw=Math.atan2(-(c[0]-at.x),-(c[1]-at.z)),at.ph=T()*6},Ae=!0,Ne=[],ne=0,Mn=-1;return{get on(){return Ae},set on(at){Ae=at,an=3},LV:Kt,EXTRA:Wt,tick(at){let Z=on==="in"?tt.l:hi,N=Ae&&Z!=null&&(on==="in"||Yn.d<150);if(d.visible=N,!N)return;for(let c in _)j[c]=0;Bt=0;let Y=on==="in"?tt.x:Yn.x,X=on==="in"?tt.z:Yn.z,k=on==="in"?48:70;ne-=at,(ne<0||Mn!==Z)&&(ne=.7,Mn=Z,Ne=Wt[Z].map(c=>[Math.hypot(c.x-Y,c.z-X),c]).filter(c=>c[0]<k*.7).sort((c,x)=>c[0]-x[0]).slice(0,D?26:56).map(c=>c[1]));for(let c of Kt[Z]){if(c.path||Me(c,!0),c.wait>0){c.wait-=at;continue}let x=c.path[c.i],E=x[0]-c.x,z=x[1]-c.z,U=Math.hypot(E,z),V=c.v;if(on==="in"){let rt=tt.x-c.x,nt=tt.z-c.z;Math.hypot(rt,nt)<1.1&&rt*E+nt*z>0&&(V=0)}if(U<.15+V*at){if(++c.i>=c.path.length){Me(c);continue}}else c.x+=E/U*V*at,c.z+=z/U*V*at;let K=Math.atan2(-E,-z)-c.yaw;if(K=Math.atan2(Math.sin(K),Math.cos(K)),c.yaw+=K*(1-Math.exp(-at*6)),c.amt=(c.amt||0)+((V?.62+V*.2:0)-(c.amt||0))*(1-Math.exp(-at*8)),c.ph+=V*at*2.3/c.h,Math.hypot(c.x-Y,c.z-X)<k){let rt=Math.cos(c.yaw)*c.off,nt=-Math.sin(c.yaw)*c.off;c.x+=rt,c.z+=nt,me(c),c.x-=rt,c.z-=nt}}for(let c of Xt){let x=c.e;if(!x.g.visible||x.way<0||x.f!==Z&&x.t!==Z||(c.t+=at*.62/(x.run+1.6),c.t>1.4&&(c.t=0),c.t>1))continue;let E=c.t*(x.run+1.6)-.8,z=ii(E/x.run,0,1);c.x=x.x+x.dx*(E-x.run/2)-x.dz*.22,c.z=x.z+x.dz*(E-x.run/2)+x.dx*.22,c.y=y[x.f]+x.rise*z+.02,c.yaw=Math.atan2(-x.dx,-x.dz),c.amt=0,me(c)}for(let c of Ne)me(c);for(let c in M)M[c].count=j[c],M[c].instanceMatrix.needsUpdate=!0,M[c].instanceColor.needsUpdate=!0;A.count=Bt,A.instanceMatrix.needsUpdate=!0,(on==="in"||Kt[Z].length)&&(an=Math.max(an,1))}}})();yield;let Ia=J.length?new mi(Ki,new Sr({color:"#c9d0d3",metalness:.55,roughness:.32,envMap:Tt,envMapIntensity:.8}),J.length*2):null,wo=J.map(()=>0);Ia&&(Ia.frustumCulled=!1,C.add(Ia)),yield;let Ds=new Map;for(let o of Ot){let _=Ds.get(o.id);_||Ds.set(o.id,_={id:o.id,x:o.cx,z:o.cz,ls:[],open:0,state:"idle",hold:0,go:null,v:0}),_.ls.includes(o.l)||_.ls.push(o.l)}for(let o of Ds.values())o.ls.sort((_,d)=>_-d),o.l=o.ls[(o.x*7+900|0)%o.ls.length],o.y=y[o.l];yield;let Qr=new $n,ff=new $n,Bl=null,Er=!1,uf="",Rr=null,zl=document.createElement("canvas");zl.width=512,zl.height=512;let df=new Xi(zl);if(df.colorSpace=oi,yield,Ds.size){let o=new Ie,_=new Ie,d=new Ie,M=new Ie,A=p("#b9c1c5"),R=p("#a5aeb3");for(let w of[-1,1]){for(let B=0;B<3;B++)o.box(w*.728,-.72+B*.72,.02,.7,0,.02,2.18,B&1?A:R);o.box(w*.69,0,.045,1.05,0,.92,.97,p("#e4e8ea"));for(let B of[-1,1])o.box(w*.56,B*1.03,.36,.03,0,2.08,2.18,R)}o.box(0,0,1.48,2.2,0,-.02,.055,p("#4d5558"));for(let w=0;w<4;w++)for(let B=0;B<6;B++)w+B&1&&o.box(-.54+w*.36,-.9+B*.36,.36,.36,0,.05,.058,p("#5d666a"));o.box(0,0,1.48,2.2,0,2.18,2.22,p("#d9dcdc")),_.box(0,0,.8,1.5,0,2.165,2.18,p("#fff6e4")),o.box(.7,.78,.03,.34,0,.8,1.72,p("#2a3033")),o.box(-.7,-.78,.03,.34,0,.8,1.72,p("#2a3033"));for(let w of[-1,1])for(let B of[-.375,.375])d.box(B,w*1.075,.742,.03,0,.05,2.15,B<0?p("#c5ccd0"):p("#bdc5c9"));for(let[w,B,Q]of[[.682,.78,-1],[-.682,-.78,1]])M.quad([w,.84,B+Q*-.15],[w,.84,B+Q*.15],[w,1.68,B+Q*.15],[w,1.68,B+Q*-.15],[Q,0,0],Ye,[[.5,0],[0,0],[0,1],[.5,1]]);for(let w of[-1,1])M.quad([-.24*-w,2.02,w*1.02],[.24*-w,2.02,w*1.02],[.24*-w,2.16,w*1.02],[-.24*-w,2.16,w*1.02],[0,0,-w],Ye,[[.5,.7],[1,.7],[1,1],[.5,1]]);let it=new pi({vertexColors:!0,side:Ri}),$=new pi({map:df,toneMapped:!1});Qr.add(o.mesh(it,!1,!1),_.mesh(It.glow,!1,!1),M.mesh($,!1,!1)),ff.add(d.mesh(it,!1,!1)),Qr.add(ff),Qr.traverse(w=>w.layers.enable(1)),Qr.visible=!1,C.add(Qr)}function To(o){let _=zl.getContext("2d"),d=R=>e.levels[R].name,M=o.show==null?o.l:o.show;_.fillStyle="#1c2224",_.fillRect(0,0,512,512),_.textAlign="center",_.textBaseline="middle",_.fillStyle="#ff9d3b",_.font="800 52px system-ui,sans-serif",_.fillText((o.state==="moving"?o.go>o.l?"\u25B2 ":"\u25BC ":"")+d(M),128,44),_.font="800 92px system-ui,sans-serif",_.fillText((o.state==="moving"?o.go>o.l?"\u25B2 ":"\u25BC ":"")+d(M),384,78),o.ls.slice().reverse().forEach((R,it)=>{let w=120+it*62;_.fillStyle=R===o.go?"#ffcf4a":"#dfe4e6",_.beginPath(),_.arc(128,w,26,0,7),_.fill(),_.fillStyle="#1c2224",_.font="800 28px system-ui,sans-serif",_.fillText(d(R),128,w+1)}),df.needsUpdate=!0,an=3}function V0(){try{Rr||(Rr=new(window.AudioContext||window.webkitAudioContext)),Rr.state!=="running"&&Rr.resume();let o=Rr.currentTime;[880,660].forEach((_,d)=>{let M=Rr.createOscillator(),A=Rr.createGain();M.frequency.value=_,A.gain.setValueAtTime(0,o+d*.28),A.gain.linearRampToValueAtTime(.05,o+d*.28+.02),A.gain.exponentialRampToValueAtTime(5e-4,o+d*.28+.7),M.connect(A).connect(Rr.destination),M.start(o+d*.28),M.stop(o+d*.28+.75)})}catch{}}yield;let Ao=o=>on==="in"&&Math.abs(tt.x-o.x)<.76&&Math.abs(tt.z-o.z)<1.08&&(tt.l===o.l||o.rider),cv=o=>J.filter(_=>_[5]===o.id&&_[0]===o.l);function H0(o){return o.ok==null&&(o.ok=ea(o[0],o[1],o[3]+o[4]*.65)&&na(o[0],o[1],o[3]+o[4]*.65)[2]<.12),o.ok}function ta(o,_){let d=Ds.get(o);return!d||!d.ls.includes(_)?!1:d.state==="moving"||d.state==="closing"?(d.go!==_&&!d.rider&&(d.next=_),!0):d.l===_?(d.state="opening",d.hold=5,!0):(d.go=_,d.state="closing",To(d),!0)}function od(o,_){if(!Ia)return;let d=_;for(let w of Ds.values()){let B=on==="in"&&Math.hypot(tt.x-w.x,tt.z-w.z)<3,Q=Ao(w);if(!(w.state==="idle"&&!B&&w.open===0)){if(w.state==="idle"&&B&&tt.l===w.l&&w.open<.5&&Math.hypot(tt.x-w.x,tt.z-w.z)<2.3&&(w.state="opening",w.hold=4),w.state==="opening")w.open=Math.min(1,w.open+o/.9),w.open>=1&&(w.state="open");else if(w.state==="open"){let j=on==="in"&&tt.l===w.l&&Math.abs(tt.x-w.x)<.8&&Math.abs(Math.abs(tt.z-w.z)-1.13)<.5;(Q||B&&tt.l===w.l||j)&&(w.hold=Math.max(w.hold,1.5)),w.hold-=o,w.hold<=0&&(w.state="closing")}else if(w.state==="closing")on==="in"&&tt.l===w.l&&Math.abs(tt.x-w.x)<.8&&Math.abs(Math.abs(tt.z-w.z)-1.13)<.42?cn||Q?(tt.z+=Math.sign(w.z-tt.z)*Math.min(o*1.2,Math.abs(w.z-tt.z)),an=2):(w.state="opening",w.hold=3):w.open=Math.max(0,w.open-o/.9),w.open<=0&&(w.go!=null?(w.state="moving",w.rider=Q,w.v=0,w.from=w.l,To(w),w.rider&&(gn=null,si=null)):w.state="idle");else if(w.state==="moving"){let j=y[w.go],pt=j-w.y,mt=w.rider?2.4:5,Ct=Math.min(mt,Math.sqrt(2*1.3*Math.abs(pt))+.06);w.v=Math.min(Ct,w.v+1.3*o);let ut=Math.min(Math.abs(pt),w.v*o);w.y+=Math.sign(pt)*ut;let _t=w.ls[0];for(let gt=0;gt<v;gt++)Math.abs(y[gt]-w.y)<Math.abs(y[_t]-w.y)&&(_t=gt);if(_t!==w.show&&(w.show=_t,To(w)),w.rider&&(tt.y=w.y,an=2),Math.abs(j-w.y)<.004){w.y=j;let gt=w.rider;if(w.l=w.go,w.go=null,w.show=null,w.state="opening",w.hold=5,w.rider=!1,gt&&(tt.l=w.l,tt.y=w.y,i.onLevel(tt.l),Ro=0,Co(),Qi()),B&&V0(),w.next!=null){let Bt=w.next;w.next=null,Bt!==w.l&&!gt&&ta(w.id,Bt)}To(w)}}for(let j=0;j<J.length;j++){let pt=J[j];if(pt[5]!==w.id)continue;let mt=pt[0]===w.l&&w.state!=="moving"&&H0(pt)?w.open*w.open*(3-2*w.open):0;Math.abs(wo[j]-mt)>5e-4&&(wo[j]=mt,d=!0)}}}let M=null,A=9;if(on==="in")for(let w of Ds.values()){let B=Math.hypot(tt.x-w.x,tt.z-w.z);B<A&&(w.rider||w.l===tt.l)&&(A=B,M=w)}Bl!==M&&(Bl=M,M&&To(M),an=3),Qr.visible=!!M,M&&(Qr.position.set(M.x,M.y,M.z),ff.visible=M.state==="moving");let R=!!(M&&M.rider&&M.state==="moving");if(R!==Er&&(Er=R,R?G.layers.set(1):G.layers.set(0),an=3),J.forEach(([w],B)=>{let Q=on==="in"?!Ls.has(w)&&Math.abs(w-tt.l)<2:!Ls.has(w)&&(hi==null||w<=hi);Q!==J[B].vis&&(J[B].vis=Q,d=!0)}),d){let w=new _n;J.forEach(([B,Q,j,pt,mt],Ct)=>{for(let ut of[0,1]){let _t=(ut?1:-1)*(.375+wo[Ct]*.7);J[Ct].vis?w.makeScale(.745,2.11,.035).setPosition(Q+_t,j+1.055,pt-ut*.001-mt*.02*wo[Ct]):w.makeScale(0,0,0),Ia.setMatrixAt(Ct*2+ut,w)}}),Ia.instanceMatrix.needsUpdate=!0,an=Math.max(an,1)}let it=null;if(on==="in"&&!gn)for(let w of Ds.values()){let B=Ao(w),Q=Math.hypot(tt.x-w.x,tt.z-w.z);if(B||Q<2.7&&w.ls.includes(tt.l)){it={k:"lift",name:"Lift",id:w.id,inside:B,at:tt.l,car:w.l,show:w.show==null?w.l:w.show,state:w.state,go:w.go,to:w.ls.filter(j=>!Ls.has(j))};break}}let $=it?[it.id,it.inside,it.at,it.show,it.state,it.go].join():"";$!==uf&&(uf=$,i.onHop&&i.onHop(it))}function ld(){for(let o of Ds.values())o.rider&&(o.rider=!1,o.y=y[o.l],o.go=null,o.show=null,o.state="idle",o.open=0);Er=!1,G.layers.set(0)}yield;let W0=(o,_,d)=>{let M=null;for(let A=0;A<J.length;A++){let R=J[A];R[0]===o&&wo[A]<.75&&Math.abs(R[1]-_)<3&&Math.abs(R[3]-d)<3&&(M=M||[]).push(R[6])}return M};yield;let Ys=null,cn=null,pf=(()=>{let o=document.createElement("canvas");o.width=64,o.height=64;let _=o.getContext("2d");_.fillStyle="#1f6fe0",_.fillRect(0,0,64,64),_.fillStyle="#fff",_.beginPath(),_.moveTo(14,18),_.lineTo(34,32),_.lineTo(14,46),_.lineTo(24,46),_.lineTo(44,32),_.lineTo(24,18),_.closePath(),_.fill();let d=new Xi(o);return d.wrapS=ha,d.colorSpace=oi,d.anisotropy=4,d})();function X0(o){if(Ys&&(C.remove(Ys),Ys.traverse(R=>R.geometry&&R.geometry.dispose()),Ys=null),an=3,!o)return;Ys=new $n;let _=new pi({map:pf,toneMapped:!1,transparent:!0,opacity:.93,side:Ri,depthWrite:!1}),d=.24,M=0,A=(R,it,$=Oe(0,1,0))=>{let w=new Ie;for(let Q=1;Q<R.length;Q++){let j=R[Q-1],pt=R[Q],mt=pt[0]-j[0],Ct=pt[2]-j[2],ut=Math.hypot(mt,Ct,pt[1]-j[1]);if(ut<.02)continue;let _t=Math.hypot(mt,Ct)||1,gt=-Ct/_t*d,Bt=mt/_t*d,me=Q<R.length-1?.12:0,T=Q>1?.12:0,Kt=mt/ut,Xt=(pt[1]-j[1])/ut,Me=Ct/ut,Ae=[j[0]-Kt*T,j[1]-Xt*T,j[2]-Me*T],Ne=[pt[0]+Kt*me,pt[1]+Xt*me,pt[2]+Me*me],ne=M/.8,Mn=(M+ut)/.8;w.quad([Ae[0]-gt,Ae[1],Ae[2]-Bt],[Ne[0]-gt,Ne[1],Ne[2]-Bt],[Ne[0]+gt,Ne[1],Ne[2]+Bt],[Ae[0]+gt,Ae[1],Ae[2]+Bt],[0,1,0],Ye,[[ne,1],[Mn,1],[Mn,0],[ne,0]]),M+=ut}let B=w.mesh(_,!1,!1);B&&(B.renderOrder=5,B.lv=it,Ys.add(B))};for(let R of o.legs)if(R.k==="walk"){let it=y[R.l]+.11,$=[];for(let w=0;w<R.pts.length;w+=2)$.push([f(R.pts[w]),it,u(R.pts[w+1])]);A($,[R.l])}else if(R.k==="esc"){let it=y[R.from]+.2,$=y[R.to]+.2,w=[f(R.a[0]),u(R.a[1])],B=[f(R.b[0]),u(R.b[1])],Q=Math.hypot(B[0]-w[0],B[1]-w[1])||1,j=ut=>[w[0]+(B[0]-w[0])*ut,w[1]+(B[1]-w[1])*ut],pt=1/Q,mt=j(pt),Ct=j(1-pt);A([[w[0],it,w[1]],[mt[0],it,mt[1]],[Ct[0],$,Ct[1]],[B[0],$,B[1]]],[R.from,R.to])}else{let it=new ni(new ir(.16,.16,Math.abs(y[R.to]-y[R.from]),12),new pi({color:"#1f6fe0",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1})),$=Ot.find(w=>Math.hypot(w.x-f(R.a[0]),w.z-u(R.a[1]))<1)||{cx:f(R.a[0]),cz:u(R.a[1])};it.position.set($.cx,(y[R.to]+y[R.from])/2,$.cz),it.lv=[R.from,R.to],Ys.add(it)}C.add(Ys)}function cd(o){if(!Ys)return;pf.offset.x=(pf.offset.x-o*1.1)%1;let _=on==="in";for(let d of Ys.children)d.visible=d.lv.some(M=>!Ls.has(M)&&(_?Math.abs(M-tt.l)<2:hi==null||M===hi)),d.material.depthTest=_;an=Math.max(an,1)}function hd(o){if(gn)return null;let _=cn.legs[cn.i];if(!_)return cn=null,i.onGuide&&i.onGuide(!1),null;if(_.k==="walk"){if(tt.l!==_.l)return cn=null,i.onGuide&&i.onGuide(!1),null;let w=[f(_.pts[cn.j*2]),u(_.pts[cn.j*2+1])],B=w[0]-tt.x,Q=w[1]-tt.z,j=Math.hypot(B,Q),pt=cn.j>=_.pts.length/2-1;if(j<(pt?.3:.55))return pt?(cn.i++,cn.j=0):cn.j++,cn.stuck=0,[0,0,1];let mt=cn.i*1e4+cn.j;if(cn.best=Math.min(cn.last!==mt?1e9:cn.best,j),cn.last!==mt&&(cn.last=mt,cn.stuck=0),(j>cn.best+.01||Math.hypot(kn[0],kn[1])<.3)&&(cn.stuck+=o),cn.stuck>9)return cn=null,i.onGuide&&i.onGuide(!1,!0),null;let Ct=pt?Math.min(2.6,j*3+.5):2.6;return[B/j*Ct,Q/j*Ct]}if(_.k==="esc"||_.k==="stairs"){let w=se.find(B=>{let Q=_.to>_.from?B.lo:B.hi;return B.f===Math.min(_.from,_.to)&&B.t===Math.max(_.from,_.to)&&Math.hypot(Q[0]-f(_.a[0]),Q[1]-u(_.a[1]))<1});return w?(cn.i++,cn.j=0,w.way=_.to>_.from?1:-1,gn={e:w,way:w.way,s:w.way>0?.02:w.run+1.98,v:0},null):mf(_)}let d=w=>Ot.find(B=>B.l===w&&Math.hypot(B.x-f(w===_.from?_.a[0]:_.b[0]),B.z-u(w===_.from?_.a[1]:_.b[1]))<1.3),M=d(_.from),A=M&&Ds.get(M.id);if(!A)return mf(_);let R=(w,B,Q)=>{let j=w-tt.x,pt=B-tt.z,mt=Math.hypot(j,pt),Ct=Math.min(1.7,mt*3+.3);return mt<Q?null:[j/mt*Ct,pt/mt*Ct]};if(cn.w=(cn.w||0)+o,cn.w>60)return cn.w=0,mf(_);if(tt.l===_.from&&!A.rider&&A.l!==_.to||A.rider){if(A.rider||A.state==="moving"&&A.go!==_.from)return[0,0];if(!Ao(A)||A.l!==_.from){if(A.l!==_.from){if(A.state!=="moving"&&A.go==null){let B=A.ls.indexOf(_.from),Q=A.ls[B?B-1:1];A.l=Q,A.y=y[Q],A.open=0,A.state="idle",ta(A.id,_.from)}return[0,0]}return A.open<.95?((A.state==="idle"||A.state==="closing")&&ta(A.id,_.from),[0,0]):R(A.x,A.z,.08)||[0,0]}let w=R(A.x,A.z,.12);return w||(A.go==null&&ta(A.id,_.to),[0,0])}if(A.open<.95)return(A.state==="idle"||A.state==="closing")&&ta(A.id,_.to),[0,0];let it=d(_.to),$=R(it?it.x:A.x,it?it.z:A.z,.35);return $||(cn.i++,cn.j=0,cn.w=0,null)}function mf(o){return cn.i++,cn.j=0,[tt.x,tt.z]=[f(o.b[0]),u(o.b[1])],tt.l=o.to,tt.y=y[o.to],gn=null,i.onLevel(tt.l),Qi(),null}yield;let q0=s?ue[0][0][0]:null,kl=(o,_)=>s&&Math.hypot(o,_)<330&&!Ui(q0,g(o),m(_)),ea=(o,_,d)=>He(o,g(_),m(d))||o===0&&kl(_,d),Eo=(o,_,d,M,A,R=.28)=>{let it=M-_,$=A-d,w=Math.hypot(it,$)||1,B=M+it/w*R,Q=A+$/w*R;for(let j of dd(o,_,d)[0]){let pt=j[2]-j[0],mt=j[3]-j[1],Ct=B-_,ut=Q-d,_t=Ct*mt-ut*pt;if(Math.abs(_t)<1e-9)continue;let gt=((j[0]-_)*mt-(j[1]-d)*pt)/_t,Bt=((j[0]-_)*ut-(j[1]-d)*Ct)/_t;if(gt>=0&&gt<=1&&Bt>=-.01&&Bt<=1.01)return!0}return!1};yield;let Cr=.27,La=4,fd=e.levels.map(()=>null),ud=(o,_)=>(o+500)*1e3+_+500;function dd(o,_,d){let M=pd(o,_,d),A=W0(o,_,d),R=U0(o,_,d);return A||R?[A?M[0].concat(A):M[0],R?M[1].concat(R):M[1]]:M}function pd(o,_,d){let M=fd[o];if(!M){M=fd[o]=new Map;let A=(R,it,$,w,B,Q)=>{for(let j=Math.floor((Math.min(R,$)-Q)/La);j<=Math.floor((Math.max(R,$)+Q)/La);j++)for(let pt=Math.floor((Math.min(it,w)-Q)/La);pt<=Math.floor((Math.max(it,w)+Q)/La);pt++){let mt=ud(j,pt),Ct=M.get(mt);Ct||M.set(mt,Ct=[[],[]]),Ct[B.length===4?0:1].push(B)}};for(let R of o===0?rn[0].concat(ed):rn[o])A(R[0],R[1],R[2],R[3],R,.5);for(let R of Dt[o])A(R[0],R[1],R[0],R[1],R,R[2]+.5)}return M.get(ud(Math.floor(_/La),Math.floor(d/La)))||[[],[]]}function na(o,_,d){let M=0;for(let A=0;A<4;A++){let[R,it]=dd(o,_,d),$=!1;for(let w of R){let B=w[2]-w[0],Q=w[3]-w[1],j=ii(((_-w[0])*B+(d-w[1])*Q)/(B*B+Q*Q||1),0,1),pt=_-w[0]-B*j,mt=d-w[1]-Q*j,Ct=Math.hypot(pt,mt);Ct<Cr&&Ct>1e-6&&(_+=pt/Ct*(Cr-Ct),d+=mt/Ct*(Cr-Ct),M=Math.max(M,Cr-Ct),$=!0)}for(let w of it){let B=_-w[0],Q=d-w[1],j=Math.hypot(B,Q)||1e-6;j<w[2]+Cr&&(_+=B/j*(w[2]+Cr-j),d+=Q/j*(w[2]+Cr-j),M=Math.max(M,w[2]+Cr-j),$=!0)}if(!$)break}return[_,d,M]}function gf(o,_,d){for(let M=0;M<60;M+=.5)for(let A=0;A<(M?16:1);A++){let R=A*Math.PI/8,it=_+Math.cos(R)*M,$=d+Math.sin(R)*M;if(ea(o,it,$)&&!ze(o,it,$,.1)&&na(o,it,$)[2]<.02&&(M>12||Ci(it,$,1.5).filter(w=>ea(o,w[0],w[1])&&!Eo(o,it,$,w[0],w[1])&&na(o,w[0],w[1])[2]<.1).length>3))return[it,$]}return[_,d]}yield;let $s=[0,0],ts=new Set,kn=[0,0],es=[0,0],Ns=4.6,Ss=4.6,Vi=0,Pr=0,Ir=!1,wi=null,Lr=()=>xf&&Ns>.95,Ro=0,Da=0,si=null,Gl=0,xf=!0,Oi=null,Dr=0,_f=1;try{matchMedia("(prefers-reduced-motion: reduce)").matches&&(_f=0)}catch{}yield;let ur=new ni(new ul(.28,.42,28),new pi({color:"#12a07a",transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));ur.rotation.x=-Math.PI/2,ur.visible=!1,ur.renderOrder=6,C.add(ur);function md(o){if(!ns.size&&Math.abs(es[0])+Math.abs(es[1])>.002){tt.yaw+=es[0]*o,tt.pitch=ii(tt.pitch+es[1]*o,-1.2,1.2);let T=Math.exp(-o*7);es[0]*=T,es[1]*=T,an=2}if((Ir||ts.has(" "))&&Vi<=0&&!Er&&!cn&&(Pr=8.2,Vi=.001),Vi>0){Pr-=27*o,Vi+=Pr*o;let T=de(tt.l,g(tt.x),m(tt.z));T&&Vi>T-tt.y-2.05&&(Vi=Math.max(.001,T-tt.y-2.05),Pr=Math.min(Pr,0)),Vi<=0&&(Vi=Pr=0),an=2,Us=performance.now()}(ts.has("arrowleft")||ts.has("arrowright"))&&(tt.yaw+=(ts.has("arrowleft")?1:-1)*2.2*o,an=2),Er&&(kn[0]=kn[1]=0,cn&&hd(o));let _=cn?hd(o):null,d=$s[0],M=$s[1];ts.has("a")&&(d-=1),ts.has("d")&&(d+=1),(ts.has("w")||ts.has("arrowup"))&&(M-=1),(ts.has("s")||ts.has("arrowdown"))&&(M+=1);let A=Math.hypot(d,M);if(nn&&(d=M=A=0,Ir=!1,ts.delete(" ")),A>1&&(d/=A,M/=A,A=1),A<.1&&(d=M=A=0),A&&Lr()&&!ns.size&&!ts.size&&(tt.yaw-=d*.85*o,an=2),gn){let T=gn.e,Kt=T.run+2,Xt=Math.cos(tt.yaw),Me=Math.sin(tt.yaw),Ae=A?(A<.92?.5+1.6*A:2.9)/(T.st?1.35:1.5):0,Ne=(d*Xt+M*Me)*Ae,ne=(-d*Me+M*Xt)*Ae,Mn=Ne*T.dx+ne*T.dz,at=-Ne*T.dz+ne*T.dx;A&&cn&&(cn=null,i.onGuide&&i.onGuide(!1)),cn&&(Mn=gn.way*(T.st?1.5:.9)),si&&(Mn=gn.way*1.3),gn.va=(gn.va||0)+(Mn-(gn.va||0))*(1-Math.exp(-o*8)),gn.vl=(gn.vl||0)+(at-(gn.vl||0))*(1-Math.exp(-o*8));let Z=gn.s>.6&&gn.s<Kt-.6,N=(gn.va+(T.st?0:gn.way*(T.belt?.9:.62)*(Z?1:.8)))*o;gn.s+=N,gn.v=ii(gn.v+gn.vl*o,-(T.w/2-.24),T.w/2-.24);let Y=ii((gn.s-1)/T.run,0,1);if(tt.x=T.lo[0]+T.dx*gn.s-T.dz*gn.v,tt.z=T.lo[1]+T.dz*gn.s+T.dx*gn.v,tt.y=y[T.f]+T.rise*(T.st?ii((gn.s-1)/T.run+.02,0,1):Y),Da+=Math.abs(gn.va)*o*2.1,kn[0]=T.dx*gn.va,kn[1]=T.dz*gn.va,Math.abs(gn.va)>.1&&(Dr+=Math.atan2(Math.sin(Math.atan2(-kn[0],-kn[1])-Dr),Math.cos(Math.atan2(-kn[0],-kn[1])-Dr))*(1-Math.exp(-o*8))),cn){let k=Math.atan2(-T.dx*gn.way,-T.dz*gn.way)-tt.yaw;k=Math.atan2(Math.sin(k),Math.cos(k)),tt.yaw+=k*(1-Math.exp(-o*3))}let X=gn.s>Kt/2?T.t:T.f;if(X!==tt.l&&(tt.l=X,i.onLevel(X),Qi()),gn.s<=0||gn.s>=Kt){let k=gn.s>=Kt,c=k?T.t:T.f;tt.l!==c&&(tt.l=c,i.onLevel(c)),tt.y=y[c];let x=k?1:-1;kn[0]=T.dx*x*1.2,kn[1]=T.dz*x*1.2,tt.x+=T.dx*x*.12,tt.z+=T.dz*x*.12,[tt.x,tt.z]=na(c,tt.x,tt.z),gn=null,T.way=1,Ro=0,Qi()}Co(),Us=performance.now(),an=2;return}if(Er){an=2;return}if(Oi){let T=1-Math.exp(-o*2.2),Kt=Oi[0]-tt.x,Xt=Oi[1]-tt.z,Me=Math.hypot(Kt,Xt);if(Me>.03&&(tt.x+=Kt*T,tt.z+=Xt*T,Da+=Me*T*2.1,Dr=Math.atan2(-Kt,-Xt),an=2),Oi[2]!=null){let Ae=Oi[2]-tt.yaw;Ae=Math.atan2(Math.sin(Ae),Math.cos(Ae)),Math.abs(Ae)>.004&&(tt.yaw+=Ae*T,an=2)}tt.y+=((kl(tt.x,tt.z)?0:y[tt.l])-tt.y)*T}A&&(si=null,cn&&(cn=null,i.onGuide&&i.onGuide(!1)),Oi&&(Oi=null,i.onSteer()));let R=A?(A<.92?.6+4*A:4.7)/A:0,it=Math.cos(tt.yaw),$=Math.sin(tt.yaw),w=(d*it+M*$)*R,B=(-d*$+M*it)*R;if(si){let T=si[0]-tt.x,Kt=si[1]-tt.z,Xt=Math.hypot(T,Kt);if(Xt<.25)si=null;else{let Me=Math.min(3.2,Xt*2.5+.4);w=T/Xt*Me,B=Kt/Xt*Me}}if(_&&cn&&!A){if(_.length<3){if(w=_[0],B=_[1],Math.abs(w)+Math.abs(B)>.05){let T=Math.atan2(-w,-B)-tt.yaw;T=Math.atan2(Math.sin(T),Math.cos(T)),tt.yaw+=T*(1-Math.exp(-o*3)),tt.pitch+=(-.06-tt.pitch)*(1-Math.exp(-o*2))}}else w=kn[0],B=kn[1];an=2}let Q=1-Math.exp(-o*(A&&Lr()?18:A||si||_?9:18));kn[0]+=(w-kn[0])*Q,kn[1]+=(B-kn[1])*Q;let j=Math.hypot(kn[0],kn[1]);if(j<.03&&(kn[0]=kn[1]=0,!A&&!si&&!_)){ur.visible=!1;return}Us=performance.now();let pt=Math.max(1,Math.ceil(j*o/.12)),mt=tt.x,Ct=tt.z,ut=(T,Kt)=>ea(tt.l,T,Kt);for(let T=0;T<pt;T++){let Kt=kn[0]*o/pt,Xt=kn[1]*o/pt,Me=!1;for(let[Ae,Ne]of[[Kt,Xt],[Kt,0],[0,Xt]]){if(Math.abs(Ae)+Math.abs(Ne)<1e-7)continue;let[ne,Mn]=na(tt.l,tt.x+Ae,tt.z+Ne);if(ut(ne,Mn)&&Math.hypot(ne-tt.x,Mn-tt.z)<.6&&!Eo(tt.l,tt.x,tt.z,ne,Mn,0)){tt.x=ne,tt.z=Mn,Me=!0;break}}if(!Me)break}let _t=Math.hypot(tt.x-mt,tt.z-Ct);if(o>0&&_t<j*o*.5){let T=Math.max(.25,_t/(j*o||1));kn[0]*=T,kn[1]*=T}si&&_t<.15*j*o?(Gl+=o,Gl>.5&&(si=null)):Gl=0,Da+=_t*2.1;let gt=tt.l===0&&kl(tt.x,tt.z)?-.05:y[tt.l];if(tt.y+=(gt-tt.y)*(1-Math.exp(-o*10)),_t>1e-4){let T=Math.atan2(-kn[0],-kn[1])-Dr;T=Math.atan2(Math.sin(T),Math.cos(T)),Dr+=T*(1-Math.exp(-o*(Lr()?15:10))),Co()}ur.visible=!!si,si&&ur.position.set(si[0],y[tt.l]+.07,si[1]),an=2;let Bt=tt.x-mt,me=tt.z-Ct;if(j=_t,!cn)for(let T of se){if(Ls.has(T.f)||Ls.has(T.t))continue;let Kt=tt.l===T.f,Xt=tt.l===T.t;if(!Kt&&!Xt)continue;let Me=Kt?T.lo:T.hi,Ae=Math.hypot(Me[0]-tt.x,Me[1]-tt.z),Ne=(Kt?1:-1)*(Bt*T.dx+me*T.dz)/(j||1),ne=-(tt.x-T.lo[0])*T.dz+(tt.z-T.lo[1])*T.dx,Mn=(tt.x-T.lo[0])*T.dx+(tt.z-T.lo[1])*T.dz;if(Ae<1.1&&Math.abs(ne)<T.w/2+.12&&Ne>.4&&Mn>.02&&Mn<T.run+1.98){let at=!!si;if(ur.visible=!1,T.way=Kt?1:-1,gn={e:T,way:T.way,s:Mn,v:ne},si=at?si:null,si){let Z=(si[0]-T.lo[0])*T.dx+(si[1]-T.lo[1])*T.dz;Kt?Z<1:Z>T.run+1,si=null}break}}}function Co(){let o=Date.now();o-Ro>350&&(Ro=o,i.onMove(tt.l,g(tt.x),m(tt.z)))}yield;let ns=new Map,Vl=0,dr=null,gd=0,Ii=document.createElement("div");Ii.style.cssText="position:fixed;right:22px;width:112px;height:112px;border-radius:50%;background:#ffffff40;border:2px solid #ffffffb0;touch-action:none;z-index:2;display:none",Ii.innerHTML='<i style="position:absolute;left:32px;top:32px;width:44px;height:44px;border-radius:50%;background:#fffffff0;box-shadow:0 1px 6px #0005"></i>',Ii.setAttribute("aria-label","Walk"),n.parentNode.insertBefore(Ii,n.nextSibling),Ii.style.right="auto",Ii.style.left="24px",Ii.style.pointerEvents="none",Ii.style.transition="opacity .2s";let Hi=document.createElement("button");Hi.type="button",Hi.setAttribute("aria-label","Jump"),Hi.innerHTML='<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 1px 2px #0008)"><path d="M12 20V5M5.500 11.500L12 5l6.500 6.500"/></svg>',Hi.style.cssText="position:fixed;right:26px;width:76px;height:76px;border-radius:50%;background:#ffffff40;border:2px solid #ffffffb0;padding:0;display:none;align-items:center;justify-content:center;touch-action:none;z-index:2;-webkit-tap-highlight-color:transparent;user-select:none",Ii.after(Hi),Hi.onpointerdown=o=>{Ir=!0,Us=performance.now(),Hi.style.background="#ffffff80";try{Hi.setPointerCapture(o.pointerId)}catch{}o.preventDefault()},Hi.onpointerup=Hi.onpointercancel=()=>{Ir=!1,Hi.style.background="#ffffff40"},Hi.oncontextmenu=o=>o.preventDefault(),Hi.onkeydown=o=>{o.key==="Enter"&&(Ir=!0,setTimeout(()=>{Ir=!1},80))};let yf=o=>{o=o&&!nn,Ii.style.display=o?"block":"none",Hi.style.display=o?"flex":"none"},Hl=()=>{Ii.style.left="24px",Ii.style.top=ji-142+"px",Hi.style.top=ji-122+"px",Ii.style.opacity=.75,Ii.firstChild.style.transform=""},Y0=o=>{let _=o.clientX-wi.x,d=o.clientY-wi.y,M=Math.hypot(_,d);if(M>44&&(wi.x+=_*(1-44/M),wi.y+=d*(1-44/M),_*=44/M,d*=44/M),wi.far<9)return;$s[0]=_/44,$s[1]=d/44;let A=n.getBoundingClientRect();Ii.style.opacity=1,Ii.style.left=ii(wi.x,60,Is-60)-56+"px",Ii.style.top=ii(wi.y-A.top,60,ji-50)-56+"px",Ii.firstChild.style.transform=`translate(${_*.78}px,${d*.78}px)`};yield;let Wl=o=>{if(on!=="in"||/INPUT/.test(o.target.tagName))return;let _=o.key.toLowerCase();/^(w|a|s|d| |arrow(up|down|left|right))$/.test(_)&&!(_===" "&&/BUTTON|A/.test(o.target.tagName)&&o.target!==Hi)&&(o.type==="keydown"?ts.add(_):ts.delete(_),o.preventDefault())};addEventListener("keydown",Wl),addEventListener("keyup",Wl),yield;let xd=(o,_,d)=>{let M=new ae(o/Is*2-1,1-_/ji*2),A=new _a;return A.setFromCamera(M,G),A.ray.intersectPlane(new gs(Oe(0,1,0),-d),Oe(0,0,0))};n.onpointerdown=o=>{try{n.setPointerCapture(o.pointerId)}catch{}if(on==="in"&&!wi&&!nn){let _=n.getBoundingClientRect(),d=o.clientX-_.left,M=o.clientY-_.top;if(o.pointerType==="mouse"?Math.hypot(d-80,M-ji+86)<60:d<Is*.45&&M>ji*.4){wi={id:o.pointerId,x:o.clientX,y:o.clientY,x0:o.clientX,y0:o.clientY,far:0,t:Date.now()};return}}if(ns.set(o.pointerId,[o.clientX,o.clientY]),ns.size===1)Vl=0,gd=Date.now();else{Vl=99;let[_,d]=[...ns.values()];dr=[Math.hypot(_[0]-d[0],_[1]-d[1]),Math.atan2(d[1]-_[1],d[0]-_[0])]}},n.onpointermove=o=>{if(Us=performance.now(),wi&&wi.id===o.pointerId){wi.far=Math.max(wi.far,Math.hypot(o.clientX-wi.x0,o.clientY-wi.y0)),Y0(o);return}let _=ns.get(o.pointerId);if(!_)return;let d=o.clientX-_[0],M=o.clientY-_[1];if(_[0]=o.clientX,_[1]=o.clientY,Vl+=Math.abs(d)+Math.abs(M),an=2,on==="in"){if(ns.size===1){let A=performance.now(),R=Math.max(8,A-(es.t||0))/1e3;es.t=A;let it=-d*.0062,$=-M*.0052;tt.yaw+=it,tt.pitch=ii(tt.pitch+$,-1.2,1.2),es[0]=es[0]*.6+ii(it/R,-5,5)*.4,es[1]=es[1]*.6+ii($/R,-4,4)*.4,Oi&&(Oi[2]=null)}else if(ns.size===2&&dr){let[A,R]=[...ns.values()],it=Math.hypot(A[0]-R[0],A[1]-R[1]);Ns=ii(Ns*dr[0]/Math.max(20,it),.6,11),dr=[it,0]}return}if(ns.size===1&&!(o.buttons&2))ti.yaw-=d*.0075,ti.pitch+=M*.006;else{let A=ti.d/ji*.85/Math.max(1,ns.size),R=Math.cos(Yn.yaw),it=Math.sin(Yn.yaw);if(ti.x-=(d*R+M*it)*A,ti.z-=(-d*it+M*R)*A,ns.size===2&&dr){let[$,w]=[...ns.values()],B=Math.hypot($[0]-w[0],$[1]-w[1]),Q=Math.atan2(w[1]-$[1],w[0]-$[0]);ti.d*=dr[0]/Math.max(20,B);let j=Q-dr[1];j>Math.PI&&(j-=Math.PI*2),j<-Math.PI&&(j+=Math.PI*2),ti.yaw+=j,dr=[B,Q]}}So()},n.onpointerup=n.onpointercancel=o=>{if(wi&&wi.id===o.pointerId){let d=wi;if(wi=null,$s[0]=$s[1]=0,Hl(),o.type!=="pointercancel"&&d.far<9&&Date.now()-d.t<600){let M=n.getBoundingClientRect();_d(o.clientX-M.left,o.clientY-M.top)}return}if(!ns.delete(o.pointerId)||(dr=null,performance.now()-(es.t||0)>60&&(es[0]=es[1]=0),o.type==="pointercancel"||Vl>9||ns.size||Date.now()-gd>600))return;let _=n.getBoundingClientRect();_d(o.clientX-_.left,o.clientY-_.top)},n.oncontextmenu=o=>o.preventDefault(),n.onwheel=o=>{o.preventDefault(),on==="out"?(ti.d*=Math.exp(o.deltaY*.0012),So()):Ns=ii(Ns*Math.exp(o.deltaY*.0012),.6,11),an=2};function _d(o,_){let d=null,M=34;for(let[Q,j]of Pa)if(j.s.visible){let pt=j.s.position.clone().add(Oe(0,j.s.scale.y*.28,0)).project(G);if(pt.z>1)continue;let mt=Math.hypot((pt.x+1)/2*Is-o,(1-pt.y)/2*ji-_);mt<M&&(M=mt,d=Q)}if(d)return i.onPerson(d);if(on==="in"&&(nn||i.noLifts))return;if(on==="in"&&!gn&&!Er){let Q=new _a;Q.setFromCamera(new ae(o/Is*2-1,1-_/ji*2),G);for(let pt of Ds.values())if(pt.ls.includes(tt.l)&&!Ao(pt)&&Math.hypot(pt.x-tt.x,pt.z-tt.z)<6&&(pt.l!==tt.l||pt.open<.1)){let mt=new _s(Oe(pt.x-1.2,y[tt.l],pt.z-1.2),Oe(pt.x+1.2,y[tt.l]+2.4,pt.z+1.2));if(Q.ray.intersectsBox(mt)){ta(pt.id,tt.l),Us=performance.now();return}}let j=xd(o,_,y[tt.l]);if(j&&Math.hypot(j.x-tt.x,j.z-tt.z)<22&&ea(tt.l,j.x,j.z)&&G.getWorldDirection(Oe(0,0,0)).dot(j.clone().sub(G.position))>0){let[pt,mt]=na(tt.l,j.x,j.z);if(!Eo(tt.l,tt.x,tt.z,pt,mt,0)){Oi&&(Oi=null,i.onSteer()),si=[pt,mt],Gl=0,Us=performance.now();return}}}if(on==="out"&&hi!=null){let Q=xd(o,_,y[hi]);if(!Q)return;let j=g(Q.x),pt=m(Q.z),mt=ye(hi,j,pt);return j<0||pt<0||j>1e3||pt>a?void 0:i.onTap(hi,j,pt,mt?mt.r:null,!0)}let A=new _a;A.setFromCamera(new ae(o/Is*2-1,1-_/ji*2),G);let R=[];be.forEach((Q,j)=>{Q.visible&&Q.traverseVisible(pt=>{pt.isMesh&&!pt.isInstancedMesh&&(pt.lvl=j,R.push(pt))})});let it=A.intersectObjects(R,!1)[0];if(!it)return;let $=it.object.lvl,w=it.point.clone().addScaledVector(A.ray.direction,.4),B=ye($,g(w.x),m(w.z));i.onTap($,g(w.x),m(w.z),B?B.r:null,!1)}yield;let Us=0,Xl=0,vf=0,yd=0,ql=0,Yl=0,vd=!1,$0=()=>on==="in"||Yn.d<75;function Mf(){if(lf(),ad(),jr.visible=!!Jr&&(on==="in"||hi==null||Jr[0]<=hi),jr.visible){let o=Oe(f(Jr[1]),y[Jr[0]]+(on==="in"?2.6:3),u(Jr[2])),_=Math.max(1,G.position.distanceTo(o)*.035);jr.position.copy(o),jr.scale.setScalar(_)}_f&&(Zt.value=performance.now()/1e3%3600,et.uniforms.ct.value=Zt.value),S.render(C,G)}function Md(o){if(id||(requestAnimationFrame(Md),vd))return;let _=Math.min(.1,(o-yd)/1e3||0);if(yd=o,!document.hidden){for(let d in ti){let M=ti[d]-Yn[d];Math.abs(M)>8e-4&&(Yn[d]+=M*Math.min(1,_*11),an=Math.max(an,1))}if(on==="in"&&(md(_),sd()),bs&&bs.tick(_),fr&&fr.tick(_),rf.length&&on==="in"&&tt.l>3){for(let d of rf)d.rotation.y+=_*1.5;an=Math.max(an,1)}od(_),cd(_),Ca&&o-Us<25e3&&(on==="in"?tt.l<3||!0:Yn.d<420)&&(Xl+=_,Xl>.03&&(Ca(Math.min(.1,Xl)),Xl=0,an=Math.max(an,1))),ad(),$0()&&se.some(d=>d.g.visible)&&(vf+=_,Ra(vf),an=Math.max(an,1)),an>0&&(an--,Mf(),Yl++,Yl>20&&(ql=ql*.95+_*.05,ql>.045&&H>1&&Yl>60&&(H=Math.max(1,H-.5),S.setPixelRatio(H),S.setSize(Is,ji,!0),Yl=0,ql=0)))}}function Z0(o){O0=o,lt.intensity=o?.9:2.9,lt.color.set(o?"#9db8ff":"#fff1d8"),xt.intensity=o?1.25:2.05,xt.color.set(o?"#5b76b5":"#dcecff"),xt.groundColor.set(o?"#5a4a35":"#c9c0ae"),et.uniforms.a.value.set(o?"#050a1a":"#3f86cf"),et.uniforms.b.value.set(o?"#1d2b4a":"#dcebf3"),C.fog.color.set(o?"#1d2b4a":"#dcebf3"),Lt.wk.value=o?1.5:.5,et.uniforms.cl.value=o?.12:1,It.glass.emissive.set(o?"#c08a3a":"#000"),It.suite&&It.suite.emissive.set(o?"#ffe0b0":"#000"),It.hill&&(It.hill.color.set(o?"#1a2233":"#fff"),It.farB.color.set(o?"#39445c":"#fff")),It.sky2&&It.sky2.color.set(o?"#1b2740":"#fff"),nd.color.set(o?"#ffe2a0":"#f3f0e4"),an=3}let bf={resize:z0,setNight:Z0,render:Mf,people:()=>{an=2},steps:Ra,hold:o=>{vd=o,o||(an=3,Us=performance.now())},cam:()=>({...Yn,mode:on,lv:hi,eye:{...tt},ride:!!gn}),info:()=>S.info.render,heavy(){let o=[];return C.traverse(_=>{if(_.isMesh){let d=_.geometry,M=(d.index?d.index.count:d.attributes.position.count)/3*(_.isInstancedMesh?_.count:1);o.push([Math.round(M/1e3),_.count||0,_.parent.type+be.indexOf(_.parent),_.material.color&&_.material.color.getHexString()])}}),o.sort((_,d)=>d[0]-_[0]).slice(0,22)},drive:o=>Ca&&Ca(o),snap(){Object.assign(Yn,ti)},view(o){xf=o,o&&Ns<1.5&&(Ns=4.6),an=3},get third(){return Lr()},game(o){nn=!!o.stay,xf=!o.stay;for(let _ of mn)_.visible=!1;for(let _ of W)_.visible=!!o.signs;Rn.visible=!!o.signs,on==="in"&&(yf(!0),Hl()),an=3},settle(){for(let o=0;o<40;o++)lf()},jump(o){Ir=o},get air(){return Vi},clear:(o,_,d)=>na(o,f(_),u(d)),drv:()=>fr,solids:()=>({sol:Ge,obs:Dt,walls:rn,TR:Zr,LIFTS:$r,PAVS:tn,ESC:se}),glide(o,_,d,M){on==="in"&&(o!==tt.l&&(tt.l=o,tt.y=y[o],Qi()),Oi=[f(_),u(d),M],si=null,gn=null,Math.hypot(Oi[0]-tt.x,Oi[1]-tt.z)>25&&(tt.x=Oi[0],tt.z=Oi[1]),Us=performance.now(),an=2)},face(o,_){tt.yaw=o,tt.pitch=_||0,an=2},orbit(o){Object.assign(ti,o),So(),an=2},push(o,_){$s[0]=o,$s[1]=_},tick:md,route:X0,lift:ta,get crowd(){return!!bs&&bs.on},set crowd(o){bs&&(bs.on=o,bs.tick(0))},crowdTick:o=>{bs&&bs.tick(o),od(o,!0),cd(o),fr&&fr.tick(o)},guide(o){if(!o){cn=null;return}let _=o.legs[0];bf.enter(_.l!=null?_.l:_.from,..._.pts||_.a),tt.x=f((_.pts||_.a)[0]),tt.z=u((_.pts||_.a)[1]),_.pts&&_.pts.length>2&&(tt.yaw=Math.atan2(-(_.pts[2]-_.pts[0]),-(_.pts[3]-_.pts[1]))),cn={legs:o.legs,i:0,j:0,stuck:0},i.onGuide&&i.onGuide(!0)},get guiding(){return!!cn},where:()=>[g(tt.x),m(tt.z),tt.l],nav(o){let _=Math.ceil(1e3/o),d=Math.ceil(a/o),M=[];for(let B=0;B<v;B++){let Q=new Uint8Array(_*d);for(let mt=0;mt<Q.length;mt++){let Ct=(mt%_+.5)*o,ut=((mt/_|0)+.5)*o;Q[mt]=He(B,Ct,ut)?1:0}let j=.3,pt=(mt,Ct,ut,_t,gt)=>{for(let Bt=Math.max(0,Math.floor(m(Ct)/o));Bt<=Math.min(d-1,m(_t)/o);Bt++)for(let me=Math.max(0,Math.floor(g(mt)/o));me<=Math.min(_-1,g(ut)/o);me++)gt(f((me+.5)*o),u((Bt+.5)*o))<j&&(Q[Bt*_+me]=0)};for(let mt of rn[B].concat(J.filter(Ct=>Ct[0]===B).map(Ct=>Ct[6])))pt(Math.min(mt[0],mt[2])-j,Math.min(mt[1],mt[3])-j,Math.max(mt[0],mt[2])+j,Math.max(mt[1],mt[3])+j,(Ct,ut)=>en(Ct,ut,mt));for(let mt of Dt[B])pt(mt[0]-mt[2]-j,mt[1]-mt[2]-j,mt[0]+mt[2]+j,mt[1]+mt[2]+j,(Ct,ut)=>Math.hypot(Ct-mt[0],ut-mt[1])-mt[2]);for(let mt of se)(B===mt.f||B===mt.t)&&pt(mt.x-mt.run/2-1,mt.z-mt.run/2-1,mt.x+mt.run/2+1,mt.z+mt.run/2+1,(Ct,ut)=>{let _t=Math.abs((Ct-mt.x)*mt.dx+(ut-mt.z)*mt.dz)-mt.run/2-.3,gt=Math.abs(-(Ct-mt.x)*mt.dz+(ut-mt.z)*mt.dx)-mt.w/2-.15;return _t<0&&gt<0?0:9});M.push(Q)}let A=[],R=[],it=(B,Q,j,pt)=>A.push([B,Math.round(g(Q)*10)/10,Math.round(m(j)*10)/10,pt]);se.forEach(B=>{let Q=R.push(B.st?["stairs",B.hedge?"Garden steps":"Tree house steps",Math.round(Math.hypot(B.run,B.rise)/.65/(B.t-B.f))]:["esc",B.belt?"Travelator":"Escalator",Math.round((Math.hypot(B.run,B.rise)+1.5)/(B.belt?.9:.62))])-1;it(B.f,B.lo[0],B.lo[1],Q),it(B.t,B.hi[0],B.hi[1],Q)});let $=new Map;Ot.forEach(B=>{$.has(B.id)||$.set(B.id,R.push([B.k,B.name,B.k==="lift"?0:14])-1),it(B.l,B.x,B.z,$.get(B.id))});let w=Nt.map((B,Q)=>B.map(j=>{if(j.pav){let gt=tn.find(me=>Math.hypot(me.u-j.x,me.v-j.y)<14),Bt=gt&&gt.gate[Q];return Q>2?Bt?[g(Bt.x),m(Bt.z)]:0:[j.x,j.y]}if(!(j.door>=0))return 0;let pt=j.p,mt=pt.length/2,Ct=j.door*2,ut=(j.door+1)%mt*2,_t=Math.hypot(pt[ut]-pt[Ct],pt[ut+1]-pt[Ct+1])||1;return[(pt[Ct]+pt[ut])/2-(pt[ut+1]-pt[Ct+1])/_t*3.5,(pt[Ct+1]+pt[ut+1])/2+(pt[ut]-pt[Ct])/_t*3.5]}));return{c:o,w:_,h:d,lev:M,nodes:A,links:R,doors:w}},hide(o){Ls.clear(),o.forEach(_=>Ls.add(_)),Qi()},level(o){hi=o,on==="in"?o!=null&&o!==tt.l&&(gn=null,ld(),cn=null,si=null,kn[0]=kn[1]=0,[tt.x,tt.z]=gf(o,tt.x,tt.z),tt.l=o,tt.y=y[o],Co()):o!=null&&(ti.y=y[o],ti.pitch<.85&&(ti.pitch=1),ti.d=Math.min(ti.d,ot*1.15/Math.min(1,G.aspect*1.15))),Qi()},whole(){hi=null,on==="in"&&bf.leave(),Object.assign(ti,of()),Qi()},zoom(o){on==="out"?(ti.d/=o,So()):Ns=ii(Ns/o,.6,11),an=2},goTo(o,_,d){if(Jr=[o,_,d],on==="in"){let[M,A]=gf(o,f(_),u(d));tt.x=M,tt.z=A,tt.l=o,tt.y=y[o],gn=null,Qi();return}hi=o,Object.assign(ti,{x:f(_),y:y[o],z:u(d),d:34,pitch:.95}),So(),Qi()},mark(o){Jr=o,an=2},enter(o,_,d){let M=ye(o,_,d),A=f(_),R=u(d);if([A,R]=gf(o,A,R),Object.assign(tt,{x:A,z:R,l:o,y:y[o],pitch:-.02}),!(M&&M.door>=0)){let it=0;for(let $=0;$<16;$++){let w=$*Math.PI/8,B=0;for(;B<30&&ea(o,A-Math.sin(w)*B,R-Math.cos(w)*B)&&!Eo(o,A,R,A-Math.sin(w)*B,R-Math.cos(w)*B);)B+=1.5;B>it&&(it=B,tt.yaw=w)}}on="in",si=Oi=null,kn[0]=kn[1]=0,yf(!0),Hl(),Ss=Lr()?Math.min(Ns,2):.6,Dr=tt.yaw,Vi=Pr=0,gn=null,Qi(),Lr()&&(Ro=0,Co())},leave(){on="out",ld(),gn=null,cn=null,uf="",i.onHop&&i.onHop(null),ur.visible=!1,Oi=si=null,yf(!1),wi=null,Ir=!1,Vi=Pr=0,ts.clear(),$s[0]=$s[1]=0,Object.assign(ti,{x:tt.x,z:tt.z,y:y[tt.l],d:60,pitch:.9,yaw:tt.yaw}),Object.assign(Yn,{x:tt.x,z:tt.z,y:y[tt.l],d:12}),hi=tt.l,Qi()},get in(){return on==="in"},get lvl(){return on==="in"?tt.l:hi},close(){id=!0,removeEventListener("keydown",Wl),removeEventListener("keyup",Wl),Ii.remove(),Hi.remove(),C.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&[].concat(o.material).forEach(_=>{_.map&&_.map.dispose(),_.dispose()})}),Tt.dispose(),S.dispose(),S.forceContextLoss()}};if(i.soon){yield .88,Qi(),lf();try{yield S.compileAsync(C,G)}catch{}yield .92;let o=new Set,_=[];C.traverse(A=>{if(A.material)for(let R of[].concat(A.material))for(let it of["map","emissiveMap"])R[it]&&!o.has(R[it])&&(o.add(R[it]),_.push(R[it]))});for(let A of _)S.initTexture(A),yield;Is=ji=32,S.setSize(32,32,!1),G.aspect=1;let d=C.children.filter(A=>A.visible&&!A.isLight),M=be.map(A=>A.visible);S.shadowMap.needsUpdate=!1;for(let A of d)A.visible=!1;for(let A=0;A<d.length;A++)if(d[A].visible=!0,A%6===5||be.includes(d[A])||A===d.length-1){S.render(C,G);for(let R=0;R<=A;R++)d[R].visible=!1;yield .93+.06*A/d.length}for(let A of d)A.visible=!0;yield,Qi(),S.render(C,G),Is=ji=1}return Us=performance.now(),Qi(),requestAnimationFrame(Md),bf}return em(ov);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
