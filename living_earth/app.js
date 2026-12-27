(()=>{var Yd=0,Ah=1,$d=2;var cs=1,Zd=2,tr=3,Fn=0,Ue=1,nn=2,hs=0,er=1,Eh=2,Rh=3,Ch=4,Jd=5;var us=100,Kd=101,Qd=102,jd=103,tf=104,ef=200,nf=201,sf=202,rf=203,Ph=204,Ih=205,af=206,of=207,lf=208,cf=209,hf=210,uf=211,df=212,ff=213,pf=214,Lo=0,Do=1,No=2,ks=3,Uo=4,Fo=5,Oo=6,Bo=7,gl=0,mf=1,gf=2,Rn=0,Lh=1,Dh=2,Nh=3,Uh=4,Fh=5,Oh=6,ds=7;var Bh=300,Ti=301,Vi=302,ma=303,ga=304,Ui=1e3,jn=1001,zo=1002,Ae=1003,xl=1004;var zh=1005;var pn=1006,xf=1007;var fs=1008;var vn=1009,kh=1010,Gh=1011,nr=1012,_l=1013,qn=1014,Cn=1015,Yn=1016,vl=1017,yl=1018,ps=1020,Vh=35902,Hh=35899,Wh=1021,Xh=1022,$n=1023,ti=1026,li=1027,Ml=1028,Sl=1029,Hi=1030,bl=1031;var Tl=1033,xa=33776,_a=33777,va=33778,ya=33779,wl=35840,Al=35841,El=35842,Rl=35843,Cl=36196,Pl=37492,Il=37496,Ll=37488,Dl=37489,Ma=37490,Nl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Gl=37814,Vl=37815,Hl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,$l=37821,Zl=36492,Jl=36494,Kl=36495,Ql=36283,jl=36284,Sa=36285,tc=36286;var Or=2300,ko=2301,Co=2302,fh=2303,ph=2400,mh=2401,gh=2402;var _f=3200;var ba=0,vf=1,wi="",Te="srgb",Br="srgb-linear",zr="linear",pe="srgb";var Po=7680;var yf=519,Mf=512,Sf=513,bf=514,qh=515,Tf=516,wf=517,Yh=518,$h=519,Af=35044,Zh=35048;var Jh="300 es",Nn=2e3,Gs=2001;function gm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var xm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xm.Float16Array=Float16Array);function _m(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ef(){let i=Vs("canvas");return i.style.display="block",i}var ld={},Hs=null;function Kh(...i){let t="THREE."+i.shift();Hs?Hs("log",t,...i):console.log(t,...i)}function Rf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Rf(i);let t="THREE."+i.shift();if(Hs)Hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=Rf(i);let t="THREE."+i.shift();if(Hs)Hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Un(...i){let t=i.join(" ");t in ld||(ld[t]=!0,Vt(...i))}function Cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Pf={[Lo]:Lo,[No]:Oo,[Uo]:Uo,[ks]:Fo,[Do]:Do,[Oo]:No,[Bo]:Bo,[Fo]:ks},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zc=Math.PI/180,Go=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function vm(i,t){return(i%t+t)%t}function kc(i,t,e){return(1-e)*i+e*t}function ec(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ym(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Mm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var su=class su{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};su.prototype.isVector2=!0;var ot=su,ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*_;m<0&&(d=-d,u=-u,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+d*o,c=c*g+u*o,h=h*g+p*o,f=f*g+_*o}else{l=l*g+d*o,c=c*g+u*o,h=h*g+p*o,f=f*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-o*u,t[e+2]=c*p+h*u+o*d-l*f,t[e+3]=h*p-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ru=class ru{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ru.prototype.isVector3=!0;var F=ru,Gc=new F,cd=new ni,au=class au{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],S=s[4],M=s[7],A=s[2],b=s[5],x=s[8];return r[0]=a*_+o*v+l*A,r[3]=a*m+o*S+l*b,r[6]=a*g+o*M+l*x,r[1]=c*_+h*v+f*A,r[4]=c*m+h*S+f*b,r[7]=c*g+h*M+f*x,r[2]=d*_+u*v+p*A,r[5]=d*m+u*S+p*b,r[8]=d*g+u*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,p=e*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};au.prototype.isMatrix3=!0;var Yt=au,Vc=new Yt,hd=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){let i={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Br]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}var oe=Sm();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,Vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=Vs("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bm=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hc(s[a].image)):r.push(Hc(s[a]))}else r=Hc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Tm=0,Wc=new F,tn=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=pn,a=fs,o=$n,l=vn,c=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ir(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Bh;tn.DEFAULT_ANISOTROPY=1;var ou=class ou{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(u+1)/2,A=(g+1)/2,b=(h+d)/4,x=(f+_)/4,T=(p+m)/4;return S>M&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=x/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ou.prototype.isVector4=!0;var ve=ou,Ho=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Ho{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ml=class ml{constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ml().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d+_*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d-_*o,e[4]=-a*f,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-_*f}else if(t.order==="XZY"){let d=a*l,u=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=a*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=o*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wm,t,Am)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ii.crossVectors(n,bn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ii.crossVectors(n,bn)),Ii.normalize(),Ja.crossVectors(bn,Ii),s[0]=Ii.x,s[4]=Ja.x,s[8]=bn.x,s[1]=Ii.y,s[5]=Ja.y,s[9]=bn.y,s[2]=Ii.z,s[6]=Ja.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],S=n[7],M=n[11],A=n[15],b=s[0],x=s[4],T=s[8],P=s[12],C=s[1],D=s[5],O=s[9],L=s[13],B=s[2],z=s[6],$=s[10],H=s[14],j=s[3],Y=s[7],W=s[11],tt=s[15];return r[0]=a*b+o*C+l*B+c*j,r[4]=a*x+o*D+l*z+c*Y,r[8]=a*T+o*O+l*$+c*W,r[12]=a*P+o*L+l*H+c*tt,r[1]=h*b+f*C+d*B+u*j,r[5]=h*x+f*D+d*z+u*Y,r[9]=h*T+f*O+d*$+u*W,r[13]=h*P+f*L+d*H+u*tt,r[2]=p*b+_*C+m*B+g*j,r[6]=p*x+_*D+m*z+g*Y,r[10]=p*T+_*O+m*$+g*W,r[14]=p*P+_*L+m*H+g*tt,r[3]=v*b+S*C+M*B+A*j,r[7]=v*x+S*D+M*z+A*Y,r[11]=v*T+S*O+M*$+A*W,r[15]=v*P+S*L+M*H+A*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*u-c*d,S=o*u-c*f,M=o*d-l*f,A=a*u-c*h,b=a*d-l*h,x=a*f-o*h;return e*(_*v-m*S+g*M)-n*(p*v-m*A+g*b)+s*(p*S-_*A+g*x)-r*(p*M-_*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*o-n*a,S=e*l-s*a,M=e*c-r*a,A=n*l-s*o,b=n*c-r*o,x=s*c-r*l,T=h*_-f*p,P=h*m-d*p,C=h*g-u*p,D=f*m-d*_,O=f*g-u*_,L=d*g-u*m,B=v*L-S*O+M*D+A*C-b*P+x*T;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return t[0]=(o*L-l*O+c*D)*z,t[1]=(s*O-n*L-r*D)*z,t[2]=(_*x-m*b+g*A)*z,t[3]=(d*b-f*x-u*A)*z,t[4]=(l*C-a*L-c*P)*z,t[5]=(e*L-s*C+r*P)*z,t[6]=(m*M-p*x-g*S)*z,t[7]=(h*x-d*M+u*S)*z,t[8]=(a*O-o*C+c*T)*z,t[9]=(n*C-e*O-r*T)*z,t[10]=(p*b-_*M+g*v)*z,t[11]=(f*M-h*b-u*v)*z,t[12]=(o*P-a*D-l*T)*z,t[13]=(e*D-n*P+s*T)*z,t[14]=(_*S-p*A-m*v)*z,t[15]=(h*A-f*S+d*v)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,p=r*f,_=a*h,m=a*f,g=o*f,v=l*c,S=l*h,M=l*f,A=n.x,b=n.y,x=n.z;return s[0]=(1-(_+g))*A,s[1]=(u+M)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(u-M)*b,s[5]=(1-(d+g))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(p+S)*x,s[9]=(m-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,h=1/o,f=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,e.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Nn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Gs)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Nn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Gs)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ml.prototype.isMatrix4=!0;var Qt=ml,ws=new F,kn=new Qt,wm=new F(0,0,0),Am=new F(1,1,1),Ii=new F,Ja=new F,bn=new F,dd=new Qt,fd=new ni,ii=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fd.setFromEuler(this),this.setFromQuaternion(fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Em=0,pd=new F,As=new ni,mi=new Qt,Ka=new F,Er=new F,Rm=new F,Cm=new ni,md=new F(1,0,0),gd=new F(0,1,0),xd=new F(0,0,1),_d={type:"added"},Pm={type:"removed"},Es={type:"childadded",child:null},Xc={type:"childremoved",child:null},qc=!0,Yc=!0,Xe=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new ii,n=new ni,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Yt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=qc,this.matrixWorldAutoUpdate=Yc,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(md,t)}rotateY(t){return this.rotateOnAxis(gd,t)}rotateZ(t){return this.rotateOnAxis(xd,t)}translateOnAxis(t,e){return pd.copy(t).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(md,t)}translateY(t){return this.translateOnAxis(gd,t)}translateZ(t){return this.translateOnAxis(xd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Er,Ka,this.up):mi.lookAt(Ka,Er,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(mi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_d),Es.child=t,this.dispatchEvent(Es),Es.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pm),Xc.child=t,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_d),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,Rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc=t}};Xe.DEFAULT_UP=new F(0,1,0);var fe=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function $c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=vm(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$c(a,r,t+1/3),this.g=$c(a,r,t),this.b=$c(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=If[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return oe.workingToColorSpace(Qe.copy(this),t),Math.round(ee(Qe.r*255,0,255))*65536+Math.round(ee(Qe.g*255,0,255))*256+Math.round(ee(Qe.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Te){oe.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(Qi),Gn.s===0&&(Gn.h=Qi.h),Qi.s===0&&(Qi.h=Gn.h);let n=kc(Gn.h,Qi.h,e),s=kc(Gn.s,Qi.s,e),r=kc(Gn.l,Qi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Ht;Ht.NAMES=If;var ss=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new F,gi=new F,Zc=new F,xi=new F,Rs=new F,Cs=new F,vd=new F,Jc=new F,Kc=new F,Qc=new F,jc=new ve,th=new ve,eh=new ve,Vr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),gi.subVectors(n,e),Zc.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(gi),l=Vn.dot(Zc),c=gi.dot(gi),h=gi.dot(Zc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return jc.setScalar(0),th.setScalar(0),eh.setScalar(0),jc.fromBufferAttribute(t,e),th.fromBufferAttribute(t,n),eh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jc,r.x),a.addScaledVector(th,r.y),a.addScaledVector(eh,r.z),a}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),gi.subVectors(t,e),Vn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Vn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,n),Cs.subVectors(r,n),Jc.subVectors(t,n);let l=Rs.dot(Jc),c=Cs.dot(Jc);if(l<=0&&c<=0)return e.copy(n);Kc.subVectors(t,s);let h=Rs.dot(Kc),f=Cs.dot(Kc);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Rs,a);Qc.subVectors(t,r);let u=Rs.dot(Qc),p=Cs.dot(Qc);if(p>=0&&u<=p)return e.copy(r);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Cs,o);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return vd.subVectors(r,s),o=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(vd,o);let g=1/(m+_+d);return a=_*g,o=d*g,e.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rr),ja.subVectors(this.max,Rr),Ps.subVectors(t.a,Rr),Is.subVectors(t.b,Rr),Ls.subVectors(t.c,Rr),!nh(Lm,Ps,Is,Ls,ja)))return!1;Li.subVectors(Is,Ps),Di.subVectors(Ls,Is),ji.subVectors(Ps,Ls);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ji.z,ji.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ji.z,0,-ji.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ji.y,ji.x,0];return nh(e,Ps,Is,Ls,ja)?(to.crossVectors(Li,Di),e=[to.x,to.y,to.z],nh(e,Ps,Is,Ls,ja)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new F,new F,new F,new F,new F,new F,new F,new F],Hn=new F,Qa=new si,Ps=new F,Is=new F,Ls=new F,Li=new F,Di=new F,ji=new F,Rr=new F,ja=new F,to=new F,ts=new F,Lm=[1,0,0,0,1,0,0,0,1];function nh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ne=new F,eo=new ot,Dm=0,Oe=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Af,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Qh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ym(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mm(t,this.array)}};var Hr=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wr=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nm=new si,Cr=new F,ih=new F,ri=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(ih)),this.expandByPoint(Cr.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Um=0,Dn=new Qt,sh=new Xe,Ds=new F,Tn=new si,Pr=new si,Kn=new F,no=new F,io=new F,Ce=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gm(t)?Wr:Hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,Tn.min),io.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(Tn.min,Pr.min),io.addVectors(Tn.max,Pr.max),Tn.expandByPoint(no),Tn.expandByPoint(io)):(Tn.expandByPoint(Pr.min),Tn.expandByPoint(Pr.max))}Tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kn.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),Kn.add(Ds)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new F,l[P]=new F;let h=new F,f=new F,d=new F,u=new ot,p=new ot,_=new ot,m=new F,g=new F;function v(P,C,D){c[P]=c[C]=c[D]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,D),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,D),f.sub(h),d.sub(h),p.sub(u),_.sub(u);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(O),o[P].add(m),o[C].add(m),o[D].add(m),l[P].add(g),l[C].add(g),l[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,C=S.length;P<C;++P){let D=S[P],O=D.start,L=D.count;for(let B=O,z=Math.min(t.count,O+L);B<z;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new F,A=new F,b=new F,x=new F;function T(P){b.fromBufferAttribute(s,P),x.copy(b);let C=o[P];M.copy(C),M.sub(b.multiplyScalar(b.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,C);let O=A.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,O)}for(let P=0,C=n.count;P<C;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[u++]}return new Oe(d,h,f)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rh=new F,Fm=new F,Om=new Yt,Wn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rh.subVectors(n,e).cross(Fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Om.getNormalMatrix(t),s=this.coplanarPoint(rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bm=0,Xn=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=er,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Ih,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var vi=new F,ah=new F,so=new F,ro=new F,qs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ah.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),l=-ro.dot(so),c=ro.lengthSq(),h=Math.abs(1-a*a),f,d,u,p;if(h>0)if(f=a*l-o,d=a*o-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let _=1/h;f*=_,d*=_,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ah).addScaledVector(so,d),u}intersectSphere(t,e){if(t.radius<0)return null;vi.subVectors(t.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),A=Math.abs(c),b=Math.abs(h),x,T,P,C,D,O,L,B,z,$,H,j;if(M>=A&&M>=b?(P=l,O=f,z=p,j=g,l>=0?(x=c,T=h,C=d,D=u,L=_,B=m,$=v,H=S):(x=h,T=c,C=u,D=d,L=m,B=_,$=S,H=v)):A>=b?(P=c,O=d,z=_,j=v,c>=0?(x=h,T=l,C=u,D=f,L=m,B=p,$=S,H=g):(x=l,T=h,C=f,D=u,L=p,B=m,$=g,H=S)):(P=h,O=u,z=m,j=S,h>=0?(x=l,T=c,C=f,D=d,L=p,B=_,$=g,H=v):(x=c,T=l,C=d,D=f,L=_,B=p,$=v,H=g)),P===0)return null;let Y=x/P,W=T/P,tt=1/P,rt=C-Y*O,At=D-W*O,X=L-Y*z,lt=B-W*z,mt=$-Y*j,It=H-W*j,Mt=mt*lt-It*X,Bt=rt*It-At*mt,Me=X*At-lt*rt;if(s){if(Mt<0||Bt<0||Me<0)return null}else if((Mt<0||Bt<0||Me<0)&&(Mt>0||Bt>0||Me>0))return null;let zt=Mt+Bt+Me;if(zt===0)return null;let te=tt*(Mt*O+Bt*z+Me*j);return(zt>0?te<0:te>0)?null:this.at(te/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yd=new Qt,es=new qs,ao=new ri,Md=new F,oo=new F,lo=new F,co=new F,Sd=new F,bd=new F,Td=new F,ho=new ot,uo=new ot,fo=new ot,oh=new ve,po=new ve,wd=new F,mo=new F,Lt=class extends Xe{constructor(t=new Ce,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){po.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(oh.fromBufferAttribute(a[c],e),o?po.addScaledVector(oh,f):po.addScaledVector(oh.sub(n),f))}n.add(po)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(ao.containsPoint(es.origin)===!1&&(es.intersectSphere(ao,Md)===null||es.origin.distanceToSquared(Md)>(t.far-t.near)**2))&&(yd.copy(r).invert(),es.copy(t.ray).applyMatrix4(yd),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,u.start),S=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,A=S;M<A;M+=3){let b=o.getX(M),x=o.getX(M+1),T=o.getX(M+2);s=go(this,g,t,n,c,h,f,b,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=go(this,a,t,n,c,h,f,v,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,A=S;M<A;M+=3){let b=M,x=M+1,T=M+2;s=go(this,g,t,n,c,h,f,b,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let v=m,S=m+1,M=m+2;s=go(this,a,t,n,c,h,f,v,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function zm(i,t,e,n,s,r,a,o){let l;if(t.side===Ue?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Fn,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,oo),i.getVertexAttribute("position",l,lo),i.getVertexAttribute("position",c,co);let h=zm(i,t,e,n,oo,lo,co,wd);if(h){let f=new F;Vr.getBarycoord(wd,oo,lo,co,f),s&&(i.getVertexAttribute("uv",o,ho),i.getVertexAttribute("uv",l,uo),i.getVertexAttribute("uv",c,fo),h.uv=new ot().addScaledVector(ho,f.x).addScaledVector(uo,f.y).addScaledVector(fo,f.z)),r&&(i.getVertexAttribute("uv1",o,ho),i.getVertexAttribute("uv1",l,uo),i.getVertexAttribute("uv1",c,fo),h.uv1=new ot().addScaledVector(ho,f.x).addScaledVector(uo,f.y).addScaledVector(fo,f.z)),a&&(i.getVertexAttribute("normal",o,Sd),i.getVertexAttribute("normal",l,bd),i.getVertexAttribute("normal",c,Td),h.normal=new F().addScaledVector(Sd,f.x).addScaledVector(bd,f.y).addScaledVector(Td,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Vr.getNormal(oo,lo,co,d.normal),h.face=d,h.barycoord=f}return h}var Xr=class extends tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ae,h=Ae,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new Qt,Ad=new Qt,xo=[],Ed=new si,km=new Qt,Ir=new Lt,Lr=new ri,Mi=class extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,km)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Ed.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Lr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Ad.multiplyMatrices(n,Ns),Ir.matrixWorld=Ad,Ir.raycast(t,xo);for(let a=0,o=xo.length;a<o;a++){let l=xo[a];l.instanceId=r,l.object=this,e.push(l)}xo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,Ml,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new ri,Gm=new ot(.5,.5),_o=new F,Fi=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,u-h,g-p,A-v).normalize(),s[1].setComponents(c+a,u+h,g+p,A+v).normalize(),s[2].setComponents(c+o,u+f,g+_,A+S).normalize(),s[3].setComponents(c-o,u-f,g-_,A-S).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,u-d,g-m,A-M).normalize();else if(s[4].setComponents(c-l,u-d,g-m,A-M).normalize(),e===Nn)s[5].setComponents(c+l,u+d,g+m,A+M).normalize();else if(e===Gs)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Gm.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_o.x=s.normal.x>0?t.max.x:t.min.x,_o.y=s.normal.y>0?t.max.y:t.min.y,_o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rd=new Qt,Xo=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(Rd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ys=class extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},qo=new F,Yo=new F,Cd=new Qt,Dr=new qs,vo=new ri,lh=new F,Pd=new F,Yr=class extends Xe{constructor(t=new Ce,e=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)qo.fromBufferAttribute(e,s-1),Yo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=qo.distanceTo(Yo);t.setAttribute("lineDistance",new me(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;Cd.copy(s).invert(),Dr.copy(t.ray).applyMatrix4(Cd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=u,m=p-1;_<m;_+=c){let g=h.getX(_),v=h.getX(_+1),S=yo(this,t,Dr,l,g,v,_);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(u),g=yo(this,t,Dr,l,_,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=u,m=p-1;_<m;_+=c){let g=yo(this,t,Dr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=yo(this,t,Dr,l,p-1,u,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(qo.fromBufferAttribute(o,s),Yo.fromBufferAttribute(o,r),e.distanceSqToSegment(qo,Yo,lh,Pd)>n)return;lh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(lh);if(!(c<t.near||c>t.far))return{distance:c,point:Pd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var $s=class extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Id=new Qt,xh=new qs,Mo=new ri,So=new F,$r=class extends Xe{constructor(t=new Ce,e=new $s){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;Id.copy(s).invert(),xh.copy(t.ray).applyMatrix4(Id);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=d,_=u;p<_;p++){let m=c.getX(p);So.fromBufferAttribute(f,m),Ld(So,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let p=d,_=u;p<_;p++)So.fromBufferAttribute(f,p),Ld(So,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ld(i,t,e,n,s,r,a){let o=xh.distanceSqToPoint(i);if(o<e){let l=new F;xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Zr=class extends tn{constructor(t=[],e=Ti,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ai=class extends tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends tn{constructor(t,e,n=qn,s,r,a,o=Ae,l=Ae,c,h=ti,f=1){if(h!==ti&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jr=class extends Si{constructor(t,e=qn,n=Ti,s,r,a=Ae,o=Ae,l,c=ti){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},en=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(f,2));function p(_,m,g,v,S,M,A,b,x,T,P){let C=M/x,D=A/T,O=M/2,L=A/2,B=b/2,z=x+1,$=T+1,H=0,j=0,Y=new F;for(let W=0;W<$;W++){let tt=W*D-L;for(let rt=0;rt<z;rt++){let At=rt*C-O;Y[_]=At*v,Y[m]=tt*S,Y[g]=B,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[g]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(rt/x),f.push(1-W/T),H+=1}}for(let W=0;W<T;W++)for(let tt=0;tt<x;tt++){let rt=d+tt+z*W,At=d+tt+z*(W+1),X=d+(tt+1)+z*(W+1),lt=d+(tt+1)+z*W;l.push(rt,At,lt),l.push(At,X,lt),j+=6}o.addGroup(u,j,P),u+=j,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Oi=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mn=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new me(f,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(u,2));function v(){let M=new F,A=new F,b=0,x=(e-t)/n;for(let T=0;T<=r;T++){let P=[],C=T/r,D=C*(e-t)+t;for(let O=0;O<=s;O++){let L=O/s,B=L*l+o,z=Math.sin(B),$=Math.cos(B);A.x=D*z,A.y=-C*n+m,A.z=D*$,f.push(A.x,A.y,A.z),M.set(z,x,$).normalize(),d.push(M.x,M.y,M.z),u.push(L,1-C),P.push(p++)}_.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let C=_[P][T],D=_[P+1][T],O=_[P+1][T+1],L=_[P][T+1];(t>0||P!==0)&&(h.push(C,D,L),b+=3),(e>0||P!==r-1)&&(h.push(D,O,L),b+=3)}c.addGroup(g,b,0),g+=b}function S(M){let A=p,b=new ot,x=new F,T=0,P=M===!0?t:e,C=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*C,0),d.push(0,C,0),u.push(.5,.5),p++;let D=p;for(let O=0;O<=s;O++){let B=O/s*l+o,z=Math.cos(B),$=Math.sin(B);x.x=P*$,x.y=m*C,x.z=P*z,f.push(x.x,x.y,x.z),d.push(0,C,0),b.x=z*.5+.5,b.y=$*.5*C+.5,u.push(b.x,b.y),p++}for(let O=0;O<s;O++){let L=A+O,B=D+O;M===!0?h.push(B,B+1,L):h.push(B+1,B,L),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qr=class i extends mn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$o=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new F,M=new F,A=new F;for(let b=0;b<e.length;b+=3)u(e[b+0],S),u(e[b+1],M),u(e[b+2],A),l(S,M,A,v)}function l(v,S,M,A){let b=A+1,x=[];for(let T=0;T<=b;T++){x[T]=[];let P=v.clone().lerp(M,T/b),C=S.clone().lerp(M,T/b),D=b-T;for(let O=0;O<=D;O++)O===0&&T===b?x[T][O]=P:x[T][O]=P.clone().lerp(C,O/D)}for(let T=0;T<b;T++)for(let P=0;P<2*(b-T)-1;P++){let C=Math.floor(P/2);P%2===0?(d(x[T][C+1]),d(x[T+1][C]),d(x[T][C])):(d(x[T][C+1]),d(x[T+1][C+1]),d(x[T+1][C]))}}function c(v){let S=new F;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new F;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=m(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;a.push(M,1-A)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],A=a[v+4],b=Math.max(S,M,A),x=Math.min(S,M,A);b>.9&&x<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,S){let M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function p(){let v=new F,S=new F,M=new F,A=new F,b=new ot,x=new ot,T=new ot;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),b.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),T.set(a[C+4],a[C+5]),A.copy(v).add(S).add(M).divideScalar(3);let D=m(A);_(b,C+0,v,D),_(x,C+2,S,D),_(T,C+4,M,D)}}function _(v,S,M,A){A<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Qt;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ee(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ee(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zs=class extends An{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zo=class extends Zs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Dd=new F,Nd=new F,ch=new jh,hh=new jh,uh=new jh,Jo=class extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nd.subVectors(s[0],s[1]).add(s[0]),c=Nd);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Dd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ch.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,_,m),hh.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,_,m),uh.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),hh.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),uh.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(ch.calc(l),hh.calc(l),uh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ud(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Vm(i,t){let e=1-i;return e*e*t}function Hm(i,t){return 2*(1-i)*i*t}function Wm(i,t){return i*i*t}function Ur(i,t,e,n){return Vm(i,t)+Hm(i,e)+Wm(i,n)}function Xm(i,t){let e=1-i;return e*e*e*t}function qm(i,t){let e=1-i;return 3*e*e*i*t}function Ym(i,t){return 3*(1-i)*i*i*t}function $m(i,t){return i*i*i*t}function Fr(i,t,e,n,s){return Xm(i,t)+qm(i,e)+Ym(i,n)+$m(i,s)}var jr=class extends An{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends An{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y),Fr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends An{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends An{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends An{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,s.x,r.x,a.x),Ur(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends An{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,s.x,r.x,a.x),Ur(t,s.y,r.y,a.y),Ur(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ud(o,l.x,c.x,h.x,f.x),Ud(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},_h=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:Jo,CubicBezierCurve:jr,CubicBezierCurve3:Ko,EllipseCurve:Zs,LineCurve:ta,LineCurve3:Qo,QuadraticBezierCurve:ea,QuadraticBezierCurve3:jo,SplineCurve:na}),tl=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _h[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new _h[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ia=class extends tl{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ta(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ea(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new jr(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new na(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Zs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bi=class extends ia{constructor(t){super(t),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ia().fromJSON(s))}return this}};function Zm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=tg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let d=e;d<s;d+=e){let u=i[d],p=i[d+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return sa(r,a,e,o,l,c,0),a}function Lf(i,t,e,n,s){let r;if(s===ug(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Fd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Fd(a/n|0,i[a],i[a+1],r);return r&&Js(r,r.next)&&(aa(r),r=r.next),r}function rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Js(e,e.next)||we(e.prev,e,e.next)===0)){if(aa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&rg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Km(i,n,s,r):Jm(i)){t.push(l.i,i.i,c.i),aa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Qm(rs(i),t),sa(i,t,e,n,s,r,2)):a===2&&jm(i,t,e,n,s,r):sa(rs(i),t,e,n,s,r,1);break}}}function Jm(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Nr(s,o,r,l,a,c,p.x,p.y)&&we(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Km(i,t,e,n){let s=i.prev,r=i,a=i.next;if(we(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),p=Math.min(h,f,d),_=Math.max(o,l,c),m=Math.max(h,f,d),g=vh(u,p,t,e,n),v=vh(_,m,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=g&&M&&M.z<=v;){if(S.x>=u&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Nr(o,h,l,f,c,d,S.x,S.y)&&we(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=u&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Nr(o,h,l,f,c,d,M.x,M.y)&&we(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=u&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Nr(o,h,l,f,c,d,S.x,S.y)&&we(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=u&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Nr(o,h,l,f,c,d,M.x,M.y)&&we(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Qm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Js(n,s)&&Nf(n,e,e.next,s)&&ra(n,s)&&ra(s,n)&&(t.push(n.i,e.i,s.i),aa(e),aa(e.next),e=i=s),e=e.next}while(e!==i);return rs(e)}function jm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lg(a,o)){let l=Uf(a,o);a=rs(a,a.next),l=rs(l,l.next),sa(a,t,e,n,s,r,0),sa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Lf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(og(c))}s.sort(eg);for(let r=0;r<s.length;r++)e=ng(s[r],e);return e}function eg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ng(i,t){let e=ig(i,t);if(!e)return t;let n=Uf(e,i);return rs(n,n.next),rs(e,e.next)}function ig(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Js(i,e))return e;do{if(Js(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Df(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ra(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&sg(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function sg(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function rg(i,t,e,n){let s=i;do s.z===0&&(s.z=vh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ag(s)}function ag(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function vh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function og(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Df(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Nr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Df(i,t,e,n,s,r,a,o)}function lg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cg(i,t)&&(ra(i,t)&&ra(t,i)&&hg(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||Js(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Js(i,t){return i.x===t.x&&i.y===t.y}function Nf(i,t,e,n){let s=To(we(i,t,e)),r=To(we(i,t,n)),a=To(we(e,n,i)),o=To(we(e,n,t));return!!(s!==r&&a!==o||s===0&&bo(i,e,t)||r===0&&bo(i,n,t)||a===0&&bo(e,i,n)||o===0&&bo(e,t,n))}function bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function To(i){return i>0?1:i<0?-1:0}function cg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ra(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function hg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uf(i,t){let e=yh(i.i,i.x,i.y),n=yh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fd(i,t,e,n){let s=yh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ug(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Mh=class{static triangulate(t,e,n=2){return Zm(t,e,n)}},is=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Od(t),Bd(n,t);let a=t.length;e.forEach(Od);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Bd(n,e[l]);let o=Mh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Od(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Bi=class i extends Ce{constructor(t=new bi([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:dg,S,M=!1,A,b,x,T;if(g){S=g.getSpacedPoints(h),M=!0,d=!1;let et=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,et),b=new F,x=new F,T=new F}d||(m=0,u=0,p=0,_=0);let P=o.extractPoints(c),C=P.shape,D=P.holes;!is.isClockWise(C)&&(C=C.reverse());for(let et=0,ft=D.length;et<ft;et++){let ht=D[et];is.isClockWise(ht)&&(D[et]=ht.reverse())}function L(et){let ht=10000000000000001e-36,Et=et[0];for(let vt=1;vt<=et.length;vt++){let $t=vt%et.length,Ut=et[$t],ne=Ut.x-Et.x,re=Ut.y-Et.y,he=ne*ne+re*re,U=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Et.x),Math.abs(Et.y)),Le=ht*U*U;if(he<=Le){et.splice($t,1),vt--;continue}Et=Ut}}L(C),D.forEach(L);let B=D.length,z=C;for(let et=0;et<B;et++){let ft=D[et];C=C.concat(ft)}function $(et,ft,ht){return ft||Gt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ft,ht)}let H=C.length;function j(et,ft,ht){let Et,vt,$t,Ut=et.x-ft.x,ne=et.y-ft.y,re=ht.x-et.x,he=ht.y-et.y,U=Ut*Ut+ne*ne,Le=Ut*he-ne*re;if(Math.abs(Le)>Number.EPSILON){let ie=Math.sqrt(U),ge=Math.sqrt(re*re+he*he),ut=ft.x-ne/ie,Ee=ft.y+Ut/ie,kt=ht.x-he/ge,qt=ht.y+re/ge,R=((kt-ut)*he-(qt-Ee)*re)/(Ut*he-ne*re);Et=ut+Ut*R-et.x,vt=Ee+ne*R-et.y;let y=Et*Et+vt*vt;if(y<=2)return new ot(Et,vt);$t=Math.sqrt(y/2)}else{let ie=!1;Ut>Number.EPSILON?re>Number.EPSILON&&(ie=!0):Ut<-Number.EPSILON?re<-Number.EPSILON&&(ie=!0):Math.sign(ne)===Math.sign(he)&&(ie=!0),ie?(Et=-ne,vt=Ut,$t=Math.sqrt(U)):(Et=Ut,vt=ne,$t=Math.sqrt(U/2))}return new ot(Et/$t,vt/$t)}let Y=[];for(let et=0,ft=z.length,ht=ft-1,Et=et+1;et<ft;et++,ht++,Et++)ht===ft&&(ht=0),Et===ft&&(Et=0),Y[et]=j(z[et],z[ht],z[Et]);let W=[],tt,rt=Y.concat();for(let et=0,ft=B;et<ft;et++){let ht=D[et];tt=[];for(let Et=0,vt=ht.length,$t=vt-1,Ut=Et+1;Et<vt;Et++,$t++,Ut++)$t===vt&&($t=0),Ut===vt&&(Ut=0),tt[Et]=j(ht[Et],ht[$t],ht[Ut]);W.push(tt),rt=rt.concat(tt)}let At;if(m===0)At=is.triangulateShape(z,D);else{let et=[],ft=[];for(let ht=0;ht<m;ht++){let Et=ht/m,vt=u*Math.cos(Et*Math.PI/2),$t=p*Math.sin(Et*Math.PI/2)+_;for(let Ut=0,ne=z.length;Ut<ne;Ut++){let re=$(z[Ut],Y[Ut],$t);Bt(re.x,re.y,-vt),Et===0&&et.push(re)}for(let Ut=0,ne=B;Ut<ne;Ut++){let re=D[Ut];tt=W[Ut];let he=[];for(let U=0,Le=re.length;U<Le;U++){let ie=$(re[U],tt[U],$t);Bt(ie.x,ie.y,-vt),Et===0&&he.push(ie)}Et===0&&ft.push(he)}}At=is.triangulateShape(et,ft)}let X=At.length,lt=p+_;for(let et=0;et<H;et++){let ft=d?$(C[et],rt[et],lt):C[et];M?(x.copy(A.normals[0]).multiplyScalar(ft.x),b.copy(A.binormals[0]).multiplyScalar(ft.y),T.copy(S[0]).add(x).add(b),Bt(T.x,T.y,T.z)):Bt(ft.x,ft.y,0)}for(let et=1;et<=h;et++)for(let ft=0;ft<H;ft++){let ht=d?$(C[ft],rt[ft],lt):C[ft];M?(x.copy(A.normals[et]).multiplyScalar(ht.x),b.copy(A.binormals[et]).multiplyScalar(ht.y),T.copy(S[et]).add(x).add(b),Bt(T.x,T.y,T.z)):Bt(ht.x,ht.y,f/h*et)}for(let et=m-1;et>=0;et--){let ft=et/m,ht=u*Math.cos(ft*Math.PI/2),Et=p*Math.sin(ft*Math.PI/2)+_;for(let vt=0,$t=z.length;vt<$t;vt++){let Ut=$(z[vt],Y[vt],Et);Bt(Ut.x,Ut.y,f+ht)}for(let vt=0,$t=D.length;vt<$t;vt++){let Ut=D[vt];tt=W[vt];for(let ne=0,re=Ut.length;ne<re;ne++){let he=$(Ut[ne],tt[ne],Et);M?Bt(he.x,he.y+S[h-1].y,S[h-1].x+ht):Bt(he.x,he.y,f+ht)}}}mt(),It();function mt(){let et=s.length/3;if(d){let ft=0,ht=H*ft;for(let Et=0;Et<X;Et++){let vt=At[Et];Me(vt[2]+ht,vt[1]+ht,vt[0]+ht)}ft=h+m*2,ht=H*ft;for(let Et=0;Et<X;Et++){let vt=At[Et];Me(vt[0]+ht,vt[1]+ht,vt[2]+ht)}}else{for(let ft=0;ft<X;ft++){let ht=At[ft];Me(ht[2],ht[1],ht[0])}for(let ft=0;ft<X;ft++){let ht=At[ft];Me(ht[0]+H*h,ht[1]+H*h,ht[2]+H*h)}}n.addGroup(et,s.length/3-et,0)}function It(){let et=s.length/3,ft=0;Mt(z,ft),ft+=z.length;for(let ht=0,Et=D.length;ht<Et;ht++){let vt=D[ht];Mt(vt,ft),ft+=vt.length}n.addGroup(et,s.length/3-et,1)}function Mt(et,ft){let ht=et.length;for(;--ht>=0;){let Et=ht,vt=ht-1;vt<0&&(vt=et.length-1);for(let $t=0,Ut=h+m*2;$t<Ut;$t++){let ne=H*$t,re=H*($t+1),he=ft+Et+ne,U=ft+vt+ne,Le=ft+vt+re,ie=ft+Et+re;zt(he,U,Le,ie)}}}function Bt(et,ft,ht){l.push(et),l.push(ft),l.push(ht)}function Me(et,ft,ht){te(et),te(ft),te(ht);let Et=s.length/3,vt=v.generateTopUV(n,s,Et-3,Et-2,Et-1);le(vt[0]),le(vt[1]),le(vt[2])}function zt(et,ft,ht,Et){te(et),te(ft),te(Et),te(ft),te(ht),te(Et);let vt=s.length/3,$t=v.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);le($t[0]),le($t[1]),le($t[3]),le($t[1]),le($t[2]),le($t[3])}function te(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function le(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _h[s.type]().fromJSON(s)),new i(n,t.options)}},dg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-f),new ot(d,1-p),new ot(_,1-g)]:[new ot(o,1-l),new ot(h,1-f),new ot(u,1-p),new ot(m,1-g)]}};function fg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var as=class i extends $o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ye=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let S=0;S<c;S++){let M=S*f-r;p.push(M,-v,0),_.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+c*g,M=v+c*(g+1),A=v+1+c*(g+1),b=v+1+c*g;u.push(S,M,b),u.push(M,A,b)}this.setIndex(u),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},oa=class i extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new F,p=new ot;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*a;u.x=f*Math.cos(g),u.y=f*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let v=g+m,S=v,M=v+n+1,A=v+n+2,b=v+1;o.push(S,M,b),o.push(M,A,b)}}this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var _n=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,d=new F,u=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,M=a+S*o,A=t*Math.cos(M),b=Math.sqrt(t*t-A*A),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let P=T/e,C=s+P*r;f.x=-b*Math.cos(C),f.y=A,f.z=b*Math.sin(C),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(P+x,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=h[g][v+1],M=h[g][v],A=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&u.push(S,M,b),(g!==n-1||l<Math.PI)&&u.push(M,A,b)}this.setIndex(u),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zd(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=ms(i[e]);for(let s in n)t[s]=n[s]}return t}function zd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Ff={clone:ms,merge:sn},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=pg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},el=class extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Be=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oi=class extends Be{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var la=class extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nl=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Us(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=t,o=2*e-n;break;case gh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:a=t,l=2*n-e;break;case gh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,S=(-1-u)*m+(1.5+u)*_+.5*p,M=u*m-u*_;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+v*a[c+A]+S*a[l+A]+M*a[f+A];return r}},rl=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},al=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ol=class extends zi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let d=o*2,u=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=u*d+p*2,v=f[g],S=f[g+1],M=t*d+p*2,A=h[M],b=h[M+1],x=_g(n,e,v,A,s);r[p]=Of(x,_,S,b,m)}return r}};function Of(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _g(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Of(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=xg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wo(t.settings)&&(n.settings={inTangents:Us(t.settings.inTangents,Array),outTangents:Us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break;case fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wo(this.settings)&&(kd(this.settings.inTangents,t),kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wo(this.settings)&&(Gd(this.settings.inTangents,t),Gd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_m(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[d+p]||_!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ko;var ki=class extends En{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Or;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="number";var hl=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ni.slerpFlat(r,0,a,c-o,a,c,l);return r}},ca=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends En{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Or;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="vector";var Io={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Vd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Vd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var dl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new dl,Ks=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fs=new WeakMap,fl=class extends Ks{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Io.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Fs.get(a);f===void 0&&(f=[],Fs.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Vs("img");function l(){h(),e&&e(this);let f=Fs.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}Fs.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Io.remove(`image:${t}`);let d=Fs.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onError&&p.onError(f)}Fs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Io.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var os=class extends Ks{constructor(t){super(t)}load(t,e,n,s){let r=new tn,a=new fl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Qs=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ha=class extends Qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dh=new Qt,Hd=new F,Wd=new F,ua=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hd),Wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ao=new F,Eo=new ni,Qn=new F,da=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ao,Eo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Eo,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ao,Eo,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Eo,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new F,Xd=new ot,qd=new ot,je=class extends da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Xd,qd),e.subVectors(qd,Xd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sh=class extends ua{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0}},ls=class extends Qs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fa=class extends da{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bh=class extends ua{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Os=-90,Bs=1,js=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Os,Bs,t,e);s.layers=this.layers,this.add(s);let r=new je(Os,Bs,t,e);r.layers=this.layers,this.add(r);let a=new je(Os,Bs,t,e);a.layers=this.layers,this.add(a);let o=new je(Os,Bs,t,e);o.layers=this.layers,this.add(o);let l=new je(Os,Bs,t,e);l.layers=this.layers,this.add(l);let c=new je(Os,Bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pl=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",vg=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",yg="[^"+eu.replace("\\.","")+"]",Mg=/((?:WC+[\/:])*)/.source.replace("WC",nu),Sg=/(WCOD+)?/.source.replace("WCOD",yg),bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),Tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),wg=new RegExp("^"+Mg+Sg+bg+Tg+"$"),Ag=["material","materials","bones","map"],Ro=["__proto__","constructor","prototype"],Th=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vg,"")}static parseTrackName(t){let e=wg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ro.includes(n)||Ro.includes(e.objectIndex)||Ro.includes(s)||Ro.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Th;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yy=new Float32Array(1);var lu=class lu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};lu.prototype.isMatrix2=!0;var wh=lu;function iu(i,t,e,n){let s=Eg(n);switch(e){case Wh:return i*t;case Ml:return i*t/s.components*s.byteLength;case Sl:return i*t/s.components*s.byteLength;case Hi:return i*t*2/s.components*s.byteLength;case bl:return i*t*2/s.components*s.byteLength;case Xh:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case Tl:return i*t*4/s.components*s.byteLength;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case Rl:return Math.max(i,16)*Math.max(t,8)/4;case wl:case El:return Math.max(i,8)*Math.max(t,8)/2;case Cl:case Pl:case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Il:case Ma:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zl:case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ql:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Eg(i){switch(i){case vn:case kh:return{byteLength:1,components:1};case nr:case Gh:case Yn:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case qn:case _l:case Cn:return{byteLength:4,components:1};case Vh:case Hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ap(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cg(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let _=d[u],m=d[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++u,d[u]=m)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){let m=d[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fg=`#ifdef USE_AOMAP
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
#endif`,Og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bg=`#ifdef USE_BATCHING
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
#endif`,zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hg=`#ifdef USE_IRIDESCENCE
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
#endif`,Wg=`#ifdef USE_BUMPMAP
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,t0=`vec3 transformedNormal = objectNormal;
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
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g0=`#ifdef USE_GRADIENTMAP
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
}`,x0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,M0=`#ifdef USE_ANISOTROPY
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A0=`PhysicalMaterial material;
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
#endif`,E0=`uniform sampler2D dfgLUT;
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
}`,R0=`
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H0=`#if defined( USE_MORPHCOLORS )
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
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`#ifdef USE_MORPHTARGETS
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
#endif`,q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,px=`float getShadowMask() {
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
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Px=`uniform sampler2D t2D;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform float backgroundBlurriness;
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`#include <common>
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
}`,Fx=`#if DEPTH_PACKING == 3200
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
}`,Ox=`#define DISTANCE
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
}`,Bx=`#define DISTANCE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`uniform float scale;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#define LAMBERT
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
}`,qx=`#define LAMBERT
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
}`,Yx=`#define MATCAP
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
}`,$x=`#define MATCAP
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
}`,Zx=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
}`,Kx=`#define PHONG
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
}`,Qx=`#define PHONG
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
}`,jx=`#define STANDARD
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
}`,t_=`#define STANDARD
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
}`,e_=`#define TOON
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
}`,n_=`#define TOON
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
}`,i_=`uniform float size;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,a_=`uniform vec3 color;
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
}`,o_=`uniform float rotation;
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
}`,l_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Pg,alphahash_pars_fragment:Ig,alphamap_fragment:Lg,alphamap_pars_fragment:Dg,alphatest_fragment:Ng,alphatest_pars_fragment:Ug,aomap_fragment:Fg,aomap_pars_fragment:Og,batching_pars_vertex:Bg,batching_vertex:zg,begin_vertex:kg,beginnormal_vertex:Gg,bsdfs:Vg,iridescence_fragment:Hg,bumpmap_pars_fragment:Wg,clipping_planes_fragment:Xg,clipping_planes_pars_fragment:qg,clipping_planes_pars_vertex:Yg,clipping_planes_vertex:$g,color_fragment:Zg,color_pars_fragment:Jg,color_pars_vertex:Kg,color_vertex:Qg,common:jg,defaultnormal_vertex:t0,displacementmap_pars_vertex:e0,displacementmap_vertex:n0,emissivemap_fragment:i0,emissivemap_pars_fragment:s0,colorspace_fragment:r0,colorspace_pars_fragment:a0,envmap_fragment:o0,envmap_common_pars_fragment:l0,envmap_pars_fragment:c0,envmap_pars_vertex:h0,envmap_physical_pars_fragment:M0,envmap_vertex:u0,fog_vertex:d0,fog_pars_vertex:f0,fog_fragment:p0,fog_pars_fragment:m0,gradientmap_pars_fragment:g0,lightmap_pars_fragment:x0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:v0,lights_pars_begin:y0,lights_toon_fragment:S0,lights_toon_pars_fragment:b0,lights_phong_fragment:T0,lights_phong_pars_fragment:w0,lights_physical_fragment:A0,lights_physical_pars_fragment:E0,lights_fragment_begin:R0,lights_fragment_maps:C0,lights_fragment_end:P0,lightprobes_pars_fragment:I0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:U0,map_fragment:F0,map_pars_fragment:O0,map_particle_fragment:B0,map_particle_pars_fragment:z0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:G0,morphinstance_vertex:V0,morphcolor_vertex:H0,morphnormal_vertex:W0,morphtarget_pars_vertex:X0,morphtarget_vertex:q0,normal_fragment_begin:Y0,normal_fragment_maps:$0,normal_pars_fragment:Z0,normal_pars_vertex:J0,normal_vertex:K0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:tx,clearcoat_pars_fragment:ex,iridescence_pars_fragment:nx,opaque_fragment:ix,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ax,dithering_fragment:ox,dithering_pars_fragment:lx,roughnessmap_fragment:cx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:ux,shadowmap_pars_vertex:dx,shadowmap_vertex:fx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:_x,specularmap_fragment:vx,specularmap_pars_fragment:yx,tonemapping_fragment:Mx,tonemapping_pars_fragment:Sx,transmission_fragment:bx,transmission_pars_fragment:Tx,uv_pars_fragment:wx,uv_pars_vertex:Ax,uv_vertex:Ex,worldpos_vertex:Rx,background_vert:Cx,background_frag:Px,backgroundCube_vert:Ix,backgroundCube_frag:Lx,cube_vert:Dx,cube_frag:Nx,depth_vert:Ux,depth_frag:Fx,distance_vert:Ox,distance_frag:Bx,equirect_vert:zx,equirect_frag:kx,linedashed_vert:Gx,linedashed_frag:Vx,meshbasic_vert:Hx,meshbasic_frag:Wx,meshlambert_vert:Xx,meshlambert_frag:qx,meshmatcap_vert:Yx,meshmatcap_frag:$x,meshnormal_vert:Zx,meshnormal_frag:Jx,meshphong_vert:Kx,meshphong_frag:Qx,meshphysical_vert:jx,meshphysical_frag:t_,meshtoon_vert:e_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:a_,sprite_vert:o_,sprite_frag:l_},Aa=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:hs});r.uniforms.tEquirect.value=e;let a=new Lt(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=pn),new js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},sc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new js(1,10,null),this._boxMesh=new Lt(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ti||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rc(i,t,e){return new Aa(i,{minFilter:fs,generateMipmaps:t,type:Yn,colorSpace:Br,depthBuffer:e})}function ar(i,t,e){return new Pe({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Ue,blending:hs,depthTest:!1,depthWrite:!1})}function zf(i){return ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kf(i){return ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var c_=256,Gf=256,h_=512,uu=class{constructor(t){this._cubeMapGenerator=new sc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ec(6/r),16),c_),o=Math.min(2*a,Gf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rc(a,!1,!1),n.texture.minFilter=pn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=u_());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ti||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ec(s),Gf),h_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function u_(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},hi={basic:{uniforms:sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:sn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:sn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:sn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:sn([Tt.points,Tt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:sn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:sn([Tt.common,Tt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:sn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:sn([Tt.sprite,Tt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:sn([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:sn([Tt.lights,Tt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};hi.physical={uniforms:sn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var nc={r:0,b:0,g:0},d_=new Qt,op=new Yt;op.set(-1,0,0,0,1,0,0,0,1);function f_(i,t,e,n,s,r){let a=new Ht(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,p=null;function _(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Ti||x===Vi||x===ma||x===ga)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=t.get(b)}return b}function m(A){let b=A.background,x=u.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(A,x));let T=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==T){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new uu(i)),x.renderTarget=p.fromTexture(b,T,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function g(A){let b=!1,x=_(A);x===null?S(a,o):x&&x.isColor&&(S(x,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Lt(new en(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:ms(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(d_.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(op),c.material.toneMapped=oe.getTransfer(x.colorSpace)!==pe,(h!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Lt(new Ye(2,2),new Pe({name:"BackgroundMaterial",uniforms:ms(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=oe.getTransfer(x.colorSpace)!==pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,b){A.getRGB(nc,tu(i)),e.buffers.color.setClear(nc.r,nc.g,nc.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:g,addToRenderList:v,dispose:M}}function p_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,O,L,B,z){let $=!1,H=f(D,B,L,O);r!==H&&(r=H,c(r.object)),$=u(D,B,L,z),$&&p(D,B,L,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(D,O,L,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,O,L,B){let z=B.wireframe===!0,$=n[O.id];$===void 0&&($={},n[O.id]=$);let H=D.isInstancedMesh===!0?D.id:0,j=$[H];j===void 0&&(j={},$[H]=j);let Y=j[L.id];Y===void 0&&(Y={},j[L.id]=Y);let W=Y[z];return W===void 0&&(W=d(l()),Y[z]=W),W}function d(D){let O=[],L=[],B=[];for(let z=0;z<e;z++)O[z]=0,L[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:B,object:D,attributes:{},index:null}}function u(D,O,L,B){let z=r.attributes,$=O.attributes,H=0,j=L.getAttributes();for(let Y in j)if(j[Y].location>=0){let tt=z[Y],rt=$[Y];if(rt===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor)),tt===void 0||tt.attribute!==rt||rt&&tt.data!==rt.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function p(D,O,L,B){let z={},$=O.attributes,H=0,j=L.getAttributes();for(let Y in j)if(j[Y].location>=0){let tt=$[Y];tt===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor));let rt={};rt.attribute=tt,tt&&tt.data&&(rt.data=tt.data),z[Y]=rt,H++}r.attributes=z,r.attributesNum=H,r.index=B}function _(){let D=r.newAttributes;for(let O=0,L=D.length;O<L;O++)D[O]=0}function m(D){g(D,0)}function g(D,O){let L=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;L[D]=1,B[D]===0&&(i.enableVertexAttribArray(D),B[D]=1),z[D]!==O&&(i.vertexAttribDivisor(D,O),z[D]=O)}function v(){let D=r.newAttributes,O=r.enabledAttributes;for(let L=0,B=O.length;L<B;L++)O[L]!==D[L]&&(i.disableVertexAttribArray(L),O[L]=0)}function S(D,O,L,B,z,$,H){H===!0?i.vertexAttribIPointer(D,O,L,z,$):i.vertexAttribPointer(D,O,L,B,z,$)}function M(D,O,L,B){_();let z=B.attributes,$=L.getAttributes(),H=O.defaultAttributeValues;for(let j in $){let Y=$[j];if(Y.location>=0){let W=z[j];if(W===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){let tt=W.normalized,rt=W.itemSize,At=t.get(W);if(At===void 0)continue;let X=At.buffer,lt=At.type,mt=At.bytesPerElement,It=lt===i.INT||lt===i.UNSIGNED_INT||W.gpuType===_l;if(W.isInterleavedBufferAttribute){let Mt=W.data,Bt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Me=W.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let zt=0;zt<Y.locationSize;zt++)g(Y.location+zt,Mt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let zt=0;zt<Y.locationSize;zt++)m(Y.location+zt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let zt=0;zt<Y.locationSize;zt++)S(Y.location+zt,rt/Y.locationSize,lt,tt,Bt*mt,(Me+rt/Y.locationSize*zt)*mt,It)}else{if(W.isInstancedBufferAttribute){for(let Mt=0;Mt<Y.locationSize;Mt++)g(Y.location+Mt,W.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Mt=0;Mt<Y.locationSize;Mt++)m(Y.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Mt=0;Mt<Y.locationSize;Mt++)S(Y.location+Mt,rt/Y.locationSize,lt,tt,rt*mt,rt/Y.locationSize*Mt*mt,It)}}else if(H!==void 0){let tt=H[j];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(Y.location,tt);break;case 3:i.vertexAttrib3fv(Y.location,tt);break;case 4:i.vertexAttrib4fv(Y.location,tt);break;default:i.vertexAttrib1fv(Y.location,tt)}}}}v()}function A(){P();for(let D in n){let O=n[D];for(let L in O){let B=O[L];for(let z in B){let $=B[z];for(let H in $)h($[H].object),delete $[H];delete B[z]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let L in O){let B=O[L];for(let z in B){let $=B[z];for(let H in $)h($[H].object),delete $[H];delete B[z]}}delete n[D.id]}function x(D){for(let O in n){let L=n[O];for(let B in L){let z=L[B];if(z[D.id]===void 0)continue;let $=z[D.id];for(let H in $)h($[H].object),delete $[H];delete z[D.id]}}}function T(D){for(let O in n){let L=n[O],B=D.isInstancedMesh===!0?D.id:0,z=L[B];if(z!==void 0){for(let $ in z){let H=z[$];for(let j in H)h(H[j].object),delete H[j];delete z[$]}delete L[B],Object.keys(L).length===0&&delete n[O]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function m_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==$n&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==vn&&x!==Cn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:b}}function x_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,M=g.clippingState||null;l.value=M,M=h(p,d,S,u);for(let A=0;A!==S;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=u+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=u;S!==_;++S,M+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Vf=256,__=3,v_=20,lp=256,cp=16,y_=3,M_=new F,S_=new Ht,rr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=M_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(S_));let m=new js(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vf,ec(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===Vi?this._setSize(t.image.length===0?Vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rc(t,!1,!1),n=Math.log2(t)-__;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=b_(),this._integrationMaterial=T_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-y_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(lp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=w_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function b_(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function T_(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function w_(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v_}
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
	`)}function A_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===ma||u===ga)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Aa(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===ma||u===ga,_=u===Ti||u===Vi;if(p||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new rr(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new rr(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,u){return u===ma?d.mapping=Ti:u===ga&&(d.mapping=Vi),d}function l(d){let u=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function E_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Un("WebGLRenderer: "+n+" extension not supported."),s}}}function R_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,S=m.count>=65535?Wr:Hr,M=new S(Math.ceil(v/3)*6,1),A=M.array;if(_!==null){let x=_.array;g=_.version;for(let T=0,P=0;T<v;T+=3){let C=x[T+0],D=x[T+1],O=x[T+2];A[P++]=C,A[P++]=D,A[P++]=D,A[P++]=O,A[P++]=O,A[P++]=C}}else{g=m.version;for(let x=0,T=0;x<v;x+=3){let P=x+0,C=x+1,D=x+2;A[T++]=P,A[T++]=C,A[T++]=C,A[T++]=D,A[T++]=D,A[T++]=P}}M.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function C_(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let _=0;for(let m=0;m<u;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function P_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I_(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*A*4*f),x=new kr(b,M,A,f);x.type=Cn,x.needsUpdate=!0;let T=S*4;for(let C=0;C<f;C++){let D=m[C],O=g[C],L=v[C],B=M*A*4*C;for(let z=0;z<D.count;z++){let $=z*T;u===!0&&(s.fromBufferAttribute(D,z),b[B+$+0]=s.x,b[B+$+1]=s.y,b[B+$+2]=s.z,b[B+$+3]=0),p===!0&&(s.fromBufferAttribute(O,z),b[B+$+4]=s.x,b[B+$+5]=s.y,b[B+$+6]=s.z,b[B+$+7]=0),_===!0&&(s.fromBufferAttribute(L,z),b[B+$+8]=s.x,b[B+$+9]=s.y,b[B+$+10]=s.z,b[B+$+11]=L.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new ot(M,A)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function L_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var D_={[Lh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[Uh]:"ACES_FILMIC_TONE_MAPPING",[Oh]:"AGX_TONE_MAPPING",[ds]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function N_(i,t,e,n,s,r){let a=new wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new me([0,2,0,0,2,0],2));let f=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Lt(h,f),u=new fa(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,S=[],M=!1,A=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let T=0;T<S.length;T++){let P=S[T];P.setSize&&P.setSize(b,x)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let x=a.width,T=a.height;S.length>0&&o===null&&(o=new wn(x,T,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(x,T,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Si(x,T),r===!0&&(c.format=li,c.type=ps)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<S.length;C++){let D=S[C];D.setSize&&D.setSize(x,T),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===Rn&&S.length===0)return!1;if(v=x,x!==null){let T=x.width,P=x.height;(a.width!==T||a.height!==P)&&this.setSize(T,P)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Rn,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),T=(x-A)/1e3;A=x;let P=a,C=o;for(let D=0;D<S.length;D++){let O=S[D];O.enabled!==!1&&(O.render(b,C,P,T),O.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,f.defines={},oe.getTransfer(p)===pe&&(f.defines.SRGB_TRANSFER="");let D=D_[_];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(v),b.render(d,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var hp=new tn,up=new Si(1,1),dp=new Jr(1),fp=new kr,pp=new Wo,mp=new Zr,Hf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oc(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function U_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),ke(e,n)}}function k_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),ke(e,n)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),ke(e,n)}}function V_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function q_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function lc(i){return i.version===0&&(i.compareFunction=$h,i.needsUpdate=!0),i}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lc(up):r=hp,e.setTexture2D(t||r,s)}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pp,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lc(dp):r=mp,e.setTextureCube(t||r,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fp,s)}function tv(i){switch(i){case 5126:return U_;case 35664:return F_;case 35665:return O_;case 35666:return B_;case 35674:return z_;case 35675:return k_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return H_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return Y_;case 36295:return $_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return j_}}function ev(i,t){i.uniform1fv(this.addr,t)}function nv(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function iv(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function sv(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function rv(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function av(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ov(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lv(i,t){i.uniform1iv(this.addr,t)}function cv(i,t){i.uniform2iv(this.addr,t)}function hv(i,t){i.uniform3iv(this.addr,t)}function uv(i,t){i.uniform4iv(this.addr,t)}function dv(i,t){i.uniform1uiv(this.addr,t)}function fv(i,t){i.uniform2uiv(this.addr,t)}function pv(i,t){i.uniform3uiv(this.addr,t)}function mv(i,t){i.uniform4uiv(this.addr,t)}function gv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=lc(up):a=hp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function xv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pp,r[a])}function _v(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=lc(dp):a=mp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function vv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fp,r[a])}function yv(i){switch(i){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return av;case 35676:return ov;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return dv;case 36294:return fv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return vv}}var du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tv(e.type)}},fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yv(e.type)}},pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function $f(i,t){i.seq.push(t),i.map[t.id]=t}function Mv(i,t,e){let n=i.name,s=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),a=cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$f(e,c===void 0?new du(o,i,t):new fu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new pu(o),$f(e,f)),e=f}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Mv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Sv=37297,bv=0;function Tv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jf=new Yt;function wv(i){oe._getMatrix(Jf,oe.workingColorSpace,i);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Tv(i.getShaderSource(t),o)}else return r}function Av(i,t){let e=wv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ev={[Lh]:"Linear",[Dh]:"Reinhard",[Nh]:"Cineon",[Uh]:"ACESFilmic",[Oh]:"AgX",[ds]:"Neutral",[Fh]:"Custom"};function Rv(i,t){let e=Ev[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ic=new F;function Cv(){oe.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function Iv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function wa(i){return i!==""}function Qf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(i){return i.replace(Dv,Nv)}function Nv(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mu(e)}var Uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(i){return i.replace(Uv,Fv)}function Fv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ep(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ov={[cs]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function Bv(i){return Ov[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zv={[Vi]:"ENVMAP_MODE_REFRACTION"};function kv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[gl]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function Vv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gv[i.combine]||"ENVMAP_BLENDING_NONE"}function Hv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Bv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kv(e),f=Vv(e),d=Pv(e),u=Iv(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(wa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(wa).join(`
`),m.length>0&&(m+=`
`)):(_=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),m=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Rn?Rv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Av("linearToOutputTexel",e.outputColorSpace),Cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wa).join(`
`)),a=mu(a),a=Qf(a,e),a=jf(a,e),o=mu(o),o=Qf(o,e),o=jf(o,e),a=tp(a),o=tp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,S=g+m+o,M=Zf(s,s.VERTEX_SHADER,v),A=Zf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(A)||"",B=D.trim(),z=O.trim(),$=L.trim(),H=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,A);else{let Y=Kf(s,M,"vertex"),W=Kf(s,A,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+Y+`
`+W)}else B!==""?Vt("WebGLProgram: Program Info Log:",B):(z===""||$==="")&&(j=!1);j&&(C.diagnostics={runnable:H,programLog:B,vertexShader:{log:z,prefix:_},fragmentShader:{log:$,prefix:m}})}s.deleteShader(M),s.deleteShader(A),x=new sr(s,p),T=Lv(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Sv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var Wv=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xu(t),e.set(t,n)),n}},xu=class{constructor(t){this.id=Wv++,this.code=t,this.usedTimes=0}};function Xv(i){return i===Hi||i===Ma||i===Sa}function qv(i,t,e,n,s,r){let a=new Gr,o=new gu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,T,P,C,D,O){let L=C.fog,B=D.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||z,$),j=d[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let W=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,tt=W!==void 0?W.length:0,rt=0;B.morphAttributes.position!==void 0&&(rt=1),B.morphAttributes.normal!==void 0&&(rt=2),B.morphAttributes.color!==void 0&&(rt=3);let At,X,lt,mt;if(j){let bt=hi[j];At=bt.vertexShader,X=bt.fragmentShader}else{At=x.vertexShader,X=x.fragmentShader;let bt=o.getVertexShaderStage(x),Kt=o.getFragmentShaderStage(x);o.update(x,bt,Kt),lt=bt.id,mt=Kt.id}let It=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Bt=D.isInstancedMesh===!0,Me=D.isBatchedMesh===!0,zt=!!x.map,te=!!x.matcap,le=!!H,et=le&&H.isPMREMTexture===!0,ft=!!x.aoMap,ht=!!x.lightMap,Et=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,$t=!!x.displacementMap,Ut=!!x.emissiveMap,ne=!!x.metalnessMap,re=!!x.roughnessMap,he=x.anisotropy>0,U=x.clearcoat>0,Le=x.diffuseRoughness>0,ie=x.dispersion>0,ge=x.retroreflectivity>0,ut=x.iridescence>0,Ee=x.sheen>0,kt=x.transmission>0,qt=he&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,k=U&&!!x.clearcoatRoughnessMap,nt=Le&&!!x.diffuseRoughnessMap,Q=ut&&!!x.iridescenceMap,dt=ut&&!!x.iridescenceThicknessMap,gt=Ee&&!!x.sheenColorMap,J=Ee&&!!x.sheenRoughnessMap,K=!!x.specularMap,pt=!!x.specularColorMap,Rt=!!x.specularIntensityMap,I=kt&&!!x.transmissionMap,Z=kt&&!!x.thicknessMap,it=!!x.gradientMap,at=!!x.alphaMap,yt=x.alphaTest>0,St=!!x.alphaHash,Wt=!!x.extensions,st=Rn;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(st=i.toneMapping);let Zt=et?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Nt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:At,fragmentShader:X,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:Me,batchingColor:Me&&D._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&D.instanceColor!==null,instancingMorph:Bt&&D.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:te,envMap:le,envMapMode:le&&H.mapping,envMapPMREM:et,envMapMaxLod:et?Zt.length-1:null,envMapSize:et?Zt[0].width:null,aoMap:ft,lightMap:ht,bumpMap:Et,normalMap:vt,displacementMap:$t,emissiveMap:Ut,normalMapObjectSpace:vt&&x.normalMapType===vf,normalMapTangentSpace:vt&&x.normalMapType===ba,packedNormalMap:vt&&x.normalMapType===ba&&Xv(x.normalMap.format),metalnessMap:ne,roughnessMap:re,anisotropy:he,anisotropyMap:qt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:Le,diffuseRoughnessMap:nt,dispersion:ie,retroreflection:ge,iridescence:ut,iridescenceMap:Q,iridescenceThicknessMap:dt,sheen:Ee,sheenColorMap:gt,sheenRoughnessMap:J,specularMap:K,specularColorMap:pt,specularIntensityMap:Rt,transmission:kt,transmissionMap:I,thicknessMap:Z,gradientMap:it,opaque:x.transparent===!1&&x.blending===er&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:yt,alphaHash:St,combine:x.combine,mapUv:zt&&u(x.map.channel),aoMapUv:ft&&u(x.aoMap.channel),lightMapUv:ht&&u(x.lightMap.channel),bumpMapUv:Et&&u(x.bumpMap.channel),normalMapUv:vt&&u(x.normalMap.channel),displacementMapUv:$t&&u(x.displacementMap.channel),emissiveMapUv:Ut&&u(x.emissiveMap.channel),metalnessMapUv:ne&&u(x.metalnessMap.channel),roughnessMapUv:re&&u(x.roughnessMap.channel),anisotropyMapUv:qt&&u(x.anisotropyMap.channel),clearcoatMapUv:R&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(x.sheenRoughnessMap.channel),specularMapUv:K&&u(x.specularMap.channel),specularColorMapUv:pt&&u(x.specularColorMap.channel),specularIntensityMapUv:Rt&&u(x.specularIntensityMap.channel),transmissionMapUv:I&&u(x.transmissionMap.channel),thicknessMapUv:Z&&u(x.thicknessMap.channel),alphaMapUv:at&&u(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(vt||he),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(zt||at),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:rt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&oe.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:Ut&&x.emissiveMap.isVideoTexture===!0&&oe.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===nn,flipSided:x.side===Ue,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&x.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(T,x),g(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function g(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let T=d[x.type],P;if(T){let C=hi[T];P=Ff.clone(C.uniforms)}else P=x.uniforms;return P}function S(x,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new Hv(i,T,x,s),c.push(P),h.set(T,P)),P}function M(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:b}}function Yv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function np(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ip(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,p,_,m,g){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:u,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[t]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,u,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(d,u,p,_,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,u,p,_,m,g){let v=o(d,u,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,u){e.length>1&&e.sort(d||$v),n.length>1&&n.sort(u||np),s.length>1&&s.sort(u||np)}function f(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Zv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ip,i.set(n,[a])):s>=r.length?(a=new ip,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ht};break;case"SpotLight":e={position:new F,direction:new F,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Kv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qv=0;function jv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ty(i){let t=new Jv,e=Kv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Qt,a=new Qt;function o(c){let h=0,f=0,d=0,u=0,p=0,_=0,m=0,g=0,v=0,S=0,M=0,A=0,b=0,x=0,T=0,P=0;c.sort(jv);for(let D=0,O=c.length;D<O;D++){let L=c[D],B=L.color,z=L.intensity,$=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Hi?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*z,f+=B.g*z,d+=B.b*z;else if(L.isSunLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,W=e.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=H;let tt=Y.getViewportCount();for(let rt=0;rt<tt;rt++)n.sunShadowMatrix[_+rt]=Y.getMatrix(rt),n.sunShadowCascade[_+rt]=Y._cascadeData[rt];_+=tt,p++}n.sun[u]=j,u++}else if(L.isDirectionalLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,W=e.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=L.shadow.matrix,A++}n.directional[m]=j,m++}else if(L.isSpotLight){let j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(B).multiplyScalar(z),j.distance=$,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[v]=j;let Y=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,Y.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[v]=Y.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=H,x++}v++}else if(L.isRectAreaLight){let j=t.get(L);j.color.copy(B).multiplyScalar(z),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=j,S++}else if(L.isPointLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let Y=L.shadow,W=e.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=j,g++}else if(L.isHemisphereLight){let j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(z),j.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[M]=j,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.sunLength!==u||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==T)&&(n.sun.length=u,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-P,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=P,C.sunLength=u,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=T,n.version=Qv++)}function l(c,h){let f=0,d=0,u=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(M.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let A=n.point[u];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function sp(i){let t=new ty(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ey(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new sp(i),t.set(s,[o])):r>=a.length?(o=new sp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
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
}`,sy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ry=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],rp=new Qt,Ta=new F,hu=new F;function ay(i,t,e){let n=new Fi,s=new ot,r=new ot,a=new ve,o=new nl,l=new il,c={},h=e.maxTextureSize,f={[Fn]:Ue,[Ue]:Fn,[nn]:nn},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Lt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let g=this.type;this.render=function(b,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Zd&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cs);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(hs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=b.length;B<z;B++){let $=b[B],H=$.shadow;if(H===void 0){Vt("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();s.multiply(j),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,H.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===tr){if($.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new wn(s.x,s.y,{format:Hi,type:Yn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new Si(s.x,s.y,Cn),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=ti,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ae,H.map.depthTexture.magFilter=Ae}else $.isPointLight?(H.map=new Aa(s.x),H.map.depthTexture=new Jr(s.x,qn)):(H.map=new wn(s.x,s.y),H.map.depthTexture=new Si(s.x,s.y,qn)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=ti,this.type===cs?(H.map.depthTexture.compareFunction=Y?Yh:qh,H.map.depthTexture.minFilter=pn,H.map.depthTexture.magFilter=pn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ae,H.map.depthTexture.magFilter=Ae);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let W=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,T);let tt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let rt=0;rt<W;rt++){let At=H.getCamera(rt);if($.isPointLight){let X=H.camera,lt=H.matrix,mt=$.distance||X.far;mt!==X.far&&(X.far=mt,X.updateProjectionMatrix()),Ta.setFromMatrixPosition($.matrixWorld),X.position.copy(Ta),hu.copy(X.position),hu.add(sy[rt]),X.up.copy(ry[rt]),X.lookAt(hu),X.updateMatrixWorld(),lt.makeTranslation(-Ta.x,-Ta.y,-Ta.z),rp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),H._frustum.setFromProjectionMatrix(rp,X.coordinateSystem,X.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,rt),i.clear();else{rt===0&&(i.setRenderTarget(H.map),i.clear());let X=H.getViewport(rt);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),O.viewport(a)}n=H.getFrustum(rt),M(x,T,At,$,tt,this.type)}H.isPointLightShadow!==!0&&this.type===tr&&v(H,T),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,C,D)};function v(b,x){let T=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new wn(s.x,s.y,{format:Hi,type:Yn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,T,d,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,T,u,_,null)}function S(b,x,T,P){let C=null,D=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)C=D;else if(C=T.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=C.uuid,L=x.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let z=B[L];z===void 0&&(z=C.clone(),B[L]=z,x.addEventListener("dispose",A)),C=z}if(C.visible=x.visible,C.wireframe=x.wireframe,P===tr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=T}return C}function M(b,x,T,P,C,D){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===tr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let B=t.update(b),z=b.material;if(Array.isArray(z)){let $=B.groups;for(let H=0,j=$.length;H<j;H++){let Y=$[H],W=z[Y.materialIndex];if(W&&W.visible){let tt=S(b,W,P,D);b.onBeforeShadow(i,b,x,T,B,tt,Y),i.renderBufferDirect(T,null,B,tt,b,Y),b.onAfterShadow(i,b,x,T,B,tt,Y)}}}else if(z.visible){let $=S(b,z,P,D);b.onBeforeShadow(i,b,x,T,B,$,null),i.renderBufferDirect(T,null,B,$,b,null),b.onAfterShadow(i,b,x,T,B,$,null)}}let L=b.children;for(let B=0,z=L.length;B<z;B++)M(L[B],x,T,P,C,D)}function A(b){b.target.removeEventListener("dispose",A);for(let T in c){let P=c[T],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function oy(i,t){function e(){let I=!1,Z=new ve,it=null,at=new ve(0,0,0,0);return{setMask:function(yt){it!==yt&&!I&&(i.colorMask(yt,yt,yt,yt),it=yt)},setLocked:function(yt){I=yt},setClear:function(yt,St,Wt,st,Zt){Zt===!0&&(yt*=st,St*=st,Wt*=st),Z.set(yt,St,Wt,st),at.equals(Z)===!1&&(i.clearColor(yt,St,Wt,st),at.copy(Z))},reset:function(){I=!1,it=null,at.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,it=null,at=null,yt=null;return{setReversed:function(St){if(Z!==St){let Wt=t.get("EXT_clip_control");St?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Z=St;let st=yt;yt=null,this.setClear(st)}},getReversed:function(){return Z},setTest:function(St){St?Mt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(St){it!==St&&!I&&(i.depthMask(St),it=St)},setFunc:function(St){if(Z&&(St=Pf[St]),at!==St){switch(St){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=St}},setLocked:function(St){I=St},setClear:function(St){yt!==St&&(yt=St,Z&&(St=1-St),i.clearDepth(St))},reset:function(){I=!1,it=null,at=null,yt=null,Z=!1}}}function s(){let I=!1,Z=null,it=null,at=null,yt=null,St=null,Wt=null,st=null,Zt=null;return{setTest:function(Nt){I||(Nt?Mt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Nt){Z!==Nt&&!I&&(i.stencilMask(Nt),Z=Nt)},setFunc:function(Nt,bt,Kt){(it!==Nt||at!==bt||yt!==Kt)&&(i.stencilFunc(Nt,bt,Kt),it=Nt,at=bt,yt=Kt)},setOp:function(Nt,bt,Kt){(St!==Nt||Wt!==bt||st!==Kt)&&(i.stencilOp(Nt,bt,Kt),St=Nt,Wt=bt,st=Kt)},setLocked:function(Nt){I=Nt},setClear:function(Nt){Zt!==Nt&&(i.clearStencil(Nt),Zt=Nt)},reset:function(){I=!1,Z=null,it=null,at=null,yt=null,St=null,Wt=null,st=null,Zt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],_=null,m=!1,g=null,v=null,S=null,M=null,A=null,b=null,x=null,T=new Ht(0,0,0),P=0,C=!1,D=null,O=null,L=null,B=null,z=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=j>=2);let W=null,tt={},rt=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),X=new ve().fromArray(rt),lt=new ve().fromArray(At);function mt(I,Z,it,at){let yt=new Uint8Array(4),St=i.createTexture();i.bindTexture(I,St),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<it;Wt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(Z+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return St}let It={};It[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(ks),vt(!1),$t(Ah),Mt(i.CULL_FACE),ht(hs);function Mt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Bt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Me(I,Z){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[I]===Z?!1:(i.bindFramebuffer(I,Z),d[I]=Z,!0)}function zt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function te(I,Z){let it=p,at=!1;if(I){it=u.get(Z),it===void 0&&(it=[],u.set(Z,it));let yt=I.textures;if(it.length!==yt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Wt=yt.length;St<Wt;St++)it[St]=i.COLOR_ATTACHMENT0+St;it.length=yt.length,at=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,at=!0);at&&i.drawBuffers(it)}function le(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let et={[us]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};et[jd]=i.MIN,et[tf]=i.MAX;let ft={[ef]:i.ZERO,[nf]:i.ONE,[sf]:i.SRC_COLOR,[Ph]:i.SRC_ALPHA,[hf]:i.SRC_ALPHA_SATURATE,[lf]:i.DST_COLOR,[af]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[Ih]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[pf]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(I,Z,it,at,yt,St,Wt,st,Zt,Nt){if(I===hs){m===!0&&(Bt(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),I!==Jd){if(I!==g||Nt!==C){if((v!==us||A!==us)&&(i.blendEquation(i.FUNC_ADD),v=us,A=us),Nt)switch(I){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eh:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",I);break}else switch(I){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",I);break}S=null,M=null,b=null,x=null,T.set(0,0,0),P=0,g=I,C=Nt}return}yt=yt||Z,St=St||it,Wt=Wt||at,(Z!==v||yt!==A)&&(i.blendEquationSeparate(et[Z],et[yt]),v=Z,A=yt),(it!==S||at!==M||St!==b||Wt!==x)&&(i.blendFuncSeparate(ft[it],ft[at],ft[St],ft[Wt]),S=it,M=at,b=St,x=Wt),(st.equals(T)===!1||Zt!==P)&&(i.blendColor(st.r,st.g,st.b,Zt),T.copy(st),P=Zt),g=I,C=!1}function Et(I,Z){I.side===nn?Bt(i.CULL_FACE):Mt(i.CULL_FACE);let it=I.side===Ue;Z&&(it=!it),vt(it),I.blending===er&&I.transparent===!1?ht(hs):ht(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let at=I.stencilWrite;o.setTest(at),at&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ne(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function $t(I){I!==Yd?(Mt(i.CULL_FACE),I!==O&&(I===Ah?i.cullFace(i.BACK):I===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),O=I}function Ut(I){I!==L&&(H&&i.lineWidth(I),L=I)}function ne(I,Z,it){I?(Mt(i.POLYGON_OFFSET_FILL),(B!==Z||z!==it)&&(B=Z,z=it,a.getReversed()&&(Z=-Z,it=-it),i.polygonOffset(Z,it))):Bt(i.POLYGON_OFFSET_FILL)}function re(I){I?Mt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function he(I){I===void 0&&(I=i.TEXTURE0+$-1),W!==I&&(i.activeTexture(I),W=I)}function U(I,Z,it){it===void 0&&(W===null?it=i.TEXTURE0+$-1:it=W);let at=tt[it];at===void 0&&(at={type:void 0,texture:void 0},tt[it]=at),(at.type!==I||at.texture!==Z)&&(W!==it&&(i.activeTexture(it),W=it),i.bindTexture(I,Z||It[I]),at.type=I,at.texture=Z)}function Le(){let I=tt[W];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function ut(){try{i.texSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function y(){try{i.texStorage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function nt(){try{i.texImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Q(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function dt(I,Z){f[I]!==Z&&(i.pixelStorei(I,Z),f[I]=Z)}function gt(I){X.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),X.copy(I))}function J(I){lt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),lt.copy(I))}function K(I,Z){let it=c.get(Z);it===void 0&&(it=new WeakMap,c.set(Z,it));let at=it.get(I);at===void 0&&(at=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,at,at),it.set(I,at))}function pt(I,Z,it){let yt=c.get(Z).get(I);l[yt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,it),l[yt]=it)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,tt={},d={},l={},u=new WeakMap,p=[],_=null,m=!1,g=null,v=null,S=null,M=null,A=null,b=null,x=null,T=new Ht(0,0,0),P=0,C=!1,D=null,O=null,L=null,B=null,z=null,X.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Bt,bindFramebuffer:Me,getBoundFramebuffer:zt,drawBuffers:te,useProgram:le,setBlending:ht,setMaterial:Et,setFlipSided:vt,setCullFace:$t,setLineWidth:Ut,setPolygonOffset:ne,setScissorTest:re,activeTexture:he,bindTexture:U,unbindTexture:Le,compressedTexImage2D:ie,compressedTexImage3D:ge,texImage2D:k,texImage3D:nt,pixelStorei:dt,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:pt,texStorage2D:R,texStorage3D:y,texSubImage2D:ut,texSubImage3D:Ee,compressedTexSubImage2D:kt,compressedTexSubImage3D:qt,scissor:gt,viewport:J,reset:Rt}}function ly(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return m?new OffscreenCanvas(R,y):Vs("canvas")}function v(R,y,k){let nt=1,Q=qt(R);if((Q.width>k||Q.height>k)&&(nt=k/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(nt*Q.width),gt=Math.floor(nt*Q.height);d===void 0&&(d=g(dt,gt));let J=y?g(dt,gt):d;return J.width=dt,J.height=gt,J.getContext("2d").drawImage(R,0,0,dt,gt),Vt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+dt+"x"+gt+")."),J}else return"data"in R&&Vt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function S(R){return R.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,y,k,nt,Q,dt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;nt&&(gt=t.get("EXT_texture_norm16"),gt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&gt&&(J=gt.R16_EXT),k===i.SHORT&&gt&&(J=gt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),y===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&gt&&(J=gt.RG16_EXT),k===i.SHORT&&gt&&(J=gt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),y===i.RGB&&(k===i.UNSIGNED_SHORT&&gt&&(J=gt.RGB16_EXT),k===i.SHORT&&gt&&(J=gt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),y===i.RGBA){let K=dt?zr:oe.getTransfer(Q);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=K===pe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&gt&&(J=gt.RGBA16_EXT),k===i.SHORT&&gt&&(J=gt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(R,y){let k;return R?y===null||y===qn||y===ps?k=i.DEPTH24_STENCIL8:y===Cn?k=i.DEPTH32F_STENCIL8:y===nr&&(k=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===qn||y===ps?k=i.DEPTH_COMPONENT24:y===Cn?k=i.DEPTH_COMPONENT32F:y===nr&&(k=i.DEPTH_COMPONENT16),k}function T(R,y){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ae&&R.minFilter!==pn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function P(R){let y=new WeakRef(R);n.get(R).__ref=y,p.add(y),_.register(R,y,y)}function C(R){let y=n.get(R).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function D(R){L(R.target)}function O(R){B(R.target)}function L(R){R.removeEventListener("dispose",D),C(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function B(R){R.removeEventListener("dispose",O),C(R),j(R)}function z(){for(let R of p){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):L(y))}p.clear(),f.clear()}function $(R){let y=n.get(R);if(y.__webglInit===void 0)return;let k=R.source,nt=u.get(k);if(nt){let Q=nt[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(R),Object.keys(nt).length===0&&u.delete(k)}n.remove(R)}function H(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let k=R.source,nt=u.get(k);delete nt[y.__cacheKey],a.memory.textures--}function j(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&L(k),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let dt=0;dt<y.__webglFramebuffer[Q].length;dt++)i.deleteFramebuffer(y.__webglFramebuffer[Q][dt]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let nt=R.textures;for(let Q=0,dt=nt.length;Q<dt;Q++){let gt=n.get(nt[Q]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(nt[Q])}n.remove(R)}let Y=0;function W(){Y=0}function tt(){return Y}function rt(R){Y=R}function At(){let R=Y;return R>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function X(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function lt(R,y){let k=n.get(R);if(R.isVideoTexture&&Ee(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let nt=R.image;if(nt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(k,R,y);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function mt(R,y){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ht(k,R,y);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function It(R,y){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ht(k,R,y);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function Mt(R,y){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Et(k,R,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}let Bt={[Ui]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},Me={[Ae]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[zh]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[xf]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},zt={[Mf]:i.NEVER,[$h]:i.ALWAYS,[Sf]:i.LESS,[qh]:i.LEQUAL,[bf]:i.EQUAL,[Yh]:i.GEQUAL,[Tf]:i.GREATER,[wf]:i.NOTEQUAL};function te(R,y){let k=y.magFilter,nt=y.minFilter;if(y.type===Cn&&y.format!==ti&&y.format!==li&&t.has("OES_texture_float_linear")===!1&&((k!==Ae||nt!==Ae&&nt!==xl)&&Un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ae,nt=nt!==Ae&&nt!==pn&&y.mipmaps.length>0?xl:Ae),i.texParameteri(R,i.TEXTURE_WRAP_S,Bt[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Bt[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Bt[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Me[k]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Me[nt]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,zt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ae||y.minFilter!==zh&&y.minFilter!==fs||y.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function le(R,y){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",D),P(y));let nt=y.source,Q=u.get(nt);Q===void 0&&(Q={},u.set(nt,Q));let dt=X(y);if(dt!==R.__cacheKey){Q[dt]===void 0&&(Q[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[dt].usedTimes++;let gt=Q[R.__cacheKey];gt!==void 0&&(Q[R.__cacheKey].usedTimes--,gt.usedTimes===0&&H(y)),R.__cacheKey=dt,R.__webglTexture=Q[dt].texture}return k}function et(R,y,k){return Math.floor(Math.floor(R/k)/y)}function ft(R,y,k,nt){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,nt,y.data);else{dt.sort((Rt,I)=>Rt.start-I.start);let gt=0;for(let Rt=1;Rt<dt.length;Rt++){let I=dt[gt],Z=dt[Rt],it=I.start+I.count,at=et(Z.start,y.width,4),yt=et(I.start,y.width,4);Z.start<=it+1&&at===yt&&et(Z.start+Z.count-1,y.width,4)===at?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++gt,dt[gt]=Z)}dt.length=gt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Rt=0,I=dt.length;Rt<I;Rt++){let Z=dt[Rt],it=Math.floor(Z.start/4),at=Math.ceil(Z.count/4),yt=it%y.width,St=Math.floor(it/y.width),Wt=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,yt,St,Wt,st,k,nt,y.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function ht(R,y,k){let nt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(nt=i.TEXTURE_3D);let Q=le(R,y),dt=y.source;e.bindTexture(nt,R.__webglTexture,i.TEXTURE0+k);let gt=n.get(dt);if(dt.version!==gt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let st=oe.getPrimaries(oe.workingColorSpace),Zt=y.colorSpace===wi?null:oe.getPrimaries(y.colorSpace),Nt=y.colorSpace===wi||st===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let K=v(y.image,!1,s.maxTextureSize);K=kt(y,K);let pt=r.convert(y.format,y.colorSpace),Rt=r.convert(y.type),I=b(y.internalFormat,pt,Rt,y.normalized,y.colorSpace,y.isVideoTexture);te(nt,y);let Z,it=y.mipmaps,at=y.isVideoTexture!==!0,yt=gt.__version===void 0||Q===!0,St=dt.dataReady,Wt=T(y,K);if(y.isDepthTexture)I=x(y.format===li,y.type),yt&&(at?e.texStorage2D(i.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,pt,Rt,null));else if(y.isDataTexture)if(it.length>0){at&&yt&&e.texStorage2D(i.TEXTURE_2D,Wt,I,it[0].width,it[0].height);for(let st=0,Zt=it.length;st<Zt;st++)Z=it[st],at?St&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,pt,Rt,Z.data):e.texImage2D(i.TEXTURE_2D,st,I,Z.width,Z.height,0,pt,Rt,Z.data);y.generateMipmaps=!1}else at?(yt&&e.texStorage2D(i.TEXTURE_2D,Wt,I,K.width,K.height),St&&ft(y,K,pt,Rt)):e.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,pt,Rt,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){at&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,I,it[0].width,it[0].height,K.depth);for(let st=0,Zt=it.length;st<Zt;st++)if(Z=it[st],y.format!==$n)if(pt!==null)if(at){if(St)if(y.layerUpdates.size>0){let Nt=iu(Z.width,Z.height,y.format,y.type);for(let bt of y.layerUpdates){let Kt=Z.data.subarray(bt*Nt/Z.data.BYTES_PER_ELEMENT,(bt+1)*Nt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,bt,Z.width,Z.height,1,pt,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,K.depth,pt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,I,Z.width,Z.height,K.depth,0,Z.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,K.depth,pt,Rt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,I,Z.width,Z.height,K.depth,0,pt,Rt,Z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{at&&yt&&e.texStorage2D(i.TEXTURE_2D,Wt,I,it[0].width,it[0].height);for(let st=0,Zt=it.length;st<Zt;st++)Z=it[st],y.format!==$n?pt!==null?at?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,pt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,st,I,Z.width,Z.height,0,Z.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?St&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,pt,Rt,Z.data):e.texImage2D(i.TEXTURE_2D,st,I,Z.width,Z.height,0,pt,Rt,Z.data)}else if(y.isDataArrayTexture)if(at){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,I,K.width,K.height,K.depth),St)if(y.layerUpdates.size>0){let st=iu(K.width,K.height,y.format,y.type);for(let Zt of y.layerUpdates){let Nt=K.data.subarray(Zt*st/K.data.BYTES_PER_ELEMENT,(Zt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,K.width,K.height,1,pt,Rt,Nt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pt,Rt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,pt,Rt,K.data);else if(y.isData3DTexture)at?(yt&&e.texStorage3D(i.TEXTURE_3D,Wt,I,K.width,K.height,K.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pt,Rt,K.data)):e.texImage3D(i.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,pt,Rt,K.data);else if(y.isFramebufferTexture){if(yt)if(at)e.texStorage2D(i.TEXTURE_2D,Wt,I,K.width,K.height);else{let st=K.width,Zt=K.height;for(let Nt=0;Nt<Wt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,I,st,Zt,0,pt,Rt,null),st>>=1,Zt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==st){st.appendChild(K),f.add(y),st.onpaint=Kt=>{let De=Kt.changedElements;for(let Bn of f)De.includes(Bn.image)&&(Bn.needsUpdate=!0)},st.requestPaint();return}let Zt;try{Zt=st.getElementImageDefaultSize(K)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;st.requestPaint();return}let Nt=Math.ceil(Zt.width),bt=Math.ceil(Zt.height);if(Nt===0||bt===0)return;(yt||R.__width!==Nt||R.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Nt,R.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Nt,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&yt){let st=qt(it[0]);e.texStorage2D(i.TEXTURE_2D,Wt,I,st.width,st.height)}for(let st=0,Zt=it.length;st<Zt;st++)Z=it[st],at?St&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,pt,Rt,Z):e.texImage2D(i.TEXTURE_2D,st,I,pt,Rt,Z);y.generateMipmaps=!1}else if(at){if(yt){let st=qt(K);e.texStorage2D(i.TEXTURE_2D,Wt,I,st.width,st.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Rt,K)}else e.texImage2D(i.TEXTURE_2D,0,I,pt,Rt,K);S(y)&&y.mipmapsAutoUpdate===!0&&M(nt),gt.__version=dt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Et(R,y,k){if(y.image.length!==6)return;let nt=le(R,y),Q=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let dt=n.get(Q);if(Q.version!==dt.__version||nt===!0){e.activeTexture(i.TEXTURE0+k);let gt=oe.getPrimaries(oe.workingColorSpace),J=y.colorSpace===wi?null:oe.getPrimaries(y.colorSpace),K=y.colorSpace===wi||gt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let pt=y.isCompressedTexture||y.image[0].isCompressedTexture,Rt=y.image[0]&&y.image[0].isDataTexture,I=[];for(let bt=0;bt<6;bt++)!pt&&!Rt?I[bt]=v(y.image[bt],!0,s.maxCubemapSize):I[bt]=Rt?y.image[bt].image:y.image[bt],I[bt]=kt(y,I[bt]);let Z=I[0],it=r.convert(y.format,y.colorSpace),at=r.convert(y.type),yt=b(y.internalFormat,it,at,y.normalized,y.colorSpace),St=y.isVideoTexture!==!0,Wt=dt.__version===void 0||nt===!0,st=Q.dataReady,Zt=T(y,Z);te(i.TEXTURE_CUBE_MAP,y);let Nt;if(y.isDepthTexture){if(yt=x(y.format===li,y.type),Wt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,Z.width,Z.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,yt,Z.width,Z.height,0,it,at,null)}else if(pt){St&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,yt,Z.width,Z.height);for(let bt=0;bt<6;bt++){Nt=I[bt].mipmaps;for(let Kt=0;Kt<Nt.length;Kt++){let De=Nt[Kt];y.format!==$n?it!==null?St?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,0,0,De.width,De.height,it,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,yt,De.width,De.height,0,De.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,0,0,De.width,De.height,it,at,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,yt,De.width,De.height,0,it,at,De.data)}}}else{if(Nt=y.mipmaps,St&&Wt){Nt.length>0&&Zt++;let bt=qt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,yt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Rt){St?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,I[bt].width,I[bt].height,it,at,I[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,yt,I[bt].width,I[bt].height,0,it,at,I[bt].data);for(let Kt=0;Kt<Nt.length;Kt++){let Bn=Nt[Kt].image[bt].image;St?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,0,0,Bn.width,Bn.height,it,at,Bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,yt,Bn.width,Bn.height,0,it,at,Bn.data)}}else{St?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,it,at,I[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,yt,it,at,I[bt]);for(let Kt=0;Kt<Nt.length;Kt++){let De=Nt[Kt];St?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,0,0,it,at,De.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,yt,it,at,De.image[bt])}}}S(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),dt.__version=Q.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function vt(R,y,k,nt,Q,dt){let gt=r.convert(k.format,k.colorSpace),J=r.convert(k.type),K=b(k.internalFormat,gt,J,k.normalized,k.colorSpace),pt=n.get(y),Rt=n.get(k);if(Rt.__renderTarget=y,!pt.__hasExternalTextures){let I=Math.max(1,y.width>>dt),Z=Math.max(1,y.height>>dt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,dt,K,I,Z,y.depth,0,gt,J,null):e.texImage2D(Q,dt,K,I,Z,0,gt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ut(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Q,Rt.__webglTexture,0,ge(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Q,Rt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(R,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let nt=y.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,dt=x(y.stencilBuffer,Q),gt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(y),dt,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(y),dt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,dt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,R)}else{let nt=y.textures;for(let Q=0;Q<nt.length;Q++){let dt=nt[Q],gt=r.convert(dt.format,dt.colorSpace),J=r.convert(dt.type),K=b(dt.internalFormat,gt,J,dt.normalized,dt.colorSpace);ut(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(y),K,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(y),K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(R,y,k){let nt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(y.depthTexture);Q.__renderTarget=y;let dt=nt?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||dt.width!==y.width||dt.height!==y.height)&&(dt.width=y.width,dt.height=y.height,y.depthTexture.needsUpdate=!0),nt?Mt(y.depthTexture,0):lt(y.depthTexture,0);let gt=Q.__webglTexture,J=ge(y),K=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,pt=y.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ti)ut(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,K,gt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,pt,K,gt,0);else if(y.depthTexture.format===li)ut(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,K,gt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,pt,K,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(R){let y=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),nt){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=nt}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)Ut(y.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?Ut(y.__webglFramebuffer[0],R,0):Ut(y.__webglFramebuffer,R,0);else if(k){y.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[nt]),y.__webglDepthbuffer[nt]===void 0)y.__webglDepthbuffer[nt]=i.createRenderbuffer(),$t(y.__webglDepthbuffer[nt],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=y.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),$t(y.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(R,y,k){let nt=n.get(R);y!==void 0&&vt(nt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ne(R)}function he(R){let y=R.texture,k=n.get(R),nt=n.get(y);R.addEventListener("dispose",O),P(R);let Q=R.textures,dt=R.isWebGLCubeRenderTarget===!0,gt=Q.length>1;if(gt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=y.version,a.memory.textures++),dt){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let K=0;K<y.mipmaps.length;K++)k.__webglFramebuffer[J][K]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(gt)for(let J=0,K=Q.length;J<K;J++){let pt=n.get(Q[J]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ut(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let pt=r.convert(K.format,K.colorSpace),Rt=r.convert(K.type),I=b(K.internalFormat,pt,Rt,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),Z=ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),te(i.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)vt(k.__webglFramebuffer[J][K],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else vt(k.__webglFramebuffer[J],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let J=0,K=Q.length;J<K;J++){let pt=Q[J],Rt=n.get(pt),I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,Rt.__webglTexture),te(I,pt),vt(k.__webglFramebuffer,R,pt,i.COLOR_ATTACHMENT0+J,I,0),S(pt)&&M(I)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),te(J,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)vt(k.__webglFramebuffer[K],R,y,i.COLOR_ATTACHMENT0,J,K);else vt(k.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,J,0);S(y)?M(J):y.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ne(R)}function U(R){let y=R.textures;for(let k=0,nt=y.length;k<nt;k++){let Q=y[k];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let dt=A(R),gt=n.get(Q).__webglTexture;e.bindTexture(dt,gt),M(dt),e.unbindTexture()}}}let Le=[];function ie(R){if(R.samples>0){if(ut(R)===!1){let y=R.textures,k=R.width,nt=R.height,Q=i.COLOR_BUFFER_BIT,dt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(R),J=y.length>1;if(J)for(let pt=0;pt<y.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<y.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Rt=n.get(y[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,k,nt,0,0,k,nt,Q,i.NEAREST),l===!0&&(Le.length=0,Le.push(i.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Le.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let pt=0;pt<y.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Rt=n.get(y[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ge(R){return Math.min(s.maxSamples,R.samples)}function ut(R){let y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ee(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function kt(R,y){let k=R.colorSpace,nt=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Br&&k!==wi&&(oe.getTransfer(k)===pe?(nt!==$n||Q!==vn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",k)),y}function qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=W,this.getTextureUnits=tt,this.setTextureUnits=rt,this.setTexture2D=lt,this.setTexture2DArray=mt,this.setTexture3D=It,this.setTextureCube=Mt,this.rebindTextures=re,this.setupRenderTarget=he,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ut,this.dispose=z}function cy(i,t){function e(n,s=wi){let r,a=oe.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===Xh)return i.RGB;if(n===$n)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===Tl)return i.RGBA_INTEGER;if(n===xa||n===_a||n===va||n===ya)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Al||n===El||n===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Ma||n===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Pl)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Jl||n===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===jl||n===Sa||n===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uy=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:hy,fragmentShader:uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,_=typeof XRWebGLBinding<"u",m=new _u,g={},v=e.getContextAttributes(),S=null,M=null,A=[],b=[],x=new ot,T=null,P=null,C=new je;C.viewport=new ve;let D=new je;D.viewport=new ve;let O=[C,D],L=new pl,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let lt=A[X];return lt===void 0&&(lt=new Xs,A[X]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(X){let lt=A[X];return lt===void 0&&(lt=new Xs,A[X]=lt),lt.getGripSpace()},this.getHand=function(X){let lt=A[X];return lt===void 0&&(lt=new Xs,A[X]=lt),lt.getHandSpace()};function $(X){let lt=b.indexOf(X.inputSource);if(lt===-1)return;let mt=A[lt];mt!==void 0&&(mt.update(X.inputSource,X.frame,c||a),mt.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let X=0;X<A.length;X++){let lt=b[X];lt!==null&&(b[X]=null,A[X].disconnect(lt))}B=null,z=null,m.reset();for(let X in g)delete g[X];if(t.setRenderTarget(S),u=null,d=null,f=null,s=null,M=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),P!==null){let X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,It=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?li:ti,It=v.stencil?ps:qn);let Bt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new wn(d.textureWidth,d.textureHeight,{format:$n,type:vn,depthTexture:new Si(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new wn(u.framebufferWidth,u.framebufferHeight,{format:$n,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(X){for(let lt=0;lt<X.removed.length;lt++){let mt=X.removed[lt],It=b.indexOf(mt);It>=0&&(b[It]=null,A[It].disconnect(mt))}for(let lt=0;lt<X.added.length;lt++){let mt=X.added[lt],It=b.indexOf(mt);if(It===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=b.length){b.push(mt),It=Bt;break}else if(b[Bt]===null){b[Bt]=mt,It=Bt;break}if(It===-1)break}let Mt=A[It];Mt&&Mt.connect(mt)}}function Y(X,lt){lt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(lt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let lt=X.near,mt=X.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),L.near=D.near=C.near=lt,L.far=D.far=C.far=mt,(B!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,z=L.far),L.layers.mask=X.layers.mask|6,C.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let It=X.parent,Mt=L.cameras;Y(L,It);for(let Bt=0;Bt<Mt.length;Bt++)Y(Mt[Bt],It);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),W(X,L,It)};function W(X,lt,mt){mt===null?X.matrix.copy(lt.matrixWorld):(X.matrix.copy(mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(lt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(lt.projectionMatrix),X.projectionMatrixInverse.copy(lt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Go*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(X){return g[X]};let tt=null;function rt(X,lt){if(h=lt.getViewerPose(c||a),p=lt,h!==null){let mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let It=!1;mt.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let zt=0;zt<mt.length;zt++){let te=mt[zt],le=null;if(u!==null)le=u.getViewport(te);else{let ft=f.getViewSubImage(d,te);le=ft.viewport,zt===0&&(t.setRenderTargetTextures(M,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(M))}let et=O[zt];et===void 0&&(et=new je,et.layers.enable(zt),et.viewport=new ve,O[zt]=et),et.matrix.fromArray(te.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(te.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(le.x,le.y,le.width,le.height),zt===0&&(L.matrix.copy(et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(et)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let zt=f.getDepthInformation(mt[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let zt=0;zt<mt.length;zt++){let te=mt[zt].camera;if(te){let le=g[te];le||(le=new Kr,g[te]=le);let et=f.getCameraImage(te);le.sourceTexture=et}}}}for(let mt=0;mt<A.length;mt++){let It=b[mt],Mt=A[mt];It!==null&&Mt!==void 0&&Mt.update(It,lt,c||a)}tt&&tt(X,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let At=new ap;At.setAnimationLoop(rt),this.setAnimationLoop=function(X){tt=X},this.dispose=function(){}}},dy=new Qt,gp=new Yt;gp.set(-1,0,0,0,1,0,0,0,1);function fy(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,tu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ue&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ue&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(dy.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ue&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function py(i,t,e,n){let s={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(v,A);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let S=i.createBuffer(),M=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,x=M.length;b<x;b++){let T=M[b];if(Array.isArray(T))for(let P=0,C=T.length;P<C;P++)h(T[P],b,P,A);else h(T,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,A){if(d(v,S,M,A)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let P=0;P<x.length;P++){let C=x[P],D=_(C,!0);f(C,v.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function f(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function d(v,S,M,A){let b=v.value,x=S+"_"+M;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);let T=A[x],P=!1;for(let C=0;C<b.length;C++)u(b[C],T,C)===!0&&(P=!0);return P}return u(b,A,x)}function u(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let A=S[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let S=v.uniforms,M=0,A=16;for(let x=0,T=S.length;x<T;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,D=P.length;C<D;C++){let O=P[C],L=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(S[x])||Array.isArray(O.value),z=M;for(let H=0,j=L.length;H<j;H++){let Y=L[H],W=_(Y,B),tt=M%A,rt=tt%W.boundary,At=tt+rt;M+=rt,At!==0&&A-At<W.storage&&(M+=A-At),H===0&&(z=M),M+=W.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((M-z)/Float32Array.BYTES_PER_ELEMENT),O.__offset=z}}let b=M%A;return b>0&&(M+=A-b),v.__size=M,v.__cache={},this}function _(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var my=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function gy(){return ci===null&&(ci=new Xr(my,16,16,Hi,Yn),ci.name="DFG_LUT",ci.minFilter=pn,ci.magFilter=pn,ci.wrapS=jn,ci.wrapT=jn,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var ac=class{constructor(t={}){let{canvas:e=Ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=vn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=u,m=new Set([Tl,bl,Sl]),g=new Set([vn,qn,nr,ps,vl,yl]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,x=[],T=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,O=null,L=null,B=null,z=null;this._outputColorSpace=Te;let $=0,H=0,j=null,Y=-1,W=null,tt=new ve,rt=new ve,At=null,X=new Ht(0),lt=0,mt=e.width,It=e.height,Mt=1,Bt=null,Me=null,zt=new ve(0,0,mt,It),te=new ve(0,0,mt,It),le=!1,et=new Fi,ft=new Xo,ht=!1,Et=!1,vt=new Qt,$t=new F,Ut=new ve,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function he(){return j===null?Mt:1}let U=n;function Le(w,N){return e.getContext(w,N)}let ie,ge,ut,Ee,kt,qt,R,y,k,nt,Q,dt,gt,J,K,pt,Rt,I,Z,it,at,yt,St;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),U===null){let N="webgl2";if(U=Le(N,w),U===null)throw Le(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(w){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Gt("WebGLRenderer: "+w.message),w}function Wt(){ie=new E_(U),ie.init(),at=new cy(U,ie),ge=new g_(U,ie,t,at),ut=new oy(U,ie),ge.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),L=U.createFramebuffer(),B=U.createFramebuffer(),z=U.createFramebuffer(),Ee=new P_(U),kt=new Yv,qt=new ly(U,ie,ut,kt,ge,at,Ee),R=new A_(C),y=new Cg(U),yt=new p_(U,y),k=new R_(U,y,Ee,yt),nt=new L_(U,k,y,yt,Ee),I=new I_(U,ge,qt),K=new x_(kt),Q=new qv(C,R,ie,ge,yt,K),dt=new fy(C,kt),gt=new Zv,J=new ey(ie),Rt=new f_(C,R,ut,nt,p,l),pt=new ay(C,nt,ge),St=new py(U,Ee,ge,ut),Z=new m_(U,ie,Ee),it=new C_(U,ie,Ee),Ee.programs=Q.programs,C.capabilities=ge,C.extensions=ie,C.properties=kt,C.renderLists=gt,C.shadowMap=pt,C.state=ut,C.info=Ee}_!==vn&&(P=new N_(_,e.width,e.height,o,s,r));let st=new vu(C,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=ie.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ie.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(w){w===void 0||w===Mt||(Mt=w,this.setSize(mt,It,!1))},this.getSize=function(w){return w.set(mt,It)},this.setSize=function(w,N,q=!0){if(st.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=w,It=N,e.width=Math.floor(w*Mt),e.height=Math.floor(N*Mt),q===!0&&(e.style.width=w+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(mt*Mt,It*Mt).floor()},this.setDrawingBufferSize=function(w,N,q){mt=w,It=N,Mt=q,e.width=Math.floor(w*q),e.height=Math.floor(N*q),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(_===vn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(tt)},this.getViewport=function(w){return w.copy(zt)},this.setViewport=function(w,N,q,G){w.isVector4?zt.set(w.x,w.y,w.z,w.w):zt.set(w,N,q,G),ut.viewport(tt.copy(zt).multiplyScalar(he()).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,N,q,G){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,N,q,G),ut.scissor(rt.copy(te).multiplyScalar(he()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){ut.setScissorTest(le=w)},this.setOpaqueSort=function(w){Bt=w},this.setTransparentSort=function(w){Me=w},this.getClearColor=function(w){return w.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,q=!0){let G=0;if(w){let V=!1;if(j!==null){let xt=j.texture.format;V=m.has(xt)}if(V){let xt=j.texture.type,Ct=g.has(xt),_t=Rt.getClearColor(),wt=Rt.getClearAlpha(),Ft=_t.r,Xt=_t.g,ae=_t.b;Ct?(v[0]=Ft,v[1]=Xt,v[2]=ae,v[3]=wt,U.clearBufferuiv(U.COLOR,0,v)):(S[0]=Ft,S[1]=Xt,S[2]=ae,S[3]=wt,U.clearBufferiv(U.COLOR,0,S))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),P!==null&&P.dispose(),Rt.dispose(),gt.dispose(),J.dispose(),qt.dispose(),kt.dispose(),R.dispose(),nt.dispose(),k.dispose(),yt.dispose(),St.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",Qu),st.removeEventListener("sessionend",ju),Zi.stop()};function Zt(w){w.preventDefault(),Kh("WebGLRenderer: Context Lost."),D=!0}function Nt(){Kh("WebGLRenderer: Context Restored."),D=!1;let w=Ee.autoReset,N=pt.enabled,q=pt.autoUpdate,G=pt.needsUpdate,V=pt.type;Wt(),Ee.autoReset=w,pt.enabled=N,pt.autoUpdate=q,pt.needsUpdate=G,pt.type=V}function bt(w){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Kt(w){let N=w.target;N.removeEventListener("dispose",Kt),De(N)}function De(w){Bn(w),kt.remove(w)}function Bn(w){let N=kt.get(w).programs;N!==void 0&&(N.forEach(function(q){Q.releaseProgram(q)}),(w.isShaderMaterial||w.isNodeMaterial)&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,q,G,V,xt){N===null&&(N=ne);let Ct=V.isMesh&&V.matrixWorld.determinantAffine()<0,_t=fm(w,N,q,G,V);ut.setMaterial(G,Ct);let wt=q.index,Ft=1;if(G.wireframe===!0){if(wt=k.getWireframeAttribute(q),wt===void 0)return;Ft=2}let Xt=q.drawRange,ae=q.attributes.position,Dt=Xt.start*Ft,se=(Xt.start+Xt.count)*Ft;xt!==null&&(Dt=Math.max(Dt,xt.start*Ft),se=Math.min(se,(xt.start+xt.count)*Ft)),wt!==null?(Dt=Math.max(Dt,0),se=Math.min(se,wt.count)):ae!=null&&(Dt=Math.max(Dt,0),se=Math.min(se,ae.count));let Re=se-Dt;if(Re<0||Re===1/0)return;yt.setup(V,G,_t,q,wt);let _e,xe=Z;if(wt!==null&&(_e=y.get(wt),xe=it,xe.setIndex(_e)),V.isMesh)G.wireframe===!0?(ut.setLineWidth(G.wireframeLinewidth*he()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(V.isLine){let Ze=G.linewidth;Ze===void 0&&(Ze=1),ut.setLineWidth(Ze*he()),V.isLineSegments?xe.setMode(U.LINES):V.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else V.isPoints?xe.setMode(U.POINTS):V.isSprite&&xe.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))xe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ze=V._multiDrawStarts,Pt=V._multiDrawCounts,fn=V._multiDrawCount,de=wt?y.get(wt).bytesPerElement:1,Ji=kt.get(G).currentProgram.getUniforms();for(let Je=0;Je<fn;Je++)Ji.setValue(U,"_gl_DrawID",Je),xe.render(Ze[Je]/de,Pt[Je])}else if(V.isInstancedMesh)xe.renderInstances(Dt,Re,V.count);else if(q.isInstancedBufferGeometry){let Ze=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pt=Math.min(q.instanceCount,Ze);xe.renderInstances(Dt,Re,Pt)}else xe.render(Dt,Re)};function Ku(w,N,q,G){O!==null&&w.isNodeMaterial&&O.setObject(G,w),ht===!0&&K.setState(w,q,!1),w.transparent===!0&&w.side===nn&&w.forceSinglePass===!1?(w.side=Ue,w.needsUpdate=!0,Ar(w,N,G),w.side=Fn,w.needsUpdate=!0,Ar(w,N,G),w.side=nn):Ar(w,N,G)}this.compile=function(w,N,q=null){q===null&&(q=w),O!==null&&O.renderStart(w,N,q),b=J.get(q),b.init(N),T.push(b),q.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),w!==q&&w.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Et=this.localClippingEnabled,ht=K.init(this.clippingPlanes,Et),ht===!0&&K.setGlobalState(this.clippingPlanes,N),O!==null&&pt.render(b.state.shadowsArray,q,N);let G=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let xt=V.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){let _t=xt[Ct];Ku(_t,q,N,V),G.add(_t)}else Ku(xt,q,N,V),G.add(xt)}),b=T.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(w,N,q=null){let G=this.compile(w,N,q);return new Promise(V=>{function xt(){if(G.forEach(function(Ct){let wt=kt.get(Ct).currentProgram;(wt===void 0||wt.isReady())&&G.delete(Ct)}),G.size===0){V(w);return}setTimeout(xt,10)}ie.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Oc=null;function um(w){Oc&&Oc(w)}function Qu(){Zi.stop()}function ju(){Zi.start()}let Zi=new ap;Zi.setAnimationLoop(um),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(w){Oc=w,st.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},st.addEventListener("sessionstart",Qu),st.addEventListener("sessionend",ju),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(w,N);let q=st.enabled===!0&&st.isPresenting===!0,G=P!==null&&(j===null||q)&&P.begin(C,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,N,j),b=J.get(w,T.length),b.init(N),b.state.textureUnits=qt.getTextureUnits(),T.push(b),vt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ft.setFromArrayCamera(N):et.setFromProjectionMatrix(vt,Nn,N.reversedDepth),Et=this.localClippingEnabled,ht=K.init(this.clippingPlanes,Et),A=gt.get(w,x.length),A.init(),x.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Ct=C.xr.getDepthSensingMesh();Ct!==null&&Bc(Ct,N,-1/0,C.sortObjects)}Bc(w,N,0,C.sortObjects),A.finish(),O!==null&&O.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(Bt,Me),re=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,re&&Rt.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),ht===!0&&K.beginShadows();let V=b.state.shadowsArray;if(pt.render(V,w,N),ht===!0&&K.endShadows(),(G&&P.hasRenderPass())===!1){let Ct=A.opaque,_t=A.transmissive;if(b.setupLights(),N.isArrayCamera){let wt=N.cameras;if(_t.length>0)for(let Ft=0,Xt=wt.length;Ft<Xt;Ft++){let ae=wt[Ft];ed(Ct,_t,w,ae)}re&&Rt.render(w);for(let Ft=0,Xt=wt.length;Ft<Xt;Ft++){let ae=wt[Ft];td(A,w,ae,ae.viewport)}}else _t.length>0&&ed(Ct,_t,w,N),re&&Rt.render(w),td(A,w,N)}j!==null&&H===0&&(qt.updateMultisampleRenderTarget(j),qt.updateRenderTargetMipmap(j)),G&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,N),yt.resetDefaultState(),Y=-1,W=null,T.pop(),T.length>0?(b=T[T.length-1],qt.setTextureUnits(b.state.textureUnits),ht===!0&&K.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,O!==null&&O.renderEnd()};function Bc(w,N,q,G){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Ct=N.isArrayCamera?ft:et;if(!w.frustumCulled||w.intersectsFrustum(Ct)){G&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(vt);let _t=nt.update(w),wt=w.material;wt.visible&&A.push(w,_t,wt,q,Ut.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Ct=N.isArrayCamera?ft:et;if(!w.frustumCulled||w.intersectsFrustum(Ct)){let _t=nt.update(w),wt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ut.copy(_t.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(vt)),Array.isArray(wt)){let Ft=_t.groups;for(let Xt=0,ae=Ft.length;Xt<ae;Xt++){let Dt=Ft[Xt],se=wt[Dt.materialIndex];se&&se.visible&&A.push(w,_t,se,q,Ut.z,Dt,N)}}else wt.visible&&A.push(w,_t,wt,q,Ut.z,null,N)}}}let xt=w.children;for(let Ct=0,_t=xt.length;Ct<_t;Ct++)Bc(xt[Ct],N,q,G)}function td(w,N,q,G){let{opaque:V,transmissive:xt,transparent:Ct}=w;b.setupLightsView(q),ht===!0&&K.setGlobalState(C.clippingPlanes,q),G&&ut.viewport(tt.copy(G)),V.length>0&&$a(V,N,q),xt.length>0&&$a(xt,N,q),Ct.length>0&&$a(Ct,N,q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ed(w,N,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Dt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new wn(1,1,{generateMipmaps:!0,type:Dt?Yn:vn,minFilter:fs,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let xt=b.state.transmissionRenderTarget[G.id],Ct=G.viewport||tt;xt.setSize(Ct.z*C.transmissionResolutionScale,Ct.w*C.transmissionResolutionScale);let _t=C.getRenderTarget(),wt=C.getActiveCubeFace(),Ft=C.getActiveMipmapLevel();C.setRenderTarget(xt),C.getClearColor(X),lt=C.getClearAlpha(),lt<1&&C.setClearColor(16777215,.5),C.clear(),re&&Rt.render(q);let Xt=C.toneMapping;C.toneMapping=Rn;let ae=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),ht===!0&&K.setGlobalState(C.clippingPlanes,G),$a(w,q,G),qt.updateMultisampleRenderTarget(xt),qt.updateRenderTargetMipmap(xt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let se=0,Re=N.length;se<Re;se++){let _e=N[se],{object:xe,geometry:Ze,material:Pt,group:fn}=_e;if(Pt.side===nn&&xe.layers.test(G.layers)){let de=Pt.side;Pt.side=Ue,Pt.needsUpdate=!0,nd(xe,q,G,Ze,Pt,fn),Pt.side=de,Pt.needsUpdate=!0,Dt=!0}}Dt===!0&&(qt.updateMultisampleRenderTarget(xt),qt.updateRenderTargetMipmap(xt))}C.setRenderTarget(_t,wt,Ft),C.setClearColor(X,lt),ae!==void 0&&(G.viewport=ae),C.toneMapping=Xt}function $a(w,N,q){let G=N.isScene===!0?N.overrideMaterial:null;for(let V=0,xt=w.length;V<xt;V++){let Ct=w[V],{object:_t,geometry:wt,group:Ft}=Ct,Xt=Ct.material;Xt.allowOverride===!0&&G!==null&&(Xt=G),_t.layers.test(q.layers)&&nd(_t,N,q,wt,Xt,Ft)}}function nd(w,N,q,G,V,xt){O!==null&&V.isNodeMaterial&&O.setObject(w,V),w.onBeforeRender(C,N,q,G,V,xt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(C,N,q,G,w,xt),V.transparent===!0&&V.side===nn&&V.forceSinglePass===!1?(V.side=Ue,V.needsUpdate=!0,C.renderBufferDirect(q,N,G,V,w,xt),V.side=Fn,V.needsUpdate=!0,C.renderBufferDirect(q,N,G,V,w,xt),V.side=nn):C.renderBufferDirect(q,N,G,V,w,xt),w.onAfterRender(C,N,q,G,V,xt)}function id(w){let N=0;for(let q of w)q.texture!==null&&N++;return N}function Ar(w,N,q){N.isScene!==!0&&(N=ne);let G=kt.get(w),V=b.state.lights,xt=b.state.shadowsArray,Ct=V.state.version,_t=Q.getParameters(w,V.state,xt,N,q,b.state.lightProbeGridArray),wt=Q.getProgramCacheKey(_t),Ft=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Xt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=R.get(w.envMap||G.environment,Xt),G.envMapRotation=G.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",Kt),Ft=new Map,G.programs=Ft,G.programVariants=new Map);let ae=Ft.get(wt);if(ae!==void 0){if(G.currentProgram===ae&&G.lightsStateVersion===Ct)return rd(w,_t),ae}else _t.uniforms=Q.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,q,_t),w.onBeforeCompile(_t,C),ae=Q.acquireProgram(_t,wt),Ft.set(wt,ae),G.uniforms=_t.uniforms;let Dt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Dt.clippingPlanes=K.uniform),rd(w,_t),G.needsLights=mm(w),G.lightsStateVersion=Ct,G.needsLights&&(Dt.ambientLightColor.value=V.state.ambient,Dt.sunLights.value=V.state.sun,Dt.sunLightShadows.value=V.state.sunShadow,Dt.directionalLights.value=V.state.directional,Dt.directionalLightShadows.value=V.state.directionalShadow,Dt.spotLights.value=V.state.spot,Dt.spotLightShadows.value=V.state.spotShadow,Dt.rectAreaLights.value=V.state.rectArea,Dt.ltc_1.value=V.state.rectAreaLTC1,Dt.ltc_2.value=V.state.rectAreaLTC2,Dt.pointLights.value=V.state.point,Dt.pointLightShadows.value=V.state.pointShadow,Dt.hemisphereLights.value=V.state.hemi,Dt.sunShadowMatrix.value=V.state.sunShadowMatrix,Dt.sunShadowCascade.value=V.state.sunShadowCascade,Dt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Dt.spotLightMatrix.value=V.state.spotLightMatrix,Dt.spotLightMap.value=V.state.spotLightMap,Dt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=id(b.state.lightProbeGridArray),G.currentProgram=ae,G.uniformsList=null,ae}function dm(w,N,q,G,V){let xt=kt.get(w),Ct=xt.currentProgram.id+","+G+","+V,_t=xt.programVariants.get(Ct);return _t===void 0?(_t=Ar(w,N,q),xt.programVariants.set(Ct,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=G,xt.toneMapping=V),_t}function sd(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=sr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function rd(w,N){let q=kt.get(w);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function fm(w,N,q,G,V){N.isScene!==!0&&(N=ne),qt.resetTextureUnits();let xt=N.fog,Ct=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,_t=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:oe.workingColorSpace,wt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ft=R.get(G.envMap||Ct,wt),Xt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ae=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Dt=!!q.morphAttributes.position,se=!!q.morphAttributes.normal,Re=!!q.morphAttributes.color,_e=Rn;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(_e=C.toneMapping);let xe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ze=xe!==void 0?xe.length:0,Pt=kt.get(G),fn=b.state.lights;if(ht===!0&&(Et===!0||w!==W)){let Se=w===W&&G.id===Y;K.setState(G,w,Se)}let de=!1,Ji=!1;G.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==fn.state.version||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==Ft||G.fog===!0&&Pt.fog!==xt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==K.numPlanes||Pt.numIntersection!==K.numIntersection)||Pt.vertexAlphas!==Xt||Pt.vertexTangents!==ae||Pt.morphTargets!==Dt||Pt.morphNormals!==se||Pt.morphColors!==Re||Pt.morphTargetsCount!==Ze||Pt.numLightProbeGrids!==id(b.state.lightProbeGridArray)?de=!0:(Pt.outputColorSpace!==_t||Pt.toneMapping!==_e)&&(Ji=!0):(de=!0,Pt.__version=G.version);let Je=Pt.currentProgram;(de===!0||Ji===!0)&&(Je=Ji===!0?dm(G,N,V,_t,_e):Ar(G,N,V),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Je,Pt));let Za=!1,Pi=!1,Ki=!1,ce=Je.getUniforms(),We=Pt.uniforms;if(ut.useProgram(Je.program)&&(Za=!0,Pi=!0,Ki=!0),G.id!==Y&&(Y=G.id,Pi=!0),Za||W!==w){ut.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ce.setValue(U,"projectionMatrix",w.projectionMatrix),ce.setValue(U,"viewMatrix",w.matrixWorldInverse);let Fe=ce.map.cameraPosition;Fe!==void 0&&Fe.setValue(U,$t.setFromMatrixPosition(w.matrixWorld)),ge.logarithmicDepthBuffer&&ce.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ce.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,Pi=!0,Ki=!0)}if(Pt.needsLights&&(fn.state.sunShadowMap.length>0&&ce.setValue(U,"sunShadowMap",fn.state.sunShadowMap,qt),fn.state.directionalShadowMap.length>0&&ce.setValue(U,"directionalShadowMap",fn.state.directionalShadowMap,qt),fn.state.spotShadowMap.length>0&&ce.setValue(U,"spotShadowMap",fn.state.spotShadowMap,qt),fn.state.pointShadowMap.length>0&&ce.setValue(U,"pointShadowMap",fn.state.pointShadowMap,qt)),V.isSkinnedMesh){ce.setOptional(U,V,"bindMatrix"),ce.setOptional(U,V,"bindMatrixInverse");let Se=V.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),ce.setValue(U,"boneTexture",Se.boneTexture,qt))}V.isBatchedMesh&&(ce.setOptional(U,V,"batchingTexture"),ce.setValue(U,"batchingTexture",V._matricesTexture,qt),ce.setOptional(U,V,"batchingIdTexture"),ce.setValue(U,"batchingIdTexture",V._indirectTexture,qt),ce.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&ce.setValue(U,"batchingColorTexture",V._colorsTexture,qt));let zn=q.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&I.update(V,q,Je),(Pi||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,ce.setValue(U,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(We.envMapIntensity.value=N.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=gy()),Pi){if(ce.setValue(U,"toneMappingExposure",C.toneMappingExposure),Pt.needsLights&&pm(We,Ki),xt&&G.fog===!0&&dt.refreshFogUniforms(We,xt),dt.refreshMaterialUniforms(We,G,Mt,It,b.state.transmissionRenderTarget[w.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Se=M,Fe=0;for(let Jn of b.state.lightProbeGridArray)Jn.texture!==null&&(Se.textures[Fe]=Jn.texture,Se.min[Fe]=Jn.boundingBox.min,Se.max[Fe]=Jn.boundingBox.max,Se.resolution[Fe]=Jn.resolution,Se.intensity[Fe]=Jn.intensity,Fe++);for(let Jn in Se)Se[Jn].length=Fe;We.probesSH.value=Se.textures,We.probesMin.value=Se.min,We.probesMax.value=Se.max,We.probesResolution.value=Se.resolution,We.probesIntensity.value=Se.intensity}sr.upload(U,sd(Pt),We,qt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(sr.upload(U,sd(Pt),We,qt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ce.setValue(U,"center",V.center),ce.setValue(U,"modelViewMatrix",V.modelViewMatrix),ce.setValue(U,"normalMatrix",V.normalMatrix),ce.setValue(U,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Se=G.uniformsGroups;for(let Fe=0,Jn=Se.length;Fe<Jn;Fe++){let od=Se[Fe];St.update(od,Je),St.bind(od,Je)}}return Je}function pm(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function mm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,N,q){let G=kt.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),kt.get(w.texture).__webglTexture=N,kt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let q=kt.get(w);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,q=0){j=w,$=N,H=q;let G=null,V=!1,xt=!1;if(w){let _t=kt.get(w);if(_t.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(U.FRAMEBUFFER,_t.__webglFramebuffer),tt.copy(w.viewport),rt.copy(w.scissor),At=w.scissorTest,ut.viewport(tt),ut.scissor(rt),ut.setScissorTest(At),Y=-1;return}else if(_t.__webglFramebuffer===void 0)qt.setupRenderTarget(w);else if(_t.__hasExternalTextures)qt.rebindTextures(w,kt.get(w.texture).__webglTexture,kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xt=w.depthTexture;if(_t.__boundDepthTexture!==Xt){if(Xt!==null&&kt.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(w)}}let wt=w.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(xt=!0);let Ft=kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[N])?G=Ft[N][q]:G=Ft[N],V=!0):w.samples>0&&qt.useMultisampledRTT(w)===!1?G=kt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?G=Ft[q]:G=Ft,tt.copy(w.viewport),rt.copy(w.scissor),At=w.scissorTest}else tt.copy(zt).multiplyScalar(Mt).round(),rt.copy(te).multiplyScalar(Mt).round(),At=le;if(q!==0&&(G=L),ut.bindFramebuffer(U.FRAMEBUFFER,G)&&ut.drawBuffers(w,G),ut.viewport(tt),ut.scissor(rt),ut.setScissorTest(At),V){let _t=kt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,q)}else if(xt){let _t=N;for(let wt=0;wt<w.textures.length;wt++){let Ft=kt.get(w.textures[wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+wt,Ft.__webglTexture,q,_t)}}else if(w!==null&&q!==0){let _t=kt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_t.__webglTexture,q)}Y=-1};function ad(w){let N=kt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=ge.textureFormatReadable(w.format),N.__typeReadable=ge.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,q,G,V,xt,Ct,_t=0){if(!(w&&w.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ft=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,wt);try{let Xt=w.textures[_t],ae=Xt.format,Dt=Xt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_t);let se=ad(Xt);if(se.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-G&&q>=0&&q<=w.height-V&&U.readPixels(N,q,G,V,at.convert(ae),at.convert(Dt),xt)}finally{ut.bindFramebuffer(U.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(w,N,q,G,V,xt,Ct,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt)if(N>=0&&N<=w.width-G&&q>=0&&q<=w.height-V){let Ft=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,wt);let Xt=w.textures[_t],ae=Xt.format,Dt=Xt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_t);let se=ad(Xt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.bufferData(U.PIXEL_PACK_BUFFER,xt.byteLength,U.STREAM_READ),U.readPixels(N,q,G,V,at.convert(ae),at.convert(Dt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(U.READ_FRAMEBUFFER,Ft);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Cf(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Re),U.deleteSync(_e),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,q=0){let G=Math.pow(2,-q),V=Math.floor(w.image.width*G),xt=Math.floor(w.image.height*G),Ct=N!==null?N.x:0,_t=N!==null?N.y:0;qt.setTexture2D(w,0),ut.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Ct,_t,V,xt),ut.unbindTexture()},this.copyTextureToTexture=function(w,N,q=null,G=null,V=0,xt=0){let Ct,_t,wt,Ft,Xt,ae,Dt,se,Re,_e=w.isCompressedTexture?w.mipmaps[xt]:w.image;if(q!==null)Ct=q.max.x-q.min.x,_t=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,Xt=q.min.y,ae=q.isBox3?q.min.z:0;else{let ce=Math.pow(2,-V);Ct=Math.floor(w.width*ce),_t=Math.floor(w.height*ce),w.isDataArrayTexture?wt=_e.depth:w.isData3DTexture?wt=Math.floor(_e.depth*ce):wt=1,Ft=0,Xt=0,ae=0}G!==null?(Dt=G.x,se=G.y,Re=G.z):(Dt=0,se=0,Re=0);let xe=at.convert(N.format),Ze=at.convert(N.type),Pt;N.isData3DTexture?(qt.setTexture3D(N,0),Pt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qt.setTexture2DArray(N,0),Pt=U.TEXTURE_2D_ARRAY):(qt.setTexture2D(N,0),Pt=U.TEXTURE_2D),ut.activeTexture(U.TEXTURE0),ut.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ut.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ut.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let fn=ut.getParameter(U.UNPACK_ROW_LENGTH),de=ut.getParameter(U.UNPACK_IMAGE_HEIGHT),Ji=ut.getParameter(U.UNPACK_SKIP_PIXELS),Je=ut.getParameter(U.UNPACK_SKIP_ROWS),Za=ut.getParameter(U.UNPACK_SKIP_IMAGES);ut.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),ut.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,ae);let Pi=w.isDataArrayTexture||w.isData3DTexture,Ki=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let ce=kt.get(w),We=kt.get(N),zn=kt.get(ce.__renderTarget),Se=kt.get(We.__renderTarget);ut.bindFramebuffer(U.READ_FRAMEBUFFER,zn.__webglFramebuffer),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Fe=0;Fe<wt;Fe++)Pi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(w).__webglTexture,V,ae+Fe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(N).__webglTexture,xt,Re+Fe)),U.blitFramebuffer(Ft,Xt,Ft+Ct,Xt+_t,Dt,se,Dt+Ct,se+_t,U.DEPTH_BUFFER_BIT,U.NEAREST);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||kt.has(w)){let ce=kt.get(w),We=kt.get(N);ut.bindFramebuffer(U.READ_FRAMEBUFFER,B),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let zn=0;zn<wt;zn++)Pi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ce.__webglTexture,V,ae+zn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ce.__webglTexture,V),Ki?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.__webglTexture,xt,Re+zn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,We.__webglTexture,xt),V!==0?U.blitFramebuffer(Ft,Xt,Ft+Ct,Xt+_t,Dt,se,Dt+Ct,se+_t,U.COLOR_BUFFER_BIT,U.NEAREST):Ki?U.copyTexSubImage3D(Pt,xt,Dt,se,Re+zn,Ft,Xt,Ct,_t):U.copyTexSubImage2D(Pt,xt,Dt,se,Ft,Xt,Ct,_t);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ki?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Pt,xt,Dt,se,Re,Ct,_t,wt,xe,Ze,_e.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Pt,xt,Dt,se,Re,_e.width,_e.height,wt,xe,_e.data):U.texSubImage3D(Pt,xt,Dt,se,Re,Ct,_t,wt,xe,Ze,_e):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xt,Dt,se,Ct,_t,xe,Ze,_e.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xt,Dt,se,_e.width,_e.height,xe,_e.data):U.texSubImage2D(U.TEXTURE_2D,xt,Dt,se,Ct,_t,xe,Ze,_e);ut.pixelStorei(U.UNPACK_ROW_LENGTH,fn),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,Ji),ut.pixelStorei(U.UNPACK_SKIP_ROWS,Je),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,Za),xt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Pt),ut.unbindTexture()},this.initRenderTarget=function(w){kt.get(w).__webglFramebuffer===void 0&&qt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?qt.setTextureCube(w,0):w.isData3DTexture?qt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?qt.setTexture2DArray(w,0):qt.setTexture2D(w,0),ut.unbindTexture()},this.resetState=function(){$=0,H=0,j=null,ut.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var cc=class extends ss{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new en;t.deleteAttribute("uv");let e=new Be({side:Ue}),n=new Be,s=new ls(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Lt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Mi(t,n,6),o=new Xe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Lt(t,lr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Lt(t,lr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Lt(t,lr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new Lt(t,lr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Lt(t,lr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new Lt(t,lr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function lr(i){return new la({color:0,emissive:16777215,emissiveIntensity:i})}function xp(i,t){i.toneMapping=ds,i.toneMappingExposure=1.02,i.shadowMap.enabled=!0,i.shadowMap.type=cs;let e=()=>{let r=new rr(i);t.environment=r.fromScene(new cc,.04).texture,t.environmentIntensity=.42,r.dispose()};e();let n=new pa("#fff3e2",3.1);n.position.set(-5,7,11),n.castShadow=!0,n.shadow.mapSize.set(1536,1536),n.shadow.radius=5,n.shadow.bias=-6e-4,n.shadow.normalBias=.03,t.add(n,n.target);let s=new ha("#eaf2ff","#4a3c30",.55);return t.add(s),{sun:n,env:e,fit(r,a){let o=Math.max(r,a)*1.15+1,l=n.shadow.camera;Math.abs(l.right-o)<.05||(l.left=l.bottom=-o,l.right=l.top=o,l.near=.5,l.far=o*2+30,n.position.set(-5,7,11).normalize().multiplyScalar(o+13),l.updateProjectionMatrix())}}}var yu=(i,t)=>i[0]+t*(i[1]+t*((i[2]||0)+t*(i[3]||0))),xy=[[3630,[15.3891,-5.3181,5.5242,-2.5514],[6.9254,1.4672,-2.0834,.9783]],[5600,[24.952,-40.4673,51.4832,-26.6419],[11.1671,-13.7818,17.4575,-9.2777]],[5701,[29.2766,-23.6027,5.5242,-2.5514],[22.3459,-17.2473,-2.0834,.9783]],[5771,[19.0957,-9.8672],[9.9839,-4.9324]],[5971,[39.7027,-32.6166],[22.3512,-18.5856]],[6151,[20.3926,-12.2569],[8.9496,-4.4597]],[6346.6,[4.1875,3.9382],[2.1519,2.3481]],[6356,[6.8,0],[3.9,0]],[6372,[5.8,0],[3.2,0]]],_y=[11.0487,-4.0362,4.8023,-13.5732],vy=[11.2622,0,-6.364,0],yy=[3.6678,0,-4.4475,0],Ai={rc:3480,liq:!0,ri:1221.5};function xs(i,t,e=Ai){let n=i/6371;if(i<e.rc){let s=3480/e.rc*n;if(e.ri&&i<e.ri)return yu(t?yy:vy,n);let r=yu(_y,Math.min(s,3480/6371));return t?e.liq?0:r*.56:r}for(let[s,r,a]of xy)if(i<s)return yu(t?a:r,Math.max(n,.2));return t?3.2:5.8}var My=16;function cr(i=Ai){let t=[6371,6356,6346.6,6151,5971,5771,5701,5600,3630,i.rc];i.ri&&t.push(i.ri),t.push(0);let e=[...new Set(t)].filter(s=>s<=6371&&(s>=i.rc||s===i.ri||s===0)).sort((s,r)=>r-s),n=[];for(let s=0;s<e.length-1;s++){let r=Math.max(1,Math.ceil((e[s]-e[s+1])/My));for(let a=0;a<r;a++)n.push([e[s]+(e[s+1]-e[s])*a/r,e[s]+(e[s+1]-e[s])*(a+1)/r])}return n.map(([s,r])=>{let a=(s+r)/2;return{a:s,c:r,p:xs(a,0,i),s:xs(a,1,i),k:a<i.ri?2:a<i.rc?1:0}})}function _p(i,t,e){let n=6371/(t?e[0].s:e[0].p),s=n*Math.sin(i),r=[[6371,0,0]],a=0,o=0,l=0,c=!1;for(let u of e){let p=t?u.s:u.p;if(!p)return{p:s,ang:i,w:t,pts:r,end:"stop",deep:l,dist:a,time:o};let _=u.a/p;if(s>=_){c=!0;break}if(l=u.k,s>=u.c/p){let m=s*p,g=Math.acos(m/u.a);a+=g,o+=Math.sqrt(u.a*u.a-m*m)/p,r.push([m,a,o]),c=!0;break}a+=Math.acos(Math.min(1,s*p/u.a))-Math.acos(Math.min(1,u.c?s*p/u.c:1))*(u.c?1:0),u.c||(a=(u.a,a)),o+=(Math.sqrt(u.a*u.a-s*s*p*p)-Math.sqrt(Math.max(0,u.c*u.c-s*s*p*p)))/p,r.push([u.c,u.c?a:Math.PI/2,o])}let h=r[r.length-1][2],f=r[r.length-1][1],d=r.length;for(let u=d-2;u>=0;u--)r.push([r[u][0],2*f-r[u][1],2*h-r[u][2]]);return{p:s,ang:i,w:t,pts:r,end:"up",deep:l,dist:2*f,time:2*h}}function Mu(i,t,e=90){let n=[];for(let s=0;s<e;s++)n.push(_p((s+.5)/e*(Math.PI/2),i,t));return n}function hr(i,t,e=2600){let n=[[],[],[]];for(let s=0;s<=e;s++){let r=_p(1e-5+s/e*(Math.PI/2-2e-5),i,t);if(r.end==="up"){let a=r.dist*180/Math.PI;if(a>360)continue;a>180&&(a=360-a),n[r.deep].push([a,r.time,r.ang])}}return n}function Ca(i,t,e=.6){let n=null;for(let[s,r]of i)Math.abs(s-t)<e&&(n===null||r<n)&&(n=r);return n}var Ea=i=>i*Math.PI/180,Ra=(i,t)=>[Math.cos(Ea(i))*Math.cos(Ea(t)),Math.sin(Ea(i)),-Math.cos(Ea(i))*Math.sin(Ea(t))],vp=(i,t)=>{let e=Ra(...i),n=Ra(...t);return Math.acos(Math.max(-1,Math.min(1,e[0]*n[0]+e[1]*n[1]+e[2]*n[2])))*180/Math.PI},Su=[37.57,126.98],hc=[{k:"jp",n:"\uB3D9\uC77C\uBCF8",y:2011,m:"9.1",at:[38.3,142.37]},{k:"tr",n:"\uD280\uB974\uD0A4\uC608",y:2023,m:"7.8",at:[37.23,37.02]},{k:"mx",n:"\uBA55\uC2DC\uCF54",y:2017,m:"8.2",at:[15.02,-93.9]},{k:"cl",n:"\uCE60\uB808",y:2010,m:"8.8",at:[-36.12,-72.9]}],Sy=[[0,15],[35,600],[100,1300],[660,1600],[2700,2500],[2891,3700],[5150,5100],[6371,5300]],by=[[0,0],[35,1],[660,23.8],[1500,59],[2891,135.8],[4e3,246],[5150,328.9],[6371,363.9]],yp=(i,t)=>{for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=[i[e-1],i[e]];return n[1]+(s[1]-n[1])*(t-n[0])/(s[0]-n[0])}return i[i.length-1][1]},Mp=i=>yp(Sy,i),Sp=i=>yp(by,i),ur=[{n:"\uC9C0\uAC01",a:0,b:35,st:"\uACE0\uCCB4"},{n:"\uB9E8\uD2C0",a:35,b:2891,st:"\uACE0\uCCB4"},{n:"\uC678\uD575",a:2891,b:5150,st:"\uC561\uCCB4"},{n:"\uB0B4\uD575",a:5150,b:6371,st:"\uACE0\uCCB4"}],Pa=i=>i<35?0:i<2891?1:i<5149.5?2:3;var Ia=`float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function bp(i,t=.5,e=.5,n=!0){return i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${n?"attribute vec3 tx;":""}varying vec3 vTx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTx=${n?"tx":"position*7."};`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTx;${Ia}
float hh;`).replace("#include <color_fragment>",`#include <color_fragment>
hh=ns(vTx)*.62+ns(vTx*2.3+4.)*.38;diffuseColor.rgb*=mix(${(1-e).toFixed(2)},1.18,smoothstep(.22,.72,hh));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);vec3 g=sign(det)*(dFdx(hh)*r1+dFdy(hh)*r2);float L=length(sx)+length(sy);normal=normalize(abs(det)*normal-g*min(${t.toFixed(3)},L*40.));}`)},i.customProgramCacheKey=()=>`r${t}${e}${n}`,i}var Da=(i=0,t=0,e=0)=>new F(i,t,e),bu=i=>i*Math.PI/180;var La=null,pc=i=>(La||(La=new os().load("seasons/earth-day.jpg",()=>i&&i()),La.colorSpace=Te,La.anisotropy=8),La),Ty=`float gz(float x){return exp(-x*x);}
`,Na=`${Ia}${Ty}
uniform float tm,guess,grc,gliq,gri,gin;
vec3 inside(vec3 p){float r=length(p);vec3 d=p/max(r,.001);float ang=atan(d.x,d.y);
 float n=ns(p*7.+vec3(0,0,tm*.02))*.6+ns(p*17.)*.4;vec3 c;
 float swirl=ns(vec3(p.xy*9.+vec2(sin(tm*.05+p.y*8.),cos(tm*.04+p.x*7.))*.6,p.z*9.+tm*.05));float fil=pow(1.-abs(2.*swirl-1.),3.);
 float plume=ns(vec3(d*4.2+vec3(0,tm*.012,0))+r*1.3);
 vec3 mantle=mix(vec3(.47,.145,.05),vec3(.175,.085,.065),smoothstep(.56,.98,r));mantle*=.72+.5*n;mantle+=vec3(.2,.055,.01)*smoothstep(.55,.85,plume)*(1.-smoothstep(.6,.99,r));mantle*=1.-.18*smoothstep(.892,.897,r)*(1.-smoothstep(.91,1.,r));
 vec3 outer=mix(vec3(.80,.42,.09),vec3(.60,.235,.045),smoothstep(.2,.546,r));outer*=.74+.34*n;outer+=vec3(.34,.2,.06)*fil;
 vec3 inner=mix(vec3(.80,.72,.55),vec3(.66,.55,.36),smoothstep(0.,.19,r))*(.86+.24*ns(p*38.));
 vec3 crust=vec3(.42,.36,.29);
 float w=fwidth(r)+.0008;c=mix(mantle,crust,smoothstep(.9945-w,.9945,r));
 c=mix(outer,c,smoothstep(.5462-w,.5462+w,r));c=mix(inner,c,smoothstep(.1917-w,.1917+w,r));
 c*=1.-.35*gz((r-.5462)/.006)-.3*gz((r-.1917)/.005);
 if(guess>.001){float g=n*.5+.5;vec3 u=vec3(.17,.175,.185)*g;vec3 k=mix(vec3(.30,.27,.235)*g,vec3(.10,.19,.27)*(.8+.5*fil),gliq);u=mix(k,u,smoothstep(grc-w,grc+w,r));if(gri>.5){u=mix(vec3(.42,.39,.34)*g,u,smoothstep(gin-w,gin+w,r));u+=vec3(.6)*exp(-pow(abs(r-gin)/(.0025+w*.5),2.));}u+=vec3(.75)*gz((r-grc)/(.0025+w*.5));c=mix(c,u,guess);}
 return c;}`,Tu="pow(max(c,0.),vec3(1./1.3))",wy="pow(max(c,0.),vec3(1./2.2))",mc=()=>({tm:{value:0},guess:{value:0},grc:{value:.4},gliq:{value:0},gri:{value:0},gin:{value:.1917}}),Ay="varying vec3 vP,vN,vW;varying vec2 vU;void main(){vP=(mat3(rot)*position);vU=uv;vN=normalize(normalMatrix*vP);vec4 q=modelViewMatrix*vec4(vP,1.);vW=q.xyz;gl_Position=projectionMatrix*q;}",Ey=`float gz(float x){return exp(-x*x);}
varying vec3 vP,vN,vW;varying vec2 vU;uniform sampler2D map;uniform float cz,lune,dp,ds,q;uniform vec3 Q;
void main(){if(vP.z>cz+.0004)discard;if(lune>.5&&vP.x>0.&&vP.z>0.)discard;vec3 N=normalize(vN);if(!gl_FrontFacing)discard;
 vec3 c=pow(texture2D(map,vU).rgb,vec3(1.));float l=max(0.,dot(N,normalize(vec3(-.35,.55,.75))));float sea=smoothstep(.02,.10,c.b-c.r);c*=.16+1.05*l;vec3 hv=normalize(normalize(vec3(-.35,.55,.75))+normalize(-vW));c+=vec3(1.,.93,.80)*sea*(pow(max(0.,dot(N,hv)),60.)*.55+pow(max(0.,dot(N,hv)),9.)*.07);
 vec3 e=normalize(-vW);float f=pow(1.-max(0.,dot(N,e)),3.);c+=vec3(.16,.34,.62)*f*(.35+.65*l);
 float a=acos(clamp(dot(normalize(vP),Q),-1.,1.));if(dp>0.){float g=gz((a-dp)/.018)+.28*exp(-max(0.,dp-a)*16.)*step(a,dp);c+=vec3(1.)*g*.75;}
 if(ds>0.){float g=gz((a-ds)/.018)+.3*exp(-max(0.,ds-a)*16.)*step(a,ds);c=mix(c,vec3(.1,.55,1.),min(1.,g*.85));}
 if(q>0.){float g=0.;for(int i=0;i<3;i++){float u=fract(q+float(i)/3.);g+=gz((a-u*.26)/.008)*(1.-u);}c+=vec3(1.,.42,.2)*g*1.3+vec3(1.,.5,.3)*gz(a/.017)*1.5;}
 gl_FragColor=vec4(${wy},1.);}`;function wp(){let i=new _n(1,160,100);return new Lt(i,new Pe({vertexShader:"uniform mat4 rot;"+Ay,fragmentShader:Ey,uniforms:{rot:{value:new Qt},map:{value:null},cz:{value:2},lune:{value:0},dp:{value:0},ds:{value:0},q:{value:0},Q:{value:Da(0,1,0)}}}))}function Ap(){return new Lt(new Ye(3.2,3.2),new Pe({transparent:!0,depthWrite:!1,uniforms:{o:{value:1}},vertexShader:"varying vec2 u;void main(){u=position.xy;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);gl_Position=projectionMatrix*(c+vec4(position.xy,-.9,0.));}",fragmentShader:"varying vec2 u;uniform float o;void main(){float r=length(u);float a=smoothstep(1.22,.99,r)*.34;gl_FragColor=vec4(.28,.52,.9,a*a*2.2*smoothstep(.95,.995,r)*o);}"}))}var Ry="attribute vec3 nr;attribute float tt,sd,kd;uniform float px,cz;varying float vT,vS,vK;void main(){vT=tt;vS=sd;vK=kd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position+nr*sd*px*(kd>1.5?2.1:1.),1.);}",Cy="uniform float t,op,sp,ss;varying float vT,vS,vK;void main(){float s=vK>2.5?1.:vK>1.5?0.:step(.5,vK);if((s<.5?sp:ss)<.5||vT>t)discard;float k=vK>1.5?1.:.3+.7*exp(-(t-vT)/38.);float e=abs(vS);vec3 c=s<.5?vec3(1.):vec3(.345,.77,1.);float core=1.-smoothstep(.42,.58,e);float hal=1.-smoothstep(.5,1.,e);gl_FragColor=vec4(c*core,op*k*max(core,hal*.55));}",uc=class{constructor(t,e){this.n=t;let n=this.geo=new Ce;this.a={position:3,nr:3,tt:1,sd:1,kd:1};for(let s in this.a)n.setAttribute(s,this[s]=new Oe(new Float32Array(t*this.a[s]),this.a[s]).setUsage(Zh));n.setIndex(this.ix=new Oe(new Uint32Array(t*3),1)),this.m=new Lt(n,e),this.m.frustumCulled=!1,this.reset()}reset(){this.v=this.i=0}path(t,e,n){if(!(t.length<2||this.v+t.length*2>this.n))for(let s=0;s<t.length;s++){let r=t[Math.max(0,s-1)],a=t[Math.min(t.length-1,s+1)],o=a[0]-r[0],l=a[1]-r[1],c=Math.hypot(o,l)||1;for(let h of[-1,1]){let f=this.v++;this.position.setXYZ(f,t[s][0],t[s][1],n),this.nr.setXYZ(f,-l/c,o/c,0),this.tt.setX(f,t[s][2]),this.sd.setX(f,h),this.kd.setX(f,e)}if(s){let h=this.v;for(let f of[h-4,h-3,h-2,h-3,h-1,h-2])this.ix.array[this.i++]=f}}}end(){for(let t in this.a)this[t].needsUpdate=!0;this.ix.needsUpdate=!0,this.geo.setDrawRange(0,this.i)}},Tp=(i,t,e)=>[Math.sin(t)*i/6371*e,Math.cos(t)*i/6371],Py=(i,t)=>{let e=0,n=i.length-1;if(t>=i[n][2])return null;for(;n-e>1;){let r=e+n>>1;i[r][2]<=t?e=r:n=r}let s=(t-i[e][2])/(i[n][2]-i[e][2]||1);return[i[e][0]+(i[n][0]-i[e][0])*s,i[e][1]+(i[n][1]-i[e][1])*s]},dc=class{constructor(t){this.g=new fe,this.sf=wp(),this.sf.material.uniforms.map.value=pc(t),this.u=mc(),this.disc=new Lt(new Oi(1,160),new Pe({side:nn,uniforms:{...this.u,cz:{value:0},op:{value:1}},vertexShader:"varying vec3 p;uniform float cz;void main(){float k=sqrt(max(0.,1.-cz*cz));p=vec3(position.xy*k,cz);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;${Na}void main(){vec3 c=inside(p);gl_FragColor=vec4(${Tu},1.);}`}));let e=()=>new Pe({transparent:!0,depthWrite:!1,side:nn,uniforms:{t:{value:0},px:{value:.006},op:{value:1},sp:{value:1},ss:{value:1}},vertexShader:Ry,fragmentShader:Cy});this.rays=new uc(6e4,e()),this.fr=new uc(6e3,e()),this.rays.m.renderOrder=2,this.fr.m.renderOrder=3,this.ha=Ap(),this.ha.renderOrder=-1,this.g.add(this.ha,this.sf,this.disc,this.rays.m,this.fr.m),this.model(Ai)}place(t,e){let n=Da(...Ra(...t)),s=Da(...Ra(...e)),r=s.clone().addScaledVector(n,-s.dot(n)).normalize(),a=r.clone().cross(n);this.sf.material.uniforms.rot.value.set(r.x,r.y,r.z,0,n.x,n.y,n.z,0,a.x,a.y,a.z,0,0,0,0,1)}model(t){let e=JSON.stringify(t);if(e===this.k)return;this.k=e,this.sh=cr(t),this.F=[Mu(0,this.sh,170),Mu(1,this.sh,150)];let n=this.rays;n.reset(),this.F.forEach((s,r)=>s.forEach((a,o)=>{if(o%7!==3||a.ang>1.2)return;let l=Math.max(1,Math.floor(a.pts.length/110)),c=a.pts.filter((h,f)=>f%l===0||f===a.pts.length-1);for(let h of[-1,1])n.path(c.map(f=>[...Tp(f[0],f[1],h),f[2]]),r,.004)})),n.end()}set({o:t,t:e,tm:n,px:s,sp:r=1,ss:a=1,guess:o=0,rc:l=.5,liq:c=0,ri:h=0,dp:f=0,ds:d=0,q:u=0,rays:p=1,fr:_=1}){let m=t>=1?0:1.001-t*1.001,g=this.sf.material.uniforms;g.cz.value=t<=0?2:m,g.dp.value=f,g.ds.value=d,g.q.value=u,this.disc.visible=t>0,this.disc.material.uniforms.cz.value=m,Object.assign(this.u.tm,{value:n}),this.u.guess.value=o,this.u.grc.value=l/6371,this.u.gliq.value=c?1:0,this.u.gri.value=h?1:0;let v=t>=1&&e>0;if(this.rays.m.visible=v&&p,this.fr.m.visible=v&&!!_,v){for(let M of[this.rays,this.fr]){let A=M.m.material.uniforms;A.t.value=e,A.sp.value=r,A.ss.value=a}this.rays.m.material.uniforms.px.value=s*1.5,this.rays.m.material.uniforms.op.value=.85,this.fr.m.material.uniforms.px.value=s*2.2;let S=this.fr;S.reset(),this.F.forEach((M,A)=>{for(let b of[-1,1]){let x=[],T=null,P=-1,C=()=>{S.path(x,A+2,.008),x=[]};for(let D of M){let O=Py(D.pts,e);if(!O){C(),T=null;continue}let L=Tp(O[0],O[1],b);T&&Math.hypot(L[0]-T[0],L[1]-T[1])>.13&&C(),x.push([L[0],L[1],0]),T=L}C()}}),S.end()}}},fc=class{constructor(t){this.g=new fe,this.sf=wp();let e=this.sf.material.uniforms;e.map.value=pc(t),e.lune.value=1,e.cz.value=2;let n=new Qt().makeRotationY(bu(-148));e.rot.value.copy(n),this.u={...mc(),dr:{value:1}};let s=a=>new Pe({side:nn,uniforms:this.u,vertexShader:`varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;p=${a?"vec3(0.,position.y,position.x)":"position"};gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 p;uniform float dr;${Na}void main(){vec3 c=inside(p)*${a?".8":"1.08"};float r=length(p),w=fwidth(r);c+=vec3(.9)*gz((r-dr)/(w*1.1+.0012))*step(.02,dr);gl_FragColor=vec4(${Tu},1.);}`}),r=new Oi(1,120,-Math.PI/2,Math.PI);this.g.add(this.ha=Ap(),this.sf,new Lt(r,s(0)),new Lt(r,s(1))),this.ha.renderOrder=-1,this.ic=new Lt(new _n(1221.5/6371,64,48),new Pe({uniforms:this.u,vertexShader:"varying vec3 p,n;void main(){p=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p,n;uniform float dr;${Na}void main(){vec3 c=vec3(.80,.70,.50)*(.8+.3*ns(p*34.));c*=.35+.85*max(0.,dot(normalize(n),normalize(vec3(-.3,.5,.8))));gl_FragColor=vec4(${Tu},1.);}`})),this.g.add(this.ic),this.pr=new Lt(new _n(.018,24,16),new xn({color:"#fff"})),this.g.add(this.pr),this.dir=Da(Math.cos(bu(24)),Math.sin(bu(24)),0)}set(t,e){let n=1-t/6371;this.u.tm.value=e,this.u.dr.value=n,this.ic.visible=n>1221.5/6371*.999,this.pr.position.copy(this.dir).multiplyScalar(Math.max(n,0)).add(Da(0,0,.012))}};var gc=(i=0,t=0,e=0)=>new F(i,t,e),Ep=(i,t,e)=>i+(t-i)*e,dr=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Ua=1-35/6371,xc=3480/6371,_c=1221.5/6371,Iy=3389.5/6371,Ly=1737.4/6371,Dy="varying vec3 p,n,e;varying vec2 u;void main(){p=position;u=uv;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);e=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",vc=class{constructor(t){this.g=new fe,this.u=mc();let e=(_,m={},g=nn)=>new Pe({side:g,uniforms:{...this.u,map:{value:null},...m},vertexShader:Dy,fragmentShader:`varying vec3 p,n,e;varying vec2 u;uniform sampler2D map;${Na}
const vec3 LD=normalize(vec3(-.45,.6,.75));void main(){vec3 c;${_}gl_FragColor=vec4(pow(max(c,0.),vec3(1./1.35)),1.);}`}),n="float d=max(0.,dot(N,LD));float f=pow(1.-max(0.,dot(N,e)),3.);",s=e(`c=inside(p)*1.12;if(length(p)>${Ua.toFixed(4)})c=vec3(.86,.72,.52);`),r=_=>e(`if(p.z>0.)discard;vec3 N=normalize(n);${n}c=inside(p*.9985)*(.30+1.0*d)*${_}+vec3(.35,.2,.1)*f*.25;`,{},Fn),a=_=>e(`if(p.z>0.)discard;vec3 N=-normalize(n);${n}float deep=-p.z/length(p);c=inside(p*1.004)*(.26+.95*d)*mix(1.,.62,deep)*${_};`,{},Ue),o=e(`if(p.z>0.)discard;vec3 N=normalize(n);${n}vec3 m=texture2D(map,u).rgb;c=pow(m,vec3(1.1))*(.2+1.15*d)+vec3(.16,.34,.62)*f*.6;c=pow(c,vec3(.62));`,{map:{value:pc(t)}},Fn),l=e(`if(p.z>0.)discard;vec3 N=-normalize(n);${n}float deep=-p.z/length(p);c=mix(vec3(.36,.29,.22),vec3(.25,.19,.15),ns(p*22.))*(.30+1.0*d)*mix(1.,.6,deep);`,{},Ue),c=_=>new _n(_,128,80),h=(_,m)=>new oa(_,m,160,24),f=(..._)=>{let m=new fe;return _.forEach(([g,v])=>m.add(new Lt(g,v))),this.g.add(m),m};this.L=[f([c(1),o],[c(Ua),l],[h(Ua,1),s]),f([c(Ua-6e-4),r("1.")],[c(xc),a("1.")],[h(xc,Ua),s]),f([c(xc-6e-4),r("1.05")],[c(_c),a("1.")],[h(_c,xc),s]),f([c(_c-6e-4),r("1.")],[new Oi(_c,96),s])];let d=(_,m)=>{let g=new os().load("planets/"+_,()=>t&&t());g.colorSpace=Te;let v=new Lt(c(m),e(`vec3 N=normalize(n);${n}c=pow(texture2D(map,u).rgb,vec3(1.05))*(.10+1.25*d);c=pow(c,vec3(.62));`,{map:{value:g}},Fn));return this.g.add(v),v};this.pl=[d("mars.webp",Iy),d("moon.webp",Ly)],this.b=new Mi(new _n(.152,28,20),new oi({roughness:.28,clearcoat:.7}),100),this.b.castShadow=this.b.receiveShadow=!0,this.b.frustumCulled=!1,this.g.add(this.b),this.sp=[];let u=.33;for(let _=0;_<83;_++)this.sp.push([(_%12-5.5)*u,1.62-Math.floor(_/12)*u,1]);for(let _=0;_<15;_++)this.sp.push([(_%8-3.5)*u,-1.02-Math.floor(_/8)*u,2]);this.sp.push([-1.82,-1.18,0],[1.82,-1.18,3]);let p=["#a08c6e","#a3431d","#e08a22","#ecdcae"].map(_=>new Ht(_));this.sp.forEach((_,m)=>this.b.setColorAt(m,p[_[2]])),this.M=new Qt}set(t,e,n){this.u.tm.value=e;let s=this.u;s.guess.value=1-dr(.03,.4,t),s.grc.value=n.c,s.gin.value=n.i,s.gri.value=1;let r=dr(.45,1.6,t),a=dr(1.95,2.6,t),o=dr(3.02,3.35,t),l=[gc(-1.1,.72,0),gc(1.1,.72,0),gc(Ep(-.95,-1.55,a),-1.02,0),gc(Ep(.95,.62,a),-1.02,0)],c=1-o;this.pos=l,this.k=r,this.c=a,this.bl=o,this.L.forEach((h,f)=>{let d=dr(0,1,Math.min(1,Math.max(0,r*1.5-(3-f)*.16)));h.position.copy(l[f]).multiplyScalar(d),h.position.z=Math.sin(Math.PI*d)*(3-f===0?.9:.25*f)+0,h.rotation.set(.16,-.42,0),h.scale.setScalar(Math.max(1e-4,c)),h.visible=c>.002}),this.pl.forEach((h,f)=>{h.position.set(f?1.42:-.38,-1.02,0),h.rotation.y=(f?-1.7:1.2)+e*.12;let d=a*c;h.scale.setScalar(Math.max(1e-4,d)),h.visible=d>.002}),this.b.visible=t>3.05,this.b.visible&&this.sp.forEach(([h,f],d)=>{let u=dr(0,1,Math.min(1,Math.max(0,(t-3.1)/.8*1.6-d%23/23*.6)));this.M.makeScale(u,u,u),this.M.setPosition(h,f+(1-u)*.8,0),this.b.setMatrixAt(d,this.M)}),this.b.instanceMatrix.needsUpdate=!0}};var yc=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),$e=3,ui=i=>i/3.5-i/6,Au=i=>$e+ui(i)+14,Rp=(i,t,e)=>i<0?0:(1-Math.exp(-i*t))*Math.exp(-i*e);function fr(i,t){let e=i-$e,n=e-ui(t),s=t<70?1:.62,r=Rp(e,9,.32)*s,a=Rp(n,2.6,.24)*s;return{x:.012*r*Math.sin(i*31)+a*(.09*Math.sin(n*9.3)+.05*Math.sin(n*15.1+1)),y:r*(.022*Math.sin(i*47)+.012*Math.sin(i*63+2))+a*.018*Math.sin(n*21),z:a*(.05*Math.sin(n*7.1+.6)+.025*Math.sin(n*12.7)),p:r,s:a}}var Ei=4.6,Wi=3,rn=4,Mc=class{constructor(){let t=this.g=new fe,e=(W,tt=.8,rt={})=>new Be({color:W,roughness:tt,...rt}),n=(W,tt,rt,At,X,lt=t)=>{let mt=new Lt(W,tt);return mt.position.set(rt,At,X),mt.castShadow=mt.receiveShadow=!0,lt.add(mt),mt},s=(W,tt,rt,At,X,lt,mt,It)=>n(new en(W,tt,rt),At,X,lt,mt,It),r=document.createElement("canvas");r.width=r.height=512;let a=r.getContext("2d");a.fillStyle="#a5814f",a.fillRect(0,0,512,512);for(let W=0;W<8;W++)for(let tt=0;tt<3;tt++){let rt=150+(W*37+tt*61)%5*9;a.fillStyle=`rgb(${rt+26},${rt-14},${rt-58})`,a.fillRect((tt*190+W*97)%570-60,W*64,188,62)}a.globalAlpha=.09;for(let W=0;W<260;W++)a.fillStyle=W%2?"#000":"#fff",a.fillRect(0,W*71%512,512,1);let o=new ai(r);o.wrapS=o.wrapT=Ui,o.repeat.set(2,2),o.colorSpace=Te;let l=n(new Ye(Ei+2,rn+2),new Be({map:o,roughness:.55}),0,0,0);l.rotation.x=-Math.PI/2;let c=e("#e4e0d2",.95),h=e("#cfd8cf",.95);s(Ei+.2,Wi,.1,c,0,Wi/2,-rn/2-.05),s(Ei+.2,.95,.02,h,0,.475,-rn/2+.012),s(.1,Wi,rn+4,c,-Ei/2-.05,Wi/2,1.8);let f=e("#eef0ea",.95),d=new Lt(new Ye(Ei+3,rn+4),f);d.rotation.x=Math.PI/2,d.position.set(.2,Wi,.8),t.add(d);for(let W=-3;W<=3;W++){let tt=new Lt(new en(.012,.004,rn+4),e("#c9ccc4"));tt.position.set(W*.8,Wi-.003,.8),t.add(tt)}s(.1,1,rn+4,c,Ei/2+.05,.5,1.8),s(.1,.55,rn+4,c,Ei/2+.05,Wi-.275,1.8);let u=document.createElement("canvas");u.width=8,u.height=128;let p=u.getContext("2d"),_=p.createLinearGradient(0,0,0,128);_.addColorStop(0,"#6fb0e6"),_.addColorStop(.62,"#cfe6f3"),_.addColorStop(.64,"#6d8f55"),_.addColorStop(1,"#4d6e3c"),p.fillStyle=_,p.fillRect(0,0,8,128);let m=new ai(u);m.colorSpace=Te;let g=new Lt(new Ye(14,4),new xn({map:m}));g.position.set(Ei/2+.6,1.8,.4),g.rotation.y=-Math.PI/2,t.add(g);for(let W of[-1.95,-.55,.85,2.2,3.6])s(.08,1.5,.07,e("#f5f5f2",.5),Ei/2+.02,1.72,W);s(2.7,1.15,.05,e("#8a6a45",.6),-.35,1.72,-rn/2+.03),s(2.56,1.02,.03,e("#24493a",.9),-.35,1.72,-rn/2+.055),s(2.5,.04,.1,e("#a98455",.6),-.35,1.14,-rn/2+.09);let v=document.createElement("canvas");v.width=640,v.height=256;let S=v.getContext("2d");S.fillStyle="rgba(240,245,238,.88)",S.font='600 54px "IBM Plex Sans KR","Malgun Gothic",sans-serif',S.fillText("\uC9C0\uAD6C\uC758 \uCE35\uC0C1 \uAD6C\uC870",34,84),S.lineWidth=4,S.strokeStyle="rgba(240,245,238,.8)";for(let W of[70,46,20])S.beginPath(),S.arc(520,150,W,0,7),S.stroke();S.font='36px "IBM Plex Sans KR","Malgun Gothic",sans-serif',S.fillText("\uC9C0\uAC01, \uB9E8\uD2C0, \uC678\uD575, \uB0B4\uD575",34,160);let M=new ai(v);M.colorSpace=Te;let A=new Lt(new Ye(2.4,.96),new xn({map:M,transparent:!0}));A.position.set(-.35,1.74,-rn/2+.075),t.add(A);let b=n(new mn(.17,.17,.05,40),e("#f4f2ea",.5),1.55,2.35,-rn/2+.04);b.rotation.x=Math.PI/2,s(.012,.1,.01,e("#222"),1.55,2.4,-rn/2+.075),s(.08,.012,.01,e("#222"),1.585,2.35,-rn/2+.075);let x=this.sh=new fe;x.position.set(1.62,0,-rn/2+.24),t.add(x);let T=e("#b08a5c",.65);s(.04,1.35,.34,T,-.5,.675,0,x),s(.04,1.35,.34,T,.5,.675,0,x);for(let W of[.05,.48,.91,1.33])s(1.02,.035,.34,T,0,W,0,x);s(1,1.33,.02,e("#97754c"),0,.67,-.16,x);let P=["#a9483f","#39617f","#d1a24a","#4f7a55","#7a5a86","#c9c3b2","#2f3b4a","#b86a3c"];this.bk=[],[.5,.93,1.35].forEach((W,tt)=>{let rt=-.44;for(let At=0;At<(tt===2?7:12)&&rt<.42;At++){let X=.045+(At*7+tt*3)%4*.012,lt=.24+(At*5+tt)%4*.025,mt=s(X,lt,.2,e(P[(At*3+tt*2)%8],.75),rt+X/2,W+lt/2,.03,x);rt+=X+.004,this.bk.push({o:mt,h:lt,w:X,x0:mt.position.x,y0:mt.position.y,r:tt,k:(At*13+tt*7)%10/10})}}),this.ds=[];let C=e("#d9b98a",.5),D=e("#5c646b",.45,{metalness:.5}),O=e("#4f7f93",.6);[[-1.35,-.55],[.15,-.55],[-1.35,.85],[.15,.85]].forEach(([W,tt],rt)=>{let At=new fe;At.position.set(W,0,tt),t.add(At),s(.92,.035,.58,C,0,.74,0,At),s(.8,.1,.44,e("#8a9299",.6),0,.67,-.02,At);for(let mt of[-1,1])for(let It of[-1,1])s(.03,.73,.03,D,mt*.41,.365,It*.24,At);let X=new fe;X.position.set(0,0,.58),At.add(X),s(.42,.03,.4,O,0,.44,0,X),s(.42,.3,.03,O,0,.78,.2,X);for(let mt of[-1,1])for(let It of[-1,1])s(.025,It>0?.9:.43,.025,D,mt*.19,It>0?.45:.215,It*.18,X);this.ds.push({d:At,x:W,z:tt,k:rt*.7}),At.ch=X,rt!==1&&s(.2,.018,.27,e(rt?"#f2f0e6":"#e9d9a8"),-.18,.767,.02,At);let lt=n(new mn(.008,.008,.17,8),e(["#d85a44","#2f6fae","#3b8a57","#e0a437"][rt]),.1,.767,.08,At);lt.rotation.set(0,.5,Math.PI/2),At.pn=lt});let L=new oi({color:"#dff0f4",transparent:!0,opacity:.28,roughness:.08}),B=this.bot=new fe;B.position.set(.45,.757,-.62),t.add(B);let z=new Lt(new mn(.045,.045,.2,28,1,!0),L);z.position.y=.1,B.add(z);let $=n(new mn(.022,.022,.03,20),e("#2f7fc0",.5),0,.225,0,B);this.wt=new Lt(new mn(.042,.042,.12,28),new oi({color:"#6fb6dc",transparent:!0,opacity:.62,roughness:.1})),this.wt.position.y=.063,B.add(this.wt),this.wy=Float32Array.from(this.wt.geometry.attributes.position.array),n(new mn(.13,.1,.2,24),e("#b5653f",.85),-1.95,.1,-1.6);let H=e("#4e8a4a",.7);this.lv=[];for(let W=0;W<9;W++){let tt=new Lt(new _n(.1,14,10),H);tt.scale.set(.5,2.4,.22),tt.position.set(-1.95,.2,-1.6),tt.geometry.translate(0,.1,0),tt.rotation.set(.45*Math.cos(W*2.4),W*2.4,.5*Math.sin(W*1.7)),tt.castShadow=!0,t.add(tt),this.lv.push([tt,tt.rotation.x,tt.rotation.z])}let j=260,Y=new Float32Array(j*3);this.du=new $r(new Ce().setAttribute("position",new Oe(Y,3)),new $s({color:"#f3efe2",size:.028,transparent:!0,opacity:0,depthWrite:!1})),this.du.frustumCulled=!1,t.add(this.du),this.lp=[[-1,-.35],[.95,-.35]].map(([W,tt])=>{let rt=new fe;rt.position.set(W,Wi-.02,tt),t.add(rt);for(let X of[-.45,.45])s(.008,.55,.008,e("#777"),X,-.275,0,rt);s(1.1,.05,.16,e("#f3f3ee",.5),0,-.57,0,rt);let At=new Lt(new en(1.04,.02,.12),new xn({color:"#fffbe8"}));return At.position.y=-.6,rt.add(At),rt}),this.lt=new ls("#fff2d8",3.2,8,1.6),this.lt.position.set(0,2.2,.2),t.add(this.lt),this.c={k:"",t:0}}sim(t){let e=Math.ceil(Au(t)*60)+2,n=new Float32Array(e*6),s=0,r=0,a=0,o=0,l=0,c=0,h=0,f=fr(0,t),d={x:0,z:0},u=1/60;for(let p=1;p<e;p++){let _=fr(p*u,t),m=(_.x-f.x)/u,g=(_.z-f.z)/u,v=yc((m-d.x)/u,-14,14),S=yc((g-d.z)/u,-14,14);f=_,d={x:m,z:g},r+=(-17.5*s-.42*r-2.5*v-_.p*1.2*Math.sin(p*.9))*u,s+=r*u,o+=(-17.5*a-.42*o+2.5*S)*u,a+=o*u,c+=(-230*l-5*c+18*v+_.p*26*Math.sin(p*.8))*u,l+=c*u,h+=Math.abs(v)>4.5?(Math.abs(v)-4.5)*.0011:0,n.set([s,a,yc(l,-.5,.5),h,0,0],p*6)}this.A=n,this.n=e,this.km=t,this.bk.forEach(p=>{let _=p.r===2&&p.k>.25?.1+p.k*.42:p.r===1&&p.k>.75?.18+p.k*.4:9;p.tf=1e9;for(let m=0;m<e;m++)if(n[m*6+3]>_){p.tf=m/60;break}})}set(t,e,n,s=0){this.ds[3].d.ch.position.z=.58+s*1.1,this.ds[3].d.ch.visible=s<.9,this.km!==e&&this.sim(e);let r=Math.min(this.n-1,Math.max(0,Math.round(t*60)))*6,a=this.A,o=this.G=fr(t,e);this.lp.forEach((u,p)=>u.rotation.set(a[r+1]*(p?.92:1),0,a[r]*(p?.9:1)));let l=this.wt.geometry.attributes.position;for(let u=0;u<l.count;u++){let p=this.wy[u*3],_=this.wy[u*3+1];l.setY(u,_>0?_+p*a[r+2]*2.2+.004*o.p*Math.sin(p*240+t*40):_)}l.needsUpdate=!0;let c=a[r+3];this.ds.forEach(({d:u,x:p,z:_,k:m})=>{u.position.set(p+.5*Math.min(.16,c*.35)*Math.sin(m*5+1),Math.abs(o.y)*.5,_+.4*Math.min(.16,c*.3)*Math.cos(m*3)),u.rotation.y=Math.min(.12,c*.22)*Math.sin(m*9+2),u.children[u.children.indexOf(u.pn)].position.x=.1+Math.min(.3,c*.6)*Math.sin(m*4+1)}),this.bot.rotation.z=o.s*.06*Math.sin(t*9.3+.8),this.bk.forEach(u=>{let p=Math.min(1,c*1.6),_=yc((t-u.tf)/.55),m=u.o,g=.02+u.w/2;_>0?(m.position.set(u.x0+(u.k-.5)*.5*_,Math.max(g,u.y0-(u.y0+.1)*_*_*1.25),.03+.62*Math.sqrt(_)+u.k*.35*_),m.rotation.set(_*1.55,u.k*3*_,_*1.4)):(m.position.set(u.x0,u.y0,.03),m.rotation.set(0,0,-p*.1*Math.sin(u.k*7)+o.s*.12*Math.sin(t*9+u.k*6)))}),this.lv.forEach(([u,p,_],m)=>{u.rotation.x=p+a[r+1]*.5,u.rotation.z=_+a[r]*.6+o.p*.05*Math.sin(t*40+m)}),this.sh.rotation.z=o.s*.012*Math.sin(t*9.3);let h=$e+ui(e),f=this.du.geometry.attributes.position,d=u=>{let p=Math.sin(u*91.7)*47453.5;return p-Math.floor(p)};for(let u=0;u<f.count;u++){let p=h+.3+d(u)*7,_=t-p,m=_<0?0:Math.min(2.95,_*(.35+.5*d(u+.3)));f.setXYZ(u,(d(u+.1)-.5)*4.4+.05*Math.sin(t*2+u),_<0||m>=2.95?-9:2.96-m,(d(u+.7)-.5)*3.6+.05*Math.cos(t*1.7+u))}return f.needsUpdate=!0,this.du.material.opacity=e<70?.75:.35,this.lt.intensity=3.2*(o.s>.35&&!n?.86+.14*Math.sin(t*3.1):1),o}};var Fa=.03,Sc=class{constructor(){this.g=new fe,this.m=new Lt(new Ye(2,2),new Pe({depthTest:!1,depthWrite:!1,uniforms:{u:{value:0},tm:{value:0},rs:{value:new ot(1,1)}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform float u,tm;uniform vec2 rs;${Ia}
float gz(float x){return exp(-x*x);}
float fb(vec3 p){return ns(p)*.5+ns(p*2.1+3.)*.27+ns(p*4.3+7.)*.15+ns(p*8.7)*.08;}
vec2 cell(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec3 k=vec3(i+g,1.);vec2 o=vec2(h3(k),h3(k+5.));float d=length(g+o-f);if(d<a){b=a;a=d;id=h3(k+9.);}else b=min(b,d);}return vec2(b-a,id);}
float cid=0.;
/* \uAE4A\uC774\uB9C8\uB2E4 \uB2E4\uB978 \uC554\uC11D. \uB3CC\uB824\uC8FC\uB294 \uAC12: \uC0C9\uACFC \uB192\uB0AE\uC774 */
vec4 rock(vec2 q,float s){float n=fb(vec3(q*2.2,1.)),f=ns(vec3(q*26.,2.)),k=ns(vec3(q*15.,8.));vec2 c=cell(q*13.+n*1.2);cid=c.y;vec3 a;float h=n;
 if(s<.2){float t=smoothstep(.09,.13,s+.012*(n-.5));vec3 gr=mix(vec3(.62,.54,.48),vec3(.80,.74,.68),c.y);gr=mix(gr,vec3(.70,.47,.40),step(.72,c.y)*.8);gr=mix(gr,vec3(.12,.12,.13),smoothstep(.66,.74,k));vec3 gb=mix(vec3(.16,.17,.18),vec3(.33,.34,.34),step(.55,c.y));a=mix(gr,gb,t);h=n*.9+.02*c.x+.1*f;if(s<.012)a=mix(vec3(.36,.25,.16)*(.7+.6*f),a,smoothstep(.006,.012,s+.006*n));}
 else{float t=(s-.2)/.2;vec3 pe=mix(vec3(.27,.36,.13),vec3(.45,.52,.22),c.y);pe=mix(pe,vec3(.10,.13,.09),step(.8,c.y));pe=mix(pe,vec3(.42,.07,.09),smoothstep(.76,.8,k));vec3 rw=mix(vec3(.16,.24,.34),vec3(.27,.36,.45),c.y);vec3 br=mix(vec3(.30,.22,.15),vec3(.45,.34,.23),c.y);br=mix(br,vec3(.17,.13,.12),step(.78,c.y));a=mix(pe,rw,smoothstep(.13,.15,t+.02*(n-.5)));a=mix(a,br,smoothstep(.222,.237,t+.02*(n-.5)));h=n*.88+.02*smoothstep(0.,.3,c.x)+.1*f;}
 return vec4(a,h);}
void main(){vec2 p=v;p.x*=rs.x/rs.y;float asp=rs.x/rs.y;
 // \uCC3D\uD2C0
 vec2 b=vec2(asp,1.)-.085;float R=min(.5,b.x);vec2 d2=abs(p)-(b-R);float sd=length(max(d2,0.))+min(max(d2.x,d2.y),0.)-R;
 vec2 e=p*(1.+.05*dot(p,p));float s=u-e.y*${Fa.toFixed(3)};vec2 q=vec2(e.x,-s/${Fa.toFixed(3)});vec3 c;
 vec2 L=p-vec2(0.,.05);float lamp=exp(-dot(L,L)*.95);
 float hot=clamp((s-.2)/.2,0.,1.);
 if(s<0.){c=mix(vec3(.50,.70,.86),vec3(.80,.90,.95),clamp(-e.y*.5+.6,0.,1.));float gr=ns(vec3(q.x*40.,3.,1.))*.07+.02;if(-s/${Fa.toFixed(3)}<gr)c=vec3(.25,.38,.14)*(.7+.6*ns(vec3(q*60.,1.)));}
 else if(s<.4){float ex=.012;float hx=rock(q+vec2(ex,0.),s).w,hy=rock(q+vec2(0.,ex),s).w;vec4 r=rock(q,s);vec2 fa=vec2(fract(cid*7.13),fract(cid*13.7))-.5;vec3 N=normalize(vec3((r.w-hx)/ex*.15+fa.x*.55,(r.w-hy)/ex*.15+fa.y*.55,1.));vec3 Li=normalize(vec3(L*-.9+vec2(-.25,.3),.8));float df=max(0.,dot(N,Li));vec3 H=normalize(Li+vec3(0.,0.,1.));c=r.rgb*(.10+1.35*df*lamp)+vec3(.55)*pow(max(0.,dot(N,H)),30.)*lamp*.35;
  vec3 gl=mix(vec3(.55,.05,.0),vec3(1.,.36,.06),hot);c=mix(c,c*vec3(1.25,.72,.5),smoothstep(.1,.7,hot));c+=gl*(.16+.30*r.w)*smoothstep(.02,.75,hot)*(.7+.5*hot);
  c=mix(c,vec3(1.,.86,.6),.75*gz((s-.2)/.0009));}
 else if(s<.6){vec2 w=q*1.1;float t=tm*.35;vec2 a=vec2(fb(vec3(w+vec2(t*.5,0.),t*.3)),fb(vec3(w+vec2(5.,t*.4),t*.25)));float f=fb(vec3(w*1.6+a*3.2,t*.3));float vein=pow(1.-abs(2.*f-1.),7.);c=mix(vec3(.62,.17,.02),vec3(1.,.55,.10),smoothstep(.3,.68,f));c=mix(c,vec3(1.,.90,.55),vein);float dd=(s-.4)/.2;c*=.84+.25*dd;c=mix(vec3(1.,.95,.75),c,smoothstep(0.,.0016,s-.4));}
 else{vec2 w=q*1.7;vec2 k=cell(w+.3*vec2(fb(vec3(w,1.)),fb(vec3(w,6.))));float an=k.y*6.283;vec3 N=normalize(vec3(cos(an)*.42,sin(an)*.42,1.));vec3 Li=normalize(vec3(L*-.9+vec2(-.25,.3),.8));float st=ns(vec3(dot(w,vec2(cos(an),sin(an)))*38.,k.y*9.,1.));float df=max(0.,dot(N,Li)),sp=pow(max(0.,dot(N,normalize(Li+vec3(0.,0.,1.)))),22.);c=mix(vec3(.80,.60,.33),vec3(1.,.90,.68),df*df)*(.80+.10*st)+vec3(1.,.95,.85)*sp*.30;c*=mix(.80,1.,smoothstep(.0,.035,k.x));c+=vec3(.20,.11,.02)*ns(vec3(w*.8,tm*.12));c*=.80+.32*lamp;c=mix(vec3(1.,.97,.85),c,smoothstep(0.,.0016,s-.6));}
 // \uB450\uAEBC\uC6B4 \uC720\uB9AC\uC640 \uAE08\uC18D \uD14C
 c*=1.-.42*smoothstep(-.34,0.,sd);c+=vec3(.75,.88,1.)*.10*smoothstep(.10,.0,abs(p.x*.8+p.y-.55*asp-.35))*step(sd,-.02);
 float px=2./rs.y;vec3 me=vec3(.20,.21,.225)*(.8+.3*ns(vec3(p*vec2(3.,160.),1.)));float ring=sd/.085;me*=.75+.55*(1.-abs(ring*2.-1.))+.25*p.y;vec2 bq=vec2(atan(p.y,p.x/asp)*2.5465,sd);me*=1.;c=mix(c,me,smoothstep(-px,px,sd));c=mix(c,vec3(.02),gz(sd/.008)*.9);
 gl_FragColor=vec4(pow(max(c,0.),vec3(.86)),1.);}`})),this.m.frustumCulled=!1,this.g.add(this.m)}set(t,e,n,s){let r=this.m.material.uniforms;r.u.value=t,r.tm.value=e,r.rs.value.set(n,s)}};var pr=(i=0,t=0,e=0)=>new F(i,t,e),Ru=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Cu=.25,Pu=.145;var Xi=7.6,Cp=i=>i<0||i>1?0:Math.sin(i*Math.PI*4)*Math.pow(Math.sin(i*Math.PI),2),Yi=[.2,.74],Pp=.24,vs=(i,t,e,n)=>({p:e==="s"?0:Cp((Cu*t-i)/Pp),s:e==="p"?0:Cp((Pu*t-i)/Pp)*(n&&i>Yi[0]?Math.exp(-(i-Yi[0])*34):1)}),Ve=i=>{let t=Math.sin(i*127.1)*43758.5453;return t-Math.floor(t)},bc=1.62,Ip=1.35,Ge=2048,Ny=436,Lp=.105,Dp=.17;function Np(i,t){let e=document.createElement("canvas");e.width=Ge,e.height=t?256:Ny;let n=e.getContext("2d"),s=e.height,r=(o,l,c)=>o+(l-o)*Ve(c);if(t){n.fillStyle="#6f8a47",n.fillRect(0,0,Ge,s);for(let o=0;o<5200;o++)n.fillStyle=["#5f7a3c","#7d9851","#86a05a","#66803f"][o%4],n.fillRect(Ve(o)*Ge,Ve(o+.5)*s,r(2,7,o+.2),r(2,5,o+.3));[[.06,.2,"#a98d57"],[.3,.44,"#8f9f4c"],[.47,.55,"#b39a62"]].forEach(([o,l,c],h)=>{n.fillStyle=c,n.fillRect(o*Ge,s*.1,(l-o)*Ge,s*.34),n.strokeStyle="rgba(60,45,20,.28)",n.lineWidth=2;for(let f=0;f<9;f++)n.beginPath(),n.moveTo(o*Ge,s*(.12+f*.035)),n.lineTo(l*Ge,s*(.12+f*.035)),n.stroke()}),n.fillStyle="#6d6f72",n.fillRect(0,s*.6,Ge,s*.12),n.strokeStyle="#e8e4d2",n.lineWidth=2,n.setLineDash([22,18]),n.beginPath(),n.moveTo(0,s*.66),n.lineTo(Ge,s*.66),n.stroke(),n.setLineDash([])}else{let o=[[0,.05,"#54702f"],[.05,.17,"#5b4129"],[.17,.34,"#8a6843"],[.34,.5,"#a58a62"],[.5,.72,"#8d7a63"],[.72,1.02,"#6f6a66"]],l=(c,h)=>Math.sin(c*.004+h*1.9)*5+Math.sin(c*.011+h)*3*(h?1:.3);o.forEach(([c,h,f],d)=>{n.fillStyle=f,n.beginPath(),n.moveTo(0,c*s+l(0,d));for(let u=0;u<=Ge;u+=16)n.lineTo(u,c*s+(d?l(u,d):0));n.lineTo(Ge,s),n.lineTo(0,s),n.fill();for(let u=0;u<(d===0?300:1500);u++){let p=r(c+.01,h,u+d*31+.1)*s,_=Ve(u+d*17)*Ge;n.fillStyle=u%2?"rgba(0,0,0,.13)":"rgba(255,240,215,.12)",n.fillRect(_,p,r(2,d===4?26:7,u+.7),r(1,3,u+.6))}});for(let c=0;c<230;c++){let h=c%3,f=(h===2?r(.75,.98,c):r(.36,.49,c))*s,d=Ve(c+.4)*Ge,u=h===2?r(5,16,c+.2):r(3,9,c+.2);n.save(),n.translate(d,f),n.rotate(Ve(c+.8)*3),n.fillStyle=["#b9ab93","#7d7265","#c9bfae","#96887a"][c%4],n.beginPath(),n.ellipse(0,0,u,u*.66,0,0,7),n.fill(),n.strokeStyle="rgba(0,0,0,.3)",n.lineWidth=1.5,n.stroke(),n.restore()}n.strokeStyle="rgba(40,28,14,.7)";for(let c=0;c<46;c++){let h=Ve(c+.33)*Ge;n.lineWidth=r(1,3,c),n.beginPath(),n.moveTo(h,s*.05),n.quadraticCurveTo(h+r(-14,14,c),s*.1,h+r(-18,18,c+.5),s*r(.12,.2,c)),n.stroke()}n.strokeStyle="rgba(255,255,255,.34)",n.lineWidth=2.4;for(let c=1;c<40;c++)n.beginPath(),n.moveTo(c/40*Ge,s*.05),n.lineTo(c/40*Ge,s),n.stroke();for(let c=1;c<8;c++)n.beginPath(),n.moveTo(0,c/8*s),n.lineTo(Ge,c/8*s),n.stroke()}if(i){let o=Yi[0]*Ge,l=Yi[1]*Ge,c=n.createLinearGradient(0,0,0,s);if(t){n.fillStyle="#3d7fa8",n.fillRect(o,0,l-o,s);for(let h=0;h<260;h++)n.fillStyle="rgba(210,240,255,.16)",n.fillRect(o+Ve(h)*(l-o-60),Ve(h+.5)*s,r(20,70,h),2)}else{c.addColorStop(0,"#5fb0d6"),c.addColorStop(.12,"#3b86b2"),c.addColorStop(1,"#173f63"),n.fillStyle=c,n.fillRect(o,0,l-o,s);for(let h=0;h<420;h++)n.fillStyle=`rgba(215,240,255,${r(.12,.5,h)})`,n.beginPath(),n.arc(o+Ve(h+.2)*(l-o),s*(.03+.95*Ve(h+.6)),r(1.5,5.5,h+.9),0,7),n.fill();n.strokeStyle="rgba(20,30,40,.6)",n.lineWidth=5;for(let h of[o,l])n.beginPath(),n.moveTo(h,0),n.lineTo(h,s),n.stroke()}}let a=new ai(e);return a.colorSpace=Te,a.anisotropy=8,a}var Tc=class{constructor(){this.g=new fe;let t=(l,c=.85,h={})=>new Be({color:l,roughness:c,...h});this.tx=[0,1].map(l=>[Np(l,0),Np(l,1)]);let e=l=>new Be({roughness:.92,vertexColors:!0,...l});this.mf=e({map:this.tx[0][0]}),this.mt=e({map:this.tx[0][1]}),this.ms=e({color:"#7d6b55"});let n=this.G=new en(Xi,bc,Ip,240,8,4);this.P0=Float32Array.from(n.attributes.position.array),this.N0=Float32Array.from(n.attributes.normal.array),n.setAttribute("color",new Oe(new Float32Array(this.P0.length).fill(1),3)),this.m=new Lt(n,[this.ms,this.ms,this.mt,this.ms,this.mf,this.ms]),this.m.castShadow=this.m.receiveShadow=!0,this.m.frustumCulled=!1,this.g.add(this.m),this.on=[];let s=(l,c,h,f=1)=>{let d=new fe;d.scale.setScalar(f),h(d,(p,_,m,g,v,S,M)=>{let A=new Lt(new en(p,_,m),g);return A.position.set(v,S,M),A.castShadow=A.receiveShadow=!0,d.add(A),A}),this.g.add(d),this.on.push({h:d,u:l,z:c})},r=(l,c,h)=>(f,d)=>{let u=h?.5:.3;d(.5,u,.42,t(l,.8),0,u/2,0);let p=new bi;p.moveTo(-.3,0),p.lineTo(.3,0),p.lineTo(0,.2);let _=new Lt(new Bi(p,{depth:.5,bevelEnabled:!1}),t(c,.75));_.position.set(0,u,-.25),_.castShadow=!0,f.add(_),d(.09,.17,.01,t("#5a3d2a"),-.12,.085,.213);let m=t("#a8cfe0",.25);d(.1,.09,.01,m,.1,.17,.213),h&&(d(.1,.09,.01,m,.1,.38,.213),d(.1,.09,.01,m,-.12,.38,.213)),d(.05,.12,.05,t("#8a5a44"),.14,u+.15,-.08)},a=l=>(c,h)=>{let f=new Lt(new mn(.018,.028,.2,8),t("#6b4f36"));f.position.y=.1,c.add(f);let d=t(["#4d7a42","#5d8a45","#3f6b3d"][l%3]);[[0,.3,.13],[.06,.25,.09],[-.06,.26,.1],[0,.38,.09]].forEach(([u,p,_],m)=>{let g=new Lt(new as(_,2),d);g.position.set(u,p,m%2?.04:-.02),g.castShadow=!0,c.add(g)})},o=(l,c)=>{c(.025,.62,.025,t("#7b6a58"),0,.31,0),c(.2,.02,.02,t("#7b6a58"),0,.56,0)};s(.9,-.12,r("#ece6d8","#9b4a36"),1.05),s(.8,-.3,r("#d9dfe2","#55606b",1),.95),s(.97,-.42,r("#e8d9b8","#6d7f55"),.8),[[.03,-.45],[.09,.42],[.17,-.5],[.24,.45],[.31,-.5],[.4,.45],[.47,-.5],[.56,.46],[.63,-.48],[.7,.44],[.755,-.5],[.86,-.52],[.985,.4],[.83,.42]].forEach(([l,c],h)=>s(l,c,a(h),.8+.4*Ve(h+.3)));for(let l of[.05,.22,.39,.56,.73])s(l,.02,o,.9);this.o=new Lt(new _n(.075,28,20),new Be({color:"#ff9a3c",roughness:.4,emissive:"#7a3200",emissiveIntensity:.5})),this.o.castShadow=!0,this.g.add(this.o),this.src=new Lt(new as(.13,2),new xn({color:"#ff7a4a"})),this.g.add(this.src),this.lq=-1}set(t,e,n){let s=this.G,r=s.attributes.position,a=s.attributes.color,o=s.attributes.normal,l=241,c=this.X||(this.X=Array.from({length:l},()=>({})));if(this.lq!==n){this.lq=n;let u=n?1:0;this.mf.map=this.tx[u][0],this.mt.map=this.tx[u][1],this.mf.needsUpdate=this.mt.needsUpdate=!0}for(let u=0;u<l;u++){let p=u/(l-1),_=vs(p,t,e,n),m=.004,g=(vs(p+m,t,e,n).p-vs(p-m,t,e,n).p)/(2*m)*Lp/Xi,v=(vs(p+m,t,e,n).s-vs(p-m,t,e,n).s)/(2*m)*Dp/Xi,S=c[u];S.x=_.p*Lp,S.y=_.s*Dp,S.sl=v;let M=g<0?1+Math.min(1.5,-g*2.6):1-Math.min(.55,g*.95),A=Ru(Math.abs(_.s)*1.4,0,.85);S.r=M*(1-.68*A),S.g=M*(1+.02*A),S.b=M*(1+1.15*A)}for(let u=0;u<r.count;u++){let p=this.P0[u*3],_=Math.round((p/Xi+.5)*(l-1)),m=c[_],g=this.P0[u*3+1]+m.y,v=_/(l-1);n&&v>Yi[0]+.004&&v<Yi[1]-.004&&this.P0[u*3+1]>bc/2-.01&&(g=bc/2-.06+.014*Math.sin(t*3+p*9)+.01*Math.sin(t*2.1-p*15)),r.setXYZ(u,p+m.x,g,this.P0[u*3+2]),a.setXYZ(u,m.r,m.g,m.b),this.N0[u*3+1]>.5&&o.setXYZ(u,-m.sl,1,0)}r.needsUpdate=a.needsUpdate=o.needsUpdate=!0;let h=u=>c[Math.round(u*(l-1))];this.on.forEach(({h:u,u:p,z:_},m)=>{let g=h(p),v=n&&p>Yi[0]-.02&&p<Yi[1]+.02;u.visible=!v,u.position.set((p-.5)*Xi+g.x*1.15,bc/2+g.y,_),u.rotation.z=g.sl*.75-g.x*.35});let f=22/39,d=h(f);this.o.position.set((f-.5)*Xi+d.x,.12+d.y,Ip/2+.02),this.mk=this.o.position,this.src.position.set(-Xi/2-.2,-.1,0),this.src.scale.setScalar(1+.35*Math.sin(t*9)*Math.exp(-t*.5))}extent(){return[Xi/2+.55,1.62]}},qi=i=>i<-.3?.42*Math.exp(-Math.pow((i+2.6)/1,2))+.1+.05*Math.sin(i*5)+.03*Math.sin(i*13):i<1?.1-(i+.3)/1.3*.55:-.45-.03*Math.sin(i*4),Oa=i=>i<-.6?-3.33-.75*Math.exp(-Math.pow((i+2.6)/1.1,2)):i<1.3?-3.35+(i+.6)/1.9*2.38:-.97+.012*Math.sin(i*3),Eu=(i,t,e,n,s,r="#fff")=>{let a=document.createElement("canvas");a.width=a.height=512;let o=a.getContext("2d");o.fillStyle=i,o.fillRect(0,0,512,512);for(let c=0;c<e;c++){let h=Ve(c+.13)*512,f=Ve(c+.71)*512,d=n*(.35+Ve(c+.37)),u=3+Math.floor(Ve(c+.9)*4),p=Ve(c+.5)*6;o.fillStyle=t[c%t.length];for(let _ of[-512,0,512])for(let m of[-512,0,512])if(!(h+_<-20||h+_>532||f+m<-20||f+m>532)){o.beginPath();for(let g=0;g<u;g++){let v=p+g/u*6.283,S=d*(.6+.6*Ve(c*7+g));o.lineTo(h+_+Math.cos(v)*S,f+m+Math.sin(v)*S*.8)}o.fill()}}if(s){o.strokeStyle="rgba(0,0,0,.34)";for(let c=0;c<s;c++){o.lineWidth=1+Ve(c)*1.6;let h=(c+.5)/s*512;o.beginPath(),o.moveTo(h,0);for(let f=0;f<=512;f+=32)o.lineTo(h+7*Math.sin(f/512*6.283*2+c),f);o.stroke()}}let l=new ai(a);return l.wrapS=l.wrapT=Ui,l.repeat.set(.55,.55),l.colorSpace=Te,l.anisotropy=8,new Be({map:l,roughness:.9,color:r})},mr=-.98,ys=2.55,wc=class{constructor(){this.g=new fe;let t=2.4,e=Array.from({length:91},(A,b)=>-4.2+b*8.4/90),n=(A,b,x,T=t,P=0)=>{let C=new bi;e.forEach((L,B)=>B?C.lineTo(L,A(L)):C.moveTo(L,A(L))),[...e].reverse().forEach(L=>C.lineTo(L,b(L)));let D=new Bi(C,{depth:T,bevelEnabled:!1,curveSegments:1}),O=new Lt(D,x);return O.position.z=-T/2+P,O.castShadow=O.receiveShadow=!0,this.g.add(O),O},s=(A,b=.05,x=.45)=>bp(new Be({color:A,roughness:.9}),b,x,!1),r=(A,b,x,T,P)=>{let C=new bi,D=(z,$)=>Array.from({length:60},(H,j)=>z+($-z)*j/59),O=D(x?A:T,b),L=x?D(A,x):D(A,b);O.forEach((z,$)=>$?C.lineTo(z,qi(z)):C.moveTo(z,qi(z))),L.reverse().forEach(z=>C.lineTo(z,Oa(z)));let B=new Lt(new Bi(C,{depth:t,bevelEnabled:!1}),P);B.position.z=-t/2,B.castShadow=B.receiveShadow=!0,this.g.add(B)};r(-4.2,.1,1,0,Eu("#bfae98",["#d9ccb9","#a99680","#8f7d6b","#c99f8b","#3c3a39","#e6dccd","#b59f88"],2600,8,0,"#b8aea4")),r(1,4.2,0,.1,Eu("#4a4d50",["#565a5e","#3c3f42","#646a6e","#2f3234","#50565a"],2200,6,16));let a=new Yr(new Ce().setFromPoints(e.map(A=>pr(A,Oa(A),t/2+.02))),new Ys({color:"#ffe2b0"}));this.g.add(a),n(Oa,()=>-5.6,Eu("#8c3c1c",["#a04a22","#7a3217","#b0562a","#6b2a13","#94401d","#8a5a22"],2400,10));let o=n(A=>0,A=>Math.min(0,qi(A)),new oi({color:"#2c6f9e",transparent:!0,opacity:.72,roughness:.18,clearcoat:.6}),t-.02);o.castShadow=!1;let l=new Ye(4.05,t,80,14);l.rotateX(-Math.PI/2);let c=l.attributes.position;for(let A=0;A<c.count;A++){let b=c.getX(A)-2.17,x=c.getZ(A);c.setXYZ(A,b,qi(b)+.012,x)}l.computeVertexNormals();let h=new Float32Array(c.count*3);for(let A=0;A<c.count;A++){let b=c.getY(A);new Ht("#6f8a4c").lerp(new Ht("#e9ecec"),Ru((b-.36)/.1)).lerp(new Ht("#b9a679"),Ru((.1-b)/.08)).toArray(h,A*3)}l.setAttribute("color",new Oe(h,3));let f=new Lt(l,new Be({vertexColors:!0,roughness:.95}));f.receiveShadow=!0,this.g.add(f),this.g.position.y=2.55;let d=(A,b=.5,x=.3)=>new Be({color:A,roughness:b,metalness:x}),u=(A,b,x,T,P)=>{let C=x.clone().sub(b),D=new Lt(new mn(T,T,C.length(),8),P);D.position.copy(b).lerp(x,.5),D.quaternion.setFromUnitVectors(pr(0,1,0),C.normalize()),D.castShadow=!0,A.add(D)},p=(A,b,x,T,P,C,D,O)=>{let L=new Lt(new en(b,x,T),P);return L.position.set(C,D,O),L.castShadow=L.receiveShadow=!0,A.add(L),L},_=(A,b,x,T,P)=>{let C=[[-1,-1],[1,-1],[1,1],[-1,1]],D=(O,L)=>pr(C[O%4][0]*x*(1-L*.72),T+b*L,C[O%4][1]*x*(1-L*.72));for(let O=0;O<4;O++){u(A,D(O,0),D(O,1),.014,P);for(let L=0;L<4;L++)u(A,D(O,L/4),D(O+1,(L+1)/4),.008,P),u(A,D(O,(L+1)/4),D(O+1,(L+1)/4),.008,P)}};this.rig=new fe;let m=this.rA=new fe,g=this.rB=new fe;this.rig.add(m,g),this.g.add(this.rig),m.position.set(mr,qi(mr),t/2-.2),_(m,.95,.17,.05,d("#d8452f")),p(m,.5,.06,.36,d("#6d7176",.8,0),0,.03,0),p(m,.2,.13,.16,d("#e8e4d8",.8,0),-.42,.07,-.05),p(m,.16,.1,.14,d("#3d6f94",.8,0),.42,.06,-.08),g.position.set(ys,0,t/2-.24);let v=new bi;v.moveTo(-.62,.14),v.lineTo(.6,.14),v.lineTo(.8,.2),v.lineTo(.62,-.07),v.lineTo(-.55,-.07),v.closePath();let S=new Lt(new Bi(v,{depth:.3,bevelEnabled:!1}),d("#b5372b",.6,.1));S.position.z=-.15,S.castShadow=!0,g.add(S),p(g,.2,.24,.24,d("#f1efe8",.7,0),-.43,.26,0),p(g,.12,.08,.2,d("#f1efe8",.7,0),-.43,.42,0),_(g,.72,.11,.14,d("#f0c23b")),u(g,pr(.38,.14,0),pr(.62,.5,0),.012,d("#f0c23b"));let M=()=>{let A=new fe,b=new Lt(new Ye(1,1),new xn({color:"#0b0c0e"})),x=new Lt(new mn(.016,.016,1,10),d("#c9ced3",.3,.8)),T=new Lt(new Qr(.055,.13,6),new Be({color:"#ffd24a",emissive:"#ff9a1f",emissiveIntensity:.7,roughness:.4}));T.rotation.x=Math.PI;let P=new Mi(new as(.018,0),new xn({color:"#ffcf8a"}),14);return P.frustumCulled=!1,A.add(b,x,T,P),this.g.add(A),{g:A,h:b,p:x,b:T,sp:P}};this.hA=M(),this.hB=M(),this.Z=t/2+.035}set(t,e,n=!0,s=!1){this.rig.visible=n;let r={A:(qi(mr)-Oa(mr))*10,B:-Oa(ys)*10};this.E=r,this.P={};for(let a of["A","B"]){let o=this["h"+a],l=a==="A"?mr:ys,c=a==="A"?qi(mr):0,h=Math.min(t,r[a]),f=Math.max(1e-4,h/10),d=a==="B"?-qi(ys):0,u=this.Z;o.g.visible=n&&t>.02,o.p.scale.y=f,o.p.position.set(l,c-f/2,u);let p=Math.max(1e-4,f-d);o.h.visible=f>d,o.h.scale.set(.085,p,1),o.h.position.set(l,c-d-p/2,u-.018),o.b.position.set(l,c-f-.03,u),o.b.rotation.y=s?e*14:0;let _=s&&h<r[a]&&f>d;if(o.sp.visible=_,_){let m=new Qt;for(let g=0;g<14;g++){let v=(e*1.9+g/14)%1,S=g*2.4;m.makeScale(1-v,1-v,1-v),m.setPosition(l+Math.cos(S)*v*.2,c-f+v*.22,u+.03+v*.05),o.sp.setMatrixAt(g,m)}o.sp.instanceMatrix.needsUpdate=!0}this.P[a]=pr(l,c-f,u),this.P["n"+a]=h>=r[a]-.01}this.rB.position.y=.02+.018*Math.sin(e*1.4),this.rB.rotation.z=.018*Math.sin(e*1.1)}extent(){return[4.7,3.5]}};var ct=i=>document.querySelector(i),Sn=i=>[...document.querySelectorAll(i)],In=matchMedia("(prefers-reduced-motion: reduce)"),Fu=i=>Math.floor(Math.random()*i),vr=(i=0,t=0,e=0)=>new F(i,t,e),ln=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Pn=(i,t,e)=>i+(t-i)*e,gr=(i,t,e)=>{let n=ln((e-i)/(t-i));return n*n*(3-2*n)},an=i=>i*Math.PI/180,ka=i=>`${Math.floor(Math.round(i)/60)}\uBD84 ${String(Math.round(i)%60).padStart(2,"0")}\uCD08`,cn=i=>i.toLocaleString("ko-KR"),Xp=cr(Ai),Va=hr(0,Xp),qp=hr(1,Xp),Uy=Va[1].filter(i=>i[0]>141),Fy=Va[2].filter(i=>i[0]<128).reduce((i,t)=>Math.min(i,t[1]),1e9),Dc=i=>{let t=Ca(Va[0],i),e=Ca(Uy,i),n=i>=126?Ca(Va[2],i,1.2):i>=110?Fy:null;return t?{t,k:"direct"}:i>=142?{t:Math.min(...[e,n].filter(Boolean)),k:"core"}:n?{t:n,k:"weak"}:null},Nc=i=>Ca(qp[0],i,.8),Up=(i,t)=>{let e=0;for(let[n,s]of i)s<=t&&n>e&&(e=n);return e*Math.PI/180},E={tab:"earth",t:{wave:0,earth:0,deep:0,room:0,size:0,crust:0},size:!1,gs:{c:.78,i:.4,on:!1},room:!1,duck:!1,dk:0,dkAt:null,km:40,snd:!1,port:!1,play:!1,to:null,tw:null,slow:!1,lab:!0,yaw:0,pit:0,zoom:1,mode:"both",liq:!1,qk:"mx",g:{rc:2e3,liq:!1,ri:0},won:!1,rv:0,crust:!1,seen:!1,quiz:null},Jt=()=>E.tab==="wave"&&E.room?"room":E.tab==="deep"&&E.size?"size":E.tab==="deep"&&E.crust?"crust":E.tab,Ou=()=>hc.find(i=>i.k===E.qk),Tr=()=>vp(Ou().at,Su),dn={wave:{max:10,sp:1,rep:[0,2.2,4.3,7.1,10],n:["\uCD9C\uBC1C","\uC774\uB3D9","P\uD30C \uB3C4\uCC29","S\uD30C \uB3C4\uCC29","\uB05D"],b:[0,.05,3.6,6.2,9.4,10]},earth:{max:27,sp:.95,rep:[0,1,4.5,9.2,21.3,27],n:["\uC9C0\uC9C4","\uC790\uB974\uAE30","\uB9E8\uD2C0","\uD575","\uBC18\uB300\uD3B8","\uACB0\uACFC"],b:[0,.5,2.4,8.4,17.5,26.4,27]},size:{max:4,sp:.42,rep:[0,1.75,2.8,4],n:["\uC5B4\uB9BC","\uAEBC\uB0B4\uAE30","\uACAC\uC8FC\uAE30","\uBD80\uD53C"],b:[0,.5,1.95,3,4]},crust:{max:36,sp:2.3,rep:[0,4.8,10.2,12.3,36],n:["\uCD9C\uBC1C","\uBC14\uB2E4 \uBC11","\uD574\uC591 \uB05D","12 km","\uB300\uB959 \uB05D"],b:[0,.05,9.9,12,35.85,36]},deep:{max:6371,rep:[12,1500,4e3,5800,6371],n:["\uC9C0\uAC01","\uB9E8\uD2C0","\uC678\uD575","\uB0B4\uD575","\uC911\uC2EC"],b:[0,35,2891,5150,6311,6371]}},Yp=i=>{E.km=i,E.duck=!1,E.dkAt=null;let t=ui(i),e=Au(i);dn.room={max:e,sp:1,rep:[0,$e+.05,$e+t+.05,e],n:["\uD3C9\uC18C","P\uD30C","S\uD30C","\uB05D"],b:[0,$e,$e+t,$e+t+9,e]}};Yp(40);var Uc=(i,t)=>{let e=dn[i].b,n=0;for(;n<e.length-2&&t>=e[n+1];)n++;return n},Sr=(i,t)=>{let e=dn[i].b,n=e.length-1,s=Uc(i,t);return(s+ln((t-e[s])/(e[s+1]-e[s])))/n},Bu=(i,t)=>{let e=dn[i].b,n=e.length-1,s=Math.min(n-1,Math.floor(t*n));return e[s]+(e[s+1]-e[s])*(t*n-s)};var Oy=()=>{if(!E.gs.on)return"";let i=(n,s)=>Math.round(Math.abs(n*6371-s)/10)*10,t=i(E.gs.c,3480),e=i(E.gs.i,1221.5);return t<=250&&e<=250?`\uB300\uB2E8\uD574\uC694! \uD575\uC740 ${cn(t)} km, \uB0B4\uD575\uC740 ${cn(e)} km \uCC28\uC774\uB85C \uAC70\uC758 \uB9DE\uD614\uC5B4\uC694. `:`\uD575\uC740 ${cn(t)} km, \uB0B4\uD575\uC740 ${cn(e)} km \uCC28\uC774\uAC00 \uB0AC\uC5B4\uC694. `};function $p(i,t,e=0){if(i==="wave"){let n=E.mode,s=E.liq;return t===0?[s?"\uC774\uBC88\uC5D0\uB294 \uAC00\uC6B4\uB370\uAC00 \uC561\uCCB4\uC608\uC694. \uB450 \uD30C\uB3D9\uC774 \uBAA8\uB450 \uC9C0\uB098\uAC08\uAE4C\uC694?":"\uC9C0\uC9C4\uC774 \uB098\uBA74 \uB450 \uAC00\uC9C0 \uD30C\uB3D9\uC774 \uB545\uC18D\uC73C\uB85C \uD37C\uC838\uC694. \uB545\uC774 \uC5B4\uB5BB\uAC8C \uD754\uB4E4\uB9AC\uB294\uC9C0 \uBCF4\uC138\uC694.","\uB545\uC744 \uC798\uB77C \uC606\uC5D0\uC11C \uBCF8 \uBAA8\uC2B5\uC774\uC5D0\uC694. \uD754\uB4E4\uB9BC\uC740 \uC798 \uBCF4\uC774\uAC8C \uD06C\uAC8C \uB098\uD0C0\uB0C8\uC5B4\uC694. \uC8FC\uD669\uC0C9 \uC54C\uAC31\uC774 \uD558\uB098\uB9CC \uB530\uB77C\uAC00 \uBCF4\uC138\uC694. \uD30C\uB3D9\uC740 \uC9C0\uB098\uAC00\uC9C0\uB9CC \uC54C\uAC31\uC774\uB294 \uC81C\uC790\uB9AC\uC5D0\uC11C \uD754\uB4E4\uB9B4 \uBFD0\uC774\uC5D0\uC694."]:s&&n==="s"?[t===1&&e<1.8?"\uC55E\uCABD\uC740 \uACE0\uCCB4\uB77C\uC11C S\uD30C\uAC00 \uB098\uC544\uAC00\uC694.":"S\uD30C\uB294 \uC561\uCCB4\uB97C \uB9CC\uB098\uC790 \uC0AC\uB77C\uC84C\uC5B4\uC694. \uC9D1\uC740 \uD754\uB4E4\uB9AC\uC9C0 \uC54A\uC544\uC694.","\uC561\uCCB4\uB294 \uC606\uC73C\uB85C \uBC00\uBA74 \uADF8\uB0E5 \uD758\uB7EC \uBC84\uB824\uC11C, \uC606\uC73C\uB85C \uD754\uB4DC\uB294 S\uD30C\uB97C \uC804\uD574 \uC8FC\uC9C0 \uBABB\uD574\uC694."]:s&&n==="both"?[e>1.2&&t===1?"P\uD30C\uB294 \uC561\uCCB4\uB97C \uC9C0\uB098 \uACC4\uC18D \uAC00\uC694. S\uD30C\uB294 \uC561\uCCB4\uB97C \uB9CC\uB098\uC790 \uC0AC\uB77C\uC838\uC694.":t===1?"\uC55E\uCABD\uC740 \uACE0\uCCB4\uB77C\uC11C \uB450 \uD30C\uB3D9\uC774 \uBAA8\uB450 \uB098\uC544\uAC00\uC694.":"P\uD30C\uB9CC \uB3C4\uCC29\uD588\uC5B4\uC694. S\uD30C\uB294 \uC561\uCCB4\uB97C \uC9C0\uB098\uAC00\uC9C0 \uBABB\uD574\uC694.","\uC561\uCCB4\uB3C4 \uBC00\uBA74 \uB20C\uB838\uB2E4\uAC00 \uB418\uB3CC\uC544\uC640\uC694. \uADF8\uB798\uC11C \uBC00\uACE0 \uB2F9\uAE30\uB294 P\uD30C\uB294 \uC9C0\uB098\uAC00\uC694. \uC606\uC73C\uB85C \uBBF8\uB294 \uD798\uC5D0\uB294 \uADF8\uB0E5 \uD758\uB7EC \uBC84\uB824\uC11C S\uD30C\uB294 \uC0AC\uB77C\uC838\uC694."]:t===1?[n==="p"?"P\uD30C\uB294 \uC55E\uB4A4\uB85C \uBC00\uACE0 \uB2F9\uAE30\uBA70 \uB098\uC544\uAC00\uC694. \uB545\uC774 \uB20C\uB9B0 \uACF3\uACFC \uB298\uC5B4\uB09C \uACF3\uC774 \uC0DD\uACA8\uC694.":n==="s"?"S\uD30C\uB294 \uB098\uC544\uAC00\uB294 \uBC29\uD5A5\uACFC \uC9C1\uAC01\uC73C\uB85C \uD754\uB4E4\uC5B4\uC694.":"P\uD30C\uB294 \uC55E\uB4A4\uB85C \uBC00\uACE0 \uB2F9\uAE30\uACE0, S\uD30C\uB294 \uC704\uC544\uB798\uB85C \uD754\uB4E4\uC5B4\uC694. P\uD30C\uAC00 \uC55E\uC11C\uAC00\uC694.","P\uB294 \uBA3C\uC800(Primary), S\uB294 \uB2E4\uC74C(Secondary)\uC774\uB77C\uB294 \uB73B\uC774\uC5D0\uC694."]:t===2?[n==="s"?"S\uD30C\uB294 \uC544\uC9C1 \uAC00\uB294 \uC911\uC774\uC5D0\uC694. P\uD30C\uBCF4\uB2E4 \uB290\uB824\uC694.":"P\uD30C\uAC00 \uBA3C\uC800 \uB3C4\uCC29\uD588\uC5B4\uC694. \uC9D1\uC774 \uC55E\uB4A4\uB85C \uB35C\uCEF9\uAC70\uB824\uC694.","\uAE34\uAE09 \uC7AC\uB09C \uBB38\uC790\uB294 \uBA3C\uC800 \uC628 P\uD30C\uB97C \uC7AC\uBE68\uB9AC \uC54C\uC544\uCC44\uACE0, \uB354 \uD06C\uAC8C \uD754\uB4DC\uB294 S\uD30C\uAC00 \uC624\uAE30 \uC804\uC5D0 \uC54C\uB824 \uC8FC\uB294 \uBC29\uC2DD\uC774\uC5D0\uC694. \uC9C4\uC559\uACFC \uC544\uC8FC \uAC00\uAE4C\uC6B0\uBA74 S\uD30C\uAC00 \uBA3C\uC800 \uC62C \uC218\uB3C4 \uC788\uC5B4\uC694."]:[n==="p"?"P\uD30C\uAC00 \uC9C0\uB098\uAC14\uC5B4\uC694. \uC54C\uAC31\uC774\uB294 \uCC98\uC74C \uC790\uB9AC\uB85C \uB3CC\uC544\uC654\uC5B4\uC694.":"S\uD30C\uAC00 \uB3C4\uCC29\uD588\uC5B4\uC694. P\uD30C\uBCF4\uB2E4 \uB2A6\uC9C0\uB9CC \uB354 \uD06C\uAC8C \uD754\uB4E4\uC5B4\uC694.","\uC9C4\uC559\uC5D0\uC11C \uBA40\uC218\uB85D P\uD30C\uC640 S\uD30C\uAC00 \uB3C4\uCC29\uD558\uB294 \uC2DC\uAC04 \uCC28\uC774\uAC00 \uCEE4\uC838\uC694. \uC774 \uCC28\uC774\uB85C \uC9C4\uC559\uAE4C\uC9C0\uC758 \uAC70\uB9AC\uB97C \uC54C \uC218 \uC788\uC5B4\uC694."]}if(i==="room"){let n=Math.round(ui(E.km));return[[`${E.km} km \uB5A8\uC5B4\uC9C4 \uACF3\uC5D0\uC11C \uC9C0\uC9C4\uC774 \uB0AC\uC5B4\uC694. \uC544\uC9C1\uC740 \uC544\uBB34 \uB290\uB08C\uC774 \uC5C6\uC5B4\uC694.`,"\uB545\uC18D\uC73C\uB85C \uD30C\uB3D9\uC774 \uB2EC\uB824\uC624\uACE0 \uC788\uC5B4\uC694. \uC804\uB4F1\uACFC \uBB3C\uBCD1, \uCC45\uC7A5\uC744 \uC798 \uBCF4\uC138\uC694. \uC2DC\uAC04\uC740 \uC2E4\uC81C\uC640 \uB611\uAC19\uC774 \uD758\uB7EC\uC694."],["\uB35C\uCEF9! P\uD30C\uAC00 \uC654\uC5B4\uC694. \uC791\uAC8C \uB5A8\uB824\uC694. \uB354 \uD070 \uD754\uB4E4\uB9BC\uC774 \uC624\uAE30 \uC804\uC5D0 \uCC45\uC0C1 \uC544\uB798\uB85C \uC228\uC5B4\uC694.",`\uC9C0\uAE08\uBD80\uD130 S\uD30C\uAC00 \uC62C \uB54C\uAE4C\uC9C0 ${n}\uCD08\uCBE4\uC774\uC5D0\uC694. \uBA40\uC218\uB85D \uC774 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC694. \uD30C\uB3D9\uC774 \uB545 \uBC11\uC5D0\uC11C \uC62C\uB77C\uC624\uAE30 \uB54C\uBB38\uC5D0 P\uD30C\uB294 \uC704\uC544\uB798\uB85C, S\uD30C\uB294 \uC606\uC73C\uB85C \uD06C\uAC8C \uD754\uB4E4\uC5B4\uC694. \uAE34\uAE09 \uC7AC\uB09C \uBB38\uC790\uB294 \uBA3C\uC800 \uC628 P\uD30C\uB97C \uC54C\uC544\uCC44\uACE0 \uBCF4\uB0B4\uC694.`],[E.duck?"S\uD30C\uAC00 \uC654\uC5B4\uC694! \uD754\uB4E4\uB9BC\uC774 \uBA48\uCD9C \uB54C\uAE4C\uC9C0 \uCC45\uC0C1 \uB2E4\uB9AC\uB97C \uAF2D \uC7A1\uACE0 \uC788\uC5B4\uC694.":"S\uD30C\uAC00 \uC654\uC5B4\uC694! \uCC45\uC0C1 \uC544\uB798\uB85C \uB4E4\uC5B4\uAC00 \uCC45\uC0C1 \uB2E4\uB9AC\uB97C \uAF2D \uC7A1\uC544\uC694.","P\uD30C\uBCF4\uB2E4 \uD6E8\uC52C \uD06C\uAC8C \uD754\uB4E4\uB824\uC694. \uCC45\uC7A5\uC774\uB098 \uCC3D\uBB38\uCC98\uB7FC \uB118\uC5B4\uC9C0\uAC70\uB098 \uAE68\uC9C8 \uC218 \uC788\uB294 \uAC83\uC5D0\uC11C \uB5A8\uC5B4\uC838\uC694."],[(E.dkAt!=null&&E.duck?E.dkAt<$e+ui(E.km)?`S\uD30C\uAC00 \uC624\uAE30 ${Math.max(1,Math.round($e+ui(E.km)-E.dkAt))}\uCD08 \uC804\uC5D0 \uC228\uC5C8\uC5B4\uC694. \uC798\uD588\uC5B4\uC694! `:`S\uD30C\uAC00 \uC628 \uB4A4 ${Math.max(1,Math.round(E.dkAt-$e-ui(E.km)))}\uCD08 \uB9CC\uC5D0 \uC228\uC5C8\uC5B4\uC694. P\uD30C\uB97C \uB290\uB07C\uBA74 \uBC14\uB85C \uC228\uC5B4\uC694. `:"")+"\uD754\uB4E4\uB9BC\uC774 \uBA48\uCD94\uBA74 \uBA38\uB9AC\uB97C \uBCF4\uD638\uD558\uBA70 \uACC4\uB2E8\uC73C\uB85C \uB098\uAC00\uC694.","\uC2B9\uAC15\uAE30\uB294 \uD0C0\uC9C0 \uC54A\uC544\uC694. \uB098\uAC08 \uB54C\uB294 \uC120\uC0DD\uB2D8\uC758 \uC548\uB0B4\uB97C \uB530\uB974\uACE0, \uB2F4\uC7A5\uC774\uB098 \uC720\uB9AC\uCC3D \uAC00\uAE4C\uC774\uB85C \uAC00\uC9C0 \uC54A\uC544\uC694."]][t]}if(i==="earth"){let n=Ou(),s=Tr();return[[`${n.y}\uB144 ${n.n} \uC9C0\uC9C4(\uADDC\uBAA8 ${n.m})\uC774 \uC77C\uC5B4\uB0AC\uC5B4\uC694. \uD754\uB4E4\uB9BC\uC740 \uC9C0\uAD6C \uC18D\uC73C\uB85C\uB3C4 \uD37C\uC838\uC694.`,"\uD070 \uC9C0\uC9C4\uC774 \uB098\uBA74 \uC9C0\uAD6C \uBC18\uB300\uD3B8\uC758 \uC9C0\uC9C4\uACC4\uB3C4 \uD754\uB4E4\uB9BC\uC744 \uAE30\uB85D\uD574\uC694."],["\uC9C0\uAD6C\uB97C \uBC18\uC73C\uB85C \uC798\uB77C \uC18D\uC744 \uB4E4\uC5EC\uB2E4\uBD10\uC694. \uC9C0\uAE08\uBD80\uD130 \uC2DC\uAC04\uC744 \uC7AC\uC694.","\uC790\uB978 \uBA74\uC740 \uC9C4\uC559\uACFC \uC11C\uC6B8\uC744 \uD568\uAED8 \uC9C0\uB098\uC694. \uC18D\uC758 \uC0C9\uC740 \uB728\uAC70\uC6B4 \uB290\uB08C\uC73C\uB85C \uCE60\uD55C \uAC83\uC774\uACE0 \uC2E4\uC81C \uC0C9\uC774 \uC544\uB2C8\uC5D0\uC694."],["\uD770 P\uD30C\uAC00 \uC55E\uC11C\uACE0 \uD30C\uB780 S\uD30C\uAC00 \uB4A4\uB530\uB77C\uC694. \uAE38\uC774 \uB465\uAE00\uAC8C \uD718\uC5B4\uC694.","\uB9E8\uD2C0\uC740 \uAE4A\uC744\uC218\uB85D \uC9C0\uC9C4\uD30C\uAC00 \uBE68\uB77C\uC838\uC694. \uADF8\uB798\uC11C \uBB3C\uC18D\uC5D0 \uBE44\uC2A4\uB4EC\uD788 \uB4E4\uC5B4\uAC04 \uBE5B\uCC98\uB7FC \uAE38\uC774 \uD718\uC5B4 \uB2E4\uC2DC \uB545 \uC704\uB85C \uC62C\uB77C\uC640\uC694."],["\uD575\uC5D0 \uB2FF\uC790 S\uD30C\uAC00 \uC0AC\uB77C\uC84C\uC5B4\uC694. P\uD30C\uB294 \uB290\uB824\uC9C0\uBA70 \uAEBE\uC5EC \uB4E4\uC5B4\uAC00\uC694.","S\uD30C\uB294 \uC561\uCCB4\uB97C \uC9C0\uB098\uAC00\uC9C0 \uBABB\uD574\uC694. \uD575\uC758 \uBC14\uAE65\uCABD\uC774 \uC561\uCCB4\uB77C\uB294 \uC99D\uAC70\uC608\uC694."],["P\uD30C\uAC00 \uC57D 20\uBD84 \uB9CC\uC5D0 \uC9C0\uAD6C \uBC18\uB300\uD3B8\uC5D0 \uB2FF\uC558\uC5B4\uC694. S\uD30C\uB294 \uC624\uC9C0 \uC54A\uC544\uC694.","P\uD30C\uB294 \uC678\uD575\uC5D0\uC11C \uB290\uB824\uC9C0\uACE0 \uB0B4\uD575\uC5D0\uC11C \uB2E4\uC2DC \uBE68\uB77C\uC838\uC694."],["S\uD30C\uAC00 \uC624\uC9C0 \uC54A\uB294 \uB113\uC740 \uACF3\uC774 \uC0DD\uACBC\uC5B4\uC694. \uADF8 \uB113\uC774\uB85C \uD575\uC758 \uD06C\uAE30\uB97C \uC54C \uC218 \uC788\uC5B4\uC694.","\uC591\uCABD \uC606\uC5D0\uB294 P\uD30C\uB3C4 \uAC70\uC758 \uC624\uC9C0 \uC54A\uB294 \uACF3\uC774 \uC788\uC5B4\uC694. P\uD30C\uAC00 \uD575\uC5D0\uC11C \uAEBE\uC600\uAE30 \uB54C\uBB38\uC774\uC5D0\uC694. \u2018\uC18D \uCC3E\uAE30\u2019\uC5D0\uC11C \uD575\uC758 \uD06C\uAE30\uB97C \uC9C1\uC811 \uC54C\uC544\uB0B4 \uBCF4\uC138\uC694."]][t]}return i==="size"?[["\uD575\uACFC \uB0B4\uD575\uC740 \uC5BC\uB9C8\uB098 \uD074\uAE4C\uC694? \uB3D9\uADF8\uB780 \uC190\uC7A1\uC774\uB97C \uBC00\uC5B4 \uC5B4\uB9BC\uD55C \uB4A4 \uAEBC\uB0B4 \uBCF4\uC138\uC694.","\uC9C0\uAC01, \uB9E8\uD2C0, \uC678\uD575, \uB0B4\uD575\uC774 \uC591\uD30C\uCC98\uB7FC \uACB9\uCCD0 \uC788\uC5B4\uC694. \uBC14\uAE65 \uD14C\uB450\uB9AC\uC758 \uAC00\uB294 \uC120\uC774 \uC9C0\uAC01\uC774\uC5D0\uC694."],[Oy()+(E.gs.on?"":"\uC2E4\uC81C \uBE44\uC728 \uADF8\uB300\uB85C \uB298\uC5B4\uB193\uC558\uC5B4\uC694. ")+"\uB9E8\uD2C0\uC774 \uAC00\uC7A5 \uB450\uAECD\uACE0, \uC9C0\uAC01\uC740 \uC2E4\uCC98\uB7FC \uC587\uC544\uC694.","\uC9C0\uAC01\uC740 \uB108\uBB34 \uC587\uC544\uC11C \uBE48 \uADF8\uB987\uC758 \uD14C\uB450\uB9AC\uCC98\uB7FC \uBCF4\uC5EC\uC694. \uB9E8\uD2C0\uACFC \uC678\uD575\uB3C4 \uC548\uCABD \uCE35\uC744 \uAEBC\uB0B4\uC11C \uC18D\uC774 \uBE44\uC5B4 \uBCF4\uC774\uB294 \uAC70\uC608\uC694."],["\uC678\uD575\uAE4C\uC9C0 \uD569\uCE5C \uD575\uC740 \uD654\uC131\uB9CC \uD558\uACE0, \uB0B4\uD575\uC740 \uB2EC\uBCF4\uB2E4 \uC791\uC544\uC694.","\uD654\uC131\uC758 \uBC18\uC9C0\uB984\uC740 \uC57D 3,390 km, \uD575\uC740 \uC57D 3,480 km\uC608\uC694. \uB0B4\uD575\uC758 \uC9C0\uB984\uC740 \uB2EC \uC9C0\uB984\uC758 70%\uCBE4\uC774\uC5D0\uC694. \uC9C0\uAD6C\uB97C \uB18D\uAD6C\uACF5\uB9CC \uD558\uAC8C \uC904\uC774\uBA74 \uB0B4\uD575\uC740 \uD0C1\uAD6C\uACF5\uBCF4\uB2E4 \uC870\uAE08 \uD06C\uACE0, \uB300\uB959 \uC9C0\uAC01\uC740 1 mm\uB3C4 \uC548 \uB3FC\uC694."],["\uC9C0\uAD6C\uC758 \uBD80\uD53C\uB97C \uAD6C\uC2AC 100\uAC1C\uB85C \uB098\uB204\uBA74 \uB9E8\uD2C0\uC774 83\uAC1C\uCBE4\uC774\uC5D0\uC694.","\uC678\uD575\uC740 15\uAC1C\uCBE4, \uC9C0\uAC01\uACFC \uB0B4\uD575\uC740 \uD558\uB098\uCBE4\uC774\uC5D0\uC694. \uBD80\uD53C\uB294 \uC5B4\uB9BC\uD55C \uAC12\uC774\uC5D0\uC694."]][t]:E.port?[["\uC9C0\uAC01\uC744 \uB0B4\uB824\uAC00\uC694. \uBC1D\uC740 \uD654\uAC15\uC554\uC9C8 \uC554\uC11D\uC774 \uC810\uC810 \uC5B4\uB450\uC6B4 \uC554\uC11D\uC73C\uB85C \uBC14\uB00C\uC5B4\uC694.","\uB300\uB959 \uC9C0\uAC01\uC744 \uB0B4\uB824\uAC00\uB294 \uBAA8\uC2B5\uC774\uC5D0\uC694. \uC0AC\uB78C\uC774 \uC9C1\uC811 \uD310 \uACF3\uC740 \uC57D 12 km\uAE4C\uC9C0\uC608\uC694. \uADF8 \uC544\uB798\uB294 \uC544\uBB34\uB3C4 \uBCF8 \uC801\uC774 \uC5C6\uC5B4\uC694."],["\uB9E8\uD2C0\uC5D0 \uB4E4\uC5B4\uC654\uC5B4\uC694. \uACE0\uCCB4 \uC554\uC11D\uC778\uB370, \uAE4A\uC744\uC218\uB85D \uB728\uAC70\uC6CC \uBD89\uAC8C \uBE5B\uB098\uC694.","\uC717\uBD80\uBD84\uC740 \uAC10\uB78C\uC11D\uC774 \uB9CE\uC740 \uCD08\uB85D\uBE5B \uC554\uC11D\uC774\uC5D0\uC694. \uAC00\uB054 \uD654\uC0B0\uC774 \uC774 \uC554\uC11D \uC870\uAC01\uC744 \uB545 \uC704\uB85C \uAC00\uC9C0\uACE0 \uC62C\uB77C\uC640\uC11C \uC0C9\uC744 \uC54C \uC218 \uC788\uC5B4\uC694. \uB354 \uAE4A\uC740 \uACF3\uC5D0\uB294 \uD478\uB978\uBE5B \uAD11\uBB3C\uC774 \uB9CE\uB2E4\uACE0 \uD574\uC694. \uBD89\uC740\uBE5B\uC740 \uB728\uAC70\uC6CC\uC11C \uB098\uB294 \uBE5B\uC774\uACE0, \uB179\uC740 \uAC83\uC774 \uC544\uB2C8\uC5D0\uC694."],["\uC678\uD575\uC774\uC5D0\uC694. \uC1F3\uBB3C\uCC98\uB7FC \uB179\uC740 \uCCA0\uACFC \uB2C8\uCF08\uC774 \uD758\uB7EC\uC694.","\uC9C0\uAD6C\uC5D0\uC11C \uD558\uB098\uBFD0\uC778 \uC561\uCCB4 \uCE35\uC774\uC5D0\uC694. \uC5EC\uAE30\uC11C S\uD30C\uAC00 \uC0AC\uB77C\uC838\uC694."],["\uB0B4\uD575\uC774\uC5D0\uC694. \uC555\uB825\uC774 \uC6CC\uB099 \uCEE4\uC11C \uB728\uAC70\uC6B4 \uCCA0\uC774 \uACE0\uCCB4\uB85C \uAD73\uC5B4 \uC788\uC5B4\uC694.","\uCCA0 \uACB0\uC815\uC774 \uD07C\uC9C1\uD558\uAC8C \uB9DE\uBB3C\uB824 \uC788\uB294 \uBAA8\uC2B5\uC73C\uB85C \uC0C1\uC0C1\uD574 \uADF8\uB838\uC5B4\uC694."],["\uC9C0\uAD6C\uC758 \uC911\uC2EC\uC5D0 \uB2FF\uC558\uC5B4\uC694. \uB545\uC5D0\uC11C 6,371 km\uC608\uC694.","\uC628\uB3C4\uC640 \uC555\uB825\uC744 \uACAC\uB514\uB294 \uD0D0\uC0AC\uC120\uC740 \uC544\uC9C1 \uC5C6\uC5B4\uC694. \uC5EC\uAE30\uAE4C\uC9C0 \uC640 \uBCF8 \uAC83\uC740 \uC9C0\uC9C4\uD30C\uBFD0\uC774\uC5D0\uC694."]][t]:i==="crust"?[["\uB545\uACFC \uBC14\uB2E4\uC5D0\uC11C \uB611\uAC19\uC740 \uBE60\uB974\uAE30\uB85C \uAD6C\uBA4D\uC744 \uB6AB\uC5B4\uC694. \uC5B4\uB290 \uCABD\uC774 \uBA3C\uC800 \uB9E8\uD2C0\uC5D0 \uB2FF\uC744\uAE4C\uC694?","\uB300\uB959 \uC9C0\uAC01\uC740 \uBC1D\uC740 \uD654\uAC15\uC554\uC9C8, \uD574\uC591 \uC9C0\uAC01\uC740 \uC5B4\uB450\uC6B4 \uD604\uBB34\uC554\uC9C8 \uC554\uC11D\uC774 \uB9CE\uC544\uC694. \uC2DC\uCD94\uD0D1\uACFC \uBC30\uB294 \uC798 \uBCF4\uC774\uAC8C \uD06C\uAC8C \uADF8\uB838\uC5B4\uC694."],[e<4.6?"\uB545\uC740 \uBC8C\uC368 \uB300\uB959 \uC9C0\uAC01\uC744 \uB6AB\uACE0 \uC788\uACE0, \uBC30\uB294 \uC544\uC9C1 \uBC14\uB2F7\uBB3C \uC18D\uC744 \uB0B4\uB824\uAC00\uC694.":"\uBC30\uB3C4 \uBC14\uB2F7\uC18D \uB545\uC5D0 \uB2FF\uC544 \uD574\uC591 \uC9C0\uAC01\uC744 \uB6AB\uC5B4\uC694. \uB450 \uC9C0\uAC01\uC758 \uC0C9\uC744 \uACAC\uC918 \uBCF4\uC138\uC694.","\uBA3C\uBC14\uB2E4\uB294 \uAE4A\uC774\uAC00 4 km\uCBE4 \uB3FC\uC694. \uD574\uC591 \uC9C0\uAC01\uC740 \uADF8 \uBC14\uB2F7\uBB3C \uC544\uB798\uC5D0 \uC788\uC5B4\uC694."],["\uBC14\uB2E4 \uCABD\uC774 \uBA3C\uC800 \uB9E8\uD2C0\uC5D0 \uB2FF\uC558\uC5B4\uC694! \uD574\uC591 \uC9C0\uAC01\uC740 \uB450\uAED8\uAC00 5 km\uCBE4\uC774\uC5D0\uC694.","\uC2E4\uC81C\uB85C \uACFC\uD559\uC790\uB4E4\uC740 \uC9C0\uAC01\uC774 \uC587\uC740 \uBC14\uB2E4\uC5D0\uC11C \uB9E8\uD2C0\uAE4C\uC9C0 \uB6AB\uC5B4 \uBCF4\uB824\uACE0 \uD588\uC5B4\uC694. \uD558\uC9C0\uB9CC \uC544\uC9C1 \uC131\uACF5\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694."],["\uC0AC\uB78C\uC774 \uD310 \uAC00\uC7A5 \uAE4A\uC740 \uAD6C\uBA4D\uC740 \uC57D 12 km\uC600\uC5B4\uC694. \uC774\uC81C \uC544\uBB34\uB3C4 \uAC00 \uBCF4\uC9C0 \uBABB\uD55C \uAE4A\uC774\uC608\uC694.","\uB7EC\uC2DC\uC544 \uCF5C\uB77C\uBC18\uB3C4\uC5D0\uC11C 20\uB144 \uAC00\uAE4C\uC774 \uD320\uC9C0\uB9CC, \uB108\uBB34 \uB728\uAC70\uC6CC\uC11C \uB354 \uD30C\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB300\uB959 \uC9C0\uAC01\uC758 3\uBD84\uC758 1\uCBE4\uC774\uC5D0\uC694."],["\uC774\uC81C\uC57C \uB300\uB959 \uCABD\uB3C4 \uB9E8\uD2C0\uC5D0 \uB2FF\uC558\uC5B4\uC694. \uB300\uB959 \uC9C0\uAC01\uC740 35 km\uCBE4\uC73C\uB85C, \uD574\uC591 \uC9C0\uAC01\uC758 7\uBC30\uCBE4 \uB450\uAEBC\uC6CC\uC694.","\uB192\uC740 \uC0B0\uB9E5 \uC544\uB798\uB294 \uC9C0\uAC01\uC774 \uB354 \uB450\uAEBC\uC6CC\uC694. \uC9C0\uAC01\uACFC \uB9E8\uD2C0\uC758 \uACBD\uACC4\uB97C \uBAA8\uD638\uBA74\uC774\uB77C\uACE0 \uD574\uC694."]][t]:E.crust?["\uB300\uB959 \uC9C0\uAC01\uC740 \uD3C9\uADE0 35 km\uCBE4\uC73C\uB85C \uB450\uAECD\uACE0, \uD574\uC591 \uC9C0\uAC01\uC740 5 km\uCBE4\uC73C\uB85C \uC587\uC544\uC694.","\uB192\uC740 \uC0B0\uB9E5 \uC544\uB798\uB294 \uC9C0\uAC01\uC774 \uB354 \uB450\uAEBC\uC6CC\uC694. \uC9C0\uAC01\uACFC \uB9E8\uD2C0\uC758 \uACBD\uACC4\uB97C \uBAA8\uD638\uBA74\uC774\uB77C\uACE0 \uD574\uC694. \uB300\uB959 \uC9C0\uAC01\uC740 \uBC1D\uC740 \uD654\uAC15\uC554\uC9C8, \uD574\uC591 \uC9C0\uAC01\uC740 \uC5B4\uB450\uC6B4 \uD604\uBB34\uC554\uC9C8 \uC554\uC11D\uC774 \uB9CE\uC544\uC694."]:[["\uC6B0\uB9AC\uAC00 \uC0AC\uB294 \uC9C0\uAC01\uC774\uC5D0\uC694. \uACE0\uCCB4\uC774\uACE0, \uC2E4\uC81C \uBE44\uC728\uB85C \uADF8\uB9AC\uBA74 \uAC70\uC758 \uBCF4\uC774\uC9C0 \uC54A\uC744 \uB9CC\uD07C \uC587\uC544\uC694.","\uC9C0\uAD6C\uB97C \uC9C0\uB984 1 m \uACF5\uC73C\uB85C \uC904\uC774\uBA74 \uB300\uB959 \uC9C0\uAC01\uC740 \uC57D 3 mm\uC608\uC694. \uC0AC\uB78C\uC774 \uAC00\uC7A5 \uAE4A\uC774 \uD310 \uAD6C\uBA4D\uC740 \uC57D 12 km\uB85C, \uB300\uB959 \uC9C0\uAC01\uB3C4 \uB2E4 \uB6AB\uC9C0 \uBABB\uD588\uC5B4\uC694."],["\uB9E8\uD2C0\uC740 \uACE0\uCCB4\uC608\uC694. \uADF8\uB7F0\uB370 \uC544\uC8FC \uC624\uB79C \uC2DC\uAC04\uC5D0 \uAC78\uCCD0 \uCC9C\uCC9C\uD788 \uC6C0\uC9C1\uC5EC\uC694.","\uC9C0\uAD6C \uBD80\uD53C\uC758 80%\uAC00 \uB118\uC5B4\uC694. \uC6A9\uC554\uCC98\uB7FC \uCD9C\uB801\uC774\uB294 \uC561\uCCB4\uAC00 \uC544\uB2C8\uB77C \uB728\uAC70\uC6B4 \uACE0\uCCB4 \uC554\uC11D\uC774\uC5D0\uC694. \uC190\uD1B1\uC774 \uC790\uB77C\uB294 \uAC83\uACFC \uBE44\uC2B7\uD55C \uBE60\uB974\uAE30\uB85C \uC6C0\uC9C1\uC5EC\uC694."],["\uC678\uD575\uC740 \uC561\uCCB4\uC608\uC694. \uB179\uC740 \uCCA0\uACFC \uB2C8\uCF08\uC774 \uD758\uB7EC\uC694.","S\uD30C\uAC00 \uC5EC\uAE30\uC11C \uC0AC\uB77C\uC9C0\uACE0 P\uD30C\uB3C4 \uAC11\uC790\uAE30 \uB290\uB824\uC838\uC694. \uC678\uD575\uC774 \uD750\uB974\uBA74\uC11C \uC9C0\uAD6C \uC790\uAE30\uC7A5\uC774 \uC0DD\uACA8\uC694. \uB098\uCE68\uBC18\uC774 \uBD81\uCABD\uC744 \uAC00\uB9AC\uD0A4\uB294 \uAE4C\uB2ED\uC774\uC5D0\uC694."],["\uB0B4\uD575\uC740 \uACE0\uCCB4\uC608\uC694. \uC8FC\uB85C \uCCA0\uACFC \uB2C8\uCF08\uB85C \uB418\uC5B4 \uC788\uC5B4\uC694.","\uC678\uD575\uBCF4\uB2E4 \uB354 \uB728\uAC70\uC6B4\uB370\uB3C4 \uACE0\uCCB4\uC608\uC694. \uC555\uB825\uC774 \uC6CC\uB099 \uCEE4\uC11C \uB179\uC9C0 \uBABB\uD574\uC694."],["\uC9C0\uAD6C\uC758 \uC911\uC2EC\uC774\uC5D0\uC694. \uB545\uC5D0\uC11C 6,371 km \uB0B4\uB824\uC654\uC5B4\uC694.","\uC11C\uC6B8\uC5D0\uC11C \uBD80\uC0B0\uAE4C\uC9C0 \uAC70\uB9AC\uC758 \uC57D 20\uBC30\uC608\uC694. \uC628\uB3C4\uB294 \uD0DC\uC591 \uD45C\uBA74\uACFC \uBE44\uC2B7\uD55C 5,000 \u2103\uB300\uB85C \uC5B4\uB9BC\uD574\uC694."]][t]}var hn=null,Ci=!0,gn=ct("#cv"),Ha=ct("#stage"),qa=new ss,Mn={},ye=()=>{Ci=!0,Cc||(Cc=requestAnimationFrame(Rc))},Cc=0,Fp=0,Pc=!0;try{hn=new ac({canvas:gn,antialias:!0,alpha:!0,powerPreference:"low-power"}),hn.setClearColor(0,0)}catch{document.body.classList.add("no3d")}var Zp=hn&&xp(hn,qa),He=new je(20,1,.05,400),Op=Math.tan(Math.PI/18);hn&&(hn.toneMapping=Rn);var Ms=i=>Mn[i]||(Mn[i]=i==="globe"?new dc(ye):i==="core"?new fc(ye):i==="block"?new Tc:i==="room"?new Mc:i==="port"?new Sc:i==="size"?new vc(ye):new wc,qa.add(Mn[i].g),Mn[i]),Ie=0,qe=0,Ga=Math.min(devicePixelRatio||1,2),Ac=[],Du=ct("#ov"),Ot=Du.getContext("2d");function Ic(){let i=Ha.getBoundingClientRect(),t=Math.round(i.width),e=Math.round(i.height);if(t===Ie&&e===qe||!t||!e)return;Ie=t,qe=e,hn&&(hn.setPixelRatio(Ga),hn.setSize(Ie,qe,!1));let n=Math.min(devicePixelRatio||1,2);Du.width=Ie*n,Du.height=qe*n,Ot.setTransform(n,0,0,n,0,0),Ci=!0}var yn=vr(),zu=(i,t,e)=>{yn.set(i,t,e);let n=Jp;return n&&yn.applyMatrix4(n.g.matrixWorld),yn.project(He),[(yn.x+1)/2*Ie,(1-yn.y)/2*qe]},Jp=null,Nu=!1,Kp=[];for(let i=10;i<=350;i+=10)Kp.push(i>180?[360-i,-1]:[i,1]);var Wa=[];for(let i=5;i<=355;i+=5)i%180&&Wa.push(i>180?[360-i,-1]:[i,1]);var ku=i=>{let t=cr(i),e=hr(0,t,700),n=hr(1,t,700),s=h=>h.reduce((f,d)=>Math.max(f,d[0]),0),r=(h,f=0)=>h.reduce((d,u)=>u[0]>f?Math.min(d,u[0]):d,999),a=s(e[0]),o=r(e[1],i.ri?141:0),l=s(n[0]),c=r([...n[1],...n[2]]);return h=>({p:h<=a||h>=o-1?1:i.ri&&h>=110?2:0,s:h<=l||h>=c-1?1:0})},Gu=ku(Ai),Bp="",zp=null,Fc=()=>{let i=JSON.stringify(E.g);return i!==Bp&&(Bp=i,zp=ku(E.g)),zp},Qp=()=>{let i=Fc(),t=0,e=0;return Wa.forEach(([n])=>{let s=Gu(n),r=i(n);s.p===r.p&&t++,s.s===r.s&&e++}),{p:t,s:e,n:Wa.length}},xr=(i,t,e,n,s,r=1.5)=>{Ot.beginPath(),Ot.arc(i,t,e,0,7),n&&(Ot.fillStyle=n,Ot.fill()),s&&(Ot.strokeStyle=s,Ot.lineWidth=r,Ot.stroke())},kp=(i,t,e,n,s)=>{Ot.save(),Ot.translate(i,t),Ot.rotate(Math.PI/4),Ot.beginPath(),Ot.rect(-e*.86,-e*.86,e*1.72,e*1.72),n&&(Ot.fillStyle=n,Ot.fill()),s&&(Ot.strokeStyle=s,Ot.lineWidth=1.5,Ot.stroke()),Ot.restore()},Gp=(i,t,e)=>{for(let[n,s]of[["#08090b",5],["#ff7a5c",2.4]])Ot.strokeStyle=n,Ot.lineWidth=s,Ot.lineCap="round",Ot.beginPath(),Ot.moveTo(i-e,t-e),Ot.lineTo(i+e,t+e),Ot.moveTo(i+e,t-e),Ot.lineTo(i-e,t+e),Ot.stroke()},Ss=(i,t,e)=>zu(Math.sin(an(i))*e*t,Math.cos(an(i))*e,0);function Vp(i,t,e,n,s){Ot.strokeStyle=s,Ot.lineWidth=3,Ot.lineCap="round",Ot.beginPath();for(let r=0;r<=30;r++){let a=Ss(Pn(i,t,r/30),e,n);r?Ot.lineTo(...a):Ot.moveTo(...a)}Ot.stroke()}function jp(i){if(!Ie)return;let t=[],e=In.matches?0:i/1e3,n=E.quiz,s=n?n.scene:E.tab==="wave"?E.room?"room":"block":E.tab==="deep"?E.size?"size":E.port?"port":E.crust?"crust":"core":E.tab==="find"?"find":"earth";if(Ot.clearRect(0,0,Ie,qe),!hn)return;let r,a=0,o=0,l,c=1.03;if(s==="block")r=Ms("block"),r.set(n?n.t:E.t.wave,n?n.mode:E.mode,n?n.liq:E.liq),l=r.extent(),a=-.32,o=.2;else if(s==="room"){r=Ms("room"),E.dk=In.matches?+E.duck:E.dk+(+E.duck-E.dk)*Math.min(1,.0055*Math.min(60,i-(E.dn||i))),E.dn=i,Math.abs(E.dk-E.duck)>.004?Nu=!0:E.dk=+E.duck;let p=r.set(n?n.t:E.t.room,n?40:E.km,In.matches,n?0:E.dk),_=In.matches?0:1;l=[1.75,1.28],a=-.1,o=.13,r.off=[p.x*_,p.y*_*1.3,p.x*.09*_]}else if(s==="port")r=Ms("port"),l=[1,1],r.set(Sr("deep",E.t.deep),e,Ie,qe);else if(s==="size"){r=Ms("size"),r.set(E.t.size,e,E.gs);let p=gr(0,1,r.k);l=[Pn(1.08,2.18,p),Pn(1.08,1.92,p)]}else if(s==="crust"){r=Ms("crust");let p=!n&&(E.play||!!E.tw);r.set(n?0:E.t.crust,e,!n,p),r.run=p,l=r.extent(),a=-.28,o=.16}else if(s==="core"){r=Ms("core");let p=n?n.d:E.t.deep;r.set(p,e),l=[1.06,1.06],a=.78,o=.2}else{r=Ms("globe");let p=n?n.t:s==="find"?90:E.t.earth,_=gr(.02,1,p),m=Math.max(0,p-1)*60,g=n?hc[2]:Ou();r.q!==g.k&&(r.q=g.k,r.place(g.at,Su)),r.model(s==="find"?E.g:Ai);let v=Ie/qe,S=s==="find"?1.24:Pn(1.08,1.36,gr(.6,1,_));l=[S,S];let M=1-gr(0,.92,_);r.g.rotation.set(an(52)*M,-an(24)*M,0),r.set({o:_,t:m,tm:e,px:2*S*c/Math.min(qe,Ie),sp:1,ss:1,guess:s==="find"?1-E.rv:0,fr:s!=="find",rc:E.g.rc,liq:E.g.liq,ri:E.g.ri,dp:_>=1&&s!=="find"?Up(Va[0],m):0,ds:_>=1&&s!=="find"?Up(qp[0],m):0,q:p<1&&!n?(In.matches?.5:e*.35%1)+.001:0}),r.op=_,r.tt=m}Jp=r;for(let p in Mn)Mn[p].g.visible=Mn[p]===r;He.aspect=Ie/qe;let h=Math.max(l[1]/Op,l[0]/Op/He.aspect)*c/E.zoom+(s==="block"||s==="crust"?1.2:0),f=a+E.yaw,d=ln(o+E.pit,-1.3,1.3);if(He.position.set(h*Math.sin(f)*Math.cos(d),h*Math.sin(d),h*Math.cos(f)*Math.cos(d)),s==="room"){let p=r.off,_=n?0:E.dk;He.position.set(Pn(-.15+Math.sin(f)*4.6,.15+Math.sin(f)*.5,_)+p[0],Pn(1.72+d*1.1,.4+d*.12,_)+p[1],Pn(Math.max(3.6,h*.52)+.2,1.32,_)),He.up.set(p[2],1,0),He.lookAt(Pn(-.02,.05,_)+p[0]*.4,Pn(1.3,.62,_)+p[1],-1.2)}else He.up.set(0,1,0),He.lookAt(0,0,0);if(He.fov=s==="room"?Pn(ln(46/Math.min(1.25,Math.max(.72,Ie/qe))*.98,38,58),66,n?0:E.dk)/E.zoom:20,He.near=s==="room"?.05:Math.max(.05,h-12),He.updateProjectionMatrix(),He.updateMatrixWorld(),r.ha){r.g.updateMatrixWorld();let p=vr(0,0,1).applyMatrix4(new Qt().extractRotation(r.g.matrixWorld)).dot(He.position.clone().normalize());r.ha.material.uniforms.o.value=s==="core"||r.op<=0?1:gr(.8,.985,p)}Zp.fit(s==="room"?3.4:l[0],s==="room"?3.4:l[1]),hn.toneMapping=s==="room"?ds:Rn,hn.render(qa,He);let u=vr(0,0,1).applyMatrix4(new Qt().extractRotation(r.g.matrixWorld)).dot(He.position.clone().normalize())>.05;if((s==="earth"||s==="find")&&u){let p=ln(Math.min(Ie,qe)/100,3,5.2),_=s==="find",m=r.tt;if(r.op>=1){if(_){let v=Fc();Wa.forEach(([S,M])=>{let A=Gu(S),b=v(S),x=Ss(S,M,1.055),T=Ss(S,M,1.125),P=p*.74;E.rv>.99||A.p===b.p?xr(...x,P,A.p===1?"#fff":A.p?"rgba(255,255,255,.32)":"",A.p===2?"#fff":A.p?"":"#5d6066"):Gp(...x,P*.8),E.rv>.99||A.s===b.s?kp(...T,P,A.s?"#58c4ff":"",A.s?"":"#5d6066"):Gp(...T,P*.8)})}else if(Kp.forEach(([v,S])=>{let M=Dc(v),A=Nc(v),b=Ss(v,S,1.055),x=Ss(v,S,1.125),T=M&&M.t<=m,P=A&&A<=m;xr(...b,p*.8,T?M.k==="weak"?"rgba(255,255,255,.32)":"#fff":"",T&&M.k!=="weak"?"":T?"#fff":"#6a6d73"),kp(...x,p*.8,P?"#58c4ff":"",P?"":"#6a6d73")}),m>25.3*60){for(let v of[-1,1])Vp(103,179.5,v,1.19,"#58c4ff"),Vp(103,142,v,1.235,"#fff");if(E.lab||n){t.push({s:"S\uD30C\uAC00 \uC624\uC9C0 \uC54A\uB294 \uACF3",at:[0,-1.24,0],dy:0});let v=Ie/qe>1.25;t.push({s:v?`P\uD30C\uB3C4 \uAC70\uC758
\uC624\uC9C0 \uC54A\uB294 \uACF3`:"P\uD30C\uB3C4 \uAC70\uC758 \uC5C6\uC74C",at:v?[-1.26*Math.sin(an(122)),1.26*Math.cos(an(122)),0]:[-Math.sin(an(118))*1,Math.cos(an(118))*1.28,0],ax:v?-.62:.28,dy:v?-20:8})}}let g=Ss(0,1,1);if(xr(g[0],g[1],p*1.25,"#ff6a3c","#fff",1.6),(E.lab||_)&&t.push({s:"\uC9C0\uC9C4",at:[0,1.13,0],dy:-20}),!_&&!n){let v=Tr(),S=Ss(v,1,1);xr(S[0],S[1],p*1.05,"#ffd24a","#08090b",1.5),E.lab&&t.push({s:"\uC11C\uC6B8",at:[Math.sin(an(v))*.9,Math.cos(an(v))*.9,0],dy:-11,c:1})}E.lab&&!_&&!n&&(m<120||m>60*25.3)||_&&E.rv>.99?(t.push({s:"\uB9E8\uD2C0",at:[-.56,.5,0],dy:-11}),t.push({s:"\uC678\uD575",at:[-.27,.24,0],dy:-11}),t.push({s:"\uB0B4\uD575",at:[0,0,0],dy:-11})):_&&t.push({s:"\uD575?",at:[0,0,0],dy:-11})}else if(r.op<.55&&E.lab&&!n){let g=Tr(),v=[Math.sin(an(g)),Math.cos(an(g)),0];if(t.push({s:"\uC9C4\uC559",at:[0,1,0],dy:12}),vr(...v).applyMatrix4(r.g.matrixWorld).z>.12){let M=zu(...v);xr(M[0],M[1],p,"#ffd24a","#08090b",1.5),t.push({s:"\uC11C\uC6B8",at:v,dy:-26})}}}if(s==="port"&&E.lab){let p=Sr("deep",E.t.deep);for(let[_,m]of By){let g=(p-Sr("deep",_))/Fa;Math.abs(g)<.93&&t.push({s:m,px:[Ie*.5,qe*(1-g)/2],dy:-12,o:Math.min(1,(.93-Math.abs(g))*5)})}}if(s==="size"&&E.t.size<.42){let p=r.L[0].matrixWorld,_=g=>(yn.set(g,0,0).applyMatrix4(p).project(He),[(yn.x+1)/2*Ie,(1-yn.y)/2*qe]);r.C0=_(0),r.CX=_(1);let m=1-gr(.3,.42,E.t.size);if(Ot.globalAlpha=m,E.t.size>.03)for(let g of[E.gs.c,E.gs.i]){Ot.setLineDash([6,6]),Ot.strokeStyle="#fff",Ot.lineWidth=2,Ot.beginPath();for(let v=0;v<=72;v++){let S=v/72*Math.PI*2;yn.set(Math.cos(S)*g,Math.sin(S)*g,0).applyMatrix4(p).project(He);let M=(yn.x+1)/2*Ie,A=(1-yn.y)/2*qe;v?Ot.lineTo(M,A):Ot.moveTo(M,A)}Ot.stroke(),Ot.setLineDash([])}else{for(let v of[E.gs.c,-E.gs.i]){let S=_(v);xr(S[0],S[1],13,"#ffd24a","#08090b",2),Ot.strokeStyle="#08090b",Ot.lineWidth=2.4,Ot.lineCap="round",Ot.beginPath();for(let M of[-1,1])Ot.moveTo(S[0]+M*3,S[1]-4),Ot.lineTo(S[0]+M*7,S[1]),Ot.lineTo(S[0]+M*3,S[1]+4);Ot.stroke()}let g=v=>(yn.set(0,v,0).applyMatrix4(p).project(He),[(yn.x+1)/2*Ie,(1-yn.y)/2*qe]);t.push({s:"\uD575\uC740 \uC5EC\uAE30\uAE4C\uC9C0?",px:g(E.gs.c),dy:E.gs.c>.8?5:-27},{s:"\uB0B4\uD575\uC740 \uC5EC\uAE30\uAE4C\uC9C0?",px:g(-E.gs.i),dy:E.gs.c-E.gs.i<.2&&E.gs.i>.3?-27:5})}Ot.globalAlpha=1}if(s==="size"&&E.lab){let p=r.pos,_=E.t.size;r.k>.97&&r.bl<.05&&(t.push({s:`\uC9C0\uAC01
\uB300\uB959 \uC57D 35 km
\uD574\uC591 \uC57D 5 km`,at:[p[0].x+.1,p[0].y,0],dy:-32},{s:`\uB9E8\uD2C0
\uC57D 2,900 km`,at:[p[1].x+.1,p[1].y,0],dy:-20},{s:r.c>.5?"\uC678\uD575":"\uC678\uD575 \uC57D 2,200 km",at:[p[2].x,p[2].y-.6,0],dy:2},{s:r.c>.5?"\uB0B4\uD575":"\uB0B4\uD575 \uBC18\uC9C0\uB984 \uC57D 1,200 km",at:[p[3].x,p[3].y-(r.c>.5?.6:.24),0],dy:2}),r.c>.9&&t.push({s:"\uD654\uC131",at:[-.38,-1.58,0],dy:2},{s:"\uB2EC",at:[1.42,-1.58,0],dy:2})),_>3.85&&t.push({s:"\uB9E8\uD2C0 83\uAC1C",at:[0,.6,.2],dy:-12,b:1},{s:"\uC9C0\uAC01 1\uAC1C",at:[-1.82,-1.5,0],dy:4},{s:"\uC678\uD575 15\uAC1C",at:[0,-1.55,0],dy:4},{s:"\uB0B4\uD575 1\uAC1C",at:[1.82,-1.5,0],dy:4})}if(s==="room"&&!n&&!In.matches&&E.lab&&E.t.room<.4&&t.push({s:"\uBB3C\uBCD1",at:[.45,1.05,-.62],dy:-26},{s:"\uC804\uB4F1",at:[-1,2.3,-.35],dy:-4}),s==="core"&&(n?n.done:E.lab)){let p=E.t.deep,_=(m,g)=>[Math.cos(an(g))*m,Math.sin(an(g))*m,.01];t.push({s:"\uB9E8\uD2C0",at:_(.78,-24),dy:-11}),t.push({s:"\uC678\uD575",at:_(.38,-24),dy:-11}),t.push({s:"\uB0B4\uD575",at:[.05,-.02,.19],dy:-11}),t.push({s:"\uC9C0\uAC01",at:_(1,-40),dy:-4,ax:.6}),n||t.push({s:`${cn(Math.round(p))} km`,at:[Math.cos(an(24))*(1-p/6371),Math.sin(an(24))*(1-p/6371),.012],dy:-32})}if(s==="crust"&&!n&&E.t.crust>.3){let p=E.t.crust;t.push({s:r.P.nB?"\uB9E8\uD2C0 \uB3C4\uCC29!":`\uBC14\uB2E4 ${Math.min(p,r.E.B).toFixed(1)} km`,at:r.P.nB?vr(ys,-1.32,1.2):vr(ys,-1.32,1.2),dy:0},{s:r.P.nA?"\uB9E8\uD2C0 \uB3C4\uCC29!":`\uB545 ${Math.min(p,r.E.A).toFixed(1)} km`,at:r.P.A,dy:8,ax:r.P.nA?0:.1})}s==="crust"&&(n?n.done:E.lab)&&t.push({s:n||r.P.nA?`\uB300\uB959 \uC9C0\uAC01
\uC57D 35 km`:"\uB300\uB959 \uC9C0\uAC01",at:[-2.75,-1.6,1.2]},{s:n||r.P.nB?"\uD574\uC591 \uC9C0\uAC01 \uC57D 5 km":"\uD574\uC591 \uC9C0\uAC01",at:[2.75,-.78,1.2],dy:-11},{s:"\uBC14\uB2E4",at:[3.7,-.24,1.2],dy:-12},{s:"\uB9E8\uD2C0",at:[0,-4.6,1.2]},{s:"\uBAA8\uD638\uBA74",at:[.55,-2.2,1.2],ax:.6}),s==="block"&&!n&&E.lab&&(t.push({s:"\uC9C0\uC9C4",at:[-4.15,-.32,0]}),r.mk&&E.t.wave<.3&&t.push({s:"\uC774 \uC54C\uAC31\uC774\uB97C \uBCF4\uC138\uC694",at:[r.mk.x,r.mk.y+.12,r.mk.z],dy:-34})),zy(t)}var By=[[.55,"\uC11C\uC6B8\uC758 \uAC00\uC7A5 \uB192\uC740 \uAC74\uBB3C\uC744 \uAC70\uAFB8\uB85C \uC138\uC6B4 \uAE4A\uC774"],[4,"\uAC00\uC7A5 \uAE4A\uC740 \uAE08\uAD11, \uC57D 4 km"],[12.2,"\uC0AC\uB78C\uC774 \uD310 \uAC00\uC7A5 \uAE4A\uC740 \uAD6C\uBA4D, \uC57D 12 km"],[35,"\uBAA8\uD638\uBA74, \uC5EC\uAE30\uBD80\uD130 \uB9E8\uD2C0"],[180,"\uB2E4\uC774\uC544\uBAAC\uB4DC\uAC00 \uB9CC\uB4E4\uC5B4\uC9C0\uB294 \uAE4A\uC774"],[700,"\uAC00\uC7A5 \uAE4A\uC740 \uC9C0\uC9C4\uC774 \uC77C\uC5B4\uB098\uB294 \uACF3"],[2891,"\uC5EC\uAE30\uBD80\uD130 \uC678\uD575, S\uD30C\uAC00 \uBA48\uCD94\uB294 \uACF3"],[5150,"\uC5EC\uAE30\uBD80\uD130 \uB0B4\uD575"],[6371,"\uC9C0\uAD6C\uC758 \uC911\uC2EC, 6,371 km"]],Ec=[];function zy(i){for(;Ec.length<i.length;){let t=document.createElement("div");t.className="tag",ct("#labs").append(t),Ec.push(t)}Ec.forEach((t,e)=>{let n=i[e];if(t.hidden=!n,!n)return;t.s!==n.s&&(t.textContent=t.s=n.s,t.w=0),t.w||(t.w=t.offsetWidth,t.h=t.offsetHeight);let[s,r]=n.px||zu(...n.at);t.style.opacity=n.o??1;let a=ln(s+(n.ax||0)*t.w,t.w/2+2,Ie-t.w/2-2),o=ln(r+(n.dy||0),0,qe-t.h);t.style.transform=`translate(${a-t.w/2}px,${o}px)`})}var Iu=i=>{let t=Math.sin(i*91.7)*47453.5;return t-Math.floor(t)-.5};function ky(){let i=ct("#sg"),t=i.getBoundingClientRect();if(!t.width)return;let e=Math.min(devicePixelRatio||1,2),n=t.width,s=t.height;(i.width!==Math.round(n*e)||i.height!==Math.round(s*e))&&(i.width=Math.round(n*e),i.height=Math.round(s*e));let r=i.getContext("2d");r.setTransform(e,0,0,e,0,0),r.clearRect(0,0,n,s);let a=Jt()==="room",o=E.tab==="wave",l=a?dn.room.max:o?10:26,c=a?E.t.room:o?E.t.wave:Math.max(0,E.t.earth-1),h=v=>8+v/l*(n-16),f=s*.46;if(r.strokeStyle="rgba(255,255,255,.22)",r.lineWidth=1,r.beginPath(),r.moveTo(8,s-18),r.lineTo(n-8,s-18),r.stroke(),r.fillStyle="#bfbdb5",r.font='13px "IBM Plex Sans KR",sans-serif',r.textAlign="center",a)for(let v=0;v<=l-1;v+=5)r.fillText(v+"\uCD08",h(v)+(v?0:6),s-3);else if(!o)for(let v of[0,5,10,15,20,25])r.fillText(v+(v===25?"\uBD84":""),h(v),s-3);let d,u,p=1,_;if(a)_=v=>{let S=fr(v,E.km);return S.y*9+S.x*7.5};else if(o)_=v=>{let S=vs(.9,v,E.mode,E.liq);return S.p*.55+S.s};else{let v=Tr(),S=Dc(v),M=Nc(v);d=S&&S.t/60,u=M&&M/60,p=S&&S.k==="weak"?.25:.6;let A=(b,x)=>b<0?0:Math.exp(-b*x)*(1-Math.exp(-b*14));_=b=>(d?p*A(b-d,.75)*Math.sin(b*31+Iu(Math.floor(b*9))):0)+(u?1.05*A(b-u,.5)*Math.sin(b*19+Iu(Math.floor(b*7))*1.4):0)}r.strokeStyle="#f3f2ee",r.lineWidth=1.5,r.beginPath();let m=Math.round(n*2);for(let v=0;v<=m;v++){let S=v/m*l;if(S>c)break;let M=f-(_(S)+Iu(v)*.05)*s*.36;v?r.lineTo(h(S),M):r.moveTo(h(S),M)}r.stroke(),Gy=!1,r.font='600 14px "IBM Plex Sans KR",sans-serif';let g=(v,S,M)=>{v&&c>=v&&(r.fillStyle=M,r.textAlign=v>l*.85?"right":"left",r.fillText(S,h(v)+(v>l*.85?-4:3),13),r.strokeStyle=M,r.globalAlpha=.6,r.beginPath(),r.moveTo(h(v),2),r.lineTo(h(v),s-18),r.stroke(),r.globalAlpha=1)};a?(g($e,"P\uD30C","#fff"),g($e+ui(E.km),"S\uD30C","#58c4ff")):o?(E.mode!=="s"&&g(.9/Cu,"P\uD30C","#fff"),E.mode!=="p"&&!E.liq&&g(.9/Pu,"S\uD30C","#58c4ff")):(g(d,p<.5?"\uC57D\uD55C P\uD30C":"P\uD30C","#fff"),g(u,"S\uD30C","#58c4ff"))}var Gy=!0,bs="",Hp=(i,t)=>`<tr><th scope="row">${i}</th><td>${t}</td></tr>`;function tm(){if(E.quiz)return;let i=Jt();if(i==="find")return Wy();let t=E.t[i],e=dn[i],n=Uc(i,t);ky(),ct("#prev").disabled=t<=e.rep[0]*(i==="deep"?1:0)+.001,ct("#next").disabled=t>=e.max-.001,i==="deep"&&Vy(t);let s=[i,n,E.mode,E.liq,E.qk,E.crust,E.port,E.size,E.km,E.duck,i==="wave"&&E.liq&&(t>1.2)+(t>=1.8),i==="crust"&&t>=4.6,i==="size"&&E.gs.on].join();if(s===bs)return;bs=s;let r=$p(i,n,t);if(document.body.classList.toggle("gsing",i==="size"&&!n),document.body.classList.toggle("crng",i==="crust"&&n<2),ct("#nm").textContent=i==="crust"?"\uB6AB\uAE30 \uB300\uACB0":i==="size"&&!n?"\uC5B4\uB9BC\uD574 \uBCF4\uAE30":e.n[n],ct("#tx").textContent=r[0],ct("#mt").textContent=r[1],ct("#more").hidden=!r[1],Hy(i,n),n&&(ct("#hint").hidden=!0),Sn("#marks button").forEach((a,o)=>{a.classList.toggle("on",o===n),o===n?a.setAttribute("aria-current","step"):a.removeAttribute("aria-current")}),gn.setAttribute("aria-label",r[0]),i==="earth"){let a=Tr(),o=Dc(a),l=Nc(a);ct("#sT").textContent=`\uC11C\uC6B8\uAE4C\uC9C0 ${cn(Math.round(a*111.195/100)*100)} km (\uB545 \uC704\uB85C \uC7B0 \uAC70\uB9AC)`,ct("#sR").innerHTML=`<tbody>${Hp("P\uD30C",o?o.k==="weak"?`\uC57D\uD558\uAC8C ${ka(o.t)}`:`<b>${ka(o.t)}</b>`:"\uACE7\uBC14\uB85C \uC624\uC9C0 \uC54A\uC544\uC694")}${Hp("S\uD30C",l?`<b>${ka(l)}</b>`:"\uC624\uC9C0 \uC54A\uC544\uC694")}</tbody>`,ct("#sN").textContent=l?`P\uD30C\uAC00 \uC628 \uB4A4 ${ka(l-o.t).replace("0\uBD84 ","").replace("\uBD84 00\uCD08","\uBD84")} \uC9C0\uB098 S\uD30C\uAC00 \uC640\uC694. \uBA40\uC218\uB85D \uC774 \uCC28\uC774\uAC00 \uCEE4\uC694.`:o.k==="weak"?"\uC11C\uC6B8\uC774 P\uD30C\uAC00 \uAC70\uC758 \uC624\uC9C0 \uC54A\uB294 \uACF3\uC5D0 \uB4E4\uC5B4 \uC788\uC5B4\uC694. \uB0B4\uD575\uC744 \uAC70\uCE5C \uC57D\uD55C P\uD30C\uB9CC \uC640\uC694.":"P\uD30C\uB294 \uD575\uC744 \uC9C0\uB098\uC11C \uC624\uACE0, S\uD30C\uB294 \uD575\uC5D0 \uB9C9\uD600\uC694."}}var em=320,yr=170,Ri=i=>30+i/6371*(em-42),di=i=>yr-24-i/14*(yr-40);{let i=[[],[],[]],t=[[],[]],e="",n="";for(let s=0;s<=6371;s+=12){let r=6371-s,a=xs(Math.max(1,r),0),o=xs(Math.max(1,r),1);e+=(s?"L":"M")+Ri(s).toFixed(1)+" "+di(a).toFixed(1),o&&(n+=(n&&!t.br?"L":"M")+Ri(s).toFixed(1)+" "+di(o).toFixed(1)),t.br=!o}ct("#vg").innerHTML=[0,5,10].map(s=>`<line x1="30" x2="${em-12}" y1="${di(s)}" y2="${di(s)}" class="${s?"gl":"ax"}"/><text x="24" y="${di(s)+5}" text-anchor="end">${s}</text>`).join("")+[2891,5150].map(s=>`<line x1="${Ri(s)}" x2="${Ri(s)}" y1="12" y2="${yr-24}" class="bd"/>`).join("")+[0,2900,5100].map((s,r)=>`<text x="${Ri(s)}" y="${yr-6}" text-anchor="${r?"middle":"start"}">${r?cn(s)+(r===2?" km":""):"0"}</text>`).join("")+`<rect id="cl" x="30" y="12" height="${yr-36}" width="0" fill="rgba(255,255,255,.07)"/><path d="${e}" class="lp"/><path d="${n}" class="ls"/><text x="${Ri(1700)}" y="${di(13.6)}" class="tp">P\uD30C</text><text x="${Ri(1700)}" y="${di(4.9)}" class="ts">S\uD30C</text>`+["\uB9E8\uD2C0","\uC678\uD575","\uB0B4\uD575"].map((s,r)=>`<text id="ly${r+1}" x="${Ri([950,4020,5760][r])}" y="${di([1.2,1.2,1.2][r])}" text-anchor="middle" class="ly">${s}</text>`).join("")+`<line id="cu" y1="8" y2="${yr-24}" class="cur"/><circle id="cp" r="5" fill="#fff"/><circle id="cs" r="5" fill="#58c4ff"/>`}function Vy(i){let t=xs(Math.max(1,6371-i),0),e=xs(Math.max(1,6371-i),1),n=Ri(i),s=ur[Pa(i)];ct("#cu").setAttribute("x1",n),ct("#cu").setAttribute("x2",n),ct("#cl").setAttribute("width",Math.max(0,n-30)),ct("#cp").setAttribute("cx",n),ct("#cp").setAttribute("cy",di(t)),ct("#cs").setAttribute("cx",n),ct("#cs").setAttribute("cy",di(e)),ct("#cs").style.display=e?"":"none";let r=Sp(i)*1e4/1.01325,a=i<4?"1\uAE30\uC555\uCBE4":r<9500?`\uC57D ${cn(Math.round(r/100)*100)}\uAE30\uC555`:`\uC57D ${cn(r>1e5?Math.round(r/1e4):Math.round(r/1e3)/10)}\uB9CC \uAE30\uC555`;ct("#dF").innerHTML=`<div><span>\uAE4A\uC774</span><b>${cn(Math.round(i))}<small> km</small></b></div><div><span>\uC0C1\uD0DC</span><b>${s.st}</b></div><div><span>\uC628\uB3C4</span><b class="s">${nm(i)}</b></div><div><span>\uC555\uB825</span><b class="s">${a}</b></div>`}var Hy=(i,t)=>{ct("#tx").classList.toggle("alert",i==="room"&&t===2)};function Wy(){let i=Qp(),t=i.n,e=E.g,n=i.p===t&&i.s===t;ct("#gk").textContent=cn(e.rc)+" km";let s=e.liq?Wa.filter(([o])=>Fc()(o).s).reduce((o,[l])=>Math.max(o,l),0):0;n&&!E.won&&(E.won=!0,ye()),!n&&E.won&&(E.won=!1,E.rv=0);let r;n?r="\uBAA8\uB4E0 \uAD00\uCE21\uC18C\uC758 \uAE30\uB85D\uACFC \uB9DE\uC558\uC5B4\uC694! \uD575\uC758 \uBC14\uAE65\uCABD\uC740 \uC561\uCCB4\uC774\uACE0, \uC548\uCABD\uC5D0 \uACE0\uCCB4 \uB0B4\uD575\uC774 \uC788\uC5B4\uC694.":E.tch?e.liq?s>100?r="S\uD30C\uAC00 \uC2E4\uC81C\uBCF4\uB2E4 \uB354 \uBA3C \uACF3\uAE4C\uC9C0 \uAC04\uB2E4\uACE0 \uB098\uC640\uC694. \uD575\uC774 S\uD30C\uB97C \uB354 \uB113\uAC8C \uB9C9\uC544\uC57C \uD574\uC694.":s<100?r="S\uD30C\uAC00 \uC2E4\uC81C\uBCF4\uB2E4 \uAC00\uAE4C\uC6B4 \uACF3\uAE4C\uC9C0\uB9CC \uAC04\uB2E4\uACE0 \uB098\uC640\uC694. \uD575\uC774 \uB108\uBB34 \uCEE4\uC694.":e.ri?r="\uAC70\uC758 \uB2E4 \uC654\uC5B4\uC694. \xD7\uD45C\uAC00 \uB0A8\uC740 \uACF3\uC744 \uC0B4\uD3B4\uBCF4\uC138\uC694.":r="S\uD30C\uB294 \uBAA8\uB450 \uB9DE\uC544\uC694! \uADF8\uB7F0\uB370 P\uD30C\uAC00 \uC624\uC9C0 \uC54A\uC544\uC57C \uD560 \uACF3\uC5D0 \uC2E4\uC81C\uB85C\uB294 \uC57D\uD55C P\uD30C\uAC00 \uC640\uC694. \uD575 \uC18D\uC5D0 \uBB34\uC5C7\uC774 \uB354 \uC788\uC744\uAE4C\uC694?":r="\uD575\uC774 \uACE0\uCCB4\uB77C\uBA74 S\uD30C\uAC00 \uBC18\uB300\uD3B8\uC5D0\uB3C4 \uAC00\uC57C \uD574\uC694. \uADF8\uB7F0\uB370 \uC2E4\uC81C \uBC18\uB300\uD3B8 \uAD00\uCE21\uC18C\uC5D0\uB294 S\uD30C \uAE30\uB85D\uC774 \uC5C6\uC5B4\uC694.":r="\xD7\uD45C\uB294 \uB0B4 \uC0DD\uAC01\uACFC \uC2E4\uC81C \uAE30\uB85D\uC774 \uB2E4\uB978 \uAD00\uCE21\uC18C\uC608\uC694. \uD575\uC758 \uC0C1\uD0DC\uC640 \uD06C\uAE30\uB97C \uBC14\uAFD4 \xD7\uD45C\uB97C \uBAA8\uB450 \uC5C6\uC560 \uBCF4\uC138\uC694.";let a=["f",r,i.p,i.s].join();a!==bs&&(bs=a,ct("#nm").textContent=n?"\uCC3E\uC558\uC5B4\uC694":"\uB545\uC18D\uC744 \uB9DE\uD600 \uBCF4\uC138\uC694",ct("#tx").textContent=r,ct("#more").hidden=!n,ct("#mt").textContent="1913\uB144 \uAD6C\uD150\uBCA0\uB974\uD06C\uAC00 \uD575\uC774 \uC57D 2,900 km \uAE4A\uC774\uC5D0\uC11C \uC2DC\uC791\uD55C\uB2E4\uB294 \uAC83\uC744, 1936\uB144 \uB808\uB9CC\uC774 \uC57D\uD55C P\uD30C \uAE30\uB85D\uC5D0\uC11C \uB0B4\uD575\uC744 \uCC3E\uC544\uB0C8\uC5B4\uC694. \uC544\uBB34\uB3C4 \uAC00 \uBCF4\uC9C0 \uC54A\uC740 \uACF3\uC744 \uC9C0\uC9C4\uD30C\uB85C \uC54C\uC544\uB0B8 \uAC70\uC608\uC694.",ct("#fS").innerHTML=`<tbody><tr><th scope="row">\u25CF P\uD30C</th><td><b>${i.p}</b> / ${t}\uACF3 \uB9DE\uC74C</td></tr><tr><th scope="row"><span style="color:#58c4ff">\u25C6</span> S\uD30C</th><td><b>${i.s}</b> / ${t}\uACF3 \uB9DE\uC74C</td></tr></tbody>`,gn.setAttribute("aria-label",r))}var Xa=ct("#rg");function Vu(){let i=dn[Jt()],t=ct("#marks");t.innerHTML="",i&&(i.n.forEach((e,n)=>{let s=document.createElement("button");s.textContent=e,s.style.left=n/i.n.length*100+"%",s.style.width=100/i.n.length+"%",s.onclick=()=>im(i.rep[n]),t.append(s)}),Xa.max=1e4,Xa.setAttribute("aria-label",{wave:"\uC2DC\uAC04",earth:"\uC9C0\uC9C4\uD30C\uAC00 \uD37C\uC9C0\uB294 \uACFC\uC815",deep:"\uAE4A\uC774"}[E.tab]||"\uC2DC\uAC04"))}var un=i=>{let t=dn[Jt()];t&&(E.t[Jt()]=ln(i,0,t.max),Xa.value=Sr(Jt(),E.t[Jt()])*1e4,Xa.setAttribute("aria-valuetext",Jt()==="deep"?`${Math.round(E.t.deep)} km, ${ur[Pa(E.t.deep)].n}`:t.n[Uc(Jt(),E.t[Jt()])]),Hu(),Ci=!0)},nm=i=>{let t=Mp(i);return t<100?`${Math.round(t)} \u2103`:`\uC57D ${cn(Math.round(t/100)*100)} \u2103`},Hu=()=>{let i=Math.max(0,E.t.earth-1);ct("#clk").textContent=E.tab==="earth"&&E.t.earth>=1?`\uC9C0\uC9C4 \uB4A4 ${ka(i*60)}`:Jt()==="room"&&E.t.room>$e?`P\uD30C\uAC00 \uC628 \uB4A4 ${(E.t.room-$e).toFixed(0)}\uCD08`:Jt()==="crust"&&E.t.crust>.05?`\uD310 \uAE4A\uC774 ${E.t.crust.toFixed(1)} km`:Jt()==="deep"&&!E.crust?`${E.port?cn(Math.round(E.t.deep))+` km
`:""}${ur[Pa(E.t.deep)].n}, ${ur[Pa(E.t.deep)].st}
${nm(E.t.deep)}`:""};function On(){let i=dn[Jt()];i&&(ct("#play").textContent=E.play?"\uBA48\uCD94\uAE30":E.t[Jt()]>=i.max-.001?"\uCC98\uC74C\uBD80\uD130":Jt()==="size"&&E.t.size<.01?"\uAEBC\uB0B4 \uBCF4\uAE30":Jt()==="crust"&&E.t.crust<.01?"\uB6AB\uAE30 \uC2DC\uC791":Jt()==="deep"?"\uB0B4\uB824\uAC00\uAE30":"\uC7AC\uC0DD",Ci=!0)}function Zn(){E.play=!1,E.to=E.tw=null,E.snd&&Yu(),On()}function im(i){Zn();let t=E.t[Jt()],e=dn[Jt()];if(In.matches||Math.abs(i-t)<.001)return un(i),On(),ye();E.tw={from:t,to:i,t0:performance.now(),ms:ln(Math.abs(i-t)/e.max*4200,500,2200)},ye()}var Wu=()=>!E.quiz&&dn[Jt()];function Lc(i){if(!Wu())return;ct("#hint").hidden=!0;let t=dn[Jt()],e=t.rep,n=t.max*1e-4;E.play&&E.to!=null&&i>0?un(E.to):E.tw&&un(E.tw.to);let s=E.t[Jt()],r=e.findIndex(o=>o>s+n),a=i>0?e[r<0?e.length-1:r]:[...e].reverse().find(o=>o<s-n)??e[0];i>0&&!In.matches&&Jt()!=="deep"?(Zn(),E.to=a,E.play=!0,On(),ye()):im(a)}function Ya(){if(Wu()){if(ct("#hint").hidden=!0,E.seen=!0,E.play||E.tw)return Zn();E.to=null,E.t[Jt()]>=dn[Jt()].max-.001&&(Jt()==="room"&&(E.duck=!1,E.dkAt=null,Ln()),un(0)),E.play=!0,On(),ye()}}function Rc(i){Cc=0;let t=i-Fp,e=Math.min(.25,t/1e3||.016);if(Fp=i,Ic(),(E.play||E.tw)&&t>5&&t<1500&&(Ac.push(t),Ac.length>=12)){let r=Ac.sort((a,o)=>a-o)[6];Ac=[],r>38&&(Ga>.8||hn.shadowMap.enabled)&&(Ga<=1&&hn.shadowMap.enabled&&(hn.shadowMap.enabled=!1,qa.traverse(a=>a.material&&(a.material.needsUpdate=!0))),Ga=Math.max(.75,Ga*.75),Ie=0,Ic())}if(E.tw){let r=E.tw,a=ln((i-r.t0)/r.ms);un(Pn(r.from,r.to,a*a*(3-2*a))),a>=1&&(E.tw=null,On())}else if(E.play){let r=dn[Jt()],a=E.t[Jt()],o=E.tab==="earth"&&a<1?.55:Jt()==="size"&&a<.5?.2:r.sp,l=E.slow?.4:1,c=Jt()==="deep"?Bu("deep",Math.min(1,Sr("deep",a)+e/(E.port?30:15)*l)):a+e*o*l,h=E.to??r.max;c>=h-1e-4?(un(h),E.play=!1,E.to=null,On()):un(c)}let n=E.play||E.tw;E.won&&E.rv<1&&(E.rv=In.matches?1:Math.min(1,E.rv+e*.7),Ci=n=!0);let s=!In.matches&&!E.quiz&&i-Xu<6e5&&(E.tab==="earth"&&E.t.earth<.02||E.tab==="deep"&&!(E.size&&E.t.size<1.9)&&(!E.port||E.t.deep>2600&&E.t.deep<5200));E.snd&&Yu(),(Ci||s&&i-(Rc.d||0)>40)&&Pc&&(Ci=!1,Rc.d=i,jp(i),tm(),Nu&&(Nu=!1,Ci=!0)),(n||Ci||s)&&Pc&&!document.hidden&&(Cc=requestAnimationFrame(Rc))}var Xu=performance.now();addEventListener("pointerdown",()=>{Xu=performance.now(),ye()});var $i=(i,t)=>Sn(i).forEach(e=>{let n=t(e);e.classList.toggle("on",n),e.setAttribute("aria-pressed",n)});function Ln(){$i("#wm button",i=>i.dataset.v===E.mode),$i("#wl button",i=>i.dataset.v==="l"===E.liq),$i("#qk button",i=>i.dataset.v===E.qk),$i("#gl button",i=>i.dataset.v==="l"===E.g.liq),$i("#gi button",i=>i.dataset.v==="1"==!!E.g.ri),$i("#cz button",i=>i.dataset.v===(E.size?"3":E.port?"2":E.crust?"1":"0")),$i("#rm button",i=>i.dataset.v==="1"===E.room),$i("#km button",i=>+i.dataset.v===E.km),document.body.classList.toggle("room",Jt()==="room"),document.body.classList.toggle("size",Jt()==="size"),ct("#duck").textContent=E.duck?"\uC77C\uC5B4\uB098\uAE30":innerWidth<460?"\uC228\uAE30":"\uCC45\uC0C1 \uC544\uB798\uB85C \uC228\uAE30",ct("#duck").setAttribute("aria-label",E.duck?"\uC77C\uC5B4\uB098\uAE30":"\uCC45\uC0C1 \uC544\uB798\uB85C \uC228\uAE30"),ct("#duck").setAttribute("aria-pressed",E.duck),document.body.classList.toggle("port",E.tab==="deep"&&E.port),ct("#gR").value=E.g.rc,ct("#gi").parentNode.classList.toggle("off",!E.g.liq),Sn("#gi button").forEach(i=>i.disabled=!E.g.liq),document.body.classList.toggle("crust",E.crust&&E.tab==="deep"),Hu(),bs="",ye()}hc.forEach(i=>{let t=document.createElement("button");t.textContent=i.n,t.dataset.v=i.k,t.onclick=()=>{E.qk=i.k,Zn(),un(0),Ln(),On()},ct("#qk").append(t)});Sn("#wm button").forEach(i=>i.onclick=()=>{E.mode=i.dataset.v,Zn(),un(0),Ln(),In.matches||Ya()});Sn("#wl button").forEach(i=>i.onclick=()=>{E.liq=i.dataset.v==="l",Zn(),un(0),Ln(),In.matches||Ya()});Sn("#gl button").forEach(i=>i.onclick=()=>{E.g.liq=i.dataset.v==="l",E.g.liq||(E.g.ri=0),E.tch=1,Ln()});Sn("#gi button").forEach(i=>i.onclick=()=>{E.g.ri=i.dataset.v==="1"?1221.5:0,Ln()});ct("#gR").oninput=i=>{E.g.rc=+i.target.value,E.tch=1,ct("#hint").hidden=!0,ye()};Sn("#cz button").forEach(i=>i.onclick=()=>{E.crust=i.dataset.v==="1",E.port=i.dataset.v==="2",E.size=i.dataset.v==="3",E.yaw=E.pit=0,E.zoom=1,ct("#home").hidden=!0,Zn(),Vu(),un(E.t[Jt()]),Ln(),On()});ct("#gA").onclick=()=>{E.g={rc:2e3,liq:!1,ri:0},E.won=!1,E.rv=0,E.tch=0,Ln()};Xa.oninput=i=>{(E.play||E.tw)&&Zn(),un(Bu(Jt(),i.target.value/1e4)),On(),ye()};ct("#play").onclick=Ya;ct("#prev").onclick=()=>Lc(-1);ct("#next").onclick=()=>Lc(1);Sn("#rm button").forEach(i=>i.onclick=()=>{Zn(),E.room=i.dataset.v==="1",E.yaw=E.pit=0,E.zoom=1,ct("#home").hidden=!0,ct("#hint").hidden=!0,Vu(),un(E.t[Jt()]),Ln(),On()});ct("#duck").onclick=()=>{E.duck=!E.duck,E.duck&&E.t.room>=$e?E.dkAt=E.t.room:E.dkAt=null,Ln()};Sn("#km button").forEach(i=>i.onclick=()=>{Yp(+i.dataset.v),Zn(),un(0),Ln(),On(),In.matches||Ya()});var qu=(i,t)=>{let e=ct(i);e.onclick=()=>{let n=!e.classList.contains("on");e.classList.toggle("on",n),e.setAttribute("aria-pressed",n),t(n),ye()}};qu("#sLab",i=>E.lab=i);qu("#sSlow",i=>E.slow=i);qu("#sSnd",i=>{E.snd=i,i?Yu():on&&(Mr.gain.value=0)});var on=null,Mr=null,Ba=null,Wp=0;function Yu(){try{if(!on){on=new(window.AudioContext||window.webkitAudioContext);let n=on.sampleRate*3,s=on.createBuffer(1,n,on.sampleRate),r=s.getChannelData(0),a=0;for(let l=0;l<n;l++)a=a*.985+(Math.random()*2-1)*.12,r[l]=a;for(let l=0;l<2e3;l++)r[l]=r[l]*l/2e3+r[n-2e3+l]*(1-l/2e3);let o=on.createBufferSource();o.buffer=s,o.loop=!0,o.loopEnd=(n-2e3)/on.sampleRate,Ba=on.createBiquadFilter(),Ba.type="lowpass",Ba.frequency.value=120,Mr=on.createGain(),Mr.gain.value=0,o.connect(Ba).connect(Mr).connect(on.destination),o.start()}on.resume();let i=Jt()==="room"&&E.play&&!E.quiz&&!document.hidden,t=i?fr(E.t.room,E.km):{p:0,s:0};Mr.gain.setTargetAtTime(Math.min(.9,t.p*.35+t.s*1.1),on.currentTime,.06),Ba.frequency.setTargetAtTime(110+t.p*160+t.s*60,on.currentTime,.1);let e=performance.now();i&&navigator.vibrate&&e-Wp>240&&t.p+t.s>.12&&(Wp=e,navigator.vibrate(t.s>.15?[130,30,60]:[25,45]))}catch{}}var sm=()=>{on&&Mr.gain.setTargetAtTime(0,on.currentTime,.03),navigator.vibrate&&E.snd&&navigator.vibrate(0)},$u=()=>{Ha.getBoundingClientRect().top<0&&Ha.scrollIntoView({block:"start"})};ct("#goF").onclick=()=>{wr("find"),$u()};ct("#goD").onclick=()=>{wr("deep"),$u()};var Xy=["wave","earth","find","deep","quiz"];function wr(i){Zn(),E.quiz=null,E.tab=i,E.yaw=E.pit=0,E.zoom=1,bs="",document.body.dataset.tab=i,Sn("#tabs button").forEach(t=>{let e=t.dataset.t===i;t.setAttribute("aria-selected",e),t.tabIndex=e?0:-1}),Sn("[data-for]").forEach(t=>t.hidden=!t.dataset.for.split(" ").includes(i)),ct("#home").hidden=!0,ct("#more").open=!1,ct("#hint").hidden=i==="quiz"||!!E.seen,ct("#hint").textContent=i==="earth"?"\uC7AC\uC0DD\uC744 \uB204\uB974\uBA74 \uC9C0\uAD6C\uB97C \uC798\uB77C\uC694":"\uC7AC\uC0DD\uC744 \uB20C\uB7EC \uBCF4\uC138\uC694",(i==="deep"||i==="find")&&(ct("#hint").hidden=!0);try{history.replaceState(null,"","#"+i)}catch{}Vu(),dn[i]&&un(E.t[i]),Hu(),i==="quiz"&&Zu(),Ln(),On(),Ic(),Xu=performance.now(),ye()}Sn("#tabs button").forEach((i,t,e)=>{i.onclick=()=>wr(i.dataset.t),i.onkeydown=n=>{let s={ArrowRight:1,ArrowLeft:-1}[n.key];if(s){n.preventDefault(),n.stopPropagation();let r=e[(t+s+e.length)%e.length];r.focus(),wr(r.dataset.t)}}});var _r=i=>{for(let t=i.length-1;t>0;t--){let e=Fu(t+1);[i[t],i[e]]=[i[e],i[t]]}return i},za=ur.map(i=>i.n),Uu=[()=>{let i=Fu(4),t=[15,1500,4e3,5900][i];return{q:`\uB545\uC5D0\uC11C ${cn(t)} km \uB0B4\uB824\uAC04 \uACF3\uC740 \uC5B4\uB290 \uCE35\uC77C\uAE4C\uC694?`,a:za,r:za[i],w:`${za[i]}\uC740 ${["\uB545\uC5D0\uC11C \uC57D 35 km\uAE4C\uC9C0\uC608\uC694(\uB300\uB959).","\uC9C0\uAC01 \uC544\uB798\uBD80\uD130 \uC57D 2,900 km\uAE4C\uC9C0\uC608\uC694.","\uC57D 2,900 km\uBD80\uD130 5,100 km\uCBE4\uAE4C\uC9C0\uC608\uC694.","\uC57D 5,100 km\uBD80\uD130 \uC911\uC2EC\uAE4C\uC9C0\uC608\uC694."][i]}`.replace("\uC9C0\uAC01\uC740","\uB300\uB959 \uC9C0\uAC01\uC740").replace("(\uB300\uB959)",""),scene:"core",d:t,chk:{i,d:t}}},()=>({q:"\uC9C0\uAD6C\uC758 \uCE35 \uAC00\uC6B4\uB370 \uC561\uCCB4\uC778 \uAC83\uC740 \uBB34\uC5C7\uC77C\uAE4C\uC694?",a:za,r:"\uC678\uD575",w:"\uC9C0\uAC01, \uB9E8\uD2C0, \uB0B4\uD575\uC740 \uACE0\uCCB4\uC774\uACE0 \uC678\uD575\uB9CC \uC561\uCCB4\uC608\uC694.",scene:"core",d:0}),()=>({q:"\uB9E8\uD2C0\uC5D0 \uB300\uD55C \uC124\uBA85\uC73C\uB85C \uB9DE\uB294 \uAC83\uC740 \uBB34\uC5C7\uC77C\uAE4C\uC694?",a:_r(["\uACE0\uCCB4\uC774\uACE0 \uC544\uC8FC \uCC9C\uCC9C\uD788 \uC6C0\uC9C1\uC778\uB2E4","\uC561\uCCB4\uB77C\uC11C \uBE60\uB974\uAC8C \uD750\uB978\uB2E4","\uC9C0\uAD6C\uC5D0\uC11C \uAC00\uC7A5 \uC587\uC740 \uCE35\uC774\uB2E4","\uC8FC\uB85C \uCCA0\uACFC \uB2C8\uCF08\uB85C \uB418\uC5B4 \uC788\uB2E4"]),r:"\uACE0\uCCB4\uC774\uACE0 \uC544\uC8FC \uCC9C\uCC9C\uD788 \uC6C0\uC9C1\uC778\uB2E4",w:"\uB9E8\uD2C0\uC740 \uB728\uAC70\uC6B4 \uACE0\uCCB4 \uC554\uC11D\uC774\uC5D0\uC694. \uC9C0\uAD6C \uBD80\uD53C\uC758 80%\uAC00 \uB118\uC5B4\uC694.",scene:"core",d:0}),()=>({q:"\uC9C0\uAC01\uC5D0\uC11C \uC911\uC2EC \uCABD\uC73C\uB85C \uCC28\uB840\uB300\uB85C \uB193\uC740 \uAC83\uC740 \uBB34\uC5C7\uC77C\uAE4C\uC694?",a:_r(["\uC9C0\uAC01, \uB9E8\uD2C0, \uC678\uD575, \uB0B4\uD575","\uC9C0\uAC01, \uC678\uD575, \uB9E8\uD2C0, \uB0B4\uD575","\uC9C0\uAC01, \uB9E8\uD2C0, \uB0B4\uD575, \uC678\uD575","\uB9E8\uD2C0, \uC9C0\uAC01, \uC678\uD575, \uB0B4\uD575"]),r:"\uC9C0\uAC01, \uB9E8\uD2C0, \uC678\uD575, \uB0B4\uD575",w:"\uBC14\uAE65\uCABD \uD575\uC774 \uC678\uD575, \uC548\uCABD \uD575\uC774 \uB0B4\uD575\uC774\uC5D0\uC694.",scene:"core",d:0}),()=>({q:"\uC9C0\uAD6C \uBD80\uD53C\uC5D0\uC11C \uAC00\uC7A5 \uB9CE\uC740 \uBD80\uBD84\uC744 \uCC28\uC9C0\uD558\uB294 \uCE35\uC740 \uBB34\uC5C7\uC77C\uAE4C\uC694?",a:za,r:"\uB9E8\uD2C0",w:"\uB9E8\uD2C0\uC774 83%\uCBE4, \uD575\uC774 16%\uCBE4, \uC9C0\uAC01\uC774 1%\uCBE4\uC774\uC5D0\uC694.",scene:"core",d:0}),()=>({q:"\uC9C0\uAC01\uC5D0 \uB300\uD55C \uC124\uBA85\uC73C\uB85C \uB9DE\uB294 \uAC83\uC740 \uBB34\uC5C7\uC77C\uAE4C\uC694?",a:_r(["\uB300\uB959 \uC9C0\uAC01\uC774 \uD574\uC591 \uC9C0\uAC01\uBCF4\uB2E4 \uB450\uAECD\uB2E4","\uD574\uC591 \uC9C0\uAC01\uC774 \uB300\uB959 \uC9C0\uAC01\uBCF4\uB2E4 \uB450\uAECD\uB2E4","\uB450\uAED8\uAC00 \uC5B4\uB514\uB098 \uB611\uAC19\uB2E4","\uC561\uCCB4 \uC0C1\uD0DC\uC774\uB2E4"]),r:"\uB300\uB959 \uC9C0\uAC01\uC774 \uD574\uC591 \uC9C0\uAC01\uBCF4\uB2E4 \uB450\uAECD\uB2E4",w:"\uB300\uB959 \uC9C0\uAC01\uC740 \uD3C9\uADE0 35 km\uCBE4, \uD574\uC591 \uC9C0\uAC01\uC740 5 km\uCBE4\uC774\uC5D0\uC694.",scene:"crust"}),()=>({q:"[\uC2EC\uD654] \uC9C0\uAE08 \uC561\uCCB4 \uC18D\uC744 \uC9C0\uB098\uAC00\uB294 \uD30C\uB3D9\uC774 \uD558\uB098 \uC788\uC5B4\uC694. \uBB34\uC5C7\uC77C\uAE4C\uC694?",a:["P\uD30C","S\uD30C","\uB458 \uB2E4 \uC9C0\uB098\uAC04\uB2E4","\uB458 \uB2E4 \uBABB \uC9C0\uB098\uAC04\uB2E4"],r:"P\uD30C",w:"\uBC00\uACE0 \uB2F9\uAE30\uB294 P\uD30C\uB294 \uACE0\uCCB4\uC640 \uC561\uCCB4\uB97C \uBAA8\uB450 \uC9C0\uB098\uAC00\uC694. S\uD30C\uB294 \uACE0\uCCB4\uB9CC \uC9C0\uB098\uAC00\uC694.",scene:"block",mode:"p",liq:!0,t:2.3}),()=>({q:"\uAD50\uC2E4\uC5D0\uC11C \uAC11\uC790\uAE30 \uD06C\uAC8C \uD754\uB4E4\uB824\uC694. \uAC00\uC7A5 \uBA3C\uC800 \uD560 \uC77C\uC740 \uBB34\uC5C7\uC77C\uAE4C\uC694?",a:_r(["\uCC45\uC0C1 \uC544\uB798\uB85C \uB4E4\uC5B4\uAC00 \uB2E4\uB9AC\uB97C \uC7A1\uB294\uB2E4","\uC2B9\uAC15\uAE30\uB97C \uD0C0\uACE0 \uB0B4\uB824\uAC04\uB2E4","\uCC3D\uBB38 \uAC00\uAE4C\uC774\uB85C \uAC04\uB2E4","\uB6F0\uC5B4\uC11C \uACC4\uB2E8\uC73C\uB85C \uB098\uAC04\uB2E4"]),r:"\uCC45\uC0C1 \uC544\uB798\uB85C \uB4E4\uC5B4\uAC00 \uB2E4\uB9AC\uB97C \uC7A1\uB294\uB2E4",w:"\uD754\uB4E4\uB9AC\uB294 \uB3D9\uC548\uC5D0\uB294 \uBAB8\uC744 \uBCF4\uD638\uD574\uC694. \uD754\uB4E4\uB9BC\uC774 \uBA48\uCD94\uBA74 \uBA38\uB9AC\uB97C \uBCF4\uD638\uD558\uBA70 \uACC4\uB2E8\uC73C\uB85C \uB098\uAC00\uC694.",scene:"room",t:9.6}),()=>({q:"[\uC2EC\uD654] \uC9C0\uC9C4\uC774 \uB09C \uACF3\uC758 \uBC18\uB300\uD3B8\uC5D0\uC11C\uB294 S\uD30C\uAC00 \uAE30\uB85D\uB418\uC9C0 \uC54A\uC544\uC694. \uAE4C\uB2ED\uC740 \uBB34\uC5C7\uC77C\uAE4C\uC694?",a:_r(["\uC678\uD575\uC774 \uC561\uCCB4\uB77C\uC11C","\uB108\uBB34 \uBA40\uC5B4\uC11C \uC57D\uD574\uC838\uC11C","\uB9E8\uD2C0\uC774 \uACE0\uCCB4\uB77C\uC11C","\uB0B4\uD575\uC774 \uB728\uAC70\uC6CC\uC11C"]),r:"\uC678\uD575\uC774 \uC561\uCCB4\uB77C\uC11C",w:"S\uD30C\uB294 \uC561\uCCB4\uB97C \uC9C0\uB098\uAC00\uC9C0 \uBABB\uD574\uC11C \uC678\uD575\uC5D0\uC11C \uBA48\uCDB0\uC694.",scene:"earth",t:27}),()=>({q:"\uB545\uC18D \uAE4A\uC740 \uACF3\uC744 \uC9C1\uC811 \uAC00 \uBCF4\uC9C0 \uC54A\uACE0 \uC54C\uC544\uB0B8 \uBC29\uBC95\uC740 \uBB34\uC5C7\uC77C\uAE4C\uC694?",a:_r(["\uC9C0\uC9C4\uD30C\uB97C \uBD84\uC11D\uD588\uB2E4","\uC911\uC2EC\uAE4C\uC9C0 \uAD6C\uBA4D\uC744 \uB6AB\uC5C8\uB2E4","\uC704\uC131\uC73C\uB85C \uC18D\uC744 \uCC0D\uC5C8\uB2E4","\uBC14\uB2F7\uBB3C\uC758 \uAE4A\uC774\uB97C \uC7C0\uB2E4"]),r:"\uC9C0\uC9C4\uD30C\uB97C \uBD84\uC11D\uD588\uB2E4",w:"\uC0AC\uB78C\uC774 \uD310 \uAC00\uC7A5 \uAE4A\uC740 \uAD6C\uBA4D\uB3C4 \uC57D 12 km\uC608\uC694. \uACFC\uC77C\uC744 \uB450\uB4DC\uB824 \uC18D\uC744 \uC9D0\uC791\uD558\uB4EF \uC9C0\uC9C4\uD30C\uB85C \uB545\uC18D\uC744 \uC54C\uC544\uB0C8\uC5B4\uC694.",scene:"core",d:12})],pi={n:0,ok:0,old:-1};function Zu(){let i;do i=Fu(Uu.length);while(i===pi.old);pi.old=i;let t=E.quiz={...Uu[i](),done:!1};E.yaw=E.pit=0,E.zoom=1,ct("#home").hidden=!0,ct("#nm").textContent=t.q,ct("#tx").textContent="",ct("#ch").innerHTML="",t.a.forEach(e=>{let n=document.createElement("button");n.className="ghost",n.textContent=e,n.onclick=()=>qy(e,n),ct("#ch").append(n)}),ct("#qnext").hidden=!0,ct("#qn").textContent=pi.n?`${pi.n}\uBB38\uC81C \uAC00\uC6B4\uB370 ${pi.ok}\uAC1C \uB9DE\uD614\uC5B4\uC694`:"",gn.setAttribute("aria-label","\uBB38\uC81C\uC5D0 \uB098\uC628 \uADF8\uB9BC"),ye()}function qy(i,t){let e=E.quiz;if(!e||e.done)return;e.done=!0,pi.n++;let n=i===e.r;n&&pi.ok++,Sn("#ch button").forEach(s=>{s.disabled=!0,s.textContent===e.r?s.classList.add("right"):s===t&&s.classList.add("wrong")}),ct("#tx").textContent=(n?"\uB9DE\uC558\uC5B4\uC694. ":`\uC815\uB2F5: ${e.r}. `)+e.w,ct("#qn").textContent=`${pi.n}\uBB38\uC81C \uAC00\uC6B4\uB370 ${pi.ok}\uAC1C \uB9DE\uD614\uC5B4\uC694`,ct("#qnext").hidden=!1,ct("#qnext").focus({preventScroll:!0}),ye()}ct("#qnext").onclick=()=>{Zu(),$u()};var rm=matchMedia("(max-width:999px) and (min-height:481px)"),am=document.createComment("");ct("#txt").before(am);function om(){let i=rm.matches;document.body.classList.toggle("phone",i),i?ct("#tell").append(ct("#txt")):am.after(ct("#txt")),bs="",ye()}rm.addEventListener("change",om);var fi=new Map,br=null,lm=i=>{let t=gn.getBoundingClientRect(),e=Mn.size,n=i.clientX-t.left,s=i.clientY-t.top,r=e.CX[0]-e.C0[0],a=e.CX[1]-e.C0[1];return[((n-e.C0[0])*r+(s-e.C0[1])*a)/(r*r+a*a),n,s]},Ju=(i,t)=>{let e=E.gs;e.on=!0,i==="c"?(e.c=ln(t,.16,.94),e.i=Math.min(e.i,e.c-.06)):(e.i=ln(t,.05,.86),e.c=Math.max(e.c,e.i+.06)),cm(),ye()},cm=()=>{ct("#g1").value=E.gs.c*6371,ct("#g2").value=E.gs.i*6371,ct("#g1b").textContent=cn(Math.round(E.gs.c*6371/10)*10)+" km",ct("#g2b").textContent=cn(Math.round(E.gs.i*6371/10)*10)+" km"};ct("#g1").oninput=i=>Ju("c",i.target.value/6371);ct("#g2").oninput=i=>Ju("i",i.target.value/6371);cm();for(let i of["touchstart","touchmove"])gn.addEventListener(i,t=>{br&&t.preventDefault()},{passive:!1});gn.addEventListener("pointerdown",i=>{if(Jt()==="size"&&E.t.size<.02&&!E.quiz&&Mn.size?.C0){let[,t,e]=lm(i),n=Mn.size,s=l=>[Pn(n.C0[0],n.CX[0],l),Pn(n.C0[1],n.CX[1],l)],r=l=>{let c=s(l);return Math.hypot(c[0]-t,c[1]-e)},a=r(E.gs.c),o=r(-E.gs.i);if(Math.min(a,o)<34){br=a<o?"c":"i";try{gn.setPointerCapture(i.pointerId)}catch{}i.preventDefault();return}}fi.set(i.pointerId,[i.clientX,i.clientY]);try{gn.setPointerCapture(i.pointerId)}catch{}gn.classList.add("grab")});gn.addEventListener("pointermove",i=>{if(br){let e=lm(i)[0];Ju(br,br==="c"?e:-e);return}if(!fi.has(i.pointerId))return;let t=fi.get(i.pointerId);if(fi.size===2){let[e,n]=[...fi.values()],s=Math.hypot(e[0]-n[0],e[1]-n[1]);fi.set(i.pointerId,[i.clientX,i.clientY]);let[r,a]=[...fi.values()];E.zoom=ln(E.zoom*Math.hypot(r[0]-a[0],r[1]-a[1])/(s||1),1,3)}else{if(E.port&&E.tab==="deep")return;let e=E.tab==="deep"&&!E.crust?.62:Jt()==="room"?.3:Jt()==="crust"?.5:1.15;E.yaw=ln(E.yaw+(t[0]-i.clientX)*.006,-e,e),E.pit=Jt()==="crust"?ln(E.pit+(i.clientY-t[1])*.005,-.15,.3):ln(E.pit+(i.clientY-t[1])*.005,-.7,.9),fi.set(i.pointerId,[i.clientX,i.clientY])}ct("#home").hidden=Math.abs(E.yaw)+Math.abs(E.pit)<.06&&E.zoom<1.03,ye()});["pointerup","pointercancel","lostpointercapture"].forEach(i=>gn.addEventListener(i,t=>{br=null,fi.delete(t.pointerId),fi.size||gn.classList.remove("grab")}));ct("#home").onclick=()=>{E.yaw=E.pit=0,E.zoom=1,ct("#home").hidden=!0,ye()};var Lu=ct("#full");document.documentElement.requestFullscreen?(Lu.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}),document.addEventListener("fullscreenchange",()=>{Lu.textContent=document.fullscreenElement?"\uC791\uAC8C \uBCF4\uAE30":"\uD06C\uAC8C \uBCF4\uAE30",ye()})):Lu.hidden=!0;addEventListener("keydown",i=>{i.ctrlKey||i.metaKey||i.altKey||i.repeat&&i.key===" "||i.target.matches("summary,a")||["gR","g1","g2"].includes(i.target.id)||(i.key==="ArrowRight"?(i.preventDefault(),Lc(1)):i.key==="ArrowLeft"?(i.preventDefault(),Lc(-1)):i.key===" "&&!i.target.matches("button")&&Wu()&&(i.preventDefault(),Ya()))});new ResizeObserver(()=>{Ic(),ye()}).observe(Ha);new IntersectionObserver(i=>{Pc=i[0].isIntersecting,Pc?ye():sm()}).observe(Ha);document.addEventListener("visibilitychange",()=>{document.hidden&&sm(),ye()});gn.addEventListener("webglcontextlost",i=>i.preventDefault());gn.addEventListener("webglcontextrestored",()=>{Ie=0,Zp.env();for(let i in Mn)qa.remove(Mn[i].g),delete Mn[i];ye()});document.fonts?.ready.then(()=>{Ec.forEach(i=>i.w=0),ye()});var hm=()=>{let i=location.hash.slice(1);wr(Xy.includes(i)?i:"earth")};addEventListener("hashchange",()=>{location.hash.slice(1)!==E.tab&&hm()});om();hm();window.__test&&Object.assign(window.__test,{S:E,QZ:pi,QS:Uu,put:un,tab:wr,words:$p,O:Mn,draw:jp,info:tm,sync:Ln,newQ:Zu,tP:Dc,tS:Nc,score:Qp,GR:Fc,OBS:Gu,rec:ku,arrivals:hr,shells:cr,toU:Sr,toT:Bu,TL:dn,idx:Uc,rn:hn,REAL:Ai,dist:Tr});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
