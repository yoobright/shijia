(()=>{var os={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},as={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},md=0,fh=1,gd=2;var zo=1,vd=2,ui=3,an=0,jt=1,en=2,Fi=0,ws=1,dh=2,ph=3,mh=4,xd=5,ts=100,_d=101,yd=102,bd=103,Md=104,wd=200,Sd=201,Td=202,Ed=203,Xa=204,qa=205,Ad=206,Cd=207,Rd=208,Pd=209,Id=210,Ld=211,Dd=212,Ud=213,Nd=214,cl=0,hl=1,ul=2,Ss=3,fl=4,dl=5,pl=6,ml=7,gh=0,Fd=1,Od=2,Oi=0,Bd=1,kd=2,zd=3,Vd=4,Hd=5,Gd=6,Wd=7,th="attached",Xd="detached",vh=300,Ps=301,Is=302,gl=303,vl=304,Vo=306,Rn=1e3,ii=1001,fr=1002,qt=1003,xl=1004;var Ls=1005;var Ct=1006,Tr=1007;var $t=1008;var Xn=1009,xh=1010,_h=1011,Er=1012,_l=1013,ls=1014,Pn=1015,Ar=1016,yl=1017,bl=1018,Cr=1020,yh=35902,bh=35899,Mh=1021,wh=1022,Mn=1023,dr=1026,Rr=1027,cs=1028,Ml=1029,Sh=1030,wl=1031;var Sl=1033,Ho=33776,Go=33777,Wo=33778,Xo=33779,Tl=35840,El=35841,Al=35842,Cl=35843,Rl=36196,Pl=37492,Il=37496,Ll=37808,Dl=37809,Ul=37810,Nl=37811,Fl=37812,Ol=37813,Bl=37814,kl=37815,zl=37816,Vl=37817,Hl=37818,Gl=37819,Wl=37820,Xl=37821,ql=36492,Yl=36494,Zl=36495,jl=36283,$l=36284,Kl=36285,Jl=36286;var Ts=2300,Es=2301,Wa=2302,nh=2400,ih=2401,sh=2402,qd=2500;var Th=0,qo=1,Pr=2,Yd=3200,Zd=3201;var Eh=0,jd=1,Bi="",Dt="srgb",Yt="srgb-linear",uo="linear",ht="srgb";var Ms=7680;var rh=519,$d=512,Kd=513,Jd=514,Ah=515,Qd=516,ep=517,tp=518,np=519,Ya=35044;var Ch="300 es",kn=2e3,fo=2001;var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,co=Math.PI/180,As=180/Math.PI;function Vn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Rh(i,e){return(i%e+e)%e}function s1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function r1(i,e,t){return i!==e?(t-i)/(e-i):0}function ho(i,e,t){return(1-t)*i+t*e}function o1(i,e,t,n){return ho(i,e,1-Math.exp(-t*n))}function a1(i,e=1){return e-Math.abs(Rh(i,e*2)-e)}function l1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function c1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function h1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function u1(i,e){return i+Math.random()*(e-i)}function f1(i){return i*(.5-Math.random())}function d1(i){i!==void 0&&(Df=i);let e=Df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function p1(i){return i*co}function m1(i){return i*As}function g1(i){return(i&i-1)===0&&i!==0}function v1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function x1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ft={DEG2RAD:co,RAD2DEG:As,generateUUID:Vn,clamp:Ze,euclideanModulo:Rh,mapLinear:s1,inverseLerp:r1,lerp:ho,damp:o1,pingpong:a1,smoothstep:l1,smootherstep:c1,randInt:h1,randFloat:u1,randFloatSpread:f1,seededRandom:d1,degToRad:p1,radToDeg:m1,isPowerOfTwo:g1,ceilPowerOfTwo:v1,floorPowerOfTwo:x1,setQuaternionFromProperEuler:_1,normalize:ct,denormalize:Bn},ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*v,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let T=Math.sqrt(x),E=Math.atan2(T,p*b);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let _=a*b;if(l=l*m+f*_,c=c*m+d*_,h=h*m+g*_,u=u*m+v*_,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cc.copy(this).projectOnVector(e),this.sub(Cc)}reflect(e){return this.sub(Cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new U,Uf=new ln,Xe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],b=s[1],x=s[4],_=s[7],T=s[2],E=s[5],A=s[8];return r[0]=o*v+a*b+l*T,r[3]=o*m+a*x+l*E,r[6]=o*p+a*_+l*A,r[1]=c*v+h*b+u*T,r[4]=c*m+h*x+u*E,r[7]=c*p+h*_+u*A,r[2]=f*v+d*b+g*T,r[5]=f*m+d*x+g*E,r[8]=f*p+d*_+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new Xe;function Ph(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ip(){let i=pr("canvas");return i.style.display="block",i}var Nf={};function mr(i){i in Nf||(Nf[i]=!0,console.warn(i))}function sp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ff=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y1(){let i={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yt]:{primaries:e,whitePoint:n,transfer:uo,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var nt=y1();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ks,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ks===void 0&&(Ks=pr("canvas")),Ks.width=e.width,Ks.height=e.height;let s=Ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b1=0,ns=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pc(s[o].image)):r.push(Pc(s[o]))}else r=Pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var M1=0,Ic=new U,Rt=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,s=ii,r=Ct,o=$t,a=Mn,l=Xn,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=Vn(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rn:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rn:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=vh;Rt.DEFAULT_ANISOTROPY=1;var rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(d+1)/2,T=(p+1)/2,E=(h+f)/4,A=(u+v)/4,P=(g+m)/4;return x>_&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=A/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=P/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Rt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ns(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},po=class extends Rt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gr=class extends Rt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gt=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),ba.subVectors(this.max,to),Js.subVectors(e.a,to),Qs.subVectors(e.b,to),er.subVectors(e.c,to),Zi.subVectors(Qs,Js),ji.subVectors(er,Qs),xs.subVectors(Js,er);let t=[0,-Zi.z,Zi.y,0,-ji.z,ji.y,0,-xs.z,xs.y,Zi.z,0,-Zi.x,ji.z,0,-ji.x,xs.z,0,-xs.x,-Zi.y,Zi.x,0,-ji.y,ji.x,0,-xs.y,xs.x,0];return!Lc(t,Js,Qs,er,ba)||(t=[1,0,0,0,1,0,0,0,1],!Lc(t,Js,Qs,er,ba))?!1:(Ma.crossVectors(Zi,ji),t=[Ma.x,Ma.y,Ma.z],Lc(t,Js,Qs,er,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new U,new U,new U,new U,new U,new U,new U,new U],Nn=new U,ya=new Gt,Js=new U,Qs=new U,er=new U,Zi=new U,ji=new U,xs=new U,to=new U,ba=new U,Ma=new U,_s=new U;function Lc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var w1=new Gt,no=new U,Dc=new U,pn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):w1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(no,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(Dc)),this.expandByPoint(no.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bi=new U,Uc=new U,wa=new U,$i=new U,Nc=new U,Sa=new U,Fc=new U,Ai=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Uc.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(Uc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wa),a=$i.dot(this.direction),l=-$i.dot(wa),c=$i.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uc).addScaledVector(wa,f),d}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){Nc.subVectors(t,e),Sa.subVectors(n,e),Fc.crossVectors(Nc,Sa);let o=this.direction.dot(Fc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);let l=a*this.direction.dot(Sa.crossVectors($i,Sa));if(l<0)return null;let c=a*this.direction.dot(Nc.cross($i));if(c<0||l+c>o)return null;let h=-a*$i.dot(Fc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),o=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S1,e,T1)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ki.crossVectors(n,yn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ki.crossVectors(n,yn)),Ki.normalize(),Ta.crossVectors(yn,Ki),s[0]=Ki.x,s[4]=Ta.x,s[8]=yn.x,s[1]=Ki.y,s[5]=Ta.y,s[9]=yn.y,s[2]=Ki.z,s[6]=Ta.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],x=n[7],_=n[11],T=n[15],E=s[0],A=s[4],P=s[8],w=s[12],M=s[1],L=s[5],H=s[9],z=s[13],X=s[2],Y=s[6],G=s[10],K=s[14],W=s[3],le=s[7],fe=s[11],_e=s[15];return r[0]=o*E+a*M+l*X+c*W,r[4]=o*A+a*L+l*Y+c*le,r[8]=o*P+a*H+l*G+c*fe,r[12]=o*w+a*z+l*K+c*_e,r[1]=h*E+u*M+f*X+d*W,r[5]=h*A+u*L+f*Y+d*le,r[9]=h*P+u*H+f*G+d*fe,r[13]=h*w+u*z+f*K+d*_e,r[2]=g*E+v*M+m*X+p*W,r[6]=g*A+v*L+m*Y+p*le,r[10]=g*P+v*H+m*G+p*fe,r[14]=g*w+v*z+m*K+p*_e,r[3]=b*E+x*M+_*X+T*W,r[7]=b*A+x*L+_*Y+T*le,r[11]=b*P+x*H+_*G+T*fe,r[15]=b*w+x*z+_*K+T*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+v*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],b=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,x=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,_=h*v*c-g*u*c+g*a*d-o*v*d-h*a*p+o*u*p,T=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,E=t*b+n*x+s*_+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=b*A,e[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*A,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*A,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,e[4]=x*A,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=_*A,e[9]=(g*u*r-h*v*r-g*n*d+t*v*d+h*n*p-t*u*p)*A,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=T*A,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*m+t*u*m)*A,e[14]=(g*a*s-o*v*s-g*n*l+t*v*l+o*n*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,v=o*h,m=o*u,p=a*u,b=l*c,x=l*h,_=l*u,T=n.x,E=n.y,A=n.z;return s[0]=(1-(v+p))*T,s[1]=(d+_)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+p))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+x)*A,s[9]=(m-b)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),a=tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);let c=1/r,h=1/o,u=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===kn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===fo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===kn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===fo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new U,Fn=new He,S1=new U(0,0,0),T1=new U(1,1,1),Ki=new U,Ta=new U,yn=new U,Bf=new He,kf=new ln,Hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},E1=0,zf=new U,nr=new ln,Mi=new He,Ea=new U,io=new U,A1=new U,C1=new ln,Vf=new U(1,0,0),Hf=new U(0,1,0),Gf=new U(0,0,1),Wf={type:"added"},R1={type:"removed"},ir={type:"childadded",child:null},Oc={type:"childremoved",child:null},yt=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Hn,n=new ln,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new Xe}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Vf,e)}rotateY(e){return this.rotateOnAxis(Hf,e)}rotateZ(e){return this.rotateOnAxis(Gf,e)}translateOnAxis(e,t){return zf.copy(e).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vf,e)}translateY(e){return this.translateOnAxis(Hf,e)}translateZ(e){return this.translateOnAxis(Gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(io,Ea,this.up):Mi.lookAt(Ea,io,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Mi),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),ir.child=e,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R1),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,A1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,C1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yt.DEFAULT_UP=new U(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new U,wi=new U,Bc=new U,Si=new U,sr=new U,rr=new U,Xf=new U,kc=new U,zc=new U,Vc=new U,Hc=new rt,Gc=new rt,Wc=new rt,es=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),wi.subVectors(n,t),Bc.subVectors(e,t);let o=On.dot(On),a=On.dot(wi),l=On.dot(Bc),c=wi.dot(wi),h=wi.dot(Bc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Hc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hc,r.x),o.addScaledVector(Gc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),wi.subVectors(e,t),On.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),On.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,n),rr.subVectors(r,n),kc.subVectors(e,n);let l=sr.dot(kc),c=rr.dot(kc);if(l<=0&&c<=0)return t.copy(n);zc.subVectors(e,s);let h=sr.dot(zc),u=rr.dot(zc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(sr,o);Vc.subVectors(e,r);let d=sr.dot(Vc),g=rr.dot(Vc);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(rr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Xf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Xf,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(sr,o).addScaledVector(rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Rh(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xc(o,r,e+1/3),this.g=Xc(o,r,e),this.b=Xc(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return nt.workingToColorSpace(Qt.copy(this),e),Math.round(Ze(Qt.r*255,0,255))*65536+Math.round(Ze(Qt.g*255,0,255))*256+Math.round(Ze(Qt.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Dt){nt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Aa);let n=ho(Ji.h,Aa.h,t),s=ho(Ji.s,Aa.s,t),r=ho(Ji.l,Aa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Le;Le.NAMES=rp;var P1=0,cn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=ws,this.side=an,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==an&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zt=class extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new U,Ca=new ze,I1=0,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ya,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ya&&(e.usage=this.usage),e}};var go=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vo=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ot=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},L1=0,Cn=new He,qc=new yt,or=new U,bn=new Gt,so=new Gt,Ht=new U,Bt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)?vo:go)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(bn.min,so.min),bn.expandByPoint(Ht),Ht.addVectors(bn.max,so.max),bn.expandByPoint(Ht)):(bn.expandByPoint(so.min),bn.expandByPoint(so.max))}bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ht.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(e,c),Ht.add(or)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new U,l[P]=new U;let c=new U,h=new U,u=new U,f=new ze,d=new ze,g=new ze,v=new U,m=new U;function p(P,w,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(v),a[w].add(v),a[M].add(v),l[P].add(m),l[w].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,w=b.length;P<w;++P){let M=b[P],L=M.start,H=M.count;for(let z=L,X=L+H;z<X;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let x=new U,_=new U,T=new U,E=new U;function A(P){T.fromBufferAttribute(s,P),E.copy(T);let w=a[P];x.copy(w),x.sub(T.multiplyScalar(T.dot(w))).normalize(),_.crossVectors(E,w);let L=_.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,L)}for(let P=0,w=b.length;P<w;++P){let M=b[P],L=M.start,H=M.count;for(let z=L,X=L+H;z<X;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ut(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qf=new He,ys=new Ai,Ra=new pn,Yf=new U,Pa=new U,Ia=new U,La=new U,Yc=new U,Da=new U,Zf=new U,Ua=new U,It=class extends yt{constructor(e=new Bt,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Yc.fromBufferAttribute(u,e),o?Da.addScaledVector(Yc,h):Da.addScaledVector(Yc.sub(t),h))}t.add(Da)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(Ra.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Ra,Yf)===null||ys.origin.distanceToSquared(Yf)>(e.far-e.near)**2))&&(qf.copy(r).invert(),ys.copy(e.ray).applyMatrix4(qf),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,T=x;_<T;_+=3){let E=a.getX(_),A=a.getX(_+1),P=a.getX(_+2);s=Na(this,p,e,n,c,h,u,E,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=Na(this,o,e,n,c,h,u,b,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,T=x;_<T;_+=3){let E=_,A=_+1,P=_+2;s=Na(this,p,e,n,c,h,u,E,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=m,x=m+1,_=m+2;s=Na(this,o,e,n,c,h,u,b,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function D1(i,e,t,n,s,r,o,a){let l;if(e.side===jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===an,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Na(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Pa),i.getVertexPosition(l,Ia),i.getVertexPosition(c,La);let h=D1(i,e,t,n,Pa,Ia,La,Zf);if(h){let u=new U;es.getBarycoord(Zf,Pa,Ia,La,u),s&&(h.uv=es.getInterpolatedAttribute(s,a,l,c,u,new ze)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,l,c,u,new ze)),o&&(h.normal=es.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};es.getNormal(Pa,Ia,La,f.normal),h.face=f,h.barycoord=u}return h}var vr=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function g(v,m,p,b,x,_,T,E,A,P,w){let M=_/A,L=T/P,H=_/2,z=T/2,X=E/2,Y=A+1,G=P+1,K=0,W=0,le=new U;for(let fe=0;fe<G;fe++){let _e=fe*L-z;for(let De=0;De<Y;De++){let Be=De*M-H;le[v]=Be*b,le[m]=_e*x,le[p]=X,c.push(le.x,le.y,le.z),le[v]=0,le[m]=0,le[p]=E>0?1:-1,h.push(le.x,le.y,le.z),u.push(De/A),u.push(1-fe/P),K+=1}}for(let fe=0;fe<P;fe++)for(let _e=0;_e<A;_e++){let De=f+_e+Y*fe,Be=f+_e+Y*(fe+1),$e=f+(_e+1)+Y*(fe+1),Fe=f+(_e+1)+Y*fe;l.push(De,Be,Fe),l.push(Be,$e,Fe),W+=6}a.addGroup(d,W,w),d+=W,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function U1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ih(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var op={clone:Ds,merge:tn},N1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N1,this.fragmentShader=F1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=U1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xo=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new U,jf=new ze,$f=new ze,Nt=class extends xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,jf,$f),t.subVectors($f,jf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ar=-90,lr=1,$a=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(ar,lr,e,t);s.layers=this.layers,this.add(s);let r=new Nt(ar,lr,e,t);r.layers=this.layers,this.add(r);let o=new Nt(ar,lr,e,t);o.layers=this.layers,this.add(o);let a=new Nt(ar,lr,e,t);a.layers=this.layers,this.add(a);let l=new Nt(ar,lr,e,t);l.layers=this.layers,this.add(l);let c=new Nt(ar,lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_o=class extends Rt{constructor(e=[],t=Ps,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ka=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vr(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Fi});r.uniforms.tEquirect.value=t;let o=new It(s,r),a=t.minFilter;return t.minFilter===$t&&(t.minFilter=Ct),new $a(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},zn=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},O1={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var yo=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ya,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new U,yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Kf=new U,Jf=new rt,Qf=new rt,B1=new U,ed=new He,Fa=new U,Zc=new pn,td=new He,jc=new Ai,bo=class extends It{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=th,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(s),e.ray.intersectsSphere(Zc)!==!1&&(td.copy(s).invert(),jc.copy(e.ray).applyMatrix4(td),!(this.boundingBox!==null&&jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Jf.fromBufferAttribute(s.attributes.skinIndex,e),Qf.fromBufferAttribute(s.attributes.skinWeight,e),Kf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Qf.getComponent(r);if(o!==0){let a=Jf.getComponent(r);ed.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(B1.copy(Kf).applyMatrix4(ed),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},br=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wn=class extends Rt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=qt,h=qt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nd=new He,k1=new He,Mo=class i{constructor(e=[],t=[]){this.uuid=Vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:k1;nd.multiplyMatrices(a,t[r]),nd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Wn(t,e,e,Mn,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new br),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},is=class extends ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new He,id=new He,Oa=[],sd=new Gt,z1=new He,ro=new It,oo=new pn,wo=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,z1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),sd.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),oo.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),id.multiplyMatrices(n,cr),ro.matrixWorld=id,ro.raycast(e,Oa);for(let o=0,a=Oa.length;o<a;o++){let l=Oa[o];l.instanceId=r,l.object=this,t.push(l)}Oa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wn(new Float32Array(s*this.count),s,this.count,cs,Pn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$c=new U,V1=new U,H1=new Xe,dn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$c.subVectors(n,t).cross(V1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($c),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||H1.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new pn,G1=new ze(.5,.5),Ba=new U,Ci=class{constructor(e=new dn,t=new dn,n=new dn,s=new dn,r=new dn,o=new dn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],b=r[12],x=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,p-g,T-b).normalize(),s[1].setComponents(c+o,d+h,p+g,T+b).normalize(),s[2].setComponents(c+a,d+u,p+v,T+x).normalize(),s[3].setComponents(c-a,d-u,p-v,T-x).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,p-m,T-_).normalize();else if(s[4].setComponents(c-l,d-f,p-m,T-_).normalize(),t===kn)s[5].setComponents(c+l,d+f,p+m,T+_).normalize();else if(t===fo)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=G1.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Mr=class extends cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ja=new U,Qa=new U,rd=new He,ao=new Ai,ka=new pn,Kc=new U,od=new U,Cs=class extends yt{constructor(e=new Bt,t=new Mr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ja.fromBufferAttribute(t,s-1),Qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Qa);e.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;rd.copy(s).invert(),ao.copy(e.ray).applyMatrix4(rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){let p=h.getX(v),b=h.getX(v+1),x=za(this,e,ao,l,p,b,v);x&&t.push(x)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=za(this,e,ao,l,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){let p=za(this,e,ao,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=za(this,e,ao,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function za(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ja.fromBufferAttribute(a,s),Qa.fromBufferAttribute(a,r),t.distanceSqToSegment(Ja,Qa,Kc,od)>n)return;Kc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kc);if(!(c<e.near||c>e.far))return{distance:c,point:od.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ad=new U,ld=new U,So=class extends Cs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ad.fromBufferAttribute(t,s),ld.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ad.distanceTo(ld);e.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},To=class extends Cs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},wr=class extends cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cd=new He,oh=new Ai,Va=new pn,Ha=new U,Eo=class extends yt{constructor(e=new Bt,t=new wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;cd.copy(s).invert(),oh.copy(e.ray).applyMatrix4(cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);Ha.fromBufferAttribute(u,m),hd(Ha,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Ha.fromBufferAttribute(u,g),hd(Ha,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hd(i,e,t,n,s,r,o){let a=oh.distanceSqToPoint(i);if(a<t){let l=new U;oh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ao=class extends Rt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Co=class extends Rt{constructor(e,t,n=ls,s,r,o,a=qt,l=qt,c,h=dr,u=1){if(h!==dr&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ro=class extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ss=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let x=0;x<c;x++){let _=x*u-r;g.push(_,-b,0),v.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let x=b+c*p,_=b+c*(p+1),T=b+1+c*(p+1),E=b+1+c*p;d.push(x,_,E),d.push(_,T,E)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Po=class extends cn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Le(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Ri=class extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends Ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var el=class extends cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tl=class extends cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ga(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function W1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function X1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ud(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function ap(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nl=class extends Pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=e,a=2*t-n;break;case sh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=e,l=2*n-t;break;case sh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+b*o[c+T]+x*o[l+T]+_*o[u+T];return r}},il=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},sl=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ga(t,this.TimeBufferType),this.values=Ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ga(e.times,Array),values:Ga(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case Es:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Es;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&W1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Es;var Ii=class extends gn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Ts;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Io.prototype.ValueTypeName="color";var ai=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};ai.prototype.ValueTypeName="number";var rl=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},li=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};li.prototype.ValueTypeName="quaternion";li.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends gn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Ts;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};ci.prototype.ValueTypeName="vector";var Lo=class{constructor(e="",t=-1,n=[],s=qd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Vn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Y1(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=X1(l);l=ud(l,1,h),c=ud(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ai(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,v){if(d.length!==0){let m=[],p=[];ap(d,m,p,g),m.length!==0&&v.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let m=[],p=[];for(let b=0;b!==f[g].morphTargets.length;++b){let x=f[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}s.push(new ai(".morphTargetInfluence["+v+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(ci,d+".position",f,"pos",s),n(li,d+".quaternion",f,"rot",s),n(ci,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function q1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ai;case"vector":case"vector2":case"vector3":case"vector4":return ci;case"color":return Io;case"quaternion":return li;case"bool":case"boolean":return Ii;case"string":return Li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Y1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=q1(i.type);if(i.times===void 0){let t=[],n=[];ap(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ol=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lp=new ol,hi=class{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},ah=class extends Error{constructor(e,t){super(e),this.response=t}},Sr=class extends hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=si.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:s});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ti[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){b();function b(){u.read().then(({done:x,value:_})=>{if(x)p.close();else{v+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let E=0,A=h.length;E<A;E++){let P=h[E];P.onProgress&&P.onProgress(T)}p.enqueue(_),b()}},x=>{p.error(x)})}}});return new Response(m)}else throw new ah(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{si.add(`file:${e}`,c);let h=Ti[e];delete Ti[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ti[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ti[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=new WeakMap,al=class extends hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=si.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=hr.get(o);u===void 0&&(u=[],hr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=pr("img");function l(){h(),t&&t(this);let u=hr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}hr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),si.remove(`image:${e}`);let f=hr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),si.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Do=class extends hi{constructor(e){super(e)}load(e,t,n,s){let r=new Rt,o=new al(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Rs=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Uo=class extends Rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jc=new He,fd=new U,dd=new U,No=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),Jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lh=class extends No{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=As*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Fo=class extends Rs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pd=new He,lo=new U,Qc=new U,ch=class extends No{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),n.position.copy(lo),Qc.copy(n.position),Qc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qc),n.updateMatrixWorld(),s.makeTranslation(-lo.x,-lo.y,-lo.z),pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pd,n.coordinateSystem,n.reversedDepth)}},Oo=class extends Rs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Di=class extends xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hh=class extends No{constructor(){super(new Di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new hh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ui=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var eh=new WeakMap,Bo=class extends hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=si.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(eh.has(o)===!0)s&&s(eh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return si.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),eh.set(l,c),si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});si.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ll=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Lh="\\[\\]\\.:\\/",Z1=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",j1="[^"+Lh.replace("\\.","")+"]",$1=/((?:WC+[\/:])*)/.source.replace("WC",Dh),K1=/(WCOD+)?/.source.replace("WCOD",j1),J1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),Q1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),eg=new RegExp("^"+$1+K1+J1+Q1+"$"),tg=["material","materials","bones","map"],uh=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z1,"")}static parseTrackName(e){let t=eg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=uh;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sb=new Float32Array(1);var Ni=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ko=class extends ri{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Uh(i,e,t,n){let s=ng(n);switch(t){case Mh:return i*e;case cs:return i*e/s.components*s.byteLength;case Ml:return i*e/s.components*s.byteLength;case Sh:return i*e*2/s.components*s.byteLength;case wl:return i*e*2/s.components*s.byteLength;case wh:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case Sl:return i*e*4/s.components*s.byteLength;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:case Cl:return Math.max(i,16)*Math.max(e,8)/4;case Tl:case Al:return Math.max(i,8)*Math.max(e,8)/2;case Rl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ql:case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ng(i){switch(i){case Xn:case xh:return{byteLength:1,components:1};case Er:case _h:case Ar:return{byteLength:2,components:1};case yl:case bl:return{byteLength:2,components:4};case ls:case _l:case Pn:return{byteLength:4,components:1};case yh:case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Lp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sg(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ug=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Rg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Pg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Kg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,i2=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,s2=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,r2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,o2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p2=`#if defined( USE_POINTS_UV )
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
#endif`,m2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y2=`#ifdef USE_MORPHTARGETS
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
#endif`,b2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,w2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,S2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A2=`#ifdef USE_NORMALMAP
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
#endif`,C2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,U2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,V2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,H2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,G2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,W2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X2=`#ifdef USE_SKINNING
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
#endif`,q2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y2=`#ifdef USE_SKINNING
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
#endif`,Z2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J2=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Q2=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rv=`uniform sampler2D t2D;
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`#include <common>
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
}`,uv=`#if DEPTH_PACKING == 3200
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
}`,fv=`#define DISTANCE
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
}`,dv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`uniform float scale;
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
}`,vv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,yv=`#define LAMBERT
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
}`,bv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Mv=`#define MATCAP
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
}`,wv=`#define MATCAP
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
}`,Sv=`#define NORMAL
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
}`,Tv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ev=`#define PHONG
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
}`,Av=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cv=`#define STANDARD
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
}`,Rv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Pv=`#define TOON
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
}`,Iv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Lv=`uniform float size;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Nv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fv=`uniform float rotation;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:rg,alphahash_pars_fragment:og,alphamap_fragment:ag,alphamap_pars_fragment:lg,alphatest_fragment:cg,alphatest_pars_fragment:hg,aomap_fragment:ug,aomap_pars_fragment:fg,batching_pars_vertex:dg,batching_vertex:pg,begin_vertex:mg,beginnormal_vertex:gg,bsdfs:vg,iridescence_fragment:xg,bumpmap_pars_fragment:_g,clipping_planes_fragment:yg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:wg,color_fragment:Sg,color_pars_fragment:Tg,color_pars_vertex:Eg,color_vertex:Ag,common:Cg,cube_uv_reflection_fragment:Rg,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ug,colorspace_fragment:Ng,colorspace_pars_fragment:Fg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:kg,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Kg,envmap_vertex:Vg,fog_vertex:Hg,fog_pars_vertex:Gg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Yg,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:jg,lights_pars_begin:$g,lights_toon_fragment:Jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:e2,lights_phong_pars_fragment:t2,lights_physical_fragment:n2,lights_physical_pars_fragment:i2,lights_fragment_begin:s2,lights_fragment_maps:r2,lights_fragment_end:o2,logdepthbuf_fragment:a2,logdepthbuf_pars_fragment:l2,logdepthbuf_pars_vertex:c2,logdepthbuf_vertex:h2,map_fragment:u2,map_pars_fragment:f2,map_particle_fragment:d2,map_particle_pars_fragment:p2,metalnessmap_fragment:m2,metalnessmap_pars_fragment:g2,morphinstance_vertex:v2,morphcolor_vertex:x2,morphnormal_vertex:_2,morphtarget_pars_vertex:y2,morphtarget_vertex:b2,normal_fragment_begin:M2,normal_fragment_maps:w2,normal_pars_fragment:S2,normal_pars_vertex:T2,normal_vertex:E2,normalmap_pars_fragment:A2,clearcoat_normal_fragment_begin:C2,clearcoat_normal_fragment_maps:R2,clearcoat_pars_fragment:P2,iridescence_pars_fragment:I2,opaque_fragment:L2,packing:D2,premultiplied_alpha_fragment:U2,project_vertex:N2,dithering_fragment:F2,dithering_pars_fragment:O2,roughnessmap_fragment:B2,roughnessmap_pars_fragment:k2,shadowmap_pars_fragment:z2,shadowmap_pars_vertex:V2,shadowmap_vertex:H2,shadowmask_pars_fragment:G2,skinbase_vertex:W2,skinning_pars_vertex:X2,skinning_vertex:q2,skinnormal_vertex:Y2,specularmap_fragment:Z2,specularmap_pars_fragment:j2,tonemapping_fragment:$2,tonemapping_pars_fragment:K2,transmission_fragment:J2,transmission_pars_fragment:Q2,uv_pars_fragment:ev,uv_pars_vertex:tv,uv_vertex:nv,worldpos_vertex:iv,background_vert:sv,background_frag:rv,backgroundCube_vert:ov,backgroundCube_frag:av,cube_vert:lv,cube_frag:cv,depth_vert:hv,depth_frag:uv,distanceRGBA_vert:fv,distanceRGBA_frag:dv,equirect_vert:pv,equirect_frag:mv,linedashed_vert:gv,linedashed_frag:vv,meshbasic_vert:xv,meshbasic_frag:_v,meshlambert_vert:yv,meshlambert_frag:bv,meshmatcap_vert:Mv,meshmatcap_frag:wv,meshnormal_vert:Sv,meshnormal_frag:Tv,meshphong_vert:Ev,meshphong_frag:Av,meshphysical_vert:Cv,meshphysical_frag:Rv,meshtoon_vert:Pv,meshtoon_frag:Iv,points_vert:Lv,points_frag:Dv,shadow_vert:Uv,shadow_frag:Nv,sprite_vert:Fv,sprite_frag:Ov},ye={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},fi={basic:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Le(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:tn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:tn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Le(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:tn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:tn([ye.points,ye.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:tn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:tn([ye.common,ye.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:tn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:tn([ye.sprite,ye.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:tn([ye.common,ye.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:tn([ye.lights,ye.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};fi.physical={uniforms:tn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Ql={r:0,b:0,g:0},Us=new Hn,Bv=new He;function kv(i,e,t,n,s,r,o){let a=new Le(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1,T=g(x);T===null?p(a,l):T&&T.isColor&&(p(T,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Vo)?(h===void 0&&(h=new It(new vr(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Ds(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Us.copy(_.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(Us)),h.material.toneMapped=nt.getTransfer(T.colorSpace)!==ht,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new It(new ss(2,2),new Gn({name:"BackgroundMaterial",uniforms:Ds(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=nt.getTransfer(T.colorSpace)!==ht,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(Ql,Ih(i)),n.buffers.color.setClear(Ql.r,Ql.g,Ql.b,_,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:m,dispose:b}}function zv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,L,H,z,X){let Y=!1,G=u(z,H,L);r!==G&&(r=G,c(r.object)),Y=d(M,z,H,X),Y&&g(M,z,H,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(M,L,H,z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,H){let z=H.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let Y=X[L.id];Y===void 0&&(Y={},X[L.id]=Y);let G=Y[z];return G===void 0&&(G=f(l()),Y[z]=G),G}function f(M){let L=[],H=[],z=[];for(let X=0;X<t;X++)L[X]=0,H[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,L,H,z){let X=r.attributes,Y=L.attributes,G=0,K=H.getAttributes();for(let W in K)if(K[W].location>=0){let fe=X[W],_e=Y[W];if(_e===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),fe===void 0||fe.attribute!==_e||_e&&fe.data!==_e.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function g(M,L,H,z){let X={},Y=L.attributes,G=0,K=H.getAttributes();for(let W in K)if(K[W].location>=0){let fe=Y[W];fe===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor));let _e={};_e.attribute=fe,fe&&fe.data&&(_e.data=fe.data),X[W]=_e,G++}r.attributes=X,r.attributesNum=G,r.index=z}function v(){let M=r.newAttributes;for(let L=0,H=M.length;L<H;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){let H=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;H[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),X[M]!==L&&(i.vertexAttribDivisor(M,L),X[M]=L)}function b(){let M=r.newAttributes,L=r.enabledAttributes;for(let H=0,z=L.length;H<z;H++)L[H]!==M[H]&&(i.disableVertexAttribArray(H),L[H]=0)}function x(M,L,H,z,X,Y,G){G===!0?i.vertexAttribIPointer(M,L,H,X,Y):i.vertexAttribPointer(M,L,H,z,X,Y)}function _(M,L,H,z){v();let X=z.attributes,Y=H.getAttributes(),G=L.defaultAttributeValues;for(let K in Y){let W=Y[K];if(W.location>=0){let le=X[K];if(le===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){let fe=le.normalized,_e=le.itemSize,De=e.get(le);if(De===void 0)continue;let Be=De.buffer,$e=De.type,Fe=De.bytesPerElement,te=$e===i.INT||$e===i.UNSIGNED_INT||le.gpuType===_l;if(le.isInterleavedBufferAttribute){let oe=le.data,ge=oe.stride,Ue=le.offset;if(oe.isInstancedInterleavedBuffer){for(let Re=0;Re<W.locationSize;Re++)p(W.location+Re,oe.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Re=0;Re<W.locationSize;Re++)m(W.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let Re=0;Re<W.locationSize;Re++)x(W.location+Re,_e/W.locationSize,$e,fe,ge*Fe,(Ue+_e/W.locationSize*Re)*Fe,te)}else{if(le.isInstancedBufferAttribute){for(let oe=0;oe<W.locationSize;oe++)p(W.location+oe,le.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let oe=0;oe<W.locationSize;oe++)m(W.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let oe=0;oe<W.locationSize;oe++)x(W.location+oe,_e/W.locationSize,$e,fe,_e*Fe,_e/W.locationSize*oe*Fe,te)}}else if(G!==void 0){let fe=G[K];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(W.location,fe);break;case 3:i.vertexAttrib3fv(W.location,fe);break;case 4:i.vertexAttrib4fv(W.location,fe);break;default:i.vertexAttrib1fv(W.location,fe)}}}}b()}function T(){P();for(let M in n){let L=n[M];for(let H in L){let z=L[H];for(let X in z)h(z[X].object),delete z[X];delete L[H]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let H in L){let z=L[H];for(let X in z)h(z[X].object),delete z[X];delete L[H]}delete n[M.id]}function A(M){for(let L in n){let H=n[L];if(H[M.id]===void 0)continue;let z=H[M.id];for(let X in z)h(z[X].object),delete z[X];delete H[M.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Vv(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Hv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===Ar&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Pn&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:T,maxSamples:E}}function Gv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new dn,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,x=b*4,_=p.clippingState||null;l.value=_,_=h(g,f,x,d);for(let T=0;T!==x;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(u[x]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Wv(i){let e=new WeakMap;function t(o,a){return a===gl?o.mapping=Ps:a===vl&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===gl||a===vl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ka(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Lr=4,cp=[.125,.215,.35,.446,.526,.582],Os=20,Nh=new Di,hp=new Le,Fh=null,Oh=0,Bh=0,kh=!1,Fs=(1+Math.sqrt(5))/2,Ir=1/Fs,up=[new U(-Fs,Ir,0),new U(Fs,Ir,0),new U(-Ir,0,Fs),new U(Ir,0,Fs),new U(0,Fs,-Ir),new U(0,Fs,Ir),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Xv=new U,nc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xv}=r;Fh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fh,Oh,Bh),this._renderer.xr.enabled=kh,e.scissorTest=!1,ec(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:Ar,format:Mn,colorSpace:Yt,depthBuffer:!1},s=fp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qv(r)),this._blurMaterial=Yv(r,e,t)}return s}_compileMaterial(e){let t=new It(this._lodPlanes[0],e);this._renderer.compile(t,Nh)}_sceneToCubeUV(e,t,n,s,r){let l=new Nt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(hp),u.toneMapping=Oi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Zt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),m=new It(new vr,v),p=!1,b=e.background;b?b.isColor&&(v.color.copy(b),e.background=null,p=!0):(v.color.copy(hp),p=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):_===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let T=this._cubeSize;ec(s,_*T,x>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ps||e.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ec(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Nh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=up[(s-r-1)%up.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new It(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Os-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Os;m>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Os}`);let p=[],b=0;for(let A=0;A<Os;++A){let P=A/v,w=Math.exp(-P*P/2);p.push(w),A===0?b+=w:A<m&&(b+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let _=this._sizeLods[s],T=3*_*(s>x-Lr?s-x+Lr:0),E=4*(this._cubeSize-_);ec(t,T,E,3*_,2*_),l.setRenderTarget(t),l.render(u,Nh)}};function qv(i){let e=[],t=[],n=[],s=i,r=i-Lr+1+cp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Lr?l=cp[o-i+Lr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*d),x=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,P=E>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];b.set(w,v*g*E),x.set(f,m*g*E);let M=[E,E,E,E,E,E];_.set(M,p*g*E)}let T=new Bt;T.setAttribute("position",new ut(b,v)),T.setAttribute("uv",new ut(x,m)),T.setAttribute("faceIndex",new ut(_,p)),e.push(T),s>Lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fp(i,e,t){let n=new oi(i,e,t);return n.texture.mapping=Vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ec(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Yv(i,e,t){let n=new Float32Array(Os),s=new U(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function dp(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function pp(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function jh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===gl||l===vl,h=l===Ps||l===Is;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new nc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new nc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $v(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let x=0,_=b.length;x<_;x+=3){let T=b[x+0],E=b[x+1],A=b[x+2];f.push(T,E,E,A,A,T)}}else if(g!==void 0){let b=g.array;v=g.version;for(let x=0,_=b.length/3-1;x<_;x+=3){let T=x+0,E=x+1,A=x+2;f.push(T,E,E,A,A,T)}}else return;let m=new(Ph(f)?vo:go)(f,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Kv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*v[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qv(i,e,t){let n=new WeakMap,s=new rt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*T*4*u),A=new po(E,_,T,u);A.type=Pn,A.needsUpdate=!0;let P=x*4;for(let M=0;M<u;M++){let L=m[M],H=p[M],z=b[M],X=_*T*4*M;for(let Y=0;Y<L.count;Y++){let G=Y*P;d===!0&&(s.fromBufferAttribute(L,Y),E[X+G+0]=s.x,E[X+G+1]=s.y,E[X+G+2]=s.z,E[X+G+3]=0),g===!0&&(s.fromBufferAttribute(H,Y),E[X+G+4]=s.x,E[X+G+5]=s.y,E[X+G+6]=s.z,E[X+G+7]=0),v===!0&&(s.fromBufferAttribute(z,Y),E[X+G+8]=s.x,E[X+G+9]=s.y,E[X+G+10]=s.z,E[X+G+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ze(_,T)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ex(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Dp=new Rt,mp=new Co(1,1),Up=new po,Np=new gr,Fp=new _o,gp=[],vp=[],xp=new Float32Array(16),_p=new Float32Array(9),yp=new Float32Array(4);function Ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gp[s];if(r===void 0&&(r=new Float32Array(s),gp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sc(i,e){let t=vp[e];t===void 0&&(t=new Int32Array(e),vp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;yp.set(n),i.uniformMatrix2fv(this.addr,!1,yp),zt(t,n)}}function ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;_p.set(n),i.uniformMatrix3fv(this.addr,!1,_p),zt(t,n)}}function ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;xp.set(n),i.uniformMatrix4fv(this.addr,!1,xp),zt(t,n)}}function lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(mp.compareFunction=Ah,r=mp):r=Dp,t.setTexture2D(e||r,s)}function vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Np,s)}function xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Fp,s)}function _x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Up,s)}function yx(i){switch(i){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ox;case 35676:return ax;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}function bx(i,e){i.uniform1fv(this.addr,e)}function Mx(i,e){let t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function wx(i,e){let t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function Sx(i,e){let t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function Tx(i,e){let t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ex(i,e){let t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ax(i,e){let t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cx(i,e){i.uniform1iv(this.addr,e)}function Rx(i,e){i.uniform2iv(this.addr,e)}function Px(i,e){i.uniform3iv(this.addr,e)}function Ix(i,e){i.uniform4iv(this.addr,e)}function Lx(i,e){i.uniform1uiv(this.addr,e)}function Dx(i,e){i.uniform2uiv(this.addr,e)}function Ux(i,e){i.uniform3uiv(this.addr,e)}function Nx(i,e){i.uniform4uiv(this.addr,e)}function Fx(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Dp,r[o])}function Ox(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Np,r[o])}function Bx(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Fp,r[o])}function kx(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Up,r[o])}function zx(i){switch(i){case 5126:return bx;case 35664:return Mx;case 35665:return wx;case 35666:return Sx;case 35674:return Tx;case 35675:return Ex;case 35676:return Ax;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Dx;case 36295:return Ux;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return kx}}var Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yx(t.type)}},Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zx(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zh=/(\w+)(\])?(\[|\.)?/g;function bp(i,e){i.seq.push(e),i.map[e.id]=e}function Vx(i,e,t){let n=i.name,s=n.length;for(zh.lastIndex=0;;){let r=zh.exec(n),o=zh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bp(t,c===void 0?new Vh(a,i,e):new Hh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Gh(a),bp(t,u)),t=u}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Vx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Mp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Hx=37297,Gx=0;function Wx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var wp=new Xe;function Xx(i){nt._getMatrix(wp,nt.workingColorSpace,i);let e=`mat3( ${wp.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case uo:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Wx(i.getShaderSource(e),a)}else return r}function qx(i,e){let t=Xx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yx(i,e){let t;switch(e){case Bd:t="Linear";break;case kd:t="Reinhard";break;case zd:t="Cineon";break;case Vd:t="ACESFilmic";break;case Gd:t="AgX";break;case Wd:t="Neutral";break;case Hd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tc=new U;function Zx(){nt.getLuminanceCoefficients(tc);let i=tc.x.toFixed(4),e=tc.y.toFixed(4),t=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function $x(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Yo(i){return i!==""}function Tp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ep(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(Jx,e_)}var Qx=new Map;function e_(i,e){let t=We[e];if(t===void 0){let n=Qx.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wh(t)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(i){return i.replace(t_,n_)}function n_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function i_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===vd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function s_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Is:e="ENVMAP_TYPE_CUBE";break;case Vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function r_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Is:e="ENVMAP_MODE_REFRACTION";break}return e}function o_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gh:e="ENVMAP_BLENDING_MULTIPLY";break;case Fd:e="ENVMAP_BLENDING_MIX";break;case Od:e="ENVMAP_BLENDING_ADD";break}return e}function a_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function l_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=i_(t),c=s_(t),h=r_(t),u=o_(t),f=a_(t),d=jx(t),g=$x(r),v=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yo).join(`
`),p.length>0&&(p+=`
`)):(m=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),p=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?We.tonemapping_pars_fragment:"",t.toneMapping!==Oi?Yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,qx("linearToOutputTexel",t.outputColorSpace),Zx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),o=Wh(o),o=Tp(o,t),o=Ep(o,t),a=Wh(a),a=Tp(a,t),a=Ep(a,t),o=Ap(o),a=Ap(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+m+o,_=b+p+a,T=Mp(s,s.VERTEX_SHADER,x),E=Mp(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(L){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(T)||"",X=s.getShaderInfoLog(E)||"",Y=H.trim(),G=z.trim(),K=X.trim(),W=!0,le=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,E);else{let fe=Sp(s,T,"vertex"),_e=Sp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+fe+`
`+_e)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(G===""||K==="")&&(le=!1);le&&(L.diagnostics={runnable:W,programLog:Y,vertexShader:{log:G,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(T),s.deleteShader(E),P=new Dr(s,v),w=Kx(s,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Hx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}var c_=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qh(e),t.set(e,n)),n}},qh=class{constructor(e){this.id=c_++,this.code=e,this.usedTimes=0}};function h_(i,e,t,n,s,r,o){let a=new mo,l=new Xh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,L,H,z){let X=H.fog,Y=z.geometry,G=w.isMeshStandardMaterial?H.environment:null,K=(w.isMeshStandardMaterial?t:e).get(w.envMap||G),W=K&&K.mapping===Vo?K.image.height:null,le=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let fe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_e=fe!==void 0?fe.length:0,De=0;Y.morphAttributes.position!==void 0&&(De=1),Y.morphAttributes.normal!==void 0&&(De=2),Y.morphAttributes.color!==void 0&&(De=3);let Be,$e,Fe,te;if(le){let et=fi[le];Be=et.vertexShader,$e=et.fragmentShader}else Be=w.vertexShader,$e=w.fragmentShader,l.update(w),Fe=l.getVertexShaderID(w),te=l.getFragmentShaderID(w);let oe=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Ue=z.isInstancedMesh===!0,Re=z.isBatchedMesh===!0,Ie=!!w.map,je=!!w.matcap,I=!!K,qe=!!w.aoMap,Ce=!!w.lightMap,xe=!!w.bumpMap,we=!!w.normalMap,Ke=!!w.displacementMap,Ee=!!w.emissiveMap,Ve=!!w.metalnessMap,ft=!!w.roughnessMap,at=w.anisotropy>0,C=w.clearcoat>0,y=w.dispersion>0,V=w.iridescence>0,Q=w.sheen>0,ue=w.transmission>0,ee=at&&!!w.anisotropyMap,O=C&&!!w.clearcoatMap,N=C&&!!w.clearcoatNormalMap,$=C&&!!w.clearcoatRoughnessMap,ae=V&&!!w.iridescenceMap,ie=V&&!!w.iridescenceThicknessMap,de=Q&&!!w.sheenColorMap,Te=Q&&!!w.sheenRoughnessMap,D=!!w.specularMap,F=!!w.specularColorMap,he=!!w.specularIntensityMap,R=ue&&!!w.transmissionMap,se=ue&&!!w.thicknessMap,ce=!!w.gradientMap,re=!!w.alphaMap,ne=w.alphaTest>0,J=!!w.alphaHash,be=!!w.extensions,ve=Oi;w.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ve=i.toneMapping);let Ye={shaderID:le,shaderType:w.type,shaderName:w.name,vertexShader:Be,fragmentShader:$e,defines:w.defines,customVertexShaderID:Fe,customFragmentShaderID:te,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Re,batchingColor:Re&&z._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&z.instanceColor!==null,instancingMorph:Ue&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Yt,alphaToCoverage:!!w.alphaToCoverage,map:Ie,matcap:je,envMap:I,envMapMode:I&&K.mapping,envMapCubeUVHeight:W,aoMap:qe,lightMap:Ce,bumpMap:xe,normalMap:we,displacementMap:f&&Ke,emissiveMap:Ee,normalMapObjectSpace:we&&w.normalMapType===jd,normalMapTangentSpace:we&&w.normalMapType===Eh,metalnessMap:Ve,roughnessMap:ft,anisotropy:at,anisotropyMap:ee,clearcoat:C,clearcoatMap:O,clearcoatNormalMap:N,clearcoatRoughnessMap:$,dispersion:y,iridescence:V,iridescenceMap:ae,iridescenceThicknessMap:ie,sheen:Q,sheenColorMap:de,sheenRoughnessMap:Te,specularMap:D,specularColorMap:F,specularIntensityMap:he,transmission:ue,transmissionMap:R,thicknessMap:se,gradientMap:ce,opaque:w.transparent===!1&&w.blending===ws&&w.alphaToCoverage===!1,alphaMap:re,alphaTest:ne,alphaHash:J,combine:w.combine,mapUv:Ie&&v(w.map.channel),aoMapUv:qe&&v(w.aoMap.channel),lightMapUv:Ce&&v(w.lightMap.channel),bumpMapUv:xe&&v(w.bumpMap.channel),normalMapUv:we&&v(w.normalMap.channel),displacementMapUv:Ke&&v(w.displacementMap.channel),emissiveMapUv:Ee&&v(w.emissiveMap.channel),metalnessMapUv:Ve&&v(w.metalnessMap.channel),roughnessMapUv:ft&&v(w.roughnessMap.channel),anisotropyMapUv:ee&&v(w.anisotropyMap.channel),clearcoatMapUv:O&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:N&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:de&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(w.sheenRoughnessMap.channel),specularMapUv:D&&v(w.specularMap.channel),specularColorMapUv:F&&v(w.specularColorMap.channel),specularIntensityMapUv:he&&v(w.specularIntensityMap.channel),transmissionMapUv:R&&v(w.transmissionMap.channel),thicknessMapUv:se&&v(w.thicknessMap.channel),alphaMapUv:re&&v(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(we||at),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Y.attributes.uv&&(Ie||re),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:De,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:Ie&&w.map.isVideoTexture===!0&&nt.getTransfer(w.map.colorSpace)===ht,decodeVideoTextureEmissive:Ee&&w.emissiveMap.isVideoTexture===!0&&nt.getTransfer(w.emissiveMap.colorSpace)===ht,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===en,flipSided:w.side===jt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:be&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&w.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(b(M,w),x(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function b(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let M=g[w.type],L;if(M){let H=fi[M];L=op.clone(H.uniforms)}else L=w.uniforms;return L}function T(w,M){let L;for(let H=0,z=h.length;H<z;H++){let X=h[H];if(X.cacheKey===M){L=X,++L.usedTimes;break}}return L===void 0&&(L=new l_(i,M,w,r),h.push(L)),L}function E(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:P}}function u_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||f_),n.length>1&&n.sort(f||Rp),s.length>1&&s.sort(f||Rp)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function d_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Pp,i.set(n,[o])):s>=r.length?(o=new Pp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function p_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Le};break;case"SpotLight":t={position:new U,direction:new U,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function m_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var g_=0;function v_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function x_(i){let e=new p_,t=m_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new He,o=new He;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,b=0,x=0,_=0,T=0,E=0,A=0;c.sort(v_);for(let w=0,M=c.length;w<M;w++){let L=c[w],H=L.color,z=L.intensity,X=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=H.r*z,u+=H.g*z,f+=H.b*z;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],z);A++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,W=t.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=L.shadow.matrix,b++}n.directional[d]=G,d++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(H).multiplyScalar(z),G.distance=X,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[v]=G;let K=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,K.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[v]=K.matrix,L.castShadow){let W=t.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=Y,_++}v++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(H).multiplyScalar(z),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=G,m++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let K=L.shadow,W=t.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=G,g++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(z),G.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==x||P.numSpotShadows!==_||P.numSpotMaps!==T||P.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,P.directionalLength=d,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=x,P.numSpotShadows=_,P.numSpotMaps=T,P.numLightProbes=A,n.version=g_++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let x=c[p];if(x.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(x.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Ip(i){let e=new x_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function __(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ip(i),e.set(s,[a])):r>=o.length?(a=new Ip(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function M_(i,e,t){let n=new Ci,s=new ze,r=new ze,o=new rt,a=new el({depthPacking:Zd}),l=new tl,c={},h=t.maxTextureSize,u={[an]:jt,[jt]:an,[en]:en},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:y_,fragmentShader:b_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new It(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let p=this.type;this.render=function(E,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Fi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=p!==ui&&this.type===ui,X=p===ui&&this.type!==ui;for(let Y=0,G=E.length;Y<G;Y++){let K=E[Y],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let le=W.getFrameExtents();if(s.multiply(le),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,W.mapSize.y=r.y)),W.map===null||z===!0||X===!0){let _e=this.type!==ui?{minFilter:qt,magFilter:qt}:{};W.map!==null&&W.map.dispose(),W.map=new oi(s.x,s.y,_e),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let fe=W.getViewportCount();for(let _e=0;_e<fe;_e++){let De=W.getViewport(_e);o.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),H.viewport(o),W.updateMatrices(K,_e),n=W.getFrustum(),_(A,P,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===ui&&b(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,L)};function b(E,A){let P=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new oi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,P,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,P,d,v,null)}function x(E,A,P,w){let M=null,L=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let H=M.uuid,z=A.uuid,X=c[H];X===void 0&&(X={},c[H]=X);let Y=X[z];Y===void 0&&(Y=M.clone(),X[z]=Y,A.addEventListener("dispose",T)),M=Y}if(M.visible=A.visible,M.wireframe=A.wireframe,w===ui?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=i.properties.get(M);H.light=P}return M}function _(E,A,P,w,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===ui)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let z=e.update(E),X=E.material;if(Array.isArray(X)){let Y=z.groups;for(let G=0,K=Y.length;G<K;G++){let W=Y[G],le=X[W.materialIndex];if(le&&le.visible){let fe=x(E,le,w,M);E.onBeforeShadow(i,E,A,P,z,fe,W),i.renderBufferDirect(P,null,z,fe,E,W),E.onAfterShadow(i,E,A,P,z,fe,W)}}}else if(X.visible){let Y=x(E,X,w,M);E.onBeforeShadow(i,E,A,P,z,Y,null),i.renderBufferDirect(P,null,z,Y,E,null),E.onAfterShadow(i,E,A,P,z,Y,null)}}let H=E.children;for(let z=0,X=H.length;z<X;z++)_(H[z],A,P,w,M)}function T(E){E.target.removeEventListener("dispose",T);for(let P in c){let w=c[P],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var w_={[cl]:hl,[ul]:pl,[fl]:ml,[Ss]:dl,[hl]:cl,[pl]:ul,[ml]:fl,[dl]:Ss};function S_(i,e){function t(){let R=!1,se=new rt,ce=null,re=new rt(0,0,0,0);return{setMask:function(ne){ce!==ne&&!R&&(i.colorMask(ne,ne,ne,ne),ce=ne)},setLocked:function(ne){R=ne},setClear:function(ne,J,be,ve,Ye){Ye===!0&&(ne*=ve,J*=ve,be*=ve),se.set(ne,J,be,ve),re.equals(se)===!1&&(i.clearColor(ne,J,be,ve),re.copy(se))},reset:function(){R=!1,ce=null,re.set(-1,0,0,0)}}}function n(){let R=!1,se=!1,ce=null,re=null,ne=null;return{setReversed:function(J){if(se!==J){let be=e.get("EXT_clip_control");J?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),se=J;let ve=ne;ne=null,this.setClear(ve)}},getReversed:function(){return se},setTest:function(J){J?oe(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(J){ce!==J&&!R&&(i.depthMask(J),ce=J)},setFunc:function(J){if(se&&(J=w_[J]),re!==J){switch(J){case cl:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=J}},setLocked:function(J){R=J},setClear:function(J){ne!==J&&(se&&(J=1-J),i.clearDepth(J),ne=J)},reset:function(){R=!1,ce=null,re=null,ne=null,se=!1}}}function s(){let R=!1,se=null,ce=null,re=null,ne=null,J=null,be=null,ve=null,Ye=null;return{setTest:function(et){R||(et?oe(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(et){se!==et&&!R&&(i.stencilMask(et),se=et)},setFunc:function(et,Tt,Xt){(ce!==et||re!==Tt||ne!==Xt)&&(i.stencilFunc(et,Tt,Xt),ce=et,re=Tt,ne=Xt)},setOp:function(et,Tt,Xt){(J!==et||be!==Tt||ve!==Xt)&&(i.stencilOp(et,Tt,Xt),J=et,be=Tt,ve=Xt)},setLocked:function(et){R=et},setClear:function(et){Ye!==et&&(i.clearStencil(et),Ye=et)},reset:function(){R=!1,se=null,ce=null,re=null,ne=null,J=null,be=null,ve=null,Ye=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,x=null,_=null,T=null,E=null,A=new Le(0,0,0),P=0,w=!1,M=null,L=null,H=null,z=null,X=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=K>=2);let le=null,fe={},_e=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Be=new rt().fromArray(_e),$e=new rt().fromArray(De);function Fe(R,se,ce,re){let ne=new Uint8Array(4),J=i.createTexture();i.bindTexture(R,J),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<ce;be++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(se+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return J}let te={};te[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(Ss),xe(!1),we(fh),oe(i.CULL_FACE),qe(Fi);function oe(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function ge(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function Ue(R,se){return u[R]!==se?(i.bindFramebuffer(R,se),u[R]=se,R===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),R===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Re(R,se){let ce=d,re=!1;if(R){ce=f.get(se),ce===void 0&&(ce=[],f.set(se,ce));let ne=R.textures;if(ce.length!==ne.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let J=0,be=ne.length;J<be;J++)ce[J]=i.COLOR_ATTACHMENT0+J;ce.length=ne.length,re=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,re=!0);re&&i.drawBuffers(ce)}function Ie(R){return g!==R?(i.useProgram(R),g=R,!0):!1}let je={[ts]:i.FUNC_ADD,[_d]:i.FUNC_SUBTRACT,[yd]:i.FUNC_REVERSE_SUBTRACT};je[bd]=i.MIN,je[Md]=i.MAX;let I={[wd]:i.ZERO,[Sd]:i.ONE,[Td]:i.SRC_COLOR,[Xa]:i.SRC_ALPHA,[Id]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[Ad]:i.DST_ALPHA,[Ed]:i.ONE_MINUS_SRC_COLOR,[qa]:i.ONE_MINUS_SRC_ALPHA,[Pd]:i.ONE_MINUS_DST_COLOR,[Cd]:i.ONE_MINUS_DST_ALPHA,[Ld]:i.CONSTANT_COLOR,[Dd]:i.ONE_MINUS_CONSTANT_COLOR,[Ud]:i.CONSTANT_ALPHA,[Nd]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(R,se,ce,re,ne,J,be,ve,Ye,et){if(R===Fi){v===!0&&(ge(i.BLEND),v=!1);return}if(v===!1&&(oe(i.BLEND),v=!0),R!==xd){if(R!==m||et!==w){if((p!==ts||_!==ts)&&(i.blendEquation(i.FUNC_ADD),p=ts,_=ts),et)switch(R){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dh:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ph:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}b=null,x=null,T=null,E=null,A.set(0,0,0),P=0,m=R,w=et}return}ne=ne||se,J=J||ce,be=be||re,(se!==p||ne!==_)&&(i.blendEquationSeparate(je[se],je[ne]),p=se,_=ne),(ce!==b||re!==x||J!==T||be!==E)&&(i.blendFuncSeparate(I[ce],I[re],I[J],I[be]),b=ce,x=re,T=J,E=be),(ve.equals(A)===!1||Ye!==P)&&(i.blendColor(ve.r,ve.g,ve.b,Ye),A.copy(ve),P=Ye),m=R,w=!1}function Ce(R,se){R.side===en?ge(i.CULL_FACE):oe(i.CULL_FACE);let ce=R.side===jt;se&&(ce=!ce),xe(ce),R.blending===ws&&R.transparent===!1?qe(Fi):qe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let re=R.stencilWrite;a.setTest(re),re&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ee(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(R){M!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),M=R)}function we(R){R!==md?(oe(i.CULL_FACE),R!==L&&(R===fh?i.cullFace(i.BACK):R===gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),L=R}function Ke(R){R!==H&&(G&&i.lineWidth(R),H=R)}function Ee(R,se,ce){R?(oe(i.POLYGON_OFFSET_FILL),(z!==se||X!==ce)&&(i.polygonOffset(se,ce),z=se,X=ce)):ge(i.POLYGON_OFFSET_FILL)}function Ve(R){R?oe(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function ft(R){R===void 0&&(R=i.TEXTURE0+Y-1),le!==R&&(i.activeTexture(R),le=R)}function at(R,se,ce){ce===void 0&&(le===null?ce=i.TEXTURE0+Y-1:ce=le);let re=fe[ce];re===void 0&&(re={type:void 0,texture:void 0},fe[ce]=re),(re.type!==R||re.texture!==se)&&(le!==ce&&(i.activeTexture(ce),le=ce),i.bindTexture(R,se||te[R]),re.type=R,re.texture=se)}function C(){let R=fe[le];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Q(){try{i.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ue(){try{i.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function O(){try{i.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function N(){try{i.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function $(){try{i.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ae(){try{i.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ie(){try{i.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function de(R){Be.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Be.copy(R))}function Te(R){$e.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),$e.copy(R))}function D(R,se){let ce=c.get(se);ce===void 0&&(ce=new WeakMap,c.set(se,ce));let re=ce.get(R);re===void 0&&(re=i.getUniformBlockIndex(se,R.name),ce.set(R,re))}function F(R,se){let re=c.get(se).get(R);l.get(se)!==re&&(i.uniformBlockBinding(se,re,R.__bindingPointIndex),l.set(se,re))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,fe={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,x=null,_=null,T=null,E=null,A=new Le(0,0,0),P=0,w=!1,M=null,L=null,H=null,z=null,X=null,Be.set(0,0,i.canvas.width,i.canvas.height),$e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:ge,bindFramebuffer:Ue,drawBuffers:Re,useProgram:Ie,setBlending:qe,setMaterial:Ce,setFlipSided:xe,setCullFace:we,setLineWidth:Ke,setPolygonOffset:Ee,setScissorTest:Ve,activeTexture:ft,bindTexture:at,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:ae,texImage3D:ie,updateUBOMapping:D,uniformBlockBinding:F,texStorage2D:N,texStorage3D:$,texSubImage2D:Q,texSubImage3D:ue,compressedTexSubImage2D:ee,compressedTexSubImage3D:O,scissor:de,viewport:Te,reset:he}}function T_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return d?new OffscreenCanvas(C,y):pr("canvas")}function v(C,y,V){let Q=1,ue=at(C);if((ue.width>V||ue.height>V)&&(Q=V/Math.max(ue.width,ue.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ee=Math.floor(Q*ue.width),O=Math.floor(Q*ue.height);u===void 0&&(u=g(ee,O));let N=y?g(ee,O):u;return N.width=ee,N.height=O,N.getContext("2d").drawImage(C,0,0,ee,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ee+"x"+O+")."),N}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,y,V,Q,ue=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=y;if(y===i.RED&&(V===i.FLOAT&&(ee=i.R32F),V===i.HALF_FLOAT&&(ee=i.R16F),V===i.UNSIGNED_BYTE&&(ee=i.R8)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ee=i.R8UI),V===i.UNSIGNED_SHORT&&(ee=i.R16UI),V===i.UNSIGNED_INT&&(ee=i.R32UI),V===i.BYTE&&(ee=i.R8I),V===i.SHORT&&(ee=i.R16I),V===i.INT&&(ee=i.R32I)),y===i.RG&&(V===i.FLOAT&&(ee=i.RG32F),V===i.HALF_FLOAT&&(ee=i.RG16F),V===i.UNSIGNED_BYTE&&(ee=i.RG8)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ee=i.RG8UI),V===i.UNSIGNED_SHORT&&(ee=i.RG16UI),V===i.UNSIGNED_INT&&(ee=i.RG32UI),V===i.BYTE&&(ee=i.RG8I),V===i.SHORT&&(ee=i.RG16I),V===i.INT&&(ee=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),V===i.UNSIGNED_INT&&(ee=i.RGB32UI),V===i.BYTE&&(ee=i.RGB8I),V===i.SHORT&&(ee=i.RGB16I),V===i.INT&&(ee=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),V===i.UNSIGNED_INT&&(ee=i.RGBA32UI),V===i.BYTE&&(ee=i.RGBA8I),V===i.SHORT&&(ee=i.RGBA16I),V===i.INT&&(ee=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),y===i.RGBA){let O=ue?uo:nt.getTransfer(Q);V===i.FLOAT&&(ee=i.RGBA32F),V===i.HALF_FLOAT&&(ee=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ee=O===ht?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(C,y){let V;return C?y===null||y===ls||y===Cr?V=i.DEPTH24_STENCIL8:y===Pn?V=i.DEPTH32F_STENCIL8:y===Er&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ls||y===Cr?V=i.DEPTH_COMPONENT24:y===Pn?V=i.DEPTH_COMPONENT32F:y===Er&&(V=i.DEPTH_COMPONENT16),V}function T(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==qt&&C.minFilter!==Ct?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function E(C){let y=C.target;y.removeEventListener("dispose",E),P(y),y.isVideoTexture&&h.delete(y)}function A(C){let y=C.target;y.removeEventListener("dispose",A),M(y)}function P(C){let y=n.get(C);if(y.__webglInit===void 0)return;let V=C.source,Q=f.get(V);if(Q){let ue=Q[y.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&w(C),Object.keys(Q).length===0&&f.delete(V)}n.remove(C)}function w(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let V=C.source,Q=f.get(V);delete Q[y.__cacheKey],o.memory.textures--}function M(C){let y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let ue=0;ue<y.__webglFramebuffer[Q].length;ue++)i.deleteFramebuffer(y.__webglFramebuffer[Q][ue]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let V=C.textures;for(let Q=0,ue=V.length;Q<ue;Q++){let ee=n.get(V[Q]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(V[Q])}n.remove(C)}let L=0;function H(){L=0}function z(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function X(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Y(C,y){let V=n.get(C);if(C.isVideoTexture&&Ve(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(V,C,y);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function G(C,y){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){te(V,C,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function K(C,y){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){te(V,C,y);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function W(C,y){let V=n.get(C);if(C.version>0&&V.__version!==C.version){oe(V,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}let le={[Rn]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[fr]:i.MIRRORED_REPEAT},fe={[qt]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Tr]:i.LINEAR_MIPMAP_NEAREST,[$t]:i.LINEAR_MIPMAP_LINEAR},_e={[$d]:i.NEVER,[np]:i.ALWAYS,[Kd]:i.LESS,[Ah]:i.LEQUAL,[Jd]:i.EQUAL,[tp]:i.GEQUAL,[Qd]:i.GREATER,[ep]:i.NOTEQUAL};function De(C,y){if(y.type===Pn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Ct||y.magFilter===Tr||y.magFilter===Ls||y.magFilter===$t||y.minFilter===Ct||y.minFilter===Tr||y.minFilter===Ls||y.minFilter===$t)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,le[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,le[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,le[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,fe[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,fe[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,_e[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===qt||y.minFilter!==Ls&&y.minFilter!==$t||y.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Be(C,y){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",E));let Q=y.source,ue=f.get(Q);ue===void 0&&(ue={},f.set(Q,ue));let ee=X(y);if(ee!==C.__cacheKey){ue[ee]===void 0&&(ue[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ue[ee].usedTimes++;let O=ue[C.__cacheKey];O!==void 0&&(ue[C.__cacheKey].usedTimes--,O.usedTimes===0&&w(y)),C.__cacheKey=ee,C.__webglTexture=ue[ee].texture}return V}function $e(C,y,V){return Math.floor(Math.floor(C/V)/y)}function Fe(C,y,V,Q){let ee=C.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,Q,y.data);else{ee.sort((ie,de)=>ie.start-de.start);let O=0;for(let ie=1;ie<ee.length;ie++){let de=ee[O],Te=ee[ie],D=de.start+de.count,F=$e(Te.start,y.width,4),he=$e(de.start,y.width,4);Te.start<=D+1&&F===he&&$e(Te.start+Te.count-1,y.width,4)===F?de.count=Math.max(de.count,Te.start+Te.count-de.start):(++O,ee[O]=Te)}ee.length=O+1;let N=i.getParameter(i.UNPACK_ROW_LENGTH),$=i.getParameter(i.UNPACK_SKIP_PIXELS),ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ie=0,de=ee.length;ie<de;ie++){let Te=ee[ie],D=Math.floor(Te.start/4),F=Math.ceil(Te.count/4),he=D%y.width,R=Math.floor(D/y.width),se=F,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,he),i.pixelStorei(i.UNPACK_SKIP_ROWS,R),t.texSubImage2D(i.TEXTURE_2D,0,he,R,se,ce,V,Q,y.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,N),i.pixelStorei(i.UNPACK_SKIP_PIXELS,$),i.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function te(C,y,V){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);let ue=Be(C,y),ee=y.source;t.bindTexture(Q,C.__webglTexture,i.TEXTURE0+V);let O=n.get(ee);if(ee.version!==O.__version||ue===!0){t.activeTexture(i.TEXTURE0+V);let N=nt.getPrimaries(nt.workingColorSpace),$=y.colorSpace===Bi?null:nt.getPrimaries(y.colorSpace),ae=y.colorSpace===Bi||N===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ie=v(y.image,!1,s.maxTextureSize);ie=ft(y,ie);let de=r.convert(y.format,y.colorSpace),Te=r.convert(y.type),D=x(y.internalFormat,de,Te,y.colorSpace,y.isVideoTexture);De(Q,y);let F,he=y.mipmaps,R=y.isVideoTexture!==!0,se=O.__version===void 0||ue===!0,ce=ee.dataReady,re=T(y,ie);if(y.isDepthTexture)D=_(y.format===Rr,y.type),se&&(R?t.texStorage2D(i.TEXTURE_2D,1,D,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,D,ie.width,ie.height,0,de,Te,null));else if(y.isDataTexture)if(he.length>0){R&&se&&t.texStorage2D(i.TEXTURE_2D,re,D,he[0].width,he[0].height);for(let ne=0,J=he.length;ne<J;ne++)F=he[ne],R?ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,F.width,F.height,de,Te,F.data):t.texImage2D(i.TEXTURE_2D,ne,D,F.width,F.height,0,de,Te,F.data);y.generateMipmaps=!1}else R?(se&&t.texStorage2D(i.TEXTURE_2D,re,D,ie.width,ie.height),ce&&Fe(y,ie,de,Te)):t.texImage2D(i.TEXTURE_2D,0,D,ie.width,ie.height,0,de,Te,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){R&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,D,he[0].width,he[0].height,ie.depth);for(let ne=0,J=he.length;ne<J;ne++)if(F=he[ne],y.format!==Mn)if(de!==null)if(R){if(ce)if(y.layerUpdates.size>0){let be=Uh(F.width,F.height,y.format,y.type);for(let ve of y.layerUpdates){let Ye=F.data.subarray(ve*be/F.data.BYTES_PER_ELEMENT,(ve+1)*be/F.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ve,F.width,F.height,1,de,Ye)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,F.width,F.height,ie.depth,de,F.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,D,F.width,F.height,ie.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,F.width,F.height,ie.depth,de,Te,F.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,D,F.width,F.height,ie.depth,0,de,Te,F.data)}else{R&&se&&t.texStorage2D(i.TEXTURE_2D,re,D,he[0].width,he[0].height);for(let ne=0,J=he.length;ne<J;ne++)F=he[ne],y.format!==Mn?de!==null?R?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,F.width,F.height,de,F.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,D,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,F.width,F.height,de,Te,F.data):t.texImage2D(i.TEXTURE_2D,ne,D,F.width,F.height,0,de,Te,F.data)}else if(y.isDataArrayTexture)if(R){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,D,ie.width,ie.height,ie.depth),ce)if(y.layerUpdates.size>0){let ne=Uh(ie.width,ie.height,y.format,y.type);for(let J of y.layerUpdates){let be=ie.data.subarray(J*ne/ie.data.BYTES_PER_ELEMENT,(J+1)*ne/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,de,Te,be)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,de,Te,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ie.width,ie.height,ie.depth,0,de,Te,ie.data);else if(y.isData3DTexture)R?(se&&t.texStorage3D(i.TEXTURE_3D,re,D,ie.width,ie.height,ie.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,de,Te,ie.data)):t.texImage3D(i.TEXTURE_3D,0,D,ie.width,ie.height,ie.depth,0,de,Te,ie.data);else if(y.isFramebufferTexture){if(se)if(R)t.texStorage2D(i.TEXTURE_2D,re,D,ie.width,ie.height);else{let ne=ie.width,J=ie.height;for(let be=0;be<re;be++)t.texImage2D(i.TEXTURE_2D,be,D,ne,J,0,de,Te,null),ne>>=1,J>>=1}}else if(he.length>0){if(R&&se){let ne=at(he[0]);t.texStorage2D(i.TEXTURE_2D,re,D,ne.width,ne.height)}for(let ne=0,J=he.length;ne<J;ne++)F=he[ne],R?ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,de,Te,F):t.texImage2D(i.TEXTURE_2D,ne,D,de,Te,F);y.generateMipmaps=!1}else if(R){if(se){let ne=at(ie);t.texStorage2D(i.TEXTURE_2D,re,D,ne.width,ne.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Te,ie)}else t.texImage2D(i.TEXTURE_2D,0,D,de,Te,ie);m(y)&&p(Q),O.__version=ee.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function oe(C,y,V){if(y.image.length!==6)return;let Q=Be(C,y),ue=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let ee=n.get(ue);if(ue.version!==ee.__version||Q===!0){t.activeTexture(i.TEXTURE0+V);let O=nt.getPrimaries(nt.workingColorSpace),N=y.colorSpace===Bi?null:nt.getPrimaries(y.colorSpace),$=y.colorSpace===Bi||O===N?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ae=y.isCompressedTexture||y.image[0].isCompressedTexture,ie=y.image[0]&&y.image[0].isDataTexture,de=[];for(let J=0;J<6;J++)!ae&&!ie?de[J]=v(y.image[J],!0,s.maxCubemapSize):de[J]=ie?y.image[J].image:y.image[J],de[J]=ft(y,de[J]);let Te=de[0],D=r.convert(y.format,y.colorSpace),F=r.convert(y.type),he=x(y.internalFormat,D,F,y.colorSpace),R=y.isVideoTexture!==!0,se=ee.__version===void 0||Q===!0,ce=ue.dataReady,re=T(y,Te);De(i.TEXTURE_CUBE_MAP,y);let ne;if(ae){R&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,he,Te.width,Te.height);for(let J=0;J<6;J++){ne=de[J].mipmaps;for(let be=0;be<ne.length;be++){let ve=ne[be];y.format!==Mn?D!==null?R?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,ve.width,ve.height,D,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,he,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,ve.width,ve.height,D,F,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,he,ve.width,ve.height,0,D,F,ve.data)}}}else{if(ne=y.mipmaps,R&&se){ne.length>0&&re++;let J=at(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,he,J.width,J.height)}for(let J=0;J<6;J++)if(ie){R?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,de[J].width,de[J].height,D,F,de[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,he,de[J].width,de[J].height,0,D,F,de[J].data);for(let be=0;be<ne.length;be++){let Ye=ne[be].image[J].image;R?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,Ye.width,Ye.height,D,F,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,he,Ye.width,Ye.height,0,D,F,Ye.data)}}else{R?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,D,F,de[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,he,D,F,de[J]);for(let be=0;be<ne.length;be++){let ve=ne[be];R?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,D,F,ve.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,he,D,F,ve.image[J])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),ee.__version=ue.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ge(C,y,V,Q,ue,ee){let O=r.convert(V.format,V.colorSpace),N=r.convert(V.type),$=x(V.internalFormat,O,N,V.colorSpace),ae=n.get(y),ie=n.get(V);if(ie.__renderTarget=y,!ae.__hasExternalTextures){let de=Math.max(1,y.width>>ee),Te=Math.max(1,y.height>>ee);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ee,$,de,Te,y.depth,0,O,N,null):t.texImage2D(ue,ee,$,de,Te,0,O,N,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Ee(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ue,ie.__webglTexture,0,Ke(y)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ue,ie.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(C,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let Q=y.depthTexture,ue=Q&&Q.isDepthTexture?Q.type:null,ee=_(y.stencilBuffer,ue),O=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=Ke(y);Ee(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N,ee,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,N,ee,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ee,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,C)}else{let Q=y.textures;for(let ue=0;ue<Q.length;ue++){let ee=Q[ue],O=r.convert(ee.format,ee.colorSpace),N=r.convert(ee.type),$=x(ee.internalFormat,O,N,ee.colorSpace),ae=Ke(y);V&&Ee(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,$,y.width,y.height):Ee(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Y(y.depthTexture,0);let ue=Q.__webglTexture,ee=Ke(y);if(y.depthTexture.format===dr)Ee(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(y.depthTexture.format===Rr)Ee(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ie(C){let y=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let Q=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let ue=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",ue)};Q.addEventListener("dispose",ue),y.__depthDisposeCallback=ue}y.__boundDepthTexture=Q}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Q=C.texture.mipmaps;Q&&Q.length>0?Re(y.__webglFramebuffer[0],C):Re(y.__webglFramebuffer,C)}else if(V){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),Ue(y.__webglDepthbuffer[Q],C,!1);else{let ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ee)}}else{let Q=C.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ue(y.__webglDepthbuffer,C,!1);else{let ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(C,y,V){let Q=n.get(C);y!==void 0&&ge(Q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ie(C)}function I(C){let y=C.texture,V=n.get(C),Q=n.get(y);C.addEventListener("dispose",A);let ue=C.textures,ee=C.isWebGLCubeRenderTarget===!0,O=ue.length>1;if(O||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,o.memory.textures++),ee){V.__webglFramebuffer=[];for(let N=0;N<6;N++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[N]=[];for(let $=0;$<y.mipmaps.length;$++)V.__webglFramebuffer[N][$]=i.createFramebuffer()}else V.__webglFramebuffer[N]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let N=0;N<y.mipmaps.length;N++)V.__webglFramebuffer[N]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(O)for(let N=0,$=ue.length;N<$;N++){let ae=n.get(ue[N]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Ee(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let N=0;N<ue.length;N++){let $=ue[N];V.__webglColorRenderbuffer[N]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[N]);let ae=r.convert($.format,$.colorSpace),ie=r.convert($.type),de=x($.internalFormat,ae,ie,$.colorSpace,C.isXRRenderTarget===!0),Te=Ke(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,de,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,V.__webglColorRenderbuffer[N])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),De(i.TEXTURE_CUBE_MAP,y);for(let N=0;N<6;N++)if(y.mipmaps&&y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)ge(V.__webglFramebuffer[N][$],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,$);else ge(V.__webglFramebuffer[N],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(O){for(let N=0,$=ue.length;N<$;N++){let ae=ue[N],ie=n.get(ae),de=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ie.__webglTexture),De(de,ae),ge(V.__webglFramebuffer,C,ae,i.COLOR_ATTACHMENT0+N,de,0),m(ae)&&p(de)}t.unbindTexture()}else{let N=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Q.__webglTexture),De(N,y),y.mipmaps&&y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)ge(V.__webglFramebuffer[$],C,y,i.COLOR_ATTACHMENT0,N,$);else ge(V.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,N,0);m(y)&&p(N),t.unbindTexture()}C.depthBuffer&&Ie(C)}function qe(C){let y=C.textures;for(let V=0,Q=y.length;V<Q;V++){let ue=y[V];if(m(ue)){let ee=b(C),O=n.get(ue).__webglTexture;t.bindTexture(ee,O),p(ee),t.unbindTexture()}}}let Ce=[],xe=[];function we(C){if(C.samples>0){if(Ee(C)===!1){let y=C.textures,V=C.width,Q=C.height,ue=i.COLOR_BUFFER_BIT,ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=n.get(C),N=y.length>1;if(N)for(let ae=0;ae<y.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer);let $=C.texture.mipmaps;$&&$.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let ae=0;ae<y.length;ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),N){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,O.__webglColorRenderbuffer[ae]);let ie=n.get(y[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,ue,i.NEAREST),l===!0&&(Ce.length=0,xe.length=0,Ce.push(i.COLOR_ATTACHMENT0+ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ce.push(ee),xe.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),N)for(let ae=0;ae<y.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,O.__webglColorRenderbuffer[ae]);let ie=n.get(y[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ke(C){return Math.min(s.maxSamples,C.samples)}function Ee(C){let y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ve(C){let y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function ft(C,y){let V=C.colorSpace,Q=C.format,ue=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Yt&&V!==Bi&&(nt.getTransfer(V)===ht?(Q!==Mn||ue!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function at(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=je,this.setupRenderTarget=I,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ee}function E_(i,e){function t(n,s=Bi){let r,o=nt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return i.BYTE;if(n===_h)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Ar)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===wh)return i.RGB;if(n===Mn)return i.RGBA;if(n===dr)return i.DEPTH_COMPONENT;if(n===Rr)return i.DEPTH_STENCIL;if(n===cs)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===Sh)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Ho||n===Go||n===Wo||n===Xo)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===El||n===Al||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Pl||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Pl)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Yl||n===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===$l||n===Kl||n===Jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gn({vertexShader:A_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Yh,p={},b=t.getContextAttributes(),x=null,_=null,T=[],E=[],A=new ze,P=null,w=new Nt;w.viewport=new rt;let M=new Nt;M.viewport=new rt;let L=[w,M],H=new ll,z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let oe=T[te];return oe===void 0&&(oe=new xr,T[te]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(te){let oe=T[te];return oe===void 0&&(oe=new xr,T[te]=oe),oe.getGripSpace()},this.getHand=function(te){let oe=T[te];return oe===void 0&&(oe=new xr,T[te]=oe),oe.getHandSpace()};function Y(te){let oe=E.indexOf(te.inputSource);if(oe===-1)return;let ge=T[oe];ge!==void 0&&(ge.update(te.inputSource,te.frame,c||o),ge.dispatchEvent({type:te.type,data:te.inputSource}))}function G(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let te=0;te<T.length;te++){let oe=E[te];oe!==null&&(E[te]=null,T[te].disconnect(oe))}z=null,X=null,m.reset();for(let te in p)delete p[te];e.setRenderTarget(x),d=null,f=null,u=null,s=null,_=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ue=null,Re=null;b.depth&&(Re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=b.stencil?Rr:dr,Ue=b.stencil?Cr:ls);let Ie={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new oi(f.textureWidth,f.textureHeight,{format:Mn,type:Xn,depthTexture:new Co(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ge={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new oi(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(te){for(let oe=0;oe<te.removed.length;oe++){let ge=te.removed[oe],Ue=E.indexOf(ge);Ue>=0&&(E[Ue]=null,T[Ue].disconnect(ge))}for(let oe=0;oe<te.added.length;oe++){let ge=te.added[oe],Ue=E.indexOf(ge);if(Ue===-1){for(let Ie=0;Ie<T.length;Ie++)if(Ie>=E.length){E.push(ge),Ue=Ie;break}else if(E[Ie]===null){E[Ie]=ge,Ue=Ie;break}if(Ue===-1)break}let Re=T[Ue];Re&&Re.connect(ge)}}let W=new U,le=new U;function fe(te,oe,ge){W.setFromMatrixPosition(oe.matrixWorld),le.setFromMatrixPosition(ge.matrixWorld);let Ue=W.distanceTo(le),Re=oe.projectionMatrix.elements,Ie=ge.projectionMatrix.elements,je=Re[14]/(Re[10]-1),I=Re[14]/(Re[10]+1),qe=(Re[9]+1)/Re[5],Ce=(Re[9]-1)/Re[5],xe=(Re[8]-1)/Re[0],we=(Ie[8]+1)/Ie[0],Ke=je*xe,Ee=je*we,Ve=Ue/(-xe+we),ft=Ve*-xe;if(oe.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(ft),te.translateZ(Ve),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Re[10]===-1)te.projectionMatrix.copy(oe.projectionMatrix),te.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let at=je+Ve,C=I+Ve,y=Ke-ft,V=Ee+(Ue-ft),Q=qe*I/C*at,ue=Ce*I/C*at;te.projectionMatrix.makePerspective(y,V,Q,ue,at,C),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function _e(te,oe){oe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(oe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let oe=te.near,ge=te.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),H.near=M.near=w.near=oe,H.far=M.far=w.far=ge,(z!==H.near||X!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),z=H.near,X=H.far),H.layers.mask=te.layers.mask|6,w.layers.mask=H.layers.mask&3,M.layers.mask=H.layers.mask&5;let Ue=te.parent,Re=H.cameras;_e(H,Ue);for(let Ie=0;Ie<Re.length;Ie++)_e(Re[Ie],Ue);Re.length===2?fe(H,w,M):H.projectionMatrix.copy(w.projectionMatrix),De(te,H,Ue)};function De(te,oe,ge){ge===null?te.matrix.copy(oe.matrixWorld):(te.matrix.copy(ge.matrixWorld),te.matrix.invert(),te.matrix.multiply(oe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(oe.projectionMatrix),te.projectionMatrixInverse.copy(oe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=As*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(te){return p[te]};let Be=null;function $e(te,oe){if(h=oe.getViewerPose(c||o),g=oe,h!==null){let ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ue=!1;ge.length!==H.cameras.length&&(H.cameras.length=0,Ue=!0);for(let I=0;I<ge.length;I++){let qe=ge[I],Ce=null;if(d!==null)Ce=d.getViewport(qe);else{let we=u.getViewSubImage(f,qe);Ce=we.viewport,I===0&&(e.setRenderTargetTextures(_,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(_))}let xe=L[I];xe===void 0&&(xe=new Nt,xe.layers.enable(I),xe.viewport=new rt,L[I]=xe),xe.matrix.fromArray(qe.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(qe.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),I===0&&(H.matrix.copy(xe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ue===!0&&H.cameras.push(xe)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let I=u.getDepthInformation(ge[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(Re&&Re.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<ge.length;I++){let qe=ge[I].camera;if(qe){let Ce=p[qe];Ce||(Ce=new Ro,p[qe]=Ce);let xe=u.getCameraImage(qe);Ce.sourceTexture=xe}}}}for(let ge=0;ge<T.length;ge++){let Ue=E[ge],Re=T[ge];Ue!==null&&Re!==void 0&&Re.update(Ue,oe,c||o)}Be&&Be(te,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Fe=new Lp;Fe.setAnimationLoop($e),this.setAnimationLoop=function(te){Be=te},this.dispose=function(){}}},Ns=new Hn,R_=new He;function P_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ih(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,_=b.envMapRotation;x&&(m.envMap.value=x,Ns.copy(_),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),m.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(Ns)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let _=x.program;n.uniformBlockBinding(b,_)}function c(b,x){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",m));let T=x.program;n.updateUBOMapping(b,T);let E=e.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function h(b){let x=u();b.__bindingPointIndex=x;let _=i.createBuffer(),T=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let x=s[b.id],_=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,A=_.length;E<A;E++){let P=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,M=P.length;w<M;w++){let L=P[w];if(d(L,E,w,T)===!0){let H=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],X=0;for(let Y=0;Y<z.length;Y++){let G=z[Y],K=v(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,H+X,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,X),X+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,x,_,T){let E=b.value,A=x+"_"+_;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let P=T[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return T[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(b){let x=b.uniforms,_=0,T=16;for(let A=0,P=x.length;A<P;A++){let w=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,L=w.length;M<L;M++){let H=w[M],z=Array.isArray(H.value)?H.value:[H.value];for(let X=0,Y=z.length;X<Y;X++){let G=z[X],K=v(G),W=_%T,le=W%K.boundary,fe=W+le;_+=le,fe!==0&&T-fe<K.storage&&(_+=T-fe),H.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=K.storage}}}let E=_%T;return E>0&&(_+=T-E),b.__size=_,b.__cache={},this}function v(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ic=class{constructor(e={}){let{canvas:t=ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Dt;let E=0,A=0,P=null,w=-1,M=null,L=new rt,H=new rt,z=null,X=new Le(0),Y=0,G=t.width,K=t.height,W=1,le=null,fe=null,_e=new rt(0,0,G,K),De=new rt(0,0,G,K),Be=!1,$e=new Ci,Fe=!1,te=!1,oe=new He,ge=new U,Ue=new rt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function je(){return P===null?W:1}let I=n;function qe(S,B){return t.getContext(S,B)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",re,!1),t.addEventListener("webglcontextcreationerror",ne,!1),I===null){let B="webgl2";if(I=qe(B,S),I===null)throw qe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ce,xe,we,Ke,Ee,Ve,ft,at,C,y,V,Q,ue,ee,O,N,$,ae,ie,de,Te,D,F,he;function R(){Ce=new jv(I),Ce.init(),D=new E_(I,Ce),xe=new Hv(I,Ce,e,D),we=new S_(I,Ce),xe.reversedDepthBuffer&&f&&we.buffers.depth.setReversed(!0),Ke=new Jv(I),Ee=new u_,Ve=new T_(I,Ce,we,Ee,xe,D,Ke),ft=new Wv(_),at=new Zv(_),C=new sg(I),F=new zv(I,C),y=new $v(I,C,Ke,F),V=new ex(I,y,C,Ke),ie=new Qv(I,xe,Ve),N=new Gv(Ee),Q=new h_(_,ft,at,Ce,xe,F,N),ue=new P_(_,Ee),ee=new d_,O=new __(Ce),ae=new kv(_,ft,at,we,V,d,l),$=new M_(_,V,xe),he=new I_(I,Ke,xe,we),de=new Vv(I,Ce,Ke),Te=new Kv(I,Ce,Ke),Ke.programs=Q.programs,_.capabilities=xe,_.extensions=Ce,_.properties=Ee,_.renderLists=ee,_.shadowMap=$,_.state=we,_.info=Ke}R();let se=new Zh(_,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=Ce.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ce.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(G,K,!1))},this.getSize=function(S){return S.set(G,K)},this.setSize=function(S,B,q=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,K=B,t.width=Math.floor(S*W),t.height=Math.floor(B*W),q===!0&&(t.style.width=S+"px",t.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(G*W,K*W).floor()},this.setDrawingBufferSize=function(S,B,q){G=S,K=B,W=q,t.width=Math.floor(S*q),t.height=Math.floor(B*q),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(_e)},this.setViewport=function(S,B,q,Z){S.isVector4?_e.set(S.x,S.y,S.z,S.w):_e.set(S,B,q,Z),we.viewport(L.copy(_e).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(De)},this.setScissor=function(S,B,q,Z){S.isVector4?De.set(S.x,S.y,S.z,S.w):De.set(S,B,q,Z),we.scissor(H.copy(De).multiplyScalar(W).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(S){we.setScissorTest(Be=S)},this.setOpaqueSort=function(S){le=S},this.setTransparentSort=function(S){fe=S},this.getClearColor=function(S){return S.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,q=!0){let Z=0;if(S){let k=!1;if(P!==null){let pe=P.texture.format;k=pe===Sl||pe===wl||pe===Ml}if(k){let pe=P.texture.type,Me=pe===Xn||pe===ls||pe===Er||pe===Cr||pe===yl||pe===bl,Pe=ae.getClearColor(),Ae=ae.getClearAlpha(),ke=Pe.r,Ge=Pe.g,Ne=Pe.b;Me?(g[0]=ke,g[1]=Ge,g[2]=Ne,g[3]=Ae,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=ke,v[1]=Ge,v[2]=Ne,v[3]=Ae,I.clearBufferiv(I.COLOR,0,v))}else Z|=I.COLOR_BUFFER_BIT}B&&(Z|=I.DEPTH_BUFFER_BIT),q&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),ae.dispose(),ee.dispose(),O.dispose(),Ee.dispose(),ft.dispose(),at.dispose(),V.dispose(),F.dispose(),he.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Xt),se.removeEventListener("sessionend",Yi),un.stop()};function ce(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function re(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=Ke.autoReset,B=$.enabled,q=$.autoUpdate,Z=$.needsUpdate,k=$.type;R(),Ke.autoReset=S,$.enabled=B,$.autoUpdate=q,$.needsUpdate=Z,$.type=k}function ne(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function J(S){let B=S.target;B.removeEventListener("dispose",J),be(B)}function be(S){ve(S),Ee.remove(S)}function ve(S){let B=Ee.get(S).programs;B!==void 0&&(B.forEach(function(q){Q.releaseProgram(q)}),S.isShaderMaterial&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,q,Z,k,pe){B===null&&(B=Re);let Me=k.isMesh&&k.matrixWorld.determinant()<0,Pe=Ec(S,B,q,Z,k);we.setMaterial(Z,Me);let Ae=q.index,ke=1;if(Z.wireframe===!0){if(Ae=y.getWireframeAttribute(q),Ae===void 0)return;ke=2}let Ge=q.drawRange,Ne=q.attributes.position,tt=Ge.start*ke,dt=(Ge.start+Ge.count)*ke;pe!==null&&(tt=Math.max(tt,pe.start*ke),dt=Math.min(dt,(pe.start+pe.count)*ke)),Ae!==null?(tt=Math.max(tt,0),dt=Math.min(dt,Ae.count)):Ne!=null&&(tt=Math.max(tt,0),dt=Math.min(dt,Ne.count));let Pt=dt-tt;if(Pt<0||Pt===1/0)return;F.setup(k,Z,Pe,q,Ae);let xt,mt=de;if(Ae!==null&&(xt=C.get(Ae),mt=Te,mt.setIndex(xt)),k.isMesh)Z.wireframe===!0?(we.setLineWidth(Z.wireframeLinewidth*je()),mt.setMode(I.LINES)):mt.setMode(I.TRIANGLES);else if(k.isLine){let Oe=Z.linewidth;Oe===void 0&&(Oe=1),we.setLineWidth(Oe*je()),k.isLineSegments?mt.setMode(I.LINES):k.isLineLoop?mt.setMode(I.LINE_LOOP):mt.setMode(I.LINE_STRIP)}else k.isPoints?mt.setMode(I.POINTS):k.isSprite&&mt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))mt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Oe=k._multiDrawStarts,Et=k._multiDrawCounts,st=k._multiDrawCount,xn=Ae?C.get(Ae).bytesPerElement:1,$s=Ee.get(Z).currentProgram.getUniforms();for(let _n=0;_n<st;_n++)$s.setValue(I,"_gl_DrawID",_n),mt.render(Oe[_n]/xn,Et[_n])}else if(k.isInstancedMesh)mt.renderInstances(tt,Pt,k.count);else if(q.isInstancedBufferGeometry){let Oe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,Oe);mt.renderInstances(tt,Pt,Et)}else mt.render(tt,Pt)};function Ye(S,B,q){S.transparent===!0&&S.side===en&&S.forceSinglePass===!1?(S.side=jt,S.needsUpdate=!0,ti(S,B,q),S.side=an,S.needsUpdate=!0,ti(S,B,q),S.side=en):ti(S,B,q)}this.compile=function(S,B,q=null){q===null&&(q=S),p=O.get(q),p.init(B),x.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),S!==q&&S.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Z=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let pe=k.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){let Pe=pe[Me];Ye(Pe,q,k),Z.add(Pe)}else Ye(pe,q,k),Z.add(pe)}),p=x.pop(),Z},this.compileAsync=function(S,B,q=null){let Z=this.compile(S,B,q);return new Promise(k=>{function pe(){if(Z.forEach(function(Me){Ee.get(Me).currentProgram.isReady()&&Z.delete(Me)}),Z.size===0){k(S);return}setTimeout(pe,10)}Ce.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let et=null;function Tt(S){et&&et(S)}function Xt(){un.stop()}function Yi(){un.start()}let un=new Lp;un.setAnimationLoop(Tt),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(S){et=S,se.setAnimationLoop(S),S===null?un.stop():un.start()},se.addEventListener("sessionstart",Xt),se.addEventListener("sessionend",Yi),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,B,P),p=O.get(S,x.length),p.init(B),x.push(p),oe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$e.setFromProjectionMatrix(oe,kn,B.reversedDepth),te=this.localClippingEnabled,Fe=N.init(this.clippingPlanes,te),m=ee.get(S,b.length),m.init(),b.push(m),se.enabled===!0&&se.isPresenting===!0){let pe=_.xr.getDepthSensingMesh();pe!==null&&Jn(pe,B,-1/0,_.sortObjects)}Jn(S,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(le,fe),Ie=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ie&&ae.addToRenderList(m,S),this.info.render.frame++,Fe===!0&&N.beginShadows();let q=p.state.shadowsArray;$.render(q,S,B),Fe===!0&&N.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){let pe=B.cameras;if(k.length>0)for(let Me=0,Pe=pe.length;Me<Pe;Me++){let Ae=pe[Me];Qn(Z,k,S,Ae)}Ie&&ae.render(S);for(let Me=0,Pe=pe.length;Me<Pe;Me++){let Ae=pe[Me];_i(m,S,Ae,Ae.viewport)}}else k.length>0&&Qn(Z,k,S,B),Ie&&ae.render(S),_i(m,S,B);P!==null&&A===0&&(Ve.updateMultisampleRenderTarget(P),Ve.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(_,S,B),F.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],Fe===!0&&N.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Jn(S,B,q,Z){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$e.intersectsSprite(S)){Z&&Ue.setFromMatrixPosition(S.matrixWorld).applyMatrix4(oe);let Me=V.update(S),Pe=S.material;Pe.visible&&m.push(S,Me,Pe,q,Ue.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$e.intersectsObject(S))){let Me=V.update(S),Pe=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ue.copy(S.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ue.copy(Me.boundingSphere.center)),Ue.applyMatrix4(S.matrixWorld).applyMatrix4(oe)),Array.isArray(Pe)){let Ae=Me.groups;for(let ke=0,Ge=Ae.length;ke<Ge;ke++){let Ne=Ae[ke],tt=Pe[Ne.materialIndex];tt&&tt.visible&&m.push(S,Me,tt,q,Ue.z,Ne)}}else Pe.visible&&m.push(S,Me,Pe,q,Ue.z,null)}}let pe=S.children;for(let Me=0,Pe=pe.length;Me<Pe;Me++)Jn(pe[Me],B,q,Z)}function _i(S,B,q,Z){let k=S.opaque,pe=S.transmissive,Me=S.transparent;p.setupLightsView(q),Fe===!0&&N.setGlobalState(_.clippingPlanes,q),Z&&we.viewport(L.copy(Z)),k.length>0&&Zs(k,B,q),pe.length>0&&Zs(pe,B,q),Me.length>0&&Zs(Me,B,q),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Qn(S,B,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new oi(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?Ar:Xn,minFilter:$t,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let pe=p.state.transmissionRenderTarget[Z.id],Me=Z.viewport||L;pe.setSize(Me.z*_.transmissionResolutionScale,Me.w*_.transmissionResolutionScale);let Pe=_.getRenderTarget(),Ae=_.getActiveCubeFace(),ke=_.getActiveMipmapLevel();_.setRenderTarget(pe),_.getClearColor(X),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),Ie&&ae.render(q);let Ge=_.toneMapping;_.toneMapping=Oi;let Ne=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),Fe===!0&&N.setGlobalState(_.clippingPlanes,Z),Zs(S,q,Z),Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let dt=0,Pt=B.length;dt<Pt;dt++){let xt=B[dt],mt=xt.object,Oe=xt.geometry,Et=xt.material,st=xt.group;if(Et.side===en&&mt.layers.test(Z.layers)){let xn=Et.side;Et.side=jt,Et.needsUpdate=!0,ei(mt,q,Z,Oe,Et,st),Et.side=xn,Et.needsUpdate=!0,tt=!0}}tt===!0&&(Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe))}_.setRenderTarget(Pe,Ae,ke),_.setClearColor(X,Y),Ne!==void 0&&(Z.viewport=Ne),_.toneMapping=Ge}function Zs(S,B,q){let Z=B.isScene===!0?B.overrideMaterial:null;for(let k=0,pe=S.length;k<pe;k++){let Me=S[k],Pe=Me.object,Ae=Me.geometry,ke=Me.group,Ge=Me.material;Ge.allowOverride===!0&&Z!==null&&(Ge=Z),Pe.layers.test(q.layers)&&ei(Pe,B,q,Ae,Ge,ke)}}function ei(S,B,q,Z,k,pe){S.onBeforeRender(_,B,q,Z,k,pe),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(_,B,q,Z,S,pe),k.transparent===!0&&k.side===en&&k.forceSinglePass===!1?(k.side=jt,k.needsUpdate=!0,_.renderBufferDirect(q,B,Z,k,S,pe),k.side=an,k.needsUpdate=!0,_.renderBufferDirect(q,B,Z,k,S,pe),k.side=en):_.renderBufferDirect(q,B,Z,k,S,pe),S.onAfterRender(_,B,q,Z,k,pe)}function ti(S,B,q){B.isScene!==!0&&(B=Re);let Z=Ee.get(S),k=p.state.lights,pe=p.state.shadowsArray,Me=k.state.version,Pe=Q.getParameters(S,k.state,pe,B,q),Ae=Q.getProgramCacheKey(Pe),ke=Z.programs;Z.environment=S.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(S.isMeshStandardMaterial?at:ft).get(S.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,ke===void 0&&(S.addEventListener("dispose",J),ke=new Map,Z.programs=ke);let Ge=ke.get(Ae);if(Ge!==void 0){if(Z.currentProgram===Ge&&Z.lightsStateVersion===Me)return Qr(S,Pe),Ge}else Pe.uniforms=Q.getUniforms(S),S.onBeforeCompile(Pe,_),Ge=Q.acquireProgram(Pe,Ae),ke.set(Ae,Ge),Z.uniforms=Pe.uniforms;let Ne=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ne.clippingPlanes=N.uniform),Qr(S,Pe),Z.needsLights=_a(S),Z.lightsStateVersion=Me,Z.needsLights&&(Ne.ambientLightColor.value=k.state.ambient,Ne.lightProbe.value=k.state.probe,Ne.directionalLights.value=k.state.directional,Ne.directionalLightShadows.value=k.state.directionalShadow,Ne.spotLights.value=k.state.spot,Ne.spotLightShadows.value=k.state.spotShadow,Ne.rectAreaLights.value=k.state.rectArea,Ne.ltc_1.value=k.state.rectAreaLTC1,Ne.ltc_2.value=k.state.rectAreaLTC2,Ne.pointLights.value=k.state.point,Ne.pointLightShadows.value=k.state.pointShadow,Ne.hemisphereLights.value=k.state.hemi,Ne.directionalShadowMap.value=k.state.directionalShadowMap,Ne.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ne.spotShadowMap.value=k.state.spotShadowMap,Ne.spotLightMatrix.value=k.state.spotLightMatrix,Ne.spotLightMap.value=k.state.spotLightMap,Ne.pointShadowMap.value=k.state.pointShadowMap,Ne.pointShadowMatrix.value=k.state.pointShadowMatrix),Z.currentProgram=Ge,Z.uniformsList=null,Ge}function js(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=Dr.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function Qr(S,B){let q=Ee.get(S);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Ec(S,B,q,Z,k){B.isScene!==!0&&(B=Re),Ve.resetTextureUnits();let pe=B.fog,Me=Z.isMeshStandardMaterial?B.environment:null,Pe=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Yt,Ae=(Z.isMeshStandardMaterial?at:ft).get(Z.envMap||Me),ke=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ge=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!q.morphAttributes.position,tt=!!q.morphAttributes.normal,dt=!!q.morphAttributes.color,Pt=Oi;Z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Pt=_.toneMapping);let xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,mt=xt!==void 0?xt.length:0,Oe=Ee.get(Z),Et=p.state.lights;if(Fe===!0&&(te===!0||S!==M)){let rn=S===M&&Z.id===w;N.setState(Z,S,rn)}let st=!1;Z.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Et.state.version||Oe.outputColorSpace!==Pe||k.isBatchedMesh&&Oe.batching===!1||!k.isBatchedMesh&&Oe.batching===!0||k.isBatchedMesh&&Oe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Oe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Oe.instancing===!1||!k.isInstancedMesh&&Oe.instancing===!0||k.isSkinnedMesh&&Oe.skinning===!1||!k.isSkinnedMesh&&Oe.skinning===!0||k.isInstancedMesh&&Oe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Oe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Oe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Oe.instancingMorph===!1&&k.morphTexture!==null||Oe.envMap!==Ae||Z.fog===!0&&Oe.fog!==pe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==N.numPlanes||Oe.numIntersection!==N.numIntersection)||Oe.vertexAlphas!==ke||Oe.vertexTangents!==Ge||Oe.morphTargets!==Ne||Oe.morphNormals!==tt||Oe.morphColors!==dt||Oe.toneMapping!==Pt||Oe.morphTargetsCount!==mt)&&(st=!0):(st=!0,Oe.__version=Z.version);let xn=Oe.currentProgram;st===!0&&(xn=ti(Z,B,k));let $s=!1,_n=!1,eo=!1,At=xn.getUniforms(),En=Oe.uniforms;if(we.useProgram(xn.program)&&($s=!0,_n=!0,eo=!0),Z.id!==w&&(w=Z.id,_n=!0),$s||M!==S){we.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),At.setValue(I,"projectionMatrix",S.projectionMatrix),At.setValue(I,"viewMatrix",S.matrixWorldInverse);let fn=At.map.cameraPosition;fn!==void 0&&fn.setValue(I,ge.setFromMatrixPosition(S.matrixWorld)),xe.logarithmicDepthBuffer&&At.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&At.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,_n=!0,eo=!0)}if(k.isSkinnedMesh){At.setOptional(I,k,"bindMatrix"),At.setOptional(I,k,"bindMatrixInverse");let rn=k.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),At.setValue(I,"boneTexture",rn.boneTexture,Ve))}k.isBatchedMesh&&(At.setOptional(I,k,"batchingTexture"),At.setValue(I,"batchingTexture",k._matricesTexture,Ve),At.setOptional(I,k,"batchingIdTexture"),At.setValue(I,"batchingIdTexture",k._indirectTexture,Ve),At.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&At.setValue(I,"batchingColorTexture",k._colorsTexture,Ve));let An=q.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&ie.update(k,q,xn),(_n||Oe.receiveShadow!==k.receiveShadow)&&(Oe.receiveShadow=k.receiveShadow,At.setValue(I,"receiveShadow",k.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(En.envMap.value=Ae,En.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(En.envMapIntensity.value=B.environmentIntensity),_n&&(At.setValue(I,"toneMappingExposure",_.toneMappingExposure),Oe.needsLights&&ni(En,eo),pe&&Z.fog===!0&&ue.refreshFogUniforms(En,pe),ue.refreshMaterialUniforms(En,Z,W,K,p.state.transmissionRenderTarget[S.id]),Dr.upload(I,js(Oe),En,Ve)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Dr.upload(I,js(Oe),En,Ve),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&At.setValue(I,"center",k.center),At.setValue(I,"modelViewMatrix",k.modelViewMatrix),At.setValue(I,"normalMatrix",k.normalMatrix),At.setValue(I,"modelMatrix",k.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let rn=Z.uniformsGroups;for(let fn=0,Ac=rn.length;fn<Ac;fn++){let vs=rn[fn];he.update(vs,xn),he.bind(vs,xn)}}return xn}function ni(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function _a(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,B,q){let Z=Ee.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ee.get(S.texture).__webglTexture=B,Ee.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let q=Ee.get(S);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let t1=I.createFramebuffer();this.setRenderTarget=function(S,B=0,q=0){P=S,E=B,A=q;let Z=!0,k=null,pe=!1,Me=!1;if(S){let Ae=Ee.get(S);if(Ae.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Ae.__webglFramebuffer===void 0)Ve.setupRenderTarget(S);else if(Ae.__hasExternalTextures)Ve.rebindTextures(S,Ee.get(S.texture).__webglTexture,Ee.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ne=S.depthTexture;if(Ae.__boundDepthTexture!==Ne){if(Ne!==null&&Ee.has(Ne)&&(S.width!==Ne.image.width||S.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(S)}}let ke=S.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Me=!0);let Ge=Ee.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ge[B])?k=Ge[B][q]:k=Ge[B],pe=!0):S.samples>0&&Ve.useMultisampledRTT(S)===!1?k=Ee.get(S).__webglMultisampledFramebuffer:Array.isArray(Ge)?k=Ge[q]:k=Ge,L.copy(S.viewport),H.copy(S.scissor),z=S.scissorTest}else L.copy(_e).multiplyScalar(W).floor(),H.copy(De).multiplyScalar(W).floor(),z=Be;if(q!==0&&(k=t1),we.bindFramebuffer(I.FRAMEBUFFER,k)&&Z&&we.drawBuffers(S,k),we.viewport(L),we.scissor(H),we.setScissorTest(z),pe){let Ae=Ee.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ae.__webglTexture,q)}else if(Me){let Ae=B;for(let ke=0;ke<S.textures.length;ke++){let Ge=Ee.get(S.textures[ke]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ke,Ge.__webglTexture,q,Ae)}}else if(S!==null&&q!==0){let Ae=Ee.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ae.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(S,B,q,Z,k,pe,Me,Pe=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae){we.bindFramebuffer(I.FRAMEBUFFER,Ae);try{let ke=S.textures[Pe],Ge=ke.format,Ne=ke.type;if(!xe.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-Z&&q>=0&&q<=S.height-k&&(S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pe),I.readPixels(B,q,Z,k,D.convert(Ge),D.convert(Ne),pe))}finally{let ke=P!==null?Ee.get(P).__webglFramebuffer:null;we.bindFramebuffer(I.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(S,B,q,Z,k,pe,Me,Pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae)if(B>=0&&B<=S.width-Z&&q>=0&&q<=S.height-k){we.bindFramebuffer(I.FRAMEBUFFER,Ae);let ke=S.textures[Pe],Ge=ke.format,Ne=ke.type;if(!xe.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,tt),I.bufferData(I.PIXEL_PACK_BUFFER,pe.byteLength,I.STREAM_READ),S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pe),I.readPixels(B,q,Z,k,D.convert(Ge),D.convert(Ne),0);let dt=P!==null?Ee.get(P).__webglFramebuffer:null;we.bindFramebuffer(I.FRAMEBUFFER,dt);let Pt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sp(I,Pt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,tt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,pe),I.deleteBuffer(tt),I.deleteSync(Pt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,q=0){let Z=Math.pow(2,-q),k=Math.floor(S.image.width*Z),pe=Math.floor(S.image.height*Z),Me=B!==null?B.x:0,Pe=B!==null?B.y:0;Ve.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,Me,Pe,k,pe),we.unbindTexture()};let n1=I.createFramebuffer(),i1=I.createFramebuffer();this.copyTextureToTexture=function(S,B,q=null,Z=null,k=0,pe=null){pe===null&&(k!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=k,k=0):pe=0);let Me,Pe,Ae,ke,Ge,Ne,tt,dt,Pt,xt=S.isCompressedTexture?S.mipmaps[pe]:S.image;if(q!==null)Me=q.max.x-q.min.x,Pe=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,ke=q.min.x,Ge=q.min.y,Ne=q.isBox3?q.min.z:0;else{let An=Math.pow(2,-k);Me=Math.floor(xt.width*An),Pe=Math.floor(xt.height*An),S.isDataArrayTexture?Ae=xt.depth:S.isData3DTexture?Ae=Math.floor(xt.depth*An):Ae=1,ke=0,Ge=0,Ne=0}Z!==null?(tt=Z.x,dt=Z.y,Pt=Z.z):(tt=0,dt=0,Pt=0);let mt=D.convert(B.format),Oe=D.convert(B.type),Et;B.isData3DTexture?(Ve.setTexture3D(B,0),Et=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ve.setTexture2DArray(B,0),Et=I.TEXTURE_2D_ARRAY):(Ve.setTexture2D(B,0),Et=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let st=I.getParameter(I.UNPACK_ROW_LENGTH),xn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),$s=I.getParameter(I.UNPACK_SKIP_PIXELS),_n=I.getParameter(I.UNPACK_SKIP_ROWS),eo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,xt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ke),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ge),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ne);let At=S.isDataArrayTexture||S.isData3DTexture,En=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let An=Ee.get(S),rn=Ee.get(B),fn=Ee.get(An.__renderTarget),Ac=Ee.get(rn.__renderTarget);we.bindFramebuffer(I.READ_FRAMEBUFFER,fn.__webglFramebuffer),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ac.__webglFramebuffer);for(let vs=0;vs<Ae;vs++)At&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(S).__webglTexture,k,Ne+vs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(B).__webglTexture,pe,Pt+vs)),I.blitFramebuffer(ke,Ge,Me,Pe,tt,dt,Me,Pe,I.DEPTH_BUFFER_BIT,I.NEAREST);we.bindFramebuffer(I.READ_FRAMEBUFFER,null),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||Ee.has(S)){let An=Ee.get(S),rn=Ee.get(B);we.bindFramebuffer(I.READ_FRAMEBUFFER,n1),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,i1);for(let fn=0;fn<Ae;fn++)At?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,An.__webglTexture,k,Ne+fn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,An.__webglTexture,k),En?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,rn.__webglTexture,pe,Pt+fn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,rn.__webglTexture,pe),k!==0?I.blitFramebuffer(ke,Ge,Me,Pe,tt,dt,Me,Pe,I.COLOR_BUFFER_BIT,I.NEAREST):En?I.copyTexSubImage3D(Et,pe,tt,dt,Pt+fn,ke,Ge,Me,Pe):I.copyTexSubImage2D(Et,pe,tt,dt,ke,Ge,Me,Pe);we.bindFramebuffer(I.READ_FRAMEBUFFER,null),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else En?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Et,pe,tt,dt,Pt,Me,Pe,Ae,mt,Oe,xt.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Et,pe,tt,dt,Pt,Me,Pe,Ae,mt,xt.data):I.texSubImage3D(Et,pe,tt,dt,Pt,Me,Pe,Ae,mt,Oe,xt):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,pe,tt,dt,Me,Pe,mt,Oe,xt.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,pe,tt,dt,xt.width,xt.height,mt,xt.data):I.texSubImage2D(I.TEXTURE_2D,pe,tt,dt,Me,Pe,mt,Oe,xt);I.pixelStorei(I.UNPACK_ROW_LENGTH,st),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$s),I.pixelStorei(I.UNPACK_SKIP_ROWS,_n),I.pixelStorei(I.UNPACK_SKIP_IMAGES,eo),pe===0&&B.generateMipmaps&&I.generateMipmap(Et),we.unbindTexture()},this.initRenderTarget=function(S){Ee.get(S).__webglFramebuffer===void 0&&Ve.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ve.setTextureCube(S,0):S.isData3DTexture?Ve.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ve.setTexture2DArray(S,0):Ve.setTexture2D(S,0),we.unbindTexture()},this.resetState=function(){E=0,A=0,P=null,we.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Op=[.067,.176,.265,.342,.437,.52,.636,1],D_=[11.6,2,7.5,8.1,5.6,-1.4,3.7,0],U_=[...Op.map(i=>-i).reverse(),...Op],$h=[[-1,-.5,0,.5,1],[-1,-.75,-.5,0,.5,.75,1],U_,[-1,0,1]],Kh=[],rc=0;for(let i=0;i<3;i++){let e=$h[i],t=$h[i+1],n=rc+e.length,s=0,r=0;for(;s+1<e.length||r+1<t.length;){let o=r+1===t.length||e[s]+e[s+1]<t[r]+t[r+1];Kh.push(rc+s,n+r,o?rc+ ++s:n+ ++r)}rc=n+t.length}function N_(i,e,t,n,s,r){let{position:o,normal:a,tangent:l,uv:c,color:h}=i.attributes,u=[o,a,l,c,h];for(let d of u){if(!d)continue;let g=d.itemSize,v=d.array.slice(e*g,(e+54)*g),m=e;for(let p=0;p<6;p++){let b=p===3||p===4,x=$h[[0,1,1,2,2,3][p]];for(let[_,T]of x.entries()){let E=(T+1)*4,A=Math.min(7,Math.floor(E)),P=E-A;for(let w=0;w<g;w++){let M=(9*p+A)*g+w;d.array[m*g+w]=v[M]+P*(v[M+g]-v[M])}if(d===o){if(b){let w=D_[_<8?7-_:_-8]*n*.001;d.setY(m,d.getY(m)-w),d.setZ(m,d.getZ(m)+w*.26)}(p===2||p===3)&&s.setXYZ(m,(T+1)/2,p-2,r)}m++}}}let f=i.index.array;for(let d=0;d<Kh.length;d++)f[t+d]=e+Kh[d]}function oc(i,e){if(!(e===42||e?.name==="cap2_ceramic42")||i.hasAttribute("dripFace"))return;let t=i.attributes.position,n=new ut(new Uint8Array(t.count*3),3,!0);i.setAttribute("dripFace",n);let s=i.userData.sid!=null,r=s?16:32,o=s?22:48,a=s?28:54,l=(i.index.count/3-o)/(r+o);if(!Number.isInteger(l)||l<30||t.count!==l*(s?18:34)+(l+1)*a)return;let c=t.count-(l+1)*a,h=Math.round(t.getX(c)*100),u=l===40?Math.abs(t.getX(c)+5.81529)<1e-4?37:Math.abs(t.getX(c)+5.8814)<1e-4?5:null:null;for(let f=0;f<=l;f++){let d=c+f*a,g=f<l-1?f+1:f===l?l:0,v=g===u,m=u&&Math.abs(g-u)===1,p=.5+.5*Math.sin(1.71*g+h*7.37+l*.17),b=v||!m&&p>.69,x=v?1:m?.46:b?.81+.18*p:.33+.61*p,_=v?1:.75+.24*p;if(s)for(let T=0;T<5;T++){let E=d+[10,13,15,17,19][T],A=d+[11,12,14,16,18][T];n.setXYZ(E,T*.25,0,x),n.setXYZ(A,T*.25,1,x);let P=b?[0,.001,.0116,.001,0][T]*_:0;if(P)for(let w of[A,d+[20,22,24,25,27][T]])t.setY(w,t.getY(w)-P),t.setZ(w,t.getZ(w)+P*.26)}else if(b)N_(i,d,3*(r*l+o*f),_,n,x);else for(let T=0;T<18;T++)n.setXYZ(d+18+T,T%9/8,+(T>=9),x)}}function Jh(i,e,t,n){let{position:s,normal:r}=i.attributes,o=new Map,a=new Map;for(let c=0;c<s.count;c++){if(n&&Math.abs(r.getY(c))>.09)continue;let h=s.getX(c),u=s.getY(c),f=s.getZ(c),d=Math.round(h*1e5)*1e7+Math.round(f*1e5),g=o.get(d);g||o.set(d,g={x:h,z:f,lo:u,hi:u,ids:[]}),g.lo=Math.min(g.lo,u),g.hi=Math.max(g.hi,u),g.ids.push(c)}for(let c of o.values()){let h=Math.round((c.hi-c.lo)*1e4);if(h!==970&&(n||h!==1040))continue;let u=t.findIndex(([d])=>Math.abs(c.lo-d)<.9);if(u<0)continue;let f=u*2+ +(h===1040);a.has(f)||a.set(f,[]),a.get(f).push(c)}if(!a.size)return!1;let l=new Uint8Array(s.count);for(let[c,h]of a){let u=c%2,f=u?.101:.093;h.sort((d,g)=>d.x-g.x);for(let d=1;d<h.length;d+=2){let g=h[d-1],v=h[d],m=(v.x-g.x)/f,p=(v.z-g.z)/f;if(!(Math.abs(Math.hypot(m,p)-1)>.001))for(let[b,x]of[g,v].entries()){let _=Math.sin(x.x*77.2+x.lo*21.9),T=(1-2*b)*((u?.0057:.0036)+.0012*_),E=u?.0016+.0012*_:.0065+.0016*_,A=u?.011:.003;for(let P of x.ids){let w=+(s.getY(P)>x.lo);n?e.setXYZ(P,b,w,1):e.setXY(P,u?.97:1,w),w||(s.setXYZ(P,x.x+m*T+p*A,x.lo+E,x.z+p*T-m*A),l[P]=1)}}}}return F_(i,l,n,e),!0}function F_(i,e,t,n){let{position:s,normal:r,tangent:o}=i.attributes,a=i.index.array,l=new Float32Array(s.count*3),c=new U,h=new U,u=new U;for(let f=0;f<a.length;f+=3)if(!(!e[a[f]]&&!e[a[f+1]]&&!e[a[f+2]])){c.fromBufferAttribute(s,a[f]),h.fromBufferAttribute(s,a[f+1]).sub(c),u.fromBufferAttribute(s,a[f+2]).sub(c),h.cross(u);for(let d=f;d<f+3;d++){let g=a[d]*3;l[g]+=h.x,l[g+1]+=h.y,l[g+2]+=h.z}}for(let f=0;f<s.count;f++)c.fromArray(l,f*3),!(c.lengthSq()<1e-17)&&(c.normalize(),!t&&e[f]&&n.getX(f)<1&&c.y<-.62&&c.lerp(u.set(0,-1,-.08),.74).normalize(),r.setXYZ(f,c.x,c.y,c.z),h.fromBufferAttribute(o,f).projectOnPlane(c).normalize(),o.setXYZ(f,h.x,h.y,h.z))}var ac=[0,.2,.4,.5,.6,.68,.75,.8,.85,.89,.93,.957,.98,1],Zo=[[9.035,17.785,.294,[0,1.99,7,14.38,29,55.26,93,134.71,195,265.67,353,416.02,473.41,523]],[13.824,15.475,.216,[0,.92,3,4.86,8,12.44,19,27.71,44,81.02,144,207.34,276.29,335]],[22.57,14.59,.196,[0,14.02,39,50.94,64,73.25,85,109.87,151,198.62,257,297.16,332.98,364]],[31.321,13.775,.174,[0,5.79,17,23.15,32,44.34,61,80.66,109,141.02,180,207.9,233.16,255]],[39.603,12.995,.188,[0,6.01,21,45.1,83,115.13,150,182.48,224,268.88,321,356.86,388.55,416]],[47.205,12.34,.265,[0,19.61,59,85.14,119,148.98,183,219.86,269,319.78,380,424.45,464.98,500]]],O_=["\u526F\u9636","\u4E00\u5C42","\u4E8C\u5C42","\u4E09\u5C42","\u56DB\u5C42","\u4E94\u5C42"],Qh={},eu={},tu={};for(let[i,[e,t,n]]of Zo.entries()){let s="lip"+i;Qh[s]=["\u8FDE\u6A90",O_[i]+" \xB7 \u8FDE\u6A90\u4E0E\u98DE\u693D"];let r=[-9,17,-20,15,-18,11][i],o=[-10,-17,-21,-14,-23,-14][i],a=[.64,.79,.87,.69,.83,.69][i];eu[s]=[0,e+(n-.145)*.5,t,r,o,a,a*1.54,18,Math.max(1,i)],tu[s]="e"+i}var lc=Math.tan(Math.PI/8),B_=[52,47,43,41,39,37],k_=Zo.map(([,i],e)=>((B_[e]-1)/(2*(1-.305/(lc*i)))).toFixed(6)),Bp={28:"cedar",37:"eave_red37",38:"end"},kp=new Set(Object.values(Bp));function cc(i,e){let t=typeof e=="number"?Bp[e]:e?.name;if(!kp.has(t)||i.hasAttribute("eavePart"))return;let{position:n,normal:s,uv:r,tangent:o}=i.attributes,a=new ut(new Uint8Array(n.count*3),3,!0);if(i.setAttribute("eavePart",a),t==="end"){Jh(i,a,Zo,!0)&&(i.computeBoundingBox(),i.computeBoundingSphere());return}let l=t==="eave_red37",c=l?2.58:2.26;i.boundingBox||i.computeBoundingBox();let{min:h,max:u}=i.boundingBox,f=Zo.find(([x,_])=>h.y<x+1&&u.y>x-.1&&u.z>_-.2&&u.z<_+.65);if(!f)return;let[d,g,v,m]=f,p=l&&i.userData.sid!=null,b=!1;for(let x=0;x<n.count;x++){let _=n.getX(x),T=n.getY(x),E=n.getZ(x);if(E<g-.2||!l&&o.getX(x)<.82)continue;let A=_/(lc*E),P=ac.findIndex(ge=>Math.abs(ge-Math.abs(A))<1e-4);if(P<0)continue;let w=d+m[P]*.001,M=T-w;if(!l&&(M<-.024||M>.056))continue;let L=M>(l?v-.1:.015),H=l?v-.052:.062,z=l?.059-(p?.016:0):-.001,X=L?H:z,Y=E-(l?.014:0)-(p&&!L?.009:0);n.setXYZ(x,A*lc*Y,w+X,Y);let G=Math.max(0,P-1),K=Math.min(ac.length-1,P+1),W=Math.sign(_)*(m[K]-m[G])*.001/((ac[K]-ac[G])*lc*E),le=s.getX(x),fe=s.getY(x),_e=s.getZ(x),De=le+W*fe,Be=1-De*le,$e=W-De*fe,Fe=-De*_e,te=Math.hypot(Be,$e,Fe);o.setXYZW(x,Be/te,$e/te,Fe/te,-1);let oe=Math.abs(fe)>.65?-Math.sign(fe)*(Y-g):-Math.sign(_e)*X;r.setXY(x,_/c+d*.27,oe*2/c+d*.53),a.setXYZ(x,Number(L),(H-z)*4,1),b=!0}!l&&Jh(i,a,Zo,!1)&&(b=!0),b&&(i.computeBoundingBox(),i.computeBoundingSphere())}var z_=`
  // Keep the sheltered round rafter cuts unchanged. On the flat faces
  // short radial checks break through a pale, vertically streaked surface.
  vec2 cutUV=vMapUv*vec2(88.,93.)+vTowerPoint.xz;
  float grain=stain(cutUV*2.28),chip=stain(cutUV*.64)+grain*.31;
  if(vEavePart.z<.5){
    float roundEnd=step(.10,-tipNormal.y)*step(abs(tipNormal.x),.38245);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.68,.72)*(1.+.18*chip),roundEnd);
  }else{
    vec2 tip=vEavePart.xy;
    vec2 site=tip+vCutOrigin*vec2(2.5,1.4);
    float streak=stain(site*vec2(21.,5.));
    float torn=stain(site*vec2(51.,11.));
    float px=max(fwidth(tip.x),fwidth(tip.y));
    float detail=1.-smoothstep(.035,.16,px);
    vec2 edge=min(tip,1.-tip);
    float rim=1.-smoothstep(.01,.105,min(edge.x,edge.y)+.039*chip);
    float corner=length(max(abs(tip-.5)-.34,vec2(0.)));
    float rubbed=smoothstep(.112,.214,corner+.047*chip);
    float flake=smoothstep(.24,.56,.66*streak+.67*chip+.43*torn+.29*rim);
    vec3 silver=vec3(.455,.447,.455)*(1.+.145*wearCut+.21*grain+.23*chip+.32*streak+.23*torn);
    silver*=.27+.73*smoothstep(.12,.65,vColor.g);
    vec3 cut=mix(diffuseColor.rgb,silver,.80-.46*flake);
    float lossEdge=1.-smoothstep(.008,.095,tip.y+.119*chip+.085*streak-.16*corner-.037*wearCut);
    cut=mix(cut,vec3(.34,.215,.145)*(1.+.31*chip+.17*torn),lossEdge*.66);
    vec2 heart=tip-vec2(.49+.20*wearCut,.45+.16*sin(vCutOrigin*5.3));
    float twist=sin(16.57*vCutOrigin);
    float joint=abs(heart.x+.71*twist*heart.y+.043*chip+.026*torn);
    float check=(1.-smoothstep(.002,.014+.21*px,joint))*smoothstep(.09,.36,-heart.y);
    float pit=1.-smoothstep(.004,.041,length(heart)+.023*grain);
    float nick=max(check*smoothstep(.39,.97,twist),pit*.74)*(.81+.19*wearCut);
    cut*=1.-.47*rubbed-.13*rim;
    cut*=1.-detail*(.62*nick+.25*flake);
    diffuseColor.rgb=cut;
  }
`,V_=`
  // The narrow bevel and the first part of the projecting rafter are
  // warm exposed timber, with a little grey carried around the cut.
  float along=vEavePart.x;
  float exposed=smoothstep(.07,.68,along);
  float bevel=smoothstep(.967,1.,along+.008*scuff+.006*flank+.008*pit);
  vec3 wood=diffuseColor.rgb;
  float tone=dot(wood,vec3(.29,.56,.15));
  float low=smoothstep(.42,.86,-vTimberNormal.y);
  float slope=low*smoothstep(.91,.985,along+.029*scuff);
  vec3 amber=vec3(.338,.172,.093)*(.29+.71*vColor.g)*(1.+.27*flank+.19*scuff+.11*pit);
  vec3 bare=mix(wood,tone*vec3(1.59,.89,.54),.76)+amber;
  // Direct sunlight reaches the sloping lip, whereas the cheeks are
  // lit by warm roof bounce. Suppress a uniformly lit strip at the cut.
  bare*=1.-.38*slope;
  float rub=smoothstep(.24,.88,bevel+.48*loss+.38*pit);
  vec3 ash=vec3(.44,.404,.375)*(.21+.79*smoothstep(.12,.65,vColor.g));
  bare=mix(bare,ash*(1.+.29*pit+.22*scuff),(.77-.26*low)*rub);
  diffuseColor.rgb=mix(wood,bare,exposed);
`;function H_(i){return`
    vec2 q=vec2(vLocalPoint.x,vEavePart.x*vEavePart.y*.25);
    float depth=vEavePart.y*.25;
    float fromTop=depth-q.y;
    vec2 seed=vTowerPoint.xz*.21+vLocalPoint.y;
    float wash=stain(q*vec2(7.,24.)+seed);
    float nick=stain(q*vec2(45.,121.)+seed);
    float pore=stain(q*vec2(160.,305.)+seed);
    float rub=.63*wash+.75*nick+.56*pore;
    float px=max(.0001,fwidth(q.x)+fwidth(q.y));
    float visible=1.-smoothstep(.004,.022,px);
    // A narrow dark joint at the board seat, flecks on the exposed lip,
    // and occasional scarf lines. Fade the thin marks before subpixel size.
    float foot=1.-smoothstep(.001,.015,q.y+.005*rub);
    float head=1.-smoothstep(.001,.012,fromTop+.003*rub);
    float segment=q.x+.047*seed.x+${i?"1.14":"1.89"}+vLocalPoint.y*.056;
    float seam=abs(mod(segment+.035*q.y+.0015*nick,2.73)-1.365);
    float splice=1.-smoothstep(.0005,.0026+px*.26,seam);
    float worn=smoothstep(.06,.58,rub+foot*.32);
    float face=smoothstep(.51,.91,vTimberNormal.z);
    float scrape=stain(q*vec2(11.,226.)+seed);
    float scab=smoothstep(.24,.68,rub+.49*scrape);
    float chipped=1.-smoothstep(.001,.008,q.y+.004*nick+.008*wash);
    float lum=dot(diffuseColor.rgb,vec3(.28,.58,.14));
    ${i?`
    vec3 wood=mix(diffuseColor.rgb,lum*vec3(1.46,.90,.66),.34);
    float shelter=1.-smoothstep(0.,.096,fromTop+.016*wash);
    // The deep porch and fifth-storey closures have a second, set-back
    // strip beneath the drips. Model the fine rebate in the finish.
    float tall=smoothstep(.13,.145,depth);
    float ledge=fromTop-.087+.002*rub;
    float groove=1.-smoothstep(.0008,.0048+px*.25,abs(ledge));
    float rim=1.-smoothstep(.0,.004+px*.25,abs(ledge-.004));
    wood*=1.-.49*shelter-.58*foot-.24*head;
    wood*=1.+tall*visible*(.34*rim-.70*groove);
    wood*=1.+.16*scrape+.23*scab;
    wood*=1.+.21*wash+.28*nick+.24*pore;
    `:`
    vec3 wood=lum*vec3(.81,.339,.286);
    wood=mix(wood,lum*vec3(1.46,1.10,.836),worn*(.29+.67*chipped)*face);
    wood*=1.+.21*wash+.24*nick+.25*pore-.30*head+.24*scrape+.36*scab;
    // A few recessed fastening marks centre on the flying rafters.
    float y=vLocalPoint.y;
    int level=y<12.?0:y<18.?1:y<28.?2:y<37.?3:y<44.?4:5;
    const float stations[6]=float[6](${k_.join(",")});
    float post=vLocalPoint.x/(.41421356*vLocalPoint.z)*stations[level]+(level==0?.5:0.);
    float strike=sin(2.46*floor(post+.5)+.39*seed.x+y*3.12);
    vec2 pin=vec2(.27*(fract(post+.5)-.5)-.005*strike,q.y-.034-.009*strike);
    float hole=1.-smoothstep(.002,.005+px*.21,length(pin)+.0015*pore);
    float trail=1.-smoothstep(.001,.0023+px*.21,abs(pin.x+.18*pin.y+.002*nick));
    trail*=smoothstep(-.008,.018,pin.y);
    wood*=1.-visible*smoothstep(-.25,.72,strike)*(.80*hole+.73*trail);
    wood*=mix(.72,1.,face);
    wood*=1.+face*(.19*chipped-.31*max(0.,foot-chipped));
    `}
    wood*=1.-.65*splice*visible;
    diffuseColor.rgb=wood;
  `}function zp(i){if(!i.map||!kp.has(i.name))return;let e=i.onBeforeCompile,t=i.customProgramCacheKey();i.customProgramCacheKey=()=>t+"-edge-"+i.name,i.onBeforeCompile=function(n,s){e.call(this,n,s);let r=`varying vec3 vEavePart;
`;n.vertexShader=`attribute vec3 eavePart;
`+r+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vEavePart=eavePart;`);let o=i.name==="end"?"float wearCut=sin(vCutOrigin*13.8);"+z_:"if(vEavePart.z>.5){"+H_(i.name==="eave_red37")+"}"+(i.name==="cedar"?"else if(vEavePart.x>.0){"+V_+"}":"");n.fragmentShader=r+n.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      {
        ${o}
      }
    `)}}function G_(){let i=[],e=[],t=[],n=[],c=5.845+8.5*Math.asinh(13.554000000000002/(17*Math.sinh(.6299999999999999))),h=62.415-8.5*Math.cosh((.49-c)/8.5),u=Math.sin(Math.PI/8),f=Math.cos(Math.PI/8);for(let g=0;g<=40;g++){let v=.49+10.709999999999999*g/40,m=(v-c)/8.5;for(let b of[-1,1])i.push(u*v,h+8.5*Math.cosh(m),f*v),t.push(u,Math.sinh(m),f),e.push(b);let p=2*g;g&&n.push(p-2,p-1,p,p-1,p+1,p)}let d=new Bt;return d.setAttribute("position",new Ot(i,3)),d.setAttribute("slope",new Ot(t,3)),d.setAttribute("edge",new Ot(e,1)),d.setIndex(n),d}function Vp(i){let e;if(i.traverse(f=>{f.geometry?.userData.chunk==="L6-chains"&&(e=f)}),!e)return()=>{};let t=e.geometry,n=G_(),s={value:1},r=new Zt({color:4339251,transparent:!0,depthWrite:!1,side:en});r.forceSinglePass=!0,r.onBeforeCompile=f=>{f.uniforms.pixelHeight=s;let d=`varying vec2 vWire;
`;f.vertexShader=d+`attribute vec3 slope; attribute float edge; uniform float pixelHeight;
`+f.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vec3 tangent3=slope;
        #ifdef USE_INSTANCING
          tangent3=mat3(instanceMatrix)*tangent3;
        #endif
        tangent3=mat3(modelViewMatrix)*tangent3;
        vec2 projected=tangent3.xy;
        float w=max(.001,gl_Position.w);
        if(isPerspectiveMatrix(projectionMatrix))projected+=mvPosition.xy*(tangent3.z/w);
        vec2 across=vec2(-projected.y,projected.x)/max(length(projected),.00001);
        float coverage=.026*.5*pixelHeight*projectionMatrix[1][1]/w;
        float radius=1.+.5*min(coverage,2.);
        vec2 ratio=vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.);
        gl_Position.xy+=across*ratio*(edge*2.*radius*w/pixelHeight);
        vWire=vec2(edge*radius,coverage);
      `),f.fragmentShader=d+f.fragmentShader.replace("#include <color_fragment>",`
      float band=min(vWire.y,2.);
      float a=max(0.,.5*band-.26);
      diffuseColor.a*=clamp(vWire.y,.125,.83)*(1.-smoothstep(a,1.+a,abs(vWire.x)));
    `)};let o=new He,a,l,c,h=!0;function u(){e.material=a,e.geometry=l,e.castShadow=c}return(f,d,g)=>{if(!(g||!e.visible||!e.count)){if(e.geometry!==t){let v=o.multiplyMatrices(f.matrixWorldInverse,e.matrixWorld).elements,m=Math.hypot(v[2],v[10]),p=f.isPerspectiveCamera?Math.max(.01,-v[14]-Math.max(62.415*v[6]+.49*m,48.861*v[6]+11.2*m)):1;if(h=.026*.5*d*f.projectionMatrix.elements[5]/p<(h?1.05:.86),!h)return}else h=!0;return s.value=d,a=e.material,l=e.geometry,c=e.castShadow,e.geometry=n,e.material=r,e.castShadow=!1,u}}}var W_=[[19.371,20.493,.15,2.135,.062556,.005737],[28.171,29.275,.19,1.9475,.035161,.005153],[36.91,37.991,.15,1.8975,.015915,.005188],[44.738,45.746,.1,1.851,.037843,.00473]],jo={60:"postlit_red60",63:"cedar_wood63",64:"timber_wood64",65:"edge_wood65"},X_=new Set(Object.values(jo)),Hp=new WeakSet;function hc(i,e){let t=typeof e=="number"?jo[e]:e?.name;if(!X_.has(t)||Hp.has(i))return;let n=t===jo[60];i.boundingBox||i.computeBoundingBox();let{min:s,max:r}=i.boundingBox;if(!n&&(r.x<1.18||r.x>1.8||Math.abs(s.x+r.x)>.001)){t===jo[64]&&Gp(i);return}let o=W_.find(([v])=>s.y<v+.1&&r.y>v-.2);if(!o)return;Hp.add(i);let[a,l,c,h,u,f]=o,d=l>40?8:9,g=i.attributes.position;for(let v=0;v<g.count;v++){let m=g.getX(v),p=g.getY(v);if(n){let b=Math.round(m/h)*h,x=m-b;if(Math.abs(b)>h)continue;Math.abs(Math.abs(x)-.0695)<1e-4?g.setX(v,b+Math.sign(x)*.095):Math.abs(Math.abs(x)-.05742)<1e-4&&g.setX(v,b+Math.sign(x)*.067)}else{if(p<a-.24||p>=l-.004)continue;let b=Math.max(0,Math.round(d*(p-a)/(l-a))),x=c*(1-b/d);g.setXYZ(v,m*(1-f*x),p+x,g.getZ(v)-u*x)}}t===jo[64]&&Gp(i),i.computeBoundingBox(),i.computeBoundingSphere()}function Gp(i){let e=i.attributes.position,t=new Set;for(let r=0;r<e.count;r++)t.add(Math.round(e.getY(r)*1e3));let n=[...t].sort((r,o)=>r-o),s=new Float32Array(e.count*2);if(n.length===6)for(let r=0;r<e.count;r++){let o=Math.round(1e3*e.getY(r)),a=n.indexOf(o)&-2;s[r*2]=(o-n[a])*.001,s[r*2+1]=(n[a+1]-o)*.001}else s.fill(1);i.setAttribute("reveal",new ut(s,2))}function Wp(i){i.name==="timber_wood64"&&(i.customProgramCacheKey=()=>"screen-inset",i.onBeforeCompile=e=>{let t=`varying vec2 vReveal;
`;e.vertexShader=`attribute vec2 reveal;
`+t+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vReveal=reveal;`),e.fragmentShader=t+e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float shade=mix(.39,1.,smoothstep(.002,.039,vReveal.y));
      shade*=mix(.73,1.,smoothstep(.001,.016,vReveal.x));
      diffuseColor.rgb*=shade*vec3(1.18,1.03,.94);
    `)})}function q_(){let i=new Uint8Array(65536),e=17343;for(let n=0;n<i.length;n++)e=Math.imul(1664525,e)+1013904223>>>0,i[n]=e>>>24;let t=new Wn(i,256,256,cs);return t.wrapS=t.wrapT=Rn,t.magFilter=Ct,t.minFilter=$t,t.generateMipmaps=!0,t.needsUpdate=!0,{value:t}}var Y_=q_(),Xp=`varying vec3 vLocalPoint;
varying vec3 vTowerPoint;
`;function bt(i){i.uniforms.firingField=Y_,i.vertexShader=Xp+i.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vLocalPoint=position;
    // Avoid gl_InstanceID. Visibility compacts the eight rotations on every
    // orbit. Use the actual orientation and omit exploded-view translations.
    vec3 physical=position;
    #ifdef USE_INSTANCING
      physical=mat3(instanceMatrix)*physical;
    #endif
    vTowerPoint=mat3(modelMatrix)*physical;
  `),i.fragmentShader=Xp+`
    uniform sampler2D firingField;
    float stain(vec2 p){return texture2D(firingField,(p+.5)/256.).r-.5;}
    float mottling(vec2 p){
      mat2 shift=mat2(1.68,1.27,-1.27,1.68);
      return stain(p)+.61*stain(shift*p+18.)+.31*stain(shift*shift*p+43.);
    }
  `+i.fragmentShader}function Yp(i){i.userData.surface==="alloy"&&(i.metalnessMap=i.roughnessMap=null,i.roughness=.71,i.metalness*=.8,i.name!=="black"&&(i.customProgramCacheKey=()=>"spire-iron",i.onBeforeCompile=e=>{bt(e),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 p=vTowerPoint;
      float relief=0.;
      float weathering=0.;
      // The chain anchors start at 48.60 m. Lower iron hangers are sheltered.
      if(p.y>48.){
        vec2 q=p.xz+vec2(.44,-.76)*p.y;
        float casting=mottling(q*2.3);
        float pits=stain(q*41.);
        float run=stain(p.xz*14.6+p.y*vec2(.49,-.72));
        weathering=clamp(.46+.62*casting+.26*run+.27*pits,0.,1.);
        // The five rings at 304 mm centres shelter the collars below them.
        float ring=fract((p.y-58.802)/.304);
        float shade=1.-smoothstep(.02,.47,1.-ring);
        if(p.y>58.75 && p.y<60.286)relief=shade;
        vec3 iron=diffuseColor.rgb;
        vec3 oxide=vec3(.127,.081,.056);
        float grey=dot(iron,vec3(.27,.63,.10));
        vec3 base=mix(iron,grey*vec3(1.07,1.,.98),.36);
        diffuseColor.rgb=mix(base,oxide,weathering*.48)*(1.+.25*run+.21*casting+.095*pits);
        diffuseColor.rgb*=1.-.23*relief;
      }
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor+=.16*weathering-.05*relief;
    `).replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      #if NUM_HEMI_LIGHTS > 0
        if(p.y>48.){
          // Broad, view-dependent sky reflection on the worn convex castings.
          vec3 eye=normalize(vViewPosition);
          vec3 ray=reflect(-eye,normal);
          float sky=smoothstep(-.43,.76,dot(ray,hemisphereLights[0].direction));
          float grazing=pow(1.-clamp(dot(normal,eye),0.,1.),3.);
          reflectedLight.indirectSpecular+=hemisphereLights[0].skyColor*
            (.002+.013*sky+.020*grazing)*(.96-.43*weathering)*(1.-.61*relief);
        }
      #endif
    `)}))}var Nr=new WeakSet,Zp={34:"tile",36:"ridge",39:"cap",40:"cap2"},Z_=new Set(Object.values(Zp)),j_=new Set(["stone_rock6","black","ridge"]),$_=[56.75,56.99,57.246,57.52,57.75,57.985,58.234,58.454].map(i=>{let e=(i-56.605)/2.053;return{y:i,dr:.085*16*e*e*(1-e)*(1-e),slope:.085*32*e*(1-e)*(1-2*e)/2.053}});function qp(i,e){if(Nr.has(i))return;i.boundingBox||i.computeBoundingBox();let{min:t,max:n}=i.boundingBox;if(t.y<56.5||t.y>56.7||n.y<58.5)return;Nr.add(i);let{position:s,normal:r}=i.attributes;for(let o=0;o<s.count;o++){let a=s.getY(o);if(a<56.72||a>58.48)continue;let l=$_.find(v=>Math.abs(a-v.y)<.022);if(!l)continue;let c=s.getX(o),h=s.getZ(o),u=Math.hypot(c,h),f=e?Math.round(Math.atan2(h,c)*8/Math.PI)*Math.PI/8:0,d=e?Math.cos(f):c/u,g=e?Math.sin(f):h/u;if(s.setXYZ(o,c+d*l.dr,a,h+g*l.dr),r){let v=d*r.getX(o)+g*r.getZ(o),m=(d*r.getZ(o)-g*r.getX(o))*(e?1:u/(u+l.dr)),p=r.getY(o)-l.slope*v,b=Math.hypot(v,m,p)||1;r.setXYZ(o,(d*v-g*m)/b,p/b,(g*v+d*m)/b)}}i.computeBoundingBox(),i.computeBoundingSphere()}function nu(i,e){if(e===52||e?.name==="iron")return qp(i,!1);if(e===54||e?.name==="bronze")return qp(i,!0);let t=typeof e=="number"?Zp[e]:e?.name;if(!Z_.has(t)||Nr.has(i)||(i.boundingBox||i.computeBoundingBox(),i.boundingBox.max.y<53.6||i.boundingBox.min.y>53.4))return;Nr.add(i);let{position:n,normal:s,tangent:r}=i.attributes,o=.193/(3.524-1.332),a=t==="cap"||t==="cap2";for(let l=0;l<n.count;l++){let c=3.524-n.getZ(l);if(c<=0||n.getY(l)<52.01||t==="ridge"&&n.getY(l)<53.4)continue;let h=o+(a?.085/(3.524-2.45):0);if(n.setY(l,n.getY(l)-h*c),s){let u=s.getX(l),f=s.getY(l),d=s.getZ(l)-h*f,g=Math.hypot(u,f,d)||1;s.setXYZ(l,u/g,f/g,d/g)}if(r){let u=r.getX(l),f=r.getZ(l),d=r.getY(l)+h*f,g=Math.hypot(u,d,f)||1;r.setXYZ(l,u/g,d/g,f/g)}}i.computeBoundingBox(),i.computeBoundingSphere()}function K_(i,e){let{position:t,color:n,normal:s}=i.attributes;i.boundingBox||i.computeBoundingBox();let{min:r,max:o}=i.boundingBox;if(r.y<53.16||o.y>54.35||o.y<54.17||Nr.has(i))return;Nr.add(i);let a=Math.SQRT1_2;for(let l=0;l<t.count;l++){let c=(t.getX(l)+t.getZ(l))*a,h=t.getY(l),u=(t.getZ(l)-t.getX(l))*a,f=Math.abs(c),d=1;e==="stone_rock6"?(d=h>54.24?.53:h<53.3?.76:1,u>1.1&&f<.23&&(c*=1.32,(Math.abs(s.getX(l)+s.getZ(l))*a>.8||Math.abs(s.getY(l))>.9)&&(d=u>1.29?.215:.052)),u>1.1&&Math.abs(h-54.18)<.005&&(h=54.212),u>1.1&&Math.abs(h-53.57)<.005&&(h=53.478)):e==="ridge"?u>1.28&&f<.35?(c+=Math.sign(c)*.069,h+=h<53.7?-.114:h>54.25?0:.032,d=Math.abs(s.getX(l)+s.getZ(l))*a>.9?.23:.83):d=.73:(c*=1.32,h+=h<53.7?-.094:.032,d=.25),t.setXYZ(l,(c-u)*a,h,(c+u)*a),n&&n.setXYZ(l,n.getX(l)*d,n.getY(l)*d*.969,n.getZ(l)*d*.917)}i.computeBoundingBox(),i.computeBoundingSphere()}function jp(i,e){nu(i,e),j_.has(e.name)&&K_(i,e.name)}var $p=new WeakSet,Kp={26:"timber",31:"timber_wood31",32:"cedar_wood32",133:"puzuoUnder"},J_=new Set(Object.values(Kp)),di=Math.cos(Math.PI/8),pi=Math.sin(Math.PI/8),$o=6.205955,Ko=14.9825,Mt=(i,e)=>Math.abs(i-e)<.001;function Q_(i){let e=i.attributes.position,t=i.index.array,n=new Uint32Array(e.count),s=new Map,r=new Map;function o(a){for(;a!==n[a];)a=n[a]=n[n[a]];return a}for(let a=0;a<e.count;a++){let l=Math.round(e.getX(a)*1e4)+131072*(Math.round(e.getY(a)*1e4)+131072*Math.round(e.getZ(a)*1e4));n[a]=s.get(l)??a,s.set(l,a)}for(let a=0;a<t.length;a+=3){let l=o(t[a]);n[o(t[a+1])]=l,n[o(t[a+2])]=l}for(let a=0;a<e.count;a++){let l=o(a);r.has(l)||r.set(l,{ids:[],lo:1/0,hi:-1/0,u:0});let c=r.get(l);c.ids.push(a),c.lo=Math.min(c.lo,e.getY(a)),c.hi=Math.max(c.hi,e.getY(a)),c.u+=di*(e.getX(a)-$o)-pi*(e.getZ(a)-Ko)}return r.values()}function iu(i,e,t,n,s,r){let o=Math.hypot(e,t),a=Math.hypot(s,r)/o,l=e/o,c=t/o,h=s/o,u=r/o,f=h*l+u*c/a,d=h*c-u*l/a,g=u*l-h*c/a,v=u*c+h*l/a;return[f,d,g,v,-d*i,n-v*i]}var ey=iu(.583,.695,-.345,.193,.96,.082),ty=iu(1.031,1.158,-.575,-.121,1.16,.121),ny=iu(1.031,1.518,-.721,.083,1.47,.17),iy=[1,0,-.377,1,0,0],Jp=[1,0,0,1,0,-.38],Qp=[1,0,0,1,0,-.097],sy=[1,0,-.104,1,0,-.058],ry=[1,0,-.192,1,0,0],em=[2.08,.98,-.32,.68,.704-2.08*.6025-.98*.284,.139+.32*.6025-.68*.284,.72];function tm({position:i,normal:e,tangent:t},n,s,[r,o,a,l,c,h,u=1]){let f=s*(di*(i.getX(n)-$o)-pi*(i.getZ(n)-Ko)),d=pi*(i.getX(n)-$o)+di*(i.getZ(n)-Ko),g=s*(r*f+o*d+c),v=a*f+l*d+h;i.setXYZ(n,$o+di*g+pi*v,8.493+(i.getY(n)-8.493)*u,Ko-pi*g+di*v);function m(p,b,x,_,T,E){let A=s*(di*p.getX(n)-pi*p.getZ(n)),P=pi*p.getX(n)+di*p.getZ(n),w=s*(b*A+x*P),M=_*A+T*P,L=E*p.getY(n),H=Math.hypot(w,L,M)||1;p.setXYZ(n,(di*w+pi*M)/H,L/H,(di*M-pi*w)/H)}e&&m(e,l,-a,-o,r,(r*l-o*a)/u),t&&m(t,r,o,a,l,u)}function oy(i,e){for(let{ids:t,lo:n,hi:s,u:r}of Q_(i)){let o;if(e?(Mt(n,8.235)&&Mt(s,8.495)&&Math.abs(r/t.length)>.2&&(o=ry),Mt(n,8.714)&&Mt(s,8.961)&&(o=ny),Mt(n,8.798)&&Mt(s,9.058)&&(o=iy),Mt(n,9.057)&&Mt(s,9.386)&&(o=sy)):(Mt(n,8.239)&&Mt(s,8.494)&&(o=ey),Mt(n,8.708)&&Mt(s,8.963)&&(o=ty),(Mt(n,8.493)||Mt(n,8.794))&&(o=em),(Mt(n,9.056)||Mt(n,9.357))&&(o=Jp),(Mt(n,8.959)||Mt(n,9.066))&&Math.abs(r/t.length)>1.2&&(o=Qp)),o)for(let a of t)tm(i.attributes,a,Math.sign(r),o)}}function uc(i,e){let t=typeof e=="number"?Kp[e]:e?.name;if(!J_.has(t)||$p.has(i))return;$p.add(i),i.boundingBox||i.computeBoundingBox();let{min:n,max:s}=i.boundingBox,r=i.attributes.position;if(!(s.z<14.7||n.y>8.43||n.y<8)){if(t==="timber"){if(!Mt(n.y,8.426))return;for(let o=0;o<r.count;o++)Mt(r.getY(o),8.426)&&r.getZ(o)>14.87&&r.getZ(o)<15.065&&r.setY(o,8.536)}else if(t==="puzuoUnder")for(let o=0;o<r.count;o++){let a=di*(r.getX(o)-$o)-pi*(r.getZ(o)-Ko),l=Math.abs(a),c=r.getY(o),h=Mt(c,8.493)&&l>.46&&l<.74?em:Mt(c,8.959)&&l>1.28&&l<1.57?Qp:Mt(c,9.056)&&l>.93&&l<1.2?Jp:null;h&&tm(i.attributes,o,Math.sign(a),h)}else if(n.x>4&&n.z>14.1&&s.y<9.7)oy(i,t==="cedar_wood32");else if(t==="timber_wood31"&&Mt(n.y,8.012)&&n.z>14.7)for(let o=0;o<r.count;o++)Math.abs(r.getZ(o)-15.068)<2e-4&&r.getY(o)<8.84&&r.setZ(o,15.095);else return;i.computeBoundingBox(),i.computeBoundingSphere()}}var su={value:0},ru={value:0};function ay(i){let e=[],t=[];for(let[r,o,a]of[[18.36,20.77,10.72],[27.12,29.55,10.34],[35.86,38.26,9.9],[43.68,46.01,9.28]]){let l=e.length/3;for(let c=0;c<8;c++){let h=(c-.5)*Math.PI/4,u=a*Math.sin(h)/Math.cos(Math.PI/8),f=a*Math.cos(h)/Math.cos(Math.PI/8);e.push(u,r,f,u,o,f);let d=l+2*c,g=l+2*((c+1)%8);t.push(d,g,g+1,d,g+1,d+1)}}let n=new Bt;n.setAttribute("position",new Ot(e,3)),n.setIndex(t);let s=new It(n,new Zt({color:1774609,side:jt,transparent:!0,depthWrite:!1}));return s.visible=!1,i.add(s),s}function nm(i){let e=i&&ay(i),t=new Map,n=-1;function s(o){if(t.has(o))return;let a=/^(坐像|双耳|莲座)/.test(o.name);if(!a&&!/^photo_(inside_|inner_|gate_)/.test(o.name))return;let l=/^photo_(gate_|inside_passage|inner_return)/.test(o.name);t.set(o,{original:o.color.clone(),gain:l?.23:a?.053:.09}),n=-1}function r(o,a,l,c=!1){let h=o.position,u=Math.hypot(h.x,h.z),f=a?0:Ft.smoothstep(u,11,22);if(e&&(e.visible=!a&&!c&&u>10,e.material.opacity=.935*Ft.smoothstep(u,10,13)),ru.value=l?1:0,su.value=f,f!==n){n=f;for(let[d,{original:g,gain:v}]of t)d.color.copy(g).multiplyScalar(Ft.lerp(1,v,f))}}return{register:s,expose:r}}var ki;function ly(){if(ki)return ki;let i=384,e=96,t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d",{willReadFrequently:!0});n.translate(i/2,0),n.lineCap="round";function s(l,c,h){let u=new Path2D(l);n.fillStyle=n.strokeStyle="rgb("+c+","+c+","+c+")",h?(n.lineWidth=h,n.stroke(u)):n.fill(u)}s("M-192 10H192 M-192 88H192",225,12),s("M-192 2H192 M-192 94H192",135,5),s("M-181 20Q0 16 181 20",126,3);for(let l=0;l<2;l++)n.save(),l&&(n.scale(-1,1),n.translate(0,-1)),s("M10 56C42 47 59 60 82 50S120 38 134 47",184,5),s("M31 53Q28 36 17 27Q39 25 43 49Q41 53 31 53 M46 50Q42 38 46 26Q59 43 73 49Q55 55 46 50",215),s("M60 25Q86 22 95 38Q93 47 76 44Q64 42 60 25 M96 36Q102 21 124 24Q116 38 96 36",203),s("M23 66Q39 48 62 58Q56 77 29 77Q34 72 23 66 M66 62C84 48 94 58 108 56Q91 80 65 72Z",216),s("M101 48Q131 34 144 59Q124 69 101 48",181),s("M34 71L49 61 M73 67L93 60 M68 29L86 40 M28 32L37 47 M112 48L125 52",80,2.9),n.restore();for(let l=0;l<7;l++)n.save(),n.translate(0,52),n.rotate(2*Math.PI*l/7+.09),s("M-3 -4Q-15 -20 0 -28Q14 -21 4 -4Z",230),s("M0 -9L1 -19",145,2.5),n.restore();s("M-7 52A7 7 0 1 0 7 52A7 7 0 1 0 -7 52",255);let r=n.getImageData(0,0,i,e).data,o=new Float32Array(i*e),a=new Float32Array(i*e);for(let l=0;l<o.length;l++)o[l]=r[4*l]*r[4*l+3]/65025;for(let l of[1,i,1,i]){for(let c=2*l;c<o.length-2*l;c++)a[c]=(o[c-l*2]+o[c+l*2]+3*(o[c-l]+o[c+l])+4*o[c])/12;[o,a]=[a,o]}for(let l=0;l<o.length;l++)r[l*4]=128+254*((o[l-1]||0)-(o[l+1]||0)),r[l*4+1]=128+254*((o[l-i]||0)-(o[l+i]||0)),r[l*4+2]=255*o[l],r[l*4+3]=255;return ki=new Wn(new Uint8Array(r.buffer),i,e),ki.magFilter=Ct,ki.minFilter=$t,ki.generateMipmaps=!0,ki.anisotropy=4,ki.needsUpdate=!0,ki}function im(i){i.uniforms.earthenDie={value:ly()};let e=`varying vec3 vDrip;
`;i.vertexShader=`attribute vec3 dripFace;
`+e+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vDrip=dripFace;`),i.fragmentShader=`uniform sampler2D earthenDie;
`+e+i.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      if(vDrip.z>.01){
        // The separated side of a tile is always a full UV chart.
        vec2 field=vLocalPoint.xy*vec2(69.,98.)+turn;
        float scuff=stain(field)+.65*stain(field*2.41);
        vec2 coords=vDrip.xy+vec2(.004*scuff,.019*fleck);
        float side=1.-smoothstep(.337,.49,abs(coords.x-.5));
        float rim=smoothstep(.27,.42,abs(coords.y-.5));
        float strength=mix(vDrip.z,.60+.40*vDrip.z,rim);
        float relief=side*strength*(1.-smoothstep(.065,.28,fwidth(coords.y)));
        relief*=clamp(.97+.44*scuff+.16*wash,.28,1.);
        vec3 stamp=texture2D(earthenDie,coords).rgb;
        vec2 slopes=(stamp.rg-vec2(128./255.))*1.92;
        #if defined(USE_NORMALMAP_TANGENTSPACE)
          normal=normalize(normal+relief*(slopes.x*tbn[0]+slopes.y*tbn[1]));
        #endif
        // Lime caught on the high spots, darker shallow recesses.
        diffuseColor.rgb*=1.+.17*side+.12*scuff+relief*(.85*stamp.b-.32);
      }
    `)}var qn={ordinaryPerFace:[49,42,40,38,36,31],diameterMm:[166,164,163,165,162,172],cornerDiameterMm:[176,172,174,165,164,173],shoulders:{NW:[[0,0,0,0],[0,0,0,0],[-6,-14,-21,-31],[-28,-68,46,64],[-70,-94,33,48],[-80,-113,42,84]],NE:[[-12,-54,-32,-78],[-6,-42,-28,-58],[-49,-95,-30,-86],[-47,-59,-12,-47],[-33,-63,-20,-60],[-6,-30,0,-32]],SW:[[0,0,0,0],[9,-31,22,-21],[-6,-14,-21,-31],[4,-37,32,-7],[-33,-63,-20,-60],[43,1,44,3]],SE:[[-25,-33,19,-3],[-6,-42,-28,-58],[-4,-38,-5,-36],[-47,-59,-12,-47],[15,-17,-60,-90],[-6,-30,0,-32]],E:[[-25,-33,19,-3],[9,-31,22,-21],[-62,-85,-30,-44],[4,-37,32,-7],[7,-15,13,-35],[-6,-30,0,-32]],W:[[1,-21,-41,-71],[9,-31,22,-21],[-6,-14,-21,-31],[-28,-68,46,64],[7,-15,13,-35],[-6,-30,0,-32]],S:[[0,0,0,0],[-6,-42,-28,-58],[10,-23,-61,-94],[0,-35,-10,-14],[7,-15,13,-35],[-6,-30,0,-32]],N:[[-25,-33,19,-3],[-6,-42,-28,-58],[-6,-56,-68,-75],[-47,-59,-12,-47],[15,-17,-60,-90],[-6,-30,0,-32]]},eaveRadiusMm:[17785,15475,14590,13775,12995,12340],recess:{sector:"NW",level:4,ordinal:9},westPorchShiftMm:[[0,0],[2,0],[6,-52],[11,-96],[16,-42],[19,29],[24,231],[27,280],[31,274],[40,148],[46,0],[48,0]]};var{ordinaryPerFace:hy,diameterMm:uy,cornerDiameterMm:fy,shoulders:dy}=qn,py=["S","SE","E","NE","N","NW","W","SW"],my=py.flatMap(i=>Array.from({length:6},(e,t)=>{let n=dy[i]?.[t];return n?"vec4("+n.map(s=>s.toFixed(1)).join(",")+")":"vec4(0.)"})).join(","),sm=qn.westPorchShiftMm,gy=sm.slice(1).map(([i,e],t)=>{let[n,s]=sm[t];return e===s?"":`correction+=${((e-s)*.001).toFixed(3)}*clamp((station-(${n}.0*pitch+${(s*.001).toFixed(3)}))/(${i-n}.0*pitch+${((e-s)*.001).toFixed(3)}),0.,1.);`}).join(`
`).replaceAll("+-","-"),rm=i=>i.map(e=>(e*5e-4).toFixed(5)).join(","),ou=`
  const int ordinary[6]=int[6](${hy.join(",")});
  int eaveLevel(float h){
    return h<12.?0:h<18.?1:h<28.?2:h<37.?3:h<44.?4:5;
  }
  int eaveSide(vec3 p,vec2 tower){
    vec2 rot=vec2(dot(p.xz,tower),dot(vec2(p.z,-p.x),tower))/dot(p.xz,p.xz);
    return abs(rot.y)<.38?(rot.x>0.?0:4):
      abs(rot.x)<.38?(rot.y>0.?2:6):
      rot.y>0.?(rot.x>0.?1:3):(rot.x>0.?7:5);
  }
  float dripContact(vec3 p,vec2 tower,float frontOffset){
    int side=eaveSide(p,tower);
    int level=eaveLevel(p.y);
    float count=float(ordinary[level]+1);
    float pitch=.82842712*(p.z-frontOffset)/count;
    float grid=p.x/pitch;
    float along=max(.5*count-1.-abs(grid),0.);
    const vec4 shift[48]=vec4[48](${my});
    vec4 d=shift[side*6+level];
    vec2 offsets=p.x<0.?d.xy:d.zw;
    float shoulder=mix(offsets.x,offsets.y,min(along,1.));
    shoulder-=.21*(offsets.x-offsets.y)*smoothstep(1.,2.,along);
    float offset=shoulder*(1.-smoothstep(1.,7.5,along));
    float bay=grid+sign(grid)*offset*.001/pitch+.5*mod(count,2.);
    if(side==6 && level==0) {
      float station=p.x+.5*(count-2.)*pitch,correction=0.;
      ${gy}
      bay-=correction/pitch;
    }
    float fade=1.-smoothstep(.16,.54,fwidth(bay));
    float gap=abs(fract(bay+.5)-.5);
    return fade*(smoothstep(.18,.45,gap)-.28);
  }
`;function om(i){if(!i.map||!i.vertexColors)return;let e=["trim","cap2_ceramic42","eave"].indexOf(i.name);e<0||(i.customProgramCacheKey=()=>"ceramic-lip"+(e===1?"-drip":""),i.onBeforeCompile=t=>{bt(t),t.uniforms.lipPart={value:e};let n=`varying float vFacing;
`;t.vertexShader=n+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vFacing=normal.z;
    `),t.fragmentShader=n+ou+`uniform int lipPart;
`+t.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 section=vLocalPoint.xy;
      vec2 turn=vTowerPoint.xz*.46;
      vec2 sampleAt=section*vec2(2.7,4.8)+turn;
      float wash=stain(sampleAt)+.45*stain(sampleAt*4.1);
      float fleck=stain(sampleAt*18.);
      if(lipPart==0){
        // Recover the stamp centre in each quadrant of the 2x2 atlas.
        const float rowR[6]=float[6](${rm(uy)});
        const float hipR[6]=float[6](${rm(fy)});
        int level=eaveLevel(section.y);
        // The worn facing is in the space between the four regular seals.
        bool inset=length(vMapUv-.5)<.108;
        bool hip=!inset && vMapUv.x<.5 && vMapUv.y>.5;
        float r=hip?hipR[level]:rowR[level];
        vec2 disc=inset?(vMapUv-.5)/.09375:(fract(vMapUv*2.)-.5)/.46;
        float radius=length(disc);
        vec2 centre=section-disc*vec2(1.,-1.)*r;
        float firing=stain(centre*vec2(4.93,1.5)+turn);
        float rim=smoothstep(.77,1.,radius+.08*fleck);
        float groove=1.-smoothstep(.01,.061,abs(radius-.617));
        float stainLine=smoothstep(.19,.81,disc.y+.28*wash);
        diffuseColor.rgb*=vec3(1.13,1.15,1.17)*(1.+.43*firing+.21*wash);
        diffuseColor.rgb*=1.+.23*rim-.12*groove-.13*stainLine+.09*fleck;
        diffuseColor.rgb+=vec3(.041,.020,.006)*firing;
      }else if(lipPart==1){
        // Baked edge brightness separates the lip from the recessed return.
        float exposed=smoothstep(.63,.91,vColor.g);
        diffuseColor.rgb*=mix(vec3(.85,.87,.9),vec3(1.30,1.30,1.26),exposed)
                          *(1.+.24*wash+.09*fleck);
      }else if(vFacing>.8){
        diffuseColor.rgb*=vec3(.48,.41,.38)*(1.+.22*wash-.31*dripContact(vLocalPoint,vTowerPoint.xz,0.));
      }
    `),e===1&&im(t)})}var au=[[8.5,7.1,11.97,11.15,18.55],[7.84,11.75,16.1,10.11,16.26],[6.75,16.29,18.65,10.06,13.48],[7.5,20.38,24.78,9.62,15.53],[6.64,25.1,27.42,9.55,13.05],[7.1,29.1,33.2,9.27,14.59],[6.3,33.84,36.2,9.03,12.47],[6.78,37.83,41.55,8.87,13.8],[5.8,41.96,44.05,8.5,11.55],[6.33,45.6,49.84,8.31,13.06]];var lu=144,cu=40,hu=56;function cm(i,e,t,n){let s=new gr(i,e,t,n);return s.format=cs,s.minFilter=s.magFilter=Ct,s.needsUpdate=!0,s}var hm={value:0};function um(i){hm.value=i}var uu={value:cm(new Uint8Array([117]),1,1,1)};async function fm(i){try{let e=await i("assets/timber-light.bin.gz?v=shelter35");if(e.byteLength!==lu*cu*hu*10)throw Error("Invalid light volume");let t=uu.value;uu.value=cm(new Uint8Array(e),lu,cu*5,hu*2),t.dispose()}catch{}}var xy=au.map(([i,e,t,n,s],r)=>`if(p.y>=${e.toFixed(3)} && p.y<=${t.toFixed(3)}) {
    box = vec4(${e.toFixed(3)},${t.toFixed(3)},${n.toFixed(3)},${s.toFixed(3)});
    // The porch roof meets the first eave inside the lower padding.
    startY = ${Math.max(e,au[r-1]?.[2]??e).toFixed(3)};
    halfWidth = ${i.toFixed(3)};
    cell = vec2(${r%5}.,${Math.floor(r/5)}.);
  }`).join("else "),am=`varying vec3 vTimberPoint;
varying vec3 vTimberNormal;
`,_y=`
  uniform highp sampler3D shelter;
  uniform float diffuseSky;
  float timberLight(vec3 p,vec3 n,float tone) {
    // Four upper chambers seen through the lattice. Their joists continue
    // well behind the sampled eave volumes, where the sky is occluded.
    float room=1.;
    if(p.y>18.){
      float wall=p.y<25.?11.16:p.y<33.?10.73:p.y<41.?10.25:9.71;
      float inside=wall-p.z;
      room=mix(1.,.19,smoothstep(.46,2.22,inside));
    }
    vec4 box;
    float halfWidth, startY;
    vec2 cell;
    ${xy}
    else return room;
    // Preserve the original coordinates of the samples, but start blending
    // at the visible edge of the band, even where the padded cells overlap.
    float lower=(p.y-startY)*.28/(box.x+.28-startY);
    vec4 gap = vec4(lower,box.y-p.y,p.z-box.z,box.w-p.z);
    float edge = min(min(gap.x,gap.y),min(gap.z,gap.w));
    if (edge<=0.) return room;
    vec3 pos=p+.085*n;
    vec3 uv=vec3(.5+pos.x/(2.*halfWidth),(pos.y-box.x)/(box.y-box.x),(pos.z-box.z)/(box.w-box.z));
    vec3 padding=.51/vec3(${lu}.,${cu}.,${hu}.);
    uv=clamp(uv,padding,1.-padding);
    uv.yz=(uv.yz+cell)/vec2(5.,2.);
    float access=texture(shelter,uv).r;
    float ambient=.252+.77*smoothstep(.244,.767,access);
    // The older vertex contact term already darkens joints strongly.
    ambient+=.23*(1.-smoothstep(.09,.40,tone))*(1.-ambient);
    // Skylight scattered by cloud cover reaches farther into an open bay.
    ambient=mix(ambient,1.,.37*diffuseSky);
    // Light reflected by the roof immediately below a balcony reaches
    // the exposed arms. The joints inboard still see little of that roof.
    float outward=max(0.,n.z);
    float balcony=step(16.,p.y)*(1.-mod(cell.x+cell.y*5.,2.));
    float reflected=smoothstep(.11,.58,access)*(.22+.78*outward);
    ambient+=reflected*(.22+.40*balcony)*(.65+.35*diffuseSky);
    ambient*=1.+.19*outward*outward*smoothstep(.21,.5,access);
    return min(room,mix(1.,ambient,smoothstep(0.,.28,edge)));
  }
`,lm="getDirectionalLightInfo( directionalLight, directLight );",yy=We.lights_fragment_begin.replace(lm,`
  ${lm}
  #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
    directLight.color *= bounced;
  #endif
`),by=`
  #include <map_fragment>
  vec3 pt=vTimberPoint;
  if(pt.z>9.2){
    // Elevation, depth of the beam face in section, outer plane along Z.
    vec3 joint=pt.y<10.?vec3(7.842,.350,15.068):pt.y<15.?vec3(12.361,.360,11.623):
      pt.y<24.?vec3(21.102,.350,11.122):pt.y<32.?vec3(29.864,.330,10.743):
      pt.y<41.?vec3(38.575,.325,10.311):vec3(46.313,.320,9.723);
    float gap=joint.x-pt.y;
    float seam=1.-smoothstep(.0,.071,abs(gap));
    // A round post rises in front of the beam into the same height band.
    // Fade out the board response before the curved post surface.
    float column=smoothstep(.002,.042,pt.z-joint.z);
    float beam=(1.-smoothstep(joint.y-.012,joint.y+.072,gap))*
               (1.-column*smoothstep(-.008,.0,gap));
    float neck=1.-smoothstep(.0,.37,max(0.,gap));
    vec3 oldPost=pt.y>17.8?vec3(.76,.86,1.025)*(1.-.24*neck):vec3(1.);
    diffuseColor.rgb*=mix(oldPost,vec3(.99,1.12,1.26),beam)*(1.-.35*seam);
  }
`,My=`
  #include <map_fragment>
  vec3 n=normalize(vTimberNormal);
  vec2 uvWear=vec2(vLocalPoint.x+.67*vLocalPoint.z,vLocalPoint.y);
  uvWear+=vTowerPoint.xz*.19;
  float patches=stain(uvWear*vec2(3.8,9.2));
  float breaks=stain(uvWear*vec2(22.,86.));
  float fibre=dot(sampledDiffuseColor.rgb,vec3(.35,.52,.13));
  float endCut=step(.75,vMapUv.y);
  float bare=smoothstep(.21,.68,fibre+.49*patches+.25*breaks+.21*endCut);
  vec3 pigment=mix(vec3(1.085,.872,1.0),vec3(1.09,1.09,1.02),bare);
  float cut=max(0.,n.z);
  diffuseColor.rgb*=pigment*(1.+.16*patches+.22*cut*cut);
  // The ground-storey porch has deep red sheltered rebates and bleached
  // end grain. Retain the original wood map, vary its finish in member space.
  if(vLocalPoint.y<9.7 && vLocalPoint.z>14.){
    float y=vLocalPoint.y;
    vec2 delta=vLocalPoint.xz-vec2(6.205955,14.9825);
    float u=dot(delta,vec2(.9238795,-.3826834));
    float corner=smoothstep(4.71,4.87,vLocalPoint.x);
    float along=mix(vLocalPoint.x,u,corner);
    float front=mix(n.z,dot(n.xz,vec2(.3826834,.9238795)),corner);
    float face=smoothstep(.42,.94,front);
    vec2 grain=vec2(along,y);
    float fleck=stain(grain*vec2(103.,148.)+uvWear*4.);
    float worn=smoothstep(-.18,.34,.78*patches+.61*breaks+.55*fleck+.36*bare);
    float cheek=corner*face*(1.-smoothstep(9.02,9.36,y));
    float cutLight=face*(.46+.54*endCut);
    float red=smoothstep(.22,.6,.77*patches+.18-.27*bare+.32*breaks);
    vec3 wood=diffuseColor.rgb;
    float lower=1.-smoothstep(8.38,8.67,y);
    float base=lower*(1.-corner);
    vec3 chalk=mix(vec3(.108,.083,.068),vec3(.145,.092,.052),corner)*worn*(.48+.52*cutLight);
    wood=wood*mix(vec3(.81,.80,.83),vec3(1.05,.95,.78),corner)+chalk;
    wood*=1.+.30*breaks+.38*fleck;
    // A remnant of cinnabar follows the recessed top edge of the corner arm.
    float lip=smoothstep(8.874,8.933,y+.028*breaks+.051*patches)*(1.-smoothstep(8.96,9.005,y));
    float paint=lip*cheek*smoothstep(.18,.30,abs(u))*(1.-smoothstep(1.10,1.43,abs(u)));
    wood=mix(wood,vec3(.504,.061,.021)*(1.+.76*patches+.63*fleck),paint*.86);
    wood=mix(wood,wood*vec3(1.19,.47,.38),red*.72);
    // Narrow seasonal checks run along the grain, fading into the
    // original atlas before their width drops below a screen pixel.
    float level=mix(y<8.52?8.359:8.682,y<8.54?8.347:8.823,corner);
    float drift=stain(vec2(along*5.,level*17.));
    float line=y-level-.014*drift-.005*breaks-.017*along;
    float width=max(.001,fwidth(line));
    float crack=1.-smoothstep(.001,.006+width,abs(line));
    float shoulder=abs(along);
    float split=crack*smoothstep(.11,.42,shoulder)*(1.-smoothstep(.005,.023,width));
    wood*=1.-mix(.47,.78,corner)*split*face*smoothstep(-.3,.12,drift+.5*breaks);
    // Shade the mortises while keeping an amber rim on the exposed cuts.
    float rim=1.-smoothstep(.006,.044,min(abs(y-8.493),abs(y-8.714)));
    float contact=corner*rim*(1.-smoothstep(.87,1.12,abs(u)));
    wood*=1.-.49*contact;
    // Avoid blackening the two broad shoulders and the central end cut
    // with the former overlapping arms' vertex shadow.
    float seats=corner*face*(1.-smoothstep(8.73,8.91,y));
    float shoulderLight=1.-smoothstep(.61,.78,abs(abs(u)-.41));
    wood+=seats*shoulderLight*vec3(.118,.082,.048)*(.73+.55*worn+.37*fleck);
    // The original baked cavity colours assumed that the bottom cross
    // arm lay in shadow behind the board. Restore ground bounce here.
    vec3 exposed=vec3(.245,.184,.144)*(1.+.55*patches+.68*breaks+.51*fleck);
    wood+=exposed*base*(.45+.55*face);
    wood*=mix(vec3(.87,.88,.94),vec3(1.02,.96,.84),corner);
    diffuseColor.rgb=wood*(1.+.33*cutLight+cheek*.29);
  }
`,wy=`
  #include <map_fragment>
  vec3 tipNormal=normalize(vTimberNormal);
  vec2 place=vTowerPoint.xz+vLocalPoint.y*vec2(.36,.05);
  float wear=stain(place*4.3);
  if(fascia){
    float contact=dripContact(vLocalPoint,vTowerPoint.xz,.0245);
    float face=smoothstep(.64,.94,tipNormal.z);
    float rub=stain(vec2(vLocalPoint.x*9.,vLocalPoint.y*84.)+place);
    vec3 wood=diffuseColor.rgb;
    float faded=smoothstep(.12,.61,wear+.68*rub);
    wood=mix(wood,vec3(.17,.115,.084),faded*.35);
    diffuseColor.rgb=mix(diffuseColor.rgb,wood*(.72+.25*wear+.23*rub-.37*contact),face);
  }else if(abs(tipNormal.x)<.38245){
    // The sloped round ends have a downward component, the square
    // cuts are vertical. Exclude the hip beam at sin(pi/8).
    float lower=step(.10,-tipNormal.y);
    vec2 delta=(vMapUv-.47)*7.2;
    float pixel=max(fwidth(delta.x),fwidth(delta.y));
    float detail=1.-smoothstep(.10,.69,pixel);
    float radius=length(delta);
    float fibre=stain(delta*vec2(8.,17.)+place);
    float pore=stain(delta*29.+place);
    float heart=1.-smoothstep(.06,.36,radius+.14*fibre+.12*wear);
    // Adjacent rafter cuts can have identical normals. Use the position
    // of the pith as well, so their radial checks do not repeat in unison.
    float mark=fract(dot(tipNormal,vec3(67.32,21.7,113.41))+vCutOrigin);
    float angle=mark*6.283185;
    vec2 along=vec2(cos(angle),sin(angle));
    float split=abs(dot(delta,along)+.29*fibre+.16*wear);
    float check=(1.-smoothstep(.012,.065+.36*pixel,split))*smoothstep(-.3,.39,dot(delta,vec2(-along.y,along.x)));
    check*=.24+.76*fract(mark*17.37);
    float fray=smoothstep(.64,1.2,radius+.48*fibre);
    float loss=detail*(.26*fibre+.26*pore+.24*fray-.68*max(heart,check));
    vec3 aged=mix(vec3(1.10,.99,.91),vec3(.51,.38,.345),lower);
    vec3 pigment=mix(vec3(.85,.80,.78),aged,detail);
    diffuseColor.rgb*=pigment*max(.12,1.+.44*wear+loss*mix(.53,1.,lower));
  }
`,Sy=new Set(["timber","cedar","edge","under","dark","timber_wood31","cedar_wood32","puzuoUnder","timber_wood55","end","eave_red37","post","red"]);function dm(i){if(!i.vertexColors||!Sy.has(i.name))return;i.name==="end"&&i.color.multiplyScalar(1.21);let e=i.name==="post"||i.name==="red",t=i.userData.surface==="puzuo",n=i.name==="end"||i.name==="eave_red37";i.customProgramCacheKey=()=>t?"timber-bracket":e?"timber-painted":n?"timber-eave":"timber-natural",i.onBeforeCompile=s=>{if(s.uniforms.shelter=uu,s.uniforms.diffuseSky=hm,s.vertexShader=am+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vTimberPoint=position;
      vTimberNormal=normal;
    `),n){bt(s);let r=`varying float vCutOrigin;
`;s.vertexShader=r+s.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        vCutOrigin=0.;
        #ifdef USE_TANGENT
          vCutOrigin=1.73*(dot(position,tangent.xyz)-.44*uv.x);
        #endif
        #ifdef USE_INSTANCING
          vCutOrigin+=dot(instanceMatrix[2].xz,vec2(3.62,7.87));
        #endif
      `),s.fragmentShader=r+s.fragmentShader,s.uniforms.fascia={value:i.name==="eave_red37"},s.fragmentShader=`uniform bool fascia;
`+ou+s.fragmentShader.replace("#include <map_fragment>",wy)}else t&&(bt(s),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",My));e&&(s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",by)),s.fragmentShader=am+_y+s.fragmentShader.replace("#include <lights_fragment_begin>",`
        float openSky=timberLight(vTimberPoint,normalize(vTimberNormal),vColor.g);
        ${e?"openSky=mix(1.,openSky,.58);":""}
        vec3 bounced=openSky*mix(vec3(.78,1.,1.32),vec3(1.),min(1.,openSky));
        ${yy}
      `).replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        reflectedLight.indirectDiffuse *= bounced;
      `)}}var Jo={"plaque-s0":{title:"\u5357\u9762\u526F\u9636 \xB7 \u842C\u53E4\u89C0\u77BB",kind:"plaque",view:[0,8.012,15.779,0,-35.69,2.3079,3.7052,28.25709,1]},"plaque-s1":{title:"\u5357\u9762\u4E00\u5C42 \xB7 \u5929\u67F1\u5730\u8EF8",kind:"plaque",view:[0,12.57,12.994,0,-12.45,2.6754,4.2952,28.85306,1]},plaque:{title:"\u5357\u9762\u4E8C\u5C42 \xB7 \u5929\u5BAE\u9AD8\u8073",kind:"plaque",view:[0,21.455,12.394,0,-29.05,2.86,4.39,22,2]},"plaque-s3":{title:"\u5357\u9762\u4E09\u5C42 \xB7 \u91CB\u8FE6\u5854",kind:"plaque",view:[0,30.415,12.137,0,-39.01,4.9224,2.7835,64.2459,3]},"plaque-s4":{title:"\u5357\u9762\u56DB\u5C42 \xB7 \u5929\u4E0B\u5947\u89C0",kind:"plaque",view:[.025,39.09878,11.0027,0,-39,2.92678,4.69877,31.43544,4]},"plaque-s5":{title:"\u5357\u9762\u4E94\u5C42 \xB7 \u5CFB\u6975\u795E\u5DE5",kind:"plaque",view:[0,46.829,10.502,0,-52,3.13749,5.03707,33.57525,5]},"plaque-s4l":{title:"\u5357\u9762\u56DB\u5C42 \xB7 \u9D08\u5854",kind:"plaque",view:[-2.53,39.155,11.265,0,-40.67,2.4612,1.39175,45.0127,4]},"plaque-s4r":{title:"\u5357\u9762\u56DB\u5C42 \xB7 \u91D1\u57CE",kind:"plaque",view:[2.53,39.155,11.265,0,-40.67,2.4612,1.39175,45.0127,4]},"plaque-s1p":{title:"\u5357\u9762\u4E8C\u5C42\u5E73\u5EA7\u4E0B \xB7 \u6B63\u76F4",kind:"plaque",view:[0,16.663,12.779,0,-32,2.4549,3.9412,47.04371,2]},"plaque-se0":{title:"\u4E1C\u5357\u9762\u526F\u9636 \xB7 \u91D1\u5149\u666E\u7167",kind:"plaque",view:[8.14163,8.13,13.84091,45,-24.9,1.74,2.1712,35.88945,1]},"plaque-se3":{title:"\u4E1C\u5357\u9762\u4E09\u5C42 \xB7 \u5CFB\u6975\u4E8E\u5929",kind:"plaque",view:[8.25476,30.236,8.25476,45,-41,2.5137,4.0356,28.25709,3]},"plaque-se4":{title:"\u4E1C\u5357\u9762\u56DB\u5C42 \xB7 \u58EF\u89C0",kind:"plaque",view:[7.67564,38.816,7.67564,45,-41,1.74,1.8762,36.73864,4]},"plaque-e2":{title:"\u4E1C\u9762\u4E8C\u5C42 \xB7 \u6148\u5149\u9060\u7167",kind:"plaque",view:[11.854,21.51,0,90,-30.71,2.1315,3.422,28.25709,2]},"plaque-e3":{title:"\u4E1C\u9762\u4E09\u5C42 \xB7 \u5929\u83EF\u96F2\u9326",kind:"plaque",view:[11.624,30.1,0,90,-41,2.1756,3.4928,28.25709,3]},"plaque-e4":{title:"\u4E1C\u9762\u56DB\u5C42 \xB7 \u842C\u8C61\u9022\u6625",kind:"plaque",view:[11.002,38.89,0,90,-39.84,2.12415,3.4102,28.25709,4]},"plaque-e5":{title:"\u4E1C\u9762\u4E94\u5C42 \xB7 \u89BA\u6D77",kind:"plaque",view:[10.341,46.733,0,90,-28.22,2.8896,1.634,57.74911,5]},"plaque-n0":{title:"\u5317\u9762\u526F\u9636 \xB7 \u6C38\u93AE\u91D1\u57CE",kind:"plaque",view:[0,8.103,-15.804,180,-26.56,3.5133,5.6404,37.33172,1]},"plaque-ni":{title:"\u6B63\u5317\u95E8\u5185\u6A2A\u533E",kind:"plaque",view:[0,7.768,-12.869,180,-9,2.02125,3.245,60.87466,1]},"plaque-n2":{title:"\u5317\u9762\u4E8C\u5C42 \xB7 \u4E2D\u7ACB\u4E0D\u501A",kind:"plaque",view:[0,21.53,-11.824,180,-25.73,2.09475,3.363,28.25709,2]},"plaque-n3":{title:"\u6B63\u5317\u4E09\u5C42\u6A2A\u533E",kind:"plaque",view:[0,30.3,-11.714,180,-34.03,2.57985,4.1418,28.25709,3]},"plaque-n5":{title:"\u5317\u9762\u4E94\u5C42 \xB7 \u62F1\u8FB0",kind:"plaque",view:[0,46.531,-10.449,180,-28.22,2.7384,1.5485,55.18272,5]},"plaque-w2":{title:"\u897F\u9762\u4E8C\u5C42 \xB7 \u9999\u96F2\u666E\u6CD5",kind:"plaque",view:[-11.824,21.56,-0,270,-25.73,2.1021,3.3748,28.25709,2]},"plaque-w3":{title:"\u897F\u9762\u4E09\u5C42 \xB7 \u82B1\u5BAE\u91CB\u68B5",kind:"plaque",view:[-11.594,30.204,-0,270,-41,2.12415,3.4102,28.25709,3]},"plaque-w4":{title:"\u897F\u9762\u56DB\u5C42 \xB7 \u91CD\u65B0\u771F\u6703",kind:"plaque",view:[-10.937,38.798,-0,270,-41,1.74,2.5842,30.4429,4]},"plaque-w5":{title:"\u897F\u9762\u4E94\u5C42 \xB7 \u91CB\u8FE6\u5782\u8FF9",kind:"plaque",view:[-10.544,46.682,-0,270,-33.2,2.5872,4.1536,28.25709,5]},"plaque-sw0":{title:"\u897F\u5357\u9762\u526F\u9636 \xB7 \u767E\u5C3A\u84EE\u958B",kind:"plaque",view:[-8.14163,8.13,13.84091,315,-24.9,1.74,2.1712,35.88945,1]},"stele-se":{title:"\u4E1C\u5357\u526F\u9636 \xB7 \u7ACB\u7891",kind:"stele",view:[9.54594,5.119,9.54594,47,0,4.452,1.04544,46.39718,0]},"stele-upper":{title:"\u5357\u6708\u53F0 \xB7 \u9898\u5B57\u77F3",kind:"stele",view:[0,2.3787,24.532,2,0,2.19,2.3904,40.10416,0]},"stele-lower":{title:"\u5357\u6708\u53F0 \xB7 \u4E0B\u53F0\u77F3",kind:"stele",view:[0,.8785,26.24,2,0,2.6355,1.84752,46.39718,0]}};var Fr={value:new Rt};Fr.value.flipY=!1;Fr.value.colorSpace=Dt;Fr.value.anisotropy=4;var pm="assets/murals/east-porch.webp?v=1";function mm(i){i.userData.surface!=="mural"||!i.map||(i.customProgramCacheKey=()=>"infill-paint",i.onBeforeCompile=e=>{e.uniforms.eastPaint=Fr;let t=`varying vec3 vInfill;
`;e.vertexShader=t+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 face=normal;
      #ifdef USE_INSTANCING
        face=mat3(instanceMatrix)*face;
      #endif
      // Six openings registered in the east photograph only. Use the
      // actual outward normal so instance compaction cannot move them.
      bool east=normal.z>.98 && (mat3(modelMatrix)*face).x>.98 &&
                position.z>14.89 && position.y<8.56;
      // The east detail has transparent margins outside the visible
      // paint (rows 24\u201386 of 95). Fit the motif inside the exposed field.
      bool turn=normal.z>.98 && (mat3(modelMatrix)*face).x>.70 &&
                (mat3(modelMatrix)*face).z>.70 && position.z>14.89 && position.y<8.56;
      vInfill=vec3((position.x+6.169504)/12.339008,.263+.63*(8.557-position.y)/.549,east?1.:turn?-1.:0.);
    `),e.fragmentShader=t+`uniform sampler2D eastPaint;
`+e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      if(vInfill.z>.5){
        vec4 motif=texture2D(eastPaint,vInfill.xy);
        vec3 paint=max(vec3(.06),1.24*motif.rgb-.066);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*paint,.98*motif.a);
      }else if(vInfill.z<-.5 && vInfill.x<.16){
        // The return has a faint ochre curl. Bring up the surviving
        // pigment from this bay without reflecting the south motif.
        float faded=1.-smoothstep(.09,.16,vInfill.x);
        vec3 ink=diffuse*max(vec3(.065),2.16*sampledDiffuseColor.rgb-.41);
        diffuseColor.rgb=mix(diffuseColor.rgb,ink,faded);
      }
    `)})}function gm(i){let e,t=!1,n=0,s,r,o;function a(){t=!0,clearTimeout(o),e?.terminate(),s?.done(null),r?.done(null),s=r=null}function l(c){s=c,o=setTimeout(a,3e3);try{e.postMessage({ticket:c.ticket,list:c.list})}catch{a()}}return()=>{if(t)return Promise.resolve(null);if(!e)try{e=new Worker("assets/cover-worker.js?v=stream21"),e.onerror=a,e.onmessageerror=a,e.onmessage=({data:{ticket:h,visible:u}})=>{h===s?.ticket&&(clearTimeout(o),s.done(u.length?new Set(u):null),s=null,r&&(l(r),r=null))},e.postMessage({init:i.map(({sid:h,base:u})=>[h,u.attributes.position.array,u.index.array])})}catch{return a(),Promise.resolve(null)}let c=[];for(let h of i){if(!h.level.visible||!h.probeMask)continue;let u=[];for(let f=0;f<h.instances.length;f++){if(!(h.probeMask&1<<f))continue;let d=h.instances[f].clip.elements;u.push(s?d.slice():d)}c.push([h.sid,u])}return new Promise(h=>{let u={ticket:++n,list:c,done:h};if(!s){l(u);return}r?.done(null),r=u})}}function Ey(i,e){let[t,n]=new Uint32Array(i,0,2);if(t!==827349081||n!==e.rows.size)throw Error("Invalid component file");let s=new Map,r=8;function o(a,l){let c=new a(i,r,l);return r+=c.byteLength,c}for(let a=0;a<n;a++){let d=function(v,m,p=Float32Array){f.setAttribute(v,new ut(o(p,m*c),m,p===Uint8Array))},[l,c,h,u]=o(Uint32Array,4);if(!e.rows.has(l)||s.has(l)||!c||h%3||u>3)throw Error("Invalid component range");let f=new Bt;d("position",3),d("normal",3),d("uv",2),d("color",4,Uint8Array),u&1&&d("tangent",4),f.setIndex(new ut(o(u&2?Uint32Array:Uint16Array,h),1)),r=r+3&-4;let g=e.rows.get(l).base.userData.mat;nu(f,g),uc(f,g),hc(f,g),cc(f,g),oc(f,g),f.boundingBox||f.computeBoundingBox(),f.boundingSphere||f.computeBoundingSphere(),s.set(l,f)}if(r!==i.byteLength)throw Error("Invalid component size");return s}async function Ay(i){if(typeof createImageBitmap=="function")try{return await createImageBitmap(i,{colorSpaceConversion:"none"})}catch{}let e=new Image,t=URL.createObjectURL(i);try{return e.src=t,await e.decode(),e}finally{URL.revokeObjectURL(t)}}var fu=new U,Qo=new U,du=new U,pu=new U,mu=new He;function Cy(i,e,t){let{index:n,attributes:{position:s}}=i.base;if(!n||i.mesh.material.side!==an)return!0;mu.copy(e.camera).invert(),t.isPerspectiveCamera?fu.setFromMatrixPosition(mu):fu.setFromMatrixColumn(mu,2);e:for(let r=0;r<n.count;r+=3){Qo.fromBufferAttribute(s,n.getX(r)),du.fromBufferAttribute(s,n.getX(r+1)),pu.fromBufferAttribute(s,n.getX(r+2));for(let a of e.frustum.planes)if(a.distanceToPoint(Qo)<0&&a.distanceToPoint(du)<0&&a.distanceToPoint(pu)<0)continue e;let o=du.sub(Qo).cross(pu.sub(Qo));if(!(i.surface==="mural"&&o.z<=0)&&o.dot(fu)>=(t.isPerspectiveCamera?o.dot(Qo):0))return!0}return!1}function gu(i,e,t=i.casters){let{mesh:n,instances:s,original:r}=i;if(e===i.mask&&t===i.casters||(i.mask=e,i.casters=t,!r))return;let o=n.instanceMatrix,a=0;function l(c){for(let h=0;h<s.length;h++)c&1<<h&&o.array.set(r.subarray(h*16,h*16+16),16*a++);return a}n.count=i.count=l(e),i.shadowCount=l(t&~e),l(~(e|t)),o.needsUpdate=!0}function vm(i,e,t,n){let{chunks:s,textures:r,murals:o}=i.userData.stream,a=[],l=[],c=[],h=new Map,u=new Map,f=new Map,d=new Set;i.updateMatrixWorld(!0);function g(O,N){let $={url:O,kind:N,attempts:0,unblock:0};return d.add($),$}function v(O,N){if(f.has(O))return f.get(O);let $=new Set;for(let[ie,de]of Object.entries(N||{})){let Te=O[ie];if(!Te)continue;u.has(de)||u.set(de,Object.assign(g(de,"image"),{bindings:[]}));let D=u.get(de);D.bindings.push({material:O,slot:ie,old:Te}),$.add(D)}let ae=[...$];return f.set(O,ae),ae}i.children.forEach((O,N)=>{let $=new Map;O.traverse(ae=>{if(!ae.isMesh)return;let ie=ae.geometry,{sid:de,chunk:Te,mat:D}=ie.userData,F=ie.boundingBox.clone().expandByScalar(.055),he=[],R=ae.instanceMatrix?.array.slice(),se=ae.isInstancedMesh?ae.count:1;for(let re=0;re<se;re++){let ne=ae.matrixWorld.clone();R&&ne.multiply(new He().fromArray(R,re*16));let J=ne.elements.join(",");if(!$.has(J)){let be={level:O,transform:ne,clip:new He,camera:new He,frustum:new Ci,offset:ne.elements[13]};c.push(be),$.set(J,be)}he.push($.get(J))}let ce={mesh:ae,base:ie,bounds:F,instances:he,original:R,count:se,sid:de,level:O,index:N,mask:(1<<se)-1,files:v(ae.material,o[de]?.slots||r[D]),surface:ae.material.userData.surface};if(o[de]){let re=ie.clone(),ne=re.attributes.uv,J=Math.floor(o[de].row*212/16)*16;for(let ve=0;ve<ne.count;ve++){let Ye=ne.getY(ve);ne.setY(ve,(4096*Ye-(Ye>=.9375?3584:J))/512)}let be={row:ce,detail:re};a.push(be);for(let ve of ce.files)ve.wall=be;o[de].row===1&&(ce.east=v(Fr,{value:pm})[0])}if(l.push(ce),R&&(ae.computeBoundingSphere(),ae.boundingSphere.radius+=.08,ce.casters=-1,ce.shadowCount=se,ae.onBeforeShadow=()=>{ae.count=ce.shadowCount},ae.onAfterShadow=()=>{ae.count=ce.count}),Te){if(!h.has(Te)){let re=g(s[Te],"geometry");re.rows=new Map,h.set(Te,re)}ce.part=h.get(Te),ce.part.rows.set(de,ce)}})});function m(O){if(O){O.updateMatrixWorld(),O.target.updateMatrixWorld(),O.shadow.updateMatrices(O);let N=O.shadow.camera;for(let $ of c)$.transform.elements[13]=$.offset+$.level.position.y,$.sun??=new Ci,$.clip.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse).multiply($.transform),$.sun.setFromProjectionMatrix($.clip)}for(let N of l){if(!N.original)continue;let $=-1;if(O){$=0;let ae=N.mesh.geometry===N.base?N.bounds:N.mesh.geometry.boundingBox;for(let ie=0;ie<N.instances.length;ie++)N.instances[ie].sun.intersectsBox(ae)&&($|=1<<ie)}gu(N,N.mask,$)}}let p=gm(l),b=new Map,x="",_,T=!1,E=0,A=0,P=0,w=!1,M=new Map,L=!1,H=0,z=0,X=-1/0,Y=0,G=0,K=[],W=0,le=!1,fe=matchMedia("(pointer:coarse)").matches,_e=(fe?21:42)*1024*1024;function De(){let O=0,N=[];for(let $ of u.values())$.value&&(O+=$.pixels,M.has($)?$.stamp=E:N.push($));if(!(O<=_e))for(let $ of N.sort((ae,ie)=>ae.stamp-ie.stamp)){if(O<=_e)break;if($.live){for(let{material:ae,slot:ie,old:de}of $.bindings)ae[ie]=de;$.live=!1}if($.wall){let{row:ae}=$.wall;ae.mesh.geometry=ae.base;for(let ie of ae.files){for(let{material:de,slot:Te,old:D}of ie.bindings)de[Te]=D;ie.live=!1}}$.value.dispose(),$.value.image.close?.(),$.value=null,O-=$.pixels}}let Be=new Map,$e=(fe?12:28)*1024*1024,Fe=fe?2:3,te=(fe?5:10)*1024*1024,oe=0,ge=0;function Ue(O,N){for(Be.delete(O)&&(oe-=N.size),Be.set(O,N),oe+=N.size;oe>$e;){let $=Be.keys().next().value;oe-=Be.get($).size,Be.delete($)}}function Re(O){ge-=O.image.width*O.image.height,O.image.close?.(),O.image=null}let Ie=O=>O.unblock===1/0;globalThis.addEventListener?.("online",()=>{let O=!1;for(let N of M.keys())Ie(N)&&(N.attempts=N.unblock=0,O=!0);O&&(y(),n())});function je(O){clearTimeout(G),G=0,M=O;for(let N=K.length-1;N>=0;N--)M.has(K[N])||Re(K.splice(N,1)[0]);for(let N of d)M.has(N)||(Ie(N)&&(N.attempts=N.unblock=0),N.payload=null,N.controller?.abort());K.sort((N,$)=>M.get(N)-M.get($))}function I(){T&&(E++,x="",T=!1),le=!1,X=performance.now(),clearTimeout(Y),Y=setTimeout(()=>n(),115)}function qe(){return performance.now()-X>95}let Ce=e.getContext(),xe=null;function we(){xe&&Ce.deleteSync(xe),xe=Ce.fenceSync(Ce.SYNC_GPU_COMMANDS_COMPLETE,0)}function Ke(){return xe?Ce.clientWaitSync(xe,0,0)===Ce.TIMEOUT_EXPIRED?!1:(Ce.deleteSync(xe),xe=null,!0):!0}function Ee(){if(le||T||!qe())return;let O=[...M.keys()].every($=>$.value||$.unblock>performance.now());if(G&&!O)return;clearTimeout(G);function N(){if(G=0,le||T||!qe()||K.length||!O&&[...M.keys()].some(ae=>ae.decoding))return;if(!Ke()){G=setTimeout(N,20);return}let $=[...M.keys()];($.some(ae=>ae.value&&!ae.live&&(!ae.wall||ae.wall.row.files.every(ie=>ie.value)))||$.some(Ie)&&$.every(ae=>ae.value||Ie(ae)))&&n()}G=setTimeout(N,O?0:Math.max(120,650-(performance.now()-A)))}function Ve(){W||!K.length||le||T||!qe()||(W=setTimeout(()=>{if(W=0,!K.length||le||T||!qe())return;if(!Ke()){Ve();return}let O=K.shift(),N=O.bindings[0].old.clone();N.source=new ns(O.image),N.needsUpdate=!0,e.initTexture(N),we(),Ce.flush(),O.value=N,O.stamp=E,O.pixels=O.image.width*O.image.height,ge-=O.pixels,O.image=null,Ee(),y()},xe?12:4))}function ft(O){if(++O.attempts>2)O.unblock=1/0;else{let N=900*2**(O.attempts-1);O.unblock=performance.now()+N,setTimeout(()=>{M.has(O)&&y()},N+20)}Ee()}async function at(O){let N=O.controller=new AbortController;H++;try{if(O.kind==="image"){let $=await fetch(O.url,{signal:N.signal});if(!$.ok)throw Error("Texture response "+$.status);let ae=await $.blob();!N.signal.aborted&&M.has(O)&&(O.payload=ae)}else{let $=await t(O.url,N.signal);!N.signal.aborted&&M.has(O)&&(O.value=Ey($,O),O.attempts=O.unblock=0,Ee())}}catch{N.signal.aborted||ft(O)}finally{O.controller=null,H--,y()}}async function C(O,N){z++,O.decoding=!0,O.payload=null;try{let $=await Ay(N);if(O.attempts=O.unblock=0,Ue(O,N),!M.has(O)){$.close?.();return}O.image=$,ge+=$.width*$.height,K.push(O),K.sort((ae,ie)=>M.get(ae)-M.get(ie))}catch{Be.delete(O)&&(oe-=N.size),M.has(O)&&ft(O)}finally{z--,O.decoding=!1,y()}}function y(){if(T||!le&&(!L||!qe()))return;let O=performance.now();for(let N of M.keys()){if(N.controller||N.value||N.image||N.decoding||N.unblock>O)continue;let $=N.payload||Be.get(N);$?z+K.length<Fe&&ge<te&&C(N,$):H<(fe?4:6)&&at(N)}Ve()}function V(O,N,$=!1,ae=!1){let{section:ie,clay:de,distance:Te,pixels:D,level:F,span:he,offset:R}=N,se=.5*D*O.projectionMatrix.elements[5],ce=O.isPerspectiveCamera,re=new Map;function ne(ve,Ye){(!re.has(ve)||re.get(ve)>Ye)&&re.set(ve,Ye)}O.updateMatrixWorld();for(let ve of c)ve.level.visible&&(ve.transform.elements[13]=ve.offset+ve.level.position.y,ve.camera.multiplyMatrices(O.matrixWorldInverse,ve.transform),ve.clip.multiplyMatrices(O.projectionMatrix,ve.camera),ve.frustum.setFromProjectionMatrix(ve.clip));let J=F!==void 0,be=J&&!ie?Te+Math.max(3.2,he*1.15):1/0;for(let ve of l){if(!ve.level.visible)continue;let{instances:Ye,files:et,bounds:Tt,part:Xt,surface:Yi}=ve,un=0,Jn=Yi==="photo"||Yi==="mural";for(let _i=0;_i<Ye.length;_i++){let Qn=Ye[_i];if(!Qn.frustum.intersectsBox(Tt)||(un|=1<<_i,ae||!Xt&&(de||!et.length)))continue;let Zs=Xt&&ve.index===F&&/^L[1-5]-(?:porch-)?(?:corners|brackets|frame)$/.test(ve.base.userData.chunk);if(_&&!_.has(ve.sid)&&!Zs)continue;let ei=Qn.camera.elements,ti=ce?Math.max(.02,-ei[14]-ei[2]*(ei[2]<0?Tt.min.x:Tt.max.x)-ei[6]*(ei[6]<0?Tt.min.y:Tt.max.y)-ei[10]*(ei[10]<0?Tt.min.z:Tt.max.z)):1;if(ti>be)continue;if(ie){let ni=Qn.transform.elements;if(ni[14]+ni[2]*(ni[2]<0?Tt.max.x:Tt.min.x)+ni[10]*(ni[10]<0?Tt.max.z:Tt.min.z)>R)continue}let js=(J?Math.abs(ve.index-F)*15:0)+ti/Math.max(1,Te);Xt&&(J||ti*D/se<44||ie&&se/ti>=24)&&ne(Xt,js+1);let Qr=ve.mesh.material.userData.geometryMaterial||"";if(N.ceiling&&Qr.startsWith("photo_inside_"))continue;let Ec=N.ceiling&&Qr.startsWith("photo_coffer_")?0:Jn?45:26;if(!(de||!et.length||se/ti<Ec)&&!(Jn&&!Cy(ve,Qn,O))){ve.east&&Qn.transform.elements[8]>.98&&ne(ve.east,js+1);for(let ni of et){let _a=ni.bindings[0].slot==="map";ne(ni,js+(Jn?0:2)+(_a?0:3))}}}ae&&(ve.probeMask=un),$||gu(ve,un)}ae||(je(new Map([...re].sort((ve,Ye)=>ve[1]-Ye[1]))),y())}function Q(O,N,$=!1){O.updateMatrixWorld();let ae=O.projectionMatrix.elements,ie=[N.section,N.offset,N.rotating,N.level,N.pixels,N.distance,N.clay,N.ceiling,O.near,...O.matrixWorld.elements,ae[0],ae[5],ae[8],ae[9],...i.children.flatMap(D=>[D.visible,D.position.y])].map(D=>typeof D=="number"?Math.round(D*1e5):D).join(",");if(x===ie){!$&&w&&V(O,N,!1,!0),T||y();return}if(E++,x=ie,A=performance.now(),_=b.get(x)||null,T=!_&&!N.section&&!N.rotating,!T){V(O,N,$);return}let de=E;V(O,N,$,!0);let Te=O.clone();p().catch(()=>null).then(D=>{de===E&&(T=!1,_=D,D&&(b.size>=32&&b.delete(b.keys().next().value),b.set(x,D)),V(Te,N,!0),le||([...M.keys()].every(F=>F.value)?n():Ee()))})}function ue(O,N){le=w=!0,Q(O,N,!0)}function ee(O,N){let{section:$,overview:ae,span:ie,nearest:de,level:Te,flight:D}=N;if(D||!qe())return(L||le||x||w)&&(V(O,N,!1,!0),w=!0),D||(le=!1),"refining";le=!1;let F=L?48:38;if(!($||Te!==void 0||!ae&&Math.min(ie,de)<F)){if(L||M.size||x||w){w=!1,E++,x="",T=!1,_=null,je(new Map);for(let re of l)gu(re,(1<<re.instances.length)-1);for(let re of h.values())if(re.live){for(let ne of re.rows.values())ne.mesh.geometry=ne.base;re.live=!1,e.shadowMap.needsUpdate=!0}for(let re of u.values())if(re.live){for(let{material:ne,slot:J,old:be}of re.bindings)ne[J]=be;re.live=!1}for(let{row:re}of a)re.mesh.geometry=re.base;L=!1,De(),Ve()}return"overview"}L=!0;let R=performance.now();if(N.rotating&&x&&P&&R-P<300?(V(O,N,!1,!0),w=!0):(P=N.rotating?R:0,Q(O,N),w=!1),T)return"refining";A=performance.now();let se=!0,ce=!1;for(let re of M.keys()){if(!re.value){Ie(re)?ce=!0:se=!1;continue}if(!re.live){if(re.wall){if(!re.wall.row.files.every(ne=>ne.value))continue;re.wall.row.mesh.geometry=re.wall.detail}if(re.kind==="geometry"){for(let[ne,J]of re.rows)J.mesh.geometry=re.value.get(ne);e.shadowMap.needsUpdate=!0}else for(let{material:ne,slot:J}of re.bindings)ne[J]=re.value;re.live=!0}}if(se&&!N.rotating){for(let re of h.values())if(re.live&&!M.has(re)){for(let ne of re.rows.values())ne.mesh.geometry=ne.base;re.live=!1,e.shadowMap.needsUpdate=!0}}return De(),se?ce?"fallback":"full":"refining"}return{update:ee,preload:ue,motion:I,quiet:qe,drawn:we,available:Ke,shadowCasters:m}}var xm=[[.11,.087],[.115,.092],[.103,.112],[.111,.089],[.114,.09],[.095,.09]],Ry=[1,.989,1.012,.984,1.008,1.021];function _m(i,e,t,n=1){let{sin:s,cos:r}=Math,o=.7+.48*s(.21*i);for(let a=0;a<8;a++){let l=r(a*Math.PI/4+Math.PI/8-o);for(let c=0;c<6;c++){let h=c*8+a,u=i-l*(.87-.052*c)-.19*c,f=n*(.83+.15*l)*(.78+.19*s(1.83*u)+.12*s(3.14*u));for(let d=0;d<2;d++){let g=4*h+d,v=u-.096*d,m=(d?6.86:7.23)*v+.44*s(2.15*v+c)+.36*a;e[g]=f*xm[c][d]*(.65*s(m)+.11*s(4.94*v)),e[g+2]=f*(.43*s(m+.41)+.075*s(5.24*v+.56*c)),t[2*h+d]=f*(.027*s(4.84*v+.28*c)+.011*s(m-.72))}}}}function ym(i=Math.random){let e=0,t=null,n=[],s=[];function r(c,h){let u=!t;if(t=h(),!t){e=c+.75;return}let{index:f,inner:d}=t,g=i()<.5?1:-1,v=.747+.17*i()+(d?.04:0),m=u?3:1+Math.floor(i()*3.85),p=Math.max(e,c+.21),b=.65+.31*i();function x(E,A,P,w,M,L=!1){let H=E.index>>3,z=L?1:A?2:0,X=Ry[H]*(1+.009*Math.sin(E.index*13+A)+.002*(i()-.5));n.push({...E,inner:A,time:P,direction:w,rate:X,tone:z,strength:M,breath:P===p})}let _=p;for(let E=0;E<m;E++){let A=b*(.8+.2*i())*(E===m-1&&E?.72:1);x(t,d,_,g,A),(u&&E===0||i()<.67)&&x(t,d,_+v*(.43+.09*i()),-g,A*(.26+.2*i()),!0),_+=v*(.95+i()*.1)}let T=h(f,d);if(T){let E=p+.43+i()*.32,A=T.inner;x(T,A,E,-g,b*(.46+i()*.24)),m>1&&i()<.65&&x(T,A,E+.87+.08*i(),g,b*.46,!0)}n.sort((E,A)=>E.time-A.time),e=Math.max(_,n.at(-1).time+.5)+.38+2.5*i()**1.6}function o(c,h,u){for(;n.length&&n[0].time<c-.03;)n.shift();for(!n.length&&c+.36>=e&&r(c,h);n.length&&n[0].time<=c+.35;){let f=n.shift();s.push(f),u(f)}for(;s.length&&s[0].time<c-2.1;)s.shift()}function a(c,h,u=1,f=1){let d=0;for(let g of s){let v=c-g.time;if(v<-.2||v>=2)continue;let m=g.index*4+g.inner,p=g.inner?6.89:7.24,b=xm[g.index>>3][g.inner],x=Math.max(0,v),_=f*(v<0?(1+v/.2)**2:1),T=_*Math.exp(-3.5*x),E=_*Math.exp(-1.95*x)*(1-.25*x*x);h[m]+=T*(g.direction*b*Math.cos(p*x)-h[m]),h[m+2]+=E*(u*g.direction*(.21+.37*g.strength)*Math.cos(p*x-.09)-h[m+2]),d+=E*(h[m+2]-d)}return d}function l(c){n.length=0,e=Math.max(c+.23,(s.at(-1)?.time??0)+.46)}return{schedule:o,pose:a,refocus:l}}var Py=[[[1134,.305,2.42],[1136.6,.09,1.67],[1654,.18,1.58],[2134,.22,.99],[2175.4,.84,1.42],[2178,.21,1.12],[2227.8,.72,.87],[2244.8,1,1.17],[2389,.21,1.11],[2529,.105,1.09],[2563,.13,1.16],[3424,.12,.97],[3997,.11,.52],[4055,.1,.37],[4443,.1,.34],[5815,.08,.28],[6175,.12,.32],[3017,.12,.71],[3533,.14,.61]],[[1134,.36,1.92],[1173.8,.66,2.13],[1176,.16,1.72],[1273,.19,.96],[1590,.26,1.02],[1628,.66,1.72],[1631.8,.19,1.41],[2135,.58,1.05],[2175,.41,1.14],[2227.6,1,1.25],[2246,.51,1.09],[2377,.29,.97],[2976,.18,.8],[3998,.12,.37],[4055,.25,.41],[6217,.11,.19]],[[380,.09,.71],[788,.08,1.78],[1346,.3,1.62],[1744,.34,1.21],[1774,.31,1.11],[1852,.85,1.45],[1855.7,.3,1.19],[2026,.68,1.41],[2062,.24,.82],[2548,.37,.93],[2884,.19,.87],[3e3,.44,1.03],[3005,.11,.65],[4570,.13,.32],[5840,.09,.13]]];function bm(i,e,t){let r=new Float32Array(6e4),o=Array.from({length:42},()=>[1320+Math.random()*5600,.08+.19*Math.random(),.052+Math.random()*.23]);for(let[h,u,f]of[...e,...o]){let d=2*Math.PI*h/24e3,g=Math.pow(.001,1/(24e3*f)),v=2*g*Math.cos(d),m=g*g,p=h*(t?.43:.27),b=u*(t?1:Math.min(1.1,2390/h)),x=b*Math.sin(p),_=b*Math.sin(p+d)*g,T=Math.min(6e4,Math.ceil(24e3*f*1.3));for(let E=0;E<T;E++){r[E]+=_;let A=v*_-m*x;x=_,_=A}}let a=0,l=0;for(let h=0;h<24e3*.065;h++){let u=2*Math.random()-1;l+=.55*(u-l),r[h]+=(u-a+1.15*l)*Math.exp(-h/(t?248:187))*(t?1.42:.83),a=u}for(let h=0;h<24e3*.03;h++)r[h]*=Math.min(1,h/(t?17:37)),r[59999-h]*=h/(24e3*.03);let c=i.createBuffer(2,6e4,24e3);for(let h=0;h<2;h++){let u=c.getChannelData(h),f=h?[[.0081,.21],[.016,-.14],[.041,.12]]:[[.0054,.19],[.021,.15],[.035,-.11]];for(let d=0;d<43;d++)f.push([.035+d*.007+Math.random()*.006,(Math.random()-.5)*.22*Math.exp(-d*.058)]);u.set(r);for(let[d,g]of f){let v=Math.round(d*24e3);for(let m=v;m<6e4;m++)u[m]+=g*r[m-v]}for(let d=0;d<6e4;d++)u[d]*=.072}return c}function Iy(i){let t=i.createBuffer(2,64e3,16e3);for(let n=0;n<2;n++){let s=t.getChannelData(n),r=0,o=0;for(let a=0;a<s.length;a++){let l=a/16e3;r+=.124*(2*Math.random()-1-r),o+=.041*(r-o),s[a]=(r-o)*Math.min(1,l*3)*(1-.25*l)**1.38*(.73+.17*Math.sin(6*l)+.1*Math.sin(11*l+n))}}return t}function Mm(){let i=null,e=()=>!!i?.out&&i.ctx.state==="running";function t(){let r=i;if(!r)return;i=null;let{ctx:o,out:a}=r,l=()=>o.close().catch(()=>{});if(o.state!=="running"||!a)return l();a.gain.setTargetAtTime(0,o.currentTime,.009),setTimeout(l,80)}async function n(){let r,o;try{let a=globalThis.AudioContext||globalThis.webkitAudioContext;if(!a)return!1;let l=new a;if(i=r={ctx:l},await Promise.race([l.resume(),new Promise(c=>{o=setTimeout(c,2e3)})]),i!==r)return!1;if(l.state==="running")return r.voices=Py.map(c=>[bm(l,c,!1),bm(l,c,!0)]),r.air=Iy(l),r.out=l.createGain(),r.out.connect(l.destination),!0}catch{}finally{clearTimeout(o)}return i===r&&t(),!1}function s({tone:r,strength:o,rate:a,time:l,pan:c,distance:h,breath:u}){if(!e())return;let{ctx:f,out:d,voices:g}=i;if(u){let b=f.createBufferSource(),x=f.createGain();b.buffer=i.air,b.playbackRate.value=.9+Math.random()*.22,x.gain.value=.023*o,b.connect(x).connect(d),b.start(Math.max(f.currentTime,l-.2))}let v=f.createBufferSource(),m=f.createGain(),p=f.createBiquadFilter();if(v.buffer=g[r][+(o>.58)],v.playbackRate.value=a,m.gain.value=o*(.93-.38*h),p.type="lowpass",p.Q.value=-2,p.frequency.value=(5800+o*5600)/(1+h*1.35),v.connect(p).connect(m),f.createStereoPanner){let b=f.createStereoPanner();b.pan.value=c,m.connect(b).connect(d)}else m.connect(d);v.start(l)}return{enable:n,strike:s,disable:t,get active(){return e()},get now(){return i?.ctx.currentTime??0}}}var vu=[["bell","\u526F\u9636",[7.217,9.274,17.477,-19,-14,1.04,1.05,17,1],[7.348,9.32,17.739,-3,-13,.61,.47,22,1]],["bell-one","\u4E00\u5C42",[6.238,13.856,15.058,-17,-15,1,1.06,17,1],[6.379,13.883,15.4,9,-11,.59,.47,22,1]],["bell-high","\u4E8C\u5C42",[-5.975,22.552,14.342,-70,-15,.945,1.1,18,2],[-5.783,22.515,13.961,-51,-12,.72,.53,21,2]],["bell-three","\u4E09\u5C42",[5.543,31.236,13.38,-22,-12,.99,1.14,18,3],[5.356,31.234,12.93,-40,-13,.655,.51,22,3]],["bell-four","\u56DB\u5C42",[5.232,39.677,12.632,-20,-16,.91,1,18,4],[5.078,39.65,12.26,-25,-11,.615,.49,21,4]],["bell-five","\u4E94\u5C42",[-12.018,47.406,4.977,-115,-17,.956,1.04,18,5],[-12.322,47.47,5.104,-88,-11,.63,.49,22,5]]],xu={},_u=new Map;vu.forEach(([i,,e,t],n)=>{let[s,r,o,a,,,l,,c]=t,h=[s,r,o,a+39,-58,.495,l,24,c];for(let[u,f]of[["",e],["-close",t],["-mouth",h]])xu[i+u]=f,_u.set(i+u,n)});var In=i=>_u.has(i),hs=i=>_u.get(i);function Sm(i){let e=hs(i),t=vu[e][0];return{top:"\u5C4B\u9876",...Object.fromEntries(vu.map(([s,r])=>[s,r])),[t+"-close"]:"\u8FD1\u770B",[t+"-mouth"]:"\u4EF0\u770B"}}function Tm(i){let e="#include <lights_fragment_maps>";i.fragmentShader=i.fragmentShader.replace(e,e+`
    vec3 horizon = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
    float below = 1.0-smoothstep(-0.45,0.18,horizon.y);
    float width = 0.055+0.39*material.roughness;
    float belt = exp(-pow(abs((horizon.y-0.06)/width),2.0));
    float openSky = smoothstep(-0.1,0.8,dot(horizon.xz,normalize(vWorldWind)));
    vec3 bounce = vec3(0.34,0.235,0.155)*below + vec3(1.84,2.01,2.20)*belt;
    // Lit courtyard, dark soffit and narrow grazing reflections on the worn rim.
    float facing=clamp(dot(geometryViewDir,geometryNormal),0.,1.);
    float rim=pow(1.-facing,3.);
    radiance += bounce*(0.12+0.88*openSky)*(1.+rim*.44)*smoothstep(0.10,0.64,vColor.r);
    reflectedLight.indirectDiffuse*=mix(.68,1.0,smoothstep(.12,.65,vColor.r));
  `),i.vertexShader=`varying vec2 vWorldWind;
`+i.vertexShader.replace("#include <worldpos_vertex>",`
    #include <worldpos_vertex>
    vec4 support=vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      support=instanceMatrix*support;
    #endif
    vWorldWind=(modelMatrix*support).xz;
  `),i.fragmentShader=`varying vec2 vWorldWind;
`+i.fragmentShader}var Ly=[.82,1.05,.8,1,.82,.99,.94,1.11,.82,1.005,.84,1],Dy=[.13,.46,-.22,1.2,.07,-.34,.43,.38,.07,.23,1.13,.11];function wm(i,e,t,n,s,r){let o=new Float32Array(e.flat(2)),a=new Float32Array(Ly.flatMap((l,c)=>{let h=o[4*c+3]-Math.PI/4-Dy[c];return[.293*l,Math.cos(h),-Math.sin(h),(c>>1)*3%8/8]}));i.onBeforeCompile=l=>{s||Tm(l),l.uniforms.windPins={value:o},l.uniforms.windHinges={value:a},l.uniforms.windBodies={value:n},r&&(l.uniforms.windAngles={value:t}),l.vertexShader=`
      uniform vec4 windPins[12],windHinges[12];
      uniform vec2 windBodies[48];
      ${r?`#define WIND_TONGUE
 uniform vec4 windAngles[48];`:""}
      mat3 turnWind(vec3 u,float a){
        float c=cos(a),s=sin(a);
        return mat3(c)+outerProduct(u,u)*(1.-c)+s*mat3(
          0.,u.z,-u.y, -u.z,0.,u.x, u.y,-u.x,0.);
      }
    `+l.vertexShader.replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      int floorID=0;
      for(int j=1;j<6;j++)if(position.y>windPins[2*j].y-1.)floorID=j;
      int corner=0;
      #ifdef USE_INSTANCING
        vec3 d=instanceMatrix[2].xyz;
        corner=int(floor(atan(d.x,d.z+0.000001)*1.273239545+8.5))%8;
      #endif
      int pairID=floorID*8+corner;
      int k=floorID*2;
      bool inside=distance(position,windPins[k].xyz)>distance(position,windPins[k+1].xyz);
      int id=k+(inside?1:0);
      vec4 pin=windPins[id],eye=windHinges[id];
      // The top pad is 18 mm above the pin on the unscaled casting.
      // Use one rigid transform for shell and clapper after local swings.
      vec3 bearing=pin.xyz+vec3(0.,eye.x*(.018/.293),0.);
      vec3 axis=vec3(-cos(pin.w),0.,sin(pin.w));
      mat3 body=turnWind(axis,windBodies[pairID][inside?1:0]);
      mat3 rotation=body;
      vec3 posed=position;
      #ifdef WIND_TONGUE
        vec4 motion=windAngles[pairID];
        mat3 rod=turnWind(axis,inside?motion.y:motion.x);
        rotation=body*rod;
        // The sail and rim share a UV island distinct from the bent wire.
        // Use its hinge, leaving the metal wire and crossbar rigid.
        if(uv.x-eye.w>.62 && position.y<pin.y-.93*eye.x){
          float tilt=clamp(inside?motion.w:motion.z,-.63,.63);
          vec3 hinge=pin.xyz-vec3(0.,eye.x,0.);
          mat3 swing=turnWind(vec3(eye.y,0.,eye.z),-tilt)*turnWind(vec3(0.,1.,0.),tilt*.34);
          posed=hinge+swing*(position-hinge);
          rotation=rotation*swing;
        }
        posed=pin.xyz+rod*(posed-pin.xyz);
      #endif
      posed=bearing+body*(posed-bearing);
      objectNormal=rotation*objectNormal;
      #ifdef USE_TANGENT
        objectTangent=rotation*objectTangent;
      #endif
    `).replace("#include <begin_vertex>","vec3 transformed=posed;")},i.customProgramCacheKey=()=>`chime-${r}-${s}`}var Uy=new U(0,1,0);function Ny(i,e,t){let n=i.find(o=>o.original.userData.surface==="windTongue").original.userData.pivots,s=[],r=new Set;for(let{mesh:o,original:a,plaster:l}of i){let{surface:c}=a.userData;if(!c?.startsWith("wind"))continue;if(c==="windMount"){a.onBeforeCompile=Tm;continue}let h=c==="windTongue";if(r.has(a)||(wm(a,n,e,t,!1,h),wm(l,n,e,t,!0,h),r.add(a)),!h)continue;let u=n.findIndex(f=>Math.abs(f[0][1]-o.geometry.boundingBox.max.y)<.1);for(let f=0;f<8;f++){let d=n[u].map(g=>new U().fromArray(g).applyAxisAngle(Uy,f*Math.PI/4));s.push({index:u*8+f,level:u,mesh:o,pair:d})}}return s}function Em(i,e,t){let n=Mm(),s=matchMedia("(prefers-reduced-motion:reduce)"),r=new Float32Array(192),o=new Float32Array(96),a=Ny(i,r,o),l=document.getElementById("listen"),c=l.querySelector("svg path"),h=new U,u=new U,f=document.getElementById("modal"),d,g,v=0,m,p=!1,b=0,x,_=null,T=0;function E(Y){if(!Y.count)return!1;for(let G=Y;G;G=G.parent)if(!G.visible)return!1;return!0}function A(Y,G){let K=t(),W=hs(d),le=1/0,fe;for(let{index:_e,mesh:De,level:Be,pair:$e}of a)if(E(De))for(let Fe=0;Fe<2;Fe++){if(_e===Y&&Fe===G)continue;h.copy($e[Fe]).applyMatrix4(De.matrixWorld),u.copy(h).project(K);let te=h.distanceTo(K.position),oe=Math.max(0,Math.abs(u.x)-1,Math.abs(u.y)-1,Math.abs(u.z)-1),ge=(Be===W?-5:0)+4*oe+Math.min(3,te*.055)+(_e===Y&&W===void 0?1:0)+.23*Fe+Math.random()*(W===void 0?2:.05);ge>=le||(le=ge,fe={index:_e,inner:Fe,pan:Math.max(-.84,Math.min(.84,u.x*.78)),distance:Math.min(1,te/96)})}return fe}function P(){l.setAttribute("aria-pressed",String(p)),l.title=p?"\u505C\u6B62\u5FAA\u73AF\u64AD\u653E\u98CE\u94C3\u58F0":"\u5FAA\u73AF\u64AD\u653E\u98CE\u94C3\u58F0",l.setAttribute("aria-label",l.title)}function w(){++v,clearTimeout(m),m=0,_=g&&!document.hidden?{time:performance.now(),at:n.now,pattern:g}:null,g=null,c.style.transform="",n.disable(),p=!1,P(),e(!1,!0)}function M(){if(m=0,!(document.hidden||f.open||document.body.dataset.ready==="false")){if(g){if(!n.active){w();return}g.schedule(n.now,A,n.strike),m=setTimeout(M,Math.min(85,b||85))}b&&document.body.dataset.detail!=="refining"&&(g||(T=performance.now()),e(!1,!0))}}function L(){let Y=t(),G=innerHeight*Y.projectionMatrix.elements[5]*.12,K=0;for(let{mesh:W,pair:le}of a)if(E(W))for(let fe of le){h.copy(fe).applyMatrix4(W.matrixWorld),h.y-=.23,u.copy(h).project(Y);let _e=G/(Y.isPerspectiveCamera?Math.max(.01,h.distanceTo(Y.position)):1);if(!(u.z<-1||u.z>1||Math.abs(u.x)>1+2*_e/innerWidth||Math.abs(u.y)>1+3*_e/innerHeight)&&(K=Math.max(_e,K),K>25))return 33}return K?K<4?180:K<12?72:48:0}function H(Y=document.body.dataset.detail){let G=Y!==x;x=Y;let K=performance.now(),W=s.matches?g?.4:0:1;b=W?L():0,T&&b>=72&&!g&&(b+=Math.min(1600,Math.max(0,K-T-b))),T=0,_m(K*.001,r,o,W);let le=g?.pose(n.now,r,W);if(_){let fe=Math.max(0,1-(K-_.time)/380)**2;!fe||!W?_=null:_.pattern.pose(_.at,r,W,fe)}return b&&!m&&x!=="refining"&&(m=setTimeout(M,b)),g&&!s.matches&&(c.style.transform="rotate("+Math.round(le*26)+"deg)"),!!b&&!G&&x!=="refining"}l.onclick=async()=>{if(p){w();return}let Y=++v;p=!0,P();let G=await n.enable();if(Y===v){if(!G){w(),l.title="\u58F0\u97F3\u6682\u4E0D\u53EF\u7528\uFF0C\u70B9\u51FB\u91CD\u8BD5",l.setAttribute("aria-label",l.title);return}clearTimeout(m),_=null,g=ym(),e(!1,!0),M()}},P();let z=()=>e(!1,!0);s.addEventListener("change",()=>{c.style.transform="",z()}),document.addEventListener("visibilitychange",()=>{document.hidden?w():z()}),window.addEventListener("pageshow",z),window.addEventListener("pagehide",w);function X(Y){hs(Y)!==hs(d)&&g?.refocus(n.now),d=Y}return{view:X,frame:H,stop:w}}function Am(i,e){let t=document.createElement("canvas"),n=matchMedia("(prefers-reduced-motion:reduce)"),s=t.getContext("bitmaprenderer");if(!s||!window.createImageBitmap||!t.animate)return{cancel(){},present(){}};t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",t.hidden=!0,i.after(t);let r=0,o=null,a=null,l=0,c=null;function h(){clearTimeout(l),c&&e.deleteSync(c),c=null,a?.cancel(),a=null}function u(){r++,o?.close(),o=null,h(),t.hidden||(t.hidden=!0,s.transferFromImageBitmap(null))}function f(d){if(n.matches||d==="overview"){u();return}let g=o;o=null;let v=++r;if(g){let m=function(){if(c&&e.clientWaitSync(c,0,0)===e.TIMEOUT_EXPIRED){l=setTimeout(m,12);return}h(),a=t.animate([{opacity:1},{opacity:0}],{duration:185,easing:"ease-in-out"}),a.onfinish=p=>{a===p.target&&(t.hidden=!0,s.transferFromImageBitmap(null),a=null)}};h(),t.width=g.width,t.height=g.height,s.transferFromImageBitmap(g),t.hidden=!1,c=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),l=setTimeout(m,12)}d==="refining"&&createImageBitmap(i).then(m=>{r===v?o=m:m.close()}).catch(()=>{})}return{cancel:u,present:f}}var Cm={type:"change"},bu={type:"start"},Pm={type:"end"},fc=new Ai,Rm=new dn,Fy=Math.cos(70*Ft.DEG2RAD),Vt=new U,vn=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yu=1e-6,dc=class extends ko{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:os.ROTATE,MIDDLE:os.DOLLY,RIGHT:os.PAN},this.touches={ONE:as.ROTATE,TWO:as.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new ln,this._lastTargetPosition=new U,this._quat=new ln().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ni,this._sphericalDelta=new Ni,this._scale=1,this._panOffset=new U,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new U,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=By.bind(this),this._onPointerDown=Oy.bind(this),this._onPointerUp=ky.bind(this),this._onContextMenu=qy.bind(this),this._onMouseWheel=Hy.bind(this),this._onKeyDown=Gy.bind(this),this._onTouchStart=Wy.bind(this),this._onTouchMove=Xy.bind(this),this._onMouseDown=zy.bind(this),this._onMouseMove=Vy.bind(this),this._interceptControlDown=Yy.bind(this),this._interceptControlUp=Zy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cm),this.update(),this.state=pt.NONE}update(e=null){let t=this.object.position;Vt.copy(t).sub(this.target),Vt.applyQuaternion(this._quat),this._spherical.setFromVector3(Vt),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=vn:n>Math.PI&&(n-=vn),s<-Math.PI?s+=vn:s>Math.PI&&(s-=vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Vt.setFromSpherical(this._spherical),Vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Vt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fc.origin.copy(this.object.position),fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fc.direction))<Fy?this.object.lookAt(this.target):(Rm.setFromNormalAndCoplanarPoint(this.object.up,this.target),fc.intersectPlane(Rm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>yu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yu||this._lastTargetPosition.distanceToSquared(this.target)>yu?(this.dispatchEvent(Cm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?vn/60*this.autoRotateSpeed*e:vn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Vt.setFromMatrixColumn(t,0),Vt.multiplyScalar(-e),this._panOffset.add(Vt)}_panUp(e,t){this.screenSpacePanning===!0?Vt.setFromMatrixColumn(t,1):(Vt.setFromMatrixColumn(t,0),Vt.crossVectors(this.object.up,Vt)),Vt.multiplyScalar(e),this._panOffset.add(Vt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Vt.copy(s).sub(this.target);let r=Vt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Oy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function By(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ky(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Pm),this.state=pt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function zy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case os.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=pt.DOLLY;break;case os.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}break;case os.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(bu)}function Vy(i){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Hy(i){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(i.preventDefault(),this.dispatchEvent(bu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Pm))}function Gy(i){this.enabled!==!1&&this._handleKeyDown(i)}function Wy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case as.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=pt.TOUCH_ROTATE;break;case as.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case as.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=pt.TOUCH_DOLLY_PAN;break;case as.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(bu)}function Xy(i){switch(this._trackPointer(i),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=pt.NONE}}function qy(i){this.enabled!==!1&&i.preventDefault()}function Yy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mu(i,e){if(e===Th)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Pr||e===qo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Pr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ta=class extends hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ru(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ui.extractUrlBase(e);o=Ui.resolveURL(c,this.path)}else o=Ui.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Sr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Nm){try{o[Je.KHR_BINARY_GLTF]=new Wu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ku(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:o[u]=new Au;break;case Je.KHR_DRACO_MESH_COMPRESSION:o[u]=new Xu(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:o[u]=new qu;break;case Je.KHR_MESH_QUANTIZATION:o[u]=new Yu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function jy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eu=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Yt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new rs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Oo(h),c.distance=u;break;case"spot":c=new Fo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Au=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Zt}extendParams(e,t,n){let s=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Yt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}},Cu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ru=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(a,a)}return Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Iu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Yt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(a[0],a[1],a[2],Yt),Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Fu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(a[0],a[1],a[2],Yt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Dt)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ku=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},zu=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Vu=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Hu=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Gu=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Ln.TRIANGLES&&c.mode!==Ln.TRIANGLE_STRIP&&c.mode!==Ln.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let v=new He,m=new U,p=new ln,b=new U(1,1,1),x=new wo(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&b.fromBufferAttribute(l.SCALE,_),x.setMatrixAt(_,v.compose(m,p,b));for(let _ in l)if(_==="_COLOR_0"){let T=l[_];x.instanceColor=new is(T.array,T.itemSize,T.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);yt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Nm="glTF",ea=12,Im={JSON:1313821514,BIN:5130562},Wu=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Nm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ea,r=new DataView(e,ea),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Im.JSON){let c=new Uint8Array(e,ea+o,a);this.content=n.decode(c)}else if(l===Im.BIN){let c=ea+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=ju[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=ju[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Or[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let v=d.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(d)},a,c,Yt,f)})})}},qu=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yu=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},pc=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,v=g-c,m=-2*d+3*f,p=d-f,b=1-m,x=p-f+u;for(let _=0;_!==a;_++){let T=o[v+_+a],E=o[v+_+l]*h,A=o[g+_+a],P=o[g+_]*h;r[_]=b*T+x*E+m*A+p*P}return r}},$y=new ln,Zu=class extends pc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return $y.fromArray(r).normalize().toArray(r),r}},Ln={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lm={9728:qt,9729:Ct,9984:xl,9985:Tr,9986:Ls,9987:$t},Dm={33071:ii,33648:fr,10497:Rn},wu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ju={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ky={CUBICSPLINE:void 0,LINEAR:Es,STEP:Ts},Su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ri({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:an})),i.DefaultMaterial}function Bs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Qy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function e3(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function t3(i){let e,t=i.extensions&&i.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tu(t.attributes):e=i.indices+":"+Tu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Tu(i.targets[n]);return e}function Tu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $u(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function n3(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var i3=new He,Ku=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Do(this.options.manager):this.textureLoader=new Bo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Bs(r,a,s),mi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ui.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=wu[s.type],a=Or[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new ut(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=wu[s.type],c=Or[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(d&&d!==u){let p=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(b);x||(v=new c(a,p*d,s.count*d/h),x=new _r(v,d/h),t.cache.add(b,x)),m=new yr(x,l,f%d/h,g)}else a===null?v=new c(s.count*l):v=new c(a,f,s.count*l),m=new ut(v,l,g);if(s.sparse!==void 0){let p=wu.SCALAR,b=Or[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new b(o[1],x,s.sparse.count*p),E=new c(o[2],_,s.sparse.count*l);a!==null&&(m=new ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,P=T.length;A<P;A++){let w=T[A];if(m.setX(w,E[A*l]),l>=2&&m.setY(w,E[A*l+1]),l>=3&&m.setZ(w,E[A*l+2]),l>=4&&m.setW(w,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Lm[f.magFilter]||Ct,h.minFilter=Lm[f.minFilter]||$t,h.wrapS=Dm[f.wrapS]||Rn,h.wrapT=Dm[f.wrapT]||Rn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==qt&&h.minFilter!==Ct,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Rt(v);m.needsUpdate=!0,f(m)}),t.load(Ui.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),mi(u,o),u.userData.mimeType=o.mimeType||n3(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new wr,cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Mr,cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ri}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let u=s[Je.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Le(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Yt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Dt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=en);let h=r.alphaMode||Su.OPAQUE;if(h===Su.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Su.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Zt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ze(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Zt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Zt){let u=r.emissiveFactor;a.emissive=new Le().setRGB(u[0],u[1],u[2],Yt)}return r.emissiveTexture!==void 0&&o!==Zt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Bs(s,u,r),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Um(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=t3(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Um(new Bt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Jy(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let v=h[d],m=o[d],p,b=c[d];if(m.mode===Ln.TRIANGLES||m.mode===Ln.TRIANGLE_STRIP||m.mode===Ln.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new bo(v,b):new It(v,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ln.TRIANGLE_STRIP?p.geometry=Mu(p.geometry,qo):m.mode===Ln.TRIANGLE_FAN&&(p.geometry=Mu(p.geometry,Pr));else if(m.mode===Ln.LINES)p=new So(v,b);else if(m.mode===Ln.LINE_STRIP)p=new Cs(v,b);else if(m.mode===Ln.LINE_LOOP)p=new To(v,b);else if(m.mode===Ln.POINTS)p=new Eo(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&e3(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),mi(p,r),m.extensions&&Bs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Bs(s,u[0],r),u[0];let f=new zn;r.extensions&&Bs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nt(Ft.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Di(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new He;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Mo(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],v=d.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let x=0,_=f.length;x<_;x++){let T=f[x],E=d[x],A=g[x],P=v[x],w=m[x];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let M=n._createAnimationTracks(T,E,A,P,w);if(M)for(let L=0;L<M.length;L++)p.push(M[L])}let b=new Lo(r,void 0,p);return mi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,i3)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new br:c.length>1?h=new zn:c.length===1?h=c[0]:h=new yt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),mi(h,r),r.extensions&&Bs(n,h,r),r.matrix!==void 0){let u=new He;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new zn;n.name&&(r.name=s.createUniqueName(n.name)),mi(r,n),n.extensions&&Bs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof cn||f instanceof Rt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];us[r.path]===us.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(us[r.path]){case us.weights:c=ai;break;case us.rotation:c=li;break;case us.translation:case us.scale:c=ci;break;default:switch(n.itemSize){case 1:c=ai;break;case 2:case 3:default:c=ci;break}break}let h=s.interpolation!==void 0?Ky[s.interpolation]:Es,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+us[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$u(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof li?Zu:pc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function s3(i,e,t){let n=e.attributes,s=new Gt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let h=$u(Or[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=$u(Or[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new pn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Um(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=ju[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return nt.workingColorSpace!==Yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),mi(i,e),s3(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Qy(i,e.targets,t):i})}var wn=Uint8Array,Br=Uint16Array,r3=Int32Array,Fm=new wn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Om=new wn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),o3=new wn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Bm=function(i,e){for(var t=new Br(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new r3(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},km=Bm(Fm,2),zm=km.b,a3=km.r;zm[28]=258,a3[258]=28;var Vm=Bm(Om,0),l3=Vm.b,w4=Vm.r,ef=new Br(32768);for(ot=0;ot<32768;++ot)zi=(ot&43690)>>1|(ot&21845)<<1,zi=(zi&52428)>>2|(zi&13107)<<2,zi=(zi&61680)>>4|(zi&3855)<<4,ef[ot]=((zi&65280)>>8|(zi&255)<<8)>>1;var zi,ot,na=(function(i,e,t){for(var n=i.length,s=0,r=new Br(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new Br(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new Br(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],u=o[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[ef[u]>>l]=c}else for(a=new Br(n),s=0;s<n;++s)i[s]&&(a[s]=ef[o[i[s]-1]++]>>15-i[s]);return a}),ia=new wn(288);for(ot=0;ot<144;++ot)ia[ot]=8;var ot;for(ot=144;ot<256;++ot)ia[ot]=9;var ot;for(ot=256;ot<280;++ot)ia[ot]=7;var ot;for(ot=280;ot<288;++ot)ia[ot]=8;var ot,Hm=new wn(32);for(ot=0;ot<32;++ot)Hm[ot]=5;var ot;var c3=na(ia,9,1);var h3=na(Hm,5,1),Ju=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Yn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Qu=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},u3=function(i){return(i+7)/8|0},f3=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new wn(i.subarray(e,t))};var d3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Zn=function(i,e,t){var n=new Error(e||d3[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Zn),!t)throw n;return n},p3=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new wn(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new wn(s*3));var c=function(Ie){var je=t.length;if(Ie>je){var I=new wn(Math.max(je*2,Ie));I.set(t),t=I}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,g=e.d,v=e.m,m=e.n,p=s*8;do{if(!d){h=Yn(i,u,1);var b=Yn(i,u+1,3);if(u+=3,b)if(b==1)d=c3,g=h3,v=9,m=5;else if(b==2){var E=Yn(i,u,31)+257,A=Yn(i,u+10,15)+4,P=E+Yn(i,u+5,31)+1;u+=14;for(var w=new wn(P),M=new wn(19),L=0;L<A;++L)M[o3[L]]=Yn(i,u+L*3,7);u+=A*3;for(var H=Ju(M),z=(1<<H)-1,X=na(M,H,1),L=0;L<P;){var Y=X[Yn(i,u,z)];u+=Y&15;var x=Y>>4;if(x<16)w[L++]=x;else{var G=0,K=0;for(x==16?(K=3+Yn(i,u,3),u+=2,G=w[L-1]):x==17?(K=3+Yn(i,u,7),u+=3):x==18&&(K=11+Yn(i,u,127),u+=7);K--;)w[L++]=G}}var W=w.subarray(0,E),le=w.subarray(E);v=Ju(W),m=Ju(le),d=na(W,v,1),g=na(le,m,1)}else Zn(1);else{var x=u3(u)+4,_=i[x-4]|i[x-3]<<8,T=x+_;if(T>s){l&&Zn(0);break}a&&c(f+_),t.set(i.subarray(x,T),f),e.b=f+=_,e.p=u=T*8,e.f=h;continue}if(u>p){l&&Zn(0);break}}a&&c(f+131072);for(var fe=(1<<v)-1,_e=(1<<m)-1,De=u;;De=u){var G=d[Qu(i,u)&fe],Be=G>>4;if(u+=G&15,u>p){l&&Zn(0);break}if(G||Zn(2),Be<256)t[f++]=Be;else if(Be==256){De=u,d=null;break}else{var $e=Be-254;if(Be>264){var L=Be-257,Fe=Fm[L];$e=Yn(i,u,(1<<Fe)-1)+zm[L],u+=Fe}var te=g[Qu(i,u)&_e],oe=te>>4;te||Zn(3),u+=te&15;var le=l3[oe];if(oe>3){var Fe=Om[oe];le+=Qu(i,u)&(1<<Fe)-1,u+=Fe}if(u>p){l&&Zn(0);break}a&&c(f+131072);var ge=f+$e;if(f<le){var Ue=r-le,Re=Math.min(le,ge);for(Ue+f<0&&Zn(3);f<Re;++f)t[f]=n[Ue+f]}for(;f<ge;++f)t[f]=t[f-le]}}e.l=d,e.p=De,e.b=f,e.f=h,d&&(h=1,e.m=v,e.d=g,e.n=m)}while(!h);return f!=t.length&&o?f3(t,0,f):t.subarray(0,f)};var m3=new wn(0);var g3=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Zn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},v3=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Gm(i,e){var t=g3(i);return t+8>i.length&&Zn(6,"invalid gzip data"),p3(i.subarray(t,-8),{i:2},e&&e.out||new wn(v3(i)),e&&e.dictionary)}var x3=typeof TextDecoder<"u"&&new TextDecoder,_3=0;try{x3.decode(m3,{stream:!0}),_3=1}catch{}var Wm=(i,e)=>i[0]===31&&(i[1]??e?.[0])===139;async function y3(i,e){let t=i.getReader(),n=[];try{let r=0;for(;r<2;){let{done:o,value:a}=await t.read();if(o)throw Error("\u6A21\u578B\u6570\u636E\u4E0D\u5B8C\u6574");a.length&&n.push(a),r+=a.length}}finally{t.releaseLock()}let s=i.pipeThrough(new TransformStream({start(r){for(let o of n)r.enqueue(o)}}),{signal:e});return Wm(...n)&&(s=s.pipeThrough(new DecompressionStream("gzip"),{signal:e})),new Response(s).arrayBuffer()}async function sa(i,e){let t=await fetch(i,{signal:e});if(!t.ok)throw Error("\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B "+t.status);let n;if(t.body&&typeof DecompressionStream=="function")n=await y3(t.body,e);else{n=await t.arrayBuffer();let s=new Uint8Array(n);if(Wm(s)){let r=Gm(s);n=r.byteLength===r.buffer.byteLength?r.buffer:r.slice().buffer}}if(n.byteLength<8)throw Error("\u6A21\u578B\u6570\u636E\u4E0D\u5B8C\u6574");return n}async function b3(i,e){try{return await createImageBitmap(i,{...e,colorSpaceConversion:"none"})}catch{let t=new Image,n=URL.createObjectURL(i);try{return t.src=n,await t.decode(),t}finally{URL.revokeObjectURL(n)}}}function Xm(i){let e=[],t;return i.register(n=>({name:"EmbeddedJPEG",loadTexture(s){let{json:r,textureLoader:o,sourceCache:a}=n;if(!o?.isImageBitmapLoader||!a)return;let{source:l}=r.textures[s],c=r.images?.[l];if(c?.mimeType!=="image/jpeg"||a[l])return;let h=r.bufferViews?.[c.bufferView];if(!h||h.extensions||r.buffers[h.buffer].uri)return;let u=new Rt;u.userData={...c.extras,mimeType:c.mimeType},a[l]=Promise.resolve(u);let f=n.getDependency("buffer",h.buffer).then(async d=>{let g=new Uint8Array(d,h.byteOffset||0,h.byteLength);u.image=await b3(new Blob([g],{type:c.mimeType}),o.options),u.needsUpdate=!0});e.push(f.catch(d=>{t??=d}))}})),async()=>{if(await Promise.all(e),t)throw t}}var qm="";function tf(){let i=innerWidth,e=innerHeight,t=document.getElementById("land"),n=document.getElementById("grain");if(!i||!e||qm===i+"x"+e)return;qm=i+"x"+e;let s=Math.min(2,3840/i,3840/e);t.width=i*s,t.height=e*s;let r=t.getContext("2d");r.scale(s,s);let o=r.createRadialGradient(i*.54,e*.3,0,i*.54,e*.31,Math.max(i*.8,e*.58));o.addColorStop(0,"#fffdf4"),o.addColorStop(.56,"#f5f3e866"),o.addColorStop(1,"#dcddd200"),r.fillStyle=o,r.fillRect(0,0,i,e);let a=1056;function l(){return a=Math.imul(a,22695477)+1>>>0,a/4294967296}let c=Array.from({length:8192},()=>l()-.5),h=m=>{let p=Math.floor(m),b=m-p;return c[p]+(c[p+1]-c[p])*b*b*(3-2*b)},u=["#919e9a","#969e98","#7e928b","#889187","#92896f"];for(let m=0;m<u.length;m++){let p=.3+.068*m,b=.655+.027*m,x=r.createLinearGradient(0,p*e,0,e*b);x.addColorStop(0,u[m]),x.addColorStop(1,"#edefe200"),r.fillStyle=x,r.globalAlpha=.25+m*.016,r.beginPath(),r.moveTo(-1,e*b);for(let _=-1;_<=i+1;_+=.7){let T=_/i,E=T*5.5+21+m*8.3,A=.127*h(E)+.074*h(E*2.6)+.043*h(E*6.4)+.019*h(E*17)+.009*h(E*58)+.007*h(E*119),P=p+A+(.19-.037*m)*Math.sin(Math.PI*T);i<620&&(P=.48+(P-.55)*.61),r.lineTo(_,e*P+l()*1.7)}r.lineTo(i+1,e*b),r.closePath(),r.fill()}r.globalCompositeOperation="destination-out";let f=r.createRadialGradient(.5*i,.626*e,.045*e,.5*i,.626*e,Math.min(.61*i,.7*e));if(f.addColorStop(0,"rgba(0,0,0,.88)"),f.addColorStop(1,"rgba(0,0,0,0)"),r.globalAlpha=1,r.fillStyle=f,r.fillRect(0,0,i,e),r.globalCompositeOperation="source-over",i>720){r.strokeStyle="#737a6b",r.globalAlpha=.46,r.lineWidth=1.2,r.lineCap="round";for(let[m,p,b]of[[.804,.22,6.4],[.826,.2,5],[.852,.209,4],[.863,.186,3.1]])r.save(),r.translate(i*m,e*p),r.beginPath(),r.moveTo(-b,-.27*b),r.quadraticCurveTo(-b*.24,-b*.2,0,b*.32),r.quadraticCurveTo(.28*b,-.41*b,b,-.65*b),r.stroke(),r.restore()}n.width=i,n.height=e;let d=n.getContext("2d"),g=d.createImageData(i,e),v=new Uint32Array(g.data.buffer);for(let m=0;m<v.length;m++){let p=20+Math.floor(l()*217);v[m]=3456106496|p*65793}d.putImageData(g,0,0)}var M3={alignment:"M4 4h16v16H4z M12 2v20 M6 10l2 2-2 2m12-4-2 2 2 2",draw:"M3 4h18v16H3z M6 9h12v7H6z M9 6v12M15 6v12 M6 12h12",photos:"M3 6h15v15H3z M6 3h15v15 M3 17l5-5 4 4 2-2 4 4 M14 10a1 1 0 1 1-2 0 1 1 0 0 1 2 0",listen:"M9 2v2M2 16Q4 13 4.5 8.5C5 3 13 3 13.5 8.5Q14 13 16 16Q9 14 2 16ZM9 15v3.5M9 18.5l1.5 2L9 23l-1.5-2.5Z",day:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 4V1m0 19v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",wide:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",small:"M8 3v5H3m13-5v5h5M3 16h5v5m8 0v-5h5",layers:"M2 8l10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",pins:"M16 9a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M12 13v5M6 18H3v3h18v-3h-3",rotate:"M4 10v4.5h4.5 M4 14Q1 7 12 7Q21 7 21 12Q21 18 9 17 M12 3v4m0 10v4",home:"M3 4v6h6M3.5 10A8.5 8.5 0 1 1 5 17",about:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 7h.01M11 11h1v6h1",main:"M12 2 3 7v10l9 5 9-5V7Z M3 7l9 5 9-5 M12 12v10",south:"M2 9q4 0 7-5h6q3 5 7 5L22 10H2Z M6 10v8m12-8v8M10 18v-5h4v5M3 18h18M2 21h20M12 2v2",east:"M2 9q5-1 10-6 5 5 10 6H2ZM5 9v10h14V9M3 19h18M8 12v4M12 12v4M16 12v4",top:"M2 17q8-5 10-13 3 8 10 13H2ZM12 2v3M9 17l3-12 3 12 M3 20h18",frame:"M2 4h20v3H2z M3 8l3 4h12l3-4 M5 12v9h3v-9 M16 12v9h3v-9 M8 10h8",near:"M1 4h22M3 4v3q0 3 4 3h10q4 0 4-3V4 M7 4v4m10-4v4M5 10q0 5 5 5h4q5 0 5-5M9 15v6m6-6v6M12 4v8",section:"M2 12l10-9 10 9M5 10v11m14-11v11M5 12h14M8 9h8M9 12v9m6-9v9M2 21h20"},ra=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+M3[i]+'"/></svg>';function Ym(){let i=([t,n],s=!0)=>'<button type="button" id="'+t+'" title="'+n+'" aria-label="'+n+'">'+ra(t)+(s?"<span>"+n+"</span>":"")+"</button>";document.getElementById("tools").innerHTML=[["alignment","\u5B9E\u666F\u53E0\u5408"],["draw","\u56FE\u7EB8\u5BF9\u7167"],["photos","\u56FE\u518C"],["day","\u65E5\u7167"],["listen","\u98CE\u94C3"],["wide","\u5168\u5C4F"]].map(t=>i(t,t[0]!=="wide")).join("");let e=document.getElementById("listen");e.className="interactive",e.querySelector("svg").insertAdjacentHTML("beforeend",'<path class="play" d="M18 6l6 4-6 4Z"/><path class="stop" d="M17.5 6h2v8h-2zM22 6h2v8h-2z"/>'),document.getElementById("stack").innerHTML=[["layers","\u6784\u4EF6\u5206\u5C42"],["pins","\u6784\u4EF6\u6807\u6CE8"],["rotate","\u81EA\u52A8\u65CB\u8F6C"],["home","\u6062\u590D\u5168\u666F"]].map(t=>i(t,!1)).join(""),document.querySelector("nav").innerHTML=[["main","\u5168\u666F"],["south","\u6B63\u9762"],["east","\u4FA7\u9762"],["top","\u5C4B\u9876"],["frame","\u6881\u67F1"],["near","\u6597\u6831"],["section","\u5854\u5185"]].map(([t,n])=>'<button data-preset="'+t+'">'+ra(t)+n+"</button>").join(""),document.getElementById("about").innerHTML=ra("about")+"<span>\u56FE\u5F55\u8BF4\u660E</span>",matchMedia("(pointer:coarse)").matches&&(document.getElementById("help").innerHTML="\u5355\u6307\u65CB\u8F6C<i></i>\u53CC\u6307\u7F29\u653E\u4E0E\u5E73\u79FB")}var Zm=`
  float repair=step(.69,vMapUv.y)*step(vMapUv.y,.80);
  vec3 clay=vec3(.249,.242,.231);
`,jm=`
  bool summit=vLocalPoint.y>45.;
  float repair=max(.93*vSeat,summit ? .93 : (vLocalPoint.y>37. ? .64 : 0.));
  vec3 clay=vec3(.421,.401,.361);
  float atFoot=vLocalPoint.y<13.?18.699:vLocalPoint.y<19.?16.158:
      vLocalPoint.y<28.?15.361:vLocalPoint.y<37.?14.462:13.310;
  vec2 foot=vec2(dot(vLocalPoint.xz,vec2(.38268343,.92387953))-atFoot,
                 dot(vLocalPoint.xz,vec2(.92387953,-.38268343)));
  float contact=1.-smoothstep(.76,1.50,length(foot/vec2(.119,.083)));
  // The rolls sit over the lower edge, the cover laps the upper one.
  float rise=-vMapUv.y*(summit ? 6. : 2.);
  float overlap=.28*smoothstep(.80,1.,rise)+.24*(1.-smoothstep(.27,.54,rise));
  clay*=1.-mix(overlap,.51*contact,vSeat);
`,w3=`
  float repair=vApron.x>0. ? 0. : .69;
  vec3 clay=diffuse*vec3(.456,.431,.391);
`,S3=`
  vec3 kiln=vTowerPoint;
  float firing=stain((kiln.xy+kiln.z*vec2(.50,-.76))*9.);
  float dust=stain((kiln.yz+kiln.x*vec2(.79,.51))*37.);
  float pits=stain((kiln.zx+kiln.y*vec2(.42,-.73))*138.);
  float chipped=stain((kiln.xy+kiln.z*vec2(-.63,.84))*427.);
  clay*=vec3(1.)+vec3(.41,.34,.28)*firing+.36*dust+.31*pits+.25*chipped;
  diffuseColor.rgb=mix(diffuseColor.rgb,clay,repair);
`;function $m(i){if(!i.map||!i.normalMap)return;let e=i.name==="beast"?Zm:i.name==="course"?jm:i.name==="ridge_lime44"&&i.roughnessMap&&i.metalnessMap?w3:null;if(!e)return;let t=i.onBeforeCompile;i.customProgramCacheKey=()=>"ridge-"+i.name,i.onBeforeCompile=(n,s)=>{if(t.call(i,n,s),e===Zm&&bt(n),e===jm){let r=`varying float vSeat;
`;n.vertexShader=r+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        // Only the horizontal closures have both edges at |v|=.38.
        vSeat=1.-step(.003,abs(abs(uv.y)-.38));
      `),n.fragmentShader=r+n.fragmentShader}n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",e+S3+`
#include <color_fragment>`).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.84+.09*pits+.07*dust,repair);
      `).replace("#include <normal_fragment_maps>",`
        // A shallow irregularity in tower space, independent of the
        // atlas tangents at the seam. Mip filtering damps it with distance.
        vec3 firedNormal=normalize(normal+mat3(viewMatrix)*vec3(pits,chipped,dust)*.112);
        #include <normal_fragment_maps>
        normal=normalize(mix(normal,firedNormal,repair));
      `)}}function nf(){let t=new Uint8ClampedArray(2097152),n=32887;function s(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}for(let o=0;o<t.length;o+=4)t[o]=t[o+1]=128;function r(o,a,l,c,h){for(let u=0;u<a;u++){let f=s()*1024|0,d=l*(.18+.82*s())|0,g=c*(.25+.75*s()),v=(s()-.5)*.037,m=h*(o===2?.65+.35*s():2*s()-1),p=s()*512,b=.65;for(let x=0;x<d;x++){let _=f+x&1023,T=x/d;p+=v+.19*(s()-.5),b=.91*b+.09*s();let E=g*(.22+b)*4*T*(1-T);for(let A=Math.floor(p-E);A<=p+E+1;A++){let P=((A&511)*1024+_<<2)+o,w=Math.min(1,Math.max(0,E+.5-Math.abs(A-p))/(o===1?1+E*.73:1));t[P]+=m*w*(.71+.29*s())}}}}r(1,210,340,17,106),r(1,1200,145,4,83),r(0,3600,208,1.65,156),r(0,7600,35,1.25,118),r(2,26,548,3.05,255),r(2,101,158,1.43,230);for(let o=0;o<t.length;o+=4){let a=o-4096&t.length-1,l=o+4*1024&t.length-1;t[o+3]=128+(t[a]-t[l])*.33+(t[l+2]-t[a+2])*.48}return{pixels:new Uint8Array(t.buffer),w:1024,h:512}}function sf({pixels:i,w:e,h:t}){let n=new Wn(i,e,t);return n.wrapS=n.wrapT=Rn,n.minFilter=$t,n.magFilter=Ct,n.anisotropy=4,n.generateMipmaps=!0,n.needsUpdate=!0,{value:n}}var oa;async function Qm(){if(oa)return;let i,e;try{let t=`const result=(${nf})();postMessage(result,[result.pixels.buffer])`;e=URL.createObjectURL(new Blob([t],{type:"text/javascript"})),i=new Worker(e);let n=await new Promise((s,r)=>{i.onmessage=o=>s(o.data),i.onerror=i.onmessageerror=r});oa??=sf(n)}catch{oa??=sf(nf())}finally{i?.terminate(),e&&URL.revokeObjectURL(e)}}var Km=`varying vec4 vSeason;
`;function T3(i){return`
    #include <uv_vertex>
    vec2 axis=vec2(0.,1.);
    #ifdef USE_INSTANCING
      axis=instanceMatrix[2].xz;
    #endif
    vec2 shift=fract(mat2(4.37,1.84,-.33,2.71)*(axis-vec2(0.,1.)));
    float sideGrain=${i==="puzuo"?"1.-step(.75,uv.y)":i==="balustrade"?"1.-step(1940.,2304.*uv.y)":"1."};
    vec2 offsetWood=${i==="porch"?"vec2(0.,shift.y)":i==="puzuo"||i==="balustrade"?"vec2(shift.x*sideGrain,0.)":"shift"};
    vMapUv+=offsetWood;
    #ifdef USE_NORMALMAP
      vNormalMapUv+=offsetWood;
    #endif
    #ifdef USE_ROUGHNESSMAP
      vRoughnessMapUv+=offsetWood;
    #endif
    #ifdef USE_METALNESSMAP
      vMetalnessMapUv+=offsetWood;
    #endif
    // U runs along each member. Subtract distance along the tangent
    // to recover the member's UV origin, independent of vertex order.
    vec2 metres=uv*repeatMetres;
    float origin=metres.x;
    #ifdef USE_TANGENT
      origin-=dot(position,tangent.xyz);
    #endif
    float stock=sin(4.81*origin+dot(axis,vec2(13.23,5.17)));
    vSeason=vec4(metres+shift*3.71,stock,sideGrain);
  `}var Jm=`
  float silver=smoothstep(.08,.51,loss);
  vec3 patina=mix(vec3(1.07,.987,.91),vec3(.91,1.05,1.13),silver);
  diffuseColor.rgb*=mix(patina,vec3(.86,.84,.82),1.-vSeason.w);
  // Dust in the grain breaks up the long bright stripes on the cheeks.
  float dust=smoothstep(.14,.64,loss+.12*pit);
  diffuseColor.rgb*=1.+.32*dust+.18*pit+.11*scuff;
`,e0=`
  float silver=smoothstep(.22,.55,loss+.16*pit);
  float lightnessWood=dot(diffuseColor.rgb,vec3(.30,.55,.15));
  vec3 undercoat=lightnessWood*vec3(1.56,1.35,1.14);
  diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.015,.951,.96),undercoat,.68*silver);
  diffuseColor.rgb*=1.+.17*pit+.22*smoothstep(.51,.84,loss+.42*pit);
`,E3=`
  float silver=smoothstep(-.09,.38,loss+.46*bare-.27+.11*east);
  // Sheltered paint ends unevenly where the post enters the architrave.
  float neck=smoothstep(3.55,3.64,h-.14*loss-.095*flakes-.10*vSeason.z);
  float exposedLight=dot(diffuseColor.rgb,vec3(.26,.59,.15));
  diffuseColor.rgb=mix(diffuseColor.rgb,exposedLight*vec3(1.55,1.41,1.27),
    silver*(1.-neck)*(.76-.31*base));
  diffuseColor.rgb*=mix(vec3(1.),vec3(.56,.48,.49),neck);
`,A3=`
  float crown=1.-smoothstep(.006,.055,abs(vRail.y));
  float lipWear=1.-smoothstep(.002,.021,abs(vRail.y-.44));
  loss+=.46*max(crown,lipWear)*vSeason.w;
  ${e0}
`,t0=new Map([["wood",[Jm,".25"]],["puzuo",[Jm,".25"]],["balustrade",[A3,".25"]],["red",[e0,"(.29+.25*silver)"]],["porch",[E3,".71"]]]);function C3(i){let[e,t]=t0.get(i);return`
    #include <color_fragment>
    vec2 board=vSeason.xy;
    float stock=vSeason.z;
    // The original scan and wear mask have different periods. Broad
    // exposure crosses adjacent boards, while splits follow the local U.
    vec2 site=vec2(vTowerPoint.x+.74*vTowerPoint.z,vLocalPoint.y);
    float bloom=stain(site*vec2(1.31,1.77));
    float flank=stain(board*vec2(1.52,12.5));
    float scuff=stain(board*vec2(27.,74.));
    float pit=stain(board*vec2(114.,182.)+site);
    float agePatch=stain(board*vec2(5.4,10.8)+site);
    vec4 grainAge=texture2D(seasoning,board/vec2(1.87,.739));
    float threads=grainAge.r-.502;
    float loss=.86*(grainAge.g-.502)+.42*flank+.58*bloom+.29*scuff+.16*stock+.18*threads+.64*agePatch;
    ${e}
    float checkWood=min(1.,grainAge.b*(.94+.70*pit+.48*scuff))*vSeason.w;
    float threadWood=(threads*${t}+.15*scuff)*vSeason.w;
    diffuseColor.rgb*=max(.33,1.+.15*stock+.29*bloom+.14*flank+.21*agePatch+threadWood);
    diffuseColor.rgb*=1.-.79*checkWood;
  `}function n0(i){let{surface:e,nominalRepeatMetres:t}=i.userData;if(!i.map||e!=="end"&&!t0.has(e))return;e==="puzuo"&&i.normalScale.multiplyScalar(.66),e==="balustrade"&&i.normalScale.multiplyScalar(.8);let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.customProgramCacheKey=()=>s+"-season-"+e,i.onBeforeCompile=function(r,o){if(n.call(this,r,o),r.uniforms.firingField||bt(r),e==="end"){r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        diffuseColor.rgb*=1.+.48*stain(3.9*vTowerPoint.xz+vLocalPoint.y);
      `);return}r.uniforms.repeatMetres={value:t},oa??=sf(nf()),r.uniforms.seasoning=oa,r.vertexShader=`uniform vec2 repeatMetres;
`+Km+r.vertexShader.replace("#include <uv_vertex>",T3(e)),e==="puzuo"&&(r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float intact=smoothstep(.052,.245,sampledDiffuseColor.g);
      vec3 wornWood=mix(sampledDiffuseColor.rgb,vec3(.375,.289,.211),.34+.36*intact);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*wornWood,vSeason.w);
    `)),r.fragmentShader=`uniform sampler2D seasoning;
`+Km+r.fragmentShader.replace("#include <color_fragment>",C3(e)).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+.09*silver+.17*checkWood-.035*stock,.46,1.);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        #ifdef USE_NORMALMAP_TANGENTSPACE
          normal=normalize(normal+tbn[1]*((grainAge.a-.502)*.44*vSeason.w));
        #endif
      `)}}function i0(i){if(!(!i.map||!i.normalMap||!i.vertexColors)){if(i.name==="stone_rock6"){i.customProgramCacheKey=()=>"dado-coping",i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <color_vertex>",`
        #include <color_vertex>
        if(abs(position.z-12.759)<.003&&position.y>4.37&&position.y<4.46)
          vColor.rgb*=vec3(.35,.30,.28);
      `)};return}i.name!=="stone2_brick19"||!i.roughnessMap||!i.metalnessMap||(i.customProgramCacheKey=()=>"brick-skirt",i.onBeforeCompile=e=>{bt(e);let t=`varying vec2 vSkirt;
`;e.vertexShader=t+e.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vSkirt=vec2(0.);
      if(position.z>12.73&&normal.z>.99){
        float gate=step(12.70,-vTowerPoint.z);
        vSkirt=vec2(1.,gate);
        vec2 brick=vec2(position.x/mix(1.56,2.32,gate),
          (4.375-position.y)*mix(7.,4.,gate)/(.74*14.));
        vMapUv=brick;
        vNormalMapUv=brick;
        vRoughnessMapUv=brick;
        vMetalnessMapUv=brick;
      }
    `),e.fragmentShader=t+e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      if(vSkirt.x>.5){
        float gate=vSkirt.y;
        float h=vLocalPoint.y-3.635;
        vec2 p=vec2(vLocalPoint.x,h);
        float flake=stain(p*26.+vTowerPoint.xz);
        float salts=mottling(p*vec2(1.32,4.3)+vTowerPoint.xz*.3);
        float dry=smoothstep(.02,.31,h+.095*salts+.047*flake);
        vec2 grid=vMapUv*vec2(4.,14.);
        vec2 fw=fwidth(grid);
        grid+=vec2(.049,.115)*flake+.045*salts;
        grid.x+=.5*mod(floor(grid.y),2.);
        vec2 seam=abs(fract(grid+.5)-.5);
        vec2 fade=1.-smoothstep(vec2(.08),vec2(.55),fw);
        vec2 joint=(1.-smoothstep(vec2(.009,.03),vec2(.054,.135),seam))*fade;
        float mortar=gate*max(joint.x,joint.y);
        vec3 clay=diffuseColor.rgb*vec3(2.23,1.97,1.77);
        clay*=1.+.20*gate+.40*salts+.16*flake;
        clay+=vec3(.036,.030,.025)*smoothstep(-.06,.50,salts+.35*flake)*dry;
        clay=mix(clay,vec3(.106,.058,.048)*(1.+.45*salts),mortar*(.74+.32*flake));
        // Dark recesses at the foot of the north wall, visible in both
        // north and oblique views. Fade below a couple of screen pixels.
        vec2 d=abs(vec2(abs(p.x)-3.82,h-.093))-vec2(.12,.086);
        float edge=max(d.x,d.y)+flake*.016;
        float pixel=max(fwidth(p.x),fwidth(h));
        float vent=(1.-smoothstep(-.01,.012+pixel,edge))*gate*(1.-smoothstep(.06,.16,pixel));
        diffuseColor.rgb=clay*mix(.67,1.,dry)*(1.-.92*vent);
      }
    `)})}}var s0="getDirectionalLightInfo( directionalLight, directLight );",R3=We.lights_fragment_begin.replace(s0,`
  ${s0}
  #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
    directLight.color *= access;
  #endif
`);function rf(i){i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_begin>",R3).replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      reflectedLight.indirectDiffuse*=access;
      reflectedLight.indirectSpecular*=access;
    `)}function P3(i){i.customProgramCacheKey=()=>"porch-plaster",i.onBeforeCompile=e=>{bt(e),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 p=vLocalPoint;
      vec2 q=vec2(vTowerPoint.x+.63*vTowerPoint.z,p.y);
      float exposed=smoothstep(11.68,12.13,p.z);
      float portal=smoothstep(12.74,13.10,p.z);
      float depth=1.-smoothstep(4.82,7.87,p.y);
      float toDado=p.y-mix(4.455,3.635,portal);
      float lime=mottling(q*vec2(1.01,1.73));
      float grain=stain(q*93.);
      float flake=mottling(q*vec2(23.,16.));
      float rain=stain(q*vec2(12.,.85)+.024*flake);
      float powder=1.-smoothstep(-.02,.46,toDado+.20*lime+.072*flake);
      float chips=smoothstep(.46,.77,flake+.19*grain+.32*powder);
      float streak=smoothstep(.29,.59,rain+.12*flake-.21*lime);
      // The original UV axes rotate at the gate and on the return.
      // Preserve the fine plaster and suppress its grid-sized colour drift.
      vec3 old=sampledDiffuseColor.rgb;
      vec3 broad=textureLod(map,vMapUv,max(0.,log2(float(textureSize(map,0).x)/18.))).rgb;
      vec3 paint=mix(old,vec3(.61,.552,.455)+old-broad,.87);
      paint*=vec3(1.,.94,1.02)*(1.+.135*lime+.055*flake+.04*grain);
      paint+=vec3(.029,.046,.055)*(powder+.43*streak);
      paint+=vec3(.08,.19,.22)*chips*(.25+powder);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*paint,exposed);
      float foot=mix(.59,1.,smoothstep(.0,.075,toDado));
      vec3 access=mix(vec3(1.),foot*mix(vec3(.36,.32,.38),vec3(1.02,1.,.98),depth),exposed);
    `),rf(e)}}var I3=new Set(["post_red61","red_red62","cedar_wood63","timber_wood64","edge_wood65","postlit_red66"]);function L3(i){let e=i.name==="edge_wood65";i.customProgramCacheKey=()=>"window-wood",i.onBeforeCompile=t=>{let n=`varying vec3 vReveal;
varying vec2 vEnds;
`;t.vertexShader=n+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 level=position.y<24.?vec4(19.37,20.493,20.70,11.16)
        :position.y<32.?vec4(28.17,29.275,29.48,10.73)
        :position.y<41.?vec4(36.91,37.991,38.20,10.25)
        :vec4(44.738,45.746,45.941,9.71);
      float recess=level.w-position.z;
      // A full-height vertical bar has a joint at BOTH ends. Interpolate
      // their distances separately so the middle still receives skylight.
      vEnds=vec2(position.y-level.x,level.y-position.y);
      // Top surfaces collect light. Sides turn away from the opening.
      float sky=.65+.35*max(normal.z,0.)+.51*max(normal.y,0.);
      vReveal=vec3(sky,recess,level.z-position.y);
    `),t.uniforms.isLattice={value:e},t.fragmentShader=`uniform bool isLattice;
`+n+t.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float ends=min(vEnds.x,vEnds.y);
      float lintel=mix(.48,1.,smoothstep(-.01,.44,vReveal.z));
      float reveal=mix(1.,.48,smoothstep(.02,.29,vReveal.y));
      float entry=vReveal.x*reveal*lintel;
      if(isLattice){
        entry*=mix(.54,1.,smoothstep(-.01,.058,ends));
        diffuseColor.rgb*=vec3(1.12,1.048,.947);
      }else{
        entry*=mix(.75,1.,smoothstep(-.03,.095,-ends));
      }
      vec3 access=vec3(entry);
    `),rf(t)}}function D3(i){i.customProgramCacheKey=()=>"porch-posts",i.onBeforeCompile=e=>{bt(e),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float h=vLocalPoint.y-3.635;
      vec2 outward=normalize(vTowerPoint.xz);
      float east=smoothstep(.43,.97,outward.x);
      float front=smoothstep(14.97,15.30,vLocalPoint.z);
      // Use the original circumferential coordinate for fine vertical grain.
      // The larger flaked patches run continuously round the back of the post.
      vec2 q=vec2(dot(vTowerPoint.xz,vec2(.64,1.)),h);
      float flakes=mottling(q*vec2(13.,3.4));
      float streak=stain(vec2(vMapUv.y*134.,h*1.25));
      float fine=stain(vec2(vMapUv.y*429.,h*7.4));
      float age=.20*front+.57*east+.23*flakes+.17*streak+.07*fine;
      float bare=smoothstep(.25,.72,age);
      float base=1.-smoothstep(.02,.39,h+.13*flakes+.10*streak);
      vec3 paint=diffuseColor.rgb*vec3(.88,.94,1.);
      float lightness=dot(paint,vec3(.26,.59,.15));
      vec3 faded=(.84*lightness+.085)*vec3(1.24,1.,.85);
      diffuseColor.rgb=mix(paint,faded,bare)*(.98+.17*streak+.11*fine+.10*flakes);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.69,.73),base);
      float head=smoothstep(3.49,4.21,h);
      vec3 access=vec3((1.-.51*head)*(1.-.53*exp(-max(h,0.)*18.)));
    `),rf(e)}}function r0(i){i.map&&(i.name==="wall"&&i.userData.surface==="render"?P3(i):i.userData.surface==="porch"?D3(i):I3.has(i.name)&&L3(i))}var o0=`
  vec2 limits=p.y<13.?vec2(11.730,18.012):p.y<19.?vec2(11.369,15.673):
      p.y<28.?vec2(10.883,14.899):p.y<37.?vec2(10.378,14.015):
      p.y<45.?vec2(9.832,13.188):vec2(1.332,12.548);
  float run=p.z-limits.x;
  float toLip=limits.y-p.z;
`;function U3(i,e){i.customProgramCacheKey=()=>"roof-tiles",i.onBeforeCompile=t=>{t.uniforms.tileBase={value:e?[.325,.322,.305]:[.22,.221,.214]},t.uniforms.tileGain={value:e?[1.045,.78]:[.95,1.32]},bt(t);let n=`varying vec3 vAcross;
`;t.vertexShader=n+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 axis=vec3(1.,0.,0.);
      #ifdef USE_INSTANCING
        axis=mat3(instanceMatrix)*axis;
      #endif
      vAcross=normalize(normalMatrix*axis);
    `),t.fragmentShader=n+`uniform vec3 tileBase;
uniform vec2 tileGain;
`+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 p=vLocalPoint;
      ${o0}
      vec2 q=vTowerPoint.xz;
      // The centreline of a run is parallel to local Z. A radial seed
      // would bend the stains towards the hips on the long upper slope.
      vec2 bay=vec2(dot(q,p.xz),dot(q,vec2(p.z,-p.x)))/dot(p.xz,p.xz);
      float slopeSeed=dot(bay,vec2(5.8,7.1))+limits.x*6.;
      float patina=mottling(q*.70+limits.x);
      float rain=stain(vec2(p.x*2.6,run*.30+slopeSeed));
      float runoff=stain(vec2(p.x*9.15,run*.29+slopeSeed));
      float wear=.42*patina+.42*rain+.23*runoff;
      // A broad darker rain band is visible above the lip of the
      // porch roof, particularly on the west and north photographs.
      float apron=1.-smoothstep(.7,2.45,toLip+.54*rain+.44*patina);
      float damp=apron*(p.y<13. ? .24 : .093);
      float waterline=1.-smoothstep(.04,.95,toLip+.26*patina);
      float root=1.-smoothstep(.0,.84,run+.22*rain);
      // Divide out perspective before taking derivatives. This footprint
      // stays continuous from the crown to the steep sides of a roll.
      float pixel=abs(dFdx(vViewPosition.x*gl_FragCoord.w))/gl_FragCoord.w;
      vec3 eye=isOrthographic ? vec3(0.,0.,1.) : normalize(vViewPosition);
      float lateral=dot(eye,vAcross);
      float footprint=pixel*inversesqrt(max(.035,1.-lateral*lateral));
      float farView=smoothstep(.039,.115,footprint);
      float lod=log2(float(textureSize(map,0).x)/38.);
      vec3 tileTone=textureLod(map,vMapUv,max(0.,lod)).rgb;
      vec3 meanTile=tileBase;
      vec3 residual=sampledDiffuseColor.rgb-tileTone;
      vec3 clay=mix(sampledDiffuseColor.rgb,meanTile+residual,.65);
      clay=mix(clay,meanTile,.54*farView);
      clay*=vec3(1.058,1.054,1.018)+vec3(1.06,.99,.82)*wear;
      clay*=1.-.085*waterline-.09*root-damp;
      clay*=1.+.11*(1.-smoothstep(.45,1.72,run+.19*rain));
      float crest=smoothstep(.04,.58,run)*(1.-smoothstep(.02,.17,toLip));
      clay*=1.+.32*crest;
      // At less than three samples per tile the roll and valley converge
      // towards a common value rather than becoming alternating bright dots.
      clay*=mix(tileGain.x,tileGain.y,farView);
      // Storeys one to four: the lit rolls separate from the channels
      // in both the aerial and the south plate. Suppress the contrast
      // when the projected width falls below three samples per tile.
      if(p.y>13.&&p.y<45.){
        float relief=tileGain.x>1. ? .18 : -.044;
        clay*=1.+relief*(1.-farView)*smoothstep(.07,.30,toLip);
      }
      // Pale bedding laps over the first short run at the spire. Allow
      // the rows to show through further down the slope as the lime thins.
      if(p.y>51.8){
        float bedding=1.-smoothstep(.86,1.45,run+.15*rain+.17*patina);
        clay=mix(clay,vec3(.434,.427,.408)*(1.+.36*wear-.14*root)+.25*residual,bedding*.90);
      }
      diffuseColor.rgb=diffuse*max(vec3(.025),clay);
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.10*patina-.074*waterline+.07*farView,.68,1.);
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      float across=dot(normal,vAcross);
      normal=normalize(normal-vAcross*(across*.80*farView));
    `)}}function N3(i){i.customProgramCacheKey=()=>"roof-mortar",i.onBeforeCompile=e=>{bt(e);let t=`varying vec3 vApron;
`;e.fragmentShader=t+e.fragmentShader,e.vertexShader=t+e.vertexShader.replace("#include <uv_vertex>",`
      vApron=vec3(0.);
      #include <uv_vertex>
      // Select just the octagonal flashing, excluding the diagonal bed.
      // Model ordinates in metres. Groove densities are photo estimates.
      if(abs(normal.x)<.001 && normal.y>=-.001 && normal.z>=-.001){
        float y=position.y;
        vec4 band=y<13.?vec4(11.894,12.180, 5.,.205):
                  y<19.?vec4(15.720,16.430,12.,.280):
                  y<28.?vec4(24.392,25.220,16.,.292):
                  y<37.?vec4(32.950,33.910,17.,.324):
                        vec4(41.265,42.115,10.,.370);
        vApron=vec3(band.w,(y-band.x)/(band.y-band.x),band.z);
        vec2 face=vec2(position.x/1.56,(position.z-y)/1.17);
        vMapUv=face;
        vNormalMapUv=face;
        vRoughnessMapUv=face;
        vMetalnessMapUv=face;
      }
    `).replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      if(vApron.x>0.){
        // Round the cove without tilting its horizontal top.
        if(normal.z>.5){
          float fall=.14+.42*(1.-smoothstep(0.,.84,vApron.y));
          if(position.y<13.)fall*=1.5;
          objectNormal=normalize(vec3(0.,fall,1.));
        }
        #ifdef USE_TANGENT
          objectTangent=vec3(1.,0.,0.);
        #endif
      }
    `),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 p=vLocalPoint;
      ${o0}
      vec2 q=vTowerPoint.xz+p.y*vec2(.63,-.77);
      float ash=mottling(q*1.9);
      float chalk=stain(q*16.7);
      float drip=stain(vec2(p.x*11.34,p.y*1.3+dot(q,vec2(.16,.23))));
      float wash=1.-smoothstep(.0,.52,run);
      diffuseColor.rgb*=vec3(1.04,1.05,1.06)*(1.+.21*ash+.14*chalk+.20*wash*drip);
    `).replace("#include <color_fragment>",`
      #include <color_fragment>
      float h=vApron.y;
      float row=h*vApron.z+.055*ash+.035*chalk;
      float grooves=1.-smoothstep(.18,.61,fwidth(row));
      float relief=0.;
      if(vApron.x>0.){
        // The vertex occlusion has a hard step partway up each band.
        // Keep fine colour variation and recreate contact at the edges.
        float joint=abs(abs(p.x)-.41421356*p.z);
        float heel=1.-smoothstep(.06,.36,joint);
        float toe=1.-smoothstep(-.03,.16,h+.04*chalk);
        float head=smoothstep(.79,1.,h);
        float shade=(1.-.18*toe-.19*head)*(1.-.24*heel);
        float phase=fract(row+.5)-.5;
        float cut=1.-smoothstep(.015,.119,abs(phase));
        float lip=1.-smoothstep(.01,.130,abs(phase+.134));
        float line=abs(fract(p.x*.94+.008*ash+.006*drip+.5)-.5);
        float seam=1.-smoothstep(.001,.009,line);
        grooves*=smoothstep(0.,.06,h)*(1.-smoothstep(.93,1.,h));
        relief=grooves*(lip-cut)*.17;
        vec3 grain=sampledDiffuseColor.rgb-vec3(.52,.48,.41);
        vec3 base=vApron.x*vec3(1.012,1.,.958)+.32*grain;
        base*=1.+.19*ash+.12*chalk+.18*drip;
        base*=1.+grooves*(.13*lip-.23*cut-.13*seam);
        diffuseColor.rgb=shade*mix(diffuseColor.rgb,base,.92);
      }
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      normal=normalize(normal+mat3(viewMatrix)*vec3(0.,relief,0.));
    `)}}function F3(i){i.customProgramCacheKey=()=>"hip-courses",i.onBeforeCompile=e=>{bt(e),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 q=vTowerPoint.xz+vTowerPoint.y*vec2(.37,-.49);
      float worn=mottling(q*4.);
      float deposit=stain(q*37.);
      float span=vMapUv.y*6.+.035*deposit;
      float detail=1.-smoothstep(.20,.62,fwidth(span));
      float joint=fract(span+.5)-.5;
      float hollow=1.-smoothstep(.018,.155,abs(joint));
      float rim=1.-smoothstep(.015,.14,abs(joint+.165));
      diffuseColor.rgb*=vec3(1.035,1.012,.958)
        *(1.+.30*worn+.16*deposit+detail*(.11*rim-.31*hollow));
    `)}}function a0(i){if(!i.map||!i.normalMap)return;let e=i.userData.surface;i.name==="course"&&F3(i),(e==="roll"||e==="pan")&&U3(i,e==="roll"),i.name==="ridge_lime44"&&i.roughnessMap&&i.metalnessMap&&N3(i)}var l0=`varying vec4 vRail;
varying vec2 vRailEnds;
`;function c0(i){i.userData.surface!=="balustrade"||!i.map||(i.customProgramCacheKey=()=>"balustrade-joints",i.onBeforeCompile=e=>{e.vertexShader=l0+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 course = position.y<23. ? vec4(19.405,2.135,5.14453,18.375)
        : position.y<32. ? vec4(28.148,1.9475,4.98506,27.128)
        : position.y<40. ? vec4(36.879,1.8975,4.76139,35.869)
        : vec4(44.690,1.851,4.51079,43.690);
      vRail=vec4(position.x,course.x-position.y,position.y-course.w,course.y);
      vRailEnds=vec2(course.z,uv.y*2304.);
    `),e.fragmentShader=l0+e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float woodBand=vRailEnds.y;
      // Distinguish the sun-bleached rim from the darker projecting end grain.
      if(vRail.z<0. && woodBand>=1584.){
        float endCut=smoothstep(1910.,1960.,woodBand);
        float grain=dot(diffuseColor.rgb,vec3(.28,.57,.15));
        vec3 seasoned=(grain+.04)*vec3(1.24,1.0,.79);
        diffuseColor.rgb=mix(diffuseColor.rgb,seasoned,.59);
        diffuseColor.rgb*=mix(1.07,.79,endCut);
      }else{
        diffuseColor.rgb*=vec3(.96,1.09,1.17);
      }
    `).replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      float x=abs(vRail.x), below=vRail.y, above=vRail.z;
      float shortPost=min(x,abs(x-vRail.w));
      float corner=vRailEnds.x-x;
      float contact=1.;
      if(woodBand<480.) {
        // Screens sit behind the uprights and between the two face rails.
        float lateral=min(shortPost-.095,corner-.110);
        float vertical=min(below-.557,above-.105);
        contact*=mix(.51,1.,smoothstep(-.005,.048,lateral));
        contact*=mix(.62,1.,smoothstep(-.003,.033,vertical));
      } else if(woodBand<928.) {
        float rest=1.-smoothstep(.071,.135,shortPost);
        contact*=1.-.42*rest*smoothstep(.057,.116,below);
        contact*=mix(.48,1.,smoothstep(.10,.161,corner));
      } else if(woodBand<1232.) {
        float root=1.-smoothstep(.088,.150,shortPost);
        contact*=1.-.33*root*(1.-smoothstep(.0,.048,abs(below-.445)));
        contact*=mix(.55,1.,smoothstep(.10,.15,corner));
        if(below<.211)contact*=mix(.64,1.,smoothstep(.105,.17,below));
      } else if(woodBand<1584. && corner>.18) {
        float gap=below<.445?min(below-.185,.354-below):min(below-.557,above-.105);
        contact*=mix(.50,1.,smoothstep(-.003,.032,gap));
      } else if(woodBand>=1584. && above<0.) {
        float joint=1.-smoothstep(.0,.043,abs(above+.12));
        float block=1.-smoothstep(.088,.166,shortPost);
        contact*=1.-.37*joint;
        contact*=1.-.25*block*(1.-smoothstep(1855.,1970.,woodBand));
        contact*=mix(.61,1.,smoothstep(.0,.055,corner));
      }
      reflectedLight.indirectDiffuse*=contact;
      reflectedLight.indirectSpecular*=contact;
    `)})}var h0={value:1};function u0(i,e){h0.value=i?Math.exp(-10*e):0}var O3=`
  uniform float porchContact;
  uniform float courtExposure;
  uniform float seatContact;
  float rectangleGap(vec2 delta,vec2 halfExtent){
    return length(max(abs(delta)-halfExtent,0.));
  }
  float apronGap(vec2 q){
    vec2 a=abs(q);
    float d=max(max(a.x,a.y),.70710678*(a.x+a.y))-17.62;
    // Raised landings and the pairs of stairs on their flanks.
    d=min(d,rectangleGap(q-vec2(0.,20.81),vec2(4.66,3.19)));
    d=min(d,rectangleGap(a-vec2(20.385,0.),vec2(2.765,3.70)));
    d=min(d,rectangleGap(vec2(a.x,q.y)-vec2(5.773,19.235),vec2(1.115,1.59)));
    d=min(d,rectangleGap(a-vec2(18.987,5.054),vec2(1.338,1.353)));
    d=min(d,rectangleGap(q-vec2(.009,24.34),vec2(.814,.25)));
    return max(d,0.);
  }
  float tabletGap(vec2 q){
    vec2 lhs=q-vec2(-4.54,13.419);
    float d=rectangleGap(lhs,vec2(.91,.223));
    d=min(d,rectangleGap(q-vec2(4.,13.4),vec2(.858,.242)));
    vec2 se=.70710678*vec2(q.x-q.y,q.x+q.y);
    return min(d,rectangleGap(se-vec2(0.,13.382),vec2(.417,.23)));
  }
  float porchGap(vec2 p,vec2 q){
    vec2 s=vec2(abs(p.x),p.y);
    float d=min(length(s-vec2(2.24,15.065))-.415,
                length(s-vec2(6.24,15.065))-.461);
    // The north and south doorways interrupt the wall on its brick foot.
    float across=abs(q.x);
    float openBay=step(10.,abs(q.y))*max(0.,1.91-across);
    d=min(d,length(vec2(openBay,abs(p.y-12.74))));
    d=min(d,rectangleGap(vec2(across,q.y)-vec2(2.16,13.79),vec2(.438,1.63)));
    d=min(d,rectangleGap(q-vec2(0.,15.18),vec2(1.91,.125)));
    return max(d,0.);
  }
  float contactFalloff(float d){
    return .45*exp(-d*24.)+.28*exp(-d*4.8)+.084*exp(-d*1.32);
  }
`,B3=`
  vec3 point=vLocalPoint;
  vec2 planPoint=vTowerPoint.xz;
  float dust=mottling(planPoint*1.21);
  float nearFoot=0.;
  float shelter=1.;
  if(point.y>3.6){
    float abutment=porchGap(point.xz,planPoint);
    nearFoot=max(contactFalloff(abutment)*porchContact,contactFalloff(tabletGap(planPoint)));
    // Protect the darkening in the gallery from the hard moving sun edge.
    shelter-=.46*porchContact*smoothstep(9.,12.45,point.z)*(1.-smoothstep(12.50,16.86,point.z));
    // Each paving wedge has its apothem along local Z. Attenuate the
    // courtyard reflection continuously across the doors into the hall.
    shelter*=1.-.924*courtExposure*porchContact*(1.-smoothstep(7.65,14.8,point.z));
    // The base of the octagonal lotus throne is 2.91 m from the axis.
    // Never leave a shadow behind when isolating the murals or the dais.
    if(seatContact>.5&&point.z<6.)
      nearFoot=max(nearFoot,porchContact*contactFalloff(max(0.,point.z-2.91)));
  }else if(point.y<2.){
    nearFoot=contactFalloff(apronGap(planPoint));
  }else{
    nearFoot=.75*contactFalloff(max(0.,point.z-17.62));
  }
  float soil=clamp((1.+.6*dust)*nearFoot,0.,.88);
  diffuseColor.rgb*=vec3(.968,.968,.962)*(1.+.225*dust-.30*soil);
  float stoneSky=shelter*(1.-nearFoot);
`,k3=`
  vec3 p=vTowerPoint;
  float along=p.x+.71*p.z;
  float cloud=mottling(vec2(along*.83,p.y*1.35));
  float streak=stain(vec2(along*8.37,p.y*.94));
  float gritLine=stain(vec2(along*35.,p.y*23.));
  float rise=p.y-step(1.64865,p.y)*1.64866;
  float damp=1.-smoothstep(.02,.39,rise+.13*cloud+.066*streak+.033*gritLine);
  float salt=1.-smoothstep(.0,.105,abs(rise-.265+.16*cloud+.042*streak));
  diffuseColor.rgb*=vec3(.885,.898,.918)*(1.+.20*cloud+.10*streak+.06*salt)
    *mix(vec3(1.),vec3(.69,.71,.75),damp);
  float stoneSky=1.-.43*exp(-max(0.,rise)*15.)-.135*damp;
`;function f0(i,e){bt(i),e&&Object.assign(i.uniforms,{porchContact:h0,courtExposure:su,seatContact:ru}),i.fragmentShader=(e?O3:"")+i.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    ${e?B3:k3}
  `).replace("#include <lights_fragment_end>",`
    #include <lights_fragment_end>
    reflectedLight.indirectDiffuse*=stoneSky;
    reflectedLight.indirectSpecular*=stoneSky;
  `)}function z3(i){i.customProgramCacheKey=()=>"stair-stone",i.onBeforeCompile=e=>{bt(e),e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 p=vLocalPoint;
      bool south=vTowerPoint.z>16.;
      bool lower=abs(p.x)>7.45;
      vec2 pitch=lower?vec2(.3481,.164866):south?vec2(.215,.172634):vec2(.264,.159134);
      float halfWidth=lower?1.58:south?1.40:1.145;
      float across=lower?abs(p.x)-9.355:p.z-(south?19.235:18.99);
      float run=lower?23.373-p.z:(south?6.830:6.360)-abs(p.x);
      vec2 at=vec2(run,p.y-(lower?0.:1.64866));
      float k=clamp(floor(at.x/pitch.x+.5),0.,9.);
      float edge=halfWidth-abs(across);
      float stepMask=smoothstep(-.004,.005,edge)*step(-.015,run)*step(run,10.*pitch.x);
      float joint=length(at-pitch*k);
      float recess=exp(-joint*21.)+.55*exp(-max(edge,0.)*12.);
      vec2 q=vTowerPoint.xz+p.y*vec2(-.64,.58);
      float stainBand=stain(q*5.6)+.56*stain(q*39.);
      float path=1.-smoothstep(.16,.85,abs(across/halfWidth)+.13*stainBand);
      float wear=(.045*path-.49*recess)*stepMask;
      diffuseColor.rgb*=vec3(.949,.956,.964)*(1.+.16*stainBand+wear);
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor-.09*stepMask*path+.05*stainBand,.69,1.);
    `)}}function d0(i){if(i.userData.surface==="dais-steps")return z3(i);let e=i.userData.surface==="dais-paving";if(!e&&i.userData.surface!=="ashlar"||!i.map||!i.normalMap||!i.roughnessMap)return;let t=`varying vec2 vGrain;
varying vec2 vDaisAxis;
`,n=e?"vec2(3072.,2048.)":"vec2(4096.,3072.)",s=e?"vec2(2848.,8.)":"vec2(10.)";i.customProgramCacheKey=()=>e?"coping-plan":"dressed-ashlar",i.onBeforeCompile=r=>{f0(r,e),r.vertexShader=t+r.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      vDaisAxis = vec2(1., 0.);
      ${e?`
      vGrain = vec2(position.x, -position.z);
      #ifdef USE_INSTANCING
        // All eight wedges share their topology. Read the actual matrix,
        // as the visible sector indices change with frustum culling.
        vec2 centre = vec2(2304.,768.);
        vec2 local = (uv * ${n} - centre) / 42.;
        vec3 rotated = mat3(instanceMatrix) * vec3(local.x, 0., -local.y);
        vGrain = vec2(rotated.x,-rotated.z);
        vec2 planUV = (centre + 42. * vGrain) / ${n};
        vMapUv = planUV;
        vNormalMapUv = planUV;
        vMetalnessMapUv = planUV;
        vRoughnessMapUv = planUV;
        vDaisAxis = vec2(instanceMatrix[0].x, -instanceMatrix[0].z);
      #endif
      vGrain /= .52;
      `:`
      vGrain = vec2(position.x + position.z, -position.y) / .42;
      `}
    `),r.fragmentShader=t+r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 grain = vGrain + .044 * sin(vGrain.yx * vec2(2.7,1.73) + vGrain * .81);
      vec2 dxStone = dFdx(grain) * 216.;
      vec2 dyStone = dFdy(grain) * 216.;
      float footprint = max(length(dxStone),length(dyStone)) * .65 + min(length(dxStone),length(dyStone)) * .35;
      vec2 border = abs(fract(grain)-.5);
      float detail = (1. - smoothstep(.477,.5,max(border.x,border.y))) * (1.-smoothstep(4.,13.,footprint)) * step(1024.,float(textureSize(map,0).x));
      vec2 grainSlope = vec2(0.);
      float grit = 0., marks = 0.;
      if (detail > 0.) {
        vec2 grainUV = (${s} + fract(grain)*216.) / ${n};
        grit = clamp(textureGrad(map,grainUV,dxStone/${n},dyStone/${n}).r - .389,-.19,.19);
        if (textureSize(normalMap,0).x > 1024) {
          grainSlope = textureGrad(normalMap,grainUV,dxStone/${n},dyStone/${n}).xy*2.-1.;
        }
        // A second, slower layer of broken mineral grain fills the gap
        // between a single dressed block and the sub-centimetre grain.
        const mat2 pattern = ${e?"mat2(.42,-.21,.21,.42)":"mat2(.63,.12,-.051,.18)"};
        vec2 knots = (${s} + fract(pattern * grain + .31)*216.) / ${n};
        marks = clamp(textureGrad(map,knots,(pattern*dxStone)/${n},(pattern*dyStone)/${n}).r-.389,-.19,.19);
      }
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      float closeUp = (1.-smoothstep(.55,1.75,length(fwidth(vMapUv)*${n}))) *
        step(1024.,float(textureSize(roughnessMap,0).x));
      float joint = texelRoughness.r;
      ${e?`
      // The red channel holds a bell-shaped strip around each joint.
      // Recover the centre line from its two gradients at grazing angles.
      diffuseColor.rgb *= 1. + detail * (.99*grit + .74*marks);
      vec2 flank = vec2(0.);
      if(closeUp>0. && joint>.55) {
        vec2 px = .84 / ${n};
        flank.x = textureLod(roughnessMap,vRoughnessMapUv+vec2(px.x,0.),0.).r
                - textureLod(roughnessMap,vRoughnessMapUv-vec2(px.x,0.),0.).r;
        flank.y = textureLod(roughnessMap,vRoughnessMapUv+vec2(0.,px.y),0.).r
                - textureLod(roughnessMap,vRoughnessMapUv-vec2(0.,px.y),0.).r;
      }
      float groove = 1.-smoothstep(.063,.235,length(flank)+.33*marks+.25*grit);
      float edge = smoothstep(.65,.81,joint);
      diffuseColor.rgb *= 1. - edge * (.064 + groove*.37) * closeUp;
      grainSlope -= flank * edge * .34;
      `:`
      // Red tracks recessed mortar. Blue distinguishes the hand-cut
      // coping from the less regular rubble below the two header courses.
      float cap = smoothstep(.44,.67,texelRoughness.b);
      float seam = smoothstep(.376,.65,joint+.41*grit+.23*marks);
      diffuseColor.rgb *= 1. + detail * (1.28*grit + (.68+.83*cap)*marks)
        - closeUp * seam * (.35+grit*.41);
      `}
    `).replace("#include <normal_fragment_maps>",`
      #ifdef USE_NORMALMAP_TANGENTSPACE
        vec3 faceNormal = texture2D(normalMap,vNormalMapUv).xyz*2.-1.;
        faceNormal.xy *= normalScale;
        faceNormal.xy += grainSlope * detail * ${e?".66":".86"};
        faceNormal.xy = mat2(vDaisAxis.x,-vDaisAxis.y,vDaisAxis.y,vDaisAxis.x) * faceNormal.xy;
        normal = normalize(tbn*faceNormal);
      #endif
    `)}}function p0(i){i.onBeforeCompile=e=>{e.vertexShader=`varying vec2 vFoot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFoot = vec2(position.x, -position.y);`),e.fragmentShader=`
      varying vec2 vFoot;
      float toFoot(vec2 d, vec2 halfSize) {
        return length(max(abs(d) - halfSize, 0.));
      }
    `+e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 p = vFoot;
      float dist = toFoot(p,vec2(20.31,19.91));
      dist = min(dist,toFoot(p - vec2(0.,22.775),vec2(7.56,2.885)));
      dist = min(dist,toFoot(p + vec2(0.,22.525),vec2(7.21,2.635)));
      dist = min(dist,toFoot(abs(p)-vec2(22.575,0.),vec2(2.285,6.91)));
      dist = min(dist,toFoot(vec2(abs(p.x),p.y)-vec2(9.355,21.63),vec2(1.765,1.745)));
      // Confine this to a narrow skirt, leaving the whole-tower view clear.
      float edge = .34*exp(-dist*25.) + .10*exp(-dist*4.6);
      diffuseColor.a += edge * (1.-diffuseColor.a);
    `)}}function m0(){let i=new WeakSet;return e=>{if(!i.has(e)){i.add(e),d0(e),i0(e),mm(e),a0(e),$m(e),om(e),Yp(e),r0(e),dm(e),c0(e),Wp(e),n0(e),zp(e);for(let t of new Set([e.map,e.normalMap,e.roughnessMap,e.metalnessMap]))t&&(t.anisotropy=4)}}}var of={nw3:{size:[1556,652],ends:[[124,546],[1432,300]],marks:[158,547,193,550,230,558,260,552,290,549,321,548,358,538,389,540,422,530,453,524,484,519,516,520,548,508,586,499,618,495,654,487,687,489,719,492,749,481,783,471,820,468,851,466,883,464,915,457,952,445,985,438,1022,424,1059,420,1093,412,1126,404,1157,401,1195,391,1229,383,1255,380,1288,371,1319,356,1345,343,1376,329],observed:38,model:[140,533,179,540,219,547,257,548,293,547,328,543,363,539,396,535,428,530,460,525,492,520,524,515,557,510,589,505,621,500,654,495,686,489,719,484,752,478,784,473,817,467,850,461,883,455,916,448,949,442,983,436,1016,429,1050,423,1083,416,1116,410,1150,403,1183,396,1214,389,1246,381,1277,371,1307,359,1337,342,1366,319]},nw4:{size:[1424,622],ends:[[113,445],[1311,170]],marks:[143,449,184,447,216,451,249,452,290,443,320,433,352,431,381,428,417,419,446,418,479,412,511,402,544,403,580,388,616,378,649,373,683,358,715,354,753,349,782,338,816,330,851,325,886,317,920,307,952,305,983,296,1013,301,1050,283,1084,268,1115,264,1145,253,1172,239,1204,224,1236,210,1266,183],observed:35,model:[126,414,165,423,205,431,241,433,276,432,311,430,345,427,378,424,410,420,441,416,473,411,505,405,537,399,569,393,601,386,633,379,665,373,697,366,730,359,762,351,795,344,827,336,860,329,893,321,926,313,959,305,992,295,1025,285,1058,274,1091,263,1123,252,1154,240,1186,228,1217,212,1247,190,1277,164]},nw5:{size:[1354,620],ends:[[108,453],[1246,162]],marks:[134,454,171,455,203,459,238,458,275,453,308,448,338,446,372,443,404,435,440,426,478,414,513,404,546,400,586,392,624,391,657,379,691,370,725,363,757,355,797,337,833,336,868,318,904,308,942,294,974,284,1009,282,1049,259,1090,245,1125,232,1157,224,1196,192],observed:31,model:[102,430,144,442,185,451,225,454,264,451,302,447,339,442,374,437,409,431,444,425,479,418,513,412,548,405,583,398,618,390,653,382,689,373,724,363,760,353,796,342,832,331,868,320,904,309,940,297,975,285,1009,273,1043,260,1076,246,1110,229,1143,204,1179,169]},ne0:{size:[2680,1124],ends:[[214,504],[2467,571]],marks:[268,519,313,540,354,550,396,561,439,568,486,574,532,579,581,585,627,590,679,593,727,596,776,598,824,601,870,603,917,605,965,608,1015,610,1064,611,1112,612,1159,613,1205,614,1254,614,1302,614,1352,614,1400,615,1449,615,1499,616,1549,616,1597,617,1644,618,1690,619,1735,619,1782,620,1830,621,1879,619,1927,617,1973,615,2020,613,2068,610,2114,608,2162,605,2205,600,2253,594,2298,589,2344,579,2392,568,2435,558],estimated:[2435],observed:47,model:[236,509,278,529,324,549,373,563,422,573,471,581,520,586,567,590,613,593,660,596,706,597,752,599,798,600,844,601,890,602,936,603,983,604,1029,605,1075,606,1121,607,1167,608,1213,608,1259,609,1305,610,1351,610,1397,611,1443,612,1489,612,1535,613,1581,614,1627,614,1673,615,1719,615,1765,616,1811,616,1857,617,1902,617,1948,617,1994,617,2040,616,2086,616,2132,614,2179,611,2228,607,2277,601,2327,592,2376,579,2423,561,2464,542]},ne1:{size:[2014,844],ends:[[161,413],[1854,410]],marks:[201,415,232,408,271,425,305,425,341,425,375,425,411,426,447,427,486,428,525,429,562,430,603,431,643,430,683,430,719,429,755,430,795,432,834,433,871,434,907,435,944,435,983,436,1019,437,1058,438,1098,439,1135,440,1171,442,1207,442,1245,442,1282,442,1320,442,1355,442,1392,442,1431,442,1469,441,1505,441,1543,440,1580,439,1618,437,1654,436,1692,431,1723,427,1757,418,1792,408,1832,402],estimated:[201,1832],observed:45,model:[203,389,240,405,281,418,322,423,364,425,405,427,446,428,486,429,526,429,565,430,604,431,644,431,683,432,723,432,762,433,802,433,841,434,880,434,920,435,959,435,999,436,1038,436,1077,437,1117,437,1156,437,1195,438,1235,438,1274,439,1313,439,1352,439,1392,440,1431,440,1470,440,1509,441,1549,441,1589,441,1630,441,1671,440,1713,439,1754,434,1795,423,1833,406]},ne2:{size:[1538,644],ends:[[122,294],[1416,331]],marks:[142,298,171,302,197,307,230,311,262,315,293,318,326,322,358,325,389,326,420,327,453,327,485,328,516,329,547,330,577,330,608,331,639,332,670,333,700,334,732,335,764,336,795,337,827,339,857,340,887,341,918,343,949,343,981,344,1011,344,1043,345,1076,346,1108,347,1139,347,1171,348,1203,349,1236,350,1266,351,1296,350,1327,349,1356,342,1382,335],estimated:[142],observed:41,model:[124,273,155,287,189,300,224,308,260,314,295,317,330,319,363,321,396,323,428,325,460,326,492,328,524,329,556,331,588,332,620,334,652,335,684,337,716,338,748,339,780,340,812,341,844,342,876,342,908,343,940,343,972,344,1004,344,1036,345,1068,346,1100,346,1132,346,1164,347,1197,347,1231,347,1266,346,1302,343,1337,337,1371,326,1401,315]},ne3:{size:[1222,512],ends:[[97,243],[1125,255]],marks:[125,250,148,255,172,256,198,257,224,259,250,260,275,261,300,261,325,262,352,262,378,263,404,263,430,264,455,264,481,265,506,265,532,266,559,266,584,267,610,266,635,266,663,265,690,264,716,263,743,262,767,262,791,263,816,264,843,265,868,265,894,266,919,267,947,268,975,268,1001,269,1026,269,1051,269,1077,263,1101,257],estimated:[125],observed:39,model:[109,232,137,242,166,250,194,255,222,257,250,259,278,260,305,261,332,262,359,262,385,263,412,263,438,264,465,264,492,264,518,265,545,265,571,265,598,266,624,266,651,266,677,266,704,266,730,266,757,266,783,266,810,266,836,266,863,266,889,266,916,266,943,265,970,265,998,263,1026,261,1054,257,1082,250,1108,241]},ne4:{size:[1030,432],ends:[[82,204],[949,212]],marks:[101,206,127,208,150,211,172,214,196,216,219,219,240,221,264,221,288,221,311,221,334,222,358,223,381,224,406,225,430,226,453,227,477,227,500,227,524,227,546,227,569,227,592,228,616,228,639,228,663,228,687,228,710,228,733,227,758,226,781,225,805,224,830,223,852,222,876,220,898,217,920,214],estimated:[101],observed:36,model:[94,192,116,201,141,208,166,213,191,215,216,217,240,219,264,221,288,222,312,223,335,224,359,224,382,225,405,225,429,226,452,226,476,226,499,227,523,227,546,227,570,227,593,227,617,228,640,228,664,228,687,228,711,227,734,227,758,226,781,225,806,224,831,222,856,220,880,217,905,210,927,202]},ne5:{size:[894,374],ends:[[71,172],[823,180]],marks:[103,176,124,182,147,189,167,191,187,193,207,196,227,197,249,197,270,198,292,199,313,200,336,200,358,201,380,202,402,202,424,202,445,202,467,202,489,202,511,201,533,201,554,200,577,199,599,199,621,198,643,198,665,197,687,196,707,195,728,193,747,192,768,191,789,189,807,187],estimated:[103,807],observed:34,model:[101,174,125,183,149,189,173,193,197,195,221,196,245,197,269,198,293,199,316,200,339,200,363,201,386,201,410,201,433,201,457,202,480,201,504,201,527,201,550,200,574,200,597,199,621,198,644,198,668,197,691,196,716,194,740,192,764,188,788,181,810,172]},sw0:{size:[1504,630],ends:[[120,292],[1385,299]],model:[154,284,181,296,207,306,232,314,258,319,283,322,308,325,334,327,359,328,384,329,409,330,434,331,459,331,484,332,509,332,535,333,560,333,585,333,610,334,635,334,660,334,686,334,711,335,736,335,761,335,787,335,812,335,837,336,862,336,887,336,913,336,938,336,963,336,988,336,1014,337,1039,337,1064,336,1089,336,1115,336,1140,336,1165,335,1191,334,1216,332,1241,330,1267,327,1293,322,1319,316,1345,305,1372,294]},sw1:{size:[1140,478],ends:[[91,217],[1050,242]],marks:[117,222,138,226,159,231,181,235,200,236,221,237,244,238,268,239,288,240,310,241,334,242,356,242,378,243,401,244,424,245,446,246,469,247,490,248,515,249,536,250,559,251,583,252,606,253,628,254,650,255,671,256,694,256,717,257,740,257,762,258,785,258,807,258,830,259,854,259,875,260,897,260,919,260,936,261,958,260,980,255,1001,251,1021,248],observed:42,model:[107,216,128,226,151,233,174,236,197,238,221,239,244,240,267,241,289,242,312,243,334,243,356,244,379,245,401,246,424,246,446,247,469,248,491,248,514,249,536,250,559,250,581,251,604,252,627,252,649,253,672,254,694,254,717,255,739,256,762,256,784,257,807,258,829,258,852,259,875,259,897,260,920,260,944,260,967,260,990,258,1014,252,1035,244]},sw2:{size:[940,394],ends:[[75,201],[865,187]],marks:[95,201,114,202,130,202,147,202,164,202,182,202,201,203,219,203,239,203,259,203,277,204,295,204,314,204,334,205,351,205,369,205,388,206,408,206,428,206,446,207,466,207,485,207,502,208,520,208,537,208,555,207,573,207,591,206,610,206,627,205,646,205,665,204,683,204,700,203,717,202,736,200,755,198,775,196,793,194,812,192,830,191,848,189],observed:42,model:[90,181,111,189,132,196,152,200,172,202,191,203,211,203,230,204,250,204,269,204,288,205,307,205,327,205,346,205,365,206,384,206,404,206,423,206,442,207,461,207,481,207,500,206,519,206,538,206,558,206,577,205,596,205,616,204,635,204,654,204,673,203,693,203,712,202,732,202,751,201,771,200,792,198,812,194,833,187,854,179]},sw3:{size:[786,330],ends:[[63,162],[724,168]],marks:[83,162,101,162,116,163,131,163,150,163,164,163,180,163,197,163,213,164,231,164,248,164,265,165,281,165,298,165,313,165,331,166,348,166,365,166,382,166,397,167,413,167,433,167,450,167,465,166,483,166,500,166,517,165,534,165,550,165,567,164,584,164,600,164,617,164,635,163,648,163,665,164,680,165,697,166],observed:38,model:[77,148,93,153,111,158,128,160,146,162,164,163,181,164,198,164,215,164,231,165,248,165,265,165,282,165,298,165,315,165,332,166,348,166,365,166,382,166,399,166,415,166,432,166,449,166,466,166,482,166,499,166,516,165,533,165,549,165,566,165,583,165,600,164,617,164,634,163,651,162,669,159,686,155,702,149]},sw4:{size:[654,274],ends:[[52,140],[602,127]],marks:[67,141,81,142,96,143,111,144,127,145,145,146,161,147,176,147,190,147,205,147,220,147,235,147,250,147,265,147,280,147,295,146,310,146,325,146,340,146,354,146,369,146,383,146,397,146,412,146,427,145,442,144,457,143,472,142,488,141,503,140,517,139,530,138,545,136,560,134,574,131,587,129],observed:36,model:[67,131,82,136,97,141,113,143,129,144,145,145,160,146,175,146,190,147,205,147,220,148,235,147,249,147,264,147,279,147,294,147,309,147,324,147,339,146,353,146,368,146,383,145,398,145,413,145,428,144,443,144,458,143,472,142,487,141,503,140,518,139,534,138,550,136,565,133,581,128,595,123]},sw5:{size:[564,236],ends:[[45,118],[520,112]],marks:[69,119,83,120,97,121,111,121,126,122,140,123,155,124,169,124,184,124,199,124,214,124,229,124,243,124,258,125,274,125,288,125,303,125,318,125,333,125,348,124,363,124,378,123,393,122,407,122,422,121,437,121,452,120,466,119,481,117,496,115],observed:30,model:[66,109,79,114,93,118,108,120,123,121,137,122,151,123,166,123,180,124,195,124,209,124,223,125,238,125,252,125,266,125,281,125,295,125,310,125,324,125,339,124,353,124,367,123,382,123,396,122,411,122,425,121,440,120,454,119,469,116,483,112,497,107]},se0:{size:[2758,1158],ends:[[220,543],[2539,531]],marks:[267,558,313,570,358,580,402,589,445,593,489,598,531,601,576,605,621,608,666,611,711,614,753,617,798,619,843,621,888,623,932,624,975,625,1017,626,1062,627,1104,628,1146,628,1191,628,1236,628,1281,628,1328,628,1370,627,1413,626,1461,625,1506,624,1550,622,1595,621,1643,619,1692,618,1739,616,1787,614,1829,613,1872,611,1917,609,1961,607,2006,605,2048,602,2092,600,2135,596,2179,592,2227,588,2269,582,2314,575,2357,569,2399,561,2443,547,2486,537],estimated:[2443],observed:51,model:[254,543,302,564,350,582,398,595,446,604,494,610,542,613,588,616,635,619,681,620,727,620,773,621,820,621,866,621,912,621,958,621,1005,620,1051,620,1097,620,1144,620,1190,619,1237,619,1283,618,1329,618,1376,618,1422,617,1469,617,1515,616,1562,616,1608,615,1655,615,1701,614,1748,613,1794,613,1841,612,1887,611,1934,610,1980,609,2027,608,2073,606,2120,604,2166,601,2213,597,2260,593,2307,586,2355,577,2403,564,2450,544,2495,523]},se1:{size:[1986,834],ends:[[159,399],[1828,396]],marks:[201,408,233,415,268,422,303,424,339,426,377,425,418,424,456,423,495,422,535,424,575,426,615,428,651,430,687,431,724,433,760,435,792,435,834,436,875,436,912,436,950,435,989,435,1024,434,1063,434,1102,435,1139,436,1180,437,1215,438,1254,438,1289,436,1329,435,1364,433,1403,431,1443,429,1481,428,1520,427,1559,425,1599,424,1637,421,1672,418,1708,413,1745,408,1786,402],observed:43,model:[187,392,223,408,263,420,304,425,344,427,385,428,425,429,464,429,503,429,542,430,580,430,619,430,658,430,697,431,735,431,774,431,813,431,852,431,891,431,929,431,968,432,1007,432,1046,432,1085,432,1124,432,1163,432,1201,432,1240,432,1279,432,1318,432,1357,432,1396,432,1435,432,1474,432,1513,432,1553,432,1594,431,1635,430,1676,428,1717,424,1758,412,1796,395]},se2:{size:[1566,656],ends:[[125,315],[1441,324]],marks:[159,316,190,319,222,324,254,328,286,329,316,329,347,330,377,331,409,331,440,332,476,333,507,333,541,335,573,336,603,337,634,338,666,340,697,340,728,340,761,340,793,340,825,340,858,340,890,339,921,338,952,337,984,337,1014,336,1048,336,1081,336,1114,337,1145,337,1175,337,1208,338,1238,339,1267,340,1302,341,1336,340,1369,338,1401,333],estimated:[159],observed:40,model:[148,291,180,304,214,316,247,323,281,327,314,329,347,330,380,331,412,332,443,333,475,334,507,334,539,335,570,336,602,336,634,337,666,338,697,339,729,339,761,339,793,340,825,340,857,340,889,340,920,339,952,339,984,339,1016,339,1048,338,1080,338,1111,338,1143,338,1175,337,1208,337,1241,336,1274,335,1308,331,1342,324,1376,313,1409,301]},se3:{size:[1248,524],ends:[[100,262],[1149,248]],marks:[128,264,156,267,182,268,210,269,239,270,265,271,290,272,316,273,343,274,371,275,397,276,425,277,451,277,478,276,507,276,534,276,560,275,587,275,615,274,642,274,667,273,693,272,721,272,747,271,773,270,800,269,827,269,853,268,878,267,910,266,936,265,965,264,986,262,1013,260,1044,258,1067,255,1097,252,1122,250],estimated:[1122],observed:38,model:[120,250,148,260,177,267,205,271,234,273,262,274,290,275,318,275,345,275,372,275,398,275,425,275,452,274,479,274,506,274,532,274,559,274,586,273,613,273,640,273,666,272,693,272,720,271,747,271,774,270,801,269,827,269,854,268,881,268,908,267,935,266,962,265,990,264,1019,262,1047,259,1076,254,1104,246,1130,237]},se4:{size:[1016,426],ends:[[81,203],[936,202]],marks:[111,206,133,208,154,211,181,213,202,215,226,217,250,219,273,219,296,220,319,221,342,222,366,223,391,223,415,224,439,224,463,224,487,225,511,225,535,225,558,225,582,225,606,225,628,224,653,223,676,222,700,221,725,220,747,219,770,218,793,216,816,215,840,213,862,211,889,208,912,205],estimated:[111],observed:35,model:[105,196,127,204,150,210,174,214,198,216,221,218,245,219,268,220,291,221,314,222,337,223,360,223,383,223,406,223,429,223,452,223,475,223,498,223,521,223,544,223,568,223,591,223,614,223,637,223,660,223,683,222,706,222,729,221,752,220,776,219,801,217,826,215,851,213,876,209,900,201,923,193]},se5:{size:[874,366],ends:[[70,173],[805,174]],marks:[100,178,125,181,147,184,170,186,197,188,220,191,244,193,269,193,293,194,318,194,341,194,365,194,391,194,415,193,441,193,464,193,487,193,513,193,538,192,563,192,588,192,611,191,635,191,660,190,685,189,710,188,731,185,756,181,780,178],estimated:[100,780],observed:29,model:[93,168,116,177,139,183,163,187,186,189,210,190,233,191,256,192,279,192,302,193,325,193,348,194,371,194,394,194,417,194,440,195,463,194,486,194,509,194,532,193,555,193,577,192,600,191,623,191,647,190,670,189,694,187,717,185,741,181,765,175,787,166]},ea0:{size:[2630,1104],ends:[[210,505],[2421,519]],marks:[257,518,300,528,344,537,387,546,428,552,470,559,514,563,558,566,602,569,650,573,694,576,738,579,782,582,824,585,869,587,911,590,952,592,995,594,1041,596,1081,598,1121,599,1164,598,1206,597,1252,596,1296,595,1341,596,1386,598,1432,599,1475,598,1518,598,1562,597,1606,597,1650,596,1692,595,1735,594,1779,593,1823,591,1868,590,1909,590,1952,589,1995,589,2039,588,2082,587,2125,582,2166,577,2206,572,2246,565,2283,558,2324,551,2366,543],observed:50,model:[247,498,292,519,338,538,384,551,431,560,477,567,522,571,567,575,612,578,656,580,700,582,745,583,789,584,833,585,878,586,922,586,966,587,1011,588,1055,588,1100,589,1144,589,1188,590,1233,590,1277,591,1321,591,1366,592,1410,592,1454,592,1499,593,1543,593,1587,593,1632,594,1676,594,1720,594,1765,595,1809,595,1853,595,1898,594,1942,594,1986,594,2030,592,2075,590,2119,587,2164,584,2209,579,2254,571,2300,559,2345,541,2388,522]},ea1:{size:[1876,786],ends:[[150,362],[1727,372]],marks:[196,375,228,391,260,394,299,397,337,400,377,402,416,404,451,406,488,407,528,408,565,409,603,410,641,412,681,414,720,416,756,417,793,419,828,421,865,423,903,424,939,424,979,424,1016,424,1051,423,1088,422,1126,420,1163,419,1199,418,1239,417,1275,416,1314,416,1351,415,1388,415,1423,414,1462,413,1501,412,1538,411,1577,410,1613,406,1646,400,1677,390],estimated:[1423],observed:41,model:[186,375,220,389,258,401,296,405,334,407,372,409,409,409,446,410,483,411,519,411,556,412,593,412,629,412,666,413,702,413,739,414,775,414,812,414,848,415,885,415,921,415,958,416,994,416,1031,416,1067,417,1104,417,1140,417,1177,417,1214,418,1250,418,1287,418,1323,419,1360,419,1396,419,1433,419,1470,419,1507,419,1544,418,1582,417,1620,413,1657,403,1691,389]},ea2:{size:[1524,640],ends:[[122,299],[1403,324]],marks:[152,310,184,322,216,326,243,328,275,331,305,331,336,332,368,333,400,333,429,334,460,334,494,335,525,335,554,336,584,337,621,338,651,340,682,341,716,340,748,339,776,338,806,337,838,336,868,335,901,334,930,332,963,331,998,329,1028,328,1057,328,1092,329,1122,330,1154,330,1182,330,1216,331,1247,329,1276,328,1307,326,1336,325,1366,325],estimated:[1336],observed:40,model:[136,295,169,308,203,319,237,326,271,331,305,332,338,333,371,334,402,334,433,334,464,335,495,335,527,335,558,336,589,336,620,336,651,337,682,337,714,337,745,337,776,337,807,337,838,336,869,336,900,335,932,334,963,334,994,333,1025,332,1056,332,1087,331,1118,330,1150,330,1181,329,1214,328,1246,326,1279,322,1313,315,1346,304,1380,290]},ea3:{size:[1204,504],ends:[[96,233],[1109,265]],marks:[128,237,151,241,173,244,196,245,225,247,250,249,274,250,300,252,326,253,352,255,377,257,405,259,430,260,456,262,482,262,506,263,532,263,558,264,585,264,611,264,639,265,666,265,694,266,716,266,743,267,769,267,792,268,821,268,847,269,872,269,901,270,926,270,950,271,975,271,999,271,1025,271,1049,271,1073,268],estimated:[128],observed:38,model:[114,222,138,232,165,240,192,245,220,248,247,250,274,252,300,253,326,254,352,255,378,256,404,257,430,258,456,259,482,260,508,261,534,262,560,263,586,264,612,264,638,265,664,266,690,266,716,267,742,267,768,268,794,269,820,269,846,270,872,270,898,270,925,270,951,270,978,270,1004,268,1032,265,1059,259,1083,251]},ea4:{size:[1012,424],ends:[[81,195],[932,216]],marks:[109,198,129,201,149,203,171,206,197,208,220,210,242,212,265,214,289,217,311,219,332,221,358,224,382,225,406,225,429,226,452,226,475,227,497,228,521,228,543,229,566,229,588,230,611,230,633,230,656,230,677,230,699,230,721,230,744,230,767,229,792,228,818,226,840,225,864,224,885,221,905,219],estimated:[905],observed:36,model:[104,187,127,196,151,203,174,207,197,210,221,212,244,214,267,216,290,218,312,219,335,221,358,222,381,222,404,223,427,224,450,225,472,226,495,226,518,227,541,228,564,228,587,229,610,229,633,230,656,230,678,231,701,231,724,231,747,230,770,230,794,229,818,228,842,227,866,223,889,217,910,211]},ea5:{size:[854,358],ends:[[68,167],[786,171]],marks:[92,172,113,175,132,179,152,180,171,181,194,183,213,184,232,185,257,186,277,187,296,187,314,187,337,188,356,188,379,188,396,188,415,188,439,188,463,188,481,189,502,189,521,189,542,189,564,189,586,189,602,189,625,189,651,190,665,190,689,191,708,191,726,189,746,185,765,181],estimated:[765],observed:34,model:[88,158,110,167,133,174,157,178,180,181,203,182,226,184,249,185,272,186,294,186,317,187,339,188,362,189,384,189,407,190,429,190,452,190,475,191,497,190,520,190,542,190,565,190,587,190,610,189,633,189,656,188,679,187,703,185,726,181,749,175,771,167]},we0:{size:[2502,1050],ends:[[199,473],[2303,500]],marks:[251,490,294,502,335,510,372,519,416,529,458,539,502,545,544,551,585,556,627,562,666,564,707,566,751,569,796,571,839,573,886,576,928,578,975,577,1022,577,1068,576,1120,575,1167,574,1219,574,1271,574,1318,574,1363,574,1407,574,1453,574,1491,574,1535,574,1576,574,1617,574,1657,574,1699,574,1739,573,1780,573,1820,573,1860,570,1900,566,1938,563,1978,559,2018,553,2058,547,2099,541,2139,536,2179,527,2219,518,2260,509],observed:48,model:[246,490,286,508,329,526,371,537,413,545,454,551,495,555,536,559,577,561,618,563,658,564,699,565,742,566,786,567,829,568,872,568,916,568,961,569,1006,569,1051,569,1099,570,1147,570,1194,570,1242,570,1289,571,1333,571,1377,571,1422,571,1463,571,1505,571,1546,571,1588,571,1628,571,1667,572,1707,571,1747,571,1787,571,1826,570,1866,570,1906,569,1945,567,1984,565,2023,562,2064,558,2105,552,2147,544,2188,532,2231,515,2271,497]},we1:{size:[1814,760],ends:[[144,356],[1670,361]],marks:[180,364,214,378,249,383,283,388,319,394,355,395,389,395,425,396,461,397,500,399,537,402,573,404,606,403,642,403,679,402,715,401,752,398,788,396,825,395,858,395,892,394,929,394,965,393,1e3,393,1036,392,1071,392,1107,391,1144,391,1180,391,1212,391,1247,391,1283,391,1319,391,1355,391,1392,391,1428,390,1460,389,1495,386,1532,380,1566,374,1594,369,1629,359],estimated:[180,1629],observed:42,model:[173,369,206,383,243,393,281,397,318,398,355,399,392,399,428,399,464,399,500,399,535,398,571,398,607,398,642,398,678,397,714,397,750,397,785,396,821,396,857,396,892,395,928,395,964,395,999,394,1035,394,1071,394,1106,393,1142,393,1178,392,1213,392,1249,392,1285,391,1320,391,1356,390,1392,389,1428,389,1464,388,1500,387,1537,385,1574,380,1610,370,1643,356]},we2:{size:[1446,606],ends:[[115,280],[1331,320]],marks:[152,290,180,290,213,291,239,293,270,294,297,295,326,297,354,298,384,299,416,299,449,299,478,299,505,299,536,301,565,303,598,306,626,308,654,309,681,311,711,313,744,315,771,317,801,317,831,317,858,317,888,317,918,317,951,318,977,319,1009,320,1037,321,1068,322,1100,323,1130,324,1160,325,1190,326,1222,327,1247,327,1277,325,1306,322],estimated:[152,180,1277,1306],observed:40,model:[141,256,173,270,205,281,236,288,266,292,297,295,327,296,357,298,387,299,416,301,446,302,476,304,505,305,535,306,565,308,594,309,624,310,653,311,683,313,713,314,742,314,772,315,802,316,831,316,861,317,891,317,920,317,950,318,980,318,1009,319,1039,319,1069,319,1098,319,1128,320,1159,320,1190,319,1221,316,1253,311,1285,301,1318,290]},we3:{size:[1200,504],ends:[[96,244],[1105,233]],marks:[119,251,143,254,168,257,191,260,216,262,241,263,267,265,291,267,316,268,340,268,365,269,390,269,413,269,438,270,461,270,486,270,510,271,535,271,560,271,585,270,609,269,633,269,660,268,685,267,711,266,735,265,760,264,784,264,809,263,834,262,858,261,881,260,906,258,932,257,956,256,980,254,1004,250,1029,245,1058,241],estimated:[119,168,1058],observed:39,model:[109,245,134,253,160,260,188,264,215,266,242,267,269,268,295,268,320,269,346,269,371,269,396,268,422,268,447,268,472,268,498,268,523,268,548,268,574,267,599,267,624,267,649,266,675,266,700,266,725,265,750,265,776,264,801,264,826,263,851,263,877,262,901,261,926,260,950,258,974,256,999,252,1025,246,1054,236]},we4:{size:[982,412],ends:[[78,196],[904,190]],marks:[104,205,126,210,145,213,166,217,188,220,211,221,234,222,256,222,278,222,301,222,323,222,344,222,367,222,389,222,412,222,433,222,455,222,477,221,499,222,520,222,543,222,566,223,587,222,610,222,634,221,655,221,677,220,699,219,721,218,744,217,766,215,787,213,809,211,830,206,850,202,870,197],estimated:[104,870],observed:36,model:[97,198,120,206,143,212,166,216,188,218,211,219,233,220,256,221,278,222,300,223,322,223,344,223,367,223,389,223,411,223,433,223,455,223,477,223,500,223,522,222,544,222,566,222,588,222,610,221,633,221,655,220,677,220,699,219,721,217,744,216,766,215,789,213,812,210,835,206,858,200,878,192]},we5:{size:[830,348],ends:[[66,179],[765,155]],marks:[92,181,115,183,135,185,159,187,183,189,205,192,229,192,253,192,277,192,301,192,323,193,347,193,370,193,395,192,418,191,440,190,463,189,487,188,513,187,535,187,559,186,583,186,606,185,630,183,652,181,674,178,696,175,719,172,740,168],estimated:[740],observed:29,model:[83,170,105,179,128,184,151,188,173,189,196,190,219,191,241,191,263,192,285,192,307,192,329,192,351,192,374,192,396,192,418,192,440,191,462,190,484,190,506,189,528,188,550,187,572,186,594,185,616,183,639,182,661,180,684,178,707,174,729,167,750,158]},so0:{size:[466,194],ends:[[37,91],[430,92]],marks:[46,93,54,95,61,97,69,99,77,100,85,100,92,101,100,101,108,101,115,101,123,102,130,102,138,102,145,102,152,102,160,102,167,102,175,102,182,102,190,102,198,102,206,102,213,103,221,103,228,103,236,103,243,103,251,103,259,103,266,103,273,103,281,103,288,103,296,102,303,102,311,102,319,101,327,101,335,101,342,100,350,100,357,100,364,100,372,99,379,99,386,98,393,97,401,96,408,95,415,94,422,93],estimated:[46,54,61,175,206,288,296,408,415,422],observed:51,model:[47,93,55,96,63,99,72,101,79,102,87,103,95,103,103,104,111,104,119,105,126,105,134,105,142,105,150,105,157,105,165,105,173,105,181,105,188,105,196,105,204,105,212,105,219,105,227,105,235,105,243,105,251,105,258,105,266,105,274,105,282,105,289,105,297,105,305,105,313,105,320,105,328,105,336,105,344,105,351,105,359,104,367,104,375,103,383,103,391,102,398,101,407,99,415,96,423,93]},so1:{size:[1118,468],ends:[[89,225],[1030,219]],marks:[117,232,138,238,157,243,176,244,198,246,219,247,241,247,263,248,284,249,305,249,326,248,348,248,369,248,392,248,414,247,435,247,457,247,479,247,501,246,522,246,544,246,566,245,588,244,611,244,633,243,655,243,676,242,698,242,721,241,743,240,766,240,789,239,811,239,834,238,855,237,876,236,898,235,920,234,941,233,961,232,984,229,1004,227],estimated:[898],observed:42,model:[103,234,124,241,147,247,170,249,193,249,216,249,238,249,261,249,283,249,305,248,327,248,349,248,371,247,392,247,414,247,436,246,458,246,480,245,502,245,524,245,546,244,568,244,590,243,612,243,634,243,656,242,678,242,700,241,722,241,743,240,765,240,787,239,809,239,831,238,853,238,876,237,899,236,922,236,945,234,968,231,991,225,1012,216]},so2:{size:[1052,440],ends:[[84,207],[969,217]],marks:[110,213,130,217,149,219,168,221,188,223,209,223,229,224,249,225,270,225,290,226,310,226,330,227,352,227,374,228,394,229,415,229,435,230,456,231,475,231,495,232,516,233,536,234,555,234,576,234,597,234,618,234,638,234,661,234,682,234,702,233,723,233,743,233,761,233,782,233,803,233,824,233,845,233,865,230,885,228,907,225,928,222,948,220],estimated:[110],observed:42,model:[102,201,123,208,146,215,169,219,191,222,214,223,236,224,257,224,279,225,301,226,322,227,344,228,365,228,387,229,408,230,430,231,451,231,473,232,494,233,516,233,537,233,559,234,580,234,602,234,623,234,645,233,666,233,688,233,709,233,731,233,752,233,774,233,796,233,818,233,841,232,865,232,889,229,912,225,936,219,958,212]},so3:{size:[964,404],ends:[[77,194],[888,197]],marks:[104,200,124,205,145,210,167,210,188,210,209,210,230,210,251,210,272,210,292,210,313,210,333,210,355,210,375,210,395,210,418,209,440,209,461,208,482,208,506,208,528,208,550,209,571,209,592,209,611,209,632,209,653,209,675,208,695,208,717,208,739,208,760,207,781,207,802,205,823,202,843,200,866,198],estimated:[866],observed:37,model:[96,193,116,198,138,203,160,206,181,207,203,208,224,209,245,209,266,210,287,210,308,210,328,210,349,210,370,210,390,210,411,210,432,210,453,210,473,210,494,210,515,210,535,210,556,210,577,209,597,209,618,209,639,208,659,208,680,208,701,207,722,207,742,206,763,206,785,204,806,203,827,200,849,195,872,189]},so4:{size:[892,374],ends:[[71,166],[822,175]],marks:[97,179,118,189,137,192,157,196,177,199,197,201,216,202,237,204,256,206,277,208,296,207,317,206,335,205,355,204,379,203,397,202,417,201,438,200,460,200,480,199,501,199,522,199,542,199,562,198,582,198,602,198,623,197,642,197,662,197,682,194,702,192,723,189,743,187,764,184,783,181,802,178],estimated:[97,802],observed:36,model:[90,182,111,189,132,194,153,197,174,199,195,200,216,202,236,203,256,204,277,204,297,205,317,205,338,204,358,204,378,204,399,204,419,203,439,203,459,203,480,202,500,202,520,201,541,200,561,200,581,199,601,198,622,197,642,195,662,194,683,192,704,190,725,187,746,184,767,180,788,174,806,167]},so5:{size:[846,354],ends:[[68,162],[779,163]],marks:[97,169,118,174,137,179,160,185,182,187,205,189,227,190,250,190,273,190,298,191,321,191,343,191,367,191,390,191,413,192,436,192,458,192,481,192,504,191,527,191,550,191,572,190,594,190,617,188,640,186,662,183,684,181,706,178,729,174,752,169],estimated:[97,752],observed:30,model:[87,163,109,171,132,178,155,182,178,185,200,186,223,188,246,189,268,190,290,191,312,192,334,192,357,193,379,194,401,194,423,194,445,194,468,193,490,192,512,192,534,191,556,190,578,189,601,187,623,186,646,184,669,182,692,180,715,175,738,169,759,160]},no0:{size:[3048,1280],ends:[[311,631],[2873,571]],marks:[360,639,411,654,456,664,506,675,553,680,613,688,666,693,714,698,767,703,821,708,873,708,928,709,977,709,1027,709,1084,709,1137,710,1185,709,1241,709,1292,709,1343,709,1399,708,1452,708,1506,707,1558,706,1616,705,1668,704,1722,703,1772,703,1826,703,1879,702,1929,702,1980,701,2033,701,2084,697,2134,694,2186,690,2238,684,2289,677,2343,669,2397,661,2450,653,2498,646,2554,637,2604,629,2656,621,2706,608,2756,594,2807,579],observed:48,model:[337,630,390,653,443,673,497,687,551,696,604,702,657,705,709,708,760,710,812,710,863,710,914,710,965,710,1017,709,1068,709,1119,708,1171,707,1222,706,1273,705,1325,704,1376,703,1428,702,1479,701,1531,699,1582,698,1634,697,1685,696,1737,695,1789,693,1840,692,1892,691,1943,690,1995,688,2047,687,2098,686,2150,684,2202,682,2254,680,2305,678,2357,676,2409,673,2460,669,2512,664,2564,658,2617,650,2670,639,2723,623,2775,601,2826,577]},no1:{size:[2168,910],ends:[[173,427],[1995,441]],marks:[225,447,266,455,307,463,347,464,389,465,431,466,472,467,516,468,559,470,603,471,645,478,685,484,726,483,769,483,810,482,854,482,893,481,937,480,979,480,1022,479,1063,479,1107,478,1147,477,1190,476,1235,475,1278,473,1320,472,1363,471,1405,471,1449,472,1493,472,1539,473,1582,473,1624,475,1669,476,1714,478,1753,479,1795,477,1836,475,1875,473,1916,462,1957,451],observed:42,model:[209,434,250,452,293,465,338,470,382,472,427,473,471,474,514,474,556,474,599,475,641,475,684,475,726,475,769,475,811,476,854,476,896,476,939,476,982,476,1024,476,1067,476,1109,476,1152,476,1195,476,1237,476,1280,476,1323,476,1365,476,1408,476,1451,476,1494,476,1536,476,1579,476,1622,476,1665,476,1709,475,1753,475,1799,474,1844,472,1889,467,1934,453,1976,435]},no2:{size:[1704,714],ends:[[136,376],[1568,325]],marks:[181,384,213,386,247,387,279,389,311,388,346,387,378,383,416,379,452,375,488,372,521,369,557,366,593,364,627,362,663,359,702,359,736,360,770,360,802,359,836,358,869,357,907,356,943,356,980,355,1015,355,1051,355,1085,355,1121,355,1156,355,1190,355,1224,353,1257,351,1292,349,1325,347,1366,344,1399,340,1432,336,1465,334,1494,331,1533,328],observed:40,model:[160,338,193,351,231,362,269,369,307,372,344,373,381,373,417,372,452,372,487,371,522,371,557,370,592,370,627,369,662,369,697,368,732,367,768,367,803,366,838,365,873,364,908,362,943,361,978,359,1013,358,1048,356,1083,354,1119,353,1154,351,1189,349,1224,347,1259,346,1295,344,1331,342,1368,339,1406,336,1444,330,1482,321,1521,307,1560,289]},no3:{size:[1350,566],ends:[[107,289],[1243,262]],marks:[135,289,166,295,193,300,220,305,247,304,274,303,303,302,331,301,359,302,389,302,419,303,447,304,474,305,502,305,530,305,560,304,590,304,619,304,644,304,673,301,702,299,731,297,760,295,789,293,816,292,843,290,871,289,902,287,929,284,956,282,985,278,1014,277,1045,275,1072,276,1101,276,1128,277,1155,274,1181,271,1207,268],estimated:[166,1207],observed:39,model:[122,284,153,293,184,301,215,305,247,306,278,307,308,307,338,306,367,306,396,305,425,304,455,303,484,303,513,302,542,301,571,300,600,299,630,298,659,297,688,296,717,295,746,294,775,293,805,291,834,290,863,289,892,288,921,286,951,285,980,283,1009,282,1039,280,1070,278,1100,275,1131,271,1162,265,1193,256,1221,245]},no4:{size:[1118,468],ends:[[89,229],[1029,219]],marks:[122,231,146,238,170,244,192,245,217,246,240,247,266,247,289,247,313,247,338,248,362,248,388,249,412,249,436,249,460,248,486,246,511,244,536,244,560,244,586,245,611,245,637,245,660,244,686,242,710,241,735,240,760,239,782,238,809,237,833,237,858,236,883,235,909,234,934,233,959,232,983,227,1005,223],observed:37,model:[114,223,139,232,165,238,191,242,217,244,243,245,269,246,294,247,320,248,345,248,370,248,396,248,421,248,447,248,472,247,497,247,523,247,548,246,574,246,599,245,625,244,650,244,676,243,701,242,726,242,752,241,777,240,803,238,828,237,855,235,882,233,909,230,937,227,964,222,991,213,1016,203]},no5:{size:[974,408],ends:[[77,69],[897,55]],marks:[91,74,113,81,135,85,156,90,175,94,197,94,219,94,241,94,265,93,287,93,309,93,331,93,354,93,375,92,398,92,421,92,442,92,465,91,487,91,509,91,530,90,553,90,577,90,598,89,622,89,641,88,665,86,686,84,710,82,731,81,757,79,778,77,799,74,821,71,843,67,861,63],estimated:[91,861],observed:36,model:[89,70,114,79,140,86,167,90,193,92,219,93,245,93,271,93,297,94,322,94,348,94,373,94,399,94,425,93,450,93,476,93,501,92,527,91,553,90,578,89,604,88,629,87,655,85,681,84,706,82,733,81,759,79,785,76,812,70,838,62,862,52]}};var H3=[[2.952,.523],[4.088,.335],[3.703,.364],[3.267,.255],[2.919,.416],[2.852,.5]];function wt(i,e,t,n,s=!1){let r=t==="by-sa"?"CC BY-SA":"CC BY",o=(a,l)=>`<a href="${a}" target="_blank" rel="noopener noreferrer">${l}</a>`;return"\u6444\u5F71 \xA9 "+o("https://commons.wikimedia.org/wiki/File:"+e,i)+(s?"\uFF0C\u88C1\u8FB9":"\uFF0C\u7F29\u653E")+"\u53CA\u53E0\u5408\u56FE\u91C7\u7528 "+o("https://creativecommons.org/licenses/"+t+"/"+n+"/",r+" "+n)+"\u3002"}var ks=[{id:"air",label:"\u822A\u62CD",title:"\u897F\u5357\u4FA7\u822A\u62CD",size:[1440,1980],full:"\u5168\u5854",caption:"\u6CBF\u74E6\u5784\u5F80\u4E0A\u770B\uFF0C\u6D45\u8272\u7684\u6536\u53E3\u4E0E\u6DF1\u7070\u74E6\u5761\u5728\u8FD9\u91CC\u5206\u5F00\u3002\u53EF\u62D6\u52A8\u5206\u754C\u7EBF\u6BD4\u8F83\u5C4B\u9762\u8FDB\u6DF1\u3002",credit:wt("Charlie fong","Pagoda_of_Fogong_Temple_at_Dust.jpg","by-sa","4.0",!0),spots:[["\u5854\u9876",720,481,806,414,"\u4E94\u5C42\u4FDD\u7559\u5B9E\u6D4B\u69EB\u4F4D\uFF0C\u5916\u6A90\u8F83\u7F13\uFF0C\u5F80\u810A\u69EB\u9010\u6BB5\u53D8\u9661\u3002"],["\u4E2D\u6BB5",723,937,804,483,"\u4F9D\u5256\u9762\u53CA\u822A\u62CD\u4F30\u8BFB\uFF0C\u4E09\u3001\u56DB\u5C42\u4E3B\u5761\u7684\u5E73\u5747\u5761\u89D2\u7EA6\u4E3A 25\xB0\u300127\xB0\u3002"],["\u4E0B\u6A90",724,1473,1038,567,"\u5BF9\u7167\u526F\u9636\u548C\u4E00\u5C42\u6B63\u6A90\u3002\u4E24\u9053\u5C4B\u9762\u7684\u4E0A\u7F18\u5206\u522B\u6536\u5728\u5854\u8EAB\u548C\u6697\u5C42\u5899\u811A\u3002"]]},{id:"side",label:"\u659C\u4FA7",title:"\u5317\u504F\u4E1C\u659C\u770B",size:[1152,2048],caption:"\u4ECE\u8F6C\u89D2\u5411\u4E24\u4FA7\u770B\uFF0C\u5C4B\u9762\u3001\u5E73\u5EA7\u548C\u680F\u6746\u4F9D\u6B21\u9519\u5F00\u3002\u4E0A\u4E0B\u5BF9\u7167\u4E09\u3001\u56DB\u5C42\u7684\u74E6\u53E3\u3002",credit:wt("Felix Filnkoessl","DSC08457_(48292912946).jpg","by-sa","2.0"),spots:[["\u4E0A\u6A90",557,438,754,553,"\u4E94\u5C42\u4E2D\u6BB5\u5E73\u7F13\uFF0C\u4E34\u8FD1\u89D2\u90E8\u518D\u626C\u8D77\u3002\u56DB\u5C42\u6A90\u89D2\u4E0B\u65B9\u80FD\u770B\u5230\u5E73\u5EA7\u7684\u677F\u6CBF\u3002"],["\u5E73\u5EA7",550,888,787,515,"\u6BCF\u9762\u4E09\u6839\u77ED\u67F1\u4E0E\u4E0B\u65B9\u6311\u5934\u5BF9\u9F50\u3002\u677F\u6CBF\u3001\u680F\u677F\u548C\u5706\u5F62\u6276\u624B\u5206\u522B\u5EFA\u6A21\u3002"],["\u526F\u9636",521,1320,845,395,"\u6CBF\u8F6C\u89D2\u770B\u4E24\u9053\u6A90\u7EBF\u3002\u526F\u9636\u8FDB\u6DF1\u8F83\u5927\uFF0C\u7FFC\u89D2\u62AC\u5347\u4E5F\u66F4\u660E\u663E\u3002"]]},{id:"up",label:"\u4EF0\u89C6",title:"\u897F\u5357\u5854\u89D2\u4EF0\u89C6",size:[1920,1280],caption:"\u6CBF\u753B\u9762\u4E2D\u592E\u7684\u89D2\u6881\u5411\u4E0A\u770B\uFF0C\u6BD4\u8F83\u516D\u9053\u7FFC\u89D2\u7684\u8D77\u7FD8\uFF0C\u4EE5\u53CA\u74E6\u53E3\u5411\u4E24\u4FA7\u5EF6\u4F38\u7684\u66F2\u7EBF\u3002",credit:wt("marroyo12","DSF9361-18_(24674014287).jpg","by","2.0"),spots:[["\u7FFC\u89D2",1014,264,1040,510,"\u4E09\u5C42\u8D77\u7FD8\u6700\u7F13\uFF0C\u56DB\u3001\u4E94\u5C42\u7531\u4E2D\u6BB5\u5411\u8F6C\u89D2\u9010\u6E10\u62AC\u9AD8\u3002"],["\u94FA\u4F5C",1030,630,1e3,560,"\u89D2\u6881\u7684\u4E0B\u65B9\u662F\u8F6C\u89D2\u94FA\u4F5C\u3002\u5404\u5C42\u94FA\u4F5C\u4FDD\u7559\u4EE3\u8868\u6027\u6784\u4EF6\uFF0C\u5C1A\u672A\u9010\u6735\u590D\u539F\u3002"],["\u6A90\u4E0B",1e3,981,1250,571,"\u62D6\u8FC7\u89D2\u6881\u7AEF\u5934\uFF0C\u89C2\u5BDF\u526F\u9636\u4E0E\u4E00\u5C42\u7FFC\u89D2\u7684\u66F2\u7387\u5DEE\u5F02\u3002"]]},{id:"north",label:"\u5317\u9762",title:"\u5317\u95E8\u8FD1\u4EF0",size:[1080,1440],caption:"\u4ECE\u5317\u95E8\u770B\u56DB\u5C42\u5E73\u5EA7\u548C\u516D\u9053\u6A90\u53E3\u3002\u6A21\u578B\u91C7\u7528\u89C4\u5219\u516B\u89D2\u5F62\uFF0C\u4FDD\u7559\u5B9E\u666F\u4E2D\u7684\u5DE6\u53F3\u5DEE\u5F02\u4F9B\u6BD4\u8F83\u3002",credit:wt("Yumeto","20250604_Ying_Xian_Muta_(081622).jpg","by-sa","4.0"),spots:[["\u4E0A\u6A90",552,171,671,361,"\u4ECE\u4E0B\u65B9\u770B\uFF0C\u74E6\u53E3\u4F1A\u906E\u4F4F\u4E0A\u5C42\u680F\u6746\u7684\u4E00\u90E8\u5206\u3002"],["\u5E73\u5EA7",555,606,653,440,"\u6D4B\u7ED8\u8868\u786E\u5B9A\u660E\u5C42\u5730\u683F\u5E95\u6807\u9AD8\uFF0C\u677F\u6CBF\u548C\u680F\u6746\u76F8\u5BF9\u9AD8\u5EA6\u7531\u5256\u9762\u53CA\u7167\u7247\u4F30\u8BFB\u3002"],["\u4E0B\u6A90",536,930,967,420,"\u5BF9\u7167\u526F\u9636\u98DE\u693D\u3001\u9762\u4E2D\u74E6\u5F53\u4E0E\u7FFC\u89D2\u3002\u7167\u7247\u4E24\u4FA7\u56E0\u900F\u89C6\u548C\u73B0\u72B6\u53D8\u5F62\u7565\u6709\u5DEE\u522B\u3002"]]},{id:"nw",label:"\u897F\u5317",title:"\u897F\u5317\u9762 \xB7 \u4E09\u9053\u6A90\u53E3",size:[2e3,1350],caption:"\u4ECE\u811A\u624B\u67B6\u4E0A\u65B9\u7684\u526F\u9636\u5F80\u4E0A\u770B\uFF0C\u4F9D\u6B21\u662F\u4E00\u5C42\u548C\u4E8C\u5C42\u3002\u6570\u74E6\u5F53\u65F6\uFF0C\u4E24\u7AEF\u5171\u7528\u7684\u89D2\u74E6\u53E6\u8BA1\u3002\u7167\u7247\u4E2D\u90E8\u5206\u74E6\u53E3\u53D7\u906E\u6321\uFF0C\u6A21\u578B\u6309\u6574\u5761\u5784\u8DDD\u4F30\u6392\u3002",credit:wt("\u6797\u9AD8\u5FD7","\u4E2D\u570B\u5C71\u897F\u592A\u539F\u53E4\u8E5F441.jpg","by-sa","4.0",!0),spots:[["\u526F\u9636",1200,1171,1050,254,"\u6A21\u578B\u6392 49 \u679A\u666E\u901A\u74E6\u5F53\uFF0C\u5916\u5F84\u7EA6 16.6 \u5398\u7C73\u3002\u7167\u7247\u53F3\u7AEF\u51FA\u753B\uFF0C\u7ED3\u5408\u76F8\u90BB\u673A\u4F4D\u4F30\u7B97\uFF0C\u53EF\u80FD\u76F8\u5DEE\u4E00\u679A\u3002","porch-row"],["\u4E00\u5C42",1200,856,1170,252,"\u4E24\u89D2\u4E4B\u95F4\u7EA6 42 \u679A\uFF0C\u5916\u5F84\u7EA6 16.4 \u5398\u7C73\u3002\u7AEF\u90E8\u7684\u74E6\u5F53\u4E0E\u89D2\u6881\u91CD\u53E0\uFF0C\u679A\u6570\u53EF\u80FD\u5DEE\u4E00\u679A\u3002","first-row"],["\u4E8C\u5C42",1150,294,1e3,265,"\u6A21\u578B\u6392 40 \u679A\uFF0C\u5916\u5F84\u7EA6 16.3 \u5398\u7C73\u3002\u53EF\u5728\u300C\u6A90\u4E0B\u300D\u7684\u4E8C\u5C42\u9009\u300C\u897F\u5317\u6A90\u300D\u770B\u4E24\u7AEF\u3002","second-row"]]},{id:"south",prefix:"compare",label:"\u5357\u6B63\u5C04",title:"\u5357\u7ACB\u9762",size:[1416,1888],full:"\u5168\u5854",caption:"\u53EF\u9010\u5C42\u9009\u62E9\u6A90\u53E3\uFF0C\u6BD4\u8F83\u9762\u4E2D\u51FA\u6311\u548C\u7FFC\u89D2\u8D77\u7FD8\u3002\u7EA2\u8272\u7F51\u683C\u6765\u81EA\u539F\u56FE\u3002",credit:'\u6B63\u5C04\u56FE \xA9 <a href="https://doi.org/10.3390/buildings14051472" target="_blank" rel="noopener noreferrer">Lu Shi \u7B49\uFF0C2024\uFF0C\u56FE 7</a>\uFF0C<a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>\uFF0C\u88C1\u8FB9\u5E76\u7B49\u6BD4\u914D\u51C6\u3002',measures:H3,spots:[["\u526F\u9636",708,1602,1060],["\u4E00\u5C42",708,1480,930],["\u4E8C\u5C42",708,1250,890],["\u4E09\u5C42",708,1020,836],["\u56DB\u5C42",708,800,792,null,null,"apron"],["\u4E94\u5C42",708,600,750],["\u5239\u5EA7",682,430,220,158,"\u7816\u53F0\u4E0A\u7684\u5C0F\u6D1E\u671D\u5411\u897F\u5357\u3002\u62D6\u52A8\u5206\u754C\u7EBF\uFF0C\u89C2\u5BDF\u6D1E\u53E3\u4E0B\u6CBF\u4E0E\u74E6\u5784\u4EA4\u63A5\u5904\u3002","spire"]]}];var Vi=i=>wt("Zhangzhugang","Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_"+i+".jpg","by-sa","3.0",!0),g0=i=>wt("ScareCriterion12","\u5E94\u53BF\u6728\u58542020_("+i+").jpg","by-sa","4.0"),kr=[{id:"e0",label:"\u526F\u9636",title:"\u526F\u9636 \xB7 \u5357\u9762\u4E1C\u7AEF",size:[1280,852],caption:"\u53F3\u4E0B\u65B9\u53EF\u4EE5\u770B\u5230\u300C\u91D1\u5149\u666E\u7167\u300D\u533E\u3002\u7531\u6B63\u4E2D\u7684\u5706\u67F1\u5411\u4E0A\u770B\uFF0C\u8F6C\u89D2\u94FA\u4F5C\u5411\u5357\u9762\u548C\u4E1C\u5357\u9762\u4F38\u51FA\u3002",credit:wt("Gisling","Fogong_temple_corner_dougong.JPG","by","3.0"),spots:[["\u89D2\u6881",640,152,560,300,"\u6CBF\u89D2\u6881\u4E0B\u7F18\u770B\u5411\u6A90\u53E3\u3002\u5B9E\u666F\u4E2D\u7684\u60AC\u94CE\u906E\u4F4F\u4E86\u4E00\u90E8\u5206\u6881\u5934\u3002"],["\u8F6C\u89D2\u94FA\u4F5C",650,511,904,440,"\u6CBF\u89D2\u67F1\u5411\u4E0A\u770B\u3002\u5148\u5BF9\u7167\u4E0B\u5C42\u77ED\u6831\u4E0A\u7684\u4E24\u53EA\u6597\uFF0C\u518D\u770B\u4E0A\u5C42\u957F\u6831\u4F38\u5411\u4E24\u4FA7\u7684\u5F27\u5EA6\u3002","bracket"],["\u693D\u5934",225,157,444,275,"\u4E0A\u6392\u65B9\u5934\u4E3A\u98DE\u5B50\uFF0C\u4E0B\u6392\u5706\u5934\u4E3A\u6A90\u693D\u3002\u6CBF\u5DE6\u4FA7\u6A90\u53E3\u770B\u693D\u5217\u5982\u4F55\u8F6C\u5411\u89D2\u6881\u3002"]]},{id:"e1",label:"\u4E00\u5C42",view:"east-eave",title:"\u4E00\u5C42 \xB7 \u4E1C\u9762\u5357\u7AEF",size:[1400,860],caption:"\u56FE\u4E2D\u5411\u53F3\u5EF6\u4F38\u7684\u662F\u4E1C\u9762\u6B63\u6A90\uFF0C\u5411\u5DE6\u9000\u53BB\u7684\u662F\u4E1C\u5357\u9762\u3002\u4E0A\u65B9\u4E3A\u4E8C\u5C42\u5E73\u5EA7\uFF0C\u4E0B\u65B9\u4E3A\u526F\u9636\u74E6\u9876\u3002",credit:wt("Yumeto","20250604_Ying_Xian_Muta_(081247).jpg","by-sa","4.0",!0),spots:[["\u4E0A\u4E0B\u94FA\u4F5C",865,393,681,519,"\u74E6\u53E3\u4E0A\u65B9\u662F\u4E8C\u5C42\u5E73\u5EA7\u7684\u4E09\u9053\u659C\u6831\u3002\u4E0B\u65B9\u6CBF\u89D2\u67F1\u5411\u4E0A\u770B\uFF0C\u53EF\u89C1\u4E00\u5C42\u53CC\u4E0B\u6602\u548C\u89D2\u6881\u4E0B\u7684\u77ED\u51FA\u5934\u3002","bracket"],["\u89D2\u6881",674,500,530,372,"\u4ECE\u7FFC\u89D2\u5411\u53F3\u4E0B\u65B9\u770B\uFF0C\u89D2\u6881\u4F38\u51FA\u89D2\u67F1\u4E2D\u7EBF\u3002\u89D2\u67F1\u4E0B\u90E8\u88AB\u526F\u9636\u5C4B\u9876\u906E\u6321\u3002"],["\u67F1\u5934",1028,552,528,374,"\u4ECE\u4E1C\u9762\u5357\u7AEF\u89D2\u67F1\u5F80\u53F3\u6570\uFF0C\u7B2C\u4E00\u6839\u6A90\u67F1\u7684\u94FA\u4F5C\u5C45\u4E2D\u3002\u6CBF\u680C\u6597\u3001\u4E0B\u6602\u548C\u800D\u5934\u81EA\u4E0B\u800C\u4E0A\u770B\uFF0C\u67F1\u8EAB\u88AB\u526F\u9636\u74E6\u9876\u906E\u6321\u3002","column"],["\u8865\u95F4",1220,566,356,322,"\u67F1\u5934\u53F3\u4FA7\u662F\u4E1C\u9762\u5F53\u5FC3\u95F4\u7684\u8865\u95F4\u94FA\u4F5C\u3002\u89C2\u5BDF\u680C\u6597\u4E0B\u65B9\u7684\u77ED\u7ACB\u6728\uFF0C\u4EE5\u53CA\u680C\u6597\u4E0E\u65C1\u8FB9\u67F1\u5934\u7684\u9AD8\u5DEE\u3002","bay"],["\u4FA7\u9762\u5E03\u693D",345,535,474,323,"\u6CBF\u4E1C\u5357\u9762\u659C\u5411\u4E0A\u770B\uFF0C\u65B9\u98DE\u5B50\u5934\u4E0E\u5706\u693D\u5934\u5206\u6210\u4E24\u6392\uFF0C\u5728\u7FFC\u89D2\u5904\u6E10\u6B21\u8F6C\u5411\u3002"]]},{id:"e2",label:"\u4E8C\u5C42",direction:"\u4E1C\u6A90\u5357\u7AEF",title:"\u4E8C\u5C42 \xB7 \u4E1C\u5357\u9762\u4E0E\u4E1C\u9762\u8F6C\u89D2",size:[1500,968],caption:"\u4E2D\u95F4\u4E3A\u89D2\u67F1\uFF0C\u5DE6\u4FA7\u4E3A\u4E1C\u5357\u9762\uFF0C\u53F3\u4FA7\u4E3A\u4E1C\u9762\u3002\u6CBF\u89D2\u67F1\u770B\u5411\u4E24\u4FA7\uFF0C\u6BD4\u8F83\u659C\u51FA\u7684\u4E24\u7EC4\u6602\u5634\u3002",credit:g0(6),spots:[["\u4FA7\u6602",432,448,495,348,"\u5DE6\u4FA7\u4E24\u9053\u6602\u5634\u5728\u89D2\u67F1\u4E0E\u90BB\u67F1\u4E4B\u95F4\u3002\u5B9E\u666F\u4E24\u7FFC\u7A0D\u6709\u6B6A\u95EA\uFF0C\u6A21\u578B\u6309\u5BF9\u79F0\u5173\u7CFB\u5E03\u7F6E\u3002","side-ang"],["\u89D2\u6881",755,208,580,400,"\u89C2\u5BDF\u89D2\u6881\u5934\u548C\u5706\u693D\u7684\u76F8\u5BF9\u9AD8\u5EA6\uFF0C\u4EE5\u53CA\u8F6C\u89D2\u4E24\u4FA7\u7684\u6A90\u693D\u5982\u4F55\u6536\u5934\u3002"],["\u680C\u6597",756,690,535,360,"\u89D2\u67F1\u4E0A\u65B9\u7684\u680C\u6597\u627F\u6258\u7B2C\u4E00\u8DF3\u3002\u770B\u4E24\u4FA7\u6A2A\u6831\u5982\u4F55\u5411\u4E0A\u6258\u4F4F\u659C\u51FA\u7684\u6602\u3002"]]},{id:"e3",label:"\u4E09\u5C42",direction:"\u897F\u7AEF\u8FD1\u770B",title:"\u4E09\u5C42 \xB7 \u5357\u9762\u897F\u7AEF",size:[1536,984],caption:"\u753B\u9762\u53F3\u4FA7\u60AC\u300C\u91CA\u8FE6\u5854\u300D\u533E\u7684\u662F\u5357\u9762\uFF0C\u5DE6\u4FA7\u4E3A\u897F\u5357\u9762\u3002\u4E09\u5C42\u6A90\u4E0A\u53EF\u89C1\u56DB\u5C42\u5E73\u5EA7\u3002",credit:Vi("13-01-44"),spots:[["\u8F6C\u89D2\u94FA\u4F5C",801,692,594,406,"\u5148\u627E\u89D2\u67F1\u6B63\u4E0A\u65B9\u7684\u680C\u6597\uFF0C\u518D\u770B\u89D2\u6881\u5934\u5411\u53F3\u4F38\u51FA\u7684\u8DDD\u79BB\u3002","bracket"],["\u8865\u95F4",278,708,387,307,"\u897F\u5357\u9762\u4E24\u67F1\u4E4B\u95F4\u7684\u659C\u6831\u5411\u5DE6\u53F3\u5C55\u5F00\u3002\u4E0B\u65B9\u7684\u5F69\u7ED8\u6A2A\u678B\u53EF\u4EE5\u5E2E\u52A9\u8FA8\u8BA4\u67F1\u95F4\u4F4D\u7F6E\u3002"],["\u5E73\u5EA7",797,214,710,382,"\u56DB\u5C42\u5E73\u5EA7\u4E0B\u7684\u94FA\u4F5C\u627F\u6258\u697C\u677F\u3002\u4ECE\u89D2\u671B\u67F1\u5411\u4E0B\u770B\uFF0C\u659C\u6831\u5206\u5411\u4E24\u9762\uFF0C\u6A2A\u6831\u5728\u540E\u65B9\u627F\u6258\u697C\u677F\u3002","deck"]]},{id:"e4",label:"\u56DB\u5C42",direction:"\u5357\u9762\u5168\u666F",title:"\u56DB\u5C42 \xB7 \u5357\u9762\u659C\u770B",size:[1600,960],caption:"\u753B\u9762\u6B63\u4E2D\u60AC\u300C\u5929\u4E0B\u5947\u89C0\u300D\u6A2A\u533E\u3002\u7531\u5DE6\u4FA7\u7FFC\u89D2\u6CBF\u693D\u5217\u770B\u5411\u53F3\u8FB9\u89D2\u67F1\u3002",credit:Vi("12-54-43"),spots:[["\u7FFC\u89D2\u5E03\u693D",353,393,636,455,"\u5357\u9762\u897F\u7AEF\u7684\u89D2\u6881\u5411\u5DE6\u4F38\u51FA\u3002\u6CBF\u659C\u5411\u7684\u693D\u5217\u770B\u76F8\u90BB\u4E24\u9762\u5982\u4F55\u5728\u89D2\u90E8\u4EA4\u63A5\u3002"],["\u8F6C\u89D2\u94FA\u4F5C",1314,281,496,364,"\u5357\u9762\u4E1C\u7AEF\u89D2\u67F1\u5C45\u4E2D\uFF0C\u67F1\u5934\u4E0A\u7684\u6831\u548C\u6597\u5411\u4E24\u9762\u5C55\u5F00\u3002\u5B9E\u666F\u5404\u9762\u7684\u6B6A\u95EA\u672A\u9010\u89D2\u590D\u539F\u3002"],["\u60AC\u533E",902,373,672,405,"\u300C\u5929\u4E0B\u5947\u89C0\u300D\u4E0A\u65B9\u6709\u4E09\u5904\u5C16\u5F62\u51FA\u5934\uFF0C\u4E2D\u95F4\u4E3A\u8865\u95F4\uFF0C\u4E24\u8FB9\u4E3A\u67F1\u5934\u3002\u4E0B\u88D9\u4E0E\u4E24\u679A\u6728\u51FA\u5934\u4E4B\u95F4\u6709\u4E00\u9053\u7F1D\u3002","plaques"],["\u5E73\u5EA7",863,724,548,342,"\u6CBF\u5E73\u5EA7\u8FB9\u7F18\u7684\u51FA\u5934\u6728\u5411\u4E0B\u770B\uFF0C\u6B63\u4E2D\u8865\u95F4\u7684\u4E24\u652F\u659C\u6831\u4ECE\u9996\u8DF3\u6A2A\u6831\u4E24\u7AEF\u5411\u5916\u5206\u5F00\u3002","deck"]]},{id:"e5",label:"\u4E94\u5C42",title:"\u4E94\u5C42 \xB7 \u4E1C\u9762\u5F53\u5FC3\u95F4",size:[1440,906],caption:"\u4EE5\u300C\u89C9\u6D77\u300D\u533E\u4E24\u4FA7\u7684\u67F1\u5934\u4E3A\u53C2\u7167\u3002\u4E0A\u6392\u94FA\u4F5C\u627F\u6258\u6A90\u69EB\uFF0C\u4E0B\u6392\u627F\u6258\u4E94\u5C42\u5E73\u5EA7\u3002",credit:g0(4),spots:[["\u67F1\u5934",412,265,428,343,"\u300C\u89C9\u6D77\u300D\u533E\u5DE6\u4FA7\u67F1\u5934\u7684\u680C\u6597\u4E0A\u53E0\u77ED\u6831\u3002\u6CBF\u4E0A\u65B9\u4EE4\u6831\u770B\u66FF\u6728\u4E0E\u6A90\u678B\u7684\u8FDE\u63A5\u3002"],["\u6A90\u693D",512,84,709,167,"\u5706\u693D\u5728\u6A51\u6A90\u678B\u4E0A\u65B9\u4F9D\u6B21\u6392\u5F00\u3002\u69EB\u4F4D\u6309\u6D4B\u7ED8\u6570\u636E\uFF0C\u693D\u5F84\u6309\u8FD1\u7167\u548C\u7814\u7A76\u6A21\u578B\u63A8\u5B9A\u3002"],["\u5E73\u5EA7",694,757,796,290,"\u5F53\u5FC3\u95F4\u4E0B\u65B9\u4E09\u7EC4\u94FA\u4F5C\u5206\u522B\u5BF9\u5E94\u4E24\u4FA7\u67F1\u4F4D\u548C\u4E2D\u592E\u8865\u95F4\u3002\u5BF9\u7167\u6311\u5934\u4E0E\u680C\u6597\u7684\u4E0A\u4E0B\u5173\u7CFB\u3002","deck"]]}],aa=[...kr,{id:"petals",floor:"e2",direction:"\u6A90\u53E3\u7279\u5199",view:"petals",title:"\u4E8C\u5C42 \xB7 \u4E1C\u5357\u9762\u6A90\u53E3",size:[1320,620],caption:"\u6B63\u4E2D\u7684\u6EF4\u6C34\u4E0B\u6CBF\u5206\u6210\u4E94\u74E3\u3002\u6CBF\u7740\u7EA2\u8272\u8FDE\u6A90\u5411\u4E0B\u770B\uFF0C\u98DE\u693D\u7684\u7AEF\u9762\u7070\u767D\uFF0C\u4E0B\u68F1\u9732\u51FA\u6728\u8272\u3002\u4E24\u4FA7\u74E6\u7247\u4E0A\u7684\u82B1\u7EB9\u6DF1\u6D45\u4E0D\u4E00\u3002",credit:wt("ScareCriterion12","\u5E94\u53BF\u6728\u58542020_(6).jpg","by-sa","4.0",!0),spots:[["\u6EF4\u6C34",658,284,445,250,"\u82B1\u5FC3\u4E24\u8FB9\u4F38\u51FA\u5377\u53F6\uFF0C\u4E0B\u9762\u7684\u51F8\u8FB9\u968F\u82B1\u74E3\u8D77\u4F0F\u3002\u6D45\u6D6E\u96D5\u6309\u7167\u7247\u53EF\u8FA8\u7684\u8F6E\u5ED3\u63A8\u62DF\u3002","flower"],["\u98DE\u693D",625,454,421,271,"\u65B9\u5934\u98DE\u693D\u6709\u6D45\u7070\u8272\u7AEF\u9762\u548C\u659C\u524A\u7684\u4E0B\u68F1\u3002\u5B83\u540E\u9762\u8F83\u6697\u7684\u4E00\u6392\u662F\u5706\u6A90\u693D\u3002","end-cut"]]},{id:"b2",floor:"e2",direction:"\u5357\u6A90\u897F\u7AEF",title:"\u4E8C\u5C42 \xB7 \u5357\u9762\u897F\u7AEF\u659C\u770B",size:[1800,1080],caption:"\u89D2\u67F1\u5DE6\u4FA7\u662F\u897F\u5357\u9762\uFF0C\u53F3\u4FA7\u662F\u5357\u9762\u3002\u6CBF\u89D2\u6881\u5411\u4E0B\u770B\uFF0C\u4E24\u9053\u89D2\u6602\u5411\u5DE6\u4E0B\u65B9\u4F38\u51FA\u3002",credit:Vi("12-54-25"),spots:[["\u89D2\u6602",911,533,515,379,"\u6BD4\u8F83\u4E24\u9053\u89D2\u6602\u7684\u6602\u5634\u9AD8\u5DEE\uFF0C\u518D\u770B\u4E0A\u65B9\u7684\u6728\u6784\u4EF6\u5982\u4F55\u627F\u6258\u89D2\u6881\u3002","corner-ang"],["\u4FA7\u6602",1212,475,476,352,"\u89D2\u67F1\u53F3\u4FA7\u7684\u4E24\u9053\u6602\u5634\u4ECE\u6A2A\u6831\u4E0B\u4F38\u51FA\u3002\u518D\u5F80\u53F3\u770B\uFF0C\u90BB\u67F1\u4E0A\u8FD8\u6709\u4E00\u7EC4\u6602\u5634\u3002","side-ang"],["\u67F1\u5934",1537,496,492,503,"\u6CBF\u5357\u9762\u7B2C\u4E00\u6839\u67F1\u5411\u4E0A\u627E\u680C\u6597\u3001\u4E24\u9053\u6602\u5634\u548C\u6A2A\u6831\u3002\u53F3\u8FB9\u9732\u51FA\u300C\u5929\u5BAE\u9AD8\u8073\u300D\u533E\u7684\u5DE6\u7AEF\u3002"],["\u897F\u5357\u9762",682,737,618,422,"\u8FD1\u3001\u8FDC\u4E24\u6839\u67F1\u4E0A\u7684\u6602\u5634\u6210\u5BF9\u4F38\u51FA\uFF0C\u5411\u753B\u9762\u5DE6\u4E0B\u65B9\u4F9D\u6B21\u9000\u8FDC\u3002"]]},{id:"c2",floor:"e2",direction:"\u5357\u6A90\u4E1C\u7AEF",title:"\u4E8C\u5C42 \xB7 \u5357\u9762\u4E1C\u7AEF\u8F6C\u89D2",size:[2e3,916],caption:"\u5DE6\u4FA7\u60AC\u300C\u5929\u5BAE\u9AD8\u8073\u300D\u533E\u7684\u662F\u5357\u9762\uFF0C\u53F3\u4FA7\u662F\u4E1C\u5357\u9762\u3002\u89D2\u6881\u6B63\u5BF9\u955C\u5934\uFF0C\u4E24\u4FA7\u7684\u6602\u5634\u90FD\u80FD\u770B\u5230\u3002",credit:Vi("12-54-46"),spots:[["\u89D2\u6881",1008,378,592,394,"\u6CBF\u4E24\u9762\u74E6\u5F53\u4EA4\u4F1A\u5904\u5F80\u4E0B\u770B\uFF0C\u5706\u693D\u5728\u89D2\u6881\u4E24\u4FA7\u5206\u5F00\uFF0C\u89D2\u6881\u5934\u4E0B\u65B9\u60AC\u6709\u98CE\u94CE\u3002"],["\u4FA7\u6602",1009,580,781,403,"\u4EE5\u89D2\u67F1\u4E3A\u4E2D\u5FC3\uFF0C\u5BF9\u7167\u4E24\u4FA7\u6602\u5634\u4F38\u51FA\u7684\u8DDD\u79BB\u3002\u5B9E\u666F\u4E2D\u7684\u6728\u6784\u4EF6\u6709\u4E9B\u6B6A\u95EA\uFF0C\u6A21\u578B\u6309\u4E24\u4FA7\u5BF9\u79F0\u63A8\u62DF\u3002","side-ang"],["\u60AC\u533E",345,714,683,400,"\u6A2A\u533E\u4E0A\u7F18\u5411\u5916\u503E\uFF0C\u4E0B\u7F18\u53EF\u4EE5\u770B\u5230\u4E24\u5904\u6728\u6258\u3002\u533E\u53F3\u4FA7\u662F\u5357\u9762\u7684\u67F1\u5934\u94FA\u4F5C\u3002","plaques"],["\u8865\u95F4",1699,591,580,435,"\u53F3\u4FA7\u5F69\u7ED8\u6A2A\u678B\u7684\u4E2D\u6BB5\u57AB\u6709\u4E00\u622A\u77ED\u6728\u3002\u6CBF\u77ED\u6728\u5411\u4E0A\u627E\u680C\u6597\uFF0C\u770B\u8865\u95F4\u94FA\u4F5C\u5982\u4F55\u627F\u6258\u4E0A\u65B9\u7684\u6A90\u678B\u3002"]]},{id:"nw2",floor:"e2",direction:"\u897F\u5317\u6A90",title:"\u4E8C\u5C42 \xB7 \u897F\u5317\u9762\u6574\u5761",size:[2140,958],credit:Vi("13-10-17"),caption:"\u897F\u5317\u9762\u4ECE\u5DE6\u8FB9\u7684\u89D2\u74E6\u5EF6\u4F38\u5230\u753B\u9762\u53F3\u4FA7\u7684\u8F6C\u89D2\uFF0C\u518D\u5F80\u53F3\u4E3A\u897F\u9762\u3002\u4E24\u679A\u89D2\u74E6\u95F4\u53EF\u8FA8\u8BA4\u51FA 40 \u679A\u666E\u901A\u74E6\u5F53\u3002\u5B9E\u62CD\u6A90\u7EBF\u5C40\u90E8\u6709\u8D77\u4F0F\uFF0C\u6A21\u578B\u4FDD\u7559\u89C4\u5219\u7684\u516B\u89D2\u5F62\u3002",spots:[["\u6574\u6392\u74E6\u5F53",764,502,1506,292,"\u6CBF\u7B52\u74E6\u6570\u5706\u5F62\u5F53\u9762\u3002\u76F8\u90BB\u4E24\u679A\u4E4B\u95F4\u4E0B\u51F9\u7684\u74E6\u7247\u662F\u6EF4\u6C34\uFF0C\u4E24\u7AEF\u5404\u6709\u4E00\u5904\u63A5\u5230\u89D2\u74E6\u4E0B\u65B9\u3002","row"],["\u5317\u7AEF",258,561,516,292,"\u4ECE\u5DE6\u8FB9\u7684\u89D2\u74E6\u5411\u53F3\u6570\uFF0C\u5148\u662F\u4E00\u7247\u5F27\u5F62\u6EF4\u6C34\uFF0C\u968F\u540E\u662F\u7B2C\u4E00\u679A\u666E\u901A\u74E6\u5F53\u3002","left-end"],["\u897F\u7AEF",1430,415,585,331,"\u89D2\u74E6\u987A\u7740\u5782\u810A\u7684\u65B9\u5411\u51FA\u6311\uFF0C\u5DE6\u53F3\u4E24\u7247\u6EF4\u6C34\u5411\u5185\u6536\uFF0C\u538B\u5728\u89D2\u74E6\u7684\u540E\u7F18\u4E0B\u65B9\u3002","right-end"]]},{id:"b3",floor:"e3",direction:"\u4E1C\u7AEF\u8F6C\u89D2",title:"\u4E09\u5C42 \xB7 \u5357\u9762\u4E1C\u7AEF\u8F6C\u89D2",size:[1600,1e3],caption:"\u5DE6\u4FA7\u7AD6\u533E\u6302\u5728\u5357\u9762\uFF0C\u53F3\u4FA7\u6A2A\u533E\u6302\u5728\u4E1C\u5357\u9762\u3002\u6B63\u4E2D\u89D2\u67F1\u4E0A\u7684\u94FA\u4F5C\u5411\u4E24\u9762\u5C55\u5F00\uFF0C\u4E0A\u65B9\u53EF\u89C1\u56DB\u5C42\u5E73\u5EA7\u4E0B\u7684\u680C\u6597\u3002",credit:Vi("12-46-36"),spots:[["\u8F6C\u89D2",791,608,874,434,"\u6CBF\u89D2\u67F1\u5411\u4E0A\u770B\uFF0C\u7B2C\u4E00\u8DF3\u548C\u7B2C\u4E8C\u8DF3\u5DE6\u53F3\u90FD\u6709\u659C\u51FA\u7684\u6831\u3002\u518D\u770B\u89D2\u6881\u4E24\u65C1\u5411\u5916\u6311\u51FA\u7684\u5C16\u5934\u3002","bracket"],["\u98CE\u94CE",843,395,424,320,"\u89D2\u6881\u4E0B\u60AC\u7740\u98CE\u94CE\uFF0C\u906E\u4F4F\u4E86\u8F6C\u89D2\u94FA\u4F5C\u7684\u4E0A\u90E8\u3002\u62D6\u52A8\u5206\u754C\u7EBF\u53EF\u770B\u6E05\u6A21\u578B\u4E2D\u7684\u627F\u6258\u5173\u7CFB\u3002"],["\u51FA\u5934",548,531,411,271,"\u5DE6\u4FA7\u6A90\u678B\u4E0B\u6709\u4E24\u5904\u5C16\u5934\uFF0C\u5206\u522B\u671D\u89D2\u67F1\u548C\u5357\u9762\u90BB\u67F1\u7684\u65B9\u5411\u4F38\u51FA\u3002","tips"],["\u693D\u5934",289,439,493,234,"\u74E6\u53E3\u4E0B\u65B9\u7684\u65B9\u5934\u662F\u98DE\u5B50\uFF0C\u4E0B\u4E00\u6392\u5706\u5934\u662F\u6A90\u693D\u3002"]]},{id:"c3",floor:"e3",direction:"\u897F\u7AEF\u659C\u770B",title:"\u4E09\u5C42 \xB7 \u5357\u9762\u897F\u7AEF\u659C\u770B",size:[1900,1133],caption:"\u4ECE\u4E1C\u5357\u4FA7\u659C\u770B\u5357\u9762\uFF0C\u5DE6\u4FA7\u6A90\u53E3\u6CBF\u897F\u5357\u9762\u5411\u8FDC\u5904\u5EF6\u4F38\u3002\u53F3\u4FA7\u300C\u91CB\u8FE6\u5854\u300D\u7AD6\u533E\u5411\u6A90\u5916\u503E\u659C\u3002",credit:Vi("12-54-28"),spots:[["\u7FFC\u89D2",440,510,811,549,"\u6CBF\u5DE6\u4FA7\u6A90\u53E3\u5411\u4E0A\u770B\uFF0C\u693D\u5934\u9010\u6E10\u8F6C\u5411\u89D2\u6881\u3002\u98DE\u5B50\u548C\u6A90\u693D\u7684\u7AEF\u5934\u5728\u89D2\u90E8\u5F62\u6210\u4E24\u6761\u5F27\u7EBF\u3002"],["\u8F6C\u89D2",867,557,608,456,"\u4ECE\u89D2\u67F1\u9876\u7AEF\u770B\u659C\u6831\u5982\u4F55\u5206\u5411\u4E24\u9762\u3002\u53F3\u4E0A\u65B9\u662F\u5357\u9762\u67F1\u5934\uFF0C\u5DE6\u4E0B\u65B9\u662F\u897F\u5357\u9762\u67F1\u5934\u3002","bracket"],["\u897F\u5357\u9762",510,788,589,525,"\u987A\u7740\u6A2A\u678B\u5BFB\u627E\u76F8\u90BB\u4E24\u67F1\u4E4B\u95F4\u7684\u659C\u6831\u3002\u8D8A\u9760\u8FD1\u753B\u9762\u5DE6\u4FA7\uFF0C\u94FA\u4F5C\u7684\u51FA\u6311\u8D8A\u5BB9\u6613\u4ECE\u4FA7\u9762\u770B\u6E05\u3002"],["\u60AC\u533E",1424,512,619,661,"\u300C\u91CB\u8FE6\u5854\u300D\u7AD6\u533E\u4E0A\u7F18\u9760\u8FD1\u6A90\u693D\uFF0C\u4E0B\u7F18\u60AC\u5728\u95E8\u4E0A\u3002\u533E\u9762\u5916\u503E\u7684\u89D2\u5EA6\u4F9D\u636E\u591A\u5F20\u659C\u62CD\u7167\u7247\u63A8\u5B9A\u3002","plaques"]]},{id:"b4",floor:"e4",direction:"\u4E1C\u5357\u8FD1\u770B",title:"\u56DB\u5C42 \xB7 \u5929\u4E0B\u5947\u89C0",size:[1960,1136],credit:Vi("12-46-36"),caption:"\u4ECE\u4E1C\u5357\u4FA7\u8FD1\u770B\u5F53\u5FC3\u95F4\u3002\u4E24\u8DF3\u534E\u6831\u7684\u7AEF\u5934\u5411\u4E0B\u6536\u5706\uFF0C\u5C16\u5F62\u51FA\u5934\u5728\u66F4\u9AD8\u4E00\u5C42\uFF0C\u4E0E\u4EE4\u6831\u76F8\u4EA4\u3002",spots:[["\u60AC\u533E",982,626,1556,777,"\u770B\u533E\u9876\u4E0E\u4E09\u6512\u94FA\u4F5C\u4E4B\u95F4\u7684\u7A7A\u9699\u3002\u533E\u9762\u4E0A\u7F18\u5411\u5916\u503E\u7EA6 43\xB0\uFF0C\u5DE6\u53F3\u5404\u6709\u4E00\u65B9\u7AD6\u533E\u3002","plaques"],["\u94FA\u4F5C",1056,388,845,467,"\u6B63\u4E2D\u300C\u6B66\u300D\u5B57\u4E0A\u65B9\u662F\u8865\u95F4\u94FA\u4F5C\u3002\u6CBF\u4E24\u4FA7\u4EE4\u6831\u5411\u4E2D\u95F4\u770B\uFF0C\u5C16\u5634\u4E0A\u76AE\u659C\u524A\uFF0C\u8584\u7AEF\u5411\u524D\u4F38\u51FA\u3002","bracket"],["\u95E8\u7C2A",975,881,939,459,"\u6A2A\u678B\u524D\u9732\u51FA\u4E24\u5757\u77ED\u6728\uFF0C\u7AEF\u90E8\u5E26\u69FD\u3002\u4E0B\u88D9\u6709\u8D77\u4F0F\uFF0C\u80CC\u9762\u627F\u6258\u505A\u6CD5\u6309\u7167\u7247\u63A8\u62DF\u3002","tips"]]},{id:"c4",floor:"e4",direction:"\u897F\u5357\u4EF0\u770B",title:"\u56DB\u5C42 \xB7 \u67F1\u5934\u4E0E\u4E0A\u6846",size:[2016,1272],credit:Vi("13-01-44"),caption:"\u4ECE\u897F\u5357\u4FA7\u770B\u4E3B\u533E\u5916\u7FFB\u7684\u4FA7\u5E2E\u3002\u4E0A\u6846\u4ECE\u4E24\u8FB9\u7684\u67F1\u5934\u94FA\u4F5C\u524D\u7ECF\u8FC7\uFF0C\u4E2D\u592E\u8865\u95F4\u85CF\u5728\u533E\u540E\u3002",spots:[["\u60AC\u533E",1048,655,1680,1040,"\u770B\u4E24\u4FA7\u5377\u5934\u4E0E\u76F8\u90BB\u5C0F\u533E\u4E4B\u95F4\u7684\u7F1D\u9699\u3002\u4E0A\u65B9\u5C16\u5634\u4F38\u5411\u6A90\u5916\uFF0C\u533E\u6846\u4E0E\u534E\u6831\u5206\u5F00\u3002","plaques"],["\u94FA\u4F5C",1015,444,1082,602,"\u9760\u8FD1\u4E0A\u6846\u7684\u662F\u4E8C\u8DF3\u6597\u3002\u5176\u4E0A\uFF0C\u5C16\u5F62\u800D\u5934\u4E0E\u4EE4\u6831\u540C\u5C42\u3002\u4E24\u8DF3\u6597\u5FC3\u8DDD\u67F1\u8F74\u5206\u522B\u4E3A 480 \u548C 810 \u6BEB\u7C73\u3002","bracket"],["\u67F1\u5934",633,345,771,473,"\u4ECE\u300C\u9D08\u5854\u300D\u53F3\u4E0A\u65B9\u5411\u5185\u770B\uFF0C\u897F\u4FA7\u67F1\u5934\u94FA\u4F5C\u4E0A\u65B9\u6709\u4E00\u6392\u627F\u6258\u6A90\u678B\u7684\u6563\u6597\u3002","column"]]}];var mc=ks.find(i=>i.id==="nw"),vc=["\u526F\u9636","\u4E00\u5C42","\u4E8C\u5C42","\u4E09\u5C42","\u56DB\u5C42","\u4E94\u5C42"],x0={so:["\u5357","\u897F\u7AEF","\u4E1C\u7AEF",wt("ScareCriterion12","\u5E94\u53BF\u6728\u58542020_(2).jpg","by-sa","4.0",!0)],se:["\u4E1C\u5357","\u5357\u7AEF","\u4E1C\u7AEF",wt("Yumeto","20250604_Ying_Xian_Muta_(080826).jpg","by-sa","4.0",!0)],ea:["\u4E1C","\u5357\u7AEF","\u5317\u7AEF",wt("Yumeto","20250604_Ying_Xian_Muta_(081247).jpg","by-sa","4.0",!0)],ne:["\u4E1C\u5317","\u4E1C\u7AEF","\u5317\u7AEF",wt("Yumeto","20250604_Ying_Xian_Muta_(081325).jpg","by-sa","4.0",!0)],no:["\u5317","\u4E1C\u7AEF","\u897F\u7AEF",wt("Yumeto","20250604_Ying_Xian_Muta_(081622).jpg","by-sa","4.0",!0)],nw:["\u897F\u5317","\u5317\u7AEF","\u897F\u7AEF",wt("Zhangzhugang","Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-10-29.jpg","by-sa","3.0",!0)],we:["\u897F","\u5317\u7AEF","\u5357\u7AEF",wt("Yumeto","20250604_Ying_Xian_Muta_(081824).jpg","by-sa","4.0",!0)],sw:["\u897F\u5357","\u897F\u7AEF","\u5357\u7AEF",wt("\u6797\u9AD8\u5FD7","\u4E2D\u570B\u5C71\u897F\u592A\u539F\u53E4\u8E5F431.jpg","by-sa","4.0",!0)]},gc={se0:"\u4E1C\u7AEF\u9970\u4EF6\u906E\u6321\u5C40\u90E8\uFF0C\u6CBF\u6EF4\u6C34\u7684\u51F9\u5F27\u590D\u6838\u3002",se1:"\u4E24\u7AEF\u4E0E\u76F8\u90BB\u5761\u9762\u6709\u91CD\u53E0\uFF0C\u5357\u7AEF\u524D\u4E24\u5784\u8F83\u5BC6\u3002",se2:"\u4E1C\u7AEF\u810A\u9970\u4E24\u8FB9\u5747\u6709\u5706\u5F53\uFF0C\u672B\u7247\u6EF4\u6C34\u5728\u7B2C\u56DB\u5341\u679A\u548C\u89D2\u74E6\u4E4B\u95F4\u3002",se3:"\u4E1C\u4FA7\u7AEF\u90E8\u89D2\u74E6\u53D7\u5230\u906E\u6321\uFF0C\u7ED3\u5408\u4E1C\u9762\u7167\u7247\u590D\u6838\u3002",se4:"\u5357\u7AEF\u4E09\u679A\u95F4\u8DDD\u6536\u7A84\uFF0C\u9AD8\u5904\u7EB9\u9970\u96BE\u8FA8\u3002",se5:"\u5357\u7AEF\u9996\u679A\u4E0E\u89D2\u74E6\u76F8\u90BB\uFF0C\u7EA6\u6709 29 \u679A\u666E\u901A\u74E6\u5F53\uFF0C\u7AEF\u90E8\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",ea0:"\u5357\u7AEF\u89D2\u74E6\u4E0E\u9996\u679A\u666E\u901A\u74E6\u5F53\u4E4B\u95F4\u53EF\u8FA8\u4E00\u7247\u5BBD\u6EF4\u6C34\uFF0C\u8FD1\u4E2D\u6BB5\u6570\u679A\u53D7\u9AD8\u5149\u5F71\u54CD\u3002",ea1:"\u4E24\u7AEF\u5148\u6536\u5BC6\uFF0C\u89D2\u74E6\u4E0E\u7B2C\u4E00\u679A\u4E4B\u95F4\u7565\u5BBD\u3002",ea2:"\u5317\u7AEF\u810A\u9970\u5728\u5012\u6570\u4E24\u5784\u4E4B\u95F4\uFF0C\u672B\u7247\u6EF4\u6C34\u63A5\u5230\u6700\u5916\u7684\u89D2\u74E6\u3002",ea3:"\u5357\u7AEF\u7B2C\u4E00\u679A\u53D7\u89D2\u9970\u906E\u6321\uFF0C\u7ED3\u5408\u76F8\u90BB\u4E1C\u5357\u9762\u659C\u7167\u8BFB\u6570\u3002",ea4:"\u5357\u7AEF\u53CD\u5149\uFF0C\u5317\u7AEF\u4EE5\u89D2\u74E6\u524D\u7684\u51F9\u5F27\u4E3A\u754C\u3002",ea5:"\u5317\u7AEF\u4E24\u679A\u6A2A\u5411\u538B\u7F29\uFF0C\u5916\u5F84\u6309\u4E2D\u6BB5\u8F6E\u5ED3\u4F30\u8BFB\u3002",we0:"\u4E2D\u6BB5\u5784\u8DDD\u8F83\u5927\uFF0C\u5357\u4FA7\u9010\u6E10\u6536\u7D27\u3002\u6CBF\u4E24\u7FFC\u9010\u679A\u590D\u70B9\u4E3A 48 \u679A\u3002",we1:"\u5317\u7AEF\u4E0E\u89D2\u9970\u6709\u906E\u6321\uFF0C\u5357\u7AEF\u6EF4\u6C34\u9010\u6E10\u62AC\u8D77\uFF0C\u7AEF\u90E8\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",we2:"\u7ED3\u5408 2013 \u5E74\u897F\u9762\u8FD1\u7167\uFF0C\u6CBF\u6EF4\u6C34\u5F27\u7EBF\u6838\u5BF9\u7EA6 40 \u679A\uFF0C\u89D2\u9970\u906E\u6321\u5904\u4E3A\u4F30\u8BFB\u3002",we3:"2013 \u5E74\u8FD1\u7167\u4E24\u89D2\u95F4\u53EF\u6570 39 \u679A\uFF0C2025 \u5E74\u4EF0\u89C6\u5357\u7AEF\u4E0E\u89D2\u9970\u91CD\u53E0\uFF0C\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",we4:"\u7ED3\u5408 2013 \u5E74\u8FD1\u7167\uFF0C\u6838\u5BF9\u5317\u7AEF\u6EF4\u6C34\u4E0E\u89D2\u74E6\u7684\u5206\u754C\uFF0C\u7AEF\u90E8\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",we5:"2013 \u5E74\u8FD1\u7167\u53EF\u8FA8 29 \u679A\uFF0C\u4EF0\u89C6\u5357\u7AEF\u6700\u540E\u4E00\u9053\u8F6E\u5ED3\u4E0E\u89D2\u74E6\u91CD\u53E0\uFF0C\u5408\u5E76\u8BA1\u4F5C\u89D2\u74E6\u3002",so0:"\u4EE5\u5357\u9762\u6B63\u5C04\u56FE\u4E3A\u51C6\uFF0C\u4E24\u7AEF\u53C2\u7167 2008 \u5E74\u6797\u9AD8\u5FD7\u6B63\u9762\u7167\u7247\u3002\u683C\u7EBF\u906E\u6321\u5904\u4F30\u8BFB\uFF0C\u5BB9\u8BB8\u76F8\u5DEE\u4E00\u679A\u3002",so1:"\u53F3\u7AEF\u5C11\u91CF\u6811\u679D\u906E\u6321\uFF0C\u7ED3\u5408\u5357\u9762\u659C\u7167\u590D\u6838\u3002",so2:"\u53E6\u4EE5 2013 \u5E74\u8FD1\u7167\u590D\u6838\uFF0C\u897F\u4FA7\u8FB9\u5784\u4E0E\u89D2\u74E6\u91CD\u53E0\u3002",so3:"\u89D2\u74E6\u81F3\u9996\u679A\u7684\u95F4\u8DDD\u4E24\u7AEF\u4E0D\u4E00\uFF0C\u53C2\u8003 2013 \u5E74\u5357\u7ACB\u9762\u8FD1\u7167\u3002",so4:"\u4E24\u7AEF\u9AD8\u5149\u906E\u6321\uFF0C\u7ED3\u5408\u5357\u504F\u4E1C\u4EF0\u89C6\u4F30\u6392\u3002",so5:"\u8F6C\u89D2\u5904\u8F6E\u5ED3\u91CD\u5408\uFF0C\u7ED3\u5408\u4EF0\u89C6\u590D\u6838\uFF0C\u53EF\u80FD\u76F8\u5DEE\u4E00\u679A\u3002",no0:"\u6CBF\u4E24\u7AEF\u89D2\u74E6\u81F3\u4E2D\u592E\u9010\u679A\u590D\u6838\uFF0C\u4E1C\u7AEF\u62AC\u8D77\u8F83\u660E\u663E\uFF0C\u897F\u7AEF\u53D7\u4EAE\u5149\u5E72\u6270\u3002",no1:"\u4E1C\u5317\u89D2\u4E0B\u65B9\u53EF\u89C1\u9996\u679A\u666E\u901A\u5F53\u9762\uFF0C\u897F\u7AEF\u4E0E\u89D2\u74E6\u95F4\u9699\u8F83\u7A84\u3002",no2:"\u4E1C\u7AEF\u8D77\u7FD8\u540E\u6570\u679A\u504F\u4F4E\uFF0C\u4E2D\u6BB5\u6E10\u5411\u897F\u62AC\u8D77\uFF0C\u4E0D\u5B9C\u6309\u6C34\u5E73\u76F4\u7EBF\u6392\u74E6\u3002",no3:"\u4E1C\u7AEF\u7B2C\u4E8C\u5784\u4E0E\u89D2\u9970\u91CD\u53E0\u3002\u53E6\u6838\u5317\u504F\u4E1C\u659C\u7167\uFF0C\u53EF\u8FA8\u7EA6 39 \u81F3 40 \u679A\uFF0C\u6682\u53D6 39 \u679A\u3002",no4:"\u5411\u897F\u7AEF\u8FFD\u8E2A\u6EF4\u6C34\u4E0B\u6CBF\uFF0C\u7ED3\u5408\u5317\u504F\u4E1C\u673A\u4F4D\u6821\u9A8C\u4E24\u89D2\uFF0C\u8FB9\u7F18\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",no5:"\u636E\u5929\u7A7A\u886C\u51FA\u7684\u7B52\u74E6\u8F6E\u5ED3\u4F30\u6392\uFF0C\u4E1C\u897F\u4E24\u7AEF\u4E0E\u89D2\u74E6\u91CD\u53E0\uFF0C\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",nw3:"\u5317\u7AEF\u89D2\u74E6\u53D7\u900F\u89C6\u538B\u7F29\uFF0C\u7ED3\u5408\u53E6\u4E00\u5F20\u897F\u9762\u8FD1\u7167\u6838\u5BF9\u3002",nw4:"\u4ECE\u5317\u7AEF\u6570\u7B2C\u4E5D\u5784\u7684\u5F53\u9762\u6709\u6697\u7F3A\u53E3\uFF0C\u4E24\u4FA7\u6EF4\u6C34\u4ECD\u8FDE\u7EED\u3002",nw5:"\u5317\u7AEF\u4E0E\u89D2\u74E6\u91CD\u53E0\uFF0C\u6309\u540C\u5C42\u53E6\u4E00\u89D2\u5EA6\u4F30\u6392\u3002",ne0:"\u89D2\u9970\u6321\u4F4F\u4E86\u4E24\u7AEF\uFF0C\u56FE\u4E2D\u865A\u7EBF\u8868\u793A\u4F30\u8BFB\u4F4D\u7F6E\u3002",ne1:"\u4E1C\u7AEF\u6709\u4E00\u679A\u88AB\u906E\u6321\uFF0C\u7ED3\u5408\u504F\u4E1C\u673A\u4F4D\u4F30\u6392\u3002",ne2:"\u9760\u8FD1\u4E24\u7AEF\u7684\u51E0\u5784\u6BD4\u4E2D\u95F4\u5BC6\uFF0C\u6EF4\u6C34\u4E5F\u968F\u4E4B\u6536\u7A84\u3002",ne3:"\u4E1C\u7AEF\u89D2\u74E6\u4E0E\u7B2C\u4E00\u679A\u76F8\u90BB\uFF0C\u7ED3\u5408\u5317\u9762\u659C\u89C6\u6838\u5BF9\u3002",ne4:"\u5317\u7AEF\u53D7\u906E\u6321\uFF0C\u8BA1\u6570\u53EF\u80FD\u76F8\u5DEE\u4E00\u679A\u3002",ne5:"\u6700\u5916\u4E00\u5784\u7684\u8F6E\u5ED3\u8F83\u6A21\u7CCA\uFF0C\u7EB9\u6837\u501F\u7528\u4E0B\u5C42\u8FD1\u7167\u3002",sw0:"\u811A\u624B\u67B6\u906E\u6321\uFF0C\u53E6\u636E\u65E0\u67B6\u659C\u7167\u4F30\u6392\uFF0C\u53EF\u80FD\u76F8\u5DEE\u4E24\u679A\u3002",sw1:"\u5411\u5357\u7AEF\u770B\uFF0C\u6EF4\u6C34\u7684\u5F27\u7EBF\u968F\u7B52\u74E6\u9010\u6E10\u62AC\u8D77\u3002",sw2:"\u6309\u7B52\u74E6\u4E2D\u7EBF\u590D\u6838\u4E24\u7FFC\uFF0C\u7AEF\u90E8\u8BA1\u6570\u53EF\u80FD\u76F8\u5DEE\u4E00\u679A\u3002",sw3:"\u89D2\u74E6\u4E0E\u666E\u901A\u74E6\u5F53\u7684\u5206\u754C\u6A21\u7CCA\uFF0C\u4F30\u8BFB\u4E3A 38 \u81F3 39 \u679A\u3002",sw4:"\u6CBF\u5706\u5F53\u4E0B\u65B9\u7684\u660E\u6697\u76F8\u95F4\u5904\u590D\u6838\u95F4\u8DDD\uFF0C\u89D2\u7AEF\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",sw5:"\u89D2\u74E6\u4E0E\u4E24\u65C1\u7684\u7B52\u74E6\u7565\u6709\u91CD\u53E0\uFF0C\u7AEF\u90E8\u53EF\u80FD\u5DEE\u4E00\u679A\u3002"},_0=["hip-porch","hip-one","hip-beast","hip-three","hip-low","hip-five"],y0=[["\u810A\u7AEF",565,1070,390,228,"\u526F\u9636\u810A\u517D\u7ACB\u5728\u810A\u7AEF\uFF0C\u5957\u517D\u5219\u5728\u74E6\u5F53\u4E0B\u65B9\u3002\u5B9E\u62CD\u4E2D\u811A\u624B\u67B6\u906E\u4F4F\u4E86\u90E8\u5206\u74E6\u53E3\u3002","ridge"],["\u810A\u7AEF",656,802,356,202,"\u6CBF\u5DE6\u4FA7\u8F6E\u5ED3\u8FA8\u8BA4\u810A\u517D\u548C\u5411\u5916\u63A2\u51FA\u7684\u5957\u517D\u3002\u538B\u9876\u74E6\u5411\u540E\u63A5\u5165\u5C4B\u9762\u3002","ridge"],["\u810A\u517D",304,378,548,274,"\u6247\u5F62\u51A0\u9970\u4E0B\u65B9\u53EF\u89C1\u5F20\u5F00\u7684\u517D\u53E3\u3002\u987A\u7740\u517D\u5EA7\u5411\u53F3\u770B\uFF0C\u6D45\u8272\u53E0\u74E6\u5939\u5728\u4E24\u9053\u7070\u74E6\u4E4B\u95F4\u3002","ridge"],["\u53E0\u74E6",314,364,525,287,"\u810A\u5EA7\u524D\u7F18\u7565\u5FAE\u503E\u659C\uFF0C\u4FA7\u9762\u8584\u74E6\u5C42\u5C42\u76F8\u53E0\uFF0C\u6700\u4E0A\u65B9\u7684\u538B\u9876\u74E6\u5206\u6BB5\u642D\u63A5\u3002","ridge"],["\u5377\u5C3E",307,274,473,254,"\u56DB\u5C42\u810A\u517D\u8EAB\u5F62\u4F4E\uFF0C\u5934\u90E8\u4EF0\u8D77\uFF0C\u80CC\u540E\u6709\u5185\u5377\u7684\u77ED\u5C3E\u3002\u4E0B\u65B9\u7684\u7B52\u74E6\u6CBF\u810A\u811A\u642D\u63A5\u3002","ridge"],["\u7275\u94FE",473,347,594,292,"\u4E94\u5C42\u810A\u7AEF\u4EE5\u5706\u74E6\u5C01\u5934\u3002\u94C1\u94FE\u4ECE\u9760\u5185\u7684\u4E00\u6BB5\u810A\u80CC\u5F15\u5411\u5854\u5239\uFF0C\u6A90\u4E0B\u4ECD\u6709\u5957\u517D\u3002","ridge"]],v0=i=>Number((i/10).toFixed(1));function G3(i){let e=i.slice(0,2),t=Number(i[2]),[n,s,r,o]=x0[e],a=i==="so0"?ks.find(w=>w.id==="south").credit:o,{size:l,ends:c,marks:h,estimated:u,observed:f,model:d}=of[i],g=qn.ordinaryPerFace[t],v=v0(qn.diameterMm[t]),m=v0(2*Math.tan(Math.PI/8)*qn.eaveRadiusMm[t]/(g+1)),[[p,b],[x,_]]=c,T=x-p,E=`\u6A21\u578B\u540C\u5C42\u6BCF\u9762\u63A8\u6392 ${g} \u679A\uFF0C\u89D2\u74E6\u53E6\u8BA1\u3002\u5916\u5F84\u7EA6 ${v} \u5398\u7C73\uFF0C\u57FA\u51C6\u4E2D\u5FC3\u8DDD\u7EA6 ${m} \u5398\u7C73\u3002${t===5?"\u4E94\u5C42\u5404\u9762\u5F71\u50CF\u4F30\u8BFB\u5DEE\u5F02\u8F83\u5927\u3002":""}`,A=h?.[2*Math.floor(f/2)+1]??(b+_)/2,P=[[s,p+.085*T,b,.31*T,.19*T,gc[i]+" \u4E24\u679A\u5706\u5F53\u4E4B\u95F4\u7684\u51F9\u5F27\u4E3A\u6EF4\u6C34\u3002","left-end"],["\u4E2D\u6BB5",(p+x)/2,A,.38*T,.19*T,E,"row"],[r,x-.085*T,_,.31*T,.19*T,gc[i]+" \u6700\u5916\u4E00\u7247\u6EF4\u6C34\u6536\u5728\u89D2\u74E6\u4E0B\u65B9\u3002","right-end"]];return e==="nw"&&P.push(y0[t]),i==="nw4"&&(P[0]=[s,h[14],h[15],T*.36,T*.205,gc[i],"left-end"]),{id:i,face:e,level:t,marks:h,estimated:u,observed:f,model:d,count:g,full:"\u6574\u5761",size:l,spots:P,credit:a,direction:vc[t],title:n+"\u9762 \xB7 "+vc[t],caption:E+gc[i],view:{se2:"se-hip",ea2:"se-hip",we0:"west-porch",nw4:"nw-high",ne2:"ne-tile",sw3:"sw-tile"}[i]}}var W3=[mc,mc,aa.find(i=>i.id==="nw2")].map((i,e)=>({...i,prefix:i.id,id:["nw-porch","nw-first","nw-second"][e],title:"\u897F\u5317\u9762 \xB7 "+vc[e],direction:vc[e],face:"nw",level:e,count:qn.ordinaryPerFace[e],initialSpot:e===2?"row":mc.spots[e][6],spots:[...e===2?i.spots:[mc.spots[e]],y0[e]],view:e===2?"nw-tile":void 0})),la=[...W3,...Object.keys(of).map(G3)];function b0(i){return Object.entries(x0).map(([e,[t]])=>({id:la.find(s=>s.face===e&&s.level===i.level).id,label:t,face:e}))}function af(i,e=!1){let[t,n]=i.size,s=e?i.model:i.marks,r=t/(s.length/2+1)*.84,o=[];for(let a=0;a<s.length;a+=2){let l=s[a],c=s[a+1],h=a/2+1,u=s.length/2,f=h===1||h===u||h%5===0&&u-h>1,d=c>n-2.1*r?-1:1,g=f?1.25:.87,v=!e&&i.estimated?.includes(l)?' stroke-dasharray="4 3"':"";o.push(`<path d="M${l} ${c+.42*r*d} V${c+g*r*d}"${v}/>`),f&&o.push(`<text x="${l}" y="${c+1.83*r*d}">${h}</text>`)}return`<svg aria-hidden="true" hidden class="fo-ticks ${e?"fo-projected":"fo-original"}" viewBox="0 0 ${t} ${n}" stroke-width="${r*.085}" font-size="${r*.8}">${o.join("")}</svg>`}var M0=i=>wt("ScareCriterion12","\u5E94\u53BF\u6728\u58542020_("+i+").jpg","by-sa","4.0",!0),xc=[{id:"porch",label:"\u526F\u9636",title:"\u526F\u9636 \xB7 \u67F1\u4E0E\u6A2A\u678B",view:"frame",size:[1e3,1e3],caption:"\u6CBF\u4E1C\u9762\u4E24\u6839\u5706\u67F1\u770B\u5411\u67F1\u9876\uFF0C\u6BD4\u8F83\u67F1\u8EAB\u7C97\u7EC6\u3001\u6A2A\u678B\u9AD8\u5EA6\u548C\u4E24\u67F1\u95F4\u7684\u94FA\u4F5C\u3002",credit:wt("Yumeto","20250604_Ying_Xian_Muta_(081247).jpg","by-sa","4.0",!0),spots:[["\u67F1\u5934",205,380,365,410,"\u770B\u67F1\u5934\u5982\u4F55\u63A5\u4F4F\u6A2A\u678B\uFF0C\u680C\u6597\u53C8\u5982\u4F55\u627F\u6258\u4E0A\u65B9\u7684\u6831\u3002"],["\u6A2A\u678B",502,360,784,386,"\u6CBF\u6A2A\u678B\u770B\u5411\u4E24\u7AEF\uFF0C\u6BD4\u8F83\u67F1\u9876\u4E0E\u678B\u5E95\u76F8\u63A5\u7684\u4F4D\u7F6E\u3002"],["\u8865\u95F4",502,285,390,334,"\u4EE5\u6B63\u4E2D\u51FA\u8DF3\u7684\u534E\u6831\u4E3A\u51C6\uFF0C\u6BD4\u8F83\u680C\u6597\u3001\u5DE6\u53F3\u6A2A\u6831\u548C\u6831\u773C\u58C1\u5F69\u753B\u7684\u4EA4\u63A5\u4F4D\u7F6E\u3002","bay"]]},{id:"beam",label:"\u67F1\u5934",title:"\u4E94\u5C42 \xB7 \u67F1\u5934\u94FA\u4F5C",view:"beam",size:[1e3,1e3],caption:"\u4E1C\u9762\u6A90\u4E0B\uFF0C\u6CBF\u5706\u67F1\u5411\u4E0A\u770B\u680C\u6597\u3001\u6A2A\u6831\u548C\u627F\u6258\u693D\u5B50\u7684\u678B\u6728\u3002",credit:M0(4),spots:[["\u67F1\u9876",635,655,491,410,"\u5BF9\u7167\u5706\u67F1\u6536\u5934\u7684\u8F6E\u5ED3\u548C\u6A2A\u678B\u8DE8\u8FC7\u67F1\u8EAB\u7684\u9AD8\u5EA6\u3002"],["\u680C\u6597",634,544,445,380,"\u680C\u6597\u4F4D\u4E8E\u94FA\u4F5C\u5E95\u90E8\u3002\u6BD4\u8F83\u6597\u5E95\u5BBD\u5EA6\u4E0E\u67F1\u5F84\u3002"],["\u693D\u4E0B",628,221,638,402,"\u4E0A\u90E8\u77ED\u6597\u627F\u6258\u901A\u957F\u678B\u6728\uFF0C\u678B\u4E0A\u53EF\u89C1\u4E00\u6392\u6A90\u693D\u3002"]]},{id:"corner",label:"\u8F6C\u89D2",title:"\u4E8C\u5C42 \xB7 \u8F6C\u89D2\u94FA\u4F5C",view:"joint",size:[1e3,1e3],caption:"\u4E1C\u9762\u4E0E\u4E1C\u5357\u9762\u5728\u6B64\u76F8\u4EA4\u3002\u987A\u7740\u89D2\u67F1\u770B\u4E24\u9053\u6A2A\u678B\u8F6C\u6298\uFF0C\u518D\u770B\u4E0A\u65B9\u659C\u51FA\u7684\u6831\u548C\u6602\u3002",credit:M0(6),spots:[["\u89D2\u67F1",493,757,511,388,"\u4E24\u9053\u6A2A\u678B\u5728\u89D2\u67F1\u5904\u76F8\u63A5\u3002\u53EF\u62D6\u52A8\u5206\u754C\u7EBF\u67E5\u770B\u67F1\u9876\u4E0E\u678B\u7AEF\u3002"],["\u680C\u6597",483,619,462,305,"\u6BD4\u8F83\u680C\u6597\u4E0E\u67F1\u5934\u76F8\u63A5\u7684\u4F4D\u7F6E\uFF0C\u4EE5\u53CA\u4E24\u4FA7\u77ED\u6831\u7684\u5C3A\u5EA6\u3002"],["\u659C\u6831",493,407,846,489,"\u6CBF\u89D2\u6881\u4E2D\u7EBF\u5411\u4E24\u4FA7\u770B\uFF0C\u659C\u6831\u5206\u5411\u76F8\u90BB\u6A90\u9762\u3002"]]},{id:"railphoto",label:"\u62A4\u680F",title:"\u4E09\u5C42 \xB7 \u897F\u5357\u9762\u5E73\u5EA7",view:"rail",size:[1480,610],caption:"\u770B\u5706\u6276\u624B\u4E0A\u6CBF\u78E8\u51FA\u7684\u6D45\u8272\u6728\u5E95\u548C\u680F\u677F\u4E0B\u534A\u90E8\u7684\u6A2A\u5411\u6728\u4E1D\u3002\u7167\u7247\u4E2D\u7684\u677F\u6CBF\u7565\u4F4E\uFF0C\u6A21\u578B\u4FDD\u7559\u539F\u6709\u6807\u9AD8\u3002",credit:wt("Zhangzhugang","Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-01-52.jpg","by-sa","3.0",!0),spots:[["\u5BFB\u6756",830,165,842,234,"\u5706\u6276\u624B\u53C8\u79F0\u5BFB\u6756\u3002\u6CBF\u4E0A\u7F18\u770B\u8FC7\u53BB\uFF0C\u9732\u51FA\u7684\u6728\u8272\u65AD\u7EED\u76F8\u8FDE\uFF0C\u4E0B\u7F18\u8FD8\u7559\u7740\u8F83\u6DF1\u7684\u65E7\u6F06\u3002"],["\u77ED\u67F1",516,262,410,238,"\u4E0A\u6BB5\u77ED\u67F1\u627F\u6258\u5BFB\u6756\u3002\u6CBF\u77ED\u67F1\u5411\u4E0B\u770B\uFF0C\u6A2A\u5411\u538B\u6761\u76D6\u4F4F\u680F\u677F\u4E0A\u7F18\u3002"],["\u680F\u677F",835,385,675,237,"\u4E24\u5757\u6728\u677F\u7684\u62FC\u7F1D\u6CBF\u6728\u7EB9\u5EF6\u4F38\u3002\u538B\u6761\u4E0B\u65B9\u989C\u8272\u8F83\u6DF1\uFF0C\u677F\u9762\u4E0B\u90E8\u9732\u51FA\u7070\u9EC4\u6728\u4E1D\u3002"]]}];var X3=/^(petals|porch|beam|corner|e[0-5]|[bc][2-4])-model\.webp$/,q3=/^(air|compare|north|side|up|railphoto)-model\.webp$/,Y3=/^(?:nw[2-5]?|(?:ne|sw|se|ea|we|so|no)[0-5])-model\.webp$/,lf=i=>"assets/plates/"+i+(X3.test(i)||Y3.test(i)?"?v=lip55":q3.test(i)?"?v=wood53":i.endsWith("-model.webp")?"?v=roof51b":"?v=murals19"),Z3='<a href="https://doi.org/10.3390/buildings14051472" target="_blank" rel="noopener noreferrer">Lu Shi \u7B49\uFF0C2024\uFF0CBuildings 14(5)\uFF0C\u56FE 7</a>',j3='<a href="https://doi.org/10.12329/20969368.2021.02009" target="_blank" rel="noopener noreferrer">\u674E\u6CFD\u8F89\u7B49\uFF0C2021</a>',$3={draw:["\u56FE\u7EB8\u5BF9\u7167",[["control.png","\u9996\u5C42\u67F1\u7F51\u4E0E\u5357\u5317\u5256\u9762","\u4E09\u4E2A\u516B\u89D2\u5F62\u5206\u522B\u6807\u51FA\u526F\u9636\u3001\u5916\u69FD\u4E0E\u5185\u69FD\u3002\u53F3\u56FE\u81EA\u5357\u4FA7\u5730\u576A\u8D77\u7B97\uFF0C\u5239\u5C16\u6807\u9AD8\u4E3A 65.770 \u7C73\u3002","\u636E "+j3+" \u7684\u67F1\u811A\u9762\u9614\u53CA "+Z3.replace("\u56FE 7","\u8868 2")+" \u7684\u5206\u6BB5\u9AD8\u5EA6\u7ED8\u5236\u3002"]]],photos:["\u56FE\u518C",[["hero.webp","\u5357\u504F\u4E1C\u5168\u666F","\u9996\u5C42\u526F\u9636\u591A\u51FA\u4E00\u9053\u6A90\u3002\u6CBF\u5854\u8EAB\u5411\u4E0A\u770B\uFF0C\u4E94\u5C42\u660E\u5C42\u4E4B\u95F4\u8FD8\u85CF\u7740\u56DB\u5C42\u6697\u5C42\u3002"],["aerial.webp","\u897F\u5317\u9E1F\u77B0","\u9876\u5C42\u516B\u6761\u810A\u5728\u5239\u5EA7\u4E0B\u4EA4\u4F1A\u3002\u5176\u4F59\u4E94\u9053\u6A90\u6CBF\u516B\u89D2\u5F62\u67F1\u7F51\u9010\u5C42\u5411\u5916\u5C55\u5F00\u3002"],["eave.webp","\u4E8C\u5C42\u8F6C\u89D2\u94FA\u4F5C","\u89C2\u5BDF\u8F6C\u89D2\u5904\u7684\u659C\u6831\u3001\u51FA\u6311\u7684\u89D2\u6881\uFF0C\u4EE5\u53CA\u4E0A\u4E0B\u4E24\u5C42\u4E4B\u95F4\u627F\u6258\u5E73\u5EA7\u7684\u94FA\u4F5C\u3002"],["finial.webp","\u5854\u5239\u4E0E\u516B\u9053\u94C1\u94FE","\u8986\u94B5\u4E4B\u4E0A\u53E0\u7F6E\u4E94\u91CD\u76F8\u8F6E\u3002\u516B\u6761\u94C1\u94FE\u4ECE\u5239\u8EAB\u5411\u5404\u6761\u5C4B\u810A\u5782\u843D\uFF0C\u94FE\u8282\u4E0E\u5782\u5EA6\u4E3A\u9020\u578B\u63A8\u62DF\u3002"]]]},ca=(i,e,t)=>Math.max(e,Math.min(i,t)),cf=i=>String(i).padStart(2,"0"),_c;function zr(){_c?.()}function hf(i,e="porch",t,n={}){zr();let s=document.querySelector("#modal"),r=s.querySelector("#modalBody"),o=i==="alignment",a=o&&aa.find(D=>D.id===e),l=o&&xc.find(D=>D.id===e),c=o&&la.find(D=>D.id===e),h=c?b0(c):l?xc:a?kr:null,u=c?h.find(D=>D.face===c.face):l||(a?.floor?kr.find(D=>D.id===a.floor):a),f=c?la.filter(D=>D.face===c.face):u?.direction?aa.filter(D=>(D.floor||D.id)===u.id):[],d=o?c||l||a||ks.find(D=>D.id===e)||ks[0]:null,g=a?.id||n.lastFloor||kr[0].id,v=l?.id||n.lastFrame||xc[0].id,m=d?.id==="south",p=D=>(d.prefix||d.id)+"-"+D+".webp",b=o?[[d.full||"\u5168\u56FE"],...d.spots]:[],[x,_]=o?["\u5B9E\u666F\u53E0\u5408",[[p("real"),d.title,d.caption,d.credit]]]:$3[i],T=i==="photos",E=new AbortController,A=(D,F,he,R={})=>D.addEventListener(F,he,{...R,signal:E.signal}),P=document.createElement("div");P.className="folio folio-"+i;let w=s.querySelector("#heading");w.textContent=x;let M;function L(){I[Number(Ce)]=fe.valueAsNumber}function H(D,F){if(D===d.id)return;L();let he=b[je]?.[6]==="ridge"&&la.some(R=>R.id===D&&R.face==="nw")?"ridge":void 0;t?.(D,he),hf(i,D,t,{blend:Ce,positions:I,lastFloor:g,lastFrame:v,spot:he,counting:ge?!ge.hasAttribute("hidden"):n.counting}),s.querySelector(F+" [aria-pressed=true]")?.focus({preventScroll:!0})}if(o){P.dataset.camera=d.id,h&&P.classList.add("fo-eaves"),c&&P.classList.add("fo-tiles"),l&&P.classList.add("fo-frame"),f.length&&P.classList.add("fo-multi"),M=document.createElement("div"),M.className="fo-cameras",M.setAttribute("role","group"),M.setAttribute("aria-label","\u5B9E\u666F\u673A\u4F4D");let D=[{id:"frames",label:"\u6881\u67F1",title:"\u6881\u67F1\u4E0E\u6597\u6831"},{id:"eaves",label:"\u6A90\u4E0B",title:"\u6A90\u4E0B\u8FD1\u7167\uFF0C\u6309\u697C\u5C42\u5207\u6362"},...ks.map(F=>F.id==="nw"?{id:"se2",label:"\u74E6\u53E3",title:"\u5404\u9762\u74E6\u5F53\u4E0E\u6EF4\u6C34"}:F)];for(let F of D){let he=document.createElement("button");he.type="button",he.textContent=F.label,he.dataset.camera=F.id,he.title=F.title,he.setAttribute("aria-pressed",F.id==="frames"?!!l:F.id==="eaves"?!!a:F.id==="se2"?!!c||d.id==="nw":F===d),M.append(he),A(he,"click",()=>{if(F.id==="se2"&&c)return;let R=m&&je>0?kr[je-1]?.id:null,se=F.id==="frames"?v:F.id==="eaves"?R||g:F.id;H(se,".fo-cameras")})}w.after(M)}P.innerHTML=`
    <div class="fo-stage">
      <div class="fo-field" tabindex="0" role="group" aria-label="\u56FE\u50CF\u533A\uFF0C\u53EF\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\uFF0C\u653E\u5927\u540E\u62D6\u52A8\u67E5\u770B">
        <div class="fo-bitmap">
          <img class="fo-photo" draggable="false" alt="">
          ${c?.marks?af(c):""}
          ${o?'<img class="fo-model" draggable="false" alt="\u540C\u673A\u4F4D\u6A21\u578B">':""}
          ${c?.marks?af(c,!0):""}
        </div>
        ${o?`<div class="fo-rule"><span>\u2039 \u203A</span></div>
          <span class="fo-tag">${c?.observed?`\u5B9E\u666F\u7EA6 ${c.observed} \u679A`:"\u5B9E\u666F"}</span>
          <span class="fo-tag fo-right">${c?.count?`\u6A21\u578B ${c.count} \u679A`:"\u6A21\u578B"}</span>
          ${c?.marks?'<button type="button" class="fo-mark" aria-pressed="false">\u8BA1\u6570\u7EBF</button>':""}
          <div class="fo-guide" hidden></div>`:""}
      </div>
      <span class="fo-status" role="status"></span>
      ${T?'<button type="button" class="fo-turn fo-prev" aria-label="\u4E0A\u4E00\u5F20">\u2039</button><button type="button" class="fo-turn fo-next" aria-label="\u4E0B\u4E00\u5F20">\u203A</button>':""}
    </div>
    <div class="fo-side">
      <div class="fo-heading" aria-live="polite">
        <span class="fo-count"></span><h3></h3>
      </div>
      ${o?`<div class="fo-controls">
        ${h?`<div class="fo-floors" role="group" aria-label="${c?"\u74E6\u53E3\u671D\u5411":l?"\u6881\u67F1\u673A\u4F4D":"\u6A90\u4E0B\u697C\u5C42"}">
          ${h.map(D=>`<button type="button" data-camera="${D.id}" aria-pressed="${D===u}">${D.label}</button>`).join("")}
        </div>`:""}
        ${f.length?`<div class="fo-directions" role="group" aria-label="${u.label}${c?"\u697C\u5C42":"\u6A90\u4E0B\u673A\u4F4D"}">
          ${f.map(D=>`<button type="button" data-camera="${D.id}" aria-pressed="${D===d}" title="${D.title}">${D.direction}</button>`).join("")}
        </div>`:""}
        <div class="fo-views" role="group" aria-label="${m?"\u90E8\u4F4D":"\u5C40\u90E8"}\u5FEB\u901F\u5B9A\u4F4D" ${b.length<2?"hidden":""}>
          ${b.map(([D],F)=>`<button type="button" aria-pressed="${!F}" title="${F?"\u5B9A\u4F4D\u5230"+D+(d.measures?.[F-1]?"\u6A90\u53E3":""):"\u9002\u5E94\u7A97\u53E3"}">${D}</button>`).join("")}
        </div>
        <div class="fo-switch fo-modes" role="group" aria-label="\u5BF9\u7167\u65B9\u5F0F">
          <button type="button" aria-pressed="true" title="\u62D6\u52A8\u5206\u754C\u7EBF\u8FDB\u884C\u5377\u5E18\u5BF9\u7167">\u5DE6\u53F3\u5BF9\u7167</button>
          <button type="button" aria-pressed="false">\u900F\u660E\u53E0\u5408</button>
        </div>
        <label class="fo-range">
          <span>\u5206\u754C\u4F4D\u7F6E</span><output>50%</output>
          <input type="range" min="0" max="100" step="1" value="50" aria-label="\u5206\u754C\u4F4D\u7F6E">
        </label></div>`:`<div role="group" class="fo-pages" aria-label="${x}\u9009\u9875" ${_.length<2?"hidden":""}>
          ${_.map(([D,F],he)=>`<button type="button" aria-label="${F}" title="${F}">${T?`<img src="${lf(D)}" alt="" draggable="false">`:`<span>${cf(he+1)}</span>${F}`}</button>`).join("")}
        </div>`}
      <div class="fo-zoom" role="group" aria-label="\u7F29\u653E">
        <button type="button" aria-label="\u7F29\u5C0F">\u2212</button>
        <button type="button" aria-label="\u9002\u5E94\u7A97\u53E3" title="\u6062\u590D\u5230\u9002\u5E94\u7A97\u53E3">\u9002\u5C4F</button>
        <button type="button" aria-label="\u653E\u5927">\uFF0B</button>
      </div>
      <p class="fo-caption"></p>
      <p class="fo-credit"></p>
    </div>`,r.replaceChildren(P),r.scrollTop=0;let z=D=>P.querySelector(D),X=z(".fo-field"),Y=z(".fo-bitmap"),G=z(".fo-photo"),K=z(".fo-model"),W=z(".fo-status"),le=P.querySelectorAll(".fo-tag"),fe=z(".fo-range input"),_e=z(".fo-rule"),[De,Be,$e]=P.querySelectorAll(".fo-zoom button"),Fe=[...P.querySelectorAll(".fo-pages button")],te=[...P.querySelectorAll(".fo-modes button")],oe=[...P.querySelectorAll(".fo-views button")],ge=z(".fo-original"),Ue=z(".fo-projected"),Re=z(".fo-guide"),Ie=new Map,je=0,I=n.positions||[50,50],qe=0,Ce=n.blend??!1,xe=1,we=0,Ke=0,Ee=0,Ve=1,ft="",at=null,C=7;function y(){let D=X.clientWidth,F=X.clientHeight;if(!D||!F)return;let he=G.naturalWidth/G.naturalHeight||.75,R=Math.min(D,F*he);if(je>0){let[,et,Tt,Xt,Yi]=b[je],[un,Jn]=d.size,_i=D*un/(R*Xt),Qn=Yi?F*Jn/(R/he*Yi):1/0;xe=ca(Math.min(_i,Qn),1,C),we=(.5-et/un)*R*xe,Ke=(.5-Tt/Jn)*R*xe/he}let se=R*xe,ce=se/he,re=Math.max(0,(se-D)/2),ne=Math.max(0,(ce-F)/2);we=ca(we,-re,re),Ke=ca(Ke,-ne,ne);let J=(D-se)/2+we,be=(F-ce)/2+Ke;if(Y.style.width=se+"px",Y.style.height=ce+"px",Y.style.transform="translate("+J+"px,"+be+"px)",X.classList.toggle("fo-magnified",xe>1),De.disabled=xe<=1,$e.disabled=xe>=C,Be.textContent=xe===1?"\u9002\u5C4F":Math.round(xe*100)+"%",!o)return;Re.hidden=!d.measures?.[je-1],X.classList.toggle("fo-local",je>0),Re.hidden||(Re.style.top=be+b[je][2]/d.size[1]*ce+"px"),Ee=Math.max(J,0),Ve=Math.min(D,se);let ve=Ee+Ve*fe.valueAsNumber/100,Ye=b[je]?.[6]==="ridge";le[0].hidden=!Ce&&ve<(!Ye&&c?.observed?118:65),le[1].hidden=!Ce&&D-ve<(!Ye&&c?.count?105:65),K.style.clipPath=Ce?"none":"inset(0 0 0 "+(ve-J)+"px)",ge&&(ge.style.clipPath=Ce?"none":"inset(0 "+(se-ve+J)+"px 0 0)"),Ue&&(Ue.style.clipPath=K.style.clipPath,Ue.toggleAttribute("hidden",Ce||ge.hasAttribute("hidden")||K.style.visibility==="hidden")),K.style.opacity=Ce?fe.valueAsNumber/100:1,_e.style.left=ve+"px",_e.style.top=Math.max(0,be)+"px",_e.style.height=Math.min(F,ce)+"px",z(".fo-range output").textContent=fe.value+"%"}function V(){let D=K?[G,K]:[G],F=D.every(se=>se.complete),he=D.some(se=>se.complete&&!se.naturalWidth),R=K&&F&&!he&&Math.abs(K.naturalWidth/K.naturalHeight/(G.naturalWidth/G.naturalHeight)-1)>.002;W.textContent=he?"\u56FE\u50CF\u672A\u80FD\u8F7D\u5165":R?"\u4E24\u56FE\u6BD4\u4F8B\u4E0D\u540C\uFF0C\u6682\u4E0D\u53E0\u5408":F?"":"\u6B63\u5728\u8F7D\u5165\u2026",X.style.visibility=G.naturalWidth?"visible":"hidden",K&&(X.parentElement.classList.toggle("fo-wide",G.naturalWidth>G.naturalHeight*1.2),K.style.visibility=F&&!he&&!R?"visible":"hidden",_e.hidden=!F||he||R),y()}function Q(D){qe=(D+_.length)%_.length;let[F,he,R,se]=_[qe];G.alt=o?"\u4F5B\u5BAB\u5BFA\u91CA\u8FE6\u5854"+d.title+(m?"\u6B63\u5C04\u5F71\u50CF":"\u5B9E\u666F"):he,G.src=lf(F),z(".fo-count").textContent=o?c?"\u74E6\u53E3":l?"\u6881\u67F1":a?"\u6A90\u4E0B":"\u5854\u8EAB":_.length===1?"\u6D4B\u7ED8\u56FE":cf(qe+1)+" / "+cf(_.length),z("h3").textContent=he,z(".fo-caption").textContent=R,z(".fo-credit").innerHTML=se||(o?"":"\u4F5B\u5BAB\u5BFA\u91CA\u8FE6\u5854 \xB7 \u6A21\u578B\u6E32\u67D3"),(d?.view||c?.face==="nw")&&z(".fo-credit").insertAdjacentHTML("beforeend",' <a class="fo-to-view">\u4E09\u7EF4\u8FD1\u89C2 \u2192</a>'),o&&ee(),Fe.forEach((ce,re)=>ce.setAttribute("aria-pressed",re===qe)),xe=1,we=Ke=0,V()}function ue(D){(b[je]?.[6]||b[D]?.[6])&&t?.(d.id,b[D]?.[6]),je=D,oe.forEach((F,he)=>F.setAttribute("aria-pressed",he===D)),m&&(M.querySelector("[data-camera=eaves]").title=d.measures?.[D-1]?"\u67E5\u770B"+b[D][0]+"\u6A90\u4E0B\u8FD1\u7167":"\u6A90\u4E0B\u8FD1\u7167\uFF0C\u6309\u697C\u5C42\u5207\u6362"),ee()}function ee(){let D=b[je],F=je-1,he=d.measures?.[F],R=D?.[6]==="ridge",se=R?_0[c.level]:d.view,ce=z(".fo-to-view");if(ce&&(ce.hidden=!se,se?ce.href="#"+se:ce.removeAttribute("href")),c?.face==="nw"&&(z(".fo-count").textContent=R?"\u897F\u5317\u9762 \xB7 "+c.direction:"\u74E6\u53E3",le[0].textContent=!R&&c.observed?"\u5B9E\u666F\u7EA6 "+c.observed+" \u679A":"\u5B9E\u666F",le[1].textContent=!R&&c.count?"\u6A21\u578B "+c.count+" \u679A":"\u6A21\u578B",ge)){let ne=z(".fo-mark");ne.hidden=R,ge.toggleAttribute("hidden",R||ne.getAttribute("aria-pressed")!=="true")}z("h3").textContent=je>0?D[0]+(he?"\u6A90\u53E3":""):d.title;let re=ne=>(Math.round(ne*100)/100).toFixed(2);z(".fo-caption").textContent=he?`\u6A21\u578B\u540C\u5C42\u6BCF\u9762\u63A8\u6392\u666E\u901A\u74E6\u5F53 ${qn.ordinaryPerFace[F]} \u679A\uFF0C\u5916\u5F84\u7EA6 ${qn.diameterMm[F]/10} \u5398\u7C73\uFF0C\u89D2\u74E6\u53E6\u8BA1\u3002\u51FA\u6311 ${re(he[0])} \u7C73\uFF0C\u7FFC\u89D2\u8D77\u7FD8 ${re(he[1])} \u7C73\u3002\u5747\u636E\u5F71\u50CF\u63A8\u4F30\u3002`:D?.[5]||d.caption}function O(D,F={x:0,y:0},he=F){let R=ca(D,1,C);o&&je!==(R===1?0:-1)&&ue(R===1?0:-1),we=he.x+(we-F.x)*R/xe,Ke=he.y+(Ke-F.y)*R/xe,xe=R,y()}let N=D=>{let F=X.getBoundingClientRect();return{x:D.clientX-F.left-F.width/2,y:D.clientY-F.top-F.height/2}};function $(D){fe.value=Math.round(100*(D.x+X.clientWidth/2-Ee)/Math.max(1,Ve)),y()}function ae(){let[D,F]=Ie.values();return{x:(D.x+F.x)/2,y:(D.y+F.y)/2,distance:Math.max(1,Math.hypot(D.x-F.x,D.y-F.y))}}A(X,"pointerdown",D=>{if(D.button!==0||Ie.size>=2||D.target.closest("button"))return;X.setPointerCapture(D.pointerId);let F=N(D);Ie.set(D.pointerId,F),at=F,Ie.size===2?ft="pinch":o&&!Ce&&(xe===1||Math.abs(F.x+X.clientWidth/2-parseFloat(_e.style.left))<24)?(ft="divide",$(F)):ft="pan"}),A(X,"pointermove",D=>{if(!Ie.has(D.pointerId))return;let F=N(D),he=Ie.size===2?ae():Ie.get(D.pointerId);if(Ie.set(D.pointerId,F),Ie.size===2){let R=ae();O(xe*R.distance/he.distance,he,R)}else ft==="divide"?$(F):xe>1&&O(xe,he,F)});let ie=D=>{if(Ie.delete(D.pointerId)){if(ft==="pan"&&at&&D.type==="pointerup"&&xe===1&&!o){let F=N(D),he=F.x-at.x;Math.abs(he)>Math.max(50,1.5*Math.abs(F.y-at.y))?Q(qe-Math.sign(he)):Math.hypot(he,F.y-at.y)<5&&O(2,F)}at=null,ft="pan"}};for(let D of["pointerup","pointercancel","lostpointercapture"])A(X,D,ie);if(A(X,"wheel",D=>{(D.ctrlKey||D.deltaY)&&(D.preventDefault(),O(xe*Math.exp(-ca(D.deltaY*(D.deltaMode?16:1),-200,200)/520),N(D)))},{passive:!1}),A(De,"click",()=>O(xe/1.5)),A($e,"click",()=>O(xe*1.5)),A(Be,"click",()=>O(1)),A(s,"keydown",D=>{if(!(D.key==="Escape"||D.ctrlKey||D.altKey||D.metaKey)&&(D.stopPropagation(),D.target!==fe)){if(D.key==="+"||D.key==="=")O(xe*1.5);else if(D.key==="-")O(xe/1.5);else if(D.key==="0")O(1);else if(D.key==="ArrowLeft"||D.key==="ArrowRight"){let F=D.key==="ArrowRight"?1:-1;if(h&&D.target.closest(".fo-floors")){let he=(h.indexOf(u)+F+h.length)%h.length;H(h[he].id,".fo-floors")}else if(f.length&&D.target.closest(".fo-directions")){let he=(f.indexOf(d)+F+f.length)%f.length;H(f[he].id,".fo-directions")}else o?(fe.value=fe.valueAsNumber+2*F,y()):Q(qe+F)}else return;D.preventDefault()}}),o){let D=function(F){Ce=F===1,fe.value=I[F],X.classList.toggle("fo-blend",Ce);let he=Ce?"\u6A21\u578B\u4E0D\u900F\u660E\u5EA6":"\u5206\u754C\u4F4D\u7F6E";z(".fo-range span").textContent=he,fe.setAttribute("aria-label",he),te.forEach((R,se)=>R.setAttribute("aria-pressed",se===F)),y()};m||z(".fo-views").style.setProperty("--spot-count",b.length>4&&!f.length?Math.ceil(b.length/2):b.length);for(let F of P.querySelectorAll(".fo-floors button"))A(F,"click",()=>{F.dataset.camera!==u.id&&H(F.dataset.camera,".fo-floors")});for(let F of P.querySelectorAll(".fo-directions button"))A(F,"click",()=>H(F.dataset.camera,".fo-directions"));if(oe.forEach((F,he)=>A(F,"click",()=>{ue(he),xe=1,we=Ke=0,y()})),A(fe,"input",y),te.forEach((F,he)=>A(F,"click",()=>{L(),D(he)})),ge){let F=z(".fo-mark");n.counting&&(ge.removeAttribute("hidden"),F.setAttribute("aria-pressed",!0)),A(F,"click",()=>{let he=ge.hasAttribute("hidden");ge.toggleAttribute("hidden",!he),F.setAttribute("aria-pressed",he),y()})}K.src=lf(p("model")),D(Number(Ce))}T&&(A(z(".fo-prev"),"click",()=>Q(qe-1)),A(z(".fo-next"),"click",()=>Q(qe+1))),Fe.forEach((D,F)=>A(D,"click",()=>Q(F)));for(let D of Y.querySelectorAll("img"))A(D,"load",V),A(D,"error",V);let de=new ResizeObserver(y);de.observe(X),_c=()=>{de.disconnect(),E.abort(),Ie.clear(),M?.remove(),P.remove(),_c=null},A(s,"close",()=>{s.open||_c?.()}),Q(0);let Te=n.spot||c?.initialSpot;if(o&&Te){let D=b.findIndex(F=>F[6]===Te);D>0&&(ue(D),y())}}Ym();document.querySelector("nav").insertAdjacentHTML("beforeend",`
  <button type="button" data-preset="wood" title="\u8FD1\u89C2\u6728\u6784\u3001\u5F69\u9970\u3001\u7A97\u68C2\u3001\u74E6\u9762\u3001\u53F0\u57FA\u3001\u533E\u989D\u4E0E\u7891\u523B">
    <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM3 9c6-1 5-4 9-6M3 14c6-1 8-7 13-7 2 0 3 1 5 1M3 18c6-1 9-8 14-7s1 5-2 5-6 3-7 5m6 0c2-2 5-1 7-3"/></svg>\u6750\u8D28
  </button>`);tf();var j=i=>document.getElementById(i),sn={main:j("frame"),canvas:j("view"),ruler:j("ruler"),elevations:j("elevations")},P0=[...document.querySelectorAll("[data-preset]")],Kt=(i=0,e=0,t=0)=>new U(i,e,t),I0=Kt(0,1,0),K3=["\u53F0\u57FA","\u7B2C\u4E00\u5C42","\u7B2C\u4E8C\u5C42","\u7B2C\u4E09\u5C42","\u7B2C\u56DB\u5C42","\u7B2C\u4E94\u5C42","\u5854\u5239"],qs=new yo,Wi=new dn(Kt(0,0,-1),0),vi=new Nt(18,1,.1,1500),da=new Di(-25,25,35,-35,.01,1400),St,lt,Se,ds,Hr,fs,me="main",Tn=!1,Lt=!1,ff=0,pa=!1,J3=!1,vt=1,Qe=1,Wr=65.77,Xr=0,L0=1,$n=!0,it=[],Tc=[],Hs=[],D0=[],U0=[],Q3=[[1,"\u526F\u9636",9.035,17.785],[1,"\u4E00\u5C42",13.824,15.475],[2,"\u4E8C\u5C42",22.57,14.59],[3,"\u4E09\u5C42",31.321,13.775],[4,"\u56DB\u5C42",39.603,12.995],[5,"\u4E94\u5C42",47.205,12.34]],w0=null,Gs=!1,nn=0,hn=null,df=0,ms=!1,_t,ua,fa,eb=m0(),N0=nm(qs),jn=Ft.degToRad,xi=(i,e)=>{i.classList.toggle("on",e),F0(i,e)},F0=(i,e)=>i.setAttribute("aria-pressed",String(e));function tb(){return w0??=sa("assets/yingxian.glb.gz?v=roof51b").catch(i=>{throw w0=null,i})}var gi,Sf,va,O0;function B0(i,e,t){let n=2/i.projectionMatrix.elements[5],s=n*(i.isPerspectiveCamera?e:1);return{section:Lt,rotating:Gs,offset:Wi.constant,clay:Tn,distance:e,span:s,pixels:St.domElement.height,flight:hn,level:$n?Kn[me]?.[8]:void 0,ceiling:$n&&Un(me),nearest:i.isPerspectiveCamera?Math.max(.01,t)*n:s,overview:$n&&!Kn[me]&&it.every(r=>r.shown)}}async function nb(){try{let i=new Blob([await tb()],{type:"model/gltf-binary"}),e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="Yingxian.glb",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e4)}catch{j("download").textContent="\u4E0B\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5"}}function ib(){let i=matchMedia("(pointer:coarse)").matches;St=new ic({canvas:sn.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance"}),St.setClearColor(0,0),St.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),St.shadowMap.enabled=!0,St.shadowMap.type=zo,St.shadowMap.autoUpdate=!1,St.localClippingEnabled=!0,ua=new Uo,fa=new rs(15791871,.61),fa.position.set(1,-3,5),_t=new rs,_t.target.position.set(0,31,0),_t.castShadow=!0,_t.shadow.mapSize.setScalar(Math.min(St.capabilities.maxTextureSize,i?1536:innerWidth<1440?2048:3072)),Object.assign(_t.shadow.camera,{left:-40,right:40,bottom:-48,top:53,near:20,far:200}),_t.shadow.camera.updateProjectionMatrix(),_t.shadow.normalBias=.042,_t.shadow.bias=-94e-6,qs.add(ua,fa,_t,_t.target),sn.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault(),Lf("\u663E\u5361\u8D44\u6E90\u5DF2\u91CA\u653E\uFF0C\u5237\u65B0\u53EF\u91CD\u8BD5\u3002")})}var S0=new WeakMap;function Yr(){let i=!1,e=Lt?[Wi]:null,t=new Set;for(let{mesh:n,original:s,plaster:r,sectionable:o}of Tc)n.material=Tn?r:s,o&&(Array.isArray(n.material)?n.material.forEach(a=>t.add(a)):t.add(n.material));for(let n of t)!!n.clippingPlanes!==Lt&&(i=!0,Lt&&S0.set(n,n.side),n.side=Lt?en:S0.get(n)??an,n.clippingPlanes=e,n.needsUpdate=!0);Wt(i)}function k0(i,{keepClayColors:e=!0,sectionable:t=!0}={}){let n=new Map;i.traverse(s=>{if(!s.isMesh)return;jp(s.geometry,s.material),uc(s.geometry,s.material),hc(s.geometry,s.material),cc(s.geometry,s.material),oc(s.geometry,s.material),s.castShadow=s.receiveShadow=!0,s.material.userData.surface==="mural"&&(s.material=s.material.clone());let r=s.material,o=a=>{if(eb(a),N0.register(a),a.clipShadows=t,!n.has(a)){let l=new Ri({color:14341062,roughness:.91,metalness:0,vertexColors:e&&a.vertexColors,side:a.side,clipShadows:t});n.set(a,l)}return n.get(a)};Tc.push({mesh:s,original:r,plaster:Array.isArray(r)?r.map(o):o(r),sectionable:t})})}function sb(){let i=ds.userData.framing;ds.updateMatrixWorld(!0);let e=K3.map((d,g)=>({i:g,name:d,nodes:[],bounds:new Gt,shown:!0}));function t(d){let g=d.name.match(/^L([0-6])(?:[^0-9]|$)/i);if(g){let v=e[Number(g[1])];if(v.nodes.push(d),i){let{lo:m,hi:p}=i[v.i];v.bounds.set(Kt(...m),Kt(...p))}else v.bounds.expandByObject(d)}else d.children.forEach(t)}t(ds);for(let d of e)d.bounds.isEmpty()||it.push(d);let n=new Gt;for(let d of it)n.union(d.bounds);if(Wr=n.max.y-n.min.y,Xr=n.min.y,L0=Wr/65.77,!it.length||!Number.isFinite(Wr))throw Error("\u65E0\u6CD5\u8BC6\u522B L0\u2014L6 \u6A21\u578B\u56FE\u5C42");for(let d of it){if(i){let A=i[d.i].points;for(let P=0;P<A.length;P+=3)Hs.push({point:Kt().fromArray(A,P),entry:d});continue}let{bounds:g}=d,v=24,m=16,p=Array.from({length:v},(A,P)=>Kt(Math.cos(P*2*Math.PI/v),0,Math.sin(P*2*Math.PI/v))),b=new Float32Array(v*m).fill(-1/0),x=[],_=Kt(),T=Kt(0,-1/0,0),E=Kt(0,1/0,0);for(let A of d.nodes)A.traverse(P=>{if(!P.isMesh)return;let w=P.geometry.attributes.position;if(P.isInstancedMesh){let M=new Gt().setFromObject(P);for(let L of[M.min.x,M.max.x])for(let H of[M.min.y,M.max.y])for(let z of[M.min.z,M.max.z])Hs.push({point:Kt(L,H,z),entry:d});return}for(let M=0;M<w.count;M++){_.fromBufferAttribute(w,M).applyMatrix4(P.matrixWorld),_.y>T.y&&T.copy(_),_.y<E.y&&E.copy(_);let L=Math.max(0,Math.min(m-1,Math.floor((_.y-g.min.y)*m/Math.max(.001,g.max.y-g.min.y))))*v;for(let H=0;H<v;H++){let z=_.x*p[H].x+_.z*p[H].z,X=L+H;z>b[X]&&(b[X]=z,x[X]?x[X].copy(_):x[X]=_.clone())}}});Number.isFinite(T.y)&&x.push(T,E),x.forEach(A=>Hs.push({point:A,entry:d}))}for(let d of Hs)d.baseY=d.point.y;for(let d of it)d.initial=d.bounds.clone();let s=document.createElement("canvas"),r=1024;s.width=s.height=r;let o=s.getContext("2d"),a=r/2,l=o.createRadialGradient(a,a,0,a,a,a);l.addColorStop(0,"rgba(37,30,28,.42)"),l.addColorStop(.59,"rgba(37,30,28,.29)"),l.addColorStop(.76,"rgba(37,30,28,.097)"),l.addColorStop(1,"rgba(36,23,10,0)"),o.fillStyle=l,o.fillRect(0,0,r,r);let c=new U;it[0].bounds.getSize(c);let h=c.x*1.48,u=c.z*1.42,f=[[-20.3,-19.9,40.6,39.8],[-7.55,19.8,15.1,5.85],[-7.2,-25.15,14.4,5.35],[-24.85,-6.9,4.65,13.8],[20.2,-6.9,4.65,13.8],[-10.935,19.8,3.16,3.57],[7.775,19.8,3.16,3.57]];o.beginPath();for(let[d,g,v,m]of f)o.rect(a+d*r/h,a+g*r/u,v*r/h,m*r/u);for(let[d,g]of[[1.1,.24],[.33,.31],[.09,.52]])o.filter="blur("+d*r/h+"px)",o.fillStyle="rgba(45,35,31,"+g+")",o.fill();Hr=new It(new ss(h,u),new Zt({map:new Ao(s),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:2})),p0(Hr.material),Hr.rotation.x=-Math.PI/2,Hr.position.set(0,Xr-.002,0),fs=new It(new ss(84,84),new Po({color:2696754,transparent:!0,opacity:.075,depthWrite:!1})),fs.rotation.x=-Math.PI/2,fs.position.y=Xr-.02,fs.receiveShadow=!0,fs.material.onBeforeCompile=d=>{d.vertexShader=`varying vec2 place;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 place=position.xy;`);let g=We.shadowmask_pars_fragment.replace("directionalLight.shadowRadius,","directionalLight.shadowRadius + directionalLight.shadowMapSize.x * .004 * smoothstep(22.,37.,length(place)),");d.fragmentShader=`varying vec2 place;
`+d.fragmentShader.replace("#include <shadowmask_pars_fragment>",g).replace("#include <tonemapping_fragment>",`
        gl_FragColor.a *= 1. - smoothstep(21.,41.,length(place));
        #include <tonemapping_fragment>
      `)},qs.add(Hr,fs)}function rb(){let i=!nn&&it.every(a=>a.shown)&&!Lt&&Se===da&&Math.abs(Se.quaternion.x)+Math.abs(Se.quaternion.y)<1e-4;if(sn.ruler.hidden=sn.elevations.hidden=!i,!i)return;let e=Kt(0,Xr,0).project(Se),t=Qe*Se.zoom/(Se.top-Se.bottom),n=(e.x+1)*vt/2,s=(1-e.y)*Qe/2,r=n-25.15*L0*t-14,o=70;sn.ruler.style.left=Math.max(o,Math.min(r,vt-20))+"px";for(let{el:a,y:l,id:c,r:h}of U0){let u=s-l*t,f=n+(h+1)*t+6,d=n+22.5*t+8;a.hidden=!it.some(g=>g.i===c&&g.shown)||t<5||vt<875||d>vt-225||f<n||f<20||u<18||u>Qe-16||u<88||u>Qe-100,a.hidden||(a.style.top=u+"px",a.style.left=f+"px",a.style.setProperty("--run",Math.max(10,d-f)+"px"))}for(let{el:a,y:l,major:c,minor:h}of D0){let u=s-l*t;a.hidden=vt<780||u<9||u>Qe-9||r<355&&(u<100||u>Qe-115)||!c&&h&&t<6.5||!c&&!h&&t<4.3&&l%10!==0||r<o-12,a.hidden||(a.style.top=u+"px")}}function ob(){let i=(e,t=!1,n=!1)=>{let s=document.createElement("div");s.className="tick"+(t?" major":n?" minor":""),s.textContent=t?e.toFixed(2)+" m":n?"":String(e),sn.ruler.appendChild(s),D0.push({el:s,y:e,major:t,minor:n})};if(Math.abs(Wr-65.77)<.01&&Math.abs(Xr)<.01)for(let[e,t,n,s]of Q3){let r=document.createElement("div");r.className="datum",r.innerHTML=t+"\u6A90\u53E3 <b>"+n.toFixed(3)+" m</b>",sn.elevations.appendChild(r),U0.push({el:r,y:n,id:e,r:s})}i(0,!0),i(Wr,!0);for(let e=1;e<Wr-1.5;e++)i(e,!1,e%10!==0)}var Zr={main:{main:"\u5168\u666F"},south:{south:"\u5357\u7ACB\u9762",north:"\u5317\u7ACB\u9762",gate:"\u5357\u95E8",balcony:"\u5E73\u5EA7",rail:"\u62A4\u680F"},east:{east:"\u4E1C\u7ACB\u9762",west:"\u897F\u7ACB\u9762"},top:{top:"\u4FEF\u77B0",roof:"\u6512\u5C16\u9876",finial:"\u5854\u5239",bell:"\u98CE\u94C3"},frame:{frame:"\u526F\u9636",aisle:"\u5ECA\u5185",beam:"\u67F1\u5934",joint:"\u8F6C\u89D2"},near:{near:"\u67F1\u5934",infill:"\u8865\u95F4",corner:"\u8F6C\u89D2",grain:"\u6728\u7EB9","east-eave":"\u4E00\u5C42\u4E1C\u6A90",soffit:"\u6A90\u4E0B\u4EF0\u89C6"},section:{section:"\u5357\u5317\u5BF9\u5206",buddha:"\u5927\u4F5B",coffer:"\u85FB\u4E95",interior:"\u5185\u69FD\u6881\u67B6",wall:"\u5185\u58C1"},wood:{wood:"\u6728\u6784",paint:"\u5F69\u9970",window:"\u7A97\u68C2",tile:"\u74E6\u9762",stone:"\u53F0\u57FA",plaque:"\u533E\u989D",stele:"\u7891\u523B"}},qr=i=>Object.hasOwn(Jo,i)?Jo[i]:null;function Vr(i){let e=jn(i);return[5.36*Math.sin(e),7.4,5.36*Math.cos(e),i-180,-8,11.9,5.95,70,1]}var Tf={coffer:[[0,14.36,0,0,-89.97,14.65,10.72,78,1],"\u4EF0\u89C6 \xB7 \u6597\u516B\u85FB\u4E95"],"coffer-heart":[[0,16.46,0,0,-89.97,1.12,.86,43,1],"\u4E95\u5FC3 \xB7 \u9ED1\u767D\u5706\u7EB9"],"coffer-grid":[[.52,15.13,2.98,-9,-65,2.88,2.56,52,1],"\u6B63\u9762 \xB7 \u82B1\u683C\u4E0E\u5957\u83F1"],"coffer-corner":[[2.09,14.98,2.83,-38,-62,3.28,3.67,55,1],"\u8F6C\u89D2 \xB7 \u65B9\u683C\u4E0E\u5377\u4E91"]},Un=i=>Object.hasOwn(Tf,i),Ef={buddha:[[0,7.1,0,0,-14.38,12.35,8.85,79.42,1],"\u5357\u9762 \xB7 \u91CA\u8FE6\u5750\u50CF"],"buddha-face":[[0,12.6,-.48,0,-16,3.85,3.5,44,1],"\u8FD1\u770B \xB7 \u9762\u90E8\u4E0E\u53CC\u8033"],"buddha-side":[[0,9.62,-.12,48,-15,9.59,7.25,89.7,1],"\u659C\u4FA7 \xB7 \u624B\u52BF\u4E0E\u8863\u7EB9"],"buddha-back":[[0,7.4,0,180,-16.5,12.95,8.85,81.56,1],"\u5317\u9762 \xB7 \u8888\u88DF\u4E0E\u83B2\u5EA7"]},qi=i=>Object.hasOwn(Ef,i),Af={"wall-sw":[Vr(315),"\u5185\u69FD \xB7 \u897F\u5357\u58C1"],"wall-w":[Vr(270),"\u5185\u69FD \xB7 \u897F\u58C1"],"wall-nw":[Vr(225),"\u5185\u69FD \xB7 \u897F\u5317\u58C1"],"wall-ne":[Vr(135),"\u5185\u69FD \xB7 \u4E1C\u5317\u58C1"],"wall-e":[Vr(90),"\u5185\u69FD \xB7 \u4E1C\u58C1"],"wall-se":[Vr(45),"\u5185\u69FD \xB7 \u4E1C\u5357\u58C1"],"gate-s":[[0,6.8,6.58,0,-10.4,12.92,11.54,120.5,1],"\u5185\u69FD \xB7 \u5357\u95E8\u5929\u738B"],"gate-n":[[0,6.8,-6.58,180,-10.4,12.92,11.54,120.5,1],"\u5185\u69FD \xB7 \u5317\u95E8\u5929\u738B"],"return-ne":[[2.465,6.54,-7.595,-161,-4,6.12,2.7,100.6,1],"\u5317\u95E8 \xB7 \u4E1C\u4FA7\u6298\u58C1"],"return-nw":[[-2.465,6.54,-7.595,161,-4,6.12,2.7,100.6,1],"\u5317\u95E8 \xB7 \u897F\u4FA7\u6298\u58C1"],"corridor-ne":[[4.53,6.51,-6.49,-166,-4,6.92,5.3,91,1],"\u56DE\u5ECA \xB7 \u4E1C\u5317\u8F6C\u89D2"],"corridor-s":[[3.09,7.88,10.46,180,-3,8.94,3.7,117,1],"\u56DE\u5ECA \xB7 \u5357\u58C1\u6B8B\u753B"],"passage-w":[[-1.91,5.59,11.17,90,0,4.37,2.72,69,1],"\u5357\u95E8\u6D1E \xB7 \u897F\u58C1"],"passage-e":[[1.91,5.59,11.17,-90,0,4.37,2.72,69,1],"\u5357\u95E8\u6D1E \xB7 \u4E1C\u58C1"]},Jr=i=>Object.hasOwn(Af,i),Ys=i=>i.startsWith("gate-")||i.startsWith("return-"),jr=i=>i==="interior"||Jr(i)&&!Ys(i)||Un(i),ps,pf,Mc,z0=0;function V0(){return pf??=new ta().loadAsync("assets/buddha.glb?v=25").then(i=>Mc=i.scene).catch(i=>(pf=null,z0=performance.now()+8e3,console.warn("\u65E0\u6CD5\u8BFB\u53D6\u9996\u5C42\u4F5B\u50CF",i),null))}function mf(i){!i||ps||(k0(i,{keepClayColors:!1,sectionable:!1}),it.find(e=>e.i===1).nodes[0].add(i),ps=i,ps.visible=!jr(me),Yr(),Wt(!0))}function T0(){return jr(me)||!it.find(e=>e.i===1).shown?!1:Lt||nn||qi(me)||Ys(me)||me==="gate"||it.every(e=>!e.shown||e.i<=1)?!0:$n||!Se?!1:2*(Se===vi?lt.getDistance():1)/Se.projectionMatrix.elements[5]<34&&lt.target.y<18||Se===vi&&Se.position.y<17&&Math.hypot(Se.position.x,Se.position.z)<20}function H0(){let i=!jr(me);ps?ps.visible!==i&&(ps.visible=i,Wt(!0)):T0()&&(Mc?mf(Mc):!pf&&performance.now()>z0&&V0().then(e=>{e&&T0()&&!hn&&gi.quiet()&&mf(e)}))}var Cf={mural:["\u6831\u773C\u58C1","\u4E09\u5C42 \xB7 \u897F\u5357\u9762\u6731\u9F99"],"mural-se":["\u8D6D\u9EC4\u9F99","\u4E09\u5C42 \xB7 \u4E1C\u5357\u9762\u9EC4\u9F99"],"mural-low":["\u4E00\u5C42","\u4E00\u5C42 \xB7 \u4E1C\u9762\u767D\u9F99"],"mural-high":["\u4E94\u5C42","\u4E94\u5C42 \xB7 \u4E1C\u9762\u6B8B\u5F69"],paint:["\u65E7\u6F06","\u4E8C\u5C42 \xB7 \u6728\u6784\u65E7\u6F06"]},xa={window:["\u7A97\u68C2","\u4E8C\u5C42 \xB7 \u5357\u9762\u6B21\u95F4"],"window-north":["\u5317\u95E8","\u4E8C\u5C42 \xB7 \u5317\u9762\u534A\u5F00"],"window-door":["\u660E\u95F4","\u4E09\u5C42 \xB7 \u897F\u9762\u660E\u95F4"],"window-side":["\u659C\u9762","\u56DB\u5C42 \xB7 \u4E1C\u5357\u56DB\u6247"],"window-top":["\u4E94\u5C42","\u4E94\u5C42 \xB7 \u4E1C\u9762\u6B21\u95F4"]},G0={tile:["\u74E6\u9762","\u4E94\u5C42 \xB7 \u74E6\u9762"],mouth:["\u74E6\u53E3","\u4E94\u5C42 \xB7 \u74E6\u5F53\u4E0E\u6EF4\u6C34"],drip:["\u6EF4\u6C34","\u526F\u9636 \xB7 \u6EF4\u6C34\u74E6\u4E0E\u74E6\u5F53\u8FD1\u666F"],petals:["\u82B1\u74E3\u6EF4\u6C34","\u4E8C\u5C42 \xB7 \u4E1C\u5357\u9762\u6EF4\u6C34\u4E0E\u98DE\u693D"],...Qh,"se-hip":["\u4E1C\u5357\u89D2","\u4E8C\u5C42 \xB7 \u4E1C\u5357\u9762\u4E0E\u4E1C\u9762\u4EA4\u89D2"],"west-porch":["\u897F\u6A90","\u526F\u9636 \xB7 \u897F\u9762\u4E2D\u6BB5\u74E6\u5784"],"nw-high":["\u897F\u5317\u6A90","\u56DB\u5C42 \xB7 \u897F\u5317\u9762\u74E6\u5F53\u4E0E\u7F3A\u53E3"],"ne-tile":["\u4E1C\u5317\u6A90","\u4E8C\u5C42 \xB7 \u4E1C\u5317\u9762\u4E0E\u4E1C\u9762\u4EA4\u89D2"],"sw-tile":["\u897F\u5357\u6A90","\u4E09\u5C42 \xB7 \u897F\u5357\u9762\u4E0E\u5357\u9762\u4EA4\u89D2"],"nw-tile":["\u89D2\u74E6","\u4E8C\u5C42 \xB7 \u897F\u5317\u9762\u4E0E\u5317\u9762\u4EA4\u89D2"],"hip-porch":["\u526F\u9636\u810A","\u526F\u9636 \xB7 \u810A\u7AEF\u53E0\u74E6"],"hip-one":["\u4E00\u5C42\u810A","\u4E00\u5C42 \xB7 \u538B\u9876\u4E0E\u957F\u9888\u517D"],"hip-beast":["\u89D2\u517D","\u4E8C\u5C42 \xB7 \u810A\u517D\u4E0E\u5957\u517D"],"hip-head":["\u810A\u517D","\u4E8C\u5C42 \xB7 \u810A\u517D\u7279\u5199"],"hip-mask":["\u5957\u517D","\u4E8C\u5C42 \xB7 \u89D2\u6881\u5957\u517D\u7279\u5199"],"hip-three":["\u4E09\u5C42\u810A","\u4E09\u5C42 \xB7 \u810A\u4FA7\u53E0\u74E6\u4E0E\u517D\u5EA7"],"hip-ridge":["\u5782\u810A","\u56DB\u5C42 \xB7 \u5782\u810A"],"hip-low":["\u5377\u5C3E","\u56DB\u5C42 \xB7 \u5357\u6A90\u897F\u7AEF\u77ED\u9888\u810A\u517D"],"hip-four-east":["\u77ED\u543B","\u56DB\u5C42 \xB7 \u4E1C\u6A90\u5357\u7AEF\u5957\u517D"],"hip-five":["\u4E94\u5C42\u810A","\u4E94\u5C42 \xB7 \u5706\u5C01\u5934\u4E0E\u7275\u94FE"],"hip-glaze":["\u9752\u91C9","\u4E94\u5C42 \xB7 \u897F\u6A90\u5357\u7AEF\u5957\u517D"]},W0={stone:["\u53F0\u57FA","\u4E0A\u53F0 \xB7 \u8E0F\u9053\u4E0E\u6761\u77F3"],"stone-stairs":["\u8E0F\u9053","\u4E1C\u4E0A\u6708\u53F0 \xB7 \u8E0F\u6B65\u4E0E\u5782\u5E26"],"stone-west":["\u94FA\u5730","\u897F\u4E0A\u6708\u53F0 \xB7 \u94FA\u77F3\u4E0E\u8E0F\u9053"],"stone-south":["\u4E24\u7EA7","\u5357\u6708\u53F0 \xB7 \u4E24\u7EA7\u77F3\u4F5C"],"stone-turn":["\u5305\u89D2","\u4E1C\u4E0B\u6708\u53F0 \xB7 \u538B\u9876\u4E0E\u8F6C\u89D2\u77F3"],"stone-dress":["\u51FF\u75D5","\u516B\u89D2\u53F0 \xB7 \u77F3\u9762\u4E0E\u7070\u7F1D"],"stone-east":["\u6BDB\u77F3","\u4E1C\u6708\u53F0 \xB7 \u6761\u77F3\u4E0E\u6BDB\u77F3"],"stone-se":["\u6761\u77F3","\u4E1C\u5357\u9762 \xB7 \u4E0A\u4E0B\u4E24\u53F0"],"stone-panel":["\u5D4C\u77F3","\u5357\u6708\u53F0 \xB7 \u7891\u6846\u4E0E\u6761\u77F3"],plinth:["\u67F1\u7840","\u526F\u9636 \xB7 \u4E1C\u5357\u6A90\u67F1\u7840"],"plinth-corner":["\u89D2\u67F1","\u526F\u9636 \xB7 \u89D2\u67F1\u7840"],"plinth-gate":["\u95E8\u67F1","\u5357\u95E8 \xB7 \u67F1\u7840\u4E0E\u95E8\u69DB"],lion:["\u89D2\u77F3","\u4E0A\u53F0 \xB7 \u72EE\u5934\u89D2\u77F3"],"lion-head":["\u72EE\u5934","\u4E0A\u53F0 \xB7 \u72EE\u5934\u7279\u5199"],"lion-side":["\u659C\u770B","\u4E0A\u53F0 \xB7 \u89D2\u77F3\u659C\u770B"],"lion-worn":["\u4E1C\u5317","\u4E0A\u53F0 \xB7 \u4E1C\u5317\u89D2\u4F0F\u72EE"],"lion-terrace":["\u5357\u53F0","\u5357\u6708\u53F0 \xB7 \u72EE\u5934\u89D2\u77F3"],"lion-west":["\u897F\u53F0","\u897F\u6708\u53F0 \xB7 \u4E0B\u6C89\u89D2\u77F3"]},Rf=i=>Object.hasOwn(W0,i),gf=i=>Rf(i)&&i!=="stone",Pf=i=>Object.hasOwn(G0,i),vf=i=>Pf(i)&&i!=="tile",X0=i=>i==="tablet"||Object.hasOwn(Cf,i)||Object.hasOwn(xa,i)||Object.hasOwn(Zr.wood,i)||Pf(i)||Rf(i)||!!qr(i),q0=i=>In(i)?"top":Jr(i)||Un(i)||qi(i)?"section":X0(i)?"wood":Object.keys(Zr).find(e=>Object.hasOwn(Zr[e],i)),Y0=i=>i==="stele"||i==="tablet"||qr(i)?.kind==="stele",Z0=i=>i==="roof"||i==="finial"||In(i)||Un(i)||qi(i)||Y0(i)||!!qr(i)||vf(i)||gf(i),j0=i=>Object.hasOwn(Zr.frame,i),wc=i=>i!=="paint"&&Object.hasOwn(Cf,i),Ws=i=>i==="rail"||i==="grain"||i==="east-eave"||In(i)||X0(i)||j0(i)||Jr(i)||Un(i)||qi(i),E0={"hip-porch":"nw-porch","hip-one":"nw-first","hip-beast":"nw-second","hip-head":"nw-second","hip-three":"nw3","hip-low":"nw4","hip-ridge":"nw4","hip-five":"nw5"},ab={...tu,petals:"petals","se-hip":"se2","west-porch":"we0","nw-high":"nw4","ne-tile":"ne2","sw-tile":"sw3","nw-tile":"nw2",frame:"porch",aisle:"porch",beam:"beam",joint:"corner",grain:"corner",rail:"railphoto","east-eave":"e1"},lb={main:[-27,9],south:[0,0],north:[180,0],east:[90,0],west:[-90,0],top:[-30,40],section:[0,0]},Kn={...xu,...eu,petals:[14.036,22.742,6.888,69,-17,.68,1.09,9,2],gate:[0,6.4,14.3,-13,2,8.2,13,35,1],balcony:[-.2,18.5,11.85,-28,8,6.1,9.1,32,2],rail:[-7.69,27.59,9.46,-13,-10,2.03,2.16,24,3],roof:[0,52.9,0,-27,26,27.8,30,30,5],finial:[0,59.2,0,-26,3,14.6,11.5,25,6],near:[-2.16,21.88,12.08,-23,-22,4.75,6.25,36,2],infill:[0,21.89,12.15,7,-20,4.35,6.5,34,2],corner:[5,21.58,12.4,42,-18,6.8,8.4,32,2],"east-eave":[12.6,15.43,4.33,98.8,-27.88,7.6,8.5,14.32,1],soffit:[3.5,21.65,12.8,27,-16,8.9,8,32,2],frame:[15.24,8.1,2.23,74,-11,4.6,4,25,1],aisle:[15.05,7.62,2.23,199,-24,4.35,3.25,53,1],beam:[9.88,46.18,1.82,78,-16,3.7,3.5,21,5],joint:[11.6,21.52,4.84,66,-19,4.8,3.95,25,2],grain:[12.24,22.17,5.08,52,-15,1.55,1.73,23,2],wood:[-5.95,8.33,15.42,-34,-11,3.65,3,18,1],paint:[4.48,20.24,11.57,34,-12,4.7,3.5,24.35,2],mural:[-9.695,30.296,5.254,-44,-6,1.27,2.58,42,3],"mural-se":[5.254,30.296,9.695,45,-5,1.28,2.58,42,3],"mural-high":[9.55,46.855,-2.899,90,-7,1.53,2.3,44,5],"mural-low":[11.4495,12.798,-3.43,90,-6,1.34,2.76,43,1],window:[3.341,19.754,11.145,13,6,3.06,2.49,27,2],"window-door":[-10.66,28.48,0,-81,7,3.42,4.28,29,3],"window-side":[7.24,37.26,7.24,38,6,3.41,4.18,27,4],"window-north":[0,19.74,-11.09,168,4,3.57,4.32,30,2],"window-top":[9.675,45.1,-2.93,81,6,2.9,2.23,25,5],tile:[-3.35,47.87,11.27,-34,24,4.95,3.95,23,5],mouth:[0,47.446,12.45,-9,8,.88,1.32,24,5],drip:[0,9.277,17.91,14,24,.5,.72,22,1],"se-hip":[15.017,23.108,6.22,65,6,.79,1.45,23,2],"west-porch":[-17.947,9.32,-.2,-91,5,1.57,3.4,23,1],"nw-high":[-7,39.88,-11.61,-142,5,1.88,4.25,23,4],"ne-tile":[15.017,23.108,-6.22,119,7,.78,1.38,23,2],"sw-tile":[-5.851,31.73,14.126,-30,6,.78,1.38,23,3],"nw-tile":[-6.22,23.121,-15.017,-152,7,.76,1.16,23,2],"hip-porch":[-7.09,10.37,17.12,-99,9,1.68,2.24,23,1],"hip-one":[-6.02,15,14.53,-91,11,1.72,2.1,23,1],"hip-three":[-5.34,32.39,12.9,-96,8,1.84,2.5,23,3],"hip-four-east":[13.51,40.03,5.595,116,6,.49,.52,23,4],"hip-five":[-4.56,48.57,11.01,-62,13,1.38,2.33,25,5],"hip-glaze":[-12.856,47.789,5.327,-29,6,.51,.59,22,5],"hip-ridge":[-4.81,40.89,11.62,-78,20,4.32,4.78,29,4],"hip-beast":[-6.07,23.54,14.67,-69,9,2.28,1.91,25,2],"hip-head":[-5.892,24.198,14.224,-72,4,.54,.43,22,2],"hip-mask":[-6.369,22.938,15.243,-52,8,.455,.421,22,2],"hip-low":[-5.1,41.16,12.312,-91,6,.555,.485,23,4],stone:[-6.77,2.54,18.25,-29,9,4.22,3.6,21,0],"stone-stairs":[19.15,2.52,5.02,26,28,4.92,7.64,20,0],"stone-west":[-19.97,2.49,4.82,-21,29,5.9,9.35,19,0],"stone-south":[0,1.86,24.84,3,3,5.82,16.92,25,0],"stone-turn":[24.83,1.24,6.84,58,20,2.25,2.94,20,0],"stone-dress":[16.65,3.24,8.3,40,7,1.08,1.42,21,0],"stone-east":[23.6,.96,5.81,65,6,3.13,5.26,24,0],"stone-se":[18.84,1.85,12.41,66,3,6.65,7.78,22,0],"stone-panel":[2.69,2.57,24.06,13,4,2.85,4.42,22,0],plinth:[9.069,3.69,12.239,71,23,1.04,1.38,25,1],"plinth-corner":[6.241,3.69,15.067,-11,19,1.1,1.41,25,1],"plinth-gate":[2.241,3.7,15.12,15,24,1.04,1.27,25,1],lion:[7.36,3.73,17.77,22.5,35,1.26,1.36,23,0],"lion-head":[7.36,3.77,17.77,9,24,.62,.67,22,0],"lion-side":[7.36,3.73,17.77,72,26,1.27,1.5,24,0],"lion-worn":[17.59,3.69,-7.27,134,44,1.17,1.31,23,0],"lion-terrace":[4.64,3.523,23.99,45,32,1.22,1.38,23,0],"lion-west":[-23.06,3.262,3.58,-50,32,1.48,1.55,24,0],plaque:[0,21.35,12.88,0,-4,2.86,4.39,22,2],stele:[3.96,4.9475,13.53,4,1.5,3.95,2.32,34,0],tablet:[-4.535,4.708,13.53,-4,1.5,3.32,2.4,31,0],interior:[-.4,12.9,0,-12,-57,12,12,78,1]};for(let[i,e]of Object.entries(Jo))Kn[i]=e.view;for(let[i,[e]]of Object.entries({...Af,...Tf,...Ef}))Kn[i]=e;var Dn=j("choices"),Hi=j("choiceItems"),Gr=j("choiceSides"),ma={buddha:"\u9996\u5C42\u91CA\u8FE6\u5750\u50CF",coffer:"\u9996\u5C42\u85FB\u4E95",wall:"\u9996\u5C42\u5185\u58C1",paint:"\u6831\u773C\u58C1\u4E0E\u65E7\u6F06",window:"\u7A97\u68C2\u4E0E\u683C\u6247",tile:"\u74E6\u9762\u4E0E\u6A90\u89D2",stone:"\u53F0\u57FA\u4E0E\u77F3\u4F5C",plaque:"\u533E\u989D",stele:"\u7891\u523B"},xf=["\u5357\u9762","\u4E1C\u5357\u9762","\u4E1C\u9762","\u5317\u9762","\u897F\u9762","\u897F\u5357\u9762"],A0=["\u526F\u9636","\u95E8\u5185","\u4E00\u5C42","\u4E8C\u5C42","\u4E8C\u5C42\u5E73\u5EA7\u4E0B","\u4E09\u5C42","\u56DB\u5C42","\u4E94\u5C42"];function cb(i){let e={buddha:Ef,coffer:Tf,wall:Af,paint:Cf,window:xa,tile:G0,stone:W0}[i],t=e?Object.entries(e).map(([n,[,s]])=>[n,s]):Object.entries(Jo).filter(([,n])=>n.kind===i).map(([n,s])=>[n,s.title]);return i==="stele"&&t.unshift(["stele","\u5357\u5ECA \xB7 \u4E1C\u4FA7\u4E24\u7891"],["tablet","\u5357\u5ECA \xB7 \u897F\u4FA7\u4E24\u7891"]),t.map(([n,s])=>{let r=n==="plaque-ni"?"\u5317\u9762\u95E8\u5185 \xB7 \u6A2A\u533E":n==="plaque-n3"?"\u5317\u9762\u4E09\u5C42 \xB7 \u6A2A\u533E":s,o=i==="plaque"?xf.find(c=>r.startsWith(c)):"",[a,l]=r.slice(o.length).split(" \xB7 ");return{value:n,title:s,side:o,where:a,name:l}})}var If=Object.fromEntries(Object.keys(ma).map(i=>[i,cb(i)]));If.plaque.sort((i,e)=>A0.indexOf(i.where)-A0.indexOf(e.where));var Xi=null;function Xs(i=!1){if(!Xi)return;let e=Xi;Xi=null,Dn.hidden=!0,e.setAttribute("aria-expanded","false"),i&&e.focus({preventScroll:!0})}function $0(){if(!Xi)return;let i=Xi.getBoundingClientRect(),e=i.left+i.width/2,t=Math.max(10,Math.min(e-Dn.offsetWidth/2,innerWidth-Dn.offsetWidth-10));Dn.style.left=t+"px",Dn.style.setProperty("--tip",e-t+"px"),Dn.style.bottom=innerHeight-i.top+11+"px";let n=Math.min(j("tools").getBoundingClientRect().bottom+10,Math.max(10,i.top-160));Dn.style.maxHeight=Math.max(0,i.top-n-11)+"px"}function C0(i){if(Xi===i){Xs(!0);return}Xs(),Sn(),$r(!1),Xi=i;let e=i.dataset.key,t=If[e];i.setAttribute("aria-expanded","true"),Dn.setAttribute("aria-label","\u9009\u62E9"+ma[e]),Dn.dataset.kind=e,Gr.hidden=e!=="plaque",Gr.replaceChildren(),j("choiceTitle").textContent=ma[e],j("choiceTitle").hidden=e==="plaque";function n(r){for(let o of Gr.children)F0(o,o.textContent===r);Hi.replaceChildren();for(let{value:o,title:a,where:l,name:c}of t.filter(h=>h.side===r)){let h=document.createElement("button");h.dataset.value=o,h.setAttribute("aria-label",a),h.setAttribute("aria-pressed",String(o===me));let u=document.createElement("small");u.textContent=l,h.append(u,c),h.onclick=()=>{Xs(),gs(o,!1),j("angles").querySelector('[data-key="'+e+'"]').focus({preventScroll:!0})},Hi.append(h)}Hi.scrollTop=0,Hi.querySelector("[aria-pressed=true]")?.scrollIntoView({block:"nearest"})}if(e==="plaque")for(let r of xf){let o=document.createElement("button");o.textContent=r,o.onclick=()=>n(r),Gr.append(o)}Dn.hidden=!1,$0(),n(t.find(r=>r.value===me)?.side??(e==="plaque"?xf[0]:"")),(Hi.querySelector("[aria-pressed=true]")||Hi.firstChild).focus({preventScroll:!0})}function hb(){j("choiceClose").onclick=()=>Xs(!0);let i=e=>{Xi&&!Dn.contains(e.target)&&!Xi.contains(e.target)&&Xs()};document.addEventListener("pointerdown",i,!0),document.addEventListener("focusin",i),window.addEventListener("resize",$0),Dn.onkeydown=e=>{if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),Xs(!0);return}let t=[...Hi.children],n=[...Gr.children],s=t.indexOf(e.target),r=n.indexOf(e.target),o=getComputedStyle(Hi).gridTemplateColumns.split(" ").length,a={ArrowLeft:-1,ArrowRight:1,ArrowDown:o,ArrowUp:-o},l;e.key==="Home"&&(l=(r<0?t:n).at(0)),e.key==="End"&&(l=(r<0?t:n).at(-1)),s>=0&&Object.hasOwn(a,e.key)&&(l=t[s+a[e.key]],e.key==="ArrowUp"&&s<o&&(l=Gr.querySelector("[aria-pressed=true]")||j("choiceClose"))),e.target===j("choiceClose")&&e.key==="ArrowDown"&&(l=t[0]),r>=0&&(e.key==="ArrowDown"&&(l=Hi.querySelector("[aria-pressed=true]")||t[0]),(e.key==="ArrowRight"||e.key==="ArrowLeft")&&(l=n[(r+a[e.key]+n.length)%n.length])),l&&(e.preventDefault(),l.focus())}}function yc(){Xs();let i=In(me)?"\u98CE\u94CE\u5B9E\u62CD":Un(me)?"\u85FB\u4E95\u56FE\u5F55":Jr(me)?"\u58C1\u753B\u56FE\u5F55":wc(me)||Object.hasOwn(xa,me)?"\u5B9E\u666F\u5BF9\u7167":"\u5B9E\u666F\u53E0\u5408",e=j("alignment");e.title=i,e.setAttribute("aria-label",i),e.querySelector("span").textContent=i;let t=q0(me),n=j("angles"),s=In(me),r=s?Sm(me):Zr[t];if(va?.view(me),Ws(me)||Ws(location.hash.slice(1))){let o=me==="main"?"":"#"+me;o!==location.hash&&history.replaceState(history.state,"",location.pathname+location.search+o)}if(P0.forEach(o=>xi(o,o.dataset.preset===t)),n.hidden=t==="main",n.replaceChildren(),!n.hidden)for(let[o,a]of Object.entries(r)){let l=document.createElement("button");if(l.dataset.key=o,l.textContent=a,Object.hasOwn(ma,o)){let c=If[o].find(h=>h.value===me);l.className="photo-choice",l.setAttribute("aria-haspopup","dialog"),l.setAttribute("aria-controls","choices"),l.setAttribute("aria-expanded","false"),l.title=ma[o]+(c?" \xB7 "+c.title:""),l.setAttribute("aria-label",l.title),xi(l,!!c),l.onclick=()=>C0(l),l.onkeydown=h=>{(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),C0(l))}}else xi(l,me===o||s&&hs(o)===hs(me)&&!/-(close|mouth)$/.test(o)),l.onclick=()=>{gs(o),n.querySelector('[data-key="'+o+'"]').focus({preventScroll:!0})};n.append(l)}n.classList.toggle("bell-views",s)}function Sc(){let i=innerWidth,e=innerHeight,t=i<=595&&e>i,n=e<=580&&i>e,s=t?j("stack").getBoundingClientRect().bottom+10:n?12:i<885?j("brand").getBoundingClientRect().bottom+14:Math.max(22,e*.051),r=e-j("dock").getBoundingClientRect().top+(n?9:t?18:Math.max(17,e*.028));(Z0(me)||j("tools").getBoundingClientRect().left<i*.5+30)&&(s=Math.max(s,j("brand").getBoundingClientRect().bottom+10,j("tools").getBoundingClientRect().bottom+10),t&&e>i*1.8&&(r=Math.max(r,e-j("orientation").getBoundingClientRect().top+6)));let o=n?48:t?13:i<=880?56:Math.max(76,i*.07);document.body.style.setProperty("--pt",s+"px"),document.body.style.setProperty("--pb",r+"px");let a={top:s,bot:r,w:Math.max(i*.5,i-2*o),h:Math.max(e*.35,e-r-s)},l=Math.min(a.w/1050,a.h/1388);return Object.assign(j("poster").style,{left:i*.5-832*l+"px",top:s+(a.h-1388*l)/2-12*l+"px",width:1664*l+"px",height:1480*l+"px"}),a.coverHeight=1388*l,a}function K0(i){return Kn[me]&&!Z0(me)?0:(i.bot-i.top)*.5}function ub(i){Se!==i&&(lt?.dispose(),Se=i,lt=new dc(Se,sn.canvas),lt.zoomToCursor=!0,lt.screenSpacePanning=!0,lt.minDistance=.55,lt.maxDistance=650,lt.maxZoom=50,lt.minZoom=.27,lt.rotateSpeed=.73,lt.panSpeed=.9,lt.addEventListener("start",()=>{hn=null,$r(!1),$n=!1}),lt.addEventListener("change",()=>{pa||($n=!1,gi.motion(),Wt())}))}function Vs(i=!1){hn=null,pa=!0;let e=Se,t=Se?.position.clone(),n=vi.fov,s=lt?.target.clone(),r=Kn[me],o=it.filter(b=>b.shown),a=Sc(),l=["south","north","east","west","section"].includes(me);ub(l?da:vi),lt.minDistance=gf(me)?.19:vf(me)||In(me)?.24:.55;let c=new Gt;for(let b of o)c.union(b.bounds);let h=c.getCenter(Kt());h.x=h.z=0;let[u,f]=(lb[me]||r.slice(3,5)).map(jn),d=Kt(Math.sin(u)*Math.cos(f),Math.sin(f),Math.cos(u)*Math.cos(f)),g=I0.clone().cross(d).normalize(),v=d.clone().cross(g);Se.zoom=1;let m;if(r){h=Kt(...r.slice(0,3)),Se.fov=r[7];let b=Math.max(r[5],r[6]*Qe/vt);if(qr(me)?.kind==="plaque"&&vt>595){let x=Math.max(.5*vt,2*j("stack").getBoundingClientRect().left-vt-32);b=Math.max(b,r[6]*.89*Qe/x)}if(qr(me)?.kind==="plaque"&&(b=Math.max(b,r[5]*.71*Qe/a.h)),(vf(me)||In(me)||gf(me))&&(b=Math.max(b,r[5]*.77*Qe/a.h)),Y0(me)){let x=qr(me)?r[5]*.74:me==="stele"?2.92:2.44;b=Math.max(b,x*Qe/a.h)}(me==="roof"||me==="finial")&&(b=Math.max(r[5]*Qe/a.h,r[6]*Qe/a.w)),me==="coffer"&&(b=Math.max(b,10.1*Qe/a.h)),qi(me)&&(b=Math.max(b,r[5]*.93*Qe/a.h,r[6]*Qe/a.w)),m=b/(2*Math.tan(jn(Se.fov/2))),Ws(me)&&(m=r[5]/(2*Math.tan(jn(Se.fov/2))),Se.fov=Ft.radToDeg(2*Math.atan(b/(2*m)))),me==="interior"&&(m=Math.min(m,10.25))}else{let b=Hs.filter(x=>x.entry.shown).map(({point:x})=>x);if(l){let x=Math.max(...b.map(_=>Math.max(Math.abs(_.dot(g))*Qe/a.w,Math.abs(_.y-h.y)*Qe/a.h)));Object.assign(Se,{left:-x*vt/Qe,right:x*vt/Qe,bottom:-x,top:x}),m=160}else{if(Se.fov=me==="top"?25:18,me==="main"&&!nn&&o.length===it.length){let _=1.1928742965697694;Se.fov=Ft.radToDeg(2*Math.atan(Math.tan(jn(9))*Qe/(a.coverHeight*_)))}let x=Math.tan(jn(Se.fov*.5));for(let _=0;_<5;_++){let T=b.map(A=>A.clone().sub(h));m=Math.max(...T.map(A=>A.dot(d)+Qe/x*Math.max(Math.abs(A.dot(v))/a.h,Math.abs(A.dot(g))/a.w)));let E=T.map(A=>A.dot(v)/(m-A.dot(d)));h.addScaledVector(v,(Math.max(...E)+Math.min(...E))*.5*m)}}}Se.setViewOffset(vt,Qe,0,K0(a),vt,Qe);let p=d.multiplyScalar(m);if(i&&e===Se&&Se===vi&&!matchMedia("(prefers-reduced-motion:reduce)").matches){let b=new Ni().setFromVector3(t.sub(s)),x=new Ni().setFromVector3(p);x.theta=b.theta+Math.atan2(Math.sin(x.theta-b.theta),Math.cos(x.theta-b.theta));let _=Se.fov,T=performance.now();if(r){let E=Se.clone();E.position.copy(h).add(p),E.near=.03,E.far=500,E.lookAt(h),E.updateProjectionMatrix(),gi.preload(E,{...B0(E,m,m),level:r[8]})}hn=E=>{let A=Ft.clamp((E-T)/740,0,1),P=(1-Math.cos(A*Math.PI))/2;lt.target.lerpVectors(s,h,P),Se.position.setFromSphericalCoords(Ft.lerp(b.radius,x.radius,P),Ft.lerp(b.phi,x.phi,P),Ft.lerp(b.theta,x.theta,P)).add(lt.target),Se.fov=Ft.lerp(n,_,P),A>=1&&(hn=null)},hn(T)}else Se.position.copy(h).add(p),lt.target.copy(h);Se.updateProjectionMatrix(),lt.update(),pa=!1,$n=!0,document.body.dataset.detail="refining",Wt()}var uf=new U,bc=0;function fb(){let i=me==="rail"||j0(me)||Object.hasOwn(Zr.near,me)||me==="wood"||Pf(me),e=Rf(me),t=me==="gate"||me==="balcony"||Object.hasOwn(xa,me),n=!hn&&Se===vi?lt.getDistance()*Math.tan(jn(Se.fov/2))*Math.max(1,Se.aspect):1/0,s=i&&n<5.2?9.5:e&&n<4.2?6.65:In(me)&&n<1.72?3.85:t&&n<8.5?14:0;if(!s&&!bc||s===bc&&!St.shadowMap.needsUpdate&&uf.distanceToSquared(lt.target)<.16)return;let r=_t.shadow.camera;if(s){uf.copy(lt.target);let o=_t.position.clone().sub(_t.target.position).normalize(),a=new U().crossVectors(r.up,o).normalize(),l=new U().crossVectors(o,a),c=uf.clone().sub(_t.position),h=c.dot(a),u=c.dot(l);Object.assign(r,{left:h-s,right:h+s,bottom:u-s,top:u+s}),_t.shadow.normalBias=t?.009:i?.005:.0026,_t.shadow.bias=t?-24e-6:i?-15e-6:-9e-6}else Object.assign(r,{left:-40,right:40,bottom:-48,top:53}),_t.shadow.normalBias=.042,_t.shadow.bias=-94e-6;bc=s,r.updateProjectionMatrix(),St.shadowMap.needsUpdate=!0}function Wt(i=!1,e=!1){St&&(e||Sf?.cancel(),i&&(St.shadowMap.needsUpdate=!0),ff||(ff=requestAnimationFrame(db)))}function db(i){if(ff=0,!Se||!ms||j("modal").open&&(document.body.dataset.ready==="true"||j("modal").querySelector(".folio-alignment")))return;if(!gi.available()){Wt(!1,!0);return}let e=Math.max(0,Math.min(100,i-df));df=i,(hn||Gs)&&(pa=!0,hn?hn(i):Se.position.sub(lt.target).applyAxisAngle(I0,-e*115e-6).add(lt.target),lt.update(),pa=!1,(hn||Gs)&&Wt()),J3=Se===da&&Math.abs(Se.quaternion.x)+Math.abs(Se.quaternion.y)<1e-4,Hr.visible=fs.visible=it[0].shown&&!Lt&&Se.position.y>Xr+.01&&Se!==da;let t=1;if(Se===vi){let h=Se.getWorldDirection(Kt()),u=Se.position.dot(h),f=1/0;for(let d of Hs)d.entry.shown&&(f=Math.min(f,d.point.dot(h)-u));t=f,Se.near=Math.max(.03,f*.37),Se.far=Math.max(250,Se.position.length()+170),Se.updateProjectionMatrix()}!hn&&gi.quiet()&&!ps&&(!$n||Mc)&&H0(),fb();let n=Lt||nn>0||!it[2].shown||jr(me)||Ys(me)||qi(me);N0.expose(Se,n,ps?.visible,Tn||it.some(h=>!h.shown));let s=gi.update(Se,B0(Se,lt.getDistance(),t));St.shadowMap.needsUpdate&&gi.shadowCasters(bc?_t:null);let r=va.frame(s),o=O0(Se,St.domElement.height,Tn||Lt);try{St.render(qs,Se)}finally{o?.()}gi.drawn(),!hn&&!Gs&&!r&&gi.quiet()&&Sf.present(s),document.body.dataset.detail!==s&&(document.body.dataset.detail=s),j("poster").hidden||requestAnimationFrame(()=>{ms&&(j("poster").hidden=j("loading").hidden=!0)});let a=lt.getAzimuthalAngle();j("needle").setAttribute("transform","rotate("+Ft.radToDeg(a)+" 34 34)");let l=Se===vi?2*lt.getDistance()*Math.tan(jn(Se.fov/2)):(Se.top-Se.bottom)/Se.zoom,c=[.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100].filter(h=>h*Qe/l<=97).pop()||.01;j("ticks").style.width=c*Qe/l+"px",j("length").textContent=c+" m",document.body.classList.toggle("focus",!!Kn[me]||l<Math.min(52,1.07*(it.at(-1).bounds.max.y-it[0].bounds.min.y))&&!$n),rb(),j("points").hidden||xb()}function pb(){tf();let i=vt/Qe;if(vt=sn.main.clientWidth,Qe=sn.main.clientHeight,vt<=0||Qe<=0||!ms){Sc();return}if(St.setDrawingBufferSize(vt,Qe,Math.min(devicePixelRatio||1,2)),$n)Vs();else{Se===da&&(Se.left*=vt/Qe/i,Se.right*=vt/Qe/i);let e=Sc();Se.setViewOffset(vt,Qe,0,K0(e),vt,Qe),Wt()}}function $r(i){Gs!==i&&(Gs=i,xi(j("rotate"),i),i&&(hn=null,df=performance.now()),Wt())}var _f={\u9ED8\u8BA4:[38,30,100],\u6E05\u6668:[77,12,86],\u6B63\u5348:[0,72,108],\u9EC4\u660F:[-76,9,95]},J0={\u6674\u6717:0,\u8584\u4E91:42,\u9634\u5929:92},yf=["bearing","altitude","power","cloud"];function ha([i,e,t,n=0]=_f.\u9ED8\u8BA4){let s=jn(i),r=jn(e),o=n/100,a=1-Ft.smoothstep(e,6,35);um(o),_t.position.set(118*Math.sin(s)*Math.cos(r),31+118*Math.sin(r),118*Math.cos(s)*Math.cos(r)),_t.color.setHex(16773082).lerp(new Le(16757098),a).lerp(new Le(16775663),o),_t.intensity=(3.4-.69*a)*t*.01*(1-.95*o),_t.shadow.radius=1.2+o,ua.color.setHex(14084351).lerp(new Le(15922943),o),ua.groundColor.setHex(16772315).lerp(new Le(14542062),o*.68),ua.intensity=(1.81-.21*a)*(1+.66*o),fa.color.setHex(16774371).lerp(new Le(16769474),a),fa.intensity=(.48-.08*o)*(1-.24*a),fs.material.opacity=.00164*t*(1-.91*o),document.body.dataset.sky=o>.8?"cloudy":o>.1?"veil":a>.5?"warm":"clear",j("sunDisc").style.cssText="left:"+(50+i*.24)+"%;bottom:"+(23+e*.73)+"%;opacity:"+(1-.6*o)*Math.min(t/85,1);let l=[i,e,t,n];yf.forEach((c,h)=>{j(c).value=l[h],j(c).nextElementSibling.value=l[h]+(h<2?"\xB0":"%")});for(let c of j("lighting").children)xi(c,_f[c.textContent].every((h,u)=>l[u]===h));for(let c of j("weather").children)xi(c,J0[c.textContent]===n);Wt(!0)}function mb(){let i=()=>yf.map(e=>+j(e).value);for(let e of yf)j(e).oninput=()=>ha(i());for(let[e,t]of[["lighting",_f],["weather",J0]])for(let[n,s]of Object.entries(t)){let r=document.createElement("button");r.textContent=n,r.onclick=()=>ha(e==="lighting"?[...s,+j("cloud").value]:[...i().slice(0,3),s]),j(e).append(r)}j("sunReset").onclick=()=>ha(),ha()}var bf="";function zs(){let i=it.filter(n=>n.shown).length,e=nn*3.15;u0(it.find(n=>n.i===1).shown,e);for(let n of it){let s=e*n.i;for(let r of n.nodes)r.visible=n.shown,r.position.y=s;n.bounds.copy(n.initial).translate(Kt(0,s,0)),n.check.checked=n.shown,n.check.disabled=i===1&&n.shown,n.solo.textContent=i===1&&n.shown?"\u8FD8\u539F":"\u72EC\u663E",n.solo.setAttribute("aria-label",i===1&&n.shown?"\u663E\u793A\u5168\u90E8":"\u72EC\u663E"+n.name),xi(n.solo,i===1&&n.shown)}for(let n of Hs)n.point.y=n.baseY+e*n.entry.i;H0(),_t.target.position.y=31+e*3,_t.position.y=31+e*3+118*Math.sin(jn(+j("altitude").value)),j("spread").value=Math.round(nn*100),j("spread").nextElementSibling.value=j("spread").value+"%",xi(j("clay"),Tn),xi(j("cut"),Lt),j("offsetBox").hidden=!Lt,j("offset").value=Wi.constant,j("offset").nextElementSibling.value=Wi.constant.toFixed(1)+" m",j("layers").classList.toggle("on",i<it.length||nn>0||Lt||Tn||!j("layerPanel").hidden&&!j("float").hidden);let t=[nn,Lt,Wi.constant,...it.map(n=>n.shown)].join("/");Wt(bf!==t),bf=t}function gb(){for(let i of it.slice().reverse()){let e=document.createElement("div");e.className="row",e.innerHTML='<label><input type="checkbox" checked>'+["\u53F0\u57FA\u4E0E\u8E0F\u9053","\u4E00\u5C42\u4E0E\u526F\u9636","\u4E8C\u5C42\u4E0E\u5E73\u5EA7","\u4E09\u5C42\u4E0E\u5E73\u5EA7","\u56DB\u5C42\u4E0E\u5E73\u5EA7","\u4E94\u5C42\u4E0E\u6512\u5C16\u9876","\u5854\u5239\u4E0E\u94C1\u94FE"][i.i]+"</label><button>\u72EC\u663E</button>",i.check=e.querySelector("input"),i.solo=e.querySelector("button"),i.check.onchange=()=>{i.shown=i.check.checked,zs(),$n&&!Kn[me]&&Vs()},i.solo.onclick=()=>{let t=i.shown&&it.filter(n=>n.shown).length===1;it.forEach(n=>n.shown=t||n===i),Kn[me]&&(me="main",yc()),zs(),Vs(),innerWidth<900&&Sn()},j("rows").appendChild(e)}j("all").onclick=()=>{it.forEach(i=>i.shown=!0),nn=0,zs(),Vs()},j("clay").onclick=()=>{Tn=!Tn,zs(),Yr()},j("cut").onclick=()=>{Lt=!Lt,Wi.constant=0,Lt?(me="section",it.forEach(i=>i.shown=!0),nn=0):me==="section"&&(me="south"),yc(),Yr(),zs(),Vs()},j("offset").oninput=()=>{bf="",Wi.constant=+j("offset").value,j("offset").nextElementSibling.value=Wi.constant.toFixed(1)+" m",Wt(!0)},j("spread").oninput=()=>{nn=+j("spread").value/100,Kn[me]&&(me="main",yc()),zs(),Vs()}}var Mf=[[6,"\u5854\u5239",60.4,1,"finial","\u5239\u5EA7\u4E0A\u76AE\u6807\u9AD8 56.250 \u7C73\uFF0C\u81F3\u5239\u5C16\u8FD8\u6709 9.520 \u7C73\u3002\u8986\u94B5\u548C\u4E94\u91CD\u76F8\u8F6E\u4E4B\u4E0A\u6536\u4EE5\u4EF0\u6708\u3001\u5B9D\u73E0\u3002"],[5,"\u6512\u5C16\u9876",51,6,"roof","\u516B\u6761\u5C4B\u810A\u5411\u4E2D\u5FC3\u6C47\u805A\u3002\u9876\u5C42\u5404\u9053\u69EB\u7684\u6C34\u5E73\u95F4\u8DDD\u548C\u4E3E\u9AD8\u51B3\u5B9A\u5761\u9762\u66F2\u7EBF\u3002"],[5,"\u4E94\u5C42",45.1,9.9,"top","\u6700\u9AD8\u660E\u5C42\u7684\u5916\u69FD\u67F1\u5934\u5BF9\u8FB9\u8DDD\u4E3A 19.276 \u7C73\u3002\u4E94\u5C42\u6A90\u53E3\u5728\u5730\u576A\u4EE5\u4E0A 47.205 \u7C73\u3002"],[4,"\u5E73\u5EA7",35.9,11.9,"balcony","\u56DB\u9053\u5E73\u5EA7\u7531\u6697\u5C42\u94FA\u4F5C\u627F\u6258\u3002\u6BCF\u9762\u680F\u6746\u5206\u4E3A\u56DB\u6BB5\uFF0C\u4E09\u6839\u77ED\u67F1\u5206\u522B\u4E0E\u677F\u4E0B\u7684\u51FA\u5934\u6728\u5BF9\u9F50\u3002"],[3,"\u6697\u5C42",26.3,11.2,"section","\u76F8\u90BB\u7684\u660E\u5C42\u4E4B\u95F4\u85CF\u6709\u6697\u5C42\u3002\u659C\u6491\u4E0E\u6C34\u5E73\u6881\u678B\u76F8\u4EA4\uFF0C\u5E73\u5EA7\u7531\u6B64\u5411\u5916\u51FA\u6311\u3002"],[2,"\u6597\u6831",21.7,12.4,"near","\u67F1\u5934\u3001\u8865\u95F4\u548C\u8F6C\u89D2\u7684\u94FA\u4F5C\u5206\u522B\u4F4D\u4E8E\u67F1\u9876\u3001\u4E24\u67F1\u4E4B\u95F4\u548C\u89D2\u67F1\u4E0A\u3002\u5B83\u4EEC\u5411\u5916\u51FA\u6311\uFF0C\u627F\u6258\u5C4B\u6A90\u3002"],[1,"\u9996\u5C42\u91CD\u6A90",13.8,15.6,"south","\u7B2C\u4E00\u660E\u5C42\u6A90\u53E3\u6807\u9AD8 13.824 \u7C73\uFF0C\u5916\u56F4\u518D\u52A0\u526F\u9636\u4E00\u6A90\uFF0C\u5168\u5854\u5171\u516D\u9053\u6A90\u3002"],[1,"\u526F\u9636",8.8,17,"frame","\u9996\u5C42\u5916\u5708\u7ED5\u4EE5\u4E00\u5468\u5ECA\u5E91\u3002\u526F\u9636\u4E0E\u9996\u5C42\u5171\u7528\u6807\u9AD8 3.635 \u7C73\u7684\u53F0\u57FA\uFF0C\u526F\u9636\u666E\u62CD\u678B\u4E0A\u76AE\u6807\u9AD8\u4E3A 8.012 \u7C73\u3002"],[0,"\u53F0\u57FA",1.9,19,"south","\u65B9\u5F62\u4E0B\u53F0\u627F\u6258\u516B\u89D2\u5F62\u4E0A\u53F0\u3002\u6B63\u5357\u6708\u53F0\u5411\u5916\u4F38\u51FA\uFF0C\u7531\u8E0F\u9053\u63A5\u81F3\u5730\u9762\u3002"]];function vb(){Mf.forEach(i=>{let[,e,,,t,n]=i,s=document.createElement("button");s.textContent=e,i.el=s,s.onclick=()=>{Sn(),j("note").querySelector("h3").textContent=e,j("note").querySelector("p").textContent=n,j("note").hidden=!1,j("detail").onclick=()=>{ga(!1),gs(t)}},j("points").append(s)}),j("pins").onclick=()=>{Sn(),ga(j("points").hidden)},j("unpin").onclick=()=>j("note").hidden=!0}function ga(i){j("points").hidden=!i,xi(j("pins"),i),j("note").hidden=!0,Wt()}function xb(){let i=lt.getAzimuthalAngle(),e=[],t=j("dock").getBoundingClientRect().top-13,n=j("brand").getBoundingClientRect().bottom+12;Mf.forEach(([s,r,o,a],l)=>{let c=Mf[l].el,h=it[s],u=l%2?1:-1,f=i+u*.65,d=Lt?0:a,g=Kt(Math.sin(f)*d,o+nn*3.15*s,Math.cos(f)*d).project(Se),v=(g.x+1)*vt/2+u*Math.min(vt*.11,64),m=(1-g.y)*Qe/2;c.hidden=!h.shown||g.z>1||g.z<-1||v<40||v>vt-40||m<n||m>t||e.some(([p,b])=>Math.abs(p-v)<84&&Math.abs(b-m)<34),c.hidden||(e.push([v,m]),c.style.left=v+"px",c.style.top=m+"px")})}function Sn(i=""){let e=i==="day",t=i==="layers";j("float").hidden=!i,j("float").classList.toggle("solar",e),j("panelTitle").textContent=e?"\u65E5\u7167":"\u6784\u4EF6\u5206\u5C42",j("sunPanel").hidden=!e,j("layerPanel").hidden=!t,j("layers").setAttribute("aria-expanded",String(t)),j("day").setAttribute("aria-expanded",String(e)),j("day").classList.toggle("on",e),j("layers").classList.toggle("on",t||Tn||Lt||nn>0||it.some(n=>!n.shown)),i&&(j("float").scrollTop=0,j("note").hidden=!0)}function gs(i,e=!0){Sn(),$r(!1),j("note").hidden=!0,(In(i)||In(me))&&(e=!1),(i==="aisle"||me==="aisle"||jr(i)||jr(me)||qi(i)||qi(me)||Ys(i)||Ys(me))&&(e=!1),me=i,Kn[i]&&(it.forEach(n=>n.shown=!0),nn=0);let t=i==="section";Ws(i)&&ga(!1),(Lt!==t||Tn&&Ws(i))&&(Lt=t,Ws(i)&&(Tn=!1),Yr()),Wi.constant=0,yc(),zs(),Vs(e)}function _b(){ga(!1),it.forEach(i=>i.shown=!0),nn=0,Tn=!1,Lt=!1,ha(),Yr(),gs("main",!1),location.hash&&history.replaceState(null,"",location.pathname+location.search)}function Kr(){let i=location.hash.slice(1),e=/^(?:compare|alignment)(?:\/(air|side|up|north|nw(?:[2-5]|-porch|-first|-second)?|(?:ne|sw|se|ea|we|so|no)[0-5]|south|e[0-5]|[bc][234]|porch|beam|corner|petals|railphoto))?(?:\/(column|bay|plaques|side-ang|corner-ang|bracket|tips|deck|spire|apron|porch-row|first-row|second-row|row|left-end|right-end|ridge|flower|end-cut))?\/?$/.exec(i);return e?{kind:"alignment",camera:e[1]||"porch",spot:e[2]}:i==="gallery"||i==="photos"?{kind:"photos"}:i==="about"||i==="draw"?{kind:i}:null}function Q0(i,e){history.replaceState(history.state,"",location.pathname+location.search+"#compare/"+i+(e?"/"+e:""))}function Gi(i,e="porch",t){va?.stop(),Sn(),$r(!1);let n=j("modal");if(n.classList.toggle("info",i==="about"),n.classList.toggle("window-study",i==="windows"||i==="interior-art"),j("modalBody").replaceChildren(),n.open||n.showModal(),i==="interior-art"){zr(),j("heading").textContent=Un(e)?"\u9996\u5C42\u85FB\u4E95\u56FE\u5F55":"\u9996\u5C42\u58C1\u753B\u56FE\u5F55";let s=document.createElement("iframe");s.title=Un(e)?"\u6597\u516B\u85FB\u4E95\u4E0E\u6444\u5F71\u8D44\u6599":"\u9996\u5C42\u5185\u58C1\u4E0E\u6444\u5F71\u8D44\u6599";let r=Ys(e)||e.startsWith("corridor-")||e.startsWith("passage-");s.src="interior.html?embed=1&v=27"+(Un(e)?"#ceiling":r?"#doors":""),s.onload=()=>{let o=s.contentDocument;if(o){o.querySelector("nav")?.remove(),o.querySelector("h1")?.remove(),o.body.classList.add("embedded"),(Un(e)||r)&&o.querySelector(r?"#doors":"#ceiling")?.scrollIntoView({block:"start"});for(let a of o.querySelectorAll('a[href^="./#"]')){let l=a.hash.slice(1);!Jr(l)&&!Un(l)||(l===e&&a.setAttribute("aria-current","location"),a.onclick=c=>{c.ctrlKey||c.metaKey||c.shiftKey||c.altKey||(c.preventDefault(),n.close(),gs(l,!1))})}}},j("modalBody").append(s)}else if(i==="bells"){zr(),j("heading").textContent="\u6A90\u89D2\u98CE\u94CE";let s=j("bell-photos").content.cloneNode(!0),r=s.querySelector(".bell-plates"),o=s.querySelector(".bell-index"),a=Array.from(r.children),l=hs(e)??0;for(let[c,h]of a.entries()){let u=document.createElement("button");u.textContent=h.querySelector("h3").textContent.split(" \xB7 ")[0],u.onclick=()=>{for(let f of o.children)f.setAttribute("aria-pressed",String(f===u));r.replaceChildren(h)},o.append(u)}o.children[l].click(),j("modalBody").append(s)}else if(i==="windows"){zr();let s=wc(e)?"\u6831\u773C\u58C1":"\u7A97\u68C2";j("heading").textContent=s+"\u5B9E\u666F\u5BF9\u7167";let r=document.createElement("iframe");r.title=s+"\u5B9E\u62CD\u4E0E\u4E09\u7EF4\u6A21\u578B",r.src=(wc(e)?"murals":"windows")+".html?embed=1#"+e,j("modalBody").append(r)}else if(i==="about"){zr(),j("heading").textContent="\u56FE\u5F55\u8BF4\u660E",j("modalBody").append(j("description").content.cloneNode(!0));for(let s of j("modalBody").querySelectorAll('a[href^="#"]'))s.onclick=r=>{!ms||!Ws(s.hash.slice(1))||s.hash!==location.hash||(r.preventDefault(),n.close(),gs(s.hash.slice(1)))};j("download").onclick=nb}else hf(i,e,Q0,{spot:t});j("modalBody").scrollTop=0}function e1(i=!1){let e=location.hash.slice(1),t=Kr(),n=t?.kind||{front:"south",brackets:"near",side:"east",daylight:"day",layers:"layers",section:"section",wall:"wall-se"}[e]||e;!i&&j("modal").open&&j("modal").close(),it.forEach(s=>s.shown=!0),nn=0,Tn=n==="clay",ga(!1),Yr(),gs(q0(n)?n:"main",!1),!i&&t&&Gi(t.kind,t.camera,t.spot),["day","layers"].includes(n)&&Sn(n)}var wf="";function R0(i,e){wf=Kr()?"":location.hash,Q0(i||"porch",e),Gi("alignment",i,e)}function yb(){let i=j("modal");for(let t of["alignment","draw","photos","about"])j(t).onclick=()=>{if(t==="alignment"&&In(me))return Gi("bells",me);if(t==="alignment"&&(Jr(me)||Un(me)))return Gi("interior-art",me);if(t==="alignment"&&(wc(me)||Object.hasOwn(xa,me)))return Gi("windows",me);if(t==="alignment"&&E0[me])return R0(E0[me],"ridge");if(t==="alignment")return R0(ab[me]);Gi(t)};j("exit").onclick=()=>i.close(),i.addEventListener("click",t=>{if(t.target!==i)return;let n=i.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&i.close()}),i.onclose=()=>{i.open||(j("modalBody").replaceChildren(),Kr()?.kind==="alignment"&&history.replaceState(history.state,"",location.pathname+location.search+wf),wf=""),Wt()},window.addEventListener("hashchange",()=>{if(ms){e1(!1);return}let t=Kr();t?Gi(t.kind,t.camera,t.spot):i.open&&i.close()});let e=()=>{let t=!!document.fullscreenElement;j("wide").innerHTML=ra(t?"small":"wide"),j("wide").title=t?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F",j("wide").setAttribute("aria-label",j("wide").title)};document.fullscreenEnabled||(j("wide").hidden=!0),j("wide").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{j("wide").hidden=!0}},document.addEventListener("fullscreenchange",e),new ResizeObserver(pb).observe(sn.main)}function bb(){mb(),gb(),vb(),hb(),P0.forEach(i=>i.onclick=()=>gs(i.dataset.preset));for(let i of["layers","day"])j(i).onclick=()=>Sn(j(i).getAttribute("aria-expanded")==="true"?"":i);j("rotate").onclick=()=>{Sn(),$r(!Gs)},j("home").onclick=_b,j("dismiss").onclick=()=>Sn(),sn.canvas.addEventListener("pointerdown",()=>{Sn(),j("note").hidden=!0}),document.addEventListener("keydown",i=>{i.key==="Escape"&&!j("modal").open&&(Sn(),j("note").hidden=!0,$r(!1))})}function Lf(i){va?.stop(),ms=!1,document.body.dataset.ready="false",j("loading").hidden=!1,j("loading").textContent=i+" \u5F53\u524D\u4E3A\u9759\u6001\u56FE\u3002",j("poster").hidden=!1,j("points").hidden=!0,sn.ruler.hidden=sn.elevations.hidden=!0,Sn();let e=Kr();!j("modal").open&&e&&Gi(e.kind,e.camera,e.spot)}async function Mb(i){let e=St.extensions.has("KHR_parallel_shader_compile")?St.compileAsync(qs,vi):St.compile(qs,vi),t=new Set;for(let{original:s}of Tc)for(let r of Array.isArray(s)?s:[s])for(let o of[r.map,r.normalMap,r.roughnessMap,r.metalnessMap])o&&t.add(o);await i();let n=performance.now();for(let s of t)St.initTexture(s),!(performance.now()-n<8)&&(window.scheduler?.yield?await window.scheduler.yield():await new Promise(r=>setTimeout(r,0)),n=performance.now());await e}async function wb(){Sc(),yb();let i=Kr();if(i&&Gi(i.kind,i.camera,i.spot),!sn.canvas.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})){Lf("\u8BF7\u542F\u7528 WebGL 2 \u4EE5\u65CB\u8F6C\u6A21\u578B\u3002");return}ib();let e=new ta,t=Xm(e),n=Qm(),s=location.hash.slice(1),r=qi(s)||Ys(s)||s==="section"?V0():null;fm(sa).then(()=>Wt(!1,!0));let o=await sa("assets/overview.glb.gz?v=roof51b");ds=(await e.parseAsync(o,"")).scene,await n,k0(ds),qs.add(ds),Sf=Am(sn.canvas,St.getContext()),gi=vm(ds,St,sa,()=>Wt(!1,!0)),O0=Vp(ds),va=Em(Tc,Wt,()=>Se),sb(),ob(),bb(),r&&mf(await r),vt=innerWidth,Qe=innerHeight,St.setSize(vt,Qe,!1),!s||s==="main"?await Mb(t):await t(),document.body.dataset.ready!=="false"&&(ms=!0,e1(j("modal").open),requestAnimationFrame(()=>requestAnimationFrame(()=>{ms&&(document.body.dataset.ready="true")})))}wb().catch(i=>{console.error(i),Lf("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5\u3002")});})();
