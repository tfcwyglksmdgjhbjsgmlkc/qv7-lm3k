(()=>{var ku=0,ch=1,Gu=2;var Ma=1,Tr=2,Ar=3,ps=0,Sn=1,fn=2,vn=0,Rr=1,Sa=2,hh=3,uh=4,ml=5;var ii=100,Vu=101,Wu=102,Xu=103,qu=104,Is=200,Yu=201,Zu=202,Ju=203,dh=204,fh=205,ba=206,$u=207,wa=208,Ku=209,Qu=210,ju=211,td=212,ed=213,nd=214,Uo=0,Fo=1,Oo=2,cr=3,Bo=4,zo=5,Ho=6,ko=7,ph=0,id=1,sd=2,Zn=0,Ea=1,Ls=2,Ta=3,Ds=4,Aa=5,Ns=6,Us=7,th="attached",rd="detached",mh=300,Fs=301,Cr=302,gl=303,xl=304,kn=1e3,bi=1001,Go=1002,rn=1003,ad=1004;var Ra=1005;var Ln=1006,_l=1007;var mi=1008;var An=1009,gh=1010,xh=1011,Pr=1012,vl=1013,gi=1014,Jn=1015,sn=1016,yl=1017,Ml=1018,Ki=1020,_h=35902,vh=35899,yh=1021,Mh=1022,Gn=1023,Zi=1026,xi=1027,Sl=1028,bl=1029,ms=1030,wl=1031;var El=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37488,Nl=37489,Da=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,zl=37811,Hl=37812,kl=37813,Gl=37814,Vl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,Jl=37821,$l=36492,Kl=36494,Ql=36495,jl=36283,tc=36284,Na=36285,ec=36286;var $r=2300,Vo=2301,Do=2302,eh=2303,nh=2400,ih=2401,sh=2402;var od=3200;var Ua=0,ld=1,Qi="",ke="srgb",Kr="srgb-linear",Qr="linear",Oe="srgb";var No=7680;var cd=519,hd=512,ud=513,dd=514,Sh=515,fd=516,pd=517,bh=518,wh=519,Eh=35044;var Th="300 es",ei=2e3,hr=2001;function Df(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Nf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=jr("canvas");return i.style.display="block",i}var ru={},ur=null;function ta(...i){let t="THREE."+i.shift();ur?ur("log",t,...i):console.log(t,...i)}function gd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=gd(i);let t="THREE."+i.shift();if(ur)ur("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=gd(i);let t="THREE."+i.shift();if(ur)ur("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Rs(...i){let t=i.join(" ");t in ru||(ru[t]=!0,ee(...i))}function xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _d={[Uo]:Uo,[Oo]:Ho,[Bo]:Bo,[cr]:zo,[Fo]:Fo,[Ho]:Oo,[ko]:ko,[zo]:cr},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tc=Math.PI/180,Wo=180/Math.PI;function gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function Uf(i,t){return(i%t+t)%t}function Ac(i,t,e){return(1-e)*i+e*t}function vd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(i,t){if(t.constructor===Float32Array)return i;let e=nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Md(i,t){if(t.constructor===Float32Array)return i;let e=nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],h=r[a+1],p=r[a+2],M=r[a+3];if(f!==M||l!==d||c!==h||u!==p){let m=l*d+c*h+u*p+f*M;m<0&&(d=-d,h=-h,p=-p,M=-M,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+d*o,c=c*g+h*o,u=u*g+p*o,f=f*g+M*o}else{l=l*g+d*o,c=c*g+h*o,u=u*g+p*o,f=f*g+M*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],h=r[a+2],p=r[a+3];return t[e]=o*p+u*f+l*h-c*d,t[e+1]=l*p+u*d+c*f-o*h,t[e+2]=c*p+u*h+o*d-l*f,t[e+3]=u*p-o*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),h=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"YZX":this._x=d*u*f+c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f-d*h*p;break;case"XZY":this._x=d*u*f-c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f+d*h*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(n>o&&n>f){let h=2*Math.sqrt(1+n-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-n-f);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rc.copy(this).projectOnVector(t),this.sub(Rc)}reflect(t){return this.sub(Rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new B,au=new ln,fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],p=n[8],M=s[0],m=s[3],g=s[6],_=s[1],S=s[4],y=s[7],w=s[2],b=s[5],x=s[8];return r[0]=a*M+o*_+l*w,r[3]=a*m+o*S+l*b,r[6]=a*g+o*y+l*x,r[1]=c*M+u*_+f*w,r[4]=c*m+u*S+f*b,r[7]=c*g+u*y+f*x,r[2]=d*M+h*_+p*w,r[5]=d*m+h*S+p*b,r[8]=d*g+h*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,h=c*r-a*l,p=e*f+n*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return t[0]=f*M,t[1]=(s*c-u*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=h*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cc.makeScale(t,e)),this}rotate(t){return Rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cc.makeRotation(-t)),this}translate(t,e){return Rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cc=new fe,ou=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ff(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Oe&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:t,whitePoint:n,transfer:Qr,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var Ae=Ff();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=jr("canvas")),Ws.width=t.width,Ws.height=t.height;let s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Of=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pc(s[a].image)):r.push(Pc(s[a]))}else r=Pc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Bf=0,Ic=new B,Dn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=Ln,a=mi,o=Gn,l=An,c=i.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=gs(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kn:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kn:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=mh;Dn.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],p=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-M)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+M)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(h+1)/2,w=(g+1)/2,b=(u+d)/4,x=(f+M)/4,v=(p+m)/4;return S>y&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=x/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=v/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=v/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-M)*(f-M)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-M)/_,this.z=(d-u)/_,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends qo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ea=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,d,h,p,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,d,h,p,M,m)}set(t,e,n,s,r,a,o,l,c,u,f,d,h,p,M,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=p,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,h=a*f,p=o*u,M=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+p*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=p+h*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,p=c*u,M=c*f;e[0]=d+M*o,e[4]=p*o-h,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=h*o-p,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,p=c*u,M=c*f;e[0]=d-M*o,e[4]=-a*f,e[8]=p+h*o,e[1]=h+p*o,e[5]=a*u,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,h=a*f,p=o*u,M=o*f;e[0]=l*u,e[4]=p*c-h,e[8]=d*c+M,e[1]=l*f,e[5]=M*c+d,e[9]=h*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,h=a*c,p=o*l,M=o*c;e[0]=l*u,e[4]=M-d*f,e[8]=p*f+h,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*f+p,e[10]=d-M*f}else if(t.order==="XZY"){let d=a*l,h=a*c,p=o*l,M=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+M,e[5]=a*u,e[9]=h*f-p,e[2]=p*f-h,e[6]=o*u,e[10]=M*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zf,t,Hf)}lookAt(t,e,n){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),es.crossVectors(n,Xn),es.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),es.crossVectors(n,Xn)),es.normalize(),oo.crossVectors(Xn,es),s[0]=es.x,s[4]=oo.x,s[8]=Xn.x,s[1]=es.y,s[5]=oo.y,s[9]=Xn.y,s[2]=es.z,s[6]=oo.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],p=n[2],M=n[6],m=n[10],g=n[14],_=n[3],S=n[7],y=n[11],w=n[15],b=s[0],x=s[4],v=s[8],C=s[12],A=s[1],P=s[5],L=s[9],H=s[13],I=s[2],V=s[6],q=s[10],Y=s[14],et=s[3],W=s[7],Z=s[11],K=s[15];return r[0]=a*b+o*A+l*I+c*et,r[4]=a*x+o*P+l*V+c*W,r[8]=a*v+o*L+l*q+c*Z,r[12]=a*C+o*H+l*Y+c*K,r[1]=u*b+f*A+d*I+h*et,r[5]=u*x+f*P+d*V+h*W,r[9]=u*v+f*L+d*q+h*Z,r[13]=u*C+f*H+d*Y+h*K,r[2]=p*b+M*A+m*I+g*et,r[6]=p*x+M*P+m*V+g*W,r[10]=p*v+M*L+m*q+g*Z,r[14]=p*C+M*H+m*Y+g*K,r[3]=_*b+S*A+y*I+w*et,r[7]=_*x+S*P+y*V+w*W,r[11]=_*v+S*L+y*q+w*Z,r[15]=_*C+S*H+y*Y+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],p=t[3],M=t[7],m=t[11],g=t[15],_=l*h-c*d,S=o*h-c*f,y=o*d-l*f,w=a*h-c*u,b=a*d-l*u,x=a*f-o*u;return e*(M*_-m*S+g*y)-n*(p*_-m*w+g*b)+s*(p*S-M*w+g*x)-r*(p*y-M*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],p=t[12],M=t[13],m=t[14],g=t[15],_=e*o-n*a,S=e*l-s*a,y=e*c-r*a,w=n*l-s*o,b=n*c-r*o,x=s*c-r*l,v=u*M-f*p,C=u*m-d*p,A=u*g-h*p,P=f*m-d*M,L=f*g-h*M,H=d*g-h*m,I=_*H-S*L+y*P+w*A-b*C+x*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return t[0]=(o*H-l*L+c*P)*V,t[1]=(s*L-n*H-r*P)*V,t[2]=(M*x-m*b+g*w)*V,t[3]=(d*b-f*x-h*w)*V,t[4]=(l*A-a*H-c*C)*V,t[5]=(e*H-s*A+r*C)*V,t[6]=(m*y-p*x-g*S)*V,t[7]=(u*x-d*y+h*S)*V,t[8]=(a*L-o*A+c*v)*V,t[9]=(n*A-e*L-r*v)*V,t[10]=(p*b-M*y+g*_)*V,t[11]=(f*y-u*b-h*_)*V,t[12]=(o*C-a*P-l*v)*V,t[13]=(e*P-n*C+s*v)*V,t[14]=(M*S-p*w-m*_)*V,t[15]=(u*w-f*S+d*_)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,h=r*u,p=r*f,M=a*u,m=a*f,g=o*f,_=l*c,S=l*u,y=l*f,w=n.x,b=n.y,x=n.z;return s[0]=(1-(M+g))*w,s[1]=(h+y)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(h-y)*b,s[5]=(1-(d+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+S)*x,s[9]=(m-_)*x,s[10]=(1-(d+M))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,u=1/o,f=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,e.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ei,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),p,M;if(l)p=r/(a-r),M=a*r/(a-r);else if(o===ei)p=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===hr)p=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ei,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),h=-(n+s)/(n-s),p,M;if(l)p=1/(a-r),M=a/(a-r);else if(o===ei)p=-2/(a-r),M=-(a+r)/(a-r);else if(o===hr)p=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xs=new B,li=new se,zf=new B(0,0,0),Hf=new B(1,1,1),es=new B,oo=new B,Xn=new B,cu=new se,hu=new ln,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kf=0,uu=new B,qs=new ln,ki=new se,lo=new B,Br=new B,Gf=new B,Vf=new ln,du=new B(1,0,0),fu=new B(0,1,0),pu=new B(0,0,1),mu={type:"added"},Wf={type:"removed"},Ys={type:"childadded",child:null},Lc={type:"childremoved",child:null},hn=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new cn,n=new ln,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new fe}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Br,lo,this.up):ki.lookAt(lo,Br,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(ki),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wf),Lc.child=t,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Gf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),h=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new B(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Me=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xf={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},co={h:0,s:0,l:0};function Dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Uf(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Dc(a,r,t+1/3),this.g=Dc(a,r,t),this.b=Dc(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Ae.workingToColorSpace(En.copy(this),t),Math.round(Ee(En.r*255,0,255))*65536+Math.round(Ee(En.g*255,0,255))*256+Math.round(Ee(En.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=ke){Ae.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(co);let n=Ac(ns.h,co.h,e),s=Ac(ns.s,co.s,e),r=Ac(ns.l,co.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Gt;Gt.NAMES=Sd;var pr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ia=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new B,Gi=new B,Nc=new B,Vi=new B,Zs=new B,Js=new B,gu=new B,Uc=new B,Fc=new B,Oc=new B,Bc=new Ge,zc=new Ge,Hc=new Ge,qi=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Gi.subVectors(n,e),Nc.subVectors(t,e);let a=ci.dot(ci),o=ci.dot(Gi),l=ci.dot(Nc),c=Gi.dot(Gi),u=Gi.dot(Nc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-h-p,p,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Bc.setScalar(0),zc.setScalar(0),Hc.setScalar(0),Bc.fromBufferAttribute(t,e),zc.fromBufferAttribute(t,n),Hc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bc,r.x),a.addScaledVector(zc,r.y),a.addScaledVector(Hc,r.z),a}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Gi.subVectors(t,e),ci.cross(Gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ci.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,n),Js.subVectors(r,n),Uc.subVectors(t,n);let l=Zs.dot(Uc),c=Js.dot(Uc);if(l<=0&&c<=0)return e.copy(n);Fc.subVectors(t,s);let u=Zs.dot(Fc),f=Js.dot(Fc);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Zs,a);Oc.subVectors(t,r);let h=Zs.dot(Oc),p=Js.dot(Oc);if(p>=0&&h<=p)return e.copy(r);let M=h*c-l*p;if(M<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Js,o);let m=u*p-h*f;if(m<=0&&f-u>=0&&h-p>=0)return gu.subVectors(r,s),o=(f-u)/(f-u+(h-p)),e.copy(s).addScaledVector(gu,o);let g=1/(m+M+d);return a=M*g,o=d*g,e.copy(n).addScaledVector(Zs,a).addScaledVector(Js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},di=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),uo.subVectors(this.max,zr),$s.subVectors(t.a,zr),Ks.subVectors(t.b,zr),Qs.subVectors(t.c,zr),is.subVectors(Ks,$s),ss.subVectors(Qs,Ks),ws.subVectors($s,Qs);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-ws.z,ws.y,is.z,0,-is.x,ss.z,0,-ss.x,ws.z,0,-ws.x,-is.y,is.x,0,-ss.y,ss.x,0,-ws.y,ws.x,0];return!kc(e,$s,Ks,Qs,uo)||(e=[1,0,0,0,1,0,0,0,1],!kc(e,$s,Ks,Qs,uo))?!1:(fo.crossVectors(is,ss),e=[fo.x,fo.y,fo.z],kc(e,$s,Ks,Qs,uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new B,new B,new B,new B,new B,new B,new B,new B],hi=new B,ho=new di,$s=new B,Ks=new B,Qs=new B,is=new B,ss=new B,ws=new B,zr=new B,uo=new B,fo=new B,Es=new B;function kc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Es.fromArray(i,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),u=n.dot(Es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var on=new B,po=new Et,qf=0,tn=class extends wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?nc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Md(t,this.array)}};var as=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yf=new di,Hr=new B,Gc=new B,Ei=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Gc)),this.expandByPoint(Hr.copy(t.center).sub(Gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zf=0,ti=new se,Vc=new hn,js=new B,qn=new di,kr=new di,xn=new B,Ve=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Df(t)?sa:as)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Vc.lookAt(t),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(qn.min,kr.min),qn.expandByPoint(xn),xn.addVectors(qn.max,kr.max),qn.expandByPoint(xn)):(qn.expandByPoint(kr.min),qn.expandByPoint(kr.max))}qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)xn.fromBufferAttribute(o,c),l&&(js.fromBufferAttribute(t,c),xn.add(js)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new B,l[C]=new B;let u=new B,f=new B,d=new B,h=new Et,p=new Et,M=new Et,m=new B,g=new B;function _(C,A,P){c[C]=c[A]=c[P]=1,u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,P),h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),M.fromBufferAttribute(r,P),f.sub(u),d.sub(u),p.sub(h),M.sub(h);let L=1/(p.x*M.y-M.x*p.y);isFinite(L)&&(m.copy(f).multiplyScalar(M.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-M.x).multiplyScalar(L),o[C].add(m),o[A].add(m),o[P].add(m),l[C].add(g),l[A].add(g),l[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,A=S.length;C<A;++C){let P=S[C],L=P.start,H=P.count;for(let I=L,V=L+H;I<V;I+=3)_(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new B,w=new B,b=new B,x=new B;function v(C){b.fromBufferAttribute(s,C),x.copy(b);let A=o[C];y.copy(A),y.sub(b.multiplyScalar(b.dot(A))).normalize(),w.crossVectors(x,A);let L=w.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,A=n.count;C<A;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,f=new B;if(t)for(let d=0,h=t.count;d<h;d+=3){let p=t.getX(d+0),M=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),h=0,p=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?h=l[M]*o.data.stride+o.offset:h=l[M]*u;for(let g=0;g<u;g++)d[p++]=c[h++]}return new tn(d,u,f)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,n);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ra=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var In=new B,mr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?nc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Md(t,this.data.array)}},Wc=new B,Jf=new B,$f=new fe,ui=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wc.subVectors(n,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$f.getNormalMatrix(t),s=this.coplanarPoint(Wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kf=0,Ti=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Rr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=fh,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Cs=class extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tr,Gr=new B,er=new B,nr=new B,ir=new Et,Vr=new Et,bd=new se,mo=new B,Wr=new B,go=new B,_u=new Et,Xc=new Et,vu=new Et,gr=class extends hn{constructor(t=new Cs){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ra(e,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new mr(n,3,0,!1)),tr.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=tr,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),bd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;xo(mo.set(-.5,-.5,0),nr,a,er,s,r),xo(Wr.set(.5,-.5,0),nr,a,er,s,r),xo(go.set(.5,.5,0),nr,a,er,s,r),_u.set(0,0),Xc.set(1,0),vu.set(1,1);let o=t.ray.intersectTriangle(mo,Wr,go,!1,Gr);if(o===null&&(xo(Wr.set(-.5,.5,0),nr,a,er,s,r),Xc.set(0,1),o=t.ray.intersectTriangle(mo,go,Wr,!1,Gr),o===null))return;let l=t.ray.origin.distanceTo(Gr);l<t.near||l>t.far||e.push({distance:l,point:Gr.clone(),uv:qi.getInterpolation(Gr,mo,Wr,go,_u,Xc,vu,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function xo(i,t,e,n,s,r){ir.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vr.x=r*ir.x-s*ir.y,Vr.y=s*ir.x+r*ir.y):Vr.copy(ir),i.copy(t),i.x+=Vr.x,i.y+=Vr.y,i.applyMatrix4(bd)}var Xi=new B,qc=new B,_o=new B,vo=new B,aa=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qc.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),vo.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_o),o=vo.dot(this.direction),l=-vo.dot(_o),c=vo.lengthSq(),u=Math.abs(1-a*a),f,d,h,p;if(u>0)if(f=a*l-o,d=a*o-l,p=r*u,f>=0)if(d>=-p)if(d<=p){let M=1/u;f*=M,d*=M,h=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qc).addScaledVector(_o,d),h}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,d=t.y-a.y,h=t.z-a.z,p=e.x-a.x,M=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,S=n.z-a.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(u),x,v,C,A,P,L,H,I,V,q,Y,et;if(y>=w&&y>=b?(C=l,L=f,V=p,et=g,l>=0?(x=c,v=u,A=d,P=h,H=M,I=m,q=_,Y=S):(x=u,v=c,A=h,P=d,H=m,I=M,q=S,Y=_)):w>=b?(C=c,L=d,V=M,et=_,c>=0?(x=u,v=l,A=h,P=f,H=m,I=p,q=S,Y=g):(x=l,v=u,A=f,P=h,H=p,I=m,q=g,Y=S)):(C=u,L=h,V=m,et=S,u>=0?(x=l,v=c,A=f,P=d,H=p,I=M,q=g,Y=_):(x=c,v=l,A=d,P=f,H=M,I=p,q=_,Y=g)),C===0)return null;let W=x/C,Z=v/C,K=1/C,yt=A-W*L,Rt=P-Z*L,tt=H-W*V,gt=I-Z*V,xt=q-W*et,Nt=Y-Z*et,it=xt*gt-Nt*tt,It=yt*Nt-Rt*xt,ne=tt*Rt-gt*yt;if(s){if(it<0||It<0||ne<0)return null}else if((it<0||It<0||ne<0)&&(it>0||It>0||ne>0))return null;let Q=it+It+ne;if(Q===0)return null;let dt=K*(it*L+It*V+ne*et);return(Q>0?dt<0:dt>0)?null:this.at(dt/Q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ai=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yu=new se,Ts=new aa,yo=new Ei,Mu=new B,Mo=new B,So=new B,bo=new B,Yc=new B,wo=new B,Su=new B,Eo=new B,$t=class extends hn{constructor(t=new Ve,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Yc.fromBufferAttribute(f,t),a?wo.addScaledVector(Yc,u):wo.addScaledVector(Yc.sub(e),u))}e.add(wo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(yo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(yo,Mu)===null||Ts.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,M=d.length;p<M;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,h.start),S=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=_,w=S;y<w;y+=3){let b=o.getX(y),x=o.getX(y+1),v=o.getX(y+2);s=To(this,g,t,n,c,u,f,b,x,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),M=Math.min(o.count,h.start+h.count);for(let m=p,g=M;m<g;m+=3){let _=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=To(this,a,t,n,c,u,f,_,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,M=d.length;p<M;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,h.start),S=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=_,w=S;y<w;y+=3){let b=y,x=y+1,v=y+2;s=To(this,g,t,n,c,u,f,b,x,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),M=Math.min(l.count,h.start+h.count);for(let m=p,g=M;m<g;m+=3){let _=m,S=m+1,y=m+2;s=To(this,a,t,n,c,u,f,_,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qf(i,t,e,n,s,r,a,o){let l;if(t.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ps,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Eo);return c<e.near||c>e.far?null:{distance:c,point:Eo.clone(),object:i}}function To(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Mo),i.getVertexPosition(l,So),i.getVertexPosition(c,bo);let u=Qf(i,t,e,n,Mo,So,bo,Su);if(u){let f=new B;qi.getBarycoord(Su,Mo,So,bo,f),s&&(u.uv=qi.getInterpolatedAttribute(s,o,l,c,f,new Et)),r&&(u.uv1=qi.getInterpolatedAttribute(r,o,l,c,f,new Et)),a&&(u.normal=qi.getInterpolatedAttribute(a,o,l,c,f,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};qi.getNormal(Mo,So,bo,d.normal),u.face=d,u.barycoord=f}return u}var Xr=new Ge,bu=new Ge,wu=new Ge,jf=new Ge,Eu=new se,Ao=new B,Zc=new Ei,Tu=new se,Jc=new aa,xr=class extends $t{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=th,this.bindMatrix=new se,this.bindMatrixInverse=new se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ao),this.boundingBox.expandByPoint(Ao)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ao),this.boundingSphere.expandByPoint(Ao)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(s),t.ray.intersectsSphere(Zc)!==!1&&(Tu.copy(s).invert(),Jc.copy(t.ray).applyMatrix4(Tu),!(this.boundingBox!==null&&Jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Jc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ge,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ee("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;bu.fromBufferAttribute(s.attributes.skinIndex,t),wu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Xr.copy(e),e.set(0,0,0,0)):(Xr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Xr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=wu.getComponent(r);if(a!==0){let o=bu.getComponent(r);Eu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(jf.copy(Xr).applyMatrix4(Eu),a)}}return e.isVector4&&(e.w=Xr.w),e.applyMatrix4(this.bindMatrixInverse)}},Ji=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ri=class extends Dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=rn,u=rn,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Au=new se,tp=new se,_r=class i{constructor(t=[],e=[]){this.uuid=gs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ee("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new se)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new se;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:tp;Au.multiplyMatrices(o,e[r]),Au.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ri(e,t,t,Gn,Jn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(ee("Skeleton: No bone found with UUID:",r),a=new Ji),this.bones.push(a),this.boneInverses.push(new se().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},vr=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new se,Ru=new se,Ro=[],Cu=new di,ep=new se,qr=new $t,Yr=new Ei,os=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ep)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Cu.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(Cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Yr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),Ru.multiplyMatrices(n,sr),qr.matrixWorld=Ru,qr.raycast(t,Ro);for(let a=0,o=Ro.length;a<o;a++){let l=Ro[a];l.instanceId=r,l.object=this,e.push(l)}Ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ri(new Float32Array(s*this.count),s,this.count,Sl,Jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},As=new Ei,np=new Et(.5,.5),Co=new B,ls=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,a=new ui){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],h=r[7],p=r[8],M=r[9],m=r[10],g=r[11],_=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,h-u,g-p,w-_).normalize(),s[1].setComponents(c+a,h+u,g+p,w+_).normalize(),s[2].setComponents(c+o,h+f,g+M,w+S).normalize(),s[3].setComponents(c-o,h-f,g-M,w-S).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,h-d,g-m,w-y).normalize();else if(s[4].setComponents(c-l,h-d,g-m,w-y).normalize(),e===ei)s[5].setComponents(c+l,h+d,g+m,w+y).normalize();else if(e===hr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=np.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new se,Zo=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ls),n[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ls),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var oa=class extends Dn{constructor(t=[],e=Fs,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_n=class extends Dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends Dn{constructor(t,e,n=gi,s,r,a,o=rn,l=rn,c,u=Zi,f=1){if(u!==Zi&&u!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends fi{constructor(t,e=gi,n=Fs,s,r,a=rn,o=rn,l,c=Zi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ue=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2));function p(M,m,g,_,S,y,w,b,x,v,C){let A=y/x,P=w/v,L=y/2,H=w/2,I=b/2,V=x+1,q=v+1,Y=0,et=0,W=new B;for(let Z=0;Z<q;Z++){let K=Z*P-H;for(let yt=0;yt<V;yt++){let Rt=yt*A-L;W[M]=Rt*_,W[m]=K*S,W[g]=I,c.push(W.x,W.y,W.z),W[M]=0,W[m]=0,W[g]=b>0?1:-1,u.push(W.x,W.y,W.z),f.push(yt/x),f.push(1-Z/v),Y+=1}}for(let Z=0;Z<v;Z++)for(let K=0;K<x;K++){let yt=d+K+V*Z,Rt=d+K+V*(Z+1),tt=d+(K+1)+V*(Z+1),gt=d+(K+1)+V*Z;l.push(yt,Rt,gt),l.push(Rt,tt,gt),et+=6}o.addGroup(h,et,C),h+=et,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cs=class i extends Ve{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,f=Math.PI/2*t,d=e,h=2*f+d,p=n*2+r,M=s+1,m=new B,g=new B;for(let _=0;_<=p;_++){let S=0,y=0,w=0,b=0;if(_<=n){let C=_/n,A=C*Math.PI/2;y=-u-t*Math.cos(A),w=t*Math.sin(A),b=-t*Math.cos(A),S=C*f}else if(_<=n+r){let C=(_-n)/r;y=-u+C*e,w=t,b=0,S=f+C*d}else{let C=(_-n-r)/n,A=C*Math.PI/2;y=u+t*Math.sin(A),w=t*Math.cos(A),b=t*Math.sin(A),S=f+d+C*f}let x=Math.max(0,Math.min(1,S/h)),v=0;_===0?v=.5/s:_===p&&(v=-.5/s);for(let C=0;C<=s;C++){let A=C/s,P=A*Math.PI*2,L=Math.sin(P),H=Math.cos(P);g.x=-w*H,g.y=y,g.z=w*L,o.push(g.x,g.y,g.z),m.set(-w*H,b,w*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+v,x)}if(_>0){let C=(_-1)*M;for(let A=0;A<s;A++){let P=C+A,L=C+A+1,H=_*M+A,I=_*M+A+1;a.push(P,L,H),a.push(L,I,H)}}}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ha=class i extends Ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,u=new Et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let h=n+f/e*s;c.x=t*Math.cos(h),c.y=t*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Te=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],p=0,M=[],m=n/2,g=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(h,2));function _(){let y=new B,w=new B,b=0,x=(e-t)/n;for(let v=0;v<=r;v++){let C=[],A=v/r,P=A*(e-t)+t;for(let L=0;L<=s;L++){let H=L/s,I=H*l+o,V=Math.sin(I),q=Math.cos(I);w.x=P*V,w.y=-A*n+m,w.z=P*q,f.push(w.x,w.y,w.z),y.set(V,x,q).normalize(),d.push(y.x,y.y,y.z),h.push(H,1-A),C.push(p++)}M.push(C)}for(let v=0;v<s;v++)for(let C=0;C<r;C++){let A=M[C][v],P=M[C+1][v],L=M[C+1][v+1],H=M[C][v+1];(t>0||C!==0)&&(u.push(A,P,H),b+=3),(e>0||C!==r-1)&&(u.push(P,L,H),b+=3)}c.addGroup(g,b,0),g+=b}function S(y){let w=p,b=new Et,x=new B,v=0,C=y===!0?t:e,A=y===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*A,0),d.push(0,A,0),h.push(.5,.5),p++;let P=p;for(let L=0;L<=s;L++){let I=L/s*l+o,V=Math.cos(I),q=Math.sin(I);x.x=C*q,x.y=m*A,x.z=C*V,f.push(x.x,x.y,x.z),d.push(0,A,0),b.x=V*.5+.5,b.y=q*.5*A+.5,h.push(b.x,b.y),p++}for(let L=0;L<s;L++){let H=w+L,I=P+L;y===!0?u.push(I,I+1,H):u.push(I+1,I,H),v+=3}c.addGroup(g,v,y===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nn=class i extends Te{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jo=class i extends Ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new B,y=new B,w=new B;for(let b=0;b<e.length;b+=3)h(e[b+0],S),h(e[b+1],y),h(e[b+2],w),l(S,y,w,_)}function l(_,S,y,w){let b=w+1,x=[];for(let v=0;v<=b;v++){x[v]=[];let C=_.clone().lerp(y,v/b),A=S.clone().lerp(y,v/b),P=b-v;for(let L=0;L<=P;L++)L===0&&v===b?x[v][L]=C:x[v][L]=C.clone().lerp(A,L/P)}for(let v=0;v<b;v++)for(let C=0;C<2*(b-v)-1;C++){let A=Math.floor(C/2);C%2===0?(d(x[v][A+1]),d(x[v+1][A]),d(x[v][A])):(d(x[v][A+1]),d(x[v+1][A+1]),d(x[v+1][A]))}}function c(_){let S=new B;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(_),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let _=new B;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let y=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(y,1-w)}p(),f()}function f(){for(let _=0;_<a.length;_+=6){let S=a[_+0],y=a[_+2],w=a[_+4],b=Math.max(S,y,w),x=Math.min(S,y,w);b>.9&&x<.1&&(S<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function h(_,S){let y=_*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){let _=new B,S=new B,y=new B,w=new B,b=new Et,x=new Et,v=new Et;for(let C=0,A=0;C<r.length;C+=9,A+=6){_.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),b.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),v.set(a[A+4],a[A+5]),w.copy(_).add(S).add(y).divideScalar(3);let P=m(w);M(b,A+0,_,P),M(x,A+2,S,P),M(v,A+4,y,P)}}function M(_,S,y,w){w<0&&_.x===1&&(a[S]=_.x-1),y.x===0&&y.z===0&&(a[S]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,h=(a-u)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Et:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new se;for(let h=0;h<=t;h++){let p=h/t;s[h]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ee(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,p))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Ee(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],h*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ua=class extends ni{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$o=class extends ua{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,h*=u,s(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Iu=new B,Lu=new B,$c=new Ah,Kc=new Ah,Qc=new Ah,Ci=class extends ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),c=Lu);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Iu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),h),M=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);M<1e-4&&(M=1),p<1e-4&&(p=M),m<1e-4&&(m=M),$c.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,p,M,m),Kc.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,p,M,m),Qc.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,p,M,m)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Kc.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Qc.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set($c.calc(l),Kc.calc(l),Qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Du(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function ip(i,t){let e=1-i;return e*e*t}function sp(i,t){return 2*(1-i)*i*t}function rp(i,t){return i*i*t}function Zr(i,t,e,n){return ip(i,t)+sp(i,e)+rp(i,n)}function ap(i,t){let e=1-i;return e*e*e*t}function op(i,t){let e=1-i;return 3*e*e*i*t}function lp(i,t){return 3*(1-i)*i*i*t}function cp(i,t){return i*i*i*t}function Jr(i,t,e,n,s){return ap(i,t)+op(i,e)+lp(i,n)+cp(i,s)}var Ko=class extends ni{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(t,s.x,r.x,a.x,o.x),Jr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends ni{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(t,s.x,r.x,a.x,o.x),Jr(t,s.y,r.y,a.y,o.y),Jr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends ni{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends ni{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends ni{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Zr(t,s.x,r.x,a.x),Zr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends ni{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Zr(t,s.x,r.x,a.x),Zr(t,s.y,r.y,a.y),Zr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Du(o,l.x,c.x,u.x,f.x),Du(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},hp=Object.freeze({__proto__:null,ArcCurve:$o,CatmullRomCurve3:Ci,CubicBezierCurve:Ko,CubicBezierCurve3:Qo,EllipseCurve:ua,LineCurve:jo,LineCurve3:yr,QuadraticBezierCurve:tl,QuadraticBezierCurve3:da,SplineCurve:el});var $i=class i extends Jo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fa=class i extends Ve{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new B,d=new Et,h=new B,p=new B,M=new B,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,h.x=g*1,h.y=-m,h.z=g*0,M.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,h.x=g*1,h.y=-m,h.z=g*0,p.copy(h),h.x+=M.x,h.y+=M.y,h.z+=M.z,h.normalize(),l.push(h.x,h.y,h.z),M.copy(p)}for(let _=0;_<=e;_++){let S=n+_*u*s,y=Math.sin(S),w=Math.cos(S);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*y,f.y=t[b].y,f.z=t[b].x*w,a.push(f.x,f.y,f.z),d.x=_/e,d.y=b/(t.length-1),o.push(d.x,d.y);let x=l[3*b+0]*y,v=l[3*b+1],C=l[3*b+0]*w;c.push(x,v,C)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let y=S+_*t.length,w=y,b=y+t.length,x=y+t.length+1,v=y+1;r.push(w,b,v),r.push(x,v,b)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Pi=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,h=[],p=[],M=[],m=[];for(let g=0;g<u;g++){let _=g*d-a;for(let S=0;S<c;S++){let y=S*f-r;p.push(y,-_,0),M.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let S=_+c*g,y=_+c*(g+1),w=_+1+c*(g+1),b=_+1+c*g;h.push(S,y,b),h.push(y,w,b)}this.setIndex(h),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(M,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ze=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new B,d=new B,h=[],p=[],M=[],m=[];for(let g=0;g<=n;g++){let _=[],S=g/n,y=a+S*o,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let v=0;v<=e;v++){let C=v/e,A=s+C*r;f.x=-b*Math.cos(A),f.y=w,f.z=b*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),m.push(C+x,1-S),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let S=u[g][_+1],y=u[g][_],w=u[g+1][_],b=u[g+1][_+1];(g!==0||a>0)&&h.push(S,y,b),(g!==n-1||l<Math.PI)&&h.push(y,w,b)}this.setIndex(h),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(M,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pi=class i extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=new B,h=new B,p=new B;for(let M=0;M<=n;M++){let m=a+M/n*o;for(let g=0;g<=s;g++){let _=g/s*r;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),c.push(h.x,h.y,h.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let g=(s+1)*M+m-1,_=(s+1)*(M-1)+m-1,S=(s+1)*(M-1)+m,y=(s+1)*M+m;l.push(g,_,y),l.push(_,S,y)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var hs=class i extends Ve{constructor(t=new da(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new Et,u=new B,f=[],d=[],h=[],p=[];M(),this.setIndex(p),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(h,2));function M(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),_(),g()}function m(S){u=t.getPointAt(S/e,u);let y=a.normals[S],w=a.binormals[S];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,v=Math.sin(x),C=-Math.cos(x);l.x=C*y.x+v*w.x,l.y=C*y.y+v*w.y,l.z=C*y.z+v*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let w=(s+1)*(S-1)+(y-1),b=(s+1)*S+(y-1),x=(s+1)*S+y,v=(s+1)*(S-1)+y;p.push(w,b,v),p.push(b,x,v)}}function _(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)c.x=S/e,c.y=y/s,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new hp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nu(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function Nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function up(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Un={clone:Os,merge:Rn},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Mr=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ne=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pa=class extends Ne{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Rs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Rs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ma=class extends Ti{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var nl=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=t,o=2*e-n;break;case sh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:a=t,l=2*n-e;break;case sh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-e)/(s-e),M=p*p,m=M*p,g=-d*m+2*d*M-d*p,_=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*p+1,S=(-1-h)*m+(1.5+h)*M+.5*p,y=h*m-h*M;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+_*a[c+w]+S*a[l+w]+y*a[f+w];return r}},rl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},al=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ol=class extends us{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(s-e),M=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*p;return r}let d=o*2,h=t-1;for(let p=0;p!==o;++p){let M=a[c+p],m=a[l+p],g=h*d+p*2,_=f[g],S=f[g+1],y=t*d+p*2,w=u[y],b=u[y+1],x=mp(n,e,_,w,s);r[p]=wd(x,M,S,b,m)}return r}};function wd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=wd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=pp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Po(t.settings)&&(n.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $r:e=this.InterpolantFactoryMethodDiscrete;break;case Vo:e=this.InterpolantFactoryMethodLinear;break;case Do:e=this.InterpolantFactoryMethodSmooth;break;case eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Po(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Po(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){le("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Nf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,h=f+n;for(let p=0;p!==n;++p){let M=e[f+p];if(M!==e[d+p]||M!==e[h+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Vo;var ds=class extends Yn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=$r;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="number";var hl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},ga=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Yn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=$r;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="vector";var dl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],p=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new dl,fl=class{constructor(t){this.manager=t!==void 0?t:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},br=class extends Sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jc=new se,Ou=new B,Bu=new B,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Io=new B,Lo=new ln,Si=new B,_a=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Io,Lo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Io,Lo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new B,zu=new Et,Hu=new Et,Tn=class extends _a{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,zu,Hu),e.subVectors(Hu,zu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var rh=class extends xa{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},va=class extends Sr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ps=class extends _a{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ah=class extends xa{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new ah}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ar=-90,or=1,Er=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(ar,or,t,e);s.layers=this.layers,this.add(s);let r=new Tn(ar,or,t,e);r.layers=this.layers,this.add(r);let a=new Tn(ar,or,t,e);a.layers=this.layers,this.add(a);let o=new Tn(ar,or,t,e);o.layers=this.layers,this.add(o);let l=new Tn(ar,or,t,e);l.layers=this.layers,this.add(l);let c=new Tn(ar,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pl=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ya=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=gp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function gp(){this._document.hidden===!1&&this.reset()}var Ch="\\[\\]\\.:\\/",xp=new RegExp("["+Ch+"]","g"),Ph="[^"+Ch+"]",_p="[^"+Ch.replace("\\.","")+"]",vp=/((?:WC+[\/:])*)/.source.replace("WC",Ph),yp=/(WCOD+)?/.source.replace("WCOD",_p),Mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),Sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),bp=new RegExp("^"+vp+yp+Mp+Sp+"$"),wp=["material","materials","bones","map"],oh=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xp,"")}static parseTrackName(t){let e=bp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=oh;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);var lh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ih(i,t,e,n){let s=Ep(n);switch(e){case yh:return i*t;case Sl:return i*t/s.components*s.byteLength;case bl:return i*t/s.components*s.byteLength;case ms:return i*t*2/s.components*s.byteLength;case wl:return i*t*2/s.components*s.byteLength;case Mh:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case El:return i*t*4/s.components*s.byteLength;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case Tl:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Pl:case Il:case Dl:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Da:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $l:case Kl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jl:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Na:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ep(i){switch(i){case An:case gh:return{byteLength:1,components:1};case Pr:case xh:case sn:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case gi:case vl:case Jn:return{byteLength:4,components:1};case _h:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ip(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<f.length;h++){let p=f[d],M=f[h];M.start<=p.start+p.count+1?p.count=Math.max(p.count,M.start+M.count-p.start):(++d,f[d]=M)}f.length=d+1;for(let h=0,p=f.length;h<p;h++){let M=f[h];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hp=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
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
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,bm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Cm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Pm=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,km=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,x0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,z0=`#define DISTANCE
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
}`,H0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,j0=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,sg=`#define TOON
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
}`,rg=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Np,alphamap_pars_fragment:Up,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:zp,batching_pars_vertex:Hp,batching_vertex:kp,begin_vertex:Gp,beginnormal_vertex:Vp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:$p,color_fragment:Kp,color_pars_fragment:Qp,color_pars_vertex:jp,color_vertex:tm,common:em,defaultnormal_vertex:nm,displacementmap_pars_vertex:im,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:am,colorspace_fragment:om,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:hm,envmap_pars_fragment:um,envmap_pars_vertex:dm,envmap_physical_pars_fragment:bm,envmap_vertex:fm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:xm,gradientmap_pars_fragment:_m,lightmap_pars_fragment:vm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Mm,lights_pars_begin:Sm,lights_toon_fragment:wm,lights_toon_pars_fragment:Em,lights_phong_fragment:Tm,lights_phong_pars_fragment:Am,lights_physical_fragment:Rm,lights_physical_pars_fragment:Cm,lights_fragment_begin:Pm,lights_fragment_maps:Im,lights_fragment_end:Lm,lightprobes_pars_fragment:Dm,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:zm,map_particle_fragment:Hm,map_particle_pars_fragment:km,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Ym,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:$m,normal_pars_fragment:Km,normal_pars_vertex:Qm,normal_vertex:jm,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:a0,premultiplied_alpha_fragment:o0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:x0,skinning_pars_vertex:_0,skinning_vertex:v0,skinnormal_vertex:y0,specularmap_fragment:M0,specularmap_pars_fragment:S0,tonemapping_fragment:b0,tonemapping_pars_fragment:w0,transmission_fragment:E0,transmission_pars_fragment:T0,uv_pars_fragment:A0,uv_pars_vertex:R0,uv_vertex:C0,worldpos_vertex:P0,background_vert:I0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:N0,cube_vert:U0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distance_vert:z0,distance_frag:H0,equirect_vert:k0,equirect_frag:G0,linedashed_vert:V0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:$0,meshnormal_vert:K0,meshnormal_frag:Q0,meshphong_vert:j0,meshphong_frag:tg,meshphysical_vert:eg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:sg,points_vert:rg,points_frag:ag,shadow_vert:og,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},Bt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Li={basic:{uniforms:Rn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Rn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Rn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Rn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Rn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Rn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Rn([Bt.points,Bt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Rn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Rn([Bt.common,Bt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Rn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Rn([Bt.sprite,Bt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:Rn([Bt.common,Bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:Rn([Bt.lights,Bt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Li.physical={uniforms:Rn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var ic={r:0,b:0,g:0},ug=new se,Zd=new fe;Zd.set(-1,0,0,0,1,0,0,0,1);function dg(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,u=null,f=0,d=null;function h(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let y=_.backgroundBlurriness>0;S=t.get(S,y)}return S}function p(_){let S=!1,y=h(_);y===null?m(a,o):y&&y.isColor&&(m(y,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(_,S){let y=h(S);y&&y.isCubeTexture?(c===void 0&&(c=new $t(new Ue(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Os(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zd),c.material.toneMapped=Ae.getTransfer(y.colorSpace)!==Oe,(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new $t(new Pi(2,2),new qe({name:"BackgroundMaterial",uniforms:Os(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(y.colorSpace)!==Oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,S){_.getRGB(ic,Rh(i)),e.buffers.color.setClear(ic.r,ic.g,ic.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:M,dispose:g}}function fg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,L,H,I,V){let q=!1,Y=f(P,I,H,L);r!==Y&&(r=Y,c(r.object)),q=h(P,I,H,V),q&&p(P,I,H,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(P,L,H,I),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function f(P,L,H,I){let V=I.wireframe===!0,q=n[L.id];q===void 0&&(q={},n[L.id]=q);let Y=P.isInstancedMesh===!0?P.id:0,et=q[Y];et===void 0&&(et={},q[Y]=et);let W=et[H.id];W===void 0&&(W={},et[H.id]=W);let Z=W[V];return Z===void 0&&(Z=d(l()),W[V]=Z),Z}function d(P){let L=[],H=[],I=[];for(let V=0;V<e;V++)L[V]=0,H[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:I,object:P,attributes:{},index:null}}function h(P,L,H,I){let V=r.attributes,q=L.attributes,Y=0,et=H.getAttributes();for(let W in et)if(et[W].location>=0){let K=V[W],yt=q[W];if(yt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(yt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(yt=P.instanceColor)),K===void 0||K.attribute!==yt||yt&&K.data!==yt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==I}function p(P,L,H,I){let V={},q=L.attributes,Y=0,et=H.getAttributes();for(let W in et)if(et[W].location>=0){let K=q[W];K===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let yt={};yt.attribute=K,K&&K.data&&(yt.data=K.data),V[W]=yt,Y++}r.attributes=V,r.attributesNum=Y,r.index=I}function M(){let P=r.newAttributes;for(let L=0,H=P.length;L<H;L++)P[L]=0}function m(P){g(P,0)}function g(P,L){let H=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;H[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),V[P]!==L&&(i.vertexAttribDivisor(P,L),V[P]=L)}function _(){let P=r.newAttributes,L=r.enabledAttributes;for(let H=0,I=L.length;H<I;H++)L[H]!==P[H]&&(i.disableVertexAttribArray(H),L[H]=0)}function S(P,L,H,I,V,q,Y){Y===!0?i.vertexAttribIPointer(P,L,H,V,q):i.vertexAttribPointer(P,L,H,I,V,q)}function y(P,L,H,I){M();let V=I.attributes,q=H.getAttributes(),Y=L.defaultAttributeValues;for(let et in q){let W=q[et];if(W.location>=0){let Z=V[et];if(Z===void 0&&(et==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),et==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let K=Z.normalized,yt=Z.itemSize,Rt=t.get(Z);if(Rt===void 0)continue;let tt=Rt.buffer,gt=Rt.type,xt=Rt.bytesPerElement,Nt=gt===i.INT||gt===i.UNSIGNED_INT||Z.gpuType===vl;if(Z.isInterleavedBufferAttribute){let it=Z.data,It=it.isInterleavedBuffer===!0?it.stride:it.itemSize,ne=Z.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)g(W.location+Q,it.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Q=0;Q<W.locationSize;Q++)S(W.location+Q,yt/W.locationSize,gt,K,It*xt,(ne+yt/W.locationSize*Q)*xt,Nt)}else{if(Z.isInstancedBufferAttribute){for(let it=0;it<W.locationSize;it++)g(W.location+it,Z.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let it=0;it<W.locationSize;it++)m(W.location+it);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let it=0;it<W.locationSize;it++)S(W.location+it,yt/W.locationSize,gt,K,yt*xt,yt/W.locationSize*it*xt,Nt)}}else if(Y!==void 0){let K=Y[et];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(W.location,K);break;case 3:i.vertexAttrib3fv(W.location,K);break;case 4:i.vertexAttrib4fv(W.location,K);break;default:i.vertexAttrib1fv(W.location,K)}}}}_()}function w(){C();for(let P in n){let L=n[P];for(let H in L){let I=L[H];for(let V in I){let q=I[V];for(let Y in q)u(q[Y].object),delete q[Y];delete I[V]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let H in L){let I=L[H];for(let V in I){let q=I[V];for(let Y in q)u(q[Y].object),delete q[Y];delete I[V]}}delete n[P.id]}function x(P){for(let L in n){let H=n[L];for(let I in H){let V=H[I];if(V[P.id]===void 0)continue;let q=V[P.id];for(let Y in q)u(q[Y].object),delete q[Y];delete V[P.id]}}}function v(P){for(let L in n){let H=n[L],I=P.isInstancedMesh===!0?P.id:0,V=H[I];if(V!==void 0){for(let q in V){let Y=V[q];for(let et in Y)u(Y[et].object),delete Y[et];delete V[q]}delete H[I],Object.keys(H).length===0&&delete n[L]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:m,disableUnusedAttributes:_}}function pg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Gn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let v=x===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==An&&x!==Jn&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ee("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:b}}function gg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ui,o=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,S=_*4,y=g.clippingState||null;l.value=y,y=u(p,d,S,h);for(let w=0;w!==S;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,p){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=l.value,p!==!0||m===null){let g=h+M*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=h;S!==M;++S,y+=4)a.copy(f[S]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var Ba=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:vn});r.uniforms.tEquirect.value=e;let a=new $t(s,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=Ln),new Er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Td=256,xg=3,_g=20,Jd=256,$d=16,vg=3,yg=new B,Mg=new Gt,rc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Er(1,10,null),this._boxMesh=new $t(new Ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=yg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Mg));let m=new Er(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=p,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Td,vd(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===Cr?this._setSize(t.image.length===0?Td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ad(t,!1,!1),n=Math.log2(t)-xg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ad(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Fs||t.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sg(),this._integrationMaterial=bg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$d);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-vg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Ad(i,t,e){return new Ba(i,{minFilter:mi,generateMipmaps:t,type:sn,colorSpace:Kr,depthBuffer:e})}function za(i,t,e){return new qe({name:i,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:Sn,blending:vn,depthTest:!1,depthWrite:!1})}function Sg(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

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
	`)}function bg(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$d}},`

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
	`)}function wg(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_g}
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
	`)}function Rd(){return za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cd(){return za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Eg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===gl||h===xl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let M=new Ba(p.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===gl||h===xl,M=h===Fs||h===Cr;if(p||M){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new rc(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||M&&_&&l(_)?(n===null&&(n=new rc(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,h){return h===gl?d.mapping=Fs:h===xl&&(d.mapping=Cr),d}function l(d){let h=0,p=6;for(let M=0;M<p;M++)d[M]!==void 0&&h++;return h===p}function c(d){let h=d.target;h.removeEventListener("dispose",c);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Tg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rs("WebGLRenderer: "+n+" extension not supported."),s}}}function Ag(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let M=r.get(p);M&&(t.remove(M),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function u(p){let M=p.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function f(p){let M=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=M!==null?M.array.length:m.array.length/3-1,S=m.count>=65535?sa:as,y=new S(Math.ceil(_/3)*6,1),w=y.array;if(M!==null){let x=M.array;g=M.version;for(let v=0,C=0;v<_;v+=3){let A=x[v+0],P=x[v+1],L=x[v+2];w[C++]=A,w[C++]=P,w[C++]=P,w[C++]=L,w[C++]=L,w[C++]=A}}else{g=m.version;for(let x=0,v=0;x<_;x+=3){let C=x+0,A=x+1,P=x+2;w[v++]=C,w[v++]=A,w[v++]=A,w[v++]=P,w[v++]=P,w[v++]=C}}y.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function d(p){let M=r.get(p);if(M){let m=p.index;m!==null&&M.version<m.version&&f(p)}else f(p);return r.get(p)}function h(){for(let p in s){let M=s[p].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function Rg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,f*a,h),e.update(d,n,h))}function u(f,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,h);let M=0;for(let m=0;m<h;m++)M+=d[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Cg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:le("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pg(i,t,e){let n=new WeakMap,s=new Ge;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;h===!0&&(S=1),p===!0&&(S=2),M===!0&&(S=3);let y=o.attributes.position.count*S,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*f),x=new ea(b,y,w,f);x.type=Jn,x.needsUpdate=!0;let v=S*4;for(let A=0;A<f;A++){let P=m[A],L=g[A],H=_[A],I=y*w*4*A;for(let V=0;V<P.count;V++){let q=V*v;h===!0&&(s.fromBufferAttribute(P,V),b[I+q+0]=s.x,b[I+q+1]=s.y,b[I+q+2]=s.z,b[I+q+3]=0),p===!0&&(s.fromBufferAttribute(L,V),b[I+q+4]=s.x,b[I+q+5]=s.y,b[I+q+6]=s.z,b[I+q+7]=0),M===!0&&(s.fromBufferAttribute(H,V),b[I+q+8]=s.x,b[I+q+9]=s.y,b[I+q+10]=s.z,b[I+q+11]=H.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new Et(y,w)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let h=0;for(let M=0;M<c.length;M++)h+=c[M];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ig(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Lg={[Ea]:"LINEAR_TONE_MAPPING",[Ls]:"REINHARD_TONE_MAPPING",[Ta]:"CINEON_TONE_MAPPING",[Ds]:"ACES_FILMIC_TONE_MAPPING",[Ns]:"AGX_TONE_MAPPING",[Us]:"NEUTRAL_TONE_MAPPING",[Aa]:"CUSTOM_TONE_MAPPING"};function Dg(i,t,e,n,s,r){let a=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ve;u.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ae([0,2,0,0,2,0],2));let f=new Mr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $t(u,f),h=new Ps(-1,1,1,-1,0,1),p=null,M=null,m=!1,g,_=null,S=[],y=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let x=0;x<S.length;x++){let v=S[x];v.setSize&&v.setSize(w,b)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let b=a.width,x=a.height;S.length>0&&o===null&&(o=new Qe(b,x,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(b,x,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&S.some(C=>C.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new fi(b,x),r===!0&&(c.format=xi,c.type=Ki)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let C=0;C<S.length;C++){let A=S[C];A.setSize&&A.setSize(b,x),v&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,b){if(m||w.toneMapping===Zn&&S.length===0)return!1;if(_=b,b!==null){let x=b.width,v=b.height;(a.width!==x||a.height!==v)&&this.setSize(x,v)}return y===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Zn,!0},this.hasRenderPass=function(){return y},this.end=function(w,b){w.toneMapping=g,m=!0;let x=a,v=o;for(let C=0;C<S.length;C++){let A=S[C];A.enabled!==!1&&(A.render(w,v,x,b),A.needsSwap!==!1&&(x=v,v=v===o?l:o))}if(p!==w.outputColorSpace||M!==w.toneMapping){p=w.outputColorSpace,M=w.toneMapping,f.defines={},Ae.getTransfer(p)===Oe&&(f.defines.SRGB_TRANSFER="");let C=Lg[M];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(_),w.render(d,h),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Kd=new Dn,Qd=new fi(1,1),jd=new la(1),tf=new ea,ef=new Yo,nf=new oa,Pd=[],Id=[],Ld=new Float32Array(16),Dd=new Float32Array(9),Nd=new Float32Array(4);function Lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pd[s];if(r===void 0&&(r=new Float32Array(s),Pd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oc(i,t){let e=Id[t];e===void 0&&(e=new Int32Array(t),Id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Nd.set(n),i.uniformMatrix2fv(this.addr,!1,Nd),mn(e,n)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Dd.set(n),i.uniformMatrix3fv(this.addr,!1,Dd),mn(e,n)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Ld.set(n),i.uniformMatrix4fv(this.addr,!1,Ld),mn(e,n)}}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function lc(i){return i.version===0&&(i.compareFunction=wh,i.needsUpdate=!0),i}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lc(Qd):r=Kd,e.setTexture2D(t||r,s)}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ef,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lc(jd):r=nf,e.setTextureCube(t||r,s)}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tf,s)}function jg(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return Hg;case 5124:case 35670:return kg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Qg}}function t1(i,t){i.uniform1fv(this.addr,t)}function e1(i,t){let e=Lr(t,this.size,2);i.uniform2fv(this.addr,e)}function n1(i,t){let e=Lr(t,this.size,3);i.uniform3fv(this.addr,e)}function i1(i,t){let e=Lr(t,this.size,4);i.uniform4fv(this.addr,e)}function s1(i,t){let e=Lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function r1(i,t){let e=Lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function a1(i,t){let e=Lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function o1(i,t){i.uniform1iv(this.addr,t)}function l1(i,t){i.uniform2iv(this.addr,t)}function c1(i,t){i.uniform3iv(this.addr,t)}function h1(i,t){i.uniform4iv(this.addr,t)}function u1(i,t){i.uniform1uiv(this.addr,t)}function d1(i,t){i.uniform2uiv(this.addr,t)}function f1(i,t){i.uniform3uiv(this.addr,t)}function p1(i,t){i.uniform4uiv(this.addr,t)}function m1(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=lc(Qd):a=Kd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function g1(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ef,r[a])}function x1(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=lc(jd):a=nf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function _1(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tf,r[a])}function v1(i){switch(i){case 5126:return t1;case 35664:return e1;case 35665:return n1;case 35666:return i1;case 35674:return s1;case 35675:return r1;case 35676:return a1;case 5124:case 35670:return o1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return h1;case 5125:return u1;case 36294:return d1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return _1}}var Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jg(e.type)}},Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v1(e.type)}},Fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Ud(i,t){i.seq.push(t),i.map[t.id]=t}function y1(i,t,e){let n=i.name,s=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),a=Lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ud(e,c===void 0?new Nh(o,i,t):new Uh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Fh(o),Ud(e,f)),e=f}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);y1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Fd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var M1=37297,S1=0;function b1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Od=new fe;function w1(i){Ae._getMatrix(Od,Ae.workingColorSpace,i);let t=`mat3( ${Od.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+b1(i.getShaderSource(t),o)}else return r}function E1(i,t){let e=w1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var T1={[Ea]:"Linear",[Ls]:"Reinhard",[Ta]:"Cineon",[Ds]:"ACESFilmic",[Ns]:"AgX",[Us]:"Neutral",[Aa]:"Custom"};function A1(i,t){let e=T1[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sc=new B;function R1(){Ae.getLuminanceCoefficients(sc);let i=sc.x.toFixed(4),t=sc.y.toFixed(4),e=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function P1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function I1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Oa(i){return i!==""}function zd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(L1,D1)}function D1(i,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oh(e)}var N1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(i){return i.replace(N1,U1)}function U1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var F1={[Ma]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function O1(i){return F1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B1={[Cr]:"ENVMAP_MODE_REFRACTION"};function z1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":B1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H1={[ph]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[sd]:"ENVMAP_BLENDING_ADD"};function k1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":H1[i.combine]||"ENVMAP_BLENDING_NONE"}function G1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=O1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=z1(e),f=k1(e),d=C1(e),h=P1(r),p=s.createProgram(),M,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Oa).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(M=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?Se.tonemapping_pars_fragment:"",e.toneMapping!==Zn?A1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,E1("linearToOutputTexel",e.outputColorSpace),R1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=Oh(a),a=zd(a,e),a=Hd(a,e),o=Oh(o),o=zd(o,e),o=Hd(o,e),a=kd(a),o=kd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+M+a,S=g+m+o,y=Fd(s,s.VERTEX_SHADER,_),w=Fd(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(w)||"",I=P.trim(),V=L.trim(),q=H.trim(),Y=!0,et=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let W=Bd(s,y,"vertex"),Z=Bd(s,w,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+W+`
`+Z)}else I!==""?ee("WebGLProgram: Program Info Log:",I):(V===""||q==="")&&(et=!1);et&&(A.diagnostics={runnable:Y,programLog:I,vertexShader:{log:V,prefix:M},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(w),x=new Ir(s,p),v=I1(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,M1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var V1=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zh(t),e.set(t,n)),n}},zh=class{constructor(t){this.id=V1++,this.code=t,this.usedTimes=0}};function W1(i){return i===ms||i===Da||i===Na}function X1(i,t,e,n,s,r){let a=new na,o=new Bh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,v,C,A,P,L){let H=A.fog,I=P.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=t.get(x.envMap||V,q),et=d[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&ee("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=Z!==void 0?Z.length:0,yt=0;I.morphAttributes.position!==void 0&&(yt=1),I.morphAttributes.normal!==void 0&&(yt=2),I.morphAttributes.color!==void 0&&(yt=3);let Rt,tt,gt,xt;if(et){let Pt=Li[et];Rt=Pt.vertexShader,tt=Pt.fragmentShader}else{Rt=x.vertexShader,tt=x.fragmentShader;let Pt=o.getVertexShaderStage(x),Be=o.getFragmentShaderStage(x);o.update(x,Pt,Be),gt=Pt.id,xt=Be.id}let Nt=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),It=P.isInstancedMesh===!0,ne=P.isBatchedMesh===!0,Q=!!x.map,dt=!!x.matcap,Mt=!!Y,Ct=Mt&&Y.isPMREMTexture===!0,ie=!!x.aoMap,Qt=!!x.lightMap,Ft=!!x.bumpMap&&x.wireframe===!1,Ut=!!x.normalMap,oe=!!x.displacementMap,te=!!x.emissiveMap,re=!!x.metalnessMap,ye=!!x.roughnessMap,ue=x.anisotropy>0,G=x.clearcoat>0,We=x.diffuseRoughness>0,be=x.dispersion>0,ce=x.retroreflectivity>0,mt=x.iridescence>0,ge=x.sheen>0,Ht=x.transmission>0,Vt=ue&&!!x.anisotropyMap,D=G&&!!x.clearcoatMap,T=G&&!!x.clearcoatNormalMap,O=G&&!!x.clearcoatRoughnessMap,ft=We&&!!x.diffuseRoughnessMap,at=mt&&!!x.iridescenceMap,ht=mt&&!!x.iridescenceThicknessMap,St=ge&&!!x.sheenColorMap,st=ge&&!!x.sheenRoughnessMap,rt=!!x.specularMap,bt=!!x.specularColorMap,z=!!x.specularIntensityMap,lt=Ht&&!!x.transmissionMap,nt=Ht&&!!x.thicknessMap,Tt=!!x.gradientMap,wt=!!x.alphaMap,_t=x.alphaTest>0,Jt=!!x.alphaHash,_e=!!x.extensions,vt=Zn;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Kt=Ct?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,ve={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:Rt,fragmentShader:tt,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:ne,batchingColor:ne&&P._colorsTexture!==null,instancing:It,instancingColor:It&&P.instanceColor!==null,instancingMorph:It&&P.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Q,matcap:dt,envMap:Mt,envMapMode:Mt&&Y.mapping,envMapPMREM:Ct,envMapMaxLod:Ct?Kt.length-1:null,envMapSize:Ct?Kt[0].width:null,aoMap:ie,lightMap:Qt,bumpMap:Ft,normalMap:Ut,displacementMap:oe,emissiveMap:te,normalMapObjectSpace:Ut&&x.normalMapType===ld,normalMapTangentSpace:Ut&&x.normalMapType===Ua,packedNormalMap:Ut&&x.normalMapType===Ua&&W1(x.normalMap.format),metalnessMap:re,roughnessMap:ye,anisotropy:ue,anisotropyMap:Vt,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:O,diffuseRoughness:We,diffuseRoughnessMap:ft,dispersion:be,retroreflection:ce,iridescence:mt,iridescenceMap:at,iridescenceThicknessMap:ht,sheen:ge,sheenColorMap:St,sheenRoughnessMap:st,specularMap:rt,specularColorMap:bt,specularIntensityMap:z,transmission:Ht,transmissionMap:lt,thicknessMap:nt,gradientMap:Tt,opaque:x.transparent===!1&&x.blending===Rr&&x.alphaToCoverage===!1,alphaMap:wt,alphaTest:_t,alphaHash:Jt,combine:x.combine,mapUv:Q&&h(x.map.channel),aoMapUv:ie&&h(x.aoMap.channel),lightMapUv:Qt&&h(x.lightMap.channel),bumpMapUv:Ft&&h(x.bumpMap.channel),normalMapUv:Ut&&h(x.normalMap.channel),displacementMapUv:oe&&h(x.displacementMap.channel),emissiveMapUv:te&&h(x.emissiveMap.channel),metalnessMapUv:re&&h(x.metalnessMap.channel),roughnessMapUv:ye&&h(x.roughnessMap.channel),anisotropyMapUv:Vt&&h(x.anisotropyMap.channel),clearcoatMapUv:D&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:st&&h(x.sheenRoughnessMap.channel),specularMapUv:rt&&h(x.specularMap.channel),specularColorMapUv:bt&&h(x.specularColorMap.channel),specularIntensityMapUv:z&&h(x.specularIntensityMap.channel),transmissionMapUv:lt&&h(x.transmissionMap.channel),thicknessMapUv:nt&&h(x.thicknessMap.channel),alphaMapUv:wt&&h(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ut||ue),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Q||wt),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:it,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:yt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:L.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:Q&&x.map.isVideoTexture===!0&&Ae.getTransfer(x.map.colorSpace)===Oe,decodeVideoTextureEmissive:te&&x.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(x.emissiveMap.colorSpace)===Oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fn,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:_e&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&x.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function M(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)v.push(C),v.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(v,x),g(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function g(x,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let v=d[x.type],C;if(v){let A=Li[v];C=Un.clone(A.uniforms)}else C=x.uniforms;return C}function S(x,v){let C=u.get(v);return C!==void 0?++C.usedTimes:(C=new G1(i,v,x,s),c.push(C),u.set(v,C)),C}function y(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function q1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Y1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,p,M,m,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:h,material:p,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:m,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=p,_.materialVariant=a(d),_.groupOrder=M,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,h,p,M,m,g,_){_.reversedDepth===!0&&(m=-m);let S=o(d,h,p,M,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,h,p,M,m,g){let _=o(d,h,p,M,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(d,h){e.length>1&&e.sort(d||Y1),n.length>1&&n.sort(h||Vd),s.length>1&&s.sort(h||Vd)}function f(){for(let d=t,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Z1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Wd,i.set(n,[a])):s>=r.length?(a=new Wd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function J1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Gt};break;case"SpotLight":e={position:new B,direction:new B,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function $1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var K1=0;function Q1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function j1(i){let t=new J1,e=$1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new se,a=new se;function o(c){let u=0,f=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let h=0,p=0,M=0,m=0,g=0,_=0,S=0,y=0,w=0,b=0,x=0,v=0,C=0,A=0;c.sort(Q1);for(let L=0,H=c.length;L<H;L++){let I=c[L],V=I.color,q=I.intensity,Y=I.distance,et=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ms?et=I.shadow.map.texture:et=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=V.r*q,f+=V.g*q,d+=V.b*q;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],q);A++}else if(I.isSunLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,K=e.get(I);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=et;let yt=Z.getViewportCount();for(let Rt=0;Rt<yt;Rt++)n.sunShadowMatrix[M+Rt]=Z.getMatrix(Rt),n.sunShadowCascade[M+Rt]=Z._cascadeData[Rt];M+=yt,p++}n.sun[h]=W,h++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,K=e.get(I);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=et,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=W,m++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(V).multiplyScalar(q),W.distance=Y,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[_]=W;let Z=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,Z.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[_]=Z.matrix,I.castShadow){let K=e.get(I);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=et,x++}_++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(V).multiplyScalar(q),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=W,S++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let Z=I.shadow,K=e.get(I);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,K.shadowCameraNear=Z.camera.near,K.shadowCameraFar=Z.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(q),W.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[y]=W,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.sunLength!==h||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==S||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==w||P.numPointShadows!==b||P.numSpotShadows!==x||P.numSpotMaps!==v||P.numLightProbes!==A)&&(n.sun.length=h,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,P.sunLength=h,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=S,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=w,P.numPointShadows=b,P.numSpotShadows=x,P.numSpotMaps=v,P.numLightProbes=A,n.version=K1++)}function l(c,u){let f=0,d=0,h=0,p=0,M=0,m=0,g=u.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let y=c[_];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){let w=n.point[h];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Xd(i){let t=new j1(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function tx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xd(i),t.set(s,[o])):r>=a.length?(o=new Xd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ix=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],sx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],qd=new se,Fa=new B,Dh=new B;function rx(i,t,e){let n=new ls,s=new Et,r=new Et,a=new Ge,o=new nl,l=new il,c={},u=e.maxTextureSize,f={[ps]:Sn,[Sn]:ps,[fn]:fn},d=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:ex,fragmentShader:nx}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new Ve;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new $t(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let g=this.type;this.render=function(b,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Tr&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ma);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(vn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let H=g!==this.type;H&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=b.length;I<V;I++){let q=b[I],Y=q.shadow;if(Y===void 0){ee("WebGLShadowMap:",q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let et=Y.getFrameExtents();s.multiply(et),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,Y.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=W,Y.map===null||H===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Ar){if(q.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Qe(s.x,s.y,{format:ms,type:sn,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),Y.map.texture.name=q.name+".shadowMap",Y.map.depthTexture=new fi(s.x,s.y,Jn),Y.map.depthTexture.name=q.name+".shadowMapDepth",Y.map.depthTexture.format=Zi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=rn,Y.map.depthTexture.magFilter=rn}else q.isPointLight?(Y.map=new Ba(s.x),Y.map.depthTexture=new la(s.x,gi)):(Y.map=new Qe(s.x,s.y),Y.map.depthTexture=new fi(s.x,s.y,gi)),Y.map.depthTexture.name=q.name+".shadowMap",Y.map.depthTexture.format=Zi,this.type===Ma?(Y.map.depthTexture.compareFunction=W?bh:Sh,Y.map.depthTexture.minFilter=Ln,Y.map.depthTexture.magFilter=Ln):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=rn,Y.map.depthTexture.magFilter=rn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let Z=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();q.isPointLight!==!0&&Y.updateMatrices(q,v);let K=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:v.layers;for(let yt=0;yt<Z;yt++){let Rt=Y.getCamera(yt);if(q.isPointLight){let tt=Y.camera,gt=Y.matrix,xt=q.distance||tt.far;xt!==tt.far&&(tt.far=xt,tt.updateProjectionMatrix()),Fa.setFromMatrixPosition(q.matrixWorld),tt.position.copy(Fa),Dh.copy(tt.position),Dh.add(ix[yt]),tt.up.copy(sx[yt]),tt.lookAt(Dh),tt.updateMatrixWorld(),gt.makeTranslation(-Fa.x,-Fa.y,-Fa.z),qd.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(qd,tt.coordinateSystem,tt.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(Y.map),i.clear());let tt=Y.getViewport(yt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),L.viewport(a)}n=Y.getFrustum(yt),y(x,v,Rt,q,K,this.type)}Y.isPointLightShadow!==!0&&this.type===Ar&&_(Y,v),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,P)};function _(b,x){let v=t.update(M);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new Qe(s.x,s.y,{format:ms,type:sn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,v,d,M,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,v,h,M,null)}function S(b,x,v,C){let A=null,P=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)A=P;else if(A=v.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=A.uuid,H=x.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let V=I[H];V===void 0&&(V=A.clone(),I[H]=V,x.addEventListener("dispose",w)),A=V}if(A.visible=x.visible,A.wireframe=x.wireframe,C===Ar?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=i.properties.get(A);L.light=v}return A}function y(b,x,v,C,A,P){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Ar)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let I=t.update(b),V=b.material;if(Array.isArray(V)){let q=I.groups;for(let Y=0,et=q.length;Y<et;Y++){let W=q[Y],Z=V[W.materialIndex];if(Z&&Z.visible){let K=S(b,Z,C,P);b.onBeforeShadow(i,b,x,v,I,K,W),i.renderBufferDirect(v,null,I,K,b,W),b.onAfterShadow(i,b,x,v,I,K,W)}}}else if(V.visible){let q=S(b,V,C,P);b.onBeforeShadow(i,b,x,v,I,q,null),i.renderBufferDirect(v,null,I,q,b,null),b.onAfterShadow(i,b,x,v,I,q,null)}}let H=b.children;for(let I=0,V=H.length;I<V;I++)y(H[I],x,v,C,A,P)}function w(b){b.target.removeEventListener("dispose",w);for(let v in c){let C=c[v],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function ax(i,t){function e(){let z=!1,lt=new Ge,nt=null,Tt=new Ge(0,0,0,0);return{setMask:function(wt){nt!==wt&&!z&&(i.colorMask(wt,wt,wt,wt),nt=wt)},setLocked:function(wt){z=wt},setClear:function(wt,_t,Jt,_e,vt){vt===!0&&(wt*=_e,_t*=_e,Jt*=_e),lt.set(wt,_t,Jt,_e),Tt.equals(lt)===!1&&(i.clearColor(wt,_t,Jt,_e),Tt.copy(lt))},reset:function(){z=!1,nt=null,Tt.set(-1,0,0,0)}}}function n(){let z=!1,lt=!1,nt=null,Tt=null,wt=null;return{setReversed:function(_t){if(lt!==_t){let Jt=t.get("EXT_clip_control");_t?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),lt=_t;let _e=wt;wt=null,this.setClear(_e)}},getReversed:function(){return lt},setTest:function(_t){_t?it(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!z&&(i.depthMask(_t),nt=_t)},setFunc:function(_t){if(lt&&(_t=_d[_t]),Tt!==_t){switch(_t){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=_t}},setLocked:function(_t){z=_t},setClear:function(_t){wt!==_t&&(wt=_t,lt&&(_t=1-_t),i.clearDepth(_t))},reset:function(){z=!1,nt=null,Tt=null,wt=null,lt=!1}}}function s(){let z=!1,lt=null,nt=null,Tt=null,wt=null,_t=null,Jt=null,_e=null,vt=null;return{setTest:function(Kt){z||(Kt?it(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Kt){lt!==Kt&&!z&&(i.stencilMask(Kt),lt=Kt)},setFunc:function(Kt,ve,Pt){(nt!==Kt||Tt!==ve||wt!==Pt)&&(i.stencilFunc(Kt,ve,Pt),nt=Kt,Tt=ve,wt=Pt)},setOp:function(Kt,ve,Pt){(_t!==Kt||Jt!==ve||_e!==Pt)&&(i.stencilOp(Kt,ve,Pt),_t=Kt,Jt=ve,_e=Pt)},setLocked:function(Kt){z=Kt},setClear:function(Kt){vt!==Kt&&(i.clearStencil(Kt),vt=Kt)},reset:function(){z=!1,lt=null,nt=null,Tt=null,wt=null,_t=null,Jt=null,_e=null,vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],M=null,m=!1,g=null,_=null,S=null,y=null,w=null,b=null,x=null,v=new Gt(0,0,0),C=0,A=!1,P=null,L=null,H=null,I=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,et=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=et>=2);let Z=null,K={},yt=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),tt=new Ge().fromArray(yt),gt=new Ge().fromArray(Rt);function xt(z,lt,nt,Tt){let wt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(z,_t),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<nt;Jt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(lt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return _t}let Nt={};Nt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(cr),Ft(!1),Ut(ch),it(i.CULL_FACE),ie(vn);function it(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function It(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function ne(z,lt){return d[z]!==lt?(i.bindFramebuffer(z,lt),d[z]=lt,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=lt),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Q(z,lt){let nt=p,Tt=!1;if(z){nt=h.get(lt),nt===void 0&&(nt=[],h.set(lt,nt));let wt=z.textures;if(nt.length!==wt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Jt=wt.length;_t<Jt;_t++)nt[_t]=i.COLOR_ATTACHMENT0+_t;nt.length=wt.length,Tt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(nt)}function dt(z){return M!==z?(i.useProgram(z),M=z,!0):!1}let Mt={[ii]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};Mt[Xu]=i.MIN,Mt[qu]=i.MAX;let Ct={[Is]:i.ZERO,[Yu]:i.ONE,[Zu]:i.SRC_COLOR,[dh]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[wa]:i.DST_COLOR,[ba]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[Ku]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[nd]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(z,lt,nt,Tt,wt,_t,Jt,_e,vt,Kt){if(z===vn){m===!0&&(It(i.BLEND),m=!1);return}if(m===!1&&(it(i.BLEND),m=!0),z!==ml){if(z!==g||Kt!==A){if((_!==ii||w!==ii)&&(i.blendEquation(i.FUNC_ADD),_=ii,w=ii),Kt)switch(z){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sa:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",z);break}else switch(z){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",z);break}S=null,y=null,b=null,x=null,v.set(0,0,0),C=0,g=z,A=Kt}return}wt=wt||lt,_t=_t||nt,Jt=Jt||Tt,(lt!==_||wt!==w)&&(i.blendEquationSeparate(Mt[lt],Mt[wt]),_=lt,w=wt),(nt!==S||Tt!==y||_t!==b||Jt!==x)&&(i.blendFuncSeparate(Ct[nt],Ct[Tt],Ct[_t],Ct[Jt]),S=nt,y=Tt,b=_t,x=Jt),(_e.equals(v)===!1||vt!==C)&&(i.blendColor(_e.r,_e.g,_e.b,vt),v.copy(_e),C=vt),g=z,A=!1}function Qt(z,lt){z.side===fn?It(i.CULL_FACE):it(i.CULL_FACE);let nt=z.side===Sn;lt&&(nt=!nt),Ft(nt),z.blending===Rr&&z.transparent===!1?ie(vn):ie(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Tt=z.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),te(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(z){P!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),P=z)}function Ut(z){z!==ku?(it(i.CULL_FACE),z!==L&&(z===ch?i.cullFace(i.BACK):z===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),L=z}function oe(z){z!==H&&(Y&&i.lineWidth(z),H=z)}function te(z,lt,nt){z?(it(i.POLYGON_OFFSET_FILL),(I!==lt||V!==nt)&&(I=lt,V=nt,a.getReversed()&&(lt=-lt,nt=-nt),i.polygonOffset(lt,nt))):It(i.POLYGON_OFFSET_FILL)}function re(z){z?it(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function ye(z){z===void 0&&(z=i.TEXTURE0+q-1),Z!==z&&(i.activeTexture(z),Z=z)}function ue(z,lt,nt){nt===void 0&&(Z===null?nt=i.TEXTURE0+q-1:nt=Z);let Tt=K[nt];Tt===void 0&&(Tt={type:void 0,texture:void 0},K[nt]=Tt),(Tt.type!==z||Tt.texture!==lt)&&(Z!==nt&&(i.activeTexture(nt),Z=nt),i.bindTexture(z,lt||Nt[z]),Tt.type=z,Tt.texture=lt)}function G(){let z=K[Z];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(z){le("WebGLState:",z)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(z){le("WebGLState:",z)}}function ce(){try{i.texSubImage2D(...arguments)}catch(z){le("WebGLState:",z)}}function mt(){try{i.texSubImage3D(...arguments)}catch(z){le("WebGLState:",z)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(z){le("WebGLState:",z)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(z){le("WebGLState:",z)}}function Vt(){try{i.texStorage2D(...arguments)}catch(z){le("WebGLState:",z)}}function D(){try{i.texStorage3D(...arguments)}catch(z){le("WebGLState:",z)}}function T(){try{i.texImage2D(...arguments)}catch(z){le("WebGLState:",z)}}function O(){try{i.texImage3D(...arguments)}catch(z){le("WebGLState:",z)}}function ft(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function at(z,lt){f[z]!==lt&&(i.pixelStorei(z,lt),f[z]=lt)}function ht(z){tt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),tt.copy(z))}function St(z){gt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),gt.copy(z))}function st(z,lt){let nt=c.get(lt);nt===void 0&&(nt=new WeakMap,c.set(lt,nt));let Tt=nt.get(z);Tt===void 0&&(Tt=i.getUniformBlockIndex(lt,z.name),i.uniformBlockBinding(lt,Tt,Tt),nt.set(z,Tt))}function rt(z,lt,nt){let wt=c.get(lt).get(z);l[wt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,nt),l[wt]=nt)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,K={},d={},l={},h=new WeakMap,p=[],M=null,m=!1,g=null,_=null,S=null,y=null,w=null,b=null,x=null,v=new Gt(0,0,0),C=0,A=!1,P=null,L=null,H=null,I=null,V=null,tt.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:It,bindFramebuffer:ne,drawBuffers:Q,useProgram:dt,setBlending:ie,setMaterial:Qt,setFlipSided:Ft,setCullFace:Ut,setLineWidth:oe,setPolygonOffset:te,setScissorTest:re,activeTexture:ye,bindTexture:ue,unbindTexture:G,compressedTexImage2D:We,compressedTexImage3D:be,texImage2D:T,texImage3D:O,pixelStorei:at,getParameter:ft,updateUBOMapping:st,uniformBlockBinding:rt,texStorage2D:Vt,texStorage3D:D,texSubImage2D:ce,texSubImage3D:mt,compressedTexSubImage2D:ge,compressedTexSubImage3D:Ht,scissor:ht,viewport:St,reset:bt}}function ox(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,M=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return m?new OffscreenCanvas(D,T):jr("canvas")}function _(D,T,O){let ft=1,at=Vt(D);if((at.width>O||at.height>O)&&(ft=O/Math.max(at.width,at.height)),ft<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ht=Math.floor(ft*at.width),St=Math.floor(ft*at.height);d===void 0&&(d=g(ht,St));let st=T?g(ht,St):d;return st.width=ht,st.height=St,st.getContext("2d").drawImage(D,0,0,ht,St),ee("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+ht+"x"+St+")."),st}else return"data"in D&&ee("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function S(D){return D.generateMipmaps}function y(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,T,O,ft,at,ht=!1){if(D!==null){if(i[D]!==void 0)return i[D];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let St;ft&&(St=t.get("EXT_texture_norm16"),St||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=T;if(T===i.RED&&(O===i.FLOAT&&(st=i.R32F),O===i.HALF_FLOAT&&(st=i.R16F),O===i.UNSIGNED_BYTE&&(st=i.R8),O===i.UNSIGNED_SHORT&&St&&(st=St.R16_EXT),O===i.SHORT&&St&&(st=St.R16_SNORM_EXT)),T===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(st=i.R8UI),O===i.UNSIGNED_SHORT&&(st=i.R16UI),O===i.UNSIGNED_INT&&(st=i.R32UI),O===i.BYTE&&(st=i.R8I),O===i.SHORT&&(st=i.R16I),O===i.INT&&(st=i.R32I)),T===i.RG&&(O===i.FLOAT&&(st=i.RG32F),O===i.HALF_FLOAT&&(st=i.RG16F),O===i.UNSIGNED_BYTE&&(st=i.RG8),O===i.UNSIGNED_SHORT&&St&&(st=St.RG16_EXT),O===i.SHORT&&St&&(st=St.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(st=i.RG8UI),O===i.UNSIGNED_SHORT&&(st=i.RG16UI),O===i.UNSIGNED_INT&&(st=i.RG32UI),O===i.BYTE&&(st=i.RG8I),O===i.SHORT&&(st=i.RG16I),O===i.INT&&(st=i.RG32I)),T===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(st=i.RGB8UI),O===i.UNSIGNED_SHORT&&(st=i.RGB16UI),O===i.UNSIGNED_INT&&(st=i.RGB32UI),O===i.BYTE&&(st=i.RGB8I),O===i.SHORT&&(st=i.RGB16I),O===i.INT&&(st=i.RGB32I)),T===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),O===i.UNSIGNED_INT&&(st=i.RGBA32UI),O===i.BYTE&&(st=i.RGBA8I),O===i.SHORT&&(st=i.RGBA16I),O===i.INT&&(st=i.RGBA32I)),T===i.RGB&&(O===i.UNSIGNED_SHORT&&St&&(st=St.RGB16_EXT),O===i.SHORT&&St&&(st=St.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),T===i.RGBA){let rt=ht?Qr:Ae.getTransfer(at);O===i.FLOAT&&(st=i.RGBA32F),O===i.HALF_FLOAT&&(st=i.RGBA16F),O===i.UNSIGNED_BYTE&&(st=rt===Oe?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&St&&(st=St.RGBA16_EXT),O===i.SHORT&&St&&(st=St.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(D,T){let O;return D?T===null||T===gi||T===Ki?O=i.DEPTH24_STENCIL8:T===Jn?O=i.DEPTH32F_STENCIL8:T===Pr&&(O=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===gi||T===Ki?O=i.DEPTH_COMPONENT24:T===Jn?O=i.DEPTH_COMPONENT32F:T===Pr&&(O=i.DEPTH_COMPONENT16),O}function v(D,T){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==rn&&D.minFilter!==Ln?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function C(D){let T=new WeakRef(D);n.get(D).__ref=T,p.add(T),M.register(D,T,T)}function A(D){let T=n.get(D).__ref;T!==void 0&&(p.delete(T),M.unregister(T))}function P(D){H(D.target)}function L(D){I(D.target)}function H(D){D.removeEventListener("dispose",P),A(D),q(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&f.delete(D)}function I(D){D.removeEventListener("dispose",L),A(D),et(D)}function V(){for(let D of p){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):H(T))}p.clear(),f.clear()}function q(D){let T=n.get(D);if(T.__webglInit===void 0)return;let O=D.source,ft=h.get(O);if(ft){let at=ft[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&Y(D),Object.keys(ft).length===0&&h.delete(O)}n.remove(D)}function Y(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let O=D.source,ft=h.get(O);delete ft[T.__cacheKey],a.memory.textures--}function et(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let O=D.depthTexture;if(O&&O.renderTarget===D&&H(O),D.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let ht=0;ht<T.__webglFramebuffer[at].length;ht++)i.deleteFramebuffer(T.__webglFramebuffer[at][ht]);else i.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)i.deleteFramebuffer(T.__webglFramebuffer[at]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ft=D.textures;for(let at=0,ht=ft.length;at<ht;at++){let St=n.get(ft[at]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(ft[at])}n.remove(D)}let W=0;function Z(){W=0}function K(){return W}function yt(D){W=D}function Rt(){let D=W;return D>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function tt(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function gt(D,T){let O=n.get(D);if(D.isVideoTexture&&ge(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&O.__version!==D.version){let ft=D.image;if(ft===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(O,D,T);return}}else D.isExternalTexture&&(O.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+T)}function xt(D,T){let O=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&O.__version!==D.version){Qt(O,D,T);return}else D.isExternalTexture&&(O.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+T)}function Nt(D,T){let O=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&O.__version!==D.version){Qt(O,D,T);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+T)}function it(D,T){let O=n.get(D);if(D.version>0&&O.__version!==D.version){Ft(O,D,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+T)}let It={[kn]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},ne={[rn]:i.NEAREST,[ad]:i.NEAREST_MIPMAP_NEAREST,[Ra]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},Q={[hd]:i.NEVER,[wh]:i.ALWAYS,[ud]:i.LESS,[Sh]:i.LEQUAL,[dd]:i.EQUAL,[bh]:i.GEQUAL,[fd]:i.GREATER,[pd]:i.NOTEQUAL};function dt(D,T){if(T.type===Jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ln||T.magFilter===_l||T.magFilter===Ra||T.magFilter===mi||T.minFilter===Ln||T.minFilter===_l||T.minFilter===Ra||T.minFilter===mi)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,It[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,It[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,It[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ne[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ne[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Q[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===rn||T.minFilter!==Ra&&T.minFilter!==mi||T.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Mt(D,T){let O=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",P),C(T));let ft=T.source,at=h.get(ft);at===void 0&&(at={},h.set(ft,at));let ht=tt(T);if(ht!==D.__cacheKey){at[ht]===void 0&&(at[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),at[ht].usedTimes++;let St=at[D.__cacheKey];St!==void 0&&(at[D.__cacheKey].usedTimes--,St.usedTimes===0&&Y(T)),D.__cacheKey=ht,D.__webglTexture=at[ht].texture}return O}function Ct(D,T,O){return Math.floor(Math.floor(D/O)/T)}function ie(D,T,O,ft){let ht=D.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,O,ft,T.data);else{ht.sort((z,lt)=>z.start-lt.start);let St=0;for(let z=1;z<ht.length;z++){let lt=ht[St],nt=ht[z],Tt=lt.start+lt.count,wt=Ct(nt.start,T.width,4),_t=Ct(lt.start,T.width,4);nt.start<=Tt+1&&wt===_t&&Ct(nt.start+nt.count-1,T.width,4)===wt?lt.count=Math.max(lt.count,nt.start+nt.count-lt.start):(++St,ht[St]=nt)}ht.length=St+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let z=0,lt=ht.length;z<lt;z++){let nt=ht[z],Tt=Math.floor(nt.start/4),wt=Math.ceil(nt.count/4),_t=Tt%T.width,Jt=Math.floor(Tt/T.width),_e=wt,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Jt,_e,vt,O,ft,T.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function Qt(D,T,O){let ft=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ft=i.TEXTURE_3D);let at=Mt(D,T),ht=T.source;e.bindTexture(ft,D.__webglTexture,i.TEXTURE0+O);let St=n.get(ht);if(ht.version!==St.__version||at===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let vt=Ae.getPrimaries(Ae.workingColorSpace),Kt=T.colorSpace===Qi?null:Ae.getPrimaries(T.colorSpace),ve=T.colorSpace===Qi||vt===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let rt=_(T.image,!1,s.maxTextureSize);rt=Ht(T,rt);let bt=r.convert(T.format,T.colorSpace),z=r.convert(T.type),lt=b(T.internalFormat,bt,z,T.normalized,T.colorSpace,T.isVideoTexture);dt(ft,T);let nt,Tt=T.mipmaps,wt=T.isVideoTexture!==!0,_t=St.__version===void 0||at===!0,Jt=ht.dataReady,_e=v(T,rt);if(T.isDepthTexture)lt=x(T.format===xi,T.type),_t&&(wt?e.texStorage2D(i.TEXTURE_2D,1,lt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,lt,rt.width,rt.height,0,bt,z,null));else if(T.isDataTexture)if(Tt.length>0){wt&&_t&&e.texStorage2D(i.TEXTURE_2D,_e,lt,Tt[0].width,Tt[0].height);for(let vt=0,Kt=Tt.length;vt<Kt;vt++)nt=Tt[vt],wt?Jt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,nt.width,nt.height,bt,z,nt.data):e.texImage2D(i.TEXTURE_2D,vt,lt,nt.width,nt.height,0,bt,z,nt.data);T.generateMipmaps=!1}else wt?(_t&&e.texStorage2D(i.TEXTURE_2D,_e,lt,rt.width,rt.height),Jt&&ie(T,rt,bt,z)):e.texImage2D(i.TEXTURE_2D,0,lt,rt.width,rt.height,0,bt,z,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){wt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,lt,Tt[0].width,Tt[0].height,rt.depth);for(let vt=0,Kt=Tt.length;vt<Kt;vt++)if(nt=Tt[vt],T.format!==Gn)if(bt!==null)if(wt){if(Jt)if(T.layerUpdates.size>0){let ve=Ih(nt.width,nt.height,T.format,T.type);for(let Pt of T.layerUpdates){let Be=nt.data.subarray(Pt*ve/nt.data.BYTES_PER_ELEMENT,(Pt+1)*ve/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Pt,nt.width,nt.height,1,bt,Be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,nt.width,nt.height,rt.depth,bt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,lt,nt.width,nt.height,rt.depth,0,nt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,nt.width,nt.height,rt.depth,bt,z,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,lt,nt.width,nt.height,rt.depth,0,bt,z,nt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{wt&&_t&&e.texStorage2D(i.TEXTURE_2D,_e,lt,Tt[0].width,Tt[0].height);for(let vt=0,Kt=Tt.length;vt<Kt;vt++)nt=Tt[vt],T.format!==Gn?bt!==null?wt?Jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,nt.width,nt.height,bt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,lt,nt.width,nt.height,0,nt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Jt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,nt.width,nt.height,bt,z,nt.data):e.texImage2D(i.TEXTURE_2D,vt,lt,nt.width,nt.height,0,bt,z,nt.data)}else if(T.isDataArrayTexture)if(wt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,lt,rt.width,rt.height,rt.depth),Jt)if(T.layerUpdates.size>0){let vt=Ih(rt.width,rt.height,T.format,T.type);for(let Kt of T.layerUpdates){let ve=rt.data.subarray(Kt*vt/rt.data.BYTES_PER_ELEMENT,(Kt+1)*vt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,rt.width,rt.height,1,bt,z,ve)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,bt,z,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,rt.width,rt.height,rt.depth,0,bt,z,rt.data);else if(T.isData3DTexture)wt?(_t&&e.texStorage3D(i.TEXTURE_3D,_e,lt,rt.width,rt.height,rt.depth),Jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,bt,z,rt.data)):e.texImage3D(i.TEXTURE_3D,0,lt,rt.width,rt.height,rt.depth,0,bt,z,rt.data);else if(T.isFramebufferTexture){if(_t)if(wt)e.texStorage2D(i.TEXTURE_2D,_e,lt,rt.width,rt.height);else{let vt=rt.width,Kt=rt.height;for(let ve=0;ve<_e;ve++)e.texImage2D(i.TEXTURE_2D,ve,lt,vt,Kt,0,bt,z,null),vt>>=1,Kt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let vt=i.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),rt.parentNode!==vt){vt.appendChild(rt),f.add(T),vt.onpaint=Kt=>{let ve=Kt.changedElements;for(let Pt of f)ve.includes(Pt.image)&&(Pt.needsUpdate=!0)},vt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let ve=i.RGBA,Pt=i.RGBA,Be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ve,Pt,Be,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(wt&&_t){let vt=Vt(Tt[0]);e.texStorage2D(i.TEXTURE_2D,_e,lt,vt.width,vt.height)}for(let vt=0,Kt=Tt.length;vt<Kt;vt++)nt=Tt[vt],wt?Jt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,bt,z,nt):e.texImage2D(i.TEXTURE_2D,vt,lt,bt,z,nt);T.generateMipmaps=!1}else if(wt){if(_t){let vt=Vt(rt);e.texStorage2D(i.TEXTURE_2D,_e,lt,vt.width,vt.height)}Jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,z,rt)}else e.texImage2D(i.TEXTURE_2D,0,lt,bt,z,rt);S(T)&&T.mipmapsAutoUpdate===!0&&y(ft),St.__version=ht.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ft(D,T,O){if(T.image.length!==6)return;let ft=Mt(D,T),at=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+O);let ht=n.get(at);if(at.version!==ht.__version||ft===!0){e.activeTexture(i.TEXTURE0+O);let St=Ae.getPrimaries(Ae.workingColorSpace),st=T.colorSpace===Qi?null:Ae.getPrimaries(T.colorSpace),rt=T.colorSpace===Qi||St===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let bt=T.isCompressedTexture||T.image[0].isCompressedTexture,z=T.image[0]&&T.image[0].isDataTexture,lt=[];for(let Pt=0;Pt<6;Pt++)!bt&&!z?lt[Pt]=_(T.image[Pt],!0,s.maxCubemapSize):lt[Pt]=z?T.image[Pt].image:T.image[Pt],lt[Pt]=Ht(T,lt[Pt]);let nt=lt[0],Tt=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),_t=b(T.internalFormat,Tt,wt,T.normalized,T.colorSpace),Jt=T.isVideoTexture!==!0,_e=ht.__version===void 0||ft===!0,vt=at.dataReady,Kt=v(T,nt);dt(i.TEXTURE_CUBE_MAP,T);let ve;if(T.isDepthTexture){if(_t=x(T.format===xi,T.type),_e)if(Jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,nt.width,nt.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,_t,nt.width,nt.height,0,Tt,wt,null)}else if(bt){Jt&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,_t,nt.width,nt.height);for(let Pt=0;Pt<6;Pt++){ve=lt[Pt].mipmaps;for(let Be=0;Be<ve.length;Be++){let an=ve[Be];T.format!==Gn?Tt!==null?Jt?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Be,0,0,an.width,an.height,Tt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Be,_t,an.width,an.height,0,an.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Be,0,0,an.width,an.height,Tt,wt,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Be,_t,an.width,an.height,0,Tt,wt,an.data)}}}else{if(ve=T.mipmaps,Jt&&_e){ve.length>0&&Kt++;let Pt=Vt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,_t,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(z){Jt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,lt[Pt].width,lt[Pt].height,Tt,wt,lt[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,_t,lt[Pt].width,lt[Pt].height,0,Tt,wt,lt[Pt].data);for(let Be=0;Be<ve.length;Be++){let vi=ve[Be].image[Pt].image;Jt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Be+1,0,0,vi.width,vi.height,Tt,wt,vi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Be+1,_t,vi.width,vi.height,0,Tt,wt,vi.data)}}else{Jt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,Tt,wt,lt[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,_t,Tt,wt,lt[Pt]);for(let Be=0;Be<ve.length;Be++){let an=ve[Be];Jt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Be+1,0,0,Tt,wt,an.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Be+1,_t,Tt,wt,an.image[Pt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ht.__version=at.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ut(D,T,O,ft,at,ht){let St=r.convert(O.format,O.colorSpace),st=r.convert(O.type),rt=b(O.internalFormat,St,st,O.normalized,O.colorSpace),bt=n.get(T),z=n.get(O);if(z.__renderTarget=T,!bt.__hasExternalTextures){let lt=Math.max(1,T.width>>ht),nt=Math.max(1,T.height>>ht);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,ht,rt,lt,nt,T.depth,0,St,st,null):e.texImage2D(at,ht,rt,lt,nt,0,St,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,at,z.__webglTexture,0,ce(T)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,at,z.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(D,T,O){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let ft=T.depthTexture,at=ft&&ft.isDepthTexture?ft.type:null,ht=x(T.stencilBuffer,at),St=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(T),ht,T.width,T.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(T),ht,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ht,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,D)}else{let ft=T.textures;for(let at=0;at<ft.length;at++){let ht=ft[at],St=r.convert(ht.format,ht.colorSpace),st=r.convert(ht.type),rt=b(ht.internalFormat,St,st,ht.normalized,ht.colorSpace);mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(T),rt,T.width,T.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(T),rt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,rt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(D,T,O){let ft=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(T.depthTexture);at.__renderTarget=T;let ht=ft?T.depthTexture.image[0]:T.depthTexture.image;(!at.__webglTexture||ht.width!==T.width||ht.height!==T.height)&&(ht.width=T.width,ht.height=T.height,T.depthTexture.needsUpdate=!0),ft?it(T.depthTexture,0):gt(T.depthTexture,0);let St=at.__webglTexture,st=ce(T),rt=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,bt=T.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Zi)mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,rt,St,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,bt,rt,St,0);else if(T.depthTexture.format===xi)mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,rt,St,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,bt,rt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(D){let T=n.get(D),O=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let ft=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ft){let at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ft.removeEventListener("dispose",at)};ft.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=ft}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(O)for(let ft=0;ft<6;ft++)te(T.__webglFramebuffer[ft],D,ft);else D.texture.mipmaps.length>0?te(T.__webglFramebuffer[0],D,0):te(T.__webglFramebuffer,D,0);else if(O){T.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ft]),T.__webglDepthbuffer[ft]===void 0)T.__webglDepthbuffer[ft]=i.createRenderbuffer(),oe(T.__webglDepthbuffer[ft],D,!1);else{let at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ht)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),oe(T.__webglDepthbuffer,D,!1);else{let at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(D,T,O){let ft=n.get(D);T!==void 0&&Ut(ft.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&re(D)}function ue(D){let T=D.texture,O=n.get(D),ft=n.get(T);D.addEventListener("dispose",L),C(D);let at=D.textures,ht=D.isWebGLCubeRenderTarget===!0,St=at.length>1;if(St||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=T.version,a.memory.textures++),ht){O.__webglFramebuffer=[];for(let st=0;st<6;st++)if(T.mipmaps.length>0){O.__webglFramebuffer[st]=[];for(let rt=0;rt<T.mipmaps.length;rt++)O.__webglFramebuffer[st][rt]=i.createFramebuffer()}else O.__webglFramebuffer[st]=i.createFramebuffer()}else{if(T.mipmaps.length>0){O.__webglFramebuffer=[];for(let st=0;st<T.mipmaps.length;st++)O.__webglFramebuffer[st]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(St)for(let st=0,rt=at.length;st<rt;st++){let bt=n.get(at[st]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&mt(D)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let st=0;st<at.length;st++){let rt=at[st];O.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[st]);let bt=r.convert(rt.format,rt.colorSpace),z=r.convert(rt.type),lt=b(rt.internalFormat,bt,z,rt.normalized,rt.colorSpace,D.isXRRenderTarget===!0),nt=ce(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,lt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,O.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(O.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),dt(i.TEXTURE_CUBE_MAP,T);for(let st=0;st<6;st++)if(T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)Ut(O.__webglFramebuffer[st][rt],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else Ut(O.__webglFramebuffer[st],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);S(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(St){for(let st=0,rt=at.length;st<rt;st++){let bt=at[st],z=n.get(bt),lt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,z.__webglTexture),dt(lt,bt),Ut(O.__webglFramebuffer,D,bt,i.COLOR_ATTACHMENT0+st,lt,0),S(bt)&&y(lt)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,ft.__webglTexture),dt(st,T),T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)Ut(O.__webglFramebuffer[rt],D,T,i.COLOR_ATTACHMENT0,st,rt);else Ut(O.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,st,0);S(T)?y(st):T.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&re(D)}function G(D){let T=D.textures;for(let O=0,ft=T.length;O<ft;O++){let at=T[O];if(S(at)&&at.mipmapsAutoUpdate===!0){let ht=w(D),St=n.get(at).__webglTexture;e.bindTexture(ht,St),y(ht),e.unbindTexture()}}}let We=[];function be(D){if(D.samples>0){if(mt(D)===!1){let T=D.textures,O=D.width,ft=D.height,at=i.COLOR_BUFFER_BIT,ht=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(D),st=T.length>1;if(st)for(let bt=0;bt<T.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let bt=0;bt<T.length;bt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let z=n.get(T[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,O,ft,0,0,O,ft,at,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+bt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&We.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let bt=0;bt<T.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let z=n.get(T[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ce(D){return Math.min(s.maxSamples,D.samples)}function mt(D){let T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ge(D){let T=a.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function Ht(D,T){let O=D.colorSpace,ft=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||O!==Kr&&O!==Qi&&(Ae.getTransfer(O)===Oe?(ft!==Gn||at!==An)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",O)),T}function Vt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=Z,this.getTextureUnits=K,this.setTextureUnits=yt,this.setTexture2D=gt,this.setTexture2DArray=xt,this.setTexture3D=Nt,this.setTextureCube=it,this.rebindTextures=ye,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=mt,this.dispose=V}function lx(i,t){function e(n,s=Qi){let r,a=Ae.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===xh)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===vl)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===sn)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===Gn)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===Ca||n===Pa||n===Ia||n===La)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Da||n===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===Hl||n===kl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Kl||n===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===tc||n===Na||n===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:cx,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,p=null,M=typeof XRWebGLBinding<"u",m=new Hh,g={},_=e.getContextAttributes(),S=null,y=null,w=[],b=[],x=new Et,v=null,C=null,A=new Tn;A.viewport=new Ge;let P=new Tn;P.viewport=new Ge;let L=[A,P],H=new pl,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let gt=w[tt];return gt===void 0&&(gt=new fr,w[tt]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(tt){let gt=w[tt];return gt===void 0&&(gt=new fr,w[tt]=gt),gt.getGripSpace()},this.getHand=function(tt){let gt=w[tt];return gt===void 0&&(gt=new fr,w[tt]=gt),gt.getHandSpace()};function q(tt){let gt=b.indexOf(tt.inputSource);if(gt===-1)return;let xt=w[gt];xt!==void 0&&(xt.update(tt.inputSource,tt.frame,c||a),xt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Y(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",et);for(let tt=0;tt<w.length;tt++){let gt=b[tt];gt!==null&&(b[tt]=null,w[tt].disconnect(gt))}I=null,V=null,m.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(S),h=null,d=null,f=null,s=null,y=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(x.width,x.height,!1),C!==null){let tt=C.camera;tt.fov=C.fov,tt.zoom=C.zoom,tt.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Nt=null,it=null;_.depth&&(it=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=_.stencil?xi:Zi,Nt=_.stencil?Ki:gi);let It={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(It),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Qe(d.textureWidth,d.textureHeight,{format:Gn,type:An,depthTexture:new fi(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Qe(h.framebufferWidth,h.framebufferHeight,{format:Gn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(tt){for(let gt=0;gt<tt.removed.length;gt++){let xt=tt.removed[gt],Nt=b.indexOf(xt);Nt>=0&&(b[Nt]=null,w[Nt].disconnect(xt))}for(let gt=0;gt<tt.added.length;gt++){let xt=tt.added[gt],Nt=b.indexOf(xt);if(Nt===-1){for(let It=0;It<w.length;It++)if(It>=b.length){b.push(xt),Nt=It;break}else if(b[It]===null){b[It]=xt,Nt=It;break}if(Nt===-1)break}let it=w[Nt];it&&it.connect(xt)}}function W(tt,gt){gt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(gt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let gt=tt.near,xt=tt.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),H.near=P.near=A.near=gt,H.far=P.far=A.far=xt,(I!==H.near||V!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),I=H.near,V=H.far),H.layers.mask=tt.layers.mask|6,A.layers.mask=H.layers.mask&-5,P.layers.mask=H.layers.mask&-3;let Nt=tt.parent,it=H.cameras;W(H,Nt);for(let It=0;It<it.length;It++)W(it[It],Nt);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&tt.isPerspectiveCamera&&(C={camera:tt,fov:tt.fov,zoom:tt.zoom}),Z(tt,H,Nt)};function Z(tt,gt,xt){xt===null?tt.matrix.copy(gt.matrixWorld):(tt.matrix.copy(xt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(gt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(gt.projectionMatrix),tt.projectionMatrixInverse.copy(gt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Wo*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(tt){return g[tt]};let K=null;function yt(tt,gt){if(u=gt.getViewerPose(c||a),p=gt,u!==null){let xt=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let Nt=!1;xt.length!==H.cameras.length&&(H.cameras.length=0,Nt=!0);for(let Q=0;Q<xt.length;Q++){let dt=xt[Q],Mt=null;if(h!==null)Mt=h.getViewport(dt);else{let ie=f.getViewSubImage(d,dt);Mt=ie.viewport,Q===0&&(t.setRenderTargetTextures(y,ie.colorTexture,ie.depthStencilTexture),t.setRenderTarget(y))}let Ct=L[Q];Ct===void 0&&(Ct=new Tn,Ct.layers.enable(Q),Ct.viewport=new Ge,L[Q]=Ct),Ct.matrix.fromArray(dt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(dt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Q===0&&(H.matrix.copy(Ct.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Nt===!0&&H.cameras.push(Ct)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Q=f.getDepthInformation(xt[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(it&&it.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Q=0;Q<xt.length;Q++){let dt=xt[Q].camera;if(dt){let Mt=g[dt];Mt||(Mt=new ca,g[dt]=Mt);let Ct=f.getCameraImage(dt);Mt.sourceTexture=Ct}}}}for(let xt=0;xt<w.length;xt++){let Nt=b[xt],it=w[xt];Nt!==null&&it!==void 0&&it.update(Nt,gt,c||a)}K&&K(tt,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),p=null}let Rt=new Yd;Rt.setAnimationLoop(yt),this.setAnimationLoop=function(tt){K=tt},this.dispose=function(){}}},ux=new se,sf=new fe;sf.set(-1,0,0,0,1,0,0,0,1);function dx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Rh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&h(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),S=_.envMap,y=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fx(i,t,e,n){let s={},r={};function a(_,S){let y=S.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,S){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let S=i.createBuffer(),y=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],y=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,x=y.length;b<x;b++){let v=y[b];if(Array.isArray(v))for(let C=0,A=v.length;C<A;C++)u(v[C],b,C,w);else u(v,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,S,y,w){if(d(_,S,y,w)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let v=0;for(let C=0;C<x.length;C++){let A=x[C],P=M(A,!0);f(A,_.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function f(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function d(_,S,y,w){let b=_.value,x=S+"_"+y;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let v=w[x],C=!1;for(let A=0;A<b.length;A++)h(b[A],v,A)===!0&&(C=!0);return C}return h(b,w,x)}function h(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let w=S[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let S=_.uniforms,y=0,w=16;for(let x=0,v=S.length;x<v;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,P=C.length;A<P;A++){let L=C[A],H=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(S[x])||Array.isArray(L.value),V=y;for(let Y=0,et=H.length;Y<et;Y++){let W=H[Y],Z=M(W,I),K=y%w,yt=K%Z.boundary,Rt=K+yt;y+=yt,Rt!==0&&w-Rt<Z.storage&&(y+=w-Rt),Y===0&&(V=y),y+=Z.storage}let q=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new q((y-V)/Float32Array.BYTES_PER_ELEMENT),L.__offset=V}}let b=y%w;return b>0&&(y+=w-b),_.__size=y,_.__cache={},this}function M(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var px=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function mx(){return Ii===null&&(Ii=new Ri(px,16,16,ms,sn),Ii.name="DFG_LUT",Ii.minFilter=Ln,Ii.magFilter=Ln,Ii.wrapS=bi,Ii.wrapT=bi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var ac=class{constructor(t={}){let{canvas:e=md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=An}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let M=h,m=new Set([El,wl,bl]),g=new Set([An,gi,Pr,Ki,yl,Ml]),_=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,b=null,x=[],v=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,L=null,H=null,I=null,V=null;this._outputColorSpace=ke;let q=0,Y=0,et=null,W=-1,Z=null,K=new Ge,yt=new Ge,Rt=null,tt=new Gt(0),gt=0,xt=e.width,Nt=e.height,it=1,It=null,ne=null,Q=new Ge(0,0,xt,Nt),dt=new Ge(0,0,xt,Nt),Mt=!1,Ct=new ls,ie=new Zo,Qt=!1,Ft=!1,Ut=new se,oe=new B,te=new Ge,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function ue(){return et===null?it:1}let G=n;function We(R,k){return e.getContext(R,k)}let be,ce,mt,ge,Ht,Vt,D,T,O,ft,at,ht,St,st,rt,bt,z,lt,nt,Tt,wt,_t,Jt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),G===null){let k="webgl2";if(G=We(k,R),G===null)throw We(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(R){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),le("WebGLRenderer: "+R.message),R}function _e(){be=new Tg(G),be.init(),wt=new lx(G,be),ce=new mg(G,be,t,wt),mt=new ax(G,be),ce.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),H=G.createFramebuffer(),I=G.createFramebuffer(),V=G.createFramebuffer(),ge=new Cg(G),Ht=new q1,Vt=new ox(G,be,mt,Ht,ce,wt,ge),D=new Eg(A),T=new Ip(G),_t=new fg(G,T),O=new Ag(G,T,ge,_t),ft=new Ig(G,O,T,_t,ge),lt=new Pg(G,ce,Vt),rt=new gg(Ht),at=new X1(A,D,be,ce,_t,rt),ht=new dx(A,Ht),St=new Z1,st=new tx(be),z=new dg(A,D,mt,ft,p,l),bt=new rx(A,ft,ce),Jt=new fx(G,ge,ce,mt),nt=new pg(G,be,ge),Tt=new Rg(G,be,ge),ge.programs=at.programs,A.capabilities=ce,A.extensions=be,A.properties=Ht,A.renderLists=St,A.shadowMap=bt,A.state=mt,A.info=ge}M!==An&&(C=new Dg(M,e.width,e.height,o,s,r));let vt=new kh(A,G);this.xr=vt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(R){R!==void 0&&(it=R,this.setSize(xt,Nt,!1))},this.getSize=function(R){return R.set(xt,Nt)},this.setSize=function(R,k,j=!0){if(vt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=R,Nt=k,e.width=Math.floor(R*it),e.height=Math.floor(k*it),j===!0&&(e.style.width=R+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(xt*it,Nt*it).floor()},this.setDrawingBufferSize=function(R,k,j){xt=R,Nt=k,it=j,e.width=Math.floor(R*j),e.height=Math.floor(k*j),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(M===An){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(K)},this.getViewport=function(R){return R.copy(Q)},this.setViewport=function(R,k,j,J){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,k,j,J),mt.viewport(K.copy(Q).multiplyScalar(ue()).round())},this.getScissor=function(R){return R.copy(dt)},this.setScissor=function(R,k,j,J){R.isVector4?dt.set(R.x,R.y,R.z,R.w):dt.set(R,k,j,J),mt.scissor(yt.copy(dt).multiplyScalar(ue()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(R){mt.setScissorTest(Mt=R)},this.setOpaqueSort=function(R){It=R},this.setTransparentSort=function(R){ne=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,j=!0){let J=0;if(R){let $=!1;if(et!==null){let Lt=et.texture.format;$=m.has(Lt)}if($){let Lt=et.texture.type,Wt=g.has(Lt),At=z.getClearColor(),Ot=z.getClearAlpha(),Yt=At.r,he=At.g,de=At.b;Wt?(_[0]=Yt,_[1]=he,_[2]=de,_[3]=Ot,G.clearBufferuiv(G.COLOR,0,_)):(S[0]=Yt,S[1]=he,S[2]=de,S[3]=Ot,G.clearBufferiv(G.COLOR,0,S))}else J|=G.COLOR_BUFFER_BIT}k&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),z.dispose(),St.dispose(),st.dispose(),Vt.dispose(),Ht.dispose(),D.dispose(),ft.dispose(),O.dispose(),_t.dispose(),Jt.dispose(),at.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",$a),vt.removeEventListener("sessionend",Qn),yi.stop()};function Kt(R){R.preventDefault(),ta("WebGLRenderer: Context Lost."),P=!0}function ve(){ta("WebGLRenderer: Context Restored."),P=!1;let R=ge.autoReset,k=bt.enabled,j=bt.autoUpdate,J=bt.needsUpdate,$=bt.type;_e(),ge.autoReset=R,bt.enabled=k,bt.autoUpdate=j,bt.needsUpdate=J,bt.type=$}function Pt(R){le("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Be(R){let k=R.target;k.removeEventListener("dispose",Be),an(k)}function an(R){vi(R),Ht.remove(R)}function vi(R){let k=Ht.get(R).programs;k!==void 0&&(k.forEach(function(j){at.releaseProgram(j)}),R.isShaderMaterial&&at.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,j,J,$,Lt){k===null&&(k=re);let Wt=$.isMesh&&$.matrixWorld.determinantAffine()<0,At=no(R,k,j,J,$);mt.setMaterial(J,Wt);let Ot=j.index,Yt=1;if(J.wireframe===!0){if(Ot=O.getWireframeAttribute(j),Ot===void 0)return;Yt=2}let he=j.drawRange,de=j.attributes.position,Xt=he.start*Yt,we=(he.start+he.count)*Yt;Lt!==null&&(Xt=Math.max(Xt,Lt.start*Yt),we=Math.min(we,(Lt.start+Lt.count)*Yt)),Ot!==null?(Xt=Math.max(Xt,0),we=Math.min(we,Ot.count)):de!=null&&(Xt=Math.max(Xt,0),we=Math.min(we,de.count));let en=we-Xt;if(en<0||en===1/0)return;_t.setup($,J,At,j,Ot);let He,De=nt;if(Ot!==null&&(He=T.get(Ot),De=Tt,De.setIndex(He)),$.isMesh)J.wireframe===!0?(mt.setLineWidth(J.wireframeLinewidth*ue()),De.setMode(G.LINES)):De.setMode(G.TRIANGLES);else if($.isLine){let dn=J.linewidth;dn===void 0&&(dn=1),mt.setLineWidth(dn*ue()),$.isLineSegments?De.setMode(G.LINES):$.isLineLoop?De.setMode(G.LINE_LOOP):De.setMode(G.LINE_STRIP)}else $.isPoints?De.setMode(G.POINTS):$.isSprite&&De.setMode(G.TRIANGLES);if($.isBatchedMesh)if(be.get("WEBGL_multi_draw"))De.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let dn=$._multiDrawStarts,qt=$._multiDrawCounts,yn=$._multiDrawCount,Fe=Ot?T.get(Ot).bytesPerElement:1,Hi=Ht.get(J).currentProgram.getUniforms();for(let nn=0;nn<yn;nn++)Hi.setValue(G,"_gl_DrawID",nn),De.render(dn[nn]/Fe,qt[nn])}else if($.isInstancedMesh)De.renderInstances(Xt,en,$.count);else if(j.isInstancedBufferGeometry){let dn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,qt=Math.min(j.instanceCount,dn);De.renderInstances(Xt,en,qt)}else De.render(Xt,en)};function Pn(R,k,j,J){L!==null&&R.isNodeMaterial&&L.setObject(J,R),Qt===!0&&rt.setState(R,j,!1),R.transparent===!0&&R.side===fn&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,zi(R,k,J),R.side=ps,R.needsUpdate=!0,zi(R,k,J),R.side=fn):zi(R,k,J)}this.compile=function(R,k,j=null){j===null&&(j=R),L!==null&&L.renderStart(R,k,j),b=st.get(j),b.init(k),v.push(b),j.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),R!==j&&R.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Ft=this.localClippingEnabled,Qt=rt.init(this.clippingPlanes,Ft),Qt===!0&&rt.setGlobalState(this.clippingPlanes,k),L!==null&&bt.render(b.state.shadowsArray,j,k);let J=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Lt=$.material;if(Lt)if(Array.isArray(Lt))for(let Wt=0;Wt<Lt.length;Wt++){let At=Lt[Wt];Pn(At,j,k,$),J.add(At)}else Pn(Lt,j,k,$),J.add(Lt)}),b=v.pop(),L!==null&&L.renderEnd(),J},this.compileAsync=function(R,k,j=null){let J=this.compile(R,k,j);return new Promise($=>{function Lt(){if(J.forEach(function(Wt){let Ot=Ht.get(Wt).currentProgram;(Ot===void 0||Ot.isReady())&&J.delete(Wt)}),J.size===0){$(R);return}setTimeout(Lt,10)}be.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Or=null;function Sc(R){Or&&Or(R)}function $a(){yi.stop()}function Qn(){yi.start()}let yi=new Yd;yi.setAnimationLoop(Sc),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(R){Or=R,vt.setAnimationLoop(R),R===null?yi.stop():yi.start()},vt.addEventListener("sessionstart",$a),vt.addEventListener("sessionend",Qn),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(R,k);let j=vt.enabled===!0&&vt.isPresenting===!0,J=C!==null&&(et===null||j)&&C.begin(A,et);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(k),k=vt.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,k,et),b=st.get(R,v.length),b.init(k),b.state.textureUnits=Vt.getTextureUnits(),v.push(b),Ut.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ie.setFromArrayCamera(k):Ct.setFromProjectionMatrix(Ut,ei,k.reversedDepth),Ft=this.localClippingEnabled,Qt=rt.init(this.clippingPlanes,Ft),w=St.get(R,x.length),w.init(),x.push(w),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Wt=A.xr.getDepthSensingMesh();Wt!==null&&Ka(Wt,k,-1/0,A.sortObjects)}Ka(R,k,0,A.sortObjects),w.finish(),L!==null&&L.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(It,ne),ye=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,ye&&z.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),Qt===!0&&rt.beginShadows();let $=b.state.shadowsArray;if(bt.render($,R,k),Qt===!0&&rt.endShadows(),(J&&C.hasRenderPass())===!1){let Wt=w.opaque,At=w.transmissive;if(b.setupLights(),k.isArrayCamera){let Ot=k.cameras;if(At.length>0)for(let Yt=0,he=Ot.length;Yt<he;Yt++){let de=Ot[Yt];Qa(Wt,At,R,de)}ye&&z.render(R);for(let Yt=0,he=Ot.length;Yt<he;Yt++){let de=Ot[Yt];Ss(w,R,de,de.viewport)}}else At.length>0&&Qa(Wt,At,R,k),ye&&z.render(R),Ss(w,R,k)}et!==null&&Y===0&&(Vt.updateMultisampleRenderTarget(et),Vt.updateRenderTargetMipmap(et)),J&&C.end(A),R.isScene===!0&&R.onAfterRender(A,R,k),_t.resetDefaultState(),W=-1,Z=null,v.pop(),v.length>0?(b=v[v.length-1],Vt.setTextureUnits(b.state.textureUnits),Qt===!0&&rt.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,L!==null&&L.renderEnd()};function Ka(R,k,j,J){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Wt=k.isArrayCamera?ie:Ct;if(!R.frustumCulled||R.intersectsFrustum(Wt)){J&&te.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ut);let At=ft.update(R),Ot=R.material;Ot.visible&&w.push(R,At,Ot,j,te.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let Wt=k.isArrayCamera?ie:Ct;if(!R.frustumCulled||R.intersectsFrustum(Wt)){let At=ft.update(R),Ot=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),te.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),te.copy(At.boundingSphere.center)),te.applyMatrix4(R.matrixWorld).applyMatrix4(Ut)),Array.isArray(Ot)){let Yt=At.groups;for(let he=0,de=Yt.length;he<de;he++){let Xt=Yt[he],we=Ot[Xt.materialIndex];we&&we.visible&&w.push(R,At,we,j,te.z,Xt,k)}}else Ot.visible&&w.push(R,At,Ot,j,te.z,null,k)}}}let Lt=R.children;for(let Wt=0,At=Lt.length;Wt<At;Wt++)Ka(Lt[Wt],k,j,J)}function Ss(R,k,j,J){let{opaque:$,transmissive:Lt,transparent:Wt}=R;b.setupLightsView(j),Qt===!0&&rt.setGlobalState(A.clippingPlanes,j),J&&mt.viewport(K.copy(J)),$.length>0&&Bi($,k,j),Lt.length>0&&Bi(Lt,k,j),Wt.length>0&&Bi(Wt,k,j),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Qa(R,k,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let Xt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new Qe(1,1,{generateMipmaps:!0,type:Xt?sn:An,minFilter:mi,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Lt=b.state.transmissionRenderTarget[J.id],Wt=J.viewport||K;Lt.setSize(Wt.z*A.transmissionResolutionScale,Wt.w*A.transmissionResolutionScale);let At=A.getRenderTarget(),Ot=A.getActiveCubeFace(),Yt=A.getActiveMipmapLevel();A.setRenderTarget(Lt),A.getClearColor(tt),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),ye&&z.render(j);let he=A.toneMapping;A.toneMapping=Zn;let de=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),Qt===!0&&rt.setGlobalState(A.clippingPlanes,J),Bi(R,j,J),Vt.updateMultisampleRenderTarget(Lt),Vt.updateRenderTargetMipmap(Lt),be.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let we=0,en=k.length;we<en;we++){let He=k[we],{object:De,geometry:dn,material:qt,group:yn}=He;if(qt.side===fn&&De.layers.test(J.layers)){let Fe=qt.side;qt.side=Sn,qt.needsUpdate=!0,ja(De,j,J,dn,qt,yn),qt.side=Fe,qt.needsUpdate=!0,Xt=!0}}Xt===!0&&(Vt.updateMultisampleRenderTarget(Lt),Vt.updateRenderTargetMipmap(Lt))}A.setRenderTarget(At,Ot,Yt),A.setClearColor(tt,gt),de!==void 0&&(J.viewport=de),A.toneMapping=he}function Bi(R,k,j){let J=k.isScene===!0?k.overrideMaterial:null;for(let $=0,Lt=R.length;$<Lt;$++){let Wt=R[$],{object:At,geometry:Ot,group:Yt}=Wt,he=Wt.material;he.allowOverride===!0&&J!==null&&(he=J),At.layers.test(j.layers)&&ja(At,k,j,Ot,he,Yt)}}function ja(R,k,j,J,$,Lt){L!==null&&$.isNodeMaterial&&L.setObject(R,$),R.onBeforeRender(A,k,j,J,$,Lt),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(A,k,j,J,R,Lt),$.transparent===!0&&$.side===fn&&$.forceSinglePass===!1?($.side=Sn,$.needsUpdate=!0,A.renderBufferDirect(j,k,J,$,R,Lt),$.side=ps,$.needsUpdate=!0,A.renderBufferDirect(j,k,J,$,R,Lt),$.side=fn):A.renderBufferDirect(j,k,J,$,R,Lt),R.onAfterRender(A,k,j,J,$,Lt)}function to(R){let k=0;for(let j of R)j.texture!==null&&k++;return k}function zi(R,k,j){k.isScene!==!0&&(k=re);let J=Ht.get(R),$=b.state.lights,Lt=b.state.shadowsArray,Wt=$.state.version,At=at.getParameters(R,$.state,Lt,k,j,b.state.lightProbeGridArray),Ot=at.getProgramCacheKey(At),Yt=J.programs;J.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,J.fog=k.fog;let he=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;J.envMap=D.get(R.envMap||J.environment,he),J.envMapRotation=J.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Yt===void 0&&(R.addEventListener("dispose",Be),Yt=new Map,J.programs=Yt,J.programVariants=new Map);let de=Yt.get(Ot);if(de!==void 0){if(J.currentProgram===de&&J.lightsStateVersion===Wt)return oi(R,At),de}else At.uniforms=at.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,j,At),R.onBeforeCompile(At,A),de=at.acquireProgram(At,Ot),Yt.set(Ot,de),J.uniforms=At.uniforms;let Xt=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=rt.uniform),oi(R,At),J.needsLights=wc(R),J.lightsStateVersion=Wt,J.needsLights&&(Xt.ambientLightColor.value=$.state.ambient,Xt.lightProbe.value=$.state.probe,Xt.sunLights.value=$.state.sun,Xt.sunLightShadows.value=$.state.sunShadow,Xt.directionalLights.value=$.state.directional,Xt.directionalLightShadows.value=$.state.directionalShadow,Xt.spotLights.value=$.state.spot,Xt.spotLightShadows.value=$.state.spotShadow,Xt.rectAreaLights.value=$.state.rectArea,Xt.ltc_1.value=$.state.rectAreaLTC1,Xt.ltc_2.value=$.state.rectAreaLTC2,Xt.pointLights.value=$.state.point,Xt.pointLightShadows.value=$.state.pointShadow,Xt.hemisphereLights.value=$.state.hemi,Xt.sunShadowMatrix.value=$.state.sunShadowMatrix,Xt.sunShadowCascade.value=$.state.sunShadowCascade,Xt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xt.spotLightMatrix.value=$.state.spotLightMatrix,Xt.spotLightMap.value=$.state.spotLightMap,Xt.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=to(b.state.lightProbeGridArray),J.currentProgram=de,J.uniformsList=null,de}function eo(R,k,j,J,$){let Lt=Ht.get(R),Wt=Lt.currentProgram.id+","+J+","+$,At=Lt.programVariants.get(Wt);return At===void 0?(At=zi(R,k,j),Lt.programVariants.set(Wt,At)):(Lt.currentProgram=At,Lt.uniformsList=null,Lt.outputColorSpace=J,Lt.toneMapping=$),At}function bc(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=Ir.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function oi(R,k){let j=Ht.get(R);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function no(R,k,j,J,$){k.isScene!==!0&&(k=re),Vt.resetTextureUnits();let Lt=k.fog,Wt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?k.environment:null,At=et===null?A.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ae.workingColorSpace,Ot=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Yt=D.get(J.envMap||Wt,Ot),he=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,de=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Xt=!!j.morphAttributes.position,we=!!j.morphAttributes.normal,en=!!j.morphAttributes.color,He=Zn;J.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(He=A.toneMapping);let De=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dn=De!==void 0?De.length:0,qt=Ht.get(J),yn=b.state.lights;if(Qt===!0&&(Ft===!0||R!==Z)){let ot=R===Z&&J.id===W;rt.setState(J,R,ot)}let Fe=!1,Hi=!1;J.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==yn.state.version||$.isBatchedMesh&&qt.batching===!1||!$.isBatchedMesh&&qt.batching===!0||$.isBatchedMesh&&qt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&qt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&qt.instancing===!1||!$.isInstancedMesh&&qt.instancing===!0||$.isSkinnedMesh&&qt.skinning===!1||!$.isSkinnedMesh&&qt.skinning===!0||$.isInstancedMesh&&qt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&qt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&qt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&qt.instancingMorph===!1&&$.morphTexture!==null||qt.envMap!==Yt||J.fog===!0&&qt.fog!==Lt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==rt.numPlanes||qt.numIntersection!==rt.numIntersection)||qt.vertexAlphas!==he||qt.vertexTangents!==de||qt.morphTargets!==Xt||qt.morphNormals!==we||qt.morphColors!==en||qt.morphTargetsCount!==dn||qt.numLightProbeGrids!==to(b.state.lightProbeGridArray)?Fe=!0:(qt.outputColorSpace!==At||qt.toneMapping!==He)&&(Hi=!0):(Fe=!0,qt.__version=J.version);let nn=qt.currentProgram;(Fe===!0||Hi===!0)&&(nn=Hi===!0?eo(J,k,$,At,He):zi(J,k,$),L&&J.isNodeMaterial&&L.onUpdateProgram(J,nn,qt));let Vs=!1,E=!1,N=!1,F=nn.getUniforms(),X=qt.uniforms;if(mt.useProgram(nn.program)&&(Vs=!0,E=!0,N=!0),J.id!==W&&(W=J.id,E=!0),Vs||Z!==R){mt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),F.setValue(G,"projectionMatrix",R.projectionMatrix),F.setValue(G,"viewMatrix",R.matrixWorldInverse);let pt=F.map.cameraPosition;pt!==void 0&&pt.setValue(G,oe.setFromMatrixPosition(R.matrixWorld)),ce.logarithmicDepthBuffer&&F.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&F.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,E=!0,N=!0)}if(qt.needsLights&&(yn.state.sunShadowMap.length>0&&F.setValue(G,"sunShadowMap",yn.state.sunShadowMap,Vt),yn.state.directionalShadowMap.length>0&&F.setValue(G,"directionalShadowMap",yn.state.directionalShadowMap,Vt),yn.state.spotShadowMap.length>0&&F.setValue(G,"spotShadowMap",yn.state.spotShadowMap,Vt),yn.state.pointShadowMap.length>0&&F.setValue(G,"pointShadowMap",yn.state.pointShadowMap,Vt)),$.isSkinnedMesh){F.setOptional(G,$,"bindMatrix"),F.setOptional(G,$,"bindMatrixInverse");let ot=$.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),F.setValue(G,"boneTexture",ot.boneTexture,Vt))}$.isBatchedMesh&&(F.setOptional(G,$,"batchingTexture"),F.setValue(G,"batchingTexture",$._matricesTexture,Vt),F.setOptional(G,$,"batchingIdTexture"),F.setValue(G,"batchingIdTexture",$._indirectTexture,Vt),F.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&F.setValue(G,"batchingColorTexture",$._colorsTexture,Vt));let ct=j.morphAttributes;if((ct.position!==void 0||ct.normal!==void 0||ct.color!==void 0)&&lt.update($,j,nn),(E||qt.receiveShadow!==$.receiveShadow)&&(qt.receiveShadow=$.receiveShadow,F.setValue(G,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&k.environment!==null&&(X.envMapIntensity.value=k.environmentIntensity),X.dfgLUT!==void 0&&(X.dfgLUT.value=mx()),E){if(F.setValue(G,"toneMappingExposure",A.toneMappingExposure),qt.needsLights&&Gs(X,N),Lt&&J.fog===!0&&ht.refreshFogUniforms(X,Lt),ht.refreshMaterialUniforms(X,J,it,Nt,b.state.transmissionRenderTarget[R.id]),qt.needsLights&&qt.numLightProbeGrids>0){let ot=y,pt=0;for(let Dt of b.state.lightProbeGridArray)Dt.texture!==null&&(ot.textures[pt]=Dt.texture,ot.min[pt]=Dt.boundingBox.min,ot.max[pt]=Dt.boundingBox.max,ot.resolution[pt]=Dt.resolution,pt++);for(let Dt in ot)ot[Dt].length=pt;X.probesSH.value=ot.textures,X.probesMin.value=ot.min,X.probesMax.value=ot.max,X.probesResolution.value=ot.resolution}Ir.upload(G,bc(qt),X,Vt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ir.upload(G,bc(qt),X,Vt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&F.setValue(G,"center",$.center),F.setValue(G,"modelViewMatrix",$.modelViewMatrix),F.setValue(G,"normalMatrix",$.normalMatrix),F.setValue(G,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let ot=J.uniformsGroups;for(let pt=0,Dt=ot.length;pt<Dt;pt++){let pe=ot[pt];Jt.update(pe,nn),Jt.bind(pe,nn)}}return nn}function Gs(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function wc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(R,k,j){let J=Ht.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ht.get(R.texture).__webglTexture=k,Ht.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let j=Ht.get(R);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,j=0){et=R,q=k,Y=j;let J=null,$=!1,Lt=!1;if(R){let At=Ht.get(R);if(At.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(G.FRAMEBUFFER,At.__webglFramebuffer),K.copy(R.viewport),yt.copy(R.scissor),Rt=R.scissorTest,mt.viewport(K),mt.scissor(yt),mt.setScissorTest(Rt),W=-1;return}else if(At.__webglFramebuffer===void 0)Vt.setupRenderTarget(R);else if(At.__hasExternalTextures)Vt.rebindTextures(R,Ht.get(R.texture).__webglTexture,Ht.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let he=R.depthTexture;if(At.__boundDepthTexture!==he){if(he!==null&&Ht.has(he)&&(R.width!==he.image.width||R.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(R)}}let Ot=R.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Lt=!0);let Yt=Ht.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[k])?J=Yt[k][j]:J=Yt[k],$=!0):R.samples>0&&Vt.useMultisampledRTT(R)===!1?J=Ht.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?J=Yt[j]:J=Yt,K.copy(R.viewport),yt.copy(R.scissor),Rt=R.scissorTest}else K.copy(Q).multiplyScalar(it).floor(),yt.copy(dt).multiplyScalar(it).floor(),Rt=Mt;if(j!==0&&(J=H),mt.bindFramebuffer(G.FRAMEBUFFER,J)&&mt.drawBuffers(R,J),mt.viewport(K),mt.scissor(yt),mt.setScissorTest(Rt),$){let At=Ht.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,At.__webglTexture,j)}else if(Lt){let At=k;for(let Ot=0;Ot<R.textures.length;Ot++){let Yt=Ht.get(R.textures[Ot]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ot,Yt.__webglTexture,j,At)}}else if(R!==null&&j!==0){let At=Ht.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,At.__webglTexture,j)}W=-1};function io(R){let k=Ht.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=ce.textureFormatReadable(R.format),k.__typeReadable=ce.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,j,J,$,Lt,Wt,At=0){if(!(R&&R.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ot=Ot[Wt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){mt.bindFramebuffer(G.FRAMEBUFFER,Ot);try{let Yt=R.textures[At],he=Yt.format,de=Yt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Xt=io(Yt);if(Xt.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-J&&j>=0&&j<=R.height-$&&G.readPixels(k,j,J,$,wt.convert(he),wt.convert(de),Lt)}finally{let Yt=et!==null?Ht.get(et).__webglFramebuffer:null;mt.bindFramebuffer(G.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(R,k,j,J,$,Lt,Wt,At=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ot=Ot[Wt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(k>=0&&k<=R.width-J&&j>=0&&j<=R.height-$){mt.bindFramebuffer(G.FRAMEBUFFER,Ot);let Yt=R.textures[At],he=Yt.format,de=Yt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Xt=io(Yt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,we),G.bufferData(G.PIXEL_PACK_BUFFER,Lt.byteLength,G.STREAM_READ),G.readPixels(k,j,J,$,wt.convert(he),wt.convert(de),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let en=et!==null?Ht.get(et).__webglFramebuffer:null;mt.bindFramebuffer(G.FRAMEBUFFER,en);let He=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await xd(G,He,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,we),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Lt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(we),G.deleteSync(He),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,j=0){let J=Math.pow(2,-j),$=Math.floor(R.image.width*J),Lt=Math.floor(R.image.height*J),Wt=k!==null?k.x:0,At=k!==null?k.y:0;Vt.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,Wt,At,$,Lt),mt.unbindTexture()},this.copyTextureToTexture=function(R,k,j=null,J=null,$=0,Lt=0){let Wt,At,Ot,Yt,he,de,Xt,we,en,He=R.isCompressedTexture?R.mipmaps[Lt]:R.image;if(j!==null)Wt=j.max.x-j.min.x,At=j.max.y-j.min.y,Ot=j.isBox3?j.max.z-j.min.z:1,Yt=j.min.x,he=j.min.y,de=j.isBox3?j.min.z:0;else{let F=Math.pow(2,-$);Wt=Math.floor(He.width*F),At=Math.floor(He.height*F),R.isDataArrayTexture?Ot=He.depth:R.isData3DTexture?Ot=Math.floor(He.depth*F):Ot=1,Yt=0,he=0,de=0}J!==null?(Xt=J.x,we=J.y,en=J.z):(Xt=0,we=0,en=0);let De=wt.convert(k.format),dn=wt.convert(k.type),qt;k.isData3DTexture?(Vt.setTexture3D(k,0),qt=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Vt.setTexture2DArray(k,0),qt=G.TEXTURE_2D_ARRAY):(Vt.setTexture2D(k,0),qt=G.TEXTURE_2D),mt.activeTexture(G.TEXTURE0),mt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),mt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),mt.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let yn=mt.getParameter(G.UNPACK_ROW_LENGTH),Fe=mt.getParameter(G.UNPACK_IMAGE_HEIGHT),Hi=mt.getParameter(G.UNPACK_SKIP_PIXELS),nn=mt.getParameter(G.UNPACK_SKIP_ROWS),Vs=mt.getParameter(G.UNPACK_SKIP_IMAGES);mt.pixelStorei(G.UNPACK_ROW_LENGTH,He.width),mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,He.height),mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Yt),mt.pixelStorei(G.UNPACK_SKIP_ROWS,he),mt.pixelStorei(G.UNPACK_SKIP_IMAGES,de);let E=R.isDataArrayTexture||R.isData3DTexture,N=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let F=Ht.get(R),X=Ht.get(k),ct=Ht.get(F.__renderTarget),ot=Ht.get(X.__renderTarget);mt.bindFramebuffer(G.READ_FRAMEBUFFER,ct.__webglFramebuffer),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let pt=0;pt<Ot;pt++)E&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ht.get(R).__webglTexture,$,de+pt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ht.get(k).__webglTexture,Lt,en+pt)),G.blitFramebuffer(Yt,he,Yt+Wt,he+At,Xt,we,Xt+Wt,we+At,G.DEPTH_BUFFER_BIT,G.NEAREST);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Ht.has(R)){let F=Ht.get(R),X=Ht.get(k);mt.bindFramebuffer(G.READ_FRAMEBUFFER,I),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let ct=0;ct<Ot;ct++)E?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,F.__webglTexture,$,de+ct):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,F.__webglTexture,$),N?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,X.__webglTexture,Lt,en+ct):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,X.__webglTexture,Lt),$!==0?G.blitFramebuffer(Yt,he,Yt+Wt,he+At,Xt,we,Xt+Wt,we+At,G.COLOR_BUFFER_BIT,G.NEAREST):N?G.copyTexSubImage3D(qt,Lt,Xt,we,en+ct,Yt,he,Wt,At):G.copyTexSubImage2D(qt,Lt,Xt,we,Yt,he,Wt,At);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else N?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(qt,Lt,Xt,we,en,Wt,At,Ot,De,dn,He.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(qt,Lt,Xt,we,en,Wt,At,Ot,De,He.data):G.texSubImage3D(qt,Lt,Xt,we,en,Wt,At,Ot,De,dn,He):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Lt,Xt,we,Wt,At,De,dn,He.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Lt,Xt,we,He.width,He.height,De,He.data):G.texSubImage2D(G.TEXTURE_2D,Lt,Xt,we,Wt,At,De,dn,He);mt.pixelStorei(G.UNPACK_ROW_LENGTH,yn),mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fe),mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Hi),mt.pixelStorei(G.UNPACK_SKIP_ROWS,nn),mt.pixelStorei(G.UNPACK_SKIP_IMAGES,Vs),Lt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(qt),mt.unbindTexture()},this.initRenderTarget=function(R){Ht.get(R).__webglFramebuffer===void 0&&Vt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Vt.setTextureCube(R,0):R.isData3DTexture?Vt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Vt.setTexture2DArray(R,0):Vt.setTexture2D(R,0),mt.unbindTexture()},this.resetState=function(){q=0,Y=0,et=null,mt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var Ha=new B;function si(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ha.copy(t),Ha[n]=0,Ha.normalize();let c=.5*a/(a+o),u=1-Ha.angleTo(i)/l;return Math.sign(Ha[e])===1?u*c:o/(a+o)+c+c*(1-u)}var ri=class i extends Ue{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,u=new B(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,p=f.length/6,M=new B,m=.5/a;for(let g=0,_=0;g<f.length;g+=3,_+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=u.x*Math.sign(l.x)+c.x*r,f[g+1]=u.y*Math.sign(l.y)+c.y*r,f[g+2]=u.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:M.set(1,0,0),h[_+0]=si(M,c,"z","y",r,n),h[_+1]=1-si(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),h[_+0]=1-si(M,c,"z","y",r,n),h[_+1]=1-si(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),h[_+0]=1-si(M,c,"x","z",r,t),h[_+1]=si(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),h[_+0]=1-si(M,c,"x","z",r,t),h[_+1]=1-si(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),h[_+0]=1-si(M,c,"x","y",r,t),h[_+1]=1-si(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),h[_+0]=si(M,c,"x","y",r,t),h[_+1]=1-si(M,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var gx=["scream","grit","teethGrid","zigzag"],xx=["open","halfLid","hollow","dots"],cc=(i,t)=>i+(t?.mouth??"")+(t?.blink?"b":"")+(t?.look?t.look.join(","):""),Gh={neutralTalk:{eyes:"open",mouth:"smallD"},laugh:{eyes:"closedWavy",mouth:"bigD"},bigHappy:{eyes:"open",mouth:"bigD"},angryTalk:{eyes:"open",brows:"angry",mouth:"smallD"},angryFrown:{eyes:"open",brows:"angry",mouth:"frown"},smug:{eyes:"halfLid",brows:"oneArch",mouth:"smirk"},hollowShock:{eyes:"hollow",mouth:"grit"},deadpan:{eyes:"lines",mouth:"wavy"},blank:{eyes:"open",mouth:"dash"},worried:{eyes:"open",brows:"worried",mouth:"frown",look:[.03,0]},disgust:{eyes:"chevron",mouth:"o",cheeks:!0},scream:{eyes:"open",mouth:"scream"},nervous:{eyes:"open",brows:"worried",mouth:"zigzag"},grittedAngry:{eyes:"open",brows:"angry",mouth:"teethGrid"},happyArcs:{eyes:"arcs",mouth:"smileU"},dotSmile:{eyes:"dots",mouth:"wideU"},eyesClosedTalk:{eyes:"lines",mouth:"smallD"},mouthSmall:{eyes:"open",mouth:"o"}},Cn="#0b0b0b",rf=(i,t,e,n={})=>{let s={...e};n.mouth&&!gx.includes(s.mouth)&&(s.mouth=n.mouth),n.blink&&xx.includes(s.eyes)&&(s.eyes="lines"),n.look&&(s.look=n.look);let r=m=>m*t;for(let m of[.2,.8]){let g=i.createRadialGradient(r(m),r(.68),0,r(m),r(.68),r(.12));g.addColorStop(0,"rgba(232,96,96,0.30)"),g.addColorStop(1,"rgba(232,96,96,0)"),i.fillStyle=g,i.fillRect(r(m-.13),r(.55),r(.26),r(.26))}i.strokeStyle="rgba(90,45,30,0.45)",i.lineWidth=.02*t,i.lineCap="round",i.beginPath(),i.moveTo(r(.47),r(.645)),i.quadraticCurveTo(r(.5),r(.67),r(.53),r(.645)),i.stroke();let a=.03*t;i.lineCap="round",i.lineJoin="round",i.lineWidth=a,i.strokeStyle=Cn,i.fillStyle=Cn;let o=[.33,.67],l=.44,c=.128,[u,f]=s.look??[0,0],d=m=>{i.beginPath(),m.forEach(([g,_],S)=>S?i.lineTo(r(g),r(_)):i.moveTo(r(g),r(_))),i.stroke()};o.forEach((m,g)=>{let _=g===0?-1:1;switch(s.eyes){case"open":i.fillStyle="#fff",i.beginPath(),i.arc(r(m),r(l),r(c),0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=Cn,i.beginPath(),i.arc(r(m+u),r(l+f),r(.046),0,Math.PI*2),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(r(m+u-.016),r(l+f-.018),r(.015),0,Math.PI*2),i.fill(),i.fillStyle=Cn;break;case"hollow":i.fillStyle=Cn,i.beginPath(),i.arc(r(m),r(l),r(.16),0,Math.PI*2),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(r(m+.02),r(l-.02),r(.025),0,Math.PI*2),i.fill(),i.fillStyle=Cn;break;case"halfLid":i.fillStyle="#fff",i.beginPath(),i.arc(r(m),r(l),r(c),-.05*Math.PI,1.05*Math.PI),i.closePath(),i.fill(),i.stroke(),i.fillStyle=Cn,i.beginPath(),i.arc(r(m+u),r(l+.04),r(.042),0,Math.PI*2),i.fill();break;case"closedWavy":i.beginPath(),i.moveTo(r(m-.1),r(l)),i.quadraticCurveTo(r(m-.04),r(l-.05),r(m),r(l-.015)),i.quadraticCurveTo(r(m+.05),r(l+.02),r(m+.1),r(l+.02*-_)),i.stroke();break;case"lines":i.beginPath(),i.moveTo(r(m-.08),r(l)),i.quadraticCurveTo(r(m),r(l+.012),r(m+.08),r(l-.004)),i.stroke();break;case"arcs":i.beginPath(),i.moveTo(r(m-.1),r(l+.03)),i.quadraticCurveTo(r(m),r(l-.1),r(m+.1),r(l+.03)),i.stroke();break;case"chevron":i.strokeStyle="#3a1f14",d([[m-_*.08,l-.07],[m+_*.09,l],[m-_*.08,l+.07]]),i.strokeStyle=Cn;break;case"dots":i.beginPath(),i.ellipse(r(m),r(l),r(.034),r(.052),0,0,Math.PI*2),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(r(m-.01),r(l-.02),r(.011),0,Math.PI*2),i.fill(),i.fillStyle=Cn;break}switch(i.lineWidth=a*1.35,s.brows){case"angry":d([[m+_*.12,l-c-.07],[m-_*.09,l-c+.035]]);break;case"worried":d([[m+_*.11,l-c-.005],[m-_*.07,l-c-.07]]);break;case"oneArch":g===1&&(i.beginPath(),i.moveTo(r(m-.09),r(l-c-.05)),i.quadraticCurveTo(r(m),r(l-c-.13),r(m+.09),r(l-c-.06)),i.stroke());break}i.lineWidth=a});let h=.5,p=.85,M=(m,g)=>{i.fillStyle=Cn,i.beginPath(),i.moveTo(r(h-m/2),r(p-g/2)),i.lineTo(r(h+m/2),r(p-g/2)),i.quadraticCurveTo(r(h+m/2),r(p+g*.75),r(h),r(p+g*.62)),i.quadraticCurveTo(r(h-m/2),r(p+g*.75),r(h-m/2),r(p-g/2)),i.closePath(),i.fill(),i.stroke(),i.save(),i.clip(),i.fillStyle="#fff",i.fillRect(r(h-m/2),r(p-g/2),r(m),r(g*.33)),i.fillStyle="#e88aa0",i.beginPath(),i.ellipse(r(h),r(p+g*.62),r(m*.3),r(g*.3),0,0,Math.PI*2),i.fill(),i.restore(),i.fillStyle=Cn};switch(s.mouth){case"smallD":M(.24,.14);break;case"bigD":M(.38,.22);break;case"frown":i.beginPath(),i.moveTo(r(h-.08),r(p+.03)),i.quadraticCurveTo(r(h),r(p-.05),r(h+.08),r(p+.03)),i.stroke();break;case"dash":d([[h-.05,p],[h+.05,p]]);break;case"wavy":i.beginPath(),i.moveTo(r(h),r(p)),i.quadraticCurveTo(r(h+.03),r(p-.02),r(h+.05),r(p)),i.quadraticCurveTo(r(h+.08),r(p+.02),r(h+.1),r(p)),i.stroke();break;case"smirk":i.beginPath(),i.moveTo(r(h-.07),r(p+.01)),i.quadraticCurveTo(r(h+.02),r(p+.04),r(h+.09),r(p-.035)),i.stroke();break;case"grit":i.fillStyle="#fff",i.beginPath(),i.roundRect(r(h-.07),r(p-.035),r(.14),r(.07),r(.02)),i.fill(),i.stroke(),i.beginPath(),i.moveTo(r(h-.06),r(p)),i.quadraticCurveTo(r(h-.02),r(p-.015),r(h+.02),r(p+.005)),i.quadraticCurveTo(r(h+.045),r(p+.012),r(h+.06),r(p)),i.stroke(),i.fillStyle=Cn;break;case"teethGrid":i.fillStyle="#fff",i.beginPath(),i.roundRect(r(h-.1),r(p-.05),r(.2),r(.1),r(.025)),i.fill(),i.stroke(),d([[h-.1,p],[h+.1,p]]);for(let m=-1.5;m<=1.5;m++)d([[h+m*.04,p-.05],[h+m*.04,p+.05]]);i.fillStyle=Cn;break;case"zigzag":d([[h-.06,p],[h-.03,p-.025],[h,p+.015],[h+.03,p-.025],[h+.06,p]]);break;case"smileU":i.beginPath(),i.moveTo(r(h-.07),r(p-.02)),i.quadraticCurveTo(r(h),r(p+.06),r(h+.07),r(p-.02)),i.stroke();break;case"wideU":i.beginPath(),i.moveTo(r(h-.12),r(p-.03)),i.quadraticCurveTo(r(h),r(p+.09),r(h+.12),r(p-.03)),i.stroke();break;case"o":i.beginPath(),i.ellipse(r(h),r(p),r(.045),r(.055),0,0,Math.PI*2),i.fill(),i.fillStyle="#e88aa0",i.beginPath(),i.ellipse(r(h),r(p+.02),r(.025),r(.022),0,0,Math.PI*2),i.fill(),i.fillStyle=Cn;break;case"scream":{let _=p-.22;i.fillStyle=Cn,i.beginPath(),i.moveTo(r(h-.5*.36),r(_)),i.lineTo(r(h+.5*.36),r(_)),i.quadraticCurveTo(r(h+.5*.56),r(_+.42*.5),r(h+.5/2),r(_+.42)),i.lineTo(r(h-.5/2),r(_+.42)),i.quadraticCurveTo(r(h-.5*.56),r(_+.42*.5),r(h-.5*.36),r(_)),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#e88aa0",i.beginPath(),i.ellipse(r(h),r(_+.42*.86),r(.5*.24),r(.42*.16),0,0,Math.PI*2),i.fill(),i.fillStyle="#fff";for(let S=-2;S<=2;S++)i.fillRect(r(h+S*.062-.026),r(_+.012),r(.052),r(.06)),i.fillRect(r(h+S*.078-.03),r(_+.42-.062),r(.06),r(.05));i.fillStyle=Cn;break}}s.cheeks&&(i.beginPath(),i.arc(r(.3),r(.8),r(.035),Math.PI*.6,Math.PI*1.4),i.stroke(),i.beginPath(),i.arc(r(.7),r(.8),r(.035),-Math.PI*.4,Math.PI*.4),i.stroke())};var xs=(i,t,e=9)=>{let n=new ze(i,e,4,0,Math.PI*2,0,Math.PI/2);return n.scale(1,t/i,1),n},Ye=(i,t,e,n,s=[0,0,0],r=[1,1,1])=>{let a=new $t(t,e);return a.position.set(...n),a.rotation.set(...s),a.scale.set(...r),a.castShadow=!0,i.add(a),a},af=(i,t)=>{let e=new Me;if(i==="bald")return e;let n=new Ne({color:t,roughness:.75,flatShading:!0}),s=.66,r=new Nn(.16,.42,4),a=new Ue(1,1,1);switch(i){case"sidePart":{let o=new Ne({color:t,roughness:.75}),l=new ze(.71,16,8,0,Math.PI*2,0,Math.PI*.5);Ye(e,l,o,[0,.8,-.05],[-.3,0,-.14],[1,.86,1.03]),Ye(e,new ze(.3,10,6),o,[.22,1,.34],[0,0,-.3],[1.25,.5,1]);for(let c of[-1,1])Ye(e,r,o,[c*.59,.72,.1],[Math.PI,0,0],[.3,.6,.8]);break}case"bob":Ye(e,xs(s,.4),n,[0,.9,0]),Ye(e,a,n,[0,.42,-.34],[0,0,0],[1.34,1.05,.66]);for(let o of[-1,1])Ye(e,a,n,[o*.6,.45,0],[0,0,0],[.16,1,.9]);Ye(e,a,n,[0,.98,.52],[0,0,0],[1.1,.2,.16]);break;case"long":Ye(e,xs(s+.04,.48),n,[0,.9,0]),Ye(e,a,n,[0,.1,-.4],[.08,0,0],[1.4,1.9,.6]),Ye(e,a,n,[.62,0,.2],[0,0,.08],[.34,1.8,.4]),Ye(e,a,n,[-.62,.45,.05],[0,0,0],[.18,1,.8]),Ye(e,r,n,[.2,.98,.5],[1.75,0,.9],[1.1,1.1,.6]);break;case"ponytail":Ye(e,xs(s+.02,.46),n,[0,.9,0]),Ye(e,a,n,[0,.65,-.3],[0,0,0],[1.3,.6,.7]),Ye(e,a,n,[.5,-.1,-.2],[0,0,.12],[.36,1.7,.36]);break;case"tufts":Ye(e,xs(s,.36),n,[0,.92,0]);for(let o=0;o<6;o++)Ye(e,r,n,[Math.cos(o*1.05)*.36,1.2,Math.sin(o*1.05)*.36],[Math.sin(o)*.5,0,Math.cos(o*2)*.5],[.8,.7,.8]);break;case"bun":Ye(e,xs(s,.4),n,[0,.9,0]),Ye(e,new $i(.26,0),n,[0,1.42,-.1]);break;case"curly":for(let o=0;o<9;o++)Ye(e,new $i(.3,0),n,[Math.cos(o*.7)*.42*(o<8?1:0),.95+o%3*.13,Math.sin(o*.7)*.42*(o<8?1:0)-.05]);break;case"spikyTop":Ye(e,xs(s,.3),n,[0,.92,0]);for(let o=0;o<7;o++)Ye(e,r,n,[Math.cos(o*.9)*.3,1.32,Math.sin(o*.9)*.3],[0,o,0],[.9,1.3,.9]);break;case"rainHat":n.flatShading=!1,Ye(e,xs(s+.04,.6,20),n,[0,.8,0]),Ye(e,new Te(s+.42,s+.5,.09,24),n,[0,.82,-.06],[-.12,0,0]);break;case"beanie":n.flatShading=!1,Ye(e,xs(s+.03,.62,20),n,[0,.78,0]),Ye(e,new Te(s+.06,s+.06,.2,20),n,[0,.82,0]);break}return e};var of=new Map,ka=(i,t,e,n)=>{let s=of.get(i);if(!s){let r=document.createElement("canvas");r.width=t,r.height=e,n(r.getContext("2d")),s=new _n(r),s.colorSpace=ke,s.anisotropy=8,of.set(i,s)}return s},Vh=(i,t,e,n=0,s=1)=>{i.fillStyle=e,i.fillRect(n*t,.935*t,(s-n)*t,.012*t),i.fillRect(n*t,.968*t,(s-n)*t,.012*t)},lf=(i,t,e)=>{if(i.fillStyle=e.color,i.fillRect(0,0,t,t),e.kind==="stripes"){let n=e.bands??7;i.fillStyle=e.color2;for(let s=0;s<n;s++)i.fillRect(0,(s*2+1)/(n*2)*t,t,t/(n*2))}if(e.kind==="plaid"){i.fillStyle=e.color2,i.globalAlpha=.55;for(let n=0;n<4;n++)i.fillRect((n*2+1)/8*t,0,t/8,t),i.fillRect(0,(n*2+1)/8*t,t,t/8);i.globalAlpha=1}},cf=i=>ka("tf"+JSON.stringify(i),512,512,t=>{if(lf(t,512,i),i.kind==="varsity"){let n=i.trim??"#f2efec";t.fillStyle=i.strip,t.fillRect(.38*512,0,.205*512,512),t.fillStyle=n;for(let s of[.09,.27,.45,.62,.79,.96])t.beginPath(),t.arc(.36*512,s*512,.015*512,0,Math.PI*2),t.fill();for(let[s,r]of[[.17,1],[.87,-1]])t.save(),t.translate(s*512,.72*512),t.rotate(r*6*Math.PI/180),t.fillRect(-.01*512,-.15*512,.02*512,.3*512),t.restore();Vh(t,512,n,0,.33),Vh(t,512,n,.64,1)}if(i.kind==="coat"){let n="rgba(0,0,0,0.28)",s="rgba(255,255,255,0.16)";t.fillStyle=s,t.beginPath(),t.moveTo(.5*512,.3*512),t.lineTo(.2*512,0),t.lineTo(.5*512,0),t.closePath(),t.fill(),t.beginPath(),t.moveTo(.5*512,.3*512),t.lineTo(.8*512,0),t.lineTo(.5*512,0),t.closePath(),t.fill(),t.strokeStyle=n,t.lineWidth=.014*512,t.beginPath(),t.moveTo(.2*512,0),t.lineTo(.5*512,.3*512),t.lineTo(.8*512,0),t.stroke(),t.beginPath(),t.moveTo(.5*512,.3*512),t.lineTo(.5*512,512),t.stroke(),t.fillStyle=i.trim;for(let r of[.4,.52,.76,.88])t.beginPath(),t.arc(.56*512,r*512,.024*512,0,Math.PI*2),t.fill();t.fillStyle=n,t.fillRect(0,.6*512,512,.085*512),t.fillStyle=i.trim,t.fillRect(.44*512,.59*512,.12*512,.105*512),t.fillStyle=i.color,t.fillRect(.465*512,.615*512,.07*512,.055*512),t.strokeStyle=n;for(let r of[.1,.68])t.strokeRect(r*512,.76*512,.22*512,.16*512);t.fillStyle=s;for(let r of[.1,.68])t.fillRect(r*512,.76*512,.22*512,.045*512)}}),hf=i=>ka("ts"+JSON.stringify(i),256,256,t=>{lf(t,256,i),i.kind==="varsity"&&Vh(t,256,i.trim??"#f2efec"),i.kind==="coat"&&(t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(0,.6*256,256,.085*256))}),uf=(i,t)=>{let e=i.sleeves??{color:i.torso.color};return ka("as"+JSON.stringify(e)+t,128,256,n=>{let s=e.length??1;n.fillStyle=t,n.fillRect(0,0,128,256),n.fillStyle=e.color,n.fillRect(0,0,128,256*s),e.cuff&&(n.fillStyle=e.cuff,n.fillRect(0,256*.87,128,256*.13),n.fillStyle=e.color,n.fillRect(0,256*.905,128,4),n.fillRect(0,256*.95,128,4))})},df=(i,t)=>ka("ls"+JSON.stringify(i.legs)+t,128,256,e=>{let n=i.legs.length??1;e.fillStyle=t,e.fillRect(0,0,128,256),e.fillStyle=i.legs.color,e.fillRect(0,0,128,256*n),e.fillStyle=i.legs.shoes??"#0c0a0e",e.fillRect(0,256*.9,128,256*.1)}),ff=(i,t,e)=>ka("hd"+i+cc(t,e),1024,512,n=>{let s=Gh[t];if(!s)throw new Error(`unknown expression "${t}". Known: ${Object.keys(Gh).join(", ")}`);n.fillStyle=i,n.fillRect(0,0,1024,512);for(let c=0;c<1024;c+=4){let u=Math.abs((c/1024-.5)*Math.PI*2),f=Math.min(1,Math.max(0,(u-.75)/1.3));n.fillStyle=`rgba(70,30,22,${(.3*f*f).toFixed(3)})`,n.fillRect(c,0,4,512)}let r=n.createLinearGradient(0,0,0,150);r.addColorStop(0,"rgba(60,25,18,0.34)"),r.addColorStop(1,"rgba(60,25,18,0)"),n.fillStyle=r,n.fillRect(0,0,1024,150);let a=n.createLinearGradient(0,430,0,512);a.addColorStop(0,"rgba(60,25,18,0)"),a.addColorStop(1,"rgba(60,25,18,0.36)"),n.fillStyle=a,n.fillRect(0,430,1024,82);let o=512,l=document.createElement("canvas");l.width=l.height=o,rf(l.getContext("2d"),o,s,e);for(let c=0;c<1024;c++){let u=(c/1024-.5)*Math.PI*2;if(Math.abs(u)>1.4)continue;let f=(.5+Math.sin(u)/2)*o;n.drawImage(l,f,0,1,o,c,0,1,512)}});var _x=[[0,0],[.36,0],[.52,.06],[.59,.18],[.6,.3],[.6,.92],[.57,1.06],[.48,1.16],[.32,1.2],[0,1.2]],Bs=null,vx=()=>{if(Bs)return Bs;Bs=new fa(_x.map(([e,n])=>new Et(e,n)),40,-Math.PI,Math.PI*2);let i=Bs.getAttribute("position"),t=Bs.getAttribute("uv");for(let e=0;e<t.count;e++)t.setY(e,i.getY(e)/1.2);return Bs.computeVertexNormals(),Bs},yx=new ri(1,2,1,3,.1),Mx=new ri(.985,2,1,3,.07),Sx=new ri(2,2,1,3,.1),bx=.85,Di=i=>new Ne({roughness:bx,metalness:0,...i}),_s=Math.PI/180,hc=class{constructor(t,e="neutralTalk"){this.def=t;let{skin:n,outfit:s}=t;this.root.add(this.lean);let r=M=>(M.castShadow=!0,M.receiveShadow=!0,M),a=Di({map:hf(s.torso)}),o=Di({color:s.torso.color}),l=r(new $t(Sx,[a,a,o,o,Di({map:cf(s.torso)}),a]));l.position.y=3,this.lean.add(l);let c=Di({map:uf(s,n)}),u=Di({color:s.sleeves?.color??s.torso.color}),f=Di({color:n}),d=Di({map:df(s,n)}),h=Di({color:s.legs.color}),p=Di({color:s.legs.shoes??"#0c0a0e"});for(let M of["L","R"]){let m=M==="L"?1:-1;this.shoulder[M].position.set(m*1,4,0),this.shoulder[M].rotation.order="ZXY";let g=r(new $t(yx,[c,c,u,f,c,c]));g.position.set(m*.5,-1,0),this.shoulder[M].add(g),this.lean.add(this.shoulder[M]),this.hip[M].position.set(m*.5,2,0);let _=r(new $t(Mx,[d,d,h,p,d,d]));_.position.y=-1,this.hip[M].add(_),this.lean.add(this.hip[M])}this.head.position.set(0,3.96,0),this.headMat=Di({roughness:.7}),this.head.add(r(new $t(vx(),this.headMat))),this.head.add(af(t.hair.style,t.hair.color)),this.lean.add(this.head),this.setExpression(e)}def;root=new Me;lean=new Me;head=new Me;shoulder={L:new Me,R:new Me};hip={L:new Me,R:new Me};headMat;expression="";showOnlyHead(){for(let t of this.lean.children)t.visible=t===this.head}setExpression(t,e){let n=cc(t,e);n!==this.expression&&(this.expression=n,this.headMat.map=ff(this.def.skin,t,e),this.headMat.needsUpdate=!0)}setPose(t){let e=n=>t[n]??0;for(let n of["L","R"]){let s=n==="L"?1:-1,r=e(`${n}.shoulderPitch`),a=e(`${n}.shoulderRoll`);this.shoulder[n].rotation.set(-r*_s,0,s*a*_s*(Math.cos(r*_s)>=0?1:-1)),this.hip[n].rotation.set(-e(`${n}.hipPitch`)*_s,0,0)}this.head.rotation.set(e("headPitch")*_s,e("headYaw")*_s,e("headRoll")*_s,"YXZ"),this.lean.rotation.x=e("torsoPitch")*_s,this.lean.position.y=e("rootY")}handAnchor(t){let e=new hn;return e.position.set((t==="L"?1:-1)*.5,-2,0),this.shoulder[t].add(e),e}};function Wh(i,t=9e3){let e=new qe({side:Sn,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Gt(i.top)},uHorizon:{value:new Gt(i.horizon)},uHaze:{value:new Gt(i.haze)},uCloudLight:{value:new Gt(i.cloudLight)},uCloudDark:{value:new Gt(i.cloudDark)},uGradientHeight:{value:i.gradientHeight},uHazeHeight:{value:i.hazeHeight},uCover:{value:i.cloudCover},uScale:{value:i.cloudScale},uSeed:{value:i.cloudSeed}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 mv = modelViewMatrix * vec4(position, 0.0);   // rotate only: the dome follows the camera
        gl_Position = projectionMatrix * vec4(mv.xyz, 1.0);
        gl_Position.z = gl_Position.w;                      // push to the far plane
      }`,fragmentShader:`
      varying vec3 vDir;
      uniform vec3 uTop, uHorizon, uHaze, uCloudLight, uCloudDark;
      uniform float uGradientHeight, uHazeHeight, uCover, uScale, uSeed;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float a = 0.5, s = 0.0;
        for (int i = 0; i < 6; i++) { s += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; }
        return s;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 col = mix(uHorizon, uTop, smoothstep(0.0, uGradientHeight, h));
        if (uCover > 0.0) {
          vec2 p = d.xz / (d.y + 0.12) * uScale + uSeed;
          float n = fbm(p);
          float edge = 1.0 - uCover;
          float c = smoothstep(edge - 0.12, edge + 0.18, n) * smoothstep(0.0, 0.05, d.y);
          float shade = smoothstep(0.2, 0.9, fbm(p * 2.3 + 5.0));
          col = mix(col, mix(uCloudDark, uCloudLight, shade), c);
        }
        col = mix(uHaze, col, smoothstep(0.0, uHazeHeight, h));
        gl_FragColor = vec4(col, 1.0);
      }`}),n=new $t(new ze(t,48,24),e);return n.frustumCulled=!1,n.renderOrder=-1e3,n}var uc=class{constructor(t){this.kind=t}kind;items=new Map;add(t,e){if(this.items.has(t))throw new Error(`${this.kind} "${t}" registered twice`);return this.items.set(t,e),e}get(t){let e=this.items.get(t);if(!e)throw new Error(`unknown ${this.kind} "${t}". Known: ${[...this.items.keys()].join(", ")}`);return e}has(t){return this.items.has(t)}ids(){return[...this.items.keys()]}};var vs=new uc("look");vs.add("DAY_COOL",{sky:{top:"#cfdef7",horizon:"#c2d2ec",gradientHeight:.35,haze:"#c2d2ec",hazeHeight:.02,cloudLight:"#ffffff",cloudDark:"#c0c8d8",cloudCover:0,cloudScale:1,cloudSeed:0},fog:{color:"#c0cae4",density:.0045},lights:{hemi:{sky:"#f1eef6",ground:"#9a959e",intensity:1.42},key:{color:"#ffffff",intensity:.86,from:[-.3,1,.8],shadow:!0}},post:{toneMapping:"none",exposure:1,bloom:{strength:.25,radius:.6,threshold:.9},grade:{saturation:1,contrast:1,lift:[0,0,0],gain:[1,1,1],gamma:1,vignette:0}}});vs.add("NIGHT_EMBER",{sky:{top:"#241312",horizon:"#6a372c",gradientHeight:.5,haze:"#70392c",hazeHeight:.03,cloudLight:"#6a372c",cloudDark:"#2a1614",cloudCover:.2,cloudScale:1,cloudSeed:3},fog:{color:"#5a2a1e",density:.004},lights:{hemi:{sky:"#8a5a50",ground:"#2a1410",intensity:1.1},key:{color:"#ffc49a",intensity:3.3,from:[-.35,.6,.8],shadow:!0}},post:{toneMapping:"none",exposure:1,bloom:{strength:.6,radius:.85,threshold:.9},ao:{radius:1.5,intensity:1},grade:{saturation:1.05,contrast:1,lift:[0,0,0],gain:[1.05,.97,.9],gamma:1,vignette:0}}});vs.add("DAY_SUN",{sky:{top:"#9a9db4",horizon:"#a7afc9",gradientHeight:.25,haze:"#d5dff1",hazeHeight:.035,cloudLight:"#c4c8d6",cloudDark:"#8c8fa6",cloudCover:.55,cloudScale:1.2,cloudSeed:3},fog:{color:"#c5cee0",density:8e-5},lights:{hemi:{sky:"#dfe6ff",ground:"#9a948c",intensity:.9},key:{color:"#fff4e6",intensity:3,from:[-.8,.75,.35],shadow:!0}},post:{toneMapping:"none",exposure:1,bloom:{strength:.15,radius:.6,threshold:.95},grade:{saturation:1,contrast:1,lift:[0,0,0],gain:[1,1,1],gamma:1,vignette:0}}});vs.add("RAIN_OVERCAST",{sky:{top:"#868fa0",horizon:"#9aa1b3",gradientHeight:.5,haze:"#9aa1b3",hazeHeight:.03,cloudLight:"#ffffff",cloudDark:"#9aa1b3",cloudCover:0,cloudScale:1,cloudSeed:2},fog:{color:"#8a93a4",density:.02},lights:{hemi:{sky:"#aab4c6",ground:"#70757f",intensity:1.6},key:{color:"#dfe6f2",intensity:.6,from:[.2,1,.5],shadow:!1}},post:{toneMapping:"none",exposure:1,bloom:{strength:.1,radius:.5,threshold:1},ao:{radius:1,intensity:.8},grade:{saturation:.85,contrast:.8,lift:[0,0,0],gain:[1,1,1],gamma:1,vignette:0}}});vs.add("FIRE_WARM",{sky:{top:"#e8a590",horizon:"#f2c8a8",gradientHeight:.5,haze:"#f2c8a8",hazeHeight:.03,cloudLight:"#ffffff",cloudDark:"#f2c8a8",cloudCover:.2,cloudScale:1,cloudSeed:2},fog:{color:"#c98a78",density:.004},lights:{hemi:{sky:"#e8a590",ground:"#5a2a26",intensity:.55},key:{color:"#ffd9b8",intensity:1.7,from:[.4,.77,.5],shadow:!0}},post:{toneMapping:"none",exposure:1,bloom:{strength:.45,radius:.7,threshold:.9},ao:{radius:1.5,intensity:1},grade:{saturation:1.15,contrast:1,lift:[0,0,0],gain:[1.12,1,.88],gamma:1,vignette:0}}});vs.add("PEACH_HIGHKEY",{sky:{top:"#f4c2a2",horizon:"#fdeedd",gradientHeight:.5,haze:"#fdeedd",hazeHeight:.03,cloudLight:"#ffffff",cloudDark:"#fbe2c5",cloudCover:.15,cloudScale:1,cloudSeed:2},fog:{color:"#f8dcc8",density:.003},lights:{hemi:{sky:"#fff2e6",ground:"#b89a8c",intensity:2.2},key:{color:"#ffe2c4",intensity:3,from:[-.6,.5,.5],shadow:!0}},post:{toneMapping:"none",exposure:1,bloom:{strength:.4,radius:.9,threshold:.92},ao:{radius:1.5,intensity:1},grade:{saturation:.92,contrast:1,lift:[0,0,0],gain:[1.04,1,.95],gamma:1,vignette:0}}});vs.add("DUSK_MAGENTA",{sky:{top:"#b784a3",horizon:"#cd91aa",gradientHeight:.5,haze:"#cd91aa",hazeHeight:.03,cloudLight:"#ffffff",cloudDark:"#cd91aa",cloudCover:.15,cloudScale:1,cloudSeed:2},fog:{color:"#b88aa2",density:.003},lights:{hemi:{sky:"#b98aa8",ground:"#3a1c22",intensity:.8},key:{color:"#ffb49a",intensity:1.2,from:[.6,.21,.6],shadow:!0}},post:{toneMapping:"none",exposure:1,bloom:{strength:.3,radius:.6,threshold:1},ao:{radius:1.5,intensity:1},grade:{saturation:1.1,contrast:1,lift:[0,0,0],gain:[1,.95,.98],gamma:1,vignette:0}}});vs.add("INTERIOR_NEUTRAL",{sky:{top:"#cfd9e6",horizon:"#e6ecf2",gradientHeight:.5,haze:"#e6ecf2",hazeHeight:.03,cloudLight:"#ffffff",cloudDark:"#e6ecf2",cloudCover:0,cloudScale:1,cloudSeed:2},fog:{color:"#d8d0c8",density:5e-4},lights:{hemi:{sky:"#cfc6bc",ground:"#6b5a4c",intensity:.9},key:{color:"#fff0dc",intensity:2.5,from:[-.8,.64,.25],shadow:!0}},post:{toneMapping:"none",exposure:1,bloom:{strength:.25,radius:.6,threshold:1},ao:{radius:1.2,intensity:1.2},grade:{saturation:1,contrast:1,lift:[0,0,0],gain:[1.05,1,.92],gamma:1,vignette:0}}});var pf=(i=3.2,t=.75)=>{let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d"),s=n.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,`rgba(0,0,0,${t})`),s.addColorStop(.55,`rgba(0,0,0,${t*.45})`),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,128,128);let r=new $t(new Pi(i,i*.62),new Ai({map:new _n(e),transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.02,r.renderOrder=1,r};var Ni={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},wx=new Ps(-1,1,1,-1,0,1),Xh=class extends Ve{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}},Ex=new Xh,Ui=class{constructor(t){this._mesh=new $t(Ex,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,wx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Dr=class extends Fn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Un.clone(t.uniforms),this.material=new qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ui(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ga=class extends Fn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},dc=class extends Fn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var fc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Et);this._width=n.width,this._height=n.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dr(Ni),this.copyPass.material.blending=vn,this.timer=new ya}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ga!==void 0&&(a instanceof Ga?n=!0:a instanceof dc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pc=class extends Fn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Gt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var mf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Nr=class i extends Fn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new Gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(r,a,{type:sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Qe(r,a,{type:sn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Qe(r,a,{type:sn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=mf;this.highPassUniforms=Un.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Un.clone(Ni.uniforms),this.blendMaterial=new qe({uniforms:this.copyUniforms,vertexShader:Ni.vertexShader,fragmentShader:Ni.fragmentShader,premultipliedAlpha:!0,blending:Sa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Gt,this._oldClearAlpha=1,this._basic=new Ai,this._fsQuad=new Ui(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Et(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new qe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Nr.BlurDirectionX=new Et(1,0);Nr.BlurDirectionY=new Et(0,1);var Va={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var mc=class extends Fn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Un.clone(Va.uniforms),this.material=new Mr({name:Va.name,uniforms:this.uniforms,vertexShader:Va.vertexShader,fragmentShader:Va.fragmentShader}),this._fsQuad=new Ui(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ae.getTransfer(this._outputColorSpace)===Oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ea?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ls?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ta?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ds?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ns?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Us?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Aa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wa={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Et},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new se},cameraProjectionMatrixInverse:{value:new se},cameraWorldMatrix:{value:new se},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new B(-1,-1,-1)},sceneBoxMax:{value:new B(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Xa={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},gc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function gf(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=Tx(t),n=e.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=e[a],l=2*Math.PI*o/n,c=new B(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new Ri(s,t,t);return r.wrapS=kn,r.wrapT=kn,r.needsUpdate=!0,r}function Tx(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=a++;r++,s--}return n}var qa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:qh(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Et},cameraProjectionMatrixInverse:{value:new se},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function qh(i,t,e){let n=Ax(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function Ax(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,a=Math.pow(s/(i-1),e);n.push(new B(Math.cos(r),Math.sin(r),a))}return n}var xc=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),c=Math.floor(e+o),u=(3-Math.sqrt(3))/6,f=(l+c)*u,d=l-f,h=c-f,p=t-d,M=e-h,m,g;p>M?(m=1,g=0):(m=0,g=1);let _=p-m+u,S=M-g+u,y=p-1+2*u,w=M-1+2*u,b=l&255,x=c&255,v=this.perm[b+this.perm[x]]%12,C=this.perm[b+m+this.perm[x+g]]%12,A=this.perm[b+1+this.perm[x+1]]%12,P=.5-p*p-M*M;P<0?n=0:(P*=P,n=P*P*this._dot(this.grad3[v],p,M));let L=.5-_*_-S*S;L<0?s=0:(L*=L,s=L*L*this._dot(this.grad3[C],_,S));let H=.5-y*y-w*w;return H<0?r=0:(H*=H,r=H*H*this._dot(this.grad3[A],y,w)),70*(n+s+r)}noise3d(t,e,n){let s,r,a,o,c=(t+e+n)*.3333333333333333,u=Math.floor(t+c),f=Math.floor(e+c),d=Math.floor(n+c),h=1/6,p=(u+f+d)*h,M=u-p,m=f-p,g=d-p,_=t-M,S=e-m,y=n-g,w,b,x,v,C,A;_>=S?S>=y?(w=1,b=0,x=0,v=1,C=1,A=0):_>=y?(w=1,b=0,x=0,v=1,C=0,A=1):(w=0,b=0,x=1,v=1,C=0,A=1):S<y?(w=0,b=0,x=1,v=0,C=1,A=1):_<y?(w=0,b=1,x=0,v=0,C=1,A=1):(w=0,b=1,x=0,v=1,C=1,A=0);let P=_-w+h,L=S-b+h,H=y-x+h,I=_-v+2*h,V=S-C+2*h,q=y-A+2*h,Y=_-1+3*h,et=S-1+3*h,W=y-1+3*h,Z=u&255,K=f&255,yt=d&255,Rt=this.perm[Z+this.perm[K+this.perm[yt]]]%12,tt=this.perm[Z+w+this.perm[K+b+this.perm[yt+x]]]%12,gt=this.perm[Z+v+this.perm[K+C+this.perm[yt+A]]]%12,xt=this.perm[Z+1+this.perm[K+1+this.perm[yt+1]]]%12,Nt=.6-_*_-S*S-y*y;Nt<0?s=0:(Nt*=Nt,s=Nt*Nt*this._dot3(this.grad3[Rt],_,S,y));let it=.6-P*P-L*L-H*H;it<0?r=0:(it*=it,r=it*it*this._dot3(this.grad3[tt],P,L,H));let It=.6-I*I-V*V-q*q;It<0?a=0:(It*=It,a=It*It*this._dot3(this.grad3[gt],I,V,q));let ne=.6-Y*Y-et*et-W*W;return ne<0?o=0:(ne*=ne,o=ne*ne*this._dot3(this.grad3[xt],Y,et,W)),32*(s+r+a+o)}noise4d(t,e,n,s){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,f,d,h,p,M=(t+e+n+s)*l,m=Math.floor(t+M),g=Math.floor(e+M),_=Math.floor(n+M),S=Math.floor(s+M),y=(m+g+_+S)*c,w=m-y,b=g-y,x=_-y,v=S-y,C=t-w,A=e-b,P=n-x,L=s-v,H=C>A?32:0,I=C>P?16:0,V=A>P?8:0,q=C>L?4:0,Y=A>L?2:0,et=P>L?1:0,W=H+I+V+q+Y+et,Z=a[W][0]>=3?1:0,K=a[W][1]>=3?1:0,yt=a[W][2]>=3?1:0,Rt=a[W][3]>=3?1:0,tt=a[W][0]>=2?1:0,gt=a[W][1]>=2?1:0,xt=a[W][2]>=2?1:0,Nt=a[W][3]>=2?1:0,it=a[W][0]>=1?1:0,It=a[W][1]>=1?1:0,ne=a[W][2]>=1?1:0,Q=a[W][3]>=1?1:0,dt=C-Z+c,Mt=A-K+c,Ct=P-yt+c,ie=L-Rt+c,Qt=C-tt+2*c,Ft=A-gt+2*c,Ut=P-xt+2*c,oe=L-Nt+2*c,te=C-it+3*c,re=A-It+3*c,ye=P-ne+3*c,ue=L-Q+3*c,G=C-1+4*c,We=A-1+4*c,be=P-1+4*c,ce=L-1+4*c,mt=m&255,ge=g&255,Ht=_&255,Vt=S&255,D=o[mt+o[ge+o[Ht+o[Vt]]]]%32,T=o[mt+Z+o[ge+K+o[Ht+yt+o[Vt+Rt]]]]%32,O=o[mt+tt+o[ge+gt+o[Ht+xt+o[Vt+Nt]]]]%32,ft=o[mt+it+o[ge+It+o[Ht+ne+o[Vt+Q]]]]%32,at=o[mt+1+o[ge+1+o[Ht+1+o[Vt+1]]]]%32,ht=.6-C*C-A*A-P*P-L*L;ht<0?u=0:(ht*=ht,u=ht*ht*this._dot4(r[D],C,A,P,L));let St=.6-dt*dt-Mt*Mt-Ct*Ct-ie*ie;St<0?f=0:(St*=St,f=St*St*this._dot4(r[T],dt,Mt,Ct,ie));let st=.6-Qt*Qt-Ft*Ft-Ut*Ut-oe*oe;st<0?d=0:(st*=st,d=st*st*this._dot4(r[O],Qt,Ft,Ut,oe));let rt=.6-te*te-re*re-ye*ye-ue*ue;rt<0?h=0:(rt*=rt,h=rt*rt*this._dot4(r[ft],te,re,ye,ue));let bt=.6-G*G-We*We-be*be-ce*ce;return bt<0?p=0:(bt*=bt,p=bt*bt*this._dot4(r[at],G,We,be,ce)),27*(u+f+d+h+p)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var Ya=class i extends Fn{constructor(t,e,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=gf(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Qe(this.width,this.height,{type:sn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new qe({defines:Object.assign({},Wa.defines),uniforms:Un.clone(Wa.uniforms),vertexShader:Wa.vertexShader,fragmentShader:Wa.fragmentShader,blending:vn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ma,this.normalMaterial.blending=vn,this.pdMaterial=new qe({defines:Object.assign({},qa.defines),uniforms:Un.clone(qa.uniforms),vertexShader:qa.vertexShader,fragmentShader:qa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new qe({defines:Object.assign({},Xa.defines),uniforms:Un.clone(Xa.uniforms),vertexShader:Xa.vertexShader,fragmentShader:Xa.fragmentShader,blending:vn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new qe({uniforms:Un.clone(Ni.uniforms),vertexShader:Ni.vertexShader,fragmentShader:Ni.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:wa,blendDst:Is,blendEquation:ii,blendSrcAlpha:ba,blendDstAlpha:Is,blendEquationAlpha:ii}),this.blendMaterial=new qe({uniforms:Un.clone(gc.uniforms),vertexShader:gc.vertexShader,fragmentShader:gc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ml,blendSrc:wa,blendDst:Is,blendEquation:ii,blendSrcAlpha:ba,blendDstAlpha:Is,blendEquationAlpha:ii}),this._fsQuad=new Ui(null),this._originalClearColor=new Gt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new fi;s.format=xi,s.type=Ki,this.normalRenderTarget=new Qe(this.width,this.height,{minFilter:rn,magFilter:rn,type:sn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=qh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=vn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=vn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=vn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=vn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=vn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new xc,n=t*t*4,s=new Uint8Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a,c=o;s[(a*t+o)*4]=(e.noise(l,c)*.5+.5)*255,s[(a*t+o)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(a*t+o)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(a*t+o)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new Ri(s,t,t,Gn,An);return r.wrapS=kn,r.wrapT=kn,r.needsUpdate=!0,r}};Ya.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Rx={none:Zn,aces:Ds,agx:Ns,neutral:Us,reinhard:Ls},Cx={uniforms:{tDiffuse:{value:null},uSaturation:{value:1},uContrast:{value:1},uLift:{value:new B},uGain:{value:new B(1,1,1)},uGamma:{value:1},uVignette:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uSaturation, uContrast, uGamma, uVignette;
    uniform vec3 uLift, uGain;
    varying vec2 vUv;
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      c = c * uGain + uLift * (1.0 - c);
      c = pow(max(c, 0.0), vec3(1.0 / uGamma));
      c = (c - 0.5) * uContrast + 0.5;
      float y = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(y), c, uSaturation);
      vec2 d = vUv - 0.5;
      c *= 1.0 - uVignette * dot(d, d) * 2.0;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`};function Yh(i,t){i.setPixelRatio(1),i.outputColorSpace=ke,i.toneMapping=Rx[t.toneMapping]??Zn,i.toneMappingExposure=t.exposure,i.shadowMap.enabled=!0,i.shadowMap.type=Tr}function xf(i,t,e,n,s,r){Yh(i,r);let a=new Qe(n,s,{type:sn,samples:4}),o=new fc(i,a);if(o.setPixelRatio(1),o.setSize(n,s),o.addPass(new pc(t,e)),r.ao&&r.ao.intensity>0){let c=Math.random,u=49734321;Math.random=()=>{u=u+1831565813|0;let p=Math.imul(u^u>>>15,1|u);return p=p+Math.imul(p^p>>>7,61|p)^p,((p^p>>>14)>>>0)/4294967296};let f=new Ya(t,e,n,s);Math.random=c;let d=[],h=f;h._overrideVisibility=()=>{t.traverse(p=>{let M=p.material,m=M?Array.isArray(M)?M:[M]:[];(p.isSprite||p.isPoints||p.isLine||m.some(_=>_.transparent||!_.depthWrite))&&p.visible&&(p.visible=!1,d.push(p))})},h._restoreVisibility=()=>{d.forEach(p=>p.visible=!0),d.length=0},f.updateGtaoMaterial({radius:r.ao.radius,distanceExponent:1,thickness:1,scale:1,samples:16}),f.blendIntensity=r.ao.intensity,o.addPass(f)}r.bloom.strength>0&&o.addPass(new Nr(new Et(n,s),r.bloom.strength,r.bloom.radius,r.bloom.threshold)),o.addPass(new mc);let l=new Dr(Cx);return l.uniforms.uSaturation.value=r.grade.saturation,l.uniforms.uContrast.value=r.grade.contrast,l.uniforms.uLift.value.set(...r.grade.lift),l.uniforms.uGain.value.set(...r.grade.gain),l.uniforms.uGamma.value=r.grade.gamma,l.uniforms.uVignette.value=r.grade.vignette,o.addPass(l),o}var ji=i=>{let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},me=(i,t=0)=>{let e=(i|0)^t*2654435769;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),((e^e>>>16)>>>0)/4294967296};var Pe=(i,t,e)=>new B(i,t,e),On=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),gn=(i,t,e)=>{let n=On(.5+.5*(t-i)/e);return t+(i-t)*n-e*n*(1-n)},Za=(i,t,e)=>-gn(-i,-t,e),Vn=(i,t,e,n,s)=>{let r=(i-n[0])/s[0],a=(t-n[1])/s[1],o=(e-n[2])/s[2],l=Math.hypot(r,a,o),c=Math.hypot(r/s[0],a/s[1],o/s[2]);return c<1e-6?-Math.min(...s):l*(l-1)/c},Fi=(i,t,e,n,s,r,a)=>{let o=s[0]-n[0],l=s[1]-n[1],c=s[2]-n[2],u=i-n[0],f=t-n[1],d=e-n[2],h=On((u*o+f*l+d*c)/(o*o+l*l+c*c));return Math.hypot(u-o*h,f-l*h,d-c*h)-(r+(a-r)*h)},ys=(i,t,e)=>{let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Fr=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(u,f,d)=>u+(f-u)*d;return c(c(c(ys(n,s,r),ys(n+1,s,r),a),c(ys(n,s+1,r),ys(n+1,s+1,r),a),o),c(c(ys(n,s,r+1),ys(n+1,s,r+1),a),c(ys(n,s+1,r+1),ys(n+1,s+1,r+1),a),o),l)};function yf(i,t,e,n){let s=[0,1,2].map(_=>Math.ceil((e[_]-t[_])/n)+1),[r,a,o]=s,l=new Float32Array(r*a*o);for(let _=0,S=0;_<o;_++)for(let y=0;y<a;y++)for(let w=0;w<r;w++)l[S++]=i(t[0]+w*n,t[1]+y*n,t[2]+_*n);let c=new Int32Array(r*a*o).fill(-1),u=[],f=[],d=(_,S,y)=>_+r*(S+a*y);for(let _=0;_<o-1;_++)for(let S=0;S<a-1;S++)for(let y=0;y<r-1;y++){let w=0,b=0,x=0,v=0,C=(A,P,L)=>l[d(y+A,S+P,_+L)];for(let[A,P]of Px){let L=C(...A),H=C(...P);if(L<0!=H<0){let I=L/(L-H);b+=A[0]+(P[0]-A[0])*I,x+=A[1]+(P[1]-A[1])*I,v+=A[2]+(P[2]-A[2])*I,w++}}w&&(c[d(y,S,_)]=u.length/3,u.push(t[0]+(y+b/w)*n,t[1]+(S+x/w)*n,t[2]+(_+v/w)*n))}for(let _=1;_<o-1;_++)for(let S=1;S<a-1;S++)for(let y=1;y<r-1;y++){let w=l[d(y,S,_)],b=(x,v,C,A,P)=>{w<0!=x<0&&(w<0?f.push(v,C,A,v,A,P):f.push(v,A,C,v,P,A))};b(l[d(y+1,S,_)],c[d(y,S-1,_-1)],c[d(y,S,_-1)],c[d(y,S,_)],c[d(y,S-1,_)]),b(l[d(y,S+1,_)],c[d(y-1,S,_-1)],c[d(y-1,S,_)],c[d(y,S,_)],c[d(y,S,_-1)]),b(l[d(y,S,_+1)],c[d(y-1,S-1,_)],c[d(y,S-1,_)],c[d(y,S,_)],c[d(y-1,S,_)])}let h=new Ve,p=new Float32Array(u),M=new Float32Array(p.length),m=n*.6;for(let _=0;_<p.length;_+=3){let[S,y,w]=[p[_],p[_+1],p[_+2]],b=i(S+m,y,w)-i(S-m,y,w),x=i(S,y+m,w)-i(S,y-m,w),v=i(S,y,w+m)-i(S,y,w-m),C=Math.hypot(b,x,v)||1;M[_]=b/C,M[_+1]=x/C,M[_+2]=v/C}let g=new Float32Array(p.length);for(let _=0;_<p.length;_+=3){let S=0;for(let w of[1,2.4])S+=On(i(p[_]+M[_]*w,p[_+1]+M[_+1]*w,p[_+2]+M[_+2]*w)/w);let y=.34+.66*Math.pow(S/2,1.3);g[_]=y,g[_+1]=y*(.93+.07*y),g[_+2]=y*(.9+.1*y)}return h.setAttribute("position",new tn(p,3)),h.setAttribute("normal",new tn(M,3)),h.setAttribute("color",new tn(g,3)),h.setIndex(f),h}var _f=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],Px=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]].map(([i,t])=>[_f[i],_f[t]]),Kn=(i,t=.35,e=.45,n="0.55,0.42,0.30")=>{let s=new Ne(i);return s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
   varying vec3 vO;float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
   float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
   {float a=n3(vO*${e.toFixed(3)}),b=n3(vO*${(e*2.7).toFixed(3)}),c=n3(vO*${(e*.35).toFixed(3)});float m=a*.5+b*.28+c*.22;diffuseColor.rgb*=mix(1.-${t.toFixed(3)},1.+${(t*.55).toFixed(3)},m);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(${n})*1.6,smoothstep(.55,.85,c)*.6);}`)},s.customProgramCacheKey=()=>"mot"+t+e+n,s},Mf=()=>Kn({color:"#a9a892",roughness:.78,vertexColors:!0},.34,.5,"0.52,0.60,0.44");function Ix(i,t,e){let n=Math.abs(i),s=Vn(i,t,e,[0,6,-.5],[8.6,10.5,9.4]);s=gn(s,Vn(i,t,e,[0,-5.5,2.4],[6.3,9,6.3]),4),s=gn(s,Vn(i,t,e,[0,-13,5.2],[3.2,2.8,3]),3),s=gn(s,Vn(n,t,e,[5.6,-1.6,5.6],[2.7,2,2.8]),2.2),s=gn(s,Fi(n,t,e,[0,6.2,8.6],[6.6,4.8,6.2],1.5,1.7),1.8),s=Za(s,-Vn(n,t,e,[3.9,2.3,9.3],[3.2,2.9,3.6]),1.1),s=gn(s,Fi(n,t,e,[1.9,-.9,8.6],[6,.1,6.9],.55,.5),.9),s=gn(s,Fi(i,t,e,[0,5,8.6],[0,-2.2,13.4],1.25,2),1.5),s=gn(s,Vn(i,t,e,[0,-3.1,13.9],[2.5,2.3,2.5]),1.2),s=gn(s,Vn(n,t,e,[2,-3.3,12.2],[1.3,1.2,1.5]),.8),s=Za(s,-Vn(n,t,e,[1.5,-4.7,12.9],[.6,.9,.9]),.4);let r=Vn(n,t,e,[9.6,1,-1.4],[1.5,5.2,3.3]);r=Za(r,-Vn(n,t,e,[10.9,1,-.6],[1.1,3.7,2.1]),.7),s=gn(s,r,1.2);let a=-7.9+.035*i*i;s=gn(s,Fi(n,t,e,[0,-6.6,8.8],[4.6,-5.9,6.9],.7,.35),.9),s=gn(s,Fi(n,t,e,[0,-9.3,8.6],[4.4,-8.3,6.9],.8,.35),.9),s=Za(s,-Vn(i,t,e,[0,a,8.4],[5.1,.62,4.2]),.35),s=gn(s,Fi(i,t,e,[0,-7,-3],[0,-24,-7],4.3,4.8),3);let o=Math.sin(t*2.1+Math.sin(i*.5)*1.2)*.16*On((t-7)/3)*On((e-2)/4);return s+=o+(Fr(i*.33+9,t*.33,e*.33)-.5)*.75+(Fr(i*.95,t*.95+4,e*.95)-.5)*.28,s}function Lx(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.fillStyle="#e6dcb8",t.fillRect(0,0,1024,512);let e=(r=>()=>(r=r*16807%2147483647)/2147483647)(77);for(let r=0;r<70;r++){let a=e()*6.283,o=256+Math.cos(a)*175,l=256+Math.sin(a)*175;t.strokeStyle=`rgba(150,50,30,${.15+e()*.3})`,t.lineWidth=1+e()*1.6,t.beginPath(),t.moveTo(o,l);for(let c=0;c<5;c++)o-=Math.cos(a+(e()-.5)*1.6)*15,l-=Math.sin(a+(e()-.5)*1.6)*15,t.lineTo(o,l);t.stroke()}let n=t.createRadialGradient(256,256,14,256,256,72);n.addColorStop(0,"#3a1c06"),n.addColorStop(.45,"#c9761a"),n.addColorStop(.8,"#8a4a10"),n.addColorStop(1,"#2c1606"),t.fillStyle=n,t.beginPath(),t.arc(256,256,72,0,7),t.fill();for(let r=0;r<60;r++){let a=r/60*6.283;t.strokeStyle=r%2?"rgba(255,200,90,.35)":"rgba(40,15,0,.35)",t.lineWidth=2,t.beginPath(),t.moveTo(256+Math.cos(a)*32,256+Math.sin(a)*32),t.lineTo(256+Math.cos(a)*68,256+Math.sin(a)*68),t.stroke()}t.fillStyle="#050302",t.beginPath(),t.arc(256,256,31,0,7),t.fill();let s=new _n(i);return s.colorSpace=ke,s.anisotropy=8,s}function Zh(i,t,e,n=14){let s=new $t(new hs(new Ci(i),n,t,5),e);return s.castShadow=!0,s}var Hs=[];for(let[i,[t,e,n]]of[[-4.1,-10.6,.84],[-1.45,-11.5,1],[1.35,-11.6,1.06],[4.1,-10.8,.95]].entries()){let s=[t,e,0],r=[5.4*n,4.3*n,3.4*n],a=t*.03,o=s,l=[s];for(let c of r)o=[o[0]+a*c,o[1]-c,o[2]],l.push(o);Hs.push({J:l,r:[1.35,1.18,1,.72],i})}Hs.push({J:[[3.6,-3.6,.9],[7.4,-6.6,2.2],[9.9,-10.2,3],[11.1,-13.6,3.4]],r:[1.9,1.5,1.25,.85],i:4});function Dx(i,t,e){let n=Math.abs(i+0)-3.4,s=Math.abs(t+6.3)-3.6,r=Math.abs(e)-.25,a=Math.hypot(Math.max(n,0),Math.max(s,0),Math.max(r,0))+Math.min(Math.max(n,s,r),0)-1.75;a=gn(a,Fi(i,t,e,[0,-3,0],[0,5,0],2.5,2.3),2.2),a=gn(a,Vn(i,t,e,[3.6,-4.6,1.3],[2,3,1.5]),1),a=Za(a,-Vn(i,t,e,[-.3,-6.6,3.2],[2.4,3,1.5]),1.2);for(let{J:l,r:c,i:u}of Hs){let f=1e9;for(let d=0;d<3;d++)f=gn(f,Fi(i,t,e,l[d],l[d+1],c[d]*(d?.98:1),c[d+1]*.94),.25);for(let d=1;d<3;d++)f=gn(f,Vn(i,t,e,[l[d][0],l[d][1],l[d][2]-.18],[c[d]*1.1,c[d]*.95,c[d]*1.08]),.4);a=gn(a,f,u==4?1.3:.4)}for(let l=0;l<4;l++){let c=Hs[l].J[0];a=gn(a,Fi(i,t,e,[c[0]*.6,-3,-1.5],[c[0],c[1]+1,-1.25],.3,.5),.7)}let o=Math.sin(t*3.4+Math.sin(i*1.3)*.8)*.05*On((-t-10)/3);return a+o+(Fr(i*.6,t*.6+3,e*.6)-.5)*.4+(Fr(i*1.5+5,t*1.1,e*1.5)-.5)*.2}var Ur=null;function _c(i){if(!Ur){Ur=yf(Dx,[-9,-29,-5],[14,7.5,8],.36);let a=Ur.attributes.position,o=a.count,l=new Uint16Array(o*4),c=new Float32Array(o*4),u=[[0,[0,5,0],[0,-7.5,0],3.4]];Hs.forEach((f,d)=>{for(let h=0;h<3;h++)u.push([1+d*3+h,f.J[h],f.J[h+1],f.r[h]])});for(let f=0;f<o;f++){let d=a.getX(f),h=a.getY(f),p=a.getZ(f),M=u.map(([S,y,w,b])=>[S,Math.max(0,Fi(d,h,p,y,w,b,b*.9))]),m=M.slice().sort((S,y)=>S[1]-y[1])[0][0],g=m?Math.floor((m-1)/3):-1;M=M.map(([S,y])=>[S,S==0||g<0||Math.floor((S-1)/3)==g?Math.exp(-y*3.4):0]).sort((S,y)=>y[1]-S[1]).slice(0,4);let _=M.reduce((S,y)=>S+y[1],0);M.forEach(([S,y],w)=>{l[f*4+w]=S,c[f*4+w]=y/_})}Ur.setAttribute("skinIndex",new as(l,4)),Ur.setAttribute("skinWeight",new ae(c,4))}let t=new Ji,e=[t];Hs.forEach(a=>{let o=t,l=[0,0,0];for(let c=0;c<3;c++){let u=new Ji;u.position.set(a.J[c][0]-l[0],a.J[c][1]-l[1],a.J[c][2]-l[2]),l=a.J[c],o.add(u),e.push(u),o=u}});let n=Kn({color:"#4a4232",roughness:.5},.3,1.5);Hs.forEach((a,o)=>{let l=e[1+o*3+2],c=a.J[2],u=a.J[3],f=new $t(new ze(1,14,10),n);f.scale.set(.68,1.5,.3),f.position.set((u[0]-c[0])*.95,(u[1]-c[1])*.95,(u[2]-c[2])*.95-(o==4?.5:.72)),o==4&&(f.rotation.z=.35),f.castShadow=!0,l.add(f)});let s=new xr(Ur,Mf());s.add(t),s.bind(new _r(e)),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1;let r=new Me;return r.add(s),i&&(s.scale.x=-1),r.curl=(a,o=0,l=a)=>{for(let c=0;c<4;c++){let u=1+.06*Math.sin(c*2.3);e[1+c*3].rotation.set(-a*.95*u,0,(c-1.5)*o*.14),e[2+c*3].rotation.x=-a*1.15*u,e[3+c*3].rotation.x=-a*.8*u}e[13].rotation.set(-l*.35,-l*.75,-l*.2),e[14].rotation.set(-l*.35,-l*.3,-l*.25),e[15].rotation.set(-l*.3,0,-l*.2)},r.curl(0),r}var zs=class{constructor(t,e,n,s){this.R=t,this.S=e,this.rad=s;let r=new Ve,a=t*(e+1);this.p=new Float32Array(a*3),r.setAttribute("position",new tn(this.p,3));let o=new Float32Array(a*3),l=new Float32Array(a*3),c=[];for(let u=0;u<t;u++)for(let f=0;f<=e;f++){let d=u*(e+1)+f,h=u/(t-1),p=f/e*6.28318,M=s(h,p),m=s(h,p+.12),g=On(.78+(M-s(h,p+.5))*.05+.22*Math.sin(h*9+p*3),.5,1.1);o[d*3]=o[d*3+1]=o[d*3+2]=g,u<t-1&&f<e&&c.push(d,d+1,d+e+1,d+1,d+e+2,d+e+1)}r.setAttribute("color",new tn(o,3)),r.setIndex(c),this.g=r,this.m=new $t(r,n),this.m.castShadow=this.m.receiveShadow=!0,this.m.frustumCulled=!1}set(t,e,n=1){let s=Pe(),r=Pe(),a=Pe(),o=Pe(),l=0;for(let u=0;u<this.R;u++){let f=u/(this.R-1);t(f,s,r),a.crossVectors(r,e).normalize(),o.crossVectors(a,r).normalize();for(let d=0;d<=this.S;d++){let h=d/this.S*6.28318,p=this.rad(f,h),M=Math.cos(h)*p,m=Math.sin(h)*p*n;this.p[l++]=s.x+a.x*M+o.x*m,this.p[l++]=s.y+a.y*M+o.y*m,this.p[l++]=s.z+a.z*M+o.z*m}}this.g.attributes.position.needsUpdate=!0,this.g.computeVertexNormals();let c=this.g.attributes.normal;for(let u=0;u<this.R;u++){let f=u*(this.S+1),d=f+this.S,h=c.getX(f)+c.getX(d),p=c.getY(f)+c.getY(d),M=c.getZ(f)+c.getZ(d),m=Math.hypot(h,p,M)||1;c.setXYZ(f,h/m,p/m,M/m),c.setXYZ(d,h/m,p/m,M/m)}}},vf=new se,Nx=new B(0,1,0),vc=class{constructor(){let t=this.root=new Me;this.hip=Pe(0,74,-86);let e=Kn({color:"#6a4436",roughness:.95,vertexColors:!0,side:fn},.5,.28,"0.40,0.44,0.40"),n=Kn({color:"#4b4a44",roughness:.95,vertexColors:!0},.45,.3),s=Mf();this.coat=new zs(64,72,e,(b,x)=>{let v=b<.45?17.5-5*b/.45:b<.86?12.5+5.6*Math.sin((b-.45)/.41*1.6):18.1*(1-Math.pow((b-.86)/.14,2)*.7),C=Math.sin(x*9+Math.sin(b*5)*.8)*1.25*Math.pow(1-b,1.1)+Math.sin(x*17+b*6)*.35*(1-b);return v+C+(b<.02?-.6:0)});let r=(b,x)=>{let v=b<.86,C=Math.min(1,.3+b*9);return v?C*(6.3-1.3*b+Math.sin(b*46+Math.sin(x*2)*1.2)*.32*(.4+b)+Math.sin(x*3+b*7)*.25+(b>.8?.9*(b-.8)/.06:0)):Math.max(2.35,6-(b-.86)/.01*3.4)};this.arm=[new zs(76,22,e,r),new zs(76,22,e,r)];let a=(b,x)=>8.2-2.6*b+Math.sin(b*40+x)*.3+Math.sin(x*4+b*9)*.3;this.leg=[new zs(30,18,n,a),new zs(30,18,n,a)],t.add(this.coat.m,this.arm[0].m,this.arm[1].m,this.leg[0].m,this.leg[1].m);for(let b of[-1,1]){let x=new $t(new ze(1,24,16),Kn({color:"#3a2a22",roughness:.8},.4,2));x.scale.set(8.5,5.5,15),x.position.set(b*11,2.5,-80),x.castShadow=!0,t.add(x)}this.hand=[_c(!1),_c(!0)],t.add(...this.hand),this.patch=[];let o=["#8a6a3a","#5d6a52","#7c3d33","#46566a","#9a8354"].map(b=>Kn({color:b,roughness:.95},.45,.5));for(let b=0;b<13;b++){let x=new $t(new Ue(5.4,6,.9,3,3,1),o[b%5]);x.castShadow=!0,x.receiveShadow=!0,this.patch.push({m:x,u:.12+.066*(b%13)*.95,a:1.5708+(b*.618%1-.5)*2.1}),t.add(x)}let l=this.head=new Me;l.rotation.order="YXZ",t.add(l);let c=yf(Ix,[-13,-22,-12],[13,19,18],.42),u=c.attributes.position,f=u.count,d=new Uint16Array(f*4),h=new Float32Array(f*4);for(let b=0;b<f;b++){let x=u.getX(b),v=u.getY(b),C=u.getZ(b),A=-7.9+.035*x*x,P=v<A?On((C+2)/5)*On((v+22)/5):0;P*=On((7.2-Math.abs(x))/2)*.5+.5*(P>0?1:0),v>=A?P=0:P*=1-Math.exp(-(A-v)*3)*(Math.abs(x)>4.6?On((Math.abs(x)-4.6)/1.4):0),d[b*4]=0,d[b*4+1]=1,h[b*4]=1-P,h[b*4+1]=P}c.setAttribute("skinIndex",new as(d,4)),c.setAttribute("skinWeight",new ae(h,4));let p=new Ji,M=this.jaw=new Ji;M.position.set(0,-4,-1),p.add(M);let m=new xr(c,s);m.add(p),m.bind(new _r([p,M])),m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,l.add(m);let g=new $t(new ze(1,20,14),new Ne({color:"#1a0806",roughness:1}));g.scale.set(4.4,2.6,3.2),g.position.set(0,-8,4.6),l.add(g);let _=Kn({color:"#c9b27a",roughness:.5},.35,1.2);for(let b=0;b<7;b++){let x=(b-3)*1.25,v=new $t(new cs(.48,.9+b*37%5*.12,4,8),_);if(v.position.set(x,-7.35+.03*x*x,7.7-Math.abs(x)*.28),v.rotation.z=(b*53%7-3)*.05,l.add(v),b%2==0){let C=v.clone();C.position.set(x+.5,-8.2+4,8.3-Math.abs(x)*.28),M.add(C)}}let S=new pa({map:Lx(),roughness:.16,clearcoat:1,clearcoatRoughness:.08,emissive:"#ffb040",emissiveIntensity:0});this.eyeM=S,this.eye=[],this.lid=[],this.brow=[];let y=Kn({color:"#4d4535",roughness:1},.4,1.6);for(let b of[-1,1]){let x=new $t(new ze(2.75,40,26),S);x.rotation.order="YXZ";let v=new Me;v.position.set(b*3.9,2.25,7.1),v.add(x),l.add(v),this.eye.push(x);let C=[];for(let P of[1,-1]){let L=new $t(new ze(2.98,32,16,0,6.2832,0,1.5708),s);if(!L.geometry.attributes.color){let I=new Float32Array(L.geometry.attributes.position.count*3).fill(.72);L.geometry.setAttribute("color",new tn(I,3))}L.castShadow=!0,P<0&&(L.rotation.z=Math.PI);let H=new Me;H.add(L),v.add(H),C.push(H)}this.lid.push(C);let A=new Me;A.position.set(b*3.9,6.6,10.1);for(let P=0;P<16;P++){let L=P/15-.5,H=Zh([Pe(b*L*6.4,0,-Math.abs(L)*1.6),Pe(b*(L*6.4+.5),.5+.35*Math.sin(P*3),.7),Pe(b*(L*6.4+1.3),.25-.6*(P*7%3)/3,1)],.26,y,6);A.add(H)}l.add(A),this.brow.push(A)}this.hair=[];let w=["#8a7a58","#6f6247","#a3926a","#7d4a38"].map(b=>Kn({color:b,roughness:1},.35,1.3));for(let b=0;b<64;b++){let x=b/64*4.5+.95+Math.PI/2-0,v=Math.cos(x-Math.PI/2)*8.9,C=-Math.sin(x-Math.PI/2+0)*9.2,A=b/64*Math.PI*1.35-Math.PI*.175,P=Math.cos(A)*9,L=-Math.sin(A)*9.4-.5,H=13+b*29%17,I=Zh([Pe(P*.35,16,L*.35),Pe(P*.86,11.5,L*.86),Pe(P*1.07,4,L*1.07),Pe(P*1.12+Math.sin(b*2.1)*.9,4-H*.5,L*1.1+Math.cos(b*1.7)),Pe(P*1.05+Math.sin(b*1.3)*1.6,4-H,L*1.08+Math.cos(b*2.7)*1.3)],.34+.16*(b*13%5)/4,w[b%4],16);l.add(I),this.hair.push(I)}for(let b=0;b<16;b++){let x=(b-7.5)*.36,v=Zh([Pe(x,-14.2,6.2+Math.cos(x)),Pe(x*1.3,-17,7.2),Pe(x*1.5+Math.sin(b*2)*.5,-20-b*7%5,6.6)],.22,w[b%3],8);v.position.y=.6,v.position.z=-1,this.jaw.add(v),v.position.sub(Pe(0,-4,-1))}this._a=Pe(),this._b=Pe()}spine(t,e,n,s,r){let o=e*t,l=Math.abs(e)<.001?0:(1-Math.cos(o))/e,c=Math.abs(e)<.001?t:Math.sin(o)/e,u=l*56,f=c*56,d=Math.cos(n*t),h=Math.sin(n*t);return s.set(this.hip.x+u*h+this.sway*t,this.hip.y+f,this.hip.z+u*d),r&&r.set(Math.sin(o)*h,Math.cos(o),Math.sin(o)*d).normalize(),s}pose(t){this.sway=t.sway||0;let e=Pe(0,0,1),n=Pe(),s=Pe();this.coat.set((h,p,M)=>{if(h<.45){let m=h/.45;if(this.spine(0,t.bend,t.yaw,p,M),p.y-=40*(1-m),p.z-=1.5*(1-m),M.set(0,1,0),m>.8){let g=Pe(0,1,0)}}else this.spine((h-.45)/.55,t.bend,t.yaw,p,M)},Pe(0,1e-4,1),.78);for(let{m:h,u:p,a:M}of this.patch){let m=Math.round(p*(this.coat.R-1)),g=Math.round((M/6.28318%1+1)%1*this.coat.S),_=m*(this.coat.S+1)+g,S=this.coat.p,y=this.coat.g.attributes.normal;h.position.set(S[_*3],S[_*3+1],S[_*3+2]),this._a.set(y.getX(_),y.getY(_),y.getZ(_)),this._b.copy(h.position).add(this._a),vf.lookAt(this._b,h.position,Nx),h.quaternion.setFromRotationMatrix(vf)}let r=Pe(),a=Pe();this.spine(.93,t.bend,t.yaw,r,a);let o=Pe(Math.cos(t.yaw),0,-Math.sin(t.yaw));for(let h of[0,1]){let p=h?1:-1,M=t.hands[h],m=r.clone().addScaledVector(o,p*15.5).addScaledVector(a,-5),g=this.hand[h];g.position.copy(M.p),g.rotation.set(M.e[0],M.e[1]*1,M.e[2],"YXZ"),g.curl(M.c,M.sp||0,M.th??M.c),g.updateMatrix();let _=Pe(0,1,0).applyQuaternion(g.quaternion),S=M.p.clone().addScaledVector(_,2.5),y=S.clone().sub(m),w=y.length(),b=60,x=60,v=Math.min(w,b+x-1),C=(b*b-x*x+v*v)/(2*v),A=Math.sqrt(Math.max(0,b*b-C*C));y.normalize();let P=Pe(p*1.1,-.35,-.75).addScaledVector(y,-Pe(p*1.1,-.35,-.75).dot(y)).normalize(),L=m.clone().addScaledVector(y,w*C/v).addScaledVector(P,A),H=S.clone().addScaledVector(_,15).lerp(L,.28),I=new Ci([m.clone().addScaledVector(o,-p*5).addScaledVector(a,1),m.clone().lerp(L,.12),m.clone().lerp(L,.55),L,H,S],!1,"centripetal"),V=76,q=I.getSpacedPoints(V-1);this.arm[h].set((K,yt,Rt)=>{let tt=Math.round(K*(V-1));yt.copy(q[tt]),Rt.copy(q[Math.min(V-1,tt+1)]).sub(q[Math.max(0,tt-1)]).normalize()},Pe(.31*p,.12,.94).normalize());let Y=Pe(p*8.5,this.hip.y-4,this.hip.z),et=Pe(p*10.5,38,this.hip.z+6+(t.knee||0)),W=Pe(p*11,2,-86),Z=new Ci([Y,et,W]);this.leg[h].set((K,yt,Rt)=>{Z.getPoint(K,yt),Z.getTangent(K,Rt)},Pe(0,0,1))}this.spine(1,t.bend,t.yaw,n,s);let l=this.head;l.position.copy(n).addScaledVector(s,15).add(Pe(Math.sin(t.yaw)*7,2,Math.cos(t.yaw)*7));let c=t.look.clone().sub(l.position),u=Math.atan2(c.x,c.z),f=-Math.atan2(c.y,Math.hypot(c.x,c.z));l.rotation.set(On(f*.8,-.9,1.05),On(u*.85,-1.1,1.1),t.roll||0),l.updateMatrix();for(let h=0;h<2;h++){let p=(t.eye?.[0]||0)+On(u*.25,-.4,.4),M=(t.eye?.[1]||0)+On(f*.25,-.3,.4);this.eye[h].rotation.set(M,p,0);let[m,g]=this.lid[h],_=h?1:-1;m.rotation.set(-1.02+t.lid*1.25+M*.35,0,-_*t.brow*.18),g.rotation.set(1.02-t.lid*.45+M*.2,0,0);let S=this.brow[h];S.rotation.z=-_*t.brow*.55,S.position.y=6.7+(t.browY||0)-t.lid*.5}this.jaw.rotation.x=t.jaw;let d=t.t||0;this.hair.forEach((h,p)=>{h.rotation.z=Math.sin(d*.9+p*.5)*.018,h.rotation.x=Math.sin(d*.7+p*.33)*.02-0})}};function Jh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ve;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let f=i[u],d=0,h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,f=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Sf(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let M=0;M<a[u].length;++M)h.push(a[u][M][d]);let p=Sf(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Sf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new tn(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let d=0,h=u.count;d<h;d++)for(let p=0;p<e;p++){let M=u.getComponent(d,p);o.setComponent(d+f,p,M)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}function $h(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ja(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,{canvas:e,ctx:e.getContext("2d")}}function bf(i,t=[1,1]){let e=new _n(i);return e.colorSpace=ke,e.wrapS=e.wrapT=kn,e.repeat.set(...t),e.anisotropy=8,e.generateMipmaps=!0,e.minFilter=mi,e}function Ux(i,t,e=4,n=5,s=.5){let r=new Float32Array(i*i),a=1,o=0;for(let l=0;l<n;l++){let c=e<<l,u=$h(t*131+l*17+1),f=new Float32Array(c*c);for(let h=0;h<f.length;h++)f[h]=u();let d=c/i;for(let h=0;h<i;h++){let p=h*d,M=Math.floor(p),m=p-M,g=m*m*(3-2*m),_=M%c*c,S=(M+1)%c*c;for(let y=0;y<i;y++){let w=y*d,b=Math.floor(w),x=w-b,v=x*x*(3-2*x),C=b%c,A=(b+1)%c,P=f[_+C]+(f[_+A]-f[_+C])*v,L=f[S+C]+(f[S+A]-f[S+C])*v;r[h*i+y]+=(P+(L-P)*g)*a}}o+=a,a*=s}for(let l=0;l<r.length;l++)r[l]/=o;return r}function Kh(i){let t=i.size??512,{canvas:e,ctx:n}=Ja(t),s=Ux(t,i.seed??1,i.baseCells??4,i.octaves??5),r=new Gt(i.dark),a=new Gt(i.light),o=r.getHex(ke),l=a.getHex(ke),c=[o>>16&255,o>>8&255,o&255],u=[l>>16&255,l>>8&255,l&255],f=n.createImageData(t,t),d=$h((i.seed??1)+999),h=i.contrast??1,p=i.grain??0;for(let M=0;M<s.length;M++){let m=(s[M]-.5)*h*2+.5+(d()-.5)*p;m=Math.min(1,Math.max(0,m)),f.data[M*4]=c[0]+(u[0]-c[0])*m,f.data[M*4+1]=c[1]+(u[1]-c[1])*m,f.data[M*4+2]=c[2]+(u[2]-c[2])*m,f.data[M*4+3]=255}return n.putImageData(f,0,0),e}var ks=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Oi=(i,t,e)=>i+(t-i)*e,yc=(i,t,e,n=4)=>{let s=new Float32Array(i*i),r=1,a=0;for(let o=0;o<n;o++){let l=e<<o,c=new Float32Array(l*l),u=ji(t+o*101);for(let f=0;f<c.length;f++)c[f]=u();for(let f=0;f<i;f++){let d=f/i*l,h=Math.floor(d),p=d-h,M=p*p*(3-2*p);for(let m=0;m<i;m++){let g=m/i*l,_=Math.floor(g),S=g-_,y=S*S*(3-2*S),w=c[h%l*l+_%l],b=c[h%l*l+(_+1)%l],x=c[(h+1)%l*l+_%l],v=c[(h+1)%l*l+(_+1)%l];s[f*i+m]+=r*Oi(Oi(w,b,y),Oi(x,v,y),M)}}a+=r,r*=.5}for(let o=0;o<s.length;o++)s[o]/=a;return{data:s,size:i}},Fx=(i,t,e,n={})=>{let s=n.aspect??1,r=n.joint??.14,a=n.dome??.35,o=n.jitter??.85,l=Math.max(2,Math.round(e/s)),c=e,u=new Float32Array(l*c),f=new Float32Array(l*c),d=ji(t);for(let M=0;M<l*c;M++)u[M]=.5+(d()-.5)*o,f[M]=.5+(d()-.5)*o;let h=new Float32Array(i*i),p=new Int32Array(i*i);for(let M=0;M<i;M++){let m=M/i*c,g=Math.floor(m);for(let _=0;_<i;_++){let S=_/i*l,y=Math.floor(S),w=9,b=9,x=0;for(let C=-1;C<=1;C++)for(let A=-1;A<=1;A++){let P=(y+A+l)%l,L=(g+C+c)%c,H=L*l+P,I=(y+A+u[H]-S)*s,V=g+C+f[H]-m,q=Math.sqrt(I*I+V*V);q<w?(b=w,w=q,x=H):q<b&&(b=q)}let v=b-w;h[M*i+_]=ks(0,r,v)*(1-a+a*ks(0,.6,v)),p[M*i+_]=x}}return{height:{data:h,size:i},id:p,count:l*c}},jh=i=>{let t=i.width,e=i.getContext("2d").getImageData(0,0,t,t).data,n=new Float32Array(t*t);for(let s=0;s<t*t;s++)n[s]=(e[s*4]*.299+e[s*4+1]*.587+e[s*4+2]*.114)/255;return{data:n,size:t}},Ox=(i,t)=>{let e=i.size,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=s.createImageData(e,e),a=i.data;for(let o=0;o<e;o++){let l=(o-1+e)%e*e,c=(o+1)%e*e,u=o*e;for(let f=0;f<e;f++){let d=(f-1+e)%e,h=(f+1)%e,p=(a[l+h]+2*a[u+h]+a[c+h]-a[l+d]-2*a[u+d]-a[c+d])*t,M=(a[c+d]+2*a[c+f]+a[c+h]-a[l+d]-2*a[l+f]-a[l+h])*t,m=1/Math.sqrt(p*p+M*M+1),g=(u+f)*4;r.data[g]=(-p*m*.5+.5)*255,r.data[g+1]=(M*m*.5+.5)*255,r.data[g+2]=(m*.5+.5)*255,r.data[g+3]=255}}return s.putImageData(r,0,0),n},Qh=(i,t,e)=>{let n=new _n(i);return n.wrapS=n.wrapT=kn,n.repeat.set(...t),n.anisotropy=8,e&&(n.colorSpace=ke),n},Mc=(i,t,e)=>{let n=t.size,s=e.cavity??.45,r=i.getContext("2d"),a=r.getImageData(0,0,n,n),o=document.createElement("canvas");o.width=o.height=n;let l=o.getContext("2d"),c=l.createImageData(n,n),u=e.roughness??.8,f=e.jointRoughness??1;for(let d=0;d<n*n;d++){let h=t.data[d],p=1-s*(1-ks(0,.55,h));a.data[d*4]*=p,a.data[d*4+1]*=p,a.data[d*4+2]*=p;let M=Oi(f,u,ks(.1,.6,h))*255;c.data[d*4]=255,c.data[d*4+1]=M,c.data[d*4+2]=0,c.data[d*4+3]=255}return r.putImageData(a,0,0),l.putImageData(c,0,0),new Ne({map:Qh(i,e.repeat,!0),normalMap:Qh(Ox(t,e.strength??3),e.repeat,!1),roughnessMap:Qh(o,e.repeat,!1),roughness:1,metalness:0})},Bx=(i,t,e)=>{let n=ji(t),s=e.rowVar??.35,r=e.joint??.16,a=e.round??.3,o=e.wobble??.18,l=Array.from({length:e.rows},()=>1+(n()-.5)*2*s),c=l.reduce((_,S)=>_+S,0),u=new Float32Array(i*i),f=new Int32Array(i*i),d=yc(i,t+21,10,3),h=yc(i,t+22,10,3),p=0,M=0,m=[];for(let _=0;_<e.rows;_++){let S=_===e.rows-1?i:p+l[_]/c*i,y=S-p,w=[n()*y*e.width[0]];for(;w[w.length-1]<i+w[0]-y*e.width[0]*.6;)w.push(w[w.length-1]+y*(e.width[0]+n()*(e.width[1]-e.width[0])));w[w.length-1]=i+w[0],m.push({y0:p,y1:S,xs:w,first:M}),M+=w.length-1,p=S}let g=0;for(let _=0;_<i;_++)for(let S=0;S<i;S++){let y=_*i+S,w=i/e.rows,b=S+(d.data[y]-.5)*2*o*w,x=((_+(h.data[y]-.5)*2*o*w)%i+i)%i;for(;g<m.length-1&&x>=m[g].y1;)g++;for(;g>0&&x<m[g].y0;)g--;let v=m[g],C=v.y1-v.y0,A=b;for(;A<v.xs[0];)A+=i;for(;A>=v.xs[v.xs.length-1];)A-=i;let P=0;for(;A>=v.xs[P+1];)P++;let L=Math.min(A-v.xs[P],v.xs[P+1]-A),H=Math.min(x-v.y0,v.y1-x),I=a*C,V=Math.min(L,H);L<I&&H<I&&(V=I-Math.hypot(I-L,I-H));let q=r*C*.5;u[y]=ks(0,1,(V-q)/(C*.22))*(.8+.2*ks(0,1,V/(C*.5))),f[y]=v.first+P}return{height:{data:u,size:i},id:f,count:M}},wf=i=>{let t=i.size??1024,{height:e,id:n}=i.courses?Bx(t,i.seed,i.courses):Fx(t,i.seed,i.cells??12,{aspect:i.aspect,joint:i.joint}),s=yc(t,i.seed+7,48,3),r=yc(t,i.seed+13,6,3),a=new Gt(i.dark),o=new Gt(i.light),l=new Gt(i.mortar),c=document.createElement("canvas");c.width=c.height=t;let u=c.getContext("2d"),f=u.createImageData(t,t),d=i.grain??.25,h=i.variation??1;for(let p=0;p<t*t;p++){let M=e.data[p];e.data[p]=Math.min(1,M*(.78+.22*r.data[p])+(s.data[p]-.5)*.16*M);let m=Math.min(1,Math.max(0,.5+(me(n[p],i.seed)-.5)*h+(s.data[p]-.5)*d*2+(r.data[p]-.5)*.3)),g=ks(.05,.3,M);f.data[p*4]=Oi(l.r,Oi(a.r,o.r,m),g)*255,f.data[p*4+1]=Oi(l.g,Oi(a.g,o.g,m),g)*255,f.data[p*4+2]=Oi(l.b,Oi(a.b,o.b,m),g)*255,f.data[p*4+3]=255}return u.putImageData(f,0,0),{material:Mc(c,e,i),albedo:c,height:e}};var kt=(i,t,e)=>new B(i,t,e),Ke=(i,t,e,n=0,s=0,r=0,a=1,o=1,l=1)=>new se().compose(kt(i,t,e),new ln().setFromEuler(new cn(s,n,r,"YXZ")),kt(a,o,l)),Ie=(i,t,e,n=6)=>{let s=new Ue(i,t,e),r=s.attributes.uv,a=[[e,t],[e,t],[i,e],[i,e],[i,t],[i,t]];for(let o=0;o<24;o++){let l=a[o>>2];r.setXY(o,r.getX(o)*l[0]/n,r.getY(o)*l[1]/n)}return s},eu=class{constructor(){this.b={}}add(t,e,n,s="#ffffff"){e=e.index?e.toNonIndexed():e.clone();for(let l of Object.keys(e.attributes))["position","normal","uv"].includes(l)||e.deleteAttribute(l);e.applyMatrix4(n);let r=e.attributes.position.count,a=new Float32Array(r*3),o=new Gt(s);for(let l=0;l<r;l++)a[l*3]=o.r,a[l*3+1]=o.g,a[l*3+2]=o.b;e.setAttribute("color",new tn(a,3)),(this.b[t]??=[]).push(e)}flush(t,e){for(let n in this.b){let s=new $t(Jh(this.b[n]),e[n]);s.castShadow=n!=="glass"&&n!=="ground",s.receiveShadow=!0,t.add(s)}}},zx=(i,t,e,n=6)=>{let s=[-i/2,0,e/2,i/2,0,e/2,0,t,e/2,i/2,0,-e/2,-i/2,0,-e/2,0,t,-e/2],r=new Ve;return r.setAttribute("position",new ae(s,3)),r.setAttribute("uv",new ae([0,0,i/n,0,i/2/n,t/n,0,0,i/n,0,i/2/n,t/n],2)),r.computeVertexNormals(),r},Hx=()=>{let{canvas:t,ctx:e}=Ja(512),n=ji(5),s=12,r=12,a=512/s,o=512/r;e.fillStyle="#3b3230",e.fillRect(0,0,512,512);for(let l=0;l<=s;l++)for(let c=-1;c<=r;c++){let u=c*o+l%2*o/2,f=(s-1-l)*a,d=150+n()*75,h=e.createLinearGradient(0,f,0,f+a*1.3);h.addColorStop(0,`rgb(${d*.75|0},${d*.72|0},${d*.7|0})`),h.addColorStop(1,`rgb(${d|0},${d*.97|0},${d*.95|0})`),e.fillStyle=h,e.strokeStyle="rgba(20,12,10,.8)",e.lineWidth=3,e.beginPath(),e.roundRect(u+1,f-a*.25,o-2,a*1.25,[0,0,o*.38,o*.38]),e.fill(),e.stroke()}return t},kx=()=>{let{canvas:t,ctx:e}=Ja(512),n=ji(8);for(let s=0;s<8;s++){let r=165+n()*60;e.fillStyle=`rgb(${r|0},${r*.93|0},${r*.86|0})`,e.fillRect(s*64,0,64,512);for(let a=0;a<26;a++){e.strokeStyle=`rgba(50,30,15,${.05+n()*.16})`,e.lineWidth=1+n()*2;let o=s*64+n()*64;e.beginPath(),e.moveTo(o,0),e.bezierCurveTo(o+n()*6,170,o-n()*6,340,o,512),e.stroke()}e.fillStyle="rgba(20,10,5,.75)",e.fillRect(s*64,0,3,512)}return t},Gx=()=>{let{canvas:t,ctx:e}=Ja(1024),n=ji(3);e.fillStyle="#6c655a",e.fillRect(0,0,1024,1024);let s=13,r=1024/s,a=[];for(let c=0;c<s;c++)for(let u=0;u<s;u++)a.push([(u+.5+c%2*.5+(n()-.5)*.42)*r,(c+.5+(n()-.5)*.42)*r,150+n()*62,n()]);let o=e.getImageData(0,0,1024,1024),l=o.data;for(let c=0;c<1024;c++)for(let u=0;u<1024;u++){let f=1e9,d=1e9,h=null,p=Math.floor(c/r),M=Math.floor(u/r);for(let y=-2;y<=2;y++)for(let w=-2;w<=2;w++){let b=((p+y)%s+s)%s,x=((M+w)%s+s)%s,v=a[b*s+x],C=Math.abs(v[0]-u);C=Math.min(C,1024-C);let A=Math.abs(v[1]-c);A=Math.min(A,1024-A);let P=Math.hypot(C,A);P<f?(d=f,f=P,h=v):P<d&&(d=P)}let m=Math.min(1,Math.max(0,(d-f-3)/17)),g=h[2]*(.56+.44*Math.sqrt(m)),_=(c*1024+u)*4,S=h[3];l[_]=g*(1.02+.06*S),l[_+1]=g*.97,l[_+2]=g*(.94-.08*S)}return e.putImageData(o,0,0),t};function Ef(i){let t=new eu,e=ji(21),n=(v,C,A=.9,P=.25)=>{let L=Mc(v,jh(v),{repeat:[1,1],strength:C,cavity:P,roughness:A});return L.vertexColors=!0,L},s=Kh({size:512,seed:4,dark:"#bdb5a8",light:"#ffffff",baseCells:5,octaves:6,contrast:1.1,grain:.05}),r={wall:n(s,2.2),roof:n(Hx(),2.6,.85),wood:n(kx(),1.6,.85),stone:wf({seed:9,size:512,courses:{rows:9,width:[1.1,2.4],rowVar:.35,joint:.14,round:.35,wobble:.2},light:"#d8d0c2",dark:"#b3a898",cavity:.12,mortar:"#a89c8a",repeat:[1,1],strength:1.7,variation:1.1}).material,plain:new Ne({vertexColors:!0,roughness:.75}),metal:new Ne({vertexColors:!0,roughness:.45,metalness:.35}),glass:new Ne({vertexColors:!0,roughness:.15,metalness:.1,emissive:"#ffb45a",emissiveIntensity:0}),lamp:new Ne({color:"#fff2d0",roughness:.4,emissive:"#ffbe66",emissiveIntensity:0})};r.stone.vertexColors=!0;let a=Gx(),o=Mc(a,jh(a),{repeat:[1,1],strength:1.6,cavity:.12,roughness:.72});r.ground=o,o.vertexColors=!0;{let v=new Pi(150,150,1,1).rotateX(-Math.PI/2),C=v.attributes.uv;for(let A=0;A<C.count;A++)C.setXY(A,C.getX(A)*9,C.getY(A)*9);t.add("ground",v,Ke(0,0,0),"#e2d8ca")}let l=Kh({size:512,seed:12,dark:"#4d6b35",light:"#93a65a",baseCells:8,octaves:6,contrast:1.2,grain:.12}),c=new Ne({map:bf(l,[60,60]),roughness:1}),u=(v,C)=>{let A=Math.hypot(v,C),P=Math.max(0,A-78);return-.35+P*.16+Math.sin(v*.021+1)*Math.cos(C*.026)*P*.13+Math.sin(v*.05)*Math.sin(C*.045)*Math.min(P,60)*.05-(C<-50&&Math.abs(v)<60?P*.13:0)};{let v=new Pi(1400,1400,140,140).rotateX(-Math.PI/2),C=v.attributes.position;for(let P=0;P<C.count;P++)C.setY(P,u(C.getX(P),C.getZ(P)));v.computeVertexNormals();let A=new $t(v,c);A.receiveShadow=!0,i.add(A)}{let v=[];for(let q=0;q<5;q++){let Y=new Nn(3.1-q*.52,4.2,9,1,!0),et=Y.attributes.position;for(let W=0;W<et.count;W++)et.getY(W)<0&&et.setY(W,et.getY(W)+(W%2?.55:-.35));Y.translate(0,3.6+q*2.3,0),v.push(Y.toNonIndexed())}let C=new Te(.35,.5,3,7).toNonIndexed();C.translate(0,1.2,0);let A=Jh(v);A.computeVertexNormals();let P=620,L=new os(A,new Ne({color:"#ffffff",roughness:1,side:fn}),P),H=new os(C,new Ne({color:"#4b3828",roughness:1}),P),I=0,V=new Gt;for(;I<P;){let q=e()*6.283,Y=88+Math.pow(e(),.8)*230,et=Math.cos(q)*Y,W=Math.sin(q)*Y;if(W<-50&&Math.abs(et)<42&&W>-190)continue;let Z=.9+e()*1.3,K=Ke(et,u(et,W)-.4,W,e()*6,0,0,Z,Z*(1+e()*.35),Z);L.setMatrixAt(I,K),H.setMatrixAt(I,K),L.setColorAt(I,V.setHSL(.33+e()*.07,.3+e()*.12,.16+e()*.08)),I++}L.castShadow=H.castShadow=!0,L.frustumCulled=H.frustumCulled=!1,i.add(L,H)}let f=[],d=(v,C,A,P)=>{let{w:L,h:H,d:I,c:V,rc:q,shut:Y,lit:et}=P,W=(it,It,ne,Q=0,dt=0,Mt=0)=>Ke(v,0,C,A).multiply(Ke(it,It,ne,Q,dt,Mt)),Z=(it,It,ne,Q)=>t.add(it,It,ne,Q);f.push({x:v,z:C,ry:A,w:L/2+.6,d:I/2+.6,h:H+P.rh}),Z("stone",Ie(L+.5,1.6,I+.5,7),W(0,.8,0)),Z("wall",Ie(L,H,I,9),W(0,H/2,0),V),Z("wall",zx(L,P.rh,I,9),W(0,H,0),V);let K=Math.hypot(L/2,P.rh),yt=Math.atan2(P.rh,L/2),Rt=1.5;for(let it of[-1,1]){let It=Ie(K+Rt,.55,I+2.2,7);Z("roof",It,W(it*(L/4+Rt*.5*Math.cos(yt)),H+P.rh/2-Rt*.5*Math.sin(yt)+.3,0,0,0,-it*yt),q),Z("wood",Ie(K+Rt,.7,.3),W(it*(L/4+Rt*.5*Math.cos(yt)),H+P.rh/2-Rt*.5*Math.sin(yt)+.1,I/2+1.12,0,0,-it*yt),"#8a6a4a")}Z("roof",Ie(.9,.5,I+2.3),W(0,H+P.rh+.35,0),q),Z("stone",Ie(1.7,4.2,1.7,5),W(L*.24,H+P.rh*.75,-I*.2),"#c98a6a"),Z("stone",Ie(2.1,.4,2.1,5),W(L*.24,H+P.rh*.75+2.2,-I*.2),"#8a7a70");for(let it of[-1,1])for(let It=0;It<H/1.5-1;It++)Z("stone",Ie(It%2?1.5:1,1.25,.3,7),W(it*(L/2-(It%2?.7:.45)),1.6+It*1.5+.6,I/2+.06),"#d6cbb8");let tt=(it,It,ne,Q,dt=2,Mt=2.9)=>{let Ct=W(it,It,ne,Q),ie=(Ft,Ut,oe,te,re,ye)=>Z(Ft,Ut,Ct.clone().multiply(Ke(oe,te,re)),ye),Qt=e()<et;ie("glass",Ie(dt,Mt,.1),0,0,.02,Qt?"#ffdca0":"#31404f");for(let Ft of[-1,1])ie("plain",Ie(.26,Mt+.5,.34),Ft*(dt/2+.05),0,.12,"#f1ebdd"),ie("wood",Ie(dt*.52,Mt+.3,.16,3),Ft*(dt*.5+dt*.3+.2),0,.1,Y);for(let Ft of[-1,1])ie("plain",Ie(dt+.4,.26,.34),0,Ft*(Mt/2+.1),.12,"#f1ebdd");if(ie("plain",Ie(.13,Mt,.16),0,0,.1,"#f1ebdd"),ie("plain",Ie(dt,.13,.16),0,.25,.1,"#f1ebdd"),ie("stone",Ie(dt+1,.3,.7,5),0,-Mt/2-.35,.2,"#d0c4b2"),e()<.6){ie("wood",Ie(dt+.5,.55,.65,3),0,-Mt/2-.1,.5,"#7a5234");for(let Ft=0;Ft<7;Ft++)ie("plain",new $i(.26,1),(Ft-3)*.33,-Mt/2+.27+.08*(Ft%2),.55+.1*(Ft%3),["#d8433c","#f0c040","#e87aa0","#5f8a3c","#5f8a3c"][e()*5|0])}},gt=Math.max(2,Math.round(L/5)),xt=Math.max(1,Math.round((H-4)/5));for(let it=0;it<=xt-1;it++)for(let It=0;It<gt;It++){let ne=(It-(gt-1)/2)*(L/gt);it===0&&It===gt>>1||tt(ne,4+it*5.1,I/2,0)}tt(0,H+P.rh*.34,I/2,0,1.5,1.9);for(let it of[-1,1])for(let It=0;It<2;It++)tt(it*L/2,4+(xt-1)*5.1,(It-.5)*I*.5,it*Math.PI/2);let Nt=((gt>>1)-(gt-1)/2)*(L/gt);Z("wood",Ie(2.5,4.9,.3,3),W(Nt,2.5,I/2+.12),Y),Z("stone",Ie(3.5,.7,.6,4),W(Nt,5.3,I/2+.15));for(let it of[-1,1])Z("stone",Ie(.5,5,.5,4),W(Nt+it*1.5,2.5,I/2+.15));if(Z("stone",Ie(3.6,.4,1.6,4),W(Nt,.2,I/2+.9)),Z("metal",new ze(.16,10,8),W(Nt+.85,2.4,I/2+.36),"#d8b04a"),P.awn)for(let it=0;it<9;it++)Z("plain",Ie(L*.8/9,.14,3.4),W((it-4)*L*.8/9,6.9,I/2+1.55,0,.38),it%2?"#f5efe2":P.awn)},h=["#e9b94e","#d9855f","#8fb0a4","#e6d6b4","#b9605a","#7f9cc0","#d7a0a0","#c9c48a","#f0e4cc","#a6b878"],p=["#b5553f","#8a4438","#6a5a5a","#a3623c","#5d6672"],M=["#3f6b5a","#31506e","#8a3a34","#5a4632","#6d7f3f"];[[-34,-32],[-4,-46],[15,-45],[35,-31],[42,-10],[43,11],[37,33],[18,45],[-3,47],[-24,42],[-40,27],[-44,7],[-43,-14]].forEach(([v,C],A)=>d(v,C,Math.atan2(-v,-C),{w:13+e()*3,h:10+e()*4.5+(Math.abs(v)<20&&C<0?-1.5:0),d:12,rh:6+e()*2,c:h[A%10],rc:p[A%5],shut:M[A*3%5],lit:.62,awn:A===3?"#c8453a":A===11?"#3f7a8a":A===5?"#d99a2e":null}));for(let v=0;v<24;v++){let C=v/24*6.283+.1,A=70+e()*6,P=Math.cos(C)*A,L=Math.sin(C)*A;L<-38&&Math.abs(P)<48||d(P,L,Math.atan2(-P,-L),{w:13+e()*4,h:13+e()*6,d:12,rh:6.5+e()*2.5,c:h[(v*3+1)%10],rc:p[v*2%5],shut:M[v%5],lit:.55})}let g=kt(-16,0,-21);{let v=(I,V,q,Y,et,W,Z=0,K=0,yt=0)=>t.add(I,V,Ke(g.x+q,Y,g.z+et,Z,K,yt),W);f.push({x:g.x,z:g.z,ry:0,w:3.9,d:3.9,h:46}),v("stone",Ie(11,3.6,11,7),0,1.8,0);for(let I=0;I<3;I++)v("stone",Ie(8,2.7-I*.9,1.5,6),0,(2.7-I*.9)/2,6.2+I*1.5,"#e6dccb");v("stone",Ie(7,27,7,8),0,3.6+13.5,0),v("stone",Ie(8,.9,8,6),0,24,0,"#d8ccba"),v("wall",Ie(7.6,10,7.6,8),0,29.5,0,"#ead9b6"),v("stone",Ie(8.8,.8,8.8,6),0,34.8,0,"#d8ccba");let C=new Nn(6.6,13,4,1).rotateY(Math.PI/4);{let I=C.attributes.uv;for(let V=0;V<I.count;V++)I.setXY(V,I.getX(V)*6,I.getY(V)*2.4)}v("roof",C,0,41.6,0,"#5d7f86"),v("metal",new Te(.12,.12,3,8),0,49,0,"#caa24a"),v("metal",new ze(.5,14,10),0,50,0,"#caa24a"),v("wood",Ie(3,5,.3,3),-1.6,6.1,3.6,"#3f5f58");let A=document.createElement("canvas");A.width=A.height=512;let P=A.getContext("2d");P.fillStyle="#f6eeda",P.fillRect(0,0,512,512),P.translate(256,256),P.fillStyle="#2a201a",P.font="bold 58px Georgia,serif",P.textAlign="center",P.textBaseline="middle",["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"].forEach((I,V)=>{let q=V/12*6.283;P.save(),P.translate(Math.sin(q)*188,-Math.cos(q)*188),P.rotate(q),P.fillText(I,0,0),P.restore()});for(let I=0;I<60;I++)P.save(),P.rotate(I/60*6.283),P.fillRect(-2,-246,I%5?3:7,14),P.restore();let L=new _n(A);L.colorSpace=ke,L.anisotropy=8,r.clock=new Ne({map:L,roughness:.5,emissive:"#ffd9a0",emissiveMap:L,emissiveIntensity:0});let H=new $t(new ha(3.2,48),r.clock);H.position.set(g.x,29.5,g.z+3.86),i.add(H),v("wood",new pi(3.3,.28,12,48),0,29.5,3.9,"#8a5a34");for(let I of[-.75,.75])v("wood",Ie(.24,23.6,.24,3),1.6+I,3.6+11.8,4.55,"#a87848");for(let I=0;I<22;I++)v("wood",new Te(.11,.11,1.5,8).rotateZ(Math.PI/2),1.6,4.5+I*1.05,4.55,"#b98a58")}let _=[1.7,2.6].map((v,C)=>{let A=new Me,P=new $t(new ri(C?.2:.3,v,.1,2,.04),new Ne({color:"#1e1612",roughness:.5}));return P.position.y=v/2-.3,A.add(P),A.position.set(g.x,29.5,g.z+4+.12*C),i.add(A),A}),S=[[-25,-9],[10,-16],[24,6],[-24,10],[20,27],[-14,31]];S.forEach(([v,C])=>{let A="#26302e",P=(L,H,I,V,q,Y=A,et=0)=>t.add(L,H,Ke(v+I,V,C+q,0,et),Y);P("metal",new Te(.5,.65,.9,10),0,.45,0),P("metal",new Te(.16,.24,8.6,10),0,4.7,0),P("metal",new Te(.62,.36,.3,6),0,9.1,0),P("lamp",new Te(.58,.36,1.5,6),0,10,0),P("metal",new Nn(.95,.8,6),0,11.15,0);for(let L=0;L<6;L++){let H=(L+.5)/6*6.283;P("metal",new Te(.05,.05,1.6,5),Math.sin(H)*.5,10,Math.cos(H)*.5)}});{let v=(C,A,P,L,H,I)=>t.add(C,A,Ke(-2+P,L,-20+H),I);v("stone",new Te(5,5.3,1.5,28,1),0,.75,0,"#d8cfc0"),v("glass",new Te(4.3,4.3,.1,28),0,1.55,0,"#4f7f92"),v("stone",new Te(.6,.9,4,12),0,2.8,0),v("stone",new Te(2,.7,.8,20),0,4.9,0,"#d8cfc0"),v("stone",new ze(.7,16,12),0,5.7,0),f.push({x:-2,z:-20,ry:0,w:5,d:5,h:5})}for(let[v,C,A]of[[-24,-2,1.3],[26,17,-1.9],[-9,36,2.6]])for(let P=0;P<4;P++)t.add("wood",Ie(4.6,.16,.42,3),Ke(v,0,C,A).multiply(Ke(0,1.55,(P-1.5)*.48)),"#a06a3c"),P<3&&t.add("wood",Ie(4.6,.4,.14,3),Ke(v,0,C,A).multiply(Ke(0,2.1+P*.5,-1-.08*P,0,-.15)),"#a06a3c"),P<2&&t.add("metal",Ie(.22,1.5,1.8),Ke(v,0,C,A).multiply(Ke((P?1:-1)*1.9,.78,0)),"#26302e");for(let[v,C]of[[25,-9],[26.5,-7.2],[-28,16],[-30,14.5],[31,20]]){t.add("wood",new Te(1,1,2.5,18,3),Ke(v,1.25,C),"#9a6436");for(let A of[.5,2])t.add("metal",new Te(1.05,1.05,.18,18),Ke(v,A,C),"#4a4642")}for(let[v,C]of[[-8,-36],[24,-30],[33,4],[-34,-3],[-31,35],[27,36],[6,37]]){t.add("wood",new Te(1.3,1,1.6,16),Ke(v,.8,C),"#8a5a34");for(let A=0;A<22;A++){let P=e()*6.3,L=Math.sqrt(e())*1.4;t.add("plain",new $i(.3+e()*.2,1),Ke(v+Math.cos(P)*L,1.9+e()*.8,C+Math.sin(P)*L),["#4f7a38","#5f8a3c","#3f6a34","#d8433c","#f0c040","#e87aa0"][e()*6|0])}}let y=["#d8433c","#f0c040","#4f8fae","#5f9a5c","#e6e0d0"];for(let[v,C]of[[kt(-12,24,-19),kt(34,13,-27)],[kt(36,13,-8),kt(33,13,29)],[kt(-37,13,-12),kt(-34,13,24)],[kt(-34,13,24),kt(-3,14,41)]]){let P=V=>v.clone().lerp(C,V).add(kt(0,-16*V*(1-V),0)),L=new Ci([0,.25,.5,.75,1].map(P));t.add("plain",new hs(L,24,.07,5),Ke(0,0,0),"#d8cbb0");let H=C.clone().sub(v),I=-Math.atan2(H.z,H.x);for(let V=1;V<22;V++){let q=P(V/22),Y=new Ve;Y.setAttribute("position",new ae([-.6,0,.01,0,-1.5,.01,.6,0,.01,.6,0,-.01,0,-1.5,-.01,-.6,0,-.01],3)),Y.setAttribute("uv",new ae(new Array(12).fill(0),2)),Y.computeVertexNormals(),t.add("plain",Y,Ke(q.x,q.y-.05,q.z,I),y[V%5])}}t.add("wood",new Te(1.7,1.7,.2,24),Ke(13,2.9,5),"#b07a48"),t.add("metal",new Te(.14,.14,2.8,8),Ke(13,1.45,5),"#26302e"),t.add("metal",new Te(.9,1,.15,16),Ke(13,.08,5),"#26302e");let w=kt(17,0,-9),b=-.75,x=(v,C,A,P,L,H,I=0)=>t.add(v,C,Ke(w.x,0,w.z,b).multiply(Ke(A,P,L,0,I)),H);x("wood",Ie(8,2.9,2.2,4),0,1.45,0,"#b5814e"),x("wood",Ie(8.6,.25,2.9,4),0,3,0,"#8a5a34");for(let v of[-4,4])for(let C of[-1.2,1.2])x("wood",Ie(.28,8.4,.28,3),v,4.2,C,"#8a5a34");for(let v=0;v<10;v++)x("plain",Ie(.92,.16,4.4),(v-4.5)*.92,8.55,0,v%2?"#f5efe2":"#c8453a",.2);return f.push({x:w.x,z:w.z,ry:b,w:4.5,d:2,h:3}),t.flush(i,r),{mats:r,hands:_,T:g,stall:{p:w,ry:b},solids:f,lamps:S}}var Le=(i,t={})=>new Ne({color:i,roughness:.55,...t}),Bn=(...i)=>{let t=new Me;return i.forEach(e=>{e.castShadow=e.receiveShadow=!0,t.add(e)}),t},xe=(i,t,e=0,n=0,s=0,r=0,a=0,o=0)=>{let l=new $t(i,t);return l.position.set(e,n,s),l.rotation.set(r,a,o),l},tu=()=>Le("#c9ccd0",{metalness:.55,roughness:.3}),jt={spoon:()=>{let i=xe(new ze(.3,18,12),tu(),0,-.75);return i.scale.set(1,1.35,.35),Bn(i,xe(new cs(.07,1.3,4,8),tu(),0,.2))},cone:()=>Bn(xe(new Nn(.42,1.3,16),Le("#c98a45",{roughness:.9}),0,-.45,0,Math.PI),xe(new ze(.5,20,14),Le("#f6b9c8"),0,.35),xe(new ze(.4,20,14),Le("#fff3da"),.05,.95)),hat:(i="#3c4f6b")=>Bn(xe(new Te(1.15,1.2,.12,26),Le(i,{roughness:.95})),xe(new Te(.6,.72,.75,24),Le(i,{roughness:.95}),0,.4),xe(new Te(.735,.74,.2,24),Le("#d8b04a"),0,.15)),cup:(i="#e8e2d2")=>Bn(xe(new Te(.42,.32,.75,20,1,!1),Le(i,{roughness:.3})),xe(new pi(.23,.07,8,16),Le(i,{roughness:.3}),.5,0,0),xe(new Te(.37,.37,.02,18),Le("#5a3218"),0,.38)),teapot:(i="#4f8fae")=>{let t=xe(new ze(.8,22,16),Le(i,{roughness:.25}));return t.scale.y=.82,Bn(t,xe(new Te(.1,.22,1,10),Le(i,{roughness:.25}),.95,.2,0,0,0,-.85),xe(new pi(.42,.09,8,18),Le(i,{roughness:.25}),-.85,.05,0),xe(new ze(.16,12,8),Le("#e6d6b4"),0,.76),xe(new Te(.4,.45,.1,18),Le("#e6d6b4"),0,.6))},bun:()=>{let i=xe(new ze(.55,18,12),Le("#c9813a",{roughness:.7}));return i.scale.y=.68,Bn(i,xe(new pi(.3,.05,6,14),Le("#f0d8a8"),0,.3,0,1.57))},book:(i="#7c3d33")=>Bn(xe(new ri(1.3,.35,1.7,2,.05),Le(i)),xe(new Ue(1.24,.24,1.66),Le("#f0e8d4"),.07,0,.03)),umbrella:(i="#8a3a5a")=>Bn(xe(new Nn(1.9,.9,10,1,!0),Le(i,{side:fn,flatShading:!0}),0,1.4),xe(new Te(.06,.06,3.4,8),Le("#4a3424"),0,.2),xe(new pi(.25,.07,8,12,3.14),Le("#4a3424"),.25,-1.5,0,0,0,3.14)),chair:(i="#a06a3c")=>Bn(xe(new Ue(1.6,.2,1.6),Le(i),0,0),xe(new Ue(1.6,1.7,.2),Le(i),0,.95,-.7),...[-1,1].flatMap(t=>[-1,1].map(e=>xe(new Ue(.18,1.5,.18),Le(i),t*.65,-.8,e*.65)))),ball:()=>Bn(xe(new ze(.75,22,16),Le("#d8433c")),xe(new pi(.75,.09,8,26),Le("#f5efe2"))),pan:()=>Bn(xe(new Te(.95,.8,.3,22),Le("#3a3a3e",{metalness:.5})),xe(new Ue(1.7,.14,.25),Le("#5a3a22"),1.6,0)),coin:()=>Bn(xe(new Te(.34,.34,.08,22),Le("#e8b83a",{metalness:.6,roughness:.25}),0,0,0,1.57)),piano:()=>{let i="#1d1716",t=Le(i,{roughness:.22}),e=Bn(xe(new ri(5.6,4.2,1.7,2,.08),t,0,.2),xe(new Ue(5.6,.35,1.3),t,0,-.4,1.3),xe(new Ue(5.2,.12,.95),Le("#f6f1e4"),0,-.18,1.4),xe(new Ue(.4,1.7,.4),t,-2.5,-1.3,1.6),xe(new Ue(.4,1.7,.4),t,2.5,-1.3,1.6),xe(new Ue(3.2,1,.08),Le("#caa24a",{metalness:.5}),0,1.2,.88));for(let n=0;n<18;n++)n%7!=2&&n%7!=6&&e.add(xe(new Ue(.16,.1,.55),t,-2.45+n*.288,-.08,1.18));return e},mitten:()=>{let i=Le("#d3252b",{roughness:1}),t=xe(new ri(.95,1,.8,3,.3),i,0,.1),e=xe(new cs(.2,.35,4,10),i,.6,.05,0,0,0,-.6),n=xe(new ri(1,.34,.86,3,.12),Le("#f6f0e4",{roughness:1}),0,-.5);return Bn(t,e,n)},scissors:()=>{let i=new Me;return i.b=[-1,1].map(t=>{let e=Bn(xe(new Ue(.14,1.4,.05),tu(),0,.7),xe(new pi(.25,.07,8,16),Le("#d8433c"),t*.15,-.4));return i.add(e),e}),i}},Ms=class{constructor(t,e=.05,n="#efe3c4"){this.n=14,this.r=e,this.g=new hs(new yr(kt(0,0,0),kt(0,1,0)),this.n,e,5),this.m=new $t(this.g,new Ne({color:n,roughness:1})),this.m.frustumCulled=!1,this.m.castShadow=!0,t.add(this.m)}set(t,e,n=.6){let s=this.g.attributes.position,r=e.clone().sub(t),a=kt(0,1,0).cross(r);a.lengthSq()<1e-5&&(a=kt(1,0,0)),a.normalize();let o=r.clone().normalize().cross(a).normalize(),l=0;for(let c=0;c<=this.n;c++){let u=c/this.n,f=t.x+r.x*u,d=t.y+r.y*u-4*n*u*(1-u),h=t.z+r.z*u;for(let p=0;p<=5;p++){let M=p/5*6.283,m=Math.cos(M)*this.r,g=Math.sin(M)*this.r;s.setXYZ(l++,f+a.x*m+o.x*g,d+a.y*m+o.y*g,h+a.z*m+o.z*g)}}s.needsUpdate=!0,this.g.computeVertexNormals()}};function Tf({scene:i,S:t,E_:e,W:n,actor:s,tr:r,sm:a,lerp:o,hash01:l,dropT:c,allT:u,reachT:f,grabs:d,DUR:h,trip:p,fallT:M}){let m=(Q,dt=.85)=>new Ne({color:Q,roughness:dt}),g=[],_=(Q,dt)=>Mt=>Mt>=Q&&Mt<dt,S=t[23]-.02,y=n(11,7)+.1,w=[[0,!0],[y,!1],[S,!0]],b=(Q,dt,Mt,Ct,ie)=>{let Qt=[],Ft=ie,Ut=-Ct*.5;for(;Ut<t[24];)Qt.push([Ut,Ft?Mt:dt,0,Q+(Ft?.8:0),Ft?90:-90]),Ut+=Ct,Qt.push([Ut,Ft?dt:Mt,0,Q+(Ft?.8:0),Ft?90:-90,0,0,"l"]),Qt.push([Ut+.25,Ft?dt:Mt,0,Q+(Ft?0:.8),Ft?-90:90]),Ut+=.25,Ft^=1;return Qt.filter(oe=>oe[0]<t[24]-.1)},x=[["wa","lady",-12.4,10.5,-8,5.2,0],["wb","man",-14.2,-7.5,15,6.1,0]].map(([Q,dt,Mt,Ct,ie,Qt,Ft])=>{let Ut=b(Mt,Ct,ie,Qt,Ft),oe=Ut[Ut.length-1];return s(Q,{def:dt,vis:w,pos:[...Ut,[t[26],oe[1],0,oe[3],0],[t[26]+1.3,oe[1]>0?21:-10,0,-8,30],[t[38]+.1,oe[1]>0?21:-10,0,-8,30],[t[38]+1.8,oe[1]>0?9:-8,0,-3,0],[h,oe[1]>0?9:-8,0,-3,0]],pose:[[0,{Ra:150,Rr:6}],[t[23],{Ra:150,Rr:6}],[n(23,7),{Ra:165,La:150,hp:-25}],[t[24],{Ra:120,La:120}],[c+.3,{Ra:60,La:60,Lr:40,Rr:40}],[t[26],{Ra:160,La:160,Lr:25,Rr:25}],[t[27],{hp:-30}],[u,{Ra:160,La:160,hp:-30}],[t[34],{hp:-30}],...Array.from({length:16},(te,re)=>[t[38]+.3+re*.27,{La:re%2?172:135,Ra:re%2?135:172,Lr:20,Rr:20}])],face:[[0,"happyArcs"],[t[23],"bigHappy"],[t[26],"nervous"],[u,"scream"],[t[35],"blank"],[t[38],"laugh"]]})});for(let Q=0;Q<3;Q++){let dt=[],Mt=7.6+Q*.5,Ct=(Qt,Ft,Ut)=>dt.push([Ft,-2+Math.cos(Qt)*Mt,0,-20+Math.sin(Qt)*Mt,-Qt*57.2958,0,0,Ut||"l"]);for(let Qt=0;Qt<t[11]+5;Qt+=.16)Ct(Qt*1.15+Q*.75,Qt);Ct((t[11]+5)*1.15+Q*.75,S-.01);for(let Qt=S;Qt<t[26];Qt+=.16)Ct(Qt*1.15+Q*.75,Qt);let ie=dt[dt.length-1];dt.push([h,ie[1],0,ie[3],ie[4]]),s("run"+Q,{def:["girl","kid2","post"][Q],sc:.66,vis:w,pos:dt,pose:[[0,{Ra:20,La:20}],[1.2+Q*.3,{Ra:140,La:140}],[2.2+Q*.3,{Ra:20,La:20}],[t[5],{Ra:30}],[t[5]+.8,{Ra:150}],[t[7],{Ra:20}],[t[23],{Ra:160,La:160}],[t[26],{Ra:150,La:150}],[t[27],{}],[u,{Ra:150,La:150}],[t[35],{}],...Array.from({length:16},(Qt,Ft)=>[t[38]+.3+Ft*.24,{La:Ft%2?172:130,Ra:Ft%2?130:172}])],face:[[0,"laugh"],[t[26],"scream"],[t[28],"worried"],[u,"scream"],[t[38],"laugh"]]})}let v=new ze(.95,20,16);v.scale(1,1.18,1);let C=["#d8433c","#e6b23a","#3f8fb8"];x.forEach((Q,dt)=>{for(let Mt=0;Mt<3;Mt++){let Ct=new $t(v,m(C[(Mt+dt)%3],.35));Ct.castShadow=!0;let ie=new $t(new Nn(.16,.25,8),Ct.material);ie.position.y=-1.2,Ct.add(ie),i.add(Ct);let Qt=new Ms(i,.035),Ft=n(23,6)+.15+Mt*.33+dt*.15,Ut=te=>{let re=Q.anchor.R.localToWorld(kt(0,-.5,0)),ye=te*1.3+Mt*2+dt;return re.add(kt(Math.sin(ye)*.5+(Mt-1)*1.15,5.2+Mt%2*1.1+Math.sin(ye*1.4)*.25,Math.cos(ye*.9)*.5))},oe=null;g.push(te=>{let re=Q.av.root.visible&&te<Ft+7;if(Ct.visible=re,Qt.m.visible=re&&te<Ft,!re)return;let ye=Ut(Math.min(te,Ft));if(te>=Ft){let ue=te-Ft;ye.add(kt(Math.sin(ue*1.1+Mt)*1.4,ue*ue*1.1+ue*2.2,-ue*.9))}if(Ct.position.copy(ye),Ct.rotation.z=Math.sin(te*1.7+Mt)*.12,te<Ft){let ue=Q.anchor.R.localToWorld(kt(0,-.5,0));Qt.set(ue,ye.clone().add(kt(0,-1.25,0)),.25)}})}});let A=(()=>{let Q=new Ve;return Q.setAttribute("position",new ae([0,0,.32,0,0,-.3,1.25,0,-.22,0,0,.32,1.25,0,-.22,1,0,.12],3)),Q.computeVertexNormals(),Q})(),P=new Ne({color:"#2b2f3a",roughness:.9,side:fn}),L=new Nn(.17,1.1,7);L.rotateX(Math.PI/2);let H=Q=>{let dt=0;for(let Mt of[n(0,8),p+.7,...d.map(Ct=>Ct[0]),u,n(39,4)]){let Ct=(Q-Mt)/2.4;Ct>0&&Ct<1&&(dt=Math.max(dt,a(Ct*6)*(1-a(Ct))))}return dt};for(let Q=0;Q<24;Q++){let dt=Q>=11,Mt=new Me,Ct=new $t(A,P),ie=new $t(A,P);ie.scale.x=-1,Mt.add(new $t(L,P),Ct,ie),i.add(Mt),Mt.scale.setScalar(dt?2.6:1.15);let Qt=Q*2.39996,Ft=(dt?.22:.5)*(1+l(Q,91)*.35),Ut=(dt?36:11)+l(Q,92)*(dt?16:7),oe=(dt?126:37)+l(Q,93)*(dt?34:9),te=(re,ye)=>{let ue=Qt+re*Ft,G=Ut*(1+ye*.55);return kt((dt?0:-16)+Math.cos(ue)*G,oe+Math.sin(re*.8+Q*1.7)*(dt?4:1.3)+ye*(dt?9:6),(dt?-40:-21)+Math.sin(ue)*G*(dt?.8:1))};g.push(re=>{let ye=H(re),ue=te(re,ye),G=te(re+.05,H(re+.05));Mt.position.copy(ue),Mt.lookAt(G);let We=Math.sin(re*(dt?9:15)+Q*2.1),be=.5+.5*Math.sin(re*.7+Q);Ct.rotation.z=(.2+We*.75)*(.35+.65*be),ie.rotation.z=-Ct.rotation.z,Mt.visible=!(re>t[14]-.1&&re<t[18]&&!dt)})}let I=new Me,V=m("#e08a3a",.95),q=m("#f6e6cc",.95),Y=m("#241a16",.6),et=m("#c8322c",.8),W=(Q,dt,Mt,Ct,ie,Qt,Ft,Ut=I)=>{let oe=new $t(new Ue(Q,dt,Mt),Ct);return oe.position.set(ie,Qt,Ft),oe.castShadow=!0,Ut.add(oe),oe},Z=new Me;I.add(Z),Z.position.set(0,.95,0),W(.72,.68,1.6,V,0,0,0,Z);for(let Q of[-.5,-.1,.3])W(.74,.5,.14,m("#b8622a",.95),0,.11,Q,Z);W(.76,.14,.2,et,0,.18,.78,Z);let K=new Me;K.position.set(0,.42,.95),Z.add(K),W(.86,.74,.7,V,0,.1,.1,K),W(.42,.3,.14,q,0,-.08,.48,K),W(.12,.09,.06,Y,0,.02,.57,K);let yt=[-.22,.22].map(Q=>W(.12,.2,.05,Y,Q,.2,.46,K));for(let Q of[-.27,.27]){let dt=new $t(new Nn(.19,.36,4),V);dt.rotation.y=Math.PI/4,dt.position.set(Q,.62,.05),K.add(dt)}let Rt=[[-.24,.55],[.24,.55],[-.24,-.55],[.24,-.55]].map(([Q,dt])=>{let Mt=new Me;return Mt.position.set(Q,.72,dt),I.add(Mt),W(.22,.72,.24,V,0,-.34,0,Mt),W(.24,.14,.3,q,0,-.66,.03,Mt),Mt}),tt=[];{let Q=Z;for(let dt=0;dt<5;dt++){let Mt=new Me;Mt.position.set(0,dt?.34:.2,dt?0:-.8),Q.add(Mt),W(.17,.38,.17,dt>3?q:V,0,.17,0,Mt),tt.push(Mt),Q=Mt}}i.add(I),I.scale.setScalar(1.05);let gt=r([[0,[9.4,15.2,-70]],[t[1],[9.4,15.2,-70]],[t[3]-.2,[9.4,15.2,-70]],[t[4]-.3,[4.6,20.5,-60]],[n(4,13)-.3,[3.9,22.6,-70]],[t[5]+.1,[9,17,60]],[t[6]-.1,[9.5,3.4,160]],[t[7]+.4,[14.4,.9,150]],[p-.2,[16.6,4.6,100]],[p+.5,[15.2,7.6,20]],[t[9]+.2,[11.6,1.6,-60]],[t[11],[11.6,1.6,-60]],[t[12],[-10.6,-8.4,-100]],[t[17],[-10.6,-8.4,-120]],[t[18]+.3,[-12.2,-9.6,-100]],[t[18]+1.1,[-13.7,-10.2,-60]],[S-.02,[-13.7,-10.2,-40]],[S,[3.1,12.2,-25]],[t[26],[3.1,12.2,-25]],[t[27],[3.1,12.2,-40]],[t[30],[3.1,12.2,-40]],[t[32]+.2,[3.1,12.2,-120]],[e[32]+.4,[-3.6,1.6,-110]],[t[36]+.2,[-3.6,1.6,-60]],[t[36]+1.6,[-3.9,12.6,120]],[h,[-3.9,12.6,110]]]),xt=[[t[0]-1,t[3]-.2],[t[9]+.2,t[11]+.2],[t[12],t[17]-.1],[t[18]+1,S-.05],[S+.5,c-.1],[t[27],t[30]],[t[34],t[36]],[t[36]+1.7,t[38]]],Nt=[[n(0,8),2.2,.6],[n(4,13)-.05,2,.55],[p+.55,2.6,.6],[M+.2,1.2,.45],[c,1.4,.5],[d[2][0],1.9,.55],[u+.3,2.3,.6],[t[33]+.1,1.5,.5],[t[38]+.7,1.5,.45],[t[38]+1.3,1.5,.45],[t[38]+1.9,1.5,.45]],it=Math.ceil(h*25)+2,It=new Float32Array(it);for(let Q=1;Q<it;Q++){let dt=gt((Q-1)/25),Mt=gt(Q/25),Ct=Math.hypot(dt[0]-Mt[0],dt[1]-Mt[1]);It[Q]=It[Q-1]+(Ct<4?Ct:0)}let ne=new Ms(i,.03,"#c8322c");return g.push(Q=>{let dt=gt(Q),Mt=Math.min(it-2,Math.max(0,Q*25)),Ct=Math.floor(Mt),ie=o(It[Ct],It[Ct+1],Mt-Ct),Qt=(It[Math.min(it-1,Ct+2)]-It[Math.max(0,Ct-1)])*25/3,Ft=Math.min(1,Qt/4)*(Math.abs(Q-S)<.12?0:1),Ut=0;for(let[ce,mt]of xt)Ut=Math.max(Ut,a((Q-ce)/.3)*(1-a((Q-mt+.25)/.25)));Q>S&&Q<S+.5&&(Ut=Math.max(Ut,1));let oe=0,te=0;for(let[ce,mt,ge]of Nt){let Ht=(Q-ce)/ge;Ht>0&&Ht<1&&(oe=Math.max(oe,4*mt*Ht*(1-Ht)),te=Math.sin(Ht*Math.PI))}Ut*=1-te,I.position.set(dt[0],oe,dt[1]);let re=gt(Q+.06),ye=re[0]-dt[0],ue=re[1]-dt[1],G=dt[2]*Math.PI/180;if(Ft>.02){let ce=Math.atan2(ye,ue)-G;ce=Math.atan2(Math.sin(ce),Math.cos(ce)),G+=ce*a(Ft*1.4)}I.rotation.y=G;let We=ie*1.9;Rt.forEach((ce,mt)=>{let ge=Math.sin(We+(mt===0||mt===3?0:Math.PI));ce.rotation.x=ge*.75*Ft+(mt<2?-.5:.5)*te*1.3+(mt>1?-Ut*1.35:0),ce.position.y=.72+(mt>1?-Ut*.42:0)}),Z.rotation.x=-Ut*.62-te*.15,Z.position.y=.95+Math.abs(Math.sin(We))*.07*Ft-Ut*.06,K.rotation.x=Ut*.6-te*.3+Math.sin(Q*1.3)*.05,K.rotation.y=Math.sin(Q*.7)*.45*(1-Ft),K.rotation.z=Math.sin(Q*.9+1)*.08,tt.forEach((ce,mt)=>{ce.rotation.x=(mt?-.05:-.75)+Math.sin(Q*3-mt*.6)*.1+te*.2,ce.rotation.z=Math.sin(Q*2.6-mt*.55)*.22});let be=Math.floor(Q*12)%37<2;yt.forEach(ce=>ce.scale.y=be?.15:1+te*.5),ne.m.visible=Q<n(4,13)-.4&&Q>=0,ne.m.visible&&ne.set(I.localToWorld(kt(0,1.15,.8)),kt(10.5,.15,18.2),.5)}),Q=>g.forEach(dt=>dt(Q))}var ts={dur:108.943375,sent:[[.12,2.8153333333333332],[2.9953333333333334,6.497708333333334],[6.677708333333333,8.420041666666666],[8.600041666666666,10.176041666666666],[10.356041666666666,13.858416666666667],[14.158416666666666,16.426583333333333],[16.606583333333333,17.873874999999998],[18.053874999999998,19.818416666666664],[19.998416666666664,21.56708333333333],[21.81708333333333,22.86245833333333],[23.262458333333328,24.704458333333328],[24.884458333333328,27.02970833333333],[27.209708333333328,32.132999999999996],[32.312999999999995,33.37325],[33.72324999999999,36.00095833333333],[36.18095833333333,37.168],[37.568,38.445166666666665],[39.04516666666667,41.81758333333333],[42.31758333333333,43.69870833333333],[43.87870833333333,46.86687499999999],[47.166875,48.9815],[49.1615,53.35129166666666],[53.53129166666666,55.20029166666666],[55.65029166666666,59.13116666666666],[59.31116666666666,61.18454166666666],[61.36454166666666,65.52374999999999],[65.70375,70.25716666666666],[70.43716666666667,72.98],[73.38000000000001,75.139875],[75.48987500000001,77.21983333333334],[77.71983333333334,79.28158333333334],[79.58158333333334,83.21908333333334],[83.39908333333334,85.18025],[85.53025000000001,85.89975000000001],[86.69975000000001,90.86508333333335],[91.04508333333334,92.34150000000001],[92.6915,95.09016666666668],[95.49016666666667,98.378375],[98.878375,102.41125000000001],[103.06125,104.853875],[105.353875,107.763375]],words:[{w:"In",s:0,t:.12},{w:"this",s:0,t:.197},{w:"town,",s:0,t:.337},{w:"if",s:0,t:.777},{w:"you",s:0,t:.957},{w:"drop",s:0,t:1.037},{w:"something,",s:0,t:1.217},{w:"the",s:0,t:1.857},{w:"giant",s:0,t:1.907},{w:"keeps",s:0,t:2.197},{w:"it.",s:0,t:2.497},{w:"He",s:1,t:2.995},{w:"stands",s:1,t:3.068},{w:"behind",s:1,t:3.248},{w:"our",s:1,t:3.588},{w:"houses,",s:1,t:3.788},{w:"head",s:1,t:4.308},{w:"in",s:1,t:4.528},{w:"the",s:1,t:4.648},{w:"clouds,",s:1,t:4.708},{w:"always",s:1,t:5.308},{w:"watching",s:1,t:5.588},{w:"the",s:1,t:5.888},{w:"ground.",s:1,t:6.048},{w:"Drop",s:2,t:6.678},{w:"a",s:2,t:6.859},{w:"spoon,",s:2,t:6.979},{w:"and",s:2,t:7.459},{w:"it's",s:2,t:7.619},{w:"his",s:2,t:7.759},{w:"spoon.",s:2,t:7.919},{w:"Lose",s:3,t:8.6},{w:"your",s:3,t:8.718},{w:"hat,",s:3,t:8.878},{w:"and",s:3,t:9.218},{w:"it's",s:3,t:9.418},{w:"his",s:3,t:9.558},{w:"hat.",s:3,t:9.718},{w:"Even",s:4,t:10.356},{w:"one",s:4,t:10.6},{w:"tiny",s:4,t:10.84},{w:"coin.",s:4,t:11.22},{w:"His",s:4,t:11.94},{w:"hand",s:4,t:12.08},{w:"comes",s:4,t:12.34},{w:"down,",s:4,t:12.52},{w:"and",s:4,t:12.78},{w:"it's",s:4,t:13.18},{w:"gone.",s:4,t:13.34},{w:"So",s:5,t:14.158},{w:"everybody",s:5,t:14.257},{w:"here",s:5,t:14.517},{w:"ties",s:5,t:14.857},{w:"everything",s:5,t:15.057},{w:"on",s:5,t:15.457},{w:"with",s:5,t:15.737},{w:"string.",s:5,t:15.877},{w:"Our",s:6,t:16.607},{w:"hats.",s:6,t:16.723},{w:"Our",s:6,t:17.243},{w:"cups.",s:6,t:17.363},{w:"The",s:7,t:18.054},{w:"baker",s:7,t:18.12},{w:"tied",s:7,t:18.32},{w:"every",s:7,t:18.58},{w:"single",s:7,t:18.96},{w:"bun.",s:7,t:19.26},{w:"Then",s:8,t:19.998},{w:"one",s:8,t:20.083},{w:"day,",s:8,t:20.243},{w:"the",s:8,t:20.683},{w:"baker",s:8,t:20.783},{w:"tripped.",s:8,t:21.023},{w:"Now",s:9,t:21.817},{w:"we",s:9,t:21.954},{w:"don't",s:9,t:22.094},{w:"have",s:9,t:22.254},{w:"a",s:9,t:22.334},{w:"baker.",s:9,t:22.414},{w:"Because",s:10,t:23.262},{w:"falling",s:10,t:23.417},{w:"counts",s:10,t:23.757},{w:"as",s:10,t:24.057},{w:"dropping.",s:10,t:24.237},{w:"Every",s:11,t:24.884},{w:"night,",s:11,t:25.03},{w:"my",s:11,t:25.45},{w:"dad",s:11,t:25.59},{w:"climbs",s:11,t:25.79},{w:"up",s:11,t:26.01},{w:"to",s:11,t:26.29},{w:"wind",s:11,t:26.43},{w:"the",s:11,t:26.59},{w:"town",s:11,t:26.75},{w:"clock.",s:11,t:26.93},{w:"And",s:12,t:27.307},{w:"every",s:12,t:27.867},{w:"night,",s:12,t:28.127},{w:"I",s:12,t:28.567},{w:"jump",s:12,t:28.707},{w:"off",s:12,t:28.907},{w:"the",s:12,t:29.087},{w:"last",s:12,t:29.227},{w:"three",s:12,t:29.407},{w:"steps,",s:12,t:29.667},{w:"he",s:12,t:30.287},{w:"catches",s:12,t:30.387},{w:"me,",s:12,t:30.567},{w:"and",s:12,t:30.947},{w:"he",s:12,t:31.127},{w:"says,",s:12,t:31.227},{w:"got",s:12,t:31.707},{w:"you.",s:12,t:31.827},{w:"He",s:13,t:32.313},{w:"has",s:13,t:32.396},{w:"never",s:13,t:32.496},{w:"dropped",s:13,t:32.756},{w:"me.",s:13,t:33.016},{w:"But",s:14,t:33.723},{w:"on",s:14,t:33.791},{w:"Tuesday",s:14,t:33.891},{w:"it",s:14,t:34.291},{w:"rained,",s:14,t:34.471},{w:"and",s:14,t:34.991},{w:"the",s:14,t:35.131},{w:"ladder",s:14,t:35.191},{w:"was",s:14,t:35.371},{w:"wet.",s:14,t:35.591},{w:"I",s:15,t:36.181},{w:"heard",s:15,t:36.27},{w:"one",s:15,t:36.41},{w:"squeak.",s:15,t:36.59},{w:"And",s:16,t:37.568},{w:"Dad",s:16,t:37.652},{w:"fell.",s:16,t:37.832},{w:"I",s:17,t:39.045},{w:"held",s:17,t:39.169},{w:"out",s:17,t:39.349},{w:"my",s:17,t:39.489},{w:"arms,",s:17,t:39.609},{w:"but",s:17,t:39.889},{w:"the",s:17,t:40.249},{w:"giant's",s:17,t:40.329},{w:"hand",s:17,t:40.709},{w:"got",s:17,t:40.909},{w:"there",s:17,t:41.109},{w:"first.",s:17,t:41.269},{w:"That",s:18,t:42.318},{w:"night,",s:18,t:42.413},{w:"nobody",s:18,t:42.873},{w:"caught",s:18,t:43.093},{w:"me.",s:18,t:43.393},{w:"So",s:19,t:43.879},{w:"I",s:19,t:43.979},{w:"sat",s:19,t:44.079},{w:"there",s:19,t:44.239},{w:"and",s:19,t:44.539},{w:"watched",s:19,t:44.719},{w:"him.",s:19,t:44.919},{w:"And",s:19,t:45.419},{w:"I",s:19,t:45.619},{w:"saw",s:19,t:45.719},{w:"something",s:19,t:45.899},{w:"strange.",s:19,t:46.139},{w:"The",s:20,t:47.167},{w:"giant",s:20,t:47.227},{w:"never",s:20,t:47.507},{w:"puts",s:20,t:47.807},{w:"anything",s:20,t:48.047},{w:"down.",s:20,t:48.307},{w:"Spoons,",s:21,t:49.173},{w:"hats,",s:21,t:49.913},{w:"our",s:21,t:50.433},{w:"baker,",s:21,t:50.493},{w:"my",s:21,t:51.033},{w:"dad.",s:21,t:51.173},{w:"All",s:21,t:51.773},{w:"in",s:21,t:52.073},{w:"just",s:21,t:52.213},{w:"two",s:21,t:52.393},{w:"hands.",s:21,t:52.713},{w:"So",s:22,t:53.531},{w:"what",s:22,t:53.623},{w:"happens",s:22,t:53.763},{w:"when",s:22,t:53.983},{w:"he",s:22,t:54.163},{w:"runs",s:22,t:54.263},{w:"out",s:22,t:54.403},{w:"of",s:22,t:54.603},{w:"hands?",s:22,t:54.683},{w:"In",s:23,t:55.65},{w:"the",s:23,t:55.727},{w:"morning,",s:23,t:55.787},{w:"I",s:23,t:56.267},{w:"gave",s:23,t:56.387},{w:"everybody",s:23,t:56.487},{w:"scissors.",s:23,t:56.927},{w:"Snip.",s:23,t:57.227},{w:"Snip.",s:23,t:58.167},{w:"Snip.",s:23,t:58.647},{w:"And",s:24,t:59.311},{w:"on",s:24,t:59.405},{w:"three,",s:24,t:59.505},{w:"the",s:24,t:60.125},{w:"whole",s:24,t:60.185},{w:"town",s:24,t:60.365},{w:"dropped",s:24,t:60.665},{w:"everything.",s:24,t:60.965},{w:"Hats.",s:25,t:62.075},{w:"Cups.",s:25,t:62.655},{w:"Forty",s:25,t:62.865},{w:"teapots.",s:25,t:63.495},{w:"The",s:25,t:64.295},{w:"mayor",s:25,t:64.375},{w:"dropped",s:25,t:64.575},{w:"his",s:25,t:64.815},{w:"piano.",s:25,t:64.995},{w:"The",s:26,t:65.704},{w:"giant",s:26,t:65.773},{w:"went",s:26,t:66.033},{w:"crazy.",s:26,t:66.253},{w:"He",s:26,t:67.013},{w:"grabbed,",s:26,t:67.133},{w:"and",s:26,t:67.373},{w:"grabbed,",s:26,t:67.813},{w:"until",s:26,t:68.093},{w:"things",s:26,t:68.593},{w:"stuck",s:26,t:68.853},{w:"out",s:26,t:69.133},{w:"between",s:26,t:69.293},{w:"his",s:26,t:69.533},{w:"fingers.",s:26,t:69.693},{w:"Then",s:27,t:70.437},{w:"I",s:27,t:70.522},{w:"took",s:27,t:70.622},{w:"off",s:27,t:70.802},{w:"one",s:27,t:70.942},{w:"little",s:27,t:71.182},{w:"red",s:27,t:71.422},{w:"mitten,",s:27,t:71.642},{w:"and",s:27,t:72.202},{w:"I",s:27,t:72.282},{w:"let",s:27,t:72.402},{w:"go.",s:27,t:72.582},{w:"He",s:28,t:73.38},{w:"looked",s:28,t:73.45},{w:"at",s:28,t:73.61},{w:"the",s:28,t:73.75},{w:"mitten.",s:28,t:73.83},{w:"He",s:28,t:74.31},{w:"looked",s:28,t:74.49},{w:"at",s:28,t:74.59},{w:"his",s:28,t:74.75},{w:"hands.",s:28,t:74.85},{w:"And",s:29,t:75.49},{w:"he",s:29,t:75.92},{w:"couldn't",s:29,t:76},{w:"help",s:29,t:76.28},{w:"it.",s:29,t:76.42},{w:"He",s:29,t:76.8},{w:"reached.",s:29,t:76.94},{w:"And",s:30,t:77.787},{w:"everything",s:30,t:78.167},{w:"fell.",s:30,t:78.567},{w:"Spoons,",s:31,t:79.619},{w:"hats,",s:31,t:80.239},{w:"the",s:31,t:80.779},{w:"baker,",s:31,t:80.899},{w:"and",s:31,t:81.399},{w:"right",s:31,t:81.619},{w:"at",s:31,t:81.819},{w:"the",s:31,t:81.939},{w:"top,",s:31,t:82.019},{w:"my",s:31,t:82.479},{w:"dad.",s:31,t:82.639},{w:"I",s:32,t:83.399},{w:"ran,",s:32,t:83.529},{w:"and",s:32,t:84.049},{w:"I",s:32,t:84.169},{w:"held",s:32,t:84.229},{w:"out",s:32,t:84.429},{w:"my",s:32,t:84.569},{w:"arms.",s:32,t:84.709},{w:"Got",s:33,t:85.53},{w:"you.",s:33,t:85.65},{w:"The",s:34,t:86.7},{w:"giant",s:34,t:87.21},{w:"reached",s:34,t:87.49},{w:"down",s:34,t:87.71},{w:"to",s:34,t:88.03},{w:"take",s:34,t:88.15},{w:"him",s:34,t:88.35},{w:"back.",s:34,t:88.43},{w:"No,",s:34,t:89.03},{w:"I",s:34,t:89.47},{w:"said.",s:34,t:89.57},{w:"You",s:34,t:90.03},{w:"dropped",s:34,t:90.21},{w:"him.",s:34,t:90.47},{w:"And",s:35,t:91.045},{w:"that",s:35,t:91.129},{w:"was",s:35,t:91.329},{w:"his",s:35,t:91.469},{w:"own",s:35,t:91.609},{w:"rule.",s:35,t:91.849},{w:"He",s:36,t:92.692},{w:"looked",s:36,t:92.77},{w:"at",s:36,t:92.89},{w:"his",s:36,t:93.03},{w:"big",s:36,t:93.15},{w:"empty",s:36,t:93.37},{w:"hands,",s:36,t:93.79},{w:"so",s:36,t:94.09},{w:"sad.",s:36,t:94.47},{w:"So",s:37,t:95.49},{w:"I",s:37,t:95.578},{w:"picked",s:37,t:95.678},{w:"up",s:37,t:95.838},{w:"my",s:37,t:95.998},{w:"mitten.",s:37,t:96.138},{w:"I",s:37,t:96.638},{w:"didn't",s:37,t:96.858},{w:"drop",s:37,t:97.018},{w:"it.",s:37,t:97.178},{w:"I",s:37,t:97.518},{w:"gave",s:37,t:97.678},{w:"it",s:37,t:97.858},{w:"to",s:37,t:98.038},{w:"him.",s:37,t:98.118},{w:"Now",s:38,t:98.878},{w:"he",s:38,t:98.994},{w:"wears",s:38,t:99.154},{w:"it",s:38,t:99.294},{w:"on",s:38,t:99.454},{w:"his",s:38,t:99.534},{w:"littlest",s:38,t:99.634},{w:"finger,",s:38,t:99.934},{w:"and",s:38,t:100.594},{w:"nobody",s:38,t:100.654},{w:"ties",s:38,t:100.914},{w:"anything",s:38,t:101.214},{w:"on",s:38,t:101.594},{w:"anymore.",s:38,t:101.854},{w:"But",s:39,t:103.061},{w:"last",s:39,t:103.148},{w:"night,",s:39,t:103.308},{w:"the",s:39,t:103.788},{w:"giant",s:39,t:103.948},{w:"tripped.",s:39,t:104.228},{w:"And",s:40,t:105.354},{w:"something",s:40,t:105.423},{w:"much,",s:40,t:105.683},{w:"much",s:40,t:106.363},{w:"bigger",s:40,t:106.483},{w:"reached",s:40,t:106.883},{w:"down.",s:40,t:107.143}],anc:[{w:"In",s:0,t:.12},{w:"this",s:0,t:.197},{w:"town,",s:0,t:.337},{w:"if",s:0,t:.777},{w:"you",s:0,t:.957},{w:"drop",s:0,t:1.037},{w:"something,",s:0,t:1.217},{w:"the",s:0,t:1.857},{w:"giant",s:0,t:1.907},{w:"keeps",s:0,t:2.197},{w:"it.",s:0,t:2.497},{w:"He",s:1,t:2.995},{w:"stands",s:1,t:3.068},{w:"behind",s:1,t:3.248},{w:"our",s:1,t:3.588},{w:"houses",s:1,t:3.788},{w:"with",s:1,t:3.961},{w:"his",s:1,t:4.135},{w:"head",s:1,t:4.308},{w:"in",s:1,t:4.528},{w:"the",s:1,t:4.648},{w:"clouds,",s:1,t:4.708},{w:"and",s:1,t:4.884},{w:"he",s:1,t:5.06},{w:"never",s:1,t:5.236},{w:"stops",s:1,t:5.412},{w:"watching",s:1,t:5.588},{w:"the",s:1,t:5.888},{w:"ground.",s:1,t:6.048},{w:"Drop",s:2,t:6.678},{w:"a",s:2,t:6.859},{w:"spoon,",s:2,t:6.979},{w:"and",s:2,t:7.459},{w:"it's",s:2,t:7.619},{w:"his",s:2,t:7.759},{w:"spoon.",s:2,t:7.919},{w:"Lose",s:3,t:8.6},{w:"your",s:3,t:8.718},{w:"hat,",s:3,t:8.878},{w:"and",s:3,t:9.218},{w:"it's",s:3,t:9.418},{w:"his",s:3,t:9.558},{w:"hat.",s:3,t:9.718},{w:"It",s:4,t:10.537},{w:"doesn't",s:4,t:10.737},{w:"matter",s:4,t:10.938},{w:"how",s:4,t:11.138},{w:"small",s:4,t:11.339},{w:"it",s:4,t:11.539},{w:"is.",s:4,t:11.74},{w:"His",s:4,t:11.94},{w:"hand",s:4,t:12.08},{w:"comes",s:4,t:12.34},{w:"down,",s:4,t:12.52},{w:"and",s:4,t:12.78},{w:"it's",s:4,t:13.18},{w:"gone.",s:4,t:13.34},{w:"So",s:5,t:14.158},{w:"everybody",s:5,t:14.257},{w:"here",s:5,t:14.517},{w:"ties",s:5,t:14.857},{w:"everything",s:5,t:15.057},{w:"on",s:5,t:15.457},{w:"with",s:5,t:15.737},{w:"string.",s:5,t:15.877},{w:"We",s:6,t:16.593},{w:"tie",s:6,t:16.6},{w:"our",s:6,t:16.607},{w:"hats.",s:6,t:16.723},{w:"We",s:6,t:16.896},{w:"tie",s:6,t:17.07},{w:"our",s:6,t:17.243},{w:"cups.",s:6,t:17.363},{w:"The",s:7,t:18.054},{w:"baker",s:7,t:18.12},{w:"tied",s:7,t:18.32},{w:"a",s:7,t:18.385},{w:"string",s:7,t:18.45},{w:"to",s:7,t:18.515},{w:"every",s:7,t:18.58},{w:"single",s:7,t:18.96},{w:"bun.",s:7,t:19.26},{w:"Then",s:8,t:19.998},{w:"one",s:8,t:20.083},{w:"day,",s:8,t:20.243},{w:"the",s:8,t:20.683},{w:"baker",s:8,t:20.783},{w:"tripped.",s:8,t:21.023},{w:"Now",s:9,t:21.817},{w:"we",s:9,t:21.954},{w:"don't",s:9,t:22.094},{w:"have",s:9,t:22.254},{w:"a",s:9,t:22.334},{w:"baker.",s:9,t:22.414},{w:"Because",s:10,t:23.262},{w:"falling",s:10,t:23.417},{w:"over",s:10,t:23.587},{w:"counts",s:10,t:23.757},{w:"as",s:10,t:24.057},{w:"dropping.",s:10,t:24.237},{w:"Every",s:11,t:24.884},{w:"night,",s:11,t:25.03},{w:"my",s:11,t:25.45},{w:"dad",s:11,t:25.59},{w:"climbs",s:11,t:25.79},{w:"up",s:11,t:26.01},{w:"to",s:11,t:26.29},{w:"wind",s:11,t:26.43},{w:"the",s:11,t:26.59},{w:"town",s:11,t:26.75},{w:"clock.",s:11,t:26.93},{w:"And",s:12,t:27.307},{w:"every",s:12,t:27.867},{w:"night,",s:12,t:28.127},{w:"I",s:12,t:28.567},{w:"jump",s:12,t:28.707},{w:"off",s:12,t:28.907},{w:"the",s:12,t:29.087},{w:"last",s:12,t:29.227},{w:"three",s:12,t:29.407},{w:"steps,",s:12,t:29.667},{w:"and",s:12,t:29.977},{w:"he",s:12,t:30.287},{w:"catches",s:12,t:30.387},{w:"me,",s:12,t:30.567},{w:"and",s:12,t:30.947},{w:"he",s:12,t:31.127},{w:"says,",s:12,t:31.227},{w:"got",s:12,t:31.707},{w:"you.",s:12,t:31.827},{w:"He",s:13,t:32.313},{w:"has",s:13,t:32.396},{w:"never",s:13,t:32.496},{w:"dropped",s:13,t:32.756},{w:"me.",s:13,t:33.016},{w:"Not",s:13,t:33.135},{w:"once.",s:13,t:33.254},{w:"But",s:14,t:33.723},{w:"on",s:14,t:33.791},{w:"Tuesday",s:14,t:33.891},{w:"it",s:14,t:34.291},{w:"rained,",s:14,t:34.471},{w:"and",s:14,t:34.991},{w:"the",s:14,t:35.131},{w:"ladder",s:14,t:35.191},{w:"was",s:14,t:35.371},{w:"wet.",s:14,t:35.591},{w:"I",s:15,t:36.181},{w:"heard",s:15,t:36.27},{w:"one",s:15,t:36.41},{w:"squeak.",s:15,t:36.59},{w:"And",s:16,t:37.568},{w:"Dad",s:16,t:37.652},{w:"fell.",s:16,t:37.832},{w:"I",s:17,t:39.045},{w:"held",s:17,t:39.169},{w:"out",s:17,t:39.349},{w:"my",s:17,t:39.489},{w:"arms,",s:17,t:39.609},{w:"but",s:17,t:39.889},{w:"the",s:17,t:40.249},{w:"giant's",s:17,t:40.329},{w:"hand",s:17,t:40.709},{w:"got",s:17,t:40.909},{w:"there",s:17,t:41.109},{w:"first.",s:17,t:41.269},{w:"That",s:18,t:42.318},{w:"night,",s:18,t:42.413},{w:"there",s:18,t:42.566},{w:"was",s:18,t:42.72},{w:"nobody",s:18,t:42.873},{w:"to",s:18,t:43.046},{w:"catch",s:18,t:43.22},{w:"me.",s:18,t:43.393},{w:"So",s:19,t:43.879},{w:"I",s:19,t:43.979},{w:"sat",s:19,t:44.079},{w:"on",s:19,t:44.171},{w:"the",s:19,t:44.263},{w:"bottom",s:19,t:44.355},{w:"step,",s:19,t:44.447},{w:"and",s:19,t:44.539},{w:"I",s:19,t:44.629},{w:"watched",s:19,t:44.719},{w:"him.",s:19,t:44.919},{w:"And",s:19,t:45.419},{w:"I",s:19,t:45.619},{w:"saw",s:19,t:45.719},{w:"something",s:19,t:45.899},{w:"strange.",s:19,t:46.139},{w:"The",s:20,t:47.167},{w:"giant",s:20,t:47.227},{w:"never",s:20,t:47.507},{w:"puts",s:20,t:47.807},{w:"anything",s:20,t:48.047},{w:"down.",s:20,t:48.307},{w:"The",s:21,t:49.157},{w:"spoons,",s:21,t:49.173},{w:"the",s:21,t:49.543},{w:"hats,",s:21,t:49.913},{w:"our",s:21,t:50.433},{w:"baker,",s:21,t:50.493},{w:"my",s:21,t:51.033},{w:"dad.",s:21,t:51.173},{w:"All",s:21,t:51.773},{w:"of",s:21,t:51.873},{w:"it,",s:21,t:51.973},{w:"in",s:21,t:52.073},{w:"just",s:21,t:52.213},{w:"two",s:21,t:52.393},{w:"hands.",s:21,t:52.713},{w:"So",s:22,t:53.531},{w:"what",s:22,t:53.623},{w:"happens",s:22,t:53.763},{w:"when",s:22,t:53.983},{w:"he",s:22,t:54.163},{w:"runs",s:22,t:54.263},{w:"out",s:22,t:54.403},{w:"of",s:22,t:54.603},{w:"hands?",s:22,t:54.683},{w:"In",s:23,t:55.65},{w:"the",s:23,t:55.727},{w:"morning,",s:23,t:55.787},{w:"I",s:23,t:56.267},{w:"gave",s:23,t:56.387},{w:"everybody",s:23,t:56.487},{w:"scissors.",s:23,t:56.927},{w:"Snip.",s:23,t:57.227},{w:"Snip.",s:23,t:58.167},{w:"Snip.",s:23,t:58.647},{w:"And",s:24,t:59.311},{w:"on",s:24,t:59.405},{w:"three,",s:24,t:59.505},{w:"the",s:24,t:60.125},{w:"whole",s:24,t:60.185},{w:"town",s:24,t:60.365},{w:"dropped",s:24,t:60.665},{w:"everything.",s:24,t:60.965},{w:"Hats.",s:25,t:62.075},{w:"Cups.",s:25,t:62.655},{w:"Forty",s:25,t:62.865},{w:"teapots.",s:25,t:63.495},{w:"The",s:25,t:64.295},{w:"mayor",s:25,t:64.375},{w:"dropped",s:25,t:64.575},{w:"his",s:25,t:64.815},{w:"piano.",s:25,t:64.995},{w:"The",s:26,t:65.704},{w:"giant",s:26,t:65.773},{w:"went",s:26,t:66.033},{w:"crazy.",s:26,t:66.253},{w:"He",s:26,t:67.013},{w:"grabbed,",s:26,t:67.133},{w:"and",s:26,t:67.373},{w:"he",s:26,t:67.593},{w:"grabbed,",s:26,t:67.813},{w:"until",s:26,t:68.093},{w:"things",s:26,t:68.593},{w:"were",s:26,t:68.773},{w:"sticking",s:26,t:68.953},{w:"out",s:26,t:69.133},{w:"between",s:26,t:69.293},{w:"his",s:26,t:69.533},{w:"fingers.",s:26,t:69.693},{w:"Then",s:27,t:70.437},{w:"I",s:27,t:70.522},{w:"took",s:27,t:70.622},{w:"off",s:27,t:70.802},{w:"one",s:27,t:70.942},{w:"little",s:27,t:71.182},{w:"red",s:27,t:71.422},{w:"mitten,",s:27,t:71.642},{w:"and",s:27,t:72.202},{w:"I",s:27,t:72.282},{w:"let",s:27,t:72.402},{w:"go.",s:27,t:72.582},{w:"He",s:28,t:73.38},{w:"looked",s:28,t:73.45},{w:"at",s:28,t:73.61},{w:"the",s:28,t:73.75},{w:"mitten.",s:28,t:73.83},{w:"He",s:28,t:74.31},{w:"looked",s:28,t:74.49},{w:"at",s:28,t:74.59},{w:"his",s:28,t:74.75},{w:"hands.",s:28,t:74.85},{w:"And",s:29,t:75.49},{w:"he",s:29,t:75.92},{w:"couldn't",s:29,t:76},{w:"help",s:29,t:76.28},{w:"it.",s:29,t:76.42},{w:"He",s:29,t:76.8},{w:"reached.",s:29,t:76.94},{w:"And",s:30,t:77.787},{w:"everything",s:30,t:78.167},{w:"fell.",s:30,t:78.567},{w:"Spoons,",s:31,t:79.619},{w:"hats,",s:31,t:80.239},{w:"the",s:31,t:80.779},{w:"baker,",s:31,t:80.899},{w:"and",s:31,t:81.399},{w:"right",s:31,t:81.619},{w:"at",s:31,t:81.819},{w:"the",s:31,t:81.939},{w:"very",s:31,t:81.979},{w:"top,",s:31,t:82.019},{w:"my",s:31,t:82.479},{w:"dad.",s:31,t:82.639},{w:"I",s:32,t:83.399},{w:"ran",s:32,t:83.529},{w:"faster",s:32,t:83.603},{w:"than",s:32,t:83.678},{w:"I",s:32,t:83.752},{w:"have",s:32,t:83.826},{w:"ever",s:32,t:83.9},{w:"run,",s:32,t:83.975},{w:"and",s:32,t:84.049},{w:"I",s:32,t:84.169},{w:"held",s:32,t:84.229},{w:"out",s:32,t:84.429},{w:"my",s:32,t:84.569},{w:"arms.",s:32,t:84.709},{w:"Got",s:33,t:85.53},{w:"you.",s:33,t:85.65},{w:"The",s:34,t:86.7},{w:"giant",s:34,t:87.21},{w:"reached",s:34,t:87.49},{w:"down",s:34,t:87.71},{w:"to",s:34,t:88.03},{w:"take",s:34,t:88.15},{w:"it",s:34,t:88.243},{w:"all",s:34,t:88.337},{w:"back.",s:34,t:88.43},{w:"No,",s:34,t:89.03},{w:"I",s:34,t:89.47},{w:"said.",s:34,t:89.57},{w:"You",s:34,t:90.03},{w:"dropped",s:34,t:90.21},{w:"it.",s:34,t:90.538},{w:"He",s:35,t:91.076},{w:"knew",s:35,t:91.126},{w:"the",s:35,t:91.177},{w:"rule.",s:35,t:91.228},{w:"It",s:35,t:91.278},{w:"was",s:35,t:91.329},{w:"his",s:35,t:91.469},{w:"rule.",s:35,t:91.849},{w:"He",s:36,t:92.692},{w:"looked",s:36,t:92.77},{w:"at",s:36,t:92.89},{w:"his",s:36,t:93.03},{w:"big",s:36,t:93.15},{w:"empty",s:36,t:93.37},{w:"hands,",s:36,t:93.79},{w:"and",s:36,t:93.865},{w:"he",s:36,t:93.94},{w:"looked",s:36,t:94.015},{w:"so",s:36,t:94.09},{w:"sad.",s:36,t:94.47},{w:"So",s:37,t:95.49},{w:"I",s:37,t:95.578},{w:"picked",s:37,t:95.678},{w:"up",s:37,t:95.838},{w:"my",s:37,t:95.998},{w:"mitten.",s:37,t:96.138},{w:"But",s:37,t:96.388},{w:"I",s:37,t:96.638},{w:"didn't",s:37,t:96.858},{w:"drop",s:37,t:97.018},{w:"it.",s:37,t:97.178},{w:"I",s:37,t:97.518},{w:"gave",s:37,t:97.678},{w:"it",s:37,t:97.858},{w:"to",s:37,t:98.038},{w:"him.",s:37,t:98.118},{w:"Now",s:38,t:98.878},{w:"he",s:38,t:98.994},{w:"wears",s:38,t:99.154},{w:"it",s:38,t:99.294},{w:"on",s:38,t:99.454},{w:"his",s:38,t:99.534},{w:"littlest",s:38,t:99.634},{w:"finger,",s:38,t:99.934},{w:"and",s:38,t:100.594},{w:"nobody",s:38,t:100.654},{w:"here",s:38,t:100.784},{w:"ties",s:38,t:100.914},{w:"anything",s:38,t:101.214},{w:"on",s:38,t:101.594},{w:"anymore.",s:38,t:101.854},{w:"But",s:39,t:103.061},{w:"last",s:39,t:103.148},{w:"night,",s:39,t:103.308},{w:"the",s:39,t:103.788},{w:"giant",s:39,t:103.948},{w:"tripped.",s:39,t:104.228},{w:"And",s:40,t:105.354},{w:"something",s:40,t:105.423},{w:"much,",s:40,t:105.683},{w:"much",s:40,t:106.363},{w:"bigger",s:40,t:106.483},{w:"reached",s:40,t:106.883},{w:"down.",s:40,t:107.143}]};var un=Math.PI/180,zn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ze=i=>(i=zn(i),i*i*(3-2*i)),je=(i,t,e)=>i+(t-i)*e,U=ts.sent.map(i=>i[0]),zt=ts.sent.map(i=>i[1]),_i=ts.dur,Wx=ts.sent.map((i,t)=>ts.anc.filter(e=>e.s===t)),ut=(i,t)=>{let e=Wx[i];return e[t<0?e.length+t:t].t},Xx={s:Ze,l:i=>zn(i),in:i=>zn(i)**2,out:i=>1-(1-zn(i))**2,back:i=>{i=zn(i);let t=1.6;return 1+(t+1)*(i-1)**3+t*(i-1)**2},step:i=>i>=1?1:0},ai=i=>t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<i[e][0]){let n=i[e-1],s=i[e],r=Xx[s[2]||"s"]((t-n[0])/(s[0]-n[0]));return Array.isArray(n[1])?n[1].map((a,o)=>je(a,s[1][o],r)):je(n[1],s[1],r)}return i[i.length-1][1]},Af=i=>t=>{let e=i[0][1];for(let n of i)n[0]<=t&&(e=n[1]);return e};function Rf(i,t,e){let n=document.createElement("canvas"),s=new ac({canvas:n,antialias:!1,preserveDrawingBuffer:!0});s.setPixelRatio(1),s.setSize(i*e.ss,t*e.ss,!1),s.shadowMap.enabled=!0,s.shadowMap.type=Tr;let r=new ia,a=new Tn(47,i/t,.35,4e3),o={toneMapping:"aces",exposure:1,bloom:{strength:.28,radius:.6,threshold:.92},...e.ao?{ao:{radius:1.6,intensity:.85}}:{},grade:{saturation:1.22,contrast:1.06,lift:[.012,.014,.022],gain:[1,1,1],gamma:1.04,vignette:.22}},l=Wh({top:"#4f86c6",horizon:"#d9e4ee",gradientHeight:.55,haze:"#e8e6e0",hazeHeight:.05,cloudLight:"#ffffff",cloudDark:"#a9b4c6",cloudCover:.5,cloudScale:1.3,cloudSeed:4},3e3);r.add(l),r.fog=new pr("#cfd8e2",.003);let c=new br("#cfe0ff","#8a7a64",1),u=new wr("#fff0d8",3);u.castShadow=!0,u.shadow.mapSize.set(e.sh,e.sh);let f=52;Object.assign(u.shadow.camera,{left:-f,right:f,top:f,bottom:-f,near:10,far:420}),u.shadow.bias=-6e-4,u.shadow.normalBias=.09,u.shadow.radius=3,r.add(c,u,u.target);let d=Ef(r),h=[[-25,-9],[10,-16],[20,27]].map(([E,N])=>{let F=new va("#ffb765",0,34,1.5);return F.position.set(E,10,N),r.add(F),F}),p=E=>{let N=new Gt(E);return[N.r,N.g,N.b]},m=Object.fromEntries(Object.entries({day:["#3f7fc8","#bcd6ee","#dfe7ec","#ffffff","#a8b8d0","#c3d3e2",.0026,"#cfe2ff","#9a8666",1.15,"#fff0d2",3.5,[-.55,.72,.6],0,1],dusk:["#4a4f86","#f0a878","#ffc48e","#ffc9a0","#6e5a80","#cf9c8e",.0034,"#b9a6c8","#6a4f48",.95,"#ffb070",2.6,[-.75,.36,.55],.9,1],night:["#0a1a44","#27498c","#35589a","#5a78b4","#122250","#24407c",.0042,"#7fa2ea","#3a4666",1.55,"#bcd2ff",2.3,[.5,.72,.6],1.5,1.05],rain:["#10203c","#2c4468","#3a5478","#55709a","#182a48","#2c4468",.0075,"#8fb0e0","#46546e",1.6,"#c4d8ff",1.5,[.4,.8,.6],1.4,1.05],dawn:["#5a7fc0","#ffd2b0","#ffe0c4","#ffe4d4","#9a94b8","#e2c8c0",.0034,"#ffe2d4","#8a7664",1.1,"#ffd0a0",3,[-.7,.42,.6],.35,1]}).map(([E,N])=>[E,N.map(F=>typeof F=="string"?p(F):F)])),g=[[0,"day"],[U[11]-.6,"day"],[ut(11,6),"dusk"],[ut(12,8),"night"],[U[14]-.2,"night"],[U[14]+1.2,"rain"],[zt[17]+.1,"rain"],[U[19]-.5,"night"],[U[22]+.3,"night"],[U[23]+.7,"dawn"],[U[24]+.5,"day"],[U[38]+2.6,"day"],[U[39]-.25,"dusk"],[U[39]+.35,"night"]],_=E=>{let N=1;for(;N<g.length-1&&E>=g[N][0];)N++;let F=m[g[N-1][1]],X=m[g[N][1]],ct=Ze((E-g[N-1][0])/(g[N][0]-g[N-1][0]));return F.map((ot,pt)=>Array.isArray(ot)?ot.map((Dt,pe)=>je(Dt,X[pt][pe],ct)):je(ot,X[pt],ct))},S=ai([[U[14]-.1,0],[U[14]+.9,1],[zt[17],1],[U[18]+1.4,0]]),y="#f0b98d",w="#a8683f",b="#e0a070",x="#7a4a30",v={kid:{skin:y,hair:{style:"curly",color:"#c8602a"},outfit:{torso:{kind:"stripes",color:"#f2ead8",color2:"#2f8f93",bands:5},sleeves:{color:"#f2ead8",length:.82},legs:{color:"#35506f",shoes:"#e6b23a"}}},dad:{skin:y,hair:{style:"sidePart",color:"#8a4420"},outfit:{torso:{kind:"coat",color:"#4a6a48",trim:"#d8b04a"},sleeves:{color:"#e8dcc2",length:.84},legs:{color:"#5a4232",shoes:"#2a1c14"}}},baker:{skin:b,hair:{style:"bald",color:"#333"},outfit:{torso:{kind:"coat",color:"#f2eee4",trim:"#b8502e"},sleeves:{color:"#f2eee4",length:.82},legs:{color:"#7b8796",shoes:"#3a2a20"}}},lady:{skin:x,hair:{style:"bun",color:"#2a1a16"},outfit:{torso:{kind:"plaid",color:"#c9652e",color2:"#f0c879"},sleeves:{color:"#c9652e",length:.8},legs:{color:"#5b3a5a",shoes:"#2a1c20"}}},man:{skin:w,hair:{style:"tufts",color:"#3a2a20"},outfit:{torso:{kind:"varsity",color:"#35506f",strip:"#e8dcc2"},sleeves:{color:"#35506f",length:.84},legs:{color:"#8a7a5a",shoes:"#2a1c14"}}},mayor:{skin:y,hair:{style:"sidePart",color:"#d8d4cc"},outfit:{torso:{kind:"coat",color:"#6a2f48",trim:"#e8c04a"},sleeves:{color:"#6a2f48",length:.85},legs:{color:"#3a3038",shoes:"#1c1416"}}},granny:{skin:b,hair:{style:"bun",color:"#c9c6c2"},outfit:{torso:{kind:"plaid",color:"#5d7f6a",color2:"#d8e0c0"},sleeves:{color:"#5d7f6a",length:.84},legs:{color:"#4a4a5a",shoes:"#3a2a2a"}}},post:{skin:x,hair:{style:"beanie",color:"#2f6fae"},outfit:{torso:{kind:"coat",color:"#2f6fae",trim:"#f0c040"},sleeves:{color:"#2f6fae",length:.84},legs:{color:"#2a3a54",shoes:"#1a1a20"}}},girl:{skin:w,hair:{style:"ponytail",color:"#2a1c18"},outfit:{torso:{kind:"plain",color:"#e6b23a"},sleeves:{color:"#f2ead8",length:.6},legs:{color:"#7a8fb0",shoes:"#d8433c"}}},fisher:{skin:y,hair:{style:"rainHat",color:"#d99a2e"},outfit:{torso:{kind:"coat",color:"#d99a2e",trim:"#5a4020"},sleeves:{color:"#d99a2e",length:.85},legs:{color:"#3f5a4a",shoes:"#22282a"}}},kid2:{skin:x,hair:{style:"curly",color:"#1f1612"},outfit:{torso:{kind:"stripes",color:"#e8c04a",color2:"#8a3a5a",bands:4},sleeves:{color:"#e8c04a",length:.7},legs:{color:"#3f5a7a",shoes:"#f0ead8"}}}},C=["L.shoulderPitch","L.shoulderRoll","R.shoulderPitch","R.shoulderRoll","L.hipPitch","R.hipPitch","headPitch","headYaw","headRoll","torsoPitch"],A={La:0,Lr:1,Ra:2,Rr:3,Lh:4,Rh:5,hp:6,hy:7,hr:8,tp:9},P=E=>{let N=new Array(10).fill(0);for(let F in E)N[A[F]]=E[F];return N},L={},H=(()=>{let F=22.6*Math.sqrt(.64),X=Dt=>Dt<=0?0:1-Math.exp(-.6*22.6*Dt)*(Math.cos(F*Dt)+.6*22.6/F*Math.sin(F*Dt)),ct=.026,ot=[],pt=0;for(let Dt=0;Dt<13;Dt++){let pe=X((Dt+.5)*ct)-X((Dt-.5)*ct);ot.push([Dt*ct-.048,pe]),pt+=pe}return ot.forEach(Dt=>Dt[1]/=pt),ot})(),I=E=>N=>{let F=null;for(let[X,ct]of H){let ot=E(N-X);if(!F)F=ot.map(pt=>pt*ct);else for(let pt=0;pt<F.length;pt++)F[pt]+=ot[pt]*ct}return F};function V(E,N){let F=new hc(v[N.def||E]);F.root.scale.setScalar(N.sc||1),r.add(F.root);let X=pf(3.6*(N.sc||1),.55);r.add(X);let ct=ai(N.pos.map(Zt=>[Zt[0],[Zt[1],Zt[2],Zt[3],Zt[4]??0,Zt[5]??0,Zt[6]??0],Zt[7]||"s"])),ot=I(ai((N.pose||[[0,{}]]).map(Zt=>[Zt[0],P(Zt[1]),Zt[2]||"s"]))),pt=Af(N.face||[[0,"neutralTalk"]]),Dt=Math.ceil(_i*20)+2,pe=new Float32Array(Dt);for(let Zt=1;Zt<Dt;Zt++){let Je=ct((Zt-1)/20),Xe=ct(Zt/20),Hn=Math.hypot(Xe[0]-Je[0],Xe[2]-Je[2]);pe[Zt]=pe[Zt-1]+(Hn<4?Hn:0)}let Re={id:E,av:F,blob:X,o:N,pos:ct,anchor:{L:F.handAnchor("L"),R:F.handAnchor("R")},vis:N.vis?Af(N.vis):()=>!0,seed:Object.keys(L).length*7+3,eval(Zt){let Je=ct(Zt),Xe=ot(Zt).slice(),Hn=zn(Zt*20,0,Dt-2),Wn=Math.floor(Hn),bs=je(pe[Wn],pe[Wn+1],Hn-Wn),Ce=(pe[Math.min(Dt-1,Wn+2)]-pe[Math.max(0,Wn-1)])/(3/20),Mn=Je[1]>.2&&!N.ride?0:1,bn=zn(Ce/5)*(N.nowalk&&N.nowalk(Zt)?0:Mn),jn=zn((Ce-9)/9),nu=bs/(N.sc||1)/(jn>.5?2.1:1.5),so=Math.sin(nu)*(36+18*jn)*bn;Xe[4]+=so,Xe[5]-=so,(!N.holdArms||!N.holdArms(Zt))&&(Xe[0]-=so*.9,Xe[2]+=so*.9),Xe[9]+=jn*bn*14;let Mi=Re.seed,iu=E==="kid"||E==="dad"?0:1;Xe[7]+=Math.sin(Zt*.8+Mi)*2.5+iu*Math.sin(Zt*.43+Mi*1.7)*Math.sin(Zt*1.1+Mi)*9,Xe[6]+=iu*Math.sin(Zt*1.9+Mi)*2,Xe[9]+=Math.sin(Zt*2+Mi)*.7,Xe[8]+=Math.sin(Zt*1.1+Mi*2)*1.5,Xe[1]+=1.5+Math.sin(Zt*1.7+Mi)*1.5,Xe[3]+=1.5+Math.sin(Zt*1.7+Mi+.4)*1.5;let Ec={};C.forEach((ro,ao)=>Ec[ro]=Xe[ao]),Ec.rootY=Math.abs(Math.sin(nu))*.16*bn+Math.sin(Zt*2+Mi)*.012,F.setPose(Ec),F.root.position.set(Je[0],Je[1],Je[2]),F.root.rotation.set(Je[4]*un,Je[3]*un,Je[5]*un,"YXZ"),F.root.visible=Re.vis(Zt),X.visible=Re.vis(Zt)&&Je[1]<7&&!N.noblob?.(Zt),X.position.set(Je[0],.06,Je[2]),X.material.opacity=zn(1-Je[1]/7);let Pf=Math.floor(Zt*12),If=(Pf+Mi*5)%44<2,su;if(N.talk&&N.talk(Zt)){let ro=ts.words.find((ao,Lf)=>Zt>=ao.t&&Zt<(ts.words[Lf+1]?.t??1e9)&&Zt<ao.t+.34);ro&&(su=["bigD","smallD","o","smallD"][Math.floor((Zt-ro.t)*11)%4])}F.setExpression(pt(Zt),{mouth:su,blink:If,look:N.look?.(Zt)})}};return L[E]=Re,Re}let q=d.T,Y=kt(-9,0,2),et=ut(12,4),W=ut(12,13),Z=ut(15,2),K=ut(16,0)+.05,yt=ut(17,8)+.15,Rt=ut(24,4),tt=ut(27,-3),gt=ut(29,5),xt=U[30],Nt=ut(31,11)-.25,it=ut(33,0),It=Rt,ne=q.x+1.6,Q=q.z+5.45,dt=V("kid",{sc:.8,pos:[[0,3,0,14,0],[U[1]+1,3,0,14,0],[U[1]+1.1,3,0,14,0],[U[8],3,0,14,0],[U[8]+.05,8,0,-1,20],[zt[10],8,0,-1,10],[ut(11,7),8,0,-1],[ut(11,7)+.04,-17.5,2.7,-14.9,0],[et,-17.5,2.7,-14.9,0],[et+.28,-17.1,5.3,-12.6,0,0,0,"out"],[et+.72,-16.2,1.7,-10,0,0,0,"in"],[U[13]-.25,-16.2,1.7,-10,0],...Array.from({length:24},(E,N)=>{let F=(N+1)/24,X=-360*Ze(F)*un;return[U[13]-.25+F*(zt[13]+.1-U[13]+.25),-16.2-Math.sin(X)*1.1,1.7,-8.9-Math.cos(X)*1.1,X/un,0,0,"l"]}),[U[14]+.2,-12.6,0,-8.5,200],[K,-12.6,0,-8.5,200],[K+.55,-14,0,-10,190],[zt[17]+.15,-14,0,-10,190],[zt[17]+.9,-16,-.32,-11.9,0],[zt[22]+.1,-16,-.32,-11.9,0],[U[23]-.021,-16,-.32,-11.9,0],[U[23]-.02,0,0,13,0],[zt[31]-.9,0,0,13,0],[U[32],0,0,13,-60],[U[32]+.25,0,0,13,-120],[zt[32]+.2,-9,0,2,-140,0,0,"l"],[it,-9,0,1.4,-90],[U[34]+.3,-9,0,1.4,-20],[U[36]+.2,-9,0,1.4,60],[zt[36]+.1,-.6,0,10.9,45],[U[37]+.4,-.6,0,10.9,45],[ut(37,10),.3,0,10.7,178],[U[38]+.3,.3,0,10.7,178],[U[38]+1.6,-.6,0,10.9,20],[_i,-.6,0,10.9,20]],nowalk:E=>E>et-.1&&E<zt[13]+.3||E>zt[17]&&E<U[23]+.2||E>U[8]-.1&&E<U[8]+.3||E>ut(11,7)-.2&&E<ut(11,7)+.4,pose:[[0,{Ra:72,Rr:8,La:10}],[ut(0,3)-.05,{Ra:72,Rr:8,La:10}],[ut(0,3)+.3,{Ra:60,Rr:40,La:55,Lr:35,hp:24}],[ut(0,7)-.15,{Ra:40,Rr:50,La:45,Lr:45,hp:10}],[ut(0,8),{Ra:150,Rr:28,La:150,Lr:28,hp:-32,tp:-10}],[U[1]+1.2,{Ra:20,La:20,hp:-38}],[U[9],{La:0,Ra:0}],[ut(9,3),{La:38,Lr:42,Ra:38,Rr:42,hr:8}],[U[10]+.2,{Ra:105,Rr:12,hr:-5}],[ut(10,4),{Ra:50,Rr:12,hp:14}],[zt[10],{Ra:10}],[et-.35,{}],[et-.05,{tp:22,La:-50,Ra:-50,hp:-12}],[et+.25,{La:165,Lr:22,Ra:165,Rr:22,Lh:30,Rh:-25}],[et+.72,{La:150,Ra:150,Lr:38,Rr:38,Lh:-18,Rh:-18,hp:8}],[U[13]-.1,{La:150,Ra:150,Lr:34,Rr:34,hp:10,Lh:-25,Rh:-25}],[U[13]+.5,{La:160,Ra:160,Lr:55,Rr:55,Lh:-48,Rh:-48,hp:-4}],[zt[13],{La:150,Ra:150,Lr:40,Rr:40,Lh:-25,Rh:-25}],[U[14]+.5,{hp:-30}],[Z,{hp:-38}],[K+.1,{hp:-45,La:60,Ra:60}],[K+.5,{hp:-40,La:110,Ra:110,Lr:14,Rr:14}],[yt,{hp:-50,La:140,Ra:140,Lr:14,Rr:14}],[zt[17],{hp:-52,La:165,Ra:165,Lr:10,Rr:10}],[zt[17]+.9,{Lh:88,Rh:88,hp:20,La:32,Ra:32,tp:8}],[U[19]+.2,{Lh:88,Rh:88,hp:16,La:32,Ra:32,tp:8}],[ut(19,9),{Lh:88,Rh:88,hp:-32,La:20,Ra:20}],[U[22]-.3,{Lh:88,Rh:88,hp:-30,La:20,Ra:20}],[U[22]+.5,{Lh:88,Rh:88,hp:-6,hr:10,La:20,Ra:100,Rr:-4}],[zt[22],{Lh:88,Rh:88,hp:-6,hr:-8,La:20,Ra:118,Rr:-4}],[U[23],{Ra:40}],[U[23]+.6,{Ra:155,Rr:18,hp:-6}],[ut(23,6)-.1,{Ra:100,La:80}],[zt[23],{Ra:95,La:80}],[U[24]+.2,{Ra:170,La:20,Rr:10}],[Rt-.15,{Ra:170,La:20,Rr:10}],[Rt+.25,{Ra:35,Rr:30,La:35,Lr:30}],[U[26],{hp:-30,La:20,Ra:20}],[zt[26],{hp:-34,La:10,Ra:10}],[U[27]+.3,{La:95,Ra:88,Lr:-18,Rr:-14,hp:18}],[ut(27,4),{La:92,Ra:92,Lr:-20,Rr:-18,hp:18}],[ut(27,8),{La:20,Ra:92,Rr:12,hp:0}],[tt+.1,{La:20,Ra:92,Rr:12,hp:10}],[tt+.6,{La:10,Ra:80,Rr:34,hp:22}],[U[28]+.3,{hp:-36,Ra:12,La:12}],[gt,{hp:-36}],[U[32]-.2,{hp:-48,La:30,Ra:30,Lr:20,Rr:20}],[U[32]+.4,{hp:-20}],[zt[32]-1.1,{hp:-36}],[zt[32]-.6,{hp:-52,La:110,Ra:110,Lr:12,Rr:12}],[it,{hp:-26,La:88,Ra:88,Lr:10,Rr:10}],[it+.16,{hp:6,La:58,Ra:58,Lr:10,Rr:10,tp:10}],[it+.5,{hp:-4,La:78,Ra:78,Lr:10,Rr:10}],[U[34]-.05,{hp:-4,La:78,Ra:78,Lr:10,Rr:10}],[U[34]+.6,{hp:-36}],[ut(34,10)-.25,{hp:-34}],[ut(34,10),{hp:-36,Ra:128,Rr:8,tp:-4}],[zt[35],{hp:-36,Ra:120,Rr:8}],[U[36],{hp:-30}],[U[37]+.25,{hp:10}],[ut(37,5),{tp:58,hp:14,Ra:78,Lh:-20,Rh:22}],[ut(37,6)+.35,{hp:-10,Ra:80}],[ut(37,11),{hp:-30,Ra:95,La:20}],[ut(37,13),{hp:-14,Ra:74,tp:12}],[zt[37]+.1,{hp:-12,Ra:70,tp:12}],[U[38]+.4,{hp:-34,Ra:40}],[U[38]+1.4,{hp:-20,Ra:165,Rr:20}],[_i,{hp:-20,Ra:160,Rr:26}]],face:[[0,"bigHappy"],[ut(0,3)+.05,"scream"],[U[1],"worried"],[U[9],"deadpan"],[U[10],"neutralTalk"],[zt[10]-.3,"deadpan"],[U[11],"happyArcs"],[et,"laugh"],[zt[13],"happyArcs"],[U[14],"blank"],[Z,"worried"],[K,"scream"],[zt[17],"worried"],[ut(19,9),"worried"],[ut(19,12),"mouthSmall"],[U[22]-.2,"blank"],[ut(22,4),"smug"],[U[23],"bigHappy"],[U[26],"mouthSmall"],[U[27],"smug"],[tt+.3,"blank"],[U[28]+.4,"smug"],[xt,"bigHappy"],[U[32]-.1,"scream"],[it,"laugh"],[U[34]+.15,"angryFrown"],[ut(34,10),"angryTalk"],[U[36],"worried"],[ut(37,11),"happyArcs"],[U[38],"laugh"]],talk:E=>E>=U[9]&&E<zt[10]||E>=U[22]&&E<zt[23]||E>=ut(33,0)&&E<zt[33]||E>=ut(34,10)&&E<zt[34]||E>=U[27]&&E<zt[27],look:E=>E>U[27]&&E<tt?[0,.05]:E>U[22]&&E<zt[22]?[Math.sin((E-U[22])*2.4)*.04,-.03]:void 0}),Mt=new Ne({color:"#d3252b",roughness:1}),Ct={};for(let E of["L","R"]){let N=new Me,F=new $t(new Ue(1.1,.5,1.1),Mt),X=new $t(new Ue(1.14,.16,1.14),new Ne({color:"#f6f0e4",roughness:1}));F.position.y=.24,X.position.y=.54,F.castShadow=!0,N.add(F,X),dt.anchor[E].add(N),Ct[E]=N}let ie=V("dad",{pos:[[0,-20,0,-10,0],[U[11]-.1,ne,8,Q,180],[ut(11,7),ne,20.5,Q,180,0,0,"l"],[ut(11,9),ne,23.6,Q,180],[U[12]+.02,ne,23.6,Q,180],[ut(12,2)+.22,ne,3.2,Q,180],[ut(12,2)+.5,-16.2,0,-9,180],[et,-16.2,0,-8.9,180],[U[13]-.25,-16.2,0,-8.9,180],[zt[13]+.1,-16.2,0,-8.9,-180],[U[14]+.1,ne,7,Q,-180],[Z,ne,21.5,Q,-180],[Z+.12,ne,21.1,Q,-180],[K,ne,21.1,Q+.2,-180,-6],[yt,-14.2,12.4,-9.6,-210,-96,0,"in"],[_i,-14.2,12.4,-9.6,-210,-96]],ride:!0,nowalk:E=>E>U[11]-1,pose:[[U[11]-.1,{La:150,Ra:150}],...Array.from({length:7},(E,N)=>[U[11]+.25+N*.33,N%2?{La:165,Ra:110,Lh:12,Rh:62,hp:-20}:{La:110,Ra:165,Lh:62,Rh:12,hp:-20}]),[ut(11,9)+.3,{La:150,Ra:120,hp:-20}],[U[12]+.2,{La:150,Ra:170,Rr:22,hp:-20}],[ut(12,2),{La:150,Ra:150}],[et,{La:85,Ra:85,Lr:22,Rr:22,hp:-10}],[et+.72,{La:58,Ra:58,Lr:4,Rr:4,hp:-16}],[zt[13],{La:58,Ra:58,Lr:4,Rr:4,hp:-16}],[U[14]+.2,{La:165,Ra:110,Lh:12,Rh:62}],[U[14]+.7,{La:110,Ra:165,Lh:62,Rh:12}],[U[14]+1.2,{La:165,Ra:110,Lh:12,Rh:62}],[U[14]+1.7,{La:110,Ra:165,Lh:62,Rh:12}],[U[14]+2.2,{La:165,Ra:110,Lh:12,Rh:62}],[Z-.1,{La:155,Ra:165,Lh:40,Rh:10}],[Z+.1,{La:170,Ra:100,Rr:30,Lh:-10,Rh:-30,hp:20}],[K,{La:170,Ra:150,Rr:60,Lr:30,Lh:20,Rh:-20}],[K+.4,{La:120,Ra:150,Lr:60,Rr:60,Lh:60,Rh:20}],[yt,{La:70,Ra:70,Lr:60,Rr:60,Lh:70,Rh:50}]],face:[[0,"neutralTalk"],[ut(12,9),"bigHappy"],[W,"happyArcs"],[U[14],"blank"],[Z,"scream"]],talk:E=>E>=ut(12,16)&&E<zt[12],vis:[[0,!1],[U[11]-.1,!0],[yt+.02,!1]]}),Qt=[],Ft=V("dad2",{def:"dad",pos:[[0,0,0,0]],face:[[0,"worried"],[U[21]+1.6,"bigHappy"],[U[29],"worried"],[xt,"scream"],[it,"bigHappy"],[U[34],"worried"],[U[36],"blank"],[U[38],"laugh"]],vis:[[0,!1],[yt+.02,!0]],noblob:E=>E<it,pose:[[yt,{La:70,Ra:70,Lr:60,Rr:60,Lh:70,Rh:50}],[U[19],{Lh:80,Rh:80,La:20,Ra:20}],[U[21]+1.4,{Lh:80,Rh:80,La:20,Ra:20}],...Array.from({length:9},(E,N)=>[U[21]+1.8+N*.3,{Lh:80,Rh:80,La:20,Ra:165,Rr:N%2?45:5}]),[xt,{Lh:80,Rh:80,La:20,Ra:20}],[Nt+.3,{La:150,Ra:150,Lr:50,Rr:50,Lh:40,Rh:-20}],[Nt+1.6,{La:120,Ra:170,Lr:70,Rr:50,Lh:-20,Rh:40}],[it-.3,{La:120,Ra:120,Lr:50,Rr:50,Lh:50,Rh:50}],[it+.1,{La:60,Ra:60,Lr:30,Rr:30,Lh:60,Rh:60}],[U[34]-.05,{La:60,Ra:60,Lr:30,Rr:30,Lh:60,Rh:60}],[U[34]+.5,{hp:-36}],[zt[36],{hp:-32}],[U[38],{hp:-20,La:160,Ra:160,Lr:20,Rr:20}],[_i,{hp:-20,La:150,Ra:160,Lr:25,Rr:20}]]}),Ut=ut(8,5),oe=d.stall,te=(E,N)=>kt(E,0,N).applyAxisAngle(kt(0,1,0),oe.ry).add(oe.p),re=te(0,-2.2),ye=te(5.6,2.4),ue=te(5.9,5),G=V("baker",{pos:[[0,re.x,0,re.z,oe.ry/un],[U[8]-.2,re.x,0,re.z,oe.ry/un],[U[8]+.1,re.x,0,re.z,oe.ry/un+90],[U[8]+.75,ye.x-1,0,ye.z-4,oe.ry/un+50],[Ut-.05,ye.x,0,ye.z,oe.ry/un],[Ut+.38,ue.x,.45,ue.z,oe.ry/un,84,0,"in"],[_i,ue.x,.45,ue.z,oe.ry/un,84]],holdArms:E=>E>U[8]-.4,pose:[[0,{}],[U[7]+.2,{Ra:70,La:70}],[U[7]+.8,{Ra:85,La:60,hp:16}],[U[7]+1.4,{Ra:60,La:85,hp:16}],[U[8]-.4,{Ra:72,La:72}],[Ut-.05,{Ra:72,La:72}],[Ut+.15,{Ra:130,La:130,Lr:30,Rr:30,Lh:40,Rh:-40}],[Ut+.38,{Ra:165,La:165,Lr:25,Rr:25,Lh:10,Rh:-10,hp:-30}]],face:[[0,"happyArcs"],[U[8]+.2,"bigHappy"],[Ut,"scream"]],vis:[[0,!0],[U[9]-.25,!1]]}),We=V("baker2",{def:"baker",pos:[[0,0,0,0]],face:[[0,"deadpan"],[xt,"scream"],[U[34],"laugh"]],vis:[[0,!1],[U[9]-.25,!0]],noblob:E=>E<U[33]-1,pose:[[U[9],{La:150,Ra:150,Lh:30,Rh:-20}],[U[18],{Lh:80,Rh:80,La:30,Ra:30}],[xt,{Lh:80,Rh:80,La:30,Ra:30}],[xt+.4,{La:150,Ra:150,Lr:50,Rr:50,Lh:30,Rh:-30}],[U[33],{La:150,Ra:150,Lr:50,Rr:50}],[U[34]+1,{La:20,Ra:20,hp:-30}],[U[38],{La:160,Ra:160,Lr:20,Rr:20}]]});for(let E of[G,We]){let N=new Me,F=new Ne({color:"#f8f5ee",roughness:.95}),X=new $t(new Te(.66,.64,.6,24),F);X.position.y=1.25,N.add(X);for(let ot=0;ot<6;ot++){let pt=new $t(new ze(.42,16,12),F);pt.position.set(Math.cos(ot*1.047)*.38,1.72,Math.sin(ot*1.047)*.38),N.add(pt)}let ct=new $t(new ze(.5,16,12),F);ct.position.y=1.9,N.add(ct),N.traverse(ot=>ot.castShadow=!0),E.av.head.add(N)}let be={lady:[15,-1],man:[-19,21],mayor:[-20,14],granny:[18,15],post:[-22,4],girl:[6,-10],fisher:[2,-9]},ce=E=>[...Array.from({length:22},(N,F)=>[U[38]+.2+F*.26,{La:F%2?172:140,Ra:F%2?140:172,Lr:20,Rr:20,hp:-16}])],mt=[["lady",13,1.6,0],["man",-13,18.5,25],["mayor",-13.5,10.5,45],["granny",13,15,-35],["post",-19,2,60],["girl",4,-7,5],["fisher",-5,3,10]];for(let[E,[N,F,X,ct]]of mt.entries()){let ot=me(E,3),pt=N==="lady"?[[0,{Ra:70}],[ut(2,2)-.1,{Ra:80,hp:8}],[ut(2,2)+.3,{Ra:50,Rr:30,La:50,Lr:30,hp:30}],[zt[2],{Ra:140,La:140,Lr:20,Rr:20,hp:-34}],[zt[2]+1,{Ra:50}]]:N==="man"?[[0,{}],[ut(3,1)-.15,{}],[ut(3,2)+.1,{Ra:165,Rr:20,hp:-28}],[zt[3],{Ra:170,La:170,Rr:24,Lr:20,hp:-36}],[zt[3]+.8,{Ra:30}]]:[[0,{Ra:20}]];V(N,{pos:[[0,F,0,X,ct],[U[5]-.2,F,0,X,ct],[U[6]+1,F+1.5*Math.sin(E*2),0,X+1.2*Math.cos(E*3),ct+20],[U[23]-.3,F,0,X,ct],[U[32]-.5,F,0,X,ct],[U[32]+.6,be[N][0],0,be[N][1],ct],[U[34],be[N][0],0,be[N][1],ct],[U[38]+.1,be[N][0],0,be[N][1],ct],[U[38]+2.2,F,0,X,ct]],sc:N==="girl"?.82:1,pose:[...pt,[U[5]-.2,{Ra:50}],[U[5]+.6+ot*.5,{Ra:86,Rr:6,hp:6}],[U[6]+1.2,{Ra:78,Rr:10,La:20}],[U[23]-.1,{Ra:60,La:70}],[ut(23,6),{Ra:92,La:92,Lr:-12,Rr:-12,hp:14}],[zt[23]+.2,{Ra:88,La:80}],[U[24]+.6,{Ra:128,La:128,Lr:12,Rr:12}],[Rt-.1+ot*.1,{Ra:128,La:128,Lr:12,Rr:12}],[Rt+.22+ot*.1,{Ra:58,La:58,Lr:42,Rr:42,hp:10}],[U[26],{Ra:110,La:110,Lr:40,Rr:40,hp:-34}],[zt[26],{Ra:20,La:20,hp:-34}],[gt,{hp:-34}],[xt+.5,{Ra:160,La:160,Lr:16,Rr:16,hp:-30}],[U[34],{Ra:150,La:150,Lr:16,Rr:16,hp:-20}],[U[34]+.7,{hp:-36}],[U[38]-.1,{hp:-30}],...ce()],face:[[0,"blank"],...N==="lady"?[[ut(2,2),"scream"],[U[4],"worried"]]:[],...N==="man"?[[ut(3,1),"scream"],[U[4],"worried"]]:[],[U[5],["happyArcs","neutralTalk","smug"][E%3]],[U[23],"bigHappy"],[Rt,"laugh"],[U[26],["hollowShock","nervous","mouthSmall"][E%3]],[xt,"scream"],[U[34]+.3,"nervous"],[U[36],"blank"],[U[38],E%2?"laugh":"bigHappy"]]})}let ge=new vc;r.add(ge.root);let Ht=-Math.PI/2,Vt=E=>[E?27:-27,68,-44],D=[.25,0,0],T=[[],[]],O=(E,N,F,X,ct,ot=0,pt)=>T[E].push([N,[...F,...X,ct,ot],pt]),ft=(E,N,F,X,ct,ot={})=>{let pt=[ot.ex??.12,ot.ey??(E?-.25:.25),0];O(E,N-(ot.pre??.85),[F+(E?8:-8),62,ct-26],[.3,0,0],.15,.5),O(E,N-.2,[F,X+18.5,ct-2.5],pt,.06,.9,"in"),O(E,N+.14,[F,X+13.2,ct-1],pt,1.02,0),O(E,N+.3,[F,X+13.6,ct-1],pt,1.06,0),O(E,N+(ot.up??1),[F+(E?12:-12),70,ct-34],[.3,0,0],1,0)};O(1,0,[9,52,-8],[.3,0,0],.2,.6),ft(1,ut(0,8)+.05,3.4,0,15,{pre:.9,up:1.1}),O(1,U[1]+2.2,Vt(1),D,.5),ft(1,ut(2,5)+.05,13.4,0,8,{pre:.8}),O(1,U[3]+1.1,Vt(1),D,.5),O(0,0,Vt(0),D,.35),O(0,U[2]+.3,Vt(0),D,.35),ft(0,ut(3,6),-9.6,8,16,{pre:.9}),O(0,U[4]+.6,Vt(0),D,.5),O(1,ut(4,8)-1.1,Vt(1),D,.3),ft(1,ut(4,13)-.1,1,0,24,{pre:.8}),O(1,U[5]+1.6,Vt(1),D,.45),O(1,Ut-.5,Vt(1),D,.3),ft(1,Ut+.72,ue.x-.4,0,ue.z,{pre:.85,up:.95}),O(1,U[10]+1,Vt(1),D,.6),O(1,K-.5,Vt(1),D,.4),O(1,K+.35,[12,24,-12],[Ht,-1.45,0],.2,.4,"out"),O(1,yt-.1,[-3.5,10.4,-10],[Ht,-1.5,0],.15,.3),O(1,yt+.12,[-3.5,10.2,-10],[Ht,-1.5,0],.6,0),O(1,yt+.35,[-3.5,11,-10],[Ht,-1.5,0],.8,0),O(1,zt[17]+.35,[6,54,-22],[Ht,-1,0],.75,0);let at=E=>[E?15:-15,91,-27],ht=E=>[Ht+.1,E?-.32:.32,0];O(0,K+.4,Vt(0),D,.5),O(0,zt[17]+.6,at(0),ht(0),.55),O(1,U[18]+1.2,at(1),ht(1),.55),O(0,U[21],at(0),ht(0),.5),O(1,U[21],at(1),ht(1),.5),O(0,U[22],[-14,94,-26],ht(0),.55),O(1,U[22],[14,94,-26],ht(1),.55),O(0,Rt+.5,at(0),ht(0),.55),O(1,Rt+.5,at(1),ht(1),.55);{let E=[[1,8,12],[0,-10,9],[1,2,4],[0,-4,15],[1,12,3]],N=U[26]-.1,F=(zt[26]-N-1.1)/E.length;E.forEach(([X,ct,ot],pt)=>{let Dt=N+.55+pt*F;O(X,Dt-.5,[ct+(X?10:-10),58,ot-26],[.2,0,0],.55),O(X,Dt-.05,[ct,17.5,ot-2],[.12,0,0],.35,.6,"in"),O(X,Dt+.16,[ct,14.2,ot-1],[.12,0,0],.85),O(X,Dt+.62,[ct+(X?12:-12),62,ot-34],[.1,0,0],.75)})}O(0,zt[26]+.5,at(0),ht(0),.5,.3),O(1,zt[26]+.5,at(1),ht(1),.5,.3),O(0,ut(28,5),at(0),ht(0),.5,.3),O(1,ut(28,5),at(1),ht(1),.5,.3),O(0,ut(28,8),[-10,104,-30],ht(0),.5,.3),O(1,ut(28,8),[10,104,-30],ht(1),.5,.3),O(0,U[29]+.4,[-12,98,-28],ht(0),.5,.3),O(1,U[29]+.4,[12,98,-28],ht(1),.5,.3),O(0,gt-.1,[-12,96,-26],ht(0),.45,.3),O(1,gt-.1,[12,94,-24],ht(1),.42,.3),O(0,xt+.35,[-20,92,-20],[Ht+.75,.5,.5],.05,1),O(1,xt+.35,[13,82,-10],[Ht+.95,-.2,-.3],0,1),O(1,xt+1.6,[22,64,-14],[.1,0,0],.05,1),O(0,xt+1.8,[-26,72,-26],[.2,0,0],.15,.8),O(1,it-.4,[22,60,-16],[.1,0,0],.1,.9),O(1,U[34]-.1,[18,56,-18],[.1,0,0],.1,.8),O(0,U[34]-.2,Vt(0),D,.3),O(1,U[34]+1.2,[-4.5,25.5,-1.5],[.28,-.2,0],.12,.9),O(1,ut(34,10)-.05,[-4.8,23.6,-1],[.3,-.2,0],.2,.9),O(1,ut(34,10)+.2,[-4,27.5,-3.5],[.1,-.2,0],.05,1),O(1,zt[35],[-4,28.5,-4.5],[.05,-.2,0],.15,.7),O(0,zt[35],Vt(0),D,.3),O(0,U[36]+.9,[-13,90,-28],ht(0),.1,.6),O(1,U[36]+1,[13,90,-28],ht(1),.1,.6),O(0,zt[36],[-13,86,-26],ht(0),.2,.4),O(1,zt[36],[13,86,-26],ht(1),.2,.4),O(0,U[37]+1.5,Vt(0),D,.4),O(1,U[37]+.6,[14,80,-26],ht(1),.2,.4),O(1,ut(37,11),[1.2,1.9,-15.2],[Ht+.03,-.03,0],.06,.4),O(1,zt[37]+.45,[1.2,1.9,-15.2],[Ht+.03,-.03,0],.06,.4),O(1,U[38]+1.1,[16,104,-34],[2.75,.2,.1],.12,.9),O(1,U[38]+2,[18,110,-34],[2.85,.2,-.25],.1,1),O(1,U[38]+2.6,[18,110,-34],[2.85,.2,.2],.1,1),O(1,U[38]+3.2,[18,110,-34],[2.85,.2,-.25],.1,1),O(0,U[39]-.3,Vt(0),D,.4),O(1,U[39]-.3,Vt(1),D,.4),O(0,ut(39,4),[-44,92,-30],[1.6,0,.6],0,1),O(1,ut(39,4),[44,104,-34],[1.9,0,-.6],0,1),O(0,zt[39],[-50,70,-10],[1.2,0,.6],0,1),O(1,zt[39],[36,120,-20],[1.9,0,-.4],0,1),O(0,U[40]+1,[-30,118,-30],[2.4,0,.4],.1,1),O(1,U[40]+1,[30,120,-30],[2.4,0,-.4],.1,1),T.forEach(E=>{E.sort((N,F)=>N[0]-F[0])});let St=T.map(ai),st=kt(0,130,-50),rt=ai([[0,[3,0,16]],[zt[0]+.3,[3,0,16]],[U[1]+1.4,[6,40,60]],[ut(1,10),[10,90,40]],[ut(1,14),[0,0,20]],[U[2],[13,0,8]],[zt[2],[13,10,6]],[U[3]+.3,[-9,8,16]],[zt[3],[-9,10,16]],[U[4]+.6,[-2,0,10]],[U[5]+1,[0,0,20]],[U[8],[20,0,-4]],[zt[9],[20,0,-4]],[U[11],[-16,20,-14]],[U[14],[0,10,10]],[K,[-14,16,-10]],[zt[17],[10,60,-14]],[U[18]+1.4,[-8,60,10]],[U[20],[-15,80,-10]],[U[20]+1.6,[15,80,-10]],[U[22],[0,80,10]],[U[23],[0,20,30]],[Rt+.4,[0,0,10]],[zt[26],[0,40,0]],[U[27],[0,20,20]],[U[28]+.2,[1,0,14]],[ut(28,4),[1,0,14]],[ut(28,6)+.1,[-12,92,-18]],[ut(28,8)+.2,[12,92,-18]],[U[29]+.5,[1,0,14]],[xt+.3,[1,0,14]],[xt+1.2,[0,40,0]],[it,[-9,0,2]],[U[35]-.1,[-9,0,2]],[U[35]+.8,[-3,64,48]],[U[36],[-5,76,24]],[U[36]+1,[-12,86,-18]],[U[36]+2,[12,86,-18]],[U[37]+.5,[10,40,0]],[ut(37,11),[0,3,10]],[zt[37],[0,3,10]],[U[38]+1,[4,60,60]],[U[39]-.2,[0,10,60]],[zt[39],[40,0,40]],[U[40]+.2,[10,120,40]],[U[40]+.9,[0,330,-20]]]),bt=ai([[0,.12],[U[1]+1,.45],[ut(1,13),.35],[U[2],.1],[U[11],.5],[K,.1],[U[18],.5],[U[20],.55],[U[24],.5],[Rt+.3,-.12],[zt[26],-.05],[U[28],.12],[ut(28,6),.05],[U[29]+.4,-.08],[xt+.3,-.16],[it,.1],[U[34],.3],[ut(34,10)+.2,0],[U[35]+.5,.35],[U[36]+1,.55],[zt[36],.6],[ut(37,13),.2],[U[38],.35],[U[39]-.2,.3],[U[39]+.3,-.15],[_i,-.2]]),z=ai([[0,-.5],[U[1]+1,-.2],[U[2],-.5],[U[18],-.1],[Rt,-.2],[Rt+.4,.5],[U[28],.1],[U[29]+.3,.7],[xt+.2,1],[U[34]-.3,.5],[U[34]+.3,-.7],[ut(34,10)+.3,.6],[U[36]+1,1.15],[zt[36],1.2],[ut(37,13),.6],[U[38],.35],[U[39],.4],[U[39]+.4,1],[_i,1.2]]),lt=ai([[0,0],[ut(0,7),.18],[zt[0],0],[U[8]+.5,0],[Ut+.3,.15],[U[9]+.5,0],[Rt,0],[Rt+.4,.4],[zt[26],.25],[U[27],.04],[U[28],.05],[U[29],.1],[xt,.25],[xt+.4,.5],[it,.15],[U[34]+.3,0],[U[36],.06],[ut(37,13),.12],[U[38],.2],[U[39],.1],[U[39]+.4,.5],[U[40],.3],[U[40]+1,.55]]),nt=ai([[0,0],[U[36],0],[U[36]+1,.28],[zt[36],.3],[U[37]+1,0],[U[39]-.2,0],[ut(39,4),-.15],[zt[39],.35],[U[40]+.8,-.45]]),Tt=ai([[U[39]+.1,[0,0]],[ut(39,4)-.15,[0,.06]],[ut(39,4)+.3,[.16,-.3]],[zt[39]+.05,[.2,.34]],[U[40]+.75,[0,.02]]]);function wt(E){let N=[0,1].map(pt=>{let Dt=St[pt](E),pe=.5+.5*Math.sin(E*.8+pt);return{p:kt(Dt[0]+Math.sin(E*.9+pt*2)*.5,Dt[1]+Math.sin(E*1.1+pt)*.5,Dt[2]),e:[Dt[3],Dt[4],Dt[5]],c:Dt[6]+pe*.03,sp:Dt[7]}}),F=Math.min(N[0].p.y,N[1].p.y),X=Ze((74-F)/58),ct=Math.sin(E*1.25)*.5;ge.hip.y=74-34*X+ct*.6;let ot=zn((N[1].p.y<N[0].p.y?N[1].p.x-20:N[0].p.x+20)*-.006*X,-.3,.3)*-1;return{t:E,bend:.34+.82*X+nt(E)+ct*.008,yaw:ot,sway:Math.sin(E*.55)*1.2,look:kt(...rt(E)),hands:N,lid:Math.max(bt(E),(E*10+3)%47<1.6?1:-9)>.9?1:bt(E),brow:z(E),jaw:lt(E)+ct*.015,knee:X*26,roll:0}}let _t=_c(!1);_t.scale.setScalar(8.5),_t.traverse(E=>{E.isMesh&&(E.castShadow=!1,E.receiveShadow=!1,E.isSkinnedMesh?E.material=Kn({color:"#a9b6d2",roughness:.9,vertexColors:!0,fog:!1},.5,.5,"0.5,0.5,0.6"):E.material=Kn({color:"#8e97b4",emissive:"#1b2542",roughness:.55,fog:!1},.3,1.5,"0.5,0.5,0.6"))}),r.add(_t);let Jt=new $t(new Te(46,34,420,40,12,!1),Kn({color:"#39435f",emissive:"#0a1022",roughness:1,fog:!1,side:fn},.5,.05));Jt.position.y=5*8.5-14+210;{let E=new Me;E.add(Jt),r.add(E),_t.sl=E}let _e=ai([[U[40]-.3,[4,520,-84,.3]],[U[40]+.2,[4,470,-84,.3]],[ut(40,4),[4,396,-92,.06]],[zt[40]+.1,[2,346,-92,.3]],[_i,[2,330,-92,.55]]]),vt=[],Kt=[],ve=new B,Pt=new ln,Be=E=>{for(let N in L)L[N].eval(E)},an=(E,N,F,X=kt(0,-.5,.2))=>(E.eval(F),E.av.root.updateMatrixWorld(!0),E.anchor[N].localToWorld(X.clone())),vi=(E,N)=>(E.eval(N),E.av.root.updateMatrixWorld(!0),E.av.head.localToWorld(kt(0,1.15,0)));function Pn(E,N){let F=E();N.sc&&F.scale.setScalar(N.sc),r.add(F);let X={ob:F,o:N};return N.drop!=null&&(X.p0=N.head?vi(L[N.who],N.drop):N.from?kt(...N.from):an(L[N.who],N.side||"R",N.drop)),vt.push(X),X}let Or=30;function Sc(E,N){let{ob:F,o:X}=E,ct=N>=(X.t0??-1)&&N<(X.t1??1e9);if(F.visible=ct,!!ct)if(X.drop!=null&&N>=X.drop){let ot=X.g||Or,pt=N-X.drop,Dt=X.rest??.35,pe=E.p0.y-Dt,Re=X.vy||0,Zt=(Re+Math.sqrt(Re*Re+2*ot*pe))/ot,Je=(X.to?.[0]??E.p0.x)-E.p0.x,Xe=(X.to?.[1]??E.p0.z)-E.p0.z,Hn,Wn=zn(pt/Zt);if(pt<Zt)Hn=E.p0.y+Re*pt-.5*ot*pt*pt;else{let Mn=pt-Zt,bn=ot*Zt*(X.bounce??.22),jn=2*bn/ot;Hn=Mn<jn?Dt+bn*Mn-.5*ot*Mn*Mn:Dt,Wn=1+.12*Ze(Mn/Math.max(jn,.1))}F.position.set(E.p0.x+Je*Wn,Hn,E.p0.z+Xe*Wn);let bs=X.spin??[3,1,2],Ce=Math.min(pt,Zt*1.15);if(F.rotation.set((X.r0?.[0]||0)+bs[0]*Ce,(X.r0?.[1]||0)+bs[1]*Ce,(X.r0?.[2]||0)+bs[2]*Ce),X.grab!=null&&N>=X.grab){let Mn=ge.hand[X.h],bn=Ze((N-X.grab)/.25),jn=Mn.localToWorld(kt(0,-13.5,4.2));F.position.lerp(jn,bn)}}else if(X.from&&!X.who)F.position.set(...X.from),F.rotation.set(0,0,0),X.r0&&F.rotation.set(...X.r0);else if(X.head){let ot=L[X.who];F.position.copy(ot.av.head.localToWorld(kt(0,1.12,0))),ot.av.head.getWorldQuaternion(F.quaternion)}else if(X.fix)F.position.set(...X.fix),X.r0&&F.rotation.set(...X.r0);else{let ot=L[X.who],pt=ot.anchor[X.side||"R"];F.position.copy(pt.localToWorld(kt(...X.off||[0,-.5,.2]))),pt.getWorldQuaternion(F.quaternion),X.hr&&F.quaternion.multiply(Pt.setFromEuler(new cn(...X.hr)))}}Pn(jt.cone,{who:"kid",off:[0,-.3,.55],hr:[1.25,0,0],drop:ut(0,3)-.05,vy:5,to:[3.4,17],spin:[2.6,.4,.5],grab:ut(0,8)+.1,h:1,t1:ut(0,8)+.6,rest:.5,sc:1}),Pn(jt.spoon,{who:"lady",off:[0,-.5,.2],hr:[1.3,0,0],drop:ut(2,2)-.05,to:[13.4,8.3],spin:[5,1,0],grab:ut(2,5)+.1,h:1,t1:ut(2,5)+.6,rest:.15,bounce:.35,sc:1.3}),Pn(()=>jt.hat("#7c3d33"),{who:"man",head:!0,drop:ut(3,0)+.1,vy:16,g:13,to:[-8.5,15],spin:[.9,5,.6],grab:ut(3,6)+.05,h:0,t1:ut(3,6)+.5}),Pn(jt.coin,{from:[1.4,4.2,22],drop:U[4]+.05,to:[1,24],spin:[9,0,0],rest:.36,bounce:.3,grab:ut(4,13)-.02,h:1,t0:U[4]-.3,t1:ut(4,13)+.3,sc:1.15});let $a=[["lady",()=>jt.teapot("#4f8fae"),"R",.95],["man",()=>jt.hat("#7c3d33"),"head"],["mayor",()=>jt.hat("#2c2430"),"head"],["granny",()=>jt.teapot("#c9652e"),"R",.95],["post",()=>jt.book("#3f6b5a"),"R",1],["girl",jt.ball,"R",1],["fisher",()=>jt.cup("#e8e2d2"),"R",1.5],["lady",()=>jt.cup("#c8453a"),"L",1.4],["granny",()=>jt.umbrella("#8a3a5a"),"L",1],["mayor",()=>jt.cup("#e6b23a"),"R",1.4],["post",()=>jt.teapot("#5f9a5c"),"L",.9],["fisher",jt.pan,"L",.9],["girl",()=>jt.cup("#7f9cc0"),"L",1.4],["man",()=>jt.book("#31506e"),"R",1]],Qn=[];{let E=U[26]-.1,N=(zt[26]-E-1.1)/5;for(let F=0;F<5;F++)Qn.push([E+.55+F*N+.12,[1,0,1,0,1][F],[[8,12],[-10,9],[2,4],[-4,15],[12,3]][F]])}let yi=(E,N)=>{let F=Qn[0],X=1e9;for(let ct of Qn){let ot=Math.hypot(ct[2][0]-E,ct[2][1]-N);ot<X&&(X=ot,F=ct)}return F};$a.forEach(([E,N,F,X],ct)=>{let ot=L[E],pt=ot.pos(Rt),Dt=ct*2.1,pe=[pt[0]+Math.sin(pt[3]*un)*1.8+Math.cos(Dt)*1.2,pt[2]+Math.cos(pt[3]*un)*2.2+Math.sin(Dt)*.9],Re=yi(...pe),Zt={who:E,sc:X,t0:E==="man"&&F==="head"||E==="lady"?U[5]-.3:-1,drop:Rt+.02+ct%5*.035,to:pe,spin:[2+ct%3,ct%4-1.5,1+ct%2],grab:Re[0],h:Re[1],t1:Re[0]+.35,rest:.6,off:[0,-.75,.25],hr:[1.35,0,0]};F==="head"?(Zt.head=!0,Zt.vy=6):Zt.side=F;let Je=Pn(N,Zt),Xe=new Ms(r,.055);Kt.push(Hn=>{if(Xe.m.visible=Hn>=U[5]-.2&&Hn<ut(23,6)+.1+ct%3*.45,!Xe.m.visible)return;let Wn=F==="head"?ot.av.lean.localToWorld(kt(.9,3.9,.52)):ot.av.lean.localToWorld(kt(F==="R"?-.7:.7,2.35,.55));Xe.set(Wn,Je.ob.position,F==="head"?.5:.9)})}),[()=>jt.teapot("#d8b04a"),()=>jt.teapot("#b9605a"),()=>jt.teapot("#8fb0a4"),()=>jt.teapot("#f0e4cc"),()=>jt.cup("#4f8fae"),()=>jt.hat("#5d6a52"),jt.pan,()=>jt.chair(),()=>jt.teapot("#7c3d33"),()=>jt.book("#d99a2e"),jt.ball,()=>jt.teapot("#46566a"),()=>jt.cup("#e87aa0"),()=>jt.chair("#5f8a8a"),()=>jt.teapot("#e6b23a"),()=>jt.umbrella("#2f6fae")].forEach((E,N)=>{let F=N*2.39996,X=4.5+Math.sqrt(N)*3.2,ct=Math.cos(F)*X,ot=8+Math.sin(F)*X*.75,pt=yi(ct,ot);Pn(E,{from:[ct*.9,7+me(N,8)*8,ot],to:[ct,ot],drop:Rt+.05+N*.09,vy:4,spin:[2+me(N,1)*3,1,2*me(N,2)],grab:pt[0],h:pt[1],t0:Rt+.05+N*.09,t1:pt[0]+.35,rest:.75})});let Ss=ut(25,-2);Pn(jt.piano,{from:[-11,19,12.5],drop:Ss-.05,g:60,to:[-11,16.5],spin:[.12,.25,0],r0:[0,.3,0],grab:Qn[1][0]+.05,h:0,t0:Ss-.5,t1:Qn[1][0]+.4,rest:2.25,bounce:.1});let Qa=[];for(let E=0;E<14;E++){let N=te((E%7-3)*1.05,E<7?.55:-.45),F=Pn(jt.bun,{fix:[N.x,3.5,N.z]});Qa.push(F);let X=new Ms(r,.035),ct=te((E%7-3)*1.05,E<7?.55:-.45);Kt.push(ot=>{X.m.visible=ot>U[4]&&ot<U[23];let pt=kt(ct.x,3.75,ct.z),Dt=kt(ct.x,8.1,ct.z);X.set(pt,Dt,0)})}let Bi=Pn(()=>{let E=new Me,N=new $t(new Ue(3.2,.14,1.8),new Ne({color:"#8a5a34",roughness:.8}));return N.castShadow=!0,E.add(N),E},{who:"baker",off:[-0,-.1,.55],t0:U[7],t1:U[9]-.2,drop:Ut+.05,to:[ue.x-2,ue.z+5],vy:7,rest:.1,spin:[1.5,.6,0]});Bi.o.tray=1;for(let E=0;E<5;E++){let N=E;Pn(jt.bun,{tb:E,from:[ye.x+(E-2)*.6,3.9,ye.z+1.2],drop:Ut+.05,to:[ue.x+(E-2)*1.7,ue.z+3.5+E*7%4],vy:9+E%3*2,spin:[3,0,2],rest:.4,t0:U[8]-.1,bounce:.4,t1:U[11]})}{G.eval(Ut+.05),G.av.root.updateMatrixWorld(!0);let E=G.anchor,N=E.L.localToWorld(kt(0,0,.5)).add(E.R.localToWorld(kt(0,0,.5))).multiplyScalar(.5);Bi.p0&&(Bi.p0=N.clone());for(let F of vt)F.o.tb!=null&&(F.p0=N.clone().add(kt((F.o.tb-2)*.55,.42,(F.o.tb%2-.5)*.6).applyAxisAngle(kt(0,1,0),G.av.root.rotation.y)))}let ja=[["kid","R"],["lady","R"],["man","R"],["granny","R"],["girl","R"],["fisher","R"]].map(([E])=>Pn(jt.scissors,{who:E,side:"L",off:[0,-.3,.2],hr:[2.6,0,0],t0:U[23]-.1,t1:Rt-.3,sc:.95})),to=Pn(jt.mitten,{who:"kid",off:[0,-.55,0],hr:[3.14,0,0],drop:tt,g:9,to:[1.1,15],spin:[1.1,.9,.5],rest:.4,t0:ut(27,4),bounce:.25,sc:.75}),zi=[[],[]],eo=[()=>jt.hat("#7c3d33"),jt.spoon,()=>jt.teapot("#4f8fae"),()=>jt.cup(),()=>jt.hat("#3c4f6b"),()=>jt.book(),()=>jt.umbrella(),jt.ball,()=>jt.chair(),()=>jt.teapot("#c9652e"),jt.spoon,()=>jt.hat("#5d6a52"),jt.pan,()=>jt.cup("#c8453a")],bc=[];for(let E of[0,1])for(let N=0;N<26;N++){let F=N>=13,X=N*2.39996+E,ct=F?3.3+me(N,E+5)*3.6:1+Math.sqrt(N)*1.05,ot=N===20&&E===0?jt.piano:eo[(N*3+E*5)%14],pt=ot(),Dt=ot===jt.piano?1:1.5+me(N,E)*.7;pt.scale.setScalar(Dt),r.add(pt);let pe=kt(Math.cos(X)*ct*.92,-8.6+Math.sin(X)*ct*1.05,2.9+(F?1.6+me(N,9)*3.2:me(N,E+2)*1.5));zi[E].push({ob:pt,loc:pe,e:[me(N,1)*6,me(N,2)*6,me(N,3)*6],t0:F?Qn[(N+E)%5][0]+.3:zt[17],h:E,i:N})}let oi=[...zi[0],...zi[1]];oi.forEach((E,N)=>{let F=me(N,31),X=me(N,32)*6.283,ct=5+Math.sqrt(me(N,33))*17;E.rel=xt-.05+F*1.5+(E.i>12?0:.25),E.to=[Math.cos(X)*ct+(E.h?3:-3),9+Math.sin(X)*ct*.8],Math.hypot(E.to[0]+9,E.to[1]-2)<6&&(E.to[0]+=13),Math.hypot(E.to[0],E.to[1]-13)<4&&(E.to[0]+=8),E.sp=[1+me(N,4)*3,me(N,5)*2,1+me(N,6)*3]});let no=E=>{let[N,F]=E;return N>-17&&N<6&&F>-3.5&&F<30&&(E[0]=N<-7?-17-Math.abs(N%5):7+Math.abs(N*3.7%11)),E};oi.forEach(E=>no(E.to));let Gs=(E,N)=>{let F=St[E](N);return new se().compose(kt(F[0],F[1],F[2]),new ln().setFromEuler(new cn(F[3],F[4],F[5],"YXZ")),kt(1,1,1))};oi.forEach(E=>{E.p0=E.loc.clone().applyMatrix4(Gs(E.h,E.rel));let N=.7;E.g=20+me(E.i,E.h+40)*6,E.tf=Math.sqrt(2*(E.p0.y-N)/E.g)});for(let E=0;E<54;E++){let N=eo[(E*5+2)%14]();N.scale.setScalar(1.5+me(E,50)*.8),r.add(N);let F=me(E,51)*6.283,X=3+Math.sqrt(me(E,52))*20,ct=E%2,ot={ob:N,h:ct,i:99,extra:1,t0:1e9,rel:xt+.1+me(E,53)*2.1,to:[Math.cos(F)*X,8+Math.sin(F)*X*.8],sp:[1+me(E,54)*3,1,me(E,55)*3],g:20+me(E,56)*6,e:[E,E*2,E*3]};Math.hypot(ot.to[0]+9,ot.to[1]-2)<6&&(ot.to[0]+=14),Math.hypot(ot.to[0],ot.to[1]-13)<4&&(ot.to[0]+=9),ot.p0=kt((ct?1:-1)*(8+me(E,57)*12),86+me(E,58)*8,-24+me(E,59)*12),ot.tf=Math.sqrt(2*(ot.p0.y-.7)/ot.g),no(ot.to),oi.push(ot)}let wc=U[38]-.4;function io(E,N){let{ob:F}=E;if(N<E.rel){if(F.visible=!E.extra&&N>=E.t0,!F.visible)return;let Dt=ge.hand[E.h];F.position.copy(Dt.localToWorld(E.loc.clone())),Dt.getWorldQuaternion(F.quaternion),F.quaternion.multiply(Pt.setFromEuler(new cn(...E.e)));return}if(F.visible=N<wc,!F.visible)return;let X=N-E.rel,ct,ot=zn(X/E.tf);if(X<E.tf)ct=E.p0.y-.5*E.g*X*X;else{let Dt=X-E.tf,pe=7,Re=2*pe/E.g;ct=.7+(Dt<Re?pe*Dt-.5*E.g*Dt*Dt:0)}F.position.set(je(E.p0.x,E.to[0],ot),ct,je(E.p0.z,E.to[1],ot));let pt=Math.min(X,E.tf+.35);F.rotation.set(E.e[0]+E.sp[0]*pt,E.e[1]+E.sp[1]*pt,E.e[2]+E.sp[2]*pt)}let R=(E,N,F,X=1)=>{let ct=ge.hand[N];E.av.root.position.copy(ct.localToWorld(F.clone())),ct.getWorldQuaternion(E.av.root.quaternion),E.av.root.quaternion.multiply(Pt.setFromEuler(new cn(Math.PI/2,0,0)))},k=kt(0,-8.5,5).applyMatrix4(Gs(1,Nt)),j=xt+.9,J=kt(0,-8.5,5).applyMatrix4(Gs(0,j)),$=(E,N)=>new ln().setFromRotationMatrix(Gs(E,N)).multiply(new ln().setFromEuler(new cn(Math.PI/2,0,0))),Lt=$(1,Nt),Wt=$(0,j);function At(E){{let N=Ft.av.root;if(E<Nt){let F=Ze((E-yt)/1.2);if(R(Ft,1,kt(0,-8.5,je(3.2,6.6-1.6,F))),F<1){let X=new ln().setFromEuler(new cn(-96*un,150*un,0,"YXZ"));N.quaternion.slerp(X,1-F)}}else if(E<it+.02){let F=(E-Nt)/(it-Nt),X=F*F*.55+F*.45,ct=kt(-9,2.35,-.2);N.position.set(je(k.x,ct.x,Ze(F)),je(k.y,ct.y,X),je(k.z,ct.z,Ze(F))),N.rotation.set(-90*un*Ze(F*1.2)+Math.sin(F*9)*.2*(1-F),90*un*Ze(F*1.3)+Math.sin(F*7)*.4*(1-F),Math.sin(F*8)*.35*(1-F),"YXZ"),N.position.x+=2*Ze(F);let ot=1-Ze((E-Nt)/.8);ot>0&&N.quaternion.slerp(Lt,ot)}else{let F=Ze((E-U[34]+.15)/.7),X=Math.sin(zn((E-it)/.5)*Math.PI)*-.55;N.position.set(je(-7,-12.6,F),je(2.35+X,0,F)+Math.sin(F*Math.PI)*.8,je(-.2,.6,F)),N.rotation.set(je(-90,0,F)*un,je(90,12,F)*un,0,"YXZ"),Ft.blob.position.set(N.position.x,.06,N.position.z),Ft.blob.material.opacity=.9,Ft.blob.visible=!0}}{let N=We.av.root;if(E<j)R(We,E<U[18]?1:0,E<U[18]?kt(0,-9.5,3):kt(0,-8.5,5));else{let F=E-j,X=Math.sqrt(2*(J.y-9)/24),ct=te(0,1.5);if(F<X){let ot=F/X;N.position.set(je(J.x,ct.x,ot),J.y-12*F*F,je(J.z,ct.z,ot)),N.rotation.set(Math.sin(F*3)*.9,F*1.2,Math.sin(F*2.2)*.7);let pt=1-Ze(F/.6);pt>0&&N.quaternion.slerp(Wt,pt)}else{let ot=te(6,4.5),pt=Ze((E-U[33])/.8),Dt=Math.abs(Math.sin((F-X)*6))*Math.exp(-(F-X)*3)*3;N.position.set(je(ct.x,ot.x,pt),je(8.6+Dt,0,pt)+Math.sin(pt*3.14)*2,je(ct.z,ot.z,pt)),N.rotation.set(0,oe.ry+.4,0);let pe=1-Ze((F-X)/.3);pe>0&&N.quaternion.slerp(new ln().setFromEuler(new cn(Math.sin(X*3)*.9,X*1.2,Math.sin(X*2.2)*.7)),pe),We.blob.position.set(N.position.x,.06,N.position.z)}}}}function Ot(E){let N=to.ob,F=ut(37,5),X=ut(37,13)+.1,ct=U[38]+.55;if(E<F)return;let ot=dt.anchor.R.localToWorld(kt(0,-.5,.1));if(N.visible=!0,E<X)N.position.lerp(ot,Ze((E-F)/.2)),dt.anchor.R.getWorldQuaternion(Pt),N.quaternion.slerp(Pt,Ze((E-F)/.2));else{let pt=ge.hand[1],Dt=pt.localToWorld(kt(-.6,-22.3,1.9));if(E<ct)N.position.copy(ot).lerp(Dt,Ze((E-X)/.4)),N.scale.setScalar(.75);else{let pe=pt.children[0].skeleton,Re=pe.bones[12];Re.updateWorldMatrix(!0,!1);let Zt=Re.localToWorld(kt(.05,-2.1,0)),Je=Ze((E-ct)/.6);N.position.copy(pt.localToWorld(kt(-.6,-22.3,1.9))).lerp(Zt,Je),Re.getWorldQuaternion(Pt),Pt.multiply(new ln().setFromEuler(new cn(Math.PI,0,0))),N.quaternion.slerp(Pt,Je),N.scale.setScalar(je(.75,2.3,Je))}}}let Yt=(()=>{let E=document.createElement("canvas");E.width=E.height=128;let N=E.getContext("2d"),F=N.createRadialGradient(64,64,0,64,64,64);return F.addColorStop(0,"rgba(255,255,255,.85)"),F.addColorStop(.5,"rgba(255,255,255,.3)"),F.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=F,N.fillRect(0,0,128,128),new _n(E)})(),he=[],de=(E,N,F,X=7,ct=2.4,ot="#d8ccb8",pt=.5)=>{for(let Dt=0;Dt<X;Dt++){let pe=new gr(new Cs({map:Yt,color:ot,transparent:!0,depthWrite:!1,opacity:0}));r.add(pe);let Re=Dt/X*6.283+N;he.push({m:pe,t:E,x:N,z:F,y:pt,dx:Math.cos(Re)*ct*1.5,dz:Math.sin(Re)*ct*1.5,s:ct*(.8+me(Dt,7)*.5)})}};de(ut(0,8),3.4,15.5),de(ut(2,5),13.4,8),de(ut(4,13)-.1,1,24),de(Ut+.38,ue.x,ue.z,6,1.6),de(Ut+.75,ue.x,ue.z,8,3),de(Ss+.72,-11,16.5,11,4.2),Qn.forEach(E=>de(E[0]-.1,...E[2],8,3.4));for(let E=0;E<14;E++)de(oi[E*3].rel+oi[E*3].tf,...oi[E*3].to,4,1.5);de(it,-9,1.4,7,1.8);let Xt=E=>{for(let N of he){let F=(E-N.t)/1.1;if(N.m.visible=F>0&&F<1,!N.m.visible)continue;let X=1-(1-F)**3;N.m.position.set(N.x+N.dx*X,N.y+X*N.s*.7,N.z+N.dz*X),N.m.scale.setScalar(N.s*(.6+X*1.6)),N.m.material.opacity=.42*(1-F)*Ze(F*8)}},we=[],en=(()=>{let E=document.createElement("canvas");E.width=E.height=256;let N=E.getContext("2d");for(let X=0;X<46;X++){let ct=me(X,61)*6.283,ot=me(X,62)*66,pt=128+Math.cos(ct)*ot*1.15,Dt=134+Math.sin(ct)*ot*.62,pe=26+me(X,63)*34,Re=N.createRadialGradient(pt,Dt-6,0,pt,Dt,pe);Re.addColorStop(0,"rgba(255,255,255,.34)"),Re.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=Re,N.fillRect(0,0,256,256)}let F=new _n(E);return F.colorSpace=ke,F})();for(let E=0;E<26;E++){let N=new gr(new Cs({map:en,transparent:!0,depthWrite:!1,fog:!1,opacity:.85})),F=E/26*6.283,X=52+me(E,71)*60;N.position.set(Math.cos(F)*X,120+me(E,72)*58,-92-Math.abs(Math.sin(F))*X*.9),E>18&&N.position.set((E<22?-1:1)*(44+E%4*17),118+me(E,3)*22,-60-me(E,4)*10);let ct=46+me(E,73)*46;N.scale.set(ct*1.5,ct,1),N.userData=[N.position.x,E>18?.35:.75],r.add(N),we.push(N)}let He=900,De=new os(new Ue(.035,1.9,.035),new Ai({color:"#a9c4ee",transparent:!0,opacity:.42,depthWrite:!1}),He);De.frustumCulled=!1,r.add(De);let dn=new se,qt=E=>{let N=S(E);if(De.visible=N>.01,!De.visible)return;De.material.opacity=.42*N;let F=44;for(let X=0;X<He;X++){let ct=me(X,81)*F,ot=(me(X,82)*F-E*46)%F,pt=me(X,83)*F,Dt=(pe,Re)=>((pe-Re)%F+F*1.5)%F-F/2+Re;dn.makeTranslation(Dt(ct,a.position.x),Dt(ot,a.position.y),Dt(pt,a.position.z)),De.setMatrixAt(X,dn)}De.instanceMatrix.needsUpdate=!0},yn={H:E=>(ge.pose(wt(E)),ge.head.position.clone()),L:E=>kt(...St[0](E)),R:E=>kt(...St[1](E)),D:E=>E<Nt?k.clone():(At(E),Ft.av.root.position.clone())},Hi=Tf({scene:r,S:U,E_:zt,W:ut,actor:V,tr:ai,sm:Ze,lerp:je,hash01:me,dropT:Rt,allT:xt,reachT:gt,grabs:Qn,DUR:_i,trip:Ut,fallT:K}),nn={track:yn,canvas:n,cam:a,scene:r,DUR:_i,actors:L,G:ge,S:U,E_:zt,W:ut,T:{jumpT:et,slip:Z,fallT:K,grabT:yt,dropT:Rt,mitT:tt,reachT:gt,allT:xt,dadRel:Nt,dadLand:it,trip:Ut,pianoT:Ss,catchT:W},grabs:Qn,world:d,V:kt,sm:Ze,lerp:je,items:vt,words:ts.words};nn.update=E=>{let N=_(E),F=l.material.uniforms;F.uTop.value.setRGB(...N[0]),F.uHorizon.value.setRGB(...N[1]),F.uHaze.value.setRGB(...N[2]),F.uCloudLight.value.setRGB(...N[3]),F.uCloudDark.value.setRGB(...N[4]),F.uSeed.value=4+E*.006,r.fog.color.setRGB(...N[5]),r.fog.density=N[6],c.color.setRGB(...N[7]),c.groundColor.setRGB(...N[8]),c.intensity=N[9],u.color.setRGB(...N[10]),u.intensity=N[11];let X=N[13];d.mats.glass.emissiveIntensity=X*.55,d.mats.lamp.emissiveIntensity=.15+X*2,d.mats.clock.emissiveIntensity=X*.5,h.forEach(Ce=>Ce.intensity=X*52),ge.eyeM.emissiveIntensity=zn(X-.2)*.38;let ct=-E*.05-(E>U[11]?(E-U[11])*.35:0);d.hands[0].rotation.z=-.9-E*.03-Ze((E-ut(11,8))/2)*1.05,d.hands[1].rotation.z=-2.1-E*.3-Ze((E-ut(11,8))/2)*12.566,Be(E);let ot=wt(E),pt=Tt(E);ge.root.rotation.set(pt[0],0,pt[1]),ge.pose(ot),ge.root.position.y=0,r.updateMatrixWorld(!0);for(let Ce in L){let Mn=L[Ce];Mn.vis(E)===!1&&(Mn.av.root.visible=!1)}(Ft.vis(E)||We.vis(E))&&At(E),r.updateMatrixWorld(!0);for(let Ce of vt)if(Sc(Ce,E),Ce.o.tb!=null&&E<Ce.o.drop&&Ce.ob.visible&&(Ce.ob.position.copy(Bi.ob.position).add(kt((Ce.o.tb-2)*.55,.42,(Ce.o.tb%2-.5)*.6).applyAxisAngle(kt(0,1,0),G.av.root.rotation.y)),Ce.ob.rotation.set(0,0,0)),Ce.o.tray&&E<Ce.o.drop){let Mn=G.anchor,bn=Mn.L.localToWorld(kt(0,0,.5)).add(Mn.R.localToWorld(kt(0,0,.5))).multiplyScalar(.5);Ce.ob.position.copy(bn),Ce.ob.rotation.set(0,G.av.root.rotation.y,0)}for(let Ce of ja){if(!Ce.ob.visible)continue;let Mn=[6,7,8].map(bn=>ut(23,bn)).reduce((bn,jn)=>bn*(1-Math.exp(-(((E-jn-.08)/.09)**2))),1);Ce.ob.b.forEach((bn,jn)=>bn.rotation.z=(jn?-1:1)*.5*Mn)}Ct.R.visible=E<ut(27,4)||E>1e9,oi.forEach(Ce=>io(Ce,E)),Ot(E),Hi(E),Kt.forEach(Ce=>Ce(E)),Xt(E);let Dt=_e(E);_t.visible=_t.sl.visible=E>U[40]-.3,_t.visible&&(_t.position.set(Dt[0],Dt[1],Dt[2]),_t.rotation.set(.12,.2,0),_t.curl(.28+Dt[3]*.5,.9),_t.sl.position.copy(_t.position));for(let Ce of we)Ce.position.x=Ce.userData[0]+Math.sin(E*.07+Ce.userData[0])*5,Ce.material.color.setRGB(...N[3]),Ce.material.opacity=Ce.userData[1]*.9*zn(.35+N[9]-.4);nn.camera(E),qt(E);let pe=kt(...N[12]).normalize(),Re=nn.focus.clone(),Zt=kt(0,1,0).cross(pe).normalize(),Je=pe.clone().cross(Zt),Xe=2*f/e.sh,Hn=Math.round(Re.dot(Zt)/Xe)*Xe,Wn=Math.round(Re.dot(Je)/Xe)*Xe,bs=Re.dot(pe);Re.set(0,0,0).addScaledVector(Zt,Hn).addScaledVector(Je,Wn).addScaledVector(pe,bs),u.target.position.copy(Re),u.position.copy(Re).addScaledVector(pe,210),u.target.updateMatrixWorld()};let Vs=xf(s,r,a,i*e.ss,t*e.ss,o);return nn.render=()=>{Yh(s,o),Vs.render()},nn}function Cf(i){let{S:t,E_:e,W:n,T:s,V:r,sm:a,lerp:o,cam:l}=i,c="cut",u=[[0,[4.6,1.5,23.5],[2.9,7,10],64],[n(0,3)+.25,[5.4,1.2,24],[3,8,10],70],[n(0,7)-.1,[7,1,26.5],[3,16,6],80],[n(0,8)+.15,[8,1.6,28],[3.2,17,6],80],[t[1]+.35,[14,26,30],[6,66,-20],74],[t[1]+1.3,["H",26,-30,58],["H",0,-4,0],58],[n(1,10),["H",20,0,33],["H",0,-1,0],50],[n(1,14),["H",-9,2,33],["H",0,-1,0],50],[t[2]-.15,[-8,92,14],[8,30,6],66],[t[2]+.5,[17.5,4.2,16],[13,4.6,4],58],[n(2,5),[19,2.2,18.5],[13,8,3],70],[t[3]-.05,[9,6,29],[-6,6.5,17],64],[n(3,2),[-6,4.4,28.5],[-12.4,6.4,18],56],[n(3,6),[-9,2.6,32],[-10.5,10.5,15],70],[t[4]+.25,[-2,1.6,33],[1,1.8,23.5],50],[n(4,8),[1.6,.9,29.4],[1,.9,23.5],50],[n(4,13)-.1,[3,1.2,33.5],[1,8.5,21],74],[t[5]-.05,[1,8,27],[-3,6,8],66],[n(5,4),[-1.2,4.5,12],[-5,4.3,3],54],[t[6]-.05,[-7.4,4.9,24.5],[-13,5,18],50],[n(6,4)+.1,[9.5,4.9,12.5],[12.8,4.1,3],52],[t[7]+.1,[9.5,5.6,2],[16.5,4.6,-8.4],54],[e[7],[11.5,4.2,-2.6],[16.7,4.4,-9],50],[t[8]+.45,[15.5,7,10.5],[19.5,4,-5],54],[s.trip+.1,[16.5,1.8,11],[21.4,3.2,-2],58],[t[9]-.28,[16,1.2,14.5],[21,8,-3],74],[t[9]-.05,[12.5,3.4,12.5],[17,20,-8],74],[t[9]+.5,[9.3,4.1,6.6],[8.4,4.2,-1],50],[e[10]-.2,[8.6,4,4.9],[8,3.9,-1],46],[t[11]+.3,[2,14,8],[-15,15,-18],58],[n(11,7),[-5.5,23,-2],[-15.6,26,-17.5],52],[n(11,10),[-11,30,-4.5],[-15.6,28.6,-17],50],[t[12]+.7,[-4.5,16,-2],[-16,9,-13],56],[s.jumpT-.05,[-6.4,4.2,-5.5],[-16.4,4.2,-11.6],52],[s.jumpT+.75,[-11.6,6.6,-2.6],[-16.2,5,-9.8],46],[o(s.jumpT,e[12],.55),[-15.4,8.2,-1.2],[-16.2,5.2,-9.8],48],[e[12],[-20,6.6,-3.4],[-16.2,5,-9.6],44],[e[13],[-10.4,4.6,-1.8],[-16.2,4.4,-9],50],[t[14]+.55,[-15.5,3.2,-.5],[-15,13,-16],66],[n(14,8),[-10.4,13,-4.4],[-14.5,19,-16],58],[s.slip,[-10.6,18.4,-8.6],[-14.3,22,-15.6],50],[s.fallT,[-10,19.5,-6],[-14.4,22.6,-15.4],54],[s.fallT+.75,[-9,6,2.5],[-14,11,-11],72],[s.grabT+.1,[-8.2,3,4],[-13.2,10,-10.6],74],[e[17]-.1,[-11,1.6,1.2],[-9,26,-14],82],[t[18]+.6,[-13.5,5,2],[-16,2.8,-11.6],52],[e[18],[-16.5,3.3,-3.6],[-16,3,-12],46],[n(19,7),[-19,3.4,-4.2],[-15.9,3.4,-12],46],[n(19,10),[-20,16,8],[-8,70,-24],66],[t[20]+.2,["H",-26,-32,64],["H",0,-16,14],58],[e[20],["H",-10,-12,58],["H",0,-16,10],58],[n(21,3),["L",-6,17,33],["L",0,5,6],50],[n(21,6),["L",-9,14,24],["L",2,8,4],46],[n(21,8)+.1,["R",7,17,26],["R",-1,8,3],46],[e[21]+.1,["R",11,20,34],["R",-4,10,-2],54],[t[22]+.35,[-10,30,16],[-15.6,8,-8],64],[n(22,4),[-14.6,3.9,-5.8],[-16,3.5,-12],44],[e[22]+.1,[-15.2,3.7,-6.5],[-16,3.5,-12],41],[t[23]-.02,[4,7,26],[0,4,12],60,0,c],[n(23,6)-.1,[-4.5,4.4,21.5],[0,4.2,12.6],52],[e[23],[3.6,4.1,20],[.2,4.1,12.6],50],[t[24]+.9,[8,2.4,26],[0,5,11],66],[s.dropT+.5,[2,21,31],[0,3,9],66],[n(25,2),[-4,5,23],[2,3.4,11],62],[s.pianoT-.2,[-3.6,4.2,24.5],[-10.6,7.5,15],62],[s.pianoT+.55,[-4.6,2.4,25.5],[-11,4.5,15.6],64],[t[26]+.3,[6,5,38],[0,36,0],80],[o(t[26],e[26],.45),[-18,25,31],[0,36,0],78],[o(t[26],e[26],.72),["H",-34,-30,58],["H",0,-12,8],70],[e[26]-.1,["H",5,-16,62],["H",0,-18,8],62],[t[27]+.4,[3,16,30],[.4,5,13],58],[n(27,5),[1.6,4.3,18.6],[0,3.7,13],46],[s.mitT,[1.9,3.7,19.2],[-.2,3.3,13],47],[s.mitT+.9,[3,1.3,20.3],[.6,1.5,14.2],50],[t[28]-.1,[3.4,1,20.8],[1.2,2,14.5],56],[n(28,2),["H",10,-46,66],["H",0,-4,0],58],[n(28,4),["H",5,-8,36],["H",0,-1,0],48],[n(28,8),["H",-8,-3,42],["H",0,-6,6],52],[t[29]+.6,["H",-3,-3,44],["H",0,-7,6],54],[s.reachT,["H",4,-12,60],["H",0,-20,10],62],[s.allT+.4,[9,86,28],[2,78,-16],70],[s.allT+1.5,[14,44,31],[0,46,-4],78],[n(31,5),[6,34,36],[0,62,-12],78],[s.dadRel+.25,["D",6,5,19],["D",0,3,0],58],[s.dadRel+1.1,["D",-7,7,17],["D",0,2,0],56],[s.dadRel+1.9,["D",4,9,20],["D",0,1,0],60],[o(t[32],e[32],.54),[6,4.6,21],[-2,3.6,9.5],60],[o(t[32],e[32],.76),[-1,2.6,16],[-6,3.9,4],62],[e[32]-.1,[-4.5,1.5,11],[-9,8,1],72],[s.dadLand+.08,[-6.4,3.2,10.4],[-8.6,4.2,1],54],[e[33]+.4,[-11.6,4.3,8.8],[-8.6,4.2,1],48],[t[34]+1,[-15,2,13.5],[-7.4,12,-1],78],[n(34,10)-.15,[-12.5,1.9,10.5],[-7.5,10.5,-1],76],[n(34,10)+.35,[-5.5,2.3,9.8],[-8.4,7,0],68],[e[34]-.1,[-2,3.2,10],[-7.4,8,-1],68],[t[35]+.3,["H",12,-34,62],["H",0,-3,0],60],[t[35]+.75,["H",8,-9,40],["H",0,-3,0],50],[t[35]+1.15,["H",7,-9,41],["H",0,-3,2],50],[t[36]-.15,["H",6,-9,43],["H",0,-3.5,3],51],[n(36,3),["H",5,-8,46],["H",0,-8,8],56],[n(36,7),["H",-6,-10,36],["H",0,-3,3],52],[e[36],["H",-4,-17,38],["H",0,-3.5,3],50],[t[37]+.45,[-5,13,25],[-.4,2.5,11],54],[n(37,6),[5,2.4,18],[0,2,11.5],50],[n(37,11),[8.4,7.6,15.6],[.4,3,7.4],50],[e[37]+.1,[7,7.6,14.6],[.4,3,6.8],48],[t[38]+.9,[0,12,34],[2,38,-8],78],[t[38]+1.9,["H",12,-10,54],["H",7,-3,2],58],[t[38]+2.6,["H",16,-4,44],["H",8,-3,2],56],[Math.max(t[38]+3.1,n(38,8)+.5),[-16,34,40],[0,6,6],66],[e[38]-.1,[-5,4.6,27],[0,4.6,9],60],[t[39]-.02,[9,3,36],[2,84,-56],74,0,c],[n(39,4)+.1,[6,3.2,35],[0,88,-56],74],[e[39],[0,8,35],[0,96,-54],74],[t[40]+.5,["H",-9,-40,72],["H",0,-4,0],66],[n(40,4),["H",-10,-44,76],["H",1,32,-4],80],[e[40],["H",-6,-40,64],["H",1,48,-4],86],[t[40]+20,["H",-6,-40,64],["H",1,48,-4],86]];for(let S of u)for(let y of[1,2])if(typeof S[y][0]=="string"){let w=i.track[S[y][0]](S[0]);S[y]=[w.x+S[y][1],w.y+S[y][2],w.z+S[y][3]]}let f=[];for(let S of u)(S[5]===c||!f.length)&&f.push([]),f[f.length-1].push(S);for(let S of f)for(let y=1;y<S.length;y++)S[y][0]<=S[y-1][0]+.04&&(console.warn("camera key order",y,S[y-1][0],S[y][0],JSON.stringify(S[y][1])),S[y][0]=S[y-1][0]+.12);let d=(S,y,w)=>{let b=S.length,x=0;for(;x<b-2&&y>=S[x+1][0];)x++;let v=V=>{if(V<=0||V>=b-1)return 0;let q=S[V][0]-S[V-1][0],Y=S[V+1][0]-S[V][0],et=(w(S[V])-w(S[V-1]))/q,W=(w(S[V+1])-w(S[V]))/Y;if(et*W<=0)return 0;let Z=2*Y+q,K=Y+2*q;return(Z+K)/(Z/et+K/W)},C=S[x],A=S[x+1],P=A[0]-C[0],L=Math.min(1,Math.max(0,(y-C[0])/P)),H=L*L,I=H*L;return w(C)*(2*I-3*H+1)+v(x)*P*(I-2*H+L)+w(A)*(-2*I+3*H)+v(x+1)*P*(I-H)},h=[[n(0,8)+.05,1.2],[n(2,5)+.05,.9],[n(4,13)-.1,.8],[s.trip+.72,1.2],[s.pianoT+.72,1.6],...i.grabs.map(S=>[S[0]-.1,1.3]),[s.dadLand,.7],[n(39,4)+.2,2.2],[e[39]-.1,2],[n(40,6),1.4]],p=new B,M=new B,m=(S,y,w)=>{let b=f[0];for(let x of f)S>=x[0][0]&&(b=x);return y.set(d(b,S,x=>x[1][0]),d(b,S,x=>x[1][1]),d(b,S,x=>x[1][2])),w.set(d(b,S,x=>x[2][0]),d(b,S,x=>x[2][1]),d(b,S,x=>x[2][2])),d(b,S,x=>x[3])};i.takes=f,i.raw=m,i.focus=new B;let g=new B,_=new B;i.camera=S=>{let y=m(S,p,M),w=(Y,et)=>Fr(S*Y+et*17.3,et*3.1,.5)-.5,b=p.distanceTo(M),x=Math.min(1,b/14);p.x+=w(.7,1)*.5*x,p.y+=w(.6,2)*.35*x,M.x+=w(.8,3)*.4*x,M.y+=w(.7,4)*.35*x,p.y<.7&&(p.y=.7),l.position.copy(p),l.fov=y,l.up.set(0,1,0),l.lookAt(M);let v=S-.06,C=S+.06;for(let Y of i.cuts)S>=Y?v=Math.max(v,Y+1e-4):C=Math.min(C,Y-1e-4);m(C,g,_);let A=Math.atan2(_.x-g.x,_.z-g.z);m(v,g,_);let P=Math.atan2(_.x-g.x,_.z-g.z),L=Math.atan2(Math.sin(A-P),Math.cos(A-P))/Math.max(.02,C-v),H=Math.max(-.16,Math.min(.16,L*.055)),I=0,V=0;for(let[Y,et]of h){let W=S-Y;if(W>0&&W<1){let Z=Math.exp(-W*5.5)*et*.012*Math.min(1,W*25);I+=Math.sin(W*41)*Z,V+=Math.cos(W*35)*Z,H+=Math.sin(W*29)*Z*.6}}l.rotateZ(H),l.rotateX(V),l.rotateY(I),l.updateProjectionMatrix(),l.updateMatrixWorld(!0);let q=p.clone().lerp(M,Math.min(1,30/Math.max(b,1)));i.focus.set(Math.max(-40,Math.min(40,q.x)),Math.min(110,Math.max(0,q.y*.9)),Math.max(-50,Math.min(40,q.z)))},i.cuts=[t[23]-.02,t[39]-.02],i.inside=S=>{m(S,p,M);for(let y of i.world.solids){let w=p.x-y.x,b=p.z-y.z,x=Math.cos(y.ry),v=Math.sin(y.ry),C=w*x-b*v,A=w*v+b*x;if(Math.abs(C)<y.w&&Math.abs(A)<y.d&&p.y<y.h)return[y.x,y.z]}return null}}var qx=new Set(["DROP","DROPPED","GIANT","GOT","FELL","FELL.","THREE","SNIP","EVERYTHING","HANDS","RULE","GONE","BIGGER","STRING","TRIPPED","NO"]);window.init=async(i,t,e)=>{let n=new FontFace("Cap","url(data:font/ttf;base64,"+window.FONT+")");await n.load(),document.fonts.add(n);let s=Rf(i,t,e);Cf(s),window.A=s;let r=document.createElement("canvas");r.width=i,r.height=t;let a=r.getContext("2d",{willReadFrequently:!0}),o=new Float32Array(i*t*3),l=[[0,0,-12],[-3,4,-12],[3,-4,-12],[0,0,-70],[-16,22,-70],[16,-22,-70]],c=(d,h)=>{s.update(d),s.scene.updateMatrixWorld(!0),s.cam.updateMatrixWorld();let p=s.cam,M=h||l.map(_=>p.localToWorld(s.V(..._))),m=_=>{let S=_.clone().applyMatrix4(p.matrixWorldInverse).z,y=_.clone().project(p);return S<-.5&&Math.abs(y.x)<1.3&&Math.abs(y.y)<1.3?[y.x*i/2,y.y*t/2]:null},g=[...s.G.hand,s.G.head,s.actors.kid.av.root,s.actors.dad.av.root,s.actors.dad2.av.root,s.actors.baker.av.root].map(_=>_.getWorldPosition(s.V()));return{W:M,p:[...M,...g].map(m)}},u=(d,h)=>{let p=c(d),M=c(d+h,p.W),m=0;return p.p.forEach((g,_)=>{let S=M.p[_];g&&S?m=Math.max(m,Math.hypot(g[0]-S[0],g[1]-S[1])):g&&_<6&&(m=Math.max(m,200))}),m},f=(d,h)=>{let p=1,M=0;for(;d>0;)p/=h,M+=p*(d%h),d=Math.floor(d/h);return M};return window.moved=u,window.frame=(d,h={})=>{let p=h.shutter||0,M=h.blur||1,m=1;if(M>1){let _=s.cuts.some(b=>d<b&&d+p>=b),S=_?0:u(d,p);m=Math.max(h.min||2,Math.min(M,Math.ceil(S/5.5))),o.fill(0);for(let b=0;b<m;b++){s.update(_?d:d+b/m*p),s.cam.setViewOffset(i,t,f(b+1,2)-.5,f(b+1,3)-.5,i,t),s.cam.updateProjectionMatrix(),s.render(),a.drawImage(s.canvas,0,0,i,t);let x=a.getImageData(0,0,i,t).data;for(let v=0,C=0;C<o.length;v+=4,C+=3)o[C]+=x[v],o[C+1]+=x[v+1],o[C+2]+=x[v+2]}s.cam.clearViewOffset();let y=a.createImageData(i,t),w=y.data;for(let b=0,x=0;x<o.length;b+=4,x+=3)w[b]=o[x]/m+.5,w[b+1]=o[x+1]/m+.5,w[b+2]=o[x+2]/m+.5,w[b+3]=255;a.putImageData(y,0,0),window.lastN=m}else s.update(d),s.render(),a.globalAlpha=1,a.imageSmoothingQuality="high",a.drawImage(s.canvas,0,0,i,t);let g=Math.max(0,(d-(s.E_[40]+.35))/.45);if(g>0&&(a.fillStyle=`rgba(0,0,0,${Math.min(1,g)})`,a.fillRect(0,0,i,t)),!h.nocap){let _=null;for(let y of s.words)if(y.t<=d)_=y;else break;let S=_&&d>s.E_[_.s]+.3;if(_&&!S){let y=_.w.toUpperCase().replace(/[.,?]/g,""),w=t*.036;a.font=`${w}px Cap`,a.textAlign="center",a.textBaseline="alphabetic",a.lineJoin="round";let b=Math.min(1,(d-_.t)/.07),x=.86+.14*b;a.save(),a.translate(i/2,t*.71),a.scale(x,x),a.lineWidth=w*.3,a.strokeStyle="#000",a.strokeText(y,0,w*.05),a.fillStyle=qx.has(y)?"#ffd91f":"#fff",a.fillText(y,0,0),a.restore()}}return r.toDataURL("image/jpeg",h.q||.9).slice(23)},{dur:s.DUR}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
