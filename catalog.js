(()=>{var ss={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kf=0,th=1,Jf=2;var Oo=1,Qf=2,ri=3,sn=0,Xt=1,pn=2,Ii=0,ys=1,nh=2,ih=3,sh=4,ed=5,Qi=100,td=101,nd=102,id=103,sd=104,rd=200,od=201,ad=202,ld=203,za=204,ka=205,cd=206,hd=207,ud=208,fd=209,dd=210,pd=211,md=212,gd=213,vd=214,il=0,sl=1,rl=2,bs=3,ol=4,al=5,ll=6,cl=7,rh=0,_d=1,xd=2,Pi=0,yd=1,bd=2,Md=3,Sd=4,wd=5,Td=6,Ed=7,Wc="attached",Ad="detached",oh=300,Cs=301,Rs=302,hl=303,ul=304,Bo=306,Jn=1e3,jn=1001,ar=1002,Ht=1003,fl=1004;var Is=1005;var Lt=1006,yr=1007;var bn=1008;var Wn=1009,ah=1010,lh=1011,br=1012,dl=1013,os=1014,In=1015,Mr=1016,pl=1017,ml=1018,Sr=1020,ch=35902,hh=35899,uh=1021,fh=1022,Mn=1023,lr=1026,wr=1027,as=1028,gl=1029,dh=1030,vl=1031;var _l=1033,zo=33776,ko=33777,Vo=33778,Ho=33779,xl=35840,yl=35841,bl=35842,Ml=35843,Sl=36196,wl=37492,Tl=37496,El=37808,Al=37809,Cl=37810,Rl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Ul=37816,Nl=37817,Fl=37818,Ol=37819,Bl=37820,zl=37821,kl=36492,Vl=36494,Hl=36495,Gl=36283,Wl=36284,Xl=36285,ql=36286;var Ms=2300,Ss=2301,Ba=2302,Xc=2400,qc=2401,Yc=2402,Cd=2500;var ph=0,Go=1,Tr=2,Rd=3200,Id=3201;var mh=0,Pd=1,Li="",Ct="srgb",Gt="srgb-linear",lo="linear",lt="srgb";var xs=7680;var Zc=519,Ld=512,Dd=513,Ud=514,gh=515,Nd=516,Fd=517,Od=518,Bd=519,Va=35044;var vh="300 es",zn=2e3,co=2001;var Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mf=1234567,oo=Math.PI/180,ws=180/Math.PI;function Vn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function _h(i,e){return(i%e+e)%e}function _g(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xg(i,e,t){return i!==e?(t-i)/(e-i):0}function ao(i,e,t){return(1-t)*i+t*e}function yg(i,e,t,n){return ao(i,e,1-Math.exp(-t*n))}function bg(i,e=1){return e-Math.abs(_h(i,e*2)-e)}function Mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tg(i,e){return i+Math.random()*(e-i)}function Eg(i){return i*(.5-Math.random())}function Ag(i){i!==void 0&&(mf=i);let e=mf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cg(i){return i*oo}function Rg(i){return i*ws}function Ig(i){return(i&i-1)===0&&i!==0}function Pg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function at(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Dt={DEG2RAD:oo,RAD2DEG:ws,generateUUID:Vn,clamp:Ze,euclideanModulo:_h,mapLinear:_g,inverseLerp:xg,lerp:ao,damp:yg,pingpong:bg,smoothstep:Mg,smootherstep:Sg,randInt:wg,randFloat:Tg,randFloatSpread:Eg,seededRandom:Ag,degToRad:Cg,radToDeg:Rg,isPowerOfTwo:Ig,ceilPowerOfTwo:Pg,floorPowerOfTwo:Lg,setQuaternionFromProperEuler:Dg,normalize:at,denormalize:Bn},Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*v,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let E=Math.sqrt(b),C=Math.atan2(E,p*w);m=Math.sin(m*C)/E,a=Math.sin(a*C)/E}let y=a*w;if(l=l*m+f*y,c=c*m+d*y,u=u*m+g*y,h=h*m+v*y,m===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new N,gf=new rn,qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],w=s[1],b=s[4],y=s[7],E=s[2],C=s[5],A=s[8];return r[0]=o*v+a*w+l*E,r[3]=o*m+a*b+l*C,r[6]=o*p+a*y+l*A,r[1]=c*v+u*w+h*E,r[4]=c*m+u*b+h*C,r[7]=c*p+u*y+h*A,r[2]=f*v+d*w+g*E,r[5]=f*m+d*b+g*C,r[8]=f*p+d*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_c.makeScale(e,t)),this}rotate(e){return this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_c=new qe;function xh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zd(){let i=cr("canvas");return i.style.display="block",i}var vf={};function hr(i){i in vf||(vf[i]=!0,console.warn(i))}function kd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _f=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ug(){let i={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===lt&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gt]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:_f,fromXYZ:xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:_f,fromXYZ:xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var Ke=Ug();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,Ha=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qs===void 0&&(qs=cr("canvas")),qs.width=e.width,qs.height=e.height;let s=qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ng=0,es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xc(s[o].image)):r.push(xc(s[o]))}else r=xc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fg=0,yc=new N,Tt=class i extends Qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=Lt,o=bn,a=Mn,l=Wn,c=i.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Vn(),this.name="",this.source=new es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jn:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jn:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=oh;Tt.DEFAULT_ANISOTROPY=1;var st=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,E=(p+1)/2,C=(u+f)/4,A=(h+v)/4,D=(g+m)/4;return b>y&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=C/n,r=A/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=D/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=D/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-v)/w,this.z=(f-u)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Tt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new es(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ho=class extends Tt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ur=class extends Tt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),ma.subVectors(this.max,Jr),Ys.subVectors(e.a,Jr),Zs.subVectors(e.b,Jr),$s.subVectors(e.c,Jr),qi.subVectors(Zs,Ys),Yi.subVectors($s,Zs),ms.subVectors(Ys,$s);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-ms.z,ms.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,ms.z,0,-ms.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-ms.y,ms.x,0];return!bc(t,Ys,Zs,$s,ma)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,Ys,Zs,$s,ma))?!1:(ga.crossVectors(qi,Yi),t=[ga.x,ga.y,ga.z],bc(t,Ys,Zs,$s,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new N,new N,new N,new N,new N,new N,new N,new N],Nn=new N,pa=new zt,Ys=new N,Zs=new N,$s=new N,qi=new N,Yi=new N,ms=new N,Jr=new N,ma=new N,ga=new N,gs=new N;function bc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),u=n.dot(gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Og=new zt,Qr=new N,Mc=new N,un=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Og.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(Mc)),this.expandByPoint(Qr.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mi=new N,Sc=new N,va=new N,Zi=new N,wc=new N,_a=new N,Tc=new N,bi=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sc.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Sc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(va),a=Zi.dot(this.direction),l=-Zi.dot(va),c=Zi.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sc).addScaledVector(va,f),d}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){wc.subVectors(t,e),_a.subVectors(n,e),Tc.crossVectors(wc,_a);let o=this.direction.dot(Tc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,e);let l=a*this.direction.dot(_a.crossVectors(Zi,_a));if(l<0)return null;let c=a*this.direction.dot(wc.cross(Zi));if(c<0||l+c>o)return null;let u=-a*Zi.dot(Tc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,g,v,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,v=c*h;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bg,e,zg)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),$i.crossVectors(n,xn),$i.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),$i.crossVectors(n,xn)),$i.normalize(),xa.crossVectors(xn,$i),s[0]=$i.x,s[4]=xa.x,s[8]=xn.x,s[1]=$i.y,s[5]=xa.y,s[9]=xn.y,s[2]=$i.z,s[6]=xa.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],w=n[3],b=n[7],y=n[11],E=n[15],C=s[0],A=s[4],D=s[8],M=s[12],x=s[1],P=s[5],B=s[9],V=s[13],W=s[2],K=s[6],X=s[10],ne=s[14],q=s[3],ce=s[7],fe=s[11],we=s[15];return r[0]=o*C+a*x+l*W+c*q,r[4]=o*A+a*P+l*K+c*ce,r[8]=o*D+a*B+l*X+c*fe,r[12]=o*M+a*V+l*ne+c*we,r[1]=u*C+h*x+f*W+d*q,r[5]=u*A+h*P+f*K+d*ce,r[9]=u*D+h*B+f*X+d*fe,r[13]=u*M+h*V+f*ne+d*we,r[2]=g*C+v*x+m*W+p*q,r[6]=g*A+v*P+m*K+p*ce,r[10]=g*D+v*B+m*X+p*fe,r[14]=g*M+v*V+m*ne+p*we,r[3]=w*C+b*x+y*W+E*q,r[7]=w*A+b*P+y*K+E*ce,r[11]=w*D+b*B+y*X+E*fe,r[15]=w*M+b*V+y*ne+E*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+v*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],w=h*m*c-v*f*c+v*l*d-a*m*d-h*l*p+a*f*p,b=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,y=u*v*c-g*h*c+g*a*d-o*v*d-u*a*p+o*h*p,E=g*h*l-u*v*l-g*a*f+o*v*f+u*a*m-o*h*m,C=t*w+n*b+s*y+r*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/C;return e[0]=w*A,e[1]=(v*f*r-h*m*r-v*s*d+n*m*d+h*s*p-n*f*p)*A,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*A,e[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*A,e[4]=b*A,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*A,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=y*A,e[9]=(g*h*r-u*v*r-g*n*d+t*v*d+u*n*p-t*h*p)*A,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*A,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*A,e[12]=E*A,e[13]=(u*v*s-g*h*s+g*n*f-t*v*f-u*n*m+t*h*m)*A,e[14]=(g*a*s-o*v*s-g*n*l+t*v*l+o*n*m-t*a*m)*A,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,v=o*u,m=o*h,p=a*h,w=l*c,b=l*u,y=l*h,E=n.x,C=n.y,A=n.z;return s[0]=(1-(v+p))*E,s[1]=(d+y)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(d-y)*C,s[5]=(1-(f+p))*C,s[6]=(m+w)*C,s[7]=0,s[8]=(g+b)*A,s[9]=(m-w)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),a=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);let c=1/r,u=1/o,h=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,t.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===zn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===co)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===zn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===co)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},js=new N,Fn=new ze,Bg=new N(0,0,0),zg=new N(1,1,1),$i=new N,xa=new N,xn=new N,yf=new ze,bf=new rn,Hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kg=0,Mf=new N,Ks=new rn,gi=new ze,ya=new N,eo=new N,Vg=new N,Hg=new rn,Sf=new N(1,0,0),wf=new N(0,1,0),Tf=new N(0,0,1),Ef={type:"added"},Gg={type:"removed"},Js={type:"childadded",child:null},Ec={type:"childremoved",child:null},yt=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Hn,n=new rn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new qe}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Sf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return Mf.copy(e).applyQuaternion(this.quaternion),this.position.add(Mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(eo,ya,this.up):gi.lookAt(ya,eo,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(gi),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ef),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ef),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,Vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,Hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yt.DEFAULT_UP=new N(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new N,vi=new N,Ac=new N,_i=new N,Qs=new N,er=new N,Af=new N,Cc=new N,Rc=new N,Ic=new N,Pc=new st,Lc=new st,Dc=new st,Ji=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),vi.subVectors(n,t),Ac.subVectors(e,t);let o=On.dot(On),a=On.dot(vi),l=On.dot(Ac),c=vi.dot(vi),u=vi.dot(Ac),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Pc.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Pc.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,n),Dc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Pc,r.x),o.addScaledVector(Lc,r.y),o.addScaledVector(Dc,r.z),o}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),vi.subVectors(e,t),On.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),On.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,n),er.subVectors(r,n),Cc.subVectors(e,n);let l=Qs.dot(Cc),c=er.dot(Cc);if(l<=0&&c<=0)return t.copy(n);Rc.subVectors(e,s);let u=Qs.dot(Rc),h=er.dot(Rc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Qs,o);Ic.subVectors(e,r);let d=Qs.dot(Ic),g=er.dot(Ic);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(er,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Af.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Af,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Qs,o).addScaledVector(er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=_h(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Uc(o,r,e+1/3),this.g=Uc(o,r,e),this.b=Uc(o,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return Ke.workingToColorSpace(jt.copy(this),e),Math.round(Ze(jt.r*255,0,255))*65536+Math.round(Ze(jt.g*255,0,255))*256+Math.round(Ze(jt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Ct){Ke.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(ba);let n=ao(ji.h,ba.h,t),s=ao(ji.s,ba.s,t),r=ao(ji.l,ba.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Pe;Pe.NAMES=Vd;var Wg=0,on=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=ys,this.side=sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=ka,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},an=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new N,Ma=new Be,Xg=0,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Va,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Va&&(e.usage=this.usage),e}};var fo=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nn=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},qg=0,Rn=new ze,Nc=new yt,tr=new N,yn=new zt,to=new zt,Bt=new N,Wt=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xh(e)?po:fo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];to.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(yn.min,to.min),yn.expandByPoint(Bt),Bt.addVectors(yn.max,to.max),yn.expandByPoint(Bt)):(yn.expandByPoint(to.min),yn.expandByPoint(to.max))}yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bt.fromBufferAttribute(a,c),l&&(tr.fromBufferAttribute(e,c),Bt.add(tr)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new N,l[D]=new N;let c=new N,u=new N,h=new N,f=new Be,d=new Be,g=new Be,v=new N,m=new N;function p(D,M,x){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,x),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),a[D].add(v),a[M].add(v),a[x].add(v),l[D].add(m),l[M].add(m),l[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,M=w.length;D<M;++D){let x=w[D],P=x.start,B=x.count;for(let V=P,W=P+B;V<W;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let b=new N,y=new N,E=new N,C=new N;function A(D){E.fromBufferAttribute(s,D),C.copy(E);let M=a[D];b.copy(M),b.sub(E.multiplyScalar(E.dot(M))).normalize(),y.crossVectors(C,M);let P=y.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,P)}for(let D=0,M=w.length;D<M;++D){let x=w[D],P=x.start,B=x.count;for(let V=P,W=P+B;V<W;V+=3)A(e.getX(V+0)),A(e.getX(V+1)),A(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new _t(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cf=new ze,vs=new bi,Sa=new un,Rf=new N,wa=new N,Ta=new N,Ea=new N,Fc=new N,Aa=new N,If=new N,Ca=new N,At=class extends yt{constructor(e=new Wt,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Fc.fromBufferAttribute(h,e),o?Aa.addScaledVector(Fc,u):Aa.addScaledVector(Fc.sub(t),u))}t.add(Aa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Sa.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Sa,Rf)===null||vs.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Cf.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Cf),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,E=b;y<E;y+=3){let C=a.getX(y),A=a.getX(y+1),D=a.getX(y+2);s=Ra(this,p,e,n,c,u,h,C,A,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let w=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=Ra(this,o,e,n,c,u,h,w,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,E=b;y<E;y+=3){let C=y,A=y+1,D=y+2;s=Ra(this,p,e,n,c,u,h,C,A,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let w=m,b=m+1,y=m+2;s=Ra(this,o,e,n,c,u,h,w,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Yg(i,e,t,n,s,r,o,a){let l;if(e.side===Xt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===sn,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ca);return c<t.near||c>t.far?null:{distance:c,point:Ca.clone(),object:i}}function Ra(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,wa),i.getVertexPosition(l,Ta),i.getVertexPosition(c,Ea);let u=Yg(i,e,t,n,wa,Ta,Ea,If);if(u){let h=new N;Ji.getBarycoord(If,wa,Ta,Ea,h),s&&(u.uv=Ji.getInterpolatedAttribute(s,a,l,c,h,new Be)),r&&(u.uv1=Ji.getInterpolatedAttribute(r,a,l,c,h,new Be)),o&&(u.normal=Ji.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Ji.getNormal(wa,Ta,Ea,f.normal),u.face=f,u.barycoord=h}return u}var fr=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new nn(c,3)),this.setAttribute("normal",new nn(u,3)),this.setAttribute("uv",new nn(h,2));function g(v,m,p,w,b,y,E,C,A,D,M){let x=y/A,P=E/D,B=y/2,V=E/2,W=C/2,K=A+1,X=D+1,ne=0,q=0,ce=new N;for(let fe=0;fe<X;fe++){let we=fe*P-V;for(let Ve=0;Ve<K;Ve++){let We=Ve*x-B;ce[v]=We*w,ce[m]=we*b,ce[p]=W,c.push(ce.x,ce.y,ce.z),ce[v]=0,ce[m]=0,ce[p]=C>0?1:-1,u.push(ce.x,ce.y,ce.z),h.push(Ve/A),h.push(1-fe/D),ne+=1}}for(let fe=0;fe<D;fe++)for(let we=0;we<A;we++){let Ve=f+we+K*fe,We=f+we+K*(fe+1),tt=f+(we+1)+K*(fe+1),Ye=f+(we+1)+K*fe;l.push(Ve,We,Ye),l.push(We,tt,Ye),q+=6}a.addGroup(d,q,M),d+=q,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=Ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Zg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Hd={clone:Ps,merge:Kt},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=Zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mo=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new N,Pf=new Be,Lf=new Be,Pt=class extends mo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,Pf,Lf),t.subVectors(Lf,Pf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nr=-90,ir=1,Wa=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(nr,ir,e,t);s.layers=this.layers,this.add(s);let r=new Pt(nr,ir,e,t);r.layers=this.layers,this.add(r);let o=new Pt(nr,ir,e,t);o.layers=this.layers,this.add(o);let a=new Pt(nr,ir,e,t);a.layers=this.layers,this.add(a);let l=new Pt(nr,ir,e,t);l.layers=this.layers,this.add(l);let c=new Pt(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},go=class extends Tt{constructor(e=[],t=Cs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xa=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new go(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Ii});r.uniforms.tEquirect.value=t;let o=new At(s,r),a=t.minFilter;return t.minFilter===bn&&(t.minFilter=Lt),new Wa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},kn=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var vo=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Va,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new N,mr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Df=new N,Uf=new st,Nf=new st,Jg=new N,Ff=new ze,Ia=new N,Oc=new un,Of=new ze,Bc=new bi,_o=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wc,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ia),this.boundingBox.expandByPoint(Ia)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ia),this.boundingSphere.expandByPoint(Ia)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oc.copy(this.boundingSphere),Oc.applyMatrix4(s),e.ray.intersectsSphere(Oc)!==!1&&(Of.copy(s).invert(),Bc.copy(e.ray).applyMatrix4(Of),!(this.boundingBox!==null&&Bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ad?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Uf.fromBufferAttribute(s.attributes.skinIndex,e),Nf.fromBufferAttribute(s.attributes.skinWeight,e),Df.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Nf.getComponent(r);if(o!==0){let a=Uf.getComponent(r);Ff.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Jg.copy(Df).applyMatrix4(Ff),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},gr=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ts=class extends Tt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ht,u=Ht,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bf=new ze,Qg=new ze,xo=class i{constructor(e=[],t=[]){this.uuid=Vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Qg;Bf.multiplyMatrices(a,t[r]),Bf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ts(t,e,e,Mn,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new gr),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ts=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new ze,zf=new ze,Pa=[],kf=new zt,e0=new ze,no=new At,io=new un,yo=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),kf.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),io.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),e.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),zf.multiplyMatrices(n,sr),no.matrixWorld=zf,no.raycast(e,Pa);for(let o=0,a=Pa.length;o<a;o++){let l=Pa[o];l.instanceId=r,l.object=this,t.push(l)}Pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(s*this.count),s,this.count,as,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zc=new N,t0=new N,n0=new qe,hn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zc.subVectors(n,t).cross(t0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||n0.getNormalMatrix(e),s=this.coplanarPoint(zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new un,i0=new Be(.5,.5),La=new N,Mi=class{constructor(e=new hn,t=new hn,n=new hn,s=new hn,r=new hn,o=new hn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],w=r[12],b=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,d-u,p-g,E-w).normalize(),s[1].setComponents(c+o,d+u,p+g,E+w).normalize(),s[2].setComponents(c+a,d+h,p+v,E+b).normalize(),s[3].setComponents(c-a,d-h,p-v,E-b).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,E-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,E-y).normalize(),t===zn)s[5].setComponents(c+l,d+f,p+m,E+y).normalize();else if(t===co)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=i0.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(La.x=s.normal.x>0?e.max.x:e.min.x,La.y=s.normal.y>0?e.max.y:e.min.y,La.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vr=class extends on{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qa=new N,Ya=new N,Vf=new ze,so=new bi,Da=new un,kc=new N,Hf=new N,Es=class extends yt{constructor(e=new Wt,t=new vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)qa.fromBufferAttribute(t,s-1),Ya.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=qa.distanceTo(Ya);e.setAttribute("lineDistance",new nn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;Vf.copy(s).invert(),so.copy(e.ray).applyMatrix4(Vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){let p=u.getX(v),w=u.getX(v+1),b=Ua(this,e,so,l,p,w,v);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(d),p=Ua(this,e,so,l,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){let p=Ua(this,e,so,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Ua(this,e,so,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ua(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(qa.fromBufferAttribute(a,s),Ya.fromBufferAttribute(a,r),t.distanceSqToSegment(qa,Ya,kc,Hf)>n)return;kc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kc);if(!(c<e.near||c>e.far))return{distance:c,point:Hf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Gf=new N,Wf=new N,bo=class extends Es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gf.fromBufferAttribute(t,s),Wf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gf.distanceTo(Wf);e.setAttribute("lineDistance",new nn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mo=class extends Es{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_r=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xf=new ze,$c=new bi,Na=new un,Fa=new N,So=class extends yt{constructor(e=new Wt,t=new _r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;Xf.copy(s).invert(),$c.copy(e.ray).applyMatrix4(Xf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);Fa.fromBufferAttribute(h,m),qf(Fa,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Fa.fromBufferAttribute(h,g),qf(Fa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qf(i,e,t,n,s,r,o){let a=$c.distanceSqToPoint(i);if(a<t){let l=new N;$c.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wo=class extends Tt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},To=class extends Tt{constructor(e,t,n=os,s,r,o,a=Ht,l=Ht,c,u=lr,h=1){if(u!==lr&&u!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Eo=class extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ns=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let w=p*f-o;for(let b=0;b<c;b++){let y=b*h-r;g.push(y,-w,0),v.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let b=w+c*p,y=w+c*(p+1),E=w+1+c*(p+1),C=w+1+c*p;d.push(b,y,C),d.push(y,E,C)}this.setIndex(d),this.setAttribute("position",new nn(g,3)),this.setAttribute("normal",new nn(v,3)),this.setAttribute("uv",new nn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ao=class extends on{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Pe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Si=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends Si{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Za=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$a=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function s0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function r0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Yf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Gd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ja=class extends wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qc:r=e,a=2*t-n;break;case Yc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:o=e,l=2*n-t;break;case Yc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,w=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+w*o[c+E]+b*o[l+E]+y*o[h+E];return r}},Ka=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Ja=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oa(t,this.TimeBufferType),this.values=Oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oa(e.times,Array),values:Oa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ja(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case Ss:t=this.InterpolantFactoryMethodLinear;break;case Ba:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&s0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Ss;var Ti=class extends dn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Ms;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="color";var ti=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};ti.prototype.ValueTypeName="number";var Qa=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ni=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}};ni.prototype.ValueTypeName="quaternion";ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends dn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Ms;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};ii.prototype.ValueTypeName="vector";var Ro=class{constructor(e="",t=-1,n=[],s=Cd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Vn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(a0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=r0(l);l=Yf(l,1,u),c=Yf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ti(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,v){if(d.length!==0){let m=[],p=[];Gd(d,m,p,g),m.length!==0&&v.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let m=[],p=[];for(let w=0;w!==f[g].morphTargets.length;++w){let b=f[g];m.push(b.time),p.push(b.morphTarget===v?1:0)}s.push(new ti(".morphTargetInfluence["+v+"]",m,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(ii,d+".position",f,"pos",s),n(ni,d+".quaternion",f,"rot",s),n(ii,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function o0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ti;case"vector":case"vector2":case"vector3":case"vector4":return ii;case"color":return Co;case"quaternion":return ni;case"bool":case"boolean":return Ti;case"string":return Ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function a0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=o0(i.type);if(i.times===void 0){let t=[],n=[];Gd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Kn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},el=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wd=new el,si=class{constructor(e){this.manager=e!==void 0?e:Wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};si.DEFAULT_MATERIAL_NAME="__DEFAULT";var xi={},jc=class extends Error{constructor(e,t){super(e),this.response=t}},xr=class extends si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Kn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(xi[e]!==void 0){xi[e].push({onLoad:t,onProgress:n,onError:s});return}xi[e]=[],xi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=xi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){w();function w(){h.read().then(({done:b,value:y})=>{if(b)p.close();else{v+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let C=0,A=u.length;C<A;C++){let D=u[C];D.onProgress&&D.onProgress(E)}p.enqueue(y),w()}},b=>{p.error(b)})}}});return new Response(m)}else throw new jc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Kn.add(`file:${e}`,c);let u=xi[e];delete xi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=xi[e];if(u===void 0)throw this.manager.itemError(e),c;delete xi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rr=new WeakMap,tl=class extends si{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Kn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=rr.get(o);h===void 0&&(h=[],rr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=cr("img");function l(){u(),t&&t(this);let h=rr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}rr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Kn.remove(`image:${e}`);let f=rr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Kn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Io=class extends si{constructor(e){super(e)}load(e,t,n,s){let r=new Tt,o=new tl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},As=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Po=class extends As{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vc=new ze,Zf=new N,$f=new N,Lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zf),$f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($f),t.updateMatrixWorld(),Vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kc=class extends Lo{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ws*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Do=class extends As{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jf=new ze,ro=new N,Hc=new N,Jc=class extends Lo{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ro.setFromMatrixPosition(e.matrixWorld),n.position.copy(ro),Hc.copy(n.position),Hc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hc),n.updateMatrixWorld(),s.makeTranslation(-ro.x,-ro.y,-ro.z),jf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jf,n.coordinateSystem,n.reversedDepth)}},Uo=class extends As{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ai=class extends mo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qc=class extends Lo{constructor(){super(new Ai(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends As{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Qc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ci=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Gc=new WeakMap,No=class extends si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Kn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Gc.has(o)===!0)s&&s(Gc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Gc.set(l,c),Kn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Kn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nl=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bh="\\[\\]\\.:\\/",l0=new RegExp("["+bh+"]","g"),Mh="[^"+bh+"]",c0="[^"+bh.replace("\\.","")+"]",h0=/((?:WC+[\/:])*)/.source.replace("WC",Mh),u0=/(WCOD+)?/.source.replace("WCOD",c0),f0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),p0=new RegExp("^"+h0+u0+f0+d0+"$"),m0=["material","materials","bones","map"],eh=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l0,"")}static parseTrackName(e){let t=p0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);m0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=eh;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xM=new Float32Array(1);var Ri=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fo=class extends Qn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Sh(i,e,t,n){let s=g0(n);switch(t){case uh:return i*e;case as:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case dh:return i*e*2/s.components*s.byteLength;case vl:return i*e*2/s.components*s.byteLength;case fh:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case zo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:case Ml:return Math.max(i,16)*Math.max(e,8)/4;case xl:case bl:return Math.max(i,8)*Math.max(e,8)/2;case Sl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kl:case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function g0(i){switch(i){case Wn:case ah:return{byteLength:1,components:1};case br:case lh:case Mr:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case os:case dl:case In:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _0(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,G0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tv=`#ifdef USE_ENVMAP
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
#endif`,nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ov=`#ifdef USE_GRADIENTMAP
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
}`,av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hv=`uniform bool receiveShadow;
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
#endif`,uv=`#ifdef USE_ENVMAP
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
#endif`,fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gv=`PhysicalMaterial material;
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
#endif`,vv=`struct PhysicalMaterial {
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
}`,_v=`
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Av=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cv=`#if defined( USE_POINTS_UV )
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
#endif`,Rv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`#ifdef USE_MORPHTARGETS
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
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ov=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vv=`#ifdef USE_NORMALMAP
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
#endif`,Hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$v=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i_=`float getShadowMask() {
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
}`,s_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,o_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a_=`#ifdef USE_SKINNING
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
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,__=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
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
}`,T_=`#if DEPTH_PACKING == 3200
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
}`,E_=`#define DISTANCE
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
}`,A_=`#define DISTANCE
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`uniform float scale;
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
}`,P_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,D_=`uniform vec3 diffuse;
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
}`,U_=`#define LAMBERT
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
}`,N_=`#define LAMBERT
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
}`,F_=`#define MATCAP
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
}`,O_=`#define MATCAP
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
}`,B_=`#define NORMAL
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
}`,z_=`#define NORMAL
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
}`,k_=`#define PHONG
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
}`,V_=`#define PHONG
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
}`,H_=`#define STANDARD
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
}`,G_=`#define STANDARD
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
}`,W_=`#define TOON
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
}`,X_=`#define TOON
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
}`,q_=`uniform float size;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,$_=`uniform vec3 color;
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
}`,j_=`uniform float rotation;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:x0,alphahash_pars_fragment:y0,alphamap_fragment:b0,alphamap_pars_fragment:M0,alphatest_fragment:S0,alphatest_pars_fragment:w0,aomap_fragment:T0,aomap_pars_fragment:E0,batching_pars_vertex:A0,batching_vertex:C0,begin_vertex:R0,beginnormal_vertex:I0,bsdfs:P0,iridescence_fragment:L0,bumpmap_pars_fragment:D0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:O0,color_fragment:B0,color_pars_fragment:z0,color_pars_vertex:k0,color_vertex:V0,common:H0,cube_uv_reflection_fragment:G0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:Z0,colorspace_fragment:$0,colorspace_pars_fragment:j0,envmap_fragment:K0,envmap_common_pars_fragment:J0,envmap_pars_fragment:Q0,envmap_pars_vertex:ev,envmap_physical_pars_fragment:uv,envmap_vertex:tv,fog_vertex:nv,fog_pars_vertex:iv,fog_fragment:sv,fog_pars_fragment:rv,gradientmap_pars_fragment:ov,lightmap_pars_fragment:av,lights_lambert_fragment:lv,lights_lambert_pars_fragment:cv,lights_pars_begin:hv,lights_toon_fragment:fv,lights_toon_pars_fragment:dv,lights_phong_fragment:pv,lights_phong_pars_fragment:mv,lights_physical_fragment:gv,lights_physical_pars_fragment:vv,lights_fragment_begin:_v,lights_fragment_maps:xv,lights_fragment_end:yv,logdepthbuf_fragment:bv,logdepthbuf_pars_fragment:Mv,logdepthbuf_pars_vertex:Sv,logdepthbuf_vertex:wv,map_fragment:Tv,map_pars_fragment:Ev,map_particle_fragment:Av,map_particle_pars_fragment:Cv,metalnessmap_fragment:Rv,metalnessmap_pars_fragment:Iv,morphinstance_vertex:Pv,morphcolor_vertex:Lv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Uv,morphtarget_vertex:Nv,normal_fragment_begin:Fv,normal_fragment_maps:Ov,normal_pars_fragment:Bv,normal_pars_vertex:zv,normal_vertex:kv,normalmap_pars_fragment:Vv,clearcoat_normal_fragment_begin:Hv,clearcoat_normal_fragment_maps:Gv,clearcoat_pars_fragment:Wv,iridescence_pars_fragment:Xv,opaque_fragment:qv,packing:Yv,premultiplied_alpha_fragment:Zv,project_vertex:$v,dithering_fragment:jv,dithering_pars_fragment:Kv,roughnessmap_fragment:Jv,roughnessmap_pars_fragment:Qv,shadowmap_pars_fragment:e_,shadowmap_pars_vertex:t_,shadowmap_vertex:n_,shadowmask_pars_fragment:i_,skinbase_vertex:s_,skinning_pars_vertex:r_,skinning_vertex:o_,skinnormal_vertex:a_,specularmap_fragment:l_,specularmap_pars_fragment:c_,tonemapping_fragment:h_,tonemapping_pars_fragment:u_,transmission_fragment:f_,transmission_pars_fragment:d_,uv_pars_fragment:p_,uv_pars_vertex:m_,uv_vertex:g_,worldpos_vertex:v_,background_vert:__,background_frag:x_,backgroundCube_vert:y_,backgroundCube_frag:b_,cube_vert:M_,cube_frag:S_,depth_vert:w_,depth_frag:T_,distanceRGBA_vert:E_,distanceRGBA_frag:A_,equirect_vert:C_,equirect_frag:R_,linedashed_vert:I_,linedashed_frag:P_,meshbasic_vert:L_,meshbasic_frag:D_,meshlambert_vert:U_,meshlambert_frag:N_,meshmatcap_vert:F_,meshmatcap_frag:O_,meshnormal_vert:B_,meshnormal_frag:z_,meshphong_vert:k_,meshphong_frag:V_,meshphysical_vert:H_,meshphysical_frag:G_,meshtoon_vert:W_,meshtoon_frag:X_,points_vert:q_,points_frag:Y_,shadow_vert:Z_,shadow_frag:$_,sprite_vert:j_,sprite_frag:K_},xe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},oi={basic:{uniforms:Kt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Kt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Kt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Kt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Kt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Kt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Kt([xe.points,xe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Kt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Kt([xe.common,xe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Kt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Kt([xe.sprite,xe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Kt([xe.common,xe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Kt([xe.lights,xe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};oi.physical={uniforms:Kt([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Yl={r:0,b:0,g:0},Ls=new Hn,J_=new ze;function Q_(i,e,t,n,s,r,o){let a=new Pe(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function v(b){let y=!1,E=g(b);E===null?p(a,l):E&&E.isColor&&(p(E,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===Bo)?(u===void 0&&(u=new At(new fr(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Ps(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ls.copy(y.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(Ls)),u.material.toneMapped=Ke.getTransfer(E.colorSpace)!==lt,(h!==E||f!==E.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new At(new ns(2,2),new Gn({name:"BackgroundMaterial",uniforms:Ps(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(E.colorSpace)!==lt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(Yl,yh(i)),n.buffers.color.setClear(Yl.r,Yl.g,Yl.b,y,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:v,addToRenderList:m,dispose:w}}function ex(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(x,P,B,V,W){let K=!1,X=h(V,B,P);r!==X&&(r=X,c(r.object)),K=d(x,V,B,W),K&&g(x,V,B,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(x,P,B,V),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,P,B){let V=B.wireframe===!0,W=n[x.id];W===void 0&&(W={},n[x.id]=W);let K=W[P.id];K===void 0&&(K={},W[P.id]=K);let X=K[V];return X===void 0&&(X=f(l()),K[V]=X),X}function f(x){let P=[],B=[],V=[];for(let W=0;W<t;W++)P[W]=0,B[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:V,object:x,attributes:{},index:null}}function d(x,P,B,V){let W=r.attributes,K=P.attributes,X=0,ne=B.getAttributes();for(let q in ne)if(ne[q].location>=0){let fe=W[q],we=K[q];if(we===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(we=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(we=x.instanceColor)),fe===void 0||fe.attribute!==we||we&&fe.data!==we.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function g(x,P,B,V){let W={},K=P.attributes,X=0,ne=B.getAttributes();for(let q in ne)if(ne[q].location>=0){let fe=K[q];fe===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(fe=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(fe=x.instanceColor));let we={};we.attribute=fe,fe&&fe.data&&(we.data=fe.data),W[q]=we,X++}r.attributes=W,r.attributesNum=X,r.index=V}function v(){let x=r.newAttributes;for(let P=0,B=x.length;P<B;P++)x[P]=0}function m(x){p(x,0)}function p(x,P){let B=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;B[x]=1,V[x]===0&&(i.enableVertexAttribArray(x),V[x]=1),W[x]!==P&&(i.vertexAttribDivisor(x,P),W[x]=P)}function w(){let x=r.newAttributes,P=r.enabledAttributes;for(let B=0,V=P.length;B<V;B++)P[B]!==x[B]&&(i.disableVertexAttribArray(B),P[B]=0)}function b(x,P,B,V,W,K,X){X===!0?i.vertexAttribIPointer(x,P,B,W,K):i.vertexAttribPointer(x,P,B,V,W,K)}function y(x,P,B,V){v();let W=V.attributes,K=B.getAttributes(),X=P.defaultAttributeValues;for(let ne in K){let q=K[ne];if(q.location>=0){let ce=W[ne];if(ce===void 0&&(ne==="instanceMatrix"&&x.instanceMatrix&&(ce=x.instanceMatrix),ne==="instanceColor"&&x.instanceColor&&(ce=x.instanceColor)),ce!==void 0){let fe=ce.normalized,we=ce.itemSize,Ve=e.get(ce);if(Ve===void 0)continue;let We=Ve.buffer,tt=Ve.type,Ye=Ve.bytesPerElement,te=tt===i.INT||tt===i.UNSIGNED_INT||ce.gpuType===dl;if(ce.isInterleavedBufferAttribute){let re=ce.data,ve=re.stride,Le=ce.offset;if(re.isInstancedInterleavedBuffer){for(let Me=0;Me<q.locationSize;Me++)p(q.location+Me,re.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Me=0;Me<q.locationSize;Me++)m(q.location+Me);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Me=0;Me<q.locationSize;Me++)b(q.location+Me,we/q.locationSize,tt,fe,ve*Ye,(Le+we/q.locationSize*Me)*Ye,te)}else{if(ce.isInstancedBufferAttribute){for(let re=0;re<q.locationSize;re++)p(q.location+re,ce.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let re=0;re<q.locationSize;re++)m(q.location+re);i.bindBuffer(i.ARRAY_BUFFER,We);for(let re=0;re<q.locationSize;re++)b(q.location+re,we/q.locationSize,tt,fe,we*Ye,we/q.locationSize*re*Ye,te)}}else if(X!==void 0){let fe=X[ne];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(q.location,fe);break;case 3:i.vertexAttrib3fv(q.location,fe);break;case 4:i.vertexAttrib4fv(q.location,fe);break;default:i.vertexAttrib1fv(q.location,fe)}}}}w()}function E(){D();for(let x in n){let P=n[x];for(let B in P){let V=P[B];for(let W in V)u(V[W].object),delete V[W];delete P[B]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;let P=n[x.id];for(let B in P){let V=P[B];for(let W in V)u(V[W].object),delete V[W];delete P[B]}delete n[x.id]}function A(x){for(let P in n){let B=n[P];if(B[x.id]===void 0)continue;let V=B[x.id];for(let W in V)u(V[W].object),delete V[W];delete B[x.id]}}function D(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function tx(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let D=A===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==In&&!D)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:E,maxSamples:C}}function ix(i){let e=this,t=null,n=0,s=!1,r=!1,o=new hn,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let w=r?0:n,b=w*4,y=p.clippingState||null;l.value=y,y=u(g,f,b,d);for(let E=0;E!==b;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==v;++b,y+=4)o.copy(h[b]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function sx(i){let e=new WeakMap;function t(o,a){return a===hl?o.mapping=Cs:a===ul&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===hl||a===ul)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Xa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ar=4,Xd=[.125,.215,.35,.446,.526,.582],Ns=20,wh=new Ai,qd=new Pe,Th=null,Eh=0,Ah=0,Ch=!1,Us=(1+Math.sqrt(5))/2,Er=1/Us,Yd=[new N(-Us,Er,0),new N(Us,Er,0),new N(-Er,0,Us),new N(Er,0,Us),new N(0,Us,-Er),new N(0,Us,Er),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],rx=new N,jl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=rx}=r;Th=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Th,Eh,Ah),this._renderer.xr.enabled=Ch,e.scissorTest=!1,Zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===Rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Th=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:Mr,format:Mn,colorSpace:Gt,depthBuffer:!1},s=Zd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ox(r)),this._blurMaterial=ax(r,e,t)}return s}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,wh)}_sceneToCubeUV(e,t,n,s,r){let l=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(qd),h.toneMapping=Pi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new an({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),m=new At(new fr,v),p=!1,w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,p=!0):(v.color.copy(qd),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let E=this._cubeSize;Zl(s,y*E,b>2?E:0,E,E),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Cs||e.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$d());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Zl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,wh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yd[(s-r-1)%Yd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new At(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ns-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Ns;m>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);let p=[],w=0;for(let A=0;A<Ns;++A){let D=A/v,M=Math.exp(-D*D/2);p.push(M),A===0?w+=M:A<m&&(w+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let y=this._sizeLods[s],E=3*y*(s>b-Ar?s-b+Ar:0),C=4*(this._cubeSize-y);Zl(t,E,C,3*y,2*y),l.setRenderTarget(t),l.render(h,wh)}};function ox(i){let e=[],t=[],n=[],s=i,r=i-Ar+1+Xd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ar?l=Xd[o-i+Ar-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,w=new Float32Array(v*g*d),b=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let C=0;C<d;C++){let A=C%3*2/3-1,D=C>2?0:-1,M=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];w.set(M,v*g*C),b.set(f,m*g*C);let x=[C,C,C,C,C,C];y.set(x,p*g*C)}let E=new Wt;E.setAttribute("position",new _t(w,v)),E.setAttribute("uv",new _t(b,m)),E.setAttribute("faceIndex",new _t(y,p)),e.push(E),s>Ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zd(i,e,t){let n=new ei(i,e,t);return n.texture.mapping=Bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ax(i,e,t){let n=new Float32Array(Ns),s=new N(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function $d(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function jd(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Bh(){return`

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
	`}function lx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===hl||l===ul,u=l===Cs||l===Rs;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new jl(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new jl(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function cx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function hx(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,v=0;if(d!==null){let w=d.array;v=d.version;for(let b=0,y=w.length;b<y;b+=3){let E=w[b+0],C=w[b+1],A=w[b+2];f.push(E,C,C,A,A,E)}}else if(g!==void 0){let w=g.array;v=g.version;for(let b=0,y=w.length/3-1;b<y;b+=3){let E=b+0,C=b+1,A=b+2;f.push(E,C,C,A,A,E)}}else return;let m=new(xh(f)?po:fo)(f,1);m.version=v;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function ux(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*v[w];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function fx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function dx(i,e,t){let n=new WeakMap,s=new st;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*E*4*h),A=new ho(C,y,E,h);A.type=In,A.needsUpdate=!0;let D=b*4;for(let x=0;x<h;x++){let P=m[x],B=p[x],V=w[x],W=y*E*4*x;for(let K=0;K<P.count;K++){let X=K*D;d===!0&&(s.fromBufferAttribute(P,K),C[W+X+0]=s.x,C[W+X+1]=s.y,C[W+X+2]=s.z,C[W+X+3]=0),g===!0&&(s.fromBufferAttribute(B,K),C[W+X+4]=s.x,C[W+X+5]=s.y,C[W+X+6]=s.z,C[W+X+7]=0),v===!0&&(s.fromBufferAttribute(V,K),C[W+X+8]=s.x,C[W+X+9]=s.y,C[W+X+10]=s.z,C[W+X+11]=V.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new Be(y,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function px(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var mp=new Tt,Kd=new To(1,1),gp=new ho,vp=new ur,_p=new go,Jd=[],Qd=[],ep=new Float32Array(16),tp=new Float32Array(9),np=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jd[s];if(r===void 0&&(r=new Float32Array(s),Jd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jl(i,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;np.set(n),i.uniformMatrix2fv(this.addr,!1,np),Nt(t,n)}}function yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;tp.set(n),i.uniformMatrix3fv(this.addr,!1,tp),Nt(t,n)}}function bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;ep.set(n),i.uniformMatrix4fv(this.addr,!1,ep),Nt(t,n)}}function Mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function Ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kd.compareFunction=gh,r=Kd):r=mp,t.setTexture2D(e||r,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vp,s)}function Lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_p,s)}function Dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gp,s)}function Ux(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return vx;case 35666:return _x;case 35674:return xx;case 35675:return yx;case 35676:return bx;case 5124:case 35670:return Mx;case 35667:case 35671:return Sx;case 35668:case 35672:return wx;case 35669:case 35673:return Tx;case 5125:return Ex;case 36294:return Ax;case 36295:return Cx;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Nx(i,e){i.uniform1fv(this.addr,e)}function Fx(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ox(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function Bx(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function zx(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kx(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vx(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hx(i,e){i.uniform1iv(this.addr,e)}function Gx(i,e){i.uniform2iv(this.addr,e)}function Wx(i,e){i.uniform3iv(this.addr,e)}function Xx(i,e){i.uniform4iv(this.addr,e)}function qx(i,e){i.uniform1uiv(this.addr,e)}function Yx(i,e){i.uniform2uiv(this.addr,e)}function Zx(i,e){i.uniform3uiv(this.addr,e)}function $x(i,e){i.uniform4uiv(this.addr,e)}function jx(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||mp,r[o])}function Kx(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vp,r[o])}function Jx(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_p,r[o])}function Qx(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gp,r[o])}function e1(i){switch(i){case 5126:return Nx;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return kx;case 35676:return Vx;case 5124:case 35670:return Hx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Qx}}var Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ux(t.type)}},Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e1(t.type)}},Lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function ip(i,e){i.seq.push(e),i.map[e.id]=e}function t1(i,e,t){let n=i.name,s=n.length;for(Rh.lastIndex=0;;){let r=Rh.exec(n),o=Rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ip(t,c===void 0?new Ih(a,i,e):new Ph(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Lh(a),ip(t,h)),t=h}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);t1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function sp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var n1=37297,i1=0;function s1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rp=new qe;function r1(i){Ke._getMatrix(rp,Ke.workingColorSpace,i);let e=`mat3( ${rp.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case lo:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function op(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+s1(i.getShaderSource(e),a)}else return r}function o1(i,e){let t=r1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a1(i,e){let t;switch(e){case yd:t="Linear";break;case bd:t="Reinhard";break;case Md:t="Cineon";break;case Sd:t="ACESFilmic";break;case Td:t="AgX";break;case Ed:t="Neutral";break;case wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $l=new N;function l1(){Ke.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),e=$l.y.toFixed(4),t=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function h1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function u1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wo(i){return i!==""}function ap(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(i){return i.replace(f1,p1)}var d1=new Map;function p1(i,e){let t=Xe[e];if(t===void 0){let n=d1.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dh(t)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(i){return i.replace(m1,g1)}function g1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function v1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function _1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Rs:e="ENVMAP_TYPE_CUBE";break;case Bo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function x1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Rs:e="ENVMAP_MODE_REFRACTION";break}return e}function y1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rh:e="ENVMAP_BLENDING_MULTIPLY";break;case _d:e="ENVMAP_BLENDING_MIX";break;case xd:e="ENVMAP_BLENDING_ADD";break}return e}function b1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function M1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=v1(t),c=_1(t),u=x1(t),h=y1(t),f=b1(t),d=c1(t),g=h1(r),v=s.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),p.length>0&&(p+=`
`)):(m=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),p=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Pi?a1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,o1("linearToOutputTexel",t.outputColorSpace),l1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=Dh(o),o=ap(o,t),o=lp(o,t),a=Dh(a),a=ap(a,t),a=lp(a,t),o=cp(o),a=cp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+m+o,y=w+p+a,E=sp(s,s.VERTEX_SHADER,b),C=sp(s,s.FRAGMENT_SHADER,y);s.attachShader(v,E),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(P){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(E)||"",W=s.getShaderInfoLog(C)||"",K=B.trim(),X=V.trim(),ne=W.trim(),q=!0,ce=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,C);else{let fe=op(s,E,"vertex"),we=op(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+K+`
`+fe+`
`+we)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(X===""||ne==="")&&(ce=!1);ce&&(P.diagnostics={runnable:q,programLog:K,vertexShader:{log:X,prefix:m},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(E),s.deleteShader(C),D=new Cr(s,v),M=u1(s,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,n1)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=C,this}var S1=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nh(e),t.set(e,n)),n}},Nh=class{constructor(e){this.id=S1++,this.code=e,this.usedTimes=0}};function w1(i,e,t,n,s,r,o){let a=new uo,l=new Uh,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,x,P,B,V){let W=B.fog,K=V.geometry,X=M.isMeshStandardMaterial?B.environment:null,ne=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),q=ne&&ne.mapping===Bo?ne.image.height:null,ce=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let fe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,we=fe!==void 0?fe.length:0,Ve=0;K.morphAttributes.position!==void 0&&(Ve=1),K.morphAttributes.normal!==void 0&&(Ve=2),K.morphAttributes.color!==void 0&&(Ve=3);let We,tt,Ye,te;if(ce){let Ge=oi[ce];We=Ge.vertexShader,tt=Ge.fragmentShader}else We=M.vertexShader,tt=M.fragmentShader,l.update(M),Ye=l.getVertexShaderID(M),te=l.getFragmentShaderID(M);let re=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Le=V.isInstancedMesh===!0,Me=V.isBatchedMesh===!0,De=!!M.map,ut=!!M.matcap,R=!!ne,ke=!!M.aoMap,_e=!!M.lightMap,Re=!!M.bumpMap,ye=!!M.normalMap,Qe=!!M.displacementMap,Te=!!M.emissiveMap,Fe=!!M.metalnessMap,ft=!!M.roughnessMap,dt=M.anisotropy>0,T=M.clearcoat>0,_=M.dispersion>0,k=M.iridescence>0,Q=M.sheen>0,he=M.transmission>0,I=dt&&!!M.anisotropyMap,G=T&&!!M.clearcoatMap,H=T&&!!M.clearcoatNormalMap,ae=T&&!!M.clearcoatRoughnessMap,de=k&&!!M.iridescenceMap,ie=k&&!!M.iridescenceThicknessMap,L=Q&&!!M.sheenColorMap,F=Q&&!!M.sheenRoughnessMap,J=!!M.specularMap,oe=!!M.specularColorMap,Se=!!M.specularIntensityMap,U=he&&!!M.transmissionMap,Z=he&&!!M.thicknessMap,se=!!M.gradientMap,me=!!M.alphaMap,le=M.alphaTest>0,ee=!!M.alphaHash,ue=!!M.extensions,Ie=Pi;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ie=i.toneMapping);let nt={shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:We,fragmentShader:tt,defines:M.defines,customVertexShaderID:Ye,customFragmentShaderID:te,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Me,batchingColor:Me&&V._colorsTexture!==null,instancing:Le,instancingColor:Le&&V.instanceColor!==null,instancingMorph:Le&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Gt,alphaToCoverage:!!M.alphaToCoverage,map:De,matcap:ut,envMap:R,envMapMode:R&&ne.mapping,envMapCubeUVHeight:q,aoMap:ke,lightMap:_e,bumpMap:Re,normalMap:ye,displacementMap:f&&Qe,emissiveMap:Te,normalMapObjectSpace:ye&&M.normalMapType===Pd,normalMapTangentSpace:ye&&M.normalMapType===mh,metalnessMap:Fe,roughnessMap:ft,anisotropy:dt,anisotropyMap:I,clearcoat:T,clearcoatMap:G,clearcoatNormalMap:H,clearcoatRoughnessMap:ae,dispersion:_,iridescence:k,iridescenceMap:de,iridescenceThicknessMap:ie,sheen:Q,sheenColorMap:L,sheenRoughnessMap:F,specularMap:J,specularColorMap:oe,specularIntensityMap:Se,transmission:he,transmissionMap:U,thicknessMap:Z,gradientMap:se,opaque:M.transparent===!1&&M.blending===ys&&M.alphaToCoverage===!1,alphaMap:me,alphaTest:le,alphaHash:ee,combine:M.combine,mapUv:De&&v(M.map.channel),aoMapUv:ke&&v(M.aoMap.channel),lightMapUv:_e&&v(M.lightMap.channel),bumpMapUv:Re&&v(M.bumpMap.channel),normalMapUv:ye&&v(M.normalMap.channel),displacementMapUv:Qe&&v(M.displacementMap.channel),emissiveMapUv:Te&&v(M.emissiveMap.channel),metalnessMapUv:Fe&&v(M.metalnessMap.channel),roughnessMapUv:ft&&v(M.roughnessMap.channel),anisotropyMapUv:I&&v(M.anisotropyMap.channel),clearcoatMapUv:G&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:H&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:L&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:F&&v(M.sheenRoughnessMap.channel),specularMapUv:J&&v(M.specularMap.channel),specularColorMapUv:oe&&v(M.specularColorMap.channel),specularIntensityMapUv:Se&&v(M.specularIntensityMap.channel),transmissionMapUv:U&&v(M.transmissionMap.channel),thicknessMapUv:Z&&v(M.thicknessMap.channel),alphaMapUv:me&&v(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ye||dt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(De||me),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ve,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:De&&M.map.isVideoTexture===!0&&Ke.getTransfer(M.map.colorSpace)===lt,decodeVideoTextureEmissive:Te&&M.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(M.emissiveMap.colorSpace)===lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pn,flipSided:M.side===Xt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ue&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&M.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function p(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)x.push(P),x.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(w(x,M),b(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function w(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function b(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let x=g[M.type],P;if(x){let B=oi[x];P=Hd.clone(B.uniforms)}else P=M.uniforms;return P}function E(M,x){let P;for(let B=0,V=u.length;B<V;B++){let W=u[B];if(W.cacheKey===x){P=W,++P.usedTimes;break}}return P===void 0&&(P=new M1(i,x,M,r),u.push(P)),P}function C(M){if(--M.usedTimes===0){let x=u.indexOf(M);u[x]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:C,releaseShaderCache:A,programs:u,dispose:D}}function T1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function E1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function up(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,f,d,g,v,m){let p=o(h,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,g,v,m){let p=o(h,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||E1),n.length>1&&n.sort(f||up),s.length>1&&s.sort(f||up)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function A1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new fp,i.set(n,[o])):s>=r.length?(o=new fp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function C1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Pe};break;case"SpotLight":t={position:new N,direction:new N,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function R1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var I1=0;function P1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L1(i){let e=new C1,t=R1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ze,o=new ze;function a(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,w=0,b=0,y=0,E=0,C=0,A=0;c.sort(P1);for(let M=0,x=c.length;M<x;M++){let P=c[M],B=P.color,V=P.intensity,W=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=B.r*V,h+=B.g*V,f+=B.b*V;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],V);A++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,q=t.get(P);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=P.shadow.matrix,w++}n.directional[d]=X,d++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(B).multiplyScalar(V),X.distance=W,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;let ne=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,ne.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=ne.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=K,y++}v++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(B).multiplyScalar(V),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ne=P.shadow,q=t.get(P);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,q.shadowCameraNear=ne.camera.near,q.shadowCameraFar=ne.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=X,g++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(V),X.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==w||D.numPointShadows!==b||D.numSpotShadows!==y||D.numSpotMaps!==E||D.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,D.directionalLength=d,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=w,D.numPointShadows=b,D.numSpotShadows=y,D.numSpotMaps=E,D.numLightProbes=A,n.version=I1++)}function l(c,u){let h=0,f=0,d=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let b=c[p];if(b.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function dp(i){let e=new L1(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function D1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new dp(i),e.set(s,[a])):r>=o.length?(a=new dp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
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
}`;function F1(i,e,t){let n=new Mi,s=new Be,r=new Be,o=new st,a=new Za({depthPacking:Id}),l=new $a,c={},u=t.maxTextureSize,h={[sn]:Xt,[Xt]:sn,[pn]:pn},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:U1,fragmentShader:N1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new At(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oo;let p=this.type;this.render=function(C,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ii),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=p!==ri&&this.type===ri,W=p===ri&&this.type!==ri;for(let K=0,X=C.length;K<X;K++){let ne=C[K],q=ne.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ce=q.getFrameExtents();if(s.multiply(ce),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,q.mapSize.y=r.y)),q.map===null||V===!0||W===!0){let we=this.type!==ri?{minFilter:Ht,magFilter:Ht}:{};q.map!==null&&q.map.dispose(),q.map=new ei(s.x,s.y,we),q.map.texture.name=ne.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let fe=q.getViewportCount();for(let we=0;we<fe;we++){let Ve=q.getViewport(we);o.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),B.viewport(o),q.updateMatrices(ne,we),n=q.getFrustum(),y(A,D,q.camera,ne,this.type)}q.isPointLightShadow!==!0&&this.type===ri&&w(q,D),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,x,P)};function w(C,A){let D=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ei(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(A,null,D,f,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(A,null,D,d,v,null)}function b(C,A,D,M){let x=null,P=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)x=P;else if(x=D.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let B=x.uuid,V=A.uuid,W=c[B];W===void 0&&(W={},c[B]=W);let K=W[V];K===void 0&&(K=x.clone(),W[V]=K,A.addEventListener("dispose",E)),x=K}if(x.visible=A.visible,x.wireframe=A.wireframe,M===ri?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:h[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let B=i.properties.get(x);B.light=D}return x}function y(C,A,D,M,x){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===ri)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);let V=e.update(C),W=C.material;if(Array.isArray(W)){let K=V.groups;for(let X=0,ne=K.length;X<ne;X++){let q=K[X],ce=W[q.materialIndex];if(ce&&ce.visible){let fe=b(C,ce,M,x);C.onBeforeShadow(i,C,A,D,V,fe,q),i.renderBufferDirect(D,null,V,fe,C,q),C.onAfterShadow(i,C,A,D,V,fe,q)}}}else if(W.visible){let K=b(C,W,M,x);C.onBeforeShadow(i,C,A,D,V,K,null),i.renderBufferDirect(D,null,V,K,C,null),C.onAfterShadow(i,C,A,D,V,K,null)}}let B=C.children;for(let V=0,W=B.length;V<W;V++)y(B[V],A,D,M,x)}function E(C){C.target.removeEventListener("dispose",E);for(let D in c){let M=c[D],x=C.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}var O1={[il]:sl,[rl]:ll,[ol]:cl,[bs]:al,[sl]:il,[ll]:rl,[cl]:ol,[al]:bs};function B1(i,e){function t(){let U=!1,Z=new st,se=null,me=new st(0,0,0,0);return{setMask:function(le){se!==le&&!U&&(i.colorMask(le,le,le,le),se=le)},setLocked:function(le){U=le},setClear:function(le,ee,ue,Ie,nt){nt===!0&&(le*=Ie,ee*=Ie,ue*=Ie),Z.set(le,ee,ue,Ie),me.equals(Z)===!1&&(i.clearColor(le,ee,ue,Ie),me.copy(Z))},reset:function(){U=!1,se=null,me.set(-1,0,0,0)}}}function n(){let U=!1,Z=!1,se=null,me=null,le=null;return{setReversed:function(ee){if(Z!==ee){let ue=e.get("EXT_clip_control");ee?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),Z=ee;let Ie=le;le=null,this.setClear(Ie)}},getReversed:function(){return Z},setTest:function(ee){ee?re(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(ee){se!==ee&&!U&&(i.depthMask(ee),se=ee)},setFunc:function(ee){if(Z&&(ee=O1[ee]),me!==ee){switch(ee){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=ee}},setLocked:function(ee){U=ee},setClear:function(ee){le!==ee&&(Z&&(ee=1-ee),i.clearDepth(ee),le=ee)},reset:function(){U=!1,se=null,me=null,le=null,Z=!1}}}function s(){let U=!1,Z=null,se=null,me=null,le=null,ee=null,ue=null,Ie=null,nt=null;return{setTest:function(Ge){U||(Ge?re(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Ge){Z!==Ge&&!U&&(i.stencilMask(Ge),Z=Ge)},setFunc:function(Ge,Vt,Zt){(se!==Ge||me!==Vt||le!==Zt)&&(i.stencilFunc(Ge,Vt,Zt),se=Ge,me=Vt,le=Zt)},setOp:function(Ge,Vt,Zt){(ee!==Ge||ue!==Vt||Ie!==Zt)&&(i.stencilOp(Ge,Vt,Zt),ee=Ge,ue=Vt,Ie=Zt)},setLocked:function(Ge){U=Ge},setClear:function(Ge){nt!==Ge&&(i.clearStencil(Ge),nt=Ge)},reset:function(){U=!1,Z=null,se=null,me=null,le=null,ee=null,ue=null,Ie=null,nt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,b=null,y=null,E=null,C=null,A=new Pe(0,0,0),D=0,M=!1,x=null,P=null,B=null,V=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=ne>=2);let ce=null,fe={},we=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),We=new st().fromArray(we),tt=new st().fromArray(Ve);function Ye(U,Z,se,me){let le=new Uint8Array(4),ee=i.createTexture();i.bindTexture(U,ee),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<se;ue++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(Z+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ee}let te={};te[i.TEXTURE_2D]=Ye(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(bs),Re(!1),ye(th),re(i.CULL_FACE),ke(Ii);function re(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function ve(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Le(U,Z){return h[U]!==Z?(i.bindFramebuffer(U,Z),h[U]=Z,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Z),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function Me(U,Z){let se=d,me=!1;if(U){se=f.get(Z),se===void 0&&(se=[],f.set(Z,se));let le=U.textures;if(se.length!==le.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,ue=le.length;ee<ue;ee++)se[ee]=i.COLOR_ATTACHMENT0+ee;se.length=le.length,me=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,me=!0);me&&i.drawBuffers(se)}function De(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let ut={[Qi]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};ut[id]=i.MIN,ut[sd]=i.MAX;let R={[rd]:i.ZERO,[od]:i.ONE,[ad]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[ud]:i.DST_COLOR,[cd]:i.DST_ALPHA,[ld]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[fd]:i.ONE_MINUS_DST_COLOR,[hd]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[vd]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(U,Z,se,me,le,ee,ue,Ie,nt,Ge){if(U===Ii){v===!0&&(ve(i.BLEND),v=!1);return}if(v===!1&&(re(i.BLEND),v=!0),U!==ed){if(U!==m||Ge!==M){if((p!==Qi||y!==Qi)&&(i.blendEquation(i.FUNC_ADD),p=Qi,y=Qi),Ge)switch(U){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nh:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,b=null,E=null,C=null,A.set(0,0,0),D=0,m=U,M=Ge}return}le=le||Z,ee=ee||se,ue=ue||me,(Z!==p||le!==y)&&(i.blendEquationSeparate(ut[Z],ut[le]),p=Z,y=le),(se!==w||me!==b||ee!==E||ue!==C)&&(i.blendFuncSeparate(R[se],R[me],R[ee],R[ue]),w=se,b=me,E=ee,C=ue),(Ie.equals(A)===!1||nt!==D)&&(i.blendColor(Ie.r,Ie.g,Ie.b,nt),A.copy(Ie),D=nt),m=U,M=!1}function _e(U,Z){U.side===pn?ve(i.CULL_FACE):re(i.CULL_FACE);let se=U.side===Xt;Z&&(se=!se),Re(se),U.blending===ys&&U.transparent===!1?ke(Ii):ke(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let me=U.stencilWrite;a.setTest(me),me&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Te(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(U){x!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),x=U)}function ye(U){U!==Kf?(re(i.CULL_FACE),U!==P&&(U===th?i.cullFace(i.BACK):U===Jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),P=U}function Qe(U){U!==B&&(X&&i.lineWidth(U),B=U)}function Te(U,Z,se){U?(re(i.POLYGON_OFFSET_FILL),(V!==Z||W!==se)&&(i.polygonOffset(Z,se),V=Z,W=se)):ve(i.POLYGON_OFFSET_FILL)}function Fe(U){U?re(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function ft(U){U===void 0&&(U=i.TEXTURE0+K-1),ce!==U&&(i.activeTexture(U),ce=U)}function dt(U,Z,se){se===void 0&&(ce===null?se=i.TEXTURE0+K-1:se=ce);let me=fe[se];me===void 0&&(me={type:void 0,texture:void 0},fe[se]=me),(me.type!==U||me.texture!==Z)&&(ce!==se&&(i.activeTexture(se),ce=se),i.bindTexture(U,Z||te[U]),me.type=U,me.texture=Z)}function T(){let U=fe[ce];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function I(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function L(U){We.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),We.copy(U))}function F(U){tt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),tt.copy(U))}function J(U,Z){let se=c.get(Z);se===void 0&&(se=new WeakMap,c.set(Z,se));let me=se.get(U);me===void 0&&(me=i.getUniformBlockIndex(Z,U.name),se.set(U,me))}function oe(U,Z){let me=c.get(Z).get(U);l.get(Z)!==me&&(i.uniformBlockBinding(Z,me,U.__bindingPointIndex),l.set(Z,me))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ce=null,fe={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,b=null,y=null,E=null,C=null,A=new Pe(0,0,0),D=0,M=!1,x=null,P=null,B=null,V=null,W=null,We.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:ve,bindFramebuffer:Le,drawBuffers:Me,useProgram:De,setBlending:ke,setMaterial:_e,setFlipSided:Re,setCullFace:ye,setLineWidth:Qe,setPolygonOffset:Te,setScissorTest:Fe,activeTexture:ft,bindTexture:dt,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:k,texImage2D:de,texImage3D:ie,updateUBOMapping:J,uniformBlockBinding:oe,texStorage2D:H,texStorage3D:ae,texSubImage2D:Q,texSubImage3D:he,compressedTexSubImage2D:I,compressedTexSubImage3D:G,scissor:L,viewport:F,reset:Se}}function z1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return d?new OffscreenCanvas(T,_):cr("canvas")}function v(T,_,k){let Q=1,he=dt(T);if((he.width>k||he.height>k)&&(Q=k/Math.max(he.width,he.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let I=Math.floor(Q*he.width),G=Math.floor(Q*he.height);h===void 0&&(h=g(I,G));let H=_?g(I,G):h;return H.width=I,H.height=G,H.getContext("2d").drawImage(T,0,0,I,G),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+I+"x"+G+")."),H}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,_,k,Q,he=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let I=_;if(_===i.RED&&(k===i.FLOAT&&(I=i.R32F),k===i.HALF_FLOAT&&(I=i.R16F),k===i.UNSIGNED_BYTE&&(I=i.R8)),_===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(I=i.R8UI),k===i.UNSIGNED_SHORT&&(I=i.R16UI),k===i.UNSIGNED_INT&&(I=i.R32UI),k===i.BYTE&&(I=i.R8I),k===i.SHORT&&(I=i.R16I),k===i.INT&&(I=i.R32I)),_===i.RG&&(k===i.FLOAT&&(I=i.RG32F),k===i.HALF_FLOAT&&(I=i.RG16F),k===i.UNSIGNED_BYTE&&(I=i.RG8)),_===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(I=i.RG8UI),k===i.UNSIGNED_SHORT&&(I=i.RG16UI),k===i.UNSIGNED_INT&&(I=i.RG32UI),k===i.BYTE&&(I=i.RG8I),k===i.SHORT&&(I=i.RG16I),k===i.INT&&(I=i.RG32I)),_===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(I=i.RGB8UI),k===i.UNSIGNED_SHORT&&(I=i.RGB16UI),k===i.UNSIGNED_INT&&(I=i.RGB32UI),k===i.BYTE&&(I=i.RGB8I),k===i.SHORT&&(I=i.RGB16I),k===i.INT&&(I=i.RGB32I)),_===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),k===i.UNSIGNED_INT&&(I=i.RGBA32UI),k===i.BYTE&&(I=i.RGBA8I),k===i.SHORT&&(I=i.RGBA16I),k===i.INT&&(I=i.RGBA32I)),_===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),_===i.RGBA){let G=he?lo:Ke.getTransfer(Q);k===i.FLOAT&&(I=i.RGBA32F),k===i.HALF_FLOAT&&(I=i.RGBA16F),k===i.UNSIGNED_BYTE&&(I=G===lt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return(I===i.R16F||I===i.R32F||I===i.RG16F||I===i.RG32F||I===i.RGBA16F||I===i.RGBA32F)&&e.get("EXT_color_buffer_float"),I}function y(T,_){let k;return T?_===null||_===os||_===Sr?k=i.DEPTH24_STENCIL8:_===In?k=i.DEPTH32F_STENCIL8:_===br&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===os||_===Sr?k=i.DEPTH_COMPONENT24:_===In?k=i.DEPTH_COMPONENT32F:_===br&&(k=i.DEPTH_COMPONENT16),k}function E(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ht&&T.minFilter!==Lt?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function C(T){let _=T.target;_.removeEventListener("dispose",C),D(_),_.isVideoTexture&&u.delete(_)}function A(T){let _=T.target;_.removeEventListener("dispose",A),x(_)}function D(T){let _=n.get(T);if(_.__webglInit===void 0)return;let k=T.source,Q=f.get(k);if(Q){let he=Q[_.__cacheKey];he.usedTimes--,he.usedTimes===0&&M(T),Object.keys(Q).length===0&&f.delete(k)}n.remove(T)}function M(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let k=T.source,Q=f.get(k);delete Q[_.__cacheKey],o.memory.textures--}function x(T){let _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let he=0;he<_.__webglFramebuffer[Q].length;he++)i.deleteFramebuffer(_.__webglFramebuffer[Q][he]);else i.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[Q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=T.textures;for(let Q=0,he=k.length;Q<he;Q++){let I=n.get(k[Q]);I.__webglTexture&&(i.deleteTexture(I.__webglTexture),o.memory.textures--),n.remove(k[Q])}n.remove(T)}let P=0;function B(){P=0}function V(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function W(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function K(T,_){let k=n.get(T);if(T.isVideoTexture&&Fe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let Q=T.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(k,T,_);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+_)}function X(T,_){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){te(k,T,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+_)}function ne(T,_){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){te(k,T,_);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+_)}function q(T,_){let k=n.get(T);if(T.version>0&&k.__version!==T.version){re(k,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+_)}let ce={[Jn]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[ar]:i.MIRRORED_REPEAT},fe={[Ht]:i.NEAREST,[fl]:i.NEAREST_MIPMAP_NEAREST,[Is]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[yr]:i.LINEAR_MIPMAP_NEAREST,[bn]:i.LINEAR_MIPMAP_LINEAR},we={[Ld]:i.NEVER,[Bd]:i.ALWAYS,[Dd]:i.LESS,[gh]:i.LEQUAL,[Ud]:i.EQUAL,[Od]:i.GEQUAL,[Nd]:i.GREATER,[Fd]:i.NOTEQUAL};function Ve(T,_){if(_.type===In&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Lt||_.magFilter===yr||_.magFilter===Is||_.magFilter===bn||_.minFilter===Lt||_.minFilter===yr||_.minFilter===Is||_.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ce[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ce[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ce[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,fe[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,fe[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,we[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ht||_.minFilter!==Is&&_.minFilter!==bn||_.type===In&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function We(T,_){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",C));let Q=_.source,he=f.get(Q);he===void 0&&(he={},f.set(Q,he));let I=W(_);if(I!==T.__cacheKey){he[I]===void 0&&(he[I]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),he[I].usedTimes++;let G=he[T.__cacheKey];G!==void 0&&(he[T.__cacheKey].usedTimes--,G.usedTimes===0&&M(_)),T.__cacheKey=I,T.__webglTexture=he[I].texture}return k}function tt(T,_,k){return Math.floor(Math.floor(T/k)/_)}function Ye(T,_,k,Q){let I=T.updateRanges;if(I.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,k,Q,_.data);else{I.sort((ie,L)=>ie.start-L.start);let G=0;for(let ie=1;ie<I.length;ie++){let L=I[G],F=I[ie],J=L.start+L.count,oe=tt(F.start,_.width,4),Se=tt(L.start,_.width,4);F.start<=J+1&&oe===Se&&tt(F.start+F.count-1,_.width,4)===oe?L.count=Math.max(L.count,F.start+F.count-L.start):(++G,I[G]=F)}I.length=G+1;let H=i.getParameter(i.UNPACK_ROW_LENGTH),ae=i.getParameter(i.UNPACK_SKIP_PIXELS),de=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ie=0,L=I.length;ie<L;ie++){let F=I[ie],J=Math.floor(F.start/4),oe=Math.ceil(F.count/4),Se=J%_.width,U=Math.floor(J/_.width),Z=oe,se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Se,U,Z,se,k,Q,_.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,H),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function te(T,_,k){let Q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=i.TEXTURE_3D);let he=We(T,_),I=_.source;t.bindTexture(Q,T.__webglTexture,i.TEXTURE0+k);let G=n.get(I);if(I.version!==G.__version||he===!0){t.activeTexture(i.TEXTURE0+k);let H=Ke.getPrimaries(Ke.workingColorSpace),ae=_.colorSpace===Li?null:Ke.getPrimaries(_.colorSpace),de=_.colorSpace===Li||H===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let ie=v(_.image,!1,s.maxTextureSize);ie=ft(_,ie);let L=r.convert(_.format,_.colorSpace),F=r.convert(_.type),J=b(_.internalFormat,L,F,_.colorSpace,_.isVideoTexture);Ve(Q,_);let oe,Se=_.mipmaps,U=_.isVideoTexture!==!0,Z=G.__version===void 0||he===!0,se=I.dataReady,me=E(_,ie);if(_.isDepthTexture)J=y(_.format===wr,_.type),Z&&(U?t.texStorage2D(i.TEXTURE_2D,1,J,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,J,ie.width,ie.height,0,L,F,null));else if(_.isDataTexture)if(Se.length>0){U&&Z&&t.texStorage2D(i.TEXTURE_2D,me,J,Se[0].width,Se[0].height);for(let le=0,ee=Se.length;le<ee;le++)oe=Se[le],U?se&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,oe.width,oe.height,L,F,oe.data):t.texImage2D(i.TEXTURE_2D,le,J,oe.width,oe.height,0,L,F,oe.data);_.generateMipmaps=!1}else U?(Z&&t.texStorage2D(i.TEXTURE_2D,me,J,ie.width,ie.height),se&&Ye(_,ie,L,F)):t.texImage2D(i.TEXTURE_2D,0,J,ie.width,ie.height,0,L,F,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){U&&Z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,J,Se[0].width,Se[0].height,ie.depth);for(let le=0,ee=Se.length;le<ee;le++)if(oe=Se[le],_.format!==Mn)if(L!==null)if(U){if(se)if(_.layerUpdates.size>0){let ue=Sh(oe.width,oe.height,_.format,_.type);for(let Ie of _.layerUpdates){let nt=oe.data.subarray(Ie*ue/oe.data.BYTES_PER_ELEMENT,(Ie+1)*ue/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ie,oe.width,oe.height,1,L,nt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,ie.depth,L,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,J,oe.width,oe.height,ie.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,oe.width,oe.height,ie.depth,L,F,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,J,oe.width,oe.height,ie.depth,0,L,F,oe.data)}else{U&&Z&&t.texStorage2D(i.TEXTURE_2D,me,J,Se[0].width,Se[0].height);for(let le=0,ee=Se.length;le<ee;le++)oe=Se[le],_.format!==Mn?L!==null?U?se&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,oe.width,oe.height,L,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,le,J,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?se&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,oe.width,oe.height,L,F,oe.data):t.texImage2D(i.TEXTURE_2D,le,J,oe.width,oe.height,0,L,F,oe.data)}else if(_.isDataArrayTexture)if(U){if(Z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,J,ie.width,ie.height,ie.depth),se)if(_.layerUpdates.size>0){let le=Sh(ie.width,ie.height,_.format,_.type);for(let ee of _.layerUpdates){let ue=ie.data.subarray(ee*le/ie.data.BYTES_PER_ELEMENT,(ee+1)*le/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ie.width,ie.height,1,L,F,ue)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,L,F,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,ie.width,ie.height,ie.depth,0,L,F,ie.data);else if(_.isData3DTexture)U?(Z&&t.texStorage3D(i.TEXTURE_3D,me,J,ie.width,ie.height,ie.depth),se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,L,F,ie.data)):t.texImage3D(i.TEXTURE_3D,0,J,ie.width,ie.height,ie.depth,0,L,F,ie.data);else if(_.isFramebufferTexture){if(Z)if(U)t.texStorage2D(i.TEXTURE_2D,me,J,ie.width,ie.height);else{let le=ie.width,ee=ie.height;for(let ue=0;ue<me;ue++)t.texImage2D(i.TEXTURE_2D,ue,J,le,ee,0,L,F,null),le>>=1,ee>>=1}}else if(Se.length>0){if(U&&Z){let le=dt(Se[0]);t.texStorage2D(i.TEXTURE_2D,me,J,le.width,le.height)}for(let le=0,ee=Se.length;le<ee;le++)oe=Se[le],U?se&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,L,F,oe):t.texImage2D(i.TEXTURE_2D,le,J,L,F,oe);_.generateMipmaps=!1}else if(U){if(Z){let le=dt(ie);t.texStorage2D(i.TEXTURE_2D,me,J,le.width,le.height)}se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,L,F,ie)}else t.texImage2D(i.TEXTURE_2D,0,J,L,F,ie);m(_)&&p(Q),G.__version=I.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function re(T,_,k){if(_.image.length!==6)return;let Q=We(T,_),he=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);let I=n.get(he);if(he.version!==I.__version||Q===!0){t.activeTexture(i.TEXTURE0+k);let G=Ke.getPrimaries(Ke.workingColorSpace),H=_.colorSpace===Li?null:Ke.getPrimaries(_.colorSpace),ae=_.colorSpace===Li||G===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let de=_.isCompressedTexture||_.image[0].isCompressedTexture,ie=_.image[0]&&_.image[0].isDataTexture,L=[];for(let ee=0;ee<6;ee++)!de&&!ie?L[ee]=v(_.image[ee],!0,s.maxCubemapSize):L[ee]=ie?_.image[ee].image:_.image[ee],L[ee]=ft(_,L[ee]);let F=L[0],J=r.convert(_.format,_.colorSpace),oe=r.convert(_.type),Se=b(_.internalFormat,J,oe,_.colorSpace),U=_.isVideoTexture!==!0,Z=I.__version===void 0||Q===!0,se=he.dataReady,me=E(_,F);Ve(i.TEXTURE_CUBE_MAP,_);let le;if(de){U&&Z&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Se,F.width,F.height);for(let ee=0;ee<6;ee++){le=L[ee].mipmaps;for(let ue=0;ue<le.length;ue++){let Ie=le[ue];_.format!==Mn?J!==null?U?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue,0,0,Ie.width,Ie.height,J,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue,Se,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue,0,0,Ie.width,Ie.height,J,oe,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue,Se,Ie.width,Ie.height,0,J,oe,Ie.data)}}}else{if(le=_.mipmaps,U&&Z){le.length>0&&me++;let ee=dt(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Se,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ie){U?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,L[ee].width,L[ee].height,J,oe,L[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Se,L[ee].width,L[ee].height,0,J,oe,L[ee].data);for(let ue=0;ue<le.length;ue++){let nt=le[ue].image[ee].image;U?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue+1,0,0,nt.width,nt.height,J,oe,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue+1,Se,nt.width,nt.height,0,J,oe,nt.data)}}else{U?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,J,oe,L[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Se,J,oe,L[ee]);for(let ue=0;ue<le.length;ue++){let Ie=le[ue];U?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue+1,0,0,J,oe,Ie.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue+1,Se,J,oe,Ie.image[ee])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),I.__version=he.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ve(T,_,k,Q,he,I){let G=r.convert(k.format,k.colorSpace),H=r.convert(k.type),ae=b(k.internalFormat,G,H,k.colorSpace),de=n.get(_),ie=n.get(k);if(ie.__renderTarget=_,!de.__hasExternalTextures){let L=Math.max(1,_.width>>I),F=Math.max(1,_.height>>I);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,I,ae,L,F,_.depth,0,G,H,null):t.texImage2D(he,I,ae,L,F,0,G,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Te(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,he,ie.__webglTexture,0,Qe(_)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,he,ie.__webglTexture,I),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(T,_,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let Q=_.depthTexture,he=Q&&Q.isDepthTexture?Q.type:null,I=y(_.stencilBuffer,he),G=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=Qe(_);Te(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H,I,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,H,I,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,I,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,T)}else{let Q=_.textures;for(let he=0;he<Q.length;he++){let I=Q[he],G=r.convert(I.format,I.colorSpace),H=r.convert(I.type),ae=b(I.internalFormat,G,H,I.colorSpace),de=Qe(_);k&&Te(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ae,_.width,_.height):Te(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ae,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K(_.depthTexture,0);let he=Q.__webglTexture,I=Qe(_);if(_.depthTexture.format===lr)Te(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(_.depthTexture.format===wr)Te(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function De(T){let _=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){let he=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",he)};Q.addEventListener("dispose",he),_.__depthDisposeCallback=he}_.__boundDepthTexture=Q}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Q=T.texture.mipmaps;Q&&Q.length>0?Me(_.__webglFramebuffer[0],T):Me(_.__webglFramebuffer,T)}else if(k){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=i.createRenderbuffer(),Le(_.__webglDepthbuffer[Q],T,!1);else{let he=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=_.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,I)}}else{let Q=T.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Le(_.__webglDepthbuffer,T,!1);else{let he=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,I),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,I)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(T,_,k){let Q=n.get(T);_!==void 0&&ve(Q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&De(T)}function R(T){let _=T.texture,k=n.get(T),Q=n.get(_);T.addEventListener("dispose",A);let he=T.textures,I=T.isWebGLCubeRenderTarget===!0,G=he.length>1;if(G||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=_.version,o.memory.textures++),I){k.__webglFramebuffer=[];for(let H=0;H<6;H++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[H]=[];for(let ae=0;ae<_.mipmaps.length;ae++)k.__webglFramebuffer[H][ae]=i.createFramebuffer()}else k.__webglFramebuffer[H]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let H=0;H<_.mipmaps.length;H++)k.__webglFramebuffer[H]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(G)for(let H=0,ae=he.length;H<ae;H++){let de=n.get(he[H]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Te(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let H=0;H<he.length;H++){let ae=he[H];k.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[H]);let de=r.convert(ae.format,ae.colorSpace),ie=r.convert(ae.type),L=b(ae.internalFormat,de,ie,ae.colorSpace,T.isXRRenderTarget===!0),F=Qe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,F,L,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,k.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(I){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,_);for(let H=0;H<6;H++)if(_.mipmaps&&_.mipmaps.length>0)for(let ae=0;ae<_.mipmaps.length;ae++)ve(k.__webglFramebuffer[H][ae],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ae);else ve(k.__webglFramebuffer[H],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(G){for(let H=0,ae=he.length;H<ae;H++){let de=he[H],ie=n.get(de),L=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(L=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,ie.__webglTexture),Ve(L,de),ve(k.__webglFramebuffer,T,de,i.COLOR_ATTACHMENT0+H,L,0),m(de)&&p(L)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(H=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,Q.__webglTexture),Ve(H,_),_.mipmaps&&_.mipmaps.length>0)for(let ae=0;ae<_.mipmaps.length;ae++)ve(k.__webglFramebuffer[ae],T,_,i.COLOR_ATTACHMENT0,H,ae);else ve(k.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,H,0);m(_)&&p(H),t.unbindTexture()}T.depthBuffer&&De(T)}function ke(T){let _=T.textures;for(let k=0,Q=_.length;k<Q;k++){let he=_[k];if(m(he)){let I=w(T),G=n.get(he).__webglTexture;t.bindTexture(I,G),p(I),t.unbindTexture()}}}let _e=[],Re=[];function ye(T){if(T.samples>0){if(Te(T)===!1){let _=T.textures,k=T.width,Q=T.height,he=i.COLOR_BUFFER_BIT,I=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=n.get(T),H=_.length>1;if(H)for(let de=0;de<_.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,G.__webglMultisampledFramebuffer);let ae=T.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer);for(let de=0;de<_.length;de++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,G.__webglColorRenderbuffer[de]);let ie=n.get(_[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,k,Q,0,0,k,Q,he,i.NEAREST),l===!0&&(_e.length=0,Re.length=0,_e.push(i.COLOR_ATTACHMENT0+de),T.depthBuffer&&T.resolveDepthBuffer===!1&&(_e.push(I),Re.push(I),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let de=0;de<_.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,G.__webglColorRenderbuffer[de]);let ie=n.get(_[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Qe(T){return Math.min(s.maxSamples,T.samples)}function Te(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Fe(T){let _=o.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function ft(T,_){let k=T.colorSpace,Q=T.format,he=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Gt&&k!==Li&&(Ke.getTransfer(k)===lt?(Q!==Mn||he!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function dt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=B,this.setTexture2D=K,this.setTexture2DArray=X,this.setTexture3D=ne,this.setTextureCube=q,this.rebindTextures=ut,this.setupRenderTarget=R,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Te}function k1(i,e){function t(n,s=Li){let r,o=Ke.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===lh)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Mr)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===fh)return i.RGB;if(n===Mn)return i.RGBA;if(n===lr)return i.DEPTH_COMPONENT;if(n===wr)return i.DEPTH_STENCIL;if(n===as)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===dh)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===zo||n===ko||n===Vo||n===Ho)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===yl||n===bl||n===Ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===wl||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===wl)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===El||n===Al||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Vl||n===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Wl||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gn({vertexShader:V1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends Qn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Fh,p={},w=t.getContextAttributes(),b=null,y=null,E=[],C=[],A=new Be,D=null,M=new Pt;M.viewport=new st;let x=new Pt;x.viewport=new st;let P=[M,x],B=new nl,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let re=E[te];return re===void 0&&(re=new dr,E[te]=re),re.getTargetRaySpace()},this.getControllerGrip=function(te){let re=E[te];return re===void 0&&(re=new dr,E[te]=re),re.getGripSpace()},this.getHand=function(te){let re=E[te];return re===void 0&&(re=new dr,E[te]=re),re.getHandSpace()};function K(te){let re=C.indexOf(te.inputSource);if(re===-1)return;let ve=E[re];ve!==void 0&&(ve.update(te.inputSource,te.frame,c||o),ve.dispatchEvent({type:te.type,data:te.inputSource}))}function X(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ne);for(let te=0;te<E.length;te++){let re=C[te];re!==null&&(C[te]=null,E[te].disconnect(re))}V=null,W=null,m.reset();for(let te in p)delete p[te];e.setRenderTarget(b),d=null,f=null,h=null,s=null,y=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ne),w.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Le=null,Me=null;w.depth&&(Me=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=w.stencil?wr:lr,Le=w.stencil?Sr:os);let De={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ei(f.textureWidth,f.textureHeight,{format:Mn,type:Wn,depthTexture:new To(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ei(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(te){for(let re=0;re<te.removed.length;re++){let ve=te.removed[re],Le=C.indexOf(ve);Le>=0&&(C[Le]=null,E[Le].disconnect(ve))}for(let re=0;re<te.added.length;re++){let ve=te.added[re],Le=C.indexOf(ve);if(Le===-1){for(let De=0;De<E.length;De++)if(De>=C.length){C.push(ve),Le=De;break}else if(C[De]===null){C[De]=ve,Le=De;break}if(Le===-1)break}let Me=E[Le];Me&&Me.connect(ve)}}let q=new N,ce=new N;function fe(te,re,ve){q.setFromMatrixPosition(re.matrixWorld),ce.setFromMatrixPosition(ve.matrixWorld);let Le=q.distanceTo(ce),Me=re.projectionMatrix.elements,De=ve.projectionMatrix.elements,ut=Me[14]/(Me[10]-1),R=Me[14]/(Me[10]+1),ke=(Me[9]+1)/Me[5],_e=(Me[9]-1)/Me[5],Re=(Me[8]-1)/Me[0],ye=(De[8]+1)/De[0],Qe=ut*Re,Te=ut*ye,Fe=Le/(-Re+ye),ft=Fe*-Re;if(re.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(ft),te.translateZ(Fe),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Me[10]===-1)te.projectionMatrix.copy(re.projectionMatrix),te.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let dt=ut+Fe,T=R+Fe,_=Qe-ft,k=Te+(Le-ft),Q=ke*R/T*dt,he=_e*R/T*dt;te.projectionMatrix.makePerspective(_,k,Q,he,dt,T),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function we(te,re){re===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(re.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let re=te.near,ve=te.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),B.near=x.near=M.near=re,B.far=x.far=M.far=ve,(V!==B.near||W!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),V=B.near,W=B.far),B.layers.mask=te.layers.mask|6,M.layers.mask=B.layers.mask&3,x.layers.mask=B.layers.mask&5;let Le=te.parent,Me=B.cameras;we(B,Le);for(let De=0;De<Me.length;De++)we(Me[De],Le);Me.length===2?fe(B,M,x):B.projectionMatrix.copy(M.projectionMatrix),Ve(te,B,Le)};function Ve(te,re,ve){ve===null?te.matrix.copy(re.matrixWorld):(te.matrix.copy(ve.matrixWorld),te.matrix.invert(),te.matrix.multiply(re.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(re.projectionMatrix),te.projectionMatrixInverse.copy(re.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=ws*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(te){return p[te]};let We=null;function tt(te,re){if(u=re.getViewerPose(c||o),g=re,u!==null){let ve=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Le=!1;ve.length!==B.cameras.length&&(B.cameras.length=0,Le=!0);for(let R=0;R<ve.length;R++){let ke=ve[R],_e=null;if(d!==null)_e=d.getViewport(ke);else{let ye=h.getViewSubImage(f,ke);_e=ye.viewport,R===0&&(e.setRenderTargetTextures(y,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(y))}let Re=P[R];Re===void 0&&(Re=new Pt,Re.layers.enable(R),Re.viewport=new st,P[R]=Re),Re.matrix.fromArray(ke.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(ke.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(_e.x,_e.y,_e.width,_e.height),R===0&&(B.matrix.copy(Re.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Le===!0&&B.cameras.push(Re)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let R=h.getDepthInformation(ve[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let R=0;R<ve.length;R++){let ke=ve[R].camera;if(ke){let _e=p[ke];_e||(_e=new Eo,p[ke]=_e);let Re=h.getCameraImage(ke);_e.sourceTexture=Re}}}}for(let ve=0;ve<E.length;ve++){let Le=C[ve],Me=E[ve];Le!==null&&Me!==void 0&&Me.update(Le,re,c||o)}We&&We(te,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let Ye=new pp;Ye.setAnimationLoop(tt),this.setAnimationLoop=function(te){We=te},this.dispose=function(){}}},Ds=new Hn,G1=new ze;function W1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),b=w.envMap,y=w.envMapRotation;b&&(m.envMap.value=b,Ds.copy(y),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),m.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(Ds)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let y=b.program;n.uniformBlockBinding(w,y)}function c(w,b){let y=s[w.id];y===void 0&&(g(w),y=u(w),s[w.id]=y,w.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(w,E);let C=e.render.frame;r[w.id]!==C&&(f(w),r[w.id]=C)}function u(w){let b=h();w.__bindingPointIndex=b;let y=i.createBuffer(),E=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=s[w.id],y=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,A=y.length;C<A;C++){let D=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,x=D.length;M<x;M++){let P=D[M];if(d(P,C,M,E)===!0){let B=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],W=0;for(let K=0;K<V.length;K++){let X=V[K],ne=v(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,B+W,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,W),W+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,b,y,E){let C=w.value,A=b+"_"+y;if(E[A]===void 0)return typeof C=="number"||typeof C=="boolean"?E[A]=C:E[A]=C.clone(),!0;{let D=E[A];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return E[A]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(w){let b=w.uniforms,y=0,E=16;for(let A=0,D=b.length;A<D;A++){let M=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,P=M.length;x<P;x++){let B=M[x],V=Array.isArray(B.value)?B.value:[B.value];for(let W=0,K=V.length;W<K;W++){let X=V[W],ne=v(X),q=y%E,ce=q%ne.boundary,fe=q+ce;y+=ce,fe!==0&&E-fe<ne.storage&&(y+=E-fe),B.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=ne.storage}}}let C=y%E;return C>0&&(y+=E-C),w.__size=y,w.__cache={},this}function v(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Kl=class{constructor(e={}){let{canvas:t=zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=Ct;let C=0,A=0,D=null,M=-1,x=null,P=new st,B=new st,V=null,W=new Pe(0),K=0,X=t.width,ne=t.height,q=1,ce=null,fe=null,we=new st(0,0,X,ne),Ve=new st(0,0,X,ne),We=!1,tt=new Mi,Ye=!1,te=!1,re=new ze,ve=new N,Le=new st,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function ut(){return D===null?q:1}let R=n;function ke(S,O){return t.getContext(S,O)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",le,!1),R===null){let O="webgl2";if(R=ke(O,S),R===null)throw ke(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let _e,Re,ye,Qe,Te,Fe,ft,dt,T,_,k,Q,he,I,G,H,ae,de,ie,L,F,J,oe,Se;function U(){_e=new cx(R),_e.init(),J=new k1(R,_e),Re=new nx(R,_e,e,J),ye=new B1(R,_e),Re.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),Qe=new fx(R),Te=new T1,Fe=new z1(R,_e,ye,Te,Re,J,Qe),ft=new sx(y),dt=new lx(y),T=new _0(R),oe=new ex(R,T),_=new hx(R,T,Qe,oe),k=new px(R,_,T,Qe),ie=new dx(R,Re,Fe),H=new ix(Te),Q=new w1(y,ft,dt,_e,Re,oe,H),he=new W1(y,Te),I=new A1,G=new D1(_e),de=new Q_(y,ft,dt,ye,k,d,l),ae=new F1(y,k,Re),Se=new X1(R,Qe,Re,ye),L=new tx(R,_e,Qe),F=new ux(R,_e,Qe),Qe.programs=Q.programs,y.capabilities=Re,y.extensions=_e,y.properties=Te,y.renderLists=I,y.shadowMap=ae,y.state=ye,y.info=Qe}U();let Z=new Oh(y,R);this.xr=Z,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let S=_e.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=_e.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(X,ne,!1))},this.getSize=function(S){return S.set(X,ne)},this.setSize=function(S,O,Y=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,ne=O,t.width=Math.floor(S*q),t.height=Math.floor(O*q),Y===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(X*q,ne*q).floor()},this.setDrawingBufferSize=function(S,O,Y){X=S,ne=O,q=Y,t.width=Math.floor(S*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(we)},this.setViewport=function(S,O,Y,$){S.isVector4?we.set(S.x,S.y,S.z,S.w):we.set(S,O,Y,$),ye.viewport(P.copy(we).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(Ve)},this.setScissor=function(S,O,Y,$){S.isVector4?Ve.set(S.x,S.y,S.z,S.w):Ve.set(S,O,Y,$),ye.scissor(B.copy(Ve).multiplyScalar(q).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(S){ye.setScissorTest(We=S)},this.setOpaqueSort=function(S){ce=S},this.setTransparentSort=function(S){fe=S},this.getClearColor=function(S){return S.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,Y=!0){let $=0;if(S){let z=!1;if(D!==null){let pe=D.texture.format;z=pe===_l||pe===vl||pe===gl}if(z){let pe=D.texture.type,be=pe===Wn||pe===os||pe===br||pe===Sr||pe===pl||pe===ml,Ce=de.getClearColor(),Ae=de.getClearAlpha(),Oe=Ce.r,He=Ce.g,Ue=Ce.b;be?(g[0]=Oe,g[1]=He,g[2]=Ue,g[3]=Ae,R.clearBufferuiv(R.COLOR,0,g)):(v[0]=Oe,v[1]=He,v[2]=Ue,v[3]=Ae,R.clearBufferiv(R.COLOR,0,v))}else $|=R.COLOR_BUFFER_BIT}O&&($|=R.DEPTH_BUFFER_BIT),Y&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",le,!1),de.dispose(),I.dispose(),G.dispose(),Te.dispose(),ft.dispose(),dt.dispose(),k.dispose(),oe.dispose(),Se.dispose(),Q.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Zt),Z.removeEventListener("sessionend",Vi),gn.stop()};function se(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=Qe.autoReset,O=ae.enabled,Y=ae.autoUpdate,$=ae.needsUpdate,z=ae.type;U(),Qe.autoReset=S,ae.enabled=O,ae.autoUpdate=Y,ae.needsUpdate=$,ae.type=z}function le(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ee(S){let O=S.target;O.removeEventListener("dispose",ee),ue(O)}function ue(S){Ie(S),Te.remove(S)}function Ie(S){let O=Te.get(S).programs;O!==void 0&&(O.forEach(function(Y){Q.releaseProgram(Y)}),S.isShaderMaterial&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,Y,$,z,pe){O===null&&(O=Me);let be=z.isMesh&&z.matrixWorld.determinant()<0,Ce=$n(S,O,Y,$,z);ye.setMaterial($,be);let Ae=Y.index,Oe=1;if($.wireframe===!0){if(Ae=_.getWireframeAttribute(Y),Ae===void 0)return;Oe=2}let He=Y.drawRange,Ue=Y.attributes.position,je=He.start*Oe,ct=(He.start+He.count)*Oe;pe!==null&&(je=Math.max(je,pe.start*Oe),ct=Math.min(ct,(pe.start+pe.count)*Oe)),Ae!==null?(je=Math.max(je,0),ct=Math.min(ct,Ae.count)):Ue!=null&&(je=Math.max(je,0),ct=Math.min(ct,Ue.count));let Et=ct-je;if(Et<0||Et===1/0)return;oe.setup(z,$,Ce,Y,Ae);let vt,pt=L;if(Ae!==null&&(vt=T.get(Ae),pt=F,pt.setIndex(vt)),z.isMesh)$.wireframe===!0?(ye.setLineWidth($.wireframeLinewidth*ut()),pt.setMode(R.LINES)):pt.setMode(R.TRIANGLES);else if(z.isLine){let Ne=$.linewidth;Ne===void 0&&(Ne=1),ye.setLineWidth(Ne*ut()),z.isLineSegments?pt.setMode(R.LINES):z.isLineLoop?pt.setMode(R.LINE_LOOP):pt.setMode(R.LINE_STRIP)}else z.isPoints?pt.setMode(R.POINTS):z.isSprite&&pt.setMode(R.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))pt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ne=z._multiDrawStarts,St=z._multiDrawCounts,it=z._multiDrawCount,vn=Ae?T.get(Ae).bytesPerElement:1,Xs=Te.get($).currentProgram.getUniforms();for(let _n=0;_n<it;_n++)Xs.setValue(R,"_gl_DrawID",_n),pt.render(Ne[_n]/vn,St[_n])}else if(z.isInstancedMesh)pt.renderInstances(je,Et,z.count);else if(Y.isInstancedBufferGeometry){let Ne=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,St=Math.min(Y.instanceCount,Ne);pt.renderInstances(je,Et,St)}else pt.render(je,Et)};function nt(S,O,Y){S.transparent===!0&&S.side===pn&&S.forceSinglePass===!1?(S.side=Xt,S.needsUpdate=!0,Xi(S,O,Y),S.side=sn,S.needsUpdate=!0,Xi(S,O,Y),S.side=pn):Xi(S,O,Y)}this.compile=function(S,O,Y=null){Y===null&&(Y=S),p=G.get(Y),p.init(O),b.push(p),Y.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),S!==Y&&S.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let $=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let be=0;be<pe.length;be++){let Ce=pe[be];nt(Ce,Y,z),$.add(Ce)}else nt(pe,Y,z),$.add(pe)}),p=b.pop(),$},this.compileAsync=function(S,O,Y=null){let $=this.compile(S,O,Y);return new Promise(z=>{function pe(){if($.forEach(function(be){Te.get(be).currentProgram.isReady()&&$.delete(be)}),$.size===0){z(S);return}setTimeout(pe,10)}_e.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ge=null;function Vt(S){Ge&&Ge(S)}function Zt(){gn.stop()}function Vi(){gn.start()}let gn=new pp;gn.setAnimationLoop(Vt),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(S){Ge=S,Z.setAnimationLoop(S),S===null?gn.stop():gn.start()},Z.addEventListener("sessionstart",Zt),Z.addEventListener("sessionend",Vi),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,O,D),p=G.get(S,b.length),p.init(O),b.push(p),re.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),tt.setFromProjectionMatrix(re,zn,O.reversedDepth),te=this.localClippingEnabled,Ye=H.init(this.clippingPlanes,te),m=I.get(S,w.length),m.init(),w.push(m),Z.enabled===!0&&Z.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&Hi(pe,O,-1/0,y.sortObjects)}Hi(S,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ce,fe),De=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,De&&de.addToRenderList(m,S),this.info.render.frame++,Ye===!0&&H.beginShadows();let Y=p.state.shadowsArray;ae.render(Y,S,O),Ye===!0&&H.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,z=m.transmissive;if(p.setupLights(),O.isArrayCamera){let pe=O.cameras;if(z.length>0)for(let be=0,Ce=pe.length;be<Ce;be++){let Ae=pe[be];ua($,z,S,Ae)}De&&de.render(S);for(let be=0,Ce=pe.length;be<Ce;be++){let Ae=pe[be];Gi(m,S,Ae,Ae.viewport)}}else z.length>0&&ua($,z,S,O),De&&de.render(S),Gi(m,S,O);D!==null&&A===0&&(Fe.updateMultisampleRenderTarget(D),Fe.updateRenderTargetMipmap(D)),S.isScene===!0&&S.onAfterRender(y,S,O),oe.resetDefaultState(),M=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],Ye===!0&&H.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Hi(S,O,Y,$){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||tt.intersectsSprite(S)){$&&Le.setFromMatrixPosition(S.matrixWorld).applyMatrix4(re);let be=k.update(S),Ce=S.material;Ce.visible&&m.push(S,be,Ce,Y,Le.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||tt.intersectsObject(S))){let be=k.update(S),Ce=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Le.copy(S.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Le.copy(be.boundingSphere.center)),Le.applyMatrix4(S.matrixWorld).applyMatrix4(re)),Array.isArray(Ce)){let Ae=be.groups;for(let Oe=0,He=Ae.length;Oe<He;Oe++){let Ue=Ae[Oe],je=Ce[Ue.materialIndex];je&&je.visible&&m.push(S,be,je,Y,Le.z,Ue)}}else Ce.visible&&m.push(S,be,Ce,Y,Le.z,null)}}let pe=S.children;for(let be=0,Ce=pe.length;be<Ce;be++)Hi(pe[be],O,Y,$)}function Gi(S,O,Y,$){let z=S.opaque,pe=S.transmissive,be=S.transparent;p.setupLightsView(Y),Ye===!0&&H.setGlobalState(y.clippingPlanes,Y),$&&ye.viewport(P.copy($)),z.length>0&&En(z,O,Y),pe.length>0&&En(pe,O,Y),be.length>0&&En(be,O,Y),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ua(S,O,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ei(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?Mr:Wn,minFilter:bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let pe=p.state.transmissionRenderTarget[$.id],be=$.viewport||P;pe.setSize(be.z*y.transmissionResolutionScale,be.w*y.transmissionResolutionScale);let Ce=y.getRenderTarget(),Ae=y.getActiveCubeFace(),Oe=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(W),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),De&&de.render(Y);let He=y.toneMapping;y.toneMapping=Pi;let Ue=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Ye===!0&&H.setGlobalState(y.clippingPlanes,$),En(S,Y,$),Fe.updateMultisampleRenderTarget(pe),Fe.updateRenderTargetMipmap(pe),_e.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ct=0,Et=O.length;ct<Et;ct++){let vt=O[ct],pt=vt.object,Ne=vt.geometry,St=vt.material,it=vt.group;if(St.side===pn&&pt.layers.test($.layers)){let vn=St.side;St.side=Xt,St.needsUpdate=!0,Wi(pt,Y,$,Ne,St,it),St.side=vn,St.needsUpdate=!0,je=!0}}je===!0&&(Fe.updateMultisampleRenderTarget(pe),Fe.updateRenderTargetMipmap(pe))}y.setRenderTarget(Ce,Ae,Oe),y.setClearColor(W,K),Ue!==void 0&&($.viewport=Ue),y.toneMapping=He}function En(S,O,Y){let $=O.isScene===!0?O.overrideMaterial:null;for(let z=0,pe=S.length;z<pe;z++){let be=S[z],Ce=be.object,Ae=be.geometry,Oe=be.group,He=be.material;He.allowOverride===!0&&$!==null&&(He=$),Ce.layers.test(Y.layers)&&Wi(Ce,O,Y,Ae,He,Oe)}}function Wi(S,O,Y,$,z,pe){S.onBeforeRender(y,O,Y,$,z,pe),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(y,O,Y,$,S,pe),z.transparent===!0&&z.side===pn&&z.forceSinglePass===!1?(z.side=Xt,z.needsUpdate=!0,y.renderBufferDirect(Y,O,$,z,S,pe),z.side=sn,z.needsUpdate=!0,y.renderBufferDirect(Y,O,$,z,S,pe),z.side=pn):y.renderBufferDirect(Y,O,$,z,S,pe),S.onAfterRender(y,O,Y,$,z,pe)}function Xi(S,O,Y){O.isScene!==!0&&(O=Me);let $=Te.get(S),z=p.state.lights,pe=p.state.shadowsArray,be=z.state.version,Ce=Q.getParameters(S,z.state,pe,O,Y),Ae=Q.getProgramCacheKey(Ce),Oe=$.programs;$.environment=S.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(S.isMeshStandardMaterial?dt:ft).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Oe===void 0&&(S.addEventListener("dispose",ee),Oe=new Map,$.programs=Oe);let He=Oe.get(Ae);if(He!==void 0){if($.currentProgram===He&&$.lightsStateVersion===be)return fa(S,Ce),He}else Ce.uniforms=Q.getUniforms(S),S.onBeforeCompile(Ce,y),He=Q.acquireProgram(Ce,Ae),Oe.set(Ae,He),$.uniforms=Ce.uniforms;let Ue=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ue.clippingPlanes=H.uniform),fa(S,Ce),$.needsLights=pg(S),$.lightsStateVersion=be,$.needsLights&&(Ue.ambientLightColor.value=z.state.ambient,Ue.lightProbe.value=z.state.probe,Ue.directionalLights.value=z.state.directional,Ue.directionalLightShadows.value=z.state.directionalShadow,Ue.spotLights.value=z.state.spot,Ue.spotLightShadows.value=z.state.spotShadow,Ue.rectAreaLights.value=z.state.rectArea,Ue.ltc_1.value=z.state.rectAreaLTC1,Ue.ltc_2.value=z.state.rectAreaLTC2,Ue.pointLights.value=z.state.point,Ue.pointLightShadows.value=z.state.pointShadow,Ue.hemisphereLights.value=z.state.hemi,Ue.directionalShadowMap.value=z.state.directionalShadowMap,Ue.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ue.spotShadowMap.value=z.state.spotShadowMap,Ue.spotLightMatrix.value=z.state.spotLightMatrix,Ue.spotLightMap.value=z.state.spotLightMap,Ue.pointShadowMap.value=z.state.pointShadowMap,Ue.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=He,$.uniformsList=null,He}function jr(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Cr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function fa(S,O){let Y=Te.get(S);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function $n(S,O,Y,$,z){O.isScene!==!0&&(O=Me),Fe.resetTextureUnits();let pe=O.fog,be=$.isMeshStandardMaterial?O.environment:null,Ce=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Gt,Ae=($.isMeshStandardMaterial?dt:ft).get($.envMap||be),Oe=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,He=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ue=!!Y.morphAttributes.position,je=!!Y.morphAttributes.normal,ct=!!Y.morphAttributes.color,Et=Pi;$.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Et=y.toneMapping);let vt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pt=vt!==void 0?vt.length:0,Ne=Te.get($),St=p.state.lights;if(Ye===!0&&(te===!0||S!==x)){let en=S===x&&$.id===M;H.setState($,S,en)}let it=!1;$.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==St.state.version||Ne.outputColorSpace!==Ce||z.isBatchedMesh&&Ne.batching===!1||!z.isBatchedMesh&&Ne.batching===!0||z.isBatchedMesh&&Ne.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ne.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ne.instancing===!1||!z.isInstancedMesh&&Ne.instancing===!0||z.isSkinnedMesh&&Ne.skinning===!1||!z.isSkinnedMesh&&Ne.skinning===!0||z.isInstancedMesh&&Ne.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ne.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ne.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ne.instancingMorph===!1&&z.morphTexture!==null||Ne.envMap!==Ae||$.fog===!0&&Ne.fog!==pe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==H.numPlanes||Ne.numIntersection!==H.numIntersection)||Ne.vertexAlphas!==Oe||Ne.vertexTangents!==He||Ne.morphTargets!==Ue||Ne.morphNormals!==je||Ne.morphColors!==ct||Ne.toneMapping!==Et||Ne.morphTargetsCount!==pt)&&(it=!0):(it=!0,Ne.__version=$.version);let vn=Ne.currentProgram;it===!0&&(vn=Xi($,O,z));let Xs=!1,_n=!1,Kr=!1,wt=vn.getUniforms(),An=Ne.uniforms;if(ye.useProgram(vn.program)&&(Xs=!0,_n=!0,Kr=!0),$.id!==M&&(M=$.id,_n=!0),Xs||x!==S){ye.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),wt.setValue(R,"projectionMatrix",S.projectionMatrix),wt.setValue(R,"viewMatrix",S.matrixWorldInverse);let cn=wt.map.cameraPosition;cn!==void 0&&cn.setValue(R,ve.setFromMatrixPosition(S.matrixWorld)),Re.logarithmicDepthBuffer&&wt.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&wt.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,_n=!0,Kr=!0)}if(z.isSkinnedMesh){wt.setOptional(R,z,"bindMatrix"),wt.setOptional(R,z,"bindMatrixInverse");let en=z.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),wt.setValue(R,"boneTexture",en.boneTexture,Fe))}z.isBatchedMesh&&(wt.setOptional(R,z,"batchingTexture"),wt.setValue(R,"batchingTexture",z._matricesTexture,Fe),wt.setOptional(R,z,"batchingIdTexture"),wt.setValue(R,"batchingIdTexture",z._indirectTexture,Fe),wt.setOptional(R,z,"batchingColorTexture"),z._colorsTexture!==null&&wt.setValue(R,"batchingColorTexture",z._colorsTexture,Fe));let Cn=Y.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&ie.update(z,Y,vn),(_n||Ne.receiveShadow!==z.receiveShadow)&&(Ne.receiveShadow=z.receiveShadow,wt.setValue(R,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(An.envMap.value=Ae,An.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(An.envMapIntensity.value=O.environmentIntensity),_n&&(wt.setValue(R,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&da(An,Kr),pe&&$.fog===!0&&he.refreshFogUniforms(An,pe),he.refreshMaterialUniforms(An,$,q,ne,p.state.transmissionRenderTarget[S.id]),Cr.upload(R,jr(Ne),An,Fe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Cr.upload(R,jr(Ne),An,Fe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&wt.setValue(R,"center",z.center),wt.setValue(R,"modelViewMatrix",z.modelViewMatrix),wt.setValue(R,"normalMatrix",z.normalMatrix),wt.setValue(R,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let en=$.uniformsGroups;for(let cn=0,gc=en.length;cn<gc;cn++){let ps=en[cn];Se.update(ps,vn),Se.bind(ps,vn)}}return vn}function da(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function pg(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(S,O,Y){let $=Te.get(S);$.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Te.get(S.texture).__webglTexture=O,Te.get(S.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let Y=Te.get(S);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0};let mg=R.createFramebuffer();this.setRenderTarget=function(S,O=0,Y=0){D=S,C=O,A=Y;let $=!0,z=null,pe=!1,be=!1;if(S){let Ae=Te.get(S);if(Ae.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(Ae.__webglFramebuffer===void 0)Fe.setupRenderTarget(S);else if(Ae.__hasExternalTextures)Fe.rebindTextures(S,Te.get(S.texture).__webglTexture,Te.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ue=S.depthTexture;if(Ae.__boundDepthTexture!==Ue){if(Ue!==null&&Te.has(Ue)&&(S.width!==Ue.image.width||S.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(S)}}let Oe=S.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(be=!0);let He=Te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(He[O])?z=He[O][Y]:z=He[O],pe=!0):S.samples>0&&Fe.useMultisampledRTT(S)===!1?z=Te.get(S).__webglMultisampledFramebuffer:Array.isArray(He)?z=He[Y]:z=He,P.copy(S.viewport),B.copy(S.scissor),V=S.scissorTest}else P.copy(we).multiplyScalar(q).floor(),B.copy(Ve).multiplyScalar(q).floor(),V=We;if(Y!==0&&(z=mg),ye.bindFramebuffer(R.FRAMEBUFFER,z)&&$&&ye.drawBuffers(S,z),ye.viewport(P),ye.scissor(B),ye.setScissorTest(V),pe){let Ae=Te.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ae.__webglTexture,Y)}else if(be){let Ae=O;for(let Oe=0;Oe<S.textures.length;Oe++){let He=Te.get(S.textures[Oe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Oe,He.__webglTexture,Y,Ae)}}else if(S!==null&&Y!==0){let Ae=Te.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ae.__webglTexture,Y)}M=-1},this.readRenderTargetPixels=function(S,O,Y,$,z,pe,be,Ce=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae){ye.bindFramebuffer(R.FRAMEBUFFER,Ae);try{let Oe=S.textures[Ce],He=Oe.format,Ue=Oe.type;if(!Re.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-$&&Y>=0&&Y<=S.height-z&&(S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ce),R.readPixels(O,Y,$,z,J.convert(He),J.convert(Ue),pe))}finally{let Oe=D!==null?Te.get(D).__webglFramebuffer:null;ye.bindFramebuffer(R.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(S,O,Y,$,z,pe,be,Ce=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae)if(O>=0&&O<=S.width-$&&Y>=0&&Y<=S.height-z){ye.bindFramebuffer(R.FRAMEBUFFER,Ae);let Oe=S.textures[Ce],He=Oe.format,Ue=Oe.type;if(!Re.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,je),R.bufferData(R.PIXEL_PACK_BUFFER,pe.byteLength,R.STREAM_READ),S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ce),R.readPixels(O,Y,$,z,J.convert(He),J.convert(Ue),0);let ct=D!==null?Te.get(D).__webglFramebuffer:null;ye.bindFramebuffer(R.FRAMEBUFFER,ct);let Et=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await kd(R,Et,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,je),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,pe),R.deleteBuffer(je),R.deleteSync(Et),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,Y=0){let $=Math.pow(2,-Y),z=Math.floor(S.image.width*$),pe=Math.floor(S.image.height*$),be=O!==null?O.x:0,Ce=O!==null?O.y:0;Fe.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,Y,0,0,be,Ce,z,pe),ye.unbindTexture()};let gg=R.createFramebuffer(),vg=R.createFramebuffer();this.copyTextureToTexture=function(S,O,Y=null,$=null,z=0,pe=null){pe===null&&(z!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=z,z=0):pe=0);let be,Ce,Ae,Oe,He,Ue,je,ct,Et,vt=S.isCompressedTexture?S.mipmaps[pe]:S.image;if(Y!==null)be=Y.max.x-Y.min.x,Ce=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,Oe=Y.min.x,He=Y.min.y,Ue=Y.isBox3?Y.min.z:0;else{let Cn=Math.pow(2,-z);be=Math.floor(vt.width*Cn),Ce=Math.floor(vt.height*Cn),S.isDataArrayTexture?Ae=vt.depth:S.isData3DTexture?Ae=Math.floor(vt.depth*Cn):Ae=1,Oe=0,He=0,Ue=0}$!==null?(je=$.x,ct=$.y,Et=$.z):(je=0,ct=0,Et=0);let pt=J.convert(O.format),Ne=J.convert(O.type),St;O.isData3DTexture?(Fe.setTexture3D(O,0),St=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Fe.setTexture2DArray(O,0),St=R.TEXTURE_2D_ARRAY):(Fe.setTexture2D(O,0),St=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);let it=R.getParameter(R.UNPACK_ROW_LENGTH),vn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Xs=R.getParameter(R.UNPACK_SKIP_PIXELS),_n=R.getParameter(R.UNPACK_SKIP_ROWS),Kr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,vt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Oe),R.pixelStorei(R.UNPACK_SKIP_ROWS,He),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ue);let wt=S.isDataArrayTexture||S.isData3DTexture,An=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let Cn=Te.get(S),en=Te.get(O),cn=Te.get(Cn.__renderTarget),gc=Te.get(en.__renderTarget);ye.bindFramebuffer(R.READ_FRAMEBUFFER,cn.__webglFramebuffer),ye.bindFramebuffer(R.DRAW_FRAMEBUFFER,gc.__webglFramebuffer);for(let ps=0;ps<Ae;ps++)wt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.get(S).__webglTexture,z,Ue+ps),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.get(O).__webglTexture,pe,Et+ps)),R.blitFramebuffer(Oe,He,be,Ce,je,ct,be,Ce,R.DEPTH_BUFFER_BIT,R.NEAREST);ye.bindFramebuffer(R.READ_FRAMEBUFFER,null),ye.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||Te.has(S)){let Cn=Te.get(S),en=Te.get(O);ye.bindFramebuffer(R.READ_FRAMEBUFFER,gg),ye.bindFramebuffer(R.DRAW_FRAMEBUFFER,vg);for(let cn=0;cn<Ae;cn++)wt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Cn.__webglTexture,z,Ue+cn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Cn.__webglTexture,z),An?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,en.__webglTexture,pe,Et+cn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,en.__webglTexture,pe),z!==0?R.blitFramebuffer(Oe,He,be,Ce,je,ct,be,Ce,R.COLOR_BUFFER_BIT,R.NEAREST):An?R.copyTexSubImage3D(St,pe,je,ct,Et+cn,Oe,He,be,Ce):R.copyTexSubImage2D(St,pe,je,ct,Oe,He,be,Ce);ye.bindFramebuffer(R.READ_FRAMEBUFFER,null),ye.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else An?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(St,pe,je,ct,Et,be,Ce,Ae,pt,Ne,vt.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(St,pe,je,ct,Et,be,Ce,Ae,pt,vt.data):R.texSubImage3D(St,pe,je,ct,Et,be,Ce,Ae,pt,Ne,vt):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,pe,je,ct,be,Ce,pt,Ne,vt.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,pe,je,ct,vt.width,vt.height,pt,vt.data):R.texSubImage2D(R.TEXTURE_2D,pe,je,ct,be,Ce,pt,Ne,vt);R.pixelStorei(R.UNPACK_ROW_LENGTH,it),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Xs),R.pixelStorei(R.UNPACK_SKIP_ROWS,_n),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Kr),pe===0&&O.generateMipmaps&&R.generateMipmap(St),ye.unbindTexture()},this.initRenderTarget=function(S){Te.get(S).__webglFramebuffer===void 0&&Fe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Fe.setTextureCube(S,0):S.isData3DTexture?Fe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Fe.setTexture2DArray(S,0):Fe.setTexture2D(S,0),ye.unbindTexture()},this.resetState=function(){C=0,A=0,D=null,ye.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var Y1=[[19.371,20.493,.15,2.135,.062556,.005737],[28.171,29.275,.19,1.9475,.035161,.005153],[36.91,37.991,.15,1.8975,.015915,.005188],[44.738,45.746,.1,1.851,.037843,.00473]],Xo={60:"postlit_red60",63:"cedar_wood63",64:"timber_wood64",65:"edge_wood65"},Z1=new Set(Object.values(Xo)),xp=new WeakSet;function Ql(i,e){let t=typeof e=="number"?Xo[e]:e?.name;if(!Z1.has(t)||xp.has(i))return;let n=t===Xo[60];i.boundingBox||i.computeBoundingBox();let{min:s,max:r}=i.boundingBox;if(!n&&(r.x<1.18||r.x>1.8||Math.abs(s.x+r.x)>.001)){t===Xo[64]&&yp(i);return}let o=Y1.find(([v])=>s.y<v+.1&&r.y>v-.2);if(!o)return;xp.add(i);let[a,l,c,u,h,f]=o,d=l>40?8:9,g=i.attributes.position;for(let v=0;v<g.count;v++){let m=g.getX(v),p=g.getY(v);if(n){let w=Math.round(m/u)*u,b=m-w;if(Math.abs(w)>u)continue;Math.abs(Math.abs(b)-.0695)<1e-4?g.setX(v,w+Math.sign(b)*.095):Math.abs(Math.abs(b)-.05742)<1e-4&&g.setX(v,w+Math.sign(b)*.067)}else{if(p<a-.24||p>=l-.004)continue;let w=Math.max(0,Math.round(d*(p-a)/(l-a))),b=c*(1-w/d);g.setXYZ(v,m*(1-f*b),p+b,g.getZ(v)-h*b)}}t===Xo[64]&&yp(i),i.computeBoundingBox(),i.computeBoundingSphere()}function yp(i){let e=i.attributes.position,t=new Set;for(let r=0;r<e.count;r++)t.add(Math.round(e.getY(r)*1e3));let n=[...t].sort((r,o)=>r-o),s=new Float32Array(e.count*2);if(n.length===6)for(let r=0;r<e.count;r++){let o=Math.round(1e3*e.getY(r)),a=n.indexOf(o)&-2;s[r*2]=(o-n[a])*.001,s[r*2+1]=(n[a+1]-o)*.001}else s.fill(1);i.setAttribute("reveal",new _t(s,2))}function bp(i){i.name==="timber_wood64"&&(i.customProgramCacheKey=()=>"screen-inset",i.onBeforeCompile=e=>{let t=`varying vec2 vReveal;
`;e.vertexShader=`attribute vec2 reveal;
`+t+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vReveal=reveal;`),e.fragmentShader=t+e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float shade=mix(.39,1.,smoothstep(.002,.039,vReveal.y));
      shade*=mix(.73,1.,smoothstep(.001,.016,vReveal.x));
      diffuseColor.rgb*=shade*vec3(1.18,1.03,.94);
    `)})}var $1=[[[12.696,12.076,-.182],[13.65,11.618,-.016],[14.695,11.156,.165],[15.621,10.826,.157],[16.416,10.592,.11],[16.96,10.454,.075],[17.315,10.371,.051],[18.06,10.211,.015],[18.577,10.109,0],[19.019,10.026,0]],[[12.306,15.936,.155],[13.09,15.585,.233],[13.867,15.283,.218],[14.407,15.107,.208],[14.762,15.003,.16],[15.512,14.804,.061],[16.034,14.677,0],[16.481,14.573,0]],[[11.779,24.661,.248],[12.132,24.487,.262],[12.907,24.138,.218],[13.534,23.911,.128],[13.824,23.818,.067],[14.605,23.596,0],[15.7,23.321,0]],[[11.233,33.171,.422],[12.014,32.819,.289],[12.668,32.569,.154],[12.91,32.487,.132],[13.675,32.25,.056],[14.307,32.071,0],[14.795,31.938,0]],[[10.642,41.496,.318],[11.17,41.238,.187],[11.558,41.077,.078],[12.059,40.897,.041],[12.811,40.669,.018],[13.185,40.569,0],[13.636,40.454,0]]],zh={44:"ridge_lime44",45:"course",47:"cap2_ceramic47"},j1=new Set(Object.values(zh)),Mp=new WeakSet,ec=Math.sin(Math.PI/8),tc=Math.cos(Math.PI/8);function kh(i,e,t,n,s){i&&i.setXY(e,(t+n)/1.32,.08-s/.335)}function Sp(i,e){let t=typeof e=="number"?zh[e]:e?.name;if(!j1.has(t)||Mp.has(i))return;i.boundingBox||i.computeBoundingBox();let{min:n,max:s}=i.boundingBox,r=$1.find(([[,h]])=>n.y<=h+.3&&s.y>=h+.17);if(!r)return;Mp.add(i);let{position:o,normal:a,tangent:l,uv:c}=i.attributes,u=r.length-1;for(let h=0;h<o.count;h++){let f=o.getX(h),d=o.getY(h),g=o.getZ(h),v=f*ec+g*tc,m=f*tc-g*ec;if(t===zh[44]&&(Math.abs(m)<.001||Math.abs(m)>.151)||v<r[0][0]-.001||v>r[u][0]+.001)continue;let p=1;for(;p<u&&v>r[p][0]+.001;)p++;let[w,b,y]=r[p-1],[E,C,A]=r[p],D=Math.min(1,Math.max(0,(v-w)/(E-w))),M=d-b-(C-b)*D,x=y+(A-y)*D;if(t==="course"&&kh(c,h,v,m,M+(M>.14?x:0)),M<=.14||Math.abs(x)<1e-4)continue;o.setY(h,d+x);let P=(y-A)/(E-w);if(a){let B=a.getY(h),V=a.getX(h)+P*ec*B,W=a.getZ(h)+P*tc*B,K=1/(Math.hypot(V,B,W)||1);a.setXYZ(h,V*K,B*K,W*K)}if(l){let B=l.getX(h),V=l.getZ(h),W=l.getY(h)-P*(ec*B+tc*V),K=1/(Math.hypot(B,W,V)||1);l.setXYZ(h,B*K,W*K,V*K)}}i.computeBoundingBox(),i.computeBoundingSphere()}function K1(){let i=new Uint8Array(65536),e=17343;for(let n=0;n<i.length;n++)e=Math.imul(1664525,e)+1013904223>>>0,i[n]=e>>>24;let t=new Ts(i,256,256,as);return t.wrapS=t.wrapT=Jn,t.magFilter=Lt,t.minFilter=bn,t.generateMipmaps=!0,t.needsUpdate=!0,{value:t}}var J1=K1(),wp=`varying vec3 vLocalPoint;
varying vec3 vTowerPoint;
`;function qt(i){i.uniforms.firingField=J1,i.vertexShader=wp+i.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vLocalPoint=position;
    // Avoid gl_InstanceID. Visibility compacts the eight rotations on every
    // orbit. Use the actual orientation and omit exploded-view translations.
    vec3 physical=position;
    #ifdef USE_INSTANCING
      physical=mat3(instanceMatrix)*physical;
    #endif
    vTowerPoint=mat3(modelMatrix)*physical;
  `),i.fragmentShader=wp+`
    uniform sampler2D firingField;
    float stain(vec2 p){return texture2D(firingField,(p+.5)/256.).r-.5;}
    float mottling(vec2 p){
      mat2 shift=mat2(1.68,1.27,-1.27,1.68);
      return stain(p)+.61*stain(shift*p+18.)+.31*stain(shift*shift*p+43.);
    }
  `+i.fragmentShader}function Ep(i){i.userData.surface==="alloy"&&(i.metalnessMap=i.roughnessMap=null,i.roughness=.71,i.metalness*=.8,i.name!=="black"&&(i.customProgramCacheKey=()=>"spire-iron",i.onBeforeCompile=e=>{qt(e),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`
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
    `)}))}var Ir=new WeakSet,Ap={34:"tile",36:"ridge",39:"cap",40:"cap2",44:"ridge_lime44",45:"course",46:"trim_lime46",47:"cap2_ceramic47"},Q1=new Set(Object.values(Ap)),ey=new Set(["stone_rock6","black","ridge"]),nc=[[1.442,53.68,-.054],[3.814,52.018,-.041],[6.129,50.644,0],[8.288,49.573,.058],[9.697,48.967,.066],[10.443,48.679,.056],[11.198,48.457,0],[12.653,48.153,0]];function ty(i,e,t,n,s,r,o){let a=.38268343,l=.92387953,c=i.getX(s),u=i.getY(s),h=i.getZ(s),f=c*a+h*l,d=c*l-h*a,g=1;for(;g<nc.length-1&&f>nc[g][0];)g++;let[v,m,p]=nc[g-1],[w,b,y]=nc[g],E=(f-v)/(w-v),C=u>m+(b-m)*E+.23;r==="course"&&kh(n,s,f,d,u-m-(b-m)*E-.086);let A=r==="ridge_lime44"&&!C,D=A?1:r==="trim_lime46"?.87:r==="ridge_lime44"?.86:.92,M=!A&&f>11.199?.18:0,x=M*(f-11.198),P=Math.max(0,3.524-f*l),B=(C?p+(y-p)*E:0)-o*P+.205*x,V=(C?(y-p)/(w-v):0)+(P>0?o*l:0)+.205*M;if(i.setXYZ(s,a*(f-x)+l*d*D,u+B,l*(f-x)-a*d*D),e){let W=e.getX(s),K=e.getY(s),X=e.getZ(s),ne=(W*a+X*l-K*V)/(1-M),q=(W*l-X*a)/D,ce=Math.hypot(ne,K,q)||1;e.setXYZ(s,(ne*a+q*l)/ce,K/ce,(ne*l-q*a)/ce)}if(t){let W=t.getX(s),K=t.getY(s),X=t.getZ(s),ne=W*a+X*l,q=(W*l-X*a)*D,ce=K+V*ne,fe=ne*(1-M),we=Math.hypot(fe,ce,q)||1;t.setXYZ(s,(fe*a+q*l)/we,ce/we,(fe*l-q*a)/we)}}var ny=[56.75,56.99,57.246,57.52,57.75,57.985,58.234,58.454].map(i=>{let e=(i-56.605)/2.053;return{y:i,dr:.085*16*e*e*(1-e)*(1-e),slope:.085*32*e*(1-e)*(1-2*e)/2.053}});function Tp(i,e){if(Ir.has(i))return;i.boundingBox||i.computeBoundingBox();let{min:t,max:n}=i.boundingBox;if(t.y<56.5||t.y>56.7||n.y<58.5)return;Ir.add(i);let{position:s,normal:r}=i.attributes;for(let o=0;o<s.count;o++){let a=s.getY(o);if(a<56.72||a>58.48)continue;let l=ny.find(v=>Math.abs(a-v.y)<.022);if(!l)continue;let c=s.getX(o),u=s.getZ(o),h=Math.hypot(c,u),f=e?Math.round(Math.atan2(u,c)*8/Math.PI)*Math.PI/8:0,d=e?Math.cos(f):c/h,g=e?Math.sin(f):u/h;if(s.setXYZ(o,c+d*l.dr,a,u+g*l.dr),r){let v=d*r.getX(o)+g*r.getZ(o),m=(d*r.getZ(o)-g*r.getX(o))*(e?1:h/(h+l.dr)),p=r.getY(o)-l.slope*v,w=Math.hypot(v,m,p)||1;r.setXYZ(o,(d*v-g*m)/w,p/w,(g*v+d*m)/w)}}i.computeBoundingBox(),i.computeBoundingSphere()}function Vh(i,e){if(e===52||e?.name==="iron")return Tp(i,!1);if(e===54||e?.name==="bronze")return Tp(i,!0);Sp(i,e);let t=typeof e=="number"?Ap[e]:e?.name;if(!Q1.has(t)||Ir.has(i)||(i.boundingBox||i.computeBoundingBox(),i.boundingBox.max.y<53.6||i.boundingBox.min.y>53.4))return;Ir.add(i);let{position:n,normal:s,tangent:r}=i.attributes,o=.193/(3.524-1.332),a=t==="ridge_lime44"||t==="course"||t==="trim_lime46"||t==="cap2_ceramic47",l=t==="cap"||t==="cap2";for(let c=0;c<n.count;c++){if(a){ty(n,s,r,i.attributes.uv,c,t,o);continue}let u=3.524-n.getZ(c);if(u<=0||n.getY(c)<52.01||t==="ridge"&&n.getY(c)<53.4)continue;let h=o+(l?.085/(3.524-2.45):0);if(n.setY(c,n.getY(c)-h*u),s){let f=s.getX(c),d=s.getY(c),g=s.getZ(c)-h*d,v=Math.hypot(f,d,g)||1;s.setXYZ(c,f/v,d/v,g/v)}if(r){let f=r.getX(c),d=r.getZ(c),g=r.getY(c)+h*d,v=Math.hypot(f,g,d)||1;r.setXYZ(c,f/v,g/v,d/v)}}i.computeBoundingBox(),i.computeBoundingSphere()}function iy(i,e){let{position:t,color:n,normal:s}=i.attributes;i.boundingBox||i.computeBoundingBox();let{min:r,max:o}=i.boundingBox;if(r.y<53.16||o.y>54.35||o.y<54.17||Ir.has(i))return;Ir.add(i);let a=Math.SQRT1_2;for(let l=0;l<t.count;l++){let c=(t.getX(l)+t.getZ(l))*a,u=t.getY(l),h=(t.getZ(l)-t.getX(l))*a,f=Math.abs(c),d=1;e==="stone_rock6"?(d=u>54.24?.53:u<53.3?.76:1,h>1.1&&f<.23&&(c*=1.32,(Math.abs(s.getX(l)+s.getZ(l))*a>.8||Math.abs(s.getY(l))>.9)&&(d=h>1.29?.215:.052)),h>1.1&&Math.abs(u-54.18)<.005&&(u=54.212),h>1.1&&Math.abs(u-53.57)<.005&&(u=53.478)):e==="ridge"?h>1.28&&f<.35?(c+=Math.sign(c)*.069,u+=u<53.7?-.114:u>54.25?0:.032,d=Math.abs(s.getX(l)+s.getZ(l))*a>.9?.23:.83):d=.73:(c*=1.32,u+=u<53.7?-.094:.032,d=.25),t.setXYZ(l,(c-h)*a,u,(c+h)*a),n&&n.setXYZ(l,n.getX(l)*d,n.getY(l)*d*.969,n.getZ(l)*d*.917)}i.computeBoundingBox(),i.computeBoundingSphere()}function Cp(i,e){Vh(i,e),ey.has(e.name)&&iy(i,e.name)}var Rp=new WeakSet,Ip={26:"timber",31:"timber_wood31",32:"cedar_wood32",133:"puzuoUnder"},sy=new Set(Object.values(Ip)),ai=Math.cos(Math.PI/8),li=Math.sin(Math.PI/8),qo=6.205955,Yo=14.9825,bt=(i,e)=>Math.abs(i-e)<.001;function ry(i){let e=i.attributes.position,t=i.index.array,n=new Uint32Array(e.count),s=new Map,r=new Map;function o(a){for(;a!==n[a];)a=n[a]=n[n[a]];return a}for(let a=0;a<e.count;a++){let l=Math.round(e.getX(a)*1e4)+131072*(Math.round(e.getY(a)*1e4)+131072*Math.round(e.getZ(a)*1e4));n[a]=s.get(l)??a,s.set(l,a)}for(let a=0;a<t.length;a+=3){let l=o(t[a]);n[o(t[a+1])]=l,n[o(t[a+2])]=l}for(let a=0;a<e.count;a++){let l=o(a);r.has(l)||r.set(l,{ids:[],lo:1/0,hi:-1/0,u:0});let c=r.get(l);c.ids.push(a),c.lo=Math.min(c.lo,e.getY(a)),c.hi=Math.max(c.hi,e.getY(a)),c.u+=ai*(e.getX(a)-qo)-li*(e.getZ(a)-Yo)}return r.values()}function Hh(i,e,t,n,s,r){let o=Math.hypot(e,t),a=Math.hypot(s,r)/o,l=e/o,c=t/o,u=s/o,h=r/o,f=u*l+h*c/a,d=u*c-h*l/a,g=h*l-u*c/a,v=h*c+u*l/a;return[f,d,g,v,-d*i,n-v*i]}var oy=Hh(.583,.695,-.345,.193,.96,.082),ay=Hh(1.031,1.158,-.575,-.121,1.16,.121),ly=Hh(1.031,1.518,-.721,.083,1.47,.17),cy=[1,0,-.377,1,0,0],Pp=[1,0,0,1,0,-.38],Lp=[1,0,0,1,0,-.097],hy=[1,0,-.104,1,0,-.058],uy=[1,0,-.192,1,0,0],Dp=[2.08,.98,-.32,.68,.704-2.08*.6025-.98*.284,.139+.32*.6025-.68*.284,.72];function Up({position:i,normal:e,tangent:t},n,s,[r,o,a,l,c,u,h=1]){let f=s*(ai*(i.getX(n)-qo)-li*(i.getZ(n)-Yo)),d=li*(i.getX(n)-qo)+ai*(i.getZ(n)-Yo),g=s*(r*f+o*d+c),v=a*f+l*d+u;i.setXYZ(n,qo+ai*g+li*v,8.493+(i.getY(n)-8.493)*h,Yo-li*g+ai*v);function m(p,w,b,y,E,C){let A=s*(ai*p.getX(n)-li*p.getZ(n)),D=li*p.getX(n)+ai*p.getZ(n),M=s*(w*A+b*D),x=y*A+E*D,P=C*p.getY(n),B=Math.hypot(M,P,x)||1;p.setXYZ(n,(ai*M+li*x)/B,P/B,(ai*x-li*M)/B)}e&&m(e,l,-a,-o,r,(r*l-o*a)/h),t&&m(t,r,o,a,l,h)}function fy(i,e){for(let{ids:t,lo:n,hi:s,u:r}of ry(i)){let o;if(e?(bt(n,8.235)&&bt(s,8.495)&&Math.abs(r/t.length)>.2&&(o=uy),bt(n,8.714)&&bt(s,8.961)&&(o=ly),bt(n,8.798)&&bt(s,9.058)&&(o=cy),bt(n,9.057)&&bt(s,9.386)&&(o=hy)):(bt(n,8.239)&&bt(s,8.494)&&(o=oy),bt(n,8.708)&&bt(s,8.963)&&(o=ay),(bt(n,8.493)||bt(n,8.794))&&(o=Dp),(bt(n,9.056)||bt(n,9.357))&&(o=Pp),(bt(n,8.959)||bt(n,9.066))&&Math.abs(r/t.length)>1.2&&(o=Lp)),o)for(let a of t)Up(i.attributes,a,Math.sign(r),o)}}function ic(i,e){let t=typeof e=="number"?Ip[e]:e?.name;if(!sy.has(t)||Rp.has(i))return;Rp.add(i),i.boundingBox||i.computeBoundingBox();let{min:n,max:s}=i.boundingBox,r=i.attributes.position;if(!(s.z<14.7||n.y>8.43||n.y<8)){if(t==="timber"){if(!bt(n.y,8.426))return;for(let o=0;o<r.count;o++)bt(r.getY(o),8.426)&&r.getZ(o)>14.87&&r.getZ(o)<15.065&&r.setY(o,8.536)}else if(t==="puzuoUnder")for(let o=0;o<r.count;o++){let a=ai*(r.getX(o)-qo)-li*(r.getZ(o)-Yo),l=Math.abs(a),c=r.getY(o),u=bt(c,8.493)&&l>.46&&l<.74?Dp:bt(c,8.959)&&l>1.28&&l<1.57?Lp:bt(c,9.056)&&l>.93&&l<1.2?Pp:null;u&&Up(i.attributes,o,Math.sign(a),u)}else if(n.x>4&&n.z>14.1&&s.y<9.7)fy(i,t==="cedar_wood32");else if(t==="timber_wood31"&&bt(n.y,8.012)&&n.z>14.7)for(let o=0;o<r.count;o++)Math.abs(r.getZ(o)-15.068)<2e-4&&r.getY(o)<8.84&&r.setZ(o,15.095);else return;i.computeBoundingBox(),i.computeBoundingSphere()}}var Gh={value:0},Wh={value:0};function dy(i){let e=[],t=[];for(let[r,o,a]of[[18.36,20.77,10.72],[27.12,29.55,10.34],[35.86,38.26,9.9],[43.68,46.01,9.28]]){let l=e.length/3;for(let c=0;c<8;c++){let u=(c-.5)*Math.PI/4,h=a*Math.sin(u)/Math.cos(Math.PI/8),f=a*Math.cos(u)/Math.cos(Math.PI/8);e.push(h,r,f,h,o,f);let d=l+2*c,g=l+2*((c+1)%8);t.push(d,g,g+1,d,g+1,d+1)}}let n=new Wt;n.setAttribute("position",new nn(e,3)),n.setIndex(t);let s=new At(n,new an({color:1774609,side:Xt,transparent:!0,depthWrite:!1}));return s.visible=!1,i.add(s),s}function Np(i){let e=i&&dy(i),t=new Map,n=-1;function s(o){if(t.has(o))return;let a=/^(坐像|双耳|莲座)/.test(o.name);if(!a&&!/^photo_(inside_|inner_|gate_)/.test(o.name))return;let l=/^photo_(gate_|inside_passage|inner_return)/.test(o.name);t.set(o,{original:o.color.clone(),gain:l?.23:a?.053:.09}),n=-1}function r(o,a,l,c=!1){let u=o.position,h=Math.hypot(u.x,u.z),f=a?0:Dt.smoothstep(h,11,22);if(e&&(e.visible=!a&&!c&&h>10,e.material.opacity=.935*Dt.smoothstep(h,10,13)),Wh.value=l?1:0,Gh.value=f,f!==n){n=f;for(let[d,{original:g,gain:v}]of t)d.color.copy(g).multiplyScalar(Dt.lerp(1,v,f))}}return{register:s,expose:r}}var Di={diameterMm:[174,170,162,161,161,173],cornerDiameterMm:[176,172,174,165,164,173],counts:{S:[51,42,42,37,36,30],SE:[51,43,39,38,35,29],E:[50,41,40,38,36,34],NE:[47,45,41,39,36,34],N:[48,42,40,40,37,36],NW:[49,42,40,38,35,31],W:[50,42,40,39,36,29],SW:[51,42,42,38,36,30]},diameters:{NW:[165,165,162,150,150,155],NE:[164,152,166,168,169,170],SW:[162,173,166,170,163,180]},shoulders:{NW:[null,null,null,[-44,-96,60,81],[-70,-94,33,48],[-80,-113,42,84]],NE:[[-12,-54,-32,-78],[-16,-59,-33,-62],[-49,-95,-30,-86],[-26,-71,-32,-78],[-33,-54,-9,-42],[6,-29,-41,-91]],SW:[[-11,-28,-6,-21],[20,-23,22,-21],[-17,-47,-33,-67],[-9,-42,39,3],[-33,-72,-32,-78],[43,1,44,3]]},eaveRadiusMm:[17785,15475,14590,13775,12995,12340],recess:{sector:"NW",level:4,ordinal:9}};var{counts:my,diameterMm:gy,cornerDiameterMm:vy,diameters:_y,shoulders:Fp}=Di,Xh=["S","SE","E","NE","N","NW","W","SW"],xy=Xh.flatMap(i=>my[i]),yy=Xh.flatMap(i=>_y[i]??gy),by=Xh.map((i,e)=>Fp[i]?`
    if(side==${e}) {
      const vec4 shift[6]=vec4[6](${Fp[i].map(t=>t?"vec4("+t.map(n=>n.toFixed(1)).join(",")+")":"vec4(0.)").join(",")});
      vec4 d=shift[level];
      offsets=p.x<0.?d.xy:d.zw;
    }`:"").join(""),Op=i=>i.map(e=>(e*5e-4).toFixed(5)).join(","),qh=`
  const int ordinary[48]=int[48](${xy.join(",")});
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
    float count=float(ordinary[side*6+level]+1);
    float pitch=.82842712*(p.z-frontOffset)/count;
    float grid=p.x/pitch;
    float along=max(.5*count-1.-abs(grid),0.);
    vec2 offsets=vec2(0.);
    ${by}
    float shoulder=mix(offsets.x,offsets.y,min(along,1.));
    shoulder-=.21*(offsets.x-offsets.y)*smoothstep(1.,2.,along);
    float offset=shoulder*(1.-smoothstep(1.,7.5,along));
    float bay=grid+sign(grid)*offset*.001/pitch+.5*mod(count,2.);
    float fade=1.-smoothstep(.16,.54,fwidth(bay));
    float gap=abs(fract(bay+.5)-.5);
    return fade*(smoothstep(.18,.45,gap)-.28);
  }
`;function Bp(i){if(!i.map||!i.vertexColors)return;let e=["trim","cap2_ceramic42","eave"].indexOf(i.name);e<0||(i.customProgramCacheKey=()=>"ceramic-lip",i.onBeforeCompile=t=>{qt(t),t.uniforms.lipPart={value:e};let n=`varying float vFacing;
`;t.vertexShader=n+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vFacing=normal.z;
    `),t.fragmentShader=n+qh+`uniform int lipPart;
`+t.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 section=vLocalPoint.xy;
      vec2 turn=vTowerPoint.xz*.46;
      vec2 sampleAt=section*vec2(2.7,4.8)+turn;
      float wash=stain(sampleAt)+.45*stain(sampleAt*4.1);
      float fleck=stain(sampleAt*18.);
      if(lipPart==0){
        // Recover the stamp centre in each quadrant of the 2x2 atlas.
        const float rowR[48]=float[48](${Op(yy)});
        const float hipR[6]=float[6](${Op(vy)});
        int level=eaveLevel(section.y);
        // The worn facing is in the space between the four regular seals.
        bool inset=length(vMapUv-.5)<.108;
        bool hip=!inset && vMapUv.x<.5 && vMapUv.y>.5;
        float r=hip?hipR[level]:rowR[eaveSide(vLocalPoint,vTowerPoint.xz)*6+level];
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
    `)})}var Yh=[[8.5,7.1,11.97,11.15,18.55],[7.84,11.75,16.1,10.11,16.26],[6.75,16.29,18.65,10.06,13.48],[7.5,20.38,24.78,9.62,15.53],[6.64,25.1,27.42,9.55,13.05],[7.1,29.1,33.2,9.27,14.59],[6.3,33.84,36.2,9.03,12.47],[6.78,37.83,41.55,8.87,13.8],[5.8,41.96,44.05,8.5,11.55],[6.33,45.6,49.84,8.31,13.06]];var Zh=144,$h=40,jh=56;function Vp(i,e,t,n){let s=new ur(i,e,t,n);return s.format=as,s.minFilter=s.magFilter=Lt,s.needsUpdate=!0,s}var Hp={value:0};function Gp(i){Hp.value=i}var Kh={value:Vp(new Uint8Array([117]),1,1,1)};async function Wp(i){try{let e=await i("assets/timber-light.bin.gz?v=shelter35");if(e.byteLength!==Zh*$h*jh*10)throw Error("Invalid light volume");let t=Kh.value;Kh.value=Vp(new Uint8Array(e),Zh,$h*5,jh*2),t.dispose()}catch{}}var Sy=Yh.map(([i,e,t,n,s],r)=>`if(p.y>=${e.toFixed(3)} && p.y<=${t.toFixed(3)}) {
    box = vec4(${e.toFixed(3)},${t.toFixed(3)},${n.toFixed(3)},${s.toFixed(3)});
    // The porch roof meets the first eave inside the lower padding.
    startY = ${Math.max(e,Yh[r-1]?.[2]??e).toFixed(3)};
    halfWidth = ${i.toFixed(3)};
    cell = vec2(${r%5}.,${Math.floor(r/5)}.);
  }`).join("else "),zp=`varying vec3 vTimberPoint;
varying vec3 vTimberNormal;
`,wy=`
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
    ${Sy}
    else return room;
    // Preserve the original coordinates of the samples, but start blending
    // at the visible edge of the band, even where the padded cells overlap.
    float lower=(p.y-startY)*.28/(box.x+.28-startY);
    vec4 gap = vec4(lower,box.y-p.y,p.z-box.z,box.w-p.z);
    float edge = min(min(gap.x,gap.y),min(gap.z,gap.w));
    if (edge<=0.) return room;
    vec3 pos=p+.085*n;
    vec3 uv=vec3(.5+pos.x/(2.*halfWidth),(pos.y-box.x)/(box.y-box.x),(pos.z-box.z)/(box.w-box.z));
    vec3 padding=.51/vec3(${Zh}.,${$h}.,${jh}.);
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
`,kp="getDirectionalLightInfo( directionalLight, directLight );",Ty=Xe.lights_fragment_begin.replace(kp,`
  ${kp}
  #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
    directLight.color *= bounced;
  #endif
`),Ey=`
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
`,Ay=`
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
`,Cy=`
  #include <map_fragment>
  vec3 tipNormal=normalize(vTimberNormal);
  vec2 place=vTowerPoint.xz+vLocalPoint.y*vec2(.36,.05);
  float wear=stain(place*4.3);
  if(fascia){
    float contact=dripContact(vLocalPoint,vTowerPoint.xz,.0385);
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
    // The end normal is constant across a cut. Vary both the
    // orientation and extent of the check without sliding across a face.
    float mark=fract(dot(tipNormal,vec3(67.32,21.7,113.41)));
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
`,Ry=new Set(["timber","cedar","edge","under","dark","timber_wood31","cedar_wood32","puzuoUnder","timber_wood55","end","eave_red37","post","red"]);function Xp(i){if(!i.vertexColors||!Ry.has(i.name))return;i.name==="end"&&i.color.multiplyScalar(1.21);let e=i.name==="post"||i.name==="red",t=i.userData.surface==="puzuo",n=i.name==="end"||i.name==="eave_red37";i.customProgramCacheKey=()=>t?"timber-bracket":e?"timber-painted":n?"timber-eave":"timber-natural",i.onBeforeCompile=s=>{s.uniforms.shelter=Kh,s.uniforms.diffuseSky=Hp,s.vertexShader=zp+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vTimberPoint=position;
      vTimberNormal=normal;
    `),n?(qt(s),s.uniforms.fascia={value:i.name==="eave_red37"},s.fragmentShader=`uniform bool fascia;
`+qh+s.fragmentShader.replace("#include <map_fragment>",Cy)):t&&(qt(s),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Ay)),e&&(s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Ey)),s.fragmentShader=zp+wy+s.fragmentShader.replace("#include <lights_fragment_begin>",`
        float openSky=timberLight(vTimberPoint,normalize(vTimberNormal),vColor.g);
        ${e?"openSky=mix(1.,openSky,.58);":""}
        vec3 bounced=openSky*mix(vec3(.78,1.,1.32),vec3(1.),min(1.,openSky));
        ${Ty}
      `).replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        reflectedLight.indirectDiffuse *= bounced;
      `)}}var Zo={"plaque-s0":{title:"\u5357\u9762\u526F\u9636 \xB7 \u842C\u53E4\u89C0\u77BB",kind:"plaque",view:[0,8.012,15.779,0,-35.69,2.3079,3.7052,28.25709,1]},"plaque-s1":{title:"\u5357\u9762\u4E00\u5C42 \xB7 \u5929\u67F1\u5730\u8EF8",kind:"plaque",view:[0,12.57,12.994,0,-12.45,2.6754,4.2952,28.85306,1]},plaque:{title:"\u5357\u9762\u4E8C\u5C42 \xB7 \u5929\u5BAE\u9AD8\u8073",kind:"plaque",view:[0,21.455,12.394,0,-29.05,2.86,4.39,22,2]},"plaque-s3":{title:"\u5357\u9762\u4E09\u5C42 \xB7 \u91CB\u8FE6\u5854",kind:"plaque",view:[0,30.415,12.137,0,-39.01,4.9224,2.7835,64.2459,3]},"plaque-s4":{title:"\u5357\u9762\u56DB\u5C42 \xB7 \u5929\u4E0B\u5947\u89C0",kind:"plaque",view:[.025,39.09878,11.0027,0,-39,2.92678,4.69877,31.43544,4]},"plaque-s5":{title:"\u5357\u9762\u4E94\u5C42 \xB7 \u5CFB\u6975\u795E\u5DE5",kind:"plaque",view:[0,46.829,10.502,0,-52,3.13749,5.03707,33.57525,5]},"plaque-s4l":{title:"\u5357\u9762\u56DB\u5C42 \xB7 \u9D08\u5854",kind:"plaque",view:[-2.53,39.155,11.265,0,-40.67,2.4612,1.39175,45.0127,4]},"plaque-s4r":{title:"\u5357\u9762\u56DB\u5C42 \xB7 \u91D1\u57CE",kind:"plaque",view:[2.53,39.155,11.265,0,-40.67,2.4612,1.39175,45.0127,4]},"plaque-s1p":{title:"\u5357\u9762\u4E8C\u5C42\u5E73\u5EA7\u4E0B \xB7 \u6B63\u76F4",kind:"plaque",view:[0,16.663,12.779,0,-32,2.4549,3.9412,47.04371,2]},"plaque-se0":{title:"\u4E1C\u5357\u9762\u526F\u9636 \xB7 \u91D1\u5149\u666E\u7167",kind:"plaque",view:[8.14163,8.13,13.84091,45,-24.9,1.74,2.1712,35.88945,1]},"plaque-se3":{title:"\u4E1C\u5357\u9762\u4E09\u5C42 \xB7 \u5CFB\u6975\u4E8E\u5929",kind:"plaque",view:[8.25476,30.236,8.25476,45,-41,2.5137,4.0356,28.25709,3]},"plaque-se4":{title:"\u4E1C\u5357\u9762\u56DB\u5C42 \xB7 \u58EF\u89C0",kind:"plaque",view:[7.67564,38.816,7.67564,45,-41,1.74,1.8762,36.73864,4]},"plaque-e2":{title:"\u4E1C\u9762\u4E8C\u5C42 \xB7 \u6148\u5149\u9060\u7167",kind:"plaque",view:[11.854,21.51,0,90,-30.71,2.1315,3.422,28.25709,2]},"plaque-e3":{title:"\u4E1C\u9762\u4E09\u5C42 \xB7 \u5929\u83EF\u96F2\u9326",kind:"plaque",view:[11.624,30.1,0,90,-41,2.1756,3.4928,28.25709,3]},"plaque-e4":{title:"\u4E1C\u9762\u56DB\u5C42 \xB7 \u842C\u8C61\u9022\u6625",kind:"plaque",view:[11.002,38.89,0,90,-39.84,2.12415,3.4102,28.25709,4]},"plaque-e5":{title:"\u4E1C\u9762\u4E94\u5C42 \xB7 \u89BA\u6D77",kind:"plaque",view:[10.341,46.733,0,90,-28.22,2.8896,1.634,57.74911,5]},"plaque-n0":{title:"\u5317\u9762\u526F\u9636 \xB7 \u6C38\u93AE\u91D1\u57CE",kind:"plaque",view:[0,8.103,-15.804,180,-26.56,3.5133,5.6404,37.33172,1]},"plaque-ni":{title:"\u6B63\u5317\u95E8\u5185\u6A2A\u533E",kind:"plaque",view:[0,7.768,-12.869,180,-9,2.02125,3.245,60.87466,1]},"plaque-n2":{title:"\u5317\u9762\u4E8C\u5C42 \xB7 \u4E2D\u7ACB\u4E0D\u501A",kind:"plaque",view:[0,21.53,-11.824,180,-25.73,2.09475,3.363,28.25709,2]},"plaque-n3":{title:"\u6B63\u5317\u4E09\u5C42\u6A2A\u533E",kind:"plaque",view:[0,30.3,-11.714,180,-34.03,2.57985,4.1418,28.25709,3]},"plaque-n5":{title:"\u5317\u9762\u4E94\u5C42 \xB7 \u62F1\u8FB0",kind:"plaque",view:[0,46.531,-10.449,180,-28.22,2.7384,1.5485,55.18272,5]},"plaque-w2":{title:"\u897F\u9762\u4E8C\u5C42 \xB7 \u9999\u96F2\u666E\u6CD5",kind:"plaque",view:[-11.824,21.56,-0,270,-25.73,2.1021,3.3748,28.25709,2]},"plaque-w3":{title:"\u897F\u9762\u4E09\u5C42 \xB7 \u82B1\u5BAE\u91CB\u68B5",kind:"plaque",view:[-11.594,30.204,-0,270,-41,2.12415,3.4102,28.25709,3]},"plaque-w4":{title:"\u897F\u9762\u56DB\u5C42 \xB7 \u91CD\u65B0\u771F\u6703",kind:"plaque",view:[-10.937,38.798,-0,270,-41,1.74,2.5842,30.4429,4]},"plaque-w5":{title:"\u897F\u9762\u4E94\u5C42 \xB7 \u91CB\u8FE6\u5782\u8FF9",kind:"plaque",view:[-10.544,46.682,-0,270,-33.2,2.5872,4.1536,28.25709,5]},"plaque-sw0":{title:"\u897F\u5357\u9762\u526F\u9636 \xB7 \u767E\u5C3A\u84EE\u958B",kind:"plaque",view:[-8.14163,8.13,13.84091,315,-24.9,1.74,2.1712,35.88945,1]},"stele-se":{title:"\u4E1C\u5357\u526F\u9636 \xB7 \u7ACB\u7891",kind:"stele",view:[9.54594,5.119,9.54594,47,0,4.452,1.04544,46.39718,0]},"stele-upper":{title:"\u5357\u6708\u53F0 \xB7 \u9898\u5B57\u77F3",kind:"stele",view:[0,2.3787,24.532,2,0,2.19,2.3904,40.10416,0]},"stele-lower":{title:"\u5357\u6708\u53F0 \xB7 \u4E0B\u53F0\u77F3",kind:"stele",view:[0,.8785,26.24,2,0,2.6355,1.84752,46.39718,0]}};var Pr={value:new Tt};Pr.value.flipY=!1;Pr.value.colorSpace=Ct;Pr.value.anisotropy=4;var qp="assets/murals/east-porch.webp?v=1";function Yp(i){i.userData.surface!=="mural"||!i.map||(i.customProgramCacheKey=()=>"infill-paint",i.onBeforeCompile=e=>{e.uniforms.eastPaint=Pr;let t=`varying vec3 vInfill;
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
    `)})}function Zp(i){let e,t=!1,n=0,s,r,o;function a(){t=!0,clearTimeout(o),e?.terminate(),s?.done(null),r?.done(null),s=r=null}function l(c){s=c,o=setTimeout(a,3e3);try{e.postMessage({ticket:c.ticket,list:c.list})}catch{a()}}return()=>{if(t)return Promise.resolve(null);if(!e)try{e=new Worker("assets/cover-worker.js?v=stream21"),e.onerror=a,e.onmessageerror=a,e.onmessage=({data:{ticket:u,visible:h}})=>{u===s?.ticket&&(clearTimeout(o),s.done(h.length?new Set(h):null),s=null,r&&(l(r),r=null))},e.postMessage({init:i.map(({sid:u,base:h})=>[u,h.attributes.position.array,h.index.array])})}catch{return a(),Promise.resolve(null)}let c=[];for(let u of i){if(!u.level.visible||!u.probeMask)continue;let h=[];for(let f=0;f<u.instances.length;f++){if(!(u.probeMask&1<<f))continue;let d=u.instances[f].clip.elements;h.push(s?d.slice():d)}c.push([u.sid,h])}return new Promise(u=>{let h={ticket:++n,list:c,done:u};if(!s){l(h);return}r?.done(null),r=h})}}function Py(i,e){let[t,n]=new Uint32Array(i,0,2);if(t!==827349081||n!==e.rows.size)throw Error("Invalid component file");let s=new Map,r=8;function o(a,l){let c=new a(i,r,l);return r+=c.byteLength,c}for(let a=0;a<n;a++){let d=function(v,m,p=Float32Array){f.setAttribute(v,new _t(o(p,m*c),m,p===Uint8Array))},[l,c,u,h]=o(Uint32Array,4);if(!e.rows.has(l)||s.has(l)||!c||u%3||h>3)throw Error("Invalid component range");let f=new Wt;d("position",3),d("normal",3),d("uv",2),d("color",4,Uint8Array),h&1&&d("tangent",4),f.setIndex(new _t(o(h&2?Uint32Array:Uint16Array,u),1)),r=r+3&-4;let g=e.rows.get(l).base.userData.mat;Vh(f,g),ic(f,g),Ql(f,g),f.boundingBox||f.computeBoundingBox(),f.boundingSphere||f.computeBoundingSphere(),s.set(l,f)}if(r!==i.byteLength)throw Error("Invalid component size");return s}async function Ly(i){if(typeof createImageBitmap=="function")try{return await createImageBitmap(i,{colorSpaceConversion:"none"})}catch{}let e=new Image,t=URL.createObjectURL(i);try{return e.src=t,await e.decode(),e}finally{URL.revokeObjectURL(t)}}var Jh=new N,$o=new N,Qh=new N,eu=new N,tu=new ze;function Dy(i,e,t){let{index:n,attributes:{position:s}}=i.base;if(!n||i.mesh.material.side!==sn)return!0;tu.copy(e.camera).invert(),t.isPerspectiveCamera?Jh.setFromMatrixPosition(tu):Jh.setFromMatrixColumn(tu,2);e:for(let r=0;r<n.count;r+=3){$o.fromBufferAttribute(s,n.getX(r)),Qh.fromBufferAttribute(s,n.getX(r+1)),eu.fromBufferAttribute(s,n.getX(r+2));for(let a of e.frustum.planes)if(a.distanceToPoint($o)<0&&a.distanceToPoint(Qh)<0&&a.distanceToPoint(eu)<0)continue e;let o=Qh.sub($o).cross(eu.sub($o));if(!(i.surface==="mural"&&o.z<=0)&&o.dot(Jh)>=(t.isPerspectiveCamera?o.dot($o):0))return!0}return!1}function nu(i,e,t=i.casters){let{mesh:n,instances:s,original:r}=i;if(e===i.mask&&t===i.casters||(i.mask=e,i.casters=t,!r))return;let o=n.instanceMatrix,a=0;function l(c){for(let u=0;u<s.length;u++)c&1<<u&&o.array.set(r.subarray(u*16,u*16+16),16*a++);return a}n.count=i.count=l(e),i.shadowCount=l(t&~e),l(~(e|t)),o.needsUpdate=!0}function $p(i,e,t,n){let{chunks:s,textures:r,murals:o}=i.userData.stream,a=[],l=[],c=[],u=new Map,h=new Map,f=new Map,d=new Set;i.updateMatrixWorld(!0);function g(I,G){let H={url:I,kind:G,attempts:0,unblock:0};return d.add(H),H}function v(I,G){if(f.has(I))return f.get(I);let H=new Set;for(let[de,ie]of Object.entries(G||{})){let L=I[de];if(!L)continue;h.has(ie)||h.set(ie,Object.assign(g(ie,"image"),{bindings:[]}));let F=h.get(ie);F.bindings.push({material:I,slot:de,old:L}),H.add(F)}let ae=[...H];return f.set(I,ae),ae}i.children.forEach((I,G)=>{let H=new Map;I.traverse(ae=>{if(!ae.isMesh)return;let de=ae.geometry,{sid:ie,chunk:L,mat:F}=de.userData,J=de.boundingBox.clone().expandByScalar(.055),oe=[],Se=ae.instanceMatrix?.array.slice(),U=ae.isInstancedMesh?ae.count:1;for(let se=0;se<U;se++){let me=ae.matrixWorld.clone();Se&&me.multiply(new ze().fromArray(Se,se*16));let le=me.elements.join(",");if(!H.has(le)){let ee={level:I,transform:me,clip:new ze,camera:new ze,frustum:new Mi,offset:me.elements[13]};c.push(ee),H.set(le,ee)}oe.push(H.get(le))}let Z={mesh:ae,base:de,bounds:J,instances:oe,original:Se,count:U,sid:ie,level:I,index:G,mask:(1<<U)-1,files:v(ae.material,o[ie]?.slots||r[F]),surface:ae.material.userData.surface};if(o[ie]){let se=de.clone(),me=se.attributes.uv,le=Math.floor(o[ie].row*212/16)*16;for(let ue=0;ue<me.count;ue++){let Ie=me.getY(ue);me.setY(ue,(4096*Ie-(Ie>=.9375?3584:le))/512)}let ee={row:Z,detail:se};a.push(ee);for(let ue of Z.files)ue.wall=ee;o[ie].row===1&&(Z.east=v(Pr,{value:qp})[0])}if(l.push(Z),Se&&(ae.computeBoundingSphere(),ae.boundingSphere.radius+=.08,Z.casters=-1,Z.shadowCount=U,ae.onBeforeShadow=()=>{ae.count=Z.shadowCount},ae.onAfterShadow=()=>{ae.count=Z.count}),L){if(!u.has(L)){let se=g(s[L],"geometry");se.rows=new Map,u.set(L,se)}Z.part=u.get(L),Z.part.rows.set(ie,Z)}})});function m(I){if(I){I.updateMatrixWorld(),I.target.updateMatrixWorld(),I.shadow.updateMatrices(I);let G=I.shadow.camera;for(let H of c)H.transform.elements[13]=H.offset+H.level.position.y,H.sun??=new Mi,H.clip.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse).multiply(H.transform),H.sun.setFromProjectionMatrix(H.clip)}for(let G of l){if(!G.original)continue;let H=-1;if(I){H=0;let ae=G.mesh.geometry===G.base?G.bounds:G.mesh.geometry.boundingBox;for(let de=0;de<G.instances.length;de++)G.instances[de].sun.intersectsBox(ae)&&(H|=1<<de)}nu(G,G.mask,H)}}let p=Zp(l),w=new Map,b="",y,E=!1,C=0,A=0,D=0,M=!1,x=new Map,P=!1,B=0,V=0,W=-1/0,K=0,X=0,ne=[],q=0,ce=!1,fe=matchMedia("(pointer:coarse)").matches,we=(fe?21:42)*1024*1024;function Ve(){let I=0,G=[];for(let H of h.values())H.value&&(I+=H.pixels,x.has(H)?H.stamp=C:G.push(H));if(!(I<=we))for(let H of G.sort((ae,de)=>ae.stamp-de.stamp)){if(I<=we)break;if(H.live){for(let{material:ae,slot:de,old:ie}of H.bindings)ae[de]=ie;H.live=!1}if(H.wall){let{row:ae}=H.wall;ae.mesh.geometry=ae.base;for(let de of ae.files){for(let{material:ie,slot:L,old:F}of de.bindings)ie[L]=F;de.live=!1}}H.value.dispose(),H.value.image.close?.(),H.value=null,I-=H.pixels}}let We=new Map,tt=(fe?12:28)*1024*1024,Ye=fe?2:3,te=(fe?5:10)*1024*1024,re=0,ve=0;function Le(I,G){for(We.delete(I)&&(re-=G.size),We.set(I,G),re+=G.size;re>tt;){let H=We.keys().next().value;re-=We.get(H).size,We.delete(H)}}function Me(I){ve-=I.image.width*I.image.height,I.image.close?.(),I.image=null}function De(I){clearTimeout(X),X=0,x=I;for(let G=ne.length-1;G>=0;G--)x.has(ne[G])||Me(ne.splice(G,1)[0]);for(let G of d)x.has(G)||(G.payload=null,G.controller?.abort());ne.sort((G,H)=>x.get(G)-x.get(H))}function ut(){E&&(C++,b="",E=!1),ce=!1,W=performance.now(),clearTimeout(K),K=setTimeout(()=>n(),115)}function R(){return performance.now()-W>95}let ke=e.getContext(),_e=null;function Re(){_e&&ke.deleteSync(_e),_e=ke.fenceSync(ke.SYNC_GPU_COMMANDS_COMPLETE,0)}function ye(){return _e?ke.clientWaitSync(_e,0,0)===ke.TIMEOUT_EXPIRED?!1:(ke.deleteSync(_e),_e=null,!0):!0}function Qe(){if(ce||E||!R())return;let I=[...x.keys()].every(H=>H.value||H.unblock>performance.now());if(X&&!I)return;clearTimeout(X);function G(){if(X=0,!(ce||E||!R())&&!(ne.length||!I&&[...x.keys()].some(H=>H.decoding))){if(!ye()){X=setTimeout(G,20);return}[...x.keys()].some(H=>H.value&&!H.live&&(!H.wall||H.wall.row.files.every(ae=>ae.value)))&&n()}}X=setTimeout(G,I?0:Math.max(120,650-(performance.now()-A)))}function Te(){q||!ne.length||ce||E||!R()||(q=setTimeout(()=>{if(q=0,!ne.length||ce||E||!R())return;if(!ye()){Te();return}let I=ne.shift(),G=I.bindings[0].old.clone();G.source=new es(I.image),G.needsUpdate=!0,e.initTexture(G),Re(),ke.flush(),I.value=G,I.stamp=C,I.pixels=I.image.width*I.image.height,ve-=I.pixels,I.image=null,Qe(),T()},_e?12:4))}function Fe(I){let G=Math.min(3e4,900*2**I.attempts++);I.unblock=performance.now()+G,I.attempts<=2&&setTimeout(()=>{x.has(I)&&T()},G+20),Qe()}async function ft(I){let G=I.controller=new AbortController;B++;try{if(I.kind==="image"){let H=await fetch(I.url,{signal:G.signal});if(!H.ok)throw Error("Texture response "+H.status);let ae=await H.blob();!G.signal.aborted&&x.has(I)&&(I.payload=ae)}else{let H=await t(I.url,G.signal);!G.signal.aborted&&x.has(I)&&(I.value=Py(H,I),I.attempts=I.unblock=0,Qe())}}catch{G.signal.aborted||Fe(I)}finally{I.controller=null,B--,T()}}async function dt(I,G){V++,I.decoding=!0,I.payload=null;try{let H=await Ly(G);if(I.attempts=I.unblock=0,Le(I,G),!x.has(I)){H.close?.();return}I.image=H,ve+=H.width*H.height,ne.push(I),ne.sort((ae,de)=>x.get(ae)-x.get(de))}catch{We.delete(I)&&(re-=G.size),x.has(I)&&Fe(I)}finally{V--,I.decoding=!1,T()}}function T(){if(E||!ce&&(!P||!R()))return;let I=performance.now();for(let G of x.keys()){if(G.controller||G.value||G.image||G.decoding||G.unblock>I)continue;let H=G.payload||We.get(G);H?V+ne.length<Ye&&ve<te&&dt(G,H):B<(fe?4:6)&&ft(G)}Te()}function _(I,G,H=!1,ae=!1){let{section:de,clay:ie,distance:L,pixels:F,level:J,span:oe,offset:Se}=G,U=.5*F*I.projectionMatrix.elements[5],Z=I.isPerspectiveCamera,se=new Map;function me(ue,Ie){(!se.has(ue)||se.get(ue)>Ie)&&se.set(ue,Ie)}I.updateMatrixWorld();for(let ue of c)ue.level.visible&&(ue.transform.elements[13]=ue.offset+ue.level.position.y,ue.camera.multiplyMatrices(I.matrixWorldInverse,ue.transform),ue.clip.multiplyMatrices(I.projectionMatrix,ue.camera),ue.frustum.setFromProjectionMatrix(ue.clip));let le=J!==void 0,ee=le&&!de?L+Math.max(3.2,oe*1.15):1/0;for(let ue of l){if(!ue.level.visible)continue;let{instances:Ie,files:nt,bounds:Ge,part:Vt,surface:Zt}=ue,Vi=0,gn=Zt==="photo"||Zt==="mural";for(let Hi=0;Hi<Ie.length;Hi++){let Gi=Ie[Hi];if(!Gi.frustum.intersectsBox(Ge)||(Vi|=1<<Hi,ae||!Vt&&(ie||!nt.length)))continue;let ua=Vt&&ue.index===J&&/^L[1-5]-(?:porch-)?(?:corners|brackets|frame)$/.test(ue.base.userData.chunk);if(y&&!y.has(ue.sid)&&!ua)continue;let En=Gi.camera.elements,Wi=Z?Math.max(.02,-En[14]-En[2]*(En[2]<0?Ge.min.x:Ge.max.x)-En[6]*(En[6]<0?Ge.min.y:Ge.max.y)-En[10]*(En[10]<0?Ge.min.z:Ge.max.z)):1;if(Wi>ee)continue;if(de){let $n=Gi.transform.elements;if($n[14]+$n[2]*($n[2]<0?Ge.max.x:Ge.min.x)+$n[10]*($n[10]<0?Ge.max.z:Ge.min.z)>Se)continue}let Xi=(le?Math.abs(ue.index-J)*15:0)+Wi/Math.max(1,L);Vt&&(le||Wi*F/U<44||de&&U/Wi>=24)&&me(Vt,Xi+1);let jr=ue.mesh.material.userData.geometryMaterial||"";if(G.ceiling&&jr.startsWith("photo_inside_"))continue;let fa=G.ceiling&&jr.startsWith("photo_coffer_")?0:gn?45:26;if(!(ie||!nt.length||U/Wi<fa)&&!(gn&&!Dy(ue,Gi,I))){ue.east&&Gi.transform.elements[8]>.98&&me(ue.east,Xi+1);for(let $n of nt){let da=$n.bindings[0].slot==="map";me($n,Xi+(gn?0:2)+(da?0:3))}}}ae&&(ue.probeMask=Vi),H||nu(ue,Vi)}ae||(De(new Map([...se].sort((ue,Ie)=>ue[1]-Ie[1]))),T())}function k(I,G,H=!1){I.updateMatrixWorld();let ae=I.projectionMatrix.elements,de=[G.section,G.offset,G.rotating,G.level,G.pixels,G.distance,G.clay,G.ceiling,I.near,...I.matrixWorld.elements,ae[0],ae[5],ae[8],ae[9],...i.children.flatMap(F=>[F.visible,F.position.y])].map(F=>typeof F=="number"?Math.round(F*1e5):F).join(",");if(b===de){!H&&M&&_(I,G,!1,!0),E||T();return}if(C++,b=de,A=performance.now(),y=w.get(b)||null,E=!y&&!G.section&&!G.rotating,!E){_(I,G,H);return}let ie=C;_(I,G,H,!0);let L=I.clone();p().catch(()=>null).then(F=>{ie===C&&(E=!1,y=F,F&&(w.size>=32&&w.delete(w.keys().next().value),w.set(b,F)),_(L,G,!0),ce||([...x.keys()].every(J=>J.value)?n():Qe()))})}function Q(I,G){ce=M=!0,k(I,G,!0)}function he(I,G){let{section:H,overview:ae,span:de,nearest:ie,level:L,flight:F}=G;if(F||!R())return(P||ce||b||M)&&(_(I,G,!1,!0),M=!0),F||(ce=!1),"refining";ce=!1;let J=P?48:38;if(!(H||L!==void 0||!ae&&Math.min(de,ie)<J)){if(P||x.size||b||M){M=!1,C++,b="",E=!1,y=null,De(new Map);for(let Z of l)nu(Z,(1<<Z.instances.length)-1);for(let Z of u.values())if(Z.live){for(let se of Z.rows.values())se.mesh.geometry=se.base;Z.live=!1,e.shadowMap.needsUpdate=!0}for(let Z of h.values())if(Z.live){for(let{material:se,slot:me,old:le}of Z.bindings)se[me]=le;Z.live=!1}for(let{row:Z}of a)Z.mesh.geometry=Z.base;P=!1,Ve(),Te()}return"overview"}P=!0;let Se=performance.now();if(G.rotating&&b&&D&&Se-D<300?(_(I,G,!1,!0),M=!0):(D=G.rotating?Se:0,k(I,G),M=!1),E)return"refining";A=performance.now();let U=!0;for(let Z of x.keys()){if(!Z.value){U=!1;continue}if(!Z.live){if(Z.wall){if(!Z.wall.row.files.every(se=>se.value))continue;Z.wall.row.mesh.geometry=Z.wall.detail}if(Z.kind==="geometry"){for(let[se,me]of Z.rows)me.mesh.geometry=Z.value.get(se);e.shadowMap.needsUpdate=!0}else for(let{material:se,slot:me}of Z.bindings)se[me]=Z.value;Z.live=!0}}if(U&&!G.rotating){for(let Z of u.values())if(Z.live&&!x.has(Z)){for(let se of Z.rows.values())se.mesh.geometry=se.base;Z.live=!1,e.shadowMap.needsUpdate=!0}}return Ve(),U?"full":"refining"}return{update:he,preload:Q,motion:ut,quiet:R,drawn:Re,available:ye,shadowCasters:m}}var Uy=[[.496,.512,.51,2.85],[1,1,1,2.55],[1.0042,1.0051,.37,2.34],[1.216,1.193,.52,1.71],[1.538,1.494,.23,1.31],[2.058,2.081,.54,1.04],[2.067,2.094,.18,.82],[2.753,2.697,.28,.53],[3.487,3.644,.23,.26],[4.858,4.711,.17,.14],[6.321,6.179,.12,.065],[8.087,8.435,.1,.036]];function jp(i,e){let s=e?724:551,r=new Float32Array(72e3);for(let[a,l,c,u]of Uy){let h=2*Math.PI*s*(e?a:l)/24e3,f=Math.pow(.001,1/(24e3*u*(e?.87:1))),d=2*f*Math.cos(h),g=f*f,v=Math.min(72e3,Math.ceil(24e3*u*1.3)),m=0,p=c*Math.sin(h);for(let w=1;w<v;w++){r[w]+=p;let b=d*p-g*m;m=p,p=b}}for(let a=0;a<36;a++)r[a]*=a/36;for(let a=0;a<2400;a++)r[71999-a]*=a/2400;let o=i.createBuffer(2,72e3,24e3);for(let a=0;a<2;a++){let l=o.getChannelData(a),c=(e===!!a?.86:.67)*(e?.09:.102),u=a?493:317,h=a?857:976;for(let f=0;f<72e3;f++)l[f]=c*r[f]+(f>=u?.011*r[f-u]:0)-(f>=h?.006*r[f-h]:0)}return o}function Kp(){let i=null,e=()=>!!i?.out&&i.ctx.state==="running";function t(){let r=i;if(!r)return;i=null;let{ctx:o,out:a}=r,l=()=>o.close().catch(()=>{});if(o.state!=="running"||!a)return l();a.gain.setTargetAtTime(0,o.currentTime,.009),setTimeout(l,80)}async function n(){let r=i,o;try{if(!r){let l=globalThis.AudioContext||globalThis.webkitAudioContext;if(!l)return!1;r=i={ctx:new l,last:[-1,-1]}}let{ctx:a}=r;if(await Promise.race([a.resume(),new Promise(l=>{o=setTimeout(l,2e3)})]),i!==r)return!1;if(a.state==="running")return r.out||(r.voices=[jp(a,!1),jp(a,!0)],r.out=a.createGain(),r.out.connect(a.destination)),!0}catch{}finally{clearTimeout(o)}return i===r&&t(),!1}function s(r,o=1){if(!e()||!Number.isFinite(o)||o<=0)return;let{ctx:a,out:l,voices:c,last:u}=i,h=r?1:0,f=a.currentTime;if(f-u[h]<.12)return;u[h]=f;let d=a.createBufferSource(),g=a.createGain();d.buffer=c[h],d.playbackRate.value=.998+.004*Math.random(),g.gain.value=Math.pow(Math.min(1,o),.72),d.connect(g).connect(l),d.start()}return{enable:n,strike:s,disable:t,get active(){return e()}}}var iu={bell:[7.217,9.307,17.477,-19,-17,.935,1.05,17,1],"bell-close":[7.348,9.354,17.739,-3,-14,.612,.47,22,1],"bell-mouth":[7.348,9.328,17.739,36,-58,.47,.45,24,1],"bell-high":[-5.975,22.552,14.342,-70,-15,.995,1.1,18,2]},Sn=i=>Object.hasOwn(iu,i);function Ny(i){let e="#include <lights_fragment_maps>";i.fragmentShader=i.fragmentShader.replace(e,e+`
    vec3 horizon = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
    float below = 1.0-smoothstep(-0.45,0.18,horizon.y);
    float width = 0.09+0.46*material.roughness;
    float belt = exp(-pow(abs((horizon.y-0.06)/width),2.0));
    float openSky = smoothstep(-0.1,0.8,dot(horizon.xz,normalize(vWorldWind)));
    vec3 bounce = vec3(0.41,0.29,0.18)*below + vec3(1.48,1.70,1.93)*belt;
    radiance += bounce*(0.13+0.87*openSky)*smoothstep(0.12,0.69,vColor.r);
  `),i.vertexShader=`varying vec2 vWorldWind;
`+i.vertexShader.replace("#include <worldpos_vertex>",`
    #include <worldpos_vertex>
    vec4 support=vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      support=instanceMatrix*support;
    #endif
    vWorldWind=(modelMatrix*support).xz;
  `),i.fragmentShader=`varying vec2 vWorldWind;
`+i.fragmentShader}function Fy(i,e){let{position:t,normal:n,tangent:s}=i.attributes,r=e.map(([l,c,u,h])=>({pivot:new N(l,c,u),axis:new N(-Math.cos(h),0,Math.sin(h)),rot:new ze,move:new ze})),o=Array.from({length:t.count},(l,c)=>{let u=new N().fromBufferAttribute(t,c);return{body:r[+(u.distanceToSquared(r[0].pivot)>u.distanceToSquared(r[1].pivot))],p:u,n:new N().fromBufferAttribute(n,c),t:new N().fromBufferAttribute(s,c)}}),a=new N;return l=>{r.forEach(({pivot:c,axis:u,rot:h,move:f},d)=>{h.makeRotationAxis(u,l[d]),f.copy(h).setPosition(a.copy(c).applyMatrix4(h).negate().add(c))}),o.forEach(({body:c,p:u,n:h,t:f},d)=>{a.copy(u).applyMatrix4(c.move),t.setXYZ(d,a.x,a.y,a.z),a.copy(h).applyMatrix4(c.rot),n.setXYZ(d,a.x,a.y,a.z),a.copy(f).applyMatrix4(c.rot),s.setXYZ(d,a.x,a.y,a.z)}),t.needsUpdate=n.needsUpdate=s.needsUpdate=!0}}var Oy='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>',By='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="3.5"/></svg>';function Jp(i,e){let t=Kp(),n=matchMedia("(prefers-reduced-motion:reduce)"),s=new Map,r=new WeakMap;i.traverse(y=>{if(!y.isMesh)return;let E=y.material,{surface:C,pivots:A}=E.userData;if(!C?.startsWith("wind")||(E.onBeforeCompile=Ny,C!=="windTongue"))return;let D=y.geometry.boundingBox.max.y,M=A.findIndex(x=>Math.abs(x[0][1]-D)<.1);M>=0&&s.set(M,{node:y,pivots:A[M]})});let o,a,l,c=!1,u=0,h=0,f=0,d=document.createElement("button");d.type="button",d.id="listen";function g(){d.setAttribute("aria-pressed",String(c)),d.title=c?"\u505C\u6B62\u98CE\u94C3\u58F0":"\u542C\u98CE\u94CE\u58F0 \xB7 \u5408\u6210\u62DF\u97F3",d.innerHTML=c?By+"\u505C\u6B62":Oy+"\u542C\u98CE"}g();let v=[{omega:7.1},{omega:6.25}],m=0;function p(){++u,t.disable(),c&&(c=!1,g()),a&&(a([0,0]),a=null,e()),h=0}function w(y){l!==y&&(p(),l=y,o=Sn(l)?s.get(l==="bell-high"?2:0):null,d.disabled=!o)}d.onclick=async()=>{if(c){p();return}let y=++u;c=!0,g();let E=await t.enable();if(y===u){if(!E){p(),d.textContent="\u58F0\u97F3\u4E0D\u53EF\u7528";return}for(let C of v)Object.assign(C,{theta:0,speed:0,due:1/0});f=m=0,h=performance.now(),e()}};function b(y,E){if(!c||!o||E||!h)return!1;if(!t.active)return p(),!1;let C=Math.max(0,Math.min(.18,(y-h)*.001));if(h=y,m+=C,m>=f){let M=Math.random()<.5?-1:1;v[0].due=m,v[1].due=m+.42+Math.random()*.45;for(let x of v)x.impulse=M*x.omega*(.142+.048*Math.random());f=m+3+Math.random()*3.2}let A=Math.max(1,Math.ceil(C*120)),D=C/A;if(v.forEach((M,x)=>{m>=M.due&&(M.speed+=M.impulse,M.due=1/0);for(let P=0;P<A;P++)M.speed-=D*(M.omega**2*Math.sin(M.theta)+1.65*M.speed),M.theta+=D*M.speed,Math.abs(M.theta)>.107&&(M.theta=Math.sign(M.theta)*.107,Math.abs(M.speed)>.05&&t.strike(x===0,Math.min(1,Math.abs(M.speed)*.9)),M.speed*=-.28)}),n.matches)a&&(a([0,0]),a=null);else{let{node:M,pivots:x}=o,P=M.geometry;r.has(P)||r.set(P,Fy(P,x)),a&&a!==r.get(P)&&a([0,0]),a=r.get(P),a(v.map(B=>B.theta))}return!0}return document.addEventListener("visibilitychange",()=>{document.hidden&&p()}),window.addEventListener("pagehide",p),{view:w,button:d,frame:b,stop:p}}function Qp(i,e){let t=document.createElement("canvas"),n=matchMedia("(prefers-reduced-motion:reduce)"),s=t.getContext("bitmaprenderer");if(!s||!window.createImageBitmap||!t.animate)return{cancel(){},present(){}};t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",t.hidden=!0,i.after(t);let r=0,o=null,a=null,l=0,c=null;function u(){clearTimeout(l),c&&e.deleteSync(c),c=null,a?.cancel(),a=null}function h(){r++,o?.close(),o=null,u(),t.hidden||(t.hidden=!0,s.transferFromImageBitmap(null))}function f(d){if(n.matches||d==="overview"){h();return}let g=o;o=null;let v=++r;if(g){let m=function(){if(c&&e.clientWaitSync(c,0,0)===e.TIMEOUT_EXPIRED){l=setTimeout(m,12);return}u(),a=t.animate([{opacity:1},{opacity:0}],{duration:185,easing:"ease-in-out"}),a.onfinish=p=>{a===p.target&&(t.hidden=!0,s.transferFromImageBitmap(null),a=null)}};u(),t.width=g.width,t.height=g.height,s.transferFromImageBitmap(g),t.hidden=!1,c=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),l=setTimeout(m,12)}d==="refining"&&createImageBitmap(i).then(m=>{r===v?o=m:m.close()}).catch(()=>{})}return{cancel:h,present:f}}var em={type:"change"},ru={type:"start"},nm={type:"end"},sc=new bi,tm=new hn,zy=Math.cos(70*Dt.DEG2RAD),Ft=new N,mn=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},su=1e-6,rc=class extends Fo{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ss.ROTATE,MIDDLE:ss.DOLLY,RIGHT:ss.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new rn,this._lastTargetPosition=new N,this._quat=new rn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ri,this._sphericalDelta=new Ri,this._scale=1,this._panOffset=new N,this._rotateStart=new Be,this._rotateEnd=new Be,this._rotateDelta=new Be,this._panStart=new Be,this._panEnd=new Be,this._panDelta=new Be,this._dollyStart=new Be,this._dollyEnd=new Be,this._dollyDelta=new Be,this._dollyDirection=new N,this._mouse=new Be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vy.bind(this),this._onPointerDown=ky.bind(this),this._onPointerUp=Hy.bind(this),this._onContextMenu=$y.bind(this),this._onMouseWheel=Xy.bind(this),this._onKeyDown=qy.bind(this),this._onTouchStart=Yy.bind(this),this._onTouchMove=Zy.bind(this),this._onMouseDown=Gy.bind(this),this._onMouseMove=Wy.bind(this),this._interceptControlDown=jy.bind(this),this._interceptControlUp=Ky.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(em),this.update(),this.state=ht.NONE}update(e=null){let t=this.object.position;Ft.copy(t).sub(this.target),Ft.applyQuaternion(this._quat),this._spherical.setFromVector3(Ft),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=mn:n>Math.PI&&(n-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ft.setFromSpherical(this._spherical),Ft.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ft),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ft.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ft.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(sc.origin.copy(this.object.position),sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sc.direction))<zy?this.object.lookAt(this.target):(tm.setFromNormalAndCoplanarPoint(this.object.up,this.target),sc.intersectPlane(tm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>su||8*(1-this._lastQuaternion.dot(this.object.quaternion))>su||this._lastTargetPosition.distanceToSquared(this.target)>su?(this.dispatchEvent(em),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?mn/60*this.autoRotateSpeed*e:mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ft.setFromMatrixColumn(t,0),Ft.multiplyScalar(-e),this._panOffset.add(Ft)}_panUp(e,t){this.screenSpacePanning===!0?Ft.setFromMatrixColumn(t,1):(Ft.setFromMatrixColumn(t,0),Ft.crossVectors(this.object.up,Ft)),Ft.multiplyScalar(e),this._panOffset.add(Ft)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ft.copy(s).sub(this.target);let r=Ft.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ky(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Vy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Hy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nm),this.state=ht.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Gy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ht.DOLLY;break;case ss.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ht.ROTATE}break;case ss.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(ru)}function Wy(i){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Xy(i){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(i.preventDefault(),this.dispatchEvent(ru),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(nm))}function qy(i){this.enabled!==!1&&this._handleKeyDown(i)}function Yy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ht.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ht.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(ru)}function Zy(i){switch(this._trackPointer(i),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ht.NONE}}function $y(i){this.enabled!==!1&&i.preventDefault()}function jy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ky(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ou(i,e){if(e===ph)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Tr||e===Go){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Tr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ko=class extends si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new du(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Au(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ci.extractUrlBase(e);o=Ci.resolveURL(c,this.path)}else o=Ci.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new xr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===am){try{o[$e.KHR_BINARY_GLTF]=new Cu(e)}catch(h){s&&s(h);return}r=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case $e.KHR_MATERIALS_UNLIT:o[h]=new uu;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[h]=new Ru(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[h]=new Iu;break;case $e.KHR_MESH_QUANTIZATION:o[h]=new Pu;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Jy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hu=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Pe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Gt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new is(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Uo(u),c.distance=h;break;case"spot":c=new Do(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},uu=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return an}extendParams(e,t,n){let s=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},fu=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},du=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(a,a)}return Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},mu=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},gu=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ct)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(a[0],a[1],a[2],Gt),Promise.all(r)}},xu=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},yu=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(a[0],a[1],a[2],Gt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ct)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},wu=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Tu=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Eu=class{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Au=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Pn.TRIANGLES&&c.mode!==Pn.TRIANGLE_STRIP&&c.mode!==Pn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let v=new ze,m=new N,p=new rn,w=new N(1,1,1),b=new yo(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&w.fromBufferAttribute(l.SCALE,y),b.setMatrixAt(y,v.compose(m,p,w));for(let y in l)if(y==="_COLOR_0"){let E=l[y];b.instanceColor=new ts(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);yt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},am="glTF",jo=12,im={JSON:1313821514,BIN:5130562},Cu=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==am)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-jo,r=new DataView(e,jo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===im.JSON){let c=new Uint8Array(e,jo+o,a);this.content=n.decode(c)}else if(l===im.BIN){let c=jo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ru=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Du[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Du[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Lr[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let v=d.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}h(d)},a,c,Gt,f)})})}},Iu=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Pu=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},oc=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,v=g-c,m=-2*d+3*f,p=d-f,w=1-m,b=p-f+h;for(let y=0;y!==a;y++){let E=o[v+y+a],C=o[v+y+l]*u,A=o[g+y+a],D=o[g+y]*u;r[y]=w*E+b*C+m*A+p*D}return r}},Qy=new rn,Lu=class extends oc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Qy.fromArray(r).normalize().toArray(r),r}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sm={9728:Ht,9729:Lt,9984:fl,9985:yr,9986:Is,9987:bn},rm={33071:jn,33648:ar,10497:Jn},au={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Du={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},eb={CUBICSPLINE:void 0,LINEAR:Ss,STEP:Ms},lu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function tb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Si({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:sn})),i.DefaultMaterial}function Fs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function nb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function ib(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sb(i){let e,t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cu(t.attributes):e=i.indices+":"+cu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+cu(i.targets[n]);return e}function cu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Uu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ob=new ze,Nu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Jy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Io(this.options.manager):this.textureLoader=new No(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Fs(r,a,s),ci(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ci.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=au[s.type],a=Lr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new _t(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=au[s.type],c=Lr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(d&&d!==h){let p=Math.floor(f/d),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(w);b||(v=new c(a,p*d,s.count*d/u),b=new pr(v,d/u),t.cache.add(w,b)),m=new mr(b,l,f%d/u,g)}else a===null?v=new c(s.count*l):v=new c(a,f,s.count*l),m=new _t(v,l,g);if(s.sparse!==void 0){let p=au.SCALAR,w=Lr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new w(o[1],b,s.sparse.count*p),C=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new _t(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,D=E.length;A<D;A++){let M=E[A];if(m.setX(M,C[A*l]),l>=2&&m.setY(M,C[A*l+1]),l>=3&&m.setZ(M,C[A*l+2]),l>=4&&m.setW(M,C[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=sm[f.magFilter]||Lt,u.minFilter=sm[f.minFilter]||bn,u.wrapS=rm[f.wrapS]||Jn,u.wrapT=rm[f.wrapT]||Jn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ht&&u.minFilter!==Lt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Tt(v);m.needsUpdate=!0,f(m)}),t.load(Ci.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),ci(h,o),h.userData.mimeType=o.mimeType||rb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new _r,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new vr,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Si}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[$e.KHR_MATERIALS_UNLIT]){let h=s[$e.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Pe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Gt),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Ct)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=pn);let u=r.alphaMode||lu.OPAQUE;if(u===lu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===lu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==an&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==an&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==an){let h=r.emissiveFactor;a.emissive=new Pe().setRGB(h[0],h[1],h[2],Gt)}return r.emissiveTexture!==void 0&&o!==an&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ci(h,r),t.associations.set(h,{materials:e}),r.extensions&&Fs(s,h,r),h})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return om(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=sb(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=om(new Wt,c,t),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?tb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let v=u[d],m=o[d],p,w=c[d];if(m.mode===Pn.TRIANGLES||m.mode===Pn.TRIANGLE_STRIP||m.mode===Pn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new _o(v,w):new At(v,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Pn.TRIANGLE_STRIP?p.geometry=ou(p.geometry,Go):m.mode===Pn.TRIANGLE_FAN&&(p.geometry=ou(p.geometry,Tr));else if(m.mode===Pn.LINES)p=new bo(v,w);else if(m.mode===Pn.LINE_STRIP)p=new Es(v,w);else if(m.mode===Pn.LINE_LOOP)p=new Mo(v,w);else if(m.mode===Pn.POINTS)p=new So(v,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&ib(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ci(p,r),m.extensions&&Fs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Fs(s,h[0],r),h[0];let f=new kn;r.extensions&&Fs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pt(Dt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ai(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new ze;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xo(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],v=d.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,w=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",w)),c.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let b=0,y=f.length;b<y;b++){let E=f[b],C=d[b],A=g[b],D=v[b],M=m[b];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let x=n._createAnimationTracks(E,C,A,D,M);if(x)for(let P=0;P<x.length;P++)p.push(x[P])}let w=new Ro(r,void 0,p);return ci(w,s),w})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ob)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new gr:c.length>1?u=new kn:c.length===1?u=c[0]:u=new yt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ci(u,r),r.extensions&&Fs(n,u,r),r.matrix!==void 0){let h=new ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new kn;n.name&&(r.name=s.createUniqueName(n.name)),ci(r,n),n.extensions&&Fs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof on||f instanceof Tt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ls[r.path]===ls.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ls[r.path]){case ls.weights:c=ti;break;case ls.rotation:c=ni;break;case ls.translation:case ls.scale:c=ii;break;default:switch(n.itemSize){case 1:c=ti;break;case 2:case 3:default:c=ii;break}break}let u=s.interpolation!==void 0?eb[s.interpolation]:Ss,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+ls[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Uu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ni?Lu:oc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ab(i,e,t){let n=e.attributes,s=new zt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let u=Uu(Lr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=Uu(Lr[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new un;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function om(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Du[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ke.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),ci(i,e),ab(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?nb(i,e.targets,t):i})}var wn=Uint8Array,Dr=Uint16Array,lb=Int32Array,lm=new wn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),cm=new wn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),cb=new wn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),hm=function(i,e){for(var t=new Dr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new lb(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},um=hm(lm,2),fm=um.b,hb=um.r;fm[28]=258,hb[258]=28;var dm=hm(cm,0),ub=dm.b,sT=dm.r,Bu=new Dr(32768);for(rt=0;rt<32768;++rt)Ui=(rt&43690)>>1|(rt&21845)<<1,Ui=(Ui&52428)>>2|(Ui&13107)<<2,Ui=(Ui&61680)>>4|(Ui&3855)<<4,Bu[rt]=((Ui&65280)>>8|(Ui&255)<<8)>>1;var Ui,rt,Jo=(function(i,e,t){for(var n=i.length,s=0,r=new Dr(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new Dr(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new Dr(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=e-i[s],h=o[i[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Bu[h]>>l]=c}else for(a=new Dr(n),s=0;s<n;++s)i[s]&&(a[s]=Bu[o[i[s]-1]++]>>15-i[s]);return a}),Qo=new wn(288);for(rt=0;rt<144;++rt)Qo[rt]=8;var rt;for(rt=144;rt<256;++rt)Qo[rt]=9;var rt;for(rt=256;rt<280;++rt)Qo[rt]=7;var rt;for(rt=280;rt<288;++rt)Qo[rt]=8;var rt,pm=new wn(32);for(rt=0;rt<32;++rt)pm[rt]=5;var rt;var fb=Jo(Qo,9,1);var db=Jo(pm,5,1),Fu=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Xn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Ou=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},pb=function(i){return(i+7)/8|0},mb=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new wn(i.subarray(e,t))};var gb=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],qn=function(i,e,t){var n=new Error(e||gb[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,qn),!t)throw n;return n},vb=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new wn(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new wn(s*3));var c=function(De){var ut=t.length;if(De>ut){var R=new wn(Math.max(ut*2,De));R.set(t),t=R}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,g=e.d,v=e.m,m=e.n,p=s*8;do{if(!d){u=Xn(i,h,1);var w=Xn(i,h+1,3);if(h+=3,w)if(w==1)d=fb,g=db,v=9,m=5;else if(w==2){var C=Xn(i,h,31)+257,A=Xn(i,h+10,15)+4,D=C+Xn(i,h+5,31)+1;h+=14;for(var M=new wn(D),x=new wn(19),P=0;P<A;++P)x[cb[P]]=Xn(i,h+P*3,7);h+=A*3;for(var B=Fu(x),V=(1<<B)-1,W=Jo(x,B,1),P=0;P<D;){var K=W[Xn(i,h,V)];h+=K&15;var b=K>>4;if(b<16)M[P++]=b;else{var X=0,ne=0;for(b==16?(ne=3+Xn(i,h,3),h+=2,X=M[P-1]):b==17?(ne=3+Xn(i,h,7),h+=3):b==18&&(ne=11+Xn(i,h,127),h+=7);ne--;)M[P++]=X}}var q=M.subarray(0,C),ce=M.subarray(C);v=Fu(q),m=Fu(ce),d=Jo(q,v,1),g=Jo(ce,m,1)}else qn(1);else{var b=pb(h)+4,y=i[b-4]|i[b-3]<<8,E=b+y;if(E>s){l&&qn(0);break}a&&c(f+y),t.set(i.subarray(b,E),f),e.b=f+=y,e.p=h=E*8,e.f=u;continue}if(h>p){l&&qn(0);break}}a&&c(f+131072);for(var fe=(1<<v)-1,we=(1<<m)-1,Ve=h;;Ve=h){var X=d[Ou(i,h)&fe],We=X>>4;if(h+=X&15,h>p){l&&qn(0);break}if(X||qn(2),We<256)t[f++]=We;else if(We==256){Ve=h,d=null;break}else{var tt=We-254;if(We>264){var P=We-257,Ye=lm[P];tt=Xn(i,h,(1<<Ye)-1)+fm[P],h+=Ye}var te=g[Ou(i,h)&we],re=te>>4;te||qn(3),h+=te&15;var ce=ub[re];if(re>3){var Ye=cm[re];ce+=Ou(i,h)&(1<<Ye)-1,h+=Ye}if(h>p){l&&qn(0);break}a&&c(f+131072);var ve=f+tt;if(f<ce){var Le=r-ce,Me=Math.min(ce,ve);for(Le+f<0&&qn(3);f<Me;++f)t[f]=n[Le+f]}for(;f<ve;++f)t[f]=t[f-ce]}}e.l=d,e.p=Ve,e.b=f,e.f=u,d&&(u=1,e.m=v,e.d=g,e.n=m)}while(!u);return f!=t.length&&o?mb(t,0,f):t.subarray(0,f)};var _b=new wn(0);var xb=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&qn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},yb=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function mm(i,e){var t=xb(i);return t+8>i.length&&qn(6,"invalid gzip data"),vb(i.subarray(t,-8),{i:2},e&&e.out||new wn(yb(i)),e&&e.dictionary)}var bb=typeof TextDecoder<"u"&&new TextDecoder,Mb=0;try{bb.decode(_b,{stream:!0}),Mb=1}catch{}var gm=(i,e)=>i[0]===31&&(i[1]??e?.[0])===139;async function Sb(i,e){let t=i.getReader(),n=[];try{let r=0;for(;r<2;){let{done:o,value:a}=await t.read();if(o)throw Error("\u6A21\u578B\u6570\u636E\u4E0D\u5B8C\u6574");a.length&&n.push(a),r+=a.length}}finally{t.releaseLock()}let s=i.pipeThrough(new TransformStream({start(r){for(let o of n)r.enqueue(o)}}),{signal:e});return gm(...n)&&(s=s.pipeThrough(new DecompressionStream("gzip"),{signal:e})),new Response(s).arrayBuffer()}async function ea(i,e){let t=await fetch(i,{signal:e});if(!t.ok)throw Error("\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B "+t.status);let n;if(t.body&&typeof DecompressionStream=="function")n=await Sb(t.body,e);else{n=await t.arrayBuffer();let s=new Uint8Array(n);if(gm(s)){let r=mm(s);n=r.byteLength===r.buffer.byteLength?r.buffer:r.slice().buffer}}if(n.byteLength<8)throw Error("\u6A21\u578B\u6570\u636E\u4E0D\u5B8C\u6574");return n}async function wb(i,e){try{return await createImageBitmap(i,{...e,colorSpaceConversion:"none"})}catch{let t=new Image,n=URL.createObjectURL(i);try{return t.src=n,await t.decode(),t}finally{URL.revokeObjectURL(n)}}}function vm(i){let e=[],t;return i.register(n=>({name:"EmbeddedJPEG",loadTexture(s){let{json:r,textureLoader:o,sourceCache:a}=n;if(!o?.isImageBitmapLoader||!a)return;let{source:l}=r.textures[s],c=r.images?.[l];if(c?.mimeType!=="image/jpeg"||a[l])return;let u=r.bufferViews?.[c.bufferView];if(!u||u.extensions||r.buffers[u.buffer].uri)return;let h=new Tt;h.userData={...c.extras,mimeType:c.mimeType},a[l]=Promise.resolve(h);let f=n.getDependency("buffer",u.buffer).then(async d=>{let g=new Uint8Array(d,u.byteOffset||0,u.byteLength);h.image=await wb(new Blob([g],{type:c.mimeType}),o.options),h.needsUpdate=!0});e.push(f.catch(d=>{t??=d}))}})),async()=>{if(await Promise.all(e),t)throw t}}function zu(){let i=innerWidth,e=innerHeight,t=document.getElementById("land"),n=document.getElementById("grain");if(!i||!e)return;let s=Math.min(2,3840/i,3840/e);t.width=i*s,t.height=e*s;let r=t.getContext("2d");r.scale(s,s);let o=r.createRadialGradient(i*.54,e*.3,0,i*.54,e*.31,Math.max(i*.8,e*.58));o.addColorStop(0,"#fffdf4"),o.addColorStop(.56,"#f5f3e866"),o.addColorStop(1,"#dcddd200"),r.fillStyle=o,r.fillRect(0,0,i,e);let a=1056;function l(){return a=Math.imul(a,22695477)+1>>>0,a/4294967296}let c=Array.from({length:8192},()=>l()-.5),u=v=>{let m=Math.floor(v);return c[m]+(c[m+1]-c[m])*(v-m)},h=["#919e9a","#969e98","#7e928b","#889187","#92896f"];for(let v=0;v<h.length;v++){let m=.3+.068*v,p=.655+.027*v,w=r.createLinearGradient(0,m*e,0,e*p);w.addColorStop(0,h[v]),w.addColorStop(1,"#edefe200"),r.fillStyle=w,r.globalAlpha=.29+v*.018,r.beginPath(),r.moveTo(-1,e*p);for(let b=-1;b<=i+1;b+=.7){let y=b/i,E=y*5.5+21+v*8.3,C=.127*u(E)+.074*u(E*2.6)+.043*u(E*6.4)+.019*u(E*17)+.009*u(E*58)+.007*u(E*119),A=m+C+(.19-.037*v)*Math.sin(Math.PI*y);i<620&&(A=.48+(A-.55)*.61),r.lineTo(b,e*A+l()*1.7)}r.lineTo(i+1,e*p),r.closePath(),r.fill()}if(i>720){r.strokeStyle="#737a6b",r.globalAlpha=.46,r.lineWidth=1.2,r.lineCap="round";for(let[v,m,p]of[[.804,.22,6.4],[.826,.2,5],[.852,.209,4],[.863,.186,3.1]])r.save(),r.translate(i*v,e*m),r.beginPath(),r.moveTo(-p,-.27*p),r.quadraticCurveTo(-p*.24,-p*.2,0,p*.32),r.quadraticCurveTo(.28*p,-.41*p,p,-.65*p),r.stroke(),r.restore()}n.width=i,n.height=e;let f=n.getContext("2d"),d=f.createImageData(i,e),g=new Uint32Array(d.data.buffer);for(let v=0;v<g.length;v++){let m=20+Math.floor(l()*217);g[v]=3456106496|m*65793}f.putImageData(d,0,0)}var Tb={alignment:"M4 4h16v16H4z M12 2v20 M6 10l2 2-2 2m12-4-2 2 2 2",draw:"M3 4h18v16H3z M6 9h12v7H6z M9 6v12M15 6v12 M6 12h12",photos:"M3 6h15v15H3z M6 3h15v15 M3 17l5-5 4 4 2-2 4 4 M14 10a1 1 0 1 1-2 0 1 1 0 0 1 2 0",day:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 4V1m0 19v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",wide:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",small:"M8 3v5H3m13-5v5h5M3 16h5v5m8 0v-5h5",layers:"M2 8l10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",pins:"M16 9a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M12 13v5M6 18H3v3h18v-3h-3",rotate:"M4 10v4.5h4.5 M4 14Q1 7 12 7Q21 7 21 12Q21 18 9 17 M12 3v4m0 10v4",home:"M3 4v6h6M3.5 10A8.5 8.5 0 1 1 5 17",about:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 7h.01M11 11h1v6h1",main:"M12 2 3 7v10l9 5 9-5V7Z M3 7l9 5 9-5 M12 12v10",south:"M2 9q4 0 7-5h6q3 5 7 5L22 10H2Z M6 10v8m12-8v8M10 18v-5h4v5M3 18h18M2 21h20M12 2v2",east:"M2 9q5-1 10-6 5 5 10 6H2ZM5 9v10h14V9M3 19h18M8 12v4M12 12v4M16 12v4",top:"M2 17q8-5 10-13 3 8 10 13H2ZM12 2v3M9 17l3-12 3 12 M3 20h18",frame:"M2 4h20v3H2z M3 8l3 4h12l3-4 M5 12v9h3v-9 M16 12v9h3v-9 M8 10h8",near:"M1 4h22M3 4v3q0 3 4 3h10q4 0 4-3V4 M7 4v4m10-4v4M5 10q0 5 5 5h4q5 0 5-5M9 15v6m6-6v6M12 4v8",section:"M2 12l10-9 10 9M5 10v11m14-11v11M5 12h14M8 9h8M9 12v9m6-9v9M2 21h20"},ta=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+Tb[i]+'"/></svg>';function _m(){let i=([e,t],n=!0)=>'<button type="button" id="'+e+'" title="'+t+'" aria-label="'+t+'">'+ta(e)+(n?"<span>"+t+"</span>":"")+"</button>";document.getElementById("tools").innerHTML=[["alignment","\u5B9E\u666F\u53E0\u5408"],["draw","\u56FE\u7EB8\u5BF9\u7167"],["photos","\u56FE\u518C"],["day","\u65E5\u7167"],["wide","\u5168\u5C4F"]].map(e=>i(e,e[0]!=="wide")).join(""),document.getElementById("stack").innerHTML=[["layers","\u6784\u4EF6\u5206\u5C42"],["pins","\u6784\u4EF6\u6807\u6CE8"],["rotate","\u81EA\u52A8\u65CB\u8F6C"],["home","\u6062\u590D\u5168\u666F"]].map(e=>i(e,!1)).join(""),document.querySelector("nav").innerHTML=[["main","\u5168\u666F"],["south","\u6B63\u9762"],["east","\u4FA7\u9762"],["top","\u5C4B\u9876"],["frame","\u6881\u67F1"],["near","\u6597\u6831"],["section","\u5854\u5185"]].map(([e,t])=>'<button data-preset="'+e+'">'+ta(e)+t+"</button>").join(""),document.getElementById("about").innerHTML=ta("about")+"<span>\u56FE\u5F55\u8BF4\u660E</span>",matchMedia("(pointer:coarse)").matches&&(document.getElementById("help").innerHTML="\u5355\u6307\u65CB\u8F6C<i></i>\u53CC\u6307\u7F29\u653E\u4E0E\u5E73\u79FB")}function xm(i){if(!(!i.map||!i.normalMap||!i.vertexColors)){if(i.name==="stone_rock6"){i.customProgramCacheKey=()=>"dado-coping",i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <color_vertex>",`
        #include <color_vertex>
        if(abs(position.z-12.759)<.003&&position.y>4.37&&position.y<4.46)
          vColor.rgb*=vec3(.35,.30,.28);
      `)};return}i.name!=="stone2_brick19"||!i.roughnessMap||!i.metalnessMap||(i.customProgramCacheKey=()=>"brick-skirt",i.onBeforeCompile=e=>{qt(e);let t=`varying vec2 vSkirt;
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
    `)})}}var ym="getDirectionalLightInfo( directionalLight, directLight );",Eb=Xe.lights_fragment_begin.replace(ym,`
  ${ym}
  #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
    directLight.color *= access;
  #endif
`);function ku(i){i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_begin>",Eb).replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      reflectedLight.indirectDiffuse*=access;
      reflectedLight.indirectSpecular*=access;
    `)}function Ab(i){i.customProgramCacheKey=()=>"porch-plaster",i.onBeforeCompile=e=>{qt(e),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`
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
    `),ku(e)}}var Cb=new Set(["post_red61","red_red62","cedar_wood63","timber_wood64","edge_wood65","postlit_red66"]);function Rb(i){let e=i.name==="edge_wood65";i.customProgramCacheKey=()=>"window-wood",i.onBeforeCompile=t=>{let n=`varying vec3 vReveal;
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
    `),ku(t)}}function Ib(i){i.customProgramCacheKey=()=>"porch-posts",i.onBeforeCompile=e=>{qt(e),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`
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
    `),ku(e)}}function bm(i){i.map&&(i.name==="wall"&&i.userData.surface==="render"?Ab(i):i.userData.surface==="porch"?Ib(i):Cb.has(i.name)&&Rb(i))}var Mm=`
  vec2 limits=p.y<13.?vec2(11.730,18.012):p.y<19.?vec2(11.369,15.673):
      p.y<28.?vec2(10.883,14.899):p.y<37.?vec2(10.378,14.015):
      p.y<45.?vec2(9.832,13.188):vec2(1.332,12.548);
  float run=p.z-limits.x;
  float toLip=limits.y-p.z;
`;function Pb(i,e){i.customProgramCacheKey=()=>"roof-tiles",i.onBeforeCompile=t=>{t.uniforms.tileBase={value:e?[.325,.322,.305]:[.22,.221,.214]},t.uniforms.tileGain={value:e?[1.045,.78]:[.95,1.32]},qt(t),t.fragmentShader=`uniform vec3 tileBase;
uniform vec2 tileGain;
`+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 p=vLocalPoint;
      ${Mm}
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
      float footprint=length(vec2(dFdx(p.x),dFdy(p.x)));
      float farView=smoothstep(.064,.154,footprint);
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
        float relief=tileGain.x>1. ? .26 : -.055;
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
      roughnessFactor=clamp(roughnessFactor+.10*patina-.074*waterline,.68,1.);
    `)}}function Lb(i){i.customProgramCacheKey=()=>"roof-mortar",i.onBeforeCompile=e=>{qt(e);let t=`varying vec3 vApron;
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
      ${Mm}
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
    `)}}function Db(i,e){i.customProgramCacheKey=()=>"hip-courses",i.onBeforeCompile=t=>{t.uniforms.hipCover={value:e?1:0},t.fragmentShader=`uniform float hipCover;
`+t.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float span=mix(vMapUv.y*6.,vMapUv.x*2.37,hipCover);
      float width=fwidth(span);
      float detail=1.-smoothstep(.20,.62,width);
      float joint=fract(span+.5)-.5;
      float edge=mix(.132,.064,hipCover);
      float hollow=1.-smoothstep(.014,edge,abs(joint));
      float rim=1.-smoothstep(.0,edge,abs(joint-edge));
      float contrast=mix(1.,.78,hipCover);
      diffuseColor.rgb*=mix(vec3(.87,.87,.86),vec3(.98,.97,.94),hipCover)
                        *(1.+contrast*detail*(.14*rim-.38*hollow));
    `)}}function Sm(i){if(!i.map||!i.normalMap)return;let e=i.userData.surface;(i.name==="course"||i.name==="cap2_ceramic47")&&Db(i,i.name!=="course"),(e==="roll"||e==="pan")&&Pb(i,e==="roll"),i.name==="ridge_lime44"&&i.roughnessMap&&i.metalnessMap&&Lb(i)}var wm=`varying vec4 vRail;
varying vec2 vRailEnds;
`;function Tm(i){i.userData.surface!=="balustrade"||!i.map||(i.customProgramCacheKey=()=>"balustrade-joints",i.onBeforeCompile=e=>{e.vertexShader=wm+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 course = position.y<23. ? vec4(19.405,2.135,5.14453,18.375)
        : position.y<32. ? vec4(28.148,1.9475,4.98506,27.128)
        : position.y<40. ? vec4(36.879,1.8975,4.76139,35.869)
        : vec4(44.690,1.851,4.51079,43.690);
      vRail=vec4(position.x,course.x-position.y,position.y-course.w,course.y);
      vRailEnds=vec2(course.z,uv.y*2304.);
    `),e.fragmentShader=wm+e.fragmentShader.replace("#include <map_fragment>",`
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
    `)})}var Em={value:1};function Am(i,e){Em.value=i?Math.exp(-10*e):0}var Ub=`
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
`,Nb=`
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
  diffuseColor.rgb*=vec3(1.,.987,.965)*(1.+.28*dust-.26*soil);
  float stoneSky=shelter*(1.-nearFoot);
`,Fb=`
  vec3 p=vTowerPoint;
  float along=p.x+.71*p.z;
  float cloud=mottling(vec2(along*.83,p.y*1.35));
  float streak=stain(vec2(along*8.37,p.y*.94));
  float gritLine=stain(vec2(along*35.,p.y*23.));
  float rise=p.y-step(1.64865,p.y)*1.64866;
  float damp=1.-smoothstep(.02,.39,rise+.13*cloud+.066*streak+.033*gritLine);
  float salt=1.-smoothstep(.0,.105,abs(rise-.265+.16*cloud+.042*streak));
  diffuseColor.rgb*=vec3(.99,.966,.94)*(1.+.256*cloud+.091*streak+.06*salt)
    *mix(vec3(1.),vec3(.69,.71,.75),damp);
  float stoneSky=1.-.43*exp(-max(0.,rise)*15.)-.135*damp;
`;function Cm(i,e){qt(i),e&&Object.assign(i.uniforms,{porchContact:Em,courtExposure:Gh,seatContact:Wh}),i.fragmentShader=(e?Ub:"")+i.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    ${e?Nb:Fb}
  `).replace("#include <lights_fragment_end>",`
    #include <lights_fragment_end>
    reflectedLight.indirectDiffuse*=stoneSky;
    reflectedLight.indirectSpecular*=stoneSky;
  `)}function Rm(i){let e=i.userData.surface==="dais-paving";if(!e&&i.userData.surface!=="ashlar"||!i.map||!i.normalMap||!i.roughnessMap)return;let t=`varying vec2 vGrain;
varying vec2 vDaisAxis;
`,n=e?"vec2(3072.,2048.)":"vec2(4096.,3072.)",s=e?"vec2(2848.,8.)":"vec2(10.)";i.customProgramCacheKey=()=>e?"coping-plan":"dressed-ashlar",i.onBeforeCompile=r=>{Cm(r,e),r.vertexShader=t+r.vertexShader.replace("#include <uv_vertex>",`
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
    `)}}function Im(i){i.onBeforeCompile=e=>{e.vertexShader=`varying vec2 vFoot;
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
    `)}}function Pm(){let i=new WeakSet;return e=>{if(!i.has(e)){i.add(e),Rm(e),xm(e),Yp(e),Sm(e),Bp(e),Ep(e),bm(e),Xp(e),Tm(e),bp(e);for(let t of new Set([e.map,e.normalMap,e.roughnessMap,e.metalnessMap]))t&&(t.anisotropy=4)}}}var Vu={nw3:{size:[1556,652],ends:[[124,546],[1432,300]],marks:[158,547,193,550,230,558,260,552,290,549,321,548,358,538,389,540,422,530,453,524,484,519,516,520,548,508,586,499,618,495,654,487,687,489,719,492,749,481,783,471,820,468,851,466,883,464,915,457,952,445,985,438,1022,424,1059,420,1093,412,1126,404,1157,401,1195,391,1229,383,1255,380,1288,371,1319,356,1345,343,1376,329]},nw4:{size:[1424,622],ends:[[113,445],[1311,170]],marks:[143,449,184,447,216,451,249,452,290,443,320,433,352,431,381,428,417,419,446,418,479,412,511,402,544,403,580,388,616,378,649,373,683,358,715,354,753,349,782,338,816,330,851,325,886,317,920,307,952,305,983,296,1013,301,1050,283,1084,268,1115,264,1145,253,1172,239,1204,224,1236,210,1266,183]},nw5:{size:[1354,620],ends:[[108,453],[1246,162]],marks:[134,454,171,455,203,459,238,458,275,453,308,448,338,446,372,443,404,435,440,426,478,414,513,404,546,400,586,392,624,391,657,379,691,370,725,363,757,355,797,337,833,336,868,318,904,308,942,294,974,284,1009,282,1049,259,1090,245,1125,232,1157,224,1196,192]},ne0:{size:[2680,1124],ends:[[214,504],[2467,571]],marks:[268,519,313,540,354,550,396,561,439,568,486,574,532,579,581,585,627,590,679,593,727,596,776,598,824,601,870,603,917,605,965,608,1015,610,1064,611,1112,612,1159,613,1205,614,1254,614,1302,614,1352,614,1400,615,1449,615,1499,616,1549,616,1597,617,1644,618,1690,619,1735,619,1782,620,1830,621,1879,619,1927,617,1973,615,2020,613,2068,610,2114,608,2162,605,2205,600,2253,594,2298,589,2344,579,2392,568,2435,558],estimated:[2435]},ne1:{size:[2014,844],ends:[[161,413],[1854,410]],marks:[201,415,232,408,271,425,305,425,341,425,375,425,411,426,447,427,486,428,525,429,562,430,603,431,643,430,683,430,719,429,755,430,795,432,834,433,871,434,907,435,944,435,983,436,1019,437,1058,438,1098,439,1135,440,1171,442,1207,442,1245,442,1282,442,1320,442,1355,442,1392,442,1431,442,1469,441,1505,441,1543,440,1580,439,1618,437,1654,436,1692,431,1723,427,1757,418,1792,408,1832,402],estimated:[201,1832]},ne2:{size:[1538,644],ends:[[122,294],[1416,331]],marks:[142,298,171,302,197,307,230,311,262,315,293,318,326,322,358,325,389,326,420,327,453,327,485,328,516,329,547,330,577,330,608,331,639,332,670,333,700,334,732,335,764,336,795,337,827,339,857,340,887,341,918,343,949,343,981,344,1011,344,1043,345,1076,346,1108,347,1139,347,1171,348,1203,349,1236,350,1266,351,1296,350,1327,349,1356,342,1382,335],estimated:[142]},ne3:{size:[1222,512],ends:[[97,243],[1125,255]],marks:[125,250,148,255,172,256,198,257,224,259,250,260,275,261,300,261,325,262,352,262,378,263,404,263,430,264,455,264,481,265,506,265,532,266,559,266,584,267,610,266,635,266,663,265,690,264,716,263,743,262,767,262,791,263,816,264,843,265,868,265,894,266,919,267,947,268,975,268,1001,269,1026,269,1051,269,1077,263,1101,257],estimated:[125]},ne4:{size:[1030,432],ends:[[82,204],[949,212]],marks:[101,206,127,208,150,211,172,214,196,216,219,219,240,221,264,221,288,221,311,221,334,222,358,223,381,224,406,225,430,226,453,227,477,227,500,227,524,227,546,227,569,227,592,228,616,228,639,228,663,228,687,228,710,228,733,227,758,226,781,225,805,224,830,223,852,222,876,220,898,217,920,214],estimated:[101]},ne5:{size:[894,374],ends:[[71,172],[823,180]],marks:[103,176,124,182,147,189,167,191,187,193,207,196,227,197,249,197,270,198,292,199,313,200,336,200,358,201,380,202,402,202,424,202,445,202,467,202,489,202,511,201,533,201,554,200,577,199,599,199,621,198,643,198,665,197,687,196,707,195,728,193,747,192,768,191,789,189,807,187],estimated:[103,807]},sw0:{size:[1504,630],ends:[[120,292],[1385,299]]},sw1:{size:[1140,478],ends:[[91,217],[1050,242]],marks:[117,222,138,226,159,231,181,235,200,236,221,237,244,238,268,239,288,240,310,241,334,242,356,242,378,243,401,244,424,245,446,246,469,247,490,248,515,249,536,250,559,251,583,252,606,253,628,254,650,255,671,256,694,256,717,257,740,257,762,258,785,258,807,258,830,259,854,259,875,260,897,260,919,260,936,261,958,260,980,255,1001,251,1021,248]},sw2:{size:[940,394],ends:[[75,201],[865,187]],marks:[95,201,114,202,130,202,147,202,164,202,182,202,201,203,219,203,239,203,259,203,277,204,295,204,314,204,334,205,351,205,369,205,388,206,408,206,428,206,446,207,466,207,485,207,502,208,520,208,537,208,555,207,573,207,591,206,610,206,627,205,646,205,665,204,683,204,700,203,717,202,736,200,755,198,775,196,793,194,812,192,830,191,848,189]},sw3:{size:[786,330],ends:[[63,162],[724,168]],marks:[83,162,101,162,116,163,131,163,150,163,164,163,180,163,197,163,213,164,231,164,248,164,265,165,281,165,298,165,313,165,331,166,348,166,365,166,382,166,397,167,413,167,433,167,450,167,465,166,483,166,500,166,517,165,534,165,550,165,567,164,584,164,600,164,617,164,635,163,648,163,665,164,680,165,697,166]},sw4:{size:[654,274],ends:[[52,140],[602,127]],marks:[67,141,81,142,96,143,111,144,127,145,145,146,161,147,176,147,190,147,205,147,220,147,235,147,250,147,265,147,280,147,295,146,310,146,325,146,340,146,354,146,369,146,383,146,397,146,412,146,427,145,442,144,457,143,472,142,488,141,503,140,517,139,530,138,545,136,560,134,574,131,587,129]},sw5:{size:[564,236],ends:[[45,118],[520,112]],marks:[69,119,83,120,97,121,111,121,126,122,140,123,155,124,169,124,184,124,199,124,214,124,229,124,243,124,258,125,274,125,288,125,303,125,318,125,333,125,348,124,363,124,378,123,393,122,407,122,422,121,437,121,452,120,466,119,481,117,496,115]}};var Bb=[[2.952,.523],[4.088,.335],[3.703,.364],[3.267,.255],[2.919,.416],[2.852,.5]];function kt(i,e,t,n,s=!1){let r=t==="by-sa"?"CC BY-SA":"CC BY",o=(a,l)=>`<a href="${a}" target="_blank" rel="noopener noreferrer">${l}</a>`;return"\u6444\u5F71 \xA9 "+o("https://commons.wikimedia.org/wiki/File:"+e,i)+(s?"\uFF0C\u88C1\u8FB9":"\uFF0C\u7F29\u653E")+"\u53CA\u53E0\u5408\u56FE\u91C7\u7528 "+o("https://creativecommons.org/licenses/"+t+"/"+n+"/",r+" "+n)+"\u3002"}var Ur=[{id:"air",label:"\u822A\u62CD",title:"\u897F\u5357\u4FA7\u822A\u62CD",size:[1440,1980],full:"\u5168\u5854",caption:"\u6CBF\u74E6\u5784\u5F80\u4E0A\u770B\uFF0C\u6D45\u8272\u7684\u6536\u53E3\u4E0E\u6DF1\u7070\u74E6\u5761\u5728\u8FD9\u91CC\u5206\u5F00\u3002\u53EF\u62D6\u52A8\u5206\u754C\u7EBF\u6BD4\u8F83\u5C4B\u9762\u8FDB\u6DF1\u3002",credit:kt("Charlie fong","Pagoda_of_Fogong_Temple_at_Dust.jpg","by-sa","4.0",!0),spots:[["\u5854\u9876",720,481,806,414,"\u4E94\u5C42\u4FDD\u7559\u5B9E\u6D4B\u69EB\u4F4D\uFF0C\u5916\u6A90\u8F83\u7F13\uFF0C\u5F80\u810A\u69EB\u9010\u6BB5\u53D8\u9661\u3002"],["\u4E2D\u6BB5",723,937,804,483,"\u4F9D\u5256\u9762\u53CA\u822A\u62CD\u4F30\u8BFB\uFF0C\u4E09\u3001\u56DB\u5C42\u4E3B\u5761\u7684\u5E73\u5747\u5761\u89D2\u7EA6\u4E3A 25\xB0\u300127\xB0\u3002"],["\u4E0B\u6A90",724,1473,1038,567,"\u5BF9\u7167\u526F\u9636\u548C\u4E00\u5C42\u6B63\u6A90\u3002\u4E24\u9053\u5C4B\u9762\u7684\u4E0A\u7F18\u5206\u522B\u6536\u5728\u5854\u8EAB\u548C\u6697\u5C42\u5899\u811A\u3002"]]},{id:"side",label:"\u659C\u4FA7",title:"\u5317\u504F\u4E1C\u659C\u770B",size:[1152,2048],caption:"\u4ECE\u8F6C\u89D2\u5411\u4E24\u4FA7\u770B\uFF0C\u5C4B\u9762\u3001\u5E73\u5EA7\u548C\u680F\u6746\u4F9D\u6B21\u9519\u5F00\u3002\u4E0A\u4E0B\u5BF9\u7167\u4E09\u3001\u56DB\u5C42\u7684\u74E6\u53E3\u3002",credit:kt("Felix Filnkoessl","DSC08457_(48292912946).jpg","by-sa","2.0"),spots:[["\u4E0A\u6A90",557,438,754,553,"\u4E94\u5C42\u4E2D\u6BB5\u5E73\u7F13\uFF0C\u4E34\u8FD1\u89D2\u90E8\u518D\u626C\u8D77\u3002\u56DB\u5C42\u6A90\u89D2\u4E0B\u65B9\u80FD\u770B\u5230\u5E73\u5EA7\u7684\u677F\u6CBF\u3002"],["\u5E73\u5EA7",550,888,787,515,"\u6BCF\u9762\u4E09\u6839\u77ED\u67F1\u4E0E\u4E0B\u65B9\u6311\u5934\u5BF9\u9F50\u3002\u677F\u6CBF\u3001\u680F\u677F\u548C\u5706\u5F62\u6276\u624B\u5206\u522B\u5EFA\u6A21\u3002"],["\u526F\u9636",521,1320,845,395,"\u6CBF\u8F6C\u89D2\u770B\u4E24\u9053\u6A90\u7EBF\u3002\u526F\u9636\u8FDB\u6DF1\u8F83\u5927\uFF0C\u7FFC\u89D2\u62AC\u5347\u4E5F\u66F4\u660E\u663E\u3002"]]},{id:"up",label:"\u4EF0\u89C6",title:"\u897F\u5357\u5854\u89D2\u4EF0\u89C6",size:[1920,1280],caption:"\u6CBF\u753B\u9762\u4E2D\u592E\u7684\u89D2\u6881\u5411\u4E0A\u770B\uFF0C\u6BD4\u8F83\u516D\u9053\u7FFC\u89D2\u7684\u8D77\u7FD8\uFF0C\u4EE5\u53CA\u74E6\u53E3\u5411\u4E24\u4FA7\u5EF6\u4F38\u7684\u66F2\u7EBF\u3002",credit:kt("marroyo12","DSF9361-18_(24674014287).jpg","by","2.0"),spots:[["\u7FFC\u89D2",1014,264,1040,510,"\u4E09\u5C42\u8D77\u7FD8\u6700\u7F13\uFF0C\u56DB\u3001\u4E94\u5C42\u7531\u4E2D\u6BB5\u5411\u8F6C\u89D2\u9010\u6E10\u62AC\u9AD8\u3002"],["\u94FA\u4F5C",1030,630,1e3,560,"\u89D2\u6881\u7684\u4E0B\u65B9\u662F\u8F6C\u89D2\u94FA\u4F5C\u3002\u5404\u5C42\u94FA\u4F5C\u4FDD\u7559\u4EE3\u8868\u6027\u6784\u4EF6\uFF0C\u5C1A\u672A\u9010\u6735\u590D\u539F\u3002"],["\u6A90\u4E0B",1e3,981,1250,571,"\u62D6\u8FC7\u89D2\u6881\u7AEF\u5934\uFF0C\u89C2\u5BDF\u526F\u9636\u4E0E\u4E00\u5C42\u7FFC\u89D2\u7684\u66F2\u7387\u5DEE\u5F02\u3002"]]},{id:"north",label:"\u5317\u9762",title:"\u5317\u95E8\u8FD1\u4EF0",size:[1080,1440],caption:"\u4ECE\u5317\u95E8\u770B\u56DB\u5C42\u5E73\u5EA7\u548C\u516D\u9053\u6A90\u53E3\u3002\u6A21\u578B\u91C7\u7528\u89C4\u5219\u516B\u89D2\u5F62\uFF0C\u4FDD\u7559\u5B9E\u666F\u4E2D\u7684\u5DE6\u53F3\u5DEE\u5F02\u4F9B\u6BD4\u8F83\u3002",credit:kt("Yumeto","20250604_Ying_Xian_Muta_(081622).jpg","by-sa","4.0"),spots:[["\u4E0A\u6A90",552,171,671,361,"\u4ECE\u4E0B\u65B9\u770B\uFF0C\u74E6\u53E3\u4F1A\u906E\u4F4F\u4E0A\u5C42\u680F\u6746\u7684\u4E00\u90E8\u5206\u3002"],["\u5E73\u5EA7",555,606,653,440,"\u6D4B\u7ED8\u8868\u786E\u5B9A\u660E\u5C42\u5730\u683F\u5E95\u6807\u9AD8\uFF0C\u677F\u6CBF\u548C\u680F\u6746\u76F8\u5BF9\u9AD8\u5EA6\u7531\u5256\u9762\u53CA\u7167\u7247\u4F30\u8BFB\u3002"],["\u4E0B\u6A90",536,930,967,420,"\u5BF9\u7167\u526F\u9636\u98DE\u693D\u3001\u9762\u4E2D\u74E6\u5F53\u4E0E\u7FFC\u89D2\u3002\u7167\u7247\u4E24\u4FA7\u56E0\u900F\u89C6\u548C\u73B0\u72B6\u53D8\u5F62\u7565\u6709\u5DEE\u522B\u3002"]]},{id:"nw",label:"\u897F\u5317",title:"\u897F\u5317\u9762 \xB7 \u4E09\u9053\u6A90\u53E3",size:[2e3,1350],caption:"\u4ECE\u811A\u624B\u67B6\u4E0A\u65B9\u7684\u526F\u9636\u5F80\u4E0A\u770B\uFF0C\u4F9D\u6B21\u662F\u4E00\u5C42\u548C\u4E8C\u5C42\u3002\u6570\u74E6\u5F53\u65F6\uFF0C\u4E24\u7AEF\u5171\u7528\u7684\u89D2\u74E6\u53E6\u8BA1\u3002\u7167\u7247\u4E2D\u90E8\u5206\u74E6\u53E3\u53D7\u906E\u6321\uFF0C\u6A21\u578B\u6309\u6574\u5761\u5784\u8DDD\u4F30\u6392\u3002",credit:kt("\u6797\u9AD8\u5FD7","\u4E2D\u570B\u5C71\u897F\u592A\u539F\u53E4\u8E5F441.jpg","by-sa","4.0",!0),spots:[["\u526F\u9636",1200,1171,1050,254,"\u6A21\u578B\u6392 49 \u679A\u666E\u901A\u74E6\u5F53\uFF0C\u5916\u5F84\u7EA6 16.5 \u5398\u7C73\u3002\u7167\u7247\u53F3\u7AEF\u51FA\u753B\uFF0C\u7ED3\u5408\u76F8\u90BB\u673A\u4F4D\u4F30\u7B97\uFF0C\u53EF\u80FD\u76F8\u5DEE\u4E00\u679A\u3002","porch-row"],["\u4E00\u5C42",1200,856,1170,252,"\u4E24\u89D2\u4E4B\u95F4\u7EA6 42 \u679A\uFF0C\u5916\u5F84\u7EA6 16.5 \u5398\u7C73\u3002\u7AEF\u90E8\u7684\u74E6\u5F53\u4E0E\u89D2\u6881\u91CD\u53E0\uFF0C\u679A\u6570\u53EF\u80FD\u5DEE\u4E00\u679A\u3002","first-row"],["\u4E8C\u5C42",1150,294,1e3,265,"\u6A21\u578B\u6392 40 \u679A\uFF0C\u5916\u5F84\u7EA6 16.2 \u5398\u7C73\u3002\u53EF\u5728\u300C\u6A90\u4E0B\u300D\u7684\u4E8C\u5C42\u9009\u300C\u897F\u5317\u6A90\u300D\u770B\u4E24\u7AEF\u3002","second-row"]]},{id:"south",prefix:"compare",label:"\u5357\u6B63\u5C04",title:"\u5357\u7ACB\u9762",size:[1416,1888],full:"\u5168\u5854",caption:"\u53EF\u9010\u5C42\u9009\u62E9\u6A90\u53E3\uFF0C\u6BD4\u8F83\u9762\u4E2D\u51FA\u6311\u548C\u7FFC\u89D2\u8D77\u7FD8\u3002\u7EA2\u8272\u7F51\u683C\u6765\u81EA\u539F\u56FE\u3002",credit:'\u6B63\u5C04\u56FE \xA9 <a href="https://doi.org/10.3390/buildings14051472" target="_blank" rel="noopener noreferrer">Lu Shi \u7B49\uFF0C2024\uFF0C\u56FE 7</a>\uFF0C<a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>\uFF0C\u88C1\u8FB9\u5E76\u7B49\u6BD4\u914D\u51C6\u3002',measures:Bb,spots:[["\u526F\u9636",708,1602,1060],["\u4E00\u5C42",708,1480,930],["\u4E8C\u5C42",708,1250,890],["\u4E09\u5C42",708,1020,836],["\u56DB\u5C42",708,800,792,null,null,"apron"],["\u4E94\u5C42",708,600,750],["\u5239\u5EA7",682,430,220,158,"\u7816\u53F0\u4E0A\u7684\u5C0F\u6D1E\u671D\u5411\u897F\u5357\u3002\u62D6\u52A8\u5206\u754C\u7EBF\uFF0C\u89C2\u5BDF\u6D1E\u53E3\u4E0B\u6CBF\u4E0E\u74E6\u5784\u4EA4\u63A5\u5904\u3002","spire"]]}];var zb=Ur.find(i=>i.id==="nw"),Lm=["\u526F\u9636","\u4E00\u5C42","\u4E8C\u5C42","\u4E09\u5C42","\u56DB\u5C42","\u4E94\u5C42"],Um={nw:["\u897F\u5317","\u5317\u7AEF","\u897F\u7AEF",kt("Zhangzhugang","Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-10-29.jpg","by-sa","3.0",!0)],ne:["\u4E1C\u5317","\u4E1C\u7AEF","\u5317\u7AEF",kt("Yumeto","20250604_Ying_Xian_Muta_(081325).jpg","by-sa","4.0",!0)],sw:["\u897F\u5357","\u897F\u7AEF","\u5357\u7AEF",kt("\u6797\u9AD8\u5FD7","\u4E2D\u570B\u5C71\u897F\u592A\u539F\u53E4\u8E5F431.jpg","by-sa","4.0",!0)]},ac={nw3:"\u5317\u7AEF\u89D2\u74E6\u53D7\u900F\u89C6\u538B\u7F29\uFF0C\u7ED3\u5408\u53E6\u4E00\u5F20\u897F\u9762\u8FD1\u7167\u6838\u5BF9\u3002",nw4:"\u4ECE\u5317\u7AEF\u6570\u7B2C\u4E5D\u5784\u7684\u5F53\u9762\u6709\u6697\u7F3A\u53E3\uFF0C\u4E24\u4FA7\u6EF4\u6C34\u4ECD\u8FDE\u7EED\u3002",nw5:"\u5317\u7AEF\u4E0E\u89D2\u74E6\u91CD\u53E0\uFF0C\u6309\u540C\u5C42\u53E6\u4E00\u89D2\u5EA6\u4F30\u6392\u3002",ne0:"\u89D2\u9970\u6321\u4F4F\u4E86\u4E24\u7AEF\uFF0C\u56FE\u4E2D\u865A\u7EBF\u8868\u793A\u4F30\u8BFB\u4F4D\u7F6E\u3002",ne1:"\u4E1C\u7AEF\u6709\u4E00\u679A\u88AB\u906E\u6321\uFF0C\u7ED3\u5408\u504F\u4E1C\u673A\u4F4D\u4F30\u6392\u3002",ne2:"\u9760\u8FD1\u4E24\u7AEF\u7684\u51E0\u5784\u6BD4\u4E2D\u95F4\u5BC6\uFF0C\u6EF4\u6C34\u4E5F\u968F\u4E4B\u6536\u7A84\u3002",ne3:"\u4E1C\u7AEF\u89D2\u74E6\u4E0E\u7B2C\u4E00\u679A\u76F8\u90BB\uFF0C\u7ED3\u5408\u5317\u9762\u659C\u89C6\u6838\u5BF9\u3002",ne4:"\u5317\u7AEF\u53D7\u906E\u6321\uFF0C\u8BA1\u6570\u53EF\u80FD\u76F8\u5DEE\u4E00\u679A\u3002",ne5:"\u6700\u5916\u4E00\u5784\u7684\u8F6E\u5ED3\u8F83\u6A21\u7CCA\uFF0C\u7EB9\u6837\u501F\u7528\u4E0B\u5C42\u8FD1\u7167\u3002",sw0:"\u811A\u624B\u67B6\u906E\u6321\uFF0C\u53E6\u636E\u65E0\u67B6\u659C\u7167\u4F30\u6392\uFF0C\u53EF\u80FD\u76F8\u5DEE\u4E24\u679A\u3002",sw1:"\u5411\u5357\u7AEF\u770B\uFF0C\u6EF4\u6C34\u7684\u5F27\u7EBF\u968F\u7B52\u74E6\u9010\u6E10\u62AC\u8D77\u3002",sw2:"\u6309\u7B52\u74E6\u4E2D\u7EBF\u590D\u6838\u4E24\u7FFC\uFF0C\u7AEF\u90E8\u8BA1\u6570\u53EF\u80FD\u76F8\u5DEE\u4E00\u679A\u3002",sw3:"\u89D2\u74E6\u4E0E\u666E\u901A\u74E6\u5F53\u7684\u5206\u754C\u6A21\u7CCA\uFF0C\u4F30\u8BFB\u4E3A 38 \u81F3 39 \u679A\u3002",sw4:"\u6CBF\u5706\u5F53\u4E0B\u65B9\u7684\u660E\u6697\u76F8\u95F4\u5904\u590D\u6838\u95F4\u8DDD\uFF0C\u89D2\u7AEF\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",sw5:"\u89D2\u74E6\u4E0E\u4E24\u65C1\u7684\u7B52\u74E6\u7565\u6709\u91CD\u53E0\uFF0C\u7AEF\u90E8\u53EF\u80FD\u5DEE\u4E00\u679A\u3002"},Dm=i=>Number((i/10).toFixed(1));function kb(i){let e=i.slice(0,2),t=Number(i[2]),n=e.toUpperCase(),[s,r,o,a]=Um[e],{size:l,ends:c,marks:u,estimated:h}=Vu[i],f=Di.counts[n][t],d=Dm(Di.diameters[n][t]),g=Dm(2*Math.tan(Math.PI/8)*Di.eaveRadiusMm[t]/(f+1)),[[v,m],[p,w]]=c,b=p-v,y=`\u6BCF\u5761\u7EA6 ${f} \u679A\uFF0C\u89D2\u74E6\u53E6\u8BA1\u3002\u5916\u5F84\u7EA6 ${d} \u5398\u7C73\uFF0C\u4E2D\u6BB5\u4E2D\u5FC3\u8DDD\u7EA6 ${g} \u5398\u7C73\u3002\u5747\u636E\u7167\u7247\u4F30\u7B97\u3002`,E=u?.[2*Math.floor(f/2)+1]??(m+w)/2,C=[[r,v+.085*b,m,.31*b,.19*b,ac[i]+" \u4E24\u679A\u5706\u5F53\u4E4B\u95F4\u7684\u51F9\u5F27\u4E3A\u6EF4\u6C34\u3002","left-end"],["\u4E2D\u6BB5",(v+p)/2,E,.38*b,.19*b,y,"row"],[o,p-.085*b,w,.31*b,.19*b,ac[i]+" \u6700\u5916\u4E00\u7247\u6EF4\u6C34\u6536\u5728\u89D2\u74E6\u4E0B\u65B9\u3002","right-end"]];return i==="nw4"&&(C[0]=[r,u[14],u[15],b*.36,b*.205,ac[i],"left-end"]),{id:i,face:e,level:t,marks:u,estimated:h,full:"\u6574\u5761",size:l,spots:C,credit:a,direction:Lm[t],title:s+"\u9762 \xB7 "+Lm[t],caption:y+ac[i],view:{nw4:"nw-high",ne2:"ne-tile",sw3:"sw-tile"}[i]}}var na=[{...zb,direction:"\u4E0B\u4E09\u6A90",face:"nw",level:0},...Object.keys(Vu).map(kb)];function Nm(i){return Object.entries(Um).map(([e,[t]])=>({id:(na.find(s=>s.face===e&&s.level===i.level)??na[0]).id,label:t+"\u9762",face:e}))}function Fm(i){let[e,t]=i.size,n=i.marks,s=e/(n.length/2+1)*.84,r=[];for(let o=0;o<n.length;o+=2){let a=n[o],l=n[o+1],c=o/2+1,u=n.length/2,h=c===1||c===u||c%5===0&&u-c>1,f=l>t-2.1*s?-1:1,d=h?1.25:.87,g=i.estimated?.includes(a)?' stroke-dasharray="4 3"':"";r.push(`<path d="M${a} ${l+.42*s*f} V${l+d*s*f}"${g}/>`),h&&r.push(`<text x="${a}" y="${l+1.83*s*f}">${c}</text>`)}return`<svg aria-hidden="true" hidden class="fo-ticks" viewBox="0 0 ${e} ${t}" stroke-width="${s*.085}" font-size="${s*.8}">${r.join("")}</svg>`}var Ni=i=>kt("Zhangzhugang","Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_"+i+".jpg","by-sa","3.0",!0),Om=i=>kt("ScareCriterion12","\u5E94\u53BF\u6728\u58542020_("+i+").jpg","by-sa","4.0"),Nr=[{id:"e0",label:"\u526F\u9636",title:"\u526F\u9636 \xB7 \u5357\u9762\u4E1C\u7AEF",size:[1280,852],caption:"\u53F3\u4E0B\u65B9\u53EF\u4EE5\u770B\u5230\u300C\u91D1\u5149\u666E\u7167\u300D\u533E\u3002\u7531\u6B63\u4E2D\u7684\u5706\u67F1\u5411\u4E0A\u770B\uFF0C\u8F6C\u89D2\u94FA\u4F5C\u5411\u5357\u9762\u548C\u4E1C\u5357\u9762\u4F38\u51FA\u3002",credit:kt("Gisling","Fogong_temple_corner_dougong.JPG","by","3.0"),spots:[["\u89D2\u6881",640,152,560,300,"\u6CBF\u89D2\u6881\u4E0B\u7F18\u770B\u5411\u6A90\u53E3\u3002\u5B9E\u666F\u4E2D\u7684\u60AC\u94CE\u906E\u4F4F\u4E86\u4E00\u90E8\u5206\u6881\u5934\u3002"],["\u8F6C\u89D2\u94FA\u4F5C",650,511,904,440,"\u6CBF\u89D2\u67F1\u5411\u4E0A\u770B\u3002\u5148\u5BF9\u7167\u4E0B\u5C42\u77ED\u6831\u4E0A\u7684\u4E24\u53EA\u6597\uFF0C\u518D\u770B\u4E0A\u5C42\u957F\u6831\u4F38\u5411\u4E24\u4FA7\u7684\u5F27\u5EA6\u3002","bracket"],["\u693D\u5934",225,157,444,275,"\u4E0A\u6392\u65B9\u5934\u4E3A\u98DE\u5B50\uFF0C\u4E0B\u6392\u5706\u5934\u4E3A\u6A90\u693D\u3002\u6CBF\u5DE6\u4FA7\u6A90\u53E3\u770B\u693D\u5217\u5982\u4F55\u8F6C\u5411\u89D2\u6881\u3002"]]},{id:"e1",label:"\u4E00\u5C42",view:"east-eave",title:"\u4E00\u5C42 \xB7 \u4E1C\u9762\u5357\u7AEF",size:[1400,860],caption:"\u56FE\u4E2D\u5411\u53F3\u5EF6\u4F38\u7684\u662F\u4E1C\u9762\u6B63\u6A90\uFF0C\u5411\u5DE6\u9000\u53BB\u7684\u662F\u4E1C\u5357\u9762\u3002\u4E0A\u65B9\u4E3A\u4E8C\u5C42\u5E73\u5EA7\uFF0C\u4E0B\u65B9\u4E3A\u526F\u9636\u74E6\u9876\u3002",credit:kt("Yumeto","20250604_Ying_Xian_Muta_(081247).jpg","by-sa","4.0",!0),spots:[["\u4E0A\u4E0B\u94FA\u4F5C",865,393,681,519,"\u74E6\u53E3\u4E0A\u65B9\u662F\u4E8C\u5C42\u5E73\u5EA7\u7684\u4E09\u9053\u659C\u6831\u3002\u4E0B\u65B9\u6CBF\u89D2\u67F1\u5411\u4E0A\u770B\uFF0C\u53EF\u89C1\u4E00\u5C42\u53CC\u4E0B\u6602\u548C\u89D2\u6881\u4E0B\u7684\u77ED\u51FA\u5934\u3002","bracket"],["\u89D2\u6881",674,500,530,372,"\u4ECE\u7FFC\u89D2\u5411\u53F3\u4E0B\u65B9\u770B\uFF0C\u89D2\u6881\u4F38\u51FA\u89D2\u67F1\u4E2D\u7EBF\u3002\u89D2\u67F1\u4E0B\u90E8\u88AB\u526F\u9636\u5C4B\u9876\u906E\u6321\u3002"],["\u67F1\u5934",1028,552,528,374,"\u4ECE\u4E1C\u9762\u5357\u7AEF\u89D2\u67F1\u5F80\u53F3\u6570\uFF0C\u7B2C\u4E00\u6839\u6A90\u67F1\u7684\u94FA\u4F5C\u5C45\u4E2D\u3002\u6CBF\u680C\u6597\u3001\u4E0B\u6602\u548C\u800D\u5934\u81EA\u4E0B\u800C\u4E0A\u770B\uFF0C\u67F1\u8EAB\u88AB\u526F\u9636\u74E6\u9876\u906E\u6321\u3002","column"],["\u8865\u95F4",1220,566,356,322,"\u67F1\u5934\u53F3\u4FA7\u662F\u4E1C\u9762\u5F53\u5FC3\u95F4\u7684\u8865\u95F4\u94FA\u4F5C\u3002\u89C2\u5BDF\u680C\u6597\u4E0B\u65B9\u7684\u77ED\u7ACB\u6728\uFF0C\u4EE5\u53CA\u680C\u6597\u4E0E\u65C1\u8FB9\u67F1\u5934\u7684\u9AD8\u5DEE\u3002","bay"],["\u4FA7\u9762\u5E03\u693D",345,535,474,323,"\u6CBF\u4E1C\u5357\u9762\u659C\u5411\u4E0A\u770B\uFF0C\u65B9\u98DE\u5B50\u5934\u4E0E\u5706\u693D\u5934\u5206\u6210\u4E24\u6392\uFF0C\u5728\u7FFC\u89D2\u5904\u6E10\u6B21\u8F6C\u5411\u3002"]]},{id:"e2",label:"\u4E8C\u5C42",direction:"\u4E1C\u6A90\u5357\u7AEF",title:"\u4E8C\u5C42 \xB7 \u4E1C\u5357\u9762\u4E0E\u4E1C\u9762\u8F6C\u89D2",size:[1500,968],caption:"\u4E2D\u95F4\u4E3A\u89D2\u67F1\uFF0C\u5DE6\u4FA7\u4E3A\u4E1C\u5357\u9762\uFF0C\u53F3\u4FA7\u4E3A\u4E1C\u9762\u3002\u6CBF\u89D2\u67F1\u770B\u5411\u4E24\u4FA7\uFF0C\u6BD4\u8F83\u659C\u51FA\u7684\u4E24\u7EC4\u6602\u5634\u3002",credit:Om(6),spots:[["\u4FA7\u6602",432,448,495,348,"\u5DE6\u4FA7\u4E24\u9053\u6602\u5634\u5728\u89D2\u67F1\u4E0E\u90BB\u67F1\u4E4B\u95F4\u3002\u5B9E\u666F\u4E24\u7FFC\u7A0D\u6709\u6B6A\u95EA\uFF0C\u6A21\u578B\u6309\u5BF9\u79F0\u5173\u7CFB\u5E03\u7F6E\u3002","side-ang"],["\u89D2\u6881",755,208,580,400,"\u89C2\u5BDF\u89D2\u6881\u5934\u548C\u5706\u693D\u7684\u76F8\u5BF9\u9AD8\u5EA6\uFF0C\u4EE5\u53CA\u8F6C\u89D2\u4E24\u4FA7\u7684\u6A90\u693D\u5982\u4F55\u6536\u5934\u3002"],["\u680C\u6597",756,690,535,360,"\u89D2\u67F1\u4E0A\u65B9\u7684\u680C\u6597\u627F\u6258\u7B2C\u4E00\u8DF3\u3002\u770B\u4E24\u4FA7\u6A2A\u6831\u5982\u4F55\u5411\u4E0A\u6258\u4F4F\u659C\u51FA\u7684\u6602\u3002"]]},{id:"e3",label:"\u4E09\u5C42",direction:"\u897F\u7AEF\u8FD1\u770B",title:"\u4E09\u5C42 \xB7 \u5357\u9762\u897F\u7AEF",size:[1536,984],caption:"\u753B\u9762\u53F3\u4FA7\u60AC\u300C\u91CA\u8FE6\u5854\u300D\u533E\u7684\u662F\u5357\u9762\uFF0C\u5DE6\u4FA7\u4E3A\u897F\u5357\u9762\u3002\u4E09\u5C42\u6A90\u4E0A\u53EF\u89C1\u56DB\u5C42\u5E73\u5EA7\u3002",credit:Ni("13-01-44"),spots:[["\u8F6C\u89D2\u94FA\u4F5C",801,692,594,406,"\u5148\u627E\u89D2\u67F1\u6B63\u4E0A\u65B9\u7684\u680C\u6597\uFF0C\u518D\u770B\u89D2\u6881\u5934\u5411\u53F3\u4F38\u51FA\u7684\u8DDD\u79BB\u3002","bracket"],["\u8865\u95F4",278,708,387,307,"\u897F\u5357\u9762\u4E24\u67F1\u4E4B\u95F4\u7684\u659C\u6831\u5411\u5DE6\u53F3\u5C55\u5F00\u3002\u4E0B\u65B9\u7684\u5F69\u7ED8\u6A2A\u678B\u53EF\u4EE5\u5E2E\u52A9\u8FA8\u8BA4\u67F1\u95F4\u4F4D\u7F6E\u3002"],["\u5E73\u5EA7",797,214,710,382,"\u56DB\u5C42\u5E73\u5EA7\u4E0B\u7684\u94FA\u4F5C\u627F\u6258\u697C\u677F\u3002\u4ECE\u89D2\u671B\u67F1\u5411\u4E0B\u770B\uFF0C\u659C\u6831\u5206\u5411\u4E24\u9762\uFF0C\u6A2A\u6831\u5728\u540E\u65B9\u627F\u6258\u697C\u677F\u3002","deck"]]},{id:"e4",label:"\u56DB\u5C42",direction:"\u5357\u9762\u5168\u666F",title:"\u56DB\u5C42 \xB7 \u5357\u9762\u659C\u770B",size:[1600,960],caption:"\u753B\u9762\u6B63\u4E2D\u60AC\u300C\u5929\u4E0B\u5947\u89C0\u300D\u6A2A\u533E\u3002\u7531\u5DE6\u4FA7\u7FFC\u89D2\u6CBF\u693D\u5217\u770B\u5411\u53F3\u8FB9\u89D2\u67F1\u3002",credit:Ni("12-54-43"),spots:[["\u7FFC\u89D2\u5E03\u693D",353,393,636,455,"\u5357\u9762\u897F\u7AEF\u7684\u89D2\u6881\u5411\u5DE6\u4F38\u51FA\u3002\u6CBF\u659C\u5411\u7684\u693D\u5217\u770B\u76F8\u90BB\u4E24\u9762\u5982\u4F55\u5728\u89D2\u90E8\u4EA4\u63A5\u3002"],["\u8F6C\u89D2\u94FA\u4F5C",1314,281,496,364,"\u5357\u9762\u4E1C\u7AEF\u89D2\u67F1\u5C45\u4E2D\uFF0C\u67F1\u5934\u4E0A\u7684\u6831\u548C\u6597\u5411\u4E24\u9762\u5C55\u5F00\u3002\u5B9E\u666F\u5404\u9762\u7684\u6B6A\u95EA\u672A\u9010\u89D2\u590D\u539F\u3002"],["\u60AC\u533E",902,373,672,405,"\u300C\u5929\u4E0B\u5947\u89C0\u300D\u4E0A\u65B9\u6709\u4E09\u5904\u5C16\u5F62\u51FA\u5934\uFF0C\u4E2D\u95F4\u4E3A\u8865\u95F4\uFF0C\u4E24\u8FB9\u4E3A\u67F1\u5934\u3002\u4E0B\u88D9\u4E0E\u4E24\u679A\u6728\u51FA\u5934\u4E4B\u95F4\u6709\u4E00\u9053\u7F1D\u3002","plaques"],["\u5E73\u5EA7",863,724,548,342,"\u6CBF\u5E73\u5EA7\u8FB9\u7F18\u7684\u51FA\u5934\u6728\u5411\u4E0B\u770B\uFF0C\u6B63\u4E2D\u8865\u95F4\u7684\u4E24\u652F\u659C\u6831\u4ECE\u9996\u8DF3\u6A2A\u6831\u4E24\u7AEF\u5411\u5916\u5206\u5F00\u3002","deck"]]},{id:"e5",label:"\u4E94\u5C42",title:"\u4E94\u5C42 \xB7 \u4E1C\u9762\u5F53\u5FC3\u95F4",size:[1440,906],caption:"\u4EE5\u300C\u89C9\u6D77\u300D\u533E\u4E24\u4FA7\u7684\u67F1\u5934\u4E3A\u53C2\u7167\u3002\u4E0A\u6392\u94FA\u4F5C\u627F\u6258\u6A90\u69EB\uFF0C\u4E0B\u6392\u627F\u6258\u4E94\u5C42\u5E73\u5EA7\u3002",credit:Om(4),spots:[["\u67F1\u5934",412,265,428,343,"\u300C\u89C9\u6D77\u300D\u533E\u5DE6\u4FA7\u67F1\u5934\u7684\u680C\u6597\u4E0A\u53E0\u77ED\u6831\u3002\u6CBF\u4E0A\u65B9\u4EE4\u6831\u770B\u66FF\u6728\u4E0E\u6A90\u678B\u7684\u8FDE\u63A5\u3002"],["\u6A90\u693D",512,84,709,167,"\u5706\u693D\u5728\u6A51\u6A90\u678B\u4E0A\u65B9\u4F9D\u6B21\u6392\u5F00\u3002\u69EB\u4F4D\u6309\u6D4B\u7ED8\u6570\u636E\uFF0C\u693D\u5F84\u6309\u8FD1\u7167\u548C\u7814\u7A76\u6A21\u578B\u63A8\u5B9A\u3002"],["\u5E73\u5EA7",694,757,796,290,"\u5F53\u5FC3\u95F4\u4E0B\u65B9\u4E09\u7EC4\u94FA\u4F5C\u5206\u522B\u5BF9\u5E94\u4E24\u4FA7\u67F1\u4F4D\u548C\u4E2D\u592E\u8865\u95F4\u3002\u5BF9\u7167\u6311\u5934\u4E0E\u680C\u6597\u7684\u4E0A\u4E0B\u5173\u7CFB\u3002","deck"]]}],Hu=[...Nr,{id:"b2",floor:"e2",direction:"\u5357\u6A90\u897F\u7AEF",title:"\u4E8C\u5C42 \xB7 \u5357\u9762\u897F\u7AEF\u659C\u770B",size:[1800,1080],caption:"\u89D2\u67F1\u5DE6\u4FA7\u662F\u897F\u5357\u9762\uFF0C\u53F3\u4FA7\u662F\u5357\u9762\u3002\u6CBF\u89D2\u6881\u5411\u4E0B\u770B\uFF0C\u4E24\u9053\u89D2\u6602\u5411\u5DE6\u4E0B\u65B9\u4F38\u51FA\u3002",credit:Ni("12-54-25"),spots:[["\u89D2\u6602",911,533,515,379,"\u6BD4\u8F83\u4E24\u9053\u89D2\u6602\u7684\u6602\u5634\u9AD8\u5DEE\uFF0C\u518D\u770B\u4E0A\u65B9\u7684\u6728\u6784\u4EF6\u5982\u4F55\u627F\u6258\u89D2\u6881\u3002","corner-ang"],["\u4FA7\u6602",1212,475,476,352,"\u89D2\u67F1\u53F3\u4FA7\u7684\u4E24\u9053\u6602\u5634\u4ECE\u6A2A\u6831\u4E0B\u4F38\u51FA\u3002\u518D\u5F80\u53F3\u770B\uFF0C\u90BB\u67F1\u4E0A\u8FD8\u6709\u4E00\u7EC4\u6602\u5634\u3002","side-ang"],["\u67F1\u5934",1537,496,492,503,"\u6CBF\u5357\u9762\u7B2C\u4E00\u6839\u67F1\u5411\u4E0A\u627E\u680C\u6597\u3001\u4E24\u9053\u6602\u5634\u548C\u6A2A\u6831\u3002\u53F3\u8FB9\u9732\u51FA\u300C\u5929\u5BAE\u9AD8\u8073\u300D\u533E\u7684\u5DE6\u7AEF\u3002"],["\u897F\u5357\u9762",682,737,618,422,"\u8FD1\u3001\u8FDC\u4E24\u6839\u67F1\u4E0A\u7684\u6602\u5634\u6210\u5BF9\u4F38\u51FA\uFF0C\u5411\u753B\u9762\u5DE6\u4E0B\u65B9\u4F9D\u6B21\u9000\u8FDC\u3002"]]},{id:"c2",floor:"e2",direction:"\u5357\u6A90\u4E1C\u7AEF",title:"\u4E8C\u5C42 \xB7 \u5357\u9762\u4E1C\u7AEF\u8F6C\u89D2",size:[2e3,916],caption:"\u5DE6\u4FA7\u60AC\u300C\u5929\u5BAE\u9AD8\u8073\u300D\u533E\u7684\u662F\u5357\u9762\uFF0C\u53F3\u4FA7\u662F\u4E1C\u5357\u9762\u3002\u89D2\u6881\u6B63\u5BF9\u955C\u5934\uFF0C\u4E24\u4FA7\u7684\u6602\u5634\u90FD\u80FD\u770B\u5230\u3002",credit:Ni("12-54-46"),spots:[["\u89D2\u6881",1008,378,592,394,"\u6CBF\u4E24\u9762\u74E6\u5F53\u4EA4\u4F1A\u5904\u5F80\u4E0B\u770B\uFF0C\u5706\u693D\u5728\u89D2\u6881\u4E24\u4FA7\u5206\u5F00\uFF0C\u89D2\u6881\u5934\u4E0B\u65B9\u60AC\u6709\u98CE\u94CE\u3002"],["\u4FA7\u6602",1009,580,781,403,"\u4EE5\u89D2\u67F1\u4E3A\u4E2D\u5FC3\uFF0C\u5BF9\u7167\u4E24\u4FA7\u6602\u5634\u4F38\u51FA\u7684\u8DDD\u79BB\u3002\u5B9E\u666F\u4E2D\u7684\u6728\u6784\u4EF6\u6709\u4E9B\u6B6A\u95EA\uFF0C\u6A21\u578B\u6309\u4E24\u4FA7\u5BF9\u79F0\u63A8\u62DF\u3002","side-ang"],["\u60AC\u533E",345,714,683,400,"\u6A2A\u533E\u4E0A\u7F18\u5411\u5916\u503E\uFF0C\u4E0B\u7F18\u53EF\u4EE5\u770B\u5230\u4E24\u5904\u6728\u6258\u3002\u533E\u53F3\u4FA7\u662F\u5357\u9762\u7684\u67F1\u5934\u94FA\u4F5C\u3002","plaques"],["\u8865\u95F4",1699,591,580,435,"\u53F3\u4FA7\u5F69\u7ED8\u6A2A\u678B\u7684\u4E2D\u6BB5\u57AB\u6709\u4E00\u622A\u77ED\u6728\u3002\u6CBF\u77ED\u6728\u5411\u4E0A\u627E\u680C\u6597\uFF0C\u770B\u8865\u95F4\u94FA\u4F5C\u5982\u4F55\u627F\u6258\u4E0A\u65B9\u7684\u6A90\u678B\u3002"]]},{id:"nw2",floor:"e2",direction:"\u897F\u5317\u6A90",title:"\u4E8C\u5C42 \xB7 \u897F\u5317\u9762\u6574\u5761",size:[2140,958],credit:Ni("13-10-17"),caption:"\u897F\u5317\u9762\u4ECE\u5DE6\u8FB9\u7684\u89D2\u74E6\u5EF6\u4F38\u5230\u753B\u9762\u53F3\u4FA7\u7684\u8F6C\u89D2\uFF0C\u518D\u5F80\u53F3\u4E3A\u897F\u9762\u3002\u4E24\u679A\u89D2\u74E6\u95F4\u53EF\u8FA8\u8BA4\u51FA 40 \u679A\u666E\u901A\u74E6\u5F53\u3002\u5B9E\u62CD\u6A90\u7EBF\u5C40\u90E8\u6709\u8D77\u4F0F\uFF0C\u6A21\u578B\u4FDD\u7559\u89C4\u5219\u7684\u516B\u89D2\u5F62\u3002",spots:[["\u6574\u6392\u74E6\u5F53",764,502,1506,292,"\u6CBF\u7B52\u74E6\u6570\u5706\u5F62\u5F53\u9762\u3002\u76F8\u90BB\u4E24\u679A\u4E4B\u95F4\u4E0B\u51F9\u7684\u74E6\u7247\u662F\u6EF4\u6C34\uFF0C\u4E24\u7AEF\u5404\u6709\u4E00\u5904\u63A5\u5230\u89D2\u74E6\u4E0B\u65B9\u3002","row"],["\u5317\u7AEF",258,561,516,292,"\u4ECE\u5DE6\u8FB9\u7684\u89D2\u74E6\u5411\u53F3\u6570\uFF0C\u5148\u662F\u4E00\u7247\u5F27\u5F62\u6EF4\u6C34\uFF0C\u968F\u540E\u662F\u7B2C\u4E00\u679A\u666E\u901A\u74E6\u5F53\u3002","left-end"],["\u897F\u7AEF",1430,415,585,331,"\u89D2\u74E6\u987A\u7740\u5782\u810A\u7684\u65B9\u5411\u51FA\u6311\uFF0C\u5DE6\u53F3\u4E24\u7247\u6EF4\u6C34\u5411\u5185\u6536\uFF0C\u538B\u5728\u89D2\u74E6\u7684\u540E\u7F18\u4E0B\u65B9\u3002","right-end"]]},{id:"b3",floor:"e3",direction:"\u4E1C\u7AEF\u8F6C\u89D2",title:"\u4E09\u5C42 \xB7 \u5357\u9762\u4E1C\u7AEF\u8F6C\u89D2",size:[1600,1e3],caption:"\u5DE6\u4FA7\u7AD6\u533E\u6302\u5728\u5357\u9762\uFF0C\u53F3\u4FA7\u6A2A\u533E\u6302\u5728\u4E1C\u5357\u9762\u3002\u6B63\u4E2D\u89D2\u67F1\u4E0A\u7684\u94FA\u4F5C\u5411\u4E24\u9762\u5C55\u5F00\uFF0C\u4E0A\u65B9\u53EF\u89C1\u56DB\u5C42\u5E73\u5EA7\u4E0B\u7684\u680C\u6597\u3002",credit:Ni("12-46-36"),spots:[["\u8F6C\u89D2",791,608,874,434,"\u6CBF\u89D2\u67F1\u5411\u4E0A\u770B\uFF0C\u7B2C\u4E00\u8DF3\u548C\u7B2C\u4E8C\u8DF3\u5DE6\u53F3\u90FD\u6709\u659C\u51FA\u7684\u6831\u3002\u518D\u770B\u89D2\u6881\u4E24\u65C1\u5411\u5916\u6311\u51FA\u7684\u5C16\u5934\u3002","bracket"],["\u98CE\u94CE",843,395,424,320,"\u89D2\u6881\u4E0B\u60AC\u7740\u98CE\u94CE\uFF0C\u906E\u4F4F\u4E86\u8F6C\u89D2\u94FA\u4F5C\u7684\u4E0A\u90E8\u3002\u62D6\u52A8\u5206\u754C\u7EBF\u53EF\u770B\u6E05\u6A21\u578B\u4E2D\u7684\u627F\u6258\u5173\u7CFB\u3002"],["\u51FA\u5934",548,531,411,271,"\u5DE6\u4FA7\u6A90\u678B\u4E0B\u6709\u4E24\u5904\u5C16\u5934\uFF0C\u5206\u522B\u671D\u89D2\u67F1\u548C\u5357\u9762\u90BB\u67F1\u7684\u65B9\u5411\u4F38\u51FA\u3002","tips"],["\u693D\u5934",289,439,493,234,"\u74E6\u53E3\u4E0B\u65B9\u7684\u65B9\u5934\u662F\u98DE\u5B50\uFF0C\u4E0B\u4E00\u6392\u5706\u5934\u662F\u6A90\u693D\u3002"]]},{id:"c3",floor:"e3",direction:"\u897F\u7AEF\u659C\u770B",title:"\u4E09\u5C42 \xB7 \u5357\u9762\u897F\u7AEF\u659C\u770B",size:[1900,1133],caption:"\u4ECE\u4E1C\u5357\u4FA7\u659C\u770B\u5357\u9762\uFF0C\u5DE6\u4FA7\u6A90\u53E3\u6CBF\u897F\u5357\u9762\u5411\u8FDC\u5904\u5EF6\u4F38\u3002\u53F3\u4FA7\u300C\u91CB\u8FE6\u5854\u300D\u7AD6\u533E\u5411\u6A90\u5916\u503E\u659C\u3002",credit:Ni("12-54-28"),spots:[["\u7FFC\u89D2",440,510,811,549,"\u6CBF\u5DE6\u4FA7\u6A90\u53E3\u5411\u4E0A\u770B\uFF0C\u693D\u5934\u9010\u6E10\u8F6C\u5411\u89D2\u6881\u3002\u98DE\u5B50\u548C\u6A90\u693D\u7684\u7AEF\u5934\u5728\u89D2\u90E8\u5F62\u6210\u4E24\u6761\u5F27\u7EBF\u3002"],["\u8F6C\u89D2",867,557,608,456,"\u4ECE\u89D2\u67F1\u9876\u7AEF\u770B\u659C\u6831\u5982\u4F55\u5206\u5411\u4E24\u9762\u3002\u53F3\u4E0A\u65B9\u662F\u5357\u9762\u67F1\u5934\uFF0C\u5DE6\u4E0B\u65B9\u662F\u897F\u5357\u9762\u67F1\u5934\u3002","bracket"],["\u897F\u5357\u9762",510,788,589,525,"\u987A\u7740\u6A2A\u678B\u5BFB\u627E\u76F8\u90BB\u4E24\u67F1\u4E4B\u95F4\u7684\u659C\u6831\u3002\u8D8A\u9760\u8FD1\u753B\u9762\u5DE6\u4FA7\uFF0C\u94FA\u4F5C\u7684\u51FA\u6311\u8D8A\u5BB9\u6613\u4ECE\u4FA7\u9762\u770B\u6E05\u3002"],["\u60AC\u533E",1424,512,619,661,"\u300C\u91CB\u8FE6\u5854\u300D\u7AD6\u533E\u4E0A\u7F18\u9760\u8FD1\u6A90\u693D\uFF0C\u4E0B\u7F18\u60AC\u5728\u95E8\u4E0A\u3002\u533E\u9762\u5916\u503E\u7684\u89D2\u5EA6\u4F9D\u636E\u591A\u5F20\u659C\u62CD\u7167\u7247\u63A8\u5B9A\u3002","plaques"]]},{id:"b4",floor:"e4",direction:"\u4E1C\u5357\u8FD1\u770B",title:"\u56DB\u5C42 \xB7 \u5929\u4E0B\u5947\u89C0",size:[1960,1136],credit:Ni("12-46-36"),caption:"\u4ECE\u4E1C\u5357\u4FA7\u8FD1\u770B\u5F53\u5FC3\u95F4\u3002\u4E24\u8DF3\u534E\u6831\u7684\u7AEF\u5934\u5411\u4E0B\u6536\u5706\uFF0C\u5C16\u5F62\u51FA\u5934\u5728\u66F4\u9AD8\u4E00\u5C42\uFF0C\u4E0E\u4EE4\u6831\u76F8\u4EA4\u3002",spots:[["\u60AC\u533E",982,626,1556,777,"\u770B\u533E\u9876\u4E0E\u4E09\u6512\u94FA\u4F5C\u4E4B\u95F4\u7684\u7A7A\u9699\u3002\u533E\u9762\u4E0A\u7F18\u5411\u5916\u503E\u7EA6 43\xB0\uFF0C\u5DE6\u53F3\u5404\u6709\u4E00\u65B9\u7AD6\u533E\u3002","plaques"],["\u94FA\u4F5C",1056,388,845,467,"\u6B63\u4E2D\u300C\u6B66\u300D\u5B57\u4E0A\u65B9\u662F\u8865\u95F4\u94FA\u4F5C\u3002\u6CBF\u4E24\u4FA7\u4EE4\u6831\u5411\u4E2D\u95F4\u770B\uFF0C\u5C16\u5634\u4E0A\u76AE\u659C\u524A\uFF0C\u8584\u7AEF\u5411\u524D\u4F38\u51FA\u3002","bracket"],["\u95E8\u7C2A",975,881,939,459,"\u6A2A\u678B\u524D\u9732\u51FA\u4E24\u5757\u77ED\u6728\uFF0C\u7AEF\u90E8\u5E26\u69FD\u3002\u4E0B\u88D9\u6709\u8D77\u4F0F\uFF0C\u80CC\u9762\u627F\u6258\u505A\u6CD5\u6309\u7167\u7247\u63A8\u62DF\u3002","tips"]]},{id:"c4",floor:"e4",direction:"\u897F\u5357\u4EF0\u770B",title:"\u56DB\u5C42 \xB7 \u67F1\u5934\u4E0E\u4E0A\u6846",size:[2016,1272],credit:Ni("13-01-44"),caption:"\u4ECE\u897F\u5357\u4FA7\u770B\u4E3B\u533E\u5916\u7FFB\u7684\u4FA7\u5E2E\u3002\u4E0A\u6846\u4ECE\u4E24\u8FB9\u7684\u67F1\u5934\u94FA\u4F5C\u524D\u7ECF\u8FC7\uFF0C\u4E2D\u592E\u8865\u95F4\u85CF\u5728\u533E\u540E\u3002",spots:[["\u60AC\u533E",1048,655,1680,1040,"\u770B\u4E24\u4FA7\u5377\u5934\u4E0E\u76F8\u90BB\u5C0F\u533E\u4E4B\u95F4\u7684\u7F1D\u9699\u3002\u4E0A\u65B9\u5C16\u5634\u4F38\u5411\u6A90\u5916\uFF0C\u533E\u6846\u4E0E\u534E\u6831\u5206\u5F00\u3002","plaques"],["\u94FA\u4F5C",1015,444,1082,602,"\u9760\u8FD1\u4E0A\u6846\u7684\u662F\u4E8C\u8DF3\u6597\u3002\u5176\u4E0A\uFF0C\u5C16\u5F62\u800D\u5934\u4E0E\u4EE4\u6831\u540C\u5C42\u3002\u4E24\u8DF3\u6597\u5FC3\u8DDD\u67F1\u8F74\u5206\u522B\u4E3A 480 \u548C 810 \u6BEB\u7C73\u3002","bracket"],["\u67F1\u5934",633,345,771,473,"\u4ECE\u300C\u9D08\u5854\u300D\u53F3\u4E0A\u65B9\u5411\u5185\u770B\uFF0C\u897F\u4FA7\u67F1\u5934\u94FA\u4F5C\u4E0A\u65B9\u6709\u4E00\u6392\u627F\u6258\u6A90\u678B\u7684\u6563\u6597\u3002","column"]]}];var Bm=i=>kt("ScareCriterion12","\u5E94\u53BF\u6728\u58542020_("+i+").jpg","by-sa","4.0",!0),lc=[{id:"porch",label:"\u526F\u9636",title:"\u526F\u9636 \xB7 \u67F1\u4E0E\u6A2A\u678B",view:"frame",size:[1e3,1e3],caption:"\u6CBF\u4E1C\u9762\u4E24\u6839\u5706\u67F1\u770B\u5411\u67F1\u9876\uFF0C\u6BD4\u8F83\u67F1\u8EAB\u7C97\u7EC6\u3001\u6A2A\u678B\u9AD8\u5EA6\u548C\u4E24\u67F1\u95F4\u7684\u94FA\u4F5C\u3002",credit:kt("Yumeto","20250604_Ying_Xian_Muta_(081247).jpg","by-sa","4.0",!0),spots:[["\u67F1\u5934",205,380,365,410,"\u770B\u67F1\u5934\u5982\u4F55\u63A5\u4F4F\u6A2A\u678B\uFF0C\u680C\u6597\u53C8\u5982\u4F55\u627F\u6258\u4E0A\u65B9\u7684\u6831\u3002"],["\u6A2A\u678B",502,360,784,386,"\u6CBF\u6A2A\u678B\u770B\u5411\u4E24\u7AEF\uFF0C\u6BD4\u8F83\u67F1\u9876\u4E0E\u678B\u5E95\u76F8\u63A5\u7684\u4F4D\u7F6E\u3002"],["\u8865\u95F4",502,285,390,334,"\u4EE5\u6B63\u4E2D\u51FA\u8DF3\u7684\u534E\u6831\u4E3A\u51C6\uFF0C\u6BD4\u8F83\u680C\u6597\u3001\u5DE6\u53F3\u6A2A\u6831\u548C\u6831\u773C\u58C1\u5F69\u753B\u7684\u4EA4\u63A5\u4F4D\u7F6E\u3002","bay"]]},{id:"beam",label:"\u67F1\u5934",title:"\u4E94\u5C42 \xB7 \u67F1\u5934\u94FA\u4F5C",view:"beam",size:[1e3,1e3],caption:"\u4E1C\u9762\u6A90\u4E0B\uFF0C\u6CBF\u5706\u67F1\u5411\u4E0A\u770B\u680C\u6597\u3001\u6A2A\u6831\u548C\u627F\u6258\u693D\u5B50\u7684\u678B\u6728\u3002",credit:Bm(4),spots:[["\u67F1\u9876",635,655,491,410,"\u5BF9\u7167\u5706\u67F1\u6536\u5934\u7684\u8F6E\u5ED3\u548C\u6A2A\u678B\u8DE8\u8FC7\u67F1\u8EAB\u7684\u9AD8\u5EA6\u3002"],["\u680C\u6597",634,544,445,380,"\u680C\u6597\u4F4D\u4E8E\u94FA\u4F5C\u5E95\u90E8\u3002\u6BD4\u8F83\u6597\u5E95\u5BBD\u5EA6\u4E0E\u67F1\u5F84\u3002"],["\u693D\u4E0B",628,221,638,402,"\u4E0A\u90E8\u77ED\u6597\u627F\u6258\u901A\u957F\u678B\u6728\uFF0C\u678B\u4E0A\u53EF\u89C1\u4E00\u6392\u6A90\u693D\u3002"]]},{id:"corner",label:"\u8F6C\u89D2",title:"\u4E8C\u5C42 \xB7 \u8F6C\u89D2\u94FA\u4F5C",view:"joint",size:[1e3,1e3],caption:"\u4E1C\u9762\u4E0E\u4E1C\u5357\u9762\u5728\u6B64\u76F8\u4EA4\u3002\u987A\u7740\u89D2\u67F1\u770B\u4E24\u9053\u6A2A\u678B\u8F6C\u6298\uFF0C\u518D\u770B\u4E0A\u65B9\u659C\u51FA\u7684\u6831\u548C\u6602\u3002",credit:Bm(6),spots:[["\u89D2\u67F1",493,757,511,388,"\u4E24\u9053\u6A2A\u678B\u5728\u89D2\u67F1\u5904\u76F8\u63A5\u3002\u53EF\u62D6\u52A8\u5206\u754C\u7EBF\u67E5\u770B\u67F1\u9876\u4E0E\u678B\u7AEF\u3002"],["\u680C\u6597",483,619,462,305,"\u6BD4\u8F83\u680C\u6597\u4E0E\u67F1\u5934\u76F8\u63A5\u7684\u4F4D\u7F6E\uFF0C\u4EE5\u53CA\u4E24\u4FA7\u77ED\u6831\u7684\u5C3A\u5EA6\u3002"],["\u659C\u6831",493,407,846,489,"\u6CBF\u89D2\u6881\u4E2D\u7EBF\u5411\u4E24\u4FA7\u770B\uFF0C\u659C\u6831\u5206\u5411\u76F8\u90BB\u6A90\u9762\u3002"]]},{id:"railphoto",label:"\u62A4\u680F",title:"\u4E09\u5C42 \xB7 \u897F\u5357\u9762\u5E73\u5EA7",view:"rail",size:[1480,610],caption:"\u770B\u5706\u6276\u624B\u4E0A\u6CBF\u78E8\u51FA\u7684\u6D45\u8272\u6728\u5E95\u548C\u680F\u677F\u4E0B\u534A\u90E8\u7684\u6A2A\u5411\u6728\u4E1D\u3002\u7167\u7247\u4E2D\u7684\u677F\u6CBF\u7565\u4F4E\uFF0C\u6A21\u578B\u4FDD\u7559\u539F\u6709\u6807\u9AD8\u3002",credit:kt("Zhangzhugang","Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-01-52.jpg","by-sa","3.0",!0),spots:[["\u5BFB\u6756",830,165,842,234,"\u5706\u6276\u624B\u53C8\u79F0\u5BFB\u6756\u3002\u6CBF\u4E0A\u7F18\u770B\u8FC7\u53BB\uFF0C\u9732\u51FA\u7684\u6728\u8272\u65AD\u7EED\u76F8\u8FDE\uFF0C\u4E0B\u7F18\u8FD8\u7559\u7740\u8F83\u6DF1\u7684\u65E7\u6F06\u3002"],["\u77ED\u67F1",516,262,410,238,"\u4E0A\u6BB5\u77ED\u67F1\u627F\u6258\u5BFB\u6756\u3002\u6CBF\u77ED\u67F1\u5411\u4E0B\u770B\uFF0C\u6A2A\u5411\u538B\u6761\u76D6\u4F4F\u680F\u677F\u4E0A\u7F18\u3002"],["\u680F\u677F",835,385,675,237,"\u4E24\u5757\u6728\u677F\u7684\u62FC\u7F1D\u6CBF\u6728\u7EB9\u5EF6\u4F38\u3002\u538B\u6761\u4E0B\u65B9\u989C\u8272\u8F83\u6DF1\uFF0C\u677F\u9762\u4E0B\u90E8\u9732\u51FA\u7070\u9EC4\u6728\u4E1D\u3002"]]}];var Gu=i=>"assets/plates/"+i+(i.endsWith("-model.webp")?"?v=tile47":"?v=murals19"),Vb='<a href="https://doi.org/10.3390/buildings14051472" target="_blank" rel="noopener noreferrer">Lu Shi \u7B49\uFF0C2024\uFF0CBuildings 14(5)\uFF0C\u56FE 7</a>',Hb='<a href="https://doi.org/10.12329/20969368.2021.02009" target="_blank" rel="noopener noreferrer">\u674E\u6CFD\u8F89\u7B49\uFF0C2021</a>',Gb={draw:["\u56FE\u7EB8\u5BF9\u7167",[["control.png","\u9996\u5C42\u67F1\u7F51\u4E0E\u5357\u5317\u5256\u9762","\u4E09\u4E2A\u516B\u89D2\u5F62\u5206\u522B\u6807\u51FA\u526F\u9636\u3001\u5916\u69FD\u4E0E\u5185\u69FD\u3002\u53F3\u56FE\u81EA\u5357\u4FA7\u5730\u576A\u8D77\u7B97\uFF0C\u5239\u5C16\u6807\u9AD8\u4E3A 65.770 \u7C73\u3002","\u636E "+Hb+" \u7684\u67F1\u811A\u9762\u9614\u53CA "+Vb.replace("\u56FE 7","\u8868 2")+" \u7684\u5206\u6BB5\u9AD8\u5EA6\u7ED8\u5236\u3002"]]],photos:["\u56FE\u518C",[["hero.webp","\u5357\u504F\u4E1C\u5168\u666F","\u9996\u5C42\u526F\u9636\u591A\u51FA\u4E00\u9053\u6A90\u3002\u6CBF\u5854\u8EAB\u5411\u4E0A\u770B\uFF0C\u4E94\u5C42\u660E\u5C42\u4E4B\u95F4\u8FD8\u85CF\u7740\u56DB\u5C42\u6697\u5C42\u3002"],["aerial.webp","\u897F\u5317\u9E1F\u77B0","\u9876\u5C42\u516B\u6761\u810A\u5728\u5239\u5EA7\u4E0B\u4EA4\u4F1A\u3002\u5176\u4F59\u4E94\u9053\u6A90\u6CBF\u516B\u89D2\u5F62\u67F1\u7F51\u9010\u5C42\u5411\u5916\u5C55\u5F00\u3002"],["eave.webp","\u4E8C\u5C42\u8F6C\u89D2\u94FA\u4F5C","\u89C2\u5BDF\u8F6C\u89D2\u5904\u7684\u659C\u6831\u3001\u51FA\u6311\u7684\u89D2\u6881\uFF0C\u4EE5\u53CA\u4E0A\u4E0B\u4E24\u5C42\u4E4B\u95F4\u627F\u6258\u5E73\u5EA7\u7684\u94FA\u4F5C\u3002"],["finial.webp","\u5854\u5239\u4E0E\u516B\u9053\u94C1\u94FE","\u8986\u94B5\u4E4B\u4E0A\u53E0\u7F6E\u4E94\u91CD\u76F8\u8F6E\u3002\u516B\u6761\u94C1\u94FE\u4ECE\u5239\u8EAB\u5411\u5404\u6761\u5C4B\u810A\u5782\u843D\uFF0C\u94FE\u8282\u4E0E\u5782\u5EA6\u4E3A\u9020\u578B\u63A8\u62DF\u3002"]]]},ia=(i,e,t)=>Math.max(e,Math.min(i,t)),Wu=i=>String(i).padStart(2,"0"),cc;function Fr(){cc?.()}function Xu(i,e="porch",t,n={}){Fr();let s=document.querySelector("#modal"),r=s.querySelector("#modalBody"),o=i==="alignment",a=o&&Hu.find(L=>L.id===e),l=o&&lc.find(L=>L.id===e),c=o&&na.find(L=>L.id===e),u=c?Nm(c):l?lc:a?Nr:null,h=c?u.find(L=>L.face===c.face):l||(a?.floor?Nr.find(L=>L.id===a.floor):a),f=c?na.filter(L=>L.face===c.face):h?.direction?Hu.filter(L=>(L.floor||L.id)===h.id):[],d=o?c||l||a||Ur.find(L=>L.id===e)||Ur[0]:null,g=a?.id||n.lastFloor||Nr[0].id,v=l?.id||n.lastFrame||lc[0].id,m=d?.id==="south",p=L=>(d.prefix||d.id)+"-"+L+".webp",w=o?[[d.full||"\u5168\u56FE"],...d.spots]:[],[b,y]=o?["\u5B9E\u666F\u53E0\u5408",[[p("real"),d.title,d.caption,d.credit]]]:Gb[i],E=i==="photos",C=new AbortController,A=(L,F,J,oe={})=>L.addEventListener(F,J,{...oe,signal:C.signal}),D=document.createElement("div");D.className="folio folio-"+i;let M=s.querySelector("#heading");M.textContent=b;let x;function P(){!ke&&ve&&!ve.hasAttribute("hidden")&&fe.valueAsNumber===100||(ut[Number(ke)]=fe.valueAsNumber)}function B(L,F){L!==d.id&&(P(),t?.(L),Xu(i,L,t,{blend:ke,positions:ut,lastFloor:g,lastFrame:v}),s.querySelector(F+" [aria-pressed=true]")?.focus({preventScroll:!0}))}if(o){D.dataset.camera=d.id,u&&D.classList.add("fo-eaves"),c&&D.classList.add("fo-tiles"),l&&D.classList.add("fo-frame"),f.length&&D.classList.add("fo-multi"),x=document.createElement("div"),x.className="fo-cameras",x.setAttribute("role","group"),x.setAttribute("aria-label","\u5B9E\u666F\u673A\u4F4D");let L=[{id:"frames",label:"\u6881\u67F1",title:"\u6881\u67F1\u4E0E\u6597\u6831"},{id:"eaves",label:"\u6A90\u4E0B",title:"\u6A90\u4E0B\u8FD1\u7167\uFF0C\u6309\u697C\u5C42\u5207\u6362"},...Ur.map(F=>F.id==="nw"?{id:"nw3",label:"\u74E6\u53E3",title:"\u5404\u9762\u74E6\u5F53\u4E0E\u6EF4\u6C34"}:F)];for(let F of L){let J=document.createElement("button");J.type="button",J.textContent=F.label,J.dataset.camera=F.id,J.title=F.title,J.setAttribute("aria-pressed",F.id==="frames"?!!l:F.id==="eaves"?!!a:F.id==="nw3"?!!c:F===d),x.append(J),A(J,"click",()=>{if(F.id==="nw3"&&c)return;let oe=m&&De>0?Nr[De-1]?.id:null,Se=F.id==="frames"?v:F.id==="eaves"?oe||g:F.id;B(Se,".fo-cameras")})}M.after(x)}D.innerHTML=`
    <div class="fo-stage">
      <div class="fo-field" tabindex="0" role="group" aria-label="\u56FE\u50CF\u533A\uFF0C\u53EF\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\uFF0C\u653E\u5927\u540E\u62D6\u52A8\u67E5\u770B">
        <div class="fo-bitmap">
          <img class="fo-photo" draggable="false" alt="">
          ${c?.marks?Fm(c):""}
          ${o?'<img class="fo-model" draggable="false" alt="\u540C\u673A\u4F4D\u6A21\u578B">':""}
        </div>
        ${o?`<div class="fo-rule"><span>\u2039 \u203A</span></div>
          <span class="fo-tag">\u5B9E\u666F</span><span class="fo-tag fo-right">\u6A21\u578B</span>
          ${c?.marks?'<button type="button" class="fo-mark" aria-pressed="false">\u8BA1\u6570\u7EBF</button>':""}
          <div class="fo-guide" hidden></div>`:""}
      </div>
      <span class="fo-status" role="status"></span>
      ${E?'<button type="button" class="fo-turn fo-prev" aria-label="\u4E0A\u4E00\u5F20">\u2039</button><button type="button" class="fo-turn fo-next" aria-label="\u4E0B\u4E00\u5F20">\u203A</button>':""}
    </div>
    <div class="fo-side">
      <div class="fo-heading" aria-live="polite">
        <span class="fo-count"></span><h3></h3>
      </div>
      ${o?`<div class="fo-controls">
        ${u?`<div class="fo-floors" role="group" aria-label="${c?"\u74E6\u53E3\u671D\u5411":l?"\u6881\u67F1\u673A\u4F4D":"\u6A90\u4E0B\u697C\u5C42"}">
          ${u.map(L=>`<button type="button" data-camera="${L.id}" aria-pressed="${L===h}">${L.label}</button>`).join("")}
        </div>`:""}
        ${f.length?`<div class="fo-directions" role="group" aria-label="${h.label}${c?"\u697C\u5C42":"\u6A90\u4E0B\u673A\u4F4D"}">
          ${f.map(L=>`<button type="button" data-camera="${L.id}" aria-pressed="${L===d}" title="${L.title}">${L.direction}</button>`).join("")}
        </div>`:""}
        <div class="fo-views" role="group" aria-label="${m?"\u90E8\u4F4D":"\u5C40\u90E8"}\u5FEB\u901F\u5B9A\u4F4D" ${w.length<2?"hidden":""}>
          ${w.map(([L],F)=>`<button type="button" aria-pressed="${!F}" title="${F?"\u5B9A\u4F4D\u5230"+L+(d.measures?.[F-1]?"\u6A90\u53E3":""):"\u9002\u5E94\u7A97\u53E3"}">${L}</button>`).join("")}
        </div>
        <div class="fo-switch fo-modes" role="group" aria-label="\u5BF9\u7167\u65B9\u5F0F">
          <button type="button" aria-pressed="true" title="\u62D6\u52A8\u5206\u754C\u7EBF\u8FDB\u884C\u5377\u5E18\u5BF9\u7167">\u5DE6\u53F3\u5BF9\u7167</button>
          <button type="button" aria-pressed="false">\u900F\u660E\u53E0\u5408</button>
        </div>
        <label class="fo-range">
          <span>\u5206\u754C\u4F4D\u7F6E</span><output>50%</output>
          <input type="range" min="0" max="100" step="1" value="50" aria-label="\u5206\u754C\u4F4D\u7F6E">
        </label></div>`:`<div role="group" class="fo-pages" aria-label="${b}\u9009\u9875" ${y.length<2?"hidden":""}>
          ${y.map(([L,F],J)=>`<button type="button" aria-label="${F}" title="${F}">${E?`<img src="${Gu(L)}" alt="" draggable="false">`:`<span>${Wu(J+1)}</span>${F}`}</button>`).join("")}
        </div>`}
      <div class="fo-zoom" role="group" aria-label="\u7F29\u653E">
        <button type="button" aria-label="\u7F29\u5C0F">\u2212</button>
        <button type="button" aria-label="\u9002\u5E94\u7A97\u53E3" title="\u6062\u590D\u5230\u9002\u5E94\u7A97\u53E3">\u9002\u5C4F</button>
        <button type="button" aria-label="\u653E\u5927">\uFF0B</button>
      </div>
      <p class="fo-caption"></p>
      <p class="fo-credit"></p>
    </div>`,r.replaceChildren(D),r.scrollTop=0;let V=L=>D.querySelector(L),W=V(".fo-field"),K=V(".fo-bitmap"),X=V(".fo-photo"),ne=V(".fo-model"),q=V(".fo-status"),ce=D.querySelectorAll(".fo-tag"),fe=V(".fo-range input"),we=V(".fo-rule"),[Ve,We,tt]=D.querySelectorAll(".fo-zoom button"),Ye=[...D.querySelectorAll(".fo-pages button")],te=[...D.querySelectorAll(".fo-modes button")],re=[...D.querySelectorAll(".fo-views button")],ve=V(".fo-ticks"),Le=V(".fo-guide"),Me=new Map,De=0,ut=n.positions||[50,50],R=0,ke=n.blend??!1,_e=1,Re=0,ye=0,Qe=0,Te=1,Fe="",ft=null,dt=7;function T(){let L=W.clientWidth,F=W.clientHeight;if(!L||!F)return;let J=X.naturalWidth/X.naturalHeight||.75,oe=Math.min(L,F*J);if(De>0){let[,ue,Ie,nt,Ge]=w[De],[Vt,Zt]=d.size,Vi=L*Vt/(oe*nt),gn=Ge?F*Zt/(oe/J*Ge):1/0;_e=ia(Math.min(Vi,gn),1,dt),Re=(.5-ue/Vt)*oe*_e,ye=(.5-Ie/Zt)*oe*_e/J}let Se=oe*_e,U=Se/J,Z=Math.max(0,(Se-L)/2),se=Math.max(0,(U-F)/2);Re=ia(Re,-Z,Z),ye=ia(ye,-se,se);let me=(L-Se)/2+Re,le=(F-U)/2+ye;if(K.style.width=Se+"px",K.style.height=U+"px",K.style.transform="translate("+me+"px,"+le+"px)",W.classList.toggle("fo-magnified",_e>1),Ve.disabled=_e<=1,tt.disabled=_e>=dt,We.textContent=_e===1?"\u9002\u5C4F":Math.round(_e*100)+"%",!o)return;Le.hidden=!d.measures?.[De-1],W.classList.toggle("fo-local",De>0),Le.hidden||(Le.style.top=le+w[De][2]/d.size[1]*U+"px"),Qe=Math.max(me,0),Te=Math.min(L,Se);let ee=Qe+Te*fe.valueAsNumber/100;ce[0].hidden=!ke&&ee<65,ce[1].hidden=!ke&&L-ee<65,ne.style.clipPath=ke?"none":"inset(0 0 0 "+(ee-me)+"px)",ve&&(ve.style.clipPath=ke?"none":"inset(0 "+(Se-ee+me)+"px 0 0)"),ne.style.opacity=ke?fe.valueAsNumber/100:1,we.style.left=ee+"px",we.style.top=Math.max(0,le)+"px",we.style.height=Math.min(F,U)+"px",V(".fo-range output").textContent=fe.value+"%"}function _(){let L=ne?[X,ne]:[X],F=L.every(Se=>Se.complete),J=L.some(Se=>Se.complete&&!Se.naturalWidth),oe=ne&&F&&!J&&Math.abs(ne.naturalWidth/ne.naturalHeight/(X.naturalWidth/X.naturalHeight)-1)>.002;q.textContent=J?"\u56FE\u50CF\u672A\u80FD\u8F7D\u5165":oe?"\u4E24\u56FE\u6BD4\u4F8B\u4E0D\u540C\uFF0C\u6682\u4E0D\u53E0\u5408":F?"":"\u6B63\u5728\u8F7D\u5165\u2026",W.style.visibility=X.naturalWidth?"visible":"hidden",ne&&(W.parentElement.classList.toggle("fo-wide",X.naturalWidth>X.naturalHeight*1.2),ne.style.visibility=F&&!J&&!oe?"visible":"hidden",we.hidden=!F||J||oe),T()}function k(L){R=(L+y.length)%y.length;let[F,J,oe,Se]=y[R];X.alt=o?"\u4F5B\u5BAB\u5BFA\u91CA\u8FE6\u5854"+d.title+(m?"\u6B63\u5C04\u5F71\u50CF":"\u5B9E\u666F"):J,X.src=Gu(F),V(".fo-count").textContent=o?c?"\u74E6\u53E3":l?"\u6881\u67F1":a?"\u6A90\u4E0B":"\u5854\u8EAB":y.length===1?"\u6D4B\u7ED8\u56FE":Wu(R+1)+" / "+Wu(y.length),V("h3").textContent=J,V(".fo-caption").textContent=oe,V(".fo-credit").innerHTML=Se||(o?"":"\u4F5B\u5BAB\u5BFA\u91CA\u8FE6\u5854 \xB7 \u6A21\u578B\u6E32\u67D3"),d?.view&&V(".fo-credit").insertAdjacentHTML("beforeend",` <a class="fo-to-view" href="#${d.view}">\u4E09\u7EF4\u8FD1\u89C2 \u2192</a>`),Ye.forEach((U,Z)=>U.setAttribute("aria-pressed",Z===R)),_e=1,Re=ye=0,_()}function Q(L){(w[De]?.[6]||w[L]?.[6])&&t?.(d.id,w[L]?.[6]),De=L,re.forEach((F,J)=>F.setAttribute("aria-pressed",J===L)),m&&(x.querySelector("[data-camera=eaves]").title=d.measures?.[L-1]?"\u67E5\u770B"+w[L][0]+"\u6A90\u4E0B\u8FD1\u7167":"\u6A90\u4E0B\u8FD1\u7167\uFF0C\u6309\u697C\u5C42\u5207\u6362"),he()}function he(){let L=w[De],F=De-1,J=d.measures?.[F];V("h3").textContent=De>0?L[0]+(J?"\u6A90\u53E3":""):d.title;let oe=Se=>(Math.round(Se*100)/100).toFixed(2);V(".fo-caption").textContent=J?`\u5357\u9762\u666E\u901A\u74E6\u5F53 ${Di.counts.S[F]} \u679A\uFF0C\u5916\u5F84\u7EA6 ${Di.diameterMm[F]/10} \u5398\u7C73\uFF0C\u89D2\u74E6\u53E6\u8BA1\u3002\u51FA\u6311 ${oe(J[0])} \u7C73\uFF0C\u7FFC\u89D2\u8D77\u7FD8 ${oe(J[1])} \u7C73\u3002\u5747\u636E\u5F71\u50CF\u63A8\u4F30\u3002`:L?.[5]||d.caption}function I(L,F={x:0,y:0},J=F){let oe=ia(L,1,dt);o&&De!==(oe===1?0:-1)&&Q(oe===1?0:-1),Re=J.x+(Re-F.x)*oe/_e,ye=J.y+(ye-F.y)*oe/_e,_e=oe,T()}let G=L=>{let F=W.getBoundingClientRect();return{x:L.clientX-F.left-F.width/2,y:L.clientY-F.top-F.height/2}};function H(L){fe.value=Math.round(100*(L.x+W.clientWidth/2-Qe)/Math.max(1,Te)),T()}function ae(){let[L,F]=Me.values();return{x:(L.x+F.x)/2,y:(L.y+F.y)/2,distance:Math.max(1,Math.hypot(L.x-F.x,L.y-F.y))}}A(W,"pointerdown",L=>{if(L.button!==0||Me.size>=2||L.target.closest("button"))return;W.setPointerCapture(L.pointerId);let F=G(L);Me.set(L.pointerId,F),ft=F,Me.size===2?Fe="pinch":o&&!ke&&(_e===1||Math.abs(F.x+W.clientWidth/2-parseFloat(we.style.left))<24)?(Fe="divide",H(F)):Fe="pan"}),A(W,"pointermove",L=>{if(!Me.has(L.pointerId))return;let F=G(L),J=Me.size===2?ae():Me.get(L.pointerId);if(Me.set(L.pointerId,F),Me.size===2){let oe=ae();I(_e*oe.distance/J.distance,J,oe)}else Fe==="divide"?H(F):_e>1&&I(_e,J,F)});let de=L=>{if(Me.delete(L.pointerId)){if(Fe==="pan"&&ft&&L.type==="pointerup"&&_e===1&&!o){let F=G(L),J=F.x-ft.x;Math.abs(J)>Math.max(50,1.5*Math.abs(F.y-ft.y))?k(R-Math.sign(J)):Math.hypot(J,F.y-ft.y)<5&&I(2,F)}ft=null,Fe="pan"}};for(let L of["pointerup","pointercancel","lostpointercapture"])A(W,L,de);if(A(W,"wheel",L=>{(L.ctrlKey||L.deltaY)&&(L.preventDefault(),I(_e*Math.exp(-ia(L.deltaY*(L.deltaMode?16:1),-200,200)/520),G(L)))},{passive:!1}),A(Ve,"click",()=>I(_e/1.5)),A(tt,"click",()=>I(_e*1.5)),A(We,"click",()=>I(1)),A(s,"keydown",L=>{if(!(L.key==="Escape"||L.ctrlKey||L.altKey||L.metaKey)&&(L.stopPropagation(),L.target!==fe)){if(L.key==="+"||L.key==="=")I(_e*1.5);else if(L.key==="-")I(_e/1.5);else if(L.key==="0")I(1);else if(L.key==="ArrowLeft"||L.key==="ArrowRight"){let F=L.key==="ArrowRight"?1:-1;if(u&&L.target.closest(".fo-floors")){let J=(u.indexOf(h)+F+u.length)%u.length;B(u[J].id,".fo-floors")}else if(f.length&&L.target.closest(".fo-directions")){let J=(f.indexOf(d)+F+f.length)%f.length;B(f[J].id,".fo-directions")}else o?(fe.value=fe.valueAsNumber+2*F,T()):k(R+F)}else return;L.preventDefault()}}),o){let L=function(F){ke=F===1,fe.value=ut[F],W.classList.toggle("fo-blend",ke);let J=ke?"\u6A21\u578B\u4E0D\u900F\u660E\u5EA6":"\u5206\u754C\u4F4D\u7F6E";V(".fo-range span").textContent=J,fe.setAttribute("aria-label",J),te.forEach((oe,Se)=>oe.setAttribute("aria-pressed",Se===F)),T()};m||V(".fo-views").style.setProperty("--spot-count",w.length>4&&!f.length?Math.ceil(w.length/2):w.length);for(let F of D.querySelectorAll(".fo-floors button"))A(F,"click",()=>{F.dataset.camera!==h.id&&B(F.dataset.camera,".fo-floors")});for(let F of D.querySelectorAll(".fo-directions button"))A(F,"click",()=>B(F.dataset.camera,".fo-directions"));if(re.forEach((F,J)=>A(F,"click",()=>{Q(J),_e=1,Re=ye=0,T()})),A(fe,"input",T),te.forEach((F,J)=>A(F,"click",()=>{P(),L(J)})),ve){let F=V(".fo-mark");A(F,"click",()=>{let J=ve.hasAttribute("hidden");ve.toggleAttribute("hidden",!J),F.setAttribute("aria-pressed",J),J&&!ke?(ut[0]=fe.valueAsNumber,fe.value=100):!J&&!ke&&fe.valueAsNumber===100&&(fe.value=ut[0]),T()})}ne.src=Gu(p("model")),L(Number(ke))}E&&(A(V(".fo-prev"),"click",()=>k(R-1)),A(V(".fo-next"),"click",()=>k(R+1))),Ye.forEach((L,F)=>A(L,"click",()=>k(F)));for(let L of K.querySelectorAll("img"))A(L,"load",_),A(L,"error",_);let ie=new ResizeObserver(T);if(ie.observe(W),cc=()=>{ie.disconnect(),C.abort(),Me.clear(),x?.remove(),D.remove(),cc=null},A(s,"close",()=>{s.open||cc?.()}),k(0),o&&n.spot){let L=w.findIndex(F=>F[6]===n.spot);L>0&&(Q(L),T())}}_m();document.querySelector("nav").insertAdjacentHTML("beforeend",`
  <button type="button" data-preset="wood" title="\u8FD1\u89C2\u6728\u6784\u3001\u5F69\u9970\u3001\u7A97\u68C2\u3001\u74E6\u9762\u3001\u53F0\u57FA\u3001\u533E\u989D\u4E0E\u7891\u523B">
    <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM3 9c6-1 5-4 9-6M3 14c6-1 8-7 13-7 2 0 3 1 5 1M3 18c6-1 9-8 14-7s1 5-2 5-6 3-7 5m6 0c2-2 5-1 7-3"/></svg>\u6750\u8D28
  </button>`);zu();var j=i=>document.getElementById(i),Qt={main:j("frame"),canvas:j("view"),ruler:j("ruler"),elevations:j("elevations")},Wm=[...document.querySelectorAll("[data-preset]")],Yt=(i=0,e=0,t=0)=>new N(i,e,t),Xm=Yt(0,1,0),Wb=["\u53F0\u57FA","\u7B2C\u4E00\u5C42","\u7B2C\u4E8C\u5C42","\u7B2C\u4E09\u5C42","\u7B2C\u56DB\u5C42","\u7B2C\u4E94\u5C42","\u5854\u5239"],Gs=new vo,Bi=new hn(Yt(0,0,-1),0),fi=new Pt(18,1,.1,1500),aa=new Ai(-25,25,35,-35,.01,1400),Mt,ot,Ee,hs,Br,cs,ge="main",Un=!1,Rt=!1,Yu=0,la=!1,Xb=!1,gt=1,Je=1,kr=65.77,Vr=0,qm=1,Yn=!0,et=[],rf=[],zs=[],Ym=[],Zm=[],qb=[[1,"\u526F\u9636",9.035,17.785],[1,"\u4E00\u5C42",13.824,15.475],[2,"\u4E8C\u5C42",22.57,14.59],[3,"\u4E09\u5C42",31.321,13.775],[4,"\u56DB\u5C42",39.603,12.995],[5,"\u4E94\u5C42",47.205,12.34]],zm=null,ks=!1,ln=0,Jt=null,Zu=0,fs=!1,xt,ra,oa,Yb=Pm(),$m=Np(Gs),ui=Dt.degToRad,di=(i,e)=>{i.classList.toggle("on",e),jm(i,e)},jm=(i,e)=>i.setAttribute("aria-pressed",String(e));function Zb(){return zm??=ea("assets/yingxian.glb.gz?v=tile47").catch(i=>{throw zm=null,i})}var hi,of,Gr;function Km(i,e,t){let n=2/i.projectionMatrix.elements[5],s=n*(i.isPerspectiveCamera?e:1);return{section:Rt,rotating:ks,offset:Bi.constant,clay:Un,distance:e,span:s,pixels:Mt.domElement.height,flight:Jt,level:Yn?Zn[ge]?.[8]:void 0,ceiling:Yn&&Dn(ge),nearest:i.isPerspectiveCamera?Math.max(.01,t)*n:s,overview:Yn&&!Zn[ge]&&et.every(r=>r.shown)}}async function $b(){try{let i=new Blob([await Zb()],{type:"model/gltf-binary"}),e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="Yingxian.glb",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e4)}catch{j("download").textContent="\u4E0B\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5"}}function jb(){let i=matchMedia("(pointer:coarse)").matches;Mt=new Kl({canvas:Qt.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance"}),Mt.setClearColor(0,0),Mt.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),Mt.shadowMap.enabled=!0,Mt.shadowMap.type=Oo,Mt.shadowMap.autoUpdate=!1,Mt.localClippingEnabled=!0,ra=new Po,oa=new is(15791871,.61),oa.position.set(2,-2,10),xt=new is,xt.target.position.set(0,31,0),xt.castShadow=!0,xt.shadow.mapSize.setScalar(Math.min(Mt.capabilities.maxTextureSize,i?1536:innerWidth<1440?2048:3072)),Object.assign(xt.shadow.camera,{left:-40,right:40,bottom:-48,top:53,near:20,far:200}),xt.shadow.camera.updateProjectionMatrix(),xt.shadow.normalBias=.042,xt.shadow.bias=-94e-6,Gs.add(ra,oa,xt,xt.target),Qt.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault(),pf("\u663E\u5361\u8D44\u6E90\u5DF2\u91CA\u653E\uFF0C\u5237\u65B0\u53EF\u91CD\u8BD5\u3002")})}var km=new WeakMap;function Wr(){let i=!1,e=Rt?[Bi]:null,t=new Set;for(let{mesh:n,original:s,plaster:r,sectionable:o}of rf)n.material=Un?r:s,o&&(Array.isArray(n.material)?n.material.forEach(a=>t.add(a)):t.add(n.material));for(let n of t)!!n.clippingPlanes!==Rt&&(i=!0,Rt&&km.set(n,n.side),n.side=Rt?pn:km.get(n)??sn,n.clippingPlanes=e,n.needsUpdate=!0);Ot(i)}function Jm(i,{keepClayColors:e=!0,sectionable:t=!0}={}){let n=new Map;i.traverse(s=>{if(!s.isMesh)return;Cp(s.geometry,s.material),ic(s.geometry,s.material),Ql(s.geometry,s.material),s.castShadow=s.receiveShadow=!0,s.material.userData.surface==="mural"&&(s.material=s.material.clone());let r=s.material,o=a=>{if(Yb(a),$m.register(a),a.clipShadows=t,!n.has(a)){let l=new Si({color:14341062,roughness:.91,metalness:0,vertexColors:e&&a.vertexColors,side:a.side,clipShadows:t});n.set(a,l)}return n.get(a)};rf.push({mesh:s,original:r,plaster:Array.isArray(r)?r.map(o):o(r),sectionable:t})})}function Kb(){let i=hs.userData.framing;hs.updateMatrixWorld(!0);let e=Wb.map((d,g)=>({i:g,name:d,nodes:[],bounds:new zt,shown:!0}));function t(d){let g=d.name.match(/^L([0-6])(?:[^0-9]|$)/i);if(g){let v=e[Number(g[1])];if(v.nodes.push(d),i){let{lo:m,hi:p}=i[v.i];v.bounds.set(Yt(...m),Yt(...p))}else v.bounds.expandByObject(d)}else d.children.forEach(t)}t(hs);for(let d of e)d.bounds.isEmpty()||et.push(d);let n=new zt;for(let d of et)n.union(d.bounds);if(kr=n.max.y-n.min.y,Vr=n.min.y,qm=kr/65.77,!et.length||!Number.isFinite(kr))throw Error("\u65E0\u6CD5\u8BC6\u522B L0\u2014L6 \u6A21\u578B\u56FE\u5C42");for(let d of et){if(i){let A=i[d.i].points;for(let D=0;D<A.length;D+=3)zs.push({point:Yt().fromArray(A,D),entry:d});continue}let{bounds:g}=d,v=24,m=16,p=Array.from({length:v},(A,D)=>Yt(Math.cos(D*2*Math.PI/v),0,Math.sin(D*2*Math.PI/v))),w=new Float32Array(v*m).fill(-1/0),b=[],y=Yt(),E=Yt(0,-1/0,0),C=Yt(0,1/0,0);for(let A of d.nodes)A.traverse(D=>{if(!D.isMesh)return;let M=D.geometry.attributes.position;if(D.isInstancedMesh){let x=new zt().setFromObject(D);for(let P of[x.min.x,x.max.x])for(let B of[x.min.y,x.max.y])for(let V of[x.min.z,x.max.z])zs.push({point:Yt(P,B,V),entry:d});return}for(let x=0;x<M.count;x++){y.fromBufferAttribute(M,x).applyMatrix4(D.matrixWorld),y.y>E.y&&E.copy(y),y.y<C.y&&C.copy(y);let P=Math.max(0,Math.min(m-1,Math.floor((y.y-g.min.y)*m/Math.max(.001,g.max.y-g.min.y))))*v;for(let B=0;B<v;B++){let V=y.x*p[B].x+y.z*p[B].z,W=P+B;V>w[W]&&(w[W]=V,b[W]?b[W].copy(y):b[W]=y.clone())}}});Number.isFinite(E.y)&&b.push(E,C),b.forEach(A=>zs.push({point:A,entry:d}))}for(let d of zs)d.baseY=d.point.y;for(let d of et)d.initial=d.bounds.clone();let s=document.createElement("canvas"),r=1024;s.width=s.height=r;let o=s.getContext("2d"),a=r/2,l=o.createRadialGradient(a,a,0,a,a,a);l.addColorStop(0,"rgba(36,23,10,.38)"),l.addColorStop(.59,"rgba(36,23,10,.22)"),l.addColorStop(.76,"rgba(36,23,10,.075)"),l.addColorStop(1,"rgba(36,23,10,0)"),o.fillStyle=l,o.fillRect(0,0,r,r);let c=new N;et[0].bounds.getSize(c);let u=c.x*1.48,h=c.z*1.42,f=[[-20.3,-19.9,40.6,39.8],[-7.55,19.8,15.1,5.85],[-7.2,-25.15,14.4,5.35],[-24.85,-6.9,4.65,13.8],[20.2,-6.9,4.65,13.8],[-10.935,19.8,3.16,3.57],[7.775,19.8,3.16,3.57]];o.beginPath();for(let[d,g,v,m]of f)o.rect(a+d*r/u,a+g*r/h,v*r/u,m*r/h);for(let[d,g]of[[.84,.19],[.25,.26],[.075,.48]])o.filter="blur("+d*r/u+"px)",o.fillStyle="rgba(46,33,21,"+g+")",o.fill();Br=new At(new ns(u,h),new an({map:new wo(s),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:2})),Im(Br.material),Br.rotation.x=-Math.PI/2,Br.position.set(0,Vr-.002,0),cs=new At(new ns(195,195),new Ao({color:3219732,transparent:!0,opacity:.075,depthWrite:!1})),cs.rotation.x=-Math.PI/2,cs.position.y=Vr-.02,cs.receiveShadow=!0,cs.material.onBeforeCompile=d=>{d.vertexShader=`varying vec2 place;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 place=position.xy;`),d.fragmentShader=`varying vec2 place;
`+d.fragmentShader.replace("#include <tonemapping_fragment>",`gl_FragColor.a *= 1. - smoothstep(22.,62.,length(place));
#include <tonemapping_fragment>`)},Gs.add(Br,cs)}function Jb(){let i=!ln&&et.every(a=>a.shown)&&!Rt&&Ee===aa&&Math.abs(Ee.quaternion.x)+Math.abs(Ee.quaternion.y)<1e-4;if(Qt.ruler.hidden=Qt.elevations.hidden=!i,!i)return;let e=Yt(0,Vr,0).project(Ee),t=Je*Ee.zoom/(Ee.top-Ee.bottom),n=(e.x+1)*gt/2,s=(1-e.y)*Je/2,r=n-25.15*qm*t-14,o=70;Qt.ruler.style.left=Math.max(o,Math.min(r,gt-20))+"px";for(let{el:a,y:l,id:c,r:u}of Zm){let h=s-l*t,f=n+(u+1)*t+6,d=n+22.5*t+8;a.hidden=!et.some(g=>g.i===c&&g.shown)||t<5||gt<875||d>gt-225||f<n||f<20||h<18||h>Je-16||h<88||h>Je-100,a.hidden||(a.style.top=h+"px",a.style.left=f+"px",a.style.setProperty("--run",Math.max(10,d-f)+"px"))}for(let{el:a,y:l,major:c,minor:u}of Ym){let h=s-l*t;a.hidden=gt<780||h<9||h>Je-9||r<355&&(h<100||h>Je-115)||!c&&u&&t<6.5||!c&&!u&&t<4.3&&l%10!==0||r<o-12,a.hidden||(a.style.top=h+"px")}}function Qb(){let i=(e,t=!1,n=!1)=>{let s=document.createElement("div");s.className="tick"+(t?" major":n?" minor":""),s.textContent=t?e.toFixed(2)+" m":n?"":String(e),Qt.ruler.appendChild(s),Ym.push({el:s,y:e,major:t,minor:n})};if(Math.abs(kr-65.77)<.01&&Math.abs(Vr)<.01)for(let[e,t,n,s]of qb){let r=document.createElement("div");r.className="datum",r.innerHTML=t+"\u6A90\u53E3 <b>"+n.toFixed(3)+" m</b>",Qt.elevations.appendChild(r),Zm.push({el:r,y:n,id:e,r:s})}i(0,!0),i(kr,!0);for(let e=1;e<kr-1.5;e++)i(e,!1,e%10!==0)}var Xr={main:{main:"\u5168\u666F"},south:{south:"\u5357\u7ACB\u9762",north:"\u5317\u7ACB\u9762",gate:"\u5357\u95E8",balcony:"\u5E73\u5EA7",rail:"\u62A4\u680F"},east:{east:"\u4E1C\u7ACB\u9762",west:"\u897F\u7ACB\u9762"},top:{top:"\u4FEF\u77B0",roof:"\u6512\u5C16\u9876",finial:"\u5854\u5239",bell:"\u98CE\u94C3"},frame:{frame:"\u526F\u9636",aisle:"\u5ECA\u5185",beam:"\u67F1\u5934",joint:"\u8F6C\u89D2"},near:{near:"\u67F1\u5934",infill:"\u8865\u95F4",corner:"\u8F6C\u89D2",grain:"\u6728\u7EB9","east-eave":"\u4E00\u5C42\u4E1C\u6A90",soffit:"\u6A90\u4E0B\u4EF0\u89C6"},section:{section:"\u5357\u5317\u5BF9\u5206",buddha:"\u5927\u4F5B",coffer:"\u85FB\u4E95",interior:"\u5185\u69FD\u6881\u67B6",wall:"\u5185\u58C1"},wood:{wood:"\u6728\u6784",paint:"\u5F69\u9970",window:"\u7A97\u68C2",tile:"\u74E6\u9762",stone:"\u53F0\u57FA",plaque:"\u533E\u989D",stele:"\u7891\u523B"}},Hr=i=>Object.hasOwn(Zo,i)?Zo[i]:null;function Or(i){let e=ui(i);return[5.36*Math.sin(e),7.4,5.36*Math.cos(e),i-180,-8,11.9,5.95,70,1]}var af={coffer:[[0,14.36,0,0,-89.97,14.65,10.72,78,1],"\u4EF0\u89C6 \xB7 \u6597\u516B\u85FB\u4E95"],"coffer-heart":[[0,16.46,0,0,-89.97,1.12,.86,43,1],"\u4E95\u5FC3 \xB7 \u9ED1\u767D\u5706\u7EB9"],"coffer-grid":[[.52,15.13,2.98,-9,-65,2.88,2.56,52,1],"\u6B63\u9762 \xB7 \u82B1\u683C\u4E0E\u5957\u83F1"],"coffer-corner":[[2.09,14.98,2.83,-38,-62,3.28,3.67,55,1],"\u8F6C\u89D2 \xB7 \u65B9\u683C\u4E0E\u5377\u4E91"]},Dn=i=>Object.hasOwn(af,i),lf={buddha:[[0,7.1,0,0,-14.38,12.35,8.85,79.42,1],"\u5357\u9762 \xB7 \u91CA\u8FE6\u5750\u50CF"],"buddha-face":[[0,12.6,-.48,0,-16,3.85,3.5,44,1],"\u8FD1\u770B \xB7 \u9762\u90E8\u4E0E\u53CC\u8033"],"buddha-side":[[0,9.62,-.12,48,-15,9.59,7.25,89.7,1],"\u659C\u4FA7 \xB7 \u624B\u52BF\u4E0E\u8863\u7EB9"],"buddha-back":[[0,7.4,0,180,-16.5,12.95,8.85,81.56,1],"\u5317\u9762 \xB7 \u8888\u88DF\u4E0E\u83B2\u5EA7"]},ki=i=>Object.hasOwn(lf,i),cf={"wall-sw":[Or(315),"\u5185\u69FD \xB7 \u897F\u5357\u58C1"],"wall-w":[Or(270),"\u5185\u69FD \xB7 \u897F\u58C1"],"wall-nw":[Or(225),"\u5185\u69FD \xB7 \u897F\u5317\u58C1"],"wall-ne":[Or(135),"\u5185\u69FD \xB7 \u4E1C\u5317\u58C1"],"wall-e":[Or(90),"\u5185\u69FD \xB7 \u4E1C\u58C1"],"wall-se":[Or(45),"\u5185\u69FD \xB7 \u4E1C\u5357\u58C1"],"gate-s":[[0,6.8,6.58,0,-10.4,12.92,11.54,120.5,1],"\u5185\u69FD \xB7 \u5357\u95E8\u5929\u738B"],"gate-n":[[0,6.8,-6.58,180,-10.4,12.92,11.54,120.5,1],"\u5185\u69FD \xB7 \u5317\u95E8\u5929\u738B"],"return-ne":[[2.465,6.54,-7.595,-161,-4,6.12,2.7,100.6,1],"\u5317\u95E8 \xB7 \u4E1C\u4FA7\u6298\u58C1"],"return-nw":[[-2.465,6.54,-7.595,161,-4,6.12,2.7,100.6,1],"\u5317\u95E8 \xB7 \u897F\u4FA7\u6298\u58C1"],"corridor-ne":[[4.53,6.51,-6.49,-166,-4,6.92,5.3,91,1],"\u56DE\u5ECA \xB7 \u4E1C\u5317\u8F6C\u89D2"],"corridor-s":[[3.09,7.88,10.46,180,-3,8.94,3.7,117,1],"\u56DE\u5ECA \xB7 \u5357\u58C1\u6B8B\u753B"],"passage-w":[[-1.91,5.59,11.17,90,0,4.37,2.72,69,1],"\u5357\u95E8\u6D1E \xB7 \u897F\u58C1"],"passage-e":[[1.91,5.59,11.17,-90,0,4.37,2.72,69,1],"\u5357\u95E8\u6D1E \xB7 \u4E1C\u58C1"]},$r=i=>Object.hasOwn(cf,i),Ws=i=>i.startsWith("gate-")||i.startsWith("return-"),qr=i=>i==="interior"||$r(i)&&!Ws(i)||Dn(i),us,$u,fc,Qm=0;function eg(){return $u??=new Ko().loadAsync("assets/buddha.glb?v=25").then(i=>fc=i.scene).catch(i=>($u=null,Qm=performance.now()+8e3,console.warn("\u65E0\u6CD5\u8BFB\u53D6\u9996\u5C42\u4F5B\u50CF",i),null))}function ju(i){!i||us||(Jm(i,{keepClayColors:!1,sectionable:!1}),et.find(e=>e.i===1).nodes[0].add(i),us=i,us.visible=!qr(ge),Wr(),Ot(!0))}function Vm(){return qr(ge)||!et.find(e=>e.i===1).shown?!1:Rt||ln||ki(ge)||Ws(ge)||ge==="gate"||et.every(e=>!e.shown||e.i<=1)?!0:Yn||!Ee?!1:2*(Ee===fi?ot.getDistance():1)/Ee.projectionMatrix.elements[5]<34&&ot.target.y<18||Ee===fi&&Ee.position.y<17&&Math.hypot(Ee.position.x,Ee.position.z)<20}function tg(){let i=!qr(ge);us?us.visible!==i&&(us.visible=i,Ot(!0)):Vm()&&(fc?ju(fc):!$u&&performance.now()>Qm&&eg().then(e=>{e&&Vm()&&!Jt&&hi.quiet()&&ju(e)}))}var hf={mural:["\u6831\u773C\u58C1","\u4E09\u5C42 \xB7 \u897F\u5357\u9762\u6731\u9F99"],"mural-se":["\u8D6D\u9EC4\u9F99","\u4E09\u5C42 \xB7 \u4E1C\u5357\u9762\u9EC4\u9F99"],"mural-low":["\u4E00\u5C42","\u4E00\u5C42 \xB7 \u4E1C\u9762\u767D\u9F99"],"mural-high":["\u4E94\u5C42","\u4E94\u5C42 \xB7 \u4E1C\u9762\u6B8B\u5F69"],paint:["\u65E7\u6F06","\u4E8C\u5C42 \xB7 \u6728\u6784\u65E7\u6F06"]},mc={window:["\u7A97\u68C2","\u4E8C\u5C42 \xB7 \u5357\u9762\u6B21\u95F4"],"window-north":["\u5317\u95E8","\u4E8C\u5C42 \xB7 \u5317\u9762\u534A\u5F00"],"window-door":["\u660E\u95F4","\u4E09\u5C42 \xB7 \u897F\u9762\u660E\u95F4"],"window-side":["\u659C\u9762","\u56DB\u5C42 \xB7 \u4E1C\u5357\u56DB\u6247"],"window-top":["\u4E94\u5C42","\u4E94\u5C42 \xB7 \u4E1C\u9762\u6B21\u95F4"]},ng={tile:["\u74E6\u9762","\u4E94\u5C42 \xB7 \u74E6\u9762"],mouth:["\u74E6\u53E3","\u4E94\u5C42 \xB7 \u74E6\u5F53\u4E0E\u6EF4\u6C34"],drip:["\u6EF4\u6C34","\u526F\u9636 \xB7 \u6EF4\u6C34\u74E6\u4E0E\u74E6\u5F53\u8FD1\u666F"],"nw-high":["\u897F\u5317\u6A90","\u56DB\u5C42 \xB7 \u897F\u5317\u9762\u74E6\u5F53\u4E0E\u7F3A\u53E3"],"ne-tile":["\u4E1C\u5317\u6A90","\u4E8C\u5C42 \xB7 \u4E1C\u5317\u9762\u4E0E\u4E1C\u9762\u4EA4\u89D2"],"sw-tile":["\u897F\u5357\u6A90","\u4E09\u5C42 \xB7 \u897F\u5357\u9762\u4E0E\u5357\u9762\u4EA4\u89D2"],"nw-tile":["\u89D2\u74E6","\u4E8C\u5C42 \xB7 \u897F\u5317\u9762\u4E0E\u5317\u9762\u4EA4\u89D2"],"hip-ridge":["\u5782\u810A","\u56DB\u5C42 \xB7 \u5782\u810A"],"hip-beast":["\u89D2\u517D","\u4E8C\u5C42 \xB7 \u810A\u517D\u4E0E\u5957\u517D"],"hip-head":["\u810A\u517D","\u4E8C\u5C42 \xB7 \u810A\u517D\u7279\u5199"],"hip-mask":["\u5957\u517D","\u4E8C\u5C42 \xB7 \u89D2\u6881\u5957\u517D\u7279\u5199"],"hip-low":["\u5377\u5C3E","\u56DB\u5C42 \xB7 \u5357\u6A90\u897F\u7AEF\u77ED\u9888\u810A\u517D"]},ig={stone:["\u53F0\u57FA","\u4E0A\u53F0 \xB7 \u8E0F\u9053\u4E0E\u6761\u77F3"],"stone-stairs":["\u8E0F\u9053","\u4E1C\u4E0A\u6708\u53F0 \xB7 \u8E0F\u6B65\u4E0E\u5782\u5E26"],"stone-west":["\u94FA\u5730","\u897F\u4E0A\u6708\u53F0 \xB7 \u94FA\u77F3\u4E0E\u8E0F\u9053"],"stone-south":["\u4E24\u7EA7","\u5357\u6708\u53F0 \xB7 \u4E24\u7EA7\u77F3\u4F5C"],"stone-turn":["\u5305\u89D2","\u4E1C\u4E0B\u6708\u53F0 \xB7 \u538B\u9876\u4E0E\u8F6C\u89D2\u77F3"],"stone-dress":["\u51FF\u75D5","\u516B\u89D2\u53F0 \xB7 \u77F3\u9762\u4E0E\u7070\u7F1D"],"stone-east":["\u6BDB\u77F3","\u4E1C\u6708\u53F0 \xB7 \u6761\u77F3\u4E0E\u6BDB\u77F3"],"stone-se":["\u6761\u77F3","\u4E1C\u5357\u9762 \xB7 \u4E0A\u4E0B\u4E24\u53F0"],"stone-panel":["\u5D4C\u77F3","\u5357\u6708\u53F0 \xB7 \u7891\u6846\u4E0E\u6761\u77F3"],plinth:["\u67F1\u7840","\u526F\u9636 \xB7 \u4E1C\u5357\u6A90\u67F1\u7840"],"plinth-corner":["\u89D2\u67F1","\u526F\u9636 \xB7 \u89D2\u67F1\u7840"],"plinth-gate":["\u95E8\u67F1","\u5357\u95E8 \xB7 \u67F1\u7840\u4E0E\u95E8\u69DB"],lion:["\u89D2\u77F3","\u4E0A\u53F0 \xB7 \u72EE\u5934\u89D2\u77F3"],"lion-head":["\u72EE\u5934","\u4E0A\u53F0 \xB7 \u72EE\u5934\u7279\u5199"],"lion-side":["\u659C\u770B","\u4E0A\u53F0 \xB7 \u89D2\u77F3\u659C\u770B"],"lion-worn":["\u4E1C\u5317","\u4E0A\u53F0 \xB7 \u4E1C\u5317\u89D2\u4F0F\u72EE"],"lion-terrace":["\u5357\u53F0","\u5357\u6708\u53F0 \xB7 \u72EE\u5934\u89D2\u77F3"],"lion-west":["\u897F\u53F0","\u897F\u6708\u53F0 \xB7 \u4E0B\u6C89\u89D2\u77F3"]},uf=i=>Object.hasOwn(ig,i),Ku=i=>uf(i)&&i!=="stone",ff=i=>Object.hasOwn(ng,i),Ju=i=>ff(i)&&i!=="tile",sg=i=>i==="tablet"||Object.hasOwn(hf,i)||Object.hasOwn(mc,i)||Object.hasOwn(Xr.wood,i)||ff(i)||uf(i)||!!Hr(i),rg=i=>Sn(i)?"top":$r(i)||Dn(i)||ki(i)?"section":sg(i)?"wood":Object.keys(Xr).find(e=>Object.hasOwn(Xr[e],i)),og=i=>i==="stele"||i==="tablet"||Hr(i)?.kind==="stele",ag=i=>Sn(i)||Dn(i)||ki(i)||og(i)||!!Hr(i)||Ju(i)||Ku(i),lg=i=>Object.hasOwn(Xr.frame,i),dc=i=>i!=="paint"&&Object.hasOwn(hf,i),Vs=i=>i==="rail"||i==="grain"||i==="east-eave"||Sn(i)||sg(i)||lg(i)||$r(i)||Dn(i)||ki(i),eM={"nw-high":"nw4","ne-tile":"ne2","sw-tile":"sw3","nw-tile":"nw2",frame:"porch",aisle:"porch",beam:"beam",joint:"corner",grain:"corner",rail:"railphoto","east-eave":"e1"},tM={main:[-27,9],south:[0,0],north:[180,0],east:[90,0],west:[-90,0],top:[-30,40],section:[0,0]},Zn={...iu,gate:[0,6.4,14.3,-13,2,8.2,13,35,1],balcony:[-.2,18.5,11.85,-28,8,6.1,9.1,32,2],rail:[-7.69,27.59,9.46,-13,-10,2.03,2.16,24,3],roof:[0,51.8,0,-27,26,23,33,30,5],finial:[0,59.2,0,-26,3,16.8,11.5,25,6],near:[-2.16,21.88,12.08,-23,-22,4.75,6.25,36,2],infill:[0,21.89,12.15,7,-20,4.35,6.5,34,2],corner:[5,21.58,12.4,42,-18,6.8,8.4,32,2],"east-eave":[12.6,15.43,4.33,98.8,-27.88,7.6,8.5,14.32,1],soffit:[3.5,21.65,12.8,27,-16,8.9,8,32,2],frame:[15.24,8.1,2.23,74,-11,4.6,4,25,1],aisle:[15.05,7.62,2.23,199,-24,4.35,3.25,53,1],beam:[9.88,46.18,1.82,78,-16,3.7,3.5,21,5],joint:[11.6,21.52,4.84,66,-19,4.8,3.95,25,2],grain:[12.24,22.17,5.08,52,-15,1.55,1.73,23,2],wood:[-5.95,8.33,15.42,-34,-11,3.65,3,18,1],paint:[4.48,20.24,11.57,34,-12,4.7,3.5,24.35,2],mural:[-9.695,30.296,5.254,-44,-6,1.27,2.58,42,3],"mural-se":[5.254,30.296,9.695,45,-5,1.28,2.58,42,3],"mural-high":[9.55,46.855,-2.899,90,-7,1.53,2.3,44,5],"mural-low":[11.4495,12.798,-3.43,90,-6,1.34,2.76,43,1],window:[3.341,19.754,11.145,13,6,3.06,2.49,27,2],"window-door":[-10.66,28.48,0,-81,7,3.42,4.28,29,3],"window-side":[7.24,37.26,7.24,38,6,3.41,4.18,27,4],"window-north":[0,19.74,-11.09,168,4,3.57,4.32,30,2],"window-top":[9.675,45.1,-2.93,81,6,2.9,2.23,25,5],tile:[-3.35,47.87,11.27,-34,24,4.95,3.95,23,5],mouth:[0,47.446,12.45,-9,8,.88,1.32,24,5],drip:[0,9.277,17.91,14,24,.5,.72,22,1],"nw-high":[-7,39.88,-11.61,-142,5,1.88,4.25,23,4],"ne-tile":[15.017,23.108,-6.22,119,7,.78,1.38,23,2],"sw-tile":[-5.851,31.73,14.126,-30,6,.78,1.38,23,3],"nw-tile":[-6.22,23.121,-15.017,-152,7,.76,1.16,23,2],"hip-ridge":[-4.81,40.89,11.62,-78,20,4.32,4.78,29,4],"hip-beast":[-6.07,23.54,14.67,-69,9,2.28,1.91,25,2],"hip-head":[-5.892,24.198,14.224,-72,4,.54,.43,22,2],"hip-mask":[-6.369,22.938,15.243,-52,8,.455,.421,22,2],"hip-low":[-5.1,41.16,12.312,-91,6,.555,.485,23,4],stone:[-6.77,2.54,18.25,-29,9,4.22,3.6,21,0],"stone-stairs":[19.15,2.52,5.02,26,28,4.92,7.64,20,0],"stone-west":[-19.97,2.49,4.82,-21,29,5.9,9.35,19,0],"stone-south":[0,1.86,24.84,3,3,5.82,16.92,25,0],"stone-turn":[24.83,1.24,6.84,58,20,2.25,2.94,20,0],"stone-dress":[16.65,3.24,8.3,40,7,1.08,1.42,21,0],"stone-east":[23.6,.96,5.81,65,6,3.13,5.26,24,0],"stone-se":[18.84,1.85,12.41,66,3,6.65,7.78,22,0],"stone-panel":[2.69,2.57,24.06,13,4,2.85,4.42,22,0],plinth:[9.069,3.69,12.239,71,23,1.04,1.38,25,1],"plinth-corner":[6.241,3.69,15.067,-11,19,1.1,1.41,25,1],"plinth-gate":[2.241,3.7,15.12,15,24,1.04,1.27,25,1],lion:[7.36,3.73,17.77,22.5,35,1.26,1.36,23,0],"lion-head":[7.36,3.77,17.77,9,24,.62,.67,22,0],"lion-side":[7.36,3.73,17.77,72,26,1.27,1.5,24,0],"lion-worn":[17.59,3.69,-7.27,134,44,1.17,1.31,23,0],"lion-terrace":[4.64,3.523,23.99,45,32,1.22,1.38,23,0],"lion-west":[-23.06,3.262,3.58,-50,32,1.48,1.55,24,0],plaque:[0,21.35,12.88,0,-4,2.86,4.39,22,2],stele:[3.96,4.9475,13.53,4,1.5,3.95,2.32,34,0],tablet:[-4.535,4.708,13.53,-4,1.5,3.32,2.4,31,0],interior:[-.4,12.9,0,-12,-57,12,12,78,1]};for(let[i,e]of Object.entries(Zo))Zn[i]=e.view;for(let[i,[e]]of Object.entries({...cf,...af,...lf}))Zn[i]=e;var Ln=j("choices"),Fi=j("choiceItems"),zr=j("choiceSides"),ca={buddha:"\u9996\u5C42\u91CA\u8FE6\u5750\u50CF",coffer:"\u9996\u5C42\u85FB\u4E95",wall:"\u9996\u5C42\u5185\u58C1",paint:"\u6831\u773C\u58C1\u4E0E\u65E7\u6F06",window:"\u7A97\u68C2\u4E0E\u683C\u6247",tile:"\u74E6\u9762\u4E0E\u6A90\u89D2",stone:"\u53F0\u57FA\u4E0E\u77F3\u4F5C",plaque:"\u533E\u989D",stele:"\u7891\u523B"},Qu=["\u5357\u9762","\u4E1C\u5357\u9762","\u4E1C\u9762","\u5317\u9762","\u897F\u9762","\u897F\u5357\u9762"],Hm=["\u526F\u9636","\u95E8\u5185","\u4E00\u5C42","\u4E8C\u5C42","\u4E8C\u5C42\u5E73\u5EA7\u4E0B","\u4E09\u5C42","\u56DB\u5C42","\u4E94\u5C42"];function nM(i){let e={buddha:lf,coffer:af,wall:cf,paint:hf,window:mc,tile:ng,stone:ig}[i],t=e?Object.entries(e).map(([n,[,s]])=>[n,s]):Object.entries(Zo).filter(([,n])=>n.kind===i).map(([n,s])=>[n,s.title]);return i==="stele"&&t.unshift(["stele","\u5357\u5ECA \xB7 \u4E1C\u4FA7\u4E24\u7891"],["tablet","\u5357\u5ECA \xB7 \u897F\u4FA7\u4E24\u7891"]),t.map(([n,s])=>{let r=n==="plaque-ni"?"\u5317\u9762\u95E8\u5185 \xB7 \u6A2A\u533E":n==="plaque-n3"?"\u5317\u9762\u4E09\u5C42 \xB7 \u6A2A\u533E":s,o=i==="plaque"?Qu.find(c=>r.startsWith(c)):"",[a,l]=r.slice(o.length).split(" \xB7 ");return{value:n,title:s,side:o,where:a,name:l}})}var df=Object.fromEntries(Object.keys(ca).map(i=>[i,nM(i)]));df.plaque.sort((i,e)=>Hm.indexOf(i.where)-Hm.indexOf(e.where));var zi=null;function Hs(i=!1){if(!zi)return;let e=zi;zi=null,Ln.hidden=!0,e.setAttribute("aria-expanded","false"),i&&e.focus({preventScroll:!0})}function cg(){if(!zi)return;let i=zi.getBoundingClientRect(),e=i.left+i.width/2,t=Math.max(10,Math.min(e-Ln.offsetWidth/2,innerWidth-Ln.offsetWidth-10));Ln.style.left=t+"px",Ln.style.setProperty("--tip",e-t+"px"),Ln.style.bottom=innerHeight-i.top+11+"px";let n=Math.min(j("tools").getBoundingClientRect().bottom+10,Math.max(10,i.top-160));Ln.style.maxHeight=Math.max(0,i.top-n-11)+"px"}function Gm(i){if(zi===i){Hs(!0);return}Hs(),Tn(),Yr(!1),zi=i;let e=i.dataset.key,t=df[e];i.setAttribute("aria-expanded","true"),Ln.setAttribute("aria-label","\u9009\u62E9"+ca[e]),Ln.dataset.kind=e,zr.hidden=e!=="plaque",zr.replaceChildren(),j("choiceTitle").textContent=ca[e],j("choiceTitle").hidden=e==="plaque";function n(r){for(let o of zr.children)jm(o,o.textContent===r);Fi.replaceChildren();for(let{value:o,title:a,where:l,name:c}of t.filter(u=>u.side===r)){let u=document.createElement("button");u.dataset.value=o,u.setAttribute("aria-label",a),u.setAttribute("aria-pressed",String(o===ge));let h=document.createElement("small");h.textContent=l,u.append(h,c),u.onclick=()=>{Hs(),ds(o,!1),j("angles").querySelector('[data-key="'+e+'"]').focus({preventScroll:!0})},Fi.append(u)}Fi.scrollTop=0,Fi.querySelector("[aria-pressed=true]")?.scrollIntoView({block:"nearest"})}if(e==="plaque")for(let r of Qu){let o=document.createElement("button");o.textContent=r,o.onclick=()=>n(r),zr.append(o)}Ln.hidden=!1,cg(),n(t.find(r=>r.value===ge)?.side??(e==="plaque"?Qu[0]:"")),(Fi.querySelector("[aria-pressed=true]")||Fi.firstChild).focus({preventScroll:!0})}function iM(){j("choiceClose").onclick=()=>Hs(!0);let i=e=>{zi&&!Ln.contains(e.target)&&!zi.contains(e.target)&&Hs()};document.addEventListener("pointerdown",i,!0),document.addEventListener("focusin",i),window.addEventListener("resize",cg),Ln.onkeydown=e=>{if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),Hs(!0);return}let t=[...Fi.children],n=[...zr.children],s=t.indexOf(e.target),r=n.indexOf(e.target),o=getComputedStyle(Fi).gridTemplateColumns.split(" ").length,a={ArrowLeft:-1,ArrowRight:1,ArrowDown:o,ArrowUp:-o},l;e.key==="Home"&&(l=(r<0?t:n).at(0)),e.key==="End"&&(l=(r<0?t:n).at(-1)),s>=0&&Object.hasOwn(a,e.key)&&(l=t[s+a[e.key]],e.key==="ArrowUp"&&s<o&&(l=zr.querySelector("[aria-pressed=true]")||j("choiceClose"))),e.target===j("choiceClose")&&e.key==="ArrowDown"&&(l=t[0]),r>=0&&(e.key==="ArrowDown"&&(l=Fi.querySelector("[aria-pressed=true]")||t[0]),(e.key==="ArrowRight"||e.key==="ArrowLeft")&&(l=n[(r+a[e.key]+n.length)%n.length])),l&&(e.preventDefault(),l.focus())}}function hc(){Hs();let i=Sn(ge)?"\u98CE\u94CE\u5B9E\u62CD":Dn(ge)?"\u85FB\u4E95\u56FE\u5F55":$r(ge)?"\u58C1\u753B\u56FE\u5F55":dc(ge)||Object.hasOwn(mc,ge)?"\u5B9E\u666F\u5BF9\u7167":"\u5B9E\u666F\u53E0\u5408",e=j("alignment");e.title=i,e.setAttribute("aria-label",i),e.querySelector("span").textContent=i;let t=rg(ge),n=j("angles"),s=Sn(ge),r=s?{top:"\u5C4B\u9876",bell:"\u53CC\u94CE","bell-close":"\u98CE\u53F6","bell-mouth":"\u4EF0\u770B","bell-high":"\u4E8C\u5C42"}:Xr[t];if(Gr?.view(ge),Vs(ge)||Vs(location.hash.slice(1))){let o=ge==="main"?"":"#"+ge;o!==location.hash&&history.replaceState(history.state,"",location.pathname+location.search+o)}if(Wm.forEach(o=>di(o,o.dataset.preset===t)),n.hidden=t==="main",n.replaceChildren(),!n.hidden)for(let[o,a]of Object.entries(r)){let l=document.createElement("button");if(l.dataset.key=o,l.textContent=a,Object.hasOwn(ca,o)){let c=df[o].find(u=>u.value===ge);l.className="photo-choice",l.setAttribute("aria-haspopup","dialog"),l.setAttribute("aria-controls","choices"),l.setAttribute("aria-expanded","false"),l.title=ca[o]+(c?" \xB7 "+c.title:""),l.setAttribute("aria-label",l.title),di(l,!!c),l.onclick=()=>Gm(l),l.onkeydown=u=>{(u.key==="ArrowDown"||u.key==="ArrowUp")&&(u.preventDefault(),Gm(l))}}else di(l,ge===o),l.onclick=()=>{ds(o),n.querySelector('[data-key="'+o+'"]').focus({preventScroll:!0})};n.append(l)}s&&n.append(Gr.button)}function pc(){let i=innerWidth,e=innerHeight,t=i<=595&&e>i,n=e<=580&&i>e,s=t?j("stack").getBoundingClientRect().bottom+10:n?12:i<885?j("brand").getBoundingClientRect().bottom+14:Math.max(22,e*.051),r=e-j("dock").getBoundingClientRect().top+(n?9:t?18:Math.max(17,e*.028));ag(ge)&&(s=Math.max(s,j("brand").getBoundingClientRect().bottom+10,j("tools").getBoundingClientRect().bottom+10),t&&e>i*1.8&&(r=Math.max(r,e-j("orientation").getBoundingClientRect().top+6)));let o=n?48:t?13:i<=880?56:Math.max(76,i*.07);document.body.style.setProperty("--pt",s+"px"),document.body.style.setProperty("--pb",r+"px");let a={top:s,bot:r,w:Math.max(i*.5,i-2*o),h:Math.max(e*.35,e-r-s)},l=Math.min(a.w/1045,a.h/1388);return Object.assign(j("poster").style,{left:i*.5-699*l+"px",top:s+(a.h-1388*l)/2+"px",width:1407*l+"px",height:1461*l+"px"}),a}function hg(i){return Zn[ge]&&!ag(ge)?0:(i.bot-i.top)*.5}function sM(i){Ee!==i&&(ot?.dispose(),Ee=i,ot=new rc(Ee,Qt.canvas),ot.zoomToCursor=!0,ot.screenSpacePanning=!0,ot.minDistance=.55,ot.maxDistance=650,ot.maxZoom=50,ot.minZoom=.27,ot.rotateSpeed=.73,ot.panSpeed=.9,ot.addEventListener("start",()=>{Jt=null,Yr(!1),Yn=!1}),ot.addEventListener("change",()=>{la||(Yn=!1,hi.motion(),Ot())}))}function Bs(i=!1){Jt=null,la=!0;let e=Ee,t=Ee?.position.clone(),n=fi.fov,s=ot?.target.clone(),r=Zn[ge],o=et.filter(w=>w.shown),a=pc(),l=["south","north","east","west","section"].includes(ge);sM(l?aa:fi),ot.minDistance=Ku(ge)?.19:Ju(ge)||Sn(ge)?.24:.55;let c=new zt;for(let w of o)c.union(w.bounds);let u=c.getCenter(Yt());u.x=u.z=0;let[h,f]=(tM[ge]||r.slice(3,5)).map(ui),d=Yt(Math.sin(h)*Math.cos(f),Math.sin(f),Math.cos(h)*Math.cos(f)),g=Xm.clone().cross(d).normalize(),v=d.clone().cross(g);Ee.zoom=1;let m;if(r){u=Yt(...r.slice(0,3)),Ee.fov=r[7];let w=Math.max(r[5],r[6]*Je/gt);if(Hr(ge)?.kind==="plaque"&&gt>595){let b=Math.max(.5*gt,2*j("stack").getBoundingClientRect().left-gt-32);w=Math.max(w,r[6]*.89*Je/b)}if(Hr(ge)?.kind==="plaque"&&(w=Math.max(w,r[5]*.71*Je/a.h)),(Ju(ge)||Sn(ge)||Ku(ge))&&(w=Math.max(w,r[5]*.77*Je/a.h)),og(ge)){let b=Hr(ge)?r[5]*.74:ge==="stele"?2.92:2.44;w=Math.max(w,b*Je/a.h)}ge==="coffer"&&(w=Math.max(w,10.1*Je/a.h)),ki(ge)&&(w=Math.max(w,r[5]*.93*Je/a.h,r[6]*Je/a.w)),m=w/(2*Math.tan(ui(Ee.fov/2))),Vs(ge)&&(m=r[5]/(2*Math.tan(ui(Ee.fov/2))),Ee.fov=Dt.radToDeg(2*Math.atan(w/(2*m)))),ge==="interior"&&(m=Math.min(m,10.25))}else{let w=zs.filter(b=>b.entry.shown).map(({point:b})=>b);if(l){let b=Math.max(...w.map(y=>Math.max(Math.abs(y.dot(g))*Je/a.w,Math.abs(y.y-u.y)*Je/a.h)));Object.assign(Ee,{left:-b*gt/Je,right:b*gt/Je,bottom:-b,top:b}),m=160}else{Ee.fov=ge==="top"?25:18;let b=Math.tan(ui(Ee.fov*.5));for(let y=0;y<5;y++){let E=w.map(A=>A.clone().sub(u));m=Math.max(...E.map(A=>A.dot(d)+Je/b*Math.max(Math.abs(A.dot(v))/a.h,Math.abs(A.dot(g))/a.w)));let C=E.map(A=>A.dot(v)/(m-A.dot(d)));u.addScaledVector(v,(Math.max(...C)+Math.min(...C))*.5*m)}}}Ee.setViewOffset(gt,Je,0,hg(a),gt,Je);let p=d.multiplyScalar(m);if(i&&e===Ee&&Ee===fi&&!matchMedia("(prefers-reduced-motion:reduce)").matches){let w=new Ri().setFromVector3(t.sub(s)),b=new Ri().setFromVector3(p);b.theta=w.theta+Math.atan2(Math.sin(b.theta-w.theta),Math.cos(b.theta-w.theta));let y=Ee.fov,E=performance.now();if(r){let C=Ee.clone();C.position.copy(u).add(p),C.near=.03,C.far=500,C.lookAt(u),C.updateProjectionMatrix(),hi.preload(C,{...Km(C,m,m),level:r[8]})}Jt=C=>{let A=Dt.clamp((C-E)/740,0,1),D=(1-Math.cos(A*Math.PI))/2;ot.target.lerpVectors(s,u,D),Ee.position.setFromSphericalCoords(Dt.lerp(w.radius,b.radius,D),Dt.lerp(w.phi,b.phi,D),Dt.lerp(w.theta,b.theta,D)).add(ot.target),Ee.fov=Dt.lerp(n,y,D),A>=1&&(Jt=null)},Jt(E)}else Ee.position.copy(u).add(p),ot.target.copy(u);Ee.updateProjectionMatrix(),ot.update(),la=!1,Yn=!0,document.body.dataset.detail="refining",Ot()}var qu=new N,uc=0;function rM(){let i=ge==="rail"||lg(ge)||Object.hasOwn(Xr.near,ge)||ge==="wood"||ff(ge),e=uf(ge),t=!Jt&&Ee===fi?ot.getDistance()*Math.tan(ui(Ee.fov/2))*Math.max(1,Ee.aspect):1/0,n=i&&t<5.2?9.5:e&&t<4.2?6.65:Sn(ge)&&t<1.72?3.85:0;if(!n&&!uc||n===uc&&!Mt.shadowMap.needsUpdate&&qu.distanceToSquared(ot.target)<.16)return;let s=xt.shadow.camera;if(n){qu.copy(ot.target);let r=xt.position.clone().sub(xt.target.position).normalize(),o=new N().crossVectors(s.up,r).normalize(),a=new N().crossVectors(r,o),l=qu.clone().sub(xt.position),c=l.dot(o),u=l.dot(a);Object.assign(s,{left:c-n,right:c+n,bottom:u-n,top:u+n}),xt.shadow.normalBias=i?.005:.0026,xt.shadow.bias=i?-15e-6:-9e-6}else Object.assign(s,{left:-40,right:40,bottom:-48,top:53}),xt.shadow.normalBias=.042,xt.shadow.bias=-94e-6;uc=n,s.updateProjectionMatrix(),Mt.shadowMap.needsUpdate=!0}function Ot(i=!1,e=!1){Mt&&(e||of?.cancel(),i&&(Mt.shadowMap.needsUpdate=!0),Yu||(Yu=requestAnimationFrame(oM)))}function oM(i){if(Yu=0,!Ee||!fs||j("modal").open&&(document.body.dataset.ready==="true"||j("modal").querySelector(".folio-alignment")))return;if(!hi.available()){Ot(!1,!0);return}let e=Math.max(0,Math.min(100,i-Zu));Zu=i,(Jt||ks)&&(la=!0,Jt?Jt(i):Ee.position.sub(ot.target).applyAxisAngle(Xm,-e*115e-6).add(ot.target),ot.update(),la=!1,(Jt||ks)&&Ot()),Xb=Ee===aa&&Math.abs(Ee.quaternion.x)+Math.abs(Ee.quaternion.y)<1e-4,Br.visible=cs.visible=et[0].shown&&!Rt&&Ee.position.y>Vr+.01&&Ee!==aa;let t=1;if(Ee===fi){let c=Ee.getWorldDirection(Yt()),u=Ee.position.dot(c),h=1/0;for(let f of zs)f.entry.shown&&(h=Math.min(h,f.point.dot(c)-u));t=h,Ee.near=Math.max(.03,h*.37),Ee.far=Math.max(250,Ee.position.length()+170),Ee.updateProjectionMatrix()}!Jt&&hi.quiet()&&!us&&(!Yn||fc)&&tg(),rM();let n=Rt||ln>0||!et[2].shown||qr(ge)||Ws(ge)||ki(ge);$m.expose(Ee,n,us?.visible,Un||et.some(c=>!c.shown));let s=hi.update(Ee,Km(Ee,ot.getDistance(),t));Mt.shadowMap.needsUpdate&&hi.shadowCasters(uc?xt:null);let r=Gr.frame(i,Jt);r&&Ot(!1,!0),Mt.render(Gs,Ee),hi.drawn(),!Jt&&!ks&&!r&&hi.quiet()&&of.present(s),document.body.dataset.detail!==s&&(document.body.dataset.detail=s),j("poster").hidden||requestAnimationFrame(()=>{fs&&(j("poster").hidden=j("loading").hidden=!0)});let o=ot.getAzimuthalAngle();j("needle").setAttribute("transform","rotate("+Dt.radToDeg(o)+" 34 34)");let a=Ee===fi?2*ot.getDistance()*Math.tan(ui(Ee.fov/2)):(Ee.top-Ee.bottom)/Ee.zoom,l=[.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100].filter(c=>c*Je/a<=97).pop()||.01;j("ticks").style.width=l*Je/a+"px",j("length").textContent=l+" m",document.body.classList.toggle("focus",!!Zn[ge]||a<Math.min(52,1.07*(et.at(-1).bounds.max.y-et[0].bounds.min.y))&&!Yn),Jb(),j("points").hidden||uM()}function aM(){zu();let i=gt/Je;if(gt=Qt.main.clientWidth,Je=Qt.main.clientHeight,gt<=0||Je<=0||!fs){pc();return}if(Mt.setPixelRatio(Math.min(devicePixelRatio||1,2)),Mt.setSize(gt,Je,!1),Yn)Bs();else{Ee===aa&&(Ee.left*=gt/Je/i,Ee.right*=gt/Je/i);let e=pc();Ee.setViewOffset(gt,Je,0,hg(e),gt,Je),Ot()}}function Yr(i){ks!==i&&(ks=i,di(j("rotate"),i),i&&(Jt=null,Zu=performance.now()),Ot())}var ug={\u9ED8\u8BA4:[-47,37,100],\u6E05\u6668:[77,12,86],\u6B63\u5348:[0,72,108],\u9EC4\u660F:[-76,9,95]},fg={\u6674\u6717:0,\u8584\u4E91:42,\u9634\u5929:92},ef=["bearing","altitude","power","cloud"];function sa([i=-47,e=37,t=100,n=0]=[]){let s=ui(i),r=ui(e),o=n/100,a=1-Dt.smoothstep(e,6,35);Gp(o),xt.position.set(118*Math.sin(s)*Math.cos(r),31+118*Math.sin(r),118*Math.cos(s)*Math.cos(r)),xt.color.setHex(16773340).lerp(new Pe(16757098),a).lerp(new Pe(16775663),o),xt.intensity=(2.97-.47*a)*t*.01*(1-.95*o),xt.shadow.radius=1.2+o,ra.color.setHex(14675967).lerp(new Pe(15922943),o),ra.groundColor.setHex(16771540).lerp(new Pe(14542062),o*.68),ra.intensity=(2.02-.39*a)*(1+.51*o),oa.color.setHex(15791615).lerp(new Pe(16769474),a),oa.intensity=(.61-.18*o)*(1-.24*a),cs.material.opacity=.00155*t*(1-.89*o),document.body.dataset.sky=o>.8?"cloudy":o>.1?"veil":a>.5?"warm":"clear",j("sunDisc").style.cssText="left:"+(50+i*.24)+"%;bottom:"+(23+e*.73)+"%;opacity:"+(1-.6*o)*Math.min(t/85,1);let l=[i,e,t,n];ef.forEach((c,u)=>{j(c).value=l[u],j(c).nextElementSibling.value=l[u]+(u<2?"\xB0":"%")});for(let c of j("lighting").children)di(c,ug[c.textContent].every((u,h)=>l[h]===u));for(let c of j("weather").children)di(c,fg[c.textContent]===n);Ot(!0)}function lM(){let i=()=>ef.map(e=>+j(e).value);for(let e of ef)j(e).oninput=()=>sa(i());for(let[e,t]of[["lighting",ug],["weather",fg]])for(let[n,s]of Object.entries(t)){let r=document.createElement("button");r.textContent=n,r.onclick=()=>sa(e==="lighting"?[...s,+j("cloud").value]:[...i().slice(0,3),s]),j(e).append(r)}j("sunReset").onclick=()=>sa(),sa()}var tf="";function Os(){let i=et.filter(n=>n.shown).length,e=ln*3.15;Am(et.find(n=>n.i===1).shown,e);for(let n of et){let s=e*n.i;for(let r of n.nodes)r.visible=n.shown,r.position.y=s;n.bounds.copy(n.initial).translate(Yt(0,s,0)),n.check.checked=n.shown,n.check.disabled=i===1&&n.shown,n.solo.textContent=i===1&&n.shown?"\u8FD8\u539F":"\u72EC\u663E",n.solo.setAttribute("aria-label",i===1&&n.shown?"\u663E\u793A\u5168\u90E8":"\u72EC\u663E"+n.name),di(n.solo,i===1&&n.shown)}for(let n of zs)n.point.y=n.baseY+e*n.entry.i;tg(),xt.target.position.y=31+e*3,xt.position.y=31+e*3+118*Math.sin(ui(+j("altitude").value)),j("spread").value=Math.round(ln*100),j("spread").nextElementSibling.value=j("spread").value+"%",di(j("clay"),Un),di(j("cut"),Rt),j("offsetBox").hidden=!Rt,j("offset").value=Bi.constant,j("offset").nextElementSibling.value=Bi.constant.toFixed(1)+" m",j("layers").classList.toggle("on",i<et.length||ln>0||Rt||Un||!j("layerPanel").hidden&&!j("float").hidden);let t=[ln,Rt,Bi.constant,...et.map(n=>n.shown)].join("/");Ot(tf!==t),tf=t}function cM(){for(let i of et.slice().reverse()){let e=document.createElement("div");e.className="row",e.innerHTML='<label><input type="checkbox" checked>'+["\u53F0\u57FA\u4E0E\u8E0F\u9053","\u4E00\u5C42\u4E0E\u526F\u9636","\u4E8C\u5C42\u4E0E\u5E73\u5EA7","\u4E09\u5C42\u4E0E\u5E73\u5EA7","\u56DB\u5C42\u4E0E\u5E73\u5EA7","\u4E94\u5C42\u4E0E\u6512\u5C16\u9876","\u5854\u5239\u4E0E\u94C1\u94FE"][i.i]+"</label><button>\u72EC\u663E</button>",i.check=e.querySelector("input"),i.solo=e.querySelector("button"),i.check.onchange=()=>{i.shown=i.check.checked,Os(),Yn&&!Zn[ge]&&Bs()},i.solo.onclick=()=>{let t=i.shown&&et.filter(n=>n.shown).length===1;et.forEach(n=>n.shown=t||n===i),Zn[ge]&&(ge="main",hc()),Os(),Bs(),innerWidth<900&&Tn()},j("rows").appendChild(e)}j("all").onclick=()=>{et.forEach(i=>i.shown=!0),ln=0,Os(),Bs()},j("clay").onclick=()=>{Un=!Un,Os(),Wr()},j("cut").onclick=()=>{Rt=!Rt,Bi.constant=0,Rt?(ge="section",et.forEach(i=>i.shown=!0),ln=0):ge==="section"&&(ge="south"),hc(),Wr(),Os(),Bs()},j("offset").oninput=()=>{tf="",Bi.constant=+j("offset").value,j("offset").nextElementSibling.value=Bi.constant.toFixed(1)+" m",Ot(!0)},j("spread").oninput=()=>{ln=+j("spread").value/100,Zn[ge]&&(ge="main",hc()),Os(),Bs()}}var nf=[[6,"\u5854\u5239",60.4,1,"finial","\u5239\u5EA7\u4E0A\u76AE\u6807\u9AD8 56.250 \u7C73\uFF0C\u81F3\u5239\u5C16\u8FD8\u6709 9.520 \u7C73\u3002\u8986\u94B5\u548C\u4E94\u91CD\u76F8\u8F6E\u4E4B\u4E0A\u6536\u4EE5\u4EF0\u6708\u3001\u5B9D\u73E0\u3002"],[5,"\u6512\u5C16\u9876",51,6,"roof","\u516B\u6761\u5C4B\u810A\u5411\u4E2D\u5FC3\u6C47\u805A\u3002\u9876\u5C42\u5404\u9053\u69EB\u7684\u6C34\u5E73\u95F4\u8DDD\u548C\u4E3E\u9AD8\u51B3\u5B9A\u5761\u9762\u66F2\u7EBF\u3002"],[5,"\u4E94\u5C42",45.1,9.9,"top","\u6700\u9AD8\u660E\u5C42\u7684\u5916\u69FD\u67F1\u5934\u5BF9\u8FB9\u8DDD\u4E3A 19.276 \u7C73\u3002\u4E94\u5C42\u6A90\u53E3\u5728\u5730\u576A\u4EE5\u4E0A 47.205 \u7C73\u3002"],[4,"\u5E73\u5EA7",35.9,11.9,"balcony","\u56DB\u9053\u5E73\u5EA7\u7531\u6697\u5C42\u94FA\u4F5C\u627F\u6258\u3002\u6BCF\u9762\u680F\u6746\u5206\u4E3A\u56DB\u6BB5\uFF0C\u4E09\u6839\u77ED\u67F1\u5206\u522B\u4E0E\u677F\u4E0B\u7684\u51FA\u5934\u6728\u5BF9\u9F50\u3002"],[3,"\u6697\u5C42",26.3,11.2,"section","\u76F8\u90BB\u7684\u660E\u5C42\u4E4B\u95F4\u85CF\u6709\u6697\u5C42\u3002\u659C\u6491\u4E0E\u6C34\u5E73\u6881\u678B\u76F8\u4EA4\uFF0C\u5E73\u5EA7\u7531\u6B64\u5411\u5916\u51FA\u6311\u3002"],[2,"\u6597\u6831",21.7,12.4,"near","\u67F1\u5934\u3001\u8865\u95F4\u548C\u8F6C\u89D2\u7684\u94FA\u4F5C\u5206\u522B\u4F4D\u4E8E\u67F1\u9876\u3001\u4E24\u67F1\u4E4B\u95F4\u548C\u89D2\u67F1\u4E0A\u3002\u5B83\u4EEC\u5411\u5916\u51FA\u6311\uFF0C\u627F\u6258\u5C4B\u6A90\u3002"],[1,"\u9996\u5C42\u91CD\u6A90",13.8,15.6,"south","\u7B2C\u4E00\u660E\u5C42\u6A90\u53E3\u6807\u9AD8 13.824 \u7C73\uFF0C\u5916\u56F4\u518D\u52A0\u526F\u9636\u4E00\u6A90\uFF0C\u5168\u5854\u5171\u516D\u9053\u6A90\u3002"],[1,"\u526F\u9636",8.8,17,"frame","\u9996\u5C42\u5916\u5708\u7ED5\u4EE5\u4E00\u5468\u5ECA\u5E91\u3002\u526F\u9636\u4E0E\u9996\u5C42\u5171\u7528\u6807\u9AD8 3.635 \u7C73\u7684\u53F0\u57FA\uFF0C\u526F\u9636\u666E\u62CD\u678B\u4E0A\u76AE\u6807\u9AD8\u4E3A 8.012 \u7C73\u3002"],[0,"\u53F0\u57FA",1.9,19,"south","\u65B9\u5F62\u4E0B\u53F0\u627F\u6258\u516B\u89D2\u5F62\u4E0A\u53F0\u3002\u6B63\u5357\u6708\u53F0\u5411\u5916\u4F38\u51FA\uFF0C\u7531\u8E0F\u9053\u63A5\u81F3\u5730\u9762\u3002"]];function hM(){nf.forEach(i=>{let[,e,,,t,n]=i,s=document.createElement("button");s.textContent=e,i.el=s,s.onclick=()=>{Tn(),j("note").querySelector("h3").textContent=e,j("note").querySelector("p").textContent=n,j("note").hidden=!1,j("detail").onclick=()=>{ha(!1),ds(t)}},j("points").append(s)}),j("pins").onclick=()=>{Tn(),ha(j("points").hidden)},j("unpin").onclick=()=>j("note").hidden=!0}function ha(i){j("points").hidden=!i,di(j("pins"),i),j("note").hidden=!0,Ot()}function uM(){let i=ot.getAzimuthalAngle(),e=[],t=j("dock").getBoundingClientRect().top-13,n=j("brand").getBoundingClientRect().bottom+12;nf.forEach(([s,r,o,a],l)=>{let c=nf[l].el,u=et[s],h=l%2?1:-1,f=i+h*.65,d=Rt?0:a,g=Yt(Math.sin(f)*d,o+ln*3.15*s,Math.cos(f)*d).project(Ee),v=(g.x+1)*gt/2+h*Math.min(gt*.11,64),m=(1-g.y)*Je/2;c.hidden=!u.shown||g.z>1||g.z<-1||v<40||v>gt-40||m<n||m>t||e.some(([p,w])=>Math.abs(p-v)<84&&Math.abs(w-m)<34),c.hidden||(e.push([v,m]),c.style.left=v+"px",c.style.top=m+"px")})}function Tn(i=""){let e=i==="day",t=i==="layers";j("float").hidden=!i,j("float").classList.toggle("solar",e),j("panelTitle").textContent=e?"\u65E5\u7167":"\u6784\u4EF6\u5206\u5C42",j("sunPanel").hidden=!e,j("layerPanel").hidden=!t,j("layers").setAttribute("aria-expanded",String(t)),j("day").setAttribute("aria-expanded",String(e)),j("day").classList.toggle("on",e),j("layers").classList.toggle("on",t||Un||Rt||ln>0||et.some(n=>!n.shown)),i&&(j("float").scrollTop=0,j("note").hidden=!0)}function ds(i,e=!0){Tn(),Yr(!1),j("note").hidden=!0,(Sn(i)||Sn(ge))&&(e=!1),(i==="aisle"||ge==="aisle"||qr(i)||qr(ge)||ki(i)||ki(ge)||Ws(i)||Ws(ge))&&(e=!1),ge=i,Zn[i]&&(et.forEach(n=>n.shown=!0),ln=0);let t=i==="section";Vs(i)&&ha(!1),(Rt!==t||Un&&Vs(i))&&(Rt=t,Vs(i)&&(Un=!1),Wr()),Bi.constant=0,hc(),Os(),Bs(e)}function fM(){ha(!1),et.forEach(i=>i.shown=!0),ln=0,Un=!1,Rt=!1,sa(),Wr(),ds("main",!1),location.hash&&history.replaceState(null,"",location.pathname+location.search)}function Zr(){let i=location.hash.slice(1),e=/^(?:compare|alignment)(?:\/(air|side|up|north|nw(?:[2-5])?|(?:ne|sw)[0-5]|south|e[0-5]|[bc][234]|porch|beam|corner|railphoto))?(?:\/(column|bay|plaques|side-ang|corner-ang|bracket|tips|deck|spire|apron|porch-row|first-row|second-row|row|left-end|right-end))?\/?$/.exec(i);return e?{kind:"alignment",camera:e[1]||"porch",spot:e[2]}:i==="gallery"||i==="photos"?{kind:"photos"}:i==="about"||i==="draw"?{kind:i}:null}function dM(i,e){history.replaceState(history.state,"",location.pathname+location.search+"#compare/"+i+(e?"/"+e:""))}function Oi(i,e="porch",t){Gr?.stop(),Tn(),Yr(!1);let n=j("modal");if(n.classList.toggle("info",i==="about"),n.classList.toggle("window-study",i==="windows"||i==="interior-art"),j("modalBody").replaceChildren(),n.open||n.showModal(),i==="interior-art"){Fr(),j("heading").textContent=Dn(e)?"\u9996\u5C42\u85FB\u4E95\u56FE\u5F55":"\u9996\u5C42\u58C1\u753B\u56FE\u5F55";let s=document.createElement("iframe");s.title=Dn(e)?"\u6597\u516B\u85FB\u4E95\u4E0E\u6444\u5F71\u8D44\u6599":"\u9996\u5C42\u5185\u58C1\u4E0E\u6444\u5F71\u8D44\u6599";let r=Ws(e)||e.startsWith("corridor-")||e.startsWith("passage-");s.src="interior.html?embed=1&v=27"+(Dn(e)?"#ceiling":r?"#doors":""),s.onload=()=>{let o=s.contentDocument;if(o){o.querySelector("nav")?.remove(),o.querySelector("h1")?.remove(),o.body.classList.add("embedded"),(Dn(e)||r)&&o.querySelector(r?"#doors":"#ceiling")?.scrollIntoView({block:"start"});for(let a of o.querySelectorAll('a[href^="./#"]')){let l=a.hash.slice(1);!$r(l)&&!Dn(l)||(l===e&&a.setAttribute("aria-current","location"),a.onclick=c=>{c.ctrlKey||c.metaKey||c.shiftKey||c.altKey||(c.preventDefault(),n.close(),ds(l,!1))})}}},j("modalBody").append(s)}else if(i==="bells"){Fr(),j("heading").textContent="\u6A90\u89D2\u98CE\u94CE";let s=j("bell-photos").content.cloneNode(!0);if(e==="bell-high"){let r=s.querySelector(".bell-plates");r.prepend(r.lastElementChild)}j("modalBody").append(s)}else if(i==="windows"){Fr();let s=dc(e)?"\u6831\u773C\u58C1":"\u7A97\u68C2";j("heading").textContent=s+"\u5B9E\u666F\u5BF9\u7167";let r=document.createElement("iframe");r.title=s+"\u5B9E\u62CD\u4E0E\u4E09\u7EF4\u6A21\u578B",r.src=(dc(e)?"murals":"windows")+".html?embed=1#"+e,j("modalBody").append(r)}else if(i==="about"){Fr(),j("heading").textContent="\u56FE\u5F55\u8BF4\u660E",j("modalBody").append(j("description").content.cloneNode(!0));for(let s of j("modalBody").querySelectorAll('a[href^="#"]'))s.onclick=r=>{!fs||!Vs(s.hash.slice(1))||s.hash!==location.hash||(r.preventDefault(),n.close(),ds(s.hash.slice(1)))};j("download").onclick=$b}else Xu(i,e,dM,{spot:t});j("modalBody").scrollTop=0}function dg(i=!1){let e=location.hash.slice(1),t=Zr(),n=t?.kind||{front:"south",brackets:"near",side:"east",daylight:"day",layers:"layers",section:"section",wall:"wall-se"}[e]||e;!i&&j("modal").open&&j("modal").close(),et.forEach(s=>s.shown=!0),ln=0,Un=n==="clay",ha(!1),Wr(),ds(rg(n)?n:"main",!1),!i&&t&&Oi(t.kind,t.camera,t.spot),["day","layers"].includes(n)&&Tn(n)}var sf="";function pM(i){sf=Zr()?"":location.hash,history.replaceState(history.state,"",location.pathname+location.search+"#compare"+(i?"/"+i:"")),Oi("alignment",i)}function mM(){let i=j("modal");for(let t of["alignment","draw","photos","about"])j(t).onclick=()=>{if(t==="alignment"&&Sn(ge))return Oi("bells",ge);if(t==="alignment"&&($r(ge)||Dn(ge)))return Oi("interior-art",ge);if(t==="alignment"&&(dc(ge)||Object.hasOwn(mc,ge)))return Oi("windows",ge);if(t==="alignment")return pM(eM[ge]);Oi(t)};j("exit").onclick=()=>i.close(),i.addEventListener("click",t=>{if(t.target!==i)return;let n=i.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&i.close()}),i.onclose=()=>{i.open||(j("modalBody").replaceChildren(),Zr()?.kind==="alignment"&&history.replaceState(history.state,"",location.pathname+location.search+sf),sf=""),Ot()},window.addEventListener("hashchange",()=>{if(fs){dg(!1);return}let t=Zr();t?Oi(t.kind,t.camera,t.spot):i.open&&i.close()});let e=()=>{let t=!!document.fullscreenElement;j("wide").innerHTML=ta(t?"small":"wide"),j("wide").title=t?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F",j("wide").setAttribute("aria-label",j("wide").title)};document.fullscreenEnabled||(j("wide").hidden=!0),j("wide").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{j("wide").hidden=!0}},document.addEventListener("fullscreenchange",e),new ResizeObserver(aM).observe(Qt.main)}function gM(){lM(),cM(),hM(),iM(),Wm.forEach(i=>i.onclick=()=>ds(i.dataset.preset));for(let i of["layers","day"])j(i).onclick=()=>Tn(j(i).getAttribute("aria-expanded")==="true"?"":i);j("rotate").onclick=()=>{Tn(),Yr(!ks)},j("home").onclick=fM,j("dismiss").onclick=()=>Tn(),Qt.canvas.addEventListener("pointerdown",()=>{Tn(),j("note").hidden=!0}),document.addEventListener("keydown",i=>{i.key==="Escape"&&!j("modal").open&&(Tn(),j("note").hidden=!0,Yr(!1))})}function pf(i){Gr?.stop(),fs=!1,document.body.dataset.ready="false",j("loading").hidden=!1,j("loading").textContent=i+" \u5F53\u524D\u4E3A\u9759\u6001\u56FE\u3002",j("poster").hidden=!1,j("points").hidden=!0,Qt.ruler.hidden=Qt.elevations.hidden=!0,Tn();let e=Zr();!j("modal").open&&e&&Oi(e.kind,e.camera,e.spot)}async function vM(i){let e=Mt.extensions.has("KHR_parallel_shader_compile")?Mt.compileAsync(Gs,fi):Mt.compile(Gs,fi),t=new Set;for(let{original:s}of rf)for(let r of Array.isArray(s)?s:[s])for(let o of[r.map,r.normalMap,r.roughnessMap,r.metalnessMap])o&&t.add(o);await i();let n=performance.now();for(let s of t)Mt.initTexture(s),!(performance.now()-n<8)&&(window.scheduler?.yield?await window.scheduler.yield():await new Promise(r=>setTimeout(r,0)),n=performance.now());await e}async function _M(){pc(),mM();let i=Zr();if(i&&Oi(i.kind,i.camera,i.spot),!Qt.canvas.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})){pf("\u8BF7\u542F\u7528 WebGL 2 \u4EE5\u65CB\u8F6C\u6A21\u578B\u3002");return}jb();let e=new Ko,t=vm(e),n=location.hash.slice(1),s=ki(n)||Ws(n)||n==="section"?eg():null;Wp(ea).then(()=>Ot(!1,!0));let r=await ea("assets/overview.glb.gz?v=tile47");hs=(await e.parseAsync(r,"")).scene,Jm(hs),Gs.add(hs),of=Qp(Qt.canvas,Mt.getContext()),hi=$p(hs,Mt,ea,()=>Ot(!1,!0)),Gr=Jp(hs,Ot),Kb(),Qb(),gM(),s&&ju(await s),gt=innerWidth,Je=innerHeight,Mt.setSize(gt,Je,!1),!n||n==="main"?await vM(t):await t(),document.body.dataset.ready!=="false"&&(fs=!0,dg(j("modal").open),requestAnimationFrame(()=>requestAnimationFrame(()=>{fs&&(document.body.dataset.ready="true")})))}_M().catch(i=>{console.error(i),pf("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5\u3002")});})();
