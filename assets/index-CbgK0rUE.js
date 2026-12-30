(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ga="180",Yi={ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xh=0,Ja=1,Mh=2,Sl=1,bl=2,Un=3,zn=0,ze=1,$e=2,jn=0,ji=1,So=2,Qa=3,tc=4,yh=5,ui=100,Sh=101,bh=102,Eh=103,wh=104,Th=200,Ah=201,Ch=202,Rh=203,bo=204,Eo=205,Ph=206,Dh=207,Lh=208,Ih=209,Uh=210,Nh=211,Oh=212,Fh=213,Bh=214,wo=0,To=1,Ao=2,Ji=3,Co=4,Ro=5,Po=6,Do=7,_a=0,zh=1,kh=2,Zn=0,Gh=1,Vh=2,Hh=3,El=4,Wh=5,Xh=6,qh=7,wl=300,Qi=301,ts=302,Lo=303,Io=304,Dr=306,Zi=1e3,di=1001,Uo=1002,on=1003,Yh=1004,Ws=1005,bn=1006,Br=1007,pi=1008,Tn=1009,Tl=1010,Al=1011,ws=1012,va=1013,gi=1014,En=1015,Us=1016,xa=1017,Ma=1018,Ts=1020,Cl=35902,Rl=35899,Pl=1021,Dl=1022,xn=1023,As=1026,Cs=1027,ya=1028,Sa=1029,Ll=1030,ba=1031,Ea=1033,Sr=33776,br=33777,Er=33778,wr=33779,No=35840,Oo=35841,Fo=35842,Bo=35843,zo=36196,ko=37492,Go=37496,Vo=37808,Ho=37809,Wo=37810,Xo=37811,qo=37812,Yo=37813,jo=37814,Zo=37815,Ko=37816,$o=37817,Jo=37818,Qo=37819,ta=37820,ea=37821,na=36492,ia=36494,sa=36495,ra=36283,oa=36284,aa=36285,ca=36286,jh=3200,Zh=3201,wa=0,Kh=1,Nn="",Xe="srgb",es="srgb-linear",Ar="linear",fe="srgb",Ti=7680,ec=519,$h=512,Jh=513,Qh=514,Il=515,tu=516,eu=517,nu=518,iu=519,nc=35044,ic="300 es",wn=2e3,Cr=2001;class Mi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sc=1234567;const ys=Math.PI/180,Rs=180/Math.PI;function yi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function Ta(i,t){return(i%t+t)%t}function su(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ru(i,t,e){return i!==t?(e-i)/(t-i):0}function Ss(i,t,e){return(1-e)*i+e*t}function ou(i,t,e,n){return Ss(i,t,1-Math.exp(-e*n))}function au(i,t=1){return t-Math.abs(Ta(i,t*2)-t)}function cu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function uu(i,t){return i+Math.random()*(t-i)}function fu(i){return i*(.5-Math.random())}function du(i){i!==void 0&&(sc=i);let t=sc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pu(i){return i*ys}function mu(i){return i*Rs}function gu(i){return(i&i-1)===0&&i!==0}function _u(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ul={DEG2RAD:ys,RAD2DEG:Rs,generateUUID:yi,clamp:jt,euclideanModulo:Ta,mapLinear:su,inverseLerp:ru,lerp:Ss,damp:ou,pingpong:au,smoothstep:cu,smootherstep:lu,randInt:hu,randFloat:uu,randFloatSpread:fu,seededRandom:du,degToRad:pu,radToDeg:mu,isPowerOfTwo:gu,ceilPowerOfTwo:_u,floorPowerOfTwo:vu,setQuaternionFromProperEuler:xu,normalize:Ve,denormalize:Hi};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),w=Math.atan2(T,p*x);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}const v=a*x;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zr.copy(this).projectOnVector(t),this.sub(zr)}reflect(t){return this.sub(zr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zr=new P,rc=new pn;class $t{constructor(t,e,n,s,r,o,a,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],M=s[4],v=s[7],T=s[2],w=s[5],C=s[8];return r[0]=o*_+a*x+c*T,r[3]=o*m+a*M+c*w,r[6]=o*p+a*v+c*C,r[1]=l*_+h*x+u*T,r[4]=l*m+h*M+u*w,r[7]=l*p+h*v+u*C,r[2]=f*_+d*x+g*T,r[5]=f*m+d*M+g*w,r[8]=f*p+d*v+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(kr.makeScale(t,e)),this}rotate(t){return this.premultiply(kr.makeRotation(-t)),this}translate(t,e){return this.premultiply(kr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const kr=new $t;function Nl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mu(){const i=Rr("canvas");return i.style.display="block",i}const oc={};function Ps(i){i in oc||(oc[i]=!0,console.warn(i))}function yu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ac=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Su(){const i={enabled:!0,workingColorSpace:es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[es]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:ac,fromXYZ:cc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:ac,fromXYZ:cc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}const ce=Su();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ai;class bu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ai===void 0&&(Ai=Rr("canvas")),Ai.width=t.width,Ai.height=t.height;const s=Ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ai}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Rr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Eu=0;class Aa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gr(s[o].image)):r.push(Gr(s[o]))}else r=Gr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Gr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wu=0;const Vr=new P;class ke extends Mi{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=di,s=di,r=bn,o=pi,a=xn,c=Tn,l=ke.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=yi(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vr).x}get height(){return this.source.getSize(Vr).y}get depth(){return this.source.getSize(Vr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=wl;ke.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,s=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(d+1)/2,T=(p+1)/2,w=(h+f)/4,C=(u+_)/4,R=(g+m)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=C/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=R/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tu extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new ke(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Aa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends Tu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ol extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Au extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(t.matrixWorld),this.union(Xs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),qs.subVectors(this.max,us),Ci.subVectors(t.a,us),Ri.subVectors(t.b,us),Pi.subVectors(t.c,us),Gn.subVectors(Ri,Ci),Vn.subVectors(Pi,Ri),si.subVectors(Ci,Pi);let e=[0,-Gn.z,Gn.y,0,-Vn.z,Vn.y,0,-si.z,si.y,Gn.z,0,-Gn.x,Vn.z,0,-Vn.x,si.z,0,-si.x,-Gn.y,Gn.x,0,-Vn.y,Vn.x,0,-si.y,si.x,0];return!Hr(e,Ci,Ri,Pi,qs)||(e=[1,0,0,0,1,0,0,0,1],!Hr(e,Ci,Ri,Pi,qs))?!1:(Ys.crossVectors(Gn,Vn),e=[Ys.x,Ys.y,Ys.z],Hr(e,Ci,Ri,Pi,qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Rn=[new P,new P,new P,new P,new P,new P,new P,new P],mn=new P,Xs=new Jn,Ci=new P,Ri=new P,Pi=new P,Gn=new P,Vn=new P,si=new P,us=new P,qs=new P,Ys=new P,ri=new P;function Hr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ri.fromArray(i,r);const a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),c=t.dot(ri),l=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Cu=new Jn,fs=new P,Wr=new P;class Si{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Cu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);const e=fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(Wr)),this.expandByPoint(fs.copy(t.center).sub(Wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Pn=new P,Xr=new P,js=new P,Hn=new P,qr=new P,Zs=new P,Yr=new P;class Lr{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xr.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),Hn.copy(this.origin).sub(Xr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(js),a=Hn.dot(this.direction),c=-Hn.dot(js),l=Hn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xr).addScaledVector(js,f),d}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);const n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){qr.subVectors(e,t),Zs.subVectors(n,t),Yr.crossVectors(qr,Zs);let o=this.direction.dot(Yr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hn.subVectors(this.origin,t);const c=a*this.direction.dot(Zs.crossVectors(Hn,Zs));if(c<0)return null;const l=a*this.direction.dot(qr.cross(Hn));if(l<0||c+l>o)return null;const h=-a*Hn.dot(Yr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,m){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),o=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ru,t,Pu)}lookAt(t,e,n){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Wn.crossVectors(n,nn),Wn.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Wn.crossVectors(n,nn)),Wn.normalize(),Ks.crossVectors(nn,Wn),s[0]=Wn.x,s[4]=Ks.x,s[8]=nn.x,s[1]=Wn.y,s[5]=Ks.y,s[9]=nn.y,s[2]=Wn.z,s[6]=Ks.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],M=n[7],v=n[11],T=n[15],w=s[0],C=s[4],R=s[8],y=s[12],b=s[1],D=s[5],U=s[9],k=s[13],F=s[2],H=s[6],j=s[10],Q=s[14],q=s[3],pt=s[7],xt=s[11],Et=s[15];return r[0]=o*w+a*b+c*F+l*q,r[4]=o*C+a*D+c*H+l*pt,r[8]=o*R+a*U+c*j+l*xt,r[12]=o*y+a*k+c*Q+l*Et,r[1]=h*w+u*b+f*F+d*q,r[5]=h*C+u*D+f*H+d*pt,r[9]=h*R+u*U+f*j+d*xt,r[13]=h*y+u*k+f*Q+d*Et,r[2]=g*w+_*b+m*F+p*q,r[6]=g*C+_*D+m*H+p*pt,r[10]=g*R+_*U+m*j+p*xt,r[14]=g*y+_*k+m*Q+p*Et,r[3]=x*w+M*b+v*F+T*q,r[7]=x*C+M*D+v*H+T*pt,r[11]=x*R+M*U+v*j+T*xt,r[15]=x*y+M*k+v*Q+T*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=u*m*l-_*f*l+_*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*_*l-g*u*l+g*a*d-o*_*d-h*a*p+o*u*p,T=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,w=e*x+n*M+s*v+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=x*C,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*C,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*C,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*C,t[4]=M*C,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*C,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*C,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*C,t[8]=v*C,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*p-e*u*p)*C,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*C,t[12]=T*C,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*C,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,x=c*l,M=c*h,v=c*u,T=n.x,w=n.y,C=n.z;return s[0]=(1-(_+p))*T,s[1]=(d+v)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+p))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+M)*C,s[9]=(m-x)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Di.set(s[0],s[1],s[2]).length();const o=Di.set(s[4],s[5],s[6]).length(),a=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],gn.copy(this);const l=1/r,h=1/o,u=1/a;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,e.setFromRotationMatrix(gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=wn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===wn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Cr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===wn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Cr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Di=new P,gn=new ge,Ru=new P(0,0,0),Pu=new P(1,1,1),Wn=new P,Ks=new P,nn=new P,lc=new ge,hc=new pn;class ln{constructor(t=0,e=0,n=0,s=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hc.setFromEuler(this),this.setFromQuaternion(hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class Ca{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Du=0;const uc=new P,Li=new pn,Dn=new ge,$s=new P,ds=new P,Lu=new P,Iu=new pn,fc=new P(1,0,0),dc=new P(0,1,0),pc=new P(0,0,1),mc={type:"added"},Uu={type:"removed"},Ii={type:"childadded",child:null},jr={type:"childremoved",child:null};class ye extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new P,e=new ln,n=new pn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new $t}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(fc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(pc,t)}translateOnAxis(t,e){return uc.copy(t).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$s.copy(t):$s.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ds,$s,this.up):Dn.lookAt($s,ds,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Dn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mc),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uu),jr.child=t,this.dispatchEvent(jr),jr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mc),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,Lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Iu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ye.DEFAULT_UP=new P(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new P,Ln=new P,Zr=new P,In=new P,Ui=new P,Ni=new P,gc=new P,Kr=new P,$r=new P,Jr=new P,Qr=new me,to=new me,eo=new me;class vn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),Ln.subVectors(n,e),Zr.subVectors(t,e);const o=_n.dot(_n),a=_n.dot(Ln),c=_n.dot(Zr),l=Ln.dot(Ln),h=Ln.dot(Zr),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,In)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,In.x),c.addScaledVector(o,In.y),c.addScaledVector(a,In.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Qr.setScalar(0),to.setScalar(0),eo.setScalar(0),Qr.fromBufferAttribute(t,e),to.fromBufferAttribute(t,n),eo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qr,r.x),o.addScaledVector(to,r.y),o.addScaledVector(eo,r.z),o}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),Ln.subVectors(t,e),_n.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),_n.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ui.subVectors(s,n),Ni.subVectors(r,n),Kr.subVectors(t,n);const c=Ui.dot(Kr),l=Ni.dot(Kr);if(c<=0&&l<=0)return e.copy(n);$r.subVectors(t,s);const h=Ui.dot($r),u=Ni.dot($r);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ui,o);Jr.subVectors(t,r);const d=Ui.dot(Jr),g=Ni.dot(Jr);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ni,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return gc.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(gc,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Ui,o).addScaledVector(Ni,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Js={h:0,s:0,l:0};function no(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Ta(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=no(o,r,t+1/3),this.g=no(o,r,t),this.b=no(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const n=Fl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ce.workingToColorSpace(Be.copy(this),t),Math.round(jt(Be.r*255,0,255))*65536+Math.round(jt(Be.g*255,0,255))*256+Math.round(jt(Be.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Be.copy(this),e);const n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Xe){ce.workingToColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,s=Be.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Js);const n=Ss(Xn.h,Js.h,e),s=Ss(Xn.s,Js.s,e),r=Ss(Xn.l,Js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new It;It.NAMES=Fl;let Nu=0;class Qn extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=ji,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=Eo,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bo&&(n.blendSrc=this.blendSrc),this.blendDst!==Eo&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ns extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=_a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new P,Qs=new it;let Ou=0;class an{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ou++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qs.fromBufferAttribute(this,e),Qs.applyMatrix3(t),this.setXY(e,Qs.x,Qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}}class Bl extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zl extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Fu=0;const dn=new ge,io=new ye,Oi=new P,sn=new Jn,ps=new Jn,Ue=new P;class Ce extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nl(t)?zl:Bl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(sn.min,ps.min),sn.expandByPoint(Ue),Ue.addVectors(sn.max,ps.max),sn.expandByPoint(Ue)):(sn.expandByPoint(ps.min),sn.expandByPoint(ps.max))}sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(Oi.fromBufferAttribute(t,l),Ue.add(Oi)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new P,c[R]=new P;const l=new P,h=new P,u=new P,f=new it,d=new it,g=new it,_=new P,m=new P;function p(R,y,b){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),a[R].add(_),a[y].add(_),a[b].add(_),c[R].add(m),c[y].add(m),c[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,y=x.length;R<y;++R){const b=x[R],D=b.start,U=b.count;for(let k=D,F=D+U;k<F;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const M=new P,v=new P,T=new P,w=new P;function C(R){T.fromBufferAttribute(s,R),w.copy(T);const y=a[R];M.copy(y),M.sub(T.multiplyScalar(T.dot(y))).normalize(),v.crossVectors(w,y);const D=v.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,y=x.length;R<y;++R){const b=x[R],D=b.start,U=b.count;for(let k=D,F=D+U;k<F;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new an(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _c=new ge,oi=new Lr,tr=new Si,vc=new P,er=new P,nr=new P,ir=new P,so=new P,sr=new P,xc=new P,rr=new P;class ve extends ye{constructor(t=new Ce,e=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){sr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(so.fromBufferAttribute(u,t),o?sr.addScaledVector(so,h):sr.addScaledVector(so.sub(e),h))}e.add(sr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(tr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(tr,vc)===null||oi.origin.distanceToSquared(vc)>(t.far-t.near)**2))&&(_c.copy(r).invert(),oi.copy(t.ray).applyMatrix4(_c),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=M;v<T;v+=3){const w=a.getX(v),C=a.getX(v+1),R=a.getX(v+2);s=or(this,p,t,n,l,h,u,w,C,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=or(this,o,t,n,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=M;v<T;v+=3){const w=v,C=v+1,R=v+2;s=or(this,p,t,n,l,h,u,w,C,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const x=m,M=m+1,v=m+2;s=or(this,o,t,n,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Bu(i,t,e,n,s,r,o,a){let c;if(t.side===ze?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===zn,a),c===null)return null;rr.copy(a),rr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(rr);return l<e.near||l>e.far?null:{distance:l,point:rr.clone(),object:i}}function or(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,er),i.getVertexPosition(c,nr),i.getVertexPosition(l,ir);const h=Bu(i,t,e,n,er,nr,ir,xc);if(h){const u=new P;vn.getBarycoord(xc,er,nr,ir,u),s&&(h.uv=vn.getInterpolatedAttribute(s,a,c,l,u,new it)),r&&(h.uv1=vn.getInterpolatedAttribute(r,a,c,l,u,new it)),o&&(h.normal=vn.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new P,materialIndex:0};vn.getNormal(er,nr,ir,f.normal),h.face=f,h.barycoord=u}return h}class ti extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function g(_,m,p,x,M,v,T,w,C,R,y){const b=v/C,D=T/R,U=v/2,k=T/2,F=w/2,H=C+1,j=R+1;let Q=0,q=0;const pt=new P;for(let xt=0;xt<j;xt++){const Et=xt*D-k;for(let kt=0;kt<H;kt++){const ee=kt*b-U;pt[_]=ee*x,pt[m]=Et*M,pt[p]=F,l.push(pt.x,pt.y,pt.z),pt[_]=0,pt[m]=0,pt[p]=w>0?1:-1,h.push(pt.x,pt.y,pt.z),u.push(kt/C),u.push(1-xt/R),Q+=1}}for(let xt=0;xt<R;xt++)for(let Et=0;Et<C;Et++){const kt=f+Et+H*xt,ee=f+Et+H*(xt+1),le=f+(Et+1)+H*(xt+1),se=f+(Et+1)+H*xt;c.push(kt,ee,se),c.push(ee,le,se),q+=6}a.addGroup(d,q,y),d+=q,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){const t={};for(let e=0;e<i.length;e++){const n=ns(i[e]);for(const s in n)t[s]=n[s]}return t}function zu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const ku={clone:ns,merge:He};var Gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gu,this.fragmentShader=Vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Gl extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new P,Mc=new it,yc=new it;class rn extends Gl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Mc,yc),e.subVectors(yc,Mc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ys*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fi=-90,Bi=1;class Hu extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(Fi,Bi,t,e);s.layers=this.layers,this.add(s);const r=new rn(Fi,Bi,t,e);r.layers=this.layers,this.add(r);const o=new rn(Fi,Bi,t,e);o.layers=this.layers,this.add(o);const a=new rn(Fi,Bi,t,e);a.layers=this.layers,this.add(a);const c=new rn(Fi,Bi,t,e);c.layers=this.layers,this.add(c);const l=new rn(Fi,Bi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Vl extends ke{constructor(t=[],e=Qi,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wu extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:jn});r.uniforms.tEquirect.value=e;const o=new ve(s,r),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=bn),new Hu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Xt extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xu={type:"move"};class ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xu)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Hl extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class qu extends ke{constructor(t=null,e=1,n=1,s,r,o,a,c,l=on,h=on,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sc extends an{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zi=new ge,bc=new ge,ar=[],Ec=new Jn,Yu=new ge,ms=new ve,gs=new Si;class Bn extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),Ec.copy(t.boundingBox).applyMatrix4(zi),this.boundingBox.union(Ec)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),gs.copy(t.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),t.ray.intersectsSphere(gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zi),bc.multiplyMatrices(n,zi),ms.matrixWorld=bc,ms.raycast(t,ar);for(let o=0,a=ar.length;o<a;o++){const c=ar[o];c.instanceId=r,c.object=this,e.push(c)}ar.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qu(new Float32Array(s*this.count),s,this.count,ya,En));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const oo=new P,ju=new P,Zu=new $t;class Yn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=oo.subVectors(n,e).cross(ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(oo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zu.getNormalMatrix(t),s=this.coplanarPoint(oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new Si,Ku=new it(.5,.5),cr=new P;class Ra{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],M=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,p-g,T-x).normalize(),s[1].setComponents(l+o,d+h,p+g,T+x).normalize(),s[2].setComponents(l+a,d+u,p+_,T+M).normalize(),s[3].setComponents(l-a,d-u,p-_,T-M).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,T-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,T-v).normalize(),e===wn)s[5].setComponents(l+c,d+f,p+m,T+v).normalize();else if(e===Cr)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){ai.center.set(0,0,0);const e=Ku.distanceTo(t.center);return ai.radius=.7071067811865476+e,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(cr.x=s.normal.x>0?t.max.x:t.min.x,cr.y=s.normal.y>0?t.max.y:t.min.y,cr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wl extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const wc=new ge,la=new Lr,lr=new Si,hr=new P;class $u extends ye{constructor(t=new Ce,e=new Wl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(s),lr.radius+=r,t.ray.intersectsSphere(lr)===!1)return;wc.copy(s).invert(),la.copy(t.ray).applyMatrix4(wc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,_=d;g<_;g++){const m=l.getX(g);hr.fromBufferAttribute(u,m),Tc(hr,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)hr.fromBufferAttribute(u,g),Tc(hr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Tc(i,t,e,n,s,r,o){const a=la.distanceSqToPoint(i);if(a<e){const c=new P;la.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Pa extends ke{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xl extends ke{constructor(t,e,n=gi,s,r,o,a=on,c=on,l,h=As,u=1){if(h!==As&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Aa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ql extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Da extends Ce{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,_=s+1,m=new P,p=new P;for(let x=0;x<=g;x++){let M=0,v=0,T=0,w=0;if(x<=n){const y=x/n,b=y*Math.PI/2;v=-h-t*Math.cos(b),T=t*Math.sin(b),w=-t*Math.cos(b),M=y*u}else if(x<=n+r){const y=(x-n)/r;v=-h+y*e,T=t,w=0,M=u+y*f}else{const y=(x-n-r)/n,b=y*Math.PI/2;v=h+t*Math.sin(b),T=t*Math.cos(b),w=t*Math.sin(b),M=u+f+y*u}const C=Math.max(0,Math.min(1,M/d));let R=0;x===0?R=.5/s:x===g&&(R=-.5/s);for(let y=0;y<=s;y++){const b=y/s,D=b*Math.PI*2,U=Math.sin(D),k=Math.cos(D);p.x=-T*k,p.y=v,p.z=T*U,a.push(p.x,p.y,p.z),m.set(-T*k,w,T*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+R,C)}if(x>0){const y=(x-1)*_;for(let b=0;b<s;b++){const D=y+b,U=y+b+1,k=x*_+b,F=x*_+b+1;o.push(D,U,k),o.push(U,F,k)}}}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Da(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Os extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new P,h=new it;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qe extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function x(){const v=new P,T=new P;let w=0;const C=(e-t)/n;for(let R=0;R<=r;R++){const y=[],b=R/r,D=b*(e-t)+t;for(let U=0;U<=s;U++){const k=U/s,F=k*c+a,H=Math.sin(F),j=Math.cos(F);T.x=D*H,T.y=-b*n+m,T.z=D*j,u.push(T.x,T.y,T.z),v.set(H,C,j).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-b),y.push(g++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const b=_[y][R],D=_[y+1][R],U=_[y+1][R+1],k=_[y][R+1];(t>0||y!==0)&&(h.push(b,D,k),w+=3),(e>0||y!==r-1)&&(h.push(D,U,k),w+=3)}l.addGroup(p,w,0),p+=w}function M(v){const T=g,w=new it,C=new P;let R=0;const y=v===!0?t:e,b=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;const D=g;for(let U=0;U<=s;U++){const F=U/s*c+a,H=Math.cos(F),j=Math.sin(F);C.x=y*j,C.y=m*b,C.z=y*H,u.push(C.x,C.y,C.z),f.push(0,b,0),w.x=H*.5+.5,w.y=j*.5*b+.5,d.push(w.x,w.y),g++}for(let U=0;U<s;U++){const k=T+U,F=D+U;v===!0?h.push(F,F+1,k):h.push(F+1,F,k),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class La extends qe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new La(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ir extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new P,v=new P,T=new P;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],v),d(e[w+2],T),c(M,v,T,x)}function c(x,M,v,T){const w=T+1,C=[];for(let R=0;R<=w;R++){C[R]=[];const y=x.clone().lerp(v,R/w),b=M.clone().lerp(v,R/w),D=w-R;for(let U=0;U<=D;U++)U===0&&R===w?C[R][U]=y:C[R][U]=y.clone().lerp(b,U/D)}for(let R=0;R<w;R++)for(let y=0;y<2*(w-R)-1;y++){const b=Math.floor(y/2);y%2===0?(f(C[R][b+1]),f(C[R+1][b]),f(C[R][b])):(f(C[R][b+1]),f(C[R+1][b+1]),f(C[R+1][b]))}}function l(x){const M=new P;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const x=new P;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const v=m(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;o.push(v,1-T)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],T=o[x+4],w=Math.max(M,v,T),C=Math.min(M,v,T);w>.9&&C<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const x=new P,M=new P,v=new P,T=new P,w=new it,C=new it,R=new it;for(let y=0,b=0;y<r.length;y+=9,b+=6){x.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),w.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),T.copy(x).add(M).add(v).divideScalar(3);const D=m(T);_(w,b+0,x,D),_(C,b+2,M,D),_(R,b+4,v,D)}}function _(x,M,v,T){T<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.vertices,t.indices,t.radius,t.details)}}class Ia extends Ir{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ia(t.radius,t.detail)}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new it:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,s=[],r=[],o=[],a=new P,c=new ge;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ua extends An{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new it){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ju extends Ua{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Na(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const ur=new P,ao=new Na,co=new Na,lo=new Na;class Fs extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ur.subVectors(s[0],s[1]).add(s[0]),l=ur);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ur.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ur),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ao.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),co.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),lo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ao.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),co.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),lo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ao.calc(c),co.calc(c),lo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ac(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Qu(i,t){const e=1-i;return e*e*t}function tf(i,t){return 2*(1-i)*i*t}function ef(i,t){return i*i*t}function bs(i,t,e,n){return Qu(i,t)+tf(i,e)+ef(i,n)}function nf(i,t){const e=1-i;return e*e*e*t}function sf(i,t){const e=1-i;return 3*e*e*i*t}function rf(i,t){return 3*(1-i)*i*i*t}function of(i,t){return i*i*i*t}function Es(i,t,e,n,s){return nf(i,t)+sf(i,e)+rf(i,n)+of(i,s)}class Yl extends An{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(t,s.x,r.x,o.x,a.x),Es(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class af extends An{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(t,s.x,r.x,o.x,a.x),Es(t,s.y,r.y,o.y,a.y),Es(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jl extends An{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cf extends An{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zl extends An{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(bs(t,s.x,r.x,o.x),bs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends An{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(bs(t,s.x,r.x,o.x),bs(t,s.y,r.y,o.y),bs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $l extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ac(a,c.x,l.x,h.x,u.x),Ac(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new it().fromArray(s))}return this}}var Pr=Object.freeze({__proto__:null,ArcCurve:Ju,CatmullRomCurve3:Fs,CubicBezierCurve:Yl,CubicBezierCurve3:af,EllipseCurve:Ua,LineCurve:jl,LineCurve3:cf,QuadraticBezierCurve:Zl,QuadraticBezierCurve3:Kl,SplineCurve:$l});class lf extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Pr[s.type]().fromJSON(s))}return this}}class Cc extends lf{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new jl(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Zl(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Yl(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new $l(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Ua(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ei extends Cc{constructor(t){super(t),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Cc().fromJSON(s))}return this}}function hf(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Jl(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=mf(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ds(r,o,e,a,c,l,0),o}function Jl(i,t,e,n,s){let r;if(s===Tf(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Rc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Rc(o/n|0,i[o],i[o+1],r);return r&&is(r,r.next)&&(Is(r),r=r.next),r}function vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(is(e,e.next)||we(e.prev,e,e.next)===0)){if(Is(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ds(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Mf(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?ff(i,n,s,r):uf(i)){t.push(c.i,i.i,l.i),Is(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=df(vi(i),t),Ds(i,t,e,n,s,r,2)):o===2&&pf(i,t,e,n,s,r):Ds(vi(i),t,e,n,s,r,1);break}}}function uf(i){const t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&xs(s,a,r,c,o,l,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ff(i,t,e,n){const s=i.prev,r=i,o=i.next;if(we(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),p=ha(d,g,t,e,n),x=ha(_,m,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=x;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&xs(a,h,c,u,l,f,M.x,M.y)&&we(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&xs(a,h,c,u,l,f,v.x,v.y)&&we(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&xs(a,h,c,u,l,f,M.x,M.y)&&we(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&xs(a,h,c,u,l,f,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function df(i,t){let e=i;do{const n=e.prev,s=e.next.next;!is(n,s)&&th(n,e,e.next,s)&&Ls(n,s)&&Ls(s,n)&&(t.push(n.i,e.i,s.i),Is(e),Is(e.next),e=i=s),e=e.next}while(e!==i);return vi(e)}function pf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bf(o,a)){let c=eh(o,a);o=vi(o,o.next),c=vi(c,c.next),Ds(o,t,e,n,s,r,0),Ds(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function mf(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Jl(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Sf(l))}s.sort(gf);for(let r=0;r<s.length;r++)e=_f(s[r],e);return e}function gf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function _f(i,t){const e=vf(i,t);if(!e)return t;const n=eh(e,i);return vi(n,n.next),vi(e,e.next)}function vf(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(is(i,e))return e;do{if(is(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ql(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Ls(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&xf(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function xf(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function Mf(i,t,e,n){let s=i;do s.z===0&&(s.z=ha(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yf(s)}function yf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ha(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Sf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ql(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function xs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ql(i,t,e,n,s,r,o,a)}function bf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ef(i,t)&&(Ls(i,t)&&Ls(t,i)&&wf(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||is(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function is(i,t){return i.x===t.x&&i.y===t.y}function th(i,t,e,n){const s=dr(we(i,t,e)),r=dr(we(i,t,n)),o=dr(we(e,n,i)),a=dr(we(e,n,t));return!!(s!==r&&o!==a||s===0&&fr(i,e,t)||r===0&&fr(i,n,t)||o===0&&fr(e,i,n)||a===0&&fr(e,t,n))}function fr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function dr(i){return i>0?1:i<0?-1:0}function Ef(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&th(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ls(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function wf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function eh(i,t){const e=ua(i.i,i.x,i.y),n=ua(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rc(i,t,e,n){const s=ua(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Is(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ua(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Af{static triangulate(t,e,n=2){return hf(t,e,n)}}class On{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return On.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Pc(t),Dc(n,t);let o=t.length;e.forEach(Pc);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Dc(n,e[c]);const a=Af.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Pc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Dc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class bi extends Ce{constructor(t=new ei([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Cf;let M,v=!1,T,w,C,R;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,T=p.computeFrenetFrames(h,!1),w=new P,C=new P,R=new P),f||(m=0,d=0,g=0,_=0);const y=a.extractPoints(l);let b=y.shape;const D=y.holes;if(!On.isClockWise(b)){b=b.reverse();for(let rt=0,J=D.length;rt<J;rt++){const K=D[rt];On.isClockWise(K)&&(D[rt]=K.reverse())}}function k(rt){const K=10000000000000001e-36;let $=rt[0];for(let gt=1;gt<=rt.length;gt++){const lt=gt%rt.length,_t=rt[lt],Wt=_t.x-$.x,Gt=_t.y-$.y,A=Wt*Wt+Gt*Gt,S=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs($.x),Math.abs($.y)),z=K*S*S;if(A<=z){rt.splice(lt,1),gt--;continue}$=_t}}k(b),D.forEach(k);const F=D.length,H=b;for(let rt=0;rt<F;rt++){const J=D[rt];b=b.concat(J)}function j(rt,J,K){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(J,K)}const Q=b.length;function q(rt,J,K){let $,gt,lt;const _t=rt.x-J.x,Wt=rt.y-J.y,Gt=K.x-rt.x,A=K.y-rt.y,S=_t*_t+Wt*Wt,z=_t*A-Wt*Gt;if(Math.abs(z)>Number.EPSILON){const Y=Math.sqrt(S),st=Math.sqrt(Gt*Gt+A*A),Z=J.x-Wt/Y,Rt=J.y+_t/Y,ut=K.x-A/st,Tt=K.y+Gt/st,bt=((ut-Z)*A-(Tt-Rt)*Gt)/(_t*A-Wt*Gt);$=Z+_t*bt-rt.x,gt=Rt+Wt*bt-rt.y;const N=$*$+gt*gt;if(N<=2)return new it($,gt);lt=Math.sqrt(N/2)}else{let Y=!1;_t>Number.EPSILON?Gt>Number.EPSILON&&(Y=!0):_t<-Number.EPSILON?Gt<-Number.EPSILON&&(Y=!0):Math.sign(Wt)===Math.sign(A)&&(Y=!0),Y?($=-Wt,gt=_t,lt=Math.sqrt(S)):($=_t,gt=Wt,lt=Math.sqrt(S/2))}return new it($/lt,gt/lt)}const pt=[];for(let rt=0,J=H.length,K=J-1,$=rt+1;rt<J;rt++,K++,$++)K===J&&(K=0),$===J&&($=0),pt[rt]=q(H[rt],H[K],H[$]);const xt=[];let Et,kt=pt.concat();for(let rt=0,J=F;rt<J;rt++){const K=D[rt];Et=[];for(let $=0,gt=K.length,lt=gt-1,_t=$+1;$<gt;$++,lt++,_t++)lt===gt&&(lt=0),_t===gt&&(_t=0),Et[$]=q(K[$],K[lt],K[_t]);xt.push(Et),kt=kt.concat(Et)}let ee;if(m===0)ee=On.triangulateShape(H,D);else{const rt=[],J=[];for(let K=0;K<m;K++){const $=K/m,gt=d*Math.cos($*Math.PI/2),lt=g*Math.sin($*Math.PI/2)+_;for(let _t=0,Wt=H.length;_t<Wt;_t++){const Gt=j(H[_t],pt[_t],lt);Lt(Gt.x,Gt.y,-gt),$===0&&rt.push(Gt)}for(let _t=0,Wt=F;_t<Wt;_t++){const Gt=D[_t];Et=xt[_t];const A=[];for(let S=0,z=Gt.length;S<z;S++){const Y=j(Gt[S],Et[S],lt);Lt(Y.x,Y.y,-gt),$===0&&A.push(Y)}$===0&&J.push(A)}}ee=On.triangulateShape(rt,J)}const le=ee.length,se=g+_;for(let rt=0;rt<Q;rt++){const J=f?j(b[rt],kt[rt],se):b[rt];v?(C.copy(T.normals[0]).multiplyScalar(J.x),w.copy(T.binormals[0]).multiplyScalar(J.y),R.copy(M[0]).add(C).add(w),Lt(R.x,R.y,R.z)):Lt(J.x,J.y,0)}for(let rt=1;rt<=h;rt++)for(let J=0;J<Q;J++){const K=f?j(b[J],kt[J],se):b[J];v?(C.copy(T.normals[rt]).multiplyScalar(K.x),w.copy(T.binormals[rt]).multiplyScalar(K.y),R.copy(M[rt]).add(C).add(w),Lt(R.x,R.y,R.z)):Lt(K.x,K.y,u/h*rt)}for(let rt=m-1;rt>=0;rt--){const J=rt/m,K=d*Math.cos(J*Math.PI/2),$=g*Math.sin(J*Math.PI/2)+_;for(let gt=0,lt=H.length;gt<lt;gt++){const _t=j(H[gt],pt[gt],$);Lt(_t.x,_t.y,u+K)}for(let gt=0,lt=D.length;gt<lt;gt++){const _t=D[gt];Et=xt[gt];for(let Wt=0,Gt=_t.length;Wt<Gt;Wt++){const A=j(_t[Wt],Et[Wt],$);v?Lt(A.x,A.y+M[h-1].y,M[h-1].x+K):Lt(A.x,A.y,u+K)}}}tt(),ot();function tt(){const rt=s.length/3;if(f){let J=0,K=Q*J;for(let $=0;$<le;$++){const gt=ee[$];St(gt[2]+K,gt[1]+K,gt[0]+K)}J=h+m*2,K=Q*J;for(let $=0;$<le;$++){const gt=ee[$];St(gt[0]+K,gt[1]+K,gt[2]+K)}}else{for(let J=0;J<le;J++){const K=ee[J];St(K[2],K[1],K[0])}for(let J=0;J<le;J++){const K=ee[J];St(K[0]+Q*h,K[1]+Q*h,K[2]+Q*h)}}n.addGroup(rt,s.length/3-rt,0)}function ot(){const rt=s.length/3;let J=0;wt(H,J),J+=H.length;for(let K=0,$=D.length;K<$;K++){const gt=D[K];wt(gt,J),J+=gt.length}n.addGroup(rt,s.length/3-rt,1)}function wt(rt,J){let K=rt.length;for(;--K>=0;){const $=K;let gt=K-1;gt<0&&(gt=rt.length-1);for(let lt=0,_t=h+m*2;lt<_t;lt++){const Wt=Q*lt,Gt=Q*(lt+1),A=J+$+Wt,S=J+gt+Wt,z=J+gt+Gt,Y=J+$+Gt;Kt(A,S,z,Y)}}}function Lt(rt,J,K){c.push(rt),c.push(J),c.push(K)}function St(rt,J,K){oe(rt),oe(J),oe(K);const $=s.length/3,gt=x.generateTopUV(n,s,$-3,$-2,$-1);L(gt[0]),L(gt[1]),L(gt[2])}function Kt(rt,J,K,$){oe(rt),oe(J),oe($),oe(J),oe(K),oe($);const gt=s.length/3,lt=x.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);L(lt[0]),L(lt[1]),L(lt[3]),L(lt[1]),L(lt[2]),L(lt[3])}function oe(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function L(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pr[s.type]().fromJSON(s)),new bi(n,t.options)}}const Cf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,c),new it(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new it(o,1-c),new it(l,1-u),new it(f,1-g),new it(_,1-p)]:[new it(a,1-c),new it(h,1-u),new it(d,1-g),new it(m,1-p)]}};function Rf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Bs extends Ir{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bs(t.radius,t.detail)}}class Ei extends Ce{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new P,f=new it,d=new P,g=new P,_=new P;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let x=0;x<=e;x++){const M=n+x*h*s,v=Math.sin(M),T=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*T,o.push(u.x,u.y,u.z),f.x=x/e,f.y=w/(t.length-1),a.push(f.x,f.y);const C=c[3*w+0]*v,R=c[3*w+1],y=c[3*w+0]*T;l.push(C,R,y)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const v=M+x*t.length,T=v,w=v+t.length,C=v+t.length+1,R=v+1;r.push(T,w,R),r.push(C,R,w)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.points,t.segments,t.phiStart,t.phiLength)}}class xi extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const x=p*f-o;for(let M=0;M<l;M++){const v=M*u-r;g.push(v,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const M=x+l*p,v=x+l*(p+1),T=x+1+l*(p+1),w=x+1+l*p;d.push(M,v,w),d.push(v,T,w)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Oa extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new P,g=new it;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const x=p+m,M=x,v=x+n+1,T=x+n+2,w=x+1;a.push(M,v,w),a.push(v,T,w)}}this.setIndex(a),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class zs extends Ce{constructor(t=new ei([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;On.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const x=g[m];On.isClockWise(x)===!0&&(g[m]=x.reverse())}const _=On.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const x=g[m];d=d.concat(x)}for(let m=0,p=d.length;m<p;m++){const x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,p=_.length;m<p;m++){const x=_[m],M=x[0]+u,v=x[1]+u,T=x[2]+u;n.push(M,v,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Pf(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new zs(n,t.curveSegments)}}function Pf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Qt extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new P,f=new P,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const w=T/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(w+v,1-M),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=h[p][x+1],v=h[p][x],T=h[p+1][x],w=h[p+1][x+1];(p!==0||o>0)&&d.push(M,v,w),(p!==n-1||c<Math.PI)&&d.push(v,T,w)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ne extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(_,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ks extends Ce{constructor(t=new Kl(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,c=new P,l=new it;let h=new P;const u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),x(),p()}function m(M){h=t.getPointAt(M/e,h);const v=o.normals[M],T=o.binormals[M];for(let w=0;w<=s;w++){const C=w/s*Math.PI*2,R=Math.sin(C),y=-Math.cos(C);c.x=y*v.x+R*T.x,c.y=y*v.y+R*T.y,c.z=y*v.z+R*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){const T=(s+1)*(M-1)+(v-1),w=(s+1)*M+(v-1),C=(s+1)*M+v,R=(s+1)*(M-1)+v;g.push(T,w,R),g.push(w,C,R)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)l.x=M/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ks(new Pr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Df extends Qn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new It(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class te extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ut extends te{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Lf extends Qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=_a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class If extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Uf extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Fa extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Nf extends Fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ho=new ge,Lc=new P,Ic=new P;class nh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ra,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Lc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lc),Ic.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ic),e.updateMatrixWorld(),ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ho,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Uc=new ge,_s=new P,uo=new P;class Of extends nh{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),uo.copy(n.position),uo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(uo),n.updateMatrixWorld(),s.makeTranslation(-_s.x,-_s.y,-_s.z),Uc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc,n.coordinateSystem,n.reversedDepth)}}class Ff extends Fa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Of}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ih extends Gl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Bf extends nh{constructor(){super(new ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pr extends Fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Bf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zf extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Nc=new ge;class kf{constructor(t,e,n=0,s=1/0){this.ray=new Lr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nc),this}intersectObject(t,e=!0,n=[]){return fa(t,this,n,e),n.sort(Oc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fa(t[s],this,n,e);return n.sort(Oc),n}}function Oc(i,t){return i.distance-t.distance}function fa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)fa(r[o],t,e,!0)}}class Fc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Gf extends Mi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Bc(i,t,e,n){const s=Vf(n);switch(e){case Pl:return i*t;case ya:return i*t/s.components*s.byteLength;case Sa:return i*t/s.components*s.byteLength;case Ll:return i*t*2/s.components*s.byteLength;case ba:return i*t*2/s.components*s.byteLength;case Dl:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case Ea:return i*t*4/s.components*s.byteLength;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Er:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:case Bo:return Math.max(i,16)*Math.max(t,8)/4;case No:case Fo:return Math.max(i,8)*Math.max(t,8)/2;case zo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ta:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ea:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case na:case ia:case sa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ra:case oa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vf(i){switch(i){case Tn:case Tl:return{byteLength:1,components:1};case ws:case Al:case Us:return{byteLength:2,components:1};case xa:case Ma:return{byteLength:2,components:4};case gi:case va:case En:return{byteLength:4,components:1};case Cl:case Rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ga);function sh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hf(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dd=`#define PI 3.141592653589793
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
} // validated`,pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,md=`vec3 transformedNormal = objectNormal;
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
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Md="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dd=`#ifdef USE_GRADIENTMAP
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
}`,Ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nd=`uniform bool receiveShadow;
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
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gd=`PhysicalMaterial material;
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
#endif`,Vd=`struct PhysicalMaterial {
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
}`,Hd=`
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
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qd=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cp=`float getShadowMask() {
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
}`,Rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,Jp=`#define DISTANCE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,y0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Wf,alphahash_pars_fragment:Xf,alphamap_fragment:qf,alphamap_pars_fragment:Yf,alphatest_fragment:jf,alphatest_pars_fragment:Zf,aomap_fragment:Kf,aomap_pars_fragment:$f,batching_pars_vertex:Jf,batching_vertex:Qf,begin_vertex:td,beginnormal_vertex:ed,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:rd,clipping_planes_pars_fragment:od,clipping_planes_pars_vertex:ad,clipping_planes_vertex:cd,color_fragment:ld,color_pars_fragment:hd,color_pars_vertex:ud,color_vertex:fd,common:dd,cube_uv_reflection_fragment:pd,defaultnormal_vertex:md,displacementmap_pars_vertex:gd,displacementmap_vertex:_d,emissivemap_fragment:vd,emissivemap_pars_fragment:xd,colorspace_fragment:Md,colorspace_pars_fragment:yd,envmap_fragment:Sd,envmap_common_pars_fragment:bd,envmap_pars_fragment:Ed,envmap_pars_vertex:wd,envmap_physical_pars_fragment:Od,envmap_vertex:Td,fog_vertex:Ad,fog_pars_vertex:Cd,fog_fragment:Rd,fog_pars_fragment:Pd,gradientmap_pars_fragment:Dd,lightmap_pars_fragment:Ld,lights_lambert_fragment:Id,lights_lambert_pars_fragment:Ud,lights_pars_begin:Nd,lights_toon_fragment:Fd,lights_toon_pars_fragment:Bd,lights_phong_fragment:zd,lights_phong_pars_fragment:kd,lights_physical_fragment:Gd,lights_physical_pars_fragment:Vd,lights_fragment_begin:Hd,lights_fragment_maps:Wd,lights_fragment_end:Xd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:jd,logdepthbuf_vertex:Zd,map_fragment:Kd,map_pars_fragment:$d,map_particle_fragment:Jd,map_particle_pars_fragment:Qd,metalnessmap_fragment:tp,metalnessmap_pars_fragment:ep,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:rp,morphtarget_vertex:op,normal_fragment_begin:ap,normal_fragment_maps:cp,normal_pars_fragment:lp,normal_pars_vertex:hp,normal_vertex:up,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:_p,packing:vp,premultiplied_alpha_fragment:xp,project_vertex:Mp,dithering_fragment:yp,dithering_pars_fragment:Sp,roughnessmap_fragment:bp,roughnessmap_pars_fragment:Ep,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Tp,shadowmap_vertex:Ap,shadowmask_pars_fragment:Cp,skinbase_vertex:Rp,skinning_pars_vertex:Pp,skinning_vertex:Dp,skinnormal_vertex:Lp,specularmap_fragment:Ip,specularmap_pars_fragment:Up,tonemapping_fragment:Np,tonemapping_pars_fragment:Op,transmission_fragment:Fp,transmission_pars_fragment:Bp,uv_pars_fragment:zp,uv_pars_vertex:kp,uv_vertex:Gp,worldpos_vertex:Vp,background_vert:Hp,background_frag:Wp,backgroundCube_vert:Xp,backgroundCube_frag:qp,cube_vert:Yp,cube_frag:jp,depth_vert:Zp,depth_frag:Kp,distanceRGBA_vert:$p,distanceRGBA_frag:Jp,equirect_vert:Qp,equirect_frag:t0,linedashed_vert:e0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:o0,meshmatcap_vert:a0,meshmatcap_frag:c0,meshnormal_vert:l0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:f0,meshphysical_vert:d0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:_0,points_frag:v0,shadow_vert:x0,shadow_frag:M0,sprite_vert:y0,sprite_frag:S0},Mt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Sn={basic:{uniforms:He([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:He([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:He([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:He([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:He([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:He([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:He([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:He([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:He([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:He([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:He([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:He([Mt.common,Mt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:He([Mt.lights,Mt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Sn.physical={uniforms:He([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const mr={r:0,b:0,g:0},ci=new ln,b0=new ge;function E0(i,t,e,n,s,r,o){const a=new It(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const T=g(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===Dr)?(h===void 0&&(h=new ve(new ti(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:ns(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ci.copy(v.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(ci)),h.material.toneMapped=ce.getTransfer(T.colorSpace)!==fe,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ve(new xi(2,2),new Kn({name:"BackgroundMaterial",uniforms:ns(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ce.getTransfer(T.colorSpace)!==fe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(mr,kl(i)),n.buffers.color.setClear(mr.r,mr.g,mr.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:m,dispose:x}}function w0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,D,U,k,F){let H=!1;const j=u(k,U,D);r!==j&&(r=j,l(r.object)),H=d(b,k,U,F),H&&g(b,k,U,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(b,D,U,k),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,U){const k=U.wireframe===!0;let F=n[b.id];F===void 0&&(F={},n[b.id]=F);let H=F[D.id];H===void 0&&(H={},F[D.id]=H);let j=H[k];return j===void 0&&(j=f(c()),H[k]=j),j}function f(b){const D=[],U=[],k=[];for(let F=0;F<e;F++)D[F]=0,U[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:k,object:b,attributes:{},index:null}}function d(b,D,U,k){const F=r.attributes,H=D.attributes;let j=0;const Q=U.getAttributes();for(const q in Q)if(Q[q].location>=0){const xt=F[q];let Et=H[q];if(Et===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(Et=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(Et=b.instanceColor)),xt===void 0||xt.attribute!==Et||Et&&xt.data!==Et.data)return!0;j++}return r.attributesNum!==j||r.index!==k}function g(b,D,U,k){const F={},H=D.attributes;let j=0;const Q=U.getAttributes();for(const q in Q)if(Q[q].location>=0){let xt=H[q];xt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor));const Et={};Et.attribute=xt,xt&&xt.data&&(Et.data=xt.data),F[q]=Et,j++}r.attributes=F,r.attributesNum=j,r.index=k}function _(){const b=r.newAttributes;for(let D=0,U=b.length;D<U;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){const U=r.newAttributes,k=r.enabledAttributes,F=r.attributeDivisors;U[b]=1,k[b]===0&&(i.enableVertexAttribArray(b),k[b]=1),F[b]!==D&&(i.vertexAttribDivisor(b,D),F[b]=D)}function x(){const b=r.newAttributes,D=r.enabledAttributes;for(let U=0,k=D.length;U<k;U++)D[U]!==b[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function M(b,D,U,k,F,H,j){j===!0?i.vertexAttribIPointer(b,D,U,F,H):i.vertexAttribPointer(b,D,U,k,F,H)}function v(b,D,U,k){_();const F=k.attributes,H=U.getAttributes(),j=D.defaultAttributeValues;for(const Q in H){const q=H[Q];if(q.location>=0){let pt=F[Q];if(pt===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor)),pt!==void 0){const xt=pt.normalized,Et=pt.itemSize,kt=t.get(pt);if(kt===void 0)continue;const ee=kt.buffer,le=kt.type,se=kt.bytesPerElement,tt=le===i.INT||le===i.UNSIGNED_INT||pt.gpuType===va;if(pt.isInterleavedBufferAttribute){const ot=pt.data,wt=ot.stride,Lt=pt.offset;if(ot.isInstancedInterleavedBuffer){for(let St=0;St<q.locationSize;St++)p(q.location+St,ot.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let St=0;St<q.locationSize;St++)m(q.location+St);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let St=0;St<q.locationSize;St++)M(q.location+St,Et/q.locationSize,le,xt,wt*se,(Lt+Et/q.locationSize*St)*se,tt)}else{if(pt.isInstancedBufferAttribute){for(let ot=0;ot<q.locationSize;ot++)p(q.location+ot,pt.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let ot=0;ot<q.locationSize;ot++)m(q.location+ot);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ot=0;ot<q.locationSize;ot++)M(q.location+ot,Et/q.locationSize,le,xt,Et*se,Et/q.locationSize*ot*se,tt)}}else if(j!==void 0){const xt=j[Q];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(q.location,xt);break;case 3:i.vertexAttrib3fv(q.location,xt);break;case 4:i.vertexAttrib4fv(q.location,xt);break;default:i.vertexAttrib1fv(q.location,xt)}}}}x()}function T(){R();for(const b in n){const D=n[b];for(const U in D){const k=D[U];for(const F in k)h(k[F].object),delete k[F];delete D[U]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const U in D){const k=D[U];for(const F in k)h(k[F].object),delete k[F];delete D[U]}delete n[b.id]}function C(b){for(const D in n){const U=n[D];if(U[b.id]===void 0)continue;const k=U[b.id];for(const F in k)h(k[F].object),delete k[F];delete U[b.id]}}function R(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function T0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function A0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==xn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Tn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==En&&!R)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function C0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Yn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const x=r?0:n,M=x*4;let v=p.clippingState||null;c.value=v,v=h(g,f,M,d);for(let T=0;T!==M;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function R0(i){let t=new WeakMap;function e(o,a){return a===Lo?o.mapping=Qi:a===Io&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Lo||a===Io)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Wu(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const qi=4,zc=[.125,.215,.35,.446,.526,.582],fi=20,fo=new ih,kc=new It;let po=null,mo=0,go=0,_o=!1;const hi=(1+Math.sqrt(5))/2,ki=1/hi,Gc=[new P(-hi,ki,0),new P(hi,ki,0),new P(-ki,0,hi),new P(ki,0,hi),new P(0,hi,-ki),new P(0,hi,ki),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],P0=new P;class da{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=P0}=r;po=this._renderer.getRenderTarget(),mo=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(po,mo,go),this._renderer.xr.enabled=_o,t.scissorTest=!1,gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),po=this._renderer.getRenderTarget(),mo=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Us,format:xn,colorSpace:es,depthBuffer:!1},s=Vc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D0(r)),this._blurMaterial=L0(r,t,e)}return s}_compileMaterial(t){const e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,fo)}_sceneToCubeUV(t,e,n,s,r){const c=new rn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(kc),u.toneMapping=Zn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Ns({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),m=new ve(new ti,_);let p=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,p=!0):(_.color.copy(kc),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const T=this._cubeSize;gr(s,v*T,M>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;gr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,fo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gc[(s-r-1)%Gc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ve(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*fi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):fi;m>fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fi}`);const p=[];let x=0;for(let C=0;C<fi;++C){const R=C/_,y=Math.exp(-R*R/2);p.push(y),C===0?x+=y:C<m&&(x+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const v=this._sizeLods[s],T=3*v*(s>M-qi?s-M+qi:0),w=4*(this._cubeSize-v);gr(e,T,w,3*v,2*v),c.setRenderTarget(e),c.render(u,fo)}}function D0(i){const t=[],e=[],n=[];let s=i;const r=i-qi+1+zc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-qi?c=zc[o-i+qi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let w=0;w<d;w++){const C=w%3*2/3-1,R=w>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];x.set(y,_*g*w),M.set(f,m*g*w);const b=[w,w,w,w,w,w];v.set(b,p*g*w)}const T=new Ce;T.setAttribute("position",new an(x,_)),T.setAttribute("uv",new an(M,m)),T.setAttribute("faceIndex",new an(v,p)),t.push(T),s>qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vc(i,t,e){const n=new _i(i,t,e);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function L0(i,t,e){const n=new Float32Array(fi),s=new P(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Hc(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Wc(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Ba(){return`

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
	`}function I0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Lo||c===Io,h=c===Qi||c===ts;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new da(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new da(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function U0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function N0(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let M=0,v=x.length;M<v;M+=3){const T=x[M+0],w=x[M+1],C=x[M+2];f.push(T,w,w,C,C,T)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const T=M+0,w=M+1,C=M+2;f.push(T,w,w,C,C,T)}}else return;const m=new(Nl(f)?zl:Bl)(f,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function O0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*_[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function F0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function B0(i,t,e){const n=new WeakMap,s=new me;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let T=a.attributes.position.count*v,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*w*4*u),R=new Ol(C,T,w,u);R.type=En,R.needsUpdate=!0;const y=v*4;for(let D=0;D<u;D++){const U=p[D],k=x[D],F=M[D],H=T*w*4*D;for(let j=0;j<U.count;j++){const Q=j*y;g===!0&&(s.fromBufferAttribute(U,j),C[H+Q+0]=s.x,C[H+Q+1]=s.y,C[H+Q+2]=s.z,C[H+Q+3]=0),_===!0&&(s.fromBufferAttribute(k,j),C[H+Q+4]=s.x,C[H+Q+5]=s.y,C[H+Q+6]=s.z,C[H+Q+7]=0),m===!0&&(s.fromBufferAttribute(F,j),C[H+Q+8]=s.x,C[H+Q+9]=s.y,C[H+Q+10]=s.z,C[H+Q+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new it(T,w)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function z0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const rh=new ke,Xc=new Xl(1,1),oh=new Ol,ah=new Au,ch=new Vl,qc=[],Yc=[],jc=new Float32Array(16),Zc=new Float32Array(9),Kc=new Float32Array(4);function os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=qc[s];if(r===void 0&&(r=new Float32Array(s),qc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ur(i,t){let e=Yc[t];e===void 0&&(e=new Int32Array(t),Yc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function H0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function W0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Kc.set(n),i.uniformMatrix2fv(this.addr,!1,Kc),Ie(e,n)}}function X0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Zc.set(n),i.uniformMatrix3fv(this.addr,!1,Zc),Ie(e,n)}}function q0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;jc.set(n),i.uniformMatrix4fv(this.addr,!1,jc),Ie(e,n)}}function Y0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function K0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function $0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function Q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function em(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xc.compareFunction=Il,r=Xc):r=rh,e.setTexture2D(t||r,s)}function nm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ah,s)}function im(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ch,s)}function sm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||oh,s)}function rm(i){switch(i){case 5126:return k0;case 35664:return G0;case 35665:return V0;case 35666:return H0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return j0;case 35668:case 35672:return Z0;case 35669:case 35673:return K0;case 5125:return $0;case 36294:return J0;case 36295:return Q0;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}function om(i,t){i.uniform1fv(this.addr,t)}function am(i,t){const e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function cm(i,t){const e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function lm(i,t){const e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function hm(i,t){const e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function um(i,t){const e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fm(i,t){const e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dm(i,t){i.uniform1iv(this.addr,t)}function pm(i,t){i.uniform2iv(this.addr,t)}function mm(i,t){i.uniform3iv(this.addr,t)}function gm(i,t){i.uniform4iv(this.addr,t)}function _m(i,t){i.uniform1uiv(this.addr,t)}function vm(i,t){i.uniform2uiv(this.addr,t)}function xm(i,t){i.uniform3uiv(this.addr,t)}function Mm(i,t){i.uniform4uiv(this.addr,t)}function ym(i,t,e){const n=this.cache,s=t.length,r=Ur(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||rh,r[o])}function Sm(i,t,e){const n=this.cache,s=t.length,r=Ur(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ah,r[o])}function bm(i,t,e){const n=this.cache,s=t.length,r=Ur(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ch,r[o])}function Em(i,t,e){const n=this.cache,s=t.length,r=Ur(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||oh,r[o])}function wm(i){switch(i){case 5126:return om;case 35664:return am;case 35665:return cm;case 35666:return lm;case 35674:return hm;case 35675:return um;case 35676:return fm;case 5124:case 35670:return dm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return vm;case 36295:return xm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Em}}class Tm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rm(e.type)}}class Am{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wm(e.type)}}class Cm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const vo=/(\w+)(\])?(\[|\.)?/g;function $c(i,t){i.seq.push(t),i.map[t.id]=t}function Rm(i,t,e){const n=i.name,s=n.length;for(vo.lastIndex=0;;){const r=vo.exec(n),o=vo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){$c(e,l===void 0?new Tm(a,i,t):new Am(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Cm(a),$c(e,u)),e=u}}}class Tr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Rm(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Jc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Pm=37297;let Dm=0;function Lm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Qc=new $t;function Im(i){ce._getMatrix(Qc,ce.workingColorSpace,i);const t=`mat3( ${Qc.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Ar:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Lm(i.getShaderSource(t),a)}else return r}function Um(i,t){const e=Im(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Nm(i,t){let e;switch(t){case Gh:e="Linear";break;case Vh:e="Reinhard";break;case Hh:e="Cineon";break;case El:e="ACESFilmic";break;case Xh:e="AgX";break;case qh:e="Neutral";break;case Wh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _r=new P;function Om(){ce.getLuminanceCoefficients(_r);const i=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function Bm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ms(i){return i!==""}function el(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const km=/^[ \t]*#include +<([\w\d./]+)>/gm;function pa(i){return i.replace(km,Vm)}const Gm=new Map;function Vm(i,t){let e=Jt[t];if(e===void 0){const n=Gm.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pa(e)}const Hm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function il(i){return i.replace(Hm,Wm)}function Wm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Xm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function qm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Dr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ym(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ts&&(t="ENVMAP_MODE_REFRACTION"),t}function jm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _a:t="ENVMAP_BLENDING_MULTIPLY";break;case zh:t="ENVMAP_BLENDING_MIX";break;case kh:t="ENVMAP_BLENDING_ADD";break}return t}function Zm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Km(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Xm(e),l=qm(e),h=Ym(e),u=jm(e),f=Zm(e),d=Fm(e),g=Bm(r),_=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),p.length>0&&(p+=`
`)):(m=[sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),p=[sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Nm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Um("linearToOutputTexel",e.outputColorSpace),Om(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ms).join(`
`)),o=pa(o),o=el(o,e),o=nl(o,e),a=pa(a),a=el(a,e),a=nl(a,e),o=il(o),a=il(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+m+o,v=x+p+a,T=Jc(s,s.VERTEX_SHADER,M),w=Jc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,T),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(D){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(T)||"",F=s.getShaderInfoLog(w)||"",H=U.trim(),j=k.trim(),Q=F.trim();let q=!0,pt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,w);else{const xt=tl(s,T,"vertex"),Et=tl(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+xt+`
`+Et)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(j===""||Q==="")&&(pt=!1);pt&&(D.diagnostics={runnable:q,programLog:H,vertexShader:{log:j,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(T),s.deleteShader(w),R=new Tr(s,_),y=zm(s,_)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Pm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let $m=0;class Jm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Qm(t),e.set(t,n)),n}}class Qm{constructor(t){this.id=$m++,this.code=t,this.usedTimes=0}}function tg(i,t,e,n,s,r,o){const a=new Ca,c=new Jm,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,b,D,U,k){const F=U.fog,H=k.geometry,j=y.isMeshStandardMaterial?U.environment:null,Q=(y.isMeshStandardMaterial?e:t).get(y.envMap||j),q=Q&&Q.mapping===Dr?Q.image.height:null,pt=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const xt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Et=xt!==void 0?xt.length:0;let kt=0;H.morphAttributes.position!==void 0&&(kt=1),H.morphAttributes.normal!==void 0&&(kt=2),H.morphAttributes.color!==void 0&&(kt=3);let ee,le,se,tt;if(pt){const he=Sn[pt];ee=he.vertexShader,le=he.fragmentShader}else ee=y.vertexShader,le=y.fragmentShader,c.update(y),se=c.getVertexShaderID(y),tt=c.getFragmentShaderID(y);const ot=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Lt=k.isInstancedMesh===!0,St=k.isBatchedMesh===!0,Kt=!!y.map,oe=!!y.matcap,L=!!Q,rt=!!y.aoMap,J=!!y.lightMap,K=!!y.bumpMap,$=!!y.normalMap,gt=!!y.displacementMap,lt=!!y.emissiveMap,_t=!!y.metalnessMap,Wt=!!y.roughnessMap,Gt=y.anisotropy>0,A=y.clearcoat>0,S=y.dispersion>0,z=y.iridescence>0,Y=y.sheen>0,st=y.transmission>0,Z=Gt&&!!y.anisotropyMap,Rt=A&&!!y.clearcoatMap,ut=A&&!!y.clearcoatNormalMap,Tt=A&&!!y.clearcoatRoughnessMap,bt=z&&!!y.iridescenceMap,N=z&&!!y.iridescenceThicknessMap,G=Y&&!!y.sheenColorMap,at=Y&&!!y.sheenRoughnessMap,ct=!!y.specularMap,et=!!y.specularColorMap,zt=!!y.specularIntensityMap,I=st&&!!y.transmissionMap,dt=st&&!!y.thicknessMap,vt=!!y.gradientMap,Ct=!!y.alphaMap,ht=y.alphaTest>0,nt=!!y.alphaHash,Dt=!!y.extensions;let qt=Zn;y.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(qt=i.toneMapping);const xe={shaderID:pt,shaderType:y.type,shaderName:y.name,vertexShader:ee,fragmentShader:le,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:St,batchingColor:St&&k._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&k.instanceColor!==null,instancingMorph:Lt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:es,alphaToCoverage:!!y.alphaToCoverage,map:Kt,matcap:oe,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:q,aoMap:rt,lightMap:J,bumpMap:K,normalMap:$,displacementMap:f&&gt,emissiveMap:lt,normalMapObjectSpace:$&&y.normalMapType===Kh,normalMapTangentSpace:$&&y.normalMapType===wa,metalnessMap:_t,roughnessMap:Wt,anisotropy:Gt,anisotropyMap:Z,clearcoat:A,clearcoatMap:Rt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Tt,dispersion:S,iridescence:z,iridescenceMap:bt,iridescenceThicknessMap:N,sheen:Y,sheenColorMap:G,sheenRoughnessMap:at,specularMap:ct,specularColorMap:et,specularIntensityMap:zt,transmission:st,transmissionMap:I,thicknessMap:dt,gradientMap:vt,opaque:y.transparent===!1&&y.blending===ji&&y.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ht,alphaHash:nt,combine:y.combine,mapUv:Kt&&_(y.map.channel),aoMapUv:rt&&_(y.aoMap.channel),lightMapUv:J&&_(y.lightMap.channel),bumpMapUv:K&&_(y.bumpMap.channel),normalMapUv:$&&_(y.normalMap.channel),displacementMapUv:gt&&_(y.displacementMap.channel),emissiveMapUv:lt&&_(y.emissiveMap.channel),metalnessMapUv:_t&&_(y.metalnessMap.channel),roughnessMapUv:Wt&&_(y.roughnessMap.channel),anisotropyMapUv:Z&&_(y.anisotropyMap.channel),clearcoatMapUv:Rt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ut&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:N&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:G&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:at&&_(y.sheenRoughnessMap.channel),specularMapUv:ct&&_(y.specularMap.channel),specularColorMapUv:et&&_(y.specularColorMap.channel),specularIntensityMapUv:zt&&_(y.specularIntensityMap.channel),transmissionMapUv:I&&_(y.transmissionMap.channel),thicknessMapUv:dt&&_(y.thicknessMap.channel),alphaMapUv:Ct&&_(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&($||Gt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(Kt||Ct),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:k.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:kt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:Kt&&y.map.isVideoTexture===!0&&ce.getTransfer(y.map.colorSpace)===fe,decodeVideoTextureEmissive:lt&&y.emissiveMap.isVideoTexture===!0&&ce.getTransfer(y.emissiveMap.colorSpace)===fe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===$e,flipSided:y.side===ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Dt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&y.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function p(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)b.push(D),b.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(x(b,y),M(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function x(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function M(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const b=g[y.type];let D;if(b){const U=Sn[b];D=ku.clone(U.uniforms)}else D=y.uniforms;return D}function T(y,b){let D;for(let U=0,k=h.length;U<k;U++){const F=h[U];if(F.cacheKey===b){D=F,++D.usedTimes;break}}return D===void 0&&(D=new Km(i,b,y,r),h.push(D)),D}function w(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:R}}function eg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ol(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||ng),n.length>1&&n.sort(f||rl),s.length>1&&s.sort(f||rl)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ig(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ol,i.set(n,[o])):s>=r.length?(o=new ol,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new It};break;case"SpotLight":e={position:new P,direction:new P,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function rg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let og=0;function ag(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cg(i){const t=new sg,e=rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,r=new ge,o=new ge;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,x=0,M=0,v=0,T=0,w=0,C=0;l.sort(ag);for(let y=0,b=l.length;y<b;y++){const D=l[y],U=D.color,k=D.intensity,F=D.distance,H=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=U.r*k,u+=U.g*k,f+=U.b*k;else if(D.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(D.sh.coefficients[j],k);C++}else if(D.isDirectionalLight){const j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Q=D.shadow,q=e.get(D);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=D.shadow.matrix,x++}n.directional[d]=j,d++}else if(D.isSpotLight){const j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(U).multiplyScalar(k),j.distance=F,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[_]=j;const Q=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,Q.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[_]=Q.matrix,D.castShadow){const q=e.get(D);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=H,v++}_++}else if(D.isRectAreaLight){const j=t.get(D);j.color.copy(U).multiplyScalar(k),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=j,m++}else if(D.isPointLight){const j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){const Q=D.shadow,q=e.get(D);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,q.shadowCameraNear=Q.camera.near,q.shadowCameraFar=Q.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=j,g++}else if(D.isHemisphereLight){const j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(k),j.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[p]=j,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,R.directionalLength=d,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=C,n.version=og++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const M=l[p];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function al(i){const t=new cg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function lg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new al(i),t.set(s,[a])):r>=o.length?(a=new al(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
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
}`;function fg(i,t,e){let n=new Ra;const s=new it,r=new it,o=new me,a=new If({depthPacking:Zh}),c=new Uf,l={},h=e.maxTextureSize,u={[zn]:ze,[ze]:zn,[$e]:$e},f=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:hg,fragmentShader:ug}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ve(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl;let p=this.type;this.render=function(w,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(jn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const k=p!==Un&&this.type===Un,F=p===Un&&this.type!==Un;for(let H=0,j=w.length;H<j;H++){const Q=w[H],q=Q.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const pt=q.getFrameExtents();if(s.multiply(pt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,q.mapSize.y=r.y)),q.map===null||k===!0||F===!0){const Et=this.type!==Un?{minFilter:on,magFilter:on}:{};q.map!==null&&q.map.dispose(),q.map=new _i(s.x,s.y,Et),q.map.texture.name=Q.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const xt=q.getViewportCount();for(let Et=0;Et<xt;Et++){const kt=q.getViewport(Et);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),U.viewport(o),q.updateMatrices(Q,Et),n=q.getFrustum(),v(C,R,q.camera,Q,this.type)}q.isPointLightShadow!==!0&&this.type===Un&&x(q,R),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,D)};function x(w,C){const R=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _i(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,R,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,R,d,_,null)}function M(w,C,R,y){let b=null;const D=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)b=D;else if(b=R.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const U=b.uuid,k=C.uuid;let F=l[U];F===void 0&&(F={},l[U]=F);let H=F[k];H===void 0&&(H=b.clone(),F[k]=H,C.addEventListener("dispose",T)),b=H}if(b.visible=C.visible,b.wireframe=C.wireframe,y===Un?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=i.properties.get(b);U.light=R}return b}function v(w,C,R,y,b){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Un)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const k=t.update(w),F=w.material;if(Array.isArray(F)){const H=k.groups;for(let j=0,Q=H.length;j<Q;j++){const q=H[j],pt=F[q.materialIndex];if(pt&&pt.visible){const xt=M(w,pt,y,b);w.onBeforeShadow(i,w,C,R,k,xt,q),i.renderBufferDirect(R,null,k,xt,w,q),w.onAfterShadow(i,w,C,R,k,xt,q)}}}else if(F.visible){const H=M(w,F,y,b);w.onBeforeShadow(i,w,C,R,k,H,null),i.renderBufferDirect(R,null,k,H,w,null),w.onAfterShadow(i,w,C,R,k,H,null)}}const U=w.children;for(let k=0,F=U.length;k<F;k++)v(U[k],C,R,y,b)}function T(w){w.target.removeEventListener("dispose",T);for(const R in l){const y=l[R],b=w.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const dg={[wo]:To,[Ao]:Po,[Co]:Do,[Ji]:Ro,[To]:wo,[Po]:Ao,[Do]:Co,[Ro]:Ji};function pg(i,t){function e(){let I=!1;const dt=new me;let vt=null;const Ct=new me(0,0,0,0);return{setMask:function(ht){vt!==ht&&!I&&(i.colorMask(ht,ht,ht,ht),vt=ht)},setLocked:function(ht){I=ht},setClear:function(ht,nt,Dt,qt,xe){xe===!0&&(ht*=qt,nt*=qt,Dt*=qt),dt.set(ht,nt,Dt,qt),Ct.equals(dt)===!1&&(i.clearColor(ht,nt,Dt,qt),Ct.copy(dt))},reset:function(){I=!1,vt=null,Ct.set(-1,0,0,0)}}}function n(){let I=!1,dt=!1,vt=null,Ct=null,ht=null;return{setReversed:function(nt){if(dt!==nt){const Dt=t.get("EXT_clip_control");nt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),dt=nt;const qt=ht;ht=null,this.setClear(qt)}},getReversed:function(){return dt},setTest:function(nt){nt?ot(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(nt){vt!==nt&&!I&&(i.depthMask(nt),vt=nt)},setFunc:function(nt){if(dt&&(nt=dg[nt]),Ct!==nt){switch(nt){case wo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=nt}},setLocked:function(nt){I=nt},setClear:function(nt){ht!==nt&&(dt&&(nt=1-nt),i.clearDepth(nt),ht=nt)},reset:function(){I=!1,vt=null,Ct=null,ht=null,dt=!1}}}function s(){let I=!1,dt=null,vt=null,Ct=null,ht=null,nt=null,Dt=null,qt=null,xe=null;return{setTest:function(he){I||(he?ot(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(he){dt!==he&&!I&&(i.stencilMask(he),dt=he)},setFunc:function(he,Cn,yn){(vt!==he||Ct!==Cn||ht!==yn)&&(i.stencilFunc(he,Cn,yn),vt=he,Ct=Cn,ht=yn)},setOp:function(he,Cn,yn){(nt!==he||Dt!==Cn||qt!==yn)&&(i.stencilOp(he,Cn,yn),nt=he,Dt=Cn,qt=yn)},setLocked:function(he){I=he},setClear:function(he){xe!==he&&(i.clearStencil(he),xe=he)},reset:function(){I=!1,dt=null,vt=null,Ct=null,ht=null,nt=null,Dt=null,qt=null,xe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,M=null,v=null,T=null,w=null,C=new It(0,0,0),R=0,y=!1,b=null,D=null,U=null,k=null,F=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,Q=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=Q>=2);let pt=null,xt={};const Et=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),ee=new me().fromArray(Et),le=new me().fromArray(kt);function se(I,dt,vt,Ct){const ht=new Uint8Array(4),nt=i.createTexture();i.bindTexture(I,nt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<vt;Dt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(dt+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return nt}const tt={};tt[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Ji),K(!1),$(Ja),ot(i.CULL_FACE),rt(jn);function ot(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function wt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Lt(I,dt){return u[I]!==dt?(i.bindFramebuffer(I,dt),u[I]=dt,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function St(I,dt){let vt=d,Ct=!1;if(I){vt=f.get(dt),vt===void 0&&(vt=[],f.set(dt,vt));const ht=I.textures;if(vt.length!==ht.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,Dt=ht.length;nt<Dt;nt++)vt[nt]=i.COLOR_ATTACHMENT0+nt;vt.length=ht.length,Ct=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(vt)}function Kt(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const oe={[ui]:i.FUNC_ADD,[Sh]:i.FUNC_SUBTRACT,[bh]:i.FUNC_REVERSE_SUBTRACT};oe[Eh]=i.MIN,oe[wh]=i.MAX;const L={[Th]:i.ZERO,[Ah]:i.ONE,[Ch]:i.SRC_COLOR,[bo]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Lh]:i.DST_COLOR,[Ph]:i.DST_ALPHA,[Rh]:i.ONE_MINUS_SRC_COLOR,[Eo]:i.ONE_MINUS_SRC_ALPHA,[Ih]:i.ONE_MINUS_DST_COLOR,[Dh]:i.ONE_MINUS_DST_ALPHA,[Nh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Fh]:i.CONSTANT_ALPHA,[Bh]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(I,dt,vt,Ct,ht,nt,Dt,qt,xe,he){if(I===jn){_===!0&&(wt(i.BLEND),_=!1);return}if(_===!1&&(ot(i.BLEND),_=!0),I!==yh){if(I!==m||he!==y){if((p!==ui||v!==ui)&&(i.blendEquation(i.FUNC_ADD),p=ui,v=ui),he)switch(I){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case So:i.blendFunc(i.ONE,i.ONE);break;case Qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case So:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,M=null,T=null,w=null,C.set(0,0,0),R=0,m=I,y=he}return}ht=ht||dt,nt=nt||vt,Dt=Dt||Ct,(dt!==p||ht!==v)&&(i.blendEquationSeparate(oe[dt],oe[ht]),p=dt,v=ht),(vt!==x||Ct!==M||nt!==T||Dt!==w)&&(i.blendFuncSeparate(L[vt],L[Ct],L[nt],L[Dt]),x=vt,M=Ct,T=nt,w=Dt),(qt.equals(C)===!1||xe!==R)&&(i.blendColor(qt.r,qt.g,qt.b,xe),C.copy(qt),R=xe),m=I,y=!1}function J(I,dt){I.side===$e?wt(i.CULL_FACE):ot(i.CULL_FACE);let vt=I.side===ze;dt&&(vt=!vt),K(vt),I.blending===ji&&I.transparent===!1?rt(jn):rt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const Ct=I.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),lt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(I){b!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),b=I)}function $(I){I!==xh?(ot(i.CULL_FACE),I!==D&&(I===Ja?i.cullFace(i.BACK):I===Mh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),D=I}function gt(I){I!==U&&(j&&i.lineWidth(I),U=I)}function lt(I,dt,vt){I?(ot(i.POLYGON_OFFSET_FILL),(k!==dt||F!==vt)&&(i.polygonOffset(dt,vt),k=dt,F=vt)):wt(i.POLYGON_OFFSET_FILL)}function _t(I){I?ot(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function Wt(I){I===void 0&&(I=i.TEXTURE0+H-1),pt!==I&&(i.activeTexture(I),pt=I)}function Gt(I,dt,vt){vt===void 0&&(pt===null?vt=i.TEXTURE0+H-1:vt=pt);let Ct=xt[vt];Ct===void 0&&(Ct={type:void 0,texture:void 0},xt[vt]=Ct),(Ct.type!==I||Ct.texture!==dt)&&(pt!==vt&&(i.activeTexture(vt),pt=vt),i.bindTexture(I,dt||tt[I]),Ct.type=I,Ct.texture=dt)}function A(){const I=xt[pt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function st(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function N(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(I){ee.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ee.copy(I))}function at(I){le.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),le.copy(I))}function ct(I,dt){let vt=l.get(dt);vt===void 0&&(vt=new WeakMap,l.set(dt,vt));let Ct=vt.get(I);Ct===void 0&&(Ct=i.getUniformBlockIndex(dt,I.name),vt.set(I,Ct))}function et(I,dt){const Ct=l.get(dt).get(I);c.get(dt)!==Ct&&(i.uniformBlockBinding(dt,Ct,I.__bindingPointIndex),c.set(dt,Ct))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pt=null,xt={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,x=null,M=null,v=null,T=null,w=null,C=new It(0,0,0),R=0,y=!1,b=null,D=null,U=null,k=null,F=null,ee.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:wt,bindFramebuffer:Lt,drawBuffers:St,useProgram:Kt,setBlending:rt,setMaterial:J,setFlipSided:K,setCullFace:$,setLineWidth:gt,setPolygonOffset:lt,setScissorTest:_t,activeTexture:Wt,bindTexture:Gt,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:z,texImage2D:bt,texImage3D:N,updateUBOMapping:ct,uniformBlockBinding:et,texStorage2D:ut,texStorage3D:Tt,texSubImage2D:Y,texSubImage3D:st,compressedTexSubImage2D:Z,compressedTexSubImage3D:Rt,scissor:G,viewport:at,reset:zt}}function mg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return d?new OffscreenCanvas(A,S):Rr("canvas")}function _(A,S,z){let Y=1;const st=Gt(A);if((st.width>z||st.height>z)&&(Y=z/Math.max(st.width,st.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Z=Math.floor(Y*st.width),Rt=Math.floor(Y*st.height);u===void 0&&(u=g(Z,Rt));const ut=S?g(Z,Rt):u;return ut.width=Z,ut.height=Rt,ut.getContext("2d").drawImage(A,0,0,Z,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Z+"x"+Rt+")."),ut}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,S,z,Y,st=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=S;if(S===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){const Rt=st?Ar:ce.getTransfer(Y);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=Rt===fe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(A,S){let z;return A?S===null||S===gi||S===Ts?z=i.DEPTH24_STENCIL8:S===En?z=i.DEPTH32F_STENCIL8:S===ws&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gi||S===Ts?z=i.DEPTH_COMPONENT24:S===En?z=i.DEPTH_COMPONENT32F:S===ws&&(z=i.DEPTH_COMPONENT16),z}function T(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==on&&A.minFilter!==bn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function w(A){const S=A.target;S.removeEventListener("dispose",w),R(S),S.isVideoTexture&&h.delete(S)}function C(A){const S=A.target;S.removeEventListener("dispose",C),b(S)}function R(A){const S=n.get(A);if(S.__webglInit===void 0)return;const z=A.source,Y=f.get(z);if(Y){const st=Y[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&y(A),Object.keys(Y).length===0&&f.delete(z)}n.remove(A)}function y(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const z=A.source,Y=f.get(z);delete Y[S.__cacheKey],o.memory.textures--}function b(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let st=0;st<S.__webglFramebuffer[Y].length;st++)i.deleteFramebuffer(S.__webglFramebuffer[Y][st]);else i.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[Y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=A.textures;for(let Y=0,st=z.length;Y<st;Y++){const Z=n.get(z[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(z[Y])}n.remove(A)}let D=0;function U(){D=0}function k(){const A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function F(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function H(A,S){const z=n.get(A);if(A.isVideoTexture&&_t(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(z,A,S);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function j(A,S){const z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){tt(z,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function Q(A,S){const z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){tt(z,A,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function q(A,S){const z=n.get(A);if(A.version>0&&z.__version!==A.version){ot(z,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}const pt={[Zi]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},xt={[on]:i.NEAREST,[Yh]:i.NEAREST_MIPMAP_NEAREST,[Ws]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Br]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Et={[$h]:i.NEVER,[iu]:i.ALWAYS,[Jh]:i.LESS,[Il]:i.LEQUAL,[Qh]:i.EQUAL,[nu]:i.GEQUAL,[tu]:i.GREATER,[eu]:i.NOTEQUAL};function kt(A,S){if(S.type===En&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===bn||S.magFilter===Br||S.magFilter===Ws||S.magFilter===pi||S.minFilter===bn||S.minFilter===Br||S.minFilter===Ws||S.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,pt[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,pt[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,pt[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,xt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,xt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===on||S.minFilter!==Ws&&S.minFilter!==pi||S.type===En&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ee(A,S){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",w));const Y=S.source;let st=f.get(Y);st===void 0&&(st={},f.set(Y,st));const Z=F(S);if(Z!==A.__cacheKey){st[Z]===void 0&&(st[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),st[Z].usedTimes++;const Rt=st[A.__cacheKey];Rt!==void 0&&(st[A.__cacheKey].usedTimes--,Rt.usedTimes===0&&y(S)),A.__cacheKey=Z,A.__webglTexture=st[Z].texture}return z}function le(A,S,z){return Math.floor(Math.floor(A/z)/S)}function se(A,S,z,Y){const Z=A.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,Y,S.data);else{Z.sort((N,G)=>N.start-G.start);let Rt=0;for(let N=1;N<Z.length;N++){const G=Z[Rt],at=Z[N],ct=G.start+G.count,et=le(at.start,S.width,4),zt=le(G.start,S.width,4);at.start<=ct+1&&et===zt&&le(at.start+at.count-1,S.width,4)===et?G.count=Math.max(G.count,at.start+at.count-G.start):(++Rt,Z[Rt]=at)}Z.length=Rt+1;const ut=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let N=0,G=Z.length;N<G;N++){const at=Z[N],ct=Math.floor(at.start/4),et=Math.ceil(at.count/4),zt=ct%S.width,I=Math.floor(ct/S.width),dt=et,vt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,zt,I,dt,vt,z,Y,S.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function tt(A,S,z){let Y=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=i.TEXTURE_3D);const st=ee(A,S),Z=S.source;e.bindTexture(Y,A.__webglTexture,i.TEXTURE0+z);const Rt=n.get(Z);if(Z.version!==Rt.__version||st===!0){e.activeTexture(i.TEXTURE0+z);const ut=ce.getPrimaries(ce.workingColorSpace),Tt=S.colorSpace===Nn?null:ce.getPrimaries(S.colorSpace),bt=S.colorSpace===Nn||ut===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let N=_(S.image,!1,s.maxTextureSize);N=Wt(S,N);const G=r.convert(S.format,S.colorSpace),at=r.convert(S.type);let ct=M(S.internalFormat,G,at,S.colorSpace,S.isVideoTexture);kt(Y,S);let et;const zt=S.mipmaps,I=S.isVideoTexture!==!0,dt=Rt.__version===void 0||st===!0,vt=Z.dataReady,Ct=T(S,N);if(S.isDepthTexture)ct=v(S.format===Cs,S.type),dt&&(I?e.texStorage2D(i.TEXTURE_2D,1,ct,N.width,N.height):e.texImage2D(i.TEXTURE_2D,0,ct,N.width,N.height,0,G,at,null));else if(S.isDataTexture)if(zt.length>0){I&&dt&&e.texStorage2D(i.TEXTURE_2D,Ct,ct,zt[0].width,zt[0].height);for(let ht=0,nt=zt.length;ht<nt;ht++)et=zt[ht],I?vt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,et.width,et.height,G,at,et.data):e.texImage2D(i.TEXTURE_2D,ht,ct,et.width,et.height,0,G,at,et.data);S.generateMipmaps=!1}else I?(dt&&e.texStorage2D(i.TEXTURE_2D,Ct,ct,N.width,N.height),vt&&se(S,N,G,at)):e.texImage2D(i.TEXTURE_2D,0,ct,N.width,N.height,0,G,at,N.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){I&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,ct,zt[0].width,zt[0].height,N.depth);for(let ht=0,nt=zt.length;ht<nt;ht++)if(et=zt[ht],S.format!==xn)if(G!==null)if(I){if(vt)if(S.layerUpdates.size>0){const Dt=Bc(et.width,et.height,S.format,S.type);for(const qt of S.layerUpdates){const xe=et.data.subarray(qt*Dt/et.data.BYTES_PER_ELEMENT,(qt+1)*Dt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,qt,et.width,et.height,1,G,xe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,et.width,et.height,N.depth,G,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,ct,et.width,et.height,N.depth,0,et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,et.width,et.height,N.depth,G,at,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,ct,et.width,et.height,N.depth,0,G,at,et.data)}else{I&&dt&&e.texStorage2D(i.TEXTURE_2D,Ct,ct,zt[0].width,zt[0].height);for(let ht=0,nt=zt.length;ht<nt;ht++)et=zt[ht],S.format!==xn?G!==null?I?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,et.width,et.height,G,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,ct,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?vt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,et.width,et.height,G,at,et.data):e.texImage2D(i.TEXTURE_2D,ht,ct,et.width,et.height,0,G,at,et.data)}else if(S.isDataArrayTexture)if(I){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,ct,N.width,N.height,N.depth),vt)if(S.layerUpdates.size>0){const ht=Bc(N.width,N.height,S.format,S.type);for(const nt of S.layerUpdates){const Dt=N.data.subarray(nt*ht/N.data.BYTES_PER_ELEMENT,(nt+1)*ht/N.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,N.width,N.height,1,G,at,Dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,G,at,N.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,N.width,N.height,N.depth,0,G,at,N.data);else if(S.isData3DTexture)I?(dt&&e.texStorage3D(i.TEXTURE_3D,Ct,ct,N.width,N.height,N.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,G,at,N.data)):e.texImage3D(i.TEXTURE_3D,0,ct,N.width,N.height,N.depth,0,G,at,N.data);else if(S.isFramebufferTexture){if(dt)if(I)e.texStorage2D(i.TEXTURE_2D,Ct,ct,N.width,N.height);else{let ht=N.width,nt=N.height;for(let Dt=0;Dt<Ct;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,ct,ht,nt,0,G,at,null),ht>>=1,nt>>=1}}else if(zt.length>0){if(I&&dt){const ht=Gt(zt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,ct,ht.width,ht.height)}for(let ht=0,nt=zt.length;ht<nt;ht++)et=zt[ht],I?vt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,G,at,et):e.texImage2D(i.TEXTURE_2D,ht,ct,G,at,et);S.generateMipmaps=!1}else if(I){if(dt){const ht=Gt(N);e.texStorage2D(i.TEXTURE_2D,Ct,ct,ht.width,ht.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,G,at,N)}else e.texImage2D(i.TEXTURE_2D,0,ct,G,at,N);m(S)&&p(Y),Rt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ot(A,S,z){if(S.image.length!==6)return;const Y=ee(A,S),st=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);const Z=n.get(st);if(st.version!==Z.__version||Y===!0){e.activeTexture(i.TEXTURE0+z);const Rt=ce.getPrimaries(ce.workingColorSpace),ut=S.colorSpace===Nn?null:ce.getPrimaries(S.colorSpace),Tt=S.colorSpace===Nn||Rt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const bt=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,G=[];for(let nt=0;nt<6;nt++)!bt&&!N?G[nt]=_(S.image[nt],!0,s.maxCubemapSize):G[nt]=N?S.image[nt].image:S.image[nt],G[nt]=Wt(S,G[nt]);const at=G[0],ct=r.convert(S.format,S.colorSpace),et=r.convert(S.type),zt=M(S.internalFormat,ct,et,S.colorSpace),I=S.isVideoTexture!==!0,dt=Z.__version===void 0||Y===!0,vt=st.dataReady;let Ct=T(S,at);kt(i.TEXTURE_CUBE_MAP,S);let ht;if(bt){I&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,zt,at.width,at.height);for(let nt=0;nt<6;nt++){ht=G[nt].mipmaps;for(let Dt=0;Dt<ht.length;Dt++){const qt=ht[Dt];S.format!==xn?ct!==null?I?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,0,0,qt.width,qt.height,ct,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,zt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,0,0,qt.width,qt.height,ct,et,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,zt,qt.width,qt.height,0,ct,et,qt.data)}}}else{if(ht=S.mipmaps,I&&dt){ht.length>0&&Ct++;const nt=Gt(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,zt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(N){I?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,G[nt].width,G[nt].height,ct,et,G[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,zt,G[nt].width,G[nt].height,0,ct,et,G[nt].data);for(let Dt=0;Dt<ht.length;Dt++){const xe=ht[Dt].image[nt].image;I?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,0,0,xe.width,xe.height,ct,et,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,zt,xe.width,xe.height,0,ct,et,xe.data)}}else{I?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ct,et,G[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,zt,ct,et,G[nt]);for(let Dt=0;Dt<ht.length;Dt++){const qt=ht[Dt];I?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,0,0,ct,et,qt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,zt,ct,et,qt.image[nt])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),Z.__version=st.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function wt(A,S,z,Y,st,Z){const Rt=r.convert(z.format,z.colorSpace),ut=r.convert(z.type),Tt=M(z.internalFormat,Rt,ut,z.colorSpace),bt=n.get(S),N=n.get(z);if(N.__renderTarget=S,!bt.__hasExternalTextures){const G=Math.max(1,S.width>>Z),at=Math.max(1,S.height>>Z);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,Z,Tt,G,at,S.depth,0,Rt,ut,null):e.texImage2D(st,Z,Tt,G,at,0,Rt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,st,N.__webglTexture,0,gt(S)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,st,N.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(A,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const Y=S.depthTexture,st=Y&&Y.isDepthTexture?Y.type:null,Z=v(S.stencilBuffer,st),Rt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=gt(S);lt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Z,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,A)}else{const Y=S.textures;for(let st=0;st<Y.length;st++){const Z=Y[st],Rt=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),Tt=M(Z.internalFormat,Rt,ut,Z.colorSpace),bt=gt(S);z&&lt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Tt,S.width,S.height):lt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Tt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);const st=Y.__webglTexture,Z=gt(S);if(S.depthTexture.format===As)lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(S.depthTexture.format===Cs)lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Kt(A){const S=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){const st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",st)};Y.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=Y}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const Y=A.texture.mipmaps;Y&&Y.length>0?St(S.__webglFramebuffer[0],A):St(S.__webglFramebuffer,A)}else if(z){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=i.createRenderbuffer(),Lt(S.__webglDepthbuffer[Y],A,!1);else{const st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Z)}}else{const Y=A.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Lt(S.__webglDepthbuffer,A,!1);else{const st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(A,S,z){const Y=n.get(A);S!==void 0&&wt(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Kt(A)}function L(A){const S=A.texture,z=n.get(A),Y=n.get(S);A.addEventListener("dispose",C);const st=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Rt=st.length>1;if(Rt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=S.version,o.memory.textures++),Z){z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ut]=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)z.__webglFramebuffer[ut][Tt]=i.createFramebuffer()}else z.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ut=0;ut<S.mipmaps.length;ut++)z.__webglFramebuffer[ut]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ut=0,Tt=st.length;ut<Tt;ut++){const bt=n.get(st[ut]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&lt(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ut=0;ut<st.length;ut++){const Tt=st[ut];z.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ut]);const bt=r.convert(Tt.format,Tt.colorSpace),N=r.convert(Tt.type),G=M(Tt.internalFormat,bt,N,Tt.colorSpace,A.isXRRenderTarget===!0),at=gt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,G,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,z.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),kt(i.TEXTURE_CUBE_MAP,S);for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)wt(z.__webglFramebuffer[ut][Tt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt);else wt(z.__webglFramebuffer[ut],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ut=0,Tt=st.length;ut<Tt;ut++){const bt=st[ut],N=n.get(bt);let G=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(G=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,N.__webglTexture),kt(G,bt),wt(z.__webglFramebuffer,A,bt,i.COLOR_ATTACHMENT0+ut,G,0),m(bt)&&p(G)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Y.__webglTexture),kt(ut,S),S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)wt(z.__webglFramebuffer[Tt],A,S,i.COLOR_ATTACHMENT0,ut,Tt);else wt(z.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,ut,0);m(S)&&p(ut),e.unbindTexture()}A.depthBuffer&&Kt(A)}function rt(A){const S=A.textures;for(let z=0,Y=S.length;z<Y;z++){const st=S[z];if(m(st)){const Z=x(A),Rt=n.get(st).__webglTexture;e.bindTexture(Z,Rt),p(Z),e.unbindTexture()}}}const J=[],K=[];function $(A){if(A.samples>0){if(lt(A)===!1){const S=A.textures,z=A.width,Y=A.height;let st=i.COLOR_BUFFER_BIT;const Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(A),ut=S.length>1;if(ut)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const Tt=A.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);const N=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,st,i.NEAREST),c===!0&&(J.length=0,K.length=0,J.push(i.COLOR_ATTACHMENT0+bt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(J.push(Z),K.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);const N=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function gt(A){return Math.min(s.maxSamples,A.samples)}function lt(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _t(A){const S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Wt(A,S){const z=A.colorSpace,Y=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==es&&z!==Nn&&(ce.getTransfer(z)===fe?(Y!==xn||st!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Gt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=q,this.rebindTextures=oe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=lt}function gg(i,t){function e(n,s=Nn){let r;const o=ce.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tl)return i.BYTE;if(n===Al)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===va)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Us)return i.HALF_FLOAT;if(n===Pl)return i.ALPHA;if(n===Dl)return i.RGB;if(n===xn)return i.RGBA;if(n===As)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===ya)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===Ll)return i.RG;if(n===ba)return i.RG_INTEGER;if(n===Ea)return i.RGBA_INTEGER;if(n===Sr||n===br||n===Er||n===wr)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===No||n===Oo||n===Fo||n===Bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===No)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zo||n===ko||n===Go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zo||n===ko)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Go)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vo||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===jo||n===Zo||n===Ko||n===$o||n===Jo||n===Qo||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ko)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$o)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ta)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ea)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===na||n===ia||n===sa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===na)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ia)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ra||n===oa||n===aa||n===ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const _g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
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

}`;class xg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ql(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Kn({vertexShader:_g,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mg extends Mi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new xg,p={},x=e.getContextAttributes();let M=null,v=null;const T=[],w=[],C=new it;let R=null;const y=new rn;y.viewport=new me;const b=new rn;b.viewport=new me;const D=[y,b],U=new zf;let k=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ot=T[tt];return ot===void 0&&(ot=new ro,T[tt]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(tt){let ot=T[tt];return ot===void 0&&(ot=new ro,T[tt]=ot),ot.getGripSpace()},this.getHand=function(tt){let ot=T[tt];return ot===void 0&&(ot=new ro,T[tt]=ot),ot.getHandSpace()};function H(tt){const ot=w.indexOf(tt.inputSource);if(ot===-1)return;const wt=T[ot];wt!==void 0&&(wt.update(tt.inputSource,tt.frame,l||o),wt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function j(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",Q);for(let tt=0;tt<T.length;tt++){const ot=w[tt];ot!==null&&(w[tt]=null,T[tt].disconnect(ot))}k=null,F=null,m.reset();for(const tt in p)delete p[tt];t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",j),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,St=null;x.depth&&(St=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=x.stencil?Cs:As,Lt=x.stencil?Ts:gi);const Kt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new _i(f.textureWidth,f.textureHeight,{format:xn,type:Tn,depthTexture:new Xl(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const wt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new _i(d.framebufferWidth,d.framebufferHeight,{format:xn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(tt){for(let ot=0;ot<tt.removed.length;ot++){const wt=tt.removed[ot],Lt=w.indexOf(wt);Lt>=0&&(w[Lt]=null,T[Lt].disconnect(wt))}for(let ot=0;ot<tt.added.length;ot++){const wt=tt.added[ot];let Lt=w.indexOf(wt);if(Lt===-1){for(let Kt=0;Kt<T.length;Kt++)if(Kt>=w.length){w.push(wt),Lt=Kt;break}else if(w[Kt]===null){w[Kt]=wt,Lt=Kt;break}if(Lt===-1)break}const St=T[Lt];St&&St.connect(wt)}}const q=new P,pt=new P;function xt(tt,ot,wt){q.setFromMatrixPosition(ot.matrixWorld),pt.setFromMatrixPosition(wt.matrixWorld);const Lt=q.distanceTo(pt),St=ot.projectionMatrix.elements,Kt=wt.projectionMatrix.elements,oe=St[14]/(St[10]-1),L=St[14]/(St[10]+1),rt=(St[9]+1)/St[5],J=(St[9]-1)/St[5],K=(St[8]-1)/St[0],$=(Kt[8]+1)/Kt[0],gt=oe*K,lt=oe*$,_t=Lt/(-K+$),Wt=_t*-K;if(ot.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Wt),tt.translateZ(_t),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),St[10]===-1)tt.projectionMatrix.copy(ot.projectionMatrix),tt.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Gt=oe+_t,A=L+_t,S=gt-Wt,z=lt+(Lt-Wt),Y=rt*L/A*Gt,st=J*L/A*Gt;tt.projectionMatrix.makePerspective(S,z,Y,st,Gt,A),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Et(tt,ot){ot===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ot.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ot=tt.near,wt=tt.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),U.near=b.near=y.near=ot,U.far=b.far=y.far=wt,(k!==U.near||F!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,F=U.far),U.layers.mask=tt.layers.mask|6,y.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;const Lt=tt.parent,St=U.cameras;Et(U,Lt);for(let Kt=0;Kt<St.length;Kt++)Et(St[Kt],Lt);St.length===2?xt(U,y,b):U.projectionMatrix.copy(y.projectionMatrix),kt(tt,U,Lt)};function kt(tt,ot,wt){wt===null?tt.matrix.copy(ot.matrixWorld):(tt.matrix.copy(wt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ot.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ot.projectionMatrix),tt.projectionMatrixInverse.copy(ot.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Rs*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(tt){c=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(tt){return p[tt]};let ee=null;function le(tt,ot){if(h=ot.getViewerPose(l||o),g=ot,h!==null){const wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Lt=!1;wt.length!==U.cameras.length&&(U.cameras.length=0,Lt=!0);for(let L=0;L<wt.length;L++){const rt=wt[L];let J=null;if(d!==null)J=d.getViewport(rt);else{const $=u.getViewSubImage(f,rt);J=$.viewport,L===0&&(t.setRenderTargetTextures(v,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(v))}let K=D[L];K===void 0&&(K=new rn,K.layers.enable(L),K.viewport=new me,D[L]=K),K.matrix.fromArray(rt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(rt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(J.x,J.y,J.width,J.height),L===0&&(U.matrix.copy(K.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Lt===!0&&U.cameras.push(K)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const L=u.getDepthInformation(wt[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<wt.length;L++){const rt=wt[L].camera;if(rt){let J=p[rt];J||(J=new ql,p[rt]=J);const K=u.getCameraImage(rt);J.sourceTexture=K}}}}for(let wt=0;wt<T.length;wt++){const Lt=w[wt],St=T[wt];Lt!==null&&St!==void 0&&St.update(Lt,ot,l||o)}ee&&ee(tt,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const se=new sh;se.setAnimationLoop(le),this.setAnimationLoop=function(tt){ee=tt},this.dispose=function(){}}}const li=new ln,yg=new ge;function Sg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,kl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,li.copy(v),li.x*=-1,li.y*=-1,li.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(yg.makeRotationFromEuler(li)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function l(x,M){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(x,T);const w=t.render.frame;r[x.id]!==w&&(f(x),r[x.id]=w)}function h(x){const M=u();x.__bindingPointIndex=M;const v=i.createBuffer(),T=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=s[x.id],v=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,C=v.length;w<C;w++){const R=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,b=R.length;y<b;y++){const D=R[y];if(d(D,w,y,T)===!0){const U=D.__offset,k=Array.isArray(D.value)?D.value:[D.value];let F=0;for(let H=0;H<k.length;H++){const j=k[H],Q=_(j);typeof j=="number"||typeof j=="boolean"?(D.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,U+F,D.__data)):j.isMatrix3?(D.__data[0]=j.elements[0],D.__data[1]=j.elements[1],D.__data[2]=j.elements[2],D.__data[3]=0,D.__data[4]=j.elements[3],D.__data[5]=j.elements[4],D.__data[6]=j.elements[5],D.__data[7]=0,D.__data[8]=j.elements[6],D.__data[9]=j.elements[7],D.__data[10]=j.elements[8],D.__data[11]=0):(j.toArray(D.__data,F),F+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,M,v,T){const w=x.value,C=M+"_"+v;if(T[C]===void 0)return typeof w=="number"||typeof w=="boolean"?T[C]=w:T[C]=w.clone(),!0;{const R=T[C];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[C]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(x){const M=x.uniforms;let v=0;const T=16;for(let C=0,R=M.length;C<R;C++){const y=Array.isArray(M[C])?M[C]:[M[C]];for(let b=0,D=y.length;b<D;b++){const U=y[b],k=Array.isArray(U.value)?U.value:[U.value];for(let F=0,H=k.length;F<H;F++){const j=k[F],Q=_(j),q=v%T,pt=q%Q.boundary,xt=q+pt;v+=pt,xt!==0&&T-xt<Q.storage&&(v+=T-xt),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=Q.storage}}}const w=v%T;return w>0&&(v+=T-w),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Eg{constructor(t={}){const{canvas:e=Mu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=Xe;let w=0,C=0,R=null,y=-1,b=null;const D=new me,U=new me;let k=null;const F=new It(0);let H=0,j=e.width,Q=e.height,q=1,pt=null,xt=null;const Et=new me(0,0,j,Q),kt=new me(0,0,j,Q);let ee=!1;const le=new Ra;let se=!1,tt=!1;const ot=new ge,wt=new P,Lt=new me,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function oe(){return R===null?q:1}let L=n;function rt(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ga}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ht,!1),L===null){const O="webgl2";if(L=rt(O,E),L===null)throw rt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let J,K,$,gt,lt,_t,Wt,Gt,A,S,z,Y,st,Z,Rt,ut,Tt,bt,N,G,at,ct,et,zt;function I(){J=new U0(L),J.init(),ct=new gg(L,J),K=new A0(L,J,t,ct),$=new pg(L,J),K.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),gt=new F0(L),lt=new eg,_t=new mg(L,J,$,lt,K,ct,gt),Wt=new R0(v),Gt=new I0(v),A=new Hf(L),et=new w0(L,A),S=new N0(L,A,gt,et),z=new z0(L,S,A,gt),N=new B0(L,K,_t),ut=new C0(lt),Y=new tg(v,Wt,Gt,J,K,et,ut),st=new Sg(v,lt),Z=new ig,Rt=new lg(J),bt=new E0(v,Wt,Gt,$,z,d,c),Tt=new fg(v,z,K),zt=new bg(L,gt,K,$),G=new T0(L,J,gt),at=new O0(L,J,gt),gt.programs=Y.programs,v.capabilities=K,v.extensions=J,v.properties=lt,v.renderLists=Z,v.shadowMap=Tt,v.state=$,v.info=gt}I();const dt=new Mg(v,L);this.xr=dt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=J.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=J.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(j,Q,!1))},this.getSize=function(E){return E.set(j,Q)},this.setSize=function(E,O,W=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=E,Q=O,e.width=Math.floor(E*q),e.height=Math.floor(O*q),W===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(j*q,Q*q).floor()},this.setDrawingBufferSize=function(E,O,W){j=E,Q=O,q=W,e.width=Math.floor(E*W),e.height=Math.floor(O*W),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(Et)},this.setViewport=function(E,O,W,X){E.isVector4?Et.set(E.x,E.y,E.z,E.w):Et.set(E,O,W,X),$.viewport(D.copy(Et).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(kt)},this.setScissor=function(E,O,W,X){E.isVector4?kt.set(E.x,E.y,E.z,E.w):kt.set(E,O,W,X),$.scissor(U.copy(kt).multiplyScalar(q).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(E){$.setScissorTest(ee=E)},this.setOpaqueSort=function(E){pt=E},this.setTransparentSort=function(E){xt=E},this.getClearColor=function(E){return E.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,W=!0){let X=0;if(E){let B=!1;if(R!==null){const ft=R.texture.format;B=ft===Ea||ft===ba||ft===Sa}if(B){const ft=R.texture.type,yt=ft===Tn||ft===gi||ft===ws||ft===Ts||ft===xa||ft===Ma,Pt=bt.getClearColor(),At=bt.getClearAlpha(),Ft=Pt.r,Vt=Pt.g,Nt=Pt.b;yt?(g[0]=Ft,g[1]=Vt,g[2]=Nt,g[3]=At,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Ft,_[1]=Vt,_[2]=Nt,_[3]=At,L.clearBufferiv(L.COLOR,0,_))}else X|=L.COLOR_BUFFER_BIT}O&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),bt.dispose(),Z.dispose(),Rt.dispose(),lt.dispose(),Wt.dispose(),Gt.dispose(),z.dispose(),et.dispose(),zt.dispose(),Y.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",yn),dt.removeEventListener("sessionend",qa),ni.stop()};function vt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=gt.autoReset,O=Tt.enabled,W=Tt.autoUpdate,X=Tt.needsUpdate,B=Tt.type;I(),gt.autoReset=E,Tt.enabled=O,Tt.autoUpdate=W,Tt.needsUpdate=X,Tt.type=B}function ht(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function nt(E){const O=E.target;O.removeEventListener("dispose",nt),Dt(O)}function Dt(E){qt(E),lt.remove(E)}function qt(E){const O=lt.get(E).programs;O!==void 0&&(O.forEach(function(W){Y.releaseProgram(W)}),E.isShaderMaterial&&Y.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,W,X,B,ft){O===null&&(O=St);const yt=B.isMesh&&B.matrixWorld.determinant()<0,Pt=dh(E,O,W,X,B);$.setMaterial(X,yt);let At=W.index,Ft=1;if(X.wireframe===!0){if(At=S.getWireframeAttribute(W),At===void 0)return;Ft=2}const Vt=W.drawRange,Nt=W.attributes.position;let ne=Vt.start*Ft,ue=(Vt.start+Vt.count)*Ft;ft!==null&&(ne=Math.max(ne,ft.start*Ft),ue=Math.min(ue,(ft.start+ft.count)*Ft)),At!==null?(ne=Math.max(ne,0),ue=Math.min(ue,At.count)):Nt!=null&&(ne=Math.max(ne,0),ue=Math.min(ue,Nt.count));const Te=ue-ne;if(Te<0||Te===1/0)return;et.setup(B,X,Pt,W,At);let Me,_e=G;if(At!==null&&(Me=A.get(At),_e=at,_e.setIndex(Me)),B.isMesh)X.wireframe===!0?($.setLineWidth(X.wireframeLinewidth*oe()),_e.setMode(L.LINES)):_e.setMode(L.TRIANGLES);else if(B.isLine){let Ot=X.linewidth;Ot===void 0&&(Ot=1),$.setLineWidth(Ot*oe()),B.isLineSegments?_e.setMode(L.LINES):B.isLineLoop?_e.setMode(L.LINE_LOOP):_e.setMode(L.LINE_STRIP)}else B.isPoints?_e.setMode(L.POINTS):B.isSprite&&_e.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))_e.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ot=B._multiDrawStarts,be=B._multiDrawCounts,ae=B._multiDrawCount,tn=At?A.get(At).bytesPerElement:1,wi=lt.get(X).currentProgram.getUniforms();for(let en=0;en<ae;en++)wi.setValue(L,"_gl_DrawID",en),_e.render(Ot[en]/tn,be[en])}else if(B.isInstancedMesh)_e.renderInstances(ne,Te,B.count);else if(W.isInstancedBufferGeometry){const Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,be=Math.min(W.instanceCount,Ot);_e.renderInstances(ne,Te,be)}else _e.render(ne,Te)};function xe(E,O,W){E.transparent===!0&&E.side===$e&&E.forceSinglePass===!1?(E.side=ze,E.needsUpdate=!0,Hs(E,O,W),E.side=zn,E.needsUpdate=!0,Hs(E,O,W),E.side=$e):Hs(E,O,W)}this.compile=function(E,O,W=null){W===null&&(W=E),p=Rt.get(W),p.init(O),M.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==W&&E.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const X=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ft=B.material;if(ft)if(Array.isArray(ft))for(let yt=0;yt<ft.length;yt++){const Pt=ft[yt];xe(Pt,W,B),X.add(Pt)}else xe(ft,W,B),X.add(ft)}),p=M.pop(),X},this.compileAsync=function(E,O,W=null){const X=this.compile(E,O,W);return new Promise(B=>{function ft(){if(X.forEach(function(yt){lt.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){B(E);return}setTimeout(ft,10)}J.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let he=null;function Cn(E){he&&he(E)}function yn(){ni.stop()}function qa(){ni.start()}const ni=new sh;ni.setAnimationLoop(Cn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(E){he=E,dt.setAnimationLoop(E),E===null?ni.stop():ni.start()},dt.addEventListener("sessionstart",yn),dt.addEventListener("sessionend",qa),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(O),O=dt.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,R),p=Rt.get(E,M.length),p.init(O),M.push(p),ot.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),le.setFromProjectionMatrix(ot,wn,O.reversedDepth),tt=this.localClippingEnabled,se=ut.init(this.clippingPlanes,tt),m=Z.get(E,x.length),m.init(),x.push(m),dt.enabled===!0&&dt.isPresenting===!0){const ft=v.xr.getDepthSensingMesh();ft!==null&&Or(ft,O,-1/0,v.sortObjects)}Or(E,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(pt,xt),Kt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Kt&&bt.addToRenderList(m,E),this.info.render.frame++,se===!0&&ut.beginShadows();const W=p.state.shadowsArray;Tt.render(W,E,O),se===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){const ft=O.cameras;if(B.length>0)for(let yt=0,Pt=ft.length;yt<Pt;yt++){const At=ft[yt];ja(X,B,E,At)}Kt&&bt.render(E);for(let yt=0,Pt=ft.length;yt<Pt;yt++){const At=ft[yt];Ya(m,E,At,At.viewport)}}else B.length>0&&ja(X,B,E,O),Kt&&bt.render(E),Ya(m,E,O);R!==null&&C===0&&(_t.updateMultisampleRenderTarget(R),_t.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(v,E,O),et.resetDefaultState(),y=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],se===!0&&ut.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Or(E,O,W,X){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||le.intersectsSprite(E)){X&&Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ot);const yt=z.update(E),Pt=E.material;Pt.visible&&m.push(E,yt,Pt,W,Lt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||le.intersectsObject(E))){const yt=z.update(E),Pt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Lt.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Lt.copy(yt.boundingSphere.center)),Lt.applyMatrix4(E.matrixWorld).applyMatrix4(ot)),Array.isArray(Pt)){const At=yt.groups;for(let Ft=0,Vt=At.length;Ft<Vt;Ft++){const Nt=At[Ft],ne=Pt[Nt.materialIndex];ne&&ne.visible&&m.push(E,yt,ne,W,Lt.z,Nt)}}else Pt.visible&&m.push(E,yt,Pt,W,Lt.z,null)}}const ft=E.children;for(let yt=0,Pt=ft.length;yt<Pt;yt++)Or(ft[yt],O,W,X)}function Ya(E,O,W,X){const B=E.opaque,ft=E.transmissive,yt=E.transparent;p.setupLightsView(W),se===!0&&ut.setGlobalState(v.clippingPlanes,W),X&&$.viewport(D.copy(X)),B.length>0&&Vs(B,O,W),ft.length>0&&Vs(ft,O,W),yt.length>0&&Vs(yt,O,W),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function ja(E,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new _i(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Us:Tn,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const ft=p.state.transmissionRenderTarget[X.id],yt=X.viewport||D;ft.setSize(yt.z*v.transmissionResolutionScale,yt.w*v.transmissionResolutionScale);const Pt=v.getRenderTarget(),At=v.getActiveCubeFace(),Ft=v.getActiveMipmapLevel();v.setRenderTarget(ft),v.getClearColor(F),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),Kt&&bt.render(W);const Vt=v.toneMapping;v.toneMapping=Zn;const Nt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),se===!0&&ut.setGlobalState(v.clippingPlanes,X),Vs(E,W,X),_t.updateMultisampleRenderTarget(ft),_t.updateRenderTargetMipmap(ft),J.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ue=0,Te=O.length;ue<Te;ue++){const Me=O[ue],_e=Me.object,Ot=Me.geometry,be=Me.material,ae=Me.group;if(be.side===$e&&_e.layers.test(X.layers)){const tn=be.side;be.side=ze,be.needsUpdate=!0,Za(_e,W,X,Ot,be,ae),be.side=tn,be.needsUpdate=!0,ne=!0}}ne===!0&&(_t.updateMultisampleRenderTarget(ft),_t.updateRenderTargetMipmap(ft))}v.setRenderTarget(Pt,At,Ft),v.setClearColor(F,H),Nt!==void 0&&(X.viewport=Nt),v.toneMapping=Vt}function Vs(E,O,W){const X=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ft=E.length;B<ft;B++){const yt=E[B],Pt=yt.object,At=yt.geometry,Ft=yt.group;let Vt=yt.material;Vt.allowOverride===!0&&X!==null&&(Vt=X),Pt.layers.test(W.layers)&&Za(Pt,O,W,At,Vt,Ft)}}function Za(E,O,W,X,B,ft){E.onBeforeRender(v,O,W,X,B,ft),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(v,O,W,X,E,ft),B.transparent===!0&&B.side===$e&&B.forceSinglePass===!1?(B.side=ze,B.needsUpdate=!0,v.renderBufferDirect(W,O,X,B,E,ft),B.side=zn,B.needsUpdate=!0,v.renderBufferDirect(W,O,X,B,E,ft),B.side=$e):v.renderBufferDirect(W,O,X,B,E,ft),E.onAfterRender(v,O,W,X,B,ft)}function Hs(E,O,W){O.isScene!==!0&&(O=St);const X=lt.get(E),B=p.state.lights,ft=p.state.shadowsArray,yt=B.state.version,Pt=Y.getParameters(E,B.state,ft,O,W),At=Y.getProgramCacheKey(Pt);let Ft=X.programs;X.environment=E.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(E.isMeshStandardMaterial?Gt:Wt).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",nt),Ft=new Map,X.programs=Ft);let Vt=Ft.get(At);if(Vt!==void 0){if(X.currentProgram===Vt&&X.lightsStateVersion===yt)return $a(E,Pt),Vt}else Pt.uniforms=Y.getUniforms(E),E.onBeforeCompile(Pt,v),Vt=Y.acquireProgram(Pt,At),Ft.set(At,Vt),X.uniforms=Pt.uniforms;const Nt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=ut.uniform),$a(E,Pt),X.needsLights=mh(E),X.lightsStateVersion=yt,X.needsLights&&(Nt.ambientLightColor.value=B.state.ambient,Nt.lightProbe.value=B.state.probe,Nt.directionalLights.value=B.state.directional,Nt.directionalLightShadows.value=B.state.directionalShadow,Nt.spotLights.value=B.state.spot,Nt.spotLightShadows.value=B.state.spotShadow,Nt.rectAreaLights.value=B.state.rectArea,Nt.ltc_1.value=B.state.rectAreaLTC1,Nt.ltc_2.value=B.state.rectAreaLTC2,Nt.pointLights.value=B.state.point,Nt.pointLightShadows.value=B.state.pointShadow,Nt.hemisphereLights.value=B.state.hemi,Nt.directionalShadowMap.value=B.state.directionalShadowMap,Nt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Nt.spotShadowMap.value=B.state.spotShadowMap,Nt.spotLightMatrix.value=B.state.spotLightMatrix,Nt.spotLightMap.value=B.state.spotLightMap,Nt.pointShadowMap.value=B.state.pointShadowMap,Nt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Vt,X.uniformsList=null,Vt}function Ka(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Tr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function $a(E,O){const W=lt.get(E);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function dh(E,O,W,X,B){O.isScene!==!0&&(O=St),_t.resetTextureUnits();const ft=O.fog,yt=X.isMeshStandardMaterial?O.environment:null,Pt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:es,At=(X.isMeshStandardMaterial?Gt:Wt).get(X.envMap||yt),Ft=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Vt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!W.morphAttributes.position,ne=!!W.morphAttributes.normal,ue=!!W.morphAttributes.color;let Te=Zn;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Te=v.toneMapping);const Me=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=Me!==void 0?Me.length:0,Ot=lt.get(X),be=p.state.lights;if(se===!0&&(tt===!0||E!==b)){const Ge=E===b&&X.id===y;ut.setState(X,E,Ge)}let ae=!1;X.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==be.state.version||Ot.outputColorSpace!==Pt||B.isBatchedMesh&&Ot.batching===!1||!B.isBatchedMesh&&Ot.batching===!0||B.isBatchedMesh&&Ot.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ot.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ot.instancing===!1||!B.isInstancedMesh&&Ot.instancing===!0||B.isSkinnedMesh&&Ot.skinning===!1||!B.isSkinnedMesh&&Ot.skinning===!0||B.isInstancedMesh&&Ot.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ot.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ot.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ot.instancingMorph===!1&&B.morphTexture!==null||Ot.envMap!==At||X.fog===!0&&Ot.fog!==ft||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ut.numPlanes||Ot.numIntersection!==ut.numIntersection)||Ot.vertexAlphas!==Ft||Ot.vertexTangents!==Vt||Ot.morphTargets!==Nt||Ot.morphNormals!==ne||Ot.morphColors!==ue||Ot.toneMapping!==Te||Ot.morphTargetsCount!==_e)&&(ae=!0):(ae=!0,Ot.__version=X.version);let tn=Ot.currentProgram;ae===!0&&(tn=Hs(X,O,B));let wi=!1,en=!1,hs=!1;const Ee=tn.getUniforms(),un=Ot.uniforms;if($.useProgram(tn.program)&&(wi=!0,en=!0,hs=!0),X.id!==y&&(y=X.id,en=!0),wi||b!==E){$.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ee.setValue(L,"projectionMatrix",E.projectionMatrix),Ee.setValue(L,"viewMatrix",E.matrixWorldInverse);const je=Ee.map.cameraPosition;je!==void 0&&je.setValue(L,wt.setFromMatrixPosition(E.matrixWorld)),K.logarithmicDepthBuffer&&Ee.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ee.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,en=!0,hs=!0)}if(B.isSkinnedMesh){Ee.setOptional(L,B,"bindMatrix"),Ee.setOptional(L,B,"bindMatrixInverse");const Ge=B.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ee.setValue(L,"boneTexture",Ge.boneTexture,_t))}B.isBatchedMesh&&(Ee.setOptional(L,B,"batchingTexture"),Ee.setValue(L,"batchingTexture",B._matricesTexture,_t),Ee.setOptional(L,B,"batchingIdTexture"),Ee.setValue(L,"batchingIdTexture",B._indirectTexture,_t),Ee.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Ee.setValue(L,"batchingColorTexture",B._colorsTexture,_t));const fn=W.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&N.update(B,W,tn),(en||Ot.receiveShadow!==B.receiveShadow)&&(Ot.receiveShadow=B.receiveShadow,Ee.setValue(L,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(un.envMap.value=At,un.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(un.envMapIntensity.value=O.environmentIntensity),en&&(Ee.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&ph(un,hs),ft&&X.fog===!0&&st.refreshFogUniforms(un,ft),st.refreshMaterialUniforms(un,X,q,Q,p.state.transmissionRenderTarget[E.id]),Tr.upload(L,Ka(Ot),un,_t)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Tr.upload(L,Ka(Ot),un,_t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ee.setValue(L,"center",B.center),Ee.setValue(L,"modelViewMatrix",B.modelViewMatrix),Ee.setValue(L,"normalMatrix",B.normalMatrix),Ee.setValue(L,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ge=X.uniformsGroups;for(let je=0,Fr=Ge.length;je<Fr;je++){const ii=Ge[je];zt.update(ii,tn),zt.bind(ii,tn)}}return tn}function ph(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function mh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,O,W){const X=lt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),lt.get(E.texture).__webglTexture=O,lt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const W=lt.get(E);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};const gh=L.createFramebuffer();this.setRenderTarget=function(E,O=0,W=0){R=E,w=O,C=W;let X=!0,B=null,ft=!1,yt=!1;if(E){const At=lt.get(E);if(At.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(At.__webglFramebuffer===void 0)_t.setupRenderTarget(E);else if(At.__hasExternalTextures)_t.rebindTextures(E,lt.get(E.texture).__webglTexture,lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Nt=E.depthTexture;if(At.__boundDepthTexture!==Nt){if(Nt!==null&&lt.has(Nt)&&(E.width!==Nt.image.width||E.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(E)}}const Ft=E.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(yt=!0);const Vt=lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[O])?B=Vt[O][W]:B=Vt[O],ft=!0):E.samples>0&&_t.useMultisampledRTT(E)===!1?B=lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?B=Vt[W]:B=Vt,D.copy(E.viewport),U.copy(E.scissor),k=E.scissorTest}else D.copy(Et).multiplyScalar(q).floor(),U.copy(kt).multiplyScalar(q).floor(),k=ee;if(W!==0&&(B=gh),$.bindFramebuffer(L.FRAMEBUFFER,B)&&X&&$.drawBuffers(E,B),$.viewport(D),$.scissor(U),$.setScissorTest(k),ft){const At=lt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,At.__webglTexture,W)}else if(yt){const At=O;for(let Ft=0;Ft<E.textures.length;Ft++){const Vt=lt.get(E.textures[Ft]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ft,Vt.__webglTexture,W,At)}}else if(E!==null&&W!==0){const At=lt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,At.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(E,O,W,X,B,ft,yt,Pt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(At=At[yt]),At){$.bindFramebuffer(L.FRAMEBUFFER,At);try{const Ft=E.textures[Pt],Vt=Ft.format,Nt=Ft.type;if(!K.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-X&&W>=0&&W<=E.height-B&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pt),L.readPixels(O,W,X,B,ct.convert(Vt),ct.convert(Nt),ft))}finally{const Ft=R!==null?lt.get(R).__webglFramebuffer:null;$.bindFramebuffer(L.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,O,W,X,B,ft,yt,Pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(At=At[yt]),At)if(O>=0&&O<=E.width-X&&W>=0&&W<=E.height-B){$.bindFramebuffer(L.FRAMEBUFFER,At);const Ft=E.textures[Pt],Vt=Ft.format,Nt=Ft.type;if(!K.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.bufferData(L.PIXEL_PACK_BUFFER,ft.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pt),L.readPixels(O,W,X,B,ct.convert(Vt),ct.convert(Nt),0);const ue=R!==null?lt.get(R).__webglFramebuffer:null;$.bindFramebuffer(L.FRAMEBUFFER,ue);const Te=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await yu(L,Te,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ft),L.deleteBuffer(ne),L.deleteSync(Te),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,W=0){const X=Math.pow(2,-W),B=Math.floor(E.image.width*X),ft=Math.floor(E.image.height*X),yt=O!==null?O.x:0,Pt=O!==null?O.y:0;_t.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,yt,Pt,B,ft),$.unbindTexture()};const _h=L.createFramebuffer(),vh=L.createFramebuffer();this.copyTextureToTexture=function(E,O,W=null,X=null,B=0,ft=null){ft===null&&(B!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=B,B=0):ft=0);let yt,Pt,At,Ft,Vt,Nt,ne,ue,Te;const Me=E.isCompressedTexture?E.mipmaps[ft]:E.image;if(W!==null)yt=W.max.x-W.min.x,Pt=W.max.y-W.min.y,At=W.isBox3?W.max.z-W.min.z:1,Ft=W.min.x,Vt=W.min.y,Nt=W.isBox3?W.min.z:0;else{const fn=Math.pow(2,-B);yt=Math.floor(Me.width*fn),Pt=Math.floor(Me.height*fn),E.isDataArrayTexture?At=Me.depth:E.isData3DTexture?At=Math.floor(Me.depth*fn):At=1,Ft=0,Vt=0,Nt=0}X!==null?(ne=X.x,ue=X.y,Te=X.z):(ne=0,ue=0,Te=0);const _e=ct.convert(O.format),Ot=ct.convert(O.type);let be;O.isData3DTexture?(_t.setTexture3D(O,0),be=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(_t.setTexture2DArray(O,0),be=L.TEXTURE_2D_ARRAY):(_t.setTexture2D(O,0),be=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);const ae=L.getParameter(L.UNPACK_ROW_LENGTH),tn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),wi=L.getParameter(L.UNPACK_SKIP_PIXELS),en=L.getParameter(L.UNPACK_SKIP_ROWS),hs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ft),L.pixelStorei(L.UNPACK_SKIP_ROWS,Vt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Nt);const Ee=E.isDataArrayTexture||E.isData3DTexture,un=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const fn=lt.get(E),Ge=lt.get(O),je=lt.get(fn.__renderTarget),Fr=lt.get(Ge.__renderTarget);$.bindFramebuffer(L.READ_FRAMEBUFFER,je.__webglFramebuffer),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,Fr.__webglFramebuffer);for(let ii=0;ii<At;ii++)Ee&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,lt.get(E).__webglTexture,B,Nt+ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,lt.get(O).__webglTexture,ft,Te+ii)),L.blitFramebuffer(Ft,Vt,yt,Pt,ne,ue,yt,Pt,L.DEPTH_BUFFER_BIT,L.NEAREST);$.bindFramebuffer(L.READ_FRAMEBUFFER,null),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||lt.has(E)){const fn=lt.get(E),Ge=lt.get(O);$.bindFramebuffer(L.READ_FRAMEBUFFER,_h),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,vh);for(let je=0;je<At;je++)Ee?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fn.__webglTexture,B,Nt+je):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fn.__webglTexture,B),un?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ge.__webglTexture,ft,Te+je):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ge.__webglTexture,ft),B!==0?L.blitFramebuffer(Ft,Vt,yt,Pt,ne,ue,yt,Pt,L.COLOR_BUFFER_BIT,L.NEAREST):un?L.copyTexSubImage3D(be,ft,ne,ue,Te+je,Ft,Vt,yt,Pt):L.copyTexSubImage2D(be,ft,ne,ue,Ft,Vt,yt,Pt);$.bindFramebuffer(L.READ_FRAMEBUFFER,null),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else un?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(be,ft,ne,ue,Te,yt,Pt,At,_e,Ot,Me.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(be,ft,ne,ue,Te,yt,Pt,At,_e,Me.data):L.texSubImage3D(be,ft,ne,ue,Te,yt,Pt,At,_e,Ot,Me):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ft,ne,ue,yt,Pt,_e,Ot,Me.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ft,ne,ue,Me.width,Me.height,_e,Me.data):L.texSubImage2D(L.TEXTURE_2D,ft,ne,ue,yt,Pt,_e,Ot,Me);L.pixelStorei(L.UNPACK_ROW_LENGTH,ae),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,tn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,wi),L.pixelStorei(L.UNPACK_SKIP_ROWS,en),L.pixelStorei(L.UNPACK_SKIP_IMAGES,hs),ft===0&&O.generateMipmaps&&L.generateMipmap(be),$.unbindTexture()},this.initRenderTarget=function(E){lt.get(E).__webglFramebuffer===void 0&&_t.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?_t.setTextureCube(E,0):E.isData3DTexture?_t.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?_t.setTexture2DArray(E,0):_t.setTexture2D(E,0),$.unbindTexture()},this.resetState=function(){w=0,C=0,R=null,$.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const cl={type:"change"},za={type:"start"},lh={type:"end"},vr=new Lr,ll=new Yn,wg=Math.cos(70*Ul.DEG2RAD),De=new P,Ze=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xo=1e-6;class Tg extends Gf{constructor(t,e=null){super(t,e),this.state=de.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yi.ROTATE,MIDDLE:Yi.DOLLY,RIGHT:Yi.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new pn,this._lastTargetPosition=new P,this._quat=new pn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fc,this._sphericalDelta=new Fc,this._scale=1,this._panOffset=new P,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new P,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Cg.bind(this),this._onPointerDown=Ag.bind(this),this._onPointerUp=Rg.bind(this),this._onContextMenu=Og.bind(this),this._onMouseWheel=Lg.bind(this),this._onKeyDown=Ig.bind(this),this._onTouchStart=Ug.bind(this),this._onTouchMove=Ng.bind(this),this._onMouseDown=Pg.bind(this),this._onMouseMove=Dg.bind(this),this._interceptControlDown=Fg.bind(this),this._interceptControlUp=Bg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cl),this.update(),this.state=de.NONE}update(t=null){const e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ze:n>Math.PI&&(n-=Ze),s<-Math.PI?s+=Ze:s>Math.PI&&(s-=Ze),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=De.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(vr.origin.copy(this.object.position),vr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vr.direction))<wg?this.object.lookAt(this.target):(ll.setFromNormalAndCoplanarPoint(this.object.up,this.target),vr.intersectPlane(ll,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>xo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xo||this._lastTargetPosition.distanceToSquared(this.target)>xo?(this.dispatchEvent(cl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ze/60*this.autoRotateSpeed*t:Ze/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;De.copy(s).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new it,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Ag(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Cg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Rg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lh),this.state=de.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Pg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Yi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=de.DOLLY;break;case Yi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}break;case Yi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(za)}function Dg(i){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Lg(i){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(i.preventDefault(),this.dispatchEvent(za),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(lh))}function Ig(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ug(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=de.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=de.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(za)}function Ng(i){switch(this._trackPointer(i),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=de.NONE}}function Og(i){this.enabled!==!1&&i.preventDefault()}function Fg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class zg extends Hl{constructor(){super();const t=new ti;t.deleteAttribute("uv");const e=new te({side:ze}),n=new te,s=new Ff(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ve(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Bn(t,n,6),a=new ye;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const c=new ve(t,Gi(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new ve(t,Gi(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new ve(t,Gi(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new ve(t,Gi(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new ve(t,Gi(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new ve(t,Gi(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Gi(i){return new Lf({color:0,emissive:16777215,emissiveIntensity:i})}const Bt=Math.PI*2,Ae=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),cn=(i,t,e)=>i+(t-i)*e,re=(i,t,e)=>{const n=Ae((e-i)/(t-i));return n*n*(3-2*n)},kg=(i,t)=>(i%t+t)%t;function Se(i=1){let t=i>>>0;return()=>{t+=1831565813;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const V=(i,t,e)=>t+(e-t)*i();function Mn(i,t){const e=i.attributes.position,n=new P;for(let s=0;s<e.count;s++)n.fromBufferAttribute(e,s),t(n,s,e),e.setXYZ(s,n.x,n.y,n.z);return e.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere(),i}function kn(i,t){const e=i.attributes.position,n=new Float32Array(e.count*3),s=new It;for(let r=0;r<e.count;r++){const o=t(e.getX(r),e.getY(r),e.getZ(r),r,s);o&&o.isColor&&s.copy(o),n[r*3]=s.r,n[r*3+1]=s.g,n[r*3+2]=s.b}return i.setAttribute("color",new an(n,3)),i}let hh=4;function Gg(i){hh=Math.min(8,Math.max(1,i||4))}function Je(i,t,e,n={}){const s=document.createElement("canvas");s.width=i,s.height=t;const r=s.getContext("2d");e(r,i,t);const o=new Pa(s);return o.colorSpace=n.srgb===!1?Nn:Xe,o.anisotropy=hh,n.repeat&&(o.wrapS=o.wrapT=Zi,o.repeat.set(n.repeat[0],n.repeat[1])),n.wrapS&&(o.wrapS=Zi),n.wrapT&&(o.wrapT=Zi),o.needsUpdate=!0,o}function mt(i,t,e={}){const n=new ve(i,t);return n.castShadow=e.castShadow!==!1&&!e.noShadow,n.receiveShadow=e.receiveShadow!==!1,e.noShadow&&(n.userData.noShadow=!0),e.name&&(n.name=e.name),e.renderOrder!==void 0&&(n.renderOrder=e.renderOrder),n}function as(i,t,e=0){const n=t.clone().normalize();return i.quaternion.setFromUnitVectors(new P(0,1,0),n),e&&i.quaternion.multiply(new pn().setFromAxisAngle(new P(0,1,0),e)),i}function cs(i={}){const{length:t=.56,width:e=.25,colorBase:n="#457b2e",colorTip:s="#a9c94d",fold:r=.26,curl:o=.18,roughness:a=.52,clearcoat:c=.25,vein:l=!1}=i,h=new ei;h.moveTo(0,0),h.bezierCurveTo(e*.78,t*.16,e*.66,t*.62,0,t),h.bezierCurveTo(-e*.66,t*.62,-e*.78,t*.16,0,0);const u=new zs(h,18),f=u.attributes.position;for(let x=0;x<f.count;x++){const M=f.getX(x),v=f.getY(x),T=v/t,w=r*Math.abs(M)+o*Math.pow(T,2.1)+.035*Math.sin(v/t*18+M*9)*Math.abs(M)/Math.max(.001,e);f.setZ(x,w)}u.computeVertexNormals();const d=new It(n),g=new It(s);new It,kn(u,(x,M,v,T,w)=>{const C=Ae(M/t);w.copy(d).lerp(g,re(.08,.95,C));const R=Math.abs(x)/(e*.5),y=1-.18*Math.exp(-Math.pow(x/.018,2));return w.multiplyScalar(cn(1.06,.86,Ae(R))*y),w});const _=new Ut({vertexColors:!0,roughness:a,metalness:0,clearcoat:c,clearcoatRoughness:.45,side:$e}),m=mt(u,_),p=new Xt;if(p.add(m),l){const x=[new P(0,.01,.01),new P(0,t*.38,r*.02+o*.08),new P(0,t*.72,o*.36),new P(0,t*.97,o*.9)],M=new ks(new Fs(x),12,.0085,5,!1);p.add(mt(M,new te({color:n,roughness:.6})))}return p}function Ye(i,t=.045,e="#76512c",n={}){const s=new Fs(i.map(h=>Array.isArray(h)?new P(...h):h)),r=new ks(s,n.segments||24,t,n.radialSegments||7,!1),o=new te({color:e,roughness:n.roughness??.74,metalness:0}),a=mt(r,o),c=new Xt;c.add(a);const l=n.endCap===!1?null:mt(new Qt(t,8,6),o);if(l){const h=i[i.length-1];l.position.set(...Array.isArray(h)?h:[h.x,h.y,h.z]),c.add(l)}return c}function ka(i={}){const{count:t=6,length:e=.4,width:n=.23,radius:s=.04,lift:r=.28,droop:o=.2,colorBase:a="#4c7c2e",colorTip:c="#95b645",seed:l=4,stem:h=!0,leafOpts:u={}}=i,f=Se(l),d=new Xt;for(let g=0;g<t;g++){const _=g/t*Bt+V(f,-.2,.2),m=cs({length:e*V(f,.82,1.12),width:n*V(f,.8,1.1),colorBase:a,colorTip:c,...u}),p=new P(Math.cos(_),V(f,r,r+.22),Math.sin(_));as(m,p,V(f,-.3,.3)),m.position.set(Math.cos(_)*s,0,Math.sin(_)*s),o&&m.rotateX(o*V(f,.2,1)),d.add(m)}if(h){const g=Ye([[0,-.01,0],[.03,e*.37,.015],[.08,e*.72,.02]],.038,"#6f7b36",{endCap:!0});g.rotation.z=-.14,d.add(g)}return d}function Vg(i=5,t=.09,e=.042){const n=new ei;for(let s=0;s<i*2;s++){const r=s%2===0?t:e,o=s/(i*2)*Bt-Math.PI/2,a=Math.cos(o)*r,c=Math.sin(o)*r;s===0?n.moveTo(a,c):n.lineTo(a,c)}return n.closePath(),n}function Ga(i=.09,t=.042,e=.03,n=5){const s=Vg(n,i,t),r=new bi(s,{depth:e,bevelEnabled:!0,bevelThickness:e*.35,bevelSize:e*.4,bevelSegments:2,curveSegments:2});return r.center(),r}class Hg{constructor(t){this.canvas=t,this.renderer=new Eg({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});const e=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;this.pixelRatio=Math.min(window.devicePixelRatio||1,e?1.8:2),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.outputColorSpace=Xe,this.renderer.toneMapping=El,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=bl,Gg(this.renderer.capabilities.getMaxAnisotropy()),this.scene=new Hl,this.camera=new rn(32,1,.1,80),this.target=new P(0,-.02,0),this.plateTop=-1.28,this.baseDistance=10.2,this.camera.position.set(0,1.52,10.12),this.camera.lookAt(this.target),this.camera.layers.enable(1),this.scene.add(this.camera),this.controls=new Tg(this.camera,t),this.controls.target.copy(this.target),this.controls.enableDamping=!0,this.controls.dampingFactor=.075,this.controls.enablePan=!1,this.controls.enableZoom=!1,this.controls.rotateSpeed=.62,this.controls.autoRotateSpeed=.56,this.controls.minPolarAngle=Math.PI*.27,this.controls.maxPolarAngle=Math.PI*.515,this.controls.minDistance=4,this.controls.maxDistance=30,this.controls.update(),this.controls.saveState(),this._makeEnvironment(),this._makeLights(),this._makePlate(),this._makeDust(),this._ro=new ResizeObserver(()=>this.resize()),this._ro.observe(t.parentElement||t),this.resize()}_makeEnvironment(){const t=new da(this.renderer),e=new zg;this.envMap=t.fromScene(e,.04).texture,this.scene.environment=this.envMap,this.scene.environmentIntensity=.46,e.dispose?.(),t.dispose()}_makeLights(){const t=new Nf(16774889,9272168,.72);this.scene.add(t);const e=new pr(16773853,2.45);e.position.set(-3.8,7.2,5.4),e.castShadow=!0;const n=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;e.shadow.mapSize.set(n?1024:2048,n?1024:2048),e.shadow.camera.left=-4.2,e.shadow.camera.right=4.2,e.shadow.camera.top=4.6,e.shadow.camera.bottom=-4.2,e.shadow.camera.near=.5,e.shadow.camera.far=24,e.shadow.bias=-4e-4,e.shadow.normalBias=.035,e.shadow.radius=3,e.target.position.set(0,0,0),this.scene.add(e.target),this.scene.add(e);const s=new pr(16758175,1.65);s.position.set(4.5,3,-4.2),s.target.position.set(0,.1,0),this.scene.add(s.target),this.scene.add(s);const r=new pr(12180991,1.1);r.position.set(-4.6,2.3,-3.2),r.target.position.set(0,.1,0),this.scene.add(r.target),this.scene.add(r);const o=new pr(16771278,.52);o.position.set(4,1,5),o.target.position.set(0,0,0),this.scene.add(o.target),this.scene.add(o)}_makePlate(){const t=new Xt;t.position.y=this.plateTop;const e=[[0,-.3],[1.38,-.3],[1.62,-.285],[1.75,-.23],[1.84,-.15],[1.88,-.075],[1.875,-.02],[1.83,.035],[1.75,.06],[1.67,.053],[1.6,.028],[1.5,.008],[0,0]],n=new Ei(e.map(f=>new it(f[0],f[1])),128),s=new Ut({color:new It("#fff1df"),roughness:.235,clearcoat:.68,clearcoatRoughness:.2,sheen:.2,sheenColor:new It("#ffe5cb"),side:$e}),r=new ve(n,s);r.receiveShadow=!0,r.castShadow=!0,t.add(r);const o=new ve(new qe(1.3,1.43,.17,80,1),new Ut({color:new It("#e7cfb4"),roughness:.38,clearcoat:.3,clearcoatRoughness:.35}));o.position.y=-.36,o.castShadow=!0,t.add(o);const a=new ve(new Ne(1.595,.015,8,128),new te({color:new It("#e89b63"),roughness:.45}));a.rotation.x=Math.PI/2,a.position.y=.037,a.castShadow=!1,t.add(a);const c=new ve(new Ne(1.77,.008,8,128),new te({color:new It("#cfa887"),roughness:.5}));c.rotation.x=Math.PI/2,c.position.y=.071,c.castShadow=!1,t.add(c);const l=new Ns({color:6968380,transparent:!0,opacity:.28,depthWrite:!1}),h=new xi(.018,.075);for(let f=0;f<36;f++){const d=f/36*Math.PI*2,g=new ve(h,l),_=f%3===0;g.scale.y=_?1.3:.7,g.position.set(Math.cos(d)*1.68,.039,Math.sin(d)*1.68),g.rotation.x=-Math.PI/2,g.rotation.z=-d+Math.PI/2,g.castShadow=!1,t.add(g)}this.scene.add(t),this.plate=t;const u=new ve(new xi(18,18),new Df({opacity:.2,color:5979170}));u.rotation.x=-Math.PI/2,u.position.y=this.plateTop-.45,u.receiveShadow=!0,this.scene.add(u),this.ground=u}_makeDust(){const t=document.createElement("canvas");t.width=t.height=48;const e=t.getContext("2d"),n=e.createRadialGradient(24,24,0,24,24,24);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,255,255,0.75)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,48,48);const s=new Pa(t),r=34,o=new Float32Array(r*3);let a=9;const c=()=>(a=a*16807%2147483647,(a-1)/2147483646);for(let h=0;h<r;h++)o[h*3]=(c()-.5)*6.8,o[h*3+1]=-1.2+c()*4.6,o[h*3+2]=-3+c()*5;const l=new Ce;l.setAttribute("position",new an(o,3)),this.dust=new $u(l,new Wl({map:s,color:16762254,size:.075,sizeAttenuation:!0,transparent:!0,opacity:.42,depthWrite:!1,alphaTest:.01})),this.dustBase=o.slice(),this.scene.add(this.dust)}updateDust(t){if(!this.dust)return;const e=this.dust.geometry.attributes.position;for(let n=0;n<e.count;n++)e.setY(n,this.dustBase[n*3+1]+Math.sin(t*.22+n)*.11),e.setX(n,this.dustBase[n*3]+Math.sin(t*.12+n*1.7)*.08);e.needsUpdate=!0,this.dust.rotation.y=Math.sin(t*.04)*.08}resize(){const e=this.canvas.parentElement||document.body,n=Math.max(1,e.clientWidth),s=Math.max(1,e.clientHeight);if(this._w===n&&this._h===s&&this._dpr===this.renderer.getPixelRatio())return;this._w=n,this._h=s,this._dpr=this.renderer.getPixelRatio(),this.renderer.setSize(n,s,!1),this.camera.aspect=n/s;const r=Math.max(9.8,7.12/Math.max(.35,this.camera.aspect)),o=this.camera.position.clone().sub(this.controls.target);o.lengthSq()<.001&&o.set(0,1.52,10.12),o.normalize(),this.baseDistance=r,this.camera.position.copy(this.controls.target).addScaledVector(o,r),this.camera.updateProjectionMatrix(),this.controls.update()}setAutoRotate(t){this.controls.autoRotate=!!t}render(){this.renderer.render(this.scene,this.camera)}}const Wg=new P(0,1,0),Oe=new ye;function xr(i,t){const e=parseInt(i.slice(1,3),16),n=parseInt(i.slice(3,5),16),s=parseInt(i.slice(5,7),16);return`rgba(${e},${n},${s},${t})`}class Xg{constructor(t){this.stage=t,this.scene=t.scene,this.plateTop=t.plateTop,this.group=new Xt,this.scene.add(this.group),this.dropGeo=new Bs(1,1),this.chunkGeo=new Ia(1,0),this.starGeo=Ga(1,.44,.24,5),this.dropMat=new Ut({color:16777215,roughness:.13,metalness:0,clearcoat:.92,clearcoatRoughness:.15,transparent:!0,opacity:.94}),this.chunkMat=new te({color:16777215,roughness:.64,metalness:0}),this.starMat=new te({color:16777215,roughness:.24,metalness:.32,emissive:new It("#ffc862"),emissiveIntensity:.18}),this.batches=[],this.rings=[],this.decal=null,this.ringGeo=new Oa(.82,1,72)}_randColor(t,e=Math.random){return new It(t[Math.floor(e()*t.length)])}burst(t,e){const n=t.fx||{},s=n.drops&&n.drops.length?n.drops:["#ffb64a","#ffe7ac"],r=n.chunks&&n.chunks.length?n.chunks:[n.accent||"#c7713a"];this.clearDecal(),this._spawnDecal(t,e),this._spawnDrops(n.drops||s,n.dropCount||44,e),this._spawnChunks(n.chunks||r,n.chunkCount||16,e),n.starCount&&this._spawnStars(n.starCount,e,t.id),this._spawnRing(e,s[0],0,1,.55,.68),this._spawnRing(e,"#fff4d6",.06,1,.72,.36)}_spawnDrops(t,e,n){const s=new Bn(this.dropGeo,this.dropMat,e);s.castShadow=!0,s.receiveShadow=!1,s.frustumCulled=!1,s.renderOrder=2,this.group.add(s);const r=[];for(let o=0;o<e;o++){const a=Math.random()*Math.PI*2,c=.85+Math.random()*.15,l=1.2+Math.pow(Math.random(),.65)*5.5,h=V(Math.random,2.3,8.4),u=new P(n.x+(Math.random()-.5)*.38,n.y+(Math.random()-.35)*.5,n.z+(Math.random()-.45)*.38),f=new P(Math.cos(a)*l*c,h,Math.sin(a)*l*c+.5);r.push({p:u,v:f,size:V(Math.random,.025,.085)*(o%7===0?1.45:1),age:0,life:V(Math.random,.9,1.75),color:this._randColor(t).multiplyScalar(V(Math.random,.9,1.12)),bounces:0,base:Math.random()*6.28}),s.setColorAt(o,r[o].color)}s.instanceColor&&(s.instanceColor.needsUpdate=!0),this.batches.push({mesh:s,items:r,kind:"drop"})}_spawnChunks(t,e,n){const s=new Bn(this.chunkGeo,this.chunkMat,e);s.castShadow=!0,s.receiveShadow=!0,s.frustumCulled=!1,s.renderOrder=2,this.group.add(s);const r=[];for(let o=0;o<e;o++){const a=Math.random()*Math.PI*2,c=1+Math.random()*4.2,l=V(Math.random,2.1,6.9),h=new P(n.x+(Math.random()-.5)*.3,n.y+(Math.random()-.3)*.4,n.z+(Math.random()-.4)*.3),u=new P(Math.cos(a)*c,l,Math.sin(a)*c),f=new pn().setFromEuler(new ln(Math.random()*6,Math.random()*6,Math.random()*6));r.push({p:h,v:u,q:f,spin:new P((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12),size:V(Math.random,.045,.125)*(o%6===0?1.35:1),age:0,life:V(Math.random,1.1,2),color:this._randColor(t).multiplyScalar(V(Math.random,.85,1.1)),bounces:0}),s.setColorAt(o,r[o].color)}s.instanceColor&&(s.instanceColor.needsUpdate=!0),this.batches.push({mesh:s,items:r,kind:"chunk"})}_spawnStars(t,e,n){const s=new Bn(this.starGeo,this.starMat,t);s.castShadow=!1,s.receiveShadow=!1,s.frustumCulled=!1,s.renderOrder=3,this.group.add(s);const r=n==="peachSoda"?["#fff2c2","#ffe15f","#ffffff","#ffc5d4"]:["#ffd45a","#fff5cf","#ffacbd","#fff5cf"],o=[];for(let a=0;a<t;a++){const c=Math.random()*Math.PI*2,l=1.4+Math.random()*4.3,h=V(Math.random,3.2,8),u=new P(e.x+(Math.random()-.5)*.35,e.y+(Math.random()-.3)*.4,e.z+(Math.random()-.4)*.35),f=new P(Math.cos(c)*l,h,Math.sin(c)*l),d=new pn().setFromEuler(new ln(Math.random()*6,Math.random()*6,Math.random()*6));o.push({p:u,v:f,q:d,spin:new P((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),size:V(Math.random,.045,.1),age:0,life:V(Math.random,1.25,2.15),color:new It(r[a%r.length]),bounces:0}),s.setColorAt(a,o[a].color)}s.instanceColor&&(s.instanceColor.needsUpdate=!0),this.batches.push({mesh:s,items:o,kind:"star"})}_spawnRing(t,e,n,s,r,o){const a=new Ns({color:new It(e),transparent:!0,opacity:0,depthWrite:!1,side:$e,blending:So,toneMapped:!1}),c=new ve(this.ringGeo,a);c.rotation.x=-Math.PI/2,c.position.set(t.x,this.plateTop+.045,t.z),c.scale.setScalar(s),c.renderOrder=2,this.group.add(c),this.rings.push({mesh:c,mat:a,age:-n,life:o,fromScale:s,toScale:r})}_spawnDecal(t,e){const n=document.createElement("canvas");n.width=n.height=512;const s=n.getContext("2d"),r=t.fx?.drops||["#ffb64a"],o=r[0],a=r[1%r.length],c=Math.random;s.clearRect(0,0,512,512),s.translate(256,256);const l=9+Math.floor(c()*5);for(let d=0;d<l;d++){const g=c()*Math.PI*2,_=c()*116,m=34+c()*78,p=Math.cos(g)*_,x=Math.sin(g)*_*.91,M=s.createRadialGradient(p,x,0,p,x,m),v=d%3===0?a:o;M.addColorStop(0,xr(v,.78)),M.addColorStop(.72,xr(v,.62)),M.addColorStop(1,xr(v,0)),s.fillStyle=M,s.beginPath(),s.ellipse(p,x,m*(.8+c()*.4),m*(.78+c()*.35),c()*3.14,0,Math.PI*2),s.fill()}for(let d=0;d<44;d++){const g=c()*Math.PI*2,_=65+Math.pow(c(),.72)*180,m=2.5+c()*14,p=d%4===0?a:o;s.fillStyle=xr(p,.42+c()*.4),s.beginPath(),s.ellipse(Math.cos(g)*_,Math.sin(g)*_*.93,m*(.8+c()*.7),m*(.6+c()*.55),c()*3.14,0,Math.PI*2),s.fill()}s.setTransform(1,0,0,1,0,0);const h=new Pa(n);h.colorSpace=Xe,h.anisotropy=this.stage.renderer.capabilities.getMaxAnisotropy();const u=new te({map:h,transparent:!0,opacity:.86,roughness:.22,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),f=new ve(new xi(3.2,3.2),u);f.rotation.x=-Math.PI/2,f.rotation.z=Math.random()*6.28,f.position.set(e.x,this.plateTop+.012,e.z),f.renderOrder=1,f.receiveShadow=!0,f.castShadow=!1,this.group.add(f),this.decal={mesh:f,mat:u,tex:h,age:0,fading:!1,opacity:.86}}fadeDecal(t=.5){this.decal&&(this.decal.fading=!0,this.decal.fadeTime=0,this.decal.fadeDuration=t)}clearDecal(){this.decal&&(this.group.remove(this.decal.mesh),this.decal.mat.dispose(),this.decal.tex.dispose(),this.decal.mesh.geometry.dispose(),this.decal=null)}update(t){for(const e of this.batches){let n=0;const{mesh:s,items:r,kind:o}=e;for(let a=0;a<r.length;a++){const c=r[a];if(c.dead)continue;if(c.age+=t,c.age>=c.life){c.dead=!0,Oe.position.set(0,-50,0),Oe.quaternion.identity(),Oe.scale.setScalar(1e-4),Oe.updateMatrix(),s.setMatrixAt(a,Oe.matrix);continue}n++,c.v.y-=(o==="star"?8.3:o==="chunk"?11.2:10.2)*t,c.v.multiplyScalar(Math.pow(o==="chunk"?.55:.25,t)),c.p.addScaledVector(c.v,t);const l=Math.hypot(c.p.x,c.p.z),h=this.plateTop+c.size*.6;if(l<1.86&&c.p.y<h&&c.v.y<0)c.p.y=h,c.bounces<(o==="chunk"?2:1)?(c.bounces++,c.v.y*=-.33,c.v.x*=.62,c.v.z*=.62):(c.v.y=0,c.v.x*=.82,c.v.z*=.82),o==="chunk"&&c.spin.multiplyScalar(.72);else if(c.p.y<-3.8){c.dead=!0,Oe.position.set(0,-50,0),Oe.scale.setScalar(1e-4),Oe.updateMatrix(),s.setMatrixAt(a,Oe.matrix);continue}const u=Ae((c.life-c.age)/.22);let f=c.size*u;if(o==="drop"){const d=c.v.length(),g=c.v.clone().normalize();Oe.quaternion.setFromUnitVectors(Wg,g),Oe.position.copy(c.p),Oe.scale.set(f,f*(1+Math.min(1.3,d*.11)),f)}else{if(c.spin){const d=c.spin.length()*t;if(d>1e-5){const g=new pn().setFromAxisAngle(c.spin.clone().normalize(),d);c.q.premultiply(g)}}Oe.quaternion.copy(c.q),Oe.position.copy(c.p),Oe.scale.setScalar(f)}Oe.updateMatrix(),s.setMatrixAt(a,Oe.matrix)}s.instanceMatrix.needsUpdate=!0,n===0&&(e.dead=!0)}for(let e=this.batches.length-1;e>=0;e--)if(this.batches[e].dead){const n=this.batches[e];this.group.remove(n.mesh),n.mesh.dispose(),this.batches.splice(e,1)}for(let e=this.rings.length-1;e>=0;e--){const n=this.rings[e];if(n.age+=t,n.age<0)continue;const s=Ae(n.age/n.life);n.mesh.scale.setScalar(n.fromScale+(n.toScale-n.fromScale)*(1-Math.pow(1-s,2.2))),n.mat.opacity=(1-s)*.68,s>=1&&(this.group.remove(n.mesh),n.mat.dispose(),this.rings.splice(e,1))}if(this.decal){const e=this.decal;if(e.age+=t,e.fading){e.fadeTime+=t;const n=Ae(1-e.fadeTime/e.fadeDuration);e.mat.opacity=e.opacity*n,n<=0&&this.clearDecal()}}}clearAll(){for(const t of this.batches)this.group.remove(t.mesh),t.mesh.dispose();this.batches=[];for(const t of this.rings)this.group.remove(t.mesh),t.mat.dispose();this.rings=[],this.clearDecal()}}const Mo=new Map,Qe=(i,t)=>(Mo.has(i)||Mo.set(i,t()),Mo.get(i));function Mr(i,t,e){const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)}function Va(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o);return cn(cn(Mr(n,s,e),Mr(n+1,s,e),a),cn(Mr(n,s+1,e),Mr(n+1,s+1,e),a),c)}function $n(i,t,e,n=4){let s=0,r=.5,o=1,a=0;for(let c=0;c<n;c++)s+=r*Va(i*o,t*o,e+c*3.7),a+=r,r*=.5,o*=2.03;return s/a}function Gs(i,t,e){return Qe("bump-"+i,()=>Je(t,t,(n,s,r)=>{const o=n.createImageData(s,r);for(let a=0;a<r;a++)for(let c=0;c<s;c++){const l=Ae(e(c/s,a/r,c,a))*255,h=(a*s+c)*4;o.data[h]=l,o.data[h+1]=l,o.data[h+2]=l,o.data[h+3]=255}n.putImageData(o,0,0)},{srgb:!1,wrapS:!0,wrapT:!0}))}function uh(){return Gs("citrus",256,(i,t)=>.52+.16*($n(i*17,t*17,2,3)-.5)+.28*Math.pow(Va(i*91,t*91,7),6))}function Ha(){return Gs("fuzz",256,(i,t)=>.5+.25*($n(i*110,t*110,5,2)-.5)+.1*($n(i*21,t*21,8,3)-.5))}function ss(){return Gs("crunch",256,(i,t)=>.5+.38*($n(i*27,t*27,11,4)-.5)+.22*($n(i*76,t*76,3,2)-.5))}function fh(){return Gs("meat",256,(i,t)=>.5+.34*($n(i*31,t*31,17,4)-.5)+.16*(Va(i*85,t*85,2)-.5))}function ls(){return Gs("skin",256,(i,t)=>.5+.3*($n(i*22,t*22,24,4)-.5)+.2*($n(i*65,t*65,1,2)-.5))}function qg(){return Qe("map-watermelon",()=>Je(1024,512,(i,t,e)=>{const n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#4c9846"),n.addColorStop(.42,"#72b657"),n.addColorStop(.7,"#4f9f47"),n.addColorStop(1,"#2d723c"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=Se(31);for(let a=0;a<70;a++){const c=s()*t,l=s()*e,h=V(s,18,95),u=i.createRadialGradient(c,l,0,c,l,h);u.addColorStop(0,s()>.5?"rgba(191,220,123,0.16)":"rgba(14,57,30,0.13)"),u.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=u,i.fillRect(c-h,l-h,h*2,h*2)}const r=(a,c,l,h,u)=>{for(let f=-t;f<=t;f+=t){i.beginPath();for(let d=0;d<=e+8;d+=8){const g=d/e,_=Math.sin(g*Bt*3+h)*9+Math.sin(g*Bt*7+h*1.6)*4,m=c*.5*(.82+.18*Math.sin(g*Bt*5+h*.7)),p=a+f+_-m-(u?Math.sin(d*.31+h)*2:0);d===0?i.moveTo(p,d):i.lineTo(p,d)}for(let d=e+8;d>=0;d-=8){const g=d/e,_=Math.sin(g*Bt*3+h)*9+Math.sin(g*Bt*7+h*1.6)*4,m=c*.5*(.82+.18*Math.sin(g*Bt*5+h*.7));i.lineTo(a+f+_+m+(u?Math.sin(d*.27+h)*2:0),d)}i.closePath(),i.fillStyle=l,i.fill()}},o=13;for(let a=0;a<o;a++){const c=(a+.25)*t/o,l=a*1.73;r(c+18,t/o*.45,"rgba(13,62,33,0.94)",l,!0),r(c+12,t/o*.42,"rgba(11,53,28,0.4)",l+.2,!1),r(c+t/o*.5,6,"rgba(22,86,45,0.56)",l+2.4,!1)}i.save(),i.globalAlpha=.1,i.fillStyle="#fff2b4";for(let a=0;a<700;a++)i.fillRect(s()*t,s()*e,V(s,1,2.4),V(s,.7,1.6));i.restore()}))}function Yg(){return Qe("map-peach",()=>Je(512,512,(i,t,e)=>{const n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#ff5f73"),n.addColorStop(.22,"#ff7e79"),n.addColorStop(.54,"#ffa083"),n.addColorStop(.82,"#ffc28e"),n.addColorStop(1,"#ffd8a4"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=Se(61);for(let o=0;o<36;o++){const a=s()*t,c=s()*e,l=V(s,40,135),h=i.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,s()>.45?"rgba(255,63,96,0.21)":"rgba(255,239,188,0.14)"),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.fillRect(a-l,c-l,l*2,l*2)}const r=i.createRadialGradient(t*.5,20,0,t*.5,20,130);r.addColorStop(0,"rgba(255,241,188,0.68)"),r.addColorStop(1,"rgba(255,241,188,0)"),i.fillStyle=r,i.fillRect(0,0,t,170);for(let o=0;o<900;o++){i.fillStyle=s()>.45?"rgba(210,95,73,0.15)":"rgba(255,247,224,0.24)";const a=V(s,.6,2.2);i.fillRect(s()*t,s()*e,a,a)}for(let o=0;o<25;o++){const a=s()*t;i.beginPath(),i.strokeStyle="rgba(255,212,171,0.23)",i.lineWidth=V(s,3,12),i.moveTo(a,e*.18),i.bezierCurveTo(a+20,e*.36,a-20,e*.61,a+8,e*.96),i.stroke()}},{wrapS:!0}))}function jg(){return Qe("map-apple",()=>Je(512,512,(i,t,e)=>{const n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#e74a32"),n.addColorStop(.16,"#d61e2b"),n.addColorStop(.55,"#c41125"),n.addColorStop(.84,"#d9382b"),n.addColorStop(1,"#ae2b25"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=Se(12);for(let o=0;o<42;o++){const a=s()*t;i.beginPath();for(let c=-10;c<=e+10;c+=12){const l=a+Math.sin(c*.018+o)*19+Math.sin(c*.05+o*2)*5;c===-10?i.moveTo(l,c):i.lineTo(l,c)}i.strokeStyle=s()>.35?`rgba(255,176,83,${V(s,.05,.18)})`:`rgba(255,226,144,${V(s,.04,.12)})`,i.lineWidth=V(s,2,12),i.stroke()}const r=i.createRadialGradient(t*.5,8,0,t*.5,8,150);r.addColorStop(0,"rgba(231,203,89,0.82)"),r.addColorStop(.55,"rgba(224,176,59,0.28)"),r.addColorStop(1,"rgba(200,90,35,0)"),i.fillStyle=r,i.fillRect(0,0,t,175);for(let o=0;o<470;o++){i.fillStyle=s()>.5?"rgba(255,208,116,0.34)":"rgba(83,11,10,0.15)";const a=V(s,.6,2.4);i.fillRect(s()*t,s()*e,a,a)}i.fillStyle="rgba(255,156,102,0.13)",i.fillRect(t*.15,0,65,e)},{wrapS:!0}))}function Zg(){return Qe("map-steak",()=>Je(512,512,(i,t,e)=>{const n=i.createRadialGradient(t*.44,e*.4,20,t*.5,e*.5,t*.72);n.addColorStop(0,"#da5a53"),n.addColorStop(.45,"#c33e42"),n.addColorStop(.78,"#a92e39"),n.addColorStop(1,"#8f2531"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=Se(42);for(let o=0;o<50;o++){const a=s()*t,c=s()*e,l=V(s,16,110),h=i.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,s()>.5?"rgba(255,140,122,0.13)":"rgba(86,15,30,0.15)"),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.fillRect(a-l,c-l,l*2,l*2)}const r=(o,a,c,l,h,u,f="#ffe5cc")=>{i.beginPath();for(let d=-30;d<=t+30;d+=8){const g=o+Math.sin(d*c+l)*a+Math.sin(d*c*2.1+l*1.8)*a*.35;d===-30?i.moveTo(d,g):i.lineTo(d,g)}i.strokeStyle=f,i.globalAlpha=u*V(s,.75,1.05),i.lineWidth=h,i.lineCap="round",i.stroke(),i.globalAlpha=1};for(let o=0;o<30;o++)r(V(s,30,e-30),V(s,7,20),V(s,.018,.04),s()*Bt,V(s,2.2,11),V(s,.45,.86));for(let o=0;o<20;o++)r(V(s,20,e-20),V(s,4,12),V(s,.03,.07),s()*Bt,V(s,.8,2.4),V(s,.28,.55),"#ffd8c0");for(let o=0;o<85;o++){i.fillStyle=s()>.2?"rgba(255,240,214,0.8)":"rgba(41,19,17,0.8)";const a=V(s,1,3.1);i.beginPath(),i.ellipse(s()*t,s()*e,a,a*V(s,.5,1.2),s()*3,0,Bt),i.fill()}}))}function Kg(){return Qe("map-sausage",()=>Je(512,128,(i,t,e)=>{const n=i.createLinearGradient(0,0,t,0);n.addColorStop(0,"#81361f"),n.addColorStop(.14,"#b3532e"),n.addColorStop(.5,"#c46339"),n.addColorStop(.86,"#b04c2a"),n.addColorStop(1,"#7c321c"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=Se(8);for(let o=0;o<17;o++){const a=30+o*27+V(s,-8,8);i.save(),i.translate(a,e/2),i.rotate(.32);const c=i.createLinearGradient(-18,0,18,0);c.addColorStop(0,"rgba(57,27,16,0)"),c.addColorStop(.45,"rgba(54,24,14,0.62)"),c.addColorStop(.55,"rgba(54,24,14,0.62)"),c.addColorStop(1,"rgba(57,27,16,0)"),i.fillStyle=c,i.fillRect(-19,-120,38,240),i.restore()}for(let o=0;o<120;o++)i.fillStyle=s()>.55?"rgba(247,190,118,0.38)":"rgba(82,31,19,0.4)",i.beginPath(),i.arc(s()*t,s()*e,V(s,.5,2.2),0,Bt),i.fill();const r=i.createLinearGradient(0,0,0,e);r.addColorStop(0,"rgba(48,20,12,0.22)"),r.addColorStop(.22,"rgba(255,190,130,0.14)"),r.addColorStop(.65,"rgba(255,255,255,0)"),r.addColorStop(1,"rgba(40,17,11,0.38)"),i.fillStyle=r,i.fillRect(0,0,t,e)}))}function $g(){return Qe("map-bacon",()=>Je(512,128,(i,t,e)=>{const n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#752824"),n.addColorStop(.12,"#a83a33"),n.addColorStop(.5,"#c04b3f"),n.addColorStop(.88,"#9e3931"),n.addColorStop(1,"#6c2522"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=Se(53);for(let r=0;r<8;r++){const o=10+r*15+V(s,-3,3);for(let a=0;a<3;a++){i.beginPath();for(let c=-20;c<=t+20;c+=7){const l=o+Math.sin(c*.026+r*1.9)*V(s,3,7)+Math.sin(c*.067+r)*2.2;c===-20?i.moveTo(c,l):i.lineTo(c,l)}i.strokeStyle=a===0?"rgba(255,224,193,0.78)":"rgba(255,183,156,0.25)",i.lineWidth=a===0?V(s,3,8):V(s,5,11),i.lineCap="round",i.stroke()}}for(let r=0;r<40;r++){const o=s()*t,a=s()*e;i.strokeStyle="rgba(255,222,193,0.45)",i.lineWidth=V(s,1,3),i.beginPath(),i.moveTo(o,a),i.lineTo(o+V(s,4,26),a+V(s,1,6)),i.stroke()}}))}function Jg(){return Qe("map-teaegg",()=>Je(512,512,(i,t,e)=>{const n=i.createLinearGradient(0,0,t,e);n.addColorStop(0,"#9b6636"),n.addColorStop(.45,"#bb834c"),n.addColorStop(.78,"#a46a38"),n.addColorStop(1,"#87542a"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=Se(19);for(let o=0;o<34;o++){const a=s()*t,c=s()*e,l=V(s,20,92),h=i.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,s()>.4?"rgba(242,209,150,0.28)":"rgba(64,36,18,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.fillRect(a-l,c-l,l*2,l*2)}const r=(o,a,c,l,h,u)=>{let f=o,d=a,g=c;for(let _=0;_<l;_++){const m=f+Math.cos(g)*V(s,13,27),p=d+Math.sin(g)*V(s,13,27);i.beginPath(),i.moveTo(f,d),i.lineTo(m,p),i.strokeStyle=`rgba(65,35,18,${V(s,.55,.88)})`,i.lineWidth=Math.max(.8,h*(1-_/(l+2))),i.lineCap="round",i.stroke(),u>0&&s()<.32&&r(m,p,g+(s()>.5?1:-1)*V(s,.55,1.1),Math.floor(l*.45),h*.65,u-1),f=m,d=p,g+=V(s,-.62,.62)}};for(let o=0;o<15;o++)r(s()*t,s()*e,s()*Bt,Math.floor(V(s,4,9)),V(s,2,5),2);i.save(),i.globalAlpha=.16,i.fillStyle="#ffe4af";for(let o=0;o<240;o++)i.fillRect(s()*t,s()*e,V(s,1,2.5),V(s,1,2.5));i.restore()}))}function Qg(){return Qe("map-duckegg",()=>Je(512,512,(i,t,e)=>{const n=i.createLinearGradient(0,0,t,e);n.addColorStop(0,"#dceee1"),n.addColorStop(.42,"#c2e0d4"),n.addColorStop(.8,"#b6d6ce"),n.addColorStop(1,"#99bdb7"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=Se(72);for(let r=0;r<28;r++){const o=s()*t,a=s()*e,c=V(s,30,115),l=i.createRadialGradient(o,a,0,o,a,c);l.addColorStop(0,s()>.5?"rgba(246,255,239,0.3)":"rgba(78,118,113,0.14)"),l.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=l,i.fillRect(o-c,a-c,c*2,c*2)}for(let r=0;r<150;r++){const o=s()*t,a=s()*e;i.fillStyle=s()>.35?"rgba(95,119,106,0.3)":"rgba(249,247,218,0.45)",i.beginPath(),i.ellipse(o,a,V(s,.7,3.2),V(s,.6,2.4),s()*3,0,Bt),i.fill()}}))}function t_(){return Qe("map-quail",()=>Je(512,512,(i,t,e)=>{const n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#f3e6cd"),n.addColorStop(.55,"#e6d0ad"),n.addColorStop(1,"#cfb488"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=Se(36);for(let r=0;r<64;r++){const o=s()*t,a=s()*e,c=V(s,6,27);i.fillStyle=`rgba(${Math.floor(V(s,62,112))},${Math.floor(V(s,39,69))},${Math.floor(V(s,22,43))},${V(s,.32,.68)})`,i.beginPath(),i.ellipse(o,a,c*V(s,.55,1.3),c*V(s,.6,1.25),s()*3,0,Bt),i.fill()}for(let r=0;r<160;r++)i.fillStyle="rgba(74,48,29,0.45)",i.beginPath(),i.arc(s()*t,s()*e,V(s,.6,2.6),0,Bt),i.fill()}))}function hl(){return Qe("map-ramenegg",()=>Je(512,512,(i,t,e)=>{i.fillStyle="#fff9eb",i.fillRect(0,0,t,e);const n=i.createRadialGradient(t/2,e/2,80,t/2,e/2,242);n.addColorStop(0,"rgba(255,228,154,0.82)"),n.addColorStop(.65,"rgba(255,236,188,0.44)"),n.addColorStop(1,"rgba(255,250,238,0)"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=i.createRadialGradient(t*.47,e*.44,6,t/2,e/2,166);s.addColorStop(0,"#e95f0e"),s.addColorStop(.22,"#f16d13"),s.addColorStop(.6,"#f48a1c"),s.addColorStop(.84,"#f7a832"),s.addColorStop(.94,"#fbc44e"),s.addColorStop(1,"rgba(251,212,130,0.15)"),i.fillStyle=s,i.beginPath(),i.arc(t/2,e/2,172,0,Bt),i.fill();const r=i.createRadialGradient(t*.41,e*.35,0,t*.41,e*.35,65);r.addColorStop(0,"rgba(255,239,193,0.7)"),r.addColorStop(1,"rgba(255,239,193,0)"),i.fillStyle=r,i.beginPath(),i.arc(t*.41,e*.35,65,0,Bt),i.fill(),i.strokeStyle="rgba(212,103,23,0.28)",i.lineWidth=5,i.beginPath(),i.ellipse(t/2,e/2,166,164,0,0,Bt),i.stroke()}))}function e_(){return Qe("map-kiwi",()=>Je(512,512,(i,t,e)=>{const n=t/2,s=e/2;i.fillStyle="#73522f",i.fillRect(0,0,t,e);const r=i.createRadialGradient(n,s,8,n,s,250);r.addColorStop(0,"#fff6d6"),r.addColorStop(.13,"#f5efbf"),r.addColorStop(.19,"#e9eb95"),r.addColorStop(.28,"#c6dc68"),r.addColorStop(.55,"#8ebf46"),r.addColorStop(.82,"#6ca237"),r.addColorStop(.95,"#4f812d"),r.addColorStop(1,"#4b3a25"),i.beginPath(),i.ellipse(n,s,250,250,0,0,Bt),i.fill(),i.fillStyle=r,i.fill();const o=Se(28);for(let c=0;c<54;c++){const l=c/54*Bt+V(o,-.05,.05),h=V(o,50,68),u=V(o,195,232);i.beginPath(),i.moveTo(n+Math.cos(l)*h,s+Math.sin(l)*h),i.lineTo(n+Math.cos(l+V(o,-.045,.045))*u,s+Math.sin(l)*u),i.strokeStyle=c%3===0?"rgba(243,244,181,0.52)":"rgba(219,237,122,0.28)",i.lineWidth=V(o,2,7),i.lineCap="round",i.stroke()}for(let c=0;c<32;c++){const l=c/32*Bt+.08,h=V(o,108,150),u=n+Math.cos(l)*h,f=s+Math.sin(l)*h;i.save(),i.translate(u,f),i.rotate(l+.2),i.fillStyle="#221c15",i.beginPath(),i.ellipse(0,0,V(o,3.8,6.2),V(o,8,11),0,0,Bt),i.fill(),i.fillStyle="rgba(255,255,255,0.22)",i.beginPath(),i.ellipse(-1.5,-2.5,1.3,3,0,0,Bt),i.fill(),i.restore()}const a=i.createRadialGradient(n-12,s-15,2,n,s,63);a.addColorStop(0,"#fffce9"),a.addColorStop(.72,"#f6efc2"),a.addColorStop(1,"rgba(242,236,176,0)"),i.fillStyle=a,i.beginPath(),i.arc(n,s,64,0,Bt),i.fill()}))}function rs(){return Qe("wood",()=>Je(256,256,(i,t,e)=>{i.fillStyle="#c48e56",i.fillRect(0,0,t,e);const n=Se(17);for(let s=0;s<65;s++){const r=n()*e;i.beginPath();for(let o=0;o<=t;o+=8){const a=r+Math.sin((o+s*29)*.03)*5+Math.sin(o*.08+s)*2;o===0?i.moveTo(o,a):i.lineTo(o,a)}i.strokeStyle=s%3===0?"rgba(89,49,17,0.24)":"rgba(251,220,166,0.22)",i.lineWidth=V(n,.7,4),i.stroke()}for(let s=0;s<4;s++){const r=n()*t,o=n()*e;for(let a=0;a<5;a++)i.strokeStyle=`rgba(83,46,18,${.14+a*.03})`,i.lineWidth=1.2,i.beginPath(),i.ellipse(r,o,7+a*4.5,3+a*2.2,.25,0,Bt),i.stroke()}},{repeat:[1,1]}))}function n_(){return Qe("map-crust",()=>Je(512,512,(i,t,e)=>{const n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#d89539"),n.addColorStop(.36,"#c2802f"),n.addColorStop(.75,"#a36023"),n.addColorStop(1,"#8d4b1f"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=Se(45);for(let r=0;r<24;r++){const o=s()*t,a=s()*e,c=V(s,30,130),l=i.createRadialGradient(o,a,0,o,a,c);l.addColorStop(0,s()>.5?"rgba(244,187,94,0.36)":"rgba(113,58,19,0.28)"),l.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=l,i.fillRect(o-c,a-c,c*2,c*2)}for(let r=0;r<300;r++)i.fillStyle=s()>.5?"rgba(76,39,16,0.34)":"rgba(255,222,149,0.34)",i.beginPath(),i.ellipse(s()*t,s()*e,V(s,1,7),V(s,1,5),s()*3,0,Bt),i.fill()}))}const mi=i=>new It(i),i_=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2;function Vi(i,t,e){for(let n=0;n<t.length-1;n++)if(i<=t[n+1]){const s=(i-t[n])/(t[n+1]-t[n]);return cn(e[n],e[n+1],i_(Ae(s)))}return e[e.length-1]}function Wa(i){return i.traverse(t=>{t.isMesh&&(t.castShadow=!1,t.receiveShadow=!1,t.frustumCulled=!1)}),i}function s_(){const i=new Xt,t=new Ut({map:rs(),roughness:.46,clearcoat:.25,clearcoatRoughness:.35}),e=new te({color:mi("#684427"),roughness:.58}),n=new te({color:mi("#ead5a8"),roughness:.85}),s=mt(new qe(.062,.083,1.74,20,1),t,{castShadow:!1,receiveShadow:!1});s.position.y=.87,i.add(s);for(let a=0;a<4;a++){const c=mt(new Ne(.078+(a<2?0:-.01),.014,6,24),e,{castShadow:!1,receiveShadow:!1});c.rotation.x=Math.PI/2,c.position.y=.12+a*.08,i.add(c)}const r=new qe(.29,.29,.95,44,1);r.rotateZ(Math.PI/2);const o=mt(r,t,{castShadow:!1,receiveShadow:!1});o.position.y=1.76,i.add(o);for(const a of[-.4,.4]){const c=mt(new Ne(.292,.018,8,40),e,{castShadow:!1,receiveShadow:!1});c.rotation.y=Math.PI/2,c.position.set(a,1.76,0),i.add(c)}for(let a=0;a<3;a++){const c=mt(new Ne(.3,.018,8,40),n,{castShadow:!1,receiveShadow:!1});c.rotation.y=Math.PI/2,c.position.set(-.035+a*.035,1.76,0),i.add(c)}return Wa(i)}function r_(){const i=new Xt,t=new Ut({map:rs(),roughness:.5,clearcoat:.16,clearcoatRoughness:.4}),e=new Ut({color:mi("#55535a"),roughness:.29,metalness:.82,clearcoat:.3,clearcoatRoughness:.28}),n=new te({color:mi("#8f8b8d"),roughness:.25,metalness:.86}),s=new te({color:mi("#2d2723"),roughness:.72}),r=mt(new qe(.064,.082,2.01,20,1),t,{castShadow:!1,receiveShadow:!1});r.position.y=1.005,i.add(r);const o=mt(new qe(.085,.098,.54,20,1),s,{castShadow:!1,receiveShadow:!1});o.position.y=.34,i.add(o);for(let u=0;u<7;u++){const f=mt(new Ne(.095,.012,6,24),s,{castShadow:!1,receiveShadow:!1});f.rotation.x=Math.PI/2,f.position.y=.14+u*.065,f.scale.setScalar(1-u*.006),i.add(f)}const a=mt(new Qt(.085,16,10),n,{castShadow:!1,receiveShadow:!1});a.position.y=.055,a.scale.y=.55,i.add(a);const c=new qe(.37,.37,1.06,48,1);c.rotateZ(Math.PI/2);const l=mt(c,e,{castShadow:!1,receiveShadow:!1});l.position.y=1.95,i.add(l);for(const u of[-.475,.475]){const f=mt(new Ne(.374,.037,10,48),n,{castShadow:!1,receiveShadow:!1});f.rotation.y=Math.PI/2,f.position.set(u,1.95,0),i.add(f)}for(const u of[-.17,.17]){const f=mt(new Ne(.376,.025,8,48),s,{castShadow:!1,receiveShadow:!1});f.rotation.y=Math.PI/2,f.position.set(u,1.95,0),i.add(f)}const h=mt(new qe(.135,.15,.18,20,1),e,{castShadow:!1,receiveShadow:!1});return h.position.y=1.72,i.add(h),Wa(i)}function o_(){const i=new Xt,t=new Ut({map:rs(),roughness:.43,clearcoat:.27,clearcoatRoughness:.32}),e=new Ut({color:mi("#f2d5a6"),roughness:.45,clearcoat:.2,clearcoatRoughness:.4,map:rs()}),n=new te({color:mi("#fff7e8"),roughness:.9,transparent:!0,opacity:.75}),s=new qe(.25,.25,1.2,40,1);s.rotateZ(Math.PI/2);const r=mt(s,t,{castShadow:!1,receiveShadow:!1});i.add(r);for(const o of[-.765,.765]){const a=new qe(.083,.105,.34,20,1);a.rotateZ(Math.PI/2);const c=mt(a,t,{castShadow:!1,receiveShadow:!1});c.position.x=o,i.add(c);const l=mt(new Qt(.125,20,14),t,{castShadow:!1,receiveShadow:!1});l.position.x=Math.sign(o)*.955,l.scale.set(.8,.96,.96),i.add(l)}for(const o of[-.59,.59]){const a=mt(new Ne(.255,.03,8,36),e,{castShadow:!1,receiveShadow:!1});a.rotation.y=Math.PI/2,a.position.x=o,i.add(a)}for(let o=0;o<13;o++){const a=o*2.1%6.28,c=.252,l=mt(new Qt(.03,8,6),n,{castShadow:!1,receiveShadow:!1});l.position.set(-.48+o%5*.23,Math.cos(a)*c,Math.sin(a)*c),l.scale.set(2.3,.28,.7),l.rotation.x=a,i.add(l)}return Wa(i)}class a_{constructor(t){this.stage=t,this.camera=t.camera,this.root=new Xt,this.root.name="tool-rig",this.camera.add(this.root),this.groups={mallet:s_(),sledge:r_(),roller:o_()};for(const e of Object.keys(this.groups))this.groups[e].visible=!1,this.root.add(this.groups[e]);this.restRot={mallet:-.18,sledge:-.23,roller:-.98},this.tool="hand",this.time=0,this.rolling=!1,this.hit=null,this._appear=0,this._lastAspect=0,this.baseX=.8,this.baseY=-.65,this.halfW=1.3,this.baseScale=.55}_layout(){const t=this.camera,n=Math.tan(Ul.degToRad(t.fov/2))*6.2,s=n*t.aspect;this.halfH=n,this.halfW=s,this.baseX=Math.min(s*.6,1.55),this.baseY=-n*.36,this.baseScale=Ae(n*.31,.46,.64),this._lastAspect=t.aspect}setTool(t){this.cancelHit(),this.rolling=!1,this.tool=t;for(const e of Object.keys(this.groups))this.groups[e].visible=e===t;this._appear=0}setRolling(t){this.rolling=!!t,this.tool!=="roller"&&(this.rolling=!1)}playHit(t,e){return this.hit||!this.groups[t]?!1:(t==="mallet"?this.hit={tool:t,time:0,dur:.58,impactAt:.43,done:!1,cb:e}:this.hit={tool:t,time:0,dur:.72,impactAt:.52,done:!1,cb:e},!0)}cancelHit(){this.hit=null}get busy(){return!!this.hit}update(t){this.time+=t,Math.abs(this.camera.aspect-this._lastAspect)>5e-4&&this._layout();const e=this.groups[this.tool];if(!e){this.root.visible=!1;return}this.root.visible=!0,this._appear=Math.min(1,this._appear+t*5);const n=1+(1-Math.pow(this._appear,.6))*1e-4;let s=this.baseX,r=this.baseY,o=this.restRot[this.tool],a=0,c=0;for(const h of Object.keys(this.groups)){const u=this.groups[h];h===this.tool&&(u.rotation.set(0,0,this.restRot[h]),u.position.set(0,0,0))}if(this.tool==="roller"&&this.rolling){const h=Math.sin(this.time*7.4),u=.5+.5*h;s=-this.halfW*.44+this.halfW*.91*u,r=this.baseY+this.halfH*.06+Math.abs(h)*this.halfH*.035,o=-1.05+h*.05}else if(this.hit){const h=this.hit;h.time+=t;const u=Ae(h.time/h.dur);if(h.tool==="mallet"?(o=Vi(u,[0,.25,.38,.43,.58,.7,1],[this.restRot.mallet,this.restRot.mallet-.3,.56,.62,.5,.34,this.restRot.mallet]),a=Vi(u,[0,.25,.38,.43,.6,1],[0,.04,-.08,-.13,-.1,0]),c=Vi(u,[0,.25,.38,.43,.56,.7,1],[0,.08,-.1,-.18,-.15,-.07,0])):(o=Vi(u,[0,.32,.47,.52,.64,.78,1],[this.restRot.sledge,this.restRot.sledge-.52,.76,.82,.62,.34,this.restRot.sledge]),a=Vi(u,[0,.32,.47,.52,.66,1],[0,.06,-.16,-.25,-.17,0]),c=Vi(u,[0,.32,.47,.52,.66,.8,1],[0,.11,-.12,-.2,-.16,-.08,0])),!h.done&&u>=h.impactAt){h.done=!0;try{h.cb&&h.cb()}catch(f){console.error(f)}}u>=1&&(this.hit=null)}const l=this.baseScale*(.9+.1*n);this.root.position.set(s+a,r+c,-6.2),this.root.scale.setScalar(l),e.rotation.z=o,!this.hit&&!(this.tool==="roller"&&this.rolling)&&(e.position.y=Math.sin(this.time*1.3)*.012)}}const ul={crunchy:new Set(["apple","drumstick","bacon","teaEgg","quailEggs","durian","dragonfruit"]),liquid:new Set(["galaxy","peachSoda","oceanStars"]),egg:new Set(["egg","ramenEgg","duckEgg"]),sticky:new Set(["tangyuan","flan","gummyBear"]),meat:new Set(["steak","meatball","sausage"]),melon:new Set(["watermelon"]),berry:new Set(["strawberry","blueberry","grapes"]),citrus:new Set(["orange","lemon"]),creamy:new Set(["avocado","mango","kiwi"])};class c_{constructor(){this.ctx=null,this.enabled=!0,this.master=null,this.reverb=null,this.noiseBuffer=null,this.ready=!1,this._lastSquish=0}async unlock(){if(this.ctx){if(this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t({latencyHint:"interactive"});this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.enabled?.82:0;const n=e.createDynamicsCompressor();n.threshold.value=-18,n.knee.value=16,n.ratio.value=3.2,n.attack.value=.004,n.release.value=.18,this.master.connect(n),n.connect(e.destination);const s=Math.floor(e.sampleRate*2.2),r=e.createBuffer(2,s,e.sampleRate);for(let u=0;u<2;u++){const f=r.getChannelData(u);for(let d=0;d<s;d++){const g=d/s;f[d]=(Math.random()*2-1)*Math.pow(1-g,2.5)*(d<240?d/240:1)}}const o=e.createConvolver();o.buffer=r;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=5200;const c=e.createGain();c.gain.value=.34,o.connect(a),a.connect(c),c.connect(this.master),this.reverb=o;const l=e.createBuffer(1,e.sampleRate*3,e.sampleRate),h=l.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=Math.random()*2-1;if(this.noiseBuffer=l,this.ready=!0,e.state==="suspended")try{await e.resume()}catch{}}catch(t){console.warn("Sound disabled:",t),this.ready=!1}}setEnabled(t){if(this.enabled=!!t,this.master&&this.ctx)try{this.master.gain.setTargetAtTime(this.enabled?.82:0,this.ctx.currentTime,.025)}catch{}}_can(){return!!(this.ctx&&this.ready&&this.enabled&&this.ctx.state!=="closed")}_now(t=0){return this.ctx.currentTime+.006+t}_bus(t=.16){const e=this.ctx,n=e.createGain();if(n.gain.value=.92,n.connect(this.master),t>0){const s=e.createGain();s.gain.value=t,n.connect(s),s.connect(this.reverb)}try{setTimeout(()=>{try{n.disconnect()}catch{}},5e3)}catch{}return n}_noise(t,e={}){if(!this._can()||!this.noiseBuffer)return;const n=this.ctx,s=this._now(e.when||0),r=Math.max(.008,e.dur||.15),o=n.createBufferSource();o.buffer=this.noiseBuffer;const a=n.createBiquadFilter();a.type=e.type||"bandpass";const c=Math.max(20,e.f0||1200),l=Math.max(20,e.f1||c);a.frequency.setValueAtTime(c,s),Math.abs(l-c)>1&&a.frequency.exponentialRampToValueAtTime(l,s+r),a.Q.value=e.q??.9;const h=n.createGain(),u=Math.max(2e-4,e.gain??.22);h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(u,s+Math.max(.002,e.attack||.004)),h.gain.exponentialRampToValueAtTime(1e-4,s+r),o.connect(a),a.connect(h),h.connect(t),o.start(s,0,r+.04),o.stop(s+r+.05)}_tone(t,e={}){if(!this._can())return;const n=this.ctx,s=this._now(e.when||0),r=Math.max(.015,e.dur||.15),o=n.createOscillator();o.type=e.type||"sine";const a=Math.max(20,e.f0||180),c=Math.max(20,e.f1||a);o.frequency.setValueAtTime(a,s),Math.abs(c-a)>.5&&o.frequency.exponentialRampToValueAtTime(c,s+r),e.detune&&(o.detune.value=e.detune);const l=n.createGain(),h=Math.max(2e-4,e.gain??.2);if(l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(h,s+Math.max(.002,e.attack||.004)),l.gain.exponentialRampToValueAtTime(1e-4,s+r),o.connect(l),l.connect(t),e.vibrato){const u=n.createOscillator();u.frequency.value=e.vibrato.rate||17;const f=n.createGain();f.gain.value=e.vibrato.depth||12,u.connect(f),f.connect(o.frequency),u.start(s),u.stop(s+r+.03)}o.start(s),o.stop(s+r+.03)}_boing(t,e={}){if(!this._can())return;const n=this.ctx,s=this._now(e.when||0),r=e.dur||.34,o=n.createOscillator();o.type=e.type||"sine";const a=e.f0||260;o.frequency.setValueAtTime(a,s),o.frequency.exponentialRampToValueAtTime(Math.max(30,a*.47),s+r*.22),o.frequency.exponentialRampToValueAtTime(a*.76,s+r*.52),o.frequency.exponentialRampToValueAtTime(a*.58,s+r);const c=n.createOscillator();c.frequency.value=e.wobble||19;const l=n.createGain();l.gain.value=e.wobbleDepth||28,c.connect(l),l.connect(o.frequency),c.start(s),c.stop(s+r+.05);const h=n.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(e.gain??.24,s+.012),h.gain.exponentialRampToValueAtTime(1e-4,s+r),o.connect(h),h.connect(t),o.start(s),o.stop(s+r+.04)}_crackle(t,e={}){const n=e.count||6,s=e.span||.2,r=e.when||0;for(let o=0;o<n;o++){const a=(Math.random()-.5)*(s/n)*.7;this._noise(t,{when:r+o/n*s+a,dur:e.dur||.02,gain:(e.gain||.16)*(.65+Math.random()*.65),type:e.type||"bandpass",f0:(e.f0||2800)*(.8+Math.random()*.45),f1:(e.f1||1100)*(.8+Math.random()*.4),q:e.q||1.2,attack:.002})}}_bubbles(t,e,n=380,s=1050,r=.1){e.forEach((o,a)=>{const c=cn(n,s,a*.618%1);this._tone(t,{type:"sine",f0:c,f1:c*(1.35+Math.random()*.3),dur:.055+Math.random()*.03,gain:r*(.8+Math.random()*.4),attack:.003,when:o})})}_chime(t,e,n,s=.1,r=.55){this._tone(t,{type:"sine",f0:n,f1:n,dur:r,gain:s,when:e,attack:.002}),this._tone(t,{type:"sine",f0:n*2.01,f1:n*2.01,dur:r*.6,gain:s*.24,when:e+.004,attack:.002})}smash(t){if(!this._can())return;const e=this._bus(.24),n=o=>this._noise(e,o),s=o=>this._tone(e,o),r=o=>this._boing(e,o);switch(t){case"watermelon":n({dur:.04,gain:.48,type:"bandpass",f0:3400,f1:1300,q:1.1}),n({dur:.03,gain:.34,type:"bandpass",f0:2600,f1:900,q:1.3,when:.035}),s({type:"sine",f0:178,f1:52,dur:.28,gain:.68}),n({dur:.34,gain:.52,type:"lowpass",f0:1050,f1:170,q:.7,when:.012}),n({dur:.48,gain:.38,type:"bandpass",f0:1700,f1:360,q:.8,when:.025}),this._bubbles(e,[.08,.14,.21,.3],380,880,.09),this._crackle(e,{when:.1,count:8,span:.3,gain:.1,f0:3600,f1:1500,dur:.012});break;case"strawberry":n({dur:.3,gain:.33,type:"bandpass",f0:1500,f1:280,q:.85}),n({dur:.17,gain:.18,type:"highpass",f0:3200,f1:5200,q:.7,when:.01}),s({type:"sine",f0:235,f1:95,dur:.13,gain:.42}),this._bubbles(e,[.06,.12],500,1e3,.085),this._crackle(e,{when:.08,count:8,span:.22,gain:.075,f0:4200,f1:2100,dur:.011});break;case"peach":s({type:"sine",f0:150,f1:55,dur:.23,gain:.5}),n({dur:.42,gain:.47,type:"bandpass",f0:700,f1:190,q:.75}),n({dur:.25,gain:.27,type:"bandpass",f0:3e3,f1:800,q:.7,when:.02}),this._bubbles(e,[.08,.17,.24],420,880,.085),n({dur:.25,gain:.26,type:"bandpass",f0:350,f1:130,q:.8,when:.05});break;case"orange":n({dur:.24,gain:.34,type:"bandpass",f0:2100,f1:4500,q:.8}),n({dur:.38,gain:.4,type:"bandpass",f0:1100,f1:260,q:.75,when:.015}),s({type:"sine",f0:158,f1:58,dur:.16,gain:.4}),this._bubbles(e,[.08,.14,.2,.29],560,1250,.09);break;case"apple":n({dur:.045,gain:.78,type:"bandpass",f0:1900,f1:450,q:.9}),n({dur:.032,gain:.58,type:"bandpass",f0:2800,f1:650,q:1.3,when:.035}),n({dur:.22,gain:.42,type:"lowpass",f0:1200,f1:260,q:.7,when:.012}),s({type:"sine",f0:155,f1:55,dur:.18,gain:.5}),n({dur:.3,gain:.3,type:"bandpass",f0:2400,f1:600,q:.8,when:.02}),this._crackle(e,{when:.03,count:11,span:.25,gain:.16,f0:3600,f1:1300,dur:.014});break;case"avocado":n({dur:.36,gain:.45,type:"lowpass",f0:520,f1:120,q:.7}),s({type:"sine",f0:112,f1:43,dur:.28,gain:.5}),n({dur:.38,gain:.36,type:"bandpass",f0:400,f1:150,q:.8,when:.02}),s({type:"triangle",f0:175,f1:68,dur:.18,gain:.4,when:.2}),n({dur:.08,gain:.28,type:"lowpass",f0:500,f1:120,when:.2});break;case"dragonfruit":s({type:"sine",f0:255,f1:92,dur:.15,gain:.5}),n({dur:.34,gain:.41,type:"bandpass",f0:1800,f1:300,q:.75}),n({dur:.3,gain:.28,type:"bandpass",f0:360,f1:140,q:.8,when:.02}),this._crackle(e,{when:.07,count:18,span:.42,gain:.1,f0:4200,f1:2200,dur:.012});break;case"lemon":n({dur:.23,gain:.34,type:"bandpass",f0:1250,f1:4800,q:1.1}),n({dur:.2,gain:.21,type:"highpass",f0:5200,f1:1700,q:.8,when:.025}),n({dur:.3,gain:.32,type:"bandpass",f0:1900,f1:380,q:.75,when:.015}),s({type:"sine",f0:205,f1:82,dur:.13,gain:.36}),this._bubbles(e,[.09,.15,.21,.27,.34],650,1500,.075);break;case"grapes":for(let o=0;o<8;o++){const a=o*.035+Math.random()*.02;s({type:"sine",f0:250+Math.random()*200,f1:105+Math.random()*70,dur:.055,gain:.19,when:a}),n({dur:.028,gain:.14,type:"bandpass",f0:1900,f1:800,q:1.2,when:a})}n({dur:.34,gain:.33,type:"bandpass",f0:1300,f1:340,q:.8,when:.02}),s({type:"sine",f0:140,f1:52,dur:.2,gain:.42,when:.02});break;case"mango":s({type:"sine",f0:128,f1:47,dur:.24,gain:.55}),n({dur:.45,gain:.45,type:"bandpass",f0:520,f1:140,q:.75}),n({dur:.3,gain:.27,type:"bandpass",f0:1750,f1:480,q:.75,when:.02}),n({dur:.27,gain:.3,type:"bandpass",f0:330,f1:120,when:.12}),this._bubbles(e,[.16,.24],280,520,.09);break;case"kiwi":n({dur:.34,gain:.38,type:"bandpass",f0:900,f1:240,q:.75}),s({type:"sine",f0:162,f1:65,dur:.16,gain:.4}),n({dur:.26,gain:.27,type:"bandpass",f0:380,f1:130,q:.8,when:.04}),this._crackle(e,{when:.06,count:11,span:.32,gain:.085,f0:3300,f1:1500,dur:.013});break;case"durian":n({dur:.085,gain:.54,type:"bandpass",f0:2100,f1:470,q:.9}),s({type:"sine",f0:95,f1:37,dur:.38,gain:.78}),n({dur:.46,gain:.47,type:"lowpass",f0:650,f1:160,q:.7,when:.03}),n({dur:.36,gain:.33,type:"bandpass",f0:1300,f1:280,q:.8,when:.02}),this._crackle(e,{when:.01,count:14,span:.2,gain:.16,f0:3400,f1:1300,dur:.017}),s({type:"sine",f0:360,f1:100,dur:.18,gain:.22,when:.14});break;case"tomato":n({dur:.4,gain:.5,type:"bandpass",f0:1600,f1:240,q:.75}),s({type:"sine",f0:180,f1:60,dur:.2,gain:.42}),n({dur:.25,gain:.3,type:"bandpass",f0:4500,f1:1400,q:.8,when:.01}),this._crackle(e,{when:.11,count:8,span:.3,gain:.085,f0:4300,f1:2300,dur:.012});break;case"blueberry":for(let o=0;o<6;o++){const a=o*.038+Math.random()*.015;s({type:"sine",f0:300+Math.random()*250,f1:500+Math.random()*450,dur:.065,gain:.17,when:a})}n({dur:.28,gain:.26,type:"bandpass",f0:1500,f1:360,q:.8,when:.01}),s({type:"sine",f0:140,f1:55,dur:.14,gain:.32,when:.02});break;case"egg":[0,.026,.052,.074].forEach((o,a)=>n({dur:.021,gain:.43+a*.05,type:"bandpass",f0:2700+a*320,f1:4700,q:1.8,when:o})),s({type:"sine",f0:125,f1:55,dur:.12,gain:.34}),s({type:"sine",f0:270,f1:78,dur:.14,gain:.38,when:.12}),n({dur:.26,gain:.32,type:"lowpass",f0:1100,f1:230,q:.7,when:.12}),this._crackle(e,{when:.16,count:10,span:.3,gain:.08,f0:4e3,f1:1900,dur:.011});break;case"ramenEgg":s({type:"sine",f0:300,f1:110,dur:.12,gain:.38}),n({dur:.38,gain:.44,type:"bandpass",f0:1300,f1:250,q:.75}),n({dur:.38,gain:.34,type:"lowpass",f0:620,f1:170,q:.7,when:.02}),this._bubbles(e,[.1,.18],240,470,.11),n({dur:.22,gain:.25,type:"bandpass",f0:2500,f1:600,q:.7,when:.015});break;case"duckEgg":[0,.03,.063].forEach((o,a)=>n({dur:.022,gain:.4+a*.07,type:"bandpass",f0:2650+a*260,f1:4600,q:1.6,when:o})),s({type:"sine",f0:132,f1:50,dur:.18,gain:.4}),n({dur:.43,gain:.41,type:"bandpass",f0:900,f1:220,q:.75,when:.05}),s({type:"sine",f0:255,f1:75,dur:.16,gain:.28,when:.12}),n({dur:.27,gain:.14,type:"highpass",f0:4800,f1:2500,q:.7,when:.1,attack:.04});break;case"quailEggs":for(let o=0;o<8;o++){const a=o*.03+Math.random()*.02;n({dur:.019,gain:.25+Math.random()*.16,type:"bandpass",f0:3200+Math.random()*1400,f1:1300,q:1.3,when:a}),s({type:"sine",f0:290+o*24,f1:140,dur:.05,gain:.12,when:a})}n({dur:.32,gain:.3,type:"bandpass",f0:1200,f1:280,q:.8,when:.05});break;case"teaEgg":[0,.024,.05,.082,.12].forEach((o,a)=>n({dur:.021,gain:.35+a%3*.1,type:"bandpass",f0:2500+a*340,f1:4200,q:1.5,when:o})),s({type:"sine",f0:144,f1:52,dur:.2,gain:.42,when:.02}),n({dur:.32,gain:.35,type:"bandpass",f0:1050,f1:250,q:.8,when:.04}),this._crackle(e,{when:.06,count:13,span:.3,gain:.12,f0:3200,f1:1300,dur:.015});break;case"drumstick":n({dur:.065,gain:.5,type:"bandpass",f0:2e3,f1:550,q:.8}),s({type:"sine",f0:165,f1:55,dur:.19,gain:.48}),n({dur:.36,gain:.35,type:"bandpass",f0:650,f1:170,q:.75,when:.01}),this._crackle(e,{when:.02,count:15,span:.27,gain:.17,f0:3100,f1:1200,dur:.018}),n({dur:.25,gain:.22,type:"bandpass",f0:1400,f1:350,q:.75,when:.06});break;case"steak":n({dur:.44,gain:.45,type:"lowpass",f0:520,f1:150,q:.7}),n({dur:.2,gain:.42,type:"bandpass",f0:1800,f1:310,q:.85}),s({type:"sine",f0:142,f1:58,dur:.22,gain:.5}),this._bubbles(e,[.11,.2,.28],230,520,.08),n({dur:.3,gain:.25,type:"bandpass",f0:700,f1:180,q:.8,when:.05});break;case"sausage":n({dur:.034,gain:.7,type:"bandpass",f0:2250,f1:480,q:1.1}),s({type:"sine",f0:650,f1:410,dur:.05,gain:.22}),s({type:"sine",f0:148,f1:55,dur:.2,gain:.43}),n({dur:.35,gain:.4,type:"bandpass",f0:1250,f1:300,q:.8,when:.015}),n({dur:.3,gain:.24,type:"lowpass",f0:700,f1:180,q:.7,when:.03});break;case"meatball":s({type:"sine",f0:125,f1:45,dur:.3,gain:.74}),s({type:"triangle",f0:250,f1:80,dur:.12,gain:.2}),n({dur:.38,gain:.42,type:"bandpass",f0:600,f1:170,q:.75,when:.015}),n({dur:.22,gain:.29,type:"bandpass",f0:1800,f1:420,q:.8,when:.02}),this._bubbles(e,[.12,.2],200,430,.08);break;case"bacon":n({dur:.1,gain:.42,type:"bandpass",f0:3100,f1:1300,q:1}),n({dur:.08,gain:.32,type:"bandpass",f0:2400,f1:1100,q:1,when:.08}),this._crackle(e,{when:.02,count:16,span:.32,gain:.16,f0:3800,f1:1500,dur:.019}),s({type:"sine",f0:150,f1:60,dur:.12,gain:.25}),n({dur:.32,gain:.12,type:"highpass",f0:5600,f1:2200,q:.7,when:.06,attack:.025});break;case"tangyuan":s({type:"sine",f0:220,f1:82,dur:.15,gain:.42}),n({dur:.4,gain:.37,type:"bandpass",f0:430,f1:140,q:.75}),n({dur:.33,gain:.31,type:"lowpass",f0:1e3,f1:210,q:.7,when:.02}),s({type:"sine",f0:148,f1:52,dur:.17,gain:.4,when:.12}),n({dur:.2,gain:.27,type:"bandpass",f0:1200,f1:300,q:.8,when:.13}),this._bubbles(e,[.19,.26],190,390,.075);break;case"flan":r({f0:310,f1:150,dur:.4,gain:.28,wobble:21,wobbleDepth:34}),s({type:"sine",f0:145,f1:58,dur:.2,gain:.38}),n({dur:.4,gain:.36,type:"bandpass",f0:650,f1:170,q:.75,when:.01}),n({dur:.26,gain:.25,type:"bandpass",f0:1800,f1:450,q:.75,when:.02}),this._bubbles(e,[.13,.21],320,620,.075);break;case"galaxy":n({dur:.42,gain:.34,type:"bandpass",f0:1350,f1:380,q:.8}),s({type:"sine",f0:165,f1:62,dur:.18,gain:.35}),this._bubbles(e,[.06,.12,.19,.27,.35,.44],430,1180,.08),[1046,1318,1568,1760,2093].forEach((o,a)=>this._chime(e,.04+a*.075,o,.095,.62));break;case"peachSoda":s({type:"sine",f0:210,f1:76,dur:.14,gain:.35}),n({dur:.52,gain:.27,type:"highpass",f0:4200,f1:1700,q:.65,attack:.012}),n({dur:.34,gain:.34,type:"bandpass",f0:1300,f1:300,q:.75,when:.01}),this._bubbles(e,[.05,.1,.16,.22,.29,.36,.45],520,1400,.085);break;case"oceanStars":n({dur:.32,gain:.32,type:"bandpass",f0:650,f1:2700,q:.7,attack:.06}),n({dur:.46,gain:.37,type:"bandpass",f0:2300,f1:500,q:.75,when:.08}),s({type:"sine",f0:152,f1:56,dur:.2,gain:.33}),this._bubbles(e,[.1,.18,.27,.36],430,1050,.075),[1318,1568,1976,2349].forEach((o,a)=>this._chime(e,.07+a*.085,o,.085,.55));break;case"gummyBear":r({f0:255,f1:140,dur:.38,gain:.28,wobble:22,wobbleDepth:28}),s({type:"sine",f0:135,f1:54,dur:.22,gain:.42}),n({dur:.36,gain:.33,type:"bandpass",f0:600,f1:170,q:.8,when:.01}),s({type:"sine",f0:150,f1:98,dur:.11,gain:.16,when:.18}),s({type:"sine",f0:130,f1:86,dur:.1,gain:.11,when:.31}),this._bubbles(e,[.11,.24],380,780,.075);break;default:s({type:"sine",f0:170,f1:55,dur:.22,gain:.5}),n({dur:.36,gain:.43,type:"bandpass",f0:1300,f1:300,q:.8});break}}_group(t){for(const e of Object.keys(ul))if(ul[e].has(t))return e;return"fruit"}squish(t,e){if(!this._can())return;const n=Ae(e),s=this._group(t),r=performance.now();if(r-this._lastSquish<82)return;this._lastSquish=r;const o=this._bus(.08),a=.28+.72*n;s==="crunchy"?(this._noise(o,{dur:.07+n*.02,gain:.11*a,type:"bandpass",f0:1700+n*1100,f1:600,q:1.15}),this._noise(o,{dur:.06,gain:.07*a,type:"lowpass",f0:460,f1:190,q:.7}),Math.random()<.55&&this._noise(o,{dur:.011,gain:.1*a,type:"bandpass",f0:3800+Math.random()*700,f1:1900,q:1.5,when:.01})):s==="liquid"?(this._noise(o,{dur:.12,gain:.085*a,type:"bandpass",f0:950,f1:300,q:.8}),this._tone(o,{type:"sine",f0:380+n*220,f1:560+n*300,dur:.055,gain:.032+.032*n}),n>.5&&this._tone(o,{type:"sine",f0:680+n*110,f1:900+n*120,dur:.04,gain:.028,when:.07})):s==="egg"?(this._noise(o,{dur:.03,gain:.075*a,type:"bandpass",f0:2800+n*500,f1:1700,q:1.6}),this._tone(o,{type:"sine",f0:165,f1:112,dur:.075,gain:.045*a})):s==="sticky"?(this._noise(o,{dur:.15,gain:.09*a,type:"lowpass",f0:430,f1:150,q:.8}),this._tone(o,{type:"sine",f0:185+n*30,f1:130+n*25,dur:.11,gain:.045*a,vibrato:{rate:18,depth:12}})):s==="meat"?(this._noise(o,{dur:.13,gain:.095*a,type:"bandpass",f0:520,f1:190,q:.8}),this._noise(o,{dur:.08,gain:.055*a,type:"lowpass",f0:330,f1:130,q:.7})):s==="melon"?(this._noise(o,{dur:.1,gain:.13*a,type:"bandpass",f0:600,f1:230,q:.8}),this._tone(o,{type:"sine",f0:140,f1:92,dur:.08,gain:.04*a})):s==="berry"?(this._noise(o,{dur:.085,gain:.1*a,type:"bandpass",f0:1650,f1:500,q:.85}),Math.random()<.55&&this._noise(o,{dur:.011,gain:.07*a,type:"bandpass",f0:4300,f1:2200,q:1.4})):s==="citrus"?(this._noise(o,{dur:.12,gain:.095*a,type:"bandpass",f0:1700,f1:450,q:.9}),this._noise(o,{dur:.06,gain:.045*a,type:"highpass",f0:4800,f1:3200,q:.7,when:.02})):(this._noise(o,{dur:.11,gain:.1*a,type:"bandpass",f0:780,f1:240,q:.8}),this._tone(o,{type:"sine",f0:105,f1:82,dur:.08,gain:.04*a}))}release(t){if(!this._can())return;const e=this._group(t),n=this._bus(.08);e==="sticky"||e==="liquid"?this._boing(n,{f0:e==="liquid"?290:250,f1:160,dur:.22,gain:.09,wobble:16,wobbleDepth:16}):this._tone(n,{type:"sine",f0:150,f1:215,dur:.12,gain:.055,attack:.005})}impact(t){if(!this._can())return;const e=this._bus(.16);t==="mallet"?(this._tone(e,{type:"triangle",f0:265,f1:155,dur:.07,gain:.3}),this._noise(e,{dur:.055,gain:.27,type:"bandpass",f0:1650,f1:600,q:.9}),this._tone(e,{type:"sine",f0:104,f1:62,dur:.08,gain:.23})):t==="sledge"&&(this._tone(e,{type:"triangle",f0:540,f1:290,dur:.2,gain:.27}),this._tone(e,{type:"sine",f0:845,f1:720,dur:.1,gain:.12}),this._noise(e,{dur:.11,gain:.42,type:"bandpass",f0:3900,f1:1100,q:.8}),this._tone(e,{type:"sine",f0:92,f1:36,dur:.33,gain:.64}))}roll(t=.5){if(!this._can())return;const e=performance.now();if(e-this._lastRoll<110)return;this._lastRoll=e;const n=this._bus(.1);this._noise(n,{dur:.13,gain:.07+t*.05,type:"bandpass",f0:460+t*220,f1:260,q:1.4}),this._tone(n,{type:"triangle",f0:145+t*30,f1:98+t*20,dur:.07,gain:.03})}uiTick(t="tap"){if(!this._can())return;const e=this._bus(.05);t==="click"?this._tone(e,{type:"sine",f0:880,f1:620,dur:.045,gain:.08}):t==="open"?(this._tone(e,{type:"sine",f0:520,f1:760,dur:.07,gain:.09}),this._tone(e,{type:"sine",f0:780,f1:1040,dur:.07,gain:.06,when:.055})):t==="close"?this._tone(e,{type:"sine",f0:640,f1:420,dur:.06,gain:.07}):this._tone(e,{type:"sine",f0:680,f1:520,dur:.035,gain:.045})}success(){if(!this._can())return;const t=this._bus(.25);this._chime(t,0,1046,.1,.45),this._chime(t,.08,1318,.09,.45),this._chime(t,.16,1568,.085,.55)}}const ie=P,Zt=i=>new It(i);function hn(i,t,e,n={}){const s=cs(n);return s.position.copy(t),as(s,e,n.roll||0),i.add(s),s}function l_(){const i=new Xt,t=new Qt(1.03,72,52);t.scale(1.04,.93,1);const e=new Ut({map:qg(),roughness:.36,clearcoat:.32,clearcoatRoughness:.42,sheen:.35,sheenColor:Zt("#c8e1a1"),sheenRoughness:.8});return i.add(mt(t,e)),i.add(Ye([[-.02,.955,.02],[.03,1.11,.03],[.18,1.2,0],[.36,1.12,.04],[.4,.98,.02]],.055,"#5d4b27",{roughness:.82})),i.add(Ye([[.05,1.05,.02],[.2,.94,.08],[.36,.97,.05],[.33,1.08,.03]],.018,"#758036")),hn(i,new ie(.02,1.05,.02),new ie(.78,.45,.24),{length:.5,width:.24,colorBase:"#4c7c2e",colorTip:"#9ebd48",curl:.16,roll:.4}),i.rotation.y=.32,{root:i}}function h_(){const i=new Xt,t=[],e=46;for(let _=0;_<=e;_++){const m=_/e,p=Math.sin(Math.PI*Ae(m,.001,.999)),x=Math.max(.008,Math.pow(p,.62)*(1.01-.23*m));t.push(new it(x,-1+1.94*m))}const n=new Ei(t,64);n.scale(1,1,.9);const s=Zt("#c71631"),r=Zt("#f23945"),o=Zt("#ff6256");kn(n,(_,m,p,x,M)=>{const v=Ae((m+1)/1.94);v<.55?M.copy(s).lerp(r,re(0,.55,v)):M.copy(r).lerp(o,re(.55,1,v));const T=Math.exp(-((m+.78)*(m+.78))/.32);return M.lerp(Zt("#ffb19d"),T*.14),M.multiplyScalar(.88+.12*Math.sin(Math.atan2(p,_)*9+2)),M});const a=new Ut({vertexColors:!0,roughness:.34,clearcoat:.42,clearcoatRoughness:.3,sheen:.3,sheenColor:Zt("#ffb2a1"),sheenRoughness:.7});i.add(mt(n,a));const c=Se(13),l=new Qt(1,6,5),h=new te({color:"#ffd46a",roughness:.44,metalness:0}),u=[];for(let _=0;_<16;_++){const m=.14+_/16*.76,p=-1+1.94*m,x=Math.pow(Math.sin(Math.PI*m),.62)*(1.01-.23*m),M=Math.max(6,Math.round(9+x*20));for(let v=0;v<M;v++){const T=v/M*Bt+_*.43+V(c,-.08,.08),w=(x+.006)*V(c,.985,1.005);u.push({x:Math.cos(T)*w,y:p+V(c,-.02,.02),z:Math.sin(T)*w*.9,nx:Math.cos(T),ny:.25+m*.5,nz:Math.sin(T)*.9,s:V(c,.85,1.16)})}}const f=new Bn(l,h,u.length);f.castShadow=!1,f.receiveShadow=!1;const d=new ye;u.forEach((_,m)=>{const p=new ie(_.nx,_.ny,_.nz).normalize();d.position.set(_.x,_.y,_.z),d.quaternion.setFromUnitVectors(new ie(0,1,0),p),d.scale.set(.024*_.s,.041*_.s,.015*_.s),d.updateMatrix(),f.setMatrixAt(m,d.matrix)}),f.instanceMatrix.needsUpdate=!0,i.add(f);const g=ka({count:7,length:.36,width:.22,radius:.03,lift:.48,droop:0,seed:8,stem:!0,leafOpts:{fold:.3,curl:.05}});return g.position.y=.925,i.add(g),i.rotation.y=.42,i.rotation.z=-.06,{root:i}}function u_(){const i=new Xt,t=new Qt(1,80,56);Mn(t,n=>{const s=n.x,r=n.y,o=n.z;let a=s*1.02,c=r*1.06,l=o*.97;c>.35&&(c+=.085*Math.pow((c-.35)/.7,2));const h=Math.exp(-Math.pow(a/.12,2))*re(-.45,.75,l)*re(-.9,.65,c);l-=.215*h,a+=Math.sign(a)*.034*h;const u=1-.07*re(.35,1,c);a*=u,l*=u,n.set(a+.022*Math.sin(c*2.6),c,l)});const e=new Ut({map:Yg(),bumpMap:Ha(),bumpScale:.035,roughness:.66,clearcoat:.08,clearcoatRoughness:.6,sheen:1,sheenColor:Zt("#ffeadf"),sheenRoughness:.72});return i.add(mt(t,e)),i.add(Ye([[.01,1.07,-.02],[0,1.22,0],[.05,1.32,.01]],.04,"#6c4a2d")),hn(i,new ie(.02,1.15,0),new ie(.78,.38,.18),{length:.64,width:.28,vein:!0,colorBase:"#3e7a2e",colorTip:"#a9c84c",curl:.18,fold:.3,roll:.3}),hn(i,new ie(0,1.14,0),new ie(-.55,.62,-.26),{length:.4,width:.2,colorBase:"#437e30",colorTip:"#8fba44",curl:.12,roll:-.2}),i.rotation.y=-.24,i.rotation.z=.05,{root:i}}function f_(){const i=new Xt,t=new Qt(1,68,48);Mn(t,s=>{const r=.014*Math.sin(s.x*9)*Math.sin(s.z*9+1)*Math.sin(s.y*7);s.x*=1.025+r,s.y*=.94,s.z*=1.015+r,s.y<0&&(s.y*=.96)});const e=new Ut({color:Zt("#ff8a1c"),bumpMap:uh(),bumpScale:.075,roughness:.46,clearcoat:.2,clearcoatRoughness:.4,sheen:.25,sheenColor:Zt("#ffd69e"),sheenRoughness:.55});i.add(mt(t,e));const n=ka({count:5,length:.24,width:.15,radius:.02,lift:.1,droop:.3,seed:3,stem:!0,leafOpts:{curl:.06}});return n.position.y=.915,i.add(n),hn(i,new ie(.06,.95,.02),new ie(.8,.3,.25),{length:.52,width:.24,colorBase:"#3f7e2f",colorTip:"#9dc746",curl:.16,roll:.25}),i.rotation.y=.48,i.rotation.z=-.05,{root:i}}function d_(){const i=new Xt,t=new Qt(1,72,48);Mn(t,n=>{const s=Math.pow(Math.abs(n.y),4);n.x*=.83*(1-.26*s),n.z*=.83*(1-.26*s),n.y=n.y*1.02+Math.sign(n.y)*.14*s,n.x+=.07*n.y*n.y-.03});const e=new Ut({color:Zt("#ffda24"),bumpMap:uh(),bumpScale:.068,roughness:.43,clearcoat:.36,clearcoatRoughness:.32,sheen:.28,sheenColor:Zt("#fff0a1"),sheenRoughness:.6});return i.add(mt(t,e)),i.add(Ye([[.03,1.05,0],[.04,1.2,.02],[.1,1.26,.02]],.033,"#667031")),hn(i,new ie(.05,1.12,0),new ie(.8,.42,.2),{length:.5,width:.23,colorBase:"#477f2e",colorTip:"#a7c74d",curl:.14,roll:.25}),i.rotation.z=.38,i.rotation.y=.46,{root:i}}function p_(){const i=new Xt,t=new Qt(1.04,80,56);Mn(t,n=>{const s=n.x*1.03,r=n.z*.97;let o=n.y*.99;const a=Math.exp(-(s*s+r*r)/.13)*re(.42,.98,Math.abs(n.y));o-=Math.sign(n.y)*.2*a;const c=1+.025*Math.sin(Math.atan2(r,s)*5+.5)*re(-.4,.5,o);n.set(s*c+.025*Math.sin(o*2.3),o,r*c)});const e=new Ut({map:jg(),bumpMap:ls(),bumpScale:.018,roughness:.24,clearcoat:.5,clearcoatRoughness:.2,sheen:.18,sheenColor:Zt("#ffd7c1"),sheenRoughness:.6});return i.add(mt(t,e)),i.add(Ye([[0,.82,0],[.02,.97,.01],[.09,1.12,.02]],.055,"#65401f")),hn(i,new ie(.02,.88,.01),new ie(.78,.42,.2),{length:.62,width:.29,vein:!0,colorBase:"#3b752c",colorTip:"#a4c448",curl:.18,roll:.35}),hn(i,new ie(-.01,.86,.01),new ie(-.5,.72,.3),{length:.4,width:.2,colorBase:"#427c2f",colorTip:"#8cb740",curl:.14,roll:-.4}),i.rotation.y=.55,i.rotation.z=.04,{root:i}}function fl(i=1){const t=new ei,e=.76*i,n=.95*i;return t.moveTo(0,-n*1.08),t.bezierCurveTo(e*.52,-n*.96,e*1.05,-n*.4,e*.98,-n*.1),t.bezierCurveTo(e*.97,n*.2,e*.68,n*.62,e*.42,n*.88),t.bezierCurveTo(e*.26,n*1.07,e*.1,n*1.14,0,n*1.15),t.bezierCurveTo(-e*.1,n*1.14,-e*.26,n*1.07,-e*.42,n*.88),t.bezierCurveTo(-e*.68,n*.62,-e*.97,n*.2,-e*.98,-n*.1),t.bezierCurveTo(-e*1.05,-n*.4,-e*.52,-n*.96,0,-n*1.08),t}function m_(){const i=new Xt,t=fl(1),e=new bi(t,{depth:.32,steps:1,bevelEnabled:!0,bevelThickness:.24,bevelSize:.15,bevelSegments:8,curveSegments:44});e.computeBoundingBox();const n=e.boundingBox,s=(n.min.z+n.max.z)/2,r=(n.max.z-n.min.z)/2;e.translate(0,0,-s);const o=new Ut({color:Zt("#334a22"),bumpMap:ss(),bumpScale:.055,roughness:.54,clearcoat:.2,clearcoatRoughness:.45,sheen:.25,sheenColor:Zt("#8b9852"),sheenRoughness:.7});i.add(mt(e,o));const a=new zs(fl(.86),48),c=Zt("#f0e89b"),l=Zt("#d2dc74"),h=Zt("#98be50"),u=Zt("#557a32");kn(a,(m,p,x,M,v)=>{const T=Math.hypot(m/.53,(p+.05)/.74);return T<.72?v.copy(c).lerp(l,re(.1,.72,T)):T<1.22?v.copy(l).lerp(h,re(.72,1.22,T)):v.copy(h).lerp(u,re(1.22,1.95,T)),v.multiplyScalar(.9+.1*Math.sin(Math.atan2(x,m)*18)),v});const f=new Ut({vertexColors:!0,roughness:.46,clearcoat:.22,clearcoatRoughness:.4}),d=mt(a,f);d.position.z=r+.012,i.add(d);const g=mt(new Qt(.31,40,28),new Ut({color:Zt("#7e4a24"),bumpMap:ss(),bumpScale:.05,roughness:.42,clearcoat:.32,clearcoatRoughness:.35}));g.scale.set(.92,1.03,.5),g.position.set(.015,-.07,r+.085),i.add(g);const _=mt(new Ne(.332,.032,8,48),new te({color:"#c8d36a",roughness:.55}));return _.position.copy(g.position),_.position.z-=.025,_.scale.set(.93,1.04,.7),i.add(_),i.rotation.y=.13,i.rotation.x=-.04,{root:i}}function g_(){const i=new Xt,t=new Qt(1,68,48);Mn(t,r=>{r.x*=.82*(1-.07*Math.abs(r.y)),r.y*=1.06,r.z*=.82*(1-.07*Math.abs(r.y))});const e=new Ut({color:Zt("#ef2b76"),roughness:.32,clearcoat:.36,clearcoatRoughness:.3,sheen:.28,sheenColor:Zt("#ff9fc5"),sheenRoughness:.6});i.add(mt(t,e));const n=Se(22),s=19;for(let r=0;r<s;r++){const o=1-(r+.5)*2/s,a=Math.sqrt(Math.max(0,1-o*o)),c=r*2.399963,l=Math.cos(c)*a,h=Math.sin(c)*a,u=new ie(l*.84,o*1.07,h*.84),f=new ie(l*.75,o*.75+.3,h*.75),d=V(n,.55,.86),g=cs({length:d,width:V(n,.22,.34),colorBase:"#e63982",colorTip:"#a8c74b",fold:.34,curl:.28,roughness:.45,clearcoat:.3});g.position.copy(u).addScaledVector(new ie(l,o,h).normalize(),-.07),as(g,f,V(n,-.65,.65)),g.rotateX(V(n,-.2,.28)),i.add(g)}return i.add(Ye([[0,1,0],[.02,1.17,.02],[-.05,1.3,0]],.055,"#6d7f38",{roughness:.8})),i.rotation.y=.26,{root:i}}function __(){const i=new Xt,t=Se(31),e=[{y:.93,n:1,R:.04},{y:.68,n:5,R:.43},{y:.42,n:7,R:.6},{y:.15,n:9,R:.65},{y:-.12,n:8,R:.62},{y:-.38,n:7,R:.53},{y:-.62,n:5,R:.4},{y:-.83,n:3,R:.24},{y:-1,n:1,R:.02}],n=[],s=[],r=["#602a82","#743d96","#512c74","#8b55a4","#4a2a6a","#6b3690","#794899"].map(Zt);e.forEach((h,u)=>{for(let f=0;f<h.n;f++){const d=f/h.n*Bt+u*.86,g=h.n===1?0:h.R*Math.sqrt((f+.28+t()*.35)/h.n);n.push(new ie(Math.cos(d)*g+V(t,-.035,.035),h.y+V(t,-.04,.04),Math.sin(d)*g*.84+V(t,-.03,.03))),s.push(r[Math.floor(t()*r.length)].clone().multiplyScalar(V(t,.82,1.12)))}});const o=new Qt(1,22,16),a=new Ut({color:16777215,roughness:.3,clearcoat:.48,clearcoatRoughness:.25,sheen:.6,sheenColor:Zt("#d4c7e3"),sheenRoughness:.8}),c=new Bn(o,a,n.length),l=new ye;return n.forEach((h,u)=>{const f=V(t,.265,.36);l.position.copy(h),l.scale.set(f,f*V(t,.95,1.09),f),l.rotation.set(t()*3,t()*3,t()*3),l.updateMatrix(),c.setMatrixAt(u,l.matrix),c.setColorAt(u,s[u])}),c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.castShadow=!0,c.receiveShadow=!0,i.add(c),i.add(Ye([[.02,.98,0],[.02,1.26,.01],[.09,1.45,.02],[.3,1.55,.03]],.048,"#6c4f2d",{roughness:.82})),i.add(Ye([[.06,1.25,.02],[.25,1.32,.1],[.5,1.26,.16],[.56,1.38,.12]],.018,"#728140")),hn(i,new ie(.11,1.34,.02),new ie(.8,.28,.35),{length:.6,width:.3,vein:!0,colorBase:"#42792d",colorTip:"#a2c44b",curl:.18,fold:.32,roll:.3}),hn(i,new ie(.04,1.22,0),new ie(-.55,.45,.45),{length:.4,width:.22,colorBase:"#457b2d",colorTip:"#8eb841",curl:.12,roll:-.5}),i.rotation.y=.28,i.rotation.z=-.04,{root:i}}function v_(){const i=new Xt,t=new Qt(1,72,52);Mn(t,a=>{const c=a.y;a.x*=.83,a.z*=.78,a.y*=1.1,a.x+=.15*a.y*a.y-.045,a.y+=.04*Math.sin(c*2.1),a.z+=.025*c});const e=Zt("#ffb21a"),n=Zt("#f14a2e"),s=Zt("#ffd14e"),r=Zt("#90ad31");kn(t,(a,c,l,h,u)=>(u.copy(e).lerp(s,re(-.2,.7,c)),u.lerp(n,re(.08,.78,a)*(.55+.35*re(0,.7,c))),u.lerp(r,re(-.45,-1,c)*.46),u.multiplyScalar(.9+.1*re(-.5,.8,c)),u));const o=new Ut({vertexColors:!0,bumpMap:Ha(),bumpScale:.022,roughness:.36,clearcoat:.42,clearcoatRoughness:.32,sheen:.25,sheenColor:Zt("#ffe3b2"),sheenRoughness:.65});return i.add(mt(t,o)),i.add(Ye([[.05,1.02,0],[.08,1.16,.01],[.15,1.25,.02]],.042,"#67502e")),hn(i,new ie(.08,1.12,.01),new ie(.82,.4,.22),{length:.6,width:.27,vein:!0,colorBase:"#39742c",colorTip:"#a1c347",curl:.19,roll:.35}),hn(i,new ie(.02,1.02,.01),new ie(-.42,.68,.32),{length:.42,width:.21,colorBase:"#40792c",colorTip:"#8cb63e",curl:.14,roll:-.25}),i.rotation.z=.22,i.rotation.y=-.3,{root:i}}function x_(){const i=new Xt,t=new ei;t.absellipse(0,0,.72,1,0,Bt,!1,0);const e=new bi(t,{depth:.35,steps:1,bevelEnabled:!0,bevelThickness:.22,bevelSize:.19,bevelSegments:8,curveSegments:60});e.computeBoundingBox();const n=e.boundingBox,s=(n.min.z+n.max.z)/2,r=(n.max.z-n.min.z)/2;e.translate(0,0,-s);const o=new Ut({color:Zt("#7a593a"),bumpMap:Ha(),bumpScale:.085,roughness:.7,clearcoat:.08,sheen:.5,sheenColor:Zt("#d2bd93"),sheenRoughness:.9});i.add(mt(e,o));const a=new Os(1,80);a.scale(.72*.86,1*.86,1);const c=new Ut({map:e_(),roughness:.4,clearcoat:.25,clearcoatRoughness:.35}),l=mt(a,c);return l.position.z=r+.012,i.add(l),i.rotation.y=.14,i.rotation.x=-.03,{root:i}}function M_(){const i=new Xt,t=new Qt(1,72,52);Mn(t,g=>{const _=Math.abs(g.y);g.x*=.91*(1-.08*_),g.z*=.91*(1-.08*_),g.y*=1.15});const e=Zt("#6f812d"),n=Zt("#a7ae47"),s=Zt("#c2b665");kn(t,(g,_,m,p,x)=>(x.copy(e).lerp(n,re(-.9,.8,_)),x.lerp(s,.15*Math.sin(g*7+m*5)),x));const r=new Ut({vertexColors:!0,bumpMap:ss(),bumpScale:.09,roughness:.56,clearcoat:.14,clearcoatRoughness:.5,sheen:.22,sheenColor:Zt("#dfdb9c"),sheenRoughness:.7});i.add(mt(t,r));const o=new La(.12,.43,5,1);o.translate(0,.215,0),kn(o,(g,_,m,p,x)=>{const M=Ae((_+0)/.43);return x.setRGB(1,1,1).multiplyScalar(cn(.72,1.06,M)),x}),o.computeVertexNormals();const a=new Ut({vertexColors:!0,roughness:.55,clearcoat:.12,clearcoatRoughness:.5}),c=Se(77),l=152,h=new Bn(o,a,l),u=new ye,f=["#8a9c3e","#9fa747","#b4aa54","#7e8e38","#a5ac4e"].map(Zt);for(let g=0;g<l;g++){const _=1-(g+.5)*2/l,m=Math.sqrt(Math.max(0,1-_*_)),p=g*2.399963,x=Math.cos(p)*m,M=Math.sin(p)*m,v=new ie(x/.91,_/1.15,M/.91).normalize(),T=V(c,.82,1.28),w=V(c,.82,1.25),C=V(c,.78,1.42),R=new ie(x*.91,_*1.15,M*.91),y=v.clone().multiplyScalar(.86).add(new ie(x,_,M).normalize().multiplyScalar(.14)).normalize();u.position.copy(R).addScaledVector(y,.2*C),u.quaternion.setFromUnitVectors(new ie(0,1,0),y),u.scale.set(T,C,w),u.updateMatrix(),h.setMatrixAt(g,u.matrix),h.setColorAt(g,f[Math.floor(c()*f.length)].clone().multiplyScalar(V(c,.85,1.15)))}h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.castShadow=!0,h.receiveShadow=!0,i.add(h),i.add(Ye([[0,1.05,0],[0,1.25,.01],[.08,1.43,.02],[.24,1.52,0]],.095,"#655d30",{roughness:.86,segments:20}));const d=mt(new Ne(.098,.018,8,28),new te({color:"#918550",roughness:.68}));return d.rotation.x=Math.PI/2,d.position.set(0,1.26,.012),i.add(d),i.rotation.y=.4,{root:i}}function y_(){const i=new Xt,t=new Qt(1,76,52);Mn(t,c=>{const l=Math.atan2(c.z,c.x),h=1-.052*Math.pow(.5+.5*Math.cos(l*5+.4),4)*re(-.75,.6,c.y);c.x*=1.04*h,c.z*=1*h,c.y*=.9;const u=Math.exp(-(c.x*c.x+c.z*c.z)/.09)*re(.35,.9,c.y);c.y-=.12*u;const f=Math.exp(-(c.x*c.x+c.z*c.z)/.1)*re(.35,.9,-c.y);c.y+=.055*f});const e=Zt("#ff5a3f"),n=Zt("#e83426"),s=Zt("#bd2620"),r=Zt("#ecc04c");kn(t,(c,l,h,u,f)=>(f.copy(s).lerp(n,re(-.85,.05,l)).lerp(e,re(.1,.75,l)*.72),f.lerp(r,Math.exp(-Math.pow(l-.55,2)/.07)*.17),f));const o=new Ut({vertexColors:!0,bumpMap:ls(),bumpScale:.022,roughness:.25,clearcoat:.53,clearcoatRoughness:.17,sheen:.14,sheenColor:Zt("#ffab95"),sheenRoughness:.55});i.add(mt(t,o));const a=ka({count:6,length:.46,width:.23,radius:.06,lift:.16,droop:.18,seed:33,stem:!0,leafOpts:{fold:.55,curl:-.12,colorBase:"#3e742d",colorTip:"#9fbe46"}});return a.position.y=.815,i.add(a),i.rotation.y=.46,i.rotation.z=-.03,{root:i}}function S_(){const i=new Xt,t=Se(61),e=[[0,.04,0]];for(let c=0;c<6;c++){const l=c/6*Bt+.2;e.push([Math.cos(l)*.57,.02+V(t,-.02,.04),Math.sin(l)*.5])}for(let c=0;c<4;c++){const l=c/4*Bt+.64;e.push([Math.cos(l)*.31,.47+V(t,-.03,.03),Math.sin(l)*.29])}e.push([-.1,.86,.03],[.14,.9,-.07]);const n=["#344077","#3c4988","#2d376a","#4b5593","#343c72","#56609d"].map(Zt),s=new Qt(1,26,19),r=new Ne(.105,.032,5,5);r.rotateX(Math.PI/2);const o=new te({color:"#66688d",roughness:.62}),a=new te({color:"#232746",roughness:.78});return e.forEach((c,l)=>{const h=l===0?.41:V(t,.3,.385)*(l>6?.9:1),u=n[Math.floor(t()*n.length)].clone().multiplyScalar(V(t,.86,1.13)),f=new Ut({color:u,roughness:.52,clearcoat:.22,clearcoatRoughness:.42,sheen:.68,sheenColor:Zt("#b7c4f0"),sheenRoughness:.82}),d=new Xt,g=mt(s,f);g.scale.set(h,h*.9,h),d.add(g);const _=mt(r,o);_.position.y=h*.855,_.scale.setScalar(h/.34),_.rotation.y=t()*2,d.add(_);const m=mt(new Os(.075,12),a);m.rotation.x=-Math.PI/2,m.position.y=h*.86,m.scale.setScalar(h/.34),d.add(m),d.position.set(c[0]+V(t,-.03,.03),c[1]+h*.76,c[2]+V(t,-.03,.03)),d.rotation.set(V(t,-.2,.2),t()*4,V(t,-.18,.18)),i.add(d)}),i.add(Ye([[0,.9,-.06],[.08,1.16,-.04],[.22,1.27,0]],.032,"#6a5232")),hn(i,new ie(.05,1.04,-.02),new ie(.86,.3,.25),{length:.56,width:.28,vein:!0,colorBase:"#3e792e",colorTip:"#9cc345",curl:.2,roll:.3}),hn(i,new ie(.02,1.02,-.02),new ie(-.5,.52,.4),{length:.38,width:.2,colorBase:"#417b2f",colorTip:"#87b240",curl:.12,roll:-.3}),i.rotation.y=.26,{root:i}}const We=P,Re=i=>new It(i);function Nr(i=.86,t=1.14){const e=new Qt(1,68,52);return Mn(e,n=>{const s=n.y,r=1-.15*Math.pow(Math.max(0,s),1.6)-.025*Math.pow(Math.max(0,-s),2);n.x=n.x*i*r,n.z=n.z*i*r,n.y=s*t}),e}function b_(){const i=new Xt,t=Nr(.85,1.13),e=new Ut({color:Re("#fff8ea"),roughness:.28,clearcoat:.5,clearcoatRoughness:.22,sheen:.42,sheenColor:Re("#fff5da"),sheenRoughness:.8,bumpMap:ls(),bumpScale:.012});return i.add(mt(t,e)),i.rotation.set(-.08,.42,-.16),{root:i}}function E_(){const i=new Xt,t=Nr(.86,1.17),e=new Ut({map:Qg(),roughness:.36,clearcoat:.3,clearcoatRoughness:.3,sheen:.35,sheenColor:Re("#e2fff3"),sheenRoughness:.72,bumpMap:ls(),bumpScale:.018});return i.add(mt(t,e)),i.rotation.set(.04,-.36,.18),{root:i}}function w_(){const i=new Xt,t=Nr(.87,1.13),e=new Ut({map:Jg(),roughness:.29,clearcoat:.46,clearcoatRoughness:.24,sheen:.2,sheenColor:Re("#edcba5"),sheenRoughness:.7,bumpMap:ls(),bumpScale:.02});return i.add(mt(t,e)),i.rotation.set(-.05,.66,.2),{root:i}}function T_(){const i=new Xt,t=new ei;t.absellipse(0,0,.7,.97,0,Bt,!1,0);const e=new bi(t,{depth:.34,steps:1,bevelEnabled:!0,bevelThickness:.22,bevelSize:.19,bevelSegments:8,curveSegments:56});e.computeBoundingBox();const n=e.boundingBox,s=(n.min.z+n.max.z)/2,r=(n.max.z-n.min.z)/2;e.translate(0,0,-s);const o=new Ut({color:Re("#fff6e4"),roughness:.3,clearcoat:.38,clearcoatRoughness:.26,sheen:.4,sheenColor:Re("#fff0d0"),sheenRoughness:.8});i.add(mt(e,o));const a=new Os(1,80);a.scale(.7*.9,.97*.9,1);const c=new Ut({map:hl(),roughness:.25,clearcoat:.56,clearcoatRoughness:.2,emissive:Re("#f8a329"),emissiveMap:hl(),emissiveIntensity:.07}),l=mt(a,c);l.position.z=r+.012,i.add(l);const h=mt(new Ne(.62,.015,6,72),new te({color:"#f1e7d1",roughness:.45}));return h.position.z=r+.02,h.scale.set(.92,1.17,.8),i.add(h),i.rotation.set(-.05,.15,.05),{root:i}}function A_(){const i=new Xt,t=Se(16),e=Nr(.31,.42),n=new Ut({map:t_(),roughness:.4,clearcoat:.32,clearcoatRoughness:.32,sheen:.3,sheenColor:Re("#f7e7c7"),sheenRoughness:.75,bumpMap:ls(),bumpScale:.026});for(let r=0;r<10;r++){const o=new Ne(.63+r*.012,.036+r%3*.008,6,42,Math.PI*(1.1+r%4*.18)),a=mt(o,new te({color:new It().setHSL(.09+t()*.025,.42,.43+t()*.16),roughness:.85}));a.rotation.x=Math.PI/2+V(t,-.09,.09),a.rotation.z=t()*Bt,a.position.y=.05+r*.02,a.scale.z=.88,i.add(a)}return[[0,.34,0],[.39,.31,.14],[-.36,.32,.21],[.12,.33,-.38],[-.19,.33,-.36],[.19,.77,.03],[-.21,.76,.08],[.01,1.16,-.04]].forEach((r,o)=>{const a=mt(e,n);a.position.set(r[0]+V(t,-.035,.035),r[1],r[2]+V(t,-.035,.035)),a.rotation.set(V(t,-.38,.38),t()*Bt,V(t,-.42,.42));const c=V(t,.9,1.09);a.scale.setScalar(c),i.add(a)}),i.rotation.y=.25,{root:i}}function C_(){const i=new Xt,t=[],e=44;for(let m=0;m<=e;m++){const p=m/e,x=Math.max(.001,Math.sin(Math.PI*Ae(p,.001,.999))),M=Math.pow(x,.6)*(.84-.11*p)+.018*Math.sin(p*18);t.push(new it(m===e?0:Math.max(.012,M),.06+1.28*p))}const n=new Ei(t,64),s=new Ut({color:Re("#d7b28d"),map:n_(),bumpMap:ss(),bumpScale:.16,roughness:.48,clearcoat:.09,clearcoatRoughness:.55,sheen:.25,sheenColor:Re("#ffdb9e"),sheenRoughness:.65}),r=mt(n,s);i.add(r);const o=new Ut({color:Re("#f3e8d0"),roughness:.36,clearcoat:.28,clearcoatRoughness:.3}),a=mt(new qe(.094,.12,.84,20,1),o);a.position.y=-.22,i.add(a);const c=new Qt(.16,24,18);for(const m of[-.108,.108]){const p=mt(c,o);p.position.set(m,-.61,0),p.scale.set(1,1.2,1.05),i.add(p)}const l=mt(new Qt(.14,20,16),o);l.position.set(0,-.585,0),i.add(l);const h=Se(44),u=new Bs(1,0),f=new te({color:"#b47731",roughness:.68,flatShading:!0}),d=new te({color:"#dfa358",roughness:.62,flatShading:!0});for(let m=0;m<46;m++){const p=V(h,.1,.96),x=.06+1.28*p,M=Math.max(.001,Math.sin(Math.PI*p)),v=Math.pow(M,.6)*(.84-.11*p);if(v<.08)continue;const T=h()*Bt,w=V(h,.045,.105),C=mt(u,m%3===0?f:d);C.position.set(Math.cos(T)*(v-.008),x+V(h,-.02,.02),Math.sin(T)*(v-.008)),C.scale.set(w*V(h,.75,1.2),w*V(h,.55,.95),w*V(h,.75,1.2)),C.rotation.set(h()*6,h()*6,h()*6),i.add(C)}const g=new te({color:"#6f8c3c",roughness:.6}),_=new ti(1,1,1);for(let m=0;m<22;m++){const p=V(h,.18,.9),x=.06+1.28*p,M=Math.max(.001,Math.sin(Math.PI*p)),v=Math.pow(M,.6)*(.84-.11*p),T=h()*Bt,w=mt(_,g);w.position.set(Math.cos(T)*(v+.008),x+V(h,-.03,.03),Math.sin(T)*(v+.008)),w.scale.set(V(h,.025,.06),.018,V(h,.025,.06)),w.rotation.set(h()*3,h()*3,h()*3),i.add(w)}return i.rotation.set(.05,.35,-.47),{root:i}}function dl(i=1){const t=new ei,e=110;for(let n=0;n<e;n++){const s=n/e*Bt,r=1+.115*Math.sin(3*s+.7)+.06*Math.sin(5*s+1.4)+.035*Math.sin(9*s+2.1),o=Math.cos(s)*r*.93*i,a=Math.sin(s)*r*.75*i;n===0?t.moveTo(o,a):t.lineTo(o,a)}return t.closePath(),t}function R_(i){i.computeBoundingBox();const t=i.boundingBox,e=i.attributes.position,n=i.attributes.uv;for(let s=0;s<e.count;s++)n.setXY(s,(e.getX(s)-t.min.x)/(t.max.x-t.min.x),(e.getY(s)-t.min.y)/(t.max.y-t.min.y));return n.needsUpdate=!0,i}function P_(){const i=new Xt,t=dl(1),e=new bi(t,{depth:.28,steps:1,bevelEnabled:!0,bevelThickness:.16,bevelSize:.15,bevelSegments:6,curveSegments:14});e.computeBoundingBox();const n=e.boundingBox,s=(n.min.z+n.max.z)/2,r=(n.max.z-n.min.z)/2;e.translate(0,0,-s);const o=new Ut({color:Re("#f0cdb0"),roughness:.36,clearcoat:.33,clearcoatRoughness:.35,sheen:.35,sheenColor:Re("#fff3dd"),sheenRoughness:.6});i.add(mt(e,o));const a=R_(new zs(dl(.955),16)),c=new Ut({map:Zg(),roughness:.25,clearcoat:.58,clearcoatRoughness:.2,sheen:.15,sheenColor:Re("#ffd4c2"),sheenRoughness:.5}),l=mt(a,c);l.position.z=r+.012,i.add(l);const h=r+.075,u=Se(51),f=new Xt,d=Ye([[-.72,-.45,h],[-.35,-.15,h+.02],[.08,.28,h+.01],[.42,.56,h+.015]],.022,"#47612e",{roughness:.6});f.add(d);for(let _=0;_<13;_++){const m=_/13,p=cn(-.72,.42,m)+V(u,-.03,.03),x=cn(-.45,.56,m)+V(u,-.02,.02),M=_%2===0?1:-1,v=cs({length:V(u,.2,.33),width:.06,colorBase:"#3b5a2b",colorTip:"#7ea44a",curl:.05,fold:.1});v.position.set(p,x,h+.025),as(v,new We(M*.7,.62,.3),M*.2),f.add(v)}i.add(f);const g=new te({color:"#2a2019",roughness:.52});for(let _=0;_<6;_++){const m=mt(new Qt(.037,10,8),g);m.position.set(V(u,-.55,.6),V(u,-.35,.38),h+.015),m.scale.y=.82,i.add(m)}return i.rotation.set(-.1,.14,-.04),{root:i}}function D_(i,t,e,n){const s=i.computeFrenetFrames(t,!1),r=[],o=[],a=[];for(let l=0;l<=t;l++){const h=l/t,u=i.getPointAt(h),f=s.normals[l],d=s.binormals[l],g=n(h);for(let _=0;_<=e;_++){const m=_/e*Bt,p=Math.cos(m),x=Math.sin(m);r.push(u.x+g*(p*f.x+x*d.x),u.y+g*(p*f.y+x*d.y),u.z+g*(p*f.z+x*d.z)),o.push(h,_/e)}}for(let l=0;l<t;l++)for(let h=0;h<e;h++){const u=l*(e+1)+h,f=u+e+1;a.push(u,f,u+1,f,f+1,u+1)}const c=new Ce;return c.setAttribute("position",new Yt(r,3)),c.setAttribute("uv",new Yt(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function L_(){const i=new Xt,t=new Fs([new We(-.96,-.5,0),new We(-.66,-.62,.08),new We(-.3,-.42,.14),new We(.02,-.12,.12),new We(.34,.16,.05),new We(.66,.4,-.02),new We(.98,.68,-.05)]),e=D_(t,72,24,l=>{const h=Math.max(1e-4,Math.sin(Math.PI*Ae(l,5e-4,.9995)));return .31*Math.pow(h,.24)*(1+.045*Math.sin(l*13.5))}),n=new Ut({map:Kg(),bumpMap:fh(),bumpScale:.035,roughness:.32,clearcoat:.5,clearcoatRoughness:.22,sheen:.2,sheenColor:Re("#ffc399"),sheenRoughness:.55});i.add(mt(e,n));const s=t.getPointAt(.985),r=t.getTangentAt(.985).normalize(),o=new te({color:"#dcc18c",roughness:.78,map:rs()}),a=mt(new qe(.028,.036,1,12,1),o);a.position.copy(s).addScaledVector(r,.46),a.quaternion.setFromUnitVectors(new We(0,1,0),r),i.add(a);const c=mt(new Qt(.032,10,8),o);return c.position.copy(s).addScaledVector(r,.96),c.scale.y=1.5,i.add(c),i.rotation.set(-.05,.22,.05),{root:i}}function I_(){const i=new Xt,t=Se(24),e=new Qt(.88,72,52);Mn(e,g=>{const _=1+.045*Math.sin(g.x*8+1.2)*Math.sin(g.y*7+.4)*Math.sin(g.z*9+2)+.022*Math.sin(g.x*19+g.z*15);g.x*=1.03*_,g.y*=.96*_,g.z*=1.02*_});const n=Re("#8f4e27"),s=Re("#783b1c"),r=Re("#542712");kn(e,(g,_,m,p,x)=>x.copy(r).lerp(s,re(-.8,0,_)).lerp(n,re(.1,.8,_)*.8));const o=new Ut({vertexColors:!0,bumpMap:ss(),bumpScale:.085,roughness:.27,clearcoat:.6,clearcoatRoughness:.2,sheen:.2,sheenColor:Re("#e5a36a"),sheenRoughness:.6});i.add(mt(e,o));const a=new ti(1,1,1),c=new te({color:16777215,roughness:.65,vertexColors:!1}),l=[];for(let g=0;g<18;g++){const _=t()*Bt,m=V(t,-.25,.92),p=Math.sqrt(Math.max(0,1-m*m));l.push({p:new We(Math.cos(_)*p*.9,m*.84,Math.sin(_)*p*.9),c:["#668b3b","#8eaa58","#b2c873"][g%3],s:V(t,.04,.085)})}for(let g=0;g<22;g++){const _=t()*Bt,m=V(t,.1,.93),p=Math.sqrt(Math.max(0,1-m*m));l.push({p:new We(Math.cos(_)*p*.9,m*.84,Math.sin(_)*p*.9),c:"#f6e3bd",s:V(t,.025,.045),flat:!0})}const h=new Bn(a,c,l.length);h.castShadow=!1;const u=new ye;l.forEach((g,_)=>{const m=g.p.clone().normalize();u.position.copy(g.p).addScaledVector(m,.012),u.quaternion.setFromUnitVectors(new We(0,1,0),t()>.5?m:new We(m.x,m.y+Math.sin(_),m.z).normalize()),u.rotation.z+=t()*3,g.flat?u.scale.set(g.s,g.s*.42,g.s*.72):u.scale.set(g.s,g.s*.6,g.s),u.updateMatrix(),h.setMatrixAt(_,u.matrix),h.setColorAt(_,Re(g.c))}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),i.add(h);const f=mt(new qe(.037,.05,1.2,12,1),new te({color:"#d8b87e",roughness:.82,map:rs()}));f.position.set(.13,1.16,-.01),f.rotation.z=-.08,i.add(f);const d=mt(new Qt(.048,12,8),new te({color:"#d8b87e",roughness:.82}));return d.position.set(.175,1.76,-.01),i.add(d),i.rotation.set(.02,.36,.03),{root:i}}function U_(){const i=new Xt,t=60,e=6,n=.54,s=u=>new We(cn(-1.08,1.08,u),.23*Math.sin(u*6.6+.4)+.11*Math.sin(u*13.2+1.3),.24*Math.cos(u*4.8-.5)),r=[],o=[],a=[],c=new We(0,1,0);for(let u=0;u<=t;u++){const f=u/t,d=s(f),g=.003,_=s(Math.min(1,f+g)).sub(s(Math.max(0,f-g))).normalize(),m=c.clone().addScaledVector(_,-c.dot(_)).normalize(),p=.58*Math.sin(f*Bt*.92+.5)+.15*Math.sin(f*19),x=new pn().setFromAxisAngle(_,p),M=m.clone().applyQuaternion(x);for(let v=0;v<=e;v++){const T=v/e,w=Math.sin(T*Math.PI),C=d.clone().addScaledVector(M,(T-.5)*n*(.92+.08*w));C.z+=.02*Math.sin(f*30+T*8),r.push(C.x,C.y,C.z),o.push(f,T)}}for(let u=0;u<t;u++)for(let f=0;f<e;f++){const d=u*(e+1)+f,g=d+e+1;a.push(d,d+1,g,g,d+1,g+1)}const l=new Ce;l.setAttribute("position",new Yt(r,3)),l.setAttribute("uv",new Yt(o,2)),l.setIndex(a),l.computeVertexNormals();const h=new Ut({map:$g(),bumpMap:fh(),bumpScale:.04,roughness:.31,clearcoat:.48,clearcoatRoughness:.24,side:$e,sheen:.25,sheenColor:Re("#ffc0a4"),sheenRoughness:.55});return i.add(mt(l,h)),i.rotation.set(-.14,.18,.12),{root:i}}const Ke=P,pe=i=>new It(i);function N_(){const i=new Xt,t=[[0,-.58],[.28,-.58],[.53,-.55],[.72,-.47],[.86,-.34],[.98,-.1],[1.05,.16],[1.075,.3],[1.085,.36],[1.055,.4],[1,.39],[.96,.34],[.92,.2],[.85,-.03],[.7,-.25],[.5,-.38],[.24,-.44],[0,-.45]],e=new Ei(t.map(m=>new it(m[0],m[1])),96),n=new Ut({color:pe("#7caeb0"),roughness:.2,clearcoat:.82,clearcoatRoughness:.16,side:$e});i.add(mt(e,n));const s=mt(new Ne(1.045,.022,8,96),new te({color:"#d9b46c",roughness:.28,metalness:.45}));s.rotation.x=Math.PI/2,s.position.y=.385,i.add(s);const r=[{x:-.38,y:.08,z:.22,r:.38,green:!1},{x:.34,y:.1,z:.22,r:.39,green:!1,leak:!0},{x:-.02,y:.14,z:-.34,r:.36,green:!1},{x:.02,y:.32,z:.08,r:.4,green:!0},{x:-.5,y:0,z:-.25,r:.31,green:!1}],o=new Ut({color:pe("#fff5e2"),roughness:.29,clearcoat:.55,clearcoatRoughness:.22,sheen:.75,sheenColor:pe("#fffdf3"),sheenRoughness:.5,transmission:.08,thickness:.45}),a=new Ut({color:pe("#c1d58a"),roughness:.32,clearcoat:.48,clearcoatRoughness:.25,sheen:.65,sheenColor:pe("#f5ffd9"),sheenRoughness:.5}),c=new Qt(1,44,32);r.forEach(m=>{const p=mt(c,m.green?a:o);p.position.set(m.x,m.y,m.z),p.scale.set(m.r,m.r*.94,m.r),i.add(p)});const l=new Ut({color:pe("#211710"),roughness:.13,clearcoat:.86,clearcoatRoughness:.12}),h=r[1],u=new Ke(.26,.68,.68).normalize(),f=mt(new Qt(.145,26,18),l);f.position.copy(u).multiplyScalar(h.r*.92).add(new Ke(h.x,h.y,h.z)),f.scale.set(1.1,.48,.88),f.quaternion.setFromUnitVectors(new Ke(0,1,0),u),i.add(f);const d=[];for(let m=0;m<=6;m++){const p=cn(.72,1.86,m/6),x=.67+.18*Math.sin(m*.55),M=new Ke(Math.sin(p)*Math.cos(x),Math.cos(p),Math.sin(p)*Math.sin(x)).multiplyScalar(h.r*1.012).add(new Ke(h.x,h.y,h.z));d.push(M)}i.add(mt(new ks(new Fs(d),22,.045,8,!1),l));const g=mt(new Qt(.074,16,12),l);g.position.copy(d[d.length-1]),g.scale.set(1,1.22,.9),i.add(g);const _=new te({color:"#ffd062",roughness:.55});for(const m of[[-.1,.7,.32],[.14,.69,.34],[-.26,.62,.33],[.02,.64,.46]]){const p=mt(new Qt(.022,8,6),_);p.position.set(...m),p.scale.y=.45,i.add(p)}return i.rotation.set(.12,.3,.015),{root:i}}function O_(){const i=new Xt,t=f=>cn(.93,.65,re(0,.86,f))+.0025*Math.sin(f*34),e=[];for(let f=0;f<=48;f++){const d=f/48;e.push(new it(t(d),-.55+1.03*d))}const n=new Ei(e,80),s=new Ut({color:pe("#ffc541"),roughness:.22,clearcoat:.48,clearcoatRoughness:.22,sheen:.45,sheenColor:pe("#fff7d1"),sheenRoughness:.5,bumpMap:ss(),bumpScale:.012});i.add(mt(n,s));const r=new Ut({color:pe("#7d370f"),roughness:.12,clearcoat:1,clearcoatRoughness:.08,sheen:.3,sheenColor:pe("#ffbd70"),sheenRoughness:.4}),o=mt(new Qt(.655,72,22,0,Bt,0,Math.PI/2),r);o.scale.y=.2,o.position.y=.49,i.add(o),[.2,1.15,2.45,3.25,4.45,5.3].forEach((f,d)=>{const g=[.24,.42,.3,.5,.35,.22][d],_=.5-g*.5,m=(_+.55)/1.03,p=t(m)+.025,x=mt(new Da(.053+d%2*.016,g,5,10),r);x.position.set(Math.cos(f)*p,_,Math.sin(f)*p),x.rotation.y=f,i.add(x)});const a=new Ut({color:pe("#fffaf0"),roughness:.3,clearcoat:.32,clearcoatRoughness:.28,sheen:.4,sheenColor:pe("#ffffff")}),c=new Qt(1,28,20);[[0,.7,0,.22,.15,.22],[.04,.83,0,.16,.14,.16],[-.025,.94,.01,.105,.11,.105]].forEach(f=>{const d=mt(c,a);d.position.set(f[0],f[1],f[2]),d.scale.set(f[3],f[4],f[5]),i.add(d)});const l=new Ut({color:pe("#d6242d"),roughness:.16,clearcoat:.9,clearcoatRoughness:.12}),h=mt(new Qt(.16,32,24),l);h.position.set(-.015,1.13,.02),h.scale.set(1.02,.95,.98),i.add(h),i.add(Ye([[.02,1.25,.02],[.06,1.42,.03],[.17,1.53,.02],[.29,1.56,0]],.02,"#345a26"));const u=cs({length:.3,width:.14,colorBase:"#356027",colorTip:"#79a144",curl:.1,fold:.2});return u.position.set(.15,1.48,.025),as(u,new Ke(.7,.3,.3)),i.add(u),i.rotation.set(.08,.36,.02),{root:i}}const F_={galaxy:{top:"#9a7bff",mid:"#5d3fd0",bottom:"#241b78",shine:"#ffd887",tint:"#b8a9ff",rim:"#ddd5ff",opacity:.88,starCount:19,bubbleCount:7,starColors:["#ffd35c","#fff4cd","#ffafbe","#fff4cd"],leaf:!1,peach:!1,seed:201},peachSoda:{top:"#ff9fbd",mid:"#f65d8d",bottom:"#bc2e67",shine:"#fff5d1",tint:"#ffd6e2",rim:"#ffeef2",opacity:.88,starCount:15,bubbleCount:13,starColors:["#fff2c2","#ffe15f","#ffffff","#ffd0dc"],leaf:!0,peach:!0,seed:202},oceanStars:{top:"#7cd8ee",mid:"#269fca",bottom:"#0e528d",shine:"#e5fbff",tint:"#b8eeff",rim:"#e0f8ff",opacity:.86,starCount:19,bubbleCount:10,starColors:["#ffe068","#fff9e5","#ffffff","#ffc85e"],leaf:!1,peach:!1,seed:203}};function B_(i,t=1){return Mn(i,e=>{e.x*=1.035,e.y*=1.03,e.z*=1;const n=Math.exp(-Math.pow(e.x/.15,2))*re(-.42,.72,e.z)*re(-.95,.6,e.y);e.z-=.15*t*n,e.x+=Math.sign(e.x)*.03*t*n,e.y>.35&&(e.y+=.075*Math.pow((e.y-.35)/.72,2))}),i}function Xa(i){const t=F_[i],e=new Xt,n=Se(t.seed),s=new Qt(1.14,80,56);t.peach&&B_(s,1);const r=new Ut({color:pe(t.tint),roughness:.035,metalness:0,transparent:!0,opacity:.14,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:2.7,iridescence:.48,iridescenceIOR:1.22,iridescenceThicknessRange:[130,390],depthWrite:!1}),o=new Ut({color:pe(t.rim),roughness:.08,metalness:0,transparent:!0,opacity:.085,clearcoat:1,clearcoatRoughness:.04,side:ze,depthWrite:!1}),a=mt(s,o,{noShadow:!0,renderOrder:9});a.castShadow=!1,a.receiveShadow=!1,e.add(a);const c=mt(s,r,{noShadow:!0,renderOrder:11});c.castShadow=!1,c.receiveShadow=!1,e.add(c);const l=new Qt(.925,64,44),h=Float32Array.from(l.attributes.position.array),u=pe(t.top),f=pe(t.mid),d=pe(t.bottom),g=pe(t.shine);kn(l,(R,y,b,D,U)=>{const k=re(-.92,.92,y);k<.5?U.copy(d).lerp(f,re(0,.5,k)):U.copy(f).lerp(u,re(.5,1,k));const F=.5+.5*Math.sin(y*5.1+Math.atan2(b,R)*2+R*1.8);return U.lerp(g,.12*F+.05*re(.2,1,y)),U});const _=new Ut({vertexColors:!0,roughness:.13,clearcoat:.75,clearcoatRoughness:.14,transparent:!0,opacity:t.opacity,depthWrite:!1,side:zn}),m=mt(l,_,{renderOrder:2});m.castShadow=!0,m.receiveShadow=!1,e.add(m);const p=Ga(1,.44,.24,5),x=t.starColors.map(R=>new te({color:R,roughness:.22,metalness:R==="#fff4cd"||R==="#fff2c2"||R==="#fff9e5"||R==="#ffffff"?.05:.38,emissive:R,emissiveIntensity:.32,transparent:!0,opacity:1,depthWrite:!0})),M=[];for(let R=0;R<t.starCount;R++){const y=V(n,-.6,.61),b=n()*Bt,D=Math.sqrt(Math.max(.01,V(n,.1,.68)**2-y*y)),U=new Ke(Math.cos(b)*D,y,Math.sin(b)*D),k=V(n,.07,.13),F=mt(p,x[R%x.length]);F.scale.setScalar(k),F.position.copy(U),F.rotation.set(n()*Bt,n()*Bt,n()*Bt),F.castShadow=!1,F.receiveShadow=!1,F.renderOrder=4,e.add(F),M.push({m:F,base:U,size:k,phase:n()*Bt,speed:V(n,.3,1.1)*(n()>.5?1:-1),wob:V(n,.02,.05)})}const v=new Qt(1,14,10),T=new Ut({color:pe("#ffffff"),roughness:.04,clearcoat:1,transparent:!0,opacity:.5,depthWrite:!1,envMapIntensity:1.8}),w=[];for(let R=0;R<t.bubbleCount;R++){const y=mt(v,T,{renderOrder:3});y.castShadow=!1,y.receiveShadow=!1;const b=V(n,.022,.062);y.userData.r=b,y.userData.phase=n(),y.userData.speed=V(n,.045,.11),y.userData.x=V(n,-.58,.58),y.userData.z=V(n,-.58,.58),y.userData.ox=V(n,-.05,.05),e.add(y),w.push(y)}if(t.leaf){const R=cs({length:.58,width:.26,colorBase:"#3d7a2d",colorTip:"#a7ca4d",curl:.18,fold:.3,vein:!0});R.position.set(.03,1.14,-.02),as(R,new Ke(.78,.38,.2),.3),e.add(R),e.add(Ye([[.01,1.08,-.02],[0,1.24,-.01],[.06,1.34,0]],.036,"#66482c"))}else{const R=new te({color:i==="oceanStars"?"#fff7dc":"#ffd45e",roughness:.2,metalness:.5,emissive:i==="oceanStars"?"#9bd8e9":"#ffae34",emissiveIntensity:.26});(i==="oceanStars"?[new Ke(-.62,.56,.65),new Ke(.68,.22,.68),new Ke(.34,.78,.45)]:[new Ke(-.55,.62,.64),new Ke(.62,.44,.65),new Ke(.1,.86,.5)]).forEach((b,D)=>{b.normalize();const U=mt(p,R);U.scale.setScalar([.1,.065,.075][D]),U.position.copy(b).multiplyScalar(1.15),U.lookAt(b.clone().multiplyScalar(2.4)),U.castShadow=!1,U.receiveShadow=!1,e.add(U)})}return e.rotation.y=t.peach?.28:.2,e.rotation.z=t.peach?-.04:0,{root:e,update:(R,y,b)=>{const D=b&&b.slosh?b.slosh.x:0,U=b&&b.slosh?b.slosh.y:0,k=l.attributes.position;for(let F=0;F<k.count;F++){const H=h[F*3],j=h[F*3+1],Q=h[F*3+2],q=re(-.92,.92,j)*.88+.12,pt=1+.018*Math.sin(y*2.1+j*3.4+H*2.7)+.013*Math.sin(y*1.5+Q*4.3+1.2);k.setXYZ(F,H*pt+D*.2*q,j*(1+.006*Math.sin(y*1.7+H*4))+U*.15*q,Q*pt+.015*D*q*Math.sin(y*1.3+j*3))}k.needsUpdate=!0,l.computeVertexNormals();for(const F of M){const H=.45+.55*((F.base.y+.7)/1.4);F.m.position.set(F.base.x+D*.28*H+Math.sin(y*1.1+F.phase)*F.wob,F.base.y+U*.22*H+Math.sin(y*1.8+F.phase)*F.wob,F.base.z+Math.cos(y*1.3+F.phase)*F.wob),F.m.rotation.y+=R*F.speed,F.m.rotation.x+=R*F.speed*.42,F.m.rotation.z+=R*F.speed*.2}for(const F of w){const H=kg(y*F.userData.speed+F.userData.phase,1),j=-.66+H*1.32,Q=re(-.7,.7,j)*.7+.3,q=F.userData.r*(.35+.65*Math.pow(Math.sin(Math.PI*H),.45));F.position.set(F.userData.x+D*.22*Q+Math.sin(y*1.5+F.userData.phase*20)*.035,j+U*.14*Q,F.userData.z+Math.cos(y*1.3+F.userData.phase*12)*.035),F.scale.setScalar(Math.max(.001,q))}}}}const z_=()=>Xa("galaxy"),k_=()=>Xa("peachSoda"),G_=()=>Xa("oceanStars");function V_(){const i=new Xt,t=new Ut({color:pe("#ffb53a"),roughness:.14,metalness:0,clearcoat:1,clearcoatRoughness:.07,transmission:.42,thickness:.72,ior:1.4,attenuationColor:pe("#ff8a13"),attenuationDistance:.7,sheen:.3,sheenColor:pe("#fff0b0"),sheenRoughness:.4}),e=new Ut({color:pe("#ffd16d"),roughness:.15,clearcoat:1,clearcoatRoughness:.08,transmission:.28,thickness:.45,ior:1.38,attenuationColor:pe("#ffad2c"),attenuationDistance:.6}),n=new Ut({color:pe("#ff9c7a"),roughness:.2,clearcoat:.8,clearcoatRoughness:.15,transmission:.2,thickness:.3}),s=new Qt(1,36,26),r=(v,T,w,C,R,y,b,D=0,U=0,k=0)=>{const F=mt(s,v);return F.position.set(T,w,C),F.scale.set(R,y,b),F.rotation.set(D,U,k),i.add(F),F};r(t,0,0,0,.61,.71,.51),r(t,0,.85,0,.56,.52,.47),r(t,-.38,1.22,-.03,.215,.23,.17,.05,0,-.24),r(t,.38,1.22,-.03,.215,.23,.17,.05,0,.24),r(n,-.38,1.23,.115,.117,.13,.055,0,0,-.24),r(n,.38,1.23,.115,.117,.13,.055,0,0,.24),r(e,0,.73,.39,.27,.19,.2),r(e,0,-.17,.415,.33,.42,.13),r(t,-.63,.28,.06,.19,.34,.2,0,0,-.7),r(t,.63,.28,.06,.19,.34,.2,0,0,.7),r(t,-.34,-.63,.15,.28,.25,.3),r(t,.34,-.63,.15,.28,.25,.3),r(t,-.34,-.75,.35,.19,.15,.21),r(t,.34,-.75,.35,.19,.15,.21);const o=new Ut({color:pe("#2c1809"),roughness:.15,clearcoat:1,clearcoatRoughness:.08}),a=new Ut({color:pe("#7a3c1a"),roughness:.2,clearcoat:.9});for(const v of[-1,1]){const T=r(o,v*.205,.965,.425,.058,.072,.045);T.castShadow=!1;const w=r(new Ns({color:"#fff9ed"}),v*.205-.018,.99,.466,.017,.02,.012);w.castShadow=!1,w.receiveShadow=!1}r(a,0,.795,.585,.07,.055,.05);const c=new te({color:"#9a5129",roughness:.5}),l=mt(new Ne(.075,.016,6,16,Math.PI*.78),c);l.position.set(0,.71,.565),l.rotation.z=Math.PI*1.1,i.add(l);const h=new te({color:"#ffe87c",roughness:.2,metalness:.35,emissive:"#ffb42e",emissiveIntensity:.42}),u=Ga(1,.44,.25,5),f=[];[[-.24,.06,.34,.085],[.2,-.2,.36,.06],[.03,.22,.2,.045]].forEach((v,T)=>{const w=mt(u,h);w.position.set(v[0],v[1],v[2]),w.scale.setScalar(v[3]),w.castShadow=!1,i.add(w),f.push({m:w,y:v[1],phase:T*1.9,x:v[0]})});const d=new Bs(.028,0),g=new te({color:"#fff8dd",roughness:.55,transparent:!0,opacity:.78}),_=Se(55),m=[];for(let v=0;v<46;v++){const T=_()*Bt,w=V(_,-.58,1.22),C=Math.sqrt(Math.max(.02,1-Math.pow((w-.22)/1,2))),R=Math.cos(T)*C*.64,y=Math.sin(T)*C*.5+.02;y>-.05&&m.push([R,w,y])}const p=new Bn(d,g,m.length),x=new ye;return m.forEach((v,T)=>{x.position.set(v[0],v[1],v[2]),x.rotation.set(_()*3,_()*3,_()*3),x.scale.setScalar(V(_,.35,1)),x.updateMatrix(),p.setMatrixAt(T,x.matrix)}),p.instanceMatrix.needsUpdate=!0,p.castShadow=!1,i.add(p),i.rotation.set(.02,.22,.02),{root:i,update:(v,T)=>{f.forEach(w=>{w.m.position.y=w.y+Math.sin(T*1.6+w.phase)*.028,w.m.rotation.y+=v*.55,w.m.rotation.z+=v*.22})}}}const ma={fruit:{name:"鲜果",en:"FRESH FRUIT",accent:"#ff623f",accentInk:"#fff9ef"},egg:{name:"蛋蛋",en:"EGGS",accent:"#e7a13d",accentInk:"#3c2a16"},meat:{name:"肉食",en:"MEAT",accent:"#bd5a49",accentInk:"#fff9ef"},sweet:{name:"甜点",en:"SWEETS",accent:"#936ce0",accentInk:"#fff9ef"},squishy:{name:"捏捏",en:"SQUISHY",accent:"#3597c7",accentInk:"#fff9ef"}},H_=["fruit","egg","meat","sweet","squishy"],W_=[{id:"watermelon",name:"西瓜",en:"WATERMELON",emoji:"🍉",category:"fruit",build:l_,sfx:"melon",burst:"咔嚓！",burstColor:"#ff4d5b",desc:"夏天最脆的一声，红瓤黑籽一起炸开。",bg:["#d9efc4","#8bca89"],fx:{drops:["#ff3e52","#ff6b69","#ffc2b6","#ffe6ce"],chunks:["#2f7a3b","#a6d26a","#fff1dc","#2a1f1b"],dropCount:52,chunkCount:20,starCount:0}},{id:"egg",name:"水煮蛋",en:"BOILED EGG",emoji:"🥚",category:"egg",build:b_,sfx:"egg",burst:"咔哒！",burstColor:"#e6a13d",desc:"轻轻一磕，蛋黄是今天的小太阳。",bg:["#fff2d1","#ffd88e"],fx:{drops:["#ffd251","#ffe9a7","#fff9e9"],chunks:["#fff7e7","#e9ddc6","#f4b73b"],dropCount:36,chunkCount:20,starCount:0},jiggle:.92},{id:"drumstick",name:"脆皮鸡腿",en:"CRISPY DRUMSTICK",emoji:"🍗",category:"meat",build:C_,sfx:"drumstick",burst:"咔嚓！",burstColor:"#bd6427",desc:"外皮咔嚓，里面还冒着热乎的肉汁。",bg:["#ffe1b9","#f0b56a"],fx:{drops:["#d28733","#b65a20","#ffdb9f"],chunks:["#b96725","#e2a54c","#f3dfb5","#7c3d18"],dropCount:38,chunkCount:24,starCount:0},jiggle:.94},{id:"peach",name:"水蜜桃",en:"HONEY PEACH",emoji:"🍑",category:"fruit",build:u_,sfx:"peach",burst:"噗叽！",burstColor:"#f6757f",desc:"捏一下，甜汁顺着掌心流下来。",bg:["#ffe0d7","#ffb3aa"],fx:{drops:["#ff8b89","#ffb14e","#ffe3b0","#ffd5cb"],chunks:["#ffd0b7","#ff7974","#7b9f3e"],dropCount:48,chunkCount:18,starCount:0},jiggle:1.08},{id:"galaxy",name:"星河捏捏",en:"GALAXY SQUISH",emoji:"✨",category:"squishy",build:z_,sfx:"galaxy",burst:"啵铃！",burstColor:"#7766e9",desc:"把一小片银河握在手里，晃一晃，星星就开始游泳。",bg:["#d9d2ff","#9790f2"],fx:{drops:["#8a70ff","#5b7fff","#c4b2ff","#ffd663"],chunks:["#fff2c2","#ffd35c","#a48cff"],dropCount:46,chunkCount:4,starCount:18},jiggle:1.18,slosh:!0},{id:"strawberry",name:"草莓",en:"STRAWBERRY",emoji:"🍓",category:"fruit",build:h_,sfx:"berry",burst:"噗啾！",burstColor:"#ef354b",desc:"小籽噼里啪啦，酸甜的红色小烟花。",bg:["#ffe0df","#ffa6ab"],fx:{drops:["#f22a45","#ff6464","#ffd4c4","#ffe783"],chunks:["#e6243c","#ff877a","#7ca540","#ffe08d"],dropCount:42,chunkCount:18,starCount:0},jiggle:.96},{id:"steak",name:"雪花牛排",en:"MARBLED STEAK",emoji:"🥩",category:"meat",build:P_,sfx:"steak",burst:"噗滋！",burstColor:"#b33c40",desc:"纹理漂亮的雪花牛，一刀下去汁水四溢。",bg:["#ffe0d4","#e8a295"],fx:{drops:["#c93e43","#e8726a","#ffd9ca","#f4d7b1"],chunks:["#b63b3e","#f1d6c1","#d45852","#77552e"],dropCount:44,chunkCount:22,starCount:0},jiggle:.82},{id:"ramenEgg",name:"溏心蛋",en:"JAMMY EGG",emoji:"🍳",category:"egg",build:T_,sfx:"ramenEgg",burst:"噗啾！",burstColor:"#e9902c",desc:"蛋黄流心，像一颗正要落山的太阳。",bg:["#fff0c7","#ffd182"],fx:{drops:["#f28a1a","#ffb34c","#fff3ce","#ffe08f"],chunks:["#fff8e8","#f6b239","#e88517"],dropCount:40,chunkCount:18,starCount:0},jiggle:1},{id:"orange",name:"橙子",en:"SUNSHINE ORANGE",emoji:"🍊",category:"fruit",build:f_,sfx:"orange",burst:"噗嗤！",burstColor:"#fb8a20",desc:"剥开一颗小太阳，满手都是清新的雾。",bg:["#ffe6ba","#ffbb69"],fx:{drops:["#ff951f","#ffb53e","#ffe1a1","#ffd06a"],chunks:["#ff9f2c","#ffe0a2","#5d8f3b"],dropCount:54,chunkCount:16,starCount:0},jiggle:.94},{id:"meatball",name:"爆汁牛肉丸",en:"JUICY MEATBALL",emoji:"🍡",category:"meat",build:I_,sfx:"meatball",burst:"咚！",burstColor:"#8a4724",desc:"Q 弹到会跳，咬开的瞬间汤汁飙出来。",bg:["#f3d3b1","#c7976c"],fx:{drops:["#9c5229","#b96e35","#f6d8a4","#ffd98e"],chunks:["#8d4c24","#b26c37","#e6caa1","#6f8e3c"],dropCount:44,chunkCount:24,starCount:0},jiggle:.86},{id:"avocado",name:"牛油果",en:"CREAMY AVOCADO",emoji:"🥑",category:"fruit",build:m_,sfx:"avocado",burst:"啵咕！",burstColor:"#6e9b34",desc:"绵密得像黄油，中间还藏着一颗胖果核。",bg:["#e4edc1","#a9c580"],fx:{drops:["#b2cc62","#e8e591","#fff1b7","#6e983d"],chunks:["#d4df7c","#86a942","#7a4b24","#466f2e"],dropCount:36,chunkCount:22,starCount:0},jiggle:.82},{id:"tangyuan",name:"黑芝麻汤圆",en:"SESAME TANGYUAN",emoji:"🍡",category:"sweet",build:N_,sfx:"tangyuan",burst:"噗糯！",burstColor:"#7d8f98",desc:"软软糯糯，一口咬开，黑芝麻流成了小河。",bg:["#eef0e6","#b4d2d0"],fx:{drops:["#2c1d14","#5f4330","#fff2dc","#a9c9c9"],chunks:["#fff5e4","#e7dac2","#2c1e16","#8bb1b1"],dropCount:38,chunkCount:22,starCount:0},jiggle:1.25},{id:"apple",name:"苹果",en:"CRUNCHY APPLE",emoji:"🍎",category:"fruit",build:p_,sfx:"apple",burst:"咔嘣！",burstColor:"#d9262c",desc:"清清脆脆的一声，是秋天咬下的第一口。",bg:["#ffe1d7","#ffaaa0"],fx:{drops:["#dc2430","#f5574e","#ffe6c7","#f4dc8b"],chunks:["#df3030","#ffe8c2","#f5d99a","#6e9b3d"],dropCount:40,chunkCount:22,starCount:0},jiggle:.96},{id:"quailEggs",name:"鹌鹑蛋",en:"QUAIL EGGS",emoji:"🪺",category:"egg",build:A_,sfx:"quailEggs",burst:"咔咔咔！",burstColor:"#b4874d",desc:"一窝可可爱爱的小蛋，敲起来像雨点。",bg:["#f7ead0","#d9bd8d"],fx:{drops:["#ffd66b","#ffecba","#f6e2c4"],chunks:["#f5e6cb","#b9956d","#e6b95e","#7b5f43"],dropCount:44,chunkCount:30,starCount:0},jiggle:.9},{id:"sausage",name:"烤肠",en:"GRILLED SAUSAGE",emoji:"🌭",category:"meat",build:L_,sfx:"sausage",burst:"啪！",burstColor:"#b3512e",desc:"焦香肠衣绷得紧紧的，一弹就爆汁。",bg:["#ffddbd","#e6a06e"],fx:{drops:["#c2542d","#e47a45","#ffd09a","#f4bd71"],chunks:["#b24d28","#dd7a46","#f6d2a1","#d9b47d"],dropCount:42,chunkCount:20,starCount:0},jiggle:.9},{id:"dragonfruit",name:"火龙果",en:"DRAGON FRUIT",emoji:"🐉",category:"fruit",build:g_,sfx:"dragonfruit",burst:"啪叽！",burstColor:"#e92b79",desc:"玫红色的鳞片底下，藏着星星点点的黑籽。",bg:["#ffd3e0","#f179a8"],fx:{drops:["#f22d7c","#ff70a7","#ffd5e3","#ffe8f1"],chunks:["#f65d97","#fff1e7","#28201f","#9ccf5d"],dropCount:48,chunkCount:22,starCount:0},jiggle:1.05},{id:"flan",name:"焦糖布丁",en:"CARAMEL FLAN",emoji:"🍮",category:"sweet",build:O_,sfx:"flan",burst:"Duang！",burstColor:"#d69021",desc:"晃呀晃，焦糖和奶香一起抖三抖。",bg:["#fff0bd","#f4c268"],fx:{drops:["#ffd154","#ffe79a","#9a4715","#fff5ce"],chunks:["#ffd262","#f5b73f","#8b3c16","#fff5dc"],dropCount:42,chunkCount:20,starCount:0},jiggle:1.38},{id:"lemon",name:"柠檬",en:"SOUR LEMON",emoji:"🍋",category:"fruit",build:d_,sfx:"lemon",burst:"噗呲！",burstColor:"#eac41d",desc:"酸得眯起眼睛，空气里全是清爽的小气泡。",bg:["#fff6c6","#f4df81"],fx:{drops:["#ffe13c","#fff07c","#fff9cc","#d7d64e"],chunks:["#ffe64f","#fff4b0","#6f9636"],dropCount:50,chunkCount:14,starCount:0},jiggle:.95},{id:"duckEgg",name:"咸鸭蛋",en:"SALTED DUCK EGG",emoji:"🥚",category:"egg",build:E_,sfx:"duckEgg",burst:"咔沙！",burstColor:"#c79f50",desc:"蓝绿色的壳，流着红油的沙沙蛋黄。",bg:["#e0f0e6","#b1d5cb"],fx:{drops:["#f08219","#ffb13d","#fff3ca","#b4d8d0"],chunks:["#b7d6cb","#eaf5e8","#f59c28","#c6751e"],dropCount:40,chunkCount:22,starCount:0},jiggle:.95},{id:"blueberry",name:"蓝莓",en:"BLUEBERRY CLUSTER",emoji:"🫐",category:"fruit",build:S_,sfx:"blueberry",burst:"啵啵！",burstColor:"#4e58a2",desc:"一颗又一颗，小小的紫色果汁炸弹。",bg:["#dedcf8","#8d92cd"],fx:{drops:["#485396","#6571b4","#a6a9e0","#d9d7fa"],chunks:["#55619d","#c3c5b5","#7a8f3d","#2e376c"],dropCount:50,chunkCount:22,starCount:0},jiggle:1},{id:"grapes",name:"葡萄串",en:"GRAPE CLUSTER",emoji:"🍇",category:"fruit",build:__,sfx:"grapes",burst:"啵啵啵！",burstColor:"#6d3b91",desc:"一串圆滚滚的满足，捏破时连汁带皮。",bg:["#e6d8f1","#b095d1"],fx:{drops:["#6fb239","#8bcb4d","#7b4a9e","#c9a9e1"],chunks:["#6b3a8e","#b393d2","#a9cc66","#47245d"],dropCount:50,chunkCount:22,starCount:0},jiggle:1},{id:"bacon",name:"培根",en:"SIZZLING BACON",emoji:"🥓",category:"meat",build:U_,sfx:"bacon",burst:"嘶啦！",burstColor:"#ad3d35",desc:"卷卷的培根边，煎得焦脆，一掰就碎。",bg:["#ffdcd1","#e8a397"],fx:{drops:["#b03932","#dd5e4d","#ffc7a8","#ffd99e"],chunks:["#a93633","#f3c8a9","#6e261e","#e76c57"],dropCount:42,chunkCount:24,starCount:0},jiggle:.76},{id:"mango",name:"芒果",en:"GOLDEN MANGO",emoji:"🥭",category:"fruit",build:v_,sfx:"mango",burst:"噗通！",burstColor:"#f5a219",desc:"金黄浓稠的果肉，像把夏天打成了果汁。",bg:["#ffecb5","#ffc160"],fx:{drops:["#ffb41d","#ffd24e","#ff7a20","#fff0ae"],chunks:["#ffc12c","#ffdd7a","#e67a23","#6c8c34"],dropCount:46,chunkCount:18,starCount:0},jiggle:1},{id:"teaEgg",name:"茶叶蛋",en:"TEA EGG",emoji:"🥚",category:"egg",build:w_,sfx:"teaEgg",burst:"咔啦！",burstColor:"#966234",desc:"裂纹里浸满茶香，连蛋黄都入了味。",bg:["#efd9bf","#c9a77d"],fx:{drops:["#6f4525","#a6713e","#ffd480","#e7ca9f"],chunks:["#9e6938","#d2ad7b","#603b21","#f6ddb3"],dropCount:38,chunkCount:24,starCount:0},jiggle:.95},{id:"gummyBear",name:"芝士小熊",en:"CHEESE GUMMY BEAR",emoji:"🧸",category:"squishy",build:V_,sfx:"gummy",burst:"啵嘤！",burstColor:"#e79c26",desc:"Q 弹的小熊软糖，肚子里还装着几颗小星星。",bg:["#ffebba","#ffc36b"],fx:{drops:["#ffc34c","#ffdb87","#ffa92a","#fff2c7"],chunks:["#ffbd45","#ffd679","#ffe6a6","#ffd35c"],dropCount:46,chunkCount:18,starCount:10},jiggle:1.3},{id:"kiwi",name:"猕猴桃",en:"KIWI HALF",emoji:"🥝",category:"fruit",build:x_,sfx:"kiwi",burst:"噗啾！",burstColor:"#7da33a",desc:"毛茸茸的外皮，切开是一圈绿色小太阳。",bg:["#e6efbf","#b4ce7c"],fx:{drops:["#8bb542","#c4db6a","#f6f2b5","#6a552f"],chunks:["#7fa93f","#e9eda2","#795a37","#22251b"],dropCount:42,chunkCount:20,starCount:0},jiggle:.96},{id:"peachSoda",name:"蜜桃气泡捏",en:"PEACH SODA SQUISH",emoji:"🫧",category:"squishy",build:k_,sfx:"peachSoda",burst:"咕噜！",burstColor:"#f06695",desc:"粉粉的汽水在掌心咕噜咕噜，小气泡往上跑。",bg:["#ffdce8","#ff9ebd"],fx:{drops:["#ff8aae","#ffb5cc","#ffe8f1","#fff0c0"],chunks:["#ffc0d3","#ffe36c","#ffffff","#db4c83"],dropCount:48,chunkCount:4,starCount:13},jiggle:1.19,slosh:!0},{id:"tomato",name:"番茄",en:"JUICY TOMATO",emoji:"🍅",category:"fruit",build:y_,sfx:"tomato",burst:"啪滋！",burstColor:"#e63b29",desc:"薄薄的皮一绷紧，酸甜的汁就冲了出来。",bg:["#ffe0d2","#ffaca0"],fx:{drops:["#ef3d2c","#ff6c52","#ffd59c","#ffe9d0"],chunks:["#e23527","#ff957d","#7e9e3c","#ffe7a1"],dropCount:54,chunkCount:18,starCount:0},jiggle:1.02},{id:"durian",name:"榴莲",en:"KING DURIAN",emoji:"👑",category:"fruit",build:M_,sfx:"durian",burst:"轰！",burstColor:"#939b3c",desc:"带刺的王者，闻着有脾气，捏开是奶油般的甜。",bg:["#edefc3","#c3c47d"],fx:{drops:["#e8c54c","#fff09c","#c8b84a","#fff4d1"],chunks:["#9ca43d","#c9c66a","#f3d563","#6f6b2e"],dropCount:44,chunkCount:30,starCount:0},jiggle:.72},{id:"oceanStars",name:"海盐星星捏",en:"SEA SALT STAR SQUISH",emoji:"🌊",category:"squishy",build:G_,sfx:"oceanStars",burst:"哗啦！",burstColor:"#2e8fc2",desc:"像握住一小片海，清清凉凉，星星在浪里打滚。",bg:["#d0ecf6","#86c8e8"],fx:{drops:["#6ed3ef","#a8eaff","#e8faff","#ffe07b"],chunks:["#fff0b0","#ffe064","#82d6ee","#fff8e0"],dropCount:50,chunkCount:4,starCount:17},jiggle:1.17,slosh:!0}],$i=W_.map((i,t)=>({...i,no:t+1,categoryInfo:ma[i.category]})),Wi=Object.fromEntries($i.map(i=>[i.id,i])),X_=$i.length,yo=$i.map(i=>i.id),pl="poplab-save-v2",ml="poplab-tool",q_=2.25,gl=["hand","mallet","roller","sledge"],Y_=i=>1-Math.pow(1-i,3),j_=i=>1+2.35*Math.pow(i-1,3)+1.35*Math.pow(i-1,2);function _l(i){const t=i.slice();for(let e=t.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}class Z_{constructor(t,e){this.canvas=t,this.appEl=e,this.events=new EventTarget,this.stage=new Hg(t),this.fx=new Xg(this.stage),this.toolRig=new a_(this.stage),this.sfx=new c_,this.state="intro",this.started=!1,this.tool="hand",this.currentDef=null,this.currentId=null,this.itemObj=null,this.holder=new Xt,this.holder.position.y=this.stage.plateTop,this.stage.scene.add(this.holder),this.pressure=0,this.squash=0,this.squashVel=0,this.entryT=0,this.time=0,this.idleT=0,this.stateTime=0,this.slosh=new it(0,0),this.sloshVel=new it(0,0),this.activePointerId=null,this.downX=0,this.downY=0,this.lastX=0,this.lastY=0,this.dragDist=0,this.moved=!1,this.startedOnItem=!1,this.squeezing=!1,this.rolling=!1,this.rollAccum=0,this.squeezeSoundT=0,this.rollSoundT=0,this.raycaster=new kf,this.pointer=new it,this.hitSphere=new Si(new P(0,0,0),1),this.total=0,this.seen=new Set,this.bag=[],this._loadSave(),this._bindPointer();const n=(()=>{try{return localStorage.getItem(ml)}catch{return null}})();gl.includes(n)&&(this.tool=n),this.toolRig.setTool(this.tool),this._loadItem("peach",{initial:!0}),this.bag=this.bag.filter(s=>s!==this.currentId),this._save(),this.stage.setAutoRotate(!0)}on(t,e){const n=s=>e(s.detail);return this.events.addEventListener(t,n),()=>this.events.removeEventListener(t,n)}emit(t,e={}){this.events.dispatchEvent(new CustomEvent(t,{detail:e}))}_loadSave(){try{const t=JSON.parse(localStorage.getItem(pl)||"null");t&&typeof t=="object"&&(this.total=Math.max(0,Number(t.total)||0),this.seen=new Set((Array.isArray(t.seen)?t.seen:[]).filter(e=>Wi[e])),this.bag=(Array.isArray(t.bag)?t.bag:[]).filter(e=>Wi[e]))}catch{}this.bag.length||(this.bag=_l(yo))}_save(){try{localStorage.setItem(pl,JSON.stringify({total:this.total,seen:[...this.seen],bag:this.bag}))}catch{}}_takeNextId(){let t=this.bag.findIndex(n=>n!==this.currentId&&Wi[n]);t<0&&(this.bag=_l(yo),t=this.bag.findIndex(n=>n!==this.currentId),t<0&&(t=0));const e=this.bag.splice(t,1)[0]||yo[0];return this._save(),e}_disposeCurrent(){if(!this.itemObj)return;this.itemObj.built.root.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(s=>{s.dispose()})}),this.holder.remove(this.itemObj.pivot),this.itemObj=null}_loadItem(t,e={}){const n=Wi[t];if(!n)return!1;this.toolRig.cancelHit(),this.squeezing=!1,this.rolling=!1,this.toolRig.setRolling(!1),this._disposeCurrent(),this.fx.fadeDecal(.55);const s=n.build(),r=new Jn().setFromObject(s.root);if(r.isEmpty())throw new Error("Empty model: "+t);const o=r.getSize(new P),a=r.getCenter(new P),c=Math.max(o.x,o.y,o.z,.001),l=q_/c,h=new Xt;h.add(s.root),h.scale.setScalar(l),s.root.position.set(-a.x,-r.min.y,-a.z);const u=new Xt;u.add(h),this.holder.add(u);const f=o.clone().multiplyScalar(l);return this.itemObj={def:n,built:s,pivot:u,norm:h,size:f,scaleK:l},this.currentDef=n,this.currentId=t,this.hitSphere.center.set(0,this.stage.plateTop+f.y*.5,0),this.hitSphere.radius=Math.max(f.x,f.z,f.y*.7)*.54,this.centerWorld=new P(0,this.stage.plateTop+f.y*.5,0),this.pressure=0,this.squash=0,this.squashVel=0,this.entryT=0,this.idleT=0,this.rollAccum=0,this.slosh.set(0,0),this.sloshVel.set(0,0),this.squeezeSoundT=0,this.emit("item",{def:n}),this.emit("progress",{value:0}),!0}async start(){return this.itemObj||this._loadItem(this._takeNextId()),this.state==="intro"&&(this.state="playing",this.started=!0,this.idleT=0,this.emit("started")),await this.sfx.unlock(),!0}setTool(t){if(!(!gl.includes(t)||t===this.tool)){this.toolRig.cancelHit(),this.squeezing=!1,this.rolling=!1,this.toolRig.setRolling(!1),this.tool=t,this.toolRig.setTool(t),this.entryT=.6;try{localStorage.setItem(ml,t)}catch{}this.sfx.uiTick("tap"),this.emit("tool",{tool:t})}}chooseItem(t){if(this.state!=="playing"||!Wi[t]||t===this.currentId)return!1;const e=this.bag.indexOf(t);return e>=0&&this.bag.splice(e,1),this._loadItem(t,{manual:!0}),this.sfx.uiTick("tap"),this._save(),!0}interrupt(){this.activePointerId=null,this.squeezing=!1,this.rolling=!1,this.toolRig.setRolling(!1),this.appEl.classList.remove("is-dragging")}_bindPointer(){this.canvas.addEventListener("pointerdown",t=>this._onPointerDown(t)),window.addEventListener("pointermove",t=>this._onPointerMove(t),{passive:!0}),window.addEventListener("pointerup",t=>this._onPointerUp(t,!1)),window.addEventListener("pointercancel",t=>this._onPointerUp(t,!0)),window.addEventListener("blur",()=>{this.activePointerId!==null&&this.interrupt()}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.interrupt()})}_ndcFromEvent(t){const e=this.canvas.getBoundingClientRect();this.pointer.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1)}_hitTest(t){if(!this.itemObj)return!1;this._ndcFromEvent(t),this.raycaster.setFromCamera(this.pointer,this.stage.camera);try{if(this.raycaster.intersectObject(this.itemObj.pivot,!0).length>0)return!0}catch{}return this.raycaster.ray.intersectsSphere(this.hitSphere)}_onPointerDown(t){this.state!=="playing"||!this.itemObj||t.pointerType==="mouse"&&t.button!==0||this.activePointerId===null&&(this.activePointerId=t.pointerId,this.downX=this.lastX=t.clientX,this.downY=this.lastY=t.clientY,this.dragDist=0,this.moved=!1,this.startedOnItem=this._hitTest(t),this.idleT=0,this.stage.setAutoRotate(!1),this.appEl.classList.add("is-dragging"),this.startedOnItem&&!this.toolRig.busy&&(this.tool==="hand"?(this.squeezing=!0,this.squeezeSoundT=0):this.tool==="roller"&&(this.rolling=!0,this.rollAccum=0,this.toolRig.setRolling(!0))))}_onPointerMove(t){if(t.pointerId!==this.activePointerId)return;const e=t.clientX-this.lastX,n=t.clientY-this.lastY;if(this.lastX=t.clientX,this.lastY=t.clientY,this.dragDist+=Math.hypot(e,n),this.dragDist>7&&(this.moved=!0),(e||n)&&(this.sloshVel.x=Ae(this.sloshVel.x-e*.036,-6.5,6.5),this.sloshVel.y=Ae(this.sloshVel.y+n*.024,-4.5,4.5)),this.state==="playing"&&this.rolling&&this.startedOnItem){const s=Math.hypot(e,n);s>.45&&(this.rollAccum+=s,this._setPressure(this.pressure+Math.min(s,90)*.00188),this.sfx.roll(this.pressure),this.squashVel+=Math.min(s,30)*.035,this.pressure>=.999&&this.smash("roller"))}}_onPointerUp(t,e=!1){if(t.pointerId!==this.activePointerId)return;const n=this.tool,s=this.startedOnItem,r=this.moved,o=this.squeezing,a=this.rolling;if(this.activePointerId=null,this.squeezing=!1,this.rolling=!1,this.toolRig.setRolling(!1),this.appEl.classList.remove("is-dragging"),this.idleT=0,e||this.state!=="playing"||!this.itemObj)return;const c=this.currentId;(o||a)&&this.sfx.release(c),(n==="mallet"||n==="sledge")&&s&&!r&&!this.toolRig.busy&&this.toolRig.playHit(n,()=>this._applyToolHit(n))}_applyToolHit(t){if(!(this.state!=="playing"||!this.itemObj)){if(this.currentDef,this.sfx.impact(t),t==="sledge"){this.squashVel+=4.8,this._setPressure(1),this.smash("sledge");return}t==="mallet"&&(this.squashVel+=3.1,this._setPressure(this.pressure+.36),this.pressure>=.999&&this.smash("mallet"))}}_setPressure(t){const e=Ae(t),n=Math.abs(e-this.pressure);this.pressure=e,(n>=.003||e===0||e===1)&&this.emit("progress",{value:e})}smash(t="hand"){if(this.state!=="playing"||!this.itemObj)return;const e=this.currentDef;this.squeezing=!1,this.rolling=!1,this.toolRig.setRolling(!1),this.state="smashing",this.stateTime=0,this.idleT=0,this.stage.setAutoRotate(!1),this._setPressure(1),this.itemObj.pivot.visible=!1,this.sfx.smash(e.id),this.fx.burst(e,this.centerWorld.clone()),this.total+=1,this.seen.add(e.id),this._save(),this.emit("smash",{def:e,total:this.total,tool:t}),this.emit("stats",{total:this.total,seen:this.seen.size})}_nextItem(){const t=this._takeNextId();this._loadItem(t,{auto:!0}),this.state="playing",this.stateTime=0,this.idleT=0,this.emit("state",{state:"playing"})}update(t){t=Math.min(Math.max(t,0),.05),this.time+=t,this.fx.update(t),this.stage.updateDust(this.time);const e=3.2;this.sloshVel.x+=(-27*this.slosh.x-e*this.sloshVel.x)*t,this.sloshVel.y+=(-27*this.slosh.y-e*this.sloshVel.y)*t,this.slosh.x+=this.sloshVel.x*t,this.slosh.y+=this.sloshVel.y*t;const n=this.slosh.length();n>1.05&&this.slosh.multiplyScalar(1.05/n);let s=0;this.state==="playing"&&(this.squeezing&&this.tool==="hand"?s=.07+this.pressure*.74:this.rolling&&this.tool==="roller"&&(s=.08+this.pressure*.64));const r=11.5;if(this.squashVel+=(-132*(this.squash-s)-r*this.squashVel)*t,this.squash+=this.squashVel*t,this.squash=Ae(this.squash,-.26,.86),this.entryT+=t,this.itemObj){const a=this.currentDef.jiggle||1,c=Y_(Ae(this.entryT/.5)),l=Math.max(.015,j_(Ae(this.entryT/.56))),h=this.squash,u=1+h*.33*a,f=Math.max(.22,1-h*.46*a);this.itemObj.pivot.scale.set(u*l,f*l,u*l),this.itemObj.pivot.rotation.y=(1-c)*.62,this.itemObj.pivot.rotation.z=Math.sin(this.time*5.2)*h*.018,this.itemObj.built.update&&this.state!=="smashing"&&this.itemObj.built.update(t,this.time,{slosh:this.slosh,squash:h,pressure:this.pressure,time:this.time,tool:this.tool,state:this.state})}this.state==="playing"?(this.squeezing&&this.tool==="hand"&&this.itemObj&&(this._setPressure(this.pressure+t*.72),this.squeezeSoundT-=t,this.squeezeSoundT<=0&&(this.sfx.squish(this.currentId,this.pressure),this.squeezeSoundT=cn(.145,.085,this.pressure)),this.pressure>=.999&&this.smash("hand")),this.activePointerId===null&&!this.toolRig.busy&&(this.idleT+=t,this.idleT>5.5&&this.stage.setAutoRotate(!0))):this.state==="smashing"&&(this.stateTime+=t,this.stateTime>=1.42&&this._nextItem()),this.stage.controls.update(t),this.toolRig.update(t)}render(){this.stage.render()}}const K_=[{id:"orange-soda",title:"橘子汽水",subtitle:"Sunny Fizz",mood:"晴朗",key:"C 大调",bpm:112,duration:51.43,file:"orange-soda.mp3",accent:"#FFB13B"},{id:"cloud-letter",title:"云朵来信",subtitle:"A Cloud's Letter",mood:"温柔",key:"F 大调",bpm:92,duration:46.96,file:"cloud-letter.mp3",accent:"#A8C8EC"},{id:"night-flight",title:"夜航",subtitle:"Lights Below Stars",mood:"夜晚",key:"D 小调",bpm:78,duration:49.23,file:"night-flight.mp3",accent:"#6F7DE0"},{id:"breeze-store",title:"晚风便利店",subtitle:"Open Late for You",mood:"俏皮",key:"G 大调",bpm:120,duration:44,file:"breeze-store.mp3",accent:"#F58B7A"},{id:"afternoon-shower",title:"午后阵雨",subtitle:"Afternoon Shower",mood:"清新",key:"D 大调",bpm:100,duration:48,file:"afternoon-shower.mp3",accent:"#55BEB0"},{id:"moon-closed",title:"月亮打烊了",subtitle:"Sleep Tight, Moon",mood:"治愈",key:"E♭ 大调",bpm:76,duration:44.21,file:"moon-closed.mp3",accent:"#E8C77A"}];function vl(i){if(!Number.isFinite(i))return"0:00";const t=Math.max(0,Math.round(i));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}class $_{constructor(){this.tracks=K_,this.index=0,this.playing=!1,this.started=!1,this.userEnabled=!0,this._resumeOnVisible=!1,this.audio=new Audio,this.audio.preload="metadata",this.audio.loop=!0,this.audio.volume=.56,this.audio.setAttribute("playsinline",""),this.listeners=new Set,this.audio.addEventListener("play",()=>{this.playing=!0,this._emit("state")}),this.audio.addEventListener("pause",()=>{this.playing=!1,this._emit("state")}),this.audio.addEventListener("timeupdate",()=>this._emit("progress")),this.audio.addEventListener("loadedmetadata",()=>this._emit("progress")),this.audio.addEventListener("error",()=>this._emit("error",{track:this.track})),this.audio.addEventListener("ended",()=>{this.playing&&this.audio.loop}),document.addEventListener("visibilitychange",()=>{document.hidden?this.playing&&(this._resumeOnVisible=!0,this.audio.pause()):this._resumeOnVisible&&(this._resumeOnVisible=!1,this.audio.play().catch(()=>{}))});try{const t=Number(localStorage.getItem("poplab-track-index"));Number.isInteger(t)&&t>=0&&t<this.tracks.length&&(this.index=t)}catch{}this._applySource()}get track(){return this.tracks[this.index]||this.tracks[0]}get progress(){const t=this.audio.duration;return!Number.isFinite(t)||t<=0?0:Math.min(1,Math.max(0,this.audio.currentTime/t))}get timeLabel(){return vl(this.audio.currentTime||0)}get durationLabel(){return vl(Number.isFinite(this.audio.duration)?this.audio.duration:this.track?.duration||0)}_emit(t,e){for(const n of this.listeners)try{n(t,this,e)}catch(s){console.error(s)}}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}_resolve(t){return new URL("music/"+encodeURIComponent(t),document.baseURI).href}_applySource(){const t=this.track;if(t){this.audio.src=this._resolve(t.file);try{this.audio.load()}catch{}}}async start(){if(!this.tracks.length)return!1;this.started=!0,this.userEnabled=!0,this.audio.src||this._applySource();try{return await this.audio.play(),!0}catch{return this.playing=!1,this._emit("state"),!1}}async playIndex(t){if(this.tracks.length){t=(t+this.tracks.length)%this.tracks.length,this.index=t,this.started=!0,this.userEnabled=!0;try{localStorage.setItem("poplab-track-index",String(t))}catch{}this._applySource(),this._emit("state");try{await this.audio.play()}catch{this.playing=!1,this._emit("state")}}}async toggle(){if(!this.started)return this.start();if(this.playing){this.audio.pause(),this.userEnabled=!1;return}this.userEnabled=!0;try{await this.audio.play()}catch{this.playing=!1,this._emit("state")}}async next(){await this.playIndex(this.index+1)}async prev(){await this.playIndex(this.index-1)}async setTrack(t){t===this.index&&this.playing||await this.playIndex(t)}async setUserEnabled(t){if(this.userEnabled=!!t,t){if(this.started)try{await this.audio.play()}catch{}}else this.audio.pause();this._emit("state")}pause(){this.audio.pause()}}const Ht=(i,t=document)=>t.querySelector(i),vs=(i,t=document)=>Array.from(t.querySelectorAll(i)),yr=i=>String(i).padStart(2,"0"),J_=i=>{if(!Number.isFinite(i))return"0:00";const t=Math.max(0,Math.round(i));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},xl={hand:{text:"按住果子用力捏 · 滑动旋转视角",icon:"#i-hand"},mallet:{text:"轻点果子敲一锤 · 连敲三下就爆",icon:"#i-mallet"},roller:{text:"按住果子来回擀 · 滑动旋转视角",icon:"#i-roller"},sledge:{text:"一锤定音 · 轻点一下直接爆开",icon:"#i-sledge"}};function Q_(i,t){const e=Ht("#app"),n=Ht("#stage"),s=Ht("#start-overlay"),r=Ht("#start-btn"),o=Ht("#modal-layer"),a=Ht("#collection-sheet"),c=Ht("#music-sheet"),l=Ht("#help-modal"),h=Ht("#collection-btn"),u=Ht("#music-btn"),f=Ht("#help-btn"),d=Ht("#brand-btn"),g=Ht("#burst-layer"),_=Ht("#live-region"),m=Ht("#toast"),p=Ht("#meter"),x=Ht("#meter-fill"),M=Ht("#meter-label"),v=Ht("#collection-grid"),T=Ht("#collection-filters"),w=Ht("#collection-title-count"),C=Ht("#collection-badge"),R=Ht("#total-count"),y=Ht("#track-list"),b=Ht("#now-playing"),D=Ht("#np-cover"),U=Ht("#np-kicker"),k=Ht("#np-title"),F=Ht("#np-sub"),H=Ht("#np-progress-fill"),j=Ht("#music-play"),Q=Ht("#music-prev"),q=Ht("#music-next"),pt=Ht("#sfx-toggle"),xt=Ht("#music-toggle"),Et=vs(".tool-btn"),kt=Ht("#hint-pill"),ee=kt.querySelector("use"),le=Ht("#hint-text"),se=Ht("#item-name"),tt=Ht("#item-en"),ot=Ht("#item-desc"),wt=Ht("#item-index"),Lt=Ht("#cat-badge");let St=null,Kt=null,oe="all",L=0,rt=!1,J=!0,K=!0;try{J=localStorage.getItem("poplab-sfx-enabled")!=="0",K=localStorage.getItem("poplab-music-enabled")!=="0"}catch{}i.sfx.setEnabled(J),K||(t.userEnabled=!1),pt.checked=J,xt.checked=K;function $(N,G=2200){m.textContent=N,m.classList.add("is-visible"),clearTimeout(L),L=setTimeout(()=>m.classList.remove("is-visible"),G)}function gt(){R.textContent=String(i.total),C.textContent=String(i.seen.size),w.textContent=`${i.seen.size} / ${X_}`,St==="collection"&&S()}function lt(N){if(!N)return;const G=N.categoryInfo||ma[N.category];se.textContent=N.name,tt.textContent=N.en,ot.textContent=N.desc,wt.textContent=yr(N.no),Lt.textContent=G.name,e.style.setProperty("--accent",G.accent),e.style.setProperty("--accent-ink",G.accentInk),_t(0),St==="collection"&&S()}function _t(N){const G=Math.max(0,Math.min(1,Number(N)||0)),at=Math.round(G*100);x.style.width=`${G*100}%`,p.setAttribute("aria-valuenow",String(at)),p.classList.toggle("is-max",G>=.999),M.innerHTML=`捏爆进度 <b>${at}%</b>`}function Wt(N){Et.forEach(at=>{const ct=at.dataset.tool===N;at.classList.toggle("is-active",ct),at.setAttribute("aria-checked",ct?"true":"false"),at.tabIndex=ct?0:-1}),e.dataset.tool=N;const G=xl[N]||xl.hand;le.textContent=G.text,ee.setAttribute("href",G.icon),kt.classList.remove("is-pulse"),kt.offsetWidth,kt.classList.add("is-pulse")}function Gt(N){const G=document.createElement("div");G.className="burst-flash",g.append(G),setTimeout(()=>G.remove(),480);const at=document.createElement("div");at.className="burst-word",at.style.setProperty("--rot",`${(Math.random()*14-8).toFixed(1)}deg`),at.style.setProperty("--burst",N.burstColor||N.categoryInfo.accent);const ct=document.createElement("span");ct.textContent=N.burst||"啵！";const et=document.createElement("small");et.append("解压值 ");const zt=document.createElement("b");zt.textContent="+1",et.append(zt),at.append(ct,et),g.append(at),setTimeout(()=>at.remove(),1400),n.classList.remove("is-shaking"),n.offsetWidth,n.classList.add("is-shaking"),setTimeout(()=>n.classList.remove("is-shaking"),380),_.textContent=`${N.name}，${String(N.burst||"啵").replace(/[！!！～~]/g,"")}！解压值加一。`;try{navigator.vibrate&&navigator.vibrate([16,22,42])}catch{}}function A(){const N={};$i.forEach(ct=>{N[ct.category]=(N[ct.category]||0)+1});const G=document.createDocumentFragment();[{key:"all",label:"全部",count:$i.length},...H_.map(ct=>({key:ct,label:ma[ct].name,count:N[ct]||0}))].forEach(ct=>{const et=document.createElement("button");et.type="button",et.className=`filter-chip${ct.key===oe?" is-active":""}`,et.dataset.filter=ct.key,et.setAttribute("role","tab"),et.setAttribute("aria-selected",ct.key===oe?"true":"false"),et.textContent=`${ct.label} ${ct.count}`,G.append(et)}),T.replaceChildren(G)}function S(){const N=document.createDocumentFragment();for(const G of $i){if(oe!=="all"&&G.category!==oe)continue;const at=i.seen.has(G.id),ct=i.currentId===G.id&&at,et=document.createElement("button");et.type="button",et.className=`collection-card ${at?"is-seen":"is-locked"}${ct?" is-current":""}`,et.dataset.itemId=G.id,et.dataset.seen=at?"1":"0",et.style.setProperty("--card-a",G.bg[0]),et.style.setProperty("--card-b",G.bg[1]),et.setAttribute("aria-label",at?`${G.name}，第 ${G.no} 号，点击让它上台`:`第 ${G.no} 号，未解锁`),at?(et.innerHTML=`<span class="cc-num">${yr(G.no)}</span><span class="cc-emoji">${G.emoji}</span><span class="cc-text"><span class="cc-name"></span><span class="cc-cat"></span></span>${ct?'<span class="cc-current">在台上</span>':""}`,Ht(".cc-name",et).textContent=G.name,Ht(".cc-cat",et).textContent=`${G.categoryInfo.name} · ${G.categoryInfo.en}`):et.innerHTML=`<span class="cc-num">${yr(G.no)}</span><span class="cc-emoji">?</span><span class="cc-text"><span class="cc-name">未解锁</span><span class="cc-cat">捏爆它就能点亮</span></span>`,N.append(et)}if(N.childNodes.length)v.replaceChildren(N);else{const G=document.createElement("p");G.className="sheet-lead",G.textContent="这个分类还没有登场，换个分类看看。",v.replaceChildren(G)}}const z=t.tracks||[];function Y(){const N=document.createDocumentFragment();z.forEach((at,ct)=>{const et=document.createElement("button");et.type="button",et.className="track-row",et.dataset.track=String(ct),et.setAttribute("role","option"),et.setAttribute("aria-selected","false"),et.innerHTML=`<span class="track-index">${yr(ct+1)}</span><span class="track-eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="track-meta"><span class="track-title"></span><span class="track-sub"></span></span><span class="track-dur">${J_(at.duration||0)}</span>`,Ht(".track-title",et).textContent=at.title,Ht(".track-sub",et).textContent=`${at.subtitle||""}${at.key?" · "+at.key:""}${at.bpm?" · "+at.bpm+" BPM":""}`,N.append(et)}),y.replaceChildren(N);const G=Ht("#music-title span");G&&(G.textContent=`${z.length} 首`)}function st(){const N=t.track;if(!N)return;const G=t.playing;k.textContent=N.title,F.textContent=`${N.key||""} · ${N.bpm||""} BPM · ${N.mood||""}`,U.textContent=G?"NOW PLAYING":t.started?"PAUSED · 轻触继续":"READY · 点击播放",b.classList.toggle("is-playing",G),D.style.background=`linear-gradient(140deg, #ffe29a, ${N.accent||"#ff9d55"})`,j.querySelector("use").setAttribute("href",G?"#i-pause":"#i-play"),j.setAttribute("aria-label",G?"暂停播放":"播放钢琴曲"),u.classList.toggle("is-playing",G),u.setAttribute("aria-label",G?"打开歌单，正在播放":"打开歌单"),c&&!c.hidden&&Z();for(const ct of vs(".track-row",y)){const zt=Number(ct.dataset.track)===t.index;ct.classList.toggle("is-active",zt),ct.classList.toggle("is-playing",zt&&G),ct.setAttribute("aria-selected",zt?"true":"false")}}function Z(){H.style.width=`${(t.progress||0)*100}%`}t.subscribe(N=>{if(N==="progress"){St==="music"&&Z();return}if(N==="error"){$("这首钢琴曲没加载出来，换一首试试～",2600);return}st()});function Rt(){return vs('button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',o).filter(N=>N.offsetParent!==null)}function ut(N){if(!i.started)return;i.interrupt(),Kt=document.activeElement,St=N,o.hidden=!1,o.classList.toggle("is-help",N==="help"),o.setAttribute("aria-hidden","false"),a.hidden=N!=="collection",c.hidden=N!=="music",l.hidden=N!=="help",N==="collection"&&S(),N==="music"&&(st(),Z()),i.sfx.uiTick("open");const G=()=>{const at=Rt();at.length&&at[0].focus({preventScroll:!0})};requestAnimationFrame(G),setTimeout(()=>{St===N&&!o.contains(document.activeElement)&&G()},70)}function Tt(){St&&(St=null,o.hidden=!0,o.setAttribute("aria-hidden","true"),o.classList.remove("is-help"),a.hidden=!0,c.hidden=!0,l.hidden=!0,i.sfx.uiTick("close"),Kt&&typeof Kt.focus=="function"&&Kt.focus({preventScroll:!0}))}r.addEventListener("click",()=>{rt||(rt=!0,r.disabled=!0,e.dataset.state="playing",s.classList.add("is-leaving"),s.setAttribute("aria-hidden","true"),i.start(),K?t.start():t.userEnabled=!1,setTimeout(()=>{s.hidden=!0,r.disabled=!1,rt=!1},680),setTimeout(()=>{i.sfx.uiTick("open")},420))}),Et.forEach(N=>N.addEventListener("click",()=>i.setTool(N.dataset.tool))),h.addEventListener("click",()=>ut("collection")),u.addEventListener("click",()=>ut("music")),f.addEventListener("click",()=>ut("help")),d.addEventListener("click",()=>ut("help")),vs("[data-close-modal]",o).forEach(N=>N.addEventListener("click",G=>{G.preventDefault(),Tt()})),o.addEventListener("keydown",N=>{if(N.key==="Escape"){N.preventDefault(),Tt();return}if(N.key!=="Tab"||!St)return;const G=Rt();if(!G.length)return;const at=G[0],ct=G[G.length-1];N.shiftKey&&document.activeElement===at?(N.preventDefault(),ct.focus()):!N.shiftKey&&document.activeElement===ct&&(N.preventDefault(),at.focus())}),T.addEventListener("click",N=>{const G=N.target.closest("[data-filter]");G&&(oe=G.dataset.filter,vs(".filter-chip",T).forEach(at=>{const ct=at===G;at.classList.toggle("is-active",ct),at.setAttribute("aria-selected",ct?"true":"false")}),S(),i.sfx.uiTick("tap"))}),v.addEventListener("click",N=>{const G=N.target.closest("[data-item-id]");if(!G)return;const at=G.dataset.itemId,ct=Wi[at];if(G.dataset.seen!=="1"){i.sfx.uiTick("tap"),$(`「${ct.name}」还没解锁，先捏爆一个随机好物吧。`);return}if(i.state!=="playing"){$("等这一口爆完，再让它上台～");return}if(at===i.currentId){$("它已经在台上啦，快捏爆它。");return}i.chooseItem(at)&&(Tt(),$(`「${ct.name}」重新上台，这次打算怎么捏？`))}),y.addEventListener("click",N=>{const G=N.target.closest(".track-row");if(!G)return;const at=Number(G.dataset.track);at===t.index?t.started?t.toggle():(K=!0,bt(),t.start()):t.playIndex(at),i.sfx.uiTick("tap")}),j.addEventListener("click",()=>{t.started?(t.playing||(K=!0),bt(),t.toggle()):(K=!0,bt(),t.start())}),Q.addEventListener("click",()=>{t.started?t.prev():(K=!0,bt(),t.start()),i.sfx.uiTick("tap")}),q.addEventListener("click",()=>{t.started?t.next():(K=!0,bt(),t.start()),i.sfx.uiTick("tap")});function bt(){try{localStorage.setItem("poplab-sfx-enabled",J?"1":"0"),localStorage.setItem("poplab-music-enabled",K?"1":"0")}catch{}pt.checked=J,xt.checked=K}pt.addEventListener("change",()=>{J=pt.checked,i.sfx.setEnabled(J),bt(),J&&i.sfx.uiTick("tap")}),xt.addEventListener("change",()=>{K=xt.checked,t.userEnabled=K,bt(),K?t.started?t.setUserEnabled(!0):t.start():t.setUserEnabled(!1)}),document.addEventListener("keydown",N=>{if(St){N.key==="Escape"&&(N.preventDefault(),Tt());return}if(!i.started||N.metaKey||N.ctrlKey||N.altKey)return;const G={1:"hand",2:"mallet",3:"roller",4:"sledge"};if(G[N.key]){const at=Et.find(ct=>ct.dataset.tool===G[N.key]);at&&at.click()}}),i.on("item",N=>lt(N.def)),i.on("progress",N=>_t(N.value)),i.on("tool",N=>Wt(N.tool)),i.on("stats",()=>{gt()}),i.on("smash",N=>{Gt(N.def)}),i.on("started",()=>{e.dataset.state="playing"}),A(),S(),Y(),gt(),lt(i.currentDef),Wt(i.tool),st(),Z();try{window.matchMedia("(pointer:fine)").matches&&requestAnimationFrame(()=>r.focus({preventScroll:!0}))}catch{}return{openModal:ut,closeModal:Tt,showToast:$,renderItem:lt,renderStats:gt}}function tv(){try{const i=document.createElement("canvas");return!!(window.WebGL2RenderingContext&&i.getContext("webgl2"))}catch{return!1}}function Ml(i){const t=document.getElementById("webgl-fallback"),e=document.getElementById("start-overlay"),n=document.getElementById("app");e&&(e.hidden=!0),t&&(t.hidden=!1),n&&n.classList.add("is-error"),console.error("[PopLab]",i)}function yl(){const i=document.getElementById("app"),t=document.getElementById("scene");if(!tv()){Ml("WebGL is not available");return}try{const e=new Z_(t,i),n=new $_,s=Q_(e,n);window.__poplab={game:e,music:n,ui:s};let r=performance.now();const o=a=>{requestAnimationFrame(o);const c=Math.min((a-r)/1e3,.05);r=a,e.update(c),e.render()};requestAnimationFrame(o)}catch(e){Ml(e)}t.addEventListener("contextmenu",e=>e.preventDefault()),"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",yl):yl();
