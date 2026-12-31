(()=>{var Au=0,Xc=1,Pu=2;var ca=1,Xo=2,nr=3,Kn=0,jt=1,Ut=2,Hn=0,ir=1,Zc=2,Kc=3,Yc=4,Gu=5;var ls=100,Qu=101,Cu=102,Ou=103,Nu=104,Hu=200,zu=201,qu=202,Uu=203,el=204,tl=205,Du=206,Vu=207,Bu=208,$u=209,Ju=210,ju=211,ku=212,Wu=213,Xu=214,vo=0,_o=1,So=2,Qs=3,To=4,Fo=5,bo=6,Mo=7,Zo=0,Zu=1,Ku=2,Yn=0,la=1,ha=2,ua=3,da=4,fa=5,pa=6,ma=7,Qc="attached",Yu="detached",nl=300,Si=301,Oi=302,La=303,ga=304,$n=1e3,vn=1001,Cs=1002,Et=1003,sr=1004;var Ea=1005;var Ht=1006,Ko=1007;var ei=1008;var fn=1009,il=1010,sl=1011,rr=1012,Yo=1013,zn=1014,In=1015,kt=1016,eI=1017,tI=1018,hs=1020,rl=35902,al=35899,ol=1021,Il=1022,Fn=1023,Jn=1026,ti=1027,nI=1028,iI=1029,Ni=1030,sI=1031;var rI=1033,xa=33776,ya=33777,va=33778,_a=33779,aI=35840,oI=35841,II=35842,cI=35843,lI=36196,hI=37492,uI=37496,dI=37488,fI=37489,Sa=37490,pI=37491,mI=37808,LI=37809,gI=37810,EI=37811,xI=37812,yI=37813,vI=37814,_I=37815,SI=37816,TI=37817,FI=37818,bI=37819,MI=37820,RI=37821,wI=36492,AI=36494,PI=36495,GI=36283,QI=36284,Ta=36285,CI=36286;var Ki=2300,Yi=2301,xo=2302,Cc=2303,Oc=2400,Nc=2401,Hc=2402,ed=2500;var cl=0,Fa=1,ar=2,td=3200,ll=3201;var ba=0,nd=1,Ti="",Ft="srgb",sn="srgb-linear",Gr="linear",dt="srgb";var yo=7680;var id=519,sd=512,rd=513,ad=514,hl=515,od=516,Id=517,ul=518,dl=519,fl=35044;var pl="300 es",_n=2e3,Os=2001;function Uf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Df={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Df.Float16Array=Float16Array);function Vf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){let i=Ns("canvas");return i.style.display="block",i}var Oh={},Hs=null;function Qr(...i){let e="THREE."+i.shift();Hs?Hs("log",e,...i):console.log(e,...i)}function ld(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=ld(i);let e="THREE."+i.shift();if(Hs)Hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=ld(i);let e="THREE."+i.shift();if(Hs)Hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Sn(...i){let e=i.join(" ");e in Oh||(Oh[e]=!0,Ce(...i))}function hd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ud={[vo]:vo,[So]:bo,[To]:To,[Qs]:Fo,[_o]:_o,[bo]:So,[Mo]:Mo,[Fo]:Qs},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,Rr=Math.PI/180,es=180/Math.PI;function qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function ml(i,e){return(i%e+e)%e}function Bf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $f(i,e,t){return i!==e?(t-i)/(e-i):0}function wr(i,e,t){return(1-t)*i+t*e}function Jf(i,e,t,n){return wr(i,e,1-Math.exp(-t*n))}function jf(i,e=1){return e-Math.abs(ml(i,e*2)-e)}function kf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zf(i,e){return i+Math.random()*(e-i)}function Kf(i){return i*(.5-Math.random())}function Yf(i){i!==void 0&&(Nh=i);let e=Nh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ep(i){return i*Rr}function tp(i){return i*es}function np(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ip(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ma(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),I=r((e+n)/2),l=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),L=a((n-e)/2);switch(s){case"XYX":i.set(o*l,c*h,c*u,o*I);break;case"YZY":i.set(c*u,o*l,c*h,o*I);break;case"ZXZ":i.set(c*h,c*u,o*l,o*I);break;case"XZX":i.set(o*l,c*L,c*d,o*I);break;case"YXY":i.set(c*d,o*l,c*L,o*I);break;case"ZYZ":i.set(c*L,c*d,o*l,o*I);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function OI(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ll(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=OI(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=OI(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bn={DEG2RAD:Rr,RAD2DEG:es,generateUUID:qn,clamp:et,euclideanModulo:ml,mapLinear:Bf,inverseLerp:$f,lerp:wr,damp:Jf,pingpong:jf,smoothstep:kf,smootherstep:Wf,randInt:Xf,randFloat:Zf,randFloatSpread:Kf,seededRandom:Yf,degToRad:ep,radToDeg:tp,isPowerOfTwo:np,ceilPowerOfTwo:ip,floorPowerOfTwo:Ma,setQuaternionFromProperEuler:sp,normalize:gl,denormalize:Ll},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],I=n[s+1],l=n[s+2],h=n[s+3],u=r[a+0],d=r[a+1],L=r[a+2],E=r[a+3];if(h!==E||c!==u||I!==d||l!==L){let p=c*u+I*d+l*L+h*E;p<0&&(u=-u,d=-d,L=-L,E=-E,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),T=Math.sin(y);m=Math.sin(m*y)/T,o=Math.sin(o*y)/T,c=c*m+u*o,I=I*m+d*o,l=l*m+L*o,h=h*m+E*o}else{c=c*m+u*o,I=I*m+d*o,l=l*m+L*o,h=h*m+E*o;let y=1/Math.sqrt(c*c+I*I+l*l+h*h);c*=y,I*=y,l*=y,h*=y}}e[t]=c,e[t+1]=I,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],I=n[s+2],l=n[s+3],h=r[a],u=r[a+1],d=r[a+2],L=r[a+3];return e[t]=o*L+l*h+c*d-I*u,e[t+1]=c*L+l*u+I*h-o*d,e[t+2]=I*L+l*d+o*u-c*h,e[t+3]=l*L-o*h-c*u-I*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,I=o(n/2),l=o(s/2),h=o(r/2),u=c(n/2),d=c(s/2),L=c(r/2);switch(a){case"XYZ":this._x=u*l*h+I*d*L,this._y=I*d*h-u*l*L,this._z=I*l*L+u*d*h,this._w=I*l*h-u*d*L;break;case"YXZ":this._x=u*l*h+I*d*L,this._y=I*d*h-u*l*L,this._z=I*l*L-u*d*h,this._w=I*l*h+u*d*L;break;case"ZXY":this._x=u*l*h-I*d*L,this._y=I*d*h+u*l*L,this._z=I*l*L+u*d*h,this._w=I*l*h-u*d*L;break;case"ZYX":this._x=u*l*h-I*d*L,this._y=I*d*h+u*l*L,this._z=I*l*L-u*d*h,this._w=I*l*h+u*d*L;break;case"YZX":this._x=u*l*h+I*d*L,this._y=I*d*h+u*l*L,this._z=I*l*L-u*d*h,this._w=I*l*h-u*d*L;break;case"XZY":this._x=u*l*h-I*d*L,this._y=I*d*h-u*l*L,this._z=I*l*L+u*d*h,this._w=I*l*h+u*d*L;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],I=t[2],l=t[6],h=t[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(l-c)*d,this._y=(r-I)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(l-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+I)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-I)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+I)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,I=t._z,l=t._w;return this._x=n*l+a*o+s*I-r*c,this._y=s*l+a*c+r*o-n*I,this._z=r*l+a*I+n*c-s*o,this._w=a*l-n*o-s*c-r*I,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let I=Math.acos(o),l=Math.sin(I);c=Math.sin(c*I)/l,t=Math.sin(t*I)/l,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,I=2*(a*s-o*n),l=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*I+a*h-o*l,this.y=n+c*l+o*I-r*h,this.z=s+c*h+r*l-a*I,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new G,Hh=new Jt,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,I){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,I)}set(e,t,n,s,r,a,o,c,I){let l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=I,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],I=n[1],l=n[4],h=n[7],u=n[2],d=n[5],L=n[8],E=s[0],p=s[3],m=s[6],y=s[1],T=s[4],x=s[7],F=s[2],v=s[5],f=s[8];return r[0]=a*E+o*y+c*F,r[3]=a*p+o*T+c*v,r[6]=a*m+o*x+c*f,r[1]=I*E+l*y+h*F,r[4]=I*p+l*T+h*v,r[7]=I*m+l*x+h*f,r[2]=u*E+d*y+L*F,r[5]=u*p+d*T+L*v,r[8]=u*m+d*x+L*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],I=e[7],l=e[8];return t*a*l-t*o*I-n*r*l+n*o*c+s*r*I-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],I=e[7],l=e[8],h=l*a-o*I,u=o*c-l*r,d=I*r-a*c,L=t*h+n*u+s*d;if(L===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/L;return e[0]=h*E,e[1]=(s*I-l*n)*E,e[2]=(o*n-s*a)*E,e[3]=u*E,e[4]=(l*t-s*c)*E,e[5]=(s*r-o*t)*E,e[6]=d*E,e[7]=(n*c-I*t)*E,e[8]=(a*t-n*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),I=Math.sin(r);return this.set(n*c,n*I,-n*(c*a+I*o)+a+e,-s*I,s*c,-s*(-I*a+c*o)+o+t,0,0,1),this}scale(e,t){return Sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(e,t)),this}rotate(e){return Sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return Sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ac=new Je,zh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){let i={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sn]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:zh,fromXYZ:qh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:zh,fromXYZ:qh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var Ze=rp();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,Ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Es===void 0&&(Es=Ns("canvas")),Es.width=e.width,Es.height=e.height;let s=Es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ap=0,zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var op=0,Ic=new G,zt=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vn,s=vn,r=Ht,a=ei,o=Fn,c=fn,I=i.DEFAULT_ANISOTROPY,l=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=qn(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=I,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case Cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case Cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=nl;zt.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,I=c[0],l=c[4],h=c[8],u=c[1],d=c[5],L=c[9],E=c[2],p=c[6],m=c[10];if(Math.abs(l-u)<.01&&Math.abs(h-E)<.01&&Math.abs(L-p)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+E)<.1&&Math.abs(L+p)<.1&&Math.abs(I+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(I+1)/2,x=(d+1)/2,F=(m+1)/2,v=(l+u)/4,f=(h+E)/4,g=(L+p)/4;return T>x&&T>F?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=v/n,r=f/n):x>F?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=g/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=f/r,s=g/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-L)*(p-L)+(h-E)*(h-E)+(u-l)*(u-l));return Math.abs(y)<.001&&(y=1),this.x=(p-L)/y,this.y=(h-E)/y,this.z=(u-l)/y,this.w=Math.acos((I+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cr=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ue=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,I,l,h,u,d,L,E,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,I,l,h,u,d,L,E,p)}set(e,t,n,s,r,a,o,c,I,l,h,u,d,L,E,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=I,m[6]=l,m[10]=h,m[14]=u,m[3]=d,m[7]=L,m[11]=E,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),I=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*l,d=a*h,L=o*l,E=o*h;t[0]=c*l,t[4]=-c*h,t[8]=I,t[1]=d+L*I,t[5]=u-E*I,t[9]=-o*c,t[2]=E-u*I,t[6]=L+d*I,t[10]=a*c}else if(e.order==="YXZ"){let u=c*l,d=c*h,L=I*l,E=I*h;t[0]=u+E*o,t[4]=L*o-d,t[8]=a*I,t[1]=a*h,t[5]=a*l,t[9]=-o,t[2]=d*o-L,t[6]=E+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*l,d=c*h,L=I*l,E=I*h;t[0]=u-E*o,t[4]=-a*h,t[8]=L+d*o,t[1]=d+L*o,t[5]=a*l,t[9]=E-u*o,t[2]=-a*I,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*l,d=a*h,L=o*l,E=o*h;t[0]=c*l,t[4]=L*I-d,t[8]=u*I+E,t[1]=c*h,t[5]=E*I+u,t[9]=d*I-L,t[2]=-I,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*I,L=o*c,E=o*I;t[0]=c*l,t[4]=E-u*h,t[8]=L*h+d,t[1]=h,t[5]=a*l,t[9]=-o*l,t[2]=-I*l,t[6]=d*h+L,t[10]=u-E*h}else if(e.order==="XZY"){let u=a*c,d=a*I,L=o*c,E=o*I;t[0]=c*l,t[4]=-h,t[8]=I*l,t[1]=u*h+E,t[5]=a*l,t[9]=d*h-L,t[2]=L*h-d,t[6]=o*l,t[10]=E*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ip,e,cp)}lookAt(e,t,n){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ri.crossVectors(n,mn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ri.crossVectors(n,mn)),Ri.normalize(),Ua.crossVectors(mn,Ri),s[0]=Ri.x,s[4]=Ua.x,s[8]=mn.x,s[1]=Ri.y,s[5]=Ua.y,s[9]=mn.y,s[2]=Ri.z,s[6]=Ua.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],I=n[12],l=n[1],h=n[5],u=n[9],d=n[13],L=n[2],E=n[6],p=n[10],m=n[14],y=n[3],T=n[7],x=n[11],F=n[15],v=s[0],f=s[4],g=s[8],M=s[12],b=s[1],w=s[5],N=s[9],P=s[13],H=s[2],U=s[6],W=s[10],z=s[14],k=s[3],$=s[7],Z=s[11],O=s[15];return r[0]=a*v+o*b+c*H+I*k,r[4]=a*f+o*w+c*U+I*$,r[8]=a*g+o*N+c*W+I*Z,r[12]=a*M+o*P+c*z+I*O,r[1]=l*v+h*b+u*H+d*k,r[5]=l*f+h*w+u*U+d*$,r[9]=l*g+h*N+u*W+d*Z,r[13]=l*M+h*P+u*z+d*O,r[2]=L*v+E*b+p*H+m*k,r[6]=L*f+E*w+p*U+m*$,r[10]=L*g+E*N+p*W+m*Z,r[14]=L*M+E*P+p*z+m*O,r[3]=y*v+T*b+x*H+F*k,r[7]=y*f+T*w+x*U+F*$,r[11]=y*g+T*N+x*W+F*Z,r[15]=y*M+T*P+x*z+F*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],I=e[13],l=e[2],h=e[6],u=e[10],d=e[14],L=e[3],E=e[7],p=e[11],m=e[15],y=c*d-I*u,T=o*d-I*h,x=o*u-c*h,F=a*d-I*l,v=a*u-c*l,f=a*h-o*l;return t*(E*y-p*T+m*x)-n*(L*y-p*F+m*v)+s*(L*T-E*F+m*f)-r*(L*x-E*v+p*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],I=e[6],l=e[10];return t*(a*l-o*I)-n*(r*l-o*c)+s*(r*I-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],I=e[7],l=e[8],h=e[9],u=e[10],d=e[11],L=e[12],E=e[13],p=e[14],m=e[15],y=t*o-n*a,T=t*c-s*a,x=t*I-r*a,F=n*c-s*o,v=n*I-r*o,f=s*I-r*c,g=l*E-h*L,M=l*p-u*L,b=l*m-d*L,w=h*p-u*E,N=h*m-d*E,P=u*m-d*p,H=y*P-T*N+x*w+F*b-v*M+f*g;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/H;return e[0]=(o*P-c*N+I*w)*U,e[1]=(s*N-n*P-r*w)*U,e[2]=(E*f-p*v+m*F)*U,e[3]=(u*v-h*f-d*F)*U,e[4]=(c*b-a*P-I*M)*U,e[5]=(t*P-s*b+r*M)*U,e[6]=(p*x-L*f-m*T)*U,e[7]=(l*f-u*x+d*T)*U,e[8]=(a*N-o*b+I*g)*U,e[9]=(n*b-t*N-r*g)*U,e[10]=(L*v-E*x+m*y)*U,e[11]=(h*x-l*v-d*y)*U,e[12]=(o*M-a*w-c*g)*U,e[13]=(t*w-n*M+s*g)*U,e[14]=(E*T-L*F-p*y)*U,e[15]=(l*F-h*T+u*y)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,I=r*a,l=r*o;return this.set(I*a+n,I*o-s*c,I*c+s*o,0,I*o+s*c,l*o+n,l*c-s*a,0,I*c-s*o,l*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,I=r+r,l=a+a,h=o+o,u=r*I,d=r*l,L=r*h,E=a*l,p=a*h,m=o*h,y=c*I,T=c*l,x=c*h,F=n.x,v=n.y,f=n.z;return s[0]=(1-(E+m))*F,s[1]=(d+x)*F,s[2]=(L-T)*F,s[3]=0,s[4]=(d-x)*v,s[5]=(1-(u+m))*v,s[6]=(p+y)*v,s[7]=0,s[8]=(L+T)*f,s[9]=(p-y)*f,s[10]=(1-(u+E))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),c=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let I=1/a,l=1/o,h=1/c;return Gn.elements[0]*=I,Gn.elements[1]*=I,Gn.elements[2]*=I,Gn.elements[4]*=l,Gn.elements[5]*=l,Gn.elements[6]*=l,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,t.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=_n,c=!1){let I=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),L,E;if(c)L=r/(a-r),E=a*r/(a-r);else if(o===_n)L=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(o===Os)L=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return I[0]=l,I[4]=0,I[8]=u,I[12]=0,I[1]=0,I[5]=h,I[9]=d,I[13]=0,I[2]=0,I[6]=0,I[10]=L,I[14]=E,I[3]=0,I[7]=0,I[11]=-1,I[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=_n,c=!1){let I=this.elements,l=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),L,E;if(c)L=1/(a-r),E=a/(a-r);else if(o===_n)L=-2/(a-r),E=-(a+r)/(a-r);else if(o===Os)L=-1/(a-r),E=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return I[0]=l,I[4]=0,I[8]=0,I[12]=u,I[1]=0,I[5]=h,I[9]=0,I[13]=d,I[2]=0,I[6]=0,I[10]=L,I[14]=E,I[3]=0,I[7]=0,I[11]=0,I[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new G,Gn=new Ue,Ip=new G(0,0,0),cp=new G(1,1,1),Ri=new G,Ua=new G,mn=new G,Uh=new Ue,Dh=new Jt,cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],I=s[5],l=s[9],h=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,I),this._z=0);break;case"YXZ":this._x=Math.asin(-et(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,I)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,I)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,I));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,I),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,I),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lp=0,Vh=new G,ys=new Jt,oi=new Ue,Da=new G,gr=new G,hp=new G,up=new Jt,Bh=new G(1,0,0),$h=new G(0,1,0),Jh=new G(0,0,1),jh={type:"added"},dp={type:"removed"},vs={type:"childadded",child:null},cc={type:"childremoved",child:null},lc=!0,hc=!0,St=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new cn,n=new Jt,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Je}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=lc,this.matrixWorldAutoUpdate=hc,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(Bh,e)}rotateY(e){return this.rotateOnAxis($h,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return Vh.copy(e).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bh,e)}translateY(e){return this.translateOnAxis($h,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(gr,Da,this.up):oi.lookAt(Da,gr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(oi),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jh),vs.child=e,this.dispatchEvent(vs),vs.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dp),cc.child=e,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jh),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,hp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let I=0,l=c.length;I<l;I++){let h=c[I];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,I=this.material.length;c<I;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),I=a(e.textures),l=a(e.images),h=a(e.shapes),u=a(e.skeletons),d=a(e.animations),L=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),I.length>0&&(n.textures=I),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),L.length>0&&(n.nodes=L)}return n.object=s,n;function a(o){let c=[];for(let I in o){let l=o[I];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc=e}};St.DEFAULT_UP=new G(0,1,0);var ut=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},fp={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,I=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(I&&e.hand){a=!0;for(let E of e.hand.values()){let p=t.getJointPose(E,n),m=this._getHandJoint(I,E);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let l=I.joints["index-finger-tip"],h=I.joints["thumb-tip"],u=l.position.distanceTo(h.position),d=.02,L=.005;I.inputState.pinching&&u>d+L?(I.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!I.inputState.pinching&&u<=d-L&&(I.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),I!==null&&(I.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=ml(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=uc(a,r,e+1/3),this.g=uc(a,r,e),this.b=uc(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return Ze.workingToColorSpace(Yt.copy(this),e),Math.round(et(Yt.r*255,0,255))*65536+Math.round(et(Yt.g*255,0,255))*256+Math.round(et(Yt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,I,l=(o+a)/2;if(o===a)c=0,I=0;else{let h=a-o;switch(I=l<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=I,e.l=l,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Ft){Ze.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Ji),Qn.s===0&&(Qn.h=Ji.h),Ji.s===0&&(Ji.h=Qn.h);let n=wr(Qn.h,Ji.h,t),s=wr(Qn.s,Ji.s,t),r=wr(Qn.l,Ji.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Oe;Oe.NAMES=dd;var ts=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new G,Ii=new G,dc=new G,ci=new G,_s=new G,Ss=new G,kh=new G,fc=new G,pc=new G,mc=new G,Lc=new ht,gc=new ht,Ec=new ht,Nr=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),Ii.subVectors(n,t),dc.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(Ii),c=Cn.dot(dc),I=Ii.dot(Ii),l=Ii.dot(dc),h=a*I-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(I*c-o*l)*u,L=(a*l-o*c)*u;return r.set(1-d-L,L,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(a,ci.y),c.addScaledVector(o,ci.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Lc.setScalar(0),gc.setScalar(0),Ec.setScalar(0),Lc.fromBufferAttribute(e,t),gc.fromBufferAttribute(e,n),Ec.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Lc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(Ec,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),Ii.subVectors(e,t),Cn.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Cn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,n),Ss.subVectors(r,n),fc.subVectors(e,n);let c=_s.dot(fc),I=Ss.dot(fc);if(c<=0&&I<=0)return t.copy(n);pc.subVectors(e,s);let l=_s.dot(pc),h=Ss.dot(pc);if(l>=0&&h<=l)return t.copy(s);let u=c*h-l*I;if(u<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),t.copy(n).addScaledVector(_s,a);mc.subVectors(e,r);let d=_s.dot(mc),L=Ss.dot(mc);if(L>=0&&d<=L)return t.copy(r);let E=d*I-c*L;if(E<=0&&I>=0&&L<=0)return o=I/(I-L),t.copy(n).addScaledVector(Ss,o);let p=l*L-d*h;if(p<=0&&h-l>=0&&d-L>=0)return kh.subVectors(r,s),o=(h-l)/(h-l+(d-L)),t.copy(s).addScaledVector(kh,o);let m=1/(p+E+u);return a=E*m,o=u*m,t.copy(n).addScaledVector(_s,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Er),Ba.subVectors(this.max,Er),Ts.subVectors(e.a,Er),Fs.subVectors(e.b,Er),bs.subVectors(e.c,Er),!xc(pp,Ts,Fs,bs,Ba)))return!1;wi.subVectors(Fs,Ts),Ai.subVectors(bs,Fs),ji.subVectors(Ts,bs);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-ji.z,ji.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,ji.z,0,-ji.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-ji.y,ji.x,0];return xc(t,Ts,Fs,bs,Ba)?($a.crossVectors(wi,Ai),t=[$a.x,$a.y,$a.z],xc(t,Ts,Fs,bs,Ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new G,new G,new G,new G,new G,new G,new G,new G],On=new G,Va=new gn,Ts=new G,Fs=new G,bs=new G,wi=new G,Ai=new G,ji=new G,Er=new G,Ba=new G,$a=new G,ki=new G,pp=[1,0,0,0,1,0,0,0,1];function xc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=e.dot(ki),I=t.dot(ki),l=n.dot(ki);if(Math.max(-Math.max(c,I,l),Math.min(c,I,l))>o)return!1}return!0}var Gt=new G,Ja=new le,mp=0,Qt=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?OI(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ll(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gl(e,this.array)}};var Us=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ds=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lp=new gn,xr=new G,yc=new G,ln=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(yc)),this.expandByPoint(xr.copy(e.center).sub(yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gp=0,yn=new Ue,vc=new St,Ms=new G,Ln=new gn,yr=new gn,Dn=new G,ja=new G,ka=new G,Tt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uf(e)?Ds:Us)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,Ln.min),ka.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint(ka)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(ja.addVectors(Ln.min,yr.min),ka.addVectors(Ln.max,yr.max),Ln.expandByPoint(ja),Ln.expandByPoint(ka)):(Ln.expandByPoint(yr.min),Ln.expandByPoint(yr.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let I=0,l=o.count;I<l;I++)Dn.fromBufferAttribute(o,I),c&&(Ms.fromBufferAttribute(e,I),Dn.add(Ms)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],I=new Uint8Array(n.count);for(let M=0;M<n.count;M++)o[M]=new G,c[M]=new G;let l=new G,h=new G,u=new G,d=new le,L=new le,E=new le,p=new G,m=new G;function y(M,b,w){I[M]=I[b]=I[w]=1,l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,M),L.fromBufferAttribute(r,b),E.fromBufferAttribute(r,w),h.sub(l),u.sub(l),L.sub(d),E.sub(d);let N=1/(L.x*E.y-E.x*L.y);isFinite(N)&&(p.copy(h).multiplyScalar(E.y).addScaledVector(u,-L.y).multiplyScalar(N),m.copy(u).multiplyScalar(L.x).addScaledVector(h,-E.x).multiplyScalar(N),o[M].add(p),o[b].add(p),o[w].add(p),c[M].add(m),c[b].add(m),c[w].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let M=0,b=T.length;M<b;++M){let w=T[M],N=w.start,P=w.count;for(let H=N,U=Math.min(e.count,N+P);H<U;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let x=new G,F=new G,v=new G,f=new G;function g(M){v.fromBufferAttribute(s,M),f.copy(v);let b=o[M];x.copy(b),x.sub(v.multiplyScalar(v.dot(b))).normalize(),x.lengthSq()===0&&(Math.abs(f.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(f,x).normalize()),F.crossVectors(f,b);let N=F.dot(c[M])<0?-1:1;a.setXYZW(M,x.x,x.y,x.z,N)}for(let M=0,b=n.count;M<b;++M)I[M]&&g(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,I=new G,l=new G,h=new G;if(e)for(let u=0,d=e.count;u<d;u+=3){let L=e.getX(u+0),E=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,L),r.fromBufferAttribute(t,E),a.fromBufferAttribute(t,p),l.subVectors(a,r),h.subVectors(s,r),l.cross(h),o.fromBufferAttribute(n,L),c.fromBufferAttribute(n,E),I.fromBufferAttribute(n,p),o.add(l),c.add(l),I.add(l),n.setXYZ(L,o.x,o.y,o.z),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(p,I.x,I.y,I.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),l.subVectors(a,r),h.subVectors(s,r),l.cross(h),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dn.fromBufferAttribute(e,t),Dn.normalize(),e.setXYZ(t,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(o,c){let I=o.array,l=o.itemSize,h=o.normalized,u=new I.constructor(c.length*l),d=0,L=0;for(let E=0,p=c.length;E<p;E++){o.isInterleavedBufferAttribute?d=c[E]*o.data.stride+o.offset:d=c[E]*l;for(let m=0;m<l;m++)u[L++]=I[d++]}return new Qt(u,l,h)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],I=e(c,n);t.setAttribute(o,I)}let r=this.morphAttributes;for(let o in r){let c=[],I=r[o];for(let l=0,h=I.length;l<h;l++){let u=I[l],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let I=a[o];t.addGroup(I.start,I.count,I.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let I in c)c[I]!==void 0&&(e[I]=c[I]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let I=n[c];e.data.attributes[c]=I.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let I=this.morphAttributes[c],l=[];for(let h=0,u=I.length;h<u;h++){let d=I[h];l.push(d.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let I in s){let l=s[I];this.setAttribute(I,l.clone(t))}let r=e.morphAttributes;for(let I in r){let l=[],h=r[I];for(let u=0,d=h.length;u<d;u++)l.push(h[u].clone(t));this.morphAttributes[I]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let I=0,l=a.length;I<l;I++){let h=a[I];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fl,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=qn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var nn=new G,Bs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?OI(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ll(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gl(e,this.data.array)}},_c=new G,Ep=new G,xp=new Je,Nn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_c.subVectors(n,t).cross(Ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xp.getNormalMatrix(e),s=this.coplanarPoint(_c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yp=0,rn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=ir,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=tl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yo,this.stencilZFail=yo,this.stencilZPass=yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hi=new G,Sc=new G,Wa=new G,Xa=new G,ns=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sc.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(Sc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wa),o=Xa.dot(this.direction),c=-Xa.dot(Wa),I=Xa.lengthSq(),l=Math.abs(1-a*a),h,u,d,L;if(l>0)if(h=a*c-o,u=a*o-c,L=r*l,h>=0)if(u>=-L)if(u<=L){let E=1/l;h*=E,u*=E,d=h*(h+a*u+2*o)+u*(a*h+u+2*c)+I}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+I;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+I;else u<=-L?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+I):u<=L?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+I):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+I);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+I;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sc).addScaledVector(Wa,u),d}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,I=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return I>=0?(n=(e.min.x-u.x)*I,s=(e.max.x-u.x)*I):(n=(e.max.x-u.x)*I,s=(e.min.x-u.x)*I),l>=0?(r=(e.min.y-u.y)*l,a=(e.max.y-u.y)*l):(r=(e.max.y-u.y)*l,a=(e.min.y-u.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,I=o.y,l=o.z,h=e.x-a.x,u=e.y-a.y,d=e.z-a.z,L=t.x-a.x,E=t.y-a.y,p=t.z-a.z,m=n.x-a.x,y=n.y-a.y,T=n.z-a.z,x=Math.abs(c),F=Math.abs(I),v=Math.abs(l),f,g,M,b,w,N,P,H,U,W,z,k;if(x>=F&&x>=v?(M=c,N=h,U=L,k=m,c>=0?(f=I,g=l,b=u,w=d,P=E,H=p,W=y,z=T):(f=l,g=I,b=d,w=u,P=p,H=E,W=T,z=y)):F>=v?(M=I,N=u,U=E,k=y,I>=0?(f=l,g=c,b=d,w=h,P=p,H=L,W=T,z=m):(f=c,g=l,b=h,w=d,P=L,H=p,W=m,z=T)):(M=l,N=d,U=p,k=T,l>=0?(f=c,g=I,b=h,w=u,P=L,H=E,W=m,z=y):(f=I,g=c,b=u,w=h,P=E,H=L,W=y,z=m)),M===0)return null;let $=f/M,Z=g/M,O=1/M,q=b-$*N,Ie=w-Z*N,B=P-$*U,se=H-Z*U,ne=W-$*k,ye=z-Z*k,ie=ne*se-ye*B,Se=q*ye-Ie*ne,ct=B*Ie-se*q;if(s){if(ie<0||Se<0||ct<0)return null}else if((ie<0||Se<0||ct<0)&&(ie>0||Se>0||ct>0))return null;let Qe=ie+Se+ct;if(Qe===0)return null;let ke=O*(ie*N+Se*U+ct*k);return(Qe>0?ke<0:ke>0)?null:this.at(ke/Qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xh=new Ue,Wi=new ns,Za=new ln,Zh=new G,Ka=new G,Ya=new G,eo=new G,Kh=new G,Yh=new G,eu=new G,to=new le,no=new le,io=new le,Tc=new ht,so=new ht,tu=new G,ro=new G,rt=class extends St{constructor(e=new Tt,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){so.setScalar(0);for(let I=0,l=a.length;I<l;I++){let h=c[I];h!==0&&(Tc.fromBufferAttribute(a[I],t),o?so.addScaledVector(Tc,h):so.addScaledVector(Tc.sub(n),h))}n.add(so)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(Za.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Za,Zh)===null||Wi.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(Xh.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,I=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let L=0,E=u.length;L<E;L++){let p=u[L],m=a[p.materialIndex],y=Math.max(p.start,d.start),T=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,F=T;x<F;x+=3){let v=o.getX(x),f=o.getX(x+1),g=o.getX(x+2);s=ao(this,m,e,n,I,l,h,v,f,g),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let L=Math.max(0,d.start),E=Math.min(o.count,d.start+d.count);for(let p=L,m=E;p<m;p+=3){let y=o.getX(p),T=o.getX(p+1),x=o.getX(p+2);s=ao(this,a,e,n,I,l,h,y,T,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let L=0,E=u.length;L<E;L++){let p=u[L],m=a[p.materialIndex],y=Math.max(p.start,d.start),T=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,F=T;x<F;x+=3){let v=x,f=x+1,g=x+2;s=ao(this,m,e,n,I,l,h,v,f,g),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let L=Math.max(0,d.start),E=Math.min(c.count,d.start+d.count);for(let p=L,m=E;p<m;p+=3){let y=p,T=p+1,x=p+2;s=ao(this,a,e,n,I,l,h,y,T,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function vp(i,e,t,n,s,r,a,o){let c;if(e.side===jt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Kn,o),c===null)return null;ro.copy(o),ro.applyMatrix4(i.matrixWorld);let I=t.ray.origin.distanceTo(ro);return I<t.near||I>t.far?null:{distance:I,point:ro.clone(),object:i}}function ao(i,e,t,n,s,r,a,o,c,I){i.getVertexAttribute("position",o,Ka),i.getVertexAttribute("position",c,Ya),i.getVertexAttribute("position",I,eo);let l=vp(i,e,t,n,Ka,Ya,eo,tu);if(l){let h=new G;Nr.getBarycoord(tu,Ka,Ya,eo,h),s&&(i.getVertexAttribute("uv",o,to),i.getVertexAttribute("uv",c,no),i.getVertexAttribute("uv",I,io),l.uv=new le().addScaledVector(to,h.x).addScaledVector(no,h.y).addScaledVector(io,h.z)),r&&(i.getVertexAttribute("uv1",o,to),i.getVertexAttribute("uv1",c,no),i.getVertexAttribute("uv1",I,io),l.uv1=new le().addScaledVector(to,h.x).addScaledVector(no,h.y).addScaledVector(io,h.z)),a&&(i.getVertexAttribute("normal",o,Kh),i.getVertexAttribute("normal",c,Yh),i.getVertexAttribute("normal",I,eu),l.normal=new G().addScaledVector(Kh,h.x).addScaledVector(Yh,h.y).addScaledVector(eu,h.z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a:o,b:c,c:I,normal:new G,materialIndex:0};Nr.getNormal(Ka,Ya,eo,u.normal),l.face=u,l.barycoord=h}return l}var vr=new ht,nu=new ht,iu=new ht,su=new ht,_r=new ht,oo=new G,Fc=new ln,ru=new Ue,bc=new ns,Hr=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qc,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingBox.expandByPoint(oo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingSphere.expandByPoint(oo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fc.copy(this.boundingSphere),Fc.applyMatrix4(s),e.ray.intersectsSphere(Fc)!==!1&&(ru.copy(s).invert(),bc.copy(e.ray).applyMatrix4(ru),!(this.boundingBox!==null&&bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(_r.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,_r),n.x=_r.x,n.y=_r.y,n.z=_r.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;nu.fromBufferAttribute(s.attributes.skinIndex,e),iu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(vr.copy(t),t.set(0,0,0,0)):(vr.set(t.x,t.y,t.z,1),t.set(0,0,0)),vr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=iu.getComponent(r);if(a!==0){let o=nu.getComponent(r);su.copy(vr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(su,a)}}return t.isVector4&&(t.w=vr.w),t.applyMatrix4(this.bindMatrixInverse)}},$s=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Js=class extends zt{constructor(e=null,t=1,n=1,s,r,a,o,c,I=Et,l=Et,h,u){super(null,a,o,c,I,l,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},au=new Ue,_p=new Ue,zr=class i{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:_p;au.multiplyMatrices(o,t[r]),au.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Js(t,e,e,Fn,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ce("Skeleton: No bone found with UUID:",r),a=new $s),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},fi=class extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new Ue,ou=new Ue,Io=[],Iu=new gn,Sp=new Ue,Sr=new rt,Tr=new ln,pi=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),Iu.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Iu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),Tr.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(Tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),e.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),ou.multiplyMatrices(n,Rs),Sr.matrixWorld=ou,Sr.raycast(e,Io);for(let a=0,o=Io.length;a<o;a++){let c=Io[a];c.instanceId=r,c.object=this,t.push(c)}Io.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(s*this.count),s,this.count,nI,In));let r=this.morphTexture.source.data.data,a=0;for(let I=0;I<n.length;I++)a+=n[I];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xi=new ln,Tp=new le(.5,.5),co=new G,Qi=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],I=r[3],l=r[4],h=r[5],u=r[6],d=r[7],L=r[8],E=r[9],p=r[10],m=r[11],y=r[12],T=r[13],x=r[14],F=r[15];if(s[0].setComponents(I-a,d-l,m-L,F-y).normalize(),s[1].setComponents(I+a,d+l,m+L,F+y).normalize(),s[2].setComponents(I+o,d+h,m+E,F+T).normalize(),s[3].setComponents(I-o,d-h,m-E,F-T).normalize(),n)s[4].setComponents(c,u,p,x).normalize(),s[5].setComponents(I-c,d-u,m-p,F-x).normalize();else if(s[4].setComponents(I-c,d-u,m-p,F-x).normalize(),t===_n)s[5].setComponents(I+c,d+u,m+p,F+x).normalize();else if(t===Os)s[5].setComponents(c,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=Tp.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(co.x=s.normal.x>0?e.max.x:e.min.x,co.y=s.normal.y>0?e.max.y:e.min.y,co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new Ue,Po=class i{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var js=class extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Go=new G,Qo=new G,lu=new Ue,Fr=new ns,lo=new ln,Mc=new G,hu=new G,is=class extends St{constructor(e=new Tt,t=new js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Go.fromBufferAttribute(t,s-1),Qo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Go.distanceTo(Qo);e.setAttribute("lineDistance",new mt(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,e.ray.intersectsSphere(lo)===!1)return;lu.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(lu);let o=r/s.getMaxScaleOnAxis(),c=o*o,I=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),L=Math.min(l.count,a.start+a.count);for(let E=d,p=L-1;E<p;E+=I){let m=l.getX(E),y=l.getX(E+1),T=ho(this,e,Fr,c,m,y,E);T&&t.push(T)}if(this.isLineLoop){let E=l.getX(L-1),p=l.getX(d),m=ho(this,e,Fr,c,E,p,L-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),L=Math.min(u.count,a.start+a.count);for(let E=d,p=L-1;E<p;E+=I){let m=ho(this,e,Fr,c,E,E+1,E);m&&t.push(m)}if(this.isLineLoop){let E=ho(this,e,Fr,c,L-1,d,L-1);E&&t.push(E)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ho(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Go.fromBufferAttribute(o,s),Qo.fromBufferAttribute(o,r),t.distanceSqToSegment(Go,Qo,Mc,hu)>n)return;Mc.applyMatrix4(i.matrixWorld);let I=e.ray.origin.distanceTo(Mc);if(!(I<e.near||I>e.far))return{distance:I,point:hu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var uu=new G,du=new G,qr=class extends is{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uu.fromBufferAttribute(t,s),du.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uu.distanceTo(du);e.setAttribute("lineDistance",new mt(n,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ur=class extends is{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ks=class extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fu=new Ue,zc=new ns,uo=new ln,fo=new G,Dr=class extends St{constructor(e=new Tt,t=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;fu.copy(s).invert(),zc.copy(e.ray).applyMatrix4(fu);let o=r/s.getMaxScaleOnAxis(),c=o*o,I=n.index,h=n.attributes.position;if(I!==null){let u=Math.max(0,a.start),d=Math.min(I.count,a.start+a.count);for(let L=u,E=d;L<E;L++){let p=I.getX(L);fo.fromBufferAttribute(h,p),pu(fo,p,c,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let L=u,E=d;L<E;L++)fo.fromBufferAttribute(h,L),pu(fo,L,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pu(i,e,t,n,s,r,a){let o=zc.distanceSqToPoint(i);if(o<t){let c=new G;zc.closestPointToPoint(i,c),c.applyMatrix4(n);let I=s.ray.origin.distanceTo(c);if(I<s.near||I>s.far)return;r.push({distance:I,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Vr=class extends zt{constructor(e=[],t=Si,n,s,r,a,o,c,I,l){super(e,t,n,s,r,a,o,c,I,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ss=class extends zt{constructor(e,t,n,s,r,a,o,c,I){super(e,t,n,s,r,a,o,c,I),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends zt{constructor(e,t,n=zn,s,r,a,o=Et,c=Et,I,l=Jn,h=1){if(l!==Jn&&l!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,c,l,n,I),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Br=class extends mi{constructor(e,t=zn,n=Si,s,r,a=Et,o=Et,c,I=Jn){let l={width:e,height:e,depth:1},h=[l,l,l,l,l,l];super(e,e,t,n,s,r,a,o,c,I),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$r=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ct=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],I=[],l=[],h=[],u=0,d=0;L("z","y","x",-1,-1,n,t,e,a,r,0),L("z","y","x",1,-1,n,t,-e,a,r,1),L("x","z","y",1,1,e,n,t,s,a,2),L("x","z","y",1,-1,e,n,-t,s,a,3),L("x","y","z",1,-1,e,t,n,s,r,4),L("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mt(I,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(h,2));function L(E,p,m,y,T,x,F,v,f,g,M){let b=x/f,w=F/g,N=x/2,P=F/2,H=v/2,U=f+1,W=g+1,z=0,k=0,$=new G;for(let Z=0;Z<W;Z++){let O=Z*w-P;for(let q=0;q<U;q++){let Ie=q*b-N;$[E]=Ie*y,$[p]=O*T,$[m]=H,I.push($.x,$.y,$.z),$[E]=0,$[p]=0,$[m]=v>0?1:-1,l.push($.x,$.y,$.z),h.push(q/f),h.push(1-Z/g),z+=1}}for(let Z=0;Z<g;Z++)for(let O=0;O<f;O++){let q=u+O+U*Z,Ie=u+O+U*(Z+1),B=u+(O+1)+U*(Z+1),se=u+(O+1)+U*Z;c.push(q,Ie,se),c.push(Ie,B,se),k+=6}o.addGroup(d,k,M),d+=k,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hn=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let I=this;s=Math.floor(s),r=Math.floor(r);let l=[],h=[],u=[],d=[],L=0,E=[],p=n/2,m=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(l),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2));function y(){let x=new G,F=new G,v=0,f=(t-e)/n;for(let g=0;g<=r;g++){let M=[],b=g/r,w=b*(t-e)+e;for(let N=0;N<=s;N++){let P=N/s,H=P*c+o,U=Math.sin(H),W=Math.cos(H);F.x=w*U,F.y=-b*n+p,F.z=w*W,h.push(F.x,F.y,F.z),x.set(U,f,W).normalize(),u.push(x.x,x.y,x.z),d.push(P,1-b),M.push(L++)}E.push(M)}for(let g=0;g<s;g++)for(let M=0;M<r;M++){let b=E[M][g],w=E[M+1][g],N=E[M+1][g+1],P=E[M][g+1];(e>0||M!==0)&&(l.push(b,w,P),v+=3),(t>0||M!==r-1)&&(l.push(w,N,P),v+=3)}I.addGroup(m,v,0),m+=v}function T(x){let F=L,v=new le,f=new G,g=0,M=x===!0?e:t,b=x===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,p*b,0),u.push(0,b,0),d.push(.5,.5),L++;let w=L;for(let N=0;N<=s;N++){let H=N/s*c+o,U=Math.cos(H),W=Math.sin(H);f.x=M*W,f.y=p*b,f.z=M*U,h.push(f.x,f.y,f.z),u.push(0,b,0),v.x=U*.5+.5,v.y=W*.5*b+.5,d.push(v.x,v.y),L++}for(let N=0;N<s;N++){let P=F+N,H=w+N;x===!0?l.push(H,H+1,P):l.push(H+1,H,P),g+=3}I.addGroup(m,g,x===!0?1:2),m+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,I;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),I=n[s]-a,I<0)o=s+1;else if(I>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let l=n[s],u=n[s+1]-l,d=(a-l)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new le:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,c=new Ue;for(let d=0;d<=e;d++){let L=d/e;s[d]=this.getTangentAt(L,new G)}r[0]=new G,a[0]=new G;let I=Number.MAX_VALUE,l=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);l<=I&&(I=l,n.set(1,0,0)),h<=I&&(I=h,n.set(0,1,0)),u<=I&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let L=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,L))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let L=1;L<=e;L++)r[L].applyMatrix4(c.makeRotationAxis(s[L],d*L)),a[L].crossVectors(s[L],r[L])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends En{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),I=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=I-this.aY;c=u*l-d*h+this.aX,I=u*h+d*l+this.aY}return n.set(c,I)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Co=class extends Ws{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function El(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,I){s(a,o,I*(o-r),I*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,I,l,h){let u=(a-r)/I-(o-r)/(I+l)+(o-a)/l,d=(o-a)/l-(c-a)/(l+h)+(c-o)/h;u*=l,d*=l,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var mu=new G,Lu=new G,Rc=new El,wc=new El,Ac=new El,Oo=class extends En{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let I,l;this.closed||o>0?I=s[(o-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),I=Lu);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(mu.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=mu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,L=Math.pow(I.distanceToSquared(h),d),E=Math.pow(h.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(l),d);E<1e-4&&(E=1),L<1e-4&&(L=E),p<1e-4&&(p=E),Rc.initNonuniformCatmullRom(I.x,h.x,u.x,l.x,L,E,p),wc.initNonuniformCatmullRom(I.y,h.y,u.y,l.y,L,E,p),Ac.initNonuniformCatmullRom(I.z,h.z,u.z,l.z,L,E,p)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(I.x,h.x,u.x,l.x,this.tension),wc.initCatmullRom(I.y,h.y,u.y,l.y,this.tension),Ac.initCatmullRom(I.z,h.z,u.z,l.z,this.tension));return n.set(Rc.calc(c),wc.calc(c),Ac.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Fp(i,e){let t=1-i;return t*t*e}function bp(i,e){return 2*(1-i)*i*e}function Mp(i,e){return i*i*e}function Ar(i,e,t,n){return Fp(i,e)+bp(i,t)+Mp(i,n)}function Rp(i,e){let t=1-i;return t*t*t*e}function wp(i,e){let t=1-i;return 3*t*t*i*e}function Ap(i,e){return 3*(1-i)*i*i*e}function Pp(i,e){return i*i*i*e}function Pr(i,e,t,n,s){return Rp(i,e)+wp(i,t)+Ap(i,n)+Pp(i,s)}var Jr=class extends En{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(e,s.x,r.x,a.x,o.x),Pr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends En{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(e,s.x,r.x,a.x,o.x),Pr(e,s.y,r.y,a.y,o.y),Pr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jr=class extends En{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends En{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends En{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ar(e,s.x,r.x,a.x),Ar(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends En{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ar(e,s.x,r.x,a.x),Ar(e,s.y,r.y,a.y),Ar(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],I=s[a],l=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(gu(o,c.x,I.x,l.x,h.x),gu(o,c.y,I.y,l.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},qc=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Oo,CubicBezierCurve:Jr,CubicBezierCurve3:No,EllipseCurve:Ws,LineCurve:jr,LineCurve3:Ho,QuadraticBezierCurve:kr,QuadraticBezierCurve3:zo,SplineCurve:Wr}),qo=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),I=c===0?0:1-a/c;return o.getPointAt(I,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let I=0;I<c.length;I++){let l=c[I];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new qc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xr=class extends qo{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new jr(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new kr(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Jr(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let I=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+I,t+l,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let I=new Ws(e,t,n,s,r,a,o,c);if(this.curves.length>0){let h=I.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(I);let l=I.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},kn=class extends Xr{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xr().fromJSON(s))}return this}};function Gp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=fd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,I;if(n&&(r=Hp(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let l=o,h=c;for(let u=t;u<s;u+=t){let d=i[u],L=i[u+1];d<o&&(o=d),L<c&&(c=L),d>l&&(l=d),L>h&&(h=L)}I=Math.max(l-o,h-c),I=I!==0?32767/I:0}return Zr(r,a,t,o,c,I,0),a}function fd(i,e,t,n,s){let r;if(s===Wp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Eu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Eu(a/n|0,i[a],i[a+1],r);return r&&Xs(r,r.next)&&(Yr(r),r=r.next),r}function rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||bt(t.prev,t,t.next)===0)){if(Yr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Vp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,I=i.next;if(r?Cp(i,n,s,r):Qp(i)){e.push(c.i,i.i,I.i),Yr(i),i=I.next,o=I.next;continue}if(i=I,i===o){a?a===1?(i=Op(rs(i),e),Zr(i,e,t,n,s,r,2)):a===2&&Np(i,e,t,n,s,r):Zr(rs(i),e,t,n,s,r,1);break}}}function Qp(i){let e=i.prev,t=i,n=i.next;if(bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,I=n.y,l=Math.min(s,r,a),h=Math.min(o,c,I),u=Math.max(s,r,a),d=Math.max(o,c,I),L=n.next;for(;L!==e;){if(L.x>=l&&L.x<=u&&L.y>=h&&L.y<=d&&br(s,o,r,c,a,I,L.x,L.y)&&bt(L.prev,L,L.next)>=0)return!1;L=L.next}return!0}function Cp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(bt(s,r,a)>=0)return!1;let o=s.x,c=r.x,I=a.x,l=s.y,h=r.y,u=a.y,d=Math.min(o,c,I),L=Math.min(l,h,u),E=Math.max(o,c,I),p=Math.max(l,h,u),m=Uc(d,L,e,t,n),y=Uc(E,p,e,t,n),T=i.prevZ,x=i.nextZ;for(;T&&T.z>=m&&x&&x.z<=y;){if(T.x>=d&&T.x<=E&&T.y>=L&&T.y<=p&&T!==s&&T!==a&&br(o,l,c,h,I,u,T.x,T.y)&&bt(T.prev,T,T.next)>=0||(T=T.prevZ,x.x>=d&&x.x<=E&&x.y>=L&&x.y<=p&&x!==s&&x!==a&&br(o,l,c,h,I,u,x.x,x.y)&&bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;T&&T.z>=m;){if(T.x>=d&&T.x<=E&&T.y>=L&&T.y<=p&&T!==s&&T!==a&&br(o,l,c,h,I,u,T.x,T.y)&&bt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=E&&x.y>=L&&x.y<=p&&x!==s&&x!==a&&br(o,l,c,h,I,u,x.x,x.y)&&bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Op(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xs(n,s)&&md(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),Yr(t),Yr(t.next),t=i=s),t=t.next}while(t!==i);return rs(t)}function Np(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jp(a,o)){let c=Ld(a,o);a=rs(a,a.next),c=rs(c,c.next),Zr(a,e,t,n,s,r,0),Zr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,I=fd(i,o,c,n,!1);I===I.next&&(I.steiner=!0),s.push($p(I))}s.sort(zp);for(let r=0;r<s.length;r++)t=qp(s[r],t);return t}function zp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function qp(i,e){let t=Up(i,e);if(!t)return e;let n=Ld(t,i);return rs(n,n.next),rs(t,t.next)}function Up(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Xs(i,t))return t;do{if(Xs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,I=a.y,l=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&pd(s<I?n:r,s,c,I,s<I?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(h<l||h===l&&(t.x>a.x||t.x===a.x&&Dp(a,t)))&&(a=t,l=h)}t=t.next}while(t!==o);return a}function Dp(i,e){return bt(i.prev,i,e.prev)<0&&bt(e.next,i,i.next)<0}function Vp(i,e,t,n){let s=i;do s.z===0&&(s.z=Uc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bp(s)}function Bp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let I=0;I<t&&(o++,a=a.nextZ,!!a);I++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Uc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $p(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function br(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&pd(i,e,t,n,s,r,a,o)}function Jp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!jp(i,e)&&(Kr(i,e)&&Kr(e,i)&&kp(i,e)&&(bt(i.prev,i,e.prev)||bt(i,e.prev,e))||Xs(i,e)&&bt(i.prev,i,i.next)>0&&bt(e.prev,e,e.next)>0)}function bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xs(i,e){return i.x===e.x&&i.y===e.y}function md(i,e,t,n){let s=mo(bt(i,e,t)),r=mo(bt(i,e,n)),a=mo(bt(t,n,i)),o=mo(bt(t,n,e));return!!(s!==r&&a!==o||s===0&&po(i,t,e)||r===0&&po(i,n,e)||a===0&&po(t,i,n)||o===0&&po(t,e,n))}function po(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function mo(i){return i>0?1:i<0?-1:0}function jp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&md(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return bt(i.prev,i,i.next)<0?bt(i,e,i.next)>=0&&bt(i,i.prev,e)>=0:bt(i,e,i.prev)<0||bt(i,i.next,e)<0}function kp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ld(i,e){let t=Dc(i.i,i.x,i.y),n=Dc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Eu(i,e,t,n){let s=Dc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Vc=class{static triangulate(e,t,n=2){return Gp(e,t,n)}},Zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];xu(e),yu(n,e);let a=e.length;t.forEach(xu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,yu(n,t[c]);let o=Vc.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function xu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Wn=class i extends Tt{constructor(e=new kn([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let I=e[o];a(I)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){let c=[],I=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,L=t.bevelSize!==void 0?t.bevelSize:d-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Xp,T,x=!1,F,v,f,g;if(m){T=m.getSpacedPoints(l),x=!0,u=!1;let te=m.isCatmullRomCurve3?m.closed:!1;F=m.computeFrenetFrames(l,te),v=new G,f=new G,g=new G}u||(p=0,d=0,L=0,E=0);let M=o.extractPoints(I),b=M.shape,w=M.holes;!Zi.isClockWise(b)&&(b=b.reverse());for(let te=0,de=w.length;te<de;te++){let he=w[te];Zi.isClockWise(he)&&(w[te]=he.reverse())}function P(te){let he=10000000000000001e-36,be=te[0];for(let fe=1;fe<=te.length;fe++){let Ve=fe%te.length,Pe=te[Ve],We=Pe.x-be.x,je=Pe.y-be.y,it=We*We+je*je,Q=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(be.x),Math.abs(be.y)),gt=he*Q*Q;if(it<=gt){te.splice(Ve,1),fe--;continue}be=Pe}}P(b),w.forEach(P);let H=w.length,U=b;for(let te=0;te<H;te++){let de=w[te];b=b.concat(de)}function W(te,de,he){return de||ze("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(de,he)}let z=b.length;function k(te,de,he){let be,fe,Ve,Pe=te.x-de.x,We=te.y-de.y,je=he.x-te.x,it=he.y-te.y,Q=Pe*Pe+We*We,gt=Pe*it-We*je;if(Math.abs(gt)>Number.EPSILON){let $e=Math.sqrt(Q),ft=Math.sqrt(je*je+it*it),ce=de.x-We/$e,Rt=de.y+Pe/$e,He=he.x-it/ft,Be=he.y+je/ft,R=((He-ce)*it-(Be-Rt)*je)/(Pe*it-We*je);be=ce+Pe*R-te.x,fe=Rt+We*R-te.y;let _=be*be+fe*fe;if(_<=2)return new le(be,fe);Ve=Math.sqrt(_/2)}else{let $e=!1;Pe>Number.EPSILON?je>Number.EPSILON&&($e=!0):Pe<-Number.EPSILON?je<-Number.EPSILON&&($e=!0):Math.sign(We)===Math.sign(it)&&($e=!0),$e?(be=-We,fe=Pe,Ve=Math.sqrt(Q)):(be=Pe,fe=We,Ve=Math.sqrt(Q/2))}return new le(be/Ve,fe/Ve)}let $=[];for(let te=0,de=U.length,he=de-1,be=te+1;te<de;te++,he++,be++)he===de&&(he=0),be===de&&(be=0),$[te]=k(U[te],U[he],U[be]);let Z=[],O,q=$.concat();for(let te=0,de=H;te<de;te++){let he=w[te];O=[];for(let be=0,fe=he.length,Ve=fe-1,Pe=be+1;be<fe;be++,Ve++,Pe++)Ve===fe&&(Ve=0),Pe===fe&&(Pe=0),O[be]=k(he[be],he[Ve],he[Pe]);Z.push(O),q=q.concat(O)}let Ie;if(p===0)Ie=Zi.triangulateShape(U,w);else{let te=[],de=[];for(let he=0;he<p;he++){let be=he/p,fe=d*Math.cos(be*Math.PI/2),Ve=L*Math.sin(be*Math.PI/2)+E;for(let Pe=0,We=U.length;Pe<We;Pe++){let je=W(U[Pe],$[Pe],Ve);Se(je.x,je.y,-fe),be===0&&te.push(je)}for(let Pe=0,We=H;Pe<We;Pe++){let je=w[Pe];O=Z[Pe];let it=[];for(let Q=0,gt=je.length;Q<gt;Q++){let $e=W(je[Q],O[Q],Ve);Se($e.x,$e.y,-fe),be===0&&it.push($e)}be===0&&de.push(it)}}Ie=Zi.triangulateShape(te,de)}let B=Ie.length,se=L+E;for(let te=0;te<z;te++){let de=u?W(b[te],q[te],se):b[te];x?(f.copy(F.normals[0]).multiplyScalar(de.x),v.copy(F.binormals[0]).multiplyScalar(de.y),g.copy(T[0]).add(f).add(v),Se(g.x,g.y,g.z)):Se(de.x,de.y,0)}for(let te=1;te<=l;te++)for(let de=0;de<z;de++){let he=u?W(b[de],q[de],se):b[de];x?(f.copy(F.normals[te]).multiplyScalar(he.x),v.copy(F.binormals[te]).multiplyScalar(he.y),g.copy(T[te]).add(f).add(v),Se(g.x,g.y,g.z)):Se(he.x,he.y,h/l*te)}for(let te=p-1;te>=0;te--){let de=te/p,he=d*Math.cos(de*Math.PI/2),be=L*Math.sin(de*Math.PI/2)+E;for(let fe=0,Ve=U.length;fe<Ve;fe++){let Pe=W(U[fe],$[fe],be);Se(Pe.x,Pe.y,h+he)}for(let fe=0,Ve=w.length;fe<Ve;fe++){let Pe=w[fe];O=Z[fe];for(let We=0,je=Pe.length;We<je;We++){let it=W(Pe[We],O[We],be);x?Se(it.x,it.y+T[l-1].y,T[l-1].x+he):Se(it.x,it.y,h+he)}}}ne(),ye();function ne(){let te=s.length/3;if(u){let de=0,he=z*de;for(let be=0;be<B;be++){let fe=Ie[be];ct(fe[2]+he,fe[1]+he,fe[0]+he)}de=l+p*2,he=z*de;for(let be=0;be<B;be++){let fe=Ie[be];ct(fe[0]+he,fe[1]+he,fe[2]+he)}}else{for(let de=0;de<B;de++){let he=Ie[de];ct(he[2],he[1],he[0])}for(let de=0;de<B;de++){let he=Ie[de];ct(he[0]+z*l,he[1]+z*l,he[2]+z*l)}}n.addGroup(te,s.length/3-te,0)}function ye(){let te=s.length/3,de=0;ie(U,de),de+=U.length;for(let he=0,be=w.length;he<be;he++){let fe=w[he];ie(fe,de),de+=fe.length}n.addGroup(te,s.length/3-te,1)}function ie(te,de){let he=te.length;for(;--he>=0;){let be=he,fe=he-1;fe<0&&(fe=te.length-1);for(let Ve=0,Pe=l+p*2;Ve<Pe;Ve++){let We=z*Ve,je=z*(Ve+1),it=de+be+We,Q=de+fe+We,gt=de+fe+je,$e=de+be+je;Qe(it,Q,gt,$e)}}}function Se(te,de,he){c.push(te),c.push(de),c.push(he)}function ct(te,de,he){ke(te),ke(de),ke(he);let be=s.length/3,fe=y.generateTopUV(n,s,be-3,be-2,be-1);at(fe[0]),at(fe[1]),at(fe[2])}function Qe(te,de,he,be){ke(te),ke(de),ke(be),ke(de),ke(he),ke(be);let fe=s.length/3,Ve=y.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);at(Ve[0]),at(Ve[1]),at(Ve[3]),at(Ve[1]),at(Ve[2]),at(Ve[3])}function ke(te){s.push(c[te*3+0]),s.push(c[te*3+1]),s.push(c[te*3+2])}function at(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qc[s.type]().fromJSON(s)),new i(n,e.options)}},Xp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],I=e[s*3],l=e[s*3+1];return[new le(r,a),new le(o,c),new le(I,l)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],I=e[n*3],l=e[n*3+1],h=e[n*3+2],u=e[s*3],d=e[s*3+1],L=e[s*3+2],E=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-l)<Math.abs(a-I)?[new le(a,1-c),new le(I,1-h),new le(u,1-L),new le(E,1-m)]:[new le(o,1-c),new le(l,1-h),new le(d,1-L),new le(p,1-m)]}};function Zp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var un=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),I=o+1,l=c+1,h=e/o,u=t/c,d=[],L=[],E=[],p=[];for(let m=0;m<l;m++){let y=m*u-a;for(let T=0;T<I;T++){let x=T*h-r;L.push(x,-y,0),E.push(0,0,1),p.push(T/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let T=y+I*m,x=y+I*(m+1),F=y+1+I*(m+1),v=y+1+I*m;d.push(T,x,v),d.push(x,F,v)}this.setIndex(d),this.setAttribute("position",new mt(L,3)),this.setAttribute("normal",new mt(E,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Li=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),I=0,l=[],h=new G,u=new G,d=[],L=[],E=[],p=[];for(let m=0;m<=n;m++){let y=[],T=m/n,x=a+T*o,F=e*Math.cos(x),v=Math.sqrt(e*e-F*F),f=0;m===0&&a===0?f=.5/t:m===n&&c===Math.PI&&(f=-.5/t);for(let g=0;g<=t;g++){let M=g/t,b=s+M*r;h.x=-v*Math.cos(b),h.y=F,h.z=v*Math.sin(b),L.push(h.x,h.y,h.z),u.copy(h).normalize(),E.push(u.x,u.y,u.z),p.push(M+f,1-T),y.push(I++)}l.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let T=l[m][y+1],x=l[m][y],F=l[m+1][y],v=l[m+1][y+1];(m!==0||a>0)&&d.push(T,x,v),(m!==n-1||c<Math.PI)&&d.push(x,F,v)}this.setIndex(d),this.setAttribute("position",new mt(L,3)),this.setAttribute("normal",new mt(E,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var as=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],I=[],l=[],h=[],u=new G,d=new G,L=new G;for(let E=0;E<=n;E++){let p=a+E/n*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(y),d.y=(e+t*Math.cos(p))*Math.sin(y),d.z=t*Math.sin(p),I.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),L.subVectors(d,u).normalize(),l.push(L.x,L.y,L.z),h.push(m/s),h.push(E/n)}}for(let E=1;E<=n;E++)for(let p=1;p<=s;p++){let m=(s+1)*E+p-1,y=(s+1)*(E-1)+p-1,T=(s+1)*(E-1)+p,x=(s+1)*E+p;c.push(m,y,x),c.push(y,T,x)}this.setIndex(c),this.setAttribute("position",new mt(I,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(vu(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(vu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Hi={clone:us,merge:en},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zs=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},At=class extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},on=class extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Sn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Sn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ea=class extends rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ks=class extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uo=class extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function t0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function _u(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function n0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Xn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends Xn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nc:r=e,o=2*t-n;break;case Hc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nc:a=e,c=2*n-t;break;case Hc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let I=(n-t)*.5,l=this.valueSize;this._weightPrev=I/(t-o),this._weightNext=I/(c-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,I=c-o,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,L=(n-t)/(s-t),E=L*L,p=E*L,m=-u*p+2*u*E-u*L,y=(1+u)*p+(-1.5-2*u)*E+(-.5+u)*L+1,T=(-1-d)*p+(1.5+d)*E+.5*L,x=d*p-d*E;for(let F=0;F!==o;++F)r[F]=m*a[l+F]+y*a[I+F]+T*a[c+F]+x*a[h+F];return r}},Vo=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,I=c-o,l=(n-t)/(s-t),h=1-l;for(let u=0;u!==o;++u)r[u]=a[I+u]*h+a[c+u]*l;return r}},Bo=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$o=class extends Xn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,I=c-o,l=this.inTangents,h=this.outTangents;if(!l||!h){let L=(n-t)/(s-t),E=1-L;for(let p=0;p!==o;++p)r[p]=a[I+p]*E+a[c+p]*L;return r}let u=o*2,d=e-1;for(let L=0;L!==o;++L){let E=a[I+L],p=a[c+L],m=d*u+L*2,y=h[m],T=h[m+1],x=e*u+L*2,F=l[x],v=l[x+1],f=s0(n,t,y,F,s);r[L]=gd(f,E,T,v,p)}return r}};function gd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function i0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function s0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=gd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=i0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gi(t,this.TimeBufferType),this.values=Gi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gi(e.times,Array),values:Gi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Mr(e.settings)&&(n.settings={inTangents:Gi(e.settings.inTangents,Array),outTangents:Gi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $o(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ki:t=this.InterpolantFactoryMethodDiscrete;break;case Yi:t=this.InterpolantFactoryMethodLinear;break;case xo:t=this.InterpolantFactoryMethodSmooth;break;case Cc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ki;case this.InterpolantFactoryMethodLinear:return Yi;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Mr(this.settings)&&(Su(this.settings.inTangents,e),Su(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Mr(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Vf(s))for(let o=0,c=s.length;o!==c;++o){let I=s[o];if(isNaN(I)){ze("KeyframeTrack: Value is not a valid number.",this,o,I),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,I=e[o],l=e[o+1];if(I!==l&&(o!==1||I!==e[0]))if(s)c=!0;else{let h=o*n,u=h-n,d=h+n;for(let L=0;L!==n;++L){let E=t[h+L];if(E!==t[u+L]||E!==t[d+L]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,I=0;I!==n;++I)t[c+I]=t[o+I];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Mr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Su(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Yi;var gi=class extends dn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Ki;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="color";var Ei=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Ei.prototype.ValueTypeName="number";var Jo=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),I=e*o;for(let l=I+o;I!==l;I+=4)Jt.slerpFlat(r,0,a,I-o,a,I,c);return r}},xi=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends dn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Ki;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Ci.prototype.ValueTypeName="vector";var na=class{constructor(e="",t=-1,n=[],s=ed){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(a0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],I=[];c.push((o+r-1)%r,o,(o+1)%r),I.push(0,1,0);let l=t0(c);c=_u(c,1,l),I=_u(I,1,l),!s&&c[0]===0&&(c.push(r),I.push(I[0])),a.push(new Ei(".morphTargetInfluences["+t[o].name+"]",c,I).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let I=e[o],l=I.name.match(r);if(l&&l.length>1){let h=l[1],u=s[h];u||(s[h]=u=[]),u.push(I)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function r0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ei;case"vector":case"vector2":case"vector3":case"vector4":return Ci;case"color":return ta;case"quaternion":return xi;case"bool":case"boolean":return gi;case"string":return yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function a0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=r0(i.type);if(i.times===void 0){let n=[],s=[];n0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Mr(i.settings)&&(t.settings={inTangents:Gi(i.settings.inTangents,Float32Array),outTangents:Gi(i.settings.outTangents,Float32Array)}),t}var Bn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Fu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Fu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var jo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,I=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return I.push(l,h),this},this.removeHandler=function(l){let h=I.indexOf(l);return h!==-1&&I.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=I.length;h<u;h+=2){let d=I[h],L=I[h+1];if(d.global&&(d.lastIndex=0),d.test(l))return L}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new jo,Zn=class{constructor(e){this.manager=e!==void 0?e:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ui={},Bc=class extends Error{constructor(e,t){super(e),this.response=t}},Ys=class extends Zn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Bn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:s});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(I=>{if(I.status===200||I.status===0){if(I.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||I.body===void 0||I.body.getReader===void 0)return I;let l=ui[e],h=I.body.getReader(),u=I.headers.get("X-File-Size")||I.headers.get("Content-Length"),d=u?parseInt(u):0,L=d!==0,E=0,p=new ReadableStream({start(m){y();function y(){h.read().then(({done:T,value:x})=>{if(T)m.close();else{E+=x.byteLength;let F=new ProgressEvent("progress",{lengthComputable:L,loaded:E,total:d});for(let v=0,f=l.length;v<f;v++){let g=l[v];g.onProgress&&g.onProgress(F)}m.enqueue(x),y()}},T=>{m.error(T)})}}});return new Response(p)}else throw new Bc(`fetch for "${I.url}" responded with ${I.status}: ${I.statusText}`,I)}).then(I=>{switch(c){case"arraybuffer":return I.arrayBuffer();case"blob":return I.blob();case"document":return I.text().then(l=>new DOMParser().parseFromString(l,o));case"json":return I.json();default:if(o==="")return I.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return I.arrayBuffer().then(L=>d.decode(L))}}}).then(I=>{Bn.add(`file:${e}`,I);let l=ui[e];delete ui[e];for(let h=0,u=l.length;h<u;h++){let d=l[h];d.onLoad&&d.onLoad(I)}}).catch(I=>{let l=ui[e];if(l===void 0)throw this.manager.itemError(e),I;delete ui[e];for(let h=0,u=l.length;h<u;h++){let d=l[h];d.onError&&d.onError(I)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ws=new WeakMap,ko=class extends Zn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=ws.get(a);h===void 0&&(h=[],ws.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Ns("img");function c(){l(),t&&t(this);let h=ws.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}ws.delete(this),r.manager.itemEnd(e)}function I(h){l(),s&&s(h),Bn.remove(`image:${e}`);let u=ws.get(this)||[];for(let d=0;d<u.length;d++){let L=u[d];L.onError&&L.onError(h)}ws.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function l(){o.removeEventListener("load",c,!1),o.removeEventListener("error",I,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",I,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ia=class extends Zn{constructor(e){super(e)}load(e,t,n,s){let r=new zt,a=new ko(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},os=class extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sa=class extends os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pc=new Ue,bu=new G,Mu=new G,er=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(bu),Mu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,I=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+I,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+I,0,0,.5,.5,0,0,0,1),t.multiply(Pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lo=new G,go=new Jt,Vn=new G,ra=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lo,go,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,go,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Lo,go,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,go,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new G,Ru=new le,wu=new le,Nt=class extends ra{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Ru,wu),t.subVectors(wu,Ru)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,I=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/I,s*=a.width/c,n*=a.height/I}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$c=class extends er{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=es*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},aa=class extends os{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new $c}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Jc=class extends er{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0}},Is=class extends os{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vi=class extends ra{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let I=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=I*this.view.offsetX,a=r+I*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jc=class extends er{constructor(){super(new vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Gc=new WeakMap,oa=class extends Zn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(I=>{Gc.has(a)===!0?(s&&s(Gc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(I),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(I){return I.blob()}).then(function(I){return createImageBitmap(I,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(I){return Bn.add(`image-bitmap:${e}`,I),t&&t(I),r.manager.itemEnd(e),I}).catch(function(I){s&&s(I),Gc.set(c,I),Bn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Bn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var As=-90,Ps=1,tr=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(As,Ps,e,t);s.layers=this.layers,this.add(s);let r=new Nt(As,Ps,e,t);r.layers=this.layers,this.add(r);let a=new Nt(As,Ps,e,t);a.layers=this.layers,this.add(a);let o=new Nt(As,Ps,e,t);o.layers=this.layers,this.add(o);let c=new Nt(As,Ps,e,t);c.layers=this.layers,this.add(c);let I=new Nt(As,Ps,e,t);I.layers=this.layers,this.add(I)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let I of t)this.remove(I);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let I of t)this.add(I),I.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,I,l]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),L=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,I),n.texture.mipmapsAutoUpdate=E,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(h,u,d),e.xr.enabled=L,n.texture.needsPMREMUpdate=!0}},Wo=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ia=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=o0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function o0(){this._document.hidden===!1&&this.reset()}var yl="\\[\\]\\.:\\/",I0=new RegExp("["+yl+"]","g"),vl="[^"+yl+"]",c0="[^"+yl.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",vl),h0=/(WCOD+)?/.source.replace("WCOD",c0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),f0=new RegExp("^"+l0+h0+u0+d0+"$"),p0=["material","materials","bones","map"],Eo=["__proto__","constructor","prototype"],kc=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(I0,"")}static parseTrackName(e){let t=f0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Eo.includes(n)||Eo.includes(t.objectIndex)||Eo.includes(s)||Eo.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let I=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===I){I=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(I!==void 0){if(e[I]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[I]}}let a=e[s];if(a===void 0){let I=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+I+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=kc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BE=new Float32Array(1);var Wc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function _l(i,e,t,n){let s=m0(n);switch(t){case ol:return i*e;case nI:return i*e/s.components*s.byteLength;case iI:return i*e/s.components*s.byteLength;case Ni:return i*e*2/s.components*s.byteLength;case sI:return i*e*2/s.components*s.byteLength;case Il:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case rI:return i*e*4/s.components*s.byteLength;case xa:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oI:case cI:return Math.max(i,16)*Math.max(e,8)/4;case aI:case II:return Math.max(i,8)*Math.max(e,8)/2;case lI:case hI:case dI:case fI:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uI:case Sa:case pI:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mI:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case LI:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gI:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case EI:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xI:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yI:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vI:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _I:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case SI:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case TI:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case FI:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bI:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case MI:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case RI:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wI:case AI:case PI:return Math.ceil(i/4)*Math.ceil(e/4)*16;case GI:case QI:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ta:case CI:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(i){switch(i){case fn:case il:return{byteLength:1,components:1};case rr:case sl:case kt:return{byteLength:2,components:1};case eI:case tI:return{byteLength:2,components:4};case zn:case Yo:case In:return{byteLength:4,components:1};case rl:case al:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ud(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function g0(i){let e=new WeakMap;function t(c,I){let l=c.array,h=c.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(I,d),i.bufferData(I,l,h),c.onUploadCallback();let L;if(l instanceof Float32Array)L=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)L=i.HALF_FLOAT;else if(l instanceof Uint16Array)L=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)L=i.SHORT;else if(l instanceof Uint32Array)L=i.UNSIGNED_INT;else if(l instanceof Int32Array)L=i.INT;else if(l instanceof Int8Array)L=i.BYTE;else if(l instanceof Uint8Array)L=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)L=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:L,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,I,l){let h=I.array,u=I.updateRanges;if(i.bindBuffer(l,c),u.length===0)i.bufferSubData(l,0,h);else{u.sort(s);let d=0;for(let L=1;L<u.length;L++){let E=u[d],p=u[L];p.start<=E.start+E.count+1?E.count=Math.max(E.count,p.start+p.count-E.start):(++d,u[d]=p)}u.length=d+1;for(let L=0,E=u.length;L<E;L++){let p=u[L];i.bufferSubData(l,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}I.clearUpdateRanges()}I.onUploadCallback()}function s(c,I){return c.start-I.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let I=e.get(c);I&&(i.deleteBuffer(I.buffer),e.delete(c))}function o(c,I){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=e.get(c);if(l===void 0)e.set(c,t(c,I));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,c,I),l.version=c.version}}return{get:r,remove:a,update:o}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,F0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D0=`#define PI 3.141592653589793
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
} // validated`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lm=`#ifdef USE_ANISOTROPY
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
}`,Lm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mm=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Um=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eL=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tL=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nL=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iL=`float getShadowMask() {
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
}`,sL=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rL=`#ifdef USE_SKINNING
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
#endif`,aL=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oL=`#ifdef USE_SKINNING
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
#endif`,IL=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cL=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lL=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hL=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uL=`#ifdef USE_TRANSMISSION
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
#endif`,dL=`#ifdef USE_TRANSMISSION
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
#endif`,fL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LL=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gL=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,EL=`uniform sampler2D t2D;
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
}`,xL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yL=`uniform float backgroundBlurriness;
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
}`,vL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_L=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SL=`#include <common>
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
}`,TL=`#if DEPTH_PACKING == 3200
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
}`,FL=`#define DISTANCE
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
}`,bL=`#define DISTANCE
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
}`,ML=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,RL=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wL=`uniform float scale;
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
}`,AL=`uniform vec3 diffuse;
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
}`,PL=`#include <common>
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
}`,GL=`uniform vec3 diffuse;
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
}`,QL=`#define LAMBERT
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
}`,CL=`#define LAMBERT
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
}`,OL=`#define MATCAP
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
}`,NL=`#define MATCAP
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
}`,HL=`#define NORMAL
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
}`,zL=`#define NORMAL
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
}`,qL=`#define PHONG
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
}`,UL=`#define PHONG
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
}`,DL=`#define STANDARD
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
}`,VL=`#define STANDARD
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
}`,BL=`#define TOON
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
}`,$L=`#define TOON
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
}`,JL=`uniform float size;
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
}`,jL=`uniform vec3 diffuse;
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
}`,kL=`#include <common>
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
}`,WL=`uniform vec3 color;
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
}`,XL=`uniform float rotation;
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
}`,ZL=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:E0,alphahash_pars_fragment:x0,alphamap_fragment:y0,alphamap_pars_fragment:v0,alphatest_fragment:_0,alphatest_pars_fragment:S0,aomap_fragment:T0,aomap_pars_fragment:F0,batching_pars_vertex:b0,batching_vertex:M0,begin_vertex:R0,beginnormal_vertex:w0,bsdfs:A0,iridescence_fragment:P0,bumpmap_pars_fragment:G0,clipping_planes_fragment:Q0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:N0,color_fragment:H0,color_pars_fragment:z0,color_pars_vertex:q0,color_vertex:U0,common:D0,defaultnormal_vertex:V0,displacementmap_pars_vertex:B0,displacementmap_vertex:$0,emissivemap_fragment:J0,emissivemap_pars_fragment:j0,colorspace_fragment:k0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:K0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:lm,envmap_vertex:em,fog_vertex:tm,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:am,lights_lambert_fragment:om,lights_lambert_pars_fragment:Im,lights_pars_begin:cm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:dm,lights_phong_pars_fragment:fm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:Lm,lights_fragment_maps:gm,lights_fragment_end:Em,lightprobes_pars_fragment:xm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:Sm,map_fragment:Tm,map_pars_fragment:Fm,map_particle_fragment:bm,map_particle_pars_fragment:Mm,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Am,morphcolor_vertex:Pm,morphnormal_vertex:Gm,morphtarget_pars_vertex:Qm,morphtarget_vertex:Cm,normal_fragment_begin:Om,normal_fragment_maps:Nm,normal_pars_fragment:Hm,normal_pars_vertex:zm,normal_vertex:qm,normalmap_pars_fragment:Um,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:$m,opaque_fragment:Jm,packing:jm,premultiplied_alpha_fragment:km,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:Zm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:eL,shadowmap_pars_vertex:tL,shadowmap_vertex:nL,shadowmask_pars_fragment:iL,skinbase_vertex:sL,skinning_pars_vertex:rL,skinning_vertex:aL,skinnormal_vertex:oL,specularmap_fragment:IL,specularmap_pars_fragment:cL,tonemapping_fragment:lL,tonemapping_pars_fragment:hL,transmission_fragment:uL,transmission_pars_fragment:dL,uv_pars_fragment:fL,uv_pars_vertex:pL,uv_vertex:mL,worldpos_vertex:LL,background_vert:gL,background_frag:EL,backgroundCube_vert:xL,backgroundCube_frag:yL,cube_vert:vL,cube_frag:_L,depth_vert:SL,depth_frag:TL,distance_vert:FL,distance_frag:bL,equirect_vert:ML,equirect_frag:RL,linedashed_vert:wL,linedashed_frag:AL,meshbasic_vert:PL,meshbasic_frag:GL,meshlambert_vert:QL,meshlambert_frag:CL,meshmatcap_vert:OL,meshmatcap_frag:NL,meshnormal_vert:HL,meshnormal_frag:zL,meshphong_vert:qL,meshphong_frag:UL,meshphysical_vert:DL,meshphysical_frag:VL,meshtoon_vert:BL,meshtoon_frag:$L,points_vert:JL,points_frag:jL,shadow_vert:kL,shadow_frag:WL,sprite_vert:XL,sprite_frag:ZL},Aa=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ct(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Hn});r.uniforms.tEquirect.value=t;let a=new rt(s,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=Ht),new tr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},zI=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tr(1,10,null),this._boxMesh=new rt(new Ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Si||e.mapping===Oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qI(i,e,t){return new Aa(i,{minFilter:ei,generateMipmaps:e,type:kt,colorSpace:sn,depthBuffer:t})}function Ir(i,e,t){return new an({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:jt,blending:Hn,depthTest:!1,depthWrite:!1})}function xd(i){return Ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yd(i){return Ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var KL=256,vd=256,YL=512,Fl=class{constructor(e){this._cubeMapGenerator=new zI(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ma(6/r),16),KL),o=Math.min(2*a,vd),c=2/o,I=2/a,l=Math.max(Math.sqrt(Math.max(r*r-I*I/3-c*c/6,0)),.25*I);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=qI(a,!1,!1),n.texture.minFilter=Ht);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eg());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(l*l),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Si||e.mapping===Oi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ma(s),vd),YL);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qI(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function eg(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ii={basic:{uniforms:en([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:en([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:en([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:en([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:en([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Oe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:en([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:en([Te.points,Te.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:en([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:en([Te.common,Te.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:en([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:en([Te.sprite,Te.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:en([Te.common,Te.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:en([Te.lights,Te.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ii.physical={uniforms:en([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var NI={r:0,b:0,g:0},tg=new Ue,Dd=new Je;Dd.set(-1,0,0,0,1,0,0,0,1);function ng(i,e,t,n,s,r){let a=new Oe(0),o=s===!0?0:1,c,I,l=null,h=0,u=null,d=new WeakMap,L=null;function E(F){let v=F.isScene===!0?F.background:null;if(v&&v.isTexture){let f=v.mapping;(f===Si||f===Oi||f===La||f===ga)&&F.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(F):v=e.get(v)}return v}function p(F){let v=F.background,f=d.get(F);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},d.set(F,f));let g=F.backgroundBlurriness;if(f.texture!==v||f.version!==v.pmremVersion||f.blurriness!==g){let M=v.image;if(!(M&&(v.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;L===null&&(L=new Fl(i)),f.renderTarget=L.fromTexture(v,g,f.renderTarget),f.texture!==v&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),v.addEventListener("dispose",f.onTextureDispose),f.texture=v),f.version=v.pmremVersion,f.blurriness=g}return f.renderTarget.texture}function m(F){let v=!1,f=E(F);f===null?T(a,o):f&&f.isColor&&(T(f,1),v=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?t.buffers.color.setClear(0,0,0,1,r):g==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(F,v){let f=E(v);f&&f.isCubeTexture?(I===void 0&&(I=new rt(new Ct(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:us(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),I.geometry.deleteAttribute("normal"),I.geometry.deleteAttribute("uv"),I.onBeforeRender=function(g,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(I.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(I)),I.material.uniforms.envMap.value=f,I.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,I.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,I.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(v.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&I.material.uniforms.backgroundRotation.value.premultiply(Dd),I.material.toneMapped=Ze.getTransfer(f.colorSpace)!==dt,(l!==f||h!==f.version||u!==i.toneMapping)&&(I.material.needsUpdate=!0,l=f,h=f.version,u=i.toneMapping),I.layers.enableAll(),F.unshift(I,I.geometry,I.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new rt(new un(2,2),new an({name:"BackgroundMaterial",uniforms:us(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(f.colorSpace)!==dt,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(l!==f||h!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,l=f,h=f.version,u=i.toneMapping),c.layers.enableAll(),F.unshift(c,c.geometry,c.material,0,0,null))}function T(F,v){F.getRGB(NI,xl(i)),t.buffers.color.setClear(NI.r,NI.g,NI.b,v,r)}function x(){I!==void 0&&(I.geometry.dispose(),I.material.dispose(),I=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,L!==null&&(L.dispose(),L=null)}return{getClearColor:function(){return a},setClearColor:function(F,v=1){a.set(F),o=v,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(F){o=F,T(a,o)},render:m,addToRenderList:y,dispose:x}}function ig(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(w,N,P,H,U){let W=!1,z=h(w,H,P,N);r!==z&&(r=z,I(r.object)),W=d(w,H,P,U),W&&L(w,H,P,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(w,N,P,H),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function I(w){return i.bindVertexArray(w)}function l(w){return i.deleteVertexArray(w)}function h(w,N,P,H){let U=H.wireframe===!0,W=n[N.id];W===void 0&&(W={},n[N.id]=W);let z=w.isInstancedMesh===!0?w.id:0,k=W[z];k===void 0&&(k={},W[z]=k);let $=k[P.id];$===void 0&&($={},k[P.id]=$);let Z=$[U];return Z===void 0&&(Z=u(c()),$[U]=Z),Z}function u(w){let N=[],P=[],H=[];for(let U=0;U<t;U++)N[U]=0,P[U]=0,H[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:H,object:w,attributes:{},index:null}}function d(w,N,P,H){let U=r.attributes,W=N.attributes,z=0,k=P.getAttributes();for(let $ in k)if(k[$].location>=0){let O=U[$],q=W[$];if(q===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),O===void 0||O.attribute!==q||q&&O.data!==q.data)return!0;z++}return r.attributesNum!==z||r.index!==H}function L(w,N,P,H){let U={},W=N.attributes,z=0,k=P.getAttributes();for(let $ in k)if(k[$].location>=0){let O=W[$];O===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(O=w.instanceColor));let q={};q.attribute=O,O&&O.data&&(q.data=O.data),U[$]=q,z++}r.attributes=U,r.attributesNum=z,r.index=H}function E(){let w=r.newAttributes;for(let N=0,P=w.length;N<P;N++)w[N]=0}function p(w){m(w,0)}function m(w,N){let P=r.newAttributes,H=r.enabledAttributes,U=r.attributeDivisors;P[w]=1,H[w]===0&&(i.enableVertexAttribArray(w),H[w]=1),U[w]!==N&&(i.vertexAttribDivisor(w,N),U[w]=N)}function y(){let w=r.newAttributes,N=r.enabledAttributes;for(let P=0,H=N.length;P<H;P++)N[P]!==w[P]&&(i.disableVertexAttribArray(P),N[P]=0)}function T(w,N,P,H,U,W,z){z===!0?i.vertexAttribIPointer(w,N,P,U,W):i.vertexAttribPointer(w,N,P,H,U,W)}function x(w,N,P,H){E();let U=H.attributes,W=P.getAttributes(),z=N.defaultAttributeValues;for(let k in W){let $=W[k];if($.location>=0){let Z=U[k];if(Z===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),Z!==void 0){let O=Z.normalized,q=Z.itemSize,Ie=e.get(Z);if(Ie===void 0)continue;let B=Ie.buffer,se=Ie.type,ne=Ie.bytesPerElement,ye=se===i.INT||se===i.UNSIGNED_INT||Z.gpuType===Yo;if(Z.isInterleavedBufferAttribute){let ie=Z.data,Se=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,ct=Z.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let Qe=0;Qe<$.locationSize;Qe++)m($.location+Qe,ie.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Qe=0;Qe<$.locationSize;Qe++)p($.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Qe=0;Qe<$.locationSize;Qe++)T($.location+Qe,q/$.locationSize,se,O,Se*ne,(ct+q/$.locationSize*Qe)*ne,ye)}else{if(Z.isInstancedBufferAttribute){for(let ie=0;ie<$.locationSize;ie++)m($.location+ie,Z.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ie=0;ie<$.locationSize;ie++)p($.location+ie);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ie=0;ie<$.locationSize;ie++)T($.location+ie,q/$.locationSize,se,O,q*ne,q/$.locationSize*ie*ne,ye)}}else if(z!==void 0){let O=z[k];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv($.location,O);break;case 3:i.vertexAttrib3fv($.location,O);break;case 4:i.vertexAttrib4fv($.location,O);break;default:i.vertexAttrib1fv($.location,O)}}}}y()}function F(){M();for(let w in n){let N=n[w];for(let P in N){let H=N[P];for(let U in H){let W=H[U];for(let z in W)l(W[z].object),delete W[z];delete H[U]}}delete n[w]}}function v(w){if(n[w.id]===void 0)return;let N=n[w.id];for(let P in N){let H=N[P];for(let U in H){let W=H[U];for(let z in W)l(W[z].object),delete W[z];delete H[U]}}delete n[w.id]}function f(w){for(let N in n){let P=n[N];for(let H in P){let U=P[H];if(U[w.id]===void 0)continue;let W=U[w.id];for(let z in W)l(W[z].object),delete W[z];delete U[w.id]}}}function g(w){for(let N in n){let P=n[N],H=w.isInstancedMesh===!0?w.id:0,U=P[H];if(U!==void 0){for(let W in U){let z=U[W];for(let k in z)l(z[k].object),delete z[k];delete U[W]}delete P[H],Object.keys(P).length===0&&delete n[N]}}}function M(){b(),a=!0,r!==s&&(r=s,I(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:b,dispose:F,releaseStatesOfGeometry:v,releaseStatesOfObject:g,releaseStatesOfProgram:f,initAttributes:E,enableAttribute:p,disableUnusedAttributes:y}}function sg(i,e,t){let n;function s(c){n=c}function r(c,I){i.drawArrays(n,c,I),t.update(I,n,1)}function a(c,I,l){l!==0&&(i.drawArraysInstanced(n,c,I,l),t.update(I,n,l))}function o(c,I,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,I,0,l);let u=0;for(let d=0;d<l;d++)u+=I[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Fn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let g=f===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==fn&&f!==In&&!g&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let I=t.precision!==void 0?t.precision:"highp",l=c(I);l!==I&&(Ce("WebGLRenderer:",I,"not supported, using",l,"instead."),I=l);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),L=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:I,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:L,maxTextureSize:E,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:x,maxSamples:F,samples:v}}function ag(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let L=h.clippingPlanes,E=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||L===null||L.length===0||r&&!p)r?l(null):I();else{let y=r?0:n,T=y*4,x=m.clippingState||null;c.value=x,x=l(L,u,T,d);for(let F=0;F!==T;++F)x[F]=t[F];m.clippingState=x,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=y}};function I(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(h,u,d,L){let E=h!==null?h.length:0,p=null;if(E!==0){if(p=c.value,L!==!0||p===null){let m=d+E*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,x=d;T!==E;++T,x+=4)a.copy(h[T]).applyMatrix4(y,o),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,p}}var _d=256,og=3,Ig=20,Vd=256,Bd=16,cg=3,lg=new G,hg=new Oe,zi=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zI(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=lg}=r,c=this._renderer;this._setSize(a);let I=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,L=c.autoClearStencil,E=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,E===null&&(e.background=c.getClearColor(hg));let p=new tr(n,s,l);return p.position.copy(o),p.update(c,e),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=L,e.background=E,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(I,t)),this._applyPMREM(I),I}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_d,Ma(e))}_fromTexture(e,t){e.mapping===Si||e.mapping===Oi?this._setSize(e.image.length===0?_d:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qI(e,!1,!1),n=Math.log2(e)-og;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qI(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ug(),this._integrationMaterial=dg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-cg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Vd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ug(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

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
	`)}function dg(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bd}},`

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
	`)}function fg(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ig}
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
	`)}function pg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===La||d===ga)if(e.has(u)){let L=e.get(u).texture;return o(L,u.mapping)}else{let L=u.image;if(L&&L.height>0){let E=new Aa(L.height);return E.fromEquirectangularTexture(i,u),e.set(u,E),u.addEventListener("dispose",I),o(E.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,L=d===La||d===ga,E=d===Si||d===Oi;if(L||E){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new zi(i)),p=L?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return L&&y&&y.height>0||E&&y&&c(y)?(n===null&&(n=new zi(i)),p=L?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",l),p.texture):null}}}return u}function o(u,d){return d===La?u.mapping=Si:d===ga&&(u.mapping=Oi),u}function c(u){let d=0,L=6;for(let E=0;E<L;E++)u[E]!==void 0&&d++;return d===L}function I(u){let d=u.target;d.removeEventListener("dispose",I);let L=e.get(d);L!==void 0&&(e.delete(d),L.dispose())}function l(u){let d=u.target;d.removeEventListener("dispose",l);let L=t.get(d);L!==void 0&&(t.delete(d),L.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function mg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Sn("WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(L=>delete s[L]);function o(L){c(L.target)}function c(L){L.index!==null&&e.remove(L.index);for(let p in L.attributes)e.remove(L.attributes[p]);L.removeEventListener("dispose",o),delete s[L.id],a.unregister(L);let E=r.get(L);E&&(e.remove(E),r.delete(L)),n.releaseStatesOfGeometry(L),L.isInstancedBufferGeometry===!0&&delete L._maxInstanceCount,t.memory.geometries--}function I(L,E){return s[E.id]!==void 0||(E.addEventListener("dispose",o),s[E.id]=new WeakRef(E),a.register(E,E.id,E),t.memory.geometries++),E}function l(L){let E=L.attributes;for(let p in E)e.update(E[p],i.ARRAY_BUFFER)}function h(L){let E=L.index,p=L.attributes.position,m=0;if(p===void 0)return;let y=E!==null?E.count:p.count-1,T=p.count>=65535?Ds:Us,x=new T(Math.ceil(y/3)*6,1),F=x.array;if(E!==null){let f=E.array;m=E.version;for(let g=0,M=0;g<y;g+=3){let b=f[g+0],w=f[g+1],N=f[g+2];F[M++]=b,F[M++]=w,F[M++]=w,F[M++]=N,F[M++]=N,F[M++]=b}}else{m=p.version;for(let f=0,g=0;f<y;f+=3){let M=f+0,b=f+1,w=f+2;F[g++]=M,F[g++]=b,F[g++]=b,F[g++]=w,F[g++]=w,F[g++]=M}}x.version=m;let v=r.get(L);v&&e.remove(v),r.set(L,x)}function u(L){let E=r.get(L);if(E){let p=L.index;p!==null&&E.version<p.version&&h(L)}else h(L);return r.get(L)}function d(){for(let L in s){let E=s[L].deref();E!==void 0&&c(E)}}return{get:I,update:l,getWireframeAttribute:u,dispose:d}}function gg(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*a),t.update(u,n,1)}function I(h,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,h*a,d),t.update(u,n,d))}function l(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,d);let E=0;for(let p=0;p<d;p++)E+=u[p];t.update(E,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=I,this.renderMultiDraw=l}function Eg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xg(i,e,t){let n=new WeakMap,s=new ht;function r(a,o,c){let I=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(o);if(u===void 0||u.count!==h){let M=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,L=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;d===!0&&(T=1),L===!0&&(T=2),E===!0&&(T=3);let x=o.attributes.position.count*T,F=1;x>e.maxTextureSize&&(F=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let v=new Float32Array(x*F*4*h),f=new Cr(v,x,F,h);f.type=In,f.needsUpdate=!0;let g=T*4;for(let b=0;b<h;b++){let w=p[b],N=m[b],P=y[b],H=x*F*4*b;for(let U=0;U<w.count;U++){let W=U*g;d===!0&&(s.fromBufferAttribute(w,U),v[H+W+0]=s.x,v[H+W+1]=s.y,v[H+W+2]=s.z,v[H+W+3]=0),L===!0&&(s.fromBufferAttribute(N,U),v[H+W+4]=s.x,v[H+W+5]=s.y,v[H+W+6]=s.z,v[H+W+7]=0),E===!0&&(s.fromBufferAttribute(P,U),v[H+W+8]=s.x,v[H+W+9]=s.y,v[H+W+10]=s.z,v[H+W+11]=P.itemSize===4?s.w:1)}}u={count:h,texture:f,size:new le(x,F)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let E=0;E<I.length;E++)d+=I[E];let L=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",L),c.getUniforms().setValue(i,"morphTargetInfluences",I)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function yg(i,e,t,n,s){let r=new WeakMap;function a(I){let l=s.render.frame,h=I.geometry,u=e.get(I,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),I.isInstancedMesh&&(I.hasEventListener("dispose",c)===!1&&I.addEventListener("dispose",c),r.get(I)!==l&&(t.update(I.instanceMatrix,i.ARRAY_BUFFER),I.instanceColor!==null&&t.update(I.instanceColor,i.ARRAY_BUFFER),r.set(I,l))),I.isSkinnedMesh){let d=I.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function c(I){let l=I.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}var vg={[la]:"LINEAR_TONE_MAPPING",[ha]:"REINHARD_TONE_MAPPING",[ua]:"CINEON_TONE_MAPPING",[da]:"ACES_FILMIC_TONE_MAPPING",[pa]:"AGX_TONE_MAPPING",[ma]:"NEUTRAL_TONE_MAPPING",[fa]:"CUSTOM_TONE_MAPPING"};function _g(i,e,t,n,s,r){let a=new qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,I=null,l=new Tt;l.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new mt([0,2,0,0,2,0],2));let h=new Zs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new rt(l,h),d=new vi(-1,1,1,-1,0,1),L=null,E=null,p=!1,m,y=null,T=[],x=!1,F=performance.now();this.setSize=function(v,f){a.setSize(v,f),o!==null&&o.setSize(v,f),c!==null&&c.setSize(v,f);for(let g=0;g<T.length;g++){let M=T[g];M.setSize&&M.setSize(v,f)}},this.setEffects=function(v){T=v,x=T.length>0&&T[0].isRenderPass===!0;let f=a.width,g=a.height;T.length>0&&o===null&&(o=new qt(f,g,{type:kt,depthBuffer:!1,stencilBuffer:!1}),c=new qt(f,g,{type:kt,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&T.some(b=>b.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&I===null&&(I=new mi(f,g),r===!0&&(I.format=ti,I.type=hs)),a.dispose(),a.depthTexture=M?I:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let b=0;b<T.length;b++){let w=T[b];w.setSize&&w.setSize(f,g),M&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(I)}},this.begin=function(v,f){if(p||v.toneMapping===Yn&&T.length===0)return!1;if(y=f,f!==null){let g=f.width,M=f.height;(a.width!==g||a.height!==M)&&this.setSize(g,M)}return x===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Yn,!0},this.hasRenderPass=function(){return x},this.end=function(v){v.toneMapping=m,p=!0;let f=performance.now(),g=(f-F)/1e3;F=f;let M=a,b=o;for(let w=0;w<T.length;w++){let N=T[w];N.enabled!==!1&&(N.render(v,b,M,g),N.needsSwap!==!1&&(M=b,b=b===o?c:o))}if(L!==v.outputColorSpace||E!==v.toneMapping){L=v.outputColorSpace,E=v.toneMapping,h.defines={},Ze.getTransfer(L)===dt&&(h.defines.SRGB_TRANSFER="");let w=vg[E];w&&(h.defines[w]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(y),v.render(u,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),I!==null&&I.dispose(),l.dispose(),h.dispose()}}var $d=new zt,Jd=new mi(1,1),jd=new Br(1),kd=new Cr,Wd=new Ao,Xd=new Vr,Sd=[],Td=[],Fd=new Float32Array(16),bd=new Float32Array(9),Md=new Float32Array(4);function cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function DI(i,e){let t=Td[e];t===void 0&&(t=new Int32Array(e),Td[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function Mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Dt(t,n))return;Md.set(n),i.uniformMatrix2fv(this.addr,!1,Md),Vt(t,n)}}function Rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Dt(t,n))return;bd.set(n),i.uniformMatrix3fv(this.addr,!1,bd),Vt(t,n)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Dt(t,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),Vt(t,n)}}function Ag(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function VI(i){return i.version===0&&(i.compareFunction=dl,i.needsUpdate=!0),i}function zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=VI(Jd):r=$d,t.setTexture2D(e||r,s)}function qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wd,s)}function Ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=VI(jd):r=Xd,t.setTextureCube(e||r,s)}function Dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||kd,s)}function Vg(i){switch(i){case 5126:return Sg;case 35664:return Tg;case 35665:return Fg;case 35666:return bg;case 35674:return Mg;case 35675:return Rg;case 35676:return wg;case 5124:case 35670:return Ag;case 35667:case 35671:return Pg;case 35668:case 35672:return Gg;case 35669:case 35673:return Qg;case 5125:return Cg;case 36294:return Og;case 36295:return Ng;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Dg}}function Bg(i,e){i.uniform1fv(this.addr,e)}function $g(i,e){let t=cr(e,this.size,2);i.uniform2fv(this.addr,t)}function Jg(i,e){let t=cr(e,this.size,3);i.uniform3fv(this.addr,t)}function jg(i,e){let t=cr(e,this.size,4);i.uniform4fv(this.addr,t)}function kg(i,e){let t=cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wg(i,e){let t=cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xg(i,e){let t=cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zg(i,e){i.uniform1iv(this.addr,e)}function Kg(i,e){i.uniform2iv(this.addr,e)}function Yg(i,e){i.uniform3iv(this.addr,e)}function e1(i,e){i.uniform4iv(this.addr,e)}function t1(i,e){i.uniform1uiv(this.addr,e)}function n1(i,e){i.uniform2uiv(this.addr,e)}function i1(i,e){i.uniform3uiv(this.addr,e)}function s1(i,e){i.uniform4uiv(this.addr,e)}function r1(i,e,t){let n=this.cache,s=e.length,r=DI(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=VI(Jd):a=$d;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function a1(i,e,t){let n=this.cache,s=e.length,r=DI(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wd,r[a])}function o1(i,e,t){let n=this.cache,s=e.length,r=DI(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=VI(jd):a=Xd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function I1(i,e,t){let n=this.cache,s=e.length,r=DI(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||kd,r[a])}function c1(i){switch(i){case 5126:return Bg;case 35664:return $g;case 35665:return Jg;case 35666:return jg;case 35674:return kg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return Zg;case 35667:case 35671:return Kg;case 35668:case 35672:return Yg;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return I1}}var bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vg(t.type)}},Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c1(t.type)}},Rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Sl=/(\w+)(\])?(\[|\.)?/g;function Rd(i,e){i.seq.push(e),i.map[e.id]=e}function l1(i,e,t){let n=i.name,s=n.length;for(Sl.lastIndex=0;;){let r=Sl.exec(n),a=Sl.lastIndex,o=r[1],c=r[2]==="]",I=r[3];if(c&&(o=o|0),I===void 0||I==="["&&a+2===s){Rd(t,I===void 0?new bl(o,i,e):new Ml(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Rl(o),Rd(t,h)),t=h}}}var or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);l1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function wd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var h1=37297,u1=0;function d1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ad=new Je;function f1(i){Ze._getMatrix(Ad,Ze.workingColorSpace,i);let e=`mat3( ${Ad.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+d1(i.getShaderSource(e),o)}else return r}function p1(i,e){let t=f1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m1={[la]:"Linear",[ha]:"Reinhard",[ua]:"Cineon",[da]:"ACESFilmic",[pa]:"AgX",[ma]:"Neutral",[fa]:"Custom"};function L1(i,e){let t=m1[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var HI=new G;function g1(){Ze.getLuminanceCoefficients(HI);let i=HI.x.toFixed(4),e=HI.y.toFixed(4),t=HI.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function x1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function y1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function wa(i){return i!==""}function Gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v1=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(i){return i.replace(v1,_1)}function _1(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wl(t)}var S1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(i){return i.replace(S1,T1)}function T1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var F1={[ca]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function b1(i){return F1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M1={[Oi]:"ENVMAP_MODE_REFRACTION"};function R1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":M1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w1={[Zo]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function A1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w1[i.combine]||"ENVMAP_BLENDING_NONE"}function P1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=b1(t),I=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=R1(t),h=A1(t),u=E1(t),d=x1(r),L=s.createProgram(),E,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(wa).join(`
`),E.length>0&&(E+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(wa).join(`
`),p.length>0&&(p+=`
`)):(E=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),p=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+I:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Yn?L1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,p1("linearToOutputTexel",t.outputColorSpace),g1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),a=wl(a),a=Gd(a,t),a=Qd(a,t),o=wl(o),o=Gd(o,t),o=Qd(o,t),a=Cd(a),o=Cd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,E=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,p=["#define varying in",t.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+E+a,T=m+p+o,x=wd(s,s.VERTEX_SHADER,y),F=wd(s,s.FRAGMENT_SHADER,T);s.attachShader(L,x),s.attachShader(L,F),t.index0AttributeName!==void 0?s.bindAttribLocation(L,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(L,0,"position"),s.linkProgram(L);function v(b){if(i.debug.checkShaderErrors){let w=s.getProgramInfoLog(L)||"",N=s.getShaderInfoLog(x)||"",P=s.getShaderInfoLog(F)||"",H=w.trim(),U=N.trim(),W=P.trim(),z=!0,k=!0;if(s.getProgramParameter(L,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,L,x,F);else{let $=Pd(s,x,"vertex"),Z=Pd(s,F,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(L,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+H+`
`+$+`
`+Z)}else H!==""?Ce("WebGLProgram: Program Info Log:",H):(U===""||W==="")&&(k=!1);k&&(b.diagnostics={runnable:z,programLog:H,vertexShader:{log:U,prefix:E},fragmentShader:{log:W,prefix:p}})}s.deleteShader(x),s.deleteShader(F),f=new or(s,L),g=y1(s,L)}let f;this.getUniforms=function(){return f===void 0&&v(this),f};let g;this.getAttributes=function(){return g===void 0&&v(this),g};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(L,h1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(L),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u1++,this.cacheKey=e,this.usedTimes=1,this.program=L,this.vertexShader=x,this.fragmentShader=F,this}var G1=0,Al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pl(e),t.set(e,n)),n}},Pl=class{constructor(e){this.id=G1++,this.code=e,this.usedTimes=0}};function Q1(i){return i===Ni||i===Sa||i===Ta}function C1(i,e,t,n,s,r){let a=new Or,o=new Al,c=new Set,I=[],l=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(f){return c.add(f),f===0?"uv":`uv${f}`}function L(f,g,M,b,w,N){let P=b.fog,H=w.geometry,U=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?b.environment:null,W=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,z=e.get(f.envMap||U,W),k=u[f.type],$=n.precision;f.precision!==null&&($=n.getMaxPrecision(f.precision),$!==f.precision&&Ce("WebGLProgram.getParameters:",f.precision,"not supported, using",$,"instead."));let Z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,O=Z!==void 0?Z.length:0,q=0;H.morphAttributes.position!==void 0&&(q=1),H.morphAttributes.normal!==void 0&&(q=2),H.morphAttributes.color!==void 0&&(q=3);let Ie,B,se,ne;if(k){let _e=ii[k];Ie=_e.vertexShader,B=_e.fragmentShader}else{Ie=f.vertexShader,B=f.fragmentShader;let _e=o.getVertexShaderStage(f),Ye=o.getFragmentShaderStage(f);o.update(f,_e,Ye),se=_e.id,ne=Ye.id}let ye=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),Se=w.isInstancedMesh===!0,ct=w.isBatchedMesh===!0,Qe=!!f.map,ke=!!f.matcap,at=!!z,te=at&&z.isPMREMTexture===!0,de=!!f.aoMap,he=!!f.lightMap,be=!!f.bumpMap&&f.wireframe===!1,fe=!!f.normalMap,Ve=!!f.displacementMap,Pe=!!f.emissiveMap,We=!!f.metalnessMap,je=!!f.roughnessMap,it=f.anisotropy>0,Q=f.clearcoat>0,gt=f.diffuseRoughness>0,$e=f.dispersion>0,ft=f.retroreflectivity>0,ce=f.iridescence>0,Rt=f.sheen>0,He=f.transmission>0,Be=it&&!!f.anisotropyMap,R=Q&&!!f.clearcoatMap,_=Q&&!!f.clearcoatNormalMap,D=Q&&!!f.clearcoatRoughnessMap,re=gt&&!!f.diffuseRoughnessMap,ee=ce&&!!f.iridescenceMap,pe=ce&&!!f.iridescenceThicknessMap,Le=Rt&&!!f.sheenColorMap,K=Rt&&!!f.sheenRoughnessMap,Y=!!f.specularMap,me=!!f.specularColorMap,Me=!!f.specularIntensityMap,A=He&&!!f.transmissionMap,X=He&&!!f.thicknessMap,ae=!!f.gradientMap,ue=!!f.alphaMap,xe=f.alphaTest>0,ve=!!f.alphaHash,qe=!!f.extensions,oe=Yn;f.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Xe=te?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ge={shaderID:k,shaderType:f.type,shaderName:f.name,vertexShader:Ie,fragmentShader:B,defines:f.defines,customVertexShaderID:se,customFragmentShaderID:ne,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:$,batching:ct,batchingColor:ct&&w._colorsTexture!==null,instancing:Se,instancingColor:Se&&w.instanceColor!==null,instancingMorph:Se&&w.morphTexture!==null,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Qe,matcap:ke,envMap:at,envMapMode:at&&z.mapping,envMapPMREM:te,envMapMaxLod:te?Xe.length-1:null,envMapSize:te?Xe[0].width:null,aoMap:de,lightMap:he,bumpMap:be,normalMap:fe,displacementMap:Ve,emissiveMap:Pe,normalMapObjectSpace:fe&&f.normalMapType===nd,normalMapTangentSpace:fe&&f.normalMapType===ba,packedNormalMap:fe&&f.normalMapType===ba&&Q1(f.normalMap.format),metalnessMap:We,roughnessMap:je,anisotropy:it,anisotropyMap:Be,clearcoat:Q,clearcoatMap:R,clearcoatNormalMap:_,clearcoatRoughnessMap:D,diffuseRoughness:gt,diffuseRoughnessMap:re,dispersion:$e,retroreflection:ft,iridescence:ce,iridescenceMap:ee,iridescenceThicknessMap:pe,sheen:Rt,sheenColorMap:Le,sheenRoughnessMap:K,specularMap:Y,specularColorMap:me,specularIntensityMap:Me,transmission:He,transmissionMap:A,thicknessMap:X,gradientMap:ae,opaque:f.transparent===!1&&f.blending===ir&&f.alphaToCoverage===!1,alphaMap:ue,alphaTest:xe,alphaHash:ve,combine:f.combine,mapUv:Qe&&d(f.map.channel),aoMapUv:de&&d(f.aoMap.channel),lightMapUv:he&&d(f.lightMap.channel),bumpMapUv:be&&d(f.bumpMap.channel),normalMapUv:fe&&d(f.normalMap.channel),displacementMapUv:Ve&&d(f.displacementMap.channel),emissiveMapUv:Pe&&d(f.emissiveMap.channel),metalnessMapUv:We&&d(f.metalnessMap.channel),roughnessMapUv:je&&d(f.roughnessMap.channel),anisotropyMapUv:Be&&d(f.anisotropyMap.channel),clearcoatMapUv:R&&d(f.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&d(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(f.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(f.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&d(f.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&d(f.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(f.sheenRoughnessMap.channel),specularMapUv:Y&&d(f.specularMap.channel),specularColorMapUv:me&&d(f.specularColorMap.channel),specularIntensityMapUv:Me&&d(f.specularIntensityMap.channel),transmissionMapUv:A&&d(f.transmissionMap.channel),thicknessMapUv:X&&d(f.thicknessMap.channel),alphaMapUv:ue&&d(f.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(fe||it),vertexNormals:!!H.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!H.attributes.uv&&(Qe||ue),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||H.attributes.normal===void 0&&fe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:q,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Qe&&f.map.isVideoTexture===!0&&Ze.getTransfer(f.map.colorSpace)===dt,decodeVideoTextureEmissive:Pe&&f.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(f.emissiveMap.colorSpace)===dt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ut,flipSided:f.side===jt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:qe&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&f.extensions.multiDraw===!0||ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function E(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let M in f.defines)g.push(M),g.push(f.defines[M]);return f.isRawShaderMaterial===!1&&(p(g,f),m(g,f)),g.push(f.customProgramCacheKey),g.join()}function p(f,g){f.push(g.precision),f.push(g.outputColorSpace),f.push(g.envMapMode),f.push(g.envMapPMREM),f.push(g.envMapMaxLod),f.push(g.envMapSize),f.push(g.mapUv),f.push(g.alphaMapUv),f.push(g.lightMapUv),f.push(g.aoMapUv),f.push(g.bumpMapUv),f.push(g.normalMapUv),f.push(g.displacementMapUv),f.push(g.emissiveMapUv),f.push(g.metalnessMapUv),f.push(g.roughnessMapUv),f.push(g.anisotropyMapUv),f.push(g.clearcoatMapUv),f.push(g.clearcoatNormalMapUv),f.push(g.clearcoatRoughnessMapUv),f.push(g.diffuseRoughnessMapUv),f.push(g.iridescenceMapUv),f.push(g.iridescenceThicknessMapUv),f.push(g.sheenColorMapUv),f.push(g.sheenRoughnessMapUv),f.push(g.specularMapUv),f.push(g.specularColorMapUv),f.push(g.specularIntensityMapUv),f.push(g.transmissionMapUv),f.push(g.thicknessMapUv),f.push(g.combine),f.push(g.fogExp2),f.push(g.sizeAttenuation),f.push(g.morphTargetsCount),f.push(g.numSunLights),f.push(g.numDirLights),f.push(g.numPointLights),f.push(g.numSpotLights),f.push(g.numSpotLightMaps),f.push(g.numHemiLights),f.push(g.numRectAreaLights),f.push(g.numSunLightShadows),f.push(g.numDirLightShadows),f.push(g.numPointLightShadows),f.push(g.numSpotLightShadows),f.push(g.numSpotLightShadowsWithMaps),f.push(g.numLightProbeGrids),f.push(g.shadowMapType),f.push(g.toneMapping),f.push(g.numClippingPlanes),f.push(g.numClipIntersection),f.push(g.depthPacking)}function m(f,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.retroreflection&&a.enable(24),g.diffuseRoughness&&a.enable(25),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),g.packedNormalMap&&a.enable(22),g.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),g.numLightProbeGrids>0&&a.enable(22),g.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function y(f){let g=u[f.type],M;if(g){let b=ii[g];M=Hi.clone(b.uniforms)}else M=f.uniforms;return M}function T(f,g){let M=l.get(g);return M!==void 0?++M.usedTimes:(M=new P1(i,g,f,s),I.push(M),l.set(g,M)),M}function x(f){if(--f.usedTimes===0){let g=I.indexOf(f);I[g]=I[I.length-1],I.pop(),l.delete(f.cacheKey),f.destroy()}}function F(f){o.remove(f)}function v(){o.dispose()}return{getParameters:L,getProgramCacheKey:E,getUniforms:y,acquireProgram:T,releaseProgram:x,releaseShaderCache:F,programs:I,dispose:v}}function O1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function N1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,L,E,p,m){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:L,materialVariant:a(u),groupOrder:E,renderOrder:u.renderOrder,z:p,group:m},i[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=L,y.materialVariant=a(u),y.groupOrder=E,y.renderOrder=u.renderOrder,y.z=p,y.group=m),e++,y}function c(u,d,L,E,p,m,y){y.reversedDepth===!0&&(p=-p);let T=o(u,d,L,E,p,m);L.transmission>0?n.push(T):L.transparent===!0?s.push(T):t.push(T)}function I(u,d,L,E,p,m){let y=o(u,d,L,E,p,m);L.transmission>0?n.unshift(y):L.transparent===!0?s.unshift(y):t.unshift(y)}function l(u,d){t.length>1&&t.sort(u||N1),n.length>1&&n.sort(d||Nd),s.length>1&&s.sort(d||Nd)}function h(){for(let u=e,d=i.length;u<d;u++){let L=i[u];if(L.id===null)break;L.id=null,L.object=null,L.geometry=null,L.material=null,L.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:I,finish:h,sort:l}}function H1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Hd,i.set(n,[a])):s>=r.length?(a=new Hd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Oe};break;case"SpotLight":t={position:new G,direction:new G,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function q1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var U1=0;function D1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V1(i){let e=new z1,t=q1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Ue,a=new Ue;function o(I){let l=0,h=0,u=0,d=0,L=0,E=0,p=0,m=0,y=0,T=0,x=0,F=0,v=0,f=0,g=0,M=0;I.sort(D1);for(let w=0,N=I.length;w<N;w++){let P=I[w],H=P.color,U=P.intensity,W=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ni?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)l+=H.r*U,h+=H.g*U,u+=H.b*U;else if(P.isSunLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,Z=t.get(P);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[L]=Z,n.sunShadowMap[L]=z;let O=$.getViewportCount();for(let q=0;q<O;q++)n.sunShadowMatrix[E+q]=$.getMatrix(q),n.sunShadowCascade[E+q]=$._cascadeData[q];E+=O,L++}n.sun[d]=k,d++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,Z=t.get(P);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=P.shadow.matrix,F++}n.directional[p]=k,p++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(H).multiplyScalar(U),k.distance=W,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[y]=k;let $=P.shadow;if(P.map&&(n.spotLightMap[g]=P.map,g++,$.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[y]=$.matrix,P.castShadow){let Z=t.get(P);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=z,f++}y++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(H).multiplyScalar(U),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=k,T++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let $=P.shadow,Z=t.get(P);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,Z.shadowCameraNear=$.camera.near,Z.shadowCameraFar=$.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=P.shadow.matrix,v++}n.point[m]=k,m++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(U),k.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[x]=k,x++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=h,n.ambient[2]=u;let b=n.hash;(b.sunLength!==d||b.directionalLength!==p||b.pointLength!==m||b.spotLength!==y||b.rectAreaLength!==T||b.hemiLength!==x||b.numSunShadows!==L||b.numDirectionalShadows!==F||b.numPointShadows!==v||b.numSpotShadows!==f||b.numSpotMaps!==g)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=T,n.point.length=m,n.hemi.length=x,n.sunShadow.length=L,n.sunShadowMap.length=L,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+g-M,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=M,b.sunLength=d,b.directionalLength=p,b.pointLength=m,b.spotLength=y,b.rectAreaLength=T,b.hemiLength=x,b.numSunShadows=L,b.numDirectionalShadows=F,b.numPointShadows=v,b.numSpotShadows=f,b.numSpotMaps=g,n.version=U1++)}function c(I,l){let h=0,u=0,d=0,L=0,E=0,p=0,m=l.matrixWorldInverse;for(let y=0,T=I.length;y<T;y++){let x=I[y];if(x.isSunLight){let F=n.sun[h];F.direction.setFromMatrixPosition(x.matrixWorld),F.direction.transformDirection(m),h++}else if(x.isDirectionalLight){let F=n.directional[u];F.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(m),u++}else if(x.isSpotLight){let F=n.spot[L];F.position.setFromMatrixPosition(x.matrixWorld),F.position.applyMatrix4(m),F.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(m),L++}else if(x.isRectAreaLight){let F=n.rectArea[E];F.position.setFromMatrixPosition(x.matrixWorld),F.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),F.halfWidth.set(x.width*.5,0,0),F.halfHeight.set(0,x.height*.5,0),F.halfWidth.applyMatrix4(a),F.halfHeight.applyMatrix4(a),E++}else if(x.isPointLight){let F=n.point[d];F.position.setFromMatrixPosition(x.matrixWorld),F.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let F=n.hemi[p];F.direction.setFromMatrixPosition(x.matrixWorld),F.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function zd(i){let e=new V1(i),t=[],n=[],s=[];function r(h){l.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function I(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:I,pushLight:a,pushShadow:o}}function B1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zd(i),e.set(s,[o])):r>=a.length?(o=new zd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J1=`uniform sampler2D shadow_pass;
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
}`,j1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],k1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],qd=new Ue,Ra=new G,Tl=new G;function W1(i,e,t){let n=new Qi,s=new le,r=new le,a=new ht,o=new Ks,c=new Uo,I={},l=t.maxTextureSize,h={[Kn]:jt,[jt]:Kn,[Ut]:Ut},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:$1,fragmentShader:J1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let L=new Tt;L.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new rt(L,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let m=this.type;this.render=function(v,f,g){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===Xo&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ca);let M=i.getRenderTarget(),b=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Hn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=m!==this.type;P&&f.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(U=>U.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,U=v.length;H<U;H++){let W=v[H],z=W.shadow;if(z===void 0){Ce("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let k=z.getFrameExtents();s.multiply(k),r.copy(z.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/k.x),s.x=r.x*k.x,z.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/k.y),s.y=r.y*k.y,z.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===nr){if(W.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new qt(s.x,s.y,{format:Ni,type:kt,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new mi(s.x,s.y,In),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Jn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Et,z.map.depthTexture.magFilter=Et}else W.isPointLight?(z.map=new Aa(s.x),z.map.depthTexture=new Br(s.x,zn)):(z.map=new qt(s.x,s.y),z.map.depthTexture=new mi(s.x,s.y,zn)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Jn,this.type===ca?(z.map.depthTexture.compareFunction=$?ul:hl,z.map.depthTexture.minFilter=Ht,z.map.depthTexture.magFilter=Ht):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Et,z.map.depthTexture.magFilter=Et);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,g);let O=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:g.layers;for(let q=0;q<Z;q++){let Ie=z.getCamera(q);if(W.isPointLight){let B=z.camera,se=z.matrix,ne=W.distance||B.far;ne!==B.far&&(B.far=ne,B.updateProjectionMatrix()),Ra.setFromMatrixPosition(W.matrixWorld),B.position.copy(Ra),Tl.copy(B.position),Tl.add(j1[q]),B.up.copy(k1[q]),B.lookAt(Tl),B.updateMatrixWorld(),se.makeTranslation(-Ra.x,-Ra.y,-Ra.z),qd.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),z._frustum.setFromProjectionMatrix(qd,B.coordinateSystem,B.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,q),i.clear();else{q===0&&(i.setRenderTarget(z.map),i.clear());let B=z.getViewport(q);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),N.viewport(a)}n=z.getFrustum(q),x(f,g,Ie,W,O,this.type)}z.isPointLightShadow!==!0&&this.type===nr&&y(z,g),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(M,b,w)};function y(v,f){let g=e.update(E);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new qt(s.x,s.y,{format:Ni,type:kt}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(f,null,g,u,E,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(f,null,g,d,E,null)}function T(v,f,g,M){let b=null,w=g.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(w!==void 0)b=w;else if(b=g.isPointLight===!0?c:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let N=b.uuid,P=f.uuid,H=I[N];H===void 0&&(H={},I[N]=H);let U=H[P];U===void 0&&(U=b.clone(),H[P]=U,f.addEventListener("dispose",F)),b=U}if(b.visible=f.visible,b.wireframe=f.wireframe,M===nr?b.side=f.shadowSide!==null?f.shadowSide:f.side:b.side=f.shadowSide!==null?f.shadowSide:h[f.side],b.alphaMap=f.alphaMap,b.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,b.map=f.map,b.clipShadows=f.clipShadows,b.clippingPlanes=f.clippingPlanes,b.clipIntersection=f.clipIntersection,b.displacementMap=f.displacementMap,b.displacementScale=f.displacementScale,b.displacementBias=f.displacementBias,b.wireframeLinewidth=f.wireframeLinewidth,b.linewidth=f.linewidth,g.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=i.properties.get(b);N.light=g}return b}function x(v,f,g,M,b,w){if(v.visible===!1)return;if(v.layers.test(b)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&w===nr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,v.matrixWorld);let H=e.update(v),U=v.material;if(Array.isArray(U)){let W=H.groups;for(let z=0,k=W.length;z<k;z++){let $=W[z],Z=U[$.materialIndex];if(Z&&Z.visible){let O=T(v,Z,M,w);v.onBeforeShadow(i,v,f,g,H,O,$),i.renderBufferDirect(g,null,H,O,v,$),v.onAfterShadow(i,v,f,g,H,O,$)}}}else if(U.visible){let W=T(v,U,M,w);v.onBeforeShadow(i,v,f,g,H,W,null),i.renderBufferDirect(g,null,H,W,v,null),v.onAfterShadow(i,v,f,g,H,W,null)}}let P=v.children;for(let H=0,U=P.length;H<U;H++)x(P[H],f,g,M,b,w)}function F(v){v.target.removeEventListener("dispose",F);for(let g in I){let M=I[g],b=v.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function X1(i,e){function t(){let A=!1,X=new ht,ae=null,ue=new ht(0,0,0,0);return{setMask:function(xe){ae!==xe&&!A&&(i.colorMask(xe,xe,xe,xe),ae=xe)},setLocked:function(xe){A=xe},setClear:function(xe,ve,qe,oe,Xe){Xe===!0&&(xe*=oe,ve*=oe,qe*=oe),X.set(xe,ve,qe,oe),ue.equals(X)===!1&&(i.clearColor(xe,ve,qe,oe),ue.copy(X))},reset:function(){A=!1,ae=null,ue.set(-1,0,0,0)}}}function n(){let A=!1,X=!1,ae=null,ue=null,xe=null;return{setReversed:function(ve){if(X!==ve){let qe=e.get("EXT_clip_control");ve?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),X=ve;let oe=xe;xe=null,this.setClear(oe)}},getReversed:function(){return X},setTest:function(ve){ve?ie(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(ve){ae!==ve&&!A&&(i.depthMask(ve),ae=ve)},setFunc:function(ve){if(X&&(ve=ud[ve]),ue!==ve){switch(ve){case vo:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=ve}},setLocked:function(ve){A=ve},setClear:function(ve){xe!==ve&&(xe=ve,X&&(ve=1-ve),i.clearDepth(ve))},reset:function(){A=!1,ae=null,ue=null,xe=null,X=!1}}}function s(){let A=!1,X=null,ae=null,ue=null,xe=null,ve=null,qe=null,oe=null,Xe=null;return{setTest:function(Ge){A||(Ge?ie(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Ge){X!==Ge&&!A&&(i.stencilMask(Ge),X=Ge)},setFunc:function(Ge,_e,Ye){(ae!==Ge||ue!==_e||xe!==Ye)&&(i.stencilFunc(Ge,_e,Ye),ae=Ge,ue=_e,xe=Ye)},setOp:function(Ge,_e,Ye){(ve!==Ge||qe!==_e||oe!==Ye)&&(i.stencilOp(Ge,_e,Ye),ve=Ge,qe=_e,oe=Ye)},setLocked:function(Ge){A=Ge},setClear:function(Ge){Xe!==Ge&&(i.clearStencil(Ge),Xe=Ge)},reset:function(){A=!1,X=null,ae=null,ue=null,xe=null,ve=null,qe=null,oe=null,Xe=null}}}let r=new t,a=new n,o=new s,c={},I=new WeakMap,l={},h={},u={},d=new WeakMap,L=[],E=null,p=!1,m=null,y=null,T=null,x=null,F=null,v=null,f=null,g=new Oe(0,0,0),M=0,b=!1,w=null,N=null,P=null,H=null,U=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,k=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec($)[1]),z=k>=1):$.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=k>=2);let Z=null,O={},q=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),B=new ht().fromArray(q),se=new ht().fromArray(Ie);function ne(A,X,ae,ue){let xe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(A,ve),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<ae;qe++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(X+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ve}let ye={};ye[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(Qs),fe(!1),Ve(Xc),ie(i.CULL_FACE),he(Hn);function ie(A){l[A]!==!0&&(i.enable(A),l[A]=!0)}function Se(A){l[A]!==!1&&(i.disable(A),l[A]=!1)}function ct(A,X){return A===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[A]===X?!1:(i.bindFramebuffer(A,X),u[A]=X,!0)}function Qe(A){return A===i.FRAMEBUFFER&&(A=i.DRAW_FRAMEBUFFER),u[A]||null}function ke(A,X){let ae=L,ue=!1;if(A){ae=d.get(X),ae===void 0&&(ae=[],d.set(X,ae));let xe=A.textures;if(ae.length!==xe.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,qe=xe.length;ve<qe;ve++)ae[ve]=i.COLOR_ATTACHMENT0+ve;ae.length=xe.length,ue=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,ue=!0);ue&&i.drawBuffers(ae)}function at(A){return E!==A?(i.useProgram(A),E=A,!0):!1}let te={[ls]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[Cu]:i.FUNC_REVERSE_SUBTRACT};te[Ou]=i.MIN,te[Nu]=i.MAX;let de={[Hu]:i.ZERO,[zu]:i.ONE,[qu]:i.SRC_COLOR,[el]:i.SRC_ALPHA,[Ju]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[Du]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[tl]:i.ONE_MINUS_SRC_ALPHA,[$u]:i.ONE_MINUS_DST_COLOR,[Vu]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[ku]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[Xu]:i.ONE_MINUS_CONSTANT_ALPHA};function he(A,X,ae,ue,xe,ve,qe,oe,Xe,Ge){if(A===Hn){p===!0&&(Se(i.BLEND),p=!1);return}if(p===!1&&(ie(i.BLEND),p=!0),A!==Gu){if(A!==m||Ge!==b){if((y!==ls||F!==ls)&&(i.blendEquation(i.FUNC_ADD),y=ls,F=ls),Ge)switch(A){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFunc(i.ONE,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",A);break}else switch(A){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kc:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",A);break}T=null,x=null,v=null,f=null,g.set(0,0,0),M=0,m=A,b=Ge}return}xe=xe||X,ve=ve||ae,qe=qe||ue,(X!==y||xe!==F)&&(i.blendEquationSeparate(te[X],te[xe]),y=X,F=xe),(ae!==T||ue!==x||ve!==v||qe!==f)&&(i.blendFuncSeparate(de[ae],de[ue],de[ve],de[qe]),T=ae,x=ue,v=ve,f=qe),(oe.equals(g)===!1||Xe!==M)&&(i.blendColor(oe.r,oe.g,oe.b,Xe),g.copy(oe),M=Xe),m=A,b=!1}function be(A,X){A.side===Ut?Se(i.CULL_FACE):ie(i.CULL_FACE);let ae=A.side===jt;X&&(ae=!ae),fe(ae),A.blending===ir&&A.transparent===!1?he(Hn):he(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let ue=A.stencilWrite;o.setTest(ue),ue&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),We(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(A){w!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),w=A)}function Ve(A){A!==Au?(ie(i.CULL_FACE),A!==N&&(A===Xc?i.cullFace(i.BACK):A===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),N=A}function Pe(A){A!==P&&(z&&i.lineWidth(A),P=A)}function We(A,X,ae){A?(ie(i.POLYGON_OFFSET_FILL),(H!==X||U!==ae)&&(H=X,U=ae,a.getReversed()&&(X=-X,ae=-ae),i.polygonOffset(X,ae))):Se(i.POLYGON_OFFSET_FILL)}function je(A){A?ie(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function it(A){A===void 0&&(A=i.TEXTURE0+W-1),Z!==A&&(i.activeTexture(A),Z=A)}function Q(A,X,ae){ae===void 0&&(Z===null?ae=i.TEXTURE0+W-1:ae=Z);let ue=O[ae];ue===void 0&&(ue={type:void 0,texture:void 0},O[ae]=ue),(ue.type!==A||ue.texture!==X)&&(Z!==ae&&(i.activeTexture(ae),Z=ae),i.bindTexture(A,X||ye[A]),ue.type=A,ue.texture=X)}function gt(){let A=O[Z];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function $e(){try{i.compressedTexImage2D(...arguments)}catch(A){ze("WebGLState:",A)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(A){ze("WebGLState:",A)}}function ce(){try{i.texSubImage2D(...arguments)}catch(A){ze("WebGLState:",A)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(A){ze("WebGLState:",A)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(A){ze("WebGLState:",A)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(A){ze("WebGLState:",A)}}function R(){try{i.texStorage2D(...arguments)}catch(A){ze("WebGLState:",A)}}function _(){try{i.texStorage3D(...arguments)}catch(A){ze("WebGLState:",A)}}function D(){try{i.texImage2D(...arguments)}catch(A){ze("WebGLState:",A)}}function re(){try{i.texImage3D(...arguments)}catch(A){ze("WebGLState:",A)}}function ee(A){return h[A]!==void 0?h[A]:i.getParameter(A)}function pe(A,X){h[A]!==X&&(i.pixelStorei(A,X),h[A]=X)}function Le(A){B.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),B.copy(A))}function K(A){se.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),se.copy(A))}function Y(A,X){let ae=I.get(X);ae===void 0&&(ae=new WeakMap,I.set(X,ae));let ue=ae.get(A);ue===void 0&&(ue=i.getUniformBlockIndex(X,A.name),i.uniformBlockBinding(X,ue,ue),ae.set(A,ue))}function me(A,X,ae){let xe=I.get(X).get(A);c[xe]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,ae),c[xe]=ae)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},h={},Z=null,O={},u={},c={},d=new WeakMap,L=[],E=null,p=!1,m=null,y=null,T=null,x=null,F=null,v=null,f=null,g=new Oe(0,0,0),M=0,b=!1,w=null,N=null,P=null,H=null,U=null,B.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Se,bindFramebuffer:ct,getBoundFramebuffer:Qe,drawBuffers:ke,useProgram:at,setBlending:he,setMaterial:be,setFlipSided:fe,setCullFace:Ve,setLineWidth:Pe,setPolygonOffset:We,setScissorTest:je,activeTexture:it,bindTexture:Q,unbindTexture:gt,compressedTexImage2D:$e,compressedTexImage3D:ft,texImage2D:D,texImage3D:re,pixelStorei:pe,getParameter:ee,updateUBOMapping:Y,uniformBlockBinding:me,texStorage2D:R,texStorage3D:_,texSubImage2D:ce,texSubImage3D:Rt,compressedTexSubImage2D:He,compressedTexSubImage3D:Be,scissor:Le,viewport:K,reset:Me}}function Z1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),I=new le,l=new WeakMap,h=new Set,u,d=new WeakMap,L=new Set,E=new FinalizationRegistry(R=>L.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,_){return p?new OffscreenCanvas(R,_):Ns("canvas")}function y(R,_,D){let re=1,ee=Be(R);if((ee.width>D||ee.height>D)&&(re=D/Math.max(ee.width,ee.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let pe=Math.floor(re*ee.width),Le=Math.floor(re*ee.height);u===void 0&&(u=m(pe,Le));let K=_?m(pe,Le):u;return K.width=pe,K.height=Le,K.getContext("2d").drawImage(R,0,0,pe,Le),Ce("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+pe+"x"+Le+")."),K}else return"data"in R&&Ce("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function T(R){return R.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function x(R){i.generateMipmap(R)}function F(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,_,D,re,ee,pe=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Le;re&&(Le=e.get("EXT_texture_norm16"),Le||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=_;if(_===i.RED&&(D===i.FLOAT&&(K=i.R32F),D===i.HALF_FLOAT&&(K=i.R16F),D===i.UNSIGNED_BYTE&&(K=i.R8),D===i.UNSIGNED_SHORT&&Le&&(K=Le.R16_EXT),D===i.SHORT&&Le&&(K=Le.R16_SNORM_EXT)),_===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(K=i.R8UI),D===i.UNSIGNED_SHORT&&(K=i.R16UI),D===i.UNSIGNED_INT&&(K=i.R32UI),D===i.BYTE&&(K=i.R8I),D===i.SHORT&&(K=i.R16I),D===i.INT&&(K=i.R32I)),_===i.RG&&(D===i.FLOAT&&(K=i.RG32F),D===i.HALF_FLOAT&&(K=i.RG16F),D===i.UNSIGNED_BYTE&&(K=i.RG8),D===i.UNSIGNED_SHORT&&Le&&(K=Le.RG16_EXT),D===i.SHORT&&Le&&(K=Le.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(K=i.RG8UI),D===i.UNSIGNED_SHORT&&(K=i.RG16UI),D===i.UNSIGNED_INT&&(K=i.RG32UI),D===i.BYTE&&(K=i.RG8I),D===i.SHORT&&(K=i.RG16I),D===i.INT&&(K=i.RG32I)),_===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(K=i.RGB8UI),D===i.UNSIGNED_SHORT&&(K=i.RGB16UI),D===i.UNSIGNED_INT&&(K=i.RGB32UI),D===i.BYTE&&(K=i.RGB8I),D===i.SHORT&&(K=i.RGB16I),D===i.INT&&(K=i.RGB32I)),_===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),D===i.UNSIGNED_INT&&(K=i.RGBA32UI),D===i.BYTE&&(K=i.RGBA8I),D===i.SHORT&&(K=i.RGBA16I),D===i.INT&&(K=i.RGBA32I)),_===i.RGB&&(D===i.UNSIGNED_SHORT&&Le&&(K=Le.RGB16_EXT),D===i.SHORT&&Le&&(K=Le.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),_===i.RGBA){let Y=pe?Gr:Ze.getTransfer(ee);D===i.FLOAT&&(K=i.RGBA32F),D===i.HALF_FLOAT&&(K=i.RGBA16F),D===i.UNSIGNED_BYTE&&(K=Y===dt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&Le&&(K=Le.RGBA16_EXT),D===i.SHORT&&Le&&(K=Le.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function f(R,_){let D;return R?_===null||_===zn||_===hs?D=i.DEPTH24_STENCIL8:_===In?D=i.DEPTH32F_STENCIL8:_===rr&&(D=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===zn||_===hs?D=i.DEPTH_COMPONENT24:_===In?D=i.DEPTH_COMPONENT32F:_===rr&&(D=i.DEPTH_COMPONENT16),D}function g(R,_){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Et&&R.minFilter!==Ht?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function M(R){let _=new WeakRef(R);n.get(R).__ref=_,L.add(_),E.register(R,_,_)}function b(R){let _=n.get(R).__ref;_!==void 0&&(L.delete(_),E.unregister(_))}function w(R){P(R.target)}function N(R){H(R.target)}function P(R){R.removeEventListener("dispose",w),b(R),W(R),R.isVideoTexture&&l.delete(R),R.isHTMLTexture&&h.delete(R)}function H(R){R.removeEventListener("dispose",N),b(R),k(R)}function U(){for(let R of L){let _=R.deref();_!==void 0&&(_.isRenderTarget===!0?H(_):P(_))}L.clear(),h.clear()}function W(R){let _=n.get(R);if(_.__webglInit===void 0)return;let D=R.source,re=d.get(D);if(re){let ee=re[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&z(R),Object.keys(re).length===0&&d.delete(D)}n.remove(R)}function z(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let D=R.source,re=d.get(D);delete re[_.__cacheKey],a.memory.textures--}function k(R){let _=n.get(R);_.__depthDisposeCallback&&_.__depthDisposeCallback();let D=R.depthTexture;if(D&&D.renderTarget===R&&P(D),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(_.__webglFramebuffer[ee]))for(let pe=0;pe<_.__webglFramebuffer[ee].length;pe++)i.deleteFramebuffer(_.__webglFramebuffer[ee][pe]);else i.deleteFramebuffer(_.__webglFramebuffer[ee]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ee])}else{if(Array.isArray(_.__webglFramebuffer))for(let ee=0;ee<_.__webglFramebuffer.length;ee++)i.deleteFramebuffer(_.__webglFramebuffer[ee]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ee=0;ee<_.__webglColorRenderbuffer.length;ee++)_.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ee]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let re=R.textures;for(let ee=0,pe=re.length;ee<pe;ee++){let Le=n.get(re[ee]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(re[ee])}n.remove(R)}let $=0;function Z(){$=0}function O(){return $}function q(R){$=R}function Ie(){let R=$;return R>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function B(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.mipmapsAutoUpdate),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function se(R,_){let D=n.get(R);if(R.isVideoTexture&&Rt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&D.__version!==R.version){let re=R.image;if(re===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{he(D,R,_);return}}else R.isExternalTexture&&(D.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+_)}function ne(R,_){let D=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&D.__version!==R.version){he(D,R,_);return}else R.isExternalTexture&&(D.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+_)}function ye(R,_){let D=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&D.__version!==R.version){he(D,R,_);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+_)}function ie(R,_){let D=n.get(R);if(R.version>0&&D.__version!==R.version){be(D,R,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+_)}let Se={[$n]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[Cs]:i.MIRRORED_REPEAT},ct={[Et]:i.NEAREST,[sr]:i.NEAREST_MIPMAP_NEAREST,[Ea]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[Ko]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Qe={[sd]:i.NEVER,[dl]:i.ALWAYS,[rd]:i.LESS,[hl]:i.LEQUAL,[ad]:i.EQUAL,[ul]:i.GEQUAL,[od]:i.GREATER,[Id]:i.NOTEQUAL};function ke(R,_){let D=_.magFilter,re=_.minFilter;if(_.type===In&&_.format!==Jn&&_.format!==ti&&e.has("OES_texture_float_linear")===!1&&((D!==Et||re!==Et&&re!==sr)&&Sn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=Et,re=re!==Et&&re!==Ht&&_.mipmaps.length>0?sr:Et),i.texParameteri(R,i.TEXTURE_WRAP_S,Se[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Se[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Se[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ct[D]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ct[re]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Qe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Et||_.minFilter!==Ea&&_.minFilter!==ei||_.type===In&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function at(R,_){let D=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",w),M(_));let re=_.source,ee=d.get(re);ee===void 0&&(ee={},d.set(re,ee));let pe=B(_);if(pe!==R.__cacheKey){ee[pe]===void 0&&(ee[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),ee[pe].usedTimes++;let Le=ee[R.__cacheKey];Le!==void 0&&(ee[R.__cacheKey].usedTimes--,Le.usedTimes===0&&z(_)),R.__cacheKey=pe,R.__webglTexture=ee[pe].texture}return D}function te(R,_,D){return Math.floor(Math.floor(R/D)/_)}function de(R,_,D,re){let pe=R.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,D,re,_.data);else{pe.sort((Me,A)=>Me.start-A.start);let Le=0;for(let Me=1;Me<pe.length;Me++){let A=pe[Le],X=pe[Me],ae=A.start+A.count,ue=te(X.start,_.width,4),xe=te(A.start,_.width,4);X.start<=ae+1&&ue===xe&&te(X.start+X.count-1,_.width,4)===ue?A.count=Math.max(A.count,X.start+X.count-A.start):(++Le,pe[Le]=X)}pe.length=Le+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Me=0,A=pe.length;Me<A;Me++){let X=pe[Me],ae=Math.floor(X.start/4),ue=Math.ceil(X.count/4),xe=ae%_.width,ve=Math.floor(ae/_.width),qe=ue,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,xe,ve,qe,oe,D,re,_.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function he(R,_,D){let re=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(re=i.TEXTURE_3D);let ee=at(R,_),pe=_.source;t.bindTexture(re,R.__webglTexture,i.TEXTURE0+D);let Le=n.get(pe);if(pe.version!==Le.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let oe=Ze.getPrimaries(Ze.workingColorSpace),Xe=_.colorSpace===Ti?null:Ze.getPrimaries(_.colorSpace),Ge=_.colorSpace===Ti||oe===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Y=y(_.image,!1,s.maxTextureSize);Y=He(_,Y);let me=r.convert(_.format,_.colorSpace),Me=r.convert(_.type),A=v(_.internalFormat,me,Me,_.normalized,_.colorSpace,_.isVideoTexture);ke(re,_);let X,ae=_.mipmaps,ue=_.isVideoTexture!==!0,xe=Le.__version===void 0||ee===!0,ve=pe.dataReady,qe=g(_,Y);if(_.isDepthTexture)A=f(_.format===ti,_.type),xe&&(ue?t.texStorage2D(i.TEXTURE_2D,1,A,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,A,Y.width,Y.height,0,me,Me,null));else if(_.isDataTexture)if(ae.length>0){ue&&xe&&t.texStorage2D(i.TEXTURE_2D,qe,A,ae[0].width,ae[0].height);for(let oe=0,Xe=ae.length;oe<Xe;oe++)X=ae[oe],ue?ve&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,X.width,X.height,me,Me,X.data):t.texImage2D(i.TEXTURE_2D,oe,A,X.width,X.height,0,me,Me,X.data);_.generateMipmaps=!1}else ue?(xe&&t.texStorage2D(i.TEXTURE_2D,qe,A,Y.width,Y.height),ve&&de(_,Y,me,Me)):t.texImage2D(i.TEXTURE_2D,0,A,Y.width,Y.height,0,me,Me,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ue&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,A,ae[0].width,ae[0].height,Y.depth);for(let oe=0,Xe=ae.length;oe<Xe;oe++)if(X=ae[oe],_.format!==Fn)if(me!==null)if(ue){if(ve)if(_.layerUpdates.size>0){let Ge=_l(X.width,X.height,_.format,_.type);for(let _e of _.layerUpdates){let Ye=X.data.subarray(_e*Ge/X.data.BYTES_PER_ELEMENT,(_e+1)*Ge/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,_e,X.width,X.height,1,me,Ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,X.width,X.height,Y.depth,me,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,A,X.width,X.height,Y.depth,0,X.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,X.width,X.height,Y.depth,me,Me,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,A,X.width,X.height,Y.depth,0,me,Me,X.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ue&&xe&&t.texStorage2D(i.TEXTURE_2D,qe,A,ae[0].width,ae[0].height);for(let oe=0,Xe=ae.length;oe<Xe;oe++)X=ae[oe],_.format!==Fn?me!==null?ue?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,X.width,X.height,me,X.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,A,X.width,X.height,0,X.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?ve&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,X.width,X.height,me,Me,X.data):t.texImage2D(i.TEXTURE_2D,oe,A,X.width,X.height,0,me,Me,X.data)}else if(_.isDataArrayTexture)if(ue){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,A,Y.width,Y.height,Y.depth),ve)if(_.layerUpdates.size>0){let oe=_l(Y.width,Y.height,_.format,_.type);for(let Xe of _.layerUpdates){let Ge=Y.data.subarray(Xe*oe/Y.data.BYTES_PER_ELEMENT,(Xe+1)*oe/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,Y.width,Y.height,1,me,Me,Ge)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,me,Me,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,A,Y.width,Y.height,Y.depth,0,me,Me,Y.data);else if(_.isData3DTexture)ue?(xe&&t.texStorage3D(i.TEXTURE_3D,qe,A,Y.width,Y.height,Y.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,me,Me,Y.data)):t.texImage3D(i.TEXTURE_3D,0,A,Y.width,Y.height,Y.depth,0,me,Me,Y.data);else if(_.isFramebufferTexture){if(xe)if(ue)t.texStorage2D(i.TEXTURE_2D,qe,A,Y.width,Y.height);else{let oe=Y.width,Xe=Y.height;for(let Ge=0;Ge<qe;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,A,oe,Xe,0,me,Me,null),oe>>=1,Xe>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==oe){oe.appendChild(Y),h.add(_),oe.onpaint=Ye=>{let Pt=Ye.changedElements;for(let An of h)Pt.includes(An.image)&&(An.needsUpdate=!0)},oe.requestPaint();return}let Xe;try{Xe=oe.getElementImageDefaultSize(Y)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;oe.requestPaint();return}let Ge=Math.ceil(Xe.width),_e=Math.ceil(Xe.height);if(Ge===0||_e===0)return;(xe||R.__width!==Ge||R.__height!==_e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,_e,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ge,R.__height=_e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Ge,height:_e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ue&&xe){let oe=Be(ae[0]);t.texStorage2D(i.TEXTURE_2D,qe,A,oe.width,oe.height)}for(let oe=0,Xe=ae.length;oe<Xe;oe++)X=ae[oe],ue?ve&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,me,Me,X):t.texImage2D(i.TEXTURE_2D,oe,A,me,Me,X);_.generateMipmaps=!1}else if(ue){if(xe){let oe=Be(Y);t.texStorage2D(i.TEXTURE_2D,qe,A,oe.width,oe.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Me,Y)}else t.texImage2D(i.TEXTURE_2D,0,A,me,Me,Y);T(_)&&_.mipmapsAutoUpdate===!0&&x(re),Le.__version=pe.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function be(R,_,D){if(_.image.length!==6)return;let re=at(R,_),ee=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+D);let pe=n.get(ee);if(ee.version!==pe.__version||re===!0){t.activeTexture(i.TEXTURE0+D);let Le=Ze.getPrimaries(Ze.workingColorSpace),K=_.colorSpace===Ti?null:Ze.getPrimaries(_.colorSpace),Y=_.colorSpace===Ti||Le===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let me=_.isCompressedTexture||_.image[0].isCompressedTexture,Me=_.image[0]&&_.image[0].isDataTexture,A=[];for(let _e=0;_e<6;_e++)!me&&!Me?A[_e]=y(_.image[_e],!0,s.maxCubemapSize):A[_e]=Me?_.image[_e].image:_.image[_e],A[_e]=He(_,A[_e]);let X=A[0],ae=r.convert(_.format,_.colorSpace),ue=r.convert(_.type),xe=v(_.internalFormat,ae,ue,_.normalized,_.colorSpace),ve=_.isVideoTexture!==!0,qe=pe.__version===void 0||re===!0,oe=ee.dataReady,Xe=g(_,X);ke(i.TEXTURE_CUBE_MAP,_);let Ge;if(_.isDepthTexture){if(xe=f(_.format===ti,_.type),qe)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,X.width,X.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,X.width,X.height,0,ae,ue,null)}else if(me){ve&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,xe,X.width,X.height);for(let _e=0;_e<6;_e++){Ge=A[_e].mipmaps;for(let Ye=0;Ye<Ge.length;Ye++){let Pt=Ge[Ye];_.format!==Fn?ae!==null?ve?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,0,0,Pt.width,Pt.height,ae,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,xe,Pt.width,Pt.height,0,Pt.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,0,0,Pt.width,Pt.height,ae,ue,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,xe,Pt.width,Pt.height,0,ae,ue,Pt.data)}}}else{if(Ge=_.mipmaps,ve&&qe){Ge.length>0&&Xe++;let _e=Be(A[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,xe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Me){ve?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,A[_e].width,A[_e].height,ae,ue,A[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,A[_e].width,A[_e].height,0,ae,ue,A[_e].data);for(let Ye=0;Ye<Ge.length;Ye++){let An=Ge[Ye].image[_e].image;ve?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,0,0,An.width,An.height,ae,ue,An.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,xe,An.width,An.height,0,ae,ue,An.data)}}else{ve?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ae,ue,A[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,ae,ue,A[_e]);for(let Ye=0;Ye<Ge.length;Ye++){let Pt=Ge[Ye];ve?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,0,0,ae,ue,Pt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,xe,ae,ue,Pt.image[_e])}}}T(_)&&_.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),pe.__version=ee.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function fe(R,_,D,re,ee,pe){let Le=r.convert(D.format,D.colorSpace),K=r.convert(D.type),Y=v(D.internalFormat,Le,K,D.normalized,D.colorSpace),me=n.get(_),Me=n.get(D);if(Me.__renderTarget=_,!me.__hasExternalTextures){let A=Math.max(1,_.width>>pe),X=Math.max(1,_.height>>pe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,pe,Y,A,X,_.depth,0,Le,K,null):t.texImage2D(ee,pe,Y,A,X,0,Le,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ce(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ee,Me.__webglTexture,0,ft(_)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ee,Me.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(R,_,D){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let re=_.depthTexture,ee=re&&re.isDepthTexture?re.type:null,pe=f(_.stencilBuffer,ee),Le=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(_),pe,_.width,_.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(_),pe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,pe,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,R)}else{let re=_.textures;for(let ee=0;ee<re.length;ee++){let pe=re[ee],Le=r.convert(pe.format,pe.colorSpace),K=r.convert(pe.type),Y=v(pe.internalFormat,Le,K,pe.normalized,pe.colorSpace);ce(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(_),Y,_.width,_.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(_),Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(R,_,D){let re=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(_.depthTexture);ee.__renderTarget=_;let pe=re?_.depthTexture.image[0]:_.depthTexture.image;(!ee.__webglTexture||pe.width!==_.width||pe.height!==_.height)&&(pe.width=_.width,pe.height=_.height,_.depthTexture.needsUpdate=!0),re?ie(_.depthTexture,0):se(_.depthTexture,0);let Le=ee.__webglTexture,K=ft(_),Y=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,me=_.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Jn)ce(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Y,Le,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,me,Y,Le,0);else if(_.depthTexture.format===ti)ce(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Y,Le,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,me,Y,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(R){let _=n.get(R),D=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),re){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,re.removeEventListener("dispose",ee)};re.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=re}if(R.depthTexture&&!_.__autoAllocateDepthBuffer)if(D)for(let re=0;re<6;re++)Pe(_.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?Pe(_.__webglFramebuffer[0],R,0):Pe(_.__webglFramebuffer,R,0);else if(D){_.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[re]),_.__webglDepthbuffer[re]===void 0)_.__webglDepthbuffer[re]=i.createRenderbuffer(),Ve(_.__webglDepthbuffer[re],R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=_.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,pe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ve(_.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(R,_,D){let re=n.get(R);_!==void 0&&fe(re.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&We(R)}function it(R){let _=R.texture,D=n.get(R),re=n.get(_);R.addEventListener("dispose",N),M(R);let ee=R.textures,pe=R.isWebGLCubeRenderTarget===!0,Le=ee.length>1;if(Le||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=_.version,a.memory.textures++),pe){D.__webglFramebuffer=[];for(let K=0;K<6;K++)if(_.mipmaps.length>0){D.__webglFramebuffer[K]=[];for(let Y=0;Y<_.mipmaps.length;Y++)D.__webglFramebuffer[K][Y]=i.createFramebuffer()}else D.__webglFramebuffer[K]=i.createFramebuffer()}else{if(_.mipmaps.length>0){D.__webglFramebuffer=[];for(let K=0;K<_.mipmaps.length;K++)D.__webglFramebuffer[K]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(Le)for(let K=0,Y=ee.length;K<Y;K++){let me=n.get(ee[K]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ce(R)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let Y=ee[K];D.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[K]);let me=r.convert(Y.format,Y.colorSpace),Me=r.convert(Y.type),A=v(Y.internalFormat,me,Me,Y.normalized,Y.colorSpace,R.isXRRenderTarget===!0),X=ft(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,A,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,D.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(D.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),ke(i.TEXTURE_CUBE_MAP,_);for(let K=0;K<6;K++)if(_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)fe(D.__webglFramebuffer[K][Y],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Y);else fe(D.__webglFramebuffer[K],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(_)?x(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let K=0,Y=ee.length;K<Y;K++){let me=ee[K],Me=n.get(me),A=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(A=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(A,Me.__webglTexture),ke(A,me),fe(D.__webglFramebuffer,R,me,i.COLOR_ATTACHMENT0+K,A,0),T(me)&&x(A)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,re.__webglTexture),ke(K,_),_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)fe(D.__webglFramebuffer[Y],R,_,i.COLOR_ATTACHMENT0,K,Y);else fe(D.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,K,0);T(_)?x(K):_.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&We(R)}function Q(R){let _=R.textures;for(let D=0,re=_.length;D<re;D++){let ee=_[D];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let pe=F(R),Le=n.get(ee).__webglTexture;t.bindTexture(pe,Le),x(pe),t.unbindTexture()}}}let gt=[];function $e(R){if(R.samples>0){if(ce(R)===!1){let _=R.textures,D=R.width,re=R.height,ee=i.COLOR_BUFFER_BIT,pe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(R),K=_.length>1;if(K)for(let me=0;me<_.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let me=0;me<_.length;me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[me]);let Me=n.get(_[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,D,re,0,0,D,re,ee,i.NEAREST),c===!0&&(gt.length=0,gt.push(i.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&gt.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let me=0;me<_.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,Le.__webglColorRenderbuffer[me]);let Me=n.get(_[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ft(R){return Math.min(s.maxSamples,R.samples)}function ce(R){let _=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Rt(R){let _=a.render.frame;l.get(R)!==_&&(l.set(R,_),R.update())}function He(R,_){let D=R.colorSpace,re=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||D!==sn&&D!==Ti&&(Ze.getTransfer(D)===dt?(re!==Fn||ee!==fn)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",D)),_}function Be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(I.width=R.naturalWidth||R.width,I.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(I.width=R.displayWidth,I.height=R.displayHeight):(I.width=R.width,I.height=R.height),I}this.allocateTextureUnit=Ie,this.resetTextureUnits=Z,this.getTextureUnits=O,this.setTextureUnits=q,this.setTexture2D=se,this.setTexture2DArray=ne,this.setTexture3D=ye,this.setTextureCube=ie,this.rebindTextures=je,this.setupRenderTarget=it,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ce,this.dispose=U}function K1(i,e){function t(n,s=Ti){let r,a=Ze.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===eI)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tI)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===al)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===il)return i.BYTE;if(n===sl)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===Yo)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===kt)return i.HALF_FLOAT;if(n===ol)return i.ALPHA;if(n===Il)return i.RGB;if(n===Fn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===nI)return i.RED;if(n===iI)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===sI)return i.RG_INTEGER;if(n===rI)return i.RGBA_INTEGER;if(n===xa||n===ya||n===va||n===_a)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===aI||n===oI||n===II||n===cI)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===aI)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oI)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===II)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cI)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lI||n===hI||n===uI||n===dI||n===fI||n===Sa||n===pI)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lI||n===hI)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dI)return r.COMPRESSED_R11_EAC;if(n===fI)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return r.COMPRESSED_RG11_EAC;if(n===pI)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mI||n===LI||n===gI||n===EI||n===xI||n===yI||n===vI||n===_I||n===SI||n===TI||n===FI||n===bI||n===MI||n===RI)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===LI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===EI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_I)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===SI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===TI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===FI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===MI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===RI)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wI||n===AI||n===PI)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wI)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===AI)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===PI)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===GI||n===QI||n===Ta||n===CI)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===GI)return r.COMPRESSED_RED_RGTC1_EXT;if(n===QI)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===CI)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eE=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:Y1,fragmentShader:eE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,I=null,l=null,h=null,u=null,d=null,L=null,E=typeof XRWebGLBinding<"u",p=new Gl,m={},y=t.getContextAttributes(),T=null,x=null,F=[],v=[],f=new le,g=null,M=null,b=new Nt;b.viewport=new ht;let w=new Nt;w.viewport=new ht;let N=[b,w],P=new Wo,H=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let se=F[B];return se===void 0&&(se=new qs,F[B]=se),se.getTargetRaySpace()},this.getControllerGrip=function(B){let se=F[B];return se===void 0&&(se=new qs,F[B]=se),se.getGripSpace()},this.getHand=function(B){let se=F[B];return se===void 0&&(se=new qs,F[B]=se),se.getHandSpace()};function W(B){let se=v.indexOf(B.inputSource);if(se===-1)return;let ne=F[se];ne!==void 0&&(ne.update(B.inputSource,B.frame,I||a),ne.dispatchEvent({type:B.type,data:B.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",k);for(let B=0;B<F.length;B++){let se=v[B];se!==null&&(v[B]=null,F[B].disconnect(se))}H=null,U=null,p.reset();for(let B in m)delete m[B];if(e.setRenderTarget(T),d=null,u=null,h=null,s=null,x=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(f.width,f.height,!1),M!==null){let B=M.camera;B.fov=M.fov,B.zoom=M.zoom,B.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return I||a},this.setReferenceSpace=function(B){I=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&E&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return L},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(f),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ye=null,ie=null;y.depth&&(ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?ti:Jn,ye=y.stencil?hs:zn);let Se={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Se),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new qt(u.textureWidth,u.textureHeight,{format:Fn,type:fn,depthTexture:new mi(u.textureWidth,u.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new qt(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),I=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(B){for(let se=0;se<B.removed.length;se++){let ne=B.removed[se],ye=v.indexOf(ne);ye>=0&&(v[ye]=null,F[ye].disconnect(ne))}for(let se=0;se<B.added.length;se++){let ne=B.added[se],ye=v.indexOf(ne);if(ye===-1){for(let Se=0;Se<F.length;Se++)if(Se>=v.length){v.push(ne),ye=Se;break}else if(v[Se]===null){v[Se]=ne,ye=Se;break}if(ye===-1)break}let ie=F[ye];ie&&ie.connect(ne)}}function $(B,se){se===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(se.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let se=B.near,ne=B.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(ne=p.depthFar)),P.near=w.near=b.near=se,P.far=w.far=b.far=ne,(H!==P.near||U!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),H=P.near,U=P.far),P.layers.mask=B.layers.mask|6,b.layers.mask=P.layers.mask&-5,w.layers.mask=P.layers.mask&-3;let ye=B.parent,ie=P.cameras;$(P,ye);for(let Se=0;Se<ie.length;Se++)$(ie[Se],ye);P.projectionMatrix.copy(b.projectionMatrix),P.projectionMatrixInverse.copy(b.projectionMatrixInverse),M===null&&B.isPerspectiveCamera&&(M={camera:B,fov:B.fov,zoom:B.zoom}),Z(B,P,ye)};function Z(B,se,ne){ne===null?B.matrix.copy(se.matrixWorld):(B.matrix.copy(ne.matrixWorld),B.matrix.invert(),B.matrix.multiply(se.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(se.projectionMatrix),B.projectionMatrixInverse.copy(se.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=es*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(B){c=B,u!==null&&(u.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(B){return m[B]};let O=null;function q(B,se){if(l=se.getViewerPose(I||a),L=se,l!==null){let ne=l.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ye=!1;ne.length!==P.cameras.length&&(P.cameras.length=0,ye=!0);for(let Qe=0;Qe<ne.length;Qe++){let ke=ne[Qe],at=null;if(d!==null)at=d.getViewport(ke);else{let de=h.getViewSubImage(u,ke);at=de.viewport,Qe===0&&(e.setRenderTargetTextures(x,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(x))}let te=N[Qe];te===void 0&&(te=new Nt,te.layers.enable(Qe),te.viewport=new ht,N[Qe]=te),te.matrix.fromArray(ke.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ke.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(at.x,at.y,at.width,at.height),Qe===0&&(P.matrix.copy(te.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ye===!0&&P.cameras.push(te)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){h=n.getBinding();let Qe=h.getDepthInformation(ne[0]);Qe&&Qe.isValid&&Qe.texture&&p.init(Qe,s.renderState)}if(ie&&ie.includes("camera-access")&&E){e.state.unbindTexture(),h=n.getBinding();for(let Qe=0;Qe<ne.length;Qe++){let ke=ne[Qe].camera;if(ke){let at=m[ke];at||(at=new $r,m[ke]=at);let te=h.getCameraImage(ke);at.sourceTexture=te}}}}for(let ne=0;ne<F.length;ne++){let ye=v[ne],ie=F[ne];ye!==null&&ie!==void 0&&ie.update(ye,se,I||a)}O&&O(B,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),L=null}let Ie=new Ud;Ie.setAnimationLoop(q),this.setAnimationLoop=function(B){O=B},this.dispose=function(){}}},tE=new Ue,Zd=new Je;Zd.set(-1,0,0,0,1,0,0,0,1);function nE(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,xl(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,T,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),l(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),L(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),E(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,y,T):m.isSpriteMaterial?I(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===jt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===jt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),T=y.envMap,x=y.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(tE.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function I(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function L(p,m){m.matcap&&(p.matcap.value=m.matcap)}function E(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iE(i,e,t,n){let s={},r={};function a(y,T){let x=T.program;n.uniformBlockBinding(y,x,s[y.id])}function o(y,T){let x=s[y.id];x===void 0&&(L(y),x=c(y),s[y.id]=x,y.addEventListener("dispose",p));let F=T.program;n.updateUBOMapping(y,F);let v=e.render.frame;r[y.id]!==v&&(I(y),r[y.id]=v)}function c(y){let T=i.createBuffer(),x=y.__size,F=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,x,F),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function I(y){let T=s[y.id],x=y.uniforms,F=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let v=0,f=x.length;v<f;v++){let g=x[v];if(Array.isArray(g))for(let M=0,b=g.length;M<b;M++)l(g[M],v,M,F);else l(g,v,0,F)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(y,T,x,F){if(u(y,T,x,F)===!0){let v=y.__offset,f=y.value;if(Array.isArray(f)){let g=0;for(let M=0;M<f.length;M++){let b=f[M],w=E(b,!0);h(b,y.__data,g),g+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function h(y,T,x){typeof y=="number"||typeof y=="boolean"?T[x]=y:y.isMatrix3?(T[x]=y.elements[0],T[x+1]=y.elements[1],T[x+2]=y.elements[2],T[x+3]=0,T[x+4]=y.elements[3],T[x+5]=y.elements[4],T[x+6]=y.elements[5],T[x+7]=0,T[x+8]=y.elements[6],T[x+9]=y.elements[7],T[x+10]=y.elements[8],T[x+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-x),x):y.toArray(T,x)}function u(y,T,x,F){let v=y.value,f=T+"_"+x;if(Array.isArray(v)){F[f]===void 0&&(F[f]=[]);let g=F[f],M=!1;for(let b=0;b<v.length;b++)d(v[b],g,b)===!0&&(M=!0);return M}return d(v,F,f)}function d(y,T,x){if(T[x]===void 0)return typeof y=="number"||typeof y=="boolean"?T[x]=y:ArrayBuffer.isView(y)?T[x]=y.slice():T[x]=y.clone(),!0;{let F=T[x];if(typeof y=="number"||typeof y=="boolean"){if(F!==y)return T[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(F.equals(y)===!1)return F.copy(y),!0}}return!1}function L(y){let T=y.uniforms,x=0,F=16;for(let f=0,g=T.length;f<g;f++){let M=Array.isArray(T[f])?T[f]:[T[f]];for(let b=0,w=M.length;b<w;b++){let N=M[b],P=Array.isArray(N.value)?N.value:[N.value],H=Array.isArray(T[f])||Array.isArray(N.value),U=x;for(let z=0,k=P.length;z<k;z++){let $=P[z],Z=E($,H),O=x%F,q=O%Z.boundary,Ie=O+q;x+=q,Ie!==0&&F-Ie<Z.storage&&(x+=F-Ie),z===0&&(U=x),x+=Z.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((x-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let v=x%F;return v>0&&(x+=F-v),y.__size=x,y.__cache={},this}function E(y,T){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(y){let T=y.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var sE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function rE(){return ni===null&&(ni=new Js(sE,16,16,Ni,kt),ni.name="DFG_LUT",ni.minFilter=Ht,ni.magFilter=Ht,ni.wrapS=vn,ni.wrapT=vn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var UI=class{constructor(e={}){let{canvas:t=cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:I=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fn}=e;this.isWebGLRenderer=!0;let L;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");L=n.getContextAttributes().alpha}else L=a;let E=d,p=new Set([rI,sI,iI]),m=new Set([fn,zn,rr,hs,eI,tI]),y=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},F=null,v=null,f=[],g=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,w=!1,N=null,P=null,H=null,U=null;this._outputColorSpace=Ft;let W=0,z=0,k=null,$=-1,Z=null,O=new ht,q=new ht,Ie=null,B=new Oe(0),se=0,ne=t.width,ye=t.height,ie=1,Se=null,ct=null,Qe=new ht(0,0,ne,ye),ke=new ht(0,0,ne,ye),at=!1,te=new Qi,de=new Po,he=!1,be=!1,fe=new Ue,Ve=new G,Pe=new ht,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function it(){return k===null?ie:1}let Q=n;function gt(S,C){return t.getContext(S,C)}let $e,ft,ce,Rt,He,Be,R,_,D,re,ee,pe,Le,K,Y,me,Me,A,X,ae,ue,xe,ve;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:I,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",_e,!1),Q===null){let C="webgl2";if(Q=gt(C,S),Q===null)throw gt(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(S){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ze("WebGLRenderer: "+S.message),S}function qe(){$e=new mg(Q),$e.init(),ue=new K1(Q,$e),ft=new rg(Q,$e,e,ue),ce=new X1(Q,$e),ft.reversedDepthBuffer&&u&&ce.buffers.depth.setReversed(!0),P=Q.createFramebuffer(),H=Q.createFramebuffer(),U=Q.createFramebuffer(),Rt=new Eg(Q),He=new O1,Be=new Z1(Q,$e,ce,He,ft,ue,Rt),R=new pg(b),_=new g0(Q),xe=new ig(Q,_),D=new Lg(Q,_,Rt,xe),re=new yg(Q,D,_,xe,Rt),A=new xg(Q,ft,Be),Y=new ag(He),ee=new C1(b,R,$e,ft,xe,Y),pe=new nE(b,He),Le=new H1,K=new B1($e),Me=new ng(b,R,ce,re,L,c),me=new W1(b,re,ft),ve=new iE(Q,Rt,ft,ce),X=new sg(Q,$e,Rt),ae=new gg(Q,$e,Rt),Rt.programs=ee.programs,b.capabilities=ft,b.extensions=$e,b.properties=He,b.renderLists=Le,b.shadowMap=me,b.state=ce,b.info=Rt}E!==fn&&(M=new _g(E,t.width,t.height,o,s,r));let oe=new Ql(b,Q);this.xr=oe,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let S=$e.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=$e.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(S){S===void 0||S===ie||(ie=S,this.setSize(ne,ye,!1))},this.getSize=function(S){return S.set(ne,ye)},this.setSize=function(S,C,j=!0){if(oe.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=S,ye=C,t.width=Math.floor(S*ie),t.height=Math.floor(C*ie),j===!0&&(t.style.width=S+"px",t.style.height=C+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,S,C)},this.getDrawingBufferSize=function(S){return S.set(ne*ie,ye*ie).floor()},this.setDrawingBufferSize=function(S,C,j){ne=S,ye=C,ie=j,t.width=Math.floor(S*j),t.height=Math.floor(C*j),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,S,C)},this.setEffects=function(S){if(E===fn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let C=0;C<S.length;C++)if(S[C].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(O)},this.getViewport=function(S){return S.copy(Qe)},this.setViewport=function(S,C,j,V){S.isVector4?Qe.set(S.x,S.y,S.z,S.w):Qe.set(S,C,j,V),ce.viewport(O.copy(Qe).multiplyScalar(it()).round())},this.getScissor=function(S){return S.copy(ke)},this.setScissor=function(S,C,j,V){S.isVector4?ke.set(S.x,S.y,S.z,S.w):ke.set(S,C,j,V),ce.scissor(q.copy(ke).multiplyScalar(it()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(S){ce.setScissorTest(at=S)},this.setOpaqueSort=function(S){Se=S},this.setTransparentSort=function(S){ct=S},this.getClearColor=function(S){return S.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(S=!0,C=!0,j=!0){let V=0;if(S){let J=!1;if(k!==null){let ge=k.texture.format;J=p.has(ge)}if(J){let ge=k.texture.type,Re=m.has(ge),Ee=Me.getClearColor(),Fe=Me.getClearAlpha(),Ne=Ee.r,De=Ee.g,ot=Ee.b;Re?(y[0]=Ne,y[1]=De,y[2]=ot,y[3]=Fe,Q.clearBufferuiv(Q.COLOR,0,y)):(T[0]=Ne,T[1]=De,T[2]=ot,T[3]=Fe,Q.clearBufferiv(Q.COLOR,0,T))}else V|=Q.COLOR_BUFFER_BIT}C&&(V|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(V|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&Q.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),M!==null&&M.dispose(),Me.dispose(),Le.dispose(),K.dispose(),Be.dispose(),He.dispose(),R.dispose(),re.dispose(),D.dispose(),xe.dispose(),ve.dispose(),ee.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Fh),oe.removeEventListener("sessionend",bh),Vi.stop()};function Xe(S){S.preventDefault(),Qr("WebGLRenderer: Context Lost."),w=!0}function Ge(){Qr("WebGLRenderer: Context Restored."),w=!1;let S=Rt.autoReset,C=me.enabled,j=me.autoUpdate,V=me.needsUpdate,J=me.type;qe(),Rt.autoReset=S,me.enabled=C,me.autoUpdate=j,me.needsUpdate=V,me.type=J}function _e(S){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ye(S){let C=S.target;C.removeEventListener("dispose",Ye),Pt(C)}function Pt(S){An(S),He.remove(S)}function An(S){let C=He.get(S).programs;C!==void 0&&(C.forEach(function(j){ee.releaseProgram(j)}),(S.isShaderMaterial||S.isNodeMaterial)&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,C,j,V,J,ge){C===null&&(C=We);let Re=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ee=Hf(S,C,j,V,J);ce.setMaterial(V,Re);let Fe=j.index,Ne=1;if(V.wireframe===!0){if(Fe=D.getWireframeAttribute(j),Fe===void 0)return;Ne=2}let De=j.drawRange,ot=j.attributes.position,Ae=De.start*Ne,st=(De.start+De.count)*Ne;ge!==null&&(Ae=Math.max(Ae,ge.start*Ne),st=Math.min(st,(ge.start+ge.count)*Ne)),Fe!==null?(Ae=Math.max(Ae,0),st=Math.min(st,Fe.count)):ot!=null&&(Ae=Math.max(Ae,0),st=Math.min(st,ot.count));let wt=st-Ae;if(wt<0||wt===1/0)return;xe.setup(J,V,Ee,j,Fe);let vt,xt=X;if(Fe!==null&&(vt=_.get(Fe),xt=ae,xt.setIndex(vt)),J.isMesh)V.wireframe===!0?(ce.setLineWidth(V.wireframeLinewidth*it()),xt.setMode(Q.LINES)):xt.setMode(Q.TRIANGLES);else if(J.isLine){let Xt=V.linewidth;Xt===void 0&&(Xt=1),ce.setLineWidth(Xt*it()),J.isLineSegments?xt.setMode(Q.LINES):J.isLineLoop?xt.setMode(Q.LINE_LOOP):xt.setMode(Q.LINE_STRIP)}else J.isPoints?xt.setMode(Q.POINTS):J.isSprite&&xt.setMode(Q.TRIANGLES);if(J.isBatchedMesh)if($e.get("WEBGL_multi_draw"))xt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Xt=J._multiDrawStarts,we=J._multiDrawCounts,tn=J._multiDrawCount,pt=Fe?_.get(Fe).bytesPerElement:1,Bi=He.get(V).currentProgram.getUniforms();for(let Zt=0;Zt<tn;Zt++)Bi.setValue(Q,"_gl_DrawID",Zt),xt.render(Xt[Zt]/pt,we[Zt])}else if(J.isInstancedMesh)xt.renderInstances(Ae,wt,J.count);else if(j.isInstancedBufferGeometry){let Xt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,we=Math.min(j.instanceCount,Xt);xt.renderInstances(Ae,wt,we)}else xt.render(Ae,wt)};function Th(S,C,j,V){N!==null&&S.isNodeMaterial&&N.setObject(V,S),he===!0&&Y.setState(S,j,!1),S.transparent===!0&&S.side===Ut&&S.forceSinglePass===!1?(S.side=jt,S.needsUpdate=!0,Lr(S,C,V),S.side=Kn,S.needsUpdate=!0,Lr(S,C,V),S.side=Ut):Lr(S,C,V)}this.compile=function(S,C,j=null){j===null&&(j=S),N!==null&&N.renderStart(S,C,j),v=K.get(j),v.init(C),g.push(v),j.traverseVisible(function(J){J.isLight&&J.layers.test(C.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),S!==j&&S.traverseVisible(function(J){J.isLight&&J.layers.test(C.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),v.setupLights(),N!==null&&N.updateLights(v.state.lightsArray),be=this.localClippingEnabled,he=Y.init(this.clippingPlanes,be),he===!0&&Y.setGlobalState(this.clippingPlanes,C),N!==null&&me.render(v.state.shadowsArray,j,C);let V=new Set;return S.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ge=J.material;if(ge)if(Array.isArray(ge))for(let Re=0;Re<ge.length;Re++){let Ee=ge[Re];Th(Ee,j,C,J),V.add(Ee)}else Th(ge,j,C,J),V.add(ge)}),v=g.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(S,C,j=null){let V=this.compile(S,C,j);return new Promise(J=>{function ge(){if(V.forEach(function(Re){let Fe=He.get(Re).currentProgram;(Fe===void 0||Fe.isReady())&&V.delete(Re)}),V.size===0){J(S);return}setTimeout(ge,10)}$e.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ic=null;function Of(S){ic&&ic(S)}function Fh(){Vi.stop()}function bh(){Vi.start()}let Vi=new Ud;Vi.setAnimationLoop(Of),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(S){ic=S,oe.setAnimationLoop(S),S===null?Vi.stop():Vi.start()},oe.addEventListener("sessionstart",Fh),oe.addEventListener("sessionend",bh),this.render=function(S,C){if(C!==void 0&&C.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;N!==null&&N.renderStart(S,C);let j=oe.enabled===!0&&oe.isPresenting===!0,V=M!==null&&(k===null||j)&&M.begin(b,k);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(C),C=oe.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,C,k),v=K.get(S,g.length),v.init(C),v.state.textureUnits=Be.getTextureUnits(),g.push(v),fe.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?de.setFromArrayCamera(C):te.setFromProjectionMatrix(fe,_n,C.reversedDepth),be=this.localClippingEnabled,he=Y.init(this.clippingPlanes,be),F=Le.get(S,f.length),F.init(),f.push(F),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Re=b.xr.getDepthSensingMesh();Re!==null&&sc(Re,C,-1/0,b.sortObjects)}sc(S,C,0,b.sortObjects),F.finish(),N!==null&&N.updateLights(v.state.lightsArray),b.sortObjects===!0&&F.sort(Se,ct),je=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,je&&Me.addToRenderList(F,S),this.info.autoReset===!0&&this.info.reset(),he===!0&&Y.beginShadows();let J=v.state.shadowsArray;if(me.render(J,S,C),he===!0&&Y.endShadows(),(V&&M.hasRenderPass())===!1){let Re=F.opaque,Ee=F.transmissive;if(v.setupLights(),C.isArrayCamera){let Fe=C.cameras;if(Ee.length>0)for(let Ne=0,De=Fe.length;Ne<De;Ne++){let ot=Fe[Ne];Rh(Re,Ee,S,ot)}je&&Me.render(S);for(let Ne=0,De=Fe.length;Ne<De;Ne++){let ot=Fe[Ne];Mh(F,S,ot,ot.viewport)}}else Ee.length>0&&Rh(Re,Ee,S,C),je&&Me.render(S),Mh(F,S,C)}k!==null&&z===0&&(Be.updateMultisampleRenderTarget(k),Be.updateRenderTargetMipmap(k)),V&&M.end(b),S.isScene===!0&&S.onAfterRender(b,S,C),xe.resetDefaultState(),$=-1,Z=null,g.pop(),g.length>0?(v=g[g.length-1],Be.setTextureUnits(v.state.textureUnits),he===!0&&Y.setGlobalState(b.clippingPlanes,v.state.camera)):v=null,f.pop(),f.length>0?F=f[f.length-1]:F=null,N!==null&&N.renderEnd()};function sc(S,C,j,V){if(S.visible===!1)return;if(S.layers.test(C.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(C);else if(S.isLight)v.pushLight(S),S.castShadow&&v.pushShadow(S);else if(S.isSprite){let Re=C.isArrayCamera?de:te;if(!S.frustumCulled||S.intersectsFrustum(Re)){V&&Pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(fe);let Ee=re.update(S),Fe=S.material;Fe.visible&&F.push(S,Ee,Fe,j,Pe.z,null,C)}}else if(S.isMesh||S.isLine||S.isPoints){let Re=C.isArrayCamera?de:te;if(!S.frustumCulled||S.intersectsFrustum(Re)){let Ee=re.update(S),Fe=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pe.copy(S.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Pe.copy(Ee.boundingSphere.center)),Pe.applyMatrix4(S.matrixWorld).applyMatrix4(fe)),Array.isArray(Fe)){let Ne=Ee.groups;for(let De=0,ot=Ne.length;De<ot;De++){let Ae=Ne[De],st=Fe[Ae.materialIndex];st&&st.visible&&F.push(S,Ee,st,j,Pe.z,Ae,C)}}else Fe.visible&&F.push(S,Ee,Fe,j,Pe.z,null,C)}}}let ge=S.children;for(let Re=0,Ee=ge.length;Re<Ee;Re++)sc(ge[Re],C,j,V)}function Mh(S,C,j,V){let{opaque:J,transmissive:ge,transparent:Re}=S;v.setupLightsView(j),he===!0&&Y.setGlobalState(b.clippingPlanes,j),V&&ce.viewport(O.copy(V)),J.length>0&&za(J,C,j),ge.length>0&&za(ge,C,j),Re.length>0&&za(Re,C,j),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Rh(S,C,j,V){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[V.id]===void 0){let Ae=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[V.id]=new qt(1,1,{generateMipmaps:!0,type:Ae?kt:fn,minFilter:ei,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ge=v.state.transmissionRenderTarget[V.id],Re=V.viewport||O;ge.setSize(Re.z*b.transmissionResolutionScale,Re.w*b.transmissionResolutionScale);let Ee=b.getRenderTarget(),Fe=b.getActiveCubeFace(),Ne=b.getActiveMipmapLevel();b.setRenderTarget(ge),b.getClearColor(B),se=b.getClearAlpha(),se<1&&b.setClearColor(16777215,.5),b.clear(),je&&Me.render(j);let De=b.toneMapping;b.toneMapping=Yn;let ot=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),v.setupLightsView(V),he===!0&&Y.setGlobalState(b.clippingPlanes,V),za(S,j,V),Be.updateMultisampleRenderTarget(ge),Be.updateRenderTargetMipmap(ge),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let st=0,wt=C.length;st<wt;st++){let vt=C[st],{object:xt,geometry:Xt,material:we,group:tn}=vt;if(we.side===Ut&&xt.layers.test(V.layers)){let pt=we.side;we.side=jt,we.needsUpdate=!0,wh(xt,j,V,Xt,we,tn),we.side=pt,we.needsUpdate=!0,Ae=!0}}Ae===!0&&(Be.updateMultisampleRenderTarget(ge),Be.updateRenderTargetMipmap(ge))}b.setRenderTarget(Ee,Fe,Ne),b.setClearColor(B,se),ot!==void 0&&(V.viewport=ot),b.toneMapping=De}function za(S,C,j){let V=C.isScene===!0?C.overrideMaterial:null;for(let J=0,ge=S.length;J<ge;J++){let Re=S[J],{object:Ee,geometry:Fe,group:Ne}=Re,De=Re.material;De.allowOverride===!0&&V!==null&&(De=V),Ee.layers.test(j.layers)&&wh(Ee,C,j,Fe,De,Ne)}}function wh(S,C,j,V,J,ge){N!==null&&J.isNodeMaterial&&N.setObject(S,J),S.onBeforeRender(b,C,j,V,J,ge),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),J.onBeforeRender(b,C,j,V,S,ge),J.transparent===!0&&J.side===Ut&&J.forceSinglePass===!1?(J.side=jt,J.needsUpdate=!0,b.renderBufferDirect(j,C,V,J,S,ge),J.side=Kn,J.needsUpdate=!0,b.renderBufferDirect(j,C,V,J,S,ge),J.side=Ut):b.renderBufferDirect(j,C,V,J,S,ge),S.onAfterRender(b,C,j,V,J,ge)}function Ah(S){let C=0;for(let j of S)j.texture!==null&&C++;return C}function Lr(S,C,j){C.isScene!==!0&&(C=We);let V=He.get(S),J=v.state.lights,ge=v.state.shadowsArray,Re=J.state.version,Ee=ee.getParameters(S,J.state,ge,C,j,v.state.lightProbeGridArray),Fe=ee.getProgramCacheKey(Ee),Ne=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?C.environment:null,V.fog=C.fog;let De=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=R.get(S.envMap||V.environment,De),V.envMapRotation=V.environment!==null&&S.envMap===null?C.environmentRotation:S.envMapRotation,Ne===void 0&&(S.addEventListener("dispose",Ye),Ne=new Map,V.programs=Ne,V.programVariants=new Map);let ot=Ne.get(Fe);if(ot!==void 0){if(V.currentProgram===ot&&V.lightsStateVersion===Re)return Gh(S,Ee),ot}else Ee.uniforms=ee.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,j,Ee),S.onBeforeCompile(Ee,b),ot=ee.acquireProgram(Ee,Fe),Ne.set(Fe,ot),V.uniforms=Ee.uniforms;let Ae=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ae.clippingPlanes=Y.uniform),Gh(S,Ee),V.needsLights=qf(S),V.lightsStateVersion=Re,V.needsLights&&(Ae.ambientLightColor.value=J.state.ambient,Ae.sunLights.value=J.state.sun,Ae.sunLightShadows.value=J.state.sunShadow,Ae.directionalLights.value=J.state.directional,Ae.directionalLightShadows.value=J.state.directionalShadow,Ae.spotLights.value=J.state.spot,Ae.spotLightShadows.value=J.state.spotShadow,Ae.rectAreaLights.value=J.state.rectArea,Ae.ltc_1.value=J.state.rectAreaLTC1,Ae.ltc_2.value=J.state.rectAreaLTC2,Ae.pointLights.value=J.state.point,Ae.pointLightShadows.value=J.state.pointShadow,Ae.hemisphereLights.value=J.state.hemi,Ae.sunShadowMatrix.value=J.state.sunShadowMatrix,Ae.sunShadowCascade.value=J.state.sunShadowCascade,Ae.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ae.spotLightMatrix.value=J.state.spotLightMatrix,Ae.spotLightMap.value=J.state.spotLightMap,Ae.pointShadowMatrix.value=J.state.pointShadowMatrix),V.numLightProbeGrids=Ah(v.state.lightProbeGridArray),V.currentProgram=ot,V.uniformsList=null,ot}function Nf(S,C,j,V,J){let ge=He.get(S),Re=ge.currentProgram.id+","+V+","+J,Ee=ge.programVariants.get(Re);return Ee===void 0?(Ee=Lr(S,C,j),ge.programVariants.set(Re,Ee)):(ge.currentProgram=Ee,ge.uniformsList=null,ge.outputColorSpace=V,ge.toneMapping=J),Ee}function Ph(S){if(S.uniformsList===null){let C=S.currentProgram.getUniforms();S.uniformsList=or.seqWithValue(C.seq,S.uniforms)}return S.uniformsList}function Gh(S,C){let j=He.get(S);j.outputColorSpace=C.outputColorSpace,j.batching=C.batching,j.batchingColor=C.batchingColor,j.instancing=C.instancing,j.instancingColor=C.instancingColor,j.instancingMorph=C.instancingMorph,j.skinning=C.skinning,j.morphTargets=C.morphTargets,j.morphNormals=C.morphNormals,j.morphColors=C.morphColors,j.morphTargetsCount=C.morphTargetsCount,j.numClippingPlanes=C.numClippingPlanes,j.numIntersection=C.numClipIntersection,j.vertexAlphas=C.vertexAlphas,j.vertexTangents=C.vertexTangents,j.toneMapping=C.toneMapping}function Hf(S,C,j,V,J){C.isScene!==!0&&(C=We),Be.resetTextureUnits();let ge=C.fog,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?C.environment:null,Ee=k===null?b.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ze.workingColorSpace,Fe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ne=R.get(V.envMap||Re,Fe),De=V.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ot=!!j.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!j.morphAttributes.position,st=!!j.morphAttributes.normal,wt=!!j.morphAttributes.color,vt=Yn;V.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(vt=b.toneMapping);let xt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Xt=xt!==void 0?xt.length:0,we=He.get(V),tn=v.state.lights;if(he===!0&&(be===!0||S!==Z)){let _t=S===Z&&V.id===$;Y.setState(V,S,_t)}let pt=!1,Bi=!1;V.version===we.__version?we.needsLights&&we.lightsStateVersion!==tn.state.version||J.isBatchedMesh&&we.batching===!1||!J.isBatchedMesh&&we.batching===!0||J.isBatchedMesh&&we.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&we.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&we.instancing===!1||!J.isInstancedMesh&&we.instancing===!0||J.isSkinnedMesh&&we.skinning===!1||!J.isSkinnedMesh&&we.skinning===!0||J.isInstancedMesh&&we.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&we.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&we.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&we.instancingMorph===!1&&J.morphTexture!==null||we.envMap!==Ne||V.fog===!0&&we.fog!==ge||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Y.numPlanes||we.numIntersection!==Y.numIntersection)||we.vertexAlphas!==De||we.vertexTangents!==ot||we.morphTargets!==Ae||we.morphNormals!==st||we.morphColors!==wt||we.morphTargetsCount!==Xt||we.numLightProbeGrids!==Ah(v.state.lightProbeGridArray)?pt=!0:(we.outputColorSpace!==Ee||we.toneMapping!==vt)&&(Bi=!0):(pt=!0,we.__version=V.version);let Zt=we.currentProgram;(pt===!0||Bi===!0)&&(Zt=Bi===!0?Nf(V,C,J,Ee,vt):Lr(V,C,J),N&&V.isNodeMaterial&&N.onUpdateProgram(V,Zt,we));let qa=!1,Mi=!1,$i=!1,lt=Zt.getUniforms(),$t=we.uniforms;if(ce.useProgram(Zt.program)&&(qa=!0,Mi=!0,$i=!0),V.id!==$&&($=V.id,Mi=!0),qa||Z!==S){ce.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),lt.setValue(Q,"projectionMatrix",S.projectionMatrix),lt.setValue(Q,"viewMatrix",S.matrixWorldInverse);let Ot=lt.map.cameraPosition;Ot!==void 0&&Ot.setValue(Q,Ve.setFromMatrixPosition(S.matrixWorld)),ft.logarithmicDepthBuffer&&lt.setValue(Q,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&lt.setValue(Q,"isOrthographic",S.isOrthographicCamera===!0),Z!==S&&(Z=S,Mi=!0,$i=!0)}if(we.needsLights&&(tn.state.sunShadowMap.length>0&&lt.setValue(Q,"sunShadowMap",tn.state.sunShadowMap,Be),tn.state.directionalShadowMap.length>0&&lt.setValue(Q,"directionalShadowMap",tn.state.directionalShadowMap,Be),tn.state.spotShadowMap.length>0&&lt.setValue(Q,"spotShadowMap",tn.state.spotShadowMap,Be),tn.state.pointShadowMap.length>0&&lt.setValue(Q,"pointShadowMap",tn.state.pointShadowMap,Be)),J.isSkinnedMesh){lt.setOptional(Q,J,"bindMatrix"),lt.setOptional(Q,J,"bindMatrixInverse");let _t=J.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),lt.setValue(Q,"boneTexture",_t.boneTexture,Be))}J.isBatchedMesh&&(lt.setOptional(Q,J,"batchingTexture"),lt.setValue(Q,"batchingTexture",J._matricesTexture,Be),lt.setOptional(Q,J,"batchingIdTexture"),lt.setValue(Q,"batchingIdTexture",J._indirectTexture,Be),lt.setOptional(Q,J,"batchingColorTexture"),J._colorsTexture!==null&&lt.setValue(Q,"batchingColorTexture",J._colorsTexture,Be));let Pn=j.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&A.update(J,j,Zt),(Mi||we.receiveShadow!==J.receiveShadow)&&(we.receiveShadow=J.receiveShadow,lt.setValue(Q,"receiveShadow",J.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&C.environment!==null&&($t.envMapIntensity.value=C.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=rE()),Mi){if(lt.setValue(Q,"toneMappingExposure",b.toneMappingExposure),we.needsLights&&zf($t,$i),ge&&V.fog===!0&&pe.refreshFogUniforms($t,ge),pe.refreshMaterialUniforms($t,V,ie,ye,v.state.transmissionRenderTarget[S.id]),we.needsLights&&we.numLightProbeGrids>0){let _t=x,Ot=0;for(let Un of v.state.lightProbeGridArray)Un.texture!==null&&(_t.textures[Ot]=Un.texture,_t.min[Ot]=Un.boundingBox.min,_t.max[Ot]=Un.boundingBox.max,_t.resolution[Ot]=Un.resolution,_t.intensity[Ot]=Un.intensity,Ot++);for(let Un in _t)_t[Un].length=Ot;$t.probesSH.value=_t.textures,$t.probesMin.value=_t.min,$t.probesMax.value=_t.max,$t.probesResolution.value=_t.resolution,$t.probesIntensity.value=_t.intensity}or.upload(Q,Ph(we),$t,Be)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(or.upload(Q,Ph(we),$t,Be),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&lt.setValue(Q,"center",J.center),lt.setValue(Q,"modelViewMatrix",J.modelViewMatrix),lt.setValue(Q,"normalMatrix",J.normalMatrix),lt.setValue(Q,"modelMatrix",J.matrixWorld),V.uniformsGroups!==void 0){let _t=V.uniformsGroups;for(let Ot=0,Un=_t.length;Ot<Un;Ot++){let Ch=_t[Ot];ve.update(Ch,Zt),ve.bind(Ch,Zt)}}return Zt}function zf(S,C){S.ambientLightColor.needsUpdate=C,S.sunLights.needsUpdate=C,S.sunLightShadows.needsUpdate=C,S.directionalLights.needsUpdate=C,S.directionalLightShadows.needsUpdate=C,S.pointLights.needsUpdate=C,S.pointLightShadows.needsUpdate=C,S.spotLights.needsUpdate=C,S.spotLightShadows.needsUpdate=C,S.rectAreaLights.needsUpdate=C,S.hemisphereLights.needsUpdate=C}function qf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(S,C,j){let V=He.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),He.get(S.texture).__webglTexture=C,He.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:j,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,C){let j=He.get(S);j.__webglFramebuffer=C,j.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(S,C=0,j=0){k=S,W=C,z=j;let V=null,J=!1,ge=!1;if(S){let Ee=He.get(S);if(Ee.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(Q.FRAMEBUFFER,Ee.__webglFramebuffer),O.copy(S.viewport),q.copy(S.scissor),Ie=S.scissorTest,ce.viewport(O),ce.scissor(q),ce.setScissorTest(Ie),$=-1;return}else if(Ee.__webglFramebuffer===void 0)Be.setupRenderTarget(S);else if(Ee.__hasExternalTextures)Be.rebindTextures(S,He.get(S.texture).__webglTexture,He.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let De=S.depthTexture;if(Ee.__boundDepthTexture!==De){if(De!==null&&He.has(De)&&(S.width!==De.image.width||S.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(S)}}let Fe=S.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ge=!0);let Ne=He.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ne[C])?V=Ne[C][j]:V=Ne[C],J=!0):S.samples>0&&Be.useMultisampledRTT(S)===!1?V=He.get(S).__webglMultisampledFramebuffer:Array.isArray(Ne)?V=Ne[j]:V=Ne,O.copy(S.viewport),q.copy(S.scissor),Ie=S.scissorTest}else O.copy(Qe).multiplyScalar(ie).round(),q.copy(ke).multiplyScalar(ie).round(),Ie=at;if(j!==0&&(V=P),ce.bindFramebuffer(Q.FRAMEBUFFER,V)&&ce.drawBuffers(S,V),ce.viewport(O),ce.scissor(q),ce.setScissorTest(Ie),J){let Ee=He.get(S.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+C,Ee.__webglTexture,j)}else if(ge){let Ee=C;for(let Fe=0;Fe<S.textures.length;Fe++){let Ne=He.get(S.textures[Fe]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Fe,Ne.__webglTexture,j,Ee)}}else if(S!==null&&j!==0){let Ee=He.get(S.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ee.__webglTexture,j)}$=-1};function Qh(S){let C=He.get(S);return(C.__readFormat!==S.format||C.__readType!==S.type)&&(C.__readFormat=S.format,C.__readType=S.type,C.__formatReadable=ft.textureFormatReadable(S.format),C.__typeReadable=ft.textureTypeReadable(S.type)),C}this.readRenderTargetPixels=function(S,C,j,V,J,ge,Re,Ee=0){if(!(S&&S.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=He.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(Fe=Fe[Re]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let Ne=ce.getBoundFramebuffer(Q.READ_FRAMEBUFFER);ce.bindFramebuffer(Q.READ_FRAMEBUFFER,Fe);try{let De=S.textures[Ee],ot=De.format,Ae=De.type;S.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ee);let st=Qh(De);if(st.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=S.width-V&&j>=0&&j<=S.height-J&&Q.readPixels(C,j,V,J,ue.convert(ot),ue.convert(Ae),ge)}finally{ce.bindFramebuffer(Q.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(S,C,j,V,J,ge,Re,Ee=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=He.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(Fe=Fe[Re]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(C>=0&&C<=S.width-V&&j>=0&&j<=S.height-J){let Ne=ce.getBoundFramebuffer(Q.READ_FRAMEBUFFER);ce.bindFramebuffer(Q.READ_FRAMEBUFFER,Fe);let De=S.textures[Ee],ot=De.format,Ae=De.type;S.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ee);let st=Qh(De);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,wt),Q.bufferData(Q.PIXEL_PACK_BUFFER,ge.byteLength,Q.STREAM_READ),Q.readPixels(C,j,V,J,ue.convert(ot),ue.convert(Ae),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(Q.READ_FRAMEBUFFER,Ne);let vt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await hd(Q,vt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,wt),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,ge),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(wt),Q.deleteSync(vt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,C=null,j=0){let V=Math.pow(2,-j),J=Math.floor(S.image.width*V),ge=Math.floor(S.image.height*V),Re=C!==null?C.x:0,Ee=C!==null?C.y:0;Be.setTexture2D(S,0),ce.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,j,0,0,Re,Ee,J,ge),ce.unbindTexture()},this.copyTextureToTexture=function(S,C,j=null,V=null,J=0,ge=0){let Re,Ee,Fe,Ne,De,ot,Ae,st,wt,vt=S.isCompressedTexture?S.mipmaps[ge]:S.image;if(j!==null)Re=j.max.x-j.min.x,Ee=j.max.y-j.min.y,Fe=j.isBox3?j.max.z-j.min.z:1,Ne=j.min.x,De=j.min.y,ot=j.isBox3?j.min.z:0;else{let lt=Math.pow(2,-J);Re=Math.floor(S.width*lt),Ee=Math.floor(S.height*lt),S.isDataArrayTexture?Fe=vt.depth:S.isData3DTexture?Fe=Math.floor(vt.depth*lt):Fe=1,Ne=0,De=0,ot=0}V!==null?(Ae=V.x,st=V.y,wt=V.z):(Ae=0,st=0,wt=0);let xt=ue.convert(C.format),Xt=ue.convert(C.type),we;C.isData3DTexture?(Be.setTexture3D(C,0),we=Q.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(Be.setTexture2DArray(C,0),we=Q.TEXTURE_2D_ARRAY):(Be.setTexture2D(C,0),we=Q.TEXTURE_2D),ce.activeTexture(Q.TEXTURE0),ce.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,C.flipY),ce.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),ce.pixelStorei(Q.UNPACK_ALIGNMENT,C.unpackAlignment);let tn=ce.getParameter(Q.UNPACK_ROW_LENGTH),pt=ce.getParameter(Q.UNPACK_IMAGE_HEIGHT),Bi=ce.getParameter(Q.UNPACK_SKIP_PIXELS),Zt=ce.getParameter(Q.UNPACK_SKIP_ROWS),qa=ce.getParameter(Q.UNPACK_SKIP_IMAGES);ce.pixelStorei(Q.UNPACK_ROW_LENGTH,vt.width),ce.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,vt.height),ce.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ne),ce.pixelStorei(Q.UNPACK_SKIP_ROWS,De),ce.pixelStorei(Q.UNPACK_SKIP_IMAGES,ot);let Mi=S.isDataArrayTexture||S.isData3DTexture,$i=C.isDataArrayTexture||C.isData3DTexture;if(S.isDepthTexture){let lt=He.get(S),$t=He.get(C),Pn=He.get(lt.__renderTarget),_t=He.get($t.__renderTarget);ce.bindFramebuffer(Q.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ce.bindFramebuffer(Q.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Ot=0;Ot<Fe;Ot++)Mi&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,He.get(S).__webglTexture,J,ot+Ot),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,He.get(C).__webglTexture,ge,wt+Ot)),Q.blitFramebuffer(Ne,De,Ne+Re,De+Ee,Ae,st,Ae+Re,st+Ee,Q.DEPTH_BUFFER_BIT,Q.NEAREST);ce.bindFramebuffer(Q.READ_FRAMEBUFFER,null),ce.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(J!==0||S.isRenderTargetTexture||He.has(S)){let lt=He.get(S),$t=He.get(C);ce.bindFramebuffer(Q.READ_FRAMEBUFFER,H),ce.bindFramebuffer(Q.DRAW_FRAMEBUFFER,U);for(let Pn=0;Pn<Fe;Pn++)Mi?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,lt.__webglTexture,J,ot+Pn):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,lt.__webglTexture,J),$i?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,$t.__webglTexture,ge,wt+Pn):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,$t.__webglTexture,ge),J!==0?Q.blitFramebuffer(Ne,De,Ne+Re,De+Ee,Ae,st,Ae+Re,st+Ee,Q.COLOR_BUFFER_BIT,Q.NEAREST):$i?Q.copyTexSubImage3D(we,ge,Ae,st,wt+Pn,Ne,De,Re,Ee):Q.copyTexSubImage2D(we,ge,Ae,st,Ne,De,Re,Ee);ce.bindFramebuffer(Q.READ_FRAMEBUFFER,null),ce.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else $i?S.isDataTexture||S.isData3DTexture?Q.texSubImage3D(we,ge,Ae,st,wt,Re,Ee,Fe,xt,Xt,vt.data):C.isCompressedArrayTexture?Q.compressedTexSubImage3D(we,ge,Ae,st,wt,vt.width,vt.height,Fe,xt,vt.data):Q.texSubImage3D(we,ge,Ae,st,wt,Re,Ee,Fe,xt,Xt,vt):S.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,ge,Ae,st,Re,Ee,xt,Xt,vt.data):S.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,ge,Ae,st,vt.width,vt.height,xt,vt.data):Q.texSubImage2D(Q.TEXTURE_2D,ge,Ae,st,Re,Ee,xt,Xt,vt);ce.pixelStorei(Q.UNPACK_ROW_LENGTH,tn),ce.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,pt),ce.pixelStorei(Q.UNPACK_SKIP_PIXELS,Bi),ce.pixelStorei(Q.UNPACK_SKIP_ROWS,Zt),ce.pixelStorei(Q.UNPACK_SKIP_IMAGES,qa),ge===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&Q.generateMipmap(we),ce.unbindTexture()},this.initRenderTarget=function(S){He.get(S).__webglFramebuffer===void 0&&Be.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Be.setTextureCube(S,0):S.isData3DTexture?Be.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Be.setTexture2DArray(S,0):Be.setTexture2D(S,0),ce.unbindTexture()},this.resetState=function(){W=0,z=0,k=null,ce.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var Kd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},aE=new vi(-1,1,1,-1,0,1),Cl=class extends Tt{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}},oE=new Cl,qi=class{constructor(e){this._mesh=new rt(oE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,aE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var BI=class extends xn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Hi.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new qi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Pa=class extends xn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$I=class extends xn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var JI=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new BI(Kd),this.copyPass.material.blending=Hn,this.timer=new Ia}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Pa!==void 0&&(a instanceof Pa?n=!0:a instanceof $I&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var jI=class extends xn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Oe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Ga={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};var kI=class extends xn{constructor(e,t,n){super(),this.scene=e,this.camera=t;let s=n.focus!==void 0?n.focus:1,r=n.aperture!==void 0?n.aperture:.025,a=n.maxblur!==void 0?n.maxblur:1;this._renderTargetDepth=new qt(1,1,{minFilter:Et,magFilter:Et,type:kt}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new Ks,this._materialDepth.depthPacking=ll,this._materialDepth.blending=Hn;let o=Hi.clone(Ga.uniforms);o.tDepth.value=this._renderTargetDepth.texture,o.focus.value=s,o.aspect.value=t.aspect,o.aperture.value=r,o.maxblur.value=a,o.nearClip.value=t.near,o.farClip.value=t.far,this.materialBokeh=new an({defines:Object.assign({},Ga.defines),uniforms:o,vertexShader:Ga.vertexShader,fragmentShader:Ga.fragmentShader}),this.uniforms=o,this._fsQuad=new qi(this.materialBokeh),this._oldClearColor=new Oe}render(e,t,n){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);let s=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(s),e.autoClear=r}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this._renderTargetDepth.setSize(e,t)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}};var Qa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var WI=class extends xn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Hi.clone(Qa.uniforms),this.material=new Zs({name:Qa.name,uniforms:this.uniforms,vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader}),this._fsQuad=new qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===la?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===da?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ur=class extends ts{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ct;e.deleteAttribute("uv");let t=new At({side:jt}),n=new At,s=new Is(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new rt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new pi(e,n,6),o=new St;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new rt(e,hr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let I=new rt(e,hr(50));I.position.set(-16.109,18.021,-8.207),I.scale.set(.1,2.425,2.751),this.add(I);let l=new rt(e,hr(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let h=new rt(e,hr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let u=new rt(e,hr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new rt(e,hr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function hr(i){return new ea({color:0,emissive:16777215,emissiveIntensity:i})}var Yd="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAekAAACdCAYAAACQCoD0AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6Q0FCNTU4MDMwRDUyMTFFQjk1M0NGM0Q4QzA5RTIzNTAiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6Q0FCNTU4MDQwRDUyMTFFQjk1M0NGM0Q4QzA5RTIzNTAiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpDQUI1NTgwMTBENTIxMUVCOTUzQ0YzRDhDMDlFMjM1MCIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpDQUI1NTgwMjBENTIxMUVCOTUzQ0YzRDhDMDlFMjM1MCIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PhWxcHAAAFDBSURBVHja7J0HeBTV9/fP9vRseu89ISEkBELvoHRUkC7VAgqKiAoooIKiiIIKKFWQIijSO6GElgYJIb33bNrupm22v3Pjz/8L2U2yu7Ob3cD9PM88gdkpd2buzPeee889hyKXywGDwWAwGIzhQcW3AIPBYDAYLNIYDAaDwWCwSGMwGAwG0/2h41ugiFAqppQIeUElQu604hbe9EIhL4AnbQGxXAZimRRExF8GlQZmFAawiL8sCg3sGCb1fsa2e32MbX/xMbHLw3cRg8FgMGShvMiOY7nN1cGx/PwLF3j5Hn81FAO01BALF0DcQPKu0gCMbACM7cHSxB6mGttCqImdIMrMdVE/tvcRXO0wGAwGg0X6KbjiJqOrdVk3LvLyog/w8wF4uYQY13d9QeimANZB8IlNCEy2DprVl+2FRRuDwWAwL55Ilwjq7A9ykirXchIpUPsEQC4xvEK2inYwfGobAlOsgyZHWXqextUSg8FgMM+lSKfUlw74jZNwZwcnEYCf2/0uwNQFVrqNgBWuA62dWJZcXEUxGAwGi3S3Bjl67auIq15SeMkG+DlauCt0ACNrABaxGFvDaJYVONONW53FjChUoBGLVC4DoUwKzXIp1MskcKalDkBQQyxV/45rg4xkGWgA9pHwp9uwB9McIvrhqorBYDBYpLsVRYJa10+Lr5UcLb4OIOKrfwBCeMHSB16z9IWxbO+inqZOy12NrG7bM81JW7AFzTWuBS21i7IFNe+mNlfZ7EBj4HUZAJIm9Q9GNBKmug6B9a5DewebOSXhaovBYDBYpA2WGG7W+hH5F9dBZZx6FquJEwy3j4CpbJ/agZZek3qYOd/t6rI/5BePusDLvvxZbQYF6tIBhHXqHcChDyT7vz6wp4XrXVx9MRgMBou0wYDGm8Ozjt6BqkTVd7L0g/cce8Mih96jw8xdrxraNeU2VfmcqEnNWl12mwbcTBX3ooKJyxBI8X81xNfELh1XYwwGg8EirTeQl/bg7L84haU3VLOcrYJgo8tA+Vz7CEdXY+uq7vIwcpo4wd+V303bXXoboLlChadHhyEeo+FP3ynWDiwL7GSGwWAwWKS7Dp64mfFO3hnRsYLzhDaLOjEumRDkMhgOeYyeHGnp0e2nMcXyclesKb3zfWz53c7nc9NYMNdrAmzzHsdkM0zEuFpjMBgMFmmdsq/8QeHCJ3s9OhUoYwdY6TEGPnYbYmzLNGt53h5Qk1RI21gcI/k69xSAiNfxxgwLOBT2ZtZsx6hAXLUxGAwGi7TWqRI1WDk82VcHFfc63tDUGfYFTC+a79TX80V4UM1SEe0bQqy/zCPEWthxz7aJyzAoC5mLrWoMBoPBIq09jlYmJs9M/a1nh9OpmJaw0X+afLXHyBcyg1eLVETZXHJTtj73n449w43s4EL4kj0v2wQvxtUcg8FgsEhrTJ2oycgm/YAAym63vxGNBYu8J8FW73FMc7rRC28hIrHeUHRN9k3WMQCZsN3txniNh1MBr1ONaEw5ru4YDAaDRVot4ngFM6OTvjsMLbXtb+QyBMoCZ1o7G7GxB3MbUCYvv9Q9aVCT3P5GZm7woOdSnMwDg8FgsEirzr6KB+ULk39xatdzm8mGw2Fvpsx0iAzXp8Va0sINqhDXvySQioMkcpmZmFhoFEojnUJrNKMxM5yZlqddWJb5+rRWfy6N5b+X/rtFu2k2KXTYEfZO7TuuA21xtcdgMBgs0h0yP+uE/EDuX+1v4DQAOD3mW2sjRKcqJPALJ8XyC44e5RcYJzZzCHWu+3fMV9yo+kHoZgAsNoCRFQw3d4dJlp6CAeYeM0LNXc4wqXSd3+gKId/KOe33OqhoPxjZ0oAZ8LPvZAqu+hgMBoNFWoFGiZBmnrJDApUPlG/AsIB9oYt06rWNrOOztWn3dlWnRsegmNr1BZ3PwyZ1l+kA5h4wxiYIltqHHxttFTiTRWPo7MYf4yTdn5GyI7q9BkaI+2h4EroQCzUGg8Fgkf7/lArq7N0Sv+W0iqIy2P5QGvmhg4sRW+tRwmpEjUYnqpJLl3ASbKD6EYBUqL+7TmMB2PaEzfa9pG849LbTRbQwFL3MP/G7NGgsUb6BXSTURyzDTngYDAaDRfp/Av3gC0674S5dhoAgdJHWvZD/qnp0fWrh1eGtjlVyqQE+AcLKdoiC0+7Dj020C5uhzUPzJQIGO3mnCDhxyjew8IGyqFXYIQ+DwWBeZJHuWKCpsDJwNnznM05r3a9oStf3pbcEm4quqBYDuyOojH/zShtZERaw0b95ninUfwUfdZHLJIRVLv43j3R7TluqYmwPS9yGwzr3Eeb2LItGbd2Phdl/yfflnGjnnA6Q1udTnAITg8FgXkSR7lCgacZwImJ5zGv2vUZo41zlLTyr6bmn6mJLYjqcO6wUIxsAS19YyvaG4RaeMV5GNt+4GrHv2zHNVRZLjrDeKqWx7LOkxvJllxtLabcaSgAaSzuNEKZ4X1gw3XMsbPceZ67O+TvicGVC8uzkn3uCVEnkVCM7KO7/hYNbN0pGgsFgMFikdSnQTDYk9/1MK3mRGyQtjBX550V78k+rPtbMsoIQhyhYax/+YJClzyRdjIP/B1fcZHS5LvPGjIq4aODEA0gEKoq1EczwIsTaa5xW4pKjXNaRcV9eURoP3cwdavutN7Zmmrbg1wKDwWCec5FGVq3L/fV17Qn0k+jPe4eYu5DqYhXJJJRvS25KP8s+TukwlOh/mDrDVMc+8K5j7w8Hs/226uOGC4kyn61JvTat4sFweWUiIdgqGMp0U9gYOFMroVA7FGqrYBD0/RRHJ8NgMJjnWaTRFCfjB1/KgJetM4GO5xfO7Jvyy2FoKO5kS2qrY9Z5rzHHxtqEzDCkm48aGedr064tLX8wvKI8FkDWiaM12x+SeiweHWHpfpXMedGc8D5xX55SOkXLoS/Ie6/A07MwGAzmeRVpSvIvcqVxuLUg0EjY3ss9Lfst9++OvbUZ5jDdfSRsch/p5mViW2roD6JIUOs6OfdUSTIaT5dLOri5NJjiNR7+8H+NbkJjauyu3trIefDlYWWWPJ5HjcFgMM+pSK/IPSv/IesPnQj0o/qSUREpO69AfV4HhjMTZniPhx3eE7plqkYUi7t3zsk0fulN4n+y9jc094C0iA9IeWXf5+XP7B/3FSHUTQq/LfKbBrv9X8VCjcFgMM+LSB/nPLz/euLmaEXhZEFc/y9m9bH01DjBww8lt5pXpP5m3L6VSYUgt+Fwxe9VB9fnwEs5vbEiMiTn70Qov9u+WNOMYE/Y2xULnfs5a3qee7y8mQMefHFYmdf3b72WVyx27u+MXxMMBoPp5iLdauXeW3tF2cf+QMSHWW849QnU9Nhj0g7KrxSeb38Dtj8kh76lFU9xQyOlvnRA+JM9d4Cb0e420e4vwc3g2VRNQ422hhFN/FaxcUUzhsxBm0MCTB3S8auCwWAw3VSkm6RCmlnsJxJoKlf4jUy3KZq6ZP3wJwHUPGqn9HT4wH86bPWd8Nx3y36Yd06+Neto++PVVsFQ3ftDjadqLcs9Jf8JHb8tFj7QMuALKqsLEoRgMBgMRgci3a6l69gP5JHvaySgrbGnEzanQVOZ8g0I8XjY853RvSzcrr4oDwv1VowruHCloh2HueVmLvCj7ySNGyytmckET40U/K9q/OM66Nxku7AJ+HXBYDCYbibSV2ozto55sP4DRRH1hsb+6+mmNJbaHshZhEAHPtiQBi21Sn/v7/ES3AieQ2XqwbpDvQYSuYxKp1BlmlwbBoPBYDBdItKtCRxufywCAefZH2gsyBm0xdfX1D5PqwJNocGmkIXSTz1G0HV1Q1D0sgf1BZtjeAUf7GwoAT7KK43K0sJVHngE5ZA2sm4NK+pJ/H2NsGan2ATO6s/2OYKrFwaDwWDIQErshmYcURRogk1Bb0i1LtAMC7gcueKH0TZBK7R9E67WZWz9sTLpgwvVyQCNqHtdpvrOSLgbG1sbJkPZPvCyte8GLNAYDAaD0atIn6l+fDS5+IriD7bhoImlm9dc7dOuQBvbQ3bftSF+WvQyvs3LWfFG0Y3vCzkJoDREpkr9EHSguAyEJK/xL9TYOAaDwWAMWKRR1K9JT/ZNVzyaMRSGvemm7vFQF7Nv4ne57Ql0bvTnvj4mdnlkLxaFK91TEcd7r/CSBfBzSdw1Y5jiPhq2eb6EM0dhMBgMxrBE+uviGJmyxBnbQhYIPIxt1A7BaZG8QwQNRToV6K3FN5o/zD5uDMI6EkehQoj7SLgdMB1ni8JgMBiM4Yl0vVjAWJ99QvEHuwhY5jrYRN3jzcz6Uw6cOJ0JdGsUtMwj0dBYovpODAsA6yD4zCYYhrG9NzgxLI7bMs3ytZEuEoPBYDAYnYn00vyzIsUxXCo8CZrdW91j7S2/X34096SSUhnDk6hPepMR6Aoh38o5dW+d0gZAW5iWADahsMkmWDrOOuDlMHNXPL6MwWAwmO4l0qUtXPs/8s8prA9zGwHqJs5AjmKLHv/qpPgLFU5GfBBDJhHH/oq4wgWpezw6dQgzd4cd3pNqFzpH2zFxRC0MBoPBdGeRHp39FwdkwjaayoLz/q86qHti38e7ckEqUFi/OmgOTLHrOUKTixHKJJReT/bLMkqudbyhTQ846TMxRtPzYDAYDAZjUCKNUihmoFzHbZjrPQFcjazU8nD+svCKHGqfKKy3dB0OG73HahTWkiOst3JM2lrXUSIKFKb0rs/Et/qzvX/Djx6DwWAwz41If1h0NU0hyAfDAn7yHs9U54SZjZXBn2coyTdt4gSlIfM08jZvzRSVsPkOtLTTVmCYwcHQt7LmkMjEhcFgMBiMQYo0ild9puS6wvrVvlPAgmEsVueEQam/pSl0mQMVYsKXbDCjqx8L+2F98aTIB1+eanf82SYUinsu6XbzmVtaWqgSiYQqk8moVBpNxmQwpEwmE4+bYzAYDBbpZ/m17F4DiNvEraax4CO3oWpZ0Uc4SclQl6awfqL3BBhm5b9eqwJNocPKgJnwnc84g05jWcHhWGdlZa0oKi19o7am1rmmro5aV1sLIrFi28fExASsrKzAls2WWllZVzg7O551d3PbSSxpRkZGMlydMRgM5vlCpQQblNufyKGh4Jl10e4vwf3Q+WoJIOXmh3JoahPrxNQVBIO+phrR1LMSnzSWDwi9t+6OUoE2cYQHvd6f1ZftZZAxtJ+kpQ15EJdwKj0rk83j88k/RAoFXF1dIDAgIC0iLGx2gL9/Mq7aGAwG8wJY0tfrMte3FehW69pz1Gh1TrSl+IZQQaAJzocuOKauQNeJmoxCE75VLtDG9lAY/bmbJpHPdElDYyPj7r0He2/evjWnqqZGq8dGDa2SklK0hFy9dv2Rmakp9ArrWTV82JAoD3f34q66RqFQSKmsqnLhVHJGNguafaUSqblEKrGSyWR0gkYajd7AoNNrmUxmuY2NdbytrW0e29JS+Dy9ULW1dWZ5+fmvoesXiUTOUqnUCF27hYXFPTtb27s2NjZFlhYWoq4qD1HXzIsKCyc1C1p8iPK4SCRiMxqN1oKegYO9/RknJ6eU7vgMuFyucUUlJ7y2tnaYWCKxkUol5hKJxIxKpUroNDqXzqDX0Wm0elNz8zTivifb2dhUG+pwEaozNbU1vjXEtQgEAj+JRGYml0vpDAaDRywcYqkzNTHJcnVxvUe8N42GVPbGxkZ6bV2dc01NbV9+PT+aeAZWqM6jOkaUu5pBZ9QQ973awcE+piu/RWTrVh2X61FXV9e7vr4hSiyRWqHnQaPSWoiHwrVis29aW1ulsNnsyq54lzu1pCkPt8uh4u6zK21CQR69VmUrulEipJnfXC4BIffZH+wiQN7nY7W7oylxX8uhRomxyLKGnH4bNEqRqTPhEoko165f//vcxctThKKu/RaamZnB9i3f6aS7n19fz3z8OHVlWUXFzPKKiqDyykoqUanVPg6TwQB7Ozuws7MTEn9ziQ/qZWI5Y29nm+rg4FBn6C80j8czSs/MXJyZnb02IyvbnhCNTvdxcnCAHiHB2eFhYXOCAgPjtf3RjE9M2kyU5+2c3FwT4jl1uo8p0ajzcHOT9+sT9WFkRMQ2Qxs6yc7JCSWWryorqwaXV1awCXEGTd4lojHyv7pmW2Vva59I1LETxL/vEnWv0NzMTNwV19Lc3EzLyMx8JfVJ+vaMnGzHGqLBrk66YBNjY3BzdQVC8NLcXJz3urq5nSCeXZcZJAWFhT5E2X95kp42prSsHFqEqgdhRD1+Lk5O4O7qxnNzczlLXMdOVxeXJIsubLQq+z7n5eVHZ+dkbyLemaF5BYVANDJU3t+YeB5+Pj6SAD/fEwH+/uu8vbxyulSkUeILi6uLRCB7tv7+EbkyZZZjVLiqJ/k4/7z824yDbdZSIWng5tERlu5qRfeamP6H/GzBWSVfe0tI7bd+YA8z57uG8nFJS08feOjI0VhtW86qEhEWJnp3yTssbVrKyY8fv3E/Ln53aloanUwuclVgEQLu6ekJvj7e8T5eXhu8PD2vW6ph9aHx/nUbvqjV5NzDhg7NnDFtalBHH9tzFy89JBpgYRKZ5prm4uICL48cuax/v+ifyNwrorFkf/Hy1bT4xARbwprR/J4zWRDVO6Jq4tixvra2tg36enfQ9cTFJ5y6FxfXT5PGn7rY29qCr7cPz9vbc5+Pt/c2bVt9SQ8fTr124+bx7Nxc0PZ7g8TPjahH4WGhNyN79ZrjpmXRrqqqZl+6cjU1MfmRa2Oj9g154p2GQH9/flREr/khISGnWF3Q41FUUuIaGxt7+15cgpc6DY1OG4JsNgzu3+/mwP79J2rr/elQpH+viM+c9/D7gGdWGtmAfMQO9caiY96Tg+BZ52qK61CQ9XxHreNcrE3fPfbBhkUKPzDMISn688kRFu6nDUWg/z51Ou78pUt99FmGqVMmH315zJiZZI9TWlrmfOna9RTiQ2Pb1b0BbVm2dMmY8NDQK6qK9Jp16zUS6eHDhubNfv11X2W/3bx1e/PJs2dXafOD5eXhAQvfmOvg7Oys1iwE1FggypJ14+YtH21+/JFYT3t1yrfDhgz5uCuf7/UbN7bduXd/GfER1Ws9c3d3h/WrPyXdC/UgLm4R0ZjbXV5Z2WVlt7Ozg35RvW9OnjhxGJnjlJeX25+7dCkrLiGRresG+dMN89DQ0ObJEyd4ODs6at26Qf5A/5w5e7OgqEjn19IzJEQ6edJEb7INvg7HpOdxEgLarhvi2FetE7R6dLcRaKDQIM9vqlopLfkSAWNsyk5FgaYy4W6f1W8ZikA3NTXRftu3X0hYmjR9l8XXx+crMvuLRCLK2QsXH1y4fLlPV72knSGXylj6Ojenutryl527eKXl5Vo/NvporN/0NefN+fNn9I6MOKbKPiWENfDTr7+W1NTUar08qDF26OixVYkPH3709qJFLHNzc512B+cXFPjt/+NwdllZmYHUMymp/VHDdvf+/WUlerie6upqSHqUPJQQaY3f+5Onz6ReuX49pKvLLhSLgahzJiOHDXUCLYo0arAfOfZndVpGBrWrriWF0ABiKRrQN7ru1VcmO2vq+9Gx4xjnocKqVY69j6lzglkFl3sqrCSE3svEVq0umQEZR0QKYk+w0n86GEoEMR6fz9q8dWsLh6P/KdlUKhWNW2Voun9mVlbk738cTiSECTDEq0C85Jt/+LGWx+Pp7Byom3rH7t1H5wlmeQ8eOHBTR9smJCbO3n3g90NkurZVISMrm/LdDz+KVr6/nKWLsUMUD+CfM2cyrsbc8H9e6sqt2Nh1h48eW09mGIQshBUq0GQ/1LX9865dXF00RNXB0cEhS1vHirl56/tjx4+v0NfzuBv3wPpR6uOWRfPnqdwLqJJIX6h5shskbbrzGGYw1iZkhqoHT20oGwC1KQrrr3iO/kGdQsbxCmamFSu5Nks/g5kH3djURP9++08GIdAILw930NSb9cDBPypu37vriKX5X8orK20Joarma2G6nEr3/4/DG83NzFN7hfc8q+z3+KSk6bv27D3UVdePPtjbd+wUfvTB+1QWi6W1LpWs7Ozw3fsPPKrjcp+bunLi5D+PLl65Eq7vcjg5Ocapu09RcbE7Uc+LmgUCvZYdzU7RRoMQNQAPHjlS+yA+ga3v59Hc3Azbf9lxefzLL99/ZdLE/moZXO39sKUyUbFr2T5SrYKtLL5+R2GluQeMsg5aoc5xojMPH1ZYSaFDctjbAw3hxUSVgXgAYkPpqkP4+vimaXIdW37cJsMC/ZRAl5fbf7v1hy4T6P/Y8/vvZ5BVo9DwfZI25Le9+4529X3ILyyEP0/8rTVnquTU1NFbtm1/rgT6xq1bmw1BoFtF2tHpd3W2R9OOfvxlh94FurUXwIn856ehoYHx9XdbpIYg0E9z7uLFftt++UWtBki7In2Dk6iw7pBjlFpdEFcqHyis+87zZbUKeKr68VmoTVVYv9jvVehp4WoQnty/Hz5Sl5ufb1AfDF9vrw3qbI88t3/8+WdpemamQUdo60rQi/7dtu2cehWmMWkbAfGx3Hfw4DMKlpObG/zTrl03ZXrqtrt5J9a1sKjIk+xxHiWnTPh5567LUpLjvoYEmsnxx7E/VxlKeRwdHWLUMjJ27Gzu6oZo+2V3JNXXjvyCtm7/SVRiQEbT06SkPmH8tHOXyi7lSkUa5XqGljZjkVQmTLYNU9mR4D4vfya01Coc4y3nfmbqXNCUrD/HK1rjXvCzz0SqIdzw+ITEeXEJCZaGVhG8vL3PqbP9r3v3tWTn5gHmXyjy1sZXvT4/XGi6TnLK47Ho38jfgXix03Q9Bt0Zh48dKyCzP2po7Nyz54xM9vxEsUUi9+u+/bGG4lzZKnQODiq7x/9z7txjfXvTP2NJOzpeJvMsCGNDYkjXo7ShmpLC2rl7t0pTtJQK3R1+wXmFlWx/UCcBxi5OkmIXtW0YmNONVPYSvcHNXg/8XEULvccbPzCpdL2/EXU8nvHBo0f3G1oFsLG2Bms2W+V+q6PHT2QkP37MBMz/kZSc7PMwOdlI3+X4+9Sp1nfxINFgaGxq0vt9QcEeHj56NEWTfWtqasy37dip94aGtrkVG3tAF/OHybz/qvoO1NfXM2/duh1iSPdT3a76ZxqRR/+sRnW0O5CQ9NDs0pVrBzvbTqnj2DlensLUqylsH7UKcLBSMZDSFscotbq6hxdeXqdoRas/pq0rjhw5ykMOAboAzVN1c3UBS0sLAYNGl4gkYoZQKGISHwMqGvvuyFPR18dHZfMPRRC6GhODU3i2QZde3OpQVlGBur05htSIepCQ+EdEr16mar8vx0/U6Op90RdoutKlq9fmGFKZnJ2cVDamrt24eVNZMh+99gI4OSZpsl9cfMI85EndnerPX6f+mRPg77fBy9MjTy2R/ouvuP14tneFqifOaeIEQ2OxgtE+2z5CZY+AshaePVQojmlv8hhjEANZqNvuoZY/nCj61IghgzcGBwZtsbe361AlkCdmQUHh0rTMjPcyMrOMn3b48PPx3qvqOf84eiwXS7Jhc+fefXtDKg/RYDBB3YrqhA9NffJkxPPYW5P08NFbfC34LLg6O4OXl3e5t6f7b1Zs9h06nd4slcqYAmGLU3VV1bTKyqohFZxK6+LSUuisJ4IQ6UxVz3v95s1+ZMuOvLEJw0Dk7elxycnZeQ+TyeSiLlqxWGJRx+WO4FRxxldUVvqWlpVTO0sohMIE29nYqN0tgeKf/374yP7uVn/QsM+uvXtzv1i7pt2ZE8qnYCnpYh5s4T1I1RNfqMtU9DqzCgAHloXKrpy/VNzngLxNZaQZw7suA4wN4eaePH0mTVvH8nR3h+lTXwvz9/NLVXUfFMWGWD4eOmRwa0QoNK/5xs1bsYnJycY+Pj4qTXGLvXv3I21H3rG1tQFnRycJi8VsoQKFeFHFzFoul8mpqgZtht8zJNCcdAc7u9Y4vmhcsr6hAWrr9Bt2nPjIgzPx4WcSf4VCIVRVVbUGitAGSCRSUlPn9o2KOqDqPkePn7imzetDH3N3N7fWniYajSaRS2X0JoHAiFNdTVElfrq2yM7PW0Nmfx8vL5j5+jRfL0/PjhxCjj1tuefl50elpqXtTkpOCatWEsfAydFBpex/KBiOgIQ3txHLCF6dPHH7iGHDlnckB8Ty4X//QfEGnqSnr3uU8vi9zOxsSlvfBCdHzTy7j5/8u0Lb3xcrKzZ4eXi22FhbF9JoVBHR6DAlGhvexDeTItCiFzx6hleuxZybMO7lcSqJdHpjRSRI2hSAYQ7qJK04zs9XENI3bUPVKvjXFYrd5f1dh6g1pq1LKzorRztx1MeOGZP02pTJvckeJzAgIIlYTOrq6kysra077VNEHpB//XPqW21cQ3BgoHzksGHjfX19rhCt6nab+SgpB2EJ9ElMevRn7N07zt1dnB3t7WHwwAFH+0VHz2ubDQfVkWvXYxJRo6mrHIqQcA0cOCBvUL9+w9uGImwWCKj37t//+fqNm+9oI0BNTk7O56qK9IVLV45XVpGPH4AsNkIQrveOjJjp4uTU4QHR1LmcvLx3zl26vF6Xop1fUOCq6b4eRCNjzcer1JpNgWIfoKQsxNJz2quvttYzwhp+kPjwkfl/gkcI3SmVyl5YtJDMtX/w3tIQP1/fdHX2QUlziGU5EnY+n88iDIXjN2JjJ3K5/3YcOjk5qj3OhIbs0PiuNp4namgPHzIkftjgQcM6+o6iWQ6Xr11Pjk9MtNTG+33h0sWxQwcPZCiL7Kcg0nf4SrJXWPqqdcJ7PEU9H8P2UXlKQJWw3gy4ij02O9xHGcS86Bu3b5Oe+oWC4i99c/ErEb16/aPNsqki0AiigsU2kHR2QV10C+fPc1M1Cw8SstDg4DvmpqYDCJEugG4KSsbwxuxZfTvKYIU+XsRigoYltmzbXtSkY6evPr0jG2a9/rpNe+E7TYyNZSOHD1+Clt+PHCm5dTvWlcz5KjhVnqpshxqDZ8+fm0r2+iaPn3B5zKgRL6vqEIVioBPLhpTUJ6sJkdZJNzuatlhaqvk0nzkzZ5COsva/emaBsrHF3Lodc+nq1X6Ojo4qWRCESL+p6Xn7R/erUVegFb4HlpbC8WPHTiIWNGww9Z9zZ487OzreVvc4Z86e00p0sug+UbzZM2bYoHels209PTwK31q4gD15/Djrnbv31KJhCFJ1SSxG3+T7ygw2BZG+31jm1HbdDLaX6ieTSShQr/j9HWDp/ZrKXWNVj4hWcpv7xA40iHnRaCzu0aNk0hPkF86du0zbAq1WQyoujtRYVER4eMuieW+YGlpaQ13TM7SHeNG8ecampqYq+UYgi/aDd5f6b/puS7Yuph3RaDSYP2f2sv7RqmfRemPmTLd6fn0Lmgai6XkrqzgqWYApj1OXkOlmR12qby9aMDIsNPS6odWFWi7XRlMrCg2RaDOtIZvNbkGRrIYPGWykatrN6uoqjXuzAnx9ftDmvYyM6HWCWCiot02d/VD3eYoW8iRMf/XV/aNHjVyg7n6oZ+DTj1ZSDxw8VB+XlETKmr91504kIdKKdaXtilihYm9Db2N7lTvgk+tLZiiMJRvZqzUevbo2Q6G7fIZtsEG8mMmPHy8gO7Y3ZuTINLKpCcmAkhmQSf8X1qOH5N233zJ+0QR6QL/oquVLlzJVFej/QB/jSePGXtB2edC48wfvvttfHYH+j/lz55ghAdQU1D2JGqydbReflLRV03MgIXv/3SVhhijQCKlYrPEN1NU8cSTWqm4rJvEdk0qlOokNYalmOND7cXF/kz3n66++ckgTgf4P1Lvz1uJF5j1DQ0kJA+ptUza9UeEly2tR/Hh7GVmp/JLcayjeo1hz1Ju+1azEcW2spXeWIbyYD+ITdpJ6iSwtYdL4cWH6vIbEh4/+IlN+woI2COe9riSqVy/BwjfecNBc4PtN1WZ50HDJkrfeHBMcFHhfk/2R70DPHiGkxjt49fUWnXx0aOnp6XRNj//KxAkn1HGm7GpkcjmpgEpoypA+y09mLPVBQrxBRFe7+yBuKJn9+0ZGNo4ZNWquNsqyeMF8I5QmlAz37j841qlIQ4uiwevOstqj6knSBTWKTmPmqmelRCkpoVFxnGeAhddIQ6gUWVlZdDL7T3tlymJ9W6AJSUkaNxKmTpnyjpmZ2fMVjaITLCwsYPasmaQsB+QrgHJGa4uZ06Zu1ySjztOEh/d8j5QlKZV22DWJuro1zTyEPnZjX3ppmiHXCwaTSWrS91+nTu2vrq0101f5mUzNh+pRdEKUV12f9x85zZGZRYFiUcyc/rrW5lWjsexZ06aS0qlHqalMgUBA7USkFT0hXY2sVB7Mj1ci8n5G1ip3YcTXF25WGI9mWKid2lIXoCkLZLq6nRwcILpv3z36vAbkCalpxUZTEvpF9931olnR82bNHKfqOF9HRPYKP6GN8ri7u0Mn015UIjQk5BCyyDW2JCWSDr/yCQ+Tvtf02C+NHPGtodcLorFNyhsQvYfrvviq4cy5C5dUGTrQQflJZZo6ePToqh9++lmCvot6MZiys78ms/+YkcNvajtPOhqaQdPqyPRuEN/ovu2KdKvTl7jNxHwKXa3x5MdCxU09jdh3VN0/tbHybYWVlj4G8VLm5ReQsjz6RvW+rO9rSM/I+E7TfUcNG3EIXjDQOHR4z55aGU+2tbM7qY3jzJ0xXSu5l01MTKSmJiY6u3dpGZkMTfYzNTWF/tHRnxh63UChd62tyRliaG7vqXNnx6xa+5n0z7/+flLUhYLn6+1zmuwxUtPSaOs2bir58edfxCjHOZrH3WWWdF7+OE33Rf4co0aM0Env7MRxY0kdNzcvb127Il3awvVW7BOwUrPWKVri7iwrlSNgZQq5ik5jbC+DeCkJkV5EypKKjJyr72uo4FQP0nTf3hHhS18kgSZEDGZMnaq1+dxGTCbpCcqD+w+o1KZXMJPF0sm9QxGgNI3RHdYjpE6beat1SVhwiFZ6+FDs78vXroVsIARv7RdfyC9evnwE5QbQZdlDQrQXXvnxkyf0nXv2Hnr/o49lKB99VnaOzlN25ubna+zV3SM4WKSuA6iqhPbocZ2MU2Z2bt7odkWaI2oYofhlUVekFbtSXVnsi6runqCku3yUhWeRIbyQlVWVGjeb0dzazgIwdAVVVRxbjawGwmKwtbVtgBeIoYMGJSFrU1vHo9FoQlKNBmNjeGXyRA9tXiOdqpteVk5VVaim+wb6+3/TXepIj5CgZdo+Znl5BZz459SMlZ982vz9tu3SB/Hxi4Q6sFBRfAPkb6FNUM8Ayke/eevWRx+tWSs/debcjaqaGnPtf4ur2GSifvUMDd2ky3oR2iNYY6fMktJSSrsi3SIXK1oNVDWdC0SK33FnI7bK3eXJSkTalmFy3xBeyDoSSRecnJwMIoq9ppGfggL8q+AFAo3VDh8yeLAhlWnQgAFpFmpOUdFfY7Bqsqb7BgQEdBu/h8CAgDNkxvU7Iy0jg/rbvv27V366WvbXP6cSte1o1iM4pEZXZUeR3s5cOD/0k7Wf1W/76WdJ6pO0Ido6No/LJTUGGhIUuFWX9SIkKEjj8fK2QaaeEWmJTKbYrKKo26PQxumLoqYztFixAWJCZRjE9CseT/Pcwk6Ojhn6Lj+aEqNpSj2i1f03vEAgC0PV6G1dRXSfqLHd5f5xqqs1Gi9E3YT23ajHBvW0jBk9KqkL3l24cPly5Mdr1jb8tHNXi7a6k8eNGR2EAuLoGhRw5Ieff7756Wefy69ej/kNRWsjZTBxuf013Rf1Hum6V9DB3oGUH0vNU70Pz4q0XKrYLUFV/QEKpWIKmf1bkSv2LhpTmeV6F2g+n0VmXqGDvXachkhZN9U1nprua8W2ugEYvYGmJLWNx23IVHI4Gjm32VhbdbtnM2ncuCgHh65LVIYixaHu5K3bf5KisLNkjuXk5FgzefyELot8iOLGHz1xYvEnn6+T3bx9+yvNDSaexr41Nna2Or9OWzvbbDL7c3k8N6UiTUiQkq4U1Rs8clAmYmo2mJQIIZ1C1XtG9caGRhsy+5uamOq9N6Cqukrjim1lxU7GUqlHy97MrFuVl/gYMzSsZ90uih2LyZQvfestJxaD0aXnfZKeTt2w6euiX/fu46HY3Rpb0y+PeaVnSEiXpgDm8/lw8MjRNciyfpyaOkLd/esbGjUOQWlnY6PzOmZjZdVMJeHvUd/Y6KNUpKnKxFCu+rMj9lciumreDyXd6wKZ2FHfL6JUJiUVxIRGozXp+xqam5uDNLek2Xqfp47pPhB1TaP92Gx2TXe8Xldn58plS5f0RQEyupq4hATLNRu+EGgidv+xeNFCZqC/f5eXHVnWP/6y49re33/nqLOfRCzReO4gk8nqEr8OJkPzYDFyqcxUqUgzKdQyMiLNpNLlZPb/V80UK3mTTBSl75dQJpORaibL5TK6vq9BIpFq3JfIYrG6hcMSxjDQdPqVsZFxXXe9ZpQV7ZOVKzzM9dDrgTydt+/cdU1Z7GdVQNGyVq34gILC3+rj3t29/8D+5127VD43me8xjUbtkoiJNLrmY/1P68UzIs2g0uoV7wZJkSVEujXUp6oYKUZfbJaK7PX9AlKpVFLe2SKx2Ebf1yCVSsxIXH+3mLeKMQykGkbmIz6g3boxiPwG1qxaZeXt6akPQwJ++W33yfiExHmaHuOdt940GffSS/G69Fhvj4fJKUYoKIpq3yPQ+HsslXaNwSSVaD6C8HTP6zMibUUziVNUl3r1jm6kqEVlLTyVY0W/xlKcivy4iTNc3y8fjU4n9fGoqamZoH+RlhsBBtMVlrSGMbvlcqB192u3t7fjrf3kY8qieW8scyCZcEH9+yeHPfv37ycTqvPVyZP6fvX553ZRkRFd7guEgqIcPX68U/8dGp2hccyBlpaWLhmTEIo0D4vAYDDqlYq0qxFbcSqBsFa9oysR2RIh921Vdw9SEjzlS36e3l88Bo1GSqQrOJyB+r4GonWscTePRCLRWtQL4iXRe68CRud1TaP9xFKJVhuSAoGAqa97gFKIfv3lF/+KdRd6f6MG0q9795WQOQby+n5n8WLzLz7/zAlliurK+3Y15oZ/anp6h99LC3Mzjae0EgaTzrsJ0Hx2MrOB2JaWWcotaYZpC1DbNDIkAmiUCFVv3SoR2aIWnspzJgOMbVIUVvLy9f7RMTc355PZv7KSY63va6DTNPeSl0ilWrNwrt24cQcwzzV0mmY9ijKxVGtWTmlpmXNWTo7e70WrWG/YQFn1wfu9o/tE8bpiXnJ5ZSVcunLlCNnjIIc4lCv5+683mUyZMPGCjU3XtK+P/PlnbEe/k5kSSgiozstfW1MTQGZ/NpvNUSrS/4qsEku4pU7lifMTleyfJ+Q6qbp/XwvPmQorm8qhQdLC0OeLhoIWWFpqnq2wuLQUebzqtSuPRqdpPIG/obFRKxNYifvgjMaesIw95yLN0Eyk6xvrtTaJ9ez587mGdE8CAwKS3lywwOqHzd8wZk2btt3DzU2n5zt78dIMbR3LyspKMGHcy+O+2/gVZeXy5f2je/duQEkqdAWHUwX3H8S93X552HGaHhtZuByObo2mispKjdOsokbc09m5qKpYwiVC3ixVTxCqRKRjmlT3rvc1sUtHqSnbtK8hob5ojb5fMmdHR437L6RSKTx8lLxCn+W3tLDUOLxqeVn5S9oowz+nTxdiCXv+YWsYE7qkrFwrDTgU5CPh0SNjQ7w3KB/7iOHDlq9bs5qy4bO1Ti+PHp1sqeUY2gjk8Z2Xnx+o7eMGBwXef3PRQosfv91Mnz979ho/H91kKUzPyNzYbv2ysiLVAEvLyNCpnjxJz9A4layt7bO9FYoirWRMuUjIna7qCSLNnGLarktUd0yZ7aso9PyCdfp+uZycnUj1u9+Pj9NrknQyAUlKy8veIXv+pIcPp6akPmEA5rmHsLw0cm2trq4GbeRWPnDoj6LucJ/cXFwqp74ypdcP326mvL90ycjeERHN2kx6kpGZqbNvDupdHDRwwKZPP1pJ2fTFBqsJY8fGWltpL2JcWmZGu9auk4NDHZlMU8mPU9/X1X1B6TrT09M1Hrbx8fKp6VCkJyixpHNbVO+uHmDp/ZrCyvrCf3NVq8hiKz+FdRt5+u+5cnZwJJV/NSMrm5JfUOCnr/ITL5DGH67iktJIMudGccP/OPbncSxfLwY2VtYVmu5bVl5OKqrGpSvXDhaVlHS7exYWGnp9yZuLTbd+u5kxafz469qIYJaRldUls0oc7e15UyZOGLzl602UZUuXjCEaH6SPyePzkcNtu0Lt6+MlI3FfqPX19TpxKkxNTx8vFGs+Y9fPx+vnDkU60kTRC/FbQmRVxZ5pzgXjNseQSyCpvnixqseYbxeu2L3OSVBvvrUuRNrJkbQjxu9/HM7WV/nRuJKmXrclpaWkxtP//ud0Ib++HjAvjCX9WNN9S8vKXtd0X5QW8eSZ03O6871D3eGTxo8b+fWXXxiT9azOzs3r8gnP4aGhVzZ8tpYyf87sVWQjsOXm5L7dvpj5XdL0uGj48dL16/d0cf3nzl84Q2Z/b2/vXzsU6UEWHhsUmzRqdldbKo5R3OTnq5x+rh/b+4jCfGtpC/xSdleoz5fH3d39EVlniZKyMjh/8bLekm2w2Zo5v6FWLZfL1WiMLzsnJ/TmnVhXwLwwWFtZXtN037yCgiWa7nvwj8N8TaOdGRpsNrsFeVYHBQSQ8oURCARUfZR/0IAB3y2aN3camWM0NTf1aO+3AH/fT8gcOybmRiSfz9fqnOlHySkTyPTioOx7aAikQ5HuY+H5pcLqpjKoF6tuxa5QMqa8pi5LrRbdMIc+iscoukzR50uDQudFhPckneLs79OnpsTFJ8zTxzU4OWju/Hb77r2z6u6DXoLd+w88BswLhYOD40VN901ISLTXZCYE6uZOz8ykPG/38pVJE4PJ7C8Si/UWkjgyIuKEu6vm7XORSNJud7e/n18qmTFw4r7AkWN/crV1rajOHjlxgpQV3bdPVFrbdQoibUZnScFM8abery/YoeqJxrB9flBYWf1QrcKucY5WtOgbiiGmLmu9Pl+YAdHRU7RxnF/37dt/49atLnckC/T3O6vpvjG3bo0QikQqfwTRtij3bW1dtw3HjNEQXx/vTE3HVNF4Xuzdu/vV2QfFrD5+8u85z+O9dHBwIOWQI5fJqPosv5ODg8Zd9jKZrENLd0C/6FgyZUMzAK5cu7ZPG9dJGCOCWpJzsPv36TO2U5FuvalKLOFrvIJFqp5oqJXfh0BvEyZa3AgXatOOqnqMEdaB68FcMVXqiKIrevXyDu3R47qFlqZLHDp6bNXW7dullVVV7C4T6YCATzXdt6GhAa5cvXpOtRawiPLLrl2S/MJCrFgvKH5+vho79py/fGWOqo49KDrVrr379DaEtO7Lr+S3YmN19l1qEQhITSVjMBjtejGdu3Dh9J59B7h1PJ7Opqs1CZpJZKyiV3coan37TiZbvmN//T0/5ubN7zW39kUUdA9TUlNJ+Uy5ODkpzRmvVKSXsH0UukS3qDGNqjUbln2EwvpvKxOnq1PobzxfUpzGUfEAOMJ6vWaG79enT5q2jvUkPYP62YYvuMdO/PWksKjIk8yxSsvLHc9fvHjyy6+/kRcUFvoot3B80sl4jZ46d35sRmZmn4624fH5LMKClqBrw1L14hIUEPCnpvs2NjbCr3v3tnS2XVxCwryfduyM1ec4NPIz+f3wkfWfrP1Mjj722phC9jRXY2ISNd0X+dCYmpq2Ox2Oy+OH34uPY3+8Zm3z/kOHyyoqKm21WXYU9S0tI1Pj+2FuZp7cSS9DXY/gYNL5of849ueKg38cKRGp0VPYev+4XONvt/4gQ/eQbBlGjxyxSukzVLZyuKXX7M8ADj9bmky1TnjAMSprXvntZ0Kj3apMAAh5Q+VjLHUeyPok44gEJE/1lsgl8HruP3U3Q97Q29jToP79hl+5fp1DJjbr0yDnDuJ4IcRS4GhvD73Cw5OdHR0OonE9Bwf7PHMzs2dawg2NjYzKykq/0rKyN8rKyqYWl5Z5lZaVQ4vw/3/TiktKZ3t5em5QbuH4yVDCeE3Kiq552y874ma+Pm3N4IEDN7X9HY0Lnjl/fs7TZcG8mAQGBBCfEdA46hWasrj5+63yxfPnmVpbWze3EUbHY8ePl6Nt9HmNTztTVtXUtH7s/zl7bsXwIYNjBw8YONbGxpqUd3ZuXl4wimWt6f6dRTWr49Y5/fcNir17x5lYqnuG9hCPGj58SHBQ0H2y9+f3w3+UkflOenq4H+xsmykTJ/gT3zPSc3SRc+ujxymyl0aNPDRk0KB5RkZG7Yp/bW2d2cVrV5Nvx97x0UYDEYVbRY52Kot0pLn7UaAyDoPsKW1oqYV4fuHMPpaeKk1DesUuLHQelSF69hjVcIubs2KIld9WVY6BxscXeY2FPTnPTq+9VXgBYpyj1w+3ClivjxfT2dm5aszIkY8vXb0apu1jV1ZVwcUrV1AYVrT8331CU6fUqeyEgKPxOaUiHdkr/AuiUmt875DDxYE/Dm8krOqNPYKDqkyMTaprqqv90rOymVicMf9BNBLzCHGFOhI+CSj29kdr1jYF+vvJXV1cs0QSsVluXr4r0Tg1iGvk8ngKDjxNTU1w9sLFQcTS4OPlSbxvkYdCQ0NWujg5VanRk0AnLOiYi5cuDyL5DLI7bmTwFLrVUMAhYrmHhvV6h/cq6BkWOj/A3+82k8lU+QOU8vjx6ON/n7xcweFoXHbUC+Dm5laqSj1DU9XikpJIJ/JG00T//PvknBP/nJqDHN68Pb0KrK3ZiTQarUUsFltWVlYNzivIZ3Oqq7Vaj16bPGl+u/dB2UoWjSEH255E0/DZXpZfOYmHVRVpc7qRWNkxhhZe/l6uokgjtnqPY+4puiwC0bP5LUak/LpOMOibDUY0pl7yHE8aPy784aNHMtR67grUbY0Wl5S0G6svuk+fL/46dXo9+piQgcfjwZ1799GkeHvAYJQwcuiwQ2QdulDdRxYzsQQa2vURlnSHeQ3yCgrRMgfdA7alJbi6OMtcnF0ynJ0cf3d0cDjPZLHqCQGQSCUSJp/P98svKFpLiMDg3NxcKpmAGE9Zoj93aEkT73B71BOCFXP7lhex3GwVTBcXcHV2qXJ2drzs7OS819zcrIhGp7cQz4cqEgrZxSWlC4myz8vOzbOu1UISC3Vim0999RWHlCdpTdoyElBu7sLiYrR4oXaALutQUIC/vG9U1AG1RBrxvUNvwYdVic84E+yrjIe9/q+pfPJ9roOLFlQlejyzsuI+lAfNtnI2Yqvk+o7E/kv/afLPnux+tlurqQzmZP8tOxE0Qy/dXSwWS/7G7Fl9v/txW5whfhyJF6bDsg8bPPj+uYsX+2EZweiSQQP6zT999swcbQiOIVLH5Y1SuVHL56OF+iQ9I4T477f/W3QGk8GAHsHBv7b3Oxp/RWP/qoC6dAuKitCCGuRz/rfolKiICJU9/NFwyLzZs+bv2rt3f3eqPyYmJrBo3jzTjrZpd1xyhkOEi8LPDUWQ21SlcjT1+U59PRWCksglsL4kRq3+r7UeI6lgqjgt7K/8M3CPl/+mvm5wUGBg/OD+AyoN8eGjhOOc6up2I5cMHTJ4BJWqH78uFJwhwM8PMM8/yGlpwMABeksIP3n8hMu6PD4hulGGeu+HDBmcZmFhIWq3F4DPtzDUspuZmsLgQQMXqbNPn6jeBwb161/Vnd6P+bNnTUORIDUSaSeWJResFP0V9lUlqTVAv8RdsaG5u+gKiNSI5Y24Hf7Oh4rFlcGAxzt/FUrFenMeeX3qqy7enp4GWQHKSkuHt9vyZLMFA6P7dXkDAzUMZs2Ybs9gMGSAeSEYPWJEr67IodyW/n368kJ7BC/V5Tm4dXU+hnjP0f0eM3Jkhw0IHpfnZbh1ZviZjhy32jUuX5/qZKjf47aMe2lMPAr20uk3s6MfVzkqzrT5ujJerYKsdR9uDZQ2vepCLvxQekut/q9BbN+t030mKf7QUAxGD7fJ1BV9bWFsbCx7/713GW5uhhf1sqSsvMMP1KuvTHY3NzPr4or5Uqyzo2ONWCzG07NeEOxtbRsmjRt7pivPSVjw8Nork51EIrG5Ls9Tx+OaG+I9HzfmpZuoId6hSPN44YZYdjs7Oxg+dOgrmuyLhP2D996l6zpXN1lGDB2a9+rkyX1VMmw6NMXtI0MUa2U6ZDRWqJwRqdUid+6vsP6TrOO0BkmLWhN2D/i9SlUW4ASqEoCVvENvlpmZqanko+XLGb7e3oYl0sXFHXqGoqldc2fOnNZV5YkID29BmXLQv0UiEVavF4jxY8dO8vLw6JJzISen5UveCUGxr4l6ZqnLc9VyeQZ3r/v0jmyYPHH8sE57AXjc0YZWdtS4WvHuUhuUBpPEMaQrli9jumghE5cuGNi/X9Ws6a/7qrp9hyIdaOaYDuaKL9a7RVfVmlz/0HviaIVTiXjwYcEFtb7UyOs8LWJFb4VoZoiKu2CavEuurxuPMtd8+P5yakR4T4OZg1RUWtppxKbIiF4nhg8eUqDrsqAGzJsL5v9f5CGhGIv0i8ZbixdZkMkBrCpvL1zwCgrag/4tFousdXkuLpdrUPcYvWcL5s5VqWHC5fEiDansqIt+2Ttvh6AAJWSPhQyQNR+tpEVFRjQayvWhabTTX3t1P/F8HNTZr9Mux40eoxWEL6Y0BtSxgntZuF21dB2qsH533mmoEPLVih4WbOaUdCby/WPKit5cdgN6pe7Vm1CzmEz5u2+/bUyI0WJLC/37ZKCY2SiPc2fbzZ453VuXldnBwR7eW/IO8+l5lhLR8+nti2kf1O39wXtLQ4yNdRaBEmZNm7Y9olevf/7PFhCLbXR1Ln59PRNN1TEUInuFC95/dyld1fnMdVyuwfQJW1pawsrly3v5+fqma+uYqOv7ncWLzWdOm7pTX06y/9doMDeHj95f3nv0yJEL1N2305K/5zKQBfQ2L5VEANvK7qiVNjLF/zU3oLYx7KQt8FLWCbVbTRNsQ2esC56n9Lfk4iswIu2gXJ8PJLpPnz0bN6ynjRo5Ik3T/M3aoqy8XKUMOqgyDxs8uFjb53dycIAP3nvPom3UNCHu7n4hQR/hT1Z84Gahg0bslAnjL4wYPmz50+tEIpHO5vBLxBIm8kLWN6jRM2/2rDVL33rLRJ1uYkLMBYZQJ1AgkvVrVrMC/P2SdXH8kcOHL1m/erWLv69+fPxQ9/ZXn3/GDAwISNJk/05FGs1THu2q6CT8WeEltdTHw9imdKqXQoIPeFxyFc7WpB5Vt+DrvcZQFvhNVfpbTOF5oNzfIC8U1OjN8xKltZzx2ms91q9d46SN2LKawuPxVe7SmjNzhsfEseNuauvcaDrEZ59+QkMWVNvfRGJsSb+ooChSq1eutEIhcLVihRGCv3L5sv4Txo0b1/Y3sUjsoKvrQCE/v934Fe31V1855Ors3OX3EQ0djBk5Mm3junUmykL0dsbi+fNtCOu1P/IV0Yf3PZqK+eGy9wahnNmWHUwV0wauri7ln6xcSXn3rTdfQYksuoKQoCDZutWfeqDubcKS1viDp1Ke0R89RvUOLjz/7Dh0YwlcqHmye6xtj8WqnuxXn4nGJ4qvC0D87Dd7YsrO6dzBW+ayGSZqXche/9dQQ0G+L0eJF3tdOnjd/jh3b9jiigVO0c56+yC5uFSuWPYejcfjGSU9erQ5LiFxWW5+vs7Ohyx3Px9vCOvR4wRh0c9rG/O4M5DDSe/eEY4nT50uSn78mKlJGZD1PGv66/07iv0rl8lBkw8DcX0qWwqoBarpx4eug48WKrum5dHVR5RKp2t8bDmFonHj097ejrfpiw2U6zdubDtz4eIylGFNk7o+YujQ7EnjxwW3l0RCIpVYaXJ9qu6DulTHjBo1Fy0owU1CYuLx+/Hxg2pqanX2jqM4z6OGDt0/cOCARcgYIHOs4KDA+8RijHIhP0pOXvYgIXFLemYmVVt5CZTd1z69I+teGjmypyohP7UNGgohFkp2Tk7o7di7t+OSEtkobrm2QI5vA/v1Sxs0cMBQNItFK98NVR8GJX6zXCEntHUPkPf7TC2Lenvp7eblKb8oDEpZEtY6r+dbGvUNv5X9t/y3NvG9n7FqXYZBeY83mJZ0Y4Mw3+rq6kziEx/uys7NeZ3D4TBRHFhNx7ZQpUCteBcn54IAf9/Pg4KCjiFvc22UMyc3N/jajRtx2Tm5ZiimbUeg5OvhoT0KwkJDFxPLdWwvYlQFZY0ixPovolE4paCouMN3AY0tBvj5ycPDQveEhYV95GBnxzfEa6qpqTHPyc2blZdfsKqwuMiruLQUNE3EQAgxSlbSEhwYuCMwMOBrbX38O3oe+QUFfXPz8tYVFBUNJ54Jo76T97+jhpSnuzuEBAffDwrwf9/H2ztBnRjgugbFSE/PynotOytnU1ZOtldZRYVG1xcUGJhE1MsP1Y1xrlWR/qvq0fWpCd8o9Hv/HfVpzCv24SPUOmnCd/K2Mb0Rh3uvSpnpEKnR3L2fS2P57z3eZYEimimv6Y5wPnTxHnUs/66kqqqazaniRFZyql6vravrLxGLTCQSmbFYKmYSHyYJk8FsodPpzTQGvcna0jLe2cn5kLOz00O2paWwK8qHopfl5uYuqK6unigSS6wJOwpYLKNq4gOSHxQQsB51J2G5wZBFKBRSCgoLI/ILij4WtAg8xGKxKYPBaDJiMcscHRyOEo3Qv8laj/oCpXDl8/kOXC6vB4/HG8Lj8/qIpFJzwpIzApmcMDJpIuIdb7I0N0+wtra+Zm1tlUI0fivIdJVqC4FAQOXy+dZ8Hs+by+P1Jco/SNDS4oHKLpXKmDQaVUSl0sTGRqxiG2vrC0T546ysrQvsbGwau9MzamxqohPfX0duXV0Y8XcMv74hSiIRm/53jURd5BPf3PvENV4hri+NuL4qTYKu6ESkWze+vUqOQoM+g7k7yAd/p5YFXNbCs3e9vZLTttsbaMbweMDGgaHmLnc1uRiUYWto4pbv0fSudrH0hb0+E/TaBY7BYDAYjCqo5Zd+MmhWjMLKhmLYVnJLrXFPFyN21W89Fij2K0gFEJb43Z1qUYNGYbBQCszCgZvcwCa0/Y34ubDw4Q9OlBvL5V8VXZM1SYU0XA0wGAwGY4hQ1HUQoDz4Sg61qc+uNLKBpqE/0k1oTLVG4CkPt8tREBIFbHqAsM+nVCaVrnHf/sbCq7K1GYcoIOukN5hhAbM9RsEc29AfBrN9PtRX6ksMBoPBYEiLdByvYGb03U8Ot13/QcBs2Oo7Qa1u70aJkGZ+f50E6hUDXgW5jYT0sMWkJhnnNHGC/dMOpCk4vLXbr8AAsPSD2TZBMNU68NgwK/+5rXmxMRgMBoPpDiLdutOjn+RQfqeNwLEgY9C3Ia2hRNWgoLnG1fvu6hIQKTpp9vd4Ce72mE86GsiF2rSj49IPT4d6NTPmUWgAZq4ATIvWpT/THLa6Dp3Vl+11BFcdDAaDwRikSOc2Vwf73Xw/TcGT2ioQ5P03qC2qMdys9SPuf7FOmWe2toQasb8irnBB/jkP4GWTuGM0GE2U6YDvJOvW5CEYDAaDwRiSSCOmZhyV/5V/SmH9qqC5sNl7nNqiipzP3n+8Q2lQX20KNeIeL//NUYVXfm2uuAMg07A3m8qCqV4vwy/e483tmOaNuCphMBgMxmBEukUqohjHfiqDpjZBY6gMeDxws0bTqFYXXJR/nX5A+Y/Og0AQ9iZVm45dPHEz42T145yFlQkeUJ3UGpNcbWjGMNtrLHzqMqg3Sv6BqxQGg8Fg9C7S/1qkeTMH3F17mDBHn/3B0g/kA7/SyPLtUKiJ45b0/tDB1ciqSts3QiiTUO7wctfF8PLXbeLlAfCJpVm96DNg4QP7fCcVzXfq64mrFgaDwWD0KtKImVl/yo/mnlRYP9v3VTgUME37Qs2yhru9P3qrP9v7N13fnGapiFbWwg0oEfKmFQq5b1YIGxyb5BKKWCYDUyodzGhMkSmV0WDJMC4NNXFcGmDqcI/MtDEMBoPBYLQq0sgCNbqzVgYNitOo9vb6oGiBc7RGVuXagkvyjen7lf9IZcKXwW/I13qMpOJHiMFgMBgs0h2QxC+a1Pvu6lMK3tmEmN7rt2FWP7a3RlOWDlXEZ85N/jmg3YAkNj0hP+xNNy8T29Ln/UGVCOrsPy6+ykFWvBQUn5kdjQVbvMcxNZ3X/bihdNRnpbevPPP4iLphQWPCb35TqCzcQ4DBYDDdU6QRn+ZfkH+T8bviD0Y2UDpgkwMKBarJcRP4hZP6JG45BS3VyjegGcOWkHmiD92Gsp7Xh7Sl+Ibwo4zfme06trGs4F7vVRo3hjjCeivHu2vqQKD4iL4LfVu00n0YC78qGAwG041FGmGavEveXHZD8Qe2PwiiP9PYM7tCyLdyTtpaB9zM9jey6QF3A2d1yVh1V/GwvnhSZPrBUwphWNtcd0n4uxo707V66T/YKAOeknvrMgTk4Uso+DXBYDCY50CkhVIxxejBFzKlwUKcBoA8YpnGH3w09j0185jsbMF5UPAmb3Oe7IDXQ/xMHdK760OJ5xfO7Jtz8jBw4jrYigpL/KfBL35TSIko5eE2OVTcU/zBzA0aBmykm9FZUvyaYDAYzHMg0ojyFp6Vy93VddBSq/ij82CQ91pKSlRi6rLWj0jZsQ6aKzu4KjoMcx8Fv3mN9fU1tc/rLg/jLi/vzYE5J39Vlmv7GYzs4HrEexuGWwWs14lAs6whv/+XL8RYPwaDwbxQIv1/luC9zw8rdfjSglCjxBxjM49KYosudrIlFcA+Ak57jjk20S5shqE+hNY82Nl/fw81jzq9nmEeY+DvgKnGVgzTFk3PJ5JJKKxHP8mg8oHijwwzSOm3YXSYuetV/HpgMBjMcyjSiN8r4jPnPfw+QOmPWhBqxMXa9N1j0w4uUjb9SwFTF1jtPhLmO0aF+JrY6b0rHGUT+5mTcPiPynii1VHS+Q5sf4jrsXBWH0tPUsk9WgX64XaZ0q50Kgtu9fvsw8Fsv6341cBgMJjnWKQRHcXj1pZQI34pjeW/m/WnRbse4G0x94JFjlGw2CGStOipw9W6jK1bKhI+uFKZANCiop8Xkw3fB0wXrHAfZkL2/K1z2pN+lEFVgpKaQId/oj4+N9kubAJ+LTAYDOYFEOlOhdo+Cni9ljIt6cakczYjL+V1RVdl3+acBJCoke+CZUVYqX6wxNIbRrF9zg2w9JqhjYQZTxrLBzxpqtiS0FgRvbWhGKDqEYC4Xo1yWcM6n8mwyn0Y3YTGJO281Zq7+9F2ifLxbirs7bVc48AzGAwGg+mmIt2pUJu5Q07UKq11QdeLBYwfymJF6wsvATSVaXYQIzsAYxvirzWMJkS8B/HXx4hda0ljlTIoNAGDQq0RyKVuhGXKFsjEZi1SsUlCM8f4WGM5oYalAM0cUJZ2U9Vzf+k7Wf6R6xAai8bQysPJaeIE+ydtSQPUWFDClz0W4+htGAwG86KKdKdCzbCAy5ErfhhtE7RCm+c8U/346KTCy9Oh6iF0OG1L70+BDmAfCSfch8W8Zt9rhDYP/U91yvVXHm0fDuJGpRb0VyEL5Gs8R2GBxmAwmBdZpBHbS283L0/ZaaxUMAmh+qbHAunH7iPo2j5vbnN18K8V8WlbkJMWL9Nw7r6FF6x2GQzLXAZaO7AsuNo+/LLcU/Kfsv5U3kChseB4xAcPptr36odfAwwGg8Ei3cqp6sdnpzz8cTxImpT+7uM2EpKCZ2tlnFoZaB73kapHlR9xEplQ85jQL1HXXTzdFMCuJ2y1CxdMtQ31dDW2rtLFafgSAYOdskukdIoVgmUFcVGfdKnTHAaDwWC6gUgjkFNVaOJ3d6CpXPkGxvZwoec7e162CV6s67I85BePulGff+4YL5+ZiHJI1xdqPp78NFQmYSl7QjixTLPwlA629FwygO2j85ClrXOuU3Z9D03txCExd4fCqE/cPIxtcKASDAaDwSKtnDpRk5HNo+0CqElud5thHi/DmcAZXRqaEk1TKmnhBhUL66YVtfDmFbRwPTJauHBByIdmZHXLZf8uFAqx0MCSxoKXWZbgx2KDJ4td5MKyuOrOstoVZOaU1JX3kyduZryc+afoQfGl9jeyDQd+xPtMC4ZueikwGAwG85yI9H+MSTsov1J4vv0NTJzgevg7pENgPs/8UZmQOefJ3gAQtj+s3dt9DCSELsDJMjAYDAaLtHrsKLtTs/TJPpv2xqlbcRkMuf7TfH1M7PLwY/sXlGPaPW0/Bzjx7W/EtITDYW+lzHSIDMd3DIPBYLBIay44j3/jdBi/msqAyR4vw27fSca2TLOWF/Whoa7tNYWXRTvyTgNIBe1v6NgPOKELre2Z5lxc1TEYDAaLNGm2FN8QfpR+gAnSDjSYbgYrfKfARs/RGueo7o5UixrMVhVcajhQeBE67HVgmMFvPRZWLHbu74yrOAaDwWCR1ip5zdU+vo935ULtk443NLKB5R5jYLXbMHN7lkXj8/qQOMJ6q3fzz9f9VXQJOmy8IOx7Q0noIgdXI6sqXL0xGAwGi7TO+L7kpnBl1jFmRw5RrVAZQHEeAHc9xszqx/Z+bub+oqlqK4uv37lcdKXz+dxMNvwYOFOw3G2ICa7WGAwGg0W6S2iSCmmfFlyU/JR3CkAi6HwHtj/86vlyxSzHSDdTWtdN3dIWZS08+50VDzgby2IB+Lmd78Awg/d9JsFXnmPo3fF6MRgMBtONRfo/qkQNVnNy/qm7UnRZtWAjKJiIbU/40TFKMMO+l70hd4ejCGGHKhNr3iu7Y9EaBU2VOOM0I5jrNR62eY9jshkmeN4zBoPBYJHWP7lNVT5+OSdyofwuIdaqGo5UAKtAWO0YBdPteg4MNXe5q89rQGk17/Lz152ty1q3jZsNaoUnpTJgrMdLsN9n4nM9Do/BYDCYbijS/1HawrXfUBzD2YPGa0U89XamGQNY+sAUtg+MZ3tXDLbwHuRraq+z+deoFyCGm33heF1W9D91mYTpnKd+6FGGGQx3GQIHvMc7uOko5jcGg8FgsEhrFRTG82BlfNmbBZedSGW4YpgDmLm0Jp8YbmQNYUZs8GdZ13oYW6Ewnz+zaUY5NCpNTKdQxQwKTSiWS1limZRB/DUVSMUWJSLuohxB7dxMQY3NfUEdJApqCJO5GkBQrdpYens9AHbhsNdtSMUs+0gXbeWXxmAwGAwW6S4njlcw89PSW4dvoAhcLbXd90JMnOA9t6HwkctgbDVjMBgMFunnj/u8/Jm7OEmHD6Ic0o3F3UCYHSHENgy2uwzcMNwaxynHYDAYzHMs0k+T08QJPsBJSttUkwrAywUQ1xuEtRxkEwLv2gTVjrMOCsepIzEYDAbzQop0W1BEszv8gvPn+XkBJ3h5/85H1njcWAUYFoQoO0CYhScstQmueNk6MBx3Y2MwGAwGi7Qawl0s5M4pbuFNL2jhBqQL6+BECxegpQ5AyAOQCv+d8iWT/ptPmkoj7h6d+EtvzSsNDFNCiO1gurEdhJvYSf2NbW/5Gtl+7m1i+wAHGcFgMBgMFmkMBoPBYJ4jqPgWYDAYDAaDRRqDwWAwGAwWaQwGg8FgsEhjMBgMBoPREf9PgAEAn/Y9hH7OXusAAAAASUVORK5CYII=";var cE=bn.lerp;function ef(i,e){let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[t],s=i[t+1],r=bn.clamp((e-n[0])/(s[0]-n[0]),0,1);return n.map((a,o)=>cE(a,s[o],r))}function tf(i,e,t){let r=i[0][0],a=i[i.length-1][0],o=[],c=[];for(let l=0;l<=140;l++){let h=r+(a-r)*l/140,[,u,d,L]=ef(i,h);for(let E=0;E<72;E++){let p=E/72*Math.PI*2,m=Math.cos(p),y=Math.sin(p),T=Math.sign(m)*Math.abs(m)**(2/t),F=(Math.sign(y)*Math.abs(y)**(2/t)+1)/2;o.push(T*(u-e*F),d+F*(L-d),h)}}for(let l=0;l<140;l++)for(let h=0;h<72;h++){let u=l*72+h,d=l*72+(h+1)%72,L=u+72,E=d+72;c.push(u,d,L,d,E,L)}for(let[l,h]of[[0,!1],[140,!0]]){let[,,u,d]=ef(i,l?a:r),L=o.length/3;o.push(0,(u+d)/2,l?a:r);let E=o.length/3;for(let p=0;p<72;p++)o.push(...o.slice((l*72+p)*3,(l*72+p)*3+3));for(let p=0;p<72;p++)h?c.push(L,E+p,E+(p+1)%72):c.push(L,E+(p+1)%72,E+p)}let I=new Tt;return I.setAttribute("position",new mt(o,3)),I.setIndex(c),I.computeVertexNormals(),I}function nf(i,e){let t=new At({color:"#ffffff",roughness:.28,metalness:.15,envMap:i,envMapIntensity:.55});return t.onBeforeCompile=n=>{n.vertexShader=`varying vec3 vP; varying vec3 vN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP = position; vN = normal;`),n.fragmentShader=`varying vec3 vP; varying vec3 vN;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 n = normalize(vN);
      vec3 black = vec3(.006,.008,.010), green = vec3(.0,.36,.07), silver = vec3(.36,.39,.41),
           white = vec3(.82), plastic = vec3(.018,.021,.024), glass = vec3(.028,.045,.058);
      #define BAND(v,a,b) ((v) >= (a) && (v) < (b))
      vec3 c = black;
      ${e?`
      if (n.z > .55 && vP.z > 1.6) {            // traseira
        float u = abs(vP.x) - .12*(vP.y-.6);
        if (u > .40) c = green;
        if (BAND(u,.40,.45)) c = white;
        if (BAND(u,.57,.68)) c = silver;
      } else if (abs(n.x) > .55) {             // laterais
        float s = vP.z - .62*vP.y;
        if (s >= .02) c = green;
        if (BAND(s,.24,.33)) c = white;
        if (BAND(s,.55,.67)) c = silver;
      } else if (vP.x < .05 && vP.z < -.85) {   // cap\xF4 e para-choque, lado do motorista
        float u = vP.x + .52*(vP.z+1.9);
        if (BAND(u,-.56,-.11)) c = green;
        if (BAND(u,-.17,-.09)) c = silver;
        if (BAND(u,-.34,-.29)) c = white;
        if (vP.y < .68) { c = black; if (BAND(u,-.40,-.30)) c = silver; if (BAND(u,-.55,-.47)) c = white; }
      }
      float wheel = min(distance(vP.zy, vec2(-1.24,.31)), distance(vP.zy, vec2(1.24,.31)));
      if (wheel < .45 && abs(vP.x) > .55) c = plastic;
      if (vP.y < .34) c = plastic;
      `:`
      bool roof = n.y > .9 && vP.z > -.12 && vP.z < 1.45;
      bool pillar = abs(n.x) > .5 && (BAND(vP.z,.22,.34) || vP.z > 1.22);
      bool rail = abs(vP.x) > .56 && n.y > .45;
      c = (roof || pillar || rail) ? black : glass;
      if (abs(n.x) > .5 && vP.z > 1.22 && vP.z - .62*vP.y > .62 && vP.y < 1.34) c = silver;
      `}
      diffuseColor.rgb = c;`)},t.customProgramCacheKey=()=>e?"body":"cabin",t}function sf(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=new ss(n);return s.colorSpace=Ft,s.anisotropy=8,t(n.getContext("2d"),n,s),s}function rf(i){let e=new zi(i).fromScene(new ur,.04).texture,t=(y,T=.5,x={})=>new At({color:y,roughness:T,envMap:e,envMapIntensity:.5,...x}),n=t("#0b0e11",.25),s=t("#24282d",.7),r=t("#59616a",.35,{metalness:.7}),a=t("#e9f4ff",.2,{emissive:"#bcd8ff",emissiveIntensity:.7}),o=t("#7a1016",.2,{emissive:"#c0101c",emissiveIntensity:.7}),c=t("#ffab2e",.3,{emissive:"#ff8c00",emissiveIntensity:.5}),I=new ut,l=(y,T,x=0,F=0,v=0)=>{let f=new rt(y,T);return f.position.set(x,F,v),f.castShadow=f.receiveShadow=!0,I.add(f),f},h=(y,T,x,F,v,f,g)=>l(new Ct(y,T,x),g,F,v,f);l(tf([[-1.89,.5,.36,.6],[-1.83,.7,.27,.72],[-1.6,.82,.22,.83],[-1.15,.857,.2,.92],[-.6,.857,.2,.98],[.4,.857,.2,1.02],[1.3,.857,.2,1.07],[1.7,.84,.25,1.09],[1.84,.78,.3,1.05],[1.89,.66,.42,.96]],.05,5.5),nf(e,!0)),l(tf([[-1.08,.76,.84,.93],[-.62,.79,.86,1.3],[-.22,.8,.88,1.5],[.2,.8,.9,1.575],[.8,.8,.92,1.58],[1.35,.79,.94,1.53],[1.7,.74,.96,1.36],[1.82,.66,.97,1.08]],.17,4.5),nf(e,!1));let u=[];for(let y of[-1,1])for(let T of[-1.24,1.24]){let x=new ut;x.position.set(y*.755,.315,T),I.add(x);let F=(v,f,g,M)=>{let b=new rt(new hn(v,v,f,36),g);b.rotation.z=Math.PI/2,b.position.x=M,b.castShadow=!0,x.add(b)};F(.315,.22,s,0),F(.22,.02,n,y*.112),F(.06,.04,r,y*.125);for(let v=0;v<5;v++){let f=new rt(new Ct(.02,.19,.065),r),g=v/5*Math.PI*2;f.position.set(y*.125,Math.cos(g)*.11,Math.sin(g)*.11),f.rotation.x=g,x.add(f)}u.push(x)}for(let y of[-1,1])h(.2,.06,.08,y*.87,.98,-.72,n),l(new Li(.1,16,12),n,y*1,1.02,-.72).scale.set(1.1,.75,.8),h(.26,.045,.14,y*.5,.715,-1.775,a).rotation.set(.3,y*-.45,y*.12),h(.14,.05,.03,y*.5,.47,-1.895,c),h(.012,.045,.17,y*.862,.84,-.06,s),h(.012,.045,.17,y*.862,.87,.88,s),h(.012,.55,.012,y*.858,.65,.28,n);h(1.26,.07,.05,0,.98,1.865,o),h(.9,.13,.03,0,.42,-1.89,s),h(.38,.11,.02,0,.53,-1.902,t("#e8ecef",.5)),h(.38,.11,.02,0,.53,1.9,t("#e8ecef",.5)),h(1.08,.05,.26,0,1.53,1.5,n).rotation.x=.12;let d=(y,T,x)=>new rt(new un(T,x),new At({map:y,transparent:!0,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2})),L=sf(978,314,(y,T,x)=>{let F=new Image;F.onload=()=>{y.drawImage(F,0,0,T.width,T.height);let v=y.getImageData(0,0,T.width,T.height),f=v.data;for(let g=0;g<f.length;g+=4)Math.max(f[g],f[g+1],f[g+2])-Math.min(f[g],f[g+1],f[g+2])<40&&(f[g]=f[g+1]=f[g+2]=245);y.putImageData(v,0,0),x.needsUpdate=!0,I.userData.onLogo?.()},F.src=Yd});for(let y of[-1,1]){let T=d(L,.82,.263);T.position.set(y*.857,.66,-.36),T.rotation.y=y*Math.PI/2,I.add(T)}let E=(y,T)=>sf(1024,128,x=>{x.fillStyle="#fff",x.font=`700 ${T}px Inter, Arial, sans-serif`,x.textAlign="center",x.textBaseline="middle",x.fillText(y,512,64)}),p=d(E("SOLU\xC7\xD5ES PARA IDENTIFICA\xC7\xD5ES",56),.76,.095);p.position.set(0,.8,1.897),I.add(p);let m=d(E("B Y D",90),.5,.062);return m.position.set(0,.655,-1.897),m.rotation.y=Math.PI,I.add(m),I.userData.wheels=u,I}var Ca=new G;function Mn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ca.copy(e),Ca[n]=0,Ca.normalize();let I=.5*a/(a+o),l=1-Ca.angleTo(i)/c;return Math.sign(Ca[t])===1?l*I:o/(a+o)+I+I*(1-l)}var dr=class i extends Ct{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new G,I=new G,l=new G(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,L=h.length/6,E=new G,p=.5/a;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(c.fromArray(h,m),I.copy(c),I.x-=Math.sign(I.x)*p,I.y-=Math.sign(I.y)*p,I.z-=Math.sign(I.z)*p,I.normalize(),h[m+0]=l.x*Math.sign(c.x)+I.x*r,h[m+1]=l.y*Math.sign(c.y)+I.y*r,h[m+2]=l.z*Math.sign(c.z)+I.z*r,u[m+0]=I.x,u[m+1]=I.y,u[m+2]=I.z,Math.floor(m/L)){case 0:E.set(1,0,0),d[y+0]=Mn(E,I,"z","y",r,n),d[y+1]=1-Mn(E,I,"y","z",r,t);break;case 1:E.set(-1,0,0),d[y+0]=1-Mn(E,I,"z","y",r,n),d[y+1]=1-Mn(E,I,"y","z",r,t);break;case 2:E.set(0,1,0),d[y+0]=1-Mn(E,I,"x","z",r,e),d[y+1]=Mn(E,I,"z","x",r,n);break;case 3:E.set(0,-1,0),d[y+0]=1-Mn(E,I,"x","z",r,e),d[y+1]=1-Mn(E,I,"z","x",r,n);break;case 4:E.set(0,0,1),d[y+0]=1-Mn(E,I,"x","y",r,e),d[y+1]=1-Mn(E,I,"y","x",r,t);break;case 5:E.set(0,0,-1),d[y+0]=Mn(E,I,"x","y",r,e),d[y+1]=1-Mn(E,I,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function af(i,{skipStore:e=!1}={}){let t=7,n=(x=0,F=1)=>x+(F-x)*((t=t*16807%2147483647)/2147483647),s=(x,F=.95)=>new At({color:x,roughness:F}),r={ground:s("#e4ebe8"),walk:s("#ecf1ef"),white:s("#f5f8f6"),paint:s("#ffffff"),green:s("#0fb34b",.6),dark:s("#0a2a2a",.5)},a=new Map;function o(x,F,v,f,g,M,b,w){let N=x.uuid+F.uuid;a.has(N)||a.set(N,{geo:x,material:F,list:[]}),a.get(N).list.push(new Ue().compose(new G(v,f,g),new Jt,new G(M,b,w)))}let c=new Ct(1,1,1),I=new hn(.5,.5,1,24),l=new Li(.5,16,12),h=new Map;function u(x,F,v,f){let g=`${v},${f}`;h.has(g)||h.set(g,new dr(v,.8,f,4,.39));let M=3.5,b=new kn;b.moveTo(-v/2+M,-f/2),b.lineTo(v/2-M,-f/2),b.quadraticCurveTo(v/2,-f/2,v/2,-f/2+M),b.lineTo(v/2,f/2-M),b.quadraticCurveTo(v/2,f/2,v/2-M,f/2),b.lineTo(-v/2+M,f/2),b.quadraticCurveTo(-v/2,f/2,-v/2,f/2-M),b.lineTo(-v/2,-f/2+M),b.quadraticCurveTo(-v/2,-f/2,-v/2+M,-f/2);let w=new rt(new Wn(b,{depth:.3,bevelEnabled:!1}),r.walk);w.rotation.x=-Math.PI/2,w.position.set(x,0,F),w.receiveShadow=!0,i.add(w)}function d(x,F,v,f){let g=n(4,11.5);o(c,r.white,x,g/2,F,v,g,f);for(let M of[-1,1])o(c,r.white,x+M*(v/2-.25),g+.3,F,.5,.6,f),o(c,r.white,x,g+.3,F+M*(f/2-.25),v,.6,.5);for(let M=1.4;M<g-.6;M+=1.5)for(let b of[-1,1])for(let w=-f/2+1.2;w<f/2-.8;w+=1.8)o(c,r.walk,x+b*v/2,M,F+w,.16,.8,1);n()<.5?o(I,r.white,x+n(-2,2),g+.7,F+n(-2,2),4,1.4,4):o(c,r.white,x+n(-3,3),g+.6,F+n(-3,3),n(2,4),1.2,n(2,4))}function L(x,F,v,f){for(let g=0;g<46;g++){let M=x+n(-v/2,v/2),b=F+n(-f/2,f/2),w=n(1,2.6),N=n(2.2,4.5);o(I,r.white,M,N/2,b,.22,N,.22),o(l,r.white,M,N,b,w,w,w)}}let E=44,p=62,m=-5;function y(x,F){o(c,r.white,x,2.4,F,20,4.8,17),o(c,r.green,x,4.95,F,20.4,.5,17.4),o(c,r.white,x,5.3,F,18.6,.5,15.6),o(c,r.green,x,3.1,F+9.6,9,.35,2.6),o(c,r.dark,x,1.5,F+8.55,7,2.8,.2)}for(let x=-6;x<=5;x++)for(let F=-9;F<=4;F++){let v=x*E+E/2,f=F*p+p/2;if(u(v,f,27,48),x===0&&F>=-1&&F<=1)for(let g=-18;g<=18;g+=4)o(c,r.paint,v-6,.33,f+g,9,.04,.16);else if(x===-1&&F===m)e||y(v,f+12);else{let g=n();if(g<.2)L(v,f,21,42);else{let M=g<.65?3:2,b=44/M;for(let w=0;w<M;w++)d(v+n(-1.5,1.5),f-22+b*(w+.5),n(17,22),b-n(2.5,5))}}for(let g=-8;g<=8;g+=2)o(c,r.paint,x*E+g*.9,.03,F*p+4.6,.9,.04,3.6),o(c,r.paint,x*E+g*.9,.03,F*p-4.6,.9,.04,3.6)}for(let x=-6;x<=6;x++)for(let F=-560;F<320;F+=9)if(!(Math.abs((F%p+p)%p-p/2)>p/2-9))for(let v of[-3.6,3.6])o(c,r.paint,x*E+v,.03,F,.18,.04,3.5);for(let{geo:x,material:F,list:v}of a.values()){let f=new pi(x,F,v.length);v.forEach((g,M)=>f.setMatrixAt(M,g)),f.castShadow=F!==r.paint,f.receiveShadow=!0,f.frustumCulled=!1,i.add(f)}let T=new rt(new un(2e3,2e3),r.ground);T.rotation.x=-Math.PI/2,T.receiveShadow=!0,i.add(T)}function of(i){let e=new zi(i).fromScene(new ur,.04).texture,t=(o,c=.5,I={})=>new At({color:o,roughness:c,envMap:e,envMapIntensity:.5,...I}),n={black:t("#15181b",.38),dark:t("#23282c",.7),teal:t("#5fd3cd",.4),white:t("#f1f4f7",.4),paper:t("#ffffff",.8),steel:t("#aab4bb",.3,{metalness:.8}),shade:t("#c3ccd4",.6)};return{std:t,mats:n,add:(o,c,I,l=0,h=0,u=0)=>{let d=new rt(c,I);return d.position.set(l,h,u),d.castShadow=d.receiveShadow=!0,o.add(d),d},rbox:(o,c,I,l=.01)=>new dr(o,c,I,4,Math.min(l,o/2.01,c/2.01,I/2.01)),cylX:(o,c,I=32)=>new hn(o,o,c,I).rotateZ(Math.PI/2)}}function si(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new ss(n);return r.colorSpace=Ft,r.anisotropy=8,r}var pn=(i,e,t,n,s="left")=>{i.font=`${e} ${t}px Inter, Arial, sans-serif`,i.fillStyle=n,i.textAlign=s,i.textBaseline="middle"},ds=(i,e,t,n,s,r,a)=>{i.fillStyle=a,i.beginPath(),i.roundRect(e,t,n,s,r),i.fill()};function If(i,e,t,n,s="#0fb34b",r="#fff"){i.fillStyle=s,i.beginPath(),i.arc(e,t,n,0,7),i.fill(),i.strokeStyle=r,i.lineWidth=n*.2,i.lineCap=i.lineJoin="round",i.beginPath(),i.moveTo(e-n*.42,t+n*.03),i.lineTo(e-n*.1,t+n*.34),i.lineTo(e+n*.45,t-n*.32),i.stroke()}function cf(i,e,t,n,s){let r=5;i.fillStyle="#111";for(let a=0;a<n;){r=(r*37+11)%101;let o=2+r%5;r%2&&i.fillRect(e+a,t,o,s),a+=o+1}}var Ol=(i,e)=>si(i,e,t=>{t.fillStyle="#12191c",t.fillRect(0,0,i,e),t.strokeStyle="#ffb347",t.lineWidth=e*.035,t.beginPath(),t.arc(i/2,e*.4,e*.13,.6,5.6),t.stroke(),pn(t,700,e*.1,"#ffb347","center"),t.fillText("Em manuten\xE7\xE3o",i/2,e*.7)}),lE=i=>si(1024,600,(e,t,n)=>{e.fillStyle="#f4f8f6",e.fillRect(0,0,t,n),ds(e,0,0,t,120,0,"#0fb34b"),pn(e,800,58,"#fff","center"),e.fillText("Bem-vindo",t/2,62),pn(e,500,36,"#0a2a2a","center"),e.fillText("Toque para come\xE7ar",t/2,178),[["Retirar senha","#008542"],["Fazer check-in","#0fb34b"]].forEach(([s,r],a)=>{ds(e,70+a*452,240,432,280,30,r),pn(e,700,50,"#fff","center"),e.fillText(s,286+a*452,380)})}),hE=()=>si(1e3,760,(i,e,t)=>{i.fillStyle="#f4f8f6",i.fillRect(0,0,e,t),ds(i,0,0,e,96,0,"#008542"),pn(i,700,46,"#fff"),i.fillText("Venda",36,50),[["Produto A","42,50"],["Produto B","18,90"],["Produto C","7,60"]].forEach(([n,s],r)=>{ds(i,30,126+r*96,580,82,12,"#fff"),pn(i,500,36,"#0a2a2a"),i.fillText(n,56,168+r*96),pn(i,600,36,"#0a2a2a","right"),i.fillText(s,586,168+r*96)}),["Dinheiro","Cart\xE3o","Pix"].forEach((n,s)=>{ds(i,650,126+s*128,320,108,16,"#0a2a2a"),pn(i,600,38,"#fff","center"),i.fillText(n,810,180+s*128)}),pn(i,700,50,"#0a2a2a"),i.fillText("Total  R$ 69,00",36,480),ds(i,30,560,940,160,24,"#0fb34b"),pn(i,800,62,"#fff","center"),i.fillText("Venda conclu\xEDda",e/2+40,642),If(i,200,640,44,"#fff","#0fb34b")}),uE=()=>si(1600,900,(i,e,t)=>{i.fillStyle="#0a2a2a",i.fillRect(0,0,e,t),If(i,e/2,270,130),pn(i,800,110,"#fff","center"),i.fillText("Tudo funcionando",e/2,520),["Impressoras","Totens","PDVs","Telas"].forEach((n,s)=>{ds(i,90+s*365,660,325,120,60,"#0fb34b"),pn(i,700,42,"#fff","center"),i.fillText(n,252+s*365,722)})});function lf(i,e,t,n,s,r,a,o){let I=new Tt,l=new Float32Array(246),h=new Float32Array(164),u=[];for(let L=0;L<40;L++)u.push(L*2,L*2+1,L*2+2,L*2+1,L*2+3,L*2+2);I.setAttribute("position",new Qt(l,3)),I.setAttribute("uv",new Qt(h,2)),I.setIndex(u);let d=i.add(e,I,i.std("#ffffff",.8,{map:n,side:Ut}));return d.frustumCulled=!1,d.userData.set=L=>{let E=0,p=0,m=L/40;for(let y=0;y<=40;y++){let T=Math.max(o,r+a*y*m);l.set([-t/2,E,p,t/2,E,p],y*6);let x=(L-y*m)/s;h.set([0,x,1,x],y*4),E+=Math.sin(T)*m,p+=Math.cos(T)*m}I.attributes.position.needsUpdate=I.attributes.uv.needsUpdate=!0,I.computeVertexNormals(),d.visible=L>.002},d.userData.set(0),d}var dE=()=>si(400,1200,(i,e,t)=>{i.fillStyle="#fff",i.fillRect(0,0,e,t);for(let n=0;n<3;n++){let s=n*400;i.strokeStyle="#c9d2d6",i.lineWidth=3,i.strokeRect(12,s+12,e-24,376),pn(i,800,46,"#0fb34b"),i.fillText("camasso",40,s+66),i.fillStyle="#444";for(let r=0;r<3;r++)i.fillRect(40,s+112+r*30,300-r*60,11);cf(i,40,s+220,320,120)}}),fE=()=>si(300,900,(i,e,t)=>{i.fillStyle="#fff",i.fillRect(0,0,e,t),pn(i,800,38,"#222","center"),i.fillText("RECIBO",e/2,60),i.fillStyle="#666";for(let n=0;n<12;n++)i.fillRect(30,120+n*36,130-n%3*20,9),i.fillRect(220,120+n*36,50,9);cf(i,30,620,240,120)}),hf=(i,e,t,n,s="#e8edf0",r="")=>new rt(new un(t,n),new At({transparent:!0,roughness:.5,map:si(512,128,a=>{a.font=`${r} 800 84px Inter, Arial, sans-serif`,a.fillStyle=s,a.textAlign="center",a.textBaseline="middle",a.fillText(e,256,66)})}));function Nl(i,e,t,n,s){let r=new rt(new un(e,t),new Tn({map:n,toneMapped:!1}));return r.userData.on=a=>{r.material.map=a?s:n},r}function uf(i){let{add:e,rbox:t,cylX:n,mats:s,std:r}=i,a=new ut;e(a,t(.215,.085,.29,.022),s.black,0,.0425,0),e(a,t(.17,.01,.22,.004),s.dark,0,.083,-.005);for(let u of[-1,1])e(a,t(.012,.075,.05,.006),s.teal,u*.068,.11,-.03);let o=e(a,n(.045,.118),s.paper,0,.125,-.03);e(o,n(.018,.122),s.dark);let c=new ut;c.position.set(0,.088,-.135),a.add(c),e(c,t(.215,.1,.284,.032),s.black,0,.05,.135),e(c,t(.15,.004,.15,.002),r("#3a4147",.25),0,.1005,.12),e(c,new as(.012,.002,8,24).rotateX(-Math.PI/2),r("#dfe7ea",.3),0,.103,.1),e(c,t(.17,.012,.22,.004),s.dark,0,-.001,.13),e(c,n(.02,.15),r("#0c0e10",.2),0,-.01,.2);let I=hf(i,"Gainscha",.085,.021,"#dfe5e8","italic");I.position.set(0,.055,.2775),c.add(I);for(let u of[-1,1])e(c,t(.006,.024,.05,.003),s.dark,u*.107,.04,.17),e(c,t(.008,.015,.026,.003),s.teal,u*.108,.04,.172);e(a,t(.13,.006,.006,.002),r("#050607",.9),0,.086,.144);let l=e(c,new Li(.004,10,8),r("#0fb34b",.3,{emissive:"#19ff6a",emissiveIntensity:1.5}),.06,.103,.08),h=lf(i,a,.1,dE(),.3,.15,-9,-1.45);return h.position.set(0,.088,.146),a.userData={lid:c,roll:o,label:h,led:l},a}function df(i){let{add:e,rbox:t,mats:n}=i,s=new ut;e(s,t(.56,.035,.5,.016),n.white,0,.018,0);let r=new kn([[-.06,.03],[.05,.03],[.2,.33],[.19,.37],[.03,.98],[-.09,1],[-.02,.5],[-.03,.35],[-.12,.1]].map(h=>new le(...h))),a=e(s,new Wn(r,{depth:.27,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:4}),n.white);a.rotation.y=-Math.PI/2,a.position.x=.135;let o=new kn([[.01,.16],[.06,.2],[.1,.36],[0,.82],[-.03,.84],[.035,.5],[.01,.34]].map(h=>new le(...h)));for(let h of[.149,-.1465]){let u=e(s,new Wn(o,{depth:.003,bevelEnabled:!1}),n.shade);u.rotation.y=-Math.PI/2,u.position.x=h}let c=e(s,t(.1,.008,.01,.002),n.dark,0,.74,.108);c.rotation.x=-.25;let I=new ut;I.position.set(0,1.03,-0),I.rotation.x=-.72,s.add(I),e(I,t(.76,.47,.04,.014),n.white),e(I,t(.4,.2,.05,.01),n.shade,0,-.05,-.035);let l=Nl(i,.68,.398,Ol(1024,600),lE());return l.position.z=.0212,I.add(l),s.userData={screen:l,head:I},s}function ff(i){let{add:e,rbox:t,cylX:n,mats:s,std:r}=i,a=new ut,o=new kn,c=.06,I=.09;o.moveTo(-I,-c),o.lineTo(I,-c),o.absarc(I,0,c,-Math.PI/2,Math.PI/2),o.lineTo(-I,c),o.absarc(-I,0,c,Math.PI/2,Math.PI*1.5),e(a,new Wn(o,{depth:.26,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:4,curveSegments:24}),s.black,0,.068,-.14),e(a,new Wn(o,{depth:.004,bevelEnabled:!1,curveSegments:24}),r("#3a4245",.35),0,.068,.126).scale.set(.93,.88,1);let h=e(a,t(.2,.2,.05,.024),s.black,0,.19,-.11);h.rotation.x=-.12,e(a,t(.1,.006,.06,.002),s.dark,0,.134,.03),e(a,n(.011,.01),r("#cfd6d8",.3),.153,.07,.05);let u=new ut;u.position.set(0,.315,-.045),u.rotation.x=-.3,a.add(u),e(u,t(.37,.285,.024,.011),s.black);let d=Nl(i,.325,.238,Ol(1e3,740),hE());d.position.set(0,.01,.0128),u.add(d);let L=hf(i,"gafil.",.05,.0125,"#ffffff");L.position.set(0,-.1255,.0128),u.add(L);let E=lf(i,a,.075,fE(),.26,1.25,-13,-1.35);return E.position.set(0,.136,.045),a.userData={screen:d,receipt:E,head:u},a}function pf(i){let{add:e,rbox:t,mats:n}=i,s=new ut;e(s,t(1.72,1,.05,.012),n.black);let r=Nl(i,1.64,.9225,Ol(1600,900),uE());return r.position.z=.0262,s.add(r),s.userData={screen:r},s}var pE=new Float64Array(1),m_=new Int32Array(pE.buffer);function Hl(i,e){if(e===cl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ar||e===Fa){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ar)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function mf(i){let e=new Map,t=new Map,n=i.clone();return Lf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Lf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Lf(i.children[n],e.children[n],t)}var XI=class extends Zn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $l(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new Wl(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new Bl(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new kl(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Dl(t)}),this.register(function(t){return new ZI(t,nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ZI(t,nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new rh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let I=_i.extractUrlBase(e);a=_i.resolveURL(I,this.path)}else a=_i.extractUrlBase(e);this.manager.itemStart(e);let o=function(I){s?s(I):console.error(I),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ys(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(I){try{r.parse(I,a,function(l){t(l),r.manager.itemEnd(e)},o)}catch(l){o(l)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===vf){try{a[nt.KHR_BINARY_GLTF]=new ah(e)}catch(h){s&&s(h);return}r=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let I=new dh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});I.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let h=this.pluginCallbacks[l](I);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let l=0;l<r.extensionsUsed.length;++l){let h=r.extensionsUsed[l],u=r.extensionsRequired||[];switch(h){case nt.KHR_MATERIALS_UNLIT:a[h]=new Vl;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[h]=new oh(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[h]=new Ih;break;case nt.KHR_MESH_QUANTIZATION:a[h]=new ch;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}I.setExtensions(a),I.setPlugins(o),I.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function mE(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Mt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Dl=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],I,l=new Oe(16777215);c.color!==void 0&&l.setRGB(c.color[0],c.color[1],c.color[2],sn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":I=new cs(l),I.target.position.set(0,0,-1),I.add(I.target);break;case"point":I=new Is(l),I.distance=h;break;case"spot":I=new aa(l),I.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,I.angle=c.spot.outerConeAngle,I.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,I.target.position.set(0,0,-1),I.add(I.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return I.position.set(0,0,0),ri(I,c),c.intensity!==void 0&&(I.intensity=c.intensity),I.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(I),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Vl=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Tn}extendParams(e,t,n){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],sn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},Bl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},$l=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(s)}},Jl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},jl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},kl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Wl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],sn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Xl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Zl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(r[0],r[1],r[2],sn),Promise.all(s)}},Kl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Yl=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(r[0],r[1],r[2],sn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(s)}},eh=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},th=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},nh=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ih=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let I=n.options.manager.getHandler(o.uri);I!==null&&(c=I)}return n.loadTextureImage(e,a.source,c)}},sh=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let I=n.options.manager.getHandler(o.uri);I!==null&&(c=I)}return n.loadTextureImage(e,a.source,c)}},ZI=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,I=s.byteLength||0,l=s.count,h=s.byteStride,u=new Uint8Array(o,c,I);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(l,h,u,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(l*h);return a.decodeGltfBuffer(new Uint8Array(d),l,h,u,s.mode,s.filter),d})})}else return null}},rh=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let I of s.primitives)if(I.mode!==Rn.TRIANGLES&&I.mode!==Rn.TRIANGLE_STRIP&&I.mode!==Rn.TRIANGLE_FAN&&I.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let I in a)o.push(this.parser.getDependency("accessor",a[I]).then(l=>(c[I]=l,c[I])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(I=>{let l=I.pop(),h=l.isGroup?l.children:[l],u=I[0].count,d=[];for(let L of h){let E=new Ue,p=new G,m=new Jt,y=new G(1,1,1),T=new pi(L.geometry,L.material,u);for(let F=0;F<u;F++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,F),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,F),c.SCALE&&y.fromBufferAttribute(c.SCALE,F),T.setMatrixAt(F,E.compose(p,m,y));let x=null;for(let F in c)if(F==="_COLOR_0"){let v=c[F];T.instanceColor=new fi(v.array,v.itemSize,v.normalized)}else if(F!=="TRANSLATION"&&F!=="ROTATION"&&F!=="SCALE"){if(x===null){let f=T.geometry;x=new Tt,x.name=f.name;for(let g in f.attributes)x.setAttribute(g,f.attributes[g]);for(let g in f.morphAttributes)x.morphAttributes[g]=f.morphAttributes[g];f.index!==null&&x.setIndex(f.index),x.morphTargetsRelative=f.morphTargetsRelative;for(let g of f.groups)x.addGroup(g.start,g.count,g.materialIndex);f.boundingBox!==null&&(x.boundingBox=f.boundingBox.clone()),f.boundingSphere!==null&&(x.boundingSphere=f.boundingSphere.clone()),x.drawRange.start=f.drawRange.start,x.drawRange.count=f.drawRange.count,x.userData=Object.assign({},f.userData),T.geometry=x}let v=c[F];x.setAttribute(F,new fi(v.array,v.itemSize,v.normalized))}St.prototype.copy.call(T,L),this.parser.assignFinalMaterial(T),d.push(T)}return l.isGroup?(l.clear(),l.add(...d),l):d[0]}))}},vf="glTF",Oa=12,gf={JSON:1313821514,BIN:5130562},ah=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Oa,r=new DataView(e,Oa),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===gf.JSON){let I=new Uint8Array(e,Oa+a,o);this.content=n.decode(I)}else if(c===gf.BIN){let I=Oa+a;this.body=e.slice(I,I+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},oh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},I={};for(let l in a){let h=hh[l]||l.toLowerCase();o[h]=a[l]}for(let l in e.attributes){let h=hh[l]||l.toLowerCase();if(a[l]!==void 0){let u=n.accessors[e.attributes[l]],d=fr[u.componentType];I[h]=d.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(l){return new Promise(function(h,u){s.decodeDracoFile(l,function(d){for(let L in d.attributes){let E=d.attributes[L],p=c[L];p!==void 0&&(E.normalized=p)}h(d)},o,I,sn,u)})})}},Ih=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ch=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},KI=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,I=o*3,l=s-t,h=(n-t)/l,u=h*h,d=u*h,L=e*I,E=L-I,p=-2*d+3*u,m=d-u,y=1-p,T=m-u+h;for(let x=0;x!==o;x++){let F=a[E+x+o],v=a[E+x+c]*l,f=a[L+x+o],g=a[L+x]*l;r[x]=y*F+T*v+p*f+m*g}return r}},LE=new Jt,lh=class extends KI{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return LE.fromArray(r).normalize().toArray(r),r}},Rn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ef={9728:Et,9729:Ht,9984:sr,9985:Ko,9986:Ea,9987:ei},xf={33071:vn,33648:Cs,10497:$n},zl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gE={CUBICSPLINE:void 0,LINEAR:Yi,STEP:Ki},ql={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function EE(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Kn})),i.DefaultMaterial}function fs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ri(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xE(i,e,t){let n=!1,s=!1,r=!1;for(let I=0,l=e.length;I<l;I++){let h=e[I];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let I=0,l=e.length;I<l;I++){let h=e[I];if(n){let u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(u)}if(s){let u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(I){let l=I[0],h=I[1],u=I[2];return n&&(i.morphAttributes.position=l),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function yE(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vE(i){let e,t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ul(t.attributes):e=i.indices+":"+Ul(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ul(i.targets[n]);return e}function Ul(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function uh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _E(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var SE=new Ue,dh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new ia(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new oa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ys(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return fs(r,o,s),ri(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[I,l]of a.children.entries())r(l,o.children[I])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(_i.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=zl[s.type],o=fr[s.componentType],c=s.normalized===!0,I=new o(s.count*a);return Promise.resolve(new Qt(I,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=zl[s.type],I=fr[s.componentType],l=I.BYTES_PER_ELEMENT,h=l*c,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,L=s.normalized===!0,E,p;if(d&&d!==h){let m=Math.floor(u/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,T=t.cache.get(y);T||(E=new I(o,m*d,s.count*d/l),T=new Vs(E,d/l),t.cache.add(y,T)),p=new Bs(T,c,u%d/l,L)}else o===null?E=new I(s.count*c):E=new I(o,u,s.count*c),p=new Qt(E,c,L);if(s.sparse!==void 0){let m=zl.SCALAR,y=fr[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,F=new y(a[1],T,s.sparse.count*m),v=new I(a[2],x,s.sparse.count*c);o!==null&&(p=new Qt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let f=0,g=F.length;f<g;f++){let M=F[f];if(p.setX(M,v[f*c]),c>=2&&p.setY(M,v[f*c+1]),c>=3&&p.setZ(M,v[f*c+2]),c>=4&&p.setW(M,v[f*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=L}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let I=this.loadImageSource(t,n).then(function(l){l.flipY=!1,l.name=a.name||o.name||"",l.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(l.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return l.magFilter=Ef[u.magFilter]||Ht,l.minFilter=Ef[u.minFilter]||ei,l.wrapS=xf[u.wrapS]||$n,l.wrapT=xf[u.wrapT]||$n,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==Et&&l.minFilter!==Ht,s.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[c]=I,I}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",I=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(d,L){t.parse(u,d,L)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){I=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");l=Promise.resolve(c).then(function(u){return new Promise(function(d,L){let E=d;t.isImageBitmapLoader===!0&&(E=function(p){let m=new zt(p);m.needsUpdate=!0,d(m)}),t.load(_i.resolveURL(u,r.path),E,void 0,L)})})}let h=l.then(function(u){return I===!0&&o.revokeObjectURL(c),ri(u,a),u.userData.mimeType=a.mimeType||_E(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ks,rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new js,rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return At}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},I=[];if(c[nt.KHR_MATERIALS_UNLIT]){let h=s[nt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),I.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Oe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],sn),o.opacity=u[3]}h.baseColorTexture!==void 0&&I.push(t.assignTexture(o,"map",h.baseColorTexture,Ft)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(I.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),I.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),I.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ut);let l=r.alphaMode||ql.OPAQUE;if(l===ql.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===ql.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Tn&&(I.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Tn&&(I.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Tn){let h=r.emissiveFactor;o.emissive=new Oe().setRGB(h[0],h[1],h[2],sn)}return r.emissiveTexture!==void 0&&a!==Tn&&I.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(I).then(function(){let h=new a(o);return r.name&&(h.name=r.name),ri(h,r),t.associations.set(h,{materials:e}),r.extensions&&fs(s,h,r),h})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return yf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let I=e[o],l=vE(I),h=s[l];if(h)a.push(h.promise);else{let u;I.extensions&&I.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?u=r(I):u=yf(new Tt,I,t),I.mode===Rn.TRIANGLE_STRIP?u=u.then(d=>Hl(d,Fa)):I.mode===Rn.TRIANGLE_FAN&&(u=u.then(d=>Hl(d,ar))),s[l]={primitive:I,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,I=a.length;c<I;c++){let l=a[c].material===void 0?EE(this.cache):this.getDependency("material",a[c].material);o.push(l)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let I=c.slice(0,c.length-1),l=c[c.length-1],h=[];for(let d=0,L=l.length;d<L;d++){let E=l[d],p=a[d],m,y=I[d];if(p.mode===Rn.TRIANGLES||p.mode===Rn.TRIANGLE_STRIP||p.mode===Rn.TRIANGLE_FAN||p.mode===void 0){let T=r.isSkinnedMesh===!0,x=E.hasAttribute("skinIndex")&&E.hasAttribute("skinWeight");T&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=T&&x?new Hr(E,y):new rt(E,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===Rn.LINES)m=new qr(E,y);else if(p.mode===Rn.LINE_STRIP)m=new is(E,y);else if(p.mode===Rn.LINE_LOOP)m=new Ur(E,y);else if(p.mode===Rn.POINTS)m=new Dr(E,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&yE(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ri(m,r),p.extensions&&fs(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,L=h.length;d<L;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&fs(s,h[0],r),h[0];let u=new ut;r.extensions&&fs(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,L=h.length;d<L;d++)u.add(h[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nt(bn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new vi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ri(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let I=0,l=a.length;I<l;I++){let h=a[I];if(h){o.push(h);let u=new Ue;r!==null&&u.fromArray(r.array,I*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[I])}return new zr(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],I=[],l=[];for(let h=0,u=s.channels.length;h<u;h++){let d=s.channels[h],L=s.samplers[d.sampler],E=d.target,p=E.node,m=s.parameters!==void 0?s.parameters[L.input]:L.input,y=s.parameters!==void 0?s.parameters[L.output]:L.output;E.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),I.push(L),l.push(E))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(I),Promise.all(l)]).then(function(h){let u=h[0],d=h[1],L=h[2],E=h[3],p=h[4],m=[];for(let T=0,x=u.length;T<x;T++){let F=u[T],v=d[T],f=L[T],g=E[T],M=p[T];if(F===void 0)continue;F.updateMatrix&&F.updateMatrix();let b=n._createAnimationTracks(F,v,f,g,M);if(b)for(let w=0;w<b.length;w++)m.push(b[w])}let y=new na(r,void 0,m);return ri(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,I=s.weights.length;c<I;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let I=0,l=o.length;I<l;I++)a.push(n.getDependency("node",o[I]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(I){let l=I[0],h=I[1],u=I[2];u!==null&&l.traverse(function(d){d.isSkinnedMesh&&d.bind(u,SE)});for(let d=0,L=h.length;d<L;d++)l.add(h[d]);if(l.userData.pivot!==void 0&&h.length>0){let d=l.userData.pivot,L=h[0];l.pivot=new G().fromArray(d),l.position.x-=d[0],l.position.y-=d[1],l.position.z-=d[2],L.position.set(0,0,0),delete l.userData.pivot}return l})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(I){return I.createNodeMesh&&I.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(I){return s._getNodeRef(s.cameraCache,r.camera,I)})),s._invokeAll(function(I){return I.createNodeAttachment&&I.createNodeAttachment(e)}).forEach(function(I){o.push(I)}),this.nodeCache[e]=Promise.all(o).then(function(I){let l;if(r.isBone===!0?l=new $s:I.length>1?l=new ut:I.length===1?l=I[0]:l=new St,l!==I[0])for(let h=0,u=I.length;h<u;h++)l.add(I[h]);if(r.name&&(l.userData.name=r.name,l.name=a),ri(l,r),r.extensions&&fs(n,l,r),r.matrix!==void 0){let h=new Ue;h.fromArray(r.matrix),l.applyMatrix4(h)}else r.translation!==void 0&&l.position.fromArray(r.translation),r.rotation!==void 0&&l.quaternion.fromArray(r.rotation),r.scale!==void 0&&l.scale.fromArray(r.scale);if(!s.associations.has(l))s.associations.set(l,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(l);s.associations.set(l,{...h})}return s.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ut;n.name&&(r.name=s.createUniqueName(n.name)),ri(r,n),n.extensions&&fs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,I=a.length;c<I;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let l=0,h=c.length;l<h;l++){let u=c[l];u.parent!==null?r.add(mf(u)):r.add(u)}let I=l=>{let h=new Map;for(let[u,d]of s.associations)(u instanceof rn||u instanceof zt)&&h.set(u,d);return l.traverse(u=>{let d=s.associations.get(u);d!=null&&h.set(u,d)}),h};return s.associations=I(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function I(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Ui[r.path]===Ui.weights?(I(e),e.isGroup&&e.children.forEach(I)):c.push(o);let l;switch(Ui[r.path]){case Ui.weights:l=Ei;break;case Ui.rotation:l=xi;break;case Ui.translation:case Ui.scale:l=Ci;break;default:n.itemSize===1?l=Ei:l=Ci;break}let h=s.interpolation!==void 0?gE[s.interpolation]:Yi,u=this._getArrayFromAccessor(n);for(let d=0,L=c.length;d<L;d++){let E=new l(c[d]+"."+Ui[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(E),a.push(E)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=uh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof xi?lh:KI;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function TE(i,e,t){let n=e.attributes,s=new gn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,I=o.max;if(c!==void 0&&I!==void 0){if(s.set(new G(c[0],c[1],c[2]),new G(I[0],I[1],I[2])),o.normalized){let l=uh(fr[o.componentType]);s.min.multiplyScalar(l),s.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new G,c=new G;for(let I=0,l=r.length;I<l;I++){let h=r[I];if(h.POSITION!==void 0){let u=t.json.accessors[h.POSITION],d=u.min,L=u.max;if(d!==void 0&&L!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(L[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(L[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(L[2]))),u.normalized){let E=uh(fr[u.componentType]);c.multiplyScalar(E)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new ln;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function yf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=hh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Ze.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),ri(i,e),TE(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?xE(i,e.targets,t):i})}var _f=null;var Sf=null;var Ke=(i=0,e=0,t=0)=>new G(i,e,t),fh=()=>new Jt,Na=(i,e)=>fh().setFromAxisAngle(i,e),Tf=(i,e)=>{let t=i.clone().normalize(),n=Ke().crossVectors(t,e).normalize(),s=Ke().crossVectors(n,t);return fh().setFromRotationMatrix(new Ue().makeBasis(t,s,n))},YI=(i,e,t,n)=>Tf(t,n).multiply(Tf(i,e).invert()),Ff={relax:[.15,.22,.28,.34,.4],flat:[-.05,.06,.05,.07,.1],point:[.55,.04,.8,.9,.95],hold:[.6,.55,.62,.7,.75],shake:[.25,.42,.46,.5,.55],thumb:[-.35,1,1,1,1],pinch:[.55,.5,.55,.6,.65],cup:[.3,.2,.24,.28,.32]},ME={point:[1,.085],shake:[.5,0]},RE=i=>{let[e,t,n]=Array.isArray(i)?i:[i,i,0],s=(a,o)=>a.map((c,I)=>c+(o[I]-c)*n),r=a=>ME[a]??[.95,0];return{curl:s(Ff[e],Ff[t]),tip:s(r(e),r(t))}},wE=i=>{i.fragmentShader=i.fragmentShader.replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
    void RE_Direct_Skin(const in IncidentLight l, const in vec3 p, const in vec3 n, const in vec3 v, const in vec3 c, const in PhysicalMaterial m, inout ReflectedLight r) {
      RE_Direct_Physical(l, p, n, v, c, m, r);
      float d = dot(n, l.direction); vec3 w = vec3(.42, .16, .09);
      r.directDiffuse += l.color * BRDF_Lambert(m.diffuseColor) * max(vec3(0.), (vec3(d) + w) / (1. + w) - max(d, 0.));
    }
    #undef RE_Direct
    #define RE_Direct RE_Direct_Skin`)},bf=async()=>{let e=s=>new XI().parseAsync(s.buffer.slice(s.byteOffset,s.byteOffset+s.byteLength),""),g=u=>fetch(u).then(r=>r.arrayBuffer()).then(b=>e(new Uint8Array(b))),[t,n]=await Promise.all([g("/outsourcing/tecnico.glb"),g("/outsourcing/cliente.glb")]);return{tech:t,client:n}};function ph(i,e){let t=e.scene,n={},s=i.std("#fff").envMap,r=[];t.traverse(g=>{g.isBone&&(n[g.name]=g),g.isMesh&&r.push(g)});let a=g=>n[Lt.sanitizeNodeName(g)];for(let g of r){g.castShadow=!/lash|brow|eye/.test(g.name),g.receiveShadow=!0,g.frustumCulled=!1;let M=g.material;if(M.envMap=s,M.envMapIntensity=.3,M.map&&(M.map.anisotropy=8),M.alphaTest&&g.name==="cloth"&&(M.side=Ut,M.alphaTest=.5,M.alphaToCoverage=!0),g.name==="skin"&&(M.onBeforeCompile=wE,M.bumpMap=M.map,M.bumpScale=1.6),g.name==="cloth"&&M.normalScale.setScalar(1.7),g.name==="eye"&&(M.envMapIntensity=.9,g.renderOrder=1),/brow|lash/.test(g.name)&&(M.depthWrite=!1,g.renderOrder=2),g.name==="hair"){M.side=Ut,M.envMapIntensity=.12,M.roughness=.7,M.alphaTest=.55,g.renderOrder=3;let b=g.clone();b.material=M.clone(),Object.assign(b.material,{transparent:!0,depthWrite:!1,alphaTest:.02}),b.castShadow=!1,b.renderOrder=4,b.frustumCulled=!1,b.bind(g.skeleton,g.bindMatrix),g.parent.add(b)}}let o=(g,M)=>{for(let b of r)b.morphTargetDictionary&&(b.morphTargetInfluences[b.morphTargetDictionary[g]]=M)};t.updateMatrixWorld(!0);let c={};for(let g in n)c[g]=n[g].getWorldPosition(Ke());let I=g=>c[Lt.sanitizeNodeName(g)],l=(g,M)=>Ke().subVectors(I(M),I(g)).normalize(),h=g=>{let M=fh();for(;g&&g.isBone;g=g.parent)M.premultiply(g.quaternion);return M},u=g=>{let M=Ke();for(;g&&g.isBone;g=g.parent)M.applyQuaternion(g.quaternion).add(g.position);return M},d=(g,M)=>g.quaternion.copy(h(g.parent)).invert().multiply(M),L=["R","L"].map((g,M)=>{let b=M?1:-1,w=q=>`${q}.${g}`,N=l(w("upperarm01"),w("lowerarm01")),P=l(w("lowerarm01"),w("wrist")),H=I(w("finger3-1")),U=Ke().subVectors(H,I(w("wrist"))).normalize(),W=Ke().subVectors(I(w("finger5-1")),I(w("finger2-1"))),z=Ke().crossVectors(W,U).multiplyScalar(b).normalize(),k=Ke().crossVectors(N,Ke(0,0,-1)).normalize(),$=Ke().subVectors(H,I(w("wrist"))),Z=new ut;a(w("wrist")).add(Z),Z.position.copy($).multiplyScalar(.95).addScaledVector(z,.035),Z.quaternion.copy(YI(Ke(0,1,0),Ke(0,0,1),U,z));let O=[1,2,3,4,5].map(q=>[1,2,3].map(Ie=>{let B=a(w(`finger${q}-${Ie}`)),se=Ie<3?I(w(`finger${q}-${Ie+1}`)):Ke(...B.userData.tail),ne=Ke().subVectors(se,I(w(`finger${q}-${Ie}`))).normalize();return{b:B,end:Ke().subVectors(se,I(w(`finger${q}-${Ie}`))),ax:(q===1?Ke().crossVectors(ne,W.clone().normalize().addScaledVector(z,.6)):Ke().crossVectors(ne,z)).normalize()}}));return{s:b,n:w,up:N,fore:P,hand:U,palm:z,hinge:k,holder:Z,fingers:O,len:$.length(),l1:I(w("upperarm01")).distanceTo(I(w("lowerarm01"))),l2:I(w("lowerarm01")).distanceTo(I(w("wrist")))}}),E=({b:g,end:M})=>M.clone().applyQuaternion(h(g)).add(u(g));function p(g,M,b,w){m(g,M,b,w);let[N,P,H]=Array.isArray(M?.grip)?M.grip:[M?.grip,M?.grip,0],U=(N==="point")*(1-H)+(P==="point")*H;if(U){let W=Ke(...M.at).applyMatrix4(b);for(let z=0,k=Ke();z<2;z++)k.add(W.clone().sub(E(g.fingers[1][2]))),m(g,M,b,w,k.clone().multiplyScalar(U))}}function m(g,M,b,w,N=Ke()){let{s:P,n:H}=g,U=a(H("upperarm01")),W=a(H("lowerarm01")),z=a(H("lowerarm02")),k=a(H("wrist")),$=M?.at&&Ke(...M.at).applyMatrix4(b).add(N),Z=je=>je&&Ke(...je).normalize().applyQuaternion(w),{curl:O,tip:[q,Ie]}=RE(M?.grip??"relax"),B=g.len*q+Ie,se=u(U);a(H("clavicle")).quaternion.copy(Na(Ke(0,0,1),P*($?bn.clamp(($.y-se.y+.1)*.5,0,.3):-.1)));let ne=u(U),ye=$??Ke(P*.27,ne.y-.62,.07),ie=Z(M?.fingers)??null,Se=Z(M?.palm)??($?Ke(-P*.25,-1,0).normalize():Ke(-P,0,-.25).normalize()),ct,Qe,ke=ie??Ke().subVectors(ye,ne).normalize();for(let je=0;je<4;je++){let it=$?ye.clone().addScaledVector(ke,-B):ye,Q=Ke().subVectors(it,ne),gt=Math.min(Q.length(),(g.l1+g.l2)*.995);g.miss=$?Q.length()-gt:0,Q.normalize();let $e=(g.l1**2-g.l2**2+gt*gt)/(2*gt),ft=Math.sqrt(Math.max(0,g.l1**2-$e*$e)),ce=Ke(P*(M?.out??.45),-1,-.45);ce.addScaledVector(Q,-ce.dot(Q)).normalize(),ct=ne.clone().addScaledVector(Q,$e).addScaledVector(ce,ft),Qe=ne.clone().addScaledVector(Q,gt),g.pole=ce,ie||(ke=Ke().subVectors(Qe,ct).normalize())}let at=Ke().subVectors(ct,ne).normalize(),te=Ke().subVectors(Qe,ct).normalize(),de=Ke().crossVectors(Ke().subVectors(Qe,ne).normalize(),g.pole).normalize();d(U,YI(g.up,g.hinge,at,de));let he=YI(g.fore,g.hinge,te,de),be=YI(g.hand,g.palm,ke,Se);d(W,he);let fe=he.clone().invert().multiply(be),Ve=2*Math.atan2(Ke(fe.x,fe.y,fe.z).dot(g.fore),fe.w),Pe=Math.atan2(Math.sin(Ve),Math.cos(Ve))*.55;z.quaternion.copy(Na(g.fore,Pe)),d(k,be);let We=M?.on&&[Ke(...M.on[0]).applyMatrix4(b),Z(M.on[1])];g.fingers.forEach((je,it)=>{for(let Q=O[it]+Math.sin(F*1.9+it*.8+P)*.025,gt=0;gt<24&&(je.forEach(({b:$e,ax:ft},ce)=>$e.quaternion.copy(Na(ft,Q*(it?[1.35,1.6,1.1]:[.35,.6,.9])[ce]))),!(!We||je.every($e=>E($e).sub(We[0]).dot(We[1])>.011)));gt++,Q-=.05);})}let y=a("root"),T=y.position.clone(),x=I("upperleg01.L").y-I("foot.L").y,F=0,v=["spine05","spine04","spine03","spine02","spine01"].map(a),f=["neck01","neck02","neck03","head"].map(a);return t.userData={pose({left:g,right:M,lean:b=0,sway:w=0,twist:N=0,shift:P=0,look:H,nod:U=0,tilt:W=0,blink:z=0,brow:k=0,t:$=0}){t.updateMatrix();let Z=t.matrix.clone().invert(),O=t.quaternion.clone().invert();F=$;let q=Math.asin(P/x);y.position.copy(T).x+=P;for(let[ne,ye]of[["L",1],["R",-1]])a("upperleg01."+ne).quaternion.copy(Na(Ke(0,0,1),-ye*.1-q)),a("foot."+ne).quaternion.copy(Na(Ke(0,0,1),ye*.1+q));v.forEach(ne=>ne.quaternion.setFromEuler(new cn(b/5,N/5,(w+P*.8)/5,"YXZ")));let Ie=0,B=0,se=[0,0];if(H){let ne=Ke(...H).applyMatrix4(Z).sub(u(a("head")).add(Ke(0,.07,.08))).applyQuaternion(h(f[0].parent).invert()),ye=Math.atan2(ne.x,ne.z),ie=Math.atan2(-ne.y,Math.hypot(ne.x,ne.z)),Se=bn.clamp;Ie=Se(ye*.8,-1.05,1.05),B=Se(ie*.74,-.4,.6),se=[Se(ye-Ie,-.4,.4),Se(ie-B,-.3,.3)]}f.forEach(ne=>ne.quaternion.setFromEuler(new cn((B+U)/4,Ie/4,W/4,"YXZ")));for(let ne of"LR")a("eye."+ne).quaternion.setFromEuler(new cn(se[1],se[0],0));p(L[0],M,Z,O),p(L[1],g,Z,O),o("blink",.1+.9*z),o("brow",k)},miss:g=>L[g].miss,hand:g=>L[g].holder},t}var ec=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),AE=i=>i*i*(3-2*i),yt=(i,e,t)=>AE(ec((i-e)/(t-e)));function It(i,e){let t=0;for(;t<e.length-1&&i>e[t+1][0];)t++;let[n,s]=e[t],[r,a]=e[Math.min(t+1,e.length-1)],o=r>n?yt(i,n,r):1;return Array.isArray(s)?s.map((c,I)=>c+(a[I]-c)*o):s+(a-s)*o}function ps(i){let e=i.length,t=[],n=[];for(let s=0;s<e-1;s++)t[s]=(i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]);for(let s=0;s<e;s++)n[s]=s===0||s===e-1||t[s-1]*t[s]<=0?0:2*t[s-1]*t[s]/(t[s-1]+t[s]);return s=>{if(s<=i[0][0])return i[0][1];if(s>=i[e-1][0])return i[e-1][1];let r=0;for(;s>i[r+1][0];)r++;let a=i[r+1][0]-i[r][0],o=(s-i[r][0])/a,c=o*o,I=c*o;return i[r][1]*(2*I-3*c+1)+n[r]*a*(I-2*c+o)+i[r+1][1]*(-2*I+3*c)+n[r+1]*a*(I-c)}}var Bt={x:-22,y:.3,z:-267,s:2.2},Di={printer:6.1,totem:8.1,pdv:10,wall:11.8},Rf=()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647},PE=()=>{let i=Rf();return si(1024,512,(e,t,n)=>{e.fillStyle="#b98f63",e.fillRect(0,0,t,n);for(let s=0;s<420;s++){let r=i()*n,a=3+i()*9;e.strokeStyle=`rgba(${i()>.5?"92,60,34":"222,184,138"},${.05+i()*.16})`,e.lineWidth=.6+i()*2.4,e.beginPath();for(let o=0;o<=t;o+=32)e.lineTo(o,r+Math.sin(o/170+r/60)*a);e.stroke()}})},GE=()=>{let i=Rf(),e=si(1024,1024,(t,n,s)=>{for(let r=0;r<2;r++)for(let a=0;a<2;a++){let o=196+i()*7;t.fillStyle=`rgb(${o},${o+3},${o})`,t.fillRect(r*512,a*512,512,512)}for(let r=0;r<5e3;r++)t.fillStyle=`rgba(${i()>.5?"255,255,255":"110,120,115"},${i()*.16})`,t.beginPath(),t.arc(i()*n,i()*s,i()*3,0,7),t.fill();t.strokeStyle="#a3ada7",t.lineWidth=4;for(let r of[0,512])t.strokeRect(r,-9,512,s+18),t.strokeRect(-9,r,n+18,512)});return e.wrapS=e.wrapT=$n,e.repeat.set(4,4),e},QE=(i,e)=>{let t=new un(1,1,4,14),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)+.5,a=n.getX(s),o=.085*Math.sin(Math.PI*Math.min(1,r*.93+.07))**.8;n.setXYZ(s,a*o*2,i*(r-e*r*r*.9),e*i*r*(.6+r)+Math.abs(a)*o*.9)}return t.computeVertexNormals(),t},Mf=Di.wall+1;function wf(i,e,t){let n=of(e),{add:s,rbox:r,std:a,mats:o,cylX:c}=n,I=new ut;I.position.set(Bt.x,Bt.y,Bt.z),I.scale.setScalar(Bt.s),i.add(I);let l=a("#ecf2ef",.95,{envMapIntensity:.08}),h=a("#0aa03f",.6,{envMapIntensity:.12}),u=a("#ffffff",.55,{envMapIntensity:.2,map:PE()}),d=a("#2c7a45",.55,{envMapIntensity:.25,side:Ut}),L=a("#3b2d22",1,{envMapIntensity:0}),E=new At({color:"#cfe8e2",transparent:!0,opacity:.16,roughness:.1}),p=9,m=7.6,y=2.5,T=(O,q,Ie,B,se,ne,ye,ie=.01,Se=I)=>s(Se,r(O,q,Ie,ie),ye,B,se,ne);T(p,.04,m,0,0,0,a("#ffffff",.45,{envMapIntensity:.22,map:GE()})),T(p,y,.14,0,y/2,-m/2,l),T(.14,y,m,-p/2,y/2,0,l),T(.14,y,m,p/2,y/2,0,l),T(p,.16,.015,0,.45,-m/2+.08,h);let x=new ut;I.add(x);for(let O of[-4.4,-1.1,1.1,4.4])T(.09,y,.09,O,y/2,m/2,o.dark,.01,x);for(let[O,q]of[[-2.75,3.2],[2.75,3.2]]){let Ie=T(q,y-.2,.03,O,y/2,m/2,E,.01,x);Ie.castShadow=!1}T(p,.22,.16,0,y-.05,m/2,h,.01,x);let F=new ut;I.add(F);for(let[O,q,Ie,B]of[[p,.14,0,-m/2+.008],[.14,m,-p/2+.008,0],[.14,m,p/2-.008,0]])s(F,new Ct(O,6,q),l,Ie,3,B).castShadow=!1;let v=new ut;v.position.set(-p/2-.1,y,0),I.add(v),s(v,new Ct(p+.2,.1,m+.2),l,p/2+.1,.06,0);for(let O of[-1,1])s(v,new Ct(p+.2,.22,.2),h,p/2+.1,.14,O*m/2);for(let O of[0,p])s(v,new Ct(.2,.22,m+.2),h,O+.1,.14,0);let f=new ut;I.add(f);for(let[O,q]of[[-2.1,1.24],[2.9,1.24]])T(q,.9,.6,O,.45,-1,l,.03,f),T(q+.08,.05,.68,O,.925,-1,u,.015,f),T(q,.06,.61,O,.12,-1,h,.01,f);for(let[O,q]of[[-4,-3.2],[4,-3.2],[-3.9,2.9]]){s(I,new hn(.2,.15,.4,28),l,O,.22,q),s(I,new hn(.185,.185,.01,28),L,O,.418,q);for(let Ie=0;Ie<26;Ie++){let B=s(I,QE(.62+.4*(Ie*7%10)/10,.1+Ie*.021),d,O,.42,q);B.rotation.y=Ie*2.4}}let g=uf(n);g.scale.setScalar(1.55),g.position.set(-2.3,.95,-.95),g.rotation.y=.3,I.add(g);let M=df(n);M.position.set(1.25,.02,.1),M.rotation.y=.3,M.scale.setScalar(1.05),I.add(M);let b=ff(n);b.scale.setScalar(1.25),b.position.set(3.05,.95,-.92),b.rotation.y=-.3,I.add(b);let w=pf(n);w.position.set(-.35,1.65,-m/2+.11),I.add(w);let N=new ut;I.add(N),s(N,r(.4,.2,.2,.03),h,0,.1,0),s(N,r(.41,.02,.21,.005),o.dark,0,.13,0),s(N,new as(.06,.012,10,24,Math.PI),o.dark,0,.2,0);let P=ph(n,t.tech),H=ph(n,t.client);I.add(P,H);let U=new ut;P.userData.hand(0).add(U),s(U,new hn(.014,.017,.09,16),o.teal,0,0,0),s(U,new hn(.004,.004,.12,10),o.steel,0,.1,0);let W=O=>{let q=new Ue;for(;O!==I;O=O.parent)O.updateMatrix(),q.premultiply(O.matrix);return q},z=(O,q,Ie,B)=>new G(q,Ie,B).applyMatrix4(W(O)).toArray(),k=(O,q,Ie,B)=>new G(q,Ie,B).transformDirection(W(O)).toArray(),$=(O,q,Ie=1)=>O.map((B,se)=>B+q[se]*Ie),Z={printer(O){P.position.set(-2.93,.02,-.76),P.rotation.y=1.2;let{lid:q}=g.userData,Ie=z(g,-.05,g.userData.roll.position.y+.066,0),B=k(g,1,-.12,0),se=k(g,0,-1,0),ne=[0,1,0],ye=[-2.58,.985,-.74],ie=z(q,-.06,.137,.16),Se=k(q,0,-1,0),ct=k(q,1,0,.15),Qe=z(g,0,.05,.24);return{right:{at:It(O,[[.5,Ie],[.72,$(Ie,[-.16,.1,.06])],[1.1,ye]]),fingers:It(O,[[.5,B],[1.1,[.8,-.05,-.6]]]),out:It(O,[[.5,.45],[1.1,2.2]]),palm:It(O,[[.5,se],[1.1,[0,-1,0]]]),grip:["cup","flat",yt(O,.5,.9)],on:O<.8?[z(g,0,g.userData.roll.position.y+.045,0),k(g,0,1,0)]:[[0,.951,0],ne]},left:{at:It(O,[[1.35,ie],[1.6,$(ie,[-.06,.05,0])],[1.85,$(ie,[-.03,0,.02])]]),fingers:ct,palm:Se,grip:["flat","cup",yt(O,1.3,1.6)*.5],on:[z(q,0,.1026,0),k(q,0,1,0)]},look:It(O,[[.35,Ie],[.75,ie],[1.1,ie],[1.4,Qe]]),lean:It(O,[[0,.35],[.45,.33],[1,.22],[1.7,.19]]),twist:It(O,[[.4,.22],[1,-.02]]),shift:It(O,[[.3,.02],[1.3,-.02]]),nod:Math.sin(yt(O,1.5,1.95)*Math.PI)*.1}},totem(O){P.position.set(.44,.02,.43),P.rotation.y=1.65;let{head:q}=M.userData,Ie=Math.sin(O*11)*.5*(1-yt(O,.6,.75)),B=k(q,.9,.4,-.2),se=z(q,-.385,-.12,0),ne=z(q,-.25,-.03,.0215),ye=k(q,.35,.1,-.93),ie=z(q,-.415,.13,0),Se=k(q,0,0,1);return{right:{at:It(O,[[.62,$(se,B,-.165)],[.8,$(se,B,-.23)],[1.25,[.52,.9,.78]]]),fingers:It(O,[[.7,B],[1.2,[.4,-.88,.1]]]),palm:It(O,[[.7,k(q,0,-Math.cos(Ie),-Math.sin(Ie)-.3)],[1.2,[-.2,-.2,-1]]]),grip:"pinch"},left:{at:It(O,[[.5,ie],[.7,z(q,-.46,.1,.13)],[.9,$(ne,Se,.07)],[1.03,ne],[1.14,ne],[1.28,$(ne,Se,.05)],[1.5,z(q,-.47,.1,.13)],[1.8,$(ie,[-.05,.03,0])]]),fingers:It(O,[[.55,k(q,.1,.9,-.4)],[.88,ye],[1.3,ye],[1.75,k(q,.3,.8,-.4)]]),palm:It(O,[[.55,k(q,1,0,0)],[.88,k(q,.1,-.8,-.4)],[1.3,k(q,.1,-.8,-.4)],[1.75,k(q,1,-.2,0)]]),grip:["flat","point",yt(O,.55,.85)*(1-yt(O,1.3,1.6))],out:It(O,[[.5,.45],[.9,1.2],[1.3,1.2],[1.7,.5]]),on:O<.6||O>1.6?[z(q,-.38,0,0),k(q,-1,0,0)]:void 0},look:It(O,[[.5,se],[.85,ne],[1.2,ne],[1.5,z(q,0,.05,0)]]),lean:It(O,[[.5,.19],[.95,.24],[1.2,.24],[1.8,.08]]),twist:It(O,[[.5,-.1],[.95,-.34],[1.2,-.34],[1.8,-.05]]),shift:It(O,[[.4,-.02],[1.2,.02]]),nod:Math.sin(yt(O,1.35,1.8)*Math.PI)*.1,tool:!0}},pdv(O){P.position.set(3.76,.02,-.76),P.rotation.y=-1.2;let{head:q}=b.userData,Ie=k(q,-.62,.1,-.78),B=k(q,.15,0,1),se=z(q,.1,.045,.0135),ne=z(q,.115,-.055,.0135),ye=(Se,ct)=>$(Se,B,ct),ie=Se=>({0:ye(se,.07),1:se,2:ye(se,.05),3:ne,4:ye(ne,.09)})[Se];return{left:{at:It(O,[[0,ie(0)],[.2,ie(0)],[.4,ie(1)],[.5,ie(1)],[.66,ie(2)],[.86,ie(3)],[.96,ie(3)],[1.15,ie(4)],[1.35,[3.4,1.12,-.66]],[1.65,[3.4,.985,-.76]]]),fingers:It(O,[[1.1,Ie],[1.6,[-.8,-.05,-.6]]]),palm:It(O,[[1.1,[-.3,-.9,.1]],[1.6,[0,-1,0]]]),grip:["point","flat",yt(O,1.05,1.5)],out:It(O,[[1.1,.6],[1.6,2.2]]),on:O>1.2?[[0,.951,0],[0,1,0]]:void 0},right:{at:[3.44,.985,-1.1],fingers:[-1,-.05,-.1],palm:[0,-1,0],grip:"flat",on:[[0,.951,0],[0,1,0]]},look:It(O,[[.5,se],[.8,ne],[1,ne],[1.35,z(b,0,.2,.08)]]),lean:It(O,[[.4,.25],[.6,.22],[.9,.24],[1.6,.12]]),twist:It(O,[[.9,-.36],[1.6,-.08]]),shift:It(O,[[.5,.02],[1.4,-.02]]),nod:Math.sin(yt(O,1.3,1.75)*Math.PI)*.1}},wall(O){P.position.set(-1.42,.02,-3.16),P.rotation.y=2.75;let q=Mf-Di.wall,Ie=[-.95,1.52,-3.6625],B=[.72,.12,-.68];return{right:{at:It(O,[[0,[-1.08,1.27,-3.44]],[q-.28,$(Ie,[-.05,-.02,.08])],[q-.02,Ie],[q+.16,Ie],[q+.4,$(Ie,[-.07,-.04,.12])],[q+1.1,[-1.2,.93,-3.3]]]),fingers:It(O,[[0,[.7,.2,-.5]],[q-.3,B],[q+.4,B],[q+1.1,[.1,-1,-.2]]]),palm:It(O,[[q+.4,[-.35,-.85,-.4]],[q+1.1,[-1,0,-.2]]]),grip:["point","relax",yt(O,q+.35,q+.8)]},look:It(O,[[0,[-.6,1.6,-3.66]],[q-.3,Ie],[q+.15,Ie],[q+.6,[-.35,1.72,-3.66]]]),lean:It(O,[[0,.02],[q,.08],[q+.8,-.01]]),twist:It(O,[[0,.05],[q,.2],[q+.9,.05]]),shift:It(O,[[q,-.025],[q+1.1,.03]]),nod:Math.sin(yt(O,q+1,q+1.6)*Math.PI)*.12}}};return{room:I,kit:n,tech:P,client:H,solids:[g,M,b,w,f,N],update(O){v.scale.x=Math.max(.001,1-yt(O,4.45,5.55)),v.visible=v.scale.x>.002;let q=Di,Ie=yt(O,q.printer-.1,q.printer+.42),B=yt(O,q.printer+.6,q.printer+1.1),se=ec((O-q.printer-1.2)/.6),ne=g.userData;ne.lid.rotation.x=-1.25*(1-B),ne.roll.position.set(0,.125+.07*(1-Ie),-.03),ne.label.userData.set(.21*se),ne.led.visible=B>=1,M.userData.screen.userData.on(O>q.totem+1.05),b.userData.screen.userData.on(O>q.pdv+.42),b.userData.receipt.userData.set(.2*ec((O-q.pdv-.92)/.55)),w.userData.screen.userData.on(O>Mf),F.visible=O>=q.printer,x.visible=!F.visible,H.visible=O<q.wall;let ye=Math.max(0,1-Math.abs((O+.6)%2.7-.12)/.09);H.position.set(-.55,.02,.7),H.rotation.y=-2.6,H.userData.pose({look:[-2.2,1.2,-.95],shift:Math.sin(O*.9)*.015,t:O});let ie=O<q.totem?"printer":O<q.pdv?"totem":O<q.wall?"pdv":"wall",Se=Z[ie](Math.max(0,O-q[ie]));P.userData.pose({...Se,lean:Se.lean+Math.sin(O*2.4)*.008,blink:ye,t:O}),U.visible=!!Se.tool,N.position.set(...{printer:[-1.72,.95,-1.08],totem:[.2,.02,1],pdv:[2.52,.95,-1.08],wall:[-2.5,.02,-2.6]}[ie]),N.rotation.y=.3}}}var mh=9*Math.PI/2,Lh=239+mh+13;function gh(i){if(i<=239)return{x:0,z:-i,turn:0};if(i<=239+mh){let e=(i-239)/9;return{x:-9+9*Math.cos(e),z:-239-9*Math.sin(e),turn:e}}return{x:-9-(i-239-mh),z:-248,turn:Math.PI/2}}var ai=i=>document.getElementById(i),Eh=ai("stage"),CE=ai("c"),Pf=15,Gf=matchMedia("(pointer: coarse)").matches&&!location.search.includes("capture"),noDof=Gf,Fi=new UI({canvas:CE,antialias:!0});Fi.setPixelRatio(Math.min(devicePixelRatio,1.5));Fi.debug.checkShaderErrors=!1;Fi.shadowMap.enabled=!0;Fi.shadowMap.type=1;var bi=new ts;bi.background=new Oe("#e3eae7");var Wt=new Nt(30,16/9,.4,2e3),Qf=new sa("#eef5ff","#8fabd4",2);bi.add(Qf);var wn=new cs("#fff2e2",1.7);wn.castShadow=!0;wn.shadow.mapSize.setScalar(2048);wn.shadow.bias=-4e-4;wn.shadow.normalBias=.03;bi.add(wn,wn.target);af(bi,{skipStore:!0});var Sh,pr=rf(Fi),_h=2.2;pr.scale.setScalar(_h);bi.add(pr);var mr=new JI(Fi,new qt(1,1,{type:kt,samples:4})),nc=new kI(bi,Wt,{focus:6,aperture:.003,maxblur:.006});mr.addPass(new jI(bi,Wt));mr.addPass(nc);mr.addPass(new WI);var ms=Math.log,tc=bn.degToRad,OE=ps([[0,0],[1.1,10],[2.3,62],[3.4,185],[4.3,Lh],[15,Lh]]),NE=ps([[0,ms(23)],[1.1,ms(25)],[2.3,ms(75)],[3.4,ms(140)],[4.2,ms(125)],[5.6,ms(30)],[6.2,ms(28)]]),HE=ps([[0,19],[1.1,24],[2.2,90],[4.2,90],[5.6,42],[6.2,40]]),zE=ps([[0,60],[1.1,70],[2.2,0],[15,0]]),qE=ps([[0,1.05],[1.1,1.05],[2.3,.75],[4.2,.8],[5.6,1.62],[6.2,1.6]]),UE=ps([[0,-32],[1.1,-32],[2.2,0],[15,0]]),xh=[{t:Di.printer,a:[[-2.52,1.25,-.95],2.6,11,26],b:[[-2.5,1.22,-.95],2.2,9,18],title:"Impressoras",p:{at:[-2.6,1.14,-.95],w:.74,el:[11,8],az:[16,8]}},{t:Di.totem,a:[[.95,.98,.1],3.9,13,36],b:[[.98,1.02,.1],3.4,17,24],title:"Totens de autoatendimento",p:{at:[.9,1.05,.1],w:.86,el:[11,13],az:[34,24]}},{t:Di.pdv,a:[[2.95,1.27,-1.05],2.65,12,-30],b:[[3.05,1.25,-1],2.4,14,-20],title:"PDVs",p:{at:[3.3,1.14,-.95],w:.76,el:[10,12],az:[-26,-18]}},{t:Di.wall,a:[[-.62,1.5,-3.4],3.6,4,14],b:[[-.55,1.56,-3.4],2.95,3,6],title:"Telas interativas",p:{at:[-.6,1.3,-3.4],w:1.16,el:[3,3],az:[8,3]}}],yh=new G,Af=(i,e,t)=>(yh.set(i,e,t).project(Wt),[(yh.x+1)/2*Ls,(1-yh.y)/2*gs]),Ls=1,gs=1,Ha=!1;function Cf(){Ls=Eh.clientWidth,gs=Eh.clientHeight,Fi.setSize(Ls,gs,!1),mr.setPixelRatio(Fi.getPixelRatio()),mr.setSize(Ls,gs),Wt.aspect=Ls/gs,Ha=Ls/gs<1,Wt.fov=Ha?42:30,Wt.updateProjectionMatrix(),Eh.classList.toggle("tall",Ha)}function vh(i){let e=OE(i),t=gh(e);pr.position.set(t.x,0,t.z),pr.rotation.y=t.turn,pr.userData.wheels.forEach(T=>T.rotation.x=-e/(.315*_h)),Sh.update(i);let n,s,r,a,o=0,c=xh.findLastIndex(T=>i>=T.t),I=xh[c];if(I){let T=xh[c+1]?.t??Pf,x=(i-I.t)/(T-I.t),F=(v,f)=>v+(f-v)*x;if(n=new G(...I.a[0].map((v,f)=>F(v,I.b[0][f]))).multiplyScalar(Bt.s).add(new G(Bt.x,Bt.y,Bt.z)),s=F(I.a[1],I.b[1])*Bt.s*Math.max(1,1.7/Wt.aspect),r=F(I.a[2],I.b[2]),a=F(I.a[3],I.b[3]),Ha){let v=I.p;n.set(...v.at).multiplyScalar(Bt.s).add(new G(Bt.x,Bt.y,Bt.z)),s=v.w*F(1.1,1)/(Math.tan(tc(21))*Math.min(Wt.aspect,.62))*Bt.s,r=F(...v.el),a=F(...v.az)}}else{let T=yt(i,4,5.5);n=new G(t.x,1.2,t.z).lerp(new G(Bt.x,1.8,Bt.z-1.5),T),s=Math.exp(NE(i)),r=HE(i),a=zE(i),o=(1-yt(i,1,2.2))*.11,Ha?(s*=qE(i)*.55/Math.min(Wt.aspect,.75),a+=UE(i)):s*=Math.max(1,1.7/Wt.aspect)}let l=tc(r),h=tc(a);Wt.up.set(-Math.sin(l)*Math.sin(h),Math.cos(l),-Math.sin(l)*Math.cos(h)),n.addScaledVector(Wt.up,o*2*s*Math.tan(tc(Wt.fov/2))),Wt.position.set(Math.cos(l)*Math.sin(h),Math.sin(l),Math.cos(l)*Math.cos(h)).multiplyScalar(s).add(n),Wt.lookAt(n),Wt.updateMatrixWorld();let u=I?9:Math.max(20,s*.62);wn.target.position.copy(n),I?wn.position.set(n.x+u*.75,n.y+u*.95,n.z+u*1.15):wn.position.set(n.x+u*.85,u*.8+u*.5*yt(i,4.2,5.6),n.z+u*.7),Object.assign(wn.shadow.camera,{left:-u*1.3,right:u*1.3,top:u*1.3,bottom:-u*1.3,near:.5,far:u*5}),wn.shadow.camera.updateProjectionMatrix();let d=yt(i,4.8,5.8);wn.intensity=1.7+.25*d,Qf.intensity=2-.55*d,I&&!noDof?(Object.assign(nc.uniforms.focus,{value:s}),nc.uniforms.aperture.value=.0032,nc.uniforms.maxblur.value=.006,mr.render()):Fi.render(bi,Wt);let L=yt(i,.9,1.5);ai("headline").style.opacity=1-L,ai("headline").style.transform=`translateY(${-L*gs*.12}px)`;let RO=yt(i,2,2.5)*(1-yt(i,4.2,4.7));let E=[];if(RO>0)for(let T=0;T<=60;T++){let x=gh(e-170+(170-1.95*_h)*T/60);E.push(Af(x.x,.9,x.z).join(","))}RO>0&&ai("done").setAttribute("points",E.join(" ")),ai("route").style.opacity=RO;let[p,m]=Af(Bt.x,6,Bt.z);Object.assign(ai("client").style,{left:p+"px",top:m+"px",opacity:yt(i,2.7,3.1)*(1-yt(i,4.25,4.6))});let y=I?.title?yt(i,I.t+.08,I.t+.35):0;ai("cap").style.opacity=y,ai("cap").style.transform=`translateX(${(y-1)*Ls*.02}px)`,I?.title&&(ai("capt").textContent=I.title)}Cf();var pausa=()=>new Promise(r=>window.requestIdleCallback?requestIdleCallback(()=>r(),{timeout:120}):setTimeout(r,16)),perto=()=>{let r=document.getElementById("track");return r&&r.getBoundingClientRect().top<innerHeight*.9},warm=async()=>{if(location.search.includes("capture"))return;Sh.update(0);await pausa();let ob=[];bi.traverse(o=>{o.material&&ob.push(o)});for(let rt of Gf?[null]:[null,mr.renderTarget1]){let vis=new Set,ps=[],t0=performance.now();for(let o of ob){let ks=[].concat(o.material).map(m=>m.uuid+(o.isSkinnedMesh?"s":"")+(o.receiveShadow?"r":"")+(o.geometry.morphAttributes.position?"m":""));if(ks.every(k=>vis.has(k)))continue;ks.forEach(k=>vis.add(k));let g=new ut;g.children=[o];Fi.setRenderTarget(rt);ps.push(Fi.compileAsync(g,Wt,bi));Fi.setRenderTarget(null);if(performance.now()-t0>10){await pausa();t0=performance.now()}}await Promise.all(ps)}let tx=new Set;bi.traverse(o=>{for(let m of[].concat(o.material||[]))for(let k in m)m[k]&&m[k].isTexture&&!m[k].isRenderTargetTexture&&m[k].image&&tx.add(m[k])});for(let t of tx){await pausa();Fi.initTexture(t)}for(let t of[0,3,5.2,Di.printer+.6,Di.totem+.6,Di.pdv+.6,Di.wall+.6]){if(perto())break;await pausa();vh(t)}};
var DE=()=>{if(new URLSearchParams(location.search).has("capture")){window.seek=vh,window.store=Sh,vh(0),window.ready=!0;return}addEventListener("resize",Cf);let q=0,z=-1,tg=0,run=0,kk=-1,T=document.getElementById("track"),M=document.getElementById("manut"),R=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Se os quadros demoram (placa de vídeo fraca), baixa a resolução e depois o desfoque; nunca sobe de volta. */
let last=0,slow=0,lv=0;const PR=Fi.getPixelRatio(),LV=[[PR,Gf],[Math.min(PR,1.2),Gf],[Math.min(PR,1),Gf],[Math.min(PR,1),!0],[Math.min(PR,.8),!0]];
const adapt=n=>{let d=n-last;if(last&&d<400){slow=Math.max(0,slow+(d>24?1:-.5));if(slow>=8&&lv<LV.length-1){do lv++;while(lv<LV.length-1&&LV[lv][0]===LV[lv-1][0]&&LV[lv][1]===LV[lv-1][1]);noDof=LV[lv][1];Fi.setPixelRatio(LV[lv][0]);Cf();slow=0;z=-1;n=0}}last=n};
const tick=n=>{run=0;let r=T.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight))),K=Math.min(1,Math.max(0,(p-.88)/.12));K=Math.round(K*K*(3-2*K)*1e3)/1e3;K!==kk&&(kk=K,M.style.setProperty("--k",K));tg=Math.min(1,p/.88);q+=(tg-q)*(R?1:.22);Math.abs(tg-q)<5e-4&&(q=tg);if(Math.abs(q-z)>1e-5){n&&adapt(n);vh((z=q)*Pf*.999)}else last=0;q!==tg?kick():last=0},kick=()=>{run||(run=requestAnimationFrame(tick))};addEventListener("scroll",kick,{passive:!0});addEventListener("resize",()=>{z=-1;kick()});tick()},VE=new Promise(i=>{pr.userData.onLogo=i});Promise.all([bf(),VE,document.fonts.ready]).then(([i])=>{Sh=wf(bi,Fi,i),warm().then(DE,DE)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
