(()=>{var Zc={ordinaryPerFace:[49,42,40,38,36,31],diameterMm:[166,164,163,165,162,172],cornerDiameterMm:[176,172,174,165,164,173],shoulders:{NW:[[0,0,0,0],[0,0,0,0],[-6,-14,-21,-31],[-28,-68,46,64],[-70,-94,33,48],[-80,-113,42,84]],NE:[[-12,-54,-32,-78],[-6,-42,-28,-58],[-49,-95,-30,-86],[-47,-59,-12,-47],[-33,-63,-20,-60],[-6,-30,0,-32]],SW:[[0,0,0,0],[9,-31,22,-21],[-6,-14,-21,-31],[4,-37,32,-7],[-33,-63,-20,-60],[43,1,44,3]],SE:[[-25,-33,19,-3],[-6,-42,-28,-58],[-4,-38,-5,-36],[-47,-59,-12,-47],[15,-17,-60,-90],[-6,-30,0,-32]],E:[[-25,-33,19,-3],[9,-31,22,-21],[-62,-85,-30,-44],[4,-37,32,-7],[7,-15,13,-35],[-6,-30,0,-32]],W:[[1,-21,-41,-71],[9,-31,22,-21],[-6,-14,-21,-31],[-28,-68,46,64],[7,-15,13,-35],[-6,-30,0,-32]],S:[[0,0,0,0],[-6,-42,-28,-58],[10,-23,-61,-94],[0,-35,-10,-14],[7,-15,13,-35],[-6,-30,0,-32]],N:[[-25,-33,19,-3],[-6,-42,-28,-58],[-6,-56,-68,-75],[-47,-59,-12,-47],[15,-17,-60,-90],[-6,-30,0,-32]]},eaveRadiusMm:[17785,15475,14590,13775,12995,12340],recess:{sector:"NW",level:4,ordinal:9},westPorchShiftMm:[[0,0],[2,0],[6,-52],[11,-96],[16,-42],[19,29],[24,231],[27,280],[31,274],[40,148],[46,0],[48,0]]};var Qi=[{below:13,radius:.07293,lipV:8.95215,lift:4.7,wing:.227,depth:6.055,pan:.72,cap:.47,ochre:.12},{below:19,radius:.07215,lipV:5.89258,lift:3.44,wing:.198,depth:4.106,pan:.72,cap:.47,ochre:.28},{below:28,radius:.07177,lipV:2.76465,lift:3.21,wing:.309,depth:3.707,pan:.72,cap:.47,ochre:.45},{below:37,radius:.07264,lipV:.22974,lift:2.95,wing:.24,depth:3.397,pan:.72,cap:.47,ochre:.57},{below:45,radius:.07138,lipV:-3.0249,lift:3.02,wing:.193,depth:3.163,pan:.72,cap:.47,ochre:.66},{below:60,radius:.0756,lipV:-6.85254,lift:3.31,wing:.208,depth:11.008,pan:.625,cap:.468,ochre:1}].map((n,e)=>{let t=Zc.eaveRadiusMm[e]/1e3,i=2*Math.tan(Math.PI/8)*t/(Zc.ordinaryPerFace[e]+1);return{...n,front:t,pitch:i}}),Na=`
  vec2 limits=${Qi.map(({front:n,wing:e,depth:t,below:i},s)=>(s===Qi.length-1?"":`p.y<${i}.?`)+`vec2(${(n-t).toFixed(3)},${(n+e).toFixed(3)})`).join(":")};
  float run=p.z-limits.x;
  float toLip=limits.y-p.z;
`,ud=Qi.map(({below:n,pitch:e,radius:t,lipV:i,lift:s,wing:r,front:o,depth:a,pan:l,cap:c,ochre:h},u)=>{let f=u===Qi.length-1?"":`if(position.y<${n}.)`;return`${u?"else ":""}${f}{
    tileSize=vec4(${e.toFixed(7)},${t},${i},${o});
    level=${u};
    hip=vec2(${s},${r});
    exposure=vec4(${c},${l},${a},${h.toFixed(2)});
  }`}).join(`
`),ir=Object.fromEntries(["no0","so1","so2","so3","so4","roofseat"].map((n,e)=>{let t=["\u526F\u9636","\u4E00\u5C42","\u4E8C\u5C42","\u4E09\u5C42","\u56DB\u5C42","\u4E94\u5C42"][e],i=[10.013,14.779,23.539,32.271,40.596,48.186][e],s=(Qi[e].front-1.08)*(e===0?-1:1);return[n,{key:"shoulder"+e,labels:[t+"\u7FFC\u89D2",t+" \xB7 "+(e===0?"\u897F\u5317":"\u4E1C\u5357")+"\u7FFC\u89D2\u4E0E\u810A\u811A"],camera:[.397*s,i,s,e===0?167:-13,24,1.76,2.48,32,e||1]}]}));var hg=()=>{window.va||(window.va=function(...e){window.vaq||(window.vaq=[]),window.vaq.push(e)})},ug="@vercel/analytics",fg="2.0.1";function fd(){return typeof window<"u"}function dd(){try{let n="production";if(n==="development"||n==="test")return"development"}catch{}return"production"}function dg(n="auto"){if(n==="auto"){window.vam=dd();return}window.vam=n}function pg(){return(fd()?window.vam:dd())||"production"}function Kc(){return pg()==="development"}function mg(n){return n.scriptSrc?sr(n.scriptSrc):Kc()?"https://va.vercel-scripts.com/v1/script.debug.js":n.basePath?sr(`${n.basePath}/insights/script.js`):"/_vercel/insights/script.js"}function gg(n,e){var t;let i=n;if(e)try{i={...(t=JSON.parse(e))==null?void 0:t.analytics,...n}}catch{}dg(i.mode);let s={sdkn:ug+(i.framework?`/${i.framework}`:""),sdkv:fg};return i.disableAutoTrack&&(s.disableAutoTrack="1"),i.viewEndpoint&&(s.viewEndpoint=sr(i.viewEndpoint)),i.eventEndpoint&&(s.eventEndpoint=sr(i.eventEndpoint)),i.sessionEndpoint&&(s.sessionEndpoint=sr(i.sessionEndpoint)),Kc()&&i.debug===!1&&(s.debug="false"),i.dsn&&(s.dsn=i.dsn),i.endpoint?s.endpoint=i.endpoint:i.basePath&&(s.endpoint=sr(`${i.basePath}/insights`)),{beforeSend:i.beforeSend,src:mg(i),dataset:s}}function sr(n){return n.startsWith("http://")||n.startsWith("https://")||n.startsWith("/")?n:`/${n}`}function pd(n={debug:!0},e){var t;if(!fd())return;let{beforeSend:i,src:s,dataset:r}=gg(n,e);if(hg(),i&&((t=window.va)==null||t.call(window,"beforeSend",i)),document.head.querySelector(`script[src*="${s}"]`))return;let o=document.createElement("script");o.src=s;for(let[a,l]of Object.entries(r))o.dataset[a]=l;o.defer=!0,o.onerror=()=>{let a=Kc()?"Please check if any ad blockers are enabled and try again.":"Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";console.log(`[Vercel Web Analytics] Failed to load script from ${s}. ${a}`)},document.head.appendChild(o)}var fs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ds={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kd=0,Fh=1,Jd=2;var ea=1,Qd=2,gi=3,dn=0,Qt=1,rn=2,Vi=0,Rs=1,kh=2,Oh=3,Bh=4,ep=5,as=100,tp=101,np=102,ip=103,sp=104,rp=200,op=201,ap=202,lp=203,al=204,ll=205,cp=206,hp=207,up=208,fp=209,dp=210,pp=211,mp=212,gp=213,vp=214,Tl=0,Al=1,El=2,Ps=3,Cl=4,Rl=5,Pl=6,Il=7,zh=0,xp=1,yp=2,Hi=0,_p=1,bp=2,wp=3,Mp=4,Sp=5,Tp=6,Ap=7,Th="attached",Ep="detached",Vh=300,Fs=301,ks=302,Ll=303,Dl=304,ta=306,On=1e3,li=1001,_r=1002,Zt=1003,Ul=1004;var Os=1005;var Rt=1006,Dr=1007;var en=1008;var ei=1009,Hh=1010,Gh=1011,Ur=1012,Nl=1013,ps=1014,Bn=1015,Nr=1016,Fl=1017,kl=1018,Fr=1020,Wh=35902,Xh=35899,qh=1021,Yh=1022,Pn=1023,br=1026,kr=1027,ms=1028,Ol=1029,jh=1030,Bl=1031;var zl=1033,na=33776,ia=33777,sa=33778,ra=33779,Vl=35840,Hl=35841,Gl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,jl=37808,$l=37809,Zl=37810,Kl=37811,Jl=37812,Ql=37813,ec=37814,tc=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,hc=36495,uc=36283,fc=36284,dc=36285,pc=36286;var Is=2300,Ls=2301,ol=2302,Ah=2400,Eh=2401,Ch=2402,Cp=2500;var $h=0,oa=1,Or=2,Rp=3200,Pp=3201;var Zh=0,Ip=1,Gi="",Nt="srgb",Kt="srgb-linear",Ao="linear",pt="srgb";var Cs=7680;var Rh=519,Lp=512,Dp=513,Up=514,Kh=515,Np=516,Fp=517,kp=518,Op=519,cl=35044;var Jh="300 es",$n=2e3,Eo=2001;var hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],md=1234567,So=Math.PI/180,Ds=180/Math.PI;function Kn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Qh(n,e){return(n%e+e)%e}function vg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function xg(n,e,t){return n!==e?(t-n)/(e-n):0}function To(n,e,t){return(1-t)*n+t*e}function yg(n,e,t,i){return To(n,e,1-Math.exp(-t*i))}function _g(n,e=1){return e-Math.abs(Qh(n,e*2)-e)}function bg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function wg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Mg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Sg(n,e){return n+Math.random()*(e-n)}function Tg(n){return n*(.5-Math.random())}function Ag(n){n!==void 0&&(md=n);let e=md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Eg(n){return n*So}function Cg(n){return n*Ds}function Rg(n){return(n&n-1)===0&&n!==0}function Pg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ig(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bt={DEG2RAD:So,RAD2DEG:Ds,generateUUID:Kn,clamp:tt,euclideanModulo:Qh,mapLinear:vg,inverseLerp:xg,lerp:To,damp:yg,pingpong:_g,smoothstep:bg,smootherstep:wg,randInt:Mg,randFloat:Sg,randFloatSpread:Tg,seededRandom:Ag,degToRad:Eg,radToDeg:Cg,isPowerOfTwo:Rg,ceilPowerOfTwo:Pg,floorPowerOfTwo:Ig,setQuaternionFromProperEuler:Lg,normalize:dt,denormalize:jn},je=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*v,w=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let S=Math.sqrt(M),A=Math.atan2(S,p*w);m=Math.sin(m*A)/S,a=Math.sin(a*A)/S}let y=a*w;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new z,gd=new pn,et=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],w=s[1],M=s[4],y=s[7],S=s[2],A=s[5],T=s[8];return r[0]=o*v+a*w+l*S,r[3]=o*m+a*M+l*A,r[6]=o*p+a*y+l*T,r[1]=c*v+h*w+u*S,r[4]=c*m+h*M+u*A,r[7]=c*p+h*y+u*T,r[2]=f*v+d*w+g*S,r[5]=f*m+d*M+g*A,r[8]=f*p+d*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new et;function eu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bp(){let n=wr("canvas");return n.style.display="block",n}var vd={};function Mr(n){n in vd||(vd[n]=!0,console.warn(n))}function zp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var xd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let n={enabled:!0,workingColorSpace:Kt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kt]:{primaries:e,whitePoint:i,transfer:Ao,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),n}var rt=Dg();function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rr===void 0&&(rr=wr("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ii(t[i]/255)*255):t[i]=Ii(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ug=0,ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eh(s[o].image)):r.push(eh(s[o]))}else r=eh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function eh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ng=0,th=new z,Pt=class n extends hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=li,s=li,r=Rt,o=en,a=Pn,l=ei,c=n.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Kn(),this.name="",this.source=new ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case _r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case _r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Vh;Pt.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,S=(p+1)/2,A=(h+f)/4,T=(u+v)/4,R=(g+m)/4;return M>y&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=T/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=R/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=R/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Pt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ls(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Co=class extends Pt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sr=class extends Pt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yt=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),ka.subVectors(this.max,go),or.subVectors(e.a,go),ar.subVectors(e.b,go),lr.subVectors(e.c,go),es.subVectors(ar,or),ts.subVectors(lr,ar),Ss.subVectors(or,lr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ss.z,Ss.y,es.z,0,-es.x,ts.z,0,-ts.x,Ss.z,0,-Ss.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ss.y,Ss.x,0];return!nh(t,or,ar,lr,ka)||(t=[1,0,0,0,1,0,0,0,1],!nh(t,or,ar,lr,ka))?!1:(Oa.crossVectors(es,ts),t=[Oa.x,Oa.y,Oa.z],nh(t,or,ar,lr,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new z,new z,new z,new z,new z,new z,new z,new z],Xn=new z,Fa=new Yt,or=new z,ar=new z,lr=new z,es=new z,ts=new z,Ss=new z,go=new z,ka=new z,Oa=new z,Ts=new z;function nh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ts.fromArray(n,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Fg=new Yt,vo=new z,ih=new z,_n=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Fg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(vo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(ih)),this.expandByPoint(vo.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=new z,sh=new z,Ba=new z,ns=new z,rh=new z,za=new z,oh=new z,Li=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){sh.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(sh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=ns.dot(this.direction),l=-ns.dot(Ba),c=ns.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sh).addScaledVector(Ba,f),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,s,r){rh.subVectors(t,e),za.subVectors(i,e),oh.crossVectors(rh,za);let o=this.direction.dot(oh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let l=a*this.direction.dot(za.crossVectors(ns,za));if(l<0)return null;let c=a*this.direction.dot(rh.cross(ns));if(c<0||l+c>o)return null;let h=-a*ns.dot(oh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,g,v,m)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kg,e,Og)}lookAt(e,t,i){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),is.crossVectors(i,En),is.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),is.crossVectors(i,En)),is.normalize(),Va.crossVectors(En,is),s[0]=is.x,s[4]=Va.x,s[8]=En.x,s[1]=is.y,s[5]=Va.y,s[9]=En.y,s[2]=is.z,s[6]=Va.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],w=i[3],M=i[7],y=i[11],S=i[15],A=s[0],T=s[4],R=s[8],_=s[12],x=s[1],P=s[5],O=s[9],B=s[13],D=s[2],U=s[6],k=s[10],V=s[14],N=s[3],K=s[7],Z=s[11],Y=s[15];return r[0]=o*A+a*x+l*D+c*N,r[4]=o*T+a*P+l*U+c*K,r[8]=o*R+a*O+l*k+c*Z,r[12]=o*_+a*B+l*V+c*Y,r[1]=h*A+u*x+f*D+d*N,r[5]=h*T+u*P+f*U+d*K,r[9]=h*R+u*O+f*k+d*Z,r[13]=h*_+u*B+f*V+d*Y,r[2]=g*A+v*x+m*D+p*N,r[6]=g*T+v*P+m*U+p*K,r[10]=g*R+v*O+m*k+p*Z,r[14]=g*_+v*B+m*V+p*Y,r[3]=w*A+M*x+y*D+S*N,r[7]=w*T+M*P+y*U+S*K,r[11]=w*R+M*O+y*k+S*Z,r[15]=w*_+M*B+y*V+S*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+v*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],w=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*v*c-g*u*c+g*a*d-o*v*d-h*a*p+o*u*p,S=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,A=t*w+i*M+s*y+r*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=w*T,e[1]=(v*f*r-u*m*r-v*s*d+i*m*d+u*s*p-i*f*p)*T,e[2]=(a*m*r-v*l*r+v*s*c-i*m*c-a*s*p+i*l*p)*T,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*T,e[4]=M*T,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*T,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*T,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*T,e[8]=y*T,e[9]=(g*u*r-h*v*r-g*i*d+t*v*d+h*i*p-t*u*p)*T,e[10]=(o*v*r-g*a*r+g*i*c-t*v*c-o*i*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*d-t*a*d)*T,e[12]=S*T,e[13]=(h*v*s-g*u*s+g*i*f-t*v*f-h*i*m+t*u*m)*T,e[14]=(g*a*s-o*v*s-g*i*l+t*v*l+o*i*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,v=o*h,m=o*u,p=a*u,w=l*c,M=l*h,y=l*u,S=i.x,A=i.y,T=i.z;return s[0]=(1-(v+p))*S,s[1]=(d+y)*S,s[2]=(g-M)*S,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(f+p))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(g+M)*T,s[9]=(m-w)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),a=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);let c=1/r,h=1/o,u=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=$n,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===$n)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Eo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=$n,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===$n)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Eo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cr=new z,qn=new $e,kg=new z(0,0,0),Og=new z(1,1,1),is=new z,Va=new z,En=new z,_d=new $e,bd=new pn,Jn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bd.setFromEuler(this),this.setFromQuaternion(bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bg=0,wd=new z,hr=new pn,Ei=new $e,Ha=new z,xo=new z,zg=new z,Vg=new pn,Md=new z(1,0,0),Sd=new z(0,1,0),Td=new z(0,0,1),Ad={type:"added"},Hg={type:"removed"},ur={type:"childadded",child:null},ah={type:"childremoved",child:null},Tt=class n extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Jn,i=new pn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new et}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(Td,e)}translateOnAxis(e,t){return wd.copy(e).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(Td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ha.copy(e):Ha.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(xo,Ha,this.up):Ei.lookAt(Ha,xo,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ei),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ad),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hg),ah.child=e,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ad),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new z(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new z,Ci=new z,lh=new z,Ri=new z,fr=new z,dr=new z,Ed=new z,ch=new z,hh=new z,uh=new z,fh=new lt,dh=new lt,ph=new lt,os=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yn.subVectors(s,t),Ci.subVectors(i,t),lh.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(Ci),l=Yn.dot(lh),c=Ci.dot(Ci),h=Ci.dot(lh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return fh.setScalar(0),dh.setScalar(0),ph.setScalar(0),fh.fromBufferAttribute(e,t),dh.fromBufferAttribute(e,i),ph.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(fh,r.x),o.addScaledVector(dh,r.y),o.addScaledVector(ph,r.z),o}static isFrontFacing(e,t,i,s){return Yn.subVectors(i,t),Ci.subVectors(e,t),Yn.cross(Ci).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Yn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,i),dr.subVectors(r,i),ch.subVectors(e,i);let l=fr.dot(ch),c=dr.dot(ch);if(l<=0&&c<=0)return t.copy(i);hh.subVectors(e,s);let h=fr.dot(hh),u=dr.dot(hh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(fr,o);uh.subVectors(e,r);let d=fr.dot(uh),g=dr.dot(uh);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(dr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ed.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Ed,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(i).addScaledVector(fr,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function mh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=Qh(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=mh(o,r,e+1/3),this.g=mh(o,r,e),this.b=mh(o,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let i=Vp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return rt.workingToColorSpace(sn.copy(this),e),Math.round(tt(sn.r*255,0,255))*65536+Math.round(tt(sn.g*255,0,255))*256+Math.round(tt(sn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(sn.copy(this),t);let i=sn.r,s=sn.g,r=sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Nt){rt.workingToColorSpace(sn.copy(this),e);let t=sn.r,i=sn.g,s=sn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Ga);let i=To(ss.h,Ga.h,t),s=To(ss.s,Ga.s,t),r=To(ss.l,Ga.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ge;Ge.NAMES=Vp;var Gg=0,mn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Rs,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ll,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(i.blending=this.blending),this.side!==dn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==al&&(i.blendSrc=this.blendSrc),this.blendDst!==ll&&(i.blendDst=this.blendDst),this.blendEquation!==as&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Jt=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new z,Wa=new je,Wg=0,Je=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cl,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}};var Po=class extends Je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Io=class extends Je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Vt=class extends Je{constructor(e,t,i){super(new Float32Array(e),t,i)}},Xg=0,kn=new $e,gh=new Tt,pr=new z,Cn=new Yt,yo=new Yt,qt=new z,Ht=class n extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eu(e)?Io:Po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return gh.lookAt(e),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(Cn.min,yo.min),Cn.expandByPoint(qt),qt.addVectors(Cn.max,yo.max),Cn.expandByPoint(qt)):(Cn.expandByPoint(yo.min),Cn.expandByPoint(yo.max))}Cn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qt.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(e,c),qt.add(pr)),s=Math.max(s,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new z,l[R]=new z;let c=new z,h=new z,u=new z,f=new je,d=new je,g=new je,v=new z,m=new z;function p(R,_,x){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,x),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(v),a[_].add(v),a[x].add(v),l[R].add(m),l[_].add(m),l[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,_=w.length;R<_;++R){let x=w[R],P=x.start,O=x.count;for(let B=P,D=P+O;B<D;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new z,y=new z,S=new z,A=new z;function T(R){S.fromBufferAttribute(s,R),A.copy(S);let _=a[R];M.copy(_),M.sub(S.multiplyScalar(S.dot(_))).normalize(),y.crossVectors(A,_);let P=y.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,_=w.length;R<_;++R){let x=w[R],P=x.start,O=x.count;for(let B=P,D=P+O;B<D;B+=3)T(e.getX(B+0)),T(e.getX(B+1)),T(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Je(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cd=new $e,As=new Li,Xa=new _n,Rd=new z,qa=new z,Ya=new z,ja=new z,vh=new z,$a=new z,Pd=new z,Za=new z,Lt=class extends Tt{constructor(e=new Ht,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){$a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(vh.fromBufferAttribute(u,e),o?$a.addScaledVector(vh,h):$a.addScaledVector(vh.sub(t),h))}t.add($a)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(Xa.containsPoint(As.origin)===!1&&(As.intersectSphere(Xa,Rd)===null||As.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Cd.copy(r).invert(),As.copy(e.ray).applyMatrix4(Cd),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,S=M;y<S;y+=3){let A=a.getX(y),T=a.getX(y+1),R=a.getX(y+2);s=Ka(this,p,e,i,c,h,u,A,T,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let w=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Ka(this,o,e,i,c,h,u,w,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,S=M;y<S;y+=3){let A=y,T=y+1,R=y+2;s=Ka(this,p,e,i,c,h,u,A,T,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let w=m,M=m+1,y=m+2;s=Ka(this,o,e,i,c,h,u,w,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function qg(n,e,t,i,s,r,o,a){let l;if(e.side===Qt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===dn,a),l===null)return null;Za.copy(a),Za.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Za);return c<t.near||c>t.far?null:{distance:c,point:Za.clone(),object:n}}function Ka(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,qa),n.getVertexPosition(l,Ya),n.getVertexPosition(c,ja);let h=qg(n,e,t,i,qa,Ya,ja,Pd);if(h){let u=new z;os.getBarycoord(Pd,qa,Ya,ja,u),s&&(h.uv=os.getInterpolatedAttribute(s,a,l,c,u,new je)),r&&(h.uv1=os.getInterpolatedAttribute(r,a,l,c,u,new je)),o&&(h.normal=os.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};os.getNormal(qa,Ya,ja,f.normal),h.face=f,h.barycoord=u}return h}var Tr=class n extends Ht{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function g(v,m,p,w,M,y,S,A,T,R,_){let x=y/T,P=S/R,O=y/2,B=S/2,D=A/2,U=T+1,k=R+1,V=0,N=0,K=new z;for(let Z=0;Z<k;Z++){let Y=Z*P-B;for(let ve=0;ve<U;ve++){let Se=ve*x-O;K[v]=Se*w,K[m]=Y*M,K[p]=D,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=A>0?1:-1,h.push(K.x,K.y,K.z),u.push(ve/T),u.push(1-Z/R),V+=1}}for(let Z=0;Z<R;Z++)for(let Y=0;Y<T;Y++){let ve=f+Y+U*Z,Se=f+Y+U*(Z+1),Ae=f+(Y+1)+U*(Z+1),Pe=f+(Y+1)+U*Z;l.push(ve,Se,Pe),l.push(Se,Ae,Pe),N+=6}a.addGroup(d,N,_),d+=N,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=Bs(n[t]);for(let s in i)e[s]=i[s]}return e}function Yg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Hp={clone:Bs,merge:on},jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=Yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Lo=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new z,Id=new je,Ld=new je,Ot=class extends Lo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Id,Ld),t.subVectors(Ld,Id)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,fl=class extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Ot(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new Ot(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new Ot(mr,gr,e,t);a.layers=this.layers,this.add(a);let l=new Ot(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new Ot(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Do=class extends Pt{constructor(e=[],t=Fs,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dl=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Do(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tr(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:Vi});r.uniforms.tEquirect.value=t;let o=new Lt(s,r),a=t.minFilter;return t.minFilter===en&&(t.minFilter=Rt),new fl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Zn=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zg={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Uo=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cl,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new z,Cr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Dd=new z,Ud=new lt,Nd=new lt,Kg=new z,Fd=new $e,Ja=new z,xh=new _n,kd=new $e,yh=new Li,No=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Th,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ja),this.boundingBox.expandByPoint(Ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ja),this.boundingSphere.expandByPoint(Ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xh.copy(this.boundingSphere),xh.applyMatrix4(s),e.ray.intersectsSphere(xh)!==!1&&(kd.copy(s).invert(),yh.copy(e.ray).applyMatrix4(kd),!(this.boundingBox!==null&&yh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Ud.fromBufferAttribute(s.attributes.skinIndex,e),Nd.fromBufferAttribute(s.attributes.skinWeight,e),Dd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Nd.getComponent(r);if(o!==0){let a=Ud.getComponent(r);Fd.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Kg.copy(Dd).applyMatrix4(Fd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rn=class extends Pt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Zt,h=Zt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Od=new $e,Jg=new $e,Fo=class n{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new $e;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Jg;Od.multiplyMatrices(a,t[r]),Od.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Rn(t,e,e,Pn,Bn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Rr),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},cs=class extends Je{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vr=new $e,Bd=new $e,Qa=[],zd=new Yt,Qg=new $e,_o=new Lt,bo=new _n,ko=class extends Lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),zd.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),bo.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(i),e.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Bd.multiplyMatrices(i,vr),_o.matrixWorld=Bd,_o.raycast(e,Qa);for(let o=0,a=Qa.length;o<a;o++){let l=Qa[o];l.instanceId=r,l.object=this,t.push(l)}Qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rn(new Float32Array(s*this.count),s,this.count,ms,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_h=new z,e2=new z,t2=new et,yn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=_h.subVectors(i,t).cross(e2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(_h),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||t2.getNormalMatrix(e),s=this.coplanarPoint(_h).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new _n,n2=new je(.5,.5),el=new z,Di=class{constructor(e=new yn,t=new yn,i=new yn,s=new yn,r=new yn,o=new yn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$n,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],w=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,p-g,S-w).normalize(),s[1].setComponents(c+o,d+h,p+g,S+w).normalize(),s[2].setComponents(c+a,d+u,p+v,S+M).normalize(),s[3].setComponents(c-a,d-u,p-v,S-M).normalize(),i)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,S-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,S-y).normalize(),t===$n)s[5].setComponents(c+l,d+f,p+m,S+y).normalize();else if(t===Eo)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=n2.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(el.x=s.normal.x>0?e.max.x:e.min.x,el.y=s.normal.y>0?e.max.y:e.min.y,el.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pr=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pl=new z,ml=new z,Vd=new $e,wo=new Li,tl=new _n,bh=new z,Hd=new z,Us=class extends Tt{constructor(e=new Ht,t=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)pl.fromBufferAttribute(t,s-1),ml.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=pl.distanceTo(ml);e.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;Vd.copy(s).invert(),wo.copy(e.ray).applyMatrix4(Vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){let p=h.getX(v),w=h.getX(v+1),M=nl(this,e,wo,l,p,w,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=nl(this,e,wo,l,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){let p=nl(this,e,wo,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=nl(this,e,wo,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(pl.fromBufferAttribute(a,s),ml.fromBufferAttribute(a,r),t.distanceSqToSegment(pl,ml,bh,Hd)>i)return;bh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bh);if(!(c<e.near||c>e.far))return{distance:c,point:Hd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Gd=new z,Wd=new z,Oo=class extends Us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Gd.fromBufferAttribute(t,s),Wd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Gd.distanceTo(Wd);e.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bo=class extends Us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ir=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xd=new $e,Ph=new Li,il=new _n,sl=new z,zo=class extends Tt{constructor(e=new Ht,t=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(s),il.radius+=r,e.ray.intersectsSphere(il)===!1)return;Xd.copy(s).invert(),Ph.copy(e.ray).applyMatrix4(Xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);sl.fromBufferAttribute(u,m),qd(sl,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)sl.fromBufferAttribute(u,g),qd(sl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qd(n,e,t,i,s,r,o){let a=Ph.distanceSqToPoint(n);if(a<t){let l=new z;Ph.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Vo=class extends Pt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ho=class extends Pt{constructor(e,t,i=ps,s,r,o,a=Zt,l=Zt,c,h=br,u=1){if(h!==br&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Go=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var hs=class n extends Ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let w=p*f-o;for(let M=0;M<c;M++){let y=M*u-r;g.push(y,-w,0),v.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let M=w+c*p,y=w+c*(p+1),S=w+1+c*(p+1),A=w+1+c*p;d.push(M,y,A),d.push(y,S,A)}this.setIndex(d),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wo=class extends mn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Ui=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends Ui{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gl=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function i2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function s2(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Yd(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function Gp(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Ni=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eh:r=e,a=2*t-i;break;case Ch:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:o=e,l=2*i-t;break;case Ch:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,w=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+w*o[c+S]+M*o[l+S]+y*o[u+S];return r}},yl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},_l=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Ls:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&i2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ol,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Ls;var Fi=class extends wn{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Is;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};Xo.prototype.ValueTypeName="color";var fi=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};fi.prototype.ValueTypeName="number";var bl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},di=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};di.prototype.ValueTypeName="quaternion";di.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends wn{constructor(e,t,i){super(e,t,i)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Is;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};pi.prototype.ValueTypeName="vector";var qo=class{constructor(e="",t=-1,i=[],s=Cp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(o2(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(wn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=s2(l);l=Yd(l,1,h),c=Yd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new fi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,g,v){if(d.length!==0){let m=[],p=[];Gp(d,m,p,g),m.length!==0&&v.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let m=[],p=[];for(let w=0;w!==f[g].morphTargets.length;++w){let M=f[g];m.push(M.time),p.push(M.morphTarget===v?1:0)}s.push(new fi(".morphTargetInfluence["+v+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";i(pi,d+".position",f,"pos",s),i(di,d+".quaternion",f,"rot",s),i(pi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function r2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fi;case"vector":case"vector2":case"vector3":case"vector4":return pi;case"color":return Xo;case"quaternion":return di;case"bool":case"boolean":return Fi;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function o2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=r2(n.type);if(n.times===void 0){let t=[],i=[];Gp(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var ci={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},wl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wp=new wl,mi=class{constructor(e){this.manager=e!==void 0?e:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},Ih=class extends Error{constructor(e,t){super(e),this.response=t}},Lr=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ci.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:i,onError:s});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Pi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){w();function w(){u.read().then(({done:M,value:y})=>{if(M)p.close();else{v+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let A=0,T=h.length;A<T;A++){let R=h[A];R.onProgress&&R.onProgress(S)}p.enqueue(y),w()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Ih(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ci.add(`file:${e}`,c);let h=Pi[e];delete Pi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Pi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Pi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=new WeakMap,Ml=class extends mi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ci.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=xr.get(o);u===void 0&&(u=[],xr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=wr("img");function l(){h(),t&&t(this);let u=xr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}xr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ci.remove(`image:${e}`);let f=xr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Yo=class extends mi{constructor(e){super(e)}load(e,t,i,s){let r=new Pt,o=new Ml(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ns=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},jo=class extends Ns{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wh=new $e,jd=new z,$d=new z,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(jd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lh=class extends $o{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ds*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zo=class extends Ns{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Zd=new $e,Mo=new z,Mh=new z,Dh=class extends $o{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new je(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Mo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Mo),Mh.copy(i.position),Mh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Mh),i.updateMatrixWorld(),s.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Zd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zd,i.coordinateSystem,i.reversedDepth)}},Ko=class extends Ns{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Oi=class extends Lo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uh=class extends $o{constructor(){super(new Oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Sh=new WeakMap,Jo=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ci.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Sh.has(o)===!0)s&&s(Sh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ci.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Sh.set(l,c),ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sl=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nu="\\[\\]\\.:\\/",a2=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",l2="[^"+nu.replace("\\.","")+"]",c2=/((?:WC+[\/:])*)/.source.replace("WC",iu),h2=/(WCOD+)?/.source.replace("WCOD",l2),u2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),f2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),d2=new RegExp("^"+c2+h2+u2+f2+"$"),p2=["material","materials","bones","map"],Nh=class{constructor(e,t,i){let s=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a2,"")}static parseTrackName(e){let t=d2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);p2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Nh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hw=new Float32Array(1);var zi=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qo=class extends hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function su(n,e,t,i){let s=m2(i);switch(t){case qh:return n*e;case ms:return n*e/s.components*s.byteLength;case Ol:return n*e/s.components*s.byteLength;case jh:return n*e*2/s.components*s.byteLength;case Bl:return n*e*2/s.components*s.byteLength;case Yh:return n*e*3/s.components*s.byteLength;case Pn:return n*e*4/s.components*s.byteLength;case zl:return n*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Wl:return Math.max(n,16)*Math.max(e,8)/4;case Vl:case Gl:return Math.max(n,8)*Math.max(e,8)/2;case Xl:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lc:case cc:case hc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dc:case pc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m2(n){switch(n){case ei:case Hh:return{byteLength:1,components:1};case Ur:case Gh:case Nr:return{byteLength:2,components:1};case Fl:case kl:return{byteLength:2,components:4};case ps:case Nl:case Bn:return{byteLength:4,components:1};case Wh:case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function v2(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var x2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y2=`#ifdef USE_ALPHAHASH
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
#endif`,_2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S2=`#ifdef USE_AOMAP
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
#endif`,T2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A2=`#ifdef USE_BATCHING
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
#endif`,E2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I2=`#ifdef USE_IRIDESCENCE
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
#endif`,L2=`#ifdef USE_BUMPMAP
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
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,O2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V2=`#define PI 3.141592653589793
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
} // validated`,H2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G2=`vec3 transformedNormal = objectNormal;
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
#endif`,W2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j2="gl_FragColor = linearToOutputTexel( gl_FragColor );",$2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z2=`#ifdef USE_ENVMAP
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
#endif`,K2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rv=`#ifdef USE_GRADIENTMAP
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
}`,ov=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cv=`uniform bool receiveShadow;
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
#endif`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mv=`PhysicalMaterial material;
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
#endif`,gv=`struct PhysicalMaterial {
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
}`,vv=`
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
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tv=`#ifdef USE_MAP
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
#endif`,Ev=`#if defined( USE_POINTS_UV )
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
#endif`,Cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`#ifdef USE_MORPHTARGETS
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
#endif`,Uv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zv=`#ifdef USE_NORMALMAP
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
#endif`,Vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n3=`float getShadowMask() {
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
}`,i3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s3=`#ifdef USE_SKINNING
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
#endif`,r3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o3=`#ifdef USE_SKINNING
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
#endif`,a3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u3=`#ifdef USE_TRANSMISSION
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
#endif`,f3=`#ifdef USE_TRANSMISSION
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
#endif`,d3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x3=`uniform sampler2D t2D;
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
}`,y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M3=`#include <common>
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
}`,S3=`#if DEPTH_PACKING == 3200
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
}`,T3=`#define DISTANCE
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
}`,A3=`#define DISTANCE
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
}`,E3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R3=`uniform float scale;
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
}`,P3=`uniform vec3 diffuse;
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
}`,I3=`#include <common>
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
}`,L3=`uniform vec3 diffuse;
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
}`,D3=`#define LAMBERT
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
}`,U3=`#define LAMBERT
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
}`,N3=`#define MATCAP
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
}`,F3=`#define MATCAP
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
}`,k3=`#define NORMAL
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
}`,O3=`#define NORMAL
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
}`,B3=`#define PHONG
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
}`,z3=`#define PHONG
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
}`,V3=`#define STANDARD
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
}`,H3=`#define STANDARD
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
}`,G3=`#define TOON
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
}`,W3=`#define TOON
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
}`,X3=`uniform float size;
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
}`,q3=`uniform vec3 diffuse;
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
}`,Y3=`#include <common>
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
}`,j3=`uniform vec3 color;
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
}`,$3=`uniform float rotation;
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
}`,Z3=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:x2,alphahash_pars_fragment:y2,alphamap_fragment:_2,alphamap_pars_fragment:b2,alphatest_fragment:w2,alphatest_pars_fragment:M2,aomap_fragment:S2,aomap_pars_fragment:T2,batching_pars_vertex:A2,batching_vertex:E2,begin_vertex:C2,beginnormal_vertex:R2,bsdfs:P2,iridescence_fragment:I2,bumpmap_pars_fragment:L2,clipping_planes_fragment:D2,clipping_planes_pars_fragment:U2,clipping_planes_pars_vertex:N2,clipping_planes_vertex:F2,color_fragment:k2,color_pars_fragment:O2,color_pars_vertex:B2,color_vertex:z2,common:V2,cube_uv_reflection_fragment:H2,defaultnormal_vertex:G2,displacementmap_pars_vertex:W2,displacementmap_vertex:X2,emissivemap_fragment:q2,emissivemap_pars_fragment:Y2,colorspace_fragment:j2,colorspace_pars_fragment:$2,envmap_fragment:Z2,envmap_common_pars_fragment:K2,envmap_pars_fragment:J2,envmap_pars_vertex:Q2,envmap_physical_pars_fragment:hv,envmap_vertex:ev,fog_vertex:tv,fog_pars_vertex:nv,fog_fragment:iv,fog_pars_fragment:sv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:ov,lights_lambert_fragment:av,lights_lambert_pars_fragment:lv,lights_pars_begin:cv,lights_toon_fragment:uv,lights_toon_pars_fragment:fv,lights_phong_fragment:dv,lights_phong_pars_fragment:pv,lights_physical_fragment:mv,lights_physical_pars_fragment:gv,lights_fragment_begin:vv,lights_fragment_maps:xv,lights_fragment_end:yv,logdepthbuf_fragment:_v,logdepthbuf_pars_fragment:bv,logdepthbuf_pars_vertex:wv,logdepthbuf_vertex:Mv,map_fragment:Sv,map_pars_fragment:Tv,map_particle_fragment:Av,map_particle_pars_fragment:Ev,metalnessmap_fragment:Cv,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Pv,morphcolor_vertex:Iv,morphnormal_vertex:Lv,morphtarget_pars_vertex:Dv,morphtarget_vertex:Uv,normal_fragment_begin:Nv,normal_fragment_maps:Fv,normal_pars_fragment:kv,normal_pars_vertex:Ov,normal_vertex:Bv,normalmap_pars_fragment:zv,clearcoat_normal_fragment_begin:Vv,clearcoat_normal_fragment_maps:Hv,clearcoat_pars_fragment:Gv,iridescence_pars_fragment:Wv,opaque_fragment:Xv,packing:qv,premultiplied_alpha_fragment:Yv,project_vertex:jv,dithering_fragment:$v,dithering_pars_fragment:Zv,roughnessmap_fragment:Kv,roughnessmap_pars_fragment:Jv,shadowmap_pars_fragment:Qv,shadowmap_pars_vertex:e3,shadowmap_vertex:t3,shadowmask_pars_fragment:n3,skinbase_vertex:i3,skinning_pars_vertex:s3,skinning_vertex:r3,skinnormal_vertex:o3,specularmap_fragment:a3,specularmap_pars_fragment:l3,tonemapping_fragment:c3,tonemapping_pars_fragment:h3,transmission_fragment:u3,transmission_pars_fragment:f3,uv_pars_fragment:d3,uv_pars_vertex:p3,uv_vertex:m3,worldpos_vertex:g3,background_vert:v3,background_frag:x3,backgroundCube_vert:y3,backgroundCube_frag:_3,cube_vert:b3,cube_frag:w3,depth_vert:M3,depth_frag:S3,distanceRGBA_vert:T3,distanceRGBA_frag:A3,equirect_vert:E3,equirect_frag:C3,linedashed_vert:R3,linedashed_frag:P3,meshbasic_vert:I3,meshbasic_frag:L3,meshlambert_vert:D3,meshlambert_frag:U3,meshmatcap_vert:N3,meshmatcap_frag:F3,meshnormal_vert:k3,meshnormal_frag:O3,meshphong_vert:B3,meshphong_frag:z3,meshphysical_vert:V3,meshphysical_frag:H3,meshtoon_vert:G3,meshtoon_frag:W3,points_vert:X3,points_frag:q3,shadow_vert:Y3,shadow_frag:j3,sprite_vert:$3,sprite_frag:Z3},Fe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},vi={basic:{uniforms:on([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:on([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:on([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:on([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:on([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:on([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:on([Fe.points,Fe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:on([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:on([Fe.common,Fe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:on([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:on([Fe.sprite,Fe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:on([Fe.common,Fe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:on([Fe.lights,Fe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};vi.physical={uniforms:on([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var mc={r:0,b:0,g:0},zs=new Jn,K3=new $e;function J3(n,e,t,i,s,r,o){let a=new Ge(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function v(M){let y=!1,S=g(M);S===null?p(a,l):S&&S.isColor&&(p(S,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,y){let S=g(y);S&&(S.isCubeTexture||S.mapping===ta)?(h===void 0&&(h=new Lt(new Tr(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Bs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zs.copy(y.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(K3.makeRotationFromEuler(zs)),h.material.toneMapped=rt.getTransfer(S.colorSpace)!==pt,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Lt(new hs(2,2),new Qn({name:"BackgroundMaterial",uniforms:Bs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=rt.getTransfer(S.colorSpace)!==pt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(mc,tu(n)),i.buffers.color.setClear(mc.r,mc.g,mc.b,y,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:m,dispose:w}}function Q3(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(x,P,O,B,D){let U=!1,k=u(B,O,P);r!==k&&(r=k,c(r.object)),U=d(x,B,O,D),U&&g(x,B,O,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(x,P,O,B),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function u(x,P,O){let B=O.wireframe===!0,D=i[x.id];D===void 0&&(D={},i[x.id]=D);let U=D[P.id];U===void 0&&(U={},D[P.id]=U);let k=U[B];return k===void 0&&(k=f(l()),U[B]=k),k}function f(x){let P=[],O=[],B=[];for(let D=0;D<t;D++)P[D]=0,O[D]=0,B[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:B,object:x,attributes:{},index:null}}function d(x,P,O,B){let D=r.attributes,U=P.attributes,k=0,V=O.getAttributes();for(let N in V)if(V[N].location>=0){let Z=D[N],Y=U[N];if(Y===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor)),Z===void 0||Z.attribute!==Y||Y&&Z.data!==Y.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function g(x,P,O,B){let D={},U=P.attributes,k=0,V=O.getAttributes();for(let N in V)if(V[N].location>=0){let Z=U[N];Z===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor));let Y={};Y.attribute=Z,Z&&Z.data&&(Y.data=Z.data),D[N]=Y,k++}r.attributes=D,r.attributesNum=k,r.index=B}function v(){let x=r.newAttributes;for(let P=0,O=x.length;P<O;P++)x[P]=0}function m(x){p(x,0)}function p(x,P){let O=r.newAttributes,B=r.enabledAttributes,D=r.attributeDivisors;O[x]=1,B[x]===0&&(n.enableVertexAttribArray(x),B[x]=1),D[x]!==P&&(n.vertexAttribDivisor(x,P),D[x]=P)}function w(){let x=r.newAttributes,P=r.enabledAttributes;for(let O=0,B=P.length;O<B;O++)P[O]!==x[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function M(x,P,O,B,D,U,k){k===!0?n.vertexAttribIPointer(x,P,O,D,U):n.vertexAttribPointer(x,P,O,B,D,U)}function y(x,P,O,B){v();let D=B.attributes,U=O.getAttributes(),k=P.defaultAttributeValues;for(let V in U){let N=U[V];if(N.location>=0){let K=D[V];if(K===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),K!==void 0){let Z=K.normalized,Y=K.itemSize,ve=e.get(K);if(ve===void 0)continue;let Se=ve.buffer,Ae=ve.type,Pe=ve.bytesPerElement,X=Ae===n.INT||Ae===n.UNSIGNED_INT||K.gpuType===Nl;if(K.isInterleavedBufferAttribute){let J=K.data,$=J.stride,xe=K.offset;if(J.isInstancedInterleavedBuffer){for(let pe=0;pe<N.locationSize;pe++)p(N.location+pe,J.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let pe=0;pe<N.locationSize;pe++)m(N.location+pe);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let pe=0;pe<N.locationSize;pe++)M(N.location+pe,Y/N.locationSize,Ae,Z,$*Pe,(xe+Y/N.locationSize*pe)*Pe,X)}else{if(K.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)p(N.location+J,K.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let J=0;J<N.locationSize;J++)m(N.location+J);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let J=0;J<N.locationSize;J++)M(N.location+J,Y/N.locationSize,Ae,Z,Y*Pe,Y/N.locationSize*J*Pe,X)}}else if(k!==void 0){let Z=k[V];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(N.location,Z);break;case 3:n.vertexAttrib3fv(N.location,Z);break;case 4:n.vertexAttrib4fv(N.location,Z);break;default:n.vertexAttrib1fv(N.location,Z)}}}}w()}function S(){R();for(let x in i){let P=i[x];for(let O in P){let B=P[O];for(let D in B)h(B[D].object),delete B[D];delete P[O]}delete i[x]}}function A(x){if(i[x.id]===void 0)return;let P=i[x.id];for(let O in P){let B=P[O];for(let D in B)h(B[D].object),delete B[D];delete P[O]}delete i[x.id]}function T(x){for(let P in i){let O=i[P];if(O[x.id]===void 0)continue;let B=O[x.id];for(let D in B)h(B[D].object),delete B[D];delete O[x.id]}}function R(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function ex(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function tx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Pn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===Nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ei&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Bn&&!R)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:S,maxSamples:A}}function nx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new yn,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,M=w*4,y=p.clippingState||null;l.value=y,y=h(g,f,M,d);for(let S=0;S!==M;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(u[M]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function ix(n){let e=new WeakMap;function t(o,a){return a===Ll?o.mapping=Fs:a===Dl&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ll||a===Dl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new dl(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var zr=4,Xp=[.125,.215,.35,.446,.526,.582],Gs=20,ru=new Oi,qp=new Ge,ou=null,au=0,lu=0,cu=!1,Hs=(1+Math.sqrt(5))/2,Br=1/Hs,Yp=[new z(-Hs,Br,0),new z(Hs,Br,0),new z(-Br,0,Hs),new z(Br,0,Hs),new z(0,Hs,-Br),new z(0,Hs,Br),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],sx=new z,xc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=sx}=r;ou=this._renderer.getRenderTarget(),au=this._renderer.getActiveCubeFace(),lu=this._renderer.getActiveMipmapLevel(),cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ou,au,lu),this._renderer.xr.enabled=cu,e.scissorTest=!1,gc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ou=this._renderer.getRenderTarget(),au=this._renderer.getActiveCubeFace(),lu=this._renderer.getActiveMipmapLevel(),cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Nr,format:Pn,colorSpace:Kt,depthBuffer:!1},s=jp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rx(r)),this._blurMaterial=ox(r,e,t)}return s}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,ru)}_sceneToCubeUV(e,t,i,s,r){let l=new Ot(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(qp),u.toneMapping=Hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Jt({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),m=new Lt(new Tr,v),p=!1,w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,p=!0):(v.color.copy(qp),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let S=this._cubeSize;gc(s,y*S,M>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Fs||e.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$p());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;gc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ru)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yp[(s-r-1)%Yp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Lt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Gs;m>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gs}`);let p=[],w=0;for(let T=0;T<Gs;++T){let R=T/v,_=Math.exp(-R*R/2);p.push(_),T===0?w+=_:T<m&&(w+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let y=this._sizeLods[s],S=3*y*(s>M-zr?s-M+zr:0),A=4*(this._cubeSize-y);gc(t,S,A,3*y,2*y),l.setRenderTarget(t),l.render(u,ru)}};function rx(n){let e=[],t=[],i=[],s=n,r=n-zr+1+Xp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-zr?l=Xp[o-n+zr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,w=new Float32Array(v*g*d),M=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let A=0;A<d;A++){let T=A%3*2/3-1,R=A>2?0:-1,_=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];w.set(_,v*g*A),M.set(f,m*g*A);let x=[A,A,A,A,A,A];y.set(x,p*g*A)}let S=new Ht;S.setAttribute("position",new Je(w,v)),S.setAttribute("uv",new Je(M,m)),S.setAttribute("faceIndex",new Je(y,p)),e.push(S),s>zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function jp(n,e,t){let i=new ui(n,e,t);return i.texture.mapping=ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ox(n,e,t){let i=new Float32Array(Gs),s=new z(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yu(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function $p(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yu(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Zp(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function yu(){return`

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
	`}function ax(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ll||l===Dl,h=l===Fs||l===ks;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new xc(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new xc(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function lx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Mr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function cx(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let w=d.array;v=d.version;for(let M=0,y=w.length;M<y;M+=3){let S=w[M+0],A=w[M+1],T=w[M+2];f.push(S,A,A,T,T,S)}}else if(g!==void 0){let w=g.array;v=g.version;for(let M=0,y=w.length/3-1;M<y;M+=3){let S=M+0,A=M+1,T=M+2;f.push(S,A,A,T,T,S)}}else return;let m=new(eu(f)?Io:Po)(f,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hx(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*v[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ux(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function fx(n,e,t){let i=new WeakMap,s=new lt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let _=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*S*4*u),T=new Co(A,y,S,u);T.type=Bn,T.needsUpdate=!0;let R=M*4;for(let x=0;x<u;x++){let P=m[x],O=p[x],B=w[x],D=y*S*4*x;for(let U=0;U<P.count;U++){let k=U*R;d===!0&&(s.fromBufferAttribute(P,U),A[D+k+0]=s.x,A[D+k+1]=s.y,A[D+k+2]=s.z,A[D+k+3]=0),g===!0&&(s.fromBufferAttribute(O,U),A[D+k+4]=s.x,A[D+k+5]=s.y,A[D+k+6]=s.z,A[D+k+7]=0),v===!0&&(s.fromBufferAttribute(B,U),A[D+k+8]=s.x,A[D+k+9]=s.y,A[D+k+10]=s.z,A[D+k+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new je(y,S)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function dx(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var mm=new Pt,Kp=new Ho(1,1),gm=new Co,vm=new Sr,xm=new Do,Jp=[],Qp=[],em=new Float32Array(16),tm=new Float32Array(9),nm=new Float32Array(4);function Hr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Jp[s];if(r===void 0&&(r=new Float32Array(s),Jp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _c(n,e){let t=Qp[e];t===void 0&&(t=new Int32Array(e),Qp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function px(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function xx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;nm.set(i),n.uniformMatrix2fv(this.addr,!1,nm),Wt(t,i)}}function yx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;tm.set(i),n.uniformMatrix3fv(this.addr,!1,tm),Wt(t,i)}}function _x(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;em.set(i),n.uniformMatrix4fv(this.addr,!1,em),Wt(t,i)}}function bx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function Mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function Sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function Tx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function Ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function Cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function Rx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Kp.compareFunction=Kh,r=Kp):r=mm,t.setTexture2D(e||r,s)}function Px(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||vm,s)}function Ix(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xm,s)}function Lx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||gm,s)}function Dx(n){switch(n){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return vx;case 35674:return xx;case 35675:return yx;case 35676:return _x;case 5124:case 35670:return bx;case 35667:case 35671:return wx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return Tx;case 36294:return Ax;case 36295:return Ex;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Lx}}function Ux(n,e){n.uniform1fv(this.addr,e)}function Nx(n,e){let t=Hr(e,this.size,2);n.uniform2fv(this.addr,t)}function Fx(n,e){let t=Hr(e,this.size,3);n.uniform3fv(this.addr,t)}function kx(n,e){let t=Hr(e,this.size,4);n.uniform4fv(this.addr,t)}function Ox(n,e){let t=Hr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Bx(n,e){let t=Hr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zx(n,e){let t=Hr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Vx(n,e){n.uniform1iv(this.addr,e)}function Hx(n,e){n.uniform2iv(this.addr,e)}function Gx(n,e){n.uniform3iv(this.addr,e)}function Wx(n,e){n.uniform4iv(this.addr,e)}function Xx(n,e){n.uniform1uiv(this.addr,e)}function qx(n,e){n.uniform2uiv(this.addr,e)}function Yx(n,e){n.uniform3uiv(this.addr,e)}function jx(n,e){n.uniform4uiv(this.addr,e)}function $x(n,e,t){let i=this.cache,s=e.length,r=_c(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||mm,r[o])}function Zx(n,e,t){let i=this.cache,s=e.length,r=_c(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vm,r[o])}function Kx(n,e,t){let i=this.cache,s=e.length,r=_c(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||xm,r[o])}function Jx(n,e,t){let i=this.cache,s=e.length,r=_c(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gm,r[o])}function Qx(n){switch(n){case 5126:return Ux;case 35664:return Nx;case 35665:return Fx;case 35666:return kx;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return Vx;case 35667:case 35671:return Hx;case 35668:case 35672:return Gx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return Yx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Jx}}var uu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dx(t.type)}},fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qx(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},hu=/(\w+)(\])?(\[|\.)?/g;function im(n,e){n.seq.push(e),n.map[e.id]=e}function ey(n,e,t){let i=n.name,s=i.length;for(hu.lastIndex=0;;){let r=hu.exec(i),o=hu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){im(t,c===void 0?new uu(a,n,e):new fu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new du(a),im(t,u)),t=u}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ey(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function sm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ty=37297,ny=0;function iy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var rm=new et;function sy(n){rt._getMatrix(rm,rt.workingColorSpace,n);let e=`mat3( ${rm.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case Ao:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function om(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+iy(n.getShaderSource(e),a)}else return r}function ry(n,e){let t=sy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function oy(n,e){let t;switch(e){case _p:t="Linear";break;case bp:t="Reinhard";break;case wp:t="Cineon";break;case Mp:t="ACESFilmic";break;case Tp:t="AgX";break;case Ap:t="Neutral";break;case Sp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vc=new z;function ay(){rt.getLuminanceCoefficients(vc);let n=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ly(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function cy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function aa(n){return n!==""}function am(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(n){return n.replace(uy,dy)}var fy=new Map;function dy(n,e){let t=Ze[e];if(t===void 0){let i=fy.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return pu(t)}var py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(n){return n.replace(py,my)}function my(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ea?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function vy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case ks:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ks:e="ENVMAP_MODE_REFRACTION";break}return e}function yy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zh:e="ENVMAP_BLENDING_MULTIPLY";break;case xp:e="ENVMAP_BLENDING_MIX";break;case yp:e="ENVMAP_BLENDING_ADD";break}return e}function _y(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function by(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=gy(t),c=vy(t),h=xy(t),u=yy(t),f=_y(t),d=ly(t),g=cy(r),v=s.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(m=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Hi?oy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,ry("linearToOutputTexel",t.outputColorSpace),ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),o=pu(o),o=am(o,t),o=lm(o,t),a=pu(a),a=am(a,t),a=lm(a,t),o=cm(o),a=cm(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=w+m+o,y=w+p+a,S=sm(s,s.VERTEX_SHADER,M),A=sm(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(P){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(v)||"",B=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(A)||"",U=O.trim(),k=B.trim(),V=D.trim(),N=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,S,A);else{let Z=om(s,S,"vertex"),Y=om(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+Z+`
`+Y)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||V==="")&&(K=!1);K&&(P.diagnostics={runnable:N,programLog:U,vertexShader:{log:k,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(S),s.deleteShader(A),R=new Vr(s,v),_=hy(s,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,ty)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ny++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=A,this}var wy=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gu(e),t.set(e,i)),i}},gu=class{constructor(e){this.id=wy++,this.code=e,this.usedTimes=0}};function My(n,e,t,i,s,r,o){let a=new Ro,l=new mu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,x,P,O,B){let D=O.fog,U=B.geometry,k=_.isMeshStandardMaterial?O.environment:null,V=(_.isMeshStandardMaterial?t:e).get(_.envMap||k),N=V&&V.mapping===ta?V.image.height:null,K=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Y=Z!==void 0?Z.length:0,ve=0;U.morphAttributes.position!==void 0&&(ve=1),U.morphAttributes.normal!==void 0&&(ve=2),U.morphAttributes.color!==void 0&&(ve=3);let Se,Ae,Pe,X;if(K){let Qe=vi[K];Se=Qe.vertexShader,Ae=Qe.fragmentShader}else Se=_.vertexShader,Ae=_.fragmentShader,l.update(_),Pe=l.getVertexShaderID(_),X=l.getFragmentShaderID(_);let J=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),xe=B.isInstancedMesh===!0,pe=B.isBatchedMesh===!0,_e=!!_.map,ye=!!_.matcap,I=!!V,Ue=!!_.aoMap,Me=!!_.lightMap,ue=!!_.bumpMap,ge=!!_.normalMap,Ie=!!_.displacementMap,be=!!_.emissiveMap,Ne=!!_.metalnessMap,Be=!!_.roughnessMap,ze=_.anisotropy>0,C=_.clearcoat>0,b=_.dispersion>0,G=_.iridescence>0,ee=_.sheen>0,me=_.transmission>0,se=ze&&!!_.anisotropyMap,W=C&&!!_.clearcoatMap,H=C&&!!_.clearcoatNormalMap,ne=C&&!!_.clearcoatRoughnessMap,fe=G&&!!_.iridescenceMap,ce=G&&!!_.iridescenceThicknessMap,we=ee&&!!_.sheenColorMap,De=ee&&!!_.sheenRoughnessMap,Te=!!_.specularMap,F=!!_.specularColorMap,Q=!!_.specularIntensityMap,L=me&&!!_.transmissionMap,te=me&&!!_.thicknessMap,de=!!_.gradientMap,he=!!_.alphaMap,ie=_.alphaTest>0,le=!!_.alphaHash,Le=!!_.extensions,Ce=Hi;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ce=n.toneMapping);let qe={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:Se,fragmentShader:Ae,defines:_.defines,customVertexShaderID:Pe,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:pe,batchingColor:pe&&B._colorsTexture!==null,instancing:xe,instancingColor:xe&&B.instanceColor!==null,instancingMorph:xe&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Kt,alphaToCoverage:!!_.alphaToCoverage,map:_e,matcap:ye,envMap:I,envMapMode:I&&V.mapping,envMapCubeUVHeight:N,aoMap:Ue,lightMap:Me,bumpMap:ue,normalMap:ge,displacementMap:f&&Ie,emissiveMap:be,normalMapObjectSpace:ge&&_.normalMapType===Ip,normalMapTangentSpace:ge&&_.normalMapType===Zh,metalnessMap:Ne,roughnessMap:Be,anisotropy:ze,anisotropyMap:se,clearcoat:C,clearcoatMap:W,clearcoatNormalMap:H,clearcoatRoughnessMap:ne,dispersion:b,iridescence:G,iridescenceMap:fe,iridescenceThicknessMap:ce,sheen:ee,sheenColorMap:we,sheenRoughnessMap:De,specularMap:Te,specularColorMap:F,specularIntensityMap:Q,transmission:me,transmissionMap:L,thicknessMap:te,gradientMap:de,opaque:_.transparent===!1&&_.blending===Rs&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:ie,alphaHash:le,combine:_.combine,mapUv:_e&&v(_.map.channel),aoMapUv:Ue&&v(_.aoMap.channel),lightMapUv:Me&&v(_.lightMap.channel),bumpMapUv:ue&&v(_.bumpMap.channel),normalMapUv:ge&&v(_.normalMap.channel),displacementMapUv:Ie&&v(_.displacementMap.channel),emissiveMapUv:be&&v(_.emissiveMap.channel),metalnessMapUv:Ne&&v(_.metalnessMap.channel),roughnessMapUv:Be&&v(_.roughnessMap.channel),anisotropyMapUv:se&&v(_.anisotropyMap.channel),clearcoatMapUv:W&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:H&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:we&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:De&&v(_.sheenRoughnessMap.channel),specularMapUv:Te&&v(_.specularMap.channel),specularColorMapUv:F&&v(_.specularColorMap.channel),specularIntensityMapUv:Q&&v(_.specularIntensityMap.channel),transmissionMapUv:L&&v(_.transmissionMap.channel),thicknessMapUv:te&&v(_.thicknessMap.channel),alphaMapUv:he&&v(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ge||ze),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(_e||he),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:B.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ve,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ce,decodeVideoTexture:_e&&_.map.isVideoTexture===!0&&rt.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:be&&_.emissiveMap.isVideoTexture===!0&&rt.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===rn,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Le&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&_.extensions.multiDraw===!0||pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function p(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)x.push(P),x.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(w(x,_),M(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function w(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function M(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let x=g[_.type],P;if(x){let O=vi[x];P=Hp.clone(O.uniforms)}else P=_.uniforms;return P}function S(_,x){let P;for(let O=0,B=h.length;O<B;O++){let D=h[O];if(D.cacheKey===x){P=D,++P.usedTimes;break}}return P===void 0&&(P=new by(n,x,_,r),h.push(P)),P}function A(_){if(--_.usedTimes===0){let x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function T(_){l.remove(_)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:R}}function Sy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ty(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function um(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Ty),i.length>1&&i.sort(f||um),s.length>1&&s.sort(f||um)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ay(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new fm,n.set(i,[o])):s>=r.length?(o=new fm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ey(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ge};break;case"SpotLight":t={position:new z,direction:new z,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Cy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ry=0;function Py(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Iy(n){let e=new Ey,t=Cy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new $e,o=new $e;function a(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,w=0,M=0,y=0,S=0,A=0,T=0;c.sort(Py);for(let _=0,x=c.length;_<x;_++){let P=c[_],O=P.color,B=P.intensity,D=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*B,u+=O.g*B,f+=O.b*B;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],B);T++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,N=t.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,i.directionalShadow[d]=N,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=P.shadow.matrix,w++}i.directional[d]=k,d++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(O).multiplyScalar(B),k.distance=D,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[v]=k;let V=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,V.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[v]=V.matrix,P.castShadow){let N=t.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,i.spotShadow[v]=N,i.spotShadowMap[v]=U,y++}v++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(O).multiplyScalar(B),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=k,m++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let V=P.shadow,N=t.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,N.shadowCameraNear=V.camera.near,N.shadowCameraFar=V.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=k,g++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(B),k.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[p]=k,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==w||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==S||R.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=w,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=S,R.numLightProbes=T,i.version=Ry++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let M=c[p];if(M.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(M.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function dm(n){let e=new Iy(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ly(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new dm(n),e.set(s,[a])):r>=o.length?(a=new dm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uy=`uniform sampler2D shadow_pass;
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
}`;function Ny(n,e,t){let i=new Di,s=new je,r=new je,o=new lt,a=new gl({depthPacking:Pp}),l=new vl,c={},h=t.maxTextureSize,u={[dn]:Qt,[Qt]:dn,[rn]:rn},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:Dy,fragmentShader:Uy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Lt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let p=this.type;this.render=function(A,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let _=n.getRenderTarget(),x=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Vi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=p!==gi&&this.type===gi,D=p===gi&&this.type!==gi;for(let U=0,k=A.length;U<k;U++){let V=A[U],N=V.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let K=N.getFrameExtents();if(s.multiply(K),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,N.mapSize.y=r.y)),N.map===null||B===!0||D===!0){let Y=this.type!==gi?{minFilter:Zt,magFilter:Zt}:{};N.map!==null&&N.map.dispose(),N.map=new ui(s.x,s.y,Y),N.map.texture.name=V.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let Z=N.getViewportCount();for(let Y=0;Y<Z;Y++){let ve=N.getViewport(Y);o.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),O.viewport(o),N.updateMatrices(V,Y),i=N.getFrustum(),y(T,R,N.camera,V,this.type)}N.isPointLightShadow!==!0&&this.type===gi&&w(N,R),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,x,P)};function w(A,T){let R=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ui(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,R,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,R,d,v,null)}function M(A,T,R,_){let x=null,P=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)x=P;else if(x=R.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let O=x.uuid,B=T.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let U=D[B];U===void 0&&(U=x.clone(),D[B]=U,T.addEventListener("dispose",S)),x=U}if(x.visible=T.visible,x.wireframe=T.wireframe,_===gi?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:u[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let O=n.properties.get(x);O.light=R}return x}function y(A,T,R,_,x){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===gi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let B=e.update(A),D=A.material;if(Array.isArray(D)){let U=B.groups;for(let k=0,V=U.length;k<V;k++){let N=U[k],K=D[N.materialIndex];if(K&&K.visible){let Z=M(A,K,_,x);A.onBeforeShadow(n,A,T,R,B,Z,N),n.renderBufferDirect(R,null,B,Z,A,N),A.onAfterShadow(n,A,T,R,B,Z,N)}}}else if(D.visible){let U=M(A,D,_,x);A.onBeforeShadow(n,A,T,R,B,U,null),n.renderBufferDirect(R,null,B,U,A,null),A.onAfterShadow(n,A,T,R,B,U,null)}}let O=A.children;for(let B=0,D=O.length;B<D;B++)y(O[B],T,R,_,x)}function S(A){A.target.removeEventListener("dispose",S);for(let R in c){let _=c[R],x=A.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}var Fy={[Tl]:Al,[El]:Pl,[Cl]:Il,[Ps]:Rl,[Al]:Tl,[Pl]:El,[Il]:Cl,[Rl]:Ps};function ky(n,e){function t(){let L=!1,te=new lt,de=null,he=new lt(0,0,0,0);return{setMask:function(ie){de!==ie&&!L&&(n.colorMask(ie,ie,ie,ie),de=ie)},setLocked:function(ie){L=ie},setClear:function(ie,le,Le,Ce,qe){qe===!0&&(ie*=Ce,le*=Ce,Le*=Ce),te.set(ie,le,Le,Ce),he.equals(te)===!1&&(n.clearColor(ie,le,Le,Ce),he.copy(te))},reset:function(){L=!1,de=null,he.set(-1,0,0,0)}}}function i(){let L=!1,te=!1,de=null,he=null,ie=null;return{setReversed:function(le){if(te!==le){let Le=e.get("EXT_clip_control");le?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),te=le;let Ce=ie;ie=null,this.setClear(Ce)}},getReversed:function(){return te},setTest:function(le){le?J(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(le){de!==le&&!L&&(n.depthMask(le),de=le)},setFunc:function(le){if(te&&(le=Fy[le]),he!==le){switch(le){case Tl:n.depthFunc(n.NEVER);break;case Al:n.depthFunc(n.ALWAYS);break;case El:n.depthFunc(n.LESS);break;case Ps:n.depthFunc(n.LEQUAL);break;case Cl:n.depthFunc(n.EQUAL);break;case Rl:n.depthFunc(n.GEQUAL);break;case Pl:n.depthFunc(n.GREATER);break;case Il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=le}},setLocked:function(le){L=le},setClear:function(le){ie!==le&&(te&&(le=1-le),n.clearDepth(le),ie=le)},reset:function(){L=!1,de=null,he=null,ie=null,te=!1}}}function s(){let L=!1,te=null,de=null,he=null,ie=null,le=null,Le=null,Ce=null,qe=null;return{setTest:function(Qe){L||(Qe?J(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(Qe){te!==Qe&&!L&&(n.stencilMask(Qe),te=Qe)},setFunc:function(Qe,yt,zt){(de!==Qe||he!==yt||ie!==zt)&&(n.stencilFunc(Qe,yt,zt),de=Qe,he=yt,ie=zt)},setOp:function(Qe,yt,zt){(le!==Qe||Le!==yt||Ce!==zt)&&(n.stencilOp(Qe,yt,zt),le=Qe,Le=yt,Ce=zt)},setLocked:function(Qe){L=Qe},setClear:function(Qe){qe!==Qe&&(n.clearStencil(Qe),qe=Qe)},reset:function(){L=!1,te=null,de=null,he=null,ie=null,le=null,Le=null,Ce=null,qe=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,M=null,y=null,S=null,A=null,T=new Ge(0,0,0),R=0,_=!1,x=null,P=null,O=null,B=null,D=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,V=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=V>=2);let K=null,Z={},Y=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),Se=new lt().fromArray(Y),Ae=new lt().fromArray(ve);function Pe(L,te,de,he){let ie=new Uint8Array(4),le=n.createTexture();n.bindTexture(L,le),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<de;Le++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ie):n.texImage2D(te+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ie);return le}let X={};X[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(Ps),ue(!1),ge(Fh),J(n.CULL_FACE),Ue(Vi);function J(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function $(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function xe(L,te){return u[L]!==te?(n.bindFramebuffer(L,te),u[L]=te,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=te),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=te),!0):!1}function pe(L,te){let de=d,he=!1;if(L){de=f.get(te),de===void 0&&(de=[],f.set(te,de));let ie=L.textures;if(de.length!==ie.length||de[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Le=ie.length;le<Le;le++)de[le]=n.COLOR_ATTACHMENT0+le;de.length=ie.length,he=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,he=!0);he&&n.drawBuffers(de)}function _e(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let ye={[as]:n.FUNC_ADD,[tp]:n.FUNC_SUBTRACT,[np]:n.FUNC_REVERSE_SUBTRACT};ye[ip]=n.MIN,ye[sp]=n.MAX;let I={[rp]:n.ZERO,[op]:n.ONE,[ap]:n.SRC_COLOR,[al]:n.SRC_ALPHA,[dp]:n.SRC_ALPHA_SATURATE,[up]:n.DST_COLOR,[cp]:n.DST_ALPHA,[lp]:n.ONE_MINUS_SRC_COLOR,[ll]:n.ONE_MINUS_SRC_ALPHA,[fp]:n.ONE_MINUS_DST_COLOR,[hp]:n.ONE_MINUS_DST_ALPHA,[pp]:n.CONSTANT_COLOR,[mp]:n.ONE_MINUS_CONSTANT_COLOR,[gp]:n.CONSTANT_ALPHA,[vp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ue(L,te,de,he,ie,le,Le,Ce,qe,Qe){if(L===Vi){v===!0&&($(n.BLEND),v=!1);return}if(v===!1&&(J(n.BLEND),v=!0),L!==ep){if(L!==m||Qe!==_){if((p!==as||y!==as)&&(n.blendEquation(n.FUNC_ADD),p=as,y=as),Qe)switch(L){case Rs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFunc(n.ONE,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,M=null,S=null,A=null,T.set(0,0,0),R=0,m=L,_=Qe}return}ie=ie||te,le=le||de,Le=Le||he,(te!==p||ie!==y)&&(n.blendEquationSeparate(ye[te],ye[ie]),p=te,y=ie),(de!==w||he!==M||le!==S||Le!==A)&&(n.blendFuncSeparate(I[de],I[he],I[le],I[Le]),w=de,M=he,S=le,A=Le),(Ce.equals(T)===!1||qe!==R)&&(n.blendColor(Ce.r,Ce.g,Ce.b,qe),T.copy(Ce),R=qe),m=L,_=!1}function Me(L,te){L.side===rn?$(n.CULL_FACE):J(n.CULL_FACE);let de=L.side===Qt;te&&(de=!de),ue(de),L.blending===Rs&&L.transparent===!1?Ue(Vi):Ue(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let he=L.stencilWrite;a.setTest(he),he&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),be(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(L){x!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),x=L)}function ge(L){L!==Kd?(J(n.CULL_FACE),L!==P&&(L===Fh?n.cullFace(n.BACK):L===Jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),P=L}function Ie(L){L!==O&&(k&&n.lineWidth(L),O=L)}function be(L,te,de){L?(J(n.POLYGON_OFFSET_FILL),(B!==te||D!==de)&&(n.polygonOffset(te,de),B=te,D=de)):$(n.POLYGON_OFFSET_FILL)}function Ne(L){L?J(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function Be(L){L===void 0&&(L=n.TEXTURE0+U-1),K!==L&&(n.activeTexture(L),K=L)}function ze(L,te,de){de===void 0&&(K===null?de=n.TEXTURE0+U-1:de=K);let he=Z[de];he===void 0&&(he={type:void 0,texture:void 0},Z[de]=he),(he.type!==L||he.texture!==te)&&(K!==de&&(n.activeTexture(de),K=de),n.bindTexture(L,te||X[L]),he.type=L,he.texture=te)}function C(){let L=Z[K];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function H(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(L){Se.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Se.copy(L))}function De(L){Ae.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Ae.copy(L))}function Te(L,te){let de=c.get(te);de===void 0&&(de=new WeakMap,c.set(te,de));let he=de.get(L);he===void 0&&(he=n.getUniformBlockIndex(te,L.name),de.set(L,he))}function F(L,te){let he=c.get(te).get(L);l.get(te)!==he&&(n.uniformBlockBinding(te,he,L.__bindingPointIndex),l.set(te,he))}function Q(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,Z={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,M=null,y=null,S=null,A=null,T=new Ge(0,0,0),R=0,_=!1,x=null,P=null,O=null,B=null,D=null,Se.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:$,bindFramebuffer:xe,drawBuffers:pe,useProgram:_e,setBlending:Ue,setMaterial:Me,setFlipSided:ue,setCullFace:ge,setLineWidth:Ie,setPolygonOffset:be,setScissorTest:Ne,activeTexture:Be,bindTexture:ze,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:fe,texImage3D:ce,updateUBOMapping:Te,uniformBlockBinding:F,texStorage2D:H,texStorage3D:ne,texSubImage2D:ee,texSubImage3D:me,compressedTexSubImage2D:se,compressedTexSubImage3D:W,scissor:we,viewport:De,reset:Q}}function Oy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return d?new OffscreenCanvas(C,b):wr("canvas")}function v(C,b,G){let ee=1,me=ze(C);if((me.width>G||me.height>G)&&(ee=G/Math.max(me.width,me.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let se=Math.floor(ee*me.width),W=Math.floor(ee*me.height);u===void 0&&(u=g(se,W));let H=b?g(se,W):u;return H.width=se,H.height=W,H.getContext("2d").drawImage(C,0,0,se,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+se+"x"+W+")."),H}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,b,G,ee,me=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let se=b;if(b===n.RED&&(G===n.FLOAT&&(se=n.R32F),G===n.HALF_FLOAT&&(se=n.R16F),G===n.UNSIGNED_BYTE&&(se=n.R8)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(se=n.R8UI),G===n.UNSIGNED_SHORT&&(se=n.R16UI),G===n.UNSIGNED_INT&&(se=n.R32UI),G===n.BYTE&&(se=n.R8I),G===n.SHORT&&(se=n.R16I),G===n.INT&&(se=n.R32I)),b===n.RG&&(G===n.FLOAT&&(se=n.RG32F),G===n.HALF_FLOAT&&(se=n.RG16F),G===n.UNSIGNED_BYTE&&(se=n.RG8)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(se=n.RG8UI),G===n.UNSIGNED_SHORT&&(se=n.RG16UI),G===n.UNSIGNED_INT&&(se=n.RG32UI),G===n.BYTE&&(se=n.RG8I),G===n.SHORT&&(se=n.RG16I),G===n.INT&&(se=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(se=n.RGB8UI),G===n.UNSIGNED_SHORT&&(se=n.RGB16UI),G===n.UNSIGNED_INT&&(se=n.RGB32UI),G===n.BYTE&&(se=n.RGB8I),G===n.SHORT&&(se=n.RGB16I),G===n.INT&&(se=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),G===n.UNSIGNED_INT&&(se=n.RGBA32UI),G===n.BYTE&&(se=n.RGBA8I),G===n.SHORT&&(se=n.RGBA16I),G===n.INT&&(se=n.RGBA32I)),b===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),b===n.RGBA){let W=me?Ao:rt.getTransfer(ee);G===n.FLOAT&&(se=n.RGBA32F),G===n.HALF_FLOAT&&(se=n.RGBA16F),G===n.UNSIGNED_BYTE&&(se=W===pt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(C,b){let G;return C?b===null||b===ps||b===Fr?G=n.DEPTH24_STENCIL8:b===Bn?G=n.DEPTH32F_STENCIL8:b===Ur&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ps||b===Fr?G=n.DEPTH_COMPONENT24:b===Bn?G=n.DEPTH_COMPONENT32F:b===Ur&&(G=n.DEPTH_COMPONENT16),G}function S(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Zt&&C.minFilter!==Rt?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){let b=C.target;b.removeEventListener("dispose",A),R(b),b.isVideoTexture&&h.delete(b)}function T(C){let b=C.target;b.removeEventListener("dispose",T),x(b)}function R(C){let b=i.get(C);if(b.__webglInit===void 0)return;let G=C.source,ee=f.get(G);if(ee){let me=ee[b.__cacheKey];me.usedTimes--,me.usedTimes===0&&_(C),Object.keys(ee).length===0&&f.delete(G)}i.remove(C)}function _(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let G=C.source,ee=f.get(G);delete ee[b.__cacheKey],o.memory.textures--}function x(C){let b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let me=0;me<b.__webglFramebuffer[ee].length;me++)n.deleteFramebuffer(b.__webglFramebuffer[ee][me]);else n.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)n.deleteFramebuffer(b.__webglFramebuffer[ee]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=C.textures;for(let ee=0,me=G.length;ee<me;ee++){let se=i.get(G[ee]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove(G[ee])}i.remove(C)}let P=0;function O(){P=0}function B(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function D(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function U(C,b){let G=i.get(C);if(C.isVideoTexture&&Ne(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ee=C.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function k(C,b){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){X(G,C,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function V(C,b){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){X(G,C,b);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function N(C,b){let G=i.get(C);if(C.version>0&&G.__version!==C.version){J(G,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}let K={[On]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[_r]:n.MIRRORED_REPEAT},Z={[Zt]:n.NEAREST,[Ul]:n.NEAREST_MIPMAP_NEAREST,[Os]:n.NEAREST_MIPMAP_LINEAR,[Rt]:n.LINEAR,[Dr]:n.LINEAR_MIPMAP_NEAREST,[en]:n.LINEAR_MIPMAP_LINEAR},Y={[Lp]:n.NEVER,[Op]:n.ALWAYS,[Dp]:n.LESS,[Kh]:n.LEQUAL,[Up]:n.EQUAL,[kp]:n.GEQUAL,[Np]:n.GREATER,[Fp]:n.NOTEQUAL};function ve(C,b){if(b.type===Bn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Rt||b.magFilter===Dr||b.magFilter===Os||b.magFilter===en||b.minFilter===Rt||b.minFilter===Dr||b.minFilter===Os||b.minFilter===en)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,K[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,K[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,K[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Z[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Y[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zt||b.minFilter!==Os&&b.minFilter!==en||b.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Se(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));let ee=b.source,me=f.get(ee);me===void 0&&(me={},f.set(ee,me));let se=D(b);if(se!==C.__cacheKey){me[se]===void 0&&(me[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),me[se].usedTimes++;let W=me[C.__cacheKey];W!==void 0&&(me[C.__cacheKey].usedTimes--,W.usedTimes===0&&_(b)),C.__cacheKey=se,C.__webglTexture=me[se].texture}return G}function Ae(C,b,G){return Math.floor(Math.floor(C/G)/b)}function Pe(C,b,G,ee){let se=C.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,G,ee,b.data);else{se.sort((ce,we)=>ce.start-we.start);let W=0;for(let ce=1;ce<se.length;ce++){let we=se[W],De=se[ce],Te=we.start+we.count,F=Ae(De.start,b.width,4),Q=Ae(we.start,b.width,4);De.start<=Te+1&&F===Q&&Ae(De.start+De.count-1,b.width,4)===F?we.count=Math.max(we.count,De.start+De.count-we.start):(++W,se[W]=De)}se.length=W+1;let H=n.getParameter(n.UNPACK_ROW_LENGTH),ne=n.getParameter(n.UNPACK_SKIP_PIXELS),fe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ce=0,we=se.length;ce<we;ce++){let De=se[ce],Te=Math.floor(De.start/4),F=Math.ceil(De.count/4),Q=Te%b.width,L=Math.floor(Te/b.width),te=F,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,Q,L,te,de,G,ee,b.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,H),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function X(C,b,G){let ee=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ee=n.TEXTURE_3D);let me=Se(C,b),se=b.source;t.bindTexture(ee,C.__webglTexture,n.TEXTURE0+G);let W=i.get(se);if(se.version!==W.__version||me===!0){t.activeTexture(n.TEXTURE0+G);let H=rt.getPrimaries(rt.workingColorSpace),ne=b.colorSpace===Gi?null:rt.getPrimaries(b.colorSpace),fe=b.colorSpace===Gi||H===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ce=v(b.image,!1,s.maxTextureSize);ce=Be(b,ce);let we=r.convert(b.format,b.colorSpace),De=r.convert(b.type),Te=M(b.internalFormat,we,De,b.colorSpace,b.isVideoTexture);ve(ee,b);let F,Q=b.mipmaps,L=b.isVideoTexture!==!0,te=W.__version===void 0||me===!0,de=se.dataReady,he=S(b,ce);if(b.isDepthTexture)Te=y(b.format===kr,b.type),te&&(L?t.texStorage2D(n.TEXTURE_2D,1,Te,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Te,ce.width,ce.height,0,we,De,null));else if(b.isDataTexture)if(Q.length>0){L&&te&&t.texStorage2D(n.TEXTURE_2D,he,Te,Q[0].width,Q[0].height);for(let ie=0,le=Q.length;ie<le;ie++)F=Q[ie],L?de&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,F.width,F.height,we,De,F.data):t.texImage2D(n.TEXTURE_2D,ie,Te,F.width,F.height,0,we,De,F.data);b.generateMipmaps=!1}else L?(te&&t.texStorage2D(n.TEXTURE_2D,he,Te,ce.width,ce.height),de&&Pe(b,ce,we,De)):t.texImage2D(n.TEXTURE_2D,0,Te,ce.width,ce.height,0,we,De,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){L&&te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Te,Q[0].width,Q[0].height,ce.depth);for(let ie=0,le=Q.length;ie<le;ie++)if(F=Q[ie],b.format!==Pn)if(we!==null)if(L){if(de)if(b.layerUpdates.size>0){let Le=su(F.width,F.height,b.format,b.type);for(let Ce of b.layerUpdates){let qe=F.data.subarray(Ce*Le/F.data.BYTES_PER_ELEMENT,(Ce+1)*Le/F.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Ce,F.width,F.height,1,we,qe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,F.width,F.height,ce.depth,we,F.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,Te,F.width,F.height,ce.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,F.width,F.height,ce.depth,we,De,F.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,Te,F.width,F.height,ce.depth,0,we,De,F.data)}else{L&&te&&t.texStorage2D(n.TEXTURE_2D,he,Te,Q[0].width,Q[0].height);for(let ie=0,le=Q.length;ie<le;ie++)F=Q[ie],b.format!==Pn?we!==null?L?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,F.width,F.height,we,F.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,Te,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?de&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,F.width,F.height,we,De,F.data):t.texImage2D(n.TEXTURE_2D,ie,Te,F.width,F.height,0,we,De,F.data)}else if(b.isDataArrayTexture)if(L){if(te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Te,ce.width,ce.height,ce.depth),de)if(b.layerUpdates.size>0){let ie=su(ce.width,ce.height,b.format,b.type);for(let le of b.layerUpdates){let Le=ce.data.subarray(le*ie/ce.data.BYTES_PER_ELEMENT,(le+1)*ie/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,ce.width,ce.height,1,we,De,Le)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,we,De,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Te,ce.width,ce.height,ce.depth,0,we,De,ce.data);else if(b.isData3DTexture)L?(te&&t.texStorage3D(n.TEXTURE_3D,he,Te,ce.width,ce.height,ce.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,we,De,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Te,ce.width,ce.height,ce.depth,0,we,De,ce.data);else if(b.isFramebufferTexture){if(te)if(L)t.texStorage2D(n.TEXTURE_2D,he,Te,ce.width,ce.height);else{let ie=ce.width,le=ce.height;for(let Le=0;Le<he;Le++)t.texImage2D(n.TEXTURE_2D,Le,Te,ie,le,0,we,De,null),ie>>=1,le>>=1}}else if(Q.length>0){if(L&&te){let ie=ze(Q[0]);t.texStorage2D(n.TEXTURE_2D,he,Te,ie.width,ie.height)}for(let ie=0,le=Q.length;ie<le;ie++)F=Q[ie],L?de&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,we,De,F):t.texImage2D(n.TEXTURE_2D,ie,Te,we,De,F);b.generateMipmaps=!1}else if(L){if(te){let ie=ze(ce);t.texStorage2D(n.TEXTURE_2D,he,Te,ie.width,ie.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,De,ce)}else t.texImage2D(n.TEXTURE_2D,0,Te,we,De,ce);m(b)&&p(ee),W.__version=se.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function J(C,b,G){if(b.image.length!==6)return;let ee=Se(C,b),me=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let se=i.get(me);if(me.version!==se.__version||ee===!0){t.activeTexture(n.TEXTURE0+G);let W=rt.getPrimaries(rt.workingColorSpace),H=b.colorSpace===Gi?null:rt.getPrimaries(b.colorSpace),ne=b.colorSpace===Gi||W===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let fe=b.isCompressedTexture||b.image[0].isCompressedTexture,ce=b.image[0]&&b.image[0].isDataTexture,we=[];for(let le=0;le<6;le++)!fe&&!ce?we[le]=v(b.image[le],!0,s.maxCubemapSize):we[le]=ce?b.image[le].image:b.image[le],we[le]=Be(b,we[le]);let De=we[0],Te=r.convert(b.format,b.colorSpace),F=r.convert(b.type),Q=M(b.internalFormat,Te,F,b.colorSpace),L=b.isVideoTexture!==!0,te=se.__version===void 0||ee===!0,de=me.dataReady,he=S(b,De);ve(n.TEXTURE_CUBE_MAP,b);let ie;if(fe){L&&te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,Q,De.width,De.height);for(let le=0;le<6;le++){ie=we[le].mipmaps;for(let Le=0;Le<ie.length;Le++){let Ce=ie[Le];b.format!==Pn?Te!==null?L?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,0,0,Ce.width,Ce.height,Te,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,Q,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,0,0,Ce.width,Ce.height,Te,F,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,Q,Ce.width,Ce.height,0,Te,F,Ce.data)}}}else{if(ie=b.mipmaps,L&&te){ie.length>0&&he++;let le=ze(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,Q,le.width,le.height)}for(let le=0;le<6;le++)if(ce){L?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,we[le].width,we[le].height,Te,F,we[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Q,we[le].width,we[le].height,0,Te,F,we[le].data);for(let Le=0;Le<ie.length;Le++){let qe=ie[Le].image[le].image;L?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,0,0,qe.width,qe.height,Te,F,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,Q,qe.width,qe.height,0,Te,F,qe.data)}}else{L?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Te,F,we[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Q,Te,F,we[le]);for(let Le=0;Le<ie.length;Le++){let Ce=ie[Le];L?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,0,0,Te,F,Ce.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,Q,Te,F,Ce.image[le])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),se.__version=me.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function $(C,b,G,ee,me,se){let W=r.convert(G.format,G.colorSpace),H=r.convert(G.type),ne=M(G.internalFormat,W,H,G.colorSpace),fe=i.get(b),ce=i.get(G);if(ce.__renderTarget=b,!fe.__hasExternalTextures){let we=Math.max(1,b.width>>se),De=Math.max(1,b.height>>se);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,se,ne,we,De,b.depth,0,W,H,null):t.texImage2D(me,se,ne,we,De,0,W,H,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),be(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,me,ce.__webglTexture,0,Ie(b)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,me,ce.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(C,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let ee=b.depthTexture,me=ee&&ee.isDepthTexture?ee.type:null,se=y(b.stencilBuffer,me),W=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=Ie(b);be(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,se,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,se,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,se,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,C)}else{let ee=b.textures;for(let me=0;me<ee.length;me++){let se=ee[me],W=r.convert(se.format,se.colorSpace),H=r.convert(se.type),ne=M(se.internalFormat,W,H,se.colorSpace),fe=Ie(b);G&&be(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,ne,b.width,b.height):be(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,ne,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ne,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(b.depthTexture);ee.__renderTarget=b,(!ee.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),U(b.depthTexture,0);let me=ee.__webglTexture,se=Ie(b);if(b.depthTexture.format===br)be(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(b.depthTexture.format===kr)be(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function _e(C){let b=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ee){let me=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ee.removeEventListener("dispose",me)};ee.addEventListener("dispose",me),b.__depthDisposeCallback=me}b.__boundDepthTexture=ee}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let ee=C.texture.mipmaps;ee&&ee.length>0?pe(b.__webglFramebuffer[0],C):pe(b.__webglFramebuffer,C)}else if(G){b.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ee]),b.__webglDepthbuffer[ee]===void 0)b.__webglDepthbuffer[ee]=n.createRenderbuffer(),xe(b.__webglDepthbuffer[ee],C,!1);else{let me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,se)}}else{let ee=C.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),xe(b.__webglDepthbuffer,C,!1);else{let me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(C,b,G){let ee=i.get(C);b!==void 0&&$(ee.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&_e(C)}function I(C){let b=C.texture,G=i.get(C),ee=i.get(b);C.addEventListener("dispose",T);let me=C.textures,se=C.isWebGLCubeRenderTarget===!0,W=me.length>1;if(W||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=b.version,o.memory.textures++),se){G.__webglFramebuffer=[];for(let H=0;H<6;H++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[H]=[];for(let ne=0;ne<b.mipmaps.length;ne++)G.__webglFramebuffer[H][ne]=n.createFramebuffer()}else G.__webglFramebuffer[H]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let H=0;H<b.mipmaps.length;H++)G.__webglFramebuffer[H]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(W)for(let H=0,ne=me.length;H<ne;H++){let fe=i.get(me[H]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&be(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let H=0;H<me.length;H++){let ne=me[H];G.__webglColorRenderbuffer[H]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[H]);let fe=r.convert(ne.format,ne.colorSpace),ce=r.convert(ne.type),we=M(ne.internalFormat,fe,ce,ne.colorSpace,C.isXRRenderTarget===!0),De=Ie(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,De,we,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,G.__webglColorRenderbuffer[H])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),xe(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),ve(n.TEXTURE_CUBE_MAP,b);for(let H=0;H<6;H++)if(b.mipmaps&&b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)$(G.__webglFramebuffer[H][ne],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+H,ne);else $(G.__webglFramebuffer[H],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(W){for(let H=0,ne=me.length;H<ne;H++){let fe=me[H],ce=i.get(fe),we=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(we=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,ce.__webglTexture),ve(we,fe),$(G.__webglFramebuffer,C,fe,n.COLOR_ATTACHMENT0+H,we,0),m(fe)&&p(we)}t.unbindTexture()}else{let H=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(H=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,ee.__webglTexture),ve(H,b),b.mipmaps&&b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)$(G.__webglFramebuffer[ne],C,b,n.COLOR_ATTACHMENT0,H,ne);else $(G.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,H,0);m(b)&&p(H),t.unbindTexture()}C.depthBuffer&&_e(C)}function Ue(C){let b=C.textures;for(let G=0,ee=b.length;G<ee;G++){let me=b[G];if(m(me)){let se=w(C),W=i.get(me).__webglTexture;t.bindTexture(se,W),p(se),t.unbindTexture()}}}let Me=[],ue=[];function ge(C){if(C.samples>0){if(be(C)===!1){let b=C.textures,G=C.width,ee=C.height,me=n.COLOR_BUFFER_BIT,se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=i.get(C),H=b.length>1;if(H)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer);let ne=C.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,W.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),H){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,W.__webglColorRenderbuffer[fe]);let ce=i.get(b[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,G,ee,0,0,G,ee,me,n.NEAREST),l===!0&&(Me.length=0,ue.length=0,Me.push(n.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Me.push(se),ue.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),H)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,W.__webglColorRenderbuffer[fe]);let ce=i.get(b[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,W.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Ie(C){return Math.min(s.maxSamples,C.samples)}function be(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Be(C,b){let G=C.colorSpace,ee=C.format,me=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Kt&&G!==Gi&&(rt.getTransfer(G)===pt?(ee!==Pn||me!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=N,this.rebindTextures=ye,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=$,this.useMultisampledRTT=be}function By(n,e){function t(i,s=Gi){let r,o=rt.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===Fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hh)return n.BYTE;if(i===Gh)return n.SHORT;if(i===Ur)return n.UNSIGNED_SHORT;if(i===Nl)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===Nr)return n.HALF_FLOAT;if(i===qh)return n.ALPHA;if(i===Yh)return n.RGB;if(i===Pn)return n.RGBA;if(i===br)return n.DEPTH_COMPONENT;if(i===kr)return n.DEPTH_STENCIL;if(i===ms)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===jh)return n.RG;if(i===Bl)return n.RG_INTEGER;if(i===zl)return n.RGBA_INTEGER;if(i===na||i===ia||i===sa||i===ra)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vl||i===Hl||i===Gl||i===Wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xl||i===ql||i===Yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xl||i===ql)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jl||i===$l||i===Zl||i===Kl||i===Jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$l)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ec)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ac)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lc||i===cc||i===hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lc)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===fc||i===dc||i===pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vy=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qn({vertexShader:zy,fragmentShader:Vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends hi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new vu,p={},w=t.getContextAttributes(),M=null,y=null,S=[],A=[],T=new je,R=null,_=new Ot;_.viewport=new lt;let x=new Ot;x.viewport=new lt;let P=[_,x],O=new Sl,B=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=S[X];return J===void 0&&(J=new Ar,S[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=S[X];return J===void 0&&(J=new Ar,S[X]=J),J.getGripSpace()},this.getHand=function(X){let J=S[X];return J===void 0&&(J=new Ar,S[X]=J),J.getHandSpace()};function U(X){let J=A.indexOf(X.inputSource);if(J===-1)return;let $=S[J];$!==void 0&&($.update(X.inputSource,X.frame,c||o),$.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let X=0;X<S.length;X++){let J=A[X];J!==null&&(A[X]=null,S[X].disconnect(J))}B=null,D=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),w.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,xe=null,pe=null;w.depth&&(pe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=w.stencil?kr:br,xe=w.stencil?Fr:ps);let _e={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ui(f.textureWidth,f.textureHeight,{format:Pn,type:ei,depthTexture:new Ho(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ui(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(X){for(let J=0;J<X.removed.length;J++){let $=X.removed[J],xe=A.indexOf($);xe>=0&&(A[xe]=null,S[xe].disconnect($))}for(let J=0;J<X.added.length;J++){let $=X.added[J],xe=A.indexOf($);if(xe===-1){for(let _e=0;_e<S.length;_e++)if(_e>=A.length){A.push($),xe=_e;break}else if(A[_e]===null){A[_e]=$,xe=_e;break}if(xe===-1)break}let pe=S[xe];pe&&pe.connect($)}}let N=new z,K=new z;function Z(X,J,$){N.setFromMatrixPosition(J.matrixWorld),K.setFromMatrixPosition($.matrixWorld);let xe=N.distanceTo(K),pe=J.projectionMatrix.elements,_e=$.projectionMatrix.elements,ye=pe[14]/(pe[10]-1),I=pe[14]/(pe[10]+1),Ue=(pe[9]+1)/pe[5],Me=(pe[9]-1)/pe[5],ue=(pe[8]-1)/pe[0],ge=(_e[8]+1)/_e[0],Ie=ye*ue,be=ye*ge,Ne=xe/(-ue+ge),Be=Ne*-ue;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Be),X.translateZ(Ne),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),pe[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let ze=ye+Ne,C=I+Ne,b=Ie-Be,G=be+(xe-Be),ee=Ue*I/C*ze,me=Me*I/C*ze;X.projectionMatrix.makePerspective(b,G,ee,me,ze,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Y(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let J=X.near,$=X.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&($=m.depthFar)),O.near=x.near=_.near=J,O.far=x.far=_.far=$,(B!==O.near||D!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,D=O.far),O.layers.mask=X.layers.mask|6,_.layers.mask=O.layers.mask&3,x.layers.mask=O.layers.mask&5;let xe=X.parent,pe=O.cameras;Y(O,xe);for(let _e=0;_e<pe.length;_e++)Y(pe[_e],xe);pe.length===2?Z(O,_,x):O.projectionMatrix.copy(_.projectionMatrix),ve(X,O,xe)};function ve(X,J,$){$===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy($.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ds*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(X){return p[X]};let Se=null;function Ae(X,J){if(h=J.getViewerPose(c||o),g=J,h!==null){let $=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let xe=!1;$.length!==O.cameras.length&&(O.cameras.length=0,xe=!0);for(let I=0;I<$.length;I++){let Ue=$[I],Me=null;if(d!==null)Me=d.getViewport(Ue);else{let ge=u.getViewSubImage(f,Ue);Me=ge.viewport,I===0&&(e.setRenderTargetTextures(y,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(y))}let ue=P[I];ue===void 0&&(ue=new Ot,ue.layers.enable(I),ue.viewport=new lt,P[I]=ue),ue.matrix.fromArray(Ue.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Ue.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Me.x,Me.y,Me.width,Me.height),I===0&&(O.matrix.copy(ue.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),xe===!0&&O.cameras.push(ue)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let I=u.getDepthInformation($[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let I=0;I<$.length;I++){let Ue=$[I].camera;if(Ue){let Me=p[Ue];Me||(Me=new Go,p[Ue]=Me);let ue=u.getCameraImage(Ue);Me.sourceTexture=ue}}}}for(let $=0;$<S.length;$++){let xe=A[$],pe=S[$];xe!==null&&pe!==void 0&&pe.update(xe,J,c||o)}Se&&Se(X,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}let Pe=new pm;Pe.setAnimationLoop(Ae),this.setAnimationLoop=function(X){Se=X},this.dispose=function(){}}},Vs=new Jn,Hy=new $e;function Gy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,tu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),M=w.envMap,y=w.envMapRotation;M&&(m.envMap.value=M,Vs.copy(y),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),m.envMapRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(Vs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let y=M.program;i.uniformBlockBinding(w,y)}function c(w,M){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let S=M.program;i.updateUBOMapping(w,S);let A=e.render.frame;r[w.id]!==A&&(f(w),r[w.id]=A)}function h(w){let M=u();w.__bindingPointIndex=M;let y=n.createBuffer(),S=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let M=s[w.id],y=w.uniforms,S=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,T=y.length;A<T;A++){let R=Array.isArray(y[A])?y[A]:[y[A]];for(let _=0,x=R.length;_<x;_++){let P=R[_];if(d(P,A,_,S)===!0){let O=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],D=0;for(let U=0;U<B.length;U++){let k=B[U],V=v(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,O+D,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,M,y,S){let A=w.value,T=M+"_"+y;if(S[T]===void 0)return typeof A=="number"||typeof A=="boolean"?S[T]=A:S[T]=A.clone(),!0;{let R=S[T];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return S[T]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(w){let M=w.uniforms,y=0,S=16;for(let T=0,R=M.length;T<R;T++){let _=Array.isArray(M[T])?M[T]:[M[T]];for(let x=0,P=_.length;x<P;x++){let O=_[x],B=Array.isArray(O.value)?O.value:[O.value];for(let D=0,U=B.length;D<U;D++){let k=B[D],V=v(k),N=y%S,K=N%V.boundary,Z=N+K;y+=K,Z!==0&&S-Z<V.storage&&(y+=S-Z),O.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=V.storage}}}let A=y%S;return A>0&&(y+=S-A),w.__size=y,w.__cache={},this}function v(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var yc=class{constructor(e={}){let{canvas:t=Bp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=Nt;let A=0,T=0,R=null,_=-1,x=null,P=new lt,O=new lt,B=null,D=new Ge(0),U=0,k=t.width,V=t.height,N=1,K=null,Z=null,Y=new lt(0,0,k,V),ve=new lt(0,0,k,V),Se=!1,Ae=new Di,Pe=!1,X=!1,J=new $e,$=new z,xe=new lt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ye(){return R===null?N:1}let I=i;function Ue(E,q){return t.getContext(E,q)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ie,!1),I===null){let q="webgl2";if(I=Ue(q,E),I===null)throw Ue(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Me,ue,ge,Ie,be,Ne,Be,ze,C,b,G,ee,me,se,W,H,ne,fe,ce,we,De,Te,F,Q;function L(){Me=new lx(I),Me.init(),Te=new By(I,Me),ue=new tx(I,Me,e,Te),ge=new ky(I,Me),ue.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),Ie=new ux(I),be=new Sy,Ne=new Oy(I,Me,ge,be,ue,Te,Ie),Be=new ix(y),ze=new ax(y),C=new v2(I),F=new Q3(I,C),b=new cx(I,C,Ie,F),G=new dx(I,b,C,Ie),ce=new fx(I,ue,Ne),H=new nx(be),ee=new My(y,Be,ze,Me,ue,F,H),me=new Gy(y,be),se=new Ay,W=new Ly(Me),fe=new J3(y,Be,ze,ge,G,d,l),ne=new Ny(y,G,ue),Q=new Wy(I,Ie,ue,ge),we=new ex(I,Me,Ie),De=new hx(I,Me,Ie),Ie.programs=ee.programs,y.capabilities=ue,y.extensions=Me,y.properties=be,y.renderLists=se,y.shadowMap=ne,y.state=ge,y.info=Ie}L();let te=new xu(y,I);this.xr=te,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=Me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(E){E!==void 0&&(N=E,this.setSize(k,V,!1))},this.getSize=function(E){return E.set(k,V)},this.setSize=function(E,q,re=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,V=q,t.width=Math.floor(E*N),t.height=Math.floor(q*N),re===!0&&(t.style.width=E+"px",t.style.height=q+"px"),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set(k*N,V*N).floor()},this.setDrawingBufferSize=function(E,q,re){k=E,V=q,N=re,t.width=Math.floor(E*re),t.height=Math.floor(q*re),this.setViewport(0,0,E,q)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Y)},this.setViewport=function(E,q,re,oe){E.isVector4?Y.set(E.x,E.y,E.z,E.w):Y.set(E,q,re,oe),ge.viewport(P.copy(Y).multiplyScalar(N).round())},this.getScissor=function(E){return E.copy(ve)},this.setScissor=function(E,q,re,oe){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,q,re,oe),ge.scissor(O.copy(ve).multiplyScalar(N).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(E){ge.setScissorTest(Se=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(E=!0,q=!0,re=!0){let oe=0;if(E){let j=!1;if(R!==null){let Re=R.texture.format;j=Re===zl||Re===Bl||Re===Ol}if(j){let Re=R.texture.type,ke=Re===ei||Re===ps||Re===Ur||Re===Fr||Re===Fl||Re===kl,He=fe.getClearColor(),Ve=fe.getClearAlpha(),Ye=He.r,Ke=He.g,We=He.b;ke?(g[0]=Ye,g[1]=Ke,g[2]=We,g[3]=Ve,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ye,v[1]=Ke,v[2]=We,v[3]=Ve,I.clearBufferiv(I.COLOR,0,v))}else oe|=I.COLOR_BUFFER_BIT}q&&(oe|=I.DEPTH_BUFFER_BIT),re&&(oe|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),fe.dispose(),se.dispose(),W.dispose(),be.dispose(),Be.dispose(),ze.dispose(),G.dispose(),F.dispose(),Q.dispose(),ee.dispose(),te.dispose(),te.removeEventListener("sessionstart",zt),te.removeEventListener("sessionend",ai),ft.stop()};function de(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=Ie.autoReset,q=ne.enabled,re=ne.autoUpdate,oe=ne.needsUpdate,j=ne.type;L(),Ie.autoReset=E,ne.enabled=q,ne.autoUpdate=re,ne.needsUpdate=oe,ne.type=j}function ie(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function le(E){let q=E.target;q.removeEventListener("dispose",le),Le(q)}function Le(E){Ce(E),be.remove(E)}function Ce(E){let q=be.get(E).programs;q!==void 0&&(q.forEach(function(re){ee.releaseProgram(re)}),E.isShaderMaterial&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,re,oe,j,Re){q===null&&(q=pe);let ke=j.isMesh&&j.matrixWorld.determinant()<0,He=po(E,q,re,oe,j);ge.setMaterial(oe,ke);let Ve=re.index,Ye=1;if(oe.wireframe===!0){if(Ve=b.getWireframeAttribute(re),Ve===void 0)return;Ye=2}let Ke=re.drawRange,We=re.attributes.position,st=Ke.start*Ye,mt=(Ke.start+Ke.count)*Ye;Re!==null&&(st=Math.max(st,Re.start*Ye),mt=Math.min(mt,(Re.start+Re.count)*Ye)),Ve!==null?(st=Math.max(st,0),mt=Math.min(mt,Ve.count)):We!=null&&(st=Math.max(st,0),mt=Math.min(mt,We.count));let It=mt-st;if(It<0||It===1/0)return;F.setup(j,oe,He,re,Ve);let Mt,vt=we;if(Ve!==null&&(Mt=C.get(Ve),vt=De,vt.setIndex(Mt)),j.isMesh)oe.wireframe===!0?(ge.setLineWidth(oe.wireframeLinewidth*ye()),vt.setMode(I.LINES)):vt.setMode(I.TRIANGLES);else if(j.isLine){let Xe=oe.linewidth;Xe===void 0&&(Xe=1),ge.setLineWidth(Xe*ye()),j.isLineSegments?vt.setMode(I.LINES):j.isLineLoop?vt.setMode(I.LINE_LOOP):vt.setMode(I.LINE_STRIP)}else j.isPoints?vt.setMode(I.POINTS):j.isSprite&&vt.setMode(I.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))vt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Xe=j._multiDrawStarts,Et=j._multiDrawCounts,at=j._multiDrawCount,Tn=Ve?C.get(Ve).bytesPerElement:1,nr=be.get(oe).currentProgram.getUniforms();for(let An=0;An<at;An++)nr.setValue(I,"_gl_DrawID",An),vt.render(Xe[An]/Tn,Et[An])}else if(j.isInstancedMesh)vt.renderInstances(st,It,j.count);else if(re.isInstancedBufferGeometry){let Xe=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Et=Math.min(re.instanceCount,Xe);vt.renderInstances(st,It,Et)}else vt.render(st,It)};function qe(E,q,re){E.transparent===!0&&E.side===rn&&E.forceSinglePass===!1?(E.side=Qt,E.needsUpdate=!0,$t(E,q,re),E.side=dn,E.needsUpdate=!0,$t(E,q,re),E.side=rn):$t(E,q,re)}this.compile=function(E,q,re=null){re===null&&(re=E),p=W.get(re),p.init(q),M.push(p),re.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),E!==re&&E.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let oe=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Re=j.material;if(Re)if(Array.isArray(Re))for(let ke=0;ke<Re.length;ke++){let He=Re[ke];qe(He,re,j),oe.add(He)}else qe(Re,re,j),oe.add(Re)}),p=M.pop(),oe},this.compileAsync=function(E,q,re=null){let oe=this.compile(E,q,re);return new Promise(j=>{function Re(){if(oe.forEach(function(ke){be.get(ke).currentProgram.isReady()&&oe.delete(ke)}),oe.size===0){j(E);return}setTimeout(Re,10)}Me.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Qe=null;function yt(E){Qe&&Qe(E)}function zt(){ft.stop()}function ai(){ft.start()}let ft=new pm;ft.setAnimationLoop(yt),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(E){Qe=E,te.setAnimationLoop(E),E===null?ft.stop():ft.start()},te.addEventListener("sessionstart",zt),te.addEventListener("sessionend",ai),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(q),q=te.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,q,R),p=W.get(E,M.length),p.init(q),M.push(p),J.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Ae.setFromProjectionMatrix(J,$n,q.reversedDepth),X=this.localClippingEnabled,Pe=H.init(this.clippingPlanes,X),m=se.get(E,w.length),m.init(),w.push(m),te.enabled===!0&&te.isPresenting===!0){let Re=y.xr.getDepthSensingMesh();Re!==null&&_t(Re,q,-1/0,y.sortObjects)}_t(E,q,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(K,Z),_e=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,_e&&fe.addToRenderList(m,E),this.info.render.frame++,Pe===!0&&H.beginShadows();let re=p.state.shadowsArray;ne.render(re,E,q),Pe===!0&&H.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=m.opaque,j=m.transmissive;if(p.setupLights(),q.isArrayCamera){let Re=q.cameras;if(j.length>0)for(let ke=0,He=Re.length;ke<He;ke++){let Ve=Re[ke];hn(oe,j,E,Ve)}_e&&fe.render(E);for(let ke=0,He=Re.length;ke<He;ke++){let Ve=Re[ke];cn(m,E,Ve,Ve.viewport)}}else j.length>0&&hn(oe,j,E,q),_e&&fe.render(E),cn(m,E,q);R!==null&&T===0&&(Ne.updateMultisampleRenderTarget(R),Ne.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(y,E,q),F.resetDefaultState(),_=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],Pe===!0&&H.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function _t(E,q,re,oe){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)re=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ae.intersectsSprite(E)){oe&&xe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(J);let ke=G.update(E),He=E.material;He.visible&&m.push(E,ke,He,re,xe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ae.intersectsObject(E))){let ke=G.update(E),He=E.material;if(oe&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),xe.copy(E.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),xe.copy(ke.boundingSphere.center)),xe.applyMatrix4(E.matrixWorld).applyMatrix4(J)),Array.isArray(He)){let Ve=ke.groups;for(let Ye=0,Ke=Ve.length;Ye<Ke;Ye++){let We=Ve[Ye],st=He[We.materialIndex];st&&st.visible&&m.push(E,ke,st,re,xe.z,We)}}else He.visible&&m.push(E,ke,He,re,xe.z,null)}}let Re=E.children;for(let ke=0,He=Re.length;ke<He;ke++)_t(Re[ke],q,re,oe)}function cn(E,q,re,oe){let j=E.opaque,Re=E.transmissive,ke=E.transparent;p.setupLightsView(re),Pe===!0&&H.setGlobalState(y.clippingPlanes,re),oe&&ge.viewport(P.copy(oe)),j.length>0&&vn(j,q,re),Re.length>0&&vn(Re,q,re),ke.length>0&&vn(ke,q,re),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function hn(E,q,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new ui(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?Nr:ei,minFilter:en,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let Re=p.state.transmissionRenderTarget[oe.id],ke=oe.viewport||P;Re.setSize(ke.z*y.transmissionResolutionScale,ke.w*y.transmissionResolutionScale);let He=y.getRenderTarget(),Ve=y.getActiveCubeFace(),Ye=y.getActiveMipmapLevel();y.setRenderTarget(Re),y.getClearColor(D),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),_e&&fe.render(re);let Ke=y.toneMapping;y.toneMapping=Hi;let We=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),Pe===!0&&H.setGlobalState(y.clippingPlanes,oe),vn(E,re,oe),Ne.updateMultisampleRenderTarget(Re),Ne.updateRenderTargetMipmap(Re),Me.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let mt=0,It=q.length;mt<It;mt++){let Mt=q[mt],vt=Mt.object,Xe=Mt.geometry,Et=Mt.material,at=Mt.group;if(Et.side===rn&&vt.layers.test(oe.layers)){let Tn=Et.side;Et.side=Qt,Et.needsUpdate=!0,Ft(vt,re,oe,Xe,Et,at),Et.side=Tn,Et.needsUpdate=!0,st=!0}}st===!0&&(Ne.updateMultisampleRenderTarget(Re),Ne.updateRenderTargetMipmap(Re))}y.setRenderTarget(He,Ve,Ye),y.setClearColor(D,U),We!==void 0&&(oe.viewport=We),y.toneMapping=Ke}function vn(E,q,re){let oe=q.isScene===!0?q.overrideMaterial:null;for(let j=0,Re=E.length;j<Re;j++){let ke=E[j],He=ke.object,Ve=ke.geometry,Ye=ke.group,Ke=ke.material;Ke.allowOverride===!0&&oe!==null&&(Ke=oe),He.layers.test(re.layers)&&Ft(He,q,re,Ve,Ke,Ye)}}function Ft(E,q,re,oe,j,Re){E.onBeforeRender(y,q,re,oe,j,Re),E.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(y,q,re,oe,E,Re),j.transparent===!0&&j.side===rn&&j.forceSinglePass===!1?(j.side=Qt,j.needsUpdate=!0,y.renderBufferDirect(re,q,oe,j,E,Re),j.side=dn,j.needsUpdate=!0,y.renderBufferDirect(re,q,oe,j,E,Re),j.side=rn):y.renderBufferDirect(re,q,oe,j,E,Re),E.onAfterRender(y,q,re,oe,j,Re)}function $t(E,q,re){q.isScene!==!0&&(q=pe);let oe=be.get(E),j=p.state.lights,Re=p.state.shadowsArray,ke=j.state.version,He=ee.getParameters(E,j.state,Re,q,re),Ve=ee.getProgramCacheKey(He),Ye=oe.programs;oe.environment=E.isMeshStandardMaterial?q.environment:null,oe.fog=q.fog,oe.envMap=(E.isMeshStandardMaterial?ze:Be).get(E.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,Ye===void 0&&(E.addEventListener("dispose",le),Ye=new Map,oe.programs=Ye);let Ke=Ye.get(Ve);if(Ke!==void 0){if(oe.currentProgram===Ke&&oe.lightsStateVersion===ke)return Ji(E,He),Ke}else He.uniforms=ee.getUniforms(E),E.onBeforeCompile(He,y),Ke=ee.acquireProgram(He,Ve),Ye.set(Ve,Ke),oe.uniforms=He.uniforms;let We=oe.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(We.clippingPlanes=H.uniform),Ji(E,He),oe.needsLights=tr(E),oe.lightsStateVersion=ke,oe.needsLights&&(We.ambientLightColor.value=j.state.ambient,We.lightProbe.value=j.state.probe,We.directionalLights.value=j.state.directional,We.directionalLightShadows.value=j.state.directionalShadow,We.spotLights.value=j.state.spot,We.spotLightShadows.value=j.state.spotShadow,We.rectAreaLights.value=j.state.rectArea,We.ltc_1.value=j.state.rectAreaLTC1,We.ltc_2.value=j.state.rectAreaLTC2,We.pointLights.value=j.state.point,We.pointLightShadows.value=j.state.pointShadow,We.hemisphereLights.value=j.state.hemi,We.directionalShadowMap.value=j.state.directionalShadowMap,We.directionalShadowMatrix.value=j.state.directionalShadowMatrix,We.spotShadowMap.value=j.state.spotShadowMap,We.spotLightMatrix.value=j.state.spotLightMatrix,We.spotLightMap.value=j.state.spotLightMap,We.pointShadowMap.value=j.state.pointShadowMap,We.pointShadowMatrix.value=j.state.pointShadowMatrix),oe.currentProgram=Ke,oe.uniformsList=null,Ke}function Wn(E){if(E.uniformsList===null){let q=E.currentProgram.getUniforms();E.uniformsList=Vr.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function Ji(E,q){let re=be.get(E);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function po(E,q,re,oe,j){q.isScene!==!0&&(q=pe),Ne.resetTextureUnits();let Re=q.fog,ke=oe.isMeshStandardMaterial?q.environment:null,He=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Kt,Ve=(oe.isMeshStandardMaterial?ze:Be).get(oe.envMap||ke),Ye=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Ke=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),We=!!re.morphAttributes.position,st=!!re.morphAttributes.normal,mt=!!re.morphAttributes.color,It=Hi;oe.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(It=y.toneMapping);let Mt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,vt=Mt!==void 0?Mt.length:0,Xe=be.get(oe),Et=p.state.lights;if(Pe===!0&&(X===!0||E!==x)){let un=E===x&&oe.id===_;H.setState(oe,E,un)}let at=!1;oe.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Et.state.version||Xe.outputColorSpace!==He||j.isBatchedMesh&&Xe.batching===!1||!j.isBatchedMesh&&Xe.batching===!0||j.isBatchedMesh&&Xe.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Xe.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Xe.instancing===!1||!j.isInstancedMesh&&Xe.instancing===!0||j.isSkinnedMesh&&Xe.skinning===!1||!j.isSkinnedMesh&&Xe.skinning===!0||j.isInstancedMesh&&Xe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xe.instancingMorph===!1&&j.morphTexture!==null||Xe.envMap!==Ve||oe.fog===!0&&Xe.fog!==Re||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==H.numPlanes||Xe.numIntersection!==H.numIntersection)||Xe.vertexAlphas!==Ye||Xe.vertexTangents!==Ke||Xe.morphTargets!==We||Xe.morphNormals!==st||Xe.morphColors!==mt||Xe.toneMapping!==It||Xe.morphTargetsCount!==vt)&&(at=!0):(at=!0,Xe.__version=oe.version);let Tn=Xe.currentProgram;at===!0&&(Tn=$t(oe,q,j));let nr=!1,An=!1,mo=!1,Ct=Tn.getUniforms(),Nn=Xe.uniforms;if(ge.useProgram(Tn.program)&&(nr=!0,An=!0,mo=!0),oe.id!==_&&(_=oe.id,An=!0),nr||x!==E){ge.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ct.setValue(I,"projectionMatrix",E.projectionMatrix),Ct.setValue(I,"viewMatrix",E.matrixWorldInverse);let xn=Ct.map.cameraPosition;xn!==void 0&&xn.setValue(I,$.setFromMatrixPosition(E.matrixWorld)),ue.logarithmicDepthBuffer&&Ct.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Ct.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,An=!0,mo=!0)}if(j.isSkinnedMesh){Ct.setOptional(I,j,"bindMatrix"),Ct.setOptional(I,j,"bindMatrixInverse");let un=j.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ct.setValue(I,"boneTexture",un.boneTexture,Ne))}j.isBatchedMesh&&(Ct.setOptional(I,j,"batchingTexture"),Ct.setValue(I,"batchingTexture",j._matricesTexture,Ne),Ct.setOptional(I,j,"batchingIdTexture"),Ct.setValue(I,"batchingIdTexture",j._indirectTexture,Ne),Ct.setOptional(I,j,"batchingColorTexture"),j._colorsTexture!==null&&Ct.setValue(I,"batchingColorTexture",j._colorsTexture,Ne));let Fn=re.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ce.update(j,re,Tn),(An||Xe.receiveShadow!==j.receiveShadow)&&(Xe.receiveShadow=j.receiveShadow,Ct.setValue(I,"receiveShadow",j.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Nn.envMap.value=Ve,Nn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&q.environment!==null&&(Nn.envMapIntensity.value=q.environmentIntensity),An&&(Ct.setValue(I,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&Sn(Nn,mo),Re&&oe.fog===!0&&me.refreshFogUniforms(Nn,Re),me.refreshMaterialUniforms(Nn,oe,N,V,p.state.transmissionRenderTarget[E.id]),Vr.upload(I,Wn(Xe),Nn,Ne)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Vr.upload(I,Wn(Xe),Nn,Ne),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Ct.setValue(I,"center",j.center),Ct.setValue(I,"modelViewMatrix",j.modelViewMatrix),Ct.setValue(I,"normalMatrix",j.normalMatrix),Ct.setValue(I,"modelMatrix",j.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let un=oe.uniformsGroups;for(let xn=0,$c=un.length;xn<$c;xn++){let Ms=un[xn];Q.update(Ms,Tn),Q.bind(Ms,Tn)}}return Tn}function Sn(E,q){E.ambientLightColor.needsUpdate=q,E.lightProbe.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function tr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,q,re){let oe=be.get(E);oe.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),be.get(E.texture).__webglTexture=q,be.get(E.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:re,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,q){let re=be.get(E);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0};let jc=I.createFramebuffer();this.setRenderTarget=function(E,q=0,re=0){R=E,A=q,T=re;let oe=!0,j=null,Re=!1,ke=!1;if(E){let Ve=be.get(E);if(Ve.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(I.FRAMEBUFFER,null),oe=!1;else if(Ve.__webglFramebuffer===void 0)Ne.setupRenderTarget(E);else if(Ve.__hasExternalTextures)Ne.rebindTextures(E,be.get(E.texture).__webglTexture,be.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let We=E.depthTexture;if(Ve.__boundDepthTexture!==We){if(We!==null&&be.has(We)&&(E.width!==We.image.width||E.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(E)}}let Ye=E.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(ke=!0);let Ke=be.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ke[q])?j=Ke[q][re]:j=Ke[q],Re=!0):E.samples>0&&Ne.useMultisampledRTT(E)===!1?j=be.get(E).__webglMultisampledFramebuffer:Array.isArray(Ke)?j=Ke[re]:j=Ke,P.copy(E.viewport),O.copy(E.scissor),B=E.scissorTest}else P.copy(Y).multiplyScalar(N).floor(),O.copy(ve).multiplyScalar(N).floor(),B=Se;if(re!==0&&(j=jc),ge.bindFramebuffer(I.FRAMEBUFFER,j)&&oe&&ge.drawBuffers(E,j),ge.viewport(P),ge.scissor(O),ge.setScissorTest(B),Re){let Ve=be.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ve.__webglTexture,re)}else if(ke){let Ve=q;for(let Ye=0;Ye<E.textures.length;Ye++){let Ke=be.get(E.textures[Ye]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ye,Ke.__webglTexture,re,Ve)}}else if(E!==null&&re!==0){let Ve=be.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ve.__webglTexture,re)}_=-1},this.readRenderTargetPixels=function(E,q,re,oe,j,Re,ke,He=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ke!==void 0&&(Ve=Ve[ke]),Ve){ge.bindFramebuffer(I.FRAMEBUFFER,Ve);try{let Ye=E.textures[He],Ke=Ye.format,We=Ye.type;if(!ue.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-oe&&re>=0&&re<=E.height-j&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+He),I.readPixels(q,re,oe,j,Te.convert(Ke),Te.convert(We),Re))}finally{let Ye=R!==null?be.get(R).__webglFramebuffer:null;ge.bindFramebuffer(I.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(E,q,re,oe,j,Re,ke,He=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ke!==void 0&&(Ve=Ve[ke]),Ve)if(q>=0&&q<=E.width-oe&&re>=0&&re<=E.height-j){ge.bindFramebuffer(I.FRAMEBUFFER,Ve);let Ye=E.textures[He],Ke=Ye.format,We=Ye.type;if(!ue.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,st),I.bufferData(I.PIXEL_PACK_BUFFER,Re.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+He),I.readPixels(q,re,oe,j,Te.convert(Ke),Te.convert(We),0);let mt=R!==null?be.get(R).__webglFramebuffer:null;ge.bindFramebuffer(I.FRAMEBUFFER,mt);let It=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await zp(I,It,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,st),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Re),I.deleteBuffer(st),I.deleteSync(It),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,q=null,re=0){let oe=Math.pow(2,-re),j=Math.floor(E.image.width*oe),Re=Math.floor(E.image.height*oe),ke=q!==null?q.x:0,He=q!==null?q.y:0;Ne.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,re,0,0,ke,He,j,Re),ge.unbindTexture()};let ag=I.createFramebuffer(),lg=I.createFramebuffer();this.copyTextureToTexture=function(E,q,re=null,oe=null,j=0,Re=null){Re===null&&(j!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Re=j,j=0):Re=0);let ke,He,Ve,Ye,Ke,We,st,mt,It,Mt=E.isCompressedTexture?E.mipmaps[Re]:E.image;if(re!==null)ke=re.max.x-re.min.x,He=re.max.y-re.min.y,Ve=re.isBox3?re.max.z-re.min.z:1,Ye=re.min.x,Ke=re.min.y,We=re.isBox3?re.min.z:0;else{let Fn=Math.pow(2,-j);ke=Math.floor(Mt.width*Fn),He=Math.floor(Mt.height*Fn),E.isDataArrayTexture?Ve=Mt.depth:E.isData3DTexture?Ve=Math.floor(Mt.depth*Fn):Ve=1,Ye=0,Ke=0,We=0}oe!==null?(st=oe.x,mt=oe.y,It=oe.z):(st=0,mt=0,It=0);let vt=Te.convert(q.format),Xe=Te.convert(q.type),Et;q.isData3DTexture?(Ne.setTexture3D(q,0),Et=I.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ne.setTexture2DArray(q,0),Et=I.TEXTURE_2D_ARRAY):(Ne.setTexture2D(q,0),Et=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,q.unpackAlignment);let at=I.getParameter(I.UNPACK_ROW_LENGTH),Tn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),nr=I.getParameter(I.UNPACK_SKIP_PIXELS),An=I.getParameter(I.UNPACK_SKIP_ROWS),mo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ye),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,We);let Ct=E.isDataArrayTexture||E.isData3DTexture,Nn=q.isDataArrayTexture||q.isData3DTexture;if(E.isDepthTexture){let Fn=be.get(E),un=be.get(q),xn=be.get(Fn.__renderTarget),$c=be.get(un.__renderTarget);ge.bindFramebuffer(I.READ_FRAMEBUFFER,xn.__webglFramebuffer),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,$c.__webglFramebuffer);for(let Ms=0;Ms<Ve;Ms++)Ct&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,be.get(E).__webglTexture,j,We+Ms),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,be.get(q).__webglTexture,Re,It+Ms)),I.blitFramebuffer(Ye,Ke,ke,He,st,mt,ke,He,I.DEPTH_BUFFER_BIT,I.NEAREST);ge.bindFramebuffer(I.READ_FRAMEBUFFER,null),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||be.has(E)){let Fn=be.get(E),un=be.get(q);ge.bindFramebuffer(I.READ_FRAMEBUFFER,ag),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,lg);for(let xn=0;xn<Ve;xn++)Ct?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fn.__webglTexture,j,We+xn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Fn.__webglTexture,j),Nn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,un.__webglTexture,Re,It+xn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,un.__webglTexture,Re),j!==0?I.blitFramebuffer(Ye,Ke,ke,He,st,mt,ke,He,I.COLOR_BUFFER_BIT,I.NEAREST):Nn?I.copyTexSubImage3D(Et,Re,st,mt,It+xn,Ye,Ke,ke,He):I.copyTexSubImage2D(Et,Re,st,mt,Ye,Ke,ke,He);ge.bindFramebuffer(I.READ_FRAMEBUFFER,null),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Nn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Et,Re,st,mt,It,ke,He,Ve,vt,Xe,Mt.data):q.isCompressedArrayTexture?I.compressedTexSubImage3D(Et,Re,st,mt,It,ke,He,Ve,vt,Mt.data):I.texSubImage3D(Et,Re,st,mt,It,ke,He,Ve,vt,Xe,Mt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Re,st,mt,ke,He,vt,Xe,Mt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Re,st,mt,Mt.width,Mt.height,vt,Mt.data):I.texSubImage2D(I.TEXTURE_2D,Re,st,mt,ke,He,vt,Xe,Mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,at),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,nr),I.pixelStorei(I.UNPACK_SKIP_ROWS,An),I.pixelStorei(I.UNPACK_SKIP_IMAGES,mo),Re===0&&q.generateMipmaps&&I.generateMipmap(Et),ge.unbindTexture()},this.initRenderTarget=function(E){be.get(E).__webglFramebuffer===void 0&&Ne.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ne.setTextureCube(E,0):E.isData3DTexture?Ne.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ne.setTexture2DArray(E,0):Ne.setTexture2D(E,0),ge.unbindTexture()},this.resetState=function(){A=0,T=0,R=null,ge.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var _u=new WeakMap;function Gr(n){return n?.vertexColors&&n.map&&(n.userData.surface==="puzuo"||["timber","timber_wood55","red","post"].includes(n.name))}function qy(n){let{position:e,normal:t,color:i}=n.attributes,s=n.index,r=e.count,o=Math.ceil(r/128),a=new Uint8ClampedArray(1024*o),l=new Uint32Array(r),c=new Uint16Array(r),h=new Uint32Array(r),u=new Map,f=new Uint32Array(r),d=new Uint32Array(s.count),g=new Float32Array(r),v=new Float32Array(3*r),m=new Float32Array(r),p=e.isInterleavedBufferAttribute||e.normalized?Float32Array.from({length:3*r},(D,U)=>e.getComponent(Math.floor(U/3),U%3)):e.array,w=n.attributes.uv,M=new Uint8Array(r);function y(D,U){if(!w||D===U)return;let k=w.getX(D)-w.getX(U),V=w.getY(D)-w.getY(U);(Math.abs(k-Math.round(k))>.045||Math.abs(V-Math.round(V))>.045)&&(M[D]=M[U]=1)}for(let D=0;D<r;D++){v[3*D]=t.getX(D),v[3*D+1]=t.getY(D),v[3*D+2]=t.getZ(D),m[D]=i.getY(D);let U=D*8;a[U]=a[U+1]=a[U+2]=a[U+3]=a[U+5]=128;let k=(Math.round(p[3*D+0]*4e3)*262144+Math.round(p[3*D+1]*4e3))*262144+Math.round(p[3*D+2]*4e3),V=u.get(k);V===void 0&&u.set(k,V=D),l[D]=V}let S=s.array,A=new Uint8Array(r);function T(D,U,k){let V=8*D,N=3*D,K=3*U,Z=g[D];g[D]+=k;let Y=1/(1+g[D]);a[V]=128+((a[V]-128)*(1+Z)+127*k*(v[K]-v[N]))*Y,a[V+1]=128+((a[V+1]-128)*(1+Z)+127*k*(v[K+1]-v[N+1]))*Y,a[V+2]=128+((a[V+2]-128)*(1+Z)+127*k*(v[K+2]-v[N+2]))*Y,a[V+3]=128+((a[V+3]-128)*(1+Z)+255*k*(m[U]-m[D]))*Y}let R=(D,U)=>v[3*D]*v[3*U]+v[3*D+1]*v[3*U+1]+v[3*D+2]*v[3*U+2];function _(D,U,k,V){let N=l[D],K=l[U];if(N===K)return;let Z=0,Y=f[K];for(;Y;){let J=Y-1,$=S[J%3===2?J-2:J+1];if(l[$]===N)break;Z=Y,Y=d[J]}if(!Y){d[V]=f[N],f[N]=V+1;return}let ve=Y-1;Z?d[Z-1]=d[ve]:f[K]=d[ve];let Se=S[ve],Ae=S[ve%3===2?ve-2:ve+1];if(Ae===D&&Se===U)return;let Pe=R(D,Ae),X=R(U,Se);if(Math.min(Pe,X)>.48){y(D,Ae),y(U,Se);let J=Math.min(1,(Pe-.48)*5),$=Math.min(1,(X-.48)*5);Ae!==D&&(T(D,Ae,J),T(Ae,D,J)),Se!==U&&(T(U,Se,$),T(Se,U,$))}else Math.max(Pe,X)<.55&&Math.min(Pe,X)>-.23&&(p[3*k]-p[3*D])*v[3*Ae]+(p[3*k+1]-p[3*D+1])*v[3*Ae+1]+(p[3*k+2]-p[3*D+2])*v[3*Ae+2]<-.001&&(A[D]=1,A[Se]=1)}for(let D=0;D<S.length;D+=3)for(let U=0;U<3;U++){let k=S[D+U];c[k]++,h[k]+=D,_(k,S[D+(U+1)%3],S[D+(U+2)%3],D+U)}let x=D=>m[D]+(a[D*8+3]-128)/255,P=D=>Math.max(1,Math.min(63,Math.round(33+4*Math.log2(D))));function O(D,U,k,V,N,K,Z){let Y=8*D;a[Y+4]=U|k<<2|(Z&3)<<6,a[Y+5]=V,a[Y+6]=N|(Z&12)<<4,a[Y+7]=K|(Z&48)<<2}for(let D=0;D<S.length;D+=3){let U=c[S[D]]===1?0:c[S[D+1]]===1?1:2,k=S[D+U],V=S[D+(U+1)%3],N=S[D+(U+2)%3];if(c[k]!==1||c[V]!==2||c[N]!==2)continue;let K=h[V]-D;if(K<=D||K!==h[N]-D)continue;let Z=S[K]===N?0:S[K+1]===N?1:2;if(S[K+Z]!==N||S[K+(Z+1)%3]!==V)continue;let Y=S[K+(Z+2)%3];if(c[Y]!==1)continue;let ve=3*k,Se=3*V,Ae=3*Y,Pe=3*N,X=p[Se]-p[ve],J=p[Se+1]-p[ve+1],$=p[Se+2]-p[ve+2],xe=p[Pe]-p[ve],pe=p[Pe+1]-p[ve+1],_e=p[Pe+2]-p[ve+2],ye=Math.sqrt(X*X+J*J+$*$),I=Math.sqrt(xe*xe+pe*pe+_e*_e);if(Math.min(ye,I)<.005)continue;let Ue=p[Ae]-p[ve]-X-xe,Me=p[Ae+1]-p[ve+1]-J-pe,ue=p[Ae+2]-p[ve+2]-$-_e,ge=A[N]+A[k]*2+A[V]*4+A[Y]*8,Ie=128+63*(x(k)+x(Y)-x(V)-x(N));if(Ue*Ue+Me*Me+ue*ue<1e-9){let we=P(ye),De=P(I);O(k,0,ge,Ie,we,De,0),O(V,1,ge,Ie,we,De,0),O(N,2,ge,Ie,we,De,0),O(Y,3,ge,Ie,we,De,0);continue}let be=J*_e-$*pe,Ne=$*xe-X*_e,Be=X*pe-J*xe,ze=be*be+Ne*Ne+Be*Be,C=be*Ue+Ne*Me+Be*ue;if(ze<.01*ye*ye*I*I||C*C>25e-8*ze)continue;let b=1+((Me*_e-ue*pe)*be+(ue*xe-Ue*_e)*Ne+(Ue*pe-Me*xe)*Be)/ze,G=1+((J*ue-$*Me)*be+($*Ue-X*ue)*Ne+(X*Me-J*Ue)*Be)/ze,ee=b+G-1;if(Math.min(b,G,ee)<.24)continue;let me=Math.round(56*(1-2/(b+G))),se=Math.round(56*(1-2*G/(b+G)));if(Math.max(Math.abs(me),Math.abs(se))>31)continue;let W=Math.sqrt(ze),H=W/ye,ne=W/I,fe=W/Math.sqrt((xe+Ue)**2+(pe+Me)**2+(_e+ue)**2),ce=W/Math.sqrt((X+Ue)**2+(J+Me)**2+($+ue)**2);O(k,0,ge,Ie,P(G*fe),P(b*ce),me),O(V,1,ge,Ie,P(ne),P(ee*ce),se),O(N,2,ge,Ie,P(ee*fe),P(H),-se),O(Y,3,ge,Ie,P(b*ne),P(G*H),-me)}for(let D=0;D<r;D++){let U=D*8;a[U]=Math.min(254,a[U]+(a[U]>=128?1:0)&254)|M[D]}let B=new Rn(new Uint8Array(a.buffer),256,o);return B.needsUpdate=!0,B}var ym=`varying float vChartWeight;
varying float vRollWear;
varying vec4 vTurns;
varying vec4 vBoardEdge;
`;function bu(n){let e=_u.get(n);return e||(e=qy(n),_u.set(n,e),n.addEventListener("dispose",()=>{e.dispose(),_u.delete(n)})),e}function _m(n){if(!Gr(n))return;let e=n.onBeforeCompile,t=n.customProgramCacheKey(),i={value:null};n.customProgramCacheKey=()=>t+"-turns",n.onBeforeRender=(s,r,o,a)=>{i.value=bu(a)},n.onBeforeCompile=function(s,r){e.call(this,s,r),s.uniforms.turns=i,s.vertexShader=ym+`uniform highp sampler2D turns;
`+s.vertexShader.replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        ivec2 slot=ivec2((gl_VertexID%128)*2,gl_VertexID/128);
        vec4 bend=round(texelFetch(turns,slot,0)*255.)-128.;
        float uvBreak=mod(bend.r,2.);
        bend.r-=uvBreak;
        vec4 panel=round(texelFetch(turns,slot+ivec2(1,0),0)*255.);
        vRollWear=max(uvBreak,smoothstep(2.,19.,length(bend.rgb)));
        objectNormal=normalize(objectNormal+bend.rgb/127.);
        #ifdef USE_TANGENT
          objectTangent-=objectNormal*dot(objectNormal,objectTangent);
        #endif
        vColor.rgb=max(vec3(.009),vColor.rgb+bend.a/255.);
        int tag=int(panel.x);
        vec2 corner=vec2(ivec2(tag,tag>>1)&ivec2(1));
        int code=(tag>>6)|((int(panel.z)>>6)<<2)|((int(panel.w)>>6)<<4);
        vChartWeight=56./(56.+float(code>=32?code-64:code));
        vColor.rgb*=vChartWeight;
        vTurns=vec4(vec3(corner,corner.x*corner.y)*vChartWeight,(panel.y-128.)/63.);
        vec2 span=exp2((mod(panel.zw,64.)-33.)*.25);
        vec4 dist=vec4(corner,1.-corner)*span.xyxy;
        bvec4 ridge=notEqual(ivec4(tag>>2)&ivec4(1,2,4,8),ivec4(0));
        vBoardEdge=mix(vec4(1.),dist,ridge);
      `).replace("vTimberNormal=normal;","vTimberNormal=objectNormal;"),s.fragmentShader=ym+s.fragmentShader.replace("normalize(vTimberNormal),vColor.g","normalize(vTimberNormal),cornerColour.g").replace("#include <color_fragment>",`
        // Undo the piecewise linear term and substitute the bilinear term.
        // The four corner values and all true edge values are preserved.
        vec3 chart=vTurns.xyz/vChartWeight;
        float residual=(chart.x*chart.y-chart.z)*vTurns.w;
        vec3 cornerColour=max(vec3(.009),vColor.rgb/vChartWeight+residual);
        #ifdef USE_COLOR_ALPHA
          diffuseColor.a*=vColor.a;
        #endif
        vec2 opposing=min(vBoardEdge.xy,vBoardEdge.zw);
        float distanceWood=min(opposing.x,opposing.y);
        // Continuous rubbed fibres bridge the side / end-grain charts.
        // Grain is retained in the middle, with a weathered return of
        // 6\u201314 mm at the arris. Do this before applying contact colour.
        vec2 offcut=vTowerPoint.xz+vLocalPoint.y*vec2(.52,-.69);
        float fork=stain(offcut*vec2(58.,91.));
        float knot=stain(offcut*10.3);
        float breadth=.010+.006*knot+.003*fork;
        vec4 returns=1.-smoothstep(vec4(.0005),vec4(breadth),vBoardEdge);
        float wornEdge=max(max(returns.x,returns.z),max(returns.y,returns.w));
        float edgeFibres=1.-smoothstep(.002,.022+.014*knot+.006*fork,distanceWood);
        float scuffed=clamp(.64*edgeFibres+.53*vRollWear,0.,1.);
        vec3 crossGrain=vec3(.393,.288,.199)*(1.+.31*knot+.235*fork);
        diffuseColor.rgb=mix(diffuseColor.rgb,crossGrain*diffuse,.55*scuffed);
        diffuseColor.rgb*=cornerColour*(1.+.15*wornEdge+.093*scuffed*fork);
      `).replace("#include <lights_physical_fragment>",`
        // Vary the rounding in physical millimetres. Derive a surface
        // gradient from position, so the return works for oblique arms too.
        vec3 dx=-dFdx(vViewPosition),dy=-dFdy(vViewPosition);
        vec3 ex=cross(dy,nonPerturbedNormal),ey=cross(nonPerturbedNormal,dx);
        float det=dot(dx,ex);
        // Blend the gradients of each active shoulder, rather than
        // differentiating min(distance) across a triangle's bisector.
        vec2 slope=vec2(dot(dFdx(vBoardEdge),returns),dot(dFdy(vBoardEdge),returns));
        vec3 slopeWood=slope.x*ex+slope.y*ey;
        float focusWood=1.-smoothstep(.003,.013,max(length(dx),length(dy)));
        float lipWood=focusWood*wornEdge;
        vec3 gradWood=slopeWood*sign(det)/max(abs(det),1e-12);
        normal=mix(normal,nonPerturbedNormal,.29*scuffed);
        normal=normalize(normal-gradWood*(.59*focusWood/max(1.,length(gradWood))));
        roughnessFactor=mix(roughnessFactor,.78,.38*lipWood);
        #include <lights_physical_fragment>
      `)}}var Yy=["red","postlit","dark","timber","edge","cedar"],bm=[[72,3.635,.19],[48,3.635,.2275],[48,3.669,.032147],[144,4.01,-.0208],[48,6.98,.38],[24,3.635,.259]],wm=new WeakSet;function bc(n,e){let t=typeof e=="number"?e-23:Yy.indexOf(e?.name);if(!bm[t]||wm.has(n))return;let[i,s,r]=bm[t];if(n.attributes.position.count!==i)return;n.boundingBox||n.computeBoundingBox();let{min:o,max:a}=n.boundingBox,l=a.z>14,c=l?15.07:12.55;if(Math.abs(o.y-s)>2e-4||Math.abs(a.z-c-r)>2e-4)return;wm.add(n);let h=l?1.34:1.18,u=l?6.965:7.005,f=l?3.815:3.785,d=c+.196,g=l?1.62:1.46,v=l?7.345:7.306,m=[],p=[],w=[],M=[],y=t<2?2.58:2.26,S=(_,x,P)=>[_,x,P];function A(_,x,P,O,B,D=S,U=!1){let k=m.length/3;U&&_.reverse();for(let V of _){let[N,K,Z]=D(...V);m.push(N,K,Z),w.push(O*.359+V[x]/y,O*.187+V[P]*2/y);let Y=K<f+.025&&t!==2?.73:1,ve=B*Y;p.push(ve,ve*(t===4?.706:.993),ve*(t===4?.653:.976),255)}M.push(k,k+1,k+2,k,k+2,k+3)}function T(_,x,P,O,B,D,U,k,V,N=S,K=!1){let Z=[_,P,B],Y=[x,P,B],ve=[x,O,B],Se=[_,O,B],Ae=[_,P,D],Pe=[x,P,D],X=[x,O,D],J=[_,O,D],$=(xe,pe,_e,ye)=>A(xe,pe,_e,k,ye*V,N,K);$([Ae,Pe,X,J],+U,+!U,1),$([Y,Z,Se,ve],+U,+!U,.72),$([Z,Ae,J,Se],1,2,.71),$([Pe,Y,ve,X],1,2,.76),$([J,X,ve,Se],0,2,.94),$([Z,Y,Pe,Ae],0,2,.61)}function R(_,x,P,O,B){let D=O.map(([U,k])=>[[-_-U,f,P+k],[-_-U,x+U,P+k],[_+U,x+U,P+k],[_+U,f,P+k]]);for(let U=1;U<D.length;U++){let k=D[U-1],V=D[U];for(let N=0;N<3;N++){let K=N===1?0:1,Z=O[U][0]===O[U-1][0]?2:1-K;A([k[N],k[N+1],V[N+1],V[N]],K,Z,B+N,O[U][2])}}}if(t===0)T(-g,g,u,v,c+.029,d,!1,7,219),R(h,u,d,[[0,0],[.009,.008,135],[.022,.012,207],[.032,.005,167],[.039,.013,218],[.051,.011,218],[.062,0,134]],12);else if(t===1){let _=c+.237;T(-1.91,1.91,v,l?7.557:7.327,c+.034,_,!1,18,175),l&&R(g,v,_,[[0,0],[.018,.029,112],[.039,.034,213],[.067,.013,145],[.078,.016,157],[.091,.039,200],[.129,.041,221],[.168,0,168]],21)}else t===5&&T(-1.91,1.91,3.635,f,c-.186,c+.259,!1,29,151);for(let _ of[-1,1]){let x=($,xe)=>_<0?[-xe,-$]:[$,xe];if(t===0&&T(...x(h,g),f,u,c-.104,d,!0,6+_,218),t===1&&T(...x(g,1.91),f,v,l?c+.02:c-.12,c+.237,!0,16+_,183),t===4){let $=_*(l?.99:1.003),pe=(l?[[d,7.191,.142,.096],[c+.377,7.191,.137,.094],[c+.393,7.191,.126,.082]]:[[d,7.215,.073,.073],[c+.32,7.215,.073,.073],[c+.362,7.304,.114,.114],[c+.379,7.304,.101,.101]]).map(([_e,ye,I,Ue])=>[[-I,-Ue],[I,-Ue],[I,Ue],[-I,Ue]].map(([Me,ue])=>l?[$+Me,ye+ue,_e]:[$+(Me-ue)*Math.SQRT1_2,ye+(Me+ue)*Math.SQRT1_2,_e]));for(let _e=1;_e<pe.length;_e++)for(let ye=0;ye<4;ye++){let I=pe[_e-1],Ue=pe[_e],Me=(ye+1)%4;A([I[ye],I[Me],Ue[Me],Ue[ye]],2,ye%2,40+ye+_,[110,144,202,162][ye])}A(pe.at(-1),0,1,48+_,198)}if(t!==2&&t!==3)continue;let P=l&&_<0,O=P?0:(l?86:88)*Math.PI/180,B=Math.cos(O),D=Math.sin(O),U=P?h-.005:h+.046,k=h-.013,V=($,xe,pe)=>[_*(U-$*B-pe*D),xe,c-(P?.015:.11)-$*D+pe*B];if(t===3){let $=(xe,pe,_e)=>V(xe>0?xe:P?-.005:(_e*B-.006)/D,pe,_e);for(let[xe,pe]of[4.11,5.255,6.595].entries())T(0,k-.055,pe-.078,pe+.078,-.154,-.055,!1,56+5*_+xe,152,$,_>0);continue}let N=f+.012,K=u-.011,Z=($,xe,pe,_e,ye=62)=>A($,xe,pe,ye+_,_e,V,_>0),Y=($,xe)=>[[$,N,xe],[$,K,xe]],ve=Y(0,.055),Se=[0,.244,.482,.743,1];for(let $=1;$<Se.length;$++){let xe=Se[$]*k,pe=$===4,_e=Y(xe-(pe?0:.007),.055);if(Z([ve[0],_e[0],_e[1],ve[1]],1,0,[203,225,210,218][$-1],77+3*$),!pe){let ye=Y(xe,.048);ve=Y(xe+.007,.055),Z([_e[0],ye[0],ye[1],_e[1]],1,0,103),Z([ye[0],ve[0],ve[1],ye[1]],1,0,130)}}let Ae=Y(0,-.055),Pe=Y(k,-.055),X=Y(0,.055),J=Y(k,.055);Z([Pe[0],Ae[0],Ae[1],Pe[1]],1,0,156),Z([Ae[0],X[0],X[1],Ae[1]],1,2,125),Z([J[0],Pe[0],Pe[1],J[1]],1,2,183),Z([X[1],J[1],Pe[1],Ae[1]],0,2,165),Z([Ae[0],Pe[0],J[0],X[0]],0,2,127)}if(l&&(t===3&&(T(-.118,.005,f,u,c+.04,c+.201,!0,90,199),T(-.118,.005,f,7.175,c+.201,c+.323,!0,90,216)),t===2))for(let[_,x]of[[5.153,5.207],[7.086,7.192]])T(-.124,.011,_,x,c+.199,c+.33,!0,92,123);n.setAttribute("position",new Je(new Float32Array(m),3)),n.setAttribute("uv",new Je(new Float32Array(w),2)),n.setAttribute("color",new Je(new Uint8Array(p),4,!0)),n.setAttribute("normal",new Je(new Float32Array(m.length),3)),n.deleteAttribute("tangent"),n.setIndex(M),n.computeVertexNormals(),n.computeTangents(),n.computeBoundingBox(),n.computeBoundingSphere()}function Mm(n){if(n.name!=="dark"||!n.map||!n.vertexColors)return;let e=n.onBeforeCompile,t=n.customProgramCacheKey();n.customProgramCacheKey=()=>t+"-entry",n.onBeforeCompile=function(i,s){e.call(this,i,s),i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      if(vLocalPoint.y<7. && vLocalPoint.z>10.5 && vLocalPoint.z<15.23){
        float doorHeight=vLocalPoint.y-3.82;
        float closed=step(14.97,vLocalPoint.z)*step(.92,vTimberNormal.z);
        vec2 boardUV=vSeason.xy;
        float scratches=stain(boardUV*vec2(12.,146.));
        float scatter=stain(boardUV*vec2(49.,62.));
        float fading=mottling(boardUV*vec2(3.,17.));
        float foot=1.-smoothstep(.93,1.78,doorHeight+.38*fading+.13*scratches);
        float abrade=smoothstep(.18,.40,fading+.24*scatter+.19*scratches+.54*foot);
        float peel=mottling(boardUV*vec2(23.,36.))+.39*scatter+.20*fading;
        float strip=smoothstep(.94,1.46,abs(doorHeight-1.52)+.34*fading);
        float remnant=smoothstep(.38,.55,peel+.18*strip);
        float contact=smoothstep(.0,.16,doorHeight)*smoothstep(.0,.18,3.15-doorHeight);
        vec3 paint=vec3(2.68,1.99,1.65);
        vec3 exposed=vec3(2.72,3.16,2.85);
        vec3 colour=mix(paint,exposed,abrade);
        colour=mix(colour,vec3(6.5,7.2,6.7),remnant*.76);
        colour*=1.+.24*scratches+.17*scatter;
        diffuseColor.rgb*=mix(vec3(1.07,.88,.79),colour,closed)*(.63+.37*contact);
        roughnessFactor=mix(.89,.99,abrade);
      }
    `)}}var ca=Math.cos(Math.PI/8),Mc=Math.sin(Math.PI/8),la=[{r:10.2255,base:38.745,foot:.223,axis:[.5425,.9155],wing:[.404,.779],wall:[.572,1.102],width:.178,face:.166,arm:.255,step:.365,cut:1.365,edge:39.625,block:[.2943,.258,.204,.19]},{r:9.638,base:46.483,foot:.223,axis:[.7654],wing:[.666],wall:[.666],width:.1723,face:.1626,arm:.2564,step:.3712,cut:1.1,edge:47.093,block:[.2979,.2727,.2067,.1911]}];function jy(n,e,t){let{r:i,base:s,foot:r,axis:o,wing:a,wall:l,width:c,face:h,arm:u,step:f,cut:d,edge:g,block:v}=e,m=o.length===1,p=n.userData.sid!=null,w=i*Mc/ca,M=[],y=[],S=[],A=[],T=V=>[w+Mc*V,i+ca*V],R=m?9:0;function _([V,N],[K,Z],Y,ve,Se=!1){let Ae=Math.hypot(K-V,Z-N),Pe=(K-V)/Ae,X=(Z-N)/Ae,J=++R*.397,$=.195+.34*(R*13%17)/16,xe=ve*(1+.09*Math.sin(R*73.3));function pe(_e,ye=!1,I=!1,Ue=1){let Me=M.length/3;for(let ue=0;ue<_e.length;ue++){let[ge,Ie,be]=_e[ue],Ne=V+Pe*ge-X*be,Be=N+X*ge+Pe*be;M.push(Ne,Y+Ie,Be);let ze=Math.min(1,Math.max(0,Math.hypot(Ne,Be)-i/ca+.05)),C=Math.min(251,Ue*xe*(Se?.94+.14*ze:.73+.34*ze)*(ye?1.08:1)*(Ie>.2?.8:1)*(I&&Ie<.01?.84:1));S.push(C,C*.997,C*.988,255),Se&&ye?y.push(J+be/2.4,$+(Ie-.1)*.395):ye?y.push(((R+2)%6+.5)/6+be*.211,.874+(Ie-.119)*.42):y.push(J+ge/2.4,$+(I?be:Ie-.1+be)*.395),ue>=2&&A.push(Me,Me+ue-1,Me+ue)}}return{length:Ae,polygon:pe}}function x(V,N,K,Z,Y,ve,Se,Ae=null,Pe=!1){let{length:X,polygon:J}=_(V,N,K,Se),$=[];if(Pe?($.push([0,.666*Y]),p||$.push([ve*.083,.399*Y]),$.push([ve*.276,.188*Y]),p||$.push([ve*.59,.047*Y]),$.push([ve,0])):$.push([0,0]),Ae)$.push([X,Ae[0]],[X,Ae[0]+Ae[1]],[X-Ae[2],Y]);else{let ye=Math.min(ve,.73*X);$.push([X-ye,0]),p||$.push([X-.59*ye,.047*Y]),$.push([X-.276*ye,.188*Y]),p||$.push([X-.083*ye,.399*Y]),$.push([X,.666*Y],[X,Y])}$.push([0,Y]);let xe=ye=>$.map(([I,Ue])=>[I,Ue,Z*ye/2]),pe=xe(-1),_e=xe(1);J(_e),J([...pe].reverse());for(let ye=0;ye<_e.length;ye++){let I=(ye+1)%_e.length,Ue=Ae?ye===1?1.49:ye===0?.68:.925:1;J([pe[ye],pe[I],_e[I],_e[ye]],pe[ye][0]===pe[I][0],!0,Ue)}}function P(V,N,K,Z,Y=!1,ve=!1,Se=!1){let[Ae,Pe,X,J]=Y?[.62,.62,.47,.47]:Se?[v[0],m?.417:.466,v[2],m?.305:.34]:v,{polygon:$}=_(V,N,K,Y||Se?234:192,Y||Se);function xe(ue,ge,Ie){return[[-ge,Ie,-ue],[ge,Ie,-ue],[ge,Ie,ue],[-ge,Ie,ue]].map(([be,Ne,Be])=>[be/2,Ne,Be/2])}function pe(ue,ge){for(let Ie=0;Ie<4;Ie++){let be=(Ie+1)%4;$([ue[Ie],ge[Ie],ge[be],ue[be]],Ie%2===1)}}let _e=xe(X,J,0),ye=xe(Ae,Pe,Z*.68),I=xe(Ae,Pe,Z);if(Y||$(_e,!1,!0),p&&!Y?pe(_e,I):(pe(_e,ye),pe(ye,I)),$(I.reverse()),p)return;let Ue=Y?.19:c,Me=Y?.139:m?.0796:.082;for(let ue of[-1,1])for(let ge of ve?[-1,1]:[0]){let Ie=Se?.27:.17,be=ge?(Pe+Ie)*ge*.25:0,Ne=C=>xe((Ae-Ue)/2,ge?(Pe-Ie)*.5:Pe,C).map(([b,G,ee])=>[b+be,G,ee+ue*(Ae+Ue)/4]),Be=Ne(Z+Me),ze=Ne(Z-.002);for(let C=0;C<4;C++){if(!Y&&(ue===1&&C===0||ue===-1&&C===2||ge===1&&C===3||ge===-1&&C===1))continue;let b=(C+1)%4;$([ze[C],Be[C],Be[b],ze[b]],C%2===1)}$(Be.reverse())}}let O=s+r,B=O+(m?.1346:0),D=B+f*o.length,U=m?.255:.249,k=o.at(-1);t||P(T(0),T(1),s,r,!0,!0),t&&m&&x(T(-.438),T(.438),O,c,.1346,.21,162);for(let V=0;V<o.length;V++){let N=B+f*V;t?x(T(-.48),T(o[V]+.117),N,c,u,.348,188):P(T(o[V]),T(2),N+u,f-u,!1,V===o.length-1)}if(!t){let V=D+U+(m?.113:.125);x(T(k-.227),T(k+.135),V,.206,m?.2:.055,.093,121)}t?x(T(-.08),T(k+.38),D,c+.012,U,.266,166):P(T(k),T(2),D+U,m?.114:.126,!1,!0);for(let V of[-1,1]){let N=(Z,Y)=>V<0?[w-Z,i+Y]:[w+(Z+Y)*Math.SQRT1_2,i+(Y-Z)*Math.SQRT1_2],K=V*.0015;m&&!t&&x(N(-.065,-.065),N(.343,.343),O+K,.1726,.1346,.214,173);for(let Z=0;Z<o.length;Z++){let Y=B+Z*f,ve=a[Z];t?x(N(-.065,-.065),N(ve+.076,ve+.076),Y+K,c,u,.356,220):(x(N(0,.018),N(l[Z]+.11,.018),Y+.004+K,h,u-.007,.3,143),P(N(ve,ve),N(ve+1,ve),Y+u,f-u,!1,!0,!0),P(N(l[Z],0),N(2,0),Y+u-.003,f-u+.003))}if(t){let Z=a.at(-1);x(N(Z-.253,Z-.253),N(d,d),D+K,c,U-.005,0,129,[g-D,.034,m?.555:.723]);let Y=m?.671:.815;x(N(-.964,Y),N(m?1.21:1.323,Y),D-K,h,U-.003,.325,158,null,!0),m||x(N(-.035,.441),N(.975,.441),D+.005+K,h,U-.01,.274,126)}else{let Z=m?.671:.815;for(let Y of[m?.13:.174,m?1.092:1.215]){let ve=D+U-.004,Se=m?47.58:Y<.2?40.088:40.057;P(N(Y,Z),N(Y+1,Z),ve,Se-ve)}if(m)x(N(-.291,Z),N(1.26,Z),47.578+K,.167,.116,.179,127);else for(let Y of[.082,.865])P(N(Y,.441),N(Y+1,.441),D+U-.005,.106)}}n.setAttribute("position",new Je(new Float32Array(M),3)),n.setAttribute("uv",new Je(new Float32Array(y),2)),n.setAttribute("color",new Je(new Uint8Array(S),4,!0)),n.setIndex(A),n.setAttribute("normal",new Je(new Float32Array(M.length),3)),n.deleteAttribute("tangent"),n.computeVertexNormals(),n.computeTangents(),n.computeBoundingBox(),n.computeBoundingSphere()}var wc=new WeakSet,$y={timber_wood31:31,cedar_wood32:32,puzuoUnder:133,red:23};function Sc(n,e){let t=typeof e=="number"?e:$y[e?.name];if(t===23){if(wc.has(n)||(wc.add(n),n.boundingBox||n.computeBoundingBox(),Math.abs(n.boundingBox.min.y-38.575)>1e-4||n.attributes.position.count!==84))return;let r=n.attributes.position;for(let o=0;o<r.count;o++)if(r.getZ(o)-la[0].r-.182>.01){let c=r.getX(o),h=Math.abs(c)-la[0].r*Mc/ca;r.setX(o,Math.sign(c)*(la[0].r*Mc/ca+(h>.5?.532:h>.16?.551:-.04))),r.setZ(o,la[0].r+(h>.5?.249:.295))}n.computeVertexNormals(),n.hasAttribute("uv")&&n.computeTangents(),n.computeBoundingBox(),n.computeBoundingSphere();return}if(t!==31&&t!==32&&t!==133||wc.has(n))return;wc.add(n),n.boundingBox||n.computeBoundingBox();let{min:i,max:s}=n.boundingBox;if(!(s.y<38.74)){if(t===133){let r=n.index.array,o=n.attributes.position,a=[];for(let l=0;l<r.length;l+=3){let c=r[l],h=o.getX(c),u=o.getY(c),f=o.getZ(c);h>3&&(u>38.75&&u<40.3&&f>9.7||u>46.49&&u<47.78&&f>9)||a.push(r[l],r[l+1],r[l+2])}a.length<r.length&&n.setIndex(a);return}if(!(i.x<3||i.z<8.9))for(let r of la){let o=r.base+(t===31?0:r.foot+(r.axis.length===1?.1346:0));Math.abs(i.y-o)<1e-4&&jy(n,r,t===32)}}}var Sm=[.067,.176,.265,.342,.437,.52,.636,1],Zy=[11.6,2,7.5,8.1,5.6,-1.4,3.7,0],Ky=[...Sm.map(n=>-n).reverse(),...Sm],wu=[[-1,-.5,0,.5,1],[-1,-.75,-.5,0,.5,.75,1],Ky,[-1,0,1]],Mu=[],Tc=0;for(let n=0;n<3;n++){let e=wu[n],t=wu[n+1],i=Tc+e.length,s=0,r=0;for(;s+1<e.length||r+1<t.length;){let o=r+1===t.length||e[s]+e[s+1]<t[r]+t[r+1];Mu.push(Tc+s,i+r,o?Tc+ ++s:i+ ++r)}Tc=i+t.length}function Jy(n,e,t,i,s,r){let{position:o,normal:a,tangent:l,uv:c,color:h}=n.attributes,u=[o,a,l,c,h];for(let d of u){if(!d)continue;let g=d.itemSize,v=d.array.slice(e*g,(e+54)*g),m=e;for(let p=0;p<6;p++){let w=p===3||p===4,M=wu[[0,1,1,2,2,3][p]];for(let[y,S]of M.entries()){let A=(S+1)*4,T=Math.min(7,Math.floor(A)),R=A-T;for(let _=0;_<g;_++){let x=(9*p+T)*g+_;d.array[m*g+_]=v[x]+R*(v[x+g]-v[x])}if(d===o){if(w){let _=Zy[y<8?7-y:y-8]*i*.001;d.setY(m,d.getY(m)-_),d.setZ(m,d.getZ(m)+_*.26)}(p===2||p===3)&&s.setXYZ(m,(S+1)/2,p-2,r)}m++}}}let f=n.index.array;for(let d=0;d<Mu.length;d++)f[t+d]=e+Mu[d]}function Ac(n,e){if(!(e===42||e?.name==="cap2_ceramic42")||n.hasAttribute("dripFace"))return;let t=n.attributes.position,i=new Je(new Uint8Array(t.count*3),3,!0);n.setAttribute("dripFace",i);let s=n.userData.sid!=null,r=s?16:32,o=s?22:48,a=s?28:54,l=(n.index.count/3-o)/(r+o);if(!Number.isInteger(l)||l<30||t.count!==l*(s?18:34)+(l+1)*a)return;let c=t.count-(l+1)*a,h=Math.round(t.getX(c)*100),u=l===40?Math.abs(t.getX(c)+5.81529)<1e-4?37:Math.abs(t.getX(c)+5.8814)<1e-4?5:null:null;for(let f=0;f<=l;f++){let d=c+f*a,g=f<l-1?f+1:f===l?l:0,v=g===u,m=u&&Math.abs(g-u)===1,p=.5+.5*Math.sin(1.71*g+h*7.37+l*.17),w=v||!m&&p>.69,M=v?1:m?.46:w?.81+.18*p:.33+.61*p,y=v?1:.75+.24*p;if(s)for(let S=0;S<5;S++){let A=d+[10,13,15,17,19][S],T=d+[11,12,14,16,18][S];i.setXYZ(A,S*.25,0,M),i.setXYZ(T,S*.25,1,M);let R=w?[0,.001,.0116,.001,0][S]*y:0;if(R)for(let _ of[T,d+[20,22,24,25,27][S]])t.setY(_,t.getY(_)-R),t.setZ(_,t.getZ(_)+R*.26)}else if(w)Jy(n,d,3*(r*l+o*f),y,i,M);else for(let S=0;S<18;S++)i.setXYZ(d+18+S,S%9/8,+(S>=9),M)}}function Su(n,e,t,i){let{position:s,normal:r}=n.attributes,o=new Map,a=new Map;for(let c=0;c<s.count;c++){if(i&&Math.abs(r.getY(c))>.09)continue;let h=s.getX(c),u=s.getY(c),f=s.getZ(c),d=Math.round(h*1e5)*1e7+Math.round(f*1e5),g=o.get(d);g||o.set(d,g={x:h,z:f,lo:u,hi:u,ids:[]}),g.lo=Math.min(g.lo,u),g.hi=Math.max(g.hi,u),g.ids.push(c)}for(let c of o.values()){let h=Math.round((c.hi-c.lo)*1e4);if(h!==970&&(i||h!==1040))continue;let u=t.findIndex(([d])=>Math.abs(c.lo-d)<.9);if(u<0)continue;let f=u*2+ +(h===1040);a.has(f)||a.set(f,[]),a.get(f).push(c)}if(!a.size)return!1;let l=new Uint8Array(s.count);for(let[c,h]of a){let u=c%2,f=u?.101:.093;h.sort((d,g)=>d.x-g.x);for(let d=1;d<h.length;d+=2){let g=h[d-1],v=h[d],m=(v.x-g.x)/f,p=(v.z-g.z)/f;if(!(Math.abs(Math.hypot(m,p)-1)>.001))for(let[w,M]of[g,v].entries()){let y=Math.sin(M.x*77.2+M.lo*21.9),S=(1-2*w)*((u?.0057:.0036)+.0012*y),A=u?.0016+.0012*y:.0065+.0016*y,T=u?.011:.003;for(let R of M.ids){let _=+(s.getY(R)>M.lo);i?e.setXYZ(R,w,_,1):e.setXY(R,u?.97:1,_),_||(s.setXYZ(R,M.x+m*S+p*T,M.lo+A,M.z+p*S-m*T),l[R]=1)}}}}return Qy(n,l,i,e),!0}function Qy(n,e,t,i){let{position:s,normal:r,tangent:o}=n.attributes,a=n.index.array,l=new Float32Array(s.count*3),c=new z,h=new z,u=new z;for(let f=0;f<a.length;f+=3)if(!(!e[a[f]]&&!e[a[f+1]]&&!e[a[f+2]])){c.fromBufferAttribute(s,a[f]),h.fromBufferAttribute(s,a[f+1]).sub(c),u.fromBufferAttribute(s,a[f+2]).sub(c),h.cross(u);for(let d=f;d<f+3;d++){let g=a[d]*3;l[g]+=h.x,l[g+1]+=h.y,l[g+2]+=h.z}}for(let f=0;f<s.count;f++)if(c.fromArray(l,f*3),!(c.lengthSq()<1e-17)){if(c.normalize(),!t&&e[f]&&i.getX(f)<1&&c.y<-.62){let d=o.getX(f),g=o.getZ(f),v=.08/Math.max(.1,Math.hypot(d,g));c.lerp(u.set(d*v,-1,g*v),.74).normalize()}r.setXYZ(f,c.x,c.y,c.z),h.fromBufferAttribute(o,f).projectOnPlane(c).normalize(),o.setXYZ(f,h.x,h.y,h.z)}}var Wr=[0,.2,.4,.5,.6,.68,.75,.8,.85,.89,.93,.957,.98,1],Ws=[[9.035,17.785,.294,[0,1.99,7,14.38,29,55.26,93,134.71,195,265.67,353,416.02,473.41,523]],[13.824,15.475,.216,[0,.92,3,4.86,8,12.44,19,27.71,44,81.02,144,207.34,276.29,335]],[22.57,14.59,.196,[0,14.02,39,50.94,64,73.25,85,109.87,151,198.62,257,297.16,332.98,364]],[31.321,13.775,.174,[0,5.79,17,23.15,32,44.34,61,80.66,109,141.02,180,207.9,233.16,255]],[39.603,12.995,.188,[0,6.01,21,45.1,83,115.13,150,182.48,224,268.88,321,356.86,388.55,416]],[47.205,12.34,.265,[0,19.61,59,85.14,119,148.98,183,219.86,269,319.78,380,424.45,464.98,500]]],e_=["\u526F\u9636","\u4E00\u5C42","\u4E8C\u5C42","\u4E09\u5C42","\u56DB\u5C42","\u4E94\u5C42"],Tu={},Au={},Eu={};for(let[n,[e,t,i]]of Ws.entries()){let s="lip"+n;Tu[s]=["\u8FDE\u6A90",e_[n]+" \xB7 \u8FDE\u6A90\u4E0E\u98DE\u693D"];let r=[-9,17,-20,15,-18,11][n],o=[-10,-17,-21,-14,-23,-14][n],a=[.64,.79,.87,.69,.83,.69][n];Au[s]=[0,e+(i-.145)*.5,t,r,o,a,a*1.54,18,Math.max(1,n)],Eu[s]="e"+n}var ha=Math.tan(Math.PI/8),t_=[52,47,43,41,39,37],Tm=Ws.map(([,n],e)=>((t_[e]-1)/(2*(1-.305/(ha*n)))).toFixed(6)),Am={28:"cedar",37:"eave_red37",38:"end"},Em=new Set(Object.values(Am));function Ec(n,e){let t=typeof e=="number"?Am[e]:e?.name;if(!Em.has(t)||n.hasAttribute("eavePart"))return;let{position:i,normal:s,uv:r,tangent:o}=n.attributes,a=new Je(new Uint8Array(i.count*3),3,!0);if(n.setAttribute("eavePart",a),t==="end"){let S=new Map;for(let A=0;A<i.count;A++)if(Math.abs(s.getX(A))>=.38245){let T=Ws.findIndex(([R])=>Math.abs(i.getY(A)-R)<1);S.has(T)||S.set(T,[]),S.get(T).push(A)}for(let A of S.values()){let T=1/0,R=1/0,_=-1/0,x=-1/0;for(let P of A){let O=r.getX(P),B=r.getY(P);T=Math.min(T,O),_=Math.max(_,O),R=Math.min(R,B),x=Math.max(x,B)}if(_>T&&x>R)for(let P of A)a.setXY(P,(r.getX(P)-T)/(_-T),(r.getY(P)-R)/(x-R))}Su(n,a,Ws,!0)&&(n.computeBoundingBox(),n.computeBoundingSphere());return}let l=t==="eave_red37",c=l?2.58:2.26;n.boundingBox||n.computeBoundingBox();let{min:h,max:u}=n.boundingBox,f=Ws.find(([S,A])=>h.y<S+1&&u.y>S-.1&&u.z>A-.2&&u.z<A+.65);if(!f)return;let[d,g,v,m]=f,p=l&&n.userData.sid!=null,w=new Float32Array(Wr.length*4),M=new Uint8Array(i.count),y=!1;for(let S=0;S<i.count;S++){let A=i.getX(S),T=i.getY(S),R=i.getZ(S);if(R<g-.2||!l&&o.getX(S)<.82)continue;let _=A/(ha*R),x=Wr.findIndex(_e=>Math.abs(_e-Math.abs(_))<1e-4);if(x<0)continue;let P=d+m[x]*.001,O=T-P;if(!l&&(O<-.024||O>.056))continue;let B=O>(l?v-.1:.015),D=l?v-.052:.062,U=l?.059-(p?.016:0):-.001,k=B?D:U,V=R-(l?.014:0)-(p&&!B?.009:0);i.setXYZ(S,_*ha*V,P+k,V);let N=x+Wr.length*(+(A<0)+2*Number(B));M[S]=N,w[N]=Math.max(w[N],V);let K=Math.max(0,x-1),Z=Math.min(Wr.length-1,x+1),Y=Math.sign(A)*(m[Z]-m[K])*.001/((Wr[Z]-Wr[K])*ha*R),ve=s.getX(S),Se=s.getY(S),Ae=s.getZ(S);if(Math.abs(Se)>.65){let _e=-_*ha*Y;Se=Math.sign(Se)/Math.hypot(1,Y,_e),ve=-Y*Se,Ae=-_e*Se,s.setXYZ(S,ve,Se,Ae)}let Pe=ve+Y*Se,X=1-Pe*ve,J=Y-Pe*Se,$=-Pe*Ae,xe=Math.hypot(X,J,$);o.setXYZW(S,X/xe,J/xe,$/xe,-1);let pe=l&&!B?.059:k;r.setXY(S,A/c+d*.27,-Math.sign(Ae)*pe*2/c+d*.53),a.setXYZ(S,Number(B),0,1),y=!0}for(let S=0;y&&S<i.count;S++){if(!a.getZ(S))continue;let A=Math.max(0,w[M[S]]-i.getZ(S));a.setY(S,Math.min(1,A*8));let T=s.getY(S);if(Math.abs(T)<.65)continue;let R=a.getX(S)?l?v-.052:.062:l?.059:-.001;r.setY(S,-(R+Math.sign(T)*A)*2/c+d*.53)}!l&&Su(n,a,Ws,!1)&&(y=!0),y&&(n.computeBoundingBox(),n.computeBoundingSphere())}var Cm=`
    vec2 foldPoint=vTowerPoint.xz+vec2(.68,-1.17)*vLocalPoint.y;
    float foldGrain=stain(foldPoint*95.);
    float foldLoss=smoothstep(-.21,.36,foldGrain+.61*stain(foldPoint*23.));
    vec3 foldWood=mix(vec3(.39,.351,.321),vec3(.281,.177,.104),foldLoss);
    foldWood*=(.23+.77*smoothstep(.12,.65,vColor.g))*(1.+.33*foldGrain);
`,n_=`
  // On the flat faces short radial checks break through a pale wash.
  vec2 cutUV=vMapUv*vec2(88.,93.)+vTowerPoint.xz;
  float grain=stain(cutUV*2.28),chip=stain(cutUV*.64)+grain*.31;
  if(vEavePart.z<.5){
    float roundEnd=step(.10,-tipNormal.y)*step(abs(tipNormal.x),.38245);
    // The hip beam ends have their own broad, clipped corners. Reuse
    // the two idle packing channels to register the sawn arrises.
    vec2 hipEdge=min(vEavePart.xy,1.-vEavePart.xy);
    float hip=step(.38245,abs(tipNormal.x));
    float hipWear=hip*(1.-smoothstep(.008,.077,min(hipEdge.x,hipEdge.y)+chip*.023));
    float hipFine=1.-smoothstep(.021,.19,fwidth(vMapUv.x)+fwidth(vMapUv.y));
    diffuseColor.rgb*=1.+hipFine*(.17*hipWear+.12*hip*chip);
    roughnessFactor=mix(roughnessFactor,.91,hipWear*hipFine);
    // Round rafter hearts retain iron-brown fibres under the grey worn rim.
    // Each end occupies only part of the 44 cm sheet. Use the same
    // pith and radial scale as the registered end checks in timber.js.
    float radiusCut=length(vMapUv-.47)*7.2;
    float core=1.-smoothstep(.24,.96,radiusCut+.072*chip);
    wornBevel=-.0011*roundEnd*smoothstep(.71,.94,radiusCut+.053*chip)*
      (1.-smoothstep(.13,.45,fwidth(radiusCut)));
    wornBevel-=.0021*hipWear*hipWear*hipFine;
    vec3 heart=mix(vec3(.71,.703,.675),vec3(.69,.58,.504),core);
    diffuseColor.rgb*=mix(vec3(1.),heart*(1.+.23*chip),roundEnd);
    roughnessFactor=mix(roughnessFactor,.945,roundEnd*(.42+.4*core));
  }else{
    ${Cm}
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
    cut*=1.-.29*rubbed-.09*rim;
    cut*=1.-detail*(.62*nick+.25*flake);
    // The grey coating on square ends flakes to a warmer split face.
    cut=mix(cut,cut*vec3(1.09,.911,.767),flake*(.5+.43*lossEdge));
    roughnessFactor=clamp(roughnessFactor+.09*nick+.095*flake-.042,.61,.985);
    float turn=(1.-smoothstep(.0,.079+.064*foldLoss,min(edge.x,edge.y)))*detail;
    // The open fissure is recessed. Suppress roughness sparkle after
    // the corresponding chip in the colour layer has faded.
    wornBevel=-.0025*turn*turn-.0007*nick*detail;
    roughnessFactor=mix(.867,roughnessFactor,detail);
    diffuseColor.rgb=mix(cut,foldWood,turn*.79);
    roughnessFactor=mix(roughnessFactor,.83+.11*foldLoss,turn);
  }
`,i_=`
  // The narrow bevel and the first part of the projecting rafter are
  // warm exposed timber, with a little grey carried around the cut.
  float along=vEavePart.x;
  ${Cm}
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
  bare*=1.-.24*slope;
  float rub=smoothstep(.24,.88,bevel+.48*loss+.38*pit);
  vec3 ash=vec3(.44,.404,.375)*(.21+.79*smoothstep(.12,.65,vColor.g));
  bare=mix(bare,ash*(1.+.29*pit+.22*scuff),(.77-.26*low)*rub);
  float ribbon=smoothstep(.21,.47,flank+.23*threads+.14*scuff);
  bare*=mix(vec3(1.02,.986,.965),vec3(.89,.86,.825),ribbon);
  // The side mark runs from .97 at the shoulder to 1 at the cut.
  float turn=smoothstep(.971-.012*foldLoss,1.,along)*
    (1.-smoothstep(.016,.068,fwidth(along)));
  wornBevel=-.0025*turn*turn;
  bare=mix(bare,foldWood,.79*turn);
  diffuseColor.rgb=mix(wood,bare,exposed);
  roughnessFactor=clamp(roughnessFactor+exposed*(.065*ribbon-.064*rub),.59,.995);
  roughnessFactor=mix(roughnessFactor,.83+.11*foldLoss,turn);
`;function s_(n){return`
    // Unfold the decorative grain across the upper and lower returns.
    // Their vertical coordinate is constant, so a planar projection would
    // drag one pixel of varnish across the entire thickness of the board.
    float y=vLocalPoint.y;
    int level=y<12.?0:y<18.?1:y<28.?2:y<37.?3:y<44.?4:5;
    const float heights[6]=float[6](${Ws.map(([,e,t])=>(t-.111).toFixed(3)).join(",")});
    float depth=${n?"heights[level]":".063"};
    float bend=vEavePart.y*.125*step(.65,abs(vTimberNormal.y));
    vec2 q=vec2(vLocalPoint.x,vEavePart.x*depth+bend*(2.*vEavePart.x-1.));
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
    float foot=1.-smoothstep(.001,.015,abs(q.y)+.005*rub);
    float head=1.-smoothstep(.001,.012,abs(fromTop)+.003*rub);
    // Keep the scarf plane across the bend. A seed depending on height
    // or a modulo on the width would shear it at steep viewing angles.
    float segment=q.x+.047*(seed.x-vLocalPoint.y)+${n?"1.14":"1.89"}+float(level)*.416;
    float seam=abs(mod(segment+.035*q.y+.0015*nick,2.73)-1.365);
    float width=max(.0001,fwidth(segment+.035*q.y));
    float splice=(1.-smoothstep(.0005,.0026+width*.26,seam))*min(1.,.003/width);
    float worn=smoothstep(.06,.58,rub+foot*.32);
    float face=max(smoothstep(.51,.91,vTimberNormal.z),
        abs(vTimberNormal.y)*(1.-smoothstep(.0,.014+.007*wash,bend)));
    wornBevel=-.0024*visible*face*max(foot*foot,head*head)-.0009*splice*visible;
    float scrape=stain(q*vec2(11.,226.)+seed);
    float scab=smoothstep(.24,.68,rub+.49*scrape);
    float chipped=1.-smoothstep(.001,.008,abs(q.y)+.004*nick+.008*wash);
    float lum=dot(diffuseColor.rgb,vec3(.28,.58,.14));
    ${n?`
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
    const float stations[6]=float[6](${Tm.join(",")});
    float post=vLocalPoint.x/(.41421356*vLocalPoint.z)*stations[level]+(level==0?.5:0.);
    float strike=sin(2.46*floor(post+.5)+.39*seed.x+y*3.12);
    float pitch=.41421356*vLocalPoint.z/stations[level];
    vec2 pin=vec2(pitch*(fract(post+.5)-.5)-.005*strike,q.y-.034-.009*strike);
    float hole=1.-smoothstep(.002,.005+px*.21,length(pin)+.0015*pore);
    float trail=1.-smoothstep(.001,.0023+px*.21,abs(pin.x+.18*pin.y+.002*nick));
    trail*=smoothstep(-.008,.018,pin.y);
    float fixing=face*visible*smoothstep(-.25,.72,strike);
    wood*=1.-fixing*(.69*hole+.42*trail);
    wornBevel-=.0014*fixing*hole;
    wood*=mix(.72,1.,face);
    wood*=1.+face*(.19*chipped-.31*max(0.,foot-chipped));
    `}
    // Paint remains between the joints, exposing straw-coloured fibres
    // along the lip. The two pieces lose their coating independently.
    float washout=clamp(.63*scab+.24*worn+.37*chipped,0.,1.)*face;
    wood*=mix(vec3(1.10,.956,.929),vec3(1.21,1.20,1.055),washout);
    roughnessFactor=clamp(roughnessFactor+.10*washout-.055,.61,.989);
    wood*=1.-.65*splice*visible;
    diffuseColor.rgb=wood;
  `}function Rm(n){if(!n.map||!Em.has(n.name))return;let e=n.onBeforeCompile,t=n.customProgramCacheKey();n.customProgramCacheKey=()=>t+"-edge-"+n.name,n.onBeforeCompile=function(i,s){e.call(this,i,s);let r=`varying vec3 vEavePart;
`;i.vertexShader=`attribute vec3 eavePart;
`+r+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vEavePart=eavePart;`),n.name==="end"&&(i.vertexShader=i.vertexShader.replace("vEavePart=eavePart;",`
        vEavePart=eavePart;
        if(eavePart.z>.5){
          float y=position.y;
          int level=y<12.?0:y<18.?1:y<28.?2:y<37.?3:y<44.?4:5;
          const float steps[6]=float[6](${Tm.join(",")});
          float cutIndex=floor(position.x/(.41421356*position.z)*steps[level]+(level==0?1.:.5));
          vCutOrigin=.4131*cutIndex+1.731*float(level);
          #ifdef USE_INSTANCING
            vCutOrigin+=dot(instanceMatrix[2].xz,vec2(3.62,7.87));
          #endif
        }
      `));let o=n.name==="end"?"float wearCut=sin(vCutOrigin*13.8);"+n_:"if(vEavePart.z>.5){"+s_(n.name==="eave_red37")+"}"+(n.name==="cedar"?"else if(vEavePart.x>.0){"+i_+"}":"");i.fragmentShader=r+i.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      float wornBevel=0.;
      {
        ${o}
      }
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      // A shallow rolled edge in view-space normal only. Evaluate both
      // directional derivatives outside the individual tip/board branches.
      vec3 lipDx=-dFdx(vViewPosition),lipDy=-dFdy(vViewPosition);
      vec3 lipU=cross(lipDy,normal),lipV=cross(normal,lipDx);
      float lipDet=dot(lipDx,lipU);
      vec3 lipSlope=(dFdx(wornBevel)*lipU+dFdy(wornBevel)*lipV)*sign(lipDet)/max(abs(lipDet),1e-10);
      normal=normalize(normal-lipSlope*min(1.,.44/max(.00001,length(lipSlope))));
    `)}}function r_(){let n=[],e=[],t=[],i=[],c=5.845+8.5*Math.asinh(13.554000000000002/(17*Math.sinh(.6299999999999999))),h=62.415-8.5*Math.cosh((.49-c)/8.5),u=Math.sin(Math.PI/8),f=Math.cos(Math.PI/8);for(let g=0;g<=40;g++){let v=.49+10.709999999999999*g/40,m=(v-c)/8.5;for(let w of[-1,1])n.push(u*v,h+8.5*Math.cosh(m),f*v),t.push(u,Math.sinh(m),f),e.push(w);let p=2*g;g&&i.push(p-2,p-1,p,p-1,p+1,p)}let d=new Ht;return d.setAttribute("position",new Vt(n,3)),d.setAttribute("slope",new Vt(t,3)),d.setAttribute("edge",new Vt(e,1)),d.setIndex(i),d}function Pm(n){let e;if(n.traverse(f=>{f.geometry?.userData.chunk==="L6-chains"&&(e=f)}),!e)return()=>{};let t=e.geometry,i=r_(),s={value:1},r=new Jt({color:4339251,transparent:!0,depthWrite:!1,side:rn});r.forceSinglePass=!0,r.onBeforeCompile=f=>{f.uniforms.pixelHeight=s;let d=`varying vec2 vWire;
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
    `)};let o=new $e,a,l,c,h=!0;function u(){e.material=a,e.geometry=l,e.castShadow=c}return(f,d,g)=>{if(!(g||!e.visible||!e.count)){if(e.geometry!==t){let v=o.multiplyMatrices(f.matrixWorldInverse,e.matrixWorld).elements,m=Math.hypot(v[2],v[10]),p=f.isPerspectiveCamera?Math.max(.01,-v[14]-Math.max(62.415*v[6]+.49*m,48.861*v[6]+11.2*m)):1;if(h=.026*.5*d*f.projectionMatrix.elements[5]/p<(h?1.05:.86),!h)return}else h=!0;return s.value=d,a=e.material,l=e.geometry,c=e.castShadow,e.geometry=i,e.material=r,e.castShadow=!1,u}}}var Im=[[18.195,21.102,11.2188504,11.037,2.116,2.081,18.422,20.7,1.45,1.634,2.315,1.015,1.026,.989,.043,.227,.078],[26.973,29.864,10.7601498,10.6585,1.9275,1.899,27.175,29.482,1.454,1.318,1.965,.967,.944,.97,.049,.216,.08],[35.699,38.575,10.2712716,10.2255,1.8905,1.8625,35.916,38.198,1.325,1.28,1.917,.938,.932,.96,.046,.222,.079],[43.55,46.313,9.7425588,9.638,1.8485,1.8245,43.737,45.941,1.146,1.164,1.79,.846,.85,.932,.053,.234,.08]],ua=Math.SQRT2-1,Lm=["post_red61","red_red62","cedar_wood63","timber_wood64","edge_wood65","postlit_red66"],Cu=new WeakSet,Xr=(n,e,t)=>n+(e-n)*t;function o_(n,e,t){return t?n===2?1:n===6?2:0:e&&n===5?4:e&&(n===6||n===7)?15:!e&&n===7?1:0}function Dm(n){let e=[];n.updateMatrixWorld(!0),n.traverse(t=>{if(!t.isMesh||t.material.name!==Lm[4])return;let i=t.geometry;if(i.userData.shortRows||Cu.has(i))return;i.boundingBox||i.computeBoundingBox();let{min:s,max:r}=i.boundingBox;if(s.y<44||r.x<.65)return;let o=r.x>2,a=new Map,l=t.isInstancedMesh,c=t.matrixWorld.clone();for(let u=0;u<(l?t.count:1);u++){l&&(t.getMatrixAt(u,c),c.premultiply(t.matrixWorld));let f=(8+Math.round(Math.atan2(c.elements[8],c.elements[10])*4/Math.PI))%8,d=o_(f,o,r.x<1.18);a.has(d)||a.set(d,[]),a.get(d).push(u)}if(a.size===1&&a.has(0))return;let h=l&&t.instanceMatrix.array.slice();for(let[u,f]of a){let d=u&&a.size>1,g=d?t.clone():t;u&&(g.geometry=i.clone(),g.geometry.userData={...i.userData,shortRows:u},i.userData.sid!=null&&(g.geometry.userData.sid+=1e4+u)),l&&(g.count=f.length,f.forEach((v,m)=>g.instanceMatrix.array.set(h.subarray(v*16,v*16+16),m*16)),g.instanceMatrix.needsUpdate=!0,g.boundingSphere=g.boundingBox=null),d&&e.push([t.parent,g])}});for(let[t,i]of e)t.add(i)}function Um(n,e){let t=typeof e=="number"?e:61+Lm.indexOf(e?.name);if(t<62||t>65||Cu.has(n))return;n.boundingBox||n.computeBoundingBox();let{min:i,max:s}=n.boundingBox,r=Im.findIndex(ye=>i.y>=ye[0]-.01&&s.y<ye[1]);if(r<0)return;Cu.add(n);let[o,a,l,c,h,u,f,d,g,v,m,p,w,M,y,S,A]=Im[r],T=(l+c)*.5,R=(h+u)*.5,_=(T*ua+R)*.5,x=s.x>2.3,P=d-y,O=n.index.array,{position:B,uv:D}=n.attributes,U=[],k=new Uint32Array(B.count),V=new Uint32Array(O.length),N=new Float64Array(B.count),K=new Float64Array(B.count),Z=0;for(let ye=0;ye<O.length;){let I=t===63&&U.length%7<2?60:36,Ue=Z,Me=1/0,ue=-1/0,ge=1/0,Ie=-1/0;for(let be=ye;be<ye+I;be++){let Ne=O[be];if(k[Ne]===ye+1)continue;k[Ne]=ye+1,V[Z++]=Ne;let Be=B.getY(Ne),ze=(Be-o)/(a-o),C=Xr(l,c,ze),b=Xr(h,u,ze),G=B.getX(Ne),ee=Math.abs(G),me=Math.sign(G)*(ee<b?ee*R/b:R+(ee-b)*(T*ua-R)/(C*ua-b));N[Ne]=me,K[Ne]=B.getZ(Ne)-C,Me=Math.min(Me,me),ue=Math.max(ue,me),ge=Math.min(ge,Be),Ie=Math.max(Ie,Be)}U.push({first:Ue,last:Z,offset:ye,size:I,x0:Me,x1:ue,y0:ge,y1:Ie}),ye+=I}let Y=x&&r===2&&(t===62?U[0].x1>-3.7:s.x<(t===63?3.73:t===64?3.66:3.652)),ve=Y?1.275:g,Se=!x&&(t===62?U[1].x0>1.2:s.x>1.18),Ae=x?ve/2:Se?v/2:m/4,Pe=Se?r===3?.095:.105:0,X=Y?.902:x?p:Se?w:M,J=P-S,$=J-X,xe=!x&&!Se?Math.min(.083,Ae*.168):A,pe=Ae-2*xe;function _e(ye,I,Ue,Me,ue){let ge=(Me-o)/(a-o),Ie=Xr(l,c,ge),be=Xr(h,u,ge),Ne=Math.abs(Ue);ye.setXYZ(I,Math.sign(Ue)*(Ne<=R?Ne*be/R:be+(Ne-R)*(Ie*ua-be)/(T*ua-R)),Me,Ie+ue)}if(t===62){let ye=Se?v+Pe:m*.5;for(let Be=0;Be<Z;Be++){let ze=V[Be],C=N[ze],b=B.getY(ze),G=K[ze],ee=Math.abs(C);x&&Math.abs(ee-_)<.88?ee=_+Math.sign(ee-_)*ve/2:!x&&ee<R-.34&&(ee=ye),_e(B,ze,Math.sign(C)*ee,b,G)}let I=x?[-_,_]:[0],{x0:Ue,x1:Me,y0:ue,y1:ge,last:Ie}=U[0],be=new Map;for(let Be=0;Be<Ie;Be++)be.set(V[Be],Be);let Ne=Array.from(O);for(let[Be,ze]of Object.entries(n.attributes)){let C=ze.itemSize,b=new ze.array.constructor(ze.array.length+I.length*Ie*C);b.set(ze.array);let G=new Je(b,C,ze.normalized);for(let[ee,me]of I.entries())for(let se=0;se<Ie;se++){let W=V[se],H=N[W],ne=B.getY(W),fe=K[W],ce=B.count+ee*Ie+se,we=Xr(-1,1,(H-Ue)/(Me-Ue))*(x?ve/2:ye),De=Xr(P,d,(ne-ue)/(ge-ue));if(Be==="position"){_e(G,ce,me+we,De,fe>0?-.014:-.056);continue}let Te=Be==="color"?[75,70,67,255]:Be==="uv"?[(we+.28*fe)/2.58,(De+fe*.44)/1.29]:ze.array.subarray(W*C,(W+1)*C);b.set(Te,ce*C)}n.setAttribute(Be,G)}for(let Be=0;Be<I.length;Be++)for(let ze=0;ze<36;ze++)Ne.push(B.count+Be*Ie+be.get(O[ze]));n.setIndex(Ne)}else{let ye=new Je(new Float32Array(B.count*4),4),I=new Je(new Float32Array(B.count*4),4),Ue=null;for(let Me=0,ue=0;Me<U.length;ue++){let ge=Me+(t===63?7:t===64?3:2),Ie=1,be=1;if(t===65){for(;ge<U.length&&U[ge].y1-U[ge].y0>.67;)ge++,Ie++;for(;ge<U.length&&U[ge].y0>U[Me].y1;)ge++,be++;(Y?15:r===2&&Se&&U.length===54?2:n.userData.shortRows)&1<<ue&&be--}let Ne=U[Me],Be=U[Me+(t===63?1:0)],ze=(Ne.x0+Ne.x1+Be.x0+Be.x1)*.25,C=Math.sign(ze),b=!x&&!Se&&Math.abs(ze)<Ae+.005,G=b?i.z<T-.39?87:23:0,ee=-C*G*Math.PI/180,me=Math.cos(ee),se=Math.sin(ee),W=x?C*_:C*(Pe+Ae),H=W+Math.sign(ze-W)*Ae*.5,ne=b?C*Ae*.5:0,fe=b?C*Ae:H,ce=[[P-.053,P],[J,J+.067],[$-.067,$],[$-.246,$-.177],[f,f+.09]],we=[[J+.065,P-.051],[$-.179,$-.065],[f+.088,$-.244]];for(let De=Me;De<ge;De++){let Te=U[De],F=De-Me,Q=0,L=pe+.002,te=f,de=P,he=!1,ie=0,le=0;if(t===63)F<2?(Q=(F-.5)*(Ae-xe),L=xe,he=!0,ie=1):([te,de]=ce[F-2],ie=2);else if(t===64)[te,de]=we[F],he=F===2,ie=he?4:3;else if(F<2)te=F?J+.001:$-.019,de=te+.018,ie=5;else if(F<=Ie)Q=pe*((F-1)/Ie-.5),L=Math.min(.0254,pe/Ie*.215),te=$-.002,de=J+.002,he=!0,ie=6,le=X/be;else{let ft=F-Ie;if(ft>=be){Ue||(Ue=Array.from(O.subarray(0,Te.offset)));continue}L=pe+.004;let _t=Math.min(.023,X/be*.2);te=$+X*ft/be-_t*.5,de=te+_t,ie=7,le=pe/Ie}if(Ue)for(let ft=Te.offset;ft<Te.offset+Te.size;ft++)Ue.push(O[ft]);let Le=1/0,Ce=-1/0,qe=1/0,Qe=-1/0;for(let ft=Te.first;ft<Te.last;ft++){let _t=V[ft],cn=N[_t],hn=K[_t],vn=me*cn-se*hn,Ft=se*cn+me*hn;N[_t]=vn,K[_t]=Ft,Le=Math.min(Le,vn),Ce=Math.max(Ce,vn),qe=Math.min(qe,Ft),Qe=Math.max(Qe,Ft)}let yt=ie===6?.041:ie===7?.039:Qe-qe,zt=ie===6?.021:ie===7?.02:ie===5?.047:ie===1?.039:ie===2?.04:.009,ai=(F+1)*.381+r*.247+t*.109+Math.abs(W)*1.31+fe*.85+ne*.77;for(let ft=Te.first;ft<Te.last;ft++){let _t=V[ft],cn=N[_t],hn=B.getY(_t),vn=K[_t],Ft=L*(cn-Le)/(Ce-Le),$t=(de-te)*(hn-Te.y0)/(Te.y1-Te.y0),Wn=zt-yt+yt*(vn-qe)/(Qe-qe),Ji=Ft+Q-L/2-ne,po=fe+Ji*me+(Wn+.041)*se,Sn=-.041-Ji*se+(Wn+.041)*me;_e(B,_t,po,te+$t,Sn),ye.setXYZW(_t,Ft,L-Ft,$t,de-te-$t),I.setXYZW(_t,ie,le,d-te-$t,Sn);let tr=he?$t:Ft,jc=he?Ft:$t;D.setXY(_t,ai%1+(tr+.29*Wn)/2.26,ai*5.3%1+(jc+.71*Wn)/1.13)}}Me=ge}Ue&&n.setIndex(Ue),n.setAttribute("joinery",ye),n.setAttribute("member",I)}n.computeVertexNormals(),n.computeTangents(),n.computeBoundingBox(),n.computeBoundingSphere()}var Nm=new WeakSet,a_=[2.135,1.9475,1.8975,1.851];function Cc(n,e){if(e!==60&&e?.name!=="postlit_red60")return Um(n,e);if(Nm.has(n))return;n.boundingBox||n.computeBoundingBox();let{min:t,max:i}=n.boundingBox,s=[19.371,28.171,36.91,44.738].findIndex(a=>t.y<a+.1&&i.y>a-.2);if(s<0)return;Nm.add(n);let r=a_[s],o=n.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a),c=Math.round(l/r)*r,h=l-c;Math.abs(c)>r||(Math.abs(Math.abs(h)-.0695)<1e-4?o.setX(a,c+Math.sign(h)*.095):Math.abs(Math.abs(h)-.05742)<1e-4&&o.setX(a,c+Math.sign(h)*.067))}n.computeBoundingBox(),n.computeBoundingSphere()}var qr=Math.PI/4,km=Math.tan(qr/2),Fm=new WeakSet,Ru=(n,e,t,i)=>[e*Math.sin(n)+t*Math.cos(n),i,e*Math.cos(n)-t*Math.sin(n)],l_=(n,e,t)=>Ru(n,e,-e*km,t);function Om(n,e){let t=typeof e=="number"?e:e?.name,i=t===54||t==="bronze";if(!i&&t!==52&&t!=="iron")return!1;if(Fm.has(n))return!0;n.boundingBox||n.computeBoundingBox();let{min:s,max:r}=n.boundingBox;if(Math.abs(s.y-(i?55.465:54.34))>.01||Math.abs(r.y-56.711)>.01)return!1;Fm.add(n);let o=[],a=[],l=[],c=[],h=[],u=new z,f=new z,d=new z;function g(y,S){let A=o.length/3;u.fromArray(y[2]).sub(f.fromArray(y[0])),f.fromArray(y.at(-1)).sub(d.fromArray(y[1])),u.cross(f).normalize();for(let[T,R,_]of y)o.push(T,R,_),a.push(u.x,u.y,u.z),Math.abs(u.y)>.7?l.push(T,_):l.push(T*u.z-_*u.x,R-54.34),c.push(S,S,S,1);h.push(A,A+1,A+2),y.length===4&&h.push(A,A+2,A+3)}function v(y,S,A){for(let T=0;T<y.length;T++){let R=(T+1)%y.length;g([y[T],y[R],S[R],S[T]],A)}}let m=(y,S,A)=>Array.from({length:8},(T,R)=>l_(y+R*qr,S,A));function p(y,S,A,T){let R=(x,P,O)=>m(y,P,O).map(([B,D,U],k)=>{let V=.007*Math.sin(k*3.4+2.18*x)+.004*Math.cos(k*2.7-1.64*x);return[B,D+(y?1.57:1)*V,U]}),_=m(y,T[0],S);for(let x=0;x<T.length;x++){let P=x===T.length-1,O=S+(A-S)*(x+1)/T.length,B=P?m(y,T[x],O):R(x,T[x],O-.005),D=P?.49:x===0?.59:.83+.065*Math.sin(x*5.07);v(_,B,D),P||(_=R(x,T[x+1],O+.005),v(B,_,.55))}}function w(y,S,A,T,R){for(let _=0;_<8;_++){let x=y+_*qr,P=.24*Math.cos(3*_)+.045,O=(D,U,k=0)=>Ru(x,S+k,S*km*D,U),B=A+T;g([O(-1,B),O(1,B),[0,B,0]],.74);for(let D=0;D<2;D++){let U=D?P:-1,V=(D?1:P)-U,N=V>1?6:4,K=.027+.014*Math.sin(7*_+3*D+y),Z=R*(.51+.45*V),Y;for(let ve=0;ve<=N;ve++){let Se=ve/N,Ae=U+Se*V,Pe=4*Se*(1-Se),X=.016+Z*Pe,J=O(Ae,B-K*X,X),$=O(Ae,A+.031*X,X),xe=[O(Ae,A),$,J,O(Ae,B)];if(Y)for(let pe=0;pe<3;pe++)g([Y[pe],xe[pe],xe[pe+1],Y[pe+1]],[.34,.88,.94][pe]);else g(xe,.48);Y=xe}g(Y.reverse(),.48)}}}function M(){let y;for(let[S,A,T,R]of[[56.25,1.23,0,.52],[56.286,1.045,0,.72],[56.336,.966,.012,.49],[56.535,1.03,.034,.81],[56.635,1.094,.037,.88],[56.711,1.094,.026,.92],[56.711,.97,0,.57]]){let _=Array.from({length:64},(x,P)=>{let O=P*qr/8;return Ru(O,A+T*(1+Math.cos(O*16))*.5,0,S)});y&&v(y,_,R),y=_}}i?(w(0,1.618,55.5,.05,.213),w(qr/2,1.436,56.21,.04,.165)):(p(0,54.34,55.5,[1.345,1.363,1.382,1.401,1.421,1.441,1.464,1.49,1.523,1.566,1.618]),p(qr/2,55.55,56.21,[1.23,1.251,1.278,1.318,1.37,1.436]),M());for(let[y,S]of Object.entries({position:o,normal:a,uv:l,color:c})){let A=n.getAttribute(y);if(!A)continue;let T=new Je(new A.array.constructor(S.length),A.itemSize,A.normalized);if(A.normalized)for(let R=0;R<S.length;R++)T.setComponent(Math.floor(R/A.itemSize),R%A.itemSize,S[R]);else T.array.set(S);n.setAttribute(y,T)}return n.setIndex(h),n.computeBoundingBox(),n.computeBoundingSphere(),!0}function c_(){let n=new Uint8Array(65536),e=17343;for(let i=0;i<n.length;i++)e=Math.imul(1664525,e)+1013904223>>>0,n[i]=e>>>24;let t=new Rn(n,256,256,ms);return t.wrapS=t.wrapT=On,t.magFilter=Rt,t.minFilter=en,t.generateMipmaps=!0,t.needsUpdate=!0,{value:t}}var h_=c_(),Bm=`varying vec3 vLocalPoint;
varying vec3 vTowerPoint;
`;function ht(n){n.uniforms.firingField=h_,n.vertexShader=Bm+n.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vLocalPoint=position;
    // Avoid gl_InstanceID. Visibility compacts the eight rotations on every
    // orbit. Use the actual orientation and omit exploded-view translations.
    vec3 physical=position;
    #ifdef USE_INSTANCING
      physical=mat3(instanceMatrix)*physical;
    #endif
    vTowerPoint=mat3(modelMatrix)*physical;
  `),n.fragmentShader=Bm+`
    uniform sampler2D firingField;
    float stain(vec2 p){return texture2D(firingField,(p+.5)/256.).r-.5;}
    float mottling(vec2 p){
      mat2 shift=mat2(1.68,1.27,-1.27,1.68);
      return stain(p)+.61*stain(shift*p+18.)+.31*stain(shift*shift*p+43.);
    }
  `+n.fragmentShader}function Vm(n){if(n.userData.surface!=="alloy"||(n.metalnessMap=n.roughnessMap=null,n.roughness=.71,n.metalness*=.8,n.name==="black"))return;let e=n.userData.seat==="cover";e&&(n.color.setRGB(.131,.126,.119),n.metalness=.38,n.roughness=.816),n.customProgramCacheKey=()=>e?"spire-rim":"spire-iron",n.onBeforeCompile=t=>{ht(t),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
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
        vec3 oxide=${e?"vec3(.20,.184,.158)":"vec3(.127,.081,.056)"};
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
    `)}}var Yr=new WeakSet,Hm={34:"tile",36:"ridge",39:"cap",40:"cap2"},u_=new Set(Object.values(Hm)),f_=new Set(["stone_rock6","black","ridge"]),d_=[56.75,56.99,57.246,57.52,57.75,57.985,58.234,58.454].map(n=>{let e=(n-56.605)/2.053;return{y:n,dr:.085*16*e*e*(1-e)*(1-e),slope:.085*32*e*(1-e)*(1-2*e)/2.053}});function zm(n,e){if(Yr.has(n))return;n.boundingBox||n.computeBoundingBox();let{min:t,max:i}=n.boundingBox;if(t.y<56.5||t.y>56.7||i.y<58.5)return;Yr.add(n);let{position:s,normal:r}=n.attributes;for(let o=0;o<s.count;o++){let a=s.getY(o);if(a<56.72||a>58.48)continue;let l=d_.find(v=>Math.abs(a-v.y)<.022);if(!l)continue;let c=s.getX(o),h=s.getZ(o),u=Math.hypot(c,h),f=e?Math.round(Math.atan2(h,c)*8/Math.PI)*Math.PI/8:0,d=e?Math.cos(f):c/u,g=e?Math.sin(f):h/u;if(s.setXYZ(o,c+d*l.dr,a,h+g*l.dr),r){let v=d*r.getX(o)+g*r.getZ(o),m=(d*r.getZ(o)-g*r.getX(o))*(e?1:u/(u+l.dr)),p=r.getY(o)-l.slope*v,w=Math.hypot(v,m,p)||1;r.setXYZ(o,(d*v-g*m)/w,p/w,(g*v+d*m)/w)}}n.computeBoundingBox(),n.computeBoundingSphere()}function Pu(n,e){if(Om(n,e))return!0;if(e===52||e?.name==="iron")return zm(n,!1);if(e===54||e?.name==="bronze")return zm(n,!0);let t=typeof e=="number"?Hm[e]:e?.name;if(!u_.has(t)||Yr.has(n)||(n.boundingBox||n.computeBoundingBox(),n.boundingBox.max.y<53.6||n.boundingBox.min.y>53.4))return;Yr.add(n);let{position:i,normal:s,tangent:r}=n.attributes,o=.193/(3.524-1.332),a=t==="cap"||t==="cap2";for(let l=0;l<i.count;l++){let c=3.524-i.getZ(l);if(c<=0||i.getY(l)<52.01||t==="ridge"&&i.getY(l)<53.4)continue;let h=o+(a?.085/(3.524-2.45):0);if(i.setY(l,i.getY(l)-h*c),s){let u=s.getX(l),f=s.getY(l),d=s.getZ(l)-h*f,g=Math.hypot(u,f,d)||1;s.setXYZ(l,u/g,f/g,d/g)}if(r){let u=r.getX(l),f=r.getZ(l),d=r.getY(l)+h*f,g=Math.hypot(u,d,f)||1;r.setXYZ(l,u/g,d/g,f/g)}}n.computeBoundingBox(),n.computeBoundingSphere()}function p_(n,e){let{position:t,color:i,normal:s}=n.attributes;n.boundingBox||n.computeBoundingBox();let{min:r,max:o}=n.boundingBox;if(r.y<53.16||o.y>54.35||o.y<54.17||Yr.has(n))return;Yr.add(n);let a=Math.SQRT1_2;for(let l=0;l<t.count;l++){let c=(t.getX(l)+t.getZ(l))*a,h=t.getY(l),u=(t.getZ(l)-t.getX(l))*a,f=Math.abs(c),d=1;e==="stone_rock6"?(d=h>54.24?.53:h<53.3?.76:1,u>1.1&&f<.23&&(c*=1.32,(Math.abs(s.getX(l)+s.getZ(l))*a>.8||Math.abs(s.getY(l))>.9)&&(d=u>1.29?.215:.052)),u>1.1&&Math.abs(h-54.18)<.005&&(h=54.212),u>1.1&&Math.abs(h-53.57)<.005&&(h=53.478)):e==="ridge"?u>1.28&&f<.35?(u=1.4-.037*(h-53.17)+.009+(u-(h<54.19?1.419:1.4315))*.56,c+=Math.sign(c)*.069,h+=h<53.7?-.114:h>54.25?0:.032,d=Math.abs(s.getX(l)+s.getZ(l))*a>.9?.23:.83):d=.73:(c*=1.32,h+=h<53.7?-.094:.032,d=.25),t.setXYZ(l,(c-u)*a,h,(c+u)*a),i&&i.setXYZ(l,i.getX(l)*d,i.getY(l)*d*.969,i.getZ(l)*d*.917)}return n.computeBoundingBox(),n.computeBoundingSphere(),!0}function Gm(n,e){let t=Pu(n,e),i=f_.has(e.name)&&p_(n,e.name);if(!i&&!t)return e;let s=e.clone();return i?s.userData.seat=e.name==="black"?"closure":"drum":e.name==="iron"?s.userData.seat="corbel":s.userData.seat="cover",s}var jr=[{base:8.012,r:14.9825,rail:.414,n:3,h:.5581,front:.05,cap:1.25224,oxide:.53},{base:12.531,r:11.5375,rail:.352,n:4,h:.555,front:.04,cap:1.60236,oxide:.68},{base:21.272,r:11.037,rail:.427,n:3,h:.56,front:.01,cap:1.52546,oxide:.97},{base:30.034,r:10.6585,rail:.395,n:4,h:.552,front:.045,cap:1.54278,oxide:.81},{base:38.745,r:10.2255,rail:.421,n:3,h:.56,front:.01,cap:1.255,oxide:.69},{base:46.483,r:9.638,rail:.51,n:2,h:.7351,front:.056,cap:1.0677,oxide:.31}],$r=jr[0],Wm=new WeakSet,In=(n,e)=>Math.abs(n-e)<1e-4,Rc=Math.SQRT2-1,m_={timber:26,under:30,mud_mural33:33};function g_(n,{base:e,r:t,rail:i,n:s,h:r}){let o=[],a=1/0,l=-1/0;for(let u=0;u<n.count;u++){let f=n.getZ(u)-t,d=n.getY(u)-e;d<i-1e-4||d>1.7||!In(Math.abs(n.getX(u)),(t+f)*Rc)||(In(f,-.107)||In(f,.077)?(a=Math.min(a,d),l=Math.max(l,d),o.push(u)):(In(f,-.093)||In(f,.051))&&o.push(u))}if(!In(a,i))return!1;let c=(l+.035-i)/s,h=r-i;for(let u of o){let f=n.getY(u),d=Math.round((f-e-i)/c);n.setY(u,f+h*(1-d/s))}return!0}function v_(n,{base:e,r:t,h:i}){let s=t*Rc,r=1.8245,o=.666,a=[[-s,-s+o],[-r-.659,-r+.659],[-.563,.563],[r-.659,r+.659],[s-o,s]],l=n.attributes.position.count,c=Array.from(n.index.array),h=a.flatMap(([u,f],d)=>{let g=l+4*d;c.push(g,g+1,g+2,g,g+2,g+3);let v=d===0||d===4?.598:.608;return[[u,v],[f,v],[f,i+.003],[u,i+.003]]});for(let[u,f]of Object.entries(n.attributes)){let d=f.itemSize,g=new f.array.constructor((l+h.length)*d);if(f.isInterleavedBufferAttribute)for(let m=0;m<l;m++){let p=m*f.data.stride+f.offset;g.set(f.array.subarray(p,p+d),m*d)}else g.set(f.array);let v=new Je(g,d,f.normalized);h.forEach(([m,p],w)=>{let M=l+w;u==="position"&&v.setXYZ(M,m,e+p,t+.066),u==="normal"&&v.setXYZ(M,0,0,1),u==="tangent"&&v.setXYZW(M,1,0,0,-1),u==="uv"&&v.setXY(M,m/2.26+.04,-(e+p)/1.13+.57),u==="color"&&v.setXYZW(M,.176,.137,.117,1)}),n.setAttribute(u,v)}n.setIndex(c)}function Pc(n,e){let t=typeof e=="number"?e:m_[e?.name];if(t!==26&&t!==30&&t!==33||Wm.has(n))return;Wm.add(n),n.boundingBox||n.computeBoundingBox();let{min:i,max:s}=n.boundingBox;if(s.x-i.x<7)return;let r=n.attributes.position,o=!1;for(let a of jr){let{base:l,r:c,h,front:u}=a;if(!(i.y>l+.8||s.y<l||i.z>c+.08||s.z<c-.1)){if(t===26)g_(r,a)&&(a===jr[5]&&v_(n,a),o=!0);else if(t===30){let f=l+(a===jr[5]?.785:.54);for(let d=0;d<r.count;d++){let g=r.getZ(d)-c;In(r.getY(d),f)&&(In(g,-.206)||In(g,-.09))&&In(Math.abs(r.getX(d)),(c+g)*Rc)&&(r.setY(d,l+h-.001),o=!0)}}else if(In(i.y,l-.004)&&In(s.z,c-.088)){for(let f=0;f<r.count;f++)r.getY(f)>l&&r.setY(f,l+h+.004),In(r.getZ(f),c-.088)&&(r.setZ(f,c+u),r.setX(f,Math.sign(r.getX(f))*(c+u)*Rc));o=!0}}}o&&(n.computeBoundingBox(),n.computeBoundingSphere())}var Xm=new WeakSet,qm={31:"timber_wood31",32:"cedar_wood32",133:"puzuoUnder"},x_=new Set(Object.values(qm)),xi=Math.cos(Math.PI/8),yi=Math.sin(Math.PI/8),fa=6.205955,da=14.9825,Dt=(n,e)=>Math.abs(n-e)<.001;function y_(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),s=new Map,r=new Map;function o(a){for(;a!==i[a];)a=i[a]=i[i[a]];return a}for(let a=0;a<e.count;a++){let l=Math.round(e.getX(a)*1e4)+131072*(Math.round(e.getY(a)*1e4)+131072*Math.round(e.getZ(a)*1e4));i[a]=s.get(l)??a,s.set(l,a)}for(let a=0;a<t.length;a+=3){let l=o(t[a]);i[o(t[a+1])]=l,i[o(t[a+2])]=l}for(let a=0;a<e.count;a++){let l=o(a);r.has(l)||r.set(l,{ids:[],lo:1/0,hi:-1/0,u:0});let c=r.get(l);c.ids.push(a),c.lo=Math.min(c.lo,e.getY(a)),c.hi=Math.max(c.hi,e.getY(a)),c.u+=xi*(e.getX(a)-fa)-yi*(e.getZ(a)-da)}return r.values()}function Iu(n,e,t,i,s,r){let o=Math.hypot(e,t),a=Math.hypot(s,r)/o,l=e/o,c=t/o,h=s/o,u=r/o,f=h*l+u*c/a,d=h*c-u*l/a,g=u*l-h*c/a,v=u*c+h*l/a;return[f,d,g,v,-d*n,i-v*n]}var __=Iu(.583,.695,-.345,.193,.96,.082),b_=Iu(1.031,1.158,-.575,-.121,1.16,.121),w_=Iu(1.031,1.518,-.721,.083,1.47,.17),M_=[1,0,-.377,1,0,0],Ym=[1,0,0,1,0,-.38],jm=[1,0,0,1,0,-.097],S_=[1,0,-.104,1,0,-.058],T_=[1,0,-.192,1,0,0],$m=[2.08,.98,-.32,.68,.704-2.08*.6025-.98*.284,.139+.32*.6025-.68*.284,.72];function Zm({position:n,normal:e,tangent:t},i,s,[r,o,a,l,c,h,u=1]){let f=s*(xi*(n.getX(i)-fa)-yi*(n.getZ(i)-da)),d=yi*(n.getX(i)-fa)+xi*(n.getZ(i)-da),g=s*(r*f+o*d+c),v=a*f+l*d+h;n.setXYZ(i,fa+xi*g+yi*v,8.493+(n.getY(i)-8.493)*u,da-yi*g+xi*v);function m(p,w,M,y,S,A){let T=s*(xi*p.getX(i)-yi*p.getZ(i)),R=yi*p.getX(i)+xi*p.getZ(i),_=s*(w*T+M*R),x=y*T+S*R,P=A*p.getY(i),O=Math.hypot(_,P,x)||1;p.setXYZ(i,(xi*_+yi*x)/O,P/O,(xi*x-yi*_)/O)}e&&m(e,l,-a,-o,r,(r*l-o*a)/u),t&&m(t,r,o,a,l,u)}function A_(n,e){for(let{ids:t,lo:i,hi:s,u:r}of y_(n)){let o;if(e?(Dt(i,8.235)&&Dt(s,8.495)&&Math.abs(r/t.length)>.2&&(o=T_),Dt(i,8.714)&&Dt(s,8.961)&&(o=w_),Dt(i,8.798)&&Dt(s,9.058)&&(o=M_),Dt(i,9.057)&&Dt(s,9.386)&&(o=S_)):(Dt(i,8.239)&&Dt(s,8.494)&&(o=__),Dt(i,8.708)&&Dt(s,8.963)&&(o=b_),(Dt(i,8.493)||Dt(i,8.794))&&(o=$m),(Dt(i,9.056)||Dt(i,9.357))&&(o=Ym),(Dt(i,8.959)||Dt(i,9.066))&&Math.abs(r/t.length)>1.2&&(o=jm)),o)for(let a of t)Zm(n.attributes,a,Math.sign(r),o)}}function Ic(n,e){let t=typeof e=="number"?qm[e]:e?.name;if(!x_.has(t)||Xm.has(n))return;Xm.add(n),n.boundingBox||n.computeBoundingBox();let{min:i,max:s}=n.boundingBox,r=n.attributes.position;if(!(s.z<14.7||i.y>8.43||i.y<8)){if(t==="puzuoUnder")for(let o=0;o<r.count;o++){let a=xi*(r.getX(o)-fa)-yi*(r.getZ(o)-da),l=Math.abs(a),c=r.getY(o),h=Dt(c,8.493)&&l>.46&&l<.74?$m:Dt(c,8.959)&&l>1.28&&l<1.57?jm:Dt(c,9.056)&&l>.93&&l<1.2?Ym:null;h&&Zm(n.attributes,o,Math.sign(a),h)}else if(i.x>4&&i.z>14.1&&s.y<9.7)A_(n,t==="cedar_wood32");else if(t==="timber_wood31"&&Dt(i.y,8.012)&&i.z>14.7)for(let o=0;o<r.count;o++)Math.abs(r.getZ(o)-15.068)<2e-4&&r.getY(o)<8.84&&r.setZ(o,15.095);else return;n.computeBoundingBox(),n.computeBoundingSphere()}}var Lu={value:0},Du={value:0};function E_(n){let e=[],t=[];for(let[r,o,a]of[[18.36,20.77,10.72],[27.12,29.55,10.34],[35.86,38.26,9.9],[43.68,46.01,9.28]]){let l=e.length/3;for(let c=0;c<8;c++){let h=(c-.5)*Math.PI/4,u=a*Math.sin(h)/Math.cos(Math.PI/8),f=a*Math.cos(h)/Math.cos(Math.PI/8);e.push(u,r,f,u,o,f);let d=l+2*c,g=l+2*((c+1)%8);t.push(d,g,g+1,d,g+1,d+1)}}let i=new Ht;i.setAttribute("position",new Vt(e,3)),i.setIndex(t);let s=new Lt(i,new Jt({color:1774609,side:Qt,transparent:!0,depthWrite:!1}));return s.visible=!1,n.add(s),s}function Km(n){let e=n&&E_(n),t=new Map,i=-1;function s(o){if(t.has(o))return;let a=/^(坐像|双耳|莲座)/.test(o.name);if(!a&&!/^photo_(inside_|inner_|gate_)/.test(o.name))return;let l=/^photo_(gate_|inside_passage|inner_return)/.test(o.name);t.set(o,{original:o.color.clone(),gain:l?.23:a?.053:.09}),i=-1}function r(o,a,l,c=!1){let h=o.position,u=Math.hypot(h.x,h.z),f=a?0:Bt.smoothstep(u,11,22);if(e&&(e.visible=!a&&!c&&u>10,e.material.opacity=.935*Bt.smoothstep(u,10,13)),Du.value=l?1:0,Lu.value=f,f!==i){i=f;for(let[d,{original:g,gain:v}]of t)d.color.copy(g).multiplyScalar(Bt.lerp(1,v,f))}}return{register:s,expose:r}}var Jm=[[12.696,18.906,18.569,19.541,16,17],[12.306,16.352,16.022,17.013,10,11],[11.779,15.566,15.224,16.183,9,10],[11.233,14.668,14.324,15.218,9,9],[10.642,13.495,13.214,14.348,7,7],[1.442,12.401,12.407,13.623,27,31]];function Qm(n){return n.map((e,t)=>(t===Qi.length-1?"":`vLocalPoint.y<${Qi[t].below}.?`)+e).join(":")}var e0=`
  vec4 alongHip=${Qm(Jm.map(([n,e,t,i])=>`vec4(${n},${e},${t},${i})`))};
  float radial=dot(vec2(abs(vLocalPoint.x),vLocalPoint.z),vec2(.38268343,.92387953));
  float acrossHip=abs(dot(vec2(abs(vLocalPoint.x),vLocalPoint.z),vec2(.92387953,-.38268343)));
`,t0=`
  ${e0}
  vec2 pieces=${Qm(Jm.map(([,,,,n,e])=>`vec2(${n}.,${e}.)`))};
  float count=crownTile?pieces.y:pieces.x;
  float unit=(radial-alongHip.x)*count/((crownTile?alongHip.z:alongHip.y)-alongHip.x);
  // The nose lies at an integer station on a separate atlas island.
  // Assign it to the preceding piece. Do not add another line of joints.
  float piece=clamp(floor(unit-.002),0.,count-1.);
  float visiblePiece=1.-smoothstep(.13,.65,fwidth(unit));
  vec2 azimuth=vec2(dot(vLocalPoint.xz,vTowerPoint.xz),
     dot(vec2(vLocalPoint.z,-vLocalPoint.x),vTowerPoint.xz))/dot(vLocalPoint.xz,vLocalPoint.xz);
  float sideId=floor(dot(azimuth,vec2(41.,107.))+.5);
  float hipSeed=sideId+floor(alongHip.x*50.)+(crownTile?19.:0.);
  float hipFire=textureLod(firingField,(vec2(piece*17.,hipSeed)+.5)/256.,0.).r-.5;
`,Wi=`
  vec2 rockUV=vTowerPoint.xz+vTowerPoint.y*vec2(.37,-.49);
  float mineral=stain(rockUV*2.45);
  float chips=stain(rockUV*33.);
  float pores=stain((vTowerPoint.zx+vTowerPoint.y*vec2(.21,-.31))*131.);
  float salt=smoothstep(.062,.45,mineral+.54*chips+.31*pores);
  float stainEdge=smoothstep(.045,.46,-mineral+.53*chips-.25*pores);
`,Lc=`
  ${e0}
  // The lime fillet tapers almost to a point under the corner end cap.
  float tip=clamp((radial-alongHip.y-.004)/(alongHip.w-alongHip.y-.004),0.,1.);
  float width=.213*(1.-.40*tip-.41*pow(tip,9.));
  float bedGap=acrossHip-width+.084*mineral+.041*chips+.016*pores;
  float toHip=1.-smoothstep(-.048,.194,bedGap);
  float wetJoint=(1.-smoothstep(.008,.092,abs(bedGap-.022)))*(.34+.66*stainEdge);
`,n0=`
  bool cover=tileCover;
  float lane=vMapUv.x*5.;
  float acrossLane=fract(lane)-.5;
  float edgeBlend=smoothstep(.396,.50,abs(acrossLane));
  float focused=1.-smoothstep(.16,.58,fwidth(vMapUv.y*7.)+.43*fwidth(lane));
  float column=floor(vFiredBay.x+(cover?.5:0.));
  vec2 kilnKey=vec2(column*13.+vFiredBay.y*3.,vFiredBay.y*19.+(cover?73.:0.));
  float laneDrift=textureLod(firingField,(kilnKey+.5)/256.,0.).r-.5;
  float spacing=textureLod(firingField,(kilnKey+vec2(.5,vMapUv.y*4.9+39.))/256.,0.).r-.5;
  float shift=(cover?.19:.44)*laneDrift+(cover?.22:.30)*spacing;
  vec2 firedUV=vMapUv;
  firedUV.y+=shift*(cover?1.:1.-edgeBlend)*(1.-.3*toHip)/7.;
  #define vMapUv firedUV
  #define vNormalMapUv firedUV
  #define vRoughnessMapUv firedUV
  #define vMetalnessMapUv firedUV
`;var Xi;function C_(){if(Xi)return Xi;let n=384,e=96,t=document.createElement("canvas");t.width=n,t.height=e;let i=t.getContext("2d",{willReadFrequently:!0});i.translate(n/2,0),i.lineCap="round";function s(l,c,h){let u=new Path2D(l);i.fillStyle=i.strokeStyle="rgb("+c+","+c+","+c+")",h?(i.lineWidth=h,i.stroke(u)):i.fill(u)}s("M-192 10H192 M-192 88H192",225,12),s("M-192 2H192 M-192 94H192",135,5),s("M-181 20Q0 16 181 20",126,3);for(let l=0;l<2;l++)i.save(),l&&(i.scale(-1,1),i.translate(0,-1)),s("M10 56C42 47 59 60 82 50S120 38 134 47",184,5),s("M31 53Q28 36 17 27Q39 25 43 49Q41 53 31 53 M46 50Q42 38 46 26Q59 43 73 49Q55 55 46 50",215),s("M60 25Q86 22 95 38Q93 47 76 44Q64 42 60 25 M96 36Q102 21 124 24Q116 38 96 36",203),s("M23 66Q39 48 62 58Q56 77 29 77Q34 72 23 66 M66 62C84 48 94 58 108 56Q91 80 65 72Z",216),s("M101 48Q131 34 144 59Q124 69 101 48",181),s("M34 71L49 61 M73 67L93 60 M68 29L86 40 M28 32L37 47 M112 48L125 52",80,2.9),i.restore();for(let l=0;l<7;l++)i.save(),i.translate(0,52),i.rotate(2*Math.PI*l/7+.09),s("M-3 -4Q-15 -20 0 -28Q14 -21 4 -4Z",230),s("M0 -9L1 -19",145,2.5),i.restore();s("M-7 52A7 7 0 1 0 7 52A7 7 0 1 0 -7 52",255);let r=i.getImageData(0,0,n,e).data,o=new Float32Array(n*e),a=new Float32Array(n*e);for(let l=0;l<o.length;l++)o[l]=r[4*l]*r[4*l+3]/65025;for(let l of[1,n,1,n]){for(let c=2*l;c<o.length-2*l;c++)a[c]=(o[c-l*2]+o[c+l*2]+3*(o[c-l]+o[c+l])+4*o[c])/12;[o,a]=[a,o]}for(let l=0;l<o.length;l++)r[l*4]=128+254*((o[l-1]||0)-(o[l+1]||0)),r[l*4+1]=128+254*((o[l-n]||0)-(o[l+n]||0)),r[l*4+2]=255*o[l],r[l*4+3]=255;return Xi=new Rn(new Uint8Array(r.buffer),n,e),Xi.magFilter=Rt,Xi.minFilter=en,Xi.generateMipmaps=!0,Xi.anisotropy=4,Xi.needsUpdate=!0,Xi}function i0(n){n.uniforms.earthenDie={value:C_()};let e=`varying vec3 vDrip;
`;n.vertexShader=`attribute vec3 dripFace;
`+e+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vDrip=dripFace;`),n.fragmentShader=`uniform sampler2D earthenDie;
`+e+n.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      // The two flower rims and centre share a mip footprint, even on
      // a shallow view of the yawed last two drips beside the hip.
      vec2 dieDx=dFdx(vDrip.xy),dieDy=dFdy(vDrip.xy);
      if(vDrip.z>.01){
        // The separated side of a tile is always a full UV chart.
        vec2 field=vLocalPoint.xy*vec2(69.,98.)+turn;
        float scuff=stain(field)+.65*stain(field*2.41);
        vec2 coords=vDrip.xy+vec2(.004*scuff,.019*fleck);
        float side=1.-smoothstep(.337,.49,abs(coords.x-.5));
        float rim=smoothstep(.27,.42,abs(coords.y-.5));
        float strength=mix(vDrip.z,.60+.40*vDrip.z,rim);
        // Measure minification before displacing the stamp. The tiny random
        // jitter must not make the relief pop along triangle diagonals.
        float relief=side*strength*(1.-smoothstep(.065,.28,
          max(fwidth(vDrip.y),4.*fwidth(vDrip.x))));
        float topRoll=1.-smoothstep(.0,.123,vDrip.y);
        float bottomRoll=smoothstep(.881,1.,vDrip.y);
        float bevel=max(topRoll,bottomRoll);
        relief*=1.-bevel;
        relief*=clamp(.97+.44*scuff+.16*wash,.28,1.);
        vec3 stamp=textureGrad(earthenDie,coords,dieDx,dieDy).rgb;
        // The die fades into untooled clay where the side enters a
        // collar. Let its fine recesses survive where the flowers resolve.
        float depth=relief*stampFocus;
        roughnessFactor=clamp(roughnessFactor+depth*(.052-.113*stamp.b),.70,.985);
        vec2 slopes=(stamp.rg-vec2(128./255.))*1.92;
        #if defined(USE_NORMALMAP_TANGENTSPACE)
          // The stamped strip has an uneven number of vertices along the
          // two edges. Re-orthogonalise each tangent frame at the sample.
          vec3 alongDie=normalize(tbn[0]-normal*dot(normal,tbn[0]));
          vec3 downDie=cross(normal,alongDie);
          downDie*=sign(dot(tbn[1],downDie));
          normal=normalize(normal+depth*(slopes.x*alongDie+slopes.y*downDie)
            +downDie*(.31*bottomRoll-.39*topRoll));
        #endif
        // Lime caught on the high spots, darker shallow recesses.
        diffuseColor.rgb*=1.+(1.-bevel)*(.17*side+.12*scuff)+depth*(.85*stamp.b-.32);
      }
    `)}var ti={ordinaryPerFace:[49,42,40,38,36,31],diameterMm:[166,164,163,165,162,172],cornerDiameterMm:[176,172,174,165,164,173],shoulders:{NW:[[0,0,0,0],[0,0,0,0],[-6,-14,-21,-31],[-28,-68,46,64],[-70,-94,33,48],[-80,-113,42,84]],NE:[[-12,-54,-32,-78],[-6,-42,-28,-58],[-49,-95,-30,-86],[-47,-59,-12,-47],[-33,-63,-20,-60],[-6,-30,0,-32]],SW:[[0,0,0,0],[9,-31,22,-21],[-6,-14,-21,-31],[4,-37,32,-7],[-33,-63,-20,-60],[43,1,44,3]],SE:[[-25,-33,19,-3],[-6,-42,-28,-58],[-4,-38,-5,-36],[-47,-59,-12,-47],[15,-17,-60,-90],[-6,-30,0,-32]],E:[[-25,-33,19,-3],[9,-31,22,-21],[-62,-85,-30,-44],[4,-37,32,-7],[7,-15,13,-35],[-6,-30,0,-32]],W:[[1,-21,-41,-71],[9,-31,22,-21],[-6,-14,-21,-31],[-28,-68,46,64],[7,-15,13,-35],[-6,-30,0,-32]],S:[[0,0,0,0],[-6,-42,-28,-58],[10,-23,-61,-94],[0,-35,-10,-14],[7,-15,13,-35],[-6,-30,0,-32]],N:[[-25,-33,19,-3],[-6,-42,-28,-58],[-6,-56,-68,-75],[-47,-59,-12,-47],[15,-17,-60,-90],[-6,-30,0,-32]]},eaveRadiusMm:[17785,15475,14590,13775,12995,12340],recess:{sector:"NW",level:4,ordinal:9},westPorchShiftMm:[[0,0],[2,0],[6,-52],[11,-96],[16,-42],[19,29],[24,231],[27,280],[31,274],[40,148],[46,0],[48,0]]};var{ordinaryPerFace:P_,diameterMm:I_,cornerDiameterMm:L_,shoulders:D_}=ti,U_=["S","SE","E","NE","N","NW","W","SW"],N_=U_.flatMap(n=>Array.from({length:6},(e,t)=>{let i=D_[n]?.[t];return i?"vec4("+i.map(s=>s.toFixed(1)).join(",")+")":"vec4(0.)"})).join(","),s0=ti.westPorchShiftMm,F_=s0.slice(1).map(([n,e],t)=>{let[i,s]=s0[t];return e===s?"":`correction+=${((e-s)*.001).toFixed(3)}*clamp((station-(${i}.0*pitch+${(s*.001).toFixed(3)}))/(${n-i}.0*pitch+${((e-s)*.001).toFixed(3)}),0.,1.);`}).join(`
`).replaceAll("+-","-"),r0=n=>n.map(e=>(e*5e-4).toFixed(5)).join(","),Uu=`
  const int ordinary[6]=int[6](${P_.join(",")});
  int eaveLevel(float h){
    return h<12.?0:h<18.?1:h<28.?2:h<37.?3:h<44.?4:5;
  }
  int eaveSide(vec3 p,vec2 tower){
    vec2 rot=vec2(dot(p.xz,tower),dot(vec2(p.z,-p.x),tower))/dot(p.xz,p.xz);
    return abs(rot.y)<.38?(rot.x>0.?0:4):
      abs(rot.x)<.38?(rot.y>0.?2:6):
      rot.y>0.?(rot.x>0.?1:3):(rot.x>0.?7:5);
  }
  float tileBay(float x,int level,int side,float pitch){
    float count=float(ordinary[level]+1);
    float grid=x/pitch;
    float along=max(.5*count-1.-abs(grid),0.);
    const vec4 shift[48]=vec4[48](${N_});
    vec4 d=shift[side*6+level];
    vec2 offsets=x<0.?d.xy:d.zw;
    float shoulder=mix(offsets.x,offsets.y,min(along,1.));
    shoulder-=.21*(offsets.x-offsets.y)*smoothstep(1.,2.,along);
    float offset=shoulder*(1.-smoothstep(1.,7.5,along));
    float bay=grid+sign(grid)*offset*.001/pitch+.5*mod(count,2.);
    if(side==6 && level==0) {
      float station=x+.5*(count-2.)*pitch,correction=0.;
      ${F_}
      bay-=correction/pitch;
    }
    return bay;
  }
`,Nu=Uu+`
  float dripContact(vec3 p,vec2 tower,float frontOffset){
    int side=eaveSide(p,tower);
    int level=eaveLevel(p.y);
    float count=float(ordinary[level]+1);
    float pitch=.82842712*(p.z-frontOffset)/count;
    float bay=tileBay(p.x,level,side,pitch);
    float fade=1.-smoothstep(.16,.54,fwidth(bay));
    float gap=abs(fract(bay+.5)-.5);
    return fade*(smoothstep(.18,.45,gap)-.28);
  }
`;function o0(n){if(!n.map||!n.vertexColors)return;let e=["trim","cap2_ceramic42","eave","cap_ceramic41"].indexOf(n.name);e<0||(n.customProgramCacheKey=()=>"ceramic-lip"+(e===1?"-drip":""),n.onBeforeCompile=t=>{ht(t),t.uniforms.lipPart={value:e};let i=`varying vec2 vLipSection;
varying vec3 vLipAxis;
`;t.vertexShader=i+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      // Sleeve normals have a constant draught along the axis. Classify
      // at vertices, so interpolated return normals cannot draw a streak.
      vLipSection=vec2(normal.z,1.-smoothstep(.008,.021,abs(normal.z+.102)));
      vec3 lipAxis=vec3(0.,0.,1.);
      #ifdef USE_INSTANCING
        lipAxis=mat3(instanceMatrix)*lipAxis;
      #endif
      vLipAxis=normalize(normalMatrix*lipAxis);
    `),t.fragmentShader=i+Nu+`uniform int lipPart;
`+t.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 section=vLocalPoint.xy;
      float vFacing=vLipSection.x;
      vec2 turn=vTowerPoint.xz*.46;
      vec2 sampleAt=section*vec2(2.7,4.8)+turn;
      float wash=stain(sampleAt)+.45*stain(sampleAt*4.1);
      ${Wi}
      float fleck=pores;
      float chalking=smoothstep(-.14,.38,.61*wash+fleck);
      float tooth=.035*chalking+.045*wash;
      float dieEdge=0.;
      float sleeve=0.;
      // A millimetre-scale incised circle needs considerably more pixels
      // than the face itself. Use physical derivatives across the seams.
      float spanMm=1000.*length(fwidth(vLocalPoint));
      float dieFocus=1.-smoothstep(3.,14.,spanMm);
      float stampFocus=1.-smoothstep(9.,37.,spanMm);
      float shallow=0.;
      if(lipPart==0){
        // Recover the stamp centre in each quadrant of the 2x2 atlas.
        const float rowR[6]=float[6](${r0(I_)});
        const float hipR[6]=float[6](${r0(L_)});
        int level=eaveLevel(section.y);
        // The worn facing is in the space between the four regular seals.
        bool inset=length(vMapUv-.5)<.108;
        bool hip=!inset && vMapUv.x<.5 && vMapUv.y>.5;
        float r=hip?hipR[level]:rowR[level];
        vec2 disc=inset?(vMapUv-.5)/.09375:(fract(vMapUv*2.)-.5)/.46;
        float radius=length(disc);
        dieEdge=smoothstep(.887,.999,radius+.012*fleck);
        vec2 centre=section-disc*vec2(1.,-1.)*r;
        float firing=mix(stain(centre*vec2(4.93,1.5)+turn),wash*.5,dieEdge);
        float rim=smoothstep(.76,1.,radius+.094*fleck+.07*wash);
        float groove=dieFocus*(1.-smoothstep(.01,.061,abs(radius-.617)));
        // Raise the worn inner lip of the recessed ring. Its two flanks
        // have opposite slopes and the same footprint as the colour cut.
        shallow=(radius-.617)*groove;
        float stainLine=smoothstep(.19,.81,disc.y+.28*wash);
        // Most faces retain the dark grey clay of the die recess. The
        // occasional cream fleck on the rim is material lost from the bed.
        float slate=smoothstep(.12,.47,-firing-.25*wash);
        diffuseColor.rgb*=vec3(1.025,1.088,1.11)*(1.+.47*firing+.19*wash);
        diffuseColor.rgb*=1.+.13*rim-.155*groove-.16*stainLine+.09*fleck;
        diffuseColor.rgb*=mix(vec3(1.),vec3(.82,.965,.96),slate);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.521,.45),
                              rim*chalking*(hip?.46:.31)*(1.-.6*dieEdge));
        tooth+=.06*groove+.043*stainLine-.06*rim+.083*dieEdge;
      }else if(lipPart==1){
        ${e===1?`
        // Stamp coordinates are absent on the cylinder collar and the
        // folded return. Register the bleached lip in the same chart
        // as the flower on each drip, independently of vertex lighting.
        float stamped=step(.001,vDrip.z);
        // The stamp has a separate island from the trough and return.
        // Fall back to their shared clay on both sides of each fold.
        float faceLip=stamped*smoothstep(0.,.145,min(vDrip.y,1.-vDrip.y));
        sleeve=(1.-stamped)*vLipSection.y;
        float folded=stamped*smoothstep(.42,.98,vDrip.y+.17*fleck);
        float residue=smoothstep(-.20,.25,wash+.18*fleck);
        // The trough disappears behind both collars. Recess the last
        // few cm of the relief, independent of the two mesh resolutions.
        float socket=stamped*smoothstep(.275,.483,abs(vDrip.x-.5));
        diffuseColor.rgb*=1.-.21*socket*faceLip*stampFocus;
        tooth+=.054*socket*faceLip;
        diffuseColor.rgb*=mix(vec3(.99,1.03,1.075),vec3(1.145,1.16,1.14),faceLip)
                          *(1.+.26*wash+.11*fleck);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.45,.39),faceLip*folded*residue*.39);
        tooth+=faceLip*(.056*folded-.025);
        `:""}
      }else if(lipPart==3){
        // Unglazed clay at the back of the circular end and below the drip.
        diffuseColor.rgb*=vec3(.926,.955,.948)*(1.+.315*wash+.13*fleck);
        tooth+=.073;
      }else{
        vec3 closure=vec3(.48,.41,.38)*(1.+.22*wash-.31*dripContact(vLocalPoint,vTowerPoint.xz,0.));
        diffuseColor.rgb*=mix(vec3(1.),closure,smoothstep(.64,.956,vFacing));
      }
      // An unglazed clay band runs around both the face and its sleeve.
      // Use the same physical field through their unrelated UV charts.
      float wrapClay=max(.56*dieEdge,.33*sleeve);
      // Carry the run-off onto the scalloped return and the edge of the
      // disc, leaving the stamped flower and centre relief legible.
      float outerLip=lipPart==0?.10+.63*dieEdge:.38+.32*sleeve;
      diffuseColor.rgb*=1.+outerLip*(.21*chips-.29*stainEdge);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.475,.38),outerLip*salt*.42);
      tooth+=outerLip*(.078*salt-.033*stainEdge);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.338,.342,.329)*(1.+.28*wash+.19*fleck),wrapClay);
    `).replace("#include <color_fragment>",`
      vec3 bareClay=diffuseColor.rgb;
      #include <color_fragment>
      ${e===1?`
      // Across an irregular apron, the long diagonal can jump straight
      // from a bright top corner to the occluded base of the next scallop.
      // Hold the two joining edges fixed and ease only the intervening face.
      float bowl=clamp(4.*vDrip.y*(1.-vDrip.y),0.,1.);
      float cheeks=smoothstep(.20,.50,abs(vDrip.x-.50));
      float bedShade=mix(.85,.53,vDrip.y)*(1.-.24*cheeks);
      diffuseColor.rgb=mix(diffuseColor.rgb,bedShade*bareClay,.61*bowl);
      `:""}
    `).replace("#include <normal_fragment_maps>",`
      // The die fan's perimeter normals incline slightly inwards. Reverse
      // that lean in the last few millimetres to roll into the collar.
      vec3 radiusDir=vLipAxis*dot(vLipAxis,normal)-normal;
      #include <normal_fragment_maps>
      // The sleeve has a back-facing draught. The exposed throat is
      // worn nearly flush and catches less of the stamped map's relief.
      normal=mix(normal,nonPerturbedNormal,.32*sleeve+.46*(1.-stampFocus)*dieEdge);
      normal=normalize(normal+radiusDir*((3.9*dieEdge+101.*shallow)*smoothstep(.98,.995,vFacing))
                      +vLipAxis*(.115*sleeve*faceDirection));
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+tooth,.71,.98);
    `),e===1&&i0(t)})}var Fu=[[8.5,7.1,11.97,11.15,18.55],[7.84,11.75,16.1,10.11,16.26],[6.75,16.29,18.65,10.06,13.48],[7.5,20.38,24.78,9.62,15.53],[6.64,25.1,27.42,9.55,13.05],[7.1,29.1,33.2,9.27,14.59],[6.3,33.84,36.2,9.03,12.47],[6.78,37.83,41.55,8.87,13.8],[5.8,41.96,44.05,8.5,11.55],[6.33,45.6,49.84,8.31,13.06]];var ku=144,Ou=40,Bu=56;function c0(n,e,t,i){let s=new Sr(n,e,t,i);return s.format=ms,s.minFilter=s.magFilter=Rt,s.needsUpdate=!0,s}var h0={value:0};function u0(n){h0.value=n}var zu={value:c0(new Uint8Array([117]),1,1,1)};async function f0(n){try{let e=await n("assets/timber-light.bin.gz?v=shelter35");if(e.byteLength!==ku*Ou*Bu*10)throw Error("Invalid light volume");let t=zu.value;zu.value=c0(new Uint8Array(e),ku,Ou*5,Bu*2),t.dispose()}catch{}}var O_=Fu.map(([n,e,t,i,s],r)=>`if(p.y>=${e.toFixed(3)} && p.y<=${t.toFixed(3)}) {
    box = vec4(${e.toFixed(3)},${t.toFixed(3)},${i.toFixed(3)},${s.toFixed(3)});
    // The porch roof meets the first eave inside the lower padding.
    startY = ${Math.max(e,Fu[r-1]?.[2]??e).toFixed(3)};
    halfWidth = ${n.toFixed(3)};
    cell = vec2(${r%5}.,${Math.floor(r/5)}.);
  }`).join("else "),a0=`varying vec3 vTimberPoint;
varying vec3 vTimberNormal;
`,B_=`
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
    ${O_}
    else return room;
    // Preserve the original coordinates of the samples, but start blending
    // at the visible edge of the band, even where the padded cells overlap.
    float lower=(p.y-startY)*.28/(box.x+.28-startY);
    vec4 gap = vec4(lower,box.y-p.y,p.z-box.z,box.w-p.z);
    float edge = min(min(gap.x,gap.y),min(gap.z,gap.w));
    if (edge<=0.) return room;
    vec3 pos=p+.085*n;
    vec3 uv=vec3(.5+pos.x/(2.*halfWidth),(pos.y-box.x)/(box.y-box.x),(pos.z-box.z)/(box.w-box.z));
    vec3 padding=.51/vec3(${ku}.,${Ou}.,${Bu}.);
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
`,l0="getDirectionalLightInfo( directionalLight, directLight );",z_=Ze.lights_fragment_begin.replace(l0,`
  ${l0}
  #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
    directLight.color *= bounced;
  #endif
`),V_=`
  #include <map_fragment>
  vec3 pt=vTimberPoint;
  if(pt.z>9.2){
    // Elevation, depth of the beam face in section, outer plane along Z.
    vec3 joint=pt.y<10.?vec3(7.842,.350,15.068):pt.y<15.?vec3(12.361,.360,11.623):
      pt.y<24.?vec3(21.102,.350,11.122):pt.y<32.?vec3(29.864,.330,10.743):
      pt.y<41.?vec3(38.575,.325,10.311):vec3(46.313,.320,9.723);
    float gap=joint.x-pt.y;
    float seam=1.-smoothstep(.0,.063,abs(gap));
    // A round post rises in front of the beam into the same height band.
    // Fade out the board response before the curved post surface.
    float column=smoothstep(.002,.085,pt.z-joint.z);
    float beam=(1.-smoothstep(joint.y-.012,joint.y+.072,gap))*
               (1.-column*smoothstep(-.083,.032,gap));
    seam*=1.-.94*column;
    float neck=1.-smoothstep(.0,.37,max(0.,gap));
    vec3 oldPost=pt.y>17.8?vec3(.955,.905,.939)*(1.-.15*neck):vec3(1.);
    diffuseColor.rgb*=mix(oldPost,vec3(1.055,1.07,1.10),beam)*(1.-.35*seam);
  }
`,H_=`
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
  float porchZone=(1.-smoothstep(9.48,9.85,vLocalPoint.y))*smoothstep(13.87,14.36,vLocalPoint.z);
  if(porchZone>0.){
    float y=vLocalPoint.y;
    vec2 delta=vLocalPoint.xz-vec2(6.205955,14.9825);
    float u=dot(delta,vec2(.9238795,-.3826834));
    float corner=smoothstep(4.71,4.87,vLocalPoint.x);
    // Rotate the grain about the shoulder without sliding it by the
    // whole bay width as the mapping changes direction at the corner.
    float along=mix(vLocalPoint.x-4.79,u+1.308,corner);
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
    float line=y-level-.014*drift-.005*breaks-.017*mix(vLocalPoint.x,u,corner);
    float width=max(.001,fwidth(line));
    float crack=1.-smoothstep(.001,.006+width,abs(line));
    float shoulder=mix(abs(vLocalPoint.x),abs(u),corner);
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
    diffuseColor.rgb=mix(diffuseColor.rgb,wood*(1.+.33*cutLight+cheek*.29),porchZone);
  }
`,G_=`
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
    float mark=fract(vCutOrigin+lower*dot(tipNormal,vec3(67.32,21.7,113.41)));
    float angle=mark*6.283185;
    vec2 along=vec2(cos(angle),sin(angle));
    float split=abs(dot(delta,along)+.29*fibre+.16*wear);
    float check=(1.-smoothstep(.012,.065+.36*pixel,split))*smoothstep(-.3,.39,dot(delta,vec2(-along.y,along.x)));
    // Integrate hairline contrast over a pixel on the sloped round
    // cuts, where a view from below compresses just one axis.
    float footprint=fwidth(dot(delta,along));
    check*=(.24+.76*fract(mark*17.37))*min(1.,.062/max(.001,footprint));
    check*=1.-smoothstep(.74,1.08,radius+.09*fibre);
    float fray=smoothstep(.64,1.2,radius+.48*fibre);
    float loss=detail*(.26*fibre+.26*pore+.24*fray-.68*max(heart,check));
    vec3 aged=mix(vec3(1.10,.99,.91),vec3(.51,.38,.345),lower);
    vec3 pigment=mix(vec3(.85,.80,.78),aged,detail);
    diffuseColor.rgb*=pigment*max(.12,1.+.44*wear+loss*mix(.53,1.,lower));
  }
`,W_=new Set(["timber","cedar","edge","under","dark","timber_wood31","cedar_wood32","puzuoUnder","timber_wood55","end","eave_red37","post","red"]);function d0(n){if(!n.vertexColors||!W_.has(n.name))return;n.name==="end"&&n.color.multiplyScalar(1.21);let e=n.name==="post"||n.name==="red",t=n.userData.surface==="puzuo",i=n.name==="end"||n.name==="eave_red37";n.customProgramCacheKey=()=>t?"timber-bracket":e?"timber-painted":i?"timber-eave":"timber-natural",n.onBeforeCompile=s=>{if(s.uniforms.shelter=zu,s.uniforms.diffuseSky=h0,s.vertexShader=a0+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vTimberPoint=position;
      vTimberNormal=normal;
    `),i){ht(s);let r=`varying float vCutOrigin;
`;s.vertexShader=r+s.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        vCutOrigin=0.;
        #ifdef USE_TANGENT
          vCutOrigin=1.73*(dot(position,tangent.xyz)-.44*uv.x);
        #endif
        #ifdef USE_INSTANCING
          vCutOrigin+=dot(instanceMatrix[2].xz,vec2(3.62,7.87));
        #endif
      `),s.fragmentShader=r+s.fragmentShader,s.uniforms.fascia={value:n.name==="eave_red37"},s.fragmentShader=`uniform bool fascia;
`+Nu+s.fragmentShader.replace("#include <map_fragment>",G_)}else t&&(ht(s),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",H_));e&&(s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",V_)),s.fragmentShader=a0+B_+s.fragmentShader.replace("#include <lights_fragment_begin>",`
        float openSky=timberLight(vTimberPoint,normalize(vTimberNormal),vColor.g);
        ${e?"openSky=mix(1.,openSky,.58);":""}
        vec3 bounced=openSky*mix(vec3(.78,1.,1.32),vec3(1.),min(1.,openSky));
        ${z_}
      `).replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        reflectedLight.indirectDiffuse *= bounced;
      `)}}var pa={"plaque-s0":{title:"\u5357\u9762\u526F\u9636 \xB7 \u842C\u53E4\u89C0\u77BB",kind:"plaque",view:[0,8.012,15.779,0,-35.69,2.3079,3.7052,28.25709,1]},"plaque-s1":{title:"\u5357\u9762\u4E00\u5C42 \xB7 \u5929\u67F1\u5730\u8EF8",kind:"plaque",view:[0,12.57,12.994,0,-12.45,2.6754,4.2952,28.85306,1]},plaque:{title:"\u5357\u9762\u4E8C\u5C42 \xB7 \u5929\u5BAE\u9AD8\u8073",kind:"plaque",view:[0,21.455,12.394,0,-29.05,2.86,4.39,22,2]},"plaque-s3":{title:"\u5357\u9762\u4E09\u5C42 \xB7 \u91CB\u8FE6\u5854",kind:"plaque",view:[0,30.415,12.137,0,-39.01,4.9224,2.7835,64.2459,3]},"plaque-s4":{title:"\u5357\u9762\u56DB\u5C42 \xB7 \u5929\u4E0B\u5947\u89C0",kind:"plaque",view:[.025,39.09878,11.0027,0,-39,2.92678,4.69877,31.43544,4]},"plaque-s5":{title:"\u5357\u9762\u4E94\u5C42 \xB7 \u5CFB\u6975\u795E\u5DE5",kind:"plaque",view:[0,46.829,10.502,0,-52,3.13749,5.03707,33.57525,5]},"plaque-s4l":{title:"\u5357\u9762\u56DB\u5C42 \xB7 \u9D08\u5854",kind:"plaque",view:[-2.53,39.155,11.265,0,-40.67,2.4612,1.39175,45.0127,4]},"plaque-s4r":{title:"\u5357\u9762\u56DB\u5C42 \xB7 \u91D1\u57CE",kind:"plaque",view:[2.53,39.155,11.265,0,-40.67,2.4612,1.39175,45.0127,4]},"plaque-s1p":{title:"\u5357\u9762\u4E8C\u5C42\u5E73\u5EA7\u4E0B \xB7 \u6B63\u76F4",kind:"plaque",view:[0,16.663,12.779,0,-32,2.4549,3.9412,47.04371,2]},"plaque-se0":{title:"\u4E1C\u5357\u9762\u526F\u9636 \xB7 \u91D1\u5149\u666E\u7167",kind:"plaque",view:[8.14163,8.13,13.84091,45,-24.9,1.74,2.1712,35.88945,1]},"plaque-se3":{title:"\u4E1C\u5357\u9762\u4E09\u5C42 \xB7 \u5CFB\u6975\u4E8E\u5929",kind:"plaque",view:[8.25476,30.236,8.25476,45,-41,2.5137,4.0356,28.25709,3]},"plaque-se4":{title:"\u4E1C\u5357\u9762\u56DB\u5C42 \xB7 \u58EF\u89C0",kind:"plaque",view:[7.67564,38.816,7.67564,45,-41,1.74,1.8762,36.73864,4]},"plaque-e2":{title:"\u4E1C\u9762\u4E8C\u5C42 \xB7 \u6148\u5149\u9060\u7167",kind:"plaque",view:[11.854,21.51,0,90,-30.71,2.1315,3.422,28.25709,2]},"plaque-e3":{title:"\u4E1C\u9762\u4E09\u5C42 \xB7 \u5929\u83EF\u96F2\u9326",kind:"plaque",view:[11.624,30.1,0,90,-41,2.1756,3.4928,28.25709,3]},"plaque-e4":{title:"\u4E1C\u9762\u56DB\u5C42 \xB7 \u842C\u8C61\u9022\u6625",kind:"plaque",view:[11.002,38.89,0,90,-39.84,2.12415,3.4102,28.25709,4]},"plaque-e5":{title:"\u4E1C\u9762\u4E94\u5C42 \xB7 \u89BA\u6D77",kind:"plaque",view:[10.341,46.733,0,90,-28.22,2.8896,1.634,57.74911,5]},"plaque-n0":{title:"\u5317\u9762\u526F\u9636 \xB7 \u6C38\u93AE\u91D1\u57CE",kind:"plaque",view:[0,8.103,-15.804,180,-26.56,3.5133,5.6404,37.33172,1]},"plaque-ni":{title:"\u6B63\u5317\u95E8\u5185\u6A2A\u533E",kind:"plaque",view:[0,7.768,-12.869,180,-9,2.02125,3.245,60.87466,1]},"plaque-n2":{title:"\u5317\u9762\u4E8C\u5C42 \xB7 \u4E2D\u7ACB\u4E0D\u501A",kind:"plaque",view:[0,21.53,-11.824,180,-25.73,2.09475,3.363,28.25709,2]},"plaque-n3":{title:"\u6B63\u5317\u4E09\u5C42\u6A2A\u533E",kind:"plaque",view:[0,30.3,-11.714,180,-34.03,2.57985,4.1418,28.25709,3]},"plaque-n5":{title:"\u5317\u9762\u4E94\u5C42 \xB7 \u62F1\u8FB0",kind:"plaque",view:[0,46.531,-10.449,180,-28.22,2.7384,1.5485,55.18272,5]},"plaque-w2":{title:"\u897F\u9762\u4E8C\u5C42 \xB7 \u9999\u96F2\u666E\u6CD5",kind:"plaque",view:[-11.824,21.56,-0,270,-25.73,2.1021,3.3748,28.25709,2]},"plaque-w3":{title:"\u897F\u9762\u4E09\u5C42 \xB7 \u82B1\u5BAE\u91CB\u68B5",kind:"plaque",view:[-11.594,30.204,-0,270,-41,2.12415,3.4102,28.25709,3]},"plaque-w4":{title:"\u897F\u9762\u56DB\u5C42 \xB7 \u91CD\u65B0\u771F\u6703",kind:"plaque",view:[-10.937,38.798,-0,270,-41,1.74,2.5842,30.4429,4]},"plaque-w5":{title:"\u897F\u9762\u4E94\u5C42 \xB7 \u91CB\u8FE6\u5782\u8FF9",kind:"plaque",view:[-10.544,46.682,-0,270,-33.2,2.5872,4.1536,28.25709,5]},"plaque-sw0":{title:"\u897F\u5357\u9762\u526F\u9636 \xB7 \u767E\u5C3A\u84EE\u958B",kind:"plaque",view:[-8.14163,8.13,13.84091,315,-24.9,1.74,2.1712,35.88945,1]},"stele-se":{title:"\u4E1C\u5357\u526F\u9636 \xB7 \u7ACB\u7891",kind:"stele",view:[9.54594,5.119,9.54594,47,0,4.452,1.04544,46.39718,0]},"stele-upper":{title:"\u5357\u6708\u53F0 \xB7 \u9898\u5B57\u77F3",kind:"stele",view:[0,2.3787,24.532,2,0,2.19,2.3904,40.10416,0]},"stele-lower":{title:"\u5357\u6708\u53F0 \xB7 \u4E0B\u53F0\u77F3",kind:"stele",view:[0,.8785,26.24,2,0,2.6355,1.84752,46.39718,0]}};var q_=($r.r+$r.front)*(Math.SQRT2-1),Zr={value:new Pt};Zr.value.flipY=!1;Zr.value.colorSpace=Nt;Zr.value.anisotropy=4;var p0="assets/murals/east-porch.webp?v=1";function m0(n){n.userData.surface!=="mural"||!n.map||(n.customProgramCacheKey=()=>"infill-paint",n.onBeforeCompile=e=>{e.uniforms.eastPaint=Zr;let t=`varying vec3 vInfill;
`;e.vertexShader=t+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 face=normal;
      #ifdef USE_INSTANCING
        face=mat3(instanceMatrix)*face;
      #endif
      // Six openings registered in the east photograph only. Use the
      // actual outward normal so instance compaction cannot move them.
      bool east=normal.z>.98 && (mat3(modelMatrix)*face).x>.98 &&
                position.z>14.89 && position.y<8.7;
      // The east detail has transparent margins outside the visible
      // paint (rows 24\u201386 of 95). Fit the motif inside the exposed field.
      bool turn=normal.z>.98 && (mat3(modelMatrix)*face).x>.70 &&
                (mat3(modelMatrix)*face).z>.70 && position.z>14.89 && position.y<8.7;
      vInfill=vec3((.5+position.x/${2*q_}),
                   .263+.63*(${$r.base+$r.h}-position.y)/${$r.h},east?1.:turn?-1.:0.);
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
    `)})}function g0(n){let e,t=!1,i=0,s,r,o;function a(){t=!0,clearTimeout(o),e?.terminate(),s?.done(null),r?.done(null),s=r=null}function l(c){s=c,o=setTimeout(a,3e3);try{e.postMessage({ticket:c.ticket,list:c.list})}catch{a()}}return()=>{if(t)return Promise.resolve(null);if(!e)try{e=new Worker("assets/cover-worker.js?v=stream21"),e.onerror=a,e.onmessageerror=a,e.onmessage=({data:{ticket:h,visible:u}})=>{h===s?.ticket&&(clearTimeout(o),s.done(u.length?new Set(u):null),s=null,r&&(l(r),r=null))},e.postMessage({init:n.map(({sid:h,base:u})=>[h,u.attributes.position.array,u.index.array])})}catch{return a(),Promise.resolve(null)}let c=[];for(let h of n){if(!h.level.visible||!h.probeMask)continue;let u=[];for(let f=0;f<h.instances.length;f++){if(!(h.probeMask&1<<f))continue;let d=h.instances[f].clip.elements;u.push(s?d.slice():d)}c.push([h.sid,u])}return new Promise(h=>{let u={ticket:++i,list:c,done:h};if(!s){l(u);return}r?.done(null),r=u})}}function Y_(n,e){let[t,i]=new Uint32Array(n,0,2);if(t!==827349081||i!==e.rows.size)throw Error("Invalid component file");let s=new Map,r=8;function o(a,l){let c=new a(n,r,l);return r+=c.byteLength,c}for(let a=0;a<i;a++){let d=function(v,m,p=Float32Array){f.setAttribute(v,new Je(o(p,m*c),m,p===Uint8Array))},[l,c,h,u]=o(Uint32Array,4);if(!e.rows.has(l)||s.has(l)||!c||h%3||u>3)throw Error("Invalid component range");let f=new Ht;d("position",3),d("normal",3),d("uv",2),d("color",4,Uint8Array),u&1&&d("tangent",4),f.setIndex(new Je(o(u&2?Uint32Array:Uint16Array,h),1)),r=r+3&-4;let g=e.rows.get(l).base.userData.mat;Pu(f,g),Ic(f,g),Pc(f,g),bc(f,g),Sc(f,g),Cc(f,g),Ec(f,g),Ac(f,g),f.boundingBox||f.computeBoundingBox(),f.boundingSphere||f.computeBoundingSphere(),s.set(l,f)}if(r!==n.byteLength)throw Error("Invalid component size");return s}async function j_(n){if(typeof createImageBitmap=="function")try{return await createImageBitmap(n,{colorSpaceConversion:"none"})}catch{}let e=new Image,t=URL.createObjectURL(n);try{return e.src=t,await e.decode(),e}finally{URL.revokeObjectURL(t)}}var Vu=new z,ma=new z,Hu=new z,Gu=new z,Wu=new $e;function $_(n,e,t){let{index:i,attributes:{position:s}}=n.base;if(!i||n.mesh.material.side!==dn)return!0;Wu.copy(e.camera).invert(),t.isPerspectiveCamera?Vu.setFromMatrixPosition(Wu):Vu.setFromMatrixColumn(Wu,2);e:for(let r=0;r<i.count;r+=3){ma.fromBufferAttribute(s,i.getX(r)),Hu.fromBufferAttribute(s,i.getX(r+1)),Gu.fromBufferAttribute(s,i.getX(r+2));for(let a of e.frustum.planes)if(a.distanceToPoint(ma)<0&&a.distanceToPoint(Hu)<0&&a.distanceToPoint(Gu)<0)continue e;let o=Hu.sub(ma).cross(Gu.sub(ma));if(!(n.surface==="mural"&&o.z<=0)&&o.dot(Vu)>=(t.isPerspectiveCamera?o.dot(ma):0))return!0}return!1}function Xu(n,e,t=n.casters){let{mesh:i,instances:s,original:r}=n;if(e===n.mask&&t===n.casters||(n.mask=e,n.casters=t,!r))return;let o=i.instanceMatrix,a=0;function l(c){for(let h=0;h<s.length;h++)c&1<<h&&o.array.set(r.subarray(h*16,h*16+16),16*a++);return a}i.count=n.count=l(e),n.shadowCount=l(t&~e),l(~(e|t)),o.needsUpdate=!0}function v0(n,e,t,i){let{chunks:s,textures:r,murals:o}=n.userData.stream,a=[],l=[],c=[],h=new Map,u=new Map,f=new Map,d=new Set;n.updateMatrixWorld(!0);function g(W,H){let ne={url:W,kind:H,attempts:0,unblock:0};return d.add(ne),ne}function v(W,H){if(f.has(W))return f.get(W);let ne=new Set;for(let[ce,we]of Object.entries(H||{})){let De=W[ce];if(!De)continue;u.has(we)||u.set(we,Object.assign(g(we,"image"),{bindings:[]}));let Te=u.get(we);Te.bindings.push({material:W,slot:ce,old:De}),ne.add(Te)}let fe=[...ne];return f.set(W,fe),fe}n.children.forEach((W,H)=>{let ne=new Map;W.traverse(fe=>{if(!fe.isMesh)return;let ce=fe.geometry,{sid:we,chunk:De,mat:Te}=ce.userData,F=ce.boundingBox.clone().expandByScalar(.055),Q=[],L=fe.instanceMatrix?.array.slice(),te=fe.isInstancedMesh?fe.count:1;for(let he=0;he<te;he++){let ie=fe.matrixWorld.clone();L&&ie.multiply(new $e().fromArray(L,he*16));let le=ie.elements.join(",");if(!ne.has(le)){let Le={level:W,transform:ie,clip:new $e,camera:new $e,frustum:new Di,offset:ie.elements[13]};c.push(Le),ne.set(le,Le)}Q.push(ne.get(le))}let de={mesh:fe,base:ce,bounds:F,instances:Q,original:L,count:te,sid:we,level:W,index:H,mask:(1<<te)-1,files:v(fe.material,o[we]?.slots||r[Te]),surface:fe.material.userData.surface};if(o[we]){let he=ce.clone(),ie=he.attributes.uv,le=Math.floor(o[we].row*212/16)*16;for(let Ce=0;Ce<ie.count;Ce++){let qe=ie.getY(Ce);ie.setY(Ce,(4096*qe-(qe>=.9375?3584:le))/512)}let Le={row:de,detail:he};a.push(Le);for(let Ce of de.files)Ce.wall=Le;o[we].row===1&&(de.east=v(Zr,{value:p0})[0])}if(l.push(de),L&&(fe.computeBoundingSphere(),fe.boundingSphere.radius+=.08,de.casters=-1,de.shadowCount=te,fe.onBeforeShadow=()=>{fe.count=de.shadowCount},fe.onAfterShadow=()=>{fe.count=de.count}),De&&!(De==="L6-foot"&&fe.material.userData.seat)){if(!h.has(De)){let he=g(s[De],"geometry");he.rows=new Map,h.set(De,he)}de.part=h.get(De),de.part.rows.set(we,de)}})});function m(W){if(W){W.updateMatrixWorld(),W.target.updateMatrixWorld(),W.shadow.updateMatrices(W);let H=W.shadow.camera;for(let ne of c)ne.transform.elements[13]=ne.offset+ne.level.position.y,ne.sun??=new Di,ne.clip.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse).multiply(ne.transform),ne.sun.setFromProjectionMatrix(ne.clip)}for(let H of l){if(!H.original)continue;let ne=-1;if(W){ne=0;let fe=H.mesh.geometry===H.base?H.bounds:H.mesh.geometry.boundingBox;for(let ce=0;ce<H.instances.length;ce++)H.instances[ce].sun.intersectsBox(fe)&&(ne|=1<<ce)}Xu(H,H.mask,ne)}}let p=g0(l),w=new Map,M="",y,S=!1,A=0,T=0,R=0,_=!1,x=new Map,P=!1,O=0,B=0,D=-1/0,U=0,k=0,V=[],N=0,K=!1,Z=matchMedia("(pointer:coarse)").matches,Y=(Z?21:42)*1024*1024;function ve(){let W=0,H=[];for(let ne of u.values())ne.value&&(W+=ne.pixels,x.has(ne)?ne.stamp=A:H.push(ne));if(!(W<=Y))for(let ne of H.sort((fe,ce)=>fe.stamp-ce.stamp)){if(W<=Y)break;if(ne.live){for(let{material:fe,slot:ce,old:we}of ne.bindings)fe[ce]=we;ne.live=!1}if(ne.wall){let{row:fe}=ne.wall;fe.mesh.geometry=fe.base;for(let ce of fe.files){for(let{material:we,slot:De,old:Te}of ce.bindings)we[De]=Te;ce.live=!1}}ne.value.dispose(),ne.value.image.close?.(),ne.value=null,W-=ne.pixels}}let Se=new Map,Ae=(Z?12:28)*1024*1024,Pe=Z?2:3,X=(Z?5:10)*1024*1024,J=0,$=0;function xe(W,H){for(Se.delete(W)&&(J-=H.size),Se.set(W,H),J+=H.size;J>Ae;){let ne=Se.keys().next().value;J-=Se.get(ne).size,Se.delete(ne)}}function pe(W){$-=W.image.width*W.image.height,W.image.close?.(),W.image=null}let _e=W=>W.unblock===1/0;globalThis.addEventListener?.("online",()=>{let W=!1;for(let H of x.keys())_e(H)&&(H.attempts=H.unblock=0,W=!0);W&&(b(),i())});function ye(W){clearTimeout(k),k=0,x=W;for(let H=V.length-1;H>=0;H--)x.has(V[H])||pe(V.splice(H,1)[0]);for(let H of d)x.has(H)||(_e(H)&&(H.attempts=H.unblock=0),H.payload=null,H.controller?.abort());V.sort((H,ne)=>x.get(H)-x.get(ne))}function I(){S&&(A++,M="",S=!1),K=!1,D=performance.now(),clearTimeout(U),U=setTimeout(()=>i(),115)}function Ue(){return performance.now()-D>95}let Me=e.getContext(),ue=null;function ge(){ue&&Me.deleteSync(ue),ue=Me.fenceSync(Me.SYNC_GPU_COMMANDS_COMPLETE,0)}function Ie(){return ue?Me.clientWaitSync(ue,0,0)===Me.TIMEOUT_EXPIRED?!1:(Me.deleteSync(ue),ue=null,!0):!0}function be(){if(K||S||!Ue())return;let W=[...x.keys()].every(ne=>ne.value||ne.unblock>performance.now());if(k&&!W)return;clearTimeout(k);function H(){if(k=0,K||S||!Ue()||V.length||!W&&[...x.keys()].some(fe=>fe.decoding))return;if(!Ie()){k=setTimeout(H,20);return}let ne=[...x.keys()];(ne.some(fe=>fe.value&&!fe.live&&(!fe.wall||fe.wall.row.files.every(ce=>ce.value)))||ne.some(_e)&&ne.every(fe=>fe.value||_e(fe)))&&i()}k=setTimeout(H,W?0:Math.max(120,650-(performance.now()-T)))}function Ne(){N||!V.length||K||S||!Ue()||(N=setTimeout(()=>{if(N=0,!V.length||K||S||!Ue())return;if(!Ie()){Ne();return}let W=V.shift(),H=W.bindings[0].old.clone();H.source=new ls(W.image),H.needsUpdate=!0,e.initTexture(H),ge(),Me.flush(),W.value=H,W.stamp=A,W.pixels=W.image.width*W.image.height,$-=W.pixels,W.image=null,be(),b()},ue?12:4))}function Be(W){if(++W.attempts>2)W.unblock=1/0;else{let H=900*2**(W.attempts-1);W.unblock=performance.now()+H,setTimeout(()=>{x.has(W)&&b()},H+20)}be()}async function ze(W){let H=W.controller=new AbortController;O++;try{if(W.kind==="image"){let ne=await fetch(W.url,{signal:H.signal});if(!ne.ok)throw Error("Texture response "+ne.status);let fe=await ne.blob();!H.signal.aborted&&x.has(W)&&(W.payload=fe)}else{let ne=await t(W.url,H.signal);!H.signal.aborted&&x.has(W)&&(W.value=Y_(ne,W),W.attempts=W.unblock=0,be())}}catch{H.signal.aborted||Be(W)}finally{W.controller=null,O--,b()}}async function C(W,H){B++,W.decoding=!0,W.payload=null;try{let ne=await j_(H);if(W.attempts=W.unblock=0,xe(W,H),!x.has(W)){ne.close?.();return}W.image=ne,$+=ne.width*ne.height,V.push(W),V.sort((fe,ce)=>x.get(fe)-x.get(ce))}catch{Se.delete(W)&&(J-=H.size),x.has(W)&&Be(W)}finally{B--,W.decoding=!1,b()}}function b(){if(S||!K&&(!P||!Ue()))return;let W=performance.now();for(let H of x.keys()){if(H.controller||H.value||H.image||H.decoding||H.unblock>W)continue;let ne=H.payload||Se.get(H);ne?B+V.length<Pe&&$<X&&C(H,ne):O<(Z?4:6)&&ze(H)}Ne()}function G(W,H,ne=!1,fe=!1){let{section:ce,clay:we,distance:De,pixels:Te,level:F,span:Q,offset:L}=H,te=.5*Te*W.projectionMatrix.elements[5],de=W.isPerspectiveCamera,he=new Map;function ie(Ce,qe){(!he.has(Ce)||he.get(Ce)>qe)&&he.set(Ce,qe)}W.updateMatrixWorld();for(let Ce of c)Ce.level.visible&&(Ce.transform.elements[13]=Ce.offset+Ce.level.position.y,Ce.camera.multiplyMatrices(W.matrixWorldInverse,Ce.transform),Ce.clip.multiplyMatrices(W.projectionMatrix,Ce.camera),Ce.frustum.setFromProjectionMatrix(Ce.clip));let le=F!==void 0,Le=le&&!ce?De+Math.max(3.2,Q*1.15):1/0;for(let Ce of l){if(!Ce.level.visible)continue;let{instances:qe,files:Qe,bounds:yt,part:zt,surface:ai}=Ce,ft=0,_t=ai==="photo"||ai==="mural";for(let cn=0;cn<qe.length;cn++){let hn=qe[cn];if(!hn.frustum.intersectsBox(yt)||(ft|=1<<cn,fe||!zt&&(we||!Qe.length)))continue;let vn=zt&&Ce.index===F&&/^L[1-5]-(?:porch-)?(?:corners|brackets|frame)$/.test(Ce.base.userData.chunk);if(y&&!y.has(Ce.sid)&&!vn)continue;let Ft=hn.camera.elements,$t=de?Math.max(.02,-Ft[14]-Ft[2]*(Ft[2]<0?yt.min.x:yt.max.x)-Ft[6]*(Ft[6]<0?yt.min.y:yt.max.y)-Ft[10]*(Ft[10]<0?yt.min.z:yt.max.z)):1;if($t>Le)continue;if(ce){let Sn=hn.transform.elements;if(Sn[14]+Sn[2]*(Sn[2]<0?yt.max.x:yt.min.x)+Sn[10]*(Sn[10]<0?yt.max.z:yt.min.z)>L)continue}let Wn=(le?Math.abs(Ce.index-F)*15:0)+$t/Math.max(1,De);zt&&(le||$t*Te/te<44||ce&&te/$t>=24)&&ie(zt,Wn+1);let Ji=Ce.mesh.material.userData.geometryMaterial||"";if(H.ceiling&&Ji.startsWith("photo_inside_"))continue;let po=H.ceiling&&Ji.startsWith("photo_coffer_")?0:_t?45:26;if(!(we||!Qe.length||te/$t<po)&&!(_t&&!$_(Ce,hn,W))){Ce.east&&hn.transform.elements[8]>.98&&ie(Ce.east,Wn+1);for(let Sn of Qe){let tr=Sn.bindings[0].slot==="map";ie(Sn,Wn+(_t?0:2)+(tr?0:3))}}}fe&&(Ce.probeMask=ft),ne||Xu(Ce,ft)}fe||(ye(new Map([...he].sort((Ce,qe)=>Ce[1]-qe[1]))),b())}function ee(W,H,ne=!1){W.updateMatrixWorld();let fe=W.projectionMatrix.elements,ce=[H.section,H.offset,H.rotating,H.level,H.pixels,H.distance,H.clay,H.ceiling,W.near,...W.matrixWorld.elements,fe[0],fe[5],fe[8],fe[9],...n.children.flatMap(Te=>[Te.visible,Te.position.y])].map(Te=>typeof Te=="number"?Math.round(Te*1e5):Te).join(",");if(M===ce){!ne&&_&&G(W,H,!1,!0),S||b();return}if(A++,M=ce,T=performance.now(),y=w.get(M)||null,S=!y&&!H.section&&!H.rotating,!S){G(W,H,ne);return}let we=A;G(W,H,ne,!0);let De=W.clone();p().catch(()=>null).then(Te=>{we===A&&(S=!1,y=Te,Te&&(w.size>=32&&w.delete(w.keys().next().value),w.set(M,Te)),G(De,H,!0),K||([...x.keys()].every(F=>F.value)?i():be()))})}function me(W,H){K=_=!0,ee(W,H,!0)}function se(W,H){let{section:ne,overview:fe,span:ce,nearest:we,level:De,flight:Te}=H;if(Te||!Ue())return(P||K||M||_)&&(G(W,H,!1,!0),_=!0),Te||(K=!1),"refining";K=!1;let F=P?48:38;if(!(ne||De!==void 0||!fe&&Math.min(ce,we)<F)){if(P||x.size||M||_){_=!1,A++,M="",S=!1,y=null,ye(new Map);for(let he of l)Xu(he,(1<<he.instances.length)-1);for(let he of h.values())if(he.live){for(let ie of he.rows.values())ie.mesh.geometry=ie.base;he.live=!1,e.shadowMap.needsUpdate=!0}for(let he of u.values())if(he.live){for(let{material:ie,slot:le,old:Le}of he.bindings)ie[le]=Le;he.live=!1}for(let{row:he}of a)he.mesh.geometry=he.base;P=!1,ve(),Ne()}return"overview"}P=!0;let L=performance.now();if(H.rotating&&M&&R&&L-R<300?(G(W,H,!1,!0),_=!0):(R=H.rotating?L:0,ee(W,H),_=!1),S)return"refining";T=performance.now();let te=!0,de=!1;for(let he of x.keys()){if(!he.value){_e(he)?de=!0:te=!1;continue}if(!he.live){if(he.wall){if(!he.wall.row.files.every(ie=>ie.value))continue;he.wall.row.mesh.geometry=he.wall.detail}if(he.kind==="geometry"){for(let[ie,le]of he.rows)le.mesh.geometry=he.value.get(ie);e.shadowMap.needsUpdate=!0}else for(let{material:ie,slot:le}of he.bindings)ie[le]=he.value;he.live=!0}}if(te&&!H.rotating){for(let he of h.values())if(he.live&&!x.has(he)){for(let ie of he.rows.values())ie.mesh.geometry=ie.base;he.live=!1,e.shadowMap.needsUpdate=!0}}return ve(),te?de?"fallback":"full":"refining"}return{update:se,preload:me,motion:I,quiet:Ue,drawn:ge,available:Ie,shadowCasters:m}}var x0=[[.11,.087],[.115,.092],[.103,.112],[.111,.089],[.114,.09],[.095,.09]],Z_=[1,.989,1.012,.984,1.008,1.021];function y0(n,e,t,i=1){let{sin:s,cos:r}=Math,o=.7+.48*s(.21*n);for(let a=0;a<8;a++){let l=r(a*Math.PI/4+Math.PI/8-o);for(let c=0;c<6;c++){let h=c*8+a,u=n-l*(.87-.052*c)-.19*c,f=i*(.83+.15*l)*(.78+.19*s(1.83*u)+.12*s(3.14*u));for(let d=0;d<2;d++){let g=4*h+d,v=u-.096*d,m=(d?6.86:7.23)*v+.44*s(2.15*v+c)+.36*a;e[g]=f*x0[c][d]*(.65*s(m)+.11*s(4.94*v)),e[g+2]=f*(.43*s(m+.41)+.075*s(5.24*v+.56*c)),t[2*h+d]=f*(.027*s(4.84*v+.28*c)+.011*s(m-.72))}}}}function _0(n=Math.random){let e=0,t=null,i=[],s=[];function r(c,h){let u=!t;if(t=h(),!t){e=c+.75;return}let{index:f,inner:d}=t,g=n()<.5?1:-1,v=.747+.17*n()+(d?.04:0),m=u?3:1+Math.floor(n()*3.85),p=Math.max(e,c+.21),w=.65+.31*n();function M(A,T,R,_,x,P=!1){let O=A.index>>3,B=P?1:T?2:0,D=Z_[O]*(1+.009*Math.sin(A.index*13+T)+.002*(n()-.5));i.push({...A,inner:T,time:R,direction:_,rate:D,tone:B,strength:x,breath:R===p})}let y=p;for(let A=0;A<m;A++){let T=w*(.8+.2*n())*(A===m-1&&A?.72:1);M(t,d,y,g,T),(u&&A===0||n()<.67)&&M(t,d,y+v*(.43+.09*n()),-g,T*(.26+.2*n()),!0),y+=v*(.95+n()*.1)}let S=h(f,d);if(S){let A=p+.43+n()*.32,T=S.inner;M(S,T,A,-g,w*(.46+n()*.24)),m>1&&n()<.65&&M(S,T,A+.87+.08*n(),g,w*.46,!0)}i.sort((A,T)=>A.time-T.time),e=Math.max(y,i.at(-1).time+.5)+.38+2.5*n()**1.6}function o(c,h,u){for(;i.length&&i[0].time<c-.03;)i.shift();for(!i.length&&c+.36>=e&&r(c,h);i.length&&i[0].time<=c+.35;){let f=i.shift();s.push(f),u(f)}for(;s.length&&s[0].time<c-2.1;)s.shift()}function a(c,h,u=1,f=1){let d=0;for(let g of s){let v=c-g.time;if(v<-.2||v>=2)continue;let m=g.index*4+g.inner,p=g.inner?6.89:7.24,w=x0[g.index>>3][g.inner],M=Math.max(0,v),y=f*(v<0?(1+v/.2)**2:1),S=y*Math.exp(-3.5*M),A=y*Math.exp(-1.95*M)*(1-.25*M*M);h[m]+=S*(g.direction*w*Math.cos(p*M)-h[m]),h[m+2]+=A*(u*g.direction*(.21+.37*g.strength)*Math.cos(p*M-.09)-h[m+2]),d+=A*(h[m+2]-d)}return d}function l(c){i.length=0,e=Math.max(c+.23,(s.at(-1)?.time??0)+.46)}return{schedule:o,pose:a,refocus:l}}var K_=[[[1134,.305,2.42],[1136.6,.09,1.67],[1654,.18,1.58],[2134,.22,.99],[2175.4,.84,1.42],[2178,.21,1.12],[2227.8,.72,.87],[2244.8,1,1.17],[2389,.21,1.11],[2529,.105,1.09],[2563,.13,1.16],[3424,.12,.97],[3997,.11,.52],[4055,.1,.37],[4443,.1,.34],[5815,.08,.28],[6175,.12,.32],[3017,.12,.71],[3533,.14,.61]],[[1134,.36,1.92],[1173.8,.66,2.13],[1176,.16,1.72],[1273,.19,.96],[1590,.26,1.02],[1628,.66,1.72],[1631.8,.19,1.41],[2135,.58,1.05],[2175,.41,1.14],[2227.6,1,1.25],[2246,.51,1.09],[2377,.29,.97],[2976,.18,.8],[3998,.12,.37],[4055,.25,.41],[6217,.11,.19]],[[380,.09,.71],[788,.08,1.78],[1346,.3,1.62],[1744,.34,1.21],[1774,.31,1.11],[1852,.85,1.45],[1855.7,.3,1.19],[2026,.68,1.41],[2062,.24,.82],[2548,.37,.93],[2884,.19,.87],[3e3,.44,1.03],[3005,.11,.65],[4570,.13,.32],[5840,.09,.13]]];function b0(n,e,t){let r=new Float32Array(6e4),o=Array.from({length:42},()=>[1320+Math.random()*5600,.08+.19*Math.random(),.052+Math.random()*.23]);for(let[h,u,f]of[...e,...o]){let d=2*Math.PI*h/24e3,g=Math.pow(.001,1/(24e3*f)),v=2*g*Math.cos(d),m=g*g,p=h*(t?.43:.27),w=u*(t?1:Math.min(1.1,2390/h)),M=w*Math.sin(p),y=w*Math.sin(p+d)*g,S=Math.min(6e4,Math.ceil(24e3*f*1.3));for(let A=0;A<S;A++){r[A]+=y;let T=v*y-m*M;M=y,y=T}}let a=0,l=0;for(let h=0;h<24e3*.065;h++){let u=2*Math.random()-1;l+=.55*(u-l),r[h]+=(u-a+1.15*l)*Math.exp(-h/(t?248:187))*(t?1.42:.83),a=u}for(let h=0;h<24e3*.03;h++)r[h]*=Math.min(1,h/(t?17:37)),r[59999-h]*=h/(24e3*.03);let c=n.createBuffer(2,6e4,24e3);for(let h=0;h<2;h++){let u=c.getChannelData(h),f=h?[[.0081,.21],[.016,-.14],[.041,.12]]:[[.0054,.19],[.021,.15],[.035,-.11]];for(let d=0;d<43;d++)f.push([.035+d*.007+Math.random()*.006,(Math.random()-.5)*.22*Math.exp(-d*.058)]);u.set(r);for(let[d,g]of f){let v=Math.round(d*24e3);for(let m=v;m<6e4;m++)u[m]+=g*r[m-v]}for(let d=0;d<6e4;d++)u[d]*=.072}return c}function J_(n){let t=n.createBuffer(2,64e3,16e3);for(let i=0;i<2;i++){let s=t.getChannelData(i),r=0,o=0;for(let a=0;a<s.length;a++){let l=a/16e3;r+=.124*(2*Math.random()-1-r),o+=.041*(r-o),s[a]=(r-o)*Math.min(1,l*3)*(1-.25*l)**1.38*(.73+.17*Math.sin(6*l)+.1*Math.sin(11*l+i))}}return t}function w0(){let n=null,e=()=>!!n?.out&&n.ctx.state==="running";function t(){let r=n;if(!r)return;n=null;let{ctx:o,out:a}=r,l=()=>o.close().catch(()=>{});if(o.state!=="running"||!a)return l();a.gain.setTargetAtTime(0,o.currentTime,.009),setTimeout(l,80)}async function i(){let r,o;try{let a=globalThis.AudioContext||globalThis.webkitAudioContext;if(!a)return!1;let l=new a;if(n=r={ctx:l},await Promise.race([l.resume(),new Promise(c=>{o=setTimeout(c,2e3)})]),n!==r)return!1;if(l.state==="running")return r.voices=K_.map(c=>[b0(l,c,!1),b0(l,c,!0)]),r.air=J_(l),r.out=l.createGain(),r.out.connect(l.destination),!0}catch{}finally{clearTimeout(o)}return n===r&&t(),!1}function s({tone:r,strength:o,rate:a,time:l,pan:c,distance:h,breath:u}){if(!e())return;let{ctx:f,out:d,voices:g}=n;if(u){let w=f.createBufferSource(),M=f.createGain();w.buffer=n.air,w.playbackRate.value=.9+Math.random()*.22,M.gain.value=.023*o,w.connect(M).connect(d),w.start(Math.max(f.currentTime,l-.2))}let v=f.createBufferSource(),m=f.createGain(),p=f.createBiquadFilter();if(v.buffer=g[r][+(o>.58)],v.playbackRate.value=a,m.gain.value=o*(.93-.38*h),p.type="lowpass",p.Q.value=-2,p.frequency.value=(5800+o*5600)/(1+h*1.35),v.connect(p).connect(m),f.createStereoPanner){let w=f.createStereoPanner();w.pan.value=c,m.connect(w).connect(d)}else m.connect(d);v.start(l)}return{enable:i,strike:s,disable:t,get active(){return e()},get now(){return n?.ctx.currentTime??0}}}var qu=[["bell","\u526F\u9636",[7.217,9.274,17.477,-19,-14,1.04,1.05,17,1],[7.348,9.32,17.739,-3,-13,.61,.47,22,1]],["bell-one","\u4E00\u5C42",[6.238,13.856,15.058,-17,-15,1,1.06,17,1],[6.379,13.883,15.4,9,-11,.59,.47,22,1]],["bell-high","\u4E8C\u5C42",[-5.975,22.552,14.342,-70,-15,.945,1.1,18,2],[-5.783,22.515,13.961,-51,-12,.72,.53,21,2]],["bell-three","\u4E09\u5C42",[5.543,31.236,13.38,-22,-12,.99,1.14,18,3],[5.356,31.234,12.93,-40,-13,.655,.51,22,3]],["bell-four","\u56DB\u5C42",[5.232,39.677,12.632,-20,-16,.91,1,18,4],[5.078,39.65,12.26,-25,-11,.615,.49,21,4]],["bell-five","\u4E94\u5C42",[-12.018,47.406,4.977,-115,-17,.956,1.04,18,5],[-12.322,47.47,5.104,-88,-11,.63,.49,22,5]]],Yu={},ju=new Map;qu.forEach(([n,,e,t],i)=>{let[s,r,o,a,,,l,,c]=t,h=[s,r,o,a+39,-58,.495,l,24,c];for(let[u,f]of[["",e],["-close",t],["-mouth",h]])Yu[n+u]=f,ju.set(n+u,i)});var zn=n=>ju.has(n),gs=n=>ju.get(n);function S0(n){let e=gs(n),t=qu[e][0];return{top:"\u5C4B\u9876",...Object.fromEntries(qu.map(([s,r])=>[s,r])),[t+"-close"]:"\u8FD1\u770B",[t+"-mouth"]:"\u4EF0\u770B"}}function T0(n){let e="#include <lights_fragment_maps>";n.fragmentShader=n.fragmentShader.replace(e,e+`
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
  `),n.vertexShader=`varying vec2 vWorldWind;
`+n.vertexShader.replace("#include <worldpos_vertex>",`
    #include <worldpos_vertex>
    vec4 support=vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      support=instanceMatrix*support;
    #endif
    vWorldWind=(modelMatrix*support).xz;
  `),n.fragmentShader=`varying vec2 vWorldWind;
`+n.fragmentShader}var Q_=[.82,1.05,.8,1,.82,.99,.94,1.11,.82,1.005,.84,1],eb=[.13,.46,-.22,1.2,.07,-.34,.43,.38,.07,.23,1.13,.11];function M0(n,e,t,i,s,r){let o=new Float32Array(e.flat(2)),a=new Float32Array(Q_.flatMap((l,c)=>{let h=o[4*c+3]-Math.PI/4-eb[c];return[.293*l,Math.cos(h),-Math.sin(h),(c>>1)*3%8/8]}));n.onBeforeCompile=l=>{s||T0(l),l.uniforms.windPins={value:o},l.uniforms.windHinges={value:a},l.uniforms.windBodies={value:i},r&&(l.uniforms.windAngles={value:t}),l.vertexShader=`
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
    `).replace("#include <begin_vertex>","vec3 transformed=posed;")},n.customProgramCacheKey=()=>`chime-${r}-${s}`}var tb=new z(0,1,0);function nb(n,e,t){let i=n.find(o=>o.original.userData.surface==="windTongue").original.userData.pivots,s=[],r=new Set;for(let{mesh:o,original:a,plaster:l}of n){let{surface:c}=a.userData;if(!c?.startsWith("wind"))continue;if(c==="windMount"){a.onBeforeCompile=T0;continue}let h=c==="windTongue";if(r.has(a)||(M0(a,i,e,t,!1,h),M0(l,i,e,t,!0,h),r.add(a)),!h)continue;let u=i.findIndex(f=>Math.abs(f[0][1]-o.geometry.boundingBox.max.y)<.1);for(let f=0;f<8;f++){let d=i[u].map(g=>new z().fromArray(g).applyAxisAngle(tb,f*Math.PI/4));s.push({index:u*8+f,level:u,mesh:o,pair:d})}}return s}function A0(n,e,t){let i=w0(),s=matchMedia("(prefers-reduced-motion:reduce)"),r=new Float32Array(192),o=new Float32Array(96),a=nb(n,r,o),l=document.getElementById("listen"),c=l.querySelector("svg path"),h=new z,u=new z,f=document.getElementById("modal"),d,g,v=0,m,p=!1,w=0,M,y=null,S=0;function A(U){if(!U.count)return!1;for(let k=U;k;k=k.parent)if(!k.visible)return!1;return!0}function T(U,k){let V=t(),N=gs(d),K=1/0,Z;for(let{index:Y,mesh:ve,level:Se,pair:Ae}of a)if(A(ve))for(let Pe=0;Pe<2;Pe++){if(Y===U&&Pe===k)continue;h.copy(Ae[Pe]).applyMatrix4(ve.matrixWorld),u.copy(h).project(V);let X=h.distanceTo(V.position),J=Math.max(0,Math.abs(u.x)-1,Math.abs(u.y)-1,Math.abs(u.z)-1),$=(Se===N?-5:0)+4*J+Math.min(3,X*.055)+(Y===U&&N===void 0?1:0)+.23*Pe+Math.random()*(N===void 0?2:.05);$>=K||(K=$,Z={index:Y,inner:Pe,pan:Math.max(-.84,Math.min(.84,u.x*.78)),distance:Math.min(1,X/96)})}return Z}function R(){l.setAttribute("aria-pressed",String(p)),l.title=p?"\u505C\u6B62\u5FAA\u73AF\u64AD\u653E\u98CE\u94C3\u58F0":"\u5FAA\u73AF\u64AD\u653E\u98CE\u94C3\u58F0",l.setAttribute("aria-label",l.title)}function _(){++v,clearTimeout(m),m=0,y=g&&!document.hidden?{time:performance.now(),at:i.now,pattern:g}:null,g=null,c.style.transform="",i.disable(),p=!1,R(),e(!1,!0)}function x(){if(m=0,!(document.hidden||f.open||document.body.dataset.ready==="false")){if(g){if(!i.active){_();return}g.schedule(i.now,T,i.strike),m=setTimeout(x,Math.min(85,w||85))}w&&document.body.dataset.detail!=="refining"&&(g||(S=performance.now()),e(!1,!0))}}function P(){let U=t(),k=innerHeight*U.projectionMatrix.elements[5]*.12,V=0;for(let{mesh:N,pair:K}of a)if(A(N))for(let Z of K){h.copy(Z).applyMatrix4(N.matrixWorld),h.y-=.23,u.copy(h).project(U);let Y=k/(U.isPerspectiveCamera?Math.max(.01,h.distanceTo(U.position)):1);if(!(u.z<-1||u.z>1||Math.abs(u.x)>1+2*Y/innerWidth||Math.abs(u.y)>1+3*Y/innerHeight)&&(V=Math.max(Y,V),V>25))return 33}return V?V<4?180:V<12?72:48:0}function O(U=document.body.dataset.detail){let k=U!==M;M=U;let V=performance.now(),N=s.matches?g?.4:0:1;w=N?P():0,S&&w>=72&&!g&&(w+=Math.min(1600,Math.max(0,V-S-w))),S=0,y0(V*.001,r,o,N);let K=g?.pose(i.now,r,N);if(y){let Z=Math.max(0,1-(V-y.time)/380)**2;!Z||!N?y=null:y.pattern.pose(y.at,r,N,Z)}return w&&!m&&M!=="refining"&&(m=setTimeout(x,w)),g&&!s.matches&&(c.style.transform="rotate("+Math.round(K*26)+"deg)"),!!w&&!k&&M!=="refining"}l.onclick=async()=>{if(p){_();return}let U=++v;p=!0,R();let k=await i.enable();if(U===v){if(!k){_(),l.title="\u58F0\u97F3\u6682\u4E0D\u53EF\u7528\uFF0C\u70B9\u51FB\u91CD\u8BD5",l.setAttribute("aria-label",l.title);return}clearTimeout(m),y=null,g=_0(),e(!1,!0),x()}},R();let B=()=>e(!1,!0);s.addEventListener("change",()=>{c.style.transform="",B()}),document.addEventListener("visibilitychange",()=>{document.hidden?_():B()}),window.addEventListener("pageshow",B),window.addEventListener("pagehide",_);function D(U){gs(U)!==gs(d)&&g?.refocus(i.now),d=U}return{view:D,frame:O,stop:_}}function E0(n,e){let t=document.createElement("canvas"),i=matchMedia("(prefers-reduced-motion:reduce)"),s=t.getContext("bitmaprenderer");if(!s||!window.createImageBitmap||!t.animate)return{cancel(){},present(){}};t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",t.hidden=!0,n.after(t);let r=0,o=null,a=null,l=0,c=null;function h(){clearTimeout(l),c&&e.deleteSync(c),c=null,a?.cancel(),a=null}function u(){r++,o?.close(),o=null,h(),t.hidden||(t.hidden=!0,s.transferFromImageBitmap(null))}function f(d){if(i.matches||d==="overview"){u();return}let g=o;o=null;let v=++r;if(g){let m=function(){if(c&&e.clientWaitSync(c,0,0)===e.TIMEOUT_EXPIRED){l=setTimeout(m,12);return}h(),a=t.animate([{opacity:1},{opacity:0}],{duration:185,easing:"ease-in-out"}),a.onfinish=p=>{a===p.target&&(t.hidden=!0,s.transferFromImageBitmap(null),a=null)}};h(),t.width=g.width,t.height=g.height,s.transferFromImageBitmap(g),t.hidden=!1,c=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),l=setTimeout(m,12)}d==="refining"&&createImageBitmap(n).then(m=>{r===v?o=m:m.close()}).catch(()=>{})}return{cancel:u,present:f}}var C0={type:"change"},Zu={type:"start"},P0={type:"end"},Dc=new Li,R0=new yn,ib=Math.cos(70*Bt.DEG2RAD),Xt=new z,Mn=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$u=1e-6,Uc=class extends Qo{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fs.ROTATE,MIDDLE:fs.DOLLY,RIGHT:fs.PAN},this.touches={ONE:ds.ROTATE,TWO:ds.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new pn,this._lastTargetPosition=new z,this._quat=new pn().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zi,this._sphericalDelta=new zi,this._scale=1,this._panOffset=new z,this._rotateStart=new je,this._rotateEnd=new je,this._rotateDelta=new je,this._panStart=new je,this._panEnd=new je,this._panDelta=new je,this._dollyStart=new je,this._dollyEnd=new je,this._dollyDelta=new je,this._dollyDirection=new z,this._mouse=new je,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=rb.bind(this),this._onPointerDown=sb.bind(this),this._onPointerUp=ob.bind(this),this._onContextMenu=db.bind(this),this._onMouseWheel=cb.bind(this),this._onKeyDown=hb.bind(this),this._onTouchStart=ub.bind(this),this._onTouchMove=fb.bind(this),this._onMouseDown=ab.bind(this),this._onMouseMove=lb.bind(this),this._interceptControlDown=pb.bind(this),this._interceptControlUp=mb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(C0),this.update(),this.state=gt.NONE}update(e=null){let t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Mn:i>Math.PI&&(i-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Xt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Dc.origin.copy(this.object.position),Dc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Dc.direction))<ib?this.object.lookAt(this.target):(R0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Dc.intersectPlane(R0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$u||this._lastTargetPosition.distanceToSquared(this.target)>$u?(this.dispatchEvent(C0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Mn/60*this.autoRotateSpeed*e:Mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xt.copy(s).sub(this.target);let r=Xt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new je,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function sb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function rb(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function ob(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(P0),this.state=gt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ab(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case fs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=gt.DOLLY;break;case fs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}break;case fs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Zu)}function lb(n){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function cb(n){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(n.preventDefault(),this.dispatchEvent(Zu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(P0))}function hb(n){this.enabled!==!1&&this._handleKeyDown(n)}function ub(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ds.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=gt.TOUCH_ROTATE;break;case ds.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case ds.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=gt.TOUCH_DOLLY_PAN;break;case ds.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Zu)}function fb(n){switch(this._trackPointer(n),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=gt.NONE}}function db(n){this.enabled!==!1&&n.preventDefault()}function pb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ku(n,e){if(e===$h)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Or||e===oa){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Or)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var va=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new yf(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Bi.extractUrlBase(e);o=Bi.resolveURL(c,this.path)}else o=Bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Lr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===N0){try{o[nt.KHR_BINARY_GLTF]=new _f(e)}catch(u){s&&s(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ef(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new nf;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new bf(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new wf;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new Mf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function gb(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tf=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Kt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new us(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ko(h),c.distance=u;break;case"spot":c=new Zo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),_i(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},nf=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Jt}extendParams(e,t,i){let s=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Kt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},sf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},rf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new je(a,a)}return Promise.all(r)}},of=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},lf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Kt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Nt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},cf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},hf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(a[0],a[1],a[2],Kt),Promise.all(r)}},uf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ff=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(a[0],a[1],a[2],Kt),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Nt)),Promise.all(r)}},df=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},pf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},mf=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},gf=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},vf=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},xf=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},yf=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let v=new $e,m=new z,p=new pn,w=new z(1,1,1),M=new ko(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&w.fromBufferAttribute(l.SCALE,y),M.setMatrixAt(y,v.compose(m,p,w));for(let y in l)if(y==="_COLOR_0"){let S=l[y];M.instanceColor=new cs(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Tt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},N0="glTF",ga=12,I0={JSON:1313821514,BIN:5130562},_f=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ga),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==N0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ga,r=new DataView(e,ga),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===I0.JSON){let c=new Uint8Array(e,ga+o,a);this.content=i.decode(c)}else if(l===I0.BIN){let c=ga+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Tf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Tf[h]||h.toLowerCase();if(o[h]!==void 0){let f=i.accessors[e.attributes[h]],d=Kr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let v=d.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(d)},a,c,Kt,f)})})}},wf=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Mf=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},Nc=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,g=e*c,v=g-c,m=-2*d+3*f,p=d-f,w=1-m,M=p-f+u;for(let y=0;y!==a;y++){let S=o[v+y+a],A=o[v+y+l]*h,T=o[g+y+a],R=o[g+y]*h;r[y]=w*S+M*A+m*T+p*R}return r}},vb=new pn,Sf=class extends Nc{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return vb.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},L0={9728:Zt,9729:Rt,9984:Ul,9985:Dr,9986:Os,9987:en},D0={33071:li,33648:_r,10497:On},Ju={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},xb={CUBICSPLINE:void 0,LINEAR:Ls,STEP:Is},Qu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function yb(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ui({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:dn})),n.DefaultMaterial}function Xs(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function _i(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _b(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function bb(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wb(n){let e,t=n.extensions&&n.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ef(t.attributes):e=n.indices+":"+ef(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+ef(n.targets[i]);return e}function ef(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Af(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Mb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Sb=new $e,Ef=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Yo(this.options.manager):this.textureLoader=new Jo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Xs(r,a,s),_i(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Bi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ju[s.type],a=Kr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Je(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Ju[s.type],c=Kr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(d&&d!==u){let p=Math.floor(f/d),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(w);M||(v=new c(a,p*d,s.count*d/h),M=new Er(v,d/h),t.cache.add(w,M)),m=new Cr(M,l,f%d/h,g)}else a===null?v=new c(s.count*l):v=new c(a,f,s.count*l),m=new Je(v,l,g);if(s.sparse!==void 0){let p=Ju.SCALAR,w=Kr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,S=new w(o[1],M,s.sparse.count*p),A=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new Je(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,R=S.length;T<R;T++){let _=S[T];if(m.setX(_,A[T*l]),l>=2&&m.setY(_,A[T*l+1]),l>=3&&m.setZ(_,A[T*l+2]),l>=4&&m.setW(_,A[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=L0[f.magFilter]||Rt,h.minFilter=L0[f.minFilter]||en,h.wrapS=D0[f.wrapS]||On,h.wrapT=D0[f.wrapT]||On,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Zt&&h.minFilter!==Rt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Pt(v);m.needsUpdate=!0,f(m)}),t.load(Bi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),_i(u,o),u.userData.mimeType=o.mimeType||Mb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ir,mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Pr,mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Ui}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let u=s[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ge(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Kt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Nt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=rn);let h=r.alphaMode||Qu.OPAQUE;if(h===Qu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Qu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Jt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new je(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Jt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Jt){let u=r.emissiveFactor;a.emissive=new Ge().setRGB(u[0],u[1],u[2],Kt)}return r.emissiveTexture!==void 0&&o!==Jt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),_i(u,r),t.associations.set(u,{materials:e}),r.extensions&&Xs(s,u,r),u})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return U0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=wb(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=U0(new Ht,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?yb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let v=h[d],m=o[d],p,w=c[d];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new No(v,w):new Lt(v,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Vn.TRIANGLE_STRIP?p.geometry=Ku(p.geometry,oa):m.mode===Vn.TRIANGLE_FAN&&(p.geometry=Ku(p.geometry,Or));else if(m.mode===Vn.LINES)p=new Oo(v,w);else if(m.mode===Vn.LINE_STRIP)p=new Us(v,w);else if(m.mode===Vn.LINE_LOOP)p=new Bo(v,w);else if(m.mode===Vn.POINTS)p=new zo(v,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&bb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),_i(p,r),m.extensions&&Xs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Xs(s,u[0],r),u[0];let f=new Zn;r.extensions&&Xs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ot(Bt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Oi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),_i(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new $e;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Fo(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],v=d.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,w=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",w)),c.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let M=0,y=f.length;M<y;M++){let S=f[M],A=d[M],T=g[M],R=v[M],_=m[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let x=i._createAnimationTracks(S,A,T,R,_);if(x)for(let P=0;P<x.length;P++)p.push(x[P])}let w=new qo(r,void 0,p);return _i(w,s),w})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Sb)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Rr:c.length>1?h=new Zn:c.length===1?h=c[0]:h=new Tt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),_i(h,r),r.extensions&&Xs(i,h,r),r.matrix!==void 0){let u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Zn;i.name&&(r.name=s.createUniqueName(i.name)),_i(r,i),i.extensions&&Xs(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof mn||f instanceof Pt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];vs[r.path]===vs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(vs[r.path]){case vs.weights:c=fi;break;case vs.rotation:c=di;break;case vs.translation:case vs.scale:c=pi;break;default:switch(i.itemSize){case 1:c=fi;break;case 2:case 3:default:c=pi;break}break}let h=s.interpolation!==void 0?xb[s.interpolation]:Ls,u=this._getArrayFromAccessor(i);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+vs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Af(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof di?Sf:Nc;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Tb(n,e,t){let i=e.attributes,s=new Yt;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),a.normalized){let h=Af(Kr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,l=new z;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=Af(Kr[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new _n;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function U0(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Tf[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return rt.workingColorSpace!==Kt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),_i(n,e),Tb(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?_b(n,e.targets,t):n})}var Ln=Uint8Array,Jr=Uint16Array,Ab=Int32Array,F0=new Ln([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),k0=new Ln([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Eb=new Ln([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),O0=function(n,e){for(var t=new Jr(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new Ab(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},B0=O0(F0,2),z0=B0.b,Cb=B0.r;z0[28]=258,Cb[258]=28;var V0=O0(k0,0),Rb=V0.b,R6=V0.r,Pf=new Jr(32768);for(ct=0;ct<32768;++ct)qi=(ct&43690)>>1|(ct&21845)<<1,qi=(qi&52428)>>2|(qi&13107)<<2,qi=(qi&61680)>>4|(qi&3855)<<4,Pf[ct]=((qi&65280)>>8|(qi&255)<<8)>>1;var qi,ct,xa=(function(n,e,t){for(var i=n.length,s=0,r=new Jr(e);s<i;++s)n[s]&&++r[n[s]-1];var o=new Jr(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new Jr(1<<e);var l=15-e;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=e-n[s],u=o[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Pf[u]>>l]=c}else for(a=new Jr(i),s=0;s<i;++s)n[s]&&(a[s]=Pf[o[n[s]-1]++]>>15-n[s]);return a}),ya=new Ln(288);for(ct=0;ct<144;++ct)ya[ct]=8;var ct;for(ct=144;ct<256;++ct)ya[ct]=9;var ct;for(ct=256;ct<280;++ct)ya[ct]=7;var ct;for(ct=280;ct<288;++ct)ya[ct]=8;var ct,H0=new Ln(32);for(ct=0;ct<32;++ct)H0[ct]=5;var ct;var Pb=xa(ya,9,1);var Ib=xa(H0,5,1),Cf=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ni=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Rf=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},Lb=function(n){return(n+7)/8|0},Db=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ln(n.subarray(e,t))};var Ub=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ii=function(n,e,t){var i=new Error(e||Ub[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ii),!t)throw i;return i},Nb=function(n,e,t,i){var s=n.length,r=i?i.length:0;if(!s||e.f&&!e.l)return t||new Ln(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new Ln(s*3));var c=function(_e){var ye=t.length;if(_e>ye){var I=new Ln(Math.max(ye*2,_e));I.set(t),t=I}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,g=e.d,v=e.m,m=e.n,p=s*8;do{if(!d){h=ni(n,u,1);var w=ni(n,u+1,3);if(u+=3,w)if(w==1)d=Pb,g=Ib,v=9,m=5;else if(w==2){var A=ni(n,u,31)+257,T=ni(n,u+10,15)+4,R=A+ni(n,u+5,31)+1;u+=14;for(var _=new Ln(R),x=new Ln(19),P=0;P<T;++P)x[Eb[P]]=ni(n,u+P*3,7);u+=T*3;for(var O=Cf(x),B=(1<<O)-1,D=xa(x,O,1),P=0;P<R;){var U=D[ni(n,u,B)];u+=U&15;var M=U>>4;if(M<16)_[P++]=M;else{var k=0,V=0;for(M==16?(V=3+ni(n,u,3),u+=2,k=_[P-1]):M==17?(V=3+ni(n,u,7),u+=3):M==18&&(V=11+ni(n,u,127),u+=7);V--;)_[P++]=k}}var N=_.subarray(0,A),K=_.subarray(A);v=Cf(N),m=Cf(K),d=xa(N,v,1),g=xa(K,m,1)}else ii(1);else{var M=Lb(u)+4,y=n[M-4]|n[M-3]<<8,S=M+y;if(S>s){l&&ii(0);break}a&&c(f+y),t.set(n.subarray(M,S),f),e.b=f+=y,e.p=u=S*8,e.f=h;continue}if(u>p){l&&ii(0);break}}a&&c(f+131072);for(var Z=(1<<v)-1,Y=(1<<m)-1,ve=u;;ve=u){var k=d[Rf(n,u)&Z],Se=k>>4;if(u+=k&15,u>p){l&&ii(0);break}if(k||ii(2),Se<256)t[f++]=Se;else if(Se==256){ve=u,d=null;break}else{var Ae=Se-254;if(Se>264){var P=Se-257,Pe=F0[P];Ae=ni(n,u,(1<<Pe)-1)+z0[P],u+=Pe}var X=g[Rf(n,u)&Y],J=X>>4;X||ii(3),u+=X&15;var K=Rb[J];if(J>3){var Pe=k0[J];K+=Rf(n,u)&(1<<Pe)-1,u+=Pe}if(u>p){l&&ii(0);break}a&&c(f+131072);var $=f+Ae;if(f<K){var xe=r-K,pe=Math.min(K,$);for(xe+f<0&&ii(3);f<pe;++f)t[f]=i[xe+f]}for(;f<$;++f)t[f]=t[f-K]}}e.l=d,e.p=ve,e.b=f,e.f=h,d&&(h=1,e.m=v,e.d=g,e.n=m)}while(!h);return f!=t.length&&o?Db(t,0,f):t.subarray(0,f)};var Fb=new Ln(0);var kb=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&ii(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},Ob=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function G0(n,e){var t=kb(n);return t+8>n.length&&ii(6,"invalid gzip data"),Nb(n.subarray(t,-8),{i:2},e&&e.out||new Ln(Ob(n)),e&&e.dictionary)}var Bb=typeof TextDecoder<"u"&&new TextDecoder,zb=0;try{Bb.decode(Fb,{stream:!0}),zb=1}catch{}var W0=(n,e)=>n[0]===31&&(n[1]??e?.[0])===139;async function Vb(n,e){let t=n.getReader(),i=[];try{let r=0;for(;r<2;){let{done:o,value:a}=await t.read();if(o)throw Error("\u6A21\u578B\u6570\u636E\u4E0D\u5B8C\u6574");a.length&&i.push(a),r+=a.length}}finally{t.releaseLock()}let s=n.pipeThrough(new TransformStream({start(r){for(let o of i)r.enqueue(o)}}),{signal:e});return W0(...i)&&(s=s.pipeThrough(new DecompressionStream("gzip"),{signal:e})),new Response(s).arrayBuffer()}async function _a(n,e){let t=await fetch(n,{signal:e});if(!t.ok)throw Error("\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B "+t.status);let i;if(t.body&&typeof DecompressionStream=="function")i=await Vb(t.body,e);else{i=await t.arrayBuffer();let s=new Uint8Array(i);if(W0(s)){let r=G0(s);i=r.byteLength===r.buffer.byteLength?r.buffer:r.slice().buffer}}if(i.byteLength<8)throw Error("\u6A21\u578B\u6570\u636E\u4E0D\u5B8C\u6574");return i}async function Hb(n,e){try{return await createImageBitmap(n,{...e,colorSpaceConversion:"none"})}catch{let t=new Image,i=URL.createObjectURL(n);try{return t.src=i,await t.decode(),t}finally{URL.revokeObjectURL(i)}}}function X0(n){let e=[],t;return n.register(i=>({name:"EmbeddedJPEG",loadTexture(s){let{json:r,textureLoader:o,sourceCache:a}=i;if(!o?.isImageBitmapLoader||!a)return;let{source:l}=r.textures[s],c=r.images?.[l];if(c?.mimeType!=="image/jpeg"||a[l])return;let h=r.bufferViews?.[c.bufferView];if(!h||h.extensions||r.buffers[h.buffer].uri)return;let u=new Pt;u.userData={...c.extras,mimeType:c.mimeType},a[l]=Promise.resolve(u);let f=i.getDependency("buffer",h.buffer).then(async d=>{let g=new Uint8Array(d,h.byteOffset||0,h.byteLength);u.image=await Hb(new Blob([g],{type:c.mimeType}),o.options),u.needsUpdate=!0});e.push(f.catch(d=>{t??=d}))}})),async()=>{if(await Promise.all(e),t)throw t}}var q0="";function If(){let n=innerWidth,e=innerHeight,t=document.getElementById("land"),i=document.getElementById("grain");if(!n||!e||q0===n+"x"+e)return;q0=n+"x"+e;let s=Math.min(2,3840/n,3840/e);t.width=n*s,t.height=e*s;let r=t.getContext("2d");r.scale(s,s);let o=r.createRadialGradient(n*.54,e*.3,0,n*.54,e*.31,Math.max(n*.8,e*.58));o.addColorStop(0,"#fffdf4"),o.addColorStop(.56,"#f5f3e866"),o.addColorStop(1,"#dcddd200"),r.fillStyle=o,r.fillRect(0,0,n,e);let a=1056;function l(){return a=Math.imul(a,22695477)+1>>>0,a/4294967296}let c=Array.from({length:8192},()=>l()-.5),h=m=>{let p=Math.floor(m),w=m-p;return c[p]+(c[p+1]-c[p])*w*w*(3-2*w)},u=["#919e9a","#969e98","#7e928b","#889187","#92896f"];for(let m=0;m<u.length;m++){let p=.3+.068*m,w=.655+.027*m,M=r.createLinearGradient(0,p*e,0,e*w);M.addColorStop(0,u[m]),M.addColorStop(1,"#edefe200"),r.fillStyle=M,r.globalAlpha=.25+m*.016,r.beginPath(),r.moveTo(-1,e*w);for(let y=-1;y<=n+1;y+=.7){let S=y/n,A=S*5.5+21+m*8.3,T=.127*h(A)+.074*h(A*2.6)+.043*h(A*6.4)+.019*h(A*17)+.009*h(A*58)+.007*h(A*119),R=p+T+(.19-.037*m)*Math.sin(Math.PI*S);n<620&&(R=.48+(R-.55)*.61),r.lineTo(y,e*R+l()*1.7)}r.lineTo(n+1,e*w),r.closePath(),r.fill()}r.globalCompositeOperation="destination-out";let f=r.createRadialGradient(.5*n,.626*e,.045*e,.5*n,.626*e,Math.min(.61*n,.7*e));if(f.addColorStop(0,"rgba(0,0,0,.88)"),f.addColorStop(1,"rgba(0,0,0,0)"),r.globalAlpha=1,r.fillStyle=f,r.fillRect(0,0,n,e),r.globalCompositeOperation="source-over",n>720){r.strokeStyle="#737a6b",r.globalAlpha=.46,r.lineWidth=1.2,r.lineCap="round";for(let[m,p,w]of[[.804,.22,6.4],[.826,.2,5],[.852,.209,4],[.863,.186,3.1]])r.save(),r.translate(n*m,e*p),r.beginPath(),r.moveTo(-w,-.27*w),r.quadraticCurveTo(-w*.24,-w*.2,0,w*.32),r.quadraticCurveTo(.28*w,-.41*w,w,-.65*w),r.stroke(),r.restore()}i.width=n,i.height=e;let d=i.getContext("2d"),g=d.createImageData(n,e),v=new Uint32Array(g.data.buffer);for(let m=0;m<v.length;m++){let p=20+Math.floor(l()*217);v[m]=3456106496|p*65793}d.putImageData(g,0,0)}var Gb={alignment:"M4 4h16v16H4z M12 2v20 M6 10l2 2-2 2m12-4-2 2 2 2",draw:"M3 4h18v16H3z M6 9h12v7H6z M9 6v12M15 6v12 M6 12h12",photos:"M3 6h15v15H3z M6 3h15v15 M3 17l5-5 4 4 2-2 4 4 M14 10a1 1 0 1 1-2 0 1 1 0 0 1 2 0",listen:"M9 2v2M2 16Q4 13 4.5 8.5C5 3 13 3 13.5 8.5Q14 13 16 16Q9 14 2 16ZM9 15v3.5M9 18.5l1.5 2L9 23l-1.5-2.5Z",day:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 4V1m0 19v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",wide:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",small:"M8 3v5H3m13-5v5h5M3 16h5v5m8 0v-5h5",layers:"M2 8l10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",pins:"M16 9a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M12 13v5M6 18H3v3h18v-3h-3",rotate:"M4 10v4.5h4.5 M4 14Q1 7 12 7Q21 7 21 12Q21 18 9 17 M12 3v4m0 10v4",home:"M3 4v6h6M3.5 10A8.5 8.5 0 1 1 5 17",about:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 7h.01M11 11h1v6h1",main:"M12 2 3 7v10l9 5 9-5V7Z M3 7l9 5 9-5 M12 12v10",south:"M2 9q4 0 7-5h6q3 5 7 5L22 10H2Z M6 10v8m12-8v8M10 18v-5h4v5M3 18h18M2 21h20M12 2v2",east:"M2 9q5-1 10-6 5 5 10 6H2ZM5 9v10h14V9M3 19h18M8 12v4M12 12v4M16 12v4",top:"M2 17q8-5 10-13 3 8 10 13H2ZM12 2v3M9 17l3-12 3 12 M3 20h18",frame:"M2 4h20v3H2z M3 8l3 4h12l3-4 M5 12v9h3v-9 M16 12v9h3v-9 M8 10h8",near:"M1 4h22M3 4v3q0 3 4 3h10q4 0 4-3V4 M7 4v4m10-4v4M5 10q0 5 5 5h4q5 0 5-5M9 15v6m6-6v6M12 4v8",section:"M2 12l10-9 10 9M5 10v11m14-11v11M5 12h14M8 9h8M9 12v9m6-9v9M2 21h20"},ba=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+Gb[n]+'"/></svg>';function Y0(){let n=([t,i],s=!0)=>'<button type="button" id="'+t+'" title="'+i+'" aria-label="'+i+'">'+ba(t)+(s?"<span>"+i+"</span>":"")+"</button>";document.getElementById("tools").innerHTML=[["alignment","\u5B9E\u666F\u53E0\u5408"],["draw","\u56FE\u7EB8\u5BF9\u7167"],["photos","\u56FE\u518C"],["day","\u65E5\u7167"],["listen","\u98CE\u94C3"],["wide","\u5168\u5C4F"]].map(t=>n(t,t[0]!=="wide")).join("");let e=document.getElementById("listen");e.className="interactive",e.querySelector("svg").insertAdjacentHTML("beforeend",'<path class="play" d="M18 6l6 4-6 4Z"/><path class="stop" d="M17.5 6h2v8h-2zM22 6h2v8h-2z"/>'),document.getElementById("stack").innerHTML=[["layers","\u6784\u4EF6\u5206\u5C42"],["pins","\u6784\u4EF6\u6807\u6CE8"],["rotate","\u81EA\u52A8\u65CB\u8F6C"],["home","\u6062\u590D\u5168\u666F"]].map(t=>n(t,!1)).join(""),document.querySelector("nav").innerHTML=[["main","\u5168\u666F"],["south","\u6B63\u9762"],["east","\u4FA7\u9762"],["top","\u5C4B\u9876"],["frame","\u6881\u67F1"],["near","\u6597\u6831"],["section","\u5854\u5185"]].map(([t,i])=>'<button data-preset="'+t+'">'+ba(t)+i+"</button>").join(""),document.getElementById("about").innerHTML=ba("about")+"<span>\u56FE\u5F55\u8BF4\u660E</span>",matchMedia("(pointer:coarse)").matches&&(document.getElementById("help").innerHTML="\u5355\u6307\u65CB\u8F6C<i></i>\u53CC\u6307\u7F29\u653E\u4E0E\u5E73\u79FB")}var Wb=`
  vec3 p=vLocalPoint;
  float u=dot(p.xz,vec2(.70710678));
  float h=p.y-53.48;
  float rail=1.-smoothstep(.027,.034,abs(h-.365));
  float head=smoothstep(.47,.49,h);
  vec2 cut=vec2(u,h);
  float plank=(max(head,rail)>.5?h:u)/.119;
  float pixel=length(fwidth(cut));
  float gap=1.-smoothstep(.002,.006+pixel,.119*abs(fract(plank+.5)-.5));
  float grain=mix(stain(cut*vec2(166.,6.)),stain(cut*vec2(7.,92.)),max(rail,head));
  float crack=1.-smoothstep(.002,.014+pixel,abs(h-.331));
  float timber=(1.+.48*grain+.37*stain(15.*cut)+.23*rail)*(1.-.72*gap)*(1.-.72*crack);
  timber*=1.-.82*smoothstep(.41,.58,h);
  diffuseColor.rgb=vec3(.32,.245,.177)*timber;
`,Xb=`
  vec3 p=vLocalPoint;
  float scale=length(fwidth(p));
  float detail=1.-smoothstep(.008,.073,scale);
  float upper=step(55.55,p.y);
  float drum=1.-step(54.3399,p.y);
  float bearing=atan(p.x,p.z)*1.27323954-.5*upper;
  float side=floor(bearing+.5);
  float along=tan((bearing-side)*.785398163)*1.20710678;
  float u=along+side;
  float z=p.y-54.34;
  vec2 uv=vec2(u,z);
  vec2 pores=p.xz+z*vec2(.63,-.83);
  float speck=stain(pores*117.);
  float chip=stain(pores*47.);
  float patina=mottling(pores*3.7);
  float stainLine=stain(p.xz*15.4+vec2(.87,-.75)*z);
  float course=mix(mix(z*(11./1.16),(z-1.21)*(6./.66),upper),z*(18./1.17),drum);
  // Vary the bedding at a much lower frequency than the broken edges.
  course+=.055*chip+.037*speck+.068*patina+.16*upper*stainLine;
  float row=floor(course);
  float unit=mix(3.,4.,drum);
  float bay=u*unit+.50*mod(row,2.)+.16+.065*chip+.03*speck+.14*sin(7.385*row);
  vec2 offset=fract(vec2(bay,course)+.5)-.5;
  float breadth=mix(.34,.28,drum);
  float stepY=mix(mix(1.16/11.,.11,upper),.065,drum);
  vec2 edges=abs(offset)*vec2(breadth,stepY);
  float w=min(edges.x,edges.y);
  float decay=smoothstep(.09,.47,.66*chip+.52*speck+.53*patina);
  float bevel=1.-smoothstep(.003,.014+.009*decay,w);
  float joint=(1.-smoothstep(.001,.006+.007*decay,w))*detail;
  float block=stain(vec2(mod(floor(bay),unit*8.),row)+35.);
  float soot=smoothstep(.22,.86,z+.17*patina)+.55*upper;
  vec3 fired=mix(vec3(.287,.253,.211),vec3(.55,.391,.235),drum);
  vec3 mineral=mix(vec3(.211,.195,.164),vec3(.645,.552,.421),drum);
  vec3 mortar=mix(vec3(.064,.055,.047),vec3(.76,.71,.59),drum);
  vec3 clay=mix(fired,mineral,clamp(.41+.84*block-.54*patina-.27*stainLine,0.,1.));
  clay*=1.+mix(.75,.37,drum)*block+.32*patina-.19*soot+.15*bevel*detail;
  float salts=smoothstep(.26,.62,.74*speck+.45*patina+.53*chip+.25*bevel);
  clay=mix(clay,mortar*(1.+.25*chip+.44*patina),joint*.84);
  clay+=vec3(.173,.166,.149)*salts*detail;
  float worn=smoothstep(-.29,.23,stainLine+.54*chip+.28*block);
  clay+=vec3(.066,.060,.049)*worn*(1.-drum)*bevel;
  clay*=1.+.20*stainLine+.21*speck+.163*chip;
  // Keep the sheltered brick immediately beneath each lip darker.
  float lip=1.-smoothstep(.003,.036,min(abs(z-1.16),abs(z-1.87)));
  clay*=1.-.26*lip;
  float stoneHeight=detail*(.00072*speck+.0011*chip-.0026*bevel-.0013*joint);
  float stoneRough=.865+.085*decay+.038*chip-.039*stainLine;
  diffuseColor.rgb=clay;
`,qb=`
  vec3 dx=-dFdx(vViewPosition),dy=-dFdy(vViewPosition);
  vec3 tx=cross(dy,normal),ty=cross(normal,dx);
  float det=dot(dx,tx);
  vec3 grad=sign(det)*(dFdx(stoneHeight)*tx+dFdy(stoneHeight)*ty)/max(1e-12,abs(det));
  normal=normalize(normal-grad*min(1.,.43/max(1e-7,length(grad))));
`;function j0(n){let e=n.userData.seat==="closure",t=n.userData.seat==="corbel";n.map=n.normalMap=n.metalnessMap=n.roughnessMap=null,n.metalness=0,n.roughness=.9,n.customProgramCacheKey=()=>"spire-"+n.userData.seat,n.onBeforeCompile=i=>{ht(i),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",e?Wb:Xb),!e&&(i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=stoneRough;
    `).replace("#include <normal_fragment_maps>",qb),t&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
        float cup=step(56.2501,p.y);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.067,.045,.031)*(1.+.49*patina+.16*speck),cup);
        stoneHeight*=1.-cup;
        #include <color_fragment>
      `).replace("#include <metalnessmap_fragment>",`
        float metalnessFactor=.56*cup;
        roughnessFactor=mix(roughnessFactor,.69,cup);
      `)))}}var $0=`
  ${Wi}
  float repair=smoothstep(.678,.706,vMapUv.y)*(1.-smoothstep(.783,.809,vMapUv.y));
  vec3 clay=vec3(.224,.238,.240);
`,Fc=`
  ${Wi}
  bool summit=vLocalPoint.y>45.;
  float repair=max(.93*vSeat,summit ? .93 : (vLocalPoint.y>37. ? .64 : 0.));
  vec3 clay=vec3(.387,.382,.353);
  float atFoot=vLocalPoint.y<13.?18.699:vLocalPoint.y<19.?16.158:
      vLocalPoint.y<28.?15.361:vLocalPoint.y<37.?14.462:13.310;
  vec2 foot=vec2(dot(vLocalPoint.xz,vec2(.38268343,.92387953))-atFoot,
                 dot(vLocalPoint.xz,vec2(.92387953,-.38268343)));
  // The short end uses transverse UVs instead of the long face's radial U.
  // Continue the fired grain across the two arrises of that return.
  float returnEdge=1.-smoothstep(.009,.082,abs(foot.x));
  repair=max(repair,.56*returnEdge);
  float contact=1.-smoothstep(.76,1.50,length(foot/vec2(.119,.083)));
  // The rolls sit over the lower edge, the cover laps the upper one.
  // The stack has 6, 6, 7, 8, 3 and 1 courses. Its V coordinate is
  // always one sixth per course. A fixed factor of 2 was putting the
  // cap's contact halfway down the long lower stacks.
  float courses=vLocalPoint.y<19.?6.:vLocalPoint.y<28.?7.:
                vLocalPoint.y<37.?8.:summit?1.:3.;
  float rise=-vMapUv.y*6./courses;
  float overlap=.28*smoothstep(.80,1.,rise)+.24*(1.-smoothstep(.27,.54,rise));
  clay*=1.-mix(overlap,.51*contact,vSeat);
  // Keep the shallow beds legible even where the vertically stretched
  // sheet is suppressed. Never print transverse grooves on the flat lid.
  float pointing=(1.-vSeat)*detail;
  // V is measured in sixths. Let patches of lime bridge some of the
  // side joints but retain contact on the lowest course.
  float patinaRise=1.-smoothstep(.09,.44,rise);
  float wornBed=smoothstep(-.30,.37,mineral+.60*chips-.34*pores);
  clay*=1.+pointing*(.084*rim-.21*hollow)*(.46+.68*wornBed);
  clay*=1.-.23*stainEdge*patinaRise;
  clay=mix(clay,vec3(.525,.462,.347),.36*salt);
`,Z0=`
  vec2 flank=vec2(radial+.34*acrossHip,vLocalPoint.y-.77*acrossHip);
  float flakeDust=stain(flank*39.);
  float pitDust=stain(flank*164.);
  chips=mix(chips,flakeDust,.76);
  pores=mix(pores,pitDust,.84);
  salt=smoothstep(.05,.43,mineral+.62*chips+.43*pores);
  stainEdge=smoothstep(.048,.48,-mineral+.48*chips-.41*pores);
`,Yb=`
  ${Wi}
  ${Lc}
  ${Z0}
  float repair=vApron.x>0. ? 0. : mix(.71,.965,smoothstep(.13,.207,acrossHip));
  // The original profile stores V relative to the top of the bedding.
  // Carry fractured lime over the shoulder, darken the damp lower arris
  // and retain a small contact shadow directly under the foot tile.
  float sideWall=smoothstep(.143,.21,acrossHip);
  float drop=-1.17*vMapUv.y;
  float water=step(-1.,vMapUv.y)*smoothstep(.068,.177,drop+.036*chips+.036*mineral);
  float seam=(1.-smoothstep(.002,.049,abs(drop+.016*chips)))*(1.-smoothstep(0.,.24,tip));
  vec3 clay=diffuse*mix(vec3(.412,.396,.356),vec3(.302,.294,.273),sideWall);
  clay*=1.-.19*wetJoint-.14*stainEdge-.24*water-.24*seam;
  clay=mix(clay,vec3(.477,.438,.362),.53*salt*(1.-.77*water));
`,jb=`
  vec3 kiln=vTowerPoint;
  float firing=mineral;
  float dust=chips;
  float pits=pores;
  float chipped=stain((kiln.xy+kiln.z*vec2(-.63,.84))*427.);
  float crust=smoothstep(.13,.49,.64*dust+.46*pits+.38*firing);
  clay*=vec3(1.)+vec3(.48,.34,.19)*firing+.32*dust+.28*pits+.17*chipped;
  clay=mix(clay,vec3(.553,.523,.459),.36*crust);
  diffuseColor.rgb=mix(diffuseColor.rgb,clay,repair);
`;function $b(n){n.customProgramCacheKey=()=>"hip-clay",n.onBeforeCompile=e=>{ht(e),e.uniforms.crownTile={value:n.name==="cap2_ceramic47"},e.fragmentShader=`uniform bool crownTile;
`+e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      ${Wi}
      ${t0}
      ${Z0}
      float wear=mineral+.43*chips;
      float scale=pores;
      float bleed=smoothstep(.06,.43,wear+.49*scale);
      float flake=smoothstep(.09,.41,-scale-.4*wear);
      // The rounded tile is unwrapped along the ridge, but the nose has
      // a separate vertical chart. Transverse distance in metres crosses
      // that seam, including the mirrored half of the foot roll.
      float transverse=acrossHip;
      float nose=step(1.,vMapUv.y);
      float edge=crownTile?smoothstep(.073,.123,transverse):smoothstep(.153,.203,transverse);
      float bridge=(crownTile?.24:.53)+.26*edge+.16*nose;
      vec3 body=mix(vec3(.36,.352,.328),vec3(.30,.312,.306),float(crownTile));
      body*=1.+.28*wear+.23*scale;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*body,bridge);
      if(crownTile){
        float streak=stain(vec2(radial*3.61,vLocalPoint.y*.92+sideId));
        diffuseColor.rgb*=vec3(.978,1.017,1.026)*(1.+.24*streak+.29*wear);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.467,.441,.384),.32*bleed);
      }else{
        diffuseColor.rgb*=vec3(.901,.951,.988)*(1.+.43*wear+.17*scale);
        diffuseColor.rgb*=1.-.17*flake;
      }
      // The two foot rolls are separate pieces, whereas the crown goes
      // over the centreline. Use one firing on its nose and both flanks.
      float leftFoot=(!crownTile && vLocalPoint.x<.41421356*vLocalPoint.z)?81.:0.;
      float hipTone=textureLod(firingField,(vec2(hipSeed+leftFoot,piece*43.+7.)+.5)/256.,0.).r-.5;
      float dull=visiblePiece*(.29*hipFire-.14*nose);
      diffuseColor.rgb*=vec3(1.+dull)+vec3(.37,.048,-.36)*hipTone*visiblePiece;
      float weathered=clamp(salt*(.33+.28*edge+.17*nose)+.11*bleed,0.,.79);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.521,.472,.368)*(1.+.28*chips+.19*pores),weathered);
      diffuseColor.rgb*=1.-.23*stainEdge*(crownTile?.5:.91)+.17*chips;`).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(mix(roughnessFactor,.853,bridge)+.07*bleed+.074*flake+.077*weathered+.079*hipFire*visiblePiece-(crownTile?.04:0.),.72,.97);
    `).replace("#include <normal_fragment_maps>",`
      // Preserve the rounded profile and break the tangent-space texture
      // discontinuity with a shared, fine-scale pitted normal.
      vec3 clayNormal=normalize(normal+mat3(viewMatrix)*vec3(scale,wear,scale-wear)*.074);
      #include <normal_fragment_maps>
      normal=normalize(mix(normal,clayNormal,bridge)
                       +mat3(viewMatrix)*vec3(pores,-pores,chips)*(.091+.067*weathered));
    `)}}function K0(n){if(!n.map||!n.normalMap)return;if(n.name==="cap2_ceramic47"||n.name==="trim_lime46")return $b(n);let e=n.name==="beast"?$0:n.name==="course"?Fc:n.name==="ridge_lime44"&&n.roughnessMap&&n.metalnessMap?Yb:null;if(!e)return;let t=n.onBeforeCompile;n.customProgramCacheKey=()=>"ridge-"+n.name,n.onBeforeCompile=(i,s)=>{if(t.call(n,i,s),e===$0&&ht(i),e===Fc){let r=`varying float vSeat;
`;i.vertexShader=r+i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        // Only the horizontal closures have both edges at |v|=.38.
        vSeat=1.-step(.003,abs(abs(uv.y)-.38));
      `),i.fragmentShader=r+i.fragmentShader}i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",e+jb+(e===Fc?`
        // Replace the strip's diagonal vertex ramp with the shadow of
        // the upper course. Preserve the contact of the horizontal seat.
        vec3 mortarColour=diffuseColor.rgb;
        #include <color_fragment>
        float courseOcclusion=.777-.14*pointing*hollow-.067*overlap;
        diffuseColor.rgb=mix(diffuseColor.rgb,mortarColour*courseOcclusion,.39*(1.-vSeat));
      `:`
#include <color_fragment>`)).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.849+.058*pits+.07*dust+.057*crust,repair);
      `).replace("#include <normal_fragment_maps>",`
        // A shallow irregularity in tower space, independent of the
        // atlas tangents at the seam. Mip filtering damps it with distance.
        vec3 firedNormal=normalize(normal+mat3(viewMatrix)*vec3(pits,chipped,dust)*.112);
        #include <normal_fragment_maps>
        normal=normalize(mix(normal,firedNormal,repair));
        ${e===Fc?`
        // Lift just the surviving edges of the beds. Minification already
        // fades both the mask and the corresponding colour.
        normal=normalize(normal+mat3(viewMatrix)*vec3(0.,.105*pointing*(rim-hollow),0.));
        `:""}
      `)}}var Zb=`
  // The 2304-pixel railing atlas is laid out by joinery type. The fifth
  // deck shows honey-coloured boards even in shade (E and SE views).
  float cosine=dot(vLocalPoint.xz,vTowerPoint.xz)/max(1.,dot(vLocalPoint.xz,vLocalPoint.xz));
  float south=smoothstep(.81,.99,cosine);
  float upper=step(41.,memberHeight);
  float third=step(23.,memberHeight)-step(32.,memberHeight);
  float fourth=step(32.,memberHeight)-upper;
  float lowerSouth=(1.-step(23.,memberHeight))*south;
  float raw=clamp(.74*upper+.58*lowerSouth+.11+.15*stock+.42*flank+.29*agePatch,0.,1.);
  float bareEdge=smoothstep(.11,.38,loss+.38*pit+.12*threads);
  vec3 onGrain=vec3(1.48,.892,.638);
  vec3 straw=vec3(1.71,.925,.432);
  vec3 oxide=vec3(1.91,.735,.534);
  vec3 ashWood=vec3(1.16,1.015,.895);
  if(woodBand<480.){
    // Thin horizontal remnants of the red wash on the third and fourth
    // balcony. Weathered silver strips follow the actual board fibres.
    float scar=stain(board*vec2(3.8,159.)+stock);
    float seam=smoothstep(.21,.47,scar+.5*flank+.22*threads+.19*pit);
    float rubLine=smoothstep(.48,.76,abs(vRail.z-.25)*3.1+.24*seam+.25*flank);
    vec3 face=mix(oxide,straw*1.63,raw);
    face=mix(face,ashWood*1.31,(.17+.37*third+.26*fourth)*max(rubLine,max(seam,bareEdge)));
    stockColour=mix(stockColour,valueWood*face,.75);
    stockColour*=1.06+.12*scar+.22*seam+.23*fourth+.13*third;
    grainRough+=.045*raw+.08*seam;
  }else if(woodBand<928.){
    // The worn top of the rounded handrail is smoother than its underside.
    float rub=crown*smoothstep(-.43,.20,loss+.33*flank);
    vec3 hand=mix(mix(oxide,onGrain,raw),ashWood*1.55,rub*.77);
    stockColour=mix(stockColour,valueWood*hand,.69);
    stockColour*=1.13+.08*flank;
    grainRough-=.13*rub;
  }else if(woodBand<1232.){
    float rub=smoothstep(.20,.61,loss+.24*scuff+.24*lipWear);
    stockColour=mix(stockColour,valueWood*mix(mix(oxide*1.13,onGrain*1.28,raw),ashWood*1.43,rub),.73);
    grainRough-=.084*rub;
  }else if(woodBand<1584.){
    // Posts lose paint on the head, with streaks down the vertical grain.
    float crownLoss=1.-smoothstep(.01,.19,vRail.y+.044*flank+.019*pit);
    float wearPost=clamp(.66*bareEdge+.66*crownLoss+.16*raw,0.,1.);
    stockColour=mix(stockColour,valueWood*mix(oxide,ashWood*1.48,wearPost),.70);
    grainRough+=.07*wearPost;
  }else if(woodBand<1940.){
    stockColour=mix(stockColour,valueWood*mix(onGrain,straw*1.16,.60+.30*raw),.68);
    stockColour*=1.16+.13*flank;
  }else{
    stockColour=mix(stockColour,valueWood*mix(ashWood*1.24,onGrain,.66-.51*bareEdge),.49);
    grainRough+=.076;
  }
`,Lf=`
  // Positions are in the unrotated bay. Keep the inner ring and its
  // painted ceilings untouched. Differentiate outer arms from wall arms.
  float reach=smoothstep(.13,1.40,vLocalPoint.z-wallRadius+.16*agePatch);
  // Worn balcony arms meet sheltered beams at different heights.
  vec4 seatDist=abs(vec4(memberHeight+.055*agePatch)-vec4(17.4,26.135,34.895,42.85));
  vec4 exposure=1.-smoothstep(vec4(.59,.65,.60,.54),vec4(.92,.98,.92,.87),seatDist);
  float atSeat=dot(exposure,vec4(1.));
  float endWood=1.-vSeason.w;
  float fibres=smoothstep(-.14,.39,loss+.33*flank+.17*threads+.20*reach);
  float stainRed=smoothstep(.06,.50,.33*stock-.71*agePatch-.84*flank+.21*pit+.18*(1.-reach));
  float rub=clamp(.36*reach+.22*atSeat+.35*fibres+.26*endWood,0.,1.);
  vec3 coolCut=vec3(1.225,1.00,.836);
  vec3 honey=vec3(1.635,.947,.496);
  vec3 root=mix(vec3(1.48,.89,.664),vec3(1.91,.672,.49),stainRed*.74);
  vec3 exposed=mix(root,honey,rub);
  exposed=mix(exposed,coolCut,(.32*endWood+.09)*fibres);
  float warmth=mix(1.09,1.72,rub)+.13*atSeat;
  stockColour=mix(stockColour,valueWood*exposed*warmth,.81);
  stockColour*=1.+.15*flank+.16*threads+.17*agePatch;
  grainRough+=.057*fibres+.07*endWood-.04*stainRed;
`,Kb=`
  float raw=smoothstep(.16,.51,loss+.36*scuff+.19*pit);
  vec3 stained=vec3(1.69,.798,.641);
  vec3 fresh=vec3(1.51,.985,.574);
  vec3 wash;
  if(tag<2.5){
    // Side stiles retain the dark vermilion stain. Rails and shoulders
    // expose more unpainted wood across the joints.
    wash=mix(stained,fresh*1.16,clamp(.15+.32*step(1.5,tag)+.53*raw+.36*bleach,0.,1.));
    grainRough-=.06*clean;
  }else if(tag<4.5){
    float barePanel=tag>3.5?.28:.64;
    wash=mix(stained,fresh,barePanel+.26*raw)*1.08;
    grainRough+=.05*raw;
  }else if(tag<5.5){
    wash=fresh*1.22;
  }else{
    wash=mix(vec3(1.57,.898,.67),vec3(1.29,1.,.807),.35+.54*raw);
    wash*=1.29+.085*stock;
    grainRough+=.044;
  }
  stockColour=mix(stockColour,valueWood*wash,.74);
`,Jb=`
  float peeled=smoothstep(.16,.53,.75*loss+.35*pit+.21*flank+.14*threads);
  vec3 paint=mix(vec3(1.824,.709,.621),vec3(1.38,.951,.823)*1.19,peeled);
  stockColour=mix(stockColour,valueWood*paint,.79)*(1.125+.10*flank);
  grainRough+=.091*peeled-.047;
`,J0=`
  float stripped=smoothstep(.07,.46,loss+.31*flank+.22*pit);
  float gap=(memberHeight<11.?7.842:memberHeight<16.?12.361:memberHeight<25.?21.102:
             memberHeight<34.?29.864:memberHeight<42.?38.575:46.313)-memberHeight;
  float beam=(1.-smoothstep(.31,.41,gap))*(1.-smoothstep(.082,.14,vLocalPoint.z-wallRadius));
  float nearJoint=1.-smoothstep(.01,.13,abs(gap)+.015*pit);
  float plate=smoothstep(-.052,.049,-gap+.018*agePatch+.011*scuff);
  // An exposed column head keeps its vertical streaks across the
  // height of the bearing board. Only the beam takes the horizontal wash.
  plate*=1.-smoothstep(.10,.20,vLocalPoint.z-wallRadius);
  vec3 redwood=mix(vec3(1.89,.719,.647),vec3(1.72,.763,.662),beam);
  vec3 barePost=mix(vec3(1.27,1.,.875),vec3(1.37,.986,.751),plate);
  vec3 surfaceWood=mix(redwood,barePost*1.33,stripped*(.70+.24*plate));
  stockColour=mix(stockColour,valueWood*surfaceWood,.67);
  stockColour*=1.105+.09*flank+.10*agePatch-.06*nearJoint;
  grainRough+=.078*stripped-.034;
`,Qb=`
  // Runnels run down the post, not around the grain. Preserve the dark
  // footing, and keep exposed fibres cooler than the red paint above.
  float strip=smoothstep(.11,.43,.36*flakes+.53*streak+.42*loss+.12*fine+.15*east);
  float stripped=clamp(.71*strip+.39*bare+.28*base,0.,1.);
  vec3 patinaPost=mix(vec3(1.62,.803,.676),vec3(1.235,.992,.87)*1.15,stripped);
  stockColour=mix(stockColour,valueWood*patinaPost,.60);
  stockColour*=1.+.084*threads+.067*streak;
  // Grey splash mark above the stone foot, interrupted by vertical splits.
  float wick=1.-smoothstep(.08,.24,h+.13*streak+.036*fine+.12*flakes);
  float chalk=wick*smoothstep(-.18,.48,.51*flakes+.78*streak+.31*fine);
  stockColour=mix(stockColour,vec3(1.10,1.,.93)*valueWood,.44*wick);
  stockColour+=vec3(.034,.033,.032)*chalk;
  grainRough+=.13*stripped-.048+.069*chalk;
`,Q0=`
  float apron=1.-smoothstep(.25,1.05,vLocalPoint.z-wallRadius);
  float raw=smoothstep(.07,.42,loss+.27*pit+.22*flank);
  float remnants=smoothstep(.15,.45,flank+.69*stock+.54*agePatch-.42*raw);
  vec3 dry=vec3(1.53,.901,.55);
  vec3 worn=mix(dry,vec3(1.29,.99,.856)*1.26,raw*.81);
  vec3 pig=mix(worn,vec3(1.94,.699,.475),apron*(.18+.54*remnants));
  stockColour=mix(stockColour,valueWood*pig,.68);
  stockColour*=1.16+.10*stock+.118*agePatch;
  grainRough+=.07*raw;
`,e4=jr.map(({base:n,h:e,cap:t,n:i,oxide:s})=>`vec4(${(n+e).toFixed(5)},${((t+.035-e)/i).toFixed(6)},${i}.,${s})`),t4=`
  vec4 course=${e4.map((n,e)=>e===5?n:`memberHeight<${[11,16,25,34,42][e]}.?${n}:`).join(`
    `)};
  float faceDepth=vLocalPoint.z-wallRadius;
  float heightOnStack=memberHeight-course.x;
  float footprint=max(.0007,fwidth(heightOnStack));
  // Do not sweep the wash across a cantilever turning out of the wall.
  float frontFace=smoothstep(.95,.997,vTimberNormal.z);
  float band=smoothstep(-.021,.008,heightOnStack)*
    (1.-smoothstep(-.036,.0,heightOnStack-course.y*course.z));
  float face=frontFace*band*smoothstep(.041,.050,faceDepth)*(1.-smoothstep(.097,.113,faceDepth));
  face*=1.-smoothstep(.19,.42,cornerColour.g);
  float seat=frontFace*smoothstep(.11,.128,faceDepth)*(1.-smoothstep(.15,.172,faceDepth))*
    smoothstep(-.15,-.04,heightOnStack)*step(heightOnStack,course.y*course.z);
  if(face+seat>0.){
    float pitch=course.y;
    float row=clamp(floor(heightOnStack/pitch),0.,course.z-1.);
    float plank=heightOnStack-row*pitch;
    float span=pitch-.035;
    float widthAA=min(.042,footprint);
    float detail=1.-smoothstep(.007,.04,footprint);
    float edge=min(plank,span-plank);
    float gap=1.-smoothstep(-.005-widthAA,.003+widthAA,edge);
    float tooth=.019*agePatch+.013*scuff+.009*pit+.012*threads;
    float rim=detail*(1.-smoothstep(.001,.013,abs(edge+tooth*.25-.004)));
    // Preserve the original grain and block contact. The base rush of
    // ochre shows at worn lips underneath a discontinuous red layer.
    float flake=.63*bloom+.57*flank-.37*agePatch+.26*threads+.33*scuff+.23*pit;
    float dy=abs(plank-.736*span+tooth);
    float width=min(.039,.135*span);
    float wash=(1.-smoothstep(.37*width,1.33*width+widthAA,dy))*(1.-gap);
    float red=wash*course.w*smoothstep(-.36,.125,flake);
    float ochre=(1.-smoothstep(width,1.47*width+widthAA,dy))*
      smoothstep(-.4,.16,flake+.21*loss)*(1.-red)*course.w;
    float aged=smoothstep(-.14,.47,flank+.45*bloom+.43*threads);
    vec3 timber=stockColour*vec3(1.53,1.44,1.27);
    timber+=vec3(.027,.014,.006)*(.68+aged+.53*agePatch);
    timber=mix(timber,timber*vec3(1.26,1.04,.85)+vec3(.04,.016,.004),.69*ochre);
    timber=mix(timber,vec3(.108,.017,.006)+timber*vec3(1.66,.73,.58),red);
    timber*=1.-.37*gap+.31*rim;
    stockColour=mix(stockColour,timber,face);
    float scoured=smoothstep(-.32,.40,.67*loss+scuff+.31*pit);
    vec3 shoulder=mix(stockColour*vec3(1.35,1.14,.86),valueWood*vec3(1.96,1.36,.87),scoured);
    stockColour=mix(stockColour,shoulder,seat);
    grainRough+=face*(.064*aged-.082*red+.055*gap-.076*rim)+.083*seat*scoured;
  }
`,e1=new Map([["porch",Qb],["balustrade",Zb],["puzuo",Lf],...["post","red"].map(n=>[n,J0]),...["post_red61","red_red62","postlit_red66"].map(n=>[n,Jb]),...["cedar_wood63","timber_wood64","edge_wood65"].map(n=>[n,Kb]),...["timber","timber_wood55","cedar","under","edge"].map(n=>[n,Q0])]),n4=[...new Set(e1.values())];function t1(n){let e=n.userData.surface,t=e1.get(["porch","balustrade","puzuo"].includes(e)?e:n.name);if(!t)return{id:-1,code:""};let i=t===J0||t===Q0||t===Lf,s=n.name==="timber"||t===Lf;return{id:n4.indexOf(t)+(s?"-courses":""),code:`
    {
      float memberHeight=vLocalPoint.y;
      float wallRadius=memberHeight<11.?14.9825:memberHeight<16.?11.5375:
        memberHeight<25.?11.037:memberHeight<34.?10.6585:memberHeight<42.?10.2255:9.638;
      float outerStock=${i?"smoothstep(-1.1,-.34,vLocalPoint.z-wallRadius)":"1."};
      float valueWood=dot(diffuseColor.rgb,vec3(.30,.56,.14));
      vec3 stockColour=diffuseColor.rgb;
      ${t}
      ${s?t4:""}
      diffuseColor.rgb=mix(diffuseColor.rgb,stockColour,outerStock);
      grainRough*=outerStock;
    }
  `}}function Df(){let t=new Uint8ClampedArray(2097152),i=32887;function s(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}for(let o=0;o<t.length;o+=4)t[o]=t[o+1]=128;function r(o,a,l,c,h){for(let u=0;u<a;u++){let f=s()*1024|0,d=l*(.18+.82*s())|0,g=c*(.25+.75*s()),v=(s()-.5)*.037,m=h*(o===2?.65+.35*s():2*s()-1),p=s()*512,w=.65;for(let M=0;M<d;M++){let y=f+M&1023,S=M/d;p+=v+.19*(s()-.5),w=.91*w+.09*s();let A=g*(.22+w)*4*S*(1-S);for(let T=Math.floor(p-A);T<=p+A+1;T++){let R=((T&511)*1024+y<<2)+o,_=Math.min(1,Math.max(0,A+.5-Math.abs(T-p))/(o===1?1+A*.73:1));t[R]+=m*_*(.71+.29*s())}}}}r(1,210,340,17,106),r(1,1200,145,4,83),r(0,3600,208,1.65,156),r(0,7600,35,1.25,118),r(2,26,548,3.05,255),r(2,101,158,1.43,230);for(let o=0;o<t.length;o+=4){let a=o-4096&t.length-1,l=o+4*1024&t.length-1;t[o+3]=128+(t[a]-t[l])*.33+(t[l+2]-t[a+2])*.48}return{pixels:new Uint8Array(t.buffer),w:1024,h:512}}function Uf({pixels:n,w:e,h:t}){let i=new Rn(n,e,t);return i.wrapS=i.wrapT=On,i.minFilter=en,i.magFilter=Rt,i.anisotropy=4,i.generateMipmaps=!0,i.needsUpdate=!0,{value:i}}var wa;async function s1(){if(wa)return;let n,e;try{let t=`const result=(${Df})();postMessage(result,[result.pixels.buffer])`;e=URL.createObjectURL(new Blob([t],{type:"text/javascript"})),n=new Worker(e);let i=await new Promise((s,r)=>{n.onmessage=o=>s(o.data),n.onerror=n.onmessageerror=r});wa??=Uf(i)}catch{wa??=Uf(Df())}finally{n?.terminate(),e&&URL.revokeObjectURL(e)}}var n1=`varying vec4 vSeason;
`;function i4(n,e){return`
    #include <uv_vertex>
    vec2 axis=vec2(0.,1.);
    #ifdef USE_INSTANCING
      axis=instanceMatrix[2].xz;
    #endif
    ${e?"axis=(mat3(modelMatrix)*vec3(axis.x,0.,axis.y)).xz;":""}
    vec2 shift=fract(mat2(4.37,1.84,-.33,2.71)*(axis-vec2(0.,1.)));
    float sideGrain=${n==="puzuo"?"1.-step(.75,uv.y)":n==="balustrade"?"1.-step(1940.,2304.*uv.y)":"1."};
    vec2 offsetWood=${n==="porch"?"vec2(0.,shift.y)":n==="puzuo"||n==="balustrade"?"vec2(shift.x*sideGrain,0.)":"shift"};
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
  `}var i1=`
  float silver=smoothstep(.08,.51,loss);
  vec3 patina=mix(vec3(1.07,.987,.91),vec3(.91,1.05,1.13),silver);
  diffuseColor.rgb*=mix(patina,vec3(.86,.84,.82),1.-vSeason.w);
  // Dust in the grain breaks up the long bright stripes on the cheeks.
  float dust=smoothstep(.14,.64,loss+.12*pit);
  diffuseColor.rgb*=1.+.32*dust+.18*pit+.11*scuff;
`,r1=`
  float silver=smoothstep(.22,.55,loss+.16*pit);
  float lightnessWood=dot(diffuseColor.rgb,vec3(.30,.55,.15));
  vec3 undercoat=lightnessWood*vec3(1.56,1.35,1.14);
  diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.015,.951,.96),undercoat,.68*silver);
  diffuseColor.rgb*=1.+.17*pit+.22*smoothstep(.51,.84,loss+.42*pit);
`,s4=`
  float silver=smoothstep(-.09,.38,loss+.46*bare-.27+.11*east);
  // Sheltered paint ends unevenly where the post enters the architrave.
  float neck=smoothstep(3.55,3.64,h-.14*loss-.095*flakes-.10*vSeason.z);
  float exposedLight=dot(diffuseColor.rgb,vec3(.26,.59,.15));
  diffuseColor.rgb=mix(diffuseColor.rgb,exposedLight*vec3(1.55,1.41,1.27),
    silver*(1.-neck)*(.76-.31*base));
  diffuseColor.rgb*=mix(vec3(1.),vec3(.56,.48,.49),neck);
`,r4=`
  float crown=1.-smoothstep(.006,.055,abs(vRail.y));
  float lipWear=1.-smoothstep(.002,.021,abs(vRail.y-.44));
  loss+=.46*max(crown,lipWear)*vSeason.w;
  ${r1}
`,o1=new Map([["wood",[i1,".25"]],["puzuo",[i1,".25"]],["balustrade",[r4,".25"]],["red",[r1,"(.29+.25*silver)"]],["porch",[s4,".71"]]]);function o4(n,e,t){let[i,s]=o1.get(n);return`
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
    ${t?`
      // At a rolled joint a new face may start on a different atlas strip.
      // Cross-fade the *wear*, not the contact colour or the knot detail.
      // Align new wear on the same piece in tower space. Avoid drawing
      // a deep UV-aligned check right up to a cut or across a return.
      float wrap=smoothstep(.08,.98,vRollWear);
      vec2 returnUV=vec2(vTowerPoint.x+.57*vTowerPoint.z,vLocalPoint.y-.055*vTowerPoint.z);
      float wrapFibre=stain(returnUV*vec2(4.8,83.));
      stock=mix(stock,.72*bloom,.87*wrap);
      flank=mix(flank,wrapFibre,.80*wrap);
      agePatch=mix(agePatch,knot,.75*wrap);
      pit=mix(pit,fork,.81*wrap);
      scuff=mix(scuff,.51*wrapFibre+.49*fork,.74*wrap);
      threads=mix(threads,wrapFibre,.66*wrap);
      loss=mix(loss,.78*bloom+.49*pit+.28*scuff,.80*wrap);
      grainAge.b*=1.-.89*max(wrap,edgeFibres);
      grainAge.a=mix(grainAge.a,.502,.63*max(wrap,edgeFibres));
    `:""}
    ${i}
    float grainRough=0.;
    ${e}
    float checkWood=min(1.,grainAge.b*(.94+.70*pit+.48*scuff))*vSeason.w;
    float threadWood=(threads*${s}+.15*scuff)*vSeason.w;
    diffuseColor.rgb*=max(.33,1.+.15*stock+.29*bloom+.14*flank+.21*agePatch+threadWood);
    diffuseColor.rgb*=1.-.79*checkWood;
  `}function a1(n){let{surface:e,nominalRepeatMetres:t}=n.userData;if(!n.map||e!=="end"&&!o1.has(e))return;e==="puzuo"&&n.normalScale.multiplyScalar(.66),e==="balustrade"&&n.normalScale.multiplyScalar(.8);let i=n.onBeforeCompile,s=n.customProgramCacheKey(),r=t1(n);n.customProgramCacheKey=()=>s+"-season-"+e+r.id,n.onBeforeCompile=function(o,a){if(i.call(this,o,a),o.uniforms.firingField||ht(o),e==="end"){o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        diffuseColor.rgb*=1.+.48*stain(3.9*vTowerPoint.xz+vLocalPoint.y);
      `);return}o.uniforms.repeatMetres={value:t},wa??=Uf(Df()),o.uniforms.seasoning=wa,o.vertexShader=`uniform vec2 repeatMetres;
`+n1+o.vertexShader.replace("#include <uv_vertex>",i4(e,/^(post_red61|red_red62|cedar_wood63|timber_wood64|edge_wood65|postlit_red66)$/.test(n.name))),e==="puzuo"&&(o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float intact=smoothstep(.052,.245,sampledDiffuseColor.g);
      float outer=smoothstep(7.4,8.8,vLocalPoint.z);
      vec3 wornWood=mix(sampledDiffuseColor.rgb,vec3(.375,.289,.211),(.34+.36*intact)*(1.-.44*outer));
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*wornWood,vSeason.w);
    `)),o.fragmentShader=`uniform sampler2D seasoning;
`+n1+o.fragmentShader.replace("#include <color_fragment>",o4(e,r.code,Gr(n))).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+grainRough+.09*silver+.17*checkWood-.035*stock,.46,1.);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        #ifdef USE_NORMALMAP_TANGENTSPACE
          normal=normalize(normal+tbn[1]*((grainAge.a-.502)*.44*vSeason.w));
        #endif
      `)}}var l1=`varying vec2 vSkirt;
varying vec4 vOpenings;
`,a4=`
  vSkirt=vec2(0.);
  vOpenings=vec4(0.);
  if(position.z>12.73&&normal.z>.99){
    // Classify the whole octant by its rotation. Testing world Z classified
    // one vertex on both neighbouring mitres as part of the north portal.
    vec2 axis=vec2(dot(vTowerPoint.xz,position.xz),
      dot(vTowerPoint.xz,vec2(position.z,-position.x)))/dot(position.xz,position.xz);
    float north=step(.92,-axis.x);
    vSkirt=vec2(1.,north);
    // Centres ordered left to right. Repeat a centre for single openings.
    // Only the left side of the north portal has an extra raised opening.
    vOpenings=vec4(-4.70,-2.20,2.20,4.70);
    if(north>.5)vOpenings=vec4(-4.86,-3.82,3.94,3.94);
    else if(axis.x>.92)vOpenings=vec4(-4.20,-4.20,4.20,4.20);
    else if(axis.x<-.5&&axis.y>0.)vOpenings=vec4(-4.72,-2.30,2.02,4.72);
    else if(axis.y<-.92)vOpenings=vec4(-4.83,-2.20,2.20,4.70);

    // The sheet is four bricks by fourteen courses. A quarter-brick
    // offset keeps the vertical seams from landing on the octagon corners.
    vec2 brick=vec2(.0625+position.x*mix(27./10.555235,1./.58,north)/4.,
      (4.375-position.y)*mix(7.,4.,north)/(.74*14.));
    vMapUv=brick;
    vNormalMapUv=brick;
    vRoughnessMapUv=brick;
    vMetalnessMapUv=brick;
  }
`;function l4(n){let e=`
    vec2 dadoShift=vec2(0.);
    if(vSkirt.y>.5){
      float rise=(4.375-vLocalPoint.y)/.74;
      dadoShift.y=min(rise,.5)*4./14.;
      if(rise<.5)dadoShift.x=vLocalPoint.x*(27./10.555235-1./.58)/4.;
    }
  `;for(let[t,i]of[["map_fragment","vMapUv"],["roughnessmap_fragment","vRoughnessMapUv"],["metalnessmap_fragment","vMetalnessMapUv"],["normal_fragment_maps","vNormalMapUv"]]){let s=Ze[t].replaceAll(i,"("+i+"+dadoShift)");n=n.replace("#include <"+t+">",(t==="map_fragment"?e:"")+s)}return n}var c4=`
  if(vSkirt.x>.5&&gl_FrontFacing){
    float north=vSkirt.y;
    float h=vLocalPoint.y-3.635;
    vec2 p=vec2(vLocalPoint.x,h);
    float pixel=max(fwidth(p.x),fwidth(h));
    float fine=1.-smoothstep(.013,.046,pixel);
    float flake=stain(p*37.+vTowerPoint.xz);
    float salts=mottling(p*vec2(1.32,4.3)+vTowerPoint.xz*.3);
    float drip=stain(p*vec2(15.,2.7)+vTowerPoint.xz);
    float dry=smoothstep(.025,.32,h+.089*salts+.048*flake);
    vec2 grid=(vMapUv+dadoShift)*vec2(4.,14.);
    vec2 fw=fwidth(grid);
    grid+=vec2(.035,.088)*flake+.033*salts;
    grid.x+=.5*mod(floor(grid.y),2.);
    vec2 seam=abs(fract(grid+.5)-.5);
    vec2 fade=1.-smoothstep(vec2(.08),vec2(.55),fw);
    vec2 joint=(1.-smoothstep(vec2(.009,.03),vec2(.048,.118),seam))*fade;
    float mortar=max(joint.x,joint.y);
    float block=stain(floor(grid)+floor(vOpenings.xy*13.));
    float repoint=north*(1.-smoothstep(.35,.40,h));
    vec3 clay=diffuseColor.rgb*mix(vec3(1.60,1.78,2.05),vec3(2.57,2.21,1.97),north);
    clay*=1.+.36*salts+.17*flake+.21*block*fade.x*fade.y;
    // Brick by brick, broken lime pointing higher up, white salt flakes
    // collecting at the drying front and a darker, damp ground contact.
    vec3 grout=mix(vec3(.085,.083,.076),vec3(.046,.022,.018),repoint);
    clay=mix(clay,grout*(1.+.41*salts),mortar*(.28+.47*repoint+.14*flake));
    float bloom=smoothstep(.09,.56,salts+.52*flake+.15*joint.y-.18*dry);
    clay+=vec3(.049,.048,.044)*bloom*(.27+.73*fine);
    float runoff=smoothstep(.53,.734,h+.13*drip+.05*salts);
    clay=mix(clay,clay*vec3(1.21,.89,.82),runoff*smoothstep(-.32,.41,drip+.24*flake));
    clay*=mix(.63,1.,dry)*(1.-.24*smoothstep(.683,.741,h+.006*flake));
    roughnessFactor=clamp(roughnessFactor+.074*bloom+.054*mortar-.092*(1.-dry),.63,1.);
    diffuseColor.rgb=clay;

    // Pick the nearer opening in this half. A pixel-size rolloff
    // keeps the apertures from flickering on distant, grazing views.
    vec2 pair=p.x<0.?vOpenings.xy:vOpenings.zw;
    float cx=p.x<(pair.x+pair.y)*.5?pair.x:pair.y;
    bool floorSlot=north>.5&&cx>-4.5;
    vec2 centre=vec2(cx,floorSlot?.084:.205);
    vec2 extent=floorSlot?vec2(.117,.09):vec2(abs(cx)>4.5?.085:.078,.103);
    vec2 q=p-centre;
    vec2 d=abs(q)-extent;
    float cut=max(d.x,d.y)+.011*flake+.006*salts;
    float aa=max(.002,.52*pixel);
    float visiblePort=1.-smoothstep(.071,.18,pixel);
    if(cut<.108&&visiblePort>0.){
      float hole=1.-smoothstep(-aa,aa,cut);
      float rim=1.-smoothstep(.017,.051,cut+.014*flake-.011*drip);
      float under=1.-smoothstep(.01,.09,abs(cut));
      vec3 frame=mix(clay,vec3(.096,.097,.092)*(1.+.35*flake+.42*salts),.69*rim);
      frame*=1.-.27*under;
      vec3 hollow=vec3(.0027,.0034,.0039)*(1.+.25*flake);
      #ifdef USE_NORMALMAP_TANGENTSPACE
        // The GLB wall tangent is +X, bitangent -Y. Trace a short recess
        // in that basis; its sill and jambs change width with the view.
        vec3 eye=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
        vec2 slope=vec2(-dot(eye,tbn[0]),dot(eye,tbn[1]))/max(.12,dot(eye,tbn[2]));
        vec2 toSide=(extent-q*sign(slope))/max(abs(slope),vec2(.0001));
        float depth=max(0.,min(toSide.x,toSide.y));
        vec2 rear=abs(q+.074*slope)-extent;
        float cheek=smoothstep(-aa,aa,max(rear.x,rear.y));
        float sill=toSide.y<toSide.x&&slope.y<0.?1.:0.;
        if(floorSlot&&sill>.5)cheek=0.;
        float bounce=.023+.018*sill;
        hollow+=vec3(.91,.98,1.)*bounce*cheek*(1.-smoothstep(0.,.094,depth))*(1.+.39*flake);
        vec2 inward=d.x>d.y?vec2(-sign(q.x),0.):vec2(0.,sign(q.y));
        float roll=(1.-smoothstep(.002,.016,abs(cut)))*fine;
        normal=normalize(normal+.67*roll*(inward.x*tbn[0]+inward.y*tbn[1]));
      #endif
      diffuseColor.rgb=mix(clay,mix(frame,hollow,hole),visiblePort);
      roughnessFactor=mix(roughnessFactor,.98,hole*visiblePort);
    }
  }
`;function c1(n){if(!(!n.map||!n.normalMap||!n.vertexColors)){if(n.name==="stone_rock6"){n.customProgramCacheKey=()=>"dado-coping",n.onBeforeCompile=e=>{ht(e),e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float lipDepth=abs(vLocalPoint.z-12.7593);
        float bandHeight=vLocalPoint.y-4.415;
        float salt=stain(vTowerPoint.xz*22.+bandHeight*vec2(39.,-16.));
        float band=(1.-smoothstep(.04,.045,abs(bandHeight)))*
          (1.-smoothstep(.009,.086,lipDepth+.011*salt));
        float edge=band*smoothstep(.015,.04,abs(bandHeight)+.006*salt);
        float stoneU=vLocalPoint.x*1.23+.15;
        float join=(1.-smoothstep(.003,.017,abs(fract(stoneU+.5)-.5)+.009*salt))
          *(1.-smoothstep(.008,.045,fwidth(stoneU)));
        float ochre=smoothstep(.008,.041,bandHeight+.024*salt);
        vec3 stone=mix(vec3(.30,.31,.32),vec3(.53,.28,.22),ochre);
        diffuseColor.rgb*=mix(vec3(1.),stone*(1.+.19*salt+.17*edge-.37*join),band);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,clamp(roughnessFactor+.09*salt-.064+.10*join,.56,1.),edge);
      `)};return}n.name!=="stone2_brick19"||!n.roughnessMap||!n.metalnessMap||(n.customProgramCacheKey=()=>"brick-skirt",n.onBeforeCompile=e=>{ht(e),e.vertexShader=l1+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+a4);let t=e.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+c4);e.fragmentShader=l1+l4(t)})}}var h1="getDirectionalLightInfo( directionalLight, directLight );",h4=Ze.lights_fragment_begin.replace(h1,`
  ${h1}
  #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
    directLight.color *= access;
  #endif
`);function Nf(n){n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_begin>",h4).replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      reflectedLight.indirectDiffuse*=access;
      reflectedLight.indirectSpecular*=access;
    `)}function u4(n){n.customProgramCacheKey=()=>"porch-plaster",n.onBeforeCompile=e=>{ht(e),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`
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
      // Keep the broken edge of the red render just above the external
      // coping. No continuation around the gate or into the inner chamber.
      float skirt=exposed*(1.-smoothstep(12.74,12.78,p.z));
      float footing=toDado+.019*flake+.013*grain+.026*lime;
      float rim=skirt*(1.-smoothstep(.002,.031,footing));
      float peels=smoothstep(.02,.55,.66*grain+flake+.35*rain);
      float trickle=skirt*(1.-smoothstep(.0,.36,toDado+.14*lime))*streak;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.151,.107)*
        (1.+.52*grain+.26*lime),rim*(.28+.63*peels));
      diffuseColor.rgb*=1.-.22*trickle;
      float foot=mix(.59,1.,smoothstep(.0,.075,toDado));
      vec3 access=mix(vec3(1.),foot*mix(vec3(.36,.32,.38),vec3(1.02,1.,.98),depth),exposed);
    `),Nf(e)}}var f4=new Set(["post_red61","red_red62","cedar_wood63","timber_wood64","edge_wood65","postlit_red66"]);function d4(n){let e=["cedar_wood63","timber_wood64","edge_wood65"].includes(n.name);n.customProgramCacheKey=()=>e?"screen-joinery":"screen-surround",n.onBeforeCompile=t=>{ht(t);let i=`varying vec3 vRebate;
`+(e?`varying vec4 vCuts;varying vec4 vStock;
`:"");t.vertexShader=i+(e?`attribute vec4 joinery;attribute vec4 member;
`:"")+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 level=position.y<24.?vec3(20.700,11.0621,.06256)
        :position.y<32.?vec3(29.482,10.6719,.03516)
        :position.y<41.?vec3(38.198,10.2315,.01592)
        :vec3(45.941,9.6521,.03784);
      float drop=level.x-position.y;
      float depth=level.y+drop*level.z-position.z;
      vRebate=vec3(.65+.35*max(normal.z,0.)+.45*max(normal.y,0.),depth,drop);
      ${e?"vCuts=joinery;vStock=member;":""}
    `),t.fragmentShader=i+t.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float lintel=mix(.42,1.,smoothstep(-.014,.46,vRebate.z));
      float reveal=mix(1.,.45,smoothstep(.025,.285,vRebate.y));
      vec3 access=vec3(vRebate.x*reveal*lintel);
    `+(e?p4:`
      // Suppress chalky patches on the sheltered red boards. Keep a
      // lightly abraded surface and the dark rebate just below the header.
      float pigment=dot(diffuseColor.rgb,vec3(.29,.59,.12));
      vec3 redOxide=vec3(1.37,.88,.80);
      diffuseColor.rgb=mix(diffuseColor.rgb,redOxide*(.47*pigment+.056),.45);
      access*=mix(.62,1.,smoothstep(.0,.082,vRebate.z));
    `)),e&&(t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.058*crease-.091*clean+.034*sideWood,.55,.985);
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      // Derivatives in view space give the fillet a light-facing edge,
      // even on a hinged door. Fade the grooves once smaller than a pixel.
      vec3 ax=-dFdx(vViewPosition),ay=-dFdy(vViewPosition);
      vec3 tx=cross(ay,normal),ty=cross(normal,ax);
      float detN=dot(ax,tx);
      vec3 filletSlope=(dFdx(bevel)*tx+dFdy(bevel)*ty)*sign(detN)/max(abs(detN),1e-10);
      // Limit the tilt, not its three camera-dependent components.
      normal=normalize(normal-filletSlope*min(1.,.39/max(1e-6,length(filletSlope))));
    `)),Nf(t)}}var p4=`
  vec2 rim=min(vCuts.xz,vCuts.yw);
  float tag=vStock.x,stepSize=max(vStock.y,.001);
  float depthWood=min(rim.x,rim.y);
  float scaleWood=max(fwidth(vCuts.x),fwidth(vCuts.z));
  // On a return one cutting distance is zero all the way back, making the
  // old edge mask bleach the entire cheek. The area ratio of the cutting
  // plane to the real surface identifies the return on open doors too.
  vec2 duWood=dFdx(vCuts.xz),dvWood=dFdy(vCuts.xz);
  float areaWood=length(cross(dFdx(vLocalPoint),dFdy(vLocalPoint)));
  float sideWood=1.-smoothstep(.09,.86,abs(duWood.x*dvWood.y-duWood.y*dvWood.x)/max(1e-12,areaWood));
  float detail=1.-smoothstep(.003,.013,scaleWood);
  float scratched=stain(vMapUv*vec2(85.,360.));
  float rub=stain(vMapUv*vec2(11.,68.));
  float edgeWood=depthWood+.0009*scratched;
  float radiusWood=tag>5.5?.0026:tag<2.5?.0056:.0045;
  float clean=(1.-smoothstep(.0002,radiusWood,edgeWood))*detail*(1.-.78*sideWood);
  float bevel=-.0017*clean;
  float crease=0.;
  float bleach=clean*(.43+.63*scratched+.51*rub);
  float exposed=1.;
  float timberShade=1.;
  if(tag<2.5){
    // Narrow scratched line parallel to the moulding, stopped at the rails.
    float fillet=tag<1.5?rim.x:rim.y;
    float line=fillet+.00055*rub;
    float stopLine=smoothstep(.003,.017,tag<1.5?rim.y:rim.x)*(1.-sideWood);
    float notch=(1.-smoothstep(.0005,.0027,abs(line-(tag<1.5?.019:.012))))*detail*stopLine;
    float bead=(1.-smoothstep(.0,.005,abs(line-(tag<1.5?.014:.007))))*detail*stopLine;
    bevel+=.0016*bead-.0014*notch;
    crease=.42*notch;
    bleach+=.26*bead;
    exposed=mix(.65,1.,smoothstep(.0,.016,tag<1.5?rim.y:rim.x));
    timberShade=1.04+.16*rub;
  }else if(tag<4.5){
    // Narrow horizontal panels and the skirt sit back from the rails.
    exposed=mix(.28,1.,smoothstep(.0,.044,vCuts.w))*
      mix(.57,1.,smoothstep(.0,.021,min(rim.x,vCuts.z)));
    float bead=1.-smoothstep(.003,.012,edgeWood);
    bevel-=.002*bead;
    if(tag>3.5){
      float spanWood=vCuts.x+vCuts.y;
      float offsetWood=vCuts.x-spanWood*(.49+.036*sin(27.*spanWood))+.0013*scratched;
      float joint=(1.-smoothstep(.0005,.0038,abs(offsetWood)))*detail;
      crease+=.57*joint;
      bevel-=joint*.002;
      // Keep the slight plank-to-plank colour change inside the real join.
      timberShade*=mix(.95,1.08,smoothstep(-.003-scaleWood,.003+scaleWood,offsetWood));
    }
    diffuseColor.rgb*=vec3(1.13,1.02,.96);
  }else if(tag<5.5){
    float bead=(1.-smoothstep(.001,.009,abs(vCuts.z-.009)))*(1.-sideWood)*detail;
    bevel+=.0026*bead;
    bleach+=.33*bead;
  }else{
    bool rise=tag<6.5;
    float run=rise?vCuts.z-.002:vCuts.x-.002;
    float contact=abs(fract(run/stepSize+.5)-.5)*stepSize;
    float socket=1.-smoothstep(.010,.023,contact+.001*scratched);
    float lap=1.-smoothstep(.0003,.0027,abs(contact-.011+.001*scratched));
    // A housed joint is sheltered from rubbing at the crossing.
    bleach*=1.-.81*socket;
    bevel*=1.-.59*socket;
    crease+=(rise?.16:.27)*lap*detail;
    bevel-=.0007*lap*detail;
    exposed=mix(.60,1.,smoothstep(.001,.029,rise?rim.y:rim.x))*(1.-(rise?.08:.24)*socket);
    timberShade=1.045;
  }
  float oldLacquer=dot(diffuseColor.rgb,vec3(.30,.58,.12));
  vec3 fadedWash=vec3(1.22,.94,.82)*(.69*oldLacquer+.069);
  diffuseColor.rgb=mix(diffuseColor.rgb,fadedWash,.37+.16*rub);
  diffuseColor.rgb*=timberShade*(1.-crease)*(1.+.38*bleach);
  access*=exposed;
`;function m4(n){n.customProgramCacheKey=()=>"porch-posts",n.onBeforeCompile=e=>{ht(e),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float h=vLocalPoint.y-3.635;
      vec2 outward=normalize(vTowerPoint.xz);
      float east=smoothstep(.43,.97,outward.x);
      float front=smoothstep(14.97,15.30,vLocalPoint.z);
      // Circumferential UVs split at the back and at the taper. Project the
      // paint wear along the shaft in two horizontal directions instead.
      // This also avoids a stretched patch where one projection is tangent.
      vec2 postPlane=vTowerPoint.xz;
      float flakes=mottling(postPlane*12.+h*vec2(2.5,-2.1));
      float streak=stain(postPlane*61.+h*vec2(.91,1.02));
      float fine=stain(postPlane*194.+h*vec2(6.3,3.9));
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
    `),Nf(e)}}function u1(n){n.map&&(n.name==="wall"&&n.userData.surface==="render"?u4(n):n.userData.surface==="porch"?m4(n):f4.has(n.name)&&d4(n))}function g4(n,e){n.customProgramCacheKey=()=>"roof-tiles",n.onBeforeCompile=t=>{t.uniforms.tileCover={value:e},t.uniforms.tileBase={value:e?[.319,.322,.32]:[.268,.28,.284]},t.uniforms.tileGain={value:e?[1.018,.85]:[1,1.19]},ht(t);let i=`varying vec3 vAcross;
varying vec4 vRoll;
varying vec2 vFiredBay;
uniform bool tileCover;
`;t.vertexShader=i+Uu+t.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      vec4 tileSize,exposure;
      vec2 hip;
      int level;
      ${ud}

      float nx=abs(normal.x);
      float chord=nx>.90?1.:nx>.65?.866025:nx>.20?.50:0.;
      float lane=position.x-sign(normal.x)*tileSize.y*chord;
      vRoll=vec4(asin(clamp(normal.x,-1.,1.)),lane,tileSize.x,exposure.w);

      // Keep the five atlas lanes centred between actual rolls. An odd
      // number of rolls puts an axis, not a watercourse, on the centreline.
      // Undo the plan splay of the swept wing before fitting the side's
      // end offsets. Use orientation so exploded translations do not
      // displace the western porch's asymmetric group of runs.
      vec3 ray=position;
      #ifdef USE_INSTANCING
        ray=mat3(instanceMatrix)*ray;
      #endif
      int side=eaveSide(position,(mat3(modelMatrix)*ray).xz);
      float tip=clamp(2.*abs(position.x)/(.41421356*position.z)-1.,0.,1.);
      float k=clamp(1.-(tileSize.w-position.z)/hip.x,0.,1.);
      float sweep=hip.y*tip*tip*tip*tip*k*k*(1.+.78*(1.-k));
      float x=(tileCover?lane:position.x)*(1.-sweep/position.z);
      // One bay number for both shoulders and the crown. The atlas alone
      // repeats after five columns and cannot identify an individual tile.
      float bay=tileBay(x,level,side,tileSize.x);
      vFiredBay=vec2(bay,float(8*level+side));
      if(!tileCover) vMapUv.x=bay*.2;
      // Preserve the modelled offsets on covers. Register pan noses at
      // the eave independently of cropping and of the LOD's last vertex.
      float drift=tileCover?sin(lane*13.6)*.039:sin(position.x*6.5)*.017;
      float distanceUp=(tileSize.z-vMapUv.y)*1.52/exposure.z;
      float origin=tileCover?tileSize.z:(floor(tileSize.z*7.)+.84)/7.;
      vMapUv.y=origin+(vMapUv.y-tileSize.z)*(tileCover?exposure.x:exposure.y)
                 +drift*(.46+.74*smoothstep(.08,.98,distanceUp));
      #ifdef USE_NORMALMAP
        vNormalMapUv=vMapUv;
      #endif
      #ifdef USE_ROUGHNESSMAP
        vRoughnessMapUv=vMapUv;
      #endif
      #ifdef USE_METALNESSMAP
        vMetalnessMapUv=vMapUv;
      #endif
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 axis=vec3(1.,0.,0.);
      #ifdef USE_INSTANCING
        axis=mat3(instanceMatrix)*axis;
      #endif
      vAcross=normalize(normalMatrix*axis);
    `),t.fragmentShader=i+`uniform vec3 tileBase;
uniform vec2 tileGain;
`+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
      ${Wi}
      ${Lc}
      ${n0}
      #include <map_fragment>
      vec3 p=vLocalPoint;
      ${Na}
      vec2 q=vTowerPoint.xz;
      // The centreline of a run is parallel to local Z. A radial seed
      // would bend the stains towards the hips on the long upper slope.
      vec2 bay=vec2(dot(q,p.xz),dot(q,vec2(p.z,-p.x)))/dot(p.xz,p.xz);
      float slopeSeed=dot(bay,vec2(5.8,7.1))+limits.x*6.;
      float patina=mottling(q*.70+limits.x);
      float rain=stain(vec2(p.x*2.6,run*.30+slopeSeed));
      float runoff=stain(vec2(p.x*9.15,run*.29+slopeSeed));
      float wear=.30*patina+.34*rain+.24*runoff;
      // Recover the existing five lanes and seven laps from the clay
      // sheet. Keep the kiln colours in register with the height map.
      // A physical row number stops the 7-course pattern repeating.
      float laneNo=mod(floor(lane),5.);
      float stagger=laneNo<.5?0.:laneNo<1.5?.048:laneNo<2.5?-.09:laneNo<3.5?.106:-.044;
      float row=vMapUv.y*7.+stagger+(cover?.10:-.21)*acrossLane*acrossLane;
      float joint=abs(fract(row+.5)-.5);
      // Keep firing and the broken crown centred on the physical roll
      // where the last few runs splay. Only pans use the flat atlas lanes.
      float atlasAxis=p.x-.075*sin(acrossLane/.241);
      float axisWeight=p.y>45.?.87:(p.y>19.&&p.y<28.)||p.y>37.?.21:.55;
      float centre=cover?mix(atlasAxis,vRoll.y,axisWeight):p.x-vRoll.z*acrossLane;
      float rollX=sin(vRoll.x);
      float crown=1.-smoothstep(.13,.82,abs(vRoll.x+.062*runoff));
      // Sample at texel centres. Bilinear filtering across adjacent
      // cells was averaging unrelated firings into one continuous tint.
      vec2 batch=kilnKey+floor(row)*vec2(17.,31.)+vec2(29.,43.);
      float fire=textureLod(firingField,(batch+.5)/256.,0.).r-.5;
      float iron=textureLod(firingField,(batch.yx+26.5)/256.,0.).r-.5;
      float lapMask=focused*smoothstep(.008,.067,joint)*(1.-edgeBlend)*(1.-.61*toHip);
      float ash=stain(vec2(mix(centre,p.x,edgeBlend)*6.8,run*.5+slopeSeed));
      float shoulder=(cover?smoothstep(.46,1.29,abs(vRoll.x)):
                          smoothstep(.14,.365,abs(acrossLane)))*focused;
      // Very shallow concave channel between two rolls. Its tangent goes
      // to zero under the covers, including clipped runs beside the hip.
      float channel=cover?0.:focused*(1.-edgeBlend);
      float channelSlope=-.54*acrossLane*channel;
      float silt=smoothstep(.03,.42,runoff+.36*patina+.26*ash);
      // Row ID flips at the lap: let a single continuous deposit cross it.
      float bloom=(1.-smoothstep(.012,.081,joint))*focused*(1.-edgeBlend)*
          smoothstep(-.26,.32,.72*ash+.49*rain+.33*runoff);
      // A broad darker rain band is visible above the lip of the
      // porch roof, particularly on the west and north photographs.
      float apron=1.-smoothstep(.86,2.29,toLip+.52*rain+.49*patina+.37*ash+.32*mineral);
      float porchRun=stain(vec2(p.x*1.69+slopeSeed,run*.55));
      float damp=apron*(p.y<13. ? .30+.21*porchRun : .084+.058*porchRun);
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
      clay*=vec3(1.016,1.036,1.043)+vec3(1.04,.98,.89)*wear;
      // Warm iron-rich refirings among smoke-grey pieces. Runoff
      // collects on the shoulder and in the pan below, whereas the
      // exposed crowns pick up a narrow, broken mineral crust.
      clay*=1.+.24*ash;
      clay*=mix(vec3(1.),vec3(.83,.90,.94),silt*(cover?shoulder:.96));
      clay=mix(clay,vec3(.548,.515,.445),bloom*(cover?.31:.18));
      clay*=mix(vec3(1.),vec3(.84,.955,1.02),damp*2.65);
      clay*=1.-.085*waterline-.09*root-damp;
      clay*=1.+.11*(1.-smoothstep(.45,1.72,run+.19*rain));
      float crest=smoothstep(.04,.58,run)*(1.-smoothstep(.02,.17,toLip));
      clay*=1.+(.12+.22*ash)*crest;
      // At less than three samples per tile the roll and valley converge
      // towards a common value rather than becoming alternating bright dots.
      clay*=mix(tileGain.x,tileGain.y,farView);
      // Storeys one to four: the lit rolls separate from the channels
      // in both the aerial and the south plate. Suppress the contrast
      // when the projected width falls below three samples per tile.
      if(p.y>13.&&p.y<45.){
        float relief=cover ? .063 : -.025;
        clay*=1.+relief*(1.-farView)*smoothstep(.07,.30,toLip);
      }
      // Pale bedding laps over the first short run at the spire. Allow
      // the rows to show through further down the slope as the lime thins.
      if(p.y>51.8){
        float bedding=1.-smoothstep(.86,1.45,run+.15*rain+.17*patina);
        clay=mix(clay,vec3(.418,.406,.378)*(1.+.36*wear-.14*root+.13*ash)+.25*residual,bedding*.86);
      }
      // The same contact profile follows each physical course at all six
      // eaves. Retain a cooler, rain-washed apron on the lower roofs.
      float rimClay,trough,frost,pocks,lapRise;
      float grit=stain((q+p.y*vec2(-.43,.56))*380.);
      {
        float warm=vRoll.w;
        float chip=chips;
        float pore=pores;
        float limeSpot=stain(q*6.5);
        float phase=fract(row+.5+.028*chip+.013*pore+.048*limeSpot)-.5;
        float toBed=step(45.,p.y)*(1.-smoothstep(.44,1.29,run+.12*patina+.14*ash));
        float resolve=focused*(1.-.85*toBed)*(1.-farView)*(cover?1.:1.-edgeBlend)*(1.-.52*toHip);
        float scatter=.58*chip+.33*pore+.50*limeSpot+.36*rain+.44*ash;
        // A blunt upper surface, thin exposed edge and deeper recess
        // on the downhill side. The courses arc across the pan.
        // Keep the edge shape continuous over a physical lap. Its
        // driver is the piece ending here, on both sides of the joint.
        float wearEdge=smoothstep(-.31,.34,.64*chips+.53*mineral+.45*spacing+.28*ash);
        float contact=(cover?.033:.051)+.029*chip+.026*wearEdge;
        trough=(1.-smoothstep(.016,contact+.054,abs(phase-.058)))*resolve;
        rimClay=(1.-smoothstep(.008,.074+.041*wearEdge,abs(phase+.061)))*resolve;
        float eroded=smoothstep(-.39,.24,scatter-.35*iron);
        float frostLine=smoothstep(-.12,.36,scatter+.36*rimClay+.27*shoulder);
        frost=frostLine*(.19+.46*rimClay+.28*eroded)*resolve*(.70+.30*warm-.72*damp);
        pocks=smoothstep(.222,.50,pore+.51*chip+.56*grit)*resolve;
        float dusty=smoothstep(-.29,.48,.62*limeSpot+.57*patina-.37*iron+.25*rain);
        vec3 sandy=mix(vec3(.396,.371,.325),vec3(.607,.472,.304),dusty);
        vec3 grey=mix(vec3(.264,.281,.287),vec3(.458,.430,.377),dusty);
        sandy=mix(grey,sandy,warm);
        float chalk=(cover?.42:.39)*(.48+.72*eroded)*(1.-.56*toBed);
        chalk*=mix(.56,1.,warm)*(1.-damp);
        clay=mix(clay,sandy+.35*residual,clamp(chalk+.075,0.,.84));
        // Smoke-grey replacement tiles and iron-rich older clay. Most of
        // the difference is chromatic. Keep lighting out of the albedo.
        vec3 tint=vec3(.316,.025,-.336)*iron*(.84+.36*warm);
        float charcoal=smoothstep(.29,.49,-fire-.21*iron);
        float kilnSkin=.35*fire-.225*charcoal;
        clay*=1.+lapMask*(tint+kilnSkin);
        float spall=smoothstep(.19,.53,grit-.48*pore+.48*chip)*resolve;
        clay*=1.+.166*chip+.157*pore-.36*pocks+.143*limeSpot
                  +resolve*(.19*grit+.22*spall);
        // Water streaks collect in groups of neighbouring channels, then
        // dry in broken patches where the lime meets the exposed run.
        float lee=(1.-smoothstep(.35,1.55,run+.31*porchRun+.18*chips))*step(13.,p.y);
        float drain=(.10+.27*apron)*stainEdge+.22*lee;
        clay*=1.-vec3(.58,.48,.38)*drain*(.58+.63*channel);
        // The pale, repaired saddle above the first rolls is built up
        // with small, roughly horizontal beds of mortar and brick slips.
        if(toBed>0.){
          float apronY=run*4.9+.07*chip+.054*patina;
          vec2 bed=vec2(p.x*2.8+.50*mod(floor(apronY),2.)+.028*chip,apronY);
          vec2 dist=abs(fract(bed+.5)-.5);
          float line=1.-smoothstep(.018,.113,min(dist.x*1.66,dist.y));
          float rubble=textureLod(firingField,(floor(bed)+slopeSeed)/256.,0.).r-.5;
          vec3 slips=mix(vec3(.486,.398,.277),vec3(.63,.601,.533),line);
          clay=mix(clay,slips*(1.+.51*rubble+.16*chip+.21*limeSpot),
            toBed*(1.-smoothstep(.02,.067,footprint))*.84);
        }
        clay=mix(clay,mix(vec3(.54,.55,.54),vec3(.684,.644,.553),warm),.56*frost);
        // Break the vertical reflection into individual duller segments.
        float breakage=smoothstep(-.33,.32,scatter-.38*fire);
        clay*=1.+rimClay*(.044+.20*eroded+.095*wearEdge)
                   -trough*(cover?.42:.67)*(.52+.41*breakage+.25*wearEdge);
        clay*=1.+(.17+.12*warm)*resolve*breakage*(1.-trough);
        lapRise=(rimClay*(.21+.23*eroded)-.18*trough)*(cover?.80:1.18)*(.66+.46*wearEdge);
        float crust=salt*(.12+.16*shoulder+.35*toHip+.18*lee)*(1.-.60*damp);
        clay=mix(clay,vec3(.529,.481,.381)*(1.+.29*chips+.24*pores),crust);
        clay*=1.-.26*wetJoint;
      }
      diffuseColor.rgb=diffuse*max(vec3(.025),clay);
    `).replace("#include <color_fragment>",`
      // The baked occlusion on some broad pans varies from 112 to 255
      // between neighbouring stations. Recover the contact envelope per
      // fragment so it no longer follows the diagonals of those triangles.
      vec3 ceramicBody=diffuseColor.rgb;
      #include <color_fragment>
      float hipShade=toHip*(.59+.37*stainEdge);
      float atRoot=1.-smoothstep(.0,.58,run+.044*rain);
      float rollBase=smoothstep(.49,.995,abs(rollX));
      float contact=cover ? .966-.375*rollBase : .775+.095*shoulder;
      contact*=(1.-.28*hipShade)*(1.-.236*atRoot);
      // Along the lifted tips, baked corner values alternate between
      // dark and light on opposite vertices of a single long roll.
      float wing=smoothstep(.62,.96,abs(p.x)/(.41421356*p.z));
      float replaceAO=cover?.61+.23*wing:.68+.15*wing;
      diffuseColor.rgb=mix(diffuseColor.rgb,ceramicBody*contact,
                           replaceAO*(1.-.48*farView));
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      // Break the polished streak on each crown at the overlap. The
      // channel bottom has a duller streak where the water pools.
      float polish=cover?.076*crown*lapMask*(1.+.54*rain):
                         -.055*channel*(1.-smoothstep(.05,.30,abs(acrossLane)));
      roughnessFactor=clamp(roughnessFactor+.07*patina-.05*waterline+.06*farView
                             +.105*bloom+.064*silt+.06*lapMask*fire-polish
                             +.095*frost+.097*pocks+.071*trough+.057*salt
                             +.062*toHip-.049*wetJoint,.69,.975);
    `).replace("#include <normal_fragment_maps>",`
      vec3 meshN=normal;
      #include <normal_fragment_maps>
      vec3 slopeN=normalize(meshN-dot(meshN,vAcross)*vAcross);
      vec3 roundN=cover ? slopeN*cos(vRoll.x)+vAcross*(rollX*faceDirection)
                        : normalize(meshN+vAcross*channelSlope*faceDirection);
      // Keep the fine clay detail. Damp its crosswise component where
      // the derivatives turn nearly edge-on to the camera.
      float grazing=1.-smoothstep(.04,.31,abs(dot(meshN,eye)));
      vec3 reliefN=normal-meshN;
      normal=normalize(roundN+reliefN*(1.-.45*grazing));
      // Roll the normal across each lap without adding geometric rings.
      vec3 downRoof=normalize(cross(vAcross,slopeN))*faceDirection;
      vec3 tooth=mat3(viewMatrix)*vec3(grit,pores,-grit);
      normal=normalize(normal+downRoof*lapRise+.145*tooth*focused*(1.-grazing));
      float across=dot(normal,vAcross);
      normal=normalize(normal-vAcross*(across*.80*farView));
    `)}}function v4(n){n.customProgramCacheKey=()=>"roof-mortar",n.onBeforeCompile=e=>{ht(e);let t=`varying vec3 vApron;
varying vec3 vArris;
`;e.fragmentShader=t+e.fragmentShader,e.vertexShader=t+e.vertexShader.replace("#include <uv_vertex>",`
      vApron=vec3(0.);
      vec3 arrisAxis=vec3(1.,0.,0.);
      #ifdef USE_INSTANCING
        arrisAxis=mat3(instanceMatrix)*arrisAxis;
      #endif
      vArris=normalize(normalMatrix*arrisAxis);
      #include <uv_vertex>
      // Select just the octagonal flashing, excluding the diagonal bed.
      // Model ordinates in metres. Groove densities are photo estimates.
      // A few vertices on the diagonal bed have axis-aligned normals,
      // too. A stray apron vertex spreads horizontal courses across a
      // whole triangle. Only the five short roofs have a vertical band.
      vec3 p=position;
      ${Na}
      if(p.y<45. && run<.56 && abs(normal.x)<.001 && normal.y>=-.001 && normal.z>=-.001){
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
      ${Na}
      vec2 q=vTowerPoint.xz+p.y*vec2(.63,-.77);
      float ash=mottling(q*1.9);
      float chalk=stain(q*16.7);
      float drip=stain(vec2(p.x*11.34,p.y*1.3+dot(q,vec2(.16,.23))));
      float wash=1.-smoothstep(.0,.52,run);
      diffuseColor.rgb*=vec3(1.04,1.05,1.06)*(1.+.21*ash+.14*chalk+.20*wash*drip);
    `).replace("#include <color_fragment>",`
      #include <color_fragment>
      float h=vApron.y;
      // The plaster follows the upsweep of the hip. The top and bottom
      // of the measured apron stay put. Ease out on the return itself.
      float joint=abs(abs(p.x)-.41421356*p.z);
      float sweep=1.-smoothstep(0.,.47,joint);
      float lift=.24*sweep*clamp(4.*h*(1.-h),0.,1.);
      float row=(h-lift*.22)*vApron.z+.055*ash+.035*chalk;
      float grooves=1.-smoothstep(.18,.61,fwidth(row));
      float relief=0.;
      if(vApron.x>0.){
        // The vertex occlusion has a hard step partway up each band.
        // Keep fine colour variation and recreate contact at the edges.
        float heel=1.-smoothstep(.06,.36,joint);
        float toe=1.-smoothstep(-.03,.16,h+.04*chalk);
        float head=smoothstep(.79,1.,h);
        float shade=(1.-.18*toe-.19*head)*(1.-.24*heel);
        float phase=fract(row+.5)-.5;
        float cut=1.-smoothstep(.015,.119,abs(phase));
        float lip=1.-smoothstep(.01,.130,abs(phase+.134));
        float line=abs(fract(p.x*.94+.008*ash+.006*drip+.5)-.5);
        float seam=(1.-smoothstep(.001,.009,line))*(1.-smoothstep(.005,.024,fwidth(p.x)));
        grooves*=smoothstep(0.,.06,h)*(1.-smoothstep(.93,1.,h));
        relief=grooves*(lip-cut)*.17;
        vec3 grain=sampledDiffuseColor.rgb-vec3(.52,.48,.41);
        // Residual salts vary across the pointing. Grey patches at the
        // toe follow the same narrow runs as the exposed flashing.
        float salts=smoothstep(.08,.44,.56*ash+.43*chalk+.37*drip);
        float leached=smoothstep(-.08,.36,-drip+.42*ash)*(1.-smoothstep(.04,.63,h));
        // Carry the material around the octagonal arris with the shared
        // tower-space mineral field, fading only the face-bound detail.
        float turn=1.-smoothstep(.012,.22,joint+.018*chalk);
        vec3 base=vApron.x*vec3(1.014,1.009,.981)+(.32-.22*turn)*grain;
        drip=mix(drip,chalk,turn);
        relief*=1.-.65*turn;
        base*=1.+.16*ash+.10*chalk+.15*drip;
        base=mix(base,vec3(.504,.475,.424),.29*salts);
        base*=1.-vec3(.218,.172,.135)*leached;
        // Weather the end of a bed into the sloping ridge. The lower
        // repair follows the mineral marks on the first exposed tiles.
        float repairFoot=1.-smoothstep(.06,.52,h+.13*chips);
        float joinLime=max(toHip,.78*repairFoot);
        base=mix(base,vec3(.476,.423,.325)*(.94+.38*pores),salt*joinLime*.58);
        base*=1.-joinLime*(.21*stainEdge+.19*wetJoint);
        float intact=1.-.63*joinLime*salt;
        relief*=intact;
        base*=1.+grooves*(.13*lip-.23*cut-.13*seam)*intact;
        diffuseColor.rgb=shade*mix(diffuseColor.rgb,base,.92);
      }
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      if(vApron.x>0.)roughnessFactor=clamp(.906+.071*chalk+.046*drip,.82,.977);
    `).replace("#include <normal_fragment_maps>",`
      vec3 apronN=normal;
      #include <normal_fragment_maps>
      vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
      // The two wall normals meet 45 degrees apart. Split that turn over
      // a narrow radius, preserving the flat shelf and the bed below.
      float roundEdge=1.-smoothstep(.001,.097,joint);
      float front=1.-smoothstep(.76,.97,abs(dot(apronN,up)));
      if(vApron.x>0.){
        normal=mix(normal,apronN,.52*roundEdge);
        normal+=faceDirection*front*(vArris*(sign(p.x)*.40*roundEdge)
                 +up*(.16*lift+.13*smoothstep(.82,1.,h)));
      }
      normal=normalize(normal+up*relief);
    `)}}function x4(n){n.customProgramCacheKey=()=>"hip-courses",n.onBeforeCompile=e=>{ht(e),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`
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
    `)}}function f1(n){if(!n.map||!n.normalMap)return;let e=n.userData.surface;n.name==="course"&&x4(n),(e==="roll"||e==="pan")&&g4(n,e==="roll"),n.name==="ridge_lime44"&&n.roughnessMap&&n.metalnessMap&&v4(n)}var d1=`varying vec4 vRail;
varying vec2 vRailEnds;
`;function p1(n){n.userData.surface!=="balustrade"||!n.map||(n.customProgramCacheKey=()=>"balustrade-joints",n.onBeforeCompile=e=>{e.vertexShader=d1+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 course = position.y<23. ? vec4(19.405,2.135,5.14453,18.375)
        : position.y<32. ? vec4(28.148,1.9475,4.98506,27.128)
        : position.y<40. ? vec4(36.879,1.8975,4.76139,35.869)
        : vec4(44.690,1.851,4.51079,43.690);
      vRail=vec4(position.x,course.x-position.y,position.y-course.w,course.y);
      vRailEnds=vec2(course.z,uv.y*2304.);
    `),e.fragmentShader=d1+e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float woodBand=vRailEnds.y;
      // The handrail unwraps to rows 518\u2026890. Both rows meet underneath.
      // Cross-fade their margins, preserving the scanned long grain at U.
      float railSeam=0.;
      if(woodBand>=480.&&woodBand<928.){
        float sideV=woodBand-704.;
        railSeam=smoothstep(163.,186.,abs(sideV));
        vec2 adjacent=vMapUv-vec2(0.,2.*sideV/2304.);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*texture2D(map,adjacent).rgb,.5*railSeam);
      }
      // Distinguish the sun-bleached rim from the darker projecting end grain.
      if(woodBand>=1584.){
        float endCut=smoothstep(1910.,1960.,woodBand);
        float grain=dot(diffuseColor.rgb,vec3(.28,.57,.15));
        vec3 seasoned=(grain+.04)*vec3(1.24,1.0,.79);
        float sill=1.-smoothstep(-.028,.007,vRail.z);
        vec3 base=mix(diffuseColor.rgb,seasoned,.59)*mix(1.07,.79,endCut);
        diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.96,1.09,1.17),base,sill);
      }else{
        diffuseColor.rgb*=vec3(.96,1.09,1.17);
      }
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      // Locate the post and collar edges from the balcony grid. A common
      // wear field follows the return even where the end chart changes.
      vec2 grainPoint=vec2(vTowerPoint.x+.68*vTowerPoint.z,vRail.z);
      float fray=stain(grainPoint*vec2(86.,128.));
      float postX=min(abs(vRail.x),abs(abs(vRail.x)-vRail.w));
      float edgeBand=0.;
      float footY=vRail.z;
      if(woodBand<480.){
        edgeBand=abs(footY-.3+.005*(step(23.,vLocalPoint.y)+step(32.,vLocalPoint.y)+step(40.,vLocalPoint.y)));
      }else if(woodBand<928.){
        edgeBand=abs(vRailEnds.x-abs(vRail.x)-.11);
      }else if(woodBand<1232.){
        float cap=min(abs(vRail.y-.108),abs(vRail.y-.185));
        float seat=min(abs(vRail.y-.354),abs(vRail.y-.4465));
        edgeBand=min(min(cap,seat),min(abs(footY-.105),abs(footY+.005)));
      }else if(woodBand<1584.){
        float trunk=mix(.0695,.0568,smoothstep(.54,.64,footY));
        edgeBand=abs(postX-trunk);
      }else{
        edgeBand=min(abs(footY+.12),abs(footY+.378));
      }
      float rubEdge=(1.-smoothstep(.001,.012,edgeBand+.006*fray))*
        (1.-smoothstep(.005,.022,fwidth(footY)+fwidth(vRail.x)));
      float rubValue=dot(diffuseColor.rgb,vec3(.30,.55,.15));
      vec3 exposedWood=rubValue*vec3(1.39,1.02,.78)+vec3(.058,.041,.027);
      diffuseColor.rgb=mix(diffuseColor.rgb,exposedWood,rubEdge*(.49+.32*fray));
      roughnessFactor=mix(roughnessFactor,.75+.15*fray,rubEdge*.68);
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      normal=normalize(mix(normal,nonPerturbedNormal,.64*railSeam+.15*rubEdge));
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
        contact*=mix(.64,1.,smoothstep(.105,.17,below));
      } else if(woodBand<1584.) {
        float gap=max(min(below-.185,.354-below),min(below-.557,above-.105));
        contact*=1.-.50*smoothstep(.143,.206,corner)*(1.-smoothstep(-.003,.032,gap));
      } else if(woodBand>=1584. && above<0.) {
        float joint=1.-smoothstep(.0,.043,abs(above+.12));
        float block=1.-smoothstep(.088,.166,shortPost);
        contact*=1.-.37*joint;
        contact*=1.-.25*block*(1.-smoothstep(1855.,1970.,woodBand));
        contact*=mix(.61,1.,smoothstep(.0,.055,corner));
      }
      reflectedLight.indirectDiffuse*=contact;
      reflectedLight.indirectSpecular*=contact;
    `)})}var m1={value:1};function g1(n,e){m1.value=n?Math.exp(-10*e):0}var y4=`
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
`,_4=`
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
`,b4=`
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
`;function v1(n,e){ht(n),e&&Object.assign(n.uniforms,{porchContact:m1,courtExposure:Lu,seatContact:Du}),n.fragmentShader=(e?y4:"")+n.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    ${e?_4:b4}
  `).replace("#include <lights_fragment_end>",`
    #include <lights_fragment_end>
    reflectedLight.indirectDiffuse*=stoneSky;
    reflectedLight.indirectSpecular*=stoneSky;
  `)}var Ff=`
  vec3 outcrop=vTowerPoint;
  vec2 rockUV=outcrop.xz+vec2(.78,-.49)*outcrop.y;
  float schist=stain(vec2(outcrop.x-.37*outcrop.z,outcrop.y+.041*outcrop.z)*vec2(8.2,26.));
  float grainBed=stain(rockUV*83.);
  float chips=smoothstep(.18,.53,grainBed-.55*schist);
  float stonePixel=length(fwidth(outcrop));
  float stoneDetail=1.-smoothstep(.012,.065,stonePixel);
`,w4=`
  vec3 copingSide(vec2 point,vec2 extent){
    vec2 d=abs(point)-extent;
    return d.x>d.y?vec3(sign(point.x),0.,d.x):vec3(0.,sign(point.y),d.y);
  }
  vec3 copingRim(vec3 site,out float height){
    vec2 xy=site.xz;
    if(site.y<1.65){
      height=1.64866;
      vec3 base=copingSide(xy,vec2(20.30,19.90));
      vec3 flank=copingSide(xy,vec2(24.85,6.90));
      vec3 endSide=copingSide(xy,xy.y>0.?vec2(7.55,25.65):vec2(7.20,25.15));
      if(flank.z<base.z)base=flank;
      return endSide.z<base.z?endSide:base;
    }
    if(site.y<3.52&&max(abs(xy.x),abs(xy.y))>17.642){
      bool southApron=xy.y>17.64;
      height=southApron?3.375:3.240;
      return copingSide(xy,southApron?vec2(4.66,24.):vec2(23.15,3.70));
    }
    height=3.635;
    vec3 straight=copingSide(xy,vec2(17.62));
    vec2 diagonal=sign(xy)*.70710678;
    float d=dot(diagonal,xy)-17.62;
    return d>straight.z?vec3(diagonal,d):straight;
  }
`;function M4(n){n.customProgramCacheKey=()=>"stair-stone",n.onBeforeCompile=e=>{ht(e),e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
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
      float stepMask=smoothstep(-.018,.018,edge)*smoothstep(-.025,.002,run)*
        (1.-smoothstep(10.*pitch.x-.006,10.*pitch.x+.022,run));
      float joint=length(at-pitch*k);
      float recess=exp(-joint*21.)+.55*exp(-max(edge,0.)*12.);
      vec2 q=vTowerPoint.xz+p.y*vec2(-.64,.58);
      float stainBand=stain(q*5.6)+.56*stain(q*39.);
      float path=1.-smoothstep(.16,.85,abs(across/halfWidth)+.13*stainBand);
      float wear=(.045*path-.49*recess)*stepMask;
      diffuseColor.rgb*=vec3(.949,.956,.964)*(1.+.16*stainBand+wear);
      ${Ff}
      // 10 wrapped 100 px tread strips and two 216 px sloping kerbs.
      // The 50/54/58 rows meet on the two original narrow chamfers.
      vec2 wrap=vMapUv*vec2(2240.,1024.);
      float lipY=mod(wrap.y,100.)-54.;
      float nose=(1.-step(1536.,wrap.x))*(1.-smoothstep(3.,11.+3.*path,abs(lipY)+2.*schist));
      float sideU=mod(wrap.x-1536.,216.);
      float railDist=abs(sideU-108.)-35.;
      float kerb=step(1536.,wrap.x)*(1.-step(1968.,wrap.x))*
        (1.-smoothstep(.35,7.,abs(railDist)+1.6*grainBed));
      float struck=stoneDetail*max(nose,kerb);
      diffuseColor.rgb*=1.+.085*schist+.06*grainBed+struck*(.095-.32*chips);
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor-.09*stepMask*path+.05*stainBand+
        struck*(.14*chips-.082*path),.65,1.);
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      #ifdef USE_NORMALMAP_TANGENTSPACE
        // Rotate each side toward the shared normal at the arris. U
        // increases across a kerb, V goes from the tread down the riser.
        float rounded=stoneDetail*(1.-.22*chips);
        if(nose*rounded>0.){
          float fromUp=acos(clamp(dot(nonPerturbedNormal,viewMatrix[1].xyz),0.,1.));
          float roll=clamp(.7854+.144*lipY,0.,1.5708);
          normal=normalize(normal+rounded*nose*(roll-fromUp)*tbn[1]);
        }
        normal=normalize(normal+rounded*kerb*sign(108.-sideU)*sign(railDist)*.94*tbn[0]);
      #endif
    `)}}function S4(n,e){n.customProgramCacheKey=()=>e?"lion-limestone":"plinth-limestone",n.onBeforeCompile=t=>{ht(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      ${Ff}
      // Plinths, the octagonal platform and the three raised landings.
      float bedHeight=vLocalPoint.z<20.?3.635:
        vTowerPoint.z>20.?3.297:vTowerPoint.x>0.?3.235:3.119;
      float above=vTowerPoint.y-bedHeight;
      float skirt=1.-smoothstep(.001,.026,abs(above)+.006*schist);
      float patina=stain(rockUV*5.7)+.35*schist;
      float flake=stoneDetail*chips;
      diffuseColor.rgb*=vec3(1.)+vec3(.18,.15,.116)*patina+.078*schist+.073*grainBed
        -.124*flake-.108*skirt;
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.083*flake+.05*skirt+.066*patina,.65,.99);
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      // A shared stone-space slope breaks the tangent change at UV seams.
      vec3 spall=mat3(viewMatrix)*vec3(grainBed,schist,-grainBed*.63);
      normal=normalize(mix(normal,nonPerturbedNormal,${e?".08":".18"}*stoneDetail)
         +spall*(.125+.14*flake)*stoneDetail);
    `)}}function x1(n){if(["plinth","lion"].includes(n.userData.surface)&&n.map&&n.normalMap)return S4(n,n.userData.surface==="lion");if(n.userData.surface==="dais-steps")return M4(n);let e=n.userData.surface==="dais-paving";if(!e&&n.userData.surface!=="ashlar"||!n.map||!n.normalMap||!n.roughnessMap)return;let t=`varying vec2 vDaisAxis;
`,i=e?"vec2(3072.,2048.)":"vec2(4096.,3072.)",s=e?"vec2(2848.,8.)":"vec2(10.)";n.customProgramCacheKey=()=>e?"coping-plan":"dressed-ashlar",n.onBeforeCompile=r=>{v1(r,e),r.vertexShader=t+r.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      vDaisAxis = vec2(1., 0.);
      ${e?`
      #ifdef USE_INSTANCING
        // All eight wedges share their topology. Read the actual matrix,
        // as the visible sector indices change with frustum culling.
        vec2 centre = vec2(2304.,768.);
        vec2 local = (uv * ${i} - centre) / 42.;
        vec3 rotated = mat3(instanceMatrix) * vec3(local.x, 0., -local.y);
        vec2 planUV = (centre + 42. * vec2(rotated.x,-rotated.z)) / ${i};
        vMapUv = planUV;
        vNormalMapUv = planUV;
        vMetalnessMapUv = planUV;
        vRoughnessMapUv = planUV;
        vDaisAxis = vec2(instanceMatrix[0].x, -instanceMatrix[0].z);
      #endif
      `:""}
    `),r.fragmentShader=w4+t+r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      // Keep both texture axes across diagonal runs and instance seams.
      vec2 vGrain = ${e?"vec2(vTowerPoint.x,-vTowerPoint.z)/.52":"vec2(vTowerPoint.x+.51*vTowerPoint.z,-vTowerPoint.y+.038*vTowerPoint.z)/.42"};
      vec2 grain = vGrain + .044 * sin(vGrain.yx * vec2(2.7,1.73) + vGrain * .81);
      vec2 dxStone = dFdx(grain) * 216.;
      vec2 dyStone = dFdy(grain) * 216.;
      float footprint = max(length(dxStone),length(dyStone)) * .65 + min(length(dxStone),length(dyStone)) * .35;
      // Both micro tiles have wrap gutters. Avoid a fixed smooth border
      // around each repeat, which showed as a grid of flat strips.
      float detail = (1.-smoothstep(3.,7.,footprint)) * step(1024.,float(textureSize(map,0).x));
      vec2 grainSlope = vec2(0.);
      float grit = 0., marks = 0.;
      if (detail > 0.) {
        vec2 grainUV = (${s} + fract(grain)*216.) / ${i};
        grit = clamp(textureGrad(map,grainUV,dxStone/${i},dyStone/${i}).r - .389,-.19,.19);
        if (textureSize(normalMap,0).x > 1024) {
          grainSlope = textureGrad(normalMap,grainUV,dxStone/${i},dyStone/${i}).xy*2.-1.;
        }
        // A second, slower layer of broken mineral grain fills the gap
        // between a single dressed block and the sub-centimetre grain.
        const mat2 pattern = ${e?"mat2(.42,-.21,.21,.42)":"mat2(.63,.12,-.051,.18)"};
        vec2 knots = (${s} + fract(pattern * grain + .31)*216.) / ${i};
        marks = clamp(textureGrad(map,knots,(pattern*dxStone)/${i},(pattern*dyStone)/${i}).r-.389,-.19,.19);
      }
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      ${Ff}
      float closeUp = (1.-smoothstep(.55,1.75,length(fwidth(vMapUv)*${i}))) *
        step(1024.,float(textureSize(roughnessMap,0).x));
      float joint = texelRoughness.r;
      ${e?`
      // The red channel holds a bell-shaped strip around each joint.
      // Recover the centre line from its two gradients at grazing angles.
      diffuseColor.rgb *= 1. + detail * (.99*grit + .74*marks);
      vec2 flank = vec2(0.);
      if(closeUp>0. && joint>.48) {
        vec2 px = .84 / ${i};
        flank.x = textureLod(roughnessMap,vRoughnessMapUv+vec2(px.x,0.),0.).r
                - textureLod(roughnessMap,vRoughnessMapUv-vec2(px.x,0.),0.).r;
        flank.y = textureLod(roughnessMap,vRoughnessMapUv+vec2(0.,px.y),0.).r
                - textureLod(roughnessMap,vRoughnessMapUv-vec2(0.,px.y),0.).r;
      }
      float groove = 1.-smoothstep(.063,.235,length(flank)+.33*marks+.25*grit);
      float edge = smoothstep(.57,.84,joint);
      diffuseColor.rgb *= 1. - edge * (.064 + groove*.37) * closeUp;
      grainSlope -= flank * edge * .34*closeUp;
      roughnessFactor+=.065*edge*closeUp;
      `:`
      // Red tracks recessed mortar. Blue distinguishes the hand-cut
      // coping from the less regular rubble below the two header courses.
      float cap = smoothstep(.44,.67,texelRoughness.b);
      float seam = smoothstep(.376,.65,joint+.41*grit+.23*marks);
      diffuseColor.rgb *= 1. + detail * (1.28*grit + (.68+.83*cap)*marks)
        - closeUp * seam * (.35+grit*.41);
      roughnessFactor+=closeUp*(.064*seam-.05*cap*(1.-seam));
      `}
      // Outer lower apron and projecting rectangular landings. Follow
      // each convex turn on both sides, skipping re-entrant abutments.
      vec2 aStone=abs(outcrop.xz);
      vec2 landing=aStone.x>20.4?vec2(24.862,6.912):
        outcrop.z>0.?vec2(7.562,25.662):vec2(7.212,25.162);
      float turnDist=min(length(aStone-landing),length(aStone-vec2(20.312,19.912)));
      float turn=(1.-smoothstep(.002,.052,turnDist+.014*schist))*
        (1.-step(1.65,outcrop.y))*stoneDetail;
      float wornEdge=turn*(1.-smoothstep(.47,.82,joint));
      float rimHeight;
      vec3 boundary=copingRim(outcrop,rimHeight);
      float rimSpan=length(vec2(boundary.z-.005,outcrop.y-rimHeight+.005));
      float rim=stoneDetail*(1.-smoothstep(.005,.037+.011*schist,rimSpan));
      diffuseColor.rgb*=1.+stoneDetail*(.076*schist+.072*grainBed-.081*chips)
        +wornEdge*(.078-.24*chips)+rim*(.039-.23*chips+.20*schist);
      roughnessFactor=clamp(roughnessFactor+.068*chips*stoneDetail-.045*wornEdge
        +rim*(.087*chips-.054),.62,1.);
    `).replace("#include <normal_fragment_maps>",`
      #ifdef USE_NORMALMAP_TANGENTSPACE
        vec3 faceNormal = texture2D(normalMap,vNormalMapUv).xyz*2.-1.;
        faceNormal.xy *= normalScale;
        faceNormal.xy += grainSlope * detail * ${e?".66":".86"};
        faceNormal.xy = mat2(vDaisAxis.x,-vDaisAxis.y,vDaisAxis.y,vDaisAxis.x) * faceNormal.xy;
        normal = normalize(tbn*faceNormal);
        ${e?"":`
        vec3 bisector=mat3(viewMatrix)*vec3(sign(outcrop.x),0.,sign(outcrop.z))*.70710678;
        normal=normalize(normal+turn*(.85-.24*chips)*(bisector-nonPerturbedNormal));
        `}
        vec3 lipNormal=mat3(viewMatrix)*vec3(boundary.x,1.,boundary.y)*.70710678;
        normal=normalize(mix(normal,lipNormal,rim*(.67-.18*chips)));
      #endif
    `)}}function y1(n){n.onBeforeCompile=e=>{e.vertexShader=`varying vec2 vFoot;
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
    `)}}function _1(){let n=new WeakSet;return e=>{if(!n.has(e)){if(n.add(e),e.userData.seat&&e.userData.seat!=="cover")return j0(e);x1(e),c1(e),m0(e),f1(e),K0(e),o0(e),Vm(e),u1(e),d0(e),p1(e),a1(e),Mm(e),Rm(e),_m(e);for(let t of new Set([e.map,e.normalMap,e.roughnessMap,e.metalnessMap]))t&&(t.anisotropy=4)}}}var kf={nw3:{size:[1556,652],ends:[[124,546],[1432,300]],marks:[158,547,193,550,230,558,260,552,290,549,321,548,358,538,389,540,422,530,453,524,484,519,516,520,548,508,586,499,618,495,654,487,687,489,719,492,749,481,783,471,820,468,851,466,883,464,915,457,952,445,985,438,1022,424,1059,420,1093,412,1126,404,1157,401,1195,391,1229,383,1255,380,1288,371,1319,356,1345,343,1376,329],observed:38,model:[140,533,179,540,219,547,257,548,293,547,328,543,363,539,396,535,428,530,460,525,492,520,524,515,557,510,589,505,621,500,654,495,686,489,719,484,752,478,784,473,817,467,850,461,883,455,916,448,949,442,983,436,1016,429,1050,423,1083,416,1116,410,1150,403,1183,396,1214,389,1246,381,1277,371,1307,359,1337,342,1366,319]},nw4:{size:[1424,622],ends:[[113,445],[1311,170]],marks:[143,449,184,447,216,451,249,452,290,443,320,433,352,431,381,428,417,419,446,418,479,412,511,402,544,403,580,388,616,378,649,373,683,358,715,354,753,349,782,338,816,330,851,325,886,317,920,307,952,305,983,296,1013,301,1050,283,1084,268,1115,264,1145,253,1172,239,1204,224,1236,210,1266,183],observed:35,model:[126,414,165,423,205,431,241,433,276,432,311,430,345,427,378,424,410,420,441,416,473,411,505,405,537,399,569,393,601,386,633,379,665,373,697,366,730,359,762,351,795,344,827,336,860,329,893,321,926,313,959,305,992,295,1025,285,1058,274,1091,263,1123,252,1154,240,1186,228,1217,212,1247,190,1277,164]},nw5:{size:[1354,620],ends:[[108,453],[1246,162]],marks:[134,454,171,455,203,459,238,458,275,453,308,448,338,446,372,443,404,435,440,426,478,414,513,404,546,400,586,392,624,391,657,379,691,370,725,363,757,355,797,337,833,336,868,318,904,308,942,294,974,284,1009,282,1049,259,1090,245,1125,232,1157,224,1196,192],observed:31,model:[102,430,144,442,185,451,225,454,264,451,302,447,339,442,374,437,409,431,444,425,479,418,513,412,548,405,583,398,618,390,653,382,689,373,724,363,760,353,796,342,832,331,868,320,904,309,940,297,975,285,1009,273,1043,260,1076,246,1110,229,1143,204,1179,169]},ne0:{size:[2680,1124],ends:[[214,504],[2467,571]],marks:[268,519,313,540,354,550,396,561,439,568,486,574,532,579,581,585,627,590,679,593,727,596,776,598,824,601,870,603,917,605,965,608,1015,610,1064,611,1112,612,1159,613,1205,614,1254,614,1302,614,1352,614,1400,615,1449,615,1499,616,1549,616,1597,617,1644,618,1690,619,1735,619,1782,620,1830,621,1879,619,1927,617,1973,615,2020,613,2068,610,2114,608,2162,605,2205,600,2253,594,2298,589,2344,579,2392,568,2435,558],estimated:[2435],observed:47,model:[236,509,278,529,324,549,373,563,422,573,471,581,520,586,567,590,613,593,660,596,706,597,752,599,798,600,844,601,890,602,936,603,983,604,1029,605,1075,606,1121,607,1167,608,1213,608,1259,609,1305,610,1351,610,1397,611,1443,612,1489,612,1535,613,1581,614,1627,614,1673,615,1719,615,1765,616,1811,616,1857,617,1902,617,1948,617,1994,617,2040,616,2086,616,2132,614,2179,611,2228,607,2277,601,2327,592,2376,579,2423,561,2464,542]},ne1:{size:[2014,844],ends:[[161,413],[1854,410]],marks:[201,415,232,408,271,425,305,425,341,425,375,425,411,426,447,427,486,428,525,429,562,430,603,431,643,430,683,430,719,429,755,430,795,432,834,433,871,434,907,435,944,435,983,436,1019,437,1058,438,1098,439,1135,440,1171,442,1207,442,1245,442,1282,442,1320,442,1355,442,1392,442,1431,442,1469,441,1505,441,1543,440,1580,439,1618,437,1654,436,1692,431,1723,427,1757,418,1792,408,1832,402],estimated:[201,1832],observed:45,model:[203,389,240,405,281,418,322,423,364,425,405,427,446,428,486,429,526,429,565,430,604,431,644,431,683,432,723,432,762,433,802,433,841,434,880,434,920,435,959,435,999,436,1038,436,1077,437,1117,437,1156,437,1195,438,1235,438,1274,439,1313,439,1352,439,1392,440,1431,440,1470,440,1509,441,1549,441,1589,441,1630,441,1671,440,1713,439,1754,434,1795,423,1833,406]},ne2:{size:[1538,644],ends:[[122,294],[1416,331]],marks:[142,298,171,302,197,307,230,311,262,315,293,318,326,322,358,325,389,326,420,327,453,327,485,328,516,329,547,330,577,330,608,331,639,332,670,333,700,334,732,335,764,336,795,337,827,339,857,340,887,341,918,343,949,343,981,344,1011,344,1043,345,1076,346,1108,347,1139,347,1171,348,1203,349,1236,350,1266,351,1296,350,1327,349,1356,342,1382,335],estimated:[142],observed:41,model:[124,273,155,287,189,300,224,308,260,314,295,317,330,319,363,321,396,323,428,325,460,326,492,328,524,329,556,331,588,332,620,334,652,335,684,337,716,338,748,339,780,340,812,341,844,342,876,342,908,343,940,343,972,344,1004,344,1036,345,1068,346,1100,346,1132,346,1164,347,1197,347,1231,347,1266,346,1302,343,1337,337,1371,326,1401,315]},ne3:{size:[1222,512],ends:[[97,243],[1125,255]],marks:[125,250,148,255,172,256,198,257,224,259,250,260,275,261,300,261,325,262,352,262,378,263,404,263,430,264,455,264,481,265,506,265,532,266,559,266,584,267,610,266,635,266,663,265,690,264,716,263,743,262,767,262,791,263,816,264,843,265,868,265,894,266,919,267,947,268,975,268,1001,269,1026,269,1051,269,1077,263,1101,257],estimated:[125],observed:39,model:[109,232,137,242,166,250,194,255,222,257,250,259,278,260,305,261,332,262,359,262,385,263,412,263,438,264,465,264,492,264,518,265,545,265,571,265,598,266,624,266,651,266,677,266,704,266,730,266,757,266,783,266,810,266,836,266,863,266,889,266,916,266,943,265,970,265,998,263,1026,261,1054,257,1082,250,1108,241]},ne4:{size:[1030,432],ends:[[82,204],[949,212]],marks:[101,206,127,208,150,211,172,214,196,216,219,219,240,221,264,221,288,221,311,221,334,222,358,223,381,224,406,225,430,226,453,227,477,227,500,227,524,227,546,227,569,227,592,228,616,228,639,228,663,228,687,228,710,228,733,227,758,226,781,225,805,224,830,223,852,222,876,220,898,217,920,214],estimated:[101],observed:36,model:[94,192,116,201,141,208,166,213,191,215,216,217,240,219,264,221,288,222,312,223,335,224,359,224,382,225,405,225,429,226,452,226,476,226,499,227,523,227,546,227,570,227,593,227,617,228,640,228,664,228,687,228,711,227,734,227,758,226,781,225,806,224,831,222,856,220,880,217,905,210,927,202]},ne5:{size:[894,374],ends:[[71,172],[823,180]],marks:[103,176,124,182,147,189,167,191,187,193,207,196,227,197,249,197,270,198,292,199,313,200,336,200,358,201,380,202,402,202,424,202,445,202,467,202,489,202,511,201,533,201,554,200,577,199,599,199,621,198,643,198,665,197,687,196,707,195,728,193,747,192,768,191,789,189,807,187],estimated:[103,807],observed:34,model:[101,174,125,183,149,189,173,193,197,195,221,196,245,197,269,198,293,199,316,200,339,200,363,201,386,201,410,201,433,201,457,202,480,201,504,201,527,201,550,200,574,200,597,199,621,198,644,198,668,197,691,196,716,194,740,192,764,188,788,181,810,172]},sw0:{size:[1504,630],ends:[[120,292],[1385,299]],model:[154,284,181,296,207,306,232,314,258,319,283,322,308,325,334,327,359,328,384,329,409,330,434,331,459,331,484,332,509,332,535,333,560,333,585,333,610,334,635,334,660,334,686,334,711,335,736,335,761,335,787,335,812,335,837,336,862,336,887,336,913,336,938,336,963,336,988,336,1014,337,1039,337,1064,336,1089,336,1115,336,1140,336,1165,335,1191,334,1216,332,1241,330,1267,327,1293,322,1319,316,1345,305,1372,294]},sw1:{size:[1140,478],ends:[[91,217],[1050,242]],marks:[117,222,138,226,159,231,181,235,200,236,221,237,244,238,268,239,288,240,310,241,334,242,356,242,378,243,401,244,424,245,446,246,469,247,490,248,515,249,536,250,559,251,583,252,606,253,628,254,650,255,671,256,694,256,717,257,740,257,762,258,785,258,807,258,830,259,854,259,875,260,897,260,919,260,936,261,958,260,980,255,1001,251,1021,248],observed:42,model:[107,216,128,226,151,233,174,236,197,238,221,239,244,240,267,241,289,242,312,243,334,243,356,244,379,245,401,246,424,246,446,247,469,248,491,248,514,249,536,250,559,250,581,251,604,252,627,252,649,253,672,254,694,254,717,255,739,256,762,256,784,257,807,258,829,258,852,259,875,259,897,260,920,260,944,260,967,260,990,258,1014,252,1035,244]},sw2:{size:[940,394],ends:[[75,201],[865,187]],marks:[95,201,114,202,130,202,147,202,164,202,182,202,201,203,219,203,239,203,259,203,277,204,295,204,314,204,334,205,351,205,369,205,388,206,408,206,428,206,446,207,466,207,485,207,502,208,520,208,537,208,555,207,573,207,591,206,610,206,627,205,646,205,665,204,683,204,700,203,717,202,736,200,755,198,775,196,793,194,812,192,830,191,848,189],observed:42,model:[90,181,111,189,132,196,152,200,172,202,191,203,211,203,230,204,250,204,269,204,288,205,307,205,327,205,346,205,365,206,384,206,404,206,423,206,442,207,461,207,481,207,500,206,519,206,538,206,558,206,577,205,596,205,616,204,635,204,654,204,673,203,693,203,712,202,732,202,751,201,771,200,792,198,812,194,833,187,854,179]},sw3:{size:[786,330],ends:[[63,162],[724,168]],marks:[83,162,101,162,116,163,131,163,150,163,164,163,180,163,197,163,213,164,231,164,248,164,265,165,281,165,298,165,313,165,331,166,348,166,365,166,382,166,397,167,413,167,433,167,450,167,465,166,483,166,500,166,517,165,534,165,550,165,567,164,584,164,600,164,617,164,635,163,648,163,665,164,680,165,697,166],observed:38,model:[77,148,93,153,111,158,128,160,146,162,164,163,181,164,198,164,215,164,231,165,248,165,265,165,282,165,298,165,315,165,332,166,348,166,365,166,382,166,399,166,415,166,432,166,449,166,466,166,482,166,499,166,516,165,533,165,549,165,566,165,583,165,600,164,617,164,634,163,651,162,669,159,686,155,702,149]},sw4:{size:[654,274],ends:[[52,140],[602,127]],marks:[67,141,81,142,96,143,111,144,127,145,145,146,161,147,176,147,190,147,205,147,220,147,235,147,250,147,265,147,280,147,295,146,310,146,325,146,340,146,354,146,369,146,383,146,397,146,412,146,427,145,442,144,457,143,472,142,488,141,503,140,517,139,530,138,545,136,560,134,574,131,587,129],observed:36,model:[67,131,82,136,97,141,113,143,129,144,145,145,160,146,175,146,190,147,205,147,220,148,235,147,249,147,264,147,279,147,294,147,309,147,324,147,339,146,353,146,368,146,383,145,398,145,413,145,428,144,443,144,458,143,472,142,487,141,503,140,518,139,534,138,550,136,565,133,581,128,595,123]},sw5:{size:[564,236],ends:[[45,118],[520,112]],marks:[69,119,83,120,97,121,111,121,126,122,140,123,155,124,169,124,184,124,199,124,214,124,229,124,243,124,258,125,274,125,288,125,303,125,318,125,333,125,348,124,363,124,378,123,393,122,407,122,422,121,437,121,452,120,466,119,481,117,496,115],observed:30,model:[66,109,79,114,93,118,108,120,123,121,137,122,151,123,166,123,180,124,195,124,209,124,223,125,238,125,252,125,266,125,281,125,295,125,310,125,324,125,339,124,353,124,367,123,382,123,396,122,411,122,425,121,440,120,454,119,469,116,483,112,497,107]},se0:{size:[2758,1158],ends:[[220,543],[2539,531]],marks:[267,558,313,570,358,580,402,589,445,593,489,598,531,601,576,605,621,608,666,611,711,614,753,617,798,619,843,621,888,623,932,624,975,625,1017,626,1062,627,1104,628,1146,628,1191,628,1236,628,1281,628,1328,628,1370,627,1413,626,1461,625,1506,624,1550,622,1595,621,1643,619,1692,618,1739,616,1787,614,1829,613,1872,611,1917,609,1961,607,2006,605,2048,602,2092,600,2135,596,2179,592,2227,588,2269,582,2314,575,2357,569,2399,561,2443,547,2486,537],estimated:[2443],observed:51,model:[254,543,302,564,350,582,398,595,446,604,494,610,542,613,588,616,635,619,681,620,727,620,773,621,820,621,866,621,912,621,958,621,1005,620,1051,620,1097,620,1144,620,1190,619,1237,619,1283,618,1329,618,1376,618,1422,617,1469,617,1515,616,1562,616,1608,615,1655,615,1701,614,1748,613,1794,613,1841,612,1887,611,1934,610,1980,609,2027,608,2073,606,2120,604,2166,601,2213,597,2260,593,2307,586,2355,577,2403,564,2450,544,2495,523]},se1:{size:[1986,834],ends:[[159,399],[1828,396]],marks:[201,408,233,415,268,422,303,424,339,426,377,425,418,424,456,423,495,422,535,424,575,426,615,428,651,430,687,431,724,433,760,435,792,435,834,436,875,436,912,436,950,435,989,435,1024,434,1063,434,1102,435,1139,436,1180,437,1215,438,1254,438,1289,436,1329,435,1364,433,1403,431,1443,429,1481,428,1520,427,1559,425,1599,424,1637,421,1672,418,1708,413,1745,408,1786,402],observed:43,model:[187,392,223,408,263,420,304,425,344,427,385,428,425,429,464,429,503,429,542,430,580,430,619,430,658,430,697,431,735,431,774,431,813,431,852,431,891,431,929,431,968,432,1007,432,1046,432,1085,432,1124,432,1163,432,1201,432,1240,432,1279,432,1318,432,1357,432,1396,432,1435,432,1474,432,1513,432,1553,432,1594,431,1635,430,1676,428,1717,424,1758,412,1796,395]},se2:{size:[1566,656],ends:[[125,315],[1441,324]],marks:[159,316,190,319,222,324,254,328,286,329,316,329,347,330,377,331,409,331,440,332,476,333,507,333,541,335,573,336,603,337,634,338,666,340,697,340,728,340,761,340,793,340,825,340,858,340,890,339,921,338,952,337,984,337,1014,336,1048,336,1081,336,1114,337,1145,337,1175,337,1208,338,1238,339,1267,340,1302,341,1336,340,1369,338,1401,333],estimated:[159],observed:40,model:[148,291,180,304,214,316,247,323,281,327,314,329,347,330,380,331,412,332,443,333,475,334,507,334,539,335,570,336,602,336,634,337,666,338,697,339,729,339,761,339,793,340,825,340,857,340,889,340,920,339,952,339,984,339,1016,339,1048,338,1080,338,1111,338,1143,338,1175,337,1208,337,1241,336,1274,335,1308,331,1342,324,1376,313,1409,301]},se3:{size:[1248,524],ends:[[100,262],[1149,248]],marks:[128,264,156,267,182,268,210,269,239,270,265,271,290,272,316,273,343,274,371,275,397,276,425,277,451,277,478,276,507,276,534,276,560,275,587,275,615,274,642,274,667,273,693,272,721,272,747,271,773,270,800,269,827,269,853,268,878,267,910,266,936,265,965,264,986,262,1013,260,1044,258,1067,255,1097,252,1122,250],estimated:[1122],observed:38,model:[120,250,148,260,177,267,205,271,234,273,262,274,290,275,318,275,345,275,372,275,398,275,425,275,452,274,479,274,506,274,532,274,559,274,586,273,613,273,640,273,666,272,693,272,720,271,747,271,774,270,801,269,827,269,854,268,881,268,908,267,935,266,962,265,990,264,1019,262,1047,259,1076,254,1104,246,1130,237]},se4:{size:[1016,426],ends:[[81,203],[936,202]],marks:[111,206,133,208,154,211,181,213,202,215,226,217,250,219,273,219,296,220,319,221,342,222,366,223,391,223,415,224,439,224,463,224,487,225,511,225,535,225,558,225,582,225,606,225,628,224,653,223,676,222,700,221,725,220,747,219,770,218,793,216,816,215,840,213,862,211,889,208,912,205],estimated:[111],observed:35,model:[105,196,127,204,150,210,174,214,198,216,221,218,245,219,268,220,291,221,314,222,337,223,360,223,383,223,406,223,429,223,452,223,475,223,498,223,521,223,544,223,568,223,591,223,614,223,637,223,660,223,683,222,706,222,729,221,752,220,776,219,801,217,826,215,851,213,876,209,900,201,923,193]},se5:{size:[874,366],ends:[[70,173],[805,174]],marks:[100,178,125,181,147,184,170,186,197,188,220,191,244,193,269,193,293,194,318,194,341,194,365,194,391,194,415,193,441,193,464,193,487,193,513,193,538,192,563,192,588,192,611,191,635,191,660,190,685,189,710,188,731,185,756,181,780,178],estimated:[100,780],observed:29,model:[93,168,116,177,139,183,163,187,186,189,210,190,233,191,256,192,279,192,302,193,325,193,348,194,371,194,394,194,417,194,440,195,463,194,486,194,509,194,532,193,555,193,577,192,600,191,623,191,647,190,670,189,694,187,717,185,741,181,765,175,787,166]},ea0:{size:[2630,1104],ends:[[210,505],[2421,519]],marks:[257,518,300,528,344,537,387,546,428,552,470,559,514,563,558,566,602,569,650,573,694,576,738,579,782,582,824,585,869,587,911,590,952,592,995,594,1041,596,1081,598,1121,599,1164,598,1206,597,1252,596,1296,595,1341,596,1386,598,1432,599,1475,598,1518,598,1562,597,1606,597,1650,596,1692,595,1735,594,1779,593,1823,591,1868,590,1909,590,1952,589,1995,589,2039,588,2082,587,2125,582,2166,577,2206,572,2246,565,2283,558,2324,551,2366,543],observed:50,model:[247,498,292,519,338,538,384,551,431,560,477,567,522,571,567,575,612,578,656,580,700,582,745,583,789,584,833,585,878,586,922,586,966,587,1011,588,1055,588,1100,589,1144,589,1188,590,1233,590,1277,591,1321,591,1366,592,1410,592,1454,592,1499,593,1543,593,1587,593,1632,594,1676,594,1720,594,1765,595,1809,595,1853,595,1898,594,1942,594,1986,594,2030,592,2075,590,2119,587,2164,584,2209,579,2254,571,2300,559,2345,541,2388,522]},ea1:{size:[1876,786],ends:[[150,362],[1727,372]],marks:[196,375,228,391,260,394,299,397,337,400,377,402,416,404,451,406,488,407,528,408,565,409,603,410,641,412,681,414,720,416,756,417,793,419,828,421,865,423,903,424,939,424,979,424,1016,424,1051,423,1088,422,1126,420,1163,419,1199,418,1239,417,1275,416,1314,416,1351,415,1388,415,1423,414,1462,413,1501,412,1538,411,1577,410,1613,406,1646,400,1677,390],estimated:[1423],observed:41,model:[186,375,220,389,258,401,296,405,334,407,372,409,409,409,446,410,483,411,519,411,556,412,593,412,629,412,666,413,702,413,739,414,775,414,812,414,848,415,885,415,921,415,958,416,994,416,1031,416,1067,417,1104,417,1140,417,1177,417,1214,418,1250,418,1287,418,1323,419,1360,419,1396,419,1433,419,1470,419,1507,419,1544,418,1582,417,1620,413,1657,403,1691,389]},ea2:{size:[1524,640],ends:[[122,299],[1403,324]],marks:[152,310,184,322,216,326,243,328,275,331,305,331,336,332,368,333,400,333,429,334,460,334,494,335,525,335,554,336,584,337,621,338,651,340,682,341,716,340,748,339,776,338,806,337,838,336,868,335,901,334,930,332,963,331,998,329,1028,328,1057,328,1092,329,1122,330,1154,330,1182,330,1216,331,1247,329,1276,328,1307,326,1336,325,1366,325],estimated:[1336],observed:40,model:[136,295,169,308,203,319,237,326,271,331,305,332,338,333,371,334,402,334,433,334,464,335,495,335,527,335,558,336,589,336,620,336,651,337,682,337,714,337,745,337,776,337,807,337,838,336,869,336,900,335,932,334,963,334,994,333,1025,332,1056,332,1087,331,1118,330,1150,330,1181,329,1214,328,1246,326,1279,322,1313,315,1346,304,1380,290]},ea3:{size:[1204,504],ends:[[96,233],[1109,265]],marks:[128,237,151,241,173,244,196,245,225,247,250,249,274,250,300,252,326,253,352,255,377,257,405,259,430,260,456,262,482,262,506,263,532,263,558,264,585,264,611,264,639,265,666,265,694,266,716,266,743,267,769,267,792,268,821,268,847,269,872,269,901,270,926,270,950,271,975,271,999,271,1025,271,1049,271,1073,268],estimated:[128],observed:38,model:[114,222,138,232,165,240,192,245,220,248,247,250,274,252,300,253,326,254,352,255,378,256,404,257,430,258,456,259,482,260,508,261,534,262,560,263,586,264,612,264,638,265,664,266,690,266,716,267,742,267,768,268,794,269,820,269,846,270,872,270,898,270,925,270,951,270,978,270,1004,268,1032,265,1059,259,1083,251]},ea4:{size:[1012,424],ends:[[81,195],[932,216]],marks:[109,198,129,201,149,203,171,206,197,208,220,210,242,212,265,214,289,217,311,219,332,221,358,224,382,225,406,225,429,226,452,226,475,227,497,228,521,228,543,229,566,229,588,230,611,230,633,230,656,230,677,230,699,230,721,230,744,230,767,229,792,228,818,226,840,225,864,224,885,221,905,219],estimated:[905],observed:36,model:[104,187,127,196,151,203,174,207,197,210,221,212,244,214,267,216,290,218,312,219,335,221,358,222,381,222,404,223,427,224,450,225,472,226,495,226,518,227,541,228,564,228,587,229,610,229,633,230,656,230,678,231,701,231,724,231,747,230,770,230,794,229,818,228,842,227,866,223,889,217,910,211]},ea5:{size:[854,358],ends:[[68,167],[786,171]],marks:[92,172,113,175,132,179,152,180,171,181,194,183,213,184,232,185,257,186,277,187,296,187,314,187,337,188,356,188,379,188,396,188,415,188,439,188,463,188,481,189,502,189,521,189,542,189,564,189,586,189,602,189,625,189,651,190,665,190,689,191,708,191,726,189,746,185,765,181],estimated:[765],observed:34,model:[88,158,110,167,133,174,157,178,180,181,203,182,226,184,249,185,272,186,294,186,317,187,339,188,362,189,384,189,407,190,429,190,452,190,475,191,497,190,520,190,542,190,565,190,587,190,610,189,633,189,656,188,679,187,703,185,726,181,749,175,771,167]},we0:{size:[2502,1050],ends:[[199,473],[2303,500]],marks:[251,490,294,502,335,510,372,519,416,529,458,539,502,545,544,551,585,556,627,562,666,564,707,566,751,569,796,571,839,573,886,576,928,578,975,577,1022,577,1068,576,1120,575,1167,574,1219,574,1271,574,1318,574,1363,574,1407,574,1453,574,1491,574,1535,574,1576,574,1617,574,1657,574,1699,574,1739,573,1780,573,1820,573,1860,570,1900,566,1938,563,1978,559,2018,553,2058,547,2099,541,2139,536,2179,527,2219,518,2260,509],observed:48,model:[246,490,286,508,329,526,371,537,413,545,454,551,495,555,536,559,577,561,618,563,658,564,699,565,742,566,786,567,829,568,872,568,916,568,961,569,1006,569,1051,569,1099,570,1147,570,1194,570,1242,570,1289,571,1333,571,1377,571,1422,571,1463,571,1505,571,1546,571,1588,571,1628,571,1667,572,1707,571,1747,571,1787,571,1826,570,1866,570,1906,569,1945,567,1984,565,2023,562,2064,558,2105,552,2147,544,2188,532,2231,515,2271,497]},we1:{size:[1814,760],ends:[[144,356],[1670,361]],marks:[180,364,214,378,249,383,283,388,319,394,355,395,389,395,425,396,461,397,500,399,537,402,573,404,606,403,642,403,679,402,715,401,752,398,788,396,825,395,858,395,892,394,929,394,965,393,1e3,393,1036,392,1071,392,1107,391,1144,391,1180,391,1212,391,1247,391,1283,391,1319,391,1355,391,1392,391,1428,390,1460,389,1495,386,1532,380,1566,374,1594,369,1629,359],estimated:[180,1629],observed:42,model:[173,369,206,383,243,393,281,397,318,398,355,399,392,399,428,399,464,399,500,399,535,398,571,398,607,398,642,398,678,397,714,397,750,397,785,396,821,396,857,396,892,395,928,395,964,395,999,394,1035,394,1071,394,1106,393,1142,393,1178,392,1213,392,1249,392,1285,391,1320,391,1356,390,1392,389,1428,389,1464,388,1500,387,1537,385,1574,380,1610,370,1643,356]},we2:{size:[1446,606],ends:[[115,280],[1331,320]],marks:[152,290,180,290,213,291,239,293,270,294,297,295,326,297,354,298,384,299,416,299,449,299,478,299,505,299,536,301,565,303,598,306,626,308,654,309,681,311,711,313,744,315,771,317,801,317,831,317,858,317,888,317,918,317,951,318,977,319,1009,320,1037,321,1068,322,1100,323,1130,324,1160,325,1190,326,1222,327,1247,327,1277,325,1306,322],estimated:[152,180,1277,1306],observed:40,model:[141,256,173,270,205,281,236,288,266,292,297,295,327,296,357,298,387,299,416,301,446,302,476,304,505,305,535,306,565,308,594,309,624,310,653,311,683,313,713,314,742,314,772,315,802,316,831,316,861,317,891,317,920,317,950,318,980,318,1009,319,1039,319,1069,319,1098,319,1128,320,1159,320,1190,319,1221,316,1253,311,1285,301,1318,290]},we3:{size:[1200,504],ends:[[96,244],[1105,233]],marks:[119,251,143,254,168,257,191,260,216,262,241,263,267,265,291,267,316,268,340,268,365,269,390,269,413,269,438,270,461,270,486,270,510,271,535,271,560,271,585,270,609,269,633,269,660,268,685,267,711,266,735,265,760,264,784,264,809,263,834,262,858,261,881,260,906,258,932,257,956,256,980,254,1004,250,1029,245,1058,241],estimated:[119,168,1058],observed:39,model:[109,245,134,253,160,260,188,264,215,266,242,267,269,268,295,268,320,269,346,269,371,269,396,268,422,268,447,268,472,268,498,268,523,268,548,268,574,267,599,267,624,267,649,266,675,266,700,266,725,265,750,265,776,264,801,264,826,263,851,263,877,262,901,261,926,260,950,258,974,256,999,252,1025,246,1054,236]},we4:{size:[982,412],ends:[[78,196],[904,190]],marks:[104,205,126,210,145,213,166,217,188,220,211,221,234,222,256,222,278,222,301,222,323,222,344,222,367,222,389,222,412,222,433,222,455,222,477,221,499,222,520,222,543,222,566,223,587,222,610,222,634,221,655,221,677,220,699,219,721,218,744,217,766,215,787,213,809,211,830,206,850,202,870,197],estimated:[104,870],observed:36,model:[97,198,120,206,143,212,166,216,188,218,211,219,233,220,256,221,278,222,300,223,322,223,344,223,367,223,389,223,411,223,433,223,455,223,477,223,500,223,522,222,544,222,566,222,588,222,610,221,633,221,655,220,677,220,699,219,721,217,744,216,766,215,789,213,812,210,835,206,858,200,878,192]},we5:{size:[830,348],ends:[[66,179],[765,155]],marks:[92,181,115,183,135,185,159,187,183,189,205,192,229,192,253,192,277,192,301,192,323,193,347,193,370,193,395,192,418,191,440,190,463,189,487,188,513,187,535,187,559,186,583,186,606,185,630,183,652,181,674,178,696,175,719,172,740,168],estimated:[740],observed:29,model:[83,170,105,179,128,184,151,188,173,189,196,190,219,191,241,191,263,192,285,192,307,192,329,192,351,192,374,192,396,192,418,192,440,191,462,190,484,190,506,189,528,188,550,187,572,186,594,185,616,183,639,182,661,180,684,178,707,174,729,167,750,158]},so0:{size:[466,194],ends:[[37,91],[430,92]],marks:[46,93,54,95,61,97,69,99,77,100,85,100,92,101,100,101,108,101,115,101,123,102,130,102,138,102,145,102,152,102,160,102,167,102,175,102,182,102,190,102,198,102,206,102,213,103,221,103,228,103,236,103,243,103,251,103,259,103,266,103,273,103,281,103,288,103,296,102,303,102,311,102,319,101,327,101,335,101,342,100,350,100,357,100,364,100,372,99,379,99,386,98,393,97,401,96,408,95,415,94,422,93],estimated:[46,54,61,175,206,288,296,408,415,422],observed:51,model:[47,93,55,96,63,99,72,101,79,102,87,103,95,103,103,104,111,104,119,105,126,105,134,105,142,105,150,105,157,105,165,105,173,105,181,105,188,105,196,105,204,105,212,105,219,105,227,105,235,105,243,105,251,105,258,105,266,105,274,105,282,105,289,105,297,105,305,105,313,105,320,105,328,105,336,105,344,105,351,105,359,104,367,104,375,103,383,103,391,102,398,101,407,99,415,96,423,93]},so1:{size:[1118,468],ends:[[89,225],[1030,219]],marks:[117,232,138,238,157,243,176,244,198,246,219,247,241,247,263,248,284,249,305,249,326,248,348,248,369,248,392,248,414,247,435,247,457,247,479,247,501,246,522,246,544,246,566,245,588,244,611,244,633,243,655,243,676,242,698,242,721,241,743,240,766,240,789,239,811,239,834,238,855,237,876,236,898,235,920,234,941,233,961,232,984,229,1004,227],estimated:[898],observed:42,model:[103,234,124,241,147,247,170,249,193,249,216,249,238,249,261,249,283,249,305,248,327,248,349,248,371,247,392,247,414,247,436,246,458,246,480,245,502,245,524,245,546,244,568,244,590,243,612,243,634,243,656,242,678,242,700,241,722,241,743,240,765,240,787,239,809,239,831,238,853,238,876,237,899,236,922,236,945,234,968,231,991,225,1012,216]},so2:{size:[1052,440],ends:[[84,207],[969,217]],marks:[110,213,130,217,149,219,168,221,188,223,209,223,229,224,249,225,270,225,290,226,310,226,330,227,352,227,374,228,394,229,415,229,435,230,456,231,475,231,495,232,516,233,536,234,555,234,576,234,597,234,618,234,638,234,661,234,682,234,702,233,723,233,743,233,761,233,782,233,803,233,824,233,845,233,865,230,885,228,907,225,928,222,948,220],estimated:[110],observed:42,model:[102,201,123,208,146,215,169,219,191,222,214,223,236,224,257,224,279,225,301,226,322,227,344,228,365,228,387,229,408,230,430,231,451,231,473,232,494,233,516,233,537,233,559,234,580,234,602,234,623,234,645,233,666,233,688,233,709,233,731,233,752,233,774,233,796,233,818,233,841,232,865,232,889,229,912,225,936,219,958,212]},so3:{size:[964,404],ends:[[77,194],[888,197]],marks:[104,200,124,205,145,210,167,210,188,210,209,210,230,210,251,210,272,210,292,210,313,210,333,210,355,210,375,210,395,210,418,209,440,209,461,208,482,208,506,208,528,208,550,209,571,209,592,209,611,209,632,209,653,209,675,208,695,208,717,208,739,208,760,207,781,207,802,205,823,202,843,200,866,198],estimated:[866],observed:37,model:[96,193,116,198,138,203,160,206,181,207,203,208,224,209,245,209,266,210,287,210,308,210,328,210,349,210,370,210,390,210,411,210,432,210,453,210,473,210,494,210,515,210,535,210,556,210,577,209,597,209,618,209,639,208,659,208,680,208,701,207,722,207,742,206,763,206,785,204,806,203,827,200,849,195,872,189]},so4:{size:[892,374],ends:[[71,166],[822,175]],marks:[97,179,118,189,137,192,157,196,177,199,197,201,216,202,237,204,256,206,277,208,296,207,317,206,335,205,355,204,379,203,397,202,417,201,438,200,460,200,480,199,501,199,522,199,542,199,562,198,582,198,602,198,623,197,642,197,662,197,682,194,702,192,723,189,743,187,764,184,783,181,802,178],estimated:[97,802],observed:36,model:[90,182,111,189,132,194,153,197,174,199,195,200,216,202,236,203,256,204,277,204,297,205,317,205,338,204,358,204,378,204,399,204,419,203,439,203,459,203,480,202,500,202,520,201,541,200,561,200,581,199,601,198,622,197,642,195,662,194,683,192,704,190,725,187,746,184,767,180,788,174,806,167]},so5:{size:[846,354],ends:[[68,162],[779,163]],marks:[97,169,118,174,137,179,160,185,182,187,205,189,227,190,250,190,273,190,298,191,321,191,343,191,367,191,390,191,413,192,436,192,458,192,481,192,504,191,527,191,550,191,572,190,594,190,617,188,640,186,662,183,684,181,706,178,729,174,752,169],estimated:[97,752],observed:30,model:[87,163,109,171,132,178,155,182,178,185,200,186,223,188,246,189,268,190,290,191,312,192,334,192,357,193,379,194,401,194,423,194,445,194,468,193,490,192,512,192,534,191,556,190,578,189,601,187,623,186,646,184,669,182,692,180,715,175,738,169,759,160]},no0:{size:[3048,1280],ends:[[311,631],[2873,571]],marks:[360,639,411,654,456,664,506,675,553,680,613,688,666,693,714,698,767,703,821,708,873,708,928,709,977,709,1027,709,1084,709,1137,710,1185,709,1241,709,1292,709,1343,709,1399,708,1452,708,1506,707,1558,706,1616,705,1668,704,1722,703,1772,703,1826,703,1879,702,1929,702,1980,701,2033,701,2084,697,2134,694,2186,690,2238,684,2289,677,2343,669,2397,661,2450,653,2498,646,2554,637,2604,629,2656,621,2706,608,2756,594,2807,579],observed:48,model:[337,630,390,653,443,673,497,687,551,696,604,702,657,705,709,708,760,710,812,710,863,710,914,710,965,710,1017,709,1068,709,1119,708,1171,707,1222,706,1273,705,1325,704,1376,703,1428,702,1479,701,1531,699,1582,698,1634,697,1685,696,1737,695,1789,693,1840,692,1892,691,1943,690,1995,688,2047,687,2098,686,2150,684,2202,682,2254,680,2305,678,2357,676,2409,673,2460,669,2512,664,2564,658,2617,650,2670,639,2723,623,2775,601,2826,577]},no1:{size:[2168,910],ends:[[173,427],[1995,441]],marks:[225,447,266,455,307,463,347,464,389,465,431,466,472,467,516,468,559,470,603,471,645,478,685,484,726,483,769,483,810,482,854,482,893,481,937,480,979,480,1022,479,1063,479,1107,478,1147,477,1190,476,1235,475,1278,473,1320,472,1363,471,1405,471,1449,472,1493,472,1539,473,1582,473,1624,475,1669,476,1714,478,1753,479,1795,477,1836,475,1875,473,1916,462,1957,451],observed:42,model:[209,434,250,452,293,465,338,470,382,472,427,473,471,474,514,474,556,474,599,475,641,475,684,475,726,475,769,475,811,476,854,476,896,476,939,476,982,476,1024,476,1067,476,1109,476,1152,476,1195,476,1237,476,1280,476,1323,476,1365,476,1408,476,1451,476,1494,476,1536,476,1579,476,1622,476,1665,476,1709,475,1753,475,1799,474,1844,472,1889,467,1934,453,1976,435]},no2:{size:[1704,714],ends:[[136,376],[1568,325]],marks:[181,384,213,386,247,387,279,389,311,388,346,387,378,383,416,379,452,375,488,372,521,369,557,366,593,364,627,362,663,359,702,359,736,360,770,360,802,359,836,358,869,357,907,356,943,356,980,355,1015,355,1051,355,1085,355,1121,355,1156,355,1190,355,1224,353,1257,351,1292,349,1325,347,1366,344,1399,340,1432,336,1465,334,1494,331,1533,328],observed:40,model:[160,338,193,351,231,362,269,369,307,372,344,373,381,373,417,372,452,372,487,371,522,371,557,370,592,370,627,369,662,369,697,368,732,367,768,367,803,366,838,365,873,364,908,362,943,361,978,359,1013,358,1048,356,1083,354,1119,353,1154,351,1189,349,1224,347,1259,346,1295,344,1331,342,1368,339,1406,336,1444,330,1482,321,1521,307,1560,289]},no3:{size:[1350,566],ends:[[107,289],[1243,262]],marks:[135,289,166,295,193,300,220,305,247,304,274,303,303,302,331,301,359,302,389,302,419,303,447,304,474,305,502,305,530,305,560,304,590,304,619,304,644,304,673,301,702,299,731,297,760,295,789,293,816,292,843,290,871,289,902,287,929,284,956,282,985,278,1014,277,1045,275,1072,276,1101,276,1128,277,1155,274,1181,271,1207,268],estimated:[166,1207],observed:39,model:[122,284,153,293,184,301,215,305,247,306,278,307,308,307,338,306,367,306,396,305,425,304,455,303,484,303,513,302,542,301,571,300,600,299,630,298,659,297,688,296,717,295,746,294,775,293,805,291,834,290,863,289,892,288,921,286,951,285,980,283,1009,282,1039,280,1070,278,1100,275,1131,271,1162,265,1193,256,1221,245]},no4:{size:[1118,468],ends:[[89,229],[1029,219]],marks:[122,231,146,238,170,244,192,245,217,246,240,247,266,247,289,247,313,247,338,248,362,248,388,249,412,249,436,249,460,248,486,246,511,244,536,244,560,244,586,245,611,245,637,245,660,244,686,242,710,241,735,240,760,239,782,238,809,237,833,237,858,236,883,235,909,234,934,233,959,232,983,227,1005,223],observed:37,model:[114,223,139,232,165,238,191,242,217,244,243,245,269,246,294,247,320,248,345,248,370,248,396,248,421,248,447,248,472,247,497,247,523,247,548,246,574,246,599,245,625,244,650,244,676,243,701,242,726,242,752,241,777,240,803,238,828,237,855,235,882,233,909,230,937,227,964,222,991,213,1016,203]},no5:{size:[974,408],ends:[[77,69],[897,55]],marks:[91,74,113,81,135,85,156,90,175,94,197,94,219,94,241,94,265,93,287,93,309,93,331,93,354,93,375,92,398,92,421,92,442,92,465,91,487,91,509,91,530,90,553,90,577,90,598,89,622,89,641,88,665,86,686,84,710,82,731,81,757,79,778,77,799,74,821,71,843,67,861,63],estimated:[91,861],observed:36,model:[89,70,114,79,140,86,167,90,193,92,219,93,245,93,271,93,297,94,322,94,348,94,373,94,399,94,425,93,450,93,476,93,501,92,527,91,553,90,578,89,604,88,629,87,655,85,681,84,706,82,733,81,759,79,785,76,812,70,838,62,862,52]}};var A4=[[2.952,.523],[4.088,.335],[3.703,.364],[3.267,.255],[2.919,.416],[2.852,.5]];function bt(n,e,t,i,s=!1){let r=t==="by-sa"?"CC BY-SA":"CC BY",o=(a,l)=>`<a href="${a}" target="_blank" rel="noopener noreferrer">${l}</a>`;return"\u6444\u5F71 \xA9 "+o("https://commons.wikimedia.org/wiki/File:"+e,n)+(s?"\uFF0C\u88C1\u8FB9":"\uFF0C\u7F29\u653E")+"\u53CA\u53E0\u5408\u56FE\u91C7\u7528 "+o("https://creativecommons.org/licenses/"+t+"/"+i+"/",r+" "+i)+"\u3002"}var qs=[{id:"roofseat",label:"\u9876\u74E6",title:"\u4E94\u5C42 \xB7 \u5357\u9762\u74E6\u5784\u4E0E\u7816\u5239\u5EA7",view:"kiln",size:[2e3,896],full:"\u6574\u5761",caption:"\u987A\u7740\u7B52\u74E6\u770B\u5411\u5239\u5EA7\u3002\u4E24\u5784\u4E4B\u95F4\u662F\u9010\u7247\u53E0\u538B\u7684\u677F\u74E6\uFF0C\u8D8A\u9760\u8FD1\u6A90\u53E3\uFF0C\u642D\u63A5\u5904\u7684\u6697\u7F1D\u8D8A\u5BC6\u3002\u53F3\u4FA7\u6A21\u578B\u6309\u540C\u4E00\u89C6\u89D2\u4F30\u914D\uFF0C\u4FDD\u7559\u74E6\u4EF6\u4E4B\u95F4\u7684\u8272\u5DEE\u3002",credit:bt("Zhangzhugang","Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_12-43-06.jpg","by-sa","3.0",!0),spots:[["\u7B52\u74E6",995,471,726,378,"\u7559\u610F\u6BCF\u7247\u7B52\u74E6\u4E0B\u7F18\u7684\u6D45\u7070\u79EF\u57A2\uFF0C\u5DE6\u53F3\u74E6\u5784\u7684\u63A5\u7F1D\u4E0D\u5B8C\u5168\u9F50\u5E73\u3002","row"],["\u677F\u74E6",1188,517,465,268,"\u6BD4\u8F83\u4E24\u5784\u95F4\u7684\u6697\u7F1D\u548C\u7070\u767D\u8584\u8FB9\u3002\u677F\u74E6\u4E0E\u7B52\u74E6\u7684\u9732\u660E\u957F\u5EA6\u4E0D\u540C\u3002","bay"],["\u810A\u811A",1409,424,736,396,"\u4ECE\u7070\u80CC\u5F80\u6A90\u53E3\u770B\uFF0C\u6CBF\u659C\u810A\u6392\u5217\u7684\u810A\u74E6\u4E0E\u5761\u9762\u4E0A\u7684\u7B52\u74E6\u65B9\u5411\u4E0D\u540C\u3002\u7559\u610F\u810A\u811A\u4E00\u4FA7\u65AD\u7EED\u7684\u6DF1\u8272\u96E8\u75D5\u3002","right-end"],["\u5239\u5EA7",1012,183,672,375,"\u897F\u5357\u6D1E\u53E3\u9000\u5728\u780C\u4F53\u91CC\u3002\u7531\u6D45\u8272\u7684\u516B\u89D2\u5EA7\u5411\u4E0A\u770B\uFF0C\u9752\u7070\u7816\u5C42\u9010\u6E10\u5411\u5916\u6311\u51FA\u3002","spire"]]},{id:"air",label:"\u822A\u62CD",title:"\u897F\u5357\u4FA7\u822A\u62CD",size:[1440,1980],full:"\u5168\u5854",caption:"\u6CBF\u74E6\u5784\u5F80\u4E0A\u770B\uFF0C\u6D45\u8272\u7684\u6536\u53E3\u4E0E\u6DF1\u7070\u74E6\u5761\u5728\u8FD9\u91CC\u5206\u5F00\u3002\u53EF\u62D6\u52A8\u5206\u754C\u7EBF\u6BD4\u8F83\u5C4B\u9762\u8FDB\u6DF1\u3002",credit:bt("Charlie fong","Pagoda_of_Fogong_Temple_at_Dust.jpg","by-sa","4.0",!0),spots:[["\u5854\u9876",720,481,806,414,"\u4E94\u5C42\u4FDD\u7559\u5B9E\u6D4B\u69EB\u4F4D\uFF0C\u5916\u6A90\u8F83\u7F13\uFF0C\u5F80\u810A\u69EB\u9010\u6BB5\u53D8\u9661\u3002"],["\u4E2D\u6BB5",723,937,804,483,"\u4F9D\u5256\u9762\u53CA\u822A\u62CD\u4F30\u8BFB\uFF0C\u4E09\u3001\u56DB\u5C42\u4E3B\u5761\u7684\u5E73\u5747\u5761\u89D2\u7EA6\u4E3A 25\xB0\u300127\xB0\u3002"],["\u4E0B\u6A90",724,1473,1038,567,"\u5BF9\u7167\u526F\u9636\u548C\u4E00\u5C42\u6B63\u6A90\u3002\u4E24\u9053\u5C4B\u9762\u7684\u4E0A\u7F18\u5206\u522B\u6536\u5728\u5854\u8EAB\u548C\u6697\u5C42\u5899\u811A\u3002"]]},{id:"side",label:"\u659C\u4FA7",title:"\u5317\u504F\u4E1C\u659C\u770B",size:[1152,2048],caption:"\u4ECE\u8F6C\u89D2\u5411\u4E24\u4FA7\u770B\uFF0C\u5C4B\u9762\u3001\u5E73\u5EA7\u548C\u680F\u6746\u4F9D\u6B21\u9519\u5F00\u3002\u4E0A\u4E0B\u5BF9\u7167\u4E09\u3001\u56DB\u5C42\u7684\u74E6\u53E3\u3002",credit:bt("Felix Filnkoessl","DSC08457_(48292912946).jpg","by-sa","2.0"),spots:[["\u4E0A\u6A90",557,438,754,553,"\u4E94\u5C42\u4E2D\u6BB5\u5E73\u7F13\uFF0C\u4E34\u8FD1\u89D2\u90E8\u518D\u626C\u8D77\u3002\u56DB\u5C42\u6A90\u89D2\u4E0B\u65B9\u80FD\u770B\u5230\u5E73\u5EA7\u7684\u677F\u6CBF\u3002"],["\u5E73\u5EA7",550,888,787,515,"\u6BCF\u9762\u4E09\u6839\u77ED\u67F1\u4E0E\u4E0B\u65B9\u6311\u5934\u5BF9\u9F50\u3002\u677F\u6CBF\u3001\u680F\u677F\u548C\u5706\u5F62\u6276\u624B\u5206\u522B\u5EFA\u6A21\u3002"],["\u526F\u9636",521,1320,845,395,"\u6CBF\u8F6C\u89D2\u770B\u4E24\u9053\u6A90\u7EBF\u3002\u526F\u9636\u8FDB\u6DF1\u8F83\u5927\uFF0C\u7FFC\u89D2\u62AC\u5347\u4E5F\u66F4\u660E\u663E\u3002"]]},{id:"up",label:"\u4EF0\u89C6",title:"\u897F\u5357\u5854\u89D2\u4EF0\u89C6",size:[1920,1280],caption:"\u6CBF\u753B\u9762\u4E2D\u592E\u7684\u89D2\u6881\u5411\u4E0A\u770B\uFF0C\u6BD4\u8F83\u516D\u9053\u7FFC\u89D2\u7684\u8D77\u7FD8\uFF0C\u4EE5\u53CA\u74E6\u53E3\u5411\u4E24\u4FA7\u5EF6\u4F38\u7684\u66F2\u7EBF\u3002",credit:bt("marroyo12","DSF9361-18_(24674014287).jpg","by","2.0"),spots:[["\u7FFC\u89D2",1014,264,1040,510,"\u4E09\u5C42\u8D77\u7FD8\u6700\u7F13\uFF0C\u56DB\u3001\u4E94\u5C42\u7531\u4E2D\u6BB5\u5411\u8F6C\u89D2\u9010\u6E10\u62AC\u9AD8\u3002"],["\u94FA\u4F5C",1030,630,1e3,560,"\u89D2\u6881\u7684\u4E0B\u65B9\u662F\u8F6C\u89D2\u94FA\u4F5C\u3002\u5404\u5C42\u94FA\u4F5C\u4FDD\u7559\u4EE3\u8868\u6027\u6784\u4EF6\uFF0C\u5C1A\u672A\u9010\u6735\u590D\u539F\u3002"],["\u6A90\u4E0B",1e3,981,1250,571,"\u62D6\u8FC7\u89D2\u6881\u7AEF\u5934\uFF0C\u89C2\u5BDF\u526F\u9636\u4E0E\u4E00\u5C42\u7FFC\u89D2\u7684\u66F2\u7387\u5DEE\u5F02\u3002"]]},{id:"north",label:"\u5317\u9762",title:"\u5317\u95E8\u8FD1\u4EF0",size:[1080,1440],caption:"\u4ECE\u5317\u95E8\u770B\u56DB\u5C42\u5E73\u5EA7\u548C\u516D\u9053\u6A90\u53E3\u3002\u6A21\u578B\u91C7\u7528\u89C4\u5219\u516B\u89D2\u5F62\uFF0C\u4FDD\u7559\u5B9E\u666F\u4E2D\u7684\u5DE6\u53F3\u5DEE\u5F02\u4F9B\u6BD4\u8F83\u3002",credit:bt("Yumeto","20250604_Ying_Xian_Muta_(081622).jpg","by-sa","4.0"),spots:[["\u4E0A\u6A90",552,171,671,361,"\u4ECE\u4E0B\u65B9\u770B\uFF0C\u74E6\u53E3\u4F1A\u906E\u4F4F\u4E0A\u5C42\u680F\u6746\u7684\u4E00\u90E8\u5206\u3002"],["\u5E73\u5EA7",555,606,653,440,"\u6D4B\u7ED8\u8868\u786E\u5B9A\u660E\u5C42\u5730\u683F\u5E95\u6807\u9AD8\uFF0C\u677F\u6CBF\u548C\u680F\u6746\u76F8\u5BF9\u9AD8\u5EA6\u7531\u5256\u9762\u53CA\u7167\u7247\u4F30\u8BFB\u3002"],["\u4E0B\u6A90",536,930,967,420,"\u5BF9\u7167\u526F\u9636\u98DE\u693D\u3001\u9762\u4E2D\u74E6\u5F53\u4E0E\u7FFC\u89D2\u3002\u7167\u7247\u4E24\u4FA7\u56E0\u900F\u89C6\u548C\u73B0\u72B6\u53D8\u5F62\u7565\u6709\u5DEE\u522B\u3002"]]},{id:"nw",label:"\u897F\u5317",title:"\u897F\u5317\u9762 \xB7 \u4E09\u9053\u6A90\u53E3",size:[2e3,1350],caption:"\u4ECE\u811A\u624B\u67B6\u4E0A\u65B9\u7684\u526F\u9636\u5F80\u4E0A\u770B\uFF0C\u4F9D\u6B21\u662F\u4E00\u5C42\u548C\u4E8C\u5C42\u3002\u6570\u74E6\u5F53\u65F6\uFF0C\u4E24\u7AEF\u5171\u7528\u7684\u89D2\u74E6\u53E6\u8BA1\u3002\u7167\u7247\u4E2D\u90E8\u5206\u74E6\u53E3\u53D7\u906E\u6321\uFF0C\u6A21\u578B\u6309\u6574\u5761\u5784\u8DDD\u4F30\u6392\u3002",credit:bt("\u6797\u9AD8\u5FD7","\u4E2D\u570B\u5C71\u897F\u592A\u539F\u53E4\u8E5F441.jpg","by-sa","4.0",!0),spots:[["\u526F\u9636",1200,1171,1050,254,"\u6A21\u578B\u6392 49 \u679A\u666E\u901A\u74E6\u5F53\uFF0C\u5916\u5F84\u7EA6 16.6 \u5398\u7C73\u3002\u7167\u7247\u53F3\u7AEF\u51FA\u753B\uFF0C\u7ED3\u5408\u76F8\u90BB\u673A\u4F4D\u4F30\u7B97\uFF0C\u53EF\u80FD\u76F8\u5DEE\u4E00\u679A\u3002","porch-row"],["\u4E00\u5C42",1200,856,1170,252,"\u4E24\u89D2\u4E4B\u95F4\u7EA6 42 \u679A\uFF0C\u5916\u5F84\u7EA6 16.4 \u5398\u7C73\u3002\u7AEF\u90E8\u7684\u74E6\u5F53\u4E0E\u89D2\u6881\u91CD\u53E0\uFF0C\u679A\u6570\u53EF\u80FD\u5DEE\u4E00\u679A\u3002","first-row"],["\u4E8C\u5C42",1150,294,1e3,265,"\u6A21\u578B\u6392 40 \u679A\uFF0C\u5916\u5F84\u7EA6 16.3 \u5398\u7C73\u3002\u53EF\u5728\u300C\u6A90\u4E0B\u300D\u7684\u4E8C\u5C42\u9009\u300C\u897F\u5317\u6A90\u300D\u770B\u4E24\u7AEF\u3002","second-row"]]},{id:"south",prefix:"compare",label:"\u5357\u6B63\u5C04",title:"\u5357\u7ACB\u9762",size:[1416,1888],full:"\u5168\u5854",caption:"\u53EF\u9010\u5C42\u9009\u62E9\u6A90\u53E3\uFF0C\u6BD4\u8F83\u9762\u4E2D\u51FA\u6311\u548C\u7FFC\u89D2\u8D77\u7FD8\u3002\u7EA2\u8272\u7F51\u683C\u6765\u81EA\u539F\u56FE\u3002",credit:'\u6B63\u5C04\u56FE \xA9 <a href="https://doi.org/10.3390/buildings14051472" target="_blank" rel="noopener noreferrer">Lu Shi \u7B49\uFF0C2024\uFF0C\u56FE 7</a>\uFF0C<a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>\uFF0C\u88C1\u8FB9\u5E76\u7B49\u6BD4\u914D\u51C6\u3002',measures:A4,spots:[["\u526F\u9636",708,1602,1060],["\u4E00\u5C42",708,1480,930],["\u4E8C\u5C42",708,1250,890],["\u4E09\u5C42",708,1020,836],["\u56DB\u5C42",708,800,792,null,null,"apron"],["\u4E94\u5C42",708,600,750],["\u5239\u5EA7",682,430,220,158,"\u7816\u53F0\u4E0A\u7684\u5C0F\u6D1E\u671D\u5411\u897F\u5357\u3002\u62D6\u52A8\u5206\u754C\u7EBF\uFF0C\u89C2\u5BDF\u6D1E\u53E3\u4E0B\u6CBF\u4E0E\u74E6\u5784\u4EA4\u63A5\u5904\u3002","spire"]]}];var bi=n=>bt("Zhangzhugang","Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_"+n+".jpg","by-sa","3.0",!0),b1=n=>bt("ScareCriterion12","\u5E94\u53BF\u6728\u58542020_("+n+").jpg","by-sa","4.0"),Qr=[{id:"e0",label:"\u526F\u9636",title:"\u526F\u9636 \xB7 \u5357\u9762\u4E1C\u7AEF",size:[1280,852],caption:"\u53F3\u4E0B\u65B9\u53EF\u4EE5\u770B\u5230\u300C\u91D1\u5149\u666E\u7167\u300D\u533E\u3002\u7531\u6B63\u4E2D\u7684\u5706\u67F1\u5411\u4E0A\u770B\uFF0C\u8F6C\u89D2\u94FA\u4F5C\u5411\u5357\u9762\u548C\u4E1C\u5357\u9762\u4F38\u51FA\u3002",credit:bt("Gisling","Fogong_temple_corner_dougong.JPG","by","3.0"),spots:[["\u89D2\u6881",640,152,560,300,"\u6CBF\u89D2\u6881\u4E0B\u7F18\u770B\u5411\u6A90\u53E3\u3002\u5B9E\u666F\u4E2D\u7684\u60AC\u94CE\u906E\u4F4F\u4E86\u4E00\u90E8\u5206\u6881\u5934\u3002"],["\u8F6C\u89D2\u94FA\u4F5C",650,511,904,440,"\u6CBF\u89D2\u67F1\u5411\u4E0A\u770B\u3002\u5148\u5BF9\u7167\u4E0B\u5C42\u77ED\u6831\u4E0A\u7684\u4E24\u53EA\u6597\uFF0C\u518D\u770B\u4E0A\u5C42\u957F\u6831\u4F38\u5411\u4E24\u4FA7\u7684\u5F27\u5EA6\u3002","bracket"],["\u693D\u5934",225,157,444,275,"\u4E0A\u6392\u65B9\u5934\u4E3A\u98DE\u5B50\uFF0C\u4E0B\u6392\u5706\u5934\u4E3A\u6A90\u693D\u3002\u6CBF\u5DE6\u4FA7\u6A90\u53E3\u770B\u693D\u5217\u5982\u4F55\u8F6C\u5411\u89D2\u6881\u3002"]]},{id:"e1",label:"\u4E00\u5C42",view:"east-eave",title:"\u4E00\u5C42 \xB7 \u4E1C\u9762\u5357\u7AEF",size:[1400,860],caption:"\u56FE\u4E2D\u5411\u53F3\u5EF6\u4F38\u7684\u662F\u4E1C\u9762\u6B63\u6A90\uFF0C\u5411\u5DE6\u9000\u53BB\u7684\u662F\u4E1C\u5357\u9762\u3002\u4E0A\u65B9\u4E3A\u4E8C\u5C42\u5E73\u5EA7\uFF0C\u4E0B\u65B9\u4E3A\u526F\u9636\u74E6\u9876\u3002",credit:bt("Yumeto","20250604_Ying_Xian_Muta_(081247).jpg","by-sa","4.0",!0),spots:[["\u4E0A\u4E0B\u94FA\u4F5C",865,393,681,519,"\u74E6\u53E3\u4E0A\u65B9\u662F\u4E8C\u5C42\u5E73\u5EA7\u7684\u4E09\u9053\u659C\u6831\u3002\u4E0B\u65B9\u6CBF\u89D2\u67F1\u5411\u4E0A\u770B\uFF0C\u53EF\u89C1\u4E00\u5C42\u53CC\u4E0B\u6602\u548C\u89D2\u6881\u4E0B\u7684\u77ED\u51FA\u5934\u3002","bracket"],["\u89D2\u6881",674,500,530,372,"\u4ECE\u7FFC\u89D2\u5411\u53F3\u4E0B\u65B9\u770B\uFF0C\u89D2\u6881\u4F38\u51FA\u89D2\u67F1\u4E2D\u7EBF\u3002\u89D2\u67F1\u4E0B\u90E8\u88AB\u526F\u9636\u5C4B\u9876\u906E\u6321\u3002"],["\u67F1\u5934",1028,552,528,374,"\u4ECE\u4E1C\u9762\u5357\u7AEF\u89D2\u67F1\u5F80\u53F3\u6570\uFF0C\u7B2C\u4E00\u6839\u6A90\u67F1\u7684\u94FA\u4F5C\u5C45\u4E2D\u3002\u6CBF\u680C\u6597\u3001\u4E0B\u6602\u548C\u800D\u5934\u81EA\u4E0B\u800C\u4E0A\u770B\uFF0C\u67F1\u8EAB\u88AB\u526F\u9636\u74E6\u9876\u906E\u6321\u3002","column"],["\u8865\u95F4",1220,566,356,322,"\u67F1\u5934\u53F3\u4FA7\u662F\u4E1C\u9762\u5F53\u5FC3\u95F4\u7684\u8865\u95F4\u94FA\u4F5C\u3002\u89C2\u5BDF\u680C\u6597\u4E0B\u65B9\u7684\u77ED\u7ACB\u6728\uFF0C\u4EE5\u53CA\u680C\u6597\u4E0E\u65C1\u8FB9\u67F1\u5934\u7684\u9AD8\u5DEE\u3002","bay"],["\u4FA7\u9762\u5E03\u693D",345,535,474,323,"\u6CBF\u4E1C\u5357\u9762\u659C\u5411\u4E0A\u770B\uFF0C\u65B9\u98DE\u5B50\u5934\u4E0E\u5706\u693D\u5934\u5206\u6210\u4E24\u6392\uFF0C\u5728\u7FFC\u89D2\u5904\u6E10\u6B21\u8F6C\u5411\u3002"]]},{id:"e2",label:"\u4E8C\u5C42",direction:"\u4E1C\u6A90\u5357\u7AEF",title:"\u4E8C\u5C42 \xB7 \u4E1C\u5357\u9762\u4E0E\u4E1C\u9762\u8F6C\u89D2",size:[1500,968],caption:"\u4E2D\u95F4\u4E3A\u89D2\u67F1\uFF0C\u5DE6\u4FA7\u4E3A\u4E1C\u5357\u9762\uFF0C\u53F3\u4FA7\u4E3A\u4E1C\u9762\u3002\u6CBF\u89D2\u67F1\u770B\u5411\u4E24\u4FA7\uFF0C\u6BD4\u8F83\u659C\u51FA\u7684\u4E24\u7EC4\u6602\u5634\u3002",credit:b1(6),spots:[["\u4FA7\u6602",432,448,495,348,"\u5DE6\u4FA7\u4E24\u9053\u6602\u5634\u5728\u89D2\u67F1\u4E0E\u90BB\u67F1\u4E4B\u95F4\u3002\u5B9E\u666F\u4E24\u7FFC\u7A0D\u6709\u6B6A\u95EA\uFF0C\u6A21\u578B\u6309\u5BF9\u79F0\u5173\u7CFB\u5E03\u7F6E\u3002","side-ang"],["\u89D2\u6881",755,208,580,400,"\u89C2\u5BDF\u89D2\u6881\u5934\u548C\u5706\u693D\u7684\u76F8\u5BF9\u9AD8\u5EA6\uFF0C\u4EE5\u53CA\u8F6C\u89D2\u4E24\u4FA7\u7684\u6A90\u693D\u5982\u4F55\u6536\u5934\u3002"],["\u680C\u6597",756,690,535,360,"\u89D2\u67F1\u4E0A\u65B9\u7684\u680C\u6597\u627F\u6258\u7B2C\u4E00\u8DF3\u3002\u770B\u4E24\u4FA7\u6A2A\u6831\u5982\u4F55\u5411\u4E0A\u6258\u4F4F\u659C\u51FA\u7684\u6602\u3002"]]},{id:"e3",label:"\u4E09\u5C42",direction:"\u897F\u7AEF\u8FD1\u770B",title:"\u4E09\u5C42 \xB7 \u5357\u9762\u897F\u7AEF",size:[1536,984],caption:"\u753B\u9762\u53F3\u4FA7\u60AC\u300C\u91CA\u8FE6\u5854\u300D\u533E\u7684\u662F\u5357\u9762\uFF0C\u5DE6\u4FA7\u4E3A\u897F\u5357\u9762\u3002\u4E09\u5C42\u6A90\u4E0A\u53EF\u89C1\u56DB\u5C42\u5E73\u5EA7\u3002",credit:bi("13-01-44"),spots:[["\u8F6C\u89D2\u94FA\u4F5C",801,692,594,406,"\u5148\u627E\u89D2\u67F1\u6B63\u4E0A\u65B9\u7684\u680C\u6597\uFF0C\u518D\u770B\u89D2\u6881\u5934\u5411\u53F3\u4F38\u51FA\u7684\u8DDD\u79BB\u3002","bracket"],["\u8865\u95F4",278,708,387,307,"\u897F\u5357\u9762\u4E24\u67F1\u4E4B\u95F4\u7684\u659C\u6831\u5411\u5DE6\u53F3\u5C55\u5F00\u3002\u4E0B\u65B9\u7684\u5F69\u7ED8\u6A2A\u678B\u53EF\u4EE5\u5E2E\u52A9\u8FA8\u8BA4\u67F1\u95F4\u4F4D\u7F6E\u3002"],["\u5E73\u5EA7",797,214,710,382,"\u56DB\u5C42\u5E73\u5EA7\u4E0B\u7684\u94FA\u4F5C\u627F\u6258\u697C\u677F\u3002\u4ECE\u89D2\u671B\u67F1\u5411\u4E0B\u770B\uFF0C\u659C\u6831\u5206\u5411\u4E24\u9762\uFF0C\u6A2A\u6831\u5728\u540E\u65B9\u627F\u6258\u697C\u677F\u3002","deck"]]},{id:"e4",label:"\u56DB\u5C42",direction:"\u5357\u9762\u5168\u666F",title:"\u56DB\u5C42 \xB7 \u5357\u9762\u659C\u770B",size:[1600,960],caption:"\u753B\u9762\u6B63\u4E2D\u60AC\u300C\u5929\u4E0B\u5947\u89C0\u300D\u6A2A\u533E\u3002\u7531\u5DE6\u4FA7\u7FFC\u89D2\u6CBF\u693D\u5217\u770B\u5411\u53F3\u8FB9\u89D2\u67F1\u3002",credit:bi("12-54-43"),spots:[["\u7FFC\u89D2\u5E03\u693D",353,393,636,455,"\u5357\u9762\u897F\u7AEF\u7684\u89D2\u6881\u5411\u5DE6\u4F38\u51FA\u3002\u6CBF\u659C\u5411\u7684\u693D\u5217\u770B\u76F8\u90BB\u4E24\u9762\u5982\u4F55\u5728\u89D2\u90E8\u4EA4\u63A5\u3002"],["\u8F6C\u89D2\u94FA\u4F5C",1314,281,496,364,"\u5357\u9762\u4E1C\u7AEF\u89D2\u67F1\u5C45\u4E2D\uFF0C\u67F1\u5934\u4E0A\u7684\u6831\u548C\u6597\u5411\u4E24\u9762\u5C55\u5F00\u3002\u5B9E\u666F\u5404\u9762\u7684\u6B6A\u95EA\u672A\u9010\u89D2\u590D\u539F\u3002"],["\u60AC\u533E",902,373,672,405,"\u300C\u5929\u4E0B\u5947\u89C0\u300D\u4E0A\u65B9\u6709\u4E09\u5904\u5C16\u5F62\u51FA\u5934\uFF0C\u4E2D\u95F4\u4E3A\u8865\u95F4\uFF0C\u4E24\u8FB9\u4E3A\u67F1\u5934\u3002\u4E0B\u88D9\u4E0E\u4E24\u679A\u6728\u51FA\u5934\u4E4B\u95F4\u6709\u4E00\u9053\u7F1D\u3002","plaques"],["\u5E73\u5EA7",863,724,548,342,"\u6CBF\u5E73\u5EA7\u8FB9\u7F18\u7684\u51FA\u5934\u6728\u5411\u4E0B\u770B\uFF0C\u6B63\u4E2D\u8865\u95F4\u7684\u4E24\u652F\u659C\u6831\u4ECE\u9996\u8DF3\u6A2A\u6831\u4E24\u7AEF\u5411\u5916\u5206\u5F00\u3002","deck"]]},{id:"e5",label:"\u4E94\u5C42",direction:"\u4E1C\u6A90\u5168\u666F",title:"\u4E94\u5C42 \xB7 \u4E1C\u9762\u5F53\u5FC3\u95F4",size:[1440,906],caption:"\u4EE5\u300C\u89C9\u6D77\u300D\u533E\u4E24\u4FA7\u7684\u67F1\u5934\u4E3A\u53C2\u7167\u3002\u4E0A\u6392\u94FA\u4F5C\u627F\u6258\u6A90\u69EB\uFF0C\u4E0B\u6392\u627F\u6258\u4E94\u5C42\u5E73\u5EA7\u3002",credit:b1(4),spots:[["\u67F1\u5934",412,265,428,343,"\u300C\u89C9\u6D77\u300D\u533E\u5DE6\u4FA7\u67F1\u5934\u7684\u680C\u6597\u4E0A\u53E0\u77ED\u6831\u3002\u6CBF\u4E0A\u65B9\u4EE4\u6831\u770B\u66FF\u6728\u4E0E\u6A90\u678B\u7684\u8FDE\u63A5\u3002"],["\u6A90\u693D",512,84,709,167,"\u5706\u693D\u5728\u6A51\u6A90\u678B\u4E0A\u65B9\u4F9D\u6B21\u6392\u5F00\u3002\u69EB\u4F4D\u6309\u6D4B\u7ED8\u6570\u636E\uFF0C\u693D\u5F84\u6309\u8FD1\u7167\u548C\u7814\u7A76\u6A21\u578B\u63A8\u5B9A\u3002"],["\u5E73\u5EA7",694,757,796,290,"\u5F53\u5FC3\u95F4\u4E0B\u65B9\u4E09\u7EC4\u94FA\u4F5C\u5206\u522B\u5BF9\u5E94\u4E24\u4FA7\u67F1\u4F4D\u548C\u4E2D\u592E\u8865\u95F4\u3002\u5BF9\u7167\u6311\u5934\u4E0E\u680C\u6597\u7684\u4E0A\u4E0B\u5173\u7CFB\u3002","deck"]]}],Ma=[...Qr,{id:"wing4",floor:"e4",direction:"\u4E1C\u7AEF\u8F6C\u89D2",view:"corner4",title:"\u56DB\u5C42 \xB7 \u5357\u9762\u4E1C\u7AEF\u8F6C\u89D2",size:[1536,954],caption:"\u5DE6\u8FB9\u662F\u300C\u91D1\u57CE\u300D\u7AD6\u533E\uFF0C\u8F6C\u8FC7\u89D2\u67F1\u5C31\u662F\u60AC\u300C\u58EF\u89C0\u300D\u7684\u4E1C\u5357\u9762\u3002\u89D2\u8F74\u548C\u4E24\u7FFC\u5404\u51FA\u4E24\u8DF3\uFF0C\u6A2A\u6831\u5728\u7B2C\u4E8C\u8DF3\u6597\u4E0A\u65B9\u627F\u6258\u6A90\u678B\u3002",credit:bi("12-54-43"),spots:[["\u89D2\u8F74",780,589,661,620,"\u4ECE\u89D2\u67F1\u4E0A\u7684\u680C\u6597\u5411\u4E0A\uFF0C\u4E24\u9053\u534E\u6831\u6CBF\u89D2\u5E73\u5206\u7EBF\u4F9D\u6B21\u4F38\u51FA\u3002","bracket"],["\u659C\u6831",1095,595,668,414,"\u6CBF\u53F3\u4FA7\u770B\uFF0C\u4ECE\u89D2\u67F1\u659C\u51FA\u7684\u4E24\u652F\u6831\u9010\u5C42\u52A0\u957F\u3002\u5230\u4E0A\u9762\u7684\u6A2A\u6831\uFF0C\u65B9\u5411\u624D\u8F6C\u4E3A\u987A\u7740\u6A90\u9762\u3002","side-ang"],["\u8584\u5C16",393,501,558,297,"\u5DE6\u4FA7\u7684\u8584\u5C16\u6307\u5411\u300C\u91D1\u57CE\u300D\u4E0A\u89D2\uFF0C\u5C16\u7AEF\u4E0B\u7F18\u5FAE\u5782\u3002\u5C16\u7AEF\u4F4D\u7F6E\u7531\u6B63\u9762\u4E0E\u659C\u4FA7\u7167\u7247\u63A8\u5B9A\u3002","tips"]]},{id:"wing5",floor:"e5",direction:"\u5317\u7AEF\u8F6C\u89D2",view:"corner5",title:"\u4E94\u5C42 \xB7 \u4E1C\u9762\u5317\u7AEF\u8F6C\u89D2",size:[1608,1092],caption:"\u4ECE\u4E1C\u9762\u5411\u5317\u770B\uFF0C\u89D2\u67F1\u5728\u753B\u9762\u53F3\u4E0B\u3002\u77ED\u6831\u57AB\u5728\u680C\u6597\u4E0A\uFF0C\u659C\u6831\u6CBF\u5DE6\u4E0A\u65B9\u4F38\u51FA\uFF0C\u6311\u5934\u5728\u6A2A\u6831\u4E4B\u524D\u6536\u6210\u8584\u5203\u3002",credit:bt("ScareCriterion12","\u5E94\u53BF\u6728\u58542020_(4).jpg","by-sa","4.0",!0),spots:[["\u77ED\u6831",1267,844,677,484,"\u89D2\u67F1\u4E0A\u7684\u77ED\u6831\u4ECE\u680C\u6597\u91CC\u63A2\u51FA\uFF0C\u9732\u5728\u8F83\u957F\u7684\u659C\u6831\u4E0B\u65B9\u3002","bracket"],["\u6831\u7AEF",915,657,878,500,"\u6831\u5E95\u5728\u9760\u8FD1\u6597\u7684\u4F4D\u7F6E\u5411\u4E0A\u5377\u8D77\u3002\u6831\u7AEF\u7684\u6597\u627F\u63A5\u6A2A\u6831\u548C\u659C\u51FA\u7684\u8584\u5C16\u3002","side-ang"],["\u8584\u5C16",685,479,667,347,"\u8584\u5C16\u4E0A\u76AE\u659C\u524A\u3002\u5B9E\u62CD\u4E2D\u9E1F\u96C0\u505C\u5728\u65C1\u8FB9\uFF0C\u6D45\u8272\u78E8\u75D5\u6CBF\u7740\u7AEF\u5934\u5206\u5E03\u3002","tips"]]},{id:"petals",floor:"e2",direction:"\u6A90\u53E3\u7279\u5199",view:"petals",title:"\u4E8C\u5C42 \xB7 \u4E1C\u5357\u9762\u6A90\u53E3",size:[1320,620],caption:"\u6B63\u4E2D\u7684\u6EF4\u6C34\u4E0B\u6CBF\u5206\u6210\u4E94\u74E3\u3002\u6CBF\u7740\u7EA2\u8272\u8FDE\u6A90\u5411\u4E0B\u770B\uFF0C\u98DE\u693D\u7684\u7AEF\u9762\u7070\u767D\uFF0C\u4E0B\u68F1\u9732\u51FA\u6728\u8272\u3002\u4E24\u4FA7\u74E6\u7247\u4E0A\u7684\u82B1\u7EB9\u6DF1\u6D45\u4E0D\u4E00\u3002",credit:bt("ScareCriterion12","\u5E94\u53BF\u6728\u58542020_(6).jpg","by-sa","4.0",!0),spots:[["\u6EF4\u6C34",658,284,445,250,"\u82B1\u5FC3\u4E24\u8FB9\u4F38\u51FA\u5377\u53F6\uFF0C\u4E0B\u9762\u7684\u51F8\u8FB9\u968F\u82B1\u74E3\u8D77\u4F0F\u3002\u6D45\u6D6E\u96D5\u6309\u7167\u7247\u53EF\u8FA8\u7684\u8F6E\u5ED3\u63A8\u62DF\u3002","flower"],["\u98DE\u693D",625,454,421,271,"\u65B9\u5934\u98DE\u693D\u6709\u6D45\u7070\u8272\u7AEF\u9762\u548C\u659C\u524A\u7684\u4E0B\u68F1\u3002\u5B83\u540E\u9762\u8F83\u6697\u7684\u4E00\u6392\u662F\u5706\u6A90\u693D\u3002","end-cut"]]},{id:"b2",floor:"e2",direction:"\u5357\u6A90\u897F\u7AEF",title:"\u4E8C\u5C42 \xB7 \u5357\u9762\u897F\u7AEF\u659C\u770B",size:[1800,1080],caption:"\u89D2\u67F1\u5DE6\u4FA7\u662F\u897F\u5357\u9762\uFF0C\u53F3\u4FA7\u662F\u5357\u9762\u3002\u6CBF\u89D2\u6881\u5411\u4E0B\u770B\uFF0C\u4E24\u9053\u89D2\u6602\u5411\u5DE6\u4E0B\u65B9\u4F38\u51FA\u3002",credit:bi("12-54-25"),spots:[["\u89D2\u6602",911,533,515,379,"\u6BD4\u8F83\u4E24\u9053\u89D2\u6602\u7684\u6602\u5634\u9AD8\u5DEE\uFF0C\u518D\u770B\u4E0A\u65B9\u7684\u6728\u6784\u4EF6\u5982\u4F55\u627F\u6258\u89D2\u6881\u3002","corner-ang"],["\u4FA7\u6602",1212,475,476,352,"\u89D2\u67F1\u53F3\u4FA7\u7684\u4E24\u9053\u6602\u5634\u4ECE\u6A2A\u6831\u4E0B\u4F38\u51FA\u3002\u518D\u5F80\u53F3\u770B\uFF0C\u90BB\u67F1\u4E0A\u8FD8\u6709\u4E00\u7EC4\u6602\u5634\u3002","side-ang"],["\u67F1\u5934",1537,496,492,503,"\u6CBF\u5357\u9762\u7B2C\u4E00\u6839\u67F1\u5411\u4E0A\u627E\u680C\u6597\u3001\u4E24\u9053\u6602\u5634\u548C\u6A2A\u6831\u3002\u53F3\u8FB9\u9732\u51FA\u300C\u5929\u5BAE\u9AD8\u8073\u300D\u533E\u7684\u5DE6\u7AEF\u3002"],["\u897F\u5357\u9762",682,737,618,422,"\u8FD1\u3001\u8FDC\u4E24\u6839\u67F1\u4E0A\u7684\u6602\u5634\u6210\u5BF9\u4F38\u51FA\uFF0C\u5411\u753B\u9762\u5DE6\u4E0B\u65B9\u4F9D\u6B21\u9000\u8FDC\u3002"]]},{id:"c2",floor:"e2",direction:"\u5357\u6A90\u4E1C\u7AEF",title:"\u4E8C\u5C42 \xB7 \u5357\u9762\u4E1C\u7AEF\u8F6C\u89D2",size:[2e3,916],caption:"\u5DE6\u4FA7\u60AC\u300C\u5929\u5BAE\u9AD8\u8073\u300D\u533E\u7684\u662F\u5357\u9762\uFF0C\u53F3\u4FA7\u662F\u4E1C\u5357\u9762\u3002\u89D2\u6881\u6B63\u5BF9\u955C\u5934\uFF0C\u4E24\u4FA7\u7684\u6602\u5634\u90FD\u80FD\u770B\u5230\u3002",credit:bi("12-54-46"),spots:[["\u89D2\u6881",1008,378,592,394,"\u6CBF\u4E24\u9762\u74E6\u5F53\u4EA4\u4F1A\u5904\u5F80\u4E0B\u770B\uFF0C\u5706\u693D\u5728\u89D2\u6881\u4E24\u4FA7\u5206\u5F00\uFF0C\u89D2\u6881\u5934\u4E0B\u65B9\u60AC\u6709\u98CE\u94CE\u3002"],["\u4FA7\u6602",1009,580,781,403,"\u4EE5\u89D2\u67F1\u4E3A\u4E2D\u5FC3\uFF0C\u5BF9\u7167\u4E24\u4FA7\u6602\u5634\u4F38\u51FA\u7684\u8DDD\u79BB\u3002\u5B9E\u666F\u4E2D\u7684\u6728\u6784\u4EF6\u6709\u4E9B\u6B6A\u95EA\uFF0C\u6A21\u578B\u6309\u4E24\u4FA7\u5BF9\u79F0\u63A8\u62DF\u3002","side-ang"],["\u60AC\u533E",345,714,683,400,"\u6A2A\u533E\u4E0A\u7F18\u5411\u5916\u503E\uFF0C\u4E0B\u7F18\u53EF\u4EE5\u770B\u5230\u4E24\u5904\u6728\u6258\u3002\u533E\u53F3\u4FA7\u662F\u5357\u9762\u7684\u67F1\u5934\u94FA\u4F5C\u3002","plaques"],["\u8865\u95F4",1699,591,580,435,"\u53F3\u4FA7\u5F69\u7ED8\u6A2A\u678B\u7684\u4E2D\u6BB5\u57AB\u6709\u4E00\u622A\u77ED\u6728\u3002\u6CBF\u77ED\u6728\u5411\u4E0A\u627E\u680C\u6597\uFF0C\u770B\u8865\u95F4\u94FA\u4F5C\u5982\u4F55\u627F\u6258\u4E0A\u65B9\u7684\u6A90\u678B\u3002"]]},{id:"nw2",floor:"e2",direction:"\u897F\u5317\u6A90",title:"\u4E8C\u5C42 \xB7 \u897F\u5317\u9762\u6574\u5761",size:[2140,958],credit:bi("13-10-17"),caption:"\u897F\u5317\u9762\u4ECE\u5DE6\u8FB9\u7684\u89D2\u74E6\u5EF6\u4F38\u5230\u753B\u9762\u53F3\u4FA7\u7684\u8F6C\u89D2\uFF0C\u518D\u5F80\u53F3\u4E3A\u897F\u9762\u3002\u4E24\u679A\u89D2\u74E6\u95F4\u53EF\u8FA8\u8BA4\u51FA 40 \u679A\u666E\u901A\u74E6\u5F53\u3002\u5B9E\u62CD\u6A90\u7EBF\u5C40\u90E8\u6709\u8D77\u4F0F\uFF0C\u6A21\u578B\u4FDD\u7559\u89C4\u5219\u7684\u516B\u89D2\u5F62\u3002",spots:[["\u6574\u6392\u74E6\u5F53",764,502,1506,292,"\u6CBF\u7B52\u74E6\u6570\u5706\u5F62\u5F53\u9762\u3002\u76F8\u90BB\u4E24\u679A\u4E4B\u95F4\u4E0B\u51F9\u7684\u74E6\u7247\u662F\u6EF4\u6C34\uFF0C\u4E24\u7AEF\u5404\u6709\u4E00\u5904\u63A5\u5230\u89D2\u74E6\u4E0B\u65B9\u3002","row"],["\u5317\u7AEF",258,561,516,292,"\u4ECE\u5DE6\u8FB9\u7684\u89D2\u74E6\u5411\u53F3\u6570\uFF0C\u5148\u662F\u4E00\u7247\u5F27\u5F62\u6EF4\u6C34\uFF0C\u968F\u540E\u662F\u7B2C\u4E00\u679A\u666E\u901A\u74E6\u5F53\u3002","left-end"],["\u897F\u7AEF",1430,415,585,331,"\u89D2\u74E6\u987A\u7740\u5782\u810A\u7684\u65B9\u5411\u51FA\u6311\uFF0C\u5DE6\u53F3\u4E24\u7247\u6EF4\u6C34\u5411\u5185\u6536\uFF0C\u538B\u5728\u89D2\u74E6\u7684\u540E\u7F18\u4E0B\u65B9\u3002","right-end"]]},{id:"b3",floor:"e3",direction:"\u4E1C\u7AEF\u8F6C\u89D2",title:"\u4E09\u5C42 \xB7 \u5357\u9762\u4E1C\u7AEF\u8F6C\u89D2",size:[1600,1e3],caption:"\u5DE6\u4FA7\u7AD6\u533E\u6302\u5728\u5357\u9762\uFF0C\u53F3\u4FA7\u6A2A\u533E\u6302\u5728\u4E1C\u5357\u9762\u3002\u6B63\u4E2D\u89D2\u67F1\u4E0A\u7684\u94FA\u4F5C\u5411\u4E24\u9762\u5C55\u5F00\uFF0C\u4E0A\u65B9\u53EF\u89C1\u56DB\u5C42\u5E73\u5EA7\u4E0B\u7684\u680C\u6597\u3002",credit:bi("12-46-36"),spots:[["\u8F6C\u89D2",791,608,874,434,"\u6CBF\u89D2\u67F1\u5411\u4E0A\u770B\uFF0C\u7B2C\u4E00\u8DF3\u548C\u7B2C\u4E8C\u8DF3\u5DE6\u53F3\u90FD\u6709\u659C\u51FA\u7684\u6831\u3002\u518D\u770B\u89D2\u6881\u4E24\u65C1\u5411\u5916\u6311\u51FA\u7684\u5C16\u5934\u3002","bracket"],["\u98CE\u94CE",843,395,424,320,"\u89D2\u6881\u4E0B\u60AC\u7740\u98CE\u94CE\uFF0C\u906E\u4F4F\u4E86\u8F6C\u89D2\u94FA\u4F5C\u7684\u4E0A\u90E8\u3002\u62D6\u52A8\u5206\u754C\u7EBF\u53EF\u770B\u6E05\u6A21\u578B\u4E2D\u7684\u627F\u6258\u5173\u7CFB\u3002"],["\u51FA\u5934",548,531,411,271,"\u5DE6\u4FA7\u6A90\u678B\u4E0B\u6709\u4E24\u5904\u5C16\u5934\uFF0C\u5206\u522B\u671D\u89D2\u67F1\u548C\u5357\u9762\u90BB\u67F1\u7684\u65B9\u5411\u4F38\u51FA\u3002","tips"],["\u693D\u5934",289,439,493,234,"\u74E6\u53E3\u4E0B\u65B9\u7684\u65B9\u5934\u662F\u98DE\u5B50\uFF0C\u4E0B\u4E00\u6392\u5706\u5934\u662F\u6A90\u693D\u3002"]]},{id:"c3",floor:"e3",direction:"\u897F\u7AEF\u659C\u770B",title:"\u4E09\u5C42 \xB7 \u5357\u9762\u897F\u7AEF\u659C\u770B",size:[1900,1133],caption:"\u4ECE\u4E1C\u5357\u4FA7\u659C\u770B\u5357\u9762\uFF0C\u5DE6\u4FA7\u6A90\u53E3\u6CBF\u897F\u5357\u9762\u5411\u8FDC\u5904\u5EF6\u4F38\u3002\u53F3\u4FA7\u300C\u91CB\u8FE6\u5854\u300D\u7AD6\u533E\u5411\u6A90\u5916\u503E\u659C\u3002",credit:bi("12-54-28"),spots:[["\u7FFC\u89D2",440,510,811,549,"\u6CBF\u5DE6\u4FA7\u6A90\u53E3\u5411\u4E0A\u770B\uFF0C\u693D\u5934\u9010\u6E10\u8F6C\u5411\u89D2\u6881\u3002\u98DE\u5B50\u548C\u6A90\u693D\u7684\u7AEF\u5934\u5728\u89D2\u90E8\u5F62\u6210\u4E24\u6761\u5F27\u7EBF\u3002"],["\u8F6C\u89D2",867,557,608,456,"\u4ECE\u89D2\u67F1\u9876\u7AEF\u770B\u659C\u6831\u5982\u4F55\u5206\u5411\u4E24\u9762\u3002\u53F3\u4E0A\u65B9\u662F\u5357\u9762\u67F1\u5934\uFF0C\u5DE6\u4E0B\u65B9\u662F\u897F\u5357\u9762\u67F1\u5934\u3002","bracket"],["\u897F\u5357\u9762",510,788,589,525,"\u987A\u7740\u6A2A\u678B\u5BFB\u627E\u76F8\u90BB\u4E24\u67F1\u4E4B\u95F4\u7684\u659C\u6831\u3002\u8D8A\u9760\u8FD1\u753B\u9762\u5DE6\u4FA7\uFF0C\u94FA\u4F5C\u7684\u51FA\u6311\u8D8A\u5BB9\u6613\u4ECE\u4FA7\u9762\u770B\u6E05\u3002"],["\u60AC\u533E",1424,512,619,661,"\u300C\u91CB\u8FE6\u5854\u300D\u7AD6\u533E\u4E0A\u7F18\u9760\u8FD1\u6A90\u693D\uFF0C\u4E0B\u7F18\u60AC\u5728\u95E8\u4E0A\u3002\u533E\u9762\u5916\u503E\u7684\u89D2\u5EA6\u4F9D\u636E\u591A\u5F20\u659C\u62CD\u7167\u7247\u63A8\u5B9A\u3002","plaques"]]},{id:"b4",floor:"e4",direction:"\u4E1C\u5357\u8FD1\u770B",title:"\u56DB\u5C42 \xB7 \u5929\u4E0B\u5947\u89C0",size:[1960,1136],credit:bi("12-46-36"),caption:"\u4ECE\u4E1C\u5357\u4FA7\u8FD1\u770B\u5F53\u5FC3\u95F4\u3002\u4E24\u8DF3\u534E\u6831\u7684\u7AEF\u5934\u5411\u4E0B\u6536\u5706\uFF0C\u5C16\u5F62\u51FA\u5934\u5728\u66F4\u9AD8\u4E00\u5C42\uFF0C\u4E0E\u4EE4\u6831\u76F8\u4EA4\u3002",spots:[["\u60AC\u533E",982,626,1556,777,"\u770B\u533E\u9876\u4E0E\u4E09\u6512\u94FA\u4F5C\u4E4B\u95F4\u7684\u7A7A\u9699\u3002\u533E\u9762\u4E0A\u7F18\u5411\u5916\u503E\u7EA6 43\xB0\uFF0C\u5DE6\u53F3\u5404\u6709\u4E00\u65B9\u7AD6\u533E\u3002","plaques"],["\u94FA\u4F5C",1056,388,845,467,"\u6B63\u4E2D\u300C\u6B66\u300D\u5B57\u4E0A\u65B9\u662F\u8865\u95F4\u94FA\u4F5C\u3002\u6CBF\u4E24\u4FA7\u4EE4\u6831\u5411\u4E2D\u95F4\u770B\uFF0C\u5C16\u5634\u4E0A\u76AE\u659C\u524A\uFF0C\u8584\u7AEF\u5411\u524D\u4F38\u51FA\u3002","bracket"],["\u95E8\u7C2A",975,881,939,459,"\u6A2A\u678B\u524D\u9732\u51FA\u4E24\u5757\u77ED\u6728\uFF0C\u7AEF\u90E8\u5E26\u69FD\u3002\u4E0B\u88D9\u6709\u8D77\u4F0F\uFF0C\u80CC\u9762\u627F\u6258\u505A\u6CD5\u6309\u7167\u7247\u63A8\u62DF\u3002","tips"]]},{id:"c4",floor:"e4",direction:"\u897F\u5357\u4EF0\u770B",title:"\u56DB\u5C42 \xB7 \u67F1\u5934\u4E0E\u4E0A\u6846",size:[2016,1272],credit:bi("13-01-44"),caption:"\u4ECE\u897F\u5357\u4FA7\u770B\u4E3B\u533E\u5916\u7FFB\u7684\u4FA7\u5E2E\u3002\u4E0A\u6846\u4ECE\u4E24\u8FB9\u7684\u67F1\u5934\u94FA\u4F5C\u524D\u7ECF\u8FC7\uFF0C\u4E2D\u592E\u8865\u95F4\u85CF\u5728\u533E\u540E\u3002",spots:[["\u60AC\u533E",1048,655,1680,1040,"\u770B\u4E24\u4FA7\u5377\u5934\u4E0E\u76F8\u90BB\u5C0F\u533E\u4E4B\u95F4\u7684\u7F1D\u9699\u3002\u4E0A\u65B9\u5C16\u5634\u4F38\u5411\u6A90\u5916\uFF0C\u533E\u6846\u4E0E\u534E\u6831\u5206\u5F00\u3002","plaques"],["\u94FA\u4F5C",1015,444,1082,602,"\u9760\u8FD1\u4E0A\u6846\u7684\u662F\u4E8C\u8DF3\u6597\u3002\u5176\u4E0A\uFF0C\u5C16\u5F62\u800D\u5934\u4E0E\u4EE4\u6831\u540C\u5C42\u3002\u4E24\u8DF3\u6597\u5FC3\u8DDD\u67F1\u8F74\u5206\u522B\u4E3A 480 \u548C 810 \u6BEB\u7C73\u3002","bracket"],["\u67F1\u5934",633,345,771,473,"\u4ECE\u300C\u9D08\u5854\u300D\u53F3\u4E0A\u65B9\u5411\u5185\u770B\uFF0C\u897F\u4FA7\u67F1\u5934\u94FA\u4F5C\u4E0A\u65B9\u6709\u4E00\u6392\u627F\u6258\u6A90\u678B\u7684\u6563\u6597\u3002","column"]]}];var kc=qs.find(n=>n.id==="nw"),Bc=["\u526F\u9636","\u4E00\u5C42","\u4E8C\u5C42","\u4E09\u5C42","\u56DB\u5C42","\u4E94\u5C42"],M1={so:["\u5357","\u897F\u7AEF","\u4E1C\u7AEF",bt("ScareCriterion12","\u5E94\u53BF\u6728\u58542020_(2).jpg","by-sa","4.0",!0)],se:["\u4E1C\u5357","\u5357\u7AEF","\u4E1C\u7AEF",bt("Yumeto","20250604_Ying_Xian_Muta_(080826).jpg","by-sa","4.0",!0)],ea:["\u4E1C","\u5357\u7AEF","\u5317\u7AEF",bt("Yumeto","20250604_Ying_Xian_Muta_(081247).jpg","by-sa","4.0",!0)],ne:["\u4E1C\u5317","\u4E1C\u7AEF","\u5317\u7AEF",bt("Yumeto","20250604_Ying_Xian_Muta_(081325).jpg","by-sa","4.0",!0)],no:["\u5317","\u4E1C\u7AEF","\u897F\u7AEF",bt("Yumeto","20250604_Ying_Xian_Muta_(081622).jpg","by-sa","4.0",!0)],nw:["\u897F\u5317","\u5317\u7AEF","\u897F\u7AEF",bt("Zhangzhugang","Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-10-29.jpg","by-sa","3.0",!0)],we:["\u897F","\u5317\u7AEF","\u5357\u7AEF",bt("Yumeto","20250604_Ying_Xian_Muta_(081824).jpg","by-sa","4.0",!0)],sw:["\u897F\u5357","\u897F\u7AEF","\u5357\u7AEF",bt("\u6797\u9AD8\u5FD7","\u4E2D\u570B\u5C71\u897F\u592A\u539F\u53E4\u8E5F431.jpg","by-sa","4.0",!0)]},Oc={se0:"\u4E1C\u7AEF\u9970\u4EF6\u906E\u6321\u5C40\u90E8\uFF0C\u6CBF\u6EF4\u6C34\u7684\u51F9\u5F27\u590D\u6838\u3002",se1:"\u4E24\u7AEF\u4E0E\u76F8\u90BB\u5761\u9762\u6709\u91CD\u53E0\uFF0C\u5357\u7AEF\u524D\u4E24\u5784\u8F83\u5BC6\u3002",se2:"\u4E1C\u7AEF\u810A\u9970\u4E24\u8FB9\u5747\u6709\u5706\u5F53\uFF0C\u672B\u7247\u6EF4\u6C34\u5728\u7B2C\u56DB\u5341\u679A\u548C\u89D2\u74E6\u4E4B\u95F4\u3002",se3:"\u4E1C\u4FA7\u7AEF\u90E8\u89D2\u74E6\u53D7\u5230\u906E\u6321\uFF0C\u7ED3\u5408\u4E1C\u9762\u7167\u7247\u590D\u6838\u3002",se4:"\u5357\u7AEF\u4E09\u679A\u95F4\u8DDD\u6536\u7A84\uFF0C\u9AD8\u5904\u7EB9\u9970\u96BE\u8FA8\u3002",se5:"\u5357\u7AEF\u9996\u679A\u4E0E\u89D2\u74E6\u76F8\u90BB\uFF0C\u7EA6\u6709 29 \u679A\u666E\u901A\u74E6\u5F53\uFF0C\u7AEF\u90E8\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",ea0:"\u5357\u7AEF\u89D2\u74E6\u4E0E\u9996\u679A\u666E\u901A\u74E6\u5F53\u4E4B\u95F4\u53EF\u8FA8\u4E00\u7247\u5BBD\u6EF4\u6C34\uFF0C\u8FD1\u4E2D\u6BB5\u6570\u679A\u53D7\u9AD8\u5149\u5F71\u54CD\u3002",ea1:"\u4E24\u7AEF\u5148\u6536\u5BC6\uFF0C\u89D2\u74E6\u4E0E\u7B2C\u4E00\u679A\u4E4B\u95F4\u7565\u5BBD\u3002",ea2:"\u5317\u7AEF\u810A\u9970\u5728\u5012\u6570\u4E24\u5784\u4E4B\u95F4\uFF0C\u672B\u7247\u6EF4\u6C34\u63A5\u5230\u6700\u5916\u7684\u89D2\u74E6\u3002",ea3:"\u5357\u7AEF\u7B2C\u4E00\u679A\u53D7\u89D2\u9970\u906E\u6321\uFF0C\u7ED3\u5408\u76F8\u90BB\u4E1C\u5357\u9762\u659C\u7167\u8BFB\u6570\u3002",ea4:"\u5357\u7AEF\u53CD\u5149\uFF0C\u5317\u7AEF\u4EE5\u89D2\u74E6\u524D\u7684\u51F9\u5F27\u4E3A\u754C\u3002",ea5:"\u5317\u7AEF\u4E24\u679A\u6A2A\u5411\u538B\u7F29\uFF0C\u5916\u5F84\u6309\u4E2D\u6BB5\u8F6E\u5ED3\u4F30\u8BFB\u3002",we0:"\u4E2D\u6BB5\u5784\u8DDD\u8F83\u5927\uFF0C\u5357\u4FA7\u9010\u6E10\u6536\u7D27\u3002\u6CBF\u4E24\u7FFC\u9010\u679A\u590D\u70B9\u4E3A 48 \u679A\u3002",we1:"\u5317\u7AEF\u4E0E\u89D2\u9970\u6709\u906E\u6321\uFF0C\u5357\u7AEF\u6EF4\u6C34\u9010\u6E10\u62AC\u8D77\uFF0C\u7AEF\u90E8\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",we2:"\u7ED3\u5408 2013 \u5E74\u897F\u9762\u8FD1\u7167\uFF0C\u6CBF\u6EF4\u6C34\u5F27\u7EBF\u6838\u5BF9\u7EA6 40 \u679A\uFF0C\u89D2\u9970\u906E\u6321\u5904\u4E3A\u4F30\u8BFB\u3002",we3:"2013 \u5E74\u8FD1\u7167\u4E24\u89D2\u95F4\u53EF\u6570 39 \u679A\uFF0C2025 \u5E74\u4EF0\u89C6\u5357\u7AEF\u4E0E\u89D2\u9970\u91CD\u53E0\uFF0C\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",we4:"\u7ED3\u5408 2013 \u5E74\u8FD1\u7167\uFF0C\u6838\u5BF9\u5317\u7AEF\u6EF4\u6C34\u4E0E\u89D2\u74E6\u7684\u5206\u754C\uFF0C\u7AEF\u90E8\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",we5:"2013 \u5E74\u8FD1\u7167\u53EF\u8FA8 29 \u679A\uFF0C\u4EF0\u89C6\u5357\u7AEF\u6700\u540E\u4E00\u9053\u8F6E\u5ED3\u4E0E\u89D2\u74E6\u91CD\u53E0\uFF0C\u5408\u5E76\u8BA1\u4F5C\u89D2\u74E6\u3002",so0:"\u4EE5\u5357\u9762\u6B63\u5C04\u56FE\u4E3A\u51C6\uFF0C\u4E24\u7AEF\u53C2\u7167 2008 \u5E74\u6797\u9AD8\u5FD7\u6B63\u9762\u7167\u7247\u3002\u683C\u7EBF\u906E\u6321\u5904\u4F30\u8BFB\uFF0C\u5BB9\u8BB8\u76F8\u5DEE\u4E00\u679A\u3002",so1:"\u53F3\u7AEF\u5C11\u91CF\u6811\u679D\u906E\u6321\uFF0C\u7ED3\u5408\u5357\u9762\u659C\u7167\u590D\u6838\u3002",so2:"\u53E6\u4EE5 2013 \u5E74\u8FD1\u7167\u590D\u6838\uFF0C\u897F\u4FA7\u8FB9\u5784\u4E0E\u89D2\u74E6\u91CD\u53E0\u3002",so3:"\u89D2\u74E6\u81F3\u9996\u679A\u7684\u95F4\u8DDD\u4E24\u7AEF\u4E0D\u4E00\uFF0C\u53C2\u8003 2013 \u5E74\u5357\u7ACB\u9762\u8FD1\u7167\u3002",so4:"\u4E24\u7AEF\u9AD8\u5149\u906E\u6321\uFF0C\u7ED3\u5408\u5357\u504F\u4E1C\u4EF0\u89C6\u4F30\u6392\u3002",so5:"\u8F6C\u89D2\u5904\u8F6E\u5ED3\u91CD\u5408\uFF0C\u7ED3\u5408\u4EF0\u89C6\u590D\u6838\uFF0C\u53EF\u80FD\u76F8\u5DEE\u4E00\u679A\u3002",no0:"\u6CBF\u4E24\u7AEF\u89D2\u74E6\u81F3\u4E2D\u592E\u9010\u679A\u590D\u6838\uFF0C\u4E1C\u7AEF\u62AC\u8D77\u8F83\u660E\u663E\uFF0C\u897F\u7AEF\u53D7\u4EAE\u5149\u5E72\u6270\u3002",no1:"\u4E1C\u5317\u89D2\u4E0B\u65B9\u53EF\u89C1\u9996\u679A\u666E\u901A\u5F53\u9762\uFF0C\u897F\u7AEF\u4E0E\u89D2\u74E6\u95F4\u9699\u8F83\u7A84\u3002",no2:"\u4E1C\u7AEF\u8D77\u7FD8\u540E\u6570\u679A\u504F\u4F4E\uFF0C\u4E2D\u6BB5\u6E10\u5411\u897F\u62AC\u8D77\uFF0C\u4E0D\u5B9C\u6309\u6C34\u5E73\u76F4\u7EBF\u6392\u74E6\u3002",no3:"\u4E1C\u7AEF\u7B2C\u4E8C\u5784\u4E0E\u89D2\u9970\u91CD\u53E0\u3002\u53E6\u6838\u5317\u504F\u4E1C\u659C\u7167\uFF0C\u53EF\u8FA8\u7EA6 39 \u81F3 40 \u679A\uFF0C\u6682\u53D6 39 \u679A\u3002",no4:"\u5411\u897F\u7AEF\u8FFD\u8E2A\u6EF4\u6C34\u4E0B\u6CBF\uFF0C\u7ED3\u5408\u5317\u504F\u4E1C\u673A\u4F4D\u6821\u9A8C\u4E24\u89D2\uFF0C\u8FB9\u7F18\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",no5:"\u636E\u5929\u7A7A\u886C\u51FA\u7684\u7B52\u74E6\u8F6E\u5ED3\u4F30\u6392\uFF0C\u4E1C\u897F\u4E24\u7AEF\u4E0E\u89D2\u74E6\u91CD\u53E0\uFF0C\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",nw3:"\u5317\u7AEF\u89D2\u74E6\u53D7\u900F\u89C6\u538B\u7F29\uFF0C\u7ED3\u5408\u53E6\u4E00\u5F20\u897F\u9762\u8FD1\u7167\u6838\u5BF9\u3002",nw4:"\u4ECE\u5317\u7AEF\u6570\u7B2C\u4E5D\u5784\u7684\u5F53\u9762\u6709\u6697\u7F3A\u53E3\uFF0C\u4E24\u4FA7\u6EF4\u6C34\u4ECD\u8FDE\u7EED\u3002",nw5:"\u5317\u7AEF\u4E0E\u89D2\u74E6\u91CD\u53E0\uFF0C\u6309\u540C\u5C42\u53E6\u4E00\u89D2\u5EA6\u4F30\u6392\u3002",ne0:"\u89D2\u9970\u6321\u4F4F\u4E86\u4E24\u7AEF\uFF0C\u56FE\u4E2D\u865A\u7EBF\u8868\u793A\u4F30\u8BFB\u4F4D\u7F6E\u3002",ne1:"\u4E1C\u7AEF\u6709\u4E00\u679A\u88AB\u906E\u6321\uFF0C\u7ED3\u5408\u504F\u4E1C\u673A\u4F4D\u4F30\u6392\u3002",ne2:"\u9760\u8FD1\u4E24\u7AEF\u7684\u51E0\u5784\u6BD4\u4E2D\u95F4\u5BC6\uFF0C\u6EF4\u6C34\u4E5F\u968F\u4E4B\u6536\u7A84\u3002",ne3:"\u4E1C\u7AEF\u89D2\u74E6\u4E0E\u7B2C\u4E00\u679A\u76F8\u90BB\uFF0C\u7ED3\u5408\u5317\u9762\u659C\u89C6\u6838\u5BF9\u3002",ne4:"\u5317\u7AEF\u53D7\u906E\u6321\uFF0C\u8BA1\u6570\u53EF\u80FD\u76F8\u5DEE\u4E00\u679A\u3002",ne5:"\u6700\u5916\u4E00\u5784\u7684\u8F6E\u5ED3\u8F83\u6A21\u7CCA\uFF0C\u7EB9\u6837\u501F\u7528\u4E0B\u5C42\u8FD1\u7167\u3002",sw0:"\u811A\u624B\u67B6\u906E\u6321\uFF0C\u53E6\u636E\u65E0\u67B6\u659C\u7167\u4F30\u6392\uFF0C\u53EF\u80FD\u76F8\u5DEE\u4E24\u679A\u3002",sw1:"\u5411\u5357\u7AEF\u770B\uFF0C\u6EF4\u6C34\u7684\u5F27\u7EBF\u968F\u7B52\u74E6\u9010\u6E10\u62AC\u8D77\u3002",sw2:"\u6309\u7B52\u74E6\u4E2D\u7EBF\u590D\u6838\u4E24\u7FFC\uFF0C\u7AEF\u90E8\u8BA1\u6570\u53EF\u80FD\u76F8\u5DEE\u4E00\u679A\u3002",sw3:"\u89D2\u74E6\u4E0E\u666E\u901A\u74E6\u5F53\u7684\u5206\u754C\u6A21\u7CCA\uFF0C\u4F30\u8BFB\u4E3A 38 \u81F3 39 \u679A\u3002",sw4:"\u6CBF\u5706\u5F53\u4E0B\u65B9\u7684\u660E\u6697\u76F8\u95F4\u5904\u590D\u6838\u95F4\u8DDD\uFF0C\u89D2\u7AEF\u53EF\u80FD\u5DEE\u4E00\u679A\u3002",sw5:"\u89D2\u74E6\u4E0E\u4E24\u65C1\u7684\u7B52\u74E6\u7565\u6709\u91CD\u53E0\uFF0C\u7AEF\u90E8\u53EF\u80FD\u5DEE\u4E00\u679A\u3002"},S1=["hip-porch","hip-one","hip-beast","hip-three","hip-low","hip-five"],T1=[["\u810A\u7AEF",565,1070,390,228,"\u526F\u9636\u810A\u517D\u7ACB\u5728\u810A\u7AEF\uFF0C\u5957\u517D\u5219\u5728\u74E6\u5F53\u4E0B\u65B9\u3002\u5B9E\u62CD\u4E2D\u811A\u624B\u67B6\u906E\u4F4F\u4E86\u90E8\u5206\u74E6\u53E3\u3002","ridge"],["\u810A\u7AEF",656,802,356,202,"\u6CBF\u5DE6\u4FA7\u8F6E\u5ED3\u8FA8\u8BA4\u810A\u517D\u548C\u5411\u5916\u63A2\u51FA\u7684\u5957\u517D\u3002\u538B\u9876\u74E6\u5411\u540E\u63A5\u5165\u5C4B\u9762\u3002","ridge"],["\u810A\u517D",304,378,548,274,"\u6247\u5F62\u51A0\u9970\u4E0B\u65B9\u53EF\u89C1\u5F20\u5F00\u7684\u517D\u53E3\u3002\u987A\u7740\u517D\u5EA7\u5411\u53F3\u770B\uFF0C\u6D45\u8272\u53E0\u74E6\u5939\u5728\u4E24\u9053\u7070\u74E6\u4E4B\u95F4\u3002","ridge"],["\u53E0\u74E6",314,364,525,287,"\u810A\u5EA7\u524D\u7F18\u7565\u5FAE\u503E\u659C\uFF0C\u4FA7\u9762\u8584\u74E6\u5C42\u5C42\u76F8\u53E0\uFF0C\u6700\u4E0A\u65B9\u7684\u538B\u9876\u74E6\u5206\u6BB5\u642D\u63A5\u3002","ridge"],["\u5377\u5C3E",307,274,473,254,"\u56DB\u5C42\u810A\u517D\u8EAB\u5F62\u4F4E\uFF0C\u5934\u90E8\u4EF0\u8D77\uFF0C\u80CC\u540E\u6709\u5185\u5377\u7684\u77ED\u5C3E\u3002\u4E0B\u65B9\u7684\u7B52\u74E6\u6CBF\u810A\u811A\u642D\u63A5\u3002","ridge"],["\u7275\u94FE",473,347,594,292,"\u4E94\u5C42\u810A\u7AEF\u4EE5\u5706\u74E6\u5C01\u5934\u3002\u94C1\u94FE\u4ECE\u9760\u5185\u7684\u4E00\u6BB5\u810A\u80CC\u5F15\u5411\u5854\u5239\uFF0C\u6A90\u4E0B\u4ECD\u6709\u5957\u517D\u3002","ridge"]],w1=n=>Number((n/10).toFixed(1));function E4(n){let e=n.slice(0,2),t=Number(n[2]),[i,s,r,o]=M1[e],a=n==="so0"?qs.find(_=>_.id==="south").credit:o,{size:l,ends:c,marks:h,estimated:u,observed:f,model:d}=kf[n],g=ti.ordinaryPerFace[t],v=w1(ti.diameterMm[t]),m=w1(2*Math.tan(Math.PI/8)*ti.eaveRadiusMm[t]/(g+1)),[[p,w],[M,y]]=c,S=M-p,A=`\u6A21\u578B\u540C\u5C42\u6BCF\u9762\u63A8\u6392 ${g} \u679A\uFF0C\u89D2\u74E6\u53E6\u8BA1\u3002\u5916\u5F84\u7EA6 ${v} \u5398\u7C73\uFF0C\u57FA\u51C6\u4E2D\u5FC3\u8DDD\u7EA6 ${m} \u5398\u7C73\u3002${t===5?"\u4E94\u5C42\u5404\u9762\u5F71\u50CF\u4F30\u8BFB\u5DEE\u5F02\u8F83\u5927\u3002":""}`,T=h?.[2*Math.floor(f/2)+1]??(w+y)/2,R=[[s,p+.085*S,w,.31*S,.19*S,Oc[n]+" \u4E24\u679A\u5706\u5F53\u4E4B\u95F4\u7684\u51F9\u5F27\u4E3A\u6EF4\u6C34\u3002","left-end"],["\u4E2D\u6BB5",(p+M)/2,T,.38*S,.19*S,A,"row"],[r,M-.085*S,y,.31*S,.19*S,Oc[n]+" \u6700\u5916\u4E00\u7247\u6EF4\u6C34\u6536\u5728\u89D2\u74E6\u4E0B\u65B9\u3002","right-end"]];return n==="se3"&&R.push(["\u56DB\u5C42\u89D2",624,99,964,274,"\u4E09\u5C42\u74E6\u53E3\u4E0A\u65B9\u662F\u56DB\u5C42\u3002\u770B\u300C\u58EF\u89C0\u300D\u4E24\u4FA7\u7684\u8F6C\u89D2\uFF0C\u659C\u6831\u9010\u8DF3\u5411\u5916\u4F38\u51FA\uFF0C\u6A2A\u6831\u5728\u7B2C\u4E8C\u8DF3\u6597\u4E0A\u65B9\u3002","bracket"]),e==="nw"&&R.push(T1[t]),n==="nw4"&&(R[0]=[s,h[14],h[15],S*.36,S*.205,Oc[n],"left-end"]),{id:n,face:e,level:t,marks:h,estimated:u,observed:f,model:d,count:g,full:"\u6574\u5761",size:l,spots:R,credit:a,direction:Bc[t],title:i+"\u9762 \xB7 "+Bc[t],caption:A+Oc[n],view:{no0:"kiln0",so1:"kiln1",so2:"kiln2",so3:"kiln3",so4:"kiln4",se3:"corner4",se2:"se-hip",ea2:"se-hip",we0:"west-porch",nw4:"nw-high",ne2:"ne-tile",sw3:"sw-tile"}[n]}}var C4=[kc,kc,Ma.find(n=>n.id==="nw2")].map((n,e)=>({...n,prefix:n.id,id:["nw-porch","nw-first","nw-second"][e],title:"\u897F\u5317\u9762 \xB7 "+Bc[e],direction:Bc[e],face:"nw",level:e,count:ti.ordinaryPerFace[e],initialSpot:e===2?"row":kc.spots[e][6],spots:[...e===2?n.spots:[kc.spots[e]],T1[e]],view:e===2?"nw-tile":void 0})),Sa=[...C4,...Object.keys(kf).map(E4)];function A1(n){return Object.entries(M1).map(([e,[t]])=>({id:Sa.find(s=>s.face===e&&s.level===n.level).id,label:t,face:e}))}function Of(n,e=!1){let[t,i]=n.size,s=e?n.model:n.marks,r=t/(s.length/2+1)*.84,o=[];for(let a=0;a<s.length;a+=2){let l=s[a],c=s[a+1],h=a/2+1,u=s.length/2,f=h===1||h===u||h%5===0&&u-h>1,d=c>i-2.1*r?-1:1,g=f?1.25:.87,v=!e&&n.estimated?.includes(l)?' stroke-dasharray="4 3"':"";o.push(`<path d="M${l} ${c+.42*r*d} V${c+g*r*d}"${v}/>`),f&&o.push(`<text x="${l}" y="${c+1.83*r*d}">${h}</text>`)}return`<svg aria-hidden="true" hidden class="fo-ticks ${e?"fo-projected":"fo-original"}" viewBox="0 0 ${t} ${i}" stroke-width="${r*.085}" font-size="${r*.8}">${o.join("")}</svg>`}var E1=n=>bt("ScareCriterion12","\u5E94\u53BF\u6728\u58542020_("+n+").jpg","by-sa","4.0",!0),zc=[{id:"porch",label:"\u526F\u9636",title:"\u526F\u9636 \xB7 \u67F1\u4E0E\u6A2A\u678B",view:"frame",size:[1e3,1e3],caption:"\u6CBF\u4E1C\u9762\u4E24\u6839\u5706\u67F1\u770B\u5411\u67F1\u9876\uFF0C\u6BD4\u8F83\u67F1\u8EAB\u7C97\u7EC6\u3001\u6A2A\u678B\u9AD8\u5EA6\u548C\u4E24\u67F1\u95F4\u7684\u94FA\u4F5C\u3002",credit:bt("Yumeto","20250604_Ying_Xian_Muta_(081247).jpg","by-sa","4.0",!0),spots:[["\u67F1\u5934",205,380,365,410,"\u770B\u67F1\u5934\u5982\u4F55\u63A5\u4F4F\u6A2A\u678B\uFF0C\u680C\u6597\u53C8\u5982\u4F55\u627F\u6258\u4E0A\u65B9\u7684\u6831\u3002"],["\u6A2A\u678B",502,360,784,386,"\u6CBF\u6A2A\u678B\u770B\u5411\u4E24\u7AEF\uFF0C\u6BD4\u8F83\u67F1\u9876\u4E0E\u678B\u5E95\u76F8\u63A5\u7684\u4F4D\u7F6E\u3002"],["\u8865\u95F4",502,285,390,334,"\u4EE5\u6B63\u4E2D\u51FA\u8DF3\u7684\u534E\u6831\u4E3A\u51C6\uFF0C\u6BD4\u8F83\u680C\u6597\u3001\u5DE6\u53F3\u6A2A\u6831\u548C\u6831\u773C\u58C1\u5F69\u753B\u7684\u4EA4\u63A5\u4F4D\u7F6E\u3002","bay"]]},{id:"beam",label:"\u67F1\u5934",title:"\u4E94\u5C42 \xB7 \u67F1\u5934\u94FA\u4F5C",view:"beam",size:[1e3,1e3],caption:"\u4E1C\u9762\u6A90\u4E0B\uFF0C\u6CBF\u5706\u67F1\u5411\u4E0A\u770B\u680C\u6597\u3001\u6A2A\u6831\u548C\u627F\u6258\u693D\u5B50\u7684\u678B\u6728\u3002",credit:E1(4),spots:[["\u67F1\u9876",635,655,491,410,"\u5BF9\u7167\u5706\u67F1\u6536\u5934\u7684\u8F6E\u5ED3\u548C\u6A2A\u678B\u8DE8\u8FC7\u67F1\u8EAB\u7684\u9AD8\u5EA6\u3002"],["\u680C\u6597",634,544,445,380,"\u680C\u6597\u4F4D\u4E8E\u94FA\u4F5C\u5E95\u90E8\u3002\u6BD4\u8F83\u6597\u5E95\u5BBD\u5EA6\u4E0E\u67F1\u5F84\u3002"],["\u693D\u4E0B",628,221,638,402,"\u4E0A\u90E8\u77ED\u6597\u627F\u6258\u901A\u957F\u678B\u6728\uFF0C\u678B\u4E0A\u53EF\u89C1\u4E00\u6392\u6A90\u693D\u3002"]]},{id:"corner",label:"\u8F6C\u89D2",title:"\u4E8C\u5C42 \xB7 \u8F6C\u89D2\u94FA\u4F5C",view:"joint",size:[1e3,1e3],caption:"\u4E1C\u9762\u4E0E\u4E1C\u5357\u9762\u5728\u6B64\u76F8\u4EA4\u3002\u987A\u7740\u89D2\u67F1\u770B\u4E24\u9053\u6A2A\u678B\u8F6C\u6298\uFF0C\u518D\u770B\u4E0A\u65B9\u659C\u51FA\u7684\u6831\u548C\u6602\u3002",credit:E1(6),spots:[["\u89D2\u67F1",493,757,511,388,"\u4E24\u9053\u6A2A\u678B\u5728\u89D2\u67F1\u5904\u76F8\u63A5\u3002\u53EF\u62D6\u52A8\u5206\u754C\u7EBF\u67E5\u770B\u67F1\u9876\u4E0E\u678B\u7AEF\u3002"],["\u680C\u6597",483,619,462,305,"\u6BD4\u8F83\u680C\u6597\u4E0E\u67F1\u5934\u76F8\u63A5\u7684\u4F4D\u7F6E\uFF0C\u4EE5\u53CA\u4E24\u4FA7\u77ED\u6831\u7684\u5C3A\u5EA6\u3002"],["\u659C\u6831",493,407,846,489,"\u6CBF\u89D2\u6881\u4E2D\u7EBF\u5411\u4E24\u4FA7\u770B\uFF0C\u659C\u6831\u5206\u5411\u76F8\u90BB\u6A90\u9762\u3002"]]},{id:"railphoto",label:"\u62A4\u680F",title:"\u4E09\u5C42 \xB7 \u897F\u5357\u9762\u5E73\u5EA7",view:"rail",size:[1480,610],caption:"\u770B\u5706\u6276\u624B\u4E0A\u6CBF\u78E8\u51FA\u7684\u6D45\u8272\u6728\u5E95\u548C\u680F\u677F\u4E0B\u534A\u90E8\u7684\u6A2A\u5411\u6728\u4E1D\u3002\u7167\u7247\u4E2D\u7684\u677F\u6CBF\u7565\u4F4E\uFF0C\u6A21\u578B\u4FDD\u7559\u539F\u6709\u6807\u9AD8\u3002",credit:bt("Zhangzhugang","Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-01-52.jpg","by-sa","3.0",!0),spots:[["\u5BFB\u6756",830,165,842,234,"\u5706\u6276\u624B\u53C8\u79F0\u5BFB\u6756\u3002\u6CBF\u4E0A\u7F18\u770B\u8FC7\u53BB\uFF0C\u9732\u51FA\u7684\u6728\u8272\u65AD\u7EED\u76F8\u8FDE\uFF0C\u4E0B\u7F18\u8FD8\u7559\u7740\u8F83\u6DF1\u7684\u65E7\u6F06\u3002"],["\u77ED\u67F1",516,262,410,238,"\u4E0A\u6BB5\u77ED\u67F1\u627F\u6258\u5BFB\u6756\u3002\u6CBF\u77ED\u67F1\u5411\u4E0B\u770B\uFF0C\u6A2A\u5411\u538B\u6761\u76D6\u4F4F\u680F\u677F\u4E0A\u7F18\u3002"],["\u680F\u677F",835,385,675,237,"\u4E24\u5757\u6728\u677F\u7684\u62FC\u7F1D\u6CBF\u6728\u7EB9\u5EF6\u4F38\u3002\u538B\u6761\u4E0B\u65B9\u989C\u8272\u8F83\u6DF1\uFF0C\u677F\u9762\u4E0B\u90E8\u9732\u51FA\u7070\u9EC4\u6728\u4E1D\u3002"]]}];var R4=new Set(["hero.webp","aerial.webp","eave.webp","finial.webp"]),Bf=n=>"assets/plates/"+n+(n.endsWith("-model.webp")||R4.has(n)?"?v=patina64":"?v=murals19"),P4='<a href="https://doi.org/10.3390/buildings14051472" target="_blank" rel="noopener noreferrer">Lu Shi \u7B49\uFF0C2024\uFF0CBuildings 14(5)\uFF0C\u56FE 7</a>',I4='<a href="https://doi.org/10.12329/20969368.2021.02009" target="_blank" rel="noopener noreferrer">\u674E\u6CFD\u8F89\u7B49\uFF0C2021</a>',L4={draw:["\u56FE\u7EB8\u5BF9\u7167",[["control.png","\u9996\u5C42\u67F1\u7F51\u4E0E\u5357\u5317\u5256\u9762","\u4E09\u4E2A\u516B\u89D2\u5F62\u5206\u522B\u6807\u51FA\u526F\u9636\u3001\u5916\u69FD\u4E0E\u5185\u69FD\u3002\u53F3\u56FE\u81EA\u5357\u4FA7\u5730\u576A\u8D77\u7B97\uFF0C\u5239\u5C16\u6807\u9AD8\u4E3A 65.770 \u7C73\u3002","\u636E "+I4+" \u7684\u67F1\u811A\u9762\u9614\u53CA "+P4.replace("\u56FE 7","\u8868 2")+" \u7684\u5206\u6BB5\u9AD8\u5EA6\u7ED8\u5236\u3002"]]],photos:["\u56FE\u518C",[["hero.webp","\u5357\u504F\u4E1C\u5168\u666F","\u9996\u5C42\u526F\u9636\u591A\u51FA\u4E00\u9053\u6A90\u3002\u6CBF\u5854\u8EAB\u5411\u4E0A\u770B\uFF0C\u4E94\u5C42\u660E\u5C42\u4E4B\u95F4\u8FD8\u85CF\u7740\u56DB\u5C42\u6697\u5C42\u3002"],["aerial.webp","\u897F\u5317\u9E1F\u77B0","\u9876\u5C42\u516B\u6761\u810A\u5728\u5239\u5EA7\u4E0B\u4EA4\u4F1A\u3002\u5176\u4F59\u4E94\u9053\u6A90\u6CBF\u516B\u89D2\u5F62\u67F1\u7F51\u9010\u5C42\u5411\u5916\u5C55\u5F00\u3002"],["eave.webp","\u4E8C\u5C42\u8F6C\u89D2\u94FA\u4F5C","\u89C2\u5BDF\u8F6C\u89D2\u5904\u7684\u659C\u6831\u3001\u51FA\u6311\u7684\u89D2\u6881\uFF0C\u4EE5\u53CA\u4E0A\u4E0B\u4E24\u5C42\u4E4B\u95F4\u627F\u6258\u5E73\u5EA7\u7684\u94FA\u4F5C\u3002"],["finial.webp","\u5854\u5239\u4E0E\u516B\u9053\u94C1\u94FE","\u8986\u94B5\u4E4B\u4E0A\u53E0\u7F6E\u4E94\u91CD\u76F8\u8F6E\u3002\u516B\u6761\u94C1\u94FE\u4ECE\u5239\u8EAB\u5411\u5404\u6761\u5C4B\u810A\u5782\u843D\uFF0C\u94FE\u8282\u4E0E\u5782\u5EA6\u4E3A\u9020\u578B\u63A8\u62DF\u3002"]]]},Ta=(n,e,t)=>Math.max(e,Math.min(n,t)),zf=n=>String(n).padStart(2,"0"),Vc;function eo(){Vc?.()}function Vf(n,e="porch",t,i={}){eo();let s=document.querySelector("#modal"),r=s.querySelector("#modalBody"),o=n==="alignment",a=o&&Ma.find(F=>F.id===e),l=o&&zc.find(F=>F.id===e),c=o&&Sa.find(F=>F.id===e),h=c?A1(c):l?zc:a?Qr:null,u=c?h.find(F=>F.face===c.face):l||(a?.floor?Qr.find(F=>F.id===a.floor):a),f=c?Sa.filter(F=>F.face===c.face):u?.direction?Ma.filter(F=>(F.floor||F.id)===u.id):[],d=o?c||l||a||qs.find(F=>F.id===e)||qs[0]:null,g=a?.id||i.lastFloor||Qr[0].id,v=l?.id||i.lastFrame||zc[0].id,m=d?.id==="south",p=F=>(d.prefix||d.id)+"-"+F+".webp",w=o?[[d.full||"\u5168\u56FE"],...d.spots]:[],[M,y]=o?["\u5B9E\u666F\u53E0\u5408",[[p("real"),d.title,d.caption,d.credit]]]:L4[n],S=n==="photos",A=new AbortController,T=(F,Q,L,te={})=>F.addEventListener(Q,L,{...te,signal:A.signal}),R=document.createElement("div");R.className="folio folio-"+n;let _=s.querySelector("#heading");_.textContent=M;let x;function P(){I[Number(Me)]=Z.valueAsNumber}function O(F,Q){if(F===d.id)return;P();let L=w[ye]?.[6]==="ridge"&&Sa.some(te=>te.id===F&&te.face==="nw")?"ridge":void 0;t?.(F,L),Vf(n,F,t,{blend:Me,positions:I,lastFloor:g,lastFrame:v,spot:L,counting:$?!$.hasAttribute("hidden"):i.counting}),s.querySelector(Q+" [aria-pressed=true]")?.focus({preventScroll:!0})}if(o){R.dataset.camera=d.id,h&&R.classList.add("fo-eaves"),c&&R.classList.add("fo-tiles"),l&&R.classList.add("fo-frame"),f.length&&R.classList.add("fo-multi"),x=document.createElement("div"),x.className="fo-cameras",x.setAttribute("role","group"),x.setAttribute("aria-label","\u5B9E\u666F\u673A\u4F4D");let F=[{id:"frames",label:"\u6881\u67F1",title:"\u6881\u67F1\u4E0E\u6597\u6831"},{id:"eaves",label:"\u6A90\u4E0B",title:"\u6A90\u4E0B\u8FD1\u7167\uFF0C\u6309\u697C\u5C42\u5207\u6362"},...qs.map(Q=>Q.id==="nw"?{id:"se2",label:"\u74E6\u53E3",title:"\u5404\u9762\u74E6\u5F53\u4E0E\u6EF4\u6C34"}:Q)];for(let Q of F){let L=document.createElement("button");L.type="button",L.textContent=Q.label,L.dataset.camera=Q.id,L.title=Q.title,L.setAttribute("aria-pressed",Q.id==="frames"?!!l:Q.id==="eaves"?!!a:Q.id==="se2"?!!c||d.id==="nw":Q===d),x.append(L),T(L,"click",()=>{if(Q.id==="se2"&&c)return;let te=m&&ye>0?Qr[ye-1]?.id:null,de=Q.id==="frames"?v:Q.id==="eaves"?te||g:Q.id;O(de,".fo-cameras")})}_.after(x)}R.innerHTML=`
    <div class="fo-stage">
      <div class="fo-field" tabindex="0" role="group" aria-label="\u56FE\u50CF\u533A\uFF0C\u53EF\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\uFF0C\u653E\u5927\u540E\u62D6\u52A8\u67E5\u770B">
        <div class="fo-bitmap">
          <img class="fo-photo" draggable="false" alt="">
          ${c?.marks?Of(c):""}
          ${o?'<img class="fo-model" draggable="false" alt="\u540C\u673A\u4F4D\u6A21\u578B">':""}
          ${c?.marks?Of(c,!0):""}
        </div>
        ${o?`<div class="fo-rule"><span>\u2039 \u203A</span></div>
          <span class="fo-tag">${c?.observed?`\u5B9E\u666F\u7EA6 ${c.observed} \u679A`:"\u5B9E\u666F"}</span>
          <span class="fo-tag fo-right">${c?.count?`\u6A21\u578B ${c.count} \u679A`:"\u6A21\u578B"}</span>
          ${c?.marks?'<button type="button" class="fo-mark" aria-pressed="false">\u8BA1\u6570\u7EBF</button>':""}
          <div class="fo-guide" hidden></div>`:""}
      </div>
      <span class="fo-status" role="status"></span>
      ${S?'<button type="button" class="fo-turn fo-prev" aria-label="\u4E0A\u4E00\u5F20">\u2039</button><button type="button" class="fo-turn fo-next" aria-label="\u4E0B\u4E00\u5F20">\u203A</button>':""}
    </div>
    <div class="fo-side">
      <div class="fo-heading" aria-live="polite">
        <span class="fo-count"></span><h3></h3>
      </div>
      ${o?`<div class="fo-controls">
        ${h?`<div class="fo-floors" role="group" aria-label="${c?"\u74E6\u53E3\u671D\u5411":l?"\u6881\u67F1\u673A\u4F4D":"\u6A90\u4E0B\u697C\u5C42"}">
          ${h.map(F=>`<button type="button" data-camera="${F.id}" aria-pressed="${F===u}">${F.label}</button>`).join("")}
        </div>`:""}
        ${f.length?`<div class="fo-directions" role="group" aria-label="${u.label}${c?"\u697C\u5C42":"\u6A90\u4E0B\u673A\u4F4D"}">
          ${f.map(F=>`<button type="button" data-camera="${F.id}" aria-pressed="${F===d}" title="${F.title}">${F.direction}</button>`).join("")}
        </div>`:""}
        <div class="fo-views" role="group" aria-label="${m?"\u90E8\u4F4D":"\u5C40\u90E8"}\u5FEB\u901F\u5B9A\u4F4D" ${w.length<2?"hidden":""}>
          ${w.map(([F],Q)=>`<button type="button" aria-pressed="${!Q}" title="${Q?"\u5B9A\u4F4D\u5230"+F+(d.measures?.[Q-1]?"\u6A90\u53E3":""):"\u9002\u5E94\u7A97\u53E3"}">${F}</button>`).join("")}
        </div>
        <div class="fo-switch fo-modes" role="group" aria-label="\u5BF9\u7167\u65B9\u5F0F">
          <button type="button" aria-pressed="true" title="\u62D6\u52A8\u5206\u754C\u7EBF\u8FDB\u884C\u5377\u5E18\u5BF9\u7167">\u5DE6\u53F3\u5BF9\u7167</button>
          <button type="button" aria-pressed="false">\u900F\u660E\u53E0\u5408</button>
        </div>
        <label class="fo-range">
          <span>\u5206\u754C\u4F4D\u7F6E</span><output>50%</output>
          <input type="range" min="0" max="100" step="1" value="50" aria-label="\u5206\u754C\u4F4D\u7F6E">
        </label></div>`:`<div role="group" class="fo-pages" aria-label="${M}\u9009\u9875" ${y.length<2?"hidden":""}>
          ${y.map(([F,Q],L)=>`<button type="button" aria-label="${Q}" title="${Q}">${S?`<img src="${Bf(F)}" alt="" draggable="false">`:`<span>${zf(L+1)}</span>${Q}`}</button>`).join("")}
        </div>`}
      <div class="fo-zoom" role="group" aria-label="\u7F29\u653E">
        <button type="button" aria-label="\u7F29\u5C0F">\u2212</button>
        <button type="button" aria-label="\u9002\u5E94\u7A97\u53E3" title="\u6062\u590D\u5230\u9002\u5E94\u7A97\u53E3">\u9002\u5C4F</button>
        <button type="button" aria-label="\u653E\u5927">\uFF0B</button>
      </div>
      <p class="fo-caption"></p>
      <p class="fo-credit"></p>
    </div>`,r.replaceChildren(R),r.scrollTop=0;let B=F=>R.querySelector(F),D=B(".fo-field"),U=B(".fo-bitmap"),k=B(".fo-photo"),V=B(".fo-model"),N=B(".fo-status"),K=R.querySelectorAll(".fo-tag"),Z=B(".fo-range input"),Y=B(".fo-rule"),[ve,Se,Ae]=R.querySelectorAll(".fo-zoom button"),Pe=[...R.querySelectorAll(".fo-pages button")],X=[...R.querySelectorAll(".fo-modes button")],J=[...R.querySelectorAll(".fo-views button")],$=B(".fo-original"),xe=B(".fo-projected"),pe=B(".fo-guide"),_e=new Map,ye=0,I=i.positions||[50,50],Ue=0,Me=i.blend??!1,ue=1,ge=0,Ie=0,be=0,Ne=1,Be="",ze=null,C=7;function b(){let F=D.clientWidth,Q=D.clientHeight;if(!F||!Q)return;let L=k.naturalWidth/k.naturalHeight||.75,te=Math.min(F,Q*L);if(ye>0){let[,yt,zt,ai,ft]=w[ye],[_t,cn]=d.size,hn=F*_t/(te*ai),vn=ft?Q*cn/(te/L*ft):1/0;ue=Ta(Math.min(hn,vn),1,C),ge=(.5-yt/_t)*te*ue,Ie=(.5-zt/cn)*te*ue/L}let de=te*ue,he=de/L,ie=Math.max(0,(de-F)/2),le=Math.max(0,(he-Q)/2);ge=Ta(ge,-ie,ie),Ie=Ta(Ie,-le,le);let Le=(F-de)/2+ge,Ce=(Q-he)/2+Ie;if(U.style.width=de+"px",U.style.height=he+"px",U.style.transform="translate("+Le+"px,"+Ce+"px)",D.classList.toggle("fo-magnified",ue>1),ve.disabled=ue<=1,Ae.disabled=ue>=C,Se.textContent=ue===1?"\u9002\u5C4F":Math.round(ue*100)+"%",!o)return;pe.hidden=!d.measures?.[ye-1],D.classList.toggle("fo-local",ye>0),pe.hidden||(pe.style.top=Ce+w[ye][2]/d.size[1]*he+"px"),be=Math.max(Le,0),Ne=Math.min(F,de);let qe=be+Ne*Z.valueAsNumber/100,Qe=se();K[0].hidden=!Me&&qe<(!Qe&&c?.observed?118:65),K[1].hidden=!Me&&F-qe<(!Qe&&c?.count?105:65),V.style.clipPath=Me?"none":"inset(0 0 0 "+(qe-Le)+"px)",$&&($.style.clipPath=Me?"none":"inset(0 "+(de-qe+Le)+"px 0 0)"),xe&&(xe.style.clipPath=V.style.clipPath,xe.toggleAttribute("hidden",Me||$.hasAttribute("hidden")||V.style.visibility==="hidden")),V.style.opacity=Me?Z.valueAsNumber/100:1,Y.style.left=qe+"px",Y.style.top=Math.max(0,Ce)+"px",Y.style.height=Math.min(Q,he)+"px",B(".fo-range output").textContent=Z.value+"%"}function G(){let F=V?[k,V]:[k],Q=F.every(de=>de.complete),L=F.some(de=>de.complete&&!de.naturalWidth),te=V&&Q&&!L&&Math.abs(V.naturalWidth/V.naturalHeight/(k.naturalWidth/k.naturalHeight)-1)>.002;N.textContent=L?"\u56FE\u50CF\u672A\u80FD\u8F7D\u5165":te?"\u4E24\u56FE\u6BD4\u4F8B\u4E0D\u540C\uFF0C\u6682\u4E0D\u53E0\u5408":Q?"":"\u6B63\u5728\u8F7D\u5165\u2026",D.style.visibility=k.naturalWidth?"visible":"hidden",V&&(D.parentElement.classList.toggle("fo-wide",k.naturalWidth>k.naturalHeight*1.2),V.style.visibility=Q&&!L&&!te?"visible":"hidden",Y.hidden=!Q||L||te),b()}function ee(F){Ue=(F+y.length)%y.length;let[Q,L,te,de]=y[Ue];k.alt=o?"\u4F5B\u5BAB\u5BFA\u91CA\u8FE6\u5854"+d.title+(m?"\u6B63\u5C04\u5F71\u50CF":"\u5B9E\u666F"):L,k.src=Bf(Q),B(".fo-count").textContent=o?c?"\u74E6\u53E3":l?"\u6881\u67F1":a?"\u6A90\u4E0B":"\u5854\u8EAB":y.length===1?"\u6D4B\u7ED8\u56FE":zf(Ue+1)+" / "+zf(y.length),B("h3").textContent=L,B(".fo-caption").textContent=te,B(".fo-credit").innerHTML=de||(o?"":"\u4F5B\u5BAB\u5BFA\u91CA\u8FE6\u5854 \xB7 \u6A21\u578B\u6E32\u67D3"),(d?.view||c?.face==="nw")&&B(".fo-credit").insertAdjacentHTML("beforeend",' <a class="fo-to-view">\u4E09\u7EF4\u8FD1\u89C2 \u2192</a>'),o&&W(),Pe.forEach((he,ie)=>he.setAttribute("aria-pressed",ie===Ue)),ue=1,ge=Ie=0,G()}function me(F){(w[ye]?.[6]||w[F]?.[6])&&t?.(d.id,w[F]?.[6]),ye=F,J.forEach((Q,L)=>Q.setAttribute("aria-pressed",L===F)),m&&(x.querySelector("[data-camera=eaves]").title=d.measures?.[F-1]?"\u67E5\u770B"+w[F][0]+"\u6A90\u4E0B\u8FD1\u7167":"\u6A90\u4E0B\u8FD1\u7167\uFF0C\u6309\u697C\u5C42\u5207\u6362"),W()}function se(){let F=w[ye]?.[6];return c&&(F==="ridge"||F==="bracket")}function W(){let F=w[ye],Q=ye-1,L=d.measures?.[Q],te=F?.[6]==="ridge",de=F?.[6]==="right-end"&&ir[d.id],he=de?de.key:te?S1[c.level]:d.id==="roofseat"&&F?.[6]==="spire"?"lotus":d.view,ie=B(".fo-to-view");if(ie&&(ie.hidden=!he,he?ie.href="#"+he:ie.removeAttribute("href")),c){let Le=se();if(B(".fo-count").textContent=Le?c.title:"\u74E6\u53E3",K[0].textContent=!Le&&c.observed?"\u5B9E\u666F\u7EA6 "+c.observed+" \u679A":"\u5B9E\u666F",K[1].textContent=!Le&&c.count?"\u6A21\u578B "+c.count+" \u679A":"\u6A21\u578B",$){let Ce=B(".fo-mark");Ce.hidden=Le,$.toggleAttribute("hidden",Le||Ce.getAttribute("aria-pressed")!=="true")}}B("h3").textContent=ye>0?F[0]+(L?"\u6A90\u53E3":""):d.title;let le=Le=>(Math.round(Le*100)/100).toFixed(2);B(".fo-caption").textContent=L?`\u6A21\u578B\u540C\u5C42\u6BCF\u9762\u63A8\u6392\u666E\u901A\u74E6\u5F53 ${ti.ordinaryPerFace[Q]} \u679A\uFF0C\u5916\u5F84\u7EA6 ${ti.diameterMm[Q]/10} \u5398\u7C73\uFF0C\u89D2\u74E6\u53E6\u8BA1\u3002\u51FA\u6311 ${le(L[0])} \u7C73\uFF0C\u7FFC\u89D2\u8D77\u7FD8 ${le(L[1])} \u7C73\u3002\u5747\u636E\u5F71\u50CF\u63A8\u4F30\u3002`:F?.[5]||d.caption}function H(F,Q={x:0,y:0},L=Q){let te=Ta(F,1,C);o&&ye!==(te===1?0:-1)&&me(te===1?0:-1),ge=L.x+(ge-Q.x)*te/ue,Ie=L.y+(Ie-Q.y)*te/ue,ue=te,b()}let ne=F=>{let Q=D.getBoundingClientRect();return{x:F.clientX-Q.left-Q.width/2,y:F.clientY-Q.top-Q.height/2}};function fe(F){Z.value=Math.round(100*(F.x+D.clientWidth/2-be)/Math.max(1,Ne)),b()}function ce(){let[F,Q]=_e.values();return{x:(F.x+Q.x)/2,y:(F.y+Q.y)/2,distance:Math.max(1,Math.hypot(F.x-Q.x,F.y-Q.y))}}T(D,"pointerdown",F=>{if(F.button!==0||_e.size>=2||F.target.closest("button"))return;D.setPointerCapture(F.pointerId);let Q=ne(F);_e.set(F.pointerId,Q),ze=Q,_e.size===2?Be="pinch":o&&!Me&&(ue===1||Math.abs(Q.x+D.clientWidth/2-parseFloat(Y.style.left))<24)?(Be="divide",fe(Q)):Be="pan"}),T(D,"pointermove",F=>{if(!_e.has(F.pointerId))return;let Q=ne(F),L=_e.size===2?ce():_e.get(F.pointerId);if(_e.set(F.pointerId,Q),_e.size===2){let te=ce();H(ue*te.distance/L.distance,L,te)}else Be==="divide"?fe(Q):ue>1&&H(ue,L,Q)});let we=F=>{if(_e.delete(F.pointerId)){if(Be==="pan"&&ze&&F.type==="pointerup"&&ue===1&&!o){let Q=ne(F),L=Q.x-ze.x;Math.abs(L)>Math.max(50,1.5*Math.abs(Q.y-ze.y))?ee(Ue-Math.sign(L)):Math.hypot(L,Q.y-ze.y)<5&&H(2,Q)}ze=null,Be="pan"}};for(let F of["pointerup","pointercancel","lostpointercapture"])T(D,F,we);if(T(D,"wheel",F=>{(F.ctrlKey||F.deltaY)&&(F.preventDefault(),H(ue*Math.exp(-Ta(F.deltaY*(F.deltaMode?16:1),-200,200)/520),ne(F)))},{passive:!1}),T(ve,"click",()=>H(ue/1.5)),T(Ae,"click",()=>H(ue*1.5)),T(Se,"click",()=>H(1)),T(s,"keydown",F=>{if(!(F.key==="Escape"||F.ctrlKey||F.altKey||F.metaKey)&&(F.stopPropagation(),F.target!==Z)){if(F.key==="+"||F.key==="=")H(ue*1.5);else if(F.key==="-")H(ue/1.5);else if(F.key==="0")H(1);else if(F.key==="ArrowLeft"||F.key==="ArrowRight"){let Q=F.key==="ArrowRight"?1:-1;if(h&&F.target.closest(".fo-floors")){let L=(h.indexOf(u)+Q+h.length)%h.length;O(h[L].id,".fo-floors")}else if(f.length&&F.target.closest(".fo-directions")){let L=(f.indexOf(d)+Q+f.length)%f.length;O(f[L].id,".fo-directions")}else o?(Z.value=Z.valueAsNumber+2*Q,b()):ee(Ue+Q)}else return;F.preventDefault()}}),o){let F=function(Q){Me=Q===1,Z.value=I[Q],D.classList.toggle("fo-blend",Me);let L=Me?"\u6A21\u578B\u4E0D\u900F\u660E\u5EA6":"\u5206\u754C\u4F4D\u7F6E";B(".fo-range span").textContent=L,Z.setAttribute("aria-label",L),X.forEach((te,de)=>te.setAttribute("aria-pressed",de===Q)),b()};m||B(".fo-views").style.setProperty("--spot-count",w.length>4&&!f.length?Math.ceil(w.length/2):w.length);for(let Q of R.querySelectorAll(".fo-floors button"))T(Q,"click",()=>{Q.dataset.camera!==u.id&&O(Q.dataset.camera,".fo-floors")});for(let Q of R.querySelectorAll(".fo-directions button"))T(Q,"click",()=>O(Q.dataset.camera,".fo-directions"));if(J.forEach((Q,L)=>T(Q,"click",()=>{me(L),ue=1,ge=Ie=0,b()})),T(Z,"input",b),X.forEach((Q,L)=>T(Q,"click",()=>{P(),F(L)})),$){let Q=B(".fo-mark");i.counting&&($.removeAttribute("hidden"),Q.setAttribute("aria-pressed",!0)),T(Q,"click",()=>{let L=$.hasAttribute("hidden");$.toggleAttribute("hidden",!L),Q.setAttribute("aria-pressed",L),b()})}V.src=Bf(p("model")),F(Number(Me))}S&&(T(B(".fo-prev"),"click",()=>ee(Ue-1)),T(B(".fo-next"),"click",()=>ee(Ue+1))),Pe.forEach((F,Q)=>T(F,"click",()=>ee(Q)));for(let F of U.querySelectorAll("img"))T(F,"load",G),T(F,"error",G);let De=new ResizeObserver(b);De.observe(D),Vc=()=>{De.disconnect(),A.abort(),_e.clear(),x?.remove(),R.remove(),Vc=null},T(s,"close",()=>{s.open||Vc?.()}),ee(0);let Te=i.spot||c?.initialSpot;if(o&&Te){let F=w.findIndex(Q=>Q[6]===Te);F>0&&(me(F),b())}}pd();Y0();document.querySelector("nav").insertAdjacentHTML("beforeend",`
  <button type="button" data-preset="wood" title="\u8FD1\u89C2\u6728\u6784\u3001\u5F69\u9970\u3001\u7A97\u68C2\u3001\u74E6\u9762\u3001\u53F0\u57FA\u3001\u533E\u989D\u4E0E\u7891\u523B">
    <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM3 9c6-1 5-4 9-6M3 14c6-1 8-7 13-7 2 0 3 1 5 1M3 18c6-1 9-8 14-7s1 5-2 5-6 3-7 5m6 0c2-2 5-1 7-3"/></svg>\u6750\u8D28
  </button>`);If();var ae=n=>document.getElementById(n),ln={main:ae("frame"),canvas:ae("view"),ruler:ae("ruler"),elevations:ae("elevations")},N1=[...document.querySelectorAll("[data-preset]")],tn=(n=0,e=0,t=0)=>new z(n,e,t),F1=tn(0,1,0),D4=["\u53F0\u57FA","\u7B2C\u4E00\u5C42","\u7B2C\u4E8C\u5C42","\u7B2C\u4E09\u5C42","\u7B2C\u56DB\u5C42","\u7B2C\u4E94\u5C42","\u5854\u5239"],Qs=new Uo,$i=new yn(tn(0,0,-1),0),Mi=new Ot(18,1,.1,1500),Ra=new Oi(-25,25,35,-35,.01,1400),At,ut,Oe,ys,no,xs,Ee="main",Un=!1,Ut=!1,Wf=0,Pa=!1,U4=!1,wt=1,it=1,so=65.77,ro=0,k1=1,ri=!0,ot=[],Yc=[],$s=[],O1=[],B1=[],N4=[[1,"\u526F\u9636",9.035,17.785],[1,"\u4E00\u5C42",13.824,15.475],[2,"\u4E8C\u5C42",22.57,14.59],[3,"\u4E09\u5C42",31.321,13.775],[4,"\u56DB\u5C42",39.603,12.995],[5,"\u4E94\u5C42",47.205,12.34]],C1=null,Zs=!1,an=0,gn=null,Xf=0,bs=!1,St,Ea,Ca,F4=_1(),z1=Km(Qs),si=Bt.degToRad,Si=(n,e)=>{n.classList.toggle("on",e),V1(n,e)},V1=(n,e)=>n.setAttribute("aria-pressed",String(e));function k4(){return C1??=_a("assets/yingxian.glb.gz?v=roof51b").catch(n=>{throw C1=null,n})}var wi,nd,Da,H1;function G1(n,e,t){let i=2/n.projectionMatrix.elements[5],s=i*(n.isPerspectiveCamera?e:1);return{section:Ut,rotating:Zs,offset:$i.constant,clay:Un,distance:e,span:s,pixels:At.domElement.height,flight:gn,level:ri?oi[Ee]?.[8]:void 0,ceiling:ri&&Gn(Ee),nearest:n.isPerspectiveCamera?Math.max(.01,t)*i:s,overview:ri&&!oi[Ee]&&ot.every(r=>r.shown)}}async function O4(){try{let n=new Blob([await k4()],{type:"model/gltf-binary"}),e=document.createElement("a");e.href=URL.createObjectURL(n),e.download="Yingxian.glb",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e4)}catch{ae("download").textContent="\u4E0B\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5"}}function B4(){let n=matchMedia("(pointer:coarse)").matches;At=new yc({canvas:ln.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance"}),At.setClearColor(0,0),At.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),At.shadowMap.enabled=!0,At.shadowMap.type=ea,At.shadowMap.autoUpdate=!1,At.localClippingEnabled=!0,Ea=new jo,Ca=new us(15791871,.61),Ca.position.set(1,-3,5),St=new us,St.target.position.set(0,31,0),St.castShadow=!0,St.shadow.mapSize.setScalar(Math.min(At.capabilities.maxTextureSize,n?1536:innerWidth<1440?2048:3072)),Object.assign(St.shadow.camera,{left:-40,right:40,bottom:-48,top:53,near:20,far:200}),St.shadow.camera.updateProjectionMatrix(),St.shadow.normalBias=.042,St.shadow.bias=-94e-6,Qs.add(Ea,Ca,St,St.target),ln.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault(),hd("\u663E\u5361\u8D44\u6E90\u5DF2\u91CA\u653E\uFF0C\u5237\u65B0\u53EF\u91CD\u8BD5\u3002")})}var R1=new WeakMap;function ao(){let n=!1,e=Ut?[$i]:null,t=new Set;for(let{mesh:i,original:s,plaster:r,sectionable:o}of Yc)i.material=Un?r:s,o&&(Array.isArray(i.material)?i.material.forEach(a=>t.add(a)):t.add(i.material));for(let i of t)!!i.clippingPlanes!==Ut&&(n=!0,Ut&&R1.set(i,i.side),i.side=Ut?rn:R1.get(i)??dn,i.clippingPlanes=e,i.needsUpdate=!0);jt(n)}function W1(n,{keepClayColors:e=!0,sectionable:t=!0}={}){Dm(n);let i=new Map;n.traverse(s=>{if(!s.isMesh)return;s.material=Gm(s.geometry,s.material),Ic(s.geometry,s.material),Pc(s.geometry,s.material),bc(s.geometry,s.material),Sc(s.geometry,s.material),Cc(s.geometry,s.material),Ec(s.geometry,s.material),Ac(s.geometry,s.material),s.castShadow=s.receiveShadow=!0,(s.material.userData.surface==="mural"||Gr(s.material))&&(s.material=s.material.clone());let r=s.material,o=a=>{if(F4(a),z1.register(a),a.clipShadows=t,!i.has(a)){let l=new Ui({color:14341062,roughness:.91,metalness:0,vertexColors:e&&a.vertexColors,side:a.side,clipShadows:t});i.set(a,l)}return i.get(a)};Yc.push({mesh:s,original:r,plaster:Array.isArray(r)?r.map(o):o(r),sectionable:t})})}function z4(){let n=ys.userData.framing;ys.updateMatrixWorld(!0);let e=D4.map((d,g)=>({i:g,name:d,nodes:[],bounds:new Yt,shown:!0}));function t(d){let g=d.name.match(/^L([0-6])(?:[^0-9]|$)/i);if(g){let v=e[Number(g[1])];if(v.nodes.push(d),n){let{lo:m,hi:p}=n[v.i];v.bounds.set(tn(...m),tn(...p))}else v.bounds.expandByObject(d)}else d.children.forEach(t)}t(ys);for(let d of e)d.bounds.isEmpty()||ot.push(d);let i=new Yt;for(let d of ot)i.union(d.bounds);if(so=i.max.y-i.min.y,ro=i.min.y,k1=so/65.77,!ot.length||!Number.isFinite(so))throw Error("\u65E0\u6CD5\u8BC6\u522B L0\u2014L6 \u6A21\u578B\u56FE\u5C42");for(let d of ot){if(n){let T=n[d.i].points;for(let R=0;R<T.length;R+=3)$s.push({point:tn().fromArray(T,R),entry:d});continue}let{bounds:g}=d,v=24,m=16,p=Array.from({length:v},(T,R)=>tn(Math.cos(R*2*Math.PI/v),0,Math.sin(R*2*Math.PI/v))),w=new Float32Array(v*m).fill(-1/0),M=[],y=tn(),S=tn(0,-1/0,0),A=tn(0,1/0,0);for(let T of d.nodes)T.traverse(R=>{if(!R.isMesh)return;let _=R.geometry.attributes.position;if(R.isInstancedMesh){let x=new Yt().setFromObject(R);for(let P of[x.min.x,x.max.x])for(let O of[x.min.y,x.max.y])for(let B of[x.min.z,x.max.z])$s.push({point:tn(P,O,B),entry:d});return}for(let x=0;x<_.count;x++){y.fromBufferAttribute(_,x).applyMatrix4(R.matrixWorld),y.y>S.y&&S.copy(y),y.y<A.y&&A.copy(y);let P=Math.max(0,Math.min(m-1,Math.floor((y.y-g.min.y)*m/Math.max(.001,g.max.y-g.min.y))))*v;for(let O=0;O<v;O++){let B=y.x*p[O].x+y.z*p[O].z,D=P+O;B>w[D]&&(w[D]=B,M[D]?M[D].copy(y):M[D]=y.clone())}}});Number.isFinite(S.y)&&M.push(S,A),M.forEach(T=>$s.push({point:T,entry:d}))}for(let d of $s)d.baseY=d.point.y;for(let d of ot)d.initial=d.bounds.clone();let s=document.createElement("canvas"),r=1024;s.width=s.height=r;let o=s.getContext("2d"),a=r/2,l=o.createRadialGradient(a,a,0,a,a,a);l.addColorStop(0,"rgba(37,30,28,.42)"),l.addColorStop(.59,"rgba(37,30,28,.29)"),l.addColorStop(.76,"rgba(37,30,28,.097)"),l.addColorStop(1,"rgba(36,23,10,0)"),o.fillStyle=l,o.fillRect(0,0,r,r);let c=new z;ot[0].bounds.getSize(c);let h=c.x*1.48,u=c.z*1.42,f=[[-20.3,-19.9,40.6,39.8],[-7.55,19.8,15.1,5.85],[-7.2,-25.15,14.4,5.35],[-24.85,-6.9,4.65,13.8],[20.2,-6.9,4.65,13.8],[-10.935,19.8,3.16,3.57],[7.775,19.8,3.16,3.57]];o.beginPath();for(let[d,g,v,m]of f)o.rect(a+d*r/h,a+g*r/u,v*r/h,m*r/u);for(let[d,g]of[[1.1,.24],[.33,.31],[.09,.52]])o.filter="blur("+d*r/h+"px)",o.fillStyle="rgba(45,35,31,"+g+")",o.fill();no=new Lt(new hs(h,u),new Jt({map:new Vo(s),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:2})),y1(no.material),no.rotation.x=-Math.PI/2,no.position.set(0,ro-.002,0),xs=new Lt(new hs(84,84),new Wo({color:2696754,transparent:!0,opacity:.075,depthWrite:!1})),xs.rotation.x=-Math.PI/2,xs.position.y=ro-.02,xs.receiveShadow=!0,xs.material.onBeforeCompile=d=>{d.vertexShader=`varying vec2 place;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 place=position.xy;`);let g=Ze.shadowmask_pars_fragment.replace("directionalLight.shadowRadius,","directionalLight.shadowRadius + directionalLight.shadowMapSize.x * .004 * smoothstep(22.,37.,length(place)),");d.fragmentShader=`varying vec2 place;
`+d.fragmentShader.replace("#include <shadowmask_pars_fragment>",g).replace("#include <tonemapping_fragment>",`
        gl_FragColor.a *= 1. - smoothstep(21.,41.,length(place));
        #include <tonemapping_fragment>
      `)},Qs.add(no,xs)}function V4(){let n=!an&&ot.every(a=>a.shown)&&!Ut&&Oe===Ra&&Math.abs(Oe.quaternion.x)+Math.abs(Oe.quaternion.y)<1e-4;if(ln.ruler.hidden=ln.elevations.hidden=!n,!n)return;let e=tn(0,ro,0).project(Oe),t=it*Oe.zoom/(Oe.top-Oe.bottom),i=(e.x+1)*wt/2,s=(1-e.y)*it/2,r=i-25.15*k1*t-14,o=70;ln.ruler.style.left=Math.max(o,Math.min(r,wt-20))+"px";for(let{el:a,y:l,id:c,r:h}of B1){let u=s-l*t,f=i+(h+1)*t+6,d=i+22.5*t+8;a.hidden=!ot.some(g=>g.i===c&&g.shown)||t<5||wt<875||d>wt-225||f<i||f<20||u<18||u>it-16||u<88||u>it-100,a.hidden||(a.style.top=u+"px",a.style.left=f+"px",a.style.setProperty("--run",Math.max(10,d-f)+"px"))}for(let{el:a,y:l,major:c,minor:h}of O1){let u=s-l*t;a.hidden=wt<780||u<9||u>it-9||r<355&&(u<100||u>it-115)||!c&&h&&t<6.5||!c&&!h&&t<4.3&&l%10!==0||r<o-12,a.hidden||(a.style.top=u+"px")}}function H4(){let n=(e,t=!1,i=!1)=>{let s=document.createElement("div");s.className="tick"+(t?" major":i?" minor":""),s.textContent=t?e.toFixed(2)+" m":i?"":String(e),ln.ruler.appendChild(s),O1.push({el:s,y:e,major:t,minor:i})};if(Math.abs(so-65.77)<.01&&Math.abs(ro)<.01)for(let[e,t,i,s]of N4){let r=document.createElement("div");r.className="datum",r.innerHTML=t+"\u6A90\u53E3 <b>"+i.toFixed(3)+" m</b>",ln.elevations.appendChild(r),B1.push({el:r,y:i,id:e,r:s})}n(0,!0),n(so,!0);for(let e=1;e<so-1.5;e++)n(e,!1,e%10!==0)}var lo={main:{main:"\u5168\u666F"},south:{south:"\u5357\u7ACB\u9762",north:"\u5317\u7ACB\u9762",gate:"\u5357\u95E8",balcony:"\u5E73\u5EA7",rail:"\u62A4\u680F"},east:{east:"\u4E1C\u7ACB\u9762",west:"\u897F\u7ACB\u9762"},top:{top:"\u4FEF\u77B0",roof:"\u6512\u5C16\u9876",finial:"\u5854\u5239",lotus:"\u7816\u5239\u5EA7",bell:"\u98CE\u94C3"},frame:{frame:"\u526F\u9636",aisle:"\u5ECA\u5185",beam:"\u67F1\u5934",joint:"\u8F6C\u89D2"},near:{near:"\u67F1\u5934",infill:"\u8865\u95F4",corner:"\u8F6C\u89D2",grain:"\u6728\u7EB9",backbeam:"\u678B\u95F4\u6B8B\u6731",corner4:"\u56DB\u5C42\u89D2",corner5:"\u4E94\u5C42\u89D2","east-eave":"\u4E00\u5C42\u4E1C\u6A90",soffit:"\u6A90\u4E0B\u4EF0\u89C6"},section:{section:"\u5357\u5317\u5BF9\u5206",buddha:"\u5927\u4F5B",coffer:"\u85FB\u4E95",interior:"\u5185\u69FD\u6881\u67B6",wall:"\u5185\u58C1"},wood:{wood:"\u6728\u6784",paint:"\u5F69\u9970",window:"\u95E8\u7A97",tile:"\u74E6\u9762",stone:"\u53F0\u57FA",plaque:"\u533E\u989D",stele:"\u7891\u523B"}},oo=n=>Object.hasOwn(pa,n)?pa[n]:null;function to(n){let e=si(n);return[5.36*Math.sin(e),7.4,5.36*Math.cos(e),n-180,-8,11.9,5.95,70,1]}var id={coffer:[[0,14.36,0,0,-89.97,14.65,10.72,78,1],"\u4EF0\u89C6 \xB7 \u6597\u516B\u85FB\u4E95"],"coffer-heart":[[0,16.46,0,0,-89.97,1.12,.86,43,1],"\u4E95\u5FC3 \xB7 \u9ED1\u767D\u5706\u7EB9"],"coffer-grid":[[.52,15.13,2.98,-9,-65,2.88,2.56,52,1],"\u6B63\u9762 \xB7 \u82B1\u683C\u4E0E\u5957\u83F1"],"coffer-corner":[[2.09,14.98,2.83,-38,-62,3.28,3.67,55,1],"\u8F6C\u89D2 \xB7 \u65B9\u683C\u4E0E\u5377\u4E91"]},Gn=n=>Object.hasOwn(id,n),sd={buddha:[[0,7.1,0,0,-14.38,12.35,8.85,79.42,1],"\u5357\u9762 \xB7 \u91CA\u8FE6\u5750\u50CF"],"buddha-face":[[0,12.6,-.48,0,-16,3.85,3.5,44,1],"\u8FD1\u770B \xB7 \u9762\u90E8\u4E0E\u53CC\u8033"],"buddha-side":[[0,9.62,-.12,48,-15,9.59,7.25,89.7,1],"\u659C\u4FA7 \xB7 \u624B\u52BF\u4E0E\u8863\u7EB9"],"buddha-back":[[0,7.4,0,180,-16.5,12.95,8.85,81.56,1],"\u5317\u9762 \xB7 \u8888\u88DF\u4E0E\u83B2\u5EA7"]},Ki=n=>Object.hasOwn(sd,n),rd={"wall-sw":[to(315),"\u5185\u69FD \xB7 \u897F\u5357\u58C1"],"wall-w":[to(270),"\u5185\u69FD \xB7 \u897F\u58C1"],"wall-nw":[to(225),"\u5185\u69FD \xB7 \u897F\u5317\u58C1"],"wall-ne":[to(135),"\u5185\u69FD \xB7 \u4E1C\u5317\u58C1"],"wall-e":[to(90),"\u5185\u69FD \xB7 \u4E1C\u58C1"],"wall-se":[to(45),"\u5185\u69FD \xB7 \u4E1C\u5357\u58C1"],"gate-s":[[0,6.8,6.58,0,-10.4,12.92,11.54,120.5,1],"\u5185\u69FD \xB7 \u5357\u95E8\u5929\u738B"],"gate-n":[[0,6.8,-6.58,180,-10.4,12.92,11.54,120.5,1],"\u5185\u69FD \xB7 \u5317\u95E8\u5929\u738B"],"return-ne":[[2.465,6.54,-7.595,-161,-4,6.12,2.7,100.6,1],"\u5317\u95E8 \xB7 \u4E1C\u4FA7\u6298\u58C1"],"return-nw":[[-2.465,6.54,-7.595,161,-4,6.12,2.7,100.6,1],"\u5317\u95E8 \xB7 \u897F\u4FA7\u6298\u58C1"],"corridor-ne":[[4.53,6.51,-6.49,-166,-4,6.92,5.3,91,1],"\u56DE\u5ECA \xB7 \u4E1C\u5317\u8F6C\u89D2"],"corridor-s":[[3.09,7.88,10.46,180,-3,8.94,3.7,117,1],"\u56DE\u5ECA \xB7 \u5357\u58C1\u6B8B\u753B"],"passage-w":[[-1.91,5.59,11.17,90,0,4.37,2.72,69,1],"\u5357\u95E8\u6D1E \xB7 \u897F\u58C1"],"passage-e":[[1.91,5.59,11.17,-90,0,4.37,2.72,69,1],"\u5357\u95E8\u6D1E \xB7 \u4E1C\u58C1"]},fo=n=>Object.hasOwn(rd,n),X1=n=>n==="window-gate"||n==="back-gate"||n==="gate",er=n=>n.startsWith("gate-")||n.startsWith("return-"),co=n=>n==="interior"||fo(n)&&!er(n)||Gn(n),_s,qf,Wc,q1=0;function Y1(){return qf??=new va().loadAsync("assets/buddha.glb?v=25").then(n=>Wc=n.scene).catch(n=>(qf=null,q1=performance.now()+8e3,console.warn("\u65E0\u6CD5\u8BFB\u53D6\u9996\u5C42\u4F5B\u50CF",n),null))}function Yf(n){!n||_s||(W1(n,{keepClayColors:!1,sectionable:!1}),ot.find(e=>e.i===1).nodes[0].add(n),_s=n,_s.visible=!co(Ee),ao(),jt(!0))}function P1(){return co(Ee)||!ot.find(e=>e.i===1).shown?!1:Ut||an||Ki(Ee)||er(Ee)||X1(Ee)||ot.every(e=>!e.shown||e.i<=1)?!0:ri||!Oe?!1:2*(Oe===Mi?ut.getDistance():1)/Oe.projectionMatrix.elements[5]<34&&ut.target.y<18||Oe===Mi&&Oe.position.y<17&&Math.hypot(Oe.position.x,Oe.position.z)<20}function j1(){let n=!co(Ee);_s?_s.visible!==n&&(_s.visible=n,jt(!0)):P1()&&(Wc?Yf(Wc):!qf&&performance.now()>q1&&Y1().then(e=>{e&&P1()&&!gn&&wi.quiet()&&Yf(e)}))}var od={"mural-porch":["\u526F\u9636","\u526F\u9636 \xB7 \u4E1C\u9762\u892A\u5F69"],"mural-low":["\u4E00\u5C42","\u4E00\u5C42 \xB7 \u4E1C\u9762\u767D\u9F99"],"mural-two":["\u4E8C\u5C42","\u4E8C\u5C42 \xB7 \u5357\u9762\u91D1\u9F99"],mural:["\u6831\u773C\u58C1","\u4E09\u5C42 \xB7 \u897F\u5357\u9762\u6731\u9F99"],"mural-se":["\u8D6D\u9EC4\u9F99","\u4E09\u5C42 \xB7 \u4E1C\u5357\u9762\u9EC4\u9F99"],"mural-four":["\u56DB\u5C42","\u56DB\u5C42 \xB7 \u4E1C\u5357\u9762\u6731\u9F99"],"mural-high":["\u4E94\u5C42","\u4E94\u5C42 \xB7 \u4E1C\u9762\u6B8B\u5F69"],"mural-sw":["\u897F\u5357\u9762","\u4E94\u5C42 \xB7 \u897F\u5357\u9762\u7070\u5E95\u9F99\u7EB9"],paint:["\u65E7\u6F06","\u4E8C\u5C42 \xB7 \u6728\u6784\u65E7\u6F06"]},Ua={"window-gate":["\u5357\u95E8","\u4E00\u5C42 \xB7 \u5357\u9762\u677F\u95E8"],"back-gate":["\u5317\u95E8","\u4E00\u5C42 \xB7 \u5317\u9762\u677F\u95E8"],window:["\u7A97\u68C2","\u4E8C\u5C42 \xB7 \u5357\u9762\u6B21\u95F4"],"window-north":["\u5317\u95E8","\u4E8C\u5C42 \xB7 \u5317\u9762\u534A\u5F00"],"window-door":["\u660E\u95F4","\u4E09\u5C42 \xB7 \u897F\u9762\u660E\u95F4"],"window-side":["\u659C\u9762","\u56DB\u5C42 \xB7 \u4E1C\u5357\u56DB\u6247"],"window-west4":["\u4E03\u884C","\u56DB\u5C42 \xB7 \u897F\u9762\u6B21\u95F4"],"window-top":["\u4E94\u5C42","\u4E94\u5C42 \xB7 \u4E1C\u9762\u6B21\u95F4"],"window-west":["\u897F\u95E8","\u4E94\u5C42 \xB7 \u897F\u9762\u660E\u95F4"],"window-sw":["\u897F\u5357","\u4E94\u5C42 \xB7 \u897F\u5357\u56DB\u6247"]},$1={tile:["\u74E6\u9762","\u4E94\u5C42 \xB7 \u74E6\u9762"],mouth:["\u74E6\u53E3","\u4E94\u5C42 \xB7 \u74E6\u5F53\u4E0E\u6EF4\u6C34"],kiln0:["\u526F\u9636\u74E6\u9762","\u526F\u9636 \xB7 \u7B52\u74E6\u4E0E\u96E8\u8680\u5E26"],kiln1:["\u4E00\u5C42\u74E6\u9762","\u4E00\u5C42 \xB7 \u677F\u74E6\u642D\u63A5"],kiln2:["\u4E8C\u5C42\u74E6\u9762","\u4E8C\u5C42 \xB7 \u74E6\u9F3B\u4E0E\u6697\u7F1D"],kiln3:["\u4E09\u5C42\u74E6\u9762","\u4E09\u5C42 \xB7 \u7B52\u74E6\u70E7\u8272"],kiln4:["\u56DB\u5C42\u74E6\u9762","\u56DB\u5C42 \xB7 \u74E6\u80A9\u4E0E\u7070\u6591"],kiln:["\u4E94\u5C42\u74E6\u9762","\u4E94\u5C42 \xB7 \u7B52\u74E6\u642D\u63A5\u4E0E\u7070\u7F1D"],...Object.fromEntries(Object.values(ir).map(n=>[n.key,n.labels])),drip:["\u6EF4\u6C34","\u526F\u9636 \xB7 \u6EF4\u6C34\u74E6\u4E0E\u74E6\u5F53\u8FD1\u666F"],petals:["\u82B1\u74E3\u6EF4\u6C34","\u4E8C\u5C42 \xB7 \u4E1C\u5357\u9762\u6EF4\u6C34\u4E0E\u98DE\u693D"],...Tu,"se-hip":["\u4E1C\u5357\u89D2","\u4E8C\u5C42 \xB7 \u4E1C\u5357\u9762\u4E0E\u4E1C\u9762\u4EA4\u89D2"],"west-porch":["\u897F\u6A90","\u526F\u9636 \xB7 \u897F\u9762\u4E2D\u6BB5\u74E6\u5784"],"nw-high":["\u897F\u5317\u6A90","\u56DB\u5C42 \xB7 \u897F\u5317\u9762\u74E6\u5F53\u4E0E\u7F3A\u53E3"],"ne-tile":["\u4E1C\u5317\u6A90","\u4E8C\u5C42 \xB7 \u4E1C\u5317\u9762\u4E0E\u4E1C\u9762\u4EA4\u89D2"],"sw-tile":["\u897F\u5357\u6A90","\u4E09\u5C42 \xB7 \u897F\u5357\u9762\u4E0E\u5357\u9762\u4EA4\u89D2"],"nw-tile":["\u89D2\u74E6","\u4E8C\u5C42 \xB7 \u897F\u5317\u9762\u4E0E\u5317\u9762\u4EA4\u89D2"],"hip-porch":["\u526F\u9636\u810A","\u526F\u9636 \xB7 \u810A\u7AEF\u53E0\u74E6"],"hip-one":["\u4E00\u5C42\u810A","\u4E00\u5C42 \xB7 \u538B\u9876\u4E0E\u957F\u9888\u517D"],"hip-beast":["\u89D2\u517D","\u4E8C\u5C42 \xB7 \u810A\u517D\u4E0E\u5957\u517D"],"hip-head":["\u810A\u517D","\u4E8C\u5C42 \xB7 \u810A\u517D\u7279\u5199"],"hip-mask":["\u5957\u517D","\u4E8C\u5C42 \xB7 \u89D2\u6881\u5957\u517D\u7279\u5199"],"hip-three":["\u4E09\u5C42\u810A","\u4E09\u5C42 \xB7 \u810A\u4FA7\u53E0\u74E6\u4E0E\u517D\u5EA7"],"hip-ridge":["\u5782\u810A","\u56DB\u5C42 \xB7 \u5782\u810A"],"hip-low":["\u5377\u5C3E","\u56DB\u5C42 \xB7 \u5357\u6A90\u897F\u7AEF\u77ED\u9888\u810A\u517D"],"hip-four-east":["\u77ED\u543B","\u56DB\u5C42 \xB7 \u4E1C\u6A90\u5357\u7AEF\u5957\u517D"],"hip-five":["\u4E94\u5C42\u810A","\u4E94\u5C42 \xB7 \u5706\u5C01\u5934\u4E0E\u7275\u94FE"],"hip-glaze":["\u9752\u91C9","\u4E94\u5C42 \xB7 \u897F\u6A90\u5357\u7AEF\u5957\u517D"]},Z1={stone:["\u53F0\u57FA","\u4E0A\u53F0 \xB7 \u8E0F\u9053\u4E0E\u6761\u77F3"],"brick-skirt":["\u7816\u88D9","\u4E1C\u5317\u9762 \xB7 \u9752\u7070\u7816\u88D9\u4E0E\u65B9\u5B54"],"brick-gate":["\u95E8\u4FA7","\u5317\u95E8 \xB7 \u7816\u88D9\u4E0E\u8D34\u5730\u5B54"],"stone-stairs":["\u8E0F\u9053","\u4E1C\u4E0A\u6708\u53F0 \xB7 \u8E0F\u6B65\u4E0E\u5782\u5E26"],"stone-west":["\u94FA\u5730","\u897F\u4E0A\u6708\u53F0 \xB7 \u94FA\u77F3\u4E0E\u8E0F\u9053"],"stone-south":["\u4E24\u7EA7","\u5357\u6708\u53F0 \xB7 \u4E24\u7EA7\u77F3\u4F5C"],"stone-turn":["\u5305\u89D2","\u4E1C\u4E0B\u6708\u53F0 \xB7 \u538B\u9876\u4E0E\u8F6C\u89D2\u77F3"],"stone-dress":["\u51FF\u75D5","\u516B\u89D2\u53F0 \xB7 \u77F3\u9762\u4E0E\u7070\u7F1D"],"stone-east":["\u6BDB\u77F3","\u4E1C\u6708\u53F0 \xB7 \u6761\u77F3\u4E0E\u6BDB\u77F3"],"stone-se":["\u6761\u77F3","\u4E1C\u5357\u9762 \xB7 \u4E0A\u4E0B\u4E24\u53F0"],"stone-panel":["\u5D4C\u77F3","\u5357\u6708\u53F0 \xB7 \u7891\u6846\u4E0E\u6761\u77F3"],plinth:["\u67F1\u7840","\u526F\u9636 \xB7 \u4E1C\u5357\u6A90\u67F1\u7840"],"plinth-corner":["\u89D2\u67F1","\u526F\u9636 \xB7 \u89D2\u67F1\u7840"],"plinth-gate":["\u95E8\u67F1","\u5357\u95E8 \xB7 \u67F1\u7840\u4E0E\u95E8\u69DB"],lion:["\u89D2\u77F3","\u4E0A\u53F0 \xB7 \u72EE\u5934\u89D2\u77F3"],"lion-head":["\u72EE\u5934","\u4E0A\u53F0 \xB7 \u72EE\u5934\u7279\u5199"],"lion-side":["\u659C\u770B","\u4E0A\u53F0 \xB7 \u89D2\u77F3\u659C\u770B"],"lion-worn":["\u4E1C\u5317","\u4E0A\u53F0 \xB7 \u4E1C\u5317\u89D2\u4F0F\u72EE"],"lion-terrace":["\u5357\u53F0","\u5357\u6708\u53F0 \xB7 \u72EE\u5934\u89D2\u77F3"],"lion-west":["\u897F\u53F0","\u897F\u6708\u53F0 \xB7 \u4E0B\u6C89\u89D2\u77F3"]},ad=n=>Object.hasOwn(Z1,n),jf=n=>ad(n)&&n!=="stone",ld=n=>Object.hasOwn($1,n),$f=n=>ld(n)&&n!=="tile",K1=n=>n==="tablet"||Object.hasOwn(od,n)||Object.hasOwn(Ua,n)||Object.hasOwn(lo.wood,n)||ld(n)||ad(n)||!!oo(n),J1=n=>zn(n)?"top":fo(n)||Gn(n)||Ki(n)?"section":K1(n)?"wood":Object.keys(lo).find(e=>Object.hasOwn(lo[e],n)),Q1=n=>n==="stele"||n==="tablet"||oo(n)?.kind==="stele",eg=n=>n==="roof"||n==="finial"||n==="lotus"||zn(n)||Gn(n)||Ki(n)||Q1(n)||!!oo(n)||$f(n)||jf(n),tg=n=>Object.hasOwn(lo.frame,n),Xc=n=>n!=="paint"&&Object.hasOwn(od,n),Ks=n=>n==="lotus"||n==="backbeam"||n==="rail"||n==="grain"||n==="east-eave"||n==="corner4"||n==="corner5"||zn(n)||K1(n)||tg(n)||fo(n)||Gn(n)||Ki(n),I1={"hip-porch":"nw-porch","hip-one":"nw-first","hip-beast":"nw-second","hip-head":"nw-second","hip-three":"nw3","hip-low":"nw4","hip-ridge":"nw4","hip-five":"nw5"},L1=Object.fromEntries(Object.entries(ir).map(([n,e])=>[e.key,n])),G4={kiln0:"no0",kiln1:"so1",kiln2:"so2",kiln3:"so3",kiln4:"so4",kiln:"roofseat",lotus:"roofseat",backbeam:"e2","brick-skirt":"side","brick-gate":"north",corner4:"wing4",corner5:"wing5",...Eu,petals:"petals","se-hip":"se2","west-porch":"we0","nw-high":"nw4","ne-tile":"ne2","sw-tile":"sw3","nw-tile":"nw2",frame:"porch",aisle:"porch",beam:"beam",joint:"corner",grain:"corner",rail:"railphoto","east-eave":"e1"},W4={main:[-27,9],south:[0,0],north:[180,0],east:[90,0],west:[-90,0],top:[-30,40],section:[0,0]},oi={...Yu,...Au,...Object.fromEntries(Object.values(ir).map(n=>[n.key,n.camera])),petals:[14.036,22.742,6.888,69,-17,.68,1.09,9,2],gate:[0,6.4,14.3,8,2,8.2,13,35,1],balcony:[-.2,18.5,11.85,-28,8,6.1,9.1,32,2],rail:[-7.69,27.59,9.46,-13,-10,2.03,2.16,24,3],roof:[0,52.9,0,-27,26,27.8,30,30,5],kiln0:[-.23,9.765,-16.755,187,26,1.82,2.18,34,1],kiln1:[.23,14.53,14.445,7,26,1.82,2.18,34,1],kiln2:[.23,23.29,13.56,7,26,1.82,2.18,34,2],kiln3:[.23,32.02,12.745,7,26,1.82,2.18,34,3],kiln4:[.23,40.34,11.965,7,26,1.82,2.18,34,4],kiln:[0,49.83,7.42,6,20,2.13,2.75,26,5],lotus:[0,54.86,0,-38,2,5.15,4.92,23,6],backbeam:[-3.32,21.977,11.147,-7,-8,1.59,2.26,38,2],"brick-skirt":[10.638,4.094,-7.385,149,5,1.57,1.93,42,1],"brick-gate":[4.27,4.108,-12.744,182,4,1.75,2.18,42,1],finial:[0,59.2,0,-26,3,14.6,11.5,25,6],near:[-2.16,21.88,12.08,-23,-22,4.75,6.25,36,2],infill:[0,21.89,12.15,7,-20,4.35,6.5,34,2],corner4:[4.43,39.455,10.7,22.5,-22,2.62,4.9,17,4],corner5:[10.05,47.135,-4.18,93,-26,2.45,4.2,18,5],corner:[5,21.58,12.4,42,-18,6.8,8.4,32,2],"east-eave":[12.6,15.43,4.33,98.8,-27.88,7.6,8.5,14.32,1],soffit:[3.5,21.65,12.8,27,-16,8.9,8,32,2],frame:[15.24,8.1,2.23,74,-11,4.6,4,25,1],aisle:[15.05,7.62,2.23,199,-24,4.35,3.25,53,1],beam:[9.88,46.18,1.82,78,-16,3.7,3.5,21,5],joint:[11.6,21.52,4.84,66,-19,4.8,3.95,25,2],grain:[12.24,22.17,5.08,52,-15,1.55,1.73,23,2],wood:[-5.95,8.33,15.42,-34,-11,3.65,3,18,1],paint:[4.48,20.24,11.57,34,-12,4.7,3.5,24.35,2],"mural-porch":[15.0325,8.291,3.184,90,-5,1.19,2.51,42,1],"mural-low":[11.5775,12.809,-3.43,90,-5,1.32,2.81,43,1],"mural-two":[-3.32,21.552,11.047,0,-5,1.26,2.71,42,2],mural:[-9.791,30.31,5.347,-44,-5,1.23,2.58,42,3],"mural-se":[5.347,30.31,9.791,45,-5,1.23,2.58,42,3],"mural-four":[5.098,39.025,9.377,45,-5,1.23,2.56,42,4],"mural-high":[9.694,46.851,-2.899,90,-5,1.39,2.34,44,5],"mural-sw":[-4.805,46.851,8.905,-45,-5,1.39,2.34,44,5],"window-gate":[0,5.62,15.1,7,1,5.36,5.38,36,1],"back-gate":[0,5.58,-12.56,178,1,5.23,5.24,36,1],"window-west4":[-10.27,37.22,-3.048,-97,2.5,2.83,2.36,27,4],"window-west":[-9.7,45.2,0,-91,-3,2.84,3.52,29,5],"window-sw":[-6.86,45.15,6.86,-45,-3,2.7,3.59,30,5],window:[3.341,19.754,11.145,13,6,3.06,2.49,27,2],"window-door":[-10.66,28.48,0,-81,7,3.42,4.28,29,3],"window-side":[7.24,37.26,7.24,38,6,3.41,4.18,27,4],"window-north":[0,19.74,-11.09,168,4,3.57,4.32,30,2],"window-top":[9.675,45.1,-2.93,81,6,2.9,2.23,25,5],tile:[-3.35,47.87,11.27,-34,24,4.95,3.95,23,5],mouth:[0,47.446,12.45,-9,8,.88,1.32,24,5],drip:[0,9.277,17.91,14,24,.5,.72,22,1],"se-hip":[15.017,23.108,6.22,65,6,.79,1.45,23,2],"west-porch":[-17.947,9.32,-.2,-91,5,1.57,3.4,23,1],"nw-high":[-7,39.88,-11.61,-142,5,1.88,4.25,23,4],"ne-tile":[15.017,23.108,-6.22,119,7,.78,1.38,23,2],"sw-tile":[-5.851,31.73,14.126,-30,6,.78,1.38,23,3],"nw-tile":[-6.22,23.121,-15.017,-152,7,.76,1.16,23,2],"hip-porch":[-7.09,10.37,17.12,-99,9,1.68,2.24,23,1],"hip-one":[-6.02,15,14.53,-91,11,1.72,2.1,23,1],"hip-three":[-5.34,32.39,12.9,-96,8,1.84,2.5,23,3],"hip-four-east":[13.51,40.03,5.595,116,6,.49,.52,23,4],"hip-five":[-4.56,48.57,11.01,-62,13,1.38,2.33,25,5],"hip-glaze":[-12.856,47.789,5.327,-29,6,.51,.59,22,5],"hip-ridge":[-4.81,40.89,11.62,-78,20,4.32,4.78,29,4],"hip-beast":[-6.07,23.54,14.67,-69,9,2.28,1.91,25,2],"hip-head":[-5.892,24.198,14.224,-72,4,.54,.43,22,2],"hip-mask":[-6.369,22.938,15.243,-52,8,.455,.421,22,2],"hip-low":[-5.1,41.16,12.312,-91,6,.555,.485,23,4],stone:[-6.77,2.54,18.25,-29,9,4.22,3.6,21,0],"stone-stairs":[19.15,2.52,5.02,26,28,4.92,7.64,20,0],"stone-west":[-19.97,2.49,4.82,-21,29,5.9,9.35,19,0],"stone-south":[0,1.86,24.84,3,3,5.82,16.92,25,0],"stone-turn":[24.83,1.24,6.84,58,20,2.25,2.94,20,0],"stone-dress":[16.65,3.24,8.3,40,7,1.08,1.42,21,0],"stone-east":[23.6,.96,5.81,65,6,3.13,5.26,24,0],"stone-se":[18.84,1.85,12.41,66,3,6.65,7.78,22,0],"stone-panel":[2.69,2.57,24.06,13,4,2.85,4.42,22,0],plinth:[9.069,3.69,12.239,71,23,1.04,1.38,25,1],"plinth-corner":[6.241,3.69,15.067,-11,19,1.1,1.41,25,1],"plinth-gate":[2.241,3.7,15.12,15,24,1.04,1.27,25,1],lion:[7.36,3.73,17.77,22.5,35,1.26,1.36,23,0],"lion-head":[7.36,3.77,17.77,9,24,.62,.67,22,0],"lion-side":[7.36,3.73,17.77,72,26,1.27,1.5,24,0],"lion-worn":[17.59,3.69,-7.27,134,44,1.17,1.31,23,0],"lion-terrace":[4.64,3.523,23.99,45,32,1.22,1.38,23,0],"lion-west":[-23.06,3.262,3.58,-50,32,1.48,1.55,24,0],plaque:[0,21.35,12.88,0,-4,2.86,4.39,22,2],stele:[3.96,4.9475,13.53,4,1.5,3.95,2.32,34,0],tablet:[-4.535,4.708,13.53,-4,1.5,3.32,2.4,31,0],interior:[-.4,12.9,0,-12,-57,12,12,78,1]};for(let[n,e]of Object.entries(pa))oi[n]=e.view;for(let[n,[e]]of Object.entries({...rd,...id,...sd}))oi[n]=e;var Hn=ae("choices"),Yi=ae("choiceItems"),io=ae("choiceSides"),Ia={buddha:"\u9996\u5C42\u91CA\u8FE6\u5750\u50CF",coffer:"\u9996\u5C42\u85FB\u4E95",wall:"\u9996\u5C42\u5185\u58C1",paint:"\u6831\u773C\u58C1\u4E0E\u65E7\u6F06",window:"\u95E8\u7A97\u4E0E\u683C\u6247",tile:"\u74E6\u9762\u4E0E\u6A90\u89D2",stone:"\u53F0\u57FA\u4E0E\u77F3\u4F5C",plaque:"\u533E\u989D",stele:"\u7891\u523B"},Zf=["\u5357\u9762","\u4E1C\u5357\u9762","\u4E1C\u9762","\u5317\u9762","\u897F\u9762","\u897F\u5357\u9762"],D1=["\u526F\u9636","\u95E8\u5185","\u4E00\u5C42","\u4E8C\u5C42","\u4E8C\u5C42\u5E73\u5EA7\u4E0B","\u4E09\u5C42","\u56DB\u5C42","\u4E94\u5C42"];function X4(n){let e={buddha:sd,coffer:id,wall:rd,paint:od,window:Ua,tile:$1,stone:Z1}[n],t=e?Object.entries(e).map(([i,[,s]])=>[i,s]):Object.entries(pa).filter(([,i])=>i.kind===n).map(([i,s])=>[i,s.title]);return n==="stele"&&t.unshift(["stele","\u5357\u5ECA \xB7 \u4E1C\u4FA7\u4E24\u7891"],["tablet","\u5357\u5ECA \xB7 \u897F\u4FA7\u4E24\u7891"]),t.map(([i,s])=>{let r=i==="plaque-ni"?"\u5317\u9762\u95E8\u5185 \xB7 \u6A2A\u533E":i==="plaque-n3"?"\u5317\u9762\u4E09\u5C42 \xB7 \u6A2A\u533E":s,o=n==="plaque"?Zf.find(c=>r.startsWith(c)):"",[a,l]=r.slice(o.length).split(" \xB7 ");return{value:i,title:s,side:o,where:a,name:l}})}var cd=Object.fromEntries(Object.keys(Ia).map(n=>[n,X4(n)]));cd.plaque.sort((n,e)=>D1.indexOf(n.where)-D1.indexOf(e.where));var Zi=null;function Js(n=!1){if(!Zi)return;let e=Zi;Zi=null,Hn.hidden=!0,e.setAttribute("aria-expanded","false"),n&&e.focus({preventScroll:!0})}function ng(){if(!Zi)return;let n=Zi.getBoundingClientRect(),e=n.left+n.width/2,t=Math.max(10,Math.min(e-Hn.offsetWidth/2,innerWidth-Hn.offsetWidth-10));Hn.style.left=t+"px",Hn.style.setProperty("--tip",e-t+"px"),Hn.style.bottom=innerHeight-n.top+11+"px";let i=Math.min(ae("tools").getBoundingClientRect().bottom+10,Math.max(10,n.top-160));Hn.style.maxHeight=Math.max(0,n.top-i-11)+"px"}function U1(n){if(Zi===n){Js(!0);return}Js(),Dn(),ho(!1),Zi=n;let e=n.dataset.key,t=cd[e];n.setAttribute("aria-expanded","true"),Hn.setAttribute("aria-label","\u9009\u62E9"+Ia[e]),Hn.dataset.kind=e,io.hidden=e!=="plaque",io.replaceChildren(),ae("choiceTitle").textContent=Ia[e],ae("choiceTitle").hidden=e==="plaque";function i(r){for(let o of io.children)V1(o,o.textContent===r);Yi.replaceChildren();for(let{value:o,title:a,where:l,name:c}of t.filter(h=>h.side===r)){let h=document.createElement("button");h.dataset.value=o,h.setAttribute("aria-label",a),h.setAttribute("aria-pressed",String(o===Ee));let u=document.createElement("small");u.textContent=l,h.append(u,c),h.onclick=()=>{Js(),ws(o,!1),ae("angles").querySelector('[data-key="'+e+'"]').focus({preventScroll:!0})},Yi.append(h)}Yi.scrollTop=0,Yi.querySelector("[aria-pressed=true]")?.scrollIntoView({block:"nearest"})}if(e==="plaque")for(let r of Zf){let o=document.createElement("button");o.textContent=r,o.onclick=()=>i(r),io.append(o)}Hn.hidden=!1,ng(),i(t.find(r=>r.value===Ee)?.side??(e==="plaque"?Zf[0]:"")),(Yi.querySelector("[aria-pressed=true]")||Yi.firstChild).focus({preventScroll:!0})}function q4(){ae("choiceClose").onclick=()=>Js(!0);let n=e=>{Zi&&!Hn.contains(e.target)&&!Zi.contains(e.target)&&Js()};document.addEventListener("pointerdown",n,!0),document.addEventListener("focusin",n),window.addEventListener("resize",ng),Hn.onkeydown=e=>{if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),Js(!0);return}let t=[...Yi.children],i=[...io.children],s=t.indexOf(e.target),r=i.indexOf(e.target),o=getComputedStyle(Yi).gridTemplateColumns.split(" ").length,a={ArrowLeft:-1,ArrowRight:1,ArrowDown:o,ArrowUp:-o},l;e.key==="Home"&&(l=(r<0?t:i).at(0)),e.key==="End"&&(l=(r<0?t:i).at(-1)),s>=0&&Object.hasOwn(a,e.key)&&(l=t[s+a[e.key]],e.key==="ArrowUp"&&s<o&&(l=io.querySelector("[aria-pressed=true]")||ae("choiceClose"))),e.target===ae("choiceClose")&&e.key==="ArrowDown"&&(l=t[0]),r>=0&&(e.key==="ArrowDown"&&(l=Yi.querySelector("[aria-pressed=true]")||t[0]),(e.key==="ArrowRight"||e.key==="ArrowLeft")&&(l=i[(r+a[e.key]+i.length)%i.length])),l&&(e.preventDefault(),l.focus())}}function Hc(){Js();let n=zn(Ee)?"\u98CE\u94CE\u5B9E\u62CD":Gn(Ee)?"\u85FB\u4E95\u56FE\u5F55":fo(Ee)?"\u58C1\u753B\u56FE\u5F55":Xc(Ee)||Object.hasOwn(Ua,Ee)?"\u5B9E\u666F\u5BF9\u7167":"\u5B9E\u666F\u53E0\u5408",e=ae("alignment");e.title=n,e.setAttribute("aria-label",n),e.querySelector("span").textContent=n;let t=J1(Ee),i=ae("angles"),s=zn(Ee),r=s?S0(Ee):lo[t];if(Da?.view(Ee),Ks(Ee)||Ks(location.hash.slice(1))){let o=Ee==="main"?"":"#"+Ee;o!==location.hash&&history.replaceState(history.state,"",location.pathname+location.search+o)}if(N1.forEach(o=>Si(o,o.dataset.preset===t)),i.hidden=t==="main",i.replaceChildren(),!i.hidden)for(let[o,a]of Object.entries(r)){let l=document.createElement("button");if(l.dataset.key=o,l.textContent=a,Object.hasOwn(Ia,o)){let c=cd[o].find(h=>h.value===Ee);l.className="photo-choice",l.setAttribute("aria-haspopup","dialog"),l.setAttribute("aria-controls","choices"),l.setAttribute("aria-expanded","false"),l.title=Ia[o]+(c?" \xB7 "+c.title:""),l.setAttribute("aria-label",l.title),Si(l,!!c),l.onclick=()=>U1(l),l.onkeydown=h=>{(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),U1(l))}}else Si(l,Ee===o||s&&gs(o)===gs(Ee)&&!/-(close|mouth)$/.test(o)),l.onclick=()=>{ws(o),i.querySelector('[data-key="'+o+'"]').focus({preventScroll:!0})};i.append(l)}i.classList.toggle("bell-views",s)}function qc(){let n=innerWidth,e=innerHeight,t=n<=595&&e>n,i=e<=580&&n>e,s=t?ae("stack").getBoundingClientRect().bottom+10:i?12:n<885?ae("brand").getBoundingClientRect().bottom+14:Math.max(22,e*.051),r=e-ae("dock").getBoundingClientRect().top+(i?9:t?18:Math.max(17,e*.028));(eg(Ee)||ae("tools").getBoundingClientRect().left<n*.5+30)&&(s=Math.max(s,ae("brand").getBoundingClientRect().bottom+10,ae("tools").getBoundingClientRect().bottom+10),t&&e>n*1.8&&(r=Math.max(r,e-ae("orientation").getBoundingClientRect().top+6)));let o=i?48:t?13:n<=880?56:Math.max(76,n*.07);document.body.style.setProperty("--pt",s+"px"),document.body.style.setProperty("--pb",r+"px");let a={top:s,bot:r,w:Math.max(n*.5,n-2*o),h:Math.max(e*.35,e-r-s)},l=Math.min(a.w/1050,a.h/1388);return Object.assign(ae("poster").style,{left:n*.5-832*l+"px",top:s+(a.h-1388*l)/2-12*l+"px",width:1664*l+"px",height:1480*l+"px"}),a.coverHeight=1388*l,a}function ig(n){return oi[Ee]&&!eg(Ee)?0:(n.bot-n.top)*.5}function Y4(n){Oe!==n&&(ut?.dispose(),Oe=n,ut=new Uc(Oe,ln.canvas),ut.zoomToCursor=!0,ut.screenSpacePanning=!0,ut.minDistance=.55,ut.maxDistance=650,ut.maxZoom=50,ut.minZoom=.27,ut.rotateSpeed=.73,ut.panSpeed=.9,ut.addEventListener("start",()=>{gn=null,ho(!1),ri=!1}),ut.addEventListener("change",()=>{Pa||(ri=!1,wi.motion(),jt())}))}function js(n=!1){gn=null,Pa=!0;let e=Oe,t=Oe?.position.clone(),i=Mi.fov,s=ut?.target.clone(),r=oi[Ee],o=ot.filter(w=>w.shown),a=qc(),l=["south","north","east","west","section"].includes(Ee);Y4(l?Ra:Mi),ut.minDistance=jf(Ee)?.19:$f(Ee)||zn(Ee)?.24:.55;let c=new Yt;for(let w of o)c.union(w.bounds);let h=c.getCenter(tn());h.x=h.z=0;let[u,f]=(W4[Ee]||r.slice(3,5)).map(si),d=tn(Math.sin(u)*Math.cos(f),Math.sin(f),Math.cos(u)*Math.cos(f)),g=F1.clone().cross(d).normalize(),v=d.clone().cross(g);Oe.zoom=1;let m;if(r){h=tn(...r.slice(0,3)),Oe.fov=r[7];let w=Math.max(r[5],r[6]*it/wt);if(oo(Ee)?.kind==="plaque"&&wt>595){let M=Math.max(.5*wt,2*ae("stack").getBoundingClientRect().left-wt-32);w=Math.max(w,r[6]*.89*it/M)}if(oo(Ee)?.kind==="plaque"&&(w=Math.max(w,r[5]*.71*it/a.h)),($f(Ee)||zn(Ee)||jf(Ee))&&(w=Math.max(w,r[5]*.77*it/a.h)),Q1(Ee)){let M=oo(Ee)?r[5]*.74:Ee==="stele"?2.92:2.44;w=Math.max(w,M*it/a.h)}(Ee==="roof"||Ee==="finial")&&(w=Math.max(r[5]*it/a.h,r[6]*it/a.w)),Ee==="coffer"&&(w=Math.max(w,10.1*it/a.h)),Ki(Ee)&&(w=Math.max(w,r[5]*.93*it/a.h,r[6]*it/a.w)),m=w/(2*Math.tan(si(Oe.fov/2))),Ks(Ee)&&(m=r[5]/(2*Math.tan(si(Oe.fov/2))),Oe.fov=Bt.radToDeg(2*Math.atan(w/(2*m)))),Ee==="interior"&&(m=Math.min(m,10.25))}else{let w=$s.filter(M=>M.entry.shown).map(({point:M})=>M);if(l){let M=Math.max(...w.map(y=>Math.max(Math.abs(y.dot(g))*it/a.w,Math.abs(y.y-h.y)*it/a.h)));Object.assign(Oe,{left:-M*wt/it,right:M*wt/it,bottom:-M,top:M}),m=160}else{if(Oe.fov=Ee==="top"?25:18,Ee==="main"&&!an&&o.length===ot.length){let y=1.1928742965697694;Oe.fov=Bt.radToDeg(2*Math.atan(Math.tan(si(9))*it/(a.coverHeight*y)))}let M=Math.tan(si(Oe.fov*.5));for(let y=0;y<5;y++){let S=w.map(T=>T.clone().sub(h));m=Math.max(...S.map(T=>T.dot(d)+it/M*Math.max(Math.abs(T.dot(v))/a.h,Math.abs(T.dot(g))/a.w)));let A=S.map(T=>T.dot(v)/(m-T.dot(d)));h.addScaledVector(v,(Math.max(...A)+Math.min(...A))*.5*m)}}}Oe.setViewOffset(wt,it,0,ig(a),wt,it);let p=d.multiplyScalar(m);if(n&&e===Oe&&Oe===Mi&&!matchMedia("(prefers-reduced-motion:reduce)").matches){let w=new zi().setFromVector3(t.sub(s)),M=new zi().setFromVector3(p);M.theta=w.theta+Math.atan2(Math.sin(M.theta-w.theta),Math.cos(M.theta-w.theta));let y=Oe.fov,S=performance.now();if(r){let A=Oe.clone();A.position.copy(h).add(p),A.near=.03,A.far=500,A.lookAt(h),A.updateProjectionMatrix(),wi.preload(A,{...G1(A,m,m),level:r[8]})}gn=A=>{let T=Bt.clamp((A-S)/740,0,1),R=(1-Math.cos(T*Math.PI))/2;ut.target.lerpVectors(s,h,R),Oe.position.setFromSphericalCoords(Bt.lerp(w.radius,M.radius,R),Bt.lerp(w.phi,M.phi,R),Bt.lerp(w.theta,M.theta,R)).add(ut.target),Oe.fov=Bt.lerp(i,y,R),T>=1&&(gn=null)},gn(S)}else Oe.position.copy(h).add(p),ut.target.copy(h);Oe.updateProjectionMatrix(),ut.update(),Pa=!1,ri=!0,document.body.dataset.detail="refining",jt()}var Hf=new z,Gc=0;function j4(){let n=Ee==="rail"||tg(Ee)||Object.hasOwn(lo.near,Ee)||Ee==="wood"||ld(Ee),e=ad(Ee),t=Ee==="gate"||Ee==="balcony"||Object.hasOwn(Ua,Ee),i=!gn&&Oe===Mi?ut.getDistance()*Math.tan(si(Oe.fov/2))*Math.max(1,Oe.aspect):1/0,s=n&&i<5.2?9.5:e&&i<4.2?6.65:zn(Ee)&&i<1.72?3.85:t&&i<8.5?14:0;if(!s&&!Gc||s===Gc&&!At.shadowMap.needsUpdate&&Hf.distanceToSquared(ut.target)<.16)return;let r=St.shadow.camera;if(s){Hf.copy(ut.target);let o=St.position.clone().sub(St.target.position).normalize(),a=new z().crossVectors(r.up,o).normalize(),l=new z().crossVectors(o,a),c=Hf.clone().sub(St.position),h=c.dot(a),u=c.dot(l);Object.assign(r,{left:h-s,right:h+s,bottom:u-s,top:u+s}),St.shadow.normalBias=t?.009:n?.005:.0026,St.shadow.bias=t?-24e-6:n?-15e-6:-9e-6}else Object.assign(r,{left:-40,right:40,bottom:-48,top:53}),St.shadow.normalBias=.042,St.shadow.bias=-94e-6;Gc=s,r.updateProjectionMatrix(),At.shadowMap.needsUpdate=!0}function jt(n=!1,e=!1){At&&(e||nd?.cancel(),n&&(At.shadowMap.needsUpdate=!0),Wf||(Wf=requestAnimationFrame($4)))}function $4(n){if(Wf=0,!Oe||!bs||ae("modal").open&&(document.body.dataset.ready==="true"||ae("modal").querySelector(".folio-alignment")))return;if(!wi.available()){jt(!1,!0);return}let e=Math.max(0,Math.min(100,n-Xf));Xf=n,(gn||Zs)&&(Pa=!0,gn?gn(n):Oe.position.sub(ut.target).applyAxisAngle(F1,-e*115e-6).add(ut.target),ut.update(),Pa=!1,(gn||Zs)&&jt()),U4=Oe===Ra&&Math.abs(Oe.quaternion.x)+Math.abs(Oe.quaternion.y)<1e-4,no.visible=xs.visible=ot[0].shown&&!Ut&&Oe.position.y>ro+.01&&Oe!==Ra;let t=1;if(Oe===Mi){let h=Oe.getWorldDirection(tn()),u=Oe.position.dot(h),f=1/0;for(let d of $s)d.entry.shown&&(f=Math.min(f,d.point.dot(h)-u));t=f,Oe.near=Math.max(.03,f*.37),Oe.far=Math.max(250,Oe.position.length()+170),Oe.updateProjectionMatrix()}!gn&&wi.quiet()&&!_s&&(!ri||Wc)&&j1(),j4();let i=Ut||an>0||!ot[2].shown||co(Ee)||er(Ee)||Ki(Ee);z1.expose(Oe,i,_s?.visible,Un||ot.some(h=>!h.shown));let s=wi.update(Oe,G1(Oe,ut.getDistance(),t));At.shadowMap.needsUpdate&&wi.shadowCasters(Gc?St:null);let r=Da.frame(s),o=H1(Oe,At.domElement.height,Un||Ut);try{At.render(Qs,Oe)}finally{o?.()}wi.drawn(),!gn&&!Zs&&!r&&wi.quiet()&&nd.present(s),document.body.dataset.detail!==s&&(document.body.dataset.detail=s),ae("poster").hidden||requestAnimationFrame(()=>{bs&&(ae("poster").hidden=ae("loading").hidden=!0)});let a=ut.getAzimuthalAngle();ae("needle").setAttribute("transform","rotate("+Bt.radToDeg(a)+" 34 34)");let l=Oe===Mi?2*ut.getDistance()*Math.tan(si(Oe.fov/2)):(Oe.top-Oe.bottom)/Oe.zoom,c=[.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100].filter(h=>h*it/l<=97).pop()||.01;ae("ticks").style.width=c*it/l+"px",ae("length").textContent=c+" m",document.body.classList.toggle("focus",!!oi[Ee]||l<Math.min(52,1.07*(ot.at(-1).bounds.max.y-ot[0].bounds.min.y))&&!ri),V4(),ae("points").hidden||ew()}function Z4(){If();let n=wt/it;if(wt=ln.main.clientWidth,it=ln.main.clientHeight,wt<=0||it<=0||!bs){qc();return}if(At.setDrawingBufferSize(wt,it,Math.min(devicePixelRatio||1,2)),ri)js();else{Oe===Ra&&(Oe.left*=wt/it/n,Oe.right*=wt/it/n);let e=qc();Oe.setViewOffset(wt,it,0,ig(e),wt,it),jt()}}function ho(n){Zs!==n&&(Zs=n,Si(ae("rotate"),n),n&&(gn=null,Xf=performance.now()),jt())}var Kf={\u9ED8\u8BA4:[38,30,100],\u6E05\u6668:[77,12,86],\u6B63\u5348:[0,72,108],\u9EC4\u660F:[-76,9,95]},sg={\u6674\u6717:0,\u8584\u4E91:42,\u9634\u5929:92},Jf=["bearing","altitude","power","cloud"];function Aa([n,e,t,i=0]=Kf.\u9ED8\u8BA4){let s=si(n),r=si(e),o=i/100,a=1-Bt.smoothstep(e,6,35);u0(o),St.position.set(118*Math.sin(s)*Math.cos(r),31+118*Math.sin(r),118*Math.cos(s)*Math.cos(r)),St.color.setHex(16773082).lerp(new Ge(16757098),a).lerp(new Ge(16775663),o),St.intensity=(3.4-.69*a)*t*.01*(1-.95*o),St.shadow.radius=1.2+o,Ea.color.setHex(14084351).lerp(new Ge(15922943),o),Ea.groundColor.setHex(16772315).lerp(new Ge(14542062),o*.68),Ea.intensity=(1.81-.21*a)*(1+.66*o),Ca.color.setHex(16774371).lerp(new Ge(16769474),a),Ca.intensity=(.48-.08*o)*(1-.24*a),xs.material.opacity=.00164*t*(1-.91*o),document.body.dataset.sky=o>.8?"cloudy":o>.1?"veil":a>.5?"warm":"clear",ae("sunDisc").style.cssText="left:"+(50+n*.24)+"%;bottom:"+(23+e*.73)+"%;opacity:"+(1-.6*o)*Math.min(t/85,1);let l=[n,e,t,i];Jf.forEach((c,h)=>{ae(c).value=l[h],ae(c).nextElementSibling.value=l[h]+(h<2?"\xB0":"%")});for(let c of ae("lighting").children)Si(c,Kf[c.textContent].every((h,u)=>l[u]===h));for(let c of ae("weather").children)Si(c,sg[c.textContent]===i);jt(!0)}function K4(){let n=()=>Jf.map(e=>+ae(e).value);for(let e of Jf)ae(e).oninput=()=>Aa(n());for(let[e,t]of[["lighting",Kf],["weather",sg]])for(let[i,s]of Object.entries(t)){let r=document.createElement("button");r.textContent=i,r.onclick=()=>Aa(e==="lighting"?[...s,+ae("cloud").value]:[...n().slice(0,3),s]),ae(e).append(r)}ae("sunReset").onclick=()=>Aa(),Aa()}var Qf="";function Ys(){let n=ot.filter(i=>i.shown).length,e=an*3.15;g1(ot.find(i=>i.i===1).shown,e);for(let i of ot){let s=e*i.i;for(let r of i.nodes)r.visible=i.shown,r.position.y=s;i.bounds.copy(i.initial).translate(tn(0,s,0)),i.check.checked=i.shown,i.check.disabled=n===1&&i.shown,i.solo.textContent=n===1&&i.shown?"\u8FD8\u539F":"\u72EC\u663E",i.solo.setAttribute("aria-label",n===1&&i.shown?"\u663E\u793A\u5168\u90E8":"\u72EC\u663E"+i.name),Si(i.solo,n===1&&i.shown)}for(let i of $s)i.point.y=i.baseY+e*i.entry.i;j1(),St.target.position.y=31+e*3,St.position.y=31+e*3+118*Math.sin(si(+ae("altitude").value)),ae("spread").value=Math.round(an*100),ae("spread").nextElementSibling.value=ae("spread").value+"%",Si(ae("clay"),Un),Si(ae("cut"),Ut),ae("offsetBox").hidden=!Ut,ae("offset").value=$i.constant,ae("offset").nextElementSibling.value=$i.constant.toFixed(1)+" m",ae("layers").classList.toggle("on",n<ot.length||an>0||Ut||Un||!ae("layerPanel").hidden&&!ae("float").hidden);let t=[an,Ut,$i.constant,...ot.map(i=>i.shown)].join("/");jt(Qf!==t),Qf=t}function J4(){for(let n of ot.slice().reverse()){let e=document.createElement("div");e.className="row",e.innerHTML='<label><input type="checkbox" checked>'+["\u53F0\u57FA\u4E0E\u8E0F\u9053","\u4E00\u5C42\u4E0E\u526F\u9636","\u4E8C\u5C42\u4E0E\u5E73\u5EA7","\u4E09\u5C42\u4E0E\u5E73\u5EA7","\u56DB\u5C42\u4E0E\u5E73\u5EA7","\u4E94\u5C42\u4E0E\u6512\u5C16\u9876","\u5854\u5239\u4E0E\u94C1\u94FE"][n.i]+"</label><button>\u72EC\u663E</button>",n.check=e.querySelector("input"),n.solo=e.querySelector("button"),n.check.onchange=()=>{n.shown=n.check.checked,Ys(),ri&&!oi[Ee]&&js()},n.solo.onclick=()=>{let t=n.shown&&ot.filter(i=>i.shown).length===1;ot.forEach(i=>i.shown=t||i===n),oi[Ee]&&(Ee="main",Hc()),Ys(),js(),innerWidth<900&&Dn()},ae("rows").appendChild(e)}ae("all").onclick=()=>{ot.forEach(n=>n.shown=!0),an=0,Ys(),js()},ae("clay").onclick=()=>{Un=!Un,Ys(),ao()},ae("cut").onclick=()=>{Ut=!Ut,$i.constant=0,Ut?(Ee="section",ot.forEach(n=>n.shown=!0),an=0):Ee==="section"&&(Ee="south"),Hc(),ao(),Ys(),js()},ae("offset").oninput=()=>{Qf="",$i.constant=+ae("offset").value,ae("offset").nextElementSibling.value=$i.constant.toFixed(1)+" m",jt(!0)},ae("spread").oninput=()=>{an=+ae("spread").value/100,oi[Ee]&&(Ee="main",Hc()),Ys(),js()}}var ed=[[6,"\u5854\u5239",60.4,1,"finial","\u5239\u5EA7\u4E0A\u76AE\u6807\u9AD8 56.250 \u7C73\uFF0C\u81F3\u5239\u5C16\u8FD8\u6709 9.520 \u7C73\u3002\u8986\u94B5\u548C\u4E94\u91CD\u76F8\u8F6E\u4E4B\u4E0A\u6536\u4EE5\u4EF0\u6708\u3001\u5B9D\u73E0\u3002"],[5,"\u6512\u5C16\u9876",51,6,"roof","\u516B\u6761\u5C4B\u810A\u5411\u4E2D\u5FC3\u6C47\u805A\u3002\u9876\u5C42\u5404\u9053\u69EB\u7684\u6C34\u5E73\u95F4\u8DDD\u548C\u4E3E\u9AD8\u51B3\u5B9A\u5761\u9762\u66F2\u7EBF\u3002"],[5,"\u4E94\u5C42",45.1,9.9,"top","\u6700\u9AD8\u660E\u5C42\u7684\u5916\u69FD\u67F1\u5934\u5BF9\u8FB9\u8DDD\u4E3A 19.276 \u7C73\u3002\u4E94\u5C42\u6A90\u53E3\u5728\u5730\u576A\u4EE5\u4E0A 47.205 \u7C73\u3002"],[4,"\u5E73\u5EA7",35.9,11.9,"balcony","\u56DB\u9053\u5E73\u5EA7\u7531\u6697\u5C42\u94FA\u4F5C\u627F\u6258\u3002\u6BCF\u9762\u680F\u6746\u5206\u4E3A\u56DB\u6BB5\uFF0C\u4E09\u6839\u77ED\u67F1\u5206\u522B\u4E0E\u677F\u4E0B\u7684\u51FA\u5934\u6728\u5BF9\u9F50\u3002"],[3,"\u6697\u5C42",26.3,11.2,"section","\u76F8\u90BB\u7684\u660E\u5C42\u4E4B\u95F4\u85CF\u6709\u6697\u5C42\u3002\u659C\u6491\u4E0E\u6C34\u5E73\u6881\u678B\u76F8\u4EA4\uFF0C\u5E73\u5EA7\u7531\u6B64\u5411\u5916\u51FA\u6311\u3002"],[2,"\u6597\u6831",21.7,12.4,"near","\u67F1\u5934\u3001\u8865\u95F4\u548C\u8F6C\u89D2\u7684\u94FA\u4F5C\u5206\u522B\u4F4D\u4E8E\u67F1\u9876\u3001\u4E24\u67F1\u4E4B\u95F4\u548C\u89D2\u67F1\u4E0A\u3002\u5B83\u4EEC\u5411\u5916\u51FA\u6311\uFF0C\u627F\u6258\u5C4B\u6A90\u3002"],[1,"\u9996\u5C42\u91CD\u6A90",13.8,15.6,"south","\u7B2C\u4E00\u660E\u5C42\u6A90\u53E3\u6807\u9AD8 13.824 \u7C73\uFF0C\u5916\u56F4\u518D\u52A0\u526F\u9636\u4E00\u6A90\uFF0C\u5168\u5854\u5171\u516D\u9053\u6A90\u3002"],[1,"\u526F\u9636",8.8,17,"frame","\u9996\u5C42\u5916\u5708\u7ED5\u4EE5\u4E00\u5468\u5ECA\u5E91\u3002\u526F\u9636\u4E0E\u9996\u5C42\u5171\u7528\u6807\u9AD8 3.635 \u7C73\u7684\u53F0\u57FA\uFF0C\u526F\u9636\u666E\u62CD\u678B\u4E0A\u76AE\u6807\u9AD8\u4E3A 8.012 \u7C73\u3002"],[0,"\u53F0\u57FA",1.9,19,"south","\u65B9\u5F62\u4E0B\u53F0\u627F\u6258\u516B\u89D2\u5F62\u4E0A\u53F0\u3002\u6B63\u5357\u6708\u53F0\u5411\u5916\u4F38\u51FA\uFF0C\u7531\u8E0F\u9053\u63A5\u81F3\u5730\u9762\u3002"]];function Q4(){ed.forEach(n=>{let[,e,,,t,i]=n,s=document.createElement("button");s.textContent=e,n.el=s,s.onclick=()=>{Dn(),ae("note").querySelector("h3").textContent=e,ae("note").querySelector("p").textContent=i,ae("note").hidden=!1,ae("detail").onclick=()=>{La(!1),ws(t)}},ae("points").append(s)}),ae("pins").onclick=()=>{Dn(),La(ae("points").hidden)},ae("unpin").onclick=()=>ae("note").hidden=!0}function La(n){ae("points").hidden=!n,Si(ae("pins"),n),ae("note").hidden=!0,jt()}function ew(){let n=ut.getAzimuthalAngle(),e=[],t=ae("dock").getBoundingClientRect().top-13,i=ae("brand").getBoundingClientRect().bottom+12;ed.forEach(([s,r,o,a],l)=>{let c=ed[l].el,h=ot[s],u=l%2?1:-1,f=n+u*.65,d=Ut?0:a,g=tn(Math.sin(f)*d,o+an*3.15*s,Math.cos(f)*d).project(Oe),v=(g.x+1)*wt/2+u*Math.min(wt*.11,64),m=(1-g.y)*it/2;c.hidden=!h.shown||g.z>1||g.z<-1||v<40||v>wt-40||m<i||m>t||e.some(([p,w])=>Math.abs(p-v)<84&&Math.abs(w-m)<34),c.hidden||(e.push([v,m]),c.style.left=v+"px",c.style.top=m+"px")})}function Dn(n=""){let e=n==="day",t=n==="layers";ae("float").hidden=!n,ae("float").classList.toggle("solar",e),ae("panelTitle").textContent=e?"\u65E5\u7167":"\u6784\u4EF6\u5206\u5C42",ae("sunPanel").hidden=!e,ae("layerPanel").hidden=!t,ae("layers").setAttribute("aria-expanded",String(t)),ae("day").setAttribute("aria-expanded",String(e)),ae("day").classList.toggle("on",e),ae("layers").classList.toggle("on",t||Un||Ut||an>0||ot.some(i=>!i.shown)),n&&(ae("float").scrollTop=0,ae("note").hidden=!0)}function ws(n,e=!0){Dn(),ho(!1),ae("note").hidden=!0,(zn(n)||zn(Ee))&&(e=!1),(n==="aisle"||Ee==="aisle"||co(n)||co(Ee)||Ki(n)||Ki(Ee)||er(n)||er(Ee))&&(e=!1),Ee=n,oi[n]&&(ot.forEach(i=>i.shown=!0),an=0);let t=n==="section";Ks(n)&&La(!1),(Ut!==t||Un&&Ks(n))&&(Ut=t,Ks(n)&&(Un=!1),ao()),$i.constant=0,Hc(),Ys(),js(e)}function tw(){La(!1),ot.forEach(n=>n.shown=!0),an=0,Un=!1,Ut=!1,Aa(),ao(),ws("main",!1),location.hash&&history.replaceState(null,"",location.pathname+location.search)}function uo(){let n=location.hash.slice(1),e=/^(?:compare|alignment)(?:\/(roofseat|air|side|up|north|nw(?:[2-5]|-porch|-first|-second)?|(?:ne|sw|se|ea|we|so|no)[0-5]|south|e[0-5]|wing[45]|[bc][234]|porch|beam|corner|petals|railphoto))?(?:\/(column|bay|plaques|side-ang|corner-ang|bracket|tips|deck|spire|apron|porch-row|first-row|second-row|row|left-end|right-end|ridge|flower|end-cut))?\/?$/.exec(n);return e?{kind:"alignment",camera:e[1]||"porch",spot:e[2]}:n==="gallery"||n==="photos"?{kind:"photos"}:n==="about"||n==="draw"?{kind:n}:null}function rg(n,e){history.replaceState(history.state,"",location.pathname+location.search+"#compare/"+n+(e?"/"+e:""))}function ji(n,e="porch",t){Da?.stop(),Dn(),ho(!1);let i=ae("modal");if(i.classList.toggle("info",n==="about"),i.classList.toggle("window-study",n==="windows"||n==="interior-art"),ae("modalBody").replaceChildren(),i.open||i.showModal(),n==="interior-art"){eo(),ae("heading").textContent=Gn(e)?"\u9996\u5C42\u85FB\u4E95\u56FE\u5F55":"\u9996\u5C42\u58C1\u753B\u56FE\u5F55";let s=document.createElement("iframe");s.title=Gn(e)?"\u6597\u516B\u85FB\u4E95\u4E0E\u6444\u5F71\u8D44\u6599":"\u9996\u5C42\u5185\u58C1\u4E0E\u6444\u5F71\u8D44\u6599";let r=er(e)||e.startsWith("corridor-")||e.startsWith("passage-");s.src="interior.html?embed=1&v=27"+(Gn(e)?"#ceiling":r?"#doors":""),s.onload=()=>{let o=s.contentDocument;if(o){o.querySelector("nav")?.remove(),o.querySelector("h1")?.remove(),o.body.classList.add("embedded"),(Gn(e)||r)&&o.querySelector(r?"#doors":"#ceiling")?.scrollIntoView({block:"start"});for(let a of o.querySelectorAll('a[href^="./#"]')){let l=a.hash.slice(1);!fo(l)&&!Gn(l)||(l===e&&a.setAttribute("aria-current","location"),a.onclick=c=>{c.ctrlKey||c.metaKey||c.shiftKey||c.altKey||(c.preventDefault(),i.close(),ws(l,!1))})}}},ae("modalBody").append(s)}else if(n==="bells"){eo(),ae("heading").textContent="\u6A90\u89D2\u98CE\u94CE";let s=ae("bell-photos").content.cloneNode(!0),r=s.querySelector(".bell-plates"),o=s.querySelector(".bell-index"),a=Array.from(r.children),l=gs(e)??0;for(let[c,h]of a.entries()){let u=document.createElement("button");u.textContent=h.querySelector("h3").textContent.split(" \xB7 ")[0],u.onclick=()=>{for(let f of o.children)f.setAttribute("aria-pressed",String(f===u));r.replaceChildren(h)},o.append(u)}o.children[l].click(),ae("modalBody").append(s)}else if(n==="windows"){eo();let s=Xc(e)?"\u6831\u773C\u58C1":"\u95E8\u7A97";ae("heading").textContent=s+"\u5B9E\u666F\u5BF9\u7167";let r=document.createElement("iframe");r.title=s+"\u5B9E\u62CD\u4E0E\u4E09\u7EF4\u6A21\u578B",r.src=(Xc(e)?"murals.html?v=verm62&embed=1":"windows.html?v=verm62&embed=1")+"#"+e,ae("modalBody").append(r)}else if(n==="about"){eo(),ae("heading").textContent="\u56FE\u5F55\u8BF4\u660E",ae("modalBody").append(ae("description").content.cloneNode(!0));for(let s of ae("modalBody").querySelectorAll('a[href^="#"]'))s.onclick=r=>{!bs||!Ks(s.hash.slice(1))||s.hash!==location.hash||(r.preventDefault(),i.close(),ws(s.hash.slice(1)))};ae("download").onclick=O4}else Vf(n,e,rg,{spot:t});ae("modalBody").scrollTop=0}function og(n=!1){let e=location.hash.slice(1),t=uo(),i=t?.kind||{front:"south",brackets:"near",side:"east",daylight:"day",layers:"layers",section:"section",wall:"wall-se"}[e]||e;!n&&ae("modal").open&&ae("modal").close(),ot.forEach(s=>s.shown=!0),an=0,Un=i==="clay",La(!1),ao(),ws(J1(i)?i:"main",!1),!n&&t&&ji(t.kind,t.camera,t.spot),["day","layers"].includes(i)&&Dn(i)}var td="";function Gf(n,e){td=uo()?"":location.hash,rg(n||"porch",e),ji("alignment",n,e)}function nw(){let n=ae("modal");for(let t of["alignment","draw","photos","about"])ae(t).onclick=()=>{if(t==="alignment"&&zn(Ee))return ji("bells",Ee);if(t==="alignment"&&(fo(Ee)||Gn(Ee)))return ji("interior-art",Ee);if(t==="alignment"&&(Xc(Ee)||Object.hasOwn(Ua,Ee)))return ji("windows",Ee);if(t==="alignment"&&L1[Ee])return Gf(L1[Ee],"right-end");if(t==="alignment"&&I1[Ee])return Gf(I1[Ee],"ridge");if(t==="alignment")return Gf(G4[Ee],Ee==="lotus"?"spire":void 0);ji(t)};ae("exit").onclick=()=>n.close(),n.addEventListener("click",t=>{if(t.target!==n)return;let i=n.getBoundingClientRect();(t.clientX<i.left||t.clientX>i.right||t.clientY<i.top||t.clientY>i.bottom)&&n.close()}),n.onclose=()=>{n.open||(ae("modalBody").replaceChildren(),uo()?.kind==="alignment"&&history.replaceState(history.state,"",location.pathname+location.search+td),td=""),jt()},window.addEventListener("hashchange",()=>{if(bs){og(!1);return}let t=uo();t?ji(t.kind,t.camera,t.spot):n.open&&n.close()});let e=()=>{let t=!!document.fullscreenElement;ae("wide").innerHTML=ba(t?"small":"wide"),ae("wide").title=t?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F",ae("wide").setAttribute("aria-label",ae("wide").title)};document.fullscreenEnabled||(ae("wide").hidden=!0),ae("wide").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ae("wide").hidden=!0}},document.addEventListener("fullscreenchange",e),new ResizeObserver(Z4).observe(ln.main)}function iw(){K4(),J4(),Q4(),q4(),N1.forEach(n=>n.onclick=()=>ws(n.dataset.preset));for(let n of["layers","day"])ae(n).onclick=()=>Dn(ae(n).getAttribute("aria-expanded")==="true"?"":n);ae("rotate").onclick=()=>{Dn(),ho(!Zs)},ae("home").onclick=tw,ae("dismiss").onclick=()=>Dn(),ln.canvas.addEventListener("pointerdown",()=>{Dn(),ae("note").hidden=!0}),document.addEventListener("keydown",n=>{n.key==="Escape"&&!ae("modal").open&&(Dn(),ae("note").hidden=!0,ho(!1))})}function hd(n){Da?.stop(),bs=!1,document.body.dataset.ready="false",ae("loading").hidden=!1,ae("loading").textContent=n+" \u5F53\u524D\u4E3A\u9759\u6001\u56FE\u3002",ae("poster").hidden=!1,ae("points").hidden=!0,ln.ruler.hidden=ln.elevations.hidden=!0,Dn();let e=uo();!ae("modal").open&&e&&ji(e.kind,e.camera,e.spot)}async function sw(n){let e=At.extensions.has("KHR_parallel_shader_compile")?At.compileAsync(Qs,Mi):At.compile(Qs,Mi),t=new Set,i=performance.now();for(let{mesh:r,original:o}of Yc)for(let a of Array.isArray(o)?o:[o]){Gr(a)&&(t.add(bu(r.geometry)),performance.now()-i>7&&(window.scheduler?.yield?await window.scheduler.yield():await new Promise(l=>setTimeout(l,0)),i=performance.now()));for(let l of[a.map,a.normalMap,a.roughnessMap,a.metalnessMap])l&&t.add(l)}await n();let s=performance.now();for(let r of t)At.initTexture(r),!(performance.now()-s<8)&&(window.scheduler?.yield?await window.scheduler.yield():await new Promise(o=>setTimeout(o,0)),s=performance.now());await e}async function rw(){qc(),nw();let n=uo();if(n&&ji(n.kind,n.camera,n.spot),!ln.canvas.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})){hd("\u8BF7\u542F\u7528 WebGL 2 \u4EE5\u65CB\u8F6C\u6A21\u578B\u3002");return}B4();let e=new va,t=X0(e),i=s1(),s=location.hash.slice(1),r=Ki(s)||er(s)||X1(s)||s==="section"?Y1():null;f0(_a).then(()=>jt(!1,!0));let o=await _a("assets/overview.glb.gz?v=roof51b");ys=(await e.parseAsync(o,"")).scene,await i,W1(ys),Qs.add(ys),nd=E0(ln.canvas,At.getContext()),wi=v0(ys,At,_a,()=>jt(!1,!0)),H1=Pm(ys),Da=A0(Yc,jt,()=>Oe),z4(),H4(),iw(),r&&Yf(await r),wt=innerWidth,it=innerHeight,At.setSize(wt,it,!1),!s||s==="main"?await sw(t):await t(),document.body.dataset.ready!=="false"&&(bs=!0,og(ae("modal").open),requestAnimationFrame(()=>requestAnimationFrame(()=>{bs&&(document.body.dataset.ready="true")})))}rw().catch(n=>{console.error(n),hd("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5\u3002")});})();
