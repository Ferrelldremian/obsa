var Real3D=(()=>{var Mh=Object.defineProperty;var Rp=Object.getOwnPropertyDescriptor;var Cp=Object.getOwnPropertyNames;var Pp=Object.prototype.hasOwnProperty;var Ip=(i,t)=>{for(var e in t)Mh(i,e,{get:t[e],enumerable:!0})},Lp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Cp(t))!Pp.call(i,s)&&s!==e&&Mh(i,s,{get:()=>t[s],enumerable:!(n=Rp(t,s))||n.enumerable});return i};var Dp=i=>Lp(Mh({},"__esModule",{value:!0}),i);var B1={};Ip(B1,{open:()=>O1,works:()=>F1});var $f=0,lu=1,Jf=2;var Tr=1,Kf=2,ba=3,nr=0,Ri=1,bi=2,Ar=0,wa=1,cu=2,hu=3,uu=4,Qf=5;var Er=100,jf=101,td=102,ed=103,nd=104,id=200,sd=201,rd=202,ad=203,fu=204,du=205,od=206,ld=207,cd=208,hd=209,ud=210,fd=211,dd=212,pd=213,md=214,Bl=0,zl=1,kl=2,la=3,Gl=4,Vl=5,Hl=6,Wl=7,yc=0,gd=1,xd=2,Rs=0,pu=1,mu=2,gu=3,Io=4,xu=5,_u=6,vu=7;var yu=300,Vs=301,ir=302,Lo=303,Do=304,ca=1e3,zi=1001,Xl=1002,si=1003,Mc=1004;var Mu=1005;var Ti=1006,_d=1007;var Rr=1008;var ki=1009,Su=1010,bu=1011,Ta=1012,Sc=1013,ds=1014,Ji=1015,ps=1016,bc=1017,wc=1018,Cr=1020,wu=35902,Tu=35899,Au=1021,Eu=1022,ms=1023,Ss=1026,Cs=1027,Tc=1028,Ac=1029,sr=1030,Ec=1031;var Rc=1033,No=33776,Uo=33777,Fo=33778,Oo=33779,Cc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Nc=37492,Uc=37496,Fc=37488,Oc=37489,Bo=37490,Bc=37491,zc=37808,kc=37809,Gc=37810,Vc=37811,Hc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,Zc=37817,$c=37818,Jc=37819,Kc=37820,Qc=37821,jc=36492,th=36494,eh=36495,nh=36283,ih=36284,zo=36285,sh=36286;var Qa=2300,ql=2301,Fl=2302,Jh=2303,Kh=2400,Qh=2401,jh=2402;var vd=3200;var ko=0,yd=1,Hs="",ri="srgb",ja="srgb-linear",to="linear",Bn="srgb";var Ol=7680;var Md=519,Sd=512,bd=513,wd=514,Ru=515,Td=516,Ad=517,Cu=518,Pu=519,Iu=35044;var Lu="300 es",ts=2e3,ha=2001;function Np(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Up.Float16Array=Float16Array);function Fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=eo("canvas");return i.style.display="block",i}var hf={},ua=null;function no(...i){let t="THREE."+i.shift();ua?ua("log",t,...i):console.log(t,...i)}function Rd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nn(...i){i=Rd(i);let t="THREE."+i.shift();if(ua)ua("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Je(...i){i=Rd(i);let t="THREE."+i.shift();if(ua)ua("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ms(...i){let t=i.join(" ");t in hf||(hf[t]=!0,nn(...i))}function Cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Pd={[Bl]:Bl,[kl]:Hl,[Gl]:Gl,[la]:Vl,[zl]:zl,[Hl]:kl,[Wl]:Wl,[Vl]:la},bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sh=Math.PI/180,Yl=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ci[i&255]+Ci[i>>8&255]+Ci[i>>16&255]+Ci[i>>24&255]+"-"+Ci[t&255]+Ci[t>>8&255]+"-"+Ci[t>>16&15|64]+Ci[t>>24&255]+"-"+Ci[e&63|128]+Ci[e>>8&255]+"-"+Ci[e>>16&255]+Ci[e>>24&255]+Ci[n&255]+Ci[n>>8&255]+Ci[n>>16&255]+Ci[n>>24&255]).toLowerCase()}function An(i,t,e){return Math.max(t,Math.min(e,i))}function Op(i,t){return(i%t+t)%t}function bh(i,t,e){return(1-e)*i+e*t}function rh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Id(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ld(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=An(this.x,t.x,e.x),this.y=An(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=An(this.x,t,e),this.y=An(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(An(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(An(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],u=n[s+2],f=n[s+3],p=r[a+0],m=r[a+1],M=r[a+2],R=r[a+3];if(f!==R||l!==p||h!==m||u!==M){let _=l*p+h*m+u*M+f*R;_<0&&(p=-p,m=-m,M=-M,R=-R,_=-_);let v=1-o;if(_<.9995){let L=Math.acos(_),N=Math.sin(L);v=Math.sin(v*L)/N,o=Math.sin(o*L)/N,l=l*v+p*o,h=h*v+m*o,u=u*v+M*o,f=f*v+R*o}else{l=l*v+p*o,h=h*v+m*o,u=u*v+M*o,f=f*v+R*o;let L=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=L,h*=L,u*=L,f*=L}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a],p=r[a+1],m=r[a+2],M=r[a+3];return t[e]=o*M+u*f+l*m-h*p,t[e+1]=l*M+u*p+h*f-o*m,t[e+2]=h*M+u*m+o*p-l*f,t[e+3]=u*M-o*f-l*p-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(s/2),f=o(r/2),p=l(n/2),m=l(s/2),M=l(r/2);switch(a){case"XYZ":this._x=p*u*f+h*m*M,this._y=h*m*f-p*u*M,this._z=h*u*M+p*m*f,this._w=h*u*f-p*m*M;break;case"YXZ":this._x=p*u*f+h*m*M,this._y=h*m*f-p*u*M,this._z=h*u*M-p*m*f,this._w=h*u*f+p*m*M;break;case"ZXY":this._x=p*u*f-h*m*M,this._y=h*m*f+p*u*M,this._z=h*u*M+p*m*f,this._w=h*u*f-p*m*M;break;case"ZYX":this._x=p*u*f-h*m*M,this._y=h*m*f+p*u*M,this._z=h*u*M-p*m*f,this._w=h*u*f+p*m*M;break;case"YZX":this._x=p*u*f+h*m*M,this._y=h*m*f+p*u*M,this._z=h*u*M-p*m*f,this._w=h*u*f-p*m*M;break;case"XZY":this._x=p*u*f-h*m*M,this._y=h*m*f-p*u*M,this._z=h*u*M+p*m*f,this._w=h*u*f+p*m*M;break;default:nn("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],f=e[10],p=n+o+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(An(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-s*o,this._w=a*u-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*h+a*f-o*u,this.y=n+l*u+o*h-r*f,this.z=s+l*f+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=An(this.x,t.x,e.x),this.y=An(this.y,t.y,e.y),this.z=An(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=An(this.x,t,e),this.y=An(this.y,t,e),this.z=An(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(An(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(An(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new Q,uf=new Si,on=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],f=n[7],p=n[2],m=n[5],M=n[8],R=s[0],_=s[3],v=s[6],L=s[1],N=s[4],P=s[7],U=s[2],b=s[5],y=s[8];return r[0]=a*R+o*L+l*U,r[3]=a*_+o*N+l*b,r[6]=a*v+o*P+l*y,r[1]=h*R+u*L+f*U,r[4]=h*_+u*N+f*b,r[7]=h*v+u*P+f*y,r[2]=p*R+m*L+M*U,r[5]=p*_+m*N+M*b,r[8]=p*v+m*P+M*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=u*a-o*h,p=o*l-u*r,m=h*r-a*l,M=e*f+n*p+s*m;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/M;return t[0]=f*R,t[1]=(s*h-u*n)*R,t[2]=(o*n-s*a)*R,t[3]=p*R,t[4]=(u*e-s*l)*R,t[5]=(s*r-o*e)*R,t[6]=m*R,t[7]=(n*l-h*e)*R,t[8]=(a*e-n*r)*R,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(t,e)),this}rotate(t){return Ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-t)),this}translate(t,e){return Ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Th=new on,ff=new on().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new on().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let i={enabled:!0,workingColorSpace:ja,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Bn&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bn&&(s.r=oa(s.r),s.g=oa(s.g),s.b=oa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hs?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ja]:{primaries:t,whitePoint:n,transfer:to,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:t,whitePoint:n,transfer:Bn,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),i}var In=Bp();function ks(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hr,Zl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hr===void 0&&(Hr=eo("canvas")),Hr.width=t.width,Hr.height=t.height;let s=Hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ks(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ks(e[n]/255)*255):e[n]=ks(e[n]);return{data:e,width:t.width,height:t.height}}else return nn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zp=0,fa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ah(s[a].image)):r.push(Ah(s[a]))}else r=Ah(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ah(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nn("Texture: Unable to serialize Texture."),{})}var kp=0,Eh=new Q,Fi=class i extends bs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zi,s=zi,r=Ti,a=Rr,o=ms,l=ki,h=i.DEFAULT_ANISOTROPY,u=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=rr(),this.name="",this.source=new fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new on,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){nn(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){nn(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ca:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case Xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ca:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case Xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fi.DEFAULT_IMAGE=null;Fi.DEFAULT_MAPPING=yu;Fi.DEFAULT_ANISOTROPY=1;var Gn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=An(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],f=l[8],p=l[1],m=l[5],M=l[9],R=l[2],_=l[6],v=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-R)<.01&&Math.abs(M-_)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+R)<.1&&Math.abs(M+_)<.1&&Math.abs(h+m+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(h+1)/2,P=(m+1)/2,U=(v+1)/2,b=(u+p)/4,y=(f+R)/4,I=(M+_)/4;return N>P&&N>U?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=b/n,r=y/n):P>U?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=b/s,r=I/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=y/r,s=I/r),this.set(n,s,r,e),this}let L=Math.sqrt((_-M)*(_-M)+(f-R)*(f-R)+(p-u)*(p-u));return Math.abs(L)<.001&&(L=1),this.x=(_-M)/L,this.y=(f-R)/L,this.z=(p-u)/L,this.w=Math.acos((h+m+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=An(this.x,t.x,e.x),this.y=An(this.y,t.y,e.y),this.z=An(this.z,t.z,e.z),this.w=An(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=An(this.x,t,e),this.y=An(this.y,t,e),this.z=An(this.z,t,e),this.w=An(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(An(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Gn(0,0,t,e),this.scissorTest=!1,this.viewport=new Gn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qi=class extends $l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},io=class extends Fi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends Fi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var bn=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,h,u,f,p,m,M,R,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,u,f,p,m,M,R,_)}set(t,e,n,s,r,a,o,l,h,u,f,p,m,M,R,_){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=h,v[6]=u,v[10]=f,v[14]=p,v[3]=m,v[7]=M,v[11]=R,v[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Wr.setFromMatrixColumn(t,0).length(),r=1/Wr.setFromMatrixColumn(t,1).length(),a=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*u,m=a*f,M=o*u,R=o*f;e[0]=l*u,e[4]=-l*f,e[8]=h,e[1]=m+M*h,e[5]=p-R*h,e[9]=-o*l,e[2]=R-p*h,e[6]=M+m*h,e[10]=a*l}else if(t.order==="YXZ"){let p=l*u,m=l*f,M=h*u,R=h*f;e[0]=p+R*o,e[4]=M*o-m,e[8]=a*h,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-M,e[6]=R+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*u,m=l*f,M=h*u,R=h*f;e[0]=p-R*o,e[4]=-a*f,e[8]=M+m*o,e[1]=m+M*o,e[5]=a*u,e[9]=R-p*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*u,m=a*f,M=o*u,R=o*f;e[0]=l*u,e[4]=M*h-m,e[8]=p*h+R,e[1]=l*f,e[5]=R*h+p,e[9]=m*h-M,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,m=a*h,M=o*l,R=o*h;e[0]=l*u,e[4]=R-p*f,e[8]=M*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=m*f+M,e[10]=p-R*f}else if(t.order==="XZY"){let p=a*l,m=a*h,M=o*l,R=o*h;e[0]=l*u,e[4]=-f,e[8]=h*u,e[1]=p*f+R,e[5]=a*u,e[9]=m*f-M,e[2]=M*f-m,e[6]=o*u,e[10]=R*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Vp)}lookAt(t,e,n){let s=this.elements;return Hi.subVectors(t,e),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),Ys.crossVectors(n,Hi),Ys.lengthSq()===0&&(Math.abs(n.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),Ys.crossVectors(n,Hi)),Ys.normalize(),rl.crossVectors(Hi,Ys),s[0]=Ys.x,s[4]=rl.x,s[8]=Hi.x,s[1]=Ys.y,s[5]=rl.y,s[9]=Hi.y,s[2]=Ys.z,s[6]=rl.z,s[10]=Hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],f=n[5],p=n[9],m=n[13],M=n[2],R=n[6],_=n[10],v=n[14],L=n[3],N=n[7],P=n[11],U=n[15],b=s[0],y=s[4],I=s[8],q=s[12],F=s[1],J=s[5],j=s[9],Y=s[13],st=s[2],ht=s[6],St=s[10],ot=s[14],Lt=s[3],dt=s[7],ct=s[11],Kt=s[15];return r[0]=a*b+o*F+l*st+h*Lt,r[4]=a*y+o*J+l*ht+h*dt,r[8]=a*I+o*j+l*St+h*ct,r[12]=a*q+o*Y+l*ot+h*Kt,r[1]=u*b+f*F+p*st+m*Lt,r[5]=u*y+f*J+p*ht+m*dt,r[9]=u*I+f*j+p*St+m*ct,r[13]=u*q+f*Y+p*ot+m*Kt,r[2]=M*b+R*F+_*st+v*Lt,r[6]=M*y+R*J+_*ht+v*dt,r[10]=M*I+R*j+_*St+v*ct,r[14]=M*q+R*Y+_*ot+v*Kt,r[3]=L*b+N*F+P*st+U*Lt,r[7]=L*y+N*J+P*ht+U*dt,r[11]=L*I+N*j+P*St+U*ct,r[15]=L*q+N*Y+P*ot+U*Kt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],f=t[6],p=t[10],m=t[14],M=t[3],R=t[7],_=t[11],v=t[15],L=l*m-h*p,N=o*m-h*f,P=o*p-l*f,U=a*m-h*u,b=a*p-l*u,y=a*f-o*u;return e*(R*L-_*N+v*P)-n*(M*L-_*U+v*b)+s*(M*N-R*U+v*y)-r*(M*P-R*b+_*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-n*(r*u-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=t[9],p=t[10],m=t[11],M=t[12],R=t[13],_=t[14],v=t[15],L=e*o-n*a,N=e*l-s*a,P=e*h-r*a,U=n*l-s*o,b=n*h-r*o,y=s*h-r*l,I=u*R-f*M,q=u*_-p*M,F=u*v-m*M,J=f*_-p*R,j=f*v-m*R,Y=p*v-m*_,st=L*Y-N*j+P*J+U*F-b*q+y*I;if(st===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ht=1/st;return t[0]=(o*Y-l*j+h*J)*ht,t[1]=(s*j-n*Y-r*J)*ht,t[2]=(R*y-_*b+v*U)*ht,t[3]=(p*b-f*y-m*U)*ht,t[4]=(l*F-a*Y-h*q)*ht,t[5]=(e*Y-s*F+r*q)*ht,t[6]=(_*P-M*y-v*N)*ht,t[7]=(u*y-p*P+m*N)*ht,t[8]=(a*j-o*F+h*I)*ht,t[9]=(n*F-e*j-r*I)*ht,t[10]=(M*b-R*P+v*L)*ht,t[11]=(f*P-u*b-m*L)*ht,t[12]=(o*q-a*J-l*I)*ht,t[13]=(e*J-n*q+s*I)*ht,t[14]=(R*N-M*U-_*L)*ht,t[15]=(u*U-f*N+p*L)*ht,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+n,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,f=o+o,p=r*h,m=r*u,M=r*f,R=a*u,_=a*f,v=o*f,L=l*h,N=l*u,P=l*f,U=n.x,b=n.y,y=n.z;return s[0]=(1-(R+v))*U,s[1]=(m+P)*U,s[2]=(M-N)*U,s[3]=0,s[4]=(m-P)*b,s[5]=(1-(p+v))*b,s[6]=(_+L)*b,s[7]=0,s[8]=(M+N)*y,s[9]=(_-L)*y,s[10]=(1-(p+R))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Wr.set(s[0],s[1],s[2]).length(),o=Wr.set(s[4],s[5],s[6]).length(),l=Wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),os.copy(this);let h=1/a,u=1/o,f=1/l;return os.elements[0]*=h,os.elements[1]*=h,os.elements[2]*=h,os.elements[4]*=u,os.elements[5]*=u,os.elements[6]*=u,os.elements[8]*=f,os.elements[9]*=f,os.elements[10]*=f,e.setFromRotationMatrix(os),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ts,l=!1){let h=this.elements,u=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s),M,R;if(l)M=r/(a-r),R=a*r/(a-r);else if(o===ts)M=-(a+r)/(a-r),R=-2*a*r/(a-r);else if(o===ha)M=-a/(a-r),R=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=f,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=R,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ts,l=!1){let h=this.elements,u=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s),M,R;if(l)M=1/(a-r),R=a/(a-r);else if(o===ts)M=-2/(a-r),R=-(a+r)/(a-r);else if(o===ha)M=-1/(a-r),R=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=f,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=M,h[14]=R,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wr=new Q,os=new bn,Gp=new Q(0,0,0),Vp=new Q(1,1,1),Ys=new Q,rl=new Q,Hi=new Q,pf=new bn,mf=new Si,ws=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],f=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(An(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-An(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(An(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-An(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(An(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-An(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:nn("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mf.setFromEuler(this),this.setFromQuaternion(mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ws.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,gf=new Q,Xr=new Si,Us=new bn,al=new Q,ka=new Q,Wp=new Q,Xp=new Si,xf=new Q(1,0,0),_f=new Q(0,1,0),vf=new Q(0,0,1),yf={type:"added"},qp={type:"removed"},qr={type:"childadded",child:null},Rh={type:"childremoved",child:null},Ch=!0,Ph=!0,Oi=class i extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new ws,n=new Si,s=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bn},normalMatrix:{value:new on}}),this.matrix=new bn,this.matrixWorld=new bn,this.matrixAutoUpdate=Ch,this.matrixWorldAutoUpdate=Ph,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(vf,t)}translateOnAxis(t,e){return gf.copy(t).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?al.copy(t):al.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Us.lookAt(ka,al,this.up):Us.lookAt(al,ka,this.up),this.quaternion.setFromRotationMatrix(Us),s&&(Us.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(Us),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Je("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yf),qr.child=t,this.dispatchEvent(qr),qr.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qp),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Us.multiply(t.parent.matrixWorld)),t.applyMatrix4(Us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yf),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),f=a(t.shapes),p=a(t.skeletons),m=a(t.animations),M=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),M.length>0&&(n.nodes=M)}return n.object=s,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ms('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ms('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ms('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ms('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph=t}};Oi.DEFAULT_UP=new Q(0,1,0);var ti=class extends Oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let R of t.hand.values()){let _=e.getJointPose(R,n),v=this._getHandJoint(h,R);_!==null&&(v.matrix.fromArray(_.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=_.radius),v.visible=_!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],p=u.position.distanceTo(f.position),m=.02,M=.005;h.inputState.pinching&&p>m+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=m-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Ih(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pn=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,In.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=In.workingColorSpace){return this.r=t,this.g=e,this.b=n,In.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=In.workingColorSpace){if(t=Op(t,1),e=An(e,0,1),n=An(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ih(a,r,t+1/3),this.g=Ih(a,r,t),this.b=Ih(a,r,t-1/3)}return In.colorSpaceToWorking(this,s),this}setStyle(t,e=ri){function n(r){r!==void 0&&parseFloat(r)<1&&nn("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:nn("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);nn("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ri){let n=Dd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):nn("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}copyLinearToSRGB(t){return this.r=oa(t.r),this.g=oa(t.g),this.b=oa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ri){return In.workingToColorSpace(Pi.copy(this),t),Math.round(An(Pi.r*255,0,255))*65536+Math.round(An(Pi.g*255,0,255))*256+Math.round(An(Pi.b*255,0,255))}getHexString(t=ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=In.workingColorSpace){In.workingToColorSpace(Pi.copy(this),e);let n=Pi.r,s=Pi.g,r=Pi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=In.workingColorSpace){return In.workingToColorSpace(Pi.copy(this),e),t.r=Pi.r,t.g=Pi.g,t.b=Pi.b,t}getStyle(t=ri){In.workingToColorSpace(Pi.copy(this),t);let e=Pi.r,n=Pi.g,s=Pi.b;return t!==ri?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(dr),ls.s===0&&(ls.h=dr.h),dr.s===0&&(dr.h=ls.h);let n=bh(ls.h,dr.h,e),s=bh(ls.s,dr.s,e),r=bh(ls.l,dr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pi=new pn;pn.NAMES=Dd;var so=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pn(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ma=class extends Oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ws,this.environmentIntensity=1,this.environmentRotation=new ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},cs=new Q,Fs=new Q,Lh=new Q,Os=new Q,Yr=new Q,Zr=new Q,Mf=new Q,Dh=new Q,Nh=new Q,Uh=new Q,Fh=new Gn,Oh=new Gn,Bh=new Gn,ga=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),cs.subVectors(t,e),s.cross(cs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){cs.subVectors(s,e),Fs.subVectors(n,e),Lh.subVectors(t,e);let a=cs.dot(cs),o=cs.dot(Fs),l=cs.dot(Lh),h=Fs.dot(Fs),u=Fs.dot(Lh),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(h*l-o*u)*p,M=(a*u-o*l)*p;return r.set(1-m-M,M,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Os)===null?!1:Os.x>=0&&Os.y>=0&&Os.x+Os.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Os.x),l.addScaledVector(a,Os.y),l.addScaledVector(o,Os.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Fh.setScalar(0),Oh.setScalar(0),Bh.setScalar(0),Fh.fromBufferAttribute(t,e),Oh.fromBufferAttribute(t,n),Bh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fh,r.x),a.addScaledVector(Oh,r.y),a.addScaledVector(Bh,r.z),a}static isFrontFacing(t,e,n,s){return cs.subVectors(n,e),Fs.subVectors(t,e),cs.cross(Fs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cs.subVectors(this.c,this.b),Fs.subVectors(this.a,this.b),cs.cross(Fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Yr.subVectors(s,n),Zr.subVectors(r,n),Dh.subVectors(t,n);let l=Yr.dot(Dh),h=Zr.dot(Dh);if(l<=0&&h<=0)return e.copy(n);Nh.subVectors(t,s);let u=Yr.dot(Nh),f=Zr.dot(Nh);if(u>=0&&f<=u)return e.copy(s);let p=l*f-u*h;if(p<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Yr,a);Uh.subVectors(t,r);let m=Yr.dot(Uh),M=Zr.dot(Uh);if(M>=0&&m<=M)return e.copy(r);let R=m*h-l*M;if(R<=0&&h>=0&&M<=0)return o=h/(h-M),e.copy(n).addScaledVector(Zr,o);let _=u*M-m*f;if(_<=0&&f-u>=0&&m-M>=0)return Mf.subVectors(r,s),o=(f-u)/(f-u+(m-M)),e.copy(s).addScaledVector(Mf,o);let v=1/(_+R+p);return a=R*v,o=p*v,e.copy(n).addScaledVector(Yr,a).addScaledVector(Zr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ns=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hs):hs.fromBufferAttribute(r,a),hs.applyMatrix4(t.matrixWorld),this.expandByPoint(hs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ol.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(t.matrixWorld),this.union(ol)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hs),hs.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ga),ll.subVectors(this.max,Ga),$r.subVectors(t.a,Ga),Jr.subVectors(t.b,Ga),Kr.subVectors(t.c,Ga),!zh(Zp,$r,Jr,Kr,ll)))return!1;Zs.subVectors(Jr,$r),$s.subVectors(Kr,Jr),pr.subVectors($r,Kr);let e=[0,-Zs.z,Zs.y,0,-$s.z,$s.y,0,-pr.z,pr.y,Zs.z,0,-Zs.x,$s.z,0,-$s.x,pr.z,0,-pr.x,-Zs.y,Zs.x,0,-$s.y,$s.x,0,-pr.y,pr.x,0];return zh(e,$r,Jr,Kr,ll)?(cl.crossVectors(Zs,$s),e=[cl.x,cl.y,cl.z],zh(e,$r,Jr,Kr,ll)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bs=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],hs=new Q,ol=new ns,$r=new Q,Jr=new Q,Kr=new Q,Zs=new Q,$s=new Q,pr=new Q,Ga=new Q,ll=new Q,cl=new Q,mr=new Q,Zp=[1,0,0,0,1,0,0,0,1];function zh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mr.fromArray(i,r);let o=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=t.dot(mr),h=e.dot(mr),u=n.dot(mr);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var ui=new Q,hl=new Vt,$p=0,es=class extends bs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=Ji,this.version=0,this._normalizationScale=t!==void 0?ah(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hl.fromBufferAttribute(this,e),hl.applyMatrix3(t),this.setXY(e,hl.x,hl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix3(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix4(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.applyNormalMatrix(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.transformDirection(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Id(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ld(t,this.array)}};var ro=class extends es{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ao=class extends es{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var yn=class extends es{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jp=new ns,Va=new Q,kh=new Q,Ts=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Va.subVectors(t,this.center);let e=Va.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Va,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Va.copy(t.center).add(kh)),this.expandByPoint(Va.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kp=0,ji=new bn,Gh=new Oi,Qr=new Q,Wi=new ns,Ha=new ns,vs=new Q,ul=new Q,fl=new Q,mi=class i extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Np(t)?ao:ro)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new on().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ji.makeRotationFromQuaternion(t),this.applyMatrix4(ji),this}rotateX(t){return ji.makeRotationX(t),this.applyMatrix4(ji),this}rotateY(t){return ji.makeRotationY(t),this.applyMatrix4(ji),this}rotateZ(t){return ji.makeRotationZ(t),this.applyMatrix4(ji),this}translate(t,e,n){return ji.makeTranslation(t,e,n),this.applyMatrix4(ji),this}scale(t,e,n){return ji.makeScale(t,e,n),this.applyMatrix4(ji),this}lookAt(t){return Gh.lookAt(t),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&nn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wi.setFromBufferAttribute(r),this.morphTargetsRelative?(ul.addVectors(this.boundingBox.min,Wi.min),fl.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(ul),this.boundingBox.expandByPoint(fl)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(Wi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(ul.addVectors(Wi.min,Ha.min),fl.addVectors(Wi.max,Ha.max),Wi.expandByPoint(ul),Wi.expandByPoint(fl)):(Wi.expandByPoint(Ha.min),Wi.expandByPoint(Ha.max))}Wi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vs.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vs));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)vs.fromBufferAttribute(o,h),l&&(Qr.fromBufferAttribute(t,h),vs.add(Qr)),s=Math.max(s,n.distanceToSquared(vs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new es(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let q=0;q<n.count;q++)o[q]=new Q,l[q]=new Q;let u=new Q,f=new Q,p=new Q,m=new Vt,M=new Vt,R=new Vt,_=new Q,v=new Q;function L(q,F,J){h[q]=h[F]=h[J]=1,u.fromBufferAttribute(n,q),f.fromBufferAttribute(n,F),p.fromBufferAttribute(n,J),m.fromBufferAttribute(r,q),M.fromBufferAttribute(r,F),R.fromBufferAttribute(r,J),f.sub(u),p.sub(u),M.sub(m),R.sub(m);let j=1/(M.x*R.y-R.x*M.y);isFinite(j)&&(_.copy(f).multiplyScalar(R.y).addScaledVector(p,-M.y).multiplyScalar(j),v.copy(p).multiplyScalar(M.x).addScaledVector(f,-R.x).multiplyScalar(j),o[q].add(_),o[F].add(_),o[J].add(_),l[q].add(v),l[F].add(v),l[J].add(v))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let q=0,F=N.length;q<F;++q){let J=N[q],j=J.start,Y=J.count;for(let st=j,ht=Math.min(t.count,j+Y);st<ht;st+=3)L(t.getX(st+0),t.getX(st+1),t.getX(st+2))}let P=new Q,U=new Q,b=new Q,y=new Q;function I(q){b.fromBufferAttribute(s,q),y.copy(b);let F=o[q];P.copy(F),P.sub(b.multiplyScalar(b.dot(F))).normalize(),P.lengthSq()===0&&(Math.abs(y.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(y,P).normalize()),U.crossVectors(y,F);let j=U.dot(l[q])<0?-1:1;a.setXYZW(q,P.x,P.y,P.z,j)}for(let q=0,F=n.count;q<F;++q)h[q]&&I(q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new es(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new Q,r=new Q,a=new Q,o=new Q,l=new Q,h=new Q,u=new Q,f=new Q;if(t)for(let p=0,m=t.count;p<m;p+=3){let M=t.getX(p+0),R=t.getX(p+1),_=t.getX(p+2);s.fromBufferAttribute(e,M),r.fromBufferAttribute(e,R),a.fromBufferAttribute(e,_),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,M),l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,_),o.add(u),l.add(u),h.add(u),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(R,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vs.fromBufferAttribute(t,e),vs.normalize(),t.setXYZ(e,vs.x,vs.y,vs.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,f=o.normalized,p=new h.constructor(l.length*u),m=0,M=0;for(let R=0,_=l.length;R<_;R++){o.isInterleavedBufferAttribute?m=l[R]*o.data.stride+o.offset:m=l[R]*u;for(let v=0;v<u;v++)p[M++]=h[m++]}return new es(p,u,f)}if(this.index===null)return nn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let p=h[u],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,p=h.length;f<p;f++){let m=h[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let p=0,m=f.length;p<m;p++)u.push(f[p].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=rr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ni=new Q,oo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ah(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ni.fromBufferAttribute(this,e),Ni.applyMatrix4(t),this.setXYZ(e,Ni.x,Ni.y,Ni.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ni.fromBufferAttribute(this,e),Ni.applyNormalMatrix(t),this.setXYZ(e,Ni.x,Ni.y,Ni.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ni.fromBufferAttribute(this,e),Ni.transformDirection(t),this.setXYZ(e,Ni.x,Ni.y,Ni.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new es(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Id(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ld(t,this.data.array)}},Vh=new Q,Qp=new Q,jp=new on,Xi=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vh.subVectors(n,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jp.getNormalMatrix(t),s=this.coplanarPoint(Vh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},t0=0,As=class extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=wa,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=du,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pn(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ol,this.stencilZFail=Ol,this.stencilZPass=Ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){nn(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){nn(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pn().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xa=class extends As{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pn(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jr,Wa=new Q,ta=new Q,ea=new Q,na=new Vt,Xa=new Vt,Nd=new bn,dl=new Q,qa=new Q,pl=new Q,bf=new Vt,Hh=new Vt,wf=new Vt,lo=class extends Oi{constructor(t=new xa){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new mi;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kl(e,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new oo(n,3,0,!1)),jr.setAttribute("uv",new oo(n,2,3,!1))}this.geometry=jr,this.material=t,this.center=new Vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),Nd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ea.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-ea.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ml(dl.set(-.5,-.5,0),ea,a,ta,s,r),ml(qa.set(.5,-.5,0),ea,a,ta,s,r),ml(pl.set(.5,.5,0),ea,a,ta,s,r),bf.set(0,0),Hh.set(1,0),wf.set(1,1);let o=t.ray.intersectTriangle(dl,qa,pl,!1,Wa);if(o===null&&(ml(qa.set(-.5,.5,0),ea,a,ta,s,r),Hh.set(0,1),o=t.ray.intersectTriangle(dl,pl,qa,!1,Wa),o===null))return;let l=t.ray.origin.distanceTo(Wa);l<t.near||l>t.far||e.push({distance:l,point:Wa.clone(),uv:ga.getInterpolation(Wa,dl,qa,pl,bf,Hh,wf,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ml(i,t,e,n,s,r){na.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Xa.x=r*na.x-s*na.y,Xa.y=s*na.x+r*na.y):Xa.copy(na),i.copy(t),i.x+=Xa.x,i.y+=Xa.y,i.applyMatrix4(Nd)}var zs=new Q,Wh=new Q,gl=new Q,xl=new Q,co=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zs.copy(this.origin).addScaledVector(this.direction,e),zs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wh.copy(t).add(e).multiplyScalar(.5),gl.copy(e).sub(t).normalize(),xl.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(gl),o=xl.dot(this.direction),l=-xl.dot(gl),h=xl.lengthSq(),u=Math.abs(1-a*a),f,p,m,M;if(u>0)if(f=a*l-o,p=a*o-l,M=r*u,f>=0)if(p>=-M)if(p<=M){let R=1/u;f*=R,p*=R,m=f*(f+a*p+2*o)+p*(a*f+p+2*l)+h}else p=r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+h;else p=-r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+h;else p<=-M?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+h):p<=M?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+h):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+h);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wh).addScaledVector(gl,p),m}intersectSphere(t,e){if(t.radius<0)return null;zs.subVectors(t.center,this.origin);let n=zs.dot(this.direction),s=zs.dot(zs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),u>=0?(r=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,f=t.x-a.x,p=t.y-a.y,m=t.z-a.z,M=e.x-a.x,R=e.y-a.y,_=e.z-a.z,v=n.x-a.x,L=n.y-a.y,N=n.z-a.z,P=Math.abs(l),U=Math.abs(h),b=Math.abs(u),y,I,q,F,J,j,Y,st,ht,St,ot,Lt;if(P>=U&&P>=b?(q=l,j=f,ht=M,Lt=v,l>=0?(y=h,I=u,F=p,J=m,Y=R,st=_,St=L,ot=N):(y=u,I=h,F=m,J=p,Y=_,st=R,St=N,ot=L)):U>=b?(q=h,j=p,ht=R,Lt=L,h>=0?(y=u,I=l,F=m,J=f,Y=_,st=M,St=N,ot=v):(y=l,I=u,F=f,J=m,Y=M,st=_,St=v,ot=N)):(q=u,j=m,ht=_,Lt=N,u>=0?(y=l,I=h,F=f,J=p,Y=M,st=R,St=v,ot=L):(y=h,I=l,F=p,J=f,Y=R,st=M,St=L,ot=v)),q===0)return null;let dt=y/q,ct=I/q,Kt=1/q,ce=F-dt*j,qe=J-ct*j,xt=Y-dt*ht,Yt=st-ct*ht,xe=St-dt*Lt,be=ot-ct*Lt,ne=xe*Yt-be*xt,Ve=ce*be-qe*xe,zn=xt*qe-Yt*ce;if(s){if(ne<0||Ve<0||zn<0)return null}else if((ne<0||Ve<0||zn<0)&&(ne>0||Ve>0||zn>0))return null;let Re=ne+Ve+zn;if(Re===0)return null;let hn=Kt*(ne*j+Ve*ht+zn*Lt);return(Re>0?hn<0:hn>0)?null:this.at(hn/Re,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ai=class extends As{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tf=new bn,gr=new co,_l=new Ts,Af=new Q,vl=new Q,yl=new Q,Ml=new Q,Ef=new Q,Rf=new Q,Cf=new Q,Sl=new Vt,bl=new Vt,wl=new Vt,Xh=new Gn,Tl=new Gn,Pf=new Q,Al=new Q,qn=class extends Oi{constructor(t=new mi,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Tl.setScalar(0);for(let h=0,u=a.length;h<u;h++){let f=l[h];f!==0&&(Xh.fromBufferAttribute(a[h],e),o?Tl.addScaledVector(Xh,f):Tl.addScaledVector(Xh.sub(n),f))}n.add(Tl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(r),gr.copy(t.ray).recast(t.near),!(_l.containsPoint(gr.origin)===!1&&(gr.intersectSphere(_l,Af)===null||gr.origin.distanceToSquared(Af)>(t.far-t.near)**2))&&(Tf.copy(r).invert(),gr.copy(t.ray).applyMatrix4(Tf),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let M=0,R=p.length;M<R;M++){let _=p[M],v=a[_.materialIndex],L=Math.max(_.start,m.start),N=Math.min(o.count,Math.min(_.start+_.count,m.start+m.count));for(let P=L,U=N;P<U;P+=3){let b=o.getX(P),y=o.getX(P+1),I=o.getX(P+2);s=El(this,v,t,n,h,u,f,b,y,I),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let M=Math.max(0,m.start),R=Math.min(o.count,m.start+m.count);for(let _=M,v=R;_<v;_+=3){let L=o.getX(_),N=o.getX(_+1),P=o.getX(_+2);s=El(this,a,t,n,h,u,f,L,N,P),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let M=0,R=p.length;M<R;M++){let _=p[M],v=a[_.materialIndex],L=Math.max(_.start,m.start),N=Math.min(l.count,Math.min(_.start+_.count,m.start+m.count));for(let P=L,U=N;P<U;P+=3){let b=P,y=P+1,I=P+2;s=El(this,v,t,n,h,u,f,b,y,I),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let M=Math.max(0,m.start),R=Math.min(l.count,m.start+m.count);for(let _=M,v=R;_<v;_+=3){let L=_,N=_+1,P=_+2;s=El(this,a,t,n,h,u,f,L,N,P),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function e0(i,t,e,n,s,r,a,o){let l;if(t.side===Ri?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===nr,o),l===null)return null;Al.copy(o),Al.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Al);return h<e.near||h>e.far?null:{distance:h,point:Al.clone(),object:i}}function El(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,vl),i.getVertexAttribute("position",l,yl),i.getVertexAttribute("position",h,Ml);let u=e0(i,t,e,n,vl,yl,Ml,Pf);if(u){let f=new Q;ga.getBarycoord(Pf,vl,yl,Ml,f),s&&(i.getVertexAttribute("uv",o,Sl),i.getVertexAttribute("uv",l,bl),i.getVertexAttribute("uv",h,wl),u.uv=new Vt().addScaledVector(Sl,f.x).addScaledVector(bl,f.y).addScaledVector(wl,f.z)),r&&(i.getVertexAttribute("uv1",o,Sl),i.getVertexAttribute("uv1",l,bl),i.getVertexAttribute("uv1",h,wl),u.uv1=new Vt().addScaledVector(Sl,f.x).addScaledVector(bl,f.y).addScaledVector(wl,f.z)),a&&(i.getVertexAttribute("normal",o,Ef),i.getVertexAttribute("normal",l,Rf),i.getVertexAttribute("normal",h,Cf),u.normal=new Q().addScaledVector(Ef,f.x).addScaledVector(Rf,f.y).addScaledVector(Cf,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c:h,normal:new Q,materialIndex:0};ga.getNormal(vl,yl,Ml,p.normal),u.face=p,u.barycoord=f}return u}var _r=class extends Fi{constructor(t=null,e=1,n=1,s,r,a,o,l,h=si,u=si,f,p){super(null,a,o,l,h,u,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ho=class extends es{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ia=new bn,If=new bn,Rl=[],Lf=new ns,n0=new bn,Ya=new qn,Za=new Ts,Yi=class extends qn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ho(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,n0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ns),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ia),Lf.copy(t.boundingBox).applyMatrix4(ia),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ia),Za.copy(t.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(Za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(n),t.ray.intersectsSphere(Za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ia),If.multiplyMatrices(n,ia),Ya.matrixWorld=If,Ya.raycast(t,Rl);for(let a=0,o=Rl.length;a<o;a++){let l=Rl[a];l.instanceId=r,l.object=this,e.push(l)}Rl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _r(new Float32Array(s*this.count),s,this.count,Tc,Ji));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xr=new Ts,i0=new Vt(.5,.5),Cl=new Q,Ks=class{constructor(t=new Xi,e=new Xi,n=new Xi,s=new Xi,r=new Xi,a=new Xi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ts,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],f=r[5],p=r[6],m=r[7],M=r[8],R=r[9],_=r[10],v=r[11],L=r[12],N=r[13],P=r[14],U=r[15];if(s[0].setComponents(h-a,m-u,v-M,U-L).normalize(),s[1].setComponents(h+a,m+u,v+M,U+L).normalize(),s[2].setComponents(h+o,m+f,v+R,U+N).normalize(),s[3].setComponents(h-o,m-f,v-R,U-N).normalize(),n)s[4].setComponents(l,p,_,P).normalize(),s[5].setComponents(h-l,m-p,v-_,U-P).normalize();else if(s[4].setComponents(h-l,m-p,v-_,U-P).normalize(),e===ts)s[5].setComponents(h+l,m+p,v+_,U+P).normalize();else if(e===ha)s[5].setComponents(l,p,_,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(t){xr.center.set(0,0,0);let e=i0.distanceTo(t.center);return xr.radius=.7071067811865476+e,xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Cl.x=s.normal.x>0?t.max.x:t.min.x,Cl.y=s.normal.y>0?t.max.y:t.min.y,Cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Df=new bn,Ql=class i{constructor(){this.coordinateSystem=ts,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ks),n[s].setFromProjectionMatrix(Df,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ks),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var uo=class extends Fi{constructor(t=[],e=Vs,n,s,r,a,o,l,h,u){super(t,e,n,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},is=class extends Fi{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gs=class extends Fi{constructor(t,e,n=ds,s,r,a,o=si,l=si,h,u=Ss,f=1){if(u!==Ss&&u!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fo=class extends Gs{constructor(t,e=ds,n=Vs,s,r,a=si,o=si,l,h=Ss){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},po=class extends Fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Es=class i extends mi{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],f=[],p=0,m=0;M("z","y","x",-1,-1,n,e,t,a,r,0),M("z","y","x",1,-1,n,e,-t,a,r,1),M("x","z","y",1,1,t,n,e,s,a,2),M("x","z","y",1,-1,t,n,-e,s,a,3),M("x","y","z",1,-1,t,e,n,s,r,4),M("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yn(h,3)),this.setAttribute("normal",new yn(u,3)),this.setAttribute("uv",new yn(f,2));function M(R,_,v,L,N,P,U,b,y,I,q){let F=P/y,J=U/I,j=P/2,Y=U/2,st=b/2,ht=y+1,St=I+1,ot=0,Lt=0,dt=new Q;for(let ct=0;ct<St;ct++){let Kt=ct*J-Y;for(let ce=0;ce<ht;ce++){let qe=ce*F-j;dt[R]=qe*L,dt[_]=Kt*N,dt[v]=st,h.push(dt.x,dt.y,dt.z),dt[R]=0,dt[_]=0,dt[v]=b>0?1:-1,u.push(dt.x,dt.y,dt.z),f.push(ce/y),f.push(1-ct/I),ot+=1}}for(let ct=0;ct<I;ct++)for(let Kt=0;Kt<y;Kt++){let ce=p+Kt+ht*ct,qe=p+Kt+ht*(ct+1),xt=p+(Kt+1)+ht*(ct+1),Yt=p+(Kt+1)+ht*ct;l.push(ce,qe,Yt),l.push(qe,xt,Yt),Lt+=6}o.addGroup(m,Lt,q),m+=Lt,p+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vr=class i extends mi{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],h=[],u=e/2,f=Math.PI/2*t,p=e,m=2*f+p,M=n*2+r,R=s+1,_=new Q,v=new Q;for(let L=0;L<=M;L++){let N=0,P=0,U=0,b=0;if(L<=n){let q=L/n,F=q*Math.PI/2;P=-u-t*Math.cos(F),U=t*Math.sin(F),b=-t*Math.cos(F),N=q*f}else if(L<=n+r){let q=(L-n)/r;P=-u+q*e,U=t,b=0,N=f+q*p}else{let q=(L-n-r)/n,F=q*Math.PI/2;P=u+t*Math.sin(F),U=t*Math.cos(F),b=t*Math.sin(F),N=f+p+q*f}let y=Math.max(0,Math.min(1,N/m)),I=0;L===0?I=-.5/s:L===M&&(I=.5/s);for(let q=0;q<=s;q++){let F=q/s,J=F*Math.PI*2,j=Math.sin(J),Y=Math.cos(J);v.x=-U*Y,v.y=P,v.z=U*j,o.push(v.x,v.y,v.z),_.set(-U*Y,b,U*j),_.normalize(),l.push(_.x,_.y,_.z),h.push(F+I,y)}if(L>0){let q=(L-1)*R;for(let F=0;F<s;F++){let J=q+F,j=q+F+1,Y=L*R+F,st=L*R+F+1;a.push(J,j,Y),a.push(j,st,Y)}}}this.setIndex(a),this.setAttribute("position",new yn(o,3)),this.setAttribute("normal",new yn(l,3)),this.setAttribute("uv",new yn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Qs=class i extends mi{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new Q,u=new Vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let m=n+f/e*s;h.x=t*Math.cos(m),h.y=t*Math.sin(m),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[p]/t+1)/2,u.y=(a[p+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new yn(a,3)),this.setAttribute("normal",new yn(o,3)),this.setAttribute("uv",new yn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yr=class i extends mi{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],p=[],m=[],M=0,R=[],_=n/2,v=0;L(),a===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(u),this.setAttribute("position",new yn(f,3)),this.setAttribute("normal",new yn(p,3)),this.setAttribute("uv",new yn(m,2));function L(){let P=new Q,U=new Q,b=0,y=(e-t)/n;for(let I=0;I<=r;I++){let q=[],F=I/r,J=F*(e-t)+t;for(let j=0;j<=s;j++){let Y=j/s,st=Y*l+o,ht=Math.sin(st),St=Math.cos(st);U.x=J*ht,U.y=-F*n+_,U.z=J*St,f.push(U.x,U.y,U.z),P.set(ht,y,St).normalize(),p.push(P.x,P.y,P.z),m.push(Y,1-F),q.push(M++)}R.push(q)}for(let I=0;I<s;I++)for(let q=0;q<r;q++){let F=R[q][I],J=R[q+1][I],j=R[q+1][I+1],Y=R[q][I+1];(t>0||q!==0)&&(u.push(F,J,Y),b+=3),(e>0||q!==r-1)&&(u.push(J,j,Y),b+=3)}h.addGroup(v,b,0),v+=b}function N(P){let U=M,b=new Vt,y=new Q,I=0,q=P===!0?t:e,F=P===!0?1:-1;for(let j=1;j<=s;j++)f.push(0,_*F,0),p.push(0,F,0),m.push(.5,.5),M++;let J=M;for(let j=0;j<=s;j++){let st=j/s*l+o,ht=Math.cos(st),St=Math.sin(st);y.x=q*St,y.y=_*F,y.z=q*ht,f.push(y.x,y.y,y.z),p.push(0,F,0),b.x=ht*.5+.5,b.y=St*.5*F+.5,m.push(b.x,b.y),M++}for(let j=0;j<s;j++){let Y=U+j,st=J+j;P===!0?u.push(st,st+1,Y):u.push(st+1,st,Y),I+=3}h.addGroup(v,I,P===!0?1:2),v+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mr=class i extends yr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nn("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],p=n[s+1]-u,m=(a-u)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Vt:new Q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Q,s=[],r=[],a=[],o=new Q,l=new bn;for(let m=0;m<=t;m++){let M=m/t;s[m]=this.getTangentAt(M,new Q)}r[0]=new Q,a[0]=new Q;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),p<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let M=Math.acos(An(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,M))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(An(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let M=1;M<=t;M++)r[M].applyMatrix4(l.makeRotationAxis(s[M],m*M)),a[M].crossVectors(s[M],r[M])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_a=class extends Zi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=h-this.aY;l=p*u-m*f+this.aX,h=p*f+m*u+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jl=class extends _a{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Du(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,f){let p=(a-r)/h-(o-r)/(h+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+f)+(l-o)/f;p*=u,m*=u,s(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Nf=new Q,Uf=new Q,qh=new Du,Yh=new Du,Zh=new Du,tc=class extends Zi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Q){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(Uf.subVectors(s[0],s[1]).add(s[0]),h=Uf);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Nf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Nf),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,M=Math.pow(h.distanceToSquared(f),m),R=Math.pow(f.distanceToSquared(p),m),_=Math.pow(p.distanceToSquared(u),m);R<1e-4&&(R=1),M<1e-4&&(M=R),_<1e-4&&(_=R),qh.initNonuniformCatmullRom(h.x,f.x,p.x,u.x,M,R,_),Yh.initNonuniformCatmullRom(h.y,f.y,p.y,u.y,M,R,_),Zh.initNonuniformCatmullRom(h.z,f.z,p.z,u.z,M,R,_)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(h.x,f.x,p.x,u.x,this.tension),Yh.initCatmullRom(h.y,f.y,p.y,u.y,this.tension),Zh.initCatmullRom(h.z,f.z,p.z,u.z,this.tension));return n.set(qh.calc(l),Yh.calc(l),Zh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ff(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function s0(i,t){let e=1-i;return e*e*t}function r0(i,t){return 2*(1-i)*i*t}function a0(i,t){return i*i*t}function Ja(i,t,e,n){return s0(i,t)+r0(i,e)+a0(i,n)}function o0(i,t){let e=1-i;return e*e*e*t}function l0(i,t){let e=1-i;return 3*e*e*i*t}function c0(i,t){return 3*(1-i)*i*i*t}function h0(i,t){return i*i*i*t}function Ka(i,t,e,n,s){return o0(i,t)+l0(i,e)+c0(i,n)+h0(i,s)}var mo=class extends Zi{constructor(t=new Vt,e=new Vt,n=new Vt,s=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ka(t,s.x,r.x,a.x,o.x),Ka(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends Zi{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ka(t,s.x,r.x,a.x,o.x),Ka(t,s.y,r.y,a.y,o.y),Ka(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends Zi{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends Zi{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends Zi{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ja(t,s.x,r.x,a.x),Ja(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends Zi{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ja(t,s.x,r.x,a.x),Ja(t,s.y,r.y,a.y),Ja(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ff(o,l.x,h.x,u.x,f.x),Ff(o,l.y,h.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Vt().fromArray(s))}return this}},tu=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:tc,CubicBezierCurve:mo,CubicBezierCurve3:ec,EllipseCurve:_a,LineCurve:go,LineCurve3:nc,QuadraticBezierCurve:xo,QuadraticBezierCurve3:ic,SplineCurve:_o}),sc=class extends Zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let u=l[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new tu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},vo=class extends sc{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new go(this.currentPoint.clone(),new Vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new xo(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new mo(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s),new Vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new _a(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},va=class extends vo{constructor(t){super(t),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vo().fromJSON(s))}return this}};function u0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ud(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=g0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,f=l;for(let p=e;p<s;p+=e){let m=i[p],M=i[p+1];m<o&&(o=m),M<l&&(l=M),m>u&&(u=m),M>f&&(f=M)}h=Math.max(u-o,f-l),h=h!==0?32767/h:0}return yo(r,a,e,o,l,h,0),a}function Ud(i,t,e,n,s){let r;if(s===E0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Of(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Of(a/n|0,i[a],i[a+1],r);return r&&ya(r,r.next)&&(So(r),r=r.next),r}function Sr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ya(e,e.next)||ii(e.prev,e,e.next)===0)){if(So(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function yo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&M0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?d0(i,n,s,r):f0(i)){t.push(l.i,i.i,h.i),So(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=p0(Sr(i),t),yo(i,t,e,n,s,r,2)):a===2&&m0(i,t,e,n,s,r):yo(Sr(i),t,e,n,s,r,1);break}}}function f0(i){let t=i.prev,e=i,n=i.next;if(ii(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,u=Math.min(s,r,a),f=Math.min(o,l,h),p=Math.max(s,r,a),m=Math.max(o,l,h),M=n.next;for(;M!==t;){if(M.x>=u&&M.x<=p&&M.y>=f&&M.y<=m&&$a(s,o,r,l,a,h,M.x,M.y)&&ii(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function d0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ii(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,u=s.y,f=r.y,p=a.y,m=Math.min(o,l,h),M=Math.min(u,f,p),R=Math.max(o,l,h),_=Math.max(u,f,p),v=eu(m,M,t,e,n),L=eu(R,_,t,e,n),N=i.prevZ,P=i.nextZ;for(;N&&N.z>=v&&P&&P.z<=L;){if(N.x>=m&&N.x<=R&&N.y>=M&&N.y<=_&&N!==s&&N!==a&&$a(o,u,l,f,h,p,N.x,N.y)&&ii(N.prev,N,N.next)>=0||(N=N.prevZ,P.x>=m&&P.x<=R&&P.y>=M&&P.y<=_&&P!==s&&P!==a&&$a(o,u,l,f,h,p,P.x,P.y)&&ii(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;N&&N.z>=v;){if(N.x>=m&&N.x<=R&&N.y>=M&&N.y<=_&&N!==s&&N!==a&&$a(o,u,l,f,h,p,N.x,N.y)&&ii(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;P&&P.z<=L;){if(P.x>=m&&P.x<=R&&P.y>=M&&P.y<=_&&P!==s&&P!==a&&$a(o,u,l,f,h,p,P.x,P.y)&&ii(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function p0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ya(n,s)&&Od(n,e,e.next,s)&&Mo(n,s)&&Mo(s,n)&&(t.push(n.i,e.i,s.i),So(e),So(e.next),e=i=s),e=e.next}while(e!==i);return Sr(e)}function m0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&w0(a,o)){let l=Bd(a,o);a=Sr(a,a.next),l=Sr(l,l.next),yo(a,t,e,n,s,r,0),yo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function g0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=Ud(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(b0(h))}s.sort(x0);for(let r=0;r<s.length;r++)e=_0(s[r],e);return e}function x0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function _0(i,t){let e=v0(i,t);if(!e)return t;let n=Bd(e,i);return Sr(n,n.next),Sr(e,e.next)}function v0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ya(i,e))return e;do{if(ya(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Fd(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Mo(e,i)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&y0(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function y0(i,t){return ii(i.prev,i,t.prev)<0&&ii(t.next,i,i.next)<0}function M0(i,t,e,n){let s=i;do s.z===0&&(s.z=eu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,S0(s)}function S0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function eu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function b0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function $a(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Fd(i,t,e,n,s,r,a,o)}function w0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!T0(i,t)&&(Mo(i,t)&&Mo(t,i)&&A0(i,t)&&(ii(i.prev,i,t.prev)||ii(i,t.prev,t))||ya(i,t)&&ii(i.prev,i,i.next)>0&&ii(t.prev,t,t.next)>0)}function ii(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ya(i,t){return i.x===t.x&&i.y===t.y}function Od(i,t,e,n){let s=Il(ii(i,t,e)),r=Il(ii(i,t,n)),a=Il(ii(e,n,i)),o=Il(ii(e,n,t));return!!(s!==r&&a!==o||s===0&&Pl(i,e,t)||r===0&&Pl(i,n,t)||a===0&&Pl(e,i,n)||o===0&&Pl(e,t,n))}function Pl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Il(i){return i>0?1:i<0?-1:0}function T0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Od(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Mo(i,t){return ii(i.prev,i,i.next)<0?ii(i,t,i.next)>=0&&ii(i,i.prev,t)>=0:ii(i,t,i.prev)<0||ii(i,i.next,t)<0}function A0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bd(i,t){let e=nu(i.i,i.x,i.y),n=nu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Of(i,t,e,n){let s=nu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function So(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function E0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var iu=class{static triangulate(t,e,n=2){return u0(t,e,n)}},us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bf(t),zf(n,t);let a=t.length;e.forEach(Bf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,zf(n,e[l]);let o=iu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var bo=class i extends mi{constructor(t=new va([new Vt(.5,.5),new Vt(-.5,.5),new Vt(-.5,-.5),new Vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];a(h)}this.setAttribute("position",new yn(s,3)),this.setAttribute("uv",new yn(r,2)),this.computeVertexNormals();function a(o){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,M=e.bevelSize!==void 0?e.bevelSize:m-.1,R=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,L=e.UVGenerator!==void 0?e.UVGenerator:R0,N,P=!1,U,b,y,I;if(v){N=v.getSpacedPoints(u),P=!0,p=!1;let Et=v.isCatmullRomCurve3?v.closed:!1;U=v.computeFrenetFrames(u,Et),b=new Q,y=new Q,I=new Q}p||(_=0,m=0,M=0,R=0);let q=o.extractPoints(h),F=q.shape,J=q.holes;!us.isClockWise(F)&&(F=F.reverse());for(let Et=0,$t=J.length;Et<$t;Et++){let Ht=J[Et];us.isClockWise(Ht)&&(J[Et]=Ht.reverse())}function Y(Et){let Ht=10000000000000001e-36,ye=Et[0];for(let te=1;te<=Et.length;te++){let Ye=te%Et.length,Be=Et[Ye],_n=Be.x-ye.x,Sn=Be.y-ye.y,En=_n*_n+Sn*Sn,X=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(ye.x),Math.abs(ye.y)),ei=Ht*X*X;if(En<=ei){Et.splice(Ye,1),te--;continue}ye=Be}}Y(F),J.forEach(Y);let st=J.length,ht=F;for(let Et=0;Et<st;Et++){let $t=J[Et];F=F.concat($t)}function St(Et,$t,Ht){return $t||Je("ExtrudeGeometry: vec does not exist"),Et.clone().addScaledVector($t,Ht)}let ot=F.length;function Lt(Et,$t,Ht){let ye,te,Ye,Be=Et.x-$t.x,_n=Et.y-$t.y,Sn=Ht.x-Et.x,En=Ht.y-Et.y,X=Be*Be+_n*_n,ei=Be*En-_n*Sn;if(Math.abs(ei)>Number.EPSILON){let mn=Math.sqrt(X),Qe=Math.sqrt(Sn*Sn+En*En),Gt=$t.x-_n/mn,Hn=$t.y+Be/mn,Le=Ht.x-En/Qe,pe=Ht.y+Sn/Qe,D=((Le-Gt)*En-(pe-Hn)*Sn)/(Be*En-_n*Sn);ye=Gt+Be*D-Et.x,te=Hn+_n*D-Et.y;let w=ye*ye+te*te;if(w<=2)return new Vt(ye,te);Ye=Math.sqrt(w/2)}else{let mn=!1;Be>Number.EPSILON?Sn>Number.EPSILON&&(mn=!0):Be<-Number.EPSILON?Sn<-Number.EPSILON&&(mn=!0):Math.sign(_n)===Math.sign(En)&&(mn=!0),mn?(ye=-_n,te=Be,Ye=Math.sqrt(X)):(ye=Be,te=_n,Ye=Math.sqrt(X/2))}return new Vt(ye/Ye,te/Ye)}let dt=[];for(let Et=0,$t=ht.length,Ht=$t-1,ye=Et+1;Et<$t;Et++,Ht++,ye++)Ht===$t&&(Ht=0),ye===$t&&(ye=0),dt[Et]=Lt(ht[Et],ht[Ht],ht[ye]);let ct=[],Kt,ce=dt.concat();for(let Et=0,$t=st;Et<$t;Et++){let Ht=J[Et];Kt=[];for(let ye=0,te=Ht.length,Ye=te-1,Be=ye+1;ye<te;ye++,Ye++,Be++)Ye===te&&(Ye=0),Be===te&&(Be=0),Kt[ye]=Lt(Ht[ye],Ht[Ye],Ht[Be]);ct.push(Kt),ce=ce.concat(Kt)}let qe;if(_===0)qe=us.triangulateShape(ht,J);else{let Et=[],$t=[];for(let Ht=0;Ht<_;Ht++){let ye=Ht/_,te=m*Math.cos(ye*Math.PI/2),Ye=M*Math.sin(ye*Math.PI/2)+R;for(let Be=0,_n=ht.length;Be<_n;Be++){let Sn=St(ht[Be],dt[Be],Ye);Ve(Sn.x,Sn.y,-te),ye===0&&Et.push(Sn)}for(let Be=0,_n=st;Be<_n;Be++){let Sn=J[Be];Kt=ct[Be];let En=[];for(let X=0,ei=Sn.length;X<ei;X++){let mn=St(Sn[X],Kt[X],Ye);Ve(mn.x,mn.y,-te),ye===0&&En.push(mn)}ye===0&&$t.push(En)}}qe=us.triangulateShape(Et,$t)}let xt=qe.length,Yt=M+R;for(let Et=0;Et<ot;Et++){let $t=p?St(F[Et],ce[Et],Yt):F[Et];P?(y.copy(U.normals[0]).multiplyScalar($t.x),b.copy(U.binormals[0]).multiplyScalar($t.y),I.copy(N[0]).add(y).add(b),Ve(I.x,I.y,I.z)):Ve($t.x,$t.y,0)}for(let Et=1;Et<=u;Et++)for(let $t=0;$t<ot;$t++){let Ht=p?St(F[$t],ce[$t],Yt):F[$t];P?(y.copy(U.normals[Et]).multiplyScalar(Ht.x),b.copy(U.binormals[Et]).multiplyScalar(Ht.y),I.copy(N[Et]).add(y).add(b),Ve(I.x,I.y,I.z)):Ve(Ht.x,Ht.y,f/u*Et)}for(let Et=_-1;Et>=0;Et--){let $t=Et/_,Ht=m*Math.cos($t*Math.PI/2),ye=M*Math.sin($t*Math.PI/2)+R;for(let te=0,Ye=ht.length;te<Ye;te++){let Be=St(ht[te],dt[te],ye);Ve(Be.x,Be.y,f+Ht)}for(let te=0,Ye=J.length;te<Ye;te++){let Be=J[te];Kt=ct[te];for(let _n=0,Sn=Be.length;_n<Sn;_n++){let En=St(Be[_n],Kt[_n],ye);P?Ve(En.x,En.y+N[u-1].y,N[u-1].x+Ht):Ve(En.x,En.y,f+Ht)}}}xe(),be();function xe(){let Et=s.length/3;if(p){let $t=0,Ht=ot*$t;for(let ye=0;ye<xt;ye++){let te=qe[ye];zn(te[2]+Ht,te[1]+Ht,te[0]+Ht)}$t=u+_*2,Ht=ot*$t;for(let ye=0;ye<xt;ye++){let te=qe[ye];zn(te[0]+Ht,te[1]+Ht,te[2]+Ht)}}else{for(let $t=0;$t<xt;$t++){let Ht=qe[$t];zn(Ht[2],Ht[1],Ht[0])}for(let $t=0;$t<xt;$t++){let Ht=qe[$t];zn(Ht[0]+ot*u,Ht[1]+ot*u,Ht[2]+ot*u)}}n.addGroup(Et,s.length/3-Et,0)}function be(){let Et=s.length/3,$t=0;ne(ht,$t),$t+=ht.length;for(let Ht=0,ye=J.length;Ht<ye;Ht++){let te=J[Ht];ne(te,$t),$t+=te.length}n.addGroup(Et,s.length/3-Et,1)}function ne(Et,$t){let Ht=Et.length;for(;--Ht>=0;){let ye=Ht,te=Ht-1;te<0&&(te=Et.length-1);for(let Ye=0,Be=u+_*2;Ye<Be;Ye++){let _n=ot*Ye,Sn=ot*(Ye+1),En=$t+ye+_n,X=$t+te+_n,ei=$t+te+Sn,mn=$t+ye+Sn;Re(En,X,ei,mn)}}}function Ve(Et,$t,Ht){l.push(Et),l.push($t),l.push(Ht)}function zn(Et,$t,Ht){hn(Et),hn($t),hn(Ht);let ye=s.length/3,te=L.generateTopUV(n,s,ye-3,ye-2,ye-1);xn(te[0]),xn(te[1]),xn(te[2])}function Re(Et,$t,Ht,ye){hn(Et),hn($t),hn(ye),hn($t),hn(Ht),hn(ye);let te=s.length/3,Ye=L.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);xn(Ye[0]),xn(Ye[1]),xn(Ye[3]),xn(Ye[1]),xn(Ye[2]),xn(Ye[3])}function hn(Et){s.push(l[Et*3+0]),s.push(l[Et*3+1]),s.push(l[Et*3+2])}function xn(Et){r.push(Et.x),r.push(Et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return C0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tu[s.type]().fromJSON(s)),new i(n,t.options)}},R0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new Vt(r,a),new Vt(o,l),new Vt(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],u=t[n*3+1],f=t[n*3+2],p=t[s*3],m=t[s*3+1],M=t[s*3+2],R=t[r*3],_=t[r*3+1],v=t[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new Vt(a,1-l),new Vt(h,1-f),new Vt(p,1-M),new Vt(R,1-v)]:[new Vt(o,1-l),new Vt(u,1-f),new Vt(m,1-M),new Vt(_,1-v)]}};function C0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var br=class i extends mi{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,u=l+1,f=t/o,p=e/l,m=[],M=[],R=[],_=[];for(let v=0;v<u;v++){let L=v*p-a;for(let N=0;N<h;N++){let P=N*f-r;M.push(P,-L,0),R.push(0,0,1),_.push(N/o),_.push(1-v/l)}}for(let v=0;v<l;v++)for(let L=0;L<o;L++){let N=L+h*v,P=L+h*(v+1),U=L+1+h*(v+1),b=L+1+h*v;m.push(N,P,b),m.push(P,U,b)}this.setIndex(m),this.setAttribute("position",new yn(M,3)),this.setAttribute("normal",new yn(R,3)),this.setAttribute("uv",new yn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wo=class i extends mi{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],u=[],f=t,p=(e-t)/s,m=new Q,M=new Vt;for(let R=0;R<=s;R++){for(let _=0;_<=n;_++){let v=r+_/n*a;m.x=f*Math.cos(v),m.y=f*Math.sin(v),l.push(m.x,m.y,m.z),h.push(0,0,1),M.x=(m.x/e+1)/2,M.y=(m.y/e+1)/2,u.push(M.x,M.y)}f+=p}for(let R=0;R<s;R++){let _=R*(n+1);for(let v=0;v<n;v++){let L=v+_,N=L,P=L+n+1,U=L+n+2,b=L+1;o.push(N,P,b),o.push(P,U,b)}}this.setIndex(o),this.setAttribute("position",new yn(l,3)),this.setAttribute("normal",new yn(h,3)),this.setAttribute("uv",new yn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var fs=class i extends mi{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,u=[],f=new Q,p=new Q,m=[],M=[],R=[],_=[];for(let v=0;v<=n;v++){let L=[],N=v/n,P=a+N*o,U=t*Math.cos(P),b=Math.sqrt(t*t-U*U),y=0;v===0&&a===0?y=.5/e:v===n&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let q=I/e,F=s+q*r;f.x=-b*Math.cos(F),f.y=U,f.z=b*Math.sin(F),M.push(f.x,f.y,f.z),p.copy(f).normalize(),R.push(p.x,p.y,p.z),_.push(q+y,1-N),L.push(h++)}u.push(L)}for(let v=0;v<n;v++)for(let L=0;L<e;L++){let N=u[v][L+1],P=u[v][L],U=u[v+1][L],b=u[v+1][L+1];(v!==0||a>0)&&m.push(N,P,b),(v!==n-1||l<Math.PI)&&m.push(P,U,b)}this.setIndex(m),this.setAttribute("position",new yn(M,3)),this.setAttribute("normal",new yn(R,3)),this.setAttribute("uv",new yn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Pr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kf(s))s.isRenderTargetTexture?(nn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ii(i){let t={};for(let e=0;e<i.length;e++){let n=Pr(i[e]);for(let s in n)t[s]=n[s]}return t}function kf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function P0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:In.workingColorSpace}var zd={clone:Pr,merge:Ii},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ss=class extends As{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=P0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new pn().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Gn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new on().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},rc=class extends ss{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wr=class extends As{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ei=class extends As{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ac=class extends As{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oc=class extends As{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ll(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lc=class extends js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,o=2*e-n;break;case jh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:a=t,l=2*n-e;break;case jh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,M=(n-e)/(s-e),R=M*M,_=R*M,v=-p*_+2*p*R-p*M,L=(1+p)*_+(-1.5-2*p)*R+(-.5+p)*M+1,N=(-1-m)*_+(1.5+m)*R+.5*M,P=m*_-m*R;for(let U=0;U!==o;++U)r[U]=v*a[u+U]+L*a[h+U]+N*a[l+U]+P*a[f+U];return r}},cc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(n-e)/(s-e),f=1-u;for(let p=0;p!==o;++p)r[p]=a[h+p]*f+a[l+p]*u;return r}},hc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},uc=class extends js{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let M=(n-e)/(s-e),R=1-M;for(let _=0;_!==o;++_)r[_]=a[h+_]*R+a[l+_]*M;return r}let p=o*2,m=t-1;for(let M=0;M!==o;++M){let R=a[h+M],_=a[l+M],v=m*p+M*2,L=f[v],N=f[v+1],P=t*p+M*2,U=u[P],b=u[P+1],y=N0(n,e,L,U,s);r[M]=kd(y,R,N,b,_)}return r}};function kd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function D0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function N0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=kd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=D0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sa(e,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sa(t.times,Array),values:sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ll(t.settings)&&(n.settings={inTangents:sa(t.settings.inTangents,Array),outTangents:sa(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new uc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qa:e=this.InterpolantFactoryMethodDiscrete;break;case ql:e=this.InterpolantFactoryMethodLinear;break;case Fl:e=this.InterpolantFactoryMethodSmooth;break;case Jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nn("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return Fl;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ll(this.settings)&&(Gf(this.settings.inTangents,t),Gf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ll(this.settings)&&(Vf(this.settings.inTangents,t),Vf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Fp(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Je("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)l=!0;else{let f=o*n,p=f-n,m=f+n;for(let M=0;M!==n;++M){let R=e[f+M];if(R!==e[p+M]||R!==e[m+M]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}$i.prototype.ValueTypeName="";$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=ql;var tr=class extends $i{constructor(t,e,n){super(t,e,n)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Qa;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}};fc.prototype.ValueTypeName="color";var dc=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}};dc.prototype.ValueTypeName="number";var pc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)Si.slerpFlat(r,0,a,h-o,a,h,l);return r}},To=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}};To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends $i{constructor(t,e,n){super(t,e,n)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Qa;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}};mc.prototype.ValueTypeName="vector";var gc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=h.length;f<p;f+=2){let m=h[f],M=h[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new gc,xc=class{constructor(t){this.manager=t!==void 0?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=class extends Oi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pn(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Eo=class extends Ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$h=new bn,Hf=new Q,Wf=new Q,_c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=ki,this.map=null,this.mapPass=null,this.matrix=new bn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){$h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix($h,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ha||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply($h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Dl=new Q,Nl=new Si,ys=new Q,Ro=class extends Oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bn,this.projectionMatrix=new bn,this.projectionMatrixInverse=new bn,this.coordinateSystem=ts,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Dl,Nl,ys),ys.x===1&&ys.y===1&&ys.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,ys.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Dl,Nl,ys),ys.x===1&&ys.y===1&&ys.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,ys.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Js=new Q,Xf=new Vt,qf=new Vt,Ui=class extends Ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yl*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Js.x,Js.y).multiplyScalar(-t/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Js.x,Js.y).multiplyScalar(-t/Js.z)}getViewSize(t,e){return this.getViewBounds(t,Xf,qf),e.subVectors(qf,Xf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Co=class extends Ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},su=class extends _c{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Po=class extends Ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oi.DEFAULT_UP),this.updateMatrix(),this.target=new Oi,this.shadow=new su}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ra=-90,aa=1,Ma=class extends Oi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ui(ra,aa,t,e);s.layers=this.layers,this.add(s);let r=new Ui(ra,aa,t,e);r.layers=this.layers,this.add(r);let a=new Ui(ra,aa,t,e);a.layers=this.layers,this.add(a);let o=new Ui(ra,aa,t,e);o.layers=this.layers,this.add(o);let l=new Ui(ra,aa,t,e);l.layers=this.layers,this.add(l);let h=new Ui(ra,aa,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===ts)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=R,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,p,m),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},vc=class extends Ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",U0=new RegExp("["+Uu+"]","g"),Fu="[^"+Uu+"]",F0="[^"+Uu.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",Fu),B0=/(WCOD+)?/.source.replace("WCOD",F0),z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),k0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),G0=new RegExp("^"+O0+B0+z0+k0+"$"),V0=["material","materials","bones","map"],Ul=["__proto__","constructor","prototype"],ru=class{constructor(t,e,n){let s=n||Kn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Kn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(U0,"")}static parseTrackName(t){let e=G0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);V0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){nn("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ul.includes(n)||Ul.includes(e.objectIndex)||Ul.includes(s)||Ul.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Je("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kn.Composite=ru;Kn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kn.prototype.GetterByBindingType=[Kn.prototype._getValue_direct,Kn.prototype._getValue_array,Kn.prototype._getValue_arrayElement,Kn.prototype._getValue_toArray];Kn.prototype.SetterByBindingTypeAndVersioning=[[Kn.prototype._setValue_direct,Kn.prototype._setValue_direct_setNeedsUpdate,Kn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kn.prototype._setValue_array,Kn.prototype._setValue_array_setNeedsUpdate,Kn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kn.prototype._setValue_arrayElement,Kn.prototype._setValue_arrayElement_setNeedsUpdate,Kn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kn.prototype._setValue_fromArray,Kn.prototype._setValue_fromArray_setNeedsUpdate,Kn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G1=new Float32Array(1);var Yf=new bn,Sa=class{constructor(t,e,n=0,s=1/0){this.ray=new co(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Je("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yf),this}intersectObject(t,e=!0,n=[]){return au(t,this,n,e),n.sort(Zf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)au(t[s],this,n,e);return n.sort(Zf),n}};function Zf(i,t){return i.distance-t.distance}function au(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)au(r[a],t,e,!0)}}var ou=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ou(i,t,e,n){let s=H0(n);switch(e){case Au:return i*t;case Tc:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case sr:return i*t*2/s.components*s.byteLength;case Ec:return i*t*2/s.components*s.byteLength;case Eu:return i*t*3/s.components*s.byteLength;case ms:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Lc:return Math.max(i,16)*Math.max(t,8)/4;case Cc:case Ic:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Nc:case Fc:case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Bo:case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jc:case th:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nh:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H0(i){switch(i){case ki:case Su:return{byteLength:1,components:1};case Ta:case bu:case ps:return{byteLength:2,components:1};case bc:case wc:return{byteLength:2,components:4};case ds:case Sc:case Ji:return{byteLength:4,components:1};case wu:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function X0(i){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,p=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,f),l.onUploadCallback();let M;if(u instanceof Float32Array)M=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)M=i.HALF_FLOAT;else if(u instanceof Uint16Array)M=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)M=i.SHORT;else if(u instanceof Uint32Array)M=i.UNSIGNED_INT;else if(u instanceof Int32Array)M=i.INT;else if(u instanceof Int8Array)M=i.BYTE;else if(u instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:M,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,u){let f=h.array,p=h.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort(s);let m=0;for(let M=1;M<p.length;M++){let R=p[m],_=p[M];_.start<=R.start+R.count+1?R.count=Math.max(R.count,_.start+_.count-R.start):(++m,p[m]=_)}p.length=m+1;for(let M=0,R=p.length;M<R;M++){let _=p[M];i.bufferSubData(u,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,am=`#ifdef USE_BUMPMAP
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mm=`#define PI 3.141592653589793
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
} // validated`,gm=`vec3 transformedNormal = objectNormal;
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
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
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
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Om=`#ifdef USE_ANISOTROPY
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vm=`PhysicalMaterial material;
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
#endif`,Hm=`uniform sampler2D dfgLUT;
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
}`,Wm=`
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pg=`float getShadowMask() {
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
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform float backgroundBlurriness;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,fx=`#define NORMAL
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
}`,dx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,_x=`#define TOON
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
}`,vx=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,bx=`uniform float rotation;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Mn={alphahash_fragment:q0,alphahash_pars_fragment:Y0,alphamap_fragment:Z0,alphamap_pars_fragment:$0,alphatest_fragment:J0,alphatest_pars_fragment:K0,aomap_fragment:Q0,aomap_pars_fragment:j0,batching_pars_vertex:tm,batching_vertex:em,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:am,clipping_planes_fragment:om,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:cm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:fm,color_pars_vertex:dm,color_vertex:pm,common:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:xm,displacementmap_vertex:_m,emissivemap_fragment:vm,emissivemap_pars_fragment:ym,colorspace_fragment:Mm,colorspace_pars_fragment:Sm,envmap_fragment:bm,envmap_common_pars_fragment:wm,envmap_pars_fragment:Tm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Om,envmap_vertex:Em,fog_vertex:Rm,fog_pars_vertex:Cm,fog_fragment:Pm,fog_pars_fragment:Im,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Dm,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Um,lights_pars_begin:Fm,lights_toon_fragment:Bm,lights_toon_pars_fragment:zm,lights_phong_fragment:km,lights_phong_pars_fragment:Gm,lights_physical_fragment:Vm,lights_physical_pars_fragment:Hm,lights_fragment_begin:Wm,lights_fragment_maps:Xm,lights_fragment_end:qm,lightprobes_pars_fragment:Ym,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:Km,map_fragment:Qm,map_pars_fragment:jm,map_particle_fragment:tg,map_particle_pars_fragment:eg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:ag,morphtarget_pars_vertex:og,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:fg,normal_vertex:dg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:_g,opaque_fragment:vg,packing:yg,premultiplied_alpha_fragment:Mg,project_vertex:Sg,dithering_fragment:bg,dithering_pars_fragment:wg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:Rg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Pg,skinbase_vertex:Ig,skinning_pars_vertex:Lg,skinning_vertex:Dg,skinnormal_vertex:Ng,specularmap_fragment:Ug,specularmap_pars_fragment:Fg,tonemapping_fragment:Og,tonemapping_pars_fragment:Bg,transmission_fragment:zg,transmission_pars_fragment:kg,uv_pars_fragment:Gg,uv_pars_vertex:Vg,uv_vertex:Hg,worldpos_vertex:Wg,background_vert:Xg,background_frag:qg,backgroundCube_vert:Yg,backgroundCube_frag:Zg,cube_vert:$g,cube_frag:Jg,depth_vert:Kg,depth_frag:Qg,distance_vert:jg,distance_frag:tx,equirect_vert:ex,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ax,meshlambert_vert:ox,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:fx,meshphong_vert:dx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:_x,points_vert:vx,points_frag:yx,shadow_vert:Mx,shadow_frag:Sx,sprite_vert:bx,sprite_frag:wx},Ho=class extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new uo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Es(5,5,5),r=new ss({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ri,blending:Ar});r.uniforms.tEquirect.value=e;let a=new qn(s,r),o=e.minFilter;return e.minFilter===Rr&&(e.minFilter=Ti),new Ma(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ch=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ma(1,10,null),this._boxMesh=new qn(new Es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Vs||t.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hh(i,t,e){return new Ho(i,{minFilter:Rr,generateMipmaps:t,type:ps,colorSpace:ja,depthBuffer:e})}function Ra(i,t,e){return new ss({name:i,uniforms:t,vertexShader:Mn.cube_vert,fragmentShader:e,side:Ri,blending:Ar,depthTest:!1,depthWrite:!1})}function Vd(i){return Ra(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hd(i){return Ra(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tx=256,Wd=256,Ax=512,ku=class{constructor(t){this._cubeMapGenerator=new ch(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(rh(6/r),16),Tx),o=Math.min(2*a,Wd),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hh(a,!1,!1),n.texture.minFilter=Ti);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ex());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(f.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Vs||t.mapping===ir?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(rh(s),Wd),Ax);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ex(){return Ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ge={common:{diffuse:{value:new pn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new on},alphaMap:{value:null},alphaMapTransform:{value:new on},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new on}},envmap:{envMap:{value:null},envMapRotation:{value:new on},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new on}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new on}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new on},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new on},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new on},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new on}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new on}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new on}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new on},alphaTest:{value:0},uvTransform:{value:new on}},sprite:{diffuse:{value:new pn(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new on},alphaMap:{value:null},alphaMapTransform:{value:new on},alphaTest:{value:0}}},Is={basic:{uniforms:Ii([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Mn.meshbasic_vert,fragmentShader:Mn.meshbasic_frag},lambert:{uniforms:Ii([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new pn(0)},envMapIntensity:{value:1}}]),vertexShader:Mn.meshlambert_vert,fragmentShader:Mn.meshlambert_frag},phong:{uniforms:Ii([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new pn(0)},specular:{value:new pn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mn.meshphong_vert,fragmentShader:Mn.meshphong_frag},standard:{uniforms:Ii([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new pn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mn.meshphysical_vert,fragmentShader:Mn.meshphysical_frag},toon:{uniforms:Ii([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new pn(0)}}]),vertexShader:Mn.meshtoon_vert,fragmentShader:Mn.meshtoon_frag},matcap:{uniforms:Ii([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Mn.meshmatcap_vert,fragmentShader:Mn.meshmatcap_frag},points:{uniforms:Ii([ge.points,ge.fog]),vertexShader:Mn.points_vert,fragmentShader:Mn.points_frag},dashed:{uniforms:Ii([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mn.linedashed_vert,fragmentShader:Mn.linedashed_frag},depth:{uniforms:Ii([ge.common,ge.displacementmap]),vertexShader:Mn.depth_vert,fragmentShader:Mn.depth_frag},normal:{uniforms:Ii([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Mn.meshnormal_vert,fragmentShader:Mn.meshnormal_frag},sprite:{uniforms:Ii([ge.sprite,ge.fog]),vertexShader:Mn.sprite_vert,fragmentShader:Mn.sprite_frag},background:{uniforms:{uvTransform:{value:new on},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mn.background_vert,fragmentShader:Mn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new on}},vertexShader:Mn.backgroundCube_vert,fragmentShader:Mn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mn.cube_vert,fragmentShader:Mn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mn.equirect_vert,fragmentShader:Mn.equirect_frag},distance:{uniforms:Ii([ge.common,ge.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mn.distance_vert,fragmentShader:Mn.distance_frag},shadow:{uniforms:Ii([ge.lights,ge.fog,{color:{value:new pn(0)},opacity:{value:1}}]),vertexShader:Mn.shadow_vert,fragmentShader:Mn.shadow_frag}};Is.physical={uniforms:Ii([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new on},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new on},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new on},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new on},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new on},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new on},sheen:{value:0},sheenColor:{value:new pn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new on},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new on},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new on},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new on},attenuationDistance:{value:0},attenuationColor:{value:new pn(0)},specularColor:{value:new pn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new on},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new on},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new on}}]),vertexShader:Mn.meshphysical_vert,fragmentShader:Mn.meshphysical_frag};var oh={r:0,b:0,g:0},Rx=new bn,hp=new on;hp.set(-1,0,0,0,1,0,0,0,1);function Cx(i,t,e,n,s,r){let a=new pn(0),o=s===!0?0:1,l,h,u=null,f=0,p=null,m=new WeakMap,M=null;function R(U){let b=U.isScene===!0?U.background:null;if(b&&b.isTexture){let y=b.mapping;(y===Vs||y===ir||y===Lo||y===Do)&&U.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=_(U):b=t.get(b)}return b}function _(U){let b=U.background,y=m.get(U);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},m.set(U,y));let I=U.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==I){let q=b.image;if(!(q&&(b.isCubeTexture===!0?q.length===6&&q.includes(void 0)===!1:q.height>0)))return null;M===null&&(M=new ku(i)),y.renderTarget=M.fromTexture(b,I,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=I}return y.renderTarget.texture}function v(U){let b=!1,y=R(U);y===null?N(a,o):y&&y.isColor&&(N(y,1),b=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function L(U,b){let y=R(b);y&&y.isCubeTexture?(h===void 0&&(h=new qn(new Es(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:Pr(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,q,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(hp),h.material.toneMapped=In.getTransfer(y.colorSpace)!==Bn,(u!==y||f!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),h.layers.enableAll(),U.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new qn(new br(2,2),new ss({name:"BackgroundMaterial",uniforms:Pr(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=In.getTransfer(y.colorSpace)!==Bn,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),l.layers.enableAll(),U.unshift(l,l.geometry,l.material,0,0,null))}function N(U,b){U.getRGB(oh,Nu(i)),e.buffers.color.setClear(oh.r,oh.g,oh.b,b,r)}function P(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return a},setClearColor:function(U,b=1){a.set(U),o=b,N(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(U){o=U,N(a,o)},render:v,addToRenderList:L,dispose:P}}function Px(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(J,j,Y,st,ht){let St=!1,ot=f(J,st,Y,j);r!==ot&&(r=ot,h(r.object)),St=m(J,st,Y,ht),St&&M(J,st,Y,ht),ht!==null&&t.update(ht,i.ELEMENT_ARRAY_BUFFER),(St||a)&&(a=!1,P(J,j,Y,st),ht!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function l(){return i.createVertexArray()}function h(J){return i.bindVertexArray(J)}function u(J){return i.deleteVertexArray(J)}function f(J,j,Y,st){let ht=st.wireframe===!0,St=n[j.id];St===void 0&&(St={},n[j.id]=St);let ot=J.isInstancedMesh===!0?J.id:0,Lt=St[ot];Lt===void 0&&(Lt={},St[ot]=Lt);let dt=Lt[Y.id];dt===void 0&&(dt={},Lt[Y.id]=dt);let ct=dt[ht];return ct===void 0&&(ct=p(l()),dt[ht]=ct),ct}function p(J){let j=[],Y=[],st=[];for(let ht=0;ht<e;ht++)j[ht]=0,Y[ht]=0,st[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:Y,attributeDivisors:st,object:J,attributes:{},index:null}}function m(J,j,Y,st){let ht=r.attributes,St=j.attributes,ot=0,Lt=Y.getAttributes();for(let dt in Lt)if(Lt[dt].location>=0){let Kt=ht[dt],ce=St[dt];if(ce===void 0&&(dt==="instanceMatrix"&&J.instanceMatrix&&(ce=J.instanceMatrix),dt==="instanceColor"&&J.instanceColor&&(ce=J.instanceColor)),Kt===void 0||Kt.attribute!==ce||ce&&Kt.data!==ce.data)return!0;ot++}return r.attributesNum!==ot||r.index!==st}function M(J,j,Y,st){let ht={},St=j.attributes,ot=0,Lt=Y.getAttributes();for(let dt in Lt)if(Lt[dt].location>=0){let Kt=St[dt];Kt===void 0&&(dt==="instanceMatrix"&&J.instanceMatrix&&(Kt=J.instanceMatrix),dt==="instanceColor"&&J.instanceColor&&(Kt=J.instanceColor));let ce={};ce.attribute=Kt,Kt&&Kt.data&&(ce.data=Kt.data),ht[dt]=ce,ot++}r.attributes=ht,r.attributesNum=ot,r.index=st}function R(){let J=r.newAttributes;for(let j=0,Y=J.length;j<Y;j++)J[j]=0}function _(J){v(J,0)}function v(J,j){let Y=r.newAttributes,st=r.enabledAttributes,ht=r.attributeDivisors;Y[J]=1,st[J]===0&&(i.enableVertexAttribArray(J),st[J]=1),ht[J]!==j&&(i.vertexAttribDivisor(J,j),ht[J]=j)}function L(){let J=r.newAttributes,j=r.enabledAttributes;for(let Y=0,st=j.length;Y<st;Y++)j[Y]!==J[Y]&&(i.disableVertexAttribArray(Y),j[Y]=0)}function N(J,j,Y,st,ht,St,ot){ot===!0?i.vertexAttribIPointer(J,j,Y,ht,St):i.vertexAttribPointer(J,j,Y,st,ht,St)}function P(J,j,Y,st){R();let ht=st.attributes,St=Y.getAttributes(),ot=j.defaultAttributeValues;for(let Lt in St){let dt=St[Lt];if(dt.location>=0){let ct=ht[Lt];if(ct===void 0&&(Lt==="instanceMatrix"&&J.instanceMatrix&&(ct=J.instanceMatrix),Lt==="instanceColor"&&J.instanceColor&&(ct=J.instanceColor)),ct!==void 0){let Kt=ct.normalized,ce=ct.itemSize,qe=t.get(ct);if(qe===void 0)continue;let xt=qe.buffer,Yt=qe.type,xe=qe.bytesPerElement,be=Yt===i.INT||Yt===i.UNSIGNED_INT||ct.gpuType===Sc;if(ct.isInterleavedBufferAttribute){let ne=ct.data,Ve=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,zn=ct.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let Re=0;Re<dt.locationSize;Re++)v(dt.location+Re,ne.meshPerAttribute);J.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Re=0;Re<dt.locationSize;Re++)_(dt.location+Re);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Re=0;Re<dt.locationSize;Re++)N(dt.location+Re,ce/dt.locationSize,Yt,Kt,Ve*xe,(zn+ce/dt.locationSize*Re)*xe,be)}else{if(ct.isInstancedBufferAttribute){for(let ne=0;ne<dt.locationSize;ne++)v(dt.location+ne,ct.meshPerAttribute);J.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ne=0;ne<dt.locationSize;ne++)_(dt.location+ne);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let ne=0;ne<dt.locationSize;ne++)N(dt.location+ne,ce/dt.locationSize,Yt,Kt,ce*xe,ce/dt.locationSize*ne*xe,be)}}else if(ot!==void 0){let Kt=ot[Lt];if(Kt!==void 0)switch(Kt.length){case 2:i.vertexAttrib2fv(dt.location,Kt);break;case 3:i.vertexAttrib3fv(dt.location,Kt);break;case 4:i.vertexAttrib4fv(dt.location,Kt);break;default:i.vertexAttrib1fv(dt.location,Kt)}}}}L()}function U(){q();for(let J in n){let j=n[J];for(let Y in j){let st=j[Y];for(let ht in st){let St=st[ht];for(let ot in St)u(St[ot].object),delete St[ot];delete st[ht]}}delete n[J]}}function b(J){if(n[J.id]===void 0)return;let j=n[J.id];for(let Y in j){let st=j[Y];for(let ht in st){let St=st[ht];for(let ot in St)u(St[ot].object),delete St[ot];delete st[ht]}}delete n[J.id]}function y(J){for(let j in n){let Y=n[j];for(let st in Y){let ht=Y[st];if(ht[J.id]===void 0)continue;let St=ht[J.id];for(let ot in St)u(St[ot].object),delete St[ot];delete ht[J.id]}}}function I(J){for(let j in n){let Y=n[j],st=J.isInstancedMesh===!0?J.id:0,ht=Y[st];if(ht!==void 0){for(let St in ht){let ot=ht[St];for(let Lt in ot)u(ot[Lt].object),delete ot[Lt];delete ht[St]}delete Y[st],Object.keys(Y).length===0&&delete n[j]}}}function q(){F(),a=!0,r!==s&&(r=s,h(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:q,resetDefaultState:F,dispose:U,releaseStatesOfGeometry:b,releaseStatesOfObject:I,releaseStatesOfProgram:y,initAttributes:R,enableAttribute:_,disableUnusedAttributes:L}}function Ix(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Lx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==ms&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let I=y===ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==ki&&y!==Ji&&!I&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(nn("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&nn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&nn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:M,maxTextureSize:R,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:P,maxSamples:U,samples:b}}function Dx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xi,o=new on,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,m){let M=f.clippingPlanes,R=f.clipIntersection,_=f.clipShadows,v=i.get(f);if(!s||M===null||M.length===0||r&&!_)r?u(null):h();else{let L=r?0:n,N=L*4,P=v.clippingState||null;l.value=P,P=u(M,p,N,m);for(let U=0;U!==N;++U)P[U]=e[U];v.clippingState=P,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,m,M){let R=f!==null?f.length:0,_=null;if(R!==0){if(_=l.value,M!==!0||_===null){let v=m+R*4,L=p.matrixWorldInverse;o.getNormalMatrix(L),(_===null||_.length<v)&&(_=new Float32Array(v));for(let N=0,P=m;N!==R;++N,P+=4)a.copy(f[N]).applyMatrix4(L,o),a.normal.toArray(_,P),_[P+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,_}}var Xd=256,Nx=3,Ux=20,up=256,fp=16,Fx=3,Ox=new Q,Bx=new pn,Ea=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ch(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ox}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,M=l.autoClearStencil,R=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,R===null&&(t.background=l.getClearColor(Bx));let _=new Ma(n,s,u);return _.position.copy(o),_.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=M,t.background=R,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xd,rh(t))}_fromTexture(t,e){t.mapping===Vs||t.mapping===ir?this._setSize(t.image.length===0?Xd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hh(t,!1,!1),n=Math.log2(t)-Nx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zx(),this._integrationMaterial=kx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Fx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(up*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function zx(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${up}u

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
	`)}function kx(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function Gx(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ux}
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
	`)}function Vx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?a(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===Lo||m===Do)if(t.has(p)){let M=t.get(p).texture;return o(M,p.mapping)}else{let M=p.image;if(M&&M.height>0){let R=new Ho(M.height);return R.fromEquirectangularTexture(i,p),t.set(p,R),p.addEventListener("dispose",h),o(R.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,M=m===Lo||m===Do,R=m===Vs||m===ir;if(M||R){let _=e.get(p),v=_!==void 0?_.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==v)return n===null&&(n=new Ea(i)),_=M?n.fromEquirectangular(p,_):n.fromCubemap(p,_),_.texture.pmremVersion=p.pmremVersion,e.set(p,_),_.texture;if(_!==void 0)return _.texture;{let L=p.image;return M&&L&&L.height>0||R&&L&&l(L)?(n===null&&(n=new Ea(i)),_=M?n.fromEquirectangular(p):n.fromCubemap(p),_.texture.pmremVersion=p.pmremVersion,e.set(p,_),p.addEventListener("dispose",u),_.texture):null}}}return p}function o(p,m){return m===Lo?p.mapping=Vs:m===Do&&(p.mapping=ir),p}function l(p){let m=0,M=6;for(let R=0;R<M;R++)p[R]!==void 0&&m++;return m===M}function h(p){let m=p.target;m.removeEventListener("dispose",h);let M=t.get(m);M!==void 0&&(t.delete(m),M.dispose())}function u(p){let m=p.target;m.removeEventListener("dispose",u);let M=e.get(m);M!==void 0&&(e.delete(m),M.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Hx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ms("WebGLRenderer: "+n+" extension not supported."),s}}}function Wx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(M=>delete s[M]);function o(M){l(M.target)}function l(M){M.index!==null&&t.remove(M.index);for(let _ in M.attributes)t.remove(M.attributes[_]);M.removeEventListener("dispose",o),delete s[M.id],a.unregister(M);let R=r.get(M);R&&(t.remove(R),r.delete(M)),n.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function h(M,R){return s[R.id]!==void 0||(R.addEventListener("dispose",o),s[R.id]=new WeakRef(R),a.register(R,R.id,R),e.memory.geometries++),R}function u(M){let R=M.attributes;for(let _ in R)t.update(R[_],i.ARRAY_BUFFER)}function f(M){let R=M.index,_=M.attributes.position,v=0;if(_===void 0)return;let L=R!==null?R.count:_.count-1,N=_.count>=65535?ao:ro,P=new N(Math.ceil(L/3)*6,1),U=P.array;if(R!==null){let y=R.array;v=R.version;for(let I=0,q=0;I<L;I+=3){let F=y[I+0],J=y[I+1],j=y[I+2];U[q++]=F,U[q++]=J,U[q++]=J,U[q++]=j,U[q++]=j,U[q++]=F}}else{v=_.version;for(let y=0,I=0;y<L;y+=3){let q=y+0,F=y+1,J=y+2;U[I++]=q,U[I++]=F,U[I++]=F,U[I++]=J,U[I++]=J,U[I++]=q}}P.version=v;let b=r.get(M);b&&t.remove(b),r.set(M,P)}function p(M){let R=r.get(M);if(R){let _=M.index;_!==null&&R.version<_.version&&f(M)}else f(M);return r.get(M)}function m(){for(let M in s){let R=s[M].deref();R!==void 0&&l(R)}}return{get:h,update:u,getWireframeAttribute:p,dispose:m}}function Xx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function h(f,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,f*a,m),e.update(p,n,m))}function u(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,m);let R=0;for(let _=0;_<m;_++)R+=p[_];e.update(R,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function qx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yx(i,t,e){let n=new WeakMap,s=new Gn;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==f){let q=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",q)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],L=o.morphAttributes.color||[],N=0;m===!0&&(N=1),M===!0&&(N=2),R===!0&&(N=3);let P=o.attributes.position.count*N,U=1;P>t.maxTextureSize&&(U=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let b=new Float32Array(P*U*4*f),y=new io(b,P,U,f);y.type=Ji,y.needsUpdate=!0;let I=N*4;for(let F=0;F<f;F++){let J=_[F],j=v[F],Y=L[F],st=P*U*4*F;for(let ht=0;ht<J.count;ht++){let St=ht*I;m===!0&&(s.fromBufferAttribute(J,ht),b[st+St+0]=s.x,b[st+St+1]=s.y,b[st+St+2]=s.z,b[st+St+3]=0),M===!0&&(s.fromBufferAttribute(j,ht),b[st+St+4]=s.x,b[st+St+5]=s.y,b[st+St+6]=s.z,b[st+St+7]=0),R===!0&&(s.fromBufferAttribute(Y,ht),b[st+St+8]=s.x,b[st+St+9]=s.y,b[st+St+10]=s.z,b[st+St+11]=Y.itemSize===4?s.w:1)}}p={count:f,texture:y,size:new Vt(P,U)},n.set(o,p),o.addEventListener("dispose",q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let R=0;R<h.length;R++)m+=h[R];let M=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Zx(i,t,e,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,f=h.geometry,p=t.get(h,f);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return p}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var $x={[pu]:"LINEAR_TONE_MAPPING",[mu]:"REINHARD_TONE_MAPPING",[gu]:"CINEON_TONE_MAPPING",[Io]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function Jx(i,t,e,n,s,r){let a=new qi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new mi;u.setAttribute("position",new yn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new yn([0,2,0,0,2,0],2));let f=new rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new qn(u,f),m=new Co(-1,1,1,-1,0,1),M=null,R=null,_=!1,v,L=null,N=[],P=!1,U=performance.now();this.setSize=function(b,y){a.setSize(b,y),o!==null&&o.setSize(b,y),l!==null&&l.setSize(b,y);for(let I=0;I<N.length;I++){let q=N[I];q.setSize&&q.setSize(b,y)}},this.setEffects=function(b){N=b,P=N.length>0&&N[0].isRenderPass===!0;let y=a.width,I=a.height;N.length>0&&o===null&&(o=new qi(y,I,{type:ps,depthBuffer:!1,stencilBuffer:!1}),l=new qi(y,I,{type:ps,depthBuffer:!1,stencilBuffer:!1}));let q=s===!0&&N.some(F=>F.needsDepthTexture===!0);q!==(a.depthTexture!==null)&&(q===!0&&h===null&&(h=new Gs(y,I),r===!0&&(h.format=Cs,h.type=Cr)),a.dispose(),a.depthTexture=q?h:null,a.resolveDepthBuffer=q,a.storeMultisampledDepthBuffer=q);for(let F=0;F<N.length;F++){let J=N[F];J.setSize&&J.setSize(y,I),q&&J.needsDepthTexture===!0&&J.setDepthTexture&&J.setDepthTexture(h)}},this.begin=function(b,y){if(_||b.toneMapping===Rs&&N.length===0)return!1;if(L=y,y!==null){let I=y.width,q=y.height;(a.width!==I||a.height!==q)&&this.setSize(I,q)}return P===!1&&b.setRenderTarget(a),v=b.toneMapping,b.toneMapping=Rs,!0},this.hasRenderPass=function(){return P},this.end=function(b){b.toneMapping=v,_=!0;let y=performance.now(),I=(y-U)/1e3;U=y;let q=a,F=o;for(let J=0;J<N.length;J++){let j=N[J];j.enabled!==!1&&(j.render(b,F,q,I),j.needsSwap!==!1&&(q=F,F=F===o?l:o))}if(M!==b.outputColorSpace||R!==b.toneMapping){M=b.outputColorSpace,R=b.toneMapping,f.defines={},In.getTransfer(M)===Bn&&(f.defines.SRGB_TRANSFER="");let J=$x[R];J&&(f.defines[J]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=q.texture,b.setRenderTarget(L),b.render(p,m),L=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}var dp=new Fi,pp=new Gs(1,1),mp=new fo(1),gp=new io,xp=new Jl,_p=new uo,qd=[],Yd=[],Zd=new Float32Array(16),$d=new Float32Array(9),Jd=new Float32Array(4);function Ca(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function gi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fh(i,t){let e=Yd[t];e===void 0&&(e=new Int32Array(t),Yd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gi(e,t))return;i.uniform2fv(this.addr,t),xi(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gi(e,t))return;i.uniform3fv(this.addr,t),xi(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gi(e,t))return;i.uniform4fv(this.addr,t),xi(e,t)}}function e_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xi(e,t)}else{if(gi(e,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),xi(e,n)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xi(e,t)}else{if(gi(e,n))return;$d.set(n),i.uniformMatrix3fv(this.addr,!1,$d),xi(e,n)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xi(e,t)}else{if(gi(e,n))return;Zd.set(n),i.uniformMatrix4fv(this.addr,!1,Zd),xi(e,n)}}function s_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gi(e,t))return;i.uniform2iv(this.addr,t),xi(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gi(e,t))return;i.uniform3iv(this.addr,t),xi(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gi(e,t))return;i.uniform4iv(this.addr,t),xi(e,t)}}function l_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gi(e,t))return;i.uniform2uiv(this.addr,t),xi(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gi(e,t))return;i.uniform3uiv(this.addr,t),xi(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gi(e,t))return;i.uniform4uiv(this.addr,t),xi(e,t)}}function dh(i){return i.version===0&&(i.compareFunction=Pu,i.needsUpdate=!0),i}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dh(pp):r=dp,e.setTexture2D(t||r,s)}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xp,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dh(mp):r=_p,e.setTextureCube(t||r,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gp,s)}function g_(i){switch(i){case 5126:return Kx;case 35664:return Qx;case 35665:return jx;case 35666:return t_;case 35674:return e_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function x_(i,t){i.uniform1fv(this.addr,t)}function __(i,t){let e=Ca(t,this.size,2);i.uniform2fv(this.addr,e)}function v_(i,t){let e=Ca(t,this.size,3);i.uniform3fv(this.addr,e)}function y_(i,t){let e=Ca(t,this.size,4);i.uniform4fv(this.addr,e)}function M_(i,t){let e=Ca(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S_(i,t){let e=Ca(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b_(i,t){let e=Ca(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w_(i,t){i.uniform1iv(this.addr,t)}function T_(i,t){i.uniform2iv(this.addr,t)}function A_(i,t){i.uniform3iv(this.addr,t)}function E_(i,t){i.uniform4iv(this.addr,t)}function R_(i,t){i.uniform1uiv(this.addr,t)}function C_(i,t){i.uniform2uiv(this.addr,t)}function P_(i,t){i.uniform3uiv(this.addr,t)}function I_(i,t){i.uniform4uiv(this.addr,t)}function L_(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=dh(pp):a=dp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function D_(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xp,r[a])}function N_(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=dh(mp):a=_p;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function U_(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gp,r[a])}function F_(i){switch(i){case 5126:return x_;case 35664:return __;case 35665:return v_;case 35666:return y_;case 35674:return M_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return E_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}var Gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g_(e.type)}},Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}},Hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function Kd(i,t){i.seq.push(t),i.map[t.id]=t}function O_(i,t,e){let n=i.name,s=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),a=Bu.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Kd(e,h===void 0?new Gu(o,i,t):new Vu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Hu(o),Kd(e,f)),e=f}}}var Aa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);O_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var B_=37297,z_=0;function k_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var jd=new on;function G_(i){In._getMatrix(jd,In.workingColorSpace,i);let t=`mat3( ${jd.elements.map(e=>e.toFixed(4))} )`;switch(In.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case Bn:return[t,"sRGBTransferOETF"];default:return nn("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+k_(i.getShaderSource(t),o)}else return r}function V_(i,t){let e=G_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H_={[pu]:"Linear",[mu]:"Reinhard",[gu]:"Cineon",[Io]:"ACESFilmic",[_u]:"AgX",[vu]:"Neutral",[xu]:"Custom"};function W_(i,t){let e=H_[t];return e===void 0?(nn("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lh=new Q;function X_(){In.getLuminanceCoefficients(lh);let i=lh.x.toFixed(4),t=lh.y.toFixed(4),e=lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function Y_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Vo(i){return i!==""}function ep(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(i){return i.replace($_,J_)}function J_(i,t){let e=Mn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wu(e)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(i){return i.replace(K_,Q_)}function Q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var j_={[Tr]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function t1(i){return j_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e1={[ir]:"ENVMAP_MODE_REFRACTION"};function n1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":e1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i1={[yc]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[xd]:"ENVMAP_BLENDING_ADD"};function s1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":i1[i.combine]||"ENVMAP_BLENDING_NONE"}function r1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=t1(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=n1(e),f=s1(e),p=q_(e),m=Y_(r),M=s.createProgram(),R,_,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(R=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Vo).join(`
`),R.length>0&&(R+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Vo).join(`
`),_.length>0&&(_+=`
`)):(R=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),_=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rs?"#define TONE_MAPPING":"",e.toneMapping!==Rs?Mn.tonemapping_pars_fragment:"",e.toneMapping!==Rs?W_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Mn.colorspace_pars_fragment,V_("linearToOutputTexel",e.outputColorSpace),X_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vo).join(`
`)),a=Wu(a),a=ep(a,e),a=np(a,e),o=Wu(o),o=ep(o,e),o=np(o,e),a=ip(a),o=ip(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,R=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,_=["#define varying in",e.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let L=v+R+a,N=v+_+o,P=Qd(s,s.VERTEX_SHADER,L),U=Qd(s,s.FRAGMENT_SHADER,N);s.attachShader(M,P),s.attachShader(M,U),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function b(F){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(M)||"",j=s.getShaderInfoLog(P)||"",Y=s.getShaderInfoLog(U)||"",st=J.trim(),ht=j.trim(),St=Y.trim(),ot=!0,Lt=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,P,U);else{let dt=tp(s,P,"vertex"),ct=tp(s,U,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+st+`
`+dt+`
`+ct)}else st!==""?nn("WebGLProgram: Program Info Log:",st):(ht===""||St==="")&&(Lt=!1);Lt&&(F.diagnostics={runnable:ot,programLog:st,vertexShader:{log:ht,prefix:R},fragmentShader:{log:St,prefix:_}})}s.deleteShader(P),s.deleteShader(U),y=new Aa(s,M),I=Z_(s,M)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let I;this.getAttributes=function(){return I===void 0&&b(this),I};let q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=s.getProgramParameter(M,B_)),q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z_++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=P,this.fragmentShader=U,this}var a1=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qu(t),e.set(t,n)),n}},qu=class{constructor(t){this.id=a1++,this.code=t,this.usedTimes=0}};function o1(i){return i===sr||i===Bo||i===zo}function l1(i,t,e,n,s,r){let a=new da,o=new Xu,l=new Set,h=[],u=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function M(y,I,q,F,J,j){let Y=F.fog,st=J.geometry,ht=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,St=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ot=t.get(y.envMap||ht,St),Lt=p[y.type],dt=n.precision;y.precision!==null&&(dt=n.getMaxPrecision(y.precision),dt!==y.precision&&nn("WebGLProgram.getParameters:",y.precision,"not supported, using",dt,"instead."));let ct=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Kt=ct!==void 0?ct.length:0,ce=0;st.morphAttributes.position!==void 0&&(ce=1),st.morphAttributes.normal!==void 0&&(ce=2),st.morphAttributes.color!==void 0&&(ce=3);let qe,xt,Yt,xe;if(Lt){let ue=Is[Lt];qe=ue.vertexShader,xt=ue.fragmentShader}else{qe=y.vertexShader,xt=y.fragmentShader;let ue=o.getVertexShaderStage(y),fn=o.getFragmentShaderStage(y);o.update(y,ue,fn),Yt=ue.id,xe=fn.id}let be=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),Ve=J.isInstancedMesh===!0,zn=J.isBatchedMesh===!0,Re=!!y.map,hn=!!y.matcap,xn=!!ot,Et=xn&&ot.isPMREMTexture===!0,$t=!!y.aoMap,Ht=!!y.lightMap,ye=!!y.bumpMap&&y.wireframe===!1,te=!!y.normalMap,Ye=!!y.displacementMap,Be=!!y.emissiveMap,_n=!!y.metalnessMap,Sn=!!y.roughnessMap,En=y.anisotropy>0,X=y.clearcoat>0,ei=y.diffuseRoughness>0,mn=y.dispersion>0,Qe=y.retroreflectivity>0,Gt=y.iridescence>0,Hn=y.sheen>0,Le=y.transmission>0,pe=En&&!!y.anisotropyMap,D=X&&!!y.clearcoatMap,w=X&&!!y.clearcoatNormalMap,tt=X&&!!y.clearcoatRoughnessMap,Rt=ei&&!!y.diffuseRoughnessMap,Pt=Gt&&!!y.iridescenceMap,Xt=Gt&&!!y.iridescenceThicknessMap,Wt=Hn&&!!y.sheenColorMap,bt=Hn&&!!y.sheenRoughnessMap,wt=!!y.specularMap,Dt=!!y.specularColorMap,we=!!y.specularIntensityMap,k=Le&&!!y.transmissionMap,_t=Le&&!!y.thicknessMap,Ut=!!y.gradientMap,Zt=!!y.alphaMap,re=y.alphaTest>0,he=!!y.alphaHash,$e=!!y.extensions,Bt=Rs;y.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let sn=Et?ot.isCompressedCubeTexture?ot.image[0].mipmaps:ot.mipmaps:null,Ne={shaderID:Lt,shaderType:y.type,shaderName:y.name,vertexShader:qe,fragmentShader:xt,defines:y.defines,customVertexShaderID:Yt,customFragmentShaderID:xe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:dt,batching:zn,batchingColor:zn&&J._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&J.instanceColor!==null,instancingMorph:Ve&&J.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:In.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Re,matcap:hn,envMap:xn,envMapMode:xn&&ot.mapping,envMapPMREM:Et,envMapMaxLod:Et?sn.length-1:null,envMapSize:Et?sn[0].width:null,aoMap:$t,lightMap:Ht,bumpMap:ye,normalMap:te,displacementMap:Ye,emissiveMap:Be,normalMapObjectSpace:te&&y.normalMapType===yd,normalMapTangentSpace:te&&y.normalMapType===ko,packedNormalMap:te&&y.normalMapType===ko&&o1(y.normalMap.format),metalnessMap:_n,roughnessMap:Sn,anisotropy:En,anisotropyMap:pe,clearcoat:X,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:tt,diffuseRoughness:ei,diffuseRoughnessMap:Rt,dispersion:mn,retroreflection:Qe,iridescence:Gt,iridescenceMap:Pt,iridescenceThicknessMap:Xt,sheen:Hn,sheenColorMap:Wt,sheenRoughnessMap:bt,specularMap:wt,specularColorMap:Dt,specularIntensityMap:we,transmission:Le,transmissionMap:k,thicknessMap:_t,gradientMap:Ut,opaque:y.transparent===!1&&y.blending===wa&&y.alphaToCoverage===!1,alphaMap:Zt,alphaTest:re,alphaHash:he,combine:y.combine,mapUv:Re&&m(y.map.channel),aoMapUv:$t&&m(y.aoMap.channel),lightMapUv:Ht&&m(y.lightMap.channel),bumpMapUv:ye&&m(y.bumpMap.channel),normalMapUv:te&&m(y.normalMap.channel),displacementMapUv:Ye&&m(y.displacementMap.channel),emissiveMapUv:Be&&m(y.emissiveMap.channel),metalnessMapUv:_n&&m(y.metalnessMap.channel),roughnessMapUv:Sn&&m(y.roughnessMap.channel),anisotropyMapUv:pe&&m(y.anisotropyMap.channel),clearcoatMapUv:D&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:Pt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:bt&&m(y.sheenRoughnessMap.channel),specularMapUv:wt&&m(y.specularMap.channel),specularColorMapUv:Dt&&m(y.specularColorMap.channel),specularIntensityMapUv:we&&m(y.specularIntensityMap.channel),transmissionMapUv:k&&m(y.transmissionMap.channel),thicknessMapUv:_t&&m(y.thicknessMap.channel),alphaMapUv:Zt&&m(y.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(te||En),vertexNormals:!!st.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!st.attributes.uv&&(Re||Zt),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||st.attributes.normal===void 0&&te===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ne,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:st.attributes.position!==void 0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Kt,morphTextureStride:ce,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&q.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Re&&y.map.isVideoTexture===!0&&In.getTransfer(y.map.colorSpace)===Bn,decodeVideoTextureEmissive:Be&&y.emissiveMap.isVideoTexture===!0&&In.getTransfer(y.emissiveMap.colorSpace)===Bn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bi,flipSided:y.side===Ri,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||zn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function R(y){let I=[];if(y.shaderID?I.push(y.shaderID):(I.push(y.customVertexShaderID),I.push(y.customFragmentShaderID)),y.defines!==void 0)for(let q in y.defines)I.push(q),I.push(y.defines[q]);return y.isRawShaderMaterial===!1&&(_(I,y),v(I,y)),I.push(y.customProgramCacheKey),I.join()}function _(y,I){y.push(I.precision),y.push(I.outputColorSpace),y.push(I.envMapMode),y.push(I.envMapPMREM),y.push(I.envMapMaxLod),y.push(I.envMapSize),y.push(I.mapUv),y.push(I.alphaMapUv),y.push(I.lightMapUv),y.push(I.aoMapUv),y.push(I.bumpMapUv),y.push(I.normalMapUv),y.push(I.displacementMapUv),y.push(I.emissiveMapUv),y.push(I.metalnessMapUv),y.push(I.roughnessMapUv),y.push(I.anisotropyMapUv),y.push(I.clearcoatMapUv),y.push(I.clearcoatNormalMapUv),y.push(I.clearcoatRoughnessMapUv),y.push(I.diffuseRoughnessMapUv),y.push(I.iridescenceMapUv),y.push(I.iridescenceThicknessMapUv),y.push(I.sheenColorMapUv),y.push(I.sheenRoughnessMapUv),y.push(I.specularMapUv),y.push(I.specularColorMapUv),y.push(I.specularIntensityMapUv),y.push(I.transmissionMapUv),y.push(I.thicknessMapUv),y.push(I.combine),y.push(I.fogExp2),y.push(I.sizeAttenuation),y.push(I.morphTargetsCount),y.push(I.numSunLights),y.push(I.numDirLights),y.push(I.numPointLights),y.push(I.numSpotLights),y.push(I.numSpotLightMaps),y.push(I.numHemiLights),y.push(I.numRectAreaLights),y.push(I.numSunLightShadows),y.push(I.numDirLightShadows),y.push(I.numPointLightShadows),y.push(I.numSpotLightShadows),y.push(I.numSpotLightShadowsWithMaps),y.push(I.numLightProbeGrids),y.push(I.shadowMapType),y.push(I.toneMapping),y.push(I.numClippingPlanes),y.push(I.numClipIntersection),y.push(I.depthPacking)}function v(y,I){a.disableAll(),I.instancing&&a.enable(0),I.instancingColor&&a.enable(1),I.instancingMorph&&a.enable(2),I.matcap&&a.enable(3),I.envMap&&a.enable(4),I.normalMapObjectSpace&&a.enable(5),I.normalMapTangentSpace&&a.enable(6),I.clearcoat&&a.enable(7),I.iridescence&&a.enable(8),I.alphaTest&&a.enable(9),I.vertexColors&&a.enable(10),I.vertexAlphas&&a.enable(11),I.vertexUv1s&&a.enable(12),I.vertexUv2s&&a.enable(13),I.vertexUv3s&&a.enable(14),I.vertexTangents&&a.enable(15),I.anisotropy&&a.enable(16),I.alphaHash&&a.enable(17),I.batching&&a.enable(18),I.dispersion&&a.enable(19),I.retroreflection&&a.enable(24),I.diffuseRoughness&&a.enable(25),I.batchingColor&&a.enable(20),I.gradientMap&&a.enable(21),I.packedNormalMap&&a.enable(22),I.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),I.numLightProbeGrids>0&&a.enable(22),I.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function L(y){let I=p[y.type],q;if(I){let F=Is[I];q=zd.clone(F.uniforms)}else q=y.uniforms;return q}function N(y,I){let q=u.get(I);return q!==void 0?++q.usedTimes:(q=new r1(i,I,y,s),h.push(q),u.set(I,q)),q}function P(y){if(--y.usedTimes===0){let I=h.indexOf(y);h[I]=h[h.length-1],h.pop(),u.delete(y.cacheKey),y.destroy()}}function U(y){o.remove(y)}function b(){o.dispose()}return{getParameters:M,getProgramCacheKey:R,getUniforms:L,acquireProgram:N,releaseProgram:P,releaseShaderCache:U,programs:h,dispose:b}}function c1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function h1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ap(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function o(p,m,M,R,_,v){let L=i[t];return L===void 0?(L={id:p.id,object:p,geometry:m,material:M,materialVariant:a(p),groupOrder:R,renderOrder:p.renderOrder,z:_,group:v},i[t]=L):(L.id=p.id,L.object=p,L.geometry=m,L.material=M,L.materialVariant=a(p),L.groupOrder=R,L.renderOrder=p.renderOrder,L.z=_,L.group=v),t++,L}function l(p,m,M,R,_,v,L){L.reversedDepth===!0&&(_=-_);let N=o(p,m,M,R,_,v);M.transmission>0?n.push(N):M.transparent===!0?s.push(N):e.push(N)}function h(p,m,M,R,_,v){let L=o(p,m,M,R,_,v);M.transmission>0?n.unshift(L):M.transparent===!0?s.unshift(L):e.unshift(L)}function u(p,m){e.length>1&&e.sort(p||h1),n.length>1&&n.sort(m||rp),s.length>1&&s.sort(m||rp)}function f(){for(let p=t,m=i.length;p<m;p++){let M=i[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:f,sort:u}}function u1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ap,i.set(n,[a])):s>=r.length?(a=new ap,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function f1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new pn};break;case"SpotLight":e={position:new Q,direction:new Q,color:new pn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new pn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new pn,groundColor:new pn};break;case"RectAreaLight":e={color:new pn,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function d1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var p1=0;function m1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g1(i){let t=new f1,e=d1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Q,r=new bn,a=new bn;function o(h){let u=0,f=0,p=0,m=0,M=0,R=0,_=0,v=0,L=0,N=0,P=0,U=0,b=0,y=0,I=0,q=0;h.sort(m1);for(let J=0,j=h.length;J<j;J++){let Y=h[J],st=Y.color,ht=Y.intensity,St=Y.distance,ot=null;if(Y.shadow&&Y.shadow.map&&(Y.shadow.map.texture.format===sr?ot=Y.shadow.map.texture:ot=Y.shadow.map.depthTexture||Y.shadow.map.texture),Y.isAmbientLight)u+=st.r*ht,f+=st.g*ht,p+=st.b*ht;else if(Y.isSunLight){let Lt=t.get(Y);if(Lt.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let dt=Y.shadow,ct=e.get(Y);ct.shadowIntensity=dt.intensity,ct.shadowBias=dt.bias,ct.shadowNormalBias=dt.normalBias,ct.shadowRadius=dt.radius,ct.shadowMapSize.copy(dt.mapSize).multiply(dt.getFrameExtents()),n.sunShadow[M]=ct,n.sunShadowMap[M]=ot;let Kt=dt.getViewportCount();for(let ce=0;ce<Kt;ce++)n.sunShadowMatrix[R+ce]=dt.getMatrix(ce),n.sunShadowCascade[R+ce]=dt._cascadeData[ce];R+=Kt,M++}n.sun[m]=Lt,m++}else if(Y.isDirectionalLight){let Lt=t.get(Y);if(Lt.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let dt=Y.shadow,ct=e.get(Y);ct.shadowIntensity=dt.intensity,ct.shadowBias=dt.bias,ct.shadowNormalBias=dt.normalBias,ct.shadowRadius=dt.radius,ct.shadowMapSize=dt.mapSize,n.directionalShadow[_]=ct,n.directionalShadowMap[_]=ot,n.directionalShadowMatrix[_]=Y.shadow.matrix,U++}n.directional[_]=Lt,_++}else if(Y.isSpotLight){let Lt=t.get(Y);Lt.position.setFromMatrixPosition(Y.matrixWorld),Lt.color.copy(st).multiplyScalar(ht),Lt.distance=St,Lt.coneCos=Math.cos(Y.angle),Lt.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),Lt.decay=Y.decay,n.spot[L]=Lt;let dt=Y.shadow;if(Y.map&&(n.spotLightMap[I]=Y.map,I++,dt.updateMatrices(Y),Y.castShadow&&q++),n.spotLightMatrix[L]=dt.matrix,Y.castShadow){let ct=e.get(Y);ct.shadowIntensity=dt.intensity,ct.shadowBias=dt.bias,ct.shadowNormalBias=dt.normalBias,ct.shadowRadius=dt.radius,ct.shadowMapSize=dt.mapSize,n.spotShadow[L]=ct,n.spotShadowMap[L]=ot,y++}L++}else if(Y.isRectAreaLight){let Lt=t.get(Y);Lt.color.copy(st).multiplyScalar(ht),Lt.halfWidth.set(Y.width*.5,0,0),Lt.halfHeight.set(0,Y.height*.5,0),n.rectArea[N]=Lt,N++}else if(Y.isPointLight){let Lt=t.get(Y);if(Lt.color.copy(Y.color).multiplyScalar(Y.intensity),Lt.distance=Y.distance,Lt.decay=Y.decay,Y.castShadow){let dt=Y.shadow,ct=e.get(Y);ct.shadowIntensity=dt.intensity,ct.shadowBias=dt.bias,ct.shadowNormalBias=dt.normalBias,ct.shadowRadius=dt.radius,ct.shadowMapSize=dt.mapSize,ct.shadowCameraNear=dt.camera.near,ct.shadowCameraFar=dt.camera.far,n.pointShadow[v]=ct,n.pointShadowMap[v]=ot,n.pointShadowMatrix[v]=Y.shadow.matrix,b++}n.point[v]=Lt,v++}else if(Y.isHemisphereLight){let Lt=t.get(Y);Lt.skyColor.copy(Y.color).multiplyScalar(ht),Lt.groundColor.copy(Y.groundColor).multiplyScalar(ht),n.hemi[P]=Lt,P++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let F=n.hash;(F.sunLength!==m||F.directionalLength!==_||F.pointLength!==v||F.spotLength!==L||F.rectAreaLength!==N||F.hemiLength!==P||F.numSunShadows!==M||F.numDirectionalShadows!==U||F.numPointShadows!==b||F.numSpotShadows!==y||F.numSpotMaps!==I)&&(n.sun.length=m,n.directional.length=_,n.spot.length=L,n.rectArea.length=N,n.point.length=v,n.hemi.length=P,n.sunShadow.length=M,n.sunShadowMap.length=M,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+I-q,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=q,F.sunLength=m,F.directionalLength=_,F.pointLength=v,F.spotLength=L,F.rectAreaLength=N,F.hemiLength=P,F.numSunShadows=M,F.numDirectionalShadows=U,F.numPointShadows=b,F.numSpotShadows=y,F.numSpotMaps=I,n.version=p1++)}function l(h,u){let f=0,p=0,m=0,M=0,R=0,_=0,v=u.matrixWorldInverse;for(let L=0,N=h.length;L<N;L++){let P=h[L];if(P.isSunLight){let U=n.sun[f];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(v),f++}else if(P.isDirectionalLight){let U=n.directional[p];U.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(v),p++}else if(P.isSpotLight){let U=n.spot[M];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(v),U.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(v),M++}else if(P.isRectAreaLight){let U=n.rectArea[R];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(v),a.identity(),r.copy(P.matrixWorld),r.premultiply(v),a.extractRotation(r),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),U.halfWidth.applyMatrix4(a),U.halfHeight.applyMatrix4(a),R++}else if(P.isPointLight){let U=n.point[m];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(v),m++}else if(P.isHemisphereLight){let U=n.hemi[_];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(v),_++}}}return{setup:o,setupView:l,state:n}}function op(i){let t=new g1(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function x1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new op(i),t.set(s,[o])):r>=a.length?(o=new op(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var _1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`,y1=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],M1=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],lp=new bn,Go=new Q,zu=new Q;function S1(i,t,e){let n=new Ks,s=new Vt,r=new Vt,a=new Gn,o=new ac,l=new oc,h={},u=e.maxTextureSize,f={[nr]:Ri,[Ri]:nr,[bi]:bi},p=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:_1,fragmentShader:v1}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let M=new mi;M.setAttribute("position",new es(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new qn(M,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let v=this.type;this.render=function(b,y,I){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;this.type===Kf&&(nn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let q=i.getRenderTarget(),F=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Ar),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let Y=v!==this.type;Y&&y.traverse(function(st){st.material&&(Array.isArray(st.material)?st.material.forEach(ht=>ht.needsUpdate=!0):st.material.needsUpdate=!0)});for(let st=0,ht=b.length;st<ht;st++){let St=b[st],ot=St.shadow;if(ot===void 0){nn("WebGLShadowMap:",St,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let Lt=ot.getFrameExtents();s.multiply(Lt),r.copy(ot.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Lt.x),s.x=r.x*Lt.x,ot.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Lt.y),s.y=r.y*Lt.y,ot.mapSize.y=r.y));let dt=i.state.buffers.depth.getReversed();if(ot.camera._reversedDepth=dt,ot.map===null||Y===!0){if(ot.map!==null&&(ot.map.depthTexture!==null&&(ot.map.depthTexture.dispose(),ot.map.depthTexture=null),ot.map.dispose()),this.type===ba){if(St.isPointLight){nn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ot.map=new qi(s.x,s.y,{format:sr,type:ps,minFilter:Ti,magFilter:Ti,generateMipmaps:!1}),ot.map.texture.name=St.name+".shadowMap",ot.map.depthTexture=new Gs(s.x,s.y,Ji),ot.map.depthTexture.name=St.name+".shadowMapDepth",ot.map.depthTexture.format=Ss,ot.map.depthTexture.compareFunction=null,ot.map.depthTexture.minFilter=si,ot.map.depthTexture.magFilter=si}else St.isPointLight?(ot.map=new Ho(s.x),ot.map.depthTexture=new fo(s.x,ds)):(ot.map=new qi(s.x,s.y),ot.map.depthTexture=new Gs(s.x,s.y,ds)),ot.map.depthTexture.name=St.name+".shadowMap",ot.map.depthTexture.format=Ss,this.type===Tr?(ot.map.depthTexture.compareFunction=dt?Cu:Ru,ot.map.depthTexture.minFilter=Ti,ot.map.depthTexture.magFilter=Ti):(ot.map.depthTexture.compareFunction=null,ot.map.depthTexture.minFilter=si,ot.map.depthTexture.magFilter=si);ot.camera.updateProjectionMatrix()}ot.map.isWebGLCubeRenderTarget!==!0&&(ot.map.width!==s.x||ot.map.height!==s.y)&&ot.map.setSize(s.x,s.y);let ct=ot.map.isWebGLCubeRenderTarget?6:ot.getViewportCount();St.isPointLight!==!0&&ot.updateMatrices(St,I);let Kt=(ot.camera.layers.mask&4294967294)!==0?ot.camera.layers:I.layers;for(let ce=0;ce<ct;ce++){let qe=ot.getCamera(ce);if(St.isPointLight){let xt=ot.camera,Yt=ot.matrix,xe=St.distance||xt.far;xe!==xt.far&&(xt.far=xe,xt.updateProjectionMatrix()),Go.setFromMatrixPosition(St.matrixWorld),xt.position.copy(Go),zu.copy(xt.position),zu.add(y1[ce]),xt.up.copy(M1[ce]),xt.lookAt(zu),xt.updateMatrixWorld(),Yt.makeTranslation(-Go.x,-Go.y,-Go.z),lp.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),ot._frustum.setFromProjectionMatrix(lp,xt.coordinateSystem,xt.reversedDepth)}if(ot.map.isWebGLCubeRenderTarget)i.setRenderTarget(ot.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(ot.map),i.clear());let xt=ot.getViewport(ce);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),j.viewport(a)}n=ot.getFrustum(ce),P(y,I,qe,St,Kt,this.type)}ot.isPointLightShadow!==!0&&this.type===ba&&L(ot,I),ot.needsUpdate=!1}v=this.type,_.needsUpdate=!1,i.setRenderTarget(q,F,J)};function L(b,y){let I=t.update(R);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new qi(s.x,s.y,{format:sr,type:ps}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,I,p,R,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,I,m,R,null)}function N(b,y,I,q){let F=null,J=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(J!==void 0)F=J;else if(F=I.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let j=F.uuid,Y=y.uuid,st=h[j];st===void 0&&(st={},h[j]=st);let ht=st[Y];ht===void 0&&(ht=F.clone(),st[Y]=ht,y.addEventListener("dispose",U)),F=ht}if(F.visible=y.visible,F.wireframe=y.wireframe,q===ba?F.side=y.shadowSide!==null?y.shadowSide:y.side:F.side=y.shadowSide!==null?y.shadowSide:f[y.side],F.alphaMap=y.alphaMap,F.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,F.map=y.map,F.clipShadows=y.clipShadows,F.clippingPlanes=y.clippingPlanes,F.clipIntersection=y.clipIntersection,F.displacementMap=y.displacementMap,F.displacementScale=y.displacementScale,F.displacementBias=y.displacementBias,F.wireframeLinewidth=y.wireframeLinewidth,F.linewidth=y.linewidth,I.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let j=i.properties.get(F);j.light=I}return F}function P(b,y,I,q,F,J){if(b.visible===!1)return;if(b.layers.test(F)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&J===ba)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let st=t.update(b),ht=b.material;if(Array.isArray(ht)){let St=st.groups;for(let ot=0,Lt=St.length;ot<Lt;ot++){let dt=St[ot],ct=ht[dt.materialIndex];if(ct&&ct.visible){let Kt=N(b,ct,q,J);b.onBeforeShadow(i,b,y,I,st,Kt,dt),i.renderBufferDirect(I,null,st,Kt,b,dt),b.onAfterShadow(i,b,y,I,st,Kt,dt)}}}else if(ht.visible){let St=N(b,ht,q,J);b.onBeforeShadow(i,b,y,I,st,St,null),i.renderBufferDirect(I,null,st,St,b,null),b.onAfterShadow(i,b,y,I,st,St,null)}}let Y=b.children;for(let st=0,ht=Y.length;st<ht;st++)P(Y[st],y,I,q,F,J)}function U(b){b.target.removeEventListener("dispose",U);for(let I in h){let q=h[I],F=b.target.uuid;F in q&&(q[F].dispose(),delete q[F])}}}function b1(i,t){function e(){let k=!1,_t=new Gn,Ut=null,Zt=new Gn(0,0,0,0);return{setMask:function(re){Ut!==re&&!k&&(i.colorMask(re,re,re,re),Ut=re)},setLocked:function(re){k=re},setClear:function(re,he,$e,Bt,sn){sn===!0&&(re*=Bt,he*=Bt,$e*=Bt),_t.set(re,he,$e,Bt),Zt.equals(_t)===!1&&(i.clearColor(re,he,$e,Bt),Zt.copy(_t))},reset:function(){k=!1,Ut=null,Zt.set(-1,0,0,0)}}}function n(){let k=!1,_t=!1,Ut=null,Zt=null,re=null;return{setReversed:function(he){if(_t!==he){let $e=t.get("EXT_clip_control");he?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),_t=he;let Bt=re;re=null,this.setClear(Bt)}},getReversed:function(){return _t},setTest:function(he){he?ne(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(he){Ut!==he&&!k&&(i.depthMask(he),Ut=he)},setFunc:function(he){if(_t&&(he=Pd[he]),Zt!==he){switch(he){case Bl:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case kl:i.depthFunc(i.LESS);break;case la:i.depthFunc(i.LEQUAL);break;case Gl:i.depthFunc(i.EQUAL);break;case Vl:i.depthFunc(i.GEQUAL);break;case Hl:i.depthFunc(i.GREATER);break;case Wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Zt=he}},setLocked:function(he){k=he},setClear:function(he){re!==he&&(re=he,_t&&(he=1-he),i.clearDepth(he))},reset:function(){k=!1,Ut=null,Zt=null,re=null,_t=!1}}}function s(){let k=!1,_t=null,Ut=null,Zt=null,re=null,he=null,$e=null,Bt=null,sn=null;return{setTest:function(Ne){k||(Ne?ne(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(Ne){_t!==Ne&&!k&&(i.stencilMask(Ne),_t=Ne)},setFunc:function(Ne,ue,fn){(Ut!==Ne||Zt!==ue||re!==fn)&&(i.stencilFunc(Ne,ue,fn),Ut=Ne,Zt=ue,re=fn)},setOp:function(Ne,ue,fn){(he!==Ne||$e!==ue||Bt!==fn)&&(i.stencilOp(Ne,ue,fn),he=Ne,$e=ue,Bt=fn)},setLocked:function(Ne){k=Ne},setClear:function(Ne){sn!==Ne&&(i.clearStencil(Ne),sn=Ne)},reset:function(){k=!1,_t=null,Ut=null,Zt=null,re=null,he=null,$e=null,Bt=null,sn=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,u={},f={},p={},m=new WeakMap,M=[],R=null,_=!1,v=null,L=null,N=null,P=null,U=null,b=null,y=null,I=new pn(0,0,0),q=0,F=!1,J=null,j=null,Y=null,st=null,ht=null,St=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,Lt=0,dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(Lt=parseFloat(/^WebGL (\d)/.exec(dt)[1]),ot=Lt>=1):dt.indexOf("OpenGL ES")!==-1&&(Lt=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),ot=Lt>=2);let ct=null,Kt={},ce=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),xt=new Gn().fromArray(ce),Yt=new Gn().fromArray(qe);function xe(k,_t,Ut,Zt){let re=new Uint8Array(4),he=i.createTexture();i.bindTexture(k,he),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<Ut;$e++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Zt,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(_t+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return he}let be={};be[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(la),te(!1),Ye(lu),ne(i.CULL_FACE),Ht(Ar);function ne(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Ve(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function zn(k,_t){return k===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===_t&&p[i.READ_FRAMEBUFFER]===_t?!1:(i.bindFramebuffer(i.FRAMEBUFFER,_t),p[i.DRAW_FRAMEBUFFER]=_t,p[i.READ_FRAMEBUFFER]=_t,!0):p[k]===_t?!1:(i.bindFramebuffer(k,_t),p[k]=_t,!0)}function Re(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),p[k]||null}function hn(k,_t){let Ut=M,Zt=!1;if(k){Ut=m.get(_t),Ut===void 0&&(Ut=[],m.set(_t,Ut));let re=k.textures;if(Ut.length!==re.length||Ut[0]!==i.COLOR_ATTACHMENT0){for(let he=0,$e=re.length;he<$e;he++)Ut[he]=i.COLOR_ATTACHMENT0+he;Ut.length=re.length,Zt=!0}}else Ut[0]!==i.BACK&&(Ut[0]=i.BACK,Zt=!0);Zt&&i.drawBuffers(Ut)}function xn(k){return R!==k?(i.useProgram(k),R=k,!0):!1}let Et={[Er]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};Et[ed]=i.MIN,Et[nd]=i.MAX;let $t={[id]:i.ZERO,[sd]:i.ONE,[rd]:i.SRC_COLOR,[fu]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[od]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[du]:i.ONE_MINUS_SRC_ALPHA,[hd]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function Ht(k,_t,Ut,Zt,re,he,$e,Bt,sn,Ne){if(k===Ar){_===!0&&(Ve(i.BLEND),_=!1);return}if(_===!1&&(ne(i.BLEND),_=!0),k!==Qf){if(k!==v||Ne!==F){if((L!==Er||U!==Er)&&(i.blendEquation(i.FUNC_ADD),L=Er,U=Er),Ne)switch(k){case wa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFunc(i.ONE,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",k);break}else switch(k){case wa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",k);break}N=null,P=null,b=null,y=null,I.set(0,0,0),q=0,v=k,F=Ne}return}re=re||_t,he=he||Ut,$e=$e||Zt,(_t!==L||re!==U)&&(i.blendEquationSeparate(Et[_t],Et[re]),L=_t,U=re),(Ut!==N||Zt!==P||he!==b||$e!==y)&&(i.blendFuncSeparate($t[Ut],$t[Zt],$t[he],$t[$e]),N=Ut,P=Zt,b=he,y=$e),(Bt.equals(I)===!1||sn!==q)&&(i.blendColor(Bt.r,Bt.g,Bt.b,sn),I.copy(Bt),q=sn),v=k,F=!1}function ye(k,_t){k.side===bi?Ve(i.CULL_FACE):ne(i.CULL_FACE);let Ut=k.side===Ri;_t&&(Ut=!Ut),te(Ut),k.blending===wa&&k.transparent===!1?Ht(Ar):Ht(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Zt=k.stencilWrite;o.setTest(Zt),Zt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),_n(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(k){J!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),J=k)}function Ye(k){k!==$f?(ne(i.CULL_FACE),k!==j&&(k===lu?i.cullFace(i.BACK):k===Jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),j=k}function Be(k){k!==Y&&(ot&&i.lineWidth(k),Y=k)}function _n(k,_t,Ut){k?(ne(i.POLYGON_OFFSET_FILL),(st!==_t||ht!==Ut)&&(st=_t,ht=Ut,a.getReversed()&&(_t=-_t,Ut=-Ut),i.polygonOffset(_t,Ut))):Ve(i.POLYGON_OFFSET_FILL)}function Sn(k){k?ne(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function En(k){k===void 0&&(k=i.TEXTURE0+St-1),ct!==k&&(i.activeTexture(k),ct=k)}function X(k,_t,Ut){Ut===void 0&&(ct===null?Ut=i.TEXTURE0+St-1:Ut=ct);let Zt=Kt[Ut];Zt===void 0&&(Zt={type:void 0,texture:void 0},Kt[Ut]=Zt),(Zt.type!==k||Zt.texture!==_t)&&(ct!==Ut&&(i.activeTexture(Ut),ct=Ut),i.bindTexture(k,_t||be[k]),Zt.type=k,Zt.texture=_t)}function ei(){let k=Kt[ct];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function mn(){try{i.compressedTexImage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function Hn(){try{i.texSubImage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function D(){try{i.texStorage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function w(){try{i.texStorage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function tt(){try{i.texImage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function Rt(){try{i.texImage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function Pt(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function Xt(k,_t){f[k]!==_t&&(i.pixelStorei(k,_t),f[k]=_t)}function Wt(k){xt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),xt.copy(k))}function bt(k){Yt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Yt.copy(k))}function wt(k,_t){let Ut=h.get(_t);Ut===void 0&&(Ut=new WeakMap,h.set(_t,Ut));let Zt=Ut.get(k);Zt===void 0&&(Zt=i.getUniformBlockIndex(_t,k.name),i.uniformBlockBinding(_t,Zt,Zt),Ut.set(k,Zt))}function Dt(k,_t,Ut){let re=h.get(_t).get(k);l[re]!==Ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,re,Ut),l[re]=Ut)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ct=null,Kt={},p={},l={},m=new WeakMap,M=[],R=null,_=!1,v=null,L=null,N=null,P=null,U=null,b=null,y=null,I=new pn(0,0,0),q=0,F=!1,J=null,j=null,Y=null,st=null,ht=null,xt.set(0,0,i.canvas.width,i.canvas.height),Yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:Ve,bindFramebuffer:zn,getBoundFramebuffer:Re,drawBuffers:hn,useProgram:xn,setBlending:Ht,setMaterial:ye,setFlipSided:te,setCullFace:Ye,setLineWidth:Be,setPolygonOffset:_n,setScissorTest:Sn,activeTexture:En,bindTexture:X,unbindTexture:ei,compressedTexImage2D:mn,compressedTexImage3D:Qe,texImage2D:tt,texImage3D:Rt,pixelStorei:Xt,getParameter:Pt,updateUBOMapping:wt,uniformBlockBinding:Dt,texStorage2D:D,texStorage3D:w,texSubImage2D:Gt,texSubImage3D:Hn,compressedTexSubImage2D:Le,compressedTexSubImage3D:pe,scissor:Wt,viewport:bt,reset:we}}function w1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Vt,u=new WeakMap,f=new Set,p,m=new WeakMap,M=new Set,R=new FinalizationRegistry(D=>M.delete(D)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,w){return _?new OffscreenCanvas(D,w):eo("canvas")}function L(D,w,tt){let Rt=1,Pt=pe(D);if((Pt.width>tt||Pt.height>tt)&&(Rt=tt/Math.max(Pt.width,Pt.height)),Rt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Xt=Math.floor(Rt*Pt.width),Wt=Math.floor(Rt*Pt.height);p===void 0&&(p=v(Xt,Wt));let bt=w?v(Xt,Wt):p;return bt.width=Xt,bt.height=Wt,bt.getContext("2d").drawImage(D,0,0,Xt,Wt),nn("WebGLRenderer: Texture has been resized from ("+Pt.width+"x"+Pt.height+") to ("+Xt+"x"+Wt+")."),bt}else return"data"in D&&nn("WebGLRenderer: Image in DataTexture is too big ("+Pt.width+"x"+Pt.height+")."),D;return D}function N(D){return D.type===Ji&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function P(D){i.generateMipmap(D)}function U(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,w,tt,Rt,Pt,Xt=!1){if(D!==null){if(i[D]!==void 0)return i[D];nn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Wt;Rt&&(Wt=t.get("EXT_texture_norm16"),Wt||nn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let bt=w;if(w===i.RED&&(tt===i.FLOAT&&(bt=i.R32F),tt===i.HALF_FLOAT&&(bt=i.R16F),tt===i.UNSIGNED_BYTE&&(bt=i.R8),tt===i.UNSIGNED_SHORT&&Wt&&(bt=Wt.R16_EXT),tt===i.SHORT&&Wt&&(bt=Wt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(bt=i.R8UI),tt===i.UNSIGNED_SHORT&&(bt=i.R16UI),tt===i.UNSIGNED_INT&&(bt=i.R32UI),tt===i.BYTE&&(bt=i.R8I),tt===i.SHORT&&(bt=i.R16I),tt===i.INT&&(bt=i.R32I)),w===i.RG&&(tt===i.FLOAT&&(bt=i.RG32F),tt===i.HALF_FLOAT&&(bt=i.RG16F),tt===i.UNSIGNED_BYTE&&(bt=i.RG8),tt===i.UNSIGNED_SHORT&&Wt&&(bt=Wt.RG16_EXT),tt===i.SHORT&&Wt&&(bt=Wt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(bt=i.RG8UI),tt===i.UNSIGNED_SHORT&&(bt=i.RG16UI),tt===i.UNSIGNED_INT&&(bt=i.RG32UI),tt===i.BYTE&&(bt=i.RG8I),tt===i.SHORT&&(bt=i.RG16I),tt===i.INT&&(bt=i.RG32I)),w===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(bt=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(bt=i.RGB16UI),tt===i.UNSIGNED_INT&&(bt=i.RGB32UI),tt===i.BYTE&&(bt=i.RGB8I),tt===i.SHORT&&(bt=i.RGB16I),tt===i.INT&&(bt=i.RGB32I)),w===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(bt=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(bt=i.RGBA16UI),tt===i.UNSIGNED_INT&&(bt=i.RGBA32UI),tt===i.BYTE&&(bt=i.RGBA8I),tt===i.SHORT&&(bt=i.RGBA16I),tt===i.INT&&(bt=i.RGBA32I)),w===i.RGB&&(tt===i.UNSIGNED_SHORT&&Wt&&(bt=Wt.RGB16_EXT),tt===i.SHORT&&Wt&&(bt=Wt.RGB16_SNORM_EXT),tt===i.UNSIGNED_INT_5_9_9_9_REV&&(bt=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(bt=i.R11F_G11F_B10F)),w===i.RGBA){let wt=Xt?to:In.getTransfer(Pt);tt===i.FLOAT&&(bt=i.RGBA32F),tt===i.HALF_FLOAT&&(bt=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(bt=wt===Bn?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT&&Wt&&(bt=Wt.RGBA16_EXT),tt===i.SHORT&&Wt&&(bt=Wt.RGBA16_SNORM_EXT),tt===i.UNSIGNED_SHORT_4_4_4_4&&(bt=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(bt=i.RGB5_A1)}return(bt===i.R16F||bt===i.R32F||bt===i.RG16F||bt===i.RG32F||bt===i.RGBA16F||bt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),bt}function y(D,w){let tt;return D?w===null||w===ds||w===Cr?tt=i.DEPTH24_STENCIL8:w===Ji?tt=i.DEPTH32F_STENCIL8:w===Ta&&(tt=i.DEPTH24_STENCIL8,nn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ds||w===Cr?tt=i.DEPTH_COMPONENT24:w===Ji?tt=i.DEPTH_COMPONENT32F:w===Ta&&(tt=i.DEPTH_COMPONENT16),tt}function I(D,w){return N(D)===!0||D.isFramebufferTexture&&D.minFilter!==si&&D.minFilter!==Ti?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function q(D){let w=new WeakRef(D);n.get(D).__ref=w,M.add(w),R.register(D,w,w)}function F(D){let w=n.get(D).__ref;w!==void 0&&(M.delete(w),R.unregister(w))}function J(D){Y(D.target)}function j(D){st(D.target)}function Y(D){D.removeEventListener("dispose",J),F(D),St(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&f.delete(D)}function st(D){D.removeEventListener("dispose",j),F(D),Lt(D)}function ht(){for(let D of M){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?st(w):Y(w))}M.clear(),f.clear()}function St(D){let w=n.get(D);if(w.__webglInit===void 0)return;let tt=D.source,Rt=m.get(tt);if(Rt){let Pt=Rt[w.__cacheKey];Pt.usedTimes--,Pt.usedTimes===0&&ot(D),Object.keys(Rt).length===0&&m.delete(tt)}n.remove(D)}function ot(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let tt=D.source,Rt=m.get(tt);delete Rt[w.__cacheKey],a.memory.textures--}function Lt(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let tt=D.depthTexture;if(tt&&tt.renderTarget===D&&Y(tt),D.isWebGLCubeRenderTarget)for(let Pt=0;Pt<6;Pt++){if(Array.isArray(w.__webglFramebuffer[Pt]))for(let Xt=0;Xt<w.__webglFramebuffer[Pt].length;Xt++)i.deleteFramebuffer(w.__webglFramebuffer[Pt][Xt]);else i.deleteFramebuffer(w.__webglFramebuffer[Pt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Pt])}else{if(Array.isArray(w.__webglFramebuffer))for(let Pt=0;Pt<w.__webglFramebuffer.length;Pt++)i.deleteFramebuffer(w.__webglFramebuffer[Pt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Pt=0;Pt<w.__webglColorRenderbuffer.length;Pt++)w.__webglColorRenderbuffer[Pt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Pt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Rt=D.textures;for(let Pt=0,Xt=Rt.length;Pt<Xt;Pt++){let Wt=n.get(Rt[Pt]);Wt.__webglTexture&&(i.deleteTexture(Wt.__webglTexture),a.memory.textures--),n.remove(Rt[Pt])}n.remove(D)}let dt=0;function ct(){dt=0}function Kt(){return dt}function ce(D){dt=D}function qe(){let D=dt;return D>=s.maxTextures&&nn("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),dt+=1,D}function xt(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function Yt(D,w){let tt=n.get(D);if(D.isVideoTexture&&Hn(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&tt.__version!==D.version){let Rt=D.image;if(Rt===null)nn("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)nn("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(tt,D,w);return}}else D.isExternalTexture&&(tt.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+w)}function xe(D,w){let tt=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&tt.__version!==D.version){Ht(tt,D,w);return}else D.isExternalTexture&&(tt.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+w)}function be(D,w){let tt=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&tt.__version!==D.version){Ht(tt,D,w);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+w)}function ne(D,w){let tt=n.get(D);if(D.version>0&&tt.__version!==D.version){ye(tt,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+w)}let Ve={[ca]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[Xl]:i.MIRRORED_REPEAT},zn={[si]:i.NEAREST,[Mc]:i.NEAREST_MIPMAP_NEAREST,[Mu]:i.NEAREST_MIPMAP_LINEAR,[Ti]:i.LINEAR,[_d]:i.LINEAR_MIPMAP_NEAREST,[Rr]:i.LINEAR_MIPMAP_LINEAR},Re={[Sd]:i.NEVER,[Pu]:i.ALWAYS,[bd]:i.LESS,[Ru]:i.LEQUAL,[wd]:i.EQUAL,[Cu]:i.GEQUAL,[Td]:i.GREATER,[Ad]:i.NOTEQUAL};function hn(D,w){let tt=w.magFilter,Rt=w.minFilter;if(w.type===Ji&&w.format!==Ss&&w.format!==Cs&&t.has("OES_texture_float_linear")===!1&&((tt!==si||Rt!==si&&Rt!==Mc)&&Ms("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=si,Rt=Rt!==si&&Rt!==Ti&&w.mipmaps.length>0?Mc:si),i.texParameteri(D,i.TEXTURE_WRAP_S,Ve[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Ve[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Ve[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,zn[tt]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,zn[Rt]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Re[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===si||w.minFilter!==Mu&&w.minFilter!==Rr||w.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function xn(D,w){let tt=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",J),q(w));let Rt=w.source,Pt=m.get(Rt);Pt===void 0&&(Pt={},m.set(Rt,Pt));let Xt=xt(w);if(Xt!==D.__cacheKey){Pt[Xt]===void 0&&(Pt[Xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,tt=!0),Pt[Xt].usedTimes++;let Wt=Pt[D.__cacheKey];Wt!==void 0&&(Pt[D.__cacheKey].usedTimes--,Wt.usedTimes===0&&ot(w)),D.__cacheKey=Xt,D.__webglTexture=Pt[Xt].texture}return tt}function Et(D,w,tt){return Math.floor(Math.floor(D/tt)/w)}function $t(D,w,tt,Rt){let Xt=D.updateRanges;if(Xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,tt,Rt,w.data);else{Xt.sort((we,k)=>we.start-k.start);let Wt=0;for(let we=1;we<Xt.length;we++){let k=Xt[Wt],_t=Xt[we],Ut=k.start+k.count,Zt=Et(_t.start,w.width,4),re=Et(k.start,w.width,4);_t.start<=Ut+1&&Zt===re&&Et(_t.start+_t.count-1,w.width,4)===Zt?k.count=Math.max(k.count,_t.start+_t.count-k.start):(++Wt,Xt[Wt]=_t)}Xt.length=Wt+1;let bt=e.getParameter(i.UNPACK_ROW_LENGTH),wt=e.getParameter(i.UNPACK_SKIP_PIXELS),Dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let we=0,k=Xt.length;we<k;we++){let _t=Xt[we],Ut=Math.floor(_t.start/4),Zt=Math.ceil(_t.count/4),re=Ut%w.width,he=Math.floor(Ut/w.width),$e=Zt,Bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,re),e.pixelStorei(i.UNPACK_SKIP_ROWS,he),e.texSubImage2D(i.TEXTURE_2D,0,re,he,$e,Bt,tt,Rt,w.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,bt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function Ht(D,w,tt){let Rt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Rt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Rt=i.TEXTURE_3D);let Pt=xn(D,w),Xt=w.source;e.bindTexture(Rt,D.__webglTexture,i.TEXTURE0+tt);let Wt=n.get(Xt);if(Xt.version!==Wt.__version||Pt===!0){if(e.activeTexture(i.TEXTURE0+tt),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Bt=In.getPrimaries(In.workingColorSpace),sn=w.colorSpace===Hs?null:In.getPrimaries(w.colorSpace),Ne=w.colorSpace===Hs||Bt===sn?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let wt=L(w.image,!1,s.maxTextureSize);wt=Le(w,wt);let Dt=r.convert(w.format,w.colorSpace),we=r.convert(w.type),k=b(w.internalFormat,Dt,we,w.normalized,w.colorSpace,w.isVideoTexture);hn(Rt,w);let _t,Ut=w.mipmaps,Zt=w.isVideoTexture!==!0,re=Wt.__version===void 0||Pt===!0,he=Xt.dataReady,$e=I(w,wt);if(w.isDepthTexture)k=y(w.format===Cs,w.type),re&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,k,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,k,wt.width,wt.height,0,Dt,we,null));else if(w.isDataTexture)if(Ut.length>0){Zt&&re&&e.texStorage2D(i.TEXTURE_2D,$e,k,Ut[0].width,Ut[0].height);for(let Bt=0,sn=Ut.length;Bt<sn;Bt++)_t=Ut[Bt],Zt?he&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,_t.width,_t.height,Dt,we,_t.data):e.texImage2D(i.TEXTURE_2D,Bt,k,_t.width,_t.height,0,Dt,we,_t.data);w.generateMipmaps=!1}else Zt?(re&&e.texStorage2D(i.TEXTURE_2D,$e,k,wt.width,wt.height),he&&$t(w,wt,Dt,we)):e.texImage2D(i.TEXTURE_2D,0,k,wt.width,wt.height,0,Dt,we,wt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Zt&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$e,k,Ut[0].width,Ut[0].height,wt.depth);for(let Bt=0,sn=Ut.length;Bt<sn;Bt++)if(_t=Ut[Bt],w.format!==ms)if(Dt!==null)if(Zt){if(he)if(w.layerUpdates.size>0){let Ne=Ou(_t.width,_t.height,w.format,w.type);for(let ue of w.layerUpdates){let fn=_t.data.subarray(ue*Ne/_t.data.BYTES_PER_ELEMENT,(ue+1)*Ne/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,ue,_t.width,_t.height,1,Dt,fn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,_t.width,_t.height,wt.depth,Dt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Bt,k,_t.width,_t.height,wt.depth,0,_t.data,0,0);else nn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?he&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,_t.width,_t.height,wt.depth,Dt,we,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Bt,k,_t.width,_t.height,wt.depth,0,Dt,we,_t.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Zt&&re&&e.texStorage2D(i.TEXTURE_2D,$e,k,Ut[0].width,Ut[0].height);for(let Bt=0,sn=Ut.length;Bt<sn;Bt++)_t=Ut[Bt],w.format!==ms?Dt!==null?Zt?he&&e.compressedTexSubImage2D(i.TEXTURE_2D,Bt,0,0,_t.width,_t.height,Dt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,Bt,k,_t.width,_t.height,0,_t.data):nn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?he&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,_t.width,_t.height,Dt,we,_t.data):e.texImage2D(i.TEXTURE_2D,Bt,k,_t.width,_t.height,0,Dt,we,_t.data)}else if(w.isDataArrayTexture)if(Zt){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$e,k,wt.width,wt.height,wt.depth),he)if(w.layerUpdates.size>0){let Bt=Ou(wt.width,wt.height,w.format,w.type);for(let sn of w.layerUpdates){let Ne=wt.data.subarray(sn*Bt/wt.data.BYTES_PER_ELEMENT,(sn+1)*Bt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,sn,wt.width,wt.height,1,Dt,we,Ne)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Dt,we,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,wt.width,wt.height,wt.depth,0,Dt,we,wt.data);else if(w.isData3DTexture)Zt?(re&&e.texStorage3D(i.TEXTURE_3D,$e,k,wt.width,wt.height,wt.depth),he&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Dt,we,wt.data)):e.texImage3D(i.TEXTURE_3D,0,k,wt.width,wt.height,wt.depth,0,Dt,we,wt.data);else if(w.isFramebufferTexture){if(re)if(Zt)e.texStorage2D(i.TEXTURE_2D,$e,k,wt.width,wt.height);else{let Bt=wt.width,sn=wt.height;for(let Ne=0;Ne<$e;Ne++)e.texImage2D(i.TEXTURE_2D,Ne,k,Bt,sn,0,Dt,we,null),Bt>>=1,sn>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Bt=i.canvas;if(Bt.getAttribute("content")!=="drawable"&&Bt.setAttribute("content","drawable"),wt.hasAttribute("drawable")||wt.setAttribute("drawable",""),wt.parentNode!==Bt){Bt.appendChild(wt),f.add(w),Bt.onpaint=fn=>{let Yn=fn.changedElements;for(let Vi of f)Yn.includes(Vi.image)&&(Vi.needsUpdate=!0)},Bt.requestPaint();return}let sn;try{sn=Bt.getElementImageDefaultSize(wt)}catch(fn){if(fn.name!=="InvalidStateError")throw fn;Bt.requestPaint();return}let Ne=Math.ceil(sn.width),ue=Math.ceil(sn.height);if(Ne===0||ue===0)return;(re||D.__width!==Ne||D.__height!==ue)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ne,ue,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ne,D.__height=ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,wt,{width:Ne,height:ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(Zt&&re){let Bt=pe(Ut[0]);e.texStorage2D(i.TEXTURE_2D,$e,k,Bt.width,Bt.height)}for(let Bt=0,sn=Ut.length;Bt<sn;Bt++)_t=Ut[Bt],Zt?he&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,Dt,we,_t):e.texImage2D(i.TEXTURE_2D,Bt,k,Dt,we,_t);w.generateMipmaps=!1}else if(Zt){if(re){let Bt=pe(wt);e.texStorage2D(i.TEXTURE_2D,$e,k,Bt.width,Bt.height)}he&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,we,wt)}else e.texImage2D(i.TEXTURE_2D,0,k,Dt,we,wt);N(w)&&w.mipmapsAutoUpdate===!0&&P(Rt),Wt.__version=Xt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ye(D,w,tt){if(w.image.length!==6)return;let Rt=xn(D,w),Pt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+tt);let Xt=n.get(Pt);if(Pt.version!==Xt.__version||Rt===!0){e.activeTexture(i.TEXTURE0+tt);let Wt=In.getPrimaries(In.workingColorSpace),bt=w.colorSpace===Hs?null:In.getPrimaries(w.colorSpace),wt=w.colorSpace===Hs||Wt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Dt=w.isCompressedTexture||w.image[0].isCompressedTexture,we=w.image[0]&&w.image[0].isDataTexture,k=[];for(let ue=0;ue<6;ue++)!Dt&&!we?k[ue]=L(w.image[ue],!0,s.maxCubemapSize):k[ue]=we?w.image[ue].image:w.image[ue],k[ue]=Le(w,k[ue]);let _t=k[0],Ut=r.convert(w.format,w.colorSpace),Zt=r.convert(w.type),re=b(w.internalFormat,Ut,Zt,w.normalized,w.colorSpace),he=w.isVideoTexture!==!0,$e=Xt.__version===void 0||Rt===!0,Bt=Pt.dataReady,sn=I(w,_t);hn(i.TEXTURE_CUBE_MAP,w);let Ne;if(w.isDepthTexture){if(re=y(w.format===Cs,w.type),$e)if(he)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,re,_t.width,_t.height);else for(let ue=0;ue<6;ue++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,re,_t.width,_t.height,0,Ut,Zt,null)}else if(Dt){he&&$e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,sn,re,_t.width,_t.height);for(let ue=0;ue<6;ue++){Ne=k[ue].mipmaps;for(let fn=0;fn<Ne.length;fn++){let Yn=Ne[fn];w.format!==ms?Ut!==null?he?Bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fn,0,0,Yn.width,Yn.height,Ut,Yn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fn,re,Yn.width,Yn.height,0,Yn.data):nn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fn,0,0,Yn.width,Yn.height,Ut,Zt,Yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fn,re,Yn.width,Yn.height,0,Ut,Zt,Yn.data)}}}else{if(Ne=w.mipmaps,he&&$e){Ne.length>0&&sn++;let ue=pe(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,sn,re,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(we){he?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,k[ue].width,k[ue].height,Ut,Zt,k[ue].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,re,k[ue].width,k[ue].height,0,Ut,Zt,k[ue].data);for(let fn=0;fn<Ne.length;fn++){let Vi=Ne[fn].image[ue].image;he?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fn+1,0,0,Vi.width,Vi.height,Ut,Zt,Vi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fn+1,re,Vi.width,Vi.height,0,Ut,Zt,Vi.data)}}else{he?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ut,Zt,k[ue]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,re,Ut,Zt,k[ue]);for(let fn=0;fn<Ne.length;fn++){let Yn=Ne[fn];he?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fn+1,0,0,Ut,Zt,Yn.image[ue]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fn+1,re,Ut,Zt,Yn.image[ue])}}}N(w)&&w.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),Xt.__version=Pt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function te(D,w,tt,Rt,Pt,Xt){let Wt=r.convert(tt.format,tt.colorSpace),bt=r.convert(tt.type),wt=b(tt.internalFormat,Wt,bt,tt.normalized,tt.colorSpace),Dt=n.get(w),we=n.get(tt);if(we.__renderTarget=w,!Dt.__hasExternalTextures){let k=Math.max(1,w.width>>Xt),_t=Math.max(1,w.height>>Xt);Pt===i.TEXTURE_3D||Pt===i.TEXTURE_2D_ARRAY?e.texImage3D(Pt,Xt,wt,k,_t,w.depth,0,Wt,bt,null):e.texImage2D(Pt,Xt,wt,k,_t,0,Wt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Gt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,Pt,we.__webglTexture,0,Qe(w)):(Pt===i.TEXTURE_2D||Pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Rt,Pt,we.__webglTexture,Xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(D,w,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let Rt=w.depthTexture,Pt=Rt&&Rt.isDepthTexture?Rt.type:null,Xt=y(w.stencilBuffer,Pt),Wt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Gt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(w),Xt,w.width,w.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(w),Xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Xt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Wt,i.RENDERBUFFER,D)}else{let Rt=w.textures;for(let Pt=0;Pt<Rt.length;Pt++){let Xt=Rt[Pt],Wt=r.convert(Xt.format,Xt.colorSpace),bt=r.convert(Xt.type),wt=b(Xt.internalFormat,Wt,bt,Xt.normalized,Xt.colorSpace);Gt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(w),wt,w.width,w.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(w),wt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,wt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(D,w,tt){let Rt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Pt=n.get(w.depthTexture);Pt.__renderTarget=w;let Xt=Rt?w.depthTexture.image[0]:w.depthTexture.image;(!Pt.__webglTexture||Xt.width!==w.width||Xt.height!==w.height)&&(Xt.width=w.width,Xt.height=w.height,w.depthTexture.needsUpdate=!0),Rt?ne(w.depthTexture,0):Yt(w.depthTexture,0);let Wt=Pt.__webglTexture,bt=Qe(w),wt=Rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+tt:i.TEXTURE_2D,Dt=w.depthTexture.format===Cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ss)Gt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,wt,Wt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,wt,Wt,0);else if(w.depthTexture.format===Cs)Gt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,wt,Wt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,wt,Wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(D){let w=n.get(D),tt=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let Rt=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Rt){let Pt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Rt.removeEventListener("dispose",Pt)};Rt.addEventListener("dispose",Pt),w.__depthDisposeCallback=Pt}w.__boundDepthTexture=Rt}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(tt)for(let Rt=0;Rt<6;Rt++)Be(w.__webglFramebuffer[Rt],D,Rt);else D.texture.mipmaps.length>0?Be(w.__webglFramebuffer[0],D,0):Be(w.__webglFramebuffer,D,0);else if(tt){w.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Rt]),w.__webglDepthbuffer[Rt]===void 0)w.__webglDepthbuffer[Rt]=i.createRenderbuffer(),Ye(w.__webglDepthbuffer[Rt],D,!1);else{let Pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=w.__webglDepthbuffer[Rt];i.bindRenderbuffer(i.RENDERBUFFER,Xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,Xt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ye(w.__webglDepthbuffer,D,!1);else{let Pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,Xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(D,w,tt){let Rt=n.get(D);w!==void 0&&te(Rt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&_n(D)}function En(D){let w=D.texture,tt=n.get(D),Rt=n.get(w);D.addEventListener("dispose",j),q(D);let Pt=D.textures,Xt=D.isWebGLCubeRenderTarget===!0,Wt=Pt.length>1;if(Wt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture()),Rt.__version=w.version,a.memory.textures++),Xt){tt.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(w.mipmaps.length>0){tt.__webglFramebuffer[bt]=[];for(let wt=0;wt<w.mipmaps.length;wt++)tt.__webglFramebuffer[bt][wt]=i.createFramebuffer()}else tt.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){tt.__webglFramebuffer=[];for(let bt=0;bt<w.mipmaps.length;bt++)tt.__webglFramebuffer[bt]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Wt)for(let bt=0,wt=Pt.length;bt<wt;bt++){let Dt=n.get(Pt[bt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Gt(D)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let bt=0;bt<Pt.length;bt++){let wt=Pt[bt];tt.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[bt]);let Dt=r.convert(wt.format,wt.colorSpace),we=r.convert(wt.type),k=b(wt.internalFormat,Dt,we,wt.normalized,wt.colorSpace,D.isXRRenderTarget===!0),_t=Qe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,k,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(tt.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Xt){e.bindTexture(i.TEXTURE_CUBE_MAP,Rt.__webglTexture),hn(i.TEXTURE_CUBE_MAP,w);for(let bt=0;bt<6;bt++)if(w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)te(tt.__webglFramebuffer[bt][wt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,wt);else te(tt.__webglFramebuffer[bt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);N(w)?P(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Wt){for(let bt=0,wt=Pt.length;bt<wt;bt++){let Dt=Pt[bt],we=n.get(Dt),k=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(k=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,we.__webglTexture),hn(k,Dt),te(tt.__webglFramebuffer,D,Dt,i.COLOR_ATTACHMENT0+bt,k,0),N(Dt)&&P(k)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(bt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,Rt.__webglTexture),hn(bt,w),w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)te(tt.__webglFramebuffer[wt],D,w,i.COLOR_ATTACHMENT0,bt,wt);else te(tt.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,bt,0);N(w)?P(bt):w.mipmaps.length>0&&i.texParameteri(bt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&_n(D)}function X(D){let w=D.textures;for(let tt=0,Rt=w.length;tt<Rt;tt++){let Pt=w[tt];if(N(Pt)&&Pt.mipmapsAutoUpdate===!0){let Xt=U(D),Wt=n.get(Pt).__webglTexture;e.bindTexture(Xt,Wt),P(Xt),e.unbindTexture()}}}let ei=[];function mn(D){if(D.samples>0){if(Gt(D)===!1){let w=D.textures,tt=D.width,Rt=D.height,Pt=i.COLOR_BUFFER_BIT,Xt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=n.get(D),bt=w.length>1;if(bt)for(let Dt=0;Dt<w.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Dt=0;Dt<w.length;Dt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Pt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Pt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[Dt]);let we=n.get(w[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,tt,Rt,0,0,tt,Rt,Pt,i.NEAREST),l===!0&&(ei.length=0,ei.push(i.COLOR_ATTACHMENT0+Dt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ei.push(Xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ei))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Dt=0;Dt<w.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[Dt]);let we=n.get(w[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,we,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Qe(D){return Math.min(s.maxSamples,D.samples)}function Gt(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Hn(D){let w=a.render.frame;u.get(D)!==w&&(u.set(D,w),D.update())}function Le(D,w){let tt=D.colorSpace,Rt=D.format,Pt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||tt!==ja&&tt!==Hs&&(In.getTransfer(tt)===Bn?(Rt!==ms||Pt!==ki)&&nn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",tt)),w}function pe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=qe,this.resetTextureUnits=ct,this.getTextureUnits=Kt,this.setTextureUnits=ce,this.setTexture2D=Yt,this.setTexture2DArray=xe,this.setTexture3D=be,this.setTextureCube=ne,this.rebindTextures=Sn,this.setupRenderTarget=En,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=mn,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Gt,this.dispose=ht}function T1(i,t){function e(n,s=Hs){let r,a=In.getTransfer(s);if(n===ki)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Su)return i.BYTE;if(n===bu)return i.SHORT;if(n===Ta)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===Ji)return i.FLOAT;if(n===ps)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Eu)return i.RGB;if(n===ms)return i.RGBA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===sr)return i.RG;if(n===Ec)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===No||n===Uo||n===Fo||n===Oo)if(a===Bn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bo||n===Bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Nc)return a===Bn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fc)return r.COMPRESSED_R11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return r.COMPRESSED_RG11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===kc||n===Gc||n===Vc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===$c||n===Jc||n===Kc||n===Qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return a===Bn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jc||n===th||n===eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jc)return a===Bn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ih||n===zo||n===sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ss({vertexShader:A1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qn(new br(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends bs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,f=null,p=null,m=null,M=null,R=typeof XRWebGLBinding<"u",_=new Yu,v={},L=e.getContextAttributes(),N=null,P=null,U=[],b=[],y=new Vt,I=null,q=null,F=new Ui;F.viewport=new Gn;let J=new Ui;J.viewport=new Gn;let j=[F,J],Y=new vc,st=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xt){let Yt=U[xt];return Yt===void 0&&(Yt=new pa,U[xt]=Yt),Yt.getTargetRaySpace()},this.getControllerGrip=function(xt){let Yt=U[xt];return Yt===void 0&&(Yt=new pa,U[xt]=Yt),Yt.getGripSpace()},this.getHand=function(xt){let Yt=U[xt];return Yt===void 0&&(Yt=new pa,U[xt]=Yt),Yt.getHandSpace()};function St(xt){let Yt=b.indexOf(xt.inputSource);if(Yt===-1)return;let xe=U[Yt];xe!==void 0&&(xe.update(xt.inputSource,xt.frame,h||a),xe.dispatchEvent({type:xt.type,data:xt.inputSource}))}function ot(){s.removeEventListener("select",St),s.removeEventListener("selectstart",St),s.removeEventListener("selectend",St),s.removeEventListener("squeeze",St),s.removeEventListener("squeezestart",St),s.removeEventListener("squeezeend",St),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",Lt);for(let xt=0;xt<U.length;xt++){let Yt=b[xt];Yt!==null&&(b[xt]=null,U[xt].disconnect(Yt))}st=null,ht=null,_.reset();for(let xt in v)delete v[xt];if(t.setRenderTarget(N),m=null,p=null,f=null,s=null,P=null,qe.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(y.width,y.height,!1),q!==null){let xt=q.camera;xt.fov=q.fov,xt.zoom=q.zoom,xt.updateProjectionMatrix(),q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xt){r=xt,n.isPresenting===!0&&nn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xt){o=xt,n.isPresenting===!0&&nn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(xt){h=xt},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&R&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(xt){if(s=xt,s!==null){if(N=t.getRenderTarget(),s.addEventListener("select",St),s.addEventListener("selectstart",St),s.addEventListener("selectend",St),s.addEventListener("squeeze",St),s.addEventListener("squeezestart",St),s.addEventListener("squeezeend",St),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",Lt),L.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(y),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,be=null,ne=null;L.depth&&(ne=L.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xe=L.stencil?Cs:Ss,be=L.stencil?Cr:ds);let Ve={colorFormat:e.RGBA8,depthFormat:ne,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Ve),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),P=new qi(p.textureWidth,p.textureHeight,{format:ms,type:ki,depthTexture:new Gs(p.textureWidth,p.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:L.stencil,colorSpace:t.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let xe={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,xe),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),P=new qi(m.framebufferWidth,m.framebufferHeight,{format:ms,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Lt(xt){for(let Yt=0;Yt<xt.removed.length;Yt++){let xe=xt.removed[Yt],be=b.indexOf(xe);be>=0&&(b[be]=null,U[be].disconnect(xe))}for(let Yt=0;Yt<xt.added.length;Yt++){let xe=xt.added[Yt],be=b.indexOf(xe);if(be===-1){for(let Ve=0;Ve<U.length;Ve++)if(Ve>=b.length){b.push(xe),be=Ve;break}else if(b[Ve]===null){b[Ve]=xe,be=Ve;break}if(be===-1)break}let ne=U[be];ne&&ne.connect(xe)}}function dt(xt,Yt){Yt===null?xt.matrixWorld.copy(xt.matrix):xt.matrixWorld.multiplyMatrices(Yt.matrixWorld,xt.matrix),xt.matrixWorldInverse.copy(xt.matrixWorld).invert()}this.updateCamera=function(xt){if(s===null)return;let Yt=xt.near,xe=xt.far;_.texture!==null&&(_.depthNear>0&&(Yt=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),Y.near=J.near=F.near=Yt,Y.far=J.far=F.far=xe,(st!==Y.near||ht!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),st=Y.near,ht=Y.far),Y.layers.mask=xt.layers.mask|6,F.layers.mask=Y.layers.mask&-5,J.layers.mask=Y.layers.mask&-3;let be=xt.parent,ne=Y.cameras;dt(Y,be);for(let Ve=0;Ve<ne.length;Ve++)dt(ne[Ve],be);Y.projectionMatrix.copy(F.projectionMatrix),Y.projectionMatrixInverse.copy(F.projectionMatrixInverse),q===null&&xt.isPerspectiveCamera&&(q={camera:xt,fov:xt.fov,zoom:xt.zoom}),ct(xt,Y,be)};function ct(xt,Yt,xe){xe===null?xt.matrix.copy(Yt.matrixWorld):(xt.matrix.copy(xe.matrixWorld),xt.matrix.invert(),xt.matrix.multiply(Yt.matrixWorld)),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.updateMatrixWorld(!0),xt.projectionMatrix.copy(Yt.projectionMatrix),xt.projectionMatrixInverse.copy(Yt.projectionMatrixInverse),xt.isPerspectiveCamera&&(xt.fov=Yl*2*Math.atan(1/xt.projectionMatrix.elements[5]),xt.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(xt){l=xt,p!==null&&(p.fixedFoveation=xt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=xt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(Y)},this.getCameraTexture=function(xt){return v[xt]};let Kt=null;function ce(xt,Yt){if(u=Yt.getViewerPose(h||a),M=Yt,u!==null){let xe=u.views;m!==null&&(t.setRenderTargetFramebuffer(P,m.framebuffer),t.setRenderTarget(P));let be=!1;xe.length!==Y.cameras.length&&(Y.cameras.length=0,be=!0);for(let Re=0;Re<xe.length;Re++){let hn=xe[Re],xn=null;if(m!==null)xn=m.getViewport(hn);else{let $t=f.getViewSubImage(p,hn);xn=$t.viewport,Re===0&&(t.setRenderTargetTextures(P,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(P))}let Et=j[Re];Et===void 0&&(Et=new Ui,Et.layers.enable(Re),Et.viewport=new Gn,j[Re]=Et),Et.matrix.fromArray(hn.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(hn.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(xn.x,xn.y,xn.width,xn.height),Re===0&&(Y.matrix.copy(Et.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),be===!0&&Y.cameras.push(Et)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){f=n.getBinding();let Re=f.getDepthInformation(xe[0]);Re&&Re.isValid&&Re.texture&&_.init(Re,s.renderState)}if(ne&&ne.includes("camera-access")&&R){t.state.unbindTexture(),f=n.getBinding();for(let Re=0;Re<xe.length;Re++){let hn=xe[Re].camera;if(hn){let xn=v[hn];xn||(xn=new po,v[hn]=xn);let Et=f.getCameraImage(hn);xn.sourceTexture=Et}}}}for(let xe=0;xe<U.length;xe++){let be=b[xe],ne=U[xe];be!==null&&ne!==void 0&&ne.update(be,Yt,h||a)}Kt&&Kt(xt,Yt),Yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Yt}),M=null}let qe=new cp;qe.setAnimationLoop(ce),this.setAnimationLoop=function(xt){Kt=xt},this.dispose=function(){}}},R1=new bn,vp=new on;vp.set(-1,0,0,0,1,0,0,0,1);function C1(i,t){function e(_,v){_.matrixAutoUpdate===!0&&_.updateMatrix(),v.value.copy(_.matrix)}function n(_,v){v.color.getRGB(_.fogColor.value,Nu(i)),v.isFog?(_.fogNear.value=v.near,_.fogFar.value=v.far):v.isFogExp2&&(_.fogDensity.value=v.density)}function s(_,v,L,N,P){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(_,v):v.isMeshLambertMaterial?(r(_,v),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(_,v),f(_,v)):v.isMeshPhongMaterial?(r(_,v),u(_,v),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(_,v),p(_,v),v.isMeshPhysicalMaterial&&m(_,v,P)):v.isMeshMatcapMaterial?(r(_,v),M(_,v)):v.isMeshDepthMaterial?r(_,v):v.isMeshDistanceMaterial?(r(_,v),R(_,v)):v.isMeshNormalMaterial?r(_,v):v.isLineBasicMaterial?(a(_,v),v.isLineDashedMaterial&&o(_,v)):v.isPointsMaterial?l(_,v,L,N):v.isSpriteMaterial?h(_,v):v.isShadowMaterial?(_.color.value.copy(v.color),_.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(_,v){_.opacity.value=v.opacity,v.color&&_.diffuse.value.copy(v.color),v.emissive&&_.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(_.map.value=v.map,e(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,e(v.alphaMap,_.alphaMapTransform)),v.bumpMap&&(_.bumpMap.value=v.bumpMap,e(v.bumpMap,_.bumpMapTransform),_.bumpScale.value=v.bumpScale,v.side===Ri&&(_.bumpScale.value*=-1)),v.normalMap&&(_.normalMap.value=v.normalMap,e(v.normalMap,_.normalMapTransform),_.normalScale.value.copy(v.normalScale),v.side===Ri&&_.normalScale.value.negate()),v.displacementMap&&(_.displacementMap.value=v.displacementMap,e(v.displacementMap,_.displacementMapTransform),_.displacementScale.value=v.displacementScale,_.displacementBias.value=v.displacementBias),v.emissiveMap&&(_.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,_.emissiveMapTransform)),v.specularMap&&(_.specularMap.value=v.specularMap,e(v.specularMap,_.specularMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest);let L=t.get(v),N=L.envMap,P=L.envMapRotation;N&&(_.envMap.value=N,_.envMapRotation.value.setFromMatrix4(R1.makeRotationFromEuler(P)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(vp),_.reflectivity.value=v.reflectivity,_.ior.value=v.ior,_.refractionRatio.value=v.refractionRatio),v.lightMap&&(_.lightMap.value=v.lightMap,_.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,_.lightMapTransform)),v.aoMap&&(_.aoMap.value=v.aoMap,_.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,_.aoMapTransform))}function a(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,v.map&&(_.map.value=v.map,e(v.map,_.mapTransform))}function o(_,v){_.dashSize.value=v.dashSize,_.totalSize.value=v.dashSize+v.gapSize,_.scale.value=v.scale}function l(_,v,L,N){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.size.value=v.size*L,_.scale.value=N*.5,v.map&&(_.map.value=v.map,e(v.map,_.uvTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,e(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function h(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.rotation.value=v.rotation,v.map&&(_.map.value=v.map,e(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,e(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function u(_,v){_.specular.value.copy(v.specular),_.shininess.value=Math.max(v.shininess,1e-4)}function f(_,v){v.gradientMap&&(_.gradientMap.value=v.gradientMap)}function p(_,v){_.metalness.value=v.metalness,v.metalnessMap&&(_.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,_.metalnessMapTransform)),_.roughness.value=v.roughness,v.roughnessMap&&(_.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,_.roughnessMapTransform)),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)}function m(_,v,L){_.ior.value=v.ior,v.diffuseRoughness>0&&(_.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),v.sheen>0&&(_.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),_.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(_.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,_.sheenColorMapTransform)),v.sheenRoughnessMap&&(_.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,_.sheenRoughnessMapTransform))),v.clearcoat>0&&(_.clearcoat.value=v.clearcoat,_.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(_.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,_.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(_.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Ri&&_.clearcoatNormalScale.value.negate())),v.dispersion>0&&(_.dispersion.value=v.dispersion),v.retroreflectivity>0&&(_.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(_.iridescence.value=v.iridescence,_.iridescenceIOR.value=v.iridescenceIOR,_.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(_.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,_.iridescenceMapTransform)),v.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),v.transmission>0&&(_.transmission.value=v.transmission,_.transmissionSamplerMap.value=L.texture,_.transmissionSamplerSize.value.set(L.width,L.height),v.transmissionMap&&(_.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,_.transmissionMapTransform)),_.thickness.value=v.thickness,v.thicknessMap&&(_.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=v.attenuationDistance,_.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(_.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(_.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=v.specularIntensity,_.specularColor.value.copy(v.specularColor),v.specularColorMap&&(_.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,_.specularColorMapTransform)),v.specularIntensityMap&&(_.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,_.specularIntensityMapTransform))}function M(_,v){v.matcap&&(_.matcap.value=v.matcap)}function R(_,v){let L=t.get(v).light;_.referencePosition.value.setFromMatrixPosition(L.matrixWorld),_.nearDistance.value=L.shadow.camera.near,_.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P1(i,t,e,n){let s={},r={};function a(L,N){let P=N.program;n.uniformBlockBinding(L,P,s[L.id])}function o(L,N){let P=s[L.id];P===void 0&&(M(L),P=l(L),s[L.id]=P,L.addEventListener("dispose",_));let U=N.program;n.updateUBOMapping(L,U);let b=t.render.frame;r[L.id]!==b&&(h(L),r[L.id]=b)}function l(L){let N=i.createBuffer(),P=L.__size,U=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,P,U),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function h(L){let N=s[L.id],P=L.uniforms,U=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let b=0,y=P.length;b<y;b++){let I=P[b];if(Array.isArray(I))for(let q=0,F=I.length;q<F;q++)u(I[q],b,q,U);else u(I,b,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(L,N,P,U){if(p(L,N,P,U)===!0){let b=L.__offset,y=L.value;if(Array.isArray(y)){let I=0;for(let q=0;q<y.length;q++){let F=y[q],J=R(F,!0);f(F,L.__data,I),I+=J.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,L.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,L.__data)}}function f(L,N,P){typeof L=="number"||typeof L=="boolean"?N[P]=L:L.isMatrix3?(N[P]=L.elements[0],N[P+1]=L.elements[1],N[P+2]=L.elements[2],N[P+3]=0,N[P+4]=L.elements[3],N[P+5]=L.elements[4],N[P+6]=L.elements[5],N[P+7]=0,N[P+8]=L.elements[6],N[P+9]=L.elements[7],N[P+10]=L.elements[8],N[P+11]=0):ArrayBuffer.isView(L)?N.set(L.subarray(0,N.length-P),P):L.toArray(N,P)}function p(L,N,P,U){let b=L.value,y=N+"_"+P;if(Array.isArray(b)){U[y]===void 0&&(U[y]=[]);let I=U[y],q=!1;for(let F=0;F<b.length;F++)m(b[F],I,F)===!0&&(q=!0);return q}return m(b,U,y)}function m(L,N,P){if(N[P]===void 0)return typeof L=="number"||typeof L=="boolean"?N[P]=L:ArrayBuffer.isView(L)?N[P]=L.slice():N[P]=L.clone(),!0;{let U=N[P];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return N[P]=L,!0}else{if(ArrayBuffer.isView(L))return!0;if(U.equals(L)===!1)return U.copy(L),!0}}return!1}function M(L){let N=L.uniforms,P=0,U=16;for(let y=0,I=N.length;y<I;y++){let q=Array.isArray(N[y])?N[y]:[N[y]];for(let F=0,J=q.length;F<J;F++){let j=q[F],Y=Array.isArray(j.value)?j.value:[j.value],st=Array.isArray(N[y])||Array.isArray(j.value),ht=P;for(let ot=0,Lt=Y.length;ot<Lt;ot++){let dt=Y[ot],ct=R(dt,st),Kt=P%U,ce=Kt%ct.boundary,qe=Kt+ce;P+=ce,qe!==0&&U-qe<ct.storage&&(P+=U-qe),ot===0&&(ht=P),P+=ct.storage}let St=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new St((P-ht)/Float32Array.BYTES_PER_ELEMENT),j.__offset=ht}}let b=P%U;return b>0&&(P+=U-b),L.__size=P,L.__cache={},this}function R(L,N){let P={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(P.boundary=4,P.storage=4):L.isVector2?(P.boundary=8,P.storage=8):L.isVector3||L.isColor?(P.boundary=16,P.storage=12):L.isVector4?(P.boundary=16,P.storage=16):L.isMatrix3?(P.boundary=16,P.storage=48):L.isMatrix4?(P.boundary=16,P.storage=64):L.isTexture?nn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(L)?(P.boundary=16,P.storage=L.byteLength):nn("WebGLRenderer: Unsupported uniform value type.",L),N===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function _(L){let N=L.target;N.removeEventListener("dispose",_),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function v(){for(let L in s)i.deleteBuffer(s[L]);s={},r={}}return{bind:a,update:o,dispose:v}}var I1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ps=null;function L1(){return Ps===null&&(Ps=new _r(I1,16,16,sr,ps),Ps.name="DFG_LUT",Ps.minFilter=Ti,Ps.magFilter=Ti,Ps.wrapS=zi,Ps.wrapT=zi,Ps.generateMipmaps=!1,Ps.needsUpdate=!0),Ps}var uh=class{constructor(t={}){let{canvas:e=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=ki}=t;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=a;let R=m,_=new Set([Rc,Ec,Ac]),v=new Set([ki,ds,Ta,Cr,bc,wc]),L=new Uint32Array(4),N=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},U=null,b=null,y=[],I=[],q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,J=!1,j=null,Y=null,st=null,ht=null;this._outputColorSpace=ri;let St=0,ot=0,Lt=null,dt=-1,ct=null,Kt=new Gn,ce=new Gn,qe=null,xt=new pn(0),Yt=0,xe=e.width,be=e.height,ne=1,Ve=null,zn=null,Re=new Gn(0,0,xe,be),hn=new Gn(0,0,xe,be),xn=!1,Et=new Ks,$t=new Ql,Ht=!1,ye=!1,te=new bn,Ye=new Q,Be=new Gn,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Sn=!1;function En(){return Lt===null?ne:1}let X=n;function ei(A,W){return e.getContext(A,W)}let mn,Qe,Gt,Hn,Le,pe,D,w,tt,Rt,Pt,Xt,Wt,bt,wt,Dt,we,k,_t,Ut,Zt,re,he;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",sn,!1),e.addEventListener("webglcontextrestored",Ne,!1),e.addEventListener("webglcontextcreationerror",ue,!1),X===null){let W="webgl2";if(X=ei(W,A),X===null)throw ei(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(A){throw e.removeEventListener("webglcontextlost",sn,!1),e.removeEventListener("webglcontextrestored",Ne,!1),e.removeEventListener("webglcontextcreationerror",ue,!1),Je("WebGLRenderer: "+A.message),A}function $e(){mn=new Hx(X),mn.init(),Zt=new T1(X,mn),Qe=new Lx(X,mn,t,Zt),Gt=new b1(X,mn),Qe.reversedDepthBuffer&&p&&Gt.buffers.depth.setReversed(!0),Y=X.createFramebuffer(),st=X.createFramebuffer(),ht=X.createFramebuffer(),Hn=new qx(X),Le=new c1,pe=new w1(X,mn,Gt,Le,Qe,Zt,Hn),D=new Vx(F),w=new X0(X),re=new Px(X,w),tt=new Wx(X,w,Hn,re),Rt=new Zx(X,tt,w,re,Hn),k=new Yx(X,Qe,pe),wt=new Dx(Le),Pt=new l1(F,D,mn,Qe,re,wt),Xt=new C1(F,Le),Wt=new u1,bt=new x1(mn),we=new Cx(F,D,Gt,Rt,M,l),Dt=new S1(F,Rt,Qe),he=new P1(X,Hn,Qe,Gt),_t=new Ix(X,mn,Hn),Ut=new Xx(X,mn,Hn),Hn.programs=Pt.programs,F.capabilities=Qe,F.extensions=mn,F.properties=Le,F.renderLists=Wt,F.shadowMap=Dt,F.state=Gt,F.info=Hn}R!==ki&&(q=new Jx(R,e.width,e.height,o,s,r));let Bt=new Zu(F,X);this.xr=Bt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let A=mn.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=mn.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(A){A===void 0||A===ne||(ne=A,this.setSize(xe,be,!1))},this.getSize=function(A){return A.set(xe,be)},this.setSize=function(A,W,mt=!0){if(Bt.isPresenting){nn("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=A,be=W,e.width=Math.floor(A*ne),e.height=Math.floor(W*ne),mt===!0&&(e.style.width=A+"px",e.style.height=W+"px"),q!==null&&q.setSize(e.width,e.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(xe*ne,be*ne).floor()},this.setDrawingBufferSize=function(A,W,mt){xe=A,be=W,ne=mt,e.width=Math.floor(A*mt),e.height=Math.floor(W*mt),q!==null&&q.setSize(e.width,e.height),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(R===ki){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){nn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Kt)},this.getViewport=function(A){return A.copy(Re)},this.setViewport=function(A,W,mt,rt){A.isVector4?Re.set(A.x,A.y,A.z,A.w):Re.set(A,W,mt,rt),Gt.viewport(Kt.copy(Re).multiplyScalar(En()).round())},this.getScissor=function(A){return A.copy(hn)},this.setScissor=function(A,W,mt,rt){A.isVector4?hn.set(A.x,A.y,A.z,A.w):hn.set(A,W,mt,rt),Gt.scissor(ce.copy(hn).multiplyScalar(En()).round())},this.getScissorTest=function(){return xn},this.setScissorTest=function(A){Gt.setScissorTest(xn=A)},this.setOpaqueSort=function(A){Ve=A},this.setTransparentSort=function(A){zn=A},this.getClearColor=function(A){return A.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,mt=!0){let rt=0;if(A){let lt=!1;if(Lt!==null){let ie=Lt.texture.format;lt=_.has(ie)}if(lt){let ie=Lt.texture.type,Ce=v.has(ie),ee=we.getClearColor(),ae=we.getClearAlpha(),He=ee.r,je=ee.g,wn=ee.b;Ce?(L[0]=He,L[1]=je,L[2]=wn,L[3]=ae,X.clearBufferuiv(X.COLOR,0,L)):(N[0]=He,N[1]=je,N[2]=wn,N[3]=ae,X.clearBufferiv(X.COLOR,0,N))}else rt|=X.COLOR_BUFFER_BIT}W&&(rt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(rt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&X.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),j=A},this.dispose=function(){e.removeEventListener("webglcontextlost",sn,!1),e.removeEventListener("webglcontextrestored",Ne,!1),e.removeEventListener("webglcontextcreationerror",ue,!1),q!==null&&q.dispose(),we.dispose(),Wt.dispose(),bt.dispose(),pe.dispose(),Le.dispose(),D.dispose(),Rt.dispose(),tt.dispose(),re.dispose(),he.dispose(),Pt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",Da),Bt.removeEventListener("sessionend",Wo),Ls.stop()};function sn(A){A.preventDefault(),no("WebGLRenderer: Context Lost."),J=!0}function Ne(){no("WebGLRenderer: Context Restored."),J=!1;let A=Hn.autoReset,W=Dt.enabled,mt=Dt.autoUpdate,rt=Dt.needsUpdate,lt=Dt.type;$e(),Hn.autoReset=A,Dt.enabled=W,Dt.autoUpdate=mt,Dt.needsUpdate=rt,Dt.type=lt}function ue(A){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function fn(A){let W=A.target;W.removeEventListener("dispose",fn),Yn(W)}function Yn(A){Vi(A),Le.remove(A)}function Vi(A){let W=Le.get(A).programs;W!==void 0&&(W.forEach(function(mt){Pt.releaseProgram(mt)}),(A.isShaderMaterial||A.isNodeMaterial)&&Pt.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,mt,rt,lt,ie){W===null&&(W=_n);let Ce=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,ee=mh(A,W,mt,rt,lt);Gt.setMaterial(rt,Ce);let ae=mt.index,He=1;if(rt.wireframe===!0){if(ae=tt.getWireframeAttribute(mt),ae===void 0)return;He=2}let je=mt.drawRange,wn=mt.attributes.position,Pe=je.start*He,ln=(je.start+je.count)*He;ie!==null&&(Pe=Math.max(Pe,ie.start*He),ln=Math.min(ln,(ie.start+ie.count)*He)),ae!==null?(Pe=Math.max(Pe,0),ln=Math.min(ln,ae.count)):wn!=null&&(Pe=Math.max(Pe,0),ln=Math.min(ln,wn.count));let Zn=ln-Pe;if(Zn<0||Zn===1/0)return;re.setup(lt,rt,ee,mt,ae);let kn,Un=_t;if(ae!==null&&(kn=w.get(ae),Un=Ut,Un.setIndex(kn)),lt.isMesh)rt.wireframe===!0?(Gt.setLineWidth(rt.wireframeLinewidth*En()),Un.setMode(X.LINES)):Un.setMode(X.TRIANGLES);else if(lt.isLine){let _i=rt.linewidth;_i===void 0&&(_i=1),Gt.setLineWidth(_i*En()),lt.isLineSegments?Un.setMode(X.LINES):lt.isLineLoop?Un.setMode(X.LINE_LOOP):Un.setMode(X.LINE_STRIP)}else lt.isPoints?Un.setMode(X.POINTS):lt.isSprite&&Un.setMode(X.TRIANGLES);if(lt.isBatchedMesh)if(mn.get("WEBGL_multi_draw"))Un.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let _i=lt._multiDrawStarts,Ae=lt._multiDrawCounts,dn=lt._multiDrawCount,Ue=ae?w.get(ae).bytesPerElement:1,vn=Le.get(rt).currentProgram.getUniforms();for(let Ln=0;Ln<dn;Ln++)vn.setValue(X,"_gl_DrawID",Ln),Un.render(_i[Ln]/Ue,Ae[Ln])}else if(lt.isInstancedMesh)Un.renderInstances(Pe,Zn,lt.count);else if(mt.isInstancedBufferGeometry){let _i=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Ae=Math.min(mt.instanceCount,_i);Un.renderInstances(Pe,Zn,Ae)}else Un.render(Pe,Zn)};function La(A,W,mt,rt){j!==null&&A.isNodeMaterial&&j.setObject(rt,A),Ht===!0&&wt.setState(A,mt,!1),A.transparent===!0&&A.side===bi&&A.forceSinglePass===!1?(A.side=Ri,A.needsUpdate=!0,cr(A,W,rt),A.side=nr,A.needsUpdate=!0,cr(A,W,rt),A.side=bi):cr(A,W,rt)}this.compile=function(A,W,mt=null){mt===null&&(mt=A),j!==null&&j.renderStart(A,W,mt),b=bt.get(mt),b.init(W),I.push(b),mt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(W.layers)&&(b.pushLight(lt),lt.castShadow&&b.pushShadow(lt))}),A!==mt&&A.traverseVisible(function(lt){lt.isLight&&lt.layers.test(W.layers)&&(b.pushLight(lt),lt.castShadow&&b.pushShadow(lt))}),b.setupLights(),j!==null&&j.updateLights(b.state.lightsArray),ye=this.localClippingEnabled,Ht=wt.init(this.clippingPlanes,ye),Ht===!0&&wt.setGlobalState(this.clippingPlanes,W),j!==null&&Dt.render(b.state.shadowsArray,mt,W);let rt=new Set;return A.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let ie=lt.material;if(ie)if(Array.isArray(ie))for(let Ce=0;Ce<ie.length;Ce++){let ee=ie[Ce];La(ee,mt,W,lt),rt.add(ee)}else La(ie,mt,W,lt),rt.add(ie)}),b=I.pop(),j!==null&&j.renderEnd(),rt},this.compileAsync=function(A,W,mt=null){let rt=this.compile(A,W,mt);return new Promise(lt=>{function ie(){if(rt.forEach(function(Ce){let ae=Le.get(Ce).currentProgram;(ae===void 0||ae.isReady())&&rt.delete(Ce)}),rt.size===0){lt(A);return}setTimeout(ie,10)}mn.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Ir=null;function Lr(A){Ir&&Ir(A)}function Da(){Ls.stop()}function Wo(){Ls.start()}let Ls=new cp;Ls.setAnimationLoop(Lr),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(A){Ir=A,Bt.setAnimationLoop(A),A===null?Ls.stop():Ls.start()},Bt.addEventListener("sessionstart",Da),Bt.addEventListener("sessionend",Wo),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;j!==null&&j.renderStart(A,W);let mt=Bt.enabled===!0&&Bt.isPresenting===!0,rt=q!==null&&(Lt===null||mt)&&q.begin(F,Lt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(W),W=Bt.getCamera()),A.isScene===!0&&A.onBeforeRender(F,A,W,Lt),b=bt.get(A,I.length),b.init(W),b.state.textureUnits=pe.getTextureUnits(),I.push(b),te.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?$t.setFromArrayCamera(W):Et.setFromProjectionMatrix(te,ts,W.reversedDepth),ye=this.localClippingEnabled,Ht=wt.init(this.clippingPlanes,ye),U=Wt.get(A,y.length),U.init(),y.push(U),this.info.render.frame++,Bt.enabled===!0&&Bt.isPresenting===!0){let Ce=F.xr.getDepthSensingMesh();Ce!==null&&ar(Ce,W,-1/0,F.sortObjects)}ar(A,W,0,F.sortObjects),U.finish(),j!==null&&j.updateLights(b.state.lightsArray),F.sortObjects===!0&&U.sort(Ve,zn),Sn=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,Sn&&we.addToRenderList(U,A),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&wt.beginShadows();let lt=b.state.shadowsArray;if(Dt.render(lt,A,W),Ht===!0&&wt.endShadows(),(rt&&q.hasRenderPass())===!1){let Ce=U.opaque,ee=U.transmissive;if(b.setupLights(),W.isArrayCamera){let ae=W.cameras;if(ee.length>0)for(let He=0,je=ae.length;He<je;He++){let wn=ae[He];ph(Ce,ee,A,wn)}Sn&&we.render(A);for(let He=0,je=ae.length;He<je;He++){let wn=ae[He];or(U,A,wn,wn.viewport)}}else ee.length>0&&ph(Ce,ee,A,W),Sn&&we.render(A),or(U,A,W)}Lt!==null&&ot===0&&(pe.updateMultisampleRenderTarget(Lt),pe.updateRenderTargetMipmap(Lt)),rt&&q.end(F),A.isScene===!0&&A.onAfterRender(F,A,W),re.resetDefaultState(),dt=-1,ct=null,I.pop(),I.length>0?(b=I[I.length-1],pe.setTextureUnits(b.state.textureUnits),Ht===!0&&wt.setGlobalState(F.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?U=y[y.length-1]:U=null,j!==null&&j.renderEnd()};function ar(A,W,mt,rt){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)mt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Ce=W.isArrayCamera?$t:Et;if(!A.frustumCulled||A.intersectsFrustum(Ce)){rt&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(te);let ee=Rt.update(A),ae=A.material;ae.visible&&U.push(A,ee,ae,mt,Be.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let Ce=W.isArrayCamera?$t:Et;if(!A.frustumCulled||A.intersectsFrustum(Ce)){let ee=Rt.update(A),ae=A.material;if(rt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),Be.copy(ee.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(te)),Array.isArray(ae)){let He=ee.groups;for(let je=0,wn=He.length;je<wn;je++){let Pe=He[je],ln=ae[Pe.materialIndex];ln&&ln.visible&&U.push(A,ee,ln,mt,Be.z,Pe,W)}}else ae.visible&&U.push(A,ee,ae,mt,Be.z,null,W)}}}let ie=A.children;for(let Ce=0,ee=ie.length;Ce<ee;Ce++)ar(ie[Ce],W,mt,rt)}function or(A,W,mt,rt){let{opaque:lt,transmissive:ie,transparent:Ce}=A;b.setupLightsView(mt),Ht===!0&&wt.setGlobalState(F.clippingPlanes,mt),rt&&Gt.viewport(Kt.copy(rt)),lt.length>0&&lr(lt,W,mt),ie.length>0&&lr(ie,W,mt),Ce.length>0&&lr(Ce,W,mt),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function ph(A,W,mt,rt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[rt.id]===void 0){let Pe=mn.has("EXT_color_buffer_half_float")||mn.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[rt.id]=new qi(1,1,{generateMipmaps:!0,type:Pe?ps:ki,minFilter:Rr,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:In.workingColorSpace})}let ie=b.state.transmissionRenderTarget[rt.id],Ce=rt.viewport||Kt;ie.setSize(Ce.z*F.transmissionResolutionScale,Ce.w*F.transmissionResolutionScale);let ee=F.getRenderTarget(),ae=F.getActiveCubeFace(),He=F.getActiveMipmapLevel();F.setRenderTarget(ie),F.getClearColor(xt),Yt=F.getClearAlpha(),Yt<1&&F.setClearColor(16777215,.5),F.clear(),Sn&&we.render(mt);let je=F.toneMapping;F.toneMapping=Rs;let wn=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),b.setupLightsView(rt),Ht===!0&&wt.setGlobalState(F.clippingPlanes,rt),lr(A,mt,rt),pe.updateMultisampleRenderTarget(ie),pe.updateRenderTargetMipmap(ie),mn.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ln=0,Zn=W.length;ln<Zn;ln++){let kn=W[ln],{object:Un,geometry:_i,material:Ae,group:dn}=kn;if(Ae.side===bi&&Un.layers.test(rt.layers)){let Ue=Ae.side;Ae.side=Ri,Ae.needsUpdate=!0,Na(Un,mt,rt,_i,Ae,dn),Ae.side=Ue,Ae.needsUpdate=!0,Pe=!0}}Pe===!0&&(pe.updateMultisampleRenderTarget(ie),pe.updateRenderTargetMipmap(ie))}F.setRenderTarget(ee,ae,He),F.setClearColor(xt,Yt),wn!==void 0&&(rt.viewport=wn),F.toneMapping=je}function lr(A,W,mt){let rt=W.isScene===!0?W.overrideMaterial:null;for(let lt=0,ie=A.length;lt<ie;lt++){let Ce=A[lt],{object:ee,geometry:ae,group:He}=Ce,je=Ce.material;je.allowOverride===!0&&rt!==null&&(je=rt),ee.layers.test(mt.layers)&&Na(ee,W,mt,ae,je,He)}}function Na(A,W,mt,rt,lt,ie){j!==null&&lt.isNodeMaterial&&j.setObject(A,lt),A.onBeforeRender(F,W,mt,rt,lt,ie),A.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),lt.onBeforeRender(F,W,mt,rt,A,ie),lt.transparent===!0&&lt.side===bi&&lt.forceSinglePass===!1?(lt.side=Ri,lt.needsUpdate=!0,F.renderBufferDirect(mt,W,rt,lt,A,ie),lt.side=nr,lt.needsUpdate=!0,F.renderBufferDirect(mt,W,rt,lt,A,ie),lt.side=bi):F.renderBufferDirect(mt,W,rt,lt,A,ie),A.onAfterRender(F,W,mt,rt,lt,ie)}function Ws(A){let W=0;for(let mt of A)mt.texture!==null&&W++;return W}function cr(A,W,mt){W.isScene!==!0&&(W=_n);let rt=Le.get(A),lt=b.state.lights,ie=b.state.shadowsArray,Ce=lt.state.version,ee=Pt.getParameters(A,lt.state,ie,W,mt,b.state.lightProbeGridArray),ae=Pt.getProgramCacheKey(ee),He=rt.programs;rt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,rt.fog=W.fog;let je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;rt.envMap=D.get(A.envMap||rt.environment,je),rt.envMapRotation=rt.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",fn),He=new Map,rt.programs=He,rt.programVariants=new Map);let wn=He.get(ae);if(wn!==void 0){if(rt.currentProgram===wn&&rt.lightsStateVersion===Ce)return Dr(A,ee),wn}else ee.uniforms=Pt.getUniforms(A),j!==null&&A.isNodeMaterial&&j.build(A,mt,ee),A.onBeforeCompile(ee,F),wn=Pt.acquireProgram(ee,ae),He.set(ae,wn),rt.uniforms=ee.uniforms;let Pe=rt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pe.clippingPlanes=wt.uniform),Dr(A,ee),rt.needsLights=Ua(A),rt.lightsStateVersion=Ce,rt.needsLights&&(Pe.ambientLightColor.value=lt.state.ambient,Pe.sunLights.value=lt.state.sun,Pe.sunLightShadows.value=lt.state.sunShadow,Pe.directionalLights.value=lt.state.directional,Pe.directionalLightShadows.value=lt.state.directionalShadow,Pe.spotLights.value=lt.state.spot,Pe.spotLightShadows.value=lt.state.spotShadow,Pe.rectAreaLights.value=lt.state.rectArea,Pe.ltc_1.value=lt.state.rectAreaLTC1,Pe.ltc_2.value=lt.state.rectAreaLTC2,Pe.pointLights.value=lt.state.point,Pe.pointLightShadows.value=lt.state.pointShadow,Pe.hemisphereLights.value=lt.state.hemi,Pe.sunShadowMatrix.value=lt.state.sunShadowMatrix,Pe.sunShadowCascade.value=lt.state.sunShadowCascade,Pe.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Pe.spotLightMatrix.value=lt.state.spotLightMatrix,Pe.spotLightMap.value=lt.state.spotLightMap,Pe.pointShadowMatrix.value=lt.state.pointShadowMatrix),rt.numLightProbeGrids=Ws(b.state.lightProbeGridArray),rt.currentProgram=wn,rt.uniformsList=null,wn}function Xo(A,W,mt,rt,lt){let ie=Le.get(A),Ce=ie.currentProgram.id+","+rt+","+lt,ee=ie.programVariants.get(Ce);return ee===void 0?(ee=cr(A,W,mt),ie.programVariants.set(Ce,ee)):(ie.currentProgram=ee,ie.uniformsList=null,ie.outputColorSpace=rt,ie.toneMapping=lt),ee}function qo(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=Aa.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Dr(A,W){let mt=Le.get(A);mt.outputColorSpace=W.outputColorSpace,mt.batching=W.batching,mt.batchingColor=W.batchingColor,mt.instancing=W.instancing,mt.instancingColor=W.instancingColor,mt.instancingMorph=W.instancingMorph,mt.skinning=W.skinning,mt.morphTargets=W.morphTargets,mt.morphNormals=W.morphNormals,mt.morphColors=W.morphColors,mt.morphTargetsCount=W.morphTargetsCount,mt.numClippingPlanes=W.numClippingPlanes,mt.numIntersection=W.numClipIntersection,mt.vertexAlphas=W.vertexAlphas,mt.vertexTangents=W.vertexTangents,mt.toneMapping=W.toneMapping}function mh(A,W,mt,rt,lt){W.isScene!==!0&&(W=_n),pe.resetTextureUnits();let ie=W.fog,Ce=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?W.environment:null,ee=Lt===null?F.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:In.workingColorSpace,ae=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,He=D.get(rt.envMap||Ce,ae),je=rt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,wn=!!mt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Pe=!!mt.morphAttributes.position,ln=!!mt.morphAttributes.normal,Zn=!!mt.morphAttributes.color,kn=Rs;rt.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(kn=F.toneMapping);let Un=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,_i=Un!==void 0?Un.length:0,Ae=Le.get(rt),dn=b.state.lights;if(Ht===!0&&(ye===!0||A!==ct)){let gn=A===ct&&rt.id===dt;wt.setState(rt,A,gn)}let Ue=!1,vn=!1;rt.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==dn.state.version||lt.isBatchedMesh&&Ae.batching===!1||!lt.isBatchedMesh&&Ae.batching===!0||lt.isBatchedMesh&&Ae.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&Ae.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&Ae.instancing===!1||!lt.isInstancedMesh&&Ae.instancing===!0||lt.isSkinnedMesh&&Ae.skinning===!1||!lt.isSkinnedMesh&&Ae.skinning===!0||lt.isInstancedMesh&&Ae.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Ae.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Ae.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Ae.instancingMorph===!1&&lt.morphTexture!==null||Ae.envMap!==He||rt.fog===!0&&Ae.fog!==ie||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==wt.numPlanes||Ae.numIntersection!==wt.numIntersection)||Ae.vertexAlphas!==je||Ae.vertexTangents!==wn||Ae.morphTargets!==Pe||Ae.morphNormals!==ln||Ae.morphColors!==Zn||Ae.morphTargetsCount!==_i||Ae.numLightProbeGrids!==Ws(b.state.lightProbeGridArray)?Ue=!0:(Ae.outputColorSpace!==ee||Ae.toneMapping!==kn)&&(vn=!0):(Ue=!0,Ae.__version=rt.version);let Ln=Ae.currentProgram;(Ue===!0||vn===!0)&&(Ln=vn===!0?Xo(rt,W,lt,ee,kn):cr(rt,W,lt),j&&rt.isNodeMaterial&&j.onUpdateProgram(rt,Ln,Ae));let rs=!1,vi=!1,Rn=!1,Pn=Ln.getUniforms(),ci=Ae.uniforms;if(Gt.useProgram(Ln.program)&&(rs=!0,vi=!0,Rn=!0),rt.id!==dt&&(dt=rt.id,vi=!0),rs||ct!==A){Gt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Pn.setValue(X,"projectionMatrix",A.projectionMatrix),Pn.setValue(X,"viewMatrix",A.matrixWorldInverse);let Vn=Pn.map.cameraPosition;Vn!==void 0&&Vn.setValue(X,Ye.setFromMatrixPosition(A.matrixWorld)),Qe.logarithmicDepthBuffer&&Pn.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Pn.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),ct!==A&&(ct=A,vi=!0,Rn=!0)}if(Ae.needsLights&&(dn.state.sunShadowMap.length>0&&Pn.setValue(X,"sunShadowMap",dn.state.sunShadowMap,pe),dn.state.directionalShadowMap.length>0&&Pn.setValue(X,"directionalShadowMap",dn.state.directionalShadowMap,pe),dn.state.spotShadowMap.length>0&&Pn.setValue(X,"spotShadowMap",dn.state.spotShadowMap,pe),dn.state.pointShadowMap.length>0&&Pn.setValue(X,"pointShadowMap",dn.state.pointShadowMap,pe)),lt.isSkinnedMesh){Pn.setOptional(X,lt,"bindMatrix"),Pn.setOptional(X,lt,"bindMatrixInverse");let gn=lt.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Pn.setValue(X,"boneTexture",gn.boneTexture,pe))}lt.isBatchedMesh&&(Pn.setOptional(X,lt,"batchingTexture"),Pn.setValue(X,"batchingTexture",lt._matricesTexture,pe),Pn.setOptional(X,lt,"batchingIdTexture"),Pn.setValue(X,"batchingIdTexture",lt._indirectTexture,pe),Pn.setOptional(X,lt,"batchingColorTexture"),lt._colorsTexture!==null&&Pn.setValue(X,"batchingColorTexture",lt._colorsTexture,pe));let ft=mt.morphAttributes;if((ft.position!==void 0||ft.normal!==void 0||ft.color!==void 0)&&k.update(lt,mt,Ln),(vi||Ae.receiveShadow!==lt.receiveShadow)&&(Ae.receiveShadow=lt.receiveShadow,Pn.setValue(X,"receiveShadow",lt.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&W.environment!==null&&(ci.envMapIntensity.value=W.environmentIntensity),ci.dfgLUT!==void 0&&(ci.dfgLUT.value=L1()),vi){if(Pn.setValue(X,"toneMappingExposure",F.toneMappingExposure),Ae.needsLights&&Yo(ci,Rn),ie&&rt.fog===!0&&Xt.refreshFogUniforms(ci,ie),Xt.refreshMaterialUniforms(ci,rt,ne,be,b.state.transmissionRenderTarget[A.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let gn=P,Vn=0;for(let yi of b.state.lightProbeGridArray)yi.texture!==null&&(gn.textures[Vn]=yi.texture,gn.min[Vn]=yi.boundingBox.min,gn.max[Vn]=yi.boundingBox.max,gn.resolution[Vn]=yi.resolution,gn.intensity[Vn]=yi.intensity,Vn++);for(let yi in gn)gn[yi].length=Vn;ci.probesSH.value=gn.textures,ci.probesMin.value=gn.min,ci.probesMax.value=gn.max,ci.probesResolution.value=gn.resolution,ci.probesIntensity.value=gn.intensity}Aa.upload(X,qo(Ae),ci,pe)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Aa.upload(X,qo(Ae),ci,pe),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Pn.setValue(X,"center",lt.center),Pn.setValue(X,"modelViewMatrix",lt.modelViewMatrix),Pn.setValue(X,"normalMatrix",lt.normalMatrix),Pn.setValue(X,"modelMatrix",lt.matrixWorld),rt.uniformsGroups!==void 0){let gn=rt.uniformsGroups;for(let Vn=0,yi=gn.length;Vn<yi;Vn++){let Ki=gn[Vn];he.update(Ki,Ln),he.bind(Ki,Ln)}}return Ln}function Yo(A,W){A.ambientLightColor.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Ua(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return St},this.getActiveMipmapLevel=function(){return ot},this.getRenderTarget=function(){return Lt},this.setRenderTargetTextures=function(A,W,mt){let rt=Le.get(A);rt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Le.get(A.texture).__webglTexture=W,Le.get(A.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:mt,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let mt=Le.get(A);mt.__webglFramebuffer=W,mt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,mt=0){Lt=A,St=W,ot=mt;let rt=null,lt=!1,ie=!1;if(A){let ee=Le.get(A);if(ee.__useDefaultFramebuffer!==void 0){Gt.bindFramebuffer(X.FRAMEBUFFER,ee.__webglFramebuffer),Kt.copy(A.viewport),ce.copy(A.scissor),qe=A.scissorTest,Gt.viewport(Kt),Gt.scissor(ce),Gt.setScissorTest(qe),dt=-1;return}else if(ee.__webglFramebuffer===void 0)pe.setupRenderTarget(A);else if(ee.__hasExternalTextures)pe.rebindTextures(A,Le.get(A.texture).__webglTexture,Le.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let je=A.depthTexture;if(ee.__boundDepthTexture!==je){if(je!==null&&Le.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(A)}}let ae=A.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(ie=!0);let He=Le.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[W])?rt=He[W][mt]:rt=He[W],lt=!0):A.samples>0&&pe.useMultisampledRTT(A)===!1?rt=Le.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?rt=He[mt]:rt=He,Kt.copy(A.viewport),ce.copy(A.scissor),qe=A.scissorTest}else Kt.copy(Re).multiplyScalar(ne).round(),ce.copy(hn).multiplyScalar(ne).round(),qe=xn;if(mt!==0&&(rt=Y),Gt.bindFramebuffer(X.FRAMEBUFFER,rt)&&Gt.drawBuffers(A,rt),Gt.viewport(Kt),Gt.scissor(ce),Gt.setScissorTest(qe),lt){let ee=Le.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee.__webglTexture,mt)}else if(ie){let ee=W;for(let ae=0;ae<A.textures.length;ae++){let He=Le.get(A.textures[ae]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+ae,He.__webglTexture,mt,ee)}}else if(A!==null&&mt!==0){let ee=Le.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ee.__webglTexture,mt)}dt=-1};function Zo(A){let W=Le.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=Qe.textureFormatReadable(A.format),W.__typeReadable=Qe.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,mt,rt,lt,ie,Ce,ee=0){if(!(A&&A.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=Le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(ae=ae[Ce]),Array.isArray(ae)&&(ae=ae[0]),ae){let He=Gt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Gt.bindFramebuffer(X.READ_FRAMEBUFFER,ae);try{let je=A.textures[ee],wn=je.format,Pe=je.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+ee);let ln=Zo(je);if(ln.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ln.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-rt&&mt>=0&&mt<=A.height-lt&&X.readPixels(W,mt,rt,lt,Zt.convert(wn),Zt.convert(Pe),ie)}finally{Gt.bindFramebuffer(X.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,W,mt,rt,lt,ie,Ce,ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=Le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(ae=ae[Ce]),Array.isArray(ae)&&(ae=ae[0]),ae)if(W>=0&&W<=A.width-rt&&mt>=0&&mt<=A.height-lt){let He=Gt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Gt.bindFramebuffer(X.READ_FRAMEBUFFER,ae);let je=A.textures[ee],wn=je.format,Pe=je.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+ee);let ln=Zo(je);if(ln.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ln.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zn=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Zn),X.bufferData(X.PIXEL_PACK_BUFFER,ie.byteLength,X.STREAM_READ),X.readPixels(W,mt,rt,lt,Zt.convert(wn),Zt.convert(Pe),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Gt.bindFramebuffer(X.READ_FRAMEBUFFER,He);let kn=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Cd(X,kn,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Zn),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,ie),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Zn),X.deleteSync(kn),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,mt=0){let rt=Math.pow(2,-mt),lt=Math.floor(A.image.width*rt),ie=Math.floor(A.image.height*rt),Ce=W!==null?W.x:0,ee=W!==null?W.y:0;pe.setTexture2D(A,0),Gt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,mt,0,0,Ce,ee,lt,ie),Gt.unbindTexture()},this.copyTextureToTexture=function(A,W,mt=null,rt=null,lt=0,ie=0){let Ce,ee,ae,He,je,wn,Pe,ln,Zn,kn=A.isCompressedTexture?A.mipmaps[ie]:A.image;if(mt!==null)Ce=mt.max.x-mt.min.x,ee=mt.max.y-mt.min.y,ae=mt.isBox3?mt.max.z-mt.min.z:1,He=mt.min.x,je=mt.min.y,wn=mt.isBox3?mt.min.z:0;else{let Pn=Math.pow(2,-lt);Ce=Math.floor(A.width*Pn),ee=Math.floor(A.height*Pn),A.isDataArrayTexture?ae=kn.depth:A.isData3DTexture?ae=Math.floor(kn.depth*Pn):ae=1,He=0,je=0,wn=0}rt!==null?(Pe=rt.x,ln=rt.y,Zn=rt.z):(Pe=0,ln=0,Zn=0);let Un=Zt.convert(W.format),_i=Zt.convert(W.type),Ae;W.isData3DTexture?(pe.setTexture3D(W,0),Ae=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(pe.setTexture2DArray(W,0),Ae=X.TEXTURE_2D_ARRAY):(pe.setTexture2D(W,0),Ae=X.TEXTURE_2D),Gt.activeTexture(X.TEXTURE0),Gt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),Gt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Gt.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let dn=Gt.getParameter(X.UNPACK_ROW_LENGTH),Ue=Gt.getParameter(X.UNPACK_IMAGE_HEIGHT),vn=Gt.getParameter(X.UNPACK_SKIP_PIXELS),Ln=Gt.getParameter(X.UNPACK_SKIP_ROWS),rs=Gt.getParameter(X.UNPACK_SKIP_IMAGES);Gt.pixelStorei(X.UNPACK_ROW_LENGTH,kn.width),Gt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,kn.height),Gt.pixelStorei(X.UNPACK_SKIP_PIXELS,He),Gt.pixelStorei(X.UNPACK_SKIP_ROWS,je),Gt.pixelStorei(X.UNPACK_SKIP_IMAGES,wn);let vi=A.isDataArrayTexture||A.isData3DTexture,Rn=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let Pn=Le.get(A),ci=Le.get(W),ft=Le.get(Pn.__renderTarget),gn=Le.get(ci.__renderTarget);Gt.bindFramebuffer(X.READ_FRAMEBUFFER,ft.__webglFramebuffer),Gt.bindFramebuffer(X.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let Vn=0;Vn<ae;Vn++)vi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Le.get(A).__webglTexture,lt,wn+Vn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Le.get(W).__webglTexture,ie,Zn+Vn)),X.blitFramebuffer(He,je,He+Ce,je+ee,Pe,ln,Pe+Ce,ln+ee,X.DEPTH_BUFFER_BIT,X.NEAREST);Gt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(lt!==0||A.isRenderTargetTexture||Le.has(A)){let Pn=Le.get(A),ci=Le.get(W);Gt.bindFramebuffer(X.READ_FRAMEBUFFER,st),Gt.bindFramebuffer(X.DRAW_FRAMEBUFFER,ht);for(let ft=0;ft<ae;ft++)vi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Pn.__webglTexture,lt,wn+ft):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pn.__webglTexture,lt),Rn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ci.__webglTexture,ie,Zn+ft):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ci.__webglTexture,ie),lt!==0?X.blitFramebuffer(He,je,He+Ce,je+ee,Pe,ln,Pe+Ce,ln+ee,X.COLOR_BUFFER_BIT,X.NEAREST):Rn?X.copyTexSubImage3D(Ae,ie,Pe,ln,Zn+ft,He,je,Ce,ee):X.copyTexSubImage2D(Ae,ie,Pe,ln,He,je,Ce,ee);Gt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Rn?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(Ae,ie,Pe,ln,Zn,Ce,ee,ae,Un,_i,kn.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Ae,ie,Pe,ln,Zn,kn.width,kn.height,ae,Un,kn.data):X.texSubImage3D(Ae,ie,Pe,ln,Zn,Ce,ee,ae,Un,_i,kn):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,ie,Pe,ln,Ce,ee,Un,_i,kn.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,ie,Pe,ln,kn.width,kn.height,Un,kn.data):X.texSubImage2D(X.TEXTURE_2D,ie,Pe,ln,Ce,ee,Un,_i,kn);Gt.pixelStorei(X.UNPACK_ROW_LENGTH,dn),Gt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ue),Gt.pixelStorei(X.UNPACK_SKIP_PIXELS,vn),Gt.pixelStorei(X.UNPACK_SKIP_ROWS,Ln),Gt.pixelStorei(X.UNPACK_SKIP_IMAGES,rs),ie===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Ae),Gt.unbindTexture()},this.initRenderTarget=function(A){Le.get(A).__webglFramebuffer===void 0&&pe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pe.setTextureCube(A,0):A.isData3DTexture?pe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pe.setTexture2DArray(A,0):pe.setTexture2D(A,0),Gt.unbindTexture()},this.resetState=function(){St=0,ot=0,Lt=null,Gt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=In._getDrawingBufferColorSpace(t),e.unpackColorSpace=In._getUnpackColorSpace()}};var ke=(i,t,e)=>new Q(i,t,e),Ia=i=>()=>(i=i*16807%2147483647)/2147483647,Gi=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-2;s<i.length;r=s,s+=2)i[s+1]>e!=i[r+1]>e&&t<(i[r]-i[s])*(e-i[s+1])/(i[r+1]-i[s+1])+i[s]&&(n=!n);return n},N1=i=>{let t=0;for(let e=0;e<i.length;e+=2){let n=(e+2)%i.length;t+=i[e]*i[n+1]-i[n]*i[e+1]}return t/2},li=(i,t,e)=>Math.max(t,Math.min(e,i));function wi(i,t,e,n=1,s=1){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new is(r);return a.wrapS=a.wrapT=ca,a.repeat.set(n,s),a.colorSpace=ri,a.anisotropy=8,a}var Pa=(i,t,e,n,s,r)=>{for(let a=0;a<n;a++){let o=r()>.5?255:0;i.fillStyle=`rgba(${o},${o},${o},${s*r()})`;let l=1+r()*3;i.fillRect(r()*t,r()*e,l,l)}};function U1(){let i=Ia(77);return{concrete:wi(256,256,(t,e,n)=>{t.fillStyle="#fff",t.fillRect(0,0,e,n);for(let s=0;s<26;s++){let r=i()*e,a=i()*n,o=30+i()*70,l=t.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,`rgba(90,95,92,${.05+i()*.07})`),l.addColorStop(1,"rgba(90,95,92,0)"),t.fillStyle=l,t.fillRect(0,0,e,n)}Pa(t,e,n,900,.07,i),t.strokeStyle="#0000001f",t.lineWidth=2,t.strokeRect(0,0,e,n),t.fillStyle="#0000002b";for(let s of[40,216])for(let r of[40,216])t.beginPath(),t.arc(s,r,3,0,7),t.fill()},1/3,1/3),paver:wi(256,256,(t,e,n)=>{for(let s=0;s<8;s++)for(let r=0;r<4;r++){let a=232+i()*23|0;t.fillStyle=`rgb(${a},${a-3},${a-8})`,t.fillRect(r*64+s%2*32,s*32,64,32),t.fillRect(r*64+s%2*32-256,s*32,64,32),t.strokeStyle="#00000022",t.strokeRect(r*64+s%2*32,s*32,64,32)}Pa(t,e,n,700,.06,i)},1/2.4,1/2.4),road:wi(512,512,(t,e,n)=>{t.fillStyle="#e6e6e6",t.fillRect(0,0,e,n);for(let s=0;s<26e3;s++){let r=i()>.5?255:0;t.fillStyle=`rgba(${r},${r},${r},${.1*i()})`,t.fillRect(i()*e,i()*n,2,2)}for(let s=0;s<14;s++){let r=i()*e,a=i()*n,o=40+i()*80,l=t.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,"rgba(40,42,44,.07)"),l.addColorStop(1,"rgba(40,42,44,0)"),t.fillStyle=l,t.fillRect(0,0,e,n)}},1/4,1/4),grass:wi(512,512,(t,e,n)=>{t.fillStyle="#dfe6d2",t.fillRect(0,0,e,n);for(let s=0;s<15e3;s++){t.strokeStyle=`rgba(${i()>.5?"255,255,200":"20,50,10"},${i()*.22})`;let r=i()*e,a=i()*n;t.beginPath(),t.moveTo(r,a),t.lineTo(r+i()*5-2.5,a-6),t.stroke()}},1/4,1/4),tile:wi(128,128,(t,e,n)=>{for(let s=0;s<4;s++)for(let r=0;r<8;r++){let a=205+i()*50|0,o=t.createLinearGradient(r*16,0,r*16+16,0);o.addColorStop(0,`rgb(${a-70},${a-70},${a-70})`),o.addColorStop(.45,`rgb(${a},${a},${a})`),o.addColorStop(1,`rgb(${a-45},${a-45},${a-45})`),t.fillStyle=o,t.fillRect(r*16,s*32,16,32),t.fillStyle="#0000003a",t.fillRect(r*16,s*32+28,16,4)}},1/2.4,1/1.6),thatch:wi(128,128,(t,e,n)=>{t.fillStyle="#c9b48c",t.fillRect(0,0,e,n);for(let s=0;s<1600;s++){t.strokeStyle=`rgba(${i()>.5?"255,240,200":"70,50,25"},${i()*.4})`;let r=i()*e,a=i()*n;t.beginPath(),t.moveTo(r,a),t.lineTo(r+i()*4-2,a+14),t.stroke()}},4,1),tower:wi(256,256,(t,e,n)=>{t.fillStyle="#eceeed",t.fillRect(0,0,e,n);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=t.createLinearGradient(0,s*64,0,s*64+44);a.addColorStop(0,"#50687a"),a.addColorStop(1,i()>.7?"#8fa5b1":"#6d8798"),t.fillStyle=a,t.fillRect(r*64+8,s*64+12,48,40),t.fillStyle="#dfe2e1",t.fillRect(r*64+31,s*64+12,2,40),t.fillStyle="#c2c6c5",t.fillRect(r*64,s*64+56,64,5)}},1/12,1/12.4),raw:wi(512,512,(t,e,n)=>{t.fillStyle="#f4f3f0",t.fillRect(0,0,e,n);for(let s=0;s<60;s++){let r=i()*e,a=i()*n,o=25+i()*90,l=t.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,`rgba(${i()>.6?"255,255,255":"80,84,80"},${.04+i()*.08})`),l.addColorStop(1,"rgba(90,95,92,0)"),t.fillStyle=l,t.fillRect(r-o,a-o,o*2,o*2)}Pa(t,e,n,2600,.07,i),t.strokeStyle="#0000002e",t.lineWidth=2,t.strokeRect(0,0,e,n)},1/4,1/4),brick:wi(512,512,(t,e,n)=>{t.fillStyle="#8d8078",t.fillRect(0,0,e,n);let s=32,r=()=>{let a=i();return`rgb(${176+a*60|0},${120+a*42|0},${98+a*34|0})`};for(let a=-4;a<20;a++)for(let o=-4;o<20;o++){let l=((o+a)%4+4)%4;l===0?(t.fillStyle=r(),t.fillRect(o*s+1.5,a*s+1.5,s*2-3,s-3)):l===2&&(t.fillStyle=r(),t.fillRect(o*s+1.5,a*s+1.5,s-3,s*2-3))}Pa(t,e,n,2600,.12,i)},1/1.8,1/1.8),stone:wi(512,512,(t,e,n)=>{t.fillStyle="#77746a",t.fillRect(0,0,e,n);let s=[];for(let r=0;r<8;r++)for(let a=0;a<8;a++)s.push([(r+.5+(i()-.5)*.75)*64,(a+.5+(i()-.5)*.75)*64]);s.forEach(([r,a])=>{let o=185+i()*60|0,l=`rgb(${o},${o-6},${o-18})`,h=Array.from({length:8},(u,f)=>[Math.cos(f*.785)*(27+i()*7),Math.sin(f*.785)*(27+i()*7)]);for(let u of[-e,0,e])for(let f of[-n,0,n])t.fillStyle=l,t.beginPath(),h.forEach((p,m)=>m?t.lineTo(r+u+p[0],a+f+p[1]):t.moveTo(r+u+p[0],a+f+p[1])),t.fill()}),Pa(t,e,n,2600,.12,i)},1/3.2,1/3.2),cover:wi(512,512,(t,e,n)=>{t.fillStyle="#5d6b45",t.fillRect(0,0,e,n);for(let s=0;s<5200;s++){let r=i()*e,a=i()*n,o=i();t.fillStyle=`rgba(${70+o*110|0},${100+o*110|0},${45+o*60|0},.85)`,t.beginPath(),t.ellipse(r,a,2+i()*5,1+i()*2.5,i()*3.14,0,7),t.fill()}},1/3,1/3),wood:wi(512,512,(t,e,n)=>{for(let s=0;s<8;s++){let r=i()*e;for(let a=0;a<2;a++){let o=190+i()*55|0;t.fillStyle=`rgb(${o},${o-22},${o-50})`,t.fillRect(r+a*256-e,s*64,256,64),t.fillRect(r+a*256,s*64,256,64),t.fillStyle="#0004",t.fillRect(r+a*256-e,s*64,2,64),t.fillRect(r+a*256,s*64,2,64)}for(let a=0;a<26;a++){t.strokeStyle=`rgba(80,45,20,${i()*.16})`;let o=s*64+i()*64;t.beginPath(),t.moveTo(0,o),t.bezierCurveTo(e*.3,o+i()*6-3,e*.6,o+i()*6-3,e,o),t.stroke()}t.fillStyle="#0005",t.fillRect(0,s*64,e,1.5)}},1/1.8,1/1.8),ftile:wi(256,256,(t,e,n)=>{for(let s=0;s<2;s++)for(let r=0;r<2;r++){let a=238+i()*14|0;t.fillStyle=`rgb(${a},${a},${a-3})`,t.fillRect(r*128,s*128,128,128)}Pa(t,e,n,500,.04,i),t.strokeStyle="#0000002c",t.lineWidth=2;for(let s of[0,128,256])t.beginPath(),t.moveTo(s,0),t.lineTo(s,n),t.moveTo(0,s),t.lineTo(e,s),t.stroke()},1/1.2,1/1.2),net:wi(64,64,(t,e,n)=>{t.clearRect(0,0,e,n),t.strokeStyle="#22272a",t.lineWidth=5;for(let s of[-64,-32,0,32,64,96])t.beginPath(),t.moveTo(s,0),t.lineTo(s+64,64),t.moveTo(s+64,0),t.lineTo(s,64),t.stroke()},6,6),vine:(()=>{let t=wi(512,512,(e,n,s)=>{for(let r=0;r<34;r++){let a=i()*n,o=s*(.35+i()*.65),l=a;e.strokeStyle="#6d6a3a",e.lineWidth=1.5,e.beginPath(),e.moveTo(l,0),e.lineTo(l+i()*10-5,o),e.stroke();for(let h=0;h<o;h+=6){let u=i(),f=1-h/o*.35;e.fillStyle=`rgb(${95+u*95|0},${135+u*95|0},${45+u*50|0})`;for(let p of[-1,1]){let m=l+p*(4+i()*5)*f;for(let M of[-n,0,n])e.beginPath(),e.ellipse(m+M,h+i()*5,5.5*f,3.2*f,p*.6+i()-.5,0,7),e.fill()}l=a+Math.sin(h*.02+r)*4}}});return t.wrapT=zi,t})(),big:(()=>{let t=wi(128,128,(e,n,s)=>{for(let r=0;r<9;r++){let a=r*.7+i()*.4,o=150+i()*95|0;e.save(),e.translate(64,66),e.rotate(a),e.fillStyle=`rgb(${o*.8|0},${o},${o*.6|0})`,e.beginPath(),e.moveTo(4,0),e.bezierCurveTo(16,-20,42,-18,60,0),e.bezierCurveTo(42,18,16,20,4,0),e.fill(),e.strokeStyle="#ffffff55",e.lineWidth=1.5,e.beginPath(),e.moveTo(4,0),e.lineTo(58,0),e.stroke(),e.restore()}});return t.wrapS=t.wrapT=zi,t})(),fins:wi(512,512,(t,e,n)=>{t.fillStyle="#eceae4",t.fillRect(0,0,e,n);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=r*128,o=s*128,l=(r+s)%2;t.fillStyle="#8f9290",t.fillRect(a+8,o+12,112,92);let h=t.createLinearGradient(0,o+12,0,o+100);h.addColorStop(0,"#3d4f5d"),h.addColorStop(1,i()>.7?"#a8b7bf":"#6d8290"),t.fillStyle=h,t.fillRect(a+(l?14:52),o+18,62,80),t.fillStyle="#d9d8d2",t.fillRect(a+(l?44:82),o+18,3,80),t.fillRect(a+(l?14:52),o+60,62,3);for(let u=0;u<5;u++){t.fillStyle=u%2?"#dddbd4":"#c3c1ba",t.beginPath();let f=a+(l?80:8)+u*8;t.moveTo(f,o+12+(l?u*3:12-u*3)),t.lineTo(f+6,o+12+(l?u*3:12-u*3)),t.lineTo(f+6,o+104),t.lineTo(f,o+104),t.fill()}t.fillStyle="#c9c7c0",t.fillRect(a,o+112,128,5)}},1/12,1/12.4),leaf:(()=>{let t=wi(128,128,(e,n,s)=>{for(let r=0;r<120;r++){let a=i()*7,o=Math.sqrt(i())*50,l=150+i()*105|0;e.save(),e.translate(64+Math.cos(a)*o,64+Math.sin(a)*o),e.rotate(i()*7),e.fillStyle=`rgb(${l},${l},${l*.85|0})`,e.beginPath(),e.ellipse(0,0,9+i()*5,3.5+i()*2,0,0,7),e.fill(),e.restore()}});return t.wrapS=t.wrapT=zi,t})()}}var Ke=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}tri(t,e,n,s,r,a,o,l){let h=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],u=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];(h[1]*u[2]-h[2]*u[1])*s[0]+(h[2]*u[0]-h[0]*u[2])*s[1]+(h[0]*u[1]-h[1]*u[0])*s[2]<0&&([e,n]=[n,e],[a,o]=[o,a]);for(let[f,p]of[[t,r],[e,a],[n,o]])this.p.push(f[0],f[1],f[2]),this.n.push(s[0],s[1],s[2]),this.u.push(p[0],p[1]),this.c.push(l.r,l.g,l.b)}quad(t,e,n,s,r,a,o){let l=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),h=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),[u,f,p,m]=o||[[0,t[1]],[l,t[1]],[l,t[1]+h],[0,t[1]+h]],M=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],R=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],_=[M[1]*R[2]-M[2]*R[1],M[2]*R[0]-M[0]*R[2],M[0]*R[1]-M[1]*R[0]];_[0]*r[0]+_[1]*r[1]+_[2]*r[2]<0&&([e,s]=[s,e],[f,m]=[m,f]),this.tri(t,e,n,r,u,f,p,a),this.tri(t,n,s,r,u,p,m,a)}flat(t,e,n,s,r){let a=u=>{let f=[];for(let p=0;p<u.length;p+=2)f.push(new Vt(u[p],u[p+1]));return f},o=a(t),l=e.map(a);us.isClockWise(o)&&o.reverse(),l.forEach(u=>us.isClockWise(u)||u.reverse());let h=[o,...l].flat();for(let[u,f,p]of us.triangulateShape(o,l)){let m=[h[u],h[f],h[p]];s&&m.reverse();let M=m.map(_=>[_.x,n,_.y]),R=m.map(_=>[_.x,_.y]);this.tri(M[0],M[1],M[2],[0,s?1:-1,0],R[0],R[1],R[2],r)}}box(t,e,n,s,r,a,o,l){let h=Math.cos(r),u=Math.sin(r),f=(m,M)=>[t+m*n/2*h-M*s/2*u,e+m*n/2*u+M*s/2*h],p=[f(-1,-1),f(1,-1),f(1,1),f(-1,1)];for(let m=0;m<4;m++){let M=p[m],R=p[(m+1)%4],_=[(M[0]+R[0])/2-t,0,(M[1]+R[1])/2-e],v=Math.hypot(_[0],_[2])||1;this.quad([M[0],a,M[1]],[R[0],a,R[1]],[R[0],o,R[1]],[M[0],o,M[1]],[_[0]/v,0,_[2]/v],l)}this.quad(...p.map(m=>[m[0],o,m[1]]),[0,1,0],l,p)}beam(t,e,n,s){let r=ke(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=(Math.abs(r.y)>.95?ke(1,0,0):ke(0,1,0)).cross(r).normalize().multiplyScalar(n/2),o=r.clone().cross(a).normalize().multiplyScalar(n/2),l=(h,u,f)=>[h[0]+a.x*u+o.x*f,h[1]+a.y*u+o.y*f,h[2]+a.z*u+o.z*f];for(let[h,u,f,p]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){let m=ke(0,0,0).addScaledVector(a,h+f).addScaledVector(o,u+p).normalize();this.quad(l(t,h,u),l(t,f,p),l(e,f,p),l(e,h,u),[m.x,m.y,m.z],s)}}mesh(t,e=!0,n=!0){if(!this.p.length)return null;let s=new mi;s.setAttribute("position",new yn(this.p,3)),s.setAttribute("normal",new yn(this.n,3)),s.setAttribute("uv",new yn(this.u,2)),s.setAttribute("color",new yn(this.c,3));let r=new qn(s,t);return r.castShadow=e,r.receiveShadow=n,r}},F1=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};function O1(i){let{place:t,canvas:e}=i,n=i.real||null,s=t.m/1e3,r=Math.max(...t.levels.map(d=>d.h)),a=500,o=r/2,l=d=>(d-a)*s,h=d=>(d-o)*s,u=d=>d/s+a,f=d=>d/s+o,p=t.levels.length,m=n?n.elev:t.levels.map((d,E)=>E*4),M=n?n.top:p*4,R=d=>d.map((E,x)=>x%2?h(E):l(E)),_=new uh({canvas:e,antialias:!0,powerPreference:"high-performance"}),v=Math.min(screen.width,screen.height)<500,L=Math.min(devicePixelRatio||1,2);_.setPixelRatio(L),_.shadowMap.enabled=!0,_.shadowMap.type=Tr,_.shadowMap.autoUpdate=!1,_.toneMapping=Io,_.localClippingEnabled=!1;let N=new ma,P=new Ui(50,1,.3,2500),U=U1(),b=d=>new pn(d),y=(d,E={})=>new Ei({map:d,vertexColors:!0,side:bi,...E}),I=new ss({side:Ri,depthWrite:!1,fog:!1,uniforms:{a:{value:b("#3f86cf")},b:{value:b("#dcebf3")},cl:{value:1}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;uniform float cl;varying vec3 v;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}void main(){vec3 d=normalize(v);float h=clamp(d.y,0.,1.);vec3 c=mix(b,a,pow(h,.55));if(d.y>.03){vec2 q=d.xz/(d.y+.12)*1.3;float f=0.,w=.5;for(int i=0;i<5;i++){f+=w*ns(q);q=q*2.03+vec2(1.7,9.2);w*=.5;}c=mix(c,mix(b,vec3(1.),.75),smoothstep(.48,.8,f)*smoothstep(.03,.25,d.y)*cl);}float s=max(dot(d,normalize(vec3(-.55,1.05,.42))),0.);c+=vec3(1.,.93,.8)*(pow(s,900.)*4.+pow(s,24.)*.12)*cl;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),q=new qn(new fs(1800,24,12),I);N.add(q),N.fog=new so("#dcebf3",260,1500);let F=new Po("#fff1d8",2.9),J=new Eo("#dcecff","#c9c0ae",2.05),j=Math.max(t.m,r*s);F.castShadow=!0,F.shadow.mapSize.set(v?2048:4096,v?2048:4096),F.position.set(-j*.55,j*1.05,j*.42),Object.assign(F.shadow.camera,{left:-j*.85,right:j*.85,top:j*.85,bottom:-j*.85,near:1,far:j*3}),F.shadow.bias=-6e-4,F.shadow.normalBias=.25,N.add(F,J);let Y=new Ea(_),st=new ma;st.add(new qn(new fs(50,16,8),I));let ht=new qn(new Qs(50,16),new Ai({color:"#7d8272"}));ht.rotation.x=-Math.PI/2,ht.position.y=-4,st.add(ht);let St=Y.fromScene(st,.02).texture;Y.dispose();let ot={lm:{value:null},wk:{value:.5},eL:{value:m},org:{value:new Gn(l(0),h(0),1e3*s,r*s)}};function Lt(d,E){return d.onBeforeCompile=x=>{Object.assign(x.uniforms,{lm:ot.lm,wk:ot.wk,eL:ot.eL,org:ot.org}),E&&(x.uniforms.eR={value:E.a},x.uniforms.eD={value:E.d}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
wP=(modelMatrix*wq).xyz;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D lm;uniform float wk;uniform float eL[${p}];uniform vec4 org;`+(E?`uniform vec4 eR[${E.a.length}];uniform vec2 eD[${E.a.length}];`:"")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{int li=0;for(int i=0;i<${p};i++)if(wP.y>=eL[i]-.25)li=i;vec2 g=(wP.xz-org.xy)/org.zw;if(g.x>0.&&g.y>0.&&g.x<1.&&g.y<1.&&wP.y<${(M+.2).toFixed(1)}){vec4 q=texture2D(lm,(vec2(float(li-(li/4)*4),float(li/4))+clamp(g,.004,.996))*vec2(.25,${p>4?"0.5":"1."}));float ao=mix(q.b,1.,smoothstep(0.,1.4,wP.y-eL[li]));reflectedLight.indirectDiffuse*=mix(.5,1.,q.r)*ao;reflectedLight.directDiffuse*=mix(.7,1.,ao);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.84,.62)*q.g*wk*ao;}}`),E&&(x.fragmentShader=x.fragmentShader.replace("void main() {",`void main() {
for(int i=0;i<${E.a.length};i++){vec2 q=wP.xz-eR[i].xy;if(abs(dot(q,eD[i]))<eR[i].z&&abs(dot(q,vec2(-eD[i].y,eD[i].x)))<eR[i].w)discard;}`))},d.customProgramCacheKey=()=>"lit"+(E?E.a.length:0),d}let dt=(d,E)=>Lt(y(d,E)),ct={wall:dt(U.concrete),tile:y(U.tile),paver:dt(U.paver),road:dt(U.road),grass:dt(U.grass),plain:dt(null),raw:dt(U.raw),brick:dt(U.brick),stone:dt(U.stone),cover:dt(U.cover),wood:dt(U.wood),ftile:dt(U.ftile),net:y(U.net,{transparent:!0,depthWrite:!1,opacity:.85}),vine:y(U.vine,{alphaTest:.35}),glow:new Ai({vertexColors:!0,toneMapped:!1}),glass:new wr({color:"#a9c4cc",metalness:.55,roughness:.08,envMap:St,envMapIntensity:.9,transparent:!0,opacity:.34,side:bi,depthWrite:!1})},Kt={walk:["raw","#cbc9c2"],road:["road","#83878a"],park:["raw","#a9aba8"],grass:["grass","#86a35c"]},ce=t.levels.map((d,E)=>d.rooms.map((x,C)=>{let V=x[6]?x[6].slice():[x[1],x[2],x[1]+x[3],x[2],x[1]+x[3],x[2]+x[4],x[1],x[2]+x[4]];if(N1(V)<0){let at=[];for(let ut=V.length-2;ut>=0;ut-=2)at.push(V[ut],V[ut+1]);V=at}let Z=V.filter((at,ut)=>!(ut%2)),Mt=V.filter((at,ut)=>ut%2),et=x[1]+x[3]/2,G=x[2]+x[4]/2;return Gi(V,et,G)||(et=Z.reduce((at,ut)=>at+ut)/Z.length,G=Mt.reduce((at,ut)=>at+ut)/Mt.length),{r:x,p:V,l:E,i:C,name:x[0]||(x[7]?"Unit "+x[7]:""),x:et,y:G,bb:[Math.min(...Z),Math.min(...Mt),Math.max(...Z),Math.max(...Mt)],pav:n&&/^GP/.test(x[7]||""),kiosk:n&&/-K\d/.test(x[7]||"")}})),qe=t.levels.map((d,E)=>n?n.floors[E]:[[d.base||[0,0,1e3,0,1e3,d.h,0,d.h],[],"walk"]]),xt=(d,E,x)=>ce[d].find(C=>E>=C.bb[0]&&E<=C.bb[2]&&x>=C.bb[1]&&x<=C.bb[3]&&Gi(C.p,E,x)),Yt=(d,E,x)=>qe[d].some(C=>Gi(C[0],E,x)&&!C[1].some(V=>Gi(V,E,x)))||!!xt(d,E,x),xe=(d,E,x)=>{for(let C=d+1;C<p;C++)if(Yt(C,E,x))return m[C];return 0},be=t.levels.map(()=>{let d=new ti;return d.lid=new ti,d.tags=new ti,d.add(d.lid,d.tags),N.add(d),d}),ne=new ti;N.add(ne);let Ve=[],zn=[],Re=t.levels.map(()=>[]),hn=[],xn=new Map;ce.flat().forEach(d=>{d.r[0]&&!xn.has(d.r[0])&&(xn.set(d.r[0],hn.length),hn.push(d))});let Et=8,$t=Math.max(1,Math.ceil(Math.max(1,hn.length)/Et)),Ht=document.createElement("canvas");Ht.width=2048,Ht.height=Math.min(4096,$t*48);let ye=256,te=Ht.height/$t,Ye=Ht.getContext("2d"),Be=[["#1d2a35","#fff"],["#fff","#1d2a35"],["#12664f","#fff"],["#a3242b","#fff"],["#f4c63d","#2a2110"],["#25407a","#fff"],["#efe6d6","#5a3a22"],["#2b2b2b","#ffd98a"],["#e6772e","#fff"],["#5b3a78","#fff"]],_n=[[/BookXcess/,["#1f1f1f","#ffffff"]],[/Village Grocer/,["#2f6b3c","#ffffff"]],[/DIY/,["#ffd400","#1c1c1c"]],[/Watsons/,["#0a8f96","#ffffff"]],[/Luckin/,["#1f3f9e","#ffffff"]],[/Mixue/,["#d4252c","#ffffff"]],[/Chagee/,["#1f3a70","#f3ead6"]],[/Burger King/,["#f3e7d3","#c8351f"]],[/Anytime/,["#4b2d7f","#ffffff"]],[/Eco Shop/,["#1d8f4d","#ffffff"]],[/MyNews/,["#d9272e","#ffffff"]],[/Focus Point/,["#ffffff","#cc2030"]],[/San Francisco/,["#6a1f2b","#f6ead2"]]],Sn=d=>{let E=7;for(let x of d)E=E*31+x.charCodeAt(0)>>>0;return E};hn.forEach((d,E)=>{let x=E%Et*ye,C=(E/Et|0)*te,[V,Z]=(_n.find(G=>G[0].test(d.r[0]))||[0,Be[Sn(d.r[0])%Be.length]])[1];Ye.fillStyle=V,Ye.fillRect(x,C,ye,te),Ye.fillStyle=Z,Ye.textAlign="center",Ye.textBaseline="middle";let Mt=te*.62;Ye.font=`800 ${Mt}px system-ui,sans-serif`;let et=Ye.measureText(d.r[0]).width;et>ye-16&&(Mt*=(ye-16)/et,Ye.font=`800 ${Mt}px system-ui,sans-serif`),Ye.fillText(d.r[0],x+ye/2,C+te/2+1)});let En=new is(Ht);En.colorSpace=ri,En.anisotropy=_.capabilities.getMaxAnisotropy();let X=new Ai({map:En,toneMapped:!1,side:bi}),ei=new Ai({map:En,toneMapped:!1,side:bi,polygonOffset:!0,polygonOffsetFactor:-4}),mn=d=>{let E=d%Et/Et,x=1-(d/Et|0)/$t;return[[E,x-1/$t],[E+1/Et,x-1/$t],[E+1/Et,x],[E,x]]},Qe=b("#fff"),Gt=(n?n.esc:[]).map(([d,E,x,C,V,Z])=>{let Mt=m[V]-m[C],et=Mt/Math.tan(Z==="t"?.21:.55),G=x*Math.PI/180,at=Math.cos(G),ut=Math.sin(G),At=l(d),kt=h(E);return{f:C,t:V,rise:Mt,run:et,dx:at,dz:ut,an:G,x:At,z:kt,lo:[At-at*(et/2+1),kt-ut*(et/2+1)],hi:[At+at*(et/2+1),kt+ut*(et/2+1)],w:Z==="t"?1.5:1.1,belt:Z==="t"}});function Hn(d,E){let x=Gt.filter(C=>C.t===E);return!x.length||!d.onBeforeCompile?d:Lt(d.clone(),{a:x.map(C=>{let V=-C.run/2+C.run*li(1-2.6/C.rise,0,.5),Z=C.run/2-.15;return new Gn(C.x+C.dx*(V+Z)/2,C.z+C.dz*(V+Z)/2,(Z-V)/2,C.w/2+.35)}),d:x.map(C=>new Vt(C.dx,C.dz))})}let Le=t.levels.map(()=>[]),pe=t.levels.map(()=>[]),D=(n?n.pav:[]).map(([d,E,x,C])=>({x:l(d),z:h(E),u:d,v:E,r:x*s,top:C})),w=(d,E,x,C)=>Gt.some(V=>{if(d<V.f||d>V.t)return!1;let Z=E-V.x,Mt=x-V.z;return Math.abs(Z*V.dx+Mt*V.dz)<V.run/2+2+C&&Math.abs(-Z*V.dz+Mt*V.dx)<V.w/2+.3+C}),tt=n&&n.courts,Rt=tt?((d,E)=>(x,C)=>[l(tt.x)+x*d-C*E,h(tt.y)+x*E+C*d])(Math.cos(tt.a),Math.sin(tt.a)):null;if(tt)for(let d=-tt.w+1.5;d<tt.w;d+=2.6)for(let E=-tt.d+1.5;E<tt.d;E+=2.6){let x=Rt(d,E);Le[tt.l].push([x[0],x[1],1.7])}let Pt=n?[l(500),h(800)]:[0,0],Xt=(d,E,x)=>[0,1,2,3,4,5,6,7].map(C=>[d+Math.cos(C*Math.PI/4)*x,E+Math.sin(C*Math.PI/4)*x]),Wt=(d,E,x,C)=>!Le[d].some(V=>Math.hypot(V[0]-E,V[1]-x)<V[2]+C)&&!w(d,E,x,C)&&!xt(d,u(E),f(x))&&Yt(d,u(E),f(x))&&Xt(E,x,C).every(V=>!xt(d,u(V[0]),f(V[1]))&&Yt(d,u(V[0]),f(V[1])));for(let d of D){d.out=Math.min(d.r*1.34,...D.filter(E=>E!==d).map(E=>Math.hypot(E.x-d.x,E.z-d.z)-E.r-.5));for(let E=4;E<=Math.min(p-1,d.top+1);E++)for(;d.out>d.r*1.05&&Xt(d.x,d.z,d.out).some(x=>Yt(E,u(x[0]),f(x[1])));)d.out-=.15;for(let E=2;E<=d.top;E++)Le[E].push([d.x,d.z,d.out+.3])}let bt=[];n&&t.levels.forEach((d,E)=>d.pins.forEach(x=>{if(x[0]!=="lift")return;let C=l(x[1]),V=h(x[2]),Z=bt.find(et=>Math.hypot(et.x-C,et.z-V)<7),Mt=Z&&Wt(E,Z.x,Z.z,1.3)?[Z.x,Z.z]:null;for(let et=0;et<9&&!Mt;et+=.6)for(let G=0;G<12&&!Mt;G++){let at=C+Math.cos(G*.524)*et,ut=V+Math.sin(G*.524)*et;Wt(E,at,ut,1.3)&&(Mt=[at,ut])}Mt&&(bt.push({l:E,x:Mt[0],z:Mt[1]}),Le[E].push([Mt[0],Mt[1],1.7]))}));let wt=[];(n&&n.trees||[]).forEach((d,E)=>d.forEach(x=>{let C=l(x[0]),V=h(x[1]);if(!Wt(E,C,V,.5))return;let Z=8+(x[0]*7+x[1])%5;for(let Mt of[Z,10,8.5,7,5.6,4.4])for(let et of[1,.8,.62]){let G=x[2]*s*et,at=m[E]+Mt,ut=!0;for(let At=E+1;At<p&&ut&&!(m[At]>at+G);At++)Yt(At,u(C),f(V))?ut=!1:m[At]>at-G*.8&&(ut=Xt(C,V,G*.95).every(kt=>!Yt(At,u(kt[0]),f(kt[1]))));if(ut&&!D.some(At=>m[Math.min(p-1,At.top+1)]+2>at-G*.8&&Math.hypot(At.x-C,At.z-V)<At.out+G*.9)&&!ce[E].some(At=>!At.pav&&at-G<m[E]+4&&Math.hypot(li(u(C),At.bb[0],At.bb[2])-u(C),li(f(V),At.bb[1],At.bb[3])-f(V))*s<G)){wt.push(Object.assign([C,m[E],V,G,E],{h:Mt})),Le[E].push([C,V,.5]),pe[E].push([C,V,.24]);return}}}));let Dt=Ia(4242),we=new Es(1,1,1),k=["#e9e6df","#dcd9d2","#e4ddd0","#d6dad8"].map(b),_t=b("#33383b"),Ut=b("#c9c6bf"),Zt=i.col.map(d=>b(d).lerp(b("#fff"),.45)),re=d=>/caf|coffee|kopi|tea|chagee|mixue|restor|kitchen|food|noodle|chicken|burger|pizza|bak|sushi|grill|bbq|nasi|mee|cuisine|dapur|zuby|rasa|botanist|thai|korean|cream|dessert|bistro|hot|brew|eat|luckin|barba|steak|western|juice|bubble/i.test(d)?"food":/salon|hair|barber|nail|beaut|spa|lash|cut|wellness|physio|massage/i.test(d)?"care":/mart|grocer|shop|pharm|watson|news|store|book|eco|optic|phone|talk|vape|mobile|gadget|fashion|cloth|pet/i.test(d)?"shop":/kinder|academy|school|music|learn|tuition|studio|art/i.test(d)?"class":/gym|fit|martial|pilates|yoga|dance/i.test(d)?"gym":"desk",he=[[/BookXcess/,{fl:["raw","#b9b6ae"],wall:["books"],mid:["books2","books2","table"],rows:3.4,till:"till",bays:1,tone:["#ffffff","#c2423a"]}],[/Village Grocer/,{fl:["ftile","#e9e6dd"],wall:["fridge","fridge","produce"],mid:["aisle"],rows:2.9,till:"belt",door:"produce",tone:["#2f6b3c","#ffffff"]}],[/Bakez Grocer|MyNews|Emart|Kedai Mari/i,{fl:["ftile","#eceae4"],wall:["fridge","rack"],mid:["aisle"],rows:2.5,till:"till",back:"drinks"}],[/Eco Shop|DIY/i,{fl:["ftile","#ecebe6"],wall:["aisle1"],mid:["aisle"],rows:2.6,till:"belt"}],[/Watsons|iTherbs|Kaysha|Jin Gwan|Botanist Services|Kurechii/i,{fl:["ftile","#f3f3f1"],wall:["cosmetic"],mid:["aisle"],rows:2.6,till:"till",back:"cosmetic"}],[/Food Court/i,{fl:["ftile","#d9d2c2"],wall:["stall"],mid:["long"],rows:2.9}],[/Burger King|Fuel Shack|Wallace|Dokebi|Ayam Gepuk|Zans Pizza|Hot & Roll|Geprek/i,{fl:["ftile","#cfc6b8"],wall:["booth"],mid:["food","booth"],till:"bar",back:"fryer"}],[/Mixue|Chagee|Auntea|Cha Tra Mue|Wow Tea|Kocha|HWC|Luckin|Celsius|Coffee|Kopi|Maybematcha|Matcha|Tinklewave/i,{fl:["wood","#c9a27a"],wall:["sofa","shelfy"],mid:["round","food","round"],till:"bar",back:"brew"}],[/Pastribella|Baker|Toast|Dessert|Dotty/i,{fl:["wood","#d8bd97"],wall:["sofa","bread"],mid:["round","food"],till:"cakes",back:"brew"}],[/Bored/i,{fl:["wood","#a9825c"],wall:["games"],mid:["play"],till:"till"}],[/Shisha/i,{fl:["wood","#6f4f3a"],wall:["sofa"],mid:["pipe"],till:"till"}],[/Esport|Virtual Space/i,{fl:["raw","#3a3f48"],wall:["pc"],mid:["pc"],rows:2.5,till:"till",back:"drinks"}],[/Focus Point|Optique|Optometry/i,{fl:["wood","#dcc7a4"],wall:["specs"],mid:["case","mirror"],till:"case"}],[/UR By Switch|iTools|Digital Pylot/i,{fl:["wood","#e0d2b8"],wall:["gadget"],mid:["phones"],till:"till"}],[/Vape/i,{fl:["raw","#6d7276"],wall:["cosmetic"],mid:["case"],till:"case"}],[/Anytime|Glam Fit|Kinofit|Terus Tumboh|Stealzone/i,{fl:["raw","#4b5055"],wall:["dumb","tread","mirrorw"],mid:["tread","bench","press"],till:"till"}],[/Pilates|Yoga|Barre/i,{fl:["wood","#d9b98c"],wall:["mirrorw"],mid:["mat"],rows:2.2,till:"till"}],[/Gymnastic/i,{fl:["raw","#3f6fa8"],wall:["crash"],mid:["beamg","crash","vault"]}],[/Fight|Hammerfist|Taekwondo|Self Defense|SheFights/i,{fl:["raw","#b13a34"],wall:["bag","mirrorw"],mid:["bag","mat"]}],[/Clean Pro/i,{fl:["ftile","#dfe9ee"],wall:["washer"],mid:["fold"]}],[/Dental|Pergigian/i,{fl:["ftile","#eef2f2"],wall:["wait","cabinet"],mid:["dent"],till:"till",back:"cabinet"}],[/Haemodialysis/i,{fl:["ftile","#e6eeee"],wall:["dialysis"],mid:["dialysis"],rows:2.6,till:"till"}],[/Clinic|Klinik|Medical|Healthcare|Avisena|Medlife|Laser/i,{fl:["ftile","#e9eff0"],wall:["wait","cabinet"],mid:["bed"],till:"till",back:"cabinet"}],[/Veterinary/i,{fl:["ftile","#e3ebe4"],wall:["cage","wait"],mid:["bed"],till:"till",back:"cabinet"}],[/Hair|Barba Bros|Cut|Barber|Salon|MPW Sanam/i,{fl:["wood","#cdb08a"],wall:["care"],mid:["wash","care"],till:"till"}],[/Beaut|Lash|Spa|Urut|Alchemy|Yang Li|Zen Den/i,{fl:["wood","#dcc3a2"],wall:["cosmetic","sofa"],mid:["bed"],till:"till"}],[/Pre School|Preschool|Child|QDees|QKids|Kidz|Kids|Garten|Kiddo|Little Master|Dino|Green Shoots|Discovery/i,{fl:["wood","#e2c79c"],wall:["cubby","board"],mid:["tiny","rug"]}],[/Music/i,{fl:["wood","#b98f62"],wall:["guitar"],mid:["piano","drum"],till:"till"}],[/Film|Picture|Shutter|Lawa|Next Studio|Bolt Studio|Fusion Studio/i,{fl:["raw","#b9bcbd"],wall:["cabinet"],mid:["shoot","desk"]}],[/Academy|Eduwis|English|Learning|Baihaqi|Studylab|Ebright|La Bright|Art\b|Training|Go Learn|Acumen/i,{fl:["ftile","#dfe6e6"],wall:["board","cabinet"],mid:["class"],rows:2}],[/Fashion|Emporium|Ilham|Luxury|Farahs|Gisomo|Antibodi|Pyjamas|Tackle Classic|2 Monsters|Ahorro|Embun|Sabrina|Glass Galore|AJ Wonderland/i,{fl:["wood","#dac6a6"],wall:["rail"],mid:["rail","dummy"],till:"till"}],[/Curtain/i,{fl:["wood","#cbb08a"],wall:["drape"],mid:["fold"],till:"till"}],[/Kuma Journals|Print Here|Candle|Balloon|OWL Baby|Lume|Bits and Blob/i,{fl:["wood","#e0cdae"],wall:["gifts"],mid:["gifttable"],till:"till"}],[/Money Changer/i,{till:"rates"}],[/Glassbox|Lounge|Tamarind Suites|Avenue/i,{fl:["wood","#b99a77"],wall:["sofa"],mid:["round","sofa2"]}]],$e={food:{wall:["sofa","shelfy"],mid:["food","food","booth"],till:"till",back:"shelfy"},shop:{wall:["rack"],mid:["shop"]},care:{wall:["care"],mid:["care"]},gym:{wall:["mirrorw"],mid:["gym"]},class:{wall:["board","low"],mid:["class"]},desk:{wall:["cabinet","low"],mid:["pod","desk","desk","meet"],back:"cabinet"}},Bt=(d,E)=>(he.find(x=>x[0].test(d))||[0,$e[E]])[1],sn={till:[1.15,.32],bar:[1.5,.36],cakes:[1.5,.4],belt:[1.4,.5],case:[.95,.34],rates:[.8,.3],books2:[1.15,.36],aisle:[1.2,.42],table:[.9,.5],long:[1.3,.85],booth:[.7,.95],round:[.75,.75],play:[1,1],pipe:[.95,.95],pc:[.75,.75],phones:[1.1,.45],mirror:[.4,.3],tread:[.45,.95],bench:[.7,.8],press:[.95,.75],mat:[.35,.95],crash:[1,.6],beamg:[1.6,.3],vault:[.6,.8],bag:[.35,.35],fold:[.95,.45],dent:[.75,1],dialysis:[.75,.85],bed:[.45,1],wash:[.45,.75],tiny:[.75,.75],rug:[1,.9],piano:[.8,.7],drum:[.8,.7],shoot:[1.2,1.2],class:[.6,.75],rail:[.8,.32],dummy:[.35,.35],gifttable:[.8,.5],sofa2:[1,1],pod:[1.3,1.25],meet:[1.2,1],produce:[1,.4],food:[1.2,.46],shop:[1,.38],care:[1,.5],gym:[.95,.65],desk:[.7,.8]},Ne={care:[.7,.24],tread:[.45,.95],pc:[.75,.75],stall:[1.1,.7],washer:[1,.36],fridge:[1.08,.36],cage:[1,.34],dialysis:[.75,.85],booth:[.7,.95],bag:[.35,.35],crash:[1,.3],guitar:[1,.2],mirrorw:[1,.1],board:[1,.1],drape:[1,.16],produce:[1,.4],rail:[.8,.32]},ue=["#f3efe6","#efeeea","#e9e2d2","#e2e6e2","#f1e8dc"].map(b),fn=["#5f7a68","#a8553f","#38434c","#c79a55","#7d8f9c","#e4dccb","#8a6a50"].map(b),Yn=b("#fff1cf"),Vi=["#cfe08a","#b4cf7a","#dbe69c","#9fbd68"].map(b),La={food:[["wood","#c79a6d"],["brick","#d8b8a6"],["ftile","#d9d4c8"],["wood","#8f6a4a"]],shop:[["ftile","#f0efea"],["raw","#d9d7d0"]],care:[["wood","#d8bd97"],["ftile","#efe9e2"]],gym:[["raw","#5a6064"],["wood","#c9a06a"]],class:[["wood","#dcc09a"],["ftile","#dfe8ea"]],desk:[["raw","#a7acaf"],["wood","#b99a77"],["ftile","#e4e4e0"]]},Ir=t.levels.map(()=>[]),Lr=t.levels.map(()=>[]),Da=d=>{let E=document.createElement("canvas");E.width=E.height=128;let x=E.getContext("2d");d(x,Ia(91));let C=new is(E);return C.colorSpace=ri,C.anisotropy=4,Lt(new Ei({map:C}))},Wo=Da((d,E)=>{d.fillStyle="#3a2c22",d.fillRect(0,0,128,128);for(let x=0;x<128;){let C=8+E()*11,V=96+E()*32,Z=["#fff","#e9dcc8","#cfe0ea","#f0cfc6","#d6e6cf","#8d8d95","#f3e6b8","#c9b9dc"][E()*8|0];d.fillStyle=Z,d.fillRect(x,128-V,C-1.2,V),d.fillStyle="#0004",d.fillRect(x+C*.3,128-V*.85,C*.3,V*.45),d.fillStyle="#0003",d.fillRect(x,128-V*.2,C-1.2,5),x+=C}}),Ls=Da((d,E)=>{d.fillStyle="#5a5a58",d.fillRect(0,0,128,128);for(let x=0;x<4;x++){let C=x*32,V=104+E()*22;d.fillStyle="#fff",d.fillRect(C+1,128-V,29,V),d.fillStyle=["#e8d9b8","#c9dcea","#f0d0c8","#d5e6cc"][x],d.fillRect(C+4,128-V*.72,23,V*.42),d.fillStyle="#0005",d.fillRect(C+7,128-V*.62,17,5),d.fillRect(C+7,128-V*.5,11,4)}}),ar=new Ai({toneMapped:!1});ct.dark=y(null),ct.inst=Lt(new Ei);let or=[];if((n&&t.levels[4]?t.levels[4].flats.find(d=>d[0]===2):null)&&D.length){let d=[D.reduce((x,C)=>x+C.x,0)/D.length,D.reduce((x,C)=>x+C.z,0)/D.length],E=D.slice().sort((x,C)=>Math.atan2(x.z-d[1],x.x-d[0])-Math.atan2(C.z-d[1],C.x-d[0]));E.forEach((x,C)=>{let V=E[(C+1)%E.length];or.push([x.x,x.z,V.x,V.z,1.1]);let Z=Math.hypot(x.x-d[0],x.z-d[1])||1;or.push([x.x,x.z,x.x+(x.x-d[0])/Z*16,x.z+(x.z-d[1])/Z*16,1])})}let lr=(d,E,x)=>{let C=x[2]-x[0],V=x[3]-x[1],Z=li(((d-x[0])*C+(E-x[1])*V)/(C*C+V*V||1),0,1);return Math.hypot(d-x[0]-C*Z,E-x[1]-V*Z)},Na=(d,E,x)=>d===2&&(or.some(C=>lr(E,x,C)<C[4]+.5)||D.some(C=>Math.hypot(C.x-E,C.z-x)<C.out+1.2)),Ws=[[262,512],[300,522],[345,508],[390,512],[430,500],[452,512]].map(d=>[l(d[0]),h(d[1])]),cr=(d,E,x)=>Ws.some((C,V)=>V&&lr(d,E,[...Ws[V-1],...C])<.7+x),Xo=n&&t.levels[2].flats.find(d=>d[0]===1);function qo(d,E){let x=d("stone"),C=b("#cfc8b8"),V=(G,at)=>Xo&&Gi(Xo[1],u(G),f(at));for(let G of or){let at=Math.hypot(G[2]-G[0],G[3]-G[1]),ut=(G[2]-G[0])/at,At=(G[3]-G[1])/at,kt=G[4];for(let De=0;De<at;De+=1){let Se=G[0]+ut*(De+.5),Jt=G[1]+At*(De+.5);if(!V(Se,Jt))continue;let ve=[[De,-kt],[De+1.02,-kt],[De+1.02,kt],[De,kt]].map(zt=>[G[0]+ut*zt[0]-At*zt[1],G[1]+At*zt[0]+ut*zt[1]]);x.quad(...ve.map(zt=>[zt[0],E+.05,zt[1]]),[0,1,0],C,ve)}}for(let G of D)x.flat(Array.from({length:48},(at,ut)=>ut%2?G.z+Math.sin((ut>>1)*Math.PI/12)*(G.out+1.1):G.x+Math.cos((ut>>1)*Math.PI/12)*(G.out+1.1)),[],E+.05,!0,C);let Z=new Ke,Mt=d("stone");for(let G=1;G<Ws.length;G++){let at=Ws[G-1],ut=Ws[G],At=Math.hypot(ut[0]-at[0],ut[1]-at[1]),kt=[-(ut[1]-at[1])/At,(ut[0]-at[0])/At],De=Se=>[[at[0]-kt[0]*Se,at[1]-kt[1]*Se],[ut[0]-kt[0]*Se,ut[1]-kt[1]*Se],[ut[0]+kt[0]*Se,ut[1]+kt[1]*Se],[at[0]+kt[0]*Se,at[1]+kt[1]*Se]];Mt.quad(...De(.95).map(Se=>[Se[0],E+.03,Se[1]]),[0,1,0],b("#8f8a7c"),De(.95)),Z.quad(...De(.62).map(Se=>[Se[0],E+.04,Se[1]]),[0,1,0],Qe)}let et=Z.mesh(new wr({color:"#4f7d80",roughness:.06,metalness:.5,envMap:St,envMapIntensity:1.2}),!1,!0);be[2].add(et)}for(let d=0;d<p;d++){let E=be[d],x=m[d],C=new Ke,V=new Ke,Z=new Ke,Mt=[new Ke,new Ke,new Ke,new Ke],et=new Ke,G={},at=[],ut=new Ke,At=new Ke,kt=new Ke,De=new Ke,Se=new Ke,Jt=[],ve=c=>G[c]||(G[c]=new Ke);for(let c of qe[d]){let[g,S]=Kt[c[2]]||Kt.walk,B=R(c[0]),$=c[1].map(R);ve(g).flat(B,$,x-.02*qe[d].indexOf(c)*-1,!0,b(S)),C.flat(B,$,x-.28,!1,Ut);for(let H of[B,...$])for(let yt=0;yt<H.length;yt+=2){let Nt=(yt+2)%H.length,Ft=Math.hypot(H[Nt]-H[yt],H[Nt+1]-H[yt+1])||1;C.quad([H[yt],x-.28,H[yt+1]],[H[Nt],x-.28,H[Nt+1]],[H[Nt],x,H[Nt+1]],[H[yt],x,H[yt+1]],[(H[Nt+1]-H[yt+1])/Ft,0,(H[yt]-H[Nt])/Ft],Ut)}}if(n&&(t.levels[d].flats||[]).forEach((c,g)=>{if(c[0]===2||c[0]===0||c[0]===3&&d>2)return;let[S,B]=c[0]===1?Kt.grass:c[0]===3?Kt.park:Kt.walk;if(c[0]===1&&d!==2&&d!==4)return;let $=R(c[1]);n.courts&&/Pickle/.test(c[2])||ve(c[0]===1?"cover":S).flat($,[],x+(d>2?.045:.015)+g*.004,!0,b(c[0]===1?"#d3dcb4":B))}),n&&d===2&&qo(ve,x),n&&n.lanes){for(let[c,g,S]of n.lanes)if(c===d){let B=R(S);for(let $=2;$<B.length;$+=2){let H=B[$-2],yt=B[$-1],Nt=Math.hypot(B[$]-H,B[$+1]-yt),Ft=(B[$]-H)/Nt,Tt=(B[$+1]-yt)/Nt;for(let qt=0;qt<Nt;qt+=1){let Me=H+Ft*(qt+.5),me=yt+Tt*(qt+.5),Fe=g/2;if([-Fe-.3,0,Fe+.3].some(Xe=>xt(d,u(Me-Tt*Xe),f(me+Ft*Xe))||!Yt(d,u(Me-Tt*Xe),f(me+Ft*Xe))))continue;let _e=(Xe,an,Ze)=>{let Dn=H+Ft*Xe,On=yt+Tt*Xe;return[Dn-Tt*an,Ze,On+Ft*an]},un=(Xe,an,Ze,Dn,On,Ie,vt)=>{let Qt=[_e(an,Dn,Ie),_e(Ze,Dn,Ie),_e(Ze,On,Ie),_e(an,On,Ie)];ve(Xe).quad(...Qt,[0,1,0],vt,Qt.map(We=>[We[0],We[2]]))};un("road",qt,Math.min(Nt,qt+1.05),-Fe,Fe,x+.05,b("#8a8d90"));for(let Xe of[-1,1])un("plain",qt,Math.min(Nt,qt+1.05),Xe*Fe-.06,Xe*Fe+.06,x+.06,b("#e9d38a"));qt%5<2&&un("plain",qt,qt+1,-.06,.06,x+.06,Qe)}}}}if(n)for(let c of qe[d])for(let g of d>1?[c[0],...c[1]]:c[1])for(let S=0;S<g.length;S+=2){let B=(S+2)%g.length,$=l(g[S]),H=h(g[S+1]),yt=l(g[B])-$,Nt=h(g[B+1])-H,Ft=Math.hypot(yt,Nt);if(Ft<.3)continue;let Tt=Math.max(1,Math.round(Ft/2)),qt=Math.atan2(Nt,yt),Me=0,me=0;for(let Fe=0;Fe<Tt;Fe++){let _e=Fe/Tt,un=(Fe+1)/Tt,Xe=(_e+un)/2,an=$+yt*Xe,Ze=H+Nt*Xe,Dn=[1,-1].map(Oe=>[an+Nt/Ft*.45*Oe,Ze-yt/Ft*.45*Oe]),On=Dn.map(Oe=>Yt(d,u(Oe[0]),f(Oe[1])));if(Dn.some(Oe=>xt(d,u(Oe[0]),f(Oe[1])))||On[0]&&On[1]||Gt.some(Oe=>(Oe.f===d||Oe.t===d)&&(Math.hypot(Oe.lo[0]-an,Oe.lo[1]-Ze)<2.2&&Oe.f===d||Math.hypot(Oe.hi[0]-an,Oe.hi[1]-Ze)<2.2&&Oe.t===d)))continue;let Ie=[$+yt*_e,H+Nt*_e],vt=[$+yt*un,H+Nt*un],Qt=[Nt/Ft,0,-yt/Ft],We=On[0]?-1:1;if(C.box(an,Ze,Ft/Tt+.02,.16,qt,x-.02,x+.2,Ut),ut.quad([Ie[0],x+.22,Ie[1]],[vt[0],x+.22,vt[1]],[vt[0],x+1.08,vt[1]],[Ie[0],x+1.08,Ie[1]],Qt,Qe),C.box(an,Ze,Ft/Tt+.02,.06,qt,x+1.08,x+1.14,_t),C.box(Ie[0],Ie[1],.06,.06,qt,x+.2,x+1.1,_t),Re[d].push([Ie[0],Ie[1],vt[0],vt[1]]),d>2){me=me*.7+Dt()*.45;let Oe=d===6?2.2:2.7;if(me>.42&&!w(d-1,an,Ze,.4)&&!w(d,an,Ze,.4)&&![1.3,.7].some(en=>xt(d-1,u(an+Qt[0]*We*en),f(Ze+Qt[2]*We*en)))){let en=Math.min(Oe,.7+me*2.3),Ge=.13*We,$n=Dt()*4,Nn=Vi[Dt()*4|0];At.quad([Ie[0]+Qt[0]*Ge,x+.3-en,Ie[1]+Qt[2]*Ge],[vt[0]+Qt[0]*Ge,x+.3-en,vt[1]+Qt[2]*Ge],[vt[0]+Qt[0]*Ge,x+.3,vt[1]+Qt[2]*Ge],[Ie[0]+Qt[0]*Ge,x+.3,Ie[1]+Qt[2]*Ge],Qt,Nn,[[$n,.02],[$n+.9,.02],[$n+.9,1],[$n,1]])}}let de=an-Qt[0]*We*.62,le=Ze-Qt[2]*We*.62;if(Me++%4===1){let Oe=xe(d,u(an),f(Ze))||xe(d,u(de),f(le));if(Oe&&Wt(d,an-Qt[0]*We*.45,Ze-Qt[2]*We*.45,.25)){let en=an-Qt[0]*We*.45,Ge=Ze-Qt[2]*We*.45;C.box(en,Ge,.5,.5,qt,x,Oe-.28,b("#dbd9d3")),Le[d].push([en,Ge,.5]),pe[d].push([en,Ge,.34])}}else if(d>1&&Dt()<.2&&Wt(d,an-Qt[0]*We*1.7,Ze-Qt[2]*We*1.7,.55)&&Wt(d,de,le,.34)&&Wt(d,de+yt/Ft*.7,le+Nt/Ft*.7,.3)&&Wt(d,de-yt/Ft*.7,le-Nt/Ft*.7,.3)){C.box(de,le,1.5,.5,qt,x,x+.52,b("#c4c3be"));for(let Oe of[-.45,0,.45])Jt.push([de+yt/Ft*Oe,x+.72+Dt()*.1,le+Nt/Ft*Oe,.42+Dt()*.16]);Le[d].push([de,le,.9]);for(let Oe of[-.45,.45])pe[d].push([de+yt/Ft*Oe,le+Nt/Ft*Oe,.34])}}}for(let c of ce[d]){if(c.pav)continue;let g=R(c.p),S=g.length/2,B=xe(d,c.x,c.y),$=n&&!B?[...n.roofs.map(vt=>[[vt[0][0],vt[0][1],vt[0][2],vt[0][3],vt[0][6],vt[0][7],vt[0][4],vt[0][5]].flat(),vt[1]]),...n.caps.filter(vt=>vt[0]).map(vt=>[vt[0],vt[1]])].find(vt=>Gi(vt[0].length===4?vt[0].flat():vt[0],c.x,c.y)):null,H=c.kiosk?2.9:(B?B-x:$&&$[1]>x?$[1]-x:3.7)-.3,yt=k[c.i%4],Nt=re(c.r[0]||""),Ft=Sn(c.r[0]||c.r[7]||"x"),Tt=!c.r[0],qt=Tt?b("#b9b7b1"):ue[Ft%ue.length],Me=Tt?qt:fn[(Ft>>>3)%fn.length],me=[],Fe=[];for(let vt=0;vt<S;vt++){let Qt=vt*2,We=(vt+1)%S*2,de=g[We]-g[Qt],le=g[We+1]-g[Qt+1],Oe=Math.hypot(de,le)||1;me.push([le/Oe,-de/Oe]),Fe.push(Oe)}let _e=[];for(let vt=0;vt<S;vt++){let Qt=me[(vt+S-1)%S],We=me[vt],de=Math.max(.35,1+Qt[0]*We[0]+Qt[1]*We[1]);_e.push(g[vt*2]-(Qt[0]+We[0])/de*.09,g[vt*2+1]-(Qt[1]+We[1])/de*.09)}let un=Fe.map((vt,Qt)=>{if(vt<1.3)return 0;let We=Qt*2,de=(Qt+1)%S*2,le=0,Oe=0;for(let en of[.2,.5,.8]){let Ge=u(g[We]+(g[de]-g[We])*en+me[Qt][0]*.7),$n=f(g[We+1]+(g[de+1]-g[We+1])*en+me[Qt][1]*.7);xt(d,Ge,$n)||(le++,(d===0||Yt(d,Ge,$n))&&Oe++)}return le<2?0:Oe>1?2:1}),Xe=-1;{let vt=Math.max(0,...Fe.filter((We,de)=>un[de]===2)),Qt=We=>Math.hypot((g[We*2]+g[(We+1)%S*2])/2-Pt[0],(g[We*2+1]+g[(We+1)%S*2+1])/2-Pt[1]);un.forEach((We,de)=>{We===2&&Fe[de]>=Math.min(4,vt*.6)&&(Xe<0||Qt(de)<Qt(Xe))&&(Xe=de)})}c.door=Xe,c.h=H;{let vt=Bt(c.r[0]||"",Nt),[Qt,We]=Tt?["raw","#aeaca6"]:vt.fl||La[Nt][Ft%La[Nt].length];ve(Qt).flat(_e,[],x+.05,!0,b(We))}(!B||c.kiosk)&&et.flat(g,[],x+H+.28,!0,c.kiosk?_t:b("#c4c3bd")),et.flat(g,[],x+H,!1,k[0]);for(let vt=0;vt<S;vt++){let Qt=vt*2,We=(vt+1)%S*2,de=[g[Qt],g[Qt+1]],le=[g[We],g[We+1]],Oe=[_e[Qt],_e[Qt+1]],en=[_e[We],_e[We+1]],Ge=[me[vt][0],0,me[vt][1]],$n=[-Ge[0],0,-Ge[2]],Nn=Fe[vt],di=un[vt],Qn=(tn,rn,fe)=>[tn[0]+(rn[0]-tn[0])*fe,tn[1]+(rn[1]-tn[1])*fe],jn=(tn,rn,fe,oe,Te,cn,Cn)=>{let Fn=Qn(de,le,tn),Tn=Qn(de,le,rn),Xn=Qn(Oe,en,tn),oi=Qn(Oe,en,rn);Cn&&C.quad([Fn[0],fe,Fn[1]],[Tn[0],fe,Tn[1]],[Tn[0],oe,Tn[1]],[Fn[0],oe,Fn[1]],Ge,Te),kt.quad([Xn[0],fe,Xn[1]],[oi[0],fe,oi[1]],[oi[0],oe,oi[1]],[Xn[0],oe,Xn[1]],$n,cn),C.quad([Fn[0],oe,Fn[1]],[Tn[0],oe,Tn[1]],[oi[0],oe,oi[1]],[Xn[0],oe,Xn[1]],[0,1,0],Te,[Fn,Tn,oi,Xn])},Bi=(tn,rn)=>{let fe=Qn(de,le,tn),oe=Qn(de,le,rn);Re[d].push([fe[0],fe[1],oe[0],oe[1]])};if(!di){jn(0,1,x,x+H,yt,vt%2?qt:Me,!1),Bi(0,1);continue}let Jn=x+(di===2?Math.min(2.7,H*.8):H-.55),pi=x+(di===2?.12:.95),xs=Math.min(.12,.3/Nn),zr=vt===Xe?[.5-Math.min(.3,.75/Nn),.5+Math.min(.3,.75/Nn)]:null;jn(0,xs,x,Jn,yt,qt,!0),jn(1-xs,1,x,Jn,yt,qt,!0);let kr=Math.min(x+H,Jn+1.05);jn(0,1,Jn,kr,di===2&&c.r[0]?_t:yt,qt,!0),x+H+(B?0:.28)>kr&&jn(0,1,kr,x+H+(B?0:.28),yt,qt,!0);let Gr=(tn,rn)=>{jn(tn,rn,x,pi,di===2?_t:yt,qt,!0);let fe=Qn(de,le,tn),oe=Qn(de,le,rn);V.quad([fe[0],pi,fe[1]],[oe[0],pi,oe[1]],[oe[0],Jn,oe[1]],[fe[0],Jn,fe[1]],Ge,Qe);let Te=Math.max(1,Math.round((rn-tn)*Nn/1.6));for(let cn=0;cn<=Te;cn++){let Cn=Qn(fe,oe,cn/Te);C.box(Cn[0],Cn[1],.06,.1,Math.atan2(le[1]-de[1],le[0]-de[0]),pi,Jn,_t)}Bi(tn,rn)};if(zr?(Gr(xs,zr[0]),Gr(zr[1],1-xs),Bi(0,xs),Bi(1-xs,1)):(Gr(xs,1-xs),Bi(0,1)),c.r[0]&&di===2&&(vt===Xe||Nn>3.5)){let tn=Math.max(.4,Math.min(.85,x+H-Jn-.08)),rn=Math.min(Nn*.92,tn*5.3),fe=rn/5.3,oe=Qn(de,le,.5),Te=(le[0]-de[0])/Nn*rn/2,cn=(le[1]-de[1])/Nn*rn/2,Cn=Ge[0]*.08,Fn=Ge[2]*.08,Tn=Math.min(Jn+.06,x+H-fe);Z.quad([oe[0]+Te+Cn,Tn,oe[1]+cn+Fn],[oe[0]-Te+Cn,Tn,oe[1]-cn+Fn],[oe[0]-Te+Cn,Tn+fe,oe[1]-cn+Fn],[oe[0]+Te+Cn,Tn+fe,oe[1]+cn+Fn],Ge,Qe,mn(xn.get(c.r[0]))),C.box(oe[0]+Ge[0]*.035,oe[1]+Ge[2]*.035,rn+.08,.07,Math.atan2(le[1]-de[1],le[0]-de[0]),Tn-.04,Tn+fe+.04,_t),Se.box(oe[0]+Ge[0]*.2,oe[1]+Ge[2]*.2,rn*.9,.05,Math.atan2(le[1]-de[1],le[0]-de[0]),Tn+fe+.06,Tn+fe+.1,Yn)}}let an=(c.bb[2]-c.bb[0])*s,Ze=(c.bb[3]-c.bb[1])*s,Dn=_e.map((vt,Qt)=>Qt%2?f(vt):u(vt)),On=(vt,Qt,We,de,le)=>{let Oe=Math.cos(We),en=Math.sin(We);return[[-1,-1],[1,-1],[1,1],[-1,1],[0,1],[0,-1],[1,0],[-1,0]].every(Ge=>Gi(Dn,u(vt+Ge[0]*de*Oe-Ge[1]*le*en),f(Qt+Ge[0]*de*en+Ge[1]*le*Oe)))},Ie=Bt(c.r[0]||"",Nt);if(c.r[0]){let vt=Xe>=0?[(g[Xe*2]+g[(Xe+1)%S*2])/2,(g[Xe*2+1]+g[(Xe+1)%S*2+1])/2,me[Xe][0],me[Xe][1]]:[l(c.x),h(c.y),0,1],Qt=Math.atan2(vt[2],-vt[3]),We=[[vt[0],vt[1],1.5],[vt[0]-vt[2]*1.5,vt[1]-vt[3]*1.5,.9]],de=[],le=pe[d].length,Oe=(tn,rn,fe,oe,Te,cn,Cn,Fn)=>{let Tn=Math.hypot(Te,cn);if(!On(rn,fe,oe,Te+.12,cn+.12)||w(d,rn,fe,Math.max(Te,cn)))return!1;if(Fn){let hi=Math.cos(oe),ur=Math.sin(oe);for(let fr of We){let Di=fr[0]-rn,qs=fr[1]-fe,Ns=Math.max(0,Math.abs(Di*hi+qs*ur)-Te),Vr=Math.max(0,Math.abs(-Di*ur+qs*hi)-cn);if(Math.hypot(Ns,Vr)<fr[2]+.55)return!1}de.push([rn,fe,Tn])}else{if(We.some(hi=>Math.hypot(hi[0]-rn,hi[1]-fe)<hi[2]+Tn*.92)||de.some(hi=>Math.hypot(hi[0]-rn,hi[1]-fe)<hi[2]+Tn*.92))return!1;We.push([rn,fe,Tn])}at.push([tn,rn,x+.05,fe,oe,Cn??Dt(),c.i]);let Xn=Math.cos(oe),oi=Math.sin(oe),_s=Math.max(1,Math.round(Te/cn));for(let hi=0;hi<_s;hi++){let ur=_s===1?0:-Te+cn+(Te-cn)*2*hi/(_s-1);pe[d].push([rn+ur*Xn,fe+ur*oi,Math.min(cn,Te)*.95])}return!0},en=.3,Ge=Math.ceil(an/en),$n=Math.ceil(Ze/en),Nn=l(c.bb[0]),di=h(c.bb[1]),Qn=null,jn=-1,Bi=()=>{if(!Qn){Qn=new Uint8Array(Ge*$n);let Te=9;for(let cn=0;cn<Ge*$n;cn++){let Cn=Nn+(cn%Ge+.5)*en,Fn=di+((cn/Ge|0)+.5)*en;if(!On(Cn,Fn,0,.24,.24))continue;Qn[cn]=1;let Tn=Math.hypot(Cn-vt[0]+vt[2]*.6,Fn-vt[1]+vt[3]*.6);Tn<Te&&(Te=Tn,jn=cn)}}if(jn<0)return!0;let tn=Qn.slice();for(let Te=le;Te<pe[d].length;Te++){let[cn,Cn,Fn]=pe[d][Te],Tn=Fn+.34;for(let Xn=Math.max(0,Math.floor((cn-Tn-Nn)/en));Xn<=Math.min(Ge-1,(cn+Tn-Nn)/en);Xn++)for(let oi=Math.max(0,Math.floor((Cn-Tn-di)/en));oi<=Math.min($n-1,(Cn+Tn-di)/en);oi++)Math.hypot(Nn+(Xn+.5)*en-cn,di+(oi+.5)*en-Cn)<Tn&&(tn[oi*Ge+Xn]=0)}if(!tn[jn])return!1;let rn=0;for(let Te of tn)rn+=Te;let fe=[jn];tn[jn]=0;let oe=1;for(;fe.length;){let Te=fe.pop(),cn=Te%Ge;for(let Cn of[cn?Te-1:-1,cn<Ge-1?Te+1:-1,Te-Ge,Te+Ge])tn[Cn]&&(tn[Cn]=0,oe++,fe.push(Cn))}return oe>rn*.93},Jn=(...tn)=>{let rn=[at.length,pe[d].length,We.length,de.length];return Oe(...tn)?Xe>=0&&an*Ze<320&&!Bi()?(at.length=rn[0],pe[d].length=rn[1],We.length=rn[2],de.length=rn[3],!1):!0:!1},pi=Ie.till||"till",xs=tn=>{if(Ie.mid&&!Ie.till&&!Ie.back&&he.some(fe=>fe[1]===Ie))return!0;let rn=Ie.back||"rack";return Jn(rn,vt[0]-vt[2]*tn,vt[1]-vt[3]*tn,Qt+Math.PI,1.15,rn==="fridge"?.36:.2)?(Jn(pi,vt[0]-vt[2]*(tn-1.42),vt[1]-vt[3]*(tn-1.42),Qt,...sn[pi]),!0):!1};if(c.kiosk)Jn(pi==="rates"?"rates":"till",l(c.x),h(c.y),Qt,.8,.3);else{let tn=0;for(;tn<24&&Gi(Dn,u(vt[0]-vt[2]*(tn+.5)),f(vt[1]-vt[3]*(tn+.5)));)tn+=.25;for(let fe of[tn-.45]){if(!(fe>tn-1&&un.some((oe,Te)=>oe&&Math.abs((vt[0]-vt[2]*tn-g[Te*2])*me[Te][0]+(vt[1]-vt[3]*tn-g[Te*2+1])*me[Te][1])<.5))&&xs(fe))break;{let oe=!1;for(let Te of[.75,.6,.45])oe||(oe=Jn(pi,vt[0]-vt[2]*tn*Te,vt[1]-vt[3]*tn*Te,Qt,...sn[pi]));for(let Te of[.85,.7,.5,.3])for(let cn of[0,-1.4,1.4,-2.4,2.4])for(let Cn of[pi,"till"])for(let Fn of[Qt,Qt+Math.PI/2,Qt-Math.PI/2])oe||(oe=Jn(Cn,vt[0]-vt[2]*tn*Te-vt[3]*cn,vt[1]-vt[3]*tn*Te+vt[2]*cn,Fn,...sn[Cn]))}}let rn=an*Ze>260;if(rn&&Ie.rows)for(let fe of[-6,-3.2,3.2,6,8.8])Jn(pi,vt[0]-vt[2]*3.6-vt[3]*fe,vt[1]-vt[3]*3.6+vt[2]*fe,Qt+(pi==="belt"?Math.PI/2:0),...sn[pi]);if(Ie.door)for(let fe of[-2.7,2.7])for(let oe of[2.4,3.7])Jn(Ie.door,vt[0]-vt[2]*oe-vt[3]*fe,vt[1]-vt[3]*oe+vt[2]*fe,Qt+Math.PI,1,.4);for(let fe=0;fe<S;fe++)if(!un[fe])for(let oe=1.2;oe<Fe[fe]-1.1;oe+=2.3){if(Dt()<(Nt==="desk"&&Ie===$e.desk?.3:.06))continue;let Te=Ie.wall[(oe/2.3+fe+Ft|0)%Ie.wall.length],[cn,Cn]=Ne[Te]||[1,.24],Fn=fe*2,Tn=(fe+1)%S*2,Xn=oe/Fe[fe],oi=g[Fn]+(g[Tn]-g[Fn])*Xn-me[fe][0]*(Cn+.24),_s=g[Fn+1]+(g[Tn+1]-g[Fn+1])*Xn-me[fe][1]*(Cn+.24),hi=Math.atan2(-me[fe][1],-me[fe][0])-Math.PI/2;Jn(Te,oi,_s,hi,cn,Cn)}if(Ie.rows){let fe=Math.cos(Qt),oe=Math.sin(Qt),Te=Math.hypot(an,Ze)/2,cn=(l(c.bb[0])+l(c.bb[2]))/2,Cn=(h(c.bb[1])+h(c.bb[3]))/2,Fn=rn?3:2,Tn=0;for(let Xn=-Math.ceil(Te/Ie.rows)*Ie.rows,oi=0;Xn<Te;Xn+=Ie.rows,oi++){let _s=Ie.mid[oi%Ie.mid.length],[hi,ur]=sn[_s],fr=hi*2+(_s==="aisle"||_s==="books2"?.04:.75);for(let Di=-Te,qs=0;Di<Te;Di+=fr,qs++){if(qs%(Fn+1)===Fn&&fr<hi*2+.5){if(Di-=fr-1.7,Ie.bays){let Ns=cn+(Di+.9)*fe-Xn*oe,Vr=Cn+(Di+.9)*oe+Xn*fe;oi%3===1&&On(Ns,Vr,Qt,.5,.5)&&We.every(yh=>Math.hypot(yh[0]-Ns,yh[1]-Vr)>yh[2]+.9)&&(at.push(["pillar",Ns,x+.05,Vr,Qt,Dt(),c.i,H]),pe[d].push([Ns,Vr,.4]))}continue}Tn<420&&Jn(_s,cn+Di*fe-Xn*oe,Cn+Di*oe+Xn*fe,Qt,hi,ur,null,1)&&Tn++}if(Ie.bays&&oi%2)for(let Di=-Te;Di<Te;Di+=2.6){let qs=cn+Di*fe-(Xn+Ie.rows/2)*oe,Ns=Cn+Di*oe+(Xn+Ie.rows/2)*fe;On(qs,Ns,Qt,1.3,.1)&&at.push(["bay",qs,x+.05,Ns,Qt,Dt(),c.i])}}}else for(let fe=0,oe=0,Te=Math.min(rn?44:16,an*Ze/7);fe<Te*9&&oe<Te;fe++){let cn=Ie.mid[oe%Ie.mid.length],Cn=sn[cn],Fn=l(c.bb[0])+Dt()*an,Tn=h(c.bb[1])+Dt()*Ze;Jn(cn,Fn,Tn,Qt+(Nt==="food"&&Dt()<.5?Math.PI/2:0),Cn[0],Cn[1])&&oe++}if(Nt==="food"&&Xe>=0&&d>1)for(let fe of[-2.6,2.6]){let oe=vt[0]+vt[2]*2.3-vt[3]*fe,Te=vt[1]+vt[3]*2.3+vt[2]*fe;Wt(d,oe,Te,1.25)&&!Na(d,oe,Te)&&(at.push(["food",oe,x+.02,Te,Qt,Dt(),-1],...xe(d,u(oe),f(Te))?[]:[["shade",oe,x,Te,0,Dt(),-1]]),Le[d].push([oe,Te,1.5]),pe[d].push([oe,Te,.5],[oe+Math.cos(Qt)*.8,Te+Math.sin(Qt)*.8,.3],[oe-Math.cos(Qt)*.8,Te-Math.sin(Qt)*.8,.3]))}}let zr=Math.cos(Qt),kr=Math.sin(Qt),Gr=x+H-.03;for(let tn=-40;tn<=40;tn+=3)for(let rn=-40;rn<=40;rn+=3){let fe=l(c.x)+tn*zr-rn*kr,oe=h(c.y)+tn*kr+rn*zr;fe<l(c.bb[0])||fe>l(c.bb[2])||oe<h(c.bb[1])||oe>h(c.bb[3])||!On(fe,oe,Qt+Math.PI/2,.8,.25)||De.box(fe,oe,1.3,.13,Qt+Math.PI/2,Gr-.05,Gr,Yn)}}if(c.r[0]){let vt=an>=Ze*.9,Qt=vt?an:Ze,We=vt?Ze:an,de=Math.min(Qt*.94,We*.62*5.3),le=de/5.3,Oe=l(c.x),en=h(c.y),Ge=x+H+.2,$n=vt?[[-de/2,le/2],[de/2,le/2],[de/2,-le/2],[-de/2,-le/2]]:[[le/2,de/2],[le/2,-de/2],[-le/2,-de/2],[-le/2,de/2]],Nn=mn(xn.get(c.r[0])),di=$n.map(Qn=>[Oe+Qn[0],Ge,en+Qn[1]]);Mt[vt?0:2].quad(...di,[0,1,0],Qe,Nn),Mt[vt?1:3].quad(...di,[0,1,0],Qe,[Nn[2],Nn[3],Nn[0],Nn[1]])}}if(n&&d<2){let c=R(qe[d][0][0]);for(let g=0;g<c.length;g+=2){let S=(g+2)%c.length,B=Math.hypot(c[S]-c[g],c[S+1]-c[g+1]),$=Math.max(1,Math.round(B/3)),H=[(c[S+1]-c[g+1])/B,0,(c[g]-c[S])/B];for(let yt=0;yt<$;yt++){let Nt=me=>[c[g]+(c[S]-c[g])*me-0,c[g+1]+(c[S+1]-c[g+1])*me],Ft=Nt(yt/$),Tt=Nt((yt+1)/$),qt=Nt((yt+.5)/$);if(n.city&&d===0&&[[965,815],[100,740],[560,1520]].some(me=>Math.hypot(qt[0]-l(me[0]),qt[1]-h(me[1]))<4.5)||[-1.5,1.5].some(me=>xt(d,u(qt[0]+H[0]*me),f(qt[1]+H[2]*me))))continue;let Me=Math.atan2(Tt[1]-Ft[1],Tt[0]-Ft[0]);C.box(qt[0],qt[1],B/$,.2,Me,x,x+1.1,Ut),C.box(Ft[0],Ft[1],.5,.5,Me,x,m[d+1]-.28,Ut);for(let me=0;me<5;me++)C.box(qt[0],qt[1],B/$,.06,Me,x+1.5+me*.52,x+1.62+me*.52,b("#a08a6c"));Re[d].push([Ft[0],Ft[1],Tt[0],Tt[1]])}}}if(n){let c=R(qe[d].map(Ft=>Ft[0]).flat()),g=c.filter((Ft,Tt)=>!(Tt%2)),S=c.filter((Ft,Tt)=>Tt%2),B=Math.min(...g),$=Math.max(...g),H=Math.min(...S),yt=Math.max(...S),Nt=d<2?8:5.2;for(let Ft=B+4;Ft<$;Ft+=Nt)for(let Tt=H+4;Tt<yt;Tt+=Nt){let qt=xe(d,u(Ft),f(Tt));if(!qt||xt(d,u(Ft),f(Tt))||!Yt(d,u(Ft),f(Tt)))continue;d<2&&Wt(d,Ft,Tt,.8)&&(C.box(Ft,Tt,.62,.62,0,x,qt-.28,b("#cfcdc7")),C.box(Ft,Tt,.66,.66,0,x+.1,x+1.2,b("#d9b23c")),Le[d].push([Ft,Tt,.7]),pe[d].push([Ft,Tt,.44]));let Me=Ft+(d<2?Nt/2:0);xe(d,u(Me),f(Tt))===qt&&!xt(d,u(Me),f(Tt))&&!w(d,Me,Tt,.8)&&Xt(Me,Tt,.8).every(me=>xe(d,u(me[0]),f(me[1]))===qt&&!xt(d,u(me[0]),f(me[1])))&&(Se.box(Me,Tt,1.3,.14,d<2?Math.PI/2:0,qt-.36,qt-.29,Yn),Ir[d].push([Me,Tt]))}}for(let c of t.levels[d].pins){let g=c[3]||"",S=l(c[1]),B=h(c[2]);if(!(c[0]==="lift"&&n)){if(c[0]==="lift"){let $=Math.max(2.9,(m[d+1]||M)-x-.3);C.box(S,B,2.3,2.3,0,x,x+$,b("#8f979b"));for(let H of[-1,1])for(let yt of[-.42,.42])C.box(S+yt,B+H*1.17,.8,.05,0,x+.02,x+2.2,b("#cfd6d9"));Re[d].push([S-1.15,B-1.15,S+1.15,B-1.15],[S+1.15,B-1.15,S+1.15,B+1.15],[S+1.15,B+1.15,S-1.15,B+1.15],[S-1.15,B+1.15,S-1.15,B-1.15])}else if(!/escal|travel/i.test(g)){C.box(S,B,.08,.08,0,x,x+2.3,_t);let $=b(c[0]==="exit"?"#0f8a5f":c[0]==="wc"?"#1f6fd1":"#2b6f8f");if(C.box(S,B,.8,.06,0,x+2.2,x+2.9,$),C.box(S,B,.06,.8,0,x+2.2,x+2.9,$),c[0]==="stairs")for(let H=0;H<7;H++)C.box(S+1+H*.32,B,.32,1.5,0,x,x+.18*(H+1),Ut)}}}for(let c of bt.filter(g=>g.l===d)){let g=(xe(d,u(c.x),f(c.z))||x+3.4)-.28,S=b("#5b6266");C.box(c.x,c.z,2.3,2.3,0,x,g,b("#d3d1cb"));for(let $ of[-1,1]){for(let H of[-.36,.36])C.box(c.x+H,c.z+$*1.16,.7,.05,0,x+.02,x+2.15,b("#b9c1c5"));C.box(c.x,c.z+$*1.15,1.7,.05,0,x+2.15,x+2.3,S),C.box(c.x+.95,c.z+$*1.17,.12,.05,0,x+1.05,x+1.3,b("#ffd98a"))}let B=1.15;Re[d].push([c.x-B,c.z-B,c.x+B,c.z-B],[c.x+B,c.z-B,c.x+B,c.z+B],[c.x+B,c.z+B,c.x-B,c.z+B],[c.x-B,c.z+B,c.x-B,c.z-B])}{let c=At.mesh(ct.vine,!0,!0);c&&E.add(c);let g=ut.mesh(ct.net,!1,!1);g&&(g.renderOrder=2,E.add(g));let S=kt.mesh(Hn(ct.plain,d),!1,!0);S&&E.add(S);let B=De.mesh(ct.glow,!1,!1);B&&E.lid.add(B);let $=Se.mesh(ct.glow,!1,!1);$&&E.lid.add($)}Lr[d].push(...Jt),E.add(...[C.mesh(Hn(ct.wall,d)),...Object.entries(G).map(([c,g])=>g.mesh(Hn(ct[c],d),!1)),Z.mesh(X,!1,!1)].filter(Boolean));let zt=V.mesh(ct.glass,!1,!1);zt&&(zt.renderOrder=3,E.add(zt));let Ee=et.mesh(ct.wall);Ee&&E.lid.add(Ee),Mt.forEach((c,g)=>{let S=c.mesh(ei,!1,!1);S&&(S.renderOrder=4,S.way=g,zn.push(S),E.tags.add(S))});let jt=[],T=(c,g,S,B,$,H,yt,Nt)=>{let Ft=Math.cos(c[4]),Tt=Math.sin(c[4]);jt.push([c[1]+g*Ft-B*Tt,c[2]+S+H/2,c[3]+g*Tt+B*Ft,c[4],$,H,yt,Nt])},Ot=(c,g)=>g[c[5]*g.length|0],se=["#8a5a35","#b98a5b","#6b4a33"],gt=[],It=[],Ct=[],pt=(...c)=>{T(...c),gt.push(jt.pop())},ze=["#c46a60","#e2bd74","#6f9dc0","#86ae84","#f1eadd","#97829f","#56636a","#dda9ba","#dd9a68","#d9d5cb","#8fb7b4","#b98f6f"],O=(c,g)=>ze[(c[5]*9973+g*7+(g*g>>2)|0)%12],K=v?4:5,nt=(c,g,S,B,$,H,yt)=>{let Nt=/^book/.test(c[0])?It:Ct;for(let Ft=0;Ft<S;Ft++)T(c,-g/2+(Ft+.5)*g/S,B,H,g/S*.9,$*(.7+(c[5]*97+Ft*5)%1*.3),yt,O(c,Ft+(B*7|0))),Nt.push(jt.pop())},z=(c,g,S,B,$)=>{T(c,g,.4,S,.44,.06,.44,B);for(let H of[-.17,.17])T(c,g+H,0,S,.035,.4,.36,"#4a4440");$&&T(c,g+($===1?.2:$===2?-.2:0),.46,S+($===3?.2:$===4?-.2:0),$<3?.05:.44,.45,$<3?.44:.05,B)},it={books(c){T(c,0,0,-.16,2.2,2.7,.05,"#5d4330");for(let g of[-1.08,1.08])T(c,g,0,0,.05,2.7,.34,"#6f5138");for(let g=0;g<7;g++)T(c,0,.06+g*.38,0,2.15,.03,.32,"#7d5c40"),nt(c,2.08,K+1,.09+g*.38,.29,.02,.22)},books2(c){T(c,0,0,0,2.3,.1,.7,"#4a3627"),T(c,0,.1,0,2.3,1.5,.04,"#5d4330");for(let g of[-1.13,1.13])T(c,g,0,0,.05,1.62,.7,"#6f5138");for(let g=0;g<4;g++){T(c,0,.1+g*.38,0,2.24,.03,.66,"#7d5c40");for(let S of[-.18,.18])nt([...c.slice(0,5),(c[5]+S+1)%1],2.16,K,.13+g*.38,.28,S,.24)}},aisle(c){T(c,0,0,0,2.4,.14,.8,"#dcdcd8"),T(c,0,.14,0,2.4,1.55,.05,"#e8e8e4");for(let g=0;g<4;g++){T(c,0,.14+g*.4,0,2.4,.03,.76,"#c9ccce");for(let S of[-.2,.2])nt([...c.slice(0,5),(c[5]+S+1)%1],2.34,K,.17+g*.4,.3,S,.3)}},aisle1(c){T(c,0,0,-.18,2.2,2.3,.05,"#e8e8e4");for(let g=0;g<5;g++)T(c,0,.1+g*.45,0,2.2,.03,.36,"#c9ccce"),nt(c,2.14,K,.13+g*.45,.34,.02,.28)},cosmetic(c){T(c,0,0,-.16,2.2,2.3,.05,"#f7f7f5"),pt(c,0,2.15,0,2.2,.14,.3,"#fff4dc");for(let g=0;g<5;g++){T(c,0,.1+g*.42,0,2.2,.03,.32,"#e3e6e6");for(let S=0;S<K+2;S++)T(c,-.95+S*1.9/(K+1),.13+g*.42,.02,.15,.16+(S*3+g)%3*.05,.16,["#ffffff","#d98aa8","#7fc0c4","#e9d9a8","#8f7ab8","#f0b7a0"][(S+g*2+(c[5]*6|0))%6])}},fridge(c){T(c,0,0,-.05,2.16,2.2,.6,"#3c4448"),pt(c,0,.22,.252,2.04,1.85,.02,"#d9ecf2");for(let g=0;g<4;g++){T(c,0,.24+g*.46,.27,2.04,.03,.05,"#9fb0b6");for(let S=0;S<K+3;S++)T(c,-.92+S*1.84/(K+2),.27+g*.46,.285,.13,.28,.05,O(c,S+g*4))}for(let g of[-1.02,-.34,.34,1.02])T(c,g,.2,.33,.04,1.88,.04,"#22282b")},produce(c){T(c,0,0,0,2,.62,.78,"#7a5a3c");for(let g=0;g<4;g++){T(c,-.75+g*.5,.62,.08,.46,.1,.6,"#a9805a");for(let S=0;S<4;S++)T(c,-.84+g*.5+(S&1)*.18,.72,-.06+(S>>1)*.24,.15,.1,.18,["#d23c2e","#f0a32b","#6fae3f","#e8d24a","#8a3f7a","#e6772e"][(g+(c[5]*6|0))%6])}},belt(c){T(c,0,0,0,2.6,.82,.6,"#e4e4df"),T(c,-.4,.82,0,1.6,.03,.46,"#26292b"),T(c,.8,.82,0,.5,.4,.36,"#33393c"),pt(c,.8,1.24,.1,.36,.26,.03,"#bfe3f2"),T(c,1.2,0,-.2,.06,2.1,.06,"#8a9094"),pt(c,1.2,2.1,-.2,.3,.3,.1,"#7ddc8b"),nt(c,1,3,.85,.16,0,.2)},bar(c){let g=Ot(c,["#8a5a35","#2f3a3f","#d9d2c4","#a8553f"]);T(c,0,0,0,2.9,1.05,.6,g),T(c,0,1.05,0,3,.06,.7,"#efece4"),T(c,1,1.11,0,.36,.3,.06,"#1b2024"),T(c,.3,1.11,0,.3,.24,.3,"#d9dde0");for(let S=0;S<4;S++)T(c,-1.2+S*.22,1.11,-.1,.09,.17,.09,S&1?"#efe6d6":"#c9a882");for(let S=0;S<3;S++){T(c,-1+S,2.25,.55,.96,.56,.05,"#1f2426"),pt(c,-1+S,2.29,.52,.88,.48,.02,["#fff0cf","#ffe3b0","#f7f3e6"][S]);for(let B=0;B<3;B++)T(c,-1.2+S+B*.2,2.5,.505,.14,.16,.01,O(c,S*3+B))}},cakes(c){T(c,0,0,0,2.9,.5,.7,"#7a5a3c"),pt(c,0,.5,.2,2.8,.8,.02,"#fff0d2"),T(c,0,1.3,0,2.9,.05,.7,"#efece4");for(let g=0;g<2;g++){T(c,0,.52+g*.38,-.05,2.8,.03,.5,"#cfd8da");for(let S=0;S<8;S++)T(c,-1.22+S*.35,.55+g*.38,-.12,.22,.13,.22,["#f3d9b0","#8a4a2c","#f0a7b4","#fff4e2","#c9473f"][(S+g*2+(c[5]*5|0))%5])}},brew(c){T(c,0,0,0,2.2,.95,.4,"#6b4a33"),T(c,0,.95,0,2.26,.05,.44,"#e8e4da"),T(c,-.5,1,0,.8,.45,.36,"#b9c0c4"),T(c,-.5,1.05,.19,.6,.1,.04,"#2b2f32"),T(c,.35,1,0,.24,.5,.28,"#2b2f32"),T(c,.75,1,0,.24,.55,.28,"#c9473f");for(let g of[1.75,2.1]){T(c,0,g,-.05,2.2,.04,.26,"#8a5a35");for(let S=0;S<7;S++)T(c,-.93+S*.31,g+.04,-.05,.11,.15,.11,S%3?"#efe6d6":"#a8553f")}},fryer(c){T(c,0,0,0,2.2,.95,.4,"#aeb5b9"),T(c,0,1.7,0,2.2,.5,.4,"#c3c9cc");for(let g=0;g<3;g++)T(c,-.7+g*.5,.95,0,.4,.14,.3,"#d9a13c");pt(c,.75,.98,.1,.5,.35,.04,"#ffb35a")},drinks(c){T(c,0,0,-.1,2.2,2.3,.2,"#4a4f52");for(let g=0;g<5;g++)T(c,0,.3+g*.4,.06,2.16,.03,.2,"#c9ccce"),nt(c,2.1,K+2,.33+g*.4,.26,.06,.14)},stall(c){let g=O(c,3);T(c,0,0,.3,2.1,1,.5,g),T(c,0,1,.3,2.16,.05,.56,"#efece4"),T(c,0,0,-.6,2.1,2.7,.08,"#e4ddd0"),T(c,0,2.35,.2,2.16,.42,.1,g),pt(c,0,2.42,.262,1.9,.28,.02,"#fff3d6"),T(c,-.5,1.05,.25,.7,.3,.36,"#aeb5b9"),T(c,.5,0,-.35,.8,.95,.4,"#aeb5b9"),nt(c,.9,3,1.7,.3,-.5,.06)},long(c){T(c,0,.72,0,2.4,.05,.8,"#d9c7a8");for(let g of[-1,1])T(c,g,0,0,.08,.72,.6,"#555");for(let g of[-.8,0,.8])for(let S of[-.68,.68])z(c,g,S,"#c9473f",S>0?3:4)},booth(c){let g=Ot(c,["#8a3f35","#3f5a4c","#a8553f","#4a5568"]);for(let S of[-1,1])T(c,0,0,S*.68,1.3,.45,.46,g),T(c,0,.45,S*.88,1.3,.65,.1,g);T(c,0,.7,0,1.2,.05,.62,Ot(c,se)),T(c,0,0,0,.1,.7,.1,"#333"),T(c,.35,.75,0,.12,.16,.12,"#c9473f")},round(c){let g=Ot(c,["#efece4","#b98a5b","#3a3f42"]);for(let S of[0,.393,.785,1.178])T([...c.slice(0,4),c[4]+S,c[5]],0,.7,0,.62,.04,.62,g);T(c,0,0,0,.07,.7,.07,"#333"),T(c,0,0,0,.4,.03,.4,"#333"),z(c,-.52,0,Ot(c,["#c79a55","#5c7a5a","#d9d2c4"]),2),z(c,.52,0,Ot(c,["#c79a55","#5c7a5a","#d9d2c4"]),1),T(c,.12,.74,.05,.08,.11,.08,"#fff")},shelfy(c){T(c,0,0,0,2,.85,.4,"#a9805a");for(let g of[1.35,1.8]){T(c,0,g,-.08,2,.04,.26,"#8a5a35");for(let S=0;S<5;S++)T(c,-.8+S*.4,g+.04,-.08,.15,.18,.15,S%2?"#5a7f52":O(c,S))}},bread(c){T(c,0,0,0,2,1.9,.06,"#a9805a");for(let g=0;g<4;g++){T(c,0,.4+g*.42,.14,2,.04,.34,"#8a5a35");for(let S=0;S<6;S++)T(c,-.8+S*.32,.44+g*.42,.14,.24,.12,.2,S%2?"#d9a05a":"#b9783a")}},games(c){T(c,0,0,-.14,2.2,2.3,.05,"#4a3627");for(let g=0;g<6;g++){T(c,0,.06+g*.38,0,2.2,.03,.3,"#7d5c40");for(let S=0;S<5;S++)T(c,-.86+S*.43,.09+g*.38,0,.38,.09,.26,O(c,S+g)),T(c,-.86+S*.43,.18+g*.38,0,.36,.08,.25,O(c,S+g*3+2))}},play(c){T(c,0,.7,0,1.1,.05,1.1,"#8a5a35"),T(c,0,0,0,.12,.7,.12,"#333"),T(c,0,.75,0,.6,.015,.6,"#efe6d6");for(let g=0;g<6;g++)T(c,-.2+g%3*.2,.765,-.15+(g>>1)*.15,.05,.05,.05,O(c,g));T(c,.38,.75,.3,.12,.02,.18,"#c9473f"),z(c,-.8,0,"#3f5a4c",2),z(c,.8,0,"#3f5a4c",1),z(c,0,.8,"#c79a55",3),z(c,0,-.8,"#c79a55",4)},pipe(c){T(c,0,.35,0,.7,.04,.7,"#4a3627"),T(c,0,0,0,.3,.35,.3,"#333"),T(c,0,.39,0,.16,.18,.16,"#3f7fb5"),T(c,0,.57,0,.05,.4,.05,"#c79a55"),T(c,0,.97,0,.12,.05,.12,"#c9473f");for(let g of[-1,1])T(c,g*.75,0,0,.4,.38,1.1,"#7a2f35"),T(c,g*.92,.38,0,.1,.35,1.1,"#7a2f35")},pc(c){T(c,0,.72,-.35,1.3,.05,.6,"#22262b");for(let g of[-.6,.6])T(c,g,0,-.35,.05,.72,.5,"#333");T(c,0,.85,-.5,.75,.42,.04,"#111"),pt(c,0,.88,-.475,.7,.36,.01,Ot(c,["#6ac7ff","#b48cff","#7dffb0","#ff9a7a"])),pt(c,0,.77,-.2,.42,.02,.14,"#ff5fa8"),T(c,.5,.1,-.35,.2,.45,.4,"#111"),T(c,0,.42,.3,.5,.1,.5,"#1b1e22"),T(c,0,.5,.54,.48,.8,.1,Ot(c,["#c9473f","#3f7fb5","#5a9a5a"])),T(c,0,0,.3,.08,.42,.08,"#444")},specs(c){T(c,0,0,-.14,2.2,2.4,.06,"#f3f1ec"),T(c,0,0,.02,2.2,.6,.34,"#d8c3a0"),pt(c,0,2.3,0,2.1,.08,.2,"#fff4dc");for(let g=0;g<6;g++){T(c,0,.78+g*.25,-.05,2,.015,.16,"#dfe6e8");for(let S=0;S<6;S++)for(let B of[-.055,.055])T(c,-.82+S*.33+B,.8+g*.25,0,.09,.06,.02,["#1b1e22","#7a4a2c","#b03a3a","#33507a"][(S+g)%4])}},case(c){T(c,0,0,0,1.8,.6,.6,"#e4ddd0"),pt(c,0,.62,0,1.7,.02,.5,"#fff6e2");for(let g of[-.88,.88])T(c,g,.6,0,.03,.36,.6,"#b9c4c8");T(c,0,.96,0,1.82,.03,.62,"#cfe0e6");for(let g=0;g<7;g++)T(c,-.72+g*.24,.64,0,.12,.05,.1,O(c,g))},mirror(c){T(c,0,0,0,.5,.05,.4,"#333"),T(c,0,0,-.05,.06,.8,.06,"#333"),T(c,0,.7,0,.56,1.05,.04,"#8a5a35"),T(c,0,.75,.03,.48,.95,.02,"#dfeaf0")},gadget(c){T(c,0,0,-.14,2.2,2.3,.05,"#e9e9e6"),pt(c,0,1.5,-.09,1.5,.7,.02,Ot(c,["#8fc6ee","#f0c27a","#b7a5e8"]));for(let g=0;g<3;g++){T(c,0,.3+g*.4,0,2.2,.03,.28,"#c9a882");for(let S=0;S<6;S++)T(c,-.88+S*.35,.33+g*.4,0,.2,.24,.06,S%2?"#ffffff":"#33383b")}},phones(c){T(c,0,.8,0,2.2,.07,.9,"#d9b98c");for(let g of[-1,1])T(c,g,0,0,.08,.8,.8,"#c9a26f");for(let g=0;g<5;g++)for(let S of[-.25,.25])T(c,-.85+g*.42,.87,S,.1,.1,.05,"#ddd"),T(c,-.85+g*.42,.95,S,.1,.17,.02,"#111"),pt(c,-.85+g*.42,.96,S+(S>0?.013:-.013),.085,.15,.004,["#7ec8ff","#ffb27a","#c7a0ff"][g%3])},tread(c){T(c,0,.1,.15,.75,.12,1.5,"#1b1e22");for(let g of[-.38,.38])T(c,g,.1,.15,.06,.16,1.5,"#9aa2a6"),T(c,g,.2,-.6,.05,1.05,.06,"#9aa2a6"),T(c,g,.95,-.35,.05,.05,.5,"#33383b");T(c,0,1.15,-.62,.74,.34,.08,"#22262b"),pt(c,0,1.2,-.575,.4,.22,.01,"#7ec8ff")},dumb(c){for(let g=0;g<3;g++){T(c,0,.25+g*.38,0,2,.05,.34,"#33383b");for(let S=0;S<6;S++){T(c,-.8+S*.32,.33+g*.38,0,.05,.05,.3,"#b9c0c4");for(let B of[-.12,.12])T(c,-.8+S*.32,.3+g*.38,B,.15,.15,.09,"#1b1e22")}}for(let g of[-1,1])T(c,g,0,0,.06,1.2,.4,"#7a4aa8")},bench(c){T(c,0,.38,.1,.34,.1,1.15,"#1b1e22");for(let g of[-.35,.55])T(c,0,0,g,.3,.38,.06,"#8a9094");for(let g of[-.45,.45])T(c,g,0,-.4,.06,1.15,.06,"#8a9094");T(c,0,1.08,-.4,1.35,.035,.035,"#d3d9dc");for(let g of[-.6,.6])T(c,g,.9,-.4,.07,.4,.4,"#22262b")},press(c){for(let g of[-.8,.8])for(let S of[-.6,.6])T(c,g,0,S,.08,2.2,.08,"#5a3a8a");for(let g of[-.6,.6])T(c,0,2.15,g,1.68,.08,.08,"#5a3a8a");for(let g of[-.8,.8])T(c,g,2.15,0,.08,.08,1.28,"#5a3a8a");T(c,0,1.25,.5,1.8,.035,.035,"#d3d9dc");for(let g of[-.72,.72])T(c,g,1.05,.5,.08,.44,.44,"#22262b");T(c,0,0,0,1.5,.02,1.1,"#2b2f32")},mirrorw(c){T(c,0,.15,-.04,2.2,2.05,.04,"#8a9094"),T(c,0,.2,-.015,2.12,1.95,.02,"#cfdde3")},mat(c){T(c,0,0,0,.62,.015,1.8,Ot(c,["#7a9a8a","#a87a9a","#5f8fb0","#c79a55"])),T(c,0,.015,-.75,.16,.1,.16,"#e6dcc8")},crash(c){T(c,0,0,0,1.9,.32,1,Ot(c,["#c9473f","#3f7fb5","#e0a63a"])),T(c,0,.32,0,1.9,.02,1,"#efe6d6")},beamg(c){T(c,0,1.05,0,3.1,.15,.12,"#d9b98c");for(let g of[-1.2,1.2])T(c,g,0,0,.1,1.05,.08,"#3f7fb5"),T(c,g,0,0,.1,.06,.8,"#33383b")},vault(c){T(c,0,.25,0,.5,.75,1.1,"#a8553f"),T(c,0,0,0,.4,.25,.7,"#33383b"),T(c,0,0,.75,.9,.12,.1,"#d9b98c")},bag(c){T(c,0,.55,0,.34,1.25,.34,Ot(c,["#1b1e22","#a3242b"])),T(c,0,.9,0,.36,.1,.36,"#efe6d6"),T(c,0,1.8,0,.03,.8,.03,"#8a9094")},washer(c){for(let g of[-.5,.5])for(let S of[0,1.05])T(c,g,S,0,.94,1,.66,S?"#e9edee":"#dfe5e7"),T(c,g,S+.28,.335,.52,.52,.02,"#33383b"),pt(c,g,S+.36,.348,.36,.36,.01,"#a9d3e6"),T(c,g,S+.87,.335,.8,.08,.02,"#3f7fb5")},fold(c){T(c,0,.85,0,1.8,.05,.8,"#efece4");for(let g of[-.8,.8])T(c,g,0,0,.06,.85,.7,"#8a9094");for(let g=0;g<3;g++)T(c,-.5+g*.5,.9,0,.34,.1+g%2*.08,.3,O(c,g))},dent(c){T(c,0,.5,.1,.6,.12,1.5,"#5fa8a0"),T(c,0,.6,-.65,.5,.3,.12,"#5fa8a0"),T(c,0,0,.1,.4,.5,.6,"#e4e8e8"),T(c,.55,0,-.4,.08,1.9,.08,"#dfe5e7"),T(c,.25,1.85,-.35,.7,.06,.06,"#dfe5e7"),pt(c,0,1.76,-.35,.28,.06,.2,"#fff6dc"),T(c,-.6,.7,0,.4,.04,.3,"#cfd8da"),T(c,-.6,0,0,.06,.7,.06,"#cfd8da")},dialysis(c){T(c,-.15,.35,.1,.7,.16,1.3,"#6f94a8"),T(c,-.15,.45,-.5,.7,.65,.14,"#6f94a8"),T(c,-.15,0,.1,.6,.35,.9,"#5a6a72"),T(c,.5,0,-.3,.4,1.35,.4,"#e9edee"),pt(c,.5,1.08,-.09,.28,.2,.01,"#8fdc9a")},bed(c){T(c,0,.55,0,.75,.12,1.9,"#dfe7e9"),T(c,0,.67,-.72,.5,.09,.32,"#ffffff");for(let g of[-.7,.7])T(c,0,0,g,.6,.55,.08,"#8a9094");T(c,0,.665,.35,.76,.02,1,"#a7c7cf")},wait(c){for(let g=0;g<4;g++)T(c,-.75+g*.5,.42,.05,.46,.06,.44,"#4f7f92"),T(c,-.75+g*.5,.5,-.17,.46,.42,.05,"#4f7f92");T(c,0,.2,0,2,.06,.08,"#8a9094")},cabinet(c){T(c,0,0,0,2,1.95,.38,Ot(c,["#e6e3da","#d0c2a8","#c5ccd0"]));for(let g=0;g<4;g++)T(c,-.75+g*.5,.06,.195,.47,1.83,.012,Ot(c,["#f0eee7","#dccfb6","#d5dbde"])),T(c,-.6+g*.5,.9,.21,.02,.18,.02,"#33383b");T(c,.5,1.95,0,.3,.25,.2,"#5a7f52")},cage(c){for(let g of[-.5,.5])for(let S of[.05,.95]){T(c,g,S,0,.94,.85,.6,"#aeb5b9"),T(c,g,S+.06,.305,.84,.72,.01,"#3a4043");for(let B=0;B<6;B++)T(c,g-.36+B*.145,S+.06,.315,.02,.72,.02,"#d3d9dc")}},wash(c){T(c,0,.35,.2,.55,.12,.7,"#22262a"),T(c,0,.45,.5,.55,.5,.12,"#22262a"),T(c,0,0,.2,.4,.35,.4,"#8a9094"),T(c,0,0,-.5,.5,.85,.4,"#2b2f32"),T(c,0,.85,-.45,.55,.12,.5,"#f3f5f5")},cubby(c){T(c,0,0,0,2,1.1,.36,"#d9b98c");for(let g=0;g<10;g++)T(c,-.8+g%5*.4,.08+(g/5|0)*.52,.185,.34,.42,.01,O(c,g));nt(c,1.6,4,1.1,.22,0,.2)},board(c){T(c,0,.8,-.04,2,1.2,.05,"#a9805a"),T(c,0,.86,-.01,1.9,1.08,.02,"#f7faf9");for(let g=0;g<4;g++)T(c,-.5+(g&1)*.3,1.1+g*.18,.005,.7+g*37%5*.08,.025,.005,["#25407a","#a3242b","#2f6b3c"][g%3])},tiny(c){T(c,0,.46,0,.9,.05,.9,Ot(c,["#f4c63d","#7fc0c4","#e99a7a"])),T(c,0,0,0,.3,.46,.3,"#d9b98c");for(let[g,S,B]of[[-.62,0,0],[.62,0,1],[0,.62,2],[0,-.62,3]])T(c,g,.26,S,.3,.05,.3,O(c,B)),T(c,g*1.2,.3,S*1.2,g?.04:.3,.3,g?.3:.04,O(c,B)),T(c,g,0,S,.2,.26,.2,"#c9a26f");T(c,.15,.51,.1,.2,.01,.26,"#fff")},rug(c){for(let g=0;g<12;g++)T(c,-.75+g%4*.5,0,-.5+(g/4|0)*.5,.5,.014,.5,["#f4c63d","#e6772e","#5a9a5a","#3f7fb5","#d98aa8"][(g*2+(g/4|0))%5]);for(let g=0;g<5;g++)T(c,-.4+g*.17,.014,.1+g%2*.2,.13,.13*(1+g%2),.13,O(c,g))},guitar(c){T(c,0,.5,-.12,2.2,1.9,.05,"#7a5a3c");for(let g=0;g<5;g++){let S=["#b9783a","#1b1e22","#a3242b","#d9a05a","#3f7fb5"][g];T(c,-.8+g*.4,.8,-.04,.28,.3,.07,S),T(c,-.8+g*.4,1.08,-.04,.2,.22,.07,S),T(c,-.8+g*.4,1.3,-.04,.05,.6,.03,"#4a3627")}},piano(c){T(c,0,0,-.35,1.45,1.2,.35,"#1b1e22"),T(c,0,.68,-.08,1.45,.08,.3,"#1b1e22"),T(c,0,.76,-.05,1.25,.02,.16,"#f7f5ee");for(let g=0;g<9;g++)T(c,-.54+g*.135,.78,-.09,.05,.015,.09,"#111");T(c,0,0,.45,.75,.48,.32,"#3a2a20")},drum(c){T(c,0,.05,0,.5,.5,.4,"#a3242b");for(let[g,S,B]of[[-.45,.15,.5],[.45,.15,.45],[-.2,-.05,.75],[.2,-.05,.75]])T(c,g,B-.02,S,.3,.2,.3,"#a3242b"),T(c,g,B+.18,S,.3,.02,.3,"#f3f1ec");for(let g of[-.65,.65])T(c,g,0,-.2,.03,1.1,.03,"#8a9094"),T(c,g,1.1,-.2,.42,.02,.42,"#d9b23c")},shoot(c){T(c,0,0,-1,2.1,2.3,.04,Ot(c,["#e9e6df","#8fa7b0","#c9b39a"])),T(c,0,0,-.3,2.1,.012,1.4,Ot(c,["#e9e6df","#8fa7b0","#c9b39a"]));for(let g of[-1,1])T(c,g,0,.5,.04,1.7,.04,"#22262a"),T(c,g,1.65,.45,.5,.5,.16,"#22262a"),pt(c,g,1.69,.365,.42,.42,.01,"#fffaf0");T(c,0,0,1,.05,1.3,.05,"#22262a"),T(c,0,1.3,1,.16,.12,.2,"#111")},rail(c){T(c,0,1.45,0,1.5,.04,.04,"#2b2f32");for(let g of[-.74,.74])T(c,g,0,0,.04,1.45,.04,"#2b2f32"),T(c,g,0,0,.05,.04,.5,"#2b2f32");for(let g=0;g<9;g++)T(c,-.62+g*.155,.55+g%3*.08,0,.07,.88-g%3*.08,.42,["#efe6d6","#33507a","#a8553f","#5f7a68","#d9b9b0","#2b2f32","#c79a55"][(g+(c[5]*7|0))%7])},dummy(c){let g=Ot(c,["#a8553f","#33507a","#5f7a68","#d9b9b0"]);T(c,0,0,0,.45,.04,.45,"#d3d1cb"),T(c,0,.04,0,.06,.75,.06,"#8a9094"),T(c,0,.6,0,.4,.5,.26,g),T(c,0,1.05,0,.44,.42,.24,g),T(c,0,1.5,0,.16,.24,.18,"#efe6d6")},drape(c){T(c,0,2.35,0,2.2,.05,.05,"#5a3a22");for(let g=0;g<9;g++)T(c,-.96+g*.24,.1,g%2*.06,.22,2.26,.08,[["#a8553f","#c06a52"],["#5f7a68","#76917f"],["#d9c7a8","#c9b48f"],["#33507a","#48699a"]][c[5]*4|0][g%2])},gifts(c){T(c,0,0,-.12,2,2,.05,"#b98a5b");for(let g=0;g<4;g++){T(c,0,.2+g*.46,.02,2,.04,.32,"#d9b98c");for(let S=0;S<6;S++)T(c,-.8+S*.32,.24+g*.46,.02,.16+(S+g)%3*.05,.12+(S*3+g)%4*.06,.18,["#f0b7a0","#a7c7cf","#efe6d6","#c9d6a0","#d9b9d6","#e0a63a"][(S+g*2)%6])}},gifttable(c){T(c,0,.75,0,1.6,.05,.9,"#d9b98c");for(let g of[-.7,.7])T(c,g,0,0,.06,.75,.8,"#8a5a35");for(let g=0;g<8;g++)T(c,-.6+g%4*.4,.8,g>3?.22:-.22,.26,.05+g%3*.07,.2,["#f0b7a0","#a7c7cf","#efe6d6","#c9d6a0"][g%4])},table(c){T(c,0,.72,0,1.7,.05,.9,"#8a5a35");for(let g of[-.75,.75])T(c,g,0,0,.07,.72,.8,"#4a3627");for(let g=0;g<6;g++)for(let S=0;S<2;S++)T(c,-.6+g%3*.6,.77+S*.07,g>2?.22:-.22,.3-S*.04,.065,.22,O(c,g+S*5))},sofa2(c){let g=Ot(c,["#8a9a8a","#a8755f","#6f7f92"]);for(let S of[-1,1])T(c,0,.1,S*.72,1.8,.34,.5,g),T(c,0,.44,S*.92,1.8,.4,.12,g);T(c,0,.32,0,.9,.05,.5,"#a9805a"),T(c,0,0,0,.7,.32,.3,"#5a4030")},pod(c){for(let g of[-1,1])for(let S of[-.62,.62])T(c,S,.7,g*.36,1.2,.04,.66,"#e9e4d8"),T(c,S,.86,g*.12,.52,.32,.03,"#1b2024"),pt(c,S,.89,g*.137,.47,.26,.004,"#bcd9ea"),T(c,S,.74,g*.4,.4,.02,.14,"#c5ccd0"),T(c,S,.42,g*.95,.46,.08,.44,"#30363c"),T(c,S,.5,g*1.16,.44,.5,.06,"#30363c"),T(c,S,0,g*.95,.06,.42,.06,"#777");T(c,0,.5,0,2.46,.7,.04,Ot(c,["#6f8f7f","#8f9aa5","#c79a75"]));for(let g of[-1.2,1.2])T(c,g,0,0,.05,.7,1.3,"#8a9094")},meet(c){T(c,0,.72,0,1.9,.05,.95,"#8a6a4a"),T(c,0,0,0,1.1,.72,.3,"#5a4030");for(let g of[-.6,.1,.7])for(let S of[-.72,.72])z(c,g-.05,S,"#33383b",S>0?3:4);T(c,.2,.77,0,.3,.02,.2,"#fff")},rates(c){T(c,0,0,0,1.6,1.05,.5,"#25407a"),T(c,0,1.05,0,1.66,.05,.56,"#efece4"),T(c,0,1.85,0,1.5,.7,.06,"#111");for(let g of[-.036,.036])for(let S=0;S<5;S++)pt(c,-.4,1.93+S*.12,g,.35,.05,.006,"#ffd36a"),pt(c,.2,1.93+S*.12,g,.3,.05,.006,"#ff7a5a");for(let g of[-.7,.7])T(c,g,1.1,0,.04,.75,.04,"#8a9094")},pillar(c){T(c,0,0,0,.55,c[7],.55,"#cfcdc7"),T(c,0,.2,0,.58,.9,.58,"#d9b23c"),T(c,0,.5,0,.585,.12,.585,"#22262a"),T(c,0,1.7,0,.57,.5,.57,"#25407a")},bay(c){T(c,0,0,0,2.6,.006,.1,"#d9b23c"),c[5]<.4&&T(c,0,0,-1,.1,.006,2,"#d9b23c")}};for(let c of at)if(it[c[0]])it[c[0]](c);else if(c[0]==="till")T(c,0,0,0,2.2,1.02,.56,Ot(c,["#8a5a35","#3a4247","#d9d2c4"])),T(c,0,1.02,0,2.3,.05,.62,"#efece4"),T(c,.55,1.07,0,.36,.28,.06,"#1b2024"),T(c,-.5,1.07,0,.5,.2,.34,"#cfd8da");else if(c[0]==="rack"){T(c,0,0,0,2.2,2.05,.06,"#6b4a33");for(let g=0;g<4;g++){T(c,0,.12+g*.5,.12,2.2,.04,.3,"#8a5a35");for(let S=0;S<6;S++)T(c,-.92+S*.37,.16+g*.5,.12,.3,.2+(c[5]*97+S*3+g*5|0)%4*.05,.22,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#efe6d6","#7a5a8a","#2f3a3f"][(c[5]*61+S*2+g*3|0)%7])}}else if(c[0]==="sofa"){let g=Ot(c,["#6b4a3a","#3f5a4c","#8a3f35","#4a5568"]);T(c,0,0,0,1.9,.44,.44,g),T(c,0,.44,-.18,1.9,.5,.1,g)}else if(c[0]==="low")T(c,0,0,0,1.9,.8,.42,"#ded8cb"),T(c,0,.8,0,1.94,.04,.46,"#a9805a"),T(c,-.5,.84,0,.3,.34,.2,"#5a7f52");else if(c[0]==="shade"){T(c,0,0,0,.06,2.5,.06,"#3a3f42");for(let g=0;g<5;g++)T(c,0,2.25+g*.09,0,2.5-g*.5,.1,2.5-g*.5,Ot(c,["#efe6d6","#d9713c","#4f7f66"]))}else if(c[0]==="food"){let g=Ot(c,se);T(c,0,.7,0,.85,.06,.85,g),T(c,0,0,0,.1,.7,.1,"#333");for(let S of[-1,1])T(c,S*.75,0,0,.42,.45,.42,Ot(c,["#2f3a3f","#b5533c","#5c7a5a"])),T(c,S*.95,.45,0,.05,.45,.42,"#3a3030")}else if(c[0]==="shop"){T(c,0,0,0,1.9,1.7,.5,"#e8e6e0");for(let g=0;g<3;g++)T(c,0,.25+g*.5,0,1.8,.32,.6,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#d98aa8"][(c[5]*5+g|0)%5])}else c[0]==="care"?(T(c,0,.35,0,.6,.15,.6,"#22262a"),T(c,0,0,0,.12,.35,.12,"#999"),T(c,-.28,.5,0,.1,.7,.55,"#22262a"),T(c,1,.8,0,.06,1.2,.8,"#dfeaf0"),T(c,.9,.7,0,.35,.06,.9,"#c9a882")):c[0]==="gym"?(T(c,0,0,0,1.8,.06,1.2,"#28415c"),T(c,0,.3,.2,.9,.12,.3,"#9c2f2f")):(T(c,0,.68,0,1.3,.05,.65,Ot(c,["#d9c7a8","#efefec","#a9805a"])),T(c,-.55,0,0,.06,.68,.55,"#666"),T(c,.55,0,0,.06,.68,.55,"#666"),T(c,0,.38,.7,.45,.08,.45,"#30363c"),T(c,0,.46,.9,.45,.45,.06,"#30363c"),c[0]==="desk"&&T(c,0,.73,-.1,.5,.34,.04,"#1b2024"));for(let[c,g]of[[jt,ct.inst],[gt,ar],[It,Wo],[Ct,Ls]]){let S=new Map;for(let B of c){let $=Math.floor(B[0]/24)+","+Math.floor(B[2]/24);(S.get($)||S.set($,[]).get($)).push(B)}for(let B of S.values()){let $=new Yi(we,g,B.length),H=new bn,yt=new Si,Nt=ke(0,1,0),Ft=new ns;B.forEach((Tt,qt)=>{H.compose(ke(Tt[0],Tt[1],Tt[2]),yt.setFromAxisAngle(Nt,-Tt[3]),ke(Tt[4],Tt[5],Tt[6])),$.setMatrixAt(qt,H),$.setColorAt(qt,g===ar?b(Tt[7]):b(Tt[7]).lerp(Qe,g===ct.inst?.07:.3)),Ft.expandByPoint(ke(Tt[0],Tt[1],Tt[2]))}),$.receiveShadow=g!==ar,$.boundingSphere=Ft.getBoundingSphere(new Ts),$.boundingSphere.radius+=3,E.add($),Ve.push([$,d,150,$.boundingSphere.center])}}}if(tt){let d=tt.l,E=be[d],x=m[d]+.06,C=tt.a,V=tt.w,Z=tt.d,Mt=v?40:60,et=document.createElement("canvas"),G=et.getContext("2d"),at=new Ke,ut=new Ke,At=new Ke,kt=new Ke,De=new Ke,Se=b("#1b1e20"),Jt=Ia(77);et.width=V*2*Mt,et.height=Z*2*Mt,G.scale(Mt,Mt),G.translate(V,Z),G.fillStyle="#cd7650",G.fillRect(-V,-Z,V*2,Z*2),G.fillStyle="#a5a29b",G.fillRect(1.8,3.3,V,Z);for(let O=0;O<5e3;O++)G.fillStyle=Jt()<.5?"#0000000c":"#ffffff0c",G.fillRect((Jt()*2-1)*V,(Jt()*2-1)*Z,.05+Jt()*.3,.05+Jt()*.3);let ve=(O,K,nt,z,it,c)=>{G.save(),G.translate(K,nt),G.rotate(z),G.fillStyle=c,G.font=`italic 800 ${it}px system-ui,sans-serif`,G.textAlign="center",G.textBaseline="middle",G.fillText(O,0,0),G.restore()},zt=(O,K,nt,z,it,c,g,S=at,B=0)=>{let $=Rt(O,K);S.box($[0],$[1],nt,z,C+B,it,c,b(g))},Ee=(O,K,nt,z)=>{Re[d].push([...Rt(O,K),...Rt(nt,z)])},jt=(O,K,nt,z,it,c,g,S=z)=>{let B=Rt(K,nt),$=14,H=(Nt,Ft)=>[B[0]+Math.cos(Nt*6.2832/$)*Ft,B[1]+Math.sin(Nt*6.2832/$)*Ft],yt=b(g);for(let Nt=0;Nt<$;Nt++){let Ft=H(Nt,z),Tt=H(Nt+1,z),qt=H(Nt,S),Me=H(Nt+1,S),me=(Nt+.5)*6.2832/$;O.quad([Ft[0],it,Ft[1]],[Tt[0],it,Tt[1]],[Me[0],c,Me[1]],[qt[0],c,qt[1]],[Math.cos(me),0,Math.sin(me)],yt)}O.flat(Array.from({length:$*2},(Nt,Ft)=>H(Ft>>1,S)[Ft&1]),[],c,!0,yt)},T=(O,K,nt)=>{zt(O,K,.09,.09,x,x+nt,"#1b1e20")},Ot=(O,K,nt,z,it,c,g=!0)=>{let S=Rt(O,K),B=Rt(nt,z),$=Math.hypot(nt-O,z-K),H=Math.max(1,Math.round($/3.3));if(ut.quad([S[0],it,S[1]],[B[0],it,B[1]],[B[0],c,B[1]],[S[0],c,S[1]],[Math.sin(C),0,Math.cos(C)],Qe),c>x+2){for(let yt=0;yt<=H;yt++)T(O+(nt-O)*yt/H,K+(z-K)*yt/H,c-x);at.beam([S[0],c,S[1]],[B[0],c,B[1]],.06,Se)}g&&Ee(O,K,nt,z)};for(let[O,K,nt,z]of tt.at){let B=(H,yt,Nt,Ft,Tt)=>{G.fillStyle=Tt,nt?G.fillRect(O+yt,K+H,Ft-yt,Nt-H):G.fillRect(O+H,K+yt,Nt-H,Ft-yt)};nt&&(G.fillStyle="#cd7650",G.fillRect(O-6.1/2-1.5,K-13.41/2-1.9,6.1+3,13.41+3.3)),B(-13.41/2,-6.1/2,13.41/2,6.1/2,"#2d4c7c"),B(-2.13,-6.1/2,2.13,6.1/2,"#4a93cf");for(let H of[-1,1])B(H<0?-13.41/2:13.41/2-.05,-6.1/2,H<0?-13.41/2+.05:13.41/2,6.1/2,"#fff"),B(-13.41/2,H<0?-6.1/2:6.1/2-.05,13.41/2,H<0?-6.1/2+.05:6.1/2,"#fff"),B(H*2.13-.05/2,-6.1/2,H*2.13+.05/2,6.1/2,"#fff"),B(H<0?-13.41/2:2.13,-.05/2,H<0?-2.13:13.41/2,.05/2,"#fff"),ve("HYPRGROUND",nt?O:O+H*(13.41/2+.8),nt?K+H*(13.41/2+.7):K,nt?H<0?Math.PI:0:-H*Math.PI/2,.8,"#f0d9c8");let $=nt?[[O-3.35,K],[O+3.35,K]]:[[O,K-3.35],[O,K+3.35]];Ot(...$[0],...$[1],x+.06,x+.88);for(let H of $)zt(...H,.1,.1,x,x+.96,"#1b1e20"),zt(...H,nt?.5:.1,nt?.1:.5,x,x+.05,"#1b1e20");zt(O,K,nt?6.7:.05,nt?.05:6.7,x+.85,x+.91,"#f4f4f0"),zt(O,K,nt?.06:.055,nt?.055:.06,x,x+.86,"#f4f4f0")}let se=new is(et);se.colorSpace=ri,se.anisotropy=_.capabilities.getMaxAnisotropy();let gt=new Ke,It=[Rt(-V,Z),Rt(V,Z),Rt(V,-Z),Rt(-V,-Z)].map(O=>[O[0],x-.01,O[1]]);gt.quad(...It,[0,1,0],Qe,[[0,0],[1,0],[1,1],[0,1]]),E.add(gt.mesh(dt(se),!1));let Ct=(O,K,nt,z,it,c,g)=>{zt((O+nt)/2,(K+z)/2,Math.max(.16,Math.abs(nt-O)),Math.max(.16,Math.abs(z-K)),x-.05,x+it,c,g),Ee(O,K,nt,z)};Ct(-V,-Z,-3,-Z,2.3,"#b98d78",At),Ct(-3,-Z,V,-Z,2.3,"#94473d",at),Ct(V,3.5,V,Z,2.3,"#94473d",at),Ct(-V,3,-V,Z,1.1,"#b98d78",At),Ot(-V,-Z,-V,Z,x+.02,x+3.2),Ot(V,-Z,V,3.5,x+.02,x+3.2),Ot(-V,Z,3.7,Z,x+.02,x+3.2),Ot(6.7,Z,V,Z,x+.02,x+3.2),Ot(-V,-Z,V,-Z,x+2.3,x+3.6),Ot(1.7,-Z,1.7,3,x+.02,x+3.2);for(let O of[-5.6,2.6])Ot(-V,O,-.6,O,x+.02,x+3.2);zt(13.3,7,5,4.8,x-.02,x+2.6,"#94473d"),zt(13.3,9.43,1,.06,x,x+2.1,"#2b2f32");for(let[O,K]of[[[10.8,4.6],[15.8,4.6]],[[15.8,4.6],[15.8,9.4]],[[15.8,9.4],[10.8,9.4]],[[10.8,9.4],[10.8,4.6]]])Ee(...O,...K);zt(6.5,4.2,6.6,.22,x-.02,x+2.4,"#c9a591",At),Ee(3.2,4.2,9.8,4.2),zt(6.8,10.4,2.6,.65,x,x+1.05,"#8a5a35"),zt(6.8,10.4,2.7,.75,x+1.05,x+1.1,"#efece4"),zt(7.5,10.4,.36,.06,x+1.1,x+1.4,"#1b2024");for(let O=0;O<4;O++)zt(5.85+O*.22,10.45,.17,.03,x+1.14,x+1.36,["#e0a63a","#3f7fb5","#c9473f","#5a9a5a"][O]),zt(5.85+O*.22,10.45,.04,.03,x+1.1,x+1.15,"#1b1e20");for(let O of[-.9,0,.9]){let K=Rt(6.8+O,10.4);pe[d].push([K[0],K[1],.42])}let pt=(O,K,nt)=>{jt(at,O,K,.42,x+.12,x+.4,"#c79a62"),jt(at,O,K,.36,x+.4,x+.46,"#efe6d6");for(let it=-3;it<=3;it++){let c=nt+it*.42;zt(O+Math.cos(c)*.4,K+Math.sin(c)*.4,.06,.16,x+.4,x+.86-Math.abs(it)*.05,"#b98a52",at,c)}let z=Rt(O,K);pe[d].push([z[0],z[1],.42])};pt(4.3,6.2,Math.PI),pt(4.4,7.7,Math.PI*.85),pt(8.5,6.7,0),zt(6.5,5.1,2.2,.8,x+.1,x+.44,"#8f9a94"),zt(6.5,4.7,2.2,.2,x+.44,x+.9,"#8f9a94");for(let O of[-.7,.7]){let K=Rt(6.5+O,5);pe[d].push([K[0],K[1],.5])}jt(at,6.5,6.9,.5,x+.36,x+.42,"#8a5a35"),jt(at,6.5,6.9,.1,x,x+.36,"#3a3f42");{let O=Rt(6.5,6.9);pe[d].push([O[0],O[1],.5])}for(let[O,K,nt]of[[3.5,5,.55],[9.5,5,.6],[10.3,8.7,.45],[2.5,12.9,.55],[15.2,12.9,.6],[.4,-12.9,.5],[15.2,-12.8,.6]]){jt(at,O,K,.22,x,x+.5,"#e0dbd0",.3);let z=Rt(O,K);Lr[d].push([z[0],x+.5+nt*.55,z[1],nt]),pe[d].push([z[0],z[1],.36])}for(let[O,K,nt]of[[1.3,-9.7,1],[1.3,-1.5,1],[1.3,6.7,1],[13.6,-9,1],[-7.3,11.9,0]]){zt(O,K,nt?.42:2,nt?2:.42,x+.4,x+.46,"#a9754a");for(let z of[-.8,.8])zt(O+(nt?0:z),K+(nt?z:0),nt?.36:.06,nt?.06:.36,x,x+.4,"#2b2f32");for(let z of[-.7,0,.7]){let it=Rt(O+(nt?0:z),K+(nt?z:0));pe[d].push([it[0],it[1],.24])}}for(let[O,K]of[[1.3,1.4],[14.6,-6]]){zt(O,K,.4,.6,x,x+.42,"#2f78b8"),zt(O,K,.42,.62,x+.42,x+.5,"#f4f4f0");let nt=Rt(O,K);pe[d].push([nt[0],nt[1],.3])}for(let[O,K,nt]of[[-V,-5.6,1],[-V,2.6,1],[1.7,-5.6,0],[1.7,2.6,0],[V,-Z,-1],[V,1.5,-1],[-V,-Z,1],[-V,Z,1]]){zt(O,K,.13,.13,x,x+6.2,"#1b1e20");for(let z of nt?[nt]:[-1,1])zt(O+z*.45,K,.8,.5,x+6.15,x+6.25,"#2b2f32"),zt(O+z*.5,K,.6,.4,x+6.12,x+6.15,"#fff6dc",kt)}{let O=document.createElement("canvas");O.width=1024,O.height=128;let K=O.getContext("2d");K.fillStyle="#1b1e20",K.fillRect(0,0,1024,128),K.fillStyle="#f3efe6",K.font="italic 800 78px system-ui,sans-serif",K.textAlign="center",K.textBaseline="middle",K.fillText("HYPRGROUND PICKLEBALL",512,68,980);let nt=new is(O);nt.colorSpace=ri,nt.anisotropy=4;let z=(it,c,g,S,B)=>{let $=Rt(it-B*g/2,c),H=Rt(it+B*g/2,c),yt=g/8;De.quad([$[0],S,$[1]],[H[0],S,H[1]],[H[0],S+yt,H[1]],[$[0],S+yt,$[1]],[-Math.sin(C)*B,0,Math.cos(C)*B],Qe,[[0,0],[1,0],[1,1],[0,1]])};zt(5.2,Z,4,.1,x+2.7,x+3.25,"#1b1e20");for(let it of[3.2,7.2])T(it,Z,3.25);z(5.2,Z+.06,4,x+2.725,1),z(5.2,Z-.06,4,x+2.725,-1),z(6.5,4.33,4.4,x+1.45,1),z(6.5,4.07,4.4,x+1.45,-1),E.add(De.mesh(new Ai({map:nt,vertexColors:!0,toneMapped:!1}),!1,!1))}E.add(at.mesh(ct.plain),At.mesh(ct.brick),kt.mesh(ct.glow,!1,!1));let ze=ut.mesh(ct.net,!1,!1);ze.renderOrder=2,E.add(ze)}let Dr=d=>{let E=Ia(d*991+5),x=[],C=[],V=[],Z=54;for(let et=0;et<Z;et++){let G=E()*2-.75,at=E()*Math.PI*2,ut=Math.sqrt(Math.max(.05,1-Math.min(1,G*G))),At=.55+E()*.42,kt=ke(Math.cos(at)*ut*At,li(G,-.6,1)*.62*At,Math.sin(at)*ut*At),De=ke(E()-.5,E()-.5,E()-.5).normalize(),Se=ke(E()-.5,E()-.5,E()-.5).cross(De).normalize(),Jt=.3+E()*.16,ve=kt.clone().add(ke(0,.35,0)).normalize();for(let[zt,Ee]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let jt=kt.clone().addScaledVector(De,zt*Jt).addScaledVector(Se,Ee*Jt);x.push(jt.x,jt.y,jt.z),C.push(ve.x,ve.y,ve.z),V.push((zt+1)/2,(Ee+1)/2)}}let Mt=new mi;return Mt.setAttribute("position",new yn(x,3)),Mt.setAttribute("normal",new yn(C,3)),Mt.setAttribute("uv",new yn(V,2)),Mt},mh=[Dr(1),Dr(2),Dr(3)],Yo=new yr(.55,1,1,6);Yo.translate(0,.5,0);let Ua=new Ei({map:U.leaf,alphaTest:.4,side:bi}),Zo=new Ei,A=["#a9aeb2","#93a09a","#b79f8c","#a3a8b4","#6e5a48"].map(b);Ua.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let W=["#6b9440","#527f36","#7fa548","#466f31","#8aa850","#5d8a45"].map(b),mt=[0,1].map(d=>{let E=Ia(d*77+9),x=[],C=[],V=[];for(let Mt=0;Mt<24;Mt++){let et=E()*6.283,G=E()*1.3-.3,at=Math.sqrt(Math.max(.1,1-G*G))*(.35+E()*.5),ut=ke(Math.cos(et)*at,G*.7,Math.sin(et)*at),At=ke(Math.cos(et+1.57),E()-.5,Math.sin(et+1.57)).normalize(),kt=ke(Math.cos(et)*.5,.9,Math.sin(et)*.5).normalize(),De=d?.5:.36,Se=ut.clone().add(ke(0,.6,0)).normalize();for(let[Jt,ve]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let zt=ut.clone().addScaledVector(At,Jt*De).addScaledVector(kt,ve*De);x.push(zt.x,Math.max(-.5,zt.y),zt.z),C.push(Se.x,Se.y,Se.z),V.push((Jt+1)/2,(ve+1)/2)}}let Z=new mi;return Z.setAttribute("position",new yn(x,3)),Z.setAttribute("normal",new yn(C,3)),Z.setAttribute("uv",new yn(V,2)),Z}),rt=[U.leaf,U.big].map(d=>{let E=new Ei({map:d,alphaTest:.4,side:bi});return E.onBeforeCompile=Ua.onBeforeCompile,E}),lt=["#7fa84e","#5f8a3c","#94b85c","#4f7a38"].map(b);function ie(d,E){let x=new bn,C=new Si,V=ke(0,1,0);[0,1].forEach(Z=>{let Mt=d.filter((G,at)=>at%5<2?Z:!Z);if(!Mt.length)return;let et=new Yi(mt[Z],rt[Z],Mt.length);Mt.forEach((G,at)=>{x.compose(ke(G[0],G[1],G[2]),C.setFromAxisAngle(V,at*1.7),ke(G[3],G[3],G[3])),et.setMatrixAt(at,x),et.setColorAt(at,lt[at%4])}),et.receiveShadow=!0,E.add(et)})}function Ce(d,E,x=!0){if(!d.length)return;let C=new bn,V=new Si,Z=ke(0,1,0),Mt=new Yi(Yo,Zo,d.length);d.forEach((et,G)=>{let at=et.h||et[3]*1.9,ut=et.h?.13+et[3]*.02:et[3]*.055+.03;C.compose(ke(et[0],et[1],et[2]),V.setFromAxisAngle(Z,G),ke(ut,at,ut)),Mt.setMatrixAt(G,C),Mt.setColorAt(G,et.h?A[G%4]:A[4])}),Mt.castShadow=x,E.add(Mt),mh.forEach((et,G)=>{let at=d.filter((At,kt)=>kt%3===G);if(!at.length)return;let ut=new Yi(et,Ua,at.length);at.forEach((At,kt)=>{C.compose(ke(At[0],At[1]+(At.h||At[3]*2),At[2]),V.setFromAxisAngle(Z,kt*2.4),ke(At[3],At[3]*(.95+Dt()*.3),At[3])),ut.setMatrixAt(kt,C),ut.setColorAt(kt,W[Dt()*6|0])}),ut.castShadow=x,ut.receiveShadow=!0,E.add(ut)})}for(let d=0;d<p;d++){let E=wt.filter(x=>x[4]===d);if(Ce(E,be[d]),n&&E.length)for(let x of E)for(let C=0;C<(v?5:9);C++){let V=Dt()*7,Z=.8+Dt()*3.2,Mt=x[0]+Math.cos(V)*Z,et=x[2]+Math.sin(V)*Z,G=.45+Dt()*.55;Wt(d,Mt,et,G*.7)&&!Na(d,Mt,et)&&!(d===2&&cr(Mt,et,G))&&(t.levels[d].flats||[]).some(at=>at[0]===1&&!/Pickle/.test(at[2])&&Gi(at[1],u(Mt),f(et)))&&(Lr[d].push([Mt,m[d]+G*.5,et,G]),G>.7&&pe[d].push([Mt,et,G*.5]))}ie(Lr[d],be[d])}let ee=Gt.reduce((d,E)=>d+Math.ceil(E.run/.4)+1,0),ae=ee?new Yi(we,new Ei({color:"#5c6468"}),ee):null;ae&&(ae.frustumCulled=!1,N.add(ae)),Gt.forEach(d=>{let E=new ti,x=new Ke,C=new Ke,V=[-d.dz,0,d.dx],Z=(Ot,se,gt)=>[d.x+d.dx*Ot+V[0]*se,gt,d.z+d.dz*Ot+V[2]*se],Mt=m[d.f],et=m[d.t],G=d.run/2,at=d.w/2,ut=b("#aab2b5"),At=b("#1c1e20");x.quad(Z(-G,-at-.15,Mt-.27),Z(-G,at+.15,Mt-.27),Z(G,at+.15,et-.75),Z(G,-at-.15,et-.75),[-d.dx*.4,-.9,-d.dz*.4],b("#8b8f8e"));for(let Ot of[-1,1]){let se=Ot*(at+.15),gt=Ot*at,It=[V[0]*Ot,0,V[2]*Ot];x.quad(Z(-G,se,Mt-.27),Z(G,se,et-.75),Z(G,se,et+.25),Z(-G,se,Mt+.25),It,ut),x.quad(Z(-G,se,Mt+.25),Z(G,se,et+.25),Z(G,gt,et+.25),Z(-G,gt,Mt+.25),[0,1,0],ut),x.quad(Z(-G,gt,Mt),Z(G,gt,et),Z(G,gt,et+.25),Z(-G,gt,Mt+.25),[-It[0],0,-It[2]],ut);let Ct=Ot*(at+.07);C.quad(Z(-G,Ct,Mt+.25),Z(G,Ct,et+.25),Z(G,Ct,et+.95),Z(-G,Ct,Mt+.95),It,Qe);for(let[pt,ze,O,K]of[[-G-1,-G,Mt,Mt],[-G,G,Mt,et],[G,G+1,et,et]]){C.quad(Z(pt,Ct,O+.1),Z(ze,Ct,K+.1),Z(ze,Ct,K+.95),Z(pt,Ct,O+.95),It,Qe),x.quad(Z(pt,Ct-.05,O+1),Z(ze,Ct-.05,K+1),Z(ze,Ct+.05,K+1),Z(pt,Ct+.05,O+1),[0,1,0],At);for(let nt of[-1,1])x.quad(Z(pt,Ct+nt*.05,O+.92),Z(ze,Ct+nt*.05,K+.92),Z(ze,Ct+nt*.05,K+1),Z(pt,Ct+nt*.05,O+1),[V[0]*nt,0,V[2]*nt],At)}}for(let[Ot,se]of[[-G-.5,Mt],[G+.5,et]])x.quad(Z(Ot-.5,-at,se+.03),Z(Ot+.5,-at,se+.03),Z(Ot+.5,at,se+.03),Z(Ot-.5,at,se+.03),[0,1,0],b("#c3cacc"));E.add(x.mesh(ct.plain));let kt=C.mesh(ct.glass,!1,!1);kt.renderOrder=3,E.add(kt),E.l=[d.f,d.t],d.g=E,N.add(E);let De=-G+d.run*li(1-2.6/d.rise,0,.5)-.1,Se=at+.42,Jt=m[d.t],ve=new Ke,zt=new Ke,Ee=(Ot,se)=>{let gt=Z(Ot,se,0);return[gt[0],gt[2]]};for(let[Ot,se]of[[[De,-Se],[G-.1,-Se]],[[De,Se],[G-.1,Se]],[[De,-Se],[De,Se]]]){let gt=Ee(...Ot),It=Ee(...se),Ct=Math.hypot(It[0]-gt[0],It[1]-gt[1]),pt=Math.atan2(It[1]-gt[1],It[0]-gt[0]);zt.quad([gt[0],Jt+.1,gt[1]],[It[0],Jt+.1,It[1]],[It[0],Jt+1.05,It[1]],[gt[0],Jt+1.05,gt[1]],[Math.sin(pt),0,-Math.cos(pt)],Qe),ve.box((gt[0]+It[0])/2,(gt[1]+It[1])/2,Ct,.06,pt,Jt+1.05,Jt+1.11,_t),ve.box((gt[0]+It[0])/2,(gt[1]+It[1])/2,Ct,.1,pt,Jt,Jt+.1,Ut);for(let ze of[gt,It])ve.box(ze[0],ze[1],.06,.06,pt,Jt,Jt+1.08,_t);Re[d.t].push([...gt,...It])}let jt=zt.mesh(ct.net,!1,!1);jt.renderOrder=2,be[d.t].add(jt,ve.mesh(ct.plain));let T=Math.min(G,-G+d.run*Math.min(1,2.85/d.rise));for(let Ot of[-at-.2,at+.2])Re[d.f].push([...Ee(-G-1,Ot),...Ee(T,Ot)]),Re[d.t].push([...Ee(G-.1,Ot),...Ee(G+1,Ot)]);Re[d.f].push([...Ee(T,-at-.2),...Ee(T,at+.2)])});let He=new bn,je=new Si,wn=new bn().makeScale(0,0,0);function Pe(d){if(!ae)return;let E=0;for(let x of Gt){let C=Math.ceil(x.run/.4)+1;je.setFromAxisAngle(ke(0,1,0),-x.an);for(let V=0;V<C;V++){let Z=(V*.4+d*.5)%(C*.4),Mt=Z/x.run;!x.g.visible||Mt>1?ae.setMatrixAt(E++,wn):(He.compose(ke(x.x+x.dx*(Z-x.run/2),m[x.f]+x.rise*Mt-(x.belt?.13:.16),x.z+x.dz*(Z-x.run/2)),je,ke(x.belt?.41:.38,.2,x.w-.04)),ae.setMatrixAt(E++,He))}}ae.instanceMatrix.needsUpdate=!0}Pe(0);let ln=null,Zn=[],kn=new Ai({color:"#f3f0e4"}),Un=[];function _i(d){let E=new Ke,x=new Ke,C=new Ke,V={},Z=b("#f3f3ee"),Mt=O=>V[O]||(V[O]=new Ke),et=d.roads.map((O,K)=>{let nt=R(O[4]),z=[];for(let S=0;S<nt.length;S+=2)z.push([nt[S],nt[S+1]]);let it=0,c=[0];for(let S=1;S<z.length;S++)c.push(it+=Math.hypot(z[S][0]-z[S-1][0],z[S][1]-z[S-1][1]));let g=z.map((S,B)=>{let $=z[Math.max(0,B-1)],H=z[Math.min(z.length-1,B+1)],yt=Math.hypot(H[0]-$[0],H[1]-$[1])||1;return[-(H[1]-$[1])/yt,(H[0]-$[0])/yt]});return{i:K,n:O[0],w:O[1],lanes:O[2],one:O[3],P:z,at:c,L:it,nr:g}}),G=(O,K,nt)=>{let z=1;for(;z<O.at.length-1&&O.at[z]<K;)z++;let it=li((K-O.at[z-1])/(O.at[z]-O.at[z-1]||1),0,1),c=O.P[z-1],g=O.P[z],S=[O.nr[z-1][0]+(O.nr[z][0]-O.nr[z-1][0])*it,O.nr[z-1][1]+(O.nr[z][1]-O.nr[z-1][1])*it];return[c[0]+(g[0]-c[0])*it+S[0]*nt,c[1]+(g[1]-c[1])*it+S[1]*nt,Math.atan2(g[1]-c[1],g[0]-c[0])]},at=(O,K,nt,z=-1)=>et.some(it=>it.i!==z&&it.P.some((c,g)=>{if(!g)return!1;let S=it.P[g-1],B=c[0]-S[0],$=c[1]-S[1],H=li(((O-S[0])*B+(K-S[1])*$)/(B*B+$*$||1),0,1);return Math.hypot(O-S[0]-B*H,K-S[1]-$*H)<it.w/2+nt})),ut=(O,K,nt,z,it,c,g=0,S=1e9)=>{for(let B=1;B<K.P.length;B++){let $=K.P[B-1],H=K.P[B],yt=K.nr[B-1],Nt=K.nr[B],Ft=(qt,Me,me)=>[qt[0]+Me[0]*me,it,qt[1]+Me[1]*me],Tt=[Ft($,yt,nt),Ft(H,Nt,nt),Ft(H,Nt,z),Ft($,yt,z)];O.quad(...Tt,[0,1,0],c,Tt.map(qt=>[qt[0],qt[2]]))}},At=R(d.pave);E.flat(At,[],-.1,!0,b("#b9b5aa"));for(let[O,K]of d.land)Mt(K===1?"road":"grass").flat(R(O),[],K===0?-.085:-.1,!0,b(["#79a552","#c3a277","#b7b894"][K]));for(let O of et){ut(E,O,-O.w/2-1.9,O.w/2+1.9,-.08,b("#c9c4b8")),ut(x,O,-O.w/2,O.w/2,-.055+O.i*.0015,b("#6c6f72"));let K=O.w/2,nt=(O.w-.8)/O.lanes;for(let z=1;z<O.L-1;z+=2){let it=(c,g,S)=>{let B=G(O,z,c),$=G(O,Math.min(O.L,z+g),c),H=(B[0]+$[0])/2,yt=(B[1]+$[1])/2;if(at(H,yt,.6,O.i))return;let Nt=[-Math.sin(B[2])*S,Math.cos(B[2])*S];C.quad([B[0]-Nt[0],-.015,B[1]-Nt[1]],[$[0]-Nt[0],-.015,$[1]-Nt[1]],[$[0]+Nt[0],-.015,$[1]+Nt[1]],[B[0]+Nt[0],-.015,B[1]+Nt[1]],[0,1,0],Z)};if(O.w>6&&(it(-K+.4,2.05,.06),it(K-.4,2.05,.06)),Math.round(z)%7<2)for(let c=1;c<O.lanes;c++)it(-K+.4+nt*c,2.6,.07)}}let kt=[l(d.lights[0]),h(d.lights[1])],De=et.filter(O=>O.w>10);for(let O of De){let K=1e9,nt=0;for(let B=0;B<O.L;B+=2){let $=G(O,B,0),H=Math.hypot($[0]-kt[0],$[1]-kt[1]);H<K&&(K=H,nt=B)}O.stop=nt-19;let z=G(O,O.stop+1.5,0),it=[Math.cos(z[2]),Math.sin(z[2])],c=[-it[1],it[0]],g=(B,$,H,yt)=>{let Nt=(Ft,Tt)=>[z[0]+it[0]*Ft+c[0]*Tt,-.012,z[1]+it[1]*Ft+c[1]*Tt];C.quad(Nt(B,H),Nt($,H),Nt($,yt),Nt(B,yt),[0,1,0],Z)};g(-.3,.2,-O.w/2+.5,O.w/2-.5);for(let B=-O.w/2+.6;B<O.w/2-.5;B+=1.1)g(1.6,4.6,B,B+.55);let S=G(O,O.stop+2,-O.w/2-1.1);E.box(S[0],S[1],.16,.16,0,-.1,5.6,_t),E.box(S[0]+c[0]*2.2,S[1]+c[1]*2.2,.12,4.6,z[2],5.5,5.62,_t);for(let B of[1.8,4.2])E.box(S[0]+c[0]*B,S[1]+c[1]*B,.3,.38,z[2],4.7,5.5,b("#181b1d"));O.sig=[S[0]+c[0]*4.2-it[0]*.22,S[1]+c[1]*4.2-it[1]*.22]}let Se=De.map(O=>{let K=new qn(new fs(.17,8,6),new Ai({color:"#28d35c",toneMapped:!1}));return K.position.set(O.sig[0],5.2,O.sig[1]),N.add(K),K}),Jt=new Ke,ve=new Ke,zt=d.near.map(O=>{let K=R(O[0]),nt=K.length/2,z=O[1],it=[0,1,2,3].map(B=>[K[B*2],K[B*2+1]]),c=[it.reduce((B,$)=>B+$[0],0)/4,it.reduce((B,$)=>B+$[1],0)/4];for(let B=0;B<nt;B++){let $=it[B],H=it[(B+1)%nt],yt=ke(($[0]+H[0])/2-c[0],0,($[1]+H[1])/2-c[1]).normalize();Jt.quad([$[0],-.1,$[1]],[H[0],-.1,H[1]],[H[0],z,H[1]],[$[0],z,$[1]],[yt.x,0,yt.z],O[2]?b("#f0e6d2"):Qe),Zn.push([$[0],$[1],H[0],H[1]])}if(O[2]){let B=Math.hypot(it[1][0]-it[0][0],it[1][1]-it[0][1])>=Math.hypot(it[2][0]-it[1][0],it[2][1]-it[1][1]),$=B?it:[it[1],it[2],it[3],it[0]],H=$.map(Ze=>[c[0]+(Ze[0]-c[0])*1.08,c[1]+(Ze[1]-c[1])*1.08]),yt=(Ze,Dn,On)=>[Ze[0]+(Dn[0]-Ze[0])*On,Ze[1]+(Dn[1]-Ze[1])*On],Nt=yt($[0],$[3],.5),Ft=yt($[1],$[2],.5),Tt=Math.hypot($[3][0]-$[0][0],$[3][1]-$[0][1]),qt=Math.hypot(Ft[0]-Nt[0],Ft[1]-Nt[1]),Me=Math.min(.45,Tt/2/qt),me=yt(Nt,Ft,Me),Fe=yt(Nt,Ft,1-Me),_e=z+Tt*.24,un=b("#b9694a"),Xe=(Ze,Dn)=>[Ze[0],Dn,Ze[1]],an=(Ze,Dn)=>{let On=ke((Ze[0]+Dn[0])/2-c[0],0,(Ze[1]+Dn[1])/2-c[1]).normalize();return[On.x*.45,.89,On.z*.45]};ve.quad(Xe(H[0],z),Xe(H[1],z),Xe(Fe,_e),Xe(me,_e),an(H[0],H[1]),un),ve.quad(Xe(H[2],z),Xe(H[3],z),Xe(me,_e),Xe(Fe,_e),an(H[2],H[3]),un),ve.tri(Xe(H[1],z),Xe(H[2],z),Xe(Fe,_e),an(H[1],H[2]),[0,0],[Tt,0],[Tt/2,5],un),ve.tri(Xe(H[3],z),Xe(H[0],z),Xe(me,_e),an(H[3],H[0]),[0,0],[Tt,0],[Tt/2,5],un)}else E.flat(K,[],z,!0,b("#c9cac6")),E.box(c[0],c[1],5,4,.1,z,z+2.5,k[1]);let g=it.map(B=>B[0]),S=it.map(B=>B[1]);return[Math.min(...g)-3,Math.min(...S)-3,Math.max(...g)+3,Math.max(...S)+3]}),Ee=d.pave,jt=d.land.map(O=>O[0]),T=(O,K,nt)=>!at(O,K,nt)&&!Gi(Ee,u(O),f(K))&&!zt.some(z=>O>z[0]-nt&&O<z[2]+nt&&K>z[1]-nt&&K<z[3]+nt),Ot=[],se=[];for(let O of et)if(O.w>=8&&O.L>60)for(let K=4,nt=0;K<O.L;K+=10.5,nt++)for(let z of O.one&&O.w>10?[-1,1]:[-1,1]){let it=G(O,K+Dt()*3,z*(O.w/2+3.8));if(T(it[0],it[1],1.6)&&!jt.some((c,g)=>d.land[g][1]===0&&Gi(c,u(it[0]),f(it[1])))&&Ot.push([it[0],-.1,it[1],1.9+Dt()*1.3]),nt%3===1&&z<0){let c=G(O,K,-(O.w/2+1));at(c[0],c[1],.4)||se.push([c[0],c[1],c[2]])}}for(let O of d.woods){let K=R(O),nt=K.filter(($,H)=>!(H%2)),z=K.filter(($,H)=>H%2),it=Math.min(...nt),c=Math.max(...nt),g=Math.min(...z),S=Math.max(...z),B=(c-it)*(S-g)/(v?85:52);for(let $=0;$<B;$++){let H=it+Dt()*(c-it),yt=g+Dt()*(S-g);Gi(K,H,yt)&&T(H,yt,4)&&Ot.push([H,-.1,yt,2.6+Dt()*2.4])}}let gt=R(d.pave),It=[l(513+(-113*.685+1.1)/.192),h(763+(213*.685+38.7)/.192)];Ot.push([It[0],-.1,It[1],6.5]),E.flat(Array.from({length:48},(O,K)=>K%2?It[1]+Math.sin((K>>1)*Math.PI/12)*17.5:It[0]+Math.cos((K>>1)*Math.PI/12)*17.5),[],-.03,!0,b("#8fae66"));let Ct=new ti;if(Ce(Ot,Ct,!0),N.add(Ct),se.length){let O=new Yi(we,new Ei({color:"#7c8488"}),se.length*2),K=new Yi(we,kn,se.length),nt=new bn,z=new Si,it=ke(0,1,0);se.forEach((c,g)=>{let S=[-Math.sin(c[2]),Math.cos(c[2])];z.setFromAxisAngle(it,-c[2]),nt.compose(ke(c[0],4.4,c[1]),z,ke(.14,9,.14)),O.setMatrixAt(g*2,nt),nt.compose(ke(c[0]+S[0]*1.2,8.9,c[1]+S[1]*1.2),z,ke(.1,.1,2.5)),O.setMatrixAt(g*2+1,nt),nt.compose(ke(c[0]+S[0]*2.2,8.82,c[1]+S[1]*2.2),z,ke(.3,.08,.9)),K.setMatrixAt(g,nt)}),N.add(O,K)}for(let O=0;O<d.stops.length;O+=2){let K=l(d.stops[O]),nt=h(d.stops[O+1]),z=O?Math.PI/2:0;E.box(K,nt,5,1.9,z,2.5,2.65,b("#2f7d6b")),E.box(K,nt,3.6,.5,z,.35,.45,b("#a9805a"));for(let it of[-2.2,2.2])E.box(K+Math.cos(z)*it,nt+Math.sin(z)*it,.1,.1,z,-.1,2.5,_t)}let pt=new Set,ze=[];for(let O of et)if(O.n&&!(pt.has(O.n)&&!/Bestari|Multimedia/.test(O.n))&&!ze.some(K=>K[0]===O.n)){pt.add(O.n),ze.push([O.n]);let K=document.createElement("canvas");K.width=512,K.height=64;let nt=K.getContext("2d");nt.font="700 44px system-ui",nt.textAlign="center",nt.textBaseline="middle",nt.lineWidth=9,nt.lineJoin="round",nt.strokeStyle="#ffffffe6",nt.strokeText(O.n,256,33),nt.fillStyle="#26323a",nt.fillText(O.n,256,33);let z=new is(K);z.colorSpace=ri,z.anisotropy=8;let it=new qn(new br(56,7),new Ai({map:z,transparent:!0,depthWrite:!1,toneMapped:!1})),c=G(O,O.L*(/Sepang/.test(O.n)?.5:.56),0);it.rotation.set(-Math.PI/2,0,-c[2],"YXZ"),it.rotation.set(-Math.PI/2,0,0),it.rotateZ(-c[2]),it.position.set(c[0],.25,c[1]),it.renderOrder=5,it.an=c[2],Un.push(it),N.add(it)}return N.add(...[E.mesh(ct.wall),x.mesh(ct.road,!1),C.mesh(ct.plain,!1),Jt.mesh(y(U.tower)),ve.mesh(ct.tile),...Object.entries(V).map(([O,K])=>K.mesh(ct[O],!1))].filter(Boolean)),{cars(O){let K=[];for(let c of et)if(c.w>=7&&c.L>90&&c.i!==13)for(let g=0;g<c.lanes;g++){let S=(c.w-.8)/c.lanes,B=!c.one&&g>=c.lanes/2,$=-c.w/2+.4+S*(g+.5),H=[];for(let yt=Dt()*40;yt<c.L-8;yt+=26+Dt()*75)H.push({q:c,off:$,back:B,s:yt,v:9,top:(c.w>10?13:8)*(.8+Dt()*.35)});H.sort((yt,Nt)=>Nt.s-yt.s),H.forEach((yt,Nt)=>{yt.row=H}),K.push(...H)}let nt=O(K.map(()=>[0,-.05,0,0]),N);if(!nt)return;let z=[...new Set(K.map(c=>c.row))];K.forEach((c,g)=>{c.i=g});let it=0;ln=c=>{it=(it+c)%34;let g=S=>/Multimedia/.test(S.n)?it<14:it>17&&it<31;Se.forEach((S,B)=>S.material.color.set(g(De[B])?"#28d35c":"#ff3b30"));for(let S of z){S.sort((B,$)=>$.s-B.s);for(let B=0;B<S.length;B++){let $=S[B],H=$.q,yt=B?S[B-1].s-7.5:1e9;H.stop>0&&!g(H)&&$.s<=H.stop-2.4&&(yt=Math.min(yt,H.stop-2.4));let Nt=yt-$.s,Ft=Nt<1?0:Math.min($.top,Nt*.9);$.v+=li(Ft-$.v,-9*c,3.5*c),Nt<.4&&($.v=0),$.s+=Math.max(0,$.v)*c,$.s>H.L-1&&S[S.length-1].s>14?($.s=0,$.v=$.top):$.s>H.L-1&&($.s=H.L-1);let Tt=G(H,$.back?H.L-$.s:$.s,$.off);nt($.i,Tt[0],-.05,Tt[1],Tt[2]+($.back?Math.PI:0))}}nt.done()},ln(.02)}}}if(n){let d=new Ke,E=new Ke,x=new Ke,C=new Ke,V=b("#c27a56"),Z=b("#7a4a38");for(let[gt,It]of n.roofs){let[Ct,pt,ze,O]=gt.map(S=>[l(S[0]),h(S[1])]),K=(S,B)=>[(S[0]+B[0])/2,(S[1]+B[1])/2],nt=K(Ct,ze),z=K(pt,O),it=It+.35,c=It+3.3,g=(S,B)=>[S[0]+(S[0]-B[0])*.1,S[1]+(S[1]-B[1])*.1];for(let[S,B]of[[g(Ct,nt),g(pt,z)],[g(ze,nt),g(O,z)]]){let $=Math.hypot(B[0]-S[0],B[1]-S[1]),H=Math.hypot(S[0]-nt[0],S[1]-nt[1]),yt=Math.hypot(H,3.4),Nt=ke(S[0]-nt[0],0,S[1]-nt[1]).normalize().multiplyScalar(.55);d.quad([S[0],it-.3,S[1]],[B[0],it-.3,B[1]],[z[0],c,z[1]],[nt[0],c,nt[1]],[Nt.x,.83,Nt.z],V,[[0,0],[$,0],[$,yt],[0,yt]]);let Ft=Math.max(1,Math.round($/6.7));for(let Tt=0;Tt<=Ft;Tt++){let qt=Tt/Ft,Me=[S[0]+(B[0]-S[0])*qt,S[1]+(B[1]-S[1])*qt],me=[nt[0]+(z[0]-nt[0])*qt,nt[1]+(z[1]-nt[1])*qt],Fe=(B[0]-S[0])/$*.16,_e=(B[1]-S[1])/$*.16;d.quad([Me[0]-Fe,it-.22,Me[1]-_e],[Me[0]+Fe,it-.22,Me[1]+_e],[me[0]+Fe,c+.1,me[1]+_e],[me[0]-Fe,c+.1,me[1]-_e],[Nt.x,.83,Nt.z],Z)}}for(let[S,B,$]of[[Ct,ze,nt],[pt,O,z]]){let H=ke(S[1]-B[1],0,B[0]-S[0]).normalize();E.tri([S[0],it,S[1]],[B[0],it,B[1]],[$[0],c,$[1]],[H.x,0,H.z],[0,0],[8,0],[4,3],k[0])}}for(let[gt,It]of n.caps){if(!gt)continue;let Ct=R(gt),pt=Ct.length/2,ze=0,O=0;for(let K=0;K<pt;K++)ze+=Ct[K*2]/pt,O+=Ct[K*2+1]/pt;for(let K=0;K<pt;K++){let nt=[Ct[K*2],Ct[K*2+1]],z=(K+1)%pt,it=[Ct[z*2],Ct[z*2+1]],c=ke((nt[0]+it[0])/2-ze,0,(nt[1]+it[1])/2-O).normalize().multiplyScalar(.5),g=Math.hypot(it[0]-nt[0],it[1]-nt[1]),S=[nt[0],It-.2,nt[1]],B=[it[0],It-.2,it[1]];d.tri(S,B,[ze,It+3.1,O],[c.x,.85,c.z],[0,0],[g,0],[g/2,6],V)}}{let gt=n.canopy.map(z=>[l(z[0]),h(z[1])]),It=[gt.reduce((z,it)=>z+it[0],0)/4,gt.reduce((z,it)=>z+it[1],0)/4],Ct=n.top+1.2,pt=gt.map(z=>[It[0]+(z[0]-It[0])*.52,It[1]+(z[1]-It[1])*.52]),ze=b("#f4f3ee"),O=b("#2b2f32");for(let z=0;z<4;z++){let it=(z+1)%4,c=ke((gt[z][0]+gt[it][0])/2-It[0],0,(gt[z][1]+gt[it][1])/2-It[1]).normalize().multiplyScalar(.4);E.quad([gt[z][0],Ct,gt[z][1]],[gt[it][0],Ct,gt[it][1]],[pt[it][0],Ct+4,pt[it][1]],[pt[z][0],Ct+4,pt[z][1]],[c.x,.9,c.z],ze),E.quad([pt[z][0],Ct+3.2,pt[z][1]],[pt[it][0],Ct+3.2,pt[it][1]],[pt[it][0],Ct+4.3,pt[it][1]],[pt[z][0],Ct+4.3,pt[z][1]],[c.x*2.5,0,c.z*2.5],b("#59605f"));for(let g=0;g<4;g++){let S=g/4,B=gt[z][0]+(gt[it][0]-gt[z][0])*S,$=gt[z][1]+(gt[it][1]-gt[z][1])*S,H=B+(It[0]-B)*.04,yt=$+(It[1]-$)*.04,Nt=!1;for(let Ft=0;Ft<14&&!Nt;Ft++)Nt=[4,5,6].every(Tt=>!Xt(H,yt,.55).some(qt=>xt(Tt,u(qt[0]),f(qt[1])))&&!w(Tt,H,yt,.5)),Nt||(H+=(It[0]-H)*.06,yt+=(It[1]-yt)*.06);if(Nt){E.box(H,yt,.8,.8,0,m[4],Ct+.3,b("#e9e7e1"));for(let Me of[4,5,6])Le[Me].push([H,yt,.8]),pe[Me].push([H,yt,.52]);let Ft=g/4,Tt=[pt[z][0]+(pt[it][0]-pt[z][0])*Ft,Ct+3.5,pt[z][1]+(pt[it][1]-pt[z][1])*Ft],qt=[H,Ct-.1,yt];x.beam(qt,Tt,.22,O),x.beam([H,Ct-1.3,yt],[Tt[0],Tt[1]-1.4,Tt[2]],.16,O);for(let Me=.125;Me<1;Me+=.125){let me=[H+(Tt[0]-H)*(Me-.06),Ct-1.3+3.5*(Me-.06),yt+(Tt[2]-yt)*(Me-.06)],Fe=[H+(Tt[0]-H)*Me,Ct-.1+3.6*Me,yt+(Tt[2]-yt)*Me];x.beam(me,Fe,.09,O)}}}{let g=gt[z],S=gt[it],B=.16;C.quad([g[0],Ct-B,g[1]],[S[0],Ct-B,S[1]],[pt[it][0],Ct+4-B,pt[it][1]],[pt[z][0],Ct+4-B,pt[z][1]],[-c.x,-.9,-c.z],b("#79828a"));for(let $=.1;$<1;$+=.15){let H=(yt,Nt)=>[yt[0]+(Nt[0]-yt[0])*$,Ct-B-.1+4*$,yt[1]+(Nt[1]-yt[1])*$];x.beam(H(g,pt[z]),H(S,pt[it]),.1,O)}}}E.quad(...pt.map(z=>[z[0],Ct+4.3,z[1]]),[0,1,0],ze,pt);let K=new Ke;K.quad(...pt.map(z=>[It[0]+(z[0]-It[0])*.8,Ct+4.12,It[1]+(z[1]-It[1])*.8]),[0,-1,0],b("#dfeaf0"),pt),C.quad(...pt.map(z=>[z[0],Ct+4.15,z[1]]),[0,-1,0],b("#5a6268"),pt);let nt=K.mesh(ct.glow,!1,!1);nt.material=ct.sky2=ct.glow.clone(),ne.add(nt)}{let gt=n.glassbox.map(K=>[l(K[0]),h(K[1])]),It=m[5]+.3,Ct=(K,nt)=>[(K[0]+nt[0])/2,(K[1]+nt[1])/2],pt=Ct(gt[0],gt[1]),ze=Ct(gt[3],gt[2]),O=b("#5d6f82");d.quad([gt[0][0],It,gt[0][1]],[gt[3][0],It,gt[3][1]],[ze[0],It+1.7,ze[1]],[pt[0],It+1.7,pt[1]],[-.3,.9,0],O),d.quad([gt[1][0],It,gt[1][1]],[gt[2][0],It,gt[2][1]],[ze[0],It+1.7,ze[1]],[pt[0],It+1.7,pt[1]],[.3,.9,0],O)}ne.add(d.mesh(ct.tile),E.mesh(ct.wall),x.mesh(ct.dark,!1,!1),C.mesh(ct.dark,!1,!1));let Mt=new Ke,et=new Ke,G=y(U.fins),at=22,ut=0,At=document.createElement("canvas");At.width=768,At.height=512;{let gt=At.getContext("2d");for(let It=0;It<6;It++){let Ct=It%3*256,pt=(It/3|0)*256;gt.fillStyle="#5fae84",gt.fillRect(Ct,pt,256,256),gt.fillStyle="#eef2ee",gt.font="800 150px system-ui",gt.textAlign="center",gt.textBaseline="middle",gt.fillText("0"+(It+1),Ct+136,pt+140),gt.save(),gt.translate(Ct+26,pt+140),gt.rotate(-Math.PI/2),gt.font="800 34px system-ui",gt.fillText("POD",0,0),gt.restore()}}let kt=new is(At);kt.colorSpace=ri;let De=new Ke,Se=new Ke;for(let[gt,It]of n.towers){let Ct=[0,1,3,2].map(z=>gt[z]?[l(gt[z][0]),h(gt[z][1])]:0),pt=[...Ct].sort((z,it)=>0),ze=[pt.reduce((z,it)=>z+it[0],0)/4,pt.reduce((z,it)=>z+it[1],0)/4];pt.sort((z,it)=>Math.atan2(z[1]-ze[1],z[0]-ze[0])-Math.atan2(it[1]-ze[1],it[0]-ze[0]));let O=at+It*3.1,K=z=>[ze[0]+(z[0]-ze[0])*.86,ze[1]+(z[1]-ze[1])*.86];for(let z=0;z<4;z++){let it=(z+1)%4,c=pt[z],g=pt[it],S=ke((c[0]+g[0])/2-ze[0],0,(c[1]+g[1])/2-ze[1]).normalize();Mt.quad([c[0],at,c[1]],[g[0],at,g[1]],[g[0],at+24.8,g[1]],[c[0],at+24.8,c[1]],[S.x,0,S.z],Qe);let B=K(c),$=K(g);Mt.quad([B[0],at+24.8,B[1]],[$[0],at+24.8,$[1]],[$[0],O,$[1]],[B[0],O,B[1]],[S.x,0,S.z],Qe);let H=Math.hypot(g[0]-c[0],g[1]-c[1]),yt=Math.atan2(g[1]-c[1],g[0]-c[0]),Nt=Math.max(2,Math.round(H/6.5));for(let Ft=0;Ft<=Nt;Ft++){let Tt=Ft/Nt,qt=c[0]+(g[0]-c[0])*Tt,Me=c[1]+(g[1]-c[1])*Tt,me=1.5,Fe=.3;et.beam([qt+S.x*me,-.1,Me+S.z*me],[qt+S.x*Fe,at,Me+S.z*Fe],1.05,b("#d6d4cd")),pe[0].push([qt+S.x*me,Me+S.z*me,.75])}if(et.box((c[0]+g[0])/2+S.x*.3,(c[1]+g[1])/2+S.z*.3,H,1.2,yt,at-1.1,at,b("#d6d4cd")),S.z>.5)for(let Ft=0;Ft<Nt&&ut<6;Ft+=2){let Tt=(Ft+.5)/Nt,qt=c[0]+(g[0]-c[0])*Tt+S.x*2,Me=c[1]+(g[1]-c[1])*Tt+S.z*2,me=H/Nt*.74,Fe=12+ut%2*1.5;Se.box(qt,Me,me,3.2,yt,Fe,Fe+3.6,b("#e2e0d9"));let _e=qt+S.x*1.64,un=Me+S.z*1.64,Xe=Math.cos(yt),an=Math.sin(yt),Ze=Xe*S.z-an*S.x>0?1:-1,Dn=(vt,Qt)=>[_e+Xe*vt*Ze,Qt,un+an*vt*Ze],On=ut%3/3,Ie=1-(ut/3|0)/2;De.quad(Dn(0,Fe+.5),Dn(me*.46,Fe+.5),Dn(me*.46,Fe+3),Dn(0,Fe+3),[S.x,0,S.z],Qe,[[On,Ie-.5],[On+1/3,Ie-.5],[On+1/3,Ie],[On,Ie]]),Se.quad(Dn(-me*.45,Fe+.9),Dn(-.1,Fe+.9),Dn(-.1,Fe+3.2),Dn(-me*.45,Fe+3.2),[S.x,0,S.z],b("#52697a")),ut++}}et.quad(...pt.map(z=>[z[0],at+24.8,z[1]]),[0,1,0],Ut,pt),et.quad(...pt.map(z=>[z[0],at,z[1]]),[0,-1,0],Ut,pt);let nt=pt.map(K);et.quad(...nt.map(z=>[z[0],O,z[1]]),[0,1,0],Ut,nt),et.box(ze[0],ze[1],9,6,0,O,O+4,k[1])}ne.add(Mt.mesh(G),et.mesh(ct.wall),...[Se.mesh(ct.dark),De.mesh(new Ei({map:kt,side:bi}),!1)].filter(Boolean));for(let gt of D){let It=gt.r,Ct=gt.x,pt=gt.z,ze=gt.out,O=m[2],K=m[gt.top+1],nt=K+1.9,z=b("#4b5054"),it=b("#26292b"),c=(Tt,qt,Me)=>[Ct+Math.cos(qt/Me*6.2832)*Tt,pt+Math.sin(qt/Me*6.2832)*Tt],g=Tt=>Tt<.5?It*1.08+(ze-It*1.08)*Math.sin(Tt*Math.PI):ze-(ze-It*.62)*Math.pow((Tt-.5)*2,1.8),S=new Ke,B=new Ke,$=new Ke,H=14,yt=7;for(let Tt=0;Tt<H;Tt++)for(let qt=0;qt<yt;qt++){let Me=qt/yt,me=(qt+1)/yt,Fe=.35,_e=(Ie,vt)=>{let Qt=c(g(Ie),Tt+vt+Ie*Fe,H);return[Qt[0],O+(nt-O)*Ie,Qt[1]]},un=_e(Me,0),Xe=_e(me,0),an=_e(me,1),Ze=_e(Me,1),Dn=ke((un[0]+Ze[0])/2-Ct,0,(un[2]+Ze[2])/2-pt).normalize();S.beam(un,Xe,.085,z),(qt===3||qt===yt-1)&&S.beam(Xe,an,.06,z),qt&&B.quad(un,Ze,an,Xe,[Dn.x,0,Dn.z],Qe);let On=.18+Me*.75;if(qt&&Dt()<On){let Ie=Dt()*3;$.quad(un,Ze,an,Xe,[Dn.x,.3,Dn.z],[b("#a9b56a"),b("#8f9a55"),b("#c3a878"),b("#b8c47c")][Dt()*4|0],[[Ie,.3],[Ie+.8,.3],[Ie+.8,.98],[Ie,.98]])}}{let Tt=Array.from({length:H*2},(qt,Me)=>c(g(1),Me>>1,H)[Me%2]);$.flat(Tt,[],nt,!0,b("#9a9a5c"))}let Nt=new ti;Nt.add(S.mesh(ct.dark));let Ft=B.mesh(ct.net,!1,!1);Ft.renderOrder=2,Nt.add(Ft,$.mesh(ct.vine)),be[gt.top].lid.add(Nt);for(let Tt=2;Tt<=gt.top;Tt++){let qt=new ti,Me=new Ke,me=new Ke,Fe=m[Tt+1]-m[Tt],_e=m[Tt],un=16,Xe=Math.atan2(h(620)-pt,l(400)-Ct),an=Math.round((Xe+6.2832)/6.2832*un)%un,Ze=ce[Tt].find(de=>de.pav&&Math.hypot(de.x-gt.u,de.y-gt.v)<14),Dn=(de,le,Oe,en,Ge=Me)=>Ge.flat(Array.from({length:un*2},($n,Nn)=>c(de,Nn>>1,un)[Nn%2]),[],le,Oe,en),On=new Ke;Dn(It,_e+.1,!0,b("#b98f66"),On),qt.add(On.mesh(ct.wood,!1)),Dn(It*1.06,_e+Fe-.12,!1,b("#8f8a80"));for(let de=0;de<un;de++){let le=c(It*.96,de,un),Oe=c(It*.96,de+1,un),en=c(It*1.08,de,un),Ge=c(It*1.08,de+1,un),$n=ke((le[0]+Oe[0])/2-Ct,0,(le[1]+Oe[1])/2-pt).normalize(),Nn=[$n.x,0,$n.z];Me.beam([le[0],_e+.1,le[1]],[le[0],_e+Fe-.1,le[1]],.09,it),Me.quad([en[0],_e+Fe-.3,en[1]],[Ge[0],_e+Fe-.3,Ge[1]],[Ge[0],_e+Fe+.06,Ge[1]],[en[0],_e+Fe+.06,en[1]],Nn,it),Me.quad([en[0],_e-.04,en[1]],[Ge[0],_e-.04,Ge[1]],[Ge[0],_e+.1,Ge[1]],[en[0],_e+.1,en[1]],Nn,z),!(Tt===2&&de===an)&&(me.quad([le[0],_e+.15,le[1]],[Oe[0],_e+.15,Oe[1]],[Oe[0],_e+Fe-.3,Oe[1]],[le[0],_e+Fe-.3,le[1]],Nn,Qe),Me.beam([le[0],_e+1.05,le[1]],[Oe[0],_e+1.05,Oe[1]],.05,it),Re[Tt].push([le[0],le[1],Oe[0],Oe[1]]))}let Ie=c(It*.5,an+un/2,un),vt=Math.atan2(Ie[1]-pt,Ie[0]-Ct)+Math.PI/2;Me.box(Ie[0],Ie[1],It*.85,.55,vt,_e+.1,_e+1.12,b("#7a5338")),Me.box(Ie[0],Ie[1],It*.9,.62,vt,_e+1.12,_e+1.17,b("#e9e5da")),pe[Tt].push([Ie[0],Ie[1],.55]);for(let de of[-.42,.42]){let le=c(It*.52,an+de*un*.62,un);Me.box(le[0],le[1],.7,.7,vt,_e+.78,_e+.83,b("#a9805a")),Me.box(le[0],le[1],.09,.09,vt,_e+.1,_e+.78,it),Me.box(le[0]+Math.cos(vt)*.62,le[1]+Math.sin(vt)*.62,.38,.38,vt,_e+.1,_e+.54,b("#3a4247")),pe[Tt].push([le[0],le[1],.4])}let Qt=new Ke;for(let de of[0,1.57])Qt.box(Ct,pt,It*.9,.06,de,_e+Fe-.42,_e+Fe-.36,Yn);qt.add(Me.mesh(ct.plain),Qt.mesh(ct.glow,!1,!1));let We=me.mesh(ct.glass,!1,!1);if(We.renderOrder=3,qt.add(We),Ze&&Ze.r[0]){let de=new Ke,le=Math.min(3,It*.95),Oe=le/5.3,en=mn(xn.get(Ze.r[0]));for(let di of[0,un/4,un/2,un*3/4]){let Qn=(an+.5+di)/un*6.2832,jn=Math.cos(Qn),Bi=Math.sin(Qn),Jn=Ct+jn*It*1.13,pi=pt+Bi*It*1.13;de.quad([Jn-Bi*le/2,_e+Fe-.62,pi+jn*le/2],[Jn+Bi*le/2,_e+Fe-.62,pi-jn*le/2],[Jn+Bi*le/2,_e+Fe-.62+Oe,pi-jn*le/2],[Jn-Bi*le/2,_e+Fe-.62+Oe,pi+jn*le/2],[jn,0,Bi],Qe,en)}let Ge=de.mesh(X,!1,!1);qt.add(Ge);let $n=It*1.8,Nn=$n/5.3;for(let di of[0,1]){let Qn=new Ke;Qn.quad([Ct-$n/2,_e+3.3,pt+Nn/2],[Ct+$n/2,_e+3.3,pt+Nn/2],[Ct+$n/2,_e+3.3,pt-Nn/2],[Ct-$n/2,_e+3.3,pt-Nn/2],[0,1,0],Qe,di?[en[2],en[3],en[0],en[1]]:en);let jn=Qn.mesh(ei,!1,!1);jn.renderOrder=4,jn.way=di,zn.push(jn),be[Tt].tags.add(jn)}}be[Tt].add(qt)}}let Jt=new qn(new Qs(1500,48),new Ei({map:U.grass.clone(),color:"#8aa564"}));Jt.material.map.repeat.set(200,200),Jt.rotation.x=-Math.PI/2,Jt.position.y=-.12,Jt.receiveShadow=!0,N.add(Jt);let ve=_i(n.city),zt=new va;[[-2.1,.35],[2.1,.35],[2.15,.75],[1.95,.9],[1.15,1],[.55,1.48],[-1.15,1.48],[-1.85,1],[-2.15,.92]].forEach((gt,It)=>It?zt.lineTo(...gt):zt.moveTo(...gt));let Ee=new bo(zt,{depth:1.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.08,bevelSegments:1});Ee.translate(0,0,-.85);let jt=["#d8dadb","#2c3035","#8b1f24","#e9e9e6","#3a5575","#7b8287"].map(b),T=[[1.35,.32,0,.62,.62,1.9],[-1.35,.32,0,.62,.62,1.9],[-.3,1.22,0,1.6,.32,1.84],[.95,1.2,0,.1,.3,1.5],[-1.5,1.22,0,.1,.3,1.5]],Ot=(gt,It)=>{if(!gt.length)return;let Ct=new Yi(Ee,new wr({roughness:.35,metalness:.3,envMap:St}),gt.length),pt=new Yi(we,new Ei({color:"#1c2227"}),gt.length*5),ze=new bn,O=new bn,K=new Si,nt=new Si;gt.forEach((c,g)=>{ze.compose(ke(c[0],c[1],c[2]),K.setFromAxisAngle(ke(0,1,0),-c[3]),ke(1,1,1)),Ct.setMatrixAt(g,ze),Ct.setColorAt(g,jt[Dt()*6|0]),T.forEach((S,B)=>{O.compose(ke(S[0],S[1],S[2]),nt,ke(S[3],S[4],S[5])),pt.setMatrixAt(g*5+B,O.premultiply(ze))})}),Ct.castShadow=!0,Ct.receiveShadow=!0,It.add(Ct,pt),Ct.castShadow=It!==N;let z=(c,g,S,B,$)=>{ze.compose(ke(g,S,B),K.setFromAxisAngle(ke(0,1,0),-$),ke(1,1,1)),Ct.setMatrixAt(c,ze),T.forEach((H,yt)=>{O.compose(ke(H[0],H[1],H[2]),nt,ke(H[3],H[4],H[5])),pt.setMatrixAt(c*5+yt,O.premultiply(ze))})};z.done=()=>{Ct.instanceMatrix.needsUpdate=pt.instanceMatrix.needsUpdate=!0},It===N&&(Ct.frustumCulled=pt.frustumCulled=!1);let it=be.indexOf(It);return it>=0&&Ve.push([Ct,it,260],[pt,it,260]),z},se=gt=>{let It=new Ke,Ct=[],pt=t.levels[gt].base||qe[gt][0][0],ze=R(pt),O=ze.filter((nt,z)=>!(z%2)),K=ze.filter((nt,z)=>z%2);for(let nt=Math.min(...O)+6;nt<Math.max(...O)-4;nt+=16)for(let z of[0,5.4])for(let it=Math.min(...K)+5;it<Math.max(...K)-4;it+=2.7){let c=Dt()>.52;if(!([[-3,-1.5],[3,-1.5],[3,1.5],[-3,1.5]].some(g=>{let S=u(nt+z+g[0]),B=f(it+g[1]);return!Yt(gt,S,B)||xt(gt,S,B)||(t.levels[gt].flats||[]).some($=>$[0]<2&&Gi($[1],S,B))})||[-1.5,0,1.5].some(g=>Le[gt].some(S=>Math.hypot(S[0]-nt-z-g,S[1]-it)<S[2]+.75))||Gt.some(g=>Math.hypot(g.x-nt-z,g.z-it)<g.run/2+4)||t.levels[gt].pins.some(g=>Math.hypot(l(g[1])-nt-z,h(g[2])-it)<4.5))){for(let g of[-1.35,1.35])It.box(nt+z,it+g,4.8,.1,0,m[gt]-.02,m[gt]+.012,Qe);if(c){Ct.push([nt+z,m[gt],it,z?Math.PI:0]);for(let g of[-1.5,0,1.5])pe[gt].push([nt+z+g,it,.95])}}}return be[gt].add(It.mesh(ct.plain,!1)),Ct};Ot(se(0),be[0]),Ot(se(1),be[1]),ve.cars(Ot)}else{let d=new qn(new Qs(j*6,48),new Ei({color:"#93ab72"}));d.rotation.x=-Math.PI/2,d.position.y=-.4,d.receiveShadow=!0,N.add(d)}(function(){let E=v?256:384,x=v?420:640,C=4,V=p>4?2:1,Z=new Uint8Array(E*C*x*V*4),Mt=document.createElement("canvas");Mt.width=E,Mt.height=x;let et=Mt.getContext("2d",{willReadFrequently:!0}),G=Jt=>(Jt-l(0))/(1e3*s)*E,at=Jt=>(Jt-h(0))/(r*s)*x,ut=Jt=>{Jt.forEach((ve,zt)=>zt%2?0:zt?et.lineTo(G(l(ve)),at(h(Jt[zt+1]))):et.moveTo(G(l(ve)),at(h(Jt[zt+1])))),et.closePath()},At=(Jt,ve)=>{for(let zt=0;zt<2;zt++)for(let[Ee,jt,T,Ot]of[[x,E,E,1],[E,x,1,E]])for(let se=0;se<Ee;se++){let gt=new Float32Array(jt),It=se*T,Ct=0;for(let pt=-ve;pt<=ve;pt++)Ct+=Jt[It+li(pt,0,jt-1)*Ot];for(let pt=0;pt<jt;pt++)gt[pt]=Ct/(ve*2+1),Ct+=Jt[It+Math.min(jt-1,pt+ve+1)*Ot]-Jt[It+Math.max(0,pt-ve)*Ot];for(let pt=0;pt<jt;pt++)Jt[It+pt*Ot]=gt[pt]}return Jt},kt=Jt=>{let ve=et.getImageData(0,0,E,x).data,zt=new Float32Array(E*x);for(let Ee=0;Ee<zt.length;Ee++)zt[Ee]=ve[Ee*4];return Jt?At(zt,Jt):zt},De=Jt=>[...ce[Jt],...ce.slice(0,Jt).flat().filter(ve=>ve.h&&m[ve.l]+ve.h>m[Jt]+.5)];for(let Jt=0;Jt<p;Jt++){et.fillStyle="#fff",et.fillRect(0,0,E,x),et.fillStyle="#000";for(let se=Jt+1;se<p;se++)for(let gt of qe[se])et.beginPath(),ut(gt[0]),gt[1].forEach(ut),et.fill("evenodd");for(let se of[...De(Jt),...ce.slice(Jt+1).flat()])et.beginPath(),ut(se.p),et.fill();n&&Jt>3&&(et.fillStyle="#0007",et.beginPath(),ut(n.canopy.flat()),et.fill());let ve=kt(v?3:5);et.fillStyle="#000",et.fillRect(0,0,E,x);for(let se of De(Jt))et.fillStyle=se.r[0]?"#c8c8c8":"#1c1c1c",et.beginPath(),ut(se.p),et.fill();let zt=Jt<2?5:4;et.fillStyle="#ffffff70";for(let se of Ir[Jt])et.beginPath(),et.arc(G(se[0]),at(se[1]),zt*E/(1e3*s)*.62,0,7),et.fill();let Ee=kt(2);et.fillStyle="#fff",et.fillRect(0,0,E,x),et.strokeStyle="#000",et.lineWidth=v?1.3:1.9;for(let se of ce[Jt])et.beginPath(),ut(se.p),et.stroke();et.fillStyle="#000";for(let se of pe[Jt])et.beginPath(),et.arc(G(se[0]),at(se[1]),se[2]*E/(1e3*s),0,7),et.fill();let jt=kt(1),T=Jt%4*E,Ot=(Jt/4|0)*x;for(let se=0;se<x;se++)for(let gt=0;gt<E;gt++){let It=se*E+gt,Ct=((Ot+se)*E*C+T+gt)*4;Z[Ct]=ve[It],Z[Ct+1]=Ee[It],Z[Ct+2]=90+jt[It]*.647,Z[Ct+3]=255}}let Se=new _r(Z,E*C,x*V);Se.magFilter=Se.minFilter=Ti,Se.needsUpdate=!0,ot.lm.value=Se})();let Ae=()=>({x:0,y:M*.3,z:0,yaw:2.45,pitch:.62,d:j*1.3/Math.min(1,P.aspect*1.15)}),dn=Ae(),Ue=Ae(),vn="out",Ln=null,rs=1,vi=1,Rn=3,Pn=!1,ci=!1,ft={x:0,z:0,l:0,y:0,yaw:0,pitch:0},gn=null,Vn=null,yi=new Set;function Ki(){let d=vn==="in"?null:Ln;be.forEach((E,x)=>{E.visible=!yi.has(x)&&(d==null||x<=d);let C=d===x;E.lid.visible=!C,E.tags.visible=C}),ne.visible=d==null,Gt.forEach(E=>{E.g.visible=d==null?!yi.has(E.f):E.f<d||E.f===d,d!=null&&E.f===d&&(E.g.visible=!1)}),Pe(_h),_.shadowMap.needsUpdate=!0,Rn=3}function yp(){for(let[d,E,x,C]of Ve)d.visible=vn==="in"?Math.abs(E-ft.l)<(v?1:2)&&(!C||Math.hypot(C.x-ft.x,C.z-ft.z)<(E===ft.l?62:34)):dn.d<x&&(Ln==null?E>1:E===Ln);if(vn==="in"){P.fov=68;let d=Math.min(1,Math.hypot(Wn[0],Wn[1])/3)*tf,E=1.62+Math.sin(za*2)*.028*d,x=Math.cos(za)*.018*d;if(!Qo)P.position.set(ft.x+Math.cos(ft.yaw)*x,ft.y+E,ft.z-Math.sin(ft.yaw)*x);else{let C=Math.sin(ft.yaw),V=Math.cos(ft.yaw),Z=Math.cos(ft.pitch),Mt=Math.cos(ft.yaw)*.35,et=-Math.sin(ft.yaw)*.35,G=.3;for(let at=.3;at<=3;at+=.15){let ut=ft.x+(C*at+Mt*Math.min(1,at))*Z,At=ft.z+(V*at+et*Math.min(1,at))*Z;if(Oa(ft.l,ft.x,ft.z,ut,At,.22)||!Ur(ft.l,ut,At)&&xt(ft.l,u(ft.x),f(ft.z)))break;G=at}P.position.set(ft.x+(C*G+Mt*Math.min(1,G))*Z,ft.y+li(1.72-Math.sin(ft.pitch)*G,.3,2.45),ft.z+(V*G+et*Math.min(1,G))*Z)}P.rotation.set(ft.pitch,ft.yaw,0,"YXZ")}else{P.fov=45;let d=Math.cos(dn.pitch);P.position.set(dn.x+Math.sin(dn.yaw)*d*dn.d,Math.max(.6,dn.y+Math.sin(dn.pitch)*dn.d),dn.z+Math.cos(dn.yaw)*d*dn.d),P.lookAt(dn.x,dn.y,dn.z);let E=Math.cos(dn.yaw)>=0,x=Math.sin(dn.yaw)>=0;for(let C of zn)C.visible=C.way===(C.way<2?E?0:1:x?2:3);for(let C of Un){let V=Math.cos(-C.an-dn.yaw)>=0?0:Math.PI;C.rotation.set(-Math.PI/2,0,-C.an+V)}}Un.forEach(d=>{d.visible=vn==="out"&&Ln==null}),P.near=vn==="in"?.08:Math.max(.3,dn.d*.02),P.updateProjectionMatrix()}function Mp(d,E){d===rs&&E===vi||(rs=d,vi=E,ai.style.top=vi-142+"px",_.setSize(d,E,!0),P.aspect=d/E,Rn=3,vn&&vh())}let Sp=j*3.2,Fa=()=>{Ue.d=li(Ue.d,8,Sp),Ue.pitch=li(Ue.pitch,.06,1.5),Ue.x=li(Ue.x,-j*1.1,j*1.1),Ue.z=li(Ue.z,-j*1.1,j*1.1)},ni={head:new fs(.115,16,12),body:new vr(.155,.3,4,12),limb:new vr(.052,.3,3,8),leg:new vr(.075,.34,3,8),foot:new Es(.1,.07,.24),hair:new fs(.124,16,10,0,6.2832,0,1.7),brim:new yr(.2,.2,.02,18),cone:new Mr(.15,.38,16),ear:new Mr(.045,.1,8),cube:new Es(.21,.2,.2),ball:new fs(.17,18,14)};ni.leg.translate(0,-.24,0),ni.limb.translate(0,-.2,0);function bp(d,E,x){let C=new ti,V=ve=>new Ei({color:ve,transparent:!!x,opacity:x?.5:1}),Z=d==="wolf"?"#8c95a6":"#e09a4a",Mt=V(d==="robot"?"#b9c4d0":d==="wolf"||d==="cat"?Z:"#dba77f"),et=V(E),G=V(d==="astro"?"#e6eaef":d==="robot"?"#7f8c9b":"#343b4c"),at=V("#1f2329"),ut=(ve,zt,Ee,jt,T,Ot)=>{let se=new qn(zt,Ee);return se.position.set(jt,T,Ot),se.castShadow=!1,ve.add(se),se},At=new ti;C.add(At),ut(At,ni.body,et,0,1.18,0).scale.set(1.15,1,.8),ut(At,ni.body,G,0,.97,0).scale.set(1.05,.45,.8);let kt=new ti;if(kt.position.set(0,1.59,0),At.add(kt),d==="robot"?ut(kt,ni.cube,Mt,0,0,0):d==="astro"?(ut(kt,ni.ball,V("#f4f6f9"),0,0,0),ut(kt,ni.head,V("#24406b"),0,0,-.085)):ut(kt,ni.head,Mt,0,0,0).scale.set(.92,1.12,1),ut(kt,ni.limb,Mt,0,0,0).scale.set(1,.4,1),d==="explorer")ut(kt,ni.brim,V("#b98a4a"),0,.07,0),ut(kt,ni.hair,V("#cfa05a"),0,.06,0).scale.set(1,.8,1);else if(d==="knight")ut(kt,ni.hair,V("#b9c4d0"),0,.01,0).scale.set(1.08,1.08,1.08),ut(kt,ni.cone,et,0,.24,.02).scale.set(.3,.6,.3);else if(d==="wizard")ut(kt,ni.brim,V("#5b3a9e"),0,.07,0).scale.set(1.15,1,1.15),ut(kt,ni.cone,V("#5b3a9e"),0,.26,0);else if(d==="ninja")ut(kt,ni.hair,at,0,.005,.012).scale.set(1.04,1.2,1.04);else if(d==="wolf"||d==="cat"){for(let ve of[-.06,.06])ut(kt,ni.ear,Mt,ve,.15,0);ut(kt,ni.head,V("#f2ede6"),0,-.04,-.085).scale.set(.45,.35,.5)}let De=[],Se=[];for(let ve of[-1,1]){let zt=new ti;zt.position.set(ve*.085,.92,0),At.add(zt);let Ee=ut(zt,ni.leg,G,0,0,0),jt=new ti;jt.position.set(0,-.43,0),zt.add(jt),ut(jt,ni.leg,G,0,.02,0).scale.set(.85,.92,.85),ut(jt,ni.foot,at,0,-.45,-.05),De.push([zt,jt]);let T=new ti;T.position.set(ve*.215,1.4,0),At.add(T),ut(T,ni.limb,et,0,0,0);let Ot=new ti;Ot.position.set(0,-.33,0),T.add(Ot),ut(Ot,ni.limb,Mt,0,.05,0).scale.set(.82,.85,.82),Se.push([T,Ot])}let Jt=new qn(new Qs(.3,20),new Ai({color:"#000",transparent:!0,opacity:.28,depthWrite:!1}));return Jt.rotation.x=-Math.PI/2,Jt.position.y=.06,Jt.renderOrder=1,C.add(Jt),C.pose=(ve,zt)=>{At.position.y=Math.abs(Math.sin(ve))*.035*zt,At.rotation.y=Math.sin(ve)*.07*zt,De.forEach(([Ee,jt],T)=>{let Ot=ve+T*Math.PI;Ee.rotation.x=Math.sin(Ot)*.55*zt,jt.rotation.x=-Math.max(0,Math.cos(Ot))*.85*zt}),Se.forEach(([Ee,jt],T)=>{let Ot=ve+(T+1)*Math.PI;Ee.rotation.x=Math.sin(Ot)*.5*zt,Ee.rotation.z=(T?1:-1)*.035,jt.rotation.x=.25+Math.max(0,Math.sin(Ot))*.4*zt})},C.pose(0,0),C}let $u=d=>d.traverse(E=>{E.isMesh&&E.material.dispose()}),Nr=new Map,z1=0;function Ju(){let d=i.people(),E=new Set;for(let x of d){if(vn==="in"&&x.me&&!Qo)continue;E.add(x.id);let C=Nr.get(x.id),V=[x.look,x.c,x.n,x.say||"",x.dim,(Nr.get(x.id)||{}).tagOnly&&x.say].join("|");if(C||(C={s:new lo(new xa({transparent:!0,depthTest:!1,toneMapped:!1})),key:""},C.s.center.set(.5,.14),C.s.renderOrder=9,N.add(C.s),Nr.set(x.id,C)),C.key!==V){C.key=V;let zt=document.createElement("canvas");zt.width=256,zt.height=256;let Ee=zt.getContext("2d");C.tagOnly||(Ee.save(),Ee.translate(128,218),Ee.scale(3,3),Ee.globalAlpha=x.dim?.5:1,i.chara(Ee,x.look,x.c),Ee.restore());let jt=(T,Ot,se,gt,It)=>{Ee.font=`700 ${It}px system-ui`;let Ct=Ee.measureText(T).width;Ct>232&&(Ee.font=`700 ${It*232/Ct}px system-ui`,Ct=232),Ee.fillStyle=se,Ee.beginPath(),Ee.roundRect(128-Ct/2-11,Ot-It*.7,Ct+22,It*1.4,It*.7),Ee.fill(),Ee.fillStyle=gt,Ee.textAlign="center",Ee.textBaseline="middle",Ee.fillText(T,128,Ot+1)};jt(x.n,238,"#fffffff0","#17251f",23),x.say&&jt(x.say,C.tagOnly?192:24,"#17251f","#fff",24),C.s.material.map&&C.s.material.map.dispose(),C.s.material.map=new is(zt),C.s.material.map.colorSpace=ri,C.s.material.needsUpdate=!0,Rn=2}let Z=x.me&&vn==="in",Mt=Z?ke(ft.x,ft.y,ft.z):ke(l(x.x),$o(l(x.x),h(x.y))?0:m[x.l],h(x.y));C.at||(C.at=Mt.clone());let et=performance.now(),G=Math.min(.1,(et-(C.t||et))/1e3);C.t=et,(C.at.distanceTo(Mt)>12||Math.abs(C.at.y-Mt.y)>1.5&&!Z)&&C.at.copy(Mt);let at=Z?1:1-Math.exp(-G*7),ut=C.at.x,At=C.at.z;C.at.lerp(Mt,at);let kt=Math.hypot(C.at.x-ut,C.at.z-At),De=Z?Math.hypot(Wn[0],Wn[1]):G?kt/G:0;if(C.amt=(C.amt||0)+(Math.min(1,De/2.2)-(C.amt||0))*(1-Math.exp(-G*9)),C.ph=Z?za:(C.ph||0)+kt*2.1,Z)C.yaw=jo;else if(kt>.002){let zt=Math.atan2(-(C.at.x-ut),-(C.at.z-At))-(C.yaw||0);zt=Math.atan2(Math.sin(zt),Math.cos(zt)),C.yaw=(C.yaw||0)+zt*(1-Math.exp(-G*8))}(kt>1e-4||C.amt>.01)&&(Rn=Math.max(Rn,1));let Se=P.position.distanceTo(C.at),Jt=!yi.has(x.l)&&(vn==="in"||Ln==null||x.l<=Ln),ve=Jt&&Se<45&&!(Z&&Se<.9);if(ve&&(!C.g||C.gk!==x.look+x.c+x.dim)&&(C.g&&(N.remove(C.g),$u(C.g)),C.g=bp(x.look,x.c,x.dim),C.gk=x.look+x.c+x.dim,N.add(C.g)),C.g&&(C.g.visible=ve,ve&&(C.g.position.copy(C.at),C.g.rotation.y=C.yaw||0,C.g.pose(C.ph,C.amt))),C.s.position.copy(C.at),C.s.visible=Jt&&!(Z&&!x.say),C.tagOnly=ve,ve){let zt=x.say?.36:.16,Ee=Math.max(x.say?1.9:1,Se*(x.say?.17:.13));C.s.material.map.repeat.set(1,zt),C.s.center.set(.5,0),C.s.position.y+=1.84,C.s.scale.set(Ee,Ee*zt,1)}else{C.s.material.map.repeat.set(1,1),C.s.center.set(.5,.14);let zt=Math.max(vn==="in"?3.4:4,Se*(vn==="in"?.07:.13));C.s.scale.set(zt,zt,1)}C.p=x}for(let[x,C]of Nr)E.has(x)||(N.remove(C.s),C.g&&(N.remove(C.g),$u(C.g)),C.s.material.map.dispose(),C.s.material.dispose(),Nr.delete(x),Rn=2)}let hr=new ti;{let d=new Ai({color:"#e0362c",depthTest:!1,toneMapped:!1}),E=new qn(new fs(.5,16,12),d),x=new qn(new Mr(.42,1.1,16),d);E.position.y=1.3,x.rotation.x=Math.PI,x.position.y=.55,E.renderOrder=x.renderOrder=8,hr.add(E,x),hr.visible=!1,N.add(hr)}let wp=n?qe[0][0][0]:null,$o=(d,E)=>n&&Math.hypot(d,E)<330&&!Gi(wp,u(d),f(E)),Ur=(d,E,x)=>Yt(d,u(E),f(x))||d===0&&$o(E,x),Oa=(d,E,x,C,V,Z=.28)=>{let Mt=C-E,et=V-x,G=Math.hypot(Mt,et)||1,at=C+Mt/G*Z,ut=V+et/G*Z;for(let At of ju(d,E,x)[0]){let kt=At[2]-At[0],De=At[3]-At[1],Se=at-E,Jt=ut-x,ve=Se*De-Jt*kt;if(Math.abs(ve)<1e-9)continue;let zt=((At[0]-E)*De-(At[1]-x)*kt)/ve,Ee=((At[0]-E)*Jt-(At[1]-x)*Se)/ve;if(zt>=0&&zt<=1&&Ee>=-.01&&Ee<=1.01)return!0}return!1},Xs=.27,Fr=4,Ku=t.levels.map(()=>null),Qu=(d,E)=>(d+500)*1e3+E+500;function ju(d,E,x){let C=Ku[d];if(!C){C=Ku[d]=new Map;let V=(Z,Mt,et,G,at,ut)=>{for(let At=Math.floor((Math.min(Z,et)-ut)/Fr);At<=Math.floor((Math.max(Z,et)+ut)/Fr);At++)for(let kt=Math.floor((Math.min(Mt,G)-ut)/Fr);kt<=Math.floor((Math.max(Mt,G)+ut)/Fr);kt++){let De=Qu(At,kt),Se=C.get(De);Se||C.set(De,Se=[[],[]]),Se[at.length===4?0:1].push(at)}};for(let Z of d===0?Re[0].concat(Zn):Re[d])V(Z[0],Z[1],Z[2],Z[3],Z,.5);for(let Z of pe[d])V(Z[0],Z[1],Z[0],Z[1],Z,Z[2]+.5)}return C.get(Qu(Math.floor(E/Fr),Math.floor(x/Fr)))||[[],[]]}function Ba(d,E,x){let C=0;for(let V=0;V<4;V++){let[Z,Mt]=ju(d,E,x),et=!1;for(let G of Z){let at=G[2]-G[0],ut=G[3]-G[1],At=li(((E-G[0])*at+(x-G[1])*ut)/(at*at+ut*ut||1),0,1),kt=E-G[0]-at*At,De=x-G[1]-ut*At,Se=Math.hypot(kt,De);Se<Xs&&Se>1e-6&&(E+=kt/Se*(Xs-Se),x+=De/Se*(Xs-Se),C=Math.max(C,Xs-Se),et=!0)}for(let G of Mt){let at=E-G[0],ut=x-G[1],At=Math.hypot(at,ut)||1e-6;At<G[2]+Xs&&(E+=at/At*(G[2]+Xs-At),x+=ut/At*(G[2]+Xs-At),C=Math.max(C,G[2]+Xs-At),et=!0)}if(!et)break}return[E,x,C]}function Jo(d,E,x){for(let C=0;C<60;C+=.5)for(let V=0;V<(C?16:1);V++){let Z=V*Math.PI/8,Mt=E+Math.cos(Z)*C,et=x+Math.sin(Z)*C;if(Ur(d,Mt,et)&&!w(d,Mt,et,.1)&&Ba(d,Mt,et)[2]<.02&&(C>12||Xt(Mt,et,1.5).filter(G=>Ur(d,G[0],G[1])&&!Oa(d,Mt,et,G[0],G[1])&&Ba(d,G[0],G[1])[2]<.1).length>3))return[Mt,et]}return[E,x]}let gs=[0,0],as=new Set,Wn=[0,0],Li=[0,0],gh=0,za=0,fi=null,Ko=0,Qo=!1,Mi=null,jo=0,tf=1;try{matchMedia("(prefers-reduced-motion: reduce)").matches&&(tf=0)}catch{}let Ds=new qn(new wo(.28,.42,28),new Ai({color:"#12a07a",transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));Ds.rotation.x=-Math.PI/2,Ds.visible=!1,Ds.renderOrder=6,N.add(Ds);function ef(d){if(!Qi.size&&Math.abs(Li[0])+Math.abs(Li[1])>.002){ft.yaw+=Li[0]*d,ft.pitch=li(ft.pitch+Li[1]*d,-1.2,1.2);let jt=Math.exp(-d*7);Li[0]*=jt,Li[1]*=jt,Rn=2}if(gn){gn.t+=d/gn.dur;let jt=Math.min(1,gn.t),T=gn.e,Ot=gn.up?jt:1-jt,se=[T.lo[0]+(T.hi[0]-T.lo[0])*Ot,T.lo[1]+(T.hi[1]-T.lo[1])*Ot],gt=T.run+2,It=li((Ot*gt-1)/T.run,0,1),Ct=1-Math.exp(-d*8);if(ft.x+=(se[0]-ft.x)*(jt>.1?1:Ct),ft.z+=(se[1]-ft.z)*(jt>.1?1:Ct),ft.y=m[T.f]+T.rise*It,Wn[0]=Wn[1]=0,jt>=1){ft.l=gn.up?T.t:T.f,ft.y=m[ft.l];let pt=gn.up?1:-1;[ft.x,ft.z]=Jo(ft.l,ft.x+T.dx*pt*1.1,ft.z+T.dz*pt*1.1),Wn[0]=T.dx*pt*1.5,Wn[1]=T.dz*pt*1.5,gn=null,i.onLevel(ft.l),gh=0,xh()}Rn=2;return}if(Mi){let jt=1-Math.exp(-d*2.2),T=Mi[0]-ft.x,Ot=Mi[1]-ft.z,se=Math.hypot(T,Ot);if(se>.03&&(ft.x+=T*jt,ft.z+=Ot*jt,za+=se*jt*2.1,jo=Math.atan2(-T,-Ot),Rn=2),Mi[2]!=null){let gt=Mi[2]-ft.yaw;gt=Math.atan2(Math.sin(gt),Math.cos(gt)),Math.abs(gt)>.004&&(ft.yaw+=gt*jt,Rn=2)}ft.y+=(($o(ft.x,ft.z)?0:m[ft.l])-ft.y)*jt}let E=gs[0],x=gs[1];(as.has("a")||as.has("arrowleft"))&&(E-=1),(as.has("d")||as.has("arrowright"))&&(E+=1),(as.has("w")||as.has("arrowup"))&&(x-=1),(as.has("s")||as.has("arrowdown"))&&(x+=1);let C=Math.hypot(E,x);C>1&&(E/=C,x/=C,C=1),C<.1&&(E=x=C=0),C&&(fi=null,Mi&&(Mi=null,i.onSteer()));let V=C?(C<.92?.5+2.7*C*C:4.9)/C:0,Z=Math.cos(ft.yaw),Mt=Math.sin(ft.yaw),et=(E*Z+x*Mt)*V,G=(-E*Mt+x*Z)*V;if(fi){let jt=fi[0]-ft.x,T=fi[1]-ft.z,Ot=Math.hypot(jt,T);if(Ot<.25)fi=null;else{let se=Math.min(3.2,Ot*2.5+.4);et=jt/Ot*se,G=T/Ot*se}}let at=1-Math.exp(-d*(C||fi?9:13));Wn[0]+=(et-Wn[0])*at,Wn[1]+=(G-Wn[1])*at;let ut=Math.hypot(Wn[0],Wn[1]);if(ut<.03&&(Wn[0]=Wn[1]=0,!C&&!fi)){Ds.visible=!1;return}Br=performance.now();let At=Math.max(1,Math.ceil(ut*d/.12)),kt=ft.x,De=ft.z,Se=(jt,T)=>Ur(ft.l,jt,T);for(let jt=0;jt<At;jt++){let T=Wn[0]*d/At,Ot=Wn[1]*d/At,se=!1;for(let[gt,It]of[[T,Ot],[T,0],[0,Ot]]){if(Math.abs(gt)+Math.abs(It)<1e-7)continue;let[Ct,pt]=Ba(ft.l,ft.x+gt,ft.z+It);if(Se(Ct,pt)&&Math.hypot(Ct-ft.x,pt-ft.z)<.6&&!Oa(ft.l,ft.x,ft.z,Ct,pt,0)){ft.x=Ct,ft.z=pt,se=!0;break}}if(!se)break}let Jt=Math.hypot(ft.x-kt,ft.z-De);if(d>0&&Jt<ut*d*.5){let jt=Math.max(.25,Jt/(ut*d||1));Wn[0]*=jt,Wn[1]*=jt}fi&&Jt<.15*ut*d?(Ko+=d,Ko>.5&&(fi=null)):Ko=0,za+=Jt*2.1;let ve=ft.l===0&&$o(ft.x,ft.z)?-.05:m[ft.l];if(ft.y+=(ve-ft.y)*(1-Math.exp(-d*10)),Jt>1e-4){let jt=Math.atan2(-Wn[0],-Wn[1])-jo;jt=Math.atan2(Math.sin(jt),Math.cos(jt)),jo+=jt*(1-Math.exp(-d*10)),xh()}Ds.visible=!!fi,fi&&Ds.position.set(fi[0],m[ft.l]+.07,fi[1]),Rn=2;let zt=ft.x-kt,Ee=ft.z-De;ut=Jt;for(let jt of Gt){if(yi.has(jt.f)||yi.has(jt.t))continue;let T=ft.l===jt.f,Ot=ft.l===jt.t;if(!T&&!Ot)continue;let se=T?jt.lo:jt.hi,gt=Math.hypot(se[0]-ft.x,se[1]-ft.z),It=(T?1:-1)*(zt*jt.dx+Ee*jt.dz)/(ut||1);if(gt<.95&&It>.5){fi=null,Ds.visible=!1,gn={e:jt,up:T,t:0,dur:(jt.run+2)/2.4};break}}}function xh(){let d=Date.now();d-gh>350&&(gh=d,i.onMove(ft.l,u(ft.x),f(ft.z)))}let Qi=new Map,tl=0,Or=null,nf=0,ai=document.createElement("div");ai.style.cssText="position:fixed;right:22px;width:112px;height:112px;border-radius:50%;background:#ffffff40;border:2px solid #ffffffb0;touch-action:none;z-index:2;display:none",ai.innerHTML='<i style="position:absolute;left:32px;top:32px;width:44px;height:44px;border-radius:50%;background:#fffffff0;box-shadow:0 1px 6px #0005"></i>',ai.setAttribute("aria-label","Walk"),e.parentNode.insertBefore(ai,e.nextSibling);let sf=d=>{let E=ai.getBoundingClientRect(),x=(d.clientX-E.left-56)/40,C=(d.clientY-E.top-56)/40,V=Math.hypot(x,C);V>1&&(x/=V,C/=V),gs[0]=x,gs[1]=C,ai.firstChild.style.transform=`translate(${x*34}px,${C*34}px)`};ai.onpointerdown=d=>{try{ai.setPointerCapture(d.pointerId)}catch{}ai.on=1,sf(d)},ai.onpointermove=d=>ai.on&&sf(d),ai.onpointerup=ai.onpointercancel=()=>{ai.on=0,gs[0]=gs[1]=0,ai.firstChild.style.transform=""};let el=d=>{if(vn!=="in"||/INPUT/.test(d.target.tagName))return;let E=d.key.toLowerCase();/^(w|a|s|d|arrow(up|down|left|right))$/.test(E)&&(d.type==="keydown"?as.add(E):as.delete(E),d.preventDefault())};addEventListener("keydown",el),addEventListener("keyup",el);let rf=(d,E,x)=>{let C=new Vt(d/rs*2-1,1-E/vi*2),V=new Sa;return V.setFromCamera(C,P),V.ray.intersectPlane(new Xi(ke(0,1,0),-x),ke(0,0,0))};e.onpointerdown=d=>{try{e.setPointerCapture(d.pointerId)}catch{}if(Qi.set(d.pointerId,[d.clientX,d.clientY]),Qi.size===1)tl=0,nf=Date.now();else{tl=99;let[E,x]=[...Qi.values()];Or=[Math.hypot(E[0]-x[0],E[1]-x[1]),Math.atan2(x[1]-E[1],x[0]-E[0])]}},e.onpointermove=d=>{Br=performance.now();let E=Qi.get(d.pointerId);if(!E)return;let x=d.clientX-E[0],C=d.clientY-E[1];if(E[0]=d.clientX,E[1]=d.clientY,tl+=Math.abs(x)+Math.abs(C),Rn=2,vn==="in"){if(Qi.size===1){let V=performance.now(),Z=Math.max(8,V-(Li.t||0))/1e3;Li.t=V;let Mt=x*.0046,et=C*.004;ft.yaw+=Mt,ft.pitch=li(ft.pitch+et,-1.2,1.2),Li[0]=Li[0]*.6+li(Mt/Z,-5,5)*.4,Li[1]=Li[1]*.6+li(et/Z,-4,4)*.4,Mi&&(Mi[2]=null)}return}if(Qi.size===1&&!(d.buttons&2))Ue.yaw-=x*.0075,Ue.pitch+=C*.006;else{let V=Ue.d/vi*.85/Math.max(1,Qi.size),Z=Math.cos(dn.yaw),Mt=Math.sin(dn.yaw);if(Ue.x-=(x*Z+C*Mt)*V,Ue.z-=(-x*Mt+C*Z)*V,Qi.size===2&&Or){let[et,G]=[...Qi.values()],at=Math.hypot(et[0]-G[0],et[1]-G[1]),ut=Math.atan2(G[1]-et[1],G[0]-et[0]);Ue.d*=Or[0]/Math.max(20,at);let At=ut-Or[1];At>Math.PI&&(At-=Math.PI*2),At<-Math.PI&&(At+=Math.PI*2),Ue.yaw+=At,Or=[at,ut]}}Fa()},e.onpointerup=e.onpointercancel=d=>{if(!Qi.delete(d.pointerId)||(Or=null,performance.now()-(Li.t||0)>60&&(Li[0]=Li[1]=0),d.type==="pointercancel"||tl>9||Qi.size||Date.now()-nf>600))return;let E=e.getBoundingClientRect();Tp(d.clientX-E.left,d.clientY-E.top)},e.oncontextmenu=d=>d.preventDefault(),e.onwheel=d=>{d.preventDefault(),vn==="out"&&(Ue.d*=Math.exp(d.deltaY*.0012),Fa(),Rn=2)};function Tp(d,E){let x=null,C=34;for(let[ut,At]of Nr)if(At.s.visible){let kt=At.s.position.clone().add(ke(0,At.s.scale.y*.28,0)).project(P);if(kt.z>1)continue;let De=Math.hypot((kt.x+1)/2*rs-d,(1-kt.y)/2*vi-E);De<C&&(C=De,x=ut)}if(x)return i.onPerson(x);if(vn==="in"&&!gn){let ut=rf(d,E,m[ft.l]);if(ut&&Math.hypot(ut.x-ft.x,ut.z-ft.z)<22&&Ur(ft.l,ut.x,ut.z)&&P.getWorldDirection(ke(0,0,0)).dot(ut.clone().sub(P.position))>0){let[At,kt]=Ba(ft.l,ut.x,ut.z);if(!Oa(ft.l,ft.x,ft.z,At,kt,0)){Mi&&(Mi=null,i.onSteer()),fi=[At,kt],Ko=0,Br=performance.now();return}}}if(vn==="out"&&Ln!=null){let ut=rf(d,E,m[Ln]);if(!ut)return;let At=u(ut.x),kt=f(ut.z),De=xt(Ln,At,kt);return At<0||kt<0||At>1e3||kt>r?void 0:i.onTap(Ln,At,kt,De?De.r:null,!0)}let V=new Sa;V.setFromCamera(new Vt(d/rs*2-1,1-E/vi*2),P);let Z=[];be.forEach((ut,At)=>{ut.visible&&ut.traverseVisible(kt=>{kt.isMesh&&!kt.isInstancedMesh&&(kt.lvl=At,Z.push(kt))})});let Mt=V.intersectObjects(Z,!1)[0];if(!Mt)return;let et=Mt.object.lvl,G=Mt.point.clone().addScaledVector(V.ray.direction,.4),at=xt(et,u(G.x),f(G.z));i.onTap(et,u(G.x),f(G.z),at?at.r:null,!1)}let Br=0,nl=0,_h=0,af=0,il=0,sl=0,of=!1,Ap=()=>vn==="in"||dn.d<75;function vh(){if(vn==="in"&&(ai.style.display="block"),yp(),Ju(),hr.visible=!!Vn&&(vn==="in"||Ln==null||Vn[0]<=Ln),hr.visible){let d=ke(l(Vn[1]),m[Vn[0]]+(vn==="in"?2.6:3),h(Vn[2])),E=Math.max(1,P.position.distanceTo(d)*.035);hr.position.copy(d),hr.scale.setScalar(E)}_.render(N,P)}function lf(d){if(Pn||(requestAnimationFrame(lf),of))return;let E=Math.min(.1,(d-af)/1e3||0);if(af=d,!document.hidden){for(let x in Ue){let C=Ue[x]-dn[x];Math.abs(C)>8e-4&&(dn[x]+=C*Math.min(1,E*11),Rn=Math.max(Rn,1))}vn==="in"&&ef(E),ln&&d-Br<25e3&&(vn==="in"?ft.l<3||!0:dn.d<420)&&(nl+=E,nl>.03&&(ln(Math.min(.1,nl)),nl=0,Rn=Math.max(Rn,1))),Ju(),Ap()&&Gt.some(x=>x.g.visible)&&(_h+=E,Pe(_h),Rn=Math.max(Rn,1)),Rn>0&&(Rn--,vh(),sl++,sl>20&&(il=il*.95+E*.05,il>.045&&L>1&&sl>60&&(L=Math.max(1,L-.5),_.setPixelRatio(L),_.setSize(rs,vi,!0),sl=0,il=0)))}}function Ep(d){ci=d,F.intensity=d?.9:2.9,F.color.set(d?"#9db8ff":"#fff1d8"),J.intensity=d?1.25:2.05,J.color.set(d?"#5b76b5":"#dcecff"),J.groundColor.set(d?"#5a4a35":"#c9c0ae"),I.uniforms.a.value.set(d?"#050a1a":"#3f86cf"),I.uniforms.b.value.set(d?"#1d2b4a":"#dcebf3"),N.fog.color.set(d?"#1d2b4a":"#dcebf3"),ot.wk.value=d?1.5:.5,I.uniforms.cl.value=d?.12:1,ct.glass.emissive.set(d?"#c08a3a":"#000"),ct.sky2&&ct.sky2.color.set(d?"#1b2740":"#fff"),kn.color.set(d?"#ffe2a0":"#f3f0e4"),Rn=3}let cf={resize:Mp,setNight:Ep,render:vh,people:()=>{Rn=2},steps:Pe,hold:d=>{of=d},cam:()=>({...dn,mode:vn,lv:Ln,eye:{...ft},ride:!!gn}),info:()=>_.info.render,heavy(){let d=[];return N.traverse(E=>{if(E.isMesh){let x=E.geometry,C=(x.index?x.index.count:x.attributes.position.count)/3*(E.isInstancedMesh?E.count:1);d.push([Math.round(C/1e3),E.count||0,E.parent.type+be.indexOf(E.parent),E.material.color&&E.material.color.getHexString()])}}),d.sort((E,x)=>x[0]-E[0]).slice(0,22)},drive:d=>ln&&ln(d),snap(){Object.assign(dn,Ue)},view(d){Qo=d,Rn=3},get third(){return Qo},clear:(d,E,x)=>Ba(d,l(E),h(x)),solids:()=>({sol:Le,obs:pe,walls:Re,TR:wt,LIFTS:bt,PAVS:D,ESC:Gt}),glide(d,E,x,C){vn==="in"&&(d!==ft.l&&(ft.l=d,ft.y=m[d],Ki()),Mi=[l(E),h(x),C],fi=null,gn=null,Math.hypot(Mi[0]-ft.x,Mi[1]-ft.z)>25&&(ft.x=Mi[0],ft.z=Mi[1]),Br=performance.now(),Rn=2)},face(d,E){ft.yaw=d,ft.pitch=E||0,Rn=2},orbit(d){Object.assign(Ue,d),Fa(),Rn=2},push(d,E){gs[0]=d,gs[1]=E},tick:ef,hide(d){yi.clear(),d.forEach(E=>yi.add(E)),Ki()},level(d){Ln=d,vn==="in"?d!=null&&d!==ft.l&&(gn=null,fi=null,Wn[0]=Wn[1]=0,[ft.x,ft.z]=Jo(d,ft.x,ft.z),ft.l=d,ft.y=m[d],xh()):d!=null&&(Ue.y=m[d],Ue.pitch<.85&&(Ue.pitch=1),Ue.d=Math.min(Ue.d,j*1.15/Math.min(1,P.aspect*1.15))),Ki()},whole(){Ln=null,vn==="in"&&cf.leave(),Object.assign(Ue,Ae()),Ki()},zoom(d){vn==="out"?(Ue.d/=d,Fa()):P.fov/=d,Rn=2},goTo(d,E,x){if(Vn=[d,E,x],vn==="in"){let[C,V]=Jo(d,l(E),h(x));ft.x=C,ft.z=V,ft.l=d,ft.y=m[d],gn=null,Ki();return}Ln=d,Object.assign(Ue,{x:l(E),y:m[d],z:h(x),d:34,pitch:.95}),Fa(),Ki()},mark(d){Vn=d,Rn=2},enter(d,E,x){let C=xt(d,E,x),V=l(E),Z=h(x);if([V,Z]=Jo(d,V,Z),Object.assign(ft,{x:V,z:Z,l:d,y:m[d],pitch:-.02}),!(C&&C.door>=0)){let Mt=0;for(let et=0;et<16;et++){let G=et*Math.PI/8,at=0;for(;at<30&&Ur(d,V-Math.sin(G)*at,Z-Math.cos(G)*at)&&!Oa(d,V,Z,V-Math.sin(G)*at,Z-Math.cos(G)*at);)at+=1.5;at>Mt&&(Mt=at,ft.yaw=G)}}vn="in",fi=Mi=null,Wn[0]=Wn[1]=0,ai.style.display="block",ai.style.top=vi-142+"px",gn=null,Ki()},leave(){vn="out",Ds.visible=!1,Mi=fi=null,ai.style.display="none",as.clear(),gs[0]=gs[1]=0,Object.assign(Ue,{x:ft.x,z:ft.z,y:m[ft.l],d:60,pitch:.9,yaw:ft.yaw}),Object.assign(dn,{x:ft.x,z:ft.z,y:m[ft.l],d:12}),Ln=ft.l,Ki()},get in(){return vn==="in"},get lvl(){return vn==="in"?ft.l:Ln},close(){Pn=!0,removeEventListener("keydown",el),removeEventListener("keyup",el),ai.remove(),N.traverse(d=>{d.geometry&&d.geometry.dispose(),d.material&&[].concat(d.material).forEach(E=>{E.map&&E.map.dispose(),E.dispose()})}),St.dispose(),_.dispose(),_.forceContextLoss()}};return Br=performance.now(),Ki(),requestAnimationFrame(lf),cf}return Dp(B1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
