var Real3D=(()=>{var Hh=Object.defineProperty;var o0=Object.getOwnPropertyDescriptor;var l0=Object.getOwnPropertyNames;var c0=Object.prototype.hasOwnProperty;var h0=(i,t)=>{for(var e in t)Hh(i,e,{get:t[e],enumerable:!0})},u0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of l0(t))!c0.call(i,s)&&s!==e&&Hh(i,s,{get:()=>t[s],enumerable:!(n=o0(t,s))||n.enumerable});return i};var f0=i=>u0(Hh({},"__esModule",{value:!0}),i);var xy={};h0(xy,{open:()=>gy,works:()=>my});var Sd=0,Pu=1,bd=2;var Yr=1,wd=2,Xa=3,Ar=0,Fi=1,Ti=2,Zr=0,qa=1,Iu=2,Lu=3,Du=4,Td=5;var $r=100,Ad=101,Ed=102,Rd=103,Cd=104,Pd=200,Id=201,Ld=202,Dd=203,Nu=204,Uu=205,Nd=206,Ud=207,Fd=208,Od=209,Bd=210,zd=211,kd=212,Gd=213,Vd=214,rc=0,ac=1,oc=2,Ia=3,lc=4,cc=5,hc=6,uc=7,Gc=0,Hd=1,Wd=2,Hs=0,Fu=1,Ou=2,Bu=3,jo=4,zu=5,ku=6,Gu=7;var Vu=300,or=301,Er=302,tl=303,el=304,Gr=1e3,$i=1001,fc=1002,fi=1003,Vc=1004;var Hu=1005;var Ui=1006,Xd=1007;var Jr=1008;var Ji=1009,Wu=1010,Xu=1011,Ya=1012,Hc=1013,Ts=1014,rs=1015,As=1016,Wc=1017,Xc=1018,Kr=1020,qu=35902,Yu=35899,Zu=1021,$u=1022,Es=1023,Bs=1026,Ws=1027,qc=1028,Yc=1029,Rr=1030,Zc=1031;var $c=1033,nl=33776,il=33777,sl=33778,rl=33779,Jc=35840,Kc=35841,Qc=35842,jc=35843,th=36196,eh=37492,nh=37496,ih=37488,sh=37489,al=37490,rh=37491,ah=37808,oh=37809,lh=37810,ch=37811,hh=37812,uh=37813,fh=37814,dh=37815,ph=37816,mh=37817,gh=37818,xh=37819,_h=37820,yh=37821,vh=36492,Mh=36494,Sh=36495,bh=36283,wh=36284,ol=36285,Th=36286;var Mo=2300,dc=2301,ic=2302,_u=2303,yu=2400,vu=2401,Mu=2402;var qd=3200;var ll=0,Yd=1,lr="",ti="srgb",So="srgb-linear",bo="linear",Xn="srgb";var sc=7680;var Zd=519,$d=512,Jd=513,Kd=514,Ju=515,Qd=516,jd=517,Ku=518,Qu=519,ju=35044,tf=35048;var ef="300 es",hs=2e3,La=2001;function d0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var p0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(p0.Float16Array=Float16Array);function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tp(){let i=wo("canvas");return i.style.display="block",i}var Of={},Da=null;function To(...i){let t="THREE."+i.shift();Da?Da("log",t,...i):console.log(t,...i)}function ep(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function en(...i){i=ep(i);let t="THREE."+i.shift();if(Da)Da("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ke(...i){i=ep(i);let t="THREE."+i.shift();if(Da)Da("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Os(...i){let t=i.join(" ");t in Of||(Of[t]=!0,en(...i))}function np(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ip={[rc]:rc,[oc]:hc,[lc]:lc,[Ia]:cc,[ac]:ac,[hc]:oc,[uc]:uc,[cc]:Ia},zs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wh=Math.PI/180,pc=180/Math.PI;function Cr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oi[i&255]+Oi[i>>8&255]+Oi[i>>16&255]+Oi[i>>24&255]+"-"+Oi[t&255]+Oi[t>>8&255]+"-"+Oi[t>>16&15|64]+Oi[t>>24&255]+"-"+Oi[e&63|128]+Oi[e>>8&255]+"-"+Oi[e>>16&255]+Oi[e>>24&255]+Oi[n&255]+Oi[n>>8&255]+Oi[n>>16&255]+Oi[n>>24&255]).toLowerCase()}function In(i,t,e){return Math.max(t,Math.min(e,i))}function g0(i,t){return(i%t+t)%t}function Xh(i,t,e){return(1-e)*i+e*t}function Ah(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Eh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=In(this.x,t.x,e.x),this.y=In(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=In(this.x,t,e),this.y=In(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(In(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(In(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],d=n[s+2],m=n[s+3],x=r[a+0],g=r[a+1],S=r[a+2],C=r[a+3];if(m!==C||c!==x||h!==g||d!==S){let y=c*x+h*g+d*S+m*C;y<0&&(x=-x,g=-g,S=-S,C=-C,y=-y);let v=1-o;if(y<.9995){let N=Math.acos(y),O=Math.sin(N);v=Math.sin(v*N)/O,o=Math.sin(o*N)/O,c=c*v+x*o,h=h*v+g*o,d=d*v+S*o,m=m*v+C*o}else{c=c*v+x*o,h=h*v+g*o,d=d*v+S*o,m=m*v+C*o;let N=1/Math.sqrt(c*c+h*h+d*d+m*m);c*=N,h*=N,d*=N,m*=N}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],d=n[s+3],m=r[a],x=r[a+1],g=r[a+2],S=r[a+3];return t[e]=o*S+d*m+c*g-h*x,t[e+1]=c*S+d*x+h*m-o*g,t[e+2]=h*S+d*g+o*x-c*m,t[e+3]=d*S-o*m-c*x-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),d=o(s/2),m=o(r/2),x=c(n/2),g=c(s/2),S=c(r/2);switch(a){case"XYZ":this._x=x*d*m+h*g*S,this._y=h*g*m-x*d*S,this._z=h*d*S+x*g*m,this._w=h*d*m-x*g*S;break;case"YXZ":this._x=x*d*m+h*g*S,this._y=h*g*m-x*d*S,this._z=h*d*S-x*g*m,this._w=h*d*m+x*g*S;break;case"ZXY":this._x=x*d*m-h*g*S,this._y=h*g*m+x*d*S,this._z=h*d*S+x*g*m,this._w=h*d*m-x*g*S;break;case"ZYX":this._x=x*d*m-h*g*S,this._y=h*g*m+x*d*S,this._z=h*d*S-x*g*m,this._w=h*d*m+x*g*S;break;case"YZX":this._x=x*d*m+h*g*S,this._y=h*g*m+x*d*S,this._z=h*d*S-x*g*m,this._w=h*d*m-x*g*S;break;case"XZY":this._x=x*d*m-h*g*S,this._y=h*g*m-x*d*S,this._z=h*d*S+x*g*m,this._w=h*d*m+x*g*S;break;default:en("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],d=e[6],m=e[10],x=n+o+m;if(x>0){let g=.5/Math.sqrt(x+1);this._w=.25/g,this._x=(d-c)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(n>o&&n>m){let g=2*Math.sqrt(1+n-o-m);this._w=(d-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(o>m){let g=2*Math.sqrt(1+o-n-m);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+d)/g}else{let g=2*Math.sqrt(1+m-n-o);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(c+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(In(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+a*o+s*h-r*c,this._y=s*d+a*c+r*o-n*h,this._z=r*d+a*h+n*c-s*o,this._w=a*d-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),d=Math.sin(h);c=Math.sin(c*h)/d,e=Math.sin(e*h)/d,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ot=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),d=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+c*h+a*m-o*d,this.y=n+c*d+o*h-r*m,this.z=s+c*m+r*d-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=In(this.x,t.x,e.x),this.y=In(this.y,t.y,e.y),this.z=In(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=In(this.x,t,e),this.y=In(this.y,t,e),this.z=In(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(In(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qh.copy(this).projectOnVector(t),this.sub(qh)}reflect(t){return this.sub(qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(In(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qh=new ot,Bf=new Ii,cn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],d=n[4],m=n[7],x=n[2],g=n[5],S=n[8],C=s[0],y=s[3],v=s[6],N=s[1],O=s[4],I=s[7],z=s[2],A=s[5],M=s[8];return r[0]=a*C+o*N+c*z,r[3]=a*y+o*O+c*A,r[6]=a*v+o*I+c*M,r[1]=h*C+d*N+m*z,r[4]=h*y+d*O+m*A,r[7]=h*v+d*I+m*M,r[2]=x*C+g*N+S*z,r[5]=x*y+g*O+S*A,r[8]=x*v+g*I+S*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],d=t[8];return e*a*d-e*o*h-n*r*d+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],d=t[8],m=d*a-o*h,x=o*c-d*r,g=h*r-a*c,S=e*m+n*x+s*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/S;return t[0]=m*C,t[1]=(s*h-d*n)*C,t[2]=(o*n-s*a)*C,t[3]=x*C,t[4]=(d*e-s*c)*C,t[5]=(s*r-o*e)*C,t[6]=g*C,t[7]=(n*c-h*e)*C,t[8]=(a*e-n*r)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return Os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yh.makeScale(t,e)),this}rotate(t){return Os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yh.makeRotation(-t)),this}translate(t,e){return Os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yh=new cn,zf=new cn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new cn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x0(){let i={enabled:!0,workingColorSpace:So,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xn&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xn&&(s.r=Pa(s.r),s.g=Pa(s.g),s.b=Pa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===lr?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[So]:{primaries:t,whitePoint:n,transfer:bo,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:t,whitePoint:n,transfer:Xn,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),i}var Un=x0();function sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fa,mc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fa===void 0&&(fa=wo("canvas")),fa.width=t.width,fa.height=t.height;let s=fa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fa}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=sr(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(sr(e[n]/255)*255):e[n]=sr(e[n]);return{data:e,width:t.width,height:t.height}}else return en("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_0=0,Na=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zh(s[a].image)):r.push(Zh(s[a]))}else r=Zh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(en("Texture: Unable to serialize Texture."),{})}var y0=0,$h=new ot,qi=class i extends zs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$i,s=$i,r=Ui,a=Jr,o=Es,c=Ji,h=i.DEFAULT_ANISOTROPY,d=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Cr(),this.name="",this.source=new Na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($h).x}get height(){return this.source.getSize($h).y}get depth(){return this.source.getSize($h).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){en(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){en(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qi.DEFAULT_IMAGE=null;qi.DEFAULT_MAPPING=Vu;qi.DEFAULT_ANISOTROPY=1;var $n=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=In(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],d=c[4],m=c[8],x=c[1],g=c[5],S=c[9],C=c[2],y=c[6],v=c[10];if(Math.abs(d-x)<.01&&Math.abs(m-C)<.01&&Math.abs(S-y)<.01){if(Math.abs(d+x)<.1&&Math.abs(m+C)<.1&&Math.abs(S+y)<.1&&Math.abs(h+g+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(h+1)/2,I=(g+1)/2,z=(v+1)/2,A=(d+x)/4,M=(m+C)/4,D=(S+y)/4;return O>I&&O>z?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=A/n,r=M/n):I>z?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=A/s,r=D/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=M/r,s=D/r),this.set(n,s,r,e),this}let N=Math.sqrt((y-S)*(y-S)+(m-C)*(m-C)+(x-d)*(x-d));return Math.abs(N)<.001&&(N=1),this.x=(y-S)/N,this.y=(m-C)/N,this.z=(x-d)/N,this.w=Math.acos((h+g+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=In(this.x,t.x,e.x),this.y=In(this.y,t.y,e.y),this.z=In(this.z,t.z,e.z),this.w=In(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=In(this.x,t,e),this.y=In(this.y,t,e),this.z=In(this.z,t,e),this.w=In(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(In(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gc=class extends zs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $n(0,0,t,e),this.scissorTest=!1,this.viewport=new $n(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Na(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ns=class extends gc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ao=class extends qi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xc=class extends qi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var on=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,h,d,m,x,g,S,C,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,d,m,x,g,S,C,y)}set(t,e,n,s,r,a,o,c,h,d,m,x,g,S,C,y){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=c,v[2]=h,v[6]=d,v[10]=m,v[14]=x,v[3]=g,v[7]=S,v[11]=C,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/da.setFromMatrixColumn(t,0).length(),r=1/da.setFromMatrixColumn(t,1).length(),a=1/da.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let x=a*d,g=a*m,S=o*d,C=o*m;e[0]=c*d,e[4]=-c*m,e[8]=h,e[1]=g+S*h,e[5]=x-C*h,e[9]=-o*c,e[2]=C-x*h,e[6]=S+g*h,e[10]=a*c}else if(t.order==="YXZ"){let x=c*d,g=c*m,S=h*d,C=h*m;e[0]=x+C*o,e[4]=S*o-g,e[8]=a*h,e[1]=a*m,e[5]=a*d,e[9]=-o,e[2]=g*o-S,e[6]=C+x*o,e[10]=a*c}else if(t.order==="ZXY"){let x=c*d,g=c*m,S=h*d,C=h*m;e[0]=x-C*o,e[4]=-a*m,e[8]=S+g*o,e[1]=g+S*o,e[5]=a*d,e[9]=C-x*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let x=a*d,g=a*m,S=o*d,C=o*m;e[0]=c*d,e[4]=S*h-g,e[8]=x*h+C,e[1]=c*m,e[5]=C*h+x,e[9]=g*h-S,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let x=a*c,g=a*h,S=o*c,C=o*h;e[0]=c*d,e[4]=C-x*m,e[8]=S*m+g,e[1]=m,e[5]=a*d,e[9]=-o*d,e[2]=-h*d,e[6]=g*m+S,e[10]=x-C*m}else if(t.order==="XZY"){let x=a*c,g=a*h,S=o*c,C=o*h;e[0]=c*d,e[4]=-m,e[8]=h*d,e[1]=x*m+C,e[5]=a*d,e[9]=g*m-S,e[2]=S*m-g,e[6]=o*d,e[10]=C*m+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v0,t,M0)}lookAt(t,e,n){let s=this.elements;return ji.subVectors(t,e),ji.lengthSq()===0&&(ji.z=1),ji.normalize(),gr.crossVectors(n,ji),gr.lengthSq()===0&&(Math.abs(n.z)===1?ji.x+=1e-4:ji.z+=1e-4,ji.normalize(),gr.crossVectors(n,ji)),gr.normalize(),Al.crossVectors(ji,gr),s[0]=gr.x,s[4]=Al.x,s[8]=ji.x,s[1]=gr.y,s[5]=Al.y,s[9]=ji.y,s[2]=gr.z,s[6]=Al.z,s[10]=ji.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],d=n[1],m=n[5],x=n[9],g=n[13],S=n[2],C=n[6],y=n[10],v=n[14],N=n[3],O=n[7],I=n[11],z=n[15],A=s[0],M=s[4],D=s[8],tt=s[12],k=s[1],st=s[5],ct=s[9],et=s[13],ft=s[2],vt=s[6],Nt=s[10],gt=s[14],kt=s[3],bt=s[7],xt=s[11],ne=s[15];return r[0]=a*A+o*k+c*ft+h*kt,r[4]=a*M+o*st+c*vt+h*bt,r[8]=a*D+o*ct+c*Nt+h*xt,r[12]=a*tt+o*et+c*gt+h*ne,r[1]=d*A+m*k+x*ft+g*kt,r[5]=d*M+m*st+x*vt+g*bt,r[9]=d*D+m*ct+x*Nt+g*xt,r[13]=d*tt+m*et+x*gt+g*ne,r[2]=S*A+C*k+y*ft+v*kt,r[6]=S*M+C*st+y*vt+v*bt,r[10]=S*D+C*ct+y*Nt+v*xt,r[14]=S*tt+C*et+y*gt+v*ne,r[3]=N*A+O*k+I*ft+z*kt,r[7]=N*M+O*st+I*vt+z*bt,r[11]=N*D+O*ct+I*Nt+z*xt,r[15]=N*tt+O*et+I*gt+z*ne,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],d=t[2],m=t[6],x=t[10],g=t[14],S=t[3],C=t[7],y=t[11],v=t[15],N=c*g-h*x,O=o*g-h*m,I=o*x-c*m,z=a*g-h*d,A=a*x-c*d,M=a*m-o*d;return e*(C*N-y*O+v*I)-n*(S*N-y*z+v*A)+s*(S*O-C*z+v*M)-r*(S*I-C*A+y*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],d=t[10];return e*(a*d-o*h)-n*(r*d-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],d=t[8],m=t[9],x=t[10],g=t[11],S=t[12],C=t[13],y=t[14],v=t[15],N=e*o-n*a,O=e*c-s*a,I=e*h-r*a,z=n*c-s*o,A=n*h-r*o,M=s*h-r*c,D=d*C-m*S,tt=d*y-x*S,k=d*v-g*S,st=m*y-x*C,ct=m*v-g*C,et=x*v-g*y,ft=N*et-O*ct+I*st+z*k-A*tt+M*D;if(ft===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let vt=1/ft;return t[0]=(o*et-c*ct+h*st)*vt,t[1]=(s*ct-n*et-r*st)*vt,t[2]=(C*M-y*A+v*z)*vt,t[3]=(x*A-m*M-g*z)*vt,t[4]=(c*k-a*et-h*tt)*vt,t[5]=(e*et-s*k+r*tt)*vt,t[6]=(y*I-S*M-v*O)*vt,t[7]=(d*M-x*I+g*O)*vt,t[8]=(a*ct-o*k+h*D)*vt,t[9]=(n*k-e*ct-r*D)*vt,t[10]=(S*A-C*I+v*N)*vt,t[11]=(m*I-d*A-g*N)*vt,t[12]=(o*tt-a*st-c*D)*vt,t[13]=(e*st-n*tt+s*D)*vt,t[14]=(C*O-S*z-y*N)*vt,t[15]=(d*z-m*O+x*N)*vt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,d=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,d*o+n,d*c-s*a,0,h*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,d=a+a,m=o+o,x=r*h,g=r*d,S=r*m,C=a*d,y=a*m,v=o*m,N=c*h,O=c*d,I=c*m,z=n.x,A=n.y,M=n.z;return s[0]=(1-(C+v))*z,s[1]=(g+I)*z,s[2]=(S-O)*z,s[3]=0,s[4]=(g-I)*A,s[5]=(1-(x+v))*A,s[6]=(y+N)*A,s[7]=0,s[8]=(S+O)*M,s[9]=(y-N)*M,s[10]=(1-(x+C))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=da.set(s[0],s[1],s[2]).length(),o=da.set(s[4],s[5],s[6]).length(),c=da.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ys.copy(this);let h=1/a,d=1/o,m=1/c;return ys.elements[0]*=h,ys.elements[1]*=h,ys.elements[2]*=h,ys.elements[4]*=d,ys.elements[5]*=d,ys.elements[6]*=d,ys.elements[8]*=m,ys.elements[9]*=m,ys.elements[10]*=m,e.setFromRotationMatrix(ys),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=hs,c=!1){let h=this.elements,d=2*r/(e-t),m=2*r/(n-s),x=(e+t)/(e-t),g=(n+s)/(n-s),S,C;if(c)S=r/(a-r),C=a*r/(a-r);else if(o===hs)S=-(a+r)/(a-r),C=-2*a*r/(a-r);else if(o===La)S=-a/(a-r),C=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=x,h[12]=0,h[1]=0,h[5]=m,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=C,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hs,c=!1){let h=this.elements,d=2/(e-t),m=2/(n-s),x=-(e+t)/(e-t),g=-(n+s)/(n-s),S,C;if(c)S=1/(a-r),C=a/(a-r);else if(o===hs)S=-2/(a-r),C=-(a+r)/(a-r);else if(o===La)S=-1/(a-r),C=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=0,h[12]=x,h[1]=0,h[5]=m,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=S,h[14]=C,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},da=new ot,ys=new on,v0=new ot(0,0,0),M0=new ot(1,1,1),gr=new ot,Al=new ot,ji=new ot,Gf=new on,Vf=new Ii,fs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],d=s[9],m=s[2],x=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(In(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(x,h),this._z=0);break;case"YXZ":this._x=Math.asin(-In(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(In(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-In(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(In(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-In(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:en("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fs.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},S0=0,Hf=new ot,pa=new Ii,js=new on,El=new ot,lo=new ot,b0=new ot,w0=new Ii,Wf=new ot(1,0,0),Xf=new ot(0,1,0),qf=new ot(0,0,1),Yf={type:"added"},T0={type:"removed"},ma={type:"childadded",child:null},Jh={type:"childremoved",child:null},Kh=!0,Qh=!0,Yi=class i extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ot,e=new fs,n=new Ii,s=new ot(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new on},normalMatrix:{value:new cn}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=Kh,this.matrixWorldAutoUpdate=Qh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pa.setFromAxisAngle(t,e),this.quaternion.multiply(pa),this}rotateOnWorldAxis(t,e){return pa.setFromAxisAngle(t,e),this.quaternion.premultiply(pa),this}rotateX(t){return this.rotateOnAxis(Wf,t)}rotateY(t){return this.rotateOnAxis(Xf,t)}rotateZ(t){return this.rotateOnAxis(qf,t)}translateOnAxis(t,e){return Hf.copy(t).applyQuaternion(this.quaternion),this.position.add(Hf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wf,t)}translateY(t){return this.translateOnAxis(Xf,t)}translateZ(t){return this.translateOnAxis(qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(js.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?El.copy(t):El.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?js.lookAt(lo,El,this.up):js.lookAt(El,lo,this.up),this.quaternion.setFromRotationMatrix(js),s&&(js.extractRotation(s.matrixWorld),pa.setFromRotationMatrix(js),this.quaternion.premultiply(pa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yf),ma.child=t,this.dispatchEvent(ma),ma.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(T0),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),js.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),js.multiply(t.parent.matrixWorld)),t.applyMatrix4(js),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yf),ma.child=t,this.dispatchEvent(ma),ma.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,b0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,w0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let m=c[h];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),d=a(t.images),m=a(t.shapes),x=a(t.skeletons),g=a(t.animations),S=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),x.length>0&&(n.skeletons=x),g.length>0&&(n.animations=g),S.length>0&&(n.nodes=S)}return n.object=s,n;function a(o){let c=[];for(let h in o){let d=o[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Os('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Os('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Os('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Os('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qh=t}};Yi.DEFAULT_UP=new ot(0,1,0);var ei=class extends Yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},A0={type:"move"},Fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let C of t.hand.values()){let y=e.getJointPose(C,n),v=this._getHandJoint(h,C);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}let d=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],x=d.position.distanceTo(m.position),g=.02,S=.005;h.inputState.pinching&&x>g+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&x<=g-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function jh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var mn=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Un.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Un.workingColorSpace){return this.r=t,this.g=e,this.b=n,Un.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Un.workingColorSpace){if(t=g0(t,1),e=In(e,0,1),n=In(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jh(a,r,t+1/3),this.g=jh(a,r,t),this.b=jh(a,r,t-1/3)}return Un.colorSpaceToWorking(this,s),this}setStyle(t,e=ti){function n(r){r!==void 0&&parseFloat(r)<1&&en("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:en("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);en("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ti){let n=ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):en("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}copyLinearToSRGB(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ti){return Un.workingToColorSpace(Bi.copy(this),t),Math.round(In(Bi.r*255,0,255))*65536+Math.round(In(Bi.g*255,0,255))*256+Math.round(In(Bi.b*255,0,255))}getHexString(t=ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Un.workingColorSpace){Un.workingToColorSpace(Bi.copy(this),e);let n=Bi.r,s=Bi.g,r=Bi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,d=(o+a)/2;if(o===a)c=0,h=0;else{let m=a-o;switch(h=d<=.5?m/(a+o):m/(2-a-o),a){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=Un.workingColorSpace){return Un.workingToColorSpace(Bi.copy(this),e),t.r=Bi.r,t.g=Bi.g,t.b=Bi.b,t}getStyle(t=ti){Un.workingToColorSpace(Bi.copy(this),t);let e=Bi.r,n=Bi.g,s=Bi.b;return t!==ti?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(Fr),vs.s===0&&(vs.h=Fr.h),Fr.s===0&&(Fr.h=vs.h);let n=Xh(vs.h,Fr.h,e),s=Xh(vs.s,Fr.s,e),r=Xh(vs.l,Fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bi=new mn;mn.NAMES=ap;var Eo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new mn(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Oa=class extends Yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ms=new ot,tr=new ot,tu=new ot,er=new ot,ga=new ot,xa=new ot,Zf=new ot,eu=new ot,nu=new ot,iu=new ot,su=new $n,ru=new $n,au=new $n,Ba=class i{constructor(t=new ot,e=new ot,n=new ot){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ms.subVectors(t,e),s.cross(Ms);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ms.subVectors(s,e),tr.subVectors(n,e),tu.subVectors(t,e);let a=Ms.dot(Ms),o=Ms.dot(tr),c=Ms.dot(tu),h=tr.dot(tr),d=tr.dot(tu),m=a*h-o*o;if(m===0)return r.set(0,0,0),null;let x=1/m,g=(h*c-o*d)*x,S=(a*d-o*c)*x;return r.set(1-g-S,S,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,er)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,er.x),c.addScaledVector(a,er.y),c.addScaledVector(o,er.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return su.setScalar(0),ru.setScalar(0),au.setScalar(0),su.fromBufferAttribute(t,e),ru.fromBufferAttribute(t,n),au.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(su,r.x),a.addScaledVector(ru,r.y),a.addScaledVector(au,r.z),a}static isFrontFacing(t,e,n,s){return Ms.subVectors(n,e),tr.subVectors(t,e),Ms.cross(tr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ms.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),Ms.cross(tr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ga.subVectors(s,n),xa.subVectors(r,n),eu.subVectors(t,n);let c=ga.dot(eu),h=xa.dot(eu);if(c<=0&&h<=0)return e.copy(n);nu.subVectors(t,s);let d=ga.dot(nu),m=xa.dot(nu);if(d>=0&&m<=d)return e.copy(s);let x=c*m-d*h;if(x<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),e.copy(n).addScaledVector(ga,a);iu.subVectors(t,r);let g=ga.dot(iu),S=xa.dot(iu);if(S>=0&&g<=S)return e.copy(r);let C=g*h-c*S;if(C<=0&&h>=0&&S<=0)return o=h/(h-S),e.copy(n).addScaledVector(xa,o);let y=d*S-g*m;if(y<=0&&m-d>=0&&g-S>=0)return Zf.subVectors(r,s),o=(m-d)/(m-d+(g-S)),e.copy(s).addScaledVector(Zf,o);let v=1/(y+C+x);return a=C*v,o=x*v,e.copy(n).addScaledVector(ga,a).addScaledVector(xa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ds=class{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ss.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ss.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ss.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ss):Ss.fromBufferAttribute(r,a),Ss.applyMatrix4(t.matrixWorld),this.expandByPoint(Ss);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rl.copy(n.boundingBox)),Rl.applyMatrix4(t.matrixWorld),this.union(Rl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ss),Ss.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(co),Cl.subVectors(this.max,co),_a.subVectors(t.a,co),ya.subVectors(t.b,co),va.subVectors(t.c,co),!ou(E0,_a,ya,va,Cl)))return!1;xr.subVectors(ya,_a),_r.subVectors(va,ya),Or.subVectors(_a,va);let e=[0,-xr.z,xr.y,0,-_r.z,_r.y,0,-Or.z,Or.y,xr.z,0,-xr.x,_r.z,0,-_r.x,Or.z,0,-Or.x,-xr.y,xr.x,0,-_r.y,_r.x,0,-Or.y,Or.x,0];return ou(e,_a,ya,va,Cl)?(Pl.crossVectors(xr,_r),e=[Pl.x,Pl.y,Pl.z],ou(e,_a,ya,va,Cl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ss).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ss).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},nr=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Ss=new ot,Rl=new ds,_a=new ot,ya=new ot,va=new ot,xr=new ot,_r=new ot,Or=new ot,co=new ot,Cl=new ot,Pl=new ot,Br=new ot,E0=[1,0,0,0,1,0,0,0,1];function ou(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Br.fromArray(i,r);let o=s.x*Math.abs(Br.x)+s.y*Math.abs(Br.y)+s.z*Math.abs(Br.z),c=t.dot(Br),h=e.dot(Br),d=n.dot(Br);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>o)return!1}return!0}var Si=new ot,Il=new Zt,R0=0,us=class extends zs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ju,this.updateRanges=[],this.gpuType=rs,this.version=0,this._normalizationScale=t!==void 0?Eh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Il.fromBufferAttribute(this,e),Il.applyMatrix3(t),this.setXY(e,Il.x,Il.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Si.fromBufferAttribute(this,e),Si.applyMatrix3(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Si.fromBufferAttribute(this,e),Si.applyMatrix4(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Si.fromBufferAttribute(this,e),Si.applyNormalMatrix(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Si.fromBufferAttribute(this,e),Si.transformDirection(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rp(t,this.array)}};var Ro=class extends us{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Co=class extends us{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Sn=class extends us{constructor(t,e,n){super(new Float32Array(t),e,n)}},C0=new ds,ho=new ot,lu=new ot,ks=class{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):C0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);let e=ho.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(lu)),this.expandByPoint(ho.copy(t.center).sub(lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},P0=0,cs=new on,cu=new Yi,Ma=new ot,ts=new ds,uo=new ds,Us=new ot,Ll=new ot,Dl=new ot,wi=class i extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(d0(t)?Co:Ro)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new cn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return cs.makeRotationFromQuaternion(t),this.applyMatrix4(cs),this}rotateX(t){return cs.makeRotationX(t),this.applyMatrix4(cs),this}rotateY(t){return cs.makeRotationY(t),this.applyMatrix4(cs),this}rotateZ(t){return cs.makeRotationZ(t),this.applyMatrix4(cs),this}translate(t,e,n){return cs.makeTranslation(t,e,n),this.applyMatrix4(cs),this}scale(t,e,n){return cs.makeScale(t,e,n),this.applyMatrix4(cs),this}lookAt(t){return cu.lookAt(t),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ma).negate(),this.translate(Ma.x,Ma.y,Ma.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&en("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ts.setFromBufferAttribute(r),this.morphTargetsRelative?(Ll.addVectors(this.boundingBox.min,ts.min),Dl.addVectors(this.boundingBox.max,ts.max),this.boundingBox.expandByPoint(Ll),this.boundingBox.expandByPoint(Dl)):(this.boundingBox.expandByPoint(ts.min),this.boundingBox.expandByPoint(ts.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){let n=this.boundingSphere.center;if(ts.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];uo.setFromBufferAttribute(o),this.morphTargetsRelative?(Ll.addVectors(ts.min,uo.min),Dl.addVectors(ts.max,uo.max),ts.expandByPoint(Ll),ts.expandByPoint(Dl)):(ts.expandByPoint(uo.min),ts.expandByPoint(uo.max))}ts.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Us.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Us));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,d=o.count;h<d;h++)Us.fromBufferAttribute(o,h),c&&(Ma.fromBufferAttribute(t,h),Us.add(Ma)),s=Math.max(s,n.distanceToSquared(Us))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new us(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let tt=0;tt<n.count;tt++)o[tt]=new ot,c[tt]=new ot;let d=new ot,m=new ot,x=new ot,g=new Zt,S=new Zt,C=new Zt,y=new ot,v=new ot;function N(tt,k,st){h[tt]=h[k]=h[st]=1,d.fromBufferAttribute(n,tt),m.fromBufferAttribute(n,k),x.fromBufferAttribute(n,st),g.fromBufferAttribute(r,tt),S.fromBufferAttribute(r,k),C.fromBufferAttribute(r,st),m.sub(d),x.sub(d),S.sub(g),C.sub(g);let ct=1/(S.x*C.y-C.x*S.y);isFinite(ct)&&(y.copy(m).multiplyScalar(C.y).addScaledVector(x,-S.y).multiplyScalar(ct),v.copy(x).multiplyScalar(S.x).addScaledVector(m,-C.x).multiplyScalar(ct),o[tt].add(y),o[k].add(y),o[st].add(y),c[tt].add(v),c[k].add(v),c[st].add(v))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let tt=0,k=O.length;tt<k;++tt){let st=O[tt],ct=st.start,et=st.count;for(let ft=ct,vt=Math.min(t.count,ct+et);ft<vt;ft+=3)N(t.getX(ft+0),t.getX(ft+1),t.getX(ft+2))}let I=new ot,z=new ot,A=new ot,M=new ot;function D(tt){A.fromBufferAttribute(s,tt),M.copy(A);let k=o[tt];I.copy(k),I.sub(A.multiplyScalar(A.dot(k))).normalize(),I.lengthSq()===0&&(Math.abs(M.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(M,I).normalize()),z.crossVectors(M,k);let ct=z.dot(c[tt])<0?-1:1;a.setXYZW(tt,I.x,I.y,I.z,ct)}for(let tt=0,k=n.count;tt<k;++tt)h[tt]&&D(tt);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new us(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let x=0,g=n.count;x<g;x++)n.setXYZ(x,0,0,0);let s=new ot,r=new ot,a=new ot,o=new ot,c=new ot,h=new ot,d=new ot,m=new ot;if(t)for(let x=0,g=t.count;x<g;x+=3){let S=t.getX(x+0),C=t.getX(x+1),y=t.getX(x+2);s.fromBufferAttribute(e,S),r.fromBufferAttribute(e,C),a.fromBufferAttribute(e,y),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(n,S),c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),o.add(d),c.add(d),h.add(d),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(C,c.x,c.y,c.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let x=0,g=e.count;x<g;x+=3)s.fromBufferAttribute(e,x+0),r.fromBufferAttribute(e,x+1),a.fromBufferAttribute(e,x+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),n.setXYZ(x+0,d.x,d.y,d.z),n.setXYZ(x+1,d.x,d.y,d.z),n.setXYZ(x+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Us.fromBufferAttribute(t,e),Us.normalize(),t.setXYZ(e,Us.x,Us.y,Us.z)}toNonIndexed(){function t(o,c){let h=o.array,d=o.itemSize,m=o.normalized,x=new h.constructor(c.length*d),g=0,S=0;for(let C=0,y=c.length;C<y;C++){o.isInterleavedBufferAttribute?g=c[C]*o.data.stride+o.offset:g=c[C]*d;for(let v=0;v<d;v++)x[S++]=h[g++]}return new us(x,d,m)}if(this.index===null)return en("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=t(x,n);c.push(g)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let m=0,x=h.length;m<x;m++){let g=h[m];d.push(g.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],m=r[h];for(let x=0,g=m.length;x<g;x++)d.push(m[x].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,d=a.length;h<d;h++){let m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_c=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ju,this.updateRanges=[],this.version=0,this.uuid=Cr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$f(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$f(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $f(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Cr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wi=new ot,Po=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Eh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Wi.fromBufferAttribute(this,e),Wi.applyMatrix4(t),this.setXYZ(e,Wi.x,Wi.y,Wi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wi.fromBufferAttribute(this,e),Wi.applyNormalMatrix(t),this.setXYZ(e,Wi.x,Wi.y,Wi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wi.fromBufferAttribute(this,e),Wi.transformDirection(t),this.setXYZ(e,Wi.x,Wi.y,Wi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){To("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new us(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){To("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rp(t,this.data.array)}},hu=new ot,I0=new ot,L0=new cn,es=class{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hu.subVectors(n,e).cross(I0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(hu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||L0.getNormalMatrix(t),s=this.coplanarPoint(hu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},D0=0,Gs=class extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=qa,this.side=Ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=Uu,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mn(0,0,0),this.blendAlpha=0,this.depthFunc=Ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sc,this.stencilZFail=sc,this.stencilZPass=sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){en(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){en(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new mn().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new es().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},za=class extends Gs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new mn(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sa,fo=new ot,ba=new ot,wa=new ot,Ta=new Zt,po=new Zt,op=new on,Nl=new ot,mo=new ot,Ul=new ot,Jf=new Zt,uu=new Zt,Kf=new Zt,Io=class extends Yi{constructor(t=new za){if(super(),this.isSprite=!0,this.type="Sprite",Sa===void 0){Sa=new wi;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _c(e,5);Sa.setIndex([0,1,2,0,2,3]),Sa.setAttribute("position",new Po(n,3,0,!1)),Sa.setAttribute("uv",new Po(n,2,3,!1))}this.geometry=Sa,this.material=t,this.center=new Zt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ba.setFromMatrixScale(this.matrixWorld),op.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ba.multiplyScalar(-wa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Fl(Nl.set(-.5,-.5,0),wa,a,ba,s,r),Fl(mo.set(.5,-.5,0),wa,a,ba,s,r),Fl(Ul.set(.5,.5,0),wa,a,ba,s,r),Jf.set(0,0),uu.set(1,0),Kf.set(1,1);let o=t.ray.intersectTriangle(Nl,mo,Ul,!1,fo);if(o===null&&(Fl(mo.set(-.5,.5,0),wa,a,ba,s,r),uu.set(0,1),o=t.ray.intersectTriangle(Nl,Ul,mo,!1,fo),o===null))return;let c=t.ray.origin.distanceTo(fo);c<t.near||c>t.far||e.push({distance:c,point:fo.clone(),uv:Ba.getInterpolation(fo,Nl,mo,Ul,Jf,uu,Kf,new Zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Fl(i,t,e,n,s,r){Ta.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(po.x=r*Ta.x-s*Ta.y,po.y=s*Ta.x+r*Ta.y):po.copy(Ta),i.copy(t),i.x+=po.x,i.y+=po.y,i.applyMatrix4(op)}var ir=new ot,fu=new ot,Ol=new ot,Bl=new ot,Lo=class{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ir)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ir.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ir.copy(this.origin).addScaledVector(this.direction,e),ir.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fu.copy(t).add(e).multiplyScalar(.5),Ol.copy(e).sub(t).normalize(),Bl.copy(this.origin).sub(fu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ol),o=Bl.dot(this.direction),c=-Bl.dot(Ol),h=Bl.lengthSq(),d=Math.abs(1-a*a),m,x,g,S;if(d>0)if(m=a*c-o,x=a*o-c,S=r*d,m>=0)if(x>=-S)if(x<=S){let C=1/d;m*=C,x*=C,g=m*(m+a*x+2*o)+x*(a*m+x+2*c)+h}else x=r,m=Math.max(0,-(a*x+o)),g=-m*m+x*(x+2*c)+h;else x=-r,m=Math.max(0,-(a*x+o)),g=-m*m+x*(x+2*c)+h;else x<=-S?(m=Math.max(0,-(-a*r+o)),x=m>0?-r:Math.min(Math.max(-r,-c),r),g=-m*m+x*(x+2*c)+h):x<=S?(m=0,x=Math.min(Math.max(-r,-c),r),g=x*(x+2*c)+h):(m=Math.max(0,-(a*r+o)),x=m>0?r:Math.min(Math.max(-r,-c),r),g=-m*m+x*(x+2*c)+h);else x=a>0?-r:r,m=Math.max(0,-(a*x+o)),g=-m*m+x*(x+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(fu).addScaledVector(Ol,x),g}intersectSphere(t,e){if(t.radius<0)return null;ir.subVectors(t.center,this.origin);let n=ir.dot(this.direction),s=ir.dot(ir)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,x=this.origin;return h>=0?(n=(t.min.x-x.x)*h,s=(t.max.x-x.x)*h):(n=(t.max.x-x.x)*h,s=(t.min.x-x.x)*h),d>=0?(r=(t.min.y-x.y)*d,a=(t.max.y-x.y)*d):(r=(t.max.y-x.y)*d,a=(t.min.y-x.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-x.z)*m,c=(t.max.z-x.z)*m):(o=(t.max.z-x.z)*m,c=(t.min.z-x.z)*m),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ir)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,d=o.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,S=e.x-a.x,C=e.y-a.y,y=e.z-a.z,v=n.x-a.x,N=n.y-a.y,O=n.z-a.z,I=Math.abs(c),z=Math.abs(h),A=Math.abs(d),M,D,tt,k,st,ct,et,ft,vt,Nt,gt,kt;if(I>=z&&I>=A?(tt=c,ct=m,vt=S,kt=v,c>=0?(M=h,D=d,k=x,st=g,et=C,ft=y,Nt=N,gt=O):(M=d,D=h,k=g,st=x,et=y,ft=C,Nt=O,gt=N)):z>=A?(tt=h,ct=x,vt=C,kt=N,h>=0?(M=d,D=c,k=g,st=m,et=y,ft=S,Nt=O,gt=v):(M=c,D=d,k=m,st=g,et=S,ft=y,Nt=v,gt=O)):(tt=d,ct=g,vt=y,kt=O,d>=0?(M=c,D=h,k=m,st=x,et=S,ft=C,Nt=v,gt=N):(M=h,D=c,k=x,st=m,et=C,ft=S,Nt=N,gt=v)),tt===0)return null;let bt=M/tt,xt=D/tt,ne=1/tt,ge=k-bt*ct,Ge=st-xt*ct,Tt=et-bt*vt,Qt=ft-xt*vt,ye=Nt-bt*kt,we=gt-xt*kt,de=ye*Qt-we*Tt,Ve=ge*we-Ge*ye,qn=Tt*Ge-Qt*ge;if(s){if(de<0||Ve<0||qn<0)return null}else if((de<0||Ve<0||qn<0)&&(de>0||Ve>0||qn>0))return null;let Pe=de+Ve+qn;if(Pe===0)return null;let fn=ne*(de*ct+Ve*vt+qn*kt);return(Pe>0?fn<0:fn>0)?null:this.at(fn/Pe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends Gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qf=new on,zr=new Lo,zl=new ks,jf=new ot,kl=new ot,Gl=new ot,Vl=new ot,td=new ot,ed=new ot,nd=new ot,Hl=new Zt,Wl=new Zt,Xl=new Zt,du=new $n,ql=new $n,id=new ot,Yl=new ot,Qn=class extends Yi{constructor(t=new wi,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){ql.setScalar(0);for(let h=0,d=a.length;h<d;h++){let m=c[h];m!==0&&(du.fromBufferAttribute(a[h],e),o?ql.addScaledVector(du,m):ql.addScaledVector(du.sub(n),m))}n.add(ql)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(r),zr.copy(t.ray).recast(t.near),!(zl.containsPoint(zr.origin)===!1&&(zr.intersectSphere(zl,jf)===null||zr.origin.distanceToSquared(jf)>(t.far-t.near)**2))&&(Qf.copy(r).invert(),zr.copy(t.ray).applyMatrix4(Qf),!(n.boundingBox!==null&&zr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,x=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,C=x.length;S<C;S++){let y=x[S],v=a[y.materialIndex],N=Math.max(y.start,g.start),O=Math.min(o.count,Math.min(y.start+y.count,g.start+g.count));for(let I=N,z=O;I<z;I+=3){let A=o.getX(I),M=o.getX(I+1),D=o.getX(I+2);s=Zl(this,v,t,n,h,d,m,A,M,D),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let S=Math.max(0,g.start),C=Math.min(o.count,g.start+g.count);for(let y=S,v=C;y<v;y+=3){let N=o.getX(y),O=o.getX(y+1),I=o.getX(y+2);s=Zl(this,a,t,n,h,d,m,N,O,I),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let S=0,C=x.length;S<C;S++){let y=x[S],v=a[y.materialIndex],N=Math.max(y.start,g.start),O=Math.min(c.count,Math.min(y.start+y.count,g.start+g.count));for(let I=N,z=O;I<z;I+=3){let A=I,M=I+1,D=I+2;s=Zl(this,v,t,n,h,d,m,A,M,D),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let S=Math.max(0,g.start),C=Math.min(c.count,g.start+g.count);for(let y=S,v=C;y<v;y+=3){let N=y,O=y+1,I=y+2;s=Zl(this,a,t,n,h,d,m,N,O,I),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function N0(i,t,e,n,s,r,a,o){let c;if(t.side===Fi?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ar,o),c===null)return null;Yl.copy(o),Yl.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Yl);return h<e.near||h>e.far?null:{distance:h,point:Yl.clone(),object:i}}function Zl(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,kl),i.getVertexAttribute("position",c,Gl),i.getVertexAttribute("position",h,Vl);let d=N0(i,t,e,n,kl,Gl,Vl,id);if(d){let m=new ot;Ba.getBarycoord(id,kl,Gl,Vl,m),s&&(i.getVertexAttribute("uv",o,Hl),i.getVertexAttribute("uv",c,Wl),i.getVertexAttribute("uv",h,Xl),d.uv=new Zt().addScaledVector(Hl,m.x).addScaledVector(Wl,m.y).addScaledVector(Xl,m.z)),r&&(i.getVertexAttribute("uv1",o,Hl),i.getVertexAttribute("uv1",c,Wl),i.getVertexAttribute("uv1",h,Xl),d.uv1=new Zt().addScaledVector(Hl,m.x).addScaledVector(Wl,m.y).addScaledVector(Xl,m.z)),a&&(i.getVertexAttribute("normal",o,td),i.getVertexAttribute("normal",c,ed),i.getVertexAttribute("normal",h,nd),d.normal=new ot().addScaledVector(td,m.x).addScaledVector(ed,m.y).addScaledVector(nd,m.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let x={a:o,b:c,c:h,normal:new ot,materialIndex:0};Ba.getNormal(kl,Gl,Vl,x.normal),d.face=x,d.barycoord=m}return d}var Vr=class extends qi{constructor(t=null,e=1,n=1,s,r,a,o,c,h=fi,d=fi,m,x){super(null,a,o,c,h,d,s,r,m,x),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Do=class extends us{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Aa=new on,sd=new on,$l=[],rd=new ds,U0=new on,go=new Qn,xo=new ks,zi=class extends Qn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Do(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ds),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Aa),rd.copy(t.boundingBox).applyMatrix4(Aa),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Aa),xo.copy(t.boundingSphere).applyMatrix4(Aa),this.boundingSphere.union(xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),t.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Aa),sd.multiplyMatrices(n,Aa),go.matrixWorld=sd,go.raycast(t,$l);for(let a=0,o=$l.length;a<o;a++){let c=$l[a];c.instanceId=r,c.object=this,e.push(c)}$l.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Do(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,qc,rs));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},kr=new ks,F0=new Zt(.5,.5),Jl=new ot,vr=class{constructor(t=new es,e=new es,n=new es,s=new es,r=new es,a=new es){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hs,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],d=r[4],m=r[5],x=r[6],g=r[7],S=r[8],C=r[9],y=r[10],v=r[11],N=r[12],O=r[13],I=r[14],z=r[15];if(s[0].setComponents(h-a,g-d,v-S,z-N).normalize(),s[1].setComponents(h+a,g+d,v+S,z+N).normalize(),s[2].setComponents(h+o,g+m,v+C,z+O).normalize(),s[3].setComponents(h-o,g-m,v-C,z-O).normalize(),n)s[4].setComponents(c,x,y,I).normalize(),s[5].setComponents(h-c,g-x,v-y,z-I).normalize();else if(s[4].setComponents(h-c,g-x,v-y,z-I).normalize(),e===hs)s[5].setComponents(h+c,g+x,v+y,z+I).normalize();else if(e===La)s[5].setComponents(c,x,y,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(t){kr.center.set(0,0,0);let e=F0.distanceTo(t.center);return kr.radius=.7071067811865476+e,kr.applyMatrix4(t.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Jl.x=s.normal.x>0?t.max.x:t.min.x,Jl.y=s.normal.y>0?t.max.y:t.min.y,Jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new on,yc=class i{constructor(){this.coordinateSystem=hs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vr),n[s].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var No=class extends qi{constructor(t=[],e=or,n,s,r,a,o,c,h,d){super(t,e,n,s,r,a,o,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ki=class extends qi{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rr=class extends qi{constructor(t,e,n=Ts,s,r,a,o=fi,c=fi,h,d=Bs,m=1){if(d!==Bs&&d!==Ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:m};super(x,s,r,a,o,c,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Na(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Uo=class extends rr{constructor(t,e=Ts,n=or,s,r,a=fi,o=fi,c,h=Bs){let d={width:t,height:t,depth:1},m=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,c,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fo=class extends qi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vs=class i extends wi{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],d=[],m=[],x=0,g=0;S("z","y","x",-1,-1,n,e,t,a,r,0),S("z","y","x",1,-1,n,e,-t,a,r,1),S("x","z","y",1,1,t,n,e,s,a,2),S("x","z","y",1,-1,t,n,-e,s,a,3),S("x","y","z",1,-1,t,e,n,s,r,4),S("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Sn(h,3)),this.setAttribute("normal",new Sn(d,3)),this.setAttribute("uv",new Sn(m,2));function S(C,y,v,N,O,I,z,A,M,D,tt){let k=I/M,st=z/D,ct=I/2,et=z/2,ft=A/2,vt=M+1,Nt=D+1,gt=0,kt=0,bt=new ot;for(let xt=0;xt<Nt;xt++){let ne=xt*st-et;for(let ge=0;ge<vt;ge++){let Ge=ge*k-ct;bt[C]=Ge*N,bt[y]=ne*O,bt[v]=ft,h.push(bt.x,bt.y,bt.z),bt[C]=0,bt[y]=0,bt[v]=A>0?1:-1,d.push(bt.x,bt.y,bt.z),m.push(ge/M),m.push(1-xt/D),gt+=1}}for(let xt=0;xt<D;xt++)for(let ne=0;ne<M;ne++){let ge=x+ne+vt*xt,Ge=x+ne+vt*(xt+1),Tt=x+(ne+1)+vt*(xt+1),Qt=x+(ne+1)+vt*xt;c.push(ge,Ge,Qt),c.push(Ge,Tt,Qt),kt+=6}o.addGroup(g,kt,tt),g+=kt,x+=gt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Hr=class i extends wi{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],h=[],d=e/2,m=Math.PI/2*t,x=e,g=2*m+x,S=n*2+r,C=s+1,y=new ot,v=new ot;for(let N=0;N<=S;N++){let O=0,I=0,z=0,A=0;if(N<=n){let tt=N/n,k=tt*Math.PI/2;I=-d-t*Math.cos(k),z=t*Math.sin(k),A=-t*Math.cos(k),O=tt*m}else if(N<=n+r){let tt=(N-n)/r;I=-d+tt*e,z=t,A=0,O=m+tt*x}else{let tt=(N-n-r)/n,k=tt*Math.PI/2;I=d+t*Math.sin(k),z=t*Math.cos(k),A=t*Math.sin(k),O=m+x+tt*m}let M=Math.max(0,Math.min(1,O/g)),D=0;N===0?D=-.5/s:N===S&&(D=.5/s);for(let tt=0;tt<=s;tt++){let k=tt/s,st=k*Math.PI*2,ct=Math.sin(st),et=Math.cos(st);v.x=-z*et,v.y=I,v.z=z*ct,o.push(v.x,v.y,v.z),y.set(-z*et,A,z*ct),y.normalize(),c.push(y.x,y.y,y.z),h.push(k+D,M)}if(N>0){let tt=(N-1)*C;for(let k=0;k<s;k++){let st=tt+k,ct=tt+k+1,et=N*C+k,ft=N*C+k+1;a.push(st,ct,et),a.push(ct,ft,et)}}}this.setIndex(a),this.setAttribute("position",new Sn(o,3)),this.setAttribute("normal",new Sn(c,3)),this.setAttribute("uv",new Sn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ar=class i extends wi{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],h=new ot,d=new Zt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let m=0,x=3;m<=e;m++,x+=3){let g=n+m/e*s;h.x=t*Math.cos(g),h.y=t*Math.sin(g),a.push(h.x,h.y,h.z),o.push(0,0,1),d.x=(a[x]/t+1)/2,d.y=(a[x+1]/t+1)/2,c.push(d.x,d.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Sn(a,3)),this.setAttribute("normal",new Sn(o,3)),this.setAttribute("uv",new Sn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mr=class i extends wi{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],m=[],x=[],g=[],S=0,C=[],y=n/2,v=0;N(),a===!1&&(t>0&&O(!0),e>0&&O(!1)),this.setIndex(d),this.setAttribute("position",new Sn(m,3)),this.setAttribute("normal",new Sn(x,3)),this.setAttribute("uv",new Sn(g,2));function N(){let I=new ot,z=new ot,A=0,M=(e-t)/n;for(let D=0;D<=r;D++){let tt=[],k=D/r,st=k*(e-t)+t;for(let ct=0;ct<=s;ct++){let et=ct/s,ft=et*c+o,vt=Math.sin(ft),Nt=Math.cos(ft);z.x=st*vt,z.y=-k*n+y,z.z=st*Nt,m.push(z.x,z.y,z.z),I.set(vt,M,Nt).normalize(),x.push(I.x,I.y,I.z),g.push(et,1-k),tt.push(S++)}C.push(tt)}for(let D=0;D<s;D++)for(let tt=0;tt<r;tt++){let k=C[tt][D],st=C[tt+1][D],ct=C[tt+1][D+1],et=C[tt][D+1];(t>0||tt!==0)&&(d.push(k,st,et),A+=3),(e>0||tt!==r-1)&&(d.push(st,ct,et),A+=3)}h.addGroup(v,A,0),v+=A}function O(I){let z=S,A=new Zt,M=new ot,D=0,tt=I===!0?t:e,k=I===!0?1:-1;for(let ct=1;ct<=s;ct++)m.push(0,y*k,0),x.push(0,k,0),g.push(.5,.5),S++;let st=S;for(let ct=0;ct<=s;ct++){let ft=ct/s*c+o,vt=Math.cos(ft),Nt=Math.sin(ft);M.x=tt*Nt,M.y=y*k,M.z=tt*vt,m.push(M.x,M.y,M.z),x.push(0,k,0),A.x=vt*.5+.5,A.y=Nt*.5*k+.5,g.push(A.x,A.y),S++}for(let ct=0;ct<s;ct++){let et=z+ct,ft=st+ct;I===!0?d.push(ft,ft+1,et):d.push(ft+1,ft,et),D+=3}h.addGroup(v,D,I===!0?1:2),v+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wr=class i extends Mr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var is=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){en("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let d=n[s],x=n[s+1]-d,g=(a-d)/x;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Zt:new ot);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new ot,s=[],r=[],a=[],o=new ot,c=new on;for(let g=0;g<=t;g++){let S=g/t;s[g]=this.getTangentAt(S,new ot)}r[0]=new ot,a[0]=new ot;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),m=Math.abs(s[0].y),x=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),m<=h&&(h=m,n.set(0,1,0)),x<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(In(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(o,S))}a[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(In(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(g=-g);for(let S=1;S<=t;S++)r[S].applyMatrix4(c.makeRotationAxis(s[S],g*S)),a[S].crossVectors(s[S],r[S])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ka=class extends is{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),m=Math.sin(this.aRotation),x=c-this.aX,g=h-this.aY;c=x*d-g*m+this.aX,h=x*m+g*d+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vc=class extends ka{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nf(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,d,m){let x=(a-r)/h-(o-r)/(h+d)+(o-a)/d,g=(o-a)/d-(c-a)/(d+m)+(c-o)/m;x*=d,g*=d,s(a,o,x,g)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var od=new ot,ld=new ot,pu=new nf,mu=new nf,gu=new nf,Mc=class extends is{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ot){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,d;this.closed||o>0?h=s[(o-1)%r]:(ld.subVectors(s[0],s[1]).add(s[0]),h=ld);let m=s[o%r],x=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(od.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=od),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,S=Math.pow(h.distanceToSquared(m),g),C=Math.pow(m.distanceToSquared(x),g),y=Math.pow(x.distanceToSquared(d),g);C<1e-4&&(C=1),S<1e-4&&(S=C),y<1e-4&&(y=C),pu.initNonuniformCatmullRom(h.x,m.x,x.x,d.x,S,C,y),mu.initNonuniformCatmullRom(h.y,m.y,x.y,d.y,S,C,y),gu.initNonuniformCatmullRom(h.z,m.z,x.z,d.z,S,C,y)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(h.x,m.x,x.x,d.x,this.tension),mu.initCatmullRom(h.y,m.y,x.y,d.y,this.tension),gu.initCatmullRom(h.z,m.z,x.z,d.z,this.tension));return n.set(pu.calc(c),mu.calc(c),gu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function O0(i,t){let e=1-i;return e*e*t}function B0(i,t){return 2*(1-i)*i*t}function z0(i,t){return i*i*t}function yo(i,t,e,n){return O0(i,t)+B0(i,e)+z0(i,n)}function k0(i,t){let e=1-i;return e*e*e*t}function G0(i,t){let e=1-i;return 3*e*e*i*t}function V0(i,t){return 3*(1-i)*i*i*t}function H0(i,t){return i*i*i*t}function vo(i,t,e,n,s){return k0(i,t)+G0(i,e)+V0(i,n)+H0(i,s)}var Oo=class extends is{constructor(t=new Zt,e=new Zt,n=new Zt,s=new Zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Zt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vo(t,s.x,r.x,a.x,o.x),vo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sc=class extends is{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vo(t,s.x,r.x,a.x,o.x),vo(t,s.y,r.y,a.y,o.y),vo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bo=class extends is{constructor(t=new Zt,e=new Zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends is{constructor(t=new ot,e=new ot){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends is{constructor(t=new Zt,e=new Zt,n=new Zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Zt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(yo(t,s.x,r.x,a.x),yo(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends is{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(yo(t,s.x,r.x,a.x),yo(t,s.y,r.y,a.y),yo(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends is{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Zt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],d=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(cd(o,c.x,h.x,d.x,m.x),cd(o,c.y,h.y,d.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Zt().fromArray(s))}return this}},Su=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:Mc,CubicBezierCurve:Oo,CubicBezierCurve3:Sc,EllipseCurve:ka,LineCurve:Bo,LineCurve3:bc,QuadraticBezierCurve:zo,QuadraticBezierCurve3:wc,SplineCurve:ko}),Tc=class extends is{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Su[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let d=c[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Su[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Go=class extends Tc{constructor(t){super(),this.type="Path",this.currentPoint=new Zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Bo(this.currentPoint.clone(),new Zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zo(this.currentPoint.clone(),new Zt(t,e),new Zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Oo(this.currentPoint.clone(),new Zt(t,e),new Zt(n,s),new Zt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ko(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new ka(t,e,n,s,r,a,o,c);if(this.curves.length>0){let m=h.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ga=class extends Go{constructor(t){super(t),this.uuid=Cr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Go().fromJSON(s))}return this}};function W0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=lp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h;if(n&&(r=$0(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let d=o,m=c;for(let x=e;x<s;x+=e){let g=i[x],S=i[x+1];g<o&&(o=g),S<c&&(c=S),g>d&&(d=g),S>m&&(m=S)}h=Math.max(d-o,m-c),h=h!==0?32767/h:0}return Vo(r,a,e,o,c,h,0),a}function lp(i,t,e,n,s){let r;if(s===am(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hd(a/n|0,i[a],i[a+1],r);return r&&Va(r,r.next)&&(Wo(r),r=r.next),r}function Xr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Va(e,e.next)||ui(e.prev,e,e.next)===0)){if(Wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&tm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?q0(i,n,s,r):X0(i)){t.push(c.i,i.i,h.i),Wo(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Y0(Xr(i),t),Vo(i,t,e,n,s,r,2)):a===2&&Z0(i,t,e,n,s,r):Vo(Xr(i),t,e,n,s,r,1);break}}}function X0(i){let t=i.prev,e=i,n=i.next;if(ui(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,d=Math.min(s,r,a),m=Math.min(o,c,h),x=Math.max(s,r,a),g=Math.max(o,c,h),S=n.next;for(;S!==t;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&_o(s,o,r,c,a,h,S.x,S.y)&&ui(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function q0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ui(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,d=s.y,m=r.y,x=a.y,g=Math.min(o,c,h),S=Math.min(d,m,x),C=Math.max(o,c,h),y=Math.max(d,m,x),v=bu(g,S,t,e,n),N=bu(C,y,t,e,n),O=i.prevZ,I=i.nextZ;for(;O&&O.z>=v&&I&&I.z<=N;){if(O.x>=g&&O.x<=C&&O.y>=S&&O.y<=y&&O!==s&&O!==a&&_o(o,d,c,m,h,x,O.x,O.y)&&ui(O.prev,O,O.next)>=0||(O=O.prevZ,I.x>=g&&I.x<=C&&I.y>=S&&I.y<=y&&I!==s&&I!==a&&_o(o,d,c,m,h,x,I.x,I.y)&&ui(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;O&&O.z>=v;){if(O.x>=g&&O.x<=C&&O.y>=S&&O.y<=y&&O!==s&&O!==a&&_o(o,d,c,m,h,x,O.x,O.y)&&ui(O.prev,O,O.next)>=0)return!1;O=O.prevZ}for(;I&&I.z<=N;){if(I.x>=g&&I.x<=C&&I.y>=S&&I.y<=y&&I!==s&&I!==a&&_o(o,d,c,m,h,x,I.x,I.y)&&ui(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function Y0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Va(n,s)&&hp(n,e,e.next,s)&&Ho(n,s)&&Ho(s,n)&&(t.push(n.i,e.i,s.i),Wo(e),Wo(e.next),e=i=s),e=e.next}while(e!==i);return Xr(e)}function Z0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&im(a,o)){let c=up(a,o);a=Xr(a,a.next),c=Xr(c,c.next),Vo(a,t,e,n,s,r,0),Vo(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=lp(i,o,c,n,!1);h===h.next&&(h.steiner=!0),s.push(nm(h))}s.sort(J0);for(let r=0;r<s.length;r++)e=K0(s[r],e);return e}function J0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function K0(i,t){let e=Q0(i,t);if(!e)return t;let n=up(e,i);return Xr(n,n.next),Xr(e,e.next)}function Q0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Va(i,e))return e;do{if(Va(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,h=a.y,d=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&cp(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);Ho(e,i)&&(m<d||m===d&&(e.x>a.x||e.x===a.x&&j0(a,e)))&&(a=e,d=m)}e=e.next}while(e!==o);return a}function j0(i,t){return ui(i.prev,i,t.prev)<0&&ui(t.next,i,i.next)<0}function tm(i,t,e,n){let s=i;do s.z===0&&(s.z=bu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,em(s)}function em(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function bu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function nm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function _o(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&cp(i,t,e,n,s,r,a,o)}function im(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sm(i,t)&&(Ho(i,t)&&Ho(t,i)&&rm(i,t)&&(ui(i.prev,i,t.prev)||ui(i,t.prev,t))||Va(i,t)&&ui(i.prev,i,i.next)>0&&ui(t.prev,t,t.next)>0)}function ui(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Va(i,t){return i.x===t.x&&i.y===t.y}function hp(i,t,e,n){let s=Ql(ui(i,t,e)),r=Ql(ui(i,t,n)),a=Ql(ui(e,n,i)),o=Ql(ui(e,n,t));return!!(s!==r&&a!==o||s===0&&Kl(i,e,t)||r===0&&Kl(i,n,t)||a===0&&Kl(e,i,n)||o===0&&Kl(e,t,n))}function Kl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ql(i){return i>0?1:i<0?-1:0}function sm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ho(i,t){return ui(i.prev,i,i.next)<0?ui(i,t,i.next)>=0&&ui(i,i.prev,t)>=0:ui(i,t,i.prev)<0||ui(i,i.next,t)<0}function rm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function up(i,t){let e=wu(i.i,i.x,i.y),n=wu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hd(i,t,e,n){let s=wu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function am(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Tu=class{static triangulate(t,e,n=2){return W0(t,e,n)}},bs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ud(t),fd(n,t);let a=t.length;e.forEach(ud);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,fd(n,e[c]);let o=Tu.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ud(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xo=class i extends wi{constructor(t=new Ga([new Zt(.5,.5),new Zt(-.5,.5),new Zt(-.5,-.5),new Zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let h=t[o];a(h)}this.setAttribute("position",new Sn(s,3)),this.setAttribute("uv",new Sn(r,2)),this.computeVertexNormals();function a(o){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,x=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,S=e.bevelSize!==void 0?e.bevelSize:g-.1,C=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,N=e.UVGenerator!==void 0?e.UVGenerator:om,O,I=!1,z,A,M,D;if(v){O=v.getSpacedPoints(d),I=!0,x=!1;let Bt=v.isCatmullRomCurve3?v.closed:!1;z=v.computeFrenetFrames(d,Bt),A=new ot,M=new ot,D=new ot}x||(y=0,g=0,S=0,C=0);let tt=o.extractPoints(h),k=tt.shape,st=tt.holes;!bs.isClockWise(k)&&(k=k.reverse());for(let Bt=0,ee=st.length;Bt<ee;Bt++){let Kt=st[Bt];bs.isClockWise(Kt)&&(st[Bt]=Kt.reverse())}function et(Bt){let Kt=10000000000000001e-36,Te=Bt[0];for(let le=1;le<=Bt.length;le++){let qe=le%Bt.length,ze=Bt[qe],vn=ze.x-Te.x,wn=ze.y-Te.y,Ln=vn*vn+wn*wn,Q=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Te.x),Math.abs(Te.y)),li=Kt*Q*Q;if(Ln<=li){Bt.splice(qe,1),le--;continue}Te=ze}}et(k),st.forEach(et);let ft=st.length,vt=k;for(let Bt=0;Bt<ft;Bt++){let ee=st[Bt];k=k.concat(ee)}function Nt(Bt,ee,Kt){return ee||Ke("ExtrudeGeometry: vec does not exist"),Bt.clone().addScaledVector(ee,Kt)}let gt=k.length;function kt(Bt,ee,Kt){let Te,le,qe,ze=Bt.x-ee.x,vn=Bt.y-ee.y,wn=Kt.x-Bt.x,Ln=Kt.y-Bt.y,Q=ze*ze+vn*vn,li=ze*Ln-vn*wn;if(Math.abs(li)>Number.EPSILON){let xn=Math.sqrt(Q),Xe=Math.sqrt(wn*wn+Ln*Ln),oe=ee.x-vn/xn,ri=ee.y+ze/xn,Ye=Kt.x-Ln/Xe,je=Kt.y+wn/Xe,F=((Ye-oe)*Ln-(je-ri)*wn)/(ze*Ln-vn*wn);Te=oe+ze*F-Bt.x,le=ri+vn*F-Bt.y;let E=Te*Te+le*le;if(E<=2)return new Zt(Te,le);qe=Math.sqrt(E/2)}else{let xn=!1;ze>Number.EPSILON?wn>Number.EPSILON&&(xn=!0):ze<-Number.EPSILON?wn<-Number.EPSILON&&(xn=!0):Math.sign(vn)===Math.sign(Ln)&&(xn=!0),xn?(Te=-vn,le=ze,qe=Math.sqrt(Q)):(Te=ze,le=vn,qe=Math.sqrt(Q/2))}return new Zt(Te/qe,le/qe)}let bt=[];for(let Bt=0,ee=vt.length,Kt=ee-1,Te=Bt+1;Bt<ee;Bt++,Kt++,Te++)Kt===ee&&(Kt=0),Te===ee&&(Te=0),bt[Bt]=kt(vt[Bt],vt[Kt],vt[Te]);let xt=[],ne,ge=bt.concat();for(let Bt=0,ee=ft;Bt<ee;Bt++){let Kt=st[Bt];ne=[];for(let Te=0,le=Kt.length,qe=le-1,ze=Te+1;Te<le;Te++,qe++,ze++)qe===le&&(qe=0),ze===le&&(ze=0),ne[Te]=kt(Kt[Te],Kt[qe],Kt[ze]);xt.push(ne),ge=ge.concat(ne)}let Ge;if(y===0)Ge=bs.triangulateShape(vt,st);else{let Bt=[],ee=[];for(let Kt=0;Kt<y;Kt++){let Te=Kt/y,le=g*Math.cos(Te*Math.PI/2),qe=S*Math.sin(Te*Math.PI/2)+C;for(let ze=0,vn=vt.length;ze<vn;ze++){let wn=Nt(vt[ze],bt[ze],qe);Ve(wn.x,wn.y,-le),Te===0&&Bt.push(wn)}for(let ze=0,vn=ft;ze<vn;ze++){let wn=st[ze];ne=xt[ze];let Ln=[];for(let Q=0,li=wn.length;Q<li;Q++){let xn=Nt(wn[Q],ne[Q],qe);Ve(xn.x,xn.y,-le),Te===0&&Ln.push(xn)}Te===0&&ee.push(Ln)}}Ge=bs.triangulateShape(Bt,ee)}let Tt=Ge.length,Qt=S+C;for(let Bt=0;Bt<gt;Bt++){let ee=x?Nt(k[Bt],ge[Bt],Qt):k[Bt];I?(M.copy(z.normals[0]).multiplyScalar(ee.x),A.copy(z.binormals[0]).multiplyScalar(ee.y),D.copy(O[0]).add(M).add(A),Ve(D.x,D.y,D.z)):Ve(ee.x,ee.y,0)}for(let Bt=1;Bt<=d;Bt++)for(let ee=0;ee<gt;ee++){let Kt=x?Nt(k[ee],ge[ee],Qt):k[ee];I?(M.copy(z.normals[Bt]).multiplyScalar(Kt.x),A.copy(z.binormals[Bt]).multiplyScalar(Kt.y),D.copy(O[Bt]).add(M).add(A),Ve(D.x,D.y,D.z)):Ve(Kt.x,Kt.y,m/d*Bt)}for(let Bt=y-1;Bt>=0;Bt--){let ee=Bt/y,Kt=g*Math.cos(ee*Math.PI/2),Te=S*Math.sin(ee*Math.PI/2)+C;for(let le=0,qe=vt.length;le<qe;le++){let ze=Nt(vt[le],bt[le],Te);Ve(ze.x,ze.y,m+Kt)}for(let le=0,qe=st.length;le<qe;le++){let ze=st[le];ne=xt[le];for(let vn=0,wn=ze.length;vn<wn;vn++){let Ln=Nt(ze[vn],ne[vn],Te);I?Ve(Ln.x,Ln.y+O[d-1].y,O[d-1].x+Kt):Ve(Ln.x,Ln.y,m+Kt)}}}ye(),we();function ye(){let Bt=s.length/3;if(x){let ee=0,Kt=gt*ee;for(let Te=0;Te<Tt;Te++){let le=Ge[Te];qn(le[2]+Kt,le[1]+Kt,le[0]+Kt)}ee=d+y*2,Kt=gt*ee;for(let Te=0;Te<Tt;Te++){let le=Ge[Te];qn(le[0]+Kt,le[1]+Kt,le[2]+Kt)}}else{for(let ee=0;ee<Tt;ee++){let Kt=Ge[ee];qn(Kt[2],Kt[1],Kt[0])}for(let ee=0;ee<Tt;ee++){let Kt=Ge[ee];qn(Kt[0]+gt*d,Kt[1]+gt*d,Kt[2]+gt*d)}}n.addGroup(Bt,s.length/3-Bt,0)}function we(){let Bt=s.length/3,ee=0;de(vt,ee),ee+=vt.length;for(let Kt=0,Te=st.length;Kt<Te;Kt++){let le=st[Kt];de(le,ee),ee+=le.length}n.addGroup(Bt,s.length/3-Bt,1)}function de(Bt,ee){let Kt=Bt.length;for(;--Kt>=0;){let Te=Kt,le=Kt-1;le<0&&(le=Bt.length-1);for(let qe=0,ze=d+y*2;qe<ze;qe++){let vn=gt*qe,wn=gt*(qe+1),Ln=ee+Te+vn,Q=ee+le+vn,li=ee+le+wn,xn=ee+Te+wn;Pe(Ln,Q,li,xn)}}}function Ve(Bt,ee,Kt){c.push(Bt),c.push(ee),c.push(Kt)}function qn(Bt,ee,Kt){fn(Bt),fn(ee),fn(Kt);let Te=s.length/3,le=N.generateTopUV(n,s,Te-3,Te-2,Te-1);yn(le[0]),yn(le[1]),yn(le[2])}function Pe(Bt,ee,Kt,Te){fn(Bt),fn(ee),fn(Te),fn(ee),fn(Kt),fn(Te);let le=s.length/3,qe=N.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);yn(qe[0]),yn(qe[1]),yn(qe[3]),yn(qe[1]),yn(qe[2]),yn(qe[3])}function fn(Bt){s.push(c[Bt*3+0]),s.push(c[Bt*3+1]),s.push(c[Bt*3+2])}function yn(Bt){r.push(Bt.x),r.push(Bt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Su[s.type]().fromJSON(s)),new i(n,t.options)}},om={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],h=t[s*3],d=t[s*3+1];return[new Zt(r,a),new Zt(o,c),new Zt(h,d)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],h=t[n*3],d=t[n*3+1],m=t[n*3+2],x=t[s*3],g=t[s*3+1],S=t[s*3+2],C=t[r*3],y=t[r*3+1],v=t[r*3+2];return Math.abs(o-d)<Math.abs(a-h)?[new Zt(a,1-c),new Zt(h,1-m),new Zt(x,1-S),new Zt(C,1-v)]:[new Zt(o,1-c),new Zt(d,1-m),new Zt(g,1-S),new Zt(y,1-v)]}};function lm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qr=class i extends wi{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,d=c+1,m=t/o,x=e/c,g=[],S=[],C=[],y=[];for(let v=0;v<d;v++){let N=v*x-a;for(let O=0;O<h;O++){let I=O*m-r;S.push(I,-N,0),C.push(0,0,1),y.push(O/o),y.push(1-v/c)}}for(let v=0;v<c;v++)for(let N=0;N<o;N++){let O=N+h*v,I=N+h*(v+1),z=N+1+h*(v+1),A=N+1+h*v;g.push(O,I,A),g.push(I,z,A)}this.setIndex(g),this.setAttribute("position",new Sn(S,3)),this.setAttribute("normal",new Sn(C,3)),this.setAttribute("uv",new Sn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qo=class i extends wi{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],h=[],d=[],m=t,x=(e-t)/s,g=new ot,S=new Zt;for(let C=0;C<=s;C++){for(let y=0;y<=n;y++){let v=r+y/n*a;g.x=m*Math.cos(v),g.y=m*Math.sin(v),c.push(g.x,g.y,g.z),h.push(0,0,1),S.x=(g.x/e+1)/2,S.y=(g.y/e+1)/2,d.push(S.x,S.y)}m+=x}for(let C=0;C<s;C++){let y=C*(n+1);for(let v=0;v<n;v++){let N=v+y,O=N,I=N+n+1,z=N+n+2,A=N+1;o.push(O,I,A),o.push(I,z,A)}}this.setIndex(o),this.setAttribute("position",new Sn(c,3)),this.setAttribute("normal",new Sn(h,3)),this.setAttribute("uv",new Sn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ws=class i extends wi{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,d=[],m=new ot,x=new ot,g=[],S=[],C=[],y=[];for(let v=0;v<=n;v++){let N=[],O=v/n,I=a+O*o,z=t*Math.cos(I),A=Math.sqrt(t*t-z*z),M=0;v===0&&a===0?M=.5/e:v===n&&c===Math.PI&&(M=-.5/e);for(let D=0;D<=e;D++){let tt=D/e,k=s+tt*r;m.x=-A*Math.cos(k),m.y=z,m.z=A*Math.sin(k),S.push(m.x,m.y,m.z),x.copy(m).normalize(),C.push(x.x,x.y,x.z),y.push(tt+M,1-O),N.push(h++)}d.push(N)}for(let v=0;v<n;v++)for(let N=0;N<e;N++){let O=d[v][N+1],I=d[v][N],z=d[v+1][N],A=d[v+1][N+1];(v!==0||a>0)&&g.push(O,I,A),(v!==n-1||c<Math.PI)&&g.push(I,z,A)}this.setIndex(g),this.setAttribute("position",new Sn(S,3)),this.setAttribute("normal",new Sn(C,3)),this.setAttribute("uv",new Sn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Qr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dd(s))s.isRenderTargetTexture?(en("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Gi(i){let t={};for(let e=0;e<i.length;e++){let n=Qr(i[e]);for(let s in n)t[s]=n[s]}return t}function dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Un.workingColorSpace}var fp={clone:Qr,merge:Gi},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ps=class extends Gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qr(t.uniforms),this.uniformsGroups=cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new mn().setHex(s.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $n().fromArray(s.value);break;case"m3":this.uniforms[n].value=new cn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new on().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ac=class extends ps{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sr=class extends Gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Li=class extends Gs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=Gc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ec=class extends Gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rc=class extends Gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ea(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var br=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cc=class extends br{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vu:r=t,o=2*e-n;break;case Mu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vu:a=t,c=2*n-e;break;case Mu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,d=this._offsetPrev,m=this._offsetNext,x=this._weightPrev,g=this._weightNext,S=(n-e)/(s-e),C=S*S,y=C*S,v=-x*y+2*x*C-x*S,N=(1+x)*y+(-1.5-2*x)*C+(-.5+x)*S+1,O=(-1-g)*y+(1.5+g)*C+.5*S,I=g*y-g*C;for(let z=0;z!==o;++z)r[z]=v*a[d+z]+N*a[h+z]+O*a[c+z]+I*a[m+z];return r}},Pc=class extends br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,d=(n-e)/(s-e),m=1-d;for(let x=0;x!==o;++x)r[x]=a[h+x]*m+a[c+x]*d;return r}},Ic=class extends br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Lc=class extends br{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,d=this.inTangents,m=this.outTangents;if(!d||!m){let S=(n-e)/(s-e),C=1-S;for(let y=0;y!==o;++y)r[y]=a[h+y]*C+a[c+y]*S;return r}let x=o*2,g=t-1;for(let S=0;S!==o;++S){let C=a[h+S],y=a[c+S],v=g*x+S*2,N=m[v],O=m[v+1],I=t*x+S*2,z=d[I],A=d[I+1],M=dm(n,e,N,z,s);r[S]=dp(M,C,O,A,y)}return r}};function dp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function dm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=dp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=fm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ss=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ea(e,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ea(t.times,Array),values:Ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),jl(t.settings)&&(n.settings={inTangents:Ea(t.settings.inTangents,Array),outTangents:Ea(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Lc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mo:e=this.InterpolantFactoryMethodDiscrete;break;case dc:e=this.InterpolantFactoryMethodLinear;break;case ic:e=this.InterpolantFactoryMethodSmooth;break;case _u:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return en("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return ic;case this.InterpolantFactoryMethodBezier:return _u}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;jl(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;jl(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ke("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&m0(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){Ke("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],d=t[o+1];if(h!==d&&(o!==1||h!==t[0]))if(s)c=!0;else{let m=o*n,x=m-n,g=m+n;for(let S=0;S!==n;++S){let C=e[m+S];if(C!==e[x+S]||C!==e[g+S]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let m=o*n,x=a*n;for(let g=0;g!==n;++g)e[x+g]=e[m+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,jl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function md(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ss.prototype.ValueTypeName="";ss.prototype.TimeBufferType=Float32Array;ss.prototype.ValueBufferType=Float32Array;ss.prototype.DefaultInterpolation=dc;var wr=class extends ss{constructor(t,e,n){super(t,e,n)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Mo;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}};Dc.prototype.ValueTypeName="color";var Nc=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}};Nc.prototype.ValueTypeName="number";var Uc=class extends br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let d=h+o;h!==d;h+=4)Ii.slerpFlat(r,0,a,h-o,a,h,c);return r}},Yo=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends ss{constructor(t,e,n){super(t,e,n)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Mo;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}};Fc.prototype.ValueTypeName="vector";var Oc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,m){return h.push(d,m),this},this.removeHandler=function(d){let m=h.indexOf(d);return m!==-1&&h.splice(m,2),this},this.getHandler=function(d){for(let m=0,x=h.length;m<x;m+=2){let g=h[m],S=h[m+1];if(g.global&&(g.lastIndex=0),g.test(d))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pp=new Oc,Bc=class{constructor(t){this.manager=t!==void 0?t:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zo=class extends Yi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mn(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$o=class extends Zo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xu=new on,gd=new ot,xd=new ot,zc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=Ji,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new $n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){xu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===La||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(xu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tc=new ot,ec=new Ii,Fs=new ot,Jo=class extends Yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=hs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tc,ec,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Fs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(tc,ec,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Fs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yr=new ot,_d=new Zt,yd=new Zt,Xi=class extends Jo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pc*2*Math.atan(Math.tan(Wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yr.x,yr.y).multiplyScalar(-t/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-t/yr.z)}getViewSize(t,e){return this.getViewBounds(t,_d,yd),e.subVectors(yd,_d)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ko=class extends Jo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Au=class extends zc{constructor(){super(new Ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qo=class extends Zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yi.DEFAULT_UP),this.updateMatrix(),this.target=new Yi,this.shadow=new Au}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ra=-90,Ca=1,Ha=class extends Yi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xi(Ra,Ca,t,e);s.layers=this.layers,this.add(s);let r=new Xi(Ra,Ca,t,e);r.layers=this.layers,this.add(r);let a=new Xi(Ra,Ca,t,e);a.layers=this.layers,this.add(a);let o=new Xi(Ra,Ca,t,e);o.layers=this.layers,this.add(o);let c=new Xi(Ra,Ca,t,e);c.layers=this.layers,this.add(c);let h=new Xi(Ra,Ca,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===hs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,d]=this.children,m=t.getRenderTarget(),x=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),S=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(m,x,g),t.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},kc=class extends Xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rf="\\[\\]\\.:\\/",pm=new RegExp("["+rf+"]","g"),af="[^"+rf+"]",mm="[^"+rf.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",af),xm=/(WCOD+)?/.source.replace("WCOD",mm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",af),ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",af),vm=new RegExp("^"+gm+xm+_m+ym+"$"),Mm=["material","materials","bones","map"],nc=["__proto__","constructor","prototype"],Eu=class{constructor(t,e,n){let s=n||si.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},si=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(t){let e=vm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){en("PropertyBinding: No target node found for track: "+this.path+".");return}if(nc.includes(n)||nc.includes(e.objectIndex)||nc.includes(s)||nc.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Ke("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};si.Composite=Eu;si.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};si.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};si.prototype.GetterByBindingType=[si.prototype._getValue_direct,si.prototype._getValue_array,si.prototype._getValue_arrayElement,si.prototype._getValue_toArray];si.prototype.SetterByBindingTypeAndVersioning=[[si.prototype._setValue_direct,si.prototype._setValue_direct_setNeedsUpdate,si.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[si.prototype._setValue_array,si.prototype._setValue_array_setNeedsUpdate,si.prototype._setValue_array_setMatrixWorldNeedsUpdate],[si.prototype._setValue_arrayElement,si.prototype._setValue_arrayElement_setNeedsUpdate,si.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[si.prototype._setValue_fromArray,si.prototype._setValue_fromArray_setNeedsUpdate,si.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var vd=new on,Wa=class{constructor(t,e,n=0,s=1/0){this.ray=new Lo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ke("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(t,e=!0,n=[]){return Ru(t,this,n,e),n.sort(Md),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ru(t[s],this,n,e);return n.sort(Md),n}};function Md(i,t){return i.distance-t.distance}function Ru(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ru(r[a],t,e,!0)}}var Cu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function of(i,t,e,n){let s=Sm(n);switch(e){case Zu:return i*t;case qc:return i*t/s.components*s.byteLength;case Yc:return i*t/s.components*s.byteLength;case Rr:return i*t*2/s.components*s.byteLength;case Zc:return i*t*2/s.components*s.byteLength;case $u:return i*t*3/s.components*s.byteLength;case Es:return i*t*4/s.components*s.byteLength;case $c:return i*t*4/s.components*s.byteLength;case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:case jc:return Math.max(i,16)*Math.max(t,8)/4;case Jc:case Qc:return Math.max(i,8)*Math.max(t,8)/2;case th:case eh:case ih:case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nh:case al:case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _h:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vh:case Mh:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bh:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ol:case Th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sm(i){switch(i){case Ji:case Wu:return{byteLength:1,components:1};case Ya:case Xu:case As:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case Ts:case Hc:case rs:return{byteLength:4,components:1};case qu:case Yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?en("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wm(i){let t=new WeakMap;function e(c,h){let d=c.array,m=c.usage,x=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,m),c.onUploadCallback();let S;if(d instanceof Float32Array)S=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)S=i.HALF_FLOAT;else if(d instanceof Uint16Array)S=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)S=i.SHORT;else if(d instanceof Uint32Array)S=i.UNSIGNED_INT;else if(d instanceof Int32Array)S=i.INT;else if(d instanceof Int8Array)S=i.BYTE;else if(d instanceof Uint8Array)S=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)S=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:S,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:x}}function n(c,h,d){let m=h.array,x=h.updateRanges;if(i.bindBuffer(d,c),x.length===0)i.bufferSubData(d,0,m);else{x.sort(s);let g=0;for(let S=1;S<x.length;S++){let C=x[g],y=x[S];y.start<=C.start+C.count+1?C.count=Math.max(C.count,y.start+y.count-C.start):(++g,x[g]=y)}x.length=g+1;for(let S=0,C=x.length;S<C;S++){let y=x[S];i.bufferSubData(d,y.start*m.BYTES_PER_ELEMENT,m,y.start,y.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=t.get(c);if(d===void 0)t.set(c,e(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,h),d.version=c.version}}return{get:r,remove:a,update:o}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zm=`#define PI 3.141592653589793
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
} // validated`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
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
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gg=`#ifdef USE_ANISOTROPY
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mg=`PhysicalMaterial material;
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
#endif`,Sg=`uniform sampler2D dfgLUT;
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
}`,bg=`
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform float backgroundBlurriness;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,zx=`uniform vec3 diffuse;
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
}`,kx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Yx=`#define PHONG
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
}`,Zx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,Kx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,e_=`uniform vec3 color;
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
}`,n_=`uniform float rotation;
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
}`,i_=`uniform vec3 diffuse;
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
}`,bn={alphahash_fragment:Tm,alphahash_pars_fragment:Am,alphamap_fragment:Em,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Im,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:Um,beginnormal_vertex:Fm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:zm,clipping_planes_fragment:km,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Hm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:Zm,defaultnormal_vertex:$m,displacementmap_pars_vertex:Jm,displacementmap_vertex:Km,emissivemap_fragment:Qm,emissivemap_pars_fragment:jm,colorspace_fragment:tg,colorspace_pars_fragment:eg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:gg,envmap_vertex:ag,fog_vertex:og,fog_pars_vertex:lg,fog_fragment:cg,fog_pars_fragment:hg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:fg,lights_lambert_fragment:dg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:xg,lights_toon_pars_fragment:_g,lights_phong_fragment:yg,lights_phong_pars_fragment:vg,lights_physical_fragment:Mg,lights_physical_pars_fragment:Sg,lights_fragment_begin:bg,lights_fragment_maps:wg,lights_fragment_end:Tg,lightprobes_pars_fragment:Ag,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Pg,map_fragment:Ig,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:Ng,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Og,morphcolor_vertex:Bg,morphnormal_vertex:zg,morphtarget_pars_vertex:kg,morphtarget_vertex:Gg,normal_fragment_begin:Vg,normal_fragment_maps:Hg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:qg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:Kg,opaque_fragment:Qg,packing:jg,premultiplied_alpha_fragment:tx,project_vertex:ex,dithering_fragment:nx,dithering_pars_fragment:ix,roughnessmap_fragment:sx,roughnessmap_pars_fragment:rx,shadowmap_pars_fragment:ax,shadowmap_pars_vertex:ox,shadowmap_vertex:lx,shadowmask_pars_fragment:cx,skinbase_vertex:hx,skinning_pars_vertex:ux,skinning_vertex:fx,skinnormal_vertex:dx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:xx,transmission_fragment:_x,transmission_pars_fragment:yx,uv_pars_fragment:vx,uv_pars_vertex:Mx,uv_vertex:Sx,worldpos_vertex:bx,background_vert:wx,background_frag:Tx,backgroundCube_vert:Ax,backgroundCube_frag:Ex,cube_vert:Rx,cube_frag:Cx,depth_vert:Px,depth_frag:Ix,distance_vert:Lx,distance_frag:Dx,equirect_vert:Nx,equirect_frag:Ux,linedashed_vert:Fx,linedashed_frag:Ox,meshbasic_vert:Bx,meshbasic_frag:zx,meshlambert_vert:kx,meshlambert_frag:Gx,meshmatcap_vert:Vx,meshmatcap_frag:Hx,meshnormal_vert:Wx,meshnormal_frag:Xx,meshphong_vert:qx,meshphong_frag:Yx,meshphysical_vert:Zx,meshphysical_frag:$x,meshtoon_vert:Jx,meshtoon_frag:Kx,points_vert:Qx,points_frag:jx,shadow_vert:t_,shadow_frag:e_,sprite_vert:n_,sprite_frag:i_},ul=class extends ns{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new No(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vs(5,5,5),r=new ps({name:"CubemapFromEquirect",uniforms:Qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fi,blending:Zr});r.uniforms.tEquirect.value=e;let a=new Qn(s,r),o=e.minFilter;return e.minFilter===Jr&&(e.minFilter=Ui),new Ha(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ph=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ha(1,10,null),this._boxMesh=new Qn(new Vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===or||t.mapping===Er?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ih(i,t,e){return new ul(i,{minFilter:Jr,generateMipmaps:t,type:As,colorSpace:So,depthBuffer:e})}function Ja(i,t,e){return new ps({name:i,uniforms:t,vertexShader:bn.cube_vert,fragmentShader:e,side:Fi,blending:Zr,depthTest:!1,depthWrite:!1})}function mp(i){return Ja(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gp(i){return Ja(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s_=256,xp=256,r_=512,hf=class{constructor(t){this._cubeMapGenerator=new Ph(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ah(6/r),16),s_),o=Math.min(2*a,xp),c=2/o,h=2/a,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ih(a,!1,!1),n.texture.minFilter=Ui);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=a_());let x=this._blurMaterial.uniforms;return x.envMap.value=m.texture,x.falloff.value=-.5/(d*d),x.level.value=Math.log2(m.width/o),x.sourceSize.value=o,x.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===or||t.mapping===Er?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ah(s),xp),r_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ih(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function a_(){return Ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new mn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new cn}},envmap:{envMap:{value:null},envMapRotation:{value:new cn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new cn},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new mn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0},uvTransform:{value:new cn}},sprite:{diffuse:{value:new mn(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}}},qs={basic:{uniforms:Gi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:bn.meshbasic_vert,fragmentShader:bn.meshbasic_frag},lambert:{uniforms:Gi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new mn(0)},envMapIntensity:{value:1}}]),vertexShader:bn.meshlambert_vert,fragmentShader:bn.meshlambert_frag},phong:{uniforms:Gi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new mn(0)},specular:{value:new mn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bn.meshphong_vert,fragmentShader:bn.meshphong_frag},standard:{uniforms:Gi([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new mn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bn.meshphysical_vert,fragmentShader:bn.meshphysical_frag},toon:{uniforms:Gi([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new mn(0)}}]),vertexShader:bn.meshtoon_vert,fragmentShader:bn.meshtoon_frag},matcap:{uniforms:Gi([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:bn.meshmatcap_vert,fragmentShader:bn.meshmatcap_frag},points:{uniforms:Gi([be.points,be.fog]),vertexShader:bn.points_vert,fragmentShader:bn.points_frag},dashed:{uniforms:Gi([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bn.linedashed_vert,fragmentShader:bn.linedashed_frag},depth:{uniforms:Gi([be.common,be.displacementmap]),vertexShader:bn.depth_vert,fragmentShader:bn.depth_frag},normal:{uniforms:Gi([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:bn.meshnormal_vert,fragmentShader:bn.meshnormal_frag},sprite:{uniforms:Gi([be.sprite,be.fog]),vertexShader:bn.sprite_vert,fragmentShader:bn.sprite_frag},background:{uniforms:{uvTransform:{value:new cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bn.background_vert,fragmentShader:bn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new cn}},vertexShader:bn.backgroundCube_vert,fragmentShader:bn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bn.cube_vert,fragmentShader:bn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bn.equirect_vert,fragmentShader:bn.equirect_frag},distance:{uniforms:Gi([be.common,be.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bn.distance_vert,fragmentShader:bn.distance_frag},shadow:{uniforms:Gi([be.lights,be.fog,{color:{value:new mn(0)},opacity:{value:1}}]),vertexShader:bn.shadow_vert,fragmentShader:bn.shadow_frag}};qs.physical={uniforms:Gi([qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new cn},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new cn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new cn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new cn},sheen:{value:0},sheenColor:{value:new mn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new cn},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new cn},attenuationDistance:{value:0},attenuationColor:{value:new mn(0)},specularColor:{value:new mn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new cn},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new cn}}]),vertexShader:bn.meshphysical_vert,fragmentShader:bn.meshphysical_frag};var Rh={r:0,b:0,g:0},o_=new on,Op=new cn;Op.set(-1,0,0,0,1,0,0,0,1);function l_(i,t,e,n,s,r){let a=new mn(0),o=s===!0?0:1,c,h,d=null,m=0,x=null,g=new WeakMap,S=null;function C(z){let A=z.isScene===!0?z.background:null;if(A&&A.isTexture){let M=A.mapping;(M===or||M===Er||M===tl||M===el)&&z.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=y(z):A=t.get(A)}return A}function y(z){let A=z.background,M=g.get(z);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},g.set(z,M));let D=z.backgroundBlurriness;if(M.texture!==A||M.version!==A.pmremVersion||M.blurriness!==D){let tt=A.image;if(!(tt&&(A.isCubeTexture===!0?tt.length===6&&tt.includes(void 0)===!1:tt.height>0)))return null;S===null&&(S=new hf(i)),M.renderTarget=S.fromTexture(A,D,M.renderTarget),M.texture!==A&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),A.addEventListener("dispose",M.onTextureDispose),M.texture=A),M.version=A.pmremVersion,M.blurriness=D}return M.renderTarget.texture}function v(z){let A=!1,M=C(z);M===null?O(a,o):M&&M.isColor&&(O(M,1),A=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?e.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function N(z,A){let M=C(A);M&&M.isCubeTexture?(h===void 0&&(h=new Qn(new Vs(1,1,1),new ps({name:"BackgroundCubeMaterial",uniforms:Qr(qs.backgroundCube.uniforms),vertexShader:qs.backgroundCube.vertexShader,fragmentShader:qs.backgroundCube.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,tt,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(o_.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Op),h.material.toneMapped=Un.getTransfer(M.colorSpace)!==Xn,(d!==M||m!==M.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,m=M.version,x=i.toneMapping),h.layers.enableAll(),z.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Qn(new qr(2,2),new ps({name:"BackgroundMaterial",uniforms:Qr(qs.background.uniforms),vertexShader:qs.background.vertexShader,fragmentShader:qs.background.fragmentShader,side:Ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Un.getTransfer(M.colorSpace)!==Xn,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||m!==M.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,m=M.version,x=i.toneMapping),c.layers.enableAll(),z.unshift(c,c.geometry,c.material,0,0,null))}function O(z,A){z.getRGB(Rh,sf(i)),e.buffers.color.setClear(Rh.r,Rh.g,Rh.b,A,r)}function I(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,S!==null&&(S.dispose(),S=null)}return{getClearColor:function(){return a},setClearColor:function(z,A=1){a.set(z),o=A,O(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(z){o=z,O(a,o)},render:v,addToRenderList:N,dispose:I}}function c_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=x(null),r=s,a=!1;function o(st,ct,et,ft,vt){let Nt=!1,gt=m(st,ft,et,ct);r!==gt&&(r=gt,h(r.object)),Nt=g(st,ft,et,vt),Nt&&S(st,ft,et,vt),vt!==null&&t.update(vt,i.ELEMENT_ARRAY_BUFFER),(Nt||a)&&(a=!1,I(st,ct,et,ft),vt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(vt).buffer))}function c(){return i.createVertexArray()}function h(st){return i.bindVertexArray(st)}function d(st){return i.deleteVertexArray(st)}function m(st,ct,et,ft){let vt=ft.wireframe===!0,Nt=n[ct.id];Nt===void 0&&(Nt={},n[ct.id]=Nt);let gt=st.isInstancedMesh===!0?st.id:0,kt=Nt[gt];kt===void 0&&(kt={},Nt[gt]=kt);let bt=kt[et.id];bt===void 0&&(bt={},kt[et.id]=bt);let xt=bt[vt];return xt===void 0&&(xt=x(c()),bt[vt]=xt),xt}function x(st){let ct=[],et=[],ft=[];for(let vt=0;vt<e;vt++)ct[vt]=0,et[vt]=0,ft[vt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ct,enabledAttributes:et,attributeDivisors:ft,object:st,attributes:{},index:null}}function g(st,ct,et,ft){let vt=r.attributes,Nt=ct.attributes,gt=0,kt=et.getAttributes();for(let bt in kt)if(kt[bt].location>=0){let ne=vt[bt],ge=Nt[bt];if(ge===void 0&&(bt==="instanceMatrix"&&st.instanceMatrix&&(ge=st.instanceMatrix),bt==="instanceColor"&&st.instanceColor&&(ge=st.instanceColor)),ne===void 0||ne.attribute!==ge||ge&&ne.data!==ge.data)return!0;gt++}return r.attributesNum!==gt||r.index!==ft}function S(st,ct,et,ft){let vt={},Nt=ct.attributes,gt=0,kt=et.getAttributes();for(let bt in kt)if(kt[bt].location>=0){let ne=Nt[bt];ne===void 0&&(bt==="instanceMatrix"&&st.instanceMatrix&&(ne=st.instanceMatrix),bt==="instanceColor"&&st.instanceColor&&(ne=st.instanceColor));let ge={};ge.attribute=ne,ne&&ne.data&&(ge.data=ne.data),vt[bt]=ge,gt++}r.attributes=vt,r.attributesNum=gt,r.index=ft}function C(){let st=r.newAttributes;for(let ct=0,et=st.length;ct<et;ct++)st[ct]=0}function y(st){v(st,0)}function v(st,ct){let et=r.newAttributes,ft=r.enabledAttributes,vt=r.attributeDivisors;et[st]=1,ft[st]===0&&(i.enableVertexAttribArray(st),ft[st]=1),vt[st]!==ct&&(i.vertexAttribDivisor(st,ct),vt[st]=ct)}function N(){let st=r.newAttributes,ct=r.enabledAttributes;for(let et=0,ft=ct.length;et<ft;et++)ct[et]!==st[et]&&(i.disableVertexAttribArray(et),ct[et]=0)}function O(st,ct,et,ft,vt,Nt,gt){gt===!0?i.vertexAttribIPointer(st,ct,et,vt,Nt):i.vertexAttribPointer(st,ct,et,ft,vt,Nt)}function I(st,ct,et,ft){C();let vt=ft.attributes,Nt=et.getAttributes(),gt=ct.defaultAttributeValues;for(let kt in Nt){let bt=Nt[kt];if(bt.location>=0){let xt=vt[kt];if(xt===void 0&&(kt==="instanceMatrix"&&st.instanceMatrix&&(xt=st.instanceMatrix),kt==="instanceColor"&&st.instanceColor&&(xt=st.instanceColor)),xt!==void 0){let ne=xt.normalized,ge=xt.itemSize,Ge=t.get(xt);if(Ge===void 0)continue;let Tt=Ge.buffer,Qt=Ge.type,ye=Ge.bytesPerElement,we=Qt===i.INT||Qt===i.UNSIGNED_INT||xt.gpuType===Hc;if(xt.isInterleavedBufferAttribute){let de=xt.data,Ve=de.isInterleavedBuffer===!0?de.stride:de.itemSize,qn=xt.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Pe=0;Pe<bt.locationSize;Pe++)v(bt.location+Pe,de.meshPerAttribute);st.isInstancedMesh!==!0&&ft._maxInstanceCount===void 0&&(ft._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Pe=0;Pe<bt.locationSize;Pe++)y(bt.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let Pe=0;Pe<bt.locationSize;Pe++)O(bt.location+Pe,ge/bt.locationSize,Qt,ne,Ve*ye,(qn+ge/bt.locationSize*Pe)*ye,we)}else{if(xt.isInstancedBufferAttribute){for(let de=0;de<bt.locationSize;de++)v(bt.location+de,xt.meshPerAttribute);st.isInstancedMesh!==!0&&ft._maxInstanceCount===void 0&&(ft._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let de=0;de<bt.locationSize;de++)y(bt.location+de);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let de=0;de<bt.locationSize;de++)O(bt.location+de,ge/bt.locationSize,Qt,ne,ge*ye,ge/bt.locationSize*de*ye,we)}}else if(gt!==void 0){let ne=gt[kt];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(bt.location,ne);break;case 3:i.vertexAttrib3fv(bt.location,ne);break;case 4:i.vertexAttrib4fv(bt.location,ne);break;default:i.vertexAttrib1fv(bt.location,ne)}}}}N()}function z(){tt();for(let st in n){let ct=n[st];for(let et in ct){let ft=ct[et];for(let vt in ft){let Nt=ft[vt];for(let gt in Nt)d(Nt[gt].object),delete Nt[gt];delete ft[vt]}}delete n[st]}}function A(st){if(n[st.id]===void 0)return;let ct=n[st.id];for(let et in ct){let ft=ct[et];for(let vt in ft){let Nt=ft[vt];for(let gt in Nt)d(Nt[gt].object),delete Nt[gt];delete ft[vt]}}delete n[st.id]}function M(st){for(let ct in n){let et=n[ct];for(let ft in et){let vt=et[ft];if(vt[st.id]===void 0)continue;let Nt=vt[st.id];for(let gt in Nt)d(Nt[gt].object),delete Nt[gt];delete vt[st.id]}}}function D(st){for(let ct in n){let et=n[ct],ft=st.isInstancedMesh===!0?st.id:0,vt=et[ft];if(vt!==void 0){for(let Nt in vt){let gt=vt[Nt];for(let kt in gt)d(gt[kt].object),delete gt[kt];delete vt[Nt]}delete et[ft],Object.keys(et).length===0&&delete n[ct]}}}function tt(){k(),a=!0,r!==s&&(r=s,h(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:tt,resetDefaultState:k,dispose:z,releaseStatesOfGeometry:A,releaseStatesOfObject:D,releaseStatesOfProgram:M,initAttributes:C,enableAttribute:y,disableUnusedAttributes:N}}function h_(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];e.update(x,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function u_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Es&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let D=M===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Ji&&M!==rs&&!D&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=c(h);d!==h&&(en("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&en("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&en("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),N=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:x,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:S,maxTextureSize:C,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:N,maxVaryings:O,maxFragmentUniforms:I,maxSamples:z,samples:A}}function f_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new es,o=new cn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){let g=m.length!==0||x||n!==0||s;return s=x,n=m.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,x){e=d(m,x,0)},this.setState=function(m,x,g){let S=m.clippingPlanes,C=m.clipIntersection,y=m.clipShadows,v=i.get(m);if(!s||S===null||S.length===0||r&&!y)r?d(null):h();else{let N=r?0:n,O=N*4,I=v.clippingState||null;c.value=I,I=d(S,x,O,g);for(let z=0;z!==O;++z)I[z]=e[z];v.clippingState=I,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=N}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(m,x,g,S){let C=m!==null?m.length:0,y=null;if(C!==0){if(y=c.value,S!==!0||y===null){let v=g+C*4,N=x.matrixWorldInverse;o.getNormalMatrix(N),(y===null||y.length<v)&&(y=new Float32Array(v));for(let O=0,I=g;O!==C;++O,I+=4)a.copy(m[O]).applyMatrix4(N,o),a.normal.toArray(y,I),y[I+3]=a.constant}c.value=y,c.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,y}}var _p=256,d_=3,p_=20,Bp=256,zp=16,m_=3,g_=new ot,x_=new mn,$a=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ph(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=g_}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,x=c.autoClearColor,g=c.autoClearDepth,S=c.autoClearStencil,C=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,C===null&&(t.background=c.getClearColor(x_));let y=new Ha(n,s,d);return y.position.copy(o),y.update(c,t),c.autoClear=m,c.autoClearColor=x,c.autoClearDepth=g,c.autoClearStencil=S,t.background=C,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_p,Ah(t))}_fromTexture(t,e){t.mapping===or||t.mapping===Er?this._setSize(t.image.length===0?_p:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ih(t,!1,!1),n=Math.log2(t)-d_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ih(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=__(),this._integrationMaterial=y_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-m_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Bp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function __(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bp}u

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
	`)}function y_(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zp}},`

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
	`)}function v_(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p_}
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
	`)}function M_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(x,g=!1){return x==null?null:g?a(x):r(x)}function r(x){if(x&&x.isTexture){let g=x.mapping;if(g===tl||g===el)if(t.has(x)){let S=t.get(x).texture;return o(S,x.mapping)}else{let S=x.image;if(S&&S.height>0){let C=new ul(S.height);return C.fromEquirectangularTexture(i,x),t.set(x,C),x.addEventListener("dispose",h),o(C.texture,x.mapping)}else return null}}return x}function a(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let g=x.mapping,S=g===tl||g===el,C=g===or||g===Er;if(S||C){let y=e.get(x),v=y!==void 0?y.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==v)return n===null&&(n=new $a(i)),y=S?n.fromEquirectangular(x,y):n.fromCubemap(x,y),y.texture.pmremVersion=x.pmremVersion,e.set(x,y),y.texture;if(y!==void 0)return y.texture;{let N=x.image;return S&&N&&N.height>0||C&&N&&c(N)?(n===null&&(n=new $a(i)),y=S?n.fromEquirectangular(x):n.fromCubemap(x),y.texture.pmremVersion=x.pmremVersion,e.set(x,y),x.addEventListener("dispose",d),y.texture):null}}}return x}function o(x,g){return g===tl?x.mapping=or:g===el&&(x.mapping=Er),x}function c(x){let g=0,S=6;for(let C=0;C<S;C++)x[C]!==void 0&&g++;return g===S}function h(x){let g=x.target;g.removeEventListener("dispose",h);let S=t.get(g);S!==void 0&&(t.delete(g),S.dispose())}function d(x){let g=x.target;g.removeEventListener("dispose",d);let S=e.get(g);S!==void 0&&(e.delete(g),S.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function S_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Os("WebGLRenderer: "+n+" extension not supported."),s}}}function b_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(S=>delete s[S]);function o(S){c(S.target)}function c(S){S.index!==null&&t.remove(S.index);for(let y in S.attributes)t.remove(S.attributes[y]);S.removeEventListener("dispose",o),delete s[S.id],a.unregister(S);let C=r.get(S);C&&(t.remove(C),r.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,e.memory.geometries--}function h(S,C){return s[C.id]!==void 0||(C.addEventListener("dispose",o),s[C.id]=new WeakRef(C),a.register(C,C.id,C),e.memory.geometries++),C}function d(S){let C=S.attributes;for(let y in C)t.update(C[y],i.ARRAY_BUFFER)}function m(S){let C=S.index,y=S.attributes.position,v=0;if(y===void 0)return;let N=C!==null?C.count:y.count-1,O=y.count>=65535?Co:Ro,I=new O(Math.ceil(N/3)*6,1),z=I.array;if(C!==null){let M=C.array;v=C.version;for(let D=0,tt=0;D<N;D+=3){let k=M[D+0],st=M[D+1],ct=M[D+2];z[tt++]=k,z[tt++]=st,z[tt++]=st,z[tt++]=ct,z[tt++]=ct,z[tt++]=k}}else{v=y.version;for(let M=0,D=0;M<N;M+=3){let tt=M+0,k=M+1,st=M+2;z[D++]=tt,z[D++]=k,z[D++]=k,z[D++]=st,z[D++]=st,z[D++]=tt}}I.version=v;let A=r.get(S);A&&t.remove(A),r.set(S,I)}function x(S){let C=r.get(S);if(C){let y=S.index;y!==null&&C.version<y.version&&m(S)}else m(S);return r.get(S)}function g(){for(let S in s){let C=s[S].deref();C!==void 0&&c(C)}}return{get:h,update:d,getWireframeAttribute:x,dispose:g}}function w_(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,x){i.drawElements(n,x,r,m*a),e.update(x,n,1)}function h(m,x,g){g!==0&&(i.drawElementsInstanced(n,x,r,m*a,g),e.update(x,n,g))}function d(m,x,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,m,0,g);let C=0;for(let y=0;y<g;y++)C+=x[y];e.update(C,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function T_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function A_(i,t,e){let n=new WeakMap,s=new $n;function r(a,o,c){let h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0,x=n.get(o);if(x===void 0||x.count!==m){let tt=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",tt)};x!==void 0&&x.texture.dispose();let g=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,C=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],N=o.morphAttributes.color||[],O=0;g===!0&&(O=1),S===!0&&(O=2),C===!0&&(O=3);let I=o.attributes.position.count*O,z=1;I>t.maxTextureSize&&(z=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let A=new Float32Array(I*z*4*m),M=new Ao(A,I,z,m);M.type=rs,M.needsUpdate=!0;let D=O*4;for(let k=0;k<m;k++){let st=y[k],ct=v[k],et=N[k],ft=I*z*4*k;for(let vt=0;vt<st.count;vt++){let Nt=vt*D;g===!0&&(s.fromBufferAttribute(st,vt),A[ft+Nt+0]=s.x,A[ft+Nt+1]=s.y,A[ft+Nt+2]=s.z,A[ft+Nt+3]=0),S===!0&&(s.fromBufferAttribute(ct,vt),A[ft+Nt+4]=s.x,A[ft+Nt+5]=s.y,A[ft+Nt+6]=s.z,A[ft+Nt+7]=0),C===!0&&(s.fromBufferAttribute(et,vt),A[ft+Nt+8]=s.x,A[ft+Nt+9]=s.y,A[ft+Nt+10]=s.z,A[ft+Nt+11]=et.itemSize===4?s.w:1)}}x={count:m,texture:M,size:new Zt(I,z)},n.set(o,x),o.addEventListener("dispose",tt)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let C=0;C<h.length;C++)g+=h[C];let S=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",S),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:r}}function E_(i,t,e,n,s){let r=new WeakMap;function a(h){let d=s.render.frame,m=h.geometry,x=t.get(h,m);if(r.get(x)!==d&&(t.update(x),r.set(x,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==d&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return x}function o(){r=new WeakMap}function c(h){let d=h.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var R_={[Fu]:"LINEAR_TONE_MAPPING",[Ou]:"REINHARD_TONE_MAPPING",[Bu]:"CINEON_TONE_MAPPING",[jo]:"ACES_FILMIC_TONE_MAPPING",[ku]:"AGX_TONE_MAPPING",[Gu]:"NEUTRAL_TONE_MAPPING",[zu]:"CUSTOM_TONE_MAPPING"};function C_(i,t,e,n,s,r){let a=new ns(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,d=new wi;d.setAttribute("position",new Sn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Sn([0,2,0,0,2,0],2));let m=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new Qn(d,m),g=new Ko(-1,1,1,-1,0,1),S=null,C=null,y=!1,v,N=null,O=[],I=!1,z=performance.now();this.setSize=function(A,M){a.setSize(A,M),o!==null&&o.setSize(A,M),c!==null&&c.setSize(A,M);for(let D=0;D<O.length;D++){let tt=O[D];tt.setSize&&tt.setSize(A,M)}},this.setEffects=function(A){O=A,I=O.length>0&&O[0].isRenderPass===!0;let M=a.width,D=a.height;O.length>0&&o===null&&(o=new ns(M,D,{type:As,depthBuffer:!1,stencilBuffer:!1}),c=new ns(M,D,{type:As,depthBuffer:!1,stencilBuffer:!1}));let tt=s===!0&&O.some(k=>k.needsDepthTexture===!0);tt!==(a.depthTexture!==null)&&(tt===!0&&h===null&&(h=new rr(M,D),r===!0&&(h.format=Ws,h.type=Kr)),a.dispose(),a.depthTexture=tt?h:null,a.resolveDepthBuffer=tt,a.storeMultisampledDepthBuffer=tt);for(let k=0;k<O.length;k++){let st=O[k];st.setSize&&st.setSize(M,D),tt&&st.needsDepthTexture===!0&&st.setDepthTexture&&st.setDepthTexture(h)}},this.begin=function(A,M){if(y||A.toneMapping===Hs&&O.length===0)return!1;if(N=M,M!==null){let D=M.width,tt=M.height;(a.width!==D||a.height!==tt)&&this.setSize(D,tt)}return I===!1&&A.setRenderTarget(a),v=A.toneMapping,A.toneMapping=Hs,!0},this.hasRenderPass=function(){return I},this.end=function(A){A.toneMapping=v,y=!0;let M=performance.now(),D=(M-z)/1e3;z=M;let tt=a,k=o;for(let st=0;st<O.length;st++){let ct=O[st];ct.enabled!==!1&&(ct.render(A,k,tt,D),ct.needsSwap!==!1&&(tt=k,k=k===o?c:o))}if(S!==A.outputColorSpace||C!==A.toneMapping){S=A.outputColorSpace,C=A.toneMapping,m.defines={},Un.getTransfer(S)===Xn&&(m.defines.SRGB_TRANSFER="");let st=R_[C];st&&(m.defines[st]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=tt.texture,A.setRenderTarget(N),A.render(x,g),N=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),d.dispose(),m.dispose()}}var kp=new qi,Gp=new rr(1,1),Vp=new Uo(1),Hp=new Ao,Wp=new xc,Xp=new No,yp=[],vp=[],Mp=new Float32Array(16),Sp=new Float32Array(9),bp=new Float32Array(4);function Ka(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yp[s];if(r===void 0&&(r=new Float32Array(s),yp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ai(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ei(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dh(i,t){let e=vp[t];e===void 0&&(e=new Int32Array(t),vp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ai(e,t))return;i.uniform2fv(this.addr,t),Ei(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ai(e,t))return;i.uniform3fv(this.addr,t),Ei(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ai(e,t))return;i.uniform4fv(this.addr,t),Ei(e,t)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ai(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ei(e,t)}else{if(Ai(e,n))return;bp.set(n),i.uniformMatrix2fv(this.addr,!1,bp),Ei(e,n)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ai(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ei(e,t)}else{if(Ai(e,n))return;Sp.set(n),i.uniformMatrix3fv(this.addr,!1,Sp),Ei(e,n)}}function F_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ai(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ei(e,t)}else{if(Ai(e,n))return;Mp.set(n),i.uniformMatrix4fv(this.addr,!1,Mp),Ei(e,n)}}function O_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ai(e,t))return;i.uniform2iv(this.addr,t),Ei(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ai(e,t))return;i.uniform3iv(this.addr,t),Ei(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ai(e,t))return;i.uniform4iv(this.addr,t),Ei(e,t)}}function G_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ai(e,t))return;i.uniform2uiv(this.addr,t),Ei(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ai(e,t))return;i.uniform3uiv(this.addr,t),Ei(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ai(e,t))return;i.uniform4uiv(this.addr,t),Ei(e,t)}}function Nh(i){return i.version===0&&(i.compareFunction=Qu,i.needsUpdate=!0),i}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nh(Gp):r=kp,e.setTexture2D(t||r,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wp,s)}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nh(Vp):r=Xp,e.setTextureCube(t||r,s)}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hp,s)}function $_(i){switch(i){case 5126:return P_;case 35664:return I_;case 35665:return L_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return B_;case 35668:case 35672:return z_;case 35669:case 35673:return k_;case 5125:return G_;case 36294:return V_;case 36295:return H_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return Z_}}function J_(i,t){i.uniform1fv(this.addr,t)}function K_(i,t){let e=Ka(t,this.size,2);i.uniform2fv(this.addr,e)}function Q_(i,t){let e=Ka(t,this.size,3);i.uniform3fv(this.addr,e)}function j_(i,t){let e=Ka(t,this.size,4);i.uniform4fv(this.addr,e)}function t1(i,t){let e=Ka(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function e1(i,t){let e=Ka(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function n1(i,t){let e=Ka(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function i1(i,t){i.uniform1iv(this.addr,t)}function s1(i,t){i.uniform2iv(this.addr,t)}function r1(i,t){i.uniform3iv(this.addr,t)}function a1(i,t){i.uniform4iv(this.addr,t)}function o1(i,t){i.uniform1uiv(this.addr,t)}function l1(i,t){i.uniform2uiv(this.addr,t)}function c1(i,t){i.uniform3uiv(this.addr,t)}function h1(i,t){i.uniform4uiv(this.addr,t)}function u1(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);Ai(n,r)||(i.uniform1iv(this.addr,r),Ei(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nh(Gp):a=kp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function f1(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);Ai(n,r)||(i.uniform1iv(this.addr,r),Ei(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wp,r[a])}function d1(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);Ai(n,r)||(i.uniform1iv(this.addr,r),Ei(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nh(Vp):a=Xp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function p1(i,t,e){let n=this.cache,s=t.length,r=Dh(e,s);Ai(n,r)||(i.uniform1iv(this.addr,r),Ei(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hp,r[a])}function m1(i){switch(i){case 5126:return J_;case 35664:return K_;case 35665:return Q_;case 35666:return j_;case 35674:return t1;case 35675:return e1;case 35676:return n1;case 5124:case 35670:return i1;case 35667:case 35671:return s1;case 35668:case 35672:return r1;case 35669:case 35673:return a1;case 5125:return o1;case 36294:return l1;case 36295:return c1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return p1}}var uf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$_(e.type)}},ff=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m1(e.type)}},df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},lf=/(\w+)(\])?(\[|\.)?/g;function wp(i,t){i.seq.push(t),i.map[t.id]=t}function g1(i,t,e){let n=i.name,s=n.length;for(lf.lastIndex=0;;){let r=lf.exec(n),a=lf.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){wp(e,h===void 0?new uf(o,i,t):new ff(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new df(o),wp(e,m)),e=m}}}var Za=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);g1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var x1=37297,_1=0;function y1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ap=new cn;function v1(i){Un._getMatrix(Ap,Un.workingColorSpace,i);let t=`mat3( ${Ap.elements.map(e=>e.toFixed(4))} )`;switch(Un.getTransfer(i)){case bo:return[t,"LinearTransferOETF"];case Xn:return[t,"sRGBTransferOETF"];default:return en("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ep(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+y1(i.getShaderSource(t),o)}else return r}function M1(i,t){let e=v1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S1={[Fu]:"Linear",[Ou]:"Reinhard",[Bu]:"Cineon",[jo]:"ACESFilmic",[ku]:"AgX",[Gu]:"Neutral",[zu]:"Custom"};function b1(i,t){let e=S1[t];return e===void 0?(en("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ch=new ot;function w1(){Un.getLuminanceCoefficients(Ch);let i=Ch.x.toFixed(4),t=Ch.y.toFixed(4),e=Ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hl).join(`
`)}function A1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function hl(i){return i!==""}function Rp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(i){return i.replace(R1,C1)}function C1(i,t){let e=bn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pf(e)}var P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pp(i){return i.replace(P1,I1)}function I1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ip(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var L1={[Yr]:"SHADOWMAP_TYPE_PCF",[Xa]:"SHADOWMAP_TYPE_VSM"};function D1(i){return L1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N1={[Er]:"ENVMAP_MODE_REFRACTION"};function U1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F1={[Gc]:"ENVMAP_BLENDING_MULTIPLY",[Hd]:"ENVMAP_BLENDING_MIX",[Wd]:"ENVMAP_BLENDING_ADD"};function O1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F1[i.combine]||"ENVMAP_BLENDING_NONE"}function B1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=D1(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=U1(e),m=O1(e),x=T1(e),g=A1(r),S=s.createProgram(),C,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(C=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hl).join(`
`),C.length>0&&(C+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hl).join(`
`),y.length>0&&(y+=`
`)):(C=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hl).join(`
`),y=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hs?"#define TONE_MAPPING":"",e.toneMapping!==Hs?bn.tonemapping_pars_fragment:"",e.toneMapping!==Hs?b1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",bn.colorspace_pars_fragment,M1("linearToOutputTexel",e.outputColorSpace),w1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hl).join(`
`)),a=pf(a),a=Rp(a,e),a=Cp(a,e),o=pf(o),o=Rp(o,e),o=Cp(o,e),a=Pp(a),o=Pp(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,C=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,y=["#define varying in",e.glslVersion===ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let N=v+C+a,O=v+y+o,I=Tp(s,s.VERTEX_SHADER,N),z=Tp(s,s.FRAGMENT_SHADER,O);s.attachShader(S,I),s.attachShader(S,z),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function A(k){if(i.debug.checkShaderErrors){let st=s.getProgramInfoLog(S)||"",ct=s.getShaderInfoLog(I)||"",et=s.getShaderInfoLog(z)||"",ft=st.trim(),vt=ct.trim(),Nt=et.trim(),gt=!0,kt=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(gt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,I,z);else{let bt=Ep(s,I,"vertex"),xt=Ep(s,z,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+ft+`
`+bt+`
`+xt)}else ft!==""?en("WebGLProgram: Program Info Log:",ft):(vt===""||Nt==="")&&(kt=!1);kt&&(k.diagnostics={runnable:gt,programLog:ft,vertexShader:{log:vt,prefix:C},fragmentShader:{log:Nt,prefix:y}})}s.deleteShader(I),s.deleteShader(z),M=new Za(s,S),D=E1(s,S)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let D;this.getAttributes=function(){return D===void 0&&A(this),D};let tt=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return tt===!1&&(tt=s.getProgramParameter(S,x1)),tt},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_1++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=I,this.fragmentShader=z,this}var z1=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gf(t),e.set(t,n)),n}},gf=class{constructor(t){this.id=z1++,this.code=t,this.usedTimes=0}};function k1(i){return i===Rr||i===al||i===ol}function G1(i,t,e,n,s,r){let a=new Ua,o=new mf,c=new Set,h=[],d=new Map,m=n.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function S(M,D,tt,k,st,ct){let et=k.fog,ft=st.geometry,vt=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,Nt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,gt=t.get(M.envMap||vt,Nt),kt=x[M.type],bt=n.precision;M.precision!==null&&(bt=n.getMaxPrecision(M.precision),bt!==M.precision&&en("WebGLProgram.getParameters:",M.precision,"not supported, using",bt,"instead."));let xt=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,ne=xt!==void 0?xt.length:0,ge=0;ft.morphAttributes.position!==void 0&&(ge=1),ft.morphAttributes.normal!==void 0&&(ge=2),ft.morphAttributes.color!==void 0&&(ge=3);let Ge,Tt,Qt,ye;if(kt){let xe=qs[kt];Ge=xe.vertexShader,Tt=xe.fragmentShader}else{Ge=M.vertexShader,Tt=M.fragmentShader;let xe=o.getVertexShaderStage(M),dn=o.getFragmentShaderStage(M);o.update(M,xe,dn),Qt=xe.id,ye=dn.id}let we=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ve=st.isInstancedMesh===!0,qn=st.isBatchedMesh===!0,Pe=!!M.map,fn=!!M.matcap,yn=!!gt,Bt=yn&&gt.isPMREMTexture===!0,ee=!!M.aoMap,Kt=!!M.lightMap,Te=!!M.bumpMap&&M.wireframe===!1,le=!!M.normalMap,qe=!!M.displacementMap,ze=!!M.emissiveMap,vn=!!M.metalnessMap,wn=!!M.roughnessMap,Ln=M.anisotropy>0,Q=M.clearcoat>0,li=M.diffuseRoughness>0,xn=M.dispersion>0,Xe=M.retroreflectivity>0,oe=M.iridescence>0,ri=M.sheen>0,Ye=M.transmission>0,je=Ln&&!!M.anisotropyMap,F=Q&&!!M.clearcoatMap,E=Q&&!!M.clearcoatNormalMap,dt=Q&&!!M.clearcoatRoughnessMap,Wt=li&&!!M.diffuseRoughnessMap,Ot=oe&&!!M.iridescenceMap,ie=oe&&!!M.iridescenceThicknessMap,jt=ri&&!!M.sheenColorMap,Ct=ri&&!!M.sheenRoughnessMap,Ft=!!M.specularMap,ce=!!M.specularColorMap,pe=!!M.specularIntensityMap,q=Ye&&!!M.transmissionMap,At=Ye&&!!M.thicknessMap,Lt=!!M.gradientMap,qt=!!M.alphaMap,se=M.alphaTest>0,$t=!!M.alphaHash,Ee=!!M.extensions,Xt=Hs;M.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Xt=i.toneMapping);let nn=Bt?gt.isCompressedCubeTexture?gt.image[0].mipmaps:gt.mipmaps:null,Ae={shaderID:kt,shaderType:M.type,shaderName:M.name,vertexShader:Ge,fragmentShader:Tt,defines:M.defines,customVertexShaderID:Qt,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:bt,batching:qn,batchingColor:qn&&st._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&st.instanceColor!==null,instancingMorph:Ve&&st.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Un.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Pe,matcap:fn,envMap:yn,envMapMode:yn&&gt.mapping,envMapPMREM:Bt,envMapMaxLod:Bt?nn.length-1:null,envMapSize:Bt?nn[0].width:null,aoMap:ee,lightMap:Kt,bumpMap:Te,normalMap:le,displacementMap:qe,emissiveMap:ze,normalMapObjectSpace:le&&M.normalMapType===Yd,normalMapTangentSpace:le&&M.normalMapType===ll,packedNormalMap:le&&M.normalMapType===ll&&k1(M.normalMap.format),metalnessMap:vn,roughnessMap:wn,anisotropy:Ln,anisotropyMap:je,clearcoat:Q,clearcoatMap:F,clearcoatNormalMap:E,clearcoatRoughnessMap:dt,diffuseRoughness:li,diffuseRoughnessMap:Wt,dispersion:xn,retroreflection:Xe,iridescence:oe,iridescenceMap:Ot,iridescenceThicknessMap:ie,sheen:ri,sheenColorMap:jt,sheenRoughnessMap:Ct,specularMap:Ft,specularColorMap:ce,specularIntensityMap:pe,transmission:Ye,transmissionMap:q,thicknessMap:At,gradientMap:Lt,opaque:M.transparent===!1&&M.blending===qa&&M.alphaToCoverage===!1,alphaMap:qt,alphaTest:se,alphaHash:$t,combine:M.combine,mapUv:Pe&&g(M.map.channel),aoMapUv:ee&&g(M.aoMap.channel),lightMapUv:Kt&&g(M.lightMap.channel),bumpMapUv:Te&&g(M.bumpMap.channel),normalMapUv:le&&g(M.normalMap.channel),displacementMapUv:qe&&g(M.displacementMap.channel),emissiveMapUv:ze&&g(M.emissiveMap.channel),metalnessMapUv:vn&&g(M.metalnessMap.channel),roughnessMapUv:wn&&g(M.roughnessMap.channel),anisotropyMapUv:je&&g(M.anisotropyMap.channel),clearcoatMapUv:F&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:E&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&g(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Wt&&g(M.diffuseRoughnessMap.channel),iridescenceMapUv:Ot&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&g(M.sheenRoughnessMap.channel),specularMapUv:Ft&&g(M.specularMap.channel),specularColorMapUv:ce&&g(M.specularColorMap.channel),specularIntensityMapUv:pe&&g(M.specularIntensityMap.channel),transmissionMapUv:q&&g(M.transmissionMap.channel),thicknessMapUv:At&&g(M.thicknessMap.channel),alphaMapUv:qt&&g(M.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(le||Ln),vertexNormals:!!ft.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!ft.attributes.uv&&(Pe||qt),fog:!!et,useFog:M.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||ft.attributes.normal===void 0&&le===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:de,skinning:st.isSkinnedMesh===!0,hasPositionAttribute:ft.attributes.position!==void 0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ge,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbeGrids:ct.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&tt.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Pe&&M.map.isVideoTexture===!0&&Un.getTransfer(M.map.colorSpace)===Xn,decodeVideoTextureEmissive:ze&&M.emissiveMap.isVideoTexture===!0&&Un.getTransfer(M.emissiveMap.colorSpace)===Xn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ti,flipSided:M.side===Fi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ee&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&M.extensions.multiDraw===!0||qn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function C(M){let D=[];if(M.shaderID?D.push(M.shaderID):(D.push(M.customVertexShaderID),D.push(M.customFragmentShaderID)),M.defines!==void 0)for(let tt in M.defines)D.push(tt),D.push(M.defines[tt]);return M.isRawShaderMaterial===!1&&(y(D,M),v(D,M)),D.push(M.customProgramCacheKey),D.join()}function y(M,D){M.push(D.precision),M.push(D.outputColorSpace),M.push(D.envMapMode),M.push(D.envMapPMREM),M.push(D.envMapMaxLod),M.push(D.envMapSize),M.push(D.mapUv),M.push(D.alphaMapUv),M.push(D.lightMapUv),M.push(D.aoMapUv),M.push(D.bumpMapUv),M.push(D.normalMapUv),M.push(D.displacementMapUv),M.push(D.emissiveMapUv),M.push(D.metalnessMapUv),M.push(D.roughnessMapUv),M.push(D.anisotropyMapUv),M.push(D.clearcoatMapUv),M.push(D.clearcoatNormalMapUv),M.push(D.clearcoatRoughnessMapUv),M.push(D.diffuseRoughnessMapUv),M.push(D.iridescenceMapUv),M.push(D.iridescenceThicknessMapUv),M.push(D.sheenColorMapUv),M.push(D.sheenRoughnessMapUv),M.push(D.specularMapUv),M.push(D.specularColorMapUv),M.push(D.specularIntensityMapUv),M.push(D.transmissionMapUv),M.push(D.thicknessMapUv),M.push(D.combine),M.push(D.fogExp2),M.push(D.sizeAttenuation),M.push(D.morphTargetsCount),M.push(D.numSunLights),M.push(D.numDirLights),M.push(D.numPointLights),M.push(D.numSpotLights),M.push(D.numSpotLightMaps),M.push(D.numHemiLights),M.push(D.numRectAreaLights),M.push(D.numSunLightShadows),M.push(D.numDirLightShadows),M.push(D.numPointLightShadows),M.push(D.numSpotLightShadows),M.push(D.numSpotLightShadowsWithMaps),M.push(D.numLightProbeGrids),M.push(D.shadowMapType),M.push(D.toneMapping),M.push(D.numClippingPlanes),M.push(D.numClipIntersection),M.push(D.depthPacking)}function v(M,D){a.disableAll(),D.instancing&&a.enable(0),D.instancingColor&&a.enable(1),D.instancingMorph&&a.enable(2),D.matcap&&a.enable(3),D.envMap&&a.enable(4),D.normalMapObjectSpace&&a.enable(5),D.normalMapTangentSpace&&a.enable(6),D.clearcoat&&a.enable(7),D.iridescence&&a.enable(8),D.alphaTest&&a.enable(9),D.vertexColors&&a.enable(10),D.vertexAlphas&&a.enable(11),D.vertexUv1s&&a.enable(12),D.vertexUv2s&&a.enable(13),D.vertexUv3s&&a.enable(14),D.vertexTangents&&a.enable(15),D.anisotropy&&a.enable(16),D.alphaHash&&a.enable(17),D.batching&&a.enable(18),D.dispersion&&a.enable(19),D.retroreflection&&a.enable(24),D.diffuseRoughness&&a.enable(25),D.batchingColor&&a.enable(20),D.gradientMap&&a.enable(21),D.packedNormalMap&&a.enable(22),D.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),D.fog&&a.enable(0),D.useFog&&a.enable(1),D.flatShading&&a.enable(2),D.logarithmicDepthBuffer&&a.enable(3),D.reversedDepthBuffer&&a.enable(4),D.skinning&&a.enable(5),D.morphTargets&&a.enable(6),D.morphNormals&&a.enable(7),D.morphColors&&a.enable(8),D.premultipliedAlpha&&a.enable(9),D.shadowMapEnabled&&a.enable(10),D.doubleSided&&a.enable(11),D.flipSided&&a.enable(12),D.useDepthPacking&&a.enable(13),D.dithering&&a.enable(14),D.transmission&&a.enable(15),D.sheen&&a.enable(16),D.opaque&&a.enable(17),D.pointsUvs&&a.enable(18),D.decodeVideoTexture&&a.enable(19),D.decodeVideoTextureEmissive&&a.enable(20),D.alphaToCoverage&&a.enable(21),D.numLightProbeGrids>0&&a.enable(22),D.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function N(M){let D=x[M.type],tt;if(D){let k=qs[D];tt=fp.clone(k.uniforms)}else tt=M.uniforms;return tt}function O(M,D){let tt=d.get(D);return tt!==void 0?++tt.usedTimes:(tt=new B1(i,D,M,s),h.push(tt),d.set(D,tt)),tt}function I(M){if(--M.usedTimes===0){let D=h.indexOf(M);h[D]=h[h.length-1],h.pop(),d.delete(M.cacheKey),M.destroy()}}function z(M){o.remove(M)}function A(){o.dispose()}return{getParameters:S,getProgramCacheKey:C,getUniforms:N,acquireProgram:O,releaseProgram:I,releaseShaderCache:z,programs:h,dispose:A}}function V1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function H1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(x){let g=0;return x.isInstancedMesh&&(g+=2),x.isSkinnedMesh&&(g+=1),g}function o(x,g,S,C,y,v){let N=i[t];return N===void 0?(N={id:x.id,object:x,geometry:g,material:S,materialVariant:a(x),groupOrder:C,renderOrder:x.renderOrder,z:y,group:v},i[t]=N):(N.id=x.id,N.object=x,N.geometry=g,N.material=S,N.materialVariant=a(x),N.groupOrder=C,N.renderOrder=x.renderOrder,N.z=y,N.group=v),t++,N}function c(x,g,S,C,y,v,N){N.reversedDepth===!0&&(y=-y);let O=o(x,g,S,C,y,v);S.transmission>0?n.push(O):S.transparent===!0?s.push(O):e.push(O)}function h(x,g,S,C,y,v){let N=o(x,g,S,C,y,v);S.transmission>0?n.unshift(N):S.transparent===!0?s.unshift(N):e.unshift(N)}function d(x,g){e.length>1&&e.sort(x||H1),n.length>1&&n.sort(g||Lp),s.length>1&&s.sort(g||Lp)}function m(){for(let x=t,g=i.length;x<g;x++){let S=i[x];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:m,sort:d}}function W1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Dp,i.set(n,[a])):s>=r.length?(a=new Dp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function X1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new ot,color:new mn};break;case"SpotLight":e={position:new ot,direction:new ot,color:new mn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new mn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new mn,groundColor:new mn};break;case"RectAreaLight":e={color:new mn,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return i[t.id]=e,e}}}function q1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y1=0;function Z1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $1(i){let t=new X1,e=q1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ot,r=new on,a=new on;function o(h){let d=0,m=0,x=0,g=0,S=0,C=0,y=0,v=0,N=0,O=0,I=0,z=0,A=0,M=0,D=0,tt=0;h.sort(Z1);for(let st=0,ct=h.length;st<ct;st++){let et=h[st],ft=et.color,vt=et.intensity,Nt=et.distance,gt=null;if(et.shadow&&et.shadow.map&&(et.shadow.map.texture.format===Rr?gt=et.shadow.map.texture:gt=et.shadow.map.depthTexture||et.shadow.map.texture),et.isAmbientLight)d+=ft.r*vt,m+=ft.g*vt,x+=ft.b*vt;else if(et.isSunLight){let kt=t.get(et);if(kt.color.copy(et.color).multiplyScalar(et.intensity),et.castShadow){let bt=et.shadow,xt=e.get(et);xt.shadowIntensity=bt.intensity,xt.shadowBias=bt.bias,xt.shadowNormalBias=bt.normalBias,xt.shadowRadius=bt.radius,xt.shadowMapSize.copy(bt.mapSize).multiply(bt.getFrameExtents()),n.sunShadow[S]=xt,n.sunShadowMap[S]=gt;let ne=bt.getViewportCount();for(let ge=0;ge<ne;ge++)n.sunShadowMatrix[C+ge]=bt.getMatrix(ge),n.sunShadowCascade[C+ge]=bt._cascadeData[ge];C+=ne,S++}n.sun[g]=kt,g++}else if(et.isDirectionalLight){let kt=t.get(et);if(kt.color.copy(et.color).multiplyScalar(et.intensity),et.castShadow){let bt=et.shadow,xt=e.get(et);xt.shadowIntensity=bt.intensity,xt.shadowBias=bt.bias,xt.shadowNormalBias=bt.normalBias,xt.shadowRadius=bt.radius,xt.shadowMapSize=bt.mapSize,n.directionalShadow[y]=xt,n.directionalShadowMap[y]=gt,n.directionalShadowMatrix[y]=et.shadow.matrix,z++}n.directional[y]=kt,y++}else if(et.isSpotLight){let kt=t.get(et);kt.position.setFromMatrixPosition(et.matrixWorld),kt.color.copy(ft).multiplyScalar(vt),kt.distance=Nt,kt.coneCos=Math.cos(et.angle),kt.penumbraCos=Math.cos(et.angle*(1-et.penumbra)),kt.decay=et.decay,n.spot[N]=kt;let bt=et.shadow;if(et.map&&(n.spotLightMap[D]=et.map,D++,bt.updateMatrices(et),et.castShadow&&tt++),n.spotLightMatrix[N]=bt.matrix,et.castShadow){let xt=e.get(et);xt.shadowIntensity=bt.intensity,xt.shadowBias=bt.bias,xt.shadowNormalBias=bt.normalBias,xt.shadowRadius=bt.radius,xt.shadowMapSize=bt.mapSize,n.spotShadow[N]=xt,n.spotShadowMap[N]=gt,M++}N++}else if(et.isRectAreaLight){let kt=t.get(et);kt.color.copy(ft).multiplyScalar(vt),kt.halfWidth.set(et.width*.5,0,0),kt.halfHeight.set(0,et.height*.5,0),n.rectArea[O]=kt,O++}else if(et.isPointLight){let kt=t.get(et);if(kt.color.copy(et.color).multiplyScalar(et.intensity),kt.distance=et.distance,kt.decay=et.decay,et.castShadow){let bt=et.shadow,xt=e.get(et);xt.shadowIntensity=bt.intensity,xt.shadowBias=bt.bias,xt.shadowNormalBias=bt.normalBias,xt.shadowRadius=bt.radius,xt.shadowMapSize=bt.mapSize,xt.shadowCameraNear=bt.camera.near,xt.shadowCameraFar=bt.camera.far,n.pointShadow[v]=xt,n.pointShadowMap[v]=gt,n.pointShadowMatrix[v]=et.shadow.matrix,A++}n.point[v]=kt,v++}else if(et.isHemisphereLight){let kt=t.get(et);kt.skyColor.copy(et.color).multiplyScalar(vt),kt.groundColor.copy(et.groundColor).multiplyScalar(vt),n.hemi[I]=kt,I++}}O>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=x;let k=n.hash;(k.sunLength!==g||k.directionalLength!==y||k.pointLength!==v||k.spotLength!==N||k.rectAreaLength!==O||k.hemiLength!==I||k.numSunShadows!==S||k.numDirectionalShadows!==z||k.numPointShadows!==A||k.numSpotShadows!==M||k.numSpotMaps!==D)&&(n.sun.length=g,n.directional.length=y,n.spot.length=N,n.rectArea.length=O,n.point.length=v,n.hemi.length=I,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.directionalShadowMatrix.length=z,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+D-tt,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=tt,k.sunLength=g,k.directionalLength=y,k.pointLength=v,k.spotLength=N,k.rectAreaLength=O,k.hemiLength=I,k.numSunShadows=S,k.numDirectionalShadows=z,k.numPointShadows=A,k.numSpotShadows=M,k.numSpotMaps=D,n.version=Y1++)}function c(h,d){let m=0,x=0,g=0,S=0,C=0,y=0,v=d.matrixWorldInverse;for(let N=0,O=h.length;N<O;N++){let I=h[N];if(I.isSunLight){let z=n.sun[m];z.direction.setFromMatrixPosition(I.matrixWorld),z.direction.transformDirection(v),m++}else if(I.isDirectionalLight){let z=n.directional[x];z.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(v),x++}else if(I.isSpotLight){let z=n.spot[S];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(v),z.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(v),S++}else if(I.isRectAreaLight){let z=n.rectArea[C];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(v),a.identity(),r.copy(I.matrixWorld),r.premultiply(v),a.extractRotation(r),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),z.halfWidth.applyMatrix4(a),z.halfHeight.applyMatrix4(a),C++}else if(I.isPointLight){let z=n.point[g];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(v),g++}else if(I.isHemisphereLight){let z=n.hemi[y];z.direction.setFromMatrixPosition(I.matrixWorld),z.direction.transformDirection(v),y++}}}return{setup:o,setupView:c,state:n}}function Np(i){let t=new $1(i),e=[],n=[],s=[];function r(m){d.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function c(){t.setup(e),s.sort((m,x)=>m.priority-x.priority||m.id-x.id)}function h(m){t.setupView(e,m)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function J1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Np(i),t.set(s,[o])):r>=a.length?(o=new Np(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var K1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q1=`uniform sampler2D shadow_pass;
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
}`,j1=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],ty=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],Up=new on,cl=new ot,cf=new ot;function ey(i,t,e){let n=new vr,s=new Zt,r=new Zt,a=new $n,o=new Ec,c=new Rc,h={},d=e.maxTextureSize,m={[Ar]:Fi,[Fi]:Ar,[Ti]:Ti},x=new ps({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:K1,fragmentShader:Q1}),g=x.clone();g.defines.HORIZONTAL_PASS=1;let S=new wi;S.setAttribute("position",new us(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new Qn(S,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let v=this.type;this.render=function(A,M,D){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||A.length===0)return;this.type===wd&&(en("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yr);let tt=i.getRenderTarget(),k=i.getActiveCubeFace(),st=i.getActiveMipmapLevel(),ct=i.state;ct.setBlending(Zr),ct.buffers.depth.getReversed()===!0?ct.buffers.color.setClear(0,0,0,0):ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);let et=v!==this.type;et&&M.traverse(function(ft){ft.material&&(Array.isArray(ft.material)?ft.material.forEach(vt=>vt.needsUpdate=!0):ft.material.needsUpdate=!0)});for(let ft=0,vt=A.length;ft<vt;ft++){let Nt=A[ft],gt=Nt.shadow;if(gt===void 0){en("WebGLShadowMap:",Nt,"has no shadow.");continue}if(gt.autoUpdate===!1&&gt.needsUpdate===!1)continue;s.copy(gt.mapSize);let kt=gt.getFrameExtents();s.multiply(kt),r.copy(gt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/kt.x),s.x=r.x*kt.x,gt.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/kt.y),s.y=r.y*kt.y,gt.mapSize.y=r.y));let bt=i.state.buffers.depth.getReversed();if(gt.camera._reversedDepth=bt,gt.map===null||et===!0){if(gt.map!==null&&(gt.map.depthTexture!==null&&(gt.map.depthTexture.dispose(),gt.map.depthTexture=null),gt.map.dispose()),this.type===Xa){if(Nt.isPointLight){en("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}gt.map=new ns(s.x,s.y,{format:Rr,type:As,minFilter:Ui,magFilter:Ui,generateMipmaps:!1}),gt.map.texture.name=Nt.name+".shadowMap",gt.map.depthTexture=new rr(s.x,s.y,rs),gt.map.depthTexture.name=Nt.name+".shadowMapDepth",gt.map.depthTexture.format=Bs,gt.map.depthTexture.compareFunction=null,gt.map.depthTexture.minFilter=fi,gt.map.depthTexture.magFilter=fi}else Nt.isPointLight?(gt.map=new ul(s.x),gt.map.depthTexture=new Uo(s.x,Ts)):(gt.map=new ns(s.x,s.y),gt.map.depthTexture=new rr(s.x,s.y,Ts)),gt.map.depthTexture.name=Nt.name+".shadowMap",gt.map.depthTexture.format=Bs,this.type===Yr?(gt.map.depthTexture.compareFunction=bt?Ku:Ju,gt.map.depthTexture.minFilter=Ui,gt.map.depthTexture.magFilter=Ui):(gt.map.depthTexture.compareFunction=null,gt.map.depthTexture.minFilter=fi,gt.map.depthTexture.magFilter=fi);gt.camera.updateProjectionMatrix()}gt.map.isWebGLCubeRenderTarget!==!0&&(gt.map.width!==s.x||gt.map.height!==s.y)&&gt.map.setSize(s.x,s.y);let xt=gt.map.isWebGLCubeRenderTarget?6:gt.getViewportCount();Nt.isPointLight!==!0&&gt.updateMatrices(Nt,D);let ne=(gt.camera.layers.mask&4294967294)!==0?gt.camera.layers:D.layers;for(let ge=0;ge<xt;ge++){let Ge=gt.getCamera(ge);if(Nt.isPointLight){let Tt=gt.camera,Qt=gt.matrix,ye=Nt.distance||Tt.far;ye!==Tt.far&&(Tt.far=ye,Tt.updateProjectionMatrix()),cl.setFromMatrixPosition(Nt.matrixWorld),Tt.position.copy(cl),cf.copy(Tt.position),cf.add(j1[ge]),Tt.up.copy(ty[ge]),Tt.lookAt(cf),Tt.updateMatrixWorld(),Qt.makeTranslation(-cl.x,-cl.y,-cl.z),Up.multiplyMatrices(Tt.projectionMatrix,Tt.matrixWorldInverse),gt._frustum.setFromProjectionMatrix(Up,Tt.coordinateSystem,Tt.reversedDepth)}if(gt.map.isWebGLCubeRenderTarget)i.setRenderTarget(gt.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(gt.map),i.clear());let Tt=gt.getViewport(ge);a.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),ct.viewport(a)}n=gt.getFrustum(ge),I(M,D,Ge,Nt,ne,this.type)}gt.isPointLightShadow!==!0&&this.type===Xa&&N(gt,D),gt.needsUpdate=!1}v=this.type,y.needsUpdate=!1,i.setRenderTarget(tt,k,st)};function N(A,M){let D=t.update(C);x.defines.VSM_SAMPLES!==A.blurSamples&&(x.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,x.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new ns(s.x,s.y,{format:Rr,type:As}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),x.uniforms.shadow_pass.value=A.map.depthTexture,x.uniforms.resolution.value.set(A.map.width,A.map.height),x.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(M,null,D,x,C,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(M,null,D,g,C,null)}function O(A,M,D,tt){let k=null,st=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(st!==void 0)k=st;else if(k=D.isPointLight===!0?c:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let ct=k.uuid,et=M.uuid,ft=h[ct];ft===void 0&&(ft={},h[ct]=ft);let vt=ft[et];vt===void 0&&(vt=k.clone(),ft[et]=vt,M.addEventListener("dispose",z)),k=vt}if(k.visible=M.visible,k.wireframe=M.wireframe,tt===Xa?k.side=M.shadowSide!==null?M.shadowSide:M.side:k.side=M.shadowSide!==null?M.shadowSide:m[M.side],k.alphaMap=M.alphaMap,k.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,k.map=M.map,k.clipShadows=M.clipShadows,k.clippingPlanes=M.clippingPlanes,k.clipIntersection=M.clipIntersection,k.displacementMap=M.displacementMap,k.displacementScale=M.displacementScale,k.displacementBias=M.displacementBias,k.wireframeLinewidth=M.wireframeLinewidth,k.linewidth=M.linewidth,D.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let ct=i.properties.get(k);ct.light=D}return k}function I(A,M,D,tt,k,st){if(A.visible===!1)return;if(A.layers.test(k)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&st===Xa)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let ft=t.update(A),vt=A.material;if(Array.isArray(vt)){let Nt=ft.groups;for(let gt=0,kt=Nt.length;gt<kt;gt++){let bt=Nt[gt],xt=vt[bt.materialIndex];if(xt&&xt.visible){let ne=O(A,xt,tt,st);A.onBeforeShadow(i,A,M,D,ft,ne,bt),i.renderBufferDirect(D,null,ft,ne,A,bt),A.onAfterShadow(i,A,M,D,ft,ne,bt)}}}else if(vt.visible){let Nt=O(A,vt,tt,st);A.onBeforeShadow(i,A,M,D,ft,Nt,null),i.renderBufferDirect(D,null,ft,Nt,A,null),A.onAfterShadow(i,A,M,D,ft,Nt,null)}}let et=A.children;for(let ft=0,vt=et.length;ft<vt;ft++)I(et[ft],M,D,tt,k,st)}function z(A){A.target.removeEventListener("dispose",z);for(let D in h){let tt=h[D],k=A.target.uuid;k in tt&&(tt[k].dispose(),delete tt[k])}}}function ny(i,t){function e(){let q=!1,At=new $n,Lt=null,qt=new $n(0,0,0,0);return{setMask:function(se){Lt!==se&&!q&&(i.colorMask(se,se,se,se),Lt=se)},setLocked:function(se){q=se},setClear:function(se,$t,Ee,Xt,nn){nn===!0&&(se*=Xt,$t*=Xt,Ee*=Xt),At.set(se,$t,Ee,Xt),qt.equals(At)===!1&&(i.clearColor(se,$t,Ee,Xt),qt.copy(At))},reset:function(){q=!1,Lt=null,qt.set(-1,0,0,0)}}}function n(){let q=!1,At=!1,Lt=null,qt=null,se=null;return{setReversed:function($t){if(At!==$t){let Ee=t.get("EXT_clip_control");$t?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),At=$t;let Xt=se;se=null,this.setClear(Xt)}},getReversed:function(){return At},setTest:function($t){$t?de(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function($t){Lt!==$t&&!q&&(i.depthMask($t),Lt=$t)},setFunc:function($t){if(At&&($t=ip[$t]),qt!==$t){switch($t){case rc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case Ia:i.depthFunc(i.LEQUAL);break;case lc:i.depthFunc(i.EQUAL);break;case cc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qt=$t}},setLocked:function($t){q=$t},setClear:function($t){se!==$t&&(se=$t,At&&($t=1-$t),i.clearDepth($t))},reset:function(){q=!1,Lt=null,qt=null,se=null,At=!1}}}function s(){let q=!1,At=null,Lt=null,qt=null,se=null,$t=null,Ee=null,Xt=null,nn=null;return{setTest:function(Ae){q||(Ae?de(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(Ae){At!==Ae&&!q&&(i.stencilMask(Ae),At=Ae)},setFunc:function(Ae,xe,dn){(Lt!==Ae||qt!==xe||se!==dn)&&(i.stencilFunc(Ae,xe,dn),Lt=Ae,qt=xe,se=dn)},setOp:function(Ae,xe,dn){($t!==Ae||Ee!==xe||Xt!==dn)&&(i.stencilOp(Ae,xe,dn),$t=Ae,Ee=xe,Xt=dn)},setLocked:function(Ae){q=Ae},setClear:function(Ae){nn!==Ae&&(i.clearStencil(Ae),nn=Ae)},reset:function(){q=!1,At=null,Lt=null,qt=null,se=null,$t=null,Ee=null,Xt=null,nn=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,d={},m={},x={},g=new WeakMap,S=[],C=null,y=!1,v=null,N=null,O=null,I=null,z=null,A=null,M=null,D=new mn(0,0,0),tt=0,k=!1,st=null,ct=null,et=null,ft=null,vt=null,Nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),gt=!1,kt=0,bt=i.getParameter(i.VERSION);bt.indexOf("WebGL")!==-1?(kt=parseFloat(/^WebGL (\d)/.exec(bt)[1]),gt=kt>=1):bt.indexOf("OpenGL ES")!==-1&&(kt=parseFloat(/^OpenGL ES (\d)/.exec(bt)[1]),gt=kt>=2);let xt=null,ne={},ge=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),Tt=new $n().fromArray(ge),Qt=new $n().fromArray(Ge);function ye(q,At,Lt,qt){let se=new Uint8Array(4),$t=i.createTexture();i.bindTexture(q,$t),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<Lt;Ee++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,qt,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(At+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return $t}let we={};we[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(Ia),le(!1),qe(Pu),de(i.CULL_FACE),Kt(Zr);function de(q){d[q]!==!0&&(i.enable(q),d[q]=!0)}function Ve(q){d[q]!==!1&&(i.disable(q),d[q]=!1)}function qn(q,At){return q===i.FRAMEBUFFER?x[i.DRAW_FRAMEBUFFER]===At&&x[i.READ_FRAMEBUFFER]===At?!1:(i.bindFramebuffer(i.FRAMEBUFFER,At),x[i.DRAW_FRAMEBUFFER]=At,x[i.READ_FRAMEBUFFER]=At,!0):x[q]===At?!1:(i.bindFramebuffer(q,At),x[q]=At,!0)}function Pe(q){return q===i.FRAMEBUFFER&&(q=i.DRAW_FRAMEBUFFER),x[q]||null}function fn(q,At){let Lt=S,qt=!1;if(q){Lt=g.get(At),Lt===void 0&&(Lt=[],g.set(At,Lt));let se=q.textures;if(Lt.length!==se.length||Lt[0]!==i.COLOR_ATTACHMENT0){for(let $t=0,Ee=se.length;$t<Ee;$t++)Lt[$t]=i.COLOR_ATTACHMENT0+$t;Lt.length=se.length,qt=!0}}else Lt[0]!==i.BACK&&(Lt[0]=i.BACK,qt=!0);qt&&i.drawBuffers(Lt)}function yn(q){return C!==q?(i.useProgram(q),C=q,!0):!1}let Bt={[$r]:i.FUNC_ADD,[Ad]:i.FUNC_SUBTRACT,[Ed]:i.FUNC_REVERSE_SUBTRACT};Bt[Rd]=i.MIN,Bt[Cd]=i.MAX;let ee={[Pd]:i.ZERO,[Id]:i.ONE,[Ld]:i.SRC_COLOR,[Nu]:i.SRC_ALPHA,[Bd]:i.SRC_ALPHA_SATURATE,[Fd]:i.DST_COLOR,[Nd]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[Uu]:i.ONE_MINUS_SRC_ALPHA,[Od]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[zd]:i.CONSTANT_COLOR,[kd]:i.ONE_MINUS_CONSTANT_COLOR,[Gd]:i.CONSTANT_ALPHA,[Vd]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(q,At,Lt,qt,se,$t,Ee,Xt,nn,Ae){if(q===Zr){y===!0&&(Ve(i.BLEND),y=!1);return}if(y===!1&&(de(i.BLEND),y=!0),q!==Td){if(q!==v||Ae!==k){if((N!==$r||z!==$r)&&(i.blendEquation(i.FUNC_ADD),N=$r,z=$r),Ae)switch(q){case qa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Iu:i.blendFunc(i.ONE,i.ONE);break;case Lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",q);break}else switch(q){case qa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Iu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lu:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Du:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",q);break}O=null,I=null,A=null,M=null,D.set(0,0,0),tt=0,v=q,k=Ae}return}se=se||At,$t=$t||Lt,Ee=Ee||qt,(At!==N||se!==z)&&(i.blendEquationSeparate(Bt[At],Bt[se]),N=At,z=se),(Lt!==O||qt!==I||$t!==A||Ee!==M)&&(i.blendFuncSeparate(ee[Lt],ee[qt],ee[$t],ee[Ee]),O=Lt,I=qt,A=$t,M=Ee),(Xt.equals(D)===!1||nn!==tt)&&(i.blendColor(Xt.r,Xt.g,Xt.b,nn),D.copy(Xt),tt=nn),v=q,k=!1}function Te(q,At){q.side===Ti?Ve(i.CULL_FACE):de(i.CULL_FACE);let Lt=q.side===Fi;At&&(Lt=!Lt),le(Lt),q.blending===qa&&q.transparent===!1?Kt(Zr):Kt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let qt=q.stencilWrite;o.setTest(qt),qt&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),vn(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(q){st!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),st=q)}function qe(q){q!==Sd?(de(i.CULL_FACE),q!==ct&&(q===Pu?i.cullFace(i.BACK):q===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),ct=q}function ze(q){q!==et&&(gt&&i.lineWidth(q),et=q)}function vn(q,At,Lt){q?(de(i.POLYGON_OFFSET_FILL),(ft!==At||vt!==Lt)&&(ft=At,vt=Lt,a.getReversed()&&(At=-At,Lt=-Lt),i.polygonOffset(At,Lt))):Ve(i.POLYGON_OFFSET_FILL)}function wn(q){q?de(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function Ln(q){q===void 0&&(q=i.TEXTURE0+Nt-1),xt!==q&&(i.activeTexture(q),xt=q)}function Q(q,At,Lt){Lt===void 0&&(xt===null?Lt=i.TEXTURE0+Nt-1:Lt=xt);let qt=ne[Lt];qt===void 0&&(qt={type:void 0,texture:void 0},ne[Lt]=qt),(qt.type!==q||qt.texture!==At)&&(xt!==Lt&&(i.activeTexture(Lt),xt=Lt),i.bindTexture(q,At||we[q]),qt.type=q,qt.texture=At)}function li(){let q=ne[xt];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function xn(){try{i.compressedTexImage2D(...arguments)}catch(q){Ke("WebGLState:",q)}}function Xe(){try{i.compressedTexImage3D(...arguments)}catch(q){Ke("WebGLState:",q)}}function oe(){try{i.texSubImage2D(...arguments)}catch(q){Ke("WebGLState:",q)}}function ri(){try{i.texSubImage3D(...arguments)}catch(q){Ke("WebGLState:",q)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(q){Ke("WebGLState:",q)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(q){Ke("WebGLState:",q)}}function F(){try{i.texStorage2D(...arguments)}catch(q){Ke("WebGLState:",q)}}function E(){try{i.texStorage3D(...arguments)}catch(q){Ke("WebGLState:",q)}}function dt(){try{i.texImage2D(...arguments)}catch(q){Ke("WebGLState:",q)}}function Wt(){try{i.texImage3D(...arguments)}catch(q){Ke("WebGLState:",q)}}function Ot(q){return m[q]!==void 0?m[q]:i.getParameter(q)}function ie(q,At){m[q]!==At&&(i.pixelStorei(q,At),m[q]=At)}function jt(q){Tt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),Tt.copy(q))}function Ct(q){Qt.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),Qt.copy(q))}function Ft(q,At){let Lt=h.get(At);Lt===void 0&&(Lt=new WeakMap,h.set(At,Lt));let qt=Lt.get(q);qt===void 0&&(qt=i.getUniformBlockIndex(At,q.name),i.uniformBlockBinding(At,qt,qt),Lt.set(q,qt))}function ce(q,At,Lt){let se=h.get(At).get(q);c[se]!==Lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,se,Lt),c[se]=Lt)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},xt=null,ne={},x={},c={},g=new WeakMap,S=[],C=null,y=!1,v=null,N=null,O=null,I=null,z=null,A=null,M=null,D=new mn(0,0,0),tt=0,k=!1,st=null,ct=null,et=null,ft=null,vt=null,Tt.set(0,0,i.canvas.width,i.canvas.height),Qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Ve,bindFramebuffer:qn,getBoundFramebuffer:Pe,drawBuffers:fn,useProgram:yn,setBlending:Kt,setMaterial:Te,setFlipSided:le,setCullFace:qe,setLineWidth:ze,setPolygonOffset:vn,setScissorTest:wn,activeTexture:Ln,bindTexture:Q,unbindTexture:li,compressedTexImage2D:xn,compressedTexImage3D:Xe,texImage2D:dt,texImage3D:Wt,pixelStorei:ie,getParameter:Ot,updateUBOMapping:Ft,uniformBlockBinding:ce,texStorage2D:F,texStorage3D:E,texSubImage2D:oe,texSubImage3D:ri,compressedTexSubImage2D:Ye,compressedTexSubImage3D:je,scissor:jt,viewport:Ct,reset:pe}}function iy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Zt,d=new WeakMap,m=new Set,x,g=new WeakMap,S=new Set,C=new FinalizationRegistry(F=>S.delete(F)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(F,E){return y?new OffscreenCanvas(F,E):wo("canvas")}function N(F,E,dt){let Wt=1,Ot=je(F);if((Ot.width>dt||Ot.height>dt)&&(Wt=dt/Math.max(Ot.width,Ot.height)),Wt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ie=Math.floor(Wt*Ot.width),jt=Math.floor(Wt*Ot.height);x===void 0&&(x=v(ie,jt));let Ct=E?v(ie,jt):x;return Ct.width=ie,Ct.height=jt,Ct.getContext("2d").drawImage(F,0,0,ie,jt),en("WebGLRenderer: Texture has been resized from ("+Ot.width+"x"+Ot.height+") to ("+ie+"x"+jt+")."),Ct}else return"data"in F&&en("WebGLRenderer: Image in DataTexture is too big ("+Ot.width+"x"+Ot.height+")."),F;return F}function O(F){return F.type===rs&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function I(F){i.generateMipmap(F)}function z(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(F,E,dt,Wt,Ot,ie=!1){if(F!==null){if(i[F]!==void 0)return i[F];en("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let jt;Wt&&(jt=t.get("EXT_texture_norm16"),jt||en("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ct=E;if(E===i.RED&&(dt===i.FLOAT&&(Ct=i.R32F),dt===i.HALF_FLOAT&&(Ct=i.R16F),dt===i.UNSIGNED_BYTE&&(Ct=i.R8),dt===i.UNSIGNED_SHORT&&jt&&(Ct=jt.R16_EXT),dt===i.SHORT&&jt&&(Ct=jt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(dt===i.UNSIGNED_BYTE&&(Ct=i.R8UI),dt===i.UNSIGNED_SHORT&&(Ct=i.R16UI),dt===i.UNSIGNED_INT&&(Ct=i.R32UI),dt===i.BYTE&&(Ct=i.R8I),dt===i.SHORT&&(Ct=i.R16I),dt===i.INT&&(Ct=i.R32I)),E===i.RG&&(dt===i.FLOAT&&(Ct=i.RG32F),dt===i.HALF_FLOAT&&(Ct=i.RG16F),dt===i.UNSIGNED_BYTE&&(Ct=i.RG8),dt===i.UNSIGNED_SHORT&&jt&&(Ct=jt.RG16_EXT),dt===i.SHORT&&jt&&(Ct=jt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(dt===i.UNSIGNED_BYTE&&(Ct=i.RG8UI),dt===i.UNSIGNED_SHORT&&(Ct=i.RG16UI),dt===i.UNSIGNED_INT&&(Ct=i.RG32UI),dt===i.BYTE&&(Ct=i.RG8I),dt===i.SHORT&&(Ct=i.RG16I),dt===i.INT&&(Ct=i.RG32I)),E===i.RGB_INTEGER&&(dt===i.UNSIGNED_BYTE&&(Ct=i.RGB8UI),dt===i.UNSIGNED_SHORT&&(Ct=i.RGB16UI),dt===i.UNSIGNED_INT&&(Ct=i.RGB32UI),dt===i.BYTE&&(Ct=i.RGB8I),dt===i.SHORT&&(Ct=i.RGB16I),dt===i.INT&&(Ct=i.RGB32I)),E===i.RGBA_INTEGER&&(dt===i.UNSIGNED_BYTE&&(Ct=i.RGBA8UI),dt===i.UNSIGNED_SHORT&&(Ct=i.RGBA16UI),dt===i.UNSIGNED_INT&&(Ct=i.RGBA32UI),dt===i.BYTE&&(Ct=i.RGBA8I),dt===i.SHORT&&(Ct=i.RGBA16I),dt===i.INT&&(Ct=i.RGBA32I)),E===i.RGB&&(dt===i.UNSIGNED_SHORT&&jt&&(Ct=jt.RGB16_EXT),dt===i.SHORT&&jt&&(Ct=jt.RGB16_SNORM_EXT),dt===i.UNSIGNED_INT_5_9_9_9_REV&&(Ct=i.RGB9_E5),dt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Ct=i.R11F_G11F_B10F)),E===i.RGBA){let Ft=ie?bo:Un.getTransfer(Ot);dt===i.FLOAT&&(Ct=i.RGBA32F),dt===i.HALF_FLOAT&&(Ct=i.RGBA16F),dt===i.UNSIGNED_BYTE&&(Ct=Ft===Xn?i.SRGB8_ALPHA8:i.RGBA8),dt===i.UNSIGNED_SHORT&&jt&&(Ct=jt.RGBA16_EXT),dt===i.SHORT&&jt&&(Ct=jt.RGBA16_SNORM_EXT),dt===i.UNSIGNED_SHORT_4_4_4_4&&(Ct=i.RGBA4),dt===i.UNSIGNED_SHORT_5_5_5_1&&(Ct=i.RGB5_A1)}return(Ct===i.R16F||Ct===i.R32F||Ct===i.RG16F||Ct===i.RG32F||Ct===i.RGBA16F||Ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Ct}function M(F,E){let dt;return F?E===null||E===Ts||E===Kr?dt=i.DEPTH24_STENCIL8:E===rs?dt=i.DEPTH32F_STENCIL8:E===Ya&&(dt=i.DEPTH24_STENCIL8,en("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ts||E===Kr?dt=i.DEPTH_COMPONENT24:E===rs?dt=i.DEPTH_COMPONENT32F:E===Ya&&(dt=i.DEPTH_COMPONENT16),dt}function D(F,E){return O(F)===!0||F.isFramebufferTexture&&F.minFilter!==fi&&F.minFilter!==Ui?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function tt(F){let E=new WeakRef(F);n.get(F).__ref=E,S.add(E),C.register(F,E,E)}function k(F){let E=n.get(F).__ref;E!==void 0&&(S.delete(E),C.unregister(E))}function st(F){et(F.target)}function ct(F){ft(F.target)}function et(F){F.removeEventListener("dispose",st),k(F),Nt(F),F.isVideoTexture&&d.delete(F),F.isHTMLTexture&&m.delete(F)}function ft(F){F.removeEventListener("dispose",ct),k(F),kt(F)}function vt(){for(let F of S){let E=F.deref();E!==void 0&&(E.isRenderTarget===!0?ft(E):et(E))}S.clear(),m.clear()}function Nt(F){let E=n.get(F);if(E.__webglInit===void 0)return;let dt=F.source,Wt=g.get(dt);if(Wt){let Ot=Wt[E.__cacheKey];Ot.usedTimes--,Ot.usedTimes===0&&gt(F),Object.keys(Wt).length===0&&g.delete(dt)}n.remove(F)}function gt(F){let E=n.get(F);i.deleteTexture(E.__webglTexture);let dt=F.source,Wt=g.get(dt);delete Wt[E.__cacheKey],a.memory.textures--}function kt(F){let E=n.get(F);E.__depthDisposeCallback&&E.__depthDisposeCallback();let dt=F.depthTexture;if(dt&&dt.renderTarget===F&&et(dt),F.isWebGLCubeRenderTarget)for(let Ot=0;Ot<6;Ot++){if(Array.isArray(E.__webglFramebuffer[Ot]))for(let ie=0;ie<E.__webglFramebuffer[Ot].length;ie++)i.deleteFramebuffer(E.__webglFramebuffer[Ot][ie]);else i.deleteFramebuffer(E.__webglFramebuffer[Ot]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Ot])}else{if(Array.isArray(E.__webglFramebuffer))for(let Ot=0;Ot<E.__webglFramebuffer.length;Ot++)i.deleteFramebuffer(E.__webglFramebuffer[Ot]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Ot=0;Ot<E.__webglColorRenderbuffer.length;Ot++)E.__webglColorRenderbuffer[Ot]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Ot]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Wt=F.textures;for(let Ot=0,ie=Wt.length;Ot<ie;Ot++){let jt=n.get(Wt[Ot]);jt.__webglTexture&&(i.deleteTexture(jt.__webglTexture),a.memory.textures--),n.remove(Wt[Ot])}n.remove(F)}let bt=0;function xt(){bt=0}function ne(){return bt}function ge(F){bt=F}function Ge(){let F=bt;return F>=s.maxTextures&&en("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),bt+=1,F}function Tt(F){let E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.mipmapsAutoUpdate),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function Qt(F,E){let dt=n.get(F);if(F.isVideoTexture&&ri(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&dt.__version!==F.version){let Wt=F.image;if(Wt===null)en("WebGLRenderer: Texture marked for update but no image data found.");else if(Wt.complete===!1)en("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(dt,F,E);return}}else F.isExternalTexture&&(dt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture,i.TEXTURE0+E)}function ye(F,E){let dt=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&dt.__version!==F.version){Kt(dt,F,E);return}else F.isExternalTexture&&(dt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,dt.__webglTexture,i.TEXTURE0+E)}function we(F,E){let dt=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&dt.__version!==F.version){Kt(dt,F,E);return}e.bindTexture(i.TEXTURE_3D,dt.__webglTexture,i.TEXTURE0+E)}function de(F,E){let dt=n.get(F);if(F.version>0&&dt.__version!==F.version){Te(dt,F,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture,i.TEXTURE0+E)}let Ve={[Gr]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[fc]:i.MIRRORED_REPEAT},qn={[fi]:i.NEAREST,[Vc]:i.NEAREST_MIPMAP_NEAREST,[Hu]:i.NEAREST_MIPMAP_LINEAR,[Ui]:i.LINEAR,[Xd]:i.LINEAR_MIPMAP_NEAREST,[Jr]:i.LINEAR_MIPMAP_LINEAR},Pe={[$d]:i.NEVER,[Qu]:i.ALWAYS,[Jd]:i.LESS,[Ju]:i.LEQUAL,[Kd]:i.EQUAL,[Ku]:i.GEQUAL,[Qd]:i.GREATER,[jd]:i.NOTEQUAL};function fn(F,E){let dt=E.magFilter,Wt=E.minFilter;if(E.type===rs&&E.format!==Bs&&E.format!==Ws&&t.has("OES_texture_float_linear")===!1&&((dt!==fi||Wt!==fi&&Wt!==Vc)&&Os("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),dt=fi,Wt=Wt!==fi&&Wt!==Ui&&E.mipmaps.length>0?Vc:fi),i.texParameteri(F,i.TEXTURE_WRAP_S,Ve[E.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ve[E.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ve[E.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,qn[dt]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,qn[Wt]),E.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Pe[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fi||E.minFilter!==Hu&&E.minFilter!==Jr||E.type===rs&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function yn(F,E){let dt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",st),tt(E));let Wt=E.source,Ot=g.get(Wt);Ot===void 0&&(Ot={},g.set(Wt,Ot));let ie=Tt(E);if(ie!==F.__cacheKey){Ot[ie]===void 0&&(Ot[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,dt=!0),Ot[ie].usedTimes++;let jt=Ot[F.__cacheKey];jt!==void 0&&(Ot[F.__cacheKey].usedTimes--,jt.usedTimes===0&&gt(E)),F.__cacheKey=ie,F.__webglTexture=Ot[ie].texture}return dt}function Bt(F,E,dt){return Math.floor(Math.floor(F/dt)/E)}function ee(F,E,dt,Wt){let ie=F.updateRanges;if(ie.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,dt,Wt,E.data);else{ie.sort((pe,q)=>pe.start-q.start);let jt=0;for(let pe=1;pe<ie.length;pe++){let q=ie[jt],At=ie[pe],Lt=q.start+q.count,qt=Bt(At.start,E.width,4),se=Bt(q.start,E.width,4);At.start<=Lt+1&&qt===se&&Bt(At.start+At.count-1,E.width,4)===qt?q.count=Math.max(q.count,At.start+At.count-q.start):(++jt,ie[jt]=At)}ie.length=jt+1;let Ct=e.getParameter(i.UNPACK_ROW_LENGTH),Ft=e.getParameter(i.UNPACK_SKIP_PIXELS),ce=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let pe=0,q=ie.length;pe<q;pe++){let At=ie[pe],Lt=Math.floor(At.start/4),qt=Math.ceil(At.count/4),se=Lt%E.width,$t=Math.floor(Lt/E.width),Ee=qt,Xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,se),e.pixelStorei(i.UNPACK_SKIP_ROWS,$t),e.texSubImage2D(i.TEXTURE_2D,0,se,$t,Ee,Xt,dt,Wt,E.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function Kt(F,E,dt){let Wt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Wt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Wt=i.TEXTURE_3D);let Ot=yn(F,E),ie=E.source;e.bindTexture(Wt,F.__webglTexture,i.TEXTURE0+dt);let jt=n.get(ie);if(ie.version!==jt.__version||Ot===!0){if(e.activeTexture(i.TEXTURE0+dt),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Xt=Un.getPrimaries(Un.workingColorSpace),nn=E.colorSpace===lr?null:Un.getPrimaries(E.colorSpace),Ae=E.colorSpace===lr||Xt===nn?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Ft=N(E.image,!1,s.maxTextureSize);Ft=Ye(E,Ft);let ce=r.convert(E.format,E.colorSpace),pe=r.convert(E.type),q=A(E.internalFormat,ce,pe,E.normalized,E.colorSpace,E.isVideoTexture);fn(Wt,E);let At,Lt=E.mipmaps,qt=E.isVideoTexture!==!0,se=jt.__version===void 0||Ot===!0,$t=ie.dataReady,Ee=D(E,Ft);if(E.isDepthTexture)q=M(E.format===Ws,E.type),se&&(qt?e.texStorage2D(i.TEXTURE_2D,1,q,Ft.width,Ft.height):e.texImage2D(i.TEXTURE_2D,0,q,Ft.width,Ft.height,0,ce,pe,null));else if(E.isDataTexture)if(Lt.length>0){qt&&se&&e.texStorage2D(i.TEXTURE_2D,Ee,q,Lt[0].width,Lt[0].height);for(let Xt=0,nn=Lt.length;Xt<nn;Xt++)At=Lt[Xt],qt?$t&&e.texSubImage2D(i.TEXTURE_2D,Xt,0,0,At.width,At.height,ce,pe,At.data):e.texImage2D(i.TEXTURE_2D,Xt,q,At.width,At.height,0,ce,pe,At.data);E.generateMipmaps=!1}else qt?(se&&e.texStorage2D(i.TEXTURE_2D,Ee,q,Ft.width,Ft.height),$t&&ee(E,Ft,ce,pe)):e.texImage2D(i.TEXTURE_2D,0,q,Ft.width,Ft.height,0,ce,pe,Ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){qt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,q,Lt[0].width,Lt[0].height,Ft.depth);for(let Xt=0,nn=Lt.length;Xt<nn;Xt++)if(At=Lt[Xt],E.format!==Es)if(ce!==null)if(qt){if($t)if(E.layerUpdates.size>0){let Ae=of(At.width,At.height,E.format,E.type);for(let xe of E.layerUpdates){let dn=At.data.subarray(xe*Ae/At.data.BYTES_PER_ELEMENT,(xe+1)*Ae/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Xt,0,0,xe,At.width,At.height,1,ce,dn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Xt,0,0,0,At.width,At.height,Ft.depth,ce,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Xt,q,At.width,At.height,Ft.depth,0,At.data,0,0);else en("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?$t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Xt,0,0,0,At.width,At.height,Ft.depth,ce,pe,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Xt,q,At.width,At.height,Ft.depth,0,ce,pe,At.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{qt&&se&&e.texStorage2D(i.TEXTURE_2D,Ee,q,Lt[0].width,Lt[0].height);for(let Xt=0,nn=Lt.length;Xt<nn;Xt++)At=Lt[Xt],E.format!==Es?ce!==null?qt?$t&&e.compressedTexSubImage2D(i.TEXTURE_2D,Xt,0,0,At.width,At.height,ce,At.data):e.compressedTexImage2D(i.TEXTURE_2D,Xt,q,At.width,At.height,0,At.data):en("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?$t&&e.texSubImage2D(i.TEXTURE_2D,Xt,0,0,At.width,At.height,ce,pe,At.data):e.texImage2D(i.TEXTURE_2D,Xt,q,At.width,At.height,0,ce,pe,At.data)}else if(E.isDataArrayTexture)if(qt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,q,Ft.width,Ft.height,Ft.depth),$t)if(E.layerUpdates.size>0){let Xt=of(Ft.width,Ft.height,E.format,E.type);for(let nn of E.layerUpdates){let Ae=Ft.data.subarray(nn*Xt/Ft.data.BYTES_PER_ELEMENT,(nn+1)*Xt/Ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nn,Ft.width,Ft.height,1,ce,pe,Ae)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ft.width,Ft.height,Ft.depth,ce,pe,Ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,q,Ft.width,Ft.height,Ft.depth,0,ce,pe,Ft.data);else if(E.isData3DTexture)qt?(se&&e.texStorage3D(i.TEXTURE_3D,Ee,q,Ft.width,Ft.height,Ft.depth),$t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ft.width,Ft.height,Ft.depth,ce,pe,Ft.data)):e.texImage3D(i.TEXTURE_3D,0,q,Ft.width,Ft.height,Ft.depth,0,ce,pe,Ft.data);else if(E.isFramebufferTexture){if(se)if(qt)e.texStorage2D(i.TEXTURE_2D,Ee,q,Ft.width,Ft.height);else{let Xt=Ft.width,nn=Ft.height;for(let Ae=0;Ae<Ee;Ae++)e.texImage2D(i.TEXTURE_2D,Ae,q,Xt,nn,0,ce,pe,null),Xt>>=1,nn>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Xt=i.canvas;if(Xt.getAttribute("content")!=="drawable"&&Xt.setAttribute("content","drawable"),Ft.hasAttribute("drawable")||Ft.setAttribute("drawable",""),Ft.parentNode!==Xt){Xt.appendChild(Ft),m.add(E),Xt.onpaint=dn=>{let Je=dn.changedElements;for(let Ri of m)Je.includes(Ri.image)&&(Ri.needsUpdate=!0)},Xt.requestPaint();return}let nn;try{nn=Xt.getElementImageDefaultSize(Ft)}catch(dn){if(dn.name!=="InvalidStateError")throw dn;Xt.requestPaint();return}let Ae=Math.ceil(nn.width),xe=Math.ceil(nn.height);if(Ae===0||xe===0)return;(se||F.__width!==Ae||F.__height!==xe)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ae,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Ae,F.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ft,{width:Ae,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(qt&&se){let Xt=je(Lt[0]);e.texStorage2D(i.TEXTURE_2D,Ee,q,Xt.width,Xt.height)}for(let Xt=0,nn=Lt.length;Xt<nn;Xt++)At=Lt[Xt],qt?$t&&e.texSubImage2D(i.TEXTURE_2D,Xt,0,0,ce,pe,At):e.texImage2D(i.TEXTURE_2D,Xt,q,ce,pe,At);E.generateMipmaps=!1}else if(qt){if(se){let Xt=je(Ft);e.texStorage2D(i.TEXTURE_2D,Ee,q,Xt.width,Xt.height)}$t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,pe,Ft)}else e.texImage2D(i.TEXTURE_2D,0,q,ce,pe,Ft);O(E)&&E.mipmapsAutoUpdate===!0&&I(Wt),jt.__version=ie.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function Te(F,E,dt){if(E.image.length!==6)return;let Wt=yn(F,E),Ot=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+dt);let ie=n.get(Ot);if(Ot.version!==ie.__version||Wt===!0){e.activeTexture(i.TEXTURE0+dt);let jt=Un.getPrimaries(Un.workingColorSpace),Ct=E.colorSpace===lr?null:Un.getPrimaries(E.colorSpace),Ft=E.colorSpace===lr||jt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ce=E.isCompressedTexture||E.image[0].isCompressedTexture,pe=E.image[0]&&E.image[0].isDataTexture,q=[];for(let xe=0;xe<6;xe++)!ce&&!pe?q[xe]=N(E.image[xe],!0,s.maxCubemapSize):q[xe]=pe?E.image[xe].image:E.image[xe],q[xe]=Ye(E,q[xe]);let At=q[0],Lt=r.convert(E.format,E.colorSpace),qt=r.convert(E.type),se=A(E.internalFormat,Lt,qt,E.normalized,E.colorSpace),$t=E.isVideoTexture!==!0,Ee=ie.__version===void 0||Wt===!0,Xt=Ot.dataReady,nn=D(E,At);fn(i.TEXTURE_CUBE_MAP,E);let Ae;if(E.isDepthTexture){if(se=M(E.format===Ws,E.type),Ee)if($t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,At.width,At.height);else for(let xe=0;xe<6;xe++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,se,At.width,At.height,0,Lt,qt,null)}else if(ce){$t&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,nn,se,At.width,At.height);for(let xe=0;xe<6;xe++){Ae=q[xe].mipmaps;for(let dn=0;dn<Ae.length;dn++){let Je=Ae[dn];E.format!==Es?Lt!==null?$t?Xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dn,0,0,Je.width,Je.height,Lt,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dn,se,Je.width,Je.height,0,Je.data):en("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?Xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dn,0,0,Je.width,Je.height,Lt,qt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dn,se,Je.width,Je.height,0,Lt,qt,Je.data)}}}else{if(Ae=E.mipmaps,$t&&Ee){Ae.length>0&&nn++;let xe=je(q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,nn,se,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(pe){$t?Xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,q[xe].width,q[xe].height,Lt,qt,q[xe].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,se,q[xe].width,q[xe].height,0,Lt,qt,q[xe].data);for(let dn=0;dn<Ae.length;dn++){let Ri=Ae[dn].image[xe].image;$t?Xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dn+1,0,0,Ri.width,Ri.height,Lt,qt,Ri.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dn+1,se,Ri.width,Ri.height,0,Lt,qt,Ri.data)}}else{$t?Xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Lt,qt,q[xe]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,se,Lt,qt,q[xe]);for(let dn=0;dn<Ae.length;dn++){let Je=Ae[dn];$t?Xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dn+1,0,0,Lt,qt,Je.image[xe]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dn+1,se,Lt,qt,Je.image[xe])}}}O(E)&&E.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),ie.__version=Ot.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function le(F,E,dt,Wt,Ot,ie){let jt=r.convert(dt.format,dt.colorSpace),Ct=r.convert(dt.type),Ft=A(dt.internalFormat,jt,Ct,dt.normalized,dt.colorSpace),ce=n.get(E),pe=n.get(dt);if(pe.__renderTarget=E,!ce.__hasExternalTextures){let q=Math.max(1,E.width>>ie),At=Math.max(1,E.height>>ie);Ot===i.TEXTURE_3D||Ot===i.TEXTURE_2D_ARRAY?e.texImage3D(Ot,ie,Ft,q,At,E.depth,0,jt,Ct,null):e.texImage2D(Ot,ie,Ft,q,At,0,jt,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),oe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,Ot,pe.__webglTexture,0,Xe(E)):(Ot===i.TEXTURE_2D||Ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Wt,Ot,pe.__webglTexture,ie),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(F,E,dt){if(i.bindRenderbuffer(i.RENDERBUFFER,F),E.depthBuffer){let Wt=E.depthTexture,Ot=Wt&&Wt.isDepthTexture?Wt.type:null,ie=M(E.stencilBuffer,Ot),jt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(E),ie,E.width,E.height):dt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(E),ie,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ie,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,jt,i.RENDERBUFFER,F)}else{let Wt=E.textures;for(let Ot=0;Ot<Wt.length;Ot++){let ie=Wt[Ot],jt=r.convert(ie.format,ie.colorSpace),Ct=r.convert(ie.type),Ft=A(ie.internalFormat,jt,Ct,ie.normalized,ie.colorSpace);oe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(E),Ft,E.width,E.height):dt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(E),Ft,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(F,E,dt){let Wt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ot=n.get(E.depthTexture);Ot.__renderTarget=E;let ie=Wt?E.depthTexture.image[0]:E.depthTexture.image;(!Ot.__webglTexture||ie.width!==E.width||ie.height!==E.height)&&(ie.width=E.width,ie.height=E.height,E.depthTexture.needsUpdate=!0),Wt?de(E.depthTexture,0):Qt(E.depthTexture,0);let jt=Ot.__webglTexture,Ct=Xe(E),Ft=Wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+dt:i.TEXTURE_2D,ce=E.depthTexture.format===Ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Bs)oe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Ft,jt,0,Ct):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Ft,jt,0);else if(E.depthTexture.format===Ws)oe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Ft,jt,0,Ct):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Ft,jt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vn(F){let E=n.get(F),dt=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){let Wt=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Wt){let Ot=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Wt.removeEventListener("dispose",Ot)};Wt.addEventListener("dispose",Ot),E.__depthDisposeCallback=Ot}E.__boundDepthTexture=Wt}if(F.depthTexture&&!E.__autoAllocateDepthBuffer)if(dt)for(let Wt=0;Wt<6;Wt++)ze(E.__webglFramebuffer[Wt],F,Wt);else F.texture.mipmaps.length>0?ze(E.__webglFramebuffer[0],F,0):ze(E.__webglFramebuffer,F,0);else if(dt){E.__webglDepthbuffer=[];for(let Wt=0;Wt<6;Wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Wt]),E.__webglDepthbuffer[Wt]===void 0)E.__webglDepthbuffer[Wt]=i.createRenderbuffer(),qe(E.__webglDepthbuffer[Wt],F,!1);else{let Ot=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer[Wt];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,ie)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),qe(E.__webglDepthbuffer,F,!1);else{let Ot=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,ie)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wn(F,E,dt){let Wt=n.get(F);E!==void 0&&le(Wt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),dt!==void 0&&vn(F)}function Ln(F){let E=F.texture,dt=n.get(F),Wt=n.get(E);F.addEventListener("dispose",ct),tt(F);let Ot=F.textures,ie=F.isWebGLCubeRenderTarget===!0,jt=Ot.length>1;if(jt||(Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture()),Wt.__version=E.version,a.memory.textures++),ie){dt.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(E.mipmaps.length>0){dt.__webglFramebuffer[Ct]=[];for(let Ft=0;Ft<E.mipmaps.length;Ft++)dt.__webglFramebuffer[Ct][Ft]=i.createFramebuffer()}else dt.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(E.mipmaps.length>0){dt.__webglFramebuffer=[];for(let Ct=0;Ct<E.mipmaps.length;Ct++)dt.__webglFramebuffer[Ct]=i.createFramebuffer()}else dt.__webglFramebuffer=i.createFramebuffer();if(jt)for(let Ct=0,Ft=Ot.length;Ct<Ft;Ct++){let ce=n.get(Ot[Ct]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&oe(F)===!1){dt.__webglMultisampledFramebuffer=i.createFramebuffer(),dt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer);for(let Ct=0;Ct<Ot.length;Ct++){let Ft=Ot[Ct];dt.__webglColorRenderbuffer[Ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,dt.__webglColorRenderbuffer[Ct]);let ce=r.convert(Ft.format,Ft.colorSpace),pe=r.convert(Ft.type),q=A(Ft.internalFormat,ce,pe,Ft.normalized,Ft.colorSpace,F.isXRRenderTarget===!0),At=Xe(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,q,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(dt.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(dt.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){e.bindTexture(i.TEXTURE_CUBE_MAP,Wt.__webglTexture),fn(i.TEXTURE_CUBE_MAP,E);for(let Ct=0;Ct<6;Ct++)if(E.mipmaps.length>0)for(let Ft=0;Ft<E.mipmaps.length;Ft++)le(dt.__webglFramebuffer[Ct][Ft],F,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ft);else le(dt.__webglFramebuffer[Ct],F,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);O(E)?I(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(jt){for(let Ct=0,Ft=Ot.length;Ct<Ft;Ct++){let ce=Ot[Ct],pe=n.get(ce),q=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(q=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,pe.__webglTexture),fn(q,ce),le(dt.__webglFramebuffer,F,ce,i.COLOR_ATTACHMENT0+Ct,q,0),O(ce)&&I(q)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ct=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,Wt.__webglTexture),fn(Ct,E),E.mipmaps.length>0)for(let Ft=0;Ft<E.mipmaps.length;Ft++)le(dt.__webglFramebuffer[Ft],F,E,i.COLOR_ATTACHMENT0,Ct,Ft);else le(dt.__webglFramebuffer,F,E,i.COLOR_ATTACHMENT0,Ct,0);O(E)?I(Ct):E.mipmaps.length>0&&i.texParameteri(Ct,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&vn(F)}function Q(F){let E=F.textures;for(let dt=0,Wt=E.length;dt<Wt;dt++){let Ot=E[dt];if(O(Ot)&&Ot.mipmapsAutoUpdate===!0){let ie=z(F),jt=n.get(Ot).__webglTexture;e.bindTexture(ie,jt),I(ie),e.unbindTexture()}}}let li=[];function xn(F){if(F.samples>0){if(oe(F)===!1){let E=F.textures,dt=F.width,Wt=F.height,Ot=i.COLOR_BUFFER_BIT,ie=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,jt=n.get(F),Ct=E.length>1;if(Ct)for(let ce=0;ce<E.length;ce++)e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let ce=0;ce<E.length;ce++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Ot|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Ot|=i.STENCIL_BUFFER_BIT)),Ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,jt.__webglColorRenderbuffer[ce]);let pe=n.get(E[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,dt,Wt,0,0,dt,Wt,Ot,i.NEAREST),c===!0&&(li.length=0,li.push(i.COLOR_ATTACHMENT0+ce),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&li.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,li))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ct)for(let ce=0;ce<E.length;ce++){e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,jt.__webglColorRenderbuffer[ce]);let pe=n.get(E[ce]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,pe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){let E=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Xe(F){return Math.min(s.maxSamples,F.samples)}function oe(F){let E=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ri(F){let E=a.render.frame;d.get(F)!==E&&(d.set(F,E),F.update())}function Ye(F,E){let dt=F.colorSpace,Wt=F.format,Ot=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||dt!==So&&dt!==lr&&(Un.getTransfer(dt)===Xn?(Wt!==Es||Ot!==Ji)&&en("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",dt)),E}function je(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=Ge,this.resetTextureUnits=xt,this.getTextureUnits=ne,this.setTextureUnits=ge,this.setTexture2D=Qt,this.setTexture2DArray=ye,this.setTexture3D=we,this.setTextureCube=de,this.rebindTextures=wn,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=xn,this.setupDepthRenderbuffer=vn,this.setupFrameBufferTexture=le,this.useMultisampledRTT=oe,this.dispose=vt}function sy(i,t){function e(n,s=lr){let r,a=Un.getTransfer(s);if(n===Ji)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wu)return i.BYTE;if(n===Xu)return i.SHORT;if(n===Ya)return i.UNSIGNED_SHORT;if(n===Hc)return i.INT;if(n===Ts)return i.UNSIGNED_INT;if(n===rs)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===Zu)return i.ALPHA;if(n===$u)return i.RGB;if(n===Es)return i.RGBA;if(n===Bs)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===Rr)return i.RG;if(n===Zc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===nl||n===il||n===sl||n===rl)if(a===Xn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===il)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jc||n===Kc||n===Qc||n===jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===th||n===eh||n===nh||n===ih||n===sh||n===al||n===rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===th||n===eh)return a===Xn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nh)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ih)return r.COMPRESSED_R11_EAC;if(n===sh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===al)return r.COMPRESSED_RG11_EAC;if(n===rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ah||n===oh||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===yh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ah)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oh)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lh)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ch)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hh)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uh)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fh)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dh)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ph)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mh)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gh)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xh)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_h)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yh)return a===Xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vh||n===Mh||n===Sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vh)return a===Xn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bh||n===wh||n===ol||n===Th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ay=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ps({vertexShader:ry,fragmentShader:ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qn(new qr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends zs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,d=null,m=null,x=null,g=null,S=null,C=typeof XRWebGLBinding<"u",y=new xf,v={},N=e.getContextAttributes(),O=null,I=null,z=[],A=[],M=new Zt,D=null,tt=null,k=new Xi;k.viewport=new $n;let st=new Xi;st.viewport=new $n;let ct=[k,st],et=new kc,ft=null,vt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Tt){let Qt=z[Tt];return Qt===void 0&&(Qt=new Fa,z[Tt]=Qt),Qt.getTargetRaySpace()},this.getControllerGrip=function(Tt){let Qt=z[Tt];return Qt===void 0&&(Qt=new Fa,z[Tt]=Qt),Qt.getGripSpace()},this.getHand=function(Tt){let Qt=z[Tt];return Qt===void 0&&(Qt=new Fa,z[Tt]=Qt),Qt.getHandSpace()};function Nt(Tt){let Qt=A.indexOf(Tt.inputSource);if(Qt===-1)return;let ye=z[Qt];ye!==void 0&&(ye.update(Tt.inputSource,Tt.frame,h||a),ye.dispatchEvent({type:Tt.type,data:Tt.inputSource}))}function gt(){s.removeEventListener("select",Nt),s.removeEventListener("selectstart",Nt),s.removeEventListener("selectend",Nt),s.removeEventListener("squeeze",Nt),s.removeEventListener("squeezestart",Nt),s.removeEventListener("squeezeend",Nt),s.removeEventListener("end",gt),s.removeEventListener("inputsourceschange",kt);for(let Tt=0;Tt<z.length;Tt++){let Qt=A[Tt];Qt!==null&&(A[Tt]=null,z[Tt].disconnect(Qt))}ft=null,vt=null,y.reset();for(let Tt in v)delete v[Tt];if(t.setRenderTarget(O),g=null,x=null,m=null,s=null,I=null,Ge.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(M.width,M.height,!1),tt!==null){let Tt=tt.camera;Tt.fov=tt.fov,Tt.zoom=tt.zoom,Tt.updateProjectionMatrix(),tt=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Tt){r=Tt,n.isPresenting===!0&&en("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Tt){o=Tt,n.isPresenting===!0&&en("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Tt){h=Tt},this.getBaseLayer=function(){return x!==null?x:g},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return S},this.getSession=function(){return s},this.setSession=async function(Tt){if(s=Tt,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",Nt),s.addEventListener("selectstart",Nt),s.addEventListener("selectend",Nt),s.addEventListener("squeeze",Nt),s.addEventListener("squeezestart",Nt),s.addEventListener("squeezeend",Nt),s.addEventListener("end",gt),s.addEventListener("inputsourceschange",kt),N.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(M),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,we=null,de=null;N.depth&&(de=N.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ye=N.stencil?Ws:Bs,we=N.stencil?Kr:Ts);let Ve={colorFormat:e.RGBA8,depthFormat:de,scaleFactor:r};m=this.getBinding(),x=m.createProjectionLayer(Ve),s.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),I=new ns(x.textureWidth,x.textureHeight,{format:Es,type:Ji,depthTexture:new rr(x.textureWidth,x.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:N.stencil,colorSpace:t.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let ye={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ye),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),I=new ns(g.framebufferWidth,g.framebufferHeight,{format:Es,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function kt(Tt){for(let Qt=0;Qt<Tt.removed.length;Qt++){let ye=Tt.removed[Qt],we=A.indexOf(ye);we>=0&&(A[we]=null,z[we].disconnect(ye))}for(let Qt=0;Qt<Tt.added.length;Qt++){let ye=Tt.added[Qt],we=A.indexOf(ye);if(we===-1){for(let Ve=0;Ve<z.length;Ve++)if(Ve>=A.length){A.push(ye),we=Ve;break}else if(A[Ve]===null){A[Ve]=ye,we=Ve;break}if(we===-1)break}let de=z[we];de&&de.connect(ye)}}function bt(Tt,Qt){Qt===null?Tt.matrixWorld.copy(Tt.matrix):Tt.matrixWorld.multiplyMatrices(Qt.matrixWorld,Tt.matrix),Tt.matrixWorldInverse.copy(Tt.matrixWorld).invert()}this.updateCamera=function(Tt){if(s===null)return;let Qt=Tt.near,ye=Tt.far;y.texture!==null&&(y.depthNear>0&&(Qt=y.depthNear),y.depthFar>0&&(ye=y.depthFar)),et.near=st.near=k.near=Qt,et.far=st.far=k.far=ye,(ft!==et.near||vt!==et.far)&&(s.updateRenderState({depthNear:et.near,depthFar:et.far}),ft=et.near,vt=et.far),et.layers.mask=Tt.layers.mask|6,k.layers.mask=et.layers.mask&-5,st.layers.mask=et.layers.mask&-3;let we=Tt.parent,de=et.cameras;bt(et,we);for(let Ve=0;Ve<de.length;Ve++)bt(de[Ve],we);et.projectionMatrix.copy(k.projectionMatrix),et.projectionMatrixInverse.copy(k.projectionMatrixInverse),tt===null&&Tt.isPerspectiveCamera&&(tt={camera:Tt,fov:Tt.fov,zoom:Tt.zoom}),xt(Tt,et,we)};function xt(Tt,Qt,ye){ye===null?Tt.matrix.copy(Qt.matrixWorld):(Tt.matrix.copy(ye.matrixWorld),Tt.matrix.invert(),Tt.matrix.multiply(Qt.matrixWorld)),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.updateMatrixWorld(!0),Tt.projectionMatrix.copy(Qt.projectionMatrix),Tt.projectionMatrixInverse.copy(Qt.projectionMatrixInverse),Tt.isPerspectiveCamera&&(Tt.fov=pc*2*Math.atan(1/Tt.projectionMatrix.elements[5]),Tt.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(x===null&&g===null))return c},this.setFoveation=function(Tt){c=Tt,x!==null&&(x.fixedFoveation=Tt),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Tt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(et)},this.getCameraTexture=function(Tt){return v[Tt]};let ne=null;function ge(Tt,Qt){if(d=Qt.getViewerPose(h||a),S=Qt,d!==null){let ye=d.views;g!==null&&(t.setRenderTargetFramebuffer(I,g.framebuffer),t.setRenderTarget(I));let we=!1;ye.length!==et.cameras.length&&(et.cameras.length=0,we=!0);for(let Pe=0;Pe<ye.length;Pe++){let fn=ye[Pe],yn=null;if(g!==null)yn=g.getViewport(fn);else{let ee=m.getViewSubImage(x,fn);yn=ee.viewport,Pe===0&&(t.setRenderTargetTextures(I,ee.colorTexture,ee.depthStencilTexture),t.setRenderTarget(I))}let Bt=ct[Pe];Bt===void 0&&(Bt=new Xi,Bt.layers.enable(Pe),Bt.viewport=new $n,ct[Pe]=Bt),Bt.matrix.fromArray(fn.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(fn.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(yn.x,yn.y,yn.width,yn.height),Pe===0&&(et.matrix.copy(Bt.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),we===!0&&et.cameras.push(Bt)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){m=n.getBinding();let Pe=m.getDepthInformation(ye[0]);Pe&&Pe.isValid&&Pe.texture&&y.init(Pe,s.renderState)}if(de&&de.includes("camera-access")&&C){t.state.unbindTexture(),m=n.getBinding();for(let Pe=0;Pe<ye.length;Pe++){let fn=ye[Pe].camera;if(fn){let yn=v[fn];yn||(yn=new Fo,v[fn]=yn);let Bt=m.getCameraImage(fn);yn.sourceTexture=Bt}}}}for(let ye=0;ye<z.length;ye++){let we=A[ye],de=z[ye];we!==null&&de!==void 0&&de.update(we,Qt,h||a)}ne&&ne(Tt,Qt),Qt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Qt}),S=null}let Ge=new Fp;Ge.setAnimationLoop(ge),this.setAnimationLoop=function(Tt){ne=Tt},this.dispose=function(){}}},oy=new on,qp=new cn;qp.set(-1,0,0,0,1,0,0,0,1);function ly(i,t){function e(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function n(y,v){v.color.getRGB(y.fogColor.value,sf(i)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function s(y,v,N,O,I){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(y,v):v.isMeshLambertMaterial?(r(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(y,v),m(y,v)):v.isMeshPhongMaterial?(r(y,v),d(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(y,v),x(y,v),v.isMeshPhysicalMaterial&&g(y,v,I)):v.isMeshMatcapMaterial?(r(y,v),S(y,v)):v.isMeshDepthMaterial?r(y,v):v.isMeshDistanceMaterial?(r(y,v),C(y,v)):v.isMeshNormalMaterial?r(y,v):v.isLineBasicMaterial?(a(y,v),v.isLineDashedMaterial&&o(y,v)):v.isPointsMaterial?c(y,v,N,O):v.isSpriteMaterial?h(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,e(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Fi&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,e(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Fi&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,e(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,e(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);let N=t.get(v),O=N.envMap,I=N.envMapRotation;O&&(y.envMap.value=O,y.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(I)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(qp),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,y.aoMapTransform))}function a(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform))}function o(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function c(y,v,N,O){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*N,y.scale.value=O*.5,v.map&&(y.map.value=v.map,e(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function d(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function m(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function x(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function g(y,v,N){y.ior.value=v.ior,v.diffuseRoughness>0&&(y.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Fi&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.retroreflectivity>0&&(y.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=N.texture,y.transmissionSamplerSize.value.set(N.width,N.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,y.specularIntensityMapTransform))}function S(y,v){v.matcap&&(y.matcap.value=v.matcap)}function C(y,v){let N=t.get(v).light;y.referencePosition.value.setFromMatrixPosition(N.matrixWorld),y.nearDistance.value=N.shadow.camera.near,y.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cy(i,t,e,n){let s={},r={};function a(N,O){let I=O.program;n.uniformBlockBinding(N,I,s[N.id])}function o(N,O){let I=s[N.id];I===void 0&&(S(N),I=c(N),s[N.id]=I,N.addEventListener("dispose",y));let z=O.program;n.updateUBOMapping(N,z);let A=t.render.frame;r[N.id]!==A&&(h(N),r[N.id]=A)}function c(N){let O=i.createBuffer(),I=N.__size,z=N.usage;return i.bindBuffer(i.UNIFORM_BUFFER,O),i.bufferData(i.UNIFORM_BUFFER,I,z),i.bindBuffer(i.UNIFORM_BUFFER,null),O}function h(N){let O=s[N.id],I=N.uniforms,z=N.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let A=0,M=I.length;A<M;A++){let D=I[A];if(Array.isArray(D))for(let tt=0,k=D.length;tt<k;tt++)d(D[tt],A,tt,z);else d(D,A,0,z)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(N,O,I,z){if(x(N,O,I,z)===!0){let A=N.__offset,M=N.value;if(Array.isArray(M)){let D=0;for(let tt=0;tt<M.length;tt++){let k=M[tt],st=C(k,!0);m(k,N.__data,D),D+=st.storage/Float32Array.BYTES_PER_ELEMENT}}else m(M,N.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,N.__data)}}function m(N,O,I){typeof N=="number"||typeof N=="boolean"?O[I]=N:N.isMatrix3?(O[I]=N.elements[0],O[I+1]=N.elements[1],O[I+2]=N.elements[2],O[I+3]=0,O[I+4]=N.elements[3],O[I+5]=N.elements[4],O[I+6]=N.elements[5],O[I+7]=0,O[I+8]=N.elements[6],O[I+9]=N.elements[7],O[I+10]=N.elements[8],O[I+11]=0):ArrayBuffer.isView(N)?O.set(N.subarray(0,O.length-I),I):N.toArray(O,I)}function x(N,O,I,z){let A=N.value,M=O+"_"+I;if(Array.isArray(A)){z[M]===void 0&&(z[M]=[]);let D=z[M],tt=!1;for(let k=0;k<A.length;k++)g(A[k],D,k)===!0&&(tt=!0);return tt}return g(A,z,M)}function g(N,O,I){if(O[I]===void 0)return typeof N=="number"||typeof N=="boolean"?O[I]=N:ArrayBuffer.isView(N)?O[I]=N.slice():O[I]=N.clone(),!0;{let z=O[I];if(typeof N=="number"||typeof N=="boolean"){if(z!==N)return O[I]=N,!0}else{if(ArrayBuffer.isView(N))return!0;if(z.equals(N)===!1)return z.copy(N),!0}}return!1}function S(N){let O=N.uniforms,I=0,z=16;for(let M=0,D=O.length;M<D;M++){let tt=Array.isArray(O[M])?O[M]:[O[M]];for(let k=0,st=tt.length;k<st;k++){let ct=tt[k],et=Array.isArray(ct.value)?ct.value:[ct.value],ft=Array.isArray(O[M])||Array.isArray(ct.value),vt=I;for(let gt=0,kt=et.length;gt<kt;gt++){let bt=et[gt],xt=C(bt,ft),ne=I%z,ge=ne%xt.boundary,Ge=ne+ge;I+=ge,Ge!==0&&z-Ge<xt.storage&&(I+=z-Ge),gt===0&&(vt=I),I+=xt.storage}let Nt=ct.type==="int"?Int32Array:ct.type==="uint"?Uint32Array:Float32Array;ct.__data=new Nt((I-vt)/Float32Array.BYTES_PER_ELEMENT),ct.__offset=vt}}let A=I%z;return A>0&&(I+=z-A),N.__size=I,N.__cache={},this}function C(N,O){let I={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(I.boundary=4,I.storage=4):N.isVector2?(I.boundary=8,I.storage=8):N.isVector3||N.isColor?(I.boundary=16,I.storage=12):N.isVector4?(I.boundary=16,I.storage=16):N.isMatrix3?(I.boundary=16,I.storage=48):N.isMatrix4?(I.boundary=16,I.storage=64):N.isTexture?en("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(N)?(I.boundary=16,I.storage=N.byteLength):en("WebGLRenderer: Unsupported uniform value type.",N),O===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function y(N){let O=N.target;O.removeEventListener("dispose",y),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function v(){for(let N in s)i.deleteBuffer(s[N]);s={},r={}}return{bind:a,update:o,dispose:v}}var hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xs=null;function uy(){return Xs===null&&(Xs=new Vr(hy,16,16,Rr,As),Xs.name="DFG_LUT",Xs.minFilter=Ui,Xs.magFilter=Ui,Xs.wrapS=$i,Xs.wrapT=$i,Xs.generateMipmaps=!1,Xs.needsUpdate=!0),Xs}var Lh=class{constructor(t={}){let{canvas:e=tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:x=!1,outputBufferType:g=Ji}=t;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=a;let C=g,y=new Set([$c,Zc,Yc]),v=new Set([Ji,Ts,Ya,Kr,Wc,Xc]),N=new Uint32Array(4),O=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},z=null,A=null,M=[],D=[],tt=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,st=!1,ct=null,et=null,ft=null,vt=null;this._outputColorSpace=ti;let Nt=0,gt=0,kt=null,bt=-1,xt=null,ne=new $n,ge=new $n,Ge=null,Tt=new mn(0),Qt=0,ye=e.width,we=e.height,de=1,Ve=null,qn=null,Pe=new $n(0,0,ye,we),fn=new $n(0,0,ye,we),yn=!1,Bt=new vr,ee=new yc,Kt=!1,Te=!1,le=new on,qe=new ot,ze=new $n,vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wn=!1;function Ln(){return kt===null?de:1}let Q=n;function li(R,Z){return e.getContext(R,Z)}let xn,Xe,oe,ri,Ye,je,F,E,dt,Wt,Ot,ie,jt,Ct,Ft,ce,pe,q,At,Lt,qt,se,$t;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",nn,!1),e.addEventListener("webglcontextrestored",Ae,!1),e.addEventListener("webglcontextcreationerror",xe,!1),Q===null){let Z="webgl2";if(Q=li(Z,R),Q===null)throw li(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(R){throw e.removeEventListener("webglcontextlost",nn,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",xe,!1),Ke("WebGLRenderer: "+R.message),R}function Ee(){xn=new S_(Q),xn.init(),qt=new sy(Q,xn),Xe=new u_(Q,xn,t,qt),oe=new ny(Q,xn),Xe.reversedDepthBuffer&&x&&oe.buffers.depth.setReversed(!0),et=Q.createFramebuffer(),ft=Q.createFramebuffer(),vt=Q.createFramebuffer(),ri=new T_(Q),Ye=new V1,je=new iy(Q,xn,oe,Ye,Xe,qt,ri),F=new M_(k),E=new wm(Q),se=new c_(Q,E),dt=new b_(Q,E,ri,se),Wt=new E_(Q,dt,E,se,ri),q=new A_(Q,Xe,je),Ft=new f_(Ye),Ot=new G1(k,F,xn,Xe,se,Ft),ie=new ly(k,Ye),jt=new W1,Ct=new J1(xn),pe=new l_(k,F,oe,Wt,S,c),ce=new ey(k,Wt,Xe),$t=new cy(Q,ri,Xe,oe),At=new h_(Q,xn,ri),Lt=new w_(Q,xn,ri),ri.programs=Ot.programs,k.capabilities=Xe,k.extensions=xn,k.properties=Ye,k.renderLists=jt,k.shadowMap=ce,k.state=oe,k.info=ri}C!==Ji&&(tt=new C_(C,e.width,e.height,o,s,r));let Xt=new _f(k,Q);this.xr=Xt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let R=xn.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=xn.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(R){R===void 0||R===de||(de=R,this.setSize(ye,we,!1))},this.getSize=function(R){return R.set(ye,we)},this.setSize=function(R,Z,Et=!0){if(Xt.isPresenting){en("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=R,we=Z,e.width=Math.floor(R*de),e.height=Math.floor(Z*de),Et===!0&&(e.style.width=R+"px",e.style.height=Z+"px"),tt!==null&&tt.setSize(e.width,e.height),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(ye*de,we*de).floor()},this.setDrawingBufferSize=function(R,Z,Et){ye=R,we=Z,de=Et,e.width=Math.floor(R*Et),e.height=Math.floor(Z*Et),tt!==null&&tt.setSize(e.width,e.height),this.setViewport(0,0,R,Z)},this.setEffects=function(R){if(C===Ji){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Z=0;Z<R.length;Z++)if(R[Z].isOutputPass===!0){en("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}tt.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ne)},this.getViewport=function(R){return R.copy(Pe)},this.setViewport=function(R,Z,Et,pt){R.isVector4?Pe.set(R.x,R.y,R.z,R.w):Pe.set(R,Z,Et,pt),oe.viewport(ne.copy(Pe).multiplyScalar(Ln()).round())},this.getScissor=function(R){return R.copy(fn)},this.setScissor=function(R,Z,Et,pt){R.isVector4?fn.set(R.x,R.y,R.z,R.w):fn.set(R,Z,Et,pt),oe.scissor(ge.copy(fn).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return yn},this.setScissorTest=function(R){oe.setScissorTest(yn=R)},this.setOpaqueSort=function(R){Ve=R},this.setTransparentSort=function(R){qn=R},this.getClearColor=function(R){return R.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(R=!0,Z=!0,Et=!0){let pt=0;if(R){let _t=!1;if(kt!==null){let re=kt.texture.format;_t=y.has(re)}if(_t){let re=kt.texture.type,Ie=v.has(re),he=pe.getClearColor(),ve=pe.getClearAlpha(),ke=he.r,Qe=he.g,Tn=he.b;Ie?(N[0]=ke,N[1]=Qe,N[2]=Tn,N[3]=ve,Q.clearBufferuiv(Q.COLOR,0,N)):(O[0]=ke,O[1]=Qe,O[2]=Tn,O[3]=ve,Q.clearBufferiv(Q.COLOR,0,O))}else pt|=Q.COLOR_BUFFER_BIT}Z&&(pt|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Et&&(pt|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),pt!==0&&Q.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),ct=R},this.dispose=function(){e.removeEventListener("webglcontextlost",nn,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",xe,!1),tt!==null&&tt.dispose(),pe.dispose(),jt.dispose(),Ct.dispose(),je.dispose(),Ye.dispose(),F.dispose(),Wt.dispose(),dt.dispose(),se.dispose(),$t.dispose(),Ot.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",Uh),Xt.removeEventListener("sessionend",fl),Rs.stop()};function nn(R){R.preventDefault(),To("WebGLRenderer: Context Lost."),st=!0}function Ae(){To("WebGLRenderer: Context Restored."),st=!1;let R=ri.autoReset,Z=ce.enabled,Et=ce.autoUpdate,pt=ce.needsUpdate,_t=ce.type;Ee(),ri.autoReset=R,ce.enabled=Z,ce.autoUpdate=Et,ce.needsUpdate=pt,ce.type=_t}function xe(R){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function dn(R){let Z=R.target;Z.removeEventListener("dispose",dn),Je(Z)}function Je(R){Ri(R),Ye.remove(R)}function Ri(R){let Z=Ye.get(R).programs;Z!==void 0&&(Z.forEach(function(Et){Ot.releaseProgram(Et)}),(R.isShaderMaterial||R.isNodeMaterial)&&Ot.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,Et,pt,_t,re){Z===null&&(Z=vn);let Ie=_t.isMesh&&_t.matrixWorld.determinantAffine()<0,he=ea(R,Z,Et,pt,_t);oe.setMaterial(pt,Ie);let ve=Et.index,ke=1;if(pt.wireframe===!0){if(ve=dt.getWireframeAttribute(Et),ve===void 0)return;ke=2}let Qe=Et.drawRange,Tn=Et.attributes.position,Fe=Qe.start*ke,Mn=(Qe.start+Qe.count)*ke;re!==null&&(Fe=Math.max(Fe,re.start*ke),Mn=Math.min(Mn,(re.start+re.count)*ke)),ve!==null?(Fe=Math.max(Fe,0),Mn=Math.min(Mn,ve.count)):Tn!=null&&(Fe=Math.max(Fe,0),Mn=Math.min(Mn,Tn.count));let ni=Mn-Fe;if(ni<0||ni===1/0)return;se.setup(_t,pt,he,Et,ve);let Jn,Yn=At;if(ve!==null&&(Jn=E.get(ve),Yn=Lt,Yn.setIndex(Jn)),_t.isMesh)pt.wireframe===!0?(oe.setLineWidth(pt.wireframeLinewidth*Ln()),Yn.setMode(Q.LINES)):Yn.setMode(Q.TRIANGLES);else if(_t.isLine){let Pi=pt.linewidth;Pi===void 0&&(Pi=1),oe.setLineWidth(Pi*Ln()),_t.isLineSegments?Yn.setMode(Q.LINES):_t.isLineLoop?Yn.setMode(Q.LINE_LOOP):Yn.setMode(Q.LINE_STRIP)}else _t.isPoints?Yn.setMode(Q.POINTS):_t.isSprite&&Yn.setMode(Q.TRIANGLES);if(_t.isBatchedMesh)if(xn.get("WEBGL_multi_draw"))Yn.renderMultiDraw(_t._multiDrawStarts,_t._multiDrawCounts,_t._multiDrawCount);else{let Pi=_t._multiDrawStarts,Le=_t._multiDrawCounts,Ni=_t._multiDrawCount,On=ve?E.get(ve).bytesPerElement:1,Ps=Ye.get(pt).currentProgram.getUniforms();for(let ai=0;ai<Ni;ai++)Ps.setValue(Q,"_gl_DrawID",ai),Yn.render(Pi[ai]/On,Le[ai])}else if(_t.isInstancedMesh)Yn.renderInstances(Fe,ni,_t.count);else if(Et.isInstancedBufferGeometry){let Pi=Et._maxInstanceCount!==void 0?Et._maxInstanceCount:1/0,Le=Math.min(Et.instanceCount,Pi);Yn.renderInstances(Fe,ni,Le)}else Yn.render(Fe,ni)};function hr(R,Z,Et,pt){ct!==null&&R.isNodeMaterial&&ct.setObject(pt,R),Kt===!0&&Ft.setState(R,Et,!1),R.transparent===!0&&R.side===Ti&&R.forceSinglePass===!1?(R.side=Fi,R.needsUpdate=!0,Cs(R,Z,pt),R.side=Ar,R.needsUpdate=!0,Cs(R,Z,pt),R.side=Ti):Cs(R,Z,pt)}this.compile=function(R,Z,Et=null){Et===null&&(Et=R),ct!==null&&ct.renderStart(R,Z,Et),A=Ct.get(Et),A.init(Z),D.push(A),Et.traverseVisible(function(_t){_t.isLight&&_t.layers.test(Z.layers)&&(A.pushLight(_t),_t.castShadow&&A.pushShadow(_t))}),R!==Et&&R.traverseVisible(function(_t){_t.isLight&&_t.layers.test(Z.layers)&&(A.pushLight(_t),_t.castShadow&&A.pushShadow(_t))}),A.setupLights(),ct!==null&&ct.updateLights(A.state.lightsArray),Te=this.localClippingEnabled,Kt=Ft.init(this.clippingPlanes,Te),Kt===!0&&Ft.setGlobalState(this.clippingPlanes,Z),ct!==null&&ce.render(A.state.shadowsArray,Et,Z);let pt=new Set;return R.traverse(function(_t){if(!(_t.isMesh||_t.isPoints||_t.isLine||_t.isSprite))return;let re=_t.material;if(re)if(Array.isArray(re))for(let Ie=0;Ie<re.length;Ie++){let he=re[Ie];hr(he,Et,Z,_t),pt.add(he)}else hr(re,Et,Z,_t),pt.add(re)}),A=D.pop(),ct!==null&&ct.renderEnd(),pt},this.compileAsync=function(R,Z,Et=null){let pt=this.compile(R,Z,Et);return new Promise(_t=>{function re(){if(pt.forEach(function(Ie){let ve=Ye.get(Ie).currentProgram;(ve===void 0||ve.isReady())&&pt.delete(Ie)}),pt.size===0){_t(R);return}setTimeout(re,10)}xn.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Ci=null;function as(R){Ci&&Ci(R)}function Uh(){Rs.stop()}function fl(){Rs.start()}let Rs=new Fp;Rs.setAnimationLoop(as),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(R){Ci=R,Xt.setAnimationLoop(R),R===null?Rs.stop():Rs.start()},Xt.addEventListener("sessionstart",Uh),Xt.addEventListener("sessionend",fl),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(st===!0)return;ct!==null&&ct.renderStart(R,Z);let Et=Xt.enabled===!0&&Xt.isPresenting===!0,pt=tt!==null&&(kt===null||Et)&&tt.begin(k,kt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(tt===null||tt.isCompositing()===!1)&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(Z),Z=Xt.getCamera()),R.isScene===!0&&R.onBeforeRender(k,R,Z,kt),A=Ct.get(R,D.length),A.init(Z),A.state.textureUnits=je.getTextureUnits(),D.push(A),le.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?ee.setFromArrayCamera(Z):Bt.setFromProjectionMatrix(le,hs,Z.reversedDepth),Te=this.localClippingEnabled,Kt=Ft.init(this.clippingPlanes,Te),z=jt.get(R,M.length),z.init(),M.push(z),this.info.render.frame++,Xt.enabled===!0&&Xt.isPresenting===!0){let Ie=k.xr.getDepthSensingMesh();Ie!==null&&jr(Ie,Z,-1/0,k.sortObjects)}jr(R,Z,0,k.sortObjects),z.finish(),ct!==null&&ct.updateLights(A.state.lightsArray),k.sortObjects===!0&&z.sort(Ve,qn),wn=Xt.enabled===!1||Xt.isPresenting===!1||Xt.hasDepthSensing()===!1,wn&&pe.addToRenderList(z,R),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&Ft.beginShadows();let _t=A.state.shadowsArray;if(ce.render(_t,R,Z),Kt===!0&&Ft.endShadows(),(pt&&tt.hasRenderPass())===!1){let Ie=z.opaque,he=z.transmissive;if(A.setupLights(),Z.isArrayCamera){let ve=Z.cameras;if(he.length>0)for(let ke=0,Qe=ve.length;ke<Qe;ke++){let Tn=ve[ke];Ys(Ie,he,R,Tn)}wn&&pe.render(R);for(let ke=0,Qe=ve.length;ke<Qe;ke++){let Tn=ve[ke];ja(z,R,Tn,Tn.viewport)}}else he.length>0&&Ys(Ie,he,R,Z),wn&&pe.render(R),ja(z,R,Z)}kt!==null&&gt===0&&(je.updateMultisampleRenderTarget(kt),je.updateRenderTargetMipmap(kt)),pt&&tt.end(k),R.isScene===!0&&R.onAfterRender(k,R,Z),se.resetDefaultState(),bt=-1,xt=null,D.pop(),D.length>0?(A=D[D.length-1],je.setTextureUnits(A.state.textureUnits),Kt===!0&&Ft.setGlobalState(k.clippingPlanes,A.state.camera)):A=null,M.pop(),M.length>0?z=M[M.length-1]:z=null,ct!==null&&ct.renderEnd()};function jr(R,Z,Et,pt){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)Et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)A.pushLight(R),R.castShadow&&A.pushShadow(R);else if(R.isSprite){let Ie=Z.isArrayCamera?ee:Bt;if(!R.frustumCulled||R.intersectsFrustum(Ie)){pt&&ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(le);let he=Wt.update(R),ve=R.material;ve.visible&&z.push(R,he,ve,Et,ze.z,null,Z)}}else if(R.isMesh||R.isLine||R.isPoints){let Ie=Z.isArrayCamera?ee:Bt;if(!R.frustumCulled||R.intersectsFrustum(Ie)){let he=Wt.update(R),ve=R.material;if(pt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ze.copy(R.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),ze.copy(he.boundingSphere.center)),ze.applyMatrix4(R.matrixWorld).applyMatrix4(le)),Array.isArray(ve)){let ke=he.groups;for(let Qe=0,Tn=ke.length;Qe<Tn;Qe++){let Fe=ke[Qe],Mn=ve[Fe.materialIndex];Mn&&Mn.visible&&z.push(R,he,Mn,Et,ze.z,Fe,Z)}}else ve.visible&&z.push(R,he,ve,Et,ze.z,null,Z)}}}let re=R.children;for(let Ie=0,he=re.length;Ie<he;Ie++)jr(re[Ie],Z,Et,pt)}function ja(R,Z,Et,pt){let{opaque:_t,transmissive:re,transparent:Ie}=R;A.setupLightsView(Et),Kt===!0&&Ft.setGlobalState(k.clippingPlanes,Et),pt&&oe.viewport(ne.copy(pt)),_t.length>0&&ta(_t,Z,Et),re.length>0&&ta(re,Z,Et),Ie.length>0&&ta(Ie,Z,Et),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Ys(R,Z,Et,pt){if((Et.isScene===!0?Et.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[pt.id]===void 0){let Fe=xn.has("EXT_color_buffer_half_float")||xn.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[pt.id]=new ns(1,1,{generateMipmaps:!0,type:Fe?As:Ji,minFilter:Jr,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Un.workingColorSpace})}let re=A.state.transmissionRenderTarget[pt.id],Ie=pt.viewport||ne;re.setSize(Ie.z*k.transmissionResolutionScale,Ie.w*k.transmissionResolutionScale);let he=k.getRenderTarget(),ve=k.getActiveCubeFace(),ke=k.getActiveMipmapLevel();k.setRenderTarget(re),k.getClearColor(Tt),Qt=k.getClearAlpha(),Qt<1&&k.setClearColor(16777215,.5),k.clear(),wn&&pe.render(Et);let Qe=k.toneMapping;k.toneMapping=Hs;let Tn=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),A.setupLightsView(pt),Kt===!0&&Ft.setGlobalState(k.clippingPlanes,pt),ta(R,Et,pt),je.updateMultisampleRenderTarget(re),je.updateRenderTargetMipmap(re),xn.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Mn=0,ni=Z.length;Mn<ni;Mn++){let Jn=Z[Mn],{object:Yn,geometry:Pi,material:Le,group:Ni}=Jn;if(Le.side===Ti&&Yn.layers.test(pt.layers)){let On=Le.side;Le.side=Fi,Le.needsUpdate=!0,to(Yn,Et,pt,Pi,Le,Ni),Le.side=On,Le.needsUpdate=!0,Fe=!0}}Fe===!0&&(je.updateMultisampleRenderTarget(re),je.updateRenderTargetMipmap(re))}k.setRenderTarget(he,ve,ke),k.setClearColor(Tt,Qt),Tn!==void 0&&(pt.viewport=Tn),k.toneMapping=Qe}function ta(R,Z,Et){let pt=Z.isScene===!0?Z.overrideMaterial:null;for(let _t=0,re=R.length;_t<re;_t++){let Ie=R[_t],{object:he,geometry:ve,group:ke}=Ie,Qe=Ie.material;Qe.allowOverride===!0&&pt!==null&&(Qe=pt),he.layers.test(Et.layers)&&to(he,Z,Et,ve,Qe,ke)}}function to(R,Z,Et,pt,_t,re){ct!==null&&_t.isNodeMaterial&&ct.setObject(R,_t),R.onBeforeRender(k,Z,Et,pt,_t,re),R.modelViewMatrix.multiplyMatrices(Et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),_t.onBeforeRender(k,Z,Et,pt,R,re),_t.transparent===!0&&_t.side===Ti&&_t.forceSinglePass===!1?(_t.side=Fi,_t.needsUpdate=!0,k.renderBufferDirect(Et,Z,pt,_t,R,re),_t.side=Ar,_t.needsUpdate=!0,k.renderBufferDirect(Et,Z,pt,_t,R,re),_t.side=Ti):k.renderBufferDirect(Et,Z,pt,_t,R,re),R.onAfterRender(k,Z,Et,pt,_t,re)}function eo(R){let Z=0;for(let Et of R)Et.texture!==null&&Z++;return Z}function Cs(R,Z,Et){Z.isScene!==!0&&(Z=vn);let pt=Ye.get(R),_t=A.state.lights,re=A.state.shadowsArray,Ie=_t.state.version,he=Ot.getParameters(R,_t.state,re,Z,Et,A.state.lightProbeGridArray),ve=Ot.getProgramCacheKey(he),ke=pt.programs;pt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Z.environment:null,pt.fog=Z.fog;let Qe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;pt.envMap=F.get(R.envMap||pt.environment,Qe),pt.envMapRotation=pt.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,ke===void 0&&(R.addEventListener("dispose",dn),ke=new Map,pt.programs=ke,pt.programVariants=new Map);let Tn=ke.get(ve);if(Tn!==void 0){if(pt.currentProgram===Tn&&pt.lightsStateVersion===Ie)return io(R,he),Tn}else he.uniforms=Ot.getUniforms(R),ct!==null&&R.isNodeMaterial&&ct.build(R,Et,he),R.onBeforeCompile(he,k),Tn=Ot.acquireProgram(he,ve),ke.set(ve,Tn),pt.uniforms=he.uniforms;let Fe=pt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=Ft.uniform),io(R,he),pt.needsLights=Oh(R),pt.lightsStateVersion=Ie,pt.needsLights&&(Fe.ambientLightColor.value=_t.state.ambient,Fe.sunLights.value=_t.state.sun,Fe.sunLightShadows.value=_t.state.sunShadow,Fe.directionalLights.value=_t.state.directional,Fe.directionalLightShadows.value=_t.state.directionalShadow,Fe.spotLights.value=_t.state.spot,Fe.spotLightShadows.value=_t.state.spotShadow,Fe.rectAreaLights.value=_t.state.rectArea,Fe.ltc_1.value=_t.state.rectAreaLTC1,Fe.ltc_2.value=_t.state.rectAreaLTC2,Fe.pointLights.value=_t.state.point,Fe.pointLightShadows.value=_t.state.pointShadow,Fe.hemisphereLights.value=_t.state.hemi,Fe.sunShadowMatrix.value=_t.state.sunShadowMatrix,Fe.sunShadowCascade.value=_t.state.sunShadowCascade,Fe.directionalShadowMatrix.value=_t.state.directionalShadowMatrix,Fe.spotLightMatrix.value=_t.state.spotLightMatrix,Fe.spotLightMap.value=_t.state.spotLightMap,Fe.pointShadowMatrix.value=_t.state.pointShadowMatrix),pt.numLightProbeGrids=eo(A.state.lightProbeGridArray),pt.currentProgram=Tn,pt.uniformsList=null,Tn}function Fh(R,Z,Et,pt,_t){let re=Ye.get(R),Ie=re.currentProgram.id+","+pt+","+_t,he=re.programVariants.get(Ie);return he===void 0?(he=Cs(R,Z,Et),re.programVariants.set(Ie,he)):(re.currentProgram=he,re.uniformsList=null,re.outputColorSpace=pt,re.toneMapping=_t),he}function no(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=Za.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function io(R,Z){let Et=Ye.get(R);Et.outputColorSpace=Z.outputColorSpace,Et.batching=Z.batching,Et.batchingColor=Z.batchingColor,Et.instancing=Z.instancing,Et.instancingColor=Z.instancingColor,Et.instancingMorph=Z.instancingMorph,Et.skinning=Z.skinning,Et.morphTargets=Z.morphTargets,Et.morphNormals=Z.morphNormals,Et.morphColors=Z.morphColors,Et.morphTargetsCount=Z.morphTargetsCount,Et.numClippingPlanes=Z.numClippingPlanes,Et.numIntersection=Z.numClipIntersection,Et.vertexAlphas=Z.vertexAlphas,Et.vertexTangents=Z.vertexTangents,Et.toneMapping=Z.toneMapping}function ea(R,Z,Et,pt,_t){Z.isScene!==!0&&(Z=vn),je.resetTextureUnits();let re=Z.fog,Ie=pt.isMeshStandardMaterial||pt.isMeshLambertMaterial||pt.isMeshPhongMaterial?Z.environment:null,he=kt===null?k.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:Un.workingColorSpace,ve=pt.isMeshStandardMaterial||pt.isMeshLambertMaterial&&!pt.envMap||pt.isMeshPhongMaterial&&!pt.envMap,ke=F.get(pt.envMap||Ie,ve),Qe=pt.vertexColors===!0&&!!Et.attributes.color&&Et.attributes.color.itemSize===4,Tn=!!Et.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),Fe=!!Et.morphAttributes.position,Mn=!!Et.morphAttributes.normal,ni=!!Et.morphAttributes.color,Jn=Hs;pt.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(Jn=k.toneMapping);let Yn=Et.morphAttributes.position||Et.morphAttributes.normal||Et.morphAttributes.color,Pi=Yn!==void 0?Yn.length:0,Le=Ye.get(pt),Ni=A.state.lights;if(Kt===!0&&(Te===!0||R!==xt)){let Kn=R===xt&&pt.id===bt;Ft.setState(pt,R,Kn)}let On=!1,Ps=!1;pt.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Ni.state.version||_t.isBatchedMesh&&Le.batching===!1||!_t.isBatchedMesh&&Le.batching===!0||_t.isBatchedMesh&&Le.batchingColor===!0&&_t._colorsTexture===null||_t.isBatchedMesh&&Le.batchingColor===!1&&_t._colorsTexture!==null||_t.isInstancedMesh&&Le.instancing===!1||!_t.isInstancedMesh&&Le.instancing===!0||_t.isSkinnedMesh&&Le.skinning===!1||!_t.isSkinnedMesh&&Le.skinning===!0||_t.isInstancedMesh&&Le.instancingColor===!0&&_t.instanceColor===null||_t.isInstancedMesh&&Le.instancingColor===!1&&_t.instanceColor!==null||_t.isInstancedMesh&&Le.instancingMorph===!0&&_t.morphTexture===null||_t.isInstancedMesh&&Le.instancingMorph===!1&&_t.morphTexture!==null||Le.envMap!==ke||pt.fog===!0&&Le.fog!==re||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Ft.numPlanes||Le.numIntersection!==Ft.numIntersection)||Le.vertexAlphas!==Qe||Le.vertexTangents!==Tn||Le.morphTargets!==Fe||Le.morphNormals!==Mn||Le.morphColors!==ni||Le.morphTargetsCount!==Pi||Le.numLightProbeGrids!==eo(A.state.lightProbeGridArray)?On=!0:(Le.outputColorSpace!==he||Le.toneMapping!==Jn)&&(Ps=!0):(On=!0,Le.__version=pt.version);let ai=Le.currentProgram;(On===!0||Ps===!0)&&(ai=Ps===!0?Fh(pt,Z,_t,he,Jn):Cs(pt,Z,_t),ct&&pt.isNodeMaterial&&ct.onUpdateProgram(pt,ai,Le));let Pr=!1,ms=!1,Zs=!1,Cn=ai.getUniforms(),ii=Le.uniforms;if(oe.useProgram(ai.program)&&(Pr=!0,ms=!0,Zs=!0),pt.id!==bt&&(bt=pt.id,ms=!0),Pr||xt!==R){oe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Cn.setValue(Q,"projectionMatrix",R.projectionMatrix),Cn.setValue(Q,"viewMatrix",R.matrixWorldInverse);let ci=Cn.map.cameraPosition;ci!==void 0&&ci.setValue(Q,qe.setFromMatrixPosition(R.matrixWorld)),Xe.logarithmicDepthBuffer&&Cn.setValue(Q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&Cn.setValue(Q,"isOrthographic",R.isOrthographicCamera===!0),xt!==R&&(xt=R,ms=!0,Zs=!0)}if(Le.needsLights&&(Ni.state.sunShadowMap.length>0&&Cn.setValue(Q,"sunShadowMap",Ni.state.sunShadowMap,je),Ni.state.directionalShadowMap.length>0&&Cn.setValue(Q,"directionalShadowMap",Ni.state.directionalShadowMap,je),Ni.state.spotShadowMap.length>0&&Cn.setValue(Q,"spotShadowMap",Ni.state.spotShadowMap,je),Ni.state.pointShadowMap.length>0&&Cn.setValue(Q,"pointShadowMap",Ni.state.pointShadowMap,je)),_t.isSkinnedMesh){Cn.setOptional(Q,_t,"bindMatrix"),Cn.setOptional(Q,_t,"bindMatrixInverse");let Kn=_t.skeleton;Kn&&(Kn.boneTexture===null&&Kn.computeBoneTexture(),Cn.setValue(Q,"boneTexture",Kn.boneTexture,je))}_t.isBatchedMesh&&(Cn.setOptional(Q,_t,"batchingTexture"),Cn.setValue(Q,"batchingTexture",_t._matricesTexture,je),Cn.setOptional(Q,_t,"batchingIdTexture"),Cn.setValue(Q,"batchingIdTexture",_t._indirectTexture,je),Cn.setOptional(Q,_t,"batchingColorTexture"),_t._colorsTexture!==null&&Cn.setValue(Q,"batchingColorTexture",_t._colorsTexture,je));let Zi=Et.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&q.update(_t,Et,ai),(ms||Le.receiveShadow!==_t.receiveShadow)&&(Le.receiveShadow=_t.receiveShadow,Cn.setValue(Q,"receiveShadow",_t.receiveShadow)),(pt.isMeshStandardMaterial||pt.isMeshLambertMaterial||pt.isMeshPhongMaterial)&&pt.envMap===null&&Z.environment!==null&&(ii.envMapIntensity.value=Z.environmentIntensity),ii.dfgLUT!==void 0&&(ii.dfgLUT.value=uy()),ms){if(Cn.setValue(Q,"toneMappingExposure",k.toneMappingExposure),Le.needsLights&&dl(ii,Zs),re&&pt.fog===!0&&ie.refreshFogUniforms(ii,re),ie.refreshMaterialUniforms(ii,pt,de,we,A.state.transmissionRenderTarget[R.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Kn=I,ci=0;for(let os of A.state.lightProbeGridArray)os.texture!==null&&(Kn.textures[ci]=os.texture,Kn.min[ci]=os.boundingBox.min,Kn.max[ci]=os.boundingBox.max,Kn.resolution[ci]=os.resolution,Kn.intensity[ci]=os.intensity,ci++);for(let os in Kn)Kn[os].length=ci;ii.probesSH.value=Kn.textures,ii.probesMin.value=Kn.min,ii.probesMax.value=Kn.max,ii.probesResolution.value=Kn.resolution,ii.probesIntensity.value=Kn.intensity}Za.upload(Q,no(Le),ii,je)}if(pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(Za.upload(Q,no(Le),ii,je),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&Cn.setValue(Q,"center",_t.center),Cn.setValue(Q,"modelViewMatrix",_t.modelViewMatrix),Cn.setValue(Q,"normalMatrix",_t.normalMatrix),Cn.setValue(Q,"modelMatrix",_t.matrixWorld),pt.uniformsGroups!==void 0){let Kn=pt.uniformsGroups;for(let ci=0,os=Kn.length;ci<os;ci++){let na=Kn[ci];$t.update(na,ai),$t.bind(na,ai)}}return ai}function dl(R,Z){R.ambientLightColor.needsUpdate=Z,R.sunLights.needsUpdate=Z,R.sunLightShadows.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function Oh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Nt},this.getActiveMipmapLevel=function(){return gt},this.getRenderTarget=function(){return kt},this.setRenderTargetTextures=function(R,Z,Et){let pt=Ye.get(R);pt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,pt.__autoAllocateDepthBuffer===!1&&(pt.__useRenderToTexture=!1),Ye.get(R.texture).__webglTexture=Z,Ye.get(R.depthTexture).__webglTexture=pt.__autoAllocateDepthBuffer?void 0:Et,pt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Z){let Et=Ye.get(R);Et.__webglFramebuffer=Z,Et.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,Et=0){kt=R,Nt=Z,gt=Et;let pt=null,_t=!1,re=!1;if(R){let he=Ye.get(R);if(he.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(Q.FRAMEBUFFER,he.__webglFramebuffer),ne.copy(R.viewport),ge.copy(R.scissor),Ge=R.scissorTest,oe.viewport(ne),oe.scissor(ge),oe.setScissorTest(Ge),bt=-1;return}else if(he.__webglFramebuffer===void 0)je.setupRenderTarget(R);else if(he.__hasExternalTextures)je.rebindTextures(R,Ye.get(R.texture).__webglTexture,Ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Qe=R.depthTexture;if(he.__boundDepthTexture!==Qe){if(Qe!==null&&Ye.has(Qe)&&(R.width!==Qe.image.width||R.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(R)}}let ve=R.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(re=!0);let ke=Ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ke[Z])?pt=ke[Z][Et]:pt=ke[Z],_t=!0):R.samples>0&&je.useMultisampledRTT(R)===!1?pt=Ye.get(R).__webglMultisampledFramebuffer:Array.isArray(ke)?pt=ke[Et]:pt=ke,ne.copy(R.viewport),ge.copy(R.scissor),Ge=R.scissorTest}else ne.copy(Pe).multiplyScalar(de).round(),ge.copy(fn).multiplyScalar(de).round(),Ge=yn;if(Et!==0&&(pt=et),oe.bindFramebuffer(Q.FRAMEBUFFER,pt)&&oe.drawBuffers(R,pt),oe.viewport(ne),oe.scissor(ge),oe.setScissorTest(Ge),_t){let he=Ye.get(R.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he.__webglTexture,Et)}else if(re){let he=Z;for(let ve=0;ve<R.textures.length;ve++){let ke=Ye.get(R.textures[ve]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+ve,ke.__webglTexture,Et,he)}}else if(R!==null&&Et!==0){let he=Ye.get(R.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,he.__webglTexture,Et)}bt=-1};function pl(R){let Z=Ye.get(R);return(Z.__readFormat!==R.format||Z.__readType!==R.type)&&(Z.__readFormat=R.format,Z.__readType=R.type,Z.__formatReadable=Xe.textureFormatReadable(R.format),Z.__typeReadable=Xe.textureTypeReadable(R.type)),Z}this.readRenderTargetPixels=function(R,Z,Et,pt,_t,re,Ie,he=0){if(!(R&&R.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(ve=ve[Ie]),Array.isArray(ve)&&(ve=ve[0]),ve){let ke=oe.getBoundFramebuffer(Q.READ_FRAMEBUFFER);oe.bindFramebuffer(Q.READ_FRAMEBUFFER,ve);try{let Qe=R.textures[he],Tn=Qe.format,Fe=Qe.type;R.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+he);let Mn=pl(Qe);if(Mn.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mn.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-pt&&Et>=0&&Et<=R.height-_t&&Q.readPixels(Z,Et,pt,_t,qt.convert(Tn),qt.convert(Fe),re)}finally{oe.bindFramebuffer(Q.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(R,Z,Et,pt,_t,re,Ie,he=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(ve=ve[Ie]),Array.isArray(ve)&&(ve=ve[0]),ve)if(Z>=0&&Z<=R.width-pt&&Et>=0&&Et<=R.height-_t){let ke=oe.getBoundFramebuffer(Q.READ_FRAMEBUFFER);oe.bindFramebuffer(Q.READ_FRAMEBUFFER,ve);let Qe=R.textures[he],Tn=Qe.format,Fe=Qe.type;R.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+he);let Mn=pl(Qe);if(Mn.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mn.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ni=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ni),Q.bufferData(Q.PIXEL_PACK_BUFFER,re.byteLength,Q.STREAM_READ),Q.readPixels(Z,Et,pt,_t,qt.convert(Tn),qt.convert(Fe),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(Q.READ_FRAMEBUFFER,ke);let Jn=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await np(Q,Jn,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ni),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,re),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(ni),Q.deleteSync(Jn),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Z=null,Et=0){let pt=Math.pow(2,-Et),_t=Math.floor(R.image.width*pt),re=Math.floor(R.image.height*pt),Ie=Z!==null?Z.x:0,he=Z!==null?Z.y:0;je.setTexture2D(R,0),oe.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,Et,0,0,Ie,he,_t,re),oe.unbindTexture()},this.copyTextureToTexture=function(R,Z,Et=null,pt=null,_t=0,re=0){let Ie,he,ve,ke,Qe,Tn,Fe,Mn,ni,Jn=R.isCompressedTexture?R.mipmaps[re]:R.image;if(Et!==null)Ie=Et.max.x-Et.min.x,he=Et.max.y-Et.min.y,ve=Et.isBox3?Et.max.z-Et.min.z:1,ke=Et.min.x,Qe=Et.min.y,Tn=Et.isBox3?Et.min.z:0;else{let Cn=Math.pow(2,-_t);Ie=Math.floor(R.width*Cn),he=Math.floor(R.height*Cn),R.isDataArrayTexture?ve=Jn.depth:R.isData3DTexture?ve=Math.floor(Jn.depth*Cn):ve=1,ke=0,Qe=0,Tn=0}pt!==null?(Fe=pt.x,Mn=pt.y,ni=pt.z):(Fe=0,Mn=0,ni=0);let Yn=qt.convert(Z.format),Pi=qt.convert(Z.type),Le;Z.isData3DTexture?(je.setTexture3D(Z,0),Le=Q.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(je.setTexture2DArray(Z,0),Le=Q.TEXTURE_2D_ARRAY):(je.setTexture2D(Z,0),Le=Q.TEXTURE_2D),oe.activeTexture(Q.TEXTURE0),oe.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,Z.flipY),oe.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),oe.pixelStorei(Q.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ni=oe.getParameter(Q.UNPACK_ROW_LENGTH),On=oe.getParameter(Q.UNPACK_IMAGE_HEIGHT),Ps=oe.getParameter(Q.UNPACK_SKIP_PIXELS),ai=oe.getParameter(Q.UNPACK_SKIP_ROWS),Pr=oe.getParameter(Q.UNPACK_SKIP_IMAGES);oe.pixelStorei(Q.UNPACK_ROW_LENGTH,Jn.width),oe.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Jn.height),oe.pixelStorei(Q.UNPACK_SKIP_PIXELS,ke),oe.pixelStorei(Q.UNPACK_SKIP_ROWS,Qe),oe.pixelStorei(Q.UNPACK_SKIP_IMAGES,Tn);let ms=R.isDataArrayTexture||R.isData3DTexture,Zs=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){let Cn=Ye.get(R),ii=Ye.get(Z),Zi=Ye.get(Cn.__renderTarget),Kn=Ye.get(ii.__renderTarget);oe.bindFramebuffer(Q.READ_FRAMEBUFFER,Zi.__webglFramebuffer),oe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let ci=0;ci<ve;ci++)ms&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ye.get(R).__webglTexture,_t,Tn+ci),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ye.get(Z).__webglTexture,re,ni+ci)),Q.blitFramebuffer(ke,Qe,ke+Ie,Qe+he,Fe,Mn,Fe+Ie,Mn+he,Q.DEPTH_BUFFER_BIT,Q.NEAREST);oe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),oe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(_t!==0||R.isRenderTargetTexture||Ye.has(R)){let Cn=Ye.get(R),ii=Ye.get(Z);oe.bindFramebuffer(Q.READ_FRAMEBUFFER,ft),oe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,vt);for(let Zi=0;Zi<ve;Zi++)ms?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Cn.__webglTexture,_t,Tn+Zi):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Cn.__webglTexture,_t),Zs?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ii.__webglTexture,re,ni+Zi):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,ii.__webglTexture,re),_t!==0?Q.blitFramebuffer(ke,Qe,ke+Ie,Qe+he,Fe,Mn,Fe+Ie,Mn+he,Q.COLOR_BUFFER_BIT,Q.NEAREST):Zs?Q.copyTexSubImage3D(Le,re,Fe,Mn,ni+Zi,ke,Qe,Ie,he):Q.copyTexSubImage2D(Le,re,Fe,Mn,ke,Qe,Ie,he);oe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),oe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Zs?R.isDataTexture||R.isData3DTexture?Q.texSubImage3D(Le,re,Fe,Mn,ni,Ie,he,ve,Yn,Pi,Jn.data):Z.isCompressedArrayTexture?Q.compressedTexSubImage3D(Le,re,Fe,Mn,ni,Jn.width,Jn.height,ve,Yn,Jn.data):Q.texSubImage3D(Le,re,Fe,Mn,ni,Ie,he,ve,Yn,Pi,Jn):R.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,re,Fe,Mn,Ie,he,Yn,Pi,Jn.data):R.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,re,Fe,Mn,Jn.width,Jn.height,Yn,Jn.data):Q.texSubImage2D(Q.TEXTURE_2D,re,Fe,Mn,Ie,he,Yn,Pi,Jn);oe.pixelStorei(Q.UNPACK_ROW_LENGTH,Ni),oe.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,On),oe.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ps),oe.pixelStorei(Q.UNPACK_SKIP_ROWS,ai),oe.pixelStorei(Q.UNPACK_SKIP_IMAGES,Pr),re===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&Q.generateMipmap(Le),oe.unbindTexture()},this.initRenderTarget=function(R){Ye.get(R).__webglFramebuffer===void 0&&je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?je.setTextureCube(R,0):R.isData3DTexture?je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?je.setTexture2DArray(R,0):je.setTexture2D(R,0),oe.unbindTexture()},this.resetState=function(){Nt=0,gt=0,kt=null,oe.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Un._getDrawingBufferColorSpace(t),e.unpackColorSpace=Un._getUnpackColorSpace()}};var Be=(i,t,e)=>new ot(i,t,e),cr=i=>()=>(i=i*16807%2147483647)/2147483647,Ki=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-2;s<i.length;r=s,s+=2)i[s+1]>e!=i[r+1]>e&&t<(i[r]-i[s])*(e-i[s+1])/(i[r+1]-i[s+1])+i[s]&&(n=!n);return n},dy=i=>{let t=0;for(let e=0;e<i.length;e+=2){let n=(e+2)%i.length;t+=i[e]*i[n+1]-i[n]*i[e+1]}return t/2},oi=(i,t,e)=>Math.max(t,Math.min(e,i));function Di(i,t,e,n=1,s=1){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new ki(r);return a.wrapS=a.wrapT=Gr,a.repeat.set(n,s),a.colorSpace=ti,a.anisotropy=8,a}var Qa=(i,t,e,n,s,r)=>{for(let a=0;a<n;a++){let o=r()>.5?255:0;i.fillStyle=`rgba(${o},${o},${o},${s*r()})`;let c=1+r()*3;i.fillRect(r()*t,r()*e,c,c)}};function py(){let i=cr(77);return{concrete:Di(256,256,(t,e,n)=>{t.fillStyle="#fff",t.fillRect(0,0,e,n);for(let s=0;s<26;s++){let r=i()*e,a=i()*n,o=30+i()*70,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,`rgba(90,95,92,${.05+i()*.07})`),c.addColorStop(1,"rgba(90,95,92,0)"),t.fillStyle=c,t.fillRect(0,0,e,n)}Qa(t,e,n,900,.07,i),t.strokeStyle="#0000001f",t.lineWidth=2,t.strokeRect(0,0,e,n),t.fillStyle="#0000002b";for(let s of[40,216])for(let r of[40,216])t.beginPath(),t.arc(s,r,3,0,7),t.fill()},1/3,1/3),paver:Di(256,256,(t,e,n)=>{for(let s=0;s<8;s++)for(let r=0;r<4;r++){let a=232+i()*23|0;t.fillStyle=`rgb(${a},${a-3},${a-8})`,t.fillRect(r*64+s%2*32,s*32,64,32),t.fillRect(r*64+s%2*32-256,s*32,64,32),t.strokeStyle="#00000022",t.strokeRect(r*64+s%2*32,s*32,64,32)}Qa(t,e,n,700,.06,i)},1/2.4,1/2.4),road:Di(512,512,(t,e,n)=>{t.fillStyle="#e6e6e6",t.fillRect(0,0,e,n);for(let s=0;s<26e3;s++){let r=i()>.5?255:0;t.fillStyle=`rgba(${r},${r},${r},${.1*i()})`,t.fillRect(i()*e,i()*n,2,2)}for(let s=0;s<14;s++){let r=i()*e,a=i()*n,o=40+i()*80,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(40,42,44,.07)"),c.addColorStop(1,"rgba(40,42,44,0)"),t.fillStyle=c,t.fillRect(0,0,e,n)}},1/4,1/4),grass:Di(512,512,(t,e,n)=>{t.fillStyle="#dfe6d2",t.fillRect(0,0,e,n);for(let s=0;s<15e3;s++){t.strokeStyle=`rgba(${i()>.5?"255,255,200":"20,50,10"},${i()*.22})`;let r=i()*e,a=i()*n;t.beginPath(),t.moveTo(r,a),t.lineTo(r+i()*5-2.5,a-6),t.stroke()}},1/4,1/4),tile:Di(128,128,(t,e,n)=>{for(let s=0;s<4;s++)for(let r=0;r<8;r++){let a=205+i()*50|0,o=t.createLinearGradient(r*16,0,r*16+16,0);o.addColorStop(0,`rgb(${a-70},${a-70},${a-70})`),o.addColorStop(.45,`rgb(${a},${a},${a})`),o.addColorStop(1,`rgb(${a-45},${a-45},${a-45})`),t.fillStyle=o,t.fillRect(r*16,s*32,16,32),t.fillStyle="#0000003a",t.fillRect(r*16,s*32+28,16,4)}},1/2.4,1/1.6),thatch:Di(128,128,(t,e,n)=>{t.fillStyle="#c9b48c",t.fillRect(0,0,e,n);for(let s=0;s<1600;s++){t.strokeStyle=`rgba(${i()>.5?"255,240,200":"70,50,25"},${i()*.4})`;let r=i()*e,a=i()*n;t.beginPath(),t.moveTo(r,a),t.lineTo(r+i()*4-2,a+14),t.stroke()}},4,1),tower:Di(256,256,(t,e,n)=>{t.fillStyle="#eceeed",t.fillRect(0,0,e,n);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=t.createLinearGradient(0,s*64,0,s*64+44);a.addColorStop(0,"#50687a"),a.addColorStop(1,i()>.7?"#8fa5b1":"#6d8798"),t.fillStyle=a,t.fillRect(r*64+8,s*64+12,48,40),t.fillStyle="#dfe2e1",t.fillRect(r*64+31,s*64+12,2,40),t.fillStyle="#c2c6c5",t.fillRect(r*64,s*64+56,64,5)}},1/12,1/12.4),raw:Di(512,512,(t,e,n)=>{t.fillStyle="#f4f3f0",t.fillRect(0,0,e,n);for(let s=0;s<60;s++){let r=i()*e,a=i()*n,o=25+i()*90,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,`rgba(${i()>.6?"255,255,255":"80,84,80"},${.04+i()*.08})`),c.addColorStop(1,"rgba(90,95,92,0)"),t.fillStyle=c,t.fillRect(r-o,a-o,o*2,o*2)}Qa(t,e,n,2600,.07,i),t.strokeStyle="#0000002e",t.lineWidth=2,t.strokeRect(0,0,e,n)},1/4,1/4),brick:Di(512,512,(t,e,n)=>{t.fillStyle="#8d8078",t.fillRect(0,0,e,n);let s=32,r=()=>{let a=i();return`rgb(${176+a*60|0},${120+a*42|0},${98+a*34|0})`};for(let a=-4;a<20;a++)for(let o=-4;o<20;o++){let c=((o+a)%4+4)%4;c===0?(t.fillStyle=r(),t.fillRect(o*s+1.5,a*s+1.5,s*2-3,s-3)):c===2&&(t.fillStyle=r(),t.fillRect(o*s+1.5,a*s+1.5,s-3,s*2-3))}Qa(t,e,n,2600,.12,i)},1/1.8,1/1.8),stone:Di(512,512,(t,e,n)=>{t.fillStyle="#77746a",t.fillRect(0,0,e,n);let s=[];for(let r=0;r<8;r++)for(let a=0;a<8;a++)s.push([(r+.5+(i()-.5)*.75)*64,(a+.5+(i()-.5)*.75)*64]);s.forEach(([r,a])=>{let o=185+i()*60|0,c=`rgb(${o},${o-6},${o-18})`,h=Array.from({length:8},(d,m)=>[Math.cos(m*.785)*(27+i()*7),Math.sin(m*.785)*(27+i()*7)]);for(let d of[-e,0,e])for(let m of[-n,0,n])t.fillStyle=c,t.beginPath(),h.forEach((x,g)=>g?t.lineTo(r+d+x[0],a+m+x[1]):t.moveTo(r+d+x[0],a+m+x[1])),t.fill()}),Qa(t,e,n,2600,.12,i)},1/3.2,1/3.2),cover:Di(512,512,(t,e,n)=>{t.fillStyle="#5d6b45",t.fillRect(0,0,e,n);for(let s=0;s<5200;s++){let r=i()*e,a=i()*n,o=i();t.fillStyle=`rgba(${70+o*110|0},${100+o*110|0},${45+o*60|0},.85)`,t.beginPath(),t.ellipse(r,a,2+i()*5,1+i()*2.5,i()*3.14,0,7),t.fill()}},1/3,1/3),wood:Di(512,512,(t,e,n)=>{for(let s=0;s<8;s++){let r=i()*e;for(let a=0;a<2;a++){let o=190+i()*55|0;t.fillStyle=`rgb(${o},${o-22},${o-50})`,t.fillRect(r+a*256-e,s*64,256,64),t.fillRect(r+a*256,s*64,256,64),t.fillStyle="#0004",t.fillRect(r+a*256-e,s*64,2,64),t.fillRect(r+a*256,s*64,2,64)}for(let a=0;a<26;a++){t.strokeStyle=`rgba(80,45,20,${i()*.16})`;let o=s*64+i()*64;t.beginPath(),t.moveTo(0,o),t.bezierCurveTo(e*.3,o+i()*6-3,e*.6,o+i()*6-3,e,o),t.stroke()}t.fillStyle="#0005",t.fillRect(0,s*64,e,1.5)}},1/1.8,1/1.8),ftile:Di(256,256,(t,e,n)=>{for(let s=0;s<2;s++)for(let r=0;r<2;r++){let a=238+i()*14|0;t.fillStyle=`rgb(${a},${a},${a-3})`,t.fillRect(r*128,s*128,128,128)}Qa(t,e,n,500,.04,i),t.strokeStyle="#0000002c",t.lineWidth=2;for(let s of[0,128,256])t.beginPath(),t.moveTo(s,0),t.lineTo(s,n),t.moveTo(0,s),t.lineTo(e,s),t.stroke()},1/1.2,1/1.2),net:Di(64,64,(t,e,n)=>{t.clearRect(0,0,e,n),t.strokeStyle="#22272a",t.lineWidth=5;for(let s of[-64,-32,0,32,64,96])t.beginPath(),t.moveTo(s,0),t.lineTo(s+64,64),t.moveTo(s+64,0),t.lineTo(s,64),t.stroke()},6,6),vine:(()=>{let t=Di(512,512,(e,n,s)=>{for(let r=0;r<34;r++){let a=i()*n,o=s*(.35+i()*.65),c=a;e.strokeStyle="#6d6a3a",e.lineWidth=1.5,e.beginPath(),e.moveTo(c,0),e.lineTo(c+i()*10-5,o),e.stroke();for(let h=0;h<o;h+=6){let d=i(),m=1-h/o*.35;e.fillStyle=`rgb(${95+d*95|0},${135+d*95|0},${45+d*50|0})`;for(let x of[-1,1]){let g=c+x*(4+i()*5)*m;for(let S of[-n,0,n])e.beginPath(),e.ellipse(g+S,h+i()*5,5.5*m,3.2*m,x*.6+i()-.5,0,7),e.fill()}c=a+Math.sin(h*.02+r)*4}}});return t.wrapT=$i,t})(),big:(()=>{let t=Di(128,128,(e,n,s)=>{for(let r=0;r<9;r++){let a=r*.7+i()*.4,o=150+i()*95|0;e.save(),e.translate(64,66),e.rotate(a),e.fillStyle=`rgb(${o*.8|0},${o},${o*.6|0})`,e.beginPath(),e.moveTo(4,0),e.bezierCurveTo(16,-20,42,-18,60,0),e.bezierCurveTo(42,18,16,20,4,0),e.fill(),e.strokeStyle="#ffffff55",e.lineWidth=1.5,e.beginPath(),e.moveTo(4,0),e.lineTo(58,0),e.stroke(),e.restore()}});return t.wrapS=t.wrapT=$i,t})(),fins:Di(512,512,(t,e,n)=>{t.fillStyle="#eceae4",t.fillRect(0,0,e,n);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=r*128,o=s*128,c=(r+s)%2;t.fillStyle="#8f9290",t.fillRect(a+8,o+12,112,92);let h=t.createLinearGradient(0,o+12,0,o+100);h.addColorStop(0,"#3d4f5d"),h.addColorStop(1,i()>.7?"#a8b7bf":"#6d8290"),t.fillStyle=h,t.fillRect(a+(c?14:52),o+18,62,80),t.fillStyle="#d9d8d2",t.fillRect(a+(c?44:82),o+18,3,80),t.fillRect(a+(c?14:52),o+60,62,3);for(let d=0;d<5;d++){t.fillStyle=d%2?"#dddbd4":"#c3c1ba",t.beginPath();let m=a+(c?80:8)+d*8;t.moveTo(m,o+12+(c?d*3:12-d*3)),t.lineTo(m+6,o+12+(c?d*3:12-d*3)),t.lineTo(m+6,o+104),t.lineTo(m,o+104),t.fill()}t.fillStyle="#c9c7c0",t.fillRect(a,o+112,128,5)}},1/12,1/12.4),leaf:(()=>{let t=Di(128,128,(e,n,s)=>{for(let r=0;r<120;r++){let a=i()*7,o=Math.sqrt(i())*50,c=150+i()*105|0;e.save(),e.translate(64+Math.cos(a)*o,64+Math.sin(a)*o),e.rotate(i()*7),e.fillStyle=`rgb(${c},${c},${c*.85|0})`,e.beginPath(),e.ellipse(0,0,9+i()*5,3.5+i()*2,0,0,7),e.fill(),e.restore()}});return t.wrapS=t.wrapT=$i,t})()}}var We=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}tri(t,e,n,s,r,a,o,c){let h=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];(h[1]*d[2]-h[2]*d[1])*s[0]+(h[2]*d[0]-h[0]*d[2])*s[1]+(h[0]*d[1]-h[1]*d[0])*s[2]<0&&([e,n]=[n,e],[a,o]=[o,a]);for(let[m,x]of[[t,r],[e,a],[n,o]])this.p.push(m[0],m[1],m[2]),this.n.push(s[0],s[1],s[2]),this.u.push(x[0],x[1]),this.c.push(c.r,c.g,c.b)}quad(t,e,n,s,r,a,o){let c=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),h=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),[d,m,x,g]=o||[[0,t[1]],[c,t[1]],[c,t[1]+h],[0,t[1]+h]],S=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],C=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],y=[S[1]*C[2]-S[2]*C[1],S[2]*C[0]-S[0]*C[2],S[0]*C[1]-S[1]*C[0]];y[0]*r[0]+y[1]*r[1]+y[2]*r[2]<0&&([e,s]=[s,e],[m,g]=[g,m]),this.tri(t,e,n,r,d,m,x,a),this.tri(t,n,s,r,d,x,g,a)}flat(t,e,n,s,r){let a=d=>{let m=[];for(let x=0;x<d.length;x+=2)m.push(new Zt(d[x],d[x+1]));return m},o=a(t),c=e.map(a);bs.isClockWise(o)&&o.reverse(),c.forEach(d=>bs.isClockWise(d)||d.reverse());let h=[o,...c].flat();for(let[d,m,x]of bs.triangulateShape(o,c)){let g=[h[d],h[m],h[x]];s&&g.reverse();let S=g.map(y=>[y.x,n,y.y]),C=g.map(y=>[y.x,y.y]);this.tri(S[0],S[1],S[2],[0,s?1:-1,0],C[0],C[1],C[2],r)}}box(t,e,n,s,r,a,o,c){let h=Math.cos(r),d=Math.sin(r),m=(g,S)=>[t+g*n/2*h-S*s/2*d,e+g*n/2*d+S*s/2*h],x=[m(-1,-1),m(1,-1),m(1,1),m(-1,1)];for(let g=0;g<4;g++){let S=x[g],C=x[(g+1)%4],y=[(S[0]+C[0])/2-t,0,(S[1]+C[1])/2-e],v=Math.hypot(y[0],y[2])||1;this.quad([S[0],a,S[1]],[C[0],a,C[1]],[C[0],o,C[1]],[S[0],o,S[1]],[y[0]/v,0,y[2]/v],c)}this.quad(...x.map(g=>[g[0],o,g[1]]),[0,1,0],c,x)}beam(t,e,n,s){let r=Be(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=(Math.abs(r.y)>.95?Be(1,0,0):Be(0,1,0)).cross(r).normalize().multiplyScalar(n/2),o=r.clone().cross(a).normalize().multiplyScalar(n/2),c=(h,d,m)=>[h[0]+a.x*d+o.x*m,h[1]+a.y*d+o.y*m,h[2]+a.z*d+o.z*m];for(let[h,d,m,x]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){let g=Be(0,0,0).addScaledVector(a,h+m).addScaledVector(o,d+x).normalize();this.quad(c(t,h,d),c(t,m,x),c(e,m,x),c(e,h,d),[g.x,g.y,g.z],s)}}mesh(t,e=!0,n=!0){if(!this.p.length)return null;let s=new wi;s.setAttribute("position",new Sn(this.p,3)),s.setAttribute("normal",new Sn(this.n,3)),s.setAttribute("uv",new Sn(this.u,2)),s.setAttribute("color",new Sn(this.c,3));let r=new Qn(s,t);return r.castShadow=e,r.receiveShadow=n,r}},my=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};function gy(i){let{place:t,canvas:e}=i,n=i.real||null,s=t.m/1e3,r=Math.max(...t.levels.map(u=>u.h)),a=500,o=r/2,c=u=>(u-a)*s,h=u=>(u-o)*s,d=u=>u/s+a,m=u=>u/s+o,x=t.levels.length,g=n?n.elev:t.levels.map((u,_)=>_*4),S=n?n.top:x*4,C=u=>u.map((_,p)=>p%2?h(_):c(_)),y=new Lh({canvas:e,antialias:!0,powerPreference:"high-performance"}),v=Math.min(screen.width,screen.height)<500,N=Math.min(devicePixelRatio||1,2);y.setPixelRatio(N),y.shadowMap.enabled=!0,y.shadowMap.type=Yr,y.shadowMap.autoUpdate=!1,y.toneMapping=jo,y.localClippingEnabled=!1;let O=new Oa,I=new Xi(50,1,.3,2500),z=py(),A=u=>new mn(u),M=(u,_={})=>new Li({map:u,vertexColors:!0,side:Ti,..._}),D=new ps({side:Fi,depthWrite:!1,fog:!1,uniforms:{a:{value:A("#3f86cf")},b:{value:A("#dcebf3")},cl:{value:1}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b;uniform float cl;varying vec3 v;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}void main(){vec3 d=normalize(v);float h=clamp(d.y,0.,1.);vec3 c=mix(b,a,pow(h,.55));if(d.y>.03){vec2 q=d.xz/(d.y+.12)*1.3;float f=0.,w=.5;for(int i=0;i<5;i++){f+=w*ns(q);q=q*2.03+vec2(1.7,9.2);w*=.5;}c=mix(c,mix(b,vec3(1.),.75),smoothstep(.48,.8,f)*smoothstep(.03,.25,d.y)*cl);}float s=max(dot(d,normalize(vec3(-.55,1.05,.42))),0.);c+=vec3(1.,.93,.8)*(pow(s,900.)*4.+pow(s,24.)*.12)*cl;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),tt=new Qn(new ws(1800,24,12),D);O.add(tt),O.fog=new Eo("#dcebf3",260,1500);let k=new Qo("#fff1d8",2.9),st=new $o("#dcecff","#c9c0ae",2.05),ct=Math.max(t.m,r*s);k.castShadow=!0,k.shadow.mapSize.set(v?2048:4096,v?2048:4096),k.position.set(-ct*.55,ct*1.05,ct*.42),Object.assign(k.shadow.camera,{left:-ct*.85,right:ct*.85,top:ct*.85,bottom:-ct*.85,near:1,far:ct*3}),k.shadow.bias=-6e-4,k.shadow.normalBias=.25,O.add(k,st);let et=new $a(y),ft=new Oa;ft.add(new Qn(new ws(50,16,8),D));let vt=new Qn(new ar(50,16),new di({color:"#7d8272"}));vt.rotation.x=-Math.PI/2,vt.position.y=-4,ft.add(vt);let Nt=et.fromScene(ft,.02).texture;et.dispose();let gt={lm:{value:null},wk:{value:.5},eL:{value:g},org:{value:new $n(c(0),h(0),1e3*s,r*s)}};function kt(u,_){return u.onBeforeCompile=p=>{Object.assign(p.uniforms,{lm:gt.lm,wk:gt.wk,eL:gt.eL,org:gt.org}),_&&(p.uniforms.eR={value:_.a},p.uniforms.eD={value:_.d}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
wP=(modelMatrix*wq).xyz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D lm;uniform float wk;uniform float eL[${x}];uniform vec4 org;`+(_?`uniform vec4 eR[${_.a.length}];uniform vec2 eD[${_.a.length}];`:"")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{int li=0;for(int i=0;i<${x};i++)if(wP.y>=eL[i]-.25)li=i;vec2 g=(wP.xz-org.xy)/org.zw;if(g.x>0.&&g.y>0.&&g.x<1.&&g.y<1.&&wP.y<${(S+.2).toFixed(1)}){vec4 q=texture2D(lm,(vec2(float(li-(li/4)*4),float(li/4))+clamp(g,.004,.996))*vec2(.25,${x>4?"0.5":"1."}));float ao=mix(q.b,1.,smoothstep(0.,1.4,wP.y-eL[li]));reflectedLight.indirectDiffuse*=mix(.5,1.,q.r)*ao;reflectedLight.directDiffuse*=mix(.7,1.,ao);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.84,.62)*q.g*wk*ao;}}`),_&&(p.fragmentShader=p.fragmentShader.replace("void main() {",`void main() {
for(int i=0;i<${_.a.length};i++){vec2 q=wP.xz-eR[i].xy;if(abs(dot(q,eD[i]))<eR[i].z&&abs(dot(q,vec2(-eD[i].y,eD[i].x)))<eR[i].w)discard;}`))},u.customProgramCacheKey=()=>"lit"+(_?_.a.length:0),u}let bt=(u,_)=>kt(M(u,_)),xt={wall:bt(z.concrete),tile:M(z.tile),paver:bt(z.paver),road:bt(z.road),grass:bt(z.grass),plain:bt(null),raw:bt(z.raw),brick:bt(z.brick),stone:bt(z.stone),cover:bt(z.cover),wood:bt(z.wood),ftile:bt(z.ftile),net:M(z.net,{transparent:!0,depthWrite:!1,opacity:.85}),vine:M(z.vine,{alphaTest:.35}),glow:new di({vertexColors:!0,toneMapped:!1}),glass:new Sr({color:"#a9c4cc",metalness:.55,roughness:.08,envMap:Nt,envMapIntensity:.9,transparent:!0,opacity:.34,side:Ti,depthWrite:!1})},ne={walk:["raw","#cbc9c2"],road:["road","#83878a"],park:["raw","#a9aba8"],grass:["grass","#86a35c"]},ge=t.levels.map((u,_)=>u.rooms.map((p,w)=>{let P=p[6]?p[6].slice():[p[1],p[2],p[1]+p[3],p[2],p[1]+p[3],p[2]+p[4],p[1],p[2]+p[4]];if(dy(P)<0){let G=[];for(let nt=P.length-2;nt>=0;nt-=2)G.push(P[nt],P[nt+1]);P=G}let L=P.filter((G,nt)=>!(nt%2)),j=P.filter((G,nt)=>nt%2),Y=p[1]+p[3]/2,U=p[2]+p[4]/2;return Ki(P,Y,U)||(Y=L.reduce((G,nt)=>G+nt)/L.length,U=j.reduce((G,nt)=>G+nt)/j.length),{r:p,p:P,l:_,i:w,name:p[0]||(p[7]?"Unit "+p[7]:""),x:Y,y:U,bb:[Math.min(...L),Math.min(...j),Math.max(...L),Math.max(...j)],pav:n&&/^GP/.test(p[7]||""),kiosk:n&&/-K\d/.test(p[7]||"")}})),Ge=t.levels.map((u,_)=>n?n.floors[_]:[[u.base||[0,0,1e3,0,1e3,u.h,0,u.h],[],"walk"]]),Tt=(u,_,p)=>ge[u].find(w=>_>=w.bb[0]&&_<=w.bb[2]&&p>=w.bb[1]&&p<=w.bb[3]&&Ki(w.p,_,p)),Qt=(u,_,p)=>Ge[u].some(w=>Ki(w[0],_,p)&&!w[1].some(P=>Ki(P,_,p)))||!!Tt(u,_,p),ye=(u,_,p)=>{for(let w=u+1;w<x;w++)if(Qt(w,_,p))return g[w];return 0},we=t.levels.map(()=>{let u=new ei;return u.lid=new ei,u.tags=new ei,u.add(u.lid,u.tags),O.add(u),u}),de=new ei;O.add(de);let Ve=[],qn=[],Pe=t.levels.map(()=>[]),fn=[],yn=new Map;ge.flat().forEach(u=>{u.r[0]&&!yn.has(u.r[0])&&(yn.set(u.r[0],fn.length),fn.push(u))});let Bt=8,ee=Math.max(1,Math.ceil(Math.max(1,fn.length)/Bt)),Kt=document.createElement("canvas");Kt.width=2048,Kt.height=Math.min(4096,ee*48);let Te=256,le=Kt.height/ee,qe=Kt.getContext("2d"),ze=[["#1d2a35","#fff"],["#fff","#1d2a35"],["#12664f","#fff"],["#a3242b","#fff"],["#f4c63d","#2a2110"],["#25407a","#fff"],["#efe6d6","#5a3a22"],["#2b2b2b","#ffd98a"],["#e6772e","#fff"],["#5b3a78","#fff"]],vn=[[/BookXcess/,["#1f1f1f","#ffffff"]],[/Village Grocer/,["#2f6b3c","#ffffff"]],[/DIY/,["#ffd400","#1c1c1c"]],[/Watsons/,["#0a8f96","#ffffff"]],[/Luckin/,["#1f3f9e","#ffffff"]],[/Mixue/,["#d4252c","#ffffff"]],[/Chagee/,["#1f3a70","#f3ead6"]],[/Burger King/,["#f3e7d3","#c8351f"]],[/Anytime/,["#4b2d7f","#ffffff"]],[/Eco Shop/,["#1d8f4d","#ffffff"]],[/MyNews/,["#d9272e","#ffffff"]],[/Focus Point/,["#ffffff","#cc2030"]],[/San Francisco/,["#6a1f2b","#f6ead2"]]],wn=u=>{let _=7;for(let p of u)_=_*31+p.charCodeAt(0)>>>0;return _};fn.forEach((u,_)=>{let p=_%Bt*Te,w=(_/Bt|0)*le,[P,L]=(vn.find(U=>U[0].test(u.r[0]))||[0,ze[wn(u.r[0])%ze.length]])[1];qe.fillStyle=P,qe.fillRect(p,w,Te,le),qe.fillStyle=L,qe.textAlign="center",qe.textBaseline="middle";let j=le*.62;qe.font=`800 ${j}px system-ui,sans-serif`;let Y=qe.measureText(u.r[0]).width;Y>Te-16&&(j*=(Te-16)/Y,qe.font=`800 ${j}px system-ui,sans-serif`),qe.fillText(u.r[0],p+Te/2,w+le/2+1)});let Ln=new ki(Kt);Ln.colorSpace=ti,Ln.anisotropy=y.capabilities.getMaxAnisotropy();let Q=new di({map:Ln,toneMapped:!1,side:Ti}),li=new di({map:Ln,toneMapped:!1,side:Ti,polygonOffset:!0,polygonOffsetFactor:-4}),xn=u=>{let _=u%Bt/Bt,p=1-(u/Bt|0)/ee;return[[_,p-1/ee],[_+1/Bt,p-1/ee],[_+1/Bt,p],[_,p]]},Xe=A("#fff"),oe=["#f0c8a4","#e3b088","#cf9a70","#b07a52","#8a5a3b","#6b4530"],ri=["#e9e6df","#2f3e55","#a8463c","#5f7a68","#c79a55","#7d8f9c","#33383b","#d9b0b8","#4f7fa8","#e0c25a","#7a5a8a","#f4f3ee"],Ye=["#2b3344","#3a3f47","#5a5348","#1f2226","#6b7484","#b9a78a"],je=["#1b1715","#2b1f18","#3d2a1e","#15120f","#6b6460"],F=["#d9c7b0","#8a5f6b","#2f3a4a","#b7c4b1","#c99aa0","#6f7f92"],E=(u,_)=>_[u()*_.length|0],dt=u=>{let _=u()<.3,p=u()<.09;return{skin:E(u,oe),top:E(u,ri),low:E(u,Ye),hair:_?E(u,F):E(u,je),scarf:_,long:_||u()<.12,h:p?.62+u()*.15:.92+u()*.14,w:.92+u()*.2,bag:u()<.35}},Wt=t.levels.map(()=>[]),Ot=new Map,ie=[],jt=[],Ct=[],Ft=(u,_,p,w,P,L,j,Y)=>{let U=_.join("|");Ot.has(U)||Ot.set(U,_),ie.push([u,U,p,w,P,L,j,Y])};function ce(){let u=[...Ot.keys()];if(!u.length)return;let _=document.createElement("canvas"),p=96,w=2;_.width=1024,_.height=Math.ceil(u.length/w)*p;let P=_.getContext("2d"),L=new Map;u.forEach((G,nt)=>{let[at,yt,wt]=Ot.get(G),Vt=nt%w*512,ut=(nt/w|0)*p;L.set(G,[Vt/1024,1-(ut+p)/_.height,(Vt+512)/1024,1-ut/_.height]),P.fillStyle="#17201f",P.fillRect(Vt,ut,512,p),P.fillStyle="#ffd24a",P.fillRect(Vt,ut,96,p),P.fillStyle=P.strokeStyle="#17201f",P.lineWidth=7,P.lineCap="round",P.lineJoin="round";let Ut=Vt+48,mt=ut+48;if(P.beginPath(),at==="lift"){P.rect(Ut-24,mt-32,48,64),P.moveTo(Ut,mt-32),P.lineTo(Ut,mt+32),P.stroke();for(let Ht of[-1,1])P.beginPath(),P.moveTo(Ut+Ht*12-7,mt+Ht*5),P.lineTo(Ut+Ht*12+7,mt+Ht*5),P.lineTo(Ut+Ht*12,mt-Ht*9+(Ht>0,0)),P.fill()}else{let Ht=at==="up"?1:-1;if(at==="stairs"){P.moveTo(Ut-32,mt+26);for(let Me=0;Me<4;Me++)P.lineTo(Ut-32+Me*16,mt+26-(Me+1)*13),P.lineTo(Ut-16+Me*16,mt+26-(Me+1)*13);P.stroke()}else P.moveTo(Ut-36,mt+Ht*26),P.lineTo(Ut-18,mt+Ht*26),P.lineTo(Ut+18,mt-Ht*22),P.lineTo(Ut+36,mt-Ht*22),P.stroke(),P.beginPath(),P.moveTo(Ut-22,mt-30),P.lineTo(Ut-22,mt-4),P.moveTo(Ut-32,Ht>0?mt-20:mt-14),P.lineTo(Ut-22,Ht>0?mt-31:mt-3),P.lineTo(Ut-12,Ht>0?mt-20:mt-14),P.stroke()}P.fillStyle="#fff",P.textAlign="left",P.textBaseline="middle",P.font="800 44px system-ui,sans-serif",P.fillText(yt,Vt+116,ut+34,380),P.fillStyle="#ffd24a",P.font="700 32px system-ui,sans-serif",P.fillText(wt,Vt+116,ut+72,380)});let j=new ki(_);j.colorSpace=ti,j.anisotropy=4;let Y=new di({map:j,vertexColors:!0,toneMapped:!1}),U=t.levels.map(()=>new We);for(let[G,nt,at,yt,wt,Vt,ut,Ut]of ie){let mt=Vt*96/512,Ht=L.get(nt),Me=Math.cos(ut),T=Math.sin(ut);for(let Gt of Ut?[1,-1]:[1]){let zt=Me*Vt/2*Gt,ht=-T*Vt/2*Gt,Mt=T*Gt,St=Me*Gt,lt=Ut?.035:.012;U[G].quad([at-zt+Mt*lt,yt,wt-ht+St*lt],[at+zt+Mt*lt,yt,wt+ht+St*lt],[at+zt+Mt*lt,yt+mt,wt+ht+St*lt],[at-zt+Mt*lt,yt+mt,wt-ht+St*lt],[Mt,0,St],Xe,[[Ht[0],Ht[1]],[Ht[2],Ht[1]],[Ht[2],Ht[3]],[Ht[0],Ht[3]]])}}U.forEach((G,nt)=>{let at=G.mesh(Y,!1,!1);at&&we[nt].add(at)})}let pe=(n?n.esc:[]).map(([u,_,p,w,P,L])=>{let j=g[P]-g[w],Y=j/Math.tan(L==="t"?.21:.55),U=p*Math.PI/180,G=Math.cos(U),nt=Math.sin(U),at=c(u),yt=h(_);return{f:w,t:P,rise:j,run:Y,dx:G,dz:nt,an:U,x:at,z:yt,lo:[at-G*(Y/2+1),yt-nt*(Y/2+1)],hi:[at+G*(Y/2+1),yt+nt*(Y/2+1)],w:L==="t"?1.5:1.1,belt:L==="t"}});function q(u,_){let p=pe.filter(w=>w.t===_);return!p.length||!u.onBeforeCompile?u:kt(u.clone(),{a:p.map(w=>{let P=-w.run/2+w.run*oi(1-2.6/w.rise,0,.5),L=w.run/2-.15;return new $n(w.x+w.dx*(P+L)/2,w.z+w.dz*(P+L)/2,(L-P)/2,w.w/2+.35)}),d:p.map(w=>new Zt(w.dx,w.dz))})}let At=t.levels.map(()=>[]),Lt=t.levels.map(()=>[]),qt=(n?n.pav:[]).map(([u,_,p,w])=>({x:c(u),z:h(_),u,v:_,r:p*s,top:w})),se=(u,_,p,w)=>pe.some(P=>{if(u<P.f||u>P.t)return!1;let L=_-P.x,j=p-P.z;return Math.abs(L*P.dx+j*P.dz)<P.run/2+2+w&&Math.abs(-L*P.dz+j*P.dx)<P.w/2+.3+w}),$t=n&&n.courts,Ee=$t?((u,_)=>(p,w)=>[c($t.x)+p*u-w*_,h($t.y)+p*_+w*u])(Math.cos($t.a),Math.sin($t.a)):null;if($t)for(let u=-$t.w+1.5;u<$t.w;u+=2.6)for(let _=-$t.d+1.5;_<$t.d;_+=2.6){let p=Ee(u,_);At[$t.l].push([p[0],p[1],1.7])}let Xt=n?[c(500),h(800)]:[0,0],nn=(u,_,p)=>[0,1,2,3,4,5,6,7].map(w=>[u+Math.cos(w*Math.PI/4)*p,_+Math.sin(w*Math.PI/4)*p]),Ae=(u,_,p,w)=>!At[u].some(P=>Math.hypot(P[0]-_,P[1]-p)<P[2]+w)&&!se(u,_,p,w)&&!Tt(u,d(_),m(p))&&Qt(u,d(_),m(p))&&nn(_,p,w).every(P=>!Tt(u,d(P[0]),m(P[1]))&&Qt(u,d(P[0]),m(P[1])));for(let u of qt){u.out=Math.min(u.r*1.34,...qt.filter(_=>_!==u).map(_=>Math.hypot(_.x-u.x,_.z-u.z)-_.r-.5));for(let _=4;_<=Math.min(x-1,u.top+1);_++)for(;u.out>u.r*1.05&&nn(u.x,u.z,u.out).some(p=>Qt(_,d(p[0]),m(p[1])));)u.out-=.15;for(let _=2;_<=u.top;_++)At[_].push([u.x,u.z,u.out+.3])}let xe=[];if(n){let u=[];t.levels.forEach((p,w)=>p.pins.forEach(P=>{if(P[0]!=="lift")return;let L=c(P[1]),j=h(P[2]),Y=u.find(U=>!U.p.some(G=>G[0]===w)&&Math.hypot(U.x-L,U.z-j)<11);Y||u.push(Y={p:[],x:L,z:j}),Y.p.push([w,L,j]),Y.x=Y.p.reduce((U,G)=>U+G[1],0)/Y.p.length,Y.z=Y.p.reduce((U,G)=>U+G[2],0)/Y.p.length}));let _=(p,w,P,L)=>{for(let j=0;j<L;j+=.5)for(let Y=0;Y<(j?16:1);Y++){let U=w+Math.cos(Y*.3927)*j,G=P+Math.sin(Y*.3927)*j;if(p.every(nt=>Ae(nt,U,G,1.3)&&[-1,1].some(at=>Ae(nt,U,G+at*1.9,.5))))return[U,G]}return null};u.forEach((p,w)=>{let P=_(p.p.map(L=>L[0]),p.x,p.z,12);for(let[L,j,Y]of p.p){let U=P||_([L],j,Y,9);if(U){xe.push({l:L,x:U[0],z:U[1],id:w}),At[L].push([U[0],U[1],1.7]);for(let G of[-1,1])At[L].push([U[0],U[1]+G*1.9,.75])}}})}let dn=[];(n&&n.trees||[]).forEach((u,_)=>u.forEach(p=>{let w=c(p[0]),P=h(p[1]);if(!Ae(_,w,P,.5))return;let L=8+(p[0]*7+p[1])%5;for(let j of[L,10,8.5,7,5.6,4.4])for(let Y of[1,.8,.62]){let U=p[2]*s*Y,G=g[_]+j,nt=!0;for(let at=_+1;at<x&&nt&&!(g[at]>G+U);at++)Qt(at,d(w),m(P))?nt=!1:g[at]>G-U*.8&&(nt=nn(w,P,U*.95).every(yt=>!Qt(at,d(yt[0]),m(yt[1]))));if(nt&&!qt.some(at=>g[Math.min(x-1,at.top+1)]+2>G-U*.8&&Math.hypot(at.x-w,at.z-P)<at.out+U*.9)&&!ge[_].some(at=>!at.pav&&G-U<g[_]+4&&Math.hypot(oi(d(w),at.bb[0],at.bb[2])-d(w),oi(m(P),at.bb[1],at.bb[3])-m(P))*s<U)){dn.push(Object.assign([w,g[_],P,U,_],{h:j})),At[_].push([w,P,.5]),Lt[_].push([w,P,.24]);return}}}));let Je=cr(4242),Ri=new Vs(1,1,1),hr=["#e9e6df","#dcd9d2","#e4ddd0","#d6dad8"].map(A),Ci=A("#33383b"),as=A("#c9c6bf"),Uh=i.col.map(u=>A(u).lerp(A("#fff"),.45)),fl=u=>/caf|coffee|kopi|tea|chagee|mixue|restor|kitchen|food|noodle|chicken|burger|pizza|bak|sushi|grill|bbq|nasi|mee|cuisine|dapur|zuby|rasa|botanist|thai|korean|cream|dessert|bistro|hot|brew|eat|luckin|barba|steak|western|juice|bubble/i.test(u)?"food":/salon|hair|barber|nail|beaut|spa|lash|cut|wellness|physio|massage/i.test(u)?"care":/mart|grocer|shop|pharm|watson|news|store|book|eco|optic|phone|talk|vape|mobile|gadget|fashion|cloth|pet/i.test(u)?"shop":/kinder|academy|school|music|learn|tuition|studio|art/i.test(u)?"class":/gym|fit|martial|pilates|yoga|dance/i.test(u)?"gym":"desk",Rs=[[/BookXcess/,{fl:["raw","#b9b6ae"],wall:["books"],mid:["books2","books2","table"],rows:3.4,till:"till",bays:1,tone:["#ffffff","#c2423a"]}],[/Village Grocer/,{fl:["ftile","#e9e6dd"],wall:["fridge","fridge","produce"],mid:["aisle"],rows:2.9,till:"belt",door:"produce",tone:["#2f6b3c","#ffffff"]}],[/Bakez Grocer|MyNews|Emart|Kedai Mari/i,{fl:["ftile","#eceae4"],wall:["fridge","rack"],mid:["aisle"],rows:2.5,till:"till",back:"drinks"}],[/Eco Shop|DIY/i,{fl:["ftile","#ecebe6"],wall:["aisle1"],mid:["aisle"],rows:2.6,till:"belt"}],[/Watsons|iTherbs|Kaysha|Jin Gwan|Botanist Services|Kurechii/i,{fl:["ftile","#f3f3f1"],wall:["cosmetic"],mid:["aisle"],rows:2.6,till:"till",back:"cosmetic"}],[/Food Court/i,{fl:["ftile","#d9d2c2"],wall:["stall"],mid:["long"],rows:2.9}],[/Burger King|Fuel Shack|Wallace|Dokebi|Ayam Gepuk|Zans Pizza|Hot & Roll|Geprek/i,{fl:["ftile","#cfc6b8"],wall:["booth"],mid:["food","booth"],till:"bar",back:"fryer"}],[/Mixue|Chagee|Auntea|Cha Tra Mue|Wow Tea|Kocha|HWC|Luckin|Celsius|Coffee|Kopi|Maybematcha|Matcha|Tinklewave/i,{fl:["wood","#c9a27a"],wall:["sofa","shelfy"],mid:["round","food","round"],till:"bar",back:"brew"}],[/Pastribella|Baker|Toast|Dessert|Dotty/i,{fl:["wood","#d8bd97"],wall:["sofa","bread"],mid:["round","food"],till:"cakes",back:"brew"}],[/Bored/i,{fl:["wood","#a9825c"],wall:["games"],mid:["play"],till:"till"}],[/Shisha/i,{fl:["wood","#6f4f3a"],wall:["sofa"],mid:["pipe"],till:"till"}],[/Esport|Virtual Space/i,{fl:["raw","#3a3f48"],wall:["pc"],mid:["pc"],rows:2.5,till:"till",back:"drinks"}],[/Focus Point|Optique|Optometry/i,{fl:["wood","#dcc7a4"],wall:["specs"],mid:["case","mirror"],till:"case"}],[/UR By Switch|iTools|Digital Pylot/i,{fl:["wood","#e0d2b8"],wall:["gadget"],mid:["phones"],till:"till"}],[/Vape/i,{fl:["raw","#6d7276"],wall:["cosmetic"],mid:["case"],till:"case"}],[/Anytime|Glam Fit|Kinofit|Terus Tumboh|Stealzone/i,{fl:["raw","#4b5055"],wall:["dumb","tread","mirrorw"],mid:["tread","bench","press"],till:"till"}],[/Pilates|Yoga|Barre/i,{fl:["wood","#d9b98c"],wall:["mirrorw"],mid:["mat"],rows:2.2,till:"till"}],[/Gymnastic/i,{fl:["raw","#3f6fa8"],wall:["crash"],mid:["beamg","crash","vault"]}],[/Fight|Hammerfist|Taekwondo|Self Defense|SheFights/i,{fl:["raw","#b13a34"],wall:["bag","mirrorw"],mid:["bag","mat"]}],[/Clean Pro/i,{fl:["ftile","#dfe9ee"],wall:["washer"],mid:["fold"]}],[/Dental|Pergigian/i,{fl:["ftile","#eef2f2"],wall:["wait","cabinet"],mid:["dent"],till:"till",back:"cabinet"}],[/Haemodialysis/i,{fl:["ftile","#e6eeee"],wall:["dialysis"],mid:["dialysis"],rows:2.6,till:"till"}],[/Clinic|Klinik|Medical|Healthcare|Avisena|Medlife|Laser/i,{fl:["ftile","#e9eff0"],wall:["wait","cabinet"],mid:["bed"],till:"till",back:"cabinet"}],[/Veterinary/i,{fl:["ftile","#e3ebe4"],wall:["cage","wait"],mid:["bed"],till:"till",back:"cabinet"}],[/Hair|Barba Bros|Cut|Barber|Salon|MPW Sanam/i,{fl:["wood","#cdb08a"],wall:["care"],mid:["wash","care"],till:"till"}],[/Beaut|Lash|Spa|Urut|Alchemy|Yang Li|Zen Den/i,{fl:["wood","#dcc3a2"],wall:["cosmetic","sofa"],mid:["bed"],till:"till"}],[/Pre School|Preschool|Child|QDees|QKids|Kidz|Kids|Garten|Kiddo|Little Master|Dino|Green Shoots|Discovery/i,{fl:["wood","#e2c79c"],wall:["cubby","board"],mid:["tiny","rug"]}],[/Music/i,{fl:["wood","#b98f62"],wall:["guitar"],mid:["piano","drum"],till:"till"}],[/Film|Picture|Shutter|Lawa|Next Studio|Bolt Studio|Fusion Studio/i,{fl:["raw","#b9bcbd"],wall:["cabinet"],mid:["shoot","desk"]}],[/Academy|Eduwis|English|Learning|Baihaqi|Studylab|Ebright|La Bright|Art\b|Training|Go Learn|Acumen/i,{fl:["ftile","#dfe6e6"],wall:["board","cabinet"],mid:["class"],rows:2}],[/Fashion|Emporium|Ilham|Luxury|Farahs|Gisomo|Antibodi|Pyjamas|Tackle Classic|2 Monsters|Ahorro|Embun|Sabrina|Glass Galore|AJ Wonderland/i,{fl:["wood","#dac6a6"],wall:["rail"],mid:["rail","dummy"],till:"till"}],[/Curtain/i,{fl:["wood","#cbb08a"],wall:["drape"],mid:["fold"],till:"till"}],[/Kuma Journals|Print Here|Candle|Balloon|OWL Baby|Lume|Bits and Blob/i,{fl:["wood","#e0cdae"],wall:["gifts"],mid:["gifttable"],till:"till"}],[/Money Changer/i,{till:"rates"}],[/Glassbox|Lounge|Tamarind Suites|Avenue/i,{fl:["wood","#b99a77"],wall:["sofa"],mid:["round","sofa2"]}]],jr={food:{wall:["sofa","shelfy"],mid:["food","food","booth"],till:"till",back:"shelfy"},shop:{wall:["rack"],mid:["shop"]},care:{wall:["care"],mid:["care"]},gym:{wall:["mirrorw"],mid:["gym"]},class:{wall:["board","low"],mid:["class"]},desk:{wall:["cabinet","low"],mid:["pod","desk","desk","meet"],back:"cabinet"}},ja=(u,_)=>(Rs.find(p=>p[0].test(u))||[0,jr[_]])[1],Ys={till:[1.15,.32],bar:[1.5,.36],cakes:[1.5,.4],belt:[1.4,.5],case:[.95,.34],rates:[.8,.3],books2:[1.15,.36],aisle:[1.2,.42],table:[.9,.5],long:[1.3,.85],booth:[.7,.95],round:[.75,.75],play:[1,1],pipe:[.95,.95],pc:[.75,.75],phones:[1.1,.45],mirror:[.4,.3],tread:[.45,.95],bench:[.7,.8],press:[.95,.75],mat:[.35,.95],crash:[1,.6],beamg:[1.6,.3],vault:[.6,.8],bag:[.35,.35],fold:[.95,.45],dent:[.75,1],dialysis:[.75,.85],bed:[.45,1],wash:[.45,.75],tiny:[.75,.75],rug:[1,.9],piano:[.8,.7],drum:[.8,.7],shoot:[1.2,1.2],class:[.6,.75],rail:[.8,.32],dummy:[.35,.35],gifttable:[.8,.5],sofa2:[1,1],pod:[1.3,1.25],meet:[1.2,1],produce:[1,.4],food:[1.2,.46],shop:[1,.38],care:[1,.5],gym:[.95,.65],desk:[.7,.8]},ta={care:[.7,.24],tread:[.45,.95],pc:[.75,.75],stall:[1.1,.7],washer:[1,.36],fridge:[1.08,.36],cage:[1,.34],dialysis:[.75,.85],booth:[.7,.95],bag:[.35,.35],crash:[1,.3],guitar:[1,.2],mirrorw:[1,.1],board:[1,.1],drape:[1,.16],produce:[1,.4],rail:[.8,.32]},to=["#f3efe6","#efeeea","#e9e2d2","#e2e6e2","#f1e8dc"].map(A),eo=["#5f7a68","#a8553f","#38434c","#c79a55","#7d8f9c","#e4dccb","#8a6a50"].map(A),Cs=A("#fff1cf"),Fh=["#cfe08a","#b4cf7a","#dbe69c","#9fbd68"].map(A),no={food:[["wood","#c79a6d"],["brick","#d8b8a6"],["ftile","#d9d4c8"],["wood","#8f6a4a"]],shop:[["ftile","#f0efea"],["raw","#d9d7d0"]],care:[["wood","#d8bd97"],["ftile","#efe9e2"]],gym:[["raw","#5a6064"],["wood","#c9a06a"]],class:[["wood","#dcc09a"],["ftile","#dfe8ea"]],desk:[["raw","#a7acaf"],["wood","#b99a77"],["ftile","#e4e4e0"]]},io=t.levels.map(()=>[]),ea=t.levels.map(()=>[]),dl=u=>{let _=document.createElement("canvas");_.width=_.height=128;let p=_.getContext("2d");u(p,cr(91));let w=new ki(_);return w.colorSpace=ti,w.anisotropy=4,kt(new Li({map:w}))},Oh=dl((u,_)=>{u.fillStyle="#3a2c22",u.fillRect(0,0,128,128);for(let p=0;p<128;){let w=8+_()*11,P=96+_()*32,L=["#fff","#e9dcc8","#cfe0ea","#f0cfc6","#d6e6cf","#8d8d95","#f3e6b8","#c9b9dc"][_()*8|0];u.fillStyle=L,u.fillRect(p,128-P,w-1.2,P),u.fillStyle="#0004",u.fillRect(p+w*.3,128-P*.85,w*.3,P*.45),u.fillStyle="#0003",u.fillRect(p,128-P*.2,w-1.2,5),p+=w}}),pl=dl((u,_)=>{u.fillStyle="#5a5a58",u.fillRect(0,0,128,128);for(let p=0;p<4;p++){let w=p*32,P=104+_()*22;u.fillStyle="#fff",u.fillRect(w+1,128-P,29,P),u.fillStyle=["#e8d9b8","#c9dcea","#f0d0c8","#d5e6cc"][p],u.fillRect(w+4,128-P*.72,23,P*.42),u.fillStyle="#0005",u.fillRect(w+7,128-P*.62,17,5),u.fillRect(w+7,128-P*.5,11,4)}}),R=new di({toneMapped:!1});xt.dark=M(null),xt.inst=kt(new Li);let Z=[];if((n&&t.levels[4]?t.levels[4].flats.find(u=>u[0]===2):null)&&qt.length){let u=[qt.reduce((p,w)=>p+w.x,0)/qt.length,qt.reduce((p,w)=>p+w.z,0)/qt.length],_=qt.slice().sort((p,w)=>Math.atan2(p.z-u[1],p.x-u[0])-Math.atan2(w.z-u[1],w.x-u[0]));_.forEach((p,w)=>{let P=_[(w+1)%_.length];Z.push([p.x,p.z,P.x,P.z,1.1]);let L=Math.hypot(p.x-u[0],p.z-u[1])||1;Z.push([p.x,p.z,p.x+(p.x-u[0])/L*16,p.z+(p.z-u[1])/L*16,1])})}let pt=(u,_,p)=>{let w=p[2]-p[0],P=p[3]-p[1],L=oi(((u-p[0])*w+(_-p[1])*P)/(w*w+P*P||1),0,1);return Math.hypot(u-p[0]-w*L,_-p[1]-P*L)},_t=(u,_,p)=>u===2&&(Z.some(w=>pt(_,p,w)<w[4]+.5)||qt.some(w=>Math.hypot(w.x-_,w.z-p)<w.out+1.2)),re=[[262,512],[300,522],[345,508],[390,512],[430,500],[452,512]].map(u=>[c(u[0]),h(u[1])]),Ie=(u,_,p)=>re.some((w,P)=>P&&pt(u,_,[...re[P-1],...w])<.7+p),he=n&&t.levels[2].flats.find(u=>u[0]===1);function ve(u,_){let p=u("stone"),w=A("#cfc8b8"),P=(U,G)=>he&&Ki(he[1],d(U),m(G));for(let U of Z){let G=Math.hypot(U[2]-U[0],U[3]-U[1]),nt=(U[2]-U[0])/G,at=(U[3]-U[1])/G,yt=U[4];for(let wt=0;wt<G;wt+=1){let Vt=U[0]+nt*(wt+.5),ut=U[1]+at*(wt+.5);if(!P(Vt,ut))continue;let Ut=[[wt,-yt],[wt+1.02,-yt],[wt+1.02,yt],[wt,yt]].map(mt=>[U[0]+nt*mt[0]-at*mt[1],U[1]+at*mt[0]+nt*mt[1]]);p.quad(...Ut.map(mt=>[mt[0],_+.05,mt[1]]),[0,1,0],w,Ut)}}for(let U of qt)p.flat(Array.from({length:48},(G,nt)=>nt%2?U.z+Math.sin((nt>>1)*Math.PI/12)*(U.out+1.1):U.x+Math.cos((nt>>1)*Math.PI/12)*(U.out+1.1)),[],_+.05,!0,w);let L=new We,j=u("stone");for(let U=1;U<re.length;U++){let G=re[U-1],nt=re[U],at=Math.hypot(nt[0]-G[0],nt[1]-G[1]),yt=[-(nt[1]-G[1])/at,(nt[0]-G[0])/at],wt=Vt=>[[G[0]-yt[0]*Vt,G[1]-yt[1]*Vt],[nt[0]-yt[0]*Vt,nt[1]-yt[1]*Vt],[nt[0]+yt[0]*Vt,nt[1]+yt[1]*Vt],[G[0]+yt[0]*Vt,G[1]+yt[1]*Vt]];j.quad(...wt(.95).map(Vt=>[Vt[0],_+.03,Vt[1]]),[0,1,0],A("#8f8a7c"),wt(.95)),L.quad(...wt(.62).map(Vt=>[Vt[0],_+.04,Vt[1]]),[0,1,0],Xe)}let Y=L.mesh(new Sr({color:"#4f7d80",roughness:.06,metalness:.5,envMap:Nt,envMapIntensity:1.2}),!1,!0);we[2].add(Y)}for(let u=0;u<x;u++){let _=we[u],p=g[u],w=new We,P=new We,L=new We,j=[new We,new We,new We,new We],Y=new We,U={},G=[],nt=new We,at=new We,yt=new We,wt=new We,Vt=new We,ut=[],Ut=l=>U[l]||(U[l]=new We);for(let l of Ge[u]){let[f,b]=ne[l[2]]||ne.walk,V=C(l[0]),J=l[1].map(C);Ut(f).flat(V,J,p-.02*Ge[u].indexOf(l)*-1,!0,A(b)),w.flat(V,J,p-.28,!1,as);for(let H of[V,...J])for(let rt=0;rt<H.length;rt+=2){let Dt=(rt+2)%H.length,Pt=Math.hypot(H[Dt]-H[rt],H[Dt+1]-H[rt+1])||1;w.quad([H[rt],p-.28,H[rt+1]],[H[Dt],p-.28,H[Dt+1]],[H[Dt],p,H[Dt+1]],[H[rt],p,H[rt+1]],[(H[Dt+1]-H[rt+1])/Pt,0,(H[rt]-H[Dt])/Pt],as)}}if(n&&(t.levels[u].flats||[]).forEach((l,f)=>{if(l[0]===2||l[0]===0||l[0]===3&&u>2)return;let[b,V]=l[0]===1?ne.grass:l[0]===3?ne.park:ne.walk;if(l[0]===1&&u!==2&&u!==4)return;let J=C(l[1]);n.courts&&/Pickle/.test(l[2])||Ut(l[0]===1?"cover":b).flat(J,[],p+(u>2?.045:.015)+f*.004,!0,A(l[0]===1?"#d3dcb4":V))}),n&&u===2&&ve(Ut,p),n&&n.lanes){for(let[l,f,b]of n.lanes)if(l===u){let V=C(b);for(let J=2;J<V.length;J+=2){let H=V[J-2],rt=V[J-1],Dt=Math.hypot(V[J]-H,V[J+1]-rt),Pt=(V[J]-H)/Dt,Rt=(V[J+1]-rt)/Dt;for(let Yt=0;Yt<Dt;Yt+=1){let ae=H+Pt*(Yt+.5),Se=rt+Rt*(Yt+.5),Re=f/2;if([-Re-.3,0,Re+.3].some(ln=>Tt(u,d(ae-Rt*ln),m(Se+Pt*ln))||!Qt(u,d(ae-Rt*ln),m(Se+Pt*ln))))continue;let _e=(ln,He,hn)=>{let Rn=H+Pt*ln,Gn=rt+Rt*ln;return[Rn-Rt*He,hn,Gn+Pt*He]},tn=(ln,He,hn,Rn,Gn,De,It)=>{let te=[_e(He,Rn,De),_e(hn,Rn,De),_e(hn,Gn,De),_e(He,Gn,De)];Ut(ln).quad(...te,[0,1,0],It,te.map(Oe=>[Oe[0],Oe[2]]))};tn("road",Yt,Math.min(Dt,Yt+1.05),-Re,Re,p+.05,A("#8a8d90"));for(let ln of[-1,1])tn("plain",Yt,Math.min(Dt,Yt+1.05),ln*Re-.06,ln*Re+.06,p+.06,A("#e9d38a"));Yt%5<2&&tn("plain",Yt,Yt+1,-.06,.06,p+.06,Xe)}}}}if(n)for(let l of Ge[u])for(let f of u>1?[l[0],...l[1]]:l[1])for(let b=0;b<f.length;b+=2){let V=(b+2)%f.length,J=c(f[b]),H=h(f[b+1]),rt=c(f[V])-J,Dt=h(f[V+1])-H,Pt=Math.hypot(rt,Dt);if(Pt<.3)continue;let Rt=Math.max(1,Math.round(Pt/2)),Yt=Math.atan2(Dt,rt),ae=0,Se=0;for(let Re=0;Re<Rt;Re++){let _e=Re/Rt,tn=(Re+1)/Rt,ln=(_e+tn)/2,He=J+rt*ln,hn=H+Dt*ln,Rn=[1,-1].map(sn=>[He+Dt/Pt*.45*sn,hn-rt/Pt*.45*sn]),Gn=Rn.map(sn=>Qt(u,d(sn[0]),m(sn[1])));if(Rn.some(sn=>Tt(u,d(sn[0]),m(sn[1])))||Gn[0]&&Gn[1]||pe.some(sn=>(sn.f===u||sn.t===u)&&(Math.hypot(sn.lo[0]-He,sn.lo[1]-hn)<2.2&&sn.f===u||Math.hypot(sn.hi[0]-He,sn.hi[1]-hn)<2.2&&sn.t===u)))continue;let De=[J+rt*_e,H+Dt*_e],It=[J+rt*tn,H+Dt*tn],te=[Dt/Pt,0,-rt/Pt],Oe=Gn[0]?-1:1;if(w.box(He,hn,Pt/Rt+.02,.16,Yt,p-.02,p+.2,as),nt.quad([De[0],p+.22,De[1]],[It[0],p+.22,It[1]],[It[0],p+1.08,It[1]],[De[0],p+1.08,De[1]],te,Xe),w.box(He,hn,Pt/Rt+.02,.06,Yt,p+1.08,p+1.14,Ci),w.box(De[0],De[1],.06,.06,Yt,p+.2,p+1.1,Ci),Pe[u].push([De[0],De[1],It[0],It[1]]),u>2){Se=Se*.7+Je()*.45;let sn=u===6?2.2:2.7;if(Se>.42&&!se(u-1,He,hn,.4)&&!se(u,He,hn,.4)&&![1.3,.7].some(Ue=>Tt(u-1,d(He+te[0]*Oe*Ue),m(hn+te[2]*Oe*Ue)))){let Ue=Math.min(sn,.7+Se*2.3),Jt=.13*Oe,gn=Je()*4,rn=Fh[Je()*4|0];at.quad([De[0]+te[0]*Jt,p+.3-Ue,De[1]+te[2]*Jt],[It[0]+te[0]*Jt,p+.3-Ue,It[1]+te[2]*Jt],[It[0]+te[0]*Jt,p+.3,It[1]+te[2]*Jt],[De[0]+te[0]*Jt,p+.3,De[1]+te[2]*Jt],te,rn,[[gn,.02],[gn+.9,.02],[gn+.9,1],[gn,1]])}}let Ne=He-te[0]*Oe*.62,an=hn-te[2]*Oe*.62;if(ae++%4===1){let sn=ye(u,d(He),m(hn))||ye(u,d(Ne),m(an));if(sn&&Ae(u,He-te[0]*Oe*.45,hn-te[2]*Oe*.45,.25)){let Ue=He-te[0]*Oe*.45,Jt=hn-te[2]*Oe*.45;w.box(Ue,Jt,.5,.5,Yt,p,sn-.28,A("#dbd9d3")),At[u].push([Ue,Jt,.5]),Lt[u].push([Ue,Jt,.34])}}else if(u>1&&Je()<.2&&Ae(u,He-te[0]*Oe*1.7,hn-te[2]*Oe*1.7,.55)&&Ae(u,Ne,an,.34)&&Ae(u,Ne+rt/Pt*.7,an+Dt/Pt*.7,.3)&&Ae(u,Ne-rt/Pt*.7,an-Dt/Pt*.7,.3)){w.box(Ne,an,1.5,.5,Yt,p,p+.52,A("#c4c3be"));for(let sn of[-.45,0,.45])ut.push([Ne+rt/Pt*sn,p+.72+Je()*.1,an+Dt/Pt*sn,.42+Je()*.16]);At[u].push([Ne,an,.9]);for(let sn of[-.45,.45])Lt[u].push([Ne+rt/Pt*sn,an+Dt/Pt*sn,.34])}}}for(let l of ge[u]){if(l.pav)continue;let f=C(l.p),b=f.length/2,V=ye(u,l.x,l.y),J=n&&!V?[...n.roofs.map(It=>[[It[0][0],It[0][1],It[0][2],It[0][3],It[0][6],It[0][7],It[0][4],It[0][5]].flat(),It[1]]),...n.caps.filter(It=>It[0]).map(It=>[It[0],It[1]])].find(It=>Ki(It[0].length===4?It[0].flat():It[0],l.x,l.y)):null,H=l.kiosk?2.9:(V?V-p:J&&J[1]>p?J[1]-p:3.7)-.3,rt=hr[l.i%4],Dt=fl(l.r[0]||""),Pt=wn(l.r[0]||l.r[7]||"x"),Rt=!l.r[0],Yt=Rt?A("#b9b7b1"):to[Pt%to.length],ae=Rt?Yt:eo[(Pt>>>3)%eo.length],Se=[],Re=[];for(let It=0;It<b;It++){let te=It*2,Oe=(It+1)%b*2,Ne=f[Oe]-f[te],an=f[Oe+1]-f[te+1],sn=Math.hypot(Ne,an)||1;Se.push([an/sn,-Ne/sn]),Re.push(sn)}let _e=[];for(let It=0;It<b;It++){let te=Se[(It+b-1)%b],Oe=Se[It],Ne=Math.max(.35,1+te[0]*Oe[0]+te[1]*Oe[1]);_e.push(f[It*2]-(te[0]+Oe[0])/Ne*.09,f[It*2+1]-(te[1]+Oe[1])/Ne*.09)}let tn=Re.map((It,te)=>{if(It<1.3)return 0;let Oe=te*2,Ne=(te+1)%b*2,an=0,sn=0;for(let Ue of[.2,.5,.8]){let Jt=d(f[Oe]+(f[Ne]-f[Oe])*Ue+Se[te][0]*.7),gn=m(f[Oe+1]+(f[Ne+1]-f[Oe+1])*Ue+Se[te][1]*.7);Tt(u,Jt,gn)||(an++,(u===0||Qt(u,Jt,gn))&&sn++)}return an<2?0:sn>1?2:1}),ln=-1;{let It=Math.max(0,...Re.filter((Oe,Ne)=>tn[Ne]===2)),te=Oe=>Math.hypot((f[Oe*2]+f[(Oe+1)%b*2])/2-Xt[0],(f[Oe*2+1]+f[(Oe+1)%b*2+1])/2-Xt[1]);tn.forEach((Oe,Ne)=>{Oe===2&&Re[Ne]>=Math.min(4,It*.6)&&(ln<0||te(Ne)<te(ln))&&(ln=Ne)})}l.door=ln,l.h=H;{let It=ja(l.r[0]||"",Dt),[te,Oe]=Rt?["raw","#aeaca6"]:It.fl||no[Dt][Pt%no[Dt].length];Ut(te).flat(_e,[],p+.05,!0,A(Oe))}(!V||l.kiosk)&&Y.flat(f,[],p+H+.28,!0,l.kiosk?Ci:A("#c4c3bd")),Y.flat(f,[],p+H,!1,hr[0]);for(let It=0;It<b;It++){let te=It*2,Oe=(It+1)%b*2,Ne=[f[te],f[te+1]],an=[f[Oe],f[Oe+1]],sn=[_e[te],_e[te+1]],Ue=[_e[Oe],_e[Oe+1]],Jt=[Se[It][0],0,Se[It][1]],gn=[-Jt[0],0,-Jt[2]],rn=Re[It],_n=tn[It],Dn=(Ze,$e,ue)=>[Ze[0]+($e[0]-Ze[0])*ue,Ze[1]+($e[1]-Ze[1])*ue],Fn=(Ze,$e,ue,fe,Ce,un,Nn)=>{let Vn=Dn(Ne,an,Ze),Pn=Dn(Ne,an,$e),jn=Dn(sn,Ue,Ze),gi=Dn(sn,Ue,$e);Nn&&w.quad([Vn[0],ue,Vn[1]],[Pn[0],ue,Pn[1]],[Pn[0],fe,Pn[1]],[Vn[0],fe,Vn[1]],Jt,Ce),yt.quad([jn[0],ue,jn[1]],[gi[0],ue,gi[1]],[gi[0],fe,gi[1]],[jn[0],fe,jn[1]],gn,un),w.quad([Vn[0],fe,Vn[1]],[Pn[0],fe,Pn[1]],[gi[0],fe,gi[1]],[jn[0],fe,jn[1]],[0,1,0],Ce,[Vn,Pn,gi,jn])},mi=(Ze,$e)=>{let ue=Dn(Ne,an,Ze),fe=Dn(Ne,an,$e);Pe[u].push([ue[0],ue[1],fe[0],fe[1]])};if(!_n){Fn(0,1,p,p+H,rt,It%2?Yt:ae,!1),mi(0,1);continue}let Bn=p+(_n===2?Math.min(2.7,H*.8):H-.55),zn=p+(_n===2?.12:.95),yi=Math.min(.12,.3/rn),vi=It===ln?[.5-Math.min(.3,.75/rn),.5+Math.min(.3,.75/rn)]:null;Fn(0,yi,p,Bn,rt,Yt,!0),Fn(1-yi,1,p,Bn,rt,Yt,!0);let Qi=Math.min(p+H,Bn+1.05);Fn(0,1,Bn,Qi,_n===2&&l.r[0]?Ci:rt,Yt,!0),p+H+(V?0:.28)>Qi&&Fn(0,1,Qi,p+H+(V?0:.28),rt,Yt,!0);let pr=(Ze,$e)=>{Fn(Ze,$e,p,zn,_n===2?Ci:rt,Yt,!0);let ue=Dn(Ne,an,Ze),fe=Dn(Ne,an,$e);P.quad([ue[0],zn,ue[1]],[fe[0],zn,fe[1]],[fe[0],Bn,fe[1]],[ue[0],Bn,ue[1]],Jt,Xe);let Ce=Math.max(1,Math.round(($e-Ze)*rn/1.6));for(let un=0;un<=Ce;un++){let Nn=Dn(ue,fe,un/Ce);w.box(Nn[0],Nn[1],.06,.1,Math.atan2(an[1]-Ne[1],an[0]-Ne[0]),zn,Bn,Ci)}mi(Ze,$e)};if(vi?(pr(yi,vi[0]),pr(vi[1],1-yi),mi(0,yi),mi(1-yi,1)):(pr(yi,1-yi),mi(0,1)),l.r[0]&&_n===2&&(It===ln||rn>3.5)){let Ze=Math.max(.4,Math.min(.85,p+H-Bn-.08)),$e=Math.min(rn*.92,Ze*5.3),ue=$e/5.3,fe=Dn(Ne,an,.5),Ce=(an[0]-Ne[0])/rn*$e/2,un=(an[1]-Ne[1])/rn*$e/2,Nn=Jt[0]*.08,Vn=Jt[2]*.08,Pn=Math.min(Bn+.06,p+H-ue);L.quad([fe[0]+Ce+Nn,Pn,fe[1]+un+Vn],[fe[0]-Ce+Nn,Pn,fe[1]-un+Vn],[fe[0]-Ce+Nn,Pn+ue,fe[1]-un+Vn],[fe[0]+Ce+Nn,Pn+ue,fe[1]+un+Vn],Jt,Xe,xn(yn.get(l.r[0]))),w.box(fe[0]+Jt[0]*.035,fe[1]+Jt[2]*.035,$e+.08,.07,Math.atan2(an[1]-Ne[1],an[0]-Ne[0]),Pn-.04,Pn+ue+.04,Ci),Vt.box(fe[0]+Jt[0]*.2,fe[1]+Jt[2]*.2,$e*.9,.05,Math.atan2(an[1]-Ne[1],an[0]-Ne[0]),Pn+ue+.06,Pn+ue+.1,Cs)}}let He=(l.bb[2]-l.bb[0])*s,hn=(l.bb[3]-l.bb[1])*s,Rn=_e.map((It,te)=>te%2?m(It):d(It)),Gn=(It,te,Oe,Ne,an)=>{let sn=Math.cos(Oe),Ue=Math.sin(Oe);return[[-1,-1],[1,-1],[1,1],[-1,1],[0,1],[0,-1],[1,0],[-1,0]].every(Jt=>Ki(Rn,d(It+Jt[0]*Ne*sn-Jt[1]*an*Ue),m(te+Jt[0]*Ne*Ue+Jt[1]*an*sn)))},De=ja(l.r[0]||"",Dt);if(l.r[0]){let It=ln>=0?[(f[ln*2]+f[(ln+1)%b*2])/2,(f[ln*2+1]+f[(ln+1)%b*2+1])/2,Se[ln][0],Se[ln][1]]:[c(l.x),h(l.y),0,1],te=Math.atan2(It[2],-It[3]),Oe=[[It[0],It[1],1.5],[It[0]-It[2]*1.5,It[1]-It[3]*1.5,.9]],Ne=[],an=Lt[u].length,sn=(Ze,$e,ue,fe,Ce,un,Nn,Vn)=>{let Pn=Math.hypot(Ce,un);if(!Gn($e,ue,fe,Ce+.12,un+.12)||se(u,$e,ue,Math.max(Ce,un)))return!1;if(Vn){let Mi=Math.cos(fe),Nr=Math.sin(fe);for(let Ur of Oe){let Hi=Ur[0]-$e,mr=Ur[1]-ue,Qs=Math.max(0,Math.abs(Hi*Mi+mr*Nr)-Ce),ua=Math.max(0,Math.abs(-Hi*Nr+mr*Mi)-un);if(Math.hypot(Qs,ua)<Ur[2]+.55)return!1}Ne.push([$e,ue,Pn])}else{if(Oe.some(Mi=>Math.hypot(Mi[0]-$e,Mi[1]-ue)<Mi[2]+Pn*.92)||Ne.some(Mi=>Math.hypot(Mi[0]-$e,Mi[1]-ue)<Mi[2]+Pn*.92))return!1;Oe.push([$e,ue,Pn])}G.push([Ze,$e,p+.05,ue,fe,Nn??Je(),l.i]);let jn=Math.cos(fe),gi=Math.sin(fe),Ns=Math.max(1,Math.round(Ce/un));for(let Mi=0;Mi<Ns;Mi++){let Nr=Ns===1?0:-Ce+un+(Ce-un)*2*Mi/(Ns-1);Lt[u].push([$e+Nr*jn,ue+Nr*gi,Math.min(un,Ce)*.95])}return!0},Ue=.3,Jt=Math.ceil(He/Ue),gn=Math.ceil(hn/Ue),rn=c(l.bb[0]),_n=h(l.bb[1]),Dn=null,Fn=-1,mi=()=>{if(!Dn){Dn=new Uint8Array(Jt*gn);let Ce=9;for(let un=0;un<Jt*gn;un++){let Nn=rn+(un%Jt+.5)*Ue,Vn=_n+((un/Jt|0)+.5)*Ue;if(!Gn(Nn,Vn,0,.24,.24))continue;Dn[un]=1;let Pn=Math.hypot(Nn-It[0]+It[2]*.6,Vn-It[1]+It[3]*.6);Pn<Ce&&(Ce=Pn,Fn=un)}}if(Fn<0)return!0;let Ze=Dn.slice();for(let Ce=an;Ce<Lt[u].length;Ce++){let[un,Nn,Vn]=Lt[u][Ce],Pn=Vn+.34;for(let jn=Math.max(0,Math.floor((un-Pn-rn)/Ue));jn<=Math.min(Jt-1,(un+Pn-rn)/Ue);jn++)for(let gi=Math.max(0,Math.floor((Nn-Pn-_n)/Ue));gi<=Math.min(gn-1,(Nn+Pn-_n)/Ue);gi++)Math.hypot(rn+(jn+.5)*Ue-un,_n+(gi+.5)*Ue-Nn)<Pn&&(Ze[gi*Jt+jn]=0)}if(!Ze[Fn])return!1;let $e=0;for(let Ce of Ze)$e+=Ce;let ue=[Fn];Ze[Fn]=0;let fe=1;for(;ue.length;){let Ce=ue.pop(),un=Ce%Jt;for(let Nn of[un?Ce-1:-1,un<Jt-1?Ce+1:-1,Ce-Jt,Ce+Jt])Ze[Nn]&&(Ze[Nn]=0,fe++,ue.push(Nn))}return fe>$e*.93},Bn=(...Ze)=>{let $e=[G.length,Lt[u].length,Oe.length,Ne.length];return sn(...Ze)?ln>=0&&He*hn<320&&!mi()?(G.length=$e[0],Lt[u].length=$e[1],Oe.length=$e[2],Ne.length=$e[3],!1):!0:!1},zn=De.till||"till",yi=Ze=>{if(De.mid&&!De.till&&!De.back&&Rs.some(ue=>ue[1]===De))return!0;let $e=De.back||"rack";return Bn($e,It[0]-It[2]*Ze,It[1]-It[3]*Ze,te+Math.PI,1.15,$e==="fridge"?.36:.2)?(Bn(zn,It[0]-It[2]*(Ze-1.42),It[1]-It[3]*(Ze-1.42),te,...Ys[zn]),!0):!1};if(l.kiosk)Bn(zn==="rates"?"rates":"till",c(l.x),h(l.y),te,.8,.3);else{let Ze=0;for(;Ze<24&&Ki(Rn,d(It[0]-It[2]*(Ze+.5)),m(It[1]-It[3]*(Ze+.5)));)Ze+=.25;for(let ue of[Ze-.45]){if(!(ue>Ze-1&&tn.some((fe,Ce)=>fe&&Math.abs((It[0]-It[2]*Ze-f[Ce*2])*Se[Ce][0]+(It[1]-It[3]*Ze-f[Ce*2+1])*Se[Ce][1])<.5))&&yi(ue))break;{let fe=!1;for(let Ce of[.75,.6,.45])fe||(fe=Bn(zn,It[0]-It[2]*Ze*Ce,It[1]-It[3]*Ze*Ce,te,...Ys[zn]));for(let Ce of[.85,.7,.5,.3])for(let un of[0,-1.4,1.4,-2.4,2.4])for(let Nn of[zn,"till"])for(let Vn of[te,te+Math.PI/2,te-Math.PI/2])fe||(fe=Bn(Nn,It[0]-It[2]*Ze*Ce-It[3]*un,It[1]-It[3]*Ze*Ce+It[2]*un,Vn,...Ys[Nn]))}}let $e=He*hn>260;if($e&&De.rows)for(let ue of[-6,-3.2,3.2,6,8.8])Bn(zn,It[0]-It[2]*3.6-It[3]*ue,It[1]-It[3]*3.6+It[2]*ue,te+(zn==="belt"?Math.PI/2:0),...Ys[zn]);if(De.door)for(let ue of[-2.7,2.7])for(let fe of[2.4,3.7])Bn(De.door,It[0]-It[2]*fe-It[3]*ue,It[1]-It[3]*fe+It[2]*ue,te+Math.PI,1,.4);for(let ue=0;ue<b;ue++)if(!tn[ue])for(let fe=1.2;fe<Re[ue]-1.1;fe+=2.3){if(Je()<(Dt==="desk"&&De===jr.desk?.3:.06))continue;let Ce=De.wall[(fe/2.3+ue+Pt|0)%De.wall.length],[un,Nn]=ta[Ce]||[1,.24],Vn=ue*2,Pn=(ue+1)%b*2,jn=fe/Re[ue],gi=f[Vn]+(f[Pn]-f[Vn])*jn-Se[ue][0]*(Nn+.24),Ns=f[Vn+1]+(f[Pn+1]-f[Vn+1])*jn-Se[ue][1]*(Nn+.24),Mi=Math.atan2(-Se[ue][1],-Se[ue][0])-Math.PI/2;Bn(Ce,gi,Ns,Mi,un,Nn)}if(De.rows){let ue=Math.cos(te),fe=Math.sin(te),Ce=Math.hypot(He,hn)/2,un=(c(l.bb[0])+c(l.bb[2]))/2,Nn=(h(l.bb[1])+h(l.bb[3]))/2,Vn=$e?3:2,Pn=0;for(let jn=-Math.ceil(Ce/De.rows)*De.rows,gi=0;jn<Ce;jn+=De.rows,gi++){let Ns=De.mid[gi%De.mid.length],[Mi,Nr]=Ys[Ns],Ur=Mi*2+(Ns==="aisle"||Ns==="books2"?.04:.75);for(let Hi=-Ce,mr=0;Hi<Ce;Hi+=Ur,mr++){if(mr%(Vn+1)===Vn&&Ur<Mi*2+.5){if(Hi-=Ur-1.7,De.bays){let Qs=un+(Hi+.9)*ue-jn*fe,ua=Nn+(Hi+.9)*fe+jn*ue;gi%3===1&&Gn(Qs,ua,te,.5,.5)&&Oe.every(Vh=>Math.hypot(Vh[0]-Qs,Vh[1]-ua)>Vh[2]+.9)&&(G.push(["pillar",Qs,p+.05,ua,te,Je(),l.i,H]),Lt[u].push([Qs,ua,.4]))}continue}Pn<420&&Bn(Ns,un+Hi*ue-jn*fe,Nn+Hi*fe+jn*ue,te,Mi,Nr,null,1)&&Pn++}if(De.bays&&gi%2)for(let Hi=-Ce;Hi<Ce;Hi+=2.6){let mr=un+Hi*ue-(jn+De.rows/2)*fe,Qs=Nn+Hi*fe+(jn+De.rows/2)*ue;Gn(mr,Qs,te,1.3,.1)&&G.push(["bay",mr,p+.05,Qs,te,Je(),l.i])}}}else for(let ue=0,fe=0,Ce=Math.min($e?44:16,He*hn/7);ue<Ce*9&&fe<Ce;ue++){let un=De.mid[fe%De.mid.length],Nn=Ys[un],Vn=c(l.bb[0])+Je()*He,Pn=h(l.bb[1])+Je()*hn;Bn(un,Vn,Pn,te+(Dt==="food"&&Je()<.5?Math.PI/2:0),Nn[0],Nn[1])&&fe++}if(Dt==="food"&&ln>=0&&u>1)for(let ue of[-2.6,2.6]){let fe=It[0]+It[2]*2.3-It[3]*ue,Ce=It[1]+It[3]*2.3+It[2]*ue;Ae(u,fe,Ce,1.25)&&!_t(u,fe,Ce)&&(G.push(["food",fe,p+.02,Ce,te,Je(),-1],...ye(u,d(fe),m(Ce))?[]:[["shade",fe,p,Ce,0,Je(),-1]]),At[u].push([fe,Ce,1.5]),Lt[u].push([fe,Ce,.5],[fe+Math.cos(te)*.8,Ce+Math.sin(te)*.8,.3],[fe-Math.cos(te)*.8,Ce-Math.sin(te)*.8,.3]))}}let vi=Math.cos(te),Qi=Math.sin(te),pr=p+H-.03;for(let Ze=-40;Ze<=40;Ze+=3)for(let $e=-40;$e<=40;$e+=3){let ue=c(l.x)+Ze*vi-$e*Qi,fe=h(l.y)+Ze*Qi+$e*vi;ue<c(l.bb[0])||ue>c(l.bb[2])||fe<h(l.bb[1])||fe>h(l.bb[3])||!Gn(ue,fe,te+Math.PI/2,.8,.25)||wt.box(ue,fe,1.3,.13,te+Math.PI/2,pr-.05,pr,Cs)}}if(l.r[0]){let It=He>=hn*.9,te=It?He:hn,Oe=It?hn:He,Ne=Math.min(te*.94,Oe*.62*5.3),an=Ne/5.3,sn=c(l.x),Ue=h(l.y),Jt=p+H+.2,gn=It?[[-Ne/2,an/2],[Ne/2,an/2],[Ne/2,-an/2],[-Ne/2,-an/2]]:[[an/2,Ne/2],[an/2,-Ne/2],[-an/2,-Ne/2],[-an/2,Ne/2]],rn=xn(yn.get(l.r[0])),_n=gn.map(Dn=>[sn+Dn[0],Jt,Ue+Dn[1]]);j[It?0:2].quad(..._n,[0,1,0],Xe,rn),j[It?1:3].quad(..._n,[0,1,0],Xe,[rn[2],rn[3],rn[0],rn[1]])}}if(n&&u<2){let l=C(Ge[u][0][0]);for(let f=0;f<l.length;f+=2){let b=(f+2)%l.length,V=Math.hypot(l[b]-l[f],l[b+1]-l[f+1]),J=Math.max(1,Math.round(V/3)),H=[(l[b+1]-l[f+1])/V,0,(l[f]-l[b])/V];for(let rt=0;rt<J;rt++){let Dt=Se=>[l[f]+(l[b]-l[f])*Se-0,l[f+1]+(l[b+1]-l[f+1])*Se],Pt=Dt(rt/J),Rt=Dt((rt+1)/J),Yt=Dt((rt+.5)/J);if(n.city&&u===0&&[[965,815],[100,740],[560,1520]].some(Se=>Math.hypot(Yt[0]-c(Se[0]),Yt[1]-h(Se[1]))<4.5)||[-1.5,1.5].some(Se=>Tt(u,d(Yt[0]+H[0]*Se),m(Yt[1]+H[2]*Se))))continue;let ae=Math.atan2(Rt[1]-Pt[1],Rt[0]-Pt[0]);w.box(Yt[0],Yt[1],V/J,.2,ae,p,p+1.1,as),w.box(Pt[0],Pt[1],.5,.5,ae,p,g[u+1]-.28,as);for(let Se=0;Se<5;Se++)w.box(Yt[0],Yt[1],V/J,.06,ae,p+1.5+Se*.52,p+1.62+Se*.52,A("#a08a6c"));Pe[u].push([Pt[0],Pt[1],Rt[0],Rt[1]])}}}if(n){let l=C(Ge[u].map(Pt=>Pt[0]).flat()),f=l.filter((Pt,Rt)=>!(Rt%2)),b=l.filter((Pt,Rt)=>Rt%2),V=Math.min(...f),J=Math.max(...f),H=Math.min(...b),rt=Math.max(...b),Dt=u<2?8:5.2;for(let Pt=V+4;Pt<J;Pt+=Dt)for(let Rt=H+4;Rt<rt;Rt+=Dt){let Yt=ye(u,d(Pt),m(Rt));if(!Yt||Tt(u,d(Pt),m(Rt))||!Qt(u,d(Pt),m(Rt)))continue;u<2&&Ae(u,Pt,Rt,.8)&&(w.box(Pt,Rt,.62,.62,0,p,Yt-.28,A("#cfcdc7")),w.box(Pt,Rt,.66,.66,0,p+.1,p+1.2,A("#d9b23c")),At[u].push([Pt,Rt,.7]),Lt[u].push([Pt,Rt,.44]));let ae=Pt+(u<2?Dt/2:0);ye(u,d(ae),m(Rt))===Yt&&!Tt(u,d(ae),m(Rt))&&!se(u,ae,Rt,.8)&&nn(ae,Rt,.8).every(Se=>ye(u,d(Se[0]),m(Se[1]))===Yt&&!Tt(u,d(Se[0]),m(Se[1])))&&(Vt.box(ae,Rt,1.3,.14,u<2?Math.PI/2:0,Yt-.36,Yt-.29,Cs),io[u].push([ae,Rt]))}}for(let l of t.levels[u].pins){let f=l[3]||"",b=c(l[1]),V=h(l[2]);if(!(l[0]==="lift"&&n)){if(l[0]==="lift"){let J=Math.max(2.9,(g[u+1]||S)-p-.3);w.box(b,V,2.3,2.3,0,p,p+J,A("#8f979b"));for(let H of[-1,1])for(let rt of[-.42,.42])w.box(b+rt,V+H*1.17,.8,.05,0,p+.02,p+2.2,A("#cfd6d9"));Pe[u].push([b-1.15,V-1.15,b+1.15,V-1.15],[b+1.15,V-1.15,b+1.15,V+1.15],[b+1.15,V+1.15,b-1.15,V+1.15],[b-1.15,V+1.15,b-1.15,V-1.15])}else if(!/escal|travel/i.test(f)){w.box(b,V,.08,.08,0,p,p+2.3,Ci);let J=A(l[0]==="exit"?"#0f8a5f":l[0]==="wc"?"#1f6fd1":"#2b6f8f");if(w.box(b,V,.8,.06,0,p+2.2,p+2.9,J),w.box(b,V,.06,.8,0,p+2.2,p+2.9,J),l[0]==="stairs")for(let H=0;H<7;H++)w.box(b+1+H*.32,V,.32,1.5,0,p,p+.18*(H+1),as)}}}for(let l of xe.filter(f=>f.l===u)){let f=(ye(u,d(l.x),m(l.z))||p+3.4)-.28,b=A("#3f464a"),V=A("#c3cacd"),J=A("#dcdad4");for(let rt of[-1,1]){w.box(l.x+rt*.95,l.z,.4,2.3,0,p,f,J),yt.box(l.x+rt*.742,l.z,.02,2.2,0,p+.06,p+2.15,A("#a9b2b6")),yt.box(l.x+rt*.7,l.z,.05,1.9,0,p+.9,p+.96,V);let Dt=l.z+rt*1.155;for(let Pt of[-.79,.79])yt.box(l.x+Pt,Dt,.1,.06,0,p,p+2.2,V);yt.box(l.x,Dt,1.68,.06,0,p+2.15,p+2.26,V),yt.box(l.x+.98,Dt+rt*.01,.16,.04,0,p+.95,p+1.35,b),wt.box(l.x+.98,Dt+rt*.035,.07,.012,0,p+1.18,p+1.25,A("#ffcf7a")),wt.box(l.x+.98,Dt+rt*.035,.07,.012,0,p+1.05,p+1.12,A("#ffcf7a")),Ft(u,["lift","Lift","Level "+t.levels[u].name],l.x,p+2.3,l.z+rt*1.2,1.7,rt>0?0:Math.PI),jt.push([u,l.x,p+.04,l.z+rt*1.13,rt]),Ct.push({k:"lift",id:"l"+l.id,l:u,x:l.x,z:l.z+rt*1.75,cx:l.x,cz:l.z,side:rt,name:"Lift"})}w.box(l.x,l.z,1.5,2.3,0,p+2.15,f,J),yt.box(l.x,l.z,1.48,2.24,0,p,p+.05,A("#54595c")),wt.box(l.x,l.z,.9,1.3,0,p+2.12,p+2.145,A("#fff4dd"));let H=1.15;Pe[u].push([l.x-H,l.z-H,l.x+H,l.z-H],[l.x+H,l.z-H,l.x+H,l.z+H],[l.x+H,l.z+H,l.x-H,l.z+H],[l.x-H,l.z+H,l.x-H,l.z-H])}{let l=at.mesh(xt.vine,!0,!0);l&&_.add(l);let f=nt.mesh(xt.net,!1,!1);f&&(f.renderOrder=2,_.add(f));let b=yt.mesh(q(xt.plain,u),!1,!0);b&&_.add(b);let V=wt.mesh(xt.glow,!1,!1);V&&_.lid.add(V);let J=Vt.mesh(xt.glow,!1,!1);J&&_.lid.add(J)}ea[u].push(...ut),_.add(...[w.mesh(q(xt.wall,u)),...Object.entries(U).map(([l,f])=>f.mesh(q(xt[l],u),!1)),L.mesh(Q,!1,!1)].filter(Boolean));let mt=P.mesh(xt.glass,!1,!1);mt&&(mt.renderOrder=3,_.add(mt));let Ht=Y.mesh(xt.wall);Ht&&_.lid.add(Ht),j.forEach((l,f)=>{let b=l.mesh(li,!1,!1);b&&(b.renderOrder=4,b.way=f,qn.push(b),_.tags.add(b))});let Me=[],T=(l,f,b,V,J,H,rt,Dt)=>{let Pt=Math.cos(l[4]),Rt=Math.sin(l[4]);Me.push([l[1]+f*Pt-V*Rt,l[2]+b+H/2,l[3]+f*Rt+V*Pt,l[4],J,H,rt,Dt])},Gt=(l,f)=>f[l[5]*f.length|0],zt=["#8a5a35","#b98a5b","#6b4a33"],ht=[],Mt=[],St=[],lt=(...l)=>{T(...l),ht.push(Me.pop())},me=["#c46a60","#e2bd74","#6f9dc0","#86ae84","#f1eadd","#97829f","#56636a","#dda9ba","#dd9a68","#d9d5cb","#8fb7b4","#b98f6f"],X=(l,f)=>me[(l[5]*9973+f*7+(f*f>>2)|0)%12],B=v?4:5,K=(l,f,b,V,J,H,rt)=>{let Dt=/^book/.test(l[0])?Mt:St;for(let Pt=0;Pt<b;Pt++)T(l,-f/2+(Pt+.5)*f/b,V,H,f/b*.9,J*(.7+(l[5]*97+Pt*5)%1*.3),rt,X(l,Pt+(V*7|0))),Dt.push(Me.pop())},W=(l,f,b,V,J)=>{T(l,f,.4,b,.44,.06,.44,V);for(let H of[-.17,.17])T(l,f+H,0,b,.035,.4,.36,"#4a4440");J&&T(l,f+(J===1?.2:J===2?-.2:0),.46,b+(J===3?.2:J===4?-.2:0),J<3?.05:.44,.45,J<3?.44:.05,V)},$={books(l){T(l,0,0,-.16,2.2,2.7,.05,"#5d4330");for(let f of[-1.08,1.08])T(l,f,0,0,.05,2.7,.34,"#6f5138");for(let f=0;f<7;f++)T(l,0,.06+f*.38,0,2.15,.03,.32,"#7d5c40"),K(l,2.08,B+1,.09+f*.38,.29,.02,.22)},books2(l){T(l,0,0,0,2.3,.1,.7,"#4a3627"),T(l,0,.1,0,2.3,1.5,.04,"#5d4330");for(let f of[-1.13,1.13])T(l,f,0,0,.05,1.62,.7,"#6f5138");for(let f=0;f<4;f++){T(l,0,.1+f*.38,0,2.24,.03,.66,"#7d5c40");for(let b of[-.18,.18])K([...l.slice(0,5),(l[5]+b+1)%1],2.16,B,.13+f*.38,.28,b,.24)}},aisle(l){T(l,0,0,0,2.4,.14,.8,"#dcdcd8"),T(l,0,.14,0,2.4,1.55,.05,"#e8e8e4");for(let f=0;f<4;f++){T(l,0,.14+f*.4,0,2.4,.03,.76,"#c9ccce");for(let b of[-.2,.2])K([...l.slice(0,5),(l[5]+b+1)%1],2.34,B,.17+f*.4,.3,b,.3)}},aisle1(l){T(l,0,0,-.18,2.2,2.3,.05,"#e8e8e4");for(let f=0;f<5;f++)T(l,0,.1+f*.45,0,2.2,.03,.36,"#c9ccce"),K(l,2.14,B,.13+f*.45,.34,.02,.28)},cosmetic(l){T(l,0,0,-.16,2.2,2.3,.05,"#f7f7f5"),lt(l,0,2.15,0,2.2,.14,.3,"#fff4dc");for(let f=0;f<5;f++){T(l,0,.1+f*.42,0,2.2,.03,.32,"#e3e6e6");for(let b=0;b<B+2;b++)T(l,-.95+b*1.9/(B+1),.13+f*.42,.02,.15,.16+(b*3+f)%3*.05,.16,["#ffffff","#d98aa8","#7fc0c4","#e9d9a8","#8f7ab8","#f0b7a0"][(b+f*2+(l[5]*6|0))%6])}},fridge(l){T(l,0,0,-.05,2.16,2.2,.6,"#3c4448"),lt(l,0,.22,.252,2.04,1.85,.02,"#d9ecf2");for(let f=0;f<4;f++){T(l,0,.24+f*.46,.27,2.04,.03,.05,"#9fb0b6");for(let b=0;b<B+3;b++)T(l,-.92+b*1.84/(B+2),.27+f*.46,.285,.13,.28,.05,X(l,b+f*4))}for(let f of[-1.02,-.34,.34,1.02])T(l,f,.2,.33,.04,1.88,.04,"#22282b")},produce(l){T(l,0,0,0,2,.62,.78,"#7a5a3c");for(let f=0;f<4;f++){T(l,-.75+f*.5,.62,.08,.46,.1,.6,"#a9805a");for(let b=0;b<4;b++)T(l,-.84+f*.5+(b&1)*.18,.72,-.06+(b>>1)*.24,.15,.1,.18,["#d23c2e","#f0a32b","#6fae3f","#e8d24a","#8a3f7a","#e6772e"][(f+(l[5]*6|0))%6])}},belt(l){T(l,0,0,0,2.6,.82,.6,"#e4e4df"),T(l,-.4,.82,0,1.6,.03,.46,"#26292b"),T(l,.8,.82,0,.5,.4,.36,"#33393c"),lt(l,.8,1.24,.1,.36,.26,.03,"#bfe3f2"),T(l,1.2,0,-.2,.06,2.1,.06,"#8a9094"),lt(l,1.2,2.1,-.2,.3,.3,.1,"#7ddc8b"),K(l,1,3,.85,.16,0,.2)},bar(l){let f=Gt(l,["#8a5a35","#2f3a3f","#d9d2c4","#a8553f"]);T(l,0,0,0,2.9,1.05,.6,f),T(l,0,1.05,0,3,.06,.7,"#efece4"),T(l,1,1.11,0,.36,.3,.06,"#1b2024"),T(l,.3,1.11,0,.3,.24,.3,"#d9dde0");for(let b=0;b<4;b++)T(l,-1.2+b*.22,1.11,-.1,.09,.17,.09,b&1?"#efe6d6":"#c9a882");for(let b=0;b<3;b++){T(l,-1+b,2.25,.55,.96,.56,.05,"#1f2426"),lt(l,-1+b,2.29,.52,.88,.48,.02,["#fff0cf","#ffe3b0","#f7f3e6"][b]);for(let V=0;V<3;V++)T(l,-1.2+b+V*.2,2.5,.505,.14,.16,.01,X(l,b*3+V))}},cakes(l){T(l,0,0,0,2.9,.5,.7,"#7a5a3c"),lt(l,0,.5,.2,2.8,.8,.02,"#fff0d2"),T(l,0,1.3,0,2.9,.05,.7,"#efece4");for(let f=0;f<2;f++){T(l,0,.52+f*.38,-.05,2.8,.03,.5,"#cfd8da");for(let b=0;b<8;b++)T(l,-1.22+b*.35,.55+f*.38,-.12,.22,.13,.22,["#f3d9b0","#8a4a2c","#f0a7b4","#fff4e2","#c9473f"][(b+f*2+(l[5]*5|0))%5])}},brew(l){T(l,0,0,0,2.2,.95,.4,"#6b4a33"),T(l,0,.95,0,2.26,.05,.44,"#e8e4da"),T(l,-.5,1,0,.8,.45,.36,"#b9c0c4"),T(l,-.5,1.05,.19,.6,.1,.04,"#2b2f32"),T(l,.35,1,0,.24,.5,.28,"#2b2f32"),T(l,.75,1,0,.24,.55,.28,"#c9473f");for(let f of[1.75,2.1]){T(l,0,f,-.05,2.2,.04,.26,"#8a5a35");for(let b=0;b<7;b++)T(l,-.93+b*.31,f+.04,-.05,.11,.15,.11,b%3?"#efe6d6":"#a8553f")}},fryer(l){T(l,0,0,0,2.2,.95,.4,"#aeb5b9"),T(l,0,1.7,0,2.2,.5,.4,"#c3c9cc");for(let f=0;f<3;f++)T(l,-.7+f*.5,.95,0,.4,.14,.3,"#d9a13c");lt(l,.75,.98,.1,.5,.35,.04,"#ffb35a")},drinks(l){T(l,0,0,-.1,2.2,2.3,.2,"#4a4f52");for(let f=0;f<5;f++)T(l,0,.3+f*.4,.06,2.16,.03,.2,"#c9ccce"),K(l,2.1,B+2,.33+f*.4,.26,.06,.14)},stall(l){let f=X(l,3);T(l,0,0,.3,2.1,1,.5,f),T(l,0,1,.3,2.16,.05,.56,"#efece4"),T(l,0,0,-.6,2.1,2.7,.08,"#e4ddd0"),T(l,0,2.35,.2,2.16,.42,.1,f),lt(l,0,2.42,.262,1.9,.28,.02,"#fff3d6"),T(l,-.5,1.05,.25,.7,.3,.36,"#aeb5b9"),T(l,.5,0,-.35,.8,.95,.4,"#aeb5b9"),K(l,.9,3,1.7,.3,-.5,.06)},long(l){T(l,0,.72,0,2.4,.05,.8,"#d9c7a8");for(let f of[-1,1])T(l,f,0,0,.08,.72,.6,"#555");for(let f of[-.8,0,.8])for(let b of[-.68,.68])W(l,f,b,"#c9473f",b>0?3:4)},booth(l){let f=Gt(l,["#8a3f35","#3f5a4c","#a8553f","#4a5568"]);for(let b of[-1,1])T(l,0,0,b*.68,1.3,.45,.46,f),T(l,0,.45,b*.88,1.3,.65,.1,f);T(l,0,.7,0,1.2,.05,.62,Gt(l,zt)),T(l,0,0,0,.1,.7,.1,"#333"),T(l,.35,.75,0,.12,.16,.12,"#c9473f")},round(l){let f=Gt(l,["#efece4","#b98a5b","#3a3f42"]);for(let b of[0,.393,.785,1.178])T([...l.slice(0,4),l[4]+b,l[5]],0,.7,0,.62,.04,.62,f);T(l,0,0,0,.07,.7,.07,"#333"),T(l,0,0,0,.4,.03,.4,"#333"),W(l,-.52,0,Gt(l,["#c79a55","#5c7a5a","#d9d2c4"]),2),W(l,.52,0,Gt(l,["#c79a55","#5c7a5a","#d9d2c4"]),1),T(l,.12,.74,.05,.08,.11,.08,"#fff")},shelfy(l){T(l,0,0,0,2,.85,.4,"#a9805a");for(let f of[1.35,1.8]){T(l,0,f,-.08,2,.04,.26,"#8a5a35");for(let b=0;b<5;b++)T(l,-.8+b*.4,f+.04,-.08,.15,.18,.15,b%2?"#5a7f52":X(l,b))}},bread(l){T(l,0,0,0,2,1.9,.06,"#a9805a");for(let f=0;f<4;f++){T(l,0,.4+f*.42,.14,2,.04,.34,"#8a5a35");for(let b=0;b<6;b++)T(l,-.8+b*.32,.44+f*.42,.14,.24,.12,.2,b%2?"#d9a05a":"#b9783a")}},games(l){T(l,0,0,-.14,2.2,2.3,.05,"#4a3627");for(let f=0;f<6;f++){T(l,0,.06+f*.38,0,2.2,.03,.3,"#7d5c40");for(let b=0;b<5;b++)T(l,-.86+b*.43,.09+f*.38,0,.38,.09,.26,X(l,b+f)),T(l,-.86+b*.43,.18+f*.38,0,.36,.08,.25,X(l,b+f*3+2))}},play(l){T(l,0,.7,0,1.1,.05,1.1,"#8a5a35"),T(l,0,0,0,.12,.7,.12,"#333"),T(l,0,.75,0,.6,.015,.6,"#efe6d6");for(let f=0;f<6;f++)T(l,-.2+f%3*.2,.765,-.15+(f>>1)*.15,.05,.05,.05,X(l,f));T(l,.38,.75,.3,.12,.02,.18,"#c9473f"),W(l,-.8,0,"#3f5a4c",2),W(l,.8,0,"#3f5a4c",1),W(l,0,.8,"#c79a55",3),W(l,0,-.8,"#c79a55",4)},pipe(l){T(l,0,.35,0,.7,.04,.7,"#4a3627"),T(l,0,0,0,.3,.35,.3,"#333"),T(l,0,.39,0,.16,.18,.16,"#3f7fb5"),T(l,0,.57,0,.05,.4,.05,"#c79a55"),T(l,0,.97,0,.12,.05,.12,"#c9473f");for(let f of[-1,1])T(l,f*.75,0,0,.4,.38,1.1,"#7a2f35"),T(l,f*.92,.38,0,.1,.35,1.1,"#7a2f35")},pc(l){T(l,0,.72,-.35,1.3,.05,.6,"#22262b");for(let f of[-.6,.6])T(l,f,0,-.35,.05,.72,.5,"#333");T(l,0,.85,-.5,.75,.42,.04,"#111"),lt(l,0,.88,-.475,.7,.36,.01,Gt(l,["#6ac7ff","#b48cff","#7dffb0","#ff9a7a"])),lt(l,0,.77,-.2,.42,.02,.14,"#ff5fa8"),T(l,.5,.1,-.35,.2,.45,.4,"#111"),T(l,0,.42,.3,.5,.1,.5,"#1b1e22"),T(l,0,.5,.54,.48,.8,.1,Gt(l,["#c9473f","#3f7fb5","#5a9a5a"])),T(l,0,0,.3,.08,.42,.08,"#444")},specs(l){T(l,0,0,-.14,2.2,2.4,.06,"#f3f1ec"),T(l,0,0,.02,2.2,.6,.34,"#d8c3a0"),lt(l,0,2.3,0,2.1,.08,.2,"#fff4dc");for(let f=0;f<6;f++){T(l,0,.78+f*.25,-.05,2,.015,.16,"#dfe6e8");for(let b=0;b<6;b++)for(let V of[-.055,.055])T(l,-.82+b*.33+V,.8+f*.25,0,.09,.06,.02,["#1b1e22","#7a4a2c","#b03a3a","#33507a"][(b+f)%4])}},case(l){T(l,0,0,0,1.8,.6,.6,"#e4ddd0"),lt(l,0,.62,0,1.7,.02,.5,"#fff6e2");for(let f of[-.88,.88])T(l,f,.6,0,.03,.36,.6,"#b9c4c8");T(l,0,.96,0,1.82,.03,.62,"#cfe0e6");for(let f=0;f<7;f++)T(l,-.72+f*.24,.64,0,.12,.05,.1,X(l,f))},mirror(l){T(l,0,0,0,.5,.05,.4,"#333"),T(l,0,0,-.05,.06,.8,.06,"#333"),T(l,0,.7,0,.56,1.05,.04,"#8a5a35"),T(l,0,.75,.03,.48,.95,.02,"#dfeaf0")},gadget(l){T(l,0,0,-.14,2.2,2.3,.05,"#e9e9e6"),lt(l,0,1.5,-.09,1.5,.7,.02,Gt(l,["#8fc6ee","#f0c27a","#b7a5e8"]));for(let f=0;f<3;f++){T(l,0,.3+f*.4,0,2.2,.03,.28,"#c9a882");for(let b=0;b<6;b++)T(l,-.88+b*.35,.33+f*.4,0,.2,.24,.06,b%2?"#ffffff":"#33383b")}},phones(l){T(l,0,.8,0,2.2,.07,.9,"#d9b98c");for(let f of[-1,1])T(l,f,0,0,.08,.8,.8,"#c9a26f");for(let f=0;f<5;f++)for(let b of[-.25,.25])T(l,-.85+f*.42,.87,b,.1,.1,.05,"#ddd"),T(l,-.85+f*.42,.95,b,.1,.17,.02,"#111"),lt(l,-.85+f*.42,.96,b+(b>0?.013:-.013),.085,.15,.004,["#7ec8ff","#ffb27a","#c7a0ff"][f%3])},tread(l){T(l,0,.1,.15,.75,.12,1.5,"#1b1e22");for(let f of[-.38,.38])T(l,f,.1,.15,.06,.16,1.5,"#9aa2a6"),T(l,f,.2,-.6,.05,1.05,.06,"#9aa2a6"),T(l,f,.95,-.35,.05,.05,.5,"#33383b");T(l,0,1.15,-.62,.74,.34,.08,"#22262b"),lt(l,0,1.2,-.575,.4,.22,.01,"#7ec8ff")},dumb(l){for(let f=0;f<3;f++){T(l,0,.25+f*.38,0,2,.05,.34,"#33383b");for(let b=0;b<6;b++){T(l,-.8+b*.32,.33+f*.38,0,.05,.05,.3,"#b9c0c4");for(let V of[-.12,.12])T(l,-.8+b*.32,.3+f*.38,V,.15,.15,.09,"#1b1e22")}}for(let f of[-1,1])T(l,f,0,0,.06,1.2,.4,"#7a4aa8")},bench(l){T(l,0,.38,.1,.34,.1,1.15,"#1b1e22");for(let f of[-.35,.55])T(l,0,0,f,.3,.38,.06,"#8a9094");for(let f of[-.45,.45])T(l,f,0,-.4,.06,1.15,.06,"#8a9094");T(l,0,1.08,-.4,1.35,.035,.035,"#d3d9dc");for(let f of[-.6,.6])T(l,f,.9,-.4,.07,.4,.4,"#22262b")},press(l){for(let f of[-.8,.8])for(let b of[-.6,.6])T(l,f,0,b,.08,2.2,.08,"#5a3a8a");for(let f of[-.6,.6])T(l,0,2.15,f,1.68,.08,.08,"#5a3a8a");for(let f of[-.8,.8])T(l,f,2.15,0,.08,.08,1.28,"#5a3a8a");T(l,0,1.25,.5,1.8,.035,.035,"#d3d9dc");for(let f of[-.72,.72])T(l,f,1.05,.5,.08,.44,.44,"#22262b");T(l,0,0,0,1.5,.02,1.1,"#2b2f32")},mirrorw(l){T(l,0,.15,-.04,2.2,2.05,.04,"#8a9094"),T(l,0,.2,-.015,2.12,1.95,.02,"#cfdde3")},mat(l){T(l,0,0,0,.62,.015,1.8,Gt(l,["#7a9a8a","#a87a9a","#5f8fb0","#c79a55"])),T(l,0,.015,-.75,.16,.1,.16,"#e6dcc8")},crash(l){T(l,0,0,0,1.9,.32,1,Gt(l,["#c9473f","#3f7fb5","#e0a63a"])),T(l,0,.32,0,1.9,.02,1,"#efe6d6")},beamg(l){T(l,0,1.05,0,3.1,.15,.12,"#d9b98c");for(let f of[-1.2,1.2])T(l,f,0,0,.1,1.05,.08,"#3f7fb5"),T(l,f,0,0,.1,.06,.8,"#33383b")},vault(l){T(l,0,.25,0,.5,.75,1.1,"#a8553f"),T(l,0,0,0,.4,.25,.7,"#33383b"),T(l,0,0,.75,.9,.12,.1,"#d9b98c")},bag(l){T(l,0,.55,0,.34,1.25,.34,Gt(l,["#1b1e22","#a3242b"])),T(l,0,.9,0,.36,.1,.36,"#efe6d6"),T(l,0,1.8,0,.03,.8,.03,"#8a9094")},washer(l){for(let f of[-.5,.5])for(let b of[0,1.05])T(l,f,b,0,.94,1,.66,b?"#e9edee":"#dfe5e7"),T(l,f,b+.28,.335,.52,.52,.02,"#33383b"),lt(l,f,b+.36,.348,.36,.36,.01,"#a9d3e6"),T(l,f,b+.87,.335,.8,.08,.02,"#3f7fb5")},fold(l){T(l,0,.85,0,1.8,.05,.8,"#efece4");for(let f of[-.8,.8])T(l,f,0,0,.06,.85,.7,"#8a9094");for(let f=0;f<3;f++)T(l,-.5+f*.5,.9,0,.34,.1+f%2*.08,.3,X(l,f))},dent(l){T(l,0,.5,.1,.6,.12,1.5,"#5fa8a0"),T(l,0,.6,-.65,.5,.3,.12,"#5fa8a0"),T(l,0,0,.1,.4,.5,.6,"#e4e8e8"),T(l,.55,0,-.4,.08,1.9,.08,"#dfe5e7"),T(l,.25,1.85,-.35,.7,.06,.06,"#dfe5e7"),lt(l,0,1.76,-.35,.28,.06,.2,"#fff6dc"),T(l,-.6,.7,0,.4,.04,.3,"#cfd8da"),T(l,-.6,0,0,.06,.7,.06,"#cfd8da")},dialysis(l){T(l,-.15,.35,.1,.7,.16,1.3,"#6f94a8"),T(l,-.15,.45,-.5,.7,.65,.14,"#6f94a8"),T(l,-.15,0,.1,.6,.35,.9,"#5a6a72"),T(l,.5,0,-.3,.4,1.35,.4,"#e9edee"),lt(l,.5,1.08,-.09,.28,.2,.01,"#8fdc9a")},bed(l){T(l,0,.55,0,.75,.12,1.9,"#dfe7e9"),T(l,0,.67,-.72,.5,.09,.32,"#ffffff");for(let f of[-.7,.7])T(l,0,0,f,.6,.55,.08,"#8a9094");T(l,0,.665,.35,.76,.02,1,"#a7c7cf")},wait(l){for(let f=0;f<4;f++)T(l,-.75+f*.5,.42,.05,.46,.06,.44,"#4f7f92"),T(l,-.75+f*.5,.5,-.17,.46,.42,.05,"#4f7f92");T(l,0,.2,0,2,.06,.08,"#8a9094")},cabinet(l){T(l,0,0,0,2,1.95,.38,Gt(l,["#e6e3da","#d0c2a8","#c5ccd0"]));for(let f=0;f<4;f++)T(l,-.75+f*.5,.06,.195,.47,1.83,.012,Gt(l,["#f0eee7","#dccfb6","#d5dbde"])),T(l,-.6+f*.5,.9,.21,.02,.18,.02,"#33383b");T(l,.5,1.95,0,.3,.25,.2,"#5a7f52")},cage(l){for(let f of[-.5,.5])for(let b of[.05,.95]){T(l,f,b,0,.94,.85,.6,"#aeb5b9"),T(l,f,b+.06,.305,.84,.72,.01,"#3a4043");for(let V=0;V<6;V++)T(l,f-.36+V*.145,b+.06,.315,.02,.72,.02,"#d3d9dc")}},wash(l){T(l,0,.35,.2,.55,.12,.7,"#22262a"),T(l,0,.45,.5,.55,.5,.12,"#22262a"),T(l,0,0,.2,.4,.35,.4,"#8a9094"),T(l,0,0,-.5,.5,.85,.4,"#2b2f32"),T(l,0,.85,-.45,.55,.12,.5,"#f3f5f5")},cubby(l){T(l,0,0,0,2,1.1,.36,"#d9b98c");for(let f=0;f<10;f++)T(l,-.8+f%5*.4,.08+(f/5|0)*.52,.185,.34,.42,.01,X(l,f));K(l,1.6,4,1.1,.22,0,.2)},board(l){T(l,0,.8,-.04,2,1.2,.05,"#a9805a"),T(l,0,.86,-.01,1.9,1.08,.02,"#f7faf9");for(let f=0;f<4;f++)T(l,-.5+(f&1)*.3,1.1+f*.18,.005,.7+f*37%5*.08,.025,.005,["#25407a","#a3242b","#2f6b3c"][f%3])},tiny(l){T(l,0,.46,0,.9,.05,.9,Gt(l,["#f4c63d","#7fc0c4","#e99a7a"])),T(l,0,0,0,.3,.46,.3,"#d9b98c");for(let[f,b,V]of[[-.62,0,0],[.62,0,1],[0,.62,2],[0,-.62,3]])T(l,f,.26,b,.3,.05,.3,X(l,V)),T(l,f*1.2,.3,b*1.2,f?.04:.3,.3,f?.3:.04,X(l,V)),T(l,f,0,b,.2,.26,.2,"#c9a26f");T(l,.15,.51,.1,.2,.01,.26,"#fff")},rug(l){for(let f=0;f<12;f++)T(l,-.75+f%4*.5,0,-.5+(f/4|0)*.5,.5,.014,.5,["#f4c63d","#e6772e","#5a9a5a","#3f7fb5","#d98aa8"][(f*2+(f/4|0))%5]);for(let f=0;f<5;f++)T(l,-.4+f*.17,.014,.1+f%2*.2,.13,.13*(1+f%2),.13,X(l,f))},guitar(l){T(l,0,.5,-.12,2.2,1.9,.05,"#7a5a3c");for(let f=0;f<5;f++){let b=["#b9783a","#1b1e22","#a3242b","#d9a05a","#3f7fb5"][f];T(l,-.8+f*.4,.8,-.04,.28,.3,.07,b),T(l,-.8+f*.4,1.08,-.04,.2,.22,.07,b),T(l,-.8+f*.4,1.3,-.04,.05,.6,.03,"#4a3627")}},piano(l){T(l,0,0,-.35,1.45,1.2,.35,"#1b1e22"),T(l,0,.68,-.08,1.45,.08,.3,"#1b1e22"),T(l,0,.76,-.05,1.25,.02,.16,"#f7f5ee");for(let f=0;f<9;f++)T(l,-.54+f*.135,.78,-.09,.05,.015,.09,"#111");T(l,0,0,.45,.75,.48,.32,"#3a2a20")},drum(l){T(l,0,.05,0,.5,.5,.4,"#a3242b");for(let[f,b,V]of[[-.45,.15,.5],[.45,.15,.45],[-.2,-.05,.75],[.2,-.05,.75]])T(l,f,V-.02,b,.3,.2,.3,"#a3242b"),T(l,f,V+.18,b,.3,.02,.3,"#f3f1ec");for(let f of[-.65,.65])T(l,f,0,-.2,.03,1.1,.03,"#8a9094"),T(l,f,1.1,-.2,.42,.02,.42,"#d9b23c")},shoot(l){T(l,0,0,-1,2.1,2.3,.04,Gt(l,["#e9e6df","#8fa7b0","#c9b39a"])),T(l,0,0,-.3,2.1,.012,1.4,Gt(l,["#e9e6df","#8fa7b0","#c9b39a"]));for(let f of[-1,1])T(l,f,0,.5,.04,1.7,.04,"#22262a"),T(l,f,1.65,.45,.5,.5,.16,"#22262a"),lt(l,f,1.69,.365,.42,.42,.01,"#fffaf0");T(l,0,0,1,.05,1.3,.05,"#22262a"),T(l,0,1.3,1,.16,.12,.2,"#111")},rail(l){T(l,0,1.45,0,1.5,.04,.04,"#2b2f32");for(let f of[-.74,.74])T(l,f,0,0,.04,1.45,.04,"#2b2f32"),T(l,f,0,0,.05,.04,.5,"#2b2f32");for(let f=0;f<9;f++)T(l,-.62+f*.155,.55+f%3*.08,0,.07,.88-f%3*.08,.42,["#efe6d6","#33507a","#a8553f","#5f7a68","#d9b9b0","#2b2f32","#c79a55"][(f+(l[5]*7|0))%7])},dummy(l){let f=Gt(l,["#a8553f","#33507a","#5f7a68","#d9b9b0"]);T(l,0,0,0,.45,.04,.45,"#d3d1cb"),T(l,0,.04,0,.06,.75,.06,"#8a9094"),T(l,0,.6,0,.4,.5,.26,f),T(l,0,1.05,0,.44,.42,.24,f),T(l,0,1.5,0,.16,.24,.18,"#efe6d6")},drape(l){T(l,0,2.35,0,2.2,.05,.05,"#5a3a22");for(let f=0;f<9;f++)T(l,-.96+f*.24,.1,f%2*.06,.22,2.26,.08,[["#a8553f","#c06a52"],["#5f7a68","#76917f"],["#d9c7a8","#c9b48f"],["#33507a","#48699a"]][l[5]*4|0][f%2])},gifts(l){T(l,0,0,-.12,2,2,.05,"#b98a5b");for(let f=0;f<4;f++){T(l,0,.2+f*.46,.02,2,.04,.32,"#d9b98c");for(let b=0;b<6;b++)T(l,-.8+b*.32,.24+f*.46,.02,.16+(b+f)%3*.05,.12+(b*3+f)%4*.06,.18,["#f0b7a0","#a7c7cf","#efe6d6","#c9d6a0","#d9b9d6","#e0a63a"][(b+f*2)%6])}},gifttable(l){T(l,0,.75,0,1.6,.05,.9,"#d9b98c");for(let f of[-.7,.7])T(l,f,0,0,.06,.75,.8,"#8a5a35");for(let f=0;f<8;f++)T(l,-.6+f%4*.4,.8,f>3?.22:-.22,.26,.05+f%3*.07,.2,["#f0b7a0","#a7c7cf","#efe6d6","#c9d6a0"][f%4])},table(l){T(l,0,.72,0,1.7,.05,.9,"#8a5a35");for(let f of[-.75,.75])T(l,f,0,0,.07,.72,.8,"#4a3627");for(let f=0;f<6;f++)for(let b=0;b<2;b++)T(l,-.6+f%3*.6,.77+b*.07,f>2?.22:-.22,.3-b*.04,.065,.22,X(l,f+b*5))},sofa2(l){let f=Gt(l,["#8a9a8a","#a8755f","#6f7f92"]);for(let b of[-1,1])T(l,0,.1,b*.72,1.8,.34,.5,f),T(l,0,.44,b*.92,1.8,.4,.12,f);T(l,0,.32,0,.9,.05,.5,"#a9805a"),T(l,0,0,0,.7,.32,.3,"#5a4030")},pod(l){for(let f of[-1,1])for(let b of[-.62,.62])T(l,b,.7,f*.36,1.2,.04,.66,"#e9e4d8"),T(l,b,.86,f*.12,.52,.32,.03,"#1b2024"),lt(l,b,.89,f*.137,.47,.26,.004,"#bcd9ea"),T(l,b,.74,f*.4,.4,.02,.14,"#c5ccd0"),T(l,b,.42,f*.95,.46,.08,.44,"#30363c"),T(l,b,.5,f*1.16,.44,.5,.06,"#30363c"),T(l,b,0,f*.95,.06,.42,.06,"#777");T(l,0,.5,0,2.46,.7,.04,Gt(l,["#6f8f7f","#8f9aa5","#c79a75"]));for(let f of[-1.2,1.2])T(l,f,0,0,.05,.7,1.3,"#8a9094")},meet(l){T(l,0,.72,0,1.9,.05,.95,"#8a6a4a"),T(l,0,0,0,1.1,.72,.3,"#5a4030");for(let f of[-.6,.1,.7])for(let b of[-.72,.72])W(l,f-.05,b,"#33383b",b>0?3:4);T(l,.2,.77,0,.3,.02,.2,"#fff")},rates(l){T(l,0,0,0,1.6,1.05,.5,"#25407a"),T(l,0,1.05,0,1.66,.05,.56,"#efece4"),T(l,0,1.85,0,1.5,.7,.06,"#111");for(let f of[-.036,.036])for(let b=0;b<5;b++)lt(l,-.4,1.93+b*.12,f,.35,.05,.006,"#ffd36a"),lt(l,.2,1.93+b*.12,f,.3,.05,.006,"#ff7a5a");for(let f of[-.7,.7])T(l,f,1.1,0,.04,.75,.04,"#8a9094")},pillar(l){T(l,0,0,0,.55,l[7],.55,"#cfcdc7"),T(l,0,.2,0,.58,.9,.58,"#d9b23c"),T(l,0,.5,0,.585,.12,.585,"#22262a"),T(l,0,1.7,0,.57,.5,.57,"#25407a")},bay(l){T(l,0,0,0,2.6,.006,.1,"#d9b23c"),l[5]<.4&&T(l,0,0,-1,.1,.006,2,"#d9b23c")}};for(let l of G)if($[l[0]])$[l[0]](l);else if(l[0]==="till")T(l,0,0,0,2.2,1.02,.56,Gt(l,["#8a5a35","#3a4247","#d9d2c4"])),T(l,0,1.02,0,2.3,.05,.62,"#efece4"),T(l,.55,1.07,0,.36,.28,.06,"#1b2024"),T(l,-.5,1.07,0,.5,.2,.34,"#cfd8da");else if(l[0]==="rack"){T(l,0,0,0,2.2,2.05,.06,"#6b4a33");for(let f=0;f<4;f++){T(l,0,.12+f*.5,.12,2.2,.04,.3,"#8a5a35");for(let b=0;b<6;b++)T(l,-.92+b*.37,.16+f*.5,.12,.3,.2+(l[5]*97+b*3+f*5|0)%4*.05,.22,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#efe6d6","#7a5a8a","#2f3a3f"][(l[5]*61+b*2+f*3|0)%7])}}else if(l[0]==="sofa"){let f=Gt(l,["#6b4a3a","#3f5a4c","#8a3f35","#4a5568"]);T(l,0,0,0,1.9,.44,.44,f),T(l,0,.44,-.18,1.9,.5,.1,f)}else if(l[0]==="low")T(l,0,0,0,1.9,.8,.42,"#ded8cb"),T(l,0,.8,0,1.94,.04,.46,"#a9805a"),T(l,-.5,.84,0,.3,.34,.2,"#5a7f52");else if(l[0]==="shade"){T(l,0,0,0,.06,2.5,.06,"#3a3f42");for(let f=0;f<5;f++)T(l,0,2.25+f*.09,0,2.5-f*.5,.1,2.5-f*.5,Gt(l,["#efe6d6","#d9713c","#4f7f66"]))}else if(l[0]==="food"){let f=Gt(l,zt);T(l,0,.7,0,.85,.06,.85,f),T(l,0,0,0,.1,.7,.1,"#333");for(let b of[-1,1])T(l,b*.75,0,0,.42,.45,.42,Gt(l,["#2f3a3f","#b5533c","#5c7a5a"])),T(l,b*.95,.45,0,.05,.45,.42,"#3a3030")}else if(l[0]==="shop"){T(l,0,0,0,1.9,1.7,.5,"#e8e6e0");for(let f=0;f<3;f++)T(l,0,.25+f*.5,0,1.8,.32,.6,["#c9473f","#e0a63a","#3f7fb5","#5a9a5a","#d98aa8"][(l[5]*5+f|0)%5])}else l[0]==="care"?(T(l,0,.35,0,.6,.15,.6,"#22262a"),T(l,0,0,0,.12,.35,.12,"#999"),T(l,-.28,.5,0,.1,.7,.55,"#22262a"),T(l,1,.8,0,.06,1.2,.8,"#dfeaf0"),T(l,.9,.7,0,.35,.06,.9,"#c9a882")):l[0]==="gym"?(T(l,0,0,0,1.8,.06,1.2,"#28415c"),T(l,0,.3,.2,.9,.12,.3,"#9c2f2f")):(T(l,0,.68,0,1.3,.05,.65,Gt(l,["#d9c7a8","#efefec","#a9805a"])),T(l,-.55,0,0,.06,.68,.55,"#666"),T(l,.55,0,0,.06,.68,.55,"#666"),T(l,0,.38,.7,.45,.08,.45,"#30363c"),T(l,0,.46,.9,.45,.45,.06,"#30363c"),l[0]==="desk"&&T(l,0,.73,-.1,.5,.34,.04,"#1b2024"));if(n)for(let l of G){let f=(V,J,H,rt,Dt)=>{if(Je()>Dt)return;let Pt=Math.cos(l[4]),Rt=Math.sin(l[4]),Yt=l[1]+V*Pt-J*Rt,ae=l[3]+V*Rt+J*Pt;l[6]>=0&&(Tt(u,d(Yt),m(ae))||{}).i!==l[6]||Wt[u].push({x:Yt,y:p,z:ae,yaw:-l[4]+H,sit:rt,...dt(Je)})},b=Math.PI/2;if(/^(till|bar|cakes|belt|case|rates)$/.test(l[0]))f(-.35,.78,0,0,.9),f(-.35,-.95,Math.PI,0,.4);else if(l[0]==="food")f(-.75,0,-b,1,.42),f(.75,0,b,1,.42);else if(l[0]==="round")f(-.52,0,-b,1,.4),f(.52,0,b,1,.4);else if(l[0]==="booth")f(-.25,-.68,Math.PI,1,.45),f(.25,.68,0,1,.45);else if(l[0]==="long")for(let V of[-.8,0,.8])f(V,.68,0,1,.3),f(V,-.68,Math.PI,1,.3);else if(l[0]==="play")f(-.8,0,-b,1,.6),f(.8,0,b,1,.6);else if(l[0]==="pc")f(0,.3,0,1,.5);else if(l[0]==="desk")f(0,.7,0,1,.5);else if(l[0]==="class")f(0,.7,0,1,.55);else if(l[0]==="pod")for(let V of[-.62,.62])f(V,.95,0,1,.5),f(V,-.95,Math.PI,1,.5);else/^(books2|aisle)$/.test(l[0])&&f(0,.85,0,0,.06)}for(let[l,f]of[[Me,xt.inst],[ht,R],[Mt,Oh],[St,pl]]){let b=new Map;for(let V of l){let J=Math.floor(V[0]/24)+","+Math.floor(V[2]/24);(b.get(J)||b.set(J,[]).get(J)).push(V)}for(let V of b.values()){let J=new zi(Ri,f,V.length),H=new on,rt=new Ii,Dt=Be(0,1,0),Pt=new ds;V.forEach((Rt,Yt)=>{H.compose(Be(Rt[0],Rt[1],Rt[2]),rt.setFromAxisAngle(Dt,-Rt[3]),Be(Rt[4],Rt[5],Rt[6])),J.setMatrixAt(Yt,H),J.setColorAt(Yt,f===R?A(Rt[7]):A(Rt[7]).lerp(Xe,f===xt.inst?.07:.3)),Pt.expandByPoint(Be(Rt[0],Rt[1],Rt[2]))}),J.receiveShadow=f!==R,J.boundingSphere=Pt.getBoundingSphere(new ks),J.boundingSphere.radius+=3,_.add(J),Ve.push([J,u,150,J.boundingSphere.center])}}}if($t){let u=$t.l,_=we[u],p=g[u]+.06,w=$t.a,P=$t.w,L=$t.d,j=v?40:60,Y=document.createElement("canvas"),U=Y.getContext("2d"),G=new We,nt=new We,at=new We,yt=new We,wt=new We,Vt=A("#1b1e20"),ut=cr(77);Y.width=P*2*j,Y.height=L*2*j,U.scale(j,j),U.translate(P,L),U.fillStyle="#cd7650",U.fillRect(-P,-L,P*2,L*2),U.fillStyle="#a5a29b",U.fillRect(1.8,3.3,P,L);for(let X=0;X<5e3;X++)U.fillStyle=ut()<.5?"#0000000c":"#ffffff0c",U.fillRect((ut()*2-1)*P,(ut()*2-1)*L,.05+ut()*.3,.05+ut()*.3);let Ut=(X,B,K,W,$,l)=>{U.save(),U.translate(B,K),U.rotate(W),U.fillStyle=l,U.font=`italic 800 ${$}px system-ui,sans-serif`,U.textAlign="center",U.textBaseline="middle",U.fillText(X,0,0),U.restore()},mt=(X,B,K,W,$,l,f,b=G,V=0)=>{let J=Ee(X,B);b.box(J[0],J[1],K,W,w+V,$,l,A(f))},Ht=(X,B,K,W)=>{Pe[u].push([...Ee(X,B),...Ee(K,W)])},Me=(X,B,K,W,$,l,f,b=W)=>{let V=Ee(B,K),J=14,H=(Dt,Pt)=>[V[0]+Math.cos(Dt*6.2832/J)*Pt,V[1]+Math.sin(Dt*6.2832/J)*Pt],rt=A(f);for(let Dt=0;Dt<J;Dt++){let Pt=H(Dt,W),Rt=H(Dt+1,W),Yt=H(Dt,b),ae=H(Dt+1,b),Se=(Dt+.5)*6.2832/J;X.quad([Pt[0],$,Pt[1]],[Rt[0],$,Rt[1]],[ae[0],l,ae[1]],[Yt[0],l,Yt[1]],[Math.cos(Se),0,Math.sin(Se)],rt)}X.flat(Array.from({length:J*2},(Dt,Pt)=>H(Pt>>1,b)[Pt&1]),[],l,!0,rt)},T=(X,B,K)=>{mt(X,B,.09,.09,p,p+K,"#1b1e20")},Gt=(X,B,K,W,$,l,f=!0)=>{let b=Ee(X,B),V=Ee(K,W),J=Math.hypot(K-X,W-B),H=Math.max(1,Math.round(J/3.3));if(nt.quad([b[0],$,b[1]],[V[0],$,V[1]],[V[0],l,V[1]],[b[0],l,b[1]],[Math.sin(w),0,Math.cos(w)],Xe),l>p+2){for(let rt=0;rt<=H;rt++)T(X+(K-X)*rt/H,B+(W-B)*rt/H,l-p);G.beam([b[0],l,b[1]],[V[0],l,V[1]],.06,Vt)}f&&Ht(X,B,K,W)};for(let[X,B,K,W]of $t.at){let V=(H,rt,Dt,Pt,Rt)=>{U.fillStyle=Rt,K?U.fillRect(X+rt,B+H,Pt-rt,Dt-H):U.fillRect(X+H,B+rt,Dt-H,Pt-rt)};K&&(U.fillStyle="#cd7650",U.fillRect(X-6.1/2-1.5,B-13.41/2-1.9,6.1+3,13.41+3.3)),V(-13.41/2,-6.1/2,13.41/2,6.1/2,"#2d4c7c"),V(-2.13,-6.1/2,2.13,6.1/2,"#4a93cf");for(let H of[-1,1])V(H<0?-13.41/2:13.41/2-.05,-6.1/2,H<0?-13.41/2+.05:13.41/2,6.1/2,"#fff"),V(-13.41/2,H<0?-6.1/2:6.1/2-.05,13.41/2,H<0?-6.1/2+.05:6.1/2,"#fff"),V(H*2.13-.05/2,-6.1/2,H*2.13+.05/2,6.1/2,"#fff"),V(H<0?-13.41/2:2.13,-.05/2,H<0?-2.13:13.41/2,.05/2,"#fff"),Ut("HYPRGROUND",K?X:X+H*(13.41/2+.8),K?B+H*(13.41/2+.7):B,K?H<0?Math.PI:0:-H*Math.PI/2,.8,"#f0d9c8");let J=K?[[X-3.35,B],[X+3.35,B]]:[[X,B-3.35],[X,B+3.35]];Gt(...J[0],...J[1],p+.06,p+.88);for(let H of J)mt(...H,.1,.1,p,p+.96,"#1b1e20"),mt(...H,K?.5:.1,K?.1:.5,p,p+.05,"#1b1e20");mt(X,B,K?6.7:.05,K?.05:6.7,p+.85,p+.91,"#f4f4f0"),mt(X,B,K?.06:.055,K?.055:.06,p,p+.86,"#f4f4f0")}let zt=new ki(Y);zt.colorSpace=ti,zt.anisotropy=y.capabilities.getMaxAnisotropy();let ht=new We,Mt=[Ee(-P,L),Ee(P,L),Ee(P,-L),Ee(-P,-L)].map(X=>[X[0],p-.01,X[1]]);ht.quad(...Mt,[0,1,0],Xe,[[0,0],[1,0],[1,1],[0,1]]),_.add(ht.mesh(bt(zt),!1));let St=(X,B,K,W,$,l,f)=>{mt((X+K)/2,(B+W)/2,Math.max(.16,Math.abs(K-X)),Math.max(.16,Math.abs(W-B)),p-.05,p+$,l,f),Ht(X,B,K,W)};St(-P,-L,-3,-L,2.3,"#b98d78",at),St(-3,-L,P,-L,2.3,"#94473d",G),St(P,3.5,P,L,2.3,"#94473d",G),St(-P,3,-P,L,1.1,"#b98d78",at),Gt(-P,-L,-P,L,p+.02,p+3.2),Gt(P,-L,P,3.5,p+.02,p+3.2),Gt(-P,L,3.7,L,p+.02,p+3.2),Gt(6.7,L,P,L,p+.02,p+3.2),Gt(-P,-L,P,-L,p+2.3,p+3.6),Gt(1.7,-L,1.7,3,p+.02,p+3.2);for(let X of[-5.6,2.6])Gt(-P,X,-.6,X,p+.02,p+3.2);mt(13.3,7,5,4.8,p-.02,p+2.6,"#94473d"),mt(13.3,9.43,1,.06,p,p+2.1,"#2b2f32");for(let[X,B]of[[[10.8,4.6],[15.8,4.6]],[[15.8,4.6],[15.8,9.4]],[[15.8,9.4],[10.8,9.4]],[[10.8,9.4],[10.8,4.6]]])Ht(...X,...B);mt(6.5,4.2,6.6,.22,p-.02,p+2.4,"#c9a591",at),Ht(3.2,4.2,9.8,4.2),mt(6.8,10.4,2.6,.65,p,p+1.05,"#8a5a35"),mt(6.8,10.4,2.7,.75,p+1.05,p+1.1,"#efece4"),mt(7.5,10.4,.36,.06,p+1.1,p+1.4,"#1b2024");for(let X=0;X<4;X++)mt(5.85+X*.22,10.45,.17,.03,p+1.14,p+1.36,["#e0a63a","#3f7fb5","#c9473f","#5a9a5a"][X]),mt(5.85+X*.22,10.45,.04,.03,p+1.1,p+1.15,"#1b1e20");for(let X of[-.9,0,.9]){let B=Ee(6.8+X,10.4);Lt[u].push([B[0],B[1],.42])}let lt=(X,B,K)=>{Me(G,X,B,.42,p+.12,p+.4,"#c79a62"),Me(G,X,B,.36,p+.4,p+.46,"#efe6d6");for(let $=-3;$<=3;$++){let l=K+$*.42;mt(X+Math.cos(l)*.4,B+Math.sin(l)*.4,.06,.16,p+.4,p+.86-Math.abs($)*.05,"#b98a52",G,l)}let W=Ee(X,B);Lt[u].push([W[0],W[1],.42])};lt(4.3,6.2,Math.PI),lt(4.4,7.7,Math.PI*.85),lt(8.5,6.7,0),mt(6.5,5.1,2.2,.8,p+.1,p+.44,"#8f9a94"),mt(6.5,4.7,2.2,.2,p+.44,p+.9,"#8f9a94");for(let X of[-.7,.7]){let B=Ee(6.5+X,5);Lt[u].push([B[0],B[1],.5])}Me(G,6.5,6.9,.5,p+.36,p+.42,"#8a5a35"),Me(G,6.5,6.9,.1,p,p+.36,"#3a3f42");{let X=Ee(6.5,6.9);Lt[u].push([X[0],X[1],.5])}for(let[X,B,K]of[[3.5,5,.55],[9.5,5,.6],[10.3,8.7,.45],[2.5,12.9,.55],[15.2,12.9,.6],[.4,-12.9,.5],[15.2,-12.8,.6]]){Me(G,X,B,.22,p,p+.5,"#e0dbd0",.3);let W=Ee(X,B);ea[u].push([W[0],p+.5+K*.55,W[1],K]),Lt[u].push([W[0],W[1],.36])}for(let[X,B,K]of[[1.3,-9.7,1],[1.3,-1.5,1],[1.3,6.7,1],[13.6,-9,1],[-7.3,11.9,0]]){mt(X,B,K?.42:2,K?2:.42,p+.4,p+.46,"#a9754a");for(let W of[-.8,.8])mt(X+(K?0:W),B+(K?W:0),K?.36:.06,K?.06:.36,p,p+.4,"#2b2f32");for(let W of[-.7,0,.7]){let $=Ee(X+(K?0:W),B+(K?W:0));Lt[u].push([$[0],$[1],.24])}}for(let[X,B]of[[1.3,1.4],[14.6,-6]]){mt(X,B,.4,.6,p,p+.42,"#2f78b8"),mt(X,B,.42,.62,p+.42,p+.5,"#f4f4f0");let K=Ee(X,B);Lt[u].push([K[0],K[1],.3])}for(let[X,B,K]of[[-P,-5.6,1],[-P,2.6,1],[1.7,-5.6,0],[1.7,2.6,0],[P,-L,-1],[P,1.5,-1],[-P,-L,1],[-P,L,1]]){mt(X,B,.13,.13,p,p+6.2,"#1b1e20");for(let W of K?[K]:[-1,1])mt(X+W*.45,B,.8,.5,p+6.15,p+6.25,"#2b2f32"),mt(X+W*.5,B,.6,.4,p+6.12,p+6.15,"#fff6dc",yt)}{let X=document.createElement("canvas");X.width=1024,X.height=128;let B=X.getContext("2d");B.fillStyle="#1b1e20",B.fillRect(0,0,1024,128),B.fillStyle="#f3efe6",B.font="italic 800 78px system-ui,sans-serif",B.textAlign="center",B.textBaseline="middle",B.fillText("HYPRGROUND PICKLEBALL",512,68,980);let K=new ki(X);K.colorSpace=ti,K.anisotropy=4;let W=($,l,f,b,V)=>{let J=Ee($-V*f/2,l),H=Ee($+V*f/2,l),rt=f/8;wt.quad([J[0],b,J[1]],[H[0],b,H[1]],[H[0],b+rt,H[1]],[J[0],b+rt,J[1]],[-Math.sin(w)*V,0,Math.cos(w)*V],Xe,[[0,0],[1,0],[1,1],[0,1]])};mt(5.2,L,4,.1,p+2.7,p+3.25,"#1b1e20");for(let $ of[3.2,7.2])T($,L,3.25);W(5.2,L+.06,4,p+2.725,1),W(5.2,L-.06,4,p+2.725,-1),W(6.5,4.33,4.4,p+1.45,1),W(6.5,4.07,4.4,p+1.45,-1),_.add(wt.mesh(new di({map:K,vertexColors:!0,toneMapped:!1}),!1,!1))}_.add(G.mesh(xt.plain),at.mesh(xt.brick),yt.mesh(xt.glow,!1,!1));let me=nt.mesh(xt.net,!1,!1);me.renderOrder=2,_.add(me)}if(n)for(let u=0;u<x;u++){let _=pe.find(ut=>ut.t===u)||pe.find(ut=>ut.f===u);if(!_)continue;let p=_.t===u?_.hi:_.lo,w=null;for(let ut=1.8;ut<9&&!w;ut+=.4)for(let Ut=0;Ut<16&&!w;Ut++){let mt=p[0]+Math.cos(Ut*.3927)*ut,Ht=p[1]+Math.sin(Ut*.3927)*ut;Ae(u,mt,Ht,.9)&&(w=[mt,Ht])}if(!w)continue;At[u].push([w[0],w[1],1.1]);for(let ut of[-.45,0,.45])Lt[u].push([w[0]+ut,w[1],.2]);let P=document.createElement("canvas");P.width=384,P.height=640;let L=P.getContext("2d");L.fillStyle="#f6f5f0",L.fillRect(0,0,384,640),L.fillStyle="#17201f",L.fillRect(0,0,384,74),L.fillStyle="#ffd24a",L.font="800 40px system-ui,sans-serif",L.textBaseline="middle",L.fillText("Level "+t.levels[u].name,18,39);let j=[80,160,990,1500],Y=Math.min(364/(j[2]-j[0]),545/(j[3]-j[1])),U=ut=>12+(ut-j[0])*Y,G=ut=>84+(ut-j[1])*Y,nt=(ut,Ut)=>{L.beginPath();for(let mt=0;mt<ut.length;mt+=2)mt?L.lineTo(U(ut[mt]),G(ut[mt+1])):L.moveTo(U(ut[mt]),G(ut[mt+1]));L.closePath(),L.fillStyle=Ut,L.fill()};for(let ut of Ge[u])nt(ut[0],"#e2e0d8");for(let ut of Ge[u])for(let Ut of ut[1])nt(Ut,"#f6f5f0");for(let ut of ge[u])nt(ut.p,ut.r[0]?i.col[ut.r[5]]||"#ccc":"#cfd3d0"),L.strokeStyle="#0004",L.lineWidth=.8,L.stroke();L.fillStyle="#17201f";for(let ut of xe)ut.l===u&&L.fillRect(U(d(ut.x))-5,G(m(ut.z))-5,10,10);L.fillStyle="#d1342f",L.beginPath(),L.arc(U(d(w[0])),G(m(w[1])),9,0,7),L.fill(),L.strokeStyle="#fff",L.lineWidth=3,L.stroke(),L.fillStyle="#d1342f",L.font="800 22px system-ui,sans-serif",L.fillText("You are here",18,618);let at=new ki(P);at.colorSpace=ti,at.anisotropy=4;let yt=g[u],wt=new We,Vt=new We;wt.box(w[0],w[1],1.16,.12,0,yt,yt+2.1,Ci);for(let ut of[-1,1])Vt.quad([w[0]-ut*.52,yt+.3,w[1]+ut*.066],[w[0]+ut*.52,yt+.3,w[1]+ut*.066],[w[0]+ut*.52,yt+2.03,w[1]+ut*.066],[w[0]-ut*.52,yt+2.03,w[1]+ut*.066],[0,0,ut],Xe,[[0,0],[1,0],[1,1],[0,1]]);we[u].add(wt.mesh(xt.plain),Vt.mesh(new di({map:at,vertexColors:!0,toneMapped:!1}),!1,!1))}let ke=u=>{let _=cr(u*991+5),p=[],w=[],P=[],L=54;for(let Y=0;Y<L;Y++){let U=_()*2-.75,G=_()*Math.PI*2,nt=Math.sqrt(Math.max(.05,1-Math.min(1,U*U))),at=.55+_()*.42,yt=Be(Math.cos(G)*nt*at,oi(U,-.6,1)*.62*at,Math.sin(G)*nt*at),wt=Be(_()-.5,_()-.5,_()-.5).normalize(),Vt=Be(_()-.5,_()-.5,_()-.5).cross(wt).normalize(),ut=.3+_()*.16,Ut=yt.clone().add(Be(0,.35,0)).normalize();for(let[mt,Ht]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let Me=yt.clone().addScaledVector(wt,mt*ut).addScaledVector(Vt,Ht*ut);p.push(Me.x,Me.y,Me.z),w.push(Ut.x,Ut.y,Ut.z),P.push((mt+1)/2,(Ht+1)/2)}}let j=new wi;return j.setAttribute("position",new Sn(p,3)),j.setAttribute("normal",new Sn(w,3)),j.setAttribute("uv",new Sn(P,2)),j},Qe=[ke(1),ke(2),ke(3)],Tn=new Mr(.55,1,1,6);Tn.translate(0,.5,0);let Fe=new Li({map:z.leaf,alphaTest:.4,side:Ti}),Mn=new Li,ni=["#a9aeb2","#93a09a","#b79f8c","#a3a8b4","#6e5a48"].map(A);Fe.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let Jn=["#6b9440","#527f36","#7fa548","#466f31","#8aa850","#5d8a45"].map(A),Yn=[0,1].map(u=>{let _=cr(u*77+9),p=[],w=[],P=[];for(let j=0;j<24;j++){let Y=_()*6.283,U=_()*1.3-.3,G=Math.sqrt(Math.max(.1,1-U*U))*(.35+_()*.5),nt=Be(Math.cos(Y)*G,U*.7,Math.sin(Y)*G),at=Be(Math.cos(Y+1.57),_()-.5,Math.sin(Y+1.57)).normalize(),yt=Be(Math.cos(Y)*.5,.9,Math.sin(Y)*.5).normalize(),wt=u?.5:.36,Vt=nt.clone().add(Be(0,.6,0)).normalize();for(let[ut,Ut]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let mt=nt.clone().addScaledVector(at,ut*wt).addScaledVector(yt,Ut*wt);p.push(mt.x,Math.max(-.5,mt.y),mt.z),w.push(Vt.x,Vt.y,Vt.z),P.push((ut+1)/2,(Ut+1)/2)}}let L=new wi;return L.setAttribute("position",new Sn(p,3)),L.setAttribute("normal",new Sn(w,3)),L.setAttribute("uv",new Sn(P,2)),L}),Pi=[z.leaf,z.big].map(u=>{let _=new Li({map:u,alphaTest:.4,side:Ti});return _.onBeforeCompile=Fe.onBeforeCompile,_}),Le=["#7fa84e","#5f8a3c","#94b85c","#4f7a38"].map(A);function Ni(u,_){let p=new on,w=new Ii,P=Be(0,1,0);[0,1].forEach(L=>{let j=u.filter((U,G)=>G%5<2?L:!L);if(!j.length)return;let Y=new zi(Yn[L],Pi[L],j.length);j.forEach((U,G)=>{p.compose(Be(U[0],U[1],U[2]),w.setFromAxisAngle(P,G*1.7),Be(U[3],U[3],U[3])),Y.setMatrixAt(G,p),Y.setColorAt(G,Le[G%4])}),Y.receiveShadow=!0,_.add(Y)})}function On(u,_,p=!0){if(!u.length)return;let w=new on,P=new Ii,L=Be(0,1,0),j=new zi(Tn,Mn,u.length);u.forEach((Y,U)=>{let G=Y.h||Y[3]*1.9,nt=Y.h?.13+Y[3]*.02:Y[3]*.055+.03;w.compose(Be(Y[0],Y[1],Y[2]),P.setFromAxisAngle(L,U),Be(nt,G,nt)),j.setMatrixAt(U,w),j.setColorAt(U,Y.h?ni[U%4]:ni[4])}),j.castShadow=p,_.add(j),Qe.forEach((Y,U)=>{let G=u.filter((at,yt)=>yt%3===U);if(!G.length)return;let nt=new zi(Y,Fe,G.length);G.forEach((at,yt)=>{w.compose(Be(at[0],at[1]+(at.h||at[3]*2),at[2]),P.setFromAxisAngle(L,yt*2.4),Be(at[3],at[3]*(.95+Je()*.3),at[3])),nt.setMatrixAt(yt,w),nt.setColorAt(yt,Jn[Je()*6|0])}),nt.castShadow=p,nt.receiveShadow=!0,_.add(nt)})}for(let u=0;u<x;u++){let _=dn.filter(p=>p[4]===u);if(On(_,we[u]),n&&_.length)for(let p of _)for(let w=0;w<7;w++){let P=Je()*7,L=.8+Je()*3.2,j=p[0]+Math.cos(P)*L,Y=p[2]+Math.sin(P)*L,U=.45+Je()*.55;Ae(u,j,Y,U*.7)&&!_t(u,j,Y)&&!(u===2&&Ie(j,Y,U))&&(t.levels[u].flats||[]).some(G=>G[0]===1&&!/Pickle/.test(G[2])&&Ki(G[1],d(j),m(Y)))&&(ea[u].push([j,g[u]+U*.5,Y,U]),U>.7&&Lt[u].push([j,Y,U*.5]))}Ni(ea[u],we[u])}let Ps=pe.reduce((u,_)=>u+Math.ceil(_.run/.4)+1,0),ai=Ps?new zi(Ri,new Li({map:(()=>{let u=document.createElement("canvas");u.width=u.height=64;let _=u.getContext("2d");_.fillStyle="#6a7276",_.fillRect(0,0,64,64),_.fillStyle="#3f4649";for(let w=2;w<64;w+=4)_.fillRect(0,w,64,2);_.fillStyle="#ffd24a",_.fillRect(0,0,5,64),_.fillRect(0,0,64,3),_.fillRect(0,61,64,3);let p=new ki(u);return p.colorSpace=ti,p})()}),Ps):null;ai&&(ai.frustumCulled=!1,O.add(ai)),pe.forEach(u=>{let _=new ei,p=new We,w=new We,P=[-u.dz,0,u.dx],L=(zt,ht,Mt)=>[u.x+u.dx*zt+P[0]*ht,Mt,u.z+u.dz*zt+P[2]*ht],j=g[u.f],Y=g[u.t],U=u.run/2,G=u.w/2,nt=A("#aab2b5"),at=A("#1c1e20");p.quad(L(-U,-G-.15,j-.27),L(-U,G+.15,j-.27),L(U,G+.15,Y-.75),L(U,-G-.15,Y-.75),[-u.dx*.4,-.9,-u.dz*.4],A("#8b8f8e"));for(let zt of[-1,1]){let ht=zt*(G+.15),Mt=zt*G,St=[P[0]*zt,0,P[2]*zt];p.quad(L(-U,ht,j-.27),L(U,ht,Y-.75),L(U,ht,Y+.25),L(-U,ht,j+.25),St,nt),p.quad(L(-U,ht,j+.25),L(U,ht,Y+.25),L(U,Mt,Y+.25),L(-U,Mt,j+.25),[0,1,0],nt),p.quad(L(-U,Mt,j),L(U,Mt,Y),L(U,Mt,Y+.25),L(-U,Mt,j+.25),[-St[0],0,-St[2]],nt);let lt=zt*(G+.07);w.quad(L(-U,lt,j+.25),L(U,lt,Y+.25),L(U,lt,Y+.95),L(-U,lt,j+.95),St,Xe);for(let[me,X,B,K]of[[-U-1,-U,j,j],[-U,U,j,Y],[U,U+1,Y,Y]]){w.quad(L(me,lt,B+.1),L(X,lt,K+.1),L(X,lt,K+.95),L(me,lt,B+.95),St,Xe),p.quad(L(me,lt-.05,B+1),L(X,lt-.05,K+1),L(X,lt+.05,K+1),L(me,lt+.05,B+1),[0,1,0],at);for(let W of[-1,1])p.quad(L(me,lt+W*.05,B+.92),L(X,lt+W*.05,K+.92),L(X,lt+W*.05,K+1),L(me,lt+W*.05,B+1),[P[0]*W,0,P[2]*W],at)}}for(let[zt,ht]of[[-U-.5,j],[U+.5,Y]])p.quad(L(zt-.5,-G,ht+.03),L(zt+.5,-G,ht+.03),L(zt+.5,G,ht+.03),L(zt-.5,G,ht+.03),[0,1,0],A("#c3cacc"));let yt=new We;for(let[zt,ht]of[[-U-.02,j],[U+.02,Y]]){yt.quad(L(zt-.05,-G,ht+.036),L(zt+.05,-G,ht+.036),L(zt+.05,G,ht+.036),L(zt-.05,G,ht+.036),[0,1,0],A("#ffd24a"));for(let Mt of[-.3,-.15,0,.15,.3])p.quad(L(zt-.9*Math.sign(-zt),Mt-.02,ht+.034),L(zt-.12*Math.sign(-zt),Mt-.02,ht+.034),L(zt-.12*Math.sign(-zt),Mt+.02,ht+.034),L(zt-.9*Math.sign(-zt),Mt+.02,ht+.034),[0,1,0],A("#8c9599"))}for(let zt of[-1,1]){let ht=zt*(G+.015);yt.quad(L(-U,ht,j+.2),L(U,ht,Y+.2),L(U,ht,Y+.235),L(-U,ht,j+.235),[P[0]*-zt,0,P[2]*-zt],A("#e9f6ff"))}for(let[zt,ht,Mt,St]of[[-U-1.1,u.f,["up","Up to Level "+t.levels[u.t].name,u.belt?"Travelator":"Escalator"],-1],[U+1.1,u.t,["down","Down to Level "+t.levels[u.f].name,u.belt?"Travelator":"Escalator"],1]]){let lt=L(zt,0,0),me=g[ht],X=ye(ht,d(lt[0]),m(lt[2])),B=Math.atan2(u.dx*St,u.dz*St),K=Math.min(X?X-.3:99,me+3),W=Math.min(me+2.3,K-.34);Ft(ht,Mt,lt[0],W,lt[2],1.7,B,!1);let $=-B;p.box(lt[0]-Math.sin(B)*.025,lt[2]-Math.cos(B)*.025,1.74,.045,$,W-.015,W+.334,A("#17201f"));for(let l of[-.8,.8]){let f=L(zt,l*.98,0);X?p.box(f[0],f[2],.03,.03,$,W+.33,X-.27,A("#3a3f42")):p.box(f[0],f[2],.06,.06,$,me,W+.3,A("#3a3f42"))}}_.add(p.mesh(xt.plain),yt.mesh(xt.glow,!1,!1));let wt=w.mesh(xt.glass,!1,!1);wt.renderOrder=3,_.add(wt),_.l=[u.f,u.t],u.g=_,O.add(_);let Vt=-U+u.run*oi(1-2.6/u.rise,0,.5)-.1,ut=G+.42,Ut=g[u.t],mt=new We,Ht=new We,Me=(zt,ht)=>{let Mt=L(zt,ht,0);return[Mt[0],Mt[2]]};for(let[zt,ht]of[[[Vt,-ut],[U-.1,-ut]],[[Vt,ut],[U-.1,ut]],[[Vt,-ut],[Vt,ut]]]){let Mt=Me(...zt),St=Me(...ht),lt=Math.hypot(St[0]-Mt[0],St[1]-Mt[1]),me=Math.atan2(St[1]-Mt[1],St[0]-Mt[0]);Ht.quad([Mt[0],Ut+.1,Mt[1]],[St[0],Ut+.1,St[1]],[St[0],Ut+1.05,St[1]],[Mt[0],Ut+1.05,Mt[1]],[Math.sin(me),0,-Math.cos(me)],Xe),mt.box((Mt[0]+St[0])/2,(Mt[1]+St[1])/2,lt,.06,me,Ut+1.05,Ut+1.11,Ci),mt.box((Mt[0]+St[0])/2,(Mt[1]+St[1])/2,lt,.1,me,Ut,Ut+.1,as);for(let X of[Mt,St])mt.box(X[0],X[1],.06,.06,me,Ut,Ut+1.08,Ci);Pe[u.t].push([...Mt,...St])}let T=Ht.mesh(xt.net,!1,!1);T.renderOrder=2,we[u.t].add(T,mt.mesh(xt.plain));let Gt=Math.min(U,-U+u.run*Math.min(1,2.85/u.rise));for(let zt of[-G-.2,G+.2])Pe[u.f].push([...Me(-U-1,zt),...Me(Gt,zt)]),Pe[u.t].push([...Me(U-.1,zt),...Me(U+1,zt)]);Pe[u.f].push([...Me(Gt,-G-.2),...Me(Gt,G+.2)])}),ce();let Pr=new on,ms=new Ii,Zs=new on().makeScale(0,0,0);function Cn(u){if(!ai)return;let _=0;for(let p of pe){let w=Math.ceil(p.run/.4)+1;ms.setFromAxisAngle(Be(0,1,0),-p.an);for(let P=0;P<w;P++){let L=(P*.4+u*.5)%(w*.4),j=L/p.run;!p.g.visible||j>1?ai.setMatrixAt(_++,Zs):(Pr.compose(Be(p.x+p.dx*(L-p.run/2),g[p.f]+p.rise*j-(p.belt?.13:.16),p.z+p.dz*(L-p.run/2)),ms,Be(p.belt?.41:.38,.2,p.w-.04)),ai.setMatrixAt(_++,Pr))}}ai.instanceMatrix.needsUpdate=!0}Cn(0);let ii=null,Zi=[],Kn=new di({color:"#f3f0e4"}),ci=[];function os(u){let _=new We,p=new We,w=new We,P={},L=A("#f3f3ee"),j=B=>P[B]||(P[B]=new We),Y=u.roads.map((B,K)=>{let W=C(B[4]),$=[];for(let V=0;V<W.length;V+=2)$.push([W[V],W[V+1]]);let l=0,f=[0];for(let V=1;V<$.length;V++)f.push(l+=Math.hypot($[V][0]-$[V-1][0],$[V][1]-$[V-1][1]));let b=$.map((V,J)=>{let H=$[Math.max(0,J-1)],rt=$[Math.min($.length-1,J+1)],Dt=Math.hypot(rt[0]-H[0],rt[1]-H[1])||1;return[-(rt[1]-H[1])/Dt,(rt[0]-H[0])/Dt]});return{i:K,n:B[0],w:B[1],lanes:B[2],one:B[3],P:$,at:f,L:l,nr:b}}),U=(B,K,W)=>{let $=1;for(;$<B.at.length-1&&B.at[$]<K;)$++;let l=oi((K-B.at[$-1])/(B.at[$]-B.at[$-1]||1),0,1),f=B.P[$-1],b=B.P[$],V=[B.nr[$-1][0]+(B.nr[$][0]-B.nr[$-1][0])*l,B.nr[$-1][1]+(B.nr[$][1]-B.nr[$-1][1])*l];return[f[0]+(b[0]-f[0])*l+V[0]*W,f[1]+(b[1]-f[1])*l+V[1]*W,Math.atan2(b[1]-f[1],b[0]-f[0])]},G=(B,K,W,$=-1)=>Y.some(l=>l.i!==$&&l.P.some((f,b)=>{if(!b)return!1;let V=l.P[b-1],J=f[0]-V[0],H=f[1]-V[1],rt=oi(((B-V[0])*J+(K-V[1])*H)/(J*J+H*H||1),0,1);return Math.hypot(B-V[0]-J*rt,K-V[1]-H*rt)<l.w/2+W})),nt=(B,K,W,$,l,f,b=0,V=1e9)=>{for(let J=1;J<K.P.length;J++){let H=K.P[J-1],rt=K.P[J],Dt=K.nr[J-1],Pt=K.nr[J],Rt=(ae,Se,Re)=>[ae[0]+Se[0]*Re,l,ae[1]+Se[1]*Re],Yt=[Rt(H,Dt,W),Rt(rt,Pt,W),Rt(rt,Pt,$),Rt(H,Dt,$)];B.quad(...Yt,[0,1,0],f,Yt.map(ae=>[ae[0],ae[2]]))}},at=C(u.pave);_.flat(at,[],-.1,!0,A("#b9b5aa"));for(let[B,K]of u.land)j(K===1?"road":"grass").flat(C(B),[],K===0?-.085:-.1,!0,A(["#79a552","#c3a277","#b7b894"][K]));for(let B of Y){nt(_,B,-B.w/2-1.9,B.w/2+1.9,-.08,A("#c9c4b8")),nt(p,B,-B.w/2,B.w/2,-.055+B.i*.0015,A("#6c6f72"));let K=B.w/2,W=(B.w-.8)/B.lanes;for(let $=1;$<B.L-1;$+=2){let l=(f,b,V)=>{let J=U(B,$,f),H=U(B,Math.min(B.L,$+b),f),rt=(J[0]+H[0])/2,Dt=(J[1]+H[1])/2;if(G(rt,Dt,.6,B.i))return;let Pt=[-Math.sin(J[2])*V,Math.cos(J[2])*V];w.quad([J[0]-Pt[0],-.015,J[1]-Pt[1]],[H[0]-Pt[0],-.015,H[1]-Pt[1]],[H[0]+Pt[0],-.015,H[1]+Pt[1]],[J[0]+Pt[0],-.015,J[1]+Pt[1]],[0,1,0],L)};if(B.w>6&&(l(-K+.4,2.05,.06),l(K-.4,2.05,.06)),Math.round($)%7<2)for(let f=1;f<B.lanes;f++)l(-K+.4+W*f,2.6,.07)}}let yt=[c(u.lights[0]),h(u.lights[1])],wt=Y.filter(B=>B.w>10);for(let B of wt){let K=1e9,W=0;for(let J=0;J<B.L;J+=2){let H=U(B,J,0),rt=Math.hypot(H[0]-yt[0],H[1]-yt[1]);rt<K&&(K=rt,W=J)}B.stop=W-19;let $=U(B,B.stop+1.5,0),l=[Math.cos($[2]),Math.sin($[2])],f=[-l[1],l[0]],b=(J,H,rt,Dt)=>{let Pt=(Rt,Yt)=>[$[0]+l[0]*Rt+f[0]*Yt,-.012,$[1]+l[1]*Rt+f[1]*Yt];w.quad(Pt(J,rt),Pt(H,rt),Pt(H,Dt),Pt(J,Dt),[0,1,0],L)};b(-.3,.2,-B.w/2+.5,B.w/2-.5);for(let J=-B.w/2+.6;J<B.w/2-.5;J+=1.1)b(1.6,4.6,J,J+.55);let V=U(B,B.stop+2,-B.w/2-1.1);_.box(V[0],V[1],.16,.16,0,-.1,5.6,Ci),_.box(V[0]+f[0]*2.2,V[1]+f[1]*2.2,.12,4.6,$[2],5.5,5.62,Ci);for(let J of[1.8,4.2])_.box(V[0]+f[0]*J,V[1]+f[1]*J,.3,.38,$[2],4.7,5.5,A("#181b1d"));B.sig=[V[0]+f[0]*4.2-l[0]*.22,V[1]+f[1]*4.2-l[1]*.22]}let Vt=wt.map(B=>{let K=new Qn(new ws(.17,8,6),new di({color:"#28d35c",toneMapped:!1}));return K.position.set(B.sig[0],5.2,B.sig[1]),O.add(K),K}),ut=new We,Ut=new We,mt=u.near.map(B=>{let K=C(B[0]),W=K.length/2,$=B[1],l=[0,1,2,3].map(J=>[K[J*2],K[J*2+1]]),f=[l.reduce((J,H)=>J+H[0],0)/4,l.reduce((J,H)=>J+H[1],0)/4];for(let J=0;J<W;J++){let H=l[J],rt=l[(J+1)%W],Dt=Be((H[0]+rt[0])/2-f[0],0,(H[1]+rt[1])/2-f[1]).normalize();ut.quad([H[0],-.1,H[1]],[rt[0],-.1,rt[1]],[rt[0],$,rt[1]],[H[0],$,H[1]],[Dt.x,0,Dt.z],B[2]?A("#f0e6d2"):Xe),Zi.push([H[0],H[1],rt[0],rt[1]])}if(B[2]){let J=Math.hypot(l[1][0]-l[0][0],l[1][1]-l[0][1])>=Math.hypot(l[2][0]-l[1][0],l[2][1]-l[1][1]),H=J?l:[l[1],l[2],l[3],l[0]],rt=H.map(Rn=>[f[0]+(Rn[0]-f[0])*1.08,f[1]+(Rn[1]-f[1])*1.08]),Dt=(Rn,Gn,De)=>[Rn[0]+(Gn[0]-Rn[0])*De,Rn[1]+(Gn[1]-Rn[1])*De],Pt=Dt(H[0],H[3],.5),Rt=Dt(H[1],H[2],.5),Yt=Math.hypot(H[3][0]-H[0][0],H[3][1]-H[0][1]),ae=Math.hypot(Rt[0]-Pt[0],Rt[1]-Pt[1]),Se=Math.min(.45,Yt/2/ae),Re=Dt(Pt,Rt,Se),_e=Dt(Pt,Rt,1-Se),tn=$+Yt*.24,ln=A("#b9694a"),He=(Rn,Gn)=>[Rn[0],Gn,Rn[1]],hn=(Rn,Gn)=>{let De=Be((Rn[0]+Gn[0])/2-f[0],0,(Rn[1]+Gn[1])/2-f[1]).normalize();return[De.x*.45,.89,De.z*.45]};Ut.quad(He(rt[0],$),He(rt[1],$),He(_e,tn),He(Re,tn),hn(rt[0],rt[1]),ln),Ut.quad(He(rt[2],$),He(rt[3],$),He(Re,tn),He(_e,tn),hn(rt[2],rt[3]),ln),Ut.tri(He(rt[1],$),He(rt[2],$),He(_e,tn),hn(rt[1],rt[2]),[0,0],[Yt,0],[Yt/2,5],ln),Ut.tri(He(rt[3],$),He(rt[0],$),He(Re,tn),hn(rt[3],rt[0]),[0,0],[Yt,0],[Yt/2,5],ln)}else _.flat(K,[],$,!0,A("#c9cac6")),_.box(f[0],f[1],5,4,.1,$,$+2.5,hr[1]);let b=l.map(J=>J[0]),V=l.map(J=>J[1]);return[Math.min(...b)-3,Math.min(...V)-3,Math.max(...b)+3,Math.max(...V)+3]}),Ht=u.pave,Me=u.land.map(B=>B[0]),T=(B,K,W)=>!G(B,K,W)&&!Ki(Ht,d(B),m(K))&&!mt.some($=>B>$[0]-W&&B<$[2]+W&&K>$[1]-W&&K<$[3]+W),Gt=[],zt=[];for(let B of Y)if(B.w>=8&&B.L>60)for(let K=4,W=0;K<B.L;K+=10.5,W++)for(let $ of B.one&&B.w>10?[-1,1]:[-1,1]){let l=U(B,K+Je()*3,$*(B.w/2+3.8));if(T(l[0],l[1],1.6)&&!Me.some((f,b)=>u.land[b][1]===0&&Ki(f,d(l[0]),m(l[1])))&&Gt.push([l[0],-.1,l[1],1.9+Je()*1.3]),W%3===1&&$<0){let f=U(B,K,-(B.w/2+1));G(f[0],f[1],.4)||zt.push([f[0],f[1],f[2]])}}let ht=cr(99);for(let B of u.woods){let K=C(B),W=K.filter((H,rt)=>!(rt%2)),$=K.filter((H,rt)=>rt%2),l=Math.min(...W),f=Math.max(...W),b=Math.min(...$),V=Math.max(...$),J=(f-l)*(V-b)/(v?85:52);for(let H=0;H<J;H++){let rt=l+ht()*(f-l),Dt=b+ht()*(V-b);Ki(K,rt,Dt)&&T(rt,Dt,4)&&Gt.push([rt,-.1,Dt,2.6+ht()*2.4])}}let Mt=C(u.pave),St=[c(513+(-113*.685+1.1)/.192),h(763+(213*.685+38.7)/.192)];Gt.push([St[0],-.1,St[1],6.5]),_.flat(Array.from({length:48},(B,K)=>K%2?St[1]+Math.sin((K>>1)*Math.PI/12)*17.5:St[0]+Math.cos((K>>1)*Math.PI/12)*17.5),[],-.03,!0,A("#8fae66"));let lt=new ei;if(On(Gt,lt,!0),O.add(lt),zt.length){let B=new zi(Ri,new Li({color:"#7c8488"}),zt.length*2),K=new zi(Ri,Kn,zt.length),W=new on,$=new Ii,l=Be(0,1,0);zt.forEach((f,b)=>{let V=[-Math.sin(f[2]),Math.cos(f[2])];$.setFromAxisAngle(l,-f[2]),W.compose(Be(f[0],4.4,f[1]),$,Be(.14,9,.14)),B.setMatrixAt(b*2,W),W.compose(Be(f[0]+V[0]*1.2,8.9,f[1]+V[1]*1.2),$,Be(.1,.1,2.5)),B.setMatrixAt(b*2+1,W),W.compose(Be(f[0]+V[0]*2.2,8.82,f[1]+V[1]*2.2),$,Be(.3,.08,.9)),K.setMatrixAt(b,W)}),O.add(B,K)}for(let B=0;B<u.stops.length;B+=2){let K=c(u.stops[B]),W=h(u.stops[B+1]),$=B?Math.PI/2:0;_.box(K,W,5,1.9,$,2.5,2.65,A("#2f7d6b")),_.box(K,W,3.6,.5,$,.35,.45,A("#a9805a"));for(let l of[-2.2,2.2])_.box(K+Math.cos($)*l,W+Math.sin($)*l,.1,.1,$,-.1,2.5,Ci)}let me=new Set,X=[];for(let B of Y)if(B.n&&!(me.has(B.n)&&!/Bestari|Multimedia/.test(B.n))&&!X.some(K=>K[0]===B.n)){me.add(B.n),X.push([B.n]);let K=document.createElement("canvas");K.width=512,K.height=64;let W=K.getContext("2d");W.font="700 44px system-ui",W.textAlign="center",W.textBaseline="middle",W.lineWidth=9,W.lineJoin="round",W.strokeStyle="#ffffffe6",W.strokeText(B.n,256,33),W.fillStyle="#26323a",W.fillText(B.n,256,33);let $=new ki(K);$.colorSpace=ti,$.anisotropy=8;let l=new Qn(new qr(56,7),new di({map:$,transparent:!0,depthWrite:!1,toneMapped:!1})),f=U(B,B.L*(/Sepang/.test(B.n)?.5:.56),0);l.rotation.set(-Math.PI/2,0,-f[2],"YXZ"),l.rotation.set(-Math.PI/2,0,0),l.rotateZ(-f[2]),l.position.set(f[0],.25,f[1]),l.renderOrder=5,l.an=f[2],ci.push(l),O.add(l)}return O.add(...[_.mesh(xt.wall),p.mesh(xt.road,!1),w.mesh(xt.plain,!1),ut.mesh(M(z.tower)),Ut.mesh(xt.tile),...Object.entries(P).map(([B,K])=>K.mesh(xt[B],!1))].filter(Boolean)),{cars(B){let K=[];for(let f of Y)if(f.w>=7&&f.L>90&&f.i!==13)for(let b=0;b<f.lanes;b++){let V=(f.w-.8)/f.lanes,J=!f.one&&b>=f.lanes/2,H=-f.w/2+.4+V*(b+.5),rt=[];for(let Dt=Je()*40;Dt<f.L-8;Dt+=26+Je()*75)rt.push({q:f,off:H,back:J,s:Dt,v:9,top:(f.w>10?13:8)*(.8+Je()*.35)});rt.sort((Dt,Pt)=>Pt.s-Dt.s),rt.forEach((Dt,Pt)=>{Dt.row=rt}),K.push(...rt)}let W=B(K.map(()=>[0,-.05,0,0]),O);if(!W)return;let $=[...new Set(K.map(f=>f.row))];K.forEach((f,b)=>{f.i=b});let l=0;ii=f=>{l=(l+f)%34;let b=V=>/Multimedia/.test(V.n)?l<14:l>17&&l<31;Vt.forEach((V,J)=>V.material.color.set(b(wt[J])?"#28d35c":"#ff3b30"));for(let V of $){V.sort((J,H)=>H.s-J.s);for(let J=0;J<V.length;J++){let H=V[J],rt=H.q,Dt=J?V[J-1].s-7.5:1e9;rt.stop>0&&!b(rt)&&H.s<=rt.stop-2.4&&(Dt=Math.min(Dt,rt.stop-2.4));let Pt=Dt-H.s,Rt=Pt<1?0:Math.min(H.top,Pt*.9);H.v+=oi(Rt-H.v,-9*f,3.5*f),Pt<.4&&(H.v=0),H.s+=Math.max(0,H.v)*f,H.s>rt.L-1&&V[V.length-1].s>14?(H.s=0,H.v=H.top):H.s>rt.L-1&&(H.s=rt.L-1);let Yt=U(rt,H.back?rt.L-H.s:H.s,H.off);W(H.i,Yt[0],-.05,Yt[1],Yt[2]+(H.back?Math.PI:0))}}W.done()},ii(.02)}}}if(n){let u=new We,_=new We,p=new We,w=new We,P=A("#c27a56"),L=A("#7a4a38");for(let[ht,Mt]of n.roofs){let[St,lt,me,X]=ht.map(b=>[c(b[0]),h(b[1])]),B=(b,V)=>[(b[0]+V[0])/2,(b[1]+V[1])/2],K=B(St,me),W=B(lt,X),$=Mt+.35,l=Mt+3.3,f=(b,V)=>[b[0]+(b[0]-V[0])*.1,b[1]+(b[1]-V[1])*.1];for(let[b,V]of[[f(St,K),f(lt,W)],[f(me,K),f(X,W)]]){let J=Math.hypot(V[0]-b[0],V[1]-b[1]),H=Math.hypot(b[0]-K[0],b[1]-K[1]),rt=Math.hypot(H,3.4),Dt=Be(b[0]-K[0],0,b[1]-K[1]).normalize().multiplyScalar(.55);u.quad([b[0],$-.3,b[1]],[V[0],$-.3,V[1]],[W[0],l,W[1]],[K[0],l,K[1]],[Dt.x,.83,Dt.z],P,[[0,0],[J,0],[J,rt],[0,rt]]);let Pt=Math.max(1,Math.round(J/6.7));for(let Rt=0;Rt<=Pt;Rt++){let Yt=Rt/Pt,ae=[b[0]+(V[0]-b[0])*Yt,b[1]+(V[1]-b[1])*Yt],Se=[K[0]+(W[0]-K[0])*Yt,K[1]+(W[1]-K[1])*Yt],Re=(V[0]-b[0])/J*.16,_e=(V[1]-b[1])/J*.16;u.quad([ae[0]-Re,$-.22,ae[1]-_e],[ae[0]+Re,$-.22,ae[1]+_e],[Se[0]+Re,l+.1,Se[1]+_e],[Se[0]-Re,l+.1,Se[1]-_e],[Dt.x,.83,Dt.z],L)}}for(let[b,V,J]of[[St,me,K],[lt,X,W]]){let H=Be(b[1]-V[1],0,V[0]-b[0]).normalize();_.tri([b[0],$,b[1]],[V[0],$,V[1]],[J[0],l,J[1]],[H.x,0,H.z],[0,0],[8,0],[4,3],hr[0])}}for(let[ht,Mt]of n.caps){if(!ht)continue;let St=C(ht),lt=St.length/2,me=0,X=0;for(let B=0;B<lt;B++)me+=St[B*2]/lt,X+=St[B*2+1]/lt;for(let B=0;B<lt;B++){let K=[St[B*2],St[B*2+1]],W=(B+1)%lt,$=[St[W*2],St[W*2+1]],l=Be((K[0]+$[0])/2-me,0,(K[1]+$[1])/2-X).normalize().multiplyScalar(.5),f=Math.hypot($[0]-K[0],$[1]-K[1]),b=[K[0],Mt-.2,K[1]],V=[$[0],Mt-.2,$[1]];u.tri(b,V,[me,Mt+3.1,X],[l.x,.85,l.z],[0,0],[f,0],[f/2,6],P)}}{let ht=n.canopy.map(W=>[c(W[0]),h(W[1])]),Mt=[ht.reduce((W,$)=>W+$[0],0)/4,ht.reduce((W,$)=>W+$[1],0)/4],St=n.top+1.2,lt=ht.map(W=>[Mt[0]+(W[0]-Mt[0])*.52,Mt[1]+(W[1]-Mt[1])*.52]),me=A("#f4f3ee"),X=A("#2b2f32");for(let W=0;W<4;W++){let $=(W+1)%4,l=Be((ht[W][0]+ht[$][0])/2-Mt[0],0,(ht[W][1]+ht[$][1])/2-Mt[1]).normalize().multiplyScalar(.4);_.quad([ht[W][0],St,ht[W][1]],[ht[$][0],St,ht[$][1]],[lt[$][0],St+4,lt[$][1]],[lt[W][0],St+4,lt[W][1]],[l.x,.9,l.z],me),_.quad([lt[W][0],St+3.2,lt[W][1]],[lt[$][0],St+3.2,lt[$][1]],[lt[$][0],St+4.3,lt[$][1]],[lt[W][0],St+4.3,lt[W][1]],[l.x*2.5,0,l.z*2.5],A("#59605f"));for(let f=0;f<4;f++){let b=f/4,V=ht[W][0]+(ht[$][0]-ht[W][0])*b,J=ht[W][1]+(ht[$][1]-ht[W][1])*b,H=V+(Mt[0]-V)*.04,rt=J+(Mt[1]-J)*.04,Dt=!1;for(let Pt=0;Pt<14&&!Dt;Pt++)Dt=[4,5,6].every(Rt=>!nn(H,rt,.55).some(Yt=>Tt(Rt,d(Yt[0]),m(Yt[1])))&&!se(Rt,H,rt,.5)),Dt||(H+=(Mt[0]-H)*.06,rt+=(Mt[1]-rt)*.06);if(Dt){_.box(H,rt,.8,.8,0,g[4],St+.3,A("#e9e7e1"));for(let ae of[4,5,6])At[ae].push([H,rt,.8]),Lt[ae].push([H,rt,.52]);let Pt=f/4,Rt=[lt[W][0]+(lt[$][0]-lt[W][0])*Pt,St+3.5,lt[W][1]+(lt[$][1]-lt[W][1])*Pt],Yt=[H,St-.1,rt];p.beam(Yt,Rt,.22,X),p.beam([H,St-1.3,rt],[Rt[0],Rt[1]-1.4,Rt[2]],.16,X);for(let ae=.125;ae<1;ae+=.125){let Se=[H+(Rt[0]-H)*(ae-.06),St-1.3+3.5*(ae-.06),rt+(Rt[2]-rt)*(ae-.06)],Re=[H+(Rt[0]-H)*ae,St-.1+3.6*ae,rt+(Rt[2]-rt)*ae];p.beam(Se,Re,.09,X)}}}{let f=ht[W],b=ht[$],V=.16;w.quad([f[0],St-V,f[1]],[b[0],St-V,b[1]],[lt[$][0],St+4-V,lt[$][1]],[lt[W][0],St+4-V,lt[W][1]],[-l.x,-.9,-l.z],A("#79828a"));for(let J=.1;J<1;J+=.15){let H=(rt,Dt)=>[rt[0]+(Dt[0]-rt[0])*J,St-V-.1+4*J,rt[1]+(Dt[1]-rt[1])*J];p.beam(H(f,lt[W]),H(b,lt[$]),.1,X)}}}_.quad(...lt.map(W=>[W[0],St+4.3,W[1]]),[0,1,0],me,lt);let B=new We;B.quad(...lt.map(W=>[Mt[0]+(W[0]-Mt[0])*.8,St+4.12,Mt[1]+(W[1]-Mt[1])*.8]),[0,-1,0],A("#dfeaf0"),lt),w.quad(...lt.map(W=>[W[0],St+4.15,W[1]]),[0,-1,0],A("#5a6268"),lt);let K=B.mesh(xt.glow,!1,!1);K.material=xt.sky2=xt.glow.clone(),de.add(K)}{let ht=n.glassbox.map(B=>[c(B[0]),h(B[1])]),Mt=g[5]+.3,St=(B,K)=>[(B[0]+K[0])/2,(B[1]+K[1])/2],lt=St(ht[0],ht[1]),me=St(ht[3],ht[2]),X=A("#5d6f82");u.quad([ht[0][0],Mt,ht[0][1]],[ht[3][0],Mt,ht[3][1]],[me[0],Mt+1.7,me[1]],[lt[0],Mt+1.7,lt[1]],[-.3,.9,0],X),u.quad([ht[1][0],Mt,ht[1][1]],[ht[2][0],Mt,ht[2][1]],[me[0],Mt+1.7,me[1]],[lt[0],Mt+1.7,lt[1]],[.3,.9,0],X)}de.add(u.mesh(xt.tile),_.mesh(xt.wall),p.mesh(xt.dark,!1,!1),w.mesh(xt.dark,!1,!1));let j=new We,Y=new We,U=M(z.fins),G=22,nt=0,at=document.createElement("canvas");at.width=768,at.height=512;{let ht=at.getContext("2d");for(let Mt=0;Mt<6;Mt++){let St=Mt%3*256,lt=(Mt/3|0)*256;ht.fillStyle="#5fae84",ht.fillRect(St,lt,256,256),ht.fillStyle="#eef2ee",ht.font="800 150px system-ui",ht.textAlign="center",ht.textBaseline="middle",ht.fillText("0"+(Mt+1),St+136,lt+140),ht.save(),ht.translate(St+26,lt+140),ht.rotate(-Math.PI/2),ht.font="800 34px system-ui",ht.fillText("POD",0,0),ht.restore()}}let yt=new ki(at);yt.colorSpace=ti;let wt=new We,Vt=new We;for(let[ht,Mt]of n.towers){let St=[0,1,3,2].map(W=>ht[W]?[c(ht[W][0]),h(ht[W][1])]:0),lt=[...St].sort((W,$)=>0),me=[lt.reduce((W,$)=>W+$[0],0)/4,lt.reduce((W,$)=>W+$[1],0)/4];lt.sort((W,$)=>Math.atan2(W[1]-me[1],W[0]-me[0])-Math.atan2($[1]-me[1],$[0]-me[0]));let X=G+Mt*3.1,B=W=>[me[0]+(W[0]-me[0])*.86,me[1]+(W[1]-me[1])*.86];for(let W=0;W<4;W++){let $=(W+1)%4,l=lt[W],f=lt[$],b=Be((l[0]+f[0])/2-me[0],0,(l[1]+f[1])/2-me[1]).normalize();j.quad([l[0],G,l[1]],[f[0],G,f[1]],[f[0],G+24.8,f[1]],[l[0],G+24.8,l[1]],[b.x,0,b.z],Xe);let V=B(l),J=B(f);j.quad([V[0],G+24.8,V[1]],[J[0],G+24.8,J[1]],[J[0],X,J[1]],[V[0],X,V[1]],[b.x,0,b.z],Xe);let H=Math.hypot(f[0]-l[0],f[1]-l[1]),rt=Math.atan2(f[1]-l[1],f[0]-l[0]),Dt=Math.max(2,Math.round(H/6.5));for(let Pt=0;Pt<=Dt;Pt++){let Rt=Pt/Dt,Yt=l[0]+(f[0]-l[0])*Rt,ae=l[1]+(f[1]-l[1])*Rt,Se=1.5,Re=.3;Y.beam([Yt+b.x*Se,-.1,ae+b.z*Se],[Yt+b.x*Re,G,ae+b.z*Re],1.05,A("#d6d4cd")),Lt[0].push([Yt+b.x*Se,ae+b.z*Se,.75])}if(Y.box((l[0]+f[0])/2+b.x*.3,(l[1]+f[1])/2+b.z*.3,H,1.2,rt,G-1.1,G,A("#d6d4cd")),b.z>.5)for(let Pt=0;Pt<Dt&&nt<6;Pt+=2){let Rt=(Pt+.5)/Dt,Yt=l[0]+(f[0]-l[0])*Rt+b.x*2,ae=l[1]+(f[1]-l[1])*Rt+b.z*2,Se=H/Dt*.74,Re=12+nt%2*1.5;Vt.box(Yt,ae,Se,3.2,rt,Re,Re+3.6,A("#e2e0d9"));let _e=Yt+b.x*1.64,tn=ae+b.z*1.64,ln=Math.cos(rt),He=Math.sin(rt),hn=ln*b.z-He*b.x>0?1:-1,Rn=(It,te)=>[_e+ln*It*hn,te,tn+He*It*hn],Gn=nt%3/3,De=1-(nt/3|0)/2;wt.quad(Rn(0,Re+.5),Rn(Se*.46,Re+.5),Rn(Se*.46,Re+3),Rn(0,Re+3),[b.x,0,b.z],Xe,[[Gn,De-.5],[Gn+1/3,De-.5],[Gn+1/3,De],[Gn,De]]),Vt.quad(Rn(-Se*.45,Re+.9),Rn(-.1,Re+.9),Rn(-.1,Re+3.2),Rn(-Se*.45,Re+3.2),[b.x,0,b.z],A("#52697a")),nt++}}Y.quad(...lt.map(W=>[W[0],G+24.8,W[1]]),[0,1,0],as,lt),Y.quad(...lt.map(W=>[W[0],G,W[1]]),[0,-1,0],as,lt);let K=lt.map(B);Y.quad(...K.map(W=>[W[0],X,W[1]]),[0,1,0],as,K),Y.box(me[0],me[1],9,6,0,X,X+4,hr[1])}de.add(j.mesh(U),Y.mesh(xt.wall),...[Vt.mesh(xt.dark),wt.mesh(new Li({map:yt,side:Ti}),!1)].filter(Boolean));for(let ht of qt){let Mt=ht.r,St=ht.x,lt=ht.z,me=ht.out,X=g[2],B=g[ht.top+1],K=B+1.9,W=A("#4b5054"),$=A("#26292b"),l=(Rt,Yt,ae)=>[St+Math.cos(Yt/ae*6.2832)*Rt,lt+Math.sin(Yt/ae*6.2832)*Rt],f=Rt=>Rt<.5?Mt*1.08+(me-Mt*1.08)*Math.sin(Rt*Math.PI):me-(me-Mt*.62)*Math.pow((Rt-.5)*2,1.8),b=new We,V=new We,J=new We,H=14,rt=7;for(let Rt=0;Rt<H;Rt++)for(let Yt=0;Yt<rt;Yt++){let ae=Yt/rt,Se=(Yt+1)/rt,Re=.35,_e=(De,It)=>{let te=l(f(De),Rt+It+De*Re,H);return[te[0],X+(K-X)*De,te[1]]},tn=_e(ae,0),ln=_e(Se,0),He=_e(Se,1),hn=_e(ae,1),Rn=Be((tn[0]+hn[0])/2-St,0,(tn[2]+hn[2])/2-lt).normalize();b.beam(tn,ln,.085,W),(Yt===3||Yt===rt-1)&&b.beam(ln,He,.06,W),Yt&&V.quad(tn,hn,He,ln,[Rn.x,0,Rn.z],Xe);let Gn=.18+ae*.75;if(Yt&&Je()<Gn){let De=Je()*3;J.quad(tn,hn,He,ln,[Rn.x,.3,Rn.z],[A("#a9b56a"),A("#8f9a55"),A("#c3a878"),A("#b8c47c")][Je()*4|0],[[De,.3],[De+.8,.3],[De+.8,.98],[De,.98]])}}{let Rt=Array.from({length:H*2},(Yt,ae)=>l(f(1),ae>>1,H)[ae%2]);J.flat(Rt,[],K,!0,A("#9a9a5c"))}let Dt=new ei;Dt.add(b.mesh(xt.dark));let Pt=V.mesh(xt.net,!1,!1);Pt.renderOrder=2,Dt.add(Pt,J.mesh(xt.vine)),we[ht.top].lid.add(Dt);for(let Rt=2;Rt<=ht.top;Rt++){let Yt=new ei,ae=new We,Se=new We,Re=g[Rt+1]-g[Rt],_e=g[Rt],tn=16,ln=Math.atan2(h(620)-lt,c(400)-St),He=Math.round((ln+6.2832)/6.2832*tn)%tn,hn=ge[Rt].find(Ue=>Ue.pav&&Math.hypot(Ue.x-ht.u,Ue.y-ht.v)<14),Rn=(Ue,Jt,gn,rn,_n=ae)=>_n.flat(Array.from({length:tn*2},(Dn,Fn)=>l(Ue,Fn>>1,tn)[Fn%2]),[],Jt,gn,rn),Gn=new We,De=Ue=>Array.from({length:32},(Jt,gn)=>l(Ue,gn>>1,16)[gn%2]),It=Ue=>Array.from({length:tn*2},(Jt,gn)=>l(Ue,gn>>1,tn)[gn%2]),te=1.02;Gn.flat(It(Mt),Rt>2?[De(te)]:[],_e+.1,!0,A("#b98f66")),Yt.add(Gn.mesh(xt.wood,!1)),ae.flat(It(Mt*1.06),Rt<ht.top?[De(te)]:[],_e+Re-.12,!1,A("#8f8a80"));{let Ue=(He+.5)/tn*6.2832,Jt=Rt<ht.top;if(Jt||Rt>2){ae.box(St,lt,.13,.13,0,_e,_e+(Jt?Re+.1:1.15),$),Lt[Rt].push([St,lt,.98]);let gn=18;if(Jt)for(let rn=0;rn<gn;rn++){let _n=Ue+Math.PI*2*rn/gn,Dn=_n+Math.PI*2/gn*1.12,Fn=_e+.1+(rn+1)*Re/gn,mi=.96,Bn=($e,ue)=>[St+Math.cos($e)*ue,Fn,lt+Math.sin($e)*ue],zn=($e,ue)=>{let fe=Bn($e,ue);return fe[1]-=.06,fe},yi=Bn(_n,.06),vi=Bn(_n,mi),Qi=Bn(Dn,mi),pr=Bn(Dn,.06);ae.quad(yi,vi,Qi,pr,[0,1,0],A("#a9805a")),ae.quad(zn(_n,.06),zn(_n,mi),zn(Dn,mi),zn(Dn,.06),[0,-1,0],A("#6b4a33")),ae.quad(zn(_n,.06),zn(_n,mi),vi,yi,[Math.sin(_n),0,-Math.cos(_n)],A("#8a6440")),ae.beam([vi[0],Fn,vi[2]],[vi[0],Fn+.92,vi[2]],.025,$);let Ze=Bn(Dn,mi);ae.beam([vi[0],Fn+.92,vi[2]],[Ze[0],Fn+.92+Re/gn,Ze[2]],.04,$)}if(Rt>2)for(let rn=0;rn<16;rn++){let _n=Ue+.5+rn*(Math.PI*2-1)/16,Dn=_n+(Math.PI*2-1)/16,Fn=[St+Math.cos(_n)*te,_e+1.05,lt+Math.sin(_n)*te],mi=[St+Math.cos(Dn)*te,_e+1.05,lt+Math.sin(Dn)*te];ae.beam(Fn,mi,.045,$),ae.beam([Fn[0],_e+.1,Fn[2]],Fn,.03,$)}Ct.push({k:"stairs",id:"s"+qt.indexOf(ht),l:Rt,x:St+Math.cos(Ue)*1.4,z:lt+Math.sin(Ue)*1.4,cx:St,cz:lt,a:Ue,name:"Tree house stairs"})}}for(let Ue=0;Ue<tn;Ue++){let Jt=l(Mt*.96,Ue,tn),gn=l(Mt*.96,Ue+1,tn),rn=l(Mt*1.08,Ue,tn),_n=l(Mt*1.08,Ue+1,tn),Dn=Be((Jt[0]+gn[0])/2-St,0,(Jt[1]+gn[1])/2-lt).normalize(),Fn=[Dn.x,0,Dn.z];ae.beam([Jt[0],_e+.1,Jt[1]],[Jt[0],_e+Re-.1,Jt[1]],.09,$),ae.quad([rn[0],_e+Re-.3,rn[1]],[_n[0],_e+Re-.3,_n[1]],[_n[0],_e+Re+.06,_n[1]],[rn[0],_e+Re+.06,rn[1]],Fn,$),ae.quad([rn[0],_e-.04,rn[1]],[_n[0],_e-.04,_n[1]],[_n[0],_e+.1,_n[1]],[rn[0],_e+.1,rn[1]],Fn,W),!(Rt===2&&Ue===He)&&(Se.quad([Jt[0],_e+.15,Jt[1]],[gn[0],_e+.15,gn[1]],[gn[0],_e+Re-.3,gn[1]],[Jt[0],_e+Re-.3,Jt[1]],Fn,Xe),ae.beam([Jt[0],_e+1.05,Jt[1]],[gn[0],_e+1.05,gn[1]],.05,$),Pe[Rt].push([Jt[0],Jt[1],gn[0],gn[1]]))}let Oe=l(Mt*.5,He+tn/2,tn),Ne=Math.atan2(Oe[1]-lt,Oe[0]-St)+Math.PI/2;ae.box(Oe[0],Oe[1],Mt*.85,.55,Ne,_e+.1,_e+1.12,A("#7a5338")),ae.box(Oe[0],Oe[1],Mt*.9,.62,Ne,_e+1.12,_e+1.17,A("#e9e5da")),Lt[Rt].push([Oe[0],Oe[1],.55]);for(let Ue of[-.42,.42]){let Jt=l(Mt*.52,He+Ue*tn*.62,tn);ae.box(Jt[0],Jt[1],.7,.7,Ne,_e+.78,_e+.83,A("#a9805a")),ae.box(Jt[0],Jt[1],.09,.09,Ne,_e+.1,_e+.78,$),ae.box(Jt[0]+Math.cos(Ne)*.62,Jt[1]+Math.sin(Ne)*.62,.38,.38,Ne,_e+.1,_e+.54,A("#3a4247")),Lt[Rt].push([Jt[0],Jt[1],.4])}let an=new We;for(let Ue=0;Ue<6;Ue++){let Jt=l(Mt*.66,Ue,6);an.box(Jt[0],Jt[1],.24,.24,Ue,_e+Re-.5,_e+Re-.4,Cs),ae.beam([Jt[0],_e+Re-.4,Jt[1]],[Jt[0],_e+Re-.12,Jt[1]],.02,$)}Yt.add(ae.mesh(xt.plain),an.mesh(xt.glow,!1,!1));let sn=Se.mesh(xt.glass,!1,!1);if(sn.renderOrder=3,Yt.add(sn),hn&&hn.r[0]){let Ue=new We,Jt=Math.min(3,Mt*.95),gn=Jt/5.3,rn=xn(yn.get(hn.r[0]));for(let mi of[0,tn/4,tn/2,tn*3/4]){let Bn=(He+.5+mi)/tn*6.2832,zn=Math.cos(Bn),yi=Math.sin(Bn),vi=St+zn*Mt*1.13,Qi=lt+yi*Mt*1.13;Ue.quad([vi-yi*Jt/2,_e+Re-.62,Qi+zn*Jt/2],[vi+yi*Jt/2,_e+Re-.62,Qi-zn*Jt/2],[vi+yi*Jt/2,_e+Re-.62+gn,Qi-zn*Jt/2],[vi-yi*Jt/2,_e+Re-.62+gn,Qi+zn*Jt/2],[zn,0,yi],Xe,rn)}let _n=Ue.mesh(Q,!1,!1);Yt.add(_n);let Dn=Mt*1.8,Fn=Dn/5.3;for(let mi of[0,1]){let Bn=new We;Bn.quad([St-Dn/2,_e+3.3,lt+Fn/2],[St+Dn/2,_e+3.3,lt+Fn/2],[St+Dn/2,_e+3.3,lt-Fn/2],[St-Dn/2,_e+3.3,lt-Fn/2],[0,1,0],Xe,mi?[rn[2],rn[3],rn[0],rn[1]]:rn);let zn=Bn.mesh(li,!1,!1);zn.renderOrder=4,zn.way=mi,qn.push(zn),we[Rt].tags.add(zn)}}we[Rt].add(Yt)}}let ut=new Qn(new ar(1500,48),new Li({map:z.grass.clone(),color:"#8aa564"}));ut.material.map.repeat.set(200,200),ut.rotation.x=-Math.PI/2,ut.position.y=-.12,ut.receiveShadow=!0,O.add(ut);let Ut=os(n.city),mt=new Ga;[[-2.1,.35],[2.1,.35],[2.15,.75],[1.95,.9],[1.15,1],[.55,1.48],[-1.15,1.48],[-1.85,1],[-2.15,.92]].forEach((ht,Mt)=>Mt?mt.lineTo(...ht):mt.moveTo(...ht));let Ht=new Xo(mt,{depth:1.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.08,bevelSegments:1});Ht.translate(0,0,-.85);let Me=["#d8dadb","#2c3035","#8b1f24","#e9e9e6","#3a5575","#7b8287"].map(A),T=[[1.35,.32,0,.62,.62,1.9],[-1.35,.32,0,.62,.62,1.9],[-.3,1.22,0,1.6,.32,1.84],[.95,1.2,0,.1,.3,1.5],[-1.5,1.22,0,.1,.3,1.5]],Gt=(ht,Mt)=>{if(!ht.length)return;let St=new zi(Ht,new Sr({roughness:.35,metalness:.3,envMap:Nt}),ht.length),lt=new zi(Ri,new Li({color:"#1c2227"}),ht.length*5),me=new on,X=new on,B=new Ii,K=new Ii;ht.forEach((l,f)=>{me.compose(Be(l[0],l[1],l[2]),B.setFromAxisAngle(Be(0,1,0),-l[3]),Be(1,1,1)),St.setMatrixAt(f,me),St.setColorAt(f,Me[Je()*6|0]),T.forEach((b,V)=>{X.compose(Be(b[0],b[1],b[2]),K,Be(b[3],b[4],b[5])),lt.setMatrixAt(f*5+V,X.premultiply(me))})}),St.castShadow=!0,St.receiveShadow=!0,Mt.add(St,lt),St.castShadow=Mt!==O;let W=(l,f,b,V,J)=>{me.compose(Be(f,b,V),B.setFromAxisAngle(Be(0,1,0),-J),Be(1,1,1)),St.setMatrixAt(l,me),T.forEach((H,rt)=>{X.compose(Be(H[0],H[1],H[2]),K,Be(H[3],H[4],H[5])),lt.setMatrixAt(l*5+rt,X.premultiply(me))})};W.done=()=>{St.instanceMatrix.needsUpdate=lt.instanceMatrix.needsUpdate=!0},Mt===O&&(St.frustumCulled=lt.frustumCulled=!1);let $=we.indexOf(Mt);return $>=0&&Ve.push([St,$,260],[lt,$,260]),W},zt=ht=>{let Mt=cr(31+ht),St=new We,lt=[],me=t.levels[ht].base||Ge[ht][0][0],X=C(me),B=X.filter((W,$)=>!($%2)),K=X.filter((W,$)=>$%2);for(let W=Math.min(...B)+6;W<Math.max(...B)-4;W+=16)for(let $ of[0,5.4])for(let l=Math.min(...K)+5;l<Math.max(...K)-4;l+=2.7){let f=Mt()>.52;if(!([[-3,-1.5],[3,-1.5],[3,1.5],[-3,1.5]].some(b=>{let V=d(W+$+b[0]),J=m(l+b[1]);return!Qt(ht,V,J)||Tt(ht,V,J)||(t.levels[ht].flats||[]).some(H=>H[0]<2&&Ki(H[1],V,J))})||[-1.5,0,1.5].some(b=>At[ht].some(V=>Math.hypot(V[0]-W-$-b,V[1]-l)<V[2]+.75))||pe.some(b=>Math.hypot(b.x-W-$,b.z-l)<b.run/2+4)||t.levels[ht].pins.some(b=>Math.hypot(c(b[1])-W-$,h(b[2])-l)<4.5))){for(let b of[-1.35,1.35])St.box(W+$,l+b,4.8,.1,0,g[ht]-.02,g[ht]+.012,Xe);if(f){lt.push([W+$,g[ht],l,$?Math.PI:0]);for(let b of[-1.5,0,1.5])Lt[ht].push([W+$+b,l,.95])}}}return we[ht].add(St.mesh(xt.plain,!1)),lt};Gt(zt(0),we[0]),Gt(zt(1),we[1]),Ut.cars(Gt)}else{let u=new Qn(new ar(ct*6,48),new Li({color:"#93ab72"}));u.rotation.x=-Math.PI/2,u.position.y=-.4,u.receiveShadow=!0,O.add(u)}(function(){let _=v?256:384,p=v?420:640,w=4,P=x>4?2:1,L=new Uint8Array(_*w*p*P*4),j=document.createElement("canvas");j.width=_,j.height=p;let Y=j.getContext("2d",{willReadFrequently:!0}),U=ut=>(ut-c(0))/(1e3*s)*_,G=ut=>(ut-h(0))/(r*s)*p,nt=ut=>{ut.forEach((Ut,mt)=>mt%2?0:mt?Y.lineTo(U(c(Ut)),G(h(ut[mt+1]))):Y.moveTo(U(c(Ut)),G(h(ut[mt+1])))),Y.closePath()},at=(ut,Ut)=>{for(let mt=0;mt<2;mt++)for(let[Ht,Me,T,Gt]of[[p,_,_,1],[_,p,1,_]])for(let zt=0;zt<Ht;zt++){let ht=new Float32Array(Me),Mt=zt*T,St=0;for(let lt=-Ut;lt<=Ut;lt++)St+=ut[Mt+oi(lt,0,Me-1)*Gt];for(let lt=0;lt<Me;lt++)ht[lt]=St/(Ut*2+1),St+=ut[Mt+Math.min(Me-1,lt+Ut+1)*Gt]-ut[Mt+Math.max(0,lt-Ut)*Gt];for(let lt=0;lt<Me;lt++)ut[Mt+lt*Gt]=ht[lt]}return ut},yt=ut=>{let Ut=Y.getImageData(0,0,_,p).data,mt=new Float32Array(_*p);for(let Ht=0;Ht<mt.length;Ht++)mt[Ht]=Ut[Ht*4];return ut?at(mt,ut):mt},wt=ut=>[...ge[ut],...ge.slice(0,ut).flat().filter(Ut=>Ut.h&&g[Ut.l]+Ut.h>g[ut]+.5)];for(let ut=0;ut<x;ut++){Y.fillStyle="#fff",Y.fillRect(0,0,_,p),Y.fillStyle="#000";for(let zt=ut+1;zt<x;zt++)for(let ht of Ge[zt])Y.beginPath(),nt(ht[0]),ht[1].forEach(nt),Y.fill("evenodd");for(let zt of[...wt(ut),...ge.slice(ut+1).flat()])Y.beginPath(),nt(zt.p),Y.fill();n&&ut>3&&(Y.fillStyle="#0007",Y.beginPath(),nt(n.canopy.flat()),Y.fill());let Ut=yt(v?3:5);Y.fillStyle="#000",Y.fillRect(0,0,_,p);for(let zt of wt(ut))Y.fillStyle=zt.r[0]?"#c8c8c8":"#1c1c1c",Y.beginPath(),nt(zt.p),Y.fill();let mt=ut<2?5:4;Y.fillStyle="#ffffff70";for(let zt of io[ut])Y.beginPath(),Y.arc(U(zt[0]),G(zt[1]),mt*_/(1e3*s)*.62,0,7),Y.fill();let Ht=yt(2);Y.fillStyle="#fff",Y.fillRect(0,0,_,p),Y.strokeStyle="#000",Y.lineWidth=v?1.3:1.9;for(let zt of ge[ut])Y.beginPath(),nt(zt.p),Y.stroke();Y.fillStyle="#000";for(let zt of Lt[ut])Y.beginPath(),Y.arc(U(zt[0]),G(zt[1]),zt[2]*_/(1e3*s),0,7),Y.fill();let Me=yt(1),T=ut%4*_,Gt=(ut/4|0)*p;for(let zt=0;zt<p;zt++)for(let ht=0;ht<_;ht++){let Mt=zt*_+ht,St=((Gt+zt)*_*w+T+ht)*4;L[St]=Ut[Mt],L[St+1]=Ht[Mt],L[St+2]=90+Me[Mt]*.647,L[St+3]=255}}let Vt=new Vr(L,_*w,p*P);Vt.magFilter=Vt.minFilter=Ui,Vt.needsUpdate=!0,gt.lm.value=Vt})();let na=()=>({x:0,y:S*.3,z:0,yaw:2.45,pitch:.62,d:ct*1.3/Math.min(1,I.aspect*1.15)}),Hn=na(),Zn=na(),pn="out",hi=null,ia=1,$s=1,An=3,yf=!1,Yp=!1,it={x:0,z:0,l:0,y:0,yaw:0,pitch:0},xi=null,Ir=null,gs=new Set;function xs(){let u=pn==="in"?null:hi;we.forEach((_,p)=>{_.visible=!gs.has(p)&&(u==null||p<=u);let w=u===p;_.lid.visible=!w,_.tags.visible=w}),de.visible=u==null,pe.forEach(_=>{_.g.visible=u==null?!gs.has(_.f):_.f<u||_.f===u,u!=null&&_.f===u&&(_.g.visible=!1)}),Cn(zh),y.shadowMap.needsUpdate=!0,An=3}function Zp(){for(let[u,_,p,w]of Ve)u.visible=pn==="in"?Math.abs(_-it.l)<(v?1:2)&&(!w||Math.hypot(w.x-it.x,w.z-it.z)<(_===it.l?62:34)):Hn.d<p&&(hi==null?_>1:_===hi);if(pn==="in"){I.fov=68;let u=Math.min(1,Math.hypot(kn[0],kn[1])/3)*Cf,_=1.62+Math.sin(la*2)*.028*u,p=Math.cos(la)*.018*u;if(!yl)I.position.set(it.x+Math.cos(it.yaw)*p,it.y+_,it.z-Math.sin(it.yaw)*p);else{let w=Math.sin(it.yaw),P=Math.cos(it.yaw),L=Math.cos(it.pitch),j=Math.cos(it.yaw)*.35,Y=-Math.sin(it.yaw)*.35,U=.3;for(let G=.3;G<=3;G+=.15){let nt=it.x+(w*G+j*Math.min(1,G))*L,at=it.z+(P*G+Y*Math.min(1,G))*L;if(ao(it.l,it.x,it.z,nt,at,.22)||!fr(it.l,nt,at)&&Tt(it.l,d(it.x),m(it.z)))break;U=G}I.position.set(it.x+(w*U+j*Math.min(1,U))*L,it.y+oi(1.72-Math.sin(it.pitch)*U,.3,2.45),it.z+(P*U+Y*Math.min(1,U))*L)}I.rotation.set(it.pitch,it.yaw,0,"YXZ")}else{I.fov=45;let u=Math.cos(Hn.pitch);I.position.set(Hn.x+Math.sin(Hn.yaw)*u*Hn.d,Math.max(.6,Hn.y+Math.sin(Hn.pitch)*Hn.d),Hn.z+Math.cos(Hn.yaw)*u*Hn.d),I.lookAt(Hn.x,Hn.y,Hn.z);let _=Math.cos(Hn.yaw)>=0,p=Math.sin(Hn.yaw)>=0;for(let w of qn)w.visible=w.way===(w.way<2?_?0:1:p?2:3);for(let w of ci){let P=Math.cos(-w.an-Hn.yaw)>=0?0:Math.PI;w.rotation.set(-Math.PI/2,0,-w.an+P)}}ci.forEach(u=>{u.visible=pn==="out"&&hi==null}),I.near=pn==="in"?.08:Math.max(.3,Hn.d*.02),I.updateProjectionMatrix()}function $p(u,_){u===ia&&_===$s||(ia=u,$s=_,pi.style.top=$s-142+"px",y.setSize(u,_,!0),I.aspect=u/_,An=3,pn&&kh())}let Jp=ct*3.2,so=()=>{Zn.d=oi(Zn.d,8,Jp),Zn.pitch=oi(Zn.pitch,.06,1.5),Zn.x=oi(Zn.x,-ct*1.1,ct*1.1),Zn.z=oi(Zn.z,-ct*1.1,ct*1.1)},Wn={head:new ws(.115,16,12),body:new Hr(.155,.3,4,12),limb:new Hr(.052,.3,3,8),leg:new Hr(.075,.34,3,8),foot:new Vs(.1,.07,.24),hair:new ws(.124,16,10,0,6.2832,0,1.7),brim:new Mr(.2,.2,.02,18),cone:new Wr(.15,.38,16),ear:new Wr(.045,.1,8),cube:new Vs(.21,.2,.2),ball:new ws(.17,18,14)};Wn.leg.translate(0,-.24,0),Wn.limb.translate(0,-.2,0);function Kp(u,_,p){let w=new ei,P=Ut=>new Li({color:Ut,transparent:!!p,opacity:p?.5:1}),L=u==="wolf"?"#8c95a6":"#e09a4a",j=P(u==="robot"?"#b9c4d0":u==="wolf"||u==="cat"?L:"#dba77f"),Y=P(_),U=P(u==="astro"?"#e6eaef":u==="robot"?"#7f8c9b":"#343b4c"),G=P("#1f2329"),nt=(Ut,mt,Ht,Me,T,Gt)=>{let zt=new Qn(mt,Ht);return zt.position.set(Me,T,Gt),zt.castShadow=!1,Ut.add(zt),zt},at=new ei;w.add(at),nt(at,Wn.body,Y,0,1.18,0).scale.set(1.15,1,.8),nt(at,Wn.body,U,0,.97,0).scale.set(1.05,.45,.8);let yt=new ei;if(yt.position.set(0,1.59,0),at.add(yt),u==="robot"?nt(yt,Wn.cube,j,0,0,0):u==="astro"?(nt(yt,Wn.ball,P("#f4f6f9"),0,0,0),nt(yt,Wn.head,P("#24406b"),0,0,-.085)):nt(yt,Wn.head,j,0,0,0).scale.set(.92,1.12,1),nt(yt,Wn.limb,j,0,0,0).scale.set(1,.4,1),u==="explorer")nt(yt,Wn.brim,P("#b98a4a"),0,.07,0),nt(yt,Wn.hair,P("#cfa05a"),0,.06,0).scale.set(1,.8,1);else if(u==="knight")nt(yt,Wn.hair,P("#b9c4d0"),0,.01,0).scale.set(1.08,1.08,1.08),nt(yt,Wn.cone,Y,0,.24,.02).scale.set(.3,.6,.3);else if(u==="wizard")nt(yt,Wn.brim,P("#5b3a9e"),0,.07,0).scale.set(1.15,1,1.15),nt(yt,Wn.cone,P("#5b3a9e"),0,.26,0);else if(u==="ninja")nt(yt,Wn.hair,G,0,.005,.012).scale.set(1.04,1.2,1.04);else if(u==="wolf"||u==="cat"){for(let Ut of[-.06,.06])nt(yt,Wn.ear,j,Ut,.15,0);nt(yt,Wn.head,P("#f2ede6"),0,-.04,-.085).scale.set(.45,.35,.5)}let wt=[],Vt=[];for(let Ut of[-1,1]){let mt=new ei;mt.position.set(Ut*.085,.92,0),at.add(mt);let Ht=nt(mt,Wn.leg,U,0,0,0),Me=new ei;Me.position.set(0,-.43,0),mt.add(Me),nt(Me,Wn.leg,U,0,.02,0).scale.set(.85,.92,.85),nt(Me,Wn.foot,G,0,-.45,-.05),wt.push([mt,Me]);let T=new ei;T.position.set(Ut*.215,1.4,0),at.add(T),nt(T,Wn.limb,Y,0,0,0);let Gt=new ei;Gt.position.set(0,-.33,0),T.add(Gt),nt(Gt,Wn.limb,j,0,.05,0).scale.set(.82,.85,.82),Vt.push([T,Gt])}let ut=new Qn(new ar(.3,20),new di({color:"#000",transparent:!0,opacity:.28,depthWrite:!1}));return ut.rotation.x=-Math.PI/2,ut.position.y=.06,ut.renderOrder=1,w.add(ut),w.pose=(Ut,mt)=>{at.position.y=Math.abs(Math.sin(Ut))*.035*mt,at.rotation.y=Math.sin(Ut)*.07*mt,wt.forEach(([Ht,Me],T)=>{let Gt=Ut+T*Math.PI;Ht.rotation.x=Math.sin(Gt)*.55*mt,Me.rotation.x=-Math.max(0,Math.cos(Gt))*.85*mt}),Vt.forEach(([Ht,Me],T)=>{let Gt=Ut+(T+1)*Math.PI;Ht.rotation.x=Math.sin(Gt)*.5*mt,Ht.rotation.z=(T?1:-1)*.035,Me.rotation.x=.25+Math.max(0,Math.sin(Gt))*.4*mt})},w.pose(0,0),w}let vf=u=>u.traverse(_=>{_.isMesh&&_.material.dispose()}),sa=new Map,_y=0;function Mf(){let u=i.people(),_=new Set;for(let p of u){if(pn==="in"&&p.me&&!yl)continue;_.add(p.id);let w=sa.get(p.id),P=[p.look,p.c,p.n,p.say||"",p.dim,(sa.get(p.id)||{}).tagOnly&&p.say].join("|");if(w||(w={s:new Io(new za({transparent:!0,depthTest:!1,toneMapped:!1})),key:""},w.s.center.set(.5,.14),w.s.renderOrder=9,O.add(w.s),sa.set(p.id,w)),w.key!==P){w.key=P;let mt=document.createElement("canvas");mt.width=256,mt.height=256;let Ht=mt.getContext("2d");w.tagOnly||(Ht.save(),Ht.translate(128,218),Ht.scale(3,3),Ht.globalAlpha=p.dim?.5:1,i.chara(Ht,p.look,p.c),Ht.restore());let Me=(T,Gt,zt,ht,Mt)=>{Ht.font=`700 ${Mt}px system-ui`;let St=Ht.measureText(T).width;St>232&&(Ht.font=`700 ${Mt*232/St}px system-ui`,St=232),Ht.fillStyle=zt,Ht.beginPath(),Ht.roundRect(128-St/2-11,Gt-Mt*.7,St+22,Mt*1.4,Mt*.7),Ht.fill(),Ht.fillStyle=ht,Ht.textAlign="center",Ht.textBaseline="middle",Ht.fillText(T,128,Gt+1)};Me(p.n,238,"#fffffff0","#17251f",23),p.say&&Me(p.say,w.tagOnly?192:24,"#17251f","#fff",24),w.s.material.map&&w.s.material.map.dispose(),w.s.material.map=new ki(mt),w.s.material.map.colorSpace=ti,w.s.material.needsUpdate=!0,An=2}let L=p.me&&pn==="in",j=L?Be(it.x,it.y,it.z):Be(c(p.x),ml(c(p.x),h(p.y))?0:g[p.l],h(p.y));w.at||(w.at=j.clone());let Y=performance.now(),U=Math.min(.1,(Y-(w.t||Y))/1e3);w.t=Y,(w.at.distanceTo(j)>12||Math.abs(w.at.y-j.y)>1.5&&!L)&&w.at.copy(j);let G=L?1:1-Math.exp(-U*7),nt=w.at.x,at=w.at.z;w.at.lerp(j,G);let yt=Math.hypot(w.at.x-nt,w.at.z-at),wt=L?Math.hypot(kn[0],kn[1]):U?yt/U:0;if(w.amt=(w.amt||0)+(Math.min(1,wt/2.2)-(w.amt||0))*(1-Math.exp(-U*9)),w.ph=L?la:(w.ph||0)+yt*2.1,L)w.yaw=oo;else if(yt>.002){let mt=Math.atan2(-(w.at.x-nt),-(w.at.z-at))-(w.yaw||0);mt=Math.atan2(Math.sin(mt),Math.cos(mt)),w.yaw=(w.yaw||0)+mt*(1-Math.exp(-U*8))}(yt>1e-4||w.amt>.01)&&(An=Math.max(An,1));let Vt=I.position.distanceTo(w.at),ut=!gs.has(p.l)&&(pn==="in"||hi==null||p.l<=hi),Ut=ut&&Vt<45&&!(L&&Vt<.9);if(Ut&&(!w.g||w.gk!==p.look+p.c+p.dim)&&(w.g&&(O.remove(w.g),vf(w.g)),w.g=Kp(p.look,p.c,p.dim),w.gk=p.look+p.c+p.dim,O.add(w.g)),w.g&&(w.g.visible=Ut,Ut&&(w.g.position.copy(w.at),w.g.rotation.y=w.yaw||0,w.g.pose(w.ph,w.amt))),w.s.position.copy(w.at),w.s.visible=ut&&!(L&&!p.say),w.tagOnly=Ut,Ut){let mt=p.say?.36:.16,Ht=Math.max(p.say?1.9:1,Vt*(p.say?.17:.13));w.s.material.map.repeat.set(1,mt),w.s.center.set(.5,0),w.s.position.y+=1.84,w.s.scale.set(Ht,Ht*mt,1)}else{w.s.material.map.repeat.set(1,1),w.s.center.set(.5,.14);let mt=Math.max(pn==="in"?3.4:4,Vt*(pn==="in"?.07:.13));w.s.scale.set(mt,mt,1)}w.p=p}for(let[p,w]of sa)_.has(p)||(O.remove(w.s),w.g&&(O.remove(w.g),vf(w.g)),w.s.material.map.dispose(),w.s.material.dispose(),sa.delete(p),An=2)}let Lr=new ei;{let u=new di({color:"#e0362c",depthTest:!1,toneMapped:!1}),_=new Qn(new ws(.5,16,12),u),p=new Qn(new Wr(.42,1.1,16),u);_.position.y=1.3,p.rotation.x=Math.PI,p.position.y=.55,_.renderOrder=p.renderOrder=8,Lr.add(_,p),Lr.visible=!1,O.add(Lr)}let Js=(()=>{if(!n)return null;let u=v?60:110,_={head:[Wn.head,1],hair:[Wn.hair,1],body:[Wn.body,2],limb:[Wn.limb,5],leg:[Wn.leg,4],foot:[Wn.foot,2],bag:[Wn.cube,1]},p=new ei,w={};for(let X in _){let B=new zi(_[X][0],new Li,u*_[X][1]);B.frustumCulled=!1,B.instanceMatrix.setUsage(tf),B.setColorAt(0,Xe),w[X]=B,p.add(B)}O.add(p);let P=new zi(new ar(.3,14).rotateX(-Math.PI/2),new di({color:"#000",transparent:!0,opacity:.25,depthWrite:!1}),u);P.frustumCulled=!1,P.renderOrder=1,p.add(P);let L=new on,j=new on,Y=new on,U=new fs,G=new on,nt=new mn,at={},yt=(X,B,K)=>{let W=at[X]++;w[X].setMatrixAt(W,B),w[X].setColorAt(W,nt.set(K))},wt=(X,B,K,W,$,l,f,b,V)=>{Y.copy(B).multiply(G.makeScale(l,f,b).setPosition(K,W,$)),yt(X,Y,V)},Vt=(X,B,K,W,$,l,f=0)=>(X.makeRotationFromEuler(U.set(l,0,f)).setPosition(K,W,$),X.premultiply(B),X),ut=new on,Ut=new on,mt=new on,Ht=0;function Me(X){if(Ht>=u)return;let B=Math.sin(X.ph||0),K=X.amt||0;mt.makeRotationY(X.yaw).scale(new ot(X.h*X.w,X.h,X.h*X.w)).setPosition(X.x,X.y+(X.sit?.53-.92*X.h:Math.abs(B)*.035*K),X.z),wt("body",mt,0,1.18,0,1.15,1,.8,X.top),wt("body",mt,0,.97,0,X.long?1.18:1.05,X.long?.8:.45,X.long?.95:.8,X.long?X.top:X.low),wt("head",mt,0,1.59,0,.92,1.12,1,X.skin),wt("limb",mt,0,1.59,0,1,.4,1,X.scarf?X.hair:X.skin),X.scarf?(wt("hair",mt,0,1.59,.012,1.08,1.2,1.08,X.hair),wt("body",mt,0,1.4,.01,1.05,.36,.92,X.hair)):wt("hair",mt,0,1.605,.012,1.01,1.12,1.04,X.hair);for(let W=0;W<2;W++){let $=W?1:-1,l=(X.ph||0)+W*Math.PI;Vt(ut,mt,$*.085,.92,0,X.sit?1.48:Math.sin(l)*.55*K),wt("leg",ut,0,0,0,1,1,1,X.low),Vt(Ut,ut,0,-.43,0,X.sit?-1.48:-Math.max(0,Math.cos(l))*.85*K),wt("leg",Ut,0,.02,0,.85,.92,.85,X.low),wt("foot",Ut,0,-.45,-.05,1,1,1,"#25282c");let f=l+Math.PI;Vt(ut,mt,$*.215,1.4,0,X.sit?.75:Math.sin(f)*.5*K,$*.06),wt("limb",ut,0,0,0,1,1,1,X.top),Vt(Ut,ut,0,-.33,0,X.sit?.75:.25+Math.max(0,Math.sin(f))*.4*K),wt("limb",Ut,0,.05,0,.82,.85,.82,X.long?X.top:X.skin),W&&X.bag&&!X.sit&&wt("bag",Ut,0,-.5,0,.9,1.1,.45,X.top==="#e9e6df"?"#a8463c":"#e9e6df")}L.makeScale(1,1,1).setPosition(X.x,X.y+.07,X.z),P.setMatrixAt(Ht,L),Ht++}let T=cr(777),Gt=t.levels.map((X,B)=>{let K=i.paths&&i.paths[B]||[],W=Math.round((B<2?8:B===2?44:B===4?32:16)*(v?.6:1));return K.length?Array.from({length:W},()=>({...dt(T),l:B,path:null,v:.85+T()*.55,off:(T()-.5)*.3})):[]}),zt=[];pe.forEach((X,B)=>{if(!(X.belt||T()<.3))for(let K=0;K<(T()<.4?2:1);K++)zt.push({...dt(T),e:X,t:T()})});let ht=(X,B)=>{let K=i.paths[X.l],W=K[T()*K.length|0],$=T()<.5?W:W.slice().reverse().reduce((b,V,J,H)=>(J%2&&b.push(V,H[J-1]),b),[]),l=[];for(let b=0;b<$.length;b+=2)l.push([c($[b]),h($[b+1])]);if(X.path=l,X.i=1,X.x=l[0][0],X.z=l[0][1],X.y=g[X.l],X.wait=B?0:T()*3,B){X.i=1+(T()*(l.length-1)|0);let b=l[X.i-1],V=l[X.i],J=T();X.x=b[0]+(V[0]-b[0])*J,X.z=b[1]+(V[1]-b[1])*J}let f=X.path[X.i];X.yaw=Math.atan2(-(f[0]-X.x),-(f[1]-X.z)),X.ph=T()*6},Mt=!0,St=[],lt=0,me=-1;return{get on(){return Mt},set on(X){Mt=X,An=3},LV:Gt,EXTRA:Wt,tick(X){let B=pn==="in"?it.l:hi,K=Mt&&B!=null&&(pn==="in"||Hn.d<150);if(p.visible=K,!K)return;for(let f in _)at[f]=0;Ht=0;let W=pn==="in"?it.x:Hn.x,$=pn==="in"?it.z:Hn.z,l=pn==="in"?48:70;lt-=X,(lt<0||me!==B)&&(lt=.7,me=B,St=Wt[B].map(f=>[Math.hypot(f.x-W,f.z-$),f]).filter(f=>f[0]<l*.7).sort((f,b)=>f[0]-b[0]).slice(0,v?26:56).map(f=>f[1]));for(let f of Gt[B]){if(f.path||ht(f,!0),f.wait>0){f.wait-=X;continue}let b=f.path[f.i],V=b[0]-f.x,J=b[1]-f.z,H=Math.hypot(V,J),rt=f.v;if(pn==="in"){let Pt=it.x-f.x,Rt=it.z-f.z;Math.hypot(Pt,Rt)<1.1&&Pt*V+Rt*J>0&&(rt=0)}if(H<.15+rt*X){if(++f.i>=f.path.length){ht(f);continue}}else f.x+=V/H*rt*X,f.z+=J/H*rt*X;let Dt=Math.atan2(-V,-J)-f.yaw;if(Dt=Math.atan2(Math.sin(Dt),Math.cos(Dt)),f.yaw+=Dt*(1-Math.exp(-X*6)),f.amt=(f.amt||0)+((rt?.62+rt*.2:0)-(f.amt||0))*(1-Math.exp(-X*8)),f.ph+=rt*X*2.3/f.h,Math.hypot(f.x-W,f.z-$)<l){let Pt=Math.cos(f.yaw)*f.off,Rt=-Math.sin(f.yaw)*f.off;f.x+=Pt,f.z+=Rt,Me(f),f.x-=Pt,f.z-=Rt}}for(let f of zt){let b=f.e;if(!b.g.visible||b.f!==B&&b.t!==B||(f.t+=X*.5/(b.run+1.6),f.t>1.4&&(f.t=0),f.t>1))continue;let V=f.t*(b.run+1.6)-.8,J=oi(V/b.run,0,1);f.x=b.x+b.dx*(V-b.run/2)-b.dz*.22,f.z=b.z+b.dz*(V-b.run/2)+b.dx*.22,f.y=g[b.f]+b.rise*J+.02,f.yaw=Math.atan2(-b.dx,-b.dz),f.amt=0,Me(f)}for(let f of St)Me(f);for(let f in w)w[f].count=at[f],w[f].instanceMatrix.needsUpdate=!0,w[f].instanceColor.needsUpdate=!0;P.count=Ht,P.instanceMatrix.needsUpdate=!0,(pn==="in"||Gt[B].length)&&(An=Math.max(An,1))}}})(),ra=jt.length?new zi(Ri,new Sr({color:"#c9d0d3",metalness:.55,roughness:.32,envMap:Nt,envMapIntensity:.8}),jt.length*2):null,ro=jt.map(()=>0);ra&&(ra.frustumCulled=!1,O.add(ra));function Sf(u,_){if(!ra)return;let p=new on,w=_;jt.forEach(([P,L,j,Y,U],G)=>{let nt=pn==="in"?!gs.has(P)&&Math.abs(P-it.l)<2:!gs.has(P)&&(hi==null||P<=hi),at=pn==="in"&&P===it.l&&Math.hypot(it.x-L,it.z-Y)<2.6&&(it.z-Y)*U>-.3?1:0;nt!==jt[G].vis&&(jt[G].vis=nt,w=!0),Math.abs(at-ro[G])>.002&&(ro[G]+=(at-ro[G])*(1-Math.exp(-u*4)),w=!0)}),w&&(jt.forEach(([P,L,j,Y,U],G)=>{for(let nt of[0,1]){let at=(nt?1:-1)*(.375+ro[G]*.66);jt[G].vis?p.makeScale(.745,2.11,.035).setPosition(L+at,j+1.055,Y-nt*.001-U*ro[G]*.03):p.makeScale(0,0,0),ra.setMatrixAt(G*2+nt,p)}}),ra.instanceMatrix.needsUpdate=!0,An=Math.max(An,1))}let Is=null,ur=null,Qp=u=>[...new Set(Ct.filter(_=>_.id===u).map(_=>_.l))].sort((_,p)=>_-p),Dr=document.createElement("div");Dr.style.cssText="position:absolute;inset:0;background:#0d1211;opacity:0;transition:opacity .3s;pointer-events:none;display:grid;place-items:center;color:#ffd24a;font:800 44px system-ui,sans-serif",e.parentNode.append(Dr);function jp(){let u=null,_=1.15;if(pn==="in"&&!xi&&!Is){for(let p of Ct)if(p.l===it.l){let w=Math.hypot(p.x-it.x,p.z-it.z);w<_&&(_=w,u=p)}}((u&&u.id)!==(ur&&ur.id)||u&&ur&&u.l!==ur.l)&&(ur=u,i.onHop&&i.onHop(u?{k:u.k,name:u.name,id:u.id,at:u.l,to:Qp(u.id).filter(p=>p!==u.l&&!gs.has(p))}:null))}function bf(u,_,p,w){if(Is||xi||pn!=="in")return!1;let P=p||Ct.filter(j=>j.id===u&&j.l===it.l).sort((j,Y)=>Math.hypot(j.x-it.x,j.z-it.z)-Math.hypot(Y.x-it.x,Y.z-it.z))[0],L=P&&(w&&Ct.find(j=>j.id===u&&j.l===_&&Math.hypot(j.x-c(w[0]),j.z-h(w[1]))<.5)||Ct.find(j=>j.id===u&&j.l===_&&j.side===P.side&&fr(_,j.x,j.z)&&oa(_,j.x,j.z)[2]<.1)||Ct.find(j=>j.id===u&&j.l===_&&fr(_,j.x,j.z)));return L?(_i=null,bi=null,kn[0]=kn[1]=0,Is={a:P,b:L,t:0,dur:P.k==="lift"?1.5+Math.abs(_-P.l)*.35:Math.abs(_-P.l)*3,x:it.x,z:it.z,yaw:it.yaw},ur=null,i.onHop&&i.onHop(null),!0):!1}function t0(u){let _=Is;_.t+=u;let p=oi(_.t/_.dur,0,1);if(_.a.k==="lift"){Dr.style.opacity=_.t>.35&&_.t<_.dur-.1?1:0;let w=_.b.l>_.a.l?"\u25B2 ":"\u25BC ";Dr.textContent=w+t.levels[Math.round(_.a.l+(_.b.l-_.a.l)*oi((_.t-.5)/Math.max(.1,_.dur-.9),0,1))].name;let P=Math.min(1,_.t/.6);p<1&&(it.x=_.x+(_.a.cx-_.x)*P*.5,it.z=_.z+(_.a.cz-_.z)*P*.5)}else{let w=Math.abs(_.b.l-_.a.l)*Math.PI*2,P=_.b.l>_.a.l?1:-1,L=_.a.a+P*w*p,j=.62,Y=Math.min(1,_.t/.5,(_.dur-_.t)/.4+.001),U=_.a.cx+Math.cos(L)*(j+(1-Y)*.8),G=_.a.cz+Math.sin(L)*(j+(1-Y)*.8);it.x=U,it.z=G,it.y=g[_.a.l]+(g[_.b.l]-g[_.a.l])*p;let nt=Math.atan2(- -Math.sin(L)*P,-Math.cos(L)*P)-it.yaw;nt=Math.atan2(Math.sin(nt),Math.cos(nt)),it.yaw+=nt*(1-Math.exp(-u*6)),oo=it.yaw,la+=u*5}p>=1&&(it.l=_.b.l,it.x=_.b.x,it.z=_.b.z,it.y=g[it.l],it.yaw=_.a.k==="lift"?_.b.side>0?Math.PI:0:Math.atan2(-Math.cos(_.b.a),-Math.sin(_.b.a)),Dr.style.opacity=0,Is=null,ur=_.b,i.onLevel(it.l),xl=0,vl(),xs()),An=2}let Ls=null,En=null,Bh=(()=>{let u=document.createElement("canvas");u.width=64,u.height=64;let _=u.getContext("2d");_.fillStyle="#1f6fe0",_.fillRect(0,0,64,64),_.fillStyle="#fff",_.beginPath(),_.moveTo(14,18),_.lineTo(34,32),_.lineTo(14,46),_.lineTo(24,46),_.lineTo(44,32),_.lineTo(24,18),_.closePath(),_.fill();let p=new ki(u);return p.wrapS=Gr,p.colorSpace=ti,p.anisotropy=4,p})();function e0(u){if(Ls&&(O.remove(Ls),Ls.traverse(L=>L.geometry&&L.geometry.dispose()),Ls=null),An=3,!u)return;Ls=new ei;let _=new di({map:Bh,toneMapped:!1,transparent:!0,opacity:.93,side:Ti,depthWrite:!1}),p=.24,w=0,P=(L,j,Y=Be(0,1,0))=>{let U=new We;for(let nt=1;nt<L.length;nt++){let at=L[nt-1],yt=L[nt],wt=yt[0]-at[0],Vt=yt[2]-at[2],ut=Math.hypot(wt,Vt,yt[1]-at[1]);if(ut<.02)continue;let Ut=Math.hypot(wt,Vt)||1,mt=-Vt/Ut*p,Ht=wt/Ut*p,Me=nt<L.length-1?.12:0,T=nt>1?.12:0,Gt=wt/ut,zt=(yt[1]-at[1])/ut,ht=Vt/ut,Mt=[at[0]-Gt*T,at[1]-zt*T,at[2]-ht*T],St=[yt[0]+Gt*Me,yt[1]+zt*Me,yt[2]+ht*Me],lt=w/.8,me=(w+ut)/.8;U.quad([Mt[0]-mt,Mt[1],Mt[2]-Ht],[St[0]-mt,St[1],St[2]-Ht],[St[0]+mt,St[1],St[2]+Ht],[Mt[0]+mt,Mt[1],Mt[2]+Ht],[0,1,0],Xe,[[lt,1],[me,1],[me,0],[lt,0]]),w+=ut}let G=U.mesh(_,!1,!1);G&&(G.renderOrder=5,G.lv=j,Ls.add(G))};for(let L of u.legs)if(L.k==="walk"){let j=g[L.l]+.11,Y=[];for(let U=0;U<L.pts.length;U+=2)Y.push([c(L.pts[U]),j,h(L.pts[U+1])]);P(Y,[L.l])}else if(L.k==="esc"){let j=g[L.from]+.2,Y=g[L.to]+.2,U=[c(L.a[0]),h(L.a[1])],G=[c(L.b[0]),h(L.b[1])],nt=Math.hypot(G[0]-U[0],G[1]-U[1])||1,at=ut=>[U[0]+(G[0]-U[0])*ut,U[1]+(G[1]-U[1])*ut],yt=1/nt,wt=at(yt),Vt=at(1-yt);P([[U[0],j,U[1]],[wt[0],j,wt[1]],[Vt[0],Y,Vt[1]],[G[0],Y,G[1]]],[L.from,L.to])}else{let j=new Qn(new Mr(.16,.16,Math.abs(g[L.to]-g[L.from]),12),new di({color:"#1f6fe0",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1})),Y=Ct.find(U=>Math.hypot(U.x-c(L.a[0]),U.z-h(L.a[1]))<1)||{cx:c(L.a[0]),cz:h(L.a[1])};j.position.set(Y.cx,(g[L.to]+g[L.from])/2,Y.cz),j.lv=[L.from,L.to],Ls.add(j)}O.add(Ls)}function wf(u){if(!Ls)return;Bh.offset.x=(Bh.offset.x-u*1.1)%1;let _=pn==="in";for(let p of Ls.children)p.visible=p.lv.some(w=>!gs.has(w)&&(_?Math.abs(w-it.l)<2:hi==null||w===hi)),p.material.depthTest=_;An=Math.max(An,1)}function n0(u){if(Is||xi)return null;let _=En.legs[En.i];if(!_)return En=null,i.onGuide&&i.onGuide(!1),null;if(_.k==="walk"){if(it.l!==_.l)return En=null,i.onGuide&&i.onGuide(!1),null;let w=[c(_.pts[En.j*2]),h(_.pts[En.j*2+1])],P=w[0]-it.x,L=w[1]-it.z,j=Math.hypot(P,L),Y=En.j>=_.pts.length/2-1;if(j<(Y?.3:.55))return Y?(En.i++,En.j=0):En.j++,En.stuck=0,[0,0,1];let U=En.i*1e4+En.j;if(En.best=Math.min(En.last!==U?1e9:En.best,j),En.last!==U&&(En.last=U,En.stuck=0),(j>En.best+.01||Math.hypot(kn[0],kn[1])<.3)&&(En.stuck+=u),En.stuck>5)return En=null,i.onGuide&&i.onGuide(!1,!0),null;let G=Y?Math.min(2.6,j*3+.5):2.6;return[P/j*G,L/j*G]}if(_.k==="esc"){let w=pe.find(P=>{let L=_.to>_.from?P.lo:P.hi;return P.f===Math.min(_.from,_.to)&&P.t===Math.max(_.from,_.to)&&Math.hypot(L[0]-c(_.a[0]),L[1]-h(_.a[1]))<1});return w?(En.i++,En.j=0,xi={e:w,up:_.to>_.from,t:0,dur:(w.run+2)/2.4},null):Tf(_)}let p=Ct.filter(w=>w.l===it.l&&Math.hypot(w.x-c(_.a[0]),w.z-h(_.a[1]))<1.2)[0];return!p||!bf(p.id,_.to,p,_.b)?Tf(_):(En.i++,En.j=0,null)}function Tf(u){return En.i++,En.j=0,[it.x,it.z]=[c(u.b[0]),h(u.b[1])],it.l=u.to,it.y=g[u.to],i.onLevel(it.l),xs(),null}let i0=n?Ge[0][0][0]:null,ml=(u,_)=>n&&Math.hypot(u,_)<330&&!Ki(i0,d(u),m(_)),fr=(u,_,p)=>Qt(u,d(_),m(p))||u===0&&ml(_,p),ao=(u,_,p,w,P,L=.28)=>{let j=w-_,Y=P-p,U=Math.hypot(j,Y)||1,G=w+j/U*L,nt=P+Y/U*L;for(let at of Rf(u,_,p)[0]){let yt=at[2]-at[0],wt=at[3]-at[1],Vt=G-_,ut=nt-p,Ut=Vt*wt-ut*yt;if(Math.abs(Ut)<1e-9)continue;let mt=((at[0]-_)*wt-(at[1]-p)*yt)/Ut,Ht=((at[0]-_)*ut-(at[1]-p)*Vt)/Ut;if(mt>=0&&mt<=1&&Ht>=-.01&&Ht<=1.01)return!0}return!1},dr=.27,aa=4,Af=t.levels.map(()=>null),Ef=(u,_)=>(u+500)*1e3+_+500;function Rf(u,_,p){let w=Af[u];if(!w){w=Af[u]=new Map;let P=(L,j,Y,U,G,nt)=>{for(let at=Math.floor((Math.min(L,Y)-nt)/aa);at<=Math.floor((Math.max(L,Y)+nt)/aa);at++)for(let yt=Math.floor((Math.min(j,U)-nt)/aa);yt<=Math.floor((Math.max(j,U)+nt)/aa);yt++){let wt=Ef(at,yt),Vt=w.get(wt);Vt||w.set(wt,Vt=[[],[]]),Vt[G.length===4?0:1].push(G)}};for(let L of u===0?Pe[0].concat(Zi):Pe[u])P(L[0],L[1],L[2],L[3],L,.5);for(let L of Lt[u])P(L[0],L[1],L[0],L[1],L,L[2]+.5)}return w.get(Ef(Math.floor(_/aa),Math.floor(p/aa)))||[[],[]]}function oa(u,_,p){let w=0;for(let P=0;P<4;P++){let[L,j]=Rf(u,_,p),Y=!1;for(let U of L){let G=U[2]-U[0],nt=U[3]-U[1],at=oi(((_-U[0])*G+(p-U[1])*nt)/(G*G+nt*nt||1),0,1),yt=_-U[0]-G*at,wt=p-U[1]-nt*at,Vt=Math.hypot(yt,wt);Vt<dr&&Vt>1e-6&&(_+=yt/Vt*(dr-Vt),p+=wt/Vt*(dr-Vt),w=Math.max(w,dr-Vt),Y=!0)}for(let U of j){let G=_-U[0],nt=p-U[1],at=Math.hypot(G,nt)||1e-6;at<U[2]+dr&&(_+=G/at*(U[2]+dr-at),p+=nt/at*(U[2]+dr-at),w=Math.max(w,U[2]+dr-at),Y=!0)}if(!Y)break}return[_,p,w]}function gl(u,_,p){for(let w=0;w<60;w+=.5)for(let P=0;P<(w?16:1);P++){let L=P*Math.PI/8,j=_+Math.cos(L)*w,Y=p+Math.sin(L)*w;if(fr(u,j,Y)&&!se(u,j,Y,.1)&&oa(u,j,Y)[2]<.02&&(w>12||nn(j,Y,1.5).filter(U=>fr(u,U[0],U[1])&&!ao(u,j,Y,U[0],U[1])&&oa(u,U[0],U[1])[2]<.1).length>3))return[j,Y]}return[_,p]}let Ds=[0,0],_s=new Set,kn=[0,0],Vi=[0,0],xl=0,la=0,_i=null,_l=0,yl=!1,bi=null,oo=0,Cf=1;try{matchMedia("(prefers-reduced-motion: reduce)").matches&&(Cf=0)}catch{}let Ks=new Qn(new qo(.28,.42,28),new di({color:"#12a07a",transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));Ks.rotation.x=-Math.PI/2,Ks.visible=!1,Ks.renderOrder=6,O.add(Ks);function Pf(u){if(!ls.size&&Math.abs(Vi[0])+Math.abs(Vi[1])>.002){it.yaw+=Vi[0]*u,it.pitch=oi(it.pitch+Vi[1]*u,-1.2,1.2);let T=Math.exp(-u*7);Vi[0]*=T,Vi[1]*=T,An=2}if(Is)return t0(u);jp();let _=En?n0(u):null;if(Is)return;if(xi){xi.t+=u/xi.dur;let T=Math.min(1,xi.t),Gt=xi.e,zt=xi.up?T:1-T,ht=[Gt.lo[0]+(Gt.hi[0]-Gt.lo[0])*zt,Gt.lo[1]+(Gt.hi[1]-Gt.lo[1])*zt],Mt=Gt.run+2,St=oi((zt*Mt-1)/Gt.run,0,1),lt=1-Math.exp(-u*8);if(it.x+=(ht[0]-it.x)*(T>.1?1:lt),it.z+=(ht[1]-it.z)*(T>.1?1:lt),it.y=g[Gt.f]+Gt.rise*St,kn[0]=kn[1]=0,T>=1){it.l=xi.up?Gt.t:Gt.f,it.y=g[it.l];let me=xi.up?1:-1;[it.x,it.z]=gl(it.l,it.x+Gt.dx*me*1.1,it.z+Gt.dz*me*1.1),kn[0]=Gt.dx*me*1.5,kn[1]=Gt.dz*me*1.5,xi=null,i.onLevel(it.l),xl=0,vl()}An=2;return}if(bi){let T=1-Math.exp(-u*2.2),Gt=bi[0]-it.x,zt=bi[1]-it.z,ht=Math.hypot(Gt,zt);if(ht>.03&&(it.x+=Gt*T,it.z+=zt*T,la+=ht*T*2.1,oo=Math.atan2(-Gt,-zt),An=2),bi[2]!=null){let Mt=bi[2]-it.yaw;Mt=Math.atan2(Math.sin(Mt),Math.cos(Mt)),Math.abs(Mt)>.004&&(it.yaw+=Mt*T,An=2)}it.y+=((ml(it.x,it.z)?0:g[it.l])-it.y)*T}let p=Ds[0],w=Ds[1];(_s.has("a")||_s.has("arrowleft"))&&(p-=1),(_s.has("d")||_s.has("arrowright"))&&(p+=1),(_s.has("w")||_s.has("arrowup"))&&(w-=1),(_s.has("s")||_s.has("arrowdown"))&&(w+=1);let P=Math.hypot(p,w);P>1&&(p/=P,w/=P,P=1),P<.1&&(p=w=P=0),P&&(_i=null,En&&(En=null,i.onGuide&&i.onGuide(!1)),bi&&(bi=null,i.onSteer()));let L=P?(P<.92?.5+2.7*P*P:4.9)/P:0,j=Math.cos(it.yaw),Y=Math.sin(it.yaw),U=(p*j+w*Y)*L,G=(-p*Y+w*j)*L;if(_i){let T=_i[0]-it.x,Gt=_i[1]-it.z,zt=Math.hypot(T,Gt);if(zt<.25)_i=null;else{let ht=Math.min(3.2,zt*2.5+.4);U=T/zt*ht,G=Gt/zt*ht}}if(_&&En&&!P){if(_.length<3){U=_[0],G=_[1];let T=Math.atan2(-U,-G)-it.yaw;T=Math.atan2(Math.sin(T),Math.cos(T)),it.yaw+=T*(1-Math.exp(-u*3)),it.pitch+=(-.06-it.pitch)*(1-Math.exp(-u*2))}else U=kn[0],G=kn[1];An=2}let nt=1-Math.exp(-u*(P||_i||_?9:13));kn[0]+=(U-kn[0])*nt,kn[1]+=(G-kn[1])*nt;let at=Math.hypot(kn[0],kn[1]);if(at<.03&&(kn[0]=kn[1]=0,!P&&!_i&&!_)){Ks.visible=!1;return}ha=performance.now();let yt=Math.max(1,Math.ceil(at*u/.12)),wt=it.x,Vt=it.z,ut=(T,Gt)=>fr(it.l,T,Gt);for(let T=0;T<yt;T++){let Gt=kn[0]*u/yt,zt=kn[1]*u/yt,ht=!1;for(let[Mt,St]of[[Gt,zt],[Gt,0],[0,zt]]){if(Math.abs(Mt)+Math.abs(St)<1e-7)continue;let[lt,me]=oa(it.l,it.x+Mt,it.z+St);if(ut(lt,me)&&Math.hypot(lt-it.x,me-it.z)<.6&&!ao(it.l,it.x,it.z,lt,me,0)){it.x=lt,it.z=me,ht=!0;break}}if(!ht)break}let Ut=Math.hypot(it.x-wt,it.z-Vt);if(u>0&&Ut<at*u*.5){let T=Math.max(.25,Ut/(at*u||1));kn[0]*=T,kn[1]*=T}_i&&Ut<.15*at*u?(_l+=u,_l>.5&&(_i=null)):_l=0,la+=Ut*2.1;let mt=it.l===0&&ml(it.x,it.z)?-.05:g[it.l];if(it.y+=(mt-it.y)*(1-Math.exp(-u*10)),Ut>1e-4){let T=Math.atan2(-kn[0],-kn[1])-oo;T=Math.atan2(Math.sin(T),Math.cos(T)),oo+=T*(1-Math.exp(-u*10)),vl()}Ks.visible=!!_i,_i&&Ks.position.set(_i[0],g[it.l]+.07,_i[1]),An=2;let Ht=it.x-wt,Me=it.z-Vt;if(at=Ut,!En)for(let T of pe){if(gs.has(T.f)||gs.has(T.t))continue;let Gt=it.l===T.f,zt=it.l===T.t;if(!Gt&&!zt)continue;let ht=Gt?T.lo:T.hi,Mt=Math.hypot(ht[0]-it.x,ht[1]-it.z),St=(Gt?1:-1)*(Ht*T.dx+Me*T.dz)/(at||1);if(Mt<.95&&St>.5){_i=null,Ks.visible=!1,xi={e:T,up:Gt,t:0,dur:(T.run+2)/2.4};break}}}function vl(){let u=Date.now();u-xl>350&&(xl=u,i.onMove(it.l,d(it.x),m(it.z)))}let ls=new Map,Ml=0,ca=null,If=0,pi=document.createElement("div");pi.style.cssText="position:fixed;right:22px;width:112px;height:112px;border-radius:50%;background:#ffffff40;border:2px solid #ffffffb0;touch-action:none;z-index:2;display:none",pi.innerHTML='<i style="position:absolute;left:32px;top:32px;width:44px;height:44px;border-radius:50%;background:#fffffff0;box-shadow:0 1px 6px #0005"></i>',pi.setAttribute("aria-label","Walk"),e.parentNode.insertBefore(pi,e.nextSibling);let Lf=u=>{let _=pi.getBoundingClientRect(),p=(u.clientX-_.left-56)/40,w=(u.clientY-_.top-56)/40,P=Math.hypot(p,w);P>1&&(p/=P,w/=P),Ds[0]=p,Ds[1]=w,pi.firstChild.style.transform=`translate(${p*34}px,${w*34}px)`};pi.onpointerdown=u=>{try{pi.setPointerCapture(u.pointerId)}catch{}pi.on=1,Lf(u)},pi.onpointermove=u=>pi.on&&Lf(u),pi.onpointerup=pi.onpointercancel=()=>{pi.on=0,Ds[0]=Ds[1]=0,pi.firstChild.style.transform=""};let Sl=u=>{if(pn!=="in"||/INPUT/.test(u.target.tagName))return;let _=u.key.toLowerCase();/^(w|a|s|d|arrow(up|down|left|right))$/.test(_)&&(u.type==="keydown"?_s.add(_):_s.delete(_),u.preventDefault())};addEventListener("keydown",Sl),addEventListener("keyup",Sl);let Df=(u,_,p)=>{let w=new Zt(u/ia*2-1,1-_/$s*2),P=new Wa;return P.setFromCamera(w,I),P.ray.intersectPlane(new es(Be(0,1,0),-p),Be(0,0,0))};e.onpointerdown=u=>{try{e.setPointerCapture(u.pointerId)}catch{}if(ls.set(u.pointerId,[u.clientX,u.clientY]),ls.size===1)Ml=0,If=Date.now();else{Ml=99;let[_,p]=[...ls.values()];ca=[Math.hypot(_[0]-p[0],_[1]-p[1]),Math.atan2(p[1]-_[1],p[0]-_[0])]}},e.onpointermove=u=>{ha=performance.now();let _=ls.get(u.pointerId);if(!_)return;let p=u.clientX-_[0],w=u.clientY-_[1];if(_[0]=u.clientX,_[1]=u.clientY,Ml+=Math.abs(p)+Math.abs(w),An=2,pn==="in"){if(ls.size===1){let P=performance.now(),L=Math.max(8,P-(Vi.t||0))/1e3;Vi.t=P;let j=p*.0046,Y=w*.004;it.yaw+=j,it.pitch=oi(it.pitch+Y,-1.2,1.2),Vi[0]=Vi[0]*.6+oi(j/L,-5,5)*.4,Vi[1]=Vi[1]*.6+oi(Y/L,-4,4)*.4,bi&&(bi[2]=null)}return}if(ls.size===1&&!(u.buttons&2))Zn.yaw-=p*.0075,Zn.pitch+=w*.006;else{let P=Zn.d/$s*.85/Math.max(1,ls.size),L=Math.cos(Hn.yaw),j=Math.sin(Hn.yaw);if(Zn.x-=(p*L+w*j)*P,Zn.z-=(-p*j+w*L)*P,ls.size===2&&ca){let[Y,U]=[...ls.values()],G=Math.hypot(Y[0]-U[0],Y[1]-U[1]),nt=Math.atan2(U[1]-Y[1],U[0]-Y[0]);Zn.d*=ca[0]/Math.max(20,G);let at=nt-ca[1];at>Math.PI&&(at-=Math.PI*2),at<-Math.PI&&(at+=Math.PI*2),Zn.yaw+=at,ca=[G,nt]}}so()},e.onpointerup=e.onpointercancel=u=>{if(!ls.delete(u.pointerId)||(ca=null,performance.now()-(Vi.t||0)>60&&(Vi[0]=Vi[1]=0),u.type==="pointercancel"||Ml>9||ls.size||Date.now()-If>600))return;let _=e.getBoundingClientRect();s0(u.clientX-_.left,u.clientY-_.top)},e.oncontextmenu=u=>u.preventDefault(),e.onwheel=u=>{u.preventDefault(),pn==="out"&&(Zn.d*=Math.exp(u.deltaY*.0012),so(),An=2)};function s0(u,_){let p=null,w=34;for(let[nt,at]of sa)if(at.s.visible){let yt=at.s.position.clone().add(Be(0,at.s.scale.y*.28,0)).project(I);if(yt.z>1)continue;let wt=Math.hypot((yt.x+1)/2*ia-u,(1-yt.y)/2*$s-_);wt<w&&(w=wt,p=nt)}if(p)return i.onPerson(p);if(pn==="in"&&!xi){let nt=Df(u,_,g[it.l]);if(nt&&Math.hypot(nt.x-it.x,nt.z-it.z)<22&&fr(it.l,nt.x,nt.z)&&I.getWorldDirection(Be(0,0,0)).dot(nt.clone().sub(I.position))>0){let[at,yt]=oa(it.l,nt.x,nt.z);if(!ao(it.l,it.x,it.z,at,yt,0)){bi&&(bi=null,i.onSteer()),_i=[at,yt],_l=0,ha=performance.now();return}}}if(pn==="out"&&hi!=null){let nt=Df(u,_,g[hi]);if(!nt)return;let at=d(nt.x),yt=m(nt.z),wt=Tt(hi,at,yt);return at<0||yt<0||at>1e3||yt>r?void 0:i.onTap(hi,at,yt,wt?wt.r:null,!0)}let P=new Wa;P.setFromCamera(new Zt(u/ia*2-1,1-_/$s*2),I);let L=[];we.forEach((nt,at)=>{nt.visible&&nt.traverseVisible(yt=>{yt.isMesh&&!yt.isInstancedMesh&&(yt.lvl=at,L.push(yt))})});let j=P.intersectObjects(L,!1)[0];if(!j)return;let Y=j.object.lvl,U=j.point.clone().addScaledVector(P.ray.direction,.4),G=Tt(Y,d(U.x),m(U.z));i.onTap(Y,d(U.x),m(U.z),G?G.r:null,!1)}let ha=0,bl=0,zh=0,Nf=0,wl=0,Tl=0,Uf=!1,r0=()=>pn==="in"||Hn.d<75;function kh(){if(pn==="in"&&(pi.style.display="block"),Zp(),Mf(),Lr.visible=!!Ir&&(pn==="in"||hi==null||Ir[0]<=hi),Lr.visible){let u=Be(c(Ir[1]),g[Ir[0]]+(pn==="in"?2.6:3),h(Ir[2])),_=Math.max(1,I.position.distanceTo(u)*.035);Lr.position.copy(u),Lr.scale.setScalar(_)}y.render(O,I)}function Ff(u){if(yf||(requestAnimationFrame(Ff),Uf))return;let _=Math.min(.1,(u-Nf)/1e3||0);if(Nf=u,!document.hidden){for(let p in Zn){let w=Zn[p]-Hn[p];Math.abs(w)>8e-4&&(Hn[p]+=w*Math.min(1,_*11),An=Math.max(An,1))}pn==="in"&&Pf(_),Js&&Js.tick(_),Sf(_),wf(_),ii&&u-ha<25e3&&(pn==="in"?it.l<3||!0:Hn.d<420)&&(bl+=_,bl>.03&&(ii(Math.min(.1,bl)),bl=0,An=Math.max(An,1))),Mf(),r0()&&pe.some(p=>p.g.visible)&&(zh+=_,Cn(zh),An=Math.max(An,1)),An>0&&(An--,kh(),Tl++,Tl>20&&(wl=wl*.95+_*.05,wl>.045&&N>1&&Tl>60&&(N=Math.max(1,N-.5),y.setPixelRatio(N),y.setSize(ia,$s,!0),Tl=0,wl=0)))}}function a0(u){Yp=u,k.intensity=u?.9:2.9,k.color.set(u?"#9db8ff":"#fff1d8"),st.intensity=u?1.25:2.05,st.color.set(u?"#5b76b5":"#dcecff"),st.groundColor.set(u?"#5a4a35":"#c9c0ae"),D.uniforms.a.value.set(u?"#050a1a":"#3f86cf"),D.uniforms.b.value.set(u?"#1d2b4a":"#dcebf3"),O.fog.color.set(u?"#1d2b4a":"#dcebf3"),gt.wk.value=u?1.5:.5,D.uniforms.cl.value=u?.12:1,xt.glass.emissive.set(u?"#c08a3a":"#000"),xt.sky2&&xt.sky2.color.set(u?"#1b2740":"#fff"),Kn.color.set(u?"#ffe2a0":"#f3f0e4"),An=3}let Gh={resize:$p,setNight:a0,render:kh,people:()=>{An=2},steps:Cn,hold:u=>{Uf=u},cam:()=>({...Hn,mode:pn,lv:hi,eye:{...it},ride:!!xi}),info:()=>y.info.render,heavy(){let u=[];return O.traverse(_=>{if(_.isMesh){let p=_.geometry,w=(p.index?p.index.count:p.attributes.position.count)/3*(_.isInstancedMesh?_.count:1);u.push([Math.round(w/1e3),_.count||0,_.parent.type+we.indexOf(_.parent),_.material.color&&_.material.color.getHexString()])}}),u.sort((_,p)=>p[0]-_[0]).slice(0,22)},drive:u=>ii&&ii(u),snap(){Object.assign(Hn,Zn)},view(u){yl=u,An=3},get third(){return yl},clear:(u,_,p)=>oa(u,c(_),h(p)),solids:()=>({sol:At,obs:Lt,walls:Pe,TR:dn,LIFTS:xe,PAVS:qt,ESC:pe}),glide(u,_,p,w){pn==="in"&&(u!==it.l&&(it.l=u,it.y=g[u],xs()),bi=[c(_),h(p),w],_i=null,xi=null,Math.hypot(bi[0]-it.x,bi[1]-it.z)>25&&(it.x=bi[0],it.z=bi[1]),ha=performance.now(),An=2)},face(u,_){it.yaw=u,it.pitch=_||0,An=2},orbit(u){Object.assign(Zn,u),so(),An=2},push(u,_){Ds[0]=u,Ds[1]=_},tick:Pf,route:e0,hop:(u,_)=>bf(u,_),get crowd(){return!!Js&&Js.on},set crowd(u){Js&&(Js.on=u,Js.tick(0))},crowdTick:u=>{Js&&Js.tick(u),Sf(u,!0),wf(u)},guide(u){if(!u){En=null;return}let _=u.legs[0];Gh.enter(_.l!=null?_.l:_.from,..._.pts||_.a),it.x=c((_.pts||_.a)[0]),it.z=h((_.pts||_.a)[1]),_.pts&&_.pts.length>2&&(it.yaw=Math.atan2(-(_.pts[2]-_.pts[0]),-(_.pts[3]-_.pts[1]))),En={legs:u.legs,i:0,j:0,stuck:0},i.onGuide&&i.onGuide(!0)},get guiding(){return!!En},where:()=>[d(it.x),m(it.z),it.l],nav(u){let _=Math.ceil(1e3/u),p=Math.ceil(r/u),w=[];for(let G=0;G<x;G++){let nt=new Uint8Array(_*p);for(let wt=0;wt<nt.length;wt++){let Vt=(wt%_+.5)*u,ut=((wt/_|0)+.5)*u;nt[wt]=Qt(G,Vt,ut)?1:0}let at=.3,yt=(wt,Vt,ut,Ut,mt)=>{for(let Ht=Math.max(0,Math.floor(m(Vt)/u));Ht<=Math.min(p-1,m(Ut)/u);Ht++)for(let Me=Math.max(0,Math.floor(d(wt)/u));Me<=Math.min(_-1,d(ut)/u);Me++)mt(c((Me+.5)*u),h((Ht+.5)*u))<at&&(nt[Ht*_+Me]=0)};for(let wt of Pe[G])yt(Math.min(wt[0],wt[2])-at,Math.min(wt[1],wt[3])-at,Math.max(wt[0],wt[2])+at,Math.max(wt[1],wt[3])+at,(Vt,ut)=>pt(Vt,ut,wt));for(let wt of Lt[G])yt(wt[0]-wt[2]-at,wt[1]-wt[2]-at,wt[0]+wt[2]+at,wt[1]+wt[2]+at,(Vt,ut)=>Math.hypot(Vt-wt[0],ut-wt[1])-wt[2]);for(let wt of pe)(G===wt.f||G===wt.t)&&yt(wt.x-wt.run/2-1,wt.z-wt.run/2-1,wt.x+wt.run/2+1,wt.z+wt.run/2+1,(Vt,ut)=>{let Ut=Math.abs((Vt-wt.x)*wt.dx+(ut-wt.z)*wt.dz)-wt.run/2-.3,mt=Math.abs(-(Vt-wt.x)*wt.dz+(ut-wt.z)*wt.dx)-wt.w/2-.15;return Ut<0&&mt<0?0:9});w.push(nt)}let P=[],L=[],j=(G,nt,at,yt)=>P.push([G,Math.round(d(nt)*10)/10,Math.round(m(at)*10)/10,yt]);pe.forEach(G=>{let nt=L.push(["esc",G.belt?"Travelator":"Escalator",Math.round((Math.hypot(G.run,G.rise)+1.5)/(G.belt?.9:.5))])-1;j(G.f,G.lo[0],G.lo[1],nt),j(G.t,G.hi[0],G.hi[1],nt)});let Y=new Map;Ct.forEach(G=>{Y.has(G.id)||Y.set(G.id,L.push([G.k,G.name,G.k==="lift"?0:14])-1),j(G.l,G.x,G.z,Y.get(G.id))});let U=ge.map((G,nt)=>G.map(at=>{if(at.pav){if(nt>2){let mt=Ct.find(Ht=>Ht.l===nt&&Math.hypot(Ht.cx-c(at.x),Ht.cz-h(at.y))<1.5);return mt?[d(mt.x),m(mt.z)]:0}return[at.x,at.y]}if(!(at.door>=0))return 0;let yt=at.p,wt=yt.length/2,Vt=at.door*2,ut=(at.door+1)%wt*2,Ut=Math.hypot(yt[ut]-yt[Vt],yt[ut+1]-yt[Vt+1])||1;return[(yt[Vt]+yt[ut])/2-(yt[ut+1]-yt[Vt+1])/Ut*3.5,(yt[Vt+1]+yt[ut+1])/2+(yt[ut]-yt[Vt])/Ut*3.5]}));return{c:u,w:_,h:p,lev:w,nodes:P,links:L,doors:U}},hide(u){gs.clear(),u.forEach(_=>gs.add(_)),xs()},level(u){hi=u,pn==="in"?u!=null&&u!==it.l&&(xi=null,Is=null,En=null,Dr.style.opacity=0,_i=null,kn[0]=kn[1]=0,[it.x,it.z]=gl(u,it.x,it.z),it.l=u,it.y=g[u],vl()):u!=null&&(Zn.y=g[u],Zn.pitch<.85&&(Zn.pitch=1),Zn.d=Math.min(Zn.d,ct*1.15/Math.min(1,I.aspect*1.15))),xs()},whole(){hi=null,pn==="in"&&Gh.leave(),Object.assign(Zn,na()),xs()},zoom(u){pn==="out"?(Zn.d/=u,so()):I.fov/=u,An=2},goTo(u,_,p){if(Ir=[u,_,p],pn==="in"){let[w,P]=gl(u,c(_),h(p));it.x=w,it.z=P,it.l=u,it.y=g[u],xi=null,xs();return}hi=u,Object.assign(Zn,{x:c(_),y:g[u],z:h(p),d:34,pitch:.95}),so(),xs()},mark(u){Ir=u,An=2},enter(u,_,p){let w=Tt(u,_,p),P=c(_),L=h(p);if([P,L]=gl(u,P,L),Object.assign(it,{x:P,z:L,l:u,y:g[u],pitch:-.02}),!(w&&w.door>=0)){let j=0;for(let Y=0;Y<16;Y++){let U=Y*Math.PI/8,G=0;for(;G<30&&fr(u,P-Math.sin(U)*G,L-Math.cos(U)*G)&&!ao(u,P,L,P-Math.sin(U)*G,L-Math.cos(U)*G);)G+=1.5;G>j&&(j=G,it.yaw=U)}}pn="in",_i=bi=null,kn[0]=kn[1]=0,pi.style.display="block",pi.style.top=$s-142+"px",xi=null,xs()},leave(){pn="out",Is=null,En=null,ur=null,Dr.style.opacity=0,i.onHop&&i.onHop(null),Ks.visible=!1,bi=_i=null,pi.style.display="none",_s.clear(),Ds[0]=Ds[1]=0,Object.assign(Zn,{x:it.x,z:it.z,y:g[it.l],d:60,pitch:.9,yaw:it.yaw}),Object.assign(Hn,{x:it.x,z:it.z,y:g[it.l],d:12}),hi=it.l,xs()},get in(){return pn==="in"},get lvl(){return pn==="in"?it.l:hi},close(){yf=!0,removeEventListener("keydown",Sl),removeEventListener("keyup",Sl),pi.remove(),O.traverse(u=>{u.geometry&&u.geometry.dispose(),u.material&&[].concat(u.material).forEach(_=>{_.map&&_.map.dispose(),_.dispose()})}),Nt.dispose(),y.dispose(),y.forceContextLoss()}};return ha=performance.now(),xs(),requestAnimationFrame(Ff),Gh}return f0(xy);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
